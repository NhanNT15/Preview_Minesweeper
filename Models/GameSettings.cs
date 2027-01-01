namespace TN_Minesweeper.Models;

/// <summary>
/// Stores user preferences persisted to settings.json.
/// </summary>
public class GameSettings
{
    public string Difficulty { get; set; } = "Beginner";
    public string ThemeMode { get; set; } = "Classic";
    public bool IsDarkMode { get; set; } = false;
    public bool EnableQuestionMark { get; set; } = true;
    public bool EnableSound { get; set; } = true;
}
