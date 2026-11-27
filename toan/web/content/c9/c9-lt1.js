(function () {
  // Vẽ hình hình học bằng SVG (currentColor để hợp chế độ sáng/tối).
  // o = { w, h, P: {tên: [x, y]}, seg: [[a, b]], hl: [[a, b]] (tô đỏ), ticks: [[a, b, số gạch]],
  //       right: [[a, đỉnh, b]] (kí hiệu góc vuông), arcs: [[a, đỉnh, b, số cung]], lp: {tên: [dx, dy]} (vị trí nhãn),
  //       nolab: [tên không ghi nhãn], txt: [["chữ", x, y, màu?]] }
  function fig(o) {
    var P = o.P, W = o.w || 300, H = o.h || 210;
    var f = function (v) { return (+v).toFixed(1); };
    var pt = function (k) { return Array.isArray(k) ? k : P[k]; };
    var unit = function (p, v) { var dx = p[0] - v[0], dy = p[1] - v[1], L = Math.hypot(dx, dy) || 1; return [dx / L, dy / L]; };
    var ln = function (a, b, col, w) {
      return '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + (col || 'currentColor') + '" stroke-width="' + (w || 1.6) + '" stroke-linecap="round"/>';
    };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" style="max-width:320px;display:block;margin:6px auto" role="img" aria-label="Hình vẽ">';
    (o.seg || []).forEach(function (g) { s += ln(pt(g[0]), pt(g[1])); });
    (o.hl || []).forEach(function (g) { s += ln(pt(g[0]), pt(g[1]), '#e5484d', 2.2); });
    (o.ticks || []).forEach(function (t) {
      var a = pt(t[0]), b = pt(t[1]), n = t[2] || 1, u = unit(b, a), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      for (var k = 0; k < n; k++) {
        var off = (k - (n - 1) / 2) * 4, cx = mx + u[0] * off, cy = my + u[1] * off;
        s += ln([cx - u[1] * 5, cy + u[0] * 5], [cx + u[1] * 5, cy - u[0] * 5], null, 1.3);
      }
    });
    (o.right || []).forEach(function (r) {
      var v = pt(r[1]), u1 = unit(pt(r[0]), v), u2 = unit(pt(r[2]), v), d = 9;
      s += '<path d="M' + f(v[0] + u1[0] * d) + ' ' + f(v[1] + u1[1] * d) + ' L' + f(v[0] + (u1[0] + u2[0]) * d) + ' ' + f(v[1] + (u1[1] + u2[1]) * d) +
        ' L' + f(v[0] + u2[0] * d) + ' ' + f(v[1] + u2[1] * d) + '" fill="none" stroke="currentColor" stroke-width="1.2"/>';
    });
    (o.arcs || []).forEach(function (r) {
      var v = pt(r[1]), u1 = unit(pt(r[0]), v), u2 = unit(pt(r[2]), v), n = r[3] || 1;
      var sw = (u1[0] * u2[1] - u1[1] * u2[0]) > 0 ? 1 : 0;
      for (var k = 0; k < n; k++) {
        var rr = 16 + k * 4;
        s += '<path d="M' + f(v[0] + u1[0] * rr) + ' ' + f(v[1] + u1[1] * rr) + ' A' + rr + ' ' + rr + ' 0 0 ' + sw + ' ' + f(v[0] + u2[0] * rr) + ' ' + f(v[1] + u2[1] * rr) + '" fill="none" stroke="#e5484d" stroke-width="1.3"/>';
      }
    });
    var names = Object.keys(P), cx = 0, cy = 0;
    names.forEach(function (k) { cx += P[k][0] / names.length; cy += P[k][1] / names.length; });
    names.forEach(function (k) {
      if ((o.nolab || []).indexOf(k) >= 0) return;
      var p = P[k], x, y;
      if (o.lp && o.lp[k]) { x = p[0] + o.lp[k][0]; y = p[1] + o.lp[k][1]; }
      else { var u = unit(p, [cx, cy]); x = p[0] + u[0] * 13; y = p[1] + u[1] * 13; }
      s += '<text x="' + f(x) + '" y="' + f(y + 4.5) + '" font-size="14" font-style="italic" text-anchor="middle" fill="currentColor">' + k + '</text>';
    });
    (o.txt || []).forEach(function (t) {
      s += '<text x="' + t[1] + '" y="' + t[2] + '" font-size="12" text-anchor="middle" fill="' + (t[3] || 'currentColor') + '">' + t[0] + '</text>';
    });
    return s + '</svg>';
  }

  // Đường vuông góc AH và hai đường xiên AM, AN (HM < HN)
  var FIG_XIEN = fig({ w: 300, h: 200, P: { A: [70, 30], H: [70, 160], M: [160, 160], N: [260, 160] },
    seg: [[[20, 160], [290, 160]], ["A", "H"], ["A", "M"], ["A", "N"]], right: [["A", "H", "N"]],
    lp: { A: [0, -10], H: [0, 18], M: [0, 18], N: [0, 18] }, txt: [["d", 284, 152]] });

  registerLesson({
    id: "c9-lt1",
    chapter: 9,
    kind: "review",
    title: "Luyện tập chung (Bài 31–33)",
    sgkPages: [70, 71],
    sbtPages: [47, 52],
    objectives: [
      "Vận dụng quan hệ giữa góc và cạnh đối diện để so sánh hai góc, hai cạnh của một tam giác",
      "Vận dụng quan hệ giữa đường vuông góc và đường xiên; xác định khoảng cách từ một điểm đến một đường thẳng",
      "Vận dụng bất đẳng thức tam giác để kiểm tra ba độ dài, tìm cạnh còn lại, ước lượng chu vi",
      "Phối hợp các kiến thức trên để chứng minh bất đẳng thức hình học đơn giản"
    ],

    theory: [
      {
        heading: "1. Quan hệ giữa góc và cạnh đối diện (Bài 31)",
        html: "Trong một tam giác:" +
          "<ul><li>Góc đối diện với cạnh lớn hơn là <b>góc lớn hơn</b>.</li>" +
          "<li>Cạnh đối diện với góc lớn hơn là <b>cạnh lớn hơn</b>.</li>" +
          "<li>Hai góc bằng nhau thì hai cạnh đối diện bằng nhau (và ngược lại).</li></ul>" +
          "Hệ quả: trong tam giác vuông, <b>cạnh huyền</b> là cạnh lớn nhất; trong tam giác tù, cạnh đối diện với góc tù là cạnh lớn nhất."
      },
      {
        heading: "2. Đường vuông góc và đường xiên (Bài 32)",
        html: "Từ điểm $A$ không nằm trên đường thẳng $d$, kẻ $AH \\perp d$ ($H \\in d$) và lấy $M \\in d$, $M \\ne H$:" +
          "<ul><li>$AH$ là <b>đường vuông góc</b> kẻ từ $A$ đến $d$; $H$ là chân đường vuông góc hạ từ $A$ xuống $d$.</li>" +
          "<li>$AM$ là một <b>đường xiên</b> kẻ từ $A$ đến $d$.</li>" +
          "<li><b>Định lí:</b> trong các đường xiên và đường vuông góc kẻ từ một điểm nằm ngoài một đường thẳng đến đường thẳng đó thì đường vuông góc là đường ngắn nhất: $AH < AM$.</li>" +
          "<li>Độ dài $AH$ gọi là <b>khoảng cách</b> từ điểm $A$ đến đường thẳng $d$.</li></ul>" + FIG_XIEN
      },
      {
        heading: "3. Bất đẳng thức tam giác (Bài 33)",
        html: "Với $a, b, c$ là độ dài ba cạnh của một tam giác:" +
          "<ul><li>Mỗi cạnh nhỏ hơn tổng hai cạnh kia: $a < b + c$.</li>" +
          "<li>Mỗi cạnh lớn hơn hiệu hai cạnh kia: $a > b - c$ (với $b \\ge c$).</li>" +
          "<li>Gộp lại: $b - c < a < b + c$.</li></ul>" +
          "Để kiểm tra ba độ dài có phải ba cạnh của một tam giác không, chỉ cần so sánh <b>độ dài lớn nhất</b> với <b>tổng hai độ dài còn lại</b>: lớn nhất nhỏ hơn tổng thì dựng được tam giác."
      }
    ],

    skills: [
      "<b>So sánh hai góc</b> của một tam giác: nhìn sang hai cạnh đối diện của chúng. <b>So sánh hai cạnh</b>: nhìn sang hai góc đối diện (nếu thiếu góc thì tính bằng tổng ba góc $180^\\circ$).",
      "<b>Xác định đúng \"đối diện\"</b>: góc $A$ đối diện cạnh $BC$, góc $B$ đối diện cạnh $AC$, góc $C$ đối diện cạnh $AB$.",
      "<b>Khoảng cách từ một điểm đến một đường thẳng</b>: kẻ đoạn vuông góc từ điểm đó đến đường thẳng; mọi đoạn khác nối điểm đó với đường thẳng (đường xiên) đều dài hơn.",
      "<b>Muốn chứng minh đoạn này nhỏ hơn đoạn kia</b>: đưa hai đoạn vào cùng một tam giác rồi so sánh hai góc đối diện; hoặc tìm một góc tù/vuông (cạnh đối diện góc tù, góc vuông là lớn nhất).",
      "<b>Tìm cạnh thứ ba</b> khi biết hai cạnh $b \\ge c$: cạnh thứ ba nằm giữa $b - c$ và $b + c$ (dấu bất đẳng thức <b>nghiêm ngặt</b>). Với tam giác cân, thử cả hai khả năng cạnh bên rồi loại khả năng vi phạm bất đẳng thức tam giác.",
      "<b>Lỗi hay gặp</b>: quên rằng bất đẳng thức tam giác là \"nhỏ hơn\" chứ không phải \"nhỏ hơn hoặc bằng\" (ba độ dài $2, 3, 5$ <b>không</b> tạo thành tam giác); ghép nhầm góc với cạnh đối diện."
    ],

    examples: [
      {
        q: "Cho tam giác $ABC$ có $\\widehat{A} = 80^\\circ$, $\\widehat{B} = 35^\\circ$. Sắp xếp độ dài ba cạnh của tam giác theo thứ tự từ bé đến lớn.",
        solution: "Trong tam giác $ABC$: $\\widehat{C} = 180^\\circ - 80^\\circ - 35^\\circ = 65^\\circ$.<br>" +
          "Do đó $\\widehat{B} < \\widehat{C} < \\widehat{A}$ ($35^\\circ < 65^\\circ < 80^\\circ$).<br>" +
          "Cạnh đối diện với góc lớn hơn là cạnh lớn hơn: $AC < AB < BC$."
      },
      {
        q: "Tính chu vi của tam giác cân biết hai cạnh của nó có độ dài là $3$ cm và $7$ cm.",
        solution: "Tam giác cân nên ba cạnh là $3, 3, 7$ (cm) hoặc $3, 7, 7$ (cm).<br>" +
          "• Trường hợp $3, 3, 7$: $3 + 3 = 6 < 7$, vi phạm bất đẳng thức tam giác, loại.<br>" +
          "• Trường hợp $3, 7, 7$: $7 < 3 + 7$, thỏa mãn.<br>" +
          "Vậy chu vi bằng $3 + 7 + 7 = 17$ (cm)."
      },
      {
        q: "Cho tam giác $ABC$, gọi $M$ là trung điểm của $BC$. Chứng minh rằng $AB + AC > 2AM$." +
          fig({ w: 290, h: 295, P: { A: [110, 25], B: [40, 150], C: [250, 150], M: [145, 150], D: [180, 275] },
            seg: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "D"], ["C", "D"]], ticks: [["B", "M", 1], ["M", "C", 1], ["A", "M", 2], ["M", "D", 2]],
            lp: { M: [-14, 14], A: [0, -10], D: [0, 14] } }),
        solution: "Trên tia đối của tia $MA$ lấy điểm $D$ sao cho $MD = MA$, khi đó $AD = 2AM$.<br>" +
          "Xét $\\Delta MAB$ và $\\Delta MDC$ có: $MA = MD$ (cách dựng); $\\widehat{AMB} = \\widehat{DMC}$ (hai góc đối đỉnh); $MB = MC$ ($M$ là trung điểm $BC$).<br>" +
          "Do đó $\\Delta MAB = \\Delta MDC$ (c.g.c), suy ra $AB = DC$ (hai cạnh tương ứng).<br>" +
          "Trong tam giác $ACD$, theo bất đẳng thức tam giác: $AD < AC + CD$, tức là $2AM < AC + AB$.<br>" +
          "Vậy $AB + AC > 2AM$."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "mới",
            q: "Tam giác $ABC$ có $AB = 5$ cm, $BC = 7$ cm, $AC = 6$ cm. Góc lớn nhất của tam giác là",
            options: ["$\\widehat{A}$", "$\\widehat{B}$", "$\\widehat{C}$", "không có góc nào lớn nhất"],
            answer: 0,
            explain: "Cạnh lớn nhất là $BC = 7$ cm, góc đối diện với $BC$ là $\\widehat{A}$. Vậy $\\widehat{A}$ là góc lớn nhất."
          },
          {
            id: "d1q2", level: "de", source: "SGK Luyện tập chung – BT 9.15 (đổi số)",
            q: "Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
            options: ["$2$ cm, $3$ cm, $6$ cm", "$4$ cm, $5$ cm, $10$ cm", "$3$ cm, $4$ cm, $6$ cm", "$1$ cm, $2$ cm, $3$ cm"],
            answer: 2,
            explain: "So sánh độ dài lớn nhất với tổng hai độ dài còn lại: $6 < 3 + 4 = 7$ nên $3, 4, 6$ là ba cạnh của một tam giác. Các bộ khác: $6 > 2 + 3$; $10 > 4 + 5$; $3 = 1 + 2$ (không thỏa mãn vì cần <b>nhỏ hơn</b>)."
          },
          {
            id: "d1q3", level: "de", source: "SGK Bài 32 – Định lí",
            q: "Cho điểm $A$ không nằm trên đường thẳng $d$, $AH \\perp d$ tại $H$ và $M$ là một điểm thuộc $d$, $M \\ne H$. Khẳng định nào sau đây đúng?",
            options: ["$AM < AH$", "$AH < AM$", "$AH = AM$", "$AH + AM < HM$"],
            answer: 1,
            explain: "$AH$ là đường vuông góc, $AM$ là đường xiên kẻ từ $A$ đến $d$. Đường vuông góc là đường ngắn nhất nên $AH < AM$. (Còn $AH + AM > HM$ theo bất đẳng thức tam giác trong tam giác $AHM$.)"
          },
          {
            id: "d1q4", level: "de", source: "mới",
            q: "Tam giác $ABC$ có $\\widehat{A} = 40^\\circ$, $\\widehat{B} = 60^\\circ$. Cạnh lớn nhất của tam giác là",
            options: ["$BC$", "$AC$", "không xác định được", "$AB$"],
            answer: 3,
            explain: "$\\widehat{C} = 180^\\circ - 40^\\circ - 60^\\circ = 80^\\circ$ là góc lớn nhất. Cạnh đối diện với $\\widehat{C}$ là $AB$, nên $AB$ là cạnh lớn nhất."
          },
          {
            id: "d1q5", level: "vua", source: "mới",
            q: "Một tam giác có hai cạnh dài $4$ cm và $7$ cm. Độ dài nào sau đây có thể là độ dài cạnh thứ ba?",
            options: ["$3$ cm", "$11$ cm", "$12$ cm", "$8$ cm"],
            answer: 3,
            explain: "Cạnh thứ ba $x$ thỏa mãn $7 - 4 < x < 7 + 4$, tức $3 < x < 11$. Chỉ có $8$ cm thỏa mãn ($3$ và $11$ bị loại vì dấu bất đẳng thức là nghiêm ngặt)."
          },
          {
            id: "d1q6", level: "vua", source: "SGK tr.64 – Luyện tập (biến đổi)",
            q: "Cho tam giác $ABC$ vuông tại $A$ có $AB = 8$ cm, $AC = 6$ cm, $BC = 10$ cm. Khoảng cách từ điểm $C$ đến đường thẳng $AB$ bằng",
            options: ["$8$ cm", "$10$ cm", "$6$ cm", "$5$ cm"],
            answer: 2,
            explain: "$CA \\perp AB$ tại $A$ nên $CA$ là đường vuông góc kẻ từ $C$ đến đường thẳng $AB$. Khoảng cách từ $C$ đến $AB$ là $CA = 6$ cm. ($CB = 10$ cm chỉ là một đường xiên.)"
          },
          {
            id: "d1q7", level: "vua", source: "mới",
            q: "Cho tam giác $ABC$ cân tại $A$ có $\\widehat{A} = 50^\\circ$. Khẳng định nào sau đây đúng?",
            options: ["$BC < AB$", "$BC > AC$", "$AB < BC$", "$BC = AB$"],
            answer: 0,
            explain: "$\\widehat{B} = \\widehat{C} = (180^\\circ - 50^\\circ) : 2 = 65^\\circ$. Trong tam giác $ABC$: $\\widehat{A} = 50^\\circ < \\widehat{C} = 65^\\circ$ nên cạnh đối diện $BC$ nhỏ hơn cạnh đối diện $AB$: $BC < AB$."
          },
          {
            id: "d1q8", level: "vua", source: "SGK Luyện tập chung – BT 9.16 (đổi số)",
            q: "Một tam giác cân có hai cạnh dài $4$ cm và $9$ cm. Chu vi của tam giác đó là",
            options: ["$17$ cm", "$22$ cm", "$17$ cm hoặc $22$ cm", "$13$ cm"],
            answer: 1,
            explain: "Ba cạnh là $4, 4, 9$ hoặc $4, 9, 9$ (cm). Vì $4 + 4 = 8 < 9$ nên loại trường hợp đầu. Vậy ba cạnh là $4, 9, 9$ và chu vi bằng $4 + 9 + 9 = 22$ (cm)."
          },
          {
            id: "d1q9", level: "kho", source: "SBT Bài 31 – Ví dụ 2",
            q: "Cho tam giác $ABC$ có $AB > AC$, đường cao $AH$ ($H$ nằm giữa $B$ và $C$). Khẳng định nào sau đây đúng?" +
              fig({ w: 300, h: 205, P: { A: [190, 25], B: [30, 180], C: [270, 180], H: [190, 180] },
                seg: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "H"]], right: [["A", "H", "C"]], lp: { H: [0, 18], A: [0, -10] } }),
            options: ["$\\widehat{HAB} < \\widehat{HAC}$", "$\\widehat{HAB} = \\widehat{HAC}$", "$\\widehat{HAB} > \\widehat{HAC}$", "$\\widehat{B} > \\widehat{C}$"],
            answer: 2,
            explain: "Trong tam giác $ABC$, $AB > AC$ nên $\\widehat{C} > \\widehat{B}$ (góc đối diện cạnh lớn hơn lớn hơn). Trong hai tam giác vuông $AHB$, $AHC$: $\\widehat{HAB} = 90^\\circ - \\widehat{B}$ và $\\widehat{HAC} = 90^\\circ - \\widehat{C}$. Vì $\\widehat{B} < \\widehat{C}$ nên $\\widehat{HAB} > \\widehat{HAC}$."
          },
          {
            id: "d1q10", level: "kho", source: "SGK Luyện tập chung – BT 9.17 (đổi số)",
            q: "Tam giác $ABC$ có $AB = 2$ cm, $BC = 9$ cm và độ dài $AC$ (tính theo xentimét) là một số tự nhiên lẻ. Độ dài $AC$ là",
            options: ["$7$ cm", "$9$ cm", "$11$ cm", "$8$ cm"],
            answer: 1,
            explain: "Theo bất đẳng thức tam giác: $9 - 2 < AC < 9 + 2$, tức $7 < AC < 11$. Các số tự nhiên thỏa mãn là $8, 9, 10$; số lẻ duy nhất là $9$. Vậy $AC = 9$ cm."
          },
          {
            id: "d1q11", level: "kho", source: "SGK Luyện tập chung – BT 9.18 (đổi số)",
            q: "Một tam giác có hai cạnh dài $9$ cm và $4$ cm. Chu vi của tam giác đó có thể bằng",
            options: ["$18$ cm", "$13$ cm", "$26$ cm", "$20$ cm"],
            answer: 3,
            explain: "Cạnh thứ ba $x$ thỏa mãn $5 < x < 13$, nên chu vi $p = 13 + x$ thỏa mãn $18 < p < 26$. Chỉ có $20$ cm thỏa mãn (khi đó $x = 7$ cm)."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SBT Bài 33 – BT 9.11, 9.12 (biến đổi)", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ có $AB = 3$ cm, $AC = 8$ cm và độ dài $BC$ (tính theo xentimét) là một số nguyên chia hết cho $5$.<br>a) Tính độ dài $BC$.<br>b) Sắp xếp ba góc của tam giác $ABC$ theo thứ tự từ bé đến lớn.",
            modelAnswer: "a) Trong tam giác $ABC$, theo bất đẳng thức tam giác: $AC - AB < BC < AC + AB$, tức là $5 < BC < 11$.<br>" +
              "Số nguyên chia hết cho $5$ nằm giữa $5$ và $11$ (không kể $5$ và $11$) chỉ có $10$. Vậy $BC = 10$ cm.<br>" +
              "b) Ta có $AB < AC < BC$ ($3 < 8 < 10$).<br>" +
              "Góc đối diện với cạnh $AB$ là $\\widehat{C}$, với cạnh $AC$ là $\\widehat{B}$, với cạnh $BC$ là $\\widehat{A}$.<br>" +
              "Góc đối diện với cạnh lớn hơn là góc lớn hơn, nên $\\widehat{C} < \\widehat{B} < \\widehat{A}$.",
            rubric: [
              { pts: 0.5, text: "Viết đúng bất đẳng thức tam giác $5 < BC < 11$." },
              { pts: 0.5, text: "Lập luận và kết luận $BC = 10$ cm (loại $BC = 5$)." },
              { pts: 0.5, text: "Xác định đúng góc đối diện từng cạnh và sắp xếp $\\widehat{C} < \\widehat{B} < \\widehat{A}$." }
            ]
          },
          {
            id: "d1e2", level: "kho", source: "mới", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ vuông tại $A$. Lấy điểm $D$ trên cạnh $AC$ ($D$ khác $A$ và $C$). Chứng minh rằng:<br>a) $BA < BD$;<br>b) $BD < BC$." +
              fig({ w: 300, h: 210, P: { A: [40, 180], B: [40, 30], C: [270, 180], D: [150, 180] },
                seg: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "D"]], right: [["B", "A", "C"]], lp: { D: [0, 18], A: [-10, 10] } }),
            modelAnswer: "<table><tr><td>GT</td><td>$\\Delta ABC$, $\\widehat{BAC} = 90^\\circ$; $D$ thuộc cạnh $AC$, $D \\ne A, D \\ne C$</td></tr><tr><td>KL</td><td>a) $BA < BD$; b) $BD < BC$</td></tr></table>" +
              "a) Vì $BA \\perp AC$ tại $A$ nên $BA$ là đường vuông góc, $BD$ là đường xiên kẻ từ $B$ đến đường thẳng $AC$.<br>" +
              "Do đó $BA < BD$ (đường vuông góc là đường ngắn nhất).<br>" +
              "b) Tam giác $ABD$ vuông tại $A$ nên $\\widehat{ADB} < 90^\\circ$ (tổng ba góc bằng $180^\\circ$).<br>" +
              "Mà $\\widehat{ADB} + \\widehat{BDC} = 180^\\circ$ (hai góc kề bù) nên $\\widehat{BDC} > 90^\\circ$, tức $\\widehat{BDC}$ là góc tù.<br>" +
              "Trong tam giác $BDC$, $\\widehat{BDC}$ tù nên là góc lớn nhất, do đó $\\widehat{BDC} > \\widehat{BCD}$. Suy ra $BC > BD$ (cạnh đối diện với góc lớn hơn là cạnh lớn hơn).",
            rubric: [
              { pts: 0.5, text: "a) Chỉ ra $BA$ là đường vuông góc, $BD$ là đường xiên, kết luận $BA < BD$." },
              { pts: 0.5, text: "b) Chứng minh $\\widehat{BDC}$ là góc tù (qua $\\widehat{ADB}$ nhọn và hai góc kề bù)." },
              { pts: 0.5, text: "b) Áp dụng quan hệ góc – cạnh đối diện trong tam giác $BDC$, kết luận $BD < BC$." }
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
            q: "Tam giác $MNP$ có $MN = 4$ cm, $NP = 6$ cm, $MP = 5$ cm. Góc nhỏ nhất của tam giác là",
            options: ["$\\widehat{N}$", "$\\widehat{P}$", "$\\widehat{M}$", "không xác định được"],
            answer: 1,
            explain: "Cạnh nhỏ nhất là $MN = 4$ cm; góc đối diện với cạnh $MN$ là $\\widehat{P}$. Vậy $\\widehat{P}$ là góc nhỏ nhất."
          },
          {
            id: "d2q2", level: "de", source: "SGK Luyện tập chung – BT 9.15 (đổi số)",
            q: "Bộ ba độ dài nào sau đây <b>không</b> là độ dài ba cạnh của một tam giác?",
            options: ["$3$ cm, $4$ cm, $5$ cm", "$6$ cm, $6$ cm, $6$ cm", "$5$ cm, $6$ cm, $10$ cm", "$2$ cm, $7$ cm, $4$ cm"],
            answer: 3,
            explain: "Với bộ $2, 7, 4$: độ dài lớn nhất là $7 > 2 + 4 = 6$, nên không là ba cạnh của tam giác. Các bộ còn lại đều có độ dài lớn nhất nhỏ hơn tổng hai độ dài kia ($5 < 7$; $6 < 12$; $10 < 11$)."
          },
          {
            id: "d2q3", level: "de", source: "SGK Bài 32 – Chú ý",
            q: "Khoảng cách từ điểm $A$ (không nằm trên đường thẳng $d$) đến đường thẳng $d$ là",
            options: ["độ dài đường vuông góc kẻ từ $A$ đến $d$", "độ dài một đường xiên bất kì kẻ từ $A$ đến $d$", "độ dài đường xiên dài nhất kẻ từ $A$ đến $d$", "độ dài đoạn thẳng nối $A$ với một điểm tùy ý của $d$"],
            answer: 0,
            explain: "Đường vuông góc $AH$ là đoạn ngắn nhất trong các đoạn kẻ từ $A$ đến $d$; độ dài $AH$ được gọi là khoảng cách từ $A$ đến $d$."
          },
          {
            id: "d2q4", level: "de", source: "SBT Bài 31 – BT 9.3",
            q: "Cho tam giác $ABC$ vuông tại $A$. Cạnh lớn nhất của tam giác là",
            options: ["$AB$", "$AC$", "$BC$", "$AB$ hoặc $AC$ tùy hình"],
            answer: 2,
            explain: "Góc vuông $\\widehat{A}$ là góc lớn nhất (hai góc còn lại nhọn), nên cạnh đối diện $BC$ (cạnh huyền) là cạnh lớn nhất."
          },
          {
            id: "d2q5", level: "vua", source: "mới",
            q: "Tam giác $DEF$ có $\\widehat{D} = 70^\\circ$, $\\widehat{E} = 55^\\circ$. Khẳng định nào sau đây đúng?",
            options: ["$DE = DF < EF$", "$EF < DE = DF$", "$DE < DF < EF$", "$EF < DF < DE$"],
            answer: 0,
            explain: "$\\widehat{F} = 180^\\circ - 70^\\circ - 55^\\circ = 55^\\circ$. Vì $\\widehat{E} = \\widehat{F} = 55^\\circ < \\widehat{D} = 70^\\circ$ nên cạnh đối diện: $DF = DE < EF$."
          },
          {
            id: "d2q6", level: "vua", source: "SBT Bài 33 – BT 9.11 (đổi số)",
            q: "Tam giác $ABC$ có $AB = 6$ cm, $AC = 2$ cm và độ dài $BC$ (tính theo xentimét) là một số nguyên. Có bao nhiêu giá trị của $BC$ thỏa mãn?",
            options: ["$2$", "$3$", "$4$", "$5$"],
            answer: 1,
            explain: "$6 - 2 < BC < 6 + 2$, tức $4 < BC < 8$. Các số nguyên thỏa mãn: $5, 6, 7$. Có $3$ giá trị."
          },
          {
            id: "d2q7", level: "vua", source: "mới",
            q: "Từ điểm $A$ nằm ngoài đường thẳng $d$, kẻ đường vuông góc $AH$ ($H \\in d$) và đường xiên $AM$ ($M \\in d$). Biết $AH = 3$ cm. Độ dài $AM$ có thể bằng",
            options: ["$2$ cm", "$3$ cm", "$2{,}5$ cm", "$4$ cm"],
            answer: 3,
            explain: "Đường xiên dài hơn đường vuông góc nên $AM > AH = 3$ cm. Chỉ có $4$ cm thỏa mãn."
          },
          {
            id: "d2q8", level: "vua", source: "SBT Bài 33 – BT 9.10 (biến đổi)",
            q: "Một tam giác có cạnh lớn nhất dài $5$ cm. Chu vi của tam giác đó có thể bằng",
            options: ["$9$ cm", "$10$ cm", "$13$ cm", "$16$ cm"],
            answer: 2,
            explain: "Gọi hai cạnh còn lại là $b, c$ ($b, c \\le 5$). Theo bất đẳng thức tam giác $b + c > 5$, nên chu vi $p > 10$; mặt khác $p \\le 5 + 5 + 5 = 15$. Chỉ có $13$ cm thỏa mãn (ví dụ tam giác có ba cạnh $5, 4, 4$ cm)."
          },
          {
            id: "d2q9", level: "kho", source: "SBT Bài 31 – BT 9.2 (biến đổi)",
            q: "Cho tam giác $ABC$ cân tại $A$. Lấy điểm $D$ thuộc cạnh $BC$ ($D$ khác $B$, $C$) và điểm $E$ thuộc tia đối của tia $CB$ ($E$ khác $C$). Khẳng định nào sau đây đúng?" +
              fig({ w: 310, h: 200, P: { A: [120, 25], B: [30, 170], C: [210, 170], D: [90, 170], E: [290, 170] },
                seg: [["A", "B"], ["A", "C"], ["B", "E"], ["A", "D"], ["A", "E"]], ticks: [["A", "B", 1], ["A", "C", 1]],
                lp: { D: [0, 18], C: [0, 18], E: [0, 18], B: [-8, 14] } }),
            options: ["$AB < AD < AE$", "$AD < AB < AE$", "$AE < AB < AD$", "$AD < AE < AB$"],
            answer: 1,
            explain: "Góc $\\widehat{B} = \\widehat{ACB}$ là góc ở đáy nên nhọn.<br>• $\\widehat{ADC} = 180^\\circ - \\widehat{ADB} = \\widehat{B} + \\widehat{BAD} > \\widehat{B} = \\widehat{ACD}$, nên trong tam giác $ADC$: $AC > AD$.<br>• $\\widehat{ACE} = 180^\\circ - \\widehat{ACB}$ là góc tù, nên trong tam giác $ACE$: $AE > AC$.<br>Vậy $AD < AB = AC < AE$."
          },
          {
            id: "d2q10", level: "kho", source: "SBT Bài 33 – BT 9.13a",
            q: "Cho tam giác $ABC$ và điểm $P$ nằm bên trong tam giác. Khẳng định nào sau đây đúng?",
            options: ["$PB + PC > AB + AC$", "$PB + PC = AB + AC$", "$PB + PC < BC$", "$PB + PC < AB + AC$"],
            answer: 3,
            explain: "Tia $BP$ cắt $AC$ tại $N$. Trong tam giác $PNC$: $PC < PN + NC$, nên $PB + PC < PB + PN + NC = BN + NC$. Trong tam giác $ABN$: $BN < AB + AN$, nên $BN + NC < AB + AN + NC = AB + AC$. Vậy $PB + PC < AB + AC$. (Còn $PB + PC > BC$ theo bất đẳng thức trong tam giác $PBC$.)"
          },
          {
            id: "d2q11", level: "kho", source: "SGK Luyện tập chung – BT 9.14 (đổi số)",
            q: "Cho hình vuông $ABCD$ có cạnh $6$ cm và $M$ là một điểm tùy ý trên cạnh $CD$. Khẳng định nào sau đây <b>luôn</b> đúng?",
            options: ["$AM < 6$ cm", "$AM = 6$ cm", "$AM \\ge 6$ cm", "$AM > 12$ cm"],
            answer: 2,
            explain: "$AD \\perp CD$ nên $AD$ là đường vuông góc kẻ từ $A$ đến đường thẳng $CD$. Nếu $M \\equiv D$ thì $AM = 6$ cm; nếu $M \\ne D$ thì $AM$ là đường xiên nên $AM > AD = 6$ cm. Vậy luôn có $AM \\ge 6$ cm."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SBT Bài 33 – BT 9.11, 9.12 (biến đổi)", maxPoints: 1.5,
            q: "Tam giác $ABC$ có $AB = 3$ cm, $BC = 8$ cm, $CA = b$ (cm) với $b$ là một số nguyên.<br>a) $b$ có thể nhận những giá trị nào?<br>b) Với $b$ lớn nhất tìm được ở câu a, hãy sắp xếp ba góc $A, B, C$ của tam giác theo thứ tự từ bé đến lớn.",
            modelAnswer: "a) Theo bất đẳng thức tam giác: $BC - AB < CA < BC + AB$, tức là $8 - 3 < b < 8 + 3$ hay $5 < b < 11$.<br>" +
              "Vì $b$ là số nguyên nên $b \\in \\{6; 7; 8; 9; 10\\}$.<br>" +
              "b) Với $b = 10$: $AB = 3$ cm, $BC = 8$ cm, $CA = 10$ cm nên $AB < BC < CA$.<br>" +
              "Góc đối diện với $AB$ là $\\widehat{C}$, với $BC$ là $\\widehat{A}$, với $CA$ là $\\widehat{B}$.<br>" +
              "Góc đối diện với cạnh lớn hơn là góc lớn hơn, nên $\\widehat{C} < \\widehat{A} < \\widehat{B}$.",
            rubric: [
              { pts: 0.5, text: "Viết đúng $5 < b < 11$." },
              { pts: 0.5, text: "Liệt kê đủ $b \\in \\{6; 7; 8; 9; 10\\}$." },
              { pts: 0.5, text: "Với $b = 10$, sắp xếp đúng $\\widehat{C} < \\widehat{A} < \\widehat{B}$ có nêu lí do." }
            ]
          },
          {
            id: "d2e2", level: "kho", source: "SBT Bài 31 – BT 9.4a (biến đổi)", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ có $AB < AC$. Gọi $M$ là trung điểm của $BC$. Trên tia đối của tia $MA$ lấy điểm $P$ sao cho $MP = MA$.<br>a) Chứng minh $\\Delta AMB = \\Delta PMC$.<br>b) So sánh $\\widehat{BAM}$ và $\\widehat{MAC}$." +
              fig({ w: 300, h: 300, P: { A: [110, 25], B: [40, 150], C: [270, 150], M: [155, 150], P: [200, 275] },
                seg: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "P"], ["C", "P"]], ticks: [["B", "M", 1], ["M", "C", 1], ["A", "M", 2], ["M", "P", 2]],
                lp: { M: [-6, 17], A: [0, -10], P: [0, 14] } }),
            modelAnswer: "a) Xét $\\Delta AMB$ và $\\Delta PMC$ có:<br>" +
              "• $MA = MP$ (giả thiết);<br>• $\\widehat{AMB} = \\widehat{PMC}$ (hai góc đối đỉnh);<br>• $MB = MC$ ($M$ là trung điểm của $BC$).<br>" +
              "Do đó $\\Delta AMB = \\Delta PMC$ (c.g.c).<br>" +
              "b) Từ câu a suy ra $PC = AB$ và $\\widehat{CPM} = \\widehat{BAM}$ (cạnh, góc tương ứng).<br>" +
              "Mà $AB < AC$ nên $PC < AC$.<br>" +
              "Trong tam giác $APC$: $PC < AC$ nên $\\widehat{PAC} < \\widehat{APC}$ (góc đối diện với cạnh nhỏ hơn là góc nhỏ hơn), tức là $\\widehat{MAC} < \\widehat{CPM} = \\widehat{BAM}$.<br>" +
              "Vậy $\\widehat{MAC} < \\widehat{BAM}$.",
            rubric: [
              { pts: 0.5, text: "a) Nêu đủ ba yếu tố và kết luận $\\Delta AMB = \\Delta PMC$ (c.g.c)." },
              { pts: 0.5, text: "b) Suy ra $PC = AB < AC$ và $\\widehat{CPM} = \\widehat{BAM}$." },
              { pts: 0.5, text: "b) Áp dụng quan hệ góc – cạnh đối diện trong tam giác $APC$, kết luận $\\widehat{MAC} < \\widehat{BAM}$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK Bài 31 – Định lí",
            q: "Trong một tam giác, cạnh đối diện với góc lớn hơn là",
            options: ["cạnh nhỏ hơn", "cạnh lớn hơn", "cạnh bằng cạnh đối diện với góc nhỏ hơn", "cạnh nhỏ nhất của tam giác"],
            answer: 1,
            explain: "Định lí (Bài 31): trong một tam giác, cạnh đối diện với góc lớn hơn là cạnh lớn hơn."
          },
          {
            id: "d3q2", level: "de", source: "mới",
            q: "Tam giác $ABC$ có $AB = 4$ cm, $AC = 9$ cm. Độ dài $BC$ có thể bằng",
            options: ["$4$ cm", "$5$ cm", "$13$ cm", "$10$ cm"],
            answer: 3,
            explain: "$9 - 4 < BC < 9 + 4$, tức $5 < BC < 13$. Chỉ có $10$ cm thỏa mãn."
          },
          {
            id: "d3q3", level: "de", source: "SGK Bài 32 – Khái niệm",
            q: "Quan sát hình vẽ ($AH \\perp d$). Đường vuông góc kẻ từ $A$ đến đường thẳng $d$ là" + FIG_XIEN,
            options: ["$AM$", "$AN$", "$AH$", "$HM$"],
            answer: 2,
            explain: "$AH \\perp d$ tại $H$ nên $AH$ là đường vuông góc kẻ từ $A$ đến $d$; $AM$, $AN$ là các đường xiên."
          },
          {
            id: "d3q4", level: "de", source: "mới",
            q: "Tam giác $ABC$ có $AB = 8$ cm, $BC = 5$ cm, $CA = 6$ cm. Sắp xếp ba góc theo thứ tự từ bé đến lớn, ta được",
            options: ["$\\widehat{A} < \\widehat{B} < \\widehat{C}$", "$\\widehat{C} < \\widehat{B} < \\widehat{A}$", "$\\widehat{B} < \\widehat{A} < \\widehat{C}$", "$\\widehat{A} < \\widehat{C} < \\widehat{B}$"],
            answer: 0,
            explain: "$BC < CA < AB$ ($5 < 6 < 8$). Góc đối diện lần lượt là $\\widehat{A}$, $\\widehat{B}$, $\\widehat{C}$. Vậy $\\widehat{A} < \\widehat{B} < \\widehat{C}$."
          },
          {
            id: "d3q5", level: "vua", source: "SBT Bài 33 – Ví dụ 2 (đổi số)",
            q: "Một tam giác cân có hai cạnh dài $6$ cm và $13$ cm. Độ dài cạnh đáy của tam giác đó là",
            options: ["$13$ cm", "$6$ cm hoặc $13$ cm", "$9{,}5$ cm", "$6$ cm"],
            answer: 3,
            explain: "Nếu cạnh đáy là $13$ cm thì hai cạnh bên $6$ cm: $6 + 6 = 12 < 13$, không tạo thành tam giác. Vậy hai cạnh bên dài $13$ cm và cạnh đáy dài $6$ cm (thỏa mãn vì $13 < 6 + 13$)."
          },
          {
            id: "d3q6", level: "vua", source: "mới",
            q: "Tam giác $ABC$ vuông tại $A$ có $\\widehat{B} = 35^\\circ$. Khẳng định nào sau đây đúng?",
            options: ["$AB < AC$", "$AB = AC$", "$AB > AC$", "$AB > BC$"],
            answer: 2,
            explain: "$\\widehat{C} = 90^\\circ - 35^\\circ = 55^\\circ > \\widehat{B}$. Cạnh đối diện $\\widehat{C}$ là $AB$, cạnh đối diện $\\widehat{B}$ là $AC$, nên $AB > AC$. ($BC$ là cạnh huyền, lớn nhất.)"
          },
          {
            id: "d3q7", level: "vua", source: "mới",
            q: "Tam giác $ABC$ vuông tại $A$ có $AB = 5$ cm, $AC = 12$ cm, $BC = 13$ cm. Khoảng cách từ điểm $B$ đến đường thẳng $AC$ bằng",
            options: ["$5$ cm", "$12$ cm", "$13$ cm", "$6{,}5$ cm"],
            answer: 0,
            explain: "$BA \\perp AC$ tại $A$ nên $BA$ là đường vuông góc kẻ từ $B$ đến $AC$. Khoảng cách cần tìm là $BA = 5$ cm."
          },
          {
            id: "d3q8", level: "vua", source: "mới",
            q: "Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
            options: ["$1{,}2$ cm, $2{,}5$ cm, $3{,}9$ cm", "$3{,}5$ cm, $4$ cm, $7$ cm", "$2$ cm, $3{,}5$ cm, $5{,}5$ cm", "$4$ cm, $4$ cm, $8$ cm"],
            answer: 1,
            explain: "$7 < 3{,}5 + 4 = 7{,}5$ nên bộ $3{,}5;\\ 4;\\ 7$ thỏa mãn. Các bộ khác: $3{,}9 > 1{,}2 + 2{,}5 = 3{,}7$; $5{,}5 = 2 + 3{,}5$; $8 = 4 + 4$ đều không thỏa mãn."
          },
          {
            id: "d3q9", level: "kho", source: "SGK tr.64 – Thử thách nhỏ",
            q: "Cho hình vẽ với $AH \\perp d$ và $M$ nằm giữa $H$ và $N$ (tức là $HM < HN$). Khẳng định nào sau đây đúng?" + FIG_XIEN,
            options: ["$AM > AN$", "$AM = AN$", "$AH > AM$", "$AM < AN$"],
            answer: 3,
            explain: "Tam giác $AHM$ vuông tại $H$ nên $\\widehat{AMH}$ nhọn, suy ra $\\widehat{AMN} = 180^\\circ - \\widehat{AMH}$ là góc tù. Trong tam giác $AMN$, góc tù $\\widehat{AMN}$ lớn nhất nên $AN$ (cạnh đối diện) là cạnh lớn nhất: $AM < AN$. Còn $AH < AM$ (đường vuông góc ngắn nhất)."
          },
          {
            id: "d3q10", level: "kho", source: "SBT Bài 33 – BT 9.13b",
            q: "Cho tam giác $ABC$ có chu vi $20$ cm và $M$ là một điểm nằm bên trong tam giác. Tổng $MA + MB + MC$ có thể bằng",
            options: ["$9$ cm", "$10$ cm", "$14$ cm", "$21$ cm"],
            answer: 2,
            explain: "Cộng các bất đẳng thức $MA + MB > AB$, $MB + MC > BC$, $MC + MA > CA$ được $2(MA + MB + MC) > 20$, nên $MA + MB + MC > 10$. Mặt khác $MB + MC < AB + AC$, $MC + MA < BA + BC$, $MA + MB < CA + CB$, cộng lại được $MA + MB + MC < 20$. Vậy tổng nằm giữa $10$ và $20$ cm: chỉ có $14$ cm thỏa mãn."
          },
          {
            id: "d3q11", level: "kho", source: "mới",
            q: "Cho tam giác $ABC$ có $AB < AC$. Tia phân giác của góc $A$ cắt $BC$ tại $D$. Khẳng định nào sau đây đúng?",
            options: ["$\\widehat{ADB} > \\widehat{ADC}$", "$\\widehat{ADB} < \\widehat{ADC}$", "$\\widehat{ADB} = \\widehat{ADC}$", "$\\widehat{ADB} = 90^\\circ$"],
            answer: 1,
            explain: "$AB < AC$ nên $\\widehat{C} < \\widehat{B}$. Gọi $\\widehat{BAD} = \\widehat{DAC} = x$. Trong tam giác $ABD$: $\\widehat{ADB} = 180^\\circ - \\widehat{B} - x$; trong tam giác $ADC$: $\\widehat{ADC} = 180^\\circ - \\widehat{C} - x$. Vì $\\widehat{B} > \\widehat{C}$ nên $\\widehat{ADB} < \\widehat{ADC}$."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SBT Bài 32 – BT 9.8 (biến đổi)", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ cân tại $A$ có ba góc nhọn. Kẻ $BH \\perp AC$ ($H \\in AC$) và $CK \\perp AB$ ($K \\in AB$). Chứng minh rằng:<br>a) $BH = CK$ (khoảng cách từ $B$ đến $AC$ bằng khoảng cách từ $C$ đến $AB$);<br>b) $BH < BC$." +
              fig({ P: { A: [150, 20], B: [60, 190], C: [240, 190], H: [200.6, 115.6], K: [99.4, 115.6] },
                seg: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "H"], ["C", "K"]], ticks: [["A", "B", 1], ["A", "C", 1]],
                right: [["B", "H", "C"], ["C", "K", "B"]], lp: { H: [12, -2], K: [-12, -2] } }),
            modelAnswer: "a) Xét hai tam giác vuông $BHC$ (vuông tại $H$) và $CKB$ (vuông tại $K$) có:<br>" +
              "• $BC$ là cạnh huyền chung;<br>• $\\widehat{HCB} = \\widehat{KBC}$ (hai góc ở đáy của tam giác cân $ABC$).<br>" +
              "Do đó $\\Delta BHC = \\Delta CKB$ (cạnh huyền – góc nhọn), suy ra $BH = CK$ (hai cạnh tương ứng).<br>" +
              "b) Vì $BH \\perp AC$ tại $H$ nên $BH$ là đường vuông góc, $BC$ là đường xiên kẻ từ $B$ đến đường thẳng $AC$ ($C \\ne H$).<br>" +
              "Do đó $BH < BC$ (đường vuông góc là đường ngắn nhất).",
            rubric: [
              { pts: 0.5, text: "a) Nêu đủ: cạnh huyền $BC$ chung, $\\widehat{HCB} = \\widehat{KBC}$ (góc ở đáy tam giác cân)." },
              { pts: 0.5, text: "a) Kết luận $\\Delta BHC = \\Delta CKB$ (cạnh huyền – góc nhọn) và suy ra $BH = CK$." },
              { pts: 0.5, text: "b) Chỉ ra $BH$ là đường vuông góc, $BC$ là đường xiên từ $B$ đến $AC$, kết luận $BH < BC$." }
            ]
          },
          {
            id: "d3e2", level: "kho", source: "SBT Bài 33 – BT 9.13a (biến đổi)", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ và điểm $M$ nằm bên trong tam giác. Tia $BM$ cắt cạnh $AC$ tại $N$. Chứng minh rằng:<br>a) $MB + MC < NB + NC$;<br>b) $MB + MC < AB + AC$." +
              fig({ w: 310, h: 215, P: { A: [130, 20], B: [30, 190], C: [280, 190], M: [140, 130], N: [198.8, 97.9] },
                seg: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "N"], ["M", "C"]],
                lp: { M: [-4, 16], N: [12, -4] } }),
            modelAnswer: "a) Trong tam giác $MNC$, theo bất đẳng thức tam giác: $MC < MN + NC$.<br>" +
              "Cộng $MB$ vào hai vế: $MB + MC < MB + MN + NC$.<br>" +
              "Vì $M$ nằm giữa $B$ và $N$ nên $MB + MN = NB$. Do đó $MB + MC < NB + NC$. (1)<br>" +
              "b) Trong tam giác $ABN$: $NB < AB + AN$.<br>" +
              "Cộng $NC$ vào hai vế: $NB + NC < AB + AN + NC = AB + AC$ (vì $N$ nằm giữa $A$ và $C$). (2)<br>" +
              "Từ (1) và (2) suy ra $MB + MC < AB + AC$.",
            rubric: [
              { pts: 0.5, text: "a) Áp dụng bất đẳng thức tam giác trong tam giác $MNC$: $MC < MN + NC$." },
              { pts: 0.25, text: "a) Cộng $MB$ và dùng $MB + MN = NB$ để kết luận." },
              { pts: 0.5, text: "b) Áp dụng bất đẳng thức tam giác trong tam giác $ABN$: $NB < AB + AN$, cộng $NC$." },
              { pts: 0.25, text: "b) Kết hợp (1), (2) kết luận $MB + MC < AB + AC$." }
            ]
          }
        ]
      }
    ]
  });
})();
