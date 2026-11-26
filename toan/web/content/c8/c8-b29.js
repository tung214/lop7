(function () {
  registerLesson({
    id: "c8-b29",
    chapter: 8,
    kind: "lesson",
    title: "Bài 29. Làm quen với biến cố",
    sgkPages: [47, 50],
    sbtPages: [37, 39],
    objectives: [
      "Hiểu biến cố là các sự kiện, hiện tượng trong tự nhiên, cuộc sống",
      "Phân biệt biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên",
      "Chỉ ra kết quả làm một biến cố xảy ra hoặc không xảy ra",
      "Nhận biết loại biến cố trong các trò chơi: gieo xúc xắc, rút thẻ, lấy bóng, vòng quay"
    ],

    theory: [
      {
        heading: "1. Biến cố",
        html: "Các sự kiện, hiện tượng trong tự nhiên, cuộc sống được gọi chung là <b>biến cố</b>. Ta thường kí hiệu biến cố bằng chữ in hoa $A, B, C, \\ldots$ và ghi nội dung trong dấu ngoặc kép." +
          "<ul><li>Ví dụ: $A$: \"Ngày mai trời mưa\"; $B$: \"Khi gieo một con xúc xắc thì số chấm xuất hiện bé hơn 7\".</li>" +
          "<li>Có những biến cố ta <b>biết trước</b> được chắc chắn có xảy ra hay không, và có những biến cố ta <b>không thể biết trước</b> được.</li></ul>"
      },
      {
        heading: "2. Ba loại biến cố",
        html: "<ul><li><b>Biến cố chắc chắn</b> là biến cố biết trước được <b>luôn xảy ra</b>. Ví dụ: \"Trong điều kiện thường, nước đun đến 100 °C sẽ sôi\".</li>" +
          "<li><b>Biến cố không thể</b> là biến cố biết trước được <b>không bao giờ xảy ra</b>. Ví dụ: \"Tháng Hai năm sau có 31 ngày\".</li>" +
          "<li><b>Biến cố ngẫu nhiên</b> là biến cố <b>không thể biết trước</b> được có xảy ra hay không. Ví dụ: \"Khi gieo hai con xúc xắc thì tổng số chấm xuất hiện là 8\": biến cố xảy ra nếu được $(2; 6)$, không xảy ra nếu được $(5; 5)$.</li></ul>"
      },
      {
        heading: "3. Biến cố trong các trò chơi",
        html: "Khi thực hiện một trò chơi (gieo xúc xắc, tung đồng xu, rút thẻ, lấy bóng, quay vòng quay…), trước hết ta liệt kê <b>tất cả các kết quả có thể</b>, rồi xét biến cố với từng kết quả." +
          "<ul><li>Mọi kết quả đều làm biến cố xảy ra → biến cố <b>chắc chắn</b>.</li>" +
          "<li>Không kết quả nào làm biến cố xảy ra → biến cố <b>không thể</b>.</li>" +
          "<li>Có kết quả làm biến cố xảy ra và có kết quả làm biến cố không xảy ra → biến cố <b>ngẫu nhiên</b>.</li></ul>" +
          "Ví dụ: hộp có bốn tấm thẻ ghi số $1; 2; 3; 6$, rút ngẫu nhiên một thẻ. \"Rút được thẻ ghi số nhỏ hơn 7\" là biến cố chắc chắn; \"Rút được thẻ ghi số lớn hơn 10\" là biến cố không thể; \"Rút được thẻ ghi số nguyên tố\" là biến cố ngẫu nhiên (rút được thẻ số $2$ thì xảy ra, thẻ số $6$ thì không)."
      }
    ],

    skills: [
      "<b>Liệt kê các kết quả có thể:</b> xúc xắc có 6 kết quả (1 đến 6 chấm); đồng xu có 2 kết quả (sấp, ngửa); hộp thẻ / túi bóng: mỗi thẻ, mỗi quả là một kết quả.",
      "<b>Kiểm tra chắc chắn:</b> thử với <b>mọi</b> kết quả, nếu đều làm biến cố xảy ra thì là biến cố chắc chắn.",
      "<b>Kiểm tra không thể:</b> không có kết quả nào làm biến cố xảy ra (ví dụ số chấm xúc xắc lớn hơn 6, rút được màu không có trong túi).",
      "<b>Giải thích biến cố ngẫu nhiên:</b> chỉ ra <b>một</b> kết quả làm biến cố xảy ra và <b>một</b> kết quả làm biến cố không xảy ra.",
      "<b>Với hai, ba con xúc xắc:</b> dùng giá trị nhỏ nhất và lớn nhất. Hai con: tổng từ $2$ đến $12$; ba con: tổng từ $3$ đến $18$, tích từ $1$ đến $216$.",
      "<b>Lỗi hay gặp:</b> quên số $1$ không phải số nguyên tố; nhầm \"lớn hơn\" với \"lớn hơn hoặc bằng\" (tổng hai xúc xắc \"lớn hơn 2\" là ngẫu nhiên vì có thể bằng $2$); với biến cố trong đời sống cần dựa vào hiểu biết thực tế (tháng Tư có 30 ngày, một năm có 12 tháng…)."
    ],

    examples: [
      {
        q: "Trong các biến cố sau, biến cố nào là biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên?<br>$A$: \"Nhiệt độ cao nhất trong tháng Mười hai năm sau ở Hà Nội là trên 40 °C\".<br>$B$: \"Mùa hè năm sau có triều cường lớn ở Thành phố Hồ Chí Minh\".<br>$C$: \"Khi gieo ba con xúc xắc thì tổng số chấm xuất hiện lớn hơn 2\".",
        solution: "• $A$ là biến cố không thể vì nhiệt độ tháng Mười hai ở Hà Nội không bao giờ trên 40 °C.<br>" +
          "• $B$ là biến cố ngẫu nhiên vì mùa hè năm sau có thể có triều cường lớn và cũng có thể không.<br>" +
          "• $C$ là biến cố chắc chắn vì tổng số chấm trên ba con xúc xắc nhỏ nhất là $1 + 1 + 1 = 3 > 2$."
      },
      {
        q: "Chọn ngẫu nhiên một số trong tập hợp $S = \\{2; 6; 8; 10; 12; 14; 18; 20\\}$. Xét các biến cố:<br>$A$: \"Số được chọn là số chẵn\"; $B$: \"Số được chọn chia hết cho 5\"; $C$: \"Số được chọn là số lẻ\".<br>Biến cố nào là biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên?",
        solution: "• $A$ là biến cố chắc chắn vì tập $S$ gồm toàn số chẵn.<br>" +
          "• $B$ là biến cố ngẫu nhiên: $B$ xảy ra nếu số được chọn là $10$ và không xảy ra nếu số được chọn là $6$.<br>" +
          "• $C$ là biến cố không thể vì tập $S$ không có số lẻ."
      },
      {
        q: "Một tấm bìa hình tròn chia làm sáu phần bằng nhau ghi các số La Mã I, II, III, IV, V, VI, gắn vào trục quay có mũi tên ở tâm. Quay tấm bìa. Xét các biến cố:<br>$A$: \"Mũi tên dừng ở hình quạt ghi số VII\"; $B$: \"Mũi tên dừng ở hình quạt ghi một trong các số I, II, III, IV, V, VI\"; $C$: \"Mũi tên dừng ở hình quạt ghi số I\".",
        solution: "• $A$ là biến cố không thể vì không có hình quạt nào ghi số VII.<br>" +
          "• $B$ là biến cố chắc chắn vì mũi tên luôn dừng ở một trong sáu hình quạt ghi các số đó.<br>" +
          "• $C$ là biến cố ngẫu nhiên: dừng ở hình quạt I thì $C$ xảy ra, dừng ở hình quạt II thì $C$ không xảy ra."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.48 – Khái niệm",
            q: "Biến cố chắc chắn là biến cố",
            options: ["không thể biết trước được có xảy ra hay không", "biết trước được không bao giờ xảy ra", "biết trước được luôn xảy ra", "chỉ xảy ra đúng một lần"],
            answer: 2,
            explain: "Theo định nghĩa, biến cố chắc chắn là biến cố biết trước được luôn xảy ra."
          },
          {
            id: "d1q2", level: "de", source: "mới",
            q: "Gieo một con xúc xắc. Biến cố \"Số chấm xuất hiện lớn hơn 6\" là",
            options: ["biến cố chắc chắn", "biến cố không thể", "biến cố ngẫu nhiên", "không xác định được"],
            answer: 1,
            explain: "Số chấm xuất hiện chỉ có thể là $1; 2; 3; 4; 5; 6$, không có số nào lớn hơn $6$. Biến cố không bao giờ xảy ra nên là biến cố không thể."
          },
          {
            id: "d1q3", level: "de", source: "SGK tr.48 – Ví dụ 1",
            q: "Biến cố nào sau đây là biến cố không thể?",
            options: ["\"Ngày mai ở Hà Nội trời mưa\"", "\"Tháng Tư năm sau có 31 ngày\"", "\"Tung một đồng xu được mặt sấp\"", "\"Trong điều kiện thường, nước đun đến 100 °C sẽ sôi\""],
            answer: 1,
            explain: "Tháng Tư luôn có 30 ngày nên \"Tháng Tư năm sau có 31 ngày\" không bao giờ xảy ra. Biến cố thứ nhất và thứ ba là ngẫu nhiên, biến cố cuối là chắc chắn."
          },
          {
            id: "d1q4", level: "de", source: "SGK Bài 29 – BT 8.1",
            q: "Một túi đựng 4 viên bi xanh và 4 viên bi vàng có cùng kích thước. Lấy ngẫu nhiên một viên bi. Biến cố \"Lấy được viên bi màu xanh hoặc màu vàng\" là",
            options: ["biến cố ngẫu nhiên", "biến cố không thể", "không xác định được", "biến cố chắc chắn"],
            answer: 3,
            explain: "Trong túi chỉ có bi xanh và bi vàng nên viên lấy ra luôn có màu xanh hoặc vàng. Đây là biến cố chắc chắn."
          },
          {
            id: "d1q5", level: "vua", source: "SGK tr.49 – Ví dụ 2",
            q: "Một hộp có bốn tấm thẻ ghi các số $2; 4; 5; 8$. Rút ngẫu nhiên một tấm thẻ. Biến cố \"Rút được thẻ ghi số chẵn\" là",
            options: ["biến cố chắc chắn", "biến cố ngẫu nhiên", "biến cố không thể", "không xác định được"],
            answer: 1,
            explain: "Rút được thẻ số $2$ (hoặc $4$, $8$) thì biến cố xảy ra; rút được thẻ số $5$ thì không xảy ra. Vậy đây là biến cố ngẫu nhiên."
          },
          {
            id: "d1q6", level: "vua", source: "SBT Bài 29 – BT 8.1",
            q: "Chọn ngẫu nhiên một số trong tập hợp $\\{3; 5; 7; 11; 13\\}$. Biến cố nào sau đây là biến cố chắc chắn?",
            options: ["\"Số được chọn là số nguyên tố\"", "\"Số được chọn là số lẻ lớn hơn 3\"", "\"Số được chọn chia hết cho 3\"", "\"Số được chọn là số chẵn\""],
            answer: 0,
            explain: "Cả năm số $3; 5; 7; 11; 13$ đều là số nguyên tố nên biến cố này luôn xảy ra. \"Số lẻ lớn hơn 3\" và \"chia hết cho 3\" là ngẫu nhiên (vướng số $3$), \"số chẵn\" là không thể."
          },
          {
            id: "d1q7", level: "vua", source: "SGK tr.49 – Ví dụ 2",
            q: "Một hộp có bốn tấm thẻ ghi các số $1; 4; 7; 9$. Rút ngẫu nhiên một tấm thẻ. Biến cố $A$: \"Rút được thẻ ghi số nguyên tố\" xảy ra khi rút được thẻ nào?",
            options: ["Thẻ ghi số $1$", "Thẻ ghi số $4$", "Thẻ ghi số $9$", "Thẻ ghi số $7$"],
            answer: 3,
            explain: "Trong các số $1; 4; 7; 9$ chỉ có $7$ là số nguyên tố ($1$ không phải số nguyên tố, $4$ và $9$ là hợp số). Vậy $A$ xảy ra khi rút được thẻ số $7$."
          },
          {
            id: "d1q8", level: "vua", source: "SGK tr.49 – Luyện tập 1",
            q: "Vuông và Tròn mỗi người gieo một con xúc xắc. Biến cố \"Tổng số chấm xuất hiện trên hai con xúc xắc bằng 13\" là",
            options: ["biến cố chắc chắn", "biến cố ngẫu nhiên", "biến cố không thể", "không xác định được"],
            answer: 2,
            explain: "Tổng số chấm trên hai con xúc xắc lớn nhất là $6 + 6 = 12 < 13$. Biến cố không bao giờ xảy ra nên là biến cố không thể."
          },
          {
            id: "d1q9", level: "kho", source: "SGK Bài 29 – BT 8.2",
            q: "Gieo hai con xúc xắc. Biến cố nào sau đây là biến cố ngẫu nhiên?",
            options: ["\"Tổng số chấm lớn hơn 1\"", "\"Tổng số chấm bằng 1\"", "\"Tích số chấm bằng 36\"", "\"Tổng số chấm nhỏ hơn 13\""],
            answer: 2,
            explain: "Tích bằng $36$ khi được $(6; 6)$ và không bằng $36$ khi được, chẳng hạn, $(1; 2)$ → ngẫu nhiên. Tổng luôn từ $2$ đến $12$ nên \"lớn hơn 1\" và \"nhỏ hơn 13\" là chắc chắn, \"bằng 1\" là không thể."
          },
          {
            id: "d1q10", level: "kho", source: "SGK tr.49 – Luyện tập 2",
            q: "Một vòng quay may mắn chia thành 6 ô ghi số điểm $100; 200; 300; 500; 1000; 2000$. Quay vòng quay một lần. Biến cố nào sau đây là biến cố ngẫu nhiên?",
            options: ["\"Quay vào ô có số điểm lớn hơn 500\"", "\"Quay vào ô có số điểm nhỏ hơn 100\"", "\"Quay vào ô có số điểm chia hết cho 100\"", "\"Quay vào ô có số điểm khác 0\""],
            answer: 0,
            explain: "Quay vào ô $1000$ thì biến cố \"lớn hơn 500\" xảy ra, quay vào ô $200$ thì không → ngẫu nhiên. \"Nhỏ hơn 100\" là không thể; \"chia hết cho 100\" và \"khác 0\" là chắc chắn."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SBT Bài 29 – BT 8.1", maxPoints: 1.5,
            q: "Một túi đựng các quả cầu được đánh số $4; 8; 12; 16; 20; 24$. Lấy ngẫu nhiên một quả cầu trong túi. Trong các biến cố sau, biến cố nào là biến cố chắc chắn, biến cố không thể hay biến cố ngẫu nhiên? Giải thích.<br>$A$: \"Quả cầu được lấy có ghi số chia hết cho 4\".<br>$B$: \"Quả cầu được lấy có ghi số chia hết cho 3\".<br>$C$: \"Quả cầu được lấy có ghi số lẻ\".",
            modelAnswer: "• Biến cố $A$ là biến cố chắc chắn vì các số $4; 8; 12; 16; 20; 24$ đều chia hết cho $4$.<br>" +
              "• Biến cố $B$ là biến cố ngẫu nhiên vì ta không biết trước nó có xảy ra hay không. Chẳng hạn, $B$ xảy ra nếu lấy được quả cầu ghi số $12$ và không xảy ra nếu lấy được quả cầu ghi số $8$.<br>" +
              "• Biến cố $C$ là biến cố không thể vì các số ghi trên quả cầu đều là số chẵn.",
            rubric: [
              { pts: 0.5, text: "Kết luận $A$ là biến cố chắc chắn và giải thích đúng." },
              { pts: 0.5, text: "Kết luận $B$ là biến cố ngẫu nhiên, chỉ ra một kết quả làm $B$ xảy ra và một kết quả làm $B$ không xảy ra." },
              { pts: 0.5, text: "Kết luận $C$ là biến cố không thể và giải thích đúng." }
            ]
          },
          {
            id: "d1e2", level: "vua", source: "SBT Bài 29 – BT 8.2", maxPoints: 1.5,
            q: "Điền cụm từ thích hợp (ngẫu nhiên, chắc chắn, không thể) vào chỗ chấm và giải thích ngắn gọn.<br>a) Biến cố $A$: \"Sáng mai, Mặt Trời mọc ở phía đông\" là biến cố …<br>b) Biến cố $B$: \"Trận bóng đá tối nay giữa hai đội trong lớp kết thúc với tỉ số hoà\" là biến cố …<br>c) Biến cố $C$: \"Tuần sau có 8 ngày\" là biến cố …",
            modelAnswer: "a) $A$ là biến cố <b>chắc chắn</b> vì Mặt Trời luôn mọc ở phía đông.<br>" +
              "b) $B$ là biến cố <b>ngẫu nhiên</b> vì trận đấu có thể hoà và cũng có thể có đội thắng, ta không biết trước được.<br>" +
              "c) $C$ là biến cố <b>không thể</b> vì một tuần luôn có 7 ngày.",
            rubric: [
              { pts: 0.5, text: "a) Điền đúng \"chắc chắn\" kèm giải thích." },
              { pts: 0.5, text: "b) Điền đúng \"ngẫu nhiên\" kèm giải thích." },
              { pts: 0.5, text: "c) Điền đúng \"không thể\" kèm giải thích." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK tr.48 – Khái niệm",
            q: "Biến cố ngẫu nhiên là biến cố",
            options: ["biết trước được luôn xảy ra", "không thể biết trước được có xảy ra hay không", "biết trước được không bao giờ xảy ra", "xảy ra nhiều hơn một lần"],
            answer: 1,
            explain: "Theo định nghĩa, biến cố ngẫu nhiên là biến cố không thể biết trước được có xảy ra hay không."
          },
          {
            id: "d2q2", level: "de", source: "mới",
            q: "Tung một đồng xu. Biến cố \"Đồng xu xuất hiện mặt ngửa\" là",
            options: ["biến cố chắc chắn", "biến cố không thể", "biến cố ngẫu nhiên", "không xác định được"],
            answer: 2,
            explain: "Đồng xu có thể xuất hiện mặt ngửa hoặc mặt sấp, ta không biết trước được. Đây là biến cố ngẫu nhiên."
          },
          {
            id: "d2q3", level: "de", source: "mới",
            q: "Biến cố nào sau đây là biến cố chắc chắn?",
            options: ["\"Ngày mai ở Đà Nẵng trời có mưa\"", "\"Năm sau có 13 tháng\"", "\"Ngày mai, Mặt Trời mọc ở phía tây\"", "\"Năm sau có 12 tháng\""],
            answer: 3,
            explain: "Một năm luôn có 12 tháng nên \"Năm sau có 12 tháng\" là biến cố chắc chắn. \"Ngày mai trời có mưa\" là ngẫu nhiên, hai biến cố còn lại là không thể."
          },
          {
            id: "d2q4", level: "de", source: "SGK Bài 29 – BT 8.1",
            q: "Một hộp có 5 tấm thẻ cùng loại, tất cả đều màu đỏ. Rút ngẫu nhiên một tấm thẻ. Biến cố \"Rút được thẻ màu xanh\" là",
            options: ["biến cố không thể", "biến cố chắc chắn", "biến cố ngẫu nhiên", "không xác định được"],
            answer: 0,
            explain: "Trong hộp không có thẻ màu xanh nên biến cố không bao giờ xảy ra. Đây là biến cố không thể."
          },
          {
            id: "d2q5", level: "vua", source: "SBT tr.38 – Ví dụ 2",
            q: "Chọn ngẫu nhiên một số trong tập hợp $S = \\{6; 12; 18; 24; 30\\}$. Biến cố nào sau đây là biến cố ngẫu nhiên?",
            options: ["\"Số được chọn chia hết cho 6\"", "\"Số được chọn chia hết cho 4\"", "\"Số được chọn là số lẻ\"", "\"Số được chọn nhỏ hơn 31\""],
            answer: 1,
            explain: "Chọn được $12$ thì \"chia hết cho 4\" xảy ra, chọn được $6$ thì không → ngẫu nhiên. \"Chia hết cho 6\" và \"nhỏ hơn 31\" là chắc chắn, \"số lẻ\" là không thể."
          },
          {
            id: "d2q6", level: "vua", source: "mới",
            q: "Gieo một con xúc xắc. Biến cố $A$: \"Số chấm xuất hiện là số nguyên tố\" xảy ra khi xúc xắc xuất hiện mặt nào?",
            options: ["Mặt 1 chấm", "Mặt 4 chấm", "Mặt 5 chấm", "Mặt 6 chấm"],
            answer: 2,
            explain: "$5$ là số nguyên tố nên mặt 5 chấm làm $A$ xảy ra. Các số $1; 4; 6$ không phải số nguyên tố."
          },
          {
            id: "d2q7", level: "vua", source: "SBT Bài 29 – BT 8.3",
            q: "An, Bình và Cường mỗi người gieo một con xúc xắc. Biến cố \"Tổng số chấm xuất hiện trên ba con xúc xắc lớn hơn 18\" là",
            options: ["biến cố chắc chắn", "biến cố ngẫu nhiên", "không xác định được", "biến cố không thể"],
            answer: 3,
            explain: "Tổng số chấm trên ba con xúc xắc lớn nhất là $6 + 6 + 6 = 18$, không thể lớn hơn $18$. Đây là biến cố không thể."
          },
          {
            id: "d2q8", level: "vua", source: "SBT Bài 29 – BT 8.4",
            q: "Một tấm bìa hình tròn chia làm 8 phần bằng nhau ghi các số $1; 2; 3; \\ldots; 8$, gắn vào trục quay có mũi tên ở tâm. Quay tấm bìa. Biến cố \"Mũi tên dừng ở hình quạt ghi số nhỏ hơn 9\" là",
            options: ["biến cố chắc chắn", "biến cố ngẫu nhiên", "biến cố không thể", "không xác định được"],
            answer: 0,
            explain: "Tất cả các số $1$ đến $8$ đều nhỏ hơn $9$ nên mũi tên dừng ở hình quạt nào thì biến cố cũng xảy ra. Đây là biến cố chắc chắn."
          },
          {
            id: "d2q9", level: "kho", source: "SGK Bài 29 – BT 8.2",
            q: "Có hai chiếc hộp, mỗi hộp đựng 5 tấm thẻ ghi các số $1; 2; 3; 4; 5$. Rút ngẫu nhiên một tấm thẻ từ mỗi hộp. Biến cố nào sau đây là biến cố chắc chắn?",
            options: ["\"Tổng hai số ghi trên hai thẻ bằng 10\"", "\"Chênh lệch giữa hai số ghi trên hai thẻ bằng 5\"", "\"Tổng hai số ghi trên hai thẻ nhỏ hơn 11\"", "\"Tích hai số ghi trên hai thẻ là số chẵn\""],
            answer: 2,
            explain: "Tổng lớn nhất là $5 + 5 = 10 < 11$ nên \"tổng nhỏ hơn 11\" luôn xảy ra. \"Tổng bằng 10\" và \"tích chẵn\" là ngẫu nhiên; chênh lệch lớn nhất là $5 - 1 = 4$ nên \"chênh lệch bằng 5\" là không thể."
          },
          {
            id: "d2q10", level: "kho", source: "SGK tr.50 – Thử thách nhỏ",
            q: "Túi I chỉ đựng bi màu đen. Người chơi lấy ngẫu nhiên từ túi I và túi II mỗi túi một viên bi, thắng cuộc nếu trong hai viên lấy ra có viên màu đỏ. Túi II cần có những viên bi nào để biến cố \"Người chơi thắng\" là biến cố ngẫu nhiên?",
            options: ["Toàn bi màu đỏ", "Có cả bi màu đỏ và bi không phải màu đỏ", "Toàn bi màu đen", "Toàn bi màu trắng"],
            answer: 1,
            explain: "Viên lấy từ túi I luôn màu đen, nên người chơi thắng khi và chỉ khi viên lấy từ túi II màu đỏ. Túi II có cả bi đỏ và bi màu khác thì có lúc thắng, có lúc thua → ngẫu nhiên. Toàn bi đỏ → chắc chắn; không có bi đỏ → không thể."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SGK tr.49 – Luyện tập 2", maxPoints: 1.5,
            q: "Một vòng quay may mắn chia thành 8 ô bằng nhau ghi số điểm $50; 100; 200; 300; 400; 500; 1000; 2000$. Mai quay vòng quay một lần. Xét ba biến cố:<br>$A$: \"Mai quay vào ô có số điểm lớn hơn 40\".<br>$B$: \"Mai quay vào ô có số điểm là số tròn nghìn\".<br>$C$: \"Mai quay vào ô có số điểm lớn hơn 2000\".<br>Biến cố nào là biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên? Giải thích.",
            modelAnswer: "• Biến cố $A$ là biến cố chắc chắn vì tất cả các ô đều có số điểm lớn hơn hoặc bằng $50$, tức là lớn hơn $40$.<br>" +
              "• Biến cố $B$ là biến cố ngẫu nhiên vì ta không biết trước nó có xảy ra hay không. Chẳng hạn, quay vào ô $1000$ thì $B$ xảy ra, quay vào ô $300$ thì $B$ không xảy ra.<br>" +
              "• Biến cố $C$ là biến cố không thể vì số điểm lớn nhất trên vòng quay là $2000$.",
            rubric: [
              { pts: 0.5, text: "Kết luận $A$ là biến cố chắc chắn và giải thích đúng." },
              { pts: 0.5, text: "Kết luận $B$ là biến cố ngẫu nhiên, nêu được ví dụ kết quả làm $B$ xảy ra và không xảy ra." },
              { pts: 0.5, text: "Kết luận $C$ là biến cố không thể và giải thích đúng." }
            ]
          },
          {
            id: "d2e2", level: "vua", source: "SGK tr.49 – Ví dụ 2", maxPoints: 1.5,
            q: "Một hộp có sáu tấm thẻ ghi các số $2; 3; 5; 9; 10; 15$. Rút ngẫu nhiên một tấm thẻ.<br>a) Xét biến cố $A$: \"Rút được thẻ ghi số chia hết cho 3\". Rút được những thẻ nào thì $A$ xảy ra?<br>b) $A$ là biến cố loại gì? Vì sao?<br>c) Biến cố $B$: \"Rút được thẻ ghi số lớn hơn 1\" là biến cố loại gì? Vì sao?",
            modelAnswer: "a) Trong các số $2; 3; 5; 9; 10; 15$, các số chia hết cho $3$ là $3; 9; 15$. Vậy $A$ xảy ra khi rút được thẻ ghi số $3$, $9$ hoặc $15$.<br>" +
              "b) $A$ là biến cố ngẫu nhiên vì rút được thẻ số $9$ thì $A$ xảy ra, còn rút được thẻ số $2$ thì $A$ không xảy ra.<br>" +
              "c) $B$ là biến cố chắc chắn vì tất cả các số ghi trên thẻ đều lớn hơn $1$.",
            rubric: [
              { pts: 0.5, text: "a) Chỉ ra đủ và đúng các thẻ $3; 9; 15$." },
              { pts: 0.5, text: "b) Kết luận $A$ ngẫu nhiên, có ví dụ kết quả xảy ra và không xảy ra." },
              { pts: 0.5, text: "c) Kết luận $B$ chắc chắn và giải thích đúng." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.48 – HĐ1",
            q: "Biến cố nào sau đây là biến cố ngẫu nhiên?",
            options: ["\"Ngày mai, Mặt Trời mọc ở phía tây\"", "\"Tuần sau có 7 ngày\"", "\"Chủ nhật tuần sau ở Hà Nội trời nắng\"", "\"Khi gieo một con xúc xắc thì số chấm xuất hiện bé hơn 7\""],
            answer: 2,
            explain: "Ta không biết trước Chủ nhật tuần sau trời có nắng hay không → ngẫu nhiên. \"Mặt Trời mọc ở phía tây\" là không thể; hai biến cố còn lại là chắc chắn."
          },
          {
            id: "d3q2", level: "de", source: "mới",
            q: "Cô giáo chọn ngẫu nhiên một học sinh lớp 7A lên bảng. Biến cố \"Bạn được chọn là học sinh lớp 7A\" là",
            options: ["biến cố không thể", "biến cố ngẫu nhiên", "không xác định được", "biến cố chắc chắn"],
            answer: 3,
            explain: "Bạn được chọn luôn là học sinh lớp 7A nên biến cố luôn xảy ra. Đây là biến cố chắc chắn."
          },
          {
            id: "d3q3", level: "de", source: "mới",
            q: "Gieo một con xúc xắc. Biến cố \"Số chấm xuất hiện bằng 0\" là",
            options: ["biến cố không thể", "biến cố chắc chắn", "biến cố ngẫu nhiên", "không xác định được"],
            answer: 0,
            explain: "Số chấm xuất hiện nhỏ nhất là $1$ nên không thể bằng $0$. Đây là biến cố không thể."
          },
          {
            id: "d3q4", level: "de", source: "SBT Bài 29 – BT 8.2",
            q: "Biến cố \"Ông Bình năm nay 70 tuổi. Ông sẽ sống thọ đến 250 tuổi\" là",
            options: ["biến cố chắc chắn", "biến cố không thể", "biến cố ngẫu nhiên", "không xác định được"],
            answer: 1,
            explain: "Con người không thể sống đến 250 tuổi nên biến cố này không bao giờ xảy ra. Đây là biến cố không thể."
          },
          {
            id: "d3q5", level: "vua", source: "SBT Bài 29 – BT 8.1",
            q: "Một túi đựng các quả cầu ghi số $7; 14; 21; 28; 35; 42$. Lấy ngẫu nhiên một quả cầu. Biến cố nào sau đây là biến cố không thể?",
            options: ["\"Quả cầu ghi số chia hết cho 7\"", "\"Quả cầu ghi số chẵn\"", "\"Quả cầu ghi số có một chữ số\"", "\"Quả cầu ghi số lớn hơn 50\""],
            answer: 3,
            explain: "Số lớn nhất là $42 < 50$ nên \"lớn hơn 50\" không bao giờ xảy ra. \"Chia hết cho 7\" là chắc chắn; \"số chẵn\" và \"có một chữ số\" (số $7$) là ngẫu nhiên."
          },
          {
            id: "d3q6", level: "vua", source: "SBT Bài 29 – BT 8.4",
            q: "Một tấm bìa hình tròn chia làm sáu phần bằng nhau ghi các số La Mã I, II, III, IV, V, VI, gắn vào trục quay có mũi tên ở tâm. Biến cố \"Mũi tên dừng ở hình quạt ghi số nhỏ hơn IV\" xảy ra khi mũi tên dừng ở hình quạt nào?",
            options: ["Hình quạt V", "Hình quạt IV", "Hình quạt II", "Hình quạt VI"],
            answer: 2,
            explain: "Các số nhỏ hơn IV (tức nhỏ hơn 4) là I, II, III. Trong các phương án chỉ có hình quạt II làm biến cố xảy ra."
          },
          {
            id: "d3q7", level: "vua", source: "SGK Bài 29 – BT 8.3",
            q: "Chọn ngẫu nhiên một số trong tập hợp $\\{1; 4; 9; 16; 25; 36\\}$. Biến cố \"Số được chọn là số chính phương\" là",
            options: ["biến cố ngẫu nhiên", "biến cố không thể", "biến cố chắc chắn", "không xác định được"],
            answer: 2,
            explain: "$1 = 1^2$, $4 = 2^2$, $9 = 3^2$, $16 = 4^2$, $25 = 5^2$, $36 = 6^2$: tất cả đều là số chính phương. Đây là biến cố chắc chắn."
          },
          {
            id: "d3q8", level: "vua", source: "SGK tr.48 – Ví dụ 1",
            q: "Hai bạn mỗi người gieo một con xúc xắc. Kết quả nào sau đây (số chấm của bạn thứ nhất; số chấm của bạn thứ hai) làm biến cố \"Tổng số chấm xuất hiện trên hai con xúc xắc bằng 9\" xảy ra?",
            options: ["$(3; 5)$", "$(4; 4)$", "$(6; 2)$", "$(4; 5)$"],
            answer: 3,
            explain: "$4 + 5 = 9$. Các kết quả khác có tổng là $8$."
          },
          {
            id: "d3q9", level: "kho", source: "SBT tr.37 – Ví dụ 1",
            q: "Ba bạn mỗi người gieo một con xúc xắc. Biến cố nào sau đây là biến cố chắc chắn?",
            options: ["\"Tổng số chấm xuất hiện lớn hơn 3\"", "\"Tổng số chấm xuất hiện lớn hơn 2\"", "\"Tích số chấm xuất hiện bằng 216\"", "\"Tổng số chấm xuất hiện bằng 2\""],
            answer: 1,
            explain: "Tổng nhỏ nhất là $1 + 1 + 1 = 3 > 2$ nên \"lớn hơn 2\" luôn xảy ra. \"Lớn hơn 3\" là ngẫu nhiên (có thể bằng $3$); \"tích bằng 216\" là ngẫu nhiên (xảy ra khi cả ba đều 6 chấm); \"tổng bằng 2\" là không thể."
          },
          {
            id: "d3q10", level: "kho", source: "SGK Bài 29 – BT 8.3",
            q: "Một hộp có các tấm thẻ ghi các số $2; 3; 5; 7; 11$. Rút ngẫu nhiên một tấm thẻ. Biến cố nào sau đây là biến cố ngẫu nhiên?",
            options: ["\"Rút được thẻ ghi số lẻ\"", "\"Rút được thẻ ghi số nguyên tố\"", "\"Rút được thẻ ghi số chia hết cho 4\"", "\"Rút được thẻ ghi số nhỏ hơn 12\""],
            answer: 0,
            explain: "Rút được thẻ số $3$ thì \"số lẻ\" xảy ra, rút được thẻ số $2$ thì không → ngẫu nhiên. \"Số nguyên tố\" và \"nhỏ hơn 12\" là chắc chắn; \"chia hết cho 4\" là không thể."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK Bài 29 – BT 8.2", maxPoints: 1.5,
            q: "Có hai chiếc hộp, mỗi hộp đựng 6 tấm thẻ ghi các số $1; 2; 3; 4; 5; 6$. Rút ngẫu nhiên một tấm thẻ từ mỗi hộp. Thay dấu \"?\" bằng một trong các từ: chắc chắn, không thể, ngẫu nhiên, và giải thích.<br>a) \"Chênh lệch giữa hai số ghi trên hai tấm thẻ bé hơn 6\" là biến cố ?<br>b) \"Tổng hai số ghi trên hai tấm thẻ bằng 12\" là biến cố ?<br>c) \"Tổng hai số ghi trên hai tấm thẻ bằng 1\" là biến cố ?",
            modelAnswer: "a) <b>Chắc chắn</b>: chênh lệch lớn nhất là $6 - 1 = 5 < 6$.<br>" +
              "b) <b>Ngẫu nhiên</b>: rút được hai thẻ $(6; 6)$ thì tổng bằng $12$, rút được $(1; 6)$ thì tổng bằng $7$.<br>" +
              "c) <b>Không thể</b>: tổng nhỏ nhất là $1 + 1 = 2 > 1$.",
            rubric: [
              { pts: 0.5, text: "a) Đúng \"chắc chắn\", nêu chênh lệch lớn nhất là $5$." },
              { pts: 0.5, text: "b) Đúng \"ngẫu nhiên\", có ví dụ kết quả xảy ra và không xảy ra." },
              { pts: 0.5, text: "c) Đúng \"không thể\", nêu tổng nhỏ nhất là $2$." }
            ]
          },
          {
            id: "d3e2", level: "vua", source: "SBT tr.37 – Ví dụ 1", maxPoints: 1.5,
            q: "Trong các biến cố sau, biến cố nào là biến cố chắc chắn, biến cố không thể hay biến cố ngẫu nhiên? Giải thích.<br>$A$: \"Nhiệt độ cao nhất ở Thành phố Hồ Chí Minh vào tháng Tư năm sau là dưới 0 °C\".<br>$B$: \"Có bão đổ bộ vào miền Trung nước ta trong tháng Mười năm sau\".<br>$C$: \"Khi gieo hai con xúc xắc thì tổng số chấm xuất hiện nhỏ hơn 13\".",
            modelAnswer: "• Biến cố $A$ là biến cố không thể vì tháng Tư ở Thành phố Hồ Chí Minh rất nóng, nhiệt độ cao nhất không bao giờ dưới 0 °C.<br>" +
              "• Biến cố $B$ là biến cố ngẫu nhiên vì tháng Mười năm sau có thể có bão đổ bộ vào miền Trung, cũng có thể không, ta không biết trước được.<br>" +
              "• Biến cố $C$ là biến cố chắc chắn vì tổng số chấm trên hai con xúc xắc lớn nhất là $6 + 6 = 12 < 13$.",
            rubric: [
              { pts: 0.5, text: "Kết luận $A$ là biến cố không thể và giải thích hợp lí." },
              { pts: 0.5, text: "Kết luận $B$ là biến cố ngẫu nhiên và giải thích hợp lí." },
              { pts: 0.5, text: "Kết luận $C$ là biến cố chắc chắn, nêu tổng lớn nhất là $12$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "mới",
            q: "Một túi có 3 viên bi đỏ và 2 viên bi xanh cùng kích thước. Lấy ngẫu nhiên cùng lúc 3 viên bi. Biến cố \"Trong 3 viên lấy ra có ít nhất một viên bi đỏ\" là",
            options: ["biến cố ngẫu nhiên", "biến cố chắc chắn", "biến cố không thể", "không xác định được"],
            answer: 1,
            explain: "Túi chỉ có 2 viên bi xanh, nên trong 3 viên lấy ra không thể toàn bi xanh, luôn có ít nhất một viên đỏ. Đây là biến cố chắc chắn."
          },
          {
            id: "d4q2", level: "vua", source: "mới",
            q: "Một túi có 3 viên bi đỏ và 2 viên bi xanh cùng kích thước. Lấy ngẫu nhiên cùng lúc 3 viên bi. Biến cố \"Lấy được 3 viên bi xanh\" là",
            options: ["biến cố chắc chắn", "biến cố ngẫu nhiên", "không xác định được", "biến cố không thể"],
            answer: 3,
            explain: "Túi chỉ có 2 viên bi xanh nên không thể lấy được 3 viên bi xanh. Đây là biến cố không thể."
          },
          {
            id: "d4q3", level: "vua", source: "SGK tr.48 – Ví dụ 1",
            q: "Gieo hai con xúc xắc. Kết quả nào sau đây làm biến cố \"Tích số chấm xuất hiện trên hai con xúc xắc là số lẻ\" xảy ra?",
            options: ["$(3; 4)$", "$(2; 5)$", "$(3; 5)$", "$(6; 1)$"],
            answer: 2,
            explain: "Tích hai số là số lẻ khi cả hai số đều lẻ. Chỉ có $(3; 5)$ gồm hai số lẻ: $3 \\cdot 5 = 15$."
          },
          {
            id: "d4q4", level: "kho", source: "SGK Bài 29 – BT 8.2",
            q: "Có hai chiếc hộp, mỗi hộp đựng 6 tấm thẻ ghi các số $1; 2; 3; 4; 5; 6$. Rút ngẫu nhiên một tấm thẻ từ mỗi hộp. Có bao nhiêu kết quả (số thẻ hộp thứ nhất; số thẻ hộp thứ hai) làm biến cố \"Chênh lệch giữa hai số ghi trên hai thẻ bằng 5\" xảy ra?",
            options: ["$2$", "$1$", "$5$", "$0$"],
            answer: 0,
            explain: "Chênh lệch bằng $5$ chỉ khi hai số là $1$ và $6$. Có hai kết quả: $(1; 6)$ và $(6; 1)$."
          },
          {
            id: "d4q5", level: "kho", source: "mới",
            q: "Chọn ngẫu nhiên một số tự nhiên có hai chữ số. Biến cố nào sau đây là biến cố không thể?",
            options: ["\"Số được chọn chia hết cho 11\"", "\"Tổng các chữ số của số được chọn bằng 19\"", "\"Tổng các chữ số của số được chọn bằng 18\"", "\"Tích các chữ số của số được chọn bằng 0\""],
            answer: 1,
            explain: "Mỗi chữ số không vượt quá $9$ nên tổng hai chữ số lớn nhất là $9 + 9 = 18$; tổng bằng $19$ không bao giờ xảy ra. Các biến cố còn lại là ngẫu nhiên (ví dụ $22$; $99$; $10$)."
          },
          {
            id: "d4q6", level: "kho", source: "SGK tr.50 – Thử thách nhỏ",
            q: "Túi I chỉ đựng bi màu đỏ. Người chơi lấy ngẫu nhiên từ túi I và túi II mỗi túi một viên bi, thắng cuộc nếu <b>cả hai</b> viên lấy ra đều màu đỏ. Túi II cần có những viên bi nào để biến cố \"Người chơi thắng\" là biến cố không thể?",
            options: ["Toàn bi màu đỏ", "Có ít nhất một viên bi đỏ", "Không có viên bi đỏ nào", "Có cả bi đỏ và bi đen"],
            answer: 2,
            explain: "Viên từ túi I luôn màu đỏ, nên người chơi thắng khi và chỉ khi viên từ túi II màu đỏ. Muốn không bao giờ thắng thì túi II không được có viên bi đỏ nào."
          },
          {
            id: "d4q7", level: "kho", source: "mới",
            q: "Một hộp có 10 tấm thẻ ghi các số $1; 2; 3; \\ldots; 10$. Rút ngẫu nhiên cùng lúc 2 tấm thẻ. Biến cố nào sau đây là biến cố chắc chắn?",
            options: ["\"Tổng hai số ghi trên hai thẻ lớn hơn 2\"", "\"Tổng hai số ghi trên hai thẻ là số chẵn\"", "\"Tổng hai số ghi trên hai thẻ bằng 20\"", "\"Tích hai số ghi trên hai thẻ là số chẵn\""],
            answer: 0,
            explain: "Hai thẻ ghi hai số khác nhau nên tổng nhỏ nhất là $1 + 2 = 3 > 2$ → chắc chắn. Tổng lớn nhất là $9 + 10 = 19$ nên \"bằng 20\" là không thể; \"tổng chẵn\" và \"tích chẵn\" là ngẫu nhiên (rút $1$ và $3$: tổng $4$ chẵn, tích $3$ lẻ; rút $1$ và $2$: tổng $3$ lẻ, tích $2$ chẵn)."
          },
          {
            id: "d4q8", level: "kho", source: "mới",
            q: "Một túi có 4 viên bi đỏ, 3 viên bi vàng và 2 viên bi xanh cùng kích thước. Không nhìn vào túi, cần lấy ra ít nhất bao nhiêu viên bi để biến cố \"Trong các viên lấy ra có ít nhất một viên bi đỏ\" là biến cố chắc chắn?",
            options: ["$5$", "$4$", "$7$", "$6$"],
            answer: 3,
            explain: "Nếu lấy 5 viên, có thể lấy đúng 3 vàng và 2 xanh, không có viên đỏ. Lấy 6 viên thì vì chỉ có $3 + 2 = 5$ viên không đỏ nên chắc chắn có ít nhất một viên đỏ."
          },
          {
            id: "d4q9", level: "kho", source: "mới",
            q: "Một túi có 4 viên bi đỏ, 3 viên bi vàng và 2 viên bi xanh cùng kích thước. Không nhìn vào túi, cần lấy ra ít nhất bao nhiêu viên bi để biến cố \"Có ít nhất hai viên bi cùng màu\" là biến cố chắc chắn?",
            options: ["$3$", "$4$", "$5$", "$9$"],
            answer: 1,
            explain: "Lấy 3 viên có thể được 3 màu khác nhau (đỏ, vàng, xanh). Lấy 4 viên thì vì chỉ có 3 màu nên chắc chắn có hai viên cùng màu."
          },
          {
            id: "d4q10", level: "kho", source: "SBT Bài 29 – BT 8.3",
            q: "An, Bình và Cường mỗi người gieo một con xúc xắc. Biến cố \"Tích số chấm xuất hiện trên ba con xúc xắc là số lẻ và tổng số chấm là số chẵn\" là",
            options: ["biến cố chắc chắn", "biến cố ngẫu nhiên", "biến cố không thể", "không xác định được"],
            answer: 2,
            explain: "Tích ba số là số lẻ thì cả ba số đều lẻ; tổng của ba số lẻ luôn là số lẻ. Vậy không thể vừa có tích lẻ vừa có tổng chẵn: đây là biến cố không thể."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SGK tr.50 – Thử thách nhỏ", maxPoints: 1.5,
            q: "Cho hai chiếc túi kín I, II đựng một số viên bi cùng kích thước, trong đó tất cả các viên bi ở túi I có màu đen. Người chơi lấy ngẫu nhiên từ mỗi túi một viên bi và thắng cuộc nếu trong hai viên bi lấy ra có viên bi màu đỏ. Trong túi II cần có những viên bi màu gì để biến cố \"Người chơi thắng\" là:<br>a) Biến cố chắc chắn;<br>b) Biến cố không thể;<br>c) Biến cố ngẫu nhiên?",
            modelAnswer: "Viên bi lấy từ túi I luôn màu đen, nên người chơi thắng khi và chỉ khi viên bi lấy từ túi II màu đỏ.<br>" +
              "a) Để \"Người chơi thắng\" là biến cố chắc chắn thì túi II phải chứa <b>toàn bi màu đỏ</b>.<br>" +
              "b) Để là biến cố không thể thì túi II <b>không có viên bi màu đỏ nào</b>.<br>" +
              "c) Để là biến cố ngẫu nhiên thì túi II phải có <b>cả bi màu đỏ và bi không phải màu đỏ</b>.",
            rubric: [
              { pts: 0.5, text: "Nhận xét thắng khi và chỉ khi viên từ túi II màu đỏ; a) túi II toàn bi đỏ." },
              { pts: 0.5, text: "b) Túi II không có bi đỏ." },
              { pts: 0.5, text: "c) Túi II có cả bi đỏ và bi màu khác." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SGK Bài 29 – BT 8.2 (nâng cao)", maxPoints: 1.5,
            q: "Có hai chiếc hộp, mỗi hộp đựng 4 tấm thẻ ghi các số $1; 2; 3; 4$. Rút ngẫu nhiên một tấm thẻ từ mỗi hộp. Xét biến cố $A$: \"Tổng hai số ghi trên hai tấm thẻ bằng 5\".<br>a) Liệt kê các kết quả (số thẻ hộp thứ nhất; số thẻ hộp thứ hai) làm biến cố $A$ xảy ra.<br>b) $A$ là biến cố loại gì? Vì sao?<br>c) Tìm số tự nhiên $m$ nhỏ nhất để biến cố \"Tổng hai số ghi trên hai tấm thẻ nhỏ hơn $m$\" là biến cố chắc chắn.",
            modelAnswer: "a) Các kết quả làm $A$ xảy ra: $(1; 4)$, $(2; 3)$, $(3; 2)$, $(4; 1)$.<br>" +
              "b) $A$ là biến cố ngẫu nhiên vì rút được $(2; 3)$ thì $A$ xảy ra, còn rút được $(1; 1)$ thì tổng bằng $2$, $A$ không xảy ra.<br>" +
              "c) Tổng hai số lớn nhất là $4 + 4 = 8$. Biến cố \"Tổng nhỏ hơn $m$\" chắc chắn khi $8 < m$, tức $m \\ge 9$. Với $m = 8$ thì kết quả $(4; 4)$ làm biến cố không xảy ra. Vậy $m = 9$.",
            rubric: [
              { pts: 0.5, text: "a) Liệt kê đủ 4 kết quả." },
              { pts: 0.5, text: "b) Kết luận ngẫu nhiên, có ví dụ kết quả xảy ra và không xảy ra." },
              { pts: 0.5, text: "c) Lập luận tổng lớn nhất là $8$ và tìm được $m = 9$." }
            ]
          }
        ]
      }
    ]
  });
})();
