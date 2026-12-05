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
  thanhVien: [
    { ten: 'G. Bảo', biet: '', cau: '', anh: 'anh/g-bao.jpg' },
    { ten: 'Ngọc Bảo', biet: '', cau: '', anh: 'anh/ngoc-bao.jpg' },
    { ten: 'Chiến', biet: '', cau: '', anh: 'anh/chien.jpg' },
    { ten: 'Hà Dương', biet: '', cau: '', anh: 'anh/ha-duong.jpg' },
    { ten: 'Ngân Hà', biet: '', cau: '', anh: 'anh/ngan-ha.jpg' },
    { ten: 'N. Hải', biet: '', cau: '', anh: 'anh/n-hai.jpg' },
    { ten: 'V. Hải', biet: '', cau: '', anh: 'anh/v-hai.jpg' },
    { ten: 'N. Hiền', biet: '', cau: '', anh: 'anh/n-hien.jpg' },
    { ten: 'Hiệp', biet: '', cau: '', anh: 'anh/hiep.jpg' },
    { ten: 'Hiếu', biet: '', cau: '', anh: 'anh/hieu.jpg' },
    { ten: 'Hoàng', biet: '', cau: '', anh: 'anh/hoang.jpg' },
    { ten: 'Huyền', biet: '', cau: '', anh: 'anh/huyen.jpg' },
    { ten: 'Ngân Khánh', biet: '', cau: '', anh: 'anh/ngan-khanh.jpg' },
    { ten: 'Đức Lâm', biet: '', cau: '', anh: 'anh/duc-lam.jpg' },
    { ten: 'Nhật Mai', biet: '', cau: '', anh: 'anh/nhat-mai.jpg' },
    { ten: 'Kim Ngân', biet: '', cau: '', anh: 'anh/kim-ngan.jpg' },
    { ten: 'Nghĩa', biet: '', cau: '', anh: 'anh/nghia.jpg' },
    { ten: 'Quang', biet: '', cau: '', anh: 'anh/quang.jpg' },
    { ten: 'Thịnh', biet: '', cau: '', anh: 'anh/thinh.jpg' },
    { ten: 'Q. Trang', biet: 'Cute số 1 thế giới', cau: '', anh: 'anh/q-trang.jpg' }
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
  ghiChuCapNhat: 'Trang đang hoàn thiện: ảnh các bạn còn lại, thầy cô và kỷ niệm sẽ được cập nhật.'
};
