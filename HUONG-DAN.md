# Website S.way – hướng dẫn chỉnh sửa và đưa lên mạng

## Các file trong thư mục

| File | Dùng để làm gì | Có cần sửa không |
|---|---|---|
| `noi-dung.js` | **Toàn bộ chữ, số, link trên website** | Sửa file này khi đổi nội dung |
| `index.html`, `style.css`, `app.js` | Giao diện trang chủ | Không cần sửa |
| `ung-dung.html` | Trang mở web app HS, GV, mô phỏng, game bên trong website | Không cần sửa |
| `assets/` | Logo, hình Wego, ảnh | Chép ảnh mới vào đây |
| `mo-phong/` | Bản sao S.way 3D Lab | Chép đè khi 3D Lab có bản mới |

## Sửa nội dung (chỉ cần `noi-dung.js`)

- **Đổi chữ, học phí, số điện thoại, lịch học**: tìm đúng mục (đã đánh số 1–12 trong file), sửa phần chữ nằm giữa hai dấu nháy `"..."`.
- **Sắp xếp lại thanh tiêu đề và các phần của trang**: sửa mục 2 `thuTuMuc`. Mỗi dòng là một mục trên thanh tiêu đề: `ten` là chữ hiện ra, `gom` là các phần nằm trong mục đó. Đổi vị trí các dòng để sắp lại, thêm `an: true` để ẩn một mục.
- **Thêm khóa học, đặc trưng, game**: chép một khối `{ ... }`, dán bên dưới, sửa nội dung.
- **Ẩn tạm một mục**: thêm dòng `an: true,` vào trong khối đó.
- **Phát hành game mới**: dán link game vào `link: ""` của game đó; nhãn "Sắp ra mắt" tự đổi thành nút "Chơi ngay".
- **Thêm ứng dụng mới vào Góc học tập** (ví dụ Bảng trình chiếu): chép một khối trong mục 10 `ungDung`, đổi `id`, `ten`, `link`.
- **Ảnh giám đốc**: chép ảnh vào `assets/`, ghi `anh: "assets/giam-doc.jpg"` ở mục 9.
- **Hình Wego chính thức**: chép hình vào `assets/`, ghi tên file vào `hinh` ở mục 4.

Nếu sau khi sửa trang hiện dòng báo lỗi màu đỏ, nghĩa là thiếu một dấu nháy hoặc dấu phẩy ở chỗ vừa sửa.

## Xem thử trên máy

Bấm đúp `index.html` để mở bằng Chrome. Sửa `noi-dung.js`, lưu, rồi bấm F5.

## Đưa lên mạng bằng GitHub Pages (miễn phí)

1. Tạo tài khoản tại github.com, bấm **New repository**, đặt tên (ví dụ `sway`), chọn **Public**.
2. Trong repository, bấm **Add file → Upload files**, kéo toàn bộ nội dung thư mục `sway-website` vào, bấm **Commit changes**.
3. Vào **Settings → Pages**, mục *Branch* chọn `main` và `/ (root)`, bấm **Save**.
4. Sau khoảng 1 phút, website có địa chỉ `https://<tên-tài-khoản>.github.io/sway/`.

**Sửa nội dung sau này ngay trên trình duyệt**: mở `noi-dung.js` trong repository, bấm biểu tượng cây bút ✏️, sửa, bấm **Commit changes**. Khoảng 1 phút sau website tự cập nhật.

## Nếu vẫn muốn dùng Google Sites

Tạo một trang Google Sites, chọn **Chèn → Nhúng → Theo URL**, dán địa chỉ GitHub Pages ở trên. Google Sites khi đó chỉ là lớp vỏ; nội dung vẫn sửa ở `noi-dung.js`.

## Ghi chú

- Web app học sinh và giáo viên chạy trên Google Apps Script. Nếu trình duyệt đang đăng nhập nhiều tài khoản Google cùng lúc, khung nhúng có thể báo lỗi; khi đó bấm **Mở tab mới**.
- Khi đổi link triển khai web app, cập nhật `link` ở mục 10.
