# Hướng dẫn thay nội dung trang chủ

Các mục mới của trang chủ đang dùng **ảnh tạm** và **chữ mẫu** để bạn xem bố cục. Khi có nội dung thật, làm theo hướng dẫn dưới đây. Nếu không muốn tự làm, bạn gửi ảnh và chữ cho Claude, Claude sẽ thay giúp.

## 1. Thay ảnh

Hiện các ảnh là **ảnh tạm lấy từ mạng (Unsplash)**. Nếu một ảnh không tải được, website tự hiện ảnh mẫu trong thư mục `anh/`. Khi có ảnh thật:

1. Tải ảnh thật lên thư mục `anh/` (đặt tên không dấu, ví dụ `xuong-rang.webp`).
2. Trong `index.html`, tìm ảnh cần đổi, thay đường dẫn trong `src="..."` bằng `anh/xuong-rang.webp`, và xóa phần `onerror="..."` ngay sau đó.

Các ảnh tạm gồm: `cau-chuyen` (Câu Chuyện), `quy-trinh-1..3` (ba bước rang), `khong-gian-1..6` (Không Gian Và Xưởng Rang).

Khuyến nghị ảnh: ngang (tỷ lệ 4:3, ví dụ 1200 x 900 điểm ảnh), định dạng `.webp`, nặng dưới 300 KB để trang tải nhanh. Có thể chuyển ảnh sang `.webp` ở trang squoosh.app (miễn phí).

Cách tải ảnh lên GitHub:
1. Mở kho mã `dongtam` trên GitHub, bấm vào thư mục `anh`.
2. Bấm **Add file**, chọn **Upload files**, kéo ảnh mới (đã đặt đúng tên) vào.
3. Bấm **Commit changes**. Nếu GitHub hỏi tạo nhánh mới và Pull Request thì làm theo, rồi bấm **Merge pull request**.
4. Chờ 2 đến 3 phút, bấm Ctrl + F5 trên website.

## 2. Thay chữ

Mở tệp `index.html`. Mỗi mục có dòng chú thích dạng `MỤC: TÊN MỤC (bắt đầu)` và `(kết thúc)`. Chữ cần sửa nằm trong các thẻ `<h2>`, `<h3>`, `<p>`, `<summary>` bên trong khối đó. Chỉ sửa chữ, đừng xóa dấu `<` `>`.

## 3. Bớt hoặc xóa một mục

Xóa toàn bộ phần nằm giữa hai dòng chú thích `(bắt đầu)` và `(kết thúc)` của mục đó, gồm cả hai dòng chú thích.

## 4. Chữ mẫu cần rà lại

- "Không Gian Và Xưởng Rang" và câu mô tả của mục này.
- Toàn bộ mục "Câu Hỏi Thường Gặp".
- Các mục "Câu Chuyện Thương Hiệu", "Quy Trình Rang Mộc" lấy từ trang Giới Thiệu.
- Giá và quy cách ở phần sản phẩm đang là giá tạm.
