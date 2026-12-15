window.TOEIC_DATA = window.TOEIC_DATA || {};

window.TOEIC_DATA.mockTests = [
  {
    id: 'mock_placement',
    title: 'Bài Thi Định Vị Đầu Vào (Placement Test)',
    badge: 'Khuyên làm đầu tiên · 12 phút',
    level: 'IELTS 2–3.0 → 650+',
    requires800: false,
    durationSec: 720,
    maxScale: 780,
    description: 'Đánh giá nhanh trình độ hiện tại của bạn qua đủ 2 kỹ năng Nghe & Đọc (12 câu chọn lọc từ dễ đến khó) để tự động xác định Giai đoạn phù hợp nhất.',
    questions: [
      {
        id: 'mp_1', section: 'L', part: 'Part 2',
        audio: 'Where is the nearest post office located?',
        audioOptions: ['A. Right across from the train station.', 'B. I posted the letter yesterday.', 'C. At nine o’clock sharp.'],
        prompt: 'Nghe câu hỏi và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi "Where" (Ở đâu) → đáp án A: "Ngay đối diện nhà ga". B là bẫy lặp từ "post/posted".'
      },
      {
        id: 'mp_2', section: 'L', part: 'Part 2',
        audio: 'Did Mr. Park approve the travel request?',
        audioOptions: ['A. Next to the park entrance.', 'B. Yes, he signed it this morning.', 'C. We travel by train.'],
        answer: 1,
        prompt: 'Nghe câu hỏi và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        explain: 'Câu hỏi Yes/No về phê duyệt đơn công tác → B: "Vâng, ông ấy đã ký sáng nay rồi" (approve ↔ signed).'
      },
      {
        id: 'mp_3', section: 'L', part: 'Part 2',
        audio: 'Why was the software demonstration postponed?',
        audioOptions: ['A. Because the presenter caught a cold.', 'B. In Conference Room B.', 'C. It costs two hundred dollars.'],
        answer: 0,
        prompt: 'Nghe câu hỏi và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        explain: 'Hỏi "Why" (Tại sao) → A đưa lý do: "Bởi vì người thuyết trình bị cảm lạnh".'
      },
      {
        id: 'mp_4', section: 'L', part: 'Part 3',
        audio: 'Woman: Excuse me, is this seat taken? Man: No, please go ahead. Are you also here for the digital marketing workshop? Woman: Yes, I heard the keynote speaker is fantastic, though I’m worried we might start late since the projector isn’t working yet.',
        prompt: 'What is the woman concerned about?',
        options: ['Finding an empty chair', 'A possible delay in the workshop', 'The quality of the speaker', 'Missing her train home'],
        answer: 1,
        explain: 'Nữ nói "I’m worried we might start late since the projector isn’t working yet" → lo ngại buổi hội thảo bị trễ (possible delay).'
      },
      {
        id: 'mp_5', section: 'L', part: 'Part 4',
        audio: 'Welcome aboard Express Train 104 bound for Kyoto. Please note that the dining car is located in Car 4 and serves hot beverages and sandwiches throughout the journey. Passengers wishing to use our complimentary wireless internet may connect to the RailFree network without a password.',
        prompt: 'What is offered in Car 4?',
        options: ['Luggage storage', 'Free Wi-Fi routers', 'Food and drinks', 'Ticket upgrades'],
        answer: 2,
        explain: 'Toa số 4 là toa ăn uống ("dining car... serves hot beverages and sandwiches") → Food and drinks.'
      },
      {
        id: 'mp_6', section: 'L', part: 'Part 4',
        audio: 'Hello Ms. Garcia, this is Dr. Miller’s dental clinic calling to remind you of your teeth cleaning appointment tomorrow at 10:30 A.M. If you need to reschedule, please call us at least 24 hours ahead to avoid a $25 cancellation fee.',
        prompt: 'Why should Ms. Garcia call 24 hours in advance if she cannot come?',
        options: ['To request a different dentist', 'To avoid paying a fee', 'To confirm her home address', 'To receive a discount coupon'],
        answer: 1,
        explain: '"to avoid a $25 cancellation fee" → tránh bị mất phí hủy lịch.'
      },
      {
        id: 'mp_7', section: 'R', part: 'Part 5',
        prompt: 'Our customer service team always responds _____ to online inquiries.',
        options: ['prompt', 'promptly', 'promptness', 'prompted'],
        answer: 1,
        explain: 'Cần trạng từ bổ nghĩa cho động từ "responds" → chọn "promptly" (nhanh chóng).'
      },
      {
        id: 'mp_8', section: 'R', part: 'Part 5',
        prompt: 'The factory _____ over fifty thousand electric bicycles since January.',
        options: ['produces', 'produced', 'has produced', 'will produce'],
        answer: 2,
        explain: 'Có dấu hiệu "since January" → chia Hiện tại hoàn thành "has produced".'
      },
      {
        id: 'mp_9', section: 'R', part: 'Part 5',
        prompt: '_____ the heavy rain, the outdoor food festival attracted thousands of visitors.',
        options: ['Although', 'Despite', 'Because', 'While'],
        answer: 1,
        explain: 'Sau chỗ trống là cụm danh từ "the heavy rain" mang nghĩa tương phản → chọn giới từ "Despite".'
      },
      {
        id: 'mp_10', section: 'R', part: 'Part 5',
        prompt: 'All equipment purchased from TechNova is covered by a two-year _____ against manufacturing defects.',
        options: ['warranty', 'itinerary', 'vacancy', 'salary'],
        answer: 0,
        explain: 'Thiết bị được bảo vệ bởi "chế độ bảo hành" 2 năm trước lỗi sản xuất → chọn "warranty".'
      },
      {
        id: 'mp_11', section: 'R', part: 'Part 5',
        prompt: 'The brochure _____ yesterday contains several updated pricing tables.',
        options: ['distributing', 'distributed', 'distributes', 'was distributed'],
        answer: 1,
        explain: 'Câu đã có động từ chính "contains". Rút gọn mệnh đề quan hệ bị động "which was distributed yesterday" → "distributed".'
      },
      {
        id: 'mp_12', section: 'R', part: 'Part 7',
        passage: '<strong>NOTICE:</strong> Starting May 1, the Cedar Grove Library will extend its weekday hours until 9:00 P.M. However, the computer lab will still close at 8:30 P.M. to allow staff to shut down the terminals. Weekend hours remain unchanged (10:00 A.M. – 5:00 P.M.).',
        prompt: 'What is stated about the computer lab starting May 1?',
        options: ['It will remain open until 9:00 P.M.', 'It will close thirty minutes before the library.', 'It will be closed on weekends.', 'It is getting brand-new computers.'],
        answer: 1,
        explain: 'Thư viện mở tới 9:00 tối nhưng phòng máy vẫn đóng lúc 8:30 tối → đóng trước thư viện 30 phút.'
      }
    ]
  },

  {
    id: 'mock_750',
    title: 'Đề Thi Thử Cán Mốc 750 TOEIC (Unlock 800+)',
    badge: 'Đạt ≥ 750 để mở khóa 800+ 🏆 · 15 phút',
    level: 'Mục tiêu 750 TOEIC',
    requires800: false,
    durationSec: 900,
    maxScale: 840,
    description: '14 câu chuẩn cấu trúc Part 2–7 mức độ 650–780 TOEIC. Đạt ≥ 750 điểm quy đổi (tối thiểu 11/14 câu đúng) sẽ CHÍNH THỨC MỞ KHÓA GIỚI HẠN 800+!',
    questions: [
      {
        id: 'm750_1', section: 'L', part: 'Part 2',
        audio: 'Has the graphic designer sent the final logo yet?',
        audioOptions: ['A. She said she needs another hour to tweak the colors.', 'B. Yes, it is a very logical decision.', 'C. At the design studio downtown.'],
        prompt: 'Nghe và chọn câu trả lời tự nhiên nhất (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Câu trả lời gián tiếp: "Cô ấy nói cần thêm 1 tiếng nữa để chỉnh màu" (hàm ý: chưa gửi).'
      },
      {
        id: 'm750_2', section: 'L', part: 'Part 2',
        audio: 'Should we ship the prototype by courier or air mail?',
        audioOptions: ['A. Whichever gets it to Berlin by Thursday.', 'B. Yes, I mailed it already.', 'C. A very reliable ship.'],
        prompt: 'Nghe và chọn đáp án đúng cho câu hỏi lựa chọn (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Câu hỏi "A or B" → A trả lời trung lập theo điều kiện: "Cách nào đưa tới Berlin kịp thứ Năm cũng được".'
      },
      {
        id: 'm750_3', section: 'L', part: 'Part 2',
        audio: 'You remembered to turn off the coffee machine in the break room, didn’t you?',
        audioOptions: ['A. I take mine with milk and sugar.', 'B. It shuts off automatically after thirty minutes.', 'C. The room is being painted.'],
        prompt: 'Nghe câu hỏi đuôi và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 1,
        explain: 'B trấn an hợp lý: "Nó tự động tắt sau 30 phút mà". A và C là bẫy lặp từ coffee/room.'
      },
      {
        id: 'm750_4', section: 'L', part: 'Part 3',
        audio: 'Man: Priya, our booth at next month’s trade show is going to be smaller than last year, so we can’t bring the large interactive display. Woman: That’s a shame, clients loved testing the software on it. What if we bring four tablets mounted on sleek stands instead? Man: Great idea! That saves space and shipping fees. Could you check if the IT department has spare tablets we can borrow?',
        prompt: 'Why will the speakers NOT use the large interactive display?',
        options: ['It stopped working recently.', 'Their exhibition space is smaller this year.', 'The trade show banned electronic screens.', 'The shipping company lost it.'],
        answer: 1,
        explain: '"our booth... is going to be smaller than last year" → exhibition space is smaller.'
      },
      {
        id: 'm750_5', section: 'L', part: 'Part 3',
        audio: 'Man: Priya, our booth at next month’s trade show is going to be smaller than last year, so we can’t bring the large interactive display. Woman: That’s a shame, clients loved testing the software on it. What if we bring four tablets mounted on sleek stands instead? Man: Great idea! That saves space and shipping fees. Could you check if the IT department has spare tablets we can borrow?',
        prompt: 'What does the man ask Priya to do?',
        options: ['Order four new stands online', 'Design a smaller brochure', 'Ask the IT team about available tablets', 'Compare shipping rates'],
        answer: 2,
        explain: 'Câu cuối: "Could you check if the IT department has spare tablets we can borrow?" → Ask IT team about available tablets.'
      },
      {
        id: 'm750_6', section: 'L', part: 'Part 4',
        audio: 'Good afternoon, team. Before we wrap up today’s briefing, I have an exciting update about our downtown flagship store. After six months of remodeling, the grand reopening is officially set for Saturday, April 18. Because we anticipate heavy foot traffic throughout the weekend, we are offering time-and-a-half pay to any warehouse or office staff willing to help out on the sales floor. Please add your name to the volunteer sheet in the break room by Wednesday.',
        prompt: 'What incentive is offered to staff who work during the reopening weekend?',
        options: ['Extra vacation days', 'Higher hourly pay', 'Free store merchandise', 'A catered lunch'],
        answer: 1,
        explain: '"time-and-a-half pay" (lương 150%) = Higher hourly pay.'
      },
      {
        id: 'm750_7', section: 'L', part: 'Part 4',
        audio: 'Good afternoon, team. Before we wrap up today’s briefing, I have an exciting update about our downtown flagship store. After six months of remodeling, the grand reopening is officially set for Saturday, April 18. Because we anticipate heavy foot traffic throughout the weekend, we are offering time-and-a-half pay to any warehouse or office staff willing to help out on the sales floor. Please add your name to the volunteer sheet in the break room by Wednesday.',
        prompt: 'How can interested employees sign up?',
        options: ['By emailing the store manager', 'By writing their name on a posted list', 'By calling human resources', 'By attending Wednesday’s meeting'],
        answer: 1,
        explain: '"add your name to the volunteer sheet in the break room" → writing their name on a posted list.'
      },
      {
        id: 'm750_8', section: 'R', part: 'Part 5',
        prompt: 'The revised budget allocates _____ more funding to renewable energy research than last year.',
        options: ['very', 'significantly', 'too', 'so'],
        answer: 1,
        explain: 'Nhấn mạnh so sánh hơn ("more funding") → dùng trạng từ "significantly" (đáng kể). Không dùng "very" trước so sánh hơn.'
      },
      {
        id: 'm750_9', section: 'R', part: 'Part 5',
        prompt: 'All visiting contractors must be accompanied by an authorized staff member _____ on company premises.',
        options: ['while', 'during', 'despite', 'within'],
        answer: 0,
        explain: 'Rút gọn mệnh đề trạng ngữ: "while (they are) on company premises". "During" chỉ đi trực tiếp với danh từ chỉ khoảng thời gian (during the visit).'
      },
      {
        id: 'm750_10', section: 'R', part: 'Part 5',
        prompt: 'Due to a _____ in raw material costs, the board postponed the product price reduction.',
        options: ['fluctuate', 'fluctuated', 'fluctuation', 'fluctuating'],
        answer: 2,
        explain: 'Sau mạo từ "a" và trước giới từ "in" cần Danh từ → "fluctuation" (sự biến động).'
      },
      {
        id: 'm750_11', section: 'R', part: 'Part 5',
        prompt: 'Ms. Morales will oversee the Tokyo branch until a permanent director _____.',
        options: ['will appoint', 'is appointed', 'will be appointed', 'appointed'],
        answer: 1,
        explain: 'Sau mệnh đề thời gian "until" KHÔNG dùng "will", chia Hiện tại đơn; và giám đốc "được bổ nhiệm" (bị động) → "is appointed".'
      },
      {
        id: 'm750_12', section: 'R', part: 'Part 6',
        passage: 'Dear Valued Subscriber,<br/>Thank you for using CloudVault storage. We are upgrading our European servers on Sunday from 2:00 A.M. to 4:00 A.M. UTC. Although your files will remain completely secure, upload speeds may be temporarily _____ during this two-hour window.',
        prompt: 'Choose the best word to fill the blank:',
        options: ['reduced', 'reducing', 'reduction', 'reduce'],
        answer: 0,
        explain: 'Cấu trúc bị động: may be (temporarily) + V3 → "reduced" (tốc độ tải lên có thể tạm thời bị giảm).'
      },
      {
        id: 'm750_13', section: 'R', part: 'Part 7',
        passage: '<strong>E-MAIL · Subject: Catering Quote Adjustment</strong><br/>Hi Chef Marco, thank you for the $2,400 quote for our 80-person awards banquet on June 15. Unfortunately, our headcount just rose to 95 guests, and three of them have severe nut allergies. Could you update the quote and confirm that all desserts can be prepared in a nut-free kitchen? We’ll send the 50% deposit as soon as we receive the revised figure. — Claire',
        prompt: 'What is NOT mentioned as a reason for Claire’s e-mail?',
        options: ['An increase in guest attendance', 'Special dietary needs', 'A change in the banquet date', 'A request for an updated price'],
        answer: 2,
        explain: 'Câu hỏi NOT kinh điển Part 7: Có tăng khách (80 → 95), có dị ứng hạt (dietary needs), có yêu cầu báo giá mới (update the quote), KHÔNG hề đổi ngày June 15!'
      },
      {
        id: 'm750_14', section: 'R', part: 'Part 7',
        passage: '<strong>E-MAIL · Subject: Catering Quote Adjustment</strong><br/>Hi Chef Marco, thank you for the $2,400 quote for our 80-person awards banquet on June 15. Unfortunately, our headcount just rose to 95 guests, and three of them have severe nut allergies. Could you update the quote and confirm that all desserts can be prepared in a nut-free kitchen? We’ll send the 50% deposit as soon as we receive the revised figure. — Claire',
        prompt: 'When will Claire’s organization pay the deposit?',
        options: ['Immediately after Chef Marco sends the revised quote', 'On the evening of June 15', 'Before the final guest count is known', 'Only after tasting the desserts'],
        answer: 0,
        explain: '"We’ll send the 50% deposit as soon as we receive the revised figure" → ngay sau khi nhận báo giá mới.'
      }
    ]
  },

  {
    id: 'mock_800',
    title: 'Đề Thử Thách Đỉnh Cao 800+ TOEIC (Mastery)',
    badge: 'Độ khó 800–880 🏆 · 15 phút',
    level: 'Chinh phục 800+ TOEIC',
    requires800: true,
    durationSec: 900,
    maxScale: 940,
    description: 'Chuyên biệt cho mục tiêu sau 750: Part 2 gián tiếp, Part 3–4 Hàm ý người nói, Part 5 Đảo ngữ/Giả định/C1 Collocations, và Part 7 suy luận sâu.',
    questions: [
      {
        id: 'm800_1', section: 'L', part: 'Part 2 (Indirect)',
        audio: 'Aren’t we supposed to submit the customs paperwork before noon?',
        audioOptions: ['A. The customs officer was very polite.', 'B. David already uploaded it to the portal an hour ago.', 'C. Yes, the paper is on my desk.'],
        prompt: 'Chọn đáp án chuẩn 800+ (Part 2 gián tiếp):',
        options: ['A', 'B', 'C'],
        answer: 1,
        explain: 'Câu hỏi nhắc hạn nộp hồ sơ hải quan → B trả lời gián tiếp cực tự nhiên: "David đã tải nó lên cổng thông tin cách đây 1 tiếng rồi" (submit ↔ uploaded).'
      },
      {
        id: 'm800_2', section: 'L', part: 'Part 2 (Indirect)',
        audio: 'Why don’t we ask an outside agency to handle the social media campaign?',
        audioOptions: ['A. That’s worth looking into once we check the budget.', 'B. He works outside on weekends.', 'C. The campaign launched in May.'],
        prompt: 'Chọn đáp án chuẩn 800+ (Đề xuất):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: '"Why don’t we..." là lời đề xuất → A đồng tình có điều kiện: "Đáng để cân nhắc đấy, sau khi mình kiểm tra ngân sách".'
      },
      {
        id: 'm800_3', section: 'L', part: 'Part 3 (Implied Meaning)',
        audio: 'Woman: Ben, I just reviewed the supplier contract from Meridien Textiles, and they want a 40% price increase starting in July. Man: Forty percent? For the exact same fabric grade? Woman: Right, they cited higher shipping insurance costs. Man: Well, we still have three other certified mills in Da Nang that sent us samples last quarter.',
        prompt: 'What does the man mean when he says, "we still have three other certified mills in Da Nang that sent us samples last quarter"?',
        options: [
          'They should consider switching to a different supplier.',
          'The samples from Da Nang were low quality.',
          'Meridien Textiles operates three factories in Da Nang.',
          'He wants to delay production until next quarter.'
        ],
        answer: 0,
        explain: 'HÀM Ý 800+: Nhà cung cấp hiện tại đòi tăng giá 40% → Nam nhắc đến 3 nhà máy đạt chuẩn khác đã gửi mẫu → hàm ý nên cân nhắc ĐỔI NHÀ CUNG CẤP.'
      },
      {
        id: 'm800_4', section: 'L', part: 'Part 4 (Implied Meaning)',
        audio: 'Good morning everyone. As you know, our customer support hotline has seen a 35% surge in calls since the release of Version 4.0. While I appreciate everyone staying late last week, I’m sure none of you want to keep working twelve-hour shifts all summer. That’s why management has approved hiring six temporary specialists starting Monday, and we’re also launching an automated chat guide on our website.',
        prompt: 'What does the speaker imply by saying "I’m sure none of you want to keep working twelve-hour shifts all summer"?',
        options: [
          'Summer vacations have been canceled.',
          'The current workload is unsustainable and needs relief.',
          'Employees will receive overtime bonuses.',
          'Version 4.0 will be withdrawn from the market.'
        ],
        answer: 1,
        explain: 'Câu nói nhằm thừa nhận khối lượng công việc tăng ca 12 tiếng/ngày hiện tại không thể kéo dài và công ty phải giải tỏa tải (tuyển thêm 6 người + chatbot).'
      },
      {
        id: 'm800_5', section: 'L', part: 'Part 4',
        audio: 'Good morning everyone. As you know, our customer support hotline has seen a 35% surge in calls since the release of Version 4.0. While I appreciate everyone staying late last week, I’m sure none of you want to keep working twelve-hour shifts all summer. That’s why management has approved hiring six temporary specialists starting Monday, and we’re also launching an automated chat guide on our website.',
        prompt: 'Besides hiring additional staff, how will the company reduce call volume?',
        options: ['By shortening hotline hours', 'By rolling out an online chat assistant', 'By training engineers to answer phones', 'By sending printed manuals to users'],
        answer: 1,
        explain: '"launching an automated chat guide on our website" → paraphrase thành "rolling out an online chat assistant".'
      },
      {
        id: 'm800_6', section: 'R', part: 'Part 5 (Subjunctive)',
        prompt: 'The regulatory agency mandated that every regional bank _____ an independent cybersecurity audit annually.',
        options: ['undergoes', 'underwent', 'undergo', 'undergoing'],
        answer: 2,
        explain: 'Câu giả định 800+: mandate that + S + V0 → chọn nguyên thể "undergo" dù chủ ngữ "every regional bank" là số ít!'
      },
      {
        id: 'm800_7', section: 'R', part: 'Part 5 (Inversion)',
        prompt: '_____ the procurement team negotiated a fixed-rate contract in January, the firm would have avoided the recent tariff hike.',
        options: ['Should', 'Were', 'Had', 'Provided'],
        answer: 2,
        explain: 'Vế chính "would have avoided" (Loại 3), vế đầu có V3 "negotiated" → Đảo ngữ điều kiện loại 3: "Had + S + V3".'
      },
      {
        id: 'm800_8', section: 'R', part: 'Part 5 (Vocab C1)',
        prompt: 'Although the startup’s initial forecast seemed overly optimistic, third-quarter earnings figures _____ the CEO’s projections.',
        options: ['corroborated', 'mitigated', 'waived', 'stipulated'],
        answer: 0,
        explain: 'Dù dự báo ban đầu nghe có vẻ quá lạc quan, số liệu quý 3 đã "chứng thực / xác nhận bằng bằng chứng" dự phóng của CEO → chọn "corroborated".'
      },
      {
        id: 'm800_9', section: 'R', part: 'Part 5 (Vocab C1)',
        prompt: 'Without a clear _____ plan, a single port closure could halt assembly across all three plants.',
        options: ['contingency', 'repercussion', 'discrepancy', 'patronage'],
        answer: 0,
        explain: 'Collocation vàng 800+: "contingency plan" (kế hoạch dự phòng rủi ro bất ngờ).'
      },
      {
        id: 'm800_10', section: 'R', part: 'Part 5 (Grammar C1)',
        prompt: 'Not only _____ the prototype ahead of schedule, but the engineers also reduced manufacturing costs by 18 percent.',
        options: ['the engineers completed', 'did the engineers complete', 'have completed the engineers', 'completed the engineers'],
        answer: 1,
        explain: 'Đảo ngữ phủ định đầu câu 800+: "Not only + trợ động từ (did) + S + V0, but ... also..." → chọn "did the engineers complete".'
      },
      {
        id: 'm800_11', section: 'R', part: 'Part 7 (Inference)',
        passage: '<strong>PRESS RELEASE:</strong> Solaris Energy announced today that it has reached a unanimous board decision to acquire GridPulse Analytics, a four-year-old software startup specializing in smart-grid forecasting. While financial terms were not disclosed, analysts note that GridPulse’s existing contracts with twelve European utilities will give Solaris immediate entry into a lucrative market where it previously held no operational footprint.',
        prompt: 'What can be inferred about Solaris Energy prior to this acquisition?',
        options: [
          'It struggled to retain its board members.',
          'It did not operate in the European utility sector.',
          'It had already developed smart-grid software in-house.',
          'It disclosed the exact purchase price to European regulators.'
        ],
        answer: 1,
        explain: 'Suy luận từ cụm "where it previously held no operational footprint" → trước thương vụ này, Solaris CHƯA có hoạt động tại thị trường điện lực châu Âu.'
      },
      {
        id: 'm800_12', section: 'R', part: 'Part 7 (Synonym in Context)',
        passage: '<strong>PRESS RELEASE:</strong> Solaris Energy announced today that it has reached a unanimous board decision to acquire GridPulse Analytics, a four-year-old software startup specializing in smart-grid forecasting. While financial terms were not disclosed, analysts note that GridPulse’s existing contracts with twelve European utilities will give Solaris immediate entry into a lucrative market where it previously held no operational footprint.',
        prompt: 'The word "lucrative" in the passage is closest in meaning to:',
        options: ['profitable', 'competitive', 'regulated', 'experimental'],
        answer: 0,
        explain: '"lucrative market" = thị trường sinh lời cao = "profitable".'
      }
    ]
  },

  // ================= ĐỀ THỰC CHIẾN CHUẨN ETS 2024 =================
  {
    id: 'mock_ets_2024',
    title: 'Đề Thực Chiến Chuẩn ETS 2024 (Đủ Part 1–7)',
    badge: 'Chuẩn ETS 2024 · 18 phút',
    sourceTag: 'Tổng hợp cấu trúc ETS Handbook & Đề 2024',
    category: 'ets',
    level: 'Mục tiêu 550–750 TOEIC',
    requires800: false,
    durationSec: 1080,
    maxScale: 860,
    description: '16 câu tuyển chọn bám sát đề mẫu chính thức ETS và xu hướng thi thật 2024: đủ cả Part 1 tranh, Part 2 bẫy Wh-/gián tiếp, Part 3 đổi trả máy in, Part 4 bảo trì nhà xe, Part 5–6–7.',
    questions: [
      {
        id: 'e24_1', section: 'L', part: 'Part 1',
        svg: `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#eef2f7"/>
          <rect x="45" y="136" width="330" height="14" rx="4" fill="#92400e"/>
          <rect x="65" y="150" width="10" height="50" fill="#78350f"/>
          <rect x="345" y="150" width="10" height="50" fill="#78350f"/>
          <circle cx="130" cy="86" r="16" fill="#fed7aa" stroke="#1e293b" stroke-width="2"/>
          <path d="M108 136 C108 106 152 106 152 136 Z" fill="#1e3a8a"/>
          <circle cx="290" cy="86" r="16" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
          <path d="M268 136 C268 106 312 106 312 136 Z" fill="#0f766e"/>
          <rect x="175" y="122" width="44" height="14" rx="2" fill="#ffffff" stroke="#64748b"/>
          <rect x="232" y="120" width="16" height="16" rx="3" fill="#f59e0b"/>
        </svg>`,
        audioOptions: [
          'A. They are clearing off a table.',
          'B. They are painting a wall.',
          'C. They are sitting at a table.',
          'D. They are leaving the room.'
        ],
        prompt: 'Nhìn tranh và nghe 4 câu mô tả (Part 1 — Chuẩn ETS Handbook):',
        options: ['A', 'B', 'C', 'D'],
        answer: 2,
        explain: 'Câu mẫu kinh điển của ETS: hai người đang ngồi ở bàn làm việc ("They are sitting at a table"). Không ai dọn bàn (clearing off), sơn tường hay rời phòng.'
      },
      {
        id: 'e24_2', section: 'L', part: 'Part 1',
        svg: `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#e2e8f0"/>
          <rect x="25" y="25" width="370" height="32" rx="4" fill="#dc2626"/>
          <rect x="35" y="57" width="350" height="120" fill="#ffffff" stroke="#64748b" stroke-width="3"/>
          <!-- Potted flowers lined up in front of storefront -->
          <rect x="65" y="160" width="34" height="32" rx="3" fill="#b45309"/>
          <circle cx="82" cy="146" r="16" fill="#16a34a"/>
          <rect x="145" y="160" width="34" height="32" rx="3" fill="#b45309"/>
          <circle cx="162" cy="146" r="16" fill="#16a34a"/>
          <rect x="225" y="160" width="34" height="32" rx="3" fill="#b45309"/>
          <circle cx="242" cy="146" r="16" fill="#16a34a"/>
          <rect x="305" y="160" width="34" height="32" rx="3" fill="#b45309"/>
          <circle cx="322" cy="146" r="16" fill="#16a34a"/>
        </svg>`,
        audioOptions: [
          'A. Potted plants are lined up in front of a building.',
          'B. A gardener is trimming bushes near a fence.',
          'C. Customers are waiting outside a flower shop.',
          'D. Some chairs are being folded beneath an awning.'
        ],
        prompt: 'Nhìn tranh KHÔNG CÓ NGƯỜI và chọn mô tả đúng (Part 1 — Bẫy ETS):',
        options: ['A', 'B', 'C', 'D'],
        answer: 0,
        explain: 'Tranh KHÔNG có người → loại ngay B, C và bẫy bị động tiếp diễn "are being folded" (D). A đúng: "Các chậu cây được xếp thẳng hàng trước tòa nhà".'
      },
      {
        id: 'e24_3', section: 'L', part: 'Part 2',
        audio: 'Where is the meeting room?',
        audioOptions: [
          'A. To discuss the budget.',
          'B. On the second floor.',
          'C. Yes, I did.'
        ],
        prompt: 'Nghe câu hỏi chuẩn ETS và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 1,
        explain: 'Hỏi địa điểm "Where" → B trả lời vị trí chính xác: "Ở tầng hai" (On the second floor). A trả lời cho "Why", C là bẫy Yes/No.'
      },
      {
        id: 'e24_4', section: 'L', part: 'Part 2',
        audio: 'When is the quarterly audit scheduled to begin?',
        audioOptions: [
          'A. Ask Helen—she is coordinating the timeline.',
          'B. In the main auditorium.',
          'C. About four quarters.'
        ],
        prompt: 'Nghe câu hỏi và chọn phản hồi tự nhiên nhất (Part 2 — Gián tiếp ETS):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Mẫu trả lời "chuyển người phụ trách" kinh điển của ETS Part 2: "Ask Helen—she is coordinating the timeline". B là bẫy âm "audit/auditorium", C lặp từ "quarter".'
      },
      {
        id: 'e24_5', section: 'L', part: 'Part 2',
        audio: 'Let’s review the brochure proofs before lunch.',
        audioOptions: [
          'A. That sounds like a good plan.',
          'B. The sandwich shop on Fifth Avenue.',
          'C. No, it hasn’t been proven.'
        ],
        prompt: 'Nghe lời đề xuất và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Câu đề nghị "Let’s..." → A đồng tình tự nhiên ("Nghe hợp lý đấy"). B lặp ngữ cảnh lunch, C bẫy đồng âm proofs/proven.'
      },
      {
        id: 'e24_6', section: 'L', part: 'Part 3',
        audio: 'Man: Excuse me, I bought this printer here yesterday, but it doesn’t seem to connect to my laptop properly. I’d like to return it for a refund. Woman: I’m sorry to hear that. Do you have your receipt and the original packaging? Man: Yes, they’re right here in this bag. Woman: Great, let me process the refund back to your credit card right away.',
        prompt: 'Why is the man talking to the woman?',
        options: ['To cancel an online order', 'To return a defective product', 'To redeem a gift card', 'To renew a warranty'],
        answer: 1,
        explain: 'Mẫu hội thoại chính thức ETS: "bought this printer... doesn’t connect properly. I’d like to return it for a refund" → Paraphrase thành "To return a defective product".'
      },
      {
        id: 'e24_7', section: 'L', part: 'Part 3',
        audio: 'Man: Excuse me, I bought this printer here yesterday, but it doesn’t seem to connect to my laptop properly. I’d like to return it for a refund. Woman: I’m sorry to hear that. Do you have your receipt and the original packaging? Man: Yes, they’re right here in this bag. Woman: Great, let me process the refund back to your credit card right away.',
        prompt: 'What does the woman ask the man for?',
        options: ['His laptop serial number', 'A photo ID card', 'Proof of purchase and the box', 'A technician’s inspection report'],
        answer: 2,
        explain: '"receipt and the original packaging" được paraphrase chuẩn ETS thành "Proof of purchase and the box".'
      },
      {
        id: 'e24_8', section: 'L', part: 'Part 4',
        audio: 'Attention all employees. Please be advised that the main employee parking garage will be closed for routine maintenance from Friday, October 12 at 6:00 P.M. through Sunday, October 14. All vehicles must be removed by 5:00 P.M. on Friday. Any cars left inside after this time will be towed at the owner’s expense. Alternate parking is available in the North Lot.',
        prompt: 'What is stated about the main employee parking garage?',
        options: ['It will be permanently closed.', 'It is undergoing routine maintenance.', 'It requires a new security pass.', 'It has expanded its capacity.'],
        answer: 1,
        explain: 'Thông báo mẫu chuẩn ETS: "closed for routine maintenance" → khớp trực tiếp đáp án B.'
      },
      {
        id: 'e24_9', section: 'L', part: 'Part 4',
        audio: 'Attention all employees. Please be advised that the main employee parking garage will be closed for routine maintenance from Friday, October 12 at 6:00 P.M. through Sunday, October 14. All vehicles must be removed by 5:00 P.M. on Friday. Any cars left inside after this time will be towed at the owner’s expense. Alternate parking is available in the North Lot.',
        prompt: 'Where should employees park during the weekend?',
        options: ['Along the main street', 'In the North Lot', 'Behind the cafeteria', 'In the visitor basement'],
        answer: 1,
        explain: 'Câu cuối: "Alternate parking is available in the North Lot" → đỗ xe thay thế tại North Lot.'
      },
      {
        id: 'e24_10', section: 'R', part: 'Part 5',
        prompt: 'Mr. Chen will lead the marketing department _____ Ms. Taylor returns from maternity leave.',
        options: ['during', 'until', 'quite', 'whereas'],
        answer: 1,
        explain: 'Câu mẫu ETS chính thức: sau chỗ trống là mệnh đề S + V ("Ms. Taylor returns...") chỉ mốc kết thúc thời gian → chọn liên từ "until" (cho đến khi).'
      },
      {
        id: 'e24_11', section: 'R', part: 'Part 5',
        prompt: 'Mr. Henderson handled the corporate merger negotiations very _____, earning praise from the executive board.',
        options: ['skill', 'skillful', 'skillfully', 'skillfulness'],
        answer: 2,
        explain: 'Xu hướng ETS 2024: cần TRẠNG TỪ bổ nghĩa cho động từ "handled" (xử lý cuộc đàm phán rất khéo léo) → chọn "skillfully".'
      },
      {
        id: 'e24_12', section: 'R', part: 'Part 5',
        prompt: 'Employees are required to comply _____ safety regulations at all times while inside the manufacturing facility.',
        options: ['in', 'with', 'for', 'on'],
        answer: 1,
        explain: 'Cụm giới từ cố định tần suất cao nhất ETS Part 5: "comply WITH" (tuân thủ quy định).'
      },
      {
        id: 'e24_13', section: 'R', part: 'Part 6',
        passage: '<strong>MEMO · Office Renovation Schedule</strong><br/>We are pleased to announce that the office renovation project will begin next Monday. <strong>[1] _____</strong> the construction period, some areas of the office will be temporarily unavailable. The renovation is <strong>[2] _____</strong> to take approximately three weeks to complete.',
        prompt: 'Choose the best word for blank [1]:',
        options: ['Unless', 'During', 'While', 'Except'],
        answer: 1,
        explain: 'Sau chỗ trống [1] là cụm danh từ chỉ khoảng thời gian "the construction period" → dùng giới từ "During".'
      },
      {
        id: 'e24_14', section: 'R', part: 'Part 6',
        passage: '<strong>MEMO · Office Renovation Schedule</strong><br/>We are pleased to announce that the office renovation project will begin next Monday. <strong>[1] During</strong> the construction period, some areas of the office will be temporarily unavailable. The renovation is <strong>[2] _____</strong> to take approximately three weeks to complete.',
        prompt: 'Choose the best word for blank [2]:',
        options: ['expected', 'expressed', 'excited', 'examined'],
        answer: 0,
        explain: 'Cấu trúc bị động dự báo chuẩn ETS Part 6: "be expected to V" (được dự kiến sẽ mất khoảng 3 tuần).'
      },
      {
        id: 'e24_15', section: 'R', part: 'Part 7',
        passage: '<strong>HARBORVIEW CAFÉ — LOYALTY PROGRAM UPDATE</strong><br/>Starting November 1, our paper punch cards will be phased out in favor of the HarborView Rewards App. Customers with partially stamped paper cards may transfer their remaining points to the app at any register before November 30. As a welcome bonus, anyone who downloads the app before November 15 will receive a complimentary medium coffee.',
        prompt: 'What must customers with paper punch cards do before November 30?',
        options: ['Mail their cards to headquarters', 'Convert their points to the mobile app at a register', 'Buy a medium coffee at full price', 'Create a new paper card'],
        answer: 1,
        explain: '"transfer their remaining points to the app at any register before November 30" → transfer = convert.'
      },
      {
        id: 'e24_16', section: 'R', part: 'Part 7',
        passage: '<strong>HARBORVIEW CAFÉ — LOYALTY PROGRAM UPDATE</strong><br/>Starting November 1, our paper punch cards will be phased out in favor of the HarborView Rewards App. Customers with partially stamped paper cards may transfer their remaining points to the app at any register before November 30. As a welcome bonus, anyone who downloads the app before November 15 will receive a complimentary medium coffee.',
        prompt: 'How can a customer earn a free beverage?',
        options: ['By referring two friends', 'By installing the app before mid-November', 'By visiting on November 30', 'By purchasing a pastry'],
        answer: 1,
        explain: '"downloads the app before November 15 will receive a complimentary medium coffee" → complimentary = free, before November 15 = before mid-November.'
      }
    ]
  },

  // ================= ĐỀ THỰC CHIẾN CHUẨN ETS 2025 =================
  {
    id: 'mock_ets_2025',
    title: 'Đề Thực Chiến Chuẩn ETS 2025 (Text Chain & Graphic)',
    badge: 'Chuẩn ETS 2025 · 18 phút',
    sourceTag: 'Xu hướng ETS 2025–2026: Chat 3 người & Biểu đồ',
    category: 'ets',
    level: 'Mục tiêu 650–800 TOEIC',
    requires800: false,
    durationSec: 1080,
    maxScale: 880,
    description: '16 câu cập nhật đúng dạng đề ETS 2025–2026: hội thoại 3 người kèm bảng giá, Part 6 điền cả câu, và Part 7 Chuỗi tin nhắn Text Message Chain có mốc giờ.',
    questions: [
      {
        id: 'e25_1', section: 'L', part: 'Part 1',
        svg: `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#f1f5f9"/>
          <!-- Copy machine -->
          <rect x="210" y="75" width="135" height="115" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>
          <rect x="225" y="92" width="105" height="24" rx="3" fill="#334155"/>
          <rect x="230" y="132" width="95" height="18" fill="#94a3b8"/>
          <rect x="230" y="158" width="95" height="18" fill="#94a3b8"/>
          <!-- Woman standing operating copier holding papers -->
          <circle cx="145" cy="70" r="16" fill="#fed7aa" stroke="#1e293b" stroke-width="2"/>
          <path d="M125 130 C125 96 165 96 165 130 L162 190 L128 190 Z" fill="#2563eb"/>
          <line x1="162" y1="110" x2="215" y2="104" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
          <rect x="196" y="90" width="20" height="26" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
        </svg>`,
        audioOptions: [
          'A. A woman is operating a copy machine.',
          'B. A technician is unplugging a computer monitor.',
          'C. Papers are scattered across the hallway floor.',
          'D. Two colleagues are shaking hands near a desk.'
        ],
        prompt: 'Nhìn tranh và chọn câu mô tả chính xác (Part 1):',
        options: ['A', 'B', 'C', 'D'],
        answer: 0,
        explain: 'Một người phụ nữ đang đứng thao tác với máy photocopy ("operating a copy machine").'
      },
      {
        id: 'e25_2', section: 'L', part: 'Part 2',
        audio: 'Haven’t the keynote slides been uploaded to the shared drive yet?',
        audioOptions: [
          'A. The drive took nearly an hour because of traffic.',
          'B. Mark is adding the latest sales graph right now.',
          'C. Yes, the speaker’s hotel is downtown.'
        ],
        prompt: 'Nghe câu hỏi phủ định và chọn đáp án đúng (Part 2 — Bẫy đa nghĩa):',
        options: ['A', 'B', 'C'],
        answer: 1,
        explain: 'Bẫy từ đa nghĩa ETS 2025: "shared drive" (ổ đĩa dùng chung) vs A "drive" (lái xe)! Đáp án đúng là B: "Mark đang thêm biểu đồ doanh số mới nhất ngay lúc này" (hàm ý: sắp xong).'
      },
      {
        id: 'e25_3', section: 'L', part: 'Part 2',
        audio: 'Would you like me to reserve a booth or a quiet table in the corner?',
        audioOptions: [
          'A. The corner table would be better for our discussion.',
          'B. Yes, I reserved two books.',
          'C. At the reception desk.'
        ],
        prompt: 'Nghe câu hỏi lựa chọn và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Chọn trực tiếp 1 trong 2 phương án ("The corner table would be better..."). B dính bẫy Yes/No và đồng âm booth/books.'
      },
      {
        id: 'e25_4', section: 'L', part: 'Part 2',
        audio: 'Our delivery van just broke down on Oak Street.',
        audioOptions: [
          'A. I’ll call the courier service to cover the afternoon route.',
          'B. Yes, the street is very wide.',
          'C. He delivered a great speech.'
        ],
        prompt: 'Nghe câu trần thuật nêu sự cố và chọn phản hồi hợp lý (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Xe giao hàng hỏng → A đưa ra giải pháp ngay lập tức: "Tôi sẽ gọi dịch vụ chuyển phát để chạy tuyến chiều thay".'
      },
      {
        id: 'e25_5', section: 'L', part: 'Part 3 (Graphic)',
        graphicHtml: `
          <table class="doc-data-table">
            <thead><tr><th>Service Package</th><th>Monthly Fee</th><th>Includes</th></tr></thead>
            <tbody>
              <tr><td>Starter</td><td>$49</td><td>5 users · Email support</td></tr>
              <tr><td>Growth</td><td>$99</td><td>20 users · Priority chat</td></tr>
              <tr><td>Enterprise</td><td>$199</td><td>Unlimited users · 24/7 phone</td></tr>
            </tbody>
          </table>`,
        audio: 'Woman: Hi Carlos, our customer support team just grew to eighteen agents, so our current Starter plan isn’t enough anymore. Man: Right, we definitely need to upgrade before Monday. Should we jump straight to Enterprise? Woman: Honestly, we don’t need 24/7 phone support yet, and twenty seats will cover us through the end of the year.',
        prompt: 'Look at the graphic. How much will the speakers’ company pay per month after upgrading?',
        options: ['$49', '$99', '$149', '$199'],
        answer: 1,
        explain: 'Câu hỏi biểu đồ chuẩn ETS 2025: Họ cần gói đủ 20 chỗ ("twenty seats") và chưa cần hỗ trợ điện thoại 24/7 → đối chiếu bảng là gói Growth = $99/tháng!'
      },
      {
        id: 'e25_6', section: 'L', part: 'Part 3',
        audio: 'Woman: Hi Carlos, our customer support team just grew to eighteen agents, so our current Starter plan isn’t enough anymore. Man: Right, we definitely need to upgrade before Monday. Should we jump straight to Enterprise? Woman: Honestly, we don’t need 24/7 phone support yet, and twenty seats will cover us through the end of the year.',
        prompt: 'Why does the company need to change its software plan?',
        options: ['The Starter plan is being discontinued.', 'Their support staff has expanded.', 'Customers complained about slow email replies.', 'The monthly fee recently increased.'],
        answer: 1,
        explain: '"our customer support team just grew to eighteen agents" → paraphrase thành "Their support staff has expanded".'
      },
      {
        id: 'e25_7', section: 'L', part: 'Part 4',
        audio: 'Welcome to the Greenfield Botanical Conservatory. Before we begin our guided walk through the Orchid Pavilion, please note that flash photography is not permitted inside the glasshouse, as bright flashes can disturb our rare nocturnal pollinators. Feel free to take regular photos, though! Also, our gift shop near the South Exit is offering twenty percent off all gardening handbooks today only.',
        prompt: 'What are visitors asked NOT to do inside the glasshouse?',
        options: ['Touch the orchids', 'Use camera flashes', 'Bring bottled water', 'Exit through the South door'],
        answer: 1,
        explain: '"flash photography is not permitted inside the glasshouse" → không dùng đèn flash máy ảnh.'
      },
      {
        id: 'e25_8', section: 'L', part: 'Part 4',
        audio: 'Welcome to the Greenfield Botanical Conservatory. Before we begin our guided walk through the Orchid Pavilion, please note that flash photography is not permitted inside the glasshouse, as bright flashes can disturb our rare nocturnal pollinators. Feel free to take regular photos, though! Also, our gift shop near the South Exit is offering twenty percent off all gardening handbooks today only.',
        prompt: 'What special promotion is mentioned?',
        options: ['Free guided tours on weekends', 'Discounted gardening books at the gift shop', 'Complimentary orchid seedlings', 'Half-price museum membership'],
        answer: 1,
        explain: '"offering twenty percent off all gardening handbooks today only" → Discounted gardening books.'
      },
      {
        id: 'e25_9', section: 'R', part: 'Part 5',
        prompt: 'Two of the regional warehouses are operating at full capacity, while _____ still has ample storage space available.',
        options: ['another', 'other', 'others', 'the other'],
        answer: 0,
        explain: 'Xu hướng ETS 2025 về từ hạn định: động từ sau chỗ trống chia số ít ("has") và không xác định tổng số nhà kho cụ thể (chỉ biết "two of the regional warehouses") → dùng đại từ số ít "another" (một nhà kho khác).'
      },
      {
        id: 'e25_10', section: 'R', part: 'Part 5',
        prompt: 'Sales of our home-office desks rose sharply this spring, _____ demand for traditional filing cabinets declined.',
        options: ['despite', 'whereas', 'due to', 'moreover'],
        answer: 1,
        explain: 'Nối 2 mệnh đề S + V mang nghĩa đối lập trực tiếp (doanh số bàn tăng mạnh >< nhu cầu tủ hồ sơ giảm) → chọn liên từ "whereas" (trong khi).'
      },
      {
        id: 'e25_11', section: 'R', part: 'Part 5',
        prompt: 'The logistics coordinator paid an extra courier charge to _____ the delivery of the medical sensors.',
        options: ['expedite', 'fluctuate', 'hesitate', 'reside'],
        answer: 0,
        explain: 'Trả thêm phí chuyển phát nhanh để "đẩy nhanh tiến độ giao hàng" → chọn "expedite" (từ vựng tủ ETS 750+).'
      },
      {
        id: 'e25_12', section: 'R', part: 'Part 6 (Sentence Insertion)',
        passage: '<strong>INTERNAL UPDATE:</strong> Beginning July 1, all travel reimbursement claims must be submitted through the new FinanceHub portal instead of via e-mail. <strong>[_____]</strong>. A ten-minute video walkthrough has been posted on the company intranet to help staff get started.',
        prompt: 'Which sentence best fits the blank in the paragraph?',
        options: [
          'Paper receipts should still be photographed and attached to each digital claim.',
          'The annual summer picnic will take place at Riverside Park.',
          'Last quarter’s electricity bill decreased by four percent.',
          'Several senior accountants attended a conference in Zurich.'
        ],
        answer: 0,
        explain: 'Câu điền đoạn văn Part 6 chuẩn ETS: mạch văn đang hướng dẫn nộp hồ sơ thanh toán công tác phí qua cổng mới → câu A nối tiếp trực tiếp về cách đính kèm hóa đơn vào đơn điện tử.'
      },
      {
        id: 'e25_13', section: 'R', part: 'Part 7 (Text Chain)',
        passage: '<strong>TEXT MESSAGE CHAIN</strong><br/><strong>10:15 A.M. — Mark Ronson (IT Support):</strong> Hi team, just a quick reminder that the server maintenance scheduled for tonight has been moved up. We will begin shutting down the system at 8:00 P.M. instead of midnight.<br/><strong>10:18 A.M. — Sarah Jenkins (Marketing):</strong> Thanks for the heads-up, Mark. Does this mean remote access will be cut off completely during the update?<br/><strong>10:19 A.M. — Mark Ronson (IT Support):</strong> That’s correct, Sarah. Nobody will be able to log in from home until the system reboot is finished tomorrow morning around 6:00 A.M.<br/><strong>10:22 A.M. — David Kim (Sales):</strong> Oh no. I was planning to upload the final Q3 client presentation files tonight before tomorrow’s early morning meeting.<br/><strong>10:25 A.M. — Sarah Jenkins (Marketing):</strong> You can always upload them to the shared cloud folder right now, David. I checked it earlier, and it’s still fully operational.<br/><strong>10:26 A.M. — David Kim (Sales):</strong> Good idea, Sarah. Let me wrap up the final formatting and put them there immediately. Thanks!',
        prompt: 'What is the purpose of Mark Ronson’s initial message?',
        options: ['To announce a delay in software updates', 'To report a sudden server malfunction', 'To notify staff of a schedule change for maintenance', 'To request feedback on remote network speeds'],
        answer: 2,
        explain: 'Dạng Text Message Chain chuẩn ETS 2024–2025: Mark nhắn "server maintenance scheduled for tonight has been moved up... at 8:00 P.M. instead of midnight" → thông báo thay đổi lịch bảo trì (schedule change).'
      },
      {
        id: 'e25_14', section: 'R', part: 'Part 7 (Text Chain)',
        passage: '<strong>TEXT MESSAGE CHAIN</strong><br/><strong>10:15 A.M. — Mark Ronson (IT Support):</strong> Server maintenance moved up to 8:00 P.M. instead of midnight.<br/><strong>10:19 A.M. — Mark Ronson:</strong> Nobody will be able to log in from home until the system reboot is finished tomorrow morning around 6:00 A.M.<br/><strong>10:25 A.M. — Sarah Jenkins:</strong> You can always upload them to the shared cloud folder right now, David.',
        prompt: 'What is indicated about remote access to the system?',
        options: ['It will remain open for Marketing staff only.', 'It will be unavailable overnight until morning.', 'It can be accessed through a temporary backup server.', 'It will be restored by midnight.'],
        answer: 1,
        explain: 'Mark xác nhận lúc 10:19 A.M.: không ai đăng nhập từ nhà được từ 8h tối đến 6h sáng hôm sau → unavailable overnight until morning.'
      },
      {
        id: 'e25_15', section: 'R', part: 'Part 7 (Text Chain — Intention)',
        passage: '<strong>10:22 A.M. — David Kim (Sales):</strong> Oh no. I was planning to upload the final Q3 client presentation files tonight before tomorrow’s early morning meeting.<br/><strong>10:25 A.M. — Sarah Jenkins (Marketing):</strong> You can always upload them to the shared cloud folder right now, David. I checked it earlier, and it’s still fully operational.',
        prompt: 'At 10:25 A.M., what does Sarah Jenkins mean when she writes, "You can always upload them to the shared cloud folder right now"?',
        options: ['She is suggesting an alternative solution to a problem.', 'She is asking David for a copy of the presentation files.', 'She is complaining about the slow speed of the cloud network.', 'She is reminding David of an upcoming meeting deadline.'],
        answer: 0,
        explain: 'Câu hỏi hàm ý theo mốc giờ cực kỳ phổ biến trong ETS 2024–2025: David lo tối nay không tải file lên được → Sarah gợi ý phương án thay thế (suggesting an alternative solution).'
      },
      {
        id: 'e25_16', section: 'R', part: 'Part 7 (Text Chain)',
        passage: '<strong>10:26 A.M. — David Kim (Sales):</strong> Good idea, Sarah. Let me wrap up the final formatting and put them there immediately. Thanks!',
        prompt: 'What will David Kim probably do next?',
        options: ['Postpone tomorrow’s client meeting', 'Finish formatting his files and upload them to the cloud', 'Call IT support to extend the 8:00 P.M. deadline', 'Stay at the office until 6:00 A.M.'],
        answer: 1,
        explain: '"wrap up the final formatting and put them there immediately" → hoàn tất định dạng rồi tải ngay lên thư mục đám mây.'
      }
    ]
  },

  // ================= ĐỀ THỰC CHIẾN ETS TỔNG HỢP 800+ =================
  {
    id: 'mock_ets_2026_800',
    title: 'Đề Thực Chiến ETS Tổng Hợp 800+ (Double Passage & Bẫy C1)',
    badge: 'Chuẩn ETS 800+ 🏆 · 20 phút',
    sourceTag: 'Tuyển chọn câu phân loại 800–900+ ETS',
    category: 'ets',
    level: 'Chinh phục 800–900 TOEIC',
    requires800: true,
    durationSec: 1200,
    maxScale: 960,
    description: '16 câu độ khó phân loại cao nhất từ các kỳ thi ETS: Part 2 gián tiếp không lặp từ, Part 3–4 Hàm ý, Part 5 Đảo ngữ/Giả định/Giới từ C1, và Part 7 Đoạn đôi + Chèn câu [1][2][3][4].',
    questions: [
      {
        id: 'e26_1', section: 'L', part: 'Part 2 (Indirect)',
        audio: 'Who’s going to pick up the visiting directors from the airport?',
        audioOptions: [
          'A. They decided to take the express shuttle instead.',
          'B. He directed the award-winning film.',
          'C. Pick the blue folder on the left.'
        ],
        prompt: 'Chọn đáp án chuẩn ETS 800+ (Part 2 phủ định giả định):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Bẫy 800+: Hỏi "Who" nhưng không có tên người! A trả lời thực tế phủ định nhu cầu đón: "Họ quyết định đi xe đưa đón tốc hành rồi".'
      },
      {
        id: 'e26_2', section: 'L', part: 'Part 2 (Indirect)',
        audio: 'Do you think the board will approve the overtime budget this afternoon?',
        audioOptions: [
          'A. I wouldn’t count on it after last quarter’s revenue dip.',
          'B. Yes, it is five minutes past noon.',
          'C. On the white board in Room 4.'
        ],
        prompt: 'Chọn đáp án chuẩn ETS 800+ (Thành ngữ gián tiếp):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: '"I wouldn’t count on it" = Tôi không đặt kỳ vọng/trông chờ vào chuyện đó đâu (vì doanh thu quý trước sụt giảm) → phản hồi cực tự nhiên mức 850+.'
      },
      {
        id: 'e26_3', section: 'L', part: 'Part 2 (Indirect)',
        audio: 'We still haven’t received the signed non-disclosure agreement from Apex Corp.',
        audioOptions: [
          'A. Their legal counsel is out of the country until Friday.',
          'B. The sign above the lobby was replaced.',
          'C. No, I agree with your proposal.'
        ],
        prompt: 'Nghe câu trần thuật và chọn lời giải thích hợp lý (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A giải thích nguyên nhân chưa nhận được thỏa thuận bảo mật đã ký: "Cố vấn pháp lý của họ đi công tác nước ngoài đến thứ Sáu".'
      },
      {
        id: 'e26_4', section: 'L', part: 'Part 3 (Implied Meaning)',
        audio: 'Man: Lin, did you see that the convention hall doubled its booth rental fee for next spring? Woman: I did, and frankly, most of our leads last year came from our online webinars anyway. Man: Good point. Why don’t we put together a comparison report for the VP before the marketing budget locks on Friday?',
        prompt: 'What does the woman imply when she says, "most of our leads last year came from our online webinars anyway"?',
        options: [
          'They should skip renting a booth at the convention.',
          'Online webinars are more expensive than trade shows.',
          'She wants to hire a new webinar host.',
          'The convention hall had technical Wi-Fi issues.'
        ],
        answer: 0,
        explain: 'Phí thuê gian hàng tăng gấp đôi + khách hàng tiềm năng chủ yếu đến từ hội thảo trực tuyến → hàm ý nên BỎ thuê gian hàng hội chợ.'
      },
      {
        id: 'e26_5', section: 'L', part: 'Part 3',
        audio: 'Man: Lin, did you see that the convention hall doubled its booth rental fee for next spring? Woman: I did, and frankly, most of our leads last year came from our online webinars anyway. Man: Good point. Why don’t we put together a comparison report for the VP before the marketing budget locks on Friday?',
        prompt: 'What will the speakers likely do before Friday?',
        options: ['Book a smaller booth', 'Prepare a data comparison for a senior executive', 'Cancel next month’s webinar', 'Negotiate directly with the venue'],
        answer: 1,
        explain: '"put together a comparison report for the VP before the marketing budget locks on Friday" → VP = senior executive.'
      },
      {
        id: 'e26_6', section: 'L', part: 'Part 4 (Implied Meaning)',
        audio: 'Hi Ms. Ortiz, this is Evan calling from Crestline Packaging. I’m following up on your custom carton order for 10,000 units. Our design lab finished the waterproof coating test this morning, and the samples passed every durability check. However, our ink supplier just informed us of a port delay on matte-gold ink. If you’re open to switching to our satin-gold finish, which we already have in stock, we can still hit your October 10 launch date without any surcharge.',
        prompt: 'What problem does the speaker mention?',
        options: ['The waterproof coating failed durability tests.', 'A specific ink color is delayed at the port.', 'The client ordered the wrong carton size.', 'Shipping surcharges have increased.'],
        answer: 1,
        explain: '"a port delay on matte-gold ink" → loại mực vàng mờ bị trễ ở cảng.'
      },
      {
        id: 'e26_7', section: 'L', part: 'Part 4',
        audio: 'Hi Ms. Ortiz, this is Evan calling from Crestline Packaging. I’m following up on your custom carton order for 10,000 units. Our design lab finished the waterproof coating test this morning, and the samples passed every durability check. However, our ink supplier just informed us of a port delay on matte-gold ink. If you’re open to switching to our satin-gold finish, which we already have in stock, we can still hit your October 10 launch date without any surcharge.',
        prompt: 'What does the speaker offer to keep the order on schedule?',
        options: ['Using an alternative ink finish currently available', 'Delivering half the units by air freight', 'Postponing the October 10 launch', 'Refunding the initial deposit'],
        answer: 0,
        explain: '"switching to our satin-gold finish, which we already have in stock" → dùng lớp mực thay thế đang có sẵn.'
      },
      {
        id: 'e26_8', section: 'R', part: 'Part 5 (Preposition C1)',
        prompt: '_____ unexpected weather disruptions, the offshore wind turbines will be commissioned by mid-November.',
        options: ['Barring', 'Unless', 'Although', 'Provided'],
        answer: 0,
        explain: 'Giới từ C1 phân loại 850+: "Barring + Cụm danh từ" (= Trừ khi có / Nếu không xảy ra...). "Unless / Although / Provided" là liên từ cần mệnh đề S + V.'
      },
      {
        id: 'e26_9', section: 'R', part: 'Part 5 (Subjunctive)',
        prompt: 'The compliance officer insisted that every international wire transfer _____ verified by two senior managers.',
        options: ['is', 'was', 'be', 'being'],
        answer: 2,
        explain: 'Câu giả định bị động 800+: insist that + S + (should) + be + V3 → chọn "be" (không chia "is").'
      },
      {
        id: 'e26_10', section: 'R', part: 'Part 5 (Inversion)',
        prompt: '_____ the regional director wish to amend the franchise agreement, written notice must be submitted 30 days prior to renewal.',
        options: ['If', 'Should', 'Were', 'Had'],
        answer: 1,
        explain: 'Nhìn động từ "wish" nguyên thể dù chủ ngữ "the regional director" số ít → Đảo ngữ điều kiện loại 1: "Should + S + V0" (= If the regional director should wish...).'
      },
      {
        id: 'e26_11', section: 'R', part: 'Part 5 (Vocab C1)',
        prompt: 'Despite fierce competition in the logistics sector, HarborFreight achieved _____ profit margins in the fourth quarter.',
        options: ['unprecedented', 'tentative', 'mandatory', 'defective'],
        answer: 0,
        explain: 'Dù cạnh tranh khốc liệt, công ty vẫn đạt biên lợi nhuận "chưa từng có tiền lệ" → chọn "unprecedented".'
      },
      {
        id: 'e26_12', section: 'R', part: 'Part 6 (Sentence Insertion C1)',
        passage: '<strong>PRESS RELEASE:</strong> NexGen Robotics has announced the opening of its third European assembly hub in Lyon, France. The 80,000-square-foot facility will operate entirely on solar microgrids and is projected to create 240 engineering jobs. <strong>[_____]</strong>. Local university leaders welcomed the announcement as a milestone for regional tech talent.',
        prompt: 'Which sentence best completes the paragraph?',
        options: [
          'In addition, NexGen will fund an annual robotics fellowship for graduate students in the Lyon area.',
          'However, the company recently discontinued its line of kitchen appliances.',
          'Employees must display their parking permits on the front windshield.',
          'Therefore, construction on the Lyon hub has been suspended indefinitely.'
        ],
        answer: 0,
        explain: 'Câu liền sau nói "Local university leaders welcomed the announcement as a milestone for regional tech talent" → câu chèn phải nhắc tới hợp tác với đại học/sinh viên địa phương → chọn A!'
      },
      {
        id: 'e26_13', section: 'R', part: 'Part 7 (Double Passage)',
        passage: '<strong>DOC 1 · CUSTOMER REVIEW (April 2 — by Kevin Tran):</strong> I booked a three-night stay at The Aurelia Hotel for a tech summit. [1] The rooftop lounge and breakfast buffet were truly outstanding, and the front desk let me check in two hours early. [2] However, the wireless internet on the 14th floor dropped out repeatedly during my Tuesday video call with clients. [3] I had to finish my presentation from the ground-floor lobby instead. [4] I hope management upgrades the routers on the upper floors soon.<br/><br/><strong>DOC 2 · MANAGER RESPONSE (April 3 — Elena Rostova, General Manager):</strong> Dear Mr. Tran, thank you for sharing your candid feedback. We are glad you enjoyed our early check-in and dining options. Regarding the connectivity issue on Floor 14, our IT contractor traced the fault to a damaged signal booster serving rooms 1401–1420 and replaced the hardware this morning. As a gesture of goodwill, we have credited 5,000 loyalty points—enough for one complimentary night—to your Aurelia Rewards account.',
        prompt: 'What problem did Mr. Tran experience during his stay?',
        options: ['His room was not ready at check-in time.', 'Unreliable Wi-Fi interrupted his business meeting.', 'The rooftop lounge was closed for renovations.', 'He was overcharged for the breakfast buffet.'],
        answer: 1,
        explain: 'Văn bản 1: "wireless internet on the 14th floor dropped out repeatedly during my Tuesday video call with clients" → Unreliable Wi-Fi interrupted his business meeting.'
      },
      {
        id: 'e26_14', section: 'R', part: 'Part 7 (Double Passage)',
        passage: '<strong>DOC 1 (April 2):</strong> Wireless internet on the 14th floor dropped out repeatedly...<br/><strong>DOC 2 (April 3):</strong> Our IT contractor traced the fault to a damaged signal booster serving rooms 1401–1420 and replaced the hardware this morning. We have credited 5,000 loyalty points—enough for one complimentary night—to your Aurelia Rewards account.',
        prompt: 'What can be inferred about Mr. Tran from both documents?',
        options: ['He stayed in a room numbered between 1401 and 1420.', 'He is a member of the hotel’s IT contractor team.', 'He plans to cancel his Aurelia Rewards membership.', 'He extended his stay until April 5.'],
        answer: 0,
        explain: 'LIÊN KẾT 2 ĐOẠN (800+): Đoạn 1 anh ấy ở tầng 14 bị rớt mạng; Đoạn 2 quản lý xác nhận bộ kích sóng hỏng phụ trách các phòng 1401–1420 → suy luận anh ấy ở trong dãy phòng 1401–1420!'
      },
      {
        id: 'e26_15', section: 'R', part: 'Part 7 (Sentence Position [1]–[4])',
        passage: '<strong>DOC 1:</strong> I booked a three-night stay at The Aurelia Hotel for a tech summit. <strong>[1]</strong> The rooftop lounge and breakfast buffet were truly outstanding, and the front desk let me check in two hours early. <strong>[2]</strong> However, the wireless internet on the 14th floor dropped out repeatedly during my Tuesday video call with clients. <strong>[3]</strong> I had to finish my presentation from the ground-floor lobby instead. <strong>[4]</strong> I hope management upgrades the routers on the upper floors soon.',
        prompt: 'In which of the positions marked [1], [2], [3], or [4] does the following sentence best belong? "Even after I called maintenance to reset the connection, it disconnected again ten minutes later."',
        options: ['[1]', '[2]', '[3]', '[4]'],
        answer: 2,
        explain: 'DẠNG CHÈN VỊ TRÍ [1]–[4] CHUẨN ETS 800+: Câu cần chèn nói "Thậm chí sau khi tôi gọi bảo trì reset mạng, nó vẫn ngắt sau 10 phút" → đứng ngay sau câu nêu lỗi mạng rớt liên tục và trước hệ quả "Tôi đành phải xuống sảnh tầng trệt làm nốt bài thuyết trình" → vị trí [3]!'
      },
      {
        id: 'e26_16', section: 'R', part: 'Part 7 (Double Passage)',
        passage: '<strong>DOC 2 (April 3):</strong> Our IT contractor traced the fault to a damaged signal booster... and replaced the hardware this morning. As a gesture of goodwill, we have credited 5,000 loyalty points—enough for one complimentary night—to your Aurelia Rewards account.',
        prompt: 'What did the hotel do on April 3?',
        options: ['Refunded Mr. Tran’s entire three-night bill', 'Installed replacement networking hardware on Floor 14', 'Moved the business center to the rooftop lounge', 'Offered Mr. Tran free airport transportation'],
        answer: 1,
        explain: 'Đoạn 2 gửi ngày April 3 nói "replaced the hardware this morning" → thay phần cứng mạng trên tầng 14 vào đúng ngày 3/4.'
      }
    ]
  }
];
