# UI/UX Fix: Dark Mode Icon Visibility & History Refresh Feedback

> **Language reminder:** Please communicate with me in **Vietnamese** for all explanations and summaries, while keeping all source code, comments, UI text, and documentation files (`*.md`) in **English**.

## Context
Read `AGENTS.md` and `PROGRESS.md` in `TN_Minesweeper/` first. Preserve **MVVM Strict** (no business logic or SQL in `*.xaml.cs`) and keep exact parity of `DynamicResource` keys across all three theme dictionaries (`ClassicTheme.xaml`, `ModernTheme.xaml`, `ModernDarkTheme.xaml`).

## Tasks

### 1. Fix Flag, Question Mark (`?`), Mine/Bomb & Smiley Emoji Contrast in Dark Mode
- Inspect `Views/GameView.xaml` and all 3 theme files (`Resources/Themes/ClassicTheme.xaml`, `Resources/Themes/ModernTheme.xaml`, `Resources/Themes/ModernDarkTheme.xaml`).
- Add matching `DynamicResource` brush keys to all 3 themes (e.g., `FlagIconBrush`, `QuestionIconBrush`, `MineIconBrush`, `MineExplodedBackgroundBrush`, `SmileyBackgroundBrush`, `SmileyBorderBrush`) so icons are crisp and high-contrast in every theme:
  - **Classic & Modern Light:** Keep classic high-contrast dark mine / red flag / dark-blue or bold `?`.
  - **Modern Dark (`ModernDarkTheme.xaml`):**
    - Use bright, vivid foreground colors on dark tiles (e.g., bright coral/red `#F87171` for flag, warm amber/cyan `#FBBF24` or `#38BDF8` for `?`, crisp light silver/white `#F1F5F9` for mines so they never blend into dark cells).
    - Give `MineExplodedBackgroundBrush` a clear glowing red tone (e.g., `#DC2626`) with crisp dark/white contrast.
    - Give `SmileyButtonStyle` a slightly lifted slate/blue surface (`#334155` with subtle `#64748B` border and hover glow) so the smiley emoji stands out clearly.
    - If mines/flags use Unicode glyphs or emoji that render too dark on Windows, switch them to crisp high-contrast `Path` vector icons or explicitly colored `TextBlock` glyphs where `Foreground` applies cleanly.

### 2. Add Intentional Loading Delay & `"Load successful"` Feedback on History Refresh
- Inspect `ViewModels/HistoryViewModel.cs` and `Views/HistoryView.xaml`.
- Update `RefreshCommand` (and initial load flow if appropriate) so the user clearly sees feedback:
  1. Add `[ObservableProperty] private string statusMessage = string.Empty;` (and a subtle status banner/label in `HistoryView.xaml` near the `Refresh` button, styled via `DynamicResource`).
  2. When `Refresh` is clicked:
     - Set `IsLoading = true`, clear `ErrorMessage`, set `StatusMessage = "Loading..."`.
     - Hide or defer showing the updated data while loading (e.g., bind `DataGrid` visibility or clear temporary lists until data is ready).
     - Fetch `PersonalHistory` and `Leaderboard` from `DatabaseService` **alongside** a minimum visible delay (e.g., `await Task.WhenAll(loadTask, Task.Delay(700))` or measuring elapsed time so loading stays visible for at least `700ms–900ms` even when SQL Server responds instantly).
     - Only **after** both the query and minimum delay complete successfully:
       - Set `IsLoading = false`.
       - Set `StatusMessage = "Load successful"`.
       - **Then** assign the newly fetched items into `PersonalHistory` and `Leaderboard` so the fresh data appears right as `"Load successful"` is shown.
     - If an exception occurs, set `IsLoading = false`, clear `StatusMessage`, and surface the friendly `ErrorMessage` as before.

### 3. Build Verification & Update `PROGRESS.md`
- Run `dotnet build TN_Minesweeper.slnx` to verify **0 errors**.
- Update `TN_Minesweeper/PROGRESS.md` concisely in English to note the Dark Mode icon contrast fix and `HistoryViewModel` refresh delay/`Load successful` status feedback.

## Post-Completion
Summarize the changes briefly in **Vietnamese** and confirm the build status.