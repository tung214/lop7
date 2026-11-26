registerLesson({
  id: "c8-lt1",
  chapter: 8,
  kind: "review",
  title: "Luyện tập chung (Bài 29–30)",
  sgkPages: [56, 57],
  sbtPages: [37, 43],
  objectives: [
    "Nhận biết biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên",
    "Biết xác suất của một biến cố là một số từ $0$ đến $1$; biến cố chắc chắn có xác suất $1$, biến cố không thể có xác suất $0$",
    "Nhận biết các biến cố đồng khả năng",
    "Tính xác suất của biến cố trong các trò chơi đơn giản (gieo xúc xắc, tung đồng xu, rút thẻ, lấy bóng, quay tấm bìa) bằng cách chỉ ra nhóm $k$ biến cố đồng khả năng"
  ],

  theory: [
    { heading: "1. Biến cố (Bài 29)",
      html: "Các hiện tượng, sự kiện xảy ra trong tự nhiên, cuộc sống được gọi chung là các <b>biến cố</b>. Có ba loại:" +
            "<ul><li><b>Biến cố chắc chắn:</b> biết trước được luôn xảy ra. Ví dụ: gieo một con xúc xắc, “Số chấm xuất hiện nhỏ hơn $7$”.</li>" +
            "<li><b>Biến cố không thể:</b> biết trước không bao giờ xảy ra. Ví dụ: “Số chấm xuất hiện bằng $0$”.</li>" +
            "<li><b>Biến cố ngẫu nhiên:</b> không biết trước có xảy ra hay không. Ví dụ: “Số chấm xuất hiện là số chẵn”.</li></ul>" },
    { heading: "2. Xác suất của biến cố (Bài 30)",
      html: "Khả năng xảy ra của một biến cố được đo bằng một số từ $0$ đến $1$, gọi là <b>xác suất</b> của biến cố đó (viết dạng phân số, số thập phân hoặc phần trăm).<br>" +
            "<ul><li>Biến cố chắc chắn có xác suất bằng $1$.</li>" +
            "<li>Biến cố không thể có xác suất bằng $0$.</li>" +
            "<li>Biến cố ngẫu nhiên có xác suất lớn hơn $0$ và bé hơn $1$.</li></ul>" },
    { heading: "3. Biến cố đồng khả năng",
      html: "Các biến cố gọi là <b>đồng khả năng</b> nếu khả năng xảy ra của mỗi biến cố là như nhau.<br>" +
            "Nếu có $k$ biến cố đồng khả năng và <b>luôn xảy ra duy nhất một</b> biến cố trong $k$ biến cố này thì xác suất của mỗi biến cố đều bằng $\\frac{1}{k}$.<br>" +
            "Ví dụ: gieo một con xúc xắc cân đối, sáu biến cố “Xuất hiện mặt $1$ chấm”, …, “Xuất hiện mặt $6$ chấm” đồng khả năng nên mỗi biến cố có xác suất $\\frac{1}{6}$." }
  ],

  skills: [
    "Muốn tính xác suất của biến cố $A$, trước hết xác định $A$ thuộc loại nào: chắc chắn (xác suất $1$), không thể (xác suất $0$) hay ngẫu nhiên.",
    "Nếu $A$ là biến cố ngẫu nhiên: chỉ ra $A$ nằm trong một nhóm $k$ biến cố <b>đồng khả năng</b> và <b>luôn xảy ra duy nhất một</b> biến cố trong nhóm; khi đó xác suất của $A$ là $\\frac{1}{k}$.",
    "Ghép nhóm cho bằng nhau: ví dụ $8$ tấm thẻ có $4$ thẻ ghi số nguyên tố và $4$ thẻ ghi hợp số thì hai biến cố “Rút được thẻ số nguyên tố” và “Rút được thẻ hợp số” đồng khả năng, mỗi biến cố có xác suất $\\frac{1}{2}$.",
    "Vòng quay chia thành các hình quạt <b>bằng nhau</b>: các biến cố “Mũi tên dừng ở hình quạt …” đồng khả năng. Nếu gộp các hình quạt thành những nhóm có số hình quạt bằng nhau thì các nhóm cũng đồng khả năng.",
    "Với hai, ba con xúc xắc: chỉ cần xét tổng/tích nhỏ nhất, lớn nhất có thể (ví dụ ba con xúc xắc có tổng từ $3$ đến $18$, tích từ $1$ đến $216$) để biết biến cố là chắc chắn hay không thể.",
    "Lỗi hay gặp: nghĩ biến cố “khó xảy ra” là biến cố không thể; cho xác suất lớn hơn $1$ hoặc âm; dùng $\\frac{1}{k}$ khi các biến cố <b>không</b> đồng khả năng (ví dụ lớp có $10$ nam, $30$ nữ thì “gọi được nam” và “gọi được nữ” không đồng khả năng)."
  ],

  examples: [
    { q: "Một túi đựng các tấm thẻ ghi số $4;\\ 8;\\ 12;\\ 16;\\ 20;\\ 24$. Rút ngẫu nhiên một tấm thẻ. Mỗi biến cố sau là biến cố chắc chắn, không thể hay ngẫu nhiên?<br>A: “Rút được thẻ ghi số chia hết cho $4$”; B: “Rút được thẻ ghi số lẻ”; C: “Rút được thẻ ghi số lớn hơn $15$”.",
      solution: "Biến cố A là biến cố chắc chắn vì cả sáu số đều chia hết cho $4$.<br>" +
                "Biến cố B là biến cố không thể vì túi không có thẻ ghi số lẻ.<br>" +
                "Biến cố C là biến cố ngẫu nhiên: C xảy ra nếu rút được thẻ $20$ và không xảy ra nếu rút được thẻ $8$." },
    { q: "Một tấm bìa hình tròn chia thành $9$ hình quạt bằng nhau ghi các số $1;\\ 2;\\ \\ldots;\\ 9$, gắn vào trục quay có mũi tên ở tâm. Quay tấm bìa. Tính xác suất để mũi tên dừng ở hình quạt ghi số $4$; ghi số $10$; ghi số nhỏ hơn $10$.",
      solution: "Vì $9$ hình quạt có diện tích bằng nhau nên $9$ biến cố “Mũi tên dừng ở hình quạt ghi số $1$”, …, “Mũi tên dừng ở hình quạt ghi số $9$” đồng khả năng. Mặt khác luôn xảy ra duy nhất một biến cố trong chín biến cố này. Vậy xác suất mũi tên dừng ở hình quạt ghi số $4$ là $\\frac{1}{9}$.<br>" +
                "“Mũi tên dừng ở hình quạt ghi số $10$” là biến cố không thể, xác suất bằng $0$.<br>" +
                "“Mũi tên dừng ở hình quạt ghi số nhỏ hơn $10$” là biến cố chắc chắn, xác suất bằng $1$." },
    { q: "Một hộp có $6$ tấm thẻ ghi các số $3;\\ 4;\\ 5;\\ 8;\\ 13;\\ 15$. Rút ngẫu nhiên một tấm thẻ. Tính xác suất để rút được thẻ ghi số nguyên tố.",
      solution: "Do rút ngẫu nhiên nên mỗi tấm thẻ có khả năng được rút như nhau. Trong hộp có ba thẻ ghi số nguyên tố là $3;\\ 5;\\ 13$ và ba thẻ ghi hợp số là $4;\\ 8;\\ 15$.<br>" +
                "Vậy hai biến cố “Rút được thẻ ghi số nguyên tố” và “Rút được thẻ ghi hợp số” là đồng khả năng. Vì luôn xảy ra duy nhất một trong hai biến cố này nên xác suất để rút được thẻ ghi số nguyên tố là $\\frac{1}{2}$." }
  ],

  sets: [
    /* ======================= ĐỀ 1 ======================= */
    { id: "d1", name: "Đề 1",
      mcq: [
        { id: "d1q1", level: "de", source: "mới",
          q: "Gieo một con xúc xắc. Biến cố nào sau đây là biến cố chắc chắn?",
          options: ["“Số chấm xuất hiện nhỏ hơn $7$”", "“Số chấm xuất hiện bằng $6$”", "“Số chấm xuất hiện lớn hơn $6$”", "“Số chấm xuất hiện là số chẵn”"],
          answer: 0,
          explain: "Số chấm xuất hiện luôn là một trong các số $1;\\ 2;\\ \\ldots;\\ 6$, đều nhỏ hơn $7$, nên đó là biến cố chắc chắn. “Lớn hơn $6$” là biến cố không thể; hai biến cố còn lại là ngẫu nhiên." },
        { id: "d1q2", level: "de", source: "SGK Bài 30 – Kiến thức",
          q: "Xác suất của một biến cố không thể bằng",
          options: ["$1$", "$\\frac{1}{2}$", "$0$", "$-1$"],
          answer: 2,
          explain: "Biến cố không thể không bao giờ xảy ra nên có xác suất bằng $0$." },
        { id: "d1q3", level: "de", source: "SGK tr.57 – BT 8.8",
          q: "Một túi đựng các tấm thẻ ghi số $7;\\ 14;\\ 21;\\ 28;\\ 35$. Rút ngẫu nhiên một tấm thẻ. Biến cố “Rút được thẻ ghi số chia hết cho $7$” là",
          options: ["Biến cố ngẫu nhiên", "Biến cố chắc chắn", "Biến cố không thể", "Không xác định được"],
          answer: 1,
          explain: "Cả năm số $7;\\ 14;\\ 21;\\ 28;\\ 35$ đều chia hết cho $7$ nên biến cố luôn xảy ra: đó là biến cố chắc chắn." },
        { id: "d1q4", level: "de", source: "SBT Bài 29 – BT 8.2",
          q: "Biến cố “Ngày mai ở Đà Lạt trời có mưa” là",
          options: ["Biến cố chắc chắn", "Biến cố không thể", "Không xác định được", "Biến cố ngẫu nhiên"],
          answer: 3,
          explain: "Ngày mai có thể mưa, cũng có thể không mưa; ta không biết trước được nên đó là biến cố ngẫu nhiên." },
        { id: "d1q5", level: "vua", source: "SGK Bài 30 – Kiến thức",
          q: "Số nào sau đây <b>không thể</b> là xác suất của một biến cố?",
          options: ["$0{,}7$", "$\\frac{5}{4}$", "$0$", "$35\\%$"],
          answer: 1,
          explain: "Xác suất của một biến cố là số từ $0$ đến $1$. Ta có $\\frac{5}{4} > 1$ nên không thể là xác suất. ($35\\% = 0{,}35$ vẫn thuộc đoạn từ $0$ đến $1$.)" },
        { id: "d1q6", level: "vua", source: "SBT Bài 30 – Ví dụ 1",
          q: "Một tấm bìa hình tròn chia thành $8$ hình quạt bằng nhau ghi các số $1;\\ 2;\\ \\ldots;\\ 8$, gắn vào trục quay có mũi tên ở tâm. Quay tấm bìa. Xác suất để mũi tên dừng ở hình quạt ghi số $5$ là",
          options: ["$\\frac{1}{5}$", "$\\frac{1}{4}$", "$\\frac{5}{8}$", "$\\frac{1}{8}$"],
          answer: 3,
          explain: "$8$ hình quạt có diện tích bằng nhau nên $8$ biến cố “Mũi tên dừng ở hình quạt ghi số $1$”, …, “… ghi số $8$” đồng khả năng và luôn xảy ra duy nhất một biến cố. Vậy xác suất cần tìm là $\\frac{1}{8}$." },
        { id: "d1q7", level: "vua", source: "mới",
          q: "Một hộp có $5$ quả bóng cùng kích thước gồm $1$ quả đỏ, $1$ quả xanh, $1$ quả vàng, $1$ quả trắng, $1$ quả tím. Lấy ngẫu nhiên một quả bóng. Xác suất để lấy được quả bóng màu vàng là",
          options: ["$\\frac{1}{4}$", "$\\frac{1}{3}$", "$\\frac{1}{5}$", "$1$"],
          answer: 2,
          explain: "Năm biến cố “Lấy được bóng đỏ”, “… xanh”, “… vàng”, “… trắng”, “… tím” đồng khả năng và luôn xảy ra duy nhất một biến cố. Vậy xác suất lấy được bóng vàng là $\\frac{1}{5}$." },
        { id: "d1q8", level: "vua", source: "SBT Bài 30 – BT 8.8",
          q: "Lớp 7C có $36$ học sinh, trong đó có $18$ học sinh nam. Cô giáo gọi ngẫu nhiên một bạn lên bảng. Xác suất để bạn được gọi là học sinh nữ là",
          options: ["$\\frac{1}{2}$", "$\\frac{1}{18}$", "$\\frac{1}{36}$", "$1$"],
          answer: 0,
          explain: "Lớp có $18$ nam và $36 - 18 = 18$ nữ, số nam bằng số nữ nên hai biến cố “Gọi được bạn nữ” và “Gọi được bạn nam” đồng khả năng; luôn xảy ra duy nhất một trong hai. Vậy xác suất là $\\frac{1}{2}$." },
        { id: "d1q9", level: "vua", source: "SBT Bài 30 – BT 8.6",
          q: "Ba bạn Hùng, Lan, Minh mỗi người gieo một con xúc xắc. Xác suất của biến cố “Tổng số chấm xuất hiện trên ba con xúc xắc bằng $19$” là",
          options: ["$\\frac{1}{19}$", "$1$", "$0$", "$\\frac{1}{6}$"],
          answer: 2,
          explain: "Tổng số chấm trên ba con xúc xắc lớn nhất là $6 + 6 + 6 = 18 < 19$, nên đây là biến cố không thể, xác suất bằng $0$." },
        { id: "d1q10", level: "kho", source: "SBT Bài 30 – Ví dụ 2",
          q: "Một hộp có $8$ tấm thẻ ghi các số $2;\\ 4;\\ 5;\\ 9;\\ 11;\\ 15;\\ 17;\\ 21$. Rút ngẫu nhiên một tấm thẻ. Xác suất để rút được thẻ ghi số nguyên tố là",
          options: ["$\\frac{1}{2}$", "$\\frac{1}{8}$", "$\\frac{1}{4}$", "$\\frac{1}{3}$"],
          answer: 0,
          explain: "Có bốn thẻ ghi số nguyên tố ($2;\\ 5;\\ 11;\\ 17$) và bốn thẻ ghi hợp số ($4;\\ 9;\\ 15;\\ 21$). Mỗi thẻ có khả năng được rút như nhau nên hai biến cố “Rút được thẻ số nguyên tố” và “Rút được thẻ hợp số” đồng khả năng; luôn xảy ra duy nhất một trong hai. Vậy xác suất là $\\frac{1}{2}$." },
        { id: "d1q11", level: "kho", source: "SGK tr.56 – Ví dụ",
          q: "Một tấm bìa hình tròn chia thành $8$ hình quạt bằng nhau ghi các số $1;\\ 2;\\ \\ldots;\\ 8$. Quay tấm bìa: mũi tên dừng ở số $1$ hoặc $2$ được $10$ điểm; số $3$ hoặc $4$ được $20$ điểm; số $5$ hoặc $6$ được $30$ điểm; số $7$ hoặc $8$ được $40$ điểm. Xác suất để được $30$ điểm là",
          options: ["$\\frac{1}{8}$", "$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$"],
          answer: 1,
          explain: "Mỗi mức điểm ứng với $2$ hình quạt, bốn phần ghép lại có diện tích bằng nhau nên bốn biến cố “Được $10$ điểm”, “Được $20$ điểm”, “Được $30$ điểm”, “Được $40$ điểm” đồng khả năng và luôn xảy ra duy nhất một biến cố. Vậy xác suất được $30$ điểm là $\\frac{1}{4}$." }
      ],
      essay: [
        { id: "d1e1", level: "vua", source: "SBT Bài 29 – BT 8.1", maxPoints: 1.5,
          q: "Một túi đựng $6$ quả bóng ghi các số $10;\\ 15;\\ 20;\\ 25;\\ 30;\\ 35$. Lấy ngẫu nhiên một quả bóng. Trong các biến cố sau, biến cố nào là biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên? Vì sao?<br>A: “Quả bóng lấy được ghi số chia hết cho $5$”;<br>B: “Quả bóng lấy được ghi số lớn hơn $40$”;<br>C: “Quả bóng lấy được ghi số chẵn”.",
          modelAnswer: "Biến cố A là biến cố chắc chắn vì cả sáu số $10;\\ 15;\\ 20;\\ 25;\\ 30;\\ 35$ đều chia hết cho $5$.<br>" +
                       "Biến cố B là biến cố không thể vì không có quả bóng nào ghi số lớn hơn $40$.<br>" +
                       "Biến cố C là biến cố ngẫu nhiên vì ta không biết trước nó có xảy ra hay không: C xảy ra nếu lấy được quả bóng ghi số $20$ và không xảy ra nếu lấy được quả bóng ghi số $15$.",
          rubric: [
            { pts: 0.5, text: "A là biến cố chắc chắn, có giải thích." },
            { pts: 0.5, text: "B là biến cố không thể, có giải thích." },
            { pts: 0.5, text: "C là biến cố ngẫu nhiên, chỉ ra được trường hợp xảy ra và không xảy ra." }
          ] },
        { id: "d1e2", level: "kho", source: "SGK tr.57 – BT 8.11", maxPoints: 1.5,
          q: "Một hộp có $10$ tấm thẻ ghi các số $11;\\ 12;\\ 13;\\ \\ldots;\\ 20$. Rút ngẫu nhiên một tấm thẻ. Tính xác suất để<br>a) Rút được thẻ ghi số $15$;<br>b) Rút được thẻ ghi số chẵn;<br>c) Rút được thẻ ghi số có hai chữ số.",
          modelAnswer: "a) Do rút ngẫu nhiên nên mỗi tấm thẻ có khả năng được rút như nhau. Trong hộp có $10$ thẻ nên có $10$ biến cố đồng khả năng “Rút được thẻ ghi số $11$”, …, “Rút được thẻ ghi số $20$” và luôn xảy ra duy nhất một biến cố trong số đó. Vậy xác suất rút được thẻ ghi số $15$ là $\\frac{1}{10}$.<br>" +
                       "b) Có năm thẻ ghi số chẵn ($12;\\ 14;\\ 16;\\ 18;\\ 20$) và năm thẻ ghi số lẻ ($11;\\ 13;\\ 15;\\ 17;\\ 19$). Vậy hai biến cố “Rút được thẻ ghi số chẵn” và “Rút được thẻ ghi số lẻ” đồng khả năng. Vì luôn xảy ra duy nhất một trong hai biến cố này nên xác suất cần tìm là $\\frac{1}{2}$.<br>" +
                       "c) Mọi thẻ đều ghi số có hai chữ số nên đây là biến cố chắc chắn, xác suất bằng $1$.",
          rubric: [
            { pts: 0.5, text: "a) Chỉ ra $10$ biến cố đồng khả năng, kết quả $\\frac{1}{10}$." },
            { pts: 0.5, text: "b) Chỉ ra $5$ thẻ chẵn, $5$ thẻ lẻ nên hai biến cố đồng khả năng, kết quả $\\frac{1}{2}$." },
            { pts: 0.5, text: "c) Nhận ra biến cố chắc chắn, xác suất bằng $1$." }
          ] }
      ] },

    /* ======================= ĐỀ 2 ======================= */
    { id: "d2", name: "Đề 2",
      mcq: [
        { id: "d2q1", level: "de", source: "mới",
          q: "Tung một đồng xu. Biến cố nào sau đây là biến cố không thể?",
          options: ["“Đồng xu xuất hiện mặt sấp”", "“Đồng xu xuất hiện mặt sấp hoặc mặt ngửa”", "“Đồng xu xuất hiện mặt ngửa”", "“Đồng xu xuất hiện đồng thời cả mặt sấp và mặt ngửa”"],
          answer: 3,
          explain: "Mỗi lần tung, đồng xu chỉ xuất hiện đúng một mặt, nên “xuất hiện đồng thời cả hai mặt” không bao giờ xảy ra. “Sấp hoặc ngửa” là chắc chắn; “sấp”, “ngửa” là ngẫu nhiên." },
        { id: "d2q2", level: "de", source: "SGK Bài 30 – Kiến thức",
          q: "Xác suất của một biến cố chắc chắn bằng",
          options: ["$0$", "$1$", "$\\frac{1}{2}$", "$100$"],
          answer: 1,
          explain: "Biến cố chắc chắn luôn xảy ra nên có xác suất bằng $1$ (tức $100\\%$, chứ không phải số $100$)." },
        { id: "d2q3", level: "de", source: "SBT Bài 29 – BT 8.2",
          q: "Biến cố “Tháng Hai năm sau có $32$ ngày” là",
          options: ["Biến cố chắc chắn", "Biến cố ngẫu nhiên", "Biến cố không thể", "Không xác định được"],
          answer: 2,
          explain: "Tháng Hai chỉ có $28$ hoặc $29$ ngày, không bao giờ có $32$ ngày nên đây là biến cố không thể." },
        { id: "d2q4", level: "de", source: "mới",
          q: "Tung một đồng xu cân đối. Xác suất để đồng xu xuất hiện mặt ngửa là",
          options: ["$\\frac{1}{2}$", "$1$", "$0$", "$\\frac{1}{3}$"],
          answer: 0,
          explain: "Hai biến cố “Xuất hiện mặt sấp” và “Xuất hiện mặt ngửa” đồng khả năng và luôn xảy ra duy nhất một trong hai, nên xác suất xuất hiện mặt ngửa là $\\frac{1}{2}$." },
        { id: "d2q5", level: "vua", source: "SGK Bài 30 – Kiến thức",
          q: "Khẳng định nào sau đây đúng về xác suất của một biến cố ngẫu nhiên?",
          options: ["Là một số lớn hơn $0$ và bé hơn $1$", "Luôn bằng $\\frac{1}{2}$", "Luôn bằng $0$", "Luôn bằng $1$"],
          answer: 0,
          explain: "Biến cố ngẫu nhiên có thể xảy ra, có thể không, nên xác suất của nó lớn hơn $0$ (không phải biến cố không thể) và bé hơn $1$ (không phải biến cố chắc chắn)." },
        { id: "d2q6", level: "vua", source: "mới",
          q: "Gieo một con xúc xắc cân đối. Xác suất để xuất hiện mặt $4$ chấm là",
          options: ["$\\frac{1}{4}$", "$\\frac{4}{6}$", "$\\frac{1}{6}$", "$\\frac{1}{2}$"],
          answer: 2,
          explain: "Sáu biến cố “Xuất hiện mặt $1$ chấm”, …, “Xuất hiện mặt $6$ chấm” đồng khả năng và luôn xảy ra duy nhất một biến cố, nên xác suất xuất hiện mặt $4$ chấm là $\\frac{1}{6}$." },
        { id: "d2q7", level: "vua", source: "SBT Bài 30 – BT 8.5",
          q: "Lớp 7D có $40$ học sinh, trong đó có $24$ học sinh nữ. Cô giáo gọi ngẫu nhiên một bạn lên bảng. Khẳng định nào sau đây đúng?",
          options: ["Bạn nam có khả năng được gọi nhiều hơn", "Bạn nữ có khả năng được gọi nhiều hơn", "Bạn nam và bạn nữ có khả năng được gọi như nhau", "Chắc chắn cô gọi được một bạn nữ"],
          answer: 1,
          explain: "Lớp có $24$ nữ và $40 - 24 = 16$ nam. Số nữ nhiều hơn số nam nên bạn nữ có khả năng được gọi nhiều hơn. (Vẫn có thể gọi được bạn nam nên không “chắc chắn” gọi được bạn nữ.)" },
        { id: "d2q8", level: "vua", source: "mới",
          q: "Lớp có $7$ tổ, mỗi tổ viết tên vào một lá thăm giống nhau. Lớp trưởng rút ngẫu nhiên một lá thăm để chọn tổ trực nhật. Xác suất để tổ $3$ được chọn là",
          options: ["$\\frac{1}{3}$", "$\\frac{3}{7}$", "$\\frac{1}{6}$", "$\\frac{1}{7}$"],
          answer: 3,
          explain: "Bảy lá thăm giống nhau nên bảy biến cố “Rút được thăm tổ $1$”, …, “Rút được thăm tổ $7$” đồng khả năng và luôn xảy ra duy nhất một biến cố. Vậy xác suất là $\\frac{1}{7}$." },
        { id: "d2q9", level: "vua", source: "SBT Bài 30 – BT 8.6",
          q: "Ba bạn mỗi người gieo một con xúc xắc. Xác suất của biến cố “Tích các số chấm xuất hiện trên ba con xúc xắc lớn hơn $0$” là",
          options: ["$1$", "$0$", "$\\frac{1}{6}$", "$\\frac{1}{216}$"],
          answer: 0,
          explain: "Số chấm trên mỗi con xúc xắc ít nhất là $1$ nên tích luôn lớn hơn $0$ (nhỏ nhất bằng $1$). Đây là biến cố chắc chắn, xác suất bằng $1$." },
        { id: "d2q10", level: "kho", source: "SBT Bài 30 – BT 8.9",
          q: "Một túi đựng $8$ quả cầu ghi các số $14;\\ 16;\\ 21;\\ 27;\\ 30;\\ 35;\\ 42;\\ 45$. Lấy ngẫu nhiên một quả cầu. Xác suất để lấy được quả cầu ghi số chia hết cho $7$ là",
          options: ["$\\frac{1}{7}$", "$\\frac{1}{4}$", "$\\frac{1}{8}$", "$\\frac{1}{2}$"],
          answer: 3,
          explain: "Có bốn quả cầu ghi số chia hết cho $7$ ($14;\\ 21;\\ 35;\\ 42$) và bốn quả cầu ghi số không chia hết cho $7$ ($16;\\ 27;\\ 30;\\ 45$). Hai biến cố “Lấy được số chia hết cho $7$” và “Lấy được số không chia hết cho $7$” đồng khả năng, luôn xảy ra duy nhất một trong hai, nên xác suất là $\\frac{1}{2}$." },
        { id: "d2q11", level: "kho", source: "SBT Bài 30 – Ví dụ 2",
          q: "Một hộp có $6$ tấm thẻ ghi các số $2;\\ 3;\\ 5;\\ 7;\\ 8;\\ 10$. Rút ngẫu nhiên một tấm thẻ. Xác suất để rút được thẻ ghi số $7$ hoặc số $8$ là",
          options: ["$\\frac{1}{6}$", "$\\frac{1}{3}$", "$\\frac{1}{2}$", "$\\frac{2}{3}$"],
          answer: 1,
          explain: "Xét ba biến cố E: “Rút được thẻ số $2$ hoặc $3$”, F: “… số $5$ hoặc $10$”, G: “… số $7$ hoặc $8$”. Mỗi thẻ có khả năng được rút như nhau và mỗi biến cố ứng với $2$ thẻ nên E, F, G đồng khả năng; luôn xảy ra duy nhất một trong ba. Vậy xác suất của G là $\\frac{1}{3}$." }
      ],
      essay: [
        { id: "d2e1", level: "vua", source: "SBT Bài 30 – Ví dụ 1", maxPoints: 1.5,
          q: "Một tấm bìa hình tròn chia thành $8$ hình quạt bằng nhau ghi các số $1;\\ 2;\\ \\ldots;\\ 8$, gắn vào trục quay có mũi tên ở tâm. Bạn Hà quay tấm bìa. Tính xác suất của các biến cố sau:<br>A: “Mũi tên dừng ở hình quạt ghi số $9$”;<br>B: “Mũi tên dừng ở hình quạt ghi số nhỏ hơn $9$”;<br>C: “Mũi tên dừng ở hình quạt ghi số $3$”.",
          modelAnswer: "Biến cố A là biến cố không thể vì không có hình quạt nào ghi số $9$. Vậy xác suất của A bằng $0$.<br>" +
                       "Biến cố B là biến cố chắc chắn vì mọi hình quạt đều ghi số nhỏ hơn $9$. Vậy xác suất của B bằng $1$.<br>" +
                       "Vì $8$ hình quạt có diện tích bằng nhau nên $8$ biến cố “Mũi tên dừng ở hình quạt ghi số $1$”, …, “Mũi tên dừng ở hình quạt ghi số $8$” đồng khả năng. Mặt khác, luôn xảy ra duy nhất một biến cố trong tám biến cố này. Vậy xác suất của C là $\\frac{1}{8}$.",
          rubric: [
            { pts: 0.5, text: "A là biến cố không thể, xác suất bằng $0$." },
            { pts: 0.5, text: "B là biến cố chắc chắn, xác suất bằng $1$." },
            { pts: 0.5, text: "C: lập luận $8$ biến cố đồng khả năng, luôn xảy ra duy nhất một, kết quả $\\frac{1}{8}$." }
          ] },
        { id: "d2e2", level: "kho", source: "SGK tr.57 – BT 8.10", maxPoints: 1.5,
          q: "Một hộp có $4$ viên bi đỏ, $4$ viên bi xanh và $4$ viên bi vàng có cùng kích thước. Lấy ngẫu nhiên một viên bi. Xét các biến cố Đ: “Lấy được bi đỏ”; X: “Lấy được bi xanh”; V: “Lấy được bi vàng”.<br>a) Ba biến cố Đ, X, V có đồng khả năng không? Vì sao?<br>b) Tính xác suất của mỗi biến cố Đ, X, V.<br>c) Tính xác suất của biến cố “Lấy được bi màu tím”.",
          modelAnswer: "a) Các viên bi có cùng kích thước nên mỗi viên có khả năng được lấy như nhau. Số bi đỏ, bi xanh, bi vàng bằng nhau (đều bằng $4$) nên ba biến cố Đ, X, V đồng khả năng.<br>" +
                       "b) Vì luôn xảy ra duy nhất một trong ba biến cố Đ, X, V nên xác suất của mỗi biến cố đều bằng $\\frac{1}{3}$.<br>" +
                       "c) Trong hộp không có bi màu tím nên “Lấy được bi màu tím” là biến cố không thể, xác suất bằng $0$.",
          rubric: [
            { pts: 0.5, text: "a) Khẳng định đồng khả năng và giải thích (số bi mỗi màu bằng nhau)." },
            { pts: 0.5, text: "b) Nêu luôn xảy ra duy nhất một trong ba biến cố, mỗi xác suất bằng $\\frac{1}{3}$." },
            { pts: 0.5, text: "c) Nhận ra biến cố không thể, xác suất bằng $0$." }
          ] }
      ] },

    /* ======================= ĐỀ 3 ======================= */
    { id: "d3", name: "Đề 3",
      mcq: [
        { id: "d3q1", level: "de", source: "mới",
          q: "Gieo một con xúc xắc. Biến cố nào sau đây là biến cố ngẫu nhiên?",
          options: ["“Số chấm xuất hiện lớn hơn $0$”", "“Số chấm xuất hiện bằng $7$”", "“Số chấm xuất hiện là số lẻ”", "“Số chấm xuất hiện nhỏ hơn $10$”"],
          answer: 2,
          explain: "“Số chấm là số lẻ” xảy ra khi gieo được mặt $3$ chấm, không xảy ra khi gieo được mặt $2$ chấm, nên là biến cố ngẫu nhiên. “Lớn hơn $0$”, “nhỏ hơn $10$” là chắc chắn; “bằng $7$” là không thể." },
        { id: "d3q2", level: "de", source: "SGK Bài 30 – Kiến thức",
          q: "Xác suất của một biến cố là một số",
          options: ["từ $0$ đến $1$", "lớn hơn $1$", "nhỏ hơn $0$", "từ $1$ đến $100$"],
          answer: 0,
          explain: "Khả năng xảy ra của một biến cố được đo bằng một số từ $0$ đến $1$, gọi là xác suất của biến cố đó." },
        { id: "d3q3", level: "de", source: "SBT Bài 29 – BT 8.2",
          q: "Chọn ngẫu nhiên một ngày trong tuần. Biến cố “Ngày được chọn là thứ Tám” là",
          options: ["Biến cố ngẫu nhiên", "Biến cố chắc chắn", "Không xác định được", "Biến cố không thể"],
          answer: 3,
          explain: "Trong tuần không có ngày “thứ Tám” nên biến cố không bao giờ xảy ra: đó là biến cố không thể." },
        { id: "d3q4", level: "de", source: "mới",
          q: "Một hộp có $3$ viên bi cùng kích thước gồm $1$ bi đỏ, $1$ bi xanh, $1$ bi vàng. Lấy ngẫu nhiên một viên bi. Xác suất để lấy được bi xanh là",
          options: ["$\\frac{1}{2}$", "$\\frac{1}{3}$", "$1$", "$0$"],
          answer: 1,
          explain: "Ba biến cố “Lấy được bi đỏ”, “… bi xanh”, “… bi vàng” đồng khả năng và luôn xảy ra duy nhất một biến cố, nên xác suất lấy được bi xanh là $\\frac{1}{3}$." },
        { id: "d3q5", level: "vua", source: "SBT Bài 30 – BT 8.7",
          q: "Chọn ngẫu nhiên một số trong năm số $11;\\ 13;\\ 17;\\ 19;\\ 23$. Xác suất để chọn được số nguyên tố là",
          options: ["$\\frac{1}{5}$", "$0$", "$1$", "$\\frac{1}{2}$"],
          answer: 2,
          explain: "Cả năm số $11;\\ 13;\\ 17;\\ 19;\\ 23$ đều là số nguyên tố nên đây là biến cố chắc chắn, xác suất bằng $1$." },
        { id: "d3q6", level: "vua", source: "mới",
          q: "Một vòng quay may mắn chia thành $10$ hình quạt bằng nhau ghi các số $0;\\ 1;\\ 2;\\ \\ldots;\\ 9$. Quay vòng quay. Xác suất để mũi tên dừng ở hình quạt ghi số $7$ là",
          options: ["$\\frac{1}{10}$", "$\\frac{7}{10}$", "$\\frac{1}{9}$", "$\\frac{1}{7}$"],
          answer: 0,
          explain: "Từ $0$ đến $9$ có $10$ số, ứng với $10$ hình quạt bằng nhau, nên $10$ biến cố “Mũi tên dừng ở số $0$”, …, “… số $9$” đồng khả năng và luôn xảy ra duy nhất một biến cố. Vậy xác suất là $\\frac{1}{10}$ (chú ý không phải $\\frac{1}{9}$)." },
        { id: "d3q7", level: "vua", source: "mới",
          q: "Bốn tấm thẻ giống nhau ghi các chữ cái T, O, A, N được úp xuống. Chọn ngẫu nhiên một tấm thẻ. Xác suất để chọn được thẻ ghi chữ A là",
          options: ["$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{1}{5}$", "$\\frac{1}{4}$"],
          answer: 3,
          explain: "Bốn biến cố “Chọn được thẻ T”, “… thẻ O”, “… thẻ A”, “… thẻ N” đồng khả năng và luôn xảy ra duy nhất một biến cố, nên xác suất chọn được thẻ A là $\\frac{1}{4}$." },
        { id: "d3q8", level: "vua", source: "SBT Bài 29 – BT 8.3",
          q: "Ba bạn Mai, Nga, Phúc mỗi người gieo một con xúc xắc. Biến cố “Tổng số chấm xuất hiện trên ba con xúc xắc bằng $18$” là",
          options: ["Biến cố chắc chắn", "Biến cố ngẫu nhiên", "Biến cố không thể", "Không xác định được"],
          answer: 1,
          explain: "Tổng bằng $18$ khi cả ba con xúc xắc đều ra mặt $6$ chấm; nếu có con ra mặt khác thì tổng nhỏ hơn $18$. Không biết trước được nên đây là biến cố ngẫu nhiên." },
        { id: "d3q9", level: "vua", source: "SGK Bài 30 – Kiến thức",
          q: "Số nào sau đây có thể là xác suất của một biến cố <b>ngẫu nhiên</b>?",
          options: ["$0$", "$1$", "$0{,}25$", "$1{,}25$"],
          answer: 2,
          explain: "Xác suất của biến cố ngẫu nhiên lớn hơn $0$ và bé hơn $1$. Chỉ có $0{,}25$ thỏa mãn ($0$ là của biến cố không thể, $1$ là của biến cố chắc chắn, $1{,}25 > 1$)." },
        { id: "d3q10", level: "kho", source: "SGK tr.56 – Ví dụ",
          q: "Chọn ngẫu nhiên một tháng trong năm (mỗi tháng có khả năng được chọn như nhau). Một năm chia thành $4$ quý, mỗi quý gồm $3$ tháng liên tiếp. Xác suất để tháng được chọn thuộc quý I là",
          options: ["$\\frac{1}{12}$", "$\\frac{1}{4}$", "$\\frac{1}{3}$", "$\\frac{1}{2}$"],
          answer: 1,
          explain: "Mỗi quý gồm $3$ tháng nên bốn biến cố “Tháng được chọn thuộc quý I”, “… quý II”, “… quý III”, “… quý IV” đồng khả năng và luôn xảy ra duy nhất một biến cố. Vậy xác suất là $\\frac{1}{4}$." },
        { id: "d3q11", level: "kho", source: "SGK tr.56 – Ví dụ",
          q: "Một tấm bìa hình tròn chia thành $9$ hình quạt bằng nhau ghi các số $1;\\ 2;\\ \\ldots;\\ 9$. Quay tấm bìa. Xác suất để mũi tên dừng ở hình quạt ghi số chia hết cho $3$ là",
          options: ["$\\frac{1}{9}$", "$\\frac{1}{2}$", "$\\frac{1}{6}$", "$\\frac{1}{3}$"],
          answer: 3,
          explain: "Chia $9$ số thành ba nhóm, mỗi nhóm $3$ số: chia hết cho $3$ ($3;\\ 6;\\ 9$), chia $3$ dư $1$ ($1;\\ 4;\\ 7$), chia $3$ dư $2$ ($2;\\ 5;\\ 8$). Ba phần ghép lại có diện tích bằng nhau nên ba biến cố tương ứng đồng khả năng và luôn xảy ra duy nhất một biến cố. Vậy xác suất là $\\frac{1}{3}$." }
      ],
      essay: [
        { id: "d3e1", level: "vua", source: "SBT Bài 29 – BT 8.3", maxPoints: 1.5,
          q: "Ba bạn Tuấn, Vy, Khánh mỗi người gieo một con xúc xắc. Mỗi biến cố sau là biến cố chắc chắn, không thể hay ngẫu nhiên? Nêu xác suất của biến cố chắc chắn và biến cố không thể.<br>A: “Tổng số chấm xuất hiện trên ba con xúc xắc lớn hơn $18$”;<br>B: “Tổng số chấm xuất hiện trên ba con xúc xắc ít nhất là $3$”;<br>C: “Số chấm xuất hiện trên ba con xúc xắc giống nhau”.",
          modelAnswer: "Biến cố A là biến cố không thể vì tổng số chấm lớn nhất là $6 + 6 + 6 = 18$. Xác suất của A bằng $0$.<br>" +
                       "Biến cố B là biến cố chắc chắn vì tổng số chấm nhỏ nhất là $1 + 1 + 1 = 3$. Xác suất của B bằng $1$.<br>" +
                       "Biến cố C là biến cố ngẫu nhiên: C xảy ra nếu cả ba con đều ra mặt $2$ chấm, không xảy ra nếu ba con ra $1;\\ 2;\\ 3$ chấm.",
          rubric: [
            { pts: 0.5, text: "A là biến cố không thể (tổng lớn nhất $18$), xác suất $0$." },
            { pts: 0.5, text: "B là biến cố chắc chắn (tổng nhỏ nhất $3$), xác suất $1$." },
            { pts: 0.5, text: "C là biến cố ngẫu nhiên, có ví dụ xảy ra/không xảy ra." }
          ] },
        { id: "d3e2", level: "kho", source: "SBT Bài 30 – BT 8.9", maxPoints: 1.5,
          q: "Một túi đựng $10$ quả cầu ghi các số $20;\\ 21;\\ 22;\\ \\ldots;\\ 29$. Lấy ngẫu nhiên một quả cầu. Tính xác suất để<br>a) Lấy được quả cầu ghi số $25$;<br>b) Lấy được quả cầu ghi số có chữ số hàng chục là $2$;<br>c) Lấy được quả cầu ghi số $20$ hoặc số $25$.",
          modelAnswer: "a) Mỗi quả cầu có khả năng được lấy như nhau. Có $10$ quả cầu nên có $10$ biến cố đồng khả năng “Lấy được quả cầu ghi số $20$”, …, “Lấy được quả cầu ghi số $29$” và luôn xảy ra duy nhất một biến cố. Vậy xác suất lấy được quả cầu ghi số $25$ là $\\frac{1}{10}$.<br>" +
                       "b) Mọi số từ $20$ đến $29$ đều có chữ số hàng chục là $2$ nên đây là biến cố chắc chắn, xác suất bằng $1$.<br>" +
                       "c) Xét năm biến cố: E: “Lấy được số $20$ hoặc $25$”; F: “… số $21$ hoặc $26$”; G: “… số $22$ hoặc $27$”; H: “… số $23$ hoặc $28$”; K: “… số $24$ hoặc $29$”.<br>" +
                       "Mỗi biến cố ứng với $2$ quả cầu nên năm biến cố này đồng khả năng. Vì luôn xảy ra duy nhất một trong năm biến cố nên xác suất của E là $\\frac{1}{5}$.",
          rubric: [
            { pts: 0.5, text: "a) Chỉ ra $10$ biến cố đồng khả năng, kết quả $\\frac{1}{10}$." },
            { pts: 0.25, text: "b) Nhận ra biến cố chắc chắn, xác suất $1$." },
            { pts: 0.5, text: "c) Ghép được $5$ nhóm, mỗi nhóm $2$ quả cầu, lập luận năm biến cố đồng khả năng." },
            { pts: 0.25, text: "c) Kết quả $\\frac{1}{5}$." }
          ] }
      ] }
  ]
});
