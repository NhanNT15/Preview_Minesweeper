In `TN_Minesweeper`, after Phase 4 enabled `SizeToContent="WidthAndHeight"` on `MainWindow.xaml`, the `HistoryView` window expands to an abnormally wide width instead of sizing cleanly.

Please fix this issue with the following requirements:
1. Inspect `Views/HistoryView.xaml` (and its root `UserControl` + `DataGrid` controls).
2. Constrain the layout width/height of `HistoryView` (e.g., set a clean `Width` or `MinWidth`/`MaxWidth` around `720–820` and a reasonable `MaxHeight` with vertical/horizontal scrolling inside the `DataGrid`s).
3. Ensure `DataGrid` columns are neatly sized and do not force `MainWindow` to stretch excessively when `SizeToContent="WidthAndHeight"` is active.
4. Keep `MainWindow.xaml` auto-sizing working cleanly for `GameView` across `Beginner`, `Intermediate`, and `Expert` boards.
5. Run `dotnet build TN_Minesweeper.slnx` to verify 0 errors.

Please reply in **Vietnamese** with a brief summary of what you changed.