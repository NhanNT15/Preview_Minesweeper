# 💣 TN_Minesweeper

Game **Minesweeper (Dò mìn)** viết bằng **C# / .NET 10.0 WPF** theo kiến trúc **Strict MVVM** (`CommunityToolkit.Mvvm`), kết hợp giao diện **Classic (Windows 95/98)** và **Modern (Light / Dark Mode)**, lưu lịch sử đấu và bảng xếp hạng Top 10 bằng **SQL Server (pure ADO.NET)**.

---

## ✨ Tính năng chính

- **3 độ khó chuẩn:**
  - `Beginner`: 9×9 (10 mìn)
  - `Intermediate`: 16×16 (40 mìn)
  - `Expert`: 16×30 (99 mìn)
- **Gameplay đầy đủ:**
  - **Safe First Click:** Lượt click đầu tiên không bao giờ trúng mìn.
  - **BFS Flood Fill:** Mở vùng ô trống bằng `Queue<Cell>`, tránh tràn stack.
  - **Chording:** Nhấn chuột giữa vào ô số đã mở để mở nhanh các ô lân cận khi đã cắm đủ cờ.
  - **Right-Click Cycle:** Xoay vòng `Chưa mở → Cờ → Dấu hỏi (?) → Chưa mở` (có thể bật/tắt dấu `?` trong Settings).
- **3 Theme giao diện:** `Classic`, `Modern` (Light), và `Modern Dark` — chuyển đổi trực tiếp lúc runtime.
- **Âm thanh:** Nhạc nền (`bgm_1.mp3`, `bgm_2.mp3`) và hiệu ứng SFX (`click.wav`, `flag.wav`, `win.wav`, `explosion.wav`) với thanh chỉnh âm lượng riêng.
- **Lịch sử & Bảng xếp hạng:** Đăng nhập nhanh chỉ bằng `Username` (tự động tạo mới nếu chưa có), xem lịch sử cá nhân và **Top 10 Leaderboard** theo từng độ khó.

---

## 🛠️ Yêu cầu hệ thống

- **Hệ điều hành:** Windows 10 / 11
- **SDK:** [.NET 10.0 SDK](https://dotnet.microsoft.com/download) (`net10.0-windows`)
- **Database:** SQL Server (LocalDB, SQL Server Express, hoặc SQL Server bản đầy đủ) + SSMS (tùy chọn để chạy script)

---

## 🚀 Hướng dẫn cài đặt & chạy game

### Bước 1: Clone repository
```bash
git clone https://github.com/<your-username>/TN_Minesweeper.git
cd TN_Minesweeper
```

### Bước 2: Tạo Database trên SQL Server
1. Mở **SQL Server Management Studio (SSMS)** hoặc dùng `sqlcmd`.
2. Mở và chạy toàn bộ file [`DatabaseSetup.sql`](DatabaseSetup.sql) để tạo database `MinesweeperDB` cùng 2 bảng `Users` và `GameHistories`.

### Bước 3: Kiểm tra chuỗi kết nối (`appsettings.json`)
Mở file [`appsettings.json`](appsettings.json):
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=.;Database=MinesweeperDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```
> **Lưu ý:** Nếu bạn dùng SQL Server Express hoặc tên instance khác, hãy sửa `Server=.` thành `Server=.\SQLEXPRESS` hoặc `Server=(localdb)\MSSQLLocalDB`.

### Bước 4: Build và chạy game
```bash
dotnet restore
dotnet run
```
Hoặc mở file `TN_Minesweeper.slnx` bằng **Visual Studio 2022 / 2026** và nhấn **F5**.

---

## 📖 Tài liệu kỹ thuật nội bộ

Dự án có sẵn website tài liệu kỹ thuật offline giải thích chi tiết kiến trúc MVVM, luồng hoạt động, SQL và từng file source code tại [`docs-site/index.html`](docs-site/index.html).
