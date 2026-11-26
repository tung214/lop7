registerLesson({
  id: "c8-on",
  chapter: 8,
  kind: "review",
  title: "Ôn tập chương VIII",
  sgkPages: [47, 58],
  sbtPages: [44, 46],
  objectives: [
    "Nhận biết biến cố chắc chắn, biến cố không thể và biến cố ngẫu nhiên trong các trò chơi, thí nghiệm đơn giản",
    "Hiểu xác suất là con số đo khả năng xảy ra của biến cố; xác suất của biến cố chắc chắn là $1$, của biến cố không thể là $0$",
    "Nhận biết các biến cố đồng khả năng và tính xác suất $\\frac{1}{k}$ khi có $k$ biến cố đồng khả năng luôn xảy ra đúng một",
    "Vận dụng tính đồng khả năng để tìm số lượng các loại đồ vật (bóng, bi, thẻ, người…) trong bài toán thực tế"
  ],

  theory: [
    {
      heading: "1. Biến cố (Bài 29)",
      html: "<ul>" +
        "<li>Các sự kiện, hiện tượng trong tự nhiên, cuộc sống được gọi chung là <b>biến cố</b>, ví dụ \"Gieo xúc xắc được mặt $6$ chấm\".</li>" +
        "<li><b>Biến cố chắc chắn</b>: biết trước <b>luôn</b> xảy ra. Ví dụ: gieo một xúc xắc, \"số chấm xuất hiện nhỏ hơn $7$\".</li>" +
        "<li><b>Biến cố không thể</b>: biết trước <b>không bao giờ</b> xảy ra. Ví dụ: \"số chấm xuất hiện bằng $0$\".</li>" +
        "<li><b>Biến cố ngẫu nhiên</b>: không biết trước có xảy ra hay không. Ví dụ: \"số chấm xuất hiện là số chẵn\".</li>" +
        "</ul>"
    },
    {
      heading: "2. Xác suất của biến cố (Bài 30)",
      html: "<ul>" +
        "<li>Mỗi biến cố có một <b>xác suất</b> – con số từ $0$ đến $1$ đo khả năng xảy ra của biến cố đó. Khả năng xảy ra càng lớn thì xác suất càng lớn.</li>" +
        "<li>Biến cố <b>chắc chắn</b> có xác suất bằng $1$; biến cố <b>không thể</b> có xác suất bằng $0$; biến cố ngẫu nhiên có xác suất lớn hơn $0$ và nhỏ hơn $1$.</li>" +
        "</ul>"
    },
    {
      heading: "3. Biến cố đồng khả năng",
      html: "<ul>" +
        "<li>Các biến cố có khả năng xảy ra như nhau gọi là <b>đồng khả năng</b>. Ví dụ: gieo xúc xắc cân đối, sáu biến cố \"xuất hiện mặt $1$ chấm\", …, \"xuất hiện mặt $6$ chấm\" là đồng khả năng.</li>" +
        "<li><b>Quy tắc</b>: nếu có $k$ biến cố đồng khả năng và <b>luôn xảy ra đúng một</b> trong số chúng thì xác suất của mỗi biến cố bằng $\\frac{1}{k}$.</li>" +
        "<li>Ví dụ: tung đồng xu: xác suất xuất hiện mặt sấp và mặt ngửa đều bằng $\\frac{1}{2}$; gieo xúc xắc: mỗi mặt có xác suất $\\frac{1}{6}$; vòng quay chia $8$ hình quạt bằng nhau: mỗi hình quạt có xác suất $\\frac{1}{8}$.</li>" +
        "<li><b>Chia nhóm bằng nhau</b>: nếu các kết quả chia được thành $k$ nhóm có số phần tử bằng nhau thì $k$ biến cố \"rơi vào nhóm $1$\", …, \"rơi vào nhóm $k$\" là đồng khả năng, mỗi biến cố có xác suất $\\frac{1}{k}$. Ví dụ: thẻ ghi $1; 2; \\dots; 10$ có $5$ số chẵn và $5$ số lẻ nên xác suất rút được thẻ số chẵn là $\\frac{1}{2}$.</li>" +
        "</ul>"
    }
  ],

  skills: [
    "<b>Phân loại biến cố</b>: liệt kê tất cả các kết quả có thể. Mọi kết quả đều làm biến cố xảy ra → chắc chắn; không kết quả nào → không thể; có kết quả xảy ra, có kết quả không → ngẫu nhiên.",
    "<b>Tính xác suất kiểu lớp 7</b>: (1) chỉ ra $k$ biến cố đồng khả năng (các mặt xúc xắc, các tấm thẻ như nhau, các hình quạt bằng nhau, các nhóm có số lượng bằng nhau); (2) khẳng định luôn xảy ra đúng một trong số chúng; (3) kết luận mỗi biến cố có xác suất $\\frac{1}{k}$.",
    "<b>So sánh khả năng</b>: loại nào có nhiều đồ vật hơn (bóng, bi, thẻ cùng kích thước) thì khả năng lấy được loại đó lớn hơn.",
    "<b>Bài toán ngược</b>: biết các biến cố \"lấy được màu A\", \"lấy được màu B\", … là đồng khả năng thì số đồ vật mỗi màu bằng nhau; biết xác suất chọn được bạn nữ là $\\frac{1}{2}$ thì số nữ bằng số nam.",
    "<b>Lỗi hay gặp 1</b>: nhầm \"ít khả năng\" thành \"không thể\". Biến cố chỉ là không thể khi <i>không có</i> kết quả nào làm nó xảy ra.",
    "<b>Lỗi hay gặp 2</b>: chia nhóm không đều rồi vẫn kết luận $\\frac{1}{k}$. Ví dụ câu hỏi đánh số $1$ đến $20$: có $9$ số một chữ số, $11$ số hai chữ số – hai biến cố này <i>không</i> đồng khả năng.",
    "<b>Lỗi hay gặp 3</b>: viết xác suất lớn hơn $1$ hoặc âm. Xác suất luôn nằm trong khoảng từ $0$ đến $1$."
  ],

  examples: [
    {
      q: "Gieo một con xúc xắc. Mỗi biến cố sau là chắc chắn, không thể hay ngẫu nhiên?<br>A: \"Số chấm xuất hiện không vượt quá $6$\";<br>B: \"Số chấm xuất hiện bằng $0$\";<br>C: \"Số chấm xuất hiện chia hết cho $3$\".",
      solution: "Số chấm xuất hiện có thể là $1; 2; 3; 4; 5; 6$.<br>" +
        "• Mọi số này đều không vượt quá $6$ nên A là <b>biến cố chắc chắn</b>.<br>" +
        "• Không có mặt nào $0$ chấm nên B là <b>biến cố không thể</b>.<br>" +
        "• Nếu được mặt $3$ hoặc $6$ chấm thì C xảy ra, được mặt khác thì C không xảy ra nên C là <b>biến cố ngẫu nhiên</b>."
    },
    {
      q: "Một hộp có $30$ tấm thẻ như nhau ghi các số $1; 2; 3; \\dots; 30$. Rút ngẫu nhiên một tấm thẻ. Tính xác suất để: a) rút được thẻ ghi số $17$; b) rút được thẻ ghi số chẵn.",
      solution: "a) Mỗi tấm thẻ có khả năng được rút như nhau: có $30$ biến cố đồng khả năng và luôn xảy ra đúng một. Vậy xác suất rút được thẻ số $17$ là $\\frac{1}{30}$.<br>" +
        "b) Từ $1$ đến $30$ có $15$ số chẵn và $15$ số lẻ. Hai biến cố \"rút được thẻ số chẵn\" và \"rút được thẻ số lẻ\" là đồng khả năng và luôn xảy ra đúng một. Vậy xác suất cần tìm là $\\frac{1}{2}$."
    },
    {
      q: "Một thùng kín có $36$ quả bóng cùng kích thước gồm ba màu đỏ, xanh, vàng. Lấy ngẫu nhiên một quả bóng. Biết ba biến cố \"lấy được bóng đỏ\", \"lấy được bóng xanh\", \"lấy được bóng vàng\" là đồng khả năng. Hỏi thùng có bao nhiêu quả bóng mỗi màu?",
      solution: "Mỗi quả bóng có khả năng được lấy như nhau. Ba biến cố trên đồng khả năng nên số bóng đỏ, số bóng xanh, số bóng vàng bằng nhau.<br>" +
        "Vậy mỗi màu có $36 : 3 = 12$ quả bóng."
    }
  ],

  sets: [
    // ========================= ĐỀ 1 =========================
    { id: "d1", name: "Đề 1",
      mcq: [
        { id: "d1q1", level: "de", source: "SBT Ôn tập chương VIII – câu 1",
          q: "Biến cố \"Nhiệt độ cao nhất của một ngày tháng Bảy năm sau tại Hà Nội là $-5^\\circ\\text{C}$\" là:",
          options: ["Biến cố chắc chắn", "Biến cố ngẫu nhiên", "Biến cố không thể", "Biến cố đồng khả năng"],
          answer: 2,
          explain: "Tháng Bảy là mùa hè, nhiệt độ ở Hà Nội không bao giờ xuống tới $-5^\\circ\\text{C}$ nên đây là biến cố không thể." },
        { id: "d1q2", level: "de", source: "mới",
          q: "Gieo một con xúc xắc. Biến cố nào sau đây là biến cố chắc chắn?",
          options: ["Số chấm xuất hiện là số chẵn", "Số chấm xuất hiện nhỏ hơn $7$", "Số chấm xuất hiện bằng $7$", "Số chấm xuất hiện lớn hơn $3$"],
          answer: 1,
          explain: "Số chấm xuất hiện là một trong các số $1; 2; \\dots; 6$, đều nhỏ hơn $7$ nên biến cố đó luôn xảy ra. \"Bằng $7$\" là biến cố không thể; hai biến cố còn lại là ngẫu nhiên." },
        { id: "d1q3", level: "de", source: "mới",
          q: "Xác suất của một biến cố không thể bằng:",
          options: ["$1$", "$\\frac{1}{2}$", "$-1$", "$0$"],
          answer: 3,
          explain: "Biến cố không thể không bao giờ xảy ra nên có xác suất bằng $0$." },
        { id: "d1q4", level: "de", source: "mới",
          q: "Tung một đồng xu cân đối. Xác suất để đồng xu xuất hiện mặt sấp là:",
          options: ["$0$", "$\\frac{1}{2}$", "$1$", "$\\frac{1}{4}$"],
          answer: 1,
          explain: "Hai biến cố \"xuất hiện mặt sấp\" và \"xuất hiện mặt ngửa\" là đồng khả năng và luôn xảy ra đúng một nên mỗi biến cố có xác suất $\\frac{1}{2}$." },
        { id: "d1q5", level: "vua", source: "SGK Bài tập cuối chương VIII – BT 8.14",
          q: "Một hộp có $9$ tấm thẻ như nhau ghi các số $1; 2; \\dots; 9$. Rút ngẫu nhiên một tấm thẻ. Xác suất rút được thẻ ghi số $4$ là:",
          options: ["$\\frac{1}{9}$", "$\\frac{4}{9}$", "$\\frac{1}{4}$", "$\\frac{1}{8}$"],
          answer: 0,
          explain: "Mỗi tấm thẻ có khả năng được rút như nhau: $9$ biến cố đồng khả năng và luôn xảy ra đúng một. Vậy xác suất rút được thẻ số $4$ là $\\frac{1}{9}$." },
        { id: "d1q6", level: "vua", source: "SBT Ôn tập chương VIII – BT 8.13",
          q: "Một túi có $12$ viên bi cùng kích thước gồm $4$ viên xanh, $4$ viên đỏ và $4$ viên trắng. Lấy ngẫu nhiên một viên bi. Xác suất lấy được viên bi màu đỏ là:",
          options: ["$\\frac{1}{4}$", "$\\frac{1}{12}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$"],
          answer: 3,
          explain: "Số bi mỗi màu bằng nhau nên ba biến cố \"lấy được bi xanh\", \"lấy được bi đỏ\", \"lấy được bi trắng\" là đồng khả năng và luôn xảy ra đúng một. Vậy xác suất lấy được bi đỏ là $\\frac{1}{3}$." },
        { id: "d1q7", level: "vua", source: "SGK Bài tập cuối chương VIII – BT 8.13",
          q: "Một thùng kín có $5$ quả bóng đỏ, $8$ quả bóng xanh và $12$ quả bóng vàng cùng kích thước. Lấy ngẫu nhiên một quả bóng. Khả năng lấy được quả bóng màu nào là lớn nhất?",
          options: ["Màu vàng", "Màu đỏ", "Màu xanh", "Ba màu có khả năng như nhau"],
          answer: 0,
          explain: "Các quả bóng có khả năng được lấy như nhau; bóng vàng nhiều nhất ($12$ quả) nên khả năng lấy được bóng vàng là lớn nhất." },
        { id: "d1q8", level: "vua", source: "mới",
          q: "Một tấm bìa hình tròn chia thành $6$ hình quạt bằng nhau ghi các số $1; 2; 3; 4; 5; 6$, gắn vào trục quay có mũi tên ở tâm. Quay tấm bìa. Xác suất để mũi tên dừng ở hình quạt ghi số chẵn là:",
          options: ["$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{1}{6}$", "$3$"],
          answer: 0,
          explain: "Có $3$ hình quạt ghi số chẵn ($2; 4; 6$) và $3$ hình quạt ghi số lẻ ($1; 3; 5$). Hai biến cố \"dừng ở số chẵn\" và \"dừng ở số lẻ\" là đồng khả năng và luôn xảy ra đúng một nên xác suất cần tìm là $\\frac{1}{2}$." },
        { id: "d1q9", level: "vua", source: "mới",
          q: "Một hộp có $10$ tấm thẻ ghi các số $11; 12; \\dots; 20$. Rút ngẫu nhiên một tấm thẻ. Xác suất của biến cố \"Rút được thẻ ghi số có hai chữ số\" là:",
          options: ["$0$", "$\\frac{1}{10}$", "$\\frac{1}{2}$", "$1$"],
          answer: 3,
          explain: "Mọi tấm thẻ đều ghi số có hai chữ số nên đây là biến cố chắc chắn, xác suất bằng $1$." },
        { id: "d1q10", level: "kho", source: "SBT Ôn tập chương VIII – BT 8.16",
          q: "Một hộp có $30$ viên bi cùng kích thước gồm ba màu xanh, đỏ, vàng. Lấy ngẫu nhiên một viên bi. Biết ba biến cố \"lấy được bi xanh\", \"lấy được bi đỏ\", \"lấy được bi vàng\" là đồng khả năng. Số viên bi màu đỏ là:",
          options: ["$15$", "$10$", "$3$", "$30$"],
          answer: 1,
          explain: "Ba biến cố đồng khả năng nên số bi mỗi màu bằng nhau: $30 : 3 = 10$ viên." },
        { id: "d1q11", level: "kho", source: "mới",
          q: "Một vòng quay chia thành $9$ hình quạt bằng nhau ghi các số $1; 2; \\dots; 9$. Quay một lần. Xác suất để mũi tên dừng ở hình quạt ghi số chia hết cho $3$ là:",
          options: ["$\\frac{1}{9}$", "$3$", "$\\frac{1}{3}$", "$\\frac{1}{6}$"],
          answer: 2,
          explain: "Chia $9$ số thành ba nhóm theo số dư khi chia cho $3$: $\\{3; 6; 9\\}$, $\\{1; 4; 7\\}$, $\\{2; 5; 8\\}$, mỗi nhóm $3$ số. Ba biến cố \"dừng ở nhóm thứ nhất / thứ hai / thứ ba\" là đồng khả năng và luôn xảy ra đúng một nên mỗi biến cố có xác suất $\\frac{1}{3}$." }
      ],
      essay: [
        { id: "d1e1", level: "vua", source: "SGK Bài tập cuối chương VIII – BT 8.12", maxPoints: 1.5,
          q: "Một túi đựng $6$ quả cầu cùng kích thước ghi các số $4; 9; 16; 25; 36; 49$. Lấy ngẫu nhiên một quả cầu trong túi.<br>a) Mỗi biến cố sau là chắc chắn, không thể hay ngẫu nhiên?<br>A: \"Lấy được quả cầu ghi số chính phương\";<br>B: \"Lấy được quả cầu ghi số chia hết cho $7$\";<br>C: \"Lấy được quả cầu ghi số lớn hơn $50$\".<br>b) Tìm xác suất của biến cố A và biến cố C.",
          modelAnswer: "a) • $4 = 2^2$; $9 = 3^2$; $16 = 4^2$; $25 = 5^2$; $36 = 6^2$; $49 = 7^2$ đều là số chính phương nên A là <b>biến cố chắc chắn</b>.<br>" +
            "• Nếu lấy được quả ghi số $49$ thì B xảy ra, lấy được quả khác thì B không xảy ra nên B là <b>biến cố ngẫu nhiên</b>.<br>" +
            "• Không có quả cầu nào ghi số lớn hơn $50$ nên C là <b>biến cố không thể</b>.<br>" +
            "b) A là biến cố chắc chắn nên xác suất của A bằng $1$; C là biến cố không thể nên xác suất của C bằng $0$.",
          rubric: [
            { pts: 0.25, text: "Kết luận đúng A là biến cố chắc chắn, có giải thích" },
            { pts: 0.5, text: "Kết luận đúng B là biến cố ngẫu nhiên, chỉ ra được trường hợp xảy ra (số $49$) và không xảy ra" },
            { pts: 0.25, text: "Kết luận đúng C là biến cố không thể, có giải thích" },
            { pts: 0.25, text: "Câu b: xác suất của A bằng $1$ (vì A chắc chắn)" },
            { pts: 0.25, text: "Câu b: xác suất của C bằng $0$ (vì C không thể)" }
          ] },
        { id: "d1e2", level: "kho", source: "SBT Ôn tập chương VIII – BT 8.15", maxPoints: 1.5,
          q: "Lớp 7A có $18$ bạn nam và $22$ bạn nữ. Trong giờ sinh hoạt, một số bạn nữ được gọi đi tập văn nghệ. Cô giáo chọn ngẫu nhiên một bạn trong số các bạn còn lại trong lớp. Biết rằng xác suất để chọn được bạn nữ là $\\frac{1}{2}$. Hỏi có bao nhiêu bạn nữ đã đi tập văn nghệ?",
          modelAnswer: "Gọi số bạn nữ đi tập văn nghệ là $n$ (bạn). Khi đó trong lớp còn $22 - n$ bạn nữ và $18$ bạn nam.<br>" +
            "Mỗi bạn có khả năng được chọn như nhau. Xác suất chọn được bạn nữ là $\\frac{1}{2}$ nên hai biến cố \"chọn được bạn nữ\" và \"chọn được bạn nam\" là đồng khả năng, tức số bạn nữ còn lại bằng số bạn nam.<br>" +
            "Do đó $22 - n = 18$, suy ra $n = 4$.<br>" +
            "Vậy có $4$ bạn nữ đã đi tập văn nghệ.",
          rubric: [
            { pts: 0.5, text: "Gọi ẩn, biểu diễn được số bạn nữ còn lại $22 - n$" },
            { pts: 0.5, text: "Lập luận được: xác suất $\\frac{1}{2}$ nên số nữ còn lại bằng số nam, lập được $22 - n = 18$" },
            { pts: 0.5, text: "Tìm đúng $n = 4$ và kết luận" }
          ] }
      ] },

    // ========================= ĐỀ 2 =========================
    { id: "d2", name: "Đề 2",
      mcq: [
        { id: "d2q1", level: "de", source: "SBT Ôn tập chương VIII – câu 2",
          q: "Biến cố \"Ngày mai trời nắng ở Đà Nẵng\" là:",
          options: ["Biến cố chắc chắn", "Biến cố không thể", "Biến cố đồng khả năng", "Biến cố ngẫu nhiên"],
          answer: 3,
          explain: "Ta không biết trước ngày mai Đà Nẵng có nắng hay không nên đây là biến cố ngẫu nhiên." },
        { id: "d2q2", level: "de", source: "mới",
          q: "Một hộp có $5$ tấm thẻ ghi các số $2; 4; 6; 8; 10$. Rút ngẫu nhiên một tấm thẻ. Biến cố nào sau đây là biến cố không thể?",
          options: ["Rút được thẻ ghi số chẵn", "Rút được thẻ ghi số lẻ", "Rút được thẻ ghi số lớn hơn $5$", "Rút được thẻ ghi số $10$"],
          answer: 1,
          explain: "Cả năm số đều chẵn nên không thể rút được thẻ ghi số lẻ. \"Số chẵn\" là chắc chắn; hai biến cố còn lại là ngẫu nhiên." },
        { id: "d2q3", level: "de", source: "mới",
          q: "Xác suất của một biến cố chắc chắn bằng:",
          options: ["$1$", "$0$", "$\\frac{1}{2}$", "$100$"],
          answer: 0,
          explain: "Biến cố chắc chắn luôn xảy ra nên có xác suất bằng $1$." },
        { id: "d2q4", level: "de", source: "mới",
          q: "Gieo một con xúc xắc cân đối. Xác suất để xuất hiện mặt $5$ chấm là:",
          options: ["$\\frac{1}{5}$", "$\\frac{5}{6}$", "$\\frac{1}{6}$", "$\\frac{1}{2}$"],
          answer: 2,
          explain: "Sáu mặt của xúc xắc có khả năng xuất hiện như nhau và luôn xuất hiện đúng một mặt, nên xác suất xuất hiện mặt $5$ chấm là $\\frac{1}{6}$." },
        { id: "d2q5", level: "vua", source: "mới",
          q: "Số nào sau đây <b>không thể</b> là xác suất của một biến cố?",
          options: ["$0$", "$0{,}75$", "$1$", "$\\frac{5}{4}$"],
          answer: 3,
          explain: "Xác suất của một biến cố luôn nằm trong khoảng từ $0$ đến $1$. Vì $\\frac{5}{4} > 1$ nên nó không thể là xác suất." },
        { id: "d2q6", level: "vua", source: "SBT Ôn tập chương VIII – BT 8.13",
          q: "Một hộp có $20$ quả bóng cùng kích thước gồm $5$ quả xanh, $5$ quả đỏ, $5$ quả tím và $5$ quả vàng. Lấy ngẫu nhiên một quả bóng. Xác suất lấy được quả bóng màu tím là:",
          options: ["$\\frac{1}{5}$", "$\\frac{1}{4}$", "$\\frac{1}{20}$", "$\\frac{1}{2}$"],
          answer: 1,
          explain: "Số bóng mỗi màu bằng nhau nên bốn biến cố \"lấy được bóng xanh / đỏ / tím / vàng\" là đồng khả năng và luôn xảy ra đúng một. Vậy xác suất lấy được bóng tím là $\\frac{1}{4}$." },
        { id: "d2q7", level: "vua", source: "mới",
          q: "Gieo một con xúc xắc. Biến cố \"Số chấm xuất hiện là số nguyên tố\" là:",
          options: ["Biến cố chắc chắn", "Biến cố không thể", "Biến cố ngẫu nhiên", "Không xác định được"],
          answer: 2,
          explain: "Nếu được mặt $2$, $3$ hoặc $5$ chấm thì biến cố xảy ra; được mặt $1$, $4$, $6$ chấm thì không xảy ra. Vậy đây là biến cố ngẫu nhiên." },
        { id: "d2q8", level: "vua", source: "SBT Ôn tập chương VIII – BT 8.10",
          q: "Lớp 7B có $40$ học sinh được đánh số thứ tự từ $1$ đến $40$. Chọn ngẫu nhiên một học sinh. Xét hai biến cố A: \"Số thứ tự của bạn được chọn không vượt quá $20$\" và B: \"Số thứ tự của bạn được chọn lớn hơn $20$\". Khẳng định nào sau đây đúng?",
          options: [
            "A và B đồng khả năng, xác suất của A bằng $\\frac{1}{2}$",
            "A là biến cố chắc chắn",
            "Xác suất của A bằng $\\frac{1}{40}$",
            "Xác suất của A bằng $\\frac{1}{20}$"
          ],
          answer: 0,
          explain: "Có $20$ số từ $1$ đến $20$ và $20$ số từ $21$ đến $40$ nên A và B đồng khả năng; luôn xảy ra đúng một trong hai nên xác suất của mỗi biến cố là $\\frac{1}{2}$." },
        { id: "d2q9", level: "vua", source: "SGK Bài tập cuối chương VIII – BT 8.13",
          q: "Một hộp bút có $3$ bút xanh, $7$ bút đỏ và $10$ bút đen cùng loại. Lấy ngẫu nhiên một chiếc bút. Khả năng lấy được bút màu nào là <b>nhỏ nhất</b>?",
          options: ["Màu đen", "Màu đỏ", "Màu xanh", "Ba màu có khả năng như nhau"],
          answer: 2,
          explain: "Các chiếc bút có khả năng được lấy như nhau; bút xanh ít nhất ($3$ chiếc) nên khả năng lấy được bút xanh là nhỏ nhất." },
        { id: "d2q10", level: "kho", source: "SBT Ôn tập chương VIII – BT 8.14",
          q: "Một thùng kín có $50$ quả bóng cùng kích thước, mỗi quả màu trắng hoặc màu đen. Lấy ngẫu nhiên một quả. Biết hai biến cố \"lấy được bóng trắng\" và \"lấy được bóng đen\" là đồng khả năng. Số quả bóng màu đen là:",
          options: ["$50$", "$20$", "$10$", "$25$"],
          answer: 3,
          explain: "Hai biến cố đồng khả năng nên số bóng trắng bằng số bóng đen: $50 : 2 = 25$ quả." },
        { id: "d2q11", level: "kho", source: "SBT Ôn tập chương VIII – câu 3",
          q: "Hai túi I và II, mỗi túi có $4$ tấm thẻ ghi các số $1; 2; 3; 4$. Từ mỗi túi rút ngẫu nhiên một tấm thẻ. Biến cố \"Tổng hai số ghi trên hai tấm thẻ lớn hơn $8$\" là:",
          options: ["Biến cố không thể", "Biến cố ngẫu nhiên", "Biến cố chắc chắn", "Biến cố đồng khả năng"],
          answer: 0,
          explain: "Mỗi số rút được không vượt quá $4$ nên tổng hai số không vượt quá $4 + 4 = 8$. Tổng không bao giờ lớn hơn $8$: đây là biến cố không thể." }
      ],
      essay: [
        { id: "d2e1", level: "vua", source: "SGK Bài tập cuối chương VIII – BT 8.14", maxPoints: 1.5,
          q: "Một hộp có $8$ tấm thẻ như nhau ghi các số $3; 4; 5; 6; 7; 8; 9; 10$. Rút ngẫu nhiên một tấm thẻ trong hộp. Tìm xác suất để rút được tấm thẻ:<br>a) Ghi số lớn hơn $2$;<br>b) Ghi số $11$;<br>c) Ghi số $7$.",
          modelAnswer: "a) Mọi tấm thẻ đều ghi số lớn hơn $2$ nên đây là biến cố chắc chắn. Xác suất bằng $1$.<br>" +
            "b) Không có tấm thẻ nào ghi số $11$ nên đây là biến cố không thể. Xác suất bằng $0$.<br>" +
            "c) Mỗi tấm thẻ có khả năng được rút như nhau. Có $8$ biến cố đồng khả năng (rút được thẻ ghi $3$, $4$, …, $10$) và luôn xảy ra đúng một. Vậy xác suất rút được thẻ ghi số $7$ là $\\frac{1}{8}$.",
          rubric: [
            { pts: 0.5, text: "Câu a: nhận ra biến cố chắc chắn, xác suất $1$" },
            { pts: 0.5, text: "Câu b: nhận ra biến cố không thể, xác suất $0$" },
            { pts: 0.5, text: "Câu c: lập luận $8$ biến cố đồng khả năng, xác suất $\\frac{1}{8}$" }
          ] },
        { id: "d2e2", level: "kho", source: "SBT Ôn tập chương VIII – BT 8.16", maxPoints: 1.5,
          q: "Một hộp có $24$ viên bi cùng kích thước gồm bốn màu xanh, đỏ, vàng, trắng. Bạn An lấy ngẫu nhiên một viên bi. Biết bốn biến cố \"An lấy được bi xanh\", \"An lấy được bi đỏ\", \"An lấy được bi vàng\", \"An lấy được bi trắng\" là đồng khả năng.<br>a) Trong hộp có bao nhiêu viên bi mỗi màu?<br>b) Tính xác suất để An lấy được viên bi màu vàng.",
          modelAnswer: "a) Do lấy ngẫu nhiên nên mỗi viên bi có khả năng được lấy như nhau. Bốn biến cố trên đồng khả năng nên số bi xanh, đỏ, vàng, trắng bằng nhau.<br>" +
            "Mỗi màu có $24 : 4 = 6$ viên bi.<br>" +
            "b) Bốn biến cố trên đồng khả năng và luôn xảy ra đúng một trong bốn biến cố đó nên xác suất của mỗi biến cố là $\\frac{1}{4}$.<br>" +
            "Vậy xác suất An lấy được viên bi màu vàng là $\\frac{1}{4}$.",
          rubric: [
            { pts: 0.5, text: "Câu a: lập luận số bi các màu bằng nhau" },
            { pts: 0.5, text: "Câu a: tính đúng mỗi màu $6$ viên" },
            { pts: 0.5, text: "Câu b: nêu được 4 biến cố đồng khả năng luôn xảy ra đúng một, xác suất $\\frac{1}{4}$" }
          ] }
      ] },

    // ========================= ĐỀ 3 =========================
    { id: "d3", name: "Đề 3",
      mcq: [
        { id: "d3q1", level: "de", source: "mới",
          q: "Biến cố \"Sáng mai Mặt Trời mọc ở hướng đông\" là:",
          options: ["Biến cố ngẫu nhiên", "Biến cố chắc chắn", "Biến cố không thể", "Biến cố đồng khả năng"],
          answer: 1,
          explain: "Mặt Trời luôn mọc ở hướng đông nên đây là biến cố chắc chắn." },
        { id: "d3q2", level: "de", source: "mới",
          q: "Chọn ngẫu nhiên một số trong bốn số $15; 25; 35; 45$. Biến cố nào sau đây là biến cố ngẫu nhiên?",
          options: ["Số được chọn chia hết cho $5$", "Số được chọn là số lẻ", "Số được chọn chia hết cho $9$", "Số được chọn nhỏ hơn $10$"],
          answer: 2,
          explain: "Chọn được $45$ thì số đó chia hết cho $9$; chọn được số khác thì không. Vậy đây là biến cố ngẫu nhiên. \"Chia hết cho $5$\" và \"số lẻ\" là chắc chắn; \"nhỏ hơn $10$\" là không thể." },
        { id: "d3q3", level: "de", source: "mới",
          q: "Xác suất của một biến cố là một số:",
          options: ["Từ $0$ đến $1$", "Lớn hơn $1$", "Từ $-1$ đến $1$", "Từ $1$ đến $10$"],
          answer: 0,
          explain: "Xác suất của một biến cố là một số từ $0$ (biến cố không thể) đến $1$ (biến cố chắc chắn)." },
        { id: "d3q4", level: "de", source: "mới",
          q: "Một vòng quay chia thành $5$ hình quạt bằng nhau tô các màu xanh, đỏ, tím, vàng, cam. Quay một lần. Xác suất để mũi tên chỉ vào hình quạt màu đỏ là:",
          options: ["$\\frac{1}{4}$", "$\\frac{1}{2}$", "$1$", "$\\frac{1}{5}$"],
          answer: 3,
          explain: "Năm hình quạt bằng nhau nên năm biến cố \"mũi tên chỉ vào màu xanh / đỏ / tím / vàng / cam\" là đồng khả năng và luôn xảy ra đúng một. Xác suất chỉ vào màu đỏ là $\\frac{1}{5}$." },
        { id: "d3q5", level: "vua", source: "mới",
          q: "Lớp 7C có $4$ tổ, mỗi tổ có $9$ bạn. Cô giáo chọn ngẫu nhiên một bạn trong lớp làm trực nhật. Xác suất để bạn được chọn thuộc tổ $2$ là:",
          options: ["$\\frac{1}{9}$", "$\\frac{1}{4}$", "$\\frac{1}{36}$", "$\\frac{1}{2}$"],
          answer: 1,
          explain: "Bốn tổ có số bạn bằng nhau nên bốn biến cố \"bạn được chọn thuộc tổ $1$ / $2$ / $3$ / $4$\" là đồng khả năng và luôn xảy ra đúng một. Vậy xác suất cần tìm là $\\frac{1}{4}$." },
        { id: "d3q6", level: "vua", source: "SBT Ôn tập chương VIII – BT 8.12",
          q: "Một hộp có $10$ tấm thẻ như nhau ghi các số $1; 2; \\dots; 10$. Rút ngẫu nhiên một tấm thẻ. Xác suất rút được thẻ ghi số lẻ là:",
          options: ["$\\frac{1}{10}$", "$\\frac{1}{5}$", "$\\frac{1}{2}$", "$5$"],
          answer: 2,
          explain: "Từ $1$ đến $10$ có $5$ số lẻ và $5$ số chẵn nên hai biến cố \"rút được thẻ số lẻ\" và \"rút được thẻ số chẵn\" đồng khả năng, luôn xảy ra đúng một. Xác suất cần tìm là $\\frac{1}{2}$." },
        { id: "d3q7", level: "vua", source: "mới",
          q: "Một hộp có $3$ quả bóng cùng kích thước màu xanh, đỏ, vàng. Lấy ngẫu nhiên một quả. Biến cố nào sau đây có xác suất bằng $1$?",
          options: ["Lấy được quả bóng màu xanh", "Lấy được quả bóng không phải màu tím", "Lấy được quả bóng màu đỏ hoặc màu vàng", "Lấy được quả bóng màu đen"],
          answer: 1,
          explain: "Không có bóng tím nên quả lấy được luôn không phải màu tím: đây là biến cố chắc chắn, xác suất bằng $1$. \"Màu đen\" có xác suất $0$; hai biến cố còn lại là ngẫu nhiên." },
        { id: "d3q8", level: "vua", source: "mới",
          q: "Gieo một con xúc xắc cân đối. Hai biến cố nào sau đây là đồng khả năng?",
          options: [
            "\"Số chấm là số chẵn\" và \"Số chấm là số lẻ\"",
            "\"Xuất hiện mặt $1$ chấm\" và \"Số chấm lớn hơn $1$\"",
            "\"Số chấm nhỏ hơn $3$\" và \"Số chấm lớn hơn $2$\"",
            "\"Xuất hiện mặt $6$ chấm\" và \"Số chấm là số nguyên tố\""
          ],
          answer: 0,
          explain: "Có $3$ mặt chẵn ($2; 4; 6$) và $3$ mặt lẻ ($1; 3; 5$) nên hai biến cố này đồng khả năng. Các cặp còn lại ứng với số mặt khác nhau ($1$ và $5$; $2$ và $4$; $1$ và $3$) nên không đồng khả năng." },
        { id: "d3q9", level: "vua", source: "mới",
          q: "Một thùng có $30$ quả bóng cùng kích thước ghi các số $1; 2; \\dots; 30$. Lấy ngẫu nhiên một quả. Xác suất để quả bóng lấy được ghi số có chữ số tận cùng là $0$ bằng:",
          options: ["$\\frac{1}{30}$", "$\\frac{1}{3}$", "$\\frac{1}{10}$", "$\\frac{1}{9}$"],
          answer: 2,
          explain: "Chia $30$ số theo chữ số tận cùng $0; 1; \\dots; 9$ được $10$ nhóm, mỗi nhóm $3$ số. Mười biến cố \"lấy được số tận cùng là $0$\", …, \"tận cùng là $9$\" đồng khả năng và luôn xảy ra đúng một, nên xác suất cần tìm là $\\frac{1}{10}$." },
        { id: "d3q10", level: "kho", source: "mới",
          q: "Một hộp có $21$ tấm thẻ như nhau ghi các số $1; 2; \\dots; 21$. Rút ngẫu nhiên một tấm thẻ. Xác suất rút được thẻ ghi số chia cho $3$ dư $1$ là:",
          options: ["$\\frac{1}{3}$", "$7$", "$\\frac{1}{21}$", "$\\frac{1}{7}$"],
          answer: 0,
          explain: "Chia $21$ số theo số dư khi chia cho $3$: dư $0$ ($3; 6; \\dots; 21$), dư $1$ ($1; 4; \\dots; 19$), dư $2$ ($2; 5; \\dots; 20$), mỗi nhóm $7$ số. Ba biến cố tương ứng đồng khả năng và luôn xảy ra đúng một nên xác suất cần tìm là $\\frac{1}{3}$." },
        { id: "d3q11", level: "kho", source: "SBT Ôn tập chương VIII – BT 8.14",
          q: "Một hộp có $12$ quả bóng cùng kích thước, mỗi quả màu đỏ hoặc màu xanh; biết lấy được bóng đỏ và lấy được bóng xanh là hai biến cố đồng khả năng. Ngân bỏ thêm vào hộp $6$ quả bóng vàng cùng kích thước. Lấy ngẫu nhiên một quả, xác suất lấy được bóng vàng là:",
          options: ["$\\frac{1}{2}$", "$\\frac{1}{6}$", "$\\frac{1}{18}$", "$\\frac{1}{3}$"],
          answer: 3,
          explain: "Ban đầu số bóng đỏ bằng số bóng xanh: mỗi màu $12 : 2 = 6$ quả. Sau khi thêm, hộp có $6$ đỏ, $6$ xanh, $6$ vàng. Ba biến cố \"lấy được bóng đỏ / xanh / vàng\" đồng khả năng và luôn xảy ra đúng một nên xác suất lấy được bóng vàng là $\\frac{1}{3}$." }
      ],
      essay: [
        { id: "d3e1", level: "vua", source: "SGK Bài tập cuối chương VIII – BT 8.15", maxPoints: 1.5,
          q: "Một tấm bìa hình tròn được chia thành $6$ hình quạt bằng nhau ghi các số $1; 2; 3; 4; 5; 6$, gắn vào trục quay có mũi tên ở tâm. Bạn Hà quay tấm bìa. Nếu mũi tên dừng ở hình quạt ghi số $1$ hoặc $2$ thì Hà được $10$ điểm; số $3$ hoặc $4$ thì được $20$ điểm; số $5$ hoặc $6$ thì được $50$ điểm. Xét các biến cố:<br>A: \"Hà được $10$ điểm\"; B: \"Hà được $20$ điểm\"; C: \"Hà được $50$ điểm\".<br>a) Các biến cố A, B, C có đồng khả năng không? Vì sao?<br>b) Tìm xác suất của các biến cố A, B, C.<br>c) Tìm xác suất của biến cố \"Hà được $30$ điểm\".",
          modelAnswer: "a) Sáu hình quạt bằng nhau nên mũi tên có khả năng dừng ở mỗi hình quạt như nhau. Mỗi biến cố A, B, C ứng với đúng $2$ hình quạt nên A, B, C là đồng khả năng.<br>" +
            "b) Mỗi lần quay luôn xảy ra đúng một trong ba biến cố A, B, C. Vậy xác suất của mỗi biến cố A, B, C đều bằng $\\frac{1}{3}$.<br>" +
            "c) Hà chỉ có thể được $10$, $20$ hoặc $50$ điểm nên \"Hà được $30$ điểm\" là biến cố không thể, xác suất bằng $0$.",
          rubric: [
            { pts: 0.5, text: "Câu a: giải thích mỗi biến cố ứng với $2$ hình quạt bằng nhau, kết luận đồng khả năng" },
            { pts: 0.5, text: "Câu b: nêu luôn xảy ra đúng một biến cố, mỗi xác suất bằng $\\frac{1}{3}$" },
            { pts: 0.5, text: "Câu c: nhận ra biến cố không thể, xác suất $0$" }
          ] },
        { id: "d3e2", level: "kho", source: "SBT Ôn tập chương VIII – BT 8.16", maxPoints: 1.5,
          q: "Túi của Bình có $15$ viên bi cùng kích thước gồm $5$ viên đỏ, $5$ viên xanh và $5$ viên vàng.<br>a) Lấy ngẫu nhiên một viên bi. Tính xác suất để lấy được viên bi màu đỏ.<br>b) Bình bỏ thêm vào túi một số viên bi màu tím (cùng kích thước) sao cho bốn biến cố \"lấy được bi đỏ\", \"lấy được bi xanh\", \"lấy được bi vàng\", \"lấy được bi tím\" là đồng khả năng. Hỏi Bình đã bỏ thêm bao nhiêu viên bi tím? Khi đó xác suất lấy được viên bi màu đỏ là bao nhiêu?",
          modelAnswer: "a) Số bi đỏ, xanh, vàng bằng nhau nên ba biến cố \"lấy được bi đỏ / xanh / vàng\" đồng khả năng và luôn xảy ra đúng một. Xác suất lấy được bi đỏ là $\\frac{1}{3}$.<br>" +
            "b) Bốn biến cố đồng khả năng nên số bi của bốn màu bằng nhau. Do đó số bi tím bằng số bi đỏ, tức Bình đã bỏ thêm $5$ viên bi tím.<br>" +
            "Khi đó luôn xảy ra đúng một trong bốn biến cố đồng khả năng nên xác suất lấy được bi đỏ là $\\frac{1}{4}$.",
          rubric: [
            { pts: 0.5, text: "Câu a: lập luận ba biến cố đồng khả năng, xác suất $\\frac{1}{3}$" },
            { pts: 0.5, text: "Câu b: lập luận số bi các màu bằng nhau, tìm đúng $5$ viên bi tím" },
            { pts: 0.5, text: "Câu b: xác suất lấy được bi đỏ lúc sau bằng $\\frac{1}{4}$, có giải thích" }
          ] }
      ] }
  ]
});
