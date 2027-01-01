# PHASE 2: CORE GAMEPLAY LOGIC, NAVIGATION & BASIC UI (LOGIN + GAME)

> **Communication & Language Rule:** Please communicate with me (explanations, summaries, and Q&A) in **Vietnamese**. However, all generated files (code, comments, documentation) and the **default in-game UI language** must be in **English**.

Please read `AGENTS.md` in the project root (`TN_Minesweeper/`) and inspect the completed Phase 1 files (`Models/`, `Services/DatabaseService.cs`, `TN_Minesweeper.csproj`). Follow **Strict MVVM** rules: no game logic, business event handling, or SQL queries inside `*.xaml.cs` code-behind files.

Execute **Phase 2: Core Gameplay Logic, Navigation & Basic UI (Login + Game)** with the following requirements:

## 1. Core Board Logic (`Models/Board.cs`)

Create `Board.cs` implementing classic Minesweeper mechanics:

- **3 Fixed Difficulties** (use an enum `DifficultyLevel` or constants):
  - `Beginner`: 9×9, 10 mines.
  - `Intermediate`: 16×16, 40 mines.
  - `Expert`: 16×30, 99 mines.
- **Classic Mine Placement (0–8 adjacent mines):** Randomly place mines with no clustering restrictions.
- **Safe First Click:** Delay mine placement until the player's first left-click; guarantee the first clicked cell is never a mine.
- **Flood Fill (BFS):** When revealing a cell with `0` adjacent mines, reveal connected safe cells iteratively using `Queue<Cell>` (do **not** use recursion).
- **Right-Click Cycle:** `Unrevealed -> Flag -> Question Mark (?) -> Unrevealed` (when `EnableQuestionMark` is `true`; otherwise toggle `Unrevealed <-> Flag`).
- **Chording:** When middle-clicking (or triggering chord action) on a revealed numbered cell, if the number of adjacent flags equals `AdjacentMines`, reveal all unflagged adjacent cells.
- **Game End States:**
  - **Loss:** Reveal all mines, set `IsExploded = true` on the clicked mine, and expose wrongly flagged cells.
  - **Win:** Automatically flag all remaining unrevealed mines.

## 2. Core Services (`Services/`)

- **`NavigationService.cs`:** Manage ViewModel-first navigation by updating `CurrentViewModel` inside `MainViewModel` (supporting navigation between `LoginViewModel`, `GameViewModel`, `HistoryViewModel`, and `SettingsViewModel` — use lightweight placeholders if History/Settings views are completed in Phase 3).
- **`SettingsService.cs`:** Load and save `GameSettings` (`Difficulty`, `ThemeMode`, `EnableQuestionMark`, `EnableSound`) as JSON in `settings.json` located at `AppContext.BaseDirectory`. Provide sensible defaults if the file does not exist (`Beginner`, `Classic`, `true`, `true`).

## 3. ViewModels (`ViewModels/`)

Use `CommunityToolkit.Mvvm` (`ObservableObject`, `[ObservableProperty]`, `[RelayCommand]`):

- **`MainViewModel.cs`:**
  - Holds `CurrentViewModel`, `CurrentUser`, and commands to navigate between screens (`Game`, `History`, `Settings`, `Logout`).
- **`LoginViewModel.cs`:**
  - Bound `Username` input with basic validation (non-empty, max 50 chars).
  - `LoginCommand` calls `DatabaseService.GetOrCreateUserAsync(username)`, shows a friendly error message if SQL Server is unreachable, and navigates to `GameViewModel` on success.
- **`GameViewModel.cs`:**
  - Holds `Board`, `Cells` collection for UI binding, `RemainingMines` (`TotalMines - FlagCount`), `ElapsedSeconds` (via `DispatcherTimer` ticking every 1 second), `GameStatus` (`Ready`, `Playing`, `Won`, `Lost`), and Smiley Face state (`Smile`, `Surprised`, `Cool`, `Dead`).
  - Commands: `NewGameCommand`, `CellLeftClickCommand`, `CellRightClickCommand`, `CellChordCommand`, and quick difficulty selector (`Beginner`, `Intermediate`, `Expert`).
  - Automatically save the match result (`Won` / `Lost`) to SQL Server via `DatabaseService.SaveGameHistoryAsync` when a game ends (handle DB errors gracefully without crashing the UI).

## 4. Basic Views & Navigation Wiring (`Views/`, `MainWindow.xaml`, `App.xaml`)

- **`App.xaml`:** Register `DataTemplate` mappings so `ContentControl` automatically renders the matching View for each ViewModel (`LoginViewModel -> LoginView`, `GameViewModel -> GameView`).
- **`MainWindow.xaml`:** Host a clean top navigation bar (visible after login) and a `<ContentControl Content="{Binding CurrentViewModel}" />`.
- **`Views/LoginView.xaml`:** Simple, clean screen to enter `Username`, click `Play` (supports Enter key), and display connection/validation errors.
- **`Views/GameView.xaml`:**
  - Header bar with Remaining Mines counter, Smiley Face reset button, Timer counter, and Difficulty selector.
  - Game grid rendered using `ItemsControl` + `UniformGrid` bound to `Rows`, `Cols`, and `Cells`.
  - Classic standard number colors (`1` Blue, `2` Green, `3` Red, `4` DarkBlue, `5` DarkRed, `6` Teal, `7` Black, `8` Gray).
  - Wire left-click, right-click, and middle-click cleanly to ViewModel commands (without placing game logic in code-behind).

## 5. Verification & Explanation

- Run `dotnet build` on `TN_Minesweeper.slnx` to ensure a clean build with 0 errors.
- Briefly summarize (in **Vietnamese**) the created files and explain:
  1. How `Board.cs` handles **Safe First Click** and **BFS Flood Fill**.
  2. How **ViewModel-first Navigation** works in `MainViewModel` + `App.xaml`.

## 6. Post-Completion Task: Update `PROGRESS.md`

After completing all Phase 2 requirements and confirming `dotnet build` succeeds with zero errors, create or update `PROGRESS.md` in the project root (`TN_Minesweeper/PROGRESS.md`).

Keep `PROGRESS.md` concise (under 30–40 lines total) so it serves as a lightweight handoff note for future sessions. Include the following sections in English:

1. **Current Status**
   - Completed phases: Phase 1 (Data layer & models), Phase 2 (Core gameplay, navigation, basic Login & Game views).
   - Build status: `dotnet build` result on `TN_Minesweeper.slnx`.
   - Last updated date.

2. **Files Created / Modified in Phase 2**
   - List each file path with a one-line description of its responsibility (e.g., `Models/Board.cs`, `Services/NavigationService.cs`, `Services/SettingsService.cs`, `ViewModels/MainViewModel.cs`, `ViewModels/LoginViewModel.cs`, `ViewModels/GameViewModel.cs`, `Views/LoginView.xaml`, `Views/GameView.xaml`, `App.xaml`, `MainWindow.xaml`).

3. **Key Technical Contracts**
   - Main public methods/properties added in `Board`, `NavigationService`, `SettingsService`, and `MainViewModel` (so Phase 3 can reuse them directly without renaming or breaking MVVM Strict).
   - Navigation pattern used (e.g., `CurrentViewModel` + `DataTemplate`).

4. **Known Limitations / Notes**
   - Any edge cases deferred to Phase 3/4 (e.g., `HistoryView` and `SettingsView` UI not yet implemented, SQL error handling polish, theme switching, sound effects).

5. **Next Step (Phase 3)**
   - Briefly list Phase 3 targets: saving game results to `GameHistories`, `HistoryView` (personal history + Top 10 leaderboard), `SettingsView`, and friendly SQL connection error handling.

Remember: communicate your summary to me in **Vietnamese**, while keeping `PROGRESS.md` and all source files in **English**.
