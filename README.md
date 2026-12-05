# Thiệp Hoàng Hải

Web làm thiệp cưới và kỷ yếu lớp online. Máy Tính Hoàng Hải, Zalo 0934.393.404.

Địa chỉ: https://haithuong107-creator.github.io/kyyeu9e/

Bản chạy thử v0.1.5. Thiệp làm ra đang lưu trên trình duyệt của máy đã làm thiệp, nên mở link thiệp ở máy khác sẽ chưa thấy. Phần lưu thiệp trên mạng sẽ có ở bản sau.

## Tệp

- `index.html`: toàn bộ web (mẫu thiệp, tạo thiệp, khung ảnh kỷ yếu, bảng giá).
- `anh-chia-se.jpg`: ảnh hiện khi chia sẻ link lên Zalo, Facebook.
- `lop-9e/`: trang kỷ yếu riêng của lớp 9E, xem hướng dẫn bên dưới.

## Trang kỷ yếu lớp 9E

Địa chỉ: https://haithuong107-creator.github.io/kyyeu9e/lop-9e/

Mọi chữ trên trang lớp nằm trong tệp **`lop-9e/du-lieu.js`**. Mở tệp đó trên GitHub, bấm biểu tượng bút chì, sửa chữ trong dấu ngoặc kép `'...'`, rồi bấm **Commit changes**. Trang tự cập nhật sau khoảng 1 phút.

- Thêm một bạn: chép một dòng `{ ten: 'Họ tên', biet: 'Biệt danh', cau: 'Câu nói', anh: 'anh/ten-anh.jpg' },` vào trong `thanhVien: [ ... ]`.
- Ảnh: mở thư mục `lop-9e/anh`, bấm **Add file → Upload files**, đặt tên tệp không dấu (ví dụ `nguyen-van-a.jpg`), rồi ghi đường dẫn `anh/nguyen-van-a.jpg` vào `du-lieu.js`. Ảnh nên nhỏ hơn 500 KB.
  Trang đang bật `anhNho: true` (lưới dùng ảnh nhỏ trong `anh/nho/`). Thêm ảnh mới thì tải cả bản nhỏ cùng tên vào `anh/nho/`, hoặc đổi thành `anhNho: false`.
- Ảnh bìa hiện là ảnh ghép 46 bạn (`anh/bia-ca-lop.jpg`). Có ảnh tập thể thật thì thay `anhBia`.
- Lễ tri ân: đổi `bat: false` thành `bat: true` và điền ngày (dạng `2027-05-22`), giờ (dạng `07:30`), nơi tổ chức.
- Gửi link riêng có tên người nhận: thêm `?k=Tên` vào cuối địa chỉ, ví dụ `https://haithuong107-creator.github.io/kyyeu9e/lop-9e/?k=Cô%20Hương`.
