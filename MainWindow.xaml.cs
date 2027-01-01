using System.Windows;

namespace TN_Minesweeper
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class MainWindow : Window
    {
        public MainWindow()
        {
            InitializeComponent();
        }

        private void Window_SizeChanged(object sender, SizeChangedEventArgs e)
        {
            var workArea = SystemParameters.WorkArea;
            Left = Math.Max(workArea.Left, workArea.Left + (workArea.Width - ActualWidth) / 2);
            Top = Math.Max(workArea.Top, workArea.Top + (workArea.Height - ActualHeight) / 2);
        }
    }
}