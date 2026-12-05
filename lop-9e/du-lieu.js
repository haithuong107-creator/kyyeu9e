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
  anhBia: 'mau:1:lop',

  // Lễ tri ân, ra trường: đổi bat thành true và điền ngày giờ khi có lịch chính thức
  suKien: { bat: false, ten: 'Lễ tri ân và ra trường', ngay: '', gio: '', noi: '', diaChi: '', banDo: '', loiMoi: 'Thân mời bạn tới dự buổi lễ cuối cùng của lớp mình dưới mái trường.' },
  hienAm: true,

  // Mỗi bạn một dòng: { ten: 'Họ tên', biet: 'Biệt danh', cau: 'Câu nói', anh: 'anh/ten-file.jpg' }
  // Ảnh ngày bé của các bạn, lấy từ bảng ảnh #E2327_THCSBINHMINH. Xếp theo tên.
  // Hiện kiểu thẻ ảnh (ảnh to, tên dưới ảnh). Muốn ảnh tròn nhỏ như cũ thì xoá dòng kieuThanhVien.
  kieuThanhVien: 'the',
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
  album: ['mau:4:lop', 'mau:2', 'mau:5'],

  nhac: 'hoctro',
  luuBut: false,   // lưu bút chung cần máy chủ dữ liệu (bản sau)
  rsvp: false,     // xác nhận dự lễ cần máy chủ dữ liệu (bản sau)

  // Dòng nhắc ở cuối màn hình; để '' khi trang đã hoàn chỉnh
  ghiChuCapNhat: 'Trang đang hoàn thiện: thầy cô, kỷ niệm và ảnh tập thể sẽ được cập nhật.'
};
