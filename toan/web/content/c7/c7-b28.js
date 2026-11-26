(function () {
  // Đơn thức c·x^p dạng KaTeX (không có $). first = hạng tử đầu dòng (không ghi dấu +).
  function term(c, p, first) {
    var a = Math.abs(c);
    var coef = (a === 1 && p > 0) ? "" : String(a);
    var v = p === 0 ? "" : (p === 1 ? "x" : "x^" + p);
    var sign = first ? (c < 0 ? "-" : "") : (c < 0 ? "- " : "+ ");
    return sign + coef + v;
  }
  // Đa thức từ mảng hệ số (bậc cao → thấp)
  function poly(arr) {
    var n = arr.length - 1, s = "", first = true;
    for (var i = 0; i <= n; i++) if (arr[i] !== 0) { s += (first ? "" : " ") + term(arr[i], n - i, first); first = false; }
    return first ? "0" : s;
  }
  // Bảng đặt tính chia A : B (mảng hệ số nguyên, bậc cao → thấp; hệ số 0 = hạng tử khuyết, để trống)
  function chia(A, B) {
    var n = A.length - 1, m = B.length - 1, r = A.slice(), q = [], rows = [], i, j;
    function row(arr) {
      var cells = [], first = true, any = false;
      for (var k = 0; k <= n; k++) {
        if (arr[k] !== 0) { cells.push("$" + term(arr[k], n - k, first) + "$"); first = false; any = true; }
        else cells.push("");
      }
      if (!any) cells[n] = "$0$";
      return cells;
    }
    rows.push({ cells: row(r), sign: "", under: -1 });
    for (i = 0; i <= n - m; i++) {
      var c = r[i] / B[0];
      if (c !== Math.round(c)) throw new Error("chia: hệ số thương không nguyên");
      q.push(c);
      if (c === 0) continue;
      var sub = [];
      for (j = 0; j <= n; j++) sub.push(0);
      for (j = 0; j <= m; j++) { sub[i + j] = c * B[j]; r[i + j] -= c * B[j]; }
      rows.push({ cells: row(sub), sign: "$-$", under: i });
      rows.push({ cells: row(r), sign: "", under: -1 });
    }
    var td = "padding:1px 4px;white-space:nowrap;text-align:right";
    var s = '<div style="overflow-x:auto"><table style="border-collapse:collapse;margin:6px 0">';
    rows.forEach(function (rw, ri) {
      s += "<tr><td style=\"" + td + "\">" + rw.sign + "</td>";
      rw.cells.forEach(function (cl, ci) {
        s += "<td style=\"" + td + (rw.under >= 0 && ci >= rw.under ? ";border-bottom:1px solid currentColor" : "") + "\">" + cl + "</td>";
      });
      var right = "padding:1px 10px;white-space:nowrap;text-align:left;border-left:1px solid currentColor";
      if (ri === 0) s += "<td style=\"" + right + ";border-bottom:1px solid currentColor\">$" + poly(B) + "$</td>";
      else if (ri === 1) s += "<td style=\"" + right + "\">$" + poly(q) + "$</td>";
      else s += "<td style=\"" + right + "\"></td>";
      s += "</tr>";
    });
    return s + "</table></div>";
  }

  registerLesson({
    id: "c7-b28",
    chapter: 7,
    kind: "lesson",
    title: "Bài 28. Phép chia đa thức một biến",
    sgkPages: [39, 43],
    sbtPages: [31, 34],
    objectives: [
      "Chia đơn thức cho đơn thức, chia đa thức cho đơn thức",
      "Chia đa thức cho đa thức bằng cách đặt tính chia",
      "Nhận biết phép chia hết, phép chia có dư; tìm thương $Q$, dư $R$ và viết $A = B \\cdot Q + R$",
      "Tìm tham số để một đa thức chia hết cho đa thức khác"
    ],

    theory: [
      {
        heading: "1. Phép chia hết. Chia đơn thức cho đơn thức",
        html: "Cho hai đa thức $A$ và $B$ ($B \\ne 0$, tức $B$ không phải đa thức không). Nếu có đa thức $Q$ sao cho $A = B \\cdot Q$ thì ta có <b>phép chia hết</b> $A : B = Q$ (hay $\\frac{A}{B} = Q$). Ta gọi $A$ là <b>đa thức bị chia</b>, $B$ là <b>đa thức chia</b>, $Q$ là <b>thương</b>, và nói $A$ chia hết cho $B$." +
          "<br><b>Quy tắc chia đơn thức:</b> với $b \\ne 0$, $m, n \\in \\mathbb{N}$ và $m \\ge n$:" +
          "$$ax^m : bx^n = \\frac{a}{b}x^{m-n}$$ (quy ước $x^0 = 1$)." +
          "<ul><li>Chia hệ số cho hệ số, chia lũy thừa của $x$ cho lũy thừa của $x$ (trừ số mũ), rồi nhân hai kết quả.</li>" +
          "<li>Ví dụ: $15x^6 : (-3x^2) = -5x^4$; $\\ 4x^3 : 4x^3 = 1$; $\\ 2x^5 : 5x^2 = \\frac{2}{5}x^3$.</li>" +
          "<li>Nếu số mũ của đơn thức bị chia <b>nhỏ hơn</b> số mũ của đơn thức chia thì không có phép chia hết (ví dụ $2x^2$ không chia hết cho $x^3$).</li></ul>"
      },
      {
        heading: "2. Chia đa thức cho đơn thức",
        html: "Chia <b>từng hạng tử</b> của đa thức cho đơn thức rồi cộng các kết quả, không cần đặt tính. Ví dụ:" +
          "$$(8x^4 - 6x^3 + 2x^2) : 2x^2 = 4x^2 - 3x + 1.$$" +
          "Đa thức chia hết cho $bx^n$ khi <b>mọi</b> hạng tử của nó đều có bậc lớn hơn hoặc bằng $n$."
      },
      {
        heading: "3. Chia đa thức cho đa thức bằng cách đặt tính",
        html: "<ul><li><b>Chuẩn bị:</b> thu gọn, sắp xếp hai đa thức theo lũy thừa giảm dần của biến; hạng tử nào bị khuyết thì để trống một chỗ.</li>" +
          "<li><b>Bước 1:</b> chia hạng tử bậc cao nhất của đa thức bị chia cho hạng tử bậc cao nhất của đa thức chia, được hạng tử đầu tiên của thương.</li>" +
          "<li><b>Bước 2:</b> nhân hạng tử vừa tìm với đa thức chia rồi lấy đa thức bị chia trừ đi tích đó, được <b>dư thứ nhất</b>.</li>" +
          "<li><b>Bước 3:</b> lặp lại với dư thứ nhất (chia hạng tử bậc cao nhất của dư cho hạng tử bậc cao nhất của đa thức chia, nhân, trừ…).</li>" +
          "<li>Dừng khi dư bằng $0$ (phép chia hết) hoặc dư có bậc nhỏ hơn bậc của đa thức chia (phép chia có dư).</li></ul>" +
          "Ví dụ: chia $6x^3 - 7x^2 - x + 2$ cho $2x + 1$:" + chia([6, -7, -1, 2], [2, 1]) +
          "Dư cuối cùng bằng $0$, nên $(6x^3 - 7x^2 - x + 2) : (2x + 1) = 3x^2 - 5x + 2$."
      },
      {
        heading: "4. Phép chia có dư",
        html: "Khi chia đa thức $A$ cho đa thức $B$ được thương $Q$ và dư $R$ thì:" +
          "<ul><li>$R = 0$ (chia hết) hoặc $R$ có <b>bậc nhỏ hơn bậc của $B$</b>.</li>" +
          "<li>Luôn có đẳng thức $$A = B \\cdot Q + R.$$</li></ul>" +
          "Ví dụ: chia $3x^2 - 2x + 4$ cho $x - 1$:" + chia([3, -2, 4], [1, -1]) +
          "Thương $3x + 1$, dư $5$ (bậc $0$, nhỏ hơn bậc $1$ của $x - 1$). Ta viết $3x^2 - 2x + 4 = (x - 1)(3x + 1) + 5$."
      }
    ],

    skills: [
      "<b>Trước khi đặt tính:</b> sắp xếp theo lũy thừa giảm dần và để trống chỗ cho hạng tử khuyết (hoặc viết $0x^k$), ví dụ $x^4 - 3x^2 + 5$ nên coi là $x^4 + 0x^3 - 3x^2 + 0x + 5$.",
      "<b>Mỗi bước chỉ nhìn hạng tử bậc cao nhất:</b> của dư hiện tại chia cho hạng tử bậc cao nhất của đa thức chia. Khi trừ, đổi dấu <b>tất cả</b> các hạng tử của tích — đây là chỗ hay sai nhất.",
      "<b>Biết khi nào dừng:</b> chia cho đa thức bậc $1$ thì dư là một số; chia cho đa thức bậc $2$ thì dư có dạng $ax + b$. Bậc của thương $=$ bậc của $A$ $-$ bậc của $B$.",
      "<b>Kiểm tra kết quả:</b> tính $B \\cdot Q + R$, phải bằng đúng $A$.",
      "<b>Nhìn nhanh ra dư:</b> nếu viết được $A = B \\cdot M + N$ với $N$ có bậc nhỏ hơn bậc của $B$ thì $M$ là thương, $N$ là dư. Ví dụ $x^3 - 3x^2 + x - 1 = x(x^2 - 3x) + (x - 1)$ nên dư khi chia cho $x^2 - 3x$ là $x - 1$.",
      "<b>Tìm tham số để chia hết:</b> đặt tính chia bình thường (giữ nguyên chữ $a$, $m$…), được dư chứa tham số; cho dư bằng $0$ (mọi hệ số của dư bằng $0$). Mẹo kiểm tra: dư khi chia $A(x)$ cho $x - c$ bằng $A(c)$ (thay $x = c$ vào $A = (x - c)Q + r$).",
      "<b>Bài toán chia hết với số nguyên $n$:</b> chia đa thức được $f(n) = g(n) \\cdot Q(n) + r$ ($r$ là số) thì $f(n)$ chia hết cho $g(n)$ khi $g(n)$ là ước của $r$; tìm $n$ rồi thử lại."
    ],

    examples: [
      {
        q: "Tính: a) $-21x^5 : 7x^2$; $\\quad$ b) $(8x^4 - 12x^3 + 2x^2) : (-4x^2)$.",
        solution: "a) $-21x^5 : 7x^2 = (-21 : 7)x^{5-2} = -3x^3$.<br>" +
          "b) Chia từng hạng tử: $8x^4 : (-4x^2) = -2x^2$; $\\ -12x^3 : (-4x^2) = 3x$; $\\ 2x^2 : (-4x^2) = -\\frac{1}{2}$.<br>" +
          "Vậy $(8x^4 - 12x^3 + 2x^2) : (-4x^2) = -2x^2 + 3x - \\frac{1}{2}$."
      },
      {
        q: "Đặt tính và thực hiện phép chia $(2x^3 + x^2 - 13x + 6) : (x - 2)$.",
        solution: chia([2, 1, -13, 6], [1, -2]) +
          "Dư bằng $0$ nên đây là phép chia hết, thương là $2x^2 + 5x - 3$.<br>" +
          "Kiểm tra: $(x - 2)(2x^2 + 5x - 3) = 2x^3 + 5x^2 - 3x - 4x^2 - 10x + 6 = 2x^3 + x^2 - 13x + 6$. ✓"
      },
      {
        q: "Tìm thương $Q$ và dư $R$ khi chia $A = x^4 - 3x^2 + 2x + 5$ cho $B = x^2 + x - 1$, rồi viết $A = B \\cdot Q + R$.",
        solution: "Đa thức $A$ khuyết hạng tử bậc $3$ nên để trống chỗ đó:" + chia([1, 0, -3, 2, 5], [1, 1, -1]) +
          "Dư $2x + 4$ có bậc $1$, nhỏ hơn bậc $2$ của $B$ nên dừng.<br>" +
          "Vậy $Q = x^2 - x - 1$, $R = 2x + 4$ và $x^4 - 3x^2 + 2x + 5 = (x^2 + x - 1)(x^2 - x - 1) + 2x + 4$."
      },
      {
        q: "Tìm số $a$ để đa thức $x^3 - 2x^2 + 3x + a$ chia hết cho $x - 1$.",
        solution: "Đặt tính chia, giữ nguyên $a$:<br>" +
          "• $x^3 : x = x^2$; $\\ x^2(x - 1) = x^3 - x^2$; trừ đi được $-x^2 + 3x + a$.<br>" +
          "• $-x^2 : x = -x$; $\\ -x(x - 1) = -x^2 + x$; trừ đi được $2x + a$.<br>" +
          "• $2x : x = 2$; $\\ 2(x - 1) = 2x - 2$; trừ đi được $a + 2$.<br>" +
          "Thương $x^2 - x + 2$, dư $a + 2$. Chia hết khi $a + 2 = 0$, tức $a = -2$.<br>" +
          "(Cách nhanh: dư bằng giá trị của đa thức tại $x = 1$: $1 - 2 + 3 + a = a + 2$.)"
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK Bài 28 – BT 7.30",
            q: "Kết quả của phép chia $12x^5 : 3x^2$ là",
            options: ["$9x^3$", "$4x^3$", "$4x^7$", "$36x^3$"],
            answer: 1,
            explain: "$12x^5 : 3x^2 = (12 : 3)x^{5-2} = 4x^3$."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.40 – HĐ1",
            q: "Với $x \\ne 0$, kết quả của phép chia $(-15x^4) : 5x^4$ là",
            options: ["$-3x$", "$3$", "$-10$", "$-3$"],
            answer: 3,
            explain: "$(-15) : 5 = -3$ và $x^4 : x^4 = x^0 = 1$, nên thương là $-3$."
          },
          {
            id: "d1q3", level: "de", source: "SGK tr.40 – HĐ2",
            q: "Phép chia nào sau đây <b>không</b> phải là phép chia hết?",
            options: ["$4x^2 : 2x^3$", "$7x^3 : 2x^2$", "$x^5 : (-x)$", "$-6x : 3x$"],
            answer: 0,
            explain: "$4x^2 : 2x^3$ có số mũ bị chia $2$ nhỏ hơn số mũ chia $3$ nên không chia hết. Các phép còn lại: $\\frac{7}{2}x$; $\\ -x^4$; $\\ -2$."
          },
          {
            id: "d1q4", level: "de", source: "SGK Bài 28 – BT 7.31",
            q: "Kết quả của phép chia $(9x^3 - 6x^2 + 3x) : 3x$ là",
            options: ["$3x^2 - 2x$", "$3x^3 - 2x^2 + x$", "$3x^2 - 2x + 1$", "$6x^2 - 3x + 1$"],
            answer: 2,
            explain: "Chia từng hạng tử: $9x^3 : 3x = 3x^2$; $\\ -6x^2 : 3x = -2x$; $\\ 3x : 3x = 1$. Vậy được $3x^2 - 2x + 1$ (đừng quên hạng tử $1$)."
          },
          {
            id: "d1q5", level: "vua", source: "SBT Bài 28 – BT 7.26",
            q: "Kết quả của phép chia $(-4x^5 + 6x^3 - 2x^2) : (-2x^2)$ là",
            options: ["$2x^3 - 3x + 1$", "$-2x^3 + 3x - 1$", "$2x^3 - 3x - 1$", "$2x^3 + 3x + 1$"],
            answer: 0,
            explain: "$-4x^5 : (-2x^2) = 2x^3$; $\\ 6x^3 : (-2x^2) = -3x$; $\\ -2x^2 : (-2x^2) = 1$. Vậy được $2x^3 - 3x + 1$."
          },
          {
            id: "d1q6", level: "vua", source: "SGK tr.42 – Phép chia có dư",
            q: "Chia đa thức $A$ cho một đa thức $B$ bậc $3$ được dư $R \\ne 0$. Đa thức nào sau đây có thể là $R$?",
            options: ["$x^3 + 1$", "$-5x^4 + x$", "$2x^2 - 5$", "$-x^3$"],
            answer: 2,
            explain: "Dư phải có bậc nhỏ hơn bậc của đa thức chia ($3$). Chỉ $2x^2 - 5$ (bậc $2$) thỏa mãn."
          },
          {
            id: "d1q7", level: "vua", source: "SGK Bài 28 – BT 7.32",
            q: "Thương của phép chia $(x^3 - 4x^2 + x + 6) : (x - 2)$ là",
            options: ["$x^2 - 6x + 13$", "$x^2 - 2x - 3$", "$x^2 + 2x - 3$", "$x^2 - 2x + 3$"],
            answer: 1,
            explain: "Đặt tính:" + chia([1, -4, 1, 6], [1, -2]) + "Thương là $x^2 - 2x - 3$ (phép chia hết)."
          },
          {
            id: "d1q8", level: "vua", source: "mới",
            q: "Dư trong phép chia $(2x^2 + 3x - 4) : (x + 2)$ là",
            options: ["$2$", "$-6$", "$-14$", "$-2$"],
            answer: 3,
            explain: "Đặt tính:" + chia([2, 3, -4], [1, 2]) + "Thương $2x - 1$, dư $-2$. Kiểm tra: $(x + 2)(2x - 1) - 2 = 2x^2 + 3x - 4$."
          },
          {
            id: "d1q9", level: "kho", source: "SBT Bài 28 – BT 7.29",
            q: "Đa thức $A$ chia cho $x^2 + 1$ được thương $2x - 3$ và dư $x + 4$. Đa thức $A$ là",
            options: ["$2x^3 - 3x^2 + 2x - 3$", "$2x^3 + 3x^2 + 3x + 1$", "$2x^3 - 3x^2 + 3x + 1$", "$2x^3 - 3x^2 + 3x - 7$"],
            answer: 2,
            explain: "$A = B \\cdot Q + R = (x^2 + 1)(2x - 3) + x + 4 = 2x^3 - 3x^2 + 2x - 3 + x + 4 = 2x^3 - 3x^2 + 3x + 1$."
          },
          {
            id: "d1q10", level: "kho", source: "SBT Bài 28 – BT 7.32",
            q: "Số $a$ để đa thức $x^2 - 5x + a$ chia hết cho $x - 2$ là",
            options: ["$a = -6$", "$a = 6$", "$a = 14$", "$a = 2$"],
            answer: 1,
            explain: "Đặt tính: $x^2 : x = x$, trừ $x(x - 2) = x^2 - 2x$ được $-3x + a$; $\\ -3x : x = -3$, trừ $-3(x - 2) = -3x + 6$ được dư $a - 6$. Chia hết khi $a - 6 = 0$, tức $a = 6$. (Thử lại: $x^2 - 5x + 6 = (x - 2)(x - 3)$.)"
          }
        ],
        essay: [
          {
            id: "d1e1", level: "de", source: "SGK Bài 28 – BT 7.31", maxPoints: 1,
            q: "Thực hiện phép chia:<br>a) $(-6x^5 + 9x^4 - 12x^2) : 3x^2$;<br>b) $\\left(x^3 - \\frac{1}{2}x^2 + 2x\\right) : \\frac{1}{2}x$.",
            modelAnswer: "a) $(-6x^5 + 9x^4 - 12x^2) : 3x^2 = (-6x^5 : 3x^2) + (9x^4 : 3x^2) + (-12x^2 : 3x^2) = -2x^3 + 3x^2 - 4$.<br>" +
              "b) $\\left(x^3 - \\frac{1}{2}x^2 + 2x\\right) : \\frac{1}{2}x = (x^3 : \\frac{1}{2}x) + (-\\frac{1}{2}x^2 : \\frac{1}{2}x) + (2x : \\frac{1}{2}x) = 2x^2 - x + 4$.",
            rubric: [
              { pts: 0.5, text: "a) Chia đúng từng hạng tử, được $-2x^3 + 3x^2 - 4$." },
              { pts: 0.5, text: "b) Chia đúng từng hạng tử, được $2x^2 - x + 4$." }
            ]
          },
          {
            id: "d1e2", level: "vua", source: "SGK Bài 28 – BT 7.32", maxPoints: 2,
            q: "Đặt tính và thực hiện phép chia $(3x^3 - 5x^2 + 5x - 2) : (3x - 2)$. Phép chia này có phải là phép chia hết không? Kiểm tra lại kết quả bằng phép nhân.",
            modelAnswer: chia([3, -5, 5, -2], [3, -2]) +
              "• Bước 1: $3x^3 : 3x = x^2$; trừ $x^2(3x - 2) = 3x^3 - 2x^2$ được $-3x^2 + 5x - 2$.<br>" +
              "• Bước 2: $-3x^2 : 3x = -x$; trừ $-x(3x - 2) = -3x^2 + 2x$ được $3x - 2$.<br>" +
              "• Bước 3: $3x : 3x = 1$; trừ $1 \\cdot (3x - 2)$ được $0$.<br>" +
              "Dư bằng $0$ nên đây là phép chia hết, thương là $x^2 - x + 1$.<br>" +
              "Kiểm tra: $(3x - 2)(x^2 - x + 1) = 3x^3 - 3x^2 + 3x - 2x^2 + 2x - 2 = 3x^3 - 5x^2 + 5x - 2$. ✓",
            rubric: [
              { pts: 0.5, text: "Đặt tính đúng, tìm đúng hạng tử đầu của thương $x^2$ và dư thứ nhất $-3x^2 + 5x - 2$." },
              { pts: 0.5, text: "Thực hiện đúng các bước tiếp theo (hạng tử $-x$, $1$)." },
              { pts: 0.5, text: "Kết luận thương $x^2 - x + 1$, dư $0$, là phép chia hết." },
              { pts: 0.5, text: "Kiểm tra lại đúng bằng phép nhân." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK Bài 28 – BT 7.30",
            q: "Kết quả của phép chia $-20x^6 : 4x^2$ là",
            options: ["$-5x^3$", "$-16x^4$", "$-5x^4$", "$5x^4$"],
            answer: 2,
            explain: "$(-20) : 4 = -5$ và $x^6 : x^2 = x^4$, nên thương là $-5x^4$."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.40 – Luyện tập 1",
            q: "Kết quả của phép chia $\\frac{3}{4}x^5 : \\frac{1}{2}x^2$ là",
            options: ["$\\frac{3}{2}x^3$", "$\\frac{3}{8}x^3$", "$\\frac{2}{3}x^3$", "$\\frac{3}{2}x^7$"],
            answer: 0,
            explain: "$\\frac{3}{4} : \\frac{1}{2} = \\frac{3}{4} \\cdot 2 = \\frac{3}{2}$ và $x^5 : x^2 = x^3$. Vậy được $\\frac{3}{2}x^3$."
          },
          {
            id: "d2q3", level: "de", source: "SGK tr.40 – HĐ2",
            q: "Đơn thức $5x^3$ chia hết cho đơn thức nào sau đây?",
            options: ["$x^4$", "$3x^5$", "$-x^7$", "$2x^2$"],
            answer: 3,
            explain: "$5x^3$ chia hết cho $bx^n$ ($b \\ne 0$) khi $n \\le 3$. Chỉ $2x^2$ thỏa mãn: $5x^3 : 2x^2 = \\frac{5}{2}x$."
          },
          {
            id: "d2q4", level: "de", source: "SBT Bài 28 – BT 7.26",
            q: "Kết quả của phép chia $(0{,}5x^3 + x^2 - 1{,}5x) : 0{,}5x$ là",
            options: ["$x^2 + 0{,}5x - 3$", "$x^2 + 2x - 3$", "$x^3 + 2x^2 - 3x$", "$x^2 + 2x + 3$"],
            answer: 1,
            explain: "$0{,}5x^3 : 0{,}5x = x^2$; $\\ x^2 : 0{,}5x = 2x$; $\\ -1{,}5x : 0{,}5x = -3$. Vậy được $x^2 + 2x - 3$."
          },
          {
            id: "d2q5", level: "de", source: "SGK tr.40 – Cách đặt tính chia",
            q: "Khi đặt tính chia $(4x^3 - 2x^2 + 3) : (2x + 1)$, hạng tử đầu tiên của thương là",
            options: ["$2x^3$", "$4x^2$", "$2x^2$", "$2x$"],
            answer: 2,
            explain: "Lấy hạng tử bậc cao nhất của đa thức bị chia chia cho hạng tử bậc cao nhất của đa thức chia: $4x^3 : 2x = 2x^2$."
          },
          {
            id: "d2q6", level: "vua", source: "SBT tr.32 – Ví dụ 1",
            q: "Dư trong phép chia $(5x^3 - 2x^2 + x - 7) : x^2$ là",
            options: ["$-7$", "$x - 7$", "$-2x^2 + x - 7$", "$0$"],
            answer: 1,
            explain: "$5x^3 - 2x^2 + x - 7 = x^2(5x - 2) + (x - 7)$. Vì $x - 7$ có bậc $1$, nhỏ hơn bậc $2$ của $x^2$, nên thương là $5x - 2$ và dư là $x - 7$."
          },
          {
            id: "d2q7", level: "vua", source: "SBT Bài 28 – BT 7.27",
            q: "Thương của phép chia $(x^3 + 2x^2 - 5x - 6) : (x + 1)$ là",
            options: ["$x^2 + x - 6$", "$x^2 + 3x - 2$", "$x^2 - x - 6$", "$x^2 + x + 6$"],
            answer: 0,
            explain: "Đặt tính:" + chia([1, 2, -5, -6], [1, 1]) + "Thương là $x^2 + x - 6$ (phép chia hết)."
          },
          {
            id: "d2q8", level: "vua", source: "mới",
            q: "Chia đa thức $2x^2 - 7x + 8$ cho $x - 2$, ta được",
            options: ["thương $2x - 3$, dư $-2$", "thương $2x - 3$, dư $14$", "thương $2x - 11$, dư $30$", "thương $2x - 3$, dư $2$"],
            answer: 3,
            explain: "Đặt tính:" + chia([2, -7, 8], [1, -2]) + "Thương $2x - 3$, dư $2$. Kiểm tra: $(x - 2)(2x - 3) + 2 = 2x^2 - 7x + 6 + 2 = 2x^2 - 7x + 8$."
          },
          {
            id: "d2q9", level: "kho", source: "SBT Bài 28 – BT 7.28",
            q: "Khi chia $3x^4 - x^2 + 2x - 5$ cho $x^2 + 1$, bạn An được dư là $3x^2 - 1$. Không cần làm phép chia, nhận xét nào sau đây đúng?",
            options: ["An đúng vì dư khác $0$", "An sai vì bậc của dư không nhỏ hơn bậc của đa thức chia", "An sai vì dư luôn phải là một số", "An đúng vì bậc của dư nhỏ hơn bậc của đa thức bị chia"],
            answer: 1,
            explain: "Đa thức chia $x^2 + 1$ có bậc $2$ nên dư phải bằng $0$ hoặc có bậc nhỏ hơn $2$. Dư $3x^2 - 1$ có bậc $2$ nên An sai (phép chia còn làm tiếp được). Dư không nhất thiết là một số, ví dụ có thể là $ax + b$."
          },
          {
            id: "d2q10", level: "kho", source: "SBT Bài 28 – BT 7.32",
            q: "Số $m$ để đa thức $x^3 + 2x^2 - x + m$ chia hết cho $x + 3$ là",
            options: ["$m = 6$", "$m = -6$", "$m = 42$", "$m = -12$"],
            answer: 0,
            explain: "Đặt tính: $x^3 : x = x^2$, trừ $x^3 + 3x^2$ được $-x^2 - x + m$; $\\ -x^2 : x = -x$, trừ $-x^2 - 3x$ được $2x + m$; $\\ 2x : x = 2$, trừ $2x + 6$ được dư $m - 6$. Chia hết khi $m - 6 = 0$, tức $m = 6$."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SGK Bài 28 – BT 7.34", maxPoints: 1.5,
            q: "Tìm thương $Q(x)$ và dư $R(x)$ trong phép chia $F(x) = 4x^4 - 2x^3 + 8x^2 + 3x - 1$ cho $G(x) = 2x^2$, rồi viết $F(x) = G(x) \\cdot Q(x) + R(x)$.",
            modelAnswer: "Các hạng tử $4x^4$; $-2x^3$; $8x^2$ chia hết cho $2x^2$: $\\ 4x^4 : 2x^2 = 2x^2$; $\\ -2x^3 : 2x^2 = -x$; $\\ 8x^2 : 2x^2 = 4$.<br>" +
              "Hai hạng tử còn lại $3x - 1$ có bậc $1$, nhỏ hơn bậc $2$ của $G(x)$, nên là dư.<br>" +
              "Vậy $Q(x) = 2x^2 - x + 4$, $\\ R(x) = 3x - 1$ và $$4x^4 - 2x^3 + 8x^2 + 3x - 1 = 2x^2(2x^2 - x + 4) + (3x - 1).$$",
            rubric: [
              { pts: 0.5, text: "Tìm đúng thương $Q(x) = 2x^2 - x + 4$." },
              { pts: 0.5, text: "Tìm đúng dư $R(x) = 3x - 1$ và giải thích vì bậc của dư nhỏ hơn bậc của $G(x)$." },
              { pts: 0.5, text: "Viết đúng đẳng thức $F(x) = G(x) \\cdot Q(x) + R(x)$." }
            ]
          },
          {
            id: "d2e2", level: "vua", source: "SBT Bài 28 – BT 7.30", maxPoints: 1.5,
            q: "Đặt tính chia $(2x^3 + 3x^2 - x + 5) : (x^2 + x - 1)$. Tìm thương và dư.",
            modelAnswer: chia([2, 3, -1, 5], [1, 1, -1]) +
              "• $2x^3 : x^2 = 2x$; trừ $2x(x^2 + x - 1) = 2x^3 + 2x^2 - 2x$ được $x^2 + x + 5$.<br>" +
              "• $x^2 : x^2 = 1$; trừ $x^2 + x - 1$ được $6$.<br>" +
              "Dư $6$ có bậc $0$, nhỏ hơn bậc $2$ nên dừng. Thương là $2x + 1$, dư là $6$:<br>" +
              "$2x^3 + 3x^2 - x + 5 = (x^2 + x - 1)(2x + 1) + 6$.",
            rubric: [
              { pts: 0.5, text: "Đặt tính đúng, tìm được hạng tử $2x$ và dư thứ nhất $x^2 + x + 5$." },
              { pts: 0.5, text: "Tìm được hạng tử $1$ và dư $6$." },
              { pts: 0.5, text: "Kết luận đúng thương $2x + 1$, dư $6$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK Bài 28 – BT 7.30",
            q: "Kết quả của phép chia $-18x^4 : (-6x)$ là",
            options: ["$3x^3$", "$-3x^3$", "$3x^4$", "$12x^3$"],
            answer: 0,
            explain: "$(-18) : (-6) = 3$ và $x^4 : x = x^3$. Vậy được $3x^3$."
          },
          {
            id: "d3q2", level: "de", source: "SGK tr.40 – HĐ2",
            q: "Với $x \\ne 0$, kết quả của phép chia $7x^5 : 7x^5$ là",
            options: ["$0$", "$x$", "$7$", "$1$"],
            answer: 3,
            explain: "$7 : 7 = 1$ và $x^5 : x^5 = x^0 = 1$. Thương hai lũy thừa cùng bậc bằng $1$."
          },
          {
            id: "d3q3", level: "de", source: "SGK Bài 28 – BT 7.31",
            q: "Kết quả của phép chia $(15x^4 - 10x^3) : 5x^3$ là",
            options: ["$3x^2 - 2x$", "$3x - 2$", "$3x^4 - 2x^3$", "$3x + 2$"],
            answer: 1,
            explain: "$15x^4 : 5x^3 = 3x$ và $-10x^3 : 5x^3 = -2$. Vậy được $3x - 2$."
          },
          {
            id: "d3q4", level: "de", source: "SBT tr.32 – Ví dụ 1",
            q: "Đa thức nào sau đây chia hết cho đơn thức $2x^2$?",
            options: ["$4x^3 - 6x$", "$x^2 + 1$", "$4x^3 - 6x^2$", "$8x^4 - 2x$"],
            answer: 2,
            explain: "Đa thức chia hết cho $2x^2$ khi mọi hạng tử có bậc ít nhất là $2$. Chỉ $4x^3 - 6x^2$ thỏa mãn: $(4x^3 - 6x^2) : 2x^2 = 2x - 3$. Các đa thức kia có hạng tử $-6x$, $1$ hoặc $-2x$ không chia hết cho $2x^2$."
          },
          {
            id: "d3q5", level: "vua", source: "SGK tr.42 – HĐ4",
            q: "Chia một đa thức bậc $5$ cho một đa thức bậc $2$ thì thương là đa thức bậc",
            options: ["$7$", "$10$", "$2$", "$3$"],
            answer: 3,
            explain: "Hạng tử đầu của thương là thương của hai hạng tử bậc cao nhất, có bậc $5 - 2 = 3$."
          },
          {
            id: "d3q6", level: "vua", source: "SGK Bài 28 – BT 7.32",
            q: "Thương của phép chia $(6x^2 + x - 2) : (2x - 1)$ là",
            options: ["$3x + 2$", "$3x - 2$", "$3x + 1$", "$6x + 2$"],
            answer: 0,
            explain: "Đặt tính:" + chia([6, 1, -2], [2, -1]) + "Thương là $3x + 2$ (phép chia hết)."
          },
          {
            id: "d3q7", level: "vua", source: "SGK tr.41 – Luyện tập 2",
            q: "Thương của phép chia $(x^3 - 8) : (x - 2)$ là",
            options: ["$x^2 - 2x + 4$", "$x^2 + 2x + 4$", "$x^2 + 4$", "$x^2 + 2x - 4$"],
            answer: 1,
            explain: "Viết $x^3 - 8$ với các hạng tử khuyết để trống:" + chia([1, 0, 0, -8], [1, -2]) + "Thương là $x^2 + 2x + 4$."
          },
          {
            id: "d3q8", level: "vua", source: "SBT Bài 28 – BT 7.29",
            q: "Dư trong phép chia $(3x^3 - x + 4) : (x^2 + 1)$ là",
            options: ["$2x + 4$", "$-x + 4$", "$-4x + 4$", "$4$"],
            answer: 2,
            explain: "$3x^3 : x^2 = 3x$; $\\ 3x(x^2 + 1) = 3x^3 + 3x$. Lấy $3x^3 - x + 4$ trừ đi được $-4x + 4$, có bậc $1$ nhỏ hơn bậc $2$ nên dừng. Thương $3x$, dư $-4x + 4$."
          },
          {
            id: "d3q9", level: "kho", source: "SGK tr.42 – Thử thách nhỏ",
            q: "Cho $A = (x^2 - 2)(3x + 1) + 5x$. Không cần khai triển, dư trong phép chia $A$ cho $x^2 - 2$ là",
            options: ["$0$", "$3x + 1$", "$8x + 1$", "$5x$"],
            answer: 3,
            explain: "Ta có $A = B \\cdot Q + R$ với $B = x^2 - 2$, $Q = 3x + 1$, $R = 5x$. Vì $5x$ có bậc $1$, nhỏ hơn bậc $2$ của $B$, nên dư là $5x$ (thương là $3x + 1$)."
          },
          {
            id: "d3q10", level: "kho", source: "SBT Bài 28 – BT 7.32",
            q: "Số $a$ để đa thức $2x^2 + ax - 3$ chia hết cho $x + 1$ là",
            options: ["$a = 1$", "$a = -1$", "$a = 5$", "$a = -5$"],
            answer: 1,
            explain: "Đặt tính: $2x^2 : x = 2x$, trừ $2x^2 + 2x$ được $(a - 2)x - 3$; chia tiếp được $a - 2$, trừ $(a - 2)x + (a - 2)$ được dư $-3 - (a - 2) = -a - 1$. Chia hết khi $-a - 1 = 0$, tức $a = -1$. (Thử lại: $2x^2 - x - 3 = (x + 1)(2x - 3)$.)"
          }
        ],
        essay: [
          {
            id: "d3e1", level: "de", source: "SGK Bài 28 – BT 7.30", maxPoints: 1,
            q: "Tính:<br>a) $\\frac{2}{3}(-x)^5 : \\frac{1}{6}x^2$;<br>b) $-2{,}4x^6 : (-0{,}6x^3)$.",
            modelAnswer: "a) $(-x)^5 = -x^5$ nên $\\frac{2}{3}(-x)^5 = -\\frac{2}{3}x^5$. Do đó $-\\frac{2}{3}x^5 : \\frac{1}{6}x^2 = \\left(-\\frac{2}{3} \\cdot 6\\right)x^{5-2} = -4x^3$.<br>" +
              "b) $-2{,}4x^6 : (-0{,}6x^3) = \\left[(-2{,}4) : (-0{,}6)\\right]x^{6-3} = 4x^3$.",
            rubric: [
              { pts: 0.5, text: "a) Xử lí đúng $(-x)^5 = -x^5$, được $-4x^3$." },
              { pts: 0.5, text: "b) Tính đúng $4x^3$." }
            ]
          },
          {
            id: "d3e2", level: "vua", source: "SGK Bài 28 – BT 7.32", maxPoints: 2,
            q: "Đặt tính và thực hiện phép chia $(6x^4 + 3x^3 - 13x^2 - 2x + 6) : (3x^2 - 2)$. Kiểm tra lại kết quả bằng phép nhân.",
            modelAnswer: "Đa thức chia $3x^2 - 2$ khuyết hạng tử bậc $1$:" + chia([6, 3, -13, -2, 6], [3, 0, -2]) +
              "• $6x^4 : 3x^2 = 2x^2$; trừ $2x^2(3x^2 - 2) = 6x^4 - 4x^2$ được $3x^3 - 9x^2 - 2x + 6$.<br>" +
              "• $3x^3 : 3x^2 = x$; trừ $x(3x^2 - 2) = 3x^3 - 2x$ được $-9x^2 + 6$.<br>" +
              "• $-9x^2 : 3x^2 = -3$; trừ $-3(3x^2 - 2) = -9x^2 + 6$ được $0$.<br>" +
              "Vậy $(6x^4 + 3x^3 - 13x^2 - 2x + 6) : (3x^2 - 2) = 2x^2 + x - 3$ (phép chia hết).<br>" +
              "Kiểm tra: $(3x^2 - 2)(2x^2 + x - 3) = 6x^4 + 3x^3 - 9x^2 - 4x^2 - 2x + 6 = 6x^4 + 3x^3 - 13x^2 - 2x + 6$. ✓",
            rubric: [
              { pts: 0.5, text: "Đặt tính đúng, tìm được hạng tử $2x^2$ và dư thứ nhất $3x^3 - 9x^2 - 2x + 6$." },
              { pts: 0.5, text: "Tìm được các hạng tử tiếp theo $x$ và $-3$, trừ đúng." },
              { pts: 0.5, text: "Kết luận thương $2x^2 + x - 3$, dư $0$." },
              { pts: 0.5, text: "Kiểm tra lại đúng bằng phép nhân." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "SBT Bài 28 – BT 7.25",
            q: "Số tự nhiên $n$ lớn nhất để đa thức $2{,}5x^6 - 4x^5 + 1{,}3x^3$ chia hết cho $x^n$ là",
            options: ["$6$", "$3$", "$5$", "$9$"],
            answer: 1,
            explain: "Đa thức chia hết cho $x^n$ khi từng hạng tử chia hết cho $x^n$, nói riêng $1{,}3x^3$ chia hết cho $x^n$, tức $n \\le 3$. Vậy $n$ lớn nhất là $3$."
          },
          {
            id: "d4q2", level: "vua", source: "SBT Bài 28 – BT 7.25",
            q: "Có bao nhiêu số tự nhiên $n$ (kể cả $n = 0$) để đa thức $x^7 - 3x^4 + 2x^2$ chia hết cho $x^n$?",
            options: ["$2$", "$7$", "$3$", "$1$"],
            answer: 2,
            explain: "Cần $2x^2$ chia hết cho $x^n$, tức $n \\le 2$. Vậy $n \\in \\{0; 1; 2\\}$: có $3$ số (chú ý $n = 0$: $x^0 = 1$, mọi đa thức đều chia hết cho $1$)."
          },
          {
            id: "d4q3", level: "vua", source: "SBT Bài 28 – BT 7.33",
            q: "Đa thức $P(x)$ chia hết cho $x + 3$. Khẳng định nào sau đây đúng?",
            options: ["$x = 3$ là một nghiệm của $P(x)$", "$P(0) = 3$", "$P(x)$ có bậc bằng $1$", "$x = -3$ là một nghiệm của $P(x)$"],
            answer: 3,
            explain: "$P(x) = (x + 3) \\cdot Q(x)$. Thay $x = -3$: $P(-3) = 0 \\cdot Q(-3) = 0$. Vậy $x = -3$ là một nghiệm của $P(x)$."
          },
          {
            id: "d4q4", level: "kho", source: "SGK tr.42 – Thử thách nhỏ",
            q: "Không đặt tính, dư của phép chia $(x^4 + 2x^3 - 5x + 4) : (x^3 + 2x^2)$ là",
            options: ["$4$", "$-5x + 4$", "$x^4 - 5x + 4$", "$2x^3 - 5x + 4$"],
            answer: 1,
            explain: "$x^4 + 2x^3 - 5x + 4 = x(x^3 + 2x^2) + (-5x + 4)$. Vì $-5x + 4$ có bậc $1$, nhỏ hơn bậc $3$ của đa thức chia, nên thương là $x$ và dư là $-5x + 4$."
          },
          {
            id: "d4q5", level: "kho", source: "SBT Bài 28 – BT 7.28",
            q: "Khi chia $4x^3 + 2x^2 - 3x + 1$ cho $2x - 1$, bạn Minh được dư là $2x - 1$. Bạn Minh đã sai. Dư đúng của phép chia là",
            options: ["$\\frac{1}{2}$", "$2x - 1$", "$0$", "$-\\frac{1}{2}$"],
            answer: 0,
            explain: "Chia cho đa thức bậc $1$ thì dư phải là một số, nên $2x - 1$ sai. Đặt tính: $4x^3 : 2x = 2x^2$, trừ $4x^3 - 2x^2$ được $4x^2 - 3x + 1$; $\\ 4x^2 : 2x = 2x$, trừ $4x^2 - 2x$ được $-x + 1$; $\\ -x : 2x = -\\frac{1}{2}$, trừ $-x + \\frac{1}{2}$ được $\\frac{1}{2}$.<br>Thương $2x^2 + 2x - \\frac{1}{2}$, dư $\\frac{1}{2}$."
          },
          {
            id: "d4q6", level: "kho", source: "SBT Bài 28 – BT 7.31",
            q: "Đa thức $H(x)$ thỏa mãn $2x^4 + 3x^3 - x^2 + 7x - 3 = (2x^2 - x + 3) \\cdot H(x)$ là",
            options: ["$x^2 - 2x - 1$", "$x^2 + 2x + 1$", "$x^2 + 2x - 1$", "$2x^2 + 2x - 1$"],
            answer: 2,
            explain: "$H(x)$ là thương của phép chia hết:" + chia([2, 3, -1, 7, -3], [2, -1, 3]) + "Vậy $H(x) = x^2 + 2x - 1$."
          },
          {
            id: "d4q7", level: "kho", source: "SBT Bài 28 – BT 7.30",
            q: "Phép chia $(x^4 + x^3 - 2x^2 + 5x - 1) : (x^2 + x - 1)$ có",
            options: ["thương $x^2 - 1$, dư $6x - 2$", "thương $x^2 + 1$, dư $4x$", "thương $x^2 - 1$, dư $4x - 2$", "thương $x^2$, dư $-x^2 + 5x - 1$"],
            answer: 0,
            explain: "Đặt tính:" + chia([1, 1, -2, 5, -1], [1, 1, -1]) + "Thương $x^2 - 1$, dư $6x - 2$. (Dư $-x^2 + 5x - 1$ có bậc $2$ nên chưa dừng được.)"
          },
          {
            id: "d4q8", level: "kho", source: "SBT Bài 28 – BT 7.32",
            q: "Số $m$ để đa thức $3x^3 - 2x^2 + x + m$ chia hết cho $x - 2$ là",
            options: ["$m = 18$", "$m = -18$", "$m = -14$", "$m = 14$"],
            answer: 1,
            explain: "Đặt tính: thương $3x^2 + 4x + 9$, dư $m + 18$ (bước cuối: $9x + m$ trừ $9(x - 2) = 9x - 18$ được $m + 18$). Chia hết khi $m + 18 = 0$, tức $m = -18$. (Kiểm tra nhanh: giá trị tại $x = 2$ là $24 - 8 + 2 + m = 18 + m$.)"
          },
          {
            id: "d4q9", level: "kho", source: "SBT tr.33 – Ví dụ 3",
            q: "Có bao nhiêu số nguyên $n$ để giá trị của $2n^2 + n - 7$ chia hết cho giá trị của $n - 2$?",
            options: ["$2$", "$3$", "$6$", "$4$"],
            answer: 3,
            explain: "Chia $2x^2 + x - 7$ cho $x - 2$ được thương $2x + 5$, dư $3$: $\\ 2n^2 + n - 7 = (n - 2)(2n + 5) + 3$. Vậy cần $n - 2$ là ước của $3$: $n - 2 \\in \\{-3; -1; 1; 3\\}$, suy ra $n \\in \\{-1; 1; 3; 5\\}$. Có $4$ số."
          },
          {
            id: "d4q10", level: "kho", source: "mới",
            q: "Các số $a, b$ để đa thức $x^3 + ax + b$ chia hết cho $x^2 + x - 2$ là",
            options: ["$a = 3,\\ b = -2$", "$a = -2,\\ b = 3$", "$a = -3,\\ b = 2$", "$a = -3,\\ b = -2$"],
            answer: 2,
            explain: "Đặt tính: $x^3 : x^2 = x$, trừ $x^3 + x^2 - 2x$ được $-x^2 + (a + 2)x + b$; $\\ -x^2 : x^2 = -1$, trừ $-x^2 - x + 2$ được dư $(a + 3)x + (b - 2)$. Chia hết khi $a + 3 = 0$ và $b - 2 = 0$, tức $a = -3$, $b = 2$. (Thử lại: $x^3 - 3x + 2 = (x^2 + x - 2)(x - 1)$.)"
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT tr.33 – Ví dụ 3", maxPoints: 1.5,
            q: "Tìm số tự nhiên $n$ sao cho giá trị của $2n^2 + 7n + 8$ chia hết cho giá trị của $2n + 1$.",
            modelAnswer: "Xét $f(x) = 2x^2 + 7x + 8$ và $g(x) = 2x + 1$. Đặt tính chia:" + chia([2, 7, 8], [2, 1]) +
              "Suy ra $f(x) = (2x + 1)(x + 3) + 5$, nên $2n^2 + 7n + 8 = (2n + 1)(n + 3) + 5$.<br>" +
              "Vì $(2n + 1)(n + 3)$ chia hết cho $2n + 1$, nên $2n^2 + 7n + 8$ chia hết cho $2n + 1$ khi $5$ chia hết cho $2n + 1$.<br>" +
              "$n$ là số tự nhiên nên $2n + 1$ là ước tự nhiên của $5$: $2n + 1 \\in \\{1; 5\\}$, suy ra $n \\in \\{0; 2\\}$.<br>" +
              "Thử lại: $n = 0$: $8$ chia hết cho $1$ ✓; $\\ n = 2$: $8 + 14 + 8 = 30$ chia hết cho $5$ ✓.<br>Vậy $n \\in \\{0; 2\\}$.",
            rubric: [
              { pts: 0.5, text: "Đặt tính chia đúng, được thương $x + 3$, dư $5$." },
              { pts: 0.5, text: "Lập luận đưa về $2n + 1$ là ước của $5$." },
              { pts: 0.5, text: "Tìm đúng $n \\in \\{0; 2\\}$ (có thử lại)." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 28 – BT 7.32", maxPoints: 1.5,
            q: "Tìm các số $a, b$ sao cho đa thức $2x^3 - x^2 + ax + b$ chia hết cho đa thức $x^2 - 1$.",
            modelAnswer: "Đặt tính chia, giữ nguyên $a, b$:<br>" +
              "• $2x^3 : x^2 = 2x$; $\\ 2x(x^2 - 1) = 2x^3 - 2x$; lấy đa thức bị chia trừ đi được $-x^2 + (a + 2)x + b$.<br>" +
              "• $-x^2 : x^2 = -1$; $\\ -1 \\cdot (x^2 - 1) = -x^2 + 1$; trừ đi được $(a + 2)x + (b - 1)$.<br>" +
              "Dư có bậc nhỏ hơn $2$ nên dừng: thương $2x - 1$, dư $R = (a + 2)x + (b - 1)$.<br>" +
              "Phép chia hết khi $R$ là đa thức không: $a + 2 = 0$ và $b - 1 = 0$, tức $a = -2$, $b = 1$.<br>" +
              "Thử lại: $(x^2 - 1)(2x - 1) = 2x^3 - x^2 - 2x + 1$. ✓",
            rubric: [
              { pts: 0.5, text: "Đặt tính đúng, tìm được thương $2x - 1$." },
              { pts: 0.5, text: "Tìm đúng dư $(a + 2)x + (b - 1)$." },
              { pts: 0.5, text: "Cho các hệ số của dư bằng $0$, tìm được $a = -2$, $b = 1$." }
            ]
          }
        ]
      }
    ]
  });
})();
