# Revert Toggle Switch Animation to Simple Instant State (Before Optimization)

> **Language reminder:** Please communicate with me in **Vietnamese** for all explanations and summaries, while keeping all source code, comments, UI text, and documentation files (`*.md`) in **English**.

## Goal
Revert only the `CheckBox` (Toggle Switch) `ControlTemplate` in:
- `Resources/Themes/ModernTheme.xaml`
- `Resources/Themes/ModernDarkTheme.xaml`

Do **NOT** revert any other files or features (keep `ClassicTheme.xaml`, Dark Mode icons, `HistoryView` auto-hide green status, `SettingsView` audio sliders, and navigation button icons untouched).

## Requirements
1. Remove the `VisualStateManager` (`CheckStates` / `VisualTransition`), layered `CheckedTrack` opacity fade, `ThumbTransform` (`TranslateTransform`), and any `Storyboard` / `DoubleAnimation` from the `CheckBox` template in both `ModernTheme.xaml` and `ModernDarkTheme.xaml`.
2. Restore a clean, simple **instant** pill-shaped Toggle Switch using standard `ControlTemplate.Triggers`:
   - Track: rounded `Border` (`CornerRadius` pill shape), muted gray/slate when unchecked, blue gradient when `IsChecked="True"`.
   - Thumb: white circular `Ellipse`/`Border` aligned `Left` when unchecked, switched to `Right` (or horizontal alignment swap) when `IsChecked="True"`.
   - Keep the disabled (`IsEnabled="False"`) trigger looking muted and readable.
3. Run `dotnet build TN_Minesweeper.slnx` to verify **0 errors**.

## Post-Completion
Briefly summarize in **Vietnamese** that the toggle switches have been reverted to the simple instant state.