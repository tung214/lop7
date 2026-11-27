(function () {
  // ---------- Hình vẽ SVG (dùng currentColor để hợp chế độ sáng/tối) ----------
  // o = { w, h, P: {tên: [x, y]}, seg: [[a, b]], dash: [[a, b]], tick: [[a, b, số gạch]],
  //       right: [[đỉnh, a, b]], arc: [[đỉnh, a, b, số cung]], ang: [[đỉnh, a, b, "chữ", khoảng cách]],
  //       lab: ["A", ...], off: {A: [dx, dy]}, txt: [[x, y, "chữ"]] }
  function fig(o) {
    var W = o.w || 320, H = o.h || 200, P = o.P;
    var pt = function (n) { return typeof n === "string" ? P[n] : n; };
    var f = function (v) { return (+v).toFixed(1); };
    var unit = function (a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy); return [dx / l, dy / l]; };
    var line = function (a, b, extra) { return '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="currentColor" stroke-width="1.6"' + (extra || "") + '/>'; };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" style="max-width:' + (o.max || 320) + 'px;display:block;margin:6px auto" role="img" aria-label="Hình vẽ">';
    (o.dash || []).forEach(function (g) { s += line(pt(g[0]), pt(g[1]), ' stroke-dasharray="5 4"'); });
    (o.seg || []).forEach(function (g) { s += line(pt(g[0]), pt(g[1])); });
    (o.tick || []).forEach(function (g) {
      var a = pt(g[0]), b = pt(g[1]), n = g[2] || 1, d = unit(a, b), nr = [-d[1], d[0]];
      var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      for (var i = 0; i < n; i++) {
        var k = (i - (n - 1) / 2) * 4, c = [m[0] + d[0] * k, m[1] + d[1] * k];
        s += '<line x1="' + f(c[0] - nr[0] * 5) + '" y1="' + f(c[1] - nr[1] * 5) + '" x2="' + f(c[0] + nr[0] * 5) + '" y2="' + f(c[1] + nr[1] * 5) + '" stroke="currentColor" stroke-width="1.4"/>';
      }
    });
    (o.right || []).forEach(function (g) {
      var V = pt(g[0]), u = unit(V, pt(g[1])), v = unit(V, pt(g[2])), k = 9;
      s += '<polyline points="' + f(V[0] + u[0] * k) + ',' + f(V[1] + u[1] * k) + ' ' + f(V[0] + u[0] * k + v[0] * k) + ',' + f(V[1] + u[1] * k + v[1] * k) + ' ' + f(V[0] + v[0] * k) + ',' + f(V[1] + v[1] * k) + '" fill="none" stroke="currentColor" stroke-width="1.2"/>';
    });
    (o.arc || []).forEach(function (g) {
      var V = pt(g[0]), u = unit(V, pt(g[1])), v = unit(V, pt(g[2])), n = g[3] || 1;
      var sw = (u[0] * v[1] - u[1] * v[0]) > 0 ? 1 : 0;
      for (var i = 0; i < n; i++) {
        var r = 15 + i * 4;
        s += '<path d="M' + f(V[0] + u[0] * r) + ' ' + f(V[1] + u[1] * r) + ' A' + r + ' ' + r + ' 0 0 ' + sw + ' ' + f(V[0] + v[0] * r) + ' ' + f(V[1] + v[1] * r) + '" fill="none" stroke="#e5484d" stroke-width="1.3"/>';
      }
    });
    (o.ang || []).forEach(function (g) {
      var V = pt(g[0]), u = unit(V, pt(g[1])), v = unit(V, pt(g[2])), b = unit([0, 0], [u[0] + v[0], u[1] + v[1]]), r = g[4] || 26;
      s += '<text x="' + f(V[0] + b[0] * r) + '" y="' + f(V[1] + b[1] * r + 4) + '" font-size="12" text-anchor="middle" fill="#e5484d">' + g[3] + '</text>';
    });
    var names = o.lab || Object.keys(P), cx = 0, cy = 0;
    names.forEach(function (n) { cx += P[n][0]; cy += P[n][1]; });
    cx /= names.length; cy /= names.length;
    names.forEach(function (n) {
      var p = P[n], d = (o.off && o.off[n]) ? null : unit([cx, cy], p);
      var x = d ? p[0] + d[0] * 13 : p[0] + o.off[n][0], y = d ? p[1] + d[1] * 13 + 4 : p[1] + o.off[n][1];
      s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="2" fill="currentColor"/>';
      s += '<text x="' + f(x) + '" y="' + f(y) + '" font-size="14" font-style="italic" text-anchor="middle" fill="currentColor">' + n + '</text>';
    });
    (o.txt || []).forEach(function (t) { s += '<text x="' + t[0] + '" y="' + t[1] + '" font-size="13" font-style="italic" text-anchor="middle" fill="currentColor">' + t[2] + '</text>'; });
    return s + '</svg>';
  }
  // Chân đường vuông góc kẻ từ P xuống đường thẳng AB
  function foot(P, A, B) {
    var dx = B[0] - A[0], dy = B[1] - A[1], t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / (dx * dx + dy * dy);
    return [A[0] + t * dx, A[1] + t * dy];
  }


  // ----- tọa độ các hình có tính toán -----
  var rad = Math.PI / 180;
  // Đề 1 – tự luận 1: AB < AC, AD phân giác, AE = AB
  var a1A = [110, 25], a1B = [40, 170], a1C = [300, 170];
  var a1AB = Math.hypot(a1B[0] - a1A[0], a1B[1] - a1A[1]), a1AC = Math.hypot(a1C[0] - a1A[0], a1C[1] - a1A[1]);
  var a1k = a1AB / (a1AB + a1AC);
  var a1D = [a1B[0] + (a1C[0] - a1B[0]) * a1k, a1B[1] + (a1C[1] - a1B[1]) * a1k];
  var a1E = [a1A[0] + (a1C[0] - a1A[0]) * a1AB / a1AC, a1A[1] + (a1C[1] - a1A[1]) * a1AB / a1AC];
  // Đề 2 – tự luận 2: vuông tại A, BE phân giác, EH ⊥ BC, K = HE ∩ AB, F = BE ∩ KC
  var b2A = [40, 130], b2B = [40, 30], b2C = [220, 130];
  var b2half = Math.atan2(b2C[0] - b2B[0], b2C[1] - b2B[1]) / 2;
  var b2E = [40 + (b2A[1] - b2B[1]) * Math.tan(b2half), 130];
  var b2H = foot(b2E, b2B, b2C);
  var b2t = (40 - b2E[0]) / (b2H[0] - b2E[0]);
  var b2K = [40, b2E[1] + b2t * (b2H[1] - b2E[1])];
  var b2F = foot(b2B, b2K, b2C);
  // Đề 3 – tự luận 1: góc B = 60°, góc C = 40°, BD = BA, CE = CA
  var c1B = [105, 150], c1C = [215, 150], c1BC = 110;
  var c1AB = c1BC * Math.sin(40 * rad) / Math.sin(80 * rad), c1AC = c1BC * Math.sin(60 * rad) / Math.sin(80 * rad);
  var c1A = [c1B[0] + c1AB * Math.cos(60 * rad), c1B[1] - c1AB * Math.sin(60 * rad)];
  var c1D = [c1B[0] - c1AB, 150], c1E = [c1C[0] + c1AC, 150];

  registerLesson({
    id: "c9-on",
    chapter: 9,
    kind: "review",
    title: "Ôn tập chương IX",
    sgkPages: [59, 84],
    sbtPages: [47, 60],
    objectives: [
      "So sánh các góc, các cạnh của một tam giác dựa vào quan hệ giữa góc và cạnh đối diện",
      "Vận dụng quan hệ giữa đường vuông góc và đường xiên; khoảng cách từ một điểm đến một đường thẳng",
      "Vận dụng bất đẳng thức tam giác để kiểm tra bộ ba độ dài, tìm độ dài cạnh, chứng minh bất đẳng thức",
      "Vận dụng tính chất trọng tâm, giao điểm ba đường phân giác, ba đường trung trực, trực tâm của tam giác",
      "Trình bày lời giải tổng hợp có kết hợp tam giác bằng nhau, tam giác cân"
    ],

    theory: [
      {
        heading: "1. Quan hệ giữa góc và cạnh đối diện (Bài 31)",
        html: "<ul>" +
          "<li>Trong một tam giác, <b>góc đối diện với cạnh lớn hơn là góc lớn hơn</b>.</li>" +
          "<li>Ngược lại, <b>cạnh đối diện với góc lớn hơn là cạnh lớn hơn</b>.</li>" +
          "<li>Hai cạnh bằng nhau thì hai góc đối diện bằng nhau (tam giác cân) và ngược lại.</li>" +
          "<li>Trong tam giác tù (hoặc vuông), cạnh đối diện với góc tù (góc vuông) là cạnh lớn nhất. Trong tam giác vuông, cạnh huyền là cạnh lớn nhất.</li>" +
          "</ul>"
      },
      {
        heading: "2. Đường vuông góc và đường xiên (Bài 32)",
        html: "Từ điểm $A$ không nằm trên đường thẳng $d$, kẻ $AH \\perp d$ ($H \\in d$) và lấy $M \\in d$, $M \\ne H$." +
          "<ul><li>$AH$ là <b>đường vuông góc</b> kẻ từ $A$ đến $d$, $H$ là chân đường vuông góc; $AM$ là một <b>đường xiên</b>.</li>" +
          "<li>Trong các đường xiên và đường vuông góc kẻ từ một điểm nằm ngoài một đường thẳng đến đường thẳng đó, <b>đường vuông góc là đường ngắn nhất</b>: $AH < AM$.</li>" +
          "<li>Độ dài $AH$ gọi là <b>khoảng cách từ điểm $A$ đến đường thẳng $d$</b>.</li></ul>"
      },
      {
        heading: "3. Bất đẳng thức tam giác (Bài 33)",
        html: "<ul>" +
          "<li>Trong một tam giác, độ dài một cạnh bất kì luôn <b>nhỏ hơn tổng</b> và <b>lớn hơn hiệu</b> độ dài hai cạnh còn lại: $AB - AC < BC < AB + AC$.</li>" +
          "<li>Bộ ba độ dài $a \\le b \\le c$ là ba cạnh của một tam giác khi và chỉ khi $c < a + b$ (chỉ cần kiểm tra cạnh lớn nhất).</li>" +
          "<li>Hệ quả: mỗi cạnh của tam giác nhỏ hơn nửa chu vi.</li>" +
          "</ul>"
      },
      {
        heading: "4. Ba đường trung tuyến, ba đường phân giác (Bài 34)",
        html: "<ul>" +
          "<li>Ba đường trung tuyến của một tam giác cùng đi qua một điểm gọi là <b>trọng tâm</b> $G$. Với trung tuyến $AM$: $AG = \\frac{2}{3}AM$, $GM = \\frac{1}{3}AM$, $AG = 2GM$.</li>" +
          "<li>Ba đường phân giác của một tam giác cùng đi qua một điểm $I$; <b>điểm này cách đều ba cạnh</b> của tam giác.</li>" +
          "</ul>"
      },
      {
        heading: "5. Ba đường trung trực, ba đường cao (Bài 35)",
        html: "<ul>" +
          "<li>Ba đường trung trực của một tam giác cùng đi qua một điểm $O$; <b>điểm này cách đều ba đỉnh</b>: $OA = OB = OC$.</li>" +
          "<li>Ba đường cao của một tam giác cùng đi qua một điểm gọi là <b>trực tâm</b> $H$. Tam giác nhọn: $H$ nằm trong tam giác; tam giác vuông: $H$ trùng với đỉnh góc vuông; tam giác tù: $H$ nằm ngoài tam giác.</li>" +
          "<li>Trong tam giác cân tại $A$, đường trung tuyến xuất phát từ $A$ đồng thời là đường phân giác, đường cao và nằm trên đường trung trực của $BC$.</li>" +
          "</ul>"
      }
    ],

    skills: [
      "<b>So sánh góc ↔ cạnh</b>: xác định đúng cặp \"góc – cạnh đối diện\" (góc $A$ đối diện cạnh $BC$, …), rồi sắp thứ tự. Nếu cho hai góc, tính góc thứ ba bằng tổng ba góc $180^\\circ$ trước.",
      "<b>Kiểm tra bộ ba độ dài</b>: so sánh cạnh lớn nhất với tổng hai cạnh còn lại. <b>Tìm cạnh thứ ba</b>: hiệu $<$ cạnh $<$ tổng; với tam giác cân phải thử cả hai khả năng (cạnh đã biết là cạnh bên hay cạnh đáy).",
      "<b>Trọng tâm</b>: nhớ tỉ số $\\frac{2}{3}$ tính từ đỉnh; tổng $GA + GB + GC = \\frac{2}{3}$ tổng ba trung tuyến.",
      "<b>Góc tạo bởi hai phân giác</b>: $\\widehat{BIC} = 180^\\circ - \\frac{\\widehat{B} + \\widehat{C}}{2} = 90^\\circ + \\frac{\\widehat{A}}{2}$.",
      "<b>Chứng minh bất đẳng thức đoạn thẳng</b>: tìm một tam giác chứa các đoạn đó (thường phải dựng thêm điểm, ví dụ kéo dài trung tuyến $AM$ một đoạn $MD = MA$) rồi áp dụng bất đẳng thức tam giác; hoặc tìm góc tù/góc lớn hơn rồi dùng quan hệ góc – cạnh.",
      "<b>Chứng minh vuông góc</b>: dùng trực tâm (đường thẳng qua đỉnh và trực tâm vuông góc với cạnh đối diện) hoặc dùng đường trung trực (hai điểm cùng cách đều hai đầu đoạn thẳng).",
      "<b>Lỗi hay gặp</b>: nhầm cạnh đối diện; quên kiểm tra bất đẳng thức tam giác với tam giác cân; nhầm $AG = \\frac{1}{3}AM$; nhầm \"cách đều ba cạnh\" (phân giác) với \"cách đều ba đỉnh\" (trung trực)."
    ],

    examples: [
      {
        q: "Cho tam giác $ABC$ có $AB = 6$ cm, $BC = 9$ cm, $AC = 7$ cm. Sắp xếp các góc của tam giác theo thứ tự từ nhỏ đến lớn.",
        solution: "Góc đối diện cạnh $AB$ là $\\widehat{C}$, đối diện $AC$ là $\\widehat{B}$, đối diện $BC$ là $\\widehat{A}$.<br>" +
          "Vì $AB < AC < BC$ $(6 < 7 < 9)$ nên $\\widehat{C} < \\widehat{B} < \\widehat{A}$."
      },
      {
        q: "Một tam giác cân có hai cạnh dài $4$ cm và $9$ cm. Tính chu vi tam giác đó.",
        solution: "• Nếu cạnh bên là $4$ cm thì ba cạnh là $4; 4; 9$. Vì $4 + 4 = 8 < 9$ nên không thỏa mãn bất đẳng thức tam giác (loại).<br>" +
          "• Nếu cạnh bên là $9$ cm thì ba cạnh là $9; 9; 4$, thỏa mãn vì $9 < 9 + 4$.<br>" +
          "Vậy chu vi tam giác là $9 + 9 + 4 = 22$ (cm)."
      },
      {
        q: "(SGK BT 9.39) Cho tam giác $ABC$ có đường phân giác $AD$, $D$ nằm trên $BC$ sao cho $BD = 2DC$. Trên đường thẳng $AC$ lấy điểm $E$ sao cho $C$ là trung điểm của $AE$. Chứng minh tam giác $ABE$ cân tại $A$." +
          fig({ w: 300, h: 200, P: { A: [150, 22], B: [40, 172], E: [260, 172], C: [205, 97], D: [150, 122] },
            seg: [["A", "B"], ["A", "E"], ["B", "E"], ["B", "C"], ["A", "D"]],
            tick: [["A", "C", 1], ["C", "E", 1]], off: { D: [0, 20], C: [12, -2], A: [0, -8] } }),
        solution: "• Trong tam giác $ABE$, $BC$ là đường trung tuyến (vì $C$ là trung điểm của $AE$). Điểm $D$ nằm trên $BC$ và $BD = 2DC$ nên $BD = \\frac{2}{3}BC$, do đó $D$ là trọng tâm của tam giác $ABE$.<br>" +
          "• Suy ra đường thẳng $AD$ đi qua trung điểm $M$ của $BE$, tức $AM$ vừa là đường phân giác vừa là đường trung tuyến của tam giác $ABE$.<br>" +
          "• Trên tia đối của tia $MA$ lấy $N$ với $MN = MA$: $\\Delta AMB = \\Delta NME$ (c.g.c) nên $EN = AB$ và $\\widehat{MNE} = \\widehat{MAB} = \\widehat{MAE}$. Tam giác $AEN$ cân tại $E$: $EA = EN = AB$.<br>" +
          "Vậy tam giác $ABE$ cân tại $A$."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK Bài 31 (biến đổi)",
            q: "Tam giác $ABC$ có $AB = 5$ cm, $BC = 8$ cm, $AC = 6$ cm. Khẳng định nào sau đây đúng?",
            options: ["$\\widehat{B}$ là góc lớn nhất", "$\\widehat{C}$ là góc lớn nhất", "$\\widehat{A}$ là góc lớn nhất", "$\\widehat{A}$ là góc nhỏ nhất"],
            answer: 2,
            explain: "Cạnh lớn nhất là $BC = 8$ cm, góc đối diện với $BC$ là $\\widehat{A}$ nên $\\widehat{A}$ lớn nhất. (Góc nhỏ nhất là $\\widehat{C}$, đối diện cạnh $AB = 5$ cm.)"
          },
          {
            id: "d1q2", level: "de", source: "SBT Ôn tập chương IX – câu 2 (biến đổi)",
            q: "Bộ ba độ dài nào sau đây <b>không</b> là độ dài ba cạnh của một tam giác?",
            options: ["$4$ cm, $5$ cm, $6$ cm", "$3$ cm, $8$ cm, $5$ cm", "$6$ cm, $6$ cm, $11$ cm", "$7$ cm, $9$ cm, $3$ cm"],
            answer: 1,
            explain: "Với bộ $3; 5; 8$: cạnh lớn nhất $8 = 3 + 5$, không nhỏ hơn tổng hai cạnh kia nên không là ba cạnh của tam giác. Các bộ khác: $6 < 4 + 5$; $11 < 6 + 6$; $9 < 7 + 3$ đều thỏa mãn."
          },
          {
            id: "d1q3", level: "de", source: "SGK Bài 31 (biến đổi)",
            q: "Tam giác $ABC$ có $\\widehat{A} = 50^\\circ$, $\\widehat{B} = 70^\\circ$. Sắp xếp các cạnh theo thứ tự tăng dần, ta được",
            options: ["$BC < AB < AC$", "$AC < AB < BC$", "$AB < BC < AC$", "$BC < AC < AB$"],
            answer: 0,
            explain: "$\\widehat{C} = 180^\\circ - 50^\\circ - 70^\\circ = 60^\\circ$. Ta có $\\widehat{A} < \\widehat{C} < \\widehat{B}$, các cạnh đối diện tương ứng là $BC, AB, AC$. Vậy $BC < AB < AC$."
          },
          {
            id: "d1q4", level: "de", source: "SGK Bài 32 (biến đổi)",
            q: "Cho điểm $A$ không nằm trên đường thẳng $d$, $AH \\perp d$ tại $H$; $M, N$ là hai điểm khác $H$ trên $d$ (hình dưới). Khẳng định nào sau đây đúng?" +
              fig({ w: 300, h: 140, P: { A: [110, 25], H: [110, 110], M: [190, 110], N: [270, 110] },
                seg: [[[20, 110], [290, 110]], ["A", "H"], ["A", "M"], ["A", "N"]], right: [["H", "A", "M"]],
                off: { A: [0, -8], H: [0, 20], M: [0, 20], N: [0, 20] }, txt: [[30, 102, "d"]] }),
            options: ["$AM < AH$", "$AH = AN$", "$AN < AH$", "$AH < AM$"],
            answer: 3,
            explain: "$AH$ là đường vuông góc, $AM$ và $AN$ là các đường xiên kẻ từ $A$ đến $d$. Đường vuông góc là đường ngắn nhất nên $AH < AM$ và $AH < AN$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK Bài 34 (biến đổi)",
            q: "Cho $G$ là trọng tâm của tam giác $ABC$ với đường trung tuyến $AM = 12$ cm. Độ dài $AG$ là",
            options: ["$4$ cm", "$6$ cm", "$8$ cm", "$9$ cm"],
            answer: 2,
            explain: "$AG = \\frac{2}{3}AM = \\frac{2}{3} \\cdot 12 = 8$ (cm)."
          },
          {
            id: "d1q6", level: "vua", source: "SGK Bài 34 (biến đổi)",
            q: "Điểm nằm trong tam giác và cách đều ba cạnh của tam giác là giao điểm của",
            options: ["ba đường trung tuyến", "ba đường phân giác", "ba đường trung trực", "ba đường cao"],
            answer: 1,
            explain: "Giao điểm của ba đường phân giác của một tam giác cách đều ba cạnh của tam giác đó. (Giao điểm ba đường trung trực cách đều ba <b>đỉnh</b>.)"
          },
          {
            id: "d1q7", level: "vua", source: "SGK Bài 33 (biến đổi)",
            q: "Một tam giác cân có hai cạnh dài $3$ cm và $7$ cm. Chu vi của tam giác đó là",
            options: ["$13$ cm", "$20$ cm", "$10$ cm", "$17$ cm"],
            answer: 3,
            explain: "Nếu cạnh bên là $3$ cm: $3 + 3 = 6 < 7$, không tạo thành tam giác. Vậy cạnh bên là $7$ cm, cạnh đáy $3$ cm (thỏa mãn $7 < 7 + 3$). Chu vi: $7 + 7 + 3 = 17$ (cm)."
          },
          {
            id: "d1q8", level: "vua", source: "SGK Bài 33 (biến đổi)",
            q: "Tam giác $ABC$ có $AB = 3$ cm, $AC = 8$ cm và độ dài $BC$ (tính theo cm) là một số nguyên tố. Độ dài $BC$ là",
            options: ["$7$ cm", "$5$ cm", "$11$ cm", "$6$ cm"],
            answer: 0,
            explain: "Theo bất đẳng thức tam giác: $8 - 3 < BC < 8 + 3$, tức $5 < BC < 11$. Các số nguyên tố trong khoảng này chỉ có $7$. Vậy $BC = 7$ cm."
          },
          {
            id: "d1q9", level: "vua", source: "SGK Bài 35 (biến đổi)",
            q: "Trực tâm của tam giác $ABC$ vuông tại $A$ là",
            options: ["trung điểm của $BC$", "điểm $B$", "điểm $A$", "một điểm nằm bên trong tam giác"],
            answer: 2,
            explain: "$AB \\perp AC$ nên $AB$ là đường cao kẻ từ $B$, $AC$ là đường cao kẻ từ $C$. Hai đường cao này cắt nhau tại $A$, nên trực tâm là $A$."
          },
          {
            id: "d1q10", level: "kho", source: "SBT Ôn tập chương IX – câu 6 (biến đổi)",
            q: "Tam giác $ABC$ có $\\widehat{A} = 70^\\circ$. Hai tia phân giác của góc $B$ và góc $C$ cắt nhau tại $I$. Số đo $\\widehat{BIC}$ là",
            options: ["$110^\\circ$", "$125^\\circ$", "$135^\\circ$", "$140^\\circ$"],
            answer: 1,
            explain: "$\\widehat{B} + \\widehat{C} = 180^\\circ - 70^\\circ = 110^\\circ$, nên $\\widehat{IBC} + \\widehat{ICB} = 110^\\circ : 2 = 55^\\circ$. Trong tam giác $IBC$: $\\widehat{BIC} = 180^\\circ - 55^\\circ = 125^\\circ$."
          },
          {
            id: "d1q11", level: "kho", source: "SBT Ôn tập chương IX – câu 5 (biến đổi)",
            q: "Tam giác $ABC$ có $BC = 6$ cm, hai đường trung tuyến $BM$ và $CN$. Số nào sau đây có thể là tổng $BM + CN$?",
            options: ["$7$ cm", "$8$ cm", "$9$ cm", "$10$ cm"],
            answer: 3,
            explain: "Gọi $G$ là trọng tâm. Trong tam giác $GBC$: $GB + GC > BC$, tức $\\frac{2}{3}(BM + CN) > 6$, suy ra $BM + CN > 9$ cm. Chỉ có $10$ cm thỏa mãn."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "mới", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ có $AB < AC$. Tia phân giác của góc $A$ cắt cạnh $BC$ tại $D$. Trên cạnh $AC$ lấy điểm $E$ sao cho $AE = AB$.<br>a) So sánh $\\widehat{ABC}$ và $\\widehat{ACB}$.<br>b) Chứng minh $\\Delta ABD = \\Delta AED$, từ đó suy ra $DB = DE$." +
              fig({ w: 320, h: 195, P: { A: a1A, B: a1B, C: a1C, D: a1D, E: a1E },
                seg: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "D"], ["D", "E"]],
                tick: [["A", "B", 1], ["A", "E", 1]], arc: [["A", "B", "D", 1], ["A", "D", "E", 1]],
                off: { A: [0, -8], B: [-6, 16], C: [6, 16], D: [0, 20], E: [10, -4] } }),
            modelAnswer: "a) Trong tam giác $ABC$ có $AB < AC$ nên $\\widehat{ACB} < \\widehat{ABC}$ (góc đối diện với cạnh lớn hơn là góc lớn hơn).<br>" +
              "b) Xét $\\Delta ABD$ và $\\Delta AED$ có:<br>" +
              "• $AB = AE$ (giả thiết);<br>• $\\widehat{BAD} = \\widehat{EAD}$ ($AD$ là tia phân giác của góc $A$);<br>• $AD$ là cạnh chung.<br>" +
              "Do đó $\\Delta ABD = \\Delta AED$ (c.g.c).<br>Suy ra $DB = DE$ (hai cạnh tương ứng).",
            rubric: [
              { pts: 0.5, text: "a) Kết luận đúng $\\widehat{ACB} < \\widehat{ABC}$, nêu đúng lí do (quan hệ góc – cạnh đối diện)." },
              { pts: 0.75, text: "b) Nêu đủ ba yếu tố và kết luận $\\Delta ABD = \\Delta AED$ (c.g.c)." },
              { pts: 0.25, text: "b) Suy ra $DB = DE$ (cạnh tương ứng)." }
            ]
          },
          {
            id: "d1e2", level: "kho", source: "SGK Bài tập cuối chương IX – BT 9.38b", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ có đường trung tuyến $AM$. Trên tia đối của tia $MA$ lấy điểm $D$ sao cho $MD = MA$.<br>a) Chứng minh $\\Delta AMB = \\Delta DMC$, từ đó suy ra $CD = AB$.<br>b) Chứng minh $AM < \\frac{AB + AC}{2}$." +
              fig({ w: 300, h: 295, P: { A: [120, 25], B: [30, 150], C: [270, 150], M: [150, 150], D: [180, 275] },
                seg: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "D"], ["C", "D"]],
                tick: [["M", "B", 1], ["M", "C", 1], ["A", "M", 2], ["M", "D", 2]],
                off: { A: [0, -8], B: [-12, 4], C: [12, 4], M: [-12, 18], D: [0, 16] } }),
            modelAnswer: "a) Xét $\\Delta AMB$ và $\\Delta DMC$ có:<br>" +
              "• $MA = MD$ (giả thiết);<br>• $\\widehat{AMB} = \\widehat{DMC}$ (hai góc đối đỉnh);<br>• $MB = MC$ ($M$ là trung điểm của $BC$).<br>" +
              "Do đó $\\Delta AMB = \\Delta DMC$ (c.g.c). Suy ra $AB = DC$ (hai cạnh tương ứng).<br>" +
              "b) Trong tam giác $ACD$, theo bất đẳng thức tam giác: $AD < AC + CD$.<br>" +
              "Mà $AD = 2AM$ (vì $M$ là trung điểm của $AD$) và $CD = AB$ (câu a) nên $2AM < AC + AB$.<br>" +
              "Vậy $AM < \\frac{AB + AC}{2}$.",
            rubric: [
              { pts: 0.5, text: "a) Nêu đủ ba yếu tố, kết luận $\\Delta AMB = \\Delta DMC$ (c.g.c)." },
              { pts: 0.25, text: "a) Suy ra $CD = AB$." },
              { pts: 0.5, text: "b) Áp dụng bất đẳng thức tam giác trong $\\Delta ACD$: $AD < AC + CD$." },
              { pts: 0.25, text: "b) Thay $AD = 2AM$, $CD = AB$ và kết luận." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SBT Ôn tập chương IX – câu 1",
            q: "Tìm phát biểu <b>sai</b>. Trong một tam giác,",
            options: ["đối diện với cạnh lớn nhất là góc tù", "đối diện với góc lớn nhất là cạnh lớn nhất", "đối diện với cạnh nhỏ nhất là góc nhọn", "đối diện với góc tù (nếu có) là cạnh lớn nhất"],
            answer: 0,
            explain: "Tam giác nhọn (ví dụ tam giác đều) không có góc tù, nhưng vẫn có cạnh lớn nhất; góc đối diện cạnh đó là góc nhọn. Các phát biểu còn lại đúng (góc nhỏ nhất không thể tù hay vuông vì tam giác có ít nhất hai góc nhọn)."
          },
          {
            id: "d2q2", level: "de", source: "SGK Bài 31 (biến đổi)",
            q: "Tam giác $MNP$ vuông tại $M$. Cạnh lớn nhất của tam giác là",
            options: ["$MN$", "$MP$", "không xác định được", "$NP$"],
            answer: 3,
            explain: "Góc vuông $\\widehat{M}$ là góc lớn nhất, cạnh đối diện là cạnh huyền $NP$ nên $NP$ là cạnh lớn nhất."
          },
          {
            id: "d2q3", level: "de", source: "SGK Bài 33 (biến đổi)",
            q: "Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
            options: ["$2$ cm, $3$ cm, $6$ cm", "$4$ cm, $4$ cm, $8$ cm", "$5$ cm, $6$ cm, $10$ cm", "$1$ cm, $2$ cm, $3$ cm"],
            answer: 2,
            explain: "$10 < 5 + 6 = 11$ nên bộ $5; 6; 10$ thỏa mãn. Các bộ khác: $6 > 2 + 3$; $8 = 4 + 4$; $3 = 1 + 2$ đều không thỏa mãn."
          },
          {
            id: "d2q4", level: "de", source: "SGK Bài 34 (biến đổi)",
            q: "Cho $G$ là trọng tâm của tam giác $ABC$ với đường trung tuyến $BN$. Khẳng định nào sau đây đúng?",
            options: ["$BG = \\frac{1}{3}BN$", "$BG = 2GN$", "$GN = \\frac{2}{3}BN$", "$BN = 2BG$"],
            answer: 1,
            explain: "$BG = \\frac{2}{3}BN$, $GN = \\frac{1}{3}BN$ nên $BG = 2GN$."
          },
          {
            id: "d2q5", level: "vua", source: "SGK Bài 31 (biến đổi)",
            q: "Tam giác $ABC$ có $\\widehat{B} = 45^\\circ$, $\\widehat{C} = 75^\\circ$. Cạnh lớn nhất của tam giác là",
            options: ["$AB$", "$AC$", "$BC$", "không có (vì $AC = BC$)"],
            answer: 0,
            explain: "$\\widehat{A} = 180^\\circ - 45^\\circ - 75^\\circ = 60^\\circ$. Góc lớn nhất là $\\widehat{C} = 75^\\circ$, cạnh đối diện là $AB$. Vậy $AB$ là cạnh lớn nhất."
          },
          {
            id: "d2q6", level: "vua", source: "SGK Bài 35 (biến đổi)",
            q: "Gọi $O$ là giao điểm ba đường trung trực của tam giác $ABC$. Biết $OA = 5$ cm. Khi đó $OB + OC$ bằng",
            options: ["$5$ cm", "$15$ cm", "$2{,}5$ cm", "$10$ cm"],
            answer: 3,
            explain: "Giao điểm ba đường trung trực cách đều ba đỉnh: $OA = OB = OC = 5$ cm. Vậy $OB + OC = 10$ cm."
          },
          {
            id: "d2q7", level: "vua", source: "SBT Ôn tập chương IX – câu 3",
            q: "Tam giác cân có độ dài cạnh bên là $b$, độ dài cạnh đáy là $d$. Khi đó ta luôn có",
            options: ["$d > b$", "$d = 2b$", "$d < 2b$", "$d < \\frac{b}{2}$"],
            answer: 2,
            explain: "Theo bất đẳng thức tam giác: $d < b + b$, tức $d < 2b$. Các khẳng định khác không luôn đúng (ví dụ tam giác đều có $d = b$)."
          },
          {
            id: "d2q8", level: "vua", source: "SGK Bài 34 (biến đổi)",
            q: "Ba đường phân giác của tam giác $ABC$ cắt nhau tại $I$. Khoảng cách từ $I$ đến cạnh $AB$ bằng $3$ cm. Tổng khoảng cách từ $I$ đến hai cạnh $BC$ và $CA$ là",
            options: ["$3$ cm", "$6$ cm", "$9$ cm", "$1{,}5$ cm"],
            answer: 1,
            explain: "$I$ cách đều ba cạnh nên khoảng cách từ $I$ đến $BC$ và đến $CA$ đều bằng $3$ cm. Tổng là $6$ cm."
          },
          {
            id: "d2q9", level: "vua", source: "SGK Bài 35 (biến đổi)",
            q: "Trực tâm của một tam giác tù nằm ở đâu?",
            options: ["Bên ngoài tam giác", "Bên trong tam giác", "Trùng với đỉnh góc tù", "Là trung điểm của cạnh lớn nhất"],
            answer: 0,
            explain: "Với tam giác tù, hai đường cao kẻ từ hai đỉnh góc nhọn có chân nằm trên phần kéo dài của các cạnh, ba đường cao cắt nhau tại một điểm nằm bên ngoài tam giác."
          },
          {
            id: "d2q10", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có ba đường trung tuyến $AM = 9$ cm, $BN = 12$ cm, $CP = 15$ cm cắt nhau tại $G$. Tổng $GA + GB + GC$ bằng",
            options: ["$12$ cm", "$36$ cm", "$18$ cm", "$24$ cm"],
            answer: 3,
            explain: "$GA = \\frac{2}{3} \\cdot 9 = 6$, $GB = \\frac{2}{3} \\cdot 12 = 8$, $GC = \\frac{2}{3} \\cdot 15 = 10$ (cm). Tổng: $6 + 8 + 10 = 24$ (cm)."
          },
          {
            id: "d2q11", level: "kho", source: "SGK Bài tập cuối chương IX – BT 9.40 (biến đổi)",
            q: "Một sợi dây thép dài $1$ m được uốn gập tại hai điểm để tạo thành một tam giác cân có một cạnh dài $20$ cm. Khẳng định nào sau đây đúng?",
            options: ["Có hai cách: cạnh đáy $20$ cm hoặc cạnh bên $20$ cm", "Hai cạnh bên $20$ cm, cạnh đáy $60$ cm", "Cạnh đáy $20$ cm, hai cạnh bên mỗi cạnh $40$ cm", "Không uốn được tam giác như vậy"],
            answer: 2,
            explain: "$1$ m $= 100$ cm.<br>• Nếu cạnh bên $20$ cm thì đáy $= 100 - 40 = 60$ cm; nhưng $60 > 20 + 20$ nên không tạo thành tam giác.<br>• Nếu đáy $20$ cm thì mỗi cạnh bên $= (100 - 20) : 2 = 40$ cm; $20 < 40 + 40$ nên thỏa mãn.<br>Vậy chỉ có một cách: đáy $20$ cm, hai cạnh bên $40$ cm."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SGK Bài tập cuối chương IX – BT 9.36 (biến đổi)", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ vuông tại $A$. Lấy điểm $D$ nằm giữa $A$ và $B$, điểm $E$ nằm giữa $A$ và $C$.<br>a) Chứng minh $\\widehat{BDE}$ là góc tù, từ đó suy ra $DE < BE$.<br>b) Chứng minh $BE < BC$." +
              fig({ w: 320, h: 195, P: { A: [40, 170], B: [40, 30], C: [290, 170], D: [40, 95], E: [170, 170] },
                seg: [["A", "B"], ["A", "C"], ["B", "C"], ["D", "E"], ["B", "E"]], right: [["A", "B", "C"]],
                off: { A: [-10, 16], B: [-10, -4], C: [10, 16], D: [-12, 4], E: [0, 20] } }),
            modelAnswer: "a) Tam giác $ADE$ vuông tại $A$ nên $\\widehat{ADE}$ là góc nhọn. Vì $D$ nằm giữa $A$ và $B$ nên $\\widehat{BDE}$ và $\\widehat{ADE}$ là hai góc kề bù: $\\widehat{BDE} = 180^\\circ - \\widehat{ADE} > 90^\\circ$, tức $\\widehat{BDE}$ là góc tù.<br>" +
              "Trong tam giác $BDE$, cạnh $BE$ đối diện với góc tù nên là cạnh lớn nhất. Do đó $DE < BE$.<br>" +
              "b) Tương tự, tam giác $ABE$ vuông tại $A$ nên $\\widehat{AEB}$ nhọn; $\\widehat{BEC} = 180^\\circ - \\widehat{AEB} > 90^\\circ$ (hai góc kề bù) là góc tù.<br>" +
              "Trong tam giác $BEC$, cạnh $BC$ đối diện với góc tù nên $BE < BC$.",
            rubric: [
              { pts: 0.5, text: "a) Lập luận $\\widehat{ADE}$ nhọn, $\\widehat{BDE}$ kề bù với nó nên là góc tù." },
              { pts: 0.25, text: "a) Suy ra $DE < BE$ (cạnh đối diện góc tù là cạnh lớn nhất)." },
              { pts: 0.5, text: "b) Chứng minh $\\widehat{BEC}$ là góc tù." },
              { pts: 0.25, text: "b) Kết luận $BE < BC$." }
            ]
          },
          {
            id: "d2e2", level: "kho", source: "SBT Ôn tập chương IX – BT 9.25", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ vuông tại $A$. Đường phân giác của góc $B$ cắt cạnh $AC$ tại $E$. Kẻ $EH$ vuông góc với $BC$ ($H$ thuộc $BC$). Đường thẳng $HE$ cắt đường thẳng $AB$ tại $K$.<br>a) Chứng minh $EA = EH$ và $AE < EC$.<br>b) Chứng minh $BK = BC$." +
              fig({ w: 280, h: 255, max: 300, P: { A: b2A, B: b2B, C: b2C, E: b2E, H: b2H, K: b2K, F: b2F },
                seg: [["B", "K"], ["A", "C"], ["B", "C"], ["K", "H"], ["K", "C"], ["B", "E"]], dash: [["E", "F"]],
                right: [["A", "B", "C"], ["H", "E", "C"]], arc: [["B", "A", "E", 1], ["B", "E", "C", 1]],
                off: { A: [-12, 4], B: [-10, -4], C: [12, 4], E: [-4, 18], H: [8, -8], K: [-12, 8], F: [10, 14] } }),
            modelAnswer: "a) Xét hai tam giác vuông $BAE$ (vuông tại $A$) và $BHE$ (vuông tại $H$) có: $BE$ là cạnh huyền chung; $\\widehat{ABE} = \\widehat{HBE}$ ($BE$ là phân giác của góc $B$).<br>" +
              "Do đó $\\Delta BAE = \\Delta BHE$ (cạnh huyền – góc nhọn), suy ra $EA = EH$.<br>" +
              "Tam giác $EHC$ vuông tại $H$ có $EC$ là cạnh huyền nên $EH < EC$. Vậy $AE < EC$.<br>" +
              "b) Trong tam giác $BKC$: $CA \\perp BK$ (vì $\\widehat{BAC} = 90^\\circ$ và $K$ thuộc đường thẳng $AB$), $KH \\perp BC$. Hai đường cao $CA$ và $KH$ cắt nhau tại $E$ nên $E$ là trực tâm của tam giác $BKC$. Suy ra $BE \\perp KC$; gọi $F$ là giao điểm của $BE$ và $KC$.<br>" +
              "Xét hai tam giác vuông $BFK$ và $BFC$ (vuông tại $F$) có: $BF$ là cạnh chung; $\\widehat{FBK} = \\widehat{FBC}$ ($BE$ là phân giác của góc $B$).<br>" +
              "Do đó $\\Delta BFK = \\Delta BFC$ (cạnh góc vuông – góc nhọn kề), suy ra $BK = BC$.",
            rubric: [
              { pts: 0.5, text: "a) Chứng minh $\\Delta BAE = \\Delta BHE$ (cạnh huyền – góc nhọn), suy ra $EA = EH$." },
              { pts: 0.25, text: "a) $EH < EC$ (cạnh huyền lớn nhất trong tam giác vuông $EHC$), kết luận $AE < EC$." },
              { pts: 0.5, text: "b) Chỉ ra $E$ là trực tâm của tam giác $BKC$, suy ra $BE \\perp KC$." },
              { pts: 0.25, text: "b) Chứng minh $\\Delta BFK = \\Delta BFC$ và kết luận $BK = BC$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK Bài 31 (biến đổi)",
            q: "Tam giác $DEF$ có $DE = 7$ cm, $EF = 4$ cm, $DF = 9$ cm. Góc nhỏ nhất của tam giác là",
            options: ["$\\widehat{E}$", "$\\widehat{D}$", "$\\widehat{F}$", "không xác định được"],
            answer: 1,
            explain: "Cạnh nhỏ nhất là $EF = 4$ cm; góc đối diện với $EF$ là $\\widehat{D}$. Vậy $\\widehat{D}$ là góc nhỏ nhất."
          },
          {
            id: "d3q2", level: "de", source: "SBT Ôn tập chương IX – câu 4",
            q: "Với mọi tam giác, ta đều có",
            options: ["mỗi cạnh lớn hơn nửa chu vi", "mỗi cạnh lớn hơn hoặc bằng nửa chu vi", "mỗi cạnh bằng nửa chu vi", "mỗi cạnh nhỏ hơn nửa chu vi"],
            answer: 3,
            explain: "Với ba cạnh $a, b, c$: $a < b + c$ nên $a + a < a + b + c$, tức $a < \\frac{a + b + c}{2}$. Tương tự với $b$ và $c$."
          },
          {
            id: "d3q3", level: "de", source: "SGK Bài 35 (biến đổi)",
            q: "Điểm cách đều ba đỉnh của một tam giác là giao điểm của",
            options: ["ba đường trung trực", "ba đường trung tuyến", "ba đường phân giác", "ba đường cao"],
            answer: 0,
            explain: "Giao điểm của ba đường trung trực của một tam giác cách đều ba đỉnh của tam giác đó."
          },
          {
            id: "d3q4", level: "de", source: "SGK Bài 32 (biến đổi)",
            q: "Từ điểm $A$ nằm ngoài đường thẳng $d$, kẻ đường vuông góc $AH$ và hai đường xiên $AM$, $AN$ đến $d$. Biết ba đoạn thẳng này có độ dài $4$ cm, $5$ cm, $6$ cm. Khoảng cách từ $A$ đến đường thẳng $d$ là",
            options: ["$5$ cm", "$6$ cm", "$4$ cm", "$15$ cm"],
            answer: 2,
            explain: "Đường vuông góc ngắn hơn mọi đường xiên nên $AH = 4$ cm. Khoảng cách từ $A$ đến $d$ bằng $AH = 4$ cm."
          },
          {
            id: "d3q5", level: "vua", source: "SGK Bài 31 (biến đổi)",
            q: "Tam giác $ABC$ cân tại $A$ có $\\widehat{A} = 50^\\circ$. Khẳng định nào sau đây đúng?",
            options: ["$AB < BC$", "$AB > BC$", "$AB = BC$", "$AC < BC$"],
            answer: 1,
            explain: "$\\widehat{B} = \\widehat{C} = (180^\\circ - 50^\\circ) : 2 = 65^\\circ$. Ta có $\\widehat{C} > \\widehat{A}$ nên cạnh đối diện $AB$ lớn hơn cạnh đối diện $BC$: $AB > BC$ (và $AC = AB > BC$)."
          },
          {
            id: "d3q6", level: "vua", source: "SGK Bài 33 (biến đổi)",
            q: "Tam giác $ABC$ có $AB = 1$ cm, $BC = 6$ cm và độ dài $AC$ (tính theo cm) là một số nguyên. Tam giác $ABC$ là",
            options: ["tam giác đều", "tam giác cân tại $A$", "tam giác cân tại $B$", "tam giác cân tại $C$"],
            answer: 3,
            explain: "$6 - 1 < AC < 6 + 1$, tức $5 < AC < 7$, mà $AC$ nguyên nên $AC = 6$ cm $= BC$. Vậy tam giác $ABC$ cân tại $C$."
          },
          {
            id: "d3q7", level: "vua", source: "SGK Bài 34 (biến đổi)",
            q: "Cho $G$ là trọng tâm của tam giác $ABC$, $AM$ là đường trung tuyến và $GM = 3$ cm. Độ dài $AM$ là",
            options: ["$9$ cm", "$6$ cm", "$4{,}5$ cm", "$12$ cm"],
            answer: 0,
            explain: "$GM = \\frac{1}{3}AM$ nên $AM = 3 \\cdot GM = 9$ cm."
          },
          {
            id: "d3q8", level: "vua", source: "mới",
            q: "Tam giác $ABC$ cân tại $A$. Trọng tâm, trực tâm, giao điểm ba đường phân giác và giao điểm ba đường trung trực của tam giác cùng nằm trên",
            options: ["đường thẳng $BC$", "đường thẳng chứa đường trung tuyến kẻ từ $B$", "đường thẳng chứa đường trung tuyến kẻ từ $A$", "đường thẳng chứa đường phân giác của góc $B$"],
            answer: 2,
            explain: "Trong tam giác cân tại $A$, đường trung tuyến $AM$ đồng thời là đường phân giác của góc $A$, đường cao kẻ từ $A$ và nằm trên đường trung trực của $BC$. Cả bốn điểm đều nằm trên đường này."
          },
          {
            id: "d3q9", level: "vua", source: "SGK Bài 35 (biến đổi)",
            q: "Cho $H$ là trực tâm của tam giác nhọn $ABC$. Khẳng định nào sau đây đúng?",
            options: ["$HB = HC$", "$AH \\perp BC$", "$AH$ đi qua trung điểm của $BC$", "$H$ cách đều ba cạnh của tam giác"],
            answer: 1,
            explain: "Trực tâm là giao điểm ba đường cao, nên đường thẳng $AH$ chính là đường cao kẻ từ $A$: $AH \\perp BC$. Các khẳng định khác chỉ đúng với tam giác đặc biệt."
          },
          {
            id: "d3q10", level: "kho", source: "SBT Bài 35 – Ví dụ 2 (biến đổi)",
            q: "Cho tam giác nhọn $ABC$ có $\\widehat{BAC} = 65^\\circ$ và trực tâm $H$. Số đo $\\widehat{BHC}$ là",
            options: ["$65^\\circ$", "$125^\\circ$", "$130^\\circ$", "$115^\\circ$"],
            answer: 3,
            explain: "Gọi $BJ$, $CK$ là hai đường cao ($J \\in AC$, $K \\in AB$), cắt nhau tại $H$.<br>Tam giác $ABJ$ vuông tại $J$: $\\widehat{ABJ} = 90^\\circ - 65^\\circ = 25^\\circ$.<br>Tam giác $BKH$ vuông tại $K$: $\\widehat{BHK} = 90^\\circ - 25^\\circ = 65^\\circ$.<br>$\\widehat{BHC}$ kề bù với $\\widehat{BHK}$ nên $\\widehat{BHC} = 180^\\circ - 65^\\circ = 115^\\circ$."
          },
          {
            id: "d3q11", level: "kho", source: "SBT Ôn tập chương IX – BT 9.23 (biến đổi)",
            q: "Cho $D$ là một điểm nằm bên trong tam giác $ABC$ có $AB = 5$ cm, $AC = 7$ cm, $BC = 6$ cm. Số nào sau đây có thể là tổng $BD + DC$?",
            options: ["$5$ cm", "$12$ cm", "$11$ cm", "$13$ cm"],
            answer: 2,
            explain: "Trong tam giác $DBC$: $BD + DC > BC = 6$.<br>Gọi $E$ là giao điểm của tia $BD$ với $AC$: $AB + AC = AB + AE + EC > BE + EC = BD + DE + EC > BD + DC$, nên $BD + DC < 12$.<br>Vậy $6 < BD + DC < 12$, chỉ có $11$ cm thỏa mãn."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK Bài tập cuối chương IX – BT 9.37 (biến đổi)", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ có $\\widehat{B} = 60^\\circ$, $\\widehat{C} = 40^\\circ$. Trên đường thẳng $BC$ lấy điểm $D$ và điểm $E$ sao cho $B$ nằm giữa $D$ và $C$, $C$ nằm giữa $B$ và $E$, $BD = BA$, $CE = CA$.<br>a) Tính $\\widehat{ADE}$ và $\\widehat{AED}$.<br>b) So sánh $AD$ và $AE$." +
              fig({ w: 340, h: 175, max: 340, P: { A: c1A, B: c1B, C: c1C, D: c1D, E: c1E },
                seg: [["D", "E"], ["A", "B"], ["A", "C"], ["A", "D"], ["A", "E"]],
                tick: [["B", "D", 1], ["B", "A", 1], ["C", "A", 2], ["C", "E", 2]],
                off: { A: [0, -9], B: [0, 20], C: [0, 20], D: [0, 20], E: [0, 20] } }),
            modelAnswer: "a) $\\widehat{ABD}$ kề bù với $\\widehat{ABC}$ nên $\\widehat{ABD} = 180^\\circ - 60^\\circ = 120^\\circ$.<br>" +
              "Tam giác $ABD$ có $BA = BD$ nên cân tại $B$, do đó $\\widehat{ADB} = \\widehat{BAD} = (180^\\circ - 120^\\circ) : 2 = 30^\\circ$. Vậy $\\widehat{ADE} = 30^\\circ$.<br>" +
              "Tương tự, $\\widehat{ACE} = 180^\\circ - 40^\\circ = 140^\\circ$; tam giác $ACE$ cân tại $C$ nên $\\widehat{AEC} = (180^\\circ - 140^\\circ) : 2 = 20^\\circ$. Vậy $\\widehat{AED} = 20^\\circ$.<br>" +
              "b) Trong tam giác $ADE$ có $\\widehat{AED} < \\widehat{ADE}$ $(20^\\circ < 30^\\circ)$ nên $AD < AE$ (cạnh đối diện với góc lớn hơn là cạnh lớn hơn).",
            rubric: [
              { pts: 0.5, text: "a) Tính đúng $\\widehat{ABD} = 120^\\circ$ và $\\widehat{ADE} = 30^\\circ$ (có lí do tam giác cân)." },
              { pts: 0.5, text: "a) Tính đúng $\\widehat{ACE} = 140^\\circ$ và $\\widehat{AED} = 20^\\circ$." },
              { pts: 0.5, text: "b) So sánh đúng $AD < AE$, nêu lí do quan hệ góc – cạnh đối diện." }
            ]
          },
          {
            id: "d3e2", level: "kho", source: "mới", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ cân tại $A$. Hai đường trung tuyến $BM$ và $CN$ cắt nhau tại $G$.<br>a) Chứng minh $\\Delta ABM = \\Delta ACN$, từ đó suy ra $BM = CN$.<br>b) Chứng minh $GB = GC$ và $AG \\perp BC$." +
              fig({ w: 300, h: 210, P: { A: [150, 25], B: [40, 190], C: [260, 190], M: [205, 107.5], N: [95, 107.5], G: [150, 135] },
                seg: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "M"], ["C", "N"]], dash: [["A", "G"]],
                tick: [["A", "N", 1], ["N", "B", 1], ["A", "M", 1], ["M", "C", 1]],
                off: { A: [0, -9], G: [0, 22], M: [12, -2], N: [-12, -2], B: [-8, 16], C: [8, 16] } }),
            modelAnswer: "a) Vì $AB = AC$ và $M, N$ lần lượt là trung điểm của $AC, AB$ nên $AM = \\frac{AC}{2} = \\frac{AB}{2} = AN$.<br>" +
              "Xét $\\Delta ABM$ và $\\Delta ACN$ có: $AB = AC$ (giả thiết); $\\widehat{A}$ là góc chung; $AM = AN$ (chứng minh trên).<br>" +
              "Do đó $\\Delta ABM = \\Delta ACN$ (c.g.c), suy ra $BM = CN$ (hai cạnh tương ứng).<br>" +
              "b) $G$ là giao điểm của hai đường trung tuyến nên $G$ là trọng tâm của tam giác $ABC$. Do đó $GB = \\frac{2}{3}BM$, $GC = \\frac{2}{3}CN$. Mà $BM = CN$ nên $GB = GC$.<br>" +
              "Ta có $AB = AC$ nên $A$ nằm trên đường trung trực của $BC$; $GB = GC$ nên $G$ cũng nằm trên đường trung trực của $BC$.<br>" +
              "Hai điểm phân biệt $A, G$ cùng nằm trên đường trung trực của $BC$ nên $AG$ là đường trung trực của $BC$. Vậy $AG \\perp BC$.",
            rubric: [
              { pts: 0.5, text: "a) Chỉ ra $AM = AN$ và chứng minh $\\Delta ABM = \\Delta ACN$ (c.g.c)." },
              { pts: 0.25, text: "a) Suy ra $BM = CN$." },
              { pts: 0.25, text: "b) Dùng tính chất trọng tâm suy ra $GB = GC$." },
              { pts: 0.5, text: "b) Lập luận $A$, $G$ cùng nằm trên đường trung trực của $BC$, kết luận $AG \\perp BC$." }
            ]
          }
        ]
      }
    ]
  });
})();
