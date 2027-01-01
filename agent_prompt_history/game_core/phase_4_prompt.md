# Phase 4: Classic & Modern Themes, Smiley Expression, Window Auto-Sizing & Sound Effects

> **Language reminder:** Please communicate with me in **Vietnamese** for all explanations and summaries, while keeping all source code, comments, UI text, and documentation files (`*.md`) in **English**.

## Context
Read `AGENTS.md` and `PROGRESS.md` in the project root (`TN_Minesweeper/`) first. Follow **MVVM Strict** (`CommunityToolkit.Mvvm`), **.NET 10.0 WPF**, and **ADO.NET**. Reuse the existing contracts from Phases 1–3:
- `SettingsService`: `Load() -> GameSettings`, `Save(GameSettings)`
- `SettingsViewModel`: `DefaultDifficulty`, `ThemeMode`, `EnableQuestionMark`, `EnableSound`, `SaveCommand`
- `GameViewModel`: manages `Board`, timer, mine counter, smiley state, and commands
- `MainViewModel`: `CurrentViewModel`, `CurrentUser`, `IsLoggedIn`, navigation commands

## Tasks for Phase 4

1. **Create Theme Dictionaries & Live Theme Switching**
   - Create `Resources/Themes/ClassicTheme.xaml`:
     - Authentic Windows 95/XP look: `#C0C0C0` surface background, raised/sunken 3D bevel borders, red 7-segment LED-style font/panel on a black background for mine counter and timer.
     - Classic 1–8 number colors (`1` Blue, `2` Green, `3` Red, `4` DarkBlue, `5` DarkRed, `6` Teal, `7` Black, `8` Gray).
   - Create `Resources/Themes/ModernTheme.xaml`:
     - Flat, clean design with subtle rounded corners, crisp vector/emoji icons, and smooth hover states on unrevealed tiles.
   - Create `Services/ThemeService.cs`:
     - Applies the selected theme (`Classic` or `Modern`) dynamically by swapping the active theme `ResourceDictionary` in `Application.Current.Resources.MergedDictionaries`.
   - Load the saved theme on app startup (`App.xaml.cs` or `MainViewModel`) and apply changes immediately when the user saves in `SettingsViewModel`.

2. **Smiley Face Expression & Mouse-Down Feedback**
   - Ensure the Smiley Face reset button updates across all states:
     - Normal / Playing: 🙂
     - Pressing a tile (mouse-down before release): 😮 (`Surprised`)
     - Won: 😎
     - Lost: 😵
   - Trigger the `Surprised` state cleanly via MVVM commands/behaviors (no game logic in `*.xaml.cs`).

3. **Window Auto-Sizing**
   - Configure `MainWindow.xaml` with `SizeToContent="WidthAndHeight"` (with sensible `MinWidth`/`MinHeight` and `ResizeMode="CanMinimize"` or centered layout) so switching between `Beginner` (9×9), `Intermediate` (16×16), and `Expert` (16×30) resizes the window cleanly without clipping the board.

4. **Sound Effects (`Services/AudioService.cs`)**
   - Create `Services/AudioService.cs` to play subtle sound effects (cell reveal/click, flag toggle, win, explosion/loss).
   - Use lightweight built-in Windows audio (e.g., `System.Media.SystemSounds` or generated/bundled WAV via `SoundPlayer` so no external third-party packages are required).
   - Always check `SettingsService.Load().EnableSound` (or current settings state) before playing any sound.
   - Integrate `AudioService` into `GameViewModel` (reveal, flag/mark, chording, win, loss).

5. **Build Verification**
   - Keep `*.xaml.cs` code-behind files free of business logic and SQL queries.
   - Run `dotnet build TN_Minesweeper.slnx` and ensure **0 errors**.

## Post-Completion Task: Update `PROGRESS.md`
After completing all Phase 4 tasks and verifying a clean build, update `TN_Minesweeper/PROGRESS.md` (concise, in English):
- Mark Phase 4 as completed and record the updated `dotnet build` status and date.
- List all files created/modified in Phase 4 with one-line descriptions.
- Update **Key Technical Contracts** with `ThemeService` and `AudioService`.
- Update **Next Step (Phase 5)**: final testing, edge-case QA, MVVM audit, and `README.md` setup guide for project defense.