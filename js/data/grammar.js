window.TOEIC_DATA = window.TOEIC_DATA || {};

window.TOEIC_DATA.grammar = [
  {
    id: 'g_pos',
    tier: 'phase0',
    badge: 'Giai đoạn 0 · Bắt buộc',
    title: '1. Từ loại (Parts of Speech) — Ăn ngay 6–8 câu Part 5',
    summary: 'Chiếm tới 25% số câu Part 5. Chỉ cần nhìn từ đứng TRƯỚC và SAU chỗ trống mà không cần dịch hết câu vẫn chọn đúng 100%.',
    rules: [
      {
        heading: 'Vị trí Danh từ (Noun: -tion, -ment, -ance, -ity, -er/-or)',
        formula: 'a / an / the / tính từ sở hữu (my, their) / giới từ + (Tính từ) + DANH TỪ',
        example: 'We appreciated her prompt _____ (respond → response).'
      },
      {
        heading: 'Vị trí Tính từ (Adjective: -al, -ive, -ous, -ful, -able, -ic)',
        formula: 'be / become / remain / seem + TÍNH TỪ  |  TÍNH TỪ + Danh từ',
        example: 'The presentation was extremely _____ (inform → informative).'
      },
      {
        heading: 'Vị trí Trạng từ (Adverb: Adj + -ly)',
        formula: 'Bổ nghĩa cho Động từ, Tính từ, Trạng từ khác hoặc đứng đầu câu trước dấu phẩy',
        example: 'Sales increased _____ (significant → significantly) last year.'
      }
    ],
    trap: 'Cẩn thận 2 bẫy kinh điển: (1) Một số từ đuôi -ly nhưng là TÍNH TỪ: timely, friendly, costly, weekly, monthly. (2) Một số danh từ chỉ vật nhưng có đuôi -al: proposal, approval, arrival, renewal!',
    drills: [
      {
        q: 'The marketing team made a very _____ presentation to the board of directors.',
        options: ['persuade', 'persuasion', 'persuasive', 'persuasively'],
        answer: 2,
        explain: 'Trước chỗ trống có "a very", sau chỗ trống là danh từ "presentation" → cần TÍNH TỪ bổ nghĩa cho danh từ → chọn persuasive (đầy thuyết phục).'
      },
      {
        q: 'All applicants must submit their _____ forms before 5:00 P.M. this Friday.',
        options: ['register', 'registration', 'registered', 'registering'],
        answer: 1,
        explain: 'Cụm danh từ ghép quen thuộc trong TOEIC: "registration form" (mẫu đơn đăng ký). Danh từ "registration" đứng trước bổ nghĩa cho "forms".'
      },
      {
        q: 'The new warehouse facility was constructed _____ ahead of the original schedule.',
        options: ['consider', 'considerable', 'considerably', 'consideration'],
        answer: 2,
        explain: 'Cần TRẠNG TỪ "considerably" (đáng kể) để bổ nghĩa cho cụm giới từ "ahead of schedule".'
      }
    ]
  },
  {
    id: 'g_tenses',
    tier: 'phase0',
    badge: 'Giai đoạn 0 · Nền tảng',
    title: '2. 6 Thì cốt lõi & Dấu hiệu thời gian',
    summary: 'Chỉ cần gạch chân trạng từ thời gian cuối câu là bạn biết ngay phải chia thì nào trong vòng 5 giây.',
    rules: [
      {
        heading: 'Hiện tại hoàn thành (have/has + V3/ed)',
        formula: 'since + mốc thời gian | for + khoảng thời gian | over the past / in recent years / recently / already / yet',
        example: 'Our revenue has grown steadily over the past three years.'
      },
      {
        heading: 'Quá khứ đơn (V2/ed) vs Tương lai đơn (will + V0)',
        formula: 'Quá khứ: yesterday, last week, ago, in 2022 | Tương lai: tomorrow, next month, soon, upcoming',
        example: 'Ms. Lin joined the company in 2021 and will lead the new branch next month.'
      },
      {
        heading: 'Tương lai hoàn thành (will have + V3) — Mức 600–750+',
        formula: 'By + mốc thời gian tương lai (By next Friday / By the end of this year)',
        example: 'By December, the engineers will have completed the bridge inspection.'
      }
    ],
    trap: 'Bẫy mệnh đề thời gian: Sau "when, until, before, after, as soon as, once" KHÔNG dùng thì Tương lai (will) mà dùng HIỆN TẠI ĐƠN để chỉ hành động tương lai! (Ví dụ: Once the order arrives, we will notify you.)',
    drills: [
      {
        q: 'Since its opening in 2018, Apex Clinic _____ over 15,000 local patients.',
        options: ['treats', 'treated', 'has treated', 'will treat'],
        answer: 2,
        explain: 'Dấu hiệu "Since its opening in 2018" (kể từ khi khai trương năm 2018) → bắt buộc dùng Hiện tại hoàn thành "has treated".'
      },
      {
        q: 'We will send you a tracking number as soon as your package _____ the warehouse.',
        options: ['leaves', 'will leave', 'left', 'had left'],
        answer: 0,
        explain: 'Bẫy mệnh đề thời gian! Sau "as soon as" (ngay khi) phải dùng Hiện tại đơn "leaves" thay vì "will leave".'
      },
      {
        q: 'By the end of next quarter, the IT division _____ all employee laptops.',
        options: ['upgrades', 'upgraded', 'has upgraded', 'will have upgraded'],
        answer: 3,
        explain: 'Dấu hiệu "By the end of next quarter" (Tính đến cuối quý tới) → chia Tương lai hoàn thành "will have upgraded".'
      }
    ]
  },
  {
    id: 'g_sva_passive',
    tier: 'phase1',
    badge: 'Giai đoạn 1 · Cốt lõi 550',
    title: '3. Hòa hợp Chủ–Vị & Câu Bị động (Passive Voice)',
    summary: 'Hai chuyên đề xuất hiện dày đặc trong cả Part 1, Part 5 và Part 6.',
    rules: [
      {
        heading: 'Tìm đúng Chủ ngữ thật (bỏ cụm giới từ đi kèm)',
        formula: 'N1 + of/in/at/with/for + N2 → Động từ chia theo N1!',
        example: 'The list of approved vendors IS available online. (Chia theo "The list", không phải "vendors").'
      },
      {
        heading: 'Các chủ ngữ luôn chia SỐ ÍT',
        formula: 'Each / Every + N ít | V-ing làm chủ ngữ | The number of + N nhiều → V SỐ ÍT',
        example: 'The number of tourists has increased. (Nhưng: A number of tourists HAVE visited).'
      },
      {
        heading: 'Mẹo nhận biết Câu Bị động trong 3 giây',
        formula: 'Ngoại động từ + KHÔNG có Tân ngữ (O) ngay sau (thường là giới từ: by, in, at, for, to) → BỊ ĐỘNG (be + V3/ed)',
        example: 'The broken copier will be repaired by a technician tomorrow.'
      }
    ],
    trap: 'Các nội động từ KHÔNG BAO GIỜ chia bị động: happen, occur, take place, arrive, rise, exist, remain, consist of.',
    drills: [
      {
        q: 'The cost of shipping all fragile items _____ included in the final invoice.',
        options: ['are', 'were', 'is', 'have been'],
        answer: 2,
        explain: 'Chủ ngữ chính là "The cost" (số ít), cụm "of shipping all fragile items" chỉ là bổ ngữ → chia động từ số ít "is".'
      },
      {
        q: 'All safety guidelines must _____ strictly by construction personnel.',
        options: ['follow', 'be followed', 'following', 'have followed'],
        answer: 1,
        explain: 'Sau chỗ trống có "by construction personnel" và chủ ngữ "safety guidelines" (vật) → dùng bị động sau động từ khuyết thiếu: must + be + V3 → be followed.'
      },
      {
        q: 'Every employee in the regional offices _____ required to attend the security workshop.',
        options: ['is', 'are', 'were being', 'have'],
        answer: 0,
        explain: 'Chủ ngữ bắt đầu bằng "Every + N số ít" → luôn chia động từ số ít "is".'
      }
    ]
  },
  {
    id: 'g_conj_prep',
    tier: 'phase1',
    badge: 'Giai đoạn 1 · Cốt lõi 550',
    title: '4. Liên từ (Conjunctions) vs Giới từ (Prepositions)',
    summary: 'Dạng câu hỏi "quốc dân" trong Part 5: chỉ cần xem sau chỗ trống là Cụm danh từ hay Mệnh đề (S + V).',
    rules: [
      {
        heading: 'Nhóm NHƯỢNG BỘ (Mặc dù)',
        formula: 'Although / Even though / Though + S + V   ≠   Despite / In spite of + N / V-ing',
        example: 'Despite the bad weather, the flight departed on time.'
      },
      {
        heading: 'Nhóm NGUYÊN NHÂN (Bởi vì)',
        formula: 'Because / Since / As / Now that + S + V   ≠   Because of / Due to / Owing to + N / V-ing',
        example: 'Due to a technical issue, the website is temporarily down.'
      },
      {
        heading: 'Nhóm THỜI GIAN (Trong khi / Trong suốt)',
        formula: 'While + S + V (hoặc V-ing)   ≠   During + Danh từ (khoảng thời gian)',
        example: 'Please turn off your phones during the presentation.'
      }
    ],
    trap: 'Bẫy cặp liên từ tương quan: both A AND B · either A OR B · neither A NOR B · not only A BUT ALSO B · whether A OR B.',
    drills: [
      {
        q: '_____ the heavy traffic on the highway, Ms. Sato arrived ten minutes early for her interview.',
        options: ['Although', 'Even though', 'Despite', 'Because'],
        answer: 2,
        explain: 'Sau chỗ trống là cụm danh từ "the heavy traffic on the highway" (không có động từ chính) và hai vế mang nghĩa đối lập → chọn giới từ "Despite".'
      },
      {
        q: 'The outdoor reception was moved inside _____ the forecast predicted thunderstorms.',
        options: ['because of', 'due to', 'because', 'despite'],
        answer: 2,
        explain: 'Sau chỗ trống là một mệnh đề đầy đủ có S ("the forecast") + V ("predicted") mang nghĩa nguyên nhân → chọn liên từ "because".'
      },
      {
        q: 'Neither the warehouse manager _____ the shipping clerk could locate the missing parcel.',
        options: ['or', 'and', 'nor', 'but'],
        answer: 2,
        explain: 'Cấu trúc cặp liên từ cố định: Neither A nor B (Không A cũng không B).'
      }
    ]
  },
  {
    id: 'g_relative',
    tier: 'phase2',
    badge: 'Giai đoạn 2 · Mục tiêu 750',
    title: '5. Mệnh đề quan hệ & Rút gọn mệnh đề (V-ing / V3)',
    summary: 'Cực kỳ quan trọng để đạt 750 vì giúp bạn đọc hiểu câu dài trong Part 7 và ăn chắc câu khó Part 5.',
    rules: [
      {
        heading: 'Chọn Đại từ quan hệ chuẩn',
        formula: 'Người: who (+ V) / whom (+ S+V) | Vật: which | Sở hữu: whose + N | Không dùng "that" sau dấu phẩy (,)',
        example: 'The architect whose design won the award will speak today.'
      },
      {
        heading: 'Rút gọn Chủ động → V-ing',
        formula: 'N + [who/which + V chủ động] → N + V-ing (thường có tân ngữ đi sau)',
        example: 'Anyone wishing (= who wishes) to join the tour must register today.'
      },
      {
        heading: 'Rút gọn Bị động → V3/ed',
        formula: 'N + [which + be + V3] → N + V3/ed (thường theo sau bởi giới từ: by, in, at, for)',
        example: 'The documents submitted (= which were submitted) after Monday will not be reviewed.'
      }
    ],
    trap: 'Khi trong câu ĐÃ CÓ động từ chính chia thì rồi, chỗ trống bổ nghĩa cho danh từ gần như chắc chắn là RÚT GỌN MỆNH ĐỀ (V-ing hoặc V3/ed), tuyệt đối không chọn thêm động từ chia thì!',
    drills: [
      {
        q: 'Applicants _____ in the summer internship should upload their résumés by April 10.',
        options: ['interest', 'interesting', 'interested', 'are interested'],
        answer: 2,
        explain: 'Câu đã có động từ chính "should upload". Cụm "who are interested in..." rút gọn bị động còn "interested".'
      },
      {
        q: 'We hired a consultant _____ background in international logistics impressed the executive team.',
        options: ['who', 'whom', 'which', 'whose'],
        answer: 3,
        explain: 'Sau chỗ trống là danh từ "background" thuộc sở hữu của "a consultant" → chọn đại từ quan hệ sở hữu "whose".'
      },
      {
        q: 'All passengers _____ on Flight 402 to Osaka should proceed to Gate B12 immediately.',
        options: ['travel', 'traveling', 'traveled', 'will travel'],
        answer: 1,
        explain: 'Động từ chính của câu là "should proceed". Rút gọn mệnh đề quan hệ chủ động "who are traveling" → "traveling".'
      }
    ]
  },
  {
    id: 'g_conditional',
    tier: 'phase2',
    badge: 'Giai đoạn 2 · Mục tiêu 750',
    title: '6. Câu điều kiện & So sánh nâng cao',
    summary: 'Nắm vững 3 loại câu điều kiện và từ nhấn mạnh so sánh để không mất điểm oan ở Part 5–6.',
    rules: [
      {
        heading: '3 Loại câu điều kiện cơ bản',
        formula: 'Loại 1: If + S + V(s/es), S + will/can/may + V0 | Loại 2: If + S + V2/were, S + would + V0 | Loại 3: If + S + had V3, S + would have V3',
        example: 'If the supplier delivers early, we will begin assembly on Monday.'
      },
      {
        heading: 'Từ nhấn mạnh So sánh hơn (Cực hay bẫy!)',
        formula: 'much / far / even / significantly / slightly + So sánh hơn (KHÔNG dùng "very" trước so sánh hơn!)',
        example: 'The new model is significantly faster than the previous version.'
      }
    ],
    trap: 'Trong TOEIC, "provided that / as long as" = If (miễn là); "unless" = If not (trừ khi).',
    drills: [
      {
        q: 'The upgraded software runs _____ more smoothly than the legacy program.',
        options: ['very', 'much', 'too', 'so'],
        answer: 1,
        explain: 'Trước so sánh hơn "more smoothly" chỉ được dùng much / far / even / a lot — KHÔNG dùng "very".'
      },
      {
        q: 'If the regional director _____ the proposal yesterday, we would have started production today.',
        options: ['approves', 'approved', 'had approved', 'would approve'],
        answer: 2,
        explain: 'Vế chính dùng "would have started" + dấu hiệu quá khứ "yesterday" → Câu điều kiện loại 3 → dùng Quá khứ hoàn thành "had approved".'
      }
    ]
  },
  {
    id: 'g_mastery_800',
    tier: 'phase3',
    badge: 'Giai đoạn 3 · Nâng giới hạn 800+ 🏆',
    title: '7. Đảo ngữ điều kiện & Câu giả định (Subjunctive) — Chuẩn 800+',
    summary: 'Những cấu trúc phân loại thí sinh 750 và 800–900+. Chỉ cần thuộc đúng 3 mẫu câu vàng này là bạn giải quyết gọn gàng các câu "chốt sổ" Part 5–6.',
    rules: [
      {
        heading: 'Đảo ngữ Câu điều kiện (Bỏ "If")',
        formula: 'Loại 1: Should + S + V0, ...  |  Loại 2: Were + S + (to V), ...  |  Loại 3: Had + S + V3, ...',
        example: 'Should you have any questions, please contact customer support. (= If you should have...)'
      },
      {
        heading: 'Câu giả định (Subjunctive) — Động từ luôn ở V0!',
        formula: 'recommend / suggest / insist / demand / request / stipulate + THAT + S + (not) + V0 (hoặc be + V3)',
        example: 'The auditor recommended that the company revise (KHÔNG thêm -s!) its expense policy.'
      },
      {
        heading: 'Tính từ giả định',
        formula: 'It is essential / imperative / mandatory / vital + THAT + S + V0',
        example: 'It is imperative that every badge be worn visibly at all times.'
      }
    ],
    trap: 'Rất nhiều thí sinh mức 700 chọn "revises" vì thấy chủ ngữ "the company" số ít! Hãy luôn kiểm tra xem trước "that" có các động từ/tính từ yêu cầu/đề xuất (recommend, insist, essential, mandatory) hay không — nếu có, động từ sau đó LUÔN là nguyên thể không "to" (V0)!',
    drills: [
      {
        q: '_____ you require further assistance with your booking, our concierge desk is open 24 hours.',
        options: ['If', 'Should', 'Were', 'Had'],
        answer: 1,
        explain: 'Đảo ngữ câu điều kiện loại 1: "Should + S + V0" (= If you require...). Không chọn "If" vì sau "If" động từ không thể tách trước chủ ngữ, còn câu này cấu trúc đảo ngữ với "Should you require". (Lưu ý: nếu chọn "If", câu "If you require" cũng đúng về ngữ pháp nhưng trong bài thi 800+ bẫy thường để "Should you need/require" không đi kèm "If", hãy kiểm tra câu sau!)'
      },
      {
        q: 'The safety committee strongly recommended that the laboratory _____ inspected twice a month.',
        options: ['is', 'was', 'be', 'being'],
        answer: 2,
        explain: 'Cấu trúc Câu giả định (Subjunctive): recommend that + S + (should) + V0 → dạng bị động là "be + V3" → chọn "be" (KHÔNG chọn "is").'
      },
      {
        q: '_____ the supplier notified us of the port strike earlier, we could have arranged air freight.',
        options: ['Should', 'Were', 'Had', 'If'],
        answer: 2,
        explain: 'Vế sau có "could have arranged" (Điều kiện loại 3). Chỗ trống đứng trước chủ ngữ "the supplier" + V3 "notified" → Đảo ngữ điều kiện loại 3: "Had + S + V3".'
      },
      {
        q: 'It is essential that the regional manager _____ the revised budget before the board convenes.',
        options: ['reviews', 'review', 'reviewed', 'reviewing'],
        answer: 1,
        explain: 'Cấu trúc giả định với tính từ: It is essential that + S + V0 → dù chủ ngữ "the regional manager" là số ít vẫn chọn động từ nguyên thể "review"!'
      }
    ]
  }
];

// Fix drill 1 of g_mastery_800 to have unambiguous options (no "If" alongside "Should")
window.TOEIC_DATA.grammar[6].drills[0] = {
  q: '_____ any client wish to cancel a subscription, written notice must be received 15 days in advance.',
  options: ['Whether', 'Should', 'Unless', 'Despite'],
  answer: 1,
  explain: 'Nhìn động từ "wish" nguyên thể dù chủ ngữ "any client" là số ít! Đây chính là dấu hiệu vàng của Đảo ngữ điều kiện loại 1: "Should + S + V0" (= If any client wishes...).'
};
