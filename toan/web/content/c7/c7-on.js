registerLesson({
  id: "c7-on",
  chapter: 7,
  kind: "review",
  title: "Ôn tập chương VII",
  sgkPages: [22, 46],
  sbtPages: [35, 36],
  objectives: [
    "Viết được biểu thức đại số biểu thị một đại lượng; tính giá trị của biểu thức đại số",
    "Thu gọn, sắp xếp đa thức một biến; tìm bậc, hệ số cao nhất, hệ số tự do; kiểm tra một số có là nghiệm của đa thức hay không",
    "Thực hiện thành thạo phép cộng, trừ, nhân đa thức một biến",
    "Thực hiện phép chia đa thức một biến (chia hết và chia có dư)"
  ],

  theory: [
    {
      heading: "1. Biểu thức đại số (Bài 24)",
      html: "<ul>" +
        "<li><b>Biểu thức đại số</b> gồm các số và chữ (biến) nối với nhau bởi các phép toán cộng, trừ, nhân, chia, nâng lên luỹ thừa. Ví dụ: $2(a + b)$, $x^2 - 3y$.</li>" +
        "<li>Quy ước viết gọn: $2 \\cdot x$ viết là $2x$; $x \\cdot y$ viết là $xy$; $1x$ viết là $x$; $-1x$ viết là $-x$.</li>" +
        "<li><b>Giá trị của biểu thức đại số</b>: thay mỗi biến bằng giá trị đã cho rồi thực hiện các phép tính (chú ý dấu ngoặc khi thay số âm).</li>" +
        "</ul>"
    },
    {
      heading: "2. Đa thức một biến (Bài 25)",
      html: "<ul>" +
        "<li><b>Đơn thức một biến</b> là biểu thức dạng $ax^n$ ($a$ là số, $n \\in \\mathbb{N}$). Nếu $a \\ne 0$ thì $n$ là <b>bậc</b> của đơn thức; số khác $0$ là đơn thức bậc $0$.</li>" +
        "<li><b>Đa thức một biến</b> là tổng của những đơn thức của cùng một biến. Biểu thức có biến ở mẫu (như $\\frac{1}{x}$) <i>không</i> là đa thức.</li>" +
        "<li><b>Thu gọn</b>: cộng các hạng tử cùng bậc; <b>sắp xếp</b> theo luỹ thừa giảm (hoặc tăng) của biến.</li>" +
        "<li>Với đa thức thu gọn: <b>bậc</b> là số mũ cao nhất; <b>hệ số cao nhất</b> là hệ số của hạng tử bậc cao nhất; <b>hệ số tự do</b> là hạng tử bậc $0$. Số $0$ là <b>đa thức không</b>, không có bậc.</li>" +
        "<li><b>Nghiệm</b>: $x = a$ là nghiệm của $P(x)$ nếu $P(a) = 0$. Một đa thức (khác đa thức không) có thể có $1$, $2$, … nghiệm hoặc không có nghiệm.</li>" +
        "</ul>"
    },
    {
      heading: "3. Cộng, trừ đa thức một biến (Bài 26)",
      html: "<ul>" +
        "<li><b>Cách 1 (hàng ngang)</b>: bỏ dấu ngoặc (trước ngoặc có dấu \"$-$\" thì đổi dấu mọi hạng tử trong ngoặc), nhóm các hạng tử cùng bậc rồi thu gọn.</li>" +
        "<li><b>Cách 2 (cột dọc)</b>: sắp xếp hai đa thức cùng theo luỹ thừa giảm, đặt các hạng tử cùng bậc thẳng cột rồi cộng (trừ) theo cột.</li>" +
        "<li>Phép cộng đa thức có tính giao hoán, kết hợp. Nếu $A + B = C$ thì $B = C - A$; nếu $A - C = D$ thì $C = A - D$.</li>" +
        "</ul>"
    },
    {
      heading: "4. Nhân đa thức một biến (Bài 27)",
      html: "<ul>" +
        "<li><b>Nhân đơn thức với đơn thức</b>: $ax^m \\cdot bx^n = ab\\,x^{m+n}$.</li>" +
        "<li><b>Nhân đơn thức với đa thức</b>: nhân đơn thức với từng hạng tử của đa thức rồi cộng các kết quả.</li>" +
        "<li><b>Nhân đa thức với đa thức</b>: nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia, cộng các kết quả rồi thu gọn.</li>" +
        "</ul>"
    },
    {
      heading: "5. Chia đa thức một biến (Bài 28)",
      html: "<ul>" +
        "<li><b>Chia đơn thức cho đơn thức</b>: $ax^m : bx^n = \\frac{a}{b}x^{m-n}$ ($b \\ne 0$, $m \\ge n$).</li>" +
        "<li><b>Chia đa thức cho đơn thức</b>: chia từng hạng tử của đa thức cho đơn thức rồi cộng các kết quả. Phép chia hết khi mọi hạng tử đều chia hết, tức bậc của đơn thức chia không lớn hơn số mũ nhỏ nhất của biến trong đa thức bị chia.</li>" +
        "<li><b>Chia đa thức cho đa thức</b>: sắp xếp theo luỹ thừa giảm, đặt phép chia như chia số; lặp lại: chia hạng tử bậc cao nhất của đa thức bị chia (hoặc dư tạm) cho hạng tử bậc cao nhất của đa thức chia.</li>" +
        "<li><b>Chia có dư</b>: $A = B \\cdot Q + R$, trong đó $R = 0$ hoặc bậc của $R$ nhỏ hơn bậc của $B$. Nếu $R = 0$ ta nói $A$ chia hết cho $B$.</li>" +
        "<li>Nếu $P(x) = (x - a) \\cdot Q(x)$ thì $P(a) = 0 \\cdot Q(a) = 0$, nên $x = a$ là một nghiệm của $P(x)$.</li>" +
        "</ul>"
    }
  ],

  skills: [
    "<b>Tìm bậc, hệ số</b>: luôn <i>thu gọn</i> đa thức trước. Ví dụ $x^4 + 2x^3 - x^4$ có bậc $3$ chứ không phải $4$.",
    "<b>Kiểm tra nghiệm</b>: thay số vào và tính. Mẹo với $F(x) = ax^2 + bx + c$: nếu $a + b + c = 0$ thì $x = 1$ là nghiệm; nếu $a - b + c = 0$ thì $x = -1$ là nghiệm.",
    "<b>Trừ đa thức</b>: khi bỏ ngoặc có dấu \"$-$\" phía trước phải đổi dấu <i>tất cả</i> hạng tử trong ngoặc, không chỉ hạng tử đầu.",
    "<b>Nhân đa thức</b>: đếm số tích riêng (đa thức $2$ hạng tử nhân đa thức $3$ hạng tử cho $6$ tích) để không bỏ sót, rồi mới thu gọn.",
    "<b>Chia đa thức</b>: nhớ điền \"chỗ trống\" cho các bậc bị khuyết (ví dụ viết $4x^3 + 0x^2 - 7x + 3$) để đặt cột thẳng. Thử lại bằng cách nhân thương với đa thức chia (cộng dư).",
    "<b>Bậc của tổng</b>: nếu $f$ có bậc lớn hơn $g$ thì $f + g$ có cùng bậc với $f$. Nếu hai đa thức cùng bậc thì hạng tử bậc cao nhất có thể triệt tiêu, bậc của tổng có thể giảm.",
    "<b>Lỗi hay gặp</b>: $x^2 \\cdot x^3 = x^5$ (cộng số mũ), không phải $x^6$; $-x^2$ tại $x = -3$ bằng $-9$, không phải $9$."
  ],

  examples: [
    {
      q: "Cho $P(x) = 2x^3 - 5x + x^2 - 3x^3 + 4 + 5x$. Thu gọn, sắp xếp $P(x)$ theo luỹ thừa giảm của biến; tìm bậc, hệ số cao nhất, hệ số tự do. Hỏi $x = 2$ có là nghiệm của $P(x)$ không?",
      solution: "$P(x) = (2x^3 - 3x^3) + x^2 + (-5x + 5x) + 4 = -x^3 + x^2 + 4$.<br>" +
        "Bậc $3$; hệ số cao nhất $-1$; hệ số tự do $4$.<br>" +
        "$P(2) = -8 + 4 + 4 = 0$ nên $x = 2$ là một nghiệm của $P(x)$."
    },
    {
      q: "Tính $(x - 2)(3x^2 + x - 1)$.",
      solution: "$(x - 2)(3x^2 + x - 1) = x \\cdot (3x^2 + x - 1) - 2 \\cdot (3x^2 + x - 1)$<br>" +
        "$= 3x^3 + x^2 - x - 6x^2 - 2x + 2$<br>" +
        "$= 3x^3 - 5x^2 - 3x + 2$."
    },
    {
      q: "Thực hiện phép chia $(6x^3 - 7x^2 - 2x + 2) : (2x - 1)$.",
      solution: "Bước 1: $6x^3 : 2x = 3x^2$; $\\ 3x^2(2x - 1) = 6x^3 - 3x^2$; dư tạm $-4x^2 - 2x + 2$.<br>" +
        "Bước 2: $-4x^2 : 2x = -2x$; $\\ -2x(2x - 1) = -4x^2 + 2x$; dư tạm $-4x + 2$.<br>" +
        "Bước 3: $-4x : 2x = -2$; $\\ -2(2x - 1) = -4x + 2$; dư $0$.<br>" +
        "Vậy $(6x^3 - 7x^2 - 2x + 2) : (2x - 1) = 3x^2 - 2x - 2$."
    }
  ],

  sets: [
    // ========================= ĐỀ 1 =========================
    { id: "d1", name: "Đề 1",
      mcq: [
        { id: "d1q1", level: "de", source: "SBT Ôn tập chương VII – câu 1",
          q: "Biểu thức nào sau đây <b>không</b> là đa thức một biến?",
          options: ["$\\sqrt{5}$", "$-2x$", "$x^2 + \\frac{3}{x}$", "$\\frac{x}{\\sqrt{3}} + 2$"],
          answer: 2,
          explain: "$\\frac{3}{x}$ có biến ở mẫu nên $x^2 + \\frac{3}{x}$ không là đa thức. $\\sqrt{5}$ là đa thức bậc $0$; $\\frac{x}{\\sqrt{3}} + 2 = \\frac{1}{\\sqrt{3}}x + 2$ là đa thức bậc $1$." },
        { id: "d1q2", level: "de", source: "SBT Ôn tập chương VII – câu 2",
          q: "Cho đa thức $G(x) = 5x^3 - 3x^2 + 7x$. Hệ số cao nhất và hệ số tự do của $G(x)$ lần lượt là:",
          options: ["$5$ và $0$", "$0$ và $5$", "$5$ và $7$", "$7$ và $5$"],
          answer: 0,
          explain: "Hạng tử bậc cao nhất là $5x^3$ nên hệ số cao nhất là $5$. $G(x)$ không có hạng tử bậc $0$ nên hệ số tự do là $0$." },
        { id: "d1q3", level: "de", source: "mới",
          q: "Biểu thức đại số biểu thị \"tổng của bình phương số $a$ và ba lần số $b$\" là:",
          options: ["$(a + 3b)^2$", "$a^2 + 3b$", "$2a + 3b$", "$a^2 + b^3$"],
          answer: 1,
          explain: "Bình phương của $a$ là $a^2$; ba lần $b$ là $3b$. Tổng là $a^2 + 3b$." },
        { id: "d1q4", level: "de", source: "mới",
          q: "Giá trị của đa thức $2x^2 - 3x + 1$ tại $x = -1$ là:",
          options: ["$0$", "$2$", "$-4$", "$6$"],
          answer: 3,
          explain: "$2 \\cdot (-1)^2 - 3 \\cdot (-1) + 1 = 2 + 3 + 1 = 6$." },
        { id: "d1q5", level: "vua", source: "SBT Ôn tập chương VII – BT 7.34",
          q: "Bậc của đa thức $x^4 + 3x^2 - x^4 + 2x^3 - 5$ là:",
          options: ["$4$", "$3$", "$2$", "$5$"],
          answer: 1,
          explain: "Thu gọn: $x^4 - x^4 = 0$ nên đa thức là $2x^3 + 3x^2 - 5$, có bậc $3$." },
        { id: "d1q6", level: "vua", source: "SBT Ôn tập chương VII – câu 4",
          q: "Cho đa thức $P(x) = x^2 + 4x - 5$. Khẳng định nào sau đây đúng?",
          options: ["$P(x)$ chỉ có một nghiệm là $x = 1$", "$P(x)$ không có nghiệm", "$x = 1$ và $x = -5$ là hai nghiệm của $P(x)$", "$P(x)$ chỉ có một nghiệm là $x = -5$"],
          answer: 2,
          explain: "$P(1) = 1 + 4 - 5 = 0$ và $P(-5) = 25 - 20 - 5 = 0$ nên cả $x = 1$ và $x = -5$ đều là nghiệm của $P(x)$." },
        { id: "d1q7", level: "vua", source: "mới",
          q: "Kết quả của phép cộng $(3x^2 - 2x + 1) + (x^2 + 5x - 4)$ là:",
          options: ["$4x^2 - 7x + 5$", "$2x^2 + 3x - 3$", "$4x^2 + 3x + 5$", "$4x^2 + 3x - 3$"],
          answer: 3,
          explain: "$(3x^2 + x^2) + (-2x + 5x) + (1 - 4) = 4x^2 + 3x - 3$." },
        { id: "d1q8", level: "vua", source: "mới",
          q: "Kết quả của phép nhân $2x(3x^2 - x + 4)$ là:",
          options: ["$6x^3 - 2x^2 + 8x$", "$6x^3 - x + 4$", "$6x^2 - 2x + 8$", "$6x^3 + 2x^2 + 8x$"],
          answer: 0,
          explain: "$2x \\cdot 3x^2 = 6x^3$; $\\ 2x \\cdot (-x) = -2x^2$; $\\ 2x \\cdot 4 = 8x$. Vậy kết quả là $6x^3 - 2x^2 + 8x$." },
        { id: "d1q9", level: "vua", source: "mới",
          q: "Kết quả của phép chia $(6x^4 - 9x^3 + 3x^2) : 3x^2$ là:",
          options: ["$2x^2 - 3x$", "$2x^2 - 3x + 3$", "$2x^2 - 3x + 1$", "$3x^2 - 6x + 1$"],
          answer: 2,
          explain: "Chia từng hạng tử: $6x^4 : 3x^2 = 2x^2$; $\\ -9x^3 : 3x^2 = -3x$; $\\ 3x^2 : 3x^2 = 1$. Kết quả $2x^2 - 3x + 1$." },
        { id: "d1q10", level: "kho", source: "mới",
          q: "Kết quả của phép nhân $(x + 2)(x - 3)$ là:",
          options: ["$x^2 - 6$", "$x^2 - x - 6$", "$x^2 + x - 6$", "$x^2 - 5x - 6$"],
          answer: 1,
          explain: "$(x + 2)(x - 3) = x^2 - 3x + 2x - 6 = x^2 - x - 6$." },
        { id: "d1q11", level: "kho", source: "SBT Ôn tập chương VII – câu 5",
          q: "Phép chia đa thức $3x^6 - x^5 + 2x^4$ cho đơn thức $2x^{3n - 2}$ (với $n \\in \\mathbb{N}$, $1 \\le n \\le 4$) là phép chia hết. Giá trị <b>lớn nhất</b> của $n$ là:",
          options: ["$n = 1$", "$n = 3$", "$n = 4$", "$n = 2$"],
          answer: 3,
          explain: "Phép chia hết khi mọi hạng tử chia hết cho $2x^{3n-2}$, tức $3n - 2 \\le 4$ (số mũ nhỏ nhất của $x$ trong đa thức bị chia là $4$). Suy ra $n \\le 2$. Với $n = 2$: chia cho $2x^4$ được $\\frac{3}{2}x^2 - \\frac{1}{2}x + 1$. Vậy $n$ lớn nhất là $2$." }
      ],
      essay: [
        { id: "d1e1", level: "vua", source: "SGK tr.46 – BT 7.42", maxPoints: 1.5,
          q: "Một hãng taxi quy định giá cước: $1$ km đầu tiên giá $10\\,000$ đồng; tiếp theo cứ mỗi kilômét giá $12\\,000$ đồng. Một người thuê xe đi $x$ km ($x > 1$).<br>a) Viết biểu thức biểu thị số tiền $T(x)$ người đó phải trả. Chứng tỏ $T(x)$ là một đa thức; tìm bậc, hệ số cao nhất và hệ số tự do.<br>b) Tính $T(8)$ và cho biết giá trị đó nói lên điều gì.",
          modelAnswer: "a) Số kilômét sau kilômét đầu tiên là $x - 1$. Số tiền phải trả:<br>" +
            "$T(x) = 10\\,000 + 12\\,000(x - 1) = 10\\,000 + 12\\,000x - 12\\,000 = 12\\,000x - 2\\,000$ (đồng).<br>" +
            "$T(x)$ là tổng của các đơn thức của biến $x$ nên là một đa thức; bậc $1$, hệ số cao nhất $12\\,000$, hệ số tự do $-2\\,000$.<br>" +
            "b) $T(8) = 12\\,000 \\cdot 8 - 2\\,000 = 94\\,000$.<br>" +
            "Nghĩa là: đi taxi $8$ km thì phải trả $94\\,000$ đồng.",
          rubric: [
            { pts: 0.5, text: "Lập đúng biểu thức và thu gọn $T(x) = 12\\,000x - 2\\,000$" },
            { pts: 0.5, text: "Kết luận là đa thức; bậc $1$, hệ số cao nhất $12\\,000$, hệ số tự do $-2\\,000$" },
            { pts: 0.5, text: "Tính đúng $T(8) = 94\\,000$ và nêu ý nghĩa (đi $8$ km trả $94\\,000$ đồng)" }
          ] },
        { id: "d1e2", level: "kho", source: "SGK tr.46 – BT 7.44", maxPoints: 1.5,
          q: "Cho đa thức $A = x^4 - x^3 + 3x - 3$.<br>a) Tìm đa thức $B$ sao cho $A + B = 2x^3 - x + 4$.<br>b) Tìm đa thức $P$ sao cho $A = (x - 1) \\cdot P$.",
          modelAnswer: "a) $B = (2x^3 - x + 4) - A = (2x^3 - x + 4) - (x^4 - x^3 + 3x - 3)$<br>" +
            "$= 2x^3 - x + 4 - x^4 + x^3 - 3x + 3$<br>" +
            "$= -x^4 + 3x^3 - 4x + 7$.<br>" +
            "b) $P = A : (x - 1)$. Thực hiện phép chia:<br>" +
            "$x^4 : x = x^3$; $\\ x^3(x - 1) = x^4 - x^3$; dư tạm $3x - 3$.<br>" +
            "$3x : x = 3$; $\\ 3(x - 1) = 3x - 3$; dư $0$.<br>" +
            "Vậy $P = x^3 + 3$. Thử lại: $(x - 1)(x^3 + 3) = x^4 + 3x - x^3 - 3 = A$ ✓.",
          rubric: [
            { pts: 0.25, text: "Câu a: viết được $B = (2x^3 - x + 4) - A$" },
            { pts: 0.5, text: "Câu a: bỏ ngoặc, thu gọn đúng $B = -x^4 + 3x^3 - 4x + 7$" },
            { pts: 0.5, text: "Câu b: thực hiện đúng phép chia $A : (x - 1)$" },
            { pts: 0.25, text: "Câu b: kết quả $P = x^3 + 3$" }
          ] }
      ] },

    // ========================= ĐỀ 2 =========================
    { id: "d2", name: "Đề 2",
      mcq: [
        { id: "d2q1", level: "de", source: "mới",
          q: "Bậc của đơn thức $-7x^5$ là:",
          options: ["$-7$", "$5$", "$7$", "$-5$"],
          answer: 1,
          explain: "Đơn thức $ax^n$ với $a \\ne 0$ có bậc là $n$. Vậy $-7x^5$ có bậc $5$ ($-7$ là hệ số)." },
        { id: "d2q2", level: "de", source: "mới",
          q: "Biểu thức đại số biểu thị chu vi của hình chữ nhật có chiều dài $a$ và chiều rộng $b$ (cùng đơn vị đo) là:",
          options: ["$a + b$", "$ab$", "$2ab$", "$2(a + b)$"],
          answer: 3,
          explain: "Chu vi hình chữ nhật bằng hai lần tổng chiều dài và chiều rộng: $2(a + b)$. Còn $ab$ là diện tích." },
        { id: "d2q3", level: "de", source: "SBT Ôn tập chương VII – câu 2",
          q: "Hệ số cao nhất và hệ số tự do của đa thức $-3x^4 + x^2 - 2x + 8$ lần lượt là:",
          options: ["$-3$ và $8$", "$3$ và $8$", "$8$ và $-3$", "$-3$ và $-2$"],
          answer: 0,
          explain: "Hạng tử bậc cao nhất là $-3x^4$ nên hệ số cao nhất là $-3$ (giữ cả dấu). Hệ số tự do là $8$." },
        { id: "d2q4", level: "de", source: "mới",
          q: "Nghiệm của đa thức $2x - 6$ là:",
          options: ["$x = -3$", "$x = 6$", "$x = 3$", "$x = -6$"],
          answer: 2,
          explain: "$2x - 6 = 0$ khi $2x = 6$, tức $x = 3$. Thử lại: $2 \\cdot 3 - 6 = 0$ ✓." },
        { id: "d2q5", level: "vua", source: "SBT Ôn tập chương VII – câu 3",
          q: "Cho hai đa thức $f(x)$ và $g(x)$ khác đa thức không, có tổng $f(x) + g(x)$ khác đa thức không. Trường hợp nào thì bậc của $f(x) + g(x)$ <b>chắc chắn</b> bằng bậc của $f(x)$?",
          options: ["$f(x)$ và $g(x)$ có cùng bậc", "$f(x)$ có bậc lớn hơn bậc của $g(x)$", "$g(x)$ có bậc lớn hơn bậc của $f(x)$", "Không có trường hợp nào"],
          answer: 1,
          explain: "Nếu bậc của $f$ lớn hơn bậc của $g$ thì hạng tử bậc cao nhất của $f$ không bị triệt tiêu nên tổng có cùng bậc với $f$. Nếu cùng bậc thì có thể triệt tiêu (ví dụ $(x^2 + 1) + (-x^2 + x) = x + 1$); nếu $g$ có bậc lớn hơn thì tổng có bậc của $g$." },
        { id: "d2q6", level: "vua", source: "mới",
          q: "Kết quả của phép trừ $(5x^3 - 2x^2 + x) - (3x^3 + x^2 - 4x)$ là:",
          options: ["$2x^3 - 3x^2 + 5x$", "$2x^3 - x^2 - 3x$", "$8x^3 - x^2 - 3x$", "$2x^3 - 3x^2 - 3x$"],
          answer: 0,
          explain: "$5x^3 - 2x^2 + x - 3x^3 - x^2 + 4x = 2x^3 - 3x^2 + 5x$. Chú ý đổi dấu tất cả hạng tử trong ngoặc thứ hai." },
        { id: "d2q7", level: "vua", source: "SBT Ôn tập chương VII – BT 7.34",
          q: "Thu gọn đa thức $3x^2 - 5x + x^3 - 3x^2 + 2$ và sắp xếp theo luỹ thừa giảm của biến, ta được:",
          options: ["$x^3 + 6x^2 - 5x + 2$", "$x^3 - 5x$", "$x^3 - 5x - 2$", "$x^3 - 5x + 2$"],
          answer: 3,
          explain: "$3x^2 - 3x^2 = 0$ nên đa thức thu gọn là $x^3 - 5x + 2$." },
        { id: "d2q8", level: "vua", source: "SBT Ôn tập chương VII – BT 7.39",
          q: "Kết quả của phép nhân $(2x - 1)(x^2 + 3x - 2)$ là:",
          options: ["$2x^3 + 6x^2 - 4x$", "$2x^3 + 5x^2 - 7x - 2$", "$2x^3 + 5x^2 - 7x + 2$", "$2x^3 + 7x^2 - x + 2$"],
          answer: 2,
          explain: "$2x(x^2 + 3x - 2) - (x^2 + 3x - 2) = 2x^3 + 6x^2 - 4x - x^2 - 3x + 2 = 2x^3 + 5x^2 - 7x + 2$." },
        { id: "d2q9", level: "vua", source: "mới",
          q: "Kết quả của phép chia $(x^2 - 5x + 6) : (x - 2)$ là:",
          options: ["$x - 3$", "$x + 3$", "$x - 7$", "$x + 7$"],
          answer: 0,
          explain: "$x^2 : x = x$; $\\ x(x - 2) = x^2 - 2x$; dư tạm $-3x + 6$. Tiếp: $-3x : x = -3$; $\\ -3(x - 2) = -3x + 6$; dư $0$. Thương là $x - 3$." },
        { id: "d2q10", level: "kho", source: "SGK tr.46 – BT 7.43",
          q: "Đa thức bậc hai $3x^2 - 7x + 4$ có một nghiệm là:",
          options: ["$x = -1$", "$x = 4$", "$x = -4$", "$x = 1$"],
          answer: 3,
          explain: "Tổng các hệ số $3 + (-7) + 4 = 0$ nên $x = 1$ là nghiệm: $3 - 7 + 4 = 0$. Thử các số khác: tại $x = -1$ được $14$; tại $x = 4$ được $24$; tại $x = -4$ được $80$." },
        { id: "d2q11", level: "kho", source: "mới",
          q: "Biết đa thức $P(x) = x^2 + mx - 6$ có một nghiệm là $x = 2$. Giá trị của $m$ là:",
          options: ["$-1$", "$1$", "$5$", "$-5$"],
          answer: 1,
          explain: "$P(2) = 4 + 2m - 6 = 2m - 2 = 0$ nên $m = 1$. Khi đó $P(x) = x^2 + x - 6$ và $P(2) = 4 + 2 - 6 = 0$ ✓." }
      ],
      essay: [
        { id: "d2e1", level: "vua", source: "SBT Ôn tập chương VII – BT 7.35", maxPoints: 1.5,
          q: "Cho hai đa thức $f(x) = 3x^4 - 2x^3 + x - 4$ và $g(x) = -3x^4 + 2x^3 + x^2 + 2x - 6$.<br>a) Tính $h(x) = f(x) + g(x)$.<br>b) Trong các số $-5;\\ -2;\\ 0;\\ 2$, số nào là nghiệm của $h(x)$?",
          modelAnswer: "a) $h(x) = (3x^4 - 3x^4) + (-2x^3 + 2x^3) + x^2 + (x + 2x) + (-4 - 6)$<br>" +
            "$= x^2 + 3x - 10$.<br>" +
            "b) $h(-5) = 25 - 15 - 10 = 0$;<br>" +
            "$h(-2) = 4 - 6 - 10 = -12 \\ne 0$;<br>" +
            "$h(0) = -10 \\ne 0$;<br>" +
            "$h(2) = 4 + 6 - 10 = 0$.<br>" +
            "Vậy $-5$ và $2$ là nghiệm của $h(x)$.",
          rubric: [
            { pts: 0.75, text: "Câu a: nhóm đúng các hạng tử cùng bậc, được $h(x) = x^2 + 3x - 10$" },
            { pts: 0.5, text: "Câu b: tính đúng giá trị của $h(x)$ tại bốn số đã cho" },
            { pts: 0.25, text: "Câu b: kết luận $-5$ và $2$ là nghiệm" }
          ] },
        { id: "d2e2", level: "kho", source: "SBT Ôn tập chương VII – BT 7.39", maxPoints: 1.5,
          q: "Thực hiện phép tính: $\\left[(4x^3 + x^2 - 10x + 5) - (x^2 - 3x + 2)\\right] : (2x - 1)$.",
          modelAnswer: "Tính trong ngoặc vuông:<br>" +
            "$(4x^3 + x^2 - 10x + 5) - (x^2 - 3x + 2) = 4x^3 + x^2 - 10x + 5 - x^2 + 3x - 2 = 4x^3 - 7x + 3$.<br>" +
            "Chia $(4x^3 + 0x^2 - 7x + 3) : (2x - 1)$:<br>" +
            "$4x^3 : 2x = 2x^2$; $\\ 2x^2(2x - 1) = 4x^3 - 2x^2$; dư tạm $2x^2 - 7x + 3$.<br>" +
            "$2x^2 : 2x = x$; $\\ x(2x - 1) = 2x^2 - x$; dư tạm $-6x + 3$.<br>" +
            "$-6x : 2x = -3$; $\\ -3(2x - 1) = -6x + 3$; dư $0$.<br>" +
            "Vậy kết quả là $2x^2 + x - 3$.",
          rubric: [
            { pts: 0.5, text: "Thực hiện đúng phép trừ trong ngoặc, được $4x^3 - 7x + 3$" },
            { pts: 0.75, text: "Đặt và thực hiện đúng các bước chia cho $2x - 1$ (dư $0$)" },
            { pts: 0.25, text: "Kết quả đúng $2x^2 + x - 3$" }
          ] }
      ] },

    // ========================= ĐỀ 3 =========================
    { id: "d3", name: "Đề 3",
      mcq: [
        { id: "d3q1", level: "de", source: "mới",
          q: "Biểu thức đại số biểu thị diện tích của hình vuông có cạnh $a + 1$ (cm) là:",
          options: ["$(a + 1)^2$", "$a^2 + 1$", "$4(a + 1)$", "$2(a + 1)$"],
          answer: 0,
          explain: "Diện tích hình vuông bằng cạnh nhân cạnh: $(a + 1) \\cdot (a + 1) = (a + 1)^2$. Còn $4(a + 1)$ là chu vi." },
        { id: "d3q2", level: "de", source: "mới",
          q: "Giá trị của biểu thức $3x - 2y$ tại $x = 2$, $y = -1$ là:",
          options: ["$4$", "$6$", "$8$", "$-8$"],
          answer: 2,
          explain: "$3 \\cdot 2 - 2 \\cdot (-1) = 6 + 2 = 8$." },
        { id: "d3q3", level: "de", source: "mới",
          q: "Bậc của đa thức $5 - 2x^3 + x$ là:",
          options: ["$5$", "$3$", "$1$", "$-2$"],
          answer: 1,
          explain: "Sắp xếp: $-2x^3 + x + 5$. Số mũ cao nhất của $x$ là $3$ nên đa thức có bậc $3$." },
        { id: "d3q4", level: "de", source: "mới",
          q: "Đa thức $7$ (đa thức chỉ gồm một số) có bậc là:",
          options: ["$0$", "$1$", "$7$", "Không có bậc"],
          answer: 0,
          explain: "Mỗi số khác $0$ là một đa thức bậc $0$. Chỉ có đa thức không (số $0$) là không có bậc." },
        { id: "d3q5", level: "vua", source: "mới",
          q: "$x = -2$ là nghiệm của đa thức nào sau đây?",
          options: ["$x^2 - x - 2$", "$2x - 4$", "$x^2 + 4$", "$x^2 + x - 2$"],
          answer: 3,
          explain: "Thay $x = -2$: $x^2 + x - 2 = 4 - 2 - 2 = 0$ ✓. Các đa thức còn lại cho giá trị $4$; $-8$; $8$, khác $0$." },
        { id: "d3q6", level: "vua", source: "SGK tr.46 – BT 7.44",
          q: "Cho $A = 2x^2 - x + 3$. Đa thức $B$ thoả mãn $A + B = x^2 + 4x$ là:",
          options: ["$3x^2 + 3x + 3$", "$-x^2 + 5x - 3$", "$x^2 + 5x - 3$", "$-x^2 + 3x + 3$"],
          answer: 1,
          explain: "$B = (x^2 + 4x) - (2x^2 - x + 3) = x^2 + 4x - 2x^2 + x - 3 = -x^2 + 5x - 3$." },
        { id: "d3q7", level: "vua", source: "mới",
          q: "Kết quả của phép nhân $-3x^2(2x^3 - x + 5)$ là:",
          options: ["$-6x^5 - 3x^3 - 15x^2$", "$-6x^6 + 3x^3 - 15x^2$", "$-6x^5 + 3x^3 - 15x^2$", "$-6x^5 + 3x^3 + 5$"],
          answer: 2,
          explain: "$-3x^2 \\cdot 2x^3 = -6x^5$; $\\ -3x^2 \\cdot (-x) = 3x^3$; $\\ -3x^2 \\cdot 5 = -15x^2$." },
        { id: "d3q8", level: "vua", source: "mới",
          q: "Hệ số của $x^2$ trong đa thức tích $(3x^2 - 2x)(x + 4)$ là:",
          options: ["$12$", "$-2$", "$14$", "$10$"],
          answer: 3,
          explain: "$(3x^2 - 2x)(x + 4) = 3x^3 + 12x^2 - 2x^2 - 8x = 3x^3 + 10x^2 - 8x$. Hệ số của $x^2$ là $10$." },
        { id: "d3q9", level: "vua", source: "mới",
          q: "Chia đa thức $2x^3 - x^2 + 3x - 1$ cho đa thức $x^2 + 1$, ta được:",
          options: ["Thương $2x - 1$, dư $x$", "Thương $2x + 1$, dư $x$", "Thương $2x - 1$, dư $-x$", "Thương $2x - 1$, dư $3x$"],
          answer: 0,
          explain: "$2x^3 : x^2 = 2x$; $\\ 2x(x^2 + 1) = 2x^3 + 2x$; dư tạm $-x^2 + x - 1$. Tiếp: $-x^2 : x^2 = -1$; $\\ -1 \\cdot (x^2 + 1) = -x^2 - 1$; dư $x$. Thử lại: $(x^2 + 1)(2x - 1) + x = 2x^3 - x^2 + 3x - 1$ ✓." },
        { id: "d3q10", level: "kho", source: "SGK tr.46 – BT 7.46",
          q: "Khẳng định nào sau đây đúng?",
          options: ["Không thể viết $x^3 - 2$ thành tổng của hai đa thức bậc bốn", "Có thể viết $x^3 - 2$ thành tổng của hai đa thức bậc hai", "Tổng của hai đa thức bậc bốn luôn là đa thức bậc bốn", "Có thể viết $x^3 - 2$ thành tổng của hai đa thức bậc năm"],
          answer: 3,
          explain: "Ví dụ $x^3 - 2 = (x^5 + x^3) + (-x^5 - 2)$: hai đa thức bậc năm. Tương tự $x^3 - 2 = (x^4 + x^3) + (-x^4 - 2)$ nên khẳng định đầu sai; tổng hai đa thức bậc hai có bậc không quá $2$ nên không bằng $x^3 - 2$; và ví dụ trên cho thấy tổng hai đa thức bậc bốn có thể có bậc nhỏ hơn $4$." },
        { id: "d3q11", level: "kho", source: "SBT Ôn tập chương VII – BT 7.40",
          q: "Rút gọn biểu thức $(x - 1)(x + 2) - (x + 1)(x - 2)$ ta được:",
          options: ["$-2x$", "$0$", "$2x$", "$2x - 4$"],
          answer: 2,
          explain: "$(x - 1)(x + 2) = x^2 + x - 2$; $\\ (x + 1)(x - 2) = x^2 - x - 2$. Hiệu: $(x^2 + x - 2) - (x^2 - x - 2) = 2x$." }
      ],
      essay: [
        { id: "d3e1", level: "vua", source: "SGK tr.46 – BT 7.43", maxPoints: 1.5,
          q: "Cho đa thức bậc hai $F(x) = ax^2 + bx + c$, trong đó $a, b, c$ là những số với $a \\ne 0$.<br>a) Cho biết $a - b + c = 0$. Giải thích tại sao $x = -1$ là một nghiệm của $F(x)$.<br>b) Áp dụng, hãy tìm một nghiệm của đa thức $4x^2 + 3x - 1$.",
          modelAnswer: "a) Thay $x = -1$: $F(-1) = a \\cdot (-1)^2 + b \\cdot (-1) + c = a - b + c$.<br>" +
            "Vì $a - b + c = 0$ nên $F(-1) = 0$, do đó $x = -1$ là một nghiệm của $F(x)$.<br>" +
            "b) Đa thức $4x^2 + 3x - 1$ có $a = 4$, $b = 3$, $c = -1$; $\\ a - b + c = 4 - 3 - 1 = 0$.<br>" +
            "Theo câu a, $x = -1$ là một nghiệm. Kiểm tra: $4 \\cdot 1 - 3 - 1 = 0$ ✓.",
          rubric: [
            { pts: 0.5, text: "Câu a: tính đúng $F(-1) = a - b + c$" },
            { pts: 0.25, text: "Câu a: kết luận $F(-1) = 0$ nên $x = -1$ là nghiệm" },
            { pts: 0.5, text: "Câu b: xác định $a, b, c$ và kiểm tra $a - b + c = 0$" },
            { pts: 0.25, text: "Câu b: kết luận nghiệm $x = -1$" }
          ] },
        { id: "d3e2", level: "kho", source: "SBT Ôn tập chương VII – BT 7.37", maxPoints: 1.5,
          q: "Cho hai đa thức $P(x) = x^3 - 2x^2 + 3x - 1$ và $Q(x) = -x^3 + 2x^2 + x + 5$.<br>a) Tính $S(x) = P(x) + Q(x)$. Tìm bậc, hệ số cao nhất và hệ số tự do của $S(x)$.<br>b) Tìm nghiệm của $S(x)$.",
          modelAnswer: "a) $S(x) = (x^3 - x^3) + (-2x^2 + 2x^2) + (3x + x) + (-1 + 5) = 4x + 4$.<br>" +
            "$S(x)$ có bậc $1$, hệ số cao nhất $4$, hệ số tự do $4$.<br>" +
            "b) $S(x) = 0$ khi $4x + 4 = 0$, tức $4x = -4$, $x = -1$.<br>" +
            "Vậy nghiệm của $S(x)$ là $x = -1$ (thử lại: $4 \\cdot (-1) + 4 = 0$ ✓).",
          rubric: [
            { pts: 0.5, text: "Câu a: tính đúng $S(x) = 4x + 4$" },
            { pts: 0.5, text: "Câu a: bậc $1$, hệ số cao nhất $4$, hệ số tự do $4$" },
            { pts: 0.5, text: "Câu b: giải $4x + 4 = 0$ được nghiệm $x = -1$" }
          ] }
      ] }
  ]
});
