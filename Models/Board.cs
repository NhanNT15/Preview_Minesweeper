using System.Collections.ObjectModel;

namespace TN_Minesweeper.Models;

public enum DifficultyLevel
{
    Beginner,
    Intermediate,
    Expert
}

public enum GameResultState
{
    Ready,
    Playing,
    Won,
    Lost
}

/// <summary>
/// Manages Minesweeper board state and classic rules:
/// safe first click, random mine placement, BFS flood fill, right-click cycle, and chording.
/// </summary>
public class Board
{
    private static readonly (int dr, int dc)[] Neighbors =
    [
        (-1, -1), (-1, 0), (-1, 1),
        (0, -1),           (0, 1),
        (1, -1),  (1, 0),  (1, 1)
    ];

    private Cell[,] _grid = new Cell[0, 0];
    private bool _minesPlaced;
    private int _revealedSafeCount;

    public DifficultyLevel Difficulty { get; private set; }
    public int Rows { get; private set; }
    public int Cols { get; private set; }
    public int TotalMines { get; private set; }
    public int FlagCount { get; private set; }
    public GameResultState State { get; private set; } = GameResultState.Ready;
    public ObservableCollection<Cell> Cells { get; } = [];

    public static (int Rows, int Cols, int Mines) GetDimensions(DifficultyLevel difficulty) => difficulty switch
    {
        DifficultyLevel.Intermediate => (16, 16, 40),
        DifficultyLevel.Expert => (16, 30, 99),
        _ => (9, 9, 10)
    };

    public static DifficultyLevel ParseDifficulty(string? value) =>
        Enum.TryParse<DifficultyLevel>(value, ignoreCase: true, out var parsed)
            ? parsed
            : DifficultyLevel.Beginner;

    public void Reset(DifficultyLevel difficulty)
    {
        Difficulty = difficulty;
        (Rows, Cols, TotalMines) = GetDimensions(difficulty);
        _grid = new Cell[Rows, Cols];
        _minesPlaced = false;
        _revealedSafeCount = 0;
        FlagCount = 0;
        State = GameResultState.Ready;
        Cells.Clear();

        for (var r = 0; r < Rows; r++)
        {
            for (var c = 0; c < Cols; c++)
            {
                var cell = new Cell { Row = r, Col = c };
                _grid[r, c] = cell;
                Cells.Add(cell);
            }
        }
    }

    public GameResultState RevealCell(Cell cell)
    {
        if (State is GameResultState.Won or GameResultState.Lost)
        {
            return State;
        }

        //if the cell was opened before or flagged, return current state of the game (mostly "playing" state)
        if (cell.IsRevealed || cell.IsFlagged) 
        {
            return State;
        }

        //condition for safe first click, run 1 time/round
        //if the game just begin, there's no mine was placed => condition become true
        //after open a cell, place mines except that cell, _minesPlaced flag become true, this condition never run again in current session
        if (!_minesPlaced)
        {
            PlaceMines(cell.Row, cell.Col);
            _minesPlaced = true;
            State = GameResultState.Playing;
        }

        if (cell.IsMine)
        {
            TriggerLoss(cell);
            return State;
        }

        FloodFillReveal(cell);
        CheckWin();
        return State;
    }

    public void ToggleMark(Cell cell, bool enableQuestionMark)
    {
        //if the game ended or the selected cell was opened, this function won't run
        if (State is GameResultState.Won or GameResultState.Lost || cell.IsRevealed)
        {
            return;
        }

        if (!cell.IsFlagged && !cell.IsQuestion)
        {
            cell.IsFlagged = true;
            FlagCount++;
        }
        else if (cell.IsFlagged)
        {
            cell.IsFlagged = false;
            FlagCount--;
            cell.IsQuestion = enableQuestionMark;
        }
        else
        {
            cell.IsQuestion = false;
        }
    }

    public GameResultState ChordCell(Cell cell)
    {
        if (State != GameResultState.Playing || !cell.IsRevealed || cell.AdjacentMines <= 0)
        {
            return State;
        }

        var adjacentFlags = 0;
        foreach (var neighbor in GetNeighbors(cell.Row, cell.Col))
        {
            if (neighbor.IsFlagged)
            {
                adjacentFlags++;
            }
        }

        if (adjacentFlags != cell.AdjacentMines)
        {
            return State;
        }

        foreach (var neighbor in GetNeighbors(cell.Row, cell.Col))
        {
            if (!neighbor.IsRevealed && !neighbor.IsFlagged)
            {
                var result = RevealCell(neighbor);
                if (result is GameResultState.Lost or GameResultState.Won)
                {
                    return result;
                }
            }
        }

        return State;
    }

    private void PlaceMines(int safeRow, int safeCol)
    {
        var candidates = new List<Cell>(Rows * Cols - 1);
        for (var r = 0; r < Rows; r++)
        {
            for (var c = 0; c < Cols; c++)
            {
                if (r == safeRow && c == safeCol)
                {
                    continue;
                }

                candidates.Add(_grid[r, c]);
            }
        }

        // Fisher-Yates partial shuffle for uniform random placement without clustering restrictions
        for (var i = 0; i < TotalMines; i++)
        {
            var j = Random.Shared.Next(i, candidates.Count);
            (candidates[i], candidates[j]) = (candidates[j], candidates[i]);
            candidates[i].IsMine = true;
        }

        for (var r = 0; r < Rows; r++)
        {
            for (var c = 0; c < Cols; c++)
            {
                var count = 0;
                foreach (var neighbor in GetNeighbors(r, c))
                {
                    if (neighbor.IsMine)
                    {
                        count++;
                    }
                }

                _grid[r, c].AdjacentMines = count;
            }
        }
    }

    private void FloodFillReveal(Cell start)
    {
        var queue = new Queue<Cell>();
        queue.Enqueue(start);

        while (queue.Count > 0)
        {
            var current = queue.Dequeue();
            if (current.IsRevealed || current.IsFlagged || current.IsMine)
            {
                continue;
            }

            current.IsQuestion = false;
            current.IsRevealed = true;
            _revealedSafeCount++;

            if (current.AdjacentMines != 0)
            {
                continue;
            }

            foreach (var neighbor in GetNeighbors(current.Row, current.Col))
            {
                if (!neighbor.IsRevealed && !neighbor.IsFlagged && !neighbor.IsMine)
                {
                    queue.Enqueue(neighbor);
                }
            }
        }
    }

    private void TriggerLoss(Cell clickedMine)
    {
        State = GameResultState.Lost;
        clickedMine.IsExploded = true;

        foreach (var cell in Cells)
        {
            if (cell.IsMine && !cell.IsFlagged)
            {
                cell.IsRevealed = true;
            }
            else if (!cell.IsMine && cell.IsFlagged)
            {
                cell.IsWrongFlag = true;
            }
        }
    }

    private void CheckWin()
    {
        var safeCells = Rows * Cols - TotalMines;
        if (_revealedSafeCount < safeCells)
        {
            return;
        }

        State = GameResultState.Won;
        foreach (var cell in Cells)
        {
            if (cell.IsMine && !cell.IsFlagged)
            {
                cell.IsFlagged = true;
                cell.IsQuestion = false;
                FlagCount++;
            }
        }
    }

    private IEnumerable<Cell> GetNeighbors(int row, int col)
    {
        foreach (var (dr, dc) in Neighbors)
        {
            var nr = row + dr;
            var nc = col + dc;
            if (nr >= 0 && nr < Rows && nc >= 0 && nc < Cols)
            {
                yield return _grid[nr, nc];
            }
        }
    }
}
