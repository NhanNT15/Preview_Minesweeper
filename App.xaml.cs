using System.Windows;
using TN_Minesweeper.Services;

namespace TN_Minesweeper
{
    /// <summary>
    /// Interaction logic for App.xaml
    /// </summary>
    public partial class App : Application
    {
        private AudioService? _audioService;

        protected override void OnStartup(StartupEventArgs e)
        {
            base.OnStartup(e);
            var settingsService = new SettingsService();
            var settings = settingsService.Load();
            ThemeService.ApplyTheme(settings.ThemeMode, settings.IsDarkMode);

            _audioService = new AudioService(settingsService);
            _audioService.PlayLobbyBgm();
        }

        protected override void OnExit(ExitEventArgs e)
        {
            _audioService?.StopBgm();
            _audioService?.Dispose();
            base.OnExit(e);
        }
    }
}
