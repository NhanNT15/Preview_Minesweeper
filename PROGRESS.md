# Project Progress

## Current Status
- Completed phases: Phase 1 (Data layer & models), Phase 2 (Core gameplay, navigation, basic Login & Game views), Phase 3 (History, Leaderboard, Settings & SQL error handling).
- Build status: `dotnet build TN_Minesweeper.slnx` succeeded (0 errors, 3 NU1903 warnings).
- Last updated: 2027-01-01.

## Files Created / Modified in Phase 3
- `ViewModels/HistoryViewModel.cs` — Loads personal match history and Top 10 leaderboard filtered by difficulty, with `RefreshCommand`, `IsLoading`, and friendly SQL error handling.
- `Views/HistoryView.xaml` & `.cs` — Two-tab view (Personal History & Top 10 Leaderboard) with `Refresh` button, loading indicator, and inline error banner.
- `ViewModels/SettingsViewModel.cs` — Manages `DefaultDifficulty`, `ThemeMode`, `EnableQuestionMark`, `EnableSound`, and `SaveCommand`.
- `Views/SettingsView.xaml` & `.cs` — Clean settings form bound to `SettingsViewModel` with save confirmation message.
- `ViewModels/MainViewModel.cs` — Wired `NavigateToHistory` and `NavigateToSettings` to navigate via `NavigationService`.
- `App.xaml` — Registered `DataTemplate` mappings for `HistoryViewModel -> HistoryView` and `SettingsViewModel -> SettingsView`.
- `ViewModels/LoginViewModel.cs` — Caught `SqlException` separately for a friendly connection error message.
- `ViewModels/GameViewModel.cs` — Caught `SqlException` separately when saving match results so gameplay never crashes or freezes.

## Key Technical Contracts
- `Board`: `DifficultyLevel`, `GameResultState`, `Reset(DifficultyLevel)`, `RevealCell(Cell)`, `ToggleMark(Cell, bool)`, `ChordCell(Cell)`, `Cells`, `FlagCount`, `TotalMines`, `Rows`, `Cols`, `State`.
- `NavigationService`: `NavigateTo(ObservableObject)`.
- `SettingsService`: `Load() -> GameSettings`, `Save(GameSettings)`.
- `MainViewModel`: `CurrentViewModel`, `CurrentUser`, `IsLoggedIn`, `NavigateToGameCommand`, `NavigateToHistoryCommand`, `NavigateToSettingsCommand`, `LogoutCommand`.
- `HistoryViewModel`: `PersonalHistory`, `Leaderboard`, `Difficulties`, `SelectedDifficulty`, `IsLoading`, `ErrorMessage`, `RefreshCommand`.
- `SettingsViewModel`: `Difficulties`, `Themes`, `DefaultDifficulty`, `ThemeMode`, `EnableQuestionMark`, `EnableSound`, `StatusMessage`, `SaveCommand`.
- Navigation pattern: ViewModel-first (`ContentControl` + `DataTemplate` in `App.xaml`).

## Known Limitations / Notes
- Theme switching (`ClassicTheme.xaml` / `ModernTheme.xaml`), sound effects, and `Surprised` smiley on mouse-down are deferred to Phase 4.
- `Microsoft.Bcl.Cryptography` 10.0.15 has a NuGet NU1903 vulnerability warning (from transitive dependency).

## Next Step (Phase 4)
- Implement `ClassicTheme.xaml` and `ModernTheme.xaml` with live theme switching.
- Add `Surprised` smiley on mouse-down, window auto-sizing, and sound effects.
