(function () {
  // Đặt tính nhân theo cột: dt([[dấu, ô1, ô2, ...], ...], [chỉ số các dòng có gạch trên])
  function dt(rows, lines) {
    var s = '<table class="tbl" style="border-collapse:collapse;margin:6px 0">';
    rows.forEach(function (r, k) {
      var top = lines.indexOf(k) >= 0 ? 'border-top:1px solid currentColor;' : '';
      s += '<tr>' + r.map(function (c, i) {
        return '<td style="' + (i === 0 ? '' : top) + 'padding:2px 8px;text-align:' + (i === 0 ? 'center' : 'right') + '">' + (c ? (i === 0 ? c : '$' + c + '$') : '') + '</td>';
      }).join('') + '</tr>';
    });
    return s + '</table>';
  }

  registerLesson({
    id: "c7-b27",
    chapter: 7,
    kind: "lesson",
    title: "Bài 27. Phép nhân đa thức một biến",
    sgkPages: [36, 38],
    sbtPages: [29, 30],
    objectives: [
      "Nhân đơn thức với đơn thức, đơn thức với đa thức",
      "Nhân đa thức với đa thức (nhân theo hàng ngang hoặc đặt tính theo cột)",
      "Vận dụng tính chất giao hoán, kết hợp, phân phối để rút gọn biểu thức, tìm $x$",
      "Chứng minh biểu thức không phụ thuộc vào biến; lập đa thức biểu thị diện tích, thể tích"
    ],

    theory: [
      {
        heading: "1. Nhân hai đơn thức",
        html: "Nhân các hệ số với nhau và nhân các lũy thừa của biến (cộng số mũ): $(ax^m)\\cdot(bx^n) = (ab)\\,x^{m+n}$." +
          "<ul><li>Ví dụ: $(4x^3)\\cdot(-2x^2) = -8x^5$; $\\ \\left(\\frac{1}{3}x\\right)\\cdot(6x^4) = 2x^5$.</li>" +
          "<li>Chú ý dấu: hai hệ số cùng dấu thì tích dương, khác dấu thì tích âm.</li></ul>"
      },
      {
        heading: "2. Nhân đơn thức với đa thức",
        html: "Lấy đơn thức <b>nhân với từng hạng tử</b> của đa thức rồi cộng các tích lại (tính chất phân phối)." +
          "<ul><li>Ví dụ: $3x\\cdot(2x^2 - x + 4) = 6x^3 - 3x^2 + 12x$.</li>" +
          "<li>Đơn thức có dấu trừ phía trước thì mọi hạng tử trong ngoặc đều <b>đổi dấu</b>: $-2x(x^2 - 5) = -2x^3 + 10x$.</li></ul>"
      },
      {
        heading: "3. Nhân đa thức với đa thức",
        html: "Lấy <b>mỗi hạng tử</b> của đa thức này nhân với <b>từng hạng tử</b> của đa thức kia, cộng các tích rồi thu gọn." +
          "<br>Ví dụ: $(x - 2)(3x^2 + x - 1) = 3x^3 + x^2 - x - 6x^2 - 2x + 2 = 3x^3 - 5x^2 - 3x + 2$." +
          "<br><b>Đặt tính theo cột:</b> viết hai đa thức theo lũy thừa giảm dần, nhân lần lượt từng hạng tử của dòng dưới (từ bậc thấp đến bậc cao) với đa thức dòng trên, mỗi kết quả một dòng, các hạng tử cùng bậc thẳng cột, rồi cộng theo cột:" +
          dt([
            ["", "", "3x^2", "+x", "-1"],
            ["×", "", "", "x", "-2"],
            ["", "", "-6x^2", "-2x", "+2"],
            ["+", "3x^3", "+x^2", "-x", ""],
            ["", "3x^3", "-5x^2", "-3x", "+2"]
          ], [2, 4]) +
          "Nhân một đa thức bậc $m$ với một đa thức bậc $n$ thì được đa thức bậc $m + n$."
      },
      {
        heading: "4. Tính chất của phép nhân đa thức",
        html: "<ul><li>Giao hoán: $A\\cdot B = B\\cdot A$.</li>" +
          "<li>Kết hợp: $(A\\cdot B)\\cdot C = A\\cdot(B\\cdot C)$.</li>" +
          "<li>Phân phối đối với phép cộng: $A\\cdot(B + C) = A\\cdot B + A\\cdot C$.</li></ul>" +
          "Nhờ đó ta có thể đổi chỗ, nhóm các thừa số cho tiện tính, ví dụ $A\\cdot(-B) = -(A\\cdot B)$: nếu đã biết $(x^2 + 1)(x - 3)$ thì $(x^2 + 1)(3 - x)$ chỉ cần đổi dấu mọi hạng tử."
      }
    ],

    skills: [
      "<b>Trước khi nhân</b> nên sắp xếp đa thức theo lũy thừa giảm dần; nhân xong phải <b>thu gọn</b> (cộng các hạng tử cùng bậc).",
      "<b>Kiểm tra nhanh số hạng tử:</b> đa thức $m$ hạng tử nhân đa thức $n$ hạng tử cho $m\\cdot n$ tích trước khi thu gọn — đếm để khỏi sót.",
      "<b>Chỉ cần một hệ số</b> (ví dụ hệ số của $x^2$) thì không cần nhân hết: chỉ cộng các tích có tổng số mũ bằng $2$.",
      "<b>Thử lại bằng một giá trị:</b> thay $x = 1$ vào hai vế; ví dụ $(x - 2)(3x^2 + x - 1)$ tại $x = 1$ là $-1\\cdot 3 = -3$, và $3 - 5 - 3 + 2 = -3$ khớp.",
      "<b>Chứng minh biểu thức không phụ thuộc vào biến:</b> nhân phá ngoặc, thu gọn; nếu kết quả là một hằng số thì giá trị không phụ thuộc vào $x$.",
      "<b>Tìm $x$:</b> nhân phá ngoặc hai vế, các hạng tử $x^2$ (hoặc $x^3$) thường triệt tiêu, còn lại dạng $ax + b = 0$.",
      "<b>Lỗi hay gặp:</b> quên đổi dấu khi trước ngoặc có dấu trừ; cộng nhầm số mũ thành nhân số mũ ($x^2\\cdot x^3 = x^5$, không phải $x^6$); sót tích của hai hạng tử tự do."
    ],

    examples: [
      {
        q: "Tính $(-3x^2)\\cdot\\left(\\frac{2}{3}x^2 - 2x + 1\\right)$.",
        solution: "$(-3x^2)\\cdot\\frac{2}{3}x^2 + (-3x^2)\\cdot(-2x) + (-3x^2)\\cdot 1 = -2x^4 + 6x^3 - 3x^2$."
      },
      {
        q: "Thực hiện phép nhân $(2x + 3)(x^2 - 4x + 1)$.",
        solution: "$(2x + 3)(x^2 - 4x + 1) = 2x\\cdot(x^2 - 4x + 1) + 3\\cdot(x^2 - 4x + 1)$<br>" +
          "$= 2x^3 - 8x^2 + 2x + 3x^2 - 12x + 3$<br>" +
          "$= 2x^3 - 5x^2 - 10x + 3$."
      },
      {
        q: "Rút gọn biểu thức $P = 2x(x^2 - 3x + 1) - x^2(2x - 7)$ rồi tính giá trị của $P$ khi $x = -1$.",
        solution: "$P = 2x^3 - 6x^2 + 2x - 2x^3 + 7x^2 = x^2 + 2x$.<br>" +
          "Khi $x = -1$: $P = 1 - 2 = -1$."
      },
      {
        q: "Chứng minh rằng giá trị của biểu thức $(x + 2)(x - 5) - x(x - 3)$ không phụ thuộc vào giá trị của biến.",
        solution: "$(x + 2)(x - 5) = x^2 - 5x + 2x - 10 = x^2 - 3x - 10$.<br>" +
          "Do đó biểu thức bằng $x^2 - 3x - 10 - x^2 + 3x = -10$.<br>" +
          "Biểu thức luôn bằng $-10$ với mọi $x$, nên giá trị không phụ thuộc vào biến."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.36 – HĐ1",
            q: "Tích $(3x^2)\\cdot(-4x^3)$ bằng",
            options: ["$-12x^5$", "$12x^5$", "$-12x^6$", "$-x^5$"],
            answer: 0,
            explain: "Nhân hệ số: $3\\cdot(-4) = -12$; nhân lũy thừa: $x^2\\cdot x^3 = x^5$. Vậy tích là $-12x^5$."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.36 – HĐ2",
            q: "Kết quả của phép nhân $2x(x^2 - 3x + 4)$ là",
            options: ["$2x^3 - 3x + 4$", "$2x^3 - 6x^2 + 8x$", "$2x^3 - 6x^2 + 4$", "$2x^2 - 6x + 8$"],
            answer: 1,
            explain: "$2x\\cdot x^2 + 2x\\cdot(-3x) + 2x\\cdot 4 = 2x^3 - 6x^2 + 8x$."
          },
          {
            id: "d1q3", level: "de", source: "mới",
            q: "Đa thức $(x^3 + 1)(2x^2 - x)$ (sau khi thu gọn) có bậc là",
            options: ["$6$", "$3$", "$5$", "$2$"],
            answer: 2,
            explain: "Hạng tử bậc cao nhất của tích là $x^3\\cdot 2x^2 = 2x^5$, nên tích có bậc $3 + 2 = 5$."
          },
          {
            id: "d1q4", level: "de", source: "SGK tr.37 – Ví dụ 2",
            q: "Kết quả của phép nhân $(x + 2)(x - 3)$ là",
            options: ["$x^2 - 6$", "$x^2 + x - 6$", "$x^2 - 5x - 6$", "$x^2 - x - 6$"],
            answer: 3,
            explain: "$(x + 2)(x - 3) = x^2 - 3x + 2x - 6 = x^2 - x - 6$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK Bài 27 – BT 7.23",
            q: "Tính $(-0{,}5x^2)\\cdot(4x^2 - 2x + 6)$.",
            options: ["$-2x^4 - x^3 - 3x^2$", "$-2x^4 + x^3 - 3x^2$", "$2x^4 - x^3 + 3x^2$", "$-2x^4 + x^3 + 6$"],
            answer: 1,
            explain: "$(-0{,}5x^2)\\cdot 4x^2 = -2x^4$; $(-0{,}5x^2)\\cdot(-2x) = x^3$; $(-0{,}5x^2)\\cdot 6 = -3x^2$. Vậy kết quả là $-2x^4 + x^3 - 3x^2$."
          },
          {
            id: "d1q6", level: "vua", source: "SGK Bài 27 – BT 7.25",
            q: "Kết quả của phép nhân $(2x - 1)(x^2 + 3x - 2)$ là",
            options: ["$2x^3 + 6x^2 - 4x + 2$", "$2x^3 + 5x^2 - 7x - 2$", "$2x^3 + 7x^2 - x + 2$", "$2x^3 + 5x^2 - 7x + 2$"],
            answer: 3,
            explain: "$2x(x^2 + 3x - 2) - (x^2 + 3x - 2) = 2x^3 + 6x^2 - 4x - x^2 - 3x + 2 = 2x^3 + 5x^2 - 7x + 2$."
          },
          {
            id: "d1q7", level: "vua", source: "SGK Bài 27 – BT 7.24",
            q: "Rút gọn biểu thức $x(x + 3) - x(x - 2)$ ta được",
            options: ["$5x$", "$x$", "$2x^2 + x$", "$-5x$"],
            answer: 0,
            explain: "$x^2 + 3x - x^2 + 2x = 5x$."
          },
          {
            id: "d1q8", level: "vua", source: "mới",
            q: "Hệ số của $x^2$ trong đa thức $(x^2 - 2x + 3)(x + 4)$ là",
            options: ["$4$", "$-2$", "$2$", "$-5$"],
            answer: 2,
            explain: "Các tích cho $x^2$: $x^2\\cdot 4 = 4x^2$ và $(-2x)\\cdot x = -2x^2$. Tổng: $4x^2 - 2x^2 = 2x^2$, hệ số là $2$. (Cả tích: $x^3 + 2x^2 - 5x + 12$.)"
          },
          {
            id: "d1q9", level: "kho", source: "SBT Bài 27 – BT 7.22",
            q: "Giá trị của $x$ thỏa mãn $x(2x - 1) - 2x(x + 3) = 14$ là",
            options: ["$x = 2$", "$x = -\\frac{14}{5}$", "$x = 14$", "$x = -2$"],
            answer: 3,
            explain: "$2x^2 - x - 2x^2 - 6x = 14 \\Rightarrow -7x = 14 \\Rightarrow x = -2$."
          },
          {
            id: "d1q10", level: "kho", source: "mới",
            q: "Một hình chữ nhật có chiều dài $2x + 3$ (cm) và chiều rộng $x - 1$ (cm) với $x > 1$. Đa thức biểu thị diện tích (cm²) của hình chữ nhật là",
            options: ["$2x^2 + x - 3$", "$2x^2 - x - 3$", "$2x^2 + 5x - 3$", "$3x + 2$"],
            answer: 0,
            explain: "$S = (2x + 3)(x - 1) = 2x^2 - 2x + 3x - 3 = 2x^2 + x - 3$."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK tr.37 – Vận dụng 1", maxPoints: 1.5,
            q: "a) Rút gọn biểu thức $P(x) = 3x(x^2 - 2x + 1) - x^2(3x - 5)$.<br>b) Tính giá trị của $P(x)$ khi $x = -2$.",
            modelAnswer: "a) $3x(x^2 - 2x + 1) = 3x^3 - 6x^2 + 3x$; $\\ x^2(3x - 5) = 3x^3 - 5x^2$.<br>" +
              "$P(x) = 3x^3 - 6x^2 + 3x - 3x^3 + 5x^2 = -x^2 + 3x$.<br>" +
              "b) $P(-2) = -(-2)^2 + 3\\cdot(-2) = -4 - 6 = -10$.",
            rubric: [
              { pts: 0.5, text: "Nhân đúng hai tích $3x^3 - 6x^2 + 3x$ và $3x^3 - 5x^2$." },
              { pts: 0.5, text: "Thu gọn đúng $P(x) = -x^2 + 3x$ (chú ý đổi dấu khi bỏ ngoặc)." },
              { pts: 0.5, text: "Tính đúng $P(-2) = -10$." }
            ]
          },
          {
            id: "d1e2", level: "vua", source: "SGK tr.38 – Luyện tập 2", maxPoints: 1.5,
            q: "Tính $(x^2 - 3x + 2)(2x + 1)$ bằng cách đặt tính nhân.",
            modelAnswer: "Đặt tính (nhân lần lượt $1$ rồi $2x$ với đa thức dòng trên):" +
              dt([
                ["", "", "x^2", "-3x", "+2"],
                ["×", "", "", "2x", "+1"],
                ["", "", "x^2", "-3x", "+2"],
                ["+", "2x^3", "-6x^2", "+4x", ""],
                ["", "2x^3", "-5x^2", "+x", "+2"]
              ], [2, 4]) +
              "Vậy $(x^2 - 3x + 2)(2x + 1) = 2x^3 - 5x^2 + x + 2$.",
            rubric: [
              { pts: 0.5, text: "Viết đúng dòng $1\\cdot(x^2 - 3x + 2) = x^2 - 3x + 2$." },
              { pts: 0.5, text: "Viết đúng dòng $2x\\cdot(x^2 - 3x + 2) = 2x^3 - 6x^2 + 4x$, các hạng tử cùng bậc thẳng cột." },
              { pts: 0.5, text: "Cộng theo cột ra đúng $2x^3 - 5x^2 + x + 2$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK tr.36 – HĐ1",
            q: "Tích $(-2x^3)\\cdot(5x)$ bằng",
            options: ["$-10x^3$", "$-10x^4$", "$10x^4$", "$3x^4$"],
            answer: 1,
            explain: "$(-2)\\cdot 5 = -10$ và $x^3\\cdot x = x^4$. Vậy tích là $-10x^4$."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.36 – Luyện tập 1",
            q: "Kết quả của phép nhân $-3x^2(x^2 - 2x + 5)$ là",
            options: ["$-3x^4 - 6x^3 - 15x^2$", "$-3x^4 - 2x + 5$", "$-3x^4 + 6x^3 - 15x^2$", "$3x^4 - 6x^3 + 15x^2$"],
            answer: 2,
            explain: "$-3x^2\\cdot x^2 = -3x^4$; $-3x^2\\cdot(-2x) = 6x^3$; $-3x^2\\cdot 5 = -15x^2$."
          },
          {
            id: "d2q3", level: "de", source: "mới",
            q: "Nhân một đơn thức bậc $2$ với một đa thức bậc $3$ ta được một đa thức có bậc",
            options: ["$5$", "$6$", "$3$", "$2$"],
            answer: 0,
            explain: "Khi nhân, số mũ được cộng lại: hạng tử bậc cao nhất có bậc $2 + 3 = 5$."
          },
          {
            id: "d2q4", level: "de", source: "SGK tr.37 – Ví dụ 2",
            q: "Kết quả của phép nhân $(x - 4)(x + 1)$ là",
            options: ["$x^2 - 4$", "$x^2 + 3x - 4$", "$x^2 - 5x - 4$", "$x^2 - 3x - 4$"],
            answer: 3,
            explain: "$x^2 + x - 4x - 4 = x^2 - 3x - 4$."
          },
          {
            id: "d2q5", level: "vua", source: "SGK Bài 27 – BT 7.23",
            q: "Tính $\\frac{1}{2}x\\cdot(4x^2 - 6x + 2)$.",
            options: ["$2x^3 - 3x^2 + 1$", "$2x^3 - 3x^2 + x$", "$2x^2 - 3x + 1$", "$8x^3 - 12x^2 + 4x$"],
            answer: 1,
            explain: "$\\frac{1}{2}x\\cdot 4x^2 = 2x^3$; $\\frac{1}{2}x\\cdot(-6x) = -3x^2$; $\\frac{1}{2}x\\cdot 2 = x$."
          },
          {
            id: "d2q6", level: "vua", source: "SGK Bài 27 – BT 7.26",
            q: "Kết quả của phép nhân $(3x + 2)(x^2 - x + 1)$ là",
            options: ["$3x^3 - x^2 + x + 2$", "$3x^3 - 3x^2 + 3x + 2$", "$3x^3 + x^2 - x + 2$", "$3x^3 - 5x^2 + 5x + 2$"],
            answer: 0,
            explain: "$3x^3 - 3x^2 + 3x + 2x^2 - 2x + 2 = 3x^3 - x^2 + x + 2$."
          },
          {
            id: "d2q7", level: "vua", source: "SGK Bài 27 – BT 7.24",
            q: "Rút gọn biểu thức $2x(x - 1) - x(2x + 3)$ ta được",
            options: ["$x$", "$4x^2 + x$", "$-5x$", "$5x$"],
            answer: 2,
            explain: "$2x^2 - 2x - 2x^2 - 3x = -5x$."
          },
          {
            id: "d2q8", level: "vua", source: "mới",
            q: "Hệ số của $x^2$ trong đa thức $(2x^2 - x - 3)(x - 5)$ là",
            options: ["$-10$", "$-9$", "$-1$", "$-11$"],
            answer: 3,
            explain: "Các tích cho $x^2$: $2x^2\\cdot(-5) = -10x^2$ và $(-x)\\cdot x = -x^2$. Tổng $-11x^2$. (Cả tích: $2x^3 - 11x^2 + 2x + 15$.)"
          },
          {
            id: "d2q9", level: "kho", source: "SBT Bài 27 – BT 7.22",
            q: "Giá trị của $x$ thỏa mãn $(x + 2)(x - 1) - x(x + 4) = 7$ là",
            options: ["$x = 3$", "$x = -3$", "$x = -\\frac{5}{3}$", "$x = \\frac{7}{5}$"],
            answer: 1,
            explain: "$(x + 2)(x - 1) = x^2 + x - 2$. Vế trái: $x^2 + x - 2 - x^2 - 4x = -3x - 2$. Từ $-3x - 2 = 7$ suy ra $x = -3$."
          },
          {
            id: "d2q10", level: "kho", source: "SGK Bài 27 – BT 7.27",
            q: "Một hình hộp chữ nhật có ba kích thước là $x$; $x + 2$; $x - 1$ (cm) với $x > 1$. Đa thức biểu thị thể tích (cm³) của hình hộp là",
            options: ["$x^3 + x^2 + 2x$", "$x^3 - x^2 - 2x$", "$x^3 + x^2 - 2x$", "$3x + 1$"],
            answer: 2,
            explain: "$V = x(x + 2)(x - 1) = x(x^2 + x - 2) = x^3 + x^2 - 2x$."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SBT Bài 27 – BT 7.21", maxPoints: 1.5,
            q: "Chứng minh rằng giá trị của biểu thức $A = (x - 3)(x + 4) - x(x + 1) + 5$ không phụ thuộc vào giá trị của biến $x$.",
            modelAnswer: "$(x - 3)(x + 4) = x^2 + 4x - 3x - 12 = x^2 + x - 12$.<br>" +
              "$x(x + 1) = x^2 + x$.<br>" +
              "$A = x^2 + x - 12 - x^2 - x + 5 = -7$.<br>" +
              "Vậy $A = -7$ với mọi $x$, tức giá trị của $A$ không phụ thuộc vào biến.",
            rubric: [
              { pts: 0.5, text: "Nhân đúng $(x - 3)(x + 4) = x^2 + x - 12$." },
              { pts: 0.5, text: "Bỏ ngoặc đúng dấu và thu gọn được $A = -7$." },
              { pts: 0.5, text: "Kết luận giá trị không phụ thuộc vào biến." }
            ]
          },
          {
            id: "d2e2", level: "vua", source: "SGK Bài 27 – BT 7.26", maxPoints: 1.5,
            q: "a) Tính $(x^2 - 2x + 3)(x - 1)$.<br>b) Từ đó suy ra kết quả của phép nhân $(x^2 - 2x + 3)(1 - x)$. Giải thích.",
            modelAnswer: "a) $(x^2 - 2x + 3)(x - 1) = x^3 - x^2 - 2x^2 + 2x + 3x - 3 = x^3 - 3x^2 + 5x - 3$.<br>" +
              "b) Vì $1 - x = -(x - 1)$ nên $(x^2 - 2x + 3)(1 - x) = -(x^2 - 2x + 3)(x - 1) = -(x^3 - 3x^2 + 5x - 3) = -x^3 + 3x^2 - 5x + 3$.",
            rubric: [
              { pts: 0.5, text: "Nhân và liệt kê đủ các tích ở câu a." },
              { pts: 0.5, text: "Thu gọn đúng $x^3 - 3x^2 + 5x - 3$." },
              { pts: 0.5, text: "Giải thích $1 - x = -(x - 1)$ và viết đúng $-x^3 + 3x^2 - 5x + 3$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.36 – HĐ1",
            q: "Tích $\\left(\\frac{2}{3}x^2\\right)\\cdot(-6x^4)$ bằng",
            options: ["$-4x^8$", "$4x^6$", "$-9x^6$", "$-4x^6$"],
            answer: 3,
            explain: "$\\frac{2}{3}\\cdot(-6) = -4$; $x^2\\cdot x^4 = x^6$. Tích là $-4x^6$."
          },
          {
            id: "d3q2", level: "de", source: "SGK tr.36 – Ví dụ 1",
            q: "Kết quả của phép nhân $-x(2x^2 + x - 7)$ là",
            options: ["$-2x^3 - x^2 + 7x$", "$-2x^3 + x^2 - 7x$", "$-2x^3 - x^2 - 7x$", "$2x^3 + x^2 - 7x$"],
            answer: 0,
            explain: "Nhân $-x$ với từng hạng tử, mọi hạng tử đổi dấu: $-2x^3 - x^2 + 7x$."
          },
          {
            id: "d3q3", level: "de", source: "SGK tr.38 – Tính chất",
            q: "Đẳng thức $A\\cdot(B + C) = A\\cdot B + A\\cdot C$ (với $A, B, C$ là các đa thức) thể hiện tính chất nào của phép nhân đa thức?",
            options: ["Giao hoán", "Kết hợp", "Phân phối của phép nhân đối với phép cộng", "Phân phối của phép cộng đối với phép nhân"],
            answer: 2,
            explain: "Đây là tính chất phân phối của phép nhân đối với phép cộng."
          },
          {
            id: "d3q4", level: "de", source: "SGK tr.37 – Ví dụ 2",
            q: "Kết quả của phép nhân $(2x + 1)(x - 3)$ là",
            options: ["$2x^2 - 3$", "$2x^2 - 5x - 3$", "$2x^2 - 7x - 3$", "$2x^2 + 5x - 3$"],
            answer: 1,
            explain: "$2x^2 - 6x + x - 3 = 2x^2 - 5x - 3$."
          },
          {
            id: "d3q5", level: "vua", source: "SGK Bài 27 – BT 7.23",
            q: "Tính $1{,}5x^2\\cdot(2x^2 - 4x + 1)$.",
            options: ["$3x^4 - 6x^3 + 1{,}5x^2$", "$3x^4 - 6x^3 + 1{,}5$", "$3x^4 + 6x^3 + 1{,}5x^2$", "$3x^2 - 6x + 1{,}5$"],
            answer: 0,
            explain: "$1{,}5x^2\\cdot 2x^2 = 3x^4$; $1{,}5x^2\\cdot(-4x) = -6x^3$; $1{,}5x^2\\cdot 1 = 1{,}5x^2$."
          },
          {
            id: "d3q6", level: "vua", source: "SGK Bài 27 – BT 7.26",
            q: "Kết quả của phép nhân $(x^2 + 2x - 1)(x - 3)$ là",
            options: ["$x^3 - x^2 - 5x + 3$", "$x^3 + 5x^2 - 7x + 3$", "$x^3 - x^2 - 7x - 3$", "$x^3 - x^2 - 7x + 3$"],
            answer: 3,
            explain: "$x^3 - 3x^2 + 2x^2 - 6x - x + 3 = x^3 - x^2 - 7x + 3$."
          },
          {
            id: "d3q7", level: "vua", source: "SGK tr.37 – Thử thách nhỏ",
            q: "Rút gọn biểu thức $x^2(x + 1) - x(x^2 - 2)$ ta được",
            options: ["$x^2 - 2x$", "$2x^3 + x^2 - 2x$", "$x^2 + 2x$", "$x^2 + 2$"],
            answer: 2,
            explain: "$x^3 + x^2 - x^3 + 2x = x^2 + 2x$."
          },
          {
            id: "d3q8", level: "vua", source: "SGK Bài 27 – BT 7.28",
            q: "Hệ số của $x^3$ trong đa thức $(2x^2 - 3x + 1)(3x^2 + x - 4)$ là",
            options: ["$-9$", "$-7$", "$2$", "$-11$"],
            answer: 1,
            explain: "Các tích cho $x^3$: $2x^2\\cdot x = 2x^3$ và $(-3x)\\cdot 3x^2 = -9x^3$. Tổng $-7x^3$. (Cả tích: $6x^4 - 7x^3 - 8x^2 + 13x - 4$.)"
          },
          {
            id: "d3q9", level: "kho", source: "SBT Bài 27 – BT 7.22",
            q: "Giá trị của $x$ thỏa mãn $3x(x - 2) - (3x + 1)(x - 1) = 9$ là",
            options: ["$x = 2$", "$x = -\\frac{5}{4}$", "$x = \\frac{8}{7}$", "$x = -2$"],
            answer: 3,
            explain: "$(3x + 1)(x - 1) = 3x^2 - 2x - 1$. Vế trái: $3x^2 - 6x - 3x^2 + 2x + 1 = -4x + 1$. Từ $-4x + 1 = 9$ suy ra $x = -2$."
          },
          {
            id: "d3q10", level: "kho", source: "mới",
            q: "Một mảnh vườn hình chữ nhật có chiều rộng $x$ (m), chiều dài hơn chiều rộng $5$ m. Người ta mở rộng mỗi chiều thêm $2$ m. Diện tích mảnh vườn tăng thêm (m²) là",
            options: ["$4x + 14$", "$4$", "$2x + 14$", "$x^2 + 9x + 14$"],
            answer: 0,
            explain: "Diện tích mới $(x + 2)(x + 7) = x^2 + 9x + 14$; diện tích cũ $x(x + 5) = x^2 + 5x$. Phần tăng: $4x + 14$."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK tr.38 – Luyện tập 2", maxPoints: 1.5,
            q: "Tính $(x^3 - 2x^2 + x - 3)(2x - 1)$ bằng cách đặt tính nhân.",
            modelAnswer: "Đặt tính (nhân lần lượt $-1$ rồi $2x$ với đa thức dòng trên):" +
              dt([
                ["", "", "x^3", "-2x^2", "+x", "-3"],
                ["×", "", "", "", "2x", "-1"],
                ["", "", "-x^3", "+2x^2", "-x", "+3"],
                ["+", "2x^4", "-4x^3", "+2x^2", "-6x", ""],
                ["", "2x^4", "-5x^3", "+4x^2", "-7x", "+3"]
              ], [2, 4]) +
              "Vậy $(x^3 - 2x^2 + x - 3)(2x - 1) = 2x^4 - 5x^3 + 4x^2 - 7x + 3$.",
            rubric: [
              { pts: 0.5, text: "Viết đúng dòng $-1\\cdot(x^3 - 2x^2 + x - 3) = -x^3 + 2x^2 - x + 3$." },
              { pts: 0.5, text: "Viết đúng dòng $2x^4 - 4x^3 + 2x^2 - 6x$, thẳng cột theo bậc." },
              { pts: 0.5, text: "Cộng theo cột ra đúng $2x^4 - 5x^3 + 4x^2 - 7x + 3$." }
            ]
          },
          {
            id: "d3e2", level: "vua", source: "SBT Bài 27 – BT 7.21", maxPoints: 1.5,
            q: "Chứng minh rằng giá trị của biểu thức $B = x(2x + 1) - x^2(x + 2) + x^3 - x + 3$ không phụ thuộc vào giá trị của biến $x$.",
            modelAnswer: "$x(2x + 1) = 2x^2 + x$; $\\ x^2(x + 2) = x^3 + 2x^2$.<br>" +
              "$B = 2x^2 + x - x^3 - 2x^2 + x^3 - x + 3$<br>" +
              "$= (x^3 - x^3) + (2x^2 - 2x^2) + (x - x) + 3 = 3$.<br>" +
              "Vậy $B = 3$ với mọi $x$, giá trị của $B$ không phụ thuộc vào biến.",
            rubric: [
              { pts: 0.5, text: "Nhân đúng $2x^2 + x$ và $x^3 + 2x^2$." },
              { pts: 0.5, text: "Bỏ ngoặc đúng dấu, nhóm và thu gọn được $B = 3$." },
              { pts: 0.5, text: "Kết luận giá trị không phụ thuộc vào biến." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "SBT Bài 27 – BT 7.20a",
            q: "Kết quả của phép nhân $(x^3 + 2x^2 - 3x - 1)(2x - 3)$ là",
            options: ["$2x^4 + x^3 - 12x^2 + 7x + 3$", "$2x^4 + 7x^3 - 12x^2 + 7x + 3$", "$2x^4 + x^3 - 12x^2 + 11x + 3$", "$2x^4 + x^3 - 6x^2 + 7x - 3$"],
            answer: 0,
            explain: "$2x(x^3 + 2x^2 - 3x - 1) = 2x^4 + 4x^3 - 6x^2 - 2x$; $\\ -3(x^3 + 2x^2 - 3x - 1) = -3x^3 - 6x^2 + 9x + 3$. Cộng lại: $2x^4 + x^3 - 12x^2 + 7x + 3$."
          },
          {
            id: "d4q2", level: "vua", source: "SBT Bài 27 – BT 7.20b",
            q: "Kết quả của phép nhân $(-2x^2 + 6x + 4)\\left(-\\frac{1}{2}x + 1\\right)$ là",
            options: ["$x^3 - x^2 + 4x + 4$", "$x^3 - 5x^2 + 4x + 4$", "$-x^3 - 5x^2 + 4x + 4$", "$x^3 - 5x^2 + 8x + 4$"],
            answer: 1,
            explain: "$-\\frac{1}{2}x\\cdot(-2x^2 + 6x + 4) = x^3 - 3x^2 - 2x$; $\\ 1\\cdot(-2x^2 + 6x + 4) = -2x^2 + 6x + 4$. Cộng lại: $x^3 - 5x^2 + 4x + 4$."
          },
          {
            id: "d4q3", level: "vua", source: "SBT Bài 27 – BT 7.20c",
            q: "Hệ số của $x^3$ trong đa thức $(x^4 + 3x^3 - 2)(x^2 - 2x + 1)$ là",
            options: ["$-5$", "$1$", "$3$", "$-3$"],
            answer: 2,
            explain: "Các tích cho $x^3$: chỉ có $3x^3\\cdot 1 = 3x^3$ ($x^4$ nhân với hạng tử nào cũng có bậc ít nhất $4$; $-2$ nhân với các hạng tử của $x^2 - 2x + 1$ chỉ cho bậc không quá $2$). Hệ số là $3$."
          },
          {
            id: "d4q4", level: "kho", source: "SBT Bài 27 – BT 7.21a",
            q: "Biểu thức $A = (x - 4)(2x + 1) - 2x(x - 3) + (x + 7)$ có giá trị",
            options: ["bằng $2x + 3$ nên phụ thuộc vào $x$", "luôn bằng $-11$", "luôn bằng $11$", "luôn bằng $3$"],
            answer: 3,
            explain: "$(x - 4)(2x + 1) = 2x^2 - 7x - 4$. Do đó $A = 2x^2 - 7x - 4 - 2x^2 + 6x + x + 7 = 3$ với mọi $x$."
          },
          {
            id: "d4q5", level: "kho", source: "SBT Bài 27 – BT 7.21b",
            q: "Rút gọn biểu thức $B = (x^2 - 4x + 5)(x - 1) - (x^2 - 2x)(x - 3) - 3(x - 2)$ ta được",
            options: ["$B = 6x - 11$", "$B = 1$", "$B = -11$", "$B = 3x - 5$"],
            answer: 1,
            explain: "$(x^2 - 4x + 5)(x - 1) = x^3 - 5x^2 + 9x - 5$; $(x^2 - 2x)(x - 3) = x^3 - 5x^2 + 6x$. Hiệu hai tích là $3x - 5$; trừ tiếp $3x - 6$ được $B = 1$."
          },
          {
            id: "d4q6", level: "kho", source: "SBT Bài 27 – BT 7.22",
            q: "Giá trị của $x$ để $(x^2 - 3x + 4)(x - 2) = (x^2 + x)(x - 6)$ là",
            options: ["$x = 2$", "$x = -\\frac{1}{2}$", "$x = \\frac{1}{2}$", "$x = \\frac{2}{11}$"],
            answer: 2,
            explain: "Vế trái: $x^3 - 5x^2 + 10x - 8$. Vế phải: $x^3 - 5x^2 - 6x$. Chuyển vế và thu gọn: $16x - 8 = 0$, nên $x = \\frac{1}{2}$."
          },
          {
            id: "d4q7", level: "kho", source: "SBT Bài 27 – BT 7.23a",
            q: "Rút gọn $(x^4 - 2x^2 + 4)(x^2 + 2)$ rồi tính giá trị tại $x = -2$, ta được",
            options: ["$56$", "$-56$", "$8$", "$72$"],
            answer: 3,
            explain: "$(x^4 - 2x^2 + 4)(x^2 + 2) = x^6 + 2x^4 - 2x^4 - 4x^2 + 4x^2 + 8 = x^6 + 8$. Tại $x = -2$: $(-2)^6 + 8 = 64 + 8 = 72$."
          },
          {
            id: "d4q8", level: "kho", source: "SBT Bài 27 – BT 7.24",
            q: "Với mọi số tự nhiên $n$, biểu thức $(2n + 1)(2n + 3) + 1$ luôn chia hết cho số nào sau đây?",
            options: ["$4$", "$8$", "$3$", "$16$"],
            answer: 0,
            explain: "$(2n + 1)(2n + 3) + 1 = 4n^2 + 8n + 4 = 4(n^2 + 2n + 1)$ nên luôn chia hết cho $4$. Với $n = 0$ biểu thức bằng $4$, không chia hết cho $8$, $3$, $16$."
          },
          {
            id: "d4q9", level: "kho", source: "SGK Bài 27 – BT 7.29",
            q: "Rào một mảnh vườn hình chữ nhật bằng cọc: mỗi góc có một cọc, hai cọc liên tiếp cách nhau $0{,}1$ m. Số cọc trên chiều dài nhiều hơn số cọc trên chiều rộng $20$ chiếc. Gọi $x$ là số cọc trên chiều rộng. Đa thức biểu thị diện tích (m²) mảnh vườn là",
            options: ["$0{,}01x^2 + 0{,}2x$", "$0{,}01x^2 + 0{,}18x - 0{,}19$", "$0{,}01x^2 + 0{,}2x - 0{,}21$", "$x^2 + 18x - 19$"],
            answer: 1,
            explain: "Chiều rộng có $x$ cọc nên dài $0{,}1(x - 1)$ m; chiều dài có $x + 20$ cọc nên dài $0{,}1(x + 19)$ m. Diện tích: $0{,}01(x - 1)(x + 19) = 0{,}01(x^2 + 18x - 19) = 0{,}01x^2 + 0{,}18x - 0{,}19$."
          },
          {
            id: "d4q10", level: "kho", source: "SGK tr.38 – Vận dụng 3",
            q: "Bạn An lấy tuổi của mình cộng $2$ rồi nhân với chính nó (kết quả thứ nhất); lấy tuổi trừ $2$ rồi nhân với chính nó (kết quả thứ hai). Hiệu kết quả thứ nhất trừ kết quả thứ hai bằng $104$. Tuổi của An là",
            options: ["$26$", "$52$", "$13$", "$12$"],
            answer: 2,
            explain: "Gọi tuổi là $x$. $(x + 2)(x + 2) = x^2 + 4x + 4$; $(x - 2)(x - 2) = x^2 - 4x + 4$. Hiệu bằng $8x$. Từ $8x = 104$ suy ra $x = 13$."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 27 – BT 7.23b", maxPoints: 1.5,
            q: "Rút gọn biểu thức $P = (x^3 + 2x^2 + x + 3)(x^2 + x + 1) - x(3x^3 + 4x^2 + 6x + 4)$ rồi tính giá trị của $P$ tại $x = -2$.",
            modelAnswer: "$(x^3 + 2x^2 + x + 3)(x^2 + x + 1)$<br>" +
              "$= x^5 + x^4 + x^3 + 2x^4 + 2x^3 + 2x^2 + x^3 + x^2 + x + 3x^2 + 3x + 3$<br>" +
              "$= x^5 + 3x^4 + 4x^3 + 6x^2 + 4x + 3$.<br>" +
              "$x(3x^3 + 4x^2 + 6x + 4) = 3x^4 + 4x^3 + 6x^2 + 4x$.<br>" +
              "Do đó $P = x^5 + 3x^4 + 4x^3 + 6x^2 + 4x + 3 - 3x^4 - 4x^3 - 6x^2 - 4x = x^5 + 3$.<br>" +
              "Tại $x = -2$: $P = (-2)^5 + 3 = -32 + 3 = -29$.",
            rubric: [
              { pts: 0.5, text: "Nhân đúng tích thứ nhất $x^5 + 3x^4 + 4x^3 + 6x^2 + 4x + 3$." },
              { pts: 0.5, text: "Trừ đúng và thu gọn $P = x^5 + 3$." },
              { pts: 0.5, text: "Tính đúng $P(-2) = -29$." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 27 – BT 7.24", maxPoints: 1.5,
            q: "Chứng minh rằng với mọi số nguyên $n$, biểu thức $(n + 4)(n + 5) - (n - 2)(n - 1)$ luôn chia hết cho $6$.",
            modelAnswer: "$(n + 4)(n + 5) = n^2 + 5n + 4n + 20 = n^2 + 9n + 20$.<br>" +
              "$(n - 2)(n - 1) = n^2 - n - 2n + 2 = n^2 - 3n + 2$.<br>" +
              "Hiệu: $n^2 + 9n + 20 - n^2 + 3n - 2 = 12n + 18 = 6(2n + 3)$.<br>" +
              "Vì $n$ nguyên nên $2n + 3$ nguyên, do đó biểu thức luôn chia hết cho $6$.",
            rubric: [
              { pts: 0.5, text: "Nhân đúng hai tích $n^2 + 9n + 20$ và $n^2 - 3n + 2$." },
              { pts: 0.5, text: "Thu gọn hiệu được $12n + 18$." },
              { pts: 0.5, text: "Viết $12n + 18 = 6(2n + 3)$ và kết luận chia hết cho $6$." }
            ]
          }
        ]
      }
    ]
  });
})();
