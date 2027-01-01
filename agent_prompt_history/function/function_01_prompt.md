# Custom Audio Scaffolding & Updated Settings UI (Ready for Drop-In Assets)

> **Language reminder:** Please communicate with me in **Vietnamese** for all explanations and summaries, while keeping all source code, comments, UI text, and documentation files (`*.md`) in **English**.

## Context
Read `AGENTS.md` and `PROGRESS.md` in `TN_Minesweeper/` first. Preserve **MVVM Strict** (no game logic or SQL in `*.xaml.cs`) and maintain exact `DynamicResource` parity across all three themes (`ClassicTheme.xaml`, `ModernTheme.xaml`, `ModernDarkTheme.xaml`).

The user wants the **full audio architecture and updated Settings UI** built now, **without** actual audio files yet. Missing files must never crash the app; later, the user will simply drop audio files into `Resources/Sounds/` and adjust the centralized path constants if needed.

## Tasks

### 1. Prepare Asset Folder & Safe `.csproj` Configuration
- Create an empty `TN_Minesweeper/Resources/Sounds/` folder (you may add a tiny `README.txt` inside listing the expected filenames so Git tracks the folder).
- Update `TN_Minesweeper.csproj` so any files placed under `Resources\Sounds\**\*` are copied to the output directory (`CopyToOutputDirectory=PreserveNewest`), ensuring `dotnet build` succeeds cleanly even when no audio files exist yet.

### 2. Upgrade `Services/AudioService.cs` with Centralized Paths
- Define clearly commented **path constants right at the top** of `AudioService.cs` so the user can easily customize filenames or paths later:
  - `SoundsFolder` (`Path.Combine(AppContext.BaseDirectory, "Resources", "Sounds")`)
  - `ClickSoundFile = "click.wav"` (reveal / chord)
  - `FlagSoundFile = "flag.wav"` (flag / question mark toggle)
  - `ExplosionSoundFile = "explosion.wav"` (mine hit / loss)
  - `WinSoundFile = "win.wav"` (victory)
  - `BgmFile = "bgm.mp3"` (looping background music)
- **Safe Playback (No Crashes on Missing Files):**
  - Always check `File.Exists(fullPath)` before opening/playing any audio file. If missing, fail silently (return cleanly without throwing exceptions).
- **SFX Playback (`PlayReveal()`, `PlayFlag()`, `PlayWin()`, `PlayLoss()`):**
  - Use independent `System.Windows.Media.MediaPlayer` instances (or lightweight per-play SFX handling) so rapid clicks never cut off the background music.
  - Respect `EnableSound` and `SfxVolume` (`0.0`–`1.0`).
- **Background Music Playback (`StartBgm()`, `StopBgm()`, `UpdateBgmState()`):**
  - Use a dedicated `MediaPlayer` instance for `bgm.mp3` with seamless looping (`MediaEnded` resets `Position` to `TimeSpan.Zero` and calls `Play()`).
  - Respect `EnableMusic` and `MusicVolume` (`0.0`–`1.0`).
- Provide a `Dispose()` / cleanup method called on app exit so `MediaPlayer` resources are released cleanly.

### 3. Update `Models/GameSettings.cs`
- Keep existing properties and add:
  - `public bool EnableMusic { get; set; } = true;`
  - `public double SfxVolume { get; set; } = 0.8;`
  - `public double MusicVolume { get; set; } = 0.4;`

### 4. Update `ViewModels/SettingsViewModel.cs` & `Views/SettingsView.xaml`
- In `SettingsViewModel.cs`:
  - Add `[ObservableProperty]` fields for `enableMusic`, `sfxVolume`, and `musicVolume`.
  - Add clean display percentage properties if helpful (or bind slider with `StringFormat` in XAML).
  - In `Save()`, persist all audio settings via `SettingsService.Save(...)` and immediately call `AudioService.UpdateBgmState()` so volume and mute changes apply live.
- In `Views/SettingsView.xaml`:
  - Add an **Audio** section neatly aligned with the existing card layout:
    - `Sound Effects (SFX)` checkbox/toggle bound to `EnableSound`
    - `SFX Volume` `Slider` (`Minimum="0"`, `Maximum="1"`, `TickFrequency="0.05"`, bound to `SfxVolume`, disabled when `EnableSound` is `false`, showing percentage e.g. `80%`)
    - `Background Music` checkbox/toggle bound to `EnableMusic`
    - `Music Volume` `Slider` (`Minimum="0"`, `Maximum="1"`, `TickFrequency="0.05"`, bound to `MusicVolume`, disabled when `EnableMusic` is `false`, showing percentage e.g. `40%`)
  - Style the labels and `Slider`s cleanly using `DynamicResource` keys so they look crisp in **Classic**, **Modern Light**, and **Modern Dark**.

### 5. Wire Lifecycle in `App.xaml.cs`
- On startup, load `GameSettings` and call `AudioService.StartBgm()` (it will safely do nothing if `EnableMusic` is `false` or `bgm.mp3` is not present yet).
- On app exit (`OnExit`), call `AudioService.StopBgm()` / cleanup.

### 6. Build Verification & Update `PROGRESS.md`
- Run `dotnet build TN_Minesweeper.slnx` and verify **0 errors**.
- Update `TN_Minesweeper/PROGRESS.md` concisely in English to document the custom audio scaffold, new `GameSettings` properties, and updated `SettingsView`.

## Post-Completion
Briefly summarize the changes in **Vietnamese**, including the exact line/constants at the top of `Services/AudioService.cs` where I can update file names/paths later.