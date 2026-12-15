window.TOEIC_DATA = window.TOEIC_DATA || {};

window.TOEIC_DATA.dailyRoutine = [
  {
    id: 'daily_vocab',
    minutes: 15,
    title: 'Từ vựng SRS (15 từ + Đọc to phát âm)',
    detail: 'Nạp mặt chữ + âm thanh đồng thời để phục vụ cả Listening, Reading lẫn Speaking/Writing.',
    module: 'vocab'
  },
  {
    id: 'daily_ls',
    minutes: 35,
    title: 'Cặp Nghe + Nói: Luyện Nghe & Speaking Studio',
    detail: 'Nghe 1 bài Part 1–4 + nhại giọng (Shadowing), sau đó bấm giờ nói 1–2 câu Speaking (Read Aloud / Mô tả tranh / Quan điểm).',
    module: 'speaking'
  },
  {
    id: 'daily_rw',
    minutes: 35,
    title: 'Cặp Đọc + Viết: Ngữ pháp/Đọc hiểu & Writing Lab',
    detail: 'Làm 5–10 câu Part 5–7, sau đó thực hành viết 2 câu mô tả tranh (Q1–5) hoặc 1 Email/đoạn Essay (Q6–8).',
    module: 'writing'
  },
  {
    id: 'daily_grammar',
    minutes: 15,
    title: 'Củng cố 1 chuyên đề Ngữ pháp ứng dụng',
    detail: 'Áp dụng ngay cấu trúc vừa học vào bài Reading Part 5 và câu viết Writing Q1–5.',
    module: 'grammar'
  },
  {
    id: 'daily_mistakes',
    minutes: 10,
    title: 'Ôn sạch Sổ tay lỗi sai trong ngày',
    detail: 'Rà soát lại lỗi sai trắc nghiệm và lỗi diễn đạt Speaking/Writing trước khi kết thúc ngày học.',
    module: 'mistakes'
  }
];

window.TOEIC_DATA.phases = [
  {
    id: 'phase0',
    badge: 'Giai đoạn 0 · Tuần 1–6',
    title: 'Lấy lại gốc 4 Kỹ năng (IELTS 2–3.0 → L&R 350 · S 60 · W 60)',
    targetScore: 350,
    split: 'L 200 · R 150 | S 60 · W 60',
    duration: '6 tuần (1.5 tháng · 1.5–2h/ngày)',
    requires800: false,
    summary: 'Xây nền móng đồng bộ cả 4 kỹ năng cho người mất gốc: sửa phát âm IPA kết hợp Speaking Q1–2 (Read Aloud), nắm khung câu S-V-O & 6 thì cốt lõi kết hợp Writing Q1–5 (Viết câu theo tranh).',
    strategy: 'Đừng sợ nói hay viết sớm! Ở giai đoạn 0, chỉ cần tập đọc to rõ từng âm cuối (-s/-ed) và viết câu đơn S-V-O chính xác 100% ngữ pháp là điểm Speaking & Writing đã bắt đầu bật lên.',
    weeks: [
      {
        id: 'p0_w12',
        label: 'Tuần 1–2',
        focus: 'IPA · Từ loại · Speaking Q1–2 (Đọc to)',
        tasks: [
          { id: 't_p0_1', text: 'Nắm nguyên âm dài/ngắn & âm cuối -s/-es/-ed; thực hành đọc to 5 bài Speaking Q1–2 (Read Aloud)' },
          { id: 't_p0_2', text: 'Thành thạo 4 từ loại (N/V/Adj/Adv) & thuộc 150 từ vựng Văn phòng cơ bản (GĐ 0)' },
          { id: 't_p0_3', text: 'Luyện nghe Part 1 tốc độ 0.8x và nhại theo (Shadowing) từng câu ngắn' }
        ]
      },
      {
        id: 'p0_w34',
        label: 'Tuần 3–4',
        focus: '6 Thì cốt lõi · Writing Q1–5 (Viết câu tranh)',
        tasks: [
          { id: 't_p0_4', text: 'Nắm 6 thì cốt lõi (HTĐ, HTTD, QKĐ, TLĐ, HTHT) và Đại từ nhân xưng/sở hữu/phản thân' },
          { id: 't_p0_5', text: 'Viết thành thạo 15 câu Writing Q1–5 dùng đúng 2 từ khóa cho sẵn không sai chia động từ' },
          { id: 't_p0_6', text: 'Ghi âm giọng đọc Speaking Q1–2 và tự kiểm tra điểm khớp từ ≥ 80% trên Web' }
        ]
      },
      {
        id: 'p0_w56',
        label: 'Tuần 5–6',
        focus: 'Tổng ôn nền tảng & Kiểm tra mốc 350',
        tasks: [
          { id: 't_p0_7', text: 'Nâng tốc độ nghe từ 0.8x lên 1.0x ở Part 1–2 và hoàn thành hết bộ từ GĐ 0' },
          { id: 't_p0_8', text: 'Đạt ≥ 350 L&R ở Bài Thi Định Vị và hoàn thành 1 bài luyện Speaking + 1 bài Writing cơ bản' }
        ]
      }
    ]
  },
  {
    id: 'phase1',
    badge: 'Giai đoạn 1 · Tuần 7–14',
    title: 'Xây nền vững 4 Kỹ năng (L&R 550 · S 100 · W 100)',
    targetScore: 550,
    split: 'L 310 · R 240 | S 100 · W 100',
    duration: '8 tuần (2 tháng · 2h/ngày)',
    requires800: false,
    summary: 'Làm chủ Part 1–2–5–6 ở L&R; song song luyện Speaking Q3–4 (Mô tả tranh 30s), Q5–7 (Hỏi đáp nhanh) và Writing Q6–7 (Viết Email công việc theo khung chuẩn).',
    strategy: 'Tận dụng từ vựng Part 1 để tả tranh Speaking Q3–4, và học thuộc 10 mẫu câu mở/kết Email từ bài đọc Part 6–7 để viết Writing Q6–7 thật nhanh và chuẩn văn phong công sở.',
    weeks: [
      {
        id: 'p1_w78',
        label: 'Tuần 7–8',
        focus: 'Part 1–5 Bị động · Speaking Q3–4 (Tả tranh)',
        tasks: [
          { id: 't_p1_1', text: 'Thành thạo Hòa hợp Chủ–Vị & Câu bị động (Part 1 & Part 5)' },
          { id: 't_p1_2', text: 'Áp dụng khung 4 bước nói trôi chảy Speaking Q3–4 (Mô tả tranh trong 30 giây)' },
          { id: 't_p1_3', text: 'Hoàn thành bộ từ vựng Cốt lõi 550 (Nhân sự, Hợp đồng, Thiết bị)' }
        ]
      },
      {
        id: 'p1_w910',
        label: 'Tuần 9–10',
        focus: 'Part 2 Hỏi–Đáp · Speaking Q5–7 (Trả lời nhanh)',
        tasks: [
          { id: 't_p1_4', text: 'Phản xạ câu hỏi Wh-/Yes-No/Tag Part 2 và phân biệt Liên từ vs Giới từ (Although/Despite)' },
          { id: 't_p1_5', text: 'Luyện phản xạ 3 giây chuẩn bị cho Speaking Q5–7 (15s và 30s) không bị im lặng quá 3 giây' }
        ]
      },
      {
        id: 'p1_w1114',
        label: 'Tuần 11–14',
        focus: 'Mệnh đề quan hệ · Writing Q6–7 (Email 10 phút)',
        tasks: [
          { id: 't_p1_6', text: 'Làm chủ Mệnh đề quan hệ, Rút gọn V-ing/V3 và Part 6 điền đoạn văn' },
          { id: 't_p1_7', text: 'Viết hoàn chỉnh ít nhất 5 Email Writing Q6–7 trong 10 phút/email, đáp ứng đủ 3 yêu cầu đề bài' },
          { id: 't_p1_8', text: 'Đạt ≥ 550 L&R (Listening ≥ 300) và tự tin nói/viết mốc 100/200 mỗi kỹ năng' }
        ]
      }
    ]
  },
  {
    id: 'phase2',
    badge: 'Giai đoạn 2 · Tuần 15–24',
    title: 'Bứt phá Mục tiêu 1: L&R 750 · Speaking 140 · Writing 140',
    targetScore: 750,
    split: 'L 415 · R 335 | S 140 · W 140 (280/400)',
    duration: '10 tuần (2.5 tháng · 2h/ngày)',
    requires800: false,
    summary: 'Chinh phục toàn bộ phần nặng điểm nhất của cả 4 kỹ năng: Listening Part 3–4, Reading Part 7 (Đơn & Đôi), Speaking Q8–10 (Bảng thông tin) & Q11 (Quan điểm 60s), Writing Q8 (Opinion Essay ≥ 300 từ).',
    strategy: 'Với Speaking Q11 dùng khung PREP (Point–Reason–Example–Point) nói đủ 50–60s; với Writing Q8 viết đủ 4 đoạn (300–330 từ) trong 27 phút và dành 3 phút cuối soát lỗi ngữ pháp.',
    weeks: [
      {
        id: 'p2_w1517',
        label: 'Tuần 15–17',
        focus: 'Part 3–4 Paraphrase · Speaking Q8–10 (Bảng biểu)',
        tasks: [
          { id: 't_p2_1', text: 'Thành thạo đọc trước câu hỏi Part 3–4 & 50 cặp Paraphrase kinh điển' },
          { id: 't_p2_2', text: 'Luyện nhuần nhuyễn Speaking Q8–10: đọc lịch trình 45s, xử lý bẫy sửa thông tin sai ở Q9 và liệt kê Q10' }
        ]
      },
      {
        id: 'p2_w1820',
        label: 'Tuần 18–20',
        focus: 'Part 7 Đoạn đôi · Speaking Q11 (60s) & Writing Q8 (Essay)',
        tasks: [
          { id: 't_p2_3', text: 'Làm chủ Skimming/Scanning Part 7 (Single & Double Passages) trong 55 phút' },
          { id: 't_p2_4', text: 'Luyện nói Speaking Q11 (60 giây) theo khung PREP với 5 chủ đề công sở phổ biến' },
          { id: 't_p2_5', text: 'Viết hoàn chỉnh ít nhất 4 bài luận Writing Q8 đạt ≥ 300 từ trong 30 phút (đạt điểm tự chấm ≥ 140/200)' }
        ]
      },
      {
        id: 'p2_w2124',
        label: 'Tuần 21–24',
        focus: 'Thực chiến Tổng lực 4 Kỹ năng → Cán mốc 750 & Mở khóa 800+',
        tasks: [
          { id: 't_p2_6', text: 'Giữ kỷ luật thời gian Reading: Part 5 (10p) · Part 6 (8p) · Part 7 (55p)' },
          { id: 't_p2_7', text: 'Đạt ≥ 750 ở Đề Thi thử Cán mốc 750 (cùng S ≥ 130, W ≥ 130) để MỞ KHÓA GIỚI HẠN 800+!' }
        ]
      }
    ]
  },
  {
    id: 'phase3',
    badge: 'Giai đoạn 3 (UNLOCK 800+) · Tuần 25–32',
    title: 'Đỉnh cao 4 Kỹ năng: L&R 800–850 · Speaking 165+ · Writing 165+',
    targetScore: 800,
    split: 'L 450 · R 370 | S 165+ · W 165+ (330+/400)',
    duration: '8 tuần (2 tháng · 2h/ngày)',
    requires800: true,
    summary: 'Chế độ Mastery mở khóa sau khi cán mốc 750: đẩy L&R lên 800–850 (Hàm ý 1.15x, Triple Passage, Đảo ngữ/Giả định) và nâng S&W lên Level 7–8 (165–180/200 mỗi kỹ năng).',
    strategy: 'Để vượt ngưỡng 160+ Speaking & Writing: loại bỏ ngập ngừng "uh/um", dùng ngữ điệu nhấn trọng âm tự nhiên, triển khai lập luận có chiều sâu kèm phản biện ngắn (counter-argument) và từ vựng C1.',
    weeks: [
      {
        id: 'p3_w2527',
        label: 'Tuần 25–27',
        focus: 'Listening 450+ (1.15x) · Speaking Level 7 (165+)',
        tasks: [
          { id: 't_p3_1', text: 'Xử lý chuẩn 100% câu hỏi Hàm ý (Implied Meaning) Part 3–4 & Part 2 gián tiếp ở tốc độ 1.15x' },
          { id: 't_p3_2', text: 'Nâng cấp Speaking Q11 lên Band 170+: dùng từ nối nâng cao, ví dụ cụ thể và ngữ điệu tự nhiên đủ 55–60s' }
        ]
      },
      {
        id: 'p3_w2830',
        label: 'Tuần 28–30',
        focus: 'Reading 370+ (Triple) · Writing Level 7–8 (165+)',
        tasks: [
          { id: 't_p3_3', text: 'Chinh phục Triple Passage Part 7, Đảo ngữ điều kiện, Câu giả định (Subjunctive) và bộ từ vựng C1' },
          { id: 't_p3_4', text: 'Viết Essay Q8 chủ đề nâng cao (330–380 từ) kết hợp câu phức, câu bị động, từ vựng C1 & phản biện ngắn' }
        ]
      },
      {
        id: 'p3_w3132',
        label: 'Tuần 31–32',
        focus: 'Giữ phong độ 800+ L&R & 330+ S&W',
        tasks: [
          { id: 't_p3_5', text: 'Vượt qua Đề Thử thách Đỉnh cao 800+ đạt ≥ 800 điểm L&R' },
          { id: 't_p3_6', text: 'Hoàn tất trọn bộ Speaking Q1–11 (≥ 165/200) và Writing Q1–8 (≥ 165/200)' }
        ]
      }
    ]
  }
];
