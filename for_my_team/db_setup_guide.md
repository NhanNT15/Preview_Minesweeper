# Hướng dẫn kết nối Database (SQL Server) — TN_Minesweeper

Sau khi clone source code từ GitHub về máy, bạn cần làm theo 3 bước sau để thiết lập cơ sở dữ liệu **MinesweeperDB** và kết nối với game trước khi nhấn chạy (F5) trong Visual Studio.

---

## Yêu cầu chuẩn bị
- Đã cài đặt **Visual Studio** (có Workload *.NET desktop development* hỗ trợ **.NET 10.0**).
- Đã cài đặt **SQL Server** (bản *Developer*, *Express*, hoặc *LocalDB*) và **SQL Server Management Studio (SSMS)**.

---

## Bước 1: Tạo Database bằng file `DatabaseSetup.sql`
1. Mở **SQL Server Management Studio (SSMS)** và kết nối vào SQL Server trên máy bạn.
   - Ghi lại tên **Server name** ở màn hình đăng nhập SSMS (ví dụ: `.`, `localhost`, `.\SQLEXPRESS`, hoặc `TEN-MAY-TINH\SQLEXPRESS`).
2. Vào menu **File → Open → File...** và chọn file `DatabaseSetup.sql` nằm ở thư mục gốc của project (`TN_Minesweeper/DatabaseSetup.sql`).
3. Nhấn **Execute (F5)** để chạy script.
4. *(Kiểm tra)* Nhấn chuột phải vào mục **Databases** ở cột bên trái chọn **Refresh**. Nếu thấy database **`MinesweeperDB`** với 2 bảng **`dbo.Users`** và **`dbo.GameHistories`** là thành công.

---

## Bước 2: Cập nhật chuỗi kết nối trong `appsettings.json`
1. Mở file `appsettings.json` nằm ở thư mục gốc (`TN_Minesweeper/appsettings.json`).
2. Kiểm tra và sửa giá trị `Server=...` cho khớp với **Server name** bạn đã dùng để đăng nhập SSMS ở Bước 1:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=.;Database=MinesweeperDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}