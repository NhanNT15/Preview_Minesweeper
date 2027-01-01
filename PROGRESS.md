# Project Progress

## Current Status
- Completed phases: Phase 1 (Data layer & models), Phase 2 (Core gameplay, navigation, basic Login & Game views), Phase 3 (History, Leaderboard, Settings & SQL error handling), Phase 4 (Classic & Modern themes, live theme switching, Smiley expression feedback, window auto-sizing & sound effects), UI/UX Theme Overhaul (independent Win98/XP Classic & AI Blue Gradient Modern themes), UI/UX Polish (Classic ComboBox contrast, Modern Dark/Light mode, User Badge, window auto-recentering), Dark Mode Icon Contrast & History Refresh Feedback, Custom Audio Scaffolding & Updated Settings UI, Auto-Hide Status Messages & Nav Button Icons, Smooth Toggle Switch Animation, Dynamic State-Based BGM.
- Build status: `dotnet build TN_Minesweeper.slnx` compiled with 0 C# errors.
- Last updated: 2027-01-01.

## Files Modified in Dynamic State-Based BGM
- `Services/AudioService.cs` — Added `BgmLobbyFile` (`bgm_1.mp3`), `BgmGameFile` (`bgm_2.mp3`), and `ExplosionDelayAfterLossMs` (`1000`); implemented `PlayLobbyBgm()`, `PlayGameBgm()`, `StopBgm()`, and `HandleLossAudioAsync()` (stops `bgm_2`, waits for `explosion.wav` + delay with `CancellationTokenSource` guard, then resumes `bgm_1`); updated `UpdateBgmState()` to preserve the active track without restarting unnecessarily.
- `App.xaml.cs` — Starts `PlayLobbyBgm()` on startup.
- `ViewModels/GameViewModel.cs` — Switches to `PlayGameBgm()` on first click, `PlayLobbyBgm()` on reset/new game/win, and calls `HandleLossAudioAsync()` on loss.
- `ViewModels/MainViewModel.cs` — Calls `PlayLobbyBgm()` when navigating to History or Settings so mid-game exits return to lobby music.

## Files Modified in Smooth Toggle Switch Animation
- `Resources/Themes/ModernTheme.xaml` & `Resources/Themes/ModernDarkTheme.xaml` — Replaced instant `HorizontalAlignment` swap on the `CheckBox` toggle switch thumb with a named `TranslateTransform` (`ThumbTransform`) and `Storyboard` `DoubleAnimation` (`0:0:0.16`, `CubicEase` `EaseOut`, `0` ↔ `20`) inside `IsChecked` `EnterActions`/`ExitActions`. `ClassicTheme.xaml` left untouched.

## Files Modified in Auto-Hide Status Messages & Nav Button Icons
- `ViewModels/HistoryViewModel.cs` — Added `IsStatusSuccess` (`bool`), normalized success text to `"Load successful"`, and added `CancellationTokenSource`-guarded 3-second auto-clear after `RefreshAsync()` succeeds.
- `Views/HistoryView.xaml` — Replaced fragile string `DataTrigger` with `IsStatusSuccess == True` bound to `{DynamicResource SuccessTextBrush}`.
- `ViewModels/SettingsViewModel.cs` — Added `CancellationTokenSource`-guarded 3-second auto-clear after `Save()` sets `"Settings saved."`.
- `MainWindow.xaml` — Added 16×16 inline vector `Path` icons (`Fill="{DynamicResource NavTextBrush}"`, `Margin="0,0,6,0"`) to `Game`, `History`, `Settings`, and `Logout` navigation buttons.

## Files Created / Modified in Custom Audio Scaffolding & Updated Settings UI
- `Resources/Sounds/README.txt` — Added asset folder placeholder listing expected filenames (`click.wav`, `flag.wav`, `explosion.wav`, `win.wav`, `bgm.mp3`).
- `TN_Minesweeper.csproj` — Added `Resources\Sounds\**\*` with `CopyToOutputDirectory="PreserveNewest"`.
- `Models/GameSettings.cs` — Added `EnableMusic` (`true`), `SfxVolume` (`0.8`), and `MusicVolume` (`0.4`).
- `Services/AudioService.cs` — Upgraded to `MediaPlayer`-based SFX and looping BGM with centralized path constants at the top, silent `File.Exists` guards, volume clamping, `StartBgm()`, `StopBgm()`, `UpdateBgmState()`, and `Dispose()`.
- `ViewModels/SettingsViewModel.cs` — Added `EnableMusic`, `SfxVolume`, `MusicVolume`, `SfxVolumePercent`, `MusicVolumePercent`; persists audio settings and calls `_audioService.UpdateBgmState()` on `Save()`.
- `Views/SettingsView.xaml` — Added `Audio` section with SFX/Music checkboxes and volume `Slider`s (0–1, tick 0.05, percentage display, disabled when muted) using `DynamicResource` keys.
- `App.xaml.cs` — Starts BGM in `OnStartup` and stops/disposes `AudioService` in `OnExit`.

## Files Modified in Dark Mode Icon Contrast & History Refresh Feedback
- `Resources/Themes/ClassicTheme.xaml`, `ModernTheme.xaml`, `ModernDarkTheme.xaml` — Added `FlagIconBrush`, `QuestionIconBrush`, `MineIconBrush`, `MineExplodedBackgroundBrush`, `SmileyBackgroundBrush`, and `SmileyBorderBrush` with exact parity. Replaced dark-prone emoji glyphs (`🚩`, `❌`, `💣`) inside `CellButtonStyle` with crisp theme-colored vector `Path` icons; brightened Dark Mode icons (`#F87171` flag, `#FBBF24` `?`, `#F1F5F9` mine, `#DC2626` exploded tile) and lifted Dark Mode `SmileyButtonStyle` (`#334155` bg / `#64748B` border with `#475569`/`#38BDF8` hover).
- `ViewModels/HistoryViewModel.cs` — Added `StatusMessage`, clears grids while loading, runs a minimum 750ms delay alongside DB queries in `RefreshAsync()`, and displays `"Load successful"` right as fresh data appears (clears `StatusMessage` on error).
- `Views/HistoryView.xaml` — Bound status label next to `Refresh` to `StatusMessage` with `DynamicResource` styling (`SuccessTextBrush` for `"Load successful"`, `TextSecondaryBrush` while loading).

## Files Modified / Created in UI/UX Polish
- `Models/GameSettings.cs` — Added `IsDarkMode` (`bool`, default `false`).
- `Services/ThemeService.cs` — Updated `ApplyTheme(string? themeMode, bool isDarkMode = false)` to load `ClassicTheme.xaml` (ignoring `isDarkMode`), `ModernTheme.xaml`, or `ModernDarkTheme.xaml`.
- `App.xaml.cs` — Passes `settings.ThemeMode` and `settings.IsDarkMode` on startup.
- `ViewModels/SettingsViewModel.cs` — Added `IsDarkMode` and `IsModernTheme`, persists `IsDarkMode`, and calls `ThemeService.ApplyTheme(ThemeMode, IsDarkMode)` on save.
- `Views/SettingsView.xaml` — Added `Dark Mode` checkbox/toggle bound to `IsDarkMode` (`IsEnabled="{Binding IsModernTheme}"`) with muted hint when Classic is selected.
- `Resources/Themes/ClassicTheme.xaml` — Fixed `ComboBoxItem` selection/highlight contrast (`#000080` bg / `#FFFFFF` fg), added disabled `CheckBox` trigger, `UserBadgeTextBrush`, and `UserBadgeBorderStyle`.
- `Resources/Themes/ModernTheme.xaml` — Added disabled `CheckBox` trigger, `UserBadgeTextBrush`, and `UserBadgeBorderStyle`.
- `Resources/Themes/ModernDarkTheme.xaml` — Created dark blue/slate Modern theme with exact `DynamicResource` key parity across all three themes.
- `MainWindow.xaml` & `MainWindow.xaml.cs` — Wrapped active username in `UserBadgeBorderStyle` pill/bevel badge and added `Window_SizeChanged` to re-center within `SystemParameters.WorkArea` without overlapping the taskbar.

## Files Modified in UI/UX Theme Overhaul
- `Resources/Themes/ClassicTheme.xaml` — Authentic Win98/XP theme: `#C0C0C0` surface, crisp 3D raised/sunken bevel buttons (with 1px press shift), sunken `TextBox`, square sunken `CheckBox`, Win98 `ComboBox` dropdown, bordered `TabControl`/`DataGrid`, black/red LED counters, and classic board tiles.
- `Resources/Themes/ModernTheme.xaml` — Contemporary AI Blue Gradient theme (`#1E3A8A` → `#2563EB` → `#06B6D4` nav/accents, `#EFF6FF` → `#E0F2FE` background), rounded gradient buttons, translucent nav buttons, pill **toggle switch** `CheckBox` template, rounded chevron `ComboBox`, rounded cards/inputs, clean `DataGrid` with hover rows, and rounded board tiles.
- `MainWindow.xaml` — Switched nav text, status text, and nav buttons to `DynamicResource` (`NavTextBrush`, `NavStatusTextBrush`, `NavButtonStyle`).
- `Views/LoginView.xaml` — Wrapped in `CardBorderStyle` and replaced all hardcoded colors with `DynamicResource`; applied `PrimaryButtonStyle` to `Play`.
- `Views/HistoryView.xaml` — Constrained size (`Width="760"`, `MaxHeight="560"`) with scrollable `DataGrid`s, wrapped in `CardBorderStyle`, applied `PrimaryButtonStyle` to `Refresh`, and replaced all hardcoded colors with `DynamicResource`.
- `Views/SettingsView.xaml` — Wrapped in `CardBorderStyle`, applied `PrimaryButtonStyle` to `Save`, and replaced all hardcoded colors with `DynamicResource`.

## Shared Theme `DynamicResource` Keys (Exact Parity in All 3 Themes)
- **Brushes:** `AppBackgroundBrush`, `NavBackgroundBrush`, `NavBorderBrush`, `NavTextBrush`, `NavStatusTextBrush`, `PanelBackgroundBrush`, `PanelBorderBrush`, `CardBackgroundBrush`, `CardBorderBrush`, `LedBackgroundBrush`, `LedForegroundBrush`, `TextPrimaryBrush`, `TextSecondaryBrush`, `AccentBrush`, `SuccessTextBrush`, `ErrorTextBrush`, `ErrorBackgroundBrush`, `ErrorBorderBrush`, `InputBackgroundBrush`, `InputBorderBrush`, `InputFocusBorderBrush`, `UserBadgeTextBrush`, `FlagIconBrush`, `QuestionIconBrush`, `MineIconBrush`, `MineExplodedBackgroundBrush`, `SmileyBackgroundBrush`, `SmileyBorderBrush`.
- **Named Styles:** `CardBorderStyle`, `LedPanelStyle`, `LedTextStyle`, `PrimaryButtonStyle`, `NavButtonStyle`, `SmileyButtonStyle`, `CellButtonStyle`, `UserBadgeBorderStyle`.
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
