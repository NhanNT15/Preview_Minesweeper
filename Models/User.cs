namespace TN_Minesweeper.Models;

/// <summary>
/// Represents a player account identified by a unique username.
/// </summary>
public class User
{
    public int UserId { get; set; }
    public string Username { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}
