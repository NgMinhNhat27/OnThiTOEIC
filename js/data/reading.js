window.TOEIC_DATA = window.TOEIC_DATA || {};

window.TOEIC_DATA.reading = {
  part5: [
    {
      id: 'r_p5_1', tier: 'phase0', tag: 'Từ loại (350)',
      q: 'Ms. Nguyen thanked the volunteers for their _____ during the charity marathon.',
      options: ['assist', 'assistant', 'assistance', 'assisted'],
      answer: 2,
      explain: 'Sau tính từ sở hữu "their" cần Danh từ chỉ sự việc "assistance" (sự hỗ trợ). "assistant" là trợ lý (người), không hợp nghĩa.'
    },
    {
      id: 'r_p5_2', tier: 'phase0', tag: 'Đại từ (350)',
      q: 'Because the supervisor was on vacation, the technicians repaired the conveyor belt by _____.',
      options: ['them', 'their', 'theirs', 'themselves'],
      answer: 3,
      explain: 'Cụm cố định "by + đại từ phản thân" = tự mình làm (without help). Chủ ngữ là "the technicians" (số nhiều) → chọn "themselves".'
    },
    {
      id: 'r_p5_3', tier: 'phase1', tag: 'Giới từ (550)',
      q: 'All full-time employees are eligible _____ an annual wellness allowance of $400.',
      options: ['for', 'to', 'with', 'about'],
      answer: 0,
      explain: 'Cụm tính từ cố định cực hay thi: be eligible FOR + Danh từ (đủ điều kiện nhận cái gì).'
    },
    {
      id: 'r_p5_4', tier: 'phase1', tag: 'Liên từ / Giới từ (550)',
      q: '_____ the new assembly line was installed, factory output has risen by 22 percent.',
      options: ['During', 'Since', 'Because of', 'Despite'],
      answer: 1,
      explain: 'Sau chỗ trống là mệnh đề quá khứ đơn ("the new assembly line was installed"), vế chính là Hiện tại hoàn thành ("has risen") → chọn "Since" (Kể từ khi).'
    },
    {
      id: 'r_p5_5', tier: 'phase2', tag: 'Từ vựng ngữ cảnh (750)',
      q: 'To _____ the onboarding process for new hires, HR replaced paper forms with a digital portal.',
      options: ['streamline', 'fluctuate', 'postpone', 'resign'],
      answer: 0,
      explain: 'Thay giấy tờ bằng cổng kỹ thuật số nhằm "tinh gọn / tối ưu hóa" quy trình hội nhập → chọn "streamline".'
    },
    {
      id: 'r_p5_6', tier: 'phase2', tag: 'Rút gọn mệnh đề (750)',
      q: 'Any expense claims _____ without original itemized receipts will be returned to the sender.',
      options: ['submitting', 'submitted', 'submit', 'are submitted'],
      answer: 1,
      explain: 'Câu đã có động từ chính "will be returned". "expense claims" (hồ sơ thanh toán) chịu tác động bị động "được nộp" → rút gọn còn V3 "submitted".'
    },
    {
      id: 'r_p5_7', tier: 'phase2', tag: 'Từ vựng ngữ cảnh (750)',
      q: 'Auditors discovered a minor _____ between the bank statement and the internal ledger.',
      options: ['discrepancy', 'compliance', 'itinerary', 'hospitality'],
      answer: 0,
      explain: 'Kiểm toán phát hiện sự "chênh lệch / sai khác" giữa sao kê ngân hàng và sổ cái nội bộ → chọn "discrepancy".'
    },
    {
      id: 'r_p5_8', tier: 'phase3', tag: 'Câu giả định (800+ 🏆)',
      q: 'The contract explicitly stipulates that all proprietary data _____ confidential for five years.',
      options: ['remains', 'remained', 'remain', 'remaining'],
      answer: 2,
      explain: 'Cấu trúc Câu giả định 800+: stipulate that + S + V0! Dù chủ ngữ "all proprietary data" đi với động từ số ít thông thường, sau "stipulate that" luôn dùng nguyên thể "remain".'
    },
    {
      id: 'r_p5_9', tier: 'phase3', tag: 'Đảo ngữ điều kiện (800+ 🏆)',
      q: '_____ the board approved the expansion last autumn, the Seoul branch would already be operating.',
      options: ['Should', 'Were', 'Had', 'Unless'],
      answer: 2,
      explain: 'Câu điều kiện trộn (Loại 3 ở vế If + Loại 2 ở vế chính "would already be operating"). Vế đầu có V3 "approved" + "last autumn" → Đảo ngữ loại 3: "Had the board approved...".'
    },
    {
      id: 'r_p5_10', tier: 'phase3', tag: 'Collocation C1 (800+ 🏆)',
      q: 'To _____ potential supply-chain risks, the manufacturer signed backup agreements with two regional vendors.',
      options: ['mitigate', 'corroborate', 'waive', 'reimburse'],
      answer: 0,
      explain: 'Collocation chuẩn 800+: "mitigate risks" (giảm thiểu rủi ro). Ký hợp đồng dự phòng để giảm thiểu rủi ro chuỗi cung ứng.'
    }
  ],

  part6: [
    {
      id: 'r_p6_1',
      tier: 'phase1',
      title: 'Part 6 · Thông báo nội bộ văn phòng (Mức 550–700)',
      docType: 'INTERNAL MEMORANDUM',
      docMeta: { To: 'All Staff', From: 'Facilities Management', Date: 'October 14', Subject: 'Elevator Maintenance Schedule' },
      bodyHtml: `
        <p>Please be advised that Elevators 1 and 2 in the West Wing will undergo routine mechanical upgrades starting next Monday, October 20. The work is expected to take three business days and will be completed <span class="blank-chip">[131]</span> Wednesday at 6:00 P.M.</p>
        <p>During this period, only the freight elevator near the rear stairwell will remain <span class="blank-chip">[132]</span> for general employee use. <span class="blank-chip">[133]</span>. We kindly encourage staff on floors two through four to use the stairs whenever possible.</p>
        <p>If you require special mobility assistance during the maintenance window, please notify our desk in advance so we can make <span class="blank-chip">[134]</span> arrangements.</p>
      `,
      questions: [
        {
          num: 131,
          options: ['by', 'until', 'since', 'among'],
          answer: 0,
          explain: 'Động từ "be completed" là hành động hoàn tất tại một hạn chót → dùng giới từ "by" (trước/tính đến 6 giờ chiều thứ Tư). Không dùng "until" vì "until" đi với hành động kéo dài liên tục.'
        },
        {
          num: 132,
          options: ['operate', 'operation', 'operational', 'operationally'],
          answer: 2,
          explain: 'Sau động từ nối "remain" cần một TÍNH TỪ → chọn "operational" (đang hoạt động).'
        },
        {
          num: 133,
          options: [
            'Consequently, please allow extra time when traveling between floors.',
            'The cafeteria menu will also feature seasonal soup options.',
            'Last year’s annual picnic attracted record attendance.',
            'All company vehicles must be parked in the basement.'
          ],
          answer: 0,
          explain: 'Câu điền đoạn văn (Sentence insertion): Câu trước nói chỉ còn duy nhất 1 thang máy hàng hoạt động → hệ quả logic là "Do đó, vui lòng trừ hao thêm thời gian khi di chuyển giữa các tầng".'
        },
        {
          num: 134,
          options: ['appropriately', 'appropriate', 'appropriateness', 'appropriated'],
          answer: 1,
          explain: 'Đứng trước danh từ "arrangements" cần tính từ → "appropriate arrangements" (các sắp xếp phù hợp).'
        }
      ]
    },
    {
      id: 'r_p6_2',
      tier: 'phase3',
      title: 'Part 6 · Email thay đổi điều khoản hợp đồng (Mức 750–800+ 🏆)',
      docType: 'CLIENT E-MAIL',
      docMeta: { To: 'billing@nordicdesign.com', From: 'a.morales@verveprint.com', Date: 'May 8', Subject: 'Updated Bulk Printing Agreement' },
      bodyHtml: `
        <p>Dear Ms. Lindqvist,</p>
        <p>Thank you for renewing your annual printing contract with VervePrint. In recognition of your <span class="blank-chip">[135]</span> order volume over the past two years, we are pleased to upgrade your account to our Platinum Partner tier.</p>
        <p>Effective June 1, we will <span class="blank-chip">[136]</span> all rush-processing fees on orders submitted at least 48 hours before delivery. <span class="blank-chip">[137]</span>. Our dedicated account team will also conduct a complimentary quality audit before every major catalog run.</p>
        <p><span class="blank-chip">[138]</span> you wish to adjust your monthly paper stock allocation, simply reply to this e-mail before May 25.</p>
      `,
      questions: [
        {
          num: 135,
          options: ['substantial', 'tentative', 'defective', 'reluctant'],
          answer: 0,
          explain: 'Công ty nâng hạng lên đối tác Bạch Kim để ghi nhận khối lượng đơn hàng "đáng kể / lớn" → chọn "substantial".'
        },
        {
          num: 136,
          options: ['waive', 'incur', 'impose', 'fluctuate'],
          answer: 0,
          explain: 'Ưu đãi dành cho khách VIP: "waive all rush-processing fees" (miễn toàn bộ phí xử lý gấp).'
        },
        {
          num: 137,
          options: [
            'This benefit alone should save your marketing team roughly $3,500 annually.',
            'Unfortunately, our downtown printing press will close permanently next week.',
            'Please submit your resignation letter to the human resources office.',
            'Therefore, we must increase your standard shipping rate by ten percent.'
          ],
          answer: 0,
          explain: 'Câu trước vừa nêu quyền lợi miễn phí xử lý gấp → câu liền mạch nhất là giải thích giá trị của quyền lợi đó ("This benefit alone should save...").'
        },
        {
          num: 138,
          options: ['Despite', 'Should', 'Unless', 'Provided'],
          answer: 1,
          explain: 'Đảo ngữ điều kiện loại 1 (800+): "Should you wish to adjust..." (= If you should wish to adjust...).'
        }
      ]
    }
  ],

  part7: [
    {
      id: 'r_p7_1',
      tier: 'phase2',
      title: 'Part 7 · Đoạn đôi (Double Passage — Email + Hóa đơn | Mức 750)',
      docs: [
        {
          type: 'DOCUMENT 1 · INVOICE #4910',
          meta: { Vendor: 'ClearView Office Furnishings', Client: 'BrightPath Consulting', Date: 'March 4' },
          html: `
            <table class="doc-data-table">
              <thead><tr><th>Item Code</th><th>Description</th><th>Qty</th><th>Unit Price</th><th>Total</th></tr></thead>
              <tbody>
                <tr><td>CH-204</td><td>Ergonomic Mesh Desk Chair</td><td>6</td><td>$240</td><td>$1,440</td></tr>
                <tr><td>DK-118</td><td>Adjustable Standing Desk</td><td>3</td><td>$450</td><td>$1,350</td></tr>
                <tr><td>LP-090</td><td>LED Clamp Desk Lamp</td><td>6</td><td>$45</td><td>$270</td></tr>
                <tr><td colspan="4"><strong>Express Assembly &amp; Delivery Fee</strong></td><td>$150</td></tr>
                <tr><td colspan="4"><strong>TOTAL AMOUNT DUE</strong></td><td><strong>$3,210</strong></td></tr>
              </tbody>
            </table>
            <p style="font-size:0.82rem;color:var(--text-muted)">Note: Orders exceeding $2,500 qualify for complimentary standard delivery (5–7 business days). Express delivery (2 days) carries a flat $150 fee.</p>
          `
        },
        {
          type: 'DOCUMENT 2 · E-MAIL',
          meta: { To: 'support@clearviewfurnishings.com', From: 'd.patel@brightpath.com', Date: 'March 7', Subject: 'Issue with Invoice #4910' },
          html: `
            <p>Hello ClearView Support,</p>
            <p>Our furniture shipment arrived yesterday afternoon, and the quality of the chairs and desks is excellent. However, I noticed two problems when checking our invoice against the delivery slip.</p>
            <p>First, although we were charged for six LED lamps, only four boxes of lamps were unloaded from the truck. Second, because our office renovation isn’t finished until March 18, I specifically selected standard delivery on the online form rather than express service. Could you please ship the remaining lamps and adjust our invoice accordingly?</p>
            <p>Best regards,<br/>Dev Patel, Operations Coordinator</p>
          `
        }
      ],
      questions: [
        {
          q: 'When was the furniture delivered to BrightPath Consulting?',
          options: ['March 4', 'March 6', 'March 7', 'March 18'],
          answer: 1,
          explain: 'Email gửi ngày March 7 nói "Our furniture shipment arrived yesterday afternoon" → hôm qua là March 6!'
        },
        {
          q: 'How much did BrightPath Consulting get overcharged for the missing lamps alone?',
          options: ['$45', '$90', '$150', '$270'],
          answer: 1,
          explain: 'Liên kết 2 đoạn: Hóa đơn tính 6 đèn LED x $45, nhưng thực tế chỉ giao 4 đèn → thiếu 2 đèn = 2 x $45 = $90.'
        },
        {
          q: 'Why does Mr. Patel ask to remove the $150 fee?',
          options: [
            'The delivery arrived two days late.',
            'He chose standard shipping, which should be free for this order.',
            'His company assembled the desks without assistance.',
            'He had a promotional discount code.'
          ],
          answer: 1,
          explain: 'Liên kết 2 đoạn: Đơn hàng trên $2,500 (tổng $3,060 tiền hàng) được miễn phí giao hàng tiêu chuẩn (complimentary standard delivery), và Mr. Patel đã chọn standard delivery.'
        },
        {
          q: 'What should the corrected total on Invoice #4910 be if ClearView ships the 2 remaining lamps and removes the delivery fee?',
          options: ['$2,970', '$3,060', '$3,120', '$3,210'],
          answer: 1,
          explain: 'Họ vẫn giữ đủ 6 đèn (yêu cầu giao nốt 2 đèn còn thiếu) và chỉ bỏ phí giao nhanh $150 → $3,210 - $150 = $3,060!'
        }
      ]
    },
    {
      id: 'r_p7_2',
      tier: 'phase3',
      title: 'Part 7 · Đoạn ba (Triple Passage — Thử thách 800+ 🏆)',
      docs: [
        {
          type: 'DOCUMENT 1 · CONFERENCE WEB NOTICE',
          meta: { Event: 'Asia-Pacific FinTech Summit', Dates: 'November 12–14', Venue: 'Marina Convention Center' },
          html: `
            <p><strong>Registration Tiers:</strong></p>
            <table class="doc-data-table">
              <thead><tr><th>Pass Type</th><th>Early Bird (by Oct 1)</th><th>Standard</th><th>Includes</th></tr></thead>
              <tbody>
                <tr><td>General Pass</td><td>$320</td><td>$400</td><td>Keynote talks &amp; Expo hall</td></tr>
                <tr><td>Executive Pass</td><td>$540</td><td>$650</td><td>All talks, Expo, VIP Lounge &amp; Gala Dinner</td></tr>
                <tr><td>Workshop Add-on</td><td>$120</td><td>$150</td><td>Hands-on AI Compliance Lab (Nov 13)</td></tr>
              </tbody>
            </table>
            <p style="font-size:0.84rem"><em>Group Policy:</em> Organizations registering 4 or more attendees in a single transaction receive a 10% discount on pass fees (excludes Workshop Add-ons).</p>
          `
        },
        {
          type: 'DOCUMENT 2 · INTERNAL E-MAIL',
          meta: { To: 't.hoang@pacificbank.vn', From: 'l.wu@pacificbank.vn', Date: 'September 28', Subject: 'FinTech Summit Registration' },
          html: `
            <p>Hi Tuan,</p>
            <p>Director Kang approved sending five analysts from our Risk Division to the Asia-Pacific FinTech Summit. Please register all five under the General Pass before the early-bird cutoff, and sign up Minh and Hannah for the AI Compliance Lab as well. Remember that our corporate travel policy requires receipts to be submitted within five days of purchase.</p>
            <p>Thanks, Lin</p>
          `
        },
        {
          type: 'DOCUMENT 3 · CONFIRMATION MESSAGE',
          meta: { From: 'registration@apfintechsummit.org', To: 't.hoang@pacificbank.vn', Date: 'September 30', Subject: 'Order #FT-9021 Update' },
          html: `
            <p>Dear Mr. Hoang,</p>
            <p>Thank you for registering five colleagues from Pacific Bank. Your 10% group discount has been applied to the five passes. However, please note that the November 13 AI Compliance Lab reached full capacity yesterday morning. We have placed Ms. Hannah Tran and Mr. Minh Le on the priority waitlist and have <strong>not</strong> charged your card for the workshop add-ons at this time. Should seats open up due to cancellations, we will notify you by October 20.</p>
          `
        }
      ],
      questions: [
        {
          q: 'How much was Pacific Bank charged on September 30?',
          options: ['$1,440', '$1,600', '$1,680', '$1,800'],
          answer: 0,
          explain: 'LIÊN KẾT 3 VĂN BẢN (800+): Đăng ký ngày 30/9 (trước hạn Early Bird Oct 1) → 5 vé General Pass x $320 = $1,600. Được giảm 10% nhóm (≥4 người) → $1,600 x 0.9 = $1,440. Workshop Add-on bị hết chỗ và CHƯA tính tiền ("have not charged your card").'
        },
        {
          q: 'What is indicated about the AI Compliance Lab?',
          options: [
            'It was canceled due to low enrollment.',
            'It filled up on September 29.',
            'It is included free with the Executive Pass.',
            'It will be moved to November 14.'
          ],
          answer: 1,
          explain: 'Văn bản 3 gửi ngày September 30 nói: "reached full capacity yesterday morning" → hôm qua là ngày September 29!'
        },
        {
          q: 'According to Document 2, by what date must Mr. Hoang submit the registration receipt?',
          options: ['October 1', 'October 5', 'October 20', 'November 12'],
          answer: 1,
          explain: 'Văn bản 2: nộp biên lai trong vòng 5 ngày kể từ ngày mua. Văn bản 3: giao dịch hoàn tất ngày September 30 → 30/9 + 5 ngày = October 5!'
        },
        {
          q: 'In Document 3, the word "priority" is closest in meaning to:',
          options: ['preferential', 'mandatory', 'temporary', 'complimentary'],
          answer: 0,
          explain: '"priority waitlist" (danh sách chờ ưu tiên) → đồng nghĩa gần nhất là "preferential" (được ưu tiên).'
        }
      ]
    }
  ]
};
