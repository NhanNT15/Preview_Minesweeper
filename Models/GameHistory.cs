namespace TN_Minesweeper.Models;

/// <summary>
/// Represents a single completed Minesweeper match record.
/// </summary>
public class GameHistory
{
    public int HistoryId { get; set; }
    public int UserId { get; set; }
    public string Username { get; set; } = string.Empty;
    public string Difficulty { get; set; } = string.Empty;
    public int Rows { get; set; }
    public int Cols { get; set; }
    public int Mines { get; set; }
    public int ElapsedSeconds { get; set; }
    public string Result { get; set; } = string.Empty;
    public DateTime PlayedAt { get; set; }
}
