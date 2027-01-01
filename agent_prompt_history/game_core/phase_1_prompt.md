# PHASE 1: PROJECT STRUCTURE & DATA LAYER (DATABASE + CORE MODELS)

> **Communication & Language Rule:** Please communicate with me (explanations, summaries, and Q&A) in **Vietnamese**. However, all generated files (code, comments, documentation, SQL scripts, JSON configs) and the **default in-game UI language** must be in **English**.

Please read the `AGENTS.md` file in the project root (`TN_Minesweeper/`) and inspect the existing project structure (`TN_Minesweeper.slnx`, `TN_Minesweeper.csproj` targeting `net10.0-windows`). While working, utilize the relevant skills available in `.agents/skills/` (prioritize `csharp-expert` and `msbuild`, specifically referencing `copy-to-output-directory.md` when configuring `appsettings.json`).

Execute **Phase 1: Folder Structure Setup & Data Layer (Database + Core Models)** with the following requirements:

## 1. Keep the Existing Project (Do Not Create a New Solution)
- Create the following directories inside `TN_Minesweeper/`:
  - `Models/`
  - `ViewModels/`
  - `Views/`
  - `Services/`
  - `Resources/Themes/`
- Install 2 NuGet packages into `TN_Minesweeper.csproj`:
  - `CommunityToolkit.Mvvm`
  - `Microsoft.Data.SqlClient`
- Create `appsettings.json` in the project root with a sample SQL Server connection string:
  ```json
  {
    "ConnectionStrings": {
      "DefaultConnection": "Server=.;Database=MinesweeperDB;Trusted_Connection=True;TrustServerCertificate=True;"
    }
  }
  ```
- Configure `appsettings.json` in `TN_Minesweeper.csproj` with `CopyToOutputDirectory = PreserveNewest` following `msbuild` best practices.

## 2. Create `DatabaseSetup.sql` in the Project Root (`TN_Minesweeper/`)
- Create the `MinesweeperDB` database and 2 tables strictly following `AGENTS.md`:
  - **`Users`**:
    - `UserId` (`INT IDENTITY(1,1) PRIMARY KEY`)
    - `Username` (`NVARCHAR(50) NOT NULL UNIQUE`)
    - `CreatedAt` (`DATETIME DEFAULT GETDATE()`)
  - **`GameHistories`**:
    - `HistoryId` (`INT IDENTITY(1,1) PRIMARY KEY`)
    - `UserId` (`INT NOT NULL FOREIGN KEY REFERENCES Users(UserId)`)
    - `Difficulty` (`NVARCHAR(20) NOT NULL`)
    - `Rows` (`INT NOT NULL`)
    - `Cols` (`INT NOT NULL`)
    - `Mines` (`INT NOT NULL`)
    - `ElapsedSeconds` (`INT NOT NULL`)
    - `Result` (`NVARCHAR(10) NOT NULL`)
    - `PlayedAt` (`DATETIME DEFAULT GETDATE()`)

## 3. Create Core Models in `Models/`
- `User.cs` (`UserId`, `Username`, `CreatedAt`)
- `GameHistory.cs` (`HistoryId`, `UserId`, `Difficulty`, `Rows`, `Cols`, `Mines`, `ElapsedSeconds`, `Result`, `PlayedAt`)
- `GameSettings.cs` (`Difficulty`, `ThemeMode`, `EnableQuestionMark`, `EnableSound`)
- `Cell.cs` (inherits from `ObservableObject` in `CommunityToolkit.Mvvm` with `[ObservableProperty]` fields: `Row`, `Col`, `IsMine`, `IsRevealed`, `IsFlagged`, `IsQuestion`, `AdjacentMines`, `IsExploded`).

## 4. Create `Services/DatabaseService.cs` (Pure ADO.NET)
- Read the connection string from `appsettings.json` located at `AppContext.BaseDirectory`.
- Use `SqlConnection`, `SqlCommand`, and `SqlDataReader` with **Parameterized Queries** (`@param`) and `async/await` for these 4 methods:
  - `Task<User> GetOrCreateUserAsync(string username)` (if the username already exists, return that user; otherwise, automatically INSERT a new record and return the newly created `UserId`).
  - `Task SaveGameHistoryAsync(GameHistory history)`
  - `Task<List<GameHistory>> GetHistoryByUserAsync(int userId)`
  - `Task<List<GameHistory>> GetLeaderboardAsync(string difficulty, int top = 10)` (filter by `Result = 'Won'`, order by `ElapsedSeconds ASC`).

## 5. Verification & Explanation
- Do **not** modify `MainWindow.xaml` or create UI views in this phase.
- Run `dotnet build` on `TN_Minesweeper.slnx` to ensure a clean build with 0 errors.
- Briefly summarize (in **Vietnamese**) the created files and explain how `DatabaseService` works to help me prepare for my project defense.