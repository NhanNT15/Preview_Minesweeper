using System.IO;
using System.Text.Json;
using TN_Minesweeper.Models;

namespace TN_Minesweeper.Services;

/// <summary>
/// Loads and saves GameSettings to settings.json in AppContext.BaseDirectory.
/// </summary>
public class SettingsService
{
    private static readonly JsonSerializerOptions JsonOptions = new() { WriteIndented = true };
    private readonly string _settingsPath = Path.Combine(AppContext.BaseDirectory, "settings.json");

    public GameSettings Load()
    {
        if (!File.Exists(_settingsPath))
        {
            return new GameSettings();
        }

        try
        {
            var json = File.ReadAllText(_settingsPath);
            return JsonSerializer.Deserialize<GameSettings>(json) ?? new GameSettings();
        }
        catch
        {
            return new GameSettings();
        }
    }

    public void Save(GameSettings settings)
    {
        ArgumentNullException.ThrowIfNull(settings);
        var json = JsonSerializer.Serialize(settings, JsonOptions);
        File.WriteAllText(_settingsPath, json);
    }
}
