# Project Progress

## Current Status
- Completed phases: Phase 1 (Data layer & models), Phase 2 (Core gameplay, navigation, basic Login & Game views), Phase 3 (History, Leaderboard, Settings & SQL error handling), Phase 4 (Classic & Modern themes, live theme switching, Smiley expression feedback, window auto-sizing & sound effects), UI/UX Theme Overhaul (independent Win98/XP Classic & AI Blue Gradient Modern themes synchronized across all screens).
- Build status: `dotnet build TN_Minesweeper.slnx` succeeded (0 errors, 3 NU1903 warnings).
- Last updated: 2027-01-01.

## Files Modified in UI/UX Theme Overhaul
- `Resources/Themes/ClassicTheme.xaml` — Authentic Win98/XP theme: `#C0C0C0` surface, crisp 3D raised/sunken bevel buttons (with 1px press shift), sunken `TextBox`, square sunken `CheckBox`, Win98 `ComboBox` dropdown, bordered `TabControl`/`DataGrid`, black/red LED counters, and classic board tiles.
- `Resources/Themes/ModernTheme.xaml` — Contemporary AI Blue Gradient theme (`#1E3A8A` → `#2563EB` → `#06B6D4` nav/accents, `#EFF6FF` → `#E0F2FE` background), rounded gradient buttons, translucent nav buttons, pill **toggle switch** `CheckBox` template, rounded chevron `ComboBox`, rounded cards/inputs, clean `DataGrid` with hover rows, and rounded board tiles.
- `MainWindow.xaml` — Switched nav text, status text, and nav buttons to `DynamicResource` (`NavTextBrush`, `NavStatusTextBrush`, `NavButtonStyle`).
- `Views/LoginView.xaml` — Wrapped in `CardBorderStyle` and replaced all hardcoded colors with `DynamicResource`; applied `PrimaryButtonStyle` to `Play`.
- `Views/HistoryView.xaml` — Constrained size (`Width="760"`, `MaxHeight="560"`) with scrollable `DataGrid`s, wrapped in `CardBorderStyle`, applied `PrimaryButtonStyle` to `Refresh`, and replaced all hardcoded colors with `DynamicResource`.
- `Views/SettingsView.xaml` — Wrapped in `CardBorderStyle`, applied `PrimaryButtonStyle` to `Save`, and replaced all hardcoded colors with `DynamicResource`.

## Shared Theme `DynamicResource` Keys (Exact Parity in Both Themes)
- **Brushes:** `AppBackgroundBrush`, `NavBackgroundBrush`, `NavBorderBrush`, `NavTextBrush`, `NavStatusTextBrush`, `PanelBackgroundBrush`, `PanelBorderBrush`, `CardBackgroundBrush`, `CardBorderBrush`, `LedBackgroundBrush`, `LedForegroundBrush`, `TextPrimaryBrush`, `TextSecondaryBrush`, `AccentBrush`, `SuccessTextBrush`, `ErrorTextBrush`, `ErrorBackgroundBrush`, `ErrorBorderBrush`, `InputBackgroundBrush`, `InputBorderBrush`, `InputFocusBorderBrush`.
- **Named Styles:** `CardBorderStyle`, `LedPanelStyle`, `LedTextStyle`, `PrimaryButtonStyle`, `NavButtonStyle`, `SmileyButtonStyle`, `CellButtonStyle`.
- **Implicit Styles:** `Button`, `TextBox`, `CheckBox` (Win98 checkbox / Modern toggle switch), `ComboBox`, `ComboBoxItem`, `TabControl`, `TabItem`, `DataGrid`, `DataGridColumnHeader` (+ `DataGridRow` hover in Modern).

## Files Created / Modified in Phase 4
- `Resources/Themes/ClassicTheme.xaml` — Authentic Windows 95/XP theme with `#C0C0C0` background, 3D bevel borders, red 7-segment-style counters on black, and classic 1–8 number colors.
- `Resources/Themes/ModernTheme.xaml` — Flat modern theme with rounded corners, subtle hover effects, slate/sky counter panel, and crisp 1–8 number colors.
- `Services/ThemeService.cs` — Dynamically swaps the active theme `ResourceDictionary` in `Application.Current.Resources.MergedDictionaries`.
- `Services/AudioService.cs` — Plays lightweight built-in Windows audio cues (`SystemSounds`) gated by `SettingsService.Load().EnableSound`.
- `Services/MouseFeedbackBehavior.cs` — Attached properties forwarding `PreviewMouseLeftButtonDown`/`Up` and `MouseLeave` to ViewModel commands with zero code-behind logic.
- `App.xaml` & `App.xaml.cs` — Loaded default `ClassicTheme.xaml` in `MergedDictionaries` and applied the saved theme on startup.
- `MainWindow.xaml` — Enabled `SizeToContent="WidthAndHeight"` with `ResizeMode="CanMinimize"` and switched window/nav colors to `DynamicResource`.
- `ViewModels/SettingsViewModel.cs` — Calls `ThemeService.ApplyTheme(ThemeMode)` immediately on `Save()`.
- `ViewModels/GameViewModel.cs` — Added `AudioService` cues (reveal, flag, chord, win, loss) and `CellPressCommand`/`CellReleaseCommand` for `SmileyState.Surprised`.
- `Views/GameView.xaml` — Bound theme brushes/styles via `DynamicResource` and attached `MouseFeedbackBehavior` to board cells.

## Key Technical Contracts
- `Board`: `DifficultyLevel`, `GameResultState`, `Reset(DifficultyLevel)`, `RevealCell(Cell)`, `ToggleMark(Cell, bool)`, `ChordCell(Cell)`, `Cells`, `FlagCount`, `TotalMines`, `Rows`, `Cols`, `State`.
- `NavigationService`: `NavigateTo(ObservableObject)`.
- `SettingsService`: `Load() -> GameSettings`, `Save(GameSettings)`.
- `ThemeService`: `ApplyTheme(string? themeMode)` (`"Classic"` / `"Modern"`).
- `AudioService`: `PlayReveal()`, `PlayFlag()`, `PlayWin()`, `PlayLoss()` (checks `SettingsService.Load().EnableSound`).
- `MouseFeedbackBehavior`: attached `PressCommand`, `ReleaseCommand`.
- `MainViewModel`: `CurrentViewModel`, `CurrentUser`, `IsLoggedIn`, `NavigateToGameCommand`, `NavigateToHistoryCommand`, `NavigateToSettingsCommand`, `LogoutCommand`.
- `HistoryViewModel`: `PersonalHistory`, `Leaderboard`, `Difficulties`, `SelectedDifficulty`, `IsLoading`, `ErrorMessage`, `RefreshCommand`.
- `SettingsViewModel`: `Difficulties`, `Themes`, `DefaultDifficulty`, `ThemeMode`, `EnableQuestionMark`, `EnableSound`, `StatusMessage`, `SaveCommand`.
- Navigation pattern: ViewModel-first (`ContentControl` + `DataTemplate` in `App.xaml`).

## Known Limitations / Notes
- `Microsoft.Bcl.Cryptography` 10.0.15 has a NuGet NU1903 vulnerability warning (from transitive dependency).
- `AudioService` uses `System.Media.SystemSounds` instead of custom WAV files to avoid extra assets or dependencies.

## Next Step (Phase 5)
- Final testing, edge-case QA, MVVM audit, and `README.md` setup guide for project defense.
