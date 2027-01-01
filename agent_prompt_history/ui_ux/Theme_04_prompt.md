# UI/UX Polish: Auto-Hide Status Messages, Green Success Text & Navigation Button Icons

> **Language reminder:** Please communicate with me in **Vietnamese** for all explanations and summaries, while keeping all source code, comments, UI text, and documentation files (`*.md`) in **English**.

## Context
Read `AGENTS.md` and `PROGRESS.md` in `TN_Minesweeper/` first. Preserve **MVVM Strict** (no business logic or SQL in `*.xaml.cs`) and keep exact `DynamicResource` parity across all three themes (`ClassicTheme.xaml`, `ModernTheme.xaml`, `ModernDarkTheme.xaml`).

## Tasks

### 1. Auto-Hide `"Load successful"` and Settings Saved Messages
- In `ViewModels/HistoryViewModel.cs`:
  - After `RefreshAsync()` finishes and sets `StatusMessage = "Load successful"`, automatically clear `StatusMessage` after **3 seconds** (`Task.Delay(3000, token)`).
  - Use a `CancellationTokenSource` field so repeated clicks on `Refresh` cancel the previous clear timer cleanly (never wiping out a newer `"Loading..."` or `"Load successful"` message prematurely).
- In `ViewModels/SettingsViewModel.cs`:
  - Apply the same `CancellationTokenSource` + **3-second** auto-clear pattern after `Save()` sets its confirmation `StatusMessage`.
  - Cancel any pending token cleanly on new `Save()` calls (and catch `OperationCanceledException`).

### 2. Ensure `"Load successful"` Is Green (Matching Settings Saved)
- Inspect `Views/HistoryView.xaml` and `Views/SettingsView.xaml`.
- Fix why `"Load successful"` is not consistently showing in green (e.g., verify exact string matching in `DataTrigger` or replace fragile string matching with a clean `[ObservableProperty] private bool isStatusSuccess;` in `HistoryViewModel.cs`).
- Bind its `Foreground` to `{DynamicResource SuccessTextBrush}` so `"Load successful"` matches the exact green color of the saved message in `SettingsView` across **Classic**, **Modern Light**, and **Modern Dark**. Keep `"Loading..."` in `{DynamicResource TextSecondaryBrush}`.

### 3. Add Icons to Navigation Buttons (`Game`, `History`, `Settings`, `Logout`)
- In `MainWindow.xaml`, add crisp **inline vector `Path` icons** (16×16, `Stretch="Uniform"`, `Fill` or `Stroke` bound to `{DynamicResource NavTextBrush}`) paired horizontally with the label inside each navigation button:
  - `Game` (e.g., small bomb/grid or gamepad icon)
  - `History` (e.g., clock/list icon)
  - `Settings` (e.g., gear icon)
  - `Logout` (e.g., exit/door-arrow icon)
- Keep spacing clean (`Margin="0,0,6,0"`, `VerticalAlignment="Center"`) so icons align neatly with text across all 3 themes without clipping or altering the existing `NavButtonStyle` layout.

### 4. Build Verification & Update `PROGRESS.md`
- Run `dotnet build TN_Minesweeper.slnx` to verify **0 errors** (if a running `TN_Minesweeper` process locks the EXE during copy, report clearly that C# compilation has 0 errors).
- Update `TN_Minesweeper/PROGRESS.md` concisely in English to document the auto-clearing status messages, green `"Load successful"` styling, and navigation button vector icons.

## Post-Completion
Summarize all changes briefly in **Vietnamese** and confirm the build status.