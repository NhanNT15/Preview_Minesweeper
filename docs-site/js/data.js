window.DOCS_DATA = {
  sidebar: [
    {
      id: "grp-overview",
      title: "Tổng quan",
      items: [
        { id: "ov-mvvm", title: "Kiến trúc MVVM Strict" },
        { id: "ov-structure", title: "Cấu trúc thư mục" },
        { id: "ov-sql", title: "Thiết lập SQL Server & App" }
      ]
    },
    {
      id: "grp-flows",
      title: "Luồng hoạt động (Flows)",
      items: [
        { id: "flow-screen", title: "Điều hướng màn hình" },
        { id: "flow-game", title: "Vòng lặp 1 ván chơi" },
        { id: "flow-audio", title: "Luồng âm thanh (bgm_1/bgm_2)" }
      ]
    },
    {
      id: "grp-glossary",
      title: "Từ điển thuật ngữ",
      items: [
        { id: "glossary-all", title: "Tổng hợp khái niệm trọng điểm" }
      ]
    },
    {
      id: "grp-models",
      title: "Models/",
      items: [
        { id: "Models/Cell.cs", title: "Cell.cs" },
        { id: "Models/Board.cs", title: "Board.cs" },
        { id: "Models/User.cs", title: "User.cs" },
        { id: "Models/GameHistory.cs", title: "GameHistory.cs" },
        { id: "Models/GameSettings.cs", title: "GameSettings.cs" }
      ]
    },
    {
      id: "grp-services",
      title: "Services/",
      items: [
        { id: "Services/DatabaseService.cs", title: "DatabaseService.cs" },
        { id: "Services/NavigationService.cs", title: "NavigationService.cs" },
        { id: "Services/SettingsService.cs", title: "SettingsService.cs" },
        { id: "Services/ThemeService.cs", title: "ThemeService.cs" },
        { id: "Services/AudioService.cs", title: "AudioService.cs" },
        { id: "Services/MouseFeedbackBehavior.cs", title: "MouseFeedbackBehavior.cs" }
      ]
    },
    {
      id: "grp-viewmodels",
      title: "ViewModels/",
      items: [
        { id: "ViewModels/MainViewModel.cs", title: "MainViewModel.cs" },
        { id: "ViewModels/LoginViewModel.cs", title: "LoginViewModel.cs" },
        { id: "ViewModels/GameViewModel.cs", title: "GameViewModel.cs" },
        { id: "ViewModels/HistoryViewModel.cs", title: "HistoryViewModel.cs" },
        { id: "ViewModels/SettingsViewModel.cs", title: "SettingsViewModel.cs" }
      ]
    },
    {
      id: "grp-views",
      title: "Views/",
      items: [
        { id: "MainWindow.xaml", title: "MainWindow.xaml" },
        { id: "Views/LoginView.xaml", title: "LoginView.xaml" },
        { id: "Views/GameView.xaml", title: "GameView.xaml" },
        { id: "Views/HistoryView.xaml", title: "HistoryView.xaml" },
        { id: "Views/SettingsView.xaml", title: "SettingsView.xaml" }
      ]
    },
    {
      id: "grp-themes",
      title: "Resources/Themes/",
      items: [
        { id: "Resources/Themes/ClassicTheme.xaml", title: "ClassicTheme.xaml" },
        { id: "Resources/Themes/ModernTheme.xaml", title: "ModernTheme.xaml" },
        { id: "Resources/Themes/ModernDarkTheme.xaml", title: "ModernDarkTheme.xaml" }
      ]
    },
    {
      id: "grp-qa",
      title: "Ôn tập vấn đáp",
      items: [
        { id: "qa-defense", title: "Câu hỏi & Trả lời mẫu" }
      ]
    }
  ],

  glossary: {
    "Flood Fill": {
      title: "Flood Fill",
      what: "Thuật toán loang vùng để mở hàng loạt các ô trống liền kề (có <code>AdjacentMines == 0</code>) cho đến khi chạm viền các ô số.",
      where: "Hàm <code>FloodFillReveal(Cell start)</code> trong <code>Models/Board.cs</code>.",
      links: [
        { label: "GeeksforGeeks - Flood Fill", url: "https://www.geeksforgeeks.org/flood-fill-algorithm/" }
      ]
    },
    "BFS": {
      title: "BFS (Breadth-First Search)",
      what: "Thuật toán tìm kiếm theo chiều rộng sử dụng hàng đợi <code>Queue&lt;T&gt;</code> (FIFO) thay vì đệ quy, giúp duyệt từng lớp ô lân cận mà không làm tràn bộ nhớ Call Stack (tránh <code>StackOverflowException</code>).",
      where: "<code>FloodFillReveal()</code> trong <code>Models/Board.cs</code> dùng <code>Queue&lt;Cell&gt;</code>.",
      links: [
        { label: "GeeksforGeeks - BFS", url: "https://www.geeksforgeeks.org/breadth-first-search-or-bfs-for-a-graph/" }
      ]
    },
    "Safe First Click": {
      title: "Safe First Click",
      what: "Cơ chế trì hoãn việc rải mìn cho đến lần click chuột trái đầu tiên của người chơi, đảm bảo ô đầu tiên được click không bao giờ trúng mìn.",
      where: "<code>RevealCell()</code> kiểm tra cờ <code>!_minesPlaced</code> rồi mới gọi <code>PlaceMines(cell.Row, cell.Col)</code> trong <code>Models/Board.cs</code>.",
      links: []
    },
    "Chording": {
      title: "Chording (Mở nhanh ô lân cận)",
      what: "Khi người chơi nhấn chuột giữa (MiddleClick) vào một ô số đã mở mà số cờ xung quanh bằng đúng <code>AdjacentMines</code>, game tự động mở tất cả các ô còn lại chưa cắm cờ quanh ô đó.",
      where: "<code>ChordCell()</code> trong <code>Models/Board.cs</code> và <code>CellChordCommand</code> trong <code>ViewModels/GameViewModel.cs</code>.",
      links: []
    },
    "MVVM": {
      title: "MVVM (Model - View - ViewModel)",
      what: "Mô hình kiến trúc tách biệt giao diện (<code>View</code> - XAML), logic hiển thị/trạng thái (<code>ViewModel</code>), và dữ liệu/nghiệp vụ (<code>Model</code>). Trong dự án này dùng <strong>Strict MVVM</strong>: không viết logic game hay SQL trong <code>*.xaml.cs</code>.",
      where: "Toàn bộ <code>Models/</code>, <code>ViewModels/</code>, <code>Views/</code> và cơ chế ViewModel-first navigation trong <code>App.xaml</code>.",
      links: [
        { label: "Microsoft Learn - MVVM", url: "https://learn.microsoft.com/en-us/dotnet/architecture/maui/mvvm" }
      ]
    },
    "Data Binding": {
      title: "Data Binding",
      what: "Cơ chế liên kết dữ liệu hai chiều hoặc một chiều giữa thuộc tính của UI (XAML) và thuộc tính trên <code>ViewModel</code> (<code>DataContext</code>), tự động cập nhật giao diện khi property thay đổi qua <code>INotifyPropertyChanged</code>.",
      where: "Các thuộc tính <code>[ObservableProperty]</code> trong <code>ViewModels/*.cs</code> và biểu thức <code>{Binding ...}</code> trong <code>Views/*.xaml</code>.",
      links: [
        { label: "Microsoft Learn - Data Binding (WPF)", url: "https://learn.microsoft.com/en-us/dotnet/desktop/wpf/data/" }
      ]
    },
    "RelayCommand": {
      title: "RelayCommand",
      what: "Attribute <code>[RelayCommand]</code> của <code>CommunityToolkit.Mvvm</code> tự động sinh ra <code>ICommand</code> (ví dụ <code>LoginAsync</code> → <code>LoginCommand</code>) để View gắn vào nút bấm qua <code>Command=\"{Binding ...}\"</code> mà không cần event handler trong code-behind.",
      where: "Tất cả ViewModel trong <code>ViewModels/</code>.",
      links: [
        { label: "Microsoft Learn - RelayCommand", url: "https://learn.microsoft.com/en-us/dotnet/communitytoolkit/mvvm/generators/relaycommand" }
      ]
    },
    "ADO.NET": {
      title: "ADO.NET (Microsoft.Data.SqlClient)",
      what: "Thư viện truy cập dữ liệu cấp thấp của .NET dùng <code>SqlConnection</code>, <code>SqlCommand</code>, <code>SqlDataReader</code> để chạy SQL trực tiếp lên SQL Server mà không cần ORM (như Entity Framework).",
      where: "<code>Services/DatabaseService.cs</code>.",
      links: [
        { label: "Microsoft Learn - ADO.NET", url: "https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/ado-net-overview" }
      ]
    },
    "Parameterized Query": {
      title: "Parameterized Query",
      what: "Câu truy vấn SQL dùng tham số (như <code>@Username</code>, <code>@UserId</code>) thông qua <code>cmd.Parameters.AddWithValue(...)</code> thay vì nối chuỗi, giúp SQL Server tách biệt mã lệnh SQL và dữ liệu nhập, chống <strong>SQL Injection</strong> tuyệt đối.",
      where: "Mọi truy vấn trong <code>Services/DatabaseService.cs</code>.",
      links: [
        { label: "OWASP - SQL Injection Prevention", url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html" }
      ]
    },
    "async/await": {
      title: "async / await",
      what: "Cơ chế lập trình bất đồng bộ giúp các tác vụ tốn thời gian (truy vấn SQL, chờ âm thanh nổ) không làm đơ UI Thread của WPF.",
      where: "<code>DatabaseService.cs</code>, <code>LoginViewModel.cs</code>, <code>GameViewModel.cs</code>, <code>HistoryViewModel.cs</code>, <code>AudioService.cs</code>.",
      links: [
        { label: "Microsoft Learn - Async/Await", url: "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/" }
      ]
    },
    "CancellationTokenSource": {
      title: "CancellationTokenSource",
      what: "Đối tượng tạo ra <code>CancellationToken</code> để hủy ngang một tác vụ bất đồng bộ đang chạy (ví dụ khi người dùng bấm New Game giữa lúc đang chờ <code>explosion.wav</code>, hoặc bấm Save/Refresh liên tiếp).",
      where: "<code>AudioService.cs</code> (<code>_bgmTransitionCts</code>), <code>HistoryViewModel.cs</code>, <code>SettingsViewModel.cs</code> (<code>_statusCts</code>).",
      links: [
        { label: "Microsoft Learn - Cancellation", url: "https://learn.microsoft.com/en-us/dotnet/standard/threading/cancellation-in-managed-threads" }
      ]
    },
    "TaskCompletionSource": {
      title: "TaskCompletionSource",
      what: "Cầu nối chuyển đổi mô hình sự kiện truyền thống (event-based như <code>MediaPlayer.MediaEnded</code>) thành <code>Task</code> để có thể <code>await</code> được trong <code>async</code> method.",
      where: "<code>PlayExplosionAndWaitAsync()</code> trong <code>Services/AudioService.cs</code>.",
      links: [
        { label: "Microsoft Learn - TaskCompletionSource", url: "https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.taskcompletionsource" }
      ]
    },
    "DynamicResource": {
      title: "DynamicResource",
      what: "Markup extension trong XAML tự động cập nhật lại giá trị (màu sắc, style) ngay khi <code>ResourceDictionary</code> của ứng dụng bị hoán đổi lúc runtime (khác với <code>StaticResource</code> chỉ đọc 1 lần khi load).",
      where: "<code>Views/*.xaml</code>, <code>MainWindow.xaml</code> và <code>ThemeService.ApplyTheme()</code>.",
      links: [
        { label: "Microsoft Learn - DynamicResource", url: "https://learn.microsoft.com/en-us/dotnet/desktop/wpf/advanced/dynamicresource-markup-extension" }
      ]
    },
    "ControlTemplate": {
      title: "ControlTemplate",
      what: "Khuôn mẫu XAML định nghĩa lại toàn bộ cấu trúc hình ảnh của một Control WPF (như biến <code>CheckBox</code> thành Toggle Switch hoặc vẽ viền 3D cho <code>Button</code>) mà vẫn giữ nguyên hành vi logic gốc.",
      where: "<code>Resources/Themes/ClassicTheme.xaml</code>, <code>ModernTheme.xaml</code>, <code>ModernDarkTheme.xaml</code>.",
      links: []
    },
    "DataTrigger": {
      title: "DataTrigger / MultiDataTrigger",
      what: "Bộ kích hoạt trong XAML giúp tự động đổi thuộc tính giao diện (màu chữ số 1–8, hiện icon cờ/mìn, ẩn thông báo lỗi) dựa trên giá trị Binding từ <code>Cell</code> hoặc <code>ViewModel</code>.",
      where: "<code>CellButtonStyle</code> trong các file Theme và <code>HistoryView.xaml</code> / <code>SettingsView.xaml</code>.",
      links: []
    }
  },

  overviews: {
    "ov-mvvm": {
      badge: "Architecture",
      title: "Kiến trúc MVVM Strict trong TN_Minesweeper",
      lead: "Dự án xây dựng trên .NET 10.0 (WPF) với quy tắc Strict MVVM: giao diện (View) chỉ chứa XAML và Binding, toàn bộ logic nằm ở Model, Service và ViewModel.",
      sections: [
        {
          heading: "1. Ba tầng tách biệt rõ ràng",
          html: `
            <ul>
              <li><strong>Model (<code>Models/</code>):</strong> Chứa dữ liệu thuần và luật chơi cốt lõi (<code>Board.cs</code>, <code>Cell.cs</code>, <code>User.cs</code>, <code>GameHistory.cs</code>, <code>GameSettings.cs</code>). Không phụ thuộc vào View hay SQL.</li>
              <li><strong>ViewModel (<code>ViewModels/</code>):</strong> Đóng vai trò cầu nối, giữ trạng thái màn hình bằng <code>[ObservableProperty]</code> và tiếp nhận thao tác qua <code>[RelayCommand]</code> của <code>CommunityToolkit.Mvvm</code>.</li>
              <li><strong>View (<code>Views/</code> + <code>MainWindow.xaml</code>):</strong> Chỉ dùng XAML, <code>{Binding}</code> và <code>{DynamicResource}</code>. Các file <code>*.xaml.cs</code> không chứa logic nghiệp vụ hay truy vấn SQL.</li>
              <li><strong>Service (<code>Services/</code>):</strong> Cung cấp hạ tầng dùng chung: truy cập SQL Server (<code>DatabaseService</code>), điều hướng (<code>NavigationService</code>), đọc/ghi cấu hình (<code>SettingsService</code>), đổi theme (<code>ThemeService</code>), âm thanh (<code>AudioService</code>).</li>
            </ul>
          `
        },
        {
          heading: "2. ViewModel-first Navigation",
          html: `
            <p>Thay vì mở cửa sổ mới hay gọi <code>Frame.Navigate(new Page())</code> trong code-behind, dự án dùng <strong>ViewModel-first Navigation</strong>:</p>
            <ol>
              <li><code>MainViewModel</code> giữ thuộc tính <code>CurrentViewModel</code>.</li>
              <li><code>MainWindow.xaml</code> hiển thị <code>&lt;ContentControl Content="{Binding CurrentViewModel}" /&gt;</code>.</li>
              <li><code>App.xaml</code> khai báo 4 <code>DataTemplate</code> ánh xạ tự động: <code>LoginViewModel → LoginView</code>, <code>GameViewModel → GameView</code>, <code>HistoryViewModel → HistoryView</code>, <code>SettingsViewModel → SettingsView</code>.</li>
            </ol>
          `
        }
      ],
      defenseTip: "Nếu giảng viên hỏi 'Code-behind có làm gì không?', trả lời: Các file <code>*.xaml.cs</code> chỉ giữ <code>InitializeComponent()</code> (riêng <code>MainWindow.xaml.cs</code> xử lý căn giữa cửa sổ khi đổi kích thước bàn cờ và <code>App.xaml.cs</code> khởi tạo theme/nhạc nền khi mở/tắt app). Mọi logic game và SQL đều nằm ngoài View."
    },
    "ov-structure": {
      badge: "Project Layout",
      title: "Cấu trúc thư mục & Vai trò từng tầng",
      lead: "Tổng quan cây thư mục thực tế của repository TN_Minesweeper.",
      sections: [
        {
          heading: "Sơ đồ thư mục chính",
          html: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>Thư mục / File</th><th>Vai trò chính</th></tr></thead>
                <tbody>
                  <tr><td><code>Models/</code></td><td><code>Cell.cs</code>, <code>Board.cs</code>, <code>User.cs</code>, <code>GameHistory.cs</code>, <code>GameSettings.cs</code></td></tr>
                  <tr><td><code>Services/</code></td><td><code>DatabaseService.cs</code>, <code>NavigationService.cs</code>, <code>SettingsService.cs</code>, <code>ThemeService.cs</code>, <code>AudioService.cs</code>, <code>MouseFeedbackBehavior.cs</code></td></tr>
                  <tr><td><code>ViewModels/</code></td><td><code>MainViewModel.cs</code>, <code>LoginViewModel.cs</code>, <code>GameViewModel.cs</code>, <code>HistoryViewModel.cs</code>, <code>SettingsViewModel.cs</code></td></tr>
                  <tr><td><code>Views/</code></td><td><code>LoginView.xaml</code>, <code>GameView.xaml</code>, <code>HistoryView.xaml</code>, <code>SettingsView.xaml</code> (cùng <code>MainWindow.xaml</code> ở root)</td></tr>
                  <tr><td><code>Resources/Themes/</code></td><td><code>ClassicTheme.xaml</code>, <code>ModernTheme.xaml</code>, <code>ModernDarkTheme.xaml</code></td></tr>
                  <tr><td><code>DatabaseSetup.sql</code></td><td>Script tạo database <code>MinesweeperDB</code> và 2 bảng <code>Users</code>, <code>GameHistories</code></td></tr>
                  <tr><td><code>appsettings.json</code></td><td>Chứa <code>ConnectionStrings:DefaultConnection</code> cho SQL Server</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    "ov-sql": {
      badge: "SQL Server & Startup",
      title: "Thiết lập SQL Server (DatabaseSetup.sql) & Khởi động App",
      lead: "Cấu trúc 2 bảng dữ liệu trong MinesweeperDB và quy trình khởi chạy trong App.xaml / App.xaml.cs.",
      sections: [
        {
          heading: "1. Schema SQL Server (DatabaseSetup.sql)",
          html: `
            <p>Script tạo database <code>MinesweeperDB</code> (nếu chưa có) cùng 2 bảng có quan hệ <code>1-N</code>:</p>
            <ul>
              <li><code>dbo.Users</code>: <code>UserId</code> (INT IDENTITY PK), <code>Username</code> (NVARCHAR(50) UNIQUE), <code>CreatedAt</code> (DATETIME DEFAULT GETDATE()). Không lưu mật khẩu — nhập tên là tự tìm hoặc tạo mới.</li>
              <li><code>dbo.GameHistories</code>: <code>HistoryId</code> (PK), <code>UserId</code> (FK → <code>Users.UserId</code>), <code>Difficulty</code>, <code>Rows</code>, <code>Cols</code>, <code>Mines</code>, <code>ElapsedSeconds</code>, <code>Result</code> (<code>Won</code>/<code>Lost</code>), <code>PlayedAt</code>.</li>
            </ul>
          `
        },
        {
          heading: "2. Khởi tạo lúc mở ứng dụng (App.xaml & App.xaml.cs)",
          html: `
            <ul>
              <li><code>App.xaml</code>: Nạp mặc định <code>ClassicTheme.xaml</code> vào <code>MergedDictionaries</code>, đăng ký <code>BooleanToVisibilityConverter</code> và 4 <code>DataTemplate</code> cho ViewModel-first Navigation.</li>
              <li><code>App.xaml.cs</code>: Trong <code>OnStartup</code>, đọc <code>settings.json</code> qua <code>SettingsService</code>, gọi <code>ThemeService.ApplyTheme()</code> để áp đúng theme đã lưu, rồi phát nhạc sảnh <code>PlayLobbyBgm()</code>. Trong <code>OnExit</code>, gọi <code>StopBgm()</code> và <code>Dispose()</code> để giải phóng <code>MediaPlayer</code>.</li>
            </ul>
          `
        }
      ],
      defenseTip: "Khi giảng viên hỏi 'Tại sao không có bảng mật khẩu?', trả lời: Theo thiết kế game offline/local đơn giản, <code>Username</code> là <code>UNIQUE</code> và hàm <code>GetOrCreateUserAsync</code> tự động đăng nhập nếu tên đã tồn tại hoặc <code>INSERT</code> mới nếu chưa có."
    }
  },

  flows: {
    "flow-screen": {
      title: "Luồng điều hướng màn hình (Screen Navigation Flow)",
      lead: "Click vào từng nút trong sơ đồ để xem ViewModel, View và hành động tương ứng.",
      nodes: [
        {
          id: "n-login",
          label: "LoginView (LoginViewModel)",
          desc: "Màn hình khởi đầu. Người chơi nhập Username (tối đa 50 ký tự). Nhấn Play hoặc Enter sẽ gọi <code>LoginCommand</code> → <code>DatabaseService.GetOrCreateUserAsync()</code>.",
          target: "ViewModels/LoginViewModel.cs"
        },
        {
          id: "n-main",
          label: "MainWindow (MainViewModel)",
          desc: "Khi đăng nhập thành công, <code>OnLoginSucceeded(user)</code> gán <code>CurrentUser</code>, làm hiện thanh điều hướng trên cùng (<code>IsLoggedIn == true</code>) và chuyển vào màn hình chơi game.",
          target: "ViewModels/MainViewModel.cs"
        },
        {
          id: "n-game",
          label: "GameView (GameViewModel)",
          desc: "Màn hình chơi chính. Quản lý bàn cờ <code>Board</code>, bộ đếm mìn, đồng hồ <code>DispatcherTimer</code>, nút Smiley reset và tự động lưu kết quả vào SQL khi thắng/thua.",
          target: "ViewModels/GameViewModel.cs"
        },
        {
          id: "n-history",
          label: "HistoryView (HistoryViewModel)",
          desc: "Hiển thị lịch sử đấu cá nhân (Tab 1) và Top 10 Leaderboard lọc theo độ khó (Tab 2). Khi chuyển sang đây, <code>MainViewModel</code> đổi nhạc về <code>bgm_1.mp3</code>.",
          target: "ViewModels/HistoryViewModel.cs"
        },
        {
          id: "n-settings",
          label: "SettingsView (SettingsViewModel)",
          desc: "Cấu hình độ khó mặc định, Classic/Modern/Dark theme, bật/tắt dấu <code>?</code>, bật/tắt & âm lượng SFX/Music. Nhấn Save sẽ ghi xuống <code>settings.json</code> và cập nhật ngay lập tức.",
          target: "ViewModels/SettingsViewModel.cs"
        },
        {
          id: "n-logout",
          label: "Logout → LoginView",
          desc: "<code>LogoutCommand</code> đặt <code>CurrentUser = null</code>, ẩn thanh điều hướng và quay lại <code>LoginViewModel</code>.",
          target: "ViewModels/MainViewModel.cs"
        }
      ]
    },
    "flow-game": {
      title: "Vòng lặp 1 ván chơi (Game Loop Flow)",
      lead: "Theo dõi trạng thái GameResultState từ lúc bàn cờ trống đến khi lưu lịch sử vào SQL Server.",
      nodes: [
        {
          id: "g-ready",
          label: "Ready (Chưa click)",
          desc: "<code>Board.Reset()</code> tạo lưới ô trống, <code>_minesPlaced = false</code>, đồng hồ = 0, Smiley = 🙂.",
          target: "Models/Board.cs"
        },
        {
          id: "g-first",
          label: "Safe First Click (Rải mìn)",
          desc: "Click trái đầu tiên: <code>RevealCell()</code> gọi <code>PlaceMines(cell.Row, cell.Col)</code> bằng thuật toán Fisher-Yates, đảm bảo ô đầu tiên không có mìn, chuyển <code>State = Playing</code> và chạy <code>DispatcherTimer</code>.",
          target: "Models/Board.cs"
        },
        {
          id: "g-play",
          label: "Playing (BFS / Flag / Chord)",
          desc: "Click ô trống (0 mìn) chạy BFS <code>FloodFillReveal()</code>. Chuột phải đổi trạng thái <code>Unrevealed → Flag → ? → Unrevealed</code>. Chuột giữa gọi <code>ChordCell()</code>.",
          target: "Models/Board.cs"
        },
        {
          id: "g-end",
          label: "Won 😎 / Lost 😵",
          desc: "Trúng mìn: <code>TriggerLoss()</code> tô đỏ ô nổ, mở toàn bộ mìn và đánh dấu cờ sai (<code>IsWrongFlag</code>). Mở hết ô an toàn: <code>CheckWin()</code> tự cắm cờ toàn bộ mìn còn lại.",
          target: "ViewModels/GameViewModel.cs"
        },
        {
          id: "g-save",
          label: "Save to SQL Server",
          desc: "<code>SaveResultAsync()</code> gọi <code>DatabaseService.SaveGameHistoryAsync()</code> lưu <code>Won</code>/<code>Lost</code> và thời gian chơi xuống bảng <code>GameHistories</code>.",
          target: "Services/DatabaseService.cs"
        }
      ]
    },
    "flow-audio": {
      title: "Luồng trạng thái âm thanh (Audio State Flow)",
      lead: "Cách AudioService điều phối nhạc nền bgm_1.mp3, bgm_2.mp3 và hiệu ứng SFX.",
      nodes: [
        {
          id: "a-start",
          label: "App Startup (bgm_1.mp3)",
          desc: "<code>App.OnStartup</code> và <code>NewGame()</code> phát nhạc nền sảnh <code>bgm_1.mp3</code> lặp vô hạn qua sự kiện <code>MediaEnded</code>.",
          target: "Services/AudioService.cs"
        },
        {
          id: "a-play",
          label: "First Click (bgm_2.mp3)",
          desc: "Khi trạng thái chuyển từ <code>Ready → Playing</code> trong <code>HandleStateTransitionAsync()</code>, game chuyển sang nhạc nền kịch tính <code>bgm_2.mp3</code>.",
          target: "ViewModels/GameViewModel.cs"
        },
        {
          id: "a-win",
          label: "Win (win.wav → bgm_1.mp3)",
          desc: "Thắng ván: phát SFX <code>win.wav</code> và chuyển nhạc nền về lại <code>bgm_1.mp3</code>.",
          target: "ViewModels/GameViewModel.cs"
        },
        {
          id: "a-loss",
          label: "Loss (stop bgm_2 → explosion.wav → delay → bgm_1.mp3)",
          desc: "Thua ván: gọi <code>HandleLossAudioAsync()</code> dừng <code>bgm_2.mp3</code>, đợi <code>explosion.wav</code> phát xong (dùng <code>TaskCompletionSource</code> + timeout 5s), chờ thêm <code>1500ms</code> rồi phát lại <code>bgm_1.mp3</code>. Nếu người chơi bấm New Game giữa chừng, <code>CancellationTokenSource</code> sẽ hủy chuỗi chờ cũ.",
          target: "Services/AudioService.cs"
        }
      ]
    }
  },

  files: {
    "Models/Cell.cs": {
      badge: "Model",
      summary: "Đại diện cho 1 ô trên bàn cờ Minesweeper, kế thừa <code>ObservableObject</code> để giao diện tự động cập nhật khi trạng thái ô thay đổi.",
      layer: "Model",
      calls: [],
      calledBy: ["Models/Board.cs", "ViewModels/GameViewModel.cs", "Views/GameView.xaml"],
      members: [
        { name: "Row, Col", params: "int", returns: "int", desc: "Tọa độ hàng và cột của ô trong lưới." },
        { name: "IsMine", params: "bool", returns: "bool", desc: "Cho biết ô có chứa mìn hay không." },
        { name: "IsRevealed", params: "bool", returns: "bool", desc: "Ô đã được mở hay chưa." },
        { name: "IsFlagged, IsQuestion", params: "bool", returns: "bool", desc: "Trạng thái cắm cờ hoặc dấu hỏi (?)." },
        { name: "AdjacentMines", params: "int", returns: "int", desc: "Số lượng mìn xung quanh (0–8)." },
        { name: "IsExploded, IsWrongFlag", params: "bool", returns: "bool", desc: "Đánh dấu ô mìn bị click nổ (nền đỏ) hoặc cờ cắm sai khi thua." }
      ],
      blocks: [
        {
          title: "ObservableProperty trên Cell",
          code: `public partial class Cell : ObservableObject
{
    [ObservableProperty] private int _row;
    [ObservableProperty] private int _col;
    [ObservableProperty] private bool _isMine;
    [ObservableProperty] private bool _isRevealed;
    [ObservableProperty] private bool _isFlagged;
    [ObservableProperty] private bool _isQuestion;
    [ObservableProperty] private int _adjacentMines;
    [ObservableProperty] private bool _isExploded;
    [ObservableProperty] private bool _isWrongFlag;
}`,
          what: "Khai báo các trường private có gắn <code>[ObservableProperty]</code> để Source Generator tự tạo Property public tương ứng (như <code>IsRevealed</code>) kèm thông báo <code>PropertyChanged</code>.",
          why: "<code>GameView.xaml</code> bind trực tiếp vào từng <code>Cell</code> trong <code>ItemsControl</code>. Khi <code>Board</code> sửa <code>cell.IsRevealed = true</code>, UI tự đổi màu/số ngay mà không cần vẽ lại cả bàn cờ.",
          impact: "Nếu thiếu <code>ObservableObject</code> hoặc <code>[ObservableProperty]</code>, click vào ô sẽ không thấy giao diện thay đổi dù dữ liệu bên trong đã đổi."
        }
      ]
    },

    "Models/Board.cs": {
      badge: "Model",
      summary: "Trái tim logic của game: tạo bàn cờ theo độ khó, rải mìn an toàn sau click đầu, loang ô trống bằng BFS, cắm cờ và Chording.",
      layer: "Model",
      calls: ["Models/Cell.cs"],
      calledBy: ["ViewModels/GameViewModel.cs"],
      members: [
        { name: "Reset(difficulty)", params: "DifficultyLevel", returns: "void", desc: "Khởi tạo lưới <code>_grid</code> và nạp lại <code>Cells</code> theo kích thước 9×9, 16×16 hoặc 16×30." },
        { name: "RevealCell(cell)", params: "Cell", returns: "GameResultState", desc: "Xử lý click trái: kích hoạt Safe First Click, kiểm tra trúng mìn hoặc gọi BFS Flood Fill." },
        { name: "ToggleMark(cell, enableQuestionMark)", params: "Cell, bool", returns: "void", desc: "Xoay vòng trạng thái chuột phải: Chưa mở → Cờ → (?) → Chưa mở." },
        { name: "ChordCell(cell)", params: "Cell", returns: "GameResultState", desc: "Mở nhanh các ô lân cận chưa cắm cờ nếu số cờ xung quanh bằng <code>AdjacentMines</code>." },
        { name: "PlaceMines(safeRow, safeCol)", params: "int, int", returns: "void", desc: "Rải mìn ngẫu nhiên bằng Fisher-Yates shuffle, loại trừ ô đầu tiên và tính <code>AdjacentMines</code>." },
        { name: "FloodFillReveal(start)", params: "Cell", returns: "void", desc: "Loang mở các ô có <code>AdjacentMines == 0</code> bằng hàng đợi <code>Queue&lt;Cell&gt;</code> (BFS)." }
      ],
      blocks: [
        {
          title: "Safe First Click trong RevealCell()",
          code: `if (!_minesPlaced)
{
    PlaceMines(cell.Row, cell.Col);
    _minesPlaced = true;
    State = GameResultState.Playing;
}`,
          what: "Chỉ gọi <code>PlaceMines()</code> đúng 1 lần ở click đầu tiên, truyền tọa độ ô vừa click để loại khỏi danh sách đặt mìn.",
          why: "Đảm bảo người chơi không bao giờ thua ngay ở lượt đầu tiên.",
          impact: "Nếu rải mìn ngay trong <code>Reset()</code>, người chơi có thể click trúng mìn ngay phát đầu."
        },
        {
          title: "Rải mìn ngẫu nhiên bằng Fisher-Yates (PlaceMines)",
          code: `for (var i = 0; i < TotalMines; i++)
{
    var j = Random.Shared.Next(i, candidates.Count);
    (candidates[i], candidates[j]) = (candidates[j], candidates[i]);
    candidates[i].IsMine = true;
}`,
          what: "Đưa toàn bộ ô (trừ ô đầu tiên) vào <code>candidates</code>, sau đó hoán đổi ngẫu nhiên <code>TotalMines</code> phần tử đầu.",
          why: "Phân bố mìn đồng đều (uniform), chạy đúng <code>O(TotalMines)</code> lần, không bị lặp vô hạn hay trùng vị trí như kiểu <code>while</code> random tọa độ.",
          impact: "Nếu dùng random tọa độ rồi kiểm tra trùng, khi mật độ mìn cao (Expert 99 mìn) sẽ chậm và kém đều."
        },
        {
          title: "BFS Flood Fill bằng Queue<Cell>",
          code: `var queue = new Queue<Cell>();
queue.Enqueue(start);
while (queue.Count > 0)
{
    var current = queue.Dequeue();
    if (current.IsRevealed || current.IsFlagged || current.IsMine) continue;
    current.IsQuestion = false;
    current.IsRevealed = true;
    _revealedSafeCount++;
    if (current.AdjacentMines != 0) continue;
    foreach (var neighbor in GetNeighbors(current.Row, current.Col))
        if (!neighbor.IsRevealed && !neighbor.IsFlagged && !neighbor.IsMine)
            queue.Enqueue(neighbor);
}`,
          what: "Dùng <code>Queue&lt;Cell&gt;</code> mở dần các ô liền kề; chỉ tiếp tục đưa hàng xóm vào queue khi <code>current.AdjacentMines == 0</code>.",
          why: "Dùng BFS thay cho đệ quy để tránh tràn Call Stack (<code>StackOverflowException</code>) trên bàn cờ lớn như Expert (16×30 = 480 ô).",
          impact: "Nếu bỏ dòng kiểm tra <code>current.IsRevealed</code> ở đầu vòng lặp, cùng 1 ô có thể bị đưa vào queue nhiều lần gây sai <code>_revealedSafeCount</code>."
        }
      ]
    },

    "Models/User.cs": {
      badge: "Model",
      summary: "Lớp POCO lưu thông tin người chơi lấy từ bảng <code>dbo.Users</code>.",
      layer: "Model",
      calls: [],
      calledBy: ["Services/DatabaseService.cs", "ViewModels/MainViewModel.cs", "ViewModels/LoginViewModel.cs", "ViewModels/GameViewModel.cs", "ViewModels/HistoryViewModel.cs"],
      members: [
        { name: "UserId", params: "int", returns: "int", desc: "Khóa chính tự tăng trong SQL Server." },
        { name: "Username", params: "string", returns: "string", desc: "Tên người chơi (duy nhất)." },
        { name: "CreatedAt", params: "DateTime", returns: "DateTime", desc: "Thời điểm tạo tài khoản." }
      ],
      blocks: []
    },

    "Models/GameHistory.cs": {
      badge: "Model",
      summary: "Đại diện cho 1 bản ghi kết quả ván đấu lưu trong bảng <code>dbo.GameHistories</code>.",
      layer: "Model",
      calls: [],
      calledBy: ["Services/DatabaseService.cs", "ViewModels/GameViewModel.cs", "ViewModels/HistoryViewModel.cs"],
      members: [
        { name: "HistoryId, UserId, Username", params: "int / string", returns: "-", desc: "ID bản ghi, ID người chơi và tên người chơi (JOIN từ <code>Users</code>)." },
        { name: "Difficulty, Rows, Cols, Mines", params: "string / int", returns: "-", desc: "Thông số độ khó và kích thước bàn cờ." },
        { name: "ElapsedSeconds, Result, PlayedAt", params: "int / string / DateTime", returns: "-", desc: "Thời gian hoàn thành (giây), kết quả (<code>Won</code>/<code>Lost</code>) và ngày giờ chơi." }
      ],
      blocks: []
    },

    "Models/GameSettings.cs": {
      badge: "Model",
      summary: "Lưu toàn bộ tùy chọn của người dùng để serialize ra file <code>settings.json</code>.",
      layer: "Model",
      calls: [],
      calledBy: ["Services/SettingsService.cs", "ViewModels/SettingsViewModel.cs", "App.xaml.cs"],
      members: [
        { name: "Difficulty", params: "string", returns: "string", desc: "Độ khó mặc định (mặc định <code>\"Beginner\"</code>)." },
        { name: "ThemeMode, IsDarkMode", params: "string, bool", returns: "-", desc: "Chế độ giao diện (<code>Classic</code>/<code>Modern</code>) và bật/tắt Dark Mode." },
        { name: "EnableQuestionMark", params: "bool", returns: "bool", desc: "Cho phép gắn dấu <code>?</code> khi chuột phải." },
        { name: "EnableSound, EnableMusic, SfxVolume, MusicVolume", params: "bool / double", returns: "-", desc: "Cấu hình bật/tắt và mức âm lượng (0.0–1.0) cho SFX và nhạc nền." }
      ],
      blocks: []
    },

    "Services/DatabaseService.cs": {
      badge: "Service",
      summary: "Dịch vụ truy cập SQL Server bằng <strong>pure ADO.NET</strong> (<code>Microsoft.Data.SqlClient</code>) với 100% <strong>Parameterized Queries</strong>.",
      layer: "Service",
      calls: ["Models/User.cs", "Models/GameHistory.cs"],
      calledBy: ["ViewModels/MainViewModel.cs", "ViewModels/LoginViewModel.cs", "ViewModels/GameViewModel.cs", "ViewModels/HistoryViewModel.cs"],
      members: [
        { name: "LoadConnectionString()", params: "-", returns: "string", desc: "Đọc <code>ConnectionStrings:DefaultConnection</code> từ <code>appsettings.json</code>." },
        { name: "GetOrCreateUserAsync(username)", params: "string", returns: "Task&lt;User&gt;", desc: "Tìm user theo <code>Username</code>; nếu chưa có thì <code>INSERT ... OUTPUT INSERTED.*</code>." },
        { name: "SaveGameHistoryAsync(history)", params: "GameHistory", returns: "Task", desc: "Lưu kết quả 1 ván đấu vào <code>dbo.GameHistories</code>." },
        { name: "GetHistoryByUserAsync(userId)", params: "int", returns: "Task&lt;List&lt;GameHistory&gt;&gt;", desc: "Lấy lịch sử đấu của user hiện tại, sắp xếp mới nhất trước." },
        { name: "GetLeaderboardAsync(difficulty, top)", params: "string, int", returns: "Task&lt;List&lt;GameHistory&gt;&gt;", desc: "Lấy Top 10 ván thắng (<code>Result = N'Won'</code>) nhanh nhất theo độ khó." }
      ],
      blocks: [
        {
          title: "Tìm hoặc tự động tạo User với OUTPUT INSERTED",
          code: `const string insertSql = """
    INSERT INTO dbo.Users (Username)
    OUTPUT INSERTED.UserId, INSERTED.Username, INSERTED.CreatedAt
    VALUES (@Username);
    """;
await using var insertCmd = new SqlCommand(insertSql, connection);
insertCmd.Parameters.AddWithValue("@Username", trimmed);`,
          what: "Chèn user mới và dùng <code>OUTPUT INSERTED.*</code> để lấy ngay <code>UserId</code> vừa sinh và <code>CreatedAt</code> trong 1 lần gọi SQL.",
          why: "Dùng tham số <code>@Username</code> chống <strong>SQL Injection</strong> và tránh phải chạy thêm 1 câu <code>SELECT</code> thứ hai sau khi <code>INSERT</code>.",
          impact: "Nếu nối chuỗi SQL trực tiếp (<code>'... ' + username</code>), kẻ xấu có thể nhập <code>' OR 1=1 --</code> để phá query."
        }
      ]
    },

    "Services/NavigationService.cs": {
      badge: "Service",
      summary: "Điều phối chuyển màn hình theo mô hình ViewModel-first thông qua callback <code>Action&lt;ObservableObject&gt;</code>.",
      layer: "Service",
      calls: [],
      calledBy: ["ViewModels/MainViewModel.cs"],
      members: [
        { name: "NavigateTo(viewModel)", params: "ObservableObject", returns: "void", desc: "Kiểm tra null và gọi <code>_setCurrentViewModel(viewModel)</code> để cập nhật <code>MainViewModel.CurrentViewModel</code>." }
      ],
      blocks: []
    },

    "Services/SettingsService.cs": {
      badge: "Service",
      summary: "Đọc và lưu <code>GameSettings</code> dưới dạng JSON tại <code>AppContext.BaseDirectory/settings.json</code>.",
      layer: "Service",
      calls: ["Models/GameSettings.cs"],
      calledBy: ["App.xaml.cs", "ViewModels/MainViewModel.cs", "ViewModels/GameViewModel.cs", "ViewModels/SettingsViewModel.cs", "Services/AudioService.cs"],
      members: [
        { name: "Load()", params: "-", returns: "GameSettings", desc: "Đọc file <code>settings.json</code>; nếu chưa có hoặc lỗi JSON thì trả về cấu hình mặc định." },
        { name: "Save(settings)", params: "GameSettings", returns: "void", desc: "Serialize <code>GameSettings</code> có format đẹp (<code>WriteIndented = true</code>) xuống đĩa." }
      ],
      blocks: []
    },

    "Services/ThemeService.cs": {
      badge: "Service",
      summary: "Hoán đổi động <code>ResourceDictionary</code> theme (<code>ClassicTheme</code>, <code>ModernTheme</code>, <code>ModernDarkTheme</code>) lúc runtime.",
      layer: "Service",
      calls: ["Resources/Themes/ClassicTheme.xaml", "Resources/Themes/ModernTheme.xaml", "Resources/Themes/ModernDarkTheme.xaml"],
      calledBy: ["App.xaml.cs", "ViewModels/SettingsViewModel.cs"],
      members: [
        { name: "ApplyTheme(themeMode, isDarkMode)", params: "string?, bool", returns: "void", desc: "Xóa các dictionary cũ có chứa <code>Resources/Themes/</code> khỏi <code>Application.Current.Resources.MergedDictionaries</code> rồi thêm theme mới." }
      ],
      blocks: [
        {
          title: "Hoán đổi ResourceDictionary an toàn",
          code: `for (var i = dictionaries.Count - 1; i >= 0; i--)
{
    var source = dictionaries[i].Source?.OriginalString;
    if (source is not null && source.Contains("Resources/Themes/", StringComparison.OrdinalIgnoreCase))
        dictionaries.RemoveAt(i);
}
dictionaries.Add(new ResourceDictionary { Source = targetUri });`,
          what: "Duyệt ngược <code>MergedDictionaries</code> để gỡ các theme cũ trước khi nạp theme mới.",
          why: "Duyệt ngược tránh lỗi lệch index khi gọi <code>RemoveAt(i)</code>, và không xóa nhầm tài nguyên khác ngoài thư mục <code>Resources/Themes/</code>. Nhờ các View dùng <code>{DynamicResource}</code> nên giao diện đổi màu tức thì.",
          impact: "Nếu các View dùng <code>{StaticResource}</code>, việc đổi theme lúc runtime sẽ không có tác dụng cho tới khi mở lại app."
        }
      ]
    },

    "Services/AudioService.cs": {
      badge: "Service",
      summary: "Quản lý phát SFX (<code>click.wav</code>, <code>flag.wav</code>, <code>win.wav</code>, <code>explosion.wav</code>) và nhạc nền lặp (<code>bgm_1.mp3</code> ↔ <code>bgm_2.mp3</code>).",
      layer: "Service",
      calls: ["Services/SettingsService.cs"],
      calledBy: ["App.xaml.cs", "ViewModels/MainViewModel.cs", "ViewModels/GameViewModel.cs", "ViewModels/SettingsViewModel.cs"],
      members: [
        { name: "PlayLobbyBgm(), PlayGameBgm(), StopBgm()", params: "-", returns: "void", desc: "Phát nhạc sảnh <code>bgm_1.mp3</code>, nhạc chơi <code>bgm_2.mp3</code> hoặc dừng nhạc." },
        { name: "PlayReveal(), PlayFlag(), PlayWin(), PlayLoss()", params: "-", returns: "void", desc: "Phát các hiệu ứng âm thanh ngắn; tự dọn <code>MediaPlayer</code> khi phát xong." },
        { name: "HandleLossAudioAsync()", params: "-", returns: "Task", desc: "Dừng <code>bgm_2</code> → đợi <code>explosion.wav</code> → chờ <code>1500ms</code> → phát lại <code>bgm_1</code>." },
        { name: "UpdateBgmState()", params: "-", returns: "void", desc: "Áp dụng ngay bật/tắt nhạc và âm lượng mới khi người dùng bấm Save ở Settings." }
      ],
      blocks: [
        {
          title: "HandleLossAudioAsync() & CancellationTokenSource",
          code: `StopBgm();
var cts = new CancellationTokenSource();
_bgmTransitionCts = cts;
var token = cts.Token;
try
{
    await PlayExplosionAndWaitAsync(token);
    await Task.Delay(ExplosionDelayAfterLossMs, token);
    if (!token.IsCancellationRequested) PlayLobbyBgm();
}
catch (OperationCanceledException) { }`,
          what: "Dừng nhạc nền, chờ âm thanh nổ xong rồi chờ thêm 1.5 giây trước khi bật lại nhạc sảnh.",
          why: "Dùng <code>CancellationTokenSource</code> để nếu người chơi bấm New Game ngay sau khi thua, luồng chờ cũ bị hủy ngay lập tức, không bị bật nhầm nhạc sảnh đè lên ván mới.",
          impact: "Nếu không có <code>CancellationTokenSource</code>, bấm New Game nhanh sẽ khiến 1.5s sau nhạc đột ngột bị đổi về <code>bgm_1.mp3</code>."
        },
        {
          title: "TaskCompletionSource trong PlayExplosionAndWaitAsync()",
          code: `var tcs = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
...
using var reg = token.Register(() => tcs.TrySetCanceled(token));
var completed = await Task.WhenAny(tcs.Task, Task.Delay(TimeSpan.FromSeconds(5), token));`,
          what: "Gói sự kiện <code>MediaEnded</code> / <code>MediaFailed</code> của <code>MediaPlayer</code> thành <code>Task</code> và giới hạn chờ tối đa 5 giây.",
          why: "<code>MediaPlayer</code> không có hàm <code>PlayAsync()</code> sẵn. <code>Task.WhenAny(..., Task.Delay(5s))</code> đảm bảo app không bao giờ treo mãi nếu file âm thanh lỗi.",
          impact: "Nếu bỏ timeout 5s và file wav bị lỗi không bắn <code>MediaEnded</code>, nhạc nền sẽ im lặng vĩnh viễn."
        }
      ]
    },

    "Services/MouseFeedbackBehavior.cs": {
      badge: "Service",
      summary: "Attached Behavior cho phép ô bàn cờ báo về ViewModel khi nhấn/nhả chuột trái để đổi biểu cảm Smiley (🙂 ↔ 😮) mà không viết code-behind.",
      layer: "Service",
      calls: [],
      calledBy: ["Views/GameView.xaml"],
      members: [
        { name: "PressCommandProperty, ReleaseCommandProperty", params: "DependencyProperty", returns: "ICommand?", desc: "Gắn <code>PreviewMouseLeftButtonDown</code>, <code>PreviewMouseLeftButtonUp</code> và <code>MouseLeave</code> vào Command của ViewModel." }
      ],
      blocks: []
    },

    "ViewModels/MainViewModel.cs": {
      badge: "ViewModel",
      summary: "ViewModel gốc của <code>MainWindow</code>, giữ <code>CurrentViewModel</code>, <code>CurrentUser</code> và các lệnh điều hướng trên thanh menu.",
      layer: "ViewModel",
      calls: ["Services/DatabaseService.cs", "Services/SettingsService.cs", "Services/AudioService.cs", "Services/NavigationService.cs", "ViewModels/LoginViewModel.cs", "ViewModels/GameViewModel.cs", "ViewModels/HistoryViewModel.cs", "ViewModels/SettingsViewModel.cs"],
      calledBy: ["MainWindow.xaml"],
      members: [
        { name: "CurrentViewModel, CurrentUser, IsLoggedIn", params: "Properties", returns: "-", desc: "Điều khiển màn hình đang hiển thị và ẩn/hiện thanh điều hướng." },
        { name: "NavigateToGameCommand, NavigateToHistoryCommand, NavigateToSettingsCommand, LogoutCommand", params: "[RelayCommand]", returns: "IRelayCommand", desc: "Chuyển đổi qua lại giữa các màn hình." }
      ],
      blocks: []
    },

    "ViewModels/LoginViewModel.cs": {
      badge: "ViewModel",
      summary: "Kiểm tra hợp lệ <code>Username</code> và gọi <code>DatabaseService.GetOrCreateUserAsync()</code> bất đồng bộ.",
      layer: "ViewModel",
      calls: ["Services/DatabaseService.cs", "Models/User.cs"],
      calledBy: ["ViewModels/MainViewModel.cs", "Views/LoginView.xaml"],
      members: [
        { name: "Username, ErrorMessage, IsBusy", params: "[ObservableProperty]", returns: "-", desc: "Trạng thái ô nhập tên, thông báo lỗi và khóa nút Play khi đang kết nối SQL." },
        { name: "LoginAsync()", params: "[RelayCommand(CanExecute = nameof(CanLogin))]", returns: "Task", desc: "Validate rỗng / > 50 ký tự, gọi SQL và bắt riêng <code>SqlException</code> để báo lỗi thân thiện." }
      ],
      blocks: []
    },

    "ViewModels/GameViewModel.cs": {
      badge: "ViewModel",
      summary: "Điều khiển toàn bộ màn hình chơi game: kết nối <code>Board</code> với <code>GameView.xaml</code>, đếm giờ <code>DispatcherTimer</code>, đổi Smiley và lưu kết quả xuống SQL.",
      layer: "ViewModel",
      calls: ["Models/Board.cs", "Services/DatabaseService.cs", "Services/SettingsService.cs", "Services/AudioService.cs"],
      calledBy: ["ViewModels/MainViewModel.cs", "Views/GameView.xaml"],
      members: [
        { name: "NewGameCommand, SetDifficultyCommand", params: "[RelayCommand]", returns: "void", desc: "Reset bàn cờ, dừng timer, đổi độ khó và lưu lại vào <code>settings.json</code>." },
        { name: "CellLeftClickCommand, CellRightClickCommand, CellChordCommand", params: "[RelayCommand]", returns: "Task / void", desc: "Chuyển thao tác chuột từ UI xuống <code>Board.RevealCell</code>, <code>ToggleMark</code>, <code>ChordCell</code>." },
        { name: "HandleStateTransitionAsync(prev, next)", params: "GameResultState", returns: "Task", desc: "Bật/tắt timer, đổi Smiley (🙂/😎/😵), đổi nhạc <code>bgm_1</code>/<code>bgm_2</code> và gọi <code>SaveResultAsync()</code>." }
      ],
      blocks: [
        {
          title: "Xử lý chuyển trạng thái ván đấu (HandleStateTransitionAsync)",
          code: `if (previousState == GameResultState.Ready && newState == GameResultState.Playing)
{
    _timer.Start();
    Smiley = SmileyState.Smile;
    _audioService.PlayGameBgm();
}
else if (newState == GameResultState.Won)
{
    _timer.Stop();
    Smiley = SmileyState.Cool;
    StatusMessage = "You won!";
    _audioService.PlayWin();
    _audioService.PlayLobbyBgm();
    await SaveResultAsync("Won");
}
else if (newState == GameResultState.Lost)
{
    _timer.Stop();
    Smiley = SmileyState.Dead;
    StatusMessage = "Game over!";
    _ = _audioService.HandleLossAudioAsync();
    await SaveResultAsync("Lost");
}`,
          what: "Phản ứng theo sự chuyển đổi của <code>Board.State</code> để đồng bộ đồng hồ, biểu cảm Smiley, âm thanh và lưu database.",
          why: "Tập trung toàn bộ side-effect (Timer, Audio, SQL) tại 1 hàm duy nhất trong ViewModel, giữ cho <code>Board.cs</code> thuần logic game.",
          impact: "Nếu gọi lưu SQL trong cả <code>CellLeftClick</code> và <code>CellChord</code> riêng lẻ sẽ dễ bị trùng code hoặc quên lưu khi thắng bằng Chording."
        }
      ]
    },

    "ViewModels/HistoryViewModel.cs": {
      badge: "ViewModel",
      summary: "Tải song song lịch sử cá nhân và Top 10 Leaderboard theo độ khó bằng <code>Task.WhenAll</code>.",
      layer: "ViewModel",
      calls: ["Services/DatabaseService.cs", "Models/GameHistory.cs", "Models/User.cs"],
      calledBy: ["ViewModels/MainViewModel.cs", "Views/HistoryView.xaml"],
      members: [
        { name: "PersonalHistory, Leaderboard", params: "ObservableCollection", returns: "-", desc: "Dữ liệu bind trực tiếp lên 2 <code>DataGrid</code> trong <code>HistoryView.xaml</code>." },
        { name: "RefreshAsync()", params: "[RelayCommand]", returns: "Task", desc: "Chạy song song 2 query SQL + <code>Task.Delay(750)</code> rồi tự ẩn thông báo thành công sau 3 giây qua <code>_statusCts</code>." }
      ],
      blocks: []
    },

    "ViewModels/SettingsViewModel.cs": {
      badge: "ViewModel",
      summary: "Cho phép chỉnh độ khó mặc định, Classic/Modern/Dark theme, dấu <code>?</code> và âm lượng SFX/Music.",
      layer: "ViewModel",
      calls: ["Services/SettingsService.cs", "Services/ThemeService.cs", "Services/AudioService.cs", "Models/GameSettings.cs"],
      calledBy: ["ViewModels/MainViewModel.cs", "Views/SettingsView.xaml"],
      members: [
        { name: "IsModernTheme", params: "bool", returns: "bool", desc: "Chỉ cho phép bật checkbox Dark Mode khi <code>ThemeMode == \"Modern\"</code>." },
        { name: "SaveCommand", params: "[RelayCommand]", returns: "void", desc: "Lưu <code>settings.json</code>, gọi <code>ThemeService.ApplyTheme()</code> và <code>_audioService.UpdateBgmState()</code>." }
      ],
      blocks: []
    },

    "MainWindow.xaml": {
      badge: "View",
      summary: "Cửa sổ chính chứa thanh điều hướng trên cùng (hiện khi <code>IsLoggedIn == true</code>) và <code>&lt;ContentControl Content=\"{Binding CurrentViewModel}\" /&gt;</code>.",
      layer: "View",
      calls: ["ViewModels/MainViewModel.cs"],
      calledBy: ["App.xaml"],
      members: [
        { name: "Top Navigation Bar", params: "DockPanel", returns: "-", desc: "Hiển thị tên user, các nút Game, History, Settings, Logout với icon Vector <code>&lt;Path&gt;</code>." },
        { name: "ContentControl", params: "ContentControl", returns: "-", desc: "Tự động render View tương ứng với <code>CurrentViewModel</code> nhờ <code>DataTemplate</code> trong <code>App.xaml</code>." }
      ],
      blocks: []
    },

    "Views/LoginView.xaml": {
      badge: "View",
      summary: "Form đăng nhập đơn giản chỉ cần nhập <code>Username</code>, hỗ trợ nhấn phím <code>Enter</code> qua <code>KeyBinding</code>.",
      layer: "View",
      calls: ["ViewModels/LoginViewModel.cs"],
      calledBy: ["App.xaml"],
      members: [
        { name: "TextBox Username", params: "UpdateSourceTrigger=PropertyChanged", returns: "-", desc: "Cập nhật <code>Username</code> ngay khi gõ từng ký tự." },
        { name: "Button Play", params: "IsDefault=True", returns: "-", desc: "Gắn <code>LoginCommand</code>." }
      ],
      blocks: []
    },

    "Views/GameView.xaml": {
      badge: "View",
      summary: "Giao diện bàn cờ gồm bộ chọn độ khó, 2 bảng LED đếm mìn/thời gian, nút Smiley và lưới ô dùng <code>ItemsControl</code> + <code>UniformGrid</code>.",
      layer: "View",
      calls: ["ViewModels/GameViewModel.cs", "Services/MouseFeedbackBehavior.cs", "Models/Cell.cs"],
      calledBy: ["App.xaml"],
      members: [
        { name: "ItemsControl + UniformGrid", params: "Rows, Cols", returns: "-", desc: "Render tự động toàn bộ <code>Cells</code> thành lưới 9×9, 16×16 hoặc 16×30." },
        { name: "MouseBinding (RightClick / MiddleClick)", params: "InputBindings", returns: "-", desc: "Gửi chuột phải và chuột giữa về <code>CellRightClickCommand</code> và <code>CellChordCommand</code>." }
      ],
      blocks: []
    },

    "Views/HistoryView.xaml": {
      badge: "View",
      summary: "Gồm 2 tab: <code>Personal History</code> và <code>Top 10 Leaderboard</code> (có ComboBox lọc độ khó), kèm banner lỗi có <code>DataTrigger</code> tự ẩn khi không có lỗi.",
      layer: "View",
      calls: ["ViewModels/HistoryViewModel.cs"],
      calledBy: ["App.xaml"],
      members: [
        { name: "DataGrid PersonalHistory", params: "MultiBinding Rows x Cols", returns: "-", desc: "Hiển thị lịch sử đấu của người chơi hiện tại." },
        { name: "DataGrid Leaderboard", params: "SelectedDifficulty", returns: "-", desc: "Hiển thị Top 10 nhanh nhất theo độ khó." }
      ],
      blocks: []
    },

    "Views/SettingsView.xaml": {
      badge: "View",
      summary: "Màn hình cấu hình với ComboBox độ khó/theme, Toggle Switch Dark Mode (khóa khi chọn Classic), checkbox <code>?</code> và 2 Slider âm lượng.",
      layer: "View",
      calls: ["ViewModels/SettingsViewModel.cs"],
      calledBy: ["App.xaml"],
      members: [
        { name: "Dark Mode CheckBox", params: "IsEnabled={Binding IsModernTheme}", returns: "-", desc: "Chỉ bật được khi chọn Modern Theme." },
        { name: "SFX & Music Sliders", params: "0.0 - 1.0", returns: "-", desc: "Hiển thị phần trăm âm lượng theo thời gian thực qua <code>SfxVolumePercent</code> / <code>MusicVolumePercent</code>." }
      ],
      blocks: []
    },

    "Resources/Themes/ClassicTheme.xaml": {
      badge: "Theme",
      summary: "Giao diện Windows 95/98 cổ điển: nền <code>#C0C0C0</code>, viền nổi 3D (trắng trên-trái, xám đậm dưới-phải), LED đỏ trên nền đen và bảng màu số 1–8 chuẩn.",
      layer: "Theme",
      calls: [],
      calledBy: ["App.xaml", "Services/ThemeService.cs"],
      members: [
        { name: "CellButtonStyle", params: "ControlTemplate + DataTriggers", returns: "-", desc: "Vẽ ô chưa mở 3D, ô đã mở phẳng, cờ đỏ, dấu <code>?</code>, mìn, cờ sai và màu số 1–8." }
      ],
      blocks: []
    },

    "Resources/Themes/ModernTheme.xaml": {
      badge: "Theme",
      summary: "Giao diện hiện đại tông xanh AI (<code>#EFF6FF</code> / <code>#2563EB</code>), bo góc mềm, hiệu ứng hover và biến <code>CheckBox</code> thành Toggle Switch bằng <code>ControlTemplate.Triggers</code>.",
      layer: "Theme",
      calls: [],
      calledBy: ["Services/ThemeService.cs"],
      members: [
        { name: "CheckBox Toggle Switch", params: "Border Track + Ellipse Thumb", returns: "-", desc: "Khi <code>IsChecked == True</code>, đổi nền <code>Track</code> sang <code>AccentBrush</code> và đẩy <code>Thumb</code> sang phải." }
      ],
      blocks: []
    },

    "Resources/Themes/ModernDarkTheme.xaml": {
      badge: "Theme",
      summary: "Phiên bản Dark Mode của Modern Theme với nền Slate tối (<code>#0B1120</code>, <code>#1E293B</code>) và chữ sáng tương phản cao.",
      layer: "Theme",
      calls: [],
      calledBy: ["Services/ThemeService.cs"],
      members: [
        { name: "Dark Palette Brushes", params: "SolidColorBrush / LinearGradientBrush", returns: "-", desc: "Giữ nguyên bộ key tài nguyên với Classic/Modern để hoán đổi liền mạch." }
      ],
      blocks: []
    }
  },

  qa: [
    {
      q: "1. Tại sao dùng thuật toán BFS (Queue<Cell>) thay vì đệ quy cho Flood Fill?",
      a: "Nếu dùng đệ quy trên bàn cờ lớn (ví dụ Expert 16×30 = 480 ô) khi vùng trống rộng, số tầng gọi hàm lồng nhau có thể gây tràn bộ nhớ ngăn xếp (<code>StackOverflowException</code>). Dùng <strong>BFS</strong> với <code>Queue&lt;Cell&gt;</code> trong <code>Board.FloodFillReveal()</code> duyệt theo vòng lặp <code>while</code> nên bộ nhớ ổn định và an toàn tuyệt đối."
    },
    {
      q: "2. ADO.NET chống SQL Injection bằng cách nào trong dự án?",
      a: "Trong <code>Services/DatabaseService.cs</code>, toàn bộ câu lệnh SQL đều dùng <strong>Parameterized Queries</strong> (như <code>WHERE Username = @Username</code>) và truyền giá trị qua <code>cmd.Parameters.AddWithValue(...)</code>. SQL Server biên dịch câu lệnh và dữ liệu tách biệt nhau, nên ký tự đặc biệt trong input không thể biến thành lệnh SQL."
    },
    {
      q: "3. MVVM Strict khác gì cách viết Code-behind truyền thống?",
      a: "Trong WinForms hoặc WPF truyền thống, lập trình viên hay viết logic xử lý click và câu SQL thẳng trong <code>*.xaml.cs</code>. Với <strong>Strict MVVM</strong>, file <code>*.xaml.cs</code> không chứa logic game hay SQL; mọi thao tác UI đi qua <code>{Binding}</code> và <code>[RelayCommand]</code> tới <code>ViewModel</code>, giúp tách biệt giao diện với nghiệp vụ và dễ bảo trì."
    },
    {
      q: "4. Cơ chế Safe First Click hoạt động ra sao?",
      a: "Khi gọi <code>Board.Reset()</code>, bàn cờ chỉ tạo các ô trống và đặt <code>_minesPlaced = false</code>. Chỉ khi người chơi click trái ô đầu tiên trong <code>RevealCell()</code>, hàm <code>PlaceMines(cell.Row, cell.Col)</code> mới chạy và loại bỏ chính ô đó khỏi danh sách đặt mìn, đảm bảo lượt đầu luôn an toàn."
    },
    {
      q: "5. Toggle Switch trong ModernTheme.xaml được tạo như thế nào?",
      a: "Thay vì tạo control mới, <code>ModernTheme.xaml</code> viết lại <code>ControlTemplate</code> cho <code>CheckBox</code> gồm một <code>Border</code> (<code>x:Name=\"Track\"</code>) bo tròn và một hình tròn <code>Ellipse</code> (<code>x:Name=\"Thumb\"</code>) nằm bên trong. Khi <code>IsChecked == True</code>, <code>ControlTemplate.Triggers</code> đổi màu nền của <code>Track</code> thành <code>AccentBrush</code> và chuyển <code>HorizontalAlignment</code> của <code>Thumb</code> sang <code>Right</code>."
    },
    {
      q: "6. Tại sao phải dùng CancellationTokenSource trong AudioService và HistoryViewModel?",
      a: "Vì các tác vụ bất đồng bộ như chờ 1.5s sau tiếng nổ để bật lại <code>bgm_1.mp3</code> (trong <code>AudioService.HandleLossAudioAsync</code>) hoặc chờ 3s để ẩn dòng thông báo (trong <code>HistoryViewModel</code>, <code>SettingsViewModel</code>) có thể bị người dùng ngắt ngang bằng thao tác mới (bấm New Game / Refresh / Save). <code>CancellationTokenSource</code> giúp hủy tác vụ cũ sạch sẽ để không ghi đè trạng thái mới."
    },
    {
      q: "7. Tại sao các View dùng {DynamicResource} thay vì {StaticResource}?",
      a: "<code>StaticResource</code> chỉ tra cứu màu/style đúng 1 lần lúc khởi tạo XAML. Khi người dùng đổi theme (Classic ↔ Modern ↔ Dark) trong Settings, <code>ThemeService.ApplyTheme()</code> thay thế <code>ResourceDictionary</code> lúc runtime; nhờ dùng <code>{DynamicResource}</code> mà toàn bộ cửa sổ tự động cập nhật màu sắc ngay lập tức."
    }
  ]
};
