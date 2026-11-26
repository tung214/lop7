registerLesson({
  id: "c7-lt1",
  chapter: 7,
  kind: "review",
  title: "Luyện tập chung (Bài 24–26)",
  sgkPages: [34, 35],
  sbtPages: [19, 28],
  objectives: [
    "Viết biểu thức đại số biểu thị một đại lượng; tính giá trị của biểu thức đại số",
    "Thu gọn, sắp xếp đa thức một biến; xác định bậc, hệ số cao nhất, hệ số tự do, hệ số của một lũy thừa",
    "Tính giá trị của đa thức; kiểm tra một số có là nghiệm của đa thức hay không",
    "Cộng, trừ hai (ba) đa thức một biến; tìm đa thức chưa biết trong một tổng, hiệu",
    "Vận dụng đa thức để giải bài toán thực tế"
  ],

  theory: [
    { heading: "1. Biểu thức đại số",
      html: "Biểu thức đại số gồm các số, các chữ (biến) nối với nhau bởi các phép toán cộng, trừ, nhân, chia, nâng lên lũy thừa. Ví dụ: $2a^2b - 3ab$, $105 - \\left(x + \\frac{2}{3}y\\right)$.<br>" +
            "Muốn tính giá trị của biểu thức đại số tại những giá trị cho trước của các biến, ta thay giá trị đó vào biểu thức rồi thực hiện các phép tính (chú ý dấu ngoặc khi thay số âm)." },
    { heading: "2. Đa thức một biến",
      html: "<ul><li><b>Đơn thức một biến</b> có dạng $a x^n$ ($a$ là số, $n \\in \\mathbb{N}$). <b>Đa thức một biến</b> là tổng của những đơn thức của cùng một biến.</li>" +
            "<li><b>Thu gọn</b>: cộng các hạng tử có cùng số mũ của biến. <b>Sắp xếp</b>: viết các hạng tử theo lũy thừa giảm (hoặc tăng) của biến.</li>" +
            "<li>Với đa thức đã thu gọn: <b>bậc</b> là số mũ cao nhất của biến (hạng tử có hệ số khác $0$); <b>hệ số cao nhất</b> là hệ số của hạng tử có bậc cao nhất; <b>hệ số tự do</b> là hạng tử không chứa biến.</li>" +
            "<li>$x = a$ là <b>nghiệm</b> của $P(x)$ nếu $P(a) = 0$.</li></ul>" },
    { heading: "3. Cộng, trừ đa thức một biến",
      html: "Cách 1: bỏ dấu ngoặc (dấu trừ trước ngoặc thì đổi dấu <b>mọi</b> hạng tử trong ngoặc), nhóm các hạng tử cùng bậc rồi thu gọn.<br>" +
            "Cách 2: sắp xếp hai đa thức cùng theo lũy thừa giảm, đặt tính cột dọc sao cho các hạng tử cùng bậc thẳng cột (để trống chỗ hạng tử bị khuyết).<br>" +
            "Nếu $P(x) = R(x) + Q(x)$ thì $R(x) = P(x) - Q(x)$; nếu $H(x) - Q(x) = M(x)$ thì $Q(x) = H(x) - M(x)$." }
  ],

  skills: [
    "Luôn <b>thu gọn trước</b> rồi mới nói bậc, hệ số: ví dụ $4x^5 - 2x^3 - 4x^5 + 1$ có bậc $3$ chứ không phải bậc $5$.",
    "Hệ số tự do là hệ số của hạng tử bậc $0$ (hạng tử không chứa biến), kể cả dấu: $x^2 - 5x - 7$ có hệ số tự do $-7$. Nếu không có hạng tử tự do thì hệ số tự do bằng $0$ và $x = 0$ là một nghiệm.",
    "Tính giá trị tại số âm: đặt số âm trong ngoặc, $(-2)^3 = -8$, $(-2)^2 = 4$. Có thể lập bảng giá trị như SGK Ví dụ 2 để thử nhiều số một lúc.",
    "Khi trừ đa thức, lỗi hay gặp nhất là chỉ đổi dấu hạng tử đầu tiên trong ngoặc. Hãy viết rõ bước bỏ ngoặc.",
    "Kiểm tra nhanh kết quả cộng, trừ: thay $x = 1$ vào hai vế (tổng các hệ số phải khớp).",
    "Bài toán thực tế: gọi biến có đơn vị, viết đa thức theo đúng ý nghĩa; nghiệm của đa thức thường là thời điểm (hoặc giá trị) làm cho hai đại lượng bằng nhau."
  ],

  examples: [
    { q: "Ba bạn mua sách cũ đồng giá $x$ đồng một cuốn: bạn thứ nhất mua $4$ cuốn, bạn thứ hai $7$ cuốn, bạn thứ ba $9$ cuốn. Viết đa thức biểu thị tổng số tiền và tính tổng số tiền khi $x = 25\\,000$.",
      solution: "Tổng số tiền: $T(x) = 4x + 7x + 9x = (4 + 7 + 9)x = 20x$ (đồng).<br>" +
                "Khi $x = 25\\,000$: $T(25\\,000) = 20\\cdot 25\\,000 = 500\\,000$ (đồng)." },
    { q: "Cho $F(x) = x^3 - 3x^2 + x + 1$ và $G(x) = x^2 - 2x + 1$. Tìm $H(x) = F(x) + G(x)$ và tìm các nghiệm của $H(x)$ trong tập hợp $\\{-2; -1; 0; 1; 2\\}$.",
      solution: "$H(x) = x^3 + (-3x^2 + x^2) + (x - 2x) + (1 + 1) = x^3 - 2x^2 - x + 2$.<br>" +
                "$H(-2) = -8 - 8 + 2 + 2 = -12$; $H(-1) = -1 - 2 + 1 + 2 = 0$; $H(0) = 2$; $H(1) = 1 - 2 - 1 + 2 = 0$; $H(2) = 8 - 8 - 2 + 2 = 0$.<br>" +
                "Vậy trong tập hợp đã cho, $H(x)$ có các nghiệm $x = -1$; $x = 1$; $x = 2$." },
    { q: "Cho $H(x) = x^4 - 3x^3 - x + 1$. Tìm đa thức $Q(x)$ sao cho $H(x) - Q(x) = -2x^3$.",
      solution: "Ta có $Q(x) = H(x) - (-2x^3) = x^4 - 3x^3 - x + 1 + 2x^3 = x^4 - x^3 - x + 1$.<br>" +
                "Thử lại: $H(x) - Q(x) = (x^4 - 3x^3 - x + 1) - (x^4 - x^3 - x + 1) = -2x^3$." }
  ],

  sets: [
    /* ======================= ĐỀ 1 ======================= */
    { id: "d1", name: "Đề 1",
      mcq: [
        { id: "d1q1", level: "de", source: "SBT Bài 24 – BT 7.1",
          q: "Biểu thức đại số biểu thị tổng các bình phương của hai số $a$ và $b$ là",
          options: ["$a^2 + b^2$", "$(a + b)^2$", "$2a + 2b$", "$a^2 - b^2$"],
          answer: 0,
          explain: "Bình phương của $a$ là $a^2$, của $b$ là $b^2$; tổng của chúng là $a^2 + b^2$. Còn $(a + b)^2$ là bình phương của tổng." },
        { id: "d1q2", level: "de", source: "SBT Bài 24 – BT 7.4",
          q: "Giá trị của biểu thức $2a^2b - 3ab$ tại $a = -1$, $b = 2$ là",
          options: ["$-2$", "$10$", "$2$", "$-10$"],
          answer: 1,
          explain: "$2\\cdot(-1)^2\\cdot 2 - 3\\cdot(-1)\\cdot 2 = 4 + 6 = 10$." },
        { id: "d1q3", level: "de", source: "SBT Bài 25 – BT 7.7",
          q: "Biểu thức nào sau đây là đa thức một biến?",
          options: ["$\\frac{1}{x} + 2$", "$\\sqrt{x} + 1$", "$(1 - \\sqrt{2})x^3 + 2$", "$x^2 + y$"],
          answer: 2,
          explain: "$(1 - \\sqrt{2})x^3 + 2$ là tổng của hai đơn thức của biến $x$ (hệ số $1 - \\sqrt{2}$ là một số). Biểu thức $\\frac{1}{x}$, $\\sqrt{x}$ không phải đơn thức; $x^2 + y$ có hai biến." },
        { id: "d1q4", level: "de", source: "mới",
          q: "Bậc của đa thức $5x^3 - 2x^4 + x - 7$ là",
          options: ["$3$", "$5$", "$1$", "$4$"],
          answer: 3,
          explain: "Đa thức đã thu gọn, hạng tử có số mũ cao nhất là $-2x^4$ nên đa thức có bậc $4$." },
        { id: "d1q5", level: "vua", source: "SBT Bài 25 – BT 7.8",
          q: "Thu gọn và sắp xếp đa thức $F(x) = -2 + 4x^5 - 2x^3 - 4x^5 + 3x + 3$ theo lũy thừa giảm của biến, ta được",
          options: ["$8x^5 - 2x^3 + 3x + 1$", "$-2x^3 + 3x + 5$", "$-2x^3 + 3x + 1$", "$2x^3 + 3x + 1$"],
          answer: 2,
          explain: "$F(x) = (4x^5 - 4x^5) - 2x^3 + 3x + (-2 + 3) = -2x^3 + 3x + 1$." },
        { id: "d1q6", level: "vua", source: "SGK tr.35 – BT 7.18",
          q: "Gọi $A$ là tổng các đơn thức $2x^6;\\ -5x^3;\\ -3x^5;\\ x^3;\\ \\frac{3}{5}x^2;\\ -\\frac{1}{2}x^2;\\ 8;\\ -3x$. Hệ số của $x^2$ trong đa thức $A$ (đã thu gọn) là",
          options: ["$\\frac{11}{10}$", "$-\\frac{1}{10}$", "$\\frac{3}{5}$", "$\\frac{1}{10}$"],
          answer: 3,
          explain: "Các hạng tử chứa $x^2$: $\\frac{3}{5}x^2 - \\frac{1}{2}x^2 = \\left(\\frac{6}{10} - \\frac{5}{10}\\right)x^2 = \\frac{1}{10}x^2$. Cả đa thức: $A = 2x^6 - 3x^5 - 4x^3 + \\frac{1}{10}x^2 - 3x + 8$." },
        { id: "d1q7", level: "vua", source: "SBT Bài 25 – BT 7.9",
          q: "Số nào sau đây là nghiệm của đa thức $F(x) = x^3 + 2x^2 + x$?",
          options: ["$-1$", "$-2$", "$1$", "$2$"],
          answer: 0,
          explain: "$F(-1) = -1 + 2 - 1 = 0$. Còn $F(-2) = -8 + 8 - 2 = -2$; $F(1) = 4$; $F(2) = 18$." },
        { id: "d1q8", level: "vua", source: "SGK tr.35 – BT 7.21",
          q: "Cho $P = -5x^4 + 3x^3 + 7x^2 + x - 3$ và $Q = 5x^4 - 4x^3 - x^2 + 3x + 3$. Bậc của đa thức $P + Q$ là",
          options: ["$4$", "$3$", "$8$", "$2$"],
          answer: 1,
          explain: "$P + Q = (-5x^4 + 5x^4) + (3x^3 - 4x^3) + (7x^2 - x^2) + (x + 3x) + (-3 + 3) = -x^3 + 6x^2 + 4x$. Hạng tử bậc $4$ triệt tiêu nên $P + Q$ có bậc $3$." },
        { id: "d1q9", level: "vua", source: "SGK tr.35 – BT 7.20",
          q: "Nhiệt độ $x\\ ^\\circ\\mathrm{C}$ đổi sang độ F theo công thức $T(x) = 1{,}8x + 32$. Nhiệt độ $35\\ ^\\circ\\mathrm{C}$ tương ứng với",
          options: ["$63\\ ^\\circ\\mathrm{F}$", "$85\\ ^\\circ\\mathrm{F}$", "$105\\ ^\\circ\\mathrm{F}$", "$95\\ ^\\circ\\mathrm{F}$"],
          answer: 3,
          explain: "$T(35) = 1{,}8\\cdot 35 + 32 = 63 + 32 = 95\\ (^\\circ\\mathrm{F})$. (Quên cộng $32$ sẽ ra $63$.)" },
        { id: "d1q10", level: "kho", source: "SBT Bài 25 – BT 7.10",
          q: "Đa thức $P(x)$ bậc $3$, khuyết hạng tử bậc hai, có hệ số cao nhất là $4$, hệ số tự do là $0$ và nhận $x = \\frac{1}{2}$ làm nghiệm. Đa thức $P(x)$ là",
          options: ["$4x^3 - x$", "$4x^3 + x$", "$4x^3 - 2x$", "$4x^3 - x^2$"],
          answer: 0,
          explain: "$P(x) = 4x^3 + bx$. Vì $P\\left(\\frac{1}{2}\\right) = 4\\cdot\\frac{1}{8} + \\frac{b}{2} = \\frac{1}{2} + \\frac{b}{2} = 0$ nên $b = -1$. Vậy $P(x) = 4x^3 - x$. ($4x^3 - x^2$ không khuyết hạng tử bậc hai.)" },
        { id: "d1q11", level: "kho", source: "SBT Bài 26 – BT 7.16",
          q: "Cho $H(x) = x^4 - 3x^3 - x + 1$. Đa thức $Q(x)$ thỏa mãn $H(x) - Q(x) = -2x^3$ là",
          options: ["$x^4 - 5x^3 - x + 1$", "$x^4 - x^3 - x + 1$", "$-x^4 + x^3 + x - 1$", "$x^4 - x^3 + x + 1$"],
          answer: 1,
          explain: "$Q(x) = H(x) - (-2x^3) = x^4 - 3x^3 - x + 1 + 2x^3 = x^4 - x^3 - x + 1$. ($x^4 - 5x^3 - x + 1$ là $H(x) + (-2x^3)$, nhầm dấu.)" }
      ],
      essay: [
        { id: "d1e1", level: "vua", source: "SGK tr.35 – BT 7.18", maxPoints: 1.5,
          q: "Gọi $A(x)$ là tổng của các đơn thức: $3x^4;\\ -2x^2;\\ 5;\\ -x^4;\\ \\frac{1}{2}x^3;\\ 4x^2;\\ -x;\\ \\frac{3}{2}x^3$.<br>a) Thu gọn và sắp xếp $A(x)$ theo lũy thừa giảm của biến.<br>b) Tìm bậc, hệ số cao nhất và hệ số tự do của $A(x)$.<br>c) Tính $A(-1)$.",
          modelAnswer: "a) $A(x) = (3x^4 - x^4) + \\left(\\frac{1}{2}x^3 + \\frac{3}{2}x^3\\right) + (-2x^2 + 4x^2) - x + 5 = 2x^4 + 2x^3 + 2x^2 - x + 5$.<br>" +
                       "b) $A(x)$ có bậc $4$, hệ số cao nhất là $2$, hệ số tự do là $5$.<br>" +
                       "c) $A(-1) = 2\\cdot(-1)^4 + 2\\cdot(-1)^3 + 2\\cdot(-1)^2 - (-1) + 5 = 2 - 2 + 2 + 1 + 5 = 8$.",
          rubric: [
            { pts: 0.75, text: "a) Nhóm đúng các hạng tử cùng bậc, thu gọn và sắp xếp đúng $A(x) = 2x^4 + 2x^3 + 2x^2 - x + 5$." },
            { pts: 0.5, text: "b) Nêu đúng bậc $4$, hệ số cao nhất $2$, hệ số tự do $5$." },
            { pts: 0.25, text: "c) Tính đúng $A(-1) = 8$." }
          ] },
        { id: "d1e2", level: "kho", source: "SGK tr.35 – BT 7.21", maxPoints: 1.5,
          q: "Cho hai đa thức $P(x) = 2x^3 - x^2 + 4x - 5$ và $Q(x) = -2x^3 + 3x^2 - x + 5$.<br>a) Tính $P(x) + Q(x)$ và $P(x) - Q(x)$. Xác định bậc của mỗi đa thức thu được.<br>b) Trong các số $-2;\\ -\\frac{3}{2};\\ 0;\\ 1$, số nào là nghiệm của $P(x) + Q(x)$?",
          modelAnswer: "a) $P(x) + Q(x) = (2x^3 - 2x^3) + (-x^2 + 3x^2) + (4x - x) + (-5 + 5) = 2x^2 + 3x$, có bậc $2$.<br>" +
                       "$P(x) - Q(x) = 2x^3 - x^2 + 4x - 5 + 2x^3 - 3x^2 + x - 5 = 4x^3 - 4x^2 + 5x - 10$, có bậc $3$.<br>" +
                       "b) Đặt $S(x) = 2x^2 + 3x$. Ta có $S(-2) = 8 - 6 = 2$; $S\\left(-\\frac{3}{2}\\right) = 2\\cdot\\frac{9}{4} - \\frac{9}{2} = 0$; $S(0) = 0$; $S(1) = 5$.<br>" +
                       "Vậy $x = -\\frac{3}{2}$ và $x = 0$ là nghiệm của $P(x) + Q(x)$.",
          rubric: [
            { pts: 0.5, text: "Tính đúng $P(x) + Q(x) = 2x^2 + 3x$." },
            { pts: 0.5, text: "Tính đúng $P(x) - Q(x) = 4x^3 - 4x^2 + 5x - 10$ (đổi dấu đủ các hạng tử của $Q$)." },
            { pts: 0.25, text: "Nêu đúng bậc: $P + Q$ bậc $2$, $P - Q$ bậc $3$." },
            { pts: 0.25, text: "b) Tính giá trị và kết luận đúng hai nghiệm $-\\frac{3}{2}$ và $0$." }
          ] }
      ] },

    /* ======================= ĐỀ 2 ======================= */
    { id: "d2", name: "Đề 2",
      mcq: [
        { id: "d2q1", level: "de", source: "SBT Bài 24 – BT 7.3",
          q: "Các biến trong biểu thức đại số $3x^2y - 5xz$ là",
          options: ["$x, y$", "$x, z$", "$x, y, z$", "$3, x, y, z$"],
          answer: 2,
          explain: "Biểu thức chứa các chữ $x$, $y$, $z$; các số $3$, $5$ không phải là biến." },
        { id: "d2q2", level: "de", source: "SBT Bài 24 – BT 7.2",
          q: "Biểu thức đại số biểu thị thể tích hình hộp chữ nhật có chiều dài $a$, chiều rộng $b$ và chiều cao $a + b$ là",
          options: ["$ab(a + b)$", "$ab + (a + b)$", "$2ab(a + b)$", "$a + b + (a + b)$"],
          answer: 0,
          explain: "Thể tích hình hộp chữ nhật bằng dài nhân rộng nhân cao: $a\\cdot b\\cdot(a + b) = ab(a + b)$." },
        { id: "d2q3", level: "de", source: "mới",
          q: "Hệ số tự do của đa thức $-3x^4 + x^2 - 2x + 6$ là",
          options: ["$-3$", "$6$", "$-2$", "$1$"],
          answer: 1,
          explain: "Hệ số tự do là hệ số của hạng tử không chứa biến, bằng $6$. ($-3$ là hệ số cao nhất.)" },
        { id: "d2q4", level: "de", source: "mới",
          q: "Đa thức nào sau đây là đa thức bậc hai?",
          options: ["$5 - 2x^2 + x$", "$x^3 - 2x^2$", "$2x + 1$", "$x^4 - x^2$"],
          answer: 0,
          explain: "$5 - 2x^2 + x$ có số mũ cao nhất của biến là $2$. Các đa thức còn lại có bậc $3$, $1$, $4$." },
        { id: "d2q5", level: "vua", source: "SBT Bài 25 – BT 7.8",
          q: "Thu gọn đa thức $G(x) = -5x^3 + 4 - 3x + 4x^3 + x^2 + 6x - 3$. Hệ số cao nhất và hệ số tự do của $G(x)$ lần lượt là",
          options: ["$-5$ và $4$", "$1$ và $-1$", "$-1$ và $4$", "$-1$ và $1$"],
          answer: 3,
          explain: "$G(x) = (-5x^3 + 4x^3) + x^2 + (-3x + 6x) + (4 - 3) = -x^3 + x^2 + 3x + 1$. Hệ số cao nhất $-1$, hệ số tự do $1$." },
        { id: "d2q6", level: "vua", source: "SBT Bài 24 – BT 7.4",
          q: "Giá trị của biểu thức $xy(x + y) - (x^2 + y^2)$ tại $x = 0{,}5$ và $y = -1{,}5$ là",
          options: ["$1{,}75$", "$-1{,}75$", "$-3{,}25$", "$3{,}25$"],
          answer: 1,
          explain: "$xy = -0{,}75$; $x + y = -1$ nên $xy(x + y) = 0{,}75$. $x^2 + y^2 = 0{,}25 + 2{,}25 = 2{,}5$. Giá trị: $0{,}75 - 2{,}5 = -1{,}75$." },
        { id: "d2q7", level: "vua", source: "SBT Bài 26 – BT 7.15",
          q: "Cho $A(x) = x^4 - 5x^3 + x^2 + 5x - \\frac{1}{3}$ và $B(x) = x^4 - 2x^3 + x^2 - 5x - \\frac{2}{3}$. Hiệu $A(x) - B(x)$ bằng",
          options: ["$-3x^3 + 10x - 1$", "$2x^4 - 7x^3 + 2x^2 - 1$", "$-3x^3 + 10x + \\frac{1}{3}$", "$-7x^3 + 10x + \\frac{1}{3}$"],
          answer: 2,
          explain: "$A - B = (x^4 - x^4) + (-5x^3 + 2x^3) + (x^2 - x^2) + (5x + 5x) + \\left(-\\frac{1}{3} + \\frac{2}{3}\\right) = -3x^3 + 10x + \\frac{1}{3}$. ($2x^4 - 7x^3 + 2x^2 - 1$ là tổng $A + B$.)" },
        { id: "d2q8", level: "vua", source: "SGK tr.34 – Ví dụ 1",
          q: "Ba bạn mua sách cũ đồng giá $x$ đồng một cuốn, lần lượt mua $4$, $7$ và $9$ cuốn. Nếu mỗi cuốn giá $25\\,000$ đồng thì tổng số tiền ba bạn phải trả là",
          options: ["$450\\,000$ đồng", "$400\\,000$ đồng", "$525\\,000$ đồng", "$500\\,000$ đồng"],
          answer: 3,
          explain: "Tổng số tiền $T(x) = 4x + 7x + 9x = 20x$. $T(25\\,000) = 20\\cdot 25\\,000 = 500\\,000$ (đồng)." },
        { id: "d2q9", level: "vua", source: "SBT Bài 25 – BT 7.12",
          q: "Hai đa thức $G(x) = x^2 - 3x + 2$ và $H(x) = x^2 + x - 6$ có một nghiệm chung là",
          options: ["$1$", "$-3$", "$3$", "$2$"],
          answer: 3,
          explain: "$G(2) = 4 - 6 + 2 = 0$ và $H(2) = 4 + 2 - 6 = 0$. Còn $G(1) = 0$ nhưng $H(1) = -4$; $H(-3) = 0$ nhưng $G(-3) = 20$; $G(3) = 2$." },
        { id: "d2q10", level: "kho", source: "SGK tr.35 – BT 7.19",
          q: "Một bể nước hình hộp chữ nhật có chiều cao : chiều rộng : chiều dài $= 1 : 2 : 3$, trong bể còn $0{,}7\\ \\mathrm{m}^3$ nước. Gọi chiều cao của bể là $x$ (m). Đa thức biểu thị số mét khối nước cần bơm thêm để bể đầy là",
          options: ["$6x^3 - 0{,}7$", "$6x - 0{,}7$", "$6x^3 + 0{,}7$", "$x^3 - 0{,}7$"],
          answer: 0,
          explain: "Chiều rộng $2x$, chiều dài $3x$, thể tích bể $x\\cdot 2x\\cdot 3x = 6x^3$. Số nước cần bơm thêm: $6x^3 - 0{,}7$ (đa thức bậc $3$)." },
        { id: "d2q11", level: "kho", source: "SBT Bài 25 – BT 7.14",
          q: "Đa thức $F(x) = x^2 + px + q$ thỏa mãn $F(a) = (a + 2)^2$ với mọi số $a$. Khi đó",
          options: ["$p = 2;\\ q = 4$", "$p = 4;\\ q = 4$", "$p = -4;\\ q = 4$", "$p = 4;\\ q = 2$"],
          answer: 1,
          explain: "Với $a = 0$: $F(0) = q = 2^2 = 4$. Với $a = -2$: $F(-2) = 4 - 2p + 4 = 0$, suy ra $p = 4$. Vậy $F(x) = x^2 + 4x + 4$." }
      ],
      essay: [
        { id: "d2e1", level: "vua", source: "SBT Bài 26 – BT 7.18", maxPoints: 1.5,
          q: "Cho các đa thức $A(x) = 3x^3 - x^2 + 2x - 5$; $B(x) = x^3 + 4x - 2$ và $C(x) = -2x^3 + x^2 + 3$. Hãy tính:<br>a) $A(x) + B(x) + C(x)$;<br>b) $A(x) - B(x) - C(x)$.",
          modelAnswer: "a) $A + B + C = (3x^3 + x^3 - 2x^3) + (-x^2 + x^2) + (2x + 4x) + (-5 - 2 + 3) = 2x^3 + 6x - 4$.<br>" +
                       "b) $A - B - C = (3x^3 - x^2 + 2x - 5) - (x^3 + 4x - 2) - (-2x^3 + x^2 + 3)$<br>" +
                       "$= 3x^3 - x^2 + 2x - 5 - x^3 - 4x + 2 + 2x^3 - x^2 - 3$<br>" +
                       "$= (3x^3 - x^3 + 2x^3) + (-x^2 - x^2) + (2x - 4x) + (-5 + 2 - 3) = 4x^3 - 2x^2 - 2x - 6$.",
          rubric: [
            { pts: 0.75, text: "a) Nhóm đúng các hạng tử cùng bậc, kết quả $2x^3 + 6x - 4$." },
            { pts: 0.25, text: "b) Bỏ ngoặc đúng, đổi dấu đủ mọi hạng tử của $B(x)$ và $C(x)$." },
            { pts: 0.5, text: "b) Kết quả đúng $4x^3 - 2x^2 - 2x - 6$." }
          ] },
        { id: "d2e2", level: "kho", source: "SGK tr.35 – BT 7.22", maxPoints: 1.5,
          q: "Một xe khách đi từ A về B với vận tốc $50$ km/h. Sau đó $30$ phút, một xe du lịch cũng đi từ A về B (cùng đường) với vận tốc $75$ km/h. Hai xe không nghỉ dọc đường.<br>a) Gọi $D(x)$, $K(x)$ lần lượt là đa thức biểu thị quãng đường xe du lịch và xe khách đi được kể từ lúc xuất phát đến khi xe du lịch đi được $x$ giờ. Tìm $D(x)$ và $K(x)$.<br>b) Chứng tỏ $x = 1$ là nghiệm của $f(x) = K(x) - D(x)$ và nêu ý nghĩa của nghiệm đó.",
          modelAnswer: "a) Xe du lịch đi $x$ giờ được $D(x) = 75x$ (km).<br>" +
                       "Xe khách xuất phát sớm hơn $30$ phút $= \\frac{1}{2}$ giờ nên đã đi $x + \\frac{1}{2}$ giờ: $K(x) = 50\\left(x + \\frac{1}{2}\\right) = 50x + 25$ (km).<br>" +
                       "b) $f(x) = K(x) - D(x) = 50x + 25 - 75x = -25x + 25$.<br>" +
                       "$f(1) = -25 + 25 = 0$ nên $x = 1$ là nghiệm của $f(x)$.<br>" +
                       "Ý nghĩa: sau khi xe du lịch đi được $1$ giờ thì quãng đường hai xe đi được bằng nhau ($75$ km), tức là xe du lịch đuổi kịp xe khách.",
          rubric: [
            { pts: 0.5, text: "a) Viết đúng $D(x) = 75x$ và $K(x) = 50x + 25$ (đổi $30$ phút $= \\frac{1}{2}$ giờ)." },
            { pts: 0.5, text: "b) Tính đúng $f(x) = -25x + 25$ và $f(1) = 0$." },
            { pts: 0.5, text: "b) Nêu đúng ý nghĩa: sau $1$ giờ xe du lịch đuổi kịp xe khách." }
          ] }
      ] },

    /* ======================= ĐỀ 3 ======================= */
    { id: "d3", name: "Đề 3",
      mcq: [
        { id: "d3q1", level: "de", source: "SBT Bài 24 – BT 7.1",
          q: "Biểu thức đại số biểu thị tổng các lập phương của hai số $x$ và $y$ là",
          options: ["$(x + y)^3$", "$x^3 + y^3$", "$3x + 3y$", "$x^3 - y^3$"],
          answer: 1,
          explain: "Lập phương của $x$ là $x^3$, của $y$ là $y^3$; tổng là $x^3 + y^3$. Còn $(x + y)^3$ là lập phương của tổng." },
        { id: "d3q2", level: "de", source: "mới",
          q: "Giá trị của đa thức $P(x) = 2x^2 - 3x + 1$ tại $x = -2$ là",
          options: ["$15$", "$3$", "$-1$", "$11$"],
          answer: 0,
          explain: "$P(-2) = 2\\cdot(-2)^2 - 3\\cdot(-2) + 1 = 8 + 6 + 1 = 15$." },
        { id: "d3q3", level: "de", source: "mới",
          q: "Hệ số cao nhất của đa thức $3x^2 - 7x^5 + x - 2$ là",
          options: ["$3$", "$-2$", "$-7$", "$7$"],
          answer: 2,
          explain: "Hạng tử có bậc cao nhất là $-7x^5$ nên hệ số cao nhất là $-7$ (giữ cả dấu)." },
        { id: "d3q4", level: "de", source: "mới",
          q: "$x = 2$ là nghiệm của đa thức nào sau đây?",
          options: ["$x + 2$", "$2x - 4$", "$x^2 + 4$", "$x - 4$"],
          answer: 1,
          explain: "Thay $x = 2$: $2\\cdot 2 - 4 = 0$. Các đa thức còn lại có giá trị $4$; $8$; $-2$." },
        { id: "d3q5", level: "vua", source: "mới",
          q: "Sắp xếp đa thức $Q(x) = 4x - 3x^3 + 5 + x^2$ theo lũy thừa giảm của biến, ta được",
          options: ["$-3x^3 + x^2 + 4x + 5$", "$5 + 4x + x^2 - 3x^3$", "$x^2 - 3x^3 + 4x + 5$", "$3x^3 + x^2 + 4x + 5$"],
          answer: 0,
          explain: "Viết các hạng tử theo số mũ giảm dần $3, 2, 1, 0$, giữ nguyên dấu: $-3x^3 + x^2 + 4x + 5$. ($5 + 4x + x^2 - 3x^3$ là sắp xếp theo lũy thừa tăng.)" },
        { id: "d3q6", level: "vua", source: "SGK tr.35 – BT 7.21",
          q: "Cho $P = -5x^4 + 3x^3 + 7x^2 + x - 3$ và $Q = 5x^4 - 4x^3 - x^2 + 3x + 3$. Giá trị của $P + Q$ tại $x = -1$ là",
          options: ["$-3$", "$11$", "$1$", "$3$"],
          answer: 3,
          explain: "$P + Q = -x^3 + 6x^2 + 4x$. Tại $x = -1$: $-(-1)^3 + 6\\cdot(-1)^2 + 4\\cdot(-1) = 1 + 6 - 4 = 3$." },
        { id: "d3q7", level: "vua", source: "SBT Bài 25 – BT 7.11",
          q: "Cho $A(x) = -x^4 + 2{,}5x^3 + 3x^2 - 4x$ và $B(x) = x^4 + \\sqrt{2}$. Khẳng định nào sau đây đúng?",
          options: ["$x = 0$ là nghiệm của $B(x)$", "$x = 0$ không là nghiệm của $A(x)$", "$x = 0$ là nghiệm của $A(x)$ nhưng không là nghiệm của $B(x)$", "$x = 1$ là nghiệm của $A(x)$"],
          answer: 2,
          explain: "$A(0) = 0$ nên $x = 0$ là nghiệm của $A(x)$; $B(0) = \\sqrt{2} \\ne 0$. Còn $A(1) = -1 + 2{,}5 + 3 - 4 = 0{,}5 \\ne 0$." },
        { id: "d3q8", level: "vua", source: "SGK tr.35 – BT 7.20",
          q: "Dùng công thức $T(x) = 1{,}8x + 32$ đổi $x\\ ^\\circ\\mathrm{C}$ sang độ F. Nhiệt độ $41\\ ^\\circ\\mathrm{F}$ tương ứng với",
          options: ["$105{,}8\\ ^\\circ\\mathrm{C}$", "$9\\ ^\\circ\\mathrm{C}$", "$50\\ ^\\circ\\mathrm{C}$", "$5\\ ^\\circ\\mathrm{C}$"],
          answer: 3,
          explain: "Cần tìm $x$ sao cho $1{,}8x + 32 = 41$, suy ra $1{,}8x = 9$, $x = 5$. Vậy $41\\ ^\\circ\\mathrm{F}$ ứng với $5\\ ^\\circ\\mathrm{C}$. ($105{,}8$ là kết quả khi thay nhầm $x = 41$.)" },
        { id: "d3q9", level: "kho", source: "SBT Bài 26 – BT 7.16",
          q: "Cho $H(x) = x^4 - 3x^3 - x + 1$. Đa thức $P(x)$ thỏa mãn $H(x) + P(x) = x^5 - 2x^2 + 2$ là",
          options: ["$x^5 + x^4 - 3x^3 - 2x^2 - x + 3$", "$x^5 - x^4 + 3x^3 - 2x^2 + x + 1$", "$-x^5 + x^4 - 3x^3 + 2x^2 - x - 1$", "$x^5 - x^4 - 3x^3 - 2x^2 + x + 1$"],
          answer: 1,
          explain: "$P(x) = (x^5 - 2x^2 + 2) - (x^4 - 3x^3 - x + 1) = x^5 - x^4 + 3x^3 - 2x^2 + x + 1$. (Phương án đầu là tổng của hai đa thức, phương án thứ ba là $H(x)$ trừ đa thức đã cho.)" },
        { id: "d3q10", level: "kho", source: "SGK tr.34 – Ví dụ 2",
          q: "Cho $F(x) = x^3 - 3x^2 + x + 1$ và $G(x) = x^2 - 2x + 1$. Trong tập hợp $\\{-3; -2; -1; 0; 1; 2; 3\\}$, các nghiệm của $F(x) + G(x)$ là",
          options: ["$-1;\\ 1;\\ 2$", "$1;\\ 2$", "$-2;\\ -1;\\ 1$", "$-1;\\ 2$"],
          answer: 0,
          explain: "$F + G = x^3 - 2x^2 - x + 2$. Thử: tại $-1$: $-1 - 2 + 1 + 2 = 0$; tại $1$: $1 - 2 - 1 + 2 = 0$; tại $2$: $8 - 8 - 2 + 2 = 0$. Các giá trị còn lại khác $0$ (tại $-3$: $-40$; $-2$: $-12$; $0$: $2$; $3$: $8$)." },
        { id: "d3q11", level: "kho", source: "SBT Bài 26 – BT 7.19",
          q: "Biết $x = 2$ là nghiệm của $A(x)$ và $B(2) = -3$. Đặt $S(x) = A(x) + B(x)$, $T(x) = A(x) - B(x)$. Giá trị $S(2) - T(2)$ bằng",
          options: ["$0$", "$6$", "$-6$", "$-3$"],
          answer: 2,
          explain: "$A(2) = 0$ nên $S(2) = 0 + (-3) = -3$ và $T(2) = 0 - (-3) = 3$. Do đó $S(2) - T(2) = -3 - 3 = -6$." }
      ],
      essay: [
        { id: "d3e1", level: "vua", source: "SBT Bài 25 – BT 7.13", maxPoints: 1.5,
          q: "Người ta xây một bức tường hình hộp chữ nhật dày $0{,}25$ m, dài $8$ m và cao $x$ (m). Cứ mỗi mét khối tường cần $500$ viên gạch. Hiện đã có $600$ viên gạch.<br>a) Tìm đa thức (biến $x$) biểu thị số gạch cần mua thêm để xây tường. Xác định bậc và hệ số tự do của đa thức đó.<br>b) Nếu chỉ dùng số gạch sẵn có thì xây được bức tường cao bao nhiêu mét?",
          modelAnswer: "a) Thể tích bức tường: $0{,}25\\cdot 8\\cdot x = 2x\\ (\\mathrm{m}^3)$.<br>" +
                       "Số gạch cần dùng: $500\\cdot 2x = 1000x$ (viên). Số gạch cần mua thêm: $M(x) = 1000x - 600$ (viên).<br>" +
                       "$M(x)$ là đa thức bậc $1$, hệ số tự do là $-600$.<br>" +
                       "b) Chỉ dùng số gạch sẵn có thì không phải mua thêm: $M(x) = 0$, tức là $1000x - 600 = 0$, suy ra $x = 0{,}6$.<br>" +
                       "Vậy xây được bức tường cao $0{,}6$ m.",
          rubric: [
            { pts: 0.5, text: "a) Tính đúng thể tích $2x$ và lập được $M(x) = 1000x - 600$." },
            { pts: 0.25, text: "a) Nêu đúng bậc $1$, hệ số tự do $-600$." },
            { pts: 0.75, text: "b) Lập được $1000x - 600 = 0$ (hoặc $1000x = 600$), tìm $x = 0{,}6$ và kết luận." }
          ] },
        { id: "d3e2", level: "kho", source: "mới", maxPoints: 1.5,
          q: "Cho $M(x) = 3x^2 - 5 + x^3 - 3x^2 + 2x$ và $N(x) = -x^3 + x^2 - 2x + 4$.<br>a) Thu gọn và sắp xếp $M(x)$ theo lũy thừa giảm của biến.<br>b) Tính $M(x) + N(x)$.<br>c) Tìm nghiệm của đa thức $M(x) + N(x)$.",
          modelAnswer: "a) $M(x) = x^3 + (3x^2 - 3x^2) + 2x - 5 = x^3 + 2x - 5$.<br>" +
                       "b) $M(x) + N(x) = (x^3 - x^3) + x^2 + (2x - 2x) + (-5 + 4) = x^2 - 1$.<br>" +
                       "c) $x^2 - 1 = 0$ khi $x^2 = 1$, tức là $x = 1$ hoặc $x = -1$.<br>" +
                       "Thử lại: $1^2 - 1 = 0$; $(-1)^2 - 1 = 0$. Vậy $M(x) + N(x)$ có hai nghiệm $x = 1$ và $x = -1$.",
          rubric: [
            { pts: 0.5, text: "a) Thu gọn và sắp xếp đúng $M(x) = x^3 + 2x - 5$." },
            { pts: 0.5, text: "b) Tính đúng $M(x) + N(x) = x^2 - 1$." },
            { pts: 0.5, text: "c) Tìm đủ hai nghiệm $x = 1$ và $x = -1$ (thiếu một nghiệm được $0{,}25$ điểm)." }
          ] }
      ] }
  ]
});
