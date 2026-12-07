/**
 * Cơ sở dữ liệu chuẩn hóa 7 trường cho Dự án:
 * "Nghiên cứu và ứng dụng chuyển đổi số trong bảo tồn, phát huy giá trị di sản văn hóa
 *  phi vật thể ở Gia Lai Đông phục vụ phát triển văn hóa, du lịch và giáo dục địa phương"
 * Học sinh thực hiện: Nguyễn Linh Chi (11A7) & Dương Hoàng Khiết Đan (10A4)
 * Trường THPT Quốc học Quy Nhơn — Năm học 2026–2027
 *
 * Lưu ý liêm chính khoa học:
 * - Toàn bộ liên kết nguồn ngoài đều dẫn từ danh mục tài liệu dự án (đã làm sạch tham số theo dõi).
 * - Trạng thái kiểm chứng phản ánh trung thực tiến độ theo Phụ lục IIIb & Phụ lục V.
 * - Tuyệt đối không công khai số điện thoại, email cá nhân hay số ĐDCN/CCCD.
 */
window.HERITAGE_DATA = {
  projectMeta: {
    title: 'Nghiên cứu và ứng dụng chuyển đổi số trong bảo tồn, phát huy giá trị di sản văn hóa phi vật thể ở Gia Lai Đông phục vụ phát triển văn hóa, du lịch và giáo dục địa phương',
    shortTitle: 'Bản đồ Số Di sản Gia Lai Đông',
    school: 'Trường THPT Quốc học Quy Nhơn',
    department: 'Sở Giáo dục và Đào tạo Tỉnh Gia Lai',
    competition: 'Cuộc thi Nghiên cứu Khoa học, Kỹ thuật năm học 2026–2027',
    field: 'Khoa học xã hội và hành vi',
    period: '01/09/2026 – 02/12/2026',
    authors: [
      { name: 'Nguyễn Linh Chi', classRoom: 'Lớp 11A7', role: 'Nhóm trưởng — Phụ trách Nón ngựa Phú Gia, Bài chòi & điều phối nội dung số' },
      { name: 'Dương Hoàng Khiết Đan', classRoom: 'Lớp 10A4', role: 'Thành viên — Phụ trách Lễ hội Cầu ngư, Tuồng / Võ cổ truyền & kỹ thuật bản đồ số' }
    ],
    advisor: 'Cô Trần Thị Ái Nhi (Tổ Ngữ Văn, Trường THPT Quốc học Quy Nhơn)',
    expert: 'TS. Trần Thị Tú Nhi (Khoa KHXH & NV, Trường Đại học Quy Nhơn)'
  },

  /**
   * 5 hồ sơ di sản với đầy đủ 7 trường chuẩn hóa:
   * 1. Nhận diện (id, name, category, recognition, shortSummary)
   * 2. Không gian & Địa điểm (space)
   * 3. Giá trị văn hóa – lịch sử – giáo dục (values)
   * 4. Chủ thể thực hành & trao truyền (practitioners)
   * 5. Bộ sản phẩm số ưu tiên (digitalProducts)
   * 6. Liên kết nguồn tham khảo chính thống (sources)
   * 7. Trạng thái kiểm chứng (verification)
   */
  heritages: [
    {
      id: 'non-ngua-phu-gia',
      name: 'Nghề chằm nón ngựa Phú Gia',
      shortName: 'Nón ngựa Phú Gia',
      category: 'Nghề thủ công truyền thống',
      recognition: 'Di sản văn hóa phi vật thể quốc gia (2024)',
      recognitionLevel: 'quoc-gia',
      color: '#A67B2E',
      badgeBg: '#F6ECD8',
      image: 'assets/images/non-ngua-phu-gia.jpg',
      imageAlt: 'Nghệ nhân làng nghề Phú Gia đang ngồi chằm nón ngựa bên lũy tre xanh',
      imageCredit: 'Ảnh tư liệu: Báo Điện tử VOV (được trích dẫn trong hồ sơ dự án)',
      shortSummary: 'Chiếc nón 10 công đoạn tinh xảo gắn với vó ngựa nghĩa quân Tây Sơn và đời sống văn hóa vùng đất võ.',
      space: {
        location: 'Làng nghề Phú Gia, xã Xuân An (trước đây thuộc xã Cát Tường, huyện Phù Cát), khu vực Gia Lai Đông',
        context: 'Không gian thực hành trải dài tại các hộ gia đình nghệ nhân ven lũy tre làng Phú Gia, kết hợp sân phơi lá kè và góc trưng bày sản phẩm truyền thống.',
        coordinatesText: '13.992° B, 109.104° Đ (vị trí trung tâm làng nghề công khai)'
      },
      values: [
        'Giá trị lịch sử – văn hóa: Tương truyền nón ngựa Phú Gia từng theo chân đội quân Tây Sơn, thể hiện sự bền chắc, uy nghiêm và bản sắc thủ công vùng miền.',
        'Giá trị mỹ thuật – kỹ thuật: Nón có độ bền cao, cấu trúc 10 công đoạn công phu từ tạo mê, vót vành, kết lá kè đến thêu hoa văn rồng phượng, chữ Thọ và lồng chụp bạc/đồng.',
        'Giá trị giáo dục & du lịch: Giúp học sinh hiểu tri thức dân gian về vật liệu tự nhiên và mở ra trải nghiệm du lịch làng nghề gắn với mã QR tại chỗ.'
      ],
      practitioners: 'Các nghệ nhân cao tuổi và hộ gia đình làm nghề truyền thống tại thôn Phú Gia; thế hệ con cháu tiếp nối các khâu thêu hoa văn và chằm nón.',
      digitalProducts: {
        label: 'Quy trình 10 công đoạn, album ảnh, bản đồ & mã QR',
        items: [
          'Hồ sơ số quy trình 10 công đoạn chằm nón có minh họa từng bước.',
          'Bộ ảnh tư liệu nghệ nhân, nguyên liệu và nón thành phẩm.',
          'Điểm ghim bản đồ số làng nghề Phú Gia và thẻ mã QR gắn tại không gian giới thiệu.'
        ],
        experienceTab: 'non-ngua'
      },
      sources: [
        { title: 'Báo Chính phủ — Nghề chằm nón ngựa Phú Gia là di sản văn hóa phi vật thể quốc gia', url: 'https://baochinhphu.vn/nghe-cham-non-ngua-phu-gia-la-di-san-van-hoa-phi-vat-the-quoc-gia-102240912172135388.htm' },
        { title: 'Sở Văn hóa, Thể thao và Du lịch Gia Lai — Bảo tồn, phát huy nghề chằm nón ngựa Phú Gia', url: 'https://svhttdl.gialai.gov.vn/van-hoa-nghe-thuat/bao-ton-phat-huy-nghe-cham-non-ngua-phu-gia-511.html' },
        { title: 'Cổng thông tin xã Xuân An — Lưu giữ nghề nón ngựa Phú Gia', url: 'https://xuanan.gialai.gov.vn/du-lich/lang-nghe-truyen-thong/luu-giu-nghe-non-ngua-phu-gia.html' }
      ],
      verification: {
        status: 'verified',
        statusText: 'Đã xác minh nguồn chính thống',
        note: 'Thông tin danh hiệu, địa bàn và quy trình đã được đối chiếu với Báo Chính phủ, Sở VHTTDL Gia Lai và Cổng TT xã Xuân An.'
      }
    },
    {
      id: 'bai-choi',
      name: 'Nghệ thuật Bài chòi',
      shortName: 'Nghệ thuật Bài chòi',
      category: 'Nghệ thuật trình diễn dân gian',
      recognition: 'Di sản văn hóa phi vật thể đại diện của nhân loại — UNESCO (2017)',
      recognitionLevel: 'unesco',
      color: '#B43B27',
      badgeBg: '#F9E4DF',
      image: 'assets/images/bai-choi-hoi.jpg',
      imageAlt: 'Không gian hội Bài chòi với dãy chòi tre lợp lá và anh chị Hiệu đang hô hát',
      imageCredit: 'Ảnh tư liệu dự án (sưu tầm trong hồ sơ nghiên cứu)',
      secondaryImage: 'assets/images/bai-choi-nghe-nhan.jpg',
      secondaryImageAlt: 'Nghệ nhân Bài chòi cầm thẻ bài và micro hô thai dân gian',
      shortSummary: 'Sự kết hợp độc đáo giữa âm nhạc dân gian, thơ ca ứng tác, diễn xuất và trò chơi dân gian trên chòi tre.',
      space: {
        location: 'Quảng trường Nguyễn Tất Thành (Quy Nhơn), các không gian lễ hội và câu lạc bộ Bài chòi tại Tuy Phước, An Nhơn, Hoài Nhơn',
        context: 'Tổ chức theo mô hình 9 hoặc 11 chòi tre dựng thành hai dãy đối diện chòi trung tâm, thu hút đông đảo người dân và du khách vào dịp Tết và cuối tuần.',
        coordinatesText: '13.767° B, 109.225° Đ (không gian trình diễn Quy Nhơn)'
      },
      values: [
        'Giá trị nhân văn & cộng đồng: Kết nối các thế hệ qua lời hô thai dí dỏm, ngợi ca đạo lý, tình làng nghĩa xóm và lao động sản xuất.',
        'Giá trị nghệ thuật tổng hợp: Hòa quyện giữa hát, hò, vè, diễn xướng dân gian với tiếng trống, phách tre, nhị, sanh tiền.',
        'Giá trị giáo dục: Dễ chuyển hóa thành trò chơi học tập trực tuyến và podcast kể chuyện giúp học sinh yêu thích văn học dân gian địa phương.'
      ],
      practitioners: 'Các nghệ nhân nhân dân, nghệ nhân ưu tú, anh/chị Hiệu (người hô thai), nhạc công dân gian và các câu lạc bộ Bài chòi cộng đồng, trường học.',
      digitalProducts: {
        label: 'Podcast nghệ nhân, trò chơi Bài chòi trực tuyến & video biểu diễn',
        items: [
          'Trò chơi Bài chòi trực tuyến tương tác với 12 quân bài và câu thai dân gian.',
          'Chuỗi Podcast kịch bản kể chuyện về nguồn gốc và nghệ thuật hô thai.',
          'Điểm ghim bản đồ các không gian hội Bài chòi và mã QR trải nghiệm nhanh.'
        ],
        experienceTab: 'bai-choi'
      },
      sources: [
        { title: 'UNESCO — Nghệ thuật Bài chòi Trung Bộ Việt Nam (Danh sách đại diện 2017)', url: 'https://ich.unesco.org/en/RL/the-art-of-bi-chi-in-central-viet-nam-01222' },
        { title: 'UNESCO — Bộ sưu tập ảnh tư liệu nghệ thuật Bài chòi', url: 'https://ich.unesco.org/en/11b-representative-list-00939?id=01222&include=slideshow_inc.php' },
        { title: 'Báo Thanh Niên — Yêu chi cái nghề Bài chòi', url: 'https://thanhnien.vn/yeu-chi-cai-nghe-bai-choi-185250327221525932.htm' }
      ],
      verification: {
        status: 'verified',
        statusText: 'Đã xác minh nguồn UNESCO & báo chí',
        note: 'Hồ sơ ghi danh UNESCO năm 2017 và tư liệu thực hành đã được đối chiếu từ trang chính thức UNESCO và Báo Thanh Niên.'
      }
    },
    {
      id: 'le-hoi-cau-ngu',
      name: 'Lễ hội Cầu ngư',
      shortName: 'Lễ hội Cầu ngư',
      category: 'Lễ hội truyền thống & Tín ngưỡng dân gian',
      recognition: 'Di sản văn hóa phi vật thể quốc gia (tại nhiều vạn chài tiêu biểu)',
      recognitionLevel: 'quoc-gia',
      color: '#1F5666',
      badgeBg: '#E1EEF2',
      image: 'assets/images/cau-ngu-ruoc-le.jpg',
      imageAlt: 'Đoàn rước nghi lễ truyền thống với cờ hội và trống lớn trên bãi biển trong Lễ hội Cầu ngư',
      imageCredit: 'Ảnh tư liệu: VTC News (được trích dẫn trong hồ sơ dự án)',
      secondaryImage: 'assets/images/cau-ngu-doan-thuyen.jpg',
      secondaryImageAlt: 'Đoàn thuyền đánh cá treo cờ Tổ quốc và cờ hội ra khơi trong lễ Nghinh Ông',
      shortSummary: 'Nghi lễ tri ân Cá Ông (Nam Hải Cự Tộc Ngọc Lân Tôn Thần) và khát vọng trời yên biển lặng, tôm cá đầy khoang của ngư dân.',
      space: {
        location: 'Các vạn chài ven biển Gia Lai Đông: Vạn đầm Tam Quan, Vạn Lộ Diêu (Hoài Nhơn), Lăng Ông Nam Hải Vạn đầm Xương Lý (Nhơn Lý, Quy Nhơn)',
        context: 'Diễn ra tại Lăng Ông, bãi biển và vùng biển ven bờ với hai phần rõ rệt: phần Lễ (rước thần, tế lễ, hát bả trạo) và phần Hội (đua thuyền, hát tuồng, trò chơi dân gian).',
        coordinatesText: '13.867° B, 109.286° Đ (Xương Lý) & 14.568° B, 109.071° Đ (Tam Quan)'
      },
      values: [
        'Giá trị tâm linh – cố kết cộng đồng: Gắn kết tình đoàn kết của ngư dân các vạn chài trước mỗi mùa biển mới, thể hiện đạo lý "uống nước nhớ nguồn".',
        'Giá trị nghệ thuật diễn xướng: Nổi bật với nghệ thuật Hát Bả trạo (múa chèo cạn kết hợp xướng ca kể chuyện vượt sóng cứu ngư dân).',
        'Giá trị sinh thái & du lịch biển: Nâng cao ý thức bảo vệ môi trường biển và thu hút du khách tìm hiểu văn hóa vạn chài.'
      ],
      practitioners: 'Ban vạn chài (Ông Vạn, đội tế lễ), đội Bả trạo, các bô lão và cộng đồng ngư dân ven biển Gia Lai Đông.',
      digitalProducts: {
        label: 'Câu chuyện số (Digital Storytelling), phóng sự ảnh & bản đồ vạn đầm',
        items: [
          'Câu chuyện số 4 chặng tái hiện trình tự lễ rước thần, đoàn thuyền ra khơi và hát Bả trạo.',
          'Phóng sự ảnh tư liệu nghi thức tế lễ trên bờ và trên biển.',
          'Bản đồ định vị các vạn chài tiêu biểu kèm thời điểm diễn ra lễ hội.'
        ],
        experienceTab: 'cau-ngu'
      },
      sources: [
        { title: 'Cổng TT Đảng bộ tỉnh Gia Lai — Khai mạc Lễ hội Cầu ngư vạn Lộ Diêu', url: 'https://binhdinh.dcs.vn/vi/web/gialai.dcs.vn/van-hoa-xa-hoi/-/view-content/565313/khai-mac-le-hoi-cau-ngu-van-lo-dieu' },
        { title: 'Tư liệu di sản — Lễ hội Cầu ngư Vạn đầm Tam Quan', url: 'https://dauanviet.io.vn/le-hoi/le-hoi-cau-ngu-tam-quan' },
        { title: 'VTC News — Lễ hội Cầu ngư tại Bình Định: Nét đẹp tâm linh bên sóng nước', url: 'https://vtcnews.vn/le-hoi-cau-ngu-tai-binh-dinh-net-dep-tam-linh-ben-song-nuoc-ar948936.html' }
      ],
      verification: {
        status: 'verified',
        statusText: 'Đã xác minh nguồn địa phương & báo chí',
        note: 'Các địa điểm Vạn Lộ Diêu, Tam Quan, Xương Lý và nghi thức lễ hội đã được đối chiếu từ cổng thông tin tỉnh và VTC News.'
      }
    },
    {
      id: 'tuong-binh-dinh',
      name: 'Nghệ thuật Tuồng Bình Định (Hát Bội)',
      shortName: 'Tuồng Bình Định',
      category: 'Nghệ thuật sân khấu cổ truyền',
      recognition: 'Di sản văn hóa phi vật thể quốc gia',
      recognitionLevel: 'quoc-gia',
      color: '#8C3326',
      badgeBg: '#F6E3DF',
      image: 'assets/images/tuong-binh-dinh.jpg',
      imageAlt: 'Nghệ sĩ Hát bội – Tuồng cổ thực hiện nghệ thuật hóa trang khuôn mặt ước lệ',
      imageCredit: 'Ảnh tư liệu Wikimedia Commons (Florent Chaudemanche, CC BY-SA 4.0)',
      shortSummary: 'Nghệ thuật sân khấu bác học và dân gian đặc sắc gắn với tên tuổi Hậu tổ Đào Tấn, nổi tiếng với nghệ thuật hóa trang mặt nạ ước lệ.',
      space: {
        location: 'Nhà hát Nghệ thuật truyền thống Bình Định (Quy Nhơn) và Khu tưởng niệm Danh nhân văn hóa Đào Tấn (Tuy Phước)',
        context: 'Biểu diễn tại sân khấu nhà hát chuyên nghiệp và các sân đình làng trong dịp lễ hội đầu xuân, giỗ Tổ nghề và lễ hội Cầu ngư.',
        coordinatesText: '13.775° B, 109.229° Đ (Quy Nhơn) & 13.841° B, 109.147° Đ (Tuy Phước)'
      },
      values: [
        'Giá trị văn học & sân khấu: Lưu giữ kho tàng kịch bản kinh điển giàu triết lý trung – hiếu – tiết – nghĩa, tiêu biểu là di sản tuồng Đào Tấn.',
        'Giá trị tạo hình ước lệ: Mỗi nét vẽ, sắc màu mặt nạ (đỏ, trắng mốc, đen, rằn) là một ký hiệu biểu đạt tính cách nhân vật.',
        'Giá trị giáo dục thẩm mỹ: Giúp người trẻ tiếp cận nghệ thuật biểu diễn truyền thống qua các lớp ký hiệu trực quan.'
      ],
      practitioners: 'Nghệ sĩ Nhà hát Tuồng Đào Tấn, các đoàn tuồng không chuyên tại Tuy Phước, An Nhơn và cộng đồng yêu tuồng địa phương.',
      digitalProducts: {
        label: 'Từ điển mặt nạ Tuồng tương tác, hồ sơ nghệ nhân & bản đồ',
        items: [
          'Trình khám phá 5 hệ màu mặt nạ Tuồng ước lệ bằng đồ họa vector tương tác.',
          'Hồ sơ giới thiệu danh nhân Đào Tấn và không gian thưởng thức Tuồng tại Quy Nhơn – Tuy Phước.',
          'Thẻ mã QR định vị điểm di sản (đang tiếp tục bổ sung video ghi hình thực tế có xin phép nghệ sĩ).'
        ],
        experienceTab: 'tuong'
      },
      sources: [
        { title: 'Báo Đại Đoàn Kết — Bình Định giữ Tuồng', url: 'https://daidoanket.vn/binh-dinh-giu-tuong-10266722.html' },
        { title: 'Sở Văn hóa, Thể thao và Du lịch Gia Lai', url: 'https://svhttdl.gialai.gov.vn/' }
      ],
      verification: {
        status: 'verified',
        statusText: 'Đã xác minh nguồn chính thống',
        note: 'Thông tin danh hiệu, nghệ thuật hóa trang và nguồn tư liệu đã được đối chiếu với Báo Đại Đoàn Kết, Sở VHTTDL Gia Lai và tư liệu Wikimedia Commons.'
      }
    },
    {
      id: 'vo-co-truyen',
      name: 'Võ cổ truyền Bình Định',
      shortName: 'Võ cổ truyền',
      category: 'Tri thức dân gian & Nghệ thuật biểu diễn thượng võ',
      recognition: 'Di sản văn hóa phi vật thể quốc gia',
      recognitionLevel: 'quoc-gia',
      color: '#4D5D35',
      badgeBg: '#E9EFE1',
      image: 'assets/images/vo-co-truyen.jpg',
      imageAlt: 'Biểu diễn Võ cổ truyền Bình Định cùng dàn trống trận Tây Sơn tại Bảo tàng Quang Trung',
      imageCredit: 'Ảnh tư liệu Wikimedia Commons (Bùi Thụy Đào Nguyên, CC BY-SA 3.0)',
      shortSummary: 'Di sản thượng võ kết tinh qua lịch sử miền đất Tây Sơn — nơi quy tụ nhiều dòng võ, bài quyền và binh khí trứ danh.',
      space: {
        location: 'Bảo tàng Quang Trung & Quảng trường Tây Sơn; Làng võ An Thái (An Nhơn); các võ đường tại Tuy Phước và Quy Nhơn',
        context: 'Thực hành tại các võ đường gia truyền, lễ hội Đống Đa – Tây Sơn và sự kiện Đêm Võ đài Bình Định.',
        coordinatesText: '13.918° B, 108.913° Đ (Tây Sơn) & 13.889° B, 109.084° Đ (An Thái)'
      },
      values: [
        'Giá trị lịch sử – tinh thần dân tộc: Gắn liền với truyền thống quật khởi của phong trào Tây Sơn và câu ca "Ai về Bình Định mà coi / Con gái Bình Định bỏ roi đi quyền".',
        'Giá trị võ đạo & sức khỏe: Rèn luyện thể chất, bản lĩnh, lòng nhân ái và kỷ luật cho thế hệ trẻ thông qua các bài quyền, binh khí truyền thống.',
        'Giá trị văn hóa – du lịch: Là điểm nhấn đặc sắc trong các hành trình khám phá Tây Sơn, An Nhơn và Đêm Võ đài.'
      ],
      practitioners: 'Các đại võ sư, võ sư các võ đường cổ truyền (An Thái, Thuận Truyền, Tây Sơn...), huấn luyện viên và đông đảo võ sinh học đường.',
      digitalProducts: {
        label: 'Thư viện quyền thuật – binh khí, hồ sơ võ đường & bản đồ',
        items: [
          'Thư viện phân loại các bài quyền thuật và binh khí tiêu biểu (Roi Thuận Truyền, Quyền An Thái, Hùng Kê Quyền...).',
          'Bản đồ định vị vùng đất võ Tây Sơn, An Thái và không gian Đêm Võ đài.',
          'Khung hồ sơ số võ đường (tiếp tục cập nhật phỏng vấn võ sư khi có văn bản đồng thuận).'
        ],
        experienceTab: 'vo-co-truyen'
      },
      sources: [
        { title: 'Trung tâm Võ thuật cổ truyền Gia Lai — Võ cổ truyền Bình Định: Hành trình một di sản', url: 'https://ttvtct.svhttdl.gialai.gov.vn/vi/news/van-hoa-vo-thuat/vo-co-truyen-binh-dinh-hanh-trinh-mot-di-san-181.html' },
        { title: 'Trung tâm Võ thuật cổ truyền Gia Lai — Sưu tầm, bảo tồn hành trình một di sản', url: 'https://ttvtct.svhttdl.gialai.gov.vn/vi/news/suu-tam-bao-ton/hanh-trinh-mot-di-san-vo-co-truyen-binh-dinh-228.html' },
        { title: 'Trung tâm Võ thuật cổ truyền Gia Lai — Sôi động Đêm Võ đài Bình Định tại quảng trường xã Tây Sơn', url: 'https://ttvtct.svhttdl.gialai.gov.vn/vi/news/van-hoa-vo-thuat/soi-dong-dem-vo-dai-binh-dinh-tai-quang-truong-xa-tay-son-380.html' }
      ],
      verification: {
        status: 'verified',
        statusText: 'Đã xác minh nguồn chính thống',
        note: 'Thông tin danh hiệu, bài quyền – binh khí và tư liệu hình ảnh đã được đối chiếu với Trung tâm Võ thuật cổ truyền Gia Lai và tư liệu Wikimedia Commons.'
      }
    }
  ],

  /**
   * 43 điểm ghim công khai trên Bản đồ số Gia Lai Đông
   * Tọa độ lat/lng khớp địa bàn thực tế; đồng thời có tọa độ svgX/svgY (viewBox 800x600) cho bản đồ ngoại tuyến.
   */
  mapPoints: [
    {
      id: 'pt-tam-quan',
      heritageId: 'le-hoi-cau-ngu',
      name: 'Vạn đầm Tam Quan',
      locality: 'Phường Tam Quan, Hoài Nhơn',
      lat: 14.568,
      lng: 109.071,
      svgX: 430,
      svgY: 82,
      image: 'assets/images/cau-ngu-tam-quan.jpg',
      imageAlt: 'Diễn xướng Hát bả trạo trong Lễ hội Cầu ngư tại Vạn đầm Tam Quan',
      summary: 'Không gian tổ chức Lễ hội Cầu ngư truyền thống vùng biển phía Bắc Gia Lai Đông với lễ rước kiệu và hát bả trạo.'
    },
    {
      id: 'pt-lo-dieu',
      heritageId: 'le-hoi-cau-ngu',
      name: 'Vạn chài Lộ Diêu',
      locality: 'Xã Hoài Mỹ, Hoài Nhơn',
      lat: 14.371,
      lng: 109.139,
      svgX: 492,
      svgY: 162,
      image: 'assets/images/cau-ngu-lo-dieu.jpg',
      imageAlt: 'Đội hình chèo bả trạo trong Lễ hội Cầu ngư truyền thống',
      summary: 'Vịnh biển Lộ Diêu nổi tiếng với lễ hội Cầu ngư cầu quốc thái dân an, ngư dân ra khơi thuận buồm xuôi gió.'
    },
    {
      id: 'pt-cau-ngu-my-thang',
      heritageId: 'le-hoi-cau-ngu',
      name: 'Lăng Ông Đầm Vạn — Lễ hội Cầu ngư Mỹ Thắng',
      locality: 'Vùng ven biển xã Mỹ Thắng, Phù Mỹ',
      lat: 14.314,
      lng: 109.146,
      svgX: 502,
      svgY: 205,
      image: 'assets/images/cau-ngu-doan-thuyen.jpg',
      imageAlt: 'Đoàn thuyền rợp cờ trong Lễ hội Cầu ngư vùng biển Mỹ Thắng, Phù Mỹ',
      summary: 'Không gian tổ chức Lễ hội Cầu ngư xã Mỹ Thắng với nghi thức tế lễ Nam Hải, hát múa bả trạo và hội đua thuyền truyền thống.'
    },
    {
      id: 'pt-cau-ngu-xuan-thanh',
      heritageId: 'le-hoi-cau-ngu',
      name: 'Lăng Ông Thạnh Bình Nam — Lễ hội Cầu ngư Xuân Thạnh',
      locality: 'Thôn Xuân Thạnh – Thạnh Bình Nam, xã Mỹ An, Phù Mỹ',
      lat: 14.261,
      lng: 109.162,
      svgX: 521,
      svgY: 232,
      image: 'assets/images/cau-ngu-ruoc-le.jpg',
      imageAlt: 'Đoàn rước nghi lễ trong Lễ hội Cầu ngư Thạnh Bình Nam – Xuân Thạnh',
      summary: 'Diễn ra tại Lăng Ông Nam Hải Thạnh Bình Nam gắn với 3 thôn Xuân Thạnh, Xuân Bình, Xuân Thạnh Nam cùng lễ Nghinh Ông, hát bội và đua thuyền.'
    },
    {
      id: 'pt-phu-gia',
      heritageId: 'non-ngua-phu-gia',
      name: 'Làng nghề nón ngựa Phú Gia',
      locality: 'Xã Xuân An (Cát Tường cũ), Phù Cát',
      lat: 13.992,
      lng: 109.104,
      svgX: 454,
      svgY: 318,
      image: 'assets/images/non-ngua-phu-gia-2.jpg',
      imageAlt: 'Các nghệ nhân làng nghề Phú Gia ngồi chằm nón ngựa bên lũy tre',
      summary: 'Cái nôi của nghề chằm nón ngựa 10 công đoạn — Di sản văn hóa phi vật thể quốc gia năm 2024.'
    },
    {
      id: 'pt-tay-son',
      heritageId: 'vo-co-truyen',
      name: 'Bảo tàng Quang Trung & Quảng trường Tây Sơn',
      locality: 'Xã Tây Sơn',
      lat: 13.918,
      lng: 108.913,
      svgX: 222,
      svgY: 360,
      image: 'assets/images/vo-co-truyen-tay-son.jpg',
      imageAlt: 'Biểu diễn binh khí Võ cổ truyền Bình Định giữa không gian đồi núi Tây Sơn',
      summary: 'Trung tâm văn hóa – lịch sử vùng đất võ Tây Sơn, nơi diễn ra nhiều sự kiện biểu diễn Võ cổ truyền và Đêm Võ đài.'
    },
    {
      id: 'pt-an-thai',
      heritageId: 'vo-co-truyen',
      name: 'Làng võ cổ truyền An Thái',
      locality: 'Xã Nhơn Phúc, An Nhơn',
      lat: 13.889,
      lng: 109.084,
      svgX: 422,
      svgY: 378,
      image: 'assets/images/vo-co-truyen-an-thai.png',
      imageAlt: 'Màn đối luyện Võ cổ truyền Bình Định bên tháp cổ Chăm Pa',
      summary: 'Vùng đất nổi danh với câu ca "Roi Thuận Truyền, quyền An Thái", lưu giữ nhiều bài quyền cổ đặc sắc.'
    },
    {
      id: 'pt-vo-phan-tho',
      heritageId: 'vo-co-truyen',
      name: 'Võ đường Phan Thọ',
      locality: 'Xã Bình Nghi, Tây Sơn (cơ sở 39 Huỳnh Tịnh Của, Quy Nhơn Đông)',
      lat: 13.932,
      lng: 108.965,
      svgX: 295,
      svgY: 350,
      image: 'assets/images/vo-co-truyen-3.jpg',
      imageAlt: 'Biểu diễn kỹ thuật roi – côn Võ cổ truyền tại Võ đường Phan Thọ',
      summary: 'Võ đường danh tiếng gắn với cố đại võ sư Phan Thọ tại Bình Nghi, Tây Sơn, lưu truyền nhiều bài quyền và binh khí cổ truyền.'
    },
    {
      id: 'pt-vo-ho-nganh',
      heritageId: 'vo-co-truyen',
      name: 'Võ đường Hồ Ngạnh (Võ sư Hồ Sừng)',
      locality: 'Thôn Hòa Mỹ, xã Bình Thuận, Tây Sơn',
      lat: 13.952,
      lng: 108.998,
      svgX: 332,
      svgY: 334,
      image: 'assets/images/vo-co-truyen-5.jpg',
      imageAlt: 'Đối luyện roi – thương Võ cổ truyền vùng đất Thuận Truyền – Hòa Mỹ',
      summary: 'Dòng võ gia truyền nổi tiếng vùng Thuận Truyền – Hòa Mỹ (Tây Sơn), nổi bật với kỹ thuật roi, đao và quyền pháp cổ truyền.'
    },
    {
      id: 'pt-vo-phi-long-vinh',
      heritageId: 'vo-co-truyen',
      name: 'Võ đường Phi Long Vịnh',
      locality: 'Thôn Thọ Nghĩa, xã Phước Nghĩa & vùng Phước Sơn, Tuy Phước',
      lat: 13.848,
      lng: 109.156,
      svgX: 512,
      svgY: 412,
      image: 'assets/images/vo-co-truyen-2.jpg',
      imageAlt: 'Biểu diễn bài kiếm Võ cổ truyền tại Võ đường Phi Long Vịnh',
      summary: 'Võ đường tiêu biểu tại huyện Tuy Phước, đào tạo nhiều thế hệ võ sinh và tham gia biểu diễn tại các kỳ liên hoan võ cổ truyền.'
    },
    {
      id: 'pt-vo-chua-long-phuoc',
      heritageId: 'vo-co-truyen',
      name: 'Võ đường Chùa Long Phước (Long Phước Tự)',
      locality: 'Thôn Tân Thuận, xã Phước Thuận, Tuy Phước',
      lat: 13.838,
      lng: 109.188,
      svgX: 548,
      svgY: 448,
      image: 'assets/images/vo-co-truyen-4.jpg',
      imageAlt: 'Nghi thức bái tổ và đối luyện côn Võ cổ truyền tại Chùa Long Phước',
      summary: 'Ngôi chùa võ nổi tiếng tại Phước Thuận (Tuy Phước), nơi kết hợp tu học thiền môn và truyền dạy võ cổ truyền Bình Định cho thanh thiếu niên và bạn bè quốc tế.'
    },
    {
      id: 'pt-vo-le-xuan-canh',
      heritageId: 'vo-co-truyen',
      name: 'Võ đường Lê Xuân Cảnh',
      locality: 'Khu vực Cẩm Văn, phường Nhơn Hưng, An Nhơn (An Nhơn Đông)',
      lat: 13.906,
      lng: 109.104,
      svgX: 438,
      svgY: 364,
      image: 'assets/images/vo-co-truyen-1.jpg',
      imageAlt: 'Biểu diễn bài song phiến Võ cổ truyền tại Võ đường Lê Xuân Cảnh',
      summary: 'Võ đường truyền thống tại khu vực Cẩm Văn, Nhơn Hưng (An Nhơn), góp phần gìn giữ và truyền lửa võ đạo đất Bình Định.'
    },
    {
      id: 'pt-xuong-ly',
      heritageId: 'le-hoi-cau-ngu',
      name: 'Lăng Ông Nam Hải — Lễ hội Cầu ngư Nhơn Lý (Vạn đầm Xương Lý)',
      locality: 'Xã Nhơn Lý, bán đảo Phương Mai',
      lat: 13.867,
      lng: 109.286,
      svgX: 656,
      svgY: 392,
      image: 'assets/images/cau-ngu-xuong-ly.jpg',
      imageAlt: 'Toàn cảnh Lễ hội Cầu ngư truyền thống trên bãi biển Vạn đầm Xương Lý, Nhơn Lý',
      summary: 'Di tích tín ngưỡng ven biển nơi ngư dân bán đảo Phương Mai tổ chức lễ Nghinh Ông và diễn xướng bả trạo hàng năm.'
    },
    {
      id: 'pt-cau-ngu-hung-luong',
      heritageId: 'le-hoi-cau-ngu',
      name: 'Vạn đầm Hưng Lương',
      locality: 'Khu vực Lý Hưng, phường Quy Nhơn Đông',
      lat: 13.892,
      lng: 109.282,
      svgX: 650,
      svgY: 368,
      image: 'assets/images/cau-ngu-hung-luong.jpg',
      imageAlt: 'Diễn xướng hát bả trạo trong Lễ hội Cầu ngư Vạn đầm Hưng Lương',
      summary: 'Có lăng Ông cổ kính lập từ cuối thế kỷ XVIII – đầu thế kỷ XIX (lưu giữ 6 sắc phong triều Nguyễn); lễ hội cầu ngư diễn ra vào khoảng mùng 10 tháng 5 Âm lịch với nghi thức tế thần Nam Hải và hát bả trạo.'
    },
    {
      id: 'pt-cau-ngu-an-quang',
      heritageId: 'le-hoi-cau-ngu',
      name: 'Vạn đầm An Quang',
      locality: 'Khu vực An Quang, xã Đề Gi',
      lat: 14.126,
      lng: 109.204,
      svgX: 570,
      svgY: 288,
      image: 'assets/images/cau-ngu-an-quang.jpg',
      imageAlt: 'Không gian Lễ hội Cầu ngư vùng đầm và cửa biển An Quang, Đề Gi',
      summary: 'Cư dân ven đầm và cửa biển tổ chức lễ hội cầu ngư định kỳ vào mùng 10 tháng 4 Âm lịch hằng năm tại lăng Ông địa phương để cầu trời êm biển lặng, tôm cá đầy khoang.'
    },
    {
      id: 'pt-cau-ngu-bai-xep',
      heritageId: 'le-hoi-cau-ngu',
      name: 'Làng chài Bãi Xép',
      locality: 'Phường Quy Nhơn Nam',
      lat: 13.708,
      lng: 109.217,
      svgX: 560,
      svgY: 540,
      image: 'assets/images/cau-ngu-bai-xep.jpg',
      imageAlt: 'Không gian làng chài ven biển Bãi Xép, Quy Nhơn Nam',
      summary: 'Xóm chài nhỏ nép mình bên ghềnh đá ven biển, vẫn giữ lăng thờ cá Ông cùng nghi thức cúng tế cầu ngư gọn nhẹ, trang nghiêm trước mùa ra khơi.'
    },
    {
      id: 'pt-cau-ngu-hai-minh',
      heritageId: 'le-hoi-cau-ngu',
      name: 'Làng chài Hải Minh',
      locality: 'Phường Quy Nhơn',
      lat: 13.768,
      lng: 109.258,
      svgX: 626,
      svgY: 500,
      image: 'assets/images/cau-ngu-hai-minh.jpg',
      imageAlt: 'Nghi thức cúng lễ truyền thống tại làng chài Hải Minh, Quy Nhơn',
      summary: 'Nằm dọc sườn núi bán đảo đối diện khu vực cảng biển, ngư dân duy trì tục cúng lễ tại lăng Ông của làng theo lệ cổ truyền để cầu bình an cho các chuyến biển.'
    },
    {
      id: 'pt-cau-ngu-thien-chanh',
      heritageId: 'le-hoi-cau-ngu',
      name: 'Vạn chài Thiện Chánh',
      locality: 'Khu vực Tam Quan Bắc, Hoài Nhơn',
      lat: 14.558,
      lng: 109.052,
      svgX: 394,
      svgY: 64,
      image: 'assets/images/cau-ngu-thien-chanh.jpg',
      imageAlt: 'Lễ cúng tế thần Nam Hải tại Vạn chài Thiện Chánh, Tam Quan Bắc',
      summary: 'Cộng đồng ngư dân có lăng Ông riêng của vạn, hằng năm đều tổ chức lễ cúng tế thần Nam Hải quy mô nhỏ trước mỗi vụ đánh bắt chính.'
    },
    {
      id: 'pt-dao-tan',
      heritageId: 'tuong-binh-dinh',
      name: 'Khu tưởng niệm Danh nhân Đào Tấn',
      locality: 'Xã Phước Nghĩa, Tuy Phước',
      lat: 13.841,
      lng: 109.147,
      svgX: 492,
      svgY: 416,
      image: 'assets/images/tuong-dao-tan.jpg',
      imageAlt: 'Nghệ sĩ Tuồng Bình Định biểu diễn với mặt nạ hóa trang ước lệ',
      summary: 'Không gian tưởng niệm Hậu tổ nghệ thuật Tuồng Đào Tấn — người có công lớn hoàn thiện nghệ thuật Hát Bội.'
    },
    {
      id: 'pt-bai-choi-tuy-phuoc',
      heritageId: 'bai-choi',
      name: 'Không gian thực hành Bài chòi Tuy Phước',
      locality: 'Thị trấn Tuy Phước',
      lat: 13.829,
      lng: 109.163,
      svgX: 526,
      svgY: 432,
      image: 'assets/images/bai-choi-nghe-nhan.jpg',
      imageAlt: 'Nghệ nhân Bài chòi trình diễn hô thai trong không gian sinh hoạt cộng đồng',
      videoId: '9msrfZ6lRbc',
      videoUrl: 'https://youtube.com/shorts/9msrfZ6lRbc?si=0engj4KehiVD8hqf',
      videoTitle: 'Video hô thai & không gian Bài chòi Tuy Phước',
      summary: 'Địa bàn có nhiều câu lạc bộ Bài chòi cộng đồng duy trì hội chơi xuân và truyền dạy cho thế hệ trẻ.'
    },
    {
      id: 'pt-nha-hat-tuong',
      heritageId: 'tuong-binh-dinh',
      name: 'Nhà hát Nghệ thuật truyền thống Bình Định',
      locality: 'Trung tâm Quy Nhơn',
      lat: 13.775,
      lng: 109.229,
      svgX: 590,
      svgY: 472,
      image: 'assets/images/tuong-binh-dinh.jpg',
      imageAlt: 'Nghệ sĩ Tuồng hóa trang khuôn mặt tại Nhà hát Nghệ thuật truyền thống',
      summary: 'Đơn vị bảo tồn và trình diễn chuyên nghiệp các vở Tuồng cổ điển cùng nghệ thuật Bài chòi dân gian.'
    },
    {
      id: 'pt-tuong-tran-quang-dieu',
      heritageId: 'tuong-binh-dinh',
      name: 'Đoàn hát bội Trần Quang Diệu & Đoàn Sao Mai',
      locality: 'Phường Trần Quang Diệu & Bùi Thị Xuân, Quy Nhơn',
      lat: 13.791,
      lng: 109.142,
      svgX: 498,
      svgY: 492,
      image: 'assets/images/tuong-1.jpg',
      imageAlt: 'Biểu diễn hát bội quần chúng tại cửa ngõ Tây Nam Quy Nhơn',
      summary: 'Vùng cửa ngõ phía Tây Nam Quy Nhơn duy trì phong trào hát bội quần chúng sôi nổi với Đoàn nghệ thuật hát bội Trần Quang Diệu và Đoàn Sao Mai.'
    },
    {
      id: 'pt-tuong-nhon-hai',
      heritageId: 'tuong-binh-dinh',
      name: 'Không gian diễn xướng Tuồng làng biển Nhơn Hải',
      locality: 'Xã Nhơn Hải, bán đảo Phương Mai, Quy Nhơn',
      lat: 13.767,
      lng: 109.291,
      svgX: 668,
      svgY: 506,
      image: 'assets/images/tuong-2.jpg',
      imageAlt: 'Nghệ thuật Tuồng biểu diễn dịp lễ hội làng biển Nhơn Hải',
      summary: 'Tuồng hiện diện đậm nét trong không gian diễn xướng lễ hội tại lăng Ông Nam Hải và đình làng Nhơn Hải mỗi dịp cúng cầu ngư đầu năm.'
    },
    {
      id: 'pt-tuong-nhon-hung',
      heritageId: 'tuong-binh-dinh',
      name: 'Đoàn tuồng Nhơn Hưng & cụm gánh hát bội An Nhơn',
      locality: 'Phường Nhơn Hưng, An Nhơn',
      lat: 13.898,
      lng: 109.115,
      svgX: 446,
      svgY: 382,
      image: 'assets/images/tuong-3.jpg',
      imageAlt: 'Gánh hát bội dân gian Nhơn Hưng – An Nhơn biểu diễn lễ kỳ yên',
      summary: '"Thủ phủ" của các gánh tuồng không chuyên (Đoàn tuồng Nhơn Hưng — giải Nhất Liên hoan tuồng không chuyên tỉnh, cùng các đoàn An Nhơn, An Nhơn 2) chuyên lưu diễn cúng đình, lễ kỳ yên.'
    },
    {
      id: 'pt-tuong-ngo-may',
      heritageId: 'tuong-binh-dinh',
      name: 'Đoàn tuồng Ngô Mây',
      locality: 'Thị trấn Ngô Mây, Phù Cát',
      lat: 13.995,
      lng: 109.057,
      svgX: 392,
      svgY: 316,
      image: 'assets/images/tuong-4.jpg',
      imageAlt: 'Sinh hoạt nghệ thuật Tuồng tại thị trấn Ngô Mây, Phù Cát',
      summary: 'Trung tâm phong trào tuồng tại Phù Cát với Đoàn tuồng Ngô Mây gắn bó mật thiết cùng sinh hoạt văn hóa làng xã và các lễ hội truyền thống.'
    },
    {
      id: 'pt-tuong-cat-tien',
      heritageId: 'tuong-binh-dinh',
      name: 'Đoàn nghệ thuật Ánh Dương — Cát Tiến',
      locality: 'Xã Cát Tiến, phía Đông Phù Cát',
      lat: 13.960,
      lng: 109.249,
      svgX: 616,
      svgY: 340,
      image: 'assets/images/tuong-5.jpg',
      imageAlt: 'Biểu diễn tuồng không chuyên tại vùng đồng bằng ven biển Cát Tiến',
      summary: 'Đoàn nghệ thuật không chuyên Ánh Dương khu vực Cát Tiến góp phần duy trì nghệ thuật tuồng trong các lễ hội truyền thống vùng đồng bằng ven biển Đông Phù Cát.'
    },
    {
      id: 'pt-tuong-phu-phong',
      heritageId: 'tuong-binh-dinh',
      name: 'Đoàn hát bội Sông Kôn — Phú Phong',
      locality: 'Thị trấn Phú Phong, Tây Sơn',
      lat: 13.917,
      lng: 108.923,
      svgX: 248,
      svgY: 374,
      image: 'assets/images/tuong-6.jpg',
      imageAlt: 'Vũ đạo Tuồng giao thoa võ cổ truyền tại vùng trung du Tây Sơn',
      summary: 'Phong trào tuồng quanh khu vực Phú Phong, Sông Kôn (Đoàn hát bội Sông Kôn) thể hiện rõ nét sự giao thoa giữa vũ đạo sân khấu với bộ pháp, bài quyền và binh khí võ cổ truyền Bình Định.'
    },
    {
      id: 'pt-tuong-hoai-nhon',
      heritageId: 'tuong-binh-dinh',
      name: 'Đoàn nghệ thuật hát bội Hoài Nhơn',
      locality: 'Phường Bồng Sơn – Hoài Thanh, Hoài Nhơn',
      lat: 14.443,
      lng: 108.992,
      svgX: 326,
      svgY: 146,
      image: 'assets/images/tuong-7.jpg',
      imageAlt: 'Đoàn nghệ thuật hát bội Hoài Nhơn và các CLB tuồng địa phương',
      summary: 'Duy trì bản sắc qua Đoàn nghệ thuật hát bội Hoài Nhơn cùng các CLB tuồng khu vực Tam Quan, Bồng Sơn, Hoài Thanh và thường xuyên lưu diễn hát chầu dịp lễ hội vùng biển phía Bắc.'
    },
    {
      id: 'pt-quang-truong-qn',
      heritageId: 'bai-choi',
      name: 'Hội Bài chòi Quảng trường Nguyễn Tất Thành',
      locality: 'Trung tâm Quy Nhơn',
      lat: 13.767,
      lng: 109.225,
      svgX: 570,
      svgY: 504,
      image: 'assets/images/bai-choi-quy-nhon.jpg',
      imageAlt: 'Sân khấu trình diễn nghệ thuật truyền thống tại Quảng trường Nguyễn Tất Thành, Quy Nhơn',
      videoId: 'z2WHqs0P77s',
      videoUrl: 'https://youtube.com/shorts/z2WHqs0P77s?si=OurdhVl1QTwMg2TW',
      videoTitle: 'Video không khí hội Bài chòi Quy Nhơn',
      summary: 'Không gian văn hóa cộng đồng ven biển Quy Nhơn, nơi thường xuyên dựng chòi tre tổ chức hội Bài chòi phục vụ người dân và du khách.'
    },
    {
      id: 'pt-bai-choi-nhon-ly',
      heritageId: 'bai-choi',
      name: 'Không gian Bài chòi Đầm Thị Nại – Nhơn Lý',
      locality: 'Khu vực Đầm Thị Nại – Nhơn Lý, Quy Nhơn',
      lat: 13.845,
      lng: 109.268,
      svgX: 642,
      svgY: 446,
      image: 'assets/images/bai-choi-quan-bai.jpg',
      imageAlt: 'Các thẻ bài chòi gỗ treo đèn lồng trong không gian sinh hoạt buổi tối',
      videoId: '1oC86UNJ5h4',
      videoUrl: 'https://www.youtube.com/shorts/1oC86UNJ5h4?feature=share',
      videoTitle: 'Video diễn xướng Bài chòi vùng ven biển – đầm phá',
      summary: 'Không gian sinh hoạt Bài chòi vùng ven biển và đầm phá Thị Nại – Nhơn Lý gắn với đời sống ngư dân và du lịch cộng đồng.'
    },
    {
      id: 'pt-bai-choi-nuoc-man',
      heritageId: 'bai-choi',
      name: 'Không gian Bài chòi Cảng Thị Nước Mặn – Chùa Bà',
      locality: 'Vùng Cảng Thị Nước Mặn, xã Phước Quang, Tuy Phước',
      lat: 13.876,
      lng: 109.195,
      svgX: 562,
      svgY: 404,
      image: 'assets/images/bai-choi-le-hoi.jpg',
      imageAlt: 'Không gian lễ hội Bài chòi tại vùng di tích Cảng Thị Nước Mặn – Chùa Bà',
      summary: 'Điểm tụ hội Bài chòi dân gian gắn với không gian di tích Cảng Thị Nước Mặn và lễ hội Chùa Bà vùng đầm phá Tuy Phước.'
    },
    {
      id: 'pt-bai-choi-hoai-nhon',
      heritageId: 'bai-choi',
      name: 'Điểm Bài chòi ven biển Hoài Nhơn',
      locality: 'Vùng ven biển thị xã Hoài Nhơn',
      lat: 14.482,
      lng: 109.062,
      svgX: 406,
      svgY: 132,
      image: 'assets/images/bai-choi-ong-the.jpg',
      imageAlt: 'Anh hiệu cầm ống thẻ bài tre hô thai trong hội Bài chòi Hoài Nhơn',
      summary: 'Hoạt động hô hát Bài chòi vùng ven biển Hoài Nhơn, kết nối sinh hoạt văn hóa ngư dân phía Bắc Gia Lai Đông.'
    },
    {
      id: 'pt-bai-choi-phu-my',
      heritageId: 'bai-choi',
      name: 'Không gian Bài chòi ven biển Phù Mỹ',
      locality: 'Vùng ven biển huyện Phù Mỹ',
      lat: 14.235,
      lng: 109.162,
      svgX: 521,
      svgY: 256,
      image: 'assets/images/bai-choi-2.jpg',
      imageAlt: 'Nghệ nhân diễn xướng Bài chòi dân gian tại Phù Mỹ',
      summary: 'Sinh hoạt Bài chòi vùng đầm Trà Ổ và dải ven biển Phù Mỹ trong các dịp lễ hội dân gian đầu xuân.'
    },
    {
      id: 'pt-bai-choi-phu-cat-bien',
      heritageId: 'bai-choi',
      name: 'Điểm Bài chòi ven biển Phù Cát',
      locality: 'Vùng ven biển huyện Phù Cát',
      lat: 14.035,
      lng: 109.192,
      svgX: 556,
      svgY: 344,
      image: 'assets/images/bai-choi-3.jpg',
      imageAlt: 'Sinh hoạt Bài chòi dân gian vùng ven biển Phù Cát',
      summary: 'Không gian diễn xướng Bài chòi tại các xã ven biển Phù Cát, giao thoa giữa văn hóa biển và làng nghề truyền thống.'
    },
    {
      id: 'pt-bai-choi-an-nhon',
      heritageId: 'bai-choi',
      name: 'Không gian Bài chòi vùng đồng bằng An Nhơn',
      locality: 'Thị xã An Nhơn',
      lat: 13.888,
      lng: 109.112,
      svgX: 398,
      svgY: 432,
      image: 'assets/images/bai-choi-lien-hoan.jpg',
      imageAlt: 'Liên hoan các Câu lạc bộ Bài chòi tỉnh Bình Định tại An Nhơn',
      videoId: 'RKzlk8iTd74',
      videoUrl: 'https://youtu.be/RKzlk8iTd74',
      videoTitle: 'Video liên hoan & trình diễn Bài chòi vùng đồng bằng',
      summary: 'Hoạt động Bài chòi lan tỏa tại các khu dân cư vùng đồng bằng An Nhơn, gắn kết sinh hoạt cộng đồng và di sản thành cổ.'
    },
    {
      id: 'pt-bai-choi-tay-son',
      heritageId: 'bai-choi',
      name: 'Không gian Bài chòi bán sơn địa Tây Sơn',
      locality: 'Vùng bán sơn địa huyện Tây Sơn',
      lat: 13.928,
      lng: 108.942,
      svgX: 274,
      svgY: 398,
      image: 'assets/images/bai-choi-hoi-xuan.jpg',
      imageAlt: 'Hội đánh Bài chòi đầu xuân với chòi tre lợp lá tại Tây Sơn',
      videoId: 'xW22WaszyHY',
      videoUrl: 'https://youtu.be/xW22WaszyHY',
      videoTitle: 'Video hội Bài chòi dân gian & câu thai truyền thống',
      summary: 'Không gian thực hành Bài chòi vùng bán sơn địa Tây Sơn, hòa quyện cùng truyền thống văn hóa – thượng võ địa phương.'
    },
    {
      id: 'pt-bai-choi-hoai-an',
      heritageId: 'bai-choi',
      name: 'Điểm Bài chòi trung du – miền núi Hoài Ân',
      locality: 'Huyện Hoài Ân',
      lat: 14.370,
      lng: 108.905,
      svgX: 226,
      svgY: 191,
      image: 'assets/images/bai-choi-5.jpg',
      imageAlt: 'Sinh hoạt hô thai Bài chòi tại vùng trung du – miền núi Hoài Ân',
      summary: 'Điểm hiện diện của nghệ thuật Bài chòi tại vùng trung du và miền núi Hoài Ân, phục vụ sinh hoạt văn hóa cộng đồng.'
    },
    {
      id: 'pt-bai-choi-an-lao',
      heritageId: 'bai-choi',
      name: 'Điểm Bài chòi miền núi An Lão',
      locality: 'Huyện An Lão',
      lat: 14.558,
      lng: 108.902,
      svgX: 222,
      svgY: 92,
      image: 'assets/images/bai-choi-6.jpg',
      imageAlt: 'Không gian giao lưu Bài chòi tại khu vực miền núi An Lão',
      summary: 'Không gian giao lưu Bài chòi tại khu vực miền núi phía Bắc An Lão, góp phần lan tỏa di sản UNESCO đến vùng cao.'
    },
    {
      id: 'pt-bai-choi-trung-du',
      heritageId: 'bai-choi',
      name: 'Cụm Bài chòi các xã trung du (Hoài Nhơn – Phù Mỹ – Phù Cát)',
      locality: 'Vùng trung du Hoài Nhơn, Phù Mỹ, Phù Cát cũ',
      lat: 14.165,
      lng: 109.028,
      svgX: 356,
      svgY: 294,
      image: 'assets/images/bai-choi-7.jpg',
      imageAlt: 'Nghệ nhân Bài chòi giao lưu tại các xã trung du',
      summary: 'Mạng lưới điểm sinh hoạt Bài chòi tại các xã trung du thuộc Hoài Nhơn, Phù Mỹ và Phù Cát cũ, kết nối miền núi với đồng bằng.'
    },
    {
      id: 'pt-bai-choi-nhon-hai',
      heritageId: 'bai-choi',
      name: 'CLB Bài chòi Nhơn Hải (Bãi biển khu phố Hải Nam)',
      locality: 'Phường Quy Nhơn Đông (khu vực Nhơn Hải)',
      lat: 13.768,
      lng: 109.288,
      svgX: 662,
      svgY: 518,
      image: 'assets/images/bai-choi-8.jpg',
      imageAlt: 'Đêm hội hô hát Bài chòi ven biển tại làng biển Nhơn Hải',
      summary: 'Không gian bài chòi gắn với sinh hoạt văn hóa làng biển tại bãi biển khu phố Hải Nam và CLB Bài chòi Nhơn Hải, thường tổ chức các đêm hội hô hát ven biển sôi nổi.'
    },
    {
      id: 'pt-bai-choi-quy-nhon-bac',
      heritageId: 'bai-choi',
      name: 'CLB Bài chòi học đường & cộng đồng Quy Nhơn Bắc',
      locality: 'Phường Quy Nhơn Bắc',
      lat: 13.805,
      lng: 109.205,
      svgX: 545,
      svgY: 468,
      image: 'assets/images/bai-choi-9.jpg',
      imageAlt: 'Phong trào Bài chòi học đường và giao lưu cộng đồng tại Quy Nhơn Bắc',
      summary: 'Duy trì phong trào bài chòi học đường và giao lưu cộng đồng thông qua các câu lạc bộ dân ca – hô hát bài chòi tại phường Quy Nhơn Bắc.'
    },
    {
      id: 'pt-bai-choi-tam-quan-bong-son',
      heritageId: 'bai-choi',
      name: 'Mạng lưới CLB Bài chòi cổ Tam Quan – Bồng Sơn',
      locality: 'Khu vực Tam Quan, Tam Quan Bắc & Bồng Sơn, Hoài Nhơn',
      lat: 14.528,
      lng: 109.048,
      svgX: 392,
      svgY: 96,
      image: 'assets/images/bai-choi-10.jpg',
      imageAlt: 'Sinh hoạt CLB Bài chòi cổ tại hội quán cộng đồng và trường học Hoài Nhơn',
      summary: 'Vùng đất "cái nôi" của Bài chòi cổ với mạng lưới CLB hoạt động bền bỉ từ các hội quán cộng đồng đến hệ thống trường THCS khu vực Tam Quan, Tam Quan Bắc và Bồng Sơn.'
    },
    {
      id: 'pt-bai-choi-vinh-thanh',
      heritageId: 'bai-choi',
      name: 'CLB Bài chòi dân gian Vĩnh Thạnh',
      locality: 'Huyện Vĩnh Thạnh',
      lat: 14.100,
      lng: 108.783,
      svgX: 112,
      svgY: 280,
      image: 'assets/images/bai-choi-11.jpg',
      imageAlt: 'Hoạt động CLB Bài chòi dân gian cấp cơ sở tại Vĩnh Thạnh',
      summary: 'Duy trì các CLB bài chòi dân gian cấp cơ sở tại Vĩnh Thạnh, tham gia biểu diễn định kỳ và giao lưu liên hoan toàn tỉnh.'
    }
  ],

  /**
   * 10 công đoạn chằm nón ngựa Phú Gia
   */
  craftSteps: [
    {
      step: 1,
      title: 'Chọn và xử lý tre làm khung mê',
      group: 'Tạo khung',
      detail: 'Nghệ nhân chọn cây tre bánh tẻ đủ độ dẻo, ngâm nước để chống mối mọt, sau đó chẻ thành từng nan mỏng đều nhau.',
      tip: 'Độ đàn hồi của tre quyết định dáng chóp cân đối và tuổi thọ nhiều năm của chiếc nón.'
    },
    {
      step: 2,
      title: 'Vót vành nón tròn đều',
      group: 'Tạo khung',
      detail: 'Vành nón được uốn tròn chuẩn xác theo nhiều vòng từ nhỏ đến lớn; vành cái ngoài cùng phải thật cứng cáp.',
      tip: 'Thường có khoảng 12–16 vành tre xếp tầng từ đỉnh chóp xuống biên nón.'
    },
    {
      step: 3,
      title: 'Đan sườn mê (nan tre mắt cáo)',
      group: 'Tạo khung',
      detail: 'Khác với nón lá thông thường, nón ngựa Phú Gia có lớp khung sườn đan bằng nan tre đan kín gọi là "mê nón" tạo độ bền chắc.',
      tip: 'Đây là đặc điểm nhận diện nổi bật giúp nón chịu được nắng gió khi cưỡi ngựa.'
    },
    {
      step: 4,
      title: 'Chuẩn bị lá kè và mo nang',
      group: 'Kết lá',
      detail: 'Lá kè được chọn lọc, phơi sương và là phẳng bằng bàn ủi nóng cho đến khi đạt sắc trắng ngà mịn màng; lớp giữa lót mo tre/lá khô.',
      tip: 'Lá kè không được rách hay ngả ố để bề mặt nón sáng và chống thấm nước tốt.'
    },
    {
      step: 5,
      title: 'Lợp lá lên khuôn chóp',
      group: 'Kết lá',
      detail: 'Các lớp lá kè được xếp khéo léo lên khung mê theo hình nón, căn chỉnh thẳng mép để không lộ đường nối thô.',
      tip: 'Lớp ngoài cùng dùng những lá đẹp nhất, bản đều nhau.'
    },
    {
      step: 6,
      title: 'Thêu hoa văn rồng, phượng, chữ Thọ',
      group: 'Trang trí',
      detail: 'Nghệ nhân thêu chỉ màu nổi bật các họa tiết tứ linh, hoa mai, chữ Thọ hoặc hoa văn truyền thống lên mặt ngoài hoặc mặt trong nón.',
      tip: 'Hoa văn vừa mang ý nghĩa chúc phúc vừa khẳng định tay nghề tinh hoa của thợ Phú Gia.'
    },
    {
      step: 7,
      title: 'Chằm nón bằng dây cước/mây mảnh',
      group: 'Hoàn thiện',
      detail: 'Dùng kim dài và sợi mảnh khâu từng mũi đều tăm tắp giữ chặt lớp lá, khung mê và các vòng vành.',
      tip: 'Mũi kim phải giấu khéo để đường chằm thẳng hàng từ chóp xuống vành.'
    },
    {
      step: 8,
      title: 'Cạp vành ngoài chắc chắn',
      group: 'Hoàn thiện',
      detail: 'Bo viền ngoài cùng bằng sợi mây hoặc dây nhựa dẻo truyền thống giúp mép nón không bị tưa khi va chạm.',
      tip: 'Công đoạn này đòi hỏi lực tay đều để vòng nón không bị méo.'
    },
    {
      step: 9,
      title: 'Quét dầu thông tạo độ bóng chống thấm',
      group: 'Hoàn thiện',
      detail: 'Phủ một lớp dầu bóng tự nhiên giúp bề mặt lá kè ánh vàng nhẹ, chống mưa nắng và tăng độ bền hàng chục năm.',
      tip: 'Sau khi quét dầu, nón được phơi nơi nắng nhẹ thoáng gió.'
    },
    {
      step: 10,
      title: 'Gắn chụp bạc hoặc chụp đồng trên đỉnh',
      group: 'Hoàn thiện',
      detail: 'Đỉnh nón gắn chóp kim loại chạm khắc hoa văn (chụp bạc hoặc đồng thau) kèm quai lụa, hoàn chỉnh dáng vẻ uy nghi.',
      tip: 'Chụp đỉnh là dấu ấn sang trọng phân biệt nón ngựa với nón lá sinh hoạt thường ngày.'
    }
  ],

  /**
   * 12 quân bài Bài chòi kèm câu thai dân gian ngắn và ý nghĩa
   */
  baiChoiCards: [
    {
      id: 'nhut-tro',
      name: 'Nhứt Trò',
      suit: 'Phố',
      symbol: '🎓',
      verse: 'Sáng đèn anh học chữ Nho / Mai sau đỗ đạt khỏi lo đói nghèo.',
      meaning: 'Khuyên răn tinh thần hiếu học, trọng chữ nghĩa của người dân vùng đất học.'
    },
    {
      id: 'nhi-ngheo',
      name: 'Nhì Nghèo',
      suit: 'Chì',
      symbol: '🌾',
      verse: 'Nghèo mà giữ lấy nghĩa nhân / Còn hơn giàu có bất phân phải quấy.',
      meaning: 'Đề cao nhân cách thanh sạch, sống có trước có sau dù hoàn cảnh khó khăn.'
    },
    {
      id: 'ba-bung',
      name: 'Ba Bụng',
      suit: 'Yêu',
      symbol: '🥁',
      verse: 'Làm người ăn ở thật thà / Đừng nên ba bụng mà ra phụ tình.',
      meaning: 'Lời nhắc khéo về sự chân thành trong tình cảm gia đình và bạn bè.'
    },
    {
      id: 'tu-cang',
      name: 'Tứ Cẳng',
      suit: 'Phố',
      symbol: '🐎',
      verse: 'Ngựa ô bốn cẳng chạy dài / Đường xa mới biết sức tài trượng phu.',
      meaning: 'Ca ngợi sự bền bỉ, dẻo dai vượt qua thử thách.'
    },
    {
      id: 'ngu-truot',
      name: 'Ngũ Trượt',
      suit: 'Chì',
      symbol: '🎋',
      verse: 'Bước đi ngó trước nhìn sau / Kẻo mà trượt ngã biết đâu mà lần.',
      meaning: 'Dặn dò sự cẩn trọng trong lời ăn tiếng nói và hành động.'
    },
    {
      id: 'luc-chang',
      name: 'Lục Chạng',
      suit: 'Yêu',
      symbol: '🏮',
      verse: 'Chạng vạng ngọn đèn trước sân / Nghe tiếng trống hội bước chân tìm về.',
      meaning: 'Gợi không khí ấm áp sum vầy của làng quê khi vào đêm hội.'
    },
    {
      id: 'that-lieu',
      name: 'Thất Liễu',
      suit: 'Phố',
      symbol: '🌿',
      verse: 'Liễu xanh rủ bóng bên đầm / Gió đưa man mác âm thầm nhớ quê.',
      meaning: 'Nỗi nhớ quê hương tha thiết của người đi xa.'
    },
    {
      id: 'bat-bong',
      name: 'Bát Bồng',
      suit: 'Chì',
      symbol: '🏺',
      verse: 'Mẹ bồng con nhỏ qua cầu / Mưa bay gió táp chẳng sầu chẳng than.',
      meaning: 'Tôn vinh đức hy sinh và tình mẫu tử bao la.'
    },
    {
      id: 'cuu-chua',
      name: 'Cửu Chùa',
      suit: 'Yêu',
      symbol: '🛕',
      verse: 'Chuông chùa ngân vọng sớm mai / Cầu cho mưa thuận gió hòa khắp nơi.',
      meaning: 'Ước nguyện bình an, mùa màng tươi tốt của cộng đồng.'
    },
    {
      id: 'bach-hue',
      name: 'Bạch Huê',
      suit: 'Phố',
      symbol: '🌸',
      verse: 'Hoa huệ trắng muốt tinh khôi / Hương thơm ngào ngạt giữa trời xuân sang.',
      meaning: 'Biểu tượng cho vẻ đẹp trong sáng và niềm vui ngày Tết.'
    },
    {
      id: 'ong-am',
      name: 'Ông Ầm',
      suit: 'Chì',
      symbol: '⚡',
      verse: 'Tiếng sấm ầm ầm đầu mùa / Gọi đàn cá bạc về đùa ngoài khơi.',
      meaning: 'Dấu hiệu chuyển mùa báo hiệu vụ đánh bắt mới thuận lợi.'
    },
    {
      id: 'thai-tu',
      name: 'Thái Tử',
      suit: 'Yêu',
      symbol: '👑',
      verse: 'Áo bào rực rỡ đón xuân / Thái tử tuần du chúc dân an lành.',
      meaning: 'Quân bài mang không khí trang trọng và lời chúc thịnh vượng.'
    }
  ],

  /**
   * 3 tập Podcast mô phỏng giọng đọc kể chuyện văn hóa Bài chòi
   */
  baiChoiPodcasts: [
    {
      id: 'pod-1',
      title: 'Tập 1: Từ chòi tre giữ rẫy đến Di sản UNESCO 2017',
      duration: '01:45',
      speaker: 'Hồ sơ số Dự án — Kịch bản giới thiệu văn hóa',
      transcript: 'Ngày xưa, người dân vùng Trung Bộ thường dựng những chòi cao trên nương rẫy để canh chim, canh thú phá mùa màng. Để xua tan nỗi nhọc nhằn trong đêm dài, bà con nghĩ ra cách hò đối đáp qua lại giữa các chòi, rồi dần sáng tạo nên hội đánh Bài chòi vào mỗi dịp xuân về. Năm 2017, Nghệ thuật Bài chòi Trung Bộ Việt Nam chính thức được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại.'
    },
    {
      id: 'pod-2',
      title: 'Tập 2: Anh Hiệu, chị Hiệu và nghệ thuật ứng tác câu thai',
      duration: '01:55',
      speaker: 'Hồ sơ số Dự án — Phân tích nghệ thuật trình diễn',
      transcript: 'Linh hồn của một chiếu Bài chòi nằm ở người hô thai, thường gọi thân thương là anh Hiệu hoặc chị Hiệu. Khi rút một thẻ bài từ ống tre, người Hiệu không đọc ngay tên quân bài mà ngân nga những câu ca dao, hò vè hóm hỉnh để người chơi trong 9 chòi tự suy đoán. Nhịp sanh tiền gõ giòn giã cùng tiếng trống, tiếng nhị khiến không gian hội lúc nào cũng rộn rã tiếng cười.'
    },
    {
      id: 'pod-3',
      title: 'Tập 3: Đưa Bài chòi lên bản đồ số cho học sinh Gia Lai Đông',
      duration: '01:30',
      speaker: 'Nhóm nghiên cứu Trường THPT Quốc học Quy Nhơn',
      transcript: 'Việc số hóa Bài chòi không thay thế chiếu hội truyền thống ngoài đời thực, mà mở ra cánh cửa đầu tiên giúp học sinh tìm hiểu luật chơi, lắng nghe câu thai và biết được địa điểm tổ chức hội Bài chòi gần nhất trên bản đồ số. Khi chạm vào từng điểm ghim tại Quy Nhơn hay Tuy Phước, người trẻ có thể vừa đọc hồ sơ nguồn gốc, vừa trải nghiệm rút thẻ bài trực tuyến trước khi hòa mình vào hội thật.'
    }
  ],

  /**
   * 5 video tư liệu Bài chòi thực tế (YouTube / YouTube Shorts)
   */
  baiChoiVideos: [
    {
      id: 'bc-vid-1',
      youtubeId: 'z2WHqs0P77s',
      url: 'https://youtube.com/shorts/z2WHqs0P77s?si=OurdhVl1QTwMg2TW',
      title: 'Hội Bài chòi Quy Nhơn — Không khí hô thai sôi động',
      location: 'Quảng trường Nguyễn Tất Thành, Quy Nhơn',
      pointId: 'pt-quang-truong-qn',
      isShort: true
    },
    {
      id: 'bc-vid-2',
      youtubeId: '9msrfZ6lRbc',
      url: 'https://youtube.com/shorts/9msrfZ6lRbc?si=0engj4KehiVD8hqf',
      title: 'Thực hành hô thai Bài chòi cộng đồng Tuy Phước',
      location: 'Thị trấn Tuy Phước',
      pointId: 'pt-bai-choi-tuy-phuoc',
      isShort: true
    },
    {
      id: 'bc-vid-3',
      youtubeId: '1oC86UNJ5h4',
      url: 'https://www.youtube.com/shorts/1oC86UNJ5h4?feature=share',
      title: 'Diễn xướng Bài chòi vùng ven biển – đầm phá',
      location: 'Đầm Thị Nại – Nhơn Lý, Quy Nhơn',
      pointId: 'pt-bai-choi-nhon-ly',
      isShort: true
    },
    {
      id: 'bc-vid-4',
      youtubeId: 'RKzlk8iTd74',
      url: 'https://youtu.be/RKzlk8iTd74',
      title: 'Liên hoan & trình diễn Bài chòi vùng đồng bằng',
      location: 'Thị xã An Nhơn',
      pointId: 'pt-bai-choi-an-nhon',
      isShort: false
    },
    {
      id: 'bc-vid-5',
      youtubeId: 'xW22WaszyHY',
      url: 'https://youtu.be/xW22WaszyHY',
      title: 'Hội Bài chòi dân gian & câu thai truyền thống',
      location: 'Vùng bán sơn địa Tây Sơn',
      pointId: 'pt-bai-choi-tay-son',
      isShort: false
    }
  ],

  /**
   * 4 chặng Câu chuyện số Lễ hội Cầu ngư
   */
  cauNguChapters: [
    {
      step: 'Chặng 1',
      title: 'Tín ngưỡng thờ Cá Ông của cư dân vạn chài',
      image: 'assets/images/cau-ngu-ruoc-le.jpg',
      captionNote: 'Ảnh tư liệu đoàn rước nghi lễ trên bãi biển (Nguồn: VTC News)',
      body: 'Dọc dải ven biển Gia Lai Đông từ Tam Quan, Lộ Diêu đến Xương Lý (Nhơn Lý), ngư dân xem Cá Ông (cá voi) là vị thần hộ mệnh luôn xuất hiện giúp thuyền bè vượt qua sóng dữ. Mỗi khi có "Ông lụy" dạt vào bờ, vạn chài tổ chức mai táng trang trọng, lập Lăng Ông và duy trì Lễ hội Cầu ngư hàng năm như một lời tri ân sâu sắc.',
      glossaryTitle: 'Thuật ngữ: Vạn chài & Lăng Ông',
      glossaryText: '"Vạn" là tổ chức nghề cá truyền thống của ngư dân ven biển miền Trung. "Lăng Ông" là nơi thờ tự Nam Hải Cự Tộc Ngọc Lân Tôn Thần — trung tâm tâm linh của cả vạn.'
    },
    {
      step: 'Chặng 2',
      title: 'Nghi lễ Nghinh Ông và đoàn thuyền rợp cờ ra khơi',
      image: 'assets/images/cau-ngu-doan-thuyen.jpg',
      captionNote: 'Đoàn thuyền đánh cá rợp cờ trong nghi thức Nghinh Ông (Ảnh tư liệu dự án)',
      body: 'Vào giờ lành buổi sáng chính hội, ban tế lễ cùng các bô lão mặc áo dài khăn đóng thực hiện nghi thức rước sắc phong và Nghinh Ông từ ngoài khơi về Lăng. Hàng chục con tàu đánh cá gắn cờ Tổ quốc, cờ ngũ sắc nối đuôi nhau rẽ sóng trong tiếng trống chiêng vang dội cả một vùng biển.',
      glossaryTitle: 'Ý nghĩa nghi thức Nghinh Ông',
      glossaryText: 'Đoàn thuyền ra khơi tượng trưng cho sự mở biển đầu vụ và lời cầu chúc cho mọi chuyến vươn khơi đều bình an, thuận buồm xuôi gió.'
    },
    {
      step: 'Chặng 3',
      title: 'Hát Bả trạo — bản trường ca của người chèo thuyền',
      image: 'assets/images/cau-ngu-ruoc-le.jpg',
      captionNote: 'Không khí rộn ràng cùng đội trống và nghi trượng lễ hội (Nguồn: VTC News)',
      body: 'Sau lễ tế trang nghiêm tại Lăng Ông, đội Bả trạo gồm Tổng mũi, Tổng khoang, Tổng lái và các bạn trạo tay cầm mái chèo đồng loạt biểu diễn ngay trước sân lăng. Từng nhịp chèo dứt khoát hòa cùng giọng hát xướng – xô kể lại hành trình vượt bão giông, thể hiện ý chí kiên cường của ngư dân.',
      glossaryTitle: 'Thuật ngữ: Bả trạo',
      glossaryText: '"Bả" nghĩa là cầm chắc, "Trạo" là mái chèo. Hát Bả trạo là loại hình diễn xướng dân gian mô phỏng động tác chèo thuyền trên cạn.'
    },
    {
      step: 'Chặng 4',
      title: 'Gìn giữ hồn biển trên bản đồ số văn hóa – du lịch',
      image: 'assets/images/cau-ngu-doan-thuyen.jpg',
      captionNote: 'Kết nối hành trình tham quan vạn đầm Tam Quan – Lộ Diêu – Xương Lý',
      body: 'Thông qua bản đồ số, du khách và học sinh dễ dàng định vị các vạn chài tiêu biểu như Tam Quan, Lộ Diêu, Xương Lý, tìm hiểu quy ước cộng đồng khi tham dự lễ hội (tôn trọng không gian tế lễ, bảo vệ môi trường bãi biển) và quét mã QR để đọc câu chuyện số ngay tại bến thuyền.',
      glossaryTitle: 'Nguyên tắc tôn trọng chủ thể',
      glossaryText: 'Mọi tư liệu hình ảnh, ghi âm tại lễ hội chỉ sử dụng khi được ban vạn chài và người tham gia đồng thuận, bảo đảm giữ gìn sự tôn nghiêm.'
    }
  ],

  /**
   * 5 hệ màu mặt nạ Tuồng ước lệ (dùng vẽ SVG tương tác)
   */
  tuongMasks: [
    {
      id: 'do',
      name: 'Mặt Đỏ — Trung nghĩa, chính trực',
      character: 'Quan Công, Khương Linh Tá, các vị trung thần',
      baseColor: '#B43B27',
      accentColor: '#D99B26',
      lineColor: '#1C1917',
      eyeStyle: 'phoenix',
      browStyle: 'fierce',
      beard: true,
      description: 'Sắc đỏ son đại diện cho tấm lòng son sắt, khí phách anh hùng, trung quân ái quốc. Đôi mắt phượng và râu dài tôn thêm vẻ uy nghi.'
    },
    {
      id: 'trang-moc',
      name: 'Mặt Trắng Mốc — Gian nịnh, thâm hiểm',
      character: 'Các vai nịnh thần, gian hùng (Tạ Ôn Đình, Tào Tháo...)',
      baseColor: '#EFECE6',
      accentColor: '#8B959E',
      lineColor: '#2B2B2B',
      eyeStyle: 'narrow',
      browStyle: 'thin-crooked',
      beard: false,
      description: 'Lớp phấn trắng bệch kết hợp nét vẽ mắt xếch, lông mày nhỏ cong thể hiện tâm địa mưu mô, hay xu nịnh và bất nghĩa.'
    },
    {
      id: 'den',
      name: 'Mặt Đen — Cương trực, nóng nảy nhưng ngay thẳng',
      character: 'Bao Công, Trương Phi, các tướng lĩnh bộc trực',
      baseColor: '#272523',
      accentColor: '#F6F2EB',
      lineColor: '#D99B26',
      eyeStyle: 'round',
      browStyle: 'bold',
      beard: true,
      description: 'Nền mặt đen tuyền điểm các nét vằn trắng hoặc vàng tạo ấn tượng mạnh mẽ về tính cách thẳng thắn, không khuất phục trước cái xấu.'
    },
    {
      id: 'ran',
      name: 'Mặt Rằn (Tam khối) — Dũng tướng dữ dội, trung dũng',
      character: 'Các võ tướng xông pha trận mạc',
      baseColor: '#C84B31',
      accentColor: '#1F5666',
      lineColor: '#FAF6EF',
      eyeStyle: 'wide',
      browStyle: 'flame',
      beard: true,
      description: 'Mảng màu đối lập đỏ – chàm – trắng đan xen như ngọn lửa và sóng dữ, khắc họa khí chất oai phong nơi chiến trường.'
    },
    {
      id: 'he',
      name: 'Mặt Hề — Dí dỏm, châm biếm sâu sắc',
      character: 'Các vai hề dân gian trong Tuồng đồ',
      baseColor: '#F3DFC1',
      accentColor: '#B43B27',
      lineColor: '#1C1917',
      eyeStyle: 'laugh',
      browStyle: 'arched',
      beard: false,
      description: 'Điểm phấn trắng quanh sống mũi hoặc má hồng tròn, mang lại tiếng cười sảng khoái và phê phán thói hư tật xấu một cách nhẹ nhàng.'
    }
  ],

  /**
   * 6 bài quyền & binh khí tiêu biểu của Võ cổ truyền Bình Định
   */
  voForms: [
    {
      id: 'roi-thuan-truyen',
      name: 'Roi Thuận Truyền',
      type: 'binh-khi',
      typeLabel: 'Binh khí',
      origin: 'Làng Thuận Truyền (Tây Sơn)',
      summary: 'Nổi tiếng với kỹ pháp "đâm – phá – đè – đánh – đỡ – gạt" linh hoạt, biến hóa từ thế thủ sang thế công cực nhanh.',
      culturalNote: 'Là một trong hai biểu tượng đỉnh cao của câu ca "Roi Thuận Truyền, quyền An Thái".'
    },
    {
      id: 'quyen-an-thai',
      name: 'Quyền An Thái',
      type: 'quyen-thuat',
      typeLabel: 'Quyền thuật',
      origin: 'Làng võ An Thái (An Nhơn)',
      summary: 'Chú trọng sự chắc chắn trong tấn pháp, các đòn tay dứt khoát kết hợp thân pháp uyển chuyển như rồng uốn.',
      culturalNote: 'Truyền thừa qua nhiều thế hệ võ sư vùng thượng nguồn sông Côn.'
    },
    {
      id: 'hung-ke-quyen',
      name: 'Hùng Kê Quyền',
      type: 'quyen-thuat',
      typeLabel: 'Quyền thuật',
      origin: 'Tây Sơn (tương truyền gắn với Nguyễn Lữ)',
      summary: 'Bài quyền tượng hình mô phỏng dáng vẻ, sự lanh lẹ và tinh thần quả cảm của chiến kê với các đòn mổ, vỗ cánh, đá tạt.',
      culturalNote: 'Được công nhận là một trong các bài võ quy định quốc gia của Võ cổ truyền Việt Nam.'
    },
    {
      id: 'ngoc-tran-quyen',
      name: 'Ngọc Trản Quyền',
      type: 'quyen-thuat',
      typeLabel: 'Quyền thuật',
      origin: 'Võ đường truyền thống Bình Định',
      summary: 'Bài quyền mang âm hưởng nhu hòa nhưng ẩn chứa nội lực vững vàng, đòi hỏi sự thăng bằng và chính xác cao.',
      culturalNote: 'Thường được truyền dạy cho võ sinh rèn luyện sự điềm tĩnh và tập trung.'
    },
    {
      id: 'lao-mai-quyen',
      name: 'Lão Mai Quyền',
      type: 'quyen-thuat',
      typeLabel: 'Quyền thuật',
      origin: 'Dòng võ cổ truyền Bình Định',
      summary: 'Hình tượng cây mai già trải qua sương gió nhưng vẫn vững chãi nở hoa, kết hợp nhịp chậm chắc và bùng nổ bất ngờ.',
      culturalNote: 'Thể hiện triết lý võ đạo về sức sống bền bỉ và lòng kiên định.'
    },
    {
      id: 'song-phuong-kiem',
      name: 'Song Phượng Kiếm',
      type: 'binh-khi',
      typeLabel: 'Binh khí',
      origin: 'Đất võ An Nhơn – Tây Sơn',
      summary: 'Bài song kiếm đòi hỏi sự phối hợp nhịp nhàng cả hai tay trái – phải, chuyển bộ thanh thoát như đôi chim phượng tung cánh.',
      culturalNote: 'Thường xuất hiện trong các chương trình biểu diễn Đêm Võ đài Bình Định.'
    }
  ],

  /**
   * 3 Hành trình du lịch văn hóa trên bản đồ
   */
  tourismRoutes: [
    {
      id: 'route-tay-son-cat',
      name: 'Hành trình Đất Võ & Làng Nghề Xưa',
      duration: '1 ngày (gợi ý học tập & trải nghiệm)',
      pointIds: ['pt-tay-son', 'pt-an-thai', 'pt-phu-gia'],
      description: 'Kết nối Bảo tàng Quang Trung (Tây Sơn) — Làng võ An Thái (An Nhơn) — Làng nghề nón ngựa Phú Gia (Xuân An). Tìm hiểu lịch sử Tây Sơn, xem quyền thuật và trải nghiệm quy trình chằm nón 10 công đoạn.'
    },
    {
      id: 'route-quy-nhon-van-dam',
      name: 'Hành trình Sân Khấu Dân Gian & Tín Ngưỡng Biển',
      duration: '1 ngày (Quy Nhơn — Tuy Phước — Nhơn Lý)',
      pointIds: ['pt-dao-tan', 'pt-bai-choi-tuy-phuoc', 'pt-nha-hat-tuong', 'pt-quang-truong-qn', 'pt-xuong-ly'],
      description: 'Từ Khu tưởng niệm Đào Tấn và câu lạc bộ Bài chòi Tuy Phước về Nhà hát Nghệ thuật truyền thống, Quảng trường Quy Nhơn và kết thúc tại Lăng Ông Nam Hải Vạn đầm Xương Lý.'
    },
    {
      id: 'route-bac-gia-lai-dong',
      name: 'Hành trình Vạn Chài Phía Bắc Gia Lai Đông',
      duration: 'Nửa ngày đến 1 ngày (Hoài Nhơn)',
      pointIds: ['pt-tam-quan', 'pt-lo-dieu'],
      description: 'Khám phá hai vạn chài nổi tiếng Vạn đầm Tam Quan và Vạn chài Lộ Diêu — nơi lưu giữ Lễ hội Cầu ngư cùng hát Bả trạo truyền thống bên vịnh biển.'
    }
  ],

  /**
   * 10 câu hỏi trắc nghiệm giáo dục di sản địa phương
   */
  quizQuestions: [
    {
      question: 'Nghề chằm nón ngựa Phú Gia được ghi danh là Di sản văn hóa phi vật thể quốc gia vào năm nào?',
      options: ['Năm 2017', 'Năm 2020', 'Năm 2024', 'Năm 2026'],
      correct: 2,
      explanation: 'Theo thông tin từ Báo Chính phủ (2024), nghề chằm nón ngựa Phú Gia chính thức được công nhận là Di sản văn hóa phi vật thể quốc gia vào năm 2024.'
    },
    {
      question: 'Điểm cấu tạo đặc trưng giúp nón ngựa Phú Gia bền chắc khác với nón lá thông thường là gì?',
      options: ['Làm hoàn toàn bằng vỏ cây', 'Có khung sườn đan nan tre ("mê nón") kết hợp 10 công đoạn', 'Không sử dụng vành tre', 'Chỉ dùng một lớp lá duy nhất'],
      correct: 1,
      explanation: 'Nón ngựa Phú Gia trải qua 10 công đoạn công phu với lớp khung sườn mê tre đan kín ở giữa, giúp nón chịu nắng gió và giữ dáng uy nghi.'
    },
    {
      question: 'Nghệ thuật Bài chòi Trung Bộ Việt Nam được UNESCO ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại năm nào?',
      options: ['Năm 2012', 'Năm 2015', 'Năm 2017', 'Năm 2021'],
      correct: 2,
      explanation: 'UNESCO chính thức ghi danh Nghệ thuật Bài chòi Trung Bộ Việt Nam vào tháng 12 năm 2017.'
    },
    {
      question: 'Trong một chiếu hội Bài chòi truyền thống, người đảm nhiệm việc rút thẻ và hô hát câu thai gọi là gì?',
      options: ['Ông Vạn', 'Anh Hiệu / Chị Hiệu', 'Tổng Mũi', 'Trưởng đoàn'],
      correct: 1,
      explanation: 'Anh Hiệu hoặc Chị Hiệu là người điều khiển hội chơi, rút thẻ bài và ứng tác các câu thai hò vè đầy dí dỏm.'
    },
    {
      question: 'Lễ hội Cầu ngư của ngư dân ven biển Gia Lai Đông gắn liền với tín ngưỡng thờ vị thần nào?',
      options: ['Thần Núi', 'Cá Ông (Nam Hải Cự Tộc Ngọc Lân Tôn Thần)', 'Thần Lửa', 'Thần Nông'],
      correct: 1,
      explanation: 'Ngư dân các vạn chài thờ Cá Ông — vị thần hộ mệnh luôn che chở thuyền bè khi gặp sóng to gió lớn trên biển.'
    },
    {
      question: 'Loại hình diễn xướng dân gian nào thường được trình diễn trong Lễ hội Cầu ngư với động tác cầm mái chèo trên cạn?',
      options: ['Hát Chèo thuyền Quan họ', 'Hát Bả trạo', 'Ca trù', 'Đờn ca tài tử'],
      correct: 1,
      explanation: 'Hát Bả trạo ("bả" là cầm, "trạo" là mái chèo) tái hiện cảnh ngư dân vượt sóng dữ và cầu bình an cho mùa đánh bắt.'
    },
    {
      question: 'Trong nghệ thuật hóa trang mặt nạ Tuồng Bình Định, sắc mặt Đỏ thường tượng trưng cho tuyến nhân vật nào?',
      options: ['Gian nịnh, phản bội', 'Trung nghĩa, chính trực, anh hùng', 'Hề dân gian', 'Nhân vật yếu đuối'],
      correct: 1,
      explanation: 'Mặt nạ màu đỏ son biểu thị lòng trung nghĩa, khí phách anh hùng của các vị trung thần, danh tướng.'
    },
    {
      question: 'Danh nhân văn hóa nào được suy tôn là Hậu tổ nghệ thuật Tuồng, có Khu tưởng niệm tại Tuy Phước?',
      options: ['Nguyễn Du', 'Đào Tấn', 'Cao Bá Quát', 'Lê Quý Đôn'],
      correct: 1,
      explanation: 'Danh nhân Đào Tấn (quê Tuy Phước) có đóng góp to lớn trong sáng tác, chỉnh lý kịch bản và đào tạo nghệ sĩ Tuồng.'
    },
    {
      question: 'Câu ca dao dân gian "Roi Thuận Truyền, quyền An Thái" nhắc đến di sản nào?',
      options: ['Nghề chằm nón ngựa', 'Nghệ thuật Bài chòi', 'Võ cổ truyền Bình Định', 'Lễ hội Cầu ngư'],
      correct: 2,
      explanation: 'Câu ca tôn vinh hai dòng kỹ thuật nổi tiếng của Võ cổ truyền Bình Định là bài roi làng Thuận Truyền (Tây Sơn) và bài quyền làng An Thái (An Nhơn).'
    },
    {
      question: 'Theo nguyên tắc đạo đức nghiên cứu của dự án, thông tin và hình ảnh nghệ nhân trên bản đồ số cần bảo đảm điều gì?',
      options: ['Có thể tự ước lượng tọa độ cho đủ điểm', 'Chỉ công khai vị trí đã xác minh, ghi rõ nguồn và có sự đồng thuận của chủ thể', 'Dùng chung một mẫu sản phẩm số cho mọi di sản', 'Tạo sẵn tỷ lệ khảo sát hài lòng để minh họa'],
      correct: 1,
      explanation: 'Phụ lục V nêu rõ: không tự đặt tọa độ hoặc số liệu khảo sát; chỉ đưa vị trí đã kiểm chứng, ghi rõ nguồn và tôn trọng sự đồng ý của cộng đồng chủ thể.'
    }
  ]
};
