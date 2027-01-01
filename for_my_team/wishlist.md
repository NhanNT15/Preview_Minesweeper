# TODO — Các tính năng dự kiến bổ sung (TN_Minesweeper)

Tài liệu này ghi lại các tính năng và tinh chỉnh UX/Audio cần bổ sung ở bản cập nhật tiếp theo cho dự án **TN_Minesweeper**.

---

## 1. Hỗ trợ Chording bằng Double-Click (bổ sung bên cạnh chuột giữa)
- **Hiện trạng:** Hiện tại chỉ hỗ trợ Chording bằng **chuột giữa (Middle-Click)**.
- **Mục tiêu:** Cho phép người chơi kích hoạt Chording bằng **cả Double-Click chuột trái lẫn Middle-Click** vào ô số đã mở (khi số cờ cắm xung quanh bằng đúng con số trên ô đó).
- **Vị trí dự kiến chỉnh sửa:**
  - `Views/GameView.xaml` (bắt sự kiện/InputBinding cho `LeftDoubleClick` trên ô đã mở, giữ nguyên MVVM Strict).
  - `ViewModels/GameViewModel.cs` (gọi lại command/logic `ChordCell` hiện có).
- **Lưu ý kiểm thử:**
  - Đảm bảo Double-Click vào ô số chưa đủ cờ không làm phát sinh lỗi hoặc mở nhầm ô.
  - Không làm ảnh hưởng thao tác mở ô bình thường (single-click) ở các ô chưa mở.

---

## 2. Tùy chỉnh độ trễ (delay) chuyển âm thanh khi Thắng (`win.wav` → `bgm_1.mp3`)
- **Hiện trạng:** Khi thắng, game phát `win.wav` và quay về `bgm_1.mp3`.
- **Mục tiêu:** Cho phép cấu hình khoảng thời gian chờ (delay, tính bằng mili-giây) sau khi `win.wav` phát xong rồi mới bật lại `bgm_1.mp3` (tương tự cơ chế `ExplosionDelayAfterLossMs` đã làm khi thua).
- **Vị trí dự kiến chỉnh sửa:**
  - `Services/AudioService.cs`: Thêm hằng số tập trung ở đầu file, ví dụ `WinDelayAfterVictoryMs = 1000` (hoặc đưa vào `GameSettings` nếu muốn chỉnh trực tiếp trong giao diện `Settings`), dùng `CancellationTokenSource` để hủy delay nếu người chơi bấm chơi lại nhanh.
  - `ViewModels/GameViewModel.cs`: Gọi hàm xử lý âm thanh thắng mới khi kết thúc ván thắng.

---

## 3. Tùy chỉnh độ trễ (delay) chuyển nhạc nền khi bắt đầu trận (`bgm_1.mp3` → `bgm_2.mp3`)
- **Hiện trạng:** Ngay khi click ô đầu tiên, nhạc nền chuyển ngay từ `bgm_1.mp3` sang `bgm_2.mp3`.
- **Mục tiêu:** Cho phép cấu hình độ trễ (delay, tính bằng mili-giây) giữa lúc dừng/hạ `bgm_1.mp3` và bắt đầu phát `bgm_2.mp3` khi trận đấu bắt đầu (giúp chuyển cảnh mượt hơn).
- **Vị trí dự kiến chỉnh sửa:**
  - `Services/AudioService.cs`: Thêm hằng số tập trung ở đầu file, ví dụ `GameStartBgmDelayMs = 500`, quản lý bằng `CancellationTokenSource` để tránh lỗi nhạc `bgm_2.mp3` bật đè nếu người chơi thoát ra menu hoặc bấm reset ngay trong lúc đang chờ.
  - `ViewModels/GameViewModel.cs`: Áp dụng transition có delay khi thực hiện click đầu tiên (Safe First Click).

---

## Checklist hoàn thành
- [ ] Double-Click Chording hoạt động mượt cùng Middle-Click (giữ nguyên MVVM Strict).
- [ ] Thêm hằng số / cấu hình delay cho `win.wav` → `bgm_1.mp3`.
- [ ] Thêm hằng số / cấu hình delay cho `bgm_1.mp3` → `bgm_2.mp3`.
- [ ] Kiểm thử hủy `CancellationTokenSource` khi người chơi bấm Reset / thoát màn hình nhanh.
- [ ] Chạy `dotnet build TN_Minesweeper.slnx` đảm bảo 0 lỗi.