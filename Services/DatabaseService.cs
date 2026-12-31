using System.IO;
using System.Text.Json;
using Microsoft.Data.SqlClient;
using TN_Minesweeper.Models;

namespace TN_Minesweeper.Services;

/// <summary>
/// Pure ADO.NET data access service for SQL Server (MinesweeperDB).
/// Uses parameterized queries to prevent SQL injection.
/// </summary>
public class DatabaseService
{
    private readonly string _connectionString;

    public DatabaseService()
    {
        _connectionString = LoadConnectionString();
    }

    public DatabaseService(string connectionString)
    {
        _connectionString = connectionString;
    }

    private static string LoadConnectionString()
    {
        var configPath = Path.Combine(AppContext.BaseDirectory, "appsettings.json");
        if (!File.Exists(configPath))
        {
            throw new FileNotFoundException("Configuration file appsettings.json was not found.", configPath);
        }

        var json = File.ReadAllText(configPath);
        using var document = JsonDocument.Parse(json);

        if (document.RootElement.TryGetProperty("ConnectionStrings", out var connectionStrings) &&
            connectionStrings.TryGetProperty("DefaultConnection", out var defaultConnection))
        {
            var value = defaultConnection.GetString();
            if (!string.IsNullOrWhiteSpace(value))
            {
                return value;
            }
        }

        throw new InvalidOperationException("ConnectionStrings:DefaultConnection is missing or empty in appsettings.json.");
    }

    /// <summary>
    /// Fetches an existing user by username, or inserts a new user record if not found.
    /// </summary>
    public async Task<User> GetOrCreateUserAsync(string username)
    {
        var trimmed = username.Trim();
        if (string.IsNullOrWhiteSpace(trimmed))
        {
            throw new ArgumentException("Username cannot be empty.", nameof(username));
        }

        await using var connection = new SqlConnection(_connectionString);
        await connection.OpenAsync();

        // 1. Try to find the existing user
        const string selectSql = """
            SELECT UserId, Username, CreatedAt
            FROM dbo.Users
            WHERE Username = @Username;
            """;

        await using (var selectCmd = new SqlCommand(selectSql, connection))
        {
            selectCmd.Parameters.AddWithValue("@Username", trimmed);
            await using var reader = await selectCmd.ExecuteReaderAsync();
            if (await reader.ReadAsync())
            {
                return new User
                {
                    UserId = reader.GetInt32(0),
                    Username = reader.GetString(1),
                    CreatedAt = reader.GetDateTime(2)
                };
            }
        }

        // 2. Insert a new user and return the generated UserId and CreatedAt
        const string insertSql = """
            INSERT INTO dbo.Users (Username)
            OUTPUT INSERTED.UserId, INSERTED.Username, INSERTED.CreatedAt
            VALUES (@Username);
            """;

        await using var insertCmd = new SqlCommand(insertSql, connection);
        insertCmd.Parameters.AddWithValue("@Username", trimmed);
        await using var insertReader = await insertCmd.ExecuteReaderAsync();
        if (await insertReader.ReadAsync())
        {
            return new User
            {
                UserId = insertReader.GetInt32(0),
                Username = insertReader.GetString(1),
                CreatedAt = insertReader.GetDateTime(2)
            };
        }

        throw new InvalidOperationException("Failed to create user record.");
    }

    /// <summary>
    /// Saves a completed game match to the GameHistories table.
    /// </summary>
    public async Task SaveGameHistoryAsync(GameHistory history)
    {
        ArgumentNullException.ThrowIfNull(history);

        await using var connection = new SqlConnection(_connectionString);
        await connection.OpenAsync();

        const string insertSql = """
            INSERT INTO dbo.GameHistories (UserId, Difficulty, Rows, Cols, Mines, ElapsedSeconds, Result)
            VALUES (@UserId, @Difficulty, @Rows, @Cols, @Mines, @ElapsedSeconds, @Result);
            """;

        await using var cmd = new SqlCommand(insertSql, connection);
        cmd.Parameters.AddWithValue("@UserId", history.UserId);
        cmd.Parameters.AddWithValue("@Difficulty", history.Difficulty);
        cmd.Parameters.AddWithValue("@Rows", history.Rows);
        cmd.Parameters.AddWithValue("@Cols", history.Cols);
        cmd.Parameters.AddWithValue("@Mines", history.Mines);
        cmd.Parameters.AddWithValue("@ElapsedSeconds", history.ElapsedSeconds);
        cmd.Parameters.AddWithValue("@Result", history.Result);

        await cmd.ExecuteNonQueryAsync();
    }

    /// <summary>
    /// Retrieves match history for a specific user, ordered by most recent first.
    /// </summary>
    public async Task<List<GameHistory>> GetHistoryByUserAsync(int userId)
    {
        var results = new List<GameHistory>();

        await using var connection = new SqlConnection(_connectionString);
        await connection.OpenAsync();

        const string sql = """
            SELECT h.HistoryId, h.UserId, u.Username, h.Difficulty, h.Rows, h.Cols, h.Mines, h.ElapsedSeconds, h.Result, h.PlayedAt
            FROM dbo.GameHistories h
            INNER JOIN dbo.Users u ON h.UserId = u.UserId
            WHERE h.UserId = @UserId
            ORDER BY h.PlayedAt DESC;
            """;

        await using var cmd = new SqlCommand(sql, connection);
        cmd.Parameters.AddWithValue("@UserId", userId);

        await using var reader = await cmd.ExecuteReaderAsync();
        while (await reader.ReadAsync())
        {
            results.Add(ReadGameHistory(reader));
        }

        return results;
    }

    /// <summary>
    /// Retrieves the Top N winning matches for a given difficulty, ordered by fastest time.
    /// </summary>
    public async Task<List<GameHistory>> GetLeaderboardAsync(string difficulty, int top = 10)
    {
        var results = new List<GameHistory>();

        await using var connection = new SqlConnection(_connectionString);
        await connection.OpenAsync();

        const string sql = """
            SELECT TOP (@Top) h.HistoryId, h.UserId, u.Username, h.Difficulty, h.Rows, h.Cols, h.Mines, h.ElapsedSeconds, h.Result, h.PlayedAt
            FROM dbo.GameHistories h
            INNER JOIN dbo.Users u ON h.UserId = u.UserId
            WHERE h.Difficulty = @Difficulty AND h.Result = N'Won'
            ORDER BY h.ElapsedSeconds ASC, h.PlayedAt ASC;
            """;

        await using var cmd = new SqlCommand(sql, connection);
        cmd.Parameters.AddWithValue("@Top", top);
        cmd.Parameters.AddWithValue("@Difficulty", difficulty);

        await using var reader = await cmd.ExecuteReaderAsync();
        while (await reader.ReadAsync())
        {
            results.Add(ReadGameHistory(reader));
        }

        return results;
    }

    private static GameHistory ReadGameHistory(SqlDataReader reader) => new()
    {
        HistoryId = reader.GetInt32(0),
        UserId = reader.GetInt32(1),
        Username = reader.GetString(2),
        Difficulty = reader.GetString(3),
        Rows = reader.GetInt32(4),
        Cols = reader.GetInt32(5),
        Mines = reader.GetInt32(6),
        ElapsedSeconds = reader.GetInt32(7),
        Result = reader.GetString(8),
        PlayedAt = reader.GetDateTime(9)
    };
}
