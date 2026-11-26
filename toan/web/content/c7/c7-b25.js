(function () {
  registerLesson({
    id: "c7-b25",
    chapter: 7,
    kind: "lesson",
    title: "Bài 25. Đa thức một biến",
    sgkPages: [25, 30],
    sbtPages: [22, 25],
    objectives: [
      "Nhận biết đơn thức một biến, hệ số và bậc của đơn thức; cộng, trừ đơn thức cùng bậc, nhân hai đơn thức",
      "Nhận biết đa thức một biến và các hạng tử của nó; thu gọn và sắp xếp đa thức",
      "Xác định bậc, hệ số cao nhất, hệ số tự do của một đa thức",
      "Tính giá trị của đa thức; kiểm tra một số có là nghiệm của đa thức và tìm nghiệm đơn giản"
    ],

    theory: [
      {
        heading: "1. Đơn thức một biến",
        html: "<b>Đơn thức một biến</b> (gọi tắt là đơn thức) là tích của một số với một luỹ thừa của biến, ví dụ $4x^3$, $-0{,}5x$, $\\frac{x^2}{3}$. Số đứng trước gọi là <b>hệ số</b>, số mũ của biến gọi là <b>bậc</b>." +
          "<ul><li>$-7x^5$ có hệ số $-7$, bậc $5$; $\\ x$ có hệ số $1$, bậc $1$; $\\ \\frac{x^2}{3}$ có hệ số $\\frac{1}{3}$, bậc $2$.</li>" +
          "<li>Một số khác $0$ là đơn thức bậc $0$ (vì $5 = 5x^0$). Số $0$ cũng là đơn thức nhưng <b>không có bậc</b>.</li>" +
          "<li>Các biểu thức như $\\frac{3}{x}$, $\\sqrt{2x}$ (biến nằm ở mẫu hoặc trong căn) <b>không</b> phải đơn thức.</li>" +
          "<li><b>Cộng, trừ hai đơn thức cùng bậc:</b> cộng, trừ các hệ số, giữ nguyên luỹ thừa: $5x^2 - 8x^2 = -3x^2$.</li>" +
          "<li><b>Nhân hai đơn thức:</b> nhân các hệ số với nhau, nhân các luỹ thừa với nhau (cộng số mũ): $(2x^3)\\cdot(-3x^2) = -6x^5$.</li></ul>"
      },
      {
        heading: "2. Đa thức một biến",
        html: "<b>Đa thức một biến</b> là tổng của những đơn thức của cùng một biến; mỗi đơn thức trong tổng là một <b>hạng tử</b>. Ta thường kí hiệu đa thức bằng chữ in hoa, có thể kèm biến: $P(x)$, $A(x)$, …" +
          "<ul><li>Đa thức $3x^4 - x^2 + 5$ có ba hạng tử $3x^4$; $-x^2$; $5$ (hạng tử mang theo dấu đứng trước nó).</li>" +
          "<li>Mỗi đơn thức (kể cả mỗi số) cũng là một đa thức. Số $0$ là <b>đa thức không</b>.</li></ul>"
      },
      {
        heading: "3. Thu gọn và sắp xếp đa thức",
        html: "<ul><li><b>Đa thức thu gọn</b> là đa thức không có hai hạng tử nào cùng bậc. Muốn thu gọn, ta nhóm các hạng tử cùng bậc rồi cộng chúng lại.<br>" +
          "Ví dụ: $5x^3 - 2x + x^3 + 7x - 4 = (5x^3 + x^3) + (-2x + 7x) - 4 = 6x^3 + 5x - 4$.</li>" +
          "<li><b>Sắp xếp theo luỹ thừa giảm của biến:</b> viết hạng tử bậc cao nhất trước, rồi lần lượt đến hạng tử bậc thấp hơn: $1 - 2x + 5x^2 - 3x^4 \\to -3x^4 + 5x^2 - 2x + 1$. Cũng có thể sắp xếp theo luỹ thừa tăng: $1 - 2x + 5x^2 - 3x^4$.</li>" +
          "<li>Bậc bị khuyết thì coi như hệ số bằng $0$: $-3x^4 + 0x^3 + 5x^2 - 2x + 1$.</li></ul>"
      },
      {
        heading: "4. Bậc, hệ số cao nhất, hệ số tự do",
        html: "Trong một đa thức <b>đã thu gọn</b> và khác đa thức không:" +
          "<ul><li><b>Bậc của đa thức</b> là bậc của hạng tử có bậc cao nhất.</li>" +
          "<li><b>Hệ số cao nhất</b> là hệ số của hạng tử có bậc cao nhất (luôn khác $0$).</li>" +
          "<li><b>Hệ số tự do</b> là hệ số của hạng tử bậc $0$ (hạng tử không chứa biến); nếu không có thì hệ số tự do bằng $0$.</li></ul>" +
          "Ví dụ: $P(x) = -2x^3 + x^2 - 4x + 7$ có bậc $3$, hệ số cao nhất $-2$, hệ số tự do $7$.<br>" +
          "<b>Chú ý:</b> đa thức không không có bậc; một số khác $0$ là đa thức bậc $0$; đa thức chưa thu gọn phải thu gọn rồi mới xét bậc."
      },
      {
        heading: "5. Giá trị và nghiệm của đa thức",
        html: "<ul><li>Thay $x = a$ vào $F(x)$ rồi tính, ta được <b>giá trị của đa thức tại $x = a$</b>, kí hiệu $F(a)$. Ví dụ: $F(x) = x^2 - 9$ thì $F(2) = 4 - 9 = -5$.</li>" +
          "<li>Nếu $F(a) = 0$ thì $a$ (hay $x = a$) là một <b>nghiệm</b> của $F(x)$. Ví dụ: $F(3) = 9 - 9 = 0$ nên $3$ là nghiệm của $x^2 - 9$; $-3$ cũng là nghiệm.</li>" +
          "<li>Một đa thức có thể có một nghiệm, nhiều nghiệm hoặc không có nghiệm nào. Ví dụ $x^2 + 1$ không có nghiệm vì $x^2 + 1 \\ge 1$ với mọi $x$.</li>" +
          "<li>Đa thức có hệ số tự do bằng $0$ luôn nhận $x = 0$ là một nghiệm.</li></ul>"
      }
    ],

    skills: [
      "<b>Nhận biết đơn thức/đa thức:</b> biến không được nằm ở mẫu, trong căn hay ở số mũ; hệ số thì có thể là số bất kì, kể cả $\\sqrt{2}$, $1 - \\sqrt{3}$, $2^3$.",
      "<b>Hệ số và bậc của đơn thức:</b> $\\frac{x^4}{5} = \\frac{1}{5}x^4$ có hệ số $\\frac{1}{5}$; $3^2x$ có hệ số $9$, bậc $1$; $-x^3$ có hệ số $-1$.",
      "<b>Thu gọn:</b> gạch chân các hạng tử cùng bậc (cùng số mũ) bằng cùng một kiểu, cộng hệ số của chúng; nhớ mang theo dấu đứng trước mỗi hạng tử.",
      "<b>Tìm bậc, hệ số cao nhất, hệ số tự do:</b> luôn thu gọn trước. Ví dụ $x^5 + 2x - x^5 + 3$ có bậc $1$ chứ không phải bậc $5$.",
      "<b>Tính giá trị:</b> thay số vào trong ngoặc, đặc biệt với số âm: $(-2)^2 = 4$, $(-2)^3 = -8$, $-2^2 = -4$.",
      "<b>Kiểm tra nghiệm:</b> tính $F(a)$; nếu bằng $0$ thì $a$ là nghiệm, khác $0$ thì không. Với đa thức dạng $x^2 + kx$ hoặc hệ số tự do bằng $0$, thử ngay $x = 0$.",
      "<b>Chứng tỏ đa thức không có nghiệm:</b> chỉ ra giá trị đa thức luôn dương (hoặc luôn âm), ví dụ $x^4 + 2 \\ge 2 \\gt 0$.",
      "<b>Tìm hệ số chưa biết:</b> dùng điều kiện đề bài (nghiệm, giá trị tại một điểm) để lập đẳng thức với hệ số, rồi tìm hệ số đó."
    ],

    examples: [
      {
        q: "Thu gọn và sắp xếp đa thức $P(x) = 3x^2 - 4x^4 + x - 5x^2 + 6x^4 - 2$ theo luỹ thừa giảm của biến. Tìm bậc, hệ số cao nhất và hệ số tự do của $P(x)$.",
        solution: "$P(x) = (-4x^4 + 6x^4) + (3x^2 - 5x^2) + x - 2 = 2x^4 - 2x^2 + x - 2$.<br>" +
          "Hạng tử bậc cao nhất là $2x^4$ nên $P(x)$ có bậc $4$, hệ số cao nhất $2$; hạng tử không chứa biến là $-2$ nên hệ số tự do là $-2$."
      },
      {
        q: "Tính giá trị của $F(x) = x^3 - x^2 - 2x$ tại $x \\in \\{-1; 0; 1; 2\\}$. Từ đó chỉ ra các nghiệm của $F(x)$ trong các số trên.",
        solution: "$F(-1) = (-1)^3 - (-1)^2 - 2\\cdot(-1) = -1 - 1 + 2 = 0$.<br>" +
          "$F(0) = 0$.<br>" +
          "$F(1) = 1 - 1 - 2 = -2$.<br>" +
          "$F(2) = 8 - 4 - 4 = 0$.<br>" +
          "Vậy trong các số đã cho, $-1$; $0$; $2$ là nghiệm của $F(x)$, còn $1$ không phải nghiệm."
      },
      {
        q: "Tìm $p$ và $q$ trong đa thức $F(x) = x^2 + px + q$, biết rằng với mọi số $a$ ta luôn có $F(a) = (a - 3)^2$.",
        solution: "Đẳng thức đúng với mọi $a$ nên đúng với các giá trị ta chọn.<br>" +
          "• $a = 0$: $F(0) = q = (0 - 3)^2 = 9$, nên $q = 9$.<br>" +
          "• $a = 3$: $F(3) = 9 + 3p + q = (3 - 3)^2 = 0$, tức $9 + 3p + 9 = 0$, nên $p = -6$.<br>" +
          "Vậy $p = -6$, $q = 9$ và $F(x) = x^2 - 6x + 9$."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.25 – Đơn thức một biến",
            q: "Biểu thức nào sau đây là đơn thức một biến?",
            options: ["$-\\frac{2}{3}x^4$", "$\\frac{3}{x}$", "$x^2 + 1$", "$\\frac{1}{x^2}$"],
            answer: 0,
            explain: "$-\\frac{2}{3}x^4$ là tích của số $-\\frac{2}{3}$ với luỹ thừa $x^4$. $\\frac{3}{x}$ và $\\frac{1}{x^2}$ có biến ở mẫu; $x^2 + 1$ là tổng của hai đơn thức (một đa thức), không phải đơn thức."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.25 – Câu hỏi",
            q: "Đơn thức $-7x^5$ có",
            options: ["hệ số $7$, bậc $5$", "hệ số $-7$, bậc $5$", "hệ số $5$, bậc $-7$", "hệ số $-7$, bậc $6$"],
            answer: 1,
            explain: "Số đứng trước là hệ số: $-7$; số mũ của $x$ là bậc: $5$."
          },
          {
            id: "d1q3", level: "de", source: "SGK tr.26 – Luyện tập 1",
            q: "Kết quả của phép tính $4x^3 - 9x^3$ là",
            options: ["$5x^3$", "$-5x^6$", "$-5x^3$", "$-36x^3$"],
            answer: 2,
            explain: "Hai đơn thức cùng bậc: $4x^3 - 9x^3 = (4 - 9)x^3 = -5x^3$."
          },
          {
            id: "d1q4", level: "de", source: "SGK Bài 25 – BT 7.5",
            q: "Tích $(3x^2)\\cdot(-2x^4)$ bằng",
            options: ["$-6x^8$", "$x^6$", "$-5x^6$", "$-6x^6$"],
            answer: 3,
            explain: "Nhân hệ số: $3\\cdot(-2) = -6$; nhân luỹ thừa: $x^2\\cdot x^4 = x^6$. Vậy tích là $-6x^6$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK tr.26 – Luyện tập 2",
            q: "Các hạng tử của đa thức $5x^3 - x^2 + 4$ là",
            options: ["$5x^3;\\ -x^2;\\ 4$", "$5x^3;\\ x^2;\\ 4$", "$5;\\ -1;\\ 4$", "$5x^3;\\ -x^2$"],
            answer: 0,
            explain: "Đa thức là tổng $5x^3 + (-x^2) + 4$ nên các hạng tử là $5x^3$; $-x^2$; $4$ (hạng tử mang theo dấu)."
          },
          {
            id: "d1q6", level: "vua", source: "SGK tr.27 – Luyện tập 3",
            q: "Thu gọn đa thức $A = 2x^3 - 3x + 5x^3 + x - 1$ ta được",
            options: ["$7x^3 - 4x - 1$", "$7x^3 - 2x - 1$", "$3x^3 - 2x - 1$", "$7x^6 - 2x^2 - 1$"],
            answer: 1,
            explain: "$A = (2x^3 + 5x^3) + (-3x + x) - 1 = 7x^3 - 2x - 1$."
          },
          {
            id: "d1q7", level: "vua", source: "SGK tr.28 – Chú ý",
            q: "Bậc của đa thức $P(x) = 3x^2 - 5x^4 + x + 5x^4 - 7$ là",
            options: ["$4$", "$8$", "$2$", "$3$"],
            answer: 2,
            explain: "Thu gọn: $-5x^4 + 5x^4 = 0$ nên $P(x) = 3x^2 + x - 7$. Hạng tử bậc cao nhất là $3x^2$, vậy bậc của $P(x)$ là $2$."
          },
          {
            id: "d1q8", level: "vua", source: "SGK tr.28 – Luyện tập 5",
            q: "Hệ số cao nhất và hệ số tự do của đa thức $Q(x) = 6 - 2x + 3x^3 - x^2$ lần lượt là",
            options: ["$6$ và $3$", "$-1$ và $6$", "$3$ và $-2$", "$3$ và $6$"],
            answer: 3,
            explain: "Sắp xếp: $Q(x) = 3x^3 - x^2 - 2x + 6$. Hạng tử bậc cao nhất $3x^3$ nên hệ số cao nhất là $3$; hệ số tự do là $6$."
          },
          {
            id: "d1q9", level: "kho", source: "SGK tr.29 – Luyện tập 6",
            q: "Giá trị của đa thức $F(x) = 2x^2 - 3x + 1$ tại $x = -2$ là",
            options: ["$15$", "$3$", "$7$", "$-13$"],
            answer: 0,
            explain: "$F(-2) = 2\\cdot(-2)^2 - 3\\cdot(-2) + 1 = 8 + 6 + 1 = 15$."
          },
          {
            id: "d1q10", level: "kho", source: "SGK Bài 25 – BT 7.10",
            q: "Số nào sau đây là nghiệm của đa thức $G(x) = x^2 - 5x + 6$?",
            options: ["$-2$", "$3$", "$1$", "$-3$"],
            answer: 1,
            explain: "$G(3) = 9 - 15 + 6 = 0$ nên $3$ là nghiệm. Còn $G(-2) = 20$, $G(1) = 2$, $G(-3) = 30$ đều khác $0$."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK Bài 25 – BT 7.6", maxPoints: 1.5,
            q: "Cho đa thức $A(x) = 4x^2 - x^3 + \\frac{1}{3}x + 2x^3 + \\frac{2}{3}x - 6x^2 + 5$.<br>a) Thu gọn và sắp xếp $A(x)$ theo luỹ thừa giảm của biến.<br>b) Tìm bậc, hệ số cao nhất và hệ số tự do của $A(x)$.",
            modelAnswer: "a) $A(x) = (-x^3 + 2x^3) + (4x^2 - 6x^2) + \\left(\\frac{1}{3}x + \\frac{2}{3}x\\right) + 5 = x^3 - 2x^2 + x + 5$.<br>" +
              "b) Hạng tử bậc cao nhất là $x^3$ nên $A(x)$ có bậc $3$, hệ số cao nhất là $1$; hệ số tự do là $5$.",
            rubric: [
              { pts: 0.5, text: "Nhóm đúng các hạng tử cùng bậc." },
              { pts: 0.5, text: "Thu gọn, sắp xếp đúng $A(x) = x^3 - 2x^2 + x + 5$." },
              { pts: 0.5, text: "Nêu đúng bậc $3$, hệ số cao nhất $1$, hệ số tự do $5$." }
            ]
          },
          {
            id: "d1e2", level: "vua", source: "SGK Bài 25 – BT 7.10", maxPoints: 1.5,
            q: "a) Kiểm tra xem $x = \\frac{1}{6}$ có phải là nghiệm của đa thức $P(x) = 3x - \\frac{1}{2}$ không.<br>b) Trong ba số $1$; $-1$; $3$, số nào là nghiệm của đa thức $Q(x) = x^2 - 2x - 3$?",
            modelAnswer: "a) $P\\left(\\frac{1}{6}\\right) = 3\\cdot\\frac{1}{6} - \\frac{1}{2} = \\frac{1}{2} - \\frac{1}{2} = 0$. Vậy $x = \\frac{1}{6}$ là nghiệm của $P(x)$.<br>" +
              "b) $Q(1) = 1 - 2 - 3 = -4 \\ne 0$;<br>$Q(-1) = 1 + 2 - 3 = 0$;<br>$Q(3) = 9 - 6 - 3 = 0$.<br>" +
              "Vậy $-1$ và $3$ là nghiệm của $Q(x)$, còn $1$ không phải nghiệm.",
            rubric: [
              { pts: 0.5, text: "Tính đúng $P\\left(\\frac{1}{6}\\right) = 0$ và kết luận là nghiệm." },
              { pts: 0.5, text: "Tính đúng $Q(1)$, $Q(-1)$, $Q(3)$." },
              { pts: 0.5, text: "Kết luận đúng: $-1$ và $3$ là nghiệm." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SBT Bài 25 – BT 7.7",
            q: "Biểu thức nào sau đây <b>không</b> phải là đa thức một biến?",
            options: ["$x^3 - \\frac{1}{2}$", "$5$", "$\\frac{2}{x} + 1$", "$\\sqrt{3}x^2 - x$"],
            answer: 2,
            explain: "$\\frac{2}{x}$ có biến ở mẫu nên không phải đơn thức, do đó $\\frac{2}{x} + 1$ không phải đa thức. Số $5$ là đa thức bậc $0$; $\\sqrt{3}x^2 - x$ có hệ số $\\sqrt{3}$ vẫn là đa thức."
          },
          {
            id: "d2q2", level: "de", source: "SBT Bài 25 – Ví dụ 1",
            q: "Đơn thức $\\frac{x^4}{5}$ có",
            options: ["hệ số $\\frac{1}{5}$, bậc $4$", "hệ số $5$, bậc $4$", "hệ số $1$, bậc $4$", "hệ số $\\frac{1}{5}$, bậc $5$"],
            answer: 0,
            explain: "$\\frac{x^4}{5} = \\frac{1}{5}x^4$ nên hệ số là $\\frac{1}{5}$, bậc là $4$."
          },
          {
            id: "d2q3", level: "de", source: "SGK tr.26 – Luyện tập 1",
            q: "Kết quả của phép tính $\\frac{5}{2}x^4 + \\frac{3}{2}x^4$ là",
            options: ["$4x^8$", "$x^4$", "$\\frac{15}{4}x^4$", "$4x^4$"],
            answer: 3,
            explain: "$\\frac{5}{2}x^4 + \\frac{3}{2}x^4 = \\left(\\frac{5}{2} + \\frac{3}{2}\\right)x^4 = 4x^4$ (giữ nguyên luỹ thừa, không cộng số mũ)."
          },
          {
            id: "d2q4", level: "de", source: "SGK tr.26 – Luyện tập 1",
            q: "Tích $(-0{,}5x)\\cdot(4x^3)$ bằng",
            options: ["$-2x^3$", "$-2x^4$", "$2x^4$", "$3{,}5x^4$"],
            answer: 1,
            explain: "$(-0{,}5\\cdot 4)\\cdot(x\\cdot x^3) = -2x^4$."
          },
          {
            id: "d2q5", level: "vua", source: "SGK tr.27 – Luyện tập 4",
            q: "Sắp xếp đa thức $P = 1 - 4x^2 + x^3 - 3x$ theo luỹ thừa giảm của biến, ta được",
            options: ["$1 - 3x - 4x^2 + x^3$", "$-4x^2 + x^3 - 3x + 1$", "$x^3 - 4x^2 - 3x + 1$", "$x^3 - 3x - 4x^2 + 1$"],
            answer: 2,
            explain: "Viết lần lượt các hạng tử bậc $3, 2, 1, 0$: $P = x^3 - 4x^2 - 3x + 1$. (Phương án $1 - 3x - 4x^2 + x^3$ là sắp xếp theo luỹ thừa tăng.)"
          },
          {
            id: "d2q6", level: "vua", source: "SGK tr.28 – Chú ý",
            q: "Bậc của đa thức $M(x) = 7x^3 - 2x + 4 - 7x^3$ là",
            options: ["$1$", "$3$", "$0$", "$4$"],
            answer: 0,
            explain: "Thu gọn: $7x^3 - 7x^3 = 0$ nên $M(x) = -2x + 4$, có bậc $1$."
          },
          {
            id: "d2q7", level: "vua", source: "SGK tr.28 – Định nghĩa",
            q: "Hệ số tự do của đa thức $x^4 - 3x^2 + 2x$ là",
            options: ["$2$", "$1$", "$-3$", "$0$"],
            answer: 3,
            explain: "Đa thức không có hạng tử bậc $0$ (hạng tử không chứa biến) nên hệ số tự do bằng $0$."
          },
          {
            id: "d2q8", level: "vua", source: "SBT Bài 25 – BT 7.8",
            q: "Hệ số của $x^2$ trong dạng thu gọn của đa thức $B(x) = x^3 + 2x^2 - 5x - 4x^2 + 1$ là",
            options: ["$2$", "$-2$", "$6$", "$-4$"],
            answer: 1,
            explain: "$2x^2 - 4x^2 = -2x^2$, nên $B(x) = x^3 - 2x^2 - 5x + 1$; hệ số của $x^2$ là $-2$."
          },
          {
            id: "d2q9", level: "kho", source: "SGK tr.29 – HĐ4",
            q: "Cho $P(x) = x^3 - 2x + 4$. Giá trị $P(-1)$ là",
            options: ["$3$", "$7$", "$5$", "$1$"],
            answer: 2,
            explain: "$P(-1) = (-1)^3 - 2\\cdot(-1) + 4 = -1 + 2 + 4 = 5$."
          },
          {
            id: "d2q10", level: "kho", source: "SGK tr.29 – Nhận xét",
            q: "Đa thức nào sau đây nhận $x = 0$ là một nghiệm?",
            options: ["$x^2 + 3x$", "$x^2 + 3$", "$2x - 1$", "$x^3 + x + 1$"],
            answer: 0,
            explain: "$x^2 + 3x$ có hệ số tự do bằng $0$ nên giá trị tại $x = 0$ bằng $0$. Ba đa thức còn lại có giá trị tại $0$ lần lượt là $3$; $-1$; $1$."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SGK Bài 25 – BT 7.7", maxPoints: 1.5,
            q: "Cho hai đa thức $P(x) = 4x^3 + x^4 - 2x^2 + 3x^2 - x^4 - 2x^3$ và $Q(x) = 2x - 3x^3 + 5x^2 - 4x + 3x^3 - 2$.<br>a) Thu gọn và sắp xếp hai đa thức theo luỹ thừa giảm của biến.<br>b) Dùng kết quả câu a, tính $P(-1)$ và $Q(2)$.",
            modelAnswer: "a) $P(x) = (x^4 - x^4) + (4x^3 - 2x^3) + (-2x^2 + 3x^2) = 2x^3 + x^2$.<br>" +
              "$Q(x) = (-3x^3 + 3x^3) + 5x^2 + (2x - 4x) - 2 = 5x^2 - 2x - 2$.<br>" +
              "b) $P(-1) = 2\\cdot(-1)^3 + (-1)^2 = -2 + 1 = -1$.<br>" +
              "$Q(2) = 5\\cdot 2^2 - 2\\cdot 2 - 2 = 20 - 4 - 2 = 14$.",
            rubric: [
              { pts: 0.5, text: "Thu gọn đúng $P(x) = 2x^3 + x^2$." },
              { pts: 0.5, text: "Thu gọn đúng $Q(x) = 5x^2 - 2x - 2$." },
              { pts: 0.5, text: "Tính đúng $P(-1) = -1$ và $Q(2) = 14$." }
            ]
          },
          {
            id: "d2e2", level: "vua", source: "SGK Bài 25 – BT 7.11", maxPoints: 1.5,
            q: "Bố cho Lan $150$ nghìn đồng. Lan mua một hộp bút giá $48$ nghìn đồng và một cuốn truyện giá $x$ (nghìn đồng).<br>a) Viết đa thức (biến $x$) biểu thị số tiền Lan còn lại (nghìn đồng). Tìm bậc và hệ số tự do của đa thức đó.<br>b) Mua xong, Lan vừa tiêu hết số tiền bố cho. Hỏi cuốn truyện giá bao nhiêu?",
            modelAnswer: "a) Số tiền còn lại: $150 - 48 - x = -x + 102$ (nghìn đồng). Đa thức $-x + 102$ có bậc $1$, hệ số tự do $102$.<br>" +
              "b) Lan tiêu vừa hết tiền nên số tiền còn lại bằng $0$: $-x + 102 = 0$, suy ra $x = 102$ (tức $x = 102$ là nghiệm của đa thức trên).<br>" +
              "Vậy cuốn truyện giá $102$ nghìn đồng.",
            rubric: [
              { pts: 0.5, text: "Viết đúng đa thức $-x + 102$ (hoặc $102 - x$)." },
              { pts: 0.5, text: "Nêu đúng bậc $1$, hệ số tự do $102$." },
              { pts: 0.5, text: "Lập $102 - x = 0$, tìm được $x = 102$ và kết luận." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.25 – Đơn thức một biến",
            q: "Đơn thức nào sau đây có bậc $3$?",
            options: ["$3x$", "$-\\frac{1}{2}x^3$", "$3x^2$", "$3^3x^2$"],
            answer: 1,
            explain: "Bậc là số mũ của biến: $-\\frac{1}{2}x^3$ có bậc $3$. Đơn thức $3^3x^2$ có hệ số $27$ và bậc $2$."
          },
          {
            id: "d3q2", level: "de", source: "SGK tr.25 – Câu hỏi",
            q: "Đơn thức $2^3x$ có",
            options: ["hệ số $2$, bậc $3$", "hệ số $2$, bậc $4$", "hệ số $8$, bậc $0$", "hệ số $8$, bậc $1$"],
            answer: 3,
            explain: "$2^3x = 8x$: hệ số $8$, bậc $1$ (vì $x = x^1$). Số mũ $3$ thuộc về hệ số, không phải của biến."
          },
          {
            id: "d3q3", level: "de", source: "SGK Bài 25 – BT 7.5",
            q: "Kết quả của phép tính $\\frac{1}{4}x^5 - \\frac{9}{4}x^5$ là",
            options: ["$-2x^5$", "$2x^5$", "$-2x^{10}$", "$-\\frac{5}{2}x^5$"],
            answer: 0,
            explain: "$\\left(\\frac{1}{4} - \\frac{9}{4}\\right)x^5 = -\\frac{8}{4}x^5 = -2x^5$."
          },
          {
            id: "d3q4", level: "de", source: "SGK tr.26 – Ví dụ 1",
            q: "Đa thức $x^5 - 4x^2 + 3x - 1$ có bao nhiêu hạng tử?",
            options: ["$3$", "$5$", "$4$", "$2$"],
            answer: 2,
            explain: "Các hạng tử là $x^5$; $-4x^2$; $3x$; $-1$, tức $4$ hạng tử."
          },
          {
            id: "d3q5", level: "vua", source: "SGK tr.27 – Luyện tập 4",
            q: "Thu gọn đa thức $B = -x^3 + 4x^2 + 3x^3 - x^2 - 2$ ta được",
            options: ["$-4x^3 + 3x^2 - 2$", "$2x^3 + 3x^2 - 2$", "$2x^3 + 5x^2 - 2$", "$2x^3 + 3x^2 + 2$"],
            answer: 1,
            explain: "$B = (-x^3 + 3x^3) + (4x^2 - x^2) - 2 = 2x^3 + 3x^2 - 2$."
          },
          {
            id: "d3q6", level: "vua", source: "SGK tr.28 – Luyện tập 5",
            q: "Đa thức $1{,}5x^2 - 2{,}4x^4 + 0{,}5x^2 - 1$ có",
            options: ["bậc $4$, hệ số cao nhất $2{,}4$", "bậc $2$, hệ số cao nhất $2$", "bậc $4$, hệ số cao nhất $-1$", "bậc $4$, hệ số cao nhất $-2{,}4$"],
            answer: 3,
            explain: "Thu gọn: $-2{,}4x^4 + (1{,}5 + 0{,}5)x^2 - 1 = -2{,}4x^4 + 2x^2 - 1$. Bậc $4$, hệ số cao nhất $-2{,}4$ (giữ cả dấu âm)."
          },
          {
            id: "d3q7", level: "vua", source: "SGK tr.27 – Chú ý",
            q: "Sắp xếp đa thức $2x - x^3 + 4 + 3x^2$ theo luỹ thừa <b>tăng</b> của biến, ta được",
            options: ["$4 + 2x + 3x^2 - x^3$", "$-x^3 + 3x^2 + 2x + 4$", "$4 + 2x - x^3 + 3x^2$", "$2x + 3x^2 - x^3 + 4$"],
            answer: 0,
            explain: "Luỹ thừa tăng: bậc $0, 1, 2, 3$ lần lượt là $4$; $2x$; $3x^2$; $-x^3$. Phương án $-x^3 + 3x^2 + 2x + 4$ là theo luỹ thừa giảm."
          },
          {
            id: "d3q8", level: "vua", source: "SGK tr.29 – Giá trị của đa thức",
            q: "Cho $F(x) = x^2 - 4$. Giá trị $F(-3)$ là",
            options: ["$-13$", "$13$", "$5$", "$-5$"],
            answer: 2,
            explain: "$F(-3) = (-3)^2 - 4 = 9 - 4 = 5$."
          },
          {
            id: "d3q9", level: "kho", source: "SGK tr.29 – Luyện tập 6",
            q: "Trong các số $-1$; $0$; $1$; $2$, các nghiệm của đa thức $H(x) = x^2 - 3x + 2$ là",
            options: ["$-1$ và $2$", "$0$ và $1$", "chỉ có $2$", "$1$ và $2$"],
            answer: 3,
            explain: "$H(-1) = 6$; $H(0) = 2$; $H(1) = 1 - 3 + 2 = 0$; $H(2) = 4 - 6 + 2 = 0$. Vậy nghiệm là $1$ và $2$."
          },
          {
            id: "d3q10", level: "kho", source: "SGK tr.29 – Luyện tập 6",
            q: "Trong các số $-2$; $0$; $1$; $2$, các nghiệm của đa thức $E(x) = x^2 - 2x$ là",
            options: ["chỉ có $x = 2$", "$x = 0$ và $x = 2$", "$x = 0$ và $x = -2$", "$x = 1$ và $x = 2$"],
            answer: 1,
            explain: "Thay từng số: $E(0) = 0$, $E(2) = 4 - 4 = 0$; còn $E(-2) = 4 + 4 = 8 \\ne 0$, $E(1) = 1 - 2 = -1 \\ne 0$. Vậy các nghiệm là $x = 0$ và $x = 2$."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK Bài 25 – BT 7.9", maxPoints: 1.5,
            q: "a) Viết đa thức $F(x)$ thoả mãn đồng thời: bậc của $F(x)$ bằng $3$; hệ số của $x^2$ bằng hệ số của $x$ và cùng bằng $-1$; hệ số cao nhất bằng $5$ và hệ số tự do bằng $-4$.<br>b) Tính $F(1)$.",
            modelAnswer: "a) Bậc $3$, hệ số cao nhất $5$ nên hạng tử bậc cao nhất là $5x^3$. Hạng tử chứa $x^2$ là $-x^2$, chứa $x$ là $-x$, hệ số tự do $-4$.<br>" +
              "Vậy $F(x) = 5x^3 - x^2 - x - 4$.<br>" +
              "b) $F(1) = 5 - 1 - 1 - 4 = -1$.",
            rubric: [
              { pts: 0.5, text: "Xác định đúng hạng tử $5x^3$ và hệ số tự do $-4$." },
              { pts: 0.5, text: "Viết đúng $F(x) = 5x^3 - x^2 - x - 4$." },
              { pts: 0.5, text: "Tính đúng $F(1) = -1$." }
            ]
          },
          {
            id: "d3e2", level: "vua", source: "SGK Bài 25 – BT 7.8", maxPoints: 1.5,
            q: "Hai vòi cùng chảy vào một bể. Vòi thứ nhất mỗi giờ chảy được $18\\ \\text{m}^3$ nước, vòi thứ hai mỗi giờ chảy được $12\\ \\text{m}^3$. Sau khi cả hai vòi cùng chảy trong $x$ giờ, người ta khoá vòi thứ nhất và để vòi thứ hai chảy thêm $0{,}5$ giờ thì bể đầy. Biết trước đó trong bể có sẵn $2\\ \\text{m}^3$ nước.<br>a) Viết đa thức (biến $x$) biểu thị dung tích của bể ($\\text{m}^3$). Tìm hệ số cao nhất và hệ số tự do của đa thức đó.<br>b) Tính dung tích của bể khi $x = 2$.",
            modelAnswer: "a) Trong $x$ giờ, hai vòi chảy được $18x + 12x = 30x$ ($\\text{m}^3$). Trong $0{,}5$ giờ tiếp theo, vòi thứ hai chảy được $12\\cdot 0{,}5 = 6$ ($\\text{m}^3$).<br>" +
              "Dung tích bể: $V(x) = 30x + 6 + 2 = 30x + 8$ ($\\text{m}^3$). Hệ số cao nhất $30$, hệ số tự do $8$.<br>" +
              "b) $V(2) = 30\\cdot 2 + 8 = 68$ ($\\text{m}^3$).",
            rubric: [
              { pts: 0.5, text: "Tính đúng lượng nước $30x$ và $6\\ \\text{m}^3$ trong từng giai đoạn." },
              { pts: 0.5, text: "Viết đúng $V(x) = 30x + 8$, nêu hệ số cao nhất $30$, hệ số tự do $8$." },
              { pts: 0.5, text: "Tính đúng $V(2) = 68\\ \\text{m}^3$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "SBT Bài 25 – BT 7.7",
            q: "Biểu thức nào sau đây là đa thức một biến?",
            options: ["$\\sqrt{3x}$", "$x - \\frac{2}{x}$", "$\\frac{1}{x^2 + 1}$", "$\\frac{x^2}{\\sqrt{5}} - \\sqrt{2}$"],
            answer: 3,
            explain: "$\\frac{x^2}{\\sqrt{5}} - \\sqrt{2} = \\frac{1}{\\sqrt{5}}x^2 + (-\\sqrt{2})$ là tổng của hai đơn thức (hệ số là số thực). Các biểu thức còn lại có biến trong căn hoặc ở mẫu."
          },
          {
            id: "d4q2", level: "vua", source: "SBT Bài 25 – BT 7.8a",
            q: "Bậc, hệ số cao nhất và hệ số tự do của đa thức $F(x) = 3 + 2x^4 - x^3 - 2x^4 + 5x - 4$ lần lượt là",
            options: ["$4$; $2$; $3$", "$3$; $1$; $-1$", "$3$; $-1$; $-1$", "$4$; $2$; $-1$"],
            answer: 2,
            explain: "Thu gọn: $2x^4 - 2x^4 = 0$, $3 - 4 = -1$, nên $F(x) = -x^3 + 5x - 1$. Bậc $3$, hệ số cao nhất $-1$, hệ số tự do $-1$."
          },
          {
            id: "d4q3", level: "vua", source: "SBT Bài 25 – BT 7.8b",
            q: "Dạng thu gọn, sắp xếp của $G(x) = -4x^3 + 5 - 2x + 4x^3 + x^2 + 7x - 6$ là",
            options: ["$8x^3 + x^2 + 5x - 1$", "$x^2 + 5x - 1$", "$x^2 + 9x - 1$", "$x^2 + 5x + 11$"],
            answer: 1,
            explain: "$(-4x^3 + 4x^3) + x^2 + (-2x + 7x) + (5 - 6) = x^2 + 5x - 1$."
          },
          {
            id: "d4q4", level: "kho", source: "SBT Bài 25 – BT 7.9",
            q: "Tính giá trị của $F(x) = x^3 - 2x^2 + x$ tại các số $-2$; $-1$; $0$; $1$; $2$. Các nghiệm của $F(x)$ trong các số đó là",
            options: ["$0$ và $1$", "$0$ và $-1$", "$1$ và $2$", "$-1$ và $2$"],
            answer: 0,
            explain: "$F(-2) = -18$; $F(-1) = -4$; $F(0) = 0$; $F(1) = 1 - 2 + 1 = 0$; $F(2) = 8 - 8 + 2 = 2$. Vậy nghiệm là $0$ và $1$."
          },
          {
            id: "d4q5", level: "kho", source: "SBT Bài 25 – BT 7.11b",
            q: "Đa thức nào sau đây <b>không có nghiệm</b>?",
            options: ["$x^4 - 1$", "$x^2 + 2x$", "$x^3 + 1$", "$x^4 + 3$"],
            answer: 3,
            explain: "Với mọi $x$: $x^4 \\ge 0$ nên $x^4 + 3 \\ge 3 \\gt 0$, không có nghiệm. Các đa thức còn lại có nghiệm: $x^4 - 1$ có nghiệm $1$; $x^2 + 2x$ có nghiệm $0$; $x^3 + 1$ có nghiệm $-1$."
          },
          {
            id: "d4q6", level: "kho", source: "SBT Bài 25 – BT 7.12",
            q: "Hai đa thức $G(x) = x^2 - 4x + 3$ và $H(x) = x^2 + 2x - 3$ có một nghiệm chung. Nghiệm chung đó là",
            options: ["$3$", "$-3$", "$1$", "$-1$"],
            answer: 2,
            explain: "$G(1) = 1 - 4 + 3 = 0$ và $H(1) = 1 + 2 - 3 = 0$ nên $1$ là nghiệm chung. Còn $G(-3) = 24 \\ne 0$, $H(3) = 12 \\ne 0$, $G(-1) = 8 \\ne 0$."
          },
          {
            id: "d4q7", level: "kho", source: "SBT Bài 25 – BT 7.10",
            q: "Đa thức $P(x)$ bậc $3$ khuyết hạng tử bậc hai, có hệ số cao nhất là $2$, hệ số tự do là $0$ và nhận $x = \\frac{1}{2}$ làm nghiệm. Đa thức đó là",
            options: ["$2x^3 + \\frac{1}{2}x$", "$2x^3 - \\frac{1}{2}x$", "$2x^3 - x$", "$2x^3 - \\frac{1}{4}x$"],
            answer: 1,
            explain: "$P(x) = 2x^3 + bx$. Từ $P\\left(\\frac{1}{2}\\right) = 2\\cdot\\frac{1}{8} + \\frac{b}{2} = \\frac{1}{4} + \\frac{b}{2} = 0$ suy ra $b = -\\frac{1}{2}$. Vậy $P(x) = 2x^3 - \\frac{1}{2}x$."
          },
          {
            id: "d4q8", level: "kho", source: "SBT Bài 25 – BT 7.14",
            q: "Cho $F(x) = x^2 + px + q$. Biết với mọi số $a$ luôn có $F(a) = (a + 3)^2$. Khi đó",
            options: ["$p = 6;\\ q = 9$", "$p = 3;\\ q = 9$", "$p = -6;\\ q = 9$", "$p = 6;\\ q = 3$"],
            answer: 0,
            explain: "$a = 0$: $F(0) = q = 3^2 = 9$. $a = -3$: $F(-3) = 9 - 3p + 9 = 0$, suy ra $p = 6$. Vậy $F(x) = x^2 + 6x + 9$."
          },
          {
            id: "d4q9", level: "kho", source: "mới",
            q: "Đa thức $P(x) = ax^2 + 3x - 2$ nhận $x = 1$ làm nghiệm. Giá trị của $a$ là",
            options: ["$1$", "$5$", "$-5$", "$-1$"],
            answer: 3,
            explain: "$P(1) = a + 3 - 2 = a + 1 = 0$ nên $a = -1$."
          },
          {
            id: "d4q10", level: "kho", source: "SBT Bài 25 – BT 7.13",
            q: "Một bức tường hình hộp chữ nhật dày $25$ cm, dài $4$ m, cao $x$ (m). Cứ mỗi mét khối tường cần $500$ viên gạch; hiện đã có $300$ viên. Đa thức biểu thị số gạch cần mua thêm là",
            options: ["$500x + 300$", "$2000x - 300$", "$500x - 300$", "$300 - 500x$"],
            answer: 2,
            explain: "Thể tích tường: $0{,}25\\cdot 4\\cdot x = x$ ($\\text{m}^3$), cần $500x$ viên. Đã có $300$ viên nên cần mua thêm $500x - 300$ (viên)."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 25 – BT 7.11", maxPoints: 1.5,
            q: "Cho hai đa thức $A(x) = -2x^4 + 1{,}5x^3 + x^2 - 5x$ và $B(x) = 2x^2 + \\sqrt{5}$.<br>a) Chứng tỏ rằng $x = 0$ là nghiệm của $A(x)$ nhưng không là nghiệm của $B(x)$.<br>b) Chứng tỏ rằng đa thức $B(x)$ không có nghiệm.",
            modelAnswer: "a) $A(0) = -2\\cdot 0 + 1{,}5\\cdot 0 + 0 - 5\\cdot 0 = 0$ nên $x = 0$ là nghiệm của $A(x)$.<br>" +
              "$B(0) = 0 + \\sqrt{5} = \\sqrt{5} \\ne 0$ nên $x = 0$ không là nghiệm của $B(x)$.<br>" +
              "b) Với mọi $x$ ta có $x^2 \\ge 0$ nên $2x^2 \\ge 0$, suy ra $B(x) = 2x^2 + \\sqrt{5} \\ge \\sqrt{5} \\gt 0$.<br>" +
              "Vậy $B(x)$ luôn khác $0$, tức là $B(x)$ không có nghiệm.",
            rubric: [
              { pts: 0.5, text: "Tính đúng $A(0) = 0$, kết luận $0$ là nghiệm của $A(x)$." },
              { pts: 0.5, text: "Tính đúng $B(0) = \\sqrt{5} \\ne 0$, kết luận." },
              { pts: 0.5, text: "Lập luận $2x^2 + \\sqrt{5} \\ge \\sqrt{5} \\gt 0$ với mọi $x$, kết luận $B(x)$ vô nghiệm." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 25 – BT 7.13", maxPoints: 1.5,
            q: "Người ta định xây một bức tường hình hộp chữ nhật dày $20$ cm, dài $5$ m và cao $x$ (m) bằng những viên gạch cùng kích thước. Cứ mỗi mét khối tường cần $550$ viên gạch, và hiện đã có sẵn $330$ viên.<br>a) Tìm đa thức (biến $x$) biểu thị số gạch cần mua thêm. Xác định bậc và hệ số tự do của đa thức đó.<br>b) Nếu chỉ dùng số gạch có sẵn thì xây được bức tường cao bao nhiêu mét?",
            modelAnswer: "a) Đổi $20$ cm $= 0{,}2$ m. Thể tích tường: $0{,}2\\cdot 5\\cdot x = x$ ($\\text{m}^3$).<br>" +
              "Số gạch cần dùng: $550x$ viên; số gạch cần mua thêm: $T(x) = 550x - 330$ (viên). Đa thức này có bậc $1$, hệ số tự do $-330$.<br>" +
              "b) Chỉ dùng gạch có sẵn nghĩa là không phải mua thêm: $550x - 330 = 0$, suy ra $x = \\frac{330}{550} = 0{,}6$.<br>" +
              "Vậy xây được bức tường cao $0{,}6$ m.",
            rubric: [
              { pts: 0.5, text: "Đổi đơn vị, tính đúng thể tích tường bằng $x\\ \\text{m}^3$." },
              { pts: 0.5, text: "Viết đúng $550x - 330$, nêu bậc $1$, hệ số tự do $-330$." },
              { pts: 0.5, text: "Lập $550x - 330 = 0$, tìm được $x = 0{,}6$ m và kết luận." }
            ]
          }
        ]
      }
    ]
  });
})();
