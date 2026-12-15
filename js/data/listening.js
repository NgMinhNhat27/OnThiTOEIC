window.TOEIC_DATA = window.TOEIC_DATA || {};

window.TOEIC_DATA.listening = {
  part1: [
    {
      id: 'l_p1_1',
      tier: 'phase0',
      title: 'Tranh 1 · Cuộc họp văn phòng (Mức 350–450)',
      svg: `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg">
        <rect width="440" height="250" fill="#eef2f7"/>
        <rect x="20" y="18" width="210" height="105" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
        <polyline points="42,98 85,78 130,86 175,48 205,40" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
        <line x1="42" y1="104" x2="208" y2="104" stroke="#cbd5e1" stroke-width="2"/>
        <!-- Presenter pointing at chart -->
        <circle cx="272" cy="72" r="18" fill="#fde68a" stroke="#1e293b" stroke-width="2.5"/>
        <path d="M250 135 C250 100 294 100 294 135 L290 190 L254 190 Z" fill="#1e3a8a"/>
        <line x1="254" y1="112" x2="212" y2="62" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
        <!-- Conference table & seated colleague -->
        <rect x="30" y="175" width="380" height="16" rx="4" fill="#92400e"/>
        <rect x="55" y="191" width="12" height="45" fill="#78350f"/>
        <rect x="372" y="191" width="12" height="45" fill="#78350f"/>
        <circle cx="115" cy="134" r="15" fill="#fed7aa" stroke="#1e293b" stroke-width="2.5"/>
        <path d="M95 175 C95 152 135 152 135 175 Z" fill="#0f766e"/>
        <rect x="148" y="159" width="38" height="16" rx="2" fill="#475569"/>
        <circle cx="355" cy="134" r="15" fill="#fcd34d" stroke="#1e293b" stroke-width="2.5"/>
        <path d="M335 175 C335 152 375 152 375 175 Z" fill="#4f46e5"/>
        <rect x="292" y="162" width="34" height="13" rx="2" fill="#e2e8f0" stroke="#64748b"/>
      </svg>`,
      statements: [
        'A. A man is pointing at a chart on the board.',
        'B. The employees are leaving the conference room.',
        'C. Some chairs are being stacked in the corner.',
        'D. Everyone is writing on the whiteboard.'
      ],
      answer: 0,
      transcriptVi: [
        'A. Một người đàn ông đang chỉ vào biểu đồ trên bảng. (ĐÚNG)',
        'B. Các nhân viên đang rời khỏi phòng họp. (Sai — họ đang ngồi/đứng họp)',
        'C. Một vài chiếc ghế đang được xếp chồng ở góc phòng. (Sai)',
        'D. Mọi người đều đang viết lên bảng trắng. (Sai — chỉ có 1 người đứng chỉ vào bảng)'
      ],
      tip: 'Mẹo Part 1: Bắt cụm động từ hiện tại tiếp diễn "is pointing at a chart" (đang chỉ vào biểu đồ). Loại ngay các đáp án mô tả sai hành động như "leaving" hay "stacked".'
    },
    {
      id: 'l_p1_2',
      tier: 'phase1',
      title: 'Tranh 2 · Kho hàng & Giao nhận (Mức 450–550)',
      svg: `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg">
        <rect width="440" height="250" fill="#f1f5f9"/>
        <!-- Metal shelves -->
        <rect x="25" y="25" width="165" height="190" fill="none" stroke="#475569" stroke-width="5"/>
        <line x1="25" y1="88" x2="190" y2="88" stroke="#475569" stroke-width="5"/>
        <line x1="25" y1="150" x2="190" y2="150" stroke="#475569" stroke-width="5"/>
        <!-- Boxes on shelves -->
        <rect x="38" y="48" width="44" height="37" fill="#d97706" stroke="#92400e" stroke-width="2"/>
        <rect x="88" y="48" width="44" height="37" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
        <rect x="138" y="54" width="40" height="31" fill="#d97706" stroke="#92400e" stroke-width="2"/>
        <rect x="42" y="110" width="52" height="37" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
        <rect x="104" y="110" width="52" height="37" fill="#d97706" stroke="#92400e" stroke-width="2"/>
        <!-- Worker with clipboard & helmet -->
        <path d="M262 66 C262 46 300 46 300 66 Z" fill="#facc15" stroke="#854d0e" stroke-width="2"/>
        <circle cx="281" cy="78" r="15" fill="#fed7aa" stroke="#1e293b" stroke-width="2"/>
        <rect x="260" y="96" width="42" height="62" rx="8" fill="#ea580c"/>
        <rect x="266" y="158" width="13" height="58" fill="#1e293b"/>
        <rect x="283" y="158" width="13" height="58" fill="#1e293b"/>
        <!-- Clipboard -->
        <rect x="228" y="106" width="26" height="34" rx="3" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>
        <line x1="234" y1="116" x2="248" y2="116" stroke="#64748b" stroke-width="2"/>
        <line x1="234" y1="124" x2="248" y2="124" stroke="#64748b" stroke-width="2"/>
        <line x1="260" y1="112" x2="244" y2="122" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
        <!-- Floor boxes -->
        <rect x="335" y="172" width="52" height="44" fill="#d97706" stroke="#92400e" stroke-width="2"/>
        <rect x="342" y="132" width="44" height="40" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
      </svg>`,
      statements: [
        'A. A worker is driving a delivery truck.',
        'B. Cardboard boxes have been arranged on metal shelves.',
        'C. A woman is sweeping the warehouse floor.',
        'D. Packages are being loaded into an elevator.'
      ],
      answer: 1,
      transcriptVi: [
        'A. Một công nhân đang lái xe tải giao hàng. (Sai — không có xe tải)',
        'B. Các thùng carton đã được sắp xếp trên kệ kim loại. (ĐÚNG — cấu trúc bị động trạng thái have been arranged)',
        'C. Một người phụ nữ đang quét sàn nhà kho. (Sai)',
        'D. Các kiện hàng đang được chất vào thang máy. (Sai — bẫy "being loaded")'
      ],
      tip: 'Cấu trúc bị động hoàn thành "have been arranged / have been stacked" miêu tả TRẠNG THÁI tĩnh của đồ vật là đáp án đúng rất thường gặp ở mức 550+.'
    },
    {
      id: 'l_p1_3',
      tier: 'phase2',
      title: 'Tranh 3 · Không gian làm việc trống (Mức 600–750)',
      svg: `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg">
        <rect width="440" height="250" fill="#e2e8f0"/>
        <!-- Large window -->
        <rect x="36" y="20" width="210" height="110" fill="#bae6fd" stroke="#475569" stroke-width="4"/>
        <line x1="141" y1="20" x2="141" y2="130" stroke="#475569" stroke-width="3"/>
        <line x1="36" y1="75" x2="246" y2="75" stroke="#475569" stroke-width="3"/>
        <!-- Potted plant -->
        <rect x="358" y="155" width="38" height="42" rx="4" fill="#b45309"/>
        <ellipse cx="377" cy="128" rx="28" ry="34" fill="#16a34a"/>
        <ellipse cx="362" cy="136" rx="18" ry="22" fill="#15803d"/>
        <!-- Desk & Monitor & Chair (no people!) -->
        <rect x="70" y="154" width="245" height="14" rx="3" fill="#64748b"/>
        <rect x="86" y="168" width="10" height="58" fill="#475569"/>
        <rect x="290" y="168" width="10" height="58" fill="#475569"/>
        <rect x="148" y="102" width="84" height="46" rx="4" fill="#1e293b"/>
        <rect x="154" y="108" width="72" height="34" fill="#38bdf8"/>
        <rect x="184" y="148" width="12" height="6" fill="#334155"/>
        <!-- Lamp -->
        <rect x="260" y="148" width="22" height="6" fill="#0f172a"/>
        <line x1="271" y1="148" x2="282" y2="115" stroke="#0f172a" stroke-width="3"/>
        <polygon points="266,115 294,115 286,102 274,102" fill="#f59e0b"/>
        <!-- Empty office chair -->
        <rect x="165" y="176" width="50" height="32" rx="6" fill="#2563eb"/>
        <line x1="190" y1="208" x2="190" y2="230" stroke="#1e293b" stroke-width="4"/>
        <line x1="170" y1="230" x2="210" y2="230" stroke="#1e293b" stroke-width="4"/>
      </svg>`,
      statements: [
        'A. A computer monitor has been placed on a desk.',
        'B. A technician is repairing a desktop screen.',
        'C. Several plants are being watered near the window.',
        'D. Documents are scattered across the floor.'
      ],
      answer: 0,
      transcriptVi: [
        'A. Một màn hình máy tính đã được đặt trên bàn làm việc. (ĐÚNG)',
        'B. Một kỹ thuật viên đang sửa màn hình. (Sai — tranh KHÔNG CÓ NGƯỜI!)',
        'C. Nhiều chậu cây đang được tưới gần cửa sổ. (Bẫy kinh điển: "being + V3" đòi hỏi phải có người đang thực hiện hành động trong tranh!)',
        'D. Tài liệu đang vương vãi trên sàn nhà. (Sai)'
      ],
      tip: 'QUY TẮC VÀNG PART 1 (750+): Khi tranh KHÔNG CÓ NGƯỜI, loại ngay lập tức mọi đáp án có "being + V3" (đang bị làm gì)!'
    }
  ],

  part2: [
    {
      id: 'l_p2_1',
      tier: 'phase0',
      type: 'Wh- Question (When)',
      question: 'When will the new accounting software be installed?',
      options: [
        'A. In the accounting department.',
        'B. Next Wednesday morning.',
        'C. Yes, it is very soft.'
      ],
      answer: 1,
      transcriptVi: 'Hỏi: Khi nào phần mềm kế toán mới sẽ được cài đặt? | A. Ở phòng kế toán (bẫy lặp từ "accounting"). | B. Sáng thứ Tư tới (ĐÚNG — trả lời thời gian). | C. Vâng, nó rất mềm (bẫy đồng âm "software/soft").',
      tip: 'Nghe chuẩn từ đầu tiên "When" → tìm mốc thời gian. Loại ngay câu A (lặp từ) và câu C (Yes/No không trả lời câu hỏi Wh-).'
    },
    {
      id: 'l_p2_2',
      tier: 'phase1',
      type: 'Wh- Question (Who)',
      question: 'Who is responsible for updating the client database?',
      options: [
        'A. Mr. Chen handles that every Friday.',
        'B. The date was changed to Tuesday.',
        'C. About twenty new clients.'
      ],
      answer: 0,
      transcriptVi: 'Hỏi: Ai chịu trách nhiệm cập nhật cơ sở dữ liệu khách hàng? | A. Ông Chen phụ trách việc đó mỗi thứ Sáu (ĐÚNG). | B. Ngày đã đổi sang thứ Ba (bẫy âm "database/date"). | C. Khoảng 20 khách mới.',
      tip: 'Câu hỏi "Who" → đáp án thường là Tên riêng (Mr. Chen), Chức danh (the assistant), Phòng ban (HR), hoặc "I don’t know".'
    },
    {
      id: 'l_p2_3',
      tier: 'phase1',
      type: 'Yes/No Question',
      question: 'Did you remember to reserve the conference room for the client briefing?',
      options: [
        'A. He deserves a promotion.',
        'B. Actually, Sarah booked it this morning.',
        'C. At the downtown convention center.'
      ],
      answer: 1,
      transcriptVi: 'Hỏi: Bạn có nhớ đặt phòng họp cho buổi báo cáo khách hàng không? | A. Anh ấy xứng đáng thăng chức (bẫy đồng âm reserve/deserve). | B. Thực ra Sarah đã đặt sáng nay rồi (ĐÚNG — paraphrase reserve = booked). | C. Tại trung tâm hội nghị.',
      tip: 'Bẫy Part 2 mức 550–750: Câu hỏi Yes/No thường trả lời KHÔNG cần nói chữ "Yes/No" mà trả lời thẳng thông tin thực tế (booked it).'
    },
    {
      id: 'l_p2_4',
      tier: 'phase2',
      type: 'Choice Question (A or B)',
      question: 'Would you prefer to review the draft today or wait until Monday?',
      options: [
        'A. Either day works for me.',
        'B. Yes, I read the draft.',
        'C. It is on the third floor.'
      ],
      answer: 0,
      transcriptVi: 'Hỏi: Bạn muốn xem bản nháp hôm nay hay đợi đến thứ Hai? | A. Ngày nào cũng được với tôi (ĐÚNG — đáp án trung lập cực hay ra!). | B. Vâng, tôi đã đọc bản nháp (bẫy Yes/No cho câu hỏi lựa chọn). | C. Nó ở tầng 3.',
      tip: 'Với câu hỏi lựa chọn "A or B", KHÔNG BAO GIỜ chọn Yes/No! Đáp án hay gặp là "Either is fine / Neither / Actually, how about C?".'
    },
    {
      id: 'l_p2_5',
      tier: 'phase2',
      type: 'Negative Question',
      question: 'Didn’t the catering company confirm the lunch order yet?',
      options: [
        'A. They called an hour ago to verify the menu.',
        'B. I usually eat lunch at noon.',
        'C. The firm is located downtown.'
      ],
      answer: 0,
      transcriptVi: 'Hỏi: Công ty phục vụ ăn uống vẫn chưa xác nhận đơn ăn trưa sao? | A. Họ đã gọi cách đây 1 tiếng để xác minh thực đơn rồi (ĐÚNG — confirm = verify). | B. Tôi thường ăn trưa lúc 12h (bẫy lặp từ lunch). | C. Công ty ở trung tâm.',
      tip: 'Với câu hỏi phủ định "Didn’t / Isn’t / Haven’t...", bỏ yếu tố phủ định đi để hiểu ý chính, chú ý từ đồng nghĩa confirm ↔ verify.'
    },
    {
      id: 'l_p2_6',
      tier: 'phase3',
      type: 'Indirect Answer (800+ 🏆)',
      question: 'Could you take a look at these quarterly budget figures before the meeting?',
      options: [
        'A. I’m on my way to the airport right now.',
        'B. Look on the top shelf.',
        'C. The quarterly magazine arrived.'
      ],
      answer: 0,
      transcriptVi: 'Hỏi: Bạn có thể xem qua số liệu ngân sách quý trước cuộc họp không? | A. Hiện giờ tôi đang trên đường ra sân bay mất rồi (ĐÚNG — từ chối gián tiếp!). | B. Nhìn trên kệ trên cùng (bẫy lặp từ look). | C. Tạp chí quý đã đến (bẫy lặp từ quarterly).',
      tip: 'ĐẲNG CẤP 800+: Câu từ chối gián tiếp (Indirect refusal) là bẫy số 1 của Part 2 cuối bài (câu 20–31). Đáp án đúng hầu như KHÔNG lặp bất kỳ từ nào của câu hỏi!'
    },
    {
      id: 'l_p2_7',
      tier: 'phase3',
      type: 'Statement / Indirect Response (800+ 🏆)',
      question: 'The air conditioner in the main lobby seems to be making a strange noise.',
      options: [
        'A. I’ll notify building maintenance right away.',
        'B. No, the lobby is quite spacious.',
        'C. He made a great impression.'
      ],
      answer: 0,
      transcriptVi: 'Câu trần thuật: Máy điều hòa ở sảnh chính có vẻ đang phát ra tiếng lạ. | A. Tôi sẽ báo cho bộ phận bảo trì tòa nhà ngay lập tức (ĐÚNG — đưa ra hướng xử lý). | B. Không, sảnh khá rộng (lặp từ lobby). | C. Anh ấy tạo ấn tượng tốt.',
      tip: 'Dạng câu trần thuật (Statement) nêu vấn đề → đáp án 800+ thường là giải pháp, lời đề nghị giúp đỡ, hoặc đồng tình.'
    }
  ],

  part3: [
    {
      id: 'l_p3_1',
      tier: 'phase2',
      title: 'Hội thoại 1 · Sự cố đơn hàng & Đổi nhà cung cấp (Mức 650–750)',
      dialogue: [
        { speaker: 'M', text: 'Hi Elena, did the shipment of ceramic mugs arrive from Harbor Goods this morning?' },
        { speaker: 'W', text: 'It did, but when I opened the boxes, nearly a third of the mugs were cracked. We definitely can’t put them on display for Saturday’s grand opening.' },
        { speaker: 'M', text: 'Oh no, that’s terrible timing. Have you contacted their customer service team yet?' },
        { speaker: 'W', text: 'Yes, they offered a full refund, though they won’t be able to send replacements until next Thursday. I’m going to call a local wholesaler in Oakridge to see if they have plain white mugs in stock today.' }
      ],
      transcriptVi: 'Nam: Chào Elena, lô hàng cốc gốm từ Harbor Goods sáng nay đã tới chưa? | Nữ: Tới rồi, nhưng khi mở thùng ra thì gần 1/3 số cốc bị nứt. Chắc chắn không trưng bày kịp cho lễ khai trương thứ Bảy được. | Nam: Ôi không, thật sai thời điểm. Bạn đã liên hệ CSKH của họ chưa? | Nữ: Rồi, họ đề nghị hoàn tiền 100%, nhưng phải thứ Năm tuần sau mới gửi hàng thay thế được. Tôi sẽ gọi một nhà bán sỉ địa phương ở Oakridge xem hôm nay họ có sẵn cốc trắng trơn không.',
      questions: [
        {
          q: 'What problem does the woman mention?',
          options: ['A shipment was delayed by traffic.', 'Some merchandise arrived damaged.', 'A customer requested the wrong item.', 'The store opening was canceled.'],
          answer: 1,
          explain: 'Nữ nói "nearly a third of the mugs were cracked" → paraphrase thành "Some merchandise arrived damaged" (một số hàng hóa bị hư hỏng khi tới nơi).'
        },
        {
          q: 'What did Harbor Goods agree to do?',
          options: ['Deliver replacements on Saturday', 'Give the store a discount on future orders', 'Provide a full refund', 'Pay for local shipping'],
          answer: 2,
          explain: 'Nữ nói rõ: "they offered a full refund" → Provide a full refund.'
        },
        {
          q: 'What will the woman most likely do next?',
          options: ['Display the undamaged boxes only', 'Contact a nearby supplier', 'Postpone the grand opening', 'Visit the Harbor Goods warehouse'],
          answer: 1,
          explain: 'Câu cuối: "I’m going to call a local wholesaler in Oakridge" → local wholesaler được paraphrase thành "a nearby supplier".'
        }
      ]
    },
    {
      id: 'l_p3_2',
      tier: 'phase3',
      title: 'Hội thoại 2 · Biểu đồ lịch trình & Câu hỏi Hàm ý (Mức 800+ 🏆)',
      graphicHtml: `
        <table class="doc-data-table">
          <thead><tr><th>Room</th><th>Capacity</th><th>Equipment</th><th>Status (2:00 PM)</th></tr></thead>
          <tbody>
            <tr><td><strong>Oak Room</strong></td><td>15 people</td><td>Whiteboard only</td><td>Available</td></tr>
            <tr><td><strong>Maple Room</strong></td><td>30 people</td><td>Projector &amp; Audio</td><td>Booked</td></tr>
            <tr><td><strong>Cedar Room</strong></td><td>45 people</td><td>Projector &amp; Audio</td><td>Available</td></tr>
            <tr><td><strong>Pine Room</strong></td><td>120 people</td><td>Stage &amp; Mics</td><td>Under Repair</td></tr>
          </tbody>
        </table>`,
      dialogue: [
        { speaker: 'W', text: 'David, we just got confirmation that thirty-eight regional managers will attend our product launch briefing at 2 P.M., and we’ll need to show the demo video.' },
        { speaker: 'M', text: 'Wait—we originally reserved the Maple Room, right? That won’t hold everyone, and besides, I think the finance team took it.' },
        { speaker: 'W', text: 'Exactly. Can you switch our reservation to the room that fits our group and has video equipment?' },
        { speaker: 'M', text: 'Sure thing. By the way, should I order coffee and pastries from the bakery across the street?' },
        { speaker: 'W', text: 'Have you seen what’s left in our quarterly hospitality budget?' }
      ],
      transcriptVi: 'Nữ: David, ta vừa nhận xác nhận có 38 giám đốc khu vực tham dự buổi ra mắt sản phẩm lúc 2 giờ chiều, và ta cần chiếu video demo. | Nam: Khoan—ban đầu ta đặt phòng Maple đúng không? Phòng đó không đủ chỗ, vả lại phòng tài chính lấy mất rồi. | Nữ: Chính xác. Bạn đổi đặt phòng sang phòng nào đủ sức chứa nhóm mình và có thiết bị chiếu video nhé? | Nam: Chắc chắn rồi. Nhân tiện, tôi có nên đặt cà phê và bánh ngọt từ tiệm bánh bên kia đường không? | Nữ: Bạn đã xem ngân sách tiếp khách quý này còn lại bao nhiêu chưa đấy? (Hàm ý: Không đủ tiền đặt đâu!)',
      questions: [
        {
          q: 'Look at the table. Which room will the man most likely reserve?',
          options: ['Oak Room', 'Maple Room', 'Cedar Room', 'Pine Room'],
          answer: 2,
          explain: 'Cần phòng chứa được 38 người + có thiết bị chiếu video (Projector & Audio) + còn trống lúc 2h chiều → đối chiếu bảng là Cedar Room (45 người, Projector & Audio, Available).'
        },
        {
          q: 'What does the woman imply when she says, "Have you seen what’s left in our quarterly hospitality budget?"',
          options: [
            'She wants the man to prepare a financial report.',
            'They cannot afford to buy refreshments.',
            'The bakery across the street is closed today.',
            'She already paid for the coffee and pastries.'
          ],
          answer: 1,
          explain: 'CÂU HỎI HÀM Ý 800+: Khi Nam hỏi có nên đặt cà phê và bánh ngọt không, Nữ hỏi vặn lại về số tiền còn lại trong ngân sách tiếp khách → hàm ý ngân sách đã cạn, không đủ tiền mua đồ ăn nhẹ (cannot afford to buy refreshments).'
        },
        {
          q: 'Who will attend the 2:00 P.M. briefing?',
          options: ['Local bakery owners', 'The finance committee', 'Regional managers', 'External investors'],
          answer: 2,
          explain: 'Ngay câu đầu: "thirty-eight regional managers will attend our product launch briefing".'
        }
      ]
    }
  ],

  part4: [
    {
      id: 'l_p4_1',
      tier: 'phase2',
      title: 'Bài nói 1 · Thông báo bảo trì tòa nhà (Mức 650–750)',
      dialogue: [
        {
          speaker: 'W',
          text: 'Attention all tenants of Silverton Plaza. This is a reminder that our building’s main parking garage will be closed for repaving from 6:00 P.M. this Friday until 7:00 A.M. Monday. Any vehicles left inside after 6:00 P.M. on Friday will be towed at the owner’s expense. During the weekend, tenants who need to access their offices may park free of charge at the Green Street public lot across the intersection. Simply show your Silverton security badge to the attendant at the exit gate. Thank you for your cooperation.'
        }
      ],
      transcriptVi: 'Xin chú ý tất cả khách thuê tại Silverton Plaza. Đây là lời nhắc rằng nhà xe chính của tòa nhà sẽ đóng cửa để trải nhựa lại từ 6 giờ tối thứ Sáu này đến 7 giờ sáng thứ Hai. Mọi phương tiện để lại sau 6 giờ tối thứ Sáu sẽ bị kéo đi và chủ xe chịu phí. Trong cuối tuần, khách thuê cần lên văn phòng có thể đỗ xe miễn phí tại bãi công cộng phố Green đối diện ngã tư. Chỉ cần xuất trình thẻ an ninh Silverton cho nhân viên tại cổng ra. Cảm ơn sự hợp tác của quý vị.',
      questions: [
        {
          q: 'Why will the main parking garage be closed?',
          options: ['New lighting is being installed.', 'The surface is being repaved.', 'A security gate is broken.', 'A weekend festival is being held.'],
          answer: 1,
          explain: 'Thông báo nêu rõ: "will be closed for repaving" → paraphrase thành "The surface is being repaved".'
        },
        {
          q: 'What will happen to cars left in the garage after 6:00 P.M. on Friday?',
          options: ['They will be locked inside until Monday.', 'Their owners will receive a warning email.', 'They will be removed at the owners’ cost.', 'They will be moved to Green Street by staff.'],
          answer: 2,
          explain: '"will be towed at the owner’s expense" → paraphrase: towed = removed, expense = cost.'
        },
        {
          q: 'How can tenants park for free on Green Street?',
          options: ['By registering online in advance', 'By displaying a building ID badge', 'By paying with a company card', 'By entering before 7:00 A.M.'],
          answer: 1,
          explain: '"show your Silverton security badge to the attendant" → displaying a building ID badge.'
        }
      ]
    },
    {
      id: 'l_p4_2',
      tier: 'phase3',
      title: 'Bài nói 2 · Thư thoại khách hàng & Hàm ý (Mức 800+ 🏆)',
      dialogue: [
        {
          speaker: 'M',
          text: 'Hello, this message is for Kenji Takahashi at Horizon Logistics. My name is Marcus Vance from Apex Electronics. I’m calling about invoice number 8842 for last month’s freight shipment to Singapore. According to our records, we were billed for expedited air delivery, yet the shipment actually went by standard sea freight and arrived twelve days later. I’m sure you can understand why our accounting team hasn’t authorized payment yet. Please review the shipping manifest and send us a corrected invoice by Thursday so we can settle the balance before the end of the quarter.'
        }
      ],
      transcriptVi: 'Xin chào, đây là tin nhắn gửi anh Kenji Takahashi tại Horizon Logistics. Tôi là Marcus Vance từ Apex Electronics. Tôi gọi về hóa đơn số 8842 cho lô hàng tháng trước đi Singapore. Theo hồ sơ của chúng tôi, chúng tôi bị tính phí vận chuyển hàng không hỏa tốc, nhưng thực tế hàng lại đi đường biển tiêu chuẩn và đến trễ 12 ngày. Tôi chắc anh hiểu vì sao bộ phận kế toán của chúng tôi vẫn chưa duyệt thanh toán. Vui lòng xem lại bản kê vận chuyển và gửi hóa đơn đã chỉnh sửa trước thứ Năm để chúng tôi tất toán trước cuối quý.',
      questions: [
        {
          q: 'What is the purpose of the voicemail?',
          options: ['To request a faster shipping method', 'To report a billing discrepancy', 'To cancel an order to Singapore', 'To confirm that payment was sent'],
          answer: 1,
          explain: 'Bị tính phí vận chuyển hàng không hỏa tốc trong khi hàng đi đường biển → lỗi sai lệch hóa đơn ("a billing discrepancy").'
        },
        {
          q: 'What does the speaker mean when he says, "I’m sure you can understand why our accounting team hasn’t authorized payment yet"?',
          options: [
            'His company will not pay until the invoice is fixed.',
            'His accounting department is understaffed this month.',
            'He wants to switch to a different accounting software.',
            'He needs Kenji to explain how sea freight works.'
          ],
          answer: 0,
          explain: 'HÀM Ý 800+: Nói lịch sự rằng kế toán chưa duyệt chi vì hóa đơn tính sai tiền → hàm ý công ty sẽ CHƯA thanh toán cho đến khi hóa đơn được sửa đúng.'
        },
        {
          q: 'What does the speaker ask Mr. Takahashi to do by Thursday?',
          options: ['Issue a full refund', 'Call the Singapore customs office', 'Send a revised bill', 'Schedule a quarterly meeting'],
          answer: 2,
          explain: '"send us a corrected invoice by Thursday" → corrected invoice = revised bill.'
        }
      ]
    }
  ]
};
