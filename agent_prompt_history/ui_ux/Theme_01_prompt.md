# UI/UX Overhaul: Independent Classic (Win98/XP) & Modern (AI Blue Gradient) Themes

> **Language reminder:** Please communicate with me in **Vietnamese** for all explanations and summaries, while keeping all source code, comments, UI text, and documentation files (`*.md`) in **English**.

## Context
Read `AGENTS.md` and `PROGRESS.md` in `TN_Minesweeper/`. Keep **MVVM Strict** (no UI/business logic in `*.xaml.cs`) and keep `ThemeService.ApplyTheme("Classic" | "Modern")` working seamlessly across all views (`MainWindow`, `LoginView`, `GameView`, `HistoryView`, `SettingsView`).

## Goal
Redesign `Resources/Themes/ClassicTheme.xaml` and `Resources/Themes/ModernTheme.xaml` into two completely distinct, polished visual themes and **fully synchronize every screen** (`MainWindow`, `LoginView`, `GameView`, `HistoryView`, `SettingsView`) with these themes—including navigation buttons (`Game`, `History`, `Settings`, `Logout`), action buttons (`Save`, `Refresh`, `Start`), `CheckBox` controls, `ComboBox` controls, `TextBox` inputs, `DataGrid` tables, cards/panels, and the Minesweeper board.

## 1. Classic Theme (`Resources/Themes/ClassicTheme.xaml`)
- **Authentic Windows 98 / XP style:**
  - Surface background: `#C0C0C0`, crisp raised/sunken 3D bevel borders (`#FFFFFF` top-left highlight, `#808080` / `#404040` bottom-right shadow).
  - **All Buttons (Nav: `Game`, `History`, `Settings`, `Logout`, plus `Start`, `Save`, `Refresh`, etc.):** Sharp corners (`CornerRadius="0"`), raised 3D bevel `ControlTemplate` that flips to sunken bevel when pressed (`IsPressed="True"`) with a subtle 1px content shift.
  - **Game board:** Classic 3D raised unrevealed cells, flat recessed revealed cells with `#808080` thin borders, black LCD panel with red 7-segment-style counters, classic 1–8 number colors.
  - **Inputs, CheckBox, ComboBox & DataGrid:** Sunken 3D `TextBox`, classic square sunken 3D `CheckBox`, crisp Win98-style `ComboBox` dropdown, and classic bordered `DataGrid` for `HistoryView`.

## 2. Modern Theme (`Resources/Themes/ModernTheme.xaml`)
- **Contemporary AI-app aesthetic with Blue Gradient palette:**
  - Clean, harmonious blue-tinted surface and header/panel gradients (e.g., deep royal/sky blue gradient accents `#2563EB` → `#3B82F6` → `#06B6D4` paired with crisp readable contrast).
  - **Buttons:** Rounded corners (`CornerRadius="8"`–`"10"`), blue gradient background for primary actions, subtle translucent/tinted rounded style for navigation buttons, smooth hover/pressed state transitions (`VisualStateManager` or `Triggers`).
  - **CheckBox → Toggle Switch:** Retemplate `CheckBox` inside `ModernTheme.xaml` as a modern pill-shaped **toggle switch** (sliding white circular thumb on a rounded track; slate-gray when unchecked, blue gradient when checked) so `SettingsView` checkboxes automatically render as toggle switches without changing ViewModels or code-behind.
  - **ComboBox:** Fully styled rounded `ControlTemplate` with a clean chevron arrow icon, matching border/focus glow, rounded popup dropdown, and smooth blue-tinted hover/selected states for `ComboBoxItem`.
  - **Inputs, Cards, DataGrid & Game board:** Rounded `TextBox` with subtle focus border, clean rounded card containers for `LoginView`/`SettingsView`/`HistoryView`, modern styled `DataGrid` (clean headers, soft row hover), and rounded game tiles with subtle hover highlights.

## 3. Full Synchronization Across All Screens
- Audit and update **every view**: `MainWindow.xaml`, `LoginView.xaml`, `GameView.xaml`, `HistoryView.xaml`, and `SettingsView.xaml`.
- Replace any hardcoded colors, button styles, checkbox styles, combobox styles, borders, or backgrounds with `DynamicResource` keys defined in **both** theme dictionaries so switching themes in `Settings` updates every single screen instantly with zero missing resources.
- Ensure both theme files define the exact same set of resource keys.
- Run `dotnet build TN_Minesweeper.slnx` to verify **0 errors**.

## Post-Completion Task: Update `PROGRESS.md`
After completing the UI/UX overhaul and confirming a clean build, update (or create if missing) `TN_Minesweeper/PROGRESS.md` in English (concise, well-structured):
- Record the completed UI/UX Theme Overhaul status, `dotnet build` result, and date.
- List the files modified (`ClassicTheme.xaml`, `ModernTheme.xaml`, `MainWindow.xaml`, `LoginView.xaml`, `GameView.xaml`, `HistoryView.xaml`, `SettingsView.xaml`, etc.).
- Summarize the shared theme `DynamicResource` keys/styles (buttons, toggle switch/checkbox, combobox, inputs, cards, datagrid, board tiles) so future small UI tweaks remain consistent.
- Keep **Next Step (Phase 5)** noting final QA, edge-case testing, MVVM audit, and `README.md`.