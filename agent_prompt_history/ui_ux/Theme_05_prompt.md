# UI/UX Polish: Smooth Toggle Switch Animation (Modern Light & Dark)

> **Language reminder:** Please communicate with me in **Vietnamese** for all explanations and summaries, while keeping all source code, comments, UI text, and documentation files (`*.md`) in **English**.

## Context
Read `AGENTS.md` and `PROGRESS.md` in `TN_Minesweeper/` first. Preserve **MVVM Strict** (no UI animation logic in `*.xaml.cs`) and keep exact `DynamicResource` parity across all three themes (`ClassicTheme.xaml`, `ModernTheme.xaml`, `ModernDarkTheme.xaml`).

## Task: Add Smooth Sliding Animation to Modern Toggle Switches
Update the `CheckBox` (Toggle Switch) `ControlTemplate` in both:
- `Resources/Themes/ModernTheme.xaml`
- `Resources/Themes/ModernDarkTheme.xaml`

### Animation Requirements
1. Give the circular sliding thumb (`Ellipse` / `Border`) a `RenderTransform` using a named `TranslateTransform` (e.g., `x:Name="ThumbTransform"`, default `X="0"`).
2. Replace the instant horizontal-alignment jump with smooth `Storyboard` animations inside the `IsChecked` trigger (`EnterActions` / `ExitActions`):
   - **Duration:** `0:0:0.16` to `0:0:0.18` (snappy, subtle, not sluggish).
   - **Easing:** `CubicEase` (`EasingMode="EaseOut"`) or `QuadraticEase` (`EasingMode="EaseInOut"`).
   - **When Checked (`EnterActions`):** animate `ThumbTransform.X` smoothly from `0` to the track's right travel distance (e.g., `18` or `20`, matching the exact track width minus thumb width and padding).
   - **When Unchecked (`ExitActions`):** animate `ThumbTransform.X` smoothly back to `0`.
3. Optional subtle track transition: keep the checked blue gradient / unchecked slate track crisp and readable (you can also animate track `Opacity` or `Color` briefly if clean, without introducing flickering on initial load).
4. Ensure the `IsEnabled="False"` state still looks clean and muted, and verify **ClassicTheme.xaml** remains untouched (instant Win98 checkbox).
5. Run `dotnet build TN_Minesweeper.slnx` to verify **0 errors**, and briefly update `PROGRESS.md`.

## Post-Completion
Summarize the changes briefly in **Vietnamese** and confirm the build status.