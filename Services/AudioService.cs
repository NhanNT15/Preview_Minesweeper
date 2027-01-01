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
    public const string BgmLobbyFile = "bgm_1.mp3";
    public const string BgmGameFile = "bgm_2.mp3";
    // Delay in milliseconds after explosion.wav finishes before resuming bgm_1.mp3.
    public const int ExplosionDelayAfterLossMs = 1500;
    // ---------------------------------------------------------------------------

    private static MediaPlayer? _bgmPlayer;
    private static string? _currentBgmFile;
    private static CancellationTokenSource? _bgmTransitionCts;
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

    public void PlayLobbyBgm() => PlayBgmTrack(BgmLobbyFile);

    public void PlayGameBgm() => PlayBgmTrack(BgmGameFile);

    public void StopBgm()
    {
        CancelPendingBgmTransition();
        _bgmPlayer?.Stop();
    }

    public async Task HandleLossAudioAsync()
    {
        StopBgm();

        var cts = new CancellationTokenSource();
        _bgmTransitionCts = cts;
        var token = cts.Token;

        try
        {
            await PlayExplosionAndWaitAsync(token);
            await Task.Delay(ExplosionDelayAfterLossMs, token);

            if (!token.IsCancellationRequested)
            {
                PlayLobbyBgm();
            }
        }
        catch (OperationCanceledException)
        {
            // Superseded by a new game or track switch.
        }
        finally
        {
            if (ReferenceEquals(_bgmTransitionCts, cts))
            {
                _bgmTransitionCts = null;
            }
            cts.Dispose();
        }
    }

    public void UpdateBgmState()
    {
        var settings = _settingsService.Load();
        if (!settings.EnableMusic)
        {
            _bgmPlayer?.Pause();
            return;
        }

        var targetTrack = _currentBgmFile ?? BgmLobbyFile;
        if (_bgmPlayer is not null && _currentBgmFile == targetTrack)
        {
            _bgmPlayer.Volume = Math.Clamp(settings.MusicVolume, 0.0, 1.0);
            _bgmPlayer.Play();
            return;
        }

        PlayBgmTrack(targetTrack);
    }

    public void Dispose()
    {
        CancelPendingBgmTransition();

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
            _currentBgmFile = null;
        }
    }

    private void PlayBgmTrack(string fileName)
    {
        CancelPendingBgmTransition();

        var settings = _settingsService.Load();
        if (!settings.EnableMusic)
        {
            _currentBgmFile = fileName;
            _bgmPlayer?.Pause();
            return;
        }

        var fullPath = Path.Combine(SoundsFolder, fileName);
        if (!File.Exists(fullPath))
        {
            _currentBgmFile = fileName;
            _bgmPlayer?.Stop();
            return;
        }

        if (_bgmPlayer is null)
        {
            _bgmPlayer = new MediaPlayer();
            _bgmPlayer.MediaEnded += OnBgmMediaEnded;
        }

        if (!string.Equals(_currentBgmFile, fileName, StringComparison.OrdinalIgnoreCase))
        {
            _bgmPlayer.Open(new Uri(fullPath, UriKind.Absolute));
            _currentBgmFile = fileName;
        }

        _bgmPlayer.Volume = Math.Clamp(settings.MusicVolume, 0.0, 1.0);
        _bgmPlayer.Play();
    }

    private static void CancelPendingBgmTransition()
    {
        if (_bgmTransitionCts is null)
        {
            return;
        }

        try
        {
            _bgmTransitionCts.Cancel();
        }
        catch (ObjectDisposedException)
        {
        }
        _bgmTransitionCts = null;
    }

    private async Task PlayExplosionAndWaitAsync(CancellationToken token)
    {
        var settings = _settingsService.Load();
        if (!settings.EnableSound)
        {
            return;
        }

        var fullPath = Path.Combine(SoundsFolder, ExplosionSoundFile);
        if (!File.Exists(fullPath))
        {
            return;
        }

        var tcs = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        var player = new MediaPlayer
        {
            Volume = Math.Clamp(settings.SfxVolume, 0.0, 1.0)
        };

        void Complete()
        {
            player.MediaEnded -= OnEnded;
            player.MediaFailed -= OnFailed;
            player.Close();
            _activeSfxPlayers.Remove(player);
            tcs.TrySetResult();
        }

        void OnEnded(object? sender, EventArgs e) => Complete();
        void OnFailed(object? sender, ExceptionEventArgs e) => Complete();

        player.MediaEnded += OnEnded;
        player.MediaFailed += OnFailed;
        _activeSfxPlayers.Add(player);

        player.Open(new Uri(fullPath, UriKind.Absolute));
        player.Play();

        using var reg = token.Register(() => tcs.TrySetCanceled(token));
        var completed = await Task.WhenAny(tcs.Task, Task.Delay(TimeSpan.FromSeconds(5), token));
        if (completed != tcs.Task)
        {
            Complete();
        }
        else
        {
            await tcs.Task;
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
