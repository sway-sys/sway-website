/* =====================================================================
   NỘI DUNG WEBSITE S.WAY — CHỈ CẦN SỬA FILE NÀY
   ---------------------------------------------------------------------
   • Sửa chữ: đổi phần nằm giữa hai dấu nháy "..." rồi lưu lại.
   • Thêm một mục (khóa học, game, đặc trưng...): chép nguyên một khối
     { ... }, dán ngay bên dưới, rồi sửa nội dung. Nhớ dấu phẩy giữa các khối.
   • Đổi thứ tự: cắt cả khối { ... } rồi dán lên/xuống vị trí mới.
   • Ẩn tạm một mục: thêm dòng   an: true,   vào trong khối đó.
   • Không xóa dấu phẩy, dấu ngoặc. Nếu trang bị trắng sau khi sửa,
     thường là do thiếu một dấu nháy hoặc dấu phẩy.
   ===================================================================== */

window.SWAY = {

  /* ---------- 1. THÔNG TIN TRUNG TÂM ---------- */
  trungTam: {
    ten: "Trung tâm Bồi dưỡng Văn hóa S.way",
    tenNgan: "S.way",
    khauHieu: "Từ yêu thương chạm đến yêu thương",
    namHoc: "2026 – 2027",
    dienThoai: ["0868 93 94 97", "0969 96 56 92"],
    zalo: "0868939497",
    fanpage: "https://www.facebook.com/TrungtamS.way",
    diaChi: "98 Lê Thúc Hoạch, phường Phú Thọ Hòa, quận Tân Phú, TP. Hồ Chí Minh",
    gioLamViec: "Thứ 2 – Thứ 7 · 7:00 – 21:00"
  },

  /* ---------- 2. THANH TIÊU ĐỀ VÀ THỨ TỰ CÁC PHẦN ----------
     Mỗi dòng là một mục trên thanh tiêu đề:
       ten = chữ hiện trên thanh tiêu đề
       ma  = tên viết liền không dấu, dùng cho đường dẫn (không trùng nhau)
       gom = các phần nằm trong mục đó, theo thứ tự từ trên xuống
     Đổi vị trí các dòng để sắp xếp lại trang. Thêm  an: true  để ẩn một mục.
     Các phần dùng được trong "gom": "dac-trung", "khoa-hoc", "lich-hoc",
     "hoc-phi", "lien-he", "giam-doc", "goc-hoc-tap", "game"               */
  thuTuMuc: [
    { ten: "Giới thiệu",       ma: "gioi-thieu", gom: ["dac-trung"] },
    { ten: "Khóa học",         ma: "khoa-hoc",   gom: ["khoa-hoc"] },
    { ten: "Lịch học",         ma: "lich-hoc",   gom: ["lich-hoc"] },
    { ten: "Học phí",          ma: "hoc-phi",    gom: ["hoc-phi"] },
    { ten: "Liên hệ",          ma: "lien-he",    gom: ["lien-he", "giam-doc"] },
    { ten: "Nguồn tài nguyên", ma: "tai-nguyen", gom: ["goc-hoc-tap", "game"] }
  ],

  /* ---------- 3. PHẦN MỞ ĐẦU (đầu trang chủ) ---------- */
  moDau: {
    nhan: "Tuyển sinh năm học 2026 – 2027 · Lớp 6 đến lớp 12",
    tieuDe: "Mỗi học sinh có một <em>con đường</em> riêng để tiến bộ",
    moTa: "S.way đồng hành cùng học sinh THCS và THPT các môn Toán, Lý, Hóa, Khoa học tự nhiên và Anh văn: lớp học gần gũi, tài liệu riêng, luyện tập online, mô phỏng 3D và game nhập vai học tập.",
    nutChinh: { chu: "Đăng ký học thử", link: "#lien-he" },
    nutPhu: { chu: "Vào góc học tập", link: "#goc-hoc-tap" },
    soLieu: [
      { so: "6+", nhan: "năm đồng hành cùng học sinh" },
      { so: "Lớp 6–12", nhan: "Toán · Lý · Hóa · KHTN · Anh" },
      { so: "630+", nhan: "mô phỏng 3D tự xây dựng" },
      { so: "21.000+", nhan: "câu hỏi luyện tập online" }
    ]
  },

  /* ---------- 4. LINH VẬT WEGO ----------
     Wego đổi câu nói mỗi vài giây ở đầu trang. Thêm bớt câu tùy ý.
     Hình Wego nằm trong thư mục assets. Mỗi vị trí dùng một tư thế:
       hinh        = Wego ở đầu trang
       hinhLienHe  = Wego ở khung liên hệ
       hinhNut     = Wego ở nút tròn góc phải màn hình
       hinhDangTai = Wego khi đang mở ứng dụng
     Các tư thế đang có: wego-wave, wego-read, wego-cheer, wego-wink, wego-ask.
     Muốn thêm tư thế khác: chép hình vào assets rồi ghi tên file vào đây.   */
  waygo: {
    hinh: "assets/wego-wave.png",
    hinhLienHe: "assets/wego-cheer.png",
    hinhNut: "assets/wego-wink.png",
    hinhDangTai: "assets/wego-ask.png",
    gioiThieu: "Wego là người bạn dẫn đường của S.way: luôn đi trước một bước để chỉ lối, và đi bên cạnh để cổ vũ.",
    loiNoi: [
      "Chào bạn! Mình là Wego, cùng đi nhé!",
      "Hôm nay bạn đã luyện tập chưa?",
      "Sai thì sửa, đi tiếp là tới!",
      "Thử một mô phỏng 3D xem sao?",
      "Mỗi ngày tiến một bước nhỏ thôi."
    ]
  },

  /* ---------- 5. ĐẶC TRƯNG CỦA TRUNG TÂM ---------- */
  dacTrung: [
    {
      bieuTuong: "❤️",
      ten: "Dạy bằng sự quan tâm",
      moTa: "“Từ yêu thương chạm đến yêu thương” là cách S.way bắt đầu mọi lớp học: hiểu từng học sinh trước, rồi mới dạy."
    },
    {
      bieuTuong: "⏱️",
      ten: "Tiết học 80/20",
      moTa: "20% thời lượng đầu giờ để khảo bài, ôn lại dạng bài then chốt. 80% còn lại dành cho bài mới và luyện tập."
    },
    {
      bieuTuong: "🧭",
      ten: "Dạy theo năng lực từng nhóm",
      moTa: "Học sinh mất căn bản được chia nhỏ từng bước; học sinh khá luyện theo cấu trúc đề; học sinh giỏi được thử thách với bài nâng cao."
    },
    {
      bieuTuong: "📚",
      ten: "Tài liệu do S.way biên soạn",
      moTa: "Lý thuyết cô đọng, bài tập phân dạng từ dễ đến khó, đề ôn giữa kỳ và cuối kỳ. Học sinh không phụ thuộc vào đề cương của trường."
    },
    {
      bieuTuong: "💻",
      ten: "Luyện tập online có chấm điểm",
      moTa: "Giáo viên giao bài theo lớp trên web app. Hệ thống chấm tự động, lưu điểm và chỉ ra lỗi sai để học sinh làm lại."
    },
    {
      bieuTuong: "🧪",
      ten: "Thấy tận mắt qua mô phỏng 3D",
      moTa: "Hơn 630 mô phỏng Hóa, Lý, Toán, KHTN do S.way tự xây dựng: dự đoán, kiểm chứng rồi giải thích ngay trên lớp."
    },
    {
      bieuTuong: "🎮",
      ten: "Học qua game nhập vai",
      moTa: "Trong các game RPG của S.way, kiến thức là công cụ để phá án, thoát phòng, cứu nhà máy chứ không phải câu đố gắn thêm."
    },
    {
      bieuTuong: "📝",
      ten: "Nhận xét gửi phụ huynh",
      moTa: "Giáo viên điểm danh và nhận xét từng buổi; phụ huynh nhận tổng hợp tình hình học tập định kỳ."
    }
  ],

  /* ---------- 6. CÁC KHÓA HỌC ----------
     mau: "xanh" | "do" | "cam" | "ngoc" | "tim"                        */
  khoaHoc: [
    {
      ten: "Toán",
      khoi: "Lớp 6 – 12",
      mau: "xanh",
      bieuTuong: "📐",
      moTa: "Nắm chắc nền tảng, luyện theo dạng, làm quen toán thực tế và cấu trúc đề thi mới.",
      diem: ["Toán 9 và Toán 12 học 3 buổi/tuần để ôn thi", "Mô phỏng hình học, đồ thị trực quan"]
    },
    {
      ten: "Khoa học tự nhiên",
      khoi: "Lớp 6 – 9",
      mau: "ngoc",
      bieuTuong: "🔬",
      moTa: "Lý – Hóa – Sinh tích hợp theo chương trình mới, học qua thí nghiệm và mô phỏng.",
      diem: ["Thí nghiệm thật trên lớp", "Mỗi bài có mô phỏng minh họa hiện tượng"]
    },
    {
      ten: "Hóa học",
      khoi: "Lớp 10 – 12",
      mau: "do",
      bieuTuong: "⚗️",
      moTa: "Hiểu bản chất phản ứng, thành thạo các dạng trắc nghiệm, đúng/sai và trả lời ngắn.",
      diem: ["Phòng thí nghiệm ảo: chuẩn độ, điện phân, nhận biết", "Game RPG Hóa 10, Hóa 11"]
    },
    {
      ten: "Vật lý",
      khoi: "Lớp 10 – 12",
      mau: "tim",
      bieuTuong: "🧲",
      moTa: "Từ hiện tượng đến công thức: chuyển động, điện, từ, nhiệt, hạt nhân.",
      diem: ["Mô phỏng theo từng bài sách giáo khoa", "Luyện đề theo cấu trúc thi tốt nghiệp"]
    },
    {
      ten: "Anh văn",
      khoi: "Lớp 6 – 12",
      mau: "cam",
      bieuTuong: "🔤",
      moTa: "Từ vựng theo Unit, ngữ pháp hệ thống cả năm, luyện đề theo cấu trúc mới.",
      diem: ["Khảo từ vựng đầu giờ bằng trò chơi", "Sổ từ cá nhân trên web app"]
    },
    {
      ten: "Ôn thi chuyển cấp & tốt nghiệp",
      khoi: "Lớp 9 · Lớp 12",
      mau: "xanh",
      bieuTuong: "🎯",
      moTa: "Lộ trình ôn tuyển sinh 10 và tốt nghiệp THPT, đánh giá năng lực, bắt đầu ngay từ hè.",
      diem: ["Ngân hàng đề các trường, các năm", "Thi thử và phân tích lỗi sai"]
    }
  ],

  /* ---------- 7. LỊCH HỌC ----------
     Mỗi dòng môn: ["Tên môn", "Ngày học", "Giờ học"]
     Nếu các ngày khác giờ nhau, ghi tiếp từng cặp ngày, giờ:
     ["Toán", "Thứ 4", "17:45 – 19:15", "Thứ 7", "9:30 – 11:00"]         */
  lichHoc: {
    ghiChu: "Lịch áp dụng cho năm học 2026 – 2027 và có thể điều chỉnh theo từng giai đoạn. Vui lòng liên hệ văn phòng để nhận lịch mới nhất.",
    lop: [
      { lop: "Lớp 6", mon: [
        ["Toán", "Thứ 2, Thứ 6", "15:45 – 17:15"],
        ["Anh văn", "Thứ 2, Thứ 6", "14:00 – 15:30"],
        ["KHTN", "Thứ 3, Thứ 5", "14:00 – 15:30"]
      ]},
      { lop: "Lớp 7", mon: [
        ["Toán", "Thứ 3, Thứ 5", "17:45 – 19:15"],
        ["KHTN", "Thứ 5, Thứ 7", "19:30 – 21:00"],
        ["Anh văn", "Thứ 2, Thứ 7", "17:45 – 19:15"]
      ]},
      { lop: "Lớp 8", mon: [
        ["Toán", "Thứ 4", "17:45 – 19:15", "Thứ 7", "9:30 – 11:00"],
        ["KHTN", "Thứ 3, Thứ 5", "17:45 – 19:15"],
        ["Anh văn", "Thứ 3, Thứ 5", "19:30 – 21:00"]
      ]},
      { lop: "Lớp 9", mon: [
        ["Toán", "Thứ 3", "19:30 – 21:00", "Thứ 5, Thứ 6", "17:45 – 19:15"],
        ["KHTN", "Thứ 5", "19:30 – 21:00", "Thứ 7", "17:45 – 19:15"],
        ["Anh văn", "Thứ 3", "17:45 – 19:15", "Thứ 7", "15:45 – 17:15"]
      ]},
      { lop: "Lớp 10", mon: [
        ["Toán", "Thứ 2", "17:45 – 19:15", "Thứ 6", "19:30 – 21:00"],
        ["Lý", "Thứ 3, Thứ 7", "19:30 – 21:00"],
        ["Hóa", "Thứ 3, Thứ 7", "17:45 – 19:15"],
        ["Anh văn", "Thứ 2", "19:30 – 21:00", "Thứ 6", "17:45 – 19:15"]
      ]},
      { lop: "Lớp 11", mon: [
        ["Toán", "Thứ 2, Thứ 6", "17:45 – 19:15"],
        ["Lý", "Thứ 5", "19:30 – 21:00", "Thứ 7", "15:45 – 17:15"],
        ["Hóa", "Thứ 2", "19:30 – 21:00", "Thứ 7", "14:00 – 15:30"],
        ["Anh văn", "Thứ 3", "17:45 – 19:15", "Thứ 4", "15:45 – 17:15"]
      ]},
      { lop: "Lớp 12", mon: [
        ["Toán", "Thứ 3", "20:00 – 21:15", "Thứ 5", "17:45 – 19:15", "Chủ nhật", "15:00 – 16:45"],
        ["Lý", "Thứ 2, Thứ 6", "17:45 – 19:15"],
        ["Hóa", "Thứ 4", "19:30 – 21:00", "Thứ 7", "17:45 – 19:15"],
        ["Anh văn", "Thứ 5", "19:30 – 21:00", "Thứ 7", "15:45 – 17:15"]
      ]}
    ]
  },

  /* ---------- 8. HỌC PHÍ ----------
     noiBat: true  → gói được tô nổi bật                                  */
  hocPhi: {
    goi: [
      {
        ten: "Mỗi môn học",
        gia: "550.000",
        donVi: "đồng / tháng / môn",
        moTa: "8 buổi mỗi tháng · 2 buổi mỗi tuần · 90 phút mỗi buổi",
        gom: ["Tài liệu học tập của S.way", "Tài khoản luyện tập online", "Nhận xét định kỳ gửi phụ huynh"],
        noiBat: true
      },
      {
        ten: "Toán 9 · Toán 12",
        gia: "800.000",
        donVi: "đồng / tháng",
        moTa: "12 buổi mỗi tháng · 3 buổi mỗi tuần · 90 phút mỗi buổi",
        gom: ["Lộ trình ôn tuyển sinh 10 và tốt nghiệp THPT", "Luyện đề, thi thử", "Tài khoản luyện tập online"]
      }
    ],
    ghiChu: [
      "Học phí áp dụng cho năm học 2026 – 2027.",
      "Học sinh mới được học thử trước khi đăng ký. Liên hệ văn phòng để xếp lớp phù hợp."
    ]
  },

  /* ---------- 9. GIÁM ĐỐC TRUNG TÂM ----------
     anh: để trống "" thì trang hiện khung chữ cái. Muốn có ảnh:
     chép ảnh vào thư mục assets rồi ghi  anh: "assets/giam-doc.jpg"     */
  giamDoc: {
    ten: "Giang Nguyễn Thúy Hằng",
    chucDanh: "Giám đốc Trung tâm S.way",
    anh: "assets/giam-doc.jpg",
    loiNgo: "Tôi tin rằng học sinh nào cũng học được, chỉ là mỗi bạn cần một con đường khác nhau. Ở S.way, thầy cô tìm con đường đó cùng các bạn: kiên nhẫn với chỗ chưa hiểu, nghiêm túc với việc luyện tập, và luôn giữ cho việc học có niềm vui.",
    tieuSu: [
      "Tốt nghiệp Trường Đại học Sư phạm Thành phố Hồ Chí Minh",
      "Master of Education, University of the People",
      "Sáng lập và điều hành S.way",
      "Xây dựng hệ thống học liệu số của S.way: web app luyện tập, kho mô phỏng 3D và thư viện game RPG"
    ]
  },

  /* ---------- 10. GÓC HỌC TẬP (các ứng dụng nhúng vào website) ----------
     link : địa chỉ của ứng dụng.
     nhung: true  → mở ngay bên trong website S.way
            false → mở ở tab mới                                         */
  ungDung: [
    {
      id: "hoc-sinh",
      ten: "Web app Học sinh",
      bieuTuong: "🎒",
      doiTuong: "Dành cho học sinh",
      moTa: "Đăng nhập bằng mã học sinh để làm bài được giao, xem điểm, sửa lỗi sai và học sổ từ.",
      link: "https://script.google.com/macros/s/AKfycbyT6gXYOv_GoHgABGvp3XsEPIEgrGuz5CAo_OG_p0mnUnlH_yQQoeZ5hJBP75bbLs2X/exec",
      nhung: true,
      mau: "xanh"
    },
    {
      id: "giao-vien",
      ten: "Web app Giáo viên",
      bieuTuong: "👩‍🏫",
      doiTuong: "Dành cho giáo viên",
      moTa: "Giao bài theo lớp, theo dõi kết quả, soạn tài liệu, tạo đề ôn thi từ ngân hàng câu hỏi.",
      link: "https://script.google.com/macros/s/AKfycbyT6gXYOv_GoHgABGvp3XsEPIEgrGuz5CAo_OG_p0mnUnlH_yQQoeZ5hJBP75bbLs2X/exec?page=teacher",
      nhung: true,
      mau: "do"
    },
    {
      id: "teaching-tools",
      ten: "S.way Teaching Tools",
      bieuTuong: "📽️",
      doiTuong: "Dành cho giáo viên",
      moTa: "Công cụ trên lớp: khảo bài bằng bảng con, trình chiếu câu hỏi, gọi tên ngẫu nhiên, trò chơi và phiếu từ vựng.",
      link: "https://script.google.com/macros/s/AKfycbxWvkKvE3d88k9asbqRwaGs-X3MaH_CCyu8ej1crRfckyTNsmws4ULfGtL8mcpyb1E/exec",
      nhung: true,
      mau: "cam"
    },
    {
      id: "mo-phong",
      ten: "S.way 3D Lab – Mô phỏng",
      bieuTuong: "🧪",
      doiTuong: "Học sinh và giáo viên",
      moTa: "Kho mô phỏng 3D Hóa, Lý, Toán, KHTN từ lớp 6 đến lớp 12. Mở là dùng, không cần đăng nhập.",
      link: "mo-phong/index.html",
      nhung: true,
      mau: "ngoc"
    }
  ],

  /* ---------- 11. GAME RPG ----------
     link: ""  → game hiện nhãn "Sắp ra mắt".
     Khi game đã phát hành, dán đường link vào giữa hai dấu nháy.        */
  game: {
    gioiThieu: "Mỗi game là một câu chuyện trọn vẹn chơi trong một buổi học, trên máy tính hoặc điện thoại. Muốn đi tiếp, người chơi phải dùng đúng kiến thức của bài.",
    danhSach: [
      {
        ma: "RPG-K9-001",
        ten: "The Locked Lab",
        mon: "KHTN 9",
        chuDe: "Kim loại",
        moTa: "Bị khóa trong phòng thí nghiệm của trường, bạn có 45 phút để thoát ra bằng kiến thức về kim loại.",
        link: "https://sway-locked-lab.netlify.app",
        bieuTuong: "🔐"
      },
      {
        ma: "RPG-K9-002",
        ten: "Blackout",
        mon: "KHTN 9",
        chuDe: "Điện",
        moTa: "Cả khu phố mất điện. Cùng ba Dũng dò mạch, tính toán và thắp sáng lại từng căn nhà.",
        link: "",
        bieuTuong: "🔦"
      },
      {
        ma: "RPG-H10-001",
        ten: "The Lost Table",
        mon: "Hóa 10",
        chuDe: "Nguyên tử và bảng tuần hoàn",
        moTa: "Bảng tuần hoàn bị xáo trộn. Dựa vào cấu hình electron và xu hướng biến đổi để xếp lại từng ô.",
        link: "https://sway-lost-table.netlify.app",
        bieuTuong: "🧩"
      },
      {
        ma: "RPG-H10-002",
        ten: "The Lý Alchemist",
        mon: "Hóa 10",
        chuDe: "Nhóm halogen",
        moTa: "Lạc về thời Lý, bạn trở thành nhà giả kim và dùng hiểu biết về halogen để giải quyết việc triều đình.",
        link: "",
        bieuTuong: "📜"
      },
      {
        ma: "RPG-H10-003",
        ten: "Whiteout",
        mon: "Hóa 10",
        chuDe: "Phản ứng oxi hóa – khử · Enthalpy",
        moTa: "Trạm cứu hộ giữa bão tuyết. Tính năng lượng phản ứng để giữ ấm và đưa mọi người về an toàn.",
        link: "",
        bieuTuong: "❄️"
      },
      {
        ma: "RPG-H11-001",
        ten: "The Unknown Compound",
        mon: "Hóa 11",
        chuDe: "Xác định công thức hợp chất hữu cơ",
        moTa: "Một mẫu chất lạ xuất hiện trong phòng nghiên cứu. Tinh chế, đọc phổ IR, phổ khối và tìm ra công thức phân tử.",
        link: "https://sway-unknown-compound.netlify.app",
        bieuTuong: "🧫"
      },
      {
        ma: "RPG-H11-002",
        ten: "The Festival Case",
        mon: "Hóa 11",
        chuDe: "Từ alcohol đến carboxylic acid",
        moTa: "Một vụ ngộ độc sau lễ hội. Lần theo manh mối để hiểu vì sao methanol nguy hiểm.",
        link: "https://sway-festival-case.netlify.app",
        bieuTuong: "🕵️"
      },
      {
        ma: "RPG-H11-003",
        ten: "Pressure Point",
        mon: "Hóa 11",
        chuDe: "Tốc độ phản ứng · Cân bằng hóa học · pH",
        moTa: "Báo động đêm ở nhà máy ammonia: áp suất lò tăng từng phút. Cùng cả đội dùng kiến thức hóa học để hạ áp trước khi lò phát nổ.",
        link: "https://sway-pressure-point.netlify.app",
        bieuTuong: "🏭"
      }
    ]
  },

  /* ---------- 12. LIÊN HỆ ---------- */
  lienHe: {
    tieuDe: "Đến S.way học thử một buổi",
    moTa: "Nhắn Zalo hoặc gọi cho văn phòng để được tư vấn lớp phù hợp và xếp lịch học thử."
  }
};
