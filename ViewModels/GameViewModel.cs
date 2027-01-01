using System.Collections.ObjectModel;
using System.Windows.Threading;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using Microsoft.Data.SqlClient;
using TN_Minesweeper.Models;
using TN_Minesweeper.Services;

namespace TN_Minesweeper.ViewModels;

public enum SmileyState
{
    Smile,
    Surprised,
    Cool,
    Dead
}

/// <summary>
/// Manages active gameplay state, timer, mine counter, smiley indicator, and match persistence.
/// </summary>
public partial class GameViewModel : ObservableObject
{
    private readonly DatabaseService _databaseService;
    private readonly SettingsService _settingsService;
    private readonly AudioService _audioService;
    private readonly User _currentUser;
    private readonly DispatcherTimer _timer;
    private GameSettings _settings;

    public Board Board { get; } = new();
    public ObservableCollection<Cell> Cells => Board.Cells;

    [ObservableProperty]
    private int _rows;

    [ObservableProperty]
    private int _cols;

    [ObservableProperty]
    private int _remainingMines;

    [ObservableProperty]
    private int _elapsedSeconds;

    [ObservableProperty]
    private DifficultyLevel _selectedDifficulty;

    [ObservableProperty]
    private GameResultState _gameStatus = GameResultState.Ready;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(SmileyEmoji))]
    private SmileyState _smiley = SmileyState.Smile;

    [ObservableProperty]
    private string _statusMessage = string.Empty;

    public string SmileyEmoji => Smiley switch
    {
        SmileyState.Surprised => "😮",
        SmileyState.Cool => "😎",
        SmileyState.Dead => "😵",
        _ => "🙂"
    };

    public GameViewModel(DatabaseService databaseService, SettingsService settingsService, User currentUser)
    {
        _databaseService = databaseService;
        _settingsService = settingsService;
        _audioService = new AudioService(settingsService);
        _currentUser = currentUser;
        _settings = _settingsService.Load();

        _timer = new DispatcherTimer
        {
            Interval = TimeSpan.FromSeconds(1)
        };
        _timer.Tick += (_, _) =>
        {
            if (ElapsedSeconds < 999)
            {
                ElapsedSeconds++;
            }
        };

        SelectedDifficulty = Board.ParseDifficulty(_settings.Difficulty);
        NewGame();
    }

    partial void OnSelectedDifficultyChanged(DifficultyLevel value)
    {
        if (Board.Rows > 0 && Board.Difficulty != value)
        {
            _settings.Difficulty = value.ToString();
            _settingsService.Save(_settings);
            NewGame();
        }
    }

    [RelayCommand]
    private void NewGame()
    {
        _timer.Stop();
        _settings = _settingsService.Load();
        Board.Reset(SelectedDifficulty);
        Rows = Board.Rows;
        Cols = Board.Cols;
        RemainingMines = Board.TotalMines;
        ElapsedSeconds = 0;
        GameStatus = GameResultState.Ready;
        Smiley = SmileyState.Smile;
        StatusMessage = string.Empty;
        _audioService.PlayLobbyBgm();
    }

    [RelayCommand]
    private void SetDifficulty(DifficultyLevel difficulty)
    {
        if (SelectedDifficulty == difficulty)
        {
            NewGame();
            return;
        }

        SelectedDifficulty = difficulty;
    }

    [RelayCommand]
    private void CellPress()
    {
        if (GameStatus is GameResultState.Ready or GameResultState.Playing)
        {
            Smiley = SmileyState.Surprised;
        }
    }

    [RelayCommand]
    private void CellRelease()
    {
        if (GameStatus is GameResultState.Ready or GameResultState.Playing)
        {
            Smiley = SmileyState.Smile;
        }
    }

    [RelayCommand]
    private async Task CellLeftClickAsync(Cell? cell)
    {
        if (cell is null || GameStatus is GameResultState.Won or GameResultState.Lost)
        {
            return;
        }

        var previousState = Board.State;
        var newState = Board.RevealCell(cell);
        if (newState == GameResultState.Playing)
        {
            _audioService.PlayReveal();
        }
        await HandleStateTransitionAsync(previousState, newState);
    }

    [RelayCommand]
    private void CellRightClick(Cell? cell)
    {
        if (cell is null || GameStatus is GameResultState.Won or GameResultState.Lost)
        {
            return;
        }

        Board.ToggleMark(cell, _settings.EnableQuestionMark);
        RemainingMines = Board.TotalMines - Board.FlagCount;
        _audioService.PlayFlag();
    }

    [RelayCommand]
    private async Task CellChordAsync(Cell? cell)
    {
        if (cell is null || GameStatus != GameResultState.Playing)
        {
            return;
        }

        var previousState = Board.State;
        var newState = Board.ChordCell(cell);
        if (newState == GameResultState.Playing)
        {
            _audioService.PlayReveal();
        }
        await HandleStateTransitionAsync(previousState, newState);
    }

    private async Task HandleStateTransitionAsync(GameResultState previousState, GameResultState newState)
    {
        GameStatus = newState;
        RemainingMines = Board.TotalMines - Board.FlagCount;

        if (previousState == GameResultState.Ready && newState == GameResultState.Playing)
        {
            _timer.Start();
            Smiley = SmileyState.Smile;
            _audioService.PlayGameBgm();
        }
        else if (newState == GameResultState.Won)
        {
            _timer.Stop();
            Smiley = SmileyState.Cool;
            StatusMessage = "You won!";
            _audioService.PlayWin();
            _audioService.PlayLobbyBgm();
            await SaveResultAsync("Won");
        }
        else if (newState == GameResultState.Lost)
        {
            _timer.Stop();
            Smiley = SmileyState.Dead;
            StatusMessage = "Game over!";
            _ = _audioService.HandleLossAudioAsync();
            await SaveResultAsync("Lost");
        }
    }

    private async Task SaveResultAsync(string result)
    {
        try
        {
            var history = new GameHistory
            {
                UserId = _currentUser.UserId,
                Difficulty = Board.Difficulty.ToString(),
                Rows = Board.Rows,
                Cols = Board.Cols,
                Mines = Board.TotalMines,
                ElapsedSeconds = ElapsedSeconds,
                Result = result
            };

            await _databaseService.SaveGameHistoryAsync(history);
        }
        catch (SqlException)
        {
            StatusMessage = $"{result} (could not save match: SQL Server is unreachable).";
        }
        catch (Exception ex)
        {
            StatusMessage = $"{result} (could not save match: {ex.Message}).";
        }
    }
}
