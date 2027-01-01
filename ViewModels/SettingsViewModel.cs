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
    private readonly AudioService _audioService;
    private CancellationTokenSource? _statusCts;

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
    private bool _enableMusic;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(SfxVolumePercent))]
    private double _sfxVolume;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(MusicVolumePercent))]
    private double _musicVolume;

    public string SfxVolumePercent => $"{Math.Round(SfxVolume * 100):0}%";
    public string MusicVolumePercent => $"{Math.Round(MusicVolume * 100):0}%";

    [ObservableProperty]
    private string _statusMessage = string.Empty;

    public SettingsViewModel(SettingsService settingsService)
    {
        _settingsService = settingsService;
        _audioService = new AudioService(_settingsService);
        var current = _settingsService.Load();

        _defaultDifficulty = current.Difficulty;
        _themeMode = current.ThemeMode;
        _isDarkMode = current.IsDarkMode;
        _enableQuestionMark = current.EnableQuestionMark;
        _enableSound = current.EnableSound;
        _enableMusic = current.EnableMusic;
        _sfxVolume = Math.Clamp(current.SfxVolume, 0.0, 1.0);
        _musicVolume = Math.Clamp(current.MusicVolume, 0.0, 1.0);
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
            EnableSound = EnableSound,
            EnableMusic = EnableMusic,
            SfxVolume = SfxVolume,
            MusicVolume = MusicVolume
        });

        ThemeService.ApplyTheme(ThemeMode, IsDarkMode);
        _audioService.UpdateBgmState();
        StatusMessage = "Settings saved.";
        _ = ClearStatusAfterDelayAsync();
    }

    private async Task ClearStatusAfterDelayAsync()
    {
        _statusCts?.Cancel();
        _statusCts?.Dispose();
        var cts = new CancellationTokenSource();
        _statusCts = cts;
        try
        {
            await Task.Delay(3000, cts.Token);
            StatusMessage = string.Empty;
        }
        catch (OperationCanceledException)
        {
            // Superseded by a newer save action.
        }
    }
}
