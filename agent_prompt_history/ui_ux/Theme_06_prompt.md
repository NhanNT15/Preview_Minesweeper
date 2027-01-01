# Bug Fix: Prevent Modern Toggle Switch Thumb From Re-Animating on Save / Theme Reload

> **Language reminder:** Please communicate with me in **Vietnamese** for all explanations and summaries, while keeping all source code, comments, UI text, and documentation files (`*.md`) in **English**.

## Problem
When clicking **Save** in `SettingsView`, `ThemeService.ApplyTheme(...)` reloads the active theme `ResourceDictionary` (`ModernTheme.xaml` / `ModernDarkTheme.xaml`). Every toggle switch (`CheckBox`) that is already **ON** (`IsChecked="True"`) re-initializes its `ThumbTransform.X` to `0`, causing the `IsChecked="True"` trigger's `EnterActions` storyboard to slide the thumb from **OFF → ON** even though the toggle was already **ON** and the track background already shows the **ON** color.

## Root Cause Fix
Update the `CheckBox` (Toggle Switch) `ControlTemplate` in both:
- `Resources/Themes/ModernTheme.xaml`
- `Resources/Themes/ModernDarkTheme.xaml`

### Requirements
1. Replace the `Trigger.EnterActions`/`ExitActions` animation pattern with **`VisualStateManager`** (`VisualStateGroup x:Name="CheckStates"`):
   - Add `<VisualState x:Name="Unchecked">` with a `Storyboard` setting `ThumbTransform.X` to `0` (`Duration="0"`).
   - Add `<VisualState x:Name="Checked">` with a `Storyboard` setting `ThumbTransform.X` to the exact right travel distance (e.g., `18` or `20`, matching current track width/padding) (`Duration="0"`).
   - Add `<VisualStateGroup.Transitions>` using smooth `VisualTransition` (`GeneratedDuration="0:0:0.16"` with `CubicEase` `EasingMode="EaseOut"` or `QuadraticEase` `EasingMode="EaseInOut"`):
     - Transition from `Unchecked` to `Checked`
     - Transition from `Checked` to `Unchecked`
   - Because `VisualStateManager` jumps directly to the initial state (`Checked`) on template load and only plays `VisualTransition` when **changing** between states, pressing **Save** will keep every **ON** thumb stationary at the **ON** position while manual clicks still slide smoothly!
2. Do NOT use hardcoded `From="0"` inside the `Checked` animation.
3. Keep the `ClassicTheme.xaml` checkbox untouched and preserve `IsEnabled="False"` styling in all themes.
4. Run `dotnet build TN_Minesweeper.slnx` to verify **0 errors** (note if a running EXE locks the copy step).

## Post-Completion
Briefly summarize the fix in **Vietnamese** and confirm the build status.