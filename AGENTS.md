# PROJECT: MINESWEEPER WPF (CLASSIC + MODERN TOUCHES)

## 1. Tech Stack & Architecture
- **Framework:** **.NET 10.0** (WPF - Windows Presentation Foundation).
- **Architecture:** **Strict MVVM** (using `CommunityToolkit.Mvvm` with `ObservableObject`, `[ObservableProperty]`, and `[RelayCommand]`).
- **MVVM Rules:**
  - NEVER write game logic, business event handling, or SQL queries inside `*.xaml.cs` (Code-behind) files.
  - All communication between Views and ViewModels must happen via Data Binding and Commands.
  - Handle screen navigation using **ViewModel-first Navigation** (`CurrentViewModel` inside `MainViewModel` combined with `ContentControl` + `DataTemplate` in `App.xaml`).
- **Database:** **SQL Server** using **pure ADO.NET** (`Microsoft.Data.SqlClient` with `SqlConnection`, `SqlCommand`, `SqlDataReader`).
  - Always use **Parameterized Queries** (`@param`) to prevent SQL Injection.
  - Read the connection string from `appsettings.json` (or a centralized configuration class).

## 2. Project Folder Structure
- `Models/`:
  - `Cell.cs` (`Row`, `Col`, `IsMine`, `IsRevealed`, `IsFlagged`, `IsQuestion`, `AdjacentMines`, `IsExploded`)
  - `Board.cs` (Board logic, classic random mine placement, BFS Flood Fill, Chording)
  - `User.cs` (`UserId`, `Username`, `CreatedAt`)
  - `GameHistory.cs` (`HistoryId`, `UserId`, `Difficulty`, `Rows`, `Cols`, `Mines`, `ElapsedSeconds`, `Result`, `PlayedAt`)
  - `GameSettings.cs` (`Difficulty`, `ThemeMode`, `EnableQuestionMark`, `EnableSound`)
- `Services/`:
  - `DatabaseService.cs` (ADO.NET CRUD methods: `GetOrCreateUser`, `SaveGameHistory`, `GetHistoryByUser`, `GetLeaderboard`)
  - `NavigationService.cs` (Switches views between Login, Game, History, and Settings)
  - `SettingsService.cs` (Loads/saves user settings to `settings.json`)
- `ViewModels/`:
  - `MainViewModel.cs` (Holds `CurrentViewModel`, `CurrentUser`, and navigation bar)
  - `LoginViewModel.cs` (Player enters username to start — automatically finds or creates user in DB)
  - `GameViewModel.cs` (Manages board, `DispatcherTimer`, remaining mine count, Smiley Face state)
  - `HistoryViewModel.cs` (Displays personal match history & Top 10 Leaderboard filtered by difficulty)
  - `SettingsViewModel.cs` (Default difficulty, Classic/Modern Theme, sound, `?` mark toggle)
- `Views/`:
  - `LoginView.xaml`
  - `GameView.xaml`
  - `HistoryView.xaml`
  - `SettingsView.xaml`
- `Resources/`:
  - `Themes/ClassicTheme.xaml` (Windows 95/XP style: `#C0C0C0` background, 3D bevel borders, red 7-segment LED counters on black background)
  - `Themes/ModernTheme.xaml` (Soft rounded corners, smooth hover effects, flat/modern color palette)

## 3. Database Schema (SQL Server)
Create a `DatabaseSetup.sql` script with 2 tables:
1. **`Users` Table**:
   - `UserId` INT IDENTITY(1,1) PRIMARY KEY
   - `Username` NVARCHAR(50) NOT NULL UNIQUE
   - `CreatedAt` DATETIME DEFAULT GETDATE()
   *(No password storage, no separate registration screen: when a `Username` is entered, fetch the existing `UserId` or automatically INSERT a new user if it does not exist).*
2. **`GameHistories` Table**:
   - `HistoryId` INT IDENTITY(1,1) PRIMARY KEY
   - `UserId` INT NOT NULL FOREIGN KEY REFERENCES Users(UserId)
   - `Difficulty` NVARCHAR(20) NOT NULL (`Beginner`, `Intermediate`, `Expert`)
   - `Rows` INT NOT NULL
   - `Cols` INT NOT NULL
   - `Mines` INT NOT NULL
   - `ElapsedSeconds` INT NOT NULL
   - `Result` NVARCHAR(10) NOT NULL (`Won`, `Lost`)
   - `PlayedAt` DATETIME DEFAULT GETDATE()

## 4. Core Gameplay Requirements
- **3 Fixed Difficulties:**
  - `Beginner`: 9×9, 10 mines.
  - `Intermediate`: 16×16, 40 mines.
  - `Expert`: 16×30, 99 mines.
- **Classic Mine Placement:** Randomly distribute mines; each safe cell can have `0` to a maximum of `8` adjacent mines (no clustering restrictions or extra rules).
- **Safe First Click:** Only place mines after the player's first left-click; guarantee the first clicked cell is never a mine.
- **Flood Fill:** Reveal empty (`0`-mine) cells using **BFS (`Queue<Cell>`)** (avoid recursion to prevent `StackOverflowException`).
- **Right-Click Cycle:** `Unrevealed -> Flag -> Question Mark (?) -> Unrevealed` (if `?` is enabled in Settings; otherwise toggle `Unrevealed <-> Flag`).
- **Chording:** Middle-click (or simultaneous left + right click) on a revealed numbered cell automatically reveals all unflagged adjacent cells if the number of adjacent flags equals the cell's number.
- **Game End States:**
  - **Loss:** Reveal all mines, highlight the clicked mine with a red background, and mark wrongly placed flags with an `X`.
  - **Win:** Automatically flag all remaining mines and stop the timer.
  - Automatically save the match result (`Won` / `Lost`) to the `GameHistories` table.

## 5. UI/UX Requirements
- **Default (Classic):** `#C0C0C0` gray background, 3D bevel raised borders, red 7-segment LED mine & timer counters on black background, and a reactive Smiley Face button (`Smile`, `Surprised` on mouse press, `Cool/Sunglasses` on win, `X-Eyes` on loss).
- **Standard Number Colors (1–8):** `1` Blue, `2` Green, `3` Red, `4` DarkBlue, `5` DarkRed, `6` Teal, `7` Black, `8` Gray.
- **Modern Touches:** Use crisp vector/SVG/emoji icons that never pixelate, subtle hover effects, and allow toggling between Classic and Modern themes in Settings.

## 6. AI Agent Workflow Rules
1. Implement the project phase by phase. Ensure every phase compiles cleanly (`dotnet build` with 0 errors) before moving to the next phase.
2. Before writing UI code for any screen, ensure its corresponding `ViewModel` and `Service` are clearly defined.
3. Briefly explain how key code segments work (especially the board algorithms and ADO.NET queries) to help with the project defense/presentation.