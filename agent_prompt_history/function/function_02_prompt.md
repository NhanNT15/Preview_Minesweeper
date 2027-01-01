# Feature: Dynamic State-Based BGM (`bgm_1` Lobby/Idle ↔ `bgm_2` Active Match)

> **Language reminder:** Please communicate with me in **Vietnamese** for all explanations and summaries, while keeping all source code, comments, UI text, and documentation files (`*.md`) in **English**.

## Context
Read `AGENTS.md` and `PROGRESS.md` in `TN_Minesweeper/` first. Preserve **MVVM Strict** (no game logic in `*.xaml.cs`).

Instead of a manual BGM selector in Settings, implement **dynamic state-based background music**:
- **`bgm_1.mp3`** plays from app startup through Login, History, Settings, and while idle on the game board **before** the first cell click (and after a game ends).
- **`bgm_2.mp3`** plays **only during an active match** (starts on the first click, loops during play).
- **On Loss (Explosion):** Stop `bgm_2.mp3` immediately, play `explosion.wav`, wait for `explosion.wav` to finish (plus a configurable delay, e.g., `1000ms`), and then resume `bgm_1.mp3`.

## Tasks

### 1. Upgrade `Services/AudioService.cs`
- At the top of `AudioService.cs`, define clearly commented constants:
  - `BgmLobbyFile = "bgm_1.mp3"`
  - `BgmGameFile = "bgm_2.mp3"`
  - `ExplosionDelayAfterLossMs = 1000` *(delay in milliseconds after `explosion.wav` finishes before resuming `bgm_1.mp3`)*
- Keep a dedicated `_bgmPlayer` (`MediaPlayer`) and track the currently loaded BGM key/filename so switching only restarts playback when the track actually changes.
- Add clean state methods:
  - `PlayLobbyBgm()`: loops `bgm_1.mp3` (cancels any pending delayed BGM switch).
  - `PlayGameBgm()`: loops `bgm_2.mp3` (cancels any pending delayed BGM switch).
  - `StopBgm()`: stops the current BGM (also cancels any pending delayed BGM switch).
  - `HandleLossAudioAsync()`:
    1. Immediately stops `bgm_2.mp3`.
    2. Cancels any previous pending transition using a `CancellationTokenSource`.
    3. Plays `explosion.wav` (if `EnableSound` is true and file exists).
    4. Waits for `explosion.wav` playback to complete (`MediaEnded` via `TaskCompletionSource` with a safe timeout fallback if the file is missing/fails) **plus** `ExplosionDelayAfterLossMs`.
    5. If **not cancelled** (e.g., user didn't restart a new game or switch tracks in the meantime), calls `PlayLobbyBgm()`.
- Ensure `UpdateBgmState()` respects `EnableMusic` and `MusicVolume` and preserves whichever track (`bgm_1` or `bgm_2`) is currently active without restarting it unnecessarily.
- Handle missing files silently (`File.Exists`) so the app never crashes.

### 2. Wire State Transitions in `App.xaml.cs` & `ViewModels/GameViewModel.cs`
- **`App.xaml.cs`:** On startup, call `AudioService.PlayLobbyBgm()`.
- **`GameViewModel.cs`:**
  - **First cell click (match starts):** call `AudioService.PlayGameBgm()`.
  - **Reset / New Game (Smiley button or difficulty change):** call `AudioService.PlayLobbyBgm()` (cancelling any pending loss delay).
  - **Win:** call `AudioService.PlayWin()` and switch back to `AudioService.PlayLobbyBgm()`.
  - **Loss (mine hit):** call `AudioService.HandleLossAudioAsync()` (fire-and-forget safely without blocking the UI thread).
- **Navigating away from `GameView`** (optional safeguard in `MainViewModel.cs`): when switching to `HistoryView` or `SettingsView`, keep `bgm_1.mp3` playing (if navigating out mid-game, call `AudioService.PlayLobbyBgm()`).

### 3. Build Verification & Update `PROGRESS.md`
- Run `dotnet build TN_Minesweeper.slnx` to verify **0 errors**.
- Update `PROGRESS.md` concisely in English with the dynamic `bgm_1` / `bgm_2` state-based audio flow and the `ExplosionDelayAfterLossMs` constant.

## Post-Completion
Briefly summarize the changes in **Vietnamese**, highlighting the exact constants at the top of `Services/AudioService.cs` so I can adjust the filenames (`bgm_1.mp3`, `bgm_2.mp3`) or the delay duration (`ExplosionDelayAfterLossMs`) anytime.