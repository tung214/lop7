(function () {
  // Đặt tính cột dọc: col("+", [[1,-2,0,5],[2,0,3,-1]], ["P", "Q", "P + Q"])
  // Mỗi dòng là mảng hệ số từ bậc cao nhất xuống hệ số tự do (cùng độ dài). Dòng kết quả được tự tính.
  function fmtNum(a) {
    var s = String(Math.round(a * 1e6) / 1e6);
    return s.replace(".", "{,}");
  }
  function term(c, d, first) {
    if (c === 0) return "";
    var a = Math.abs(c);
    var coef = (a === 1 && d > 0) ? "" : fmtNum(a);
    var v = d === 0 ? "" : (d === 1 ? "x" : "x^" + d);
    var sign = c < 0 ? "-" : (first ? "" : "+");
    return (first ? "" : "{}") + sign + coef + v;
  }
  function rowCells(coefs) {
    var n = coefs.length - 1, first = true, cells = [];
    for (var i = 0; i <= n; i++) {
      var t = term(coefs[i], n - i, first);
      if (coefs[i] !== 0) first = false;
      cells.push(t);
    }
    if (first) cells[n] = "0";
    return cells;
  }
  function col(op, rows, labels) {
    var len = rows[0].length, res = [];
    for (var i = 0; i < len; i++) {
      var s = rows[0][i];
      for (var k = 1; k < rows.length; k++) s = op === "+" ? s + rows[k][i] : s - rows[k][i];
      res.push(Math.round(s * 1e6) / 1e6);
    }
    labels = labels || [];
    var lab = function (j) { return labels[j] ? labels[j] + " =" : ""; };
    var spec = "rc" + new Array(len + 1).join("r");
    var lines = [];
    rows.forEach(function (r, j) {
      var o = (j === 1) ? (op === "+" ? "+" : "-") : "";
      lines.push([lab(j), o].concat(rowCells(r)).join(" & "));
    });
    lines.push("\\hline " + [lab(rows.length), ""].concat(rowCells(res)).join(" & "));
    return "$$\\begin{array}{" + spec + "}" + lines.join(" \\\\ ") + "\\end{array}$$";
  }

  registerLesson({
    id: "c7-b26",
    chapter: 7,
    kind: "lesson",
    title: "Bài 26. Phép cộng và phép trừ đa thức một biến",
    sgkPages: [31, 33],
    sbtPages: [26, 28],
    objectives: [
      "Cộng, trừ hai đa thức một biến theo hai cách: bỏ ngoặc rồi nhóm hạng tử cùng bậc, hoặc đặt tính cột dọc",
      "Nhận biết và vận dụng tính chất giao hoán, kết hợp của phép cộng đa thức",
      "Tìm đa thức chưa biết trong các đẳng thức dạng $P + Q = R$, $P - Q = R$",
      "Lập đa thức biểu thị các đại lượng trong bài toán thực tế"
    ],

    theory: [
      {
        heading: "1. Cộng hai đa thức một biến",
        html: "Kết quả của phép cộng hai đa thức là một đa thức. Có hai cách trình bày:" +
          "<ul><li><b>Cách 1 (hàng ngang):</b> viết hai đa thức trong ngoặc, nối bằng dấu $+$, bỏ ngoặc rồi nhóm các hạng tử cùng bậc và thu gọn.</li>" +
          "<li><b>Cách 2 (cột dọc):</b> sắp xếp hai đa thức theo lũy thừa giảm dần, viết đa thức này dưới đa thức kia sao cho các hạng tử <b>cùng bậc thẳng cột</b>, rồi cộng theo từng cột. Hạng tử nào bị khuyết thì để trống chỗ đó.</li></ul>" +
          "Ví dụ: $P = x^3 - 2x^2 + 5$ và $Q = 2x^3 + 3x - 1$.<br>" +
          "Cách 1: $P + Q = x^3 - 2x^2 + 5 + 2x^3 + 3x - 1 = (x^3 + 2x^3) - 2x^2 + 3x + (5 - 1) = 3x^3 - 2x^2 + 3x + 4$.<br>Cách 2:" +
          col("+", [[1, -2, 0, 5], [2, 0, 3, -1]], ["P", "Q", "P + Q"])
      },
      {
        heading: "2. Tính chất của phép cộng đa thức",
        html: "Giống như phép cộng các số, với mọi đa thức $A, B, C$:" +
          "<ul><li>Giao hoán: $A + B = B + A$.</li>" +
          "<li>Kết hợp: $(A + B) + C = A + (B + C)$; vì vậy có thể viết gọn $A + B + C$ và cộng theo thứ tự thuận tiện.</li>" +
          "<li>Cộng với đa thức không: $A + 0 = 0 + A = A$.</li></ul>"
      },
      {
        heading: "3. Trừ hai đa thức một biến",
        html: "Cũng có hai cách như phép cộng:" +
          "<ul><li><b>Cách 1:</b> $P - Q = (\\ldots) - (\\ldots)$. Khi bỏ ngoặc đứng sau dấu $-$ phải <b>đổi dấu tất cả</b> các hạng tử trong ngoặc, rồi nhóm hạng tử cùng bậc.</li>" +
          "<li><b>Cách 2:</b> đặt $Q$ dưới $P$ sao cho các hạng tử cùng bậc thẳng cột, rồi <b>trừ</b> theo từng cột (hệ số trên trừ hệ số dưới).</li></ul>" +
          "Với $P, Q$ ở ví dụ trên: $P - Q = x^3 - 2x^2 + 5 - 2x^3 - 3x + 1 = -x^3 - 2x^2 - 3x + 6$." +
          col("-", [[1, -2, 0, 5], [2, 0, 3, -1]], ["P", "Q", "P - Q"])
      },
      {
        heading: "4. Tìm đa thức chưa biết",
        html: "Tương tự như với các số:" +
          "<ul><li>Nếu $Q + R = P$ thì $R = P - Q$; ngược lại, nếu $R = P - Q$ thì $Q + R = P$.</li>" +
          "<li>Nếu $P - R = Q$ thì $R = P - Q$.</li>" +
          "<li>Nếu $R - Q = P$ thì $R = P + Q$.</li></ul>"
      }
    ],

    skills: [
      "<b>Thu gọn và sắp xếp trước:</b> trước khi cộng/trừ, nên thu gọn từng đa thức và sắp xếp theo lũy thừa giảm dần để không bỏ sót hạng tử.",
      "<b>Dấu trừ trước ngoặc:</b> $-(a x^2 - bx + c) = -ax^2 + bx - c$. Lỗi hay gặp nhất là chỉ đổi dấu hạng tử đầu tiên.",
      "<b>Đặt tính cột dọc:</b> hạng tử bị khuyết thì để ô trống; khi trừ theo cột, lấy hệ số dòng trên trừ hệ số dòng dưới (chú ý trừ số âm thành cộng).",
      "<b>Tìm đa thức chưa biết:</b> đưa về dạng \"đa thức cần tìm $=$ …\" rồi mới tính: $A + X = B \\Rightarrow X = B - A$; $A - X = B \\Rightarrow X = A - B$; $X - A = B \\Rightarrow X = B + A$.",
      "<b>Ba đa thức:</b> $A - B - C = A - (B + C)$. Thường tính $B + C$ trước rồi trừ một lần cho gọn.",
      "<b>Kiểm tra nhanh:</b> thay một giá trị dễ (ví dụ $x = 1$) vào cả hai vế: giá trị của $P + Q$ phải bằng $P(1) + Q(1)$.",
      "<b>Nhận xét:</b> $A - B$ và $B - A$ là hai đa thức đối nhau (các hệ số cùng bậc là hai số đối nhau). Bậc của tổng/hiệu không vượt quá bậc lớn nhất của hai đa thức và có thể nhỏ hơn nếu các hạng tử bậc cao triệt tiêu."
    ],

    examples: [
      {
        q: "Cho $P = 3x^4 - 2x^3 + 5x - 1$ và $Q = -x^4 + 4x^2 - 2x + 6$. Tính $P + Q$ và $P - Q$ bằng cách đặt tính.",
        solution: "Để trống chỗ hạng tử bậc hai của $P$ và bậc ba của $Q$:" +
          col("+", [[3, -2, 0, 5, -1], [-1, 0, 4, -2, 6]], ["P", "Q", "P + Q"]) +
          col("-", [[3, -2, 0, 5, -1], [-1, 0, 4, -2, 6]], ["P", "Q", "P - Q"]) +
          "Vậy $P + Q = 2x^4 - 2x^3 + 4x^2 + 3x + 5$; $P - Q = 4x^4 - 2x^3 - 4x^2 + 7x - 7$."
      },
      {
        q: "Cho $H = x^4 - 2x^3 + 3x - 2$. Tìm các đa thức $M$ và $N$ sao cho<br>a) $H + M = x^5 - x^2 + 4$;<br>b) $H - N = 3x^3$.",
        solution: "a) $M = (x^5 - x^2 + 4) - H = x^5 - x^2 + 4 - x^4 + 2x^3 - 3x + 2 = x^5 - x^4 + 2x^3 - x^2 - 3x + 6$.<br>" +
          "b) $H - N = 3x^3 \\Rightarrow N = H - 3x^3 = x^4 - 2x^3 + 3x - 2 - 3x^3 = x^4 - 5x^3 + 3x - 2$."
      },
      {
        q: "Cho $A = 2x^3 + x^2 - 3$, $B = x^3 - 2x + 4$, $C = -3x^3 + x^2 + x$. Tính $A + B + C$ và $A - B - C$.",
        solution: "$A + B + C = (2x^3 + x^3 - 3x^3) + (x^2 + x^2) + (-2x + x) + (-3 + 4) = 2x^2 - x + 1$.<br>" +
          "Vì $A - B - C = A - (B + C)$ nên tính trước $B + C = -2x^3 + x^2 - x + 4$.<br>" +
          "$A - (B + C) = 2x^3 + x^2 - 3 + 2x^3 - x^2 + x - 4 = 4x^3 + x - 7$."
      },
      {
        q: "An mua $x$ quyển vở giá $6\\,000$ đồng/quyển và $x + 2$ chiếc bút giá $4\\,000$ đồng/chiếc. Viết đa thức biểu thị tổng số tiền An phải trả. Tính số tiền khi $x = 10$.",
        solution: "Tiền vở: $6\\,000x$ (đồng). Tiền bút: $4\\,000(x + 2) = 4\\,000x + 8\\,000$ (đồng).<br>" +
          "Tổng: $T = 6\\,000x + 4\\,000x + 8\\,000 = 10\\,000x + 8\\,000$ (đồng).<br>" +
          "Khi $x = 10$: $T = 100\\,000 + 8\\,000 = 108\\,000$ (đồng)."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "mới",
            q: "Tổng của hai đa thức $2x^2 + 3x$ và $x^2 - 5x$ là",
            options: ["$3x^2 - 2x$", "$3x^2 + 8x$", "$x^2 - 2x$", "$3x^4 - 2x^2$"],
            answer: 0,
            explain: "$(2x^2 + 3x) + (x^2 - 5x) = (2x^2 + x^2) + (3x - 5x) = 3x^2 - 2x$."
          },
          {
            id: "d1q2", level: "de", source: "mới",
            q: "Kết quả của phép trừ $(4x - 1) - (x + 3)$ là",
            options: ["$3x + 2$", "$5x + 2$", "$3x - 4$", "$3x - 2$"],
            answer: 2,
            explain: "$(4x - 1) - (x + 3) = 4x - 1 - x - 3 = 3x - 4$."
          },
          {
            id: "d1q3", level: "de", source: "SGK tr.32 – Chú ý",
            q: "Với hai đa thức $A$, $B$ bất kì, đẳng thức nào sau đây luôn đúng?",
            options: ["$A - B = B - A$", "$A + B = B + A$", "$A - 0 = 0 - A$", "$A + B = A - B$"],
            answer: 1,
            explain: "Phép cộng đa thức có tính chất giao hoán: $A + B = B + A$. Phép trừ không có tính chất giao hoán."
          },
          {
            id: "d1q4", level: "de", source: "mới",
            q: "Bỏ dấu ngoặc trong biểu thức $-(-x^3 + 4x^2 - 2x + 1)$ ta được",
            options: ["$-x^3 - 4x^2 + 2x - 1$", "$x^3 + 4x^2 - 2x + 1$", "$x^3 - 4x^2 - 2x + 1$", "$x^3 - 4x^2 + 2x - 1$"],
            answer: 3,
            explain: "Dấu $-$ trước ngoặc làm đổi dấu <b>tất cả</b> các hạng tử: $x^3 - 4x^2 + 2x - 1$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK Bài 26 – BT 7.12",
            q: "Tổng của hai đa thức $x^2 - 4x + 3$ và $2x^3 - x^2 + 3x - 5$ là",
            options: ["$2x^3 + 2x^2 - x - 2$", "$2x^3 - x - 2$", "$2x^3 - 7x - 2$", "$2x^3 - x + 8$"],
            answer: 1,
            explain: "$= 2x^3 + (x^2 - x^2) + (-4x + 3x) + (3 - 5) = 2x^3 - x - 2$."
          },
          {
            id: "d1q6", level: "vua", source: "SGK Bài 26 – BT 7.13",
            q: "Kết quả của phép trừ $(-x^3 - 4x + 6) - (2x + 9)$ là",
            options: ["$-x^3 - 6x - 3$", "$-x^3 - 2x - 3$", "$-x^3 - 6x + 15$", "$-x^3 - 2x + 15$"],
            answer: 0,
            explain: "$= -x^3 - 4x + 6 - 2x - 9 = -x^3 + (-4x - 2x) + (6 - 9) = -x^3 - 6x - 3$."
          },
          {
            id: "d1q7", level: "vua", source: "SGK tr.32 – Cách 2",
            q: "Cho $P = x^4 - 2x^2 + 5$ và $Q = 3x^3 + 2x^2 - x$. Sau khi thu gọn, đa thức $P + Q$ có bao nhiêu hạng tử?",
            options: ["$5$", "$6$", "$3$", "$4$"],
            answer: 3,
            explain: "$P + Q = x^4 + 3x^3 + (-2x^2 + 2x^2) - x + 5 = x^4 + 3x^3 - x + 5$: có $4$ hạng tử (hạng tử bậc hai triệt tiêu)."
          },
          {
            id: "d1q8", level: "vua", source: "SGK tr.33 – Chú ý",
            q: "Tìm đa thức $R$ biết $R + (x^2 - 3x + 1) = 2x^2 + x - 4$.",
            options: ["$3x^2 - 2x - 3$", "$x^2 - 2x - 3$", "$x^2 + 4x - 5$", "$-x^2 - 4x + 5$"],
            answer: 2,
            explain: "$R = (2x^2 + x - 4) - (x^2 - 3x + 1) = 2x^2 + x - 4 - x^2 + 3x - 1 = x^2 + 4x - 5$."
          },
          {
            id: "d1q9", level: "kho", source: "SGK Bài 26 – BT 7.15",
            q: "Cho $A = 2x^3 - x + 4$, $B = -x^3 + 3x^2 - 2$, $C = x^2 + x - 1$. Đa thức $A + B - C$ là",
            options: ["$x^3 + 4x^2 + 1$", "$x^3 + 2x^2 - 2x + 3$", "$x^3 + 2x^2 - 2x + 1$", "$3x^3 + 2x^2 - 2x + 3$"],
            answer: 1,
            explain: "$A + B = x^3 + 3x^2 - x + 2$. Suy ra $A + B - C = x^3 + 3x^2 - x + 2 - x^2 - x + 1 = x^3 + 2x^2 - 2x + 3$. (Đáp án $x^3 + 4x^2 + 1$ là $A + B + C$.)"
          },
          {
            id: "d1q10", level: "kho", source: "SGK Bài 26 – BT 7.16",
            q: "Lan mua $x$ quyển vở giá $8\\,000$ đồng/quyển và $x + 3$ chiếc bút giá $5\\,000$ đồng/chiếc. Đa thức biểu thị tổng số tiền Lan phải trả (đồng) là",
            options: ["$13\\,000x + 3\\,000$", "$13\\,000x + 24\\,000$", "$13\\,000x + 8\\,000$", "$13\\,000x + 15\\,000$"],
            answer: 3,
            explain: "Tiền vở $8\\,000x$; tiền bút $5\\,000(x + 3) = 5\\,000x + 15\\,000$. Tổng: $13\\,000x + 15\\,000$ (đồng)."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK tr.32 – Luyện tập 1, 2", maxPoints: 1.5,
            q: "Cho hai đa thức $M = 2x^4 - 3x^3 + x - 4$ và $N = -x^4 + 3x^3 + 2x^2 - 3x + 1$. Tính $M + N$ và $M - N$ (trình bày bằng cách đặt tính).",
            modelAnswer: "Đặt các hạng tử cùng bậc thẳng cột (để trống chỗ hạng tử bậc hai của $M$):" +
              col("+", [[2, -3, 0, 1, -4], [-1, 3, 2, -3, 1]], ["M", "N", "M + N"]) +
              col("-", [[2, -3, 0, 1, -4], [-1, 3, 2, -3, 1]], ["M", "N", "M - N"]) +
              "Vậy $M + N = x^4 + 2x^2 - 2x - 3$; $M - N = 3x^4 - 6x^3 - 2x^2 + 4x - 5$.",
            rubric: [
              { pts: 0.5, text: "Đặt tính đúng, các hạng tử cùng bậc thẳng cột, có để trống hạng tử khuyết." },
              { pts: 0.5, text: "Tính đúng $M + N = x^4 + 2x^2 - 2x - 3$." },
              { pts: 0.5, text: "Tính đúng $M - N = 3x^4 - 6x^3 - 2x^2 + 4x - 5$." }
            ]
          },
          {
            id: "d1e2", level: "vua", source: "SGK tr.33 – Vận dụng 2", maxPoints: 1.5,
            q: "Cho đa thức $A = x^4 - 2x^2 + 3x - 1$. Tìm các đa thức $B$ và $C$ sao cho:<br>a) $A + B = x^5 + 4x^3 - 3$;<br>b) $A - C = 2x^3$.",
            modelAnswer: "a) $B = (x^5 + 4x^3 - 3) - A = x^5 + 4x^3 - 3 - x^4 + 2x^2 - 3x + 1$<br>" +
              "$= x^5 - x^4 + 4x^3 + 2x^2 - 3x - 2$.<br>" +
              "b) $A - C = 2x^3 \\Rightarrow C = A - 2x^3 = x^4 - 2x^3 - 2x^2 + 3x - 1$.",
            rubric: [
              { pts: 0.25, text: "Lập được $B = (x^5 + 4x^3 - 3) - A$." },
              { pts: 0.75, text: "Bỏ ngoặc đổi dấu đúng, thu gọn được $B = x^5 - x^4 + 4x^3 + 2x^2 - 3x - 2$." },
              { pts: 0.5, text: "Lập $C = A - 2x^3$ và tính đúng $C = x^4 - 2x^3 - 2x^2 + 3x - 1$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "mới",
            q: "Tổng $(5x^3 - 2x) + (-5x^3 + x^2)$ bằng",
            options: ["$10x^3 + x^2 - 2x$", "$x^2 + 2x$", "$x^2 - 2x$", "$-x^2 - 2x$"],
            answer: 2,
            explain: "$= (5x^3 - 5x^3) + x^2 - 2x = x^2 - 2x$."
          },
          {
            id: "d2q2", level: "de", source: "mới",
            q: "Hiệu $(3x^2 + 2x - 1) - (3x^2 - x)$ bằng",
            options: ["$3x - 1$", "$x - 1$", "$6x^2 + 3x - 1$", "$3x + 1$"],
            answer: 0,
            explain: "$= 3x^2 + 2x - 1 - 3x^2 + x = 3x - 1$."
          },
          {
            id: "d2q3", level: "de", source: "SGK tr.33 – Chú ý",
            q: "Với các đa thức $A$, $B$, $C$, nếu $A + B = C$ thì",
            options: ["$A = B - C$", "$A = C + B$", "$B = A - C$", "$A = C - B$"],
            answer: 3,
            explain: "Giống như với các số: $A + B = C \\Rightarrow A = C - B$ (và $B = C - A$)."
          },
          {
            id: "d2q4", level: "de", source: "mới",
            q: "Cho $P = x^2 - 3x + 2$. Đa thức $Q$ sao cho $P + Q = 0$ là",
            options: ["$x^2 + 3x - 2$", "$-x^2 + 3x - 2$", "$-x^2 - 3x + 2$", "$-x^2 + 3x + 2$"],
            answer: 1,
            explain: "$Q = 0 - P = -x^2 + 3x - 2$ (đổi dấu mọi hệ số của $P$)."
          },
          {
            id: "d2q5", level: "vua", source: "SGK tr.32 – Luyện tập 1",
            q: "Cho $M = 0{,}5x^3 - 2x^2 + 1{,}5$ và $N = 1{,}5x^3 + x^2 - x - 2{,}5$. Tổng $M + N$ là",
            options: ["$2x^3 - 3x^2 - x - 1$", "$2x^3 - x^2 + x - 1$", "$2x^3 - x^2 - x + 4$", "$2x^3 - x^2 - x - 1$"],
            answer: 3,
            explain: "$M + N = (0{,}5 + 1{,}5)x^3 + (-2 + 1)x^2 - x + (1{,}5 - 2{,}5) = 2x^3 - x^2 - x - 1$."
          },
          {
            id: "d2q6", level: "vua", source: "SGK tr.32 – Luyện tập 2",
            q: "Với $M$, $N$ như câu trước ($M = 0{,}5x^3 - 2x^2 + 1{,}5$; $N = 1{,}5x^3 + x^2 - x - 2{,}5$), hiệu $M - N$ là",
            options: ["$-x^3 - x^2 + x + 4$", "$-x^3 - 3x^2 - x - 1$", "$-x^3 - 3x^2 + x + 4$", "$2x^3 - 3x^2 + x + 4$"],
            answer: 2,
            explain: "$M - N = (0{,}5 - 1{,}5)x^3 + (-2 - 1)x^2 + x + (1{,}5 + 2{,}5) = -x^3 - 3x^2 + x + 4$."
          },
          {
            id: "d2q7", level: "vua", source: "mới",
            q: "Cho $P = x^4 + 2x^3 - x$ và $Q = x^4 - 3x^2 + 1$. Bậc của đa thức $P - Q$ là",
            options: ["$3$", "$4$", "$8$", "$0$"],
            answer: 0,
            explain: "$P - Q = (x^4 - x^4) + 2x^3 + 3x^2 - x - 1 = 2x^3 + 3x^2 - x - 1$, có bậc $3$ (hạng tử bậc $4$ triệt tiêu)."
          },
          {
            id: "d2q8", level: "vua", source: "SGK tr.33 – Chú ý",
            q: "Tìm đa thức $R$ biết $R - (2x^3 - x + 1) = x^2 + 3x$.",
            options: ["$-2x^3 + x^2 + 4x - 1$", "$2x^3 + x^2 + 2x + 1$", "$2x^3 + x^2 + 4x + 1$", "$2x^3 - x^2 + 2x + 1$"],
            answer: 1,
            explain: "$R = (x^2 + 3x) + (2x^3 - x + 1) = 2x^3 + x^2 + 2x + 1$."
          },
          {
            id: "d2q9", level: "kho", source: "mới",
            q: "Cho $P = x^3 - 2x + 3$ và $Q = -x^3 + x^2 + 5x$. Giá trị của đa thức $P + Q$ tại $x = -1$ là",
            options: ["$7$", "$-5$", "$1$", "$5$"],
            answer: 2,
            explain: "$P + Q = x^2 + 3x + 3$. Tại $x = -1$: $1 - 3 + 3 = 1$. (Kiểm tra: $P(-1) = 4$, $Q(-1) = -3$, tổng bằng $1$.)"
          },
          {
            id: "d2q10", level: "kho", source: "mới",
            q: "Đội I trồng được $3x^2 + 5x$ cây; đội II trồng ít hơn đội I là $x^2 - 2x + 4$ cây. Đa thức biểu thị tổng số cây cả hai đội trồng được là",
            options: ["$5x^2 + 12x - 4$", "$4x^2 + 3x + 4$", "$5x^2 + 8x + 4$", "$2x^2 + 7x - 4$"],
            answer: 0,
            explain: "Đội II: $(3x^2 + 5x) - (x^2 - 2x + 4) = 2x^2 + 7x - 4$. Cả hai đội: $(3x^2 + 5x) + (2x^2 + 7x - 4) = 5x^2 + 12x - 4$."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SGK Bài 26 – BT 7.14", maxPoints: 1.5,
            q: "Cho hai đa thức $A = 4x^4 - 3x^3 + 2x - \\frac{1}{4}$ và $B = -2x^4 + x^3 - 3x^2 + 2x + \\frac{3}{4}$. Tính $A + B$ và $A - B$.",
            modelAnswer: "$A + B = (4x^4 - 2x^4) + (-3x^3 + x^3) - 3x^2 + (2x + 2x) + \\left(-\\frac{1}{4} + \\frac{3}{4}\\right)$<br>" +
              "$= 2x^4 - 2x^3 - 3x^2 + 4x + \\frac{1}{2}$.<br>" +
              "$A - B = 4x^4 - 3x^3 + 2x - \\frac{1}{4} + 2x^4 - x^3 + 3x^2 - 2x - \\frac{3}{4}$<br>" +
              "$= (4x^4 + 2x^4) + (-3x^3 - x^3) + 3x^2 + (2x - 2x) + \\left(-\\frac{1}{4} - \\frac{3}{4}\\right) = 6x^4 - 4x^3 + 3x^2 - 1$.",
            rubric: [
              { pts: 0.75, text: "Tính đúng $A + B = 2x^4 - 2x^3 - 3x^2 + 4x + \\frac{1}{2}$ (nhóm đúng hạng tử cùng bậc)." },
              { pts: 0.25, text: "Bỏ ngoặc trong $A - B$, đổi dấu đúng mọi hạng tử của $B$." },
              { pts: 0.5, text: "Thu gọn đúng $A - B = 6x^4 - 4x^3 + 3x^2 - 1$." }
            ]
          },
          {
            id: "d2e2", level: "vua", source: "SGK Bài 26 – BT 7.16", maxPoints: 1.5,
            q: "Minh mua $x$ quyển sách khoa học giá $25\\,000$ đồng/quyển, $x + 4$ quyển sách tham khảo giá $18\\,000$ đồng/quyển và $x + 6$ quyển truyện tranh giá $14\\,000$ đồng/quyển.<br>a) Viết các đa thức biểu thị số tiền Minh trả cho từng loại sách.<br>b) Tìm đa thức biểu thị tổng số tiền và tính tổng số tiền khi $x = 5$.",
            modelAnswer: "a) Sách khoa học: $25\\,000x$ (đồng).<br>Sách tham khảo: $18\\,000(x + 4) = 18\\,000x + 72\\,000$ (đồng).<br>Truyện tranh: $14\\,000(x + 6) = 14\\,000x + 84\\,000$ (đồng).<br>" +
              "b) Tổng: $T = 25\\,000x + (18\\,000x + 72\\,000) + (14\\,000x + 84\\,000) = 57\\,000x + 156\\,000$ (đồng).<br>" +
              "Khi $x = 5$: $T = 285\\,000 + 156\\,000 = 441\\,000$ (đồng).",
            rubric: [
              { pts: 0.5, text: "Viết đúng ba đa thức số tiền cho từng loại sách." },
              { pts: 0.5, text: "Cộng đúng được $T = 57\\,000x + 156\\,000$." },
              { pts: 0.5, text: "Tính đúng $441\\,000$ đồng khi $x = 5$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "mới",
            q: "Tổng $(x^3 + 2x) + (x^3 - 2x + 1)$ bằng",
            options: ["$2x^3 + 4x + 1$", "$2x^3 + 1$", "$x^6 + 1$", "$2x^3 - 1$"],
            answer: 1,
            explain: "$= (x^3 + x^3) + (2x - 2x) + 1 = 2x^3 + 1$. Chú ý $x^3 + x^3 = 2x^3$, không phải $x^6$."
          },
          {
            id: "d3q2", level: "de", source: "mới",
            q: "Hiệu $(6x^2 - x + 2) - (2x^2 + 3)$ bằng",
            options: ["$4x^2 - x + 5$", "$8x^2 - x + 5$", "$4x^2 + x - 1$", "$4x^2 - x - 1$"],
            answer: 3,
            explain: "$= 6x^2 - x + 2 - 2x^2 - 3 = 4x^2 - x - 1$."
          },
          {
            id: "d3q3", level: "de", source: "SBT Bài 26 – BT 7.17",
            q: "Với hai đa thức $A$, $B$ bất kì, hai đa thức $A - B$ và $B - A$",
            options: ["là hai đa thức đối nhau", "luôn bằng nhau", "có tổng bằng $2A$", "có hiệu bằng $0$"],
            answer: 0,
            explain: "$(A - B) + (B - A) = 0$ nên $A - B$ và $B - A$ là hai đa thức đối nhau: hệ số của các hạng tử cùng bậc là hai số đối nhau."
          },
          {
            id: "d3q4", level: "de", source: "SGK tr.32 – Cách 2",
            q: "Khi đặt tính cộng hai đa thức $x^4 - 3x + 1$ (viết ở trên) và $2x^3 + x^2 - 5$ (viết ở dưới), ở dòng của đa thức thứ nhất ta cần",
            options: ["để trống cột $x^4$ của đa thức thứ nhất", "để trống cột $x^3$ và cột $x^2$ của đa thức thứ nhất", "viết hai đa thức sát nhau từ trái sang phải, không cần để trống", "để trống cột hệ số tự do của đa thức thứ hai"],
            answer: 1,
            explain: "Đa thức thứ nhất khuyết hạng tử bậc $3$ và bậc $2$ nên phải để trống hai cột đó để các hạng tử cùng bậc thẳng cột."
          },
          {
            id: "d3q5", level: "vua", source: "SGK tr.32 – Vận dụng 1",
            q: "Cho $A = x^3 - 4x^2 + 2x - 3$, $B = 2x^2 - x + 5$, $C = -x^3 + x^2 - 1$. Tổng $A + B + C$ là",
            options: ["$2x^3 - x^2 + x + 1$", "$-x^2 + x + 9$", "$-x^2 + x + 1$", "$-x^2 + 3x + 1$"],
            answer: 2,
            explain: "$x^3$: $1 - 1 = 0$; $x^2$: $-4 + 2 + 1 = -1$; $x$: $2 - 1 = 1$; hệ số tự do: $-3 + 5 - 1 = 1$. Vậy $A + B + C = -x^2 + x + 1$."
          },
          {
            id: "d3q6", level: "vua", source: "mới",
            q: "Kết quả của phép trừ $(2x^4 - x^2 + 3) - (x^4 + 2x^3 - x^2 - 1)$ là",
            options: ["$x^4 + 2x^3 + 4$", "$x^4 - 2x^3 - 2x^2 + 4$", "$x^4 - 2x^3 + 2$", "$x^4 - 2x^3 + 4$"],
            answer: 3,
            explain: "$= 2x^4 - x^2 + 3 - x^4 - 2x^3 + x^2 + 1 = x^4 - 2x^3 + 4$."
          },
          {
            id: "d3q7", level: "vua", source: "SBT tr.27 – Ví dụ 2",
            q: "Cho $P = -3x^4 + x^3 - 2$ và $Q = 3x^4 - 5x^2 + x + 7$. Bậc và hệ số cao nhất của $P + Q$ là",
            options: ["bậc $4$, hệ số cao nhất $0$", "bậc $3$, hệ số cao nhất $1$", "bậc $4$, hệ số cao nhất $6$", "bậc $3$, hệ số cao nhất $5$"],
            answer: 1,
            explain: "$P + Q = (-3x^4 + 3x^4) + x^3 - 5x^2 + x + 5 = x^3 - 5x^2 + x + 5$: bậc $3$, hệ số cao nhất $1$."
          },
          {
            id: "d3q8", level: "vua", source: "SGK tr.33 – Chú ý",
            q: "Tìm đa thức $Q$ biết $(x^2 - 2x + 5) - Q = 3x^2 + x - 1$.",
            options: ["$2x^2 + 3x - 6$", "$4x^2 - x + 4$", "$-2x^2 - 3x + 6$", "$-2x^2 - x + 4$"],
            answer: 2,
            explain: "$Q = (x^2 - 2x + 5) - (3x^2 + x - 1) = x^2 - 2x + 5 - 3x^2 - x + 1 = -2x^2 - 3x + 6$."
          },
          {
            id: "d3q9", level: "kho", source: "SBT Bài 26 – BT 7.18",
            q: "Cho $A = 4x^3 - x^2 + 2$, $B = x^3 + 2x - 1$, $C = -2x^3 + x^2 + 3x$. Đa thức $A - B - C$ là",
            options: ["$x^3 + x + 3$", "$5x^3 - 2x^2 - 5x + 3$", "$3x^3 - 2x^2 - 5x + 3$", "$5x^3 - 2x^2 - 5x + 1$"],
            answer: 1,
            explain: "$B + C = -x^3 + x^2 + 5x - 1$. Suy ra $A - B - C = A - (B + C) = 4x^3 - x^2 + 2 + x^3 - x^2 - 5x + 1 = 5x^3 - 2x^2 - 5x + 3$."
          },
          {
            id: "d3q10", level: "kho", source: "mới",
            q: "Một tam giác có chu vi là $5x^2 + 3x + 12$ (cm), hai cạnh có độ dài $x^2 + 2x + 3$ (cm) và $2x^2 - x + 4$ (cm). Đa thức biểu thị độ dài cạnh thứ ba là",
            options: ["$8x^2 + 4x + 19$", "$2x^2 + 4x + 5$", "$2x^2 + 2x - 5$", "$2x^2 + 2x + 5$"],
            answer: 3,
            explain: "Tổng hai cạnh đã biết: $3x^2 + x + 7$. Cạnh thứ ba: $(5x^2 + 3x + 12) - (3x^2 + x + 7) = 2x^2 + 2x + 5$ (cm)."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK Bài 26 – BT 7.15", maxPoints: 1.5,
            q: "Cho các đa thức $A = 2x^4 - x^3 + 3x - 2$; $B = -x^3 + 3x^2 - 4x$ và $C = -2x^4 + x^2 + 6$. Tính $A + B + C$ và $A - B + C$.",
            modelAnswer: "Đặt tính cộng ba đa thức:" +
              col("+", [[2, -1, 0, 3, -2], [0, -1, 3, -4, 0], [-2, 0, 1, 0, 6]], ["A", "B", "C", "A + B + C"]) +
              "Vậy $A + B + C = -2x^3 + 4x^2 - x + 4$.<br>" +
              "$A - B + C = 2x^4 - x^3 + 3x - 2 + x^3 - 3x^2 + 4x - 2x^4 + x^2 + 6$<br>" +
              "$= (2x^4 - 2x^4) + (-x^3 + x^3) + (-3x^2 + x^2) + (3x + 4x) + (-2 + 6) = -2x^2 + 7x + 4$.",
            rubric: [
              { pts: 0.75, text: "Tính đúng $A + B + C = -2x^3 + 4x^2 - x + 4$." },
              { pts: 0.25, text: "Bỏ ngoặc đúng, đổi dấu các hạng tử của $B$." },
              { pts: 0.5, text: "Thu gọn đúng $A - B + C = -2x^2 + 7x + 4$." }
            ]
          },
          {
            id: "d3e2", level: "kho", source: "SGK Bài 26 – BT 7.17", maxPoints: 1.5,
            q: "Trên một mảnh đất hình chữ nhật có chiều dài $60$ m, người ta làm một bể bơi hình chữ nhật có chiều rộng $x$ (m), chiều dài gấp đôi chiều rộng. Chiều rộng của mảnh đất gồm chiều rộng bể bơi cộng thêm $3$ m ở phía trên và $6$ m ở phía dưới. Tìm đa thức (biến $x$) biểu thị:<br>a) Diện tích bể bơi.<br>b) Diện tích mảnh đất.<br>c) Diện tích phần đất xung quanh bể bơi.",
            modelAnswer: "a) Bể bơi có chiều dài $2x$ (m), chiều rộng $x$ (m) nên diện tích là $2x \\cdot x = 2x^2$ (m²).<br>" +
              "b) Chiều rộng mảnh đất: $3 + x + 6 = x + 9$ (m). Diện tích mảnh đất: $60(x + 9) = 60x + 540$ (m²).<br>" +
              "c) Diện tích phần đất xung quanh bể: $(60x + 540) - 2x^2 = -2x^2 + 60x + 540$ (m²).",
            rubric: [
              { pts: 0.5, text: "Diện tích bể bơi $2x^2$." },
              { pts: 0.5, text: "Chiều rộng mảnh đất $x + 9$, diện tích $60x + 540$." },
              { pts: 0.5, text: "Phần đất xung quanh $-2x^2 + 60x + 540$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "SBT Bài 26 – BT 7.15",
            q: "Cho $A = x^4 - 3x^3 + 2x^2 + 4x - \\frac{1}{2}$ và $B = x^4 - x^3 + 2x^2 - 4x - \\frac{1}{2}$. Hiệu $A - B$ là",
            options: ["$-2x^3 + 8x - 1$", "$2x^4 - 4x^3 + 4x^2 - 1$", "$-4x^3 + 8x$", "$-2x^3 + 8x$"],
            answer: 3,
            explain: "$A - B = (x^4 - x^4) + (-3x^3 + x^3) + (2x^2 - 2x^2) + (4x + 4x) + \\left(-\\frac{1}{2} + \\frac{1}{2}\\right) = -2x^3 + 8x$. ($2x^4 - 4x^3 + 4x^2 - 1$ là $A + B$.)"
          },
          {
            id: "d4q2", level: "vua", source: "SBT Bài 26 – BT 7.16a",
            q: "Cho $H = x^4 - 2x^3 + x - 3$. Đa thức $P$ thỏa mãn $H + P = x^5 - 3x^2 + 1$ là",
            options: ["$x^5 + x^4 - 2x^3 - 3x^2 + x - 2$", "$x^5 - x^4 + 2x^3 - 3x^2 - x + 4$", "$x^5 - x^4 + 2x^3 - 3x^2 + x + 4$", "$x^5 - x^4 - 2x^3 - 3x^2 - x + 4$"],
            answer: 1,
            explain: "$P = (x^5 - 3x^2 + 1) - H = x^5 - 3x^2 + 1 - x^4 + 2x^3 - x + 3 = x^5 - x^4 + 2x^3 - 3x^2 - x + 4$."
          },
          {
            id: "d4q3", level: "vua", source: "SBT Bài 26 – BT 7.16b",
            q: "Với $H = x^4 - 2x^3 + x - 3$, đa thức $Q$ thỏa mãn $H - Q = -3x^3$ là",
            options: ["$x^4 + x^3 + x - 3$", "$x^4 - 5x^3 + x - 3$", "$-x^4 - x^3 - x + 3$", "$x^4 + 3x^3 + x - 3$"],
            answer: 0,
            explain: "$H - Q = -3x^3 \\Rightarrow Q = H + 3x^3 = x^4 + (-2x^3 + 3x^3) + x - 3 = x^4 + x^3 + x - 3$."
          },
          {
            id: "d4q4", level: "kho", source: "SBT Bài 26 – BT 7.17",
            q: "Cho hai đa thức bất kì $A$, $B$ và đặt $C = A - B$, $C' = B - A$. Khẳng định nào sau đây đúng?",
            options: ["$C$ và $C'$ có bậc khác nhau", "$C = C'$", "$C + C' = 0$; hệ số của các hạng tử cùng bậc trong $C$ và $C'$ là hai số đối nhau", "Hệ số tự do của $C$ và $C'$ luôn bằng nhau"],
            answer: 2,
            explain: "$C' = B - A = -(A - B) = -C$ nên $C + C' = 0$: mỗi hệ số của $C'$ là số đối của hệ số cùng bậc trong $C$; vì vậy $C$, $C'$ có cùng bậc."
          },
          {
            id: "d4q5", level: "kho", source: "SBT Bài 26 – BT 7.18a",
            q: "Cho $A = 3x^3 - x^2 + 2x - 5$, $B = 2x^3 - 4x + 1$, $C = -x^3 + 2$. Tổng $A + B + C$ là",
            options: ["$6x^3 - x^2 - 2x - 6$", "$4x^3 - x^2 + 6x - 2$", "$4x^3 - x^2 - 2x - 2$", "$4x^3 + x^2 - 2x - 2$"],
            answer: 2,
            explain: "$x^3$: $3 + 2 - 1 = 4$; $x^2$: $-1$; $x$: $2 - 4 = -2$; hệ số tự do: $-5 + 1 + 2 = -2$. Vậy $A + B + C = 4x^3 - x^2 - 2x - 2$."
          },
          {
            id: "d4q6", level: "kho", source: "SBT Bài 26 – BT 7.18b",
            q: "Với $A = 3x^3 - x^2 + 2x - 5$, $B = 2x^3 - 4x + 1$, $C = -x^3 + 2$, đa thức $A - B - C$ là",
            options: ["$-x^2 + 6x - 4$", "$2x^3 - x^2 - 2x - 8$", "$4x^3 - x^2 + 6x - 8$", "$2x^3 - x^2 + 6x - 8$"],
            answer: 3,
            explain: "$B + C = x^3 - 4x + 3$. Do đó $A - B - C = A - (B + C) = 3x^3 - x^2 + 2x - 5 - x^3 + 4x - 3 = 2x^3 - x^2 + 6x - 8$."
          },
          {
            id: "d4q7", level: "kho", source: "SBT Bài 26 – BT 7.19",
            q: "Cho $S = A + B$, trong đó $x = 2$ là một nghiệm của đa thức $A$ và $B(2) = 5$. Giá trị $S(2)$ bằng",
            options: ["$0$", "$5$", "$-5$", "$7$"],
            answer: 1,
            explain: "$x = 2$ là nghiệm của $A$ nên $A(2) = 0$. Do đó $S(2) = A(2) + B(2) = 0 + 5 = 5$; nói riêng $2$ không là nghiệm của $S$."
          },
          {
            id: "d4q8", level: "kho", source: "mới",
            q: "Tìm $a$, $b$ biết $(ax^2 + 3x - 1) + (2x^2 + bx + 4) = 5x^2 - x + 3$.",
            options: ["$a = 3;\\ b = -4$", "$a = 3;\\ b = -2$", "$a = 7;\\ b = -4$", "$a = -3;\\ b = 4$"],
            answer: 0,
            explain: "Vế trái $= (a + 2)x^2 + (3 + b)x + 3$. So sánh hệ số cùng bậc: $a + 2 = 5 \\Rightarrow a = 3$; $3 + b = -1 \\Rightarrow b = -4$."
          },
          {
            id: "d4q9", level: "kho", source: "mới",
            q: "Tìm đa thức $M$ biết $M - (3x^2 - x + 2) = (x^3 + 2x) - (x^2 - 5)$.",
            options: ["$x^3 - 4x^2 + 3x + 3$", "$x^3 + 2x^2 + 3x + 7$", "$x^3 + 2x^2 + x - 3$", "$x^3 + 2x^2 + x + 7$"],
            answer: 3,
            explain: "Vế phải $= x^3 - x^2 + 2x + 5$. Suy ra $M = (x^3 - x^2 + 2x + 5) + (3x^2 - x + 2) = x^3 + 2x^2 + x + 7$."
          },
          {
            id: "d4q10", level: "kho", source: "SBT Bài 26 – BT 7.19",
            q: "Cho $P = x^3 - 2x^2 + 3x - 1$ và $Q = -x^3 + 3x^2 - 6x + 3$. Số nào sau đây là một nghiệm của đa thức $P + Q$?",
            options: ["$-1$", "$2$", "$3$", "$-2$"],
            answer: 1,
            explain: "$P + Q = x^2 - 3x + 2$. Tại $x = 2$: $4 - 6 + 2 = 0$ nên $2$ là nghiệm. Tại $-1$; $3$; $-2$ giá trị lần lượt là $6$; $2$; $12$, khác $0$."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 26 – BT 7.16", maxPoints: 1.5,
            q: "Cho đa thức $H(x) = x^4 + 2x^3 - 3x + 1$. Tìm các đa thức $P(x)$ và $Q(x)$ sao cho<br>a) $H(x) + P(x) = x^5 - x^2 + 4$;<br>b) $H(x) - Q(x) = 4x^3 - x$.",
            modelAnswer: "a) $P(x) = (x^5 - x^2 + 4) - H(x) = x^5 - x^2 + 4 - x^4 - 2x^3 + 3x - 1$<br>" +
              "$= x^5 - x^4 - 2x^3 - x^2 + 3x + 3$.<br>" +
              "b) $Q(x) = H(x) - (4x^3 - x) = x^4 + 2x^3 - 3x + 1 - 4x^3 + x = x^4 - 2x^3 - 2x + 1$.",
            rubric: [
              { pts: 0.25, text: "Lập được $P(x) = (x^5 - x^2 + 4) - H(x)$." },
              { pts: 0.5, text: "Tính đúng $P(x) = x^5 - x^4 - 2x^3 - x^2 + 3x + 3$." },
              { pts: 0.25, text: "Lập được $Q(x) = H(x) - (4x^3 - x)$." },
              { pts: 0.5, text: "Tính đúng $Q(x) = x^4 - 2x^3 - 2x + 1$." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 26 – BT 7.19", maxPoints: 1.5,
            q: "Gọi $S(x)$ là tổng của hai đa thức $A(x)$ và $B(x)$. Biết $x = a$ là một nghiệm của $A(x)$. Chứng minh rằng:<br>a) Nếu $a$ là nghiệm của $B(x)$ thì $a$ cũng là nghiệm của $S(x)$.<br>b) Nếu $a$ không là nghiệm của $B(x)$ thì $a$ cũng không là nghiệm của $S(x)$.",
            modelAnswer: "Vì $S(x) = A(x) + B(x)$ nên với mọi số $a$: $S(a) = A(a) + B(a)$. Do $a$ là nghiệm của $A(x)$ nên $A(a) = 0$, suy ra $S(a) = B(a)$.<br>" +
              "a) Nếu $a$ là nghiệm của $B(x)$ thì $B(a) = 0$, do đó $S(a) = 0$, tức $a$ là nghiệm của $S(x)$.<br>" +
              "b) Nếu $a$ không là nghiệm của $B(x)$ thì $B(a) \\ne 0$, do đó $S(a) = B(a) \\ne 0$, tức $a$ không là nghiệm của $S(x)$.",
            rubric: [
              { pts: 0.5, text: "Nêu được $S(a) = A(a) + B(a)$ và $A(a) = 0$ nên $S(a) = B(a)$." },
              { pts: 0.5, text: "Chứng minh đúng câu a." },
              { pts: 0.5, text: "Chứng minh đúng câu b." }
            ]
          }
        ]
      }
    ]
  });
})();
