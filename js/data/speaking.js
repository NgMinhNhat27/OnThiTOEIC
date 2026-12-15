window.TOEIC_DATA = window.TOEIC_DATA || {};

window.TOEIC_DATA.speaking = {
  readAloud: [
    {
      id: 'sp_ra_1',
      tier: 'phase0',
      title: 'Q1–2 · Thông báo chuyến bay (Mức 350–550)',
      prepSec: 45,
      speakSec: 45,
      text: 'Good morning, passengers. This is the final boarding call for Pacific Air Flight 208 to Osaka. Please have your boarding pass and photo identification ready at Gate 14. All carry-on luggage must fit securely in the overhead compartment or beneath the seat in front of you. Thank you for flying with us today.',
      phoneticTips: [
        'Nhấn trọng âm vào thông tin chính: FINAL boarding call, Flight TWO-OH-EIGHT, Gate FOURTEEN.',
        'Đọc rõ âm cuối /s/, /z/, /t/: passengers, pass, luggage, seat.',
        'Ngắt hơi nhẹ sau dấu phẩy và hạ giọng ở cuối mỗi câu trần thuật.'
      ],
      viMeaning: 'Chào buổi sáng quý khách. Đây là thông báo lên máy bay cuối cùng cho chuyến bay 208 của Pacific Air đi Osaka. Vui lòng chuẩn bị sẵn thẻ lên máy bay và giấy tờ tùy thân tại Cổng 14...'
    },
    {
      id: 'sp_ra_2',
      tier: 'phase2',
      title: 'Q1–2 · Quảng cáo dịch vụ văn phòng (Mức 750)',
      prepSec: 45,
      speakSec: 45,
      text: 'Are you tired of spending hours organizing receipts, invoices, and travel expenses? With LedgerPro Cloud, small businesses can automate bookkeeping, generate tax reports, and track cash flow from any smartphone. Visit our website before Friday to claim a complimentary thirty-day trial and a twenty-percent discount on your first year.',
      phoneticTips: [
        'Câu đầu là câu hỏi Yes/No → LÊN GIỌNG nhẹ ở cuối từ "expenses↗".',
        'Chuỗi liệt kê: "receipts↗, invoices↗, and travel expenses↘" và "bookkeeping↗, generate tax reports↗, and track cash flow↘".',
        'Phát âm chuẩn từ khó: receipts (/rɪˈsiːts/ — chữ "p" câm!), automate (/ˈɔː.tə.meɪt/), complimentary.'
      ],
      viMeaning: 'Bạn có mệt mỏi khi tốn hàng giờ sắp xếp biên lai, hóa đơn và chi phí công tác? Với LedgerPro Cloud, doanh nghiệp nhỏ có thể tự động hóa sổ sách...'
    },
    {
      id: 'sp_ra_3',
      tier: 'phase3',
      title: 'Q1–2 · Thông cáo báo chí tài chính (Mức 800+ 🏆)',
      prepSec: 45,
      speakSec: 45,
      text: 'Following a unanimous board vote, Meridian Renewable Energy will expand its coastal wind operations across three Southeast Asian markets next quarter. Although global supply chains remain volatile, executives emphasized that strategic local partnerships will mitigate logistics risks and expedite turbine installation well ahead of schedule.',
      phoneticTips: [
        'Phát âm chuẩn từ C1: unanimous (/juːˈnæn.ə.məs/), volatile (/ˈvɑː.lə.təl/), executives (/ɪɡˈzek.jə.tɪvz/), mitigate, expedite.',
        'Tạo nhịp dừng chuyên nghiệp sau mệnh đề phụ: "Following a unanimous board vote [nghỉ 0.5s]...", "Although global supply chains remain volatile [nghỉ 0.5s]...".',
        'Giữ tốc độ đều 130–145 từ/phút, tuyệt đối không nuốt âm giữa câu dài.'
      ],
      viMeaning: 'Sau cuộc bỏ phiếu nhất trí của hội đồng quản trị, Meridian Renewable Energy sẽ mở rộng hoạt động điện gió ven biển sang ba thị trường Đông Nam Á...'
    }
  ],

  describePicture: [
    {
      id: 'sp_dp_1',
      tier: 'phase1',
      title: 'Q3–4 · Họp nhóm văn phòng (Mức 550–750)',
      prepSec: 45,
      speakSec: 30,
      svg: `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg">
        <rect width="440" height="250" fill="#f1f5f9"/>
        <rect x="28" y="20" width="160" height="90" rx="5" fill="#fff" stroke="#64748b" stroke-width="3"/>
        <rect x="44" y="68" width="22" height="32" fill="#3b82f6"/>
        <rect x="74" y="50" width="22" height="50" fill="#2563eb"/>
        <rect x="104" y="38" width="22" height="62" fill="#1d4ed8"/>
        <rect x="134" y="56" width="22" height="44" fill="#60a5fa"/>
        <!-- Window right -->
        <rect x="290" y="20" width="122" height="95" fill="#dbeafe" stroke="#64748b" stroke-width="3"/>
        <line x1="351" y1="20" x2="351" y2="115" stroke="#64748b" stroke-width="2"/>
        <!-- Woman standing left pointing -->
        <circle cx="225" cy="70" r="16" fill="#fed7aa" stroke="#1e293b" stroke-width="2"/>
        <path d="M205 130 C205 95 245 95 245 130 L242 180 L208 180 Z" fill="#0f766e"/>
        <line x1="208" y1="108" x2="170" y2="66" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Table & 2 listeners with laptops -->
        <rect x="30" y="172" width="380" height="15" rx="4" fill="#78350f"/>
        <circle cx="110" cy="132" r="15" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
        <path d="M90 172 C90 148 130 148 130 172 Z" fill="#1e3a8a"/>
        <rect x="142" y="156" width="36" height="16" rx="2" fill="#334155"/>
        <circle cx="330" cy="132" r="15" fill="#fed7aa" stroke="#1e293b" stroke-width="2"/>
        <path d="M310 172 C310 148 350 148 350 172 Z" fill="#4f46e5"/>
        <rect x="262" y="156" width="36" height="16" rx="2" fill="#334155"/>
        <!-- Coffee cup -->
        <rect x="218" y="158" width="14" height="14" rx="2" fill="#f59e0b"/>
      </svg>`,
      keywords: ['conference room', 'presenting / pointing at a bar chart', 'colleagues seated at a table', 'laptops', 'coffee cup', 'large window'],
      outline: [
        '1. Bối cảnh: This picture shows three office workers having a meeting in a bright conference room.',
        '2. Nhân vật chính: In the center, a woman wearing a green top is standing and pointing at a bar chart on the wall.',
        '3. Nhân vật phụ: Two colleagues are sitting at a wooden table with laptops and a cup of coffee, listening attentively.',
        '4. Nhận xét cuối: Behind them, there is a large window. Overall, everyone seems focused on the presentation.'
      ],
      sample750: 'This picture was taken inside an office meeting room. In the middle, a woman in a green jacket is standing and pointing to a bar chart on the whiteboard. Two coworkers are sitting at a long wooden table with open laptops in front of them. In the background, there is a bright window. They look very focused on their discussion.',
      sample800: 'This scene captures a small business briefing taking place in a modern conference room. Standing near the center, a presenter wearing dark green attire is gesturing toward a bar graph displayed on a board. Seated on either side of the wooden conference table are two attentive colleagues with laptops and a beverage cup. Natural light streams through a large window in the background, creating a productive and collaborative atmosphere.'
    },
    {
      id: 'sp_dp_2',
      tier: 'phase2',
      title: 'Q3–4 · Nhân viên kiểm kho hàng (Mức 750–800+)',
      prepSec: 45,
      speakSec: 30,
      svg: `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg">
        <rect width="440" height="250" fill="#e2e8f0"/>
        <!-- Shelving units -->
        <rect x="20" y="24" width="170" height="195" fill="none" stroke="#334155" stroke-width="5"/>
        <line x1="20" y1="88" x2="190" y2="88" stroke="#334155" stroke-width="4"/>
        <line x1="20" y1="152" x2="190" y2="152" stroke="#334155" stroke-width="4"/>
        <rect x="32" y="46" width="46" height="39" fill="#d97706" stroke="#92400e" stroke-width="2"/>
        <rect x="86" y="46" width="46" height="39" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
        <rect x="38" y="110" width="56" height="39" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
        <rect x="104" y="110" width="56" height="39" fill="#d97706" stroke="#92400e" stroke-width="2"/>
        <!-- Worker inspecting with clipboard & safety helmet -->
        <path d="M242 62 C242 40 284 40 284 62 Z" fill="#facc15" stroke="#854d0e" stroke-width="2"/>
        <circle cx="263" cy="76" r="15" fill="#fed7aa" stroke="#1e293b" stroke-width="2"/>
        <rect x="242" y="94" width="42" height="62" rx="8" fill="#ea580c"/>
        <rect x="247" y="156" width="14" height="60" fill="#1e293b"/>
        <rect x="265" y="156" width="14" height="60" fill="#1e293b"/>
        <rect x="208" y="106" width="26" height="34" rx="3" fill="#fff" stroke="#334155" stroke-width="2.5"/>
        <line x1="242" y1="112" x2="228" y2="122" stroke="#1e293b" stroke-width="4"/>
        <!-- Hand truck with stacked boxes right -->
        <line x1="395" y1="90" x2="395" y2="210" stroke="#475569" stroke-width="5"/>
        <line x1="335" y1="210" x2="395" y2="210" stroke="#475569" stroke-width="5"/>
        <circle cx="395" cy="214" r="12" fill="#0f172a"/>
        <rect x="340" y="168" width="50" height="40" fill="#d97706" stroke="#92400e" stroke-width="2"/>
        <rect x="344" y="128" width="46" height="38" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
      </svg>`,
      keywords: ['warehouse', 'safety vest & yellow hard hat', 'holding a clipboard', 'taking inventory', 'cardboard boxes stacked on shelves', 'hand truck / trolley'],
      outline: [
        '1. Bối cảnh: This photo was taken inside a storage warehouse.',
        '2. Nhân vật chính: In the center, a worker wearing a yellow helmet and an orange vest is holding a clipboard and checking inventory.',
        '3. Đồ vật trái & phải: On the left, cardboard boxes are neatly arranged on tall metal shelves. On the right, two boxes are loaded onto a hand truck.',
        '4. Nhận xét cuối: The workplace looks well-organized and the worker appears careful.'
      ],
      sample750: 'This picture shows a warehouse worker checking supplies. In the middle, a man wearing an orange safety vest and a yellow hard hat is looking at a clipboard. On the left side, many cardboard boxes have been placed on metal shelves. On the right, two boxes are stacked on a trolley. Everything looks neat and organized.',
      sample800: 'This photograph depicts a logistics employee conducting an inventory inspection inside a well-organized warehouse. Positioned in the center, the worker—dressed in a high-visibility orange vest and a yellow safety helmet—is examining a clipboard while facing tall metal shelving units packed with cardboard cartons. To the right, two additional parcels are stacked on a hand truck ready for transport, suggesting an active shipping operation.'
    }
  ],

  respondQuestions: [
    {
      id: 'sp_rq_1',
      tier: 'phase1',
      title: 'Q5–7 · Chủ đề: Mua sắm trực tuyến (Mức 550–750)',
      context: 'Imagine that a marketing firm is doing research on online shopping habits. You have agreed to participate in a telephone interview.',
      questions: [
        {
          num: 'Q5', prepSec: 3, speakSec: 15,
          q: 'How often do you buy things online, and what kinds of items do you usually purchase?',
          sample750: 'I shop online about twice a month. I usually buy household supplies, books, and clothing because it is convenient and saves me time.',
          sample800: 'I typically order products online two or three times a month, mainly everyday essentials, electronics accessories, and office supplies since comparing prices is effortless.'
        },
        {
          num: 'Q6', prepSec: 3, speakSec: 15,
          q: 'Do you prefer shopping on your smartphone or on a computer? Why?',
          sample750: 'I prefer using my smartphone because I can browse deals during my commute, and mobile checkout apps make payment very fast.',
          sample800: 'I favor my smartphone for routine purchases due to one-tap payment apps, though I switch to a laptop for big-ticket items so I can read detailed reviews clearly.'
        },
        {
          num: 'Q7', prepSec: 3, speakSec: 30,
          q: 'What is the most important factor you consider before choosing an online store?',
          sample750: 'The most important factor for me is reliable customer reviews and a clear return policy. First, verified buyer photos help me make sure the product quality matches the advertisement. Second, knowing that I can get a quick refund if an item arrives damaged makes me feel much safer when ordering online.',
          sample800: 'Above all, I prioritize vendor credibility—specifically verified customer feedback and a hassle-free return policy. Since I cannot inspect merchandise physically before buying, authentic reviews help me avoid defective items. Equally important, a transparent refund guarantee gives me confidence to try unfamiliar brands without worrying about losing money.'
        }
      ]
    }
  ],

  infoTable: [
    {
      id: 'sp_it_1',
      tier: 'phase2',
      title: 'Q8–10 · Lịch trình Hội thảo Kỹ năng Số (Mức 750–800+)',
      prepTableSec: 45,
      tableTitle: 'ANNUAL DIGITAL WORKPLACE WORKSHOP · MAY 18 · GRAND HOTEL',
      tableHtml: `
        <table class="doc-data-table">
          <thead><tr><th>Time</th><th>Session</th><th>Speaker</th><th>Room</th></tr></thead>
          <tbody>
            <tr><td>9:00 – 10:30 A.M.</td><td>Opening Keynote: AI Productivity Tools</td><td>Dr. Hannah Cho</td><td>Main Hall</td></tr>
            <tr><td>10:45 – 12:00 P.M.</td><td>Cybersecurity for Remote Teams</td><td>Mr. David Ross</td><td>Room 204</td></tr>
            <tr><td>12:00 – 1:15 P.M.</td><td>Complimentary Networking Lunch</td><td>—</td><td>Garden Patio</td></tr>
            <tr><td>1:30 – 3:00 P.M.</td><td>Data Visualization Basics</td><td>Ms. Priya Nair</td><td>Room 204</td></tr>
            <tr><td>3:15 – 4:30 P.M.</td><td>Leading Hybrid Meetings *(Registration Full)*</td><td>Dr. Hannah Cho</td><td>Room 302</td></tr>
          </tbody>
        </table>
        <p style="font-size:0.82rem;color:var(--text-muted);margin-top:6px;">Registration Fee: $85 (includes lunch and digital materials).</p>
      `,
      questions: [
        {
          num: 'Q8', prepSec: 3, speakSec: 15,
          q: 'Hi, I’m interested in attending the Digital Workplace Workshop on May 18. Where will it be held, and how much is the registration fee?',
          tip: 'Trả lời thẳng 2 ý: Địa điểm (Grand Hotel) + Phí ($85, đã bao gồm bữa trưa và tài liệu).',
          sample750: 'The workshop will be held at the Grand Hotel on May 18. The registration fee is 85 dollars, which also includes lunch and digital materials.'
        },
        {
          num: 'Q9 (Bẫy sửa thông tin!)', prepSec: 3, speakSec: 15,
          q: 'I heard that the lunch is not included and costs extra, and I’d like to sign up for the Leading Hybrid Meetings session at 3:15. Is that okay?',
          tip: 'Đính chính lịch sự CẢ 2 bẫy: (1) Bữa trưa MIỄN PHÍ nằm trong phí đăng ký; (2) Buổi 3:15 đã ĐẦY CHỖ (Registration Full)!',
          sample750: 'Actually, there are two updates. First, the networking lunch is complimentary and already included in your fee. Second, I’m afraid the Leading Hybrid Meetings session at 3:15 is already full.'
        },
        {
          num: 'Q10 (Liệt kê thông tin)', prepSec: 3, speakSec: 30,
          q: 'Could you tell me all the details about the sessions taking place in Room 204?',
          tip: 'Liệt kê đầy đủ CẢ 2 buổi ở Room 204: Tên buổi + Giờ + Diễn giả!',
          sample750: 'Sure, there are two sessions scheduled in Room 204. The first one is "Cybersecurity for Remote Teams" led by Mr. David Ross from 10:45 A.M. to 12:00 P.M. The second session is "Data Visualization Basics" presented by Ms. Priya Nair from 1:30 to 3:00 P.M.'
        }
      ]
    }
  ],

  opinion: [
    {
      id: 'sp_op_1',
      tier: 'phase2',
      title: 'Q11 · Làm việc từ xa vs Làm việc tại văn phòng (Mức 750)',
      prepSec: 45,
      speakSec: 60,
      prompt: 'Some people prefer working from home, while others prefer working in a traditional office. Which do you prefer, and why? Give specific reasons and examples to support your opinion.',
      prepOutline: [
        'P (Point · 10s): I strongly prefer working from home (hoặc working in an office) for two main reasons.',
        'R1 + E1 (20s): First, it saves commuting time and reduces stress. For example, instead of spending an hour in traffic...',
        'R2 + E2 (20s): Second, I can focus better in a quiet space without constant office interruptions...',
        'P (Wrap-up · 10s): For these reasons, I believe remote work makes me much more productive.'
      ],
      sample750: 'Personally, I prefer working from home for two main reasons. First of all, working remotely saves a huge amount of commuting time. For example, when I used to travel to the office, I spent almost two hours every day in traffic, which left me exhausted. At home, I can use that extra time to exercise or prepare for my morning meetings. Second, a home workspace helps me concentrate better on complex tasks because there are fewer unexpected interruptions from coworkers. Therefore, I believe working from home allows me to be both happier and more productive.',
      sample800: 'Given the choice, I strongly favor a hybrid or work-from-home arrangement over a traditional office for two compelling reasons. Primarily, eliminating the daily commute dramatically boosts both efficiency and work-life balance. Rather than wasting ninety minutes in rush-hour congestion, I can begin demanding projects earlier when my energy is highest. Furthermore, working remotely grants me greater control over my environment. In open-plan offices, frequent background noise often disrupts deep concentration, whereas at home I can structure uninterrupted blocks of time and still collaborate smoothly via video calls. For these reasons, remote work clearly maximizes my overall performance.'
    },
    {
      id: 'sp_op_2',
      tier: 'phase3',
      title: 'Q11 · Đầu tư đào tạo nhân viên cũ vs Tuyển người mới (Mức 800+ 🏆)',
      prepSec: 45,
      speakSec: 60,
      prompt: 'When a company needs employees with new technological skills, is it better to train current employees or hire new workers who already have those skills? Support your opinion with specific reasons.',
      prepOutline: [
        'P (Point · 10s): In my view, investing in training current employees is a far more sustainable strategy.',
        'R1 + E1 (20s): First, existing staff already understand company culture, workflows, and clients...',
        'R2 + E2 (20s): Second, upskilling boosts morale and lowers costly turnover rates...',
        'Concession + Wrap-up (10s): While hiring externally is faster for urgent needs, training builds stronger long-term loyalty.'
      ],
      sample750: 'I believe it is better for companies to train their current employees rather than hire new workers. First, existing employees already know the company’s products, customers, and daily procedures, so they only need to learn the new technical tool. Second, offering training programs shows workers that management values their career growth, which increases loyalty and motivation. For these reasons, training current staff benefits the company much more in the long run.',
      sample800: 'In my opinion, upskilling current employees is a substantially wiser long-term investment than recruiting externally. First, veteran staff already possess deep institutional knowledge—they understand our client relationships, internal workflows, and brand standards, which typically takes new hires months to absorb. Second, sponsoring professional training fosters strong loyalty and reduces costly employee turnover. For instance, when my previous employer funded a data-analytics course for our marketing team, productivity surged and nobody resigned that year. Although hiring specialists externally can help during an immediate crisis, developing existing talent clearly creates a more resilient and committed workforce.'
    }
  ]
};
