window.TOEIC_DATA = window.TOEIC_DATA || {};

window.TOEIC_DATA.writing = {
  pictureSentences: [
    {
      id: 'wr_ps_1',
      tier: 'phase0',
      title: 'Q1 · Từ khóa: [woman / laptop]',
      keywords: ['woman', 'laptop'],
      keywordPatterns: [/\bwom[ae]n\b/i, /\blaptops?\b/i],
      svg: `<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="210" fill="#eef2f7"/>
        <rect x="45" y="138" width="310" height="14" rx="4" fill="#92400e"/>
        <circle cx="155" cy="76" r="18" fill="#fed7aa" stroke="#1e293b" stroke-width="2"/>
        <path d="M132 138 C132 100 178 100 178 138 Z" fill="#2563eb"/>
        <polygon points="195,138 255,138 270,104 210,104" fill="#334155"/>
        <polygon points="214,108 264,108 252,134 202,134" fill="#38bdf8"/>
        <rect x="295" y="116" width="22" height="22" rx="4" fill="#f59e0b"/>
      </svg>`,
      tip: 'Viết 1 câu đơn chuẩn thì Hiện tại tiếp diễn (is typing on / is working on / is looking at) dùng đủ 2 từ "woman" và "laptop".',
      sample750: 'A woman is working on a laptop at her desk.',
      sample800: 'A woman seated at a wooden desk is typing attentively on her laptop.'
    },
    {
      id: 'wr_ps_2',
      tier: 'phase1',
      title: 'Q2 · Từ khóa: [box / shelf]',
      keywords: ['box', 'shelf'],
      keywordPatterns: [/\bbox(es)?\b/i, /\bshel(f|ves)\b/i],
      svg: `<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="210" fill="#f1f5f9"/>
        <rect x="75" y="25" width="250" height="165" fill="none" stroke="#475569" stroke-width="5"/>
        <line x1="75" y1="80" x2="325" y2="80" stroke="#475569" stroke-width="4"/>
        <line x1="75" y1="135" x2="325" y2="135" stroke="#475569" stroke-width="4"/>
        <rect x="95" y="42" width="54" height="36" fill="#d97706" stroke="#92400e" stroke-width="2"/>
        <rect x="165" y="42" width="54" height="36" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
        <rect x="235" y="42" width="54" height="36" fill="#d97706" stroke="#92400e" stroke-width="2"/>
        <rect x="115" y="96" width="66" height="37" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
        <rect x="200" y="96" width="66" height="37" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      </svg>`,
      tip: 'Bạn có thể đổi sang số nhiều "boxes" và "shelves"! Dùng cấu trúc bị động trạng thái "have been stacked / are arranged on".',
      sample750: 'Several cardboard boxes are arranged on the metal shelves.',
      sample800: 'Several cardboard boxes have been neatly stacked across the metal shelves.'
    },
    {
      id: 'wr_ps_3',
      tier: 'phase2',
      title: 'Q3 · Từ khóa: [because / wait]',
      keywords: ['because', 'wait'],
      keywordPatterns: [/\bbecause\b/i, /\bwait(s|ed|ing)?\b/i],
      svg: `<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="210" fill="#dbeafe"/>
        <!-- Bus stop shelter -->
        <rect x="60" y="38" width="210" height="12" fill="#334155"/>
        <rect x="70" y="50" width="8" height="135" fill="#475569"/>
        <rect x="252" y="50" width="8" height="135" fill="#475569"/>
        <rect x="290" y="75" width="42" height="28" rx="4" fill="#2563eb"/>
        <text x="298" y="94" fill="#fff" font-size="13" font-weight="bold">BUS</text>
        <line x1="311" y1="103" x2="311" y2="185" stroke="#475569" stroke-width="4"/>
        <!-- Two commuters under shelter with rain lines -->
        <circle cx="130" cy="100" r="14" fill="#fed7aa" stroke="#1e293b" stroke-width="2"/>
        <rect x="116" y="116" width="28" height="52" rx="6" fill="#0f766e"/>
        <circle cx="200" cy="100" r="14" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
        <rect x="186" y="116" width="28" height="52" rx="6" fill="#4f46e5"/>
        <!-- Rain drops -->
        <line x1="35" y1="30" x2="25" y2="65" stroke="#3b82f6" stroke-width="2"/>
        <line x1="355" y1="25" x2="345" y2="60" stroke="#3b82f6" stroke-width="2"/>
        <line x1="372" y1="75" x2="362" y2="110" stroke="#3b82f6" stroke-width="2"/>
      </svg>`,
      tip: 'Từ khóa có liên từ "because" → BẮT BUỘC viết câu phức có 2 mệnh đề S + V (ví dụ: People are waiting under the shelter because it is raining).',
      sample750: 'Two people are waiting at the bus stop because it is raining.',
      sample800: 'Two commuters are waiting beneath a covered bus shelter because it is raining heavily outside.'
    }
  ],

  emails: [
    {
      id: 'wr_em_1',
      tier: 'phase1',
      title: 'Q6 · Phản hồi Email đặt phòng hội nghị (10 phút · Mức 550–750)',
      timeSec: 600,
      incomingMeta: { From: 'Rachel Kim <r.kim@summitvenue.com>', To: 'Event Coordinator', Subject: 'Confirmation of Conference Room Inquiry' },
      incomingBody: `
        <p>Dear Event Coordinator,</p>
        <p>Thank you for your interest in hosting your quarterly sales conference at Summit Hotel on July 12. Our Grand Ballroom is currently available for that date and can seat up to 150 guests.</p>
        <p>Please let us know if you would like to proceed with a reservation or if you have any questions about our packages.</p>
        <p>Sincerely,<br/>Rachel Kim, Venue Manager</p>
      `,
      directions: 'Respond to the e-mail as if you are the Event Coordinator. In your e-mail, give ONE piece of information about your event, ask TWO questions about the venue/packages, and make ONE request.',
      checklist: [
        { id: 'greeting', label: 'Lời chào lịch sự (Dear Ms. Kim / Dear Rachel)', regex: /\b(dear|hello|hi)\b/i },
        { id: 'question', label: 'Đặt câu hỏi rõ ràng (có dấu ? hoặc câu hỏi gián tiếp)', regex: /(\?|\b(could you|would you|can you|wonder if|please let me know)\b)/i },
        { id: 'request', label: 'Đưa ra 1 yêu cầu cụ thể (send / reserve / provide / hold)', regex: /\b(please|could you|would like|request|send|provide|reserve|hold)\b/i },
        { id: 'closing', label: 'Lời kết chuyên nghiệp (Best regards / Sincerely / Thank you)', regex: /\b(sincerely|regards|thank you|thanks|best)\b/i }
      ],
      sample750: `Dear Ms. Kim,

Thank you for your prompt reply regarding the Grand Ballroom. Our company plans to invite about 120 sales representatives for a full-day seminar on July 12.

Before we finalize our booking, I have two quick questions. First, does your standard package include microphones and a large projection screen? Second, do you offer a discounted catering menu for groups of over 100 guests?

Could you please send me an itemized price quote by this Friday so I can get approval from my director?

Best regards,
Event Coordinator`,
      sample800: `Dear Ms. Kim,

Thank you for confirming the availability of the Grand Ballroom for July 12. We expect roughly 120 regional managers to attend our quarterly strategy summit from 8:30 A.M. to 5:00 P.M.

Before confirming the reservation, I would appreciate clarification on two details. First, is audiovisual equipment—specifically wireless microphones and dual projectors—included in the base rental rate, or does it incur an additional charge? Second, could you accommodate vegetarian and gluten-free meal options within your standard catering package?

Finally, could you please place a tentative 48-hour hold on the room and e-mail us a detailed quote by Thursday afternoon?

Warm regards,
Event Coordinator`
    },
    {
      id: 'wr_em_2',
      tier: 'phase3',
      title: 'Q7 · Xử lý khiếu nại giao hàng trễ (10 phút · Mức 800+ 🏆)',
      timeSec: 600,
      incomingMeta: { From: 'Daniel Brooks <dbrooks@greenleafretail.com>', To: 'Customer Relations Manager', Subject: 'Delayed Order #GL-774' },
      incomingBody: `
        <p>To the Customer Relations Team,</p>
        <p>We ordered 200 eco-friendly display racks from your company three weeks ago for our store launch this Saturday, May 9. However, the tracking portal still shows the shipment stuck at your regional warehouse. This delay is putting our entire opening event at risk.</p>
        <p>Please explain what happened and tell us what you plan to do immediately.</p>
        <p>Regards,<br/>Daniel Brooks</p>
      `,
      directions: 'Respond as the Customer Relations Manager. In your e-mail, APOLOGIZE for the inconvenience, EXPLAIN the cause of the delay, offer TWO concrete solutions/compensations, and provide a contact detail for urgent follow-up.',
      checklist: [
        { id: 'greeting', label: 'Lời chào trang trọng (Dear Mr. Brooks)', regex: /\bdear\b/i },
        { id: 'apology', label: 'Lời xin lỗi chân thành (apologize / sorry / regret)', regex: /\b(apologize|apology|sorry|regret|inconvenience)\b/i },
        { id: 'solution', label: 'Đề xuất giải pháp/bồi thường (expedite / waive / discount / refund / courier)', regex: /\b(expedite|waive|discount|refund|express|courier|overnight|solution|compensat)\b/i },
        { id: 'closing', label: 'Thông tin liên hệ & Kết thư chuyên nghiệp', regex: /\b(regards|sincerely|contact|call|direct|phone)\b/i }
      ],
      sample750: `Dear Mr. Brooks,

I sincerely apologize for the delay with your order #GL-774 and the stress this has caused ahead of your grand opening. Due to a technical error in our warehouse scanning system, your shipment was mistakenly held for inspection.

To fix this immediately, we have upgraded your order to overnight express delivery at no extra cost, so all 200 racks will arrive by Thursday afternoon. In addition, we will waive the shipping fee and apply a 15 percent discount to your invoice.

Please call me directly at 555-0194 if you need any further updates.

Sincerely,
Customer Relations Manager`,
      sample800: `Dear Mr. Brooks,

Please accept our sincerest apologies for the unexpected delay affecting Order #GL-774 and the disruption to your upcoming store launch. Following an urgent review with our logistics hub, we discovered that a software glitch during carrier handoff temporarily stalled your pallets at our regional facility.

To ensure your May 9 opening proceeds smoothly, we have taken two immediate steps. First, we have dispatched your 200 display racks via dedicated overnight air freight—guaranteed to arrive at your store by 2:00 P.M. tomorrow, Thursday. Second, to compensate for the inconvenience, we are waiving all shipping charges and issuing a 20 percent credit on your current invoice.

Should you have any concerns at all, please reach me directly on my mobile line at 555-0194 or reply to this e-mail at any time.

Sincerely,
Customer Relations Manager`
    }
  ],

  essays: [
    {
      id: 'wr_es_1',
      tier: 'phase2',
      title: 'Q8 · Bài luận Mục tiêu 750 (30 phút · ≥ 300 từ): Làm việc nhóm vs Làm việc độc lập',
      timeSec: 1800,
      prompt: 'Some employers believe that employees work best in teams, while others think that workers are more productive when they work independently. Which approach do you think is more effective in the workplace? Give specific reasons and examples to support your opinion.',
      outline: [
        'Đoạn 1 — Mở bài (~55 từ): Paraphrase đề bài + Nêu rõ quan điểm (ví dụ: Làm việc nhóm hiệu quả hơn cho đa số dự án hiện đại).',
        'Đoạn 2 — Thân bài 1 (~100 từ): Luận điểm 1 (Đa dạng ý tưởng & giải quyết vấn đề nhanh hơn) + Ví dụ thực tế tại doanh nghiệp.',
        'Đoạn 3 — Thân bài 2 (~100 từ): Luận điểm 2 (Chia nhỏ khối lượng công việc & kiểm soát sai sót chéo) + Ví dụ cụ thể.',
        'Đoạn 4 — Kết bài (~55 từ): Tóm tắt lại 2 luận điểm và khẳng định quan điểm.'
      ],
      sample750: `In today’s competitive business world, managers often debate whether employees perform better when collaborating in teams or working independently. While independent work has certain advantages for simple routine duties, I strongly believe that teamwork is far more effective for achieving high-quality workplace results.

First of all, working in a team brings together diverse skills and creative ideas. In any modern company, major projects usually involve multiple areas such as marketing, finance, and technical design. No single worker is an expert in every field. For example, when launching a new mobile application, software engineers can focus on coding while marketing specialists analyze customer feedback. By combining their strengths, a team can solve complex problems much faster than an individual working alone.

Second, teamwork improves accuracy and keeps employees motivated. When colleagues review each other’s progress, minor mistakes are often caught before a product reaches customers. Furthermore, sharing responsibility for a tight deadline reduces individual stress. For instance, during my last university group project, two members fell sick right before our presentation, yet we still finished on schedule because the rest of the team divided the remaining tasks smoothly. If one person had been working completely alone, the deadline would have been missed.

In conclusion, although working alone can be useful for quiet tasks like writing short reports, collaboration clearly delivers stronger outcomes overall. Because teamwork encourages innovation, minimizes errors, and supports employees under pressure, companies should prioritize building strong collaborative teams.`,
      sample800: `Whether organizations achieve greater productivity through collaborative teams or autonomous individual work remains a central question in modern management. Although solitary focus is undeniably valuable for specialized tasks such as auditing or technical writing, I firmly contend that structured teamwork is substantially more effective in today’s interconnected workplace.

Primarily, teamwork fosters innovation by integrating complementary expertise. Contemporary business challenges rarely fall within a single discipline; launching a product, for instance, demands seamless coordination among engineers, supply-chain analysts, and brand strategists. When employees brainstorm collectively, they challenge blind spots and refine raw concepts into practical solutions. A striking example is cross-functional product sprints in technology firms, where designers and developers work side by side to resolve usability flaws within days—an outcome virtually impossible for isolated workers operating in silos.

Furthermore, collaborative environments strengthen accountability and mitigate operational risk. Peer review acts as a natural quality-control mechanism, ensuring that financial discrepancies or strategic missteps are detected early. Equally important, shared ownership sustains morale during high-pressure periods. Should an unexpected illness or urgent client request arise, a cohesive team can swiftly reallocate duties to meet strict deadlines without sacrificing quality. Critics sometimes argue that group meetings waste valuable time; however, this drawback stems from poor leadership rather than collaboration itself and can easily be resolved through clear agendas and well-defined roles.

In summary, while independent work still serves a useful niche for routine individual assignments, teamwork consistently generates superior innovation, higher accuracy, and greater organizational resilience. Consequently, employers who cultivate collaborative cultures position themselves for lasting success.`
    },
    {
      id: 'wr_es_2',
      tier: 'phase3',
      title: 'Q8 · Bài luận Đỉnh cao 800+ 🏆 (30 phút · ≥ 320 từ): Chính sách tuần làm việc 4 ngày',
      timeSec: 1800,
      prompt: 'Many companies are considering adopting a four-day workweek (longer daily hours or fewer total hours) instead of the traditional five-day schedule. Do you agree or disagree that a four-day workweek benefits both companies and employees? Support your view with specific reasons and examples.',
      outline: [
        'Đoạn 1 — Mở bài (~60 từ): Giới thiệu xu hướng làm việc linh hoạt + Luận điểm rõ ràng (Đồng tình có điều kiện / Đồng tình mạnh mẽ).',
        'Đoạn 2 — Thân bài 1 (~110 từ): Lợi ích cho nhân viên & năng suất (giảm kiệt sức burnout, tăng tập trung sâu, giảm họp vô ích).',
        'Đoạn 3 — Thân bài 2 (~110 từ): Lợi ích chiến lược cho doanh nghiệp (thu hút nhân tài, giảm chi phí vận hành văn phòng) + Phản biện ngắn (ngành dịch vụ cần xoay ca).',
        'Đoạn 4 — Kết bài (~55 từ): Tổng kết và nhấn mạnh lợi ích đôi bên.'
      ],
      sample750: `In recent years, an increasing number of businesses have tested a four-day workweek as an alternative to the traditional five-day schedule. In my view, adopting a shorter workweek can bring meaningful benefits to both workers and employers when it is planned carefully.

First, a four-day schedule dramatically improves employee well-being and focus. With an extra day off each week, workers have sufficient time to rest, care for their families, and handle personal errands. As a result, they return to the office feeling refreshed rather than exhausted. Moreover, knowing that they have four days instead of five motivates teams to eliminate unnecessary meetings and concentrate on high-priority tasks, which often keeps total weekly output just as high as before.

Second, companies also gain substantial financial and recruitment advantages. Operating an office for four days lowers electricity, heating, and facility maintenance expenses. Equally important, offering a four-day workweek is a powerful perk that helps firms attract skilled professionals and retain experienced staff without raising salaries. For example, several European technology companies that piloted a four-day week reported lower staff turnover and higher customer satisfaction scores.

In conclusion, while customer-facing industries may need rotating shifts to stay open five days, a four-day workweek clearly creates a healthier, more loyal, and more efficient workforce. Therefore, both employees and forward-thinking companies stand to benefit from this modern schedule.`,
      sample800: `As organizations rethink traditional work structures in the post-digital era, the four-day workweek has emerged as one of the most compelling workplace innovations. Provided that companies redesign workflows rather than merely compressing tasks indiscriminately, I strongly agree that a four-day schedule yields substantial, measurable advantages for both employees and employers.

First and foremost, shortening the workweek combats chronic burnout while paradoxically elevating productivity. Numerous behavioral studies confirm that human cognitive output declines sharply after prolonged periods without genuine recovery. By granting workers a three-day weekend to recharge, manage personal commitments, and pursue hobbies, organizations cultivate sharper focus during working hours. Crucially, the tighter four-day timeframe compels teams to streamline bureaucratic habits—replacing sprawling status meetings with concise asynchronous updates. In fact, large-scale corporate trials in the United Kingdom demonstrated that the vast majority of participating firms maintained or even exceeded previous revenue targets despite reducing weekly hours.

Equally significant, employers reap tangible strategic and financial gains. Beyond cutting overhead costs such as office utilities and commuting subsidies, a four-day policy acts as a formidable magnet for top-tier talent in competitive labor markets. Companies that adopt flexible schedules frequently report unprecedented drops in absenteeism and voluntary resignation, sparing them the hefty expense of continuous recruitment and onboarding. Admittedly, sectors requiring continuous client coverage—such as healthcare or retail—cannot simply shut down every Friday; nevertheless, staggered team rotations easily resolve this constraint without undermining service continuity.

In conclusion, far from being an unrealistic luxury, the four-day workweek represents a pragmatic evolution in modern management. By enhancing worker well-being, sharpening operational efficiency, and strengthening talent retention, it establishes a sustainable win-win model for the contemporary economy.`
    }
  ]
};
