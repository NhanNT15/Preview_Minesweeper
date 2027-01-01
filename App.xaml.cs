using System.Windows;
using TN_Minesweeper.Services;

namespace TN_Minesweeper
{
    /// <summary>
    /// Interaction logic for App.xaml
    /// </summary>
    public partial class App : Application
    {
        protected override void OnStartup(StartupEventArgs e)
        {
            base.OnStartup(e);
            var settings = new SettingsService().Load();
            ThemeService.ApplyTheme(settings.ThemeMode, settings.IsDarkMode);
        }
    }
}
