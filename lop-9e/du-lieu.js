/* ===== DỮ LIỆU TRANG KỶ YẾU LỚP 9E =====
   Sửa chữ trong dấu ngoặc kép '...' rồi bấm "Commit changes" trên GitHub. Trang tự cập nhật sau khoảng 1 phút.
   Ảnh: tải ảnh vào thư mục anh/ rồi ghi đường dẫn, ví dụ anh: 'anh/nguyen-van-a.jpg'. Để trống '' thì hiện chữ cái đầu tên.
   Mẫu giao diện (mau): 'phuong-do' (trang vở, hoa phượng), 'bang-den', 'tuoi-xanh', 'polaroid'.
   Nhạc (nhac): 'hoctro' (vui tươi), 'diu' (dịu êm), 'canon', hoặc 'tat' để tắt. */
window.KY_YEU = {
  mau: 'phuong-do',
  truong: 'Trường THCS Bình Minh',
  lop: '9E',
  nienKhoa: '2023 – 2027',
  gvcn: '',
  khauHieu: 'Bốn năm, một lớp, cả một tuổi thơ.',
  loiNgo: 'Gửi những người bạn đã cùng nhau đi qua bốn năm cấp hai: trang này giữ lại tên, ảnh và những câu nói vu vơ của từng đứa, để sau này mở ra vẫn thấy lớp 9E còn nguyên.',
  anhBia: 'anh/bia-ca-lop.jpg',   // ảnh ghép 46 bạn; có ảnh tập thể thật thì thay vào đây

  // Lễ tri ân, ra trường: đổi bat thành true và điền ngày giờ khi có lịch chính thức
  suKien: { bat: false, ten: 'Lễ tri ân và ra trường', ngay: '', gio: '', noi: '', diaChi: '', banDo: '', loiMoi: 'Thân mời bạn tới dự buổi lễ cuối cùng của lớp mình dưới mái trường.' },
  hienAm: true,

  // Mỗi bạn một dòng: { ten: 'Họ tên', biet: 'Biệt danh', cau: 'Câu nói', anh: 'anh/ten-file.jpg' }
  // Ảnh ngày bé của các bạn, lấy từ bảng ảnh #E2327_THCSBINHMINH. Xếp theo tên.
  // Hiện kiểu thẻ ảnh (ảnh to, tên dưới ảnh). Muốn ảnh tròn nhỏ như cũ thì xoá dòng kieuThanhVien.
  kieuThanhVien: 'the',
  anhNho: true,   // lưới ảnh dùng bản nhỏ trong thư mục nho/ cho nhẹ; thêm ảnh mới thì để false hoặc tạo cả bản nhỏ
  thanhVien: [
    { ten: 'An', biet: '', cau: '', anh: 'anh/an.jpg' },
    { ten: 'Phương Anh', biet: '', cau: '', anh: 'anh/phuong-anh.jpg' },
    { ten: 'Tuấn Anh', biet: '', cau: '', anh: 'anh/tuan-anh.jpg' },
    { ten: 'G. Bảo', biet: '', cau: '', anh: 'anh/g-bao.jpg' },
    { ten: 'Ngọc Bảo', biet: '', cau: '', anh: 'anh/ngoc-bao.jpg' },
    { ten: 'Châu', biet: '', cau: '', anh: 'anh/chau.jpg' },
    { ten: 'Chiến', biet: '', cau: '', anh: 'anh/chien.jpg' },
    { ten: 'Cường', biet: '', cau: '', anh: 'anh/cuong.jpg' },
    { ten: 'Hải Dũng', biet: '', cau: '', anh: 'anh/hai-dung.jpg' },
    { ten: 'T. Dũng', biet: '', cau: '', anh: 'anh/t-dung.jpg' },
    { ten: 'A. Dương', biet: '', cau: '', anh: 'anh/a-duong.jpg' },
    { ten: 'Hà Dương', biet: '', cau: '', anh: 'anh/ha-duong.jpg' },
    { ten: 'N. Dương', biet: 'MVP số 7', cau: '', anh: 'anh/n-duong.jpg' },
    { ten: 'K. Hà', biet: '', cau: '', anh: 'anh/k-ha.jpg' },
    { ten: 'Ngân Hà', biet: '', cau: '', anh: 'anh/ngan-ha.jpg' },
    { ten: 'Minh Hải', biet: '', cau: '', anh: 'anh/minh-hai.jpg' },
    { ten: 'N. Hải', biet: '', cau: '', anh: 'anh/n-hai.jpg' },
    { ten: 'V. Hải', biet: '', cau: '', anh: 'anh/v-hai.jpg' },
    { ten: 'N. Hiền', biet: '', cau: '', anh: 'anh/n-hien.jpg' },
    { ten: 'Hiệp', biet: '', cau: '', anh: 'anh/hiep.jpg' },
    { ten: 'Hiếu', biet: '', cau: '', anh: 'anh/hieu.jpg' },
    { ten: 'Hoàng', biet: '', cau: '', anh: 'anh/hoang.jpg' },
    { ten: 'Huyền', biet: '', cau: '', anh: 'anh/huyen.jpg' },
    { ten: 'M. Khanh', biet: '', cau: '', anh: 'anh/m-khanh.jpg' },
    { ten: 'Ngân Khánh', biet: '', cau: '', anh: 'anh/ngan-khanh.jpg' },
    { ten: 'V. Khánh', biet: '', cau: '', anh: 'anh/v-khanh.jpg' },
    { ten: 'Khôi', biet: '', cau: '', anh: 'anh/khoi.jpg' },
    { ten: 'Kiệt', biet: '', cau: '', anh: 'anh/kiet.jpg' },
    { ten: 'Đức Lâm', biet: '', cau: '', anh: 'anh/duc-lam.jpg' },
    { ten: 'Nhật Mai', biet: '', cau: '', anh: 'anh/nhat-mai.jpg' },
    { ten: 'Tuấn Minh', biet: '', cau: '', anh: 'anh/tuan-minh.jpg' },
    { ten: 'Vũ Minh', biet: '', cau: '', anh: 'anh/vu-minh.jpg' },
    { ten: 'Trà My', biet: '', cau: '', anh: 'anh/tra-my.jpg' },
    { ten: 'An Nam', biet: '', cau: '', anh: 'anh/an-nam.jpg' },
    { ten: 'Kim Ngân', biet: '', cau: '', anh: 'anh/kim-ngan.jpg' },
    { ten: 'Nghĩa', biet: '', cau: '', anh: 'anh/nghia.jpg' },
    { ten: 'M. Nguyệt', biet: '', cau: '', anh: 'anh/m-nguyet.jpg' },
    { ten: 'Phú', biet: 'N.1 LOL', cau: '', anh: 'anh/phu.jpg' },
    { ten: 'Quân 9', biet: '', cau: '', anh: 'anh/quan-9.jpg' },
    { ten: 'Quân 10', biet: '', cau: '', anh: 'anh/quan-10.jpg' },
    { ten: 'Sang', biet: '', cau: '', anh: 'anh/sang.jpg' },
    { ten: 'Thái', biet: '', cau: '', anh: 'anh/thai.jpg' },
    { ten: 'Thắng', biet: '', cau: '', anh: 'anh/thang.jpg' },
    { ten: 'Thịnh', biet: '', cau: '', anh: 'anh/thinh.jpg' },
    { ten: 'Q. Trang', biet: 'Cute số 1 thế giới', cau: '', anh: 'anh/q-trang.jpg' },
    { ten: 'Tuấn', biet: '', cau: '', anh: 'anh/tuan.jpg' }
  ],

  // Thầy cô: { ten: 'Cô ...', mon: 'Chủ nhiệm, Ngữ văn', loi: 'Lời cảm ơn', anh: '' }
  thayCo: [],

  // Kỷ niệm: { moc: '11/2025', tieuDe: 'Văn nghệ 20/11', moTa: 'Kể ngắn', anh: '' }
  kyNiem: [],

  // Album: danh sách đường dẫn ảnh, ví dụ ['anh/lop-1.jpg', 'anh/lop-2.jpg']
  // Album: ảnh bìa ghép 46 bạn, rồi 46 ảnh chụp bảng #E2327 (cùng thứ tự với danh sách thành viên)
  album: ['anh/bia-ca-lop.jpg',
    'anh/bang/01-an.jpg',
    'anh/bang/02-phuong-anh.jpg',
    'anh/bang/03-tuan-anh.jpg',
    'anh/bang/04-g-bao.jpg',
    'anh/bang/05-ngoc-bao.jpg',
    'anh/bang/06-chau.jpg',
    'anh/bang/07-chien.jpg',
    'anh/bang/08-cuong.jpg',
    'anh/bang/09-hai-dung.jpg',
    'anh/bang/10-t-dung.jpg',
    'anh/bang/11-a-duong.jpg',
    'anh/bang/12-ha-duong.jpg',
    'anh/bang/13-n-duong.jpg',
    'anh/bang/14-k-ha.jpg',
    'anh/bang/15-ngan-ha.jpg',
    'anh/bang/16-minh-hai.jpg',
    'anh/bang/17-n-hai.jpg',
    'anh/bang/18-v-hai.jpg',
    'anh/bang/19-n-hien.jpg',
    'anh/bang/20-hiep.jpg',
    'anh/bang/21-hieu.jpg',
    'anh/bang/22-hoang.jpg',
    'anh/bang/23-huyen.jpg',
    'anh/bang/24-m-khanh.jpg',
    'anh/bang/25-ngan-khanh.jpg',
    'anh/bang/26-v-khanh.jpg',
    'anh/bang/27-khoi.jpg',
    'anh/bang/28-kiet.jpg',
    'anh/bang/29-duc-lam.jpg',
    'anh/bang/30-nhat-mai.jpg',
    'anh/bang/31-tuan-minh.jpg',
    'anh/bang/32-vu-minh.jpg',
    'anh/bang/33-tra-my.jpg',
    'anh/bang/34-an-nam.jpg',
    'anh/bang/35-kim-ngan.jpg',
    'anh/bang/36-nghia.jpg',
    'anh/bang/37-m-nguyet.jpg',
    'anh/bang/38-phu.jpg',
    'anh/bang/39-quan-9.jpg',
    'anh/bang/40-quan-10.jpg',
    'anh/bang/41-sang.jpg',
    'anh/bang/42-thai.jpg',
    'anh/bang/43-thang.jpg',
    'anh/bang/44-thinh.jpg',
    'anh/bang/45-q-trang.jpg',
    'anh/bang/46-tuan.jpg'],

  nhac: 'hoctro',
  luuBut: false,   // lưu bút chung cần máy chủ dữ liệu (bản sau)
  rsvp: false,     // xác nhận dự lễ cần máy chủ dữ liệu (bản sau)

  // Dòng nhắc ở cuối màn hình; để '' khi trang đã hoàn chỉnh
  ghiChuCapNhat: 'Trang đang hoàn thiện: thầy cô, kỷ niệm và lịch lễ tri ân sẽ được cập nhật.'
};
