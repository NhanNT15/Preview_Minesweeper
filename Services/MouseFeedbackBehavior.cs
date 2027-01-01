using System.Windows;
using System.Windows.Input;

namespace TN_Minesweeper.Services;

/// <summary>
/// Attached properties forwarding mouse press/release/leave events to ViewModel commands.
/// </summary>
public static class MouseFeedbackBehavior
{
    public static readonly DependencyProperty PressCommandProperty =
        DependencyProperty.RegisterAttached(
            "PressCommand",
            typeof(ICommand),
            typeof(MouseFeedbackBehavior),
            new PropertyMetadata(null, OnPressCommandChanged));

    public static readonly DependencyProperty ReleaseCommandProperty =
        DependencyProperty.RegisterAttached(
            "ReleaseCommand",
            typeof(ICommand),
            typeof(MouseFeedbackBehavior),
            new PropertyMetadata(null, OnReleaseCommandChanged));

    public static ICommand? GetPressCommand(DependencyObject obj) => (ICommand?)obj.GetValue(PressCommandProperty);
    public static void SetPressCommand(DependencyObject obj, ICommand? value) => obj.SetValue(PressCommandProperty, value);

    public static ICommand? GetReleaseCommand(DependencyObject obj) => (ICommand?)obj.GetValue(ReleaseCommandProperty);
    public static void SetReleaseCommand(DependencyObject obj, ICommand? value) => obj.SetValue(ReleaseCommandProperty, value);

    private static void OnPressCommandChanged(DependencyObject d, DependencyPropertyChangedEventArgs e)
    {
        if (d is not UIElement element)
        {
            return;
        }

        element.PreviewMouseLeftButtonDown -= OnPreviewMouseLeftButtonDown;
        if (e.NewValue is ICommand)
        {
            element.PreviewMouseLeftButtonDown += OnPreviewMouseLeftButtonDown;
        }
    }

    private static void OnReleaseCommandChanged(DependencyObject d, DependencyPropertyChangedEventArgs e)
    {
        if (d is not UIElement element)
        {
            return;
        }

        element.PreviewMouseLeftButtonUp -= OnPreviewMouseLeftButtonUp;
        element.MouseLeave -= OnMouseLeave;
        if (e.NewValue is ICommand)
        {
            element.PreviewMouseLeftButtonUp += OnPreviewMouseLeftButtonUp;
            element.MouseLeave += OnMouseLeave;
        }
    }

    private static void OnPreviewMouseLeftButtonDown(object sender, MouseButtonEventArgs e)
    {
        if (sender is DependencyObject d && GetPressCommand(d) is { } cmd && cmd.CanExecute(null))
        {
            cmd.Execute(null);
        }
    }

    private static void OnPreviewMouseLeftButtonUp(object sender, MouseButtonEventArgs e) => ExecuteRelease(sender);
    private static void OnMouseLeave(object sender, MouseEventArgs e) => ExecuteRelease(sender);

    private static void ExecuteRelease(object sender)
    {
        if (sender is DependencyObject d && GetReleaseCommand(d) is { } cmd && cmd.CanExecute(null))
        {
            cmd.Execute(null);
        }
    }
}
