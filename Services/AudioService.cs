using System.Media;

namespace TN_Minesweeper.Services;

/// <summary>
/// Plays lightweight built-in Windows audio cues when sound is enabled in settings.
/// </summary>
public class AudioService
{
    private readonly SettingsService _settingsService;

    public AudioService(SettingsService settingsService)
    {
        _settingsService = settingsService;
    }

    public void PlayReveal()
    {
        if (!IsSoundEnabled())
        {
            return;
        }

        SystemSounds.Beep.Play();
    }

    public void PlayFlag()
    {
        if (!IsSoundEnabled())
        {
            return;
        }

        SystemSounds.Asterisk.Play();
    }

    public void PlayWin()
    {
        if (!IsSoundEnabled())
        {
            return;
        }

        SystemSounds.Exclamation.Play();
    }

    public void PlayLoss()
    {
        if (!IsSoundEnabled())
        {
            return;
        }

        SystemSounds.Hand.Play();
    }

    private bool IsSoundEnabled() => _settingsService.Load().EnableSound;
}
