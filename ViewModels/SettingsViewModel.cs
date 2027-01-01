using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using TN_Minesweeper.Models;
using TN_Minesweeper.Services;

namespace TN_Minesweeper.ViewModels;

/// <summary>
/// Manages user preferences persisted to settings.json via SettingsService.
/// </summary>
public partial class SettingsViewModel : ObservableObject
{
    private readonly SettingsService _settingsService;

    public string[] Difficulties { get; } = ["Beginner", "Intermediate", "Expert"];
    public string[] Themes { get; } = ["Classic", "Modern"];

    [ObservableProperty]
    private string _defaultDifficulty;

    [ObservableProperty]
    private string _themeMode;

    [ObservableProperty]
    private bool _isDarkMode;

    public bool IsModernTheme => string.Equals(ThemeMode, "Modern", StringComparison.OrdinalIgnoreCase);

    [ObservableProperty]
    private bool _enableQuestionMark;

    [ObservableProperty]
    private bool _enableSound;

    [ObservableProperty]
    private string _statusMessage = string.Empty;

    public SettingsViewModel(SettingsService settingsService)
    {
        _settingsService = settingsService;
        var current = _settingsService.Load();

        _defaultDifficulty = current.Difficulty;
        _themeMode = current.ThemeMode;
        _isDarkMode = current.IsDarkMode;
        _enableQuestionMark = current.EnableQuestionMark;
        _enableSound = current.EnableSound;
    }

    partial void OnThemeModeChanged(string value) => OnPropertyChanged(nameof(IsModernTheme));

    [RelayCommand]
    private void Save()
    {
        _settingsService.Save(new GameSettings
        {
            Difficulty = DefaultDifficulty,
            ThemeMode = ThemeMode,
            IsDarkMode = IsDarkMode,
            EnableQuestionMark = EnableQuestionMark,
            EnableSound = EnableSound
        });

        ThemeService.ApplyTheme(ThemeMode, IsDarkMode);
        StatusMessage = "Settings saved.";
    }
}
