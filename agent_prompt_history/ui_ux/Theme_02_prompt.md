# UI/UX Polish: Classic ComboBox, Modern Dark/Light Mode, User Badge & Window Re-Centering

> **Language reminder:** Please communicate with me in **Vietnamese** for all explanations and summaries, while keeping all source code, comments, UI text, and documentation files (`*.md`) in **English**.

## Context
Read `AGENTS.md` and `PROGRESS.md` in `TN_Minesweeper/` first. Preserve **MVVM Strict** (no game logic or SQL in `*.xaml.cs`) and keep exact parity of `DynamicResource` keys across all theme dictionaries so live switching stays seamless.

## Tasks

### 1. Fix Classic Theme `ComboBox` Selection Contrast
- In `Resources/Themes/ClassicTheme.xaml`, update the `ComboBoxItem` style (`IsHighlighted`, `IsSelected`, hover states):
  - Use classic Windows 98/XP high-contrast selection colors: background **`#000080`** (Navy Blue) and foreground **`#FFFFFF`** (White).
  - Ensure selected/hovered text is crisp and clearly readable inside both the dropdown list and the collapsed `ComboBox`.

### 2. Add Dark Mode / Light Mode Toggle (Modern Only)
- Update `Models/GameSettings.cs`: add `public bool IsDarkMode { get; set; } = false;`.
- Update `Services/ThemeService.cs`:
  - Support `ApplyTheme(string? themeMode, bool isDarkMode = false)`.
  - When `themeMode == "Classic"` → load `Resources/Themes/ClassicTheme.xaml` (always ignore `isDarkMode`).
  - When `themeMode == "Modern"` and `isDarkMode == false` → load `Resources/Themes/ModernTheme.xaml` (Light Blue Gradient).
  - When `themeMode == "Modern"` and `isDarkMode == true` → create and load `Resources/Themes/ModernDarkTheme.xaml` (Dark Blue/Slate AI-app aesthetic with exact same resource keys as `ClassicTheme.xaml` and `ModernTheme.xaml`, readable light text, glowing blue gradient accents, rounded toggle switches, and dark-styled `ComboBox`, `DataGrid`, `TextBox`, cards, and board tiles).
- Update `App.xaml.cs` startup so it passes `settings.ThemeMode` and `settings.IsDarkMode` to `ThemeService.ApplyTheme(...)`.
- Update `ViewModels/SettingsViewModel.cs`:
  - Add `[ObservableProperty] private bool isDarkMode;` and computed property `public bool IsModernTheme => string.Equals(ThemeMode, "Modern", StringComparison.OrdinalIgnoreCase);` (raise property change when `ThemeMode` changes).
  - Persist `IsDarkMode` in `Save()` and immediately call `ThemeService.ApplyTheme(ThemeMode, IsDarkMode)`.
- Update `Views/SettingsView.xaml`:
  - Add a `Dark Mode` `CheckBox` bound to `IsDarkMode` with `IsEnabled="{Binding IsModernTheme}"` (automatically renders as a **toggle switch** in Modern Light/Dark, and a **disabled checkbox** in Classic).
  - When `IsModernTheme` is `false` (Classic selected), show a clean muted hint directly beneath it: `"Dark mode is only available in Modern theme."`

### 3. Highlight Current Player Username Badge
- In `MainWindow.xaml`, wrap the active player's username (`CurrentUser.Username`) in a distinct, styled badge/container (`UserBadgeBorderStyle` + `UserBadgeTextBrush` or matching `DynamicResource` keys defined in all 3 theme dictionaries):
  - **Classic:** Recessed 3D bevel box with subtle icon/prefix (e.g., `Player:` or 👤) and bold dark text.
  - **Modern Light / Dark:** Sleek rounded pill container with tinted translucent background, subtle border, and high-contrast text so the active user stands out clearly in the navigation bar.

### 4. Auto Re-Center Window on Resize (Fix Taskbar Overlap)
- Currently, switching from `Beginner` → `Intermediate` / `Expert` expands `MainWindow` downward behind the Windows taskbar because `SizeToContent="WidthAndHeight"` keeps the previous `Top` coordinate.
- Implement a clean, UI-only auto-centering mechanism (either a pure layout `SizeChanged` handler in `MainWindow.xaml.cs` or an attached behavior in `Services/`):
  - Whenever `MainWindow` finishes resizing (`SizeChanged`), recalculate `Left` and `Top` to center the window within `SystemParameters.WorkArea`:
    - `Left = workArea.Left + (workArea.Width - ActualWidth) / 2`
    - `Top = workArea.Top + (workArea.Height - ActualHeight) / 2`
  - Clamp `Left` and `Top` so they are never less than `workArea.Left` / `workArea.Top`.
  - Keep `MainWindow` centered and fully above the taskbar across `Beginner`, `Intermediate`, `Expert`, `LoginView`, `HistoryView`, and `SettingsView`.

### 5. Build Verification & Update `PROGRESS.md`
- Ensure all three theme dictionaries (`ClassicTheme.xaml`, `ModernTheme.xaml`, `ModernDarkTheme.xaml`) define the exact same set of `DynamicResource` keys.
- Run `dotnet build TN_Minesweeper.slnx` to verify **0 errors**.
- Update `TN_Minesweeper/PROGRESS.md` concisely in English to document the new `ModernDarkTheme.xaml`, `IsDarkMode` setting, `UserBadgeBorderStyle`, Classic `ComboBox` contrast fix, and window auto-recentering.

## Post-Completion
Summarize all changes briefly in **Vietnamese** and confirm the build status.