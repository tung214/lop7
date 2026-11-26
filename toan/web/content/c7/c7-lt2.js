registerLesson({
  "id": "c7-lt2",
  "chapter": 7,
  "kind": "review",
  "title": "Luyện tập chung (Bài 27–28)",
  "sgkPages": [44, 45],
  "sbtPages": [29, 34],
  "objectives": [
    "Nhân đơn thức với đa thức, nhân đa thức với đa thức; rút gọn biểu thức kết hợp phép cộng, trừ, nhân, chia đa thức",
    "Chia đa thức cho đơn thức; đặt tính chia đa thức cho đa thức (chia hết và chia có dư), viết $A = BQ + R$",
    "Tìm $x$ sau khi rút gọn; tìm tham số để phép chia là phép chia hết; giải bài toán thực tế (diện tích, thể tích)"
  ],
  "theory": [
    {
      "heading": "1. Phép nhân đa thức (Bài 27)",
      "html": "<ul><li>Nhân hai đơn thức: $(ax^m)\\cdot(bx^n) = (ab)\\,x^{m+n}$.</li><li>Nhân đơn thức với đa thức: nhân đơn thức với <b>từng</b> hạng tử của đa thức rồi cộng các tích, ví dụ $2x(3x^2 - x + 4) = 6x^3 - 2x^2 + 8x$.</li><li>Nhân đa thức với đa thức: nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích, thu gọn kết quả.</li><li>Phép nhân đa thức có tính chất giao hoán, kết hợp, phân phối đối với phép cộng.</li></ul>"
    },
    {
      "heading": "2. Phép chia đa thức (Bài 28)",
      "html": "<ul><li>Chia hai đơn thức ($m \\ge n$, $b \\ne 0$): $(ax^m) : (bx^n) = \\frac{a}{b}\\,x^{m-n}$ (quy ước $x^0 = 1$).</li><li>Chia đa thức cho đơn thức: chia <b>từng</b> hạng tử của đa thức cho đơn thức rồi cộng các kết quả.</li><li>Chia đa thức cho đa thức: sắp xếp theo luỹ thừa giảm dần rồi đặt tính chia, lặp lại “chia hạng tử bậc cao nhất – nhân – trừ” cho đến khi dư bằng $0$ hoặc có bậc nhỏ hơn bậc của đa thức chia.</li></ul>"
    },
    {
      "heading": "3. Phép chia hết và phép chia có dư",
      "html": "Chia $A$ cho $B$ ($B \\ne 0$) được thương $Q$ và dư $R$ thì $$A = B\\cdot Q + R,$$ trong đó $R = 0$ (phép chia hết) hoặc bậc của $R$ nhỏ hơn bậc của $B$. Khi chia cho đa thức bậc nhất $x - a$, dư là một <b>hằng số</b>."
    }
  ],
  "skills": [
    "Rút gọn biểu thức có nhiều phép tính: làm phép nhân, chia trước, đặt kết quả trong ngoặc, rồi mới bỏ ngoặc (chú ý đổi dấu khi trước ngoặc có dấu “−”) và cộng các hạng tử đồng dạng.",
    "Tìm $x$ trong đẳng thức chứa phép nhân đa thức: khai triển, rút gọn — thường các hạng tử bậc cao triệt tiêu, còn lại dạng $ax + b = c$.",
    "Tìm tham số để phép chia hết: đặt tính chia đến hết, được dư là biểu thức chứa tham số, rồi cho dư bằng $0$. Kiểm tra nhanh: nếu $P(x)$ chia hết cho $x - a$ thì $P(a) = 0$.",
    "Kiểm tra kết quả phép chia bằng $A = BQ + R$, hoặc thay một giá trị nhỏ như $x = 1$ vào hai vế.",
    "<b>Lỗi hay gặp:</b> quên nhân với hạng tử cuối; sai dấu khi trừ trong phép chia đặt tính; cộng số mũ khi chia (phải <b>trừ</b> số mũ); để dư có bậc chưa nhỏ hơn bậc đa thức chia."
  ],
  "examples": [
    {
      "q": "Rút gọn biểu thức $(3x - 2)(x + 4) - x(3x + 5)$.",
      "solution": "$(3x - 2)(x + 4) = 3x^2 + 12x - 2x - 8 = 3x^2 + 10x - 8$.<br>$x(3x + 5) = 3x^2 + 5x$.<br>Vậy biểu thức bằng $3x^2 + 10x - 8 - 3x^2 - 5x = 5x - 8$."
    },
    {
      "q": "Tìm thương và dư khi chia $2x^3 - 3x^2 + 4x + 8$ cho $2x + 1$.",
      "solution": "Đặt tính chia:<br>• $2x^3 : 2x = x^2$; trừ $x^2(2x + 1) = 2x^3 + x^2$ được $-4x^2 + 4x + 8$.<br>• $-4x^2 : 2x = -2x$; trừ $-2x(2x + 1) = -4x^2 - 2x$ được $6x + 8$.<br>• $6x : 2x = 3$; trừ $3(2x + 1) = 6x + 3$ được $5$.<br>Thương $x^2 - 2x + 3$, dư $5$: $2x^3 - 3x^2 + 4x + 8 = (2x + 1)(x^2 - 2x + 3) + 5$."
    },
    {
      "q": "Tìm số $b$ để $x^3 + 2x^2 + 2x + b$ chia hết cho $x - 1$.",
      "solution": "Đặt tính chia $x^3 + 2x^2 + 2x + b$ cho $x - 1$ được thương $x^2 + 3x + 5$ và dư $b + 5$.<br>Phép chia là phép chia hết khi $b + 5 = 0$, tức $b = -5$. (Kiểm tra: $(x - 1)(x^2 + 3x + 5) = x^3 + 2x^2 + 2x - 5$.)"
    }
  ],
  "sets": [
    {
      "id": "d1",
      "name": "Đề 1",
      "mcq": [
        {
          "id": "d1q1", "level": "de", "source": "mới",
          "q": "Kết quả của phép nhân $2x\\,(3x^2 - x + 4)$ là:",
          "options": ["$6x^3 - 2x^2 + 8x$", "$6x^3 - x + 4$", "$5x^3 - 2x^2 + 8x$", "$6x^2 - 2x + 8$"],
          "answer": 0,
          "explain": "Nhân $2x$ với từng hạng tử: $2x\\cdot 3x^2 = 6x^3$; $2x\\cdot(-x) = -2x^2$; $2x\\cdot 4 = 8x$. Kết quả $6x^3 - 2x^2 + 8x$."
        },
        {
          "id": "d1q2", "level": "de", "source": "SBT Bài 28 – BT 7.26",
          "q": "Kết quả của phép chia $(6x^4 - 9x^3 + 3x^2) : 3x^2$ là:",
          "options": ["$2x^2 - 3x$", "$2x^2 - 3x + 1$", "$3x^2 - 6x + 1$", "$2x^2 - 3x + 3$"],
          "answer": 1,
          "explain": "Chia từng hạng tử cho $3x^2$: $6x^4 : 3x^2 = 2x^2$; $-9x^3 : 3x^2 = -3x$; $3x^2 : 3x^2 = 1$. Kết quả $2x^2 - 3x + 1$ (đừng bỏ quên hạng tử $1$)."
        },
        {
          "id": "d1q3", "level": "de", "source": "mới",
          "q": "Tích $(x + 3)(x - 2)$ bằng:",
          "options": ["$x^2 - x - 6$", "$x^2 + 5x - 6$", "$x^2 + x + 6$", "$x^2 + x - 6$"],
          "answer": 3,
          "explain": "$(x + 3)(x - 2) = x^2 - 2x + 3x - 6 = x^2 + x - 6$."
        },
        {
          "id": "d1q4", "level": "de", "source": "mới",
          "q": "Chia đa thức $A$ cho đa thức $B$ có bậc $3$, được dư $R \\ne 0$. Khi đó bậc của $R$:",
          "options": ["bằng $3$", "lớn hơn $3$", "nhỏ hơn $3$", "bằng bậc của $A$"],
          "answer": 2,
          "explain": "Trong phép chia có dư $A = BQ + R$, đa thức dư $R$ có bậc nhỏ hơn bậc của đa thức chia $B$, nên bậc của $R$ nhỏ hơn $3$."
        },
        {
          "id": "d1q5", "level": "vua", "source": "SGK tr.45 – BT 7.36",
          "q": "Rút gọn biểu thức $(4x^3 - 6x^2) : 2x^2 + (6x^4 + 9x) : 3x - 2x(x^2 - 1)$ ta được:",
          "options": ["$4x - 6$", "$4x$", "$4x^3 + 4x$", "$2x$"],
          "answer": 1,
          "explain": "$(4x^3 - 6x^2) : 2x^2 = 2x - 3$; $(6x^4 + 9x) : 3x = 2x^3 + 3$; $2x(x^2 - 1) = 2x^3 - 2x$.<br>Biểu thức $= 2x - 3 + 2x^3 + 3 - 2x^3 + 2x = 4x$."
        },
        {
          "id": "d1q6", "level": "vua", "source": "SGK tr.45 – BT 7.38",
          "q": "Giá trị của $x$ thoả mãn $4x^2 - 4x(x - 3) = 24$ là:",
          "options": ["$x = 2$", "$x = 6$", "$x = -2$", "$x = 3$"],
          "answer": 0,
          "explain": "$4x^2 - 4x(x - 3) = 4x^2 - 4x^2 + 12x = 12x$. Từ $12x = 24$ suy ra $x = 2$."
        },
        {
          "id": "d1q7", "level": "vua", "source": "mới",
          "q": "Thương của phép chia $(2x^2 - 7x + 3) : (x - 3)$ là:",
          "options": ["$2x + 1$", "$2x - 13$", "$2x - 1$", "$x - 1$"],
          "answer": 2,
          "explain": "$2x^2 : x = 2x$; trừ $2x(x - 3) = 2x^2 - 6x$ được $-x + 3$. Tiếp: $-x : x = -1$; trừ $-1\\cdot(x - 3) = -x + 3$ được $0$. Thương $2x - 1$. Kiểm tra: $(x - 3)(2x - 1) = 2x^2 - 7x + 3$."
        },
        {
          "id": "d1q8", "level": "vua", "source": "mới",
          "q": "Chia $x^2 + 3x + 5$ cho $x + 1$ được:",
          "options": ["thương $x + 2$, dư $-3$", "thương $x + 3$, dư $2$", "thương $x + 4$, dư $1$", "thương $x + 2$, dư $3$"],
          "answer": 3,
          "explain": "$x^2 : x = x$; trừ $x(x + 1)$ được $2x + 5$. $2x : x = 2$; trừ $2(x + 1)$ được $3$. Vậy thương $x + 2$, dư $3$: $x^2 + 3x + 5 = (x + 1)(x + 2) + 3$."
        },
        {
          "id": "d1q9", "level": "vua", "source": "SGK tr.44 – Ví dụ 1",
          "q": "Một hình hộp chữ nhật có ba kích thước là $x$; $x + 1$ và $x + 3$ ($x > 0$). Thể tích của hình hộp là:",
          "options": ["$x^3 + 3x^2 + 3x$", "$x^3 + 4x^2 + 3x$", "$x^3 + 4x^2 + 3$", "$x^3 + 3x^2 + 4x$"],
          "answer": 1,
          "explain": "$V = x(x + 1)(x + 3) = x(x^2 + 3x + x + 3) = x(x^2 + 4x + 3) = x^3 + 4x^2 + 3x$."
        },
        {
          "id": "d1q10", "level": "kho", "source": "SGK tr.45 – BT 7.41",
          "q": "Số $b$ để đa thức $x^3 - 2x^2 + 3x - b$ chia hết cho $x - 2$ là:",
          "options": ["$b = 6$", "$b = -6$", "$b = 2$", "$b = 10$"],
          "answer": 0,
          "explain": "Đặt tính chia được thương $x^2 + 3$ và dư $6 - b$: $x^3 - 2x^2 + 3x - b = (x - 2)(x^2 + 3) + 6 - b$. Chia hết khi $6 - b = 0$, tức $b = 6$."
        },
        {
          "id": "d1q11", "level": "kho", "source": "SBT Bài 27 – BT 7.21",
          "q": "Biểu thức $(x - 4)(2x + 1) - 2x(x - 3) + (x + 5)$ có giá trị:",
          "options": ["bằng $2x + 1$", "bằng $-1$", "bằng $9$", "luôn bằng $1$ với mọi $x$"],
          "answer": 3,
          "explain": "$(x - 4)(2x + 1) = 2x^2 - 7x - 4$; $2x(x - 3) = 2x^2 - 6x$.<br>Biểu thức $= 2x^2 - 7x - 4 - 2x^2 + 6x + x + 5 = 1$, không phụ thuộc vào $x$."
        }
      ],
      "essay": [
        {
          "id": "d1e1", "level": "vua", "source": "SGK tr.45 – BT 7.37", "maxPoints": 1.5,
          "q": "Cho biểu thức $A = 3x(x - 2) - 2x^2(x + 1) + x(2x^2 + x + 5)$.<br>a) Rút gọn $A$.<br>b) Tính giá trị của $A$ tại $x = -2$.",
          "modelAnswer": "a) $3x(x - 2) = 3x^2 - 6x$; $2x^2(x + 1) = 2x^3 + 2x^2$; $x(2x^2 + x + 5) = 2x^3 + x^2 + 5x$.<br>$A = 3x^2 - 6x - 2x^3 - 2x^2 + 2x^3 + x^2 + 5x$<br>$= (-2x^3 + 2x^3) + (3x^2 - 2x^2 + x^2) + (-6x + 5x) = 2x^2 - x$.<br>b) Tại $x = -2$: $A = 2\\cdot(-2)^2 - (-2) = 8 + 2 = 10$.",
          "rubric": [
            { "pts": 0.5, "text": "Thực hiện đúng ba phép nhân đơn thức với đa thức." },
            { "pts": 0.5, "text": "Bỏ ngoặc đúng dấu, thu gọn được $A = 2x^2 - x$." },
            { "pts": 0.5, "text": "Thay $x = -2$, tính đúng $A = 10$." }
          ]
        },
        {
          "id": "d1e2", "level": "kho", "source": "SBT Bài 28 – BT 7.32", "maxPoints": 1.5,
          "q": "a) Đặt tính chia đa thức $2x^3 - x^2 + 3x + 4$ cho đa thức $x + 1$, chỉ ra thương và dư.<br>b) Tìm số $a$ để đa thức $2x^3 - x^2 + 3x + a$ chia hết cho $x + 1$.",
          "modelAnswer": "a) • $2x^3 : x = 2x^2$; trừ $2x^2(x + 1) = 2x^3 + 2x^2$ được $-3x^2 + 3x + 4$.<br>• $-3x^2 : x = -3x$; trừ $-3x(x + 1) = -3x^2 - 3x$ được $6x + 4$.<br>• $6x : x = 6$; trừ $6(x + 1) = 6x + 6$ được $-2$.<br>Thương $Q = 2x^2 - 3x + 6$, dư $R = -2$, tức $2x^3 - x^2 + 3x + 4 = (x + 1)(2x^2 - 3x + 6) - 2$.<br>b) Làm tương tự (chỉ khác hạng tử tự do), ta có $2x^3 - x^2 + 3x + a = (x + 1)(2x^2 - 3x + 6) + (a - 6)$.<br>Phép chia là phép chia hết khi $a - 6 = 0$, tức $a = 6$.",
          "rubric": [
            { "pts": 0.5, "text": "Đặt tính chia đúng các bước." },
            { "pts": 0.25, "text": "Kết luận đúng thương $2x^2 - 3x + 6$ và dư $-2$." },
            { "pts": 0.5, "text": "Tìm được dư của phép chia ở câu b là $a - 6$." },
            { "pts": 0.25, "text": "Cho dư bằng $0$, kết luận $a = 6$." }
          ]
        }
      ]
    },
    {
      "id": "d2",
      "name": "Đề 2",
      "mcq": [
        {
          "id": "d2q1", "level": "de", "source": "mới",
          "q": "Kết quả của phép nhân $-3x^2(2x - 5)$ là:",
          "options": ["$-6x^3 - 15x^2$", "$6x^3 - 15x^2$", "$-6x^3 + 15x^2$", "$-6x^3 + 15x$"],
          "answer": 2,
          "explain": "$-3x^2\\cdot 2x = -6x^3$ và $-3x^2\\cdot(-5) = 15x^2$. Kết quả $-6x^3 + 15x^2$."
        },
        {
          "id": "d2q2", "level": "de", "source": "SBT Bài 28 – BT 7.26",
          "q": "Kết quả của phép chia $(-8x^5 + 4x^3 - 2x^2) : (-2x^2)$ là:",
          "options": ["$4x^3 - 2x + 1$", "$4x^3 + 2x - 1$", "$-4x^3 + 2x - 1$", "$4x^3 - 2x$"],
          "answer": 0,
          "explain": "$-8x^5 : (-2x^2) = 4x^3$; $4x^3 : (-2x^2) = -2x$; $-2x^2 : (-2x^2) = 1$. Kết quả $4x^3 - 2x + 1$."
        },
        {
          "id": "d2q3", "level": "de", "source": "mới",
          "q": "Tích $(2x - 1)(x + 4)$ bằng:",
          "options": ["$2x^2 + 9x - 4$", "$2x^2 + 7x - 4$", "$2x^2 + 7x + 4$", "$2x^2 - 7x - 4$"],
          "answer": 1,
          "explain": "$(2x - 1)(x + 4) = 2x^2 + 8x - x - 4 = 2x^2 + 7x - 4$."
        },
        {
          "id": "d2q4", "level": "de", "source": "SBT Bài 28 – BT 7.25",
          "q": "Phép chia đơn thức $5x^3$ cho $x^n$ ($n \\in \\mathbb{N}$) là phép chia hết khi:",
          "options": ["$n \\ge 3$", "$n = 3$", "$n > 3$", "$n \\le 3$"],
          "answer": 3,
          "explain": "$ax^m$ chia hết cho $bx^n$ khi $m \\ge n$. Ở đây $m = 3$ nên cần $n \\le 3$ (tức $n \\in \\{0; 1; 2; 3\\}$)."
        },
        {
          "id": "d2q5", "level": "vua", "source": "SBT Bài 27 – BT 7.20",
          "q": "Tích $(x^2 - 2x + 3)(x - 1)$ bằng:",
          "options": ["$x^3 - 3x^2 + 5x - 3$", "$x^3 - 3x^2 + 5x + 3$", "$x^3 - x^2 + 5x - 3$", "$x^3 - 3x^2 + x - 3$"],
          "answer": 0,
          "explain": "$(x^2 - 2x + 3)\\cdot x = x^3 - 2x^2 + 3x$; $(x^2 - 2x + 3)\\cdot(-1) = -x^2 + 2x - 3$.<br>Cộng lại: $x^3 - 3x^2 + 5x - 3$."
        },
        {
          "id": "d2q6", "level": "vua", "source": "SGK tr.45 – BT 7.38",
          "q": "Giá trị của $x$ thoả mãn $2x(3x^2 - x + 2) - x(6x^2 - 2x + 1) = 15$ là:",
          "options": ["$x = -5$", "$x = 3$", "$x = 5$", "$x = \\frac{1}{5}$"],
          "answer": 2,
          "explain": "$2x(3x^2 - x + 2) = 6x^3 - 2x^2 + 4x$; $x(6x^2 - 2x + 1) = 6x^3 - 2x^2 + x$.<br>Hiệu bằng $3x$. Từ $3x = 15$ suy ra $x = 5$."
        },
        {
          "id": "d2q7", "level": "vua", "source": "SGK tr.45 – BT 7.39",
          "q": "Thương của phép chia $(x^3 - 3x^2 + 4) : (x - 2)$ là:",
          "options": ["$x^2 - 5x + 10$", "$x^2 + x - 2$", "$x^2 - x + 2$", "$x^2 - x - 2$"],
          "answer": 3,
          "explain": "$x^3 : x = x^2$; trừ $x^2(x - 2) = x^3 - 2x^2$ được $-x^2 + 4$ (nhớ hạng tử $0x$). $-x^2 : x = -x$; trừ $-x(x - 2) = -x^2 + 2x$ được $-2x + 4$. $-2x : x = -2$; trừ $-2(x - 2)$ được $0$. Thương $x^2 - x - 2$."
        },
        {
          "id": "d2q8", "level": "vua", "source": "SBT Bài 28 – BT 7.29",
          "q": "Chia đa thức $A$ cho $x^2 - 2$ được thương $3x + 1$ và dư $2x - 5$. Đa thức $A$ là:",
          "options": ["$3x^3 + x^2 - 6x - 2$", "$3x^3 + x^2 - 4x - 7$", "$3x^3 + x^2 + 2x - 7$", "$3x^3 - x^2 - 4x - 7$"],
          "answer": 1,
          "explain": "$A = BQ + R = (x^2 - 2)(3x + 1) + 2x - 5 = 3x^3 + x^2 - 6x - 2 + 2x - 5 = 3x^3 + x^2 - 4x - 7$."
        },
        {
          "id": "d2q9", "level": "vua", "source": "SBT Bài 28 – BT 7.28",
          "q": "Khi chia $4x^3 - x + 3$ cho $2x^2 + 1$, bạn An cho kết quả dư là $3x^2 + 1$. Không cần làm phép chia, ta biết An sai vì:",
          "options": ["dư phải có bậc nhỏ hơn $2$, nhưng $3x^2 + 1$ có bậc $2$", "phép chia này phải là phép chia hết", "dư phải có bậc lớn hơn bậc của đa thức chia", "dư phải là một số âm"],
          "answer": 0,
          "explain": "Đa thức chia $2x^2 + 1$ có bậc $2$ nên dư phải bằng $0$ hoặc có bậc nhỏ hơn $2$. Thật vậy, $4x^3 - x + 3 = (2x^2 + 1)\\cdot 2x + (-3x + 3)$: dư đúng là $-3x + 3$."
        },
        {
          "id": "d2q10", "level": "kho", "source": "SBT Bài 28 – BT 7.32",
          "q": "Số $m$ để đa thức $x^3 + 2x^2 - 5x + m$ chia hết cho $x - 2$ là:",
          "options": ["$m = 6$", "$m = 2$", "$m = -6$", "$m = -2$"],
          "answer": 2,
          "explain": "Đặt tính chia được thương $x^2 + 4x + 3$ và dư $m + 6$. Chia hết khi $m + 6 = 0$, tức $m = -6$. (Kiểm tra: tại $x = 2$, $8 + 8 - 10 + m = 6 + m = 0$.)"
        },
        {
          "id": "d2q11", "level": "kho", "source": "SGK tr.44 – Ví dụ 1",
          "q": "Một hình hộp chữ nhật có ba kích thước $x$; $x$ và $x + 2$ ($x > 0$). Diện tích toàn phần của hình hộp là:",
          "options": ["$3x^2 + 4x$", "$6x^2 + 8x$", "$6x^2 + 4x$", "$6x^2 + 8x + 4$"],
          "answer": 1,
          "explain": "Hai mặt kích thước $x, x$: $2x^2$. Bốn mặt kích thước $x, x + 2$: $4x(x + 2) = 4x^2 + 8x$.<br>$S = 2x^2 + 4x^2 + 8x = 6x^2 + 8x$."
        }
      ],
      "essay": [
        {
          "id": "d2e1", "level": "vua", "source": "SGK tr.45 – BT 7.40", "maxPoints": 1.5,
          "q": "Cho $P(x) = x^2(5x - 3) - (15x^5 - 9x^4 - 6x^3) : 3x^2$.<br>a) Rút gọn $P(x)$.<br>b) Tính nhanh $P(7)$.",
          "modelAnswer": "a) $x^2(5x - 3) = 5x^3 - 3x^2$.<br>$(15x^5 - 9x^4 - 6x^3) : 3x^2 = 5x^3 - 3x^2 - 2x$.<br>$P(x) = 5x^3 - 3x^2 - (5x^3 - 3x^2 - 2x) = 5x^3 - 3x^2 - 5x^3 + 3x^2 + 2x = 2x$.<br>b) $P(7) = 2\\cdot 7 = 14$.",
          "rubric": [
            { "pts": 0.25, "text": "Tính đúng $x^2(5x - 3) = 5x^3 - 3x^2$." },
            { "pts": 0.5, "text": "Chia đúng $(15x^5 - 9x^4 - 6x^3) : 3x^2 = 5x^3 - 3x^2 - 2x$." },
            { "pts": 0.5, "text": "Bỏ ngoặc đúng dấu, thu gọn được $P(x) = 2x$." },
            { "pts": 0.25, "text": "Tính đúng $P(7) = 14$." }
          ]
        },
        {
          "id": "d2e2", "level": "kho", "source": "SBT Bài 28 – BT 7.29", "maxPoints": 1.5,
          "q": "Cho $A = x^4 - 2x^3 + 3x^2 - 4x + 5$ và $B = x^2 + 1$.<br>a) Tìm thương $Q$ và dư $R$ trong phép chia $A$ cho $B$.<br>b) Kiểm nghiệm lại rằng $A = BQ + R$.",
          "modelAnswer": "a) Đặt tính chia:<br>• $x^4 : x^2 = x^2$; trừ $x^2(x^2 + 1) = x^4 + x^2$ được $-2x^3 + 2x^2 - 4x + 5$.<br>• $-2x^3 : x^2 = -2x$; trừ $-2x(x^2 + 1) = -2x^3 - 2x$ được $2x^2 - 2x + 5$.<br>• $2x^2 : x^2 = 2$; trừ $2(x^2 + 1) = 2x^2 + 2$ được $-2x + 3$ (bậc $1$ nhỏ hơn bậc $2$ của $B$, dừng).<br>Vậy $Q = x^2 - 2x + 2$, $R = -2x + 3$.<br>b) $BQ = (x^2 + 1)(x^2 - 2x + 2) = x^4 - 2x^3 + 2x^2 + x^2 - 2x + 2 = x^4 - 2x^3 + 3x^2 - 2x + 2$.<br>$BQ + R = x^4 - 2x^3 + 3x^2 - 2x + 2 - 2x + 3 = x^4 - 2x^3 + 3x^2 - 4x + 5 = A$.",
          "rubric": [
            { "pts": 0.5, "text": "Đặt tính chia đúng các bước." },
            { "pts": 0.5, "text": "Kết luận đúng $Q = x^2 - 2x + 2$ và $R = -2x + 3$." },
            { "pts": 0.5, "text": "Tính đúng $BQ$ và kiểm nghiệm $BQ + R = A$." }
          ]
        }
      ]
    },
    {
      "id": "d3",
      "name": "Đề 3",
      "mcq": [
        {
          "id": "d3q1", "level": "de", "source": "mới",
          "q": "Kết quả của phép nhân $x^2(x^3 - 2x + 1)$ là:",
          "options": ["$x^6 - 2x^3 + x^2$", "$x^5 - 2x^3 + x^2$", "$x^5 - 2x^3 + 1$", "$x^5 + 2x^3 + x^2$"],
          "answer": 1,
          "explain": "$x^2\\cdot x^3 = x^5$ (cộng số mũ); $x^2\\cdot(-2x) = -2x^3$; $x^2\\cdot 1 = x^2$. Kết quả $x^5 - 2x^3 + x^2$."
        },
        {
          "id": "d3q2", "level": "de", "source": "SBT Bài 28 – BT 7.26",
          "q": "Kết quả của phép chia $(12x^3 - 6x^2) : (-3x)$ là:",
          "options": ["$4x^2 - 2x$", "$-4x^2 - 2x$", "$-4x^3 + 2x^2$", "$-4x^2 + 2x$"],
          "answer": 3,
          "explain": "$12x^3 : (-3x) = -4x^2$; $-6x^2 : (-3x) = 2x$. Kết quả $-4x^2 + 2x$."
        },
        {
          "id": "d3q3", "level": "de", "source": "mới",
          "q": "Tích $(3x + 2)(x - 1)$ bằng:",
          "options": ["$3x^2 - x - 2$", "$3x^2 + x - 2$", "$3x^2 - 5x - 2$", "$3x^2 - x + 2$"],
          "answer": 0,
          "explain": "$(3x + 2)(x - 1) = 3x^2 - 3x + 2x - 2 = 3x^2 - x - 2$."
        },
        {
          "id": "d3q4", "level": "vua", "source": "SGK tr.44 – Ví dụ 2",
          "q": "Phép chia nào dưới đây là phép chia hết?",
          "options": ["$(x^2 + 1) : (x + 1)$", "$(x^2 + 2x + 3) : (x + 1)$", "$(x^2 + 3x + 2) : (x + 1)$", "$(x^2 - 3x + 2) : (x + 1)$"],
          "answer": 2,
          "explain": "$x^2 + 3x + 2 = (x + 1)(x + 2)$ nên chia hết. Các phép chia còn lại có dư: $x^2 + 1 = (x + 1)(x - 1) + 2$; $x^2 + 2x + 3 = (x + 1)(x + 1) + 2$; $x^2 - 3x + 2 = (x + 1)(x - 4) + 6$."
        },
        {
          "id": "d3q5", "level": "vua", "source": "SGK tr.45 – BT 7.37",
          "q": "Rút gọn biểu thức $2x(3x^2 - x) - 3x^2(2x + 1) + 4(x^2 - 2)$ ta được:",
          "options": ["$x^2 - 8$", "$-x^2 + 8$", "$-9x^2 - 8$", "$-x^2 - 8$"],
          "answer": 3,
          "explain": "$2x(3x^2 - x) = 6x^3 - 2x^2$; $3x^2(2x + 1) = 6x^3 + 3x^2$; $4(x^2 - 2) = 4x^2 - 8$.<br>Biểu thức $= 6x^3 - 2x^2 - 6x^3 - 3x^2 + 4x^2 - 8 = -x^2 - 8$."
        },
        {
          "id": "d3q6", "level": "vua", "source": "SBT Bài 28 – BT 7.26",
          "q": "Kết quả của phép chia $(x^3 + 2x^2 - 3x) : \\frac{1}{2}x$ là:",
          "options": ["$\\frac{1}{2}x^2 + x - \\frac{3}{2}$", "$2x^2 + 4x - 6$", "$2x^3 + 4x^2 - 6x$", "$2x^2 + 4x - 3$"],
          "answer": 1,
          "explain": "Chia cho $\\frac{1}{2}x$ là nhân hệ số với $2$ và giảm số mũ đi $1$: $x^3 : \\frac{1}{2}x = 2x^2$; $2x^2 : \\frac{1}{2}x = 4x$; $-3x : \\frac{1}{2}x = -6$. Kết quả $2x^2 + 4x - 6$."
        },
        {
          "id": "d3q7", "level": "vua", "source": "mới",
          "q": "Thương của phép chia $(6x^2 - 7x - 3) : (2x - 3)$ là:",
          "options": ["$3x + 1$", "$3x - 1$", "$3x + 2$", "$2x + 1$"],
          "answer": 0,
          "explain": "$6x^2 : 2x = 3x$; trừ $3x(2x - 3) = 6x^2 - 9x$ được $2x - 3$. $2x : 2x = 1$; trừ $1\\cdot(2x - 3)$ được $0$. Thương $3x + 1$."
        },
        {
          "id": "d3q8", "level": "vua", "source": "SBT Bài 28 – BT 7.27",
          "q": "Dư của phép chia $(x^3 + 2x - 7) : (x - 2)$ là:",
          "options": ["$-7$", "$9$", "$5$", "$-3$"],
          "answer": 2,
          "explain": "Đặt tính chia (nhớ viết thêm hạng tử $0x^2$) được thương $x^2 + 2x + 6$ và dư $5$: $x^3 + 2x - 7 = (x - 2)(x^2 + 2x + 6) + 5$. Kiểm tra nhanh: tại $x = 2$, $8 + 4 - 7 = 5$."
        },
        {
          "id": "d3q9", "level": "vua", "source": "SBT Bài 28 – BT 7.31",
          "q": "Đa thức $H(x)$ thoả mãn $2x^3 + x^2 - 5x + 2 = (x^2 + x - 2)\\cdot H(x)$ là:",
          "options": ["$2x + 1$", "$x - 1$", "$2x + 3$", "$2x - 1$"],
          "answer": 3,
          "explain": "$H(x) = (2x^3 + x^2 - 5x + 2) : (x^2 + x - 2)$. $2x^3 : x^2 = 2x$; trừ $2x(x^2 + x - 2) = 2x^3 + 2x^2 - 4x$ được $-x^2 - x + 2$. $-x^2 : x^2 = -1$; trừ $-(x^2 + x - 2)$ được $0$. Vậy $H(x) = 2x - 1$."
        },
        {
          "id": "d3q10", "level": "kho", "source": "SGK tr.44 – Ví dụ 2",
          "q": "Số $a$ để đa thức $2x^2 + ax - 3$ chia hết cho $x + 3$ là:",
          "options": ["$a = 5$", "$a = -5$", "$a = 3$", "$a = 15$"],
          "answer": 0,
          "explain": "$2x^2 : x = 2x$; trừ $2x(x + 3) = 2x^2 + 6x$ được $(a - 6)x - 3$. $(a - 6)x : x = a - 6$; trừ $(a - 6)(x + 3)$ được dư $-3 - 3(a - 6) = 15 - 3a$. Chia hết khi $15 - 3a = 0$, tức $a = 5$."
        },
        {
          "id": "d3q11", "level": "kho", "source": "SBT Bài 27 – BT 7.24",
          "q": "Với mọi số nguyên $n$, giá trị của biểu thức $(2n + 3)(n + 4) - n(2n + 6) - 2$ luôn:",
          "options": ["chia hết cho $3$", "chia hết cho $5$", "chia hết cho $10$", "chia hết cho $4$"],
          "answer": 1,
          "explain": "$(2n + 3)(n + 4) = 2n^2 + 11n + 12$; $n(2n + 6) = 2n^2 + 6n$.<br>Biểu thức $= 2n^2 + 11n + 12 - 2n^2 - 6n - 2 = 5n + 10 = 5(n + 2)$, luôn chia hết cho $5$. (Với $n = 1$ được $15$, không chia hết cho $10$ hay $4$; với $n = 0$ được $10$, không chia hết cho $3$.)"
        }
      ],
      "essay": [
        {
          "id": "d3e1", "level": "vua", "source": "SGK tr.45 – BT 7.38", "maxPoints": 1.5,
          "q": "Tìm $x$, biết:<br>a) $(x + 2)(x - 3) - x(x + 4) = 9$;<br>b) $4x(x^2 - 2x + 3) - 2x(2x^2 - 4x + 1) = 20$.",
          "modelAnswer": "a) $(x + 2)(x - 3) = x^2 - 3x + 2x - 6 = x^2 - x - 6$; $x(x + 4) = x^2 + 4x$.<br>Vế trái $= x^2 - x - 6 - x^2 - 4x = -5x - 6$.<br>$-5x - 6 = 9 \\Rightarrow -5x = 15 \\Rightarrow x = -3$.<br>b) $4x(x^2 - 2x + 3) = 4x^3 - 8x^2 + 12x$; $2x(2x^2 - 4x + 1) = 4x^3 - 8x^2 + 2x$.<br>Vế trái $= 12x - 2x = 10x$.<br>$10x = 20 \\Rightarrow x = 2$.",
          "rubric": [
            { "pts": 0.5, "text": "a) Khai triển, rút gọn vế trái được $-5x - 6$." },
            { "pts": 0.25, "text": "a) Tìm đúng $x = -3$." },
            { "pts": 0.5, "text": "b) Khai triển, rút gọn vế trái được $10x$." },
            { "pts": 0.25, "text": "b) Tìm đúng $x = 2$." }
          ]
        },
        {
          "id": "d3e2", "level": "kho", "source": "SGK tr.45 – BT 7.41", "maxPoints": 1.5,
          "q": "Tìm số $b$ sao cho đa thức $x^3 - 4x^2 + 5x + b$ chia hết cho đa thức $x - 3$. Với $b$ vừa tìm được, viết đa thức đã cho dưới dạng tích của $x - 3$ với một đa thức.",
          "modelAnswer": "Đặt tính chia $x^3 - 4x^2 + 5x + b$ cho $x - 3$:<br>• $x^3 : x = x^2$; trừ $x^2(x - 3) = x^3 - 3x^2$ được $-x^2 + 5x + b$.<br>• $-x^2 : x = -x$; trừ $-x(x - 3) = -x^2 + 3x$ được $2x + b$.<br>• $2x : x = 2$; trừ $2(x - 3) = 2x - 6$ được $b + 6$.<br>Thương $x^2 - x + 2$, dư $b + 6$.<br>Phép chia là phép chia hết khi $b + 6 = 0$, tức $b = -6$.<br>Khi đó $x^3 - 4x^2 + 5x - 6 = (x - 3)(x^2 - x + 2)$.",
          "rubric": [
            { "pts": 0.5, "text": "Đặt tính chia đúng, được thương $x^2 - x + 2$." },
            { "pts": 0.25, "text": "Tìm được dư $b + 6$." },
            { "pts": 0.5, "text": "Cho dư bằng $0$, tìm được $b = -6$." },
            { "pts": 0.25, "text": "Viết đúng $x^3 - 4x^2 + 5x - 6 = (x - 3)(x^2 - x + 2)$." }
          ]
        }
      ]
    }
  ]
});
