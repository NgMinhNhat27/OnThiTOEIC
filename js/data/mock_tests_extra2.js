window.TOEIC_DATA = window.TOEIC_DATA || {};
window.TOEIC_DATA.mockTests = window.TOEIC_DATA.mockTests || [];

window.TOEIC_DATA.mockTests.push(
  // ================= ĐỀ ETS #08: MARKETING & TRUYỀN THÔNG =================
  {
    id: 'mock_ets_08_marketing',
    title: 'Đề ETS #08 · Marketing, Quảng cáo & Ra mắt Sản phẩm',
    badge: 'ETS Thực chiến #08 · 15 phút',
    sourceTag: 'Chủ đề ETS: Chiến dịch Marketing, PR, Khảo sát',
    category: 'ets',
    level: 'Mục tiêu 650–780 TOEIC',
    requires800: false,
    durationSec: 900,
    maxScale: 880,
    description: '12 câu chuẩn ETS về chiến dịch quảng cáo, phản hồi khách hàng tiềm năng, thông cáo báo chí (chèn câu Part 6) và bài báo ra mắt sản phẩm.',
    questions: [
      {
        id: 'e08_1', section: 'L', part: 'Part 2',
        audio: 'When will the television commercial begin airing?',
        audioOptions: ['A. Right after the agency finishes the voice-over edits.', 'B. On Channel 8 every evening.', 'C. Yes, it is a commercial building.'],
        prompt: 'Nghe câu hỏi When và chọn phản hồi gián tiếp đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A trả lời mốc thời gian theo sự kiện: "Ngay sau khi bên agency chỉnh xong phần lồng tiếng". C bẫy từ đa nghĩa "commercial".'
      },
      {
        id: 'e08_2', section: 'L', part: 'Part 2',
        audio: 'Should we distribute flyers at the subway exit or run social media ads?',
        audioOptions: ['A. Social media ads reach a much broader audience.', 'B. Yes, I took the subway today.', 'C. Five hundred copies in color.'],
        prompt: 'Nghe câu hỏi lựa chọn và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A chọn phương án thứ 2 kèm lý do ("Quảng cáo mạng xã hội tiếp cận được lượng khán giả rộng hơn nhiều").'
      },
      {
        id: 'e08_3', section: 'L', part: 'Part 2',
        audio: 'The client survey results look much more positive than last year, don’t they?',
        audioOptions: ['A. Yes, customer satisfaction jumped by fifteen percent.', 'B. Put the survey on my desk.', 'C. He arrived at the reception desk.'],
        prompt: 'Nghe câu hỏi đuôi và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A đồng tình kèm số liệu chứng minh ("Mức độ hài lòng khách hàng tăng vọt 15%").'
      },
      {
        id: 'e08_4', section: 'L', part: 'Part 3',
        audio: 'Woman: Liam, our focus group loved the eco-friendly packaging for the new herbal tea, but several participants said the label font was too small to read. Man: Good thing we tested it before mass printing! I’ll ask the graphic designer to enlarge the ingredients text and send us a revised proof by tomorrow afternoon.',
        prompt: 'What criticism did the focus group make about the product?',
        options: ['The tea flavor was too weak.', 'The packaging was not recyclable.', 'The text on the label was hard to read.', 'The retail price seemed too high.'],
        answer: 2,
        explain: '"the label font was too small to read" → paraphrase thành "The text on the label was hard to read".'
      },
      {
        id: 'e08_5', section: 'L', part: 'Part 3',
        audio: 'Man: I’ll ask the graphic designer to enlarge the ingredients text and send us a revised proof by tomorrow afternoon.',
        prompt: 'What will the man do next?',
        options: ['Cancel the printing contract', 'Request a layout adjustment from a designer', 'Run another focus group', 'Lower the product price'],
        answer: 1,
        explain: 'Yêu cầu nhân viên thiết kế phóng to chữ thành phần và gửi bản mẫu chỉnh sửa.'
      },
      {
        id: 'e08_6', section: 'L', part: 'Part 4',
        audio: 'Looking to refresh your home office without breaking the bank? Visit NordicCraft Furniture’s Grand Spring Showcase this Saturday and Sunday! Enjoy up to 35 percent off ergonomic chairs, modular desks, and acoustic panels. Plus, the first fifty visitors each morning receive a free desk organizer. Visit nordiccraft.com for store directions.',
        prompt: 'Who will receive a complimentary desk organizer?',
        options: ['Everyone who buys a chair', 'The earliest fifty shoppers each day', 'Online newsletter subscribers', 'Customers who spend over $200'],
        answer: 1,
        explain: '"the first fifty visitors each morning receive a free desk organizer" → 50 khách đầu tiên mỗi sáng.'
      },
      {
        id: 'e08_7', section: 'R', part: 'Part 5',
        prompt: 'The digital brochure was redesigned specifically to attract _____ international investors.',
        options: ['prospective', 'perspective', 'respectful', 'respective'],
        answer: 0,
        explain: 'Bẫy từ cực hay ra ETS: "prospective" = tiềm năng (= potential) ≠ "perspective" = góc nhìn.'
      },
      {
        id: 'e08_8', section: 'R', part: 'Part 5',
        prompt: 'After partnering with local influencers, website traffic grew _____ faster than projected.',
        options: ['very', 'significantly', 'too', 'so'],
        answer: 1,
        explain: 'Nhấn mạnh so sánh hơn "faster" → chọn "significantly" (đáng kể). Tuyệt đối KHÔNG dùng "very" trước so sánh hơn.'
      },
      {
        id: 'e08_9', section: 'R', part: 'Part 5',
        prompt: 'Ms. Cho delivered a _____ pitch that convinced the retail chain to carry our entire skincare line.',
        options: ['persuade', 'persuasion', 'persuasive', 'persuasively'],
        answer: 2,
        explain: 'Trước danh từ "pitch" (bài chào hàng) cần Tính từ → "persuasive" (đầy thuyết phục).'
      },
      {
        id: 'e08_10', section: 'R', part: 'Part 6 (Sentence Insertion)',
        passage: '<strong>PRESS RELEASE:</strong> Velox Motors unveiled its lightest electric commuter bicycle, the AeroCity S2, at the Berlin Mobility Expo today. Weighing just 13 kilograms, the bike can travel 90 kilometers on a single charge. <strong>[_____]</strong>. Pre-orders open on the company website starting May 1.',
        prompt: 'Which sentence best fits the blank?',
        options: [
          'Its removable battery also recharges fully in under two hours using any standard wall outlet.',
          'However, the Berlin subway system is undergoing weekend maintenance.',
          'All employees should submit their vacation calendars by Friday.',
          'Last winter’s snowstorm delayed several ferry crossings.'
        ],
        answer: 0,
        explain: 'Câu trước nói về trọng lượng và quãng đường 90km/lần sạc → câu A bổ sung trực tiếp về pin tháo rời sạc đầy dưới 2 tiếng.'
      },
      {
        id: 'e08_11', section: 'R', part: 'Part 7',
        passage: '<strong>BUSINESS BRIEF:</strong> BrightBrew Coffee Roasters reported a 28% jump in online subscription revenue this quarter after introducing customizable roast quizzes on its homepage. CEO Nora Alvarez credited the growth to personalized recommendations that match buyers with single-origin beans suited to their brewing method. To sustain momentum, BrightBrew plans to open two tasting bars in Osaka and Singapore early next year.',
        prompt: 'What contributed most to BrightBrew’s recent subscription growth?',
        options: ['Opening two new cafés in Asia', 'Lowering coffee bean prices by 28%', 'Offering tailored product suggestions via an online quiz', 'Launching a television commercial'],
        answer: 2,
        explain: '"introducing customizable roast quizzes... personalized recommendations" → gợi ý sản phẩm cá nhân hóa qua bài quiz trực tuyến.'
      },
      {
        id: 'e08_12', section: 'R', part: 'Part 7',
        passage: '<strong>BUSINESS BRIEF:</strong> To sustain momentum, BrightBrew plans to open two tasting bars in Osaka and Singapore early next year.',
        prompt: 'What does BrightBrew intend to do early next year?',
        options: ['Discontinue its online quiz', 'Expand into physical locations in Asia', 'Acquire a tea distributor', 'Relocate its headquarters to Osaka'],
        answer: 1,
        explain: 'Mở 2 quầy thưởng thức (tasting bars) tại Osaka và Singapore → mở rộng sang cửa hàng vật lý tại châu Á.'
      }
    ]
  },

  // ================= ĐỀ ETS #09: SẢN XUẤT & CHUỖI CUNG ỨNG =================
  {
    id: 'mock_ets_09_logistics',
    title: 'Đề ETS #09 · Sản xuất, Kho bãi & Logistics',
    badge: 'ETS Thực chiến #09 · 15 phút',
    sourceTag: 'Chủ đề ETS: Vận chuyển, Bảng cước & Đoạn đôi Đơn hàng',
    category: 'ets',
    level: 'Mục tiêu 680–780 TOEIC',
    requires800: false,
    durationSec: 900,
    maxScale: 880,
    description: '12 câu chuẩn ETS về kiểm kê tồn kho, bảng cước vận chuyển (Graphic), sai lệch đơn hàng và Đoạn đôi (Đơn đặt hàng + Email phản hồi).',
    questions: [
      {
        id: 'e09_1', section: 'L', part: 'Part 2',
        audio: 'Has the container from Busan cleared customs yet?',
        audioOptions: ['A. The customs broker expects release by 3:00 P.M.', 'B. It is a custom-made wooden table.', 'C. Yes, the harbor is very scenic.'],
        prompt: 'Nghe câu hỏi và chọn đáp án đúng (Part 2 — Bẫy đồng âm):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Bẫy "cleared customs" (thông quan) vs B "custom-made" (đặt làm riêng). A đúng: "Đại lý hải quan dự kiến thông quan lúc 3 giờ chiều".'
      },
      {
        id: 'e09_2', section: 'L', part: 'Part 2',
        audio: 'Why did the assembly line pause for twenty minutes this morning?',
        audioOptions: ['A. A sensor on Belt 2 needed recalibration.', 'B. About twenty workers per shift.', 'C. In the north factory wing.'],
        prompt: 'Nghe câu hỏi Why và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A giải thích nguyên nhân dây chuyền tạm dừng: cảm biến ở băng chuyền 2 cần hiệu chỉnh lại.'
      },
      {
        id: 'e09_3', section: 'L', part: 'Part 2',
        audio: 'Didn’t we order fifty extra crates of aluminum tubing?',
        audioOptions: ['A. Check the receiving dock—they arrived an hour ago.', 'B. No, the crate is made of wood.', 'C. We usually order on Mondays.'],
        prompt: 'Nghe câu hỏi phủ định và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A xác nhận hàng đã về: "Kiểm tra bến nhận hàng đi—chúng mới tới cách đây 1 tiếng rồi".'
      },
      {
        id: 'e09_4', section: 'L', part: 'Part 3 (Graphic)',
        graphicHtml: `
          <table class="doc-data-table">
            <thead><tr><th>Freight Option</th><th>Transit Time</th><th>Cost</th></tr></thead>
            <tbody>
              <tr><td>Standard Sea</td><td>14 days</td><td>$650</td></tr>
              <tr><td>Express Rail</td><td>6 days</td><td>$1,100</td></tr>
              <tr><td>Priority Air</td><td>2 days</td><td>$2,400</td></tr>
            </tbody>
          </table>`,
        audio: 'Man: Elena, our client in Munich needs the replacement circuit boards within one week, or we’ll face a late penalty. Woman: Then sea freight is definitely out. Air freight costs over two thousand dollars, which would wipe out our profit margin. Let’s book the six-day option so it arrives safely on time.',
        prompt: 'Look at the graphic. Which shipping method will the speakers use?',
        options: ['Standard Sea ($650)', 'Express Rail ($1,100)', 'Priority Air ($2,400)', 'Local truck delivery'],
        answer: 1,
        explain: 'Họ cần giao trong 1 tuần và chọn phương án 6 ngày ("the six-day option") → đối chiếu bảng là Express Rail ($1,100).'
      },
      {
        id: 'e09_5', section: 'L', part: 'Part 3',
        audio: 'Woman: Air freight costs over two thousand dollars, which would wipe out our profit margin.',
        prompt: 'Why do the speakers reject Priority Air?',
        options: ['It takes too long to clear customs.', 'It is too expensive for their budget.', 'The airline has no cargo space.', 'The client prefers rail transport.'],
        answer: 1,
        explain: '"wipe out our profit margin" (xóa sạch biên lợi nhuận) → quá đắt đỏ.'
      },
      {
        id: 'e09_6', section: 'L', part: 'Part 4',
        audio: 'Good morning, warehouse crew. Before today’s shift begins, please note that our annual inventory audit starts tomorrow at 7:00 A.M. All incoming pallets received today must be labeled with blue barcodes and stacked in Zone D rather than Zone A. Overtime pay is approved for anyone staying an extra hour to finish sorting.',
        prompt: 'Where should today’s incoming pallets be placed?',
        options: ['In Zone A', 'In Zone D', 'On the loading trucks', 'Near the main entrance'],
        answer: 1,
        explain: '"stacked in Zone D rather than Zone A" → xếp tại Khu D.'
      },
      {
        id: 'e09_7', section: 'R', part: 'Part 5',
        prompt: 'Before placing a bulk restocking order, managers must conduct a thorough _____ check.',
        options: ['inventory', 'itinerary', 'anniversary', 'hospitality'],
        answer: 0,
        explain: 'Kiểm tra "hàng tồn kho" (inventory check) trước khi đặt nhập hàng số lượng lớn.'
      },
      {
        id: 'e09_8', section: 'R', part: 'Part 5',
        prompt: 'All customs declarations _____ after 4:00 P.M. will be processed on the following business day.',
        options: ['submit', 'submitting', 'submitted', 'are submitted'],
        answer: 2,
        explain: 'Câu đã có động từ chính "will be processed". Rút gọn mệnh đề quan hệ bị động "which are submitted" → "submitted".'
      },
      {
        id: 'e09_9', section: 'R', part: 'Part 5',
        prompt: 'Inspectors noted a slight _____ between the weight listed on the packing slip and the actual scale reading.',
        options: ['discrepancy', 'compliance', 'efficiency', 'attendance'],
        answer: 0,
        explain: 'Sự "chênh lệch / sai khác" giữa 2 con số cân nặng → chọn "discrepancy".'
      },
      {
        id: 'e09_10', section: 'R', part: 'Part 6',
        passage: '<strong>SUPPLIER NOTICE:</strong> Effective October 1, Pacific Parts will transition to a new regional carrier, SwiftLink Freight. While transit times will remain unchanged, customers will gain access to real-time GPS tracking. <strong>[_____]</strong>. Please update our carrier code in your warehouse system before September 28.',
        prompt: 'Which sentence best fits the blank?',
        options: [
          'Tracking links will automatically appear in your shipping confirmation e-mails.',
          'Our cafeteria will introduce a new salad bar next Monday.',
          'All office computers must be turned off at 6:00 P.M.',
          'Mr. Patel recently retired after thirty years of service.'
        ],
        answer: 0,
        explain: 'Câu trước giới thiệu tính năng "real-time GPS tracking" → câu A giải thích cách nhận đường link theo dõi tự động qua email.'
      },
      {
        id: 'e09_11', section: 'R', part: 'Part 7 (Double Passage)',
        passage: '<strong>DOC 1 · PURCHASE ORDER #PO-309 (March 10):</strong><br/>Buyer: Solaris Bike Co. | Supplier: SteelWorks Ltd.<br/>- 200 Carbon Handlebar Sets @ $35 = $7,000<br/>- 100 Hydraulic Brake Kits @ $60 = $6,000<br/>Requested Delivery: March 18.<br/><br/><strong>DOC 2 · E-MAIL (March 19 — From: Solaris Receiving):</strong><br/>Dear SteelWorks Team, Shipment #PO-309 arrived yesterday as scheduled. All 200 handlebar sets passed inspection, but we only counted 85 brake kits on the pallet. Please ship the missing units immediately or adjust our invoice before we release payment.',
        prompt: 'When did Shipment #PO-309 arrive at Solaris Bike Co.?',
        options: ['March 10', 'March 18', 'March 19', 'March 20'],
        answer: 1,
        explain: 'Email gửi ngày March 19 nói "arrived yesterday as scheduled" → hôm qua là March 18 (khớp đúng ngày yêu cầu ở Doc 1!).'
      },
      {
        id: 'e09_12', section: 'R', part: 'Part 7 (Double Passage)',
        passage: '<strong>DOC 1:</strong> 100 Hydraulic Brake Kits @ $60 = $6,000.<br/><strong>DOC 2:</strong> We only counted 85 brake kits on the pallet. Please ship the missing units immediately or adjust our invoice.',
        prompt: 'What is the value of the missing brake kits?',
        options: ['$525', '$600', '$900', '$1,500'],
        answer: 2,
        explain: 'LIÊN KẾT 2 ĐOẠN: Đặt 100 bộ phanh nhưng chỉ nhận 85 → thiếu 15 bộ x $60/bộ = $900!'
      }
    ]
  },

  // ================= ĐỀ ETS #10: TÀI CHÍNH, KẾ TOÁN & NGÂN HÀNG =================
  {
    id: 'mock_ets_10_finance',
    title: 'Đề ETS #10 · Tài chính, Kế toán & Ngân hàng',
    badge: 'ETS Thực chiến #10 · 15 phút',
    sourceTag: 'Chủ đề ETS: Ngân sách, Hoàn công tác phí, Chat Kế toán',
    category: 'ets',
    level: 'Mục tiêu 700–800 TOEIC',
    requires800: false,
    durationSec: 900,
    maxScale: 900,
    description: '12 câu chuẩn ETS về ngân sách, kiểm toán, hoàn trả chi phí (reimburse), biến động số liệu và Chuỗi tin nhắn phòng Kế toán có mốc giờ.',
    questions: [
      {
        id: 'e10_1', section: 'L', part: 'Part 2',
        audio: 'Have the quarterly tax statements been reviewed by the external auditor?',
        audioOptions: ['A. She’s finishing the final section this afternoon.', 'B. The taxi is waiting outside.', 'C. About three quarters of the staff.'],
        prompt: 'Nghe câu hỏi và chọn đáp án gián tiếp đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A trả lời tiến độ thực tế: "Cô ấy đang hoàn tất phần cuối vào chiều nay". B bẫy đồng âm tax/taxi, C lặp từ quarter.'
      },
      {
        id: 'e10_2', section: 'L', part: 'Part 2',
        audio: 'How long does it take to process a travel reimbursement?',
        audioOptions: ['A. Usually five business days after manager approval.', 'B. By train to Chicago.', 'C. No, the receipt is missing.'],
        prompt: 'Nghe câu hỏi khoảng thời gian và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi "How long" → A trả lời thời gian xử lý: "Thường là 5 ngày làm việc sau khi quản lý duyệt".'
      },
      {
        id: 'e10_3', section: 'L', part: 'Part 2',
        audio: 'We went slightly over our software budget this quarter.',
        audioOptions: ['A. Let’s cancel any unused subscriptions before next month.', 'B. Yes, the software is easy to learn.', 'C. On the second floor.'],
        prompt: 'Nghe câu trần thuật và chọn giải pháp hợp lý (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Vượt ngân sách phần mềm → A đề xuất cắt bỏ các gói đăng ký không dùng tới trước tháng sau.'
      },
      {
        id: 'e10_4', section: 'L', part: 'Part 3',
        audio: 'Woman: Hi Ken, I noticed we were charged twice for our cloud backup service on April’s corporate card statement. Man: Really? Let me pull up the vendor invoice. Oh, you’re right—both charges are for $340 on April 4. I’ll call their billing department right now to request a credit before we close the monthly ledger on Friday.',
        prompt: 'What billing error did the woman discover?',
        options: ['A late fee was added unfairly.', 'The company was billed twice for the same service.', 'The wrong credit card was used.', 'An invoice was sent to the wrong department.'],
        answer: 1,
        explain: '"charged twice for our cloud backup service" → bị tính tiền 2 lần cho cùng 1 dịch vụ.'
      },
      {
        id: 'e10_5', section: 'L', part: 'Part 3',
        audio: 'Man: I’ll call their billing department right now to request a credit before we close the monthly ledger on Friday.',
        prompt: 'When will the company close its monthly ledger?',
        options: ['On April 4', 'On Thursday', 'On Friday', 'At the end of the quarter'],
        answer: 2,
        explain: '"before we close the monthly ledger on Friday" → vào thứ Sáu.'
      },
      {
        id: 'e10_6', section: 'L', part: 'Part 4',
        audio: 'Good afternoon, shareholders. I am pleased to report that third-quarter net revenue rose 14 percent year over year, driven largely by strong demand for our commercial solar batteries. Although raw lithium prices fluctuated earlier in the year, our long-term supplier contracts protected our margins. We expect to allocate an additional $10 million to research and development next quarter.',
        prompt: 'What helped protect the company’s profit margins?',
        options: ['Raising battery prices by 14%', 'Long-term contracts with suppliers', 'Reducing research spending', 'Selling off older factories'],
        answer: 1,
        explain: '"our long-term supplier contracts protected our margins" → hợp đồng dài hạn với nhà cung cấp.'
      },
      {
        id: 'e10_7', section: 'R', part: 'Part 5',
        prompt: 'The finance committee voted to _____ additional funds to cybersecurity infrastructure.',
        options: ['allocate', 'hesitate', 'fluctuate', 'evacuate'],
        answer: 0,
        explain: 'Cụm cố định: "allocate funds TO + N" = phân bổ ngân sách cho hạng mục nào đó.'
      },
      {
        id: 'e10_8', section: 'R', part: 'Part 5',
        prompt: 'The company will _____ employees for approved airfare and hotel meals upon submission of itemized receipts.',
        options: ['reimburse', 'refund', 'resign', 'renovate'],
        answer: 0,
        explain: 'Bồi hoàn công tác phí cho nhân viên → luôn dùng "reimburse" (khác với "refund" là hoàn tiền mua hàng cho khách).'
      },
      {
        id: 'e10_9', section: 'R', part: 'Part 5',
        prompt: 'Because of currency _____, export earnings were slightly lower than initially forecast.',
        options: ['fluctuate', 'fluctuated', 'fluctuations', 'fluctuating'],
        answer: 2,
        explain: 'Sau giới từ "Because of" và danh từ "currency" cần danh từ ghép "currency fluctuations" (biến động tỉ giá).'
      },
      {
        id: 'e10_10', section: 'R', part: 'Part 6',
        passage: '<strong>BANK NOTICE:</strong> Beginning August 1, Summit Commercial Bank will waive wire-transfer fees for Business Premier accounts maintaining a minimum average balance of $25,000. <strong>[_____]</strong>. Account holders do not need to take any action for this benefit to apply.',
        prompt: 'Which sentence best fits the blank?',
        options: [
          'Accounts below that threshold will continue to incur the standard $15 transfer fee.',
          'Our downtown branch is located across from the city library.',
          'Please remember to wear your visitor badge in the lobby.',
          'The bank was established in 1974 by three local merchants.'
        ],
        answer: 0,
        explain: 'Câu trước nói tài khoản có số dư ≥ $25,000 được miễn phí → câu A làm rõ trường hợp dưới ngưỡng đó vẫn chịu phí $15.'
      },
      {
        id: 'e10_11', section: 'R', part: 'Part 7 (Text Chain)',
        passage: '<strong>ACCOUNTING TEAM CHAT</strong><br/><strong>3:10 P.M. — Rachel:</strong> Hi everyone, Vendor #208 (BrightPrint) just called asking about Invoice #9912 ($1,850). Did we pay that yet?<br/><strong>3:12 P.M. — Tuan:</strong> I checked the queue—it’s still waiting for Marketing Director Kim’s signature because it’s over $1,500.<br/><strong>3:14 P.M. — Rachel:</strong> Got it. Kim is flying back from Tokyo tonight. I’ll flag it as urgent so she can approve it first thing tomorrow morning.<br/><strong>3:16 P.M. — Tuan:</strong> Thanks! Once she signs, I’ll include it in tomorrow’s 2:00 P.M. bank batch.',
        prompt: 'Why has Invoice #9912 not been paid yet?',
        options: ['BrightPrint sent the wrong bank details.', 'It exceeds the threshold requiring a director’s approval.', 'The company lacks funds until next week.', 'Tuan forgot to enter it into the system.'],
        answer: 1,
        explain: 'Tin nhắn 3:12 P.M.: "still waiting for Marketing Director Kim’s signature because it’s over $1,500" → vượt ngưỡng cần chữ ký giám đốc.'
      },
      {
        id: 'e10_12', section: 'R', part: 'Part 7 (Text Chain — Intention)',
        passage: '<strong>3:14 P.M. — Rachel:</strong> Kim is flying back from Tokyo tonight. I’ll flag it as urgent so she can approve it first thing tomorrow morning.<br/><strong>3:16 P.M. — Tuan:</strong> Thanks! Once she signs, I’ll include it in tomorrow’s 2:00 P.M. bank batch.',
        prompt: 'At 3:16 P.M., what does Tuan indicate he will do?',
        options: ['Call BrightPrint to negotiate a discount', 'Process the payment tomorrow afternoon after Kim approves it', 'Fly to Tokyo to collect the signature', 'Postpone the invoice until next month'],
        answer: 1,
        explain: '"include it in tomorrow’s 2:00 P.M. bank batch" → đưa vào đợt chuyển khoản lúc 2 giờ chiều mai ngay sau khi Kim ký.'
      }
    ]
  },

  // ================= ĐỀ ETS #11 (800+ 🏆): PHÁP LÝ, HỢP ĐỒNG & BẤT ĐỘNG SẢN =================
  {
    id: 'mock_ets_11_legal_800',
    title: 'Đề ETS #11 (800+ 🏆) · Hợp đồng, Pháp lý & Bất động sản',
    badge: 'ETS 800+ #11 🏆 · 16 phút',
    sourceTag: 'Phân loại 800–900+: Giả định, Đảo ngữ, Chèn [1]–[4]',
    category: 'ets',
    level: 'Chinh phục 800–900 TOEIC',
    requires800: true,
    durationSec: 960,
    maxScale: 960,
    description: '12 câu chuẩn ETS 800+ chủ đề hợp đồng thuê văn phòng, điều khoản pháp lý, Part 2 gián tiếp, Part 3–4 Hàm ý và Part 7 Đoạn đôi + Chèn câu [1]–[4].',
    questions: [
      {
        id: 'e11_1', section: 'L', part: 'Part 2 (Indirect)',
        audio: 'Are we renewing the lease on the downtown warehouse next month?',
        audioOptions: ['A. Management is still comparing two properties near the port.', 'B. Yes, the downtown park is lovely.', 'C. At least three months ago.'],
        prompt: 'Chọn đáp án chuẩn ETS 800+ (Part 2 gián tiếp):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Không nói Yes/No mà trả lời thực tế chưa quyết định: "Ban lãnh đạo vẫn đang so sánh 2 mặt bằng gần cảng".'
      },
      {
        id: 'e11_2', section: 'L', part: 'Part 2 (Indirect)',
        audio: 'Shouldn’t legal counsel review the exclusivity clause before we sign?',
        audioOptions: ['A. Nora already cleared every paragraph this morning.', 'B. The store closes at nine.', 'C. Yes, I signed up for the gym.'],
        prompt: 'Chọn đáp án chuẩn ETS 800+ (Bẫy đồng âm clause/closes):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A xác nhận luật sư đã duyệt xong sáng nay ("cleared every paragraph"). B bẫy âm "clause/closes".'
      },
      {
        id: 'e11_3', section: 'L', part: 'Part 2 (Indirect)',
        audio: 'Why wasn’t the maintenance addendum attached to the final contract?',
        audioOptions: ['A. Both parties agreed to handle repairs under a separate agreement.', 'B. Attach the photo with a paperclip.', 'C. In the legal department.'],
        prompt: 'Nghe câu hỏi Why và chọn đáp án đúng (Part 2):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'A giải thích rõ lý do: hai bên đã thống nhất tách phần sửa chữa sang một thỏa thuận riêng.'
      },
      {
        id: 'e11_4', section: 'L', part: 'Part 3 (Implied Meaning)',
        audio: 'Man: Did the landlord agree to cover the cost of repainting Suite 600 before we move in? Woman: Not only did they refuse to paint, they also raised the security deposit by twenty percent. Man: Honestly, with half the office towers on Meridian Avenue sitting vacant right now, they might want to rethink that offer.',
        prompt: 'What does the man imply when he mentions vacant office towers on Meridian Avenue?',
        options: [
          'They can easily find a better lease elsewhere.',
          'Meridian Avenue is too far from public transit.',
          'The landlord owns several buildings on that street.',
          'Repainting Suite 600 will take too long.'
        ],
        answer: 0,
        explain: 'HÀM Ý 800+: Chủ nhà từ chối sơn lại còn tăng tiền cọc 20%, trong khi một nửa tòa văn phòng quanh đó đang trống → hàm ý công ty hoàn toàn có thể đi thuê chỗ khác tốt hơn!'
      },
      {
        id: 'e11_5', section: 'L', part: 'Part 4 (Implied Meaning)',
        audio: 'Hello Mr. Park, this is Diane Vance from Sterling Legal Associates calling regarding the commercial lease renewal for your Seattle showroom. The landlord’s attorney just sent over the revised draft. Everything matches what we negotiated except for Section 9, which still includes an automatic 8% annual rent escalation instead of the 3% cap we agreed upon. I’m holding off on sending this to you for signature until they fix that figure. I’ll update you as soon as I hear back.',
        prompt: 'Why has Ms. Vance NOT sent the contract to Mr. Park to sign yet?',
        options: ['The landlord has not approved the renewal.', 'One clause contains an incorrect rent increase rate.', 'She is waiting for Mr. Park’s security deposit.', 'The Seattle showroom failed a fire inspection.'],
        answer: 1,
        explain: 'Mục 9 vẫn ghi mức tăng giá thuê 8%/năm thay vì trần 3% như đã đàm phán → có sai sót ở một điều khoản.'
      },
      {
        id: 'e11_6', section: 'R', part: 'Part 5 (Subjunctive)',
        prompt: 'Section 12 of the franchise agreement stipulates that all licensees _____ brand guidelines without exception.',
        options: ['upholds', 'upheld', 'uphold', 'upholding'],
        answer: 2,
        explain: 'Câu giả định 800+: stipulate that + S + V0 → chọn nguyên thể "uphold" (tuân thủ nghiêm ngặt).'
      },
      {
        id: 'e11_7', section: 'R', part: 'Part 5 (Inversion)',
        prompt: '_____ the tenant given sixty days’ written notice, the security deposit would have been refunded in full.',
        options: ['Should', 'Were', 'Had', 'Unless'],
        answer: 2,
        explain: 'Vế chính "would have been refunded" (Điều kiện loại 3), vế đầu có V3 "given" → Đảo ngữ loại 3: "Had the tenant given...".'
      },
      {
        id: 'e11_8', section: 'R', part: 'Part 5 (Preposition C1)',
        prompt: '_____ minor zoning delays in March, construction of the mixed-use complex remains on target for autumn.',
        options: ['Notwithstanding', 'Although', 'Whereas', 'Even though'],
        answer: 0,
        explain: 'Giới từ C1 chuẩn 850+: "Notwithstanding + Cụm danh từ" (= Despite / Bất chấp...). Các đáp án kia đều là liên từ cần S + V.'
      },
      {
        id: 'e11_9', section: 'R', part: 'Part 6 (Sentence Insertion C1)',
        passage: '<strong>LEASE ADDENDUM:</strong> Tenants wishing to install rooftop solar panels must submit architectural blueprints to the Property Board at least 45 days in advance. All installation work must be performed by licensed contractors carrying commercial liability insurance. <strong>[_____]</strong>. Upon lease termination, tenants may either remove the panels or negotiate a buyout with the building owner.',
        prompt: 'Which sentence best completes the paragraph?',
        options: [
          'Any roof damage resulting from unauthorized installation will be repaired at the tenant’s expense.',
          'The building’s underground garage has recently added twelve electric-vehicle chargers.',
          'Monthly rent payments are due on the first calendar day of each month.',
          'All lobby security guards complete annual first-aid certification.'
        ],
        answer: 0,
        explain: 'Đoạn đang quy định trách nhiệm kỹ thuật khi lắp tấm pin mặt trời trên mái → câu A liền mạch trực tiếp về trách nhiệm bồi thường hư hại mái nhà.'
      },
      {
        id: 'e11_10', section: 'R', part: 'Part 7 (Double Passage)',
        passage: '<strong>DOC 1 · COMMERCIAL LEASE SUMMARY (Suite 900, Harbor Tower):</strong><br/>Tenant: Apex Design Studio | Term: July 1, 2025 – June 30, 2027 | Monthly Rent: $6,200.<br/>[1] Rent includes water, trash collection, and 24-hour lobby security. [2] Electricity and high-speed fiber internet are billed separately by utility providers. [3] Tenants receive four reserved parking spaces in the basement at no additional cost. [4] Additional spaces may be leased for $180 per month.<br/><br/><strong>DOC 2 · E-MAIL (June 12, 2025 — From: Apex Operations to Harbor Tower Leasing):</strong><br/>Hello, we are excited to move into Suite 900 next month. Because our team has grown to nine drivers, we would like to add three extra parking passes starting July 1. Also, could you confirm whether we can schedule our furniture movers for Sunday, June 29?',
        prompt: 'How much extra will Apex Design Studio pay per month for the additional parking passes?',
        options: ['$180', '$540', '$720', '$1,260'],
        answer: 1,
        explain: 'LIÊN KẾT 2 ĐOẠN: Họ muốn thêm 3 chỗ đỗ xe ("add three extra parking passes") x $180/tháng (Doc 1) = $540/tháng!'
      },
      {
        id: 'e11_11', section: 'R', part: 'Part 7 (Sentence Position [1]–[4])',
        passage: '<strong>DOC 1:</strong> [1] Rent includes water, trash collection, and 24-hour lobby security. [2] Electricity and high-speed fiber internet are billed separately by utility providers. [3] Tenants receive four reserved parking spaces in the basement at no additional cost. [4] Additional spaces may be leased for $180 per month.',
        prompt: 'In which position ([1]–[4]) does the following sentence best belong? "Tenants are responsible for setting up these utility accounts prior to move-in."',
        options: ['[1]', '[2]', '[3]', '[4]'],
        answer: 2,
        explain: 'Cụm "these utility accounts" (các tài khoản tiện ích này) nhắc lại trực tiếp "Electricity and high-speed fiber internet are billed separately by utility providers" → đặt ngay sau câu đó ở vị trí [3]!'
      },
      {
        id: 'e11_12', section: 'R', part: 'Part 7 (Double Passage)',
        passage: '<strong>DOC 1:</strong> Tenants receive four reserved parking spaces...<br/><strong>DOC 2:</strong> We would like to add three extra parking passes starting July 1.',
        prompt: 'How many total parking spaces will Apex Design Studio have at Harbor Tower starting July 1?',
        options: ['Three', 'Four', 'Seven', 'Nine'],
        answer: 2,
        explain: '4 chỗ miễn phí đi kèm hợp đồng + 3 chỗ thuê thêm = 7 chỗ đỗ xe!'
      }
    ]
  },

  // ================= ĐỀ ETS #12 (800+ 🏆): QUẢN TRỊ CẤP CAO & M&A =================
  {
    id: 'mock_ets_12_exec_800',
    title: 'Đề ETS #12 (800+ 🏆) · Quản trị Cấp cao & Thương mại Toàn cầu',
    badge: 'ETS 800+ #12 🏆 · 16 phút',
    sourceTag: 'Phân loại 850–950: Đảo ngữ phủ định, C1 & M&A',
    category: 'ets',
    level: 'Chinh phục 850–950 TOEIC',
    requires800: true,
    durationSec: 960,
    maxScale: 980,
    description: '12 câu đỉnh cao ETS dành cho mốc 850+: thành ngữ Part 2, Hàm ý chiến lược Part 3–4, Đảo ngữ "Not only did...", từ vựng C1 và Đoạn đôi phân tích thương vụ M&A.',
    questions: [
      {
        id: 'e12_1', section: 'L', part: 'Part 2 (Indirect 850+)',
        audio: 'Do you think the European subsidiary will hit its sales target before December?',
        audioOptions: ['A. It’s going to be a close call given the shipping strike.', 'B. Yes, the target is painted red.', 'C. In Brussels next Monday.'],
        prompt: 'Chọn đáp án chuẩn ETS 850+ (Thành ngữ gián tiếp):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: '"It’s going to be a close call" = Sẽ rất sít sao / khó nói trước (vì đình công vận tải) → phản hồi chuẩn bản xứ 850+.'
      },
      {
        id: 'e12_2', section: 'L', part: 'Part 2 (Indirect 850+)',
        audio: 'Could we move the investor briefing from Tuesday morning to Wednesday afternoon?',
        audioOptions: ['A. Half the analysts have already booked their return flights for Tuesday night.', 'B. The briefcase is leather.', 'C. Yes, it was very brief.'],
        prompt: 'Chọn đáp án chuẩn ETS 850+ (Từ chối gián tiếp):',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Từ chối gián tiếp cực tinh tế: "Một nửa chuyên viên phân tích đã đặt vé bay về tối thứ Ba rồi" → không thể dời sang thứ Tư!'
      },
      {
        id: 'e12_3', section: 'L', part: 'Part 2 (Indirect 850+)',
        audio: 'Who’s presenting the sustainability roadmap at the annual summit?',
        audioOptions: ['A. The committee hasn’t finalized the speaker lineup yet.', 'B. The map is on the wall.', 'C. For roughly forty minutes.'],
        prompt: 'Chọn đáp án chuẩn ETS 850+:',
        options: ['A', 'B', 'C'],
        answer: 0,
        explain: 'Hỏi "Who" nhưng chưa chốt → A trả lời thực tế: "Ủy ban vẫn chưa chốt danh sách diễn giả".'
      },
      {
        id: 'e12_4', section: 'L', part: 'Part 3 (Implied Meaning)',
        audio: 'Woman: Marcus, our competitor just slashed prices on their entry-level cloud suite by thirty percent. Should we match their discount immediately? Man: Hold on—their cheaper tier dropped 24-hour technical support, and enterprise clients rarely switch providers just to save a few hundred dollars if uptime is at risk. Woman: True. Let’s emphasize our 99.99% reliability guarantee in next week’s campaign instead.',
        prompt: 'What does the man imply about matching the competitor’s price cut?',
        options: [
          'It is unnecessary because corporate clients value reliability more.',
          'They should drop 24-hour technical support too.',
          'Their company cannot afford any marketing campaign.',
          'They will lose most of their clients next week.'
        ],
        answer: 0,
        explain: 'HÀM Ý 850+: Đối thủ hạ giá nhưng cắt hỗ trợ 24h, còn khách doanh nghiệp ưu tiên sự ổn định (uptime) hơn vài trăm đô → không cần hạ giá theo!'
      },
      {
        id: 'e12_5', section: 'L', part: 'Part 4 (Implied Meaning)',
        audio: 'Good morning, colleagues. As we wrap up our acquisition of Veridian Robotics, I know many of you have heard rumors about overlapping departments. Let me be crystal clear: we bought Veridian for its software patents and talented engineering staff—not to downsize. In fact, with three major European factory contracts starting in January, our biggest challenge won’t be finding work for everyone; it’ll be hiring fast enough to keep up.',
        prompt: 'What does the CEO mean by saying "our biggest challenge won’t be finding work for everyone; it’ll be hiring fast enough to keep up"?',
        options: [
          'Employees do not need to worry about layoffs.',
          'The European contracts have been delayed.',
          'Veridian Robotics is facing financial trouble.',
          'Current staff will have to work unpaid overtime.'
        ],
        answer: 0,
        explain: 'HÀM Ý 850+: Trấn an nhân viên trước tin đồn cắt giảm ("rumors about overlapping departments") → không có sa thải mà còn phải tuyển thêm người!'
      },
      {
        id: 'e12_6', section: 'R', part: 'Part 5 (Inversion 850+)',
        prompt: 'Not only _____ its carbon emissions by 30 percent, but the refinery also lowered annual energy costs.',
        options: ['the refinery cut', 'did the refinery cut', 'has cut the refinery', 'cutting the refinery'],
        answer: 1,
        explain: 'Đảo ngữ phủ định đầu câu 850+: "Not only + did + S + V0, but ... also..." → chọn "did the refinery cut".'
      },
      {
        id: 'e12_7', section: 'R', part: 'Part 5 (Vocab C1)',
        prompt: 'Purchasing raw steel from three separate continents enabled the automaker to _____ supply-chain disruptions.',
        options: ['mitigate', 'corroborate', 'stipulate', 'reimburse'],
        answer: 0,
        explain: 'Collocation C1: "mitigate disruptions / risks" = giảm thiểu gián đoạn / rủi ro.'
      },
      {
        id: 'e12_8', section: 'R', part: 'Part 5 (Vocab C1)',
        prompt: 'Independent laboratory tests _____ the manufacturer’s claim that the battery retains 95% capacity after 1,000 cycles.',
        options: ['corroborated', 'waived', 'postponed', 'fluctuated'],
        answer: 0,
        explain: 'Thử nghiệm độc lập đã "chứng thực / xác nhận bằng bằng chứng" tuyên bố của nhà sản xuất → chọn "corroborated".'
      },
      {
        id: 'e12_9', section: 'R', part: 'Part 6 (Sentence Insertion C1)',
        passage: '<strong>SHAREHOLDER LETTER:</strong> Over the past fiscal year, Meridian Logistics expanded its automated sorting hubs from four to nine cities. As a direct result, average cross-border delivery times dropped from six days to under seventy-two hours. <strong>[_____]</strong>. Looking ahead, we will channel 40% of next year’s capital expenditure into electric delivery vans.',
        prompt: 'Which sentence best fits the blank?',
        options: [
          'This operational leap drove our highest customer retention rate in a decade.',
          'Unfortunately, the sorting hubs were unable to open on schedule.',
          'Please remember to sign the visitor log at the reception desk.',
          'Our corporate headquarters will close early on Friday for a holiday.'
        ],
        answer: 0,
        explain: 'Câu trước nêu bước nhảy vọt giảm thời gian giao hàng từ 6 ngày xuống dưới 72 giờ → câu A nêu kết quả tích cực nối tiếp ("This operational leap drove...").'
      },
      {
        id: 'e12_10', section: 'R', part: 'Part 7 (Double Passage)',
        passage: '<strong>DOC 1 · PRESS RELEASE (September 5):</strong> Helion Pharma has signed a definitive agreement to acquire BioTrace Diagnostics for $420 million. BioTrace’s rapid blood-screening kits are currently approved in 18 countries across Europe and Asia. The transaction is expected to close in December, pending regulatory clearance.<br/><br/><strong>DOC 2 · ANALYST NOTE (September 6 — Pacific Equity Research):</strong> Helion Pharma’s $420M acquisition of BioTrace makes strong strategic sense. While Helion dominates North American hospital distribution, it has long lacked a diagnostics division and has struggled to break into Asian clinics. By pairing BioTrace’s existing Asian regulatory approvals with Helion’s North American sales force, combined revenue could rise 22% within 18 months—provided regulators approve the deal on schedule.',
        prompt: 'What is indicated about Helion Pharma BEFORE the BioTrace acquisition?',
        options: ['It already owned a large diagnostics division.', 'It had strong hospital distribution in North America.', 'Its screening kits were approved in 18 Asian countries.', 'It closed the deal in September.'],
        answer: 1,
        explain: 'Đoạn 2: "While Helion dominates North American hospital distribution, it has long lacked a diagnostics division..." → có mạng lưới phân phối bệnh viện mạnh tại Bắc Mỹ.'
      },
      {
        id: 'e12_11', section: 'R', part: 'Part 7 (Double Passage)',
        passage: '<strong>DOC 1:</strong> The transaction is expected to close in December, pending regulatory clearance.<br/><strong>DOC 2:</strong> Combined revenue could rise 22% within 18 months—provided regulators approve the deal on schedule.',
        prompt: 'What condition must be met for the deal to close in December?',
        options: ['BioTrace must open clinics in North America.', 'Government regulators must approve the transaction.', 'Combined revenue must rise by 22% first.', 'Helion must raise an extra $420 million.'],
        answer: 1,
        explain: 'Cả 2 văn bản đều nhấn mạnh điều kiện: "pending regulatory clearance" / "provided regulators approve the deal".'
      },
      {
        id: 'e12_12', section: 'R', part: 'Part 7 (Synonym in Context)',
        passage: '<strong>DOC 2:</strong> Helion Pharma’s acquisition of BioTrace makes strong strategic sense... By pairing BioTrace’s existing approvals with Helion’s sales force, combined revenue could rise 22%.',
        prompt: 'In Document 2, the word "pairing" is closest in meaning to:',
        options: ['comparing', 'combining', 'replacing', 'auditing'],
        answer: 1,
        explain: '"pairing A with B" (ghép đôi / kết hợp A với B) = "combining".'
      }
    ]
  }
);
