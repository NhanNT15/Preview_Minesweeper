using System.IO;
using System.Windows.Media;

namespace TN_Minesweeper.Services;

/// <summary>
/// Plays custom SFX and looping background music from Resources/Sounds.
/// Missing audio files are ignored safely without throwing exceptions.
/// </summary>
public sealed class AudioService : IDisposable
{
    // --- Centralized Audio Asset Paths (customize filenames or paths here) ---
    public static readonly string SoundsFolder = Path.Combine(AppContext.BaseDirectory, "Resources", "Sounds");
    public const string ClickSoundFile = "click.wav";
    public const string FlagSoundFile = "flag.wav";
    public const string ExplosionSoundFile = "explosion.wav";
    public const string WinSoundFile = "win.wav";
    public const string BgmFile = "bgm.mp3";
    // ---------------------------------------------------------------------------

    private static MediaPlayer? _bgmPlayer;
    private static bool _bgmLoaded;
    private readonly List<MediaPlayer> _activeSfxPlayers = [];
    private readonly SettingsService _settingsService;

    public AudioService(SettingsService settingsService)
    {
        _settingsService = settingsService;
    }

    public void PlayReveal() => PlaySfx(ClickSoundFile);

    public void PlayFlag() => PlaySfx(FlagSoundFile);

    public void PlayWin() => PlaySfx(WinSoundFile);

    public void PlayLoss() => PlaySfx(ExplosionSoundFile);

    public void StartBgm()
    {
        var settings = _settingsService.Load();
        if (!settings.EnableMusic)
        {
            return;
        }

        var fullPath = Path.Combine(SoundsFolder, BgmFile);
        if (!File.Exists(fullPath))
        {
            return;
        }

        if (_bgmPlayer is null)
        {
            _bgmPlayer = new MediaPlayer();
            _bgmPlayer.MediaEnded += OnBgmMediaEnded;
        }

        if (!_bgmLoaded)
        {
            _bgmPlayer.Open(new Uri(fullPath, UriKind.Absolute));
            _bgmLoaded = true;
        }

        _bgmPlayer.Volume = Math.Clamp(settings.MusicVolume, 0.0, 1.0);
        _bgmPlayer.Play();
    }

    public void StopBgm()
    {
        _bgmPlayer?.Pause();
    }

    public void UpdateBgmState()
    {
        var settings = _settingsService.Load();
        if (!settings.EnableMusic)
        {
            StopBgm();
            return;
        }

        if (_bgmPlayer is not null && _bgmLoaded)
        {
            _bgmPlayer.Volume = Math.Clamp(settings.MusicVolume, 0.0, 1.0);
            _bgmPlayer.Play();
            return;
        }

        StartBgm();
    }

    public void Dispose()
    {
        foreach (var player in _activeSfxPlayers.ToArray())
        {
            player.Close();
        }
        _activeSfxPlayers.Clear();

        if (_bgmPlayer is not null)
        {
            _bgmPlayer.MediaEnded -= OnBgmMediaEnded;
            _bgmPlayer.Stop();
            _bgmPlayer.Close();
            _bgmPlayer = null;
            _bgmLoaded = false;
        }
    }

    private void PlaySfx(string fileName)
    {
        var settings = _settingsService.Load();
        if (!settings.EnableSound)
        {
            return;
        }

        var fullPath = Path.Combine(SoundsFolder, fileName);
        if (!File.Exists(fullPath))
        {
            return;
        }

        var player = new MediaPlayer
        {
            Volume = Math.Clamp(settings.SfxVolume, 0.0, 1.0)
        };

        void Cleanup(object? sender, EventArgs e)
        {
            player.MediaEnded -= Cleanup;
            player.MediaFailed -= CleanupFailed;
            player.Close();
            _activeSfxPlayers.Remove(player);
        }

        void CleanupFailed(object? sender, ExceptionEventArgs e) => Cleanup(sender, EventArgs.Empty);

        player.MediaEnded += Cleanup;
        player.MediaFailed += CleanupFailed;
        _activeSfxPlayers.Add(player);

        player.Open(new Uri(fullPath, UriKind.Absolute));
        player.Play();
    }

    private static void OnBgmMediaEnded(object? sender, EventArgs e)
    {
        if (_bgmPlayer is null)
        {
            return;
        }

        _bgmPlayer.Position = TimeSpan.Zero;
        _bgmPlayer.Play();
    }
}
