window.TOEIC_DATA = window.TOEIC_DATA || {};
window.TOEIC_DATA.mockTests = window.TOEIC_DATA.mockTests || [];

window.TOEIC_DATA.mockTests.push(
  // ================= ĐỀ ETS #03: NHÂN SỰ & TUYỂN DỤNG =================
  {
    id: 'mock_ets_03_hr',
    title: 'Đề ETS #03 · Nhân sự & Tuyển dụng (HR & Recruitment)',
    badge: 'ETS Thực chiến #03 · 14 phút',
    sourceTag: 'Chủ đề ETS trọng tâm: Phỏng vấn, Hợp đồng lao động',
    category: 'ets',
    level: 'Mục tiêu 450–650 TOEIC',
    requires800: false,
    durationSec: 840,
    maxScale: 820,
    description: '12 câu chuẩn ETS xoay quanh tuyển dụng, buổi định hướng nhân viên mới, chế độ phúc lợi và thư mời nhận việc (đủ Part 1–7).',
    questions: [
      {
        id: 'e03_1', section: 'L', part: 'Part 1',
        svg: `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#f1f5f9"/>
          <rect x="70" y="138" width="280" height="14" rx="4" fill="#78350f"/>
          <circle cx="140" cy="84" r="16" fill="#fed7aa" stroke="#1e293b" stroke-width="2"/>
          <path d="M120 138 C120 104 160 104 160 138 Z" fill="#1e3a8a"/>
          <circle cx="280" cy="84" r="16" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
          <path d="M260 138 C260 104 300 104 300 138 Z" fill="#0f766e"/>
          <line x1="158" y1="115" x2="210" y2="115" stroke="#1e293b" stroke-width="4"/>
          <line x1="262" y1="115" x2="210" y2="115" stroke="#1e293b" stroke-width="4"/>
          <rect x="202" y="103" width="20" height="24" fill="#fff" stroke="#475569" stroke-width="1.5"/>
        </svg>`,
        audioOptions: [
          'A. One person is handing a document to another across a desk.',
          'B. Two colleagues are moving a heavy table.',
          'C. A woman is erasing a whiteboard.',
          'D. Several folders are falling onto the floor.'
        ],
        prompt: 'Nhìn tranh và chọn câu mô tả chính xác (Part 1):',
        options: ['A', 'B', 'C', 'D'],
        answer: 0,
        explain: 'Hai người ngồi đối diện qua bàn và trao tài liệu cho nhau ("handing a document to another across a desk").'
      },
      {
        id: 'e03_2', section: 'L', part: 'Part 2',
        audio: 'Who will conduct the second-round interviews tomorrow?',
        audioOptions: ['A. The regional director and the HR lead.', 'B. In Conference Room C.', 'C. At ten o’clock sharp.'],
        prompt: 'Nghe câu hỏi và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi "Who" → A trả lời chức danh người phụ trách (Giám đốc khu vực và trưởng phòng nhân sự).'
      },
      {
        id: 'e03_3', section: 'L', part: 'Part 2',
        audio: 'How many years of accounting experience does the top candidate have?',
        audioOptions: ['A. Almost seven years.', 'B. Yes, she is an accountant.', 'C. Next Tuesday afternoon.'],
        prompt: 'Nghe câu hỏi số lượng và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi "How many years" → A trả lời khoảng thời gian: "Gần 7 năm".'
      },
      {
        id: 'e03_4', section: 'L', part: 'Part 2',
        audio: 'Did you remember to email the orientation packet to the new hires?',
        audioOptions: ['A. I packed my suitcase already.', 'B. Yes, I sent it out right after lunch.', 'C. They hired a new driver.'],
        prompt: 'Nghe câu hỏi Yes/No và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 1,
        explain: 'A dính bẫy âm "packet/packed", C lặp từ "hired". B đúng: "Vâng, tôi đã gửi ngay sau bữa trưa" (email ↔ sent out).'
      },
      {
        id: 'e03_5', section: 'L', part: 'Part 3',
        audio: 'Woman: Welcome to Northstar Media, Minh. Let’s get your security badge printed before the orientation starts at 10 A.M. Man: Thanks! Should I also submit my direct-deposit banking form today? Woman: Yes, please drop it off at the payroll office on the fourth floor before Friday so your first paycheck isn’t delayed.',
        prompt: 'What does the woman want to do before 10:00 A.M.?',
        options: ['Tour the fourth floor', 'Print the man’s ID badge', 'Review a payroll report', 'Conduct a job interview'],
        answer: 1,
        explain: '"get your security badge printed before the orientation starts at 10 A.M." → Print the man’s ID badge.'
      },
      {
        id: 'e03_6', section: 'L', part: 'Part 4',
        audio: 'Attention all staff. Human Resources is offering a free résumé-coaching and career-growth seminar next Thursday from 3:00 to 4:30 P.M. in the main auditorium. Employees interested in applying for internal management openings are strongly encouraged to attend. Please register through the HR portal by Tuesday so we can prepare enough printed workbooks.',
        prompt: 'Why should employees register by Tuesday?',
        options: ['To reserve a free lunch', 'So organizers can print enough materials', 'To schedule a one-on-one interview', 'Because seats are limited to managers only'],
        answer: 1,
        explain: '"so we can prepare enough printed workbooks" → paraphrase thành "print enough materials".'
      },
      {
        id: 'e03_7', section: 'R', part: 'Part 5',
        prompt: 'We are seeking a highly _____ project manager with at least five years of construction experience.',
        options: ['qualify', 'qualified', 'qualification', 'qualifying'],
        answer: 1,
        explain: 'Đứng sau trạng từ "highly" và trước cụm danh từ "project manager" cần tính từ "qualified" (có đủ năng lực/trình độ).'
      },
      {
        id: 'e03_8', section: 'R', part: 'Part 5',
        prompt: 'The candidate _____ portfolio impressed the creative director was offered the senior designer position.',
        options: ['who', 'whom', 'whose', 'which'],
        answer: 2,
        explain: 'Sau chỗ trống là danh từ "portfolio" thuộc sở hữu của "the candidate" → chọn đại từ quan hệ sở hữu "whose".'
      },
      {
        id: 'e03_9', section: 'R', part: 'Part 5',
        prompt: 'All temporary interns must complete a brief safety orientation _____ starting work in the laboratory.',
        options: ['before', 'during', 'until', 'despite'],
        answer: 0,
        explain: 'Trước cụm V-ing "starting work" mang nghĩa "trước khi bắt đầu làm việc" → chọn "before".'
      },
      {
        id: 'e03_10', section: 'R', part: 'Part 6',
        passage: '<strong>JOB OFFER E-MAIL:</strong> Dear Ms. Pham, We are delighted to offer you the position of Junior Data Analyst at Verve Analytics. Your starting date is set for August 4. Please sign and return the attached employment contract <strong>[_____]</strong> July 20 to confirm your acceptance.',
        prompt: 'Choose the best preposition for the blank:',
        options: ['by', 'since', 'among', 'between'],
        answer: 0,
        explain: 'Chỉ hạn chót hoàn tất hành động ký và gửi lại hợp đồng → dùng giới từ "by" (trước/chậm nhất là ngày 20/7).'
      },
      {
        id: 'e03_11', section: 'R', part: 'Part 7',
        passage: '<strong>JOB POSTING — CUSTOMER SUCCESS SPECIALIST (HYBRID)</strong><br/>CloudBridge Software seeks a bilingual specialist (English & Japanese) to support enterprise clients. Candidates must have 2+ years of client-support experience. Benefits include full dental coverage, a $1,200 annual learning stipend, and two remote workdays per week. To apply, send a cover letter and résumé to careers@cloudbridge.io by September 12.',
        prompt: 'What is listed as a requirement for the position?',
        options: ['A master’s degree in software engineering', 'Proficiency in two languages', 'Willingness to travel internationally every week', 'Five years of management experience'],
        answer: 1,
        explain: '"bilingual specialist (English & Japanese)" → thành thạo 2 ngôn ngữ (Proficiency in two languages).'
      },
      {
        id: 'e03_12', section: 'R', part: 'Part 7',
        passage: '<strong>JOB POSTING — CUSTOMER SUCCESS SPECIALIST (HYBRID)</strong><br/>Benefits include full dental coverage, a $1,200 annual learning stipend, and two remote workdays per week. To apply, send a cover letter and résumé to careers@cloudbridge.io by September 12.',
        prompt: 'What is NOT mentioned as an employee benefit?',
        options: ['Dental insurance', 'An education allowance', 'Partial remote work', 'A company car'],
        answer: 3,
        explain: 'Câu hỏi NOT: Có bảo hiểm nha khoa, trợ cấp học tập $1,200 và làm từ xa 2 ngày/tuần — KHÔNG nhắc tới xe công ty (company car).'
      }
    ]
  },

  // ================= ĐỀ ETS #04: CÔNG TÁC & HÀNG KHÔNG =================
  {
    id: 'mock_ets_04_travel',
    title: 'Đề ETS #04 · Công tác, Hàng không & Khách sạn',
    badge: 'ETS Thực chiến #04 · 14 phút',
    sourceTag: 'Chủ đề ETS kinh điển: Sân bay, Chuyến bay, Đặt phòng',
    category: 'ets',
    level: 'Mục tiêu 500–700 TOEIC',
    requires800: false,
    durationSec: 840,
    maxScale: 840,
    description: '12 câu chuẩn ETS về đổi chuyến bay, lịch trình công tác (itinerary), thông báo tại cổng sân bay và chính sách hủy phòng khách sạn.',
    questions: [
      {
        id: 'e04_1', section: 'L', part: 'Part 1',
        svg: `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#dbeafe"/>
          <rect x="0" y="165" width="420" height="55" fill="#cbd5e1"/>
          <!-- Traveler pulling wheeled suitcase -->
          <circle cx="170" cy="68" r="15" fill="#fed7aa" stroke="#1e293b" stroke-width="2"/>
          <rect x="155" y="86" width="30" height="48" rx="6" fill="#1e3a8a"/>
          <rect x="158" y="134" width="10" height="42" fill="#0f172a"/>
          <rect x="172" y="134" width="10" height="42" fill="#0f172a"/>
          <!-- Suitcase behind -->
          <line x1="185" y1="112" x2="232" y2="112" stroke="#334155" stroke-width="4"/>
          <rect x="225" y="112" width="44" height="54" rx="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
          <circle cx="235" cy="171" r="6" fill="#0f172a"/>
          <circle cx="260" cy="171" r="6" fill="#0f172a"/>
        </svg>`,
        audioOptions: [
          'A. A traveler is pulling a suitcase.',
          'B. A pilot is inspecting an aircraft engine.',
          'C. Luggage is being weighed at a counter.',
          'D. Passengers are seated inside a bus.'
        ],
        prompt: 'Nhìn tranh và chọn câu mô tả đúng (Part 1):',
        options: ['A', 'B', 'C', 'D'],
        answer: 0,
        explain: 'Một hành khách đang kéo vali có bánh xe ("pulling a suitcase").'
      },
      {
        id: 'e04_2', section: 'L', part: 'Part 2',
        audio: 'What time does the airport shuttle leave the hotel lobby?',
        audioOptions: ['A. Every thirty minutes on the hour and half-hour.', 'B. Near the baggage claim area.', 'C. Yes, the lobby is very quiet.'],
        prompt: 'Nghe câu hỏi giờ giấc và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi "What time" → A trả lời tần suất khởi hành rõ ràng (30 phút một chuyến).'
      },
      {
        id: 'e04_3', section: 'L', part: 'Part 2',
        audio: 'Could I have a window seat instead of an aisle seat?',
        audioOptions: ['A. Let me check if any are still open.', 'B. The window is broken.', 'C. I traveled there last winter.'],
        prompt: 'Nghe lời yêu cầu tại quầy vé và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Yêu cầu đổi sang ghế cửa sổ → A đáp tự nhiên: "Để tôi kiểm tra xem còn ghế nào trống không".'
      },
      {
        id: 'e04_4', section: 'L', part: 'Part 2',
        audio: 'Why is Mr. Sato flying to Frankfurt a day early?',
        audioOptions: ['A. To meet with a German supplier before the trade fair.', 'B. Flight 712 departs from Gate 9.', 'C. No, he prefers taking the train.'],
        prompt: 'Nghe câu hỏi Why và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi lý do "Why" → A dùng cấu trúc chỉ mục đích "To + V" (Để gặp nhà cung cấp Đức trước hội chợ).'
      },
      {
        id: 'e04_5', section: 'L', part: 'Part 3',
        audio: 'Man: Excuse me, my connecting flight to Seoul was canceled because of fog. Can you rebook me on the next available departure? Woman: Let me pull up your reservation... The 4:15 P.M. flight is completely full, but I can get you on the 6:40 P.M. flight and issue a $20 meal voucher for the wait. Man: That works, thank you so much.',
        prompt: 'What does the woman offer the man in addition to a new flight?',
        options: ['A free hotel room', 'A seat upgrade to business class', 'A meal voucher', 'A refund on his baggage fee'],
        answer: 2,
        explain: '"issue a $20 meal voucher for the wait" → phiếu ăn trị giá $20.'
      },
      {
        id: 'e04_6', section: 'L', part: 'Part 4',
        audio: 'Good evening, passengers waiting for EuroRail Train 55 to Vienna. Due to track inspections near the central bridge, departure has been moved from Platform 3 to Platform 7. Boarding will begin in approximately ten minutes. Please keep your electronic tickets ready for scanning at the platform entrance.',
        prompt: 'What change is announced for Train 55?',
        options: ['It has been canceled.', 'It will depart from a different platform.', 'Its destination has changed.', 'Paper tickets are no longer accepted.'],
        answer: 1,
        explain: '"departure has been moved from Platform 3 to Platform 7" → đổi sân ga khởi hành.'
      },
      {
        id: 'e04_7', section: 'R', part: 'Part 5',
        prompt: 'The travel agency emailed Ms. Ortiz her updated flight _____ two days prior to departure.',
        options: ['itinerary', 'inventory', 'machinery', 'directory'],
        answer: 0,
        explain: 'Đại lý du lịch gửi "lịch trình bay" (flight itinerary) cập nhật.'
      },
      {
        id: 'e04_8', section: 'R', part: 'Part 5',
        prompt: '_____ the severe snowstorm, all morning flights out of Denver departed on schedule.',
        options: ['Although', 'Despite', 'Because', 'Whereas'],
        answer: 1,
        explain: 'Sau chỗ trống là cụm danh từ "the severe snowstorm" mang nghĩa tương phản → chọn giới từ "Despite".'
      },
      {
        id: 'e04_9', section: 'R', part: 'Part 5',
        prompt: 'By the time the executive team reaches Singapore, the local branch _____ all conference arrangements.',
        options: ['finalizes', 'finalized', 'will have finalized', 'was finalizing'],
        answer: 2,
        explain: 'Cấu trúc "By the time + Hiện tại đơn, S + will have + V3" (Tương lai hoàn thành).'
      },
      {
        id: 'e04_10', section: 'R', part: 'Part 6',
        passage: '<strong>HOTEL CONFIRMATION:</strong> Thank you for choosing Grand Harbor Inn. Your deluxe room is reserved from June 10 to June 13. Check-in begins at 3:00 P.M. Should you arrive earlier, our bell desk will gladly <strong>[_____]</strong> your luggage free of charge.',
        prompt: 'Choose the best verb for the blank:',
        options: ['store', 'stored', 'storing', 'storage'],
        answer: 0,
        explain: 'Sau trợ động từ "will (gladly)" cần động từ nguyên thể → "store" (cất giữ hành lý miễn phí).'
      },
      {
        id: 'e04_11', section: 'R', part: 'Part 7',
        passage: '<strong>CANCELLATION POLICY — RIVERSIDE SUITES</strong><br/>Guests who cancel at least 48 hours before their scheduled check-in date receive a 100% refund. Cancellations made between 24 and 48 hours prior to arrival incur a fee equal to 50% of the first night’s rate. No refunds are issued for cancellations within 24 hours of check-in, though guests may reschedule their stay once within 60 days for a $25 administrative fee.',
        prompt: 'What happens if a guest cancels 12 hours before check-in?',
        options: ['They receive half of their money back.', 'They cannot get a refund, but may reschedule for a fee.', 'They receive a full refund if they booked online.', 'They are charged for all nights plus a $25 fee.'],
        answer: 1,
        explain: 'Hủy trong vòng 24 giờ ("within 24 hours"): không hoàn tiền nhưng được đổi lịch 1 lần trong 60 ngày với phí $25.'
      },
      {
        id: 'e04_12', section: 'R', part: 'Part 7',
        passage: '<strong>CANCELLATION POLICY — RIVERSIDE SUITES</strong><br/>Guests who cancel at least 48 hours before their scheduled check-in date receive a 100% refund. Cancellations made between 24 and 48 hours prior to arrival incur a fee equal to 50% of the first night’s rate.',
        prompt: 'How much is a guest charged if they cancel 36 hours before arrival for a $200-per-night room?',
        options: ['$0', '$25', '$100', '$200'],
        answer: 2,
        explain: '36 giờ nằm trong khoảng 24–48 giờ → phí bằng 50% giá đêm đầu tiên = 50% x $200 = $100!'
      }
    ]
  },

  // ================= ĐỀ ETS #05: NHÀ HÀNG, ẨM THỰC & SỰ KIỆN =================
  {
    id: 'mock_ets_05_events',
    title: 'Đề ETS #05 · Nhà hàng, Tiệc & Tổ chức Sự kiện',
    badge: 'ETS Thực chiến #05 · 14 phút',
    sourceTag: 'Chủ đề ETS: Đặt tiệc, Hội thảo, Bảng giá Catering',
    category: 'ets',
    level: 'Mục tiêu 550–720 TOEIC',
    requires800: false,
    durationSec: 840,
    maxScale: 850,
    description: '12 câu chuẩn ETS về đặt bàn, hội nghị, bảng gói tiệc (Graphic Question Part 3), từ vựng sự kiện và thư mời tri ân khách hàng.',
    questions: [
      {
        id: 'e05_1', section: 'L', part: 'Part 1',
        svg: `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#fef3c7"/>
          <rect x="60" y="135" width="300" height="14" rx="4" fill="#92400e"/>
          <!-- Plates & glasses neatly set on empty dining table -->
          <ellipse cx="125" cy="133" rx="22" ry="6" fill="#fff" stroke="#64748b" stroke-width="2"/>
          <ellipse cx="210" cy="133" rx="22" ry="6" fill="#fff" stroke="#64748b" stroke-width="2"/>
          <ellipse cx="295" cy="133" rx="22" ry="6" fill="#fff" stroke="#64748b" stroke-width="2"/>
          <rect x="150" y="114" width="10" height="19" rx="2" fill="#93c5fd" stroke="#2563eb"/>
          <rect x="235" y="114" width="10" height="19" rx="2" fill="#93c5fd" stroke="#2563eb"/>
          <rect x="320" y="114" width="10" height="19" rx="2" fill="#93c5fd" stroke="#2563eb"/>
        </svg>`,
        audioOptions: [
          'A. A chef is slicing vegetables in a kitchen.',
          'B. Dishes and glasses have been set on a dining table.',
          'C. Waiters are carrying trays to customers.',
          'D. Dinner plates are being washed in a sink.'
        ],
        prompt: 'Nhìn tranh và chọn mô tả đúng (Part 1 — Bị động trạng thái):',
        options: ['A', 'B', 'C', 'D'],
        answer: 1,
        explain: 'Tranh không có người → loại A, C, D ("being washed"). B đúng: "Đĩa và ly đã được bày sẵn trên bàn ăn".'
      },
      {
        id: 'e05_2', section: 'L', part: 'Part 2',
        audio: 'How many guests have confirmed for Saturday’s charity gala?',
        audioOptions: ['A. Roughly one hundred and forty so far.', 'B. At the Botanical Ballroom.', 'C. Yes, I donated yesterday.'],
        prompt: 'Nghe câu hỏi và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi "How many guests" → A trả lời số lượng: "Khoảng 140 người tính đến hiện tại".'
      },
      {
        id: 'e05_3', section: 'L', part: 'Part 2',
        audio: 'Could the bakery deliver the pastries before 8:00 A.M.?',
        audioOptions: ['A. Their morning van arrives around 7:30.', 'B. Pastries are on the top shelf.', 'C. I prefer black coffee.'],
        prompt: 'Nghe câu hỏi khả năng và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A xác nhận gián tiếp: "Xe sáng của họ tới lúc 7:30" (tức là kịp trước 8:00 sáng!).'
      },
      {
        id: 'e05_4', section: 'L', part: 'Part 2',
        audio: 'Where should we place the registration table for the workshop?',
        audioOptions: ['A. Right outside the main auditorium doors.', 'B. Registration closed last Friday.', 'C. About fifty attendees.'],
        prompt: 'Nghe câu hỏi vị trí và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi "Where" → A chỉ vị trí đặt bàn đăng ký: "Ngay bên ngoài cửa hội trường chính".'
      },
      {
        id: 'e05_5', section: 'L', part: 'Part 3 (Graphic)',
        graphicHtml: `
          <table class="doc-data-table">
            <thead><tr><th>Catering Tier</th><th>Price / Person</th><th>Menu Highlight</th></tr></thead>
            <tbody>
              <tr><td>Bronze</td><td>$18</td><td>Assorted sandwiches &amp; fruit</td></tr>
              <tr><td>Silver</td><td>$28</td><td>Hot buffet + vegetarian pasta</td></tr>
              <tr><td>Gold</td><td>$42</td><td>Three-course plated dinner</td></tr>
            </tbody>
          </table>`,
        audio: 'Woman: Hi Marco, we need to finalize the catering menu for our 50-person client lunch on Friday. Man: Right—remember that several clients are vegetarians, so we’ll definitely want the hot buffet with the pasta option rather than just sandwiches. Woman: Agreed, and a plated dinner is way over our lunch budget anyway.',
        prompt: 'Look at the graphic. Which catering tier will the speakers choose?',
        options: ['Bronze ($18)', 'Silver ($28)', 'Gold ($42)', 'None of the tiers'],
        answer: 1,
        explain: 'Họ chọn "hot buffet with the pasta option" (loại sandwiches và plated dinner) → đối chiếu bảng là gói Silver ($28/người).'
      },
      {
        id: 'e05_6', section: 'L', part: 'Part 4',
        audio: 'Good morning and welcome to the Annual Green Architecture Forum. Before Dr. Alvarez delivers her opening keynote, please remember to switch your mobile phones to silent mode. Also, complimentary coffee and tea are available in the East Lounge throughout the morning, and lunch will be served at 12:15 P.M. on the terrace.',
        prompt: 'Where can attendees get free refreshments this morning?',
        options: ['On the terrace', 'In the East Lounge', 'At the registration desk', 'Outside the auditorium'],
        answer: 1,
        explain: '"complimentary coffee and tea are available in the East Lounge" → complimentary = free.'
      },
      {
        id: 'e05_7', section: 'R', part: 'Part 5',
        prompt: 'The newly renovated banquet hall can easily _____ up to 400 conference attendees.',
        options: ['accommodate', 'accomplish', 'accumulate', 'accustom'],
        answer: 0,
        explain: 'Từ vựng tủ TOEIC: "accommodate up to [số người]" = có sức chứa tối đa bao nhiêu người.'
      },
      {
        id: 'e05_8', section: 'R', part: 'Part 5',
        prompt: 'All guests attending the product launch will receive a _____ gift bag containing sample cosmetics.',
        options: ['complimentary', 'complementary', 'elementary', 'documentary'],
        answer: 0,
        explain: 'Bẫy từ gần giống kinh điển: "complimentary" = miễn phí (tặng kèm) ≠ "complementary" = bổ sung cho nhau.'
      },
      {
        id: 'e05_9', section: 'R', part: 'Part 5',
        prompt: 'Tables _____ in advance for groups of eight or more require a refundable $50 deposit.',
        options: ['reserve', 'reserving', 'reserved', 'are reserved'],
        answer: 2,
        explain: 'Động từ chính của câu là "require". Rút gọn mệnh đề quan hệ bị động "which are reserved in advance" → "reserved".'
      },
      {
        id: 'e05_10', section: 'R', part: 'Part 6',
        passage: '<strong>EVENT INVITATION:</strong> You are cordially invited to our 10th Anniversary Dinner at Harbor Bistro on May 22. Please RSVP no later than May 10 and inform us of any dietary restrictions. <strong>[_____]</strong>. Valet parking will be provided at the main entrance.',
        prompt: 'Which sentence best fits the blank?',
        options: [
          'Our chef will gladly prepare gluten-free or vegan meals upon request.',
          'The bistro was originally founded in 1998 as a small bakery.',
          'All employees must submit their tax forms by April 15.',
          'The outdoor patio is closed for winter repairs.'
        ],
        answer: 0,
        explain: 'Câu trước nhắc về "dietary restrictions" (yêu cầu ăn kiêng) → câu A nối tiếp hoàn hảo về thực đơn không gluten/thuần chay.'
      },
      {
        id: 'e05_11', section: 'R', part: 'Part 7',
        passage: '<strong>E-MAIL · Subject: Sound Equipment for Awards Night</strong><br/>Hi Lena, I just inspected the Civic Ballroom for next Tuesday’s awards dinner. Although the stage lighting looks great, two of the wireless microphones kept cutting out during my test. I called ProAudio Rentals, and they can deliver four backup microphones by 2:00 P.M. on Tuesday for $120. Could you approve that expense before noon today so I can confirm the rental? — Omar',
        prompt: 'Why did Omar contact Lena?',
        options: ['To request budget approval for backup audio gear', 'To complain about the stage lighting', 'To change the date of the awards dinner', 'To cancel an order with ProAudio Rentals'],
        answer: 0,
        explain: '"Could you approve that expense before noon today so I can confirm the rental?" → xin duyệt chi phí thuê micro dự phòng.'
      },
      {
        id: 'e05_12', section: 'R', part: 'Part 7',
        passage: '<strong>E-MAIL:</strong> Two of the wireless microphones kept cutting out during my test. ProAudio Rentals can deliver four backup microphones by 2:00 P.M. on Tuesday for $120. Could you approve that expense before noon today?',
        prompt: 'When will the backup microphones arrive if Lena approves?',
        options: ['Before noon today', 'Monday afternoon', 'Tuesday at or before 2:00 P.M.', 'Wednesday morning'],
        answer: 2,
        explain: '"deliver four backup microphones by 2:00 P.M. on Tuesday" → chậm nhất 2 giờ chiều thứ Ba.'
      }
    ]
  },

  // ================= ĐỀ ETS #06: BÁN LẺ & CHĂM SÓC KHÁCH HÀNG =================
  {
    id: 'mock_ets_06_retail',
    title: 'Đề ETS #06 · Bán lẻ & Chăm sóc Khách hàng (Retail & CS)',
    badge: 'ETS Thực chiến #06 · 15 phút',
    sourceTag: 'Chủ đề ETS: Đổi trả hàng, Bảo hành, Text Chain CSKH',
    category: 'ets',
    level: 'Mục tiêu 600–750 TOEIC',
    requires800: false,
    durationSec: 900,
    maxScale: 860,
    description: '12 câu chuẩn ETS về bán lẻ, bảo hành sản phẩm lỗi, quảng cáo giảm giá và chuỗi tin nhắn hỗ trợ khách hàng (Text Message Chain).',
    questions: [
      {
        id: 'e06_1', section: 'L', part: 'Part 2',
        audio: 'Can I exchange this sweater for a larger size?',
        audioOptions: ['A. Certainly, as long as the price tag is still attached.', 'B. The weather is getting warmer.', 'C. I bought it on sale.'],
        prompt: 'Nghe câu hỏi đổi hàng và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A đồng ý kèm điều kiện rất tự nhiên: "Chắc chắn rồi, miễn là mác giá vẫn còn gắn". B bẫy đồng âm sweater/weather.'
      },
      {
        id: 'e06_2', section: 'L', part: 'Part 2',
        audio: 'Where are the seasonal winter coats displayed?',
        audioOptions: ['A. Right behind the footwear section on Level 2.', 'B. They cost ninety dollars each.', 'C. Yes, it is quite cold outside.'],
        prompt: 'Nghe câu hỏi vị trí quầy hàng và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi "Where" → A chỉ vị trí trong cửa hàng (ngay sau khu giày dép tầng 2).'
      },
      {
        id: 'e06_3', section: 'L', part: 'Part 2',
        audio: 'Why didn’t the discount code work on my online checkout?',
        audioOptions: ['A. That promotion only applies to orders over $75.', 'B. I checked out of the hotel at noon.', 'C. The code is four digits long.'],
        prompt: 'Nghe câu hỏi Why và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A giải thích nguyên nhân mã giảm giá không áp dụng được: chỉ áp dụng cho đơn trên $75.'
      },
      {
        id: 'e06_4', section: 'L', part: 'Part 3',
        audio: 'Woman: Hello, I ordered a navy-blue desk lamp from your website last week, Order 5521, but the box that arrived today contains a silver lamp instead. Man: I sincerely apologize for the mix-up. Let me check our warehouse stock... Yes, we have the navy-blue model in stock. I’ll ship it out today via express courier and email you a prepaid return label for the silver one.',
        prompt: 'What error occurred with the woman’s order?',
        options: ['The lamp arrived broken.', 'She received the wrong color.', 'She was charged twice.', 'The package was delivered to the wrong address.'],
        answer: 1,
        explain: 'Đặt màu xanh navy nhưng nhận màu bạc ("contains a silver lamp instead") → giao sai màu.'
      },
      {
        id: 'e06_5', section: 'L', part: 'Part 3',
        audio: 'Man: I’ll ship it out today via express courier and email you a prepaid return label for the silver one.',
        prompt: 'How will the woman return the incorrect item?',
        options: ['By bringing it to a local store', 'By using a free shipping label sent via email', 'By paying a standard postal fee', 'A store clerk will pick it up tonight'],
        answer: 1,
        explain: '"email you a prepaid return label" → dùng nhãn gửi trả đã trả trước (miễn phí) gửi qua email.'
      },
      {
        id: 'e06_6', section: 'L', part: 'Part 4',
        audio: 'Attention MetroMart shoppers! For the next thirty minutes only, all fresh bakery items are marked down by 40 percent. Also, don’t forget that loyalty card holders earn double points on every electronics purchase all weekend long. Stop by Customer Service near Exit B if you’d like to sign up for a free membership card today.',
        prompt: 'What discount is available for the next half hour?',
        options: ['Double points on groceries', '40% off bakery products', 'Free membership upgrades', 'Half-price electronics'],
        answer: 1,
        explain: '"For the next thirty minutes only, all fresh bakery items are marked down by 40 percent" → giảm 40% đồ tiệm bánh.'
      },
      {
        id: 'e06_7', section: 'R', part: 'Part 5',
        prompt: 'All clearance _____ is sold on a final-sale basis and cannot be returned for cash.',
        options: ['merchandise', 'merchandises', 'merchant', 'merchandising'],
        answer: 0,
        explain: '"merchandise" (hàng hóa bày bán) là danh từ KHÔNG đếm được → đi với động từ số ít "is sold".'
      },
      {
        id: 'e06_8', section: 'R', part: 'Part 5',
        prompt: 'Customers may return any _____ appliance within 30 days for an immediate replacement.',
        options: ['defective', 'effective', 'selective', 'protective'],
        answer: 0,
        explain: 'Khách có thể trả lại thiết bị "bị lỗi" (defective) trong 30 ngày để đổi mới ngay.'
      },
      {
        id: 'e06_9', section: 'R', part: 'Part 5',
        prompt: 'We offer complimentary gift wrapping _____ you request it before completing payment.',
        options: ['provided that', 'despite', 'due to', 'in addition to'],
        answer: 0,
        explain: '"provided that" (= If / miễn là) nối với mệnh đề S + V ("you request it..."). Các đáp án khác đều là giới từ.'
      },
      {
        id: 'e06_10', section: 'R', part: 'Part 6',
        passage: '<strong>RETURN POLICY UPDATE:</strong> Starting June 1, UrbanHome will extend its holiday return window from 30 days to 60 days. Items must be unused and in original packaging. <strong>[_____]</strong>. Refunds to original credit cards typically appear within three to five business days.',
        prompt: 'Which sentence best fits the blank?',
        options: [
          'Without a paper or digital receipt, store credit will be issued at the lowest recent selling price.',
          'Our downtown showroom recently won an interior design award.',
          'All delivery drivers must wear company uniforms.',
          'Please lock the warehouse doors before leaving.'
        ],
        answer: 0,
        explain: 'Đoạn đang trình bày điều kiện đổi trả hàng → câu A bổ sung trường hợp không có biên lai (sẽ nhận phiếu mua hàng store credit).'
      },
      {
        id: 'e06_11', section: 'R', part: 'Part 7 (Text Chain)',
        passage: '<strong>CUSTOMER SUPPORT CHAT</strong><br/><strong>2:05 P.M. — Maya (Customer):</strong> Hi, my wireless earbuds stopped charging after two months. Are they still under warranty?<br/><strong>2:07 P.M. — Leo (Support):</strong> Hi Maya! Yes, all SoundPeak earbuds carry a 12-month warranty. Could you share your order number?<br/><strong>2:09 P.M. — Maya:</strong> Sure, it’s #SP-4410. I bought them from your online store.<br/><strong>2:11 P.M. — Leo:</strong> Got it! Since the charging case appears faulty, I’m sending you a brand-new replacement set at no charge. You don’t even need to mail back the old pair.',
        prompt: 'What does Leo tell Maya about the faulty earbuds?',
        options: ['She must pay for return shipping.', 'She does not have to return them.', 'Their warranty expired last month.', 'She needs to visit a repair center.'],
        answer: 1,
        explain: 'Tin nhắn 2:11 P.M.: "You don’t even need to mail back the old pair" → không cần gửi trả tai nghe cũ.'
      },
      {
        id: 'e06_12', section: 'R', part: 'Part 7 (Text Chain)',
        passage: '<strong>2:05 P.M. — Maya:</strong> My wireless earbuds stopped charging after two months.<br/><strong>2:07 P.M. — Leo:</strong> All SoundPeak earbuds carry a 12-month warranty.<br/><strong>2:11 P.M. — Leo:</strong> I’m sending you a brand-new replacement set at no charge.',
        prompt: 'How long is the warranty period for SoundPeak earbuds?',
        options: ['Two months', 'Six months', 'One year', 'Two years'],
        answer: 2,
        explain: '"12-month warranty" được paraphrase thành "One year".'
      }
    ]
  },

  // ================= ĐỀ ETS #07: VĂN PHÒNG & CÔNG NGHỆ IT =================
  {
    id: 'mock_ets_07_it',
    title: 'Đề ETS #07 · Văn phòng & Công nghệ IT (Office Tech)',
    badge: 'ETS Thực chiến #07 · 15 phút',
    sourceTag: 'Chủ đề ETS: Phần mềm CRM, Bảo mật, Sự cố IT',
    category: 'ets',
    level: 'Mục tiêu 620–750 TOEIC',
    requires800: false,
    durationSec: 900,
    maxScale: 870,
    description: '12 câu chuẩn ETS về nâng cấp phần mềm, bảng so sánh gói lưu trữ (Graphic), thông báo bảo mật mật khẩu và phiếu hỗ trợ IT.',
    questions: [
      {
        id: 'e07_1', section: 'L', part: 'Part 2',
        audio: 'Why is the third-floor printer flashing an orange light?',
        audioOptions: ['A. It’s probably out of toner again.', 'B. On the third floor near the stairs.', 'C. Yes, I printed twenty copies.'],
        prompt: 'Nghe câu hỏi sự cố thiết bị và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi nguyên nhân đèn cam nhấp nháy → A phỏng đoán hợp lý: "Chắc lại hết mực in rồi".'
      },
      {
        id: 'e07_2', section: 'L', part: 'Part 2',
        audio: 'Have you installed the latest security patch on your work laptop?',
        audioOptions: ['A. I’ll run the update right after this client call.', 'B. The security guard is at the front gate.', 'C. No, my desk is very tidy.'],
        prompt: 'Nghe câu hỏi và chọn phản hồi tự nhiên (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A trả lời gián tiếp (chưa cài, sẽ chạy bản cập nhật ngay sau cuộc gọi khách hàng). B bẫy lặp từ "security".'
      },
      {
        id: 'e07_3', section: 'L', part: 'Part 2',
        audio: 'Who should I contact to reset my email password?',
        audioOptions: ['A. Call extension 404 for the IT help desk.', 'B. Every ninety days.', 'C. Yes, I received your email.'],
        prompt: 'Nghe câu hỏi Who và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi liên hệ ai → A đưa số máy lẻ bộ phận hỗ trợ IT (extension 404).'
      },
      {
        id: 'e07_4', section: 'L', part: 'Part 3 (Graphic)',
        graphicHtml: `
          <table class="doc-data-table">
            <thead><tr><th>Cloud Plan</th><th>Storage</th><th>Monthly Cost</th></tr></thead>
            <tbody>
              <tr><td>Basic</td><td>100 GB</td><td>$15</td></tr>
              <tr><td>Team Pro</td><td>1 TB</td><td>$45</td></tr>
              <tr><td>Studio Max</td><td>5 TB</td><td>$110</td></tr>
            </tbody>
          </table>`,
        audio: 'Man: Sara, our video editing team keeps running out of space on our 1-terabyte cloud plan. Woman: I’m not surprised—high-resolution client footage takes up tons of room. Let’s move up to the next tier today so nobody loses files before Friday’s deadline.',
        prompt: 'Look at the graphic. How much will the team pay per month after upgrading?',
        options: ['$15', '$45', '$60', '$110'],
        answer: 3,
        explain: 'Họ đang dùng gói 1 TB (Team Pro) và nâng lên bậc tiếp theo ("next tier") → đối chiếu bảng là Studio Max = $110/tháng!'
      },
      {
        id: 'e07_5', section: 'L', part: 'Part 3',
        audio: 'Man: Our video editing team keeps running out of space on our 1-terabyte cloud plan. Woman: High-resolution client footage takes up tons of room. Let’s move up to the next tier today.',
        prompt: 'What kind of files is causing the storage shortage?',
        options: ['Audio podcasts', 'High-resolution videos', 'Spreadsheet backups', 'Scanned invoices'],
        answer: 1,
        explain: '"high-resolution client footage" = video độ phân giải cao.'
      },
      {
        id: 'e07_6', section: 'L', part: 'Part 4',
        audio: 'This is an automated reminder from Corporate IT. Starting next Monday, all employees must enable two-factor authentication before accessing company email remotely. Setup takes less than three minutes using the SafeKey mobile app. If you do not own a company smartphone, stop by Room 110 to pick up a physical security key free of charge.',
        prompt: 'What can employees without a company phone do?',
        options: ['Continue using a password only', 'Request a hardware security key in Room 110', 'Purchase a phone using their own funds', 'Disable remote email permanently'],
        answer: 1,
        explain: '"stop by Room 110 to pick up a physical security key free of charge" → nhận khóa bảo mật vật lý tại phòng 110.'
      },
      {
        id: 'e07_7', section: 'R', part: 'Part 5',
        prompt: 'Adopting automated invoicing software helped the firm _____ its monthly billing workflow.',
        options: ['streamline', 'postpone', 'resign', 'fluctuate'],
        answer: 0,
        explain: 'Phần mềm tự động giúp "tinh gọn / tối ưu hóa" quy trình lập hóa đơn → chọn "streamline".'
      },
      {
        id: 'e07_8', section: 'R', part: 'Part 5',
        prompt: 'A sudden server _____ forced the e-commerce site offline for nearly forty minutes.',
        options: ['malfunction', 'malfunctioned', 'malfunctioning', 'malfunctional'],
        answer: 0,
        explain: 'Sau cụm "A sudden server" cần Danh từ làm chủ ngữ → "malfunction" (sự cố trục trặc).'
      },
      {
        id: 'e07_9', section: 'R', part: 'Part 5',
        prompt: 'Do not unplug the router _____ the green indicator light stops blinking.',
        options: ['during', 'until', 'despite', 'among'],
        answer: 1,
        explain: 'Sau chỗ trống là mệnh đề S + V ("the green indicator light stops blinking") → chọn liên từ "until" (cho đến khi).'
      },
      {
        id: 'e07_10', section: 'R', part: 'Part 6',
        passage: '<strong>IT NOTICE — WI-FI UPGRADE:</strong> Technicians will replace all wireless access points on Floors 5 and 6 this Saturday between 9:00 A.M. and 1:00 P.M. Internet access in those areas will be intermittent. Staff working over the weekend are advised to connect via wired Ethernet cables or relocate <strong>[_____]</strong> to the third-floor lounge.',
        prompt: 'Choose the best adverb for the blank:',
        options: ['temporarily', 'temporary', 'temporariness', 'temporal'],
        answer: 0,
        explain: 'Cần trạng từ bổ nghĩa cho động từ "relocate" (tạm thời di chuyển sang phòng chờ tầng 3) → chọn "temporarily".'
      },
      {
        id: 'e07_11', section: 'R', part: 'Part 7',
        passage: '<strong>IT TICKET #8042 — RESOLVED</strong><br/><strong>User:</strong> Hannah Lee (Accounting)<br/><strong>Issue:</strong> Unable to export quarterly spreadsheets to PDF since yesterday’s software update.<br/><strong>Technician Note (Samir K.):</strong> Reinstalled the PDF print driver and cleared the application cache. Tested exporting three multi-page files successfully. Please restart your computer once more before running payroll reports. If the issue returns, reply directly to this ticket—no need to open a new request.',
        prompt: 'What caused Hannah Lee to submit Ticket #8042?',
        options: ['Her laptop would not turn on.', 'She could not save spreadsheets as PDFs after an update.', 'Her payroll numbers were deleted.', 'She forgot her accounting portal password.'],
        answer: 1,
        explain: '"Unable to export quarterly spreadsheets to PDF since yesterday’s software update" → không xuất được PDF sau bản cập nhật.'
      },
      {
        id: 'e07_12', section: 'R', part: 'Part 7',
        passage: '<strong>Technician Note:</strong> Please restart your computer once more before running payroll reports. If the issue returns, reply directly to this ticket—no need to open a new request.',
        prompt: 'What is Ms. Lee instructed to do before running payroll reports?',
        options: ['Open a brand-new support ticket', 'Uninstall the PDF driver', 'Reboot her computer one more time', 'Call Samir’s mobile phone'],
        answer: 2,
        explain: '"restart your computer once more" → paraphrase thành "Reboot her computer one more time".'
      }
    ]
  }
);
