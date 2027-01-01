using System.Windows;

namespace TN_Minesweeper.Services;

/// <summary>
/// Dynamically swaps the active theme ResourceDictionary (Classic or Modern) in Application resources.
/// </summary>
public static class ThemeService
{
    private const string ClassicUri = "Resources/Themes/ClassicTheme.xaml";
    private const string ModernUri = "Resources/Themes/ModernTheme.xaml";

    public static void ApplyTheme(string? themeMode)
    {
        var app = Application.Current;
        if (app is null)
        {
            return;
        }

        var isModern = string.Equals(themeMode, "Modern", StringComparison.OrdinalIgnoreCase);
        var targetUri = new Uri(isModern ? ModernUri : ClassicUri, UriKind.Relative);

        var dictionaries = app.Resources.MergedDictionaries;
        for (var i = dictionaries.Count - 1; i >= 0; i--)
        {
            var source = dictionaries[i].Source?.OriginalString;
            if (source is not null && source.Contains("Resources/Themes/", StringComparison.OrdinalIgnoreCase))
            {
                dictionaries.RemoveAt(i);
            }
        }

        dictionaries.Add(new ResourceDictionary { Source = targetUri });
    }
}
