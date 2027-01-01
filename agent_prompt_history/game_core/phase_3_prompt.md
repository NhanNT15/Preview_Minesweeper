# Phase 3: History, Leaderboard, Settings & SQL Error Handling

> **Language reminder:** Please communicate with me in **Vietnamese** for all explanations and summaries, while keeping all source code, comments, UI text, and documentation files (`*.md`) in **English**.

## Context
Read `AGENTS.md` and `PROGRESS.md` in the project root (`TN_Minesweeper/`) first. Follow **MVVM Strict** (`CommunityToolkit.Mvvm`), **.NET 10.0 WPF**, and **ADO.NET** (`Microsoft.Data.SqlClient`). Reuse the existing contracts from Phase 2:
- `DatabaseService`: `GetOrCreateUserAsync`, `SaveGameHistoryAsync`, `GetHistoryByUserAsync`, `GetLeaderboardAsync`
- `NavigationService`: `NavigateTo(ObservableObject)`
- `SettingsService`: `Load() -> GameSettings`, `Save(GameSettings)`
- `MainViewModel`: `CurrentViewModel`, `CurrentUser`, `IsLoggedIn`, `NavigateToGameCommand`, `NavigateToHistoryCommand`, `NavigateToSettingsCommand`, `LogoutCommand`

## Tasks for Phase 3

1. **Implement `ViewModels/HistoryViewModel.cs` & `Views/HistoryView.xaml`**
   - **Personal Match History tab/section:**
     - Load current user's match history via `DatabaseService.GetHistoryByUserAsync(CurrentUser.UserId)`.
     - Display columns: `Difficulty`, `Result` (`Won`/`Lost`), `ElapsedSeconds`, `Board` (`Rows x Cols`), `Mines`, `PlayedAt`.
   - **Top 10 Leaderboard tab/section:**
     - Provide a difficulty filter (`Beginner`, `Intermediate`, `Expert`).
     - Load Top 10 fastest winning runs via `DatabaseService.GetLeaderboardAsync(selectedDifficulty, 10)`.
     - Display columns: `Rank`, `Username`, `ElapsedSeconds`, `PlayedAt`.
   - Include a `RefreshCommand` and a loading indicator (`IsLoading`).
   - Show a friendly inline error message (`ErrorMessage`) if SQL Server is unreachable instead of crashing.

2. **Implement `ViewModels/SettingsViewModel.cs` & `Views/SettingsView.xaml`**
   - Bind to `GameSettings` loaded from `SettingsService.Load()`.
   - Allow users to configure:
     - **Default Difficulty** (`Beginner`, `Intermediate`, `Expert`).
     - **Theme Mode** (`Classic`, `Modern`) — *note: full visual theme dictionaries will be polished in Phase 4, but persist the setting cleanly now*.
     - **Enable Question Mark (`?`)** toggle for right-click cycling.
     - **Enable Sound** toggle.
   - Include `SaveCommand` (persists to `settings.json` via `SettingsService.Save` and shows a brief confirmation message) and ensure `GameViewModel` respects `EnableQuestionMark` and the selected default difficulty when starting a new game.

3. **Wire Up Navigation in `MainViewModel.cs` & `App.xaml`**
   - Replace the placeholder messages in `NavigateToHistoryCommand` and `NavigateToSettingsCommand` so they navigate to `HistoryViewModel` and `SettingsViewModel` via `NavigationService.NavigateTo(...)`.
   - Register `DataTemplate` mappings in `App.xaml`:
     - `HistoryViewModel` -> `HistoryView`
     - `SettingsViewModel` -> `SettingsView`

4. **Friendly SQL Connection Error Handling**
   - Review `LoginViewModel`, `GameViewModel` (when saving match history), and `HistoryViewModel`.
   - Ensure any `SqlException` or general database exception is caught gracefully and surfaced to the user via a clean status/error banner (never crashing the app or freezing gameplay if SQL Server temporarily fails when saving a finished game).

5. **Build Verification**
   - Keep `*.xaml.cs` code-behind files free of business logic and SQL queries.
   - Run `dotnet build TN_Minesweeper.slnx` and ensure **0 errors**.

## Post-Completion Task: Update `PROGRESS.md`
After completing all Phase 3 tasks and verifying a clean build, update `TN_Minesweeper/PROGRESS.md` (keep it concise, in English):
- Mark Phase 3 as completed and record the updated `dotnet build` status and date.
- List all files created/modified in Phase 3 with one-line descriptions.
- Update **Key Technical Contracts** with `HistoryViewModel` and `SettingsViewModel`.
- Update **Next Step (Phase 4)**: `ClassicTheme.xaml`, `ModernTheme.xaml`, `Surprised` smiley on mouse-down, window auto-sizing, and sound effects.
