(function () {
  // Vẽ hình hình học bằng SVG (currentColor để hợp chế độ sáng/tối).
  // o = { w, h, P: {tên: [x, y]}, seg: [[a, b]], dash: [[a, b]] (nét đứt), hl: [[a, b]] (tô đỏ), ticks: [[a, b, số gạch]],
  //       right: [[a, đỉnh, b]] (kí hiệu góc vuông), arcs: [[a, đỉnh, b, số cung]], lp: {tên: [dx, dy]} (vị trí nhãn),
  //       nolab: [tên không ghi nhãn], dot: [tên điểm cần chấm đậm], txt: [["chữ", x, y, màu?]] }
  function fig(o) {
    var P = o.P, W = o.w || 300, H = o.h || 225;
    var f = function (v) { return (+v).toFixed(1); };
    var pt = function (k) { return Array.isArray(k) ? k : P[k]; };
    var unit = function (p, v) { var dx = p[0] - v[0], dy = p[1] - v[1], L = Math.hypot(dx, dy) || 1; return [dx / L, dy / L]; };
    var ln = function (a, b, col, w, da) {
      return '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + (col || 'currentColor') + '" stroke-width="' + (w || 1.6) + '" stroke-linecap="round"' + (da ? ' stroke-dasharray="5 4"' : '') + '/>';
    };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" style="max-width:320px;display:block;margin:6px auto" role="img" aria-label="Hình vẽ">';
    (o.seg || []).forEach(function (g) { s += ln(pt(g[0]), pt(g[1])); });
    (o.dash || []).forEach(function (g) { s += ln(pt(g[0]), pt(g[1]), null, 1.3, true); });
    (o.hl || []).forEach(function (g) { s += ln(pt(g[0]), pt(g[1]), '#e5484d', 2.2); });
    (o.ticks || []).forEach(function (t) {
      var a = pt(t[0]), b = pt(t[1]), n = t[2] || 1, u = unit(b, a), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      for (var k = 0; k < n; k++) {
        var off = (k - (n - 1) / 2) * 4, cx = mx + u[0] * off, cy = my + u[1] * off;
        s += ln([cx - u[1] * 5, cy + u[0] * 5], [cx + u[1] * 5, cy - u[0] * 5], null, 1.3);
      }
    });
    (o.right || []).forEach(function (r) {
      var v = pt(r[1]), u1 = unit(pt(r[0]), v), u2 = unit(pt(r[2]), v), d = 8;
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
    (o.dot || []).forEach(function (k) { var p = pt(k); s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="2.6" fill="currentColor"/>'; });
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

  // ---------- Tính toạ độ các điểm đặc biệt (để hình vẽ đúng giả thiết) ----------
  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  function foot(p, a, b) { // chân đường vuông góc kẻ từ p xuống đường thẳng ab
    var dx = b[0] - a[0], dy = b[1] - a[1], t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy);
    return [a[0] + t * dx, a[1] + t * dy];
  }
  function inter(p1, p2, p3, p4) { // giao điểm hai đường thẳng p1p2 và p3p4
    var d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
    var a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0];
    return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d];
  }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function centroid(a, b, c) { return [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3]; }
  function incenter(a, b, c) {
    var la = dist(b, c), lb = dist(c, a), lc = dist(a, b), s = la + lb + lc;
    return [(la * a[0] + lb * b[0] + lc * c[0]) / s, (la * a[1] + lb * b[1] + lc * c[1]) / s];
  }
  function orthocenter(a, b, c) { return inter(a, foot(a, b, c), b, foot(b, c, a)); }
  function circumcenter(a, b, c) {
    var m1 = mid(a, b), m2 = mid(b, c);
    return inter(m1, [m1[0] - (b[1] - a[1]), m1[1] + (b[0] - a[0])], m2, [m2[0] - (c[1] - b[1]), m2[1] + (c[0] - b[0])]);
  }

  // Hình lí thuyết: một tam giác nhọn không cân
  var tA = [110, 20], tB = [30, 190], tC = [280, 190];
  var tM = mid(tB, tC), tN = mid(tC, tA), tP = mid(tA, tB), tG = centroid(tA, tB, tC);
  var tI = incenter(tA, tB, tC), tO = circumcenter(tA, tB, tC), tH = orthocenter(tA, tB, tC);

  var FIG_G = fig({ P: { A: tA, B: tB, C: tC, M: tM, N: tN, P: tP, G: tG },
    seg: [["A", "B"], ["B", "C"], ["C", "A"], ["A", "M"], ["B", "N"], ["C", "P"]],
    ticks: [["B", "M", 1], ["M", "C", 1], ["C", "N", 2], ["N", "A", 2], ["A", "P", 3], ["P", "B", 3]],
    dot: ["G"], lp: { M: [0, 17], N: [10, -6], P: [-12, -4], G: [3, 17] } });

  var FIG_I = fig({ P: { A: tA, B: tB, C: tC, I: tI, H: foot(tI, tB, tC), K: foot(tI, tC, tA), L: foot(tI, tA, tB) },
    seg: [["A", "B"], ["B", "C"], ["C", "A"], ["A", "I"], ["B", "I"], ["C", "I"]],
    dash: [["I", "H"], ["I", "K"], ["I", "L"]],
    right: [["I", "H", "C"], ["I", "K", "C"], ["I", "L", "A"]], dot: ["I"],
    lp: { I: [12, -4], H: [0, 17], K: [10, -6], L: [-12, -2] } });

  var FIG_O = (function () {
    var m1 = mid(tB, tC), m2 = mid(tC, tA), m3 = mid(tA, tB);
    return fig({ P: { A: tA, B: tB, C: tC, O: tO, M: m1, N: m2, P: m3 },
      seg: [["A", "B"], ["B", "C"], ["C", "A"]],
      dash: [["O", "A"], ["O", "B"], ["O", "C"]],
      hl: [["O", "M"], ["O", "N"], ["O", "P"]],
      right: [["O", "M", "C"], ["O", "N", "C"], ["O", "P", "A"]],
      ticks: [["B", "M", 1], ["M", "C", 1], ["C", "N", 2], ["N", "A", 2], ["A", "P", 3], ["P", "B", 3]],
      dot: ["O"], nolab: ["M", "N", "P"], lp: { O: [-2, -12] } });
  })();

  var FIG_H = (function () {
    var I = foot(tA, tB, tC), J = foot(tB, tC, tA), K = foot(tC, tA, tB);
    return fig({ P: { A: tA, B: tB, C: tC, I: I, J: J, K: K, H: tH },
      seg: [["A", "B"], ["B", "C"], ["C", "A"], ["A", "I"], ["B", "J"], ["C", "K"]],
      right: [["A", "I", "C"], ["B", "J", "C"], ["C", "K", "A"]], dot: ["H"],
      lp: { I: [0, 17], J: [10, -6], K: [-12, -2], H: [12, 4] } });
  })();

  // Đề 1 – Tự luận 2: tam giác nhọn có góc A = 60°, hai đường cao BD, CE cắt nhau tại H
  var e12 = (function () {
    var A = [120, 20], B = [30, 190], C = [226.7, 190];
    var D = foot(B, C, A), E = foot(C, A, B), H = inter(B, D, C, E), F = inter(A, H, B, C);
    return fig({ P: { A: A, B: B, C: C, D: D, E: E, H: H, F: F },
      seg: [["A", "B"], ["B", "C"], ["C", "A"], ["B", "D"], ["C", "E"]], dash: [["A", "F"]],
      right: [["B", "D", "C"], ["C", "E", "A"]], arcs: [["B", "A", "C", 1]],
      lp: { D: [11, -4], E: [-12, -2], H: [14, 2], F: [0, 17] }, txt: [["60°", 137, 80, "#e5484d"]] });
  })();

  // Đề 2 – Tự luận 1: trọng tâm G, D đối xứng với G qua M
  var e21 = (function () {
    var A = [110, 20], B = [30, 150], C = [270, 150], M = mid(B, C), G = centroid(A, B, C), D = [2 * M[0] - G[0], 2 * M[1] - G[1]];
    return fig({ w: 300, h: 215, P: { A: A, B: B, C: C, M: M, G: G, D: D },
      seg: [["A", "B"], ["B", "C"], ["C", "A"], ["A", "D"], ["B", "D"], ["C", "G"]],
      ticks: [["B", "M", 1], ["M", "C", 1], ["G", "M", 2], ["M", "D", 2]], dot: ["G"],
      lp: { M: [12, -6], G: [-11, -2], D: [0, 15] } });
  })();

  // Đề 2 – Tự luận 2: tam giác nhọn có góc A = 45°, đường cao BD và AI cắt nhau tại H
  var e22 = (function () {
    var A = [30, 190], B = [170, 50], C = [280, 190], D = foot(B, A, C), I = foot(A, B, C), H = inter(A, I, B, D);
    return fig({ P: { A: A, B: B, C: C, D: D, I: I, H: H },
      seg: [["A", "B"], ["B", "C"], ["C", "A"], ["B", "D"], ["A", "I"]],
      right: [["B", "D", "C"], ["A", "I", "C"]], arcs: [["C", "A", "B", 1]],
      lp: { D: [0, 17], I: [11, -4], H: [10, 13] }, txt: [["45°", 66, 180, "#e5484d"]] });
  })();

  // Đề 3 – Tự luận 1: tam giác cân tại A, I là giao điểm ba đường phân giác
  var e31 = (function () {
    var A = [150, 20], B = [60, 190], C = [240, 190], I = incenter(A, B, C), M = [150, 190];
    return fig({ P: { A: A, B: B, C: C, I: I, M: M },
      seg: [["A", "B"], ["B", "C"], ["C", "A"], ["A", "M"], ["B", "I"], ["C", "I"]],
      ticks: [["A", "B", 1], ["A", "C", 1]], arcs: [["B", "A", "M", 1], ["M", "A", "C", 1]], dot: ["I"],
      lp: { I: [12, -2], M: [0, 17] } });
  })();

  // Đề 3 – Tự luận 2: tam giác ABC vuông tại A, D trên tia đối của tia CB
  var e32 = (function () {
    var B = [20, 150], C = [200, 150], k = 180 * Math.cos(Math.PI / 6);
    var A = [B[0] + k * Math.cos(Math.PI / 6), B[1] - k * Math.sin(Math.PI / 6)];
    var D = [228, 150], E = inter(B, A, D, [228, 0]), F = inter(A, C, D, [228, 0]);
    return fig({ w: 290, h: 215, P: { A: A, B: B, C: C, D: D, E: E, F: F },
      seg: [["B", "D"], ["B", "E"], ["A", "F"], ["E", "F"], ["B", "F"]], dash: [["E", "C"]],
      right: [["B", "A", "C"], ["C", "D", "E"]],
      lp: { A: [-6, -13], C: [-4, 15], D: [10, 13], E: [12, 0], F: [12, 4], B: [-10, 6] } });
  })();

  registerLesson({
    id: "c9-lt2",
    chapter: 9,
    kind: "review",
    title: "Luyện tập chung (Bài 34–35)",
    sgkPages: [82, 83],
    sbtPages: [53, 58],
    objectives: [
      "Vận dụng tính chất trọng tâm ($AG = \\frac{2}{3}AM$) để tính độ dài đoạn thẳng",
      "Vận dụng tính chất giao điểm ba đường phân giác (cách đều ba cạnh) và giao điểm ba đường trung trực (cách đều ba đỉnh)",
      "Nhận biết trực tâm, vận dụng tính chất đường cao để chứng minh hai đường thẳng vuông góc, tính góc",
      "Chứng minh tam giác cân khi một đường trung tuyến đồng thời là đường cao hoặc đường phân giác"
    ],

    theory: [
      {
        heading: "1. Ba đường trung tuyến – trọng tâm",
        html: "<ul><li>Đoạn thẳng nối đỉnh $A$ với trung điểm $M$ của cạnh $BC$ là <b>đường trung tuyến</b> xuất phát từ $A$.</li>" +
          "<li>Ba đường trung tuyến của tam giác cùng đi qua một điểm $G$ gọi là <b>trọng tâm</b>, và $$\\frac{GA}{MA} = \\frac{GB}{NB} = \\frac{GC}{PC} = \\frac{2}{3}.$$</li>" +
          "<li>Từ đó: $GA = 2GM$, $GM = \\frac{1}{3}AM$ (tương tự với $GB, GN$ và $GC, GP$).</li></ul>" + FIG_G
      },
      {
        heading: "2. Ba đường phân giác",
        html: "<ul><li>Tia phân giác của góc $A$ cắt $BC$ tại $D$ thì đoạn $AD$ là <b>đường phân giác</b> xuất phát từ $A$.</li>" +
          "<li>Ba đường phân giác của tam giác cùng đi qua một điểm $I$; điểm này <b>cách đều ba cạnh</b> của tam giác: $IH = IK = IL$.</li></ul>" + FIG_I
      },
      {
        heading: "3. Ba đường trung trực",
        html: "<ul><li>Đường trung trực của mỗi cạnh gọi là một đường trung trực của tam giác.</li>" +
          "<li>Ba đường trung trực của tam giác cùng đi qua một điểm $O$; điểm này <b>cách đều ba đỉnh</b>: $OA = OB = OC$.</li>" +
          "<li>Với tam giác vuông, giao điểm ba đường trung trực là <b>trung điểm của cạnh huyền</b>.</li></ul>" + FIG_O
      },
      {
        heading: "4. Ba đường cao – trực tâm",
        html: "<ul><li>Đoạn thẳng kẻ từ $A$ vuông góc với đường thẳng $BC$ là <b>đường cao</b> xuất phát từ $A$.</li>" +
          "<li>Ba đường cao của tam giác cùng đi qua một điểm $H$ gọi là <b>trực tâm</b>.</li>" +
          "<li>Tam giác nhọn: trực tâm nằm bên trong; tam giác vuông: trực tâm là đỉnh góc vuông; tam giác tù: trực tâm nằm bên ngoài tam giác.</li></ul>" + FIG_H
      },
      {
        heading: "5. Trong tam giác cân, tam giác đều",
        html: "<ul><li>Trong tam giác cân tại $A$, đường trung tuyến xuất phát từ $A$ đồng thời là đường cao, đường phân giác và nằm trên đường trung trực của $BC$.</li>" +
          "<li>Ngược lại, nếu tam giác có một đường trung tuyến đồng thời là đường cao (hoặc đường phân giác) thì tam giác đó cân.</li>" +
          "<li>Trong tam giác đều, trọng tâm, trực tâm, giao điểm ba đường phân giác và giao điểm ba đường trung trực trùng nhau.</li></ul>"
      }
    ],

    skills: [
      "<b>Tính độ dài với trọng tâm</b>: nhớ ba tỉ số $AG = \\frac{2}{3}AM$, $GM = \\frac{1}{3}AM$, $AG = 2GM$. Xác định đúng $G$ nằm trên trung tuyến nào và đoạn nào là cả trung tuyến.",
      "<b>Phân biệt hai “điểm cách đều”</b>: giao điểm ba đường <b>phân giác</b> cách đều ba <b>cạnh</b>; giao điểm ba đường <b>trung trực</b> cách đều ba <b>đỉnh</b>.",
      "<b>Có hai đường cao cắt nhau tại $H$</b> thì $H$ là trực tâm, nên đường thẳng nối đỉnh còn lại với $H$ vuông góc với cạnh đối diện. Đây là cách nhanh để chứng minh hai đường thẳng vuông góc.",
      "<b>Tính góc tạo bởi các đường đặc biệt</b>: với $I$ là giao điểm ba đường phân giác, $\\widehat{BIC} = 90^\\circ + \\frac{\\widehat{A}}{2}$; với $H$ là trực tâm của tam giác nhọn, $\\widehat{BHC} = 180^\\circ - \\widehat{A}$. Nên trình bày lại cách tính, không chỉ dùng công thức.",
      "<b>Chứng minh tam giác cân</b> khi trung tuyến $AM$ đồng thời là đường cao: xét $\\Delta AMB$ và $\\Delta AMC$ (c.g.c). Khi trung tuyến đồng thời là phân giác: kéo dài $AM$ một đoạn $ME = AM$ rồi chứng minh như SGK tr.82 – Ví dụ 1.",
      "<b>Lỗi hay gặp</b>: nhầm $AG = \\frac{1}{3}AM$; nhầm trọng tâm với giao điểm ba đường phân giác; quên rằng trực tâm của tam giác tù nằm ngoài tam giác."
    ],

    examples: [
      {
        q: "Cho tam giác $ABC$ có trọng tâm $G$, $M$ là trung điểm của $BC$, $N$ là trung điểm của $AC$. Biết $AM = 12$ cm và $BG = 6$ cm. Tính $AG$, $GM$ và $BN$.",
        solution: "$G$ là trọng tâm nên $AG = \\frac{2}{3}AM = \\frac{2}{3} \\cdot 12 = 8$ (cm), $GM = AM - AG = 12 - 8 = 4$ (cm).<br>" +
          "Tương tự $BG = \\frac{2}{3}BN$ nên $BN = 6 : \\frac{2}{3} = 9$ (cm)."
      },
      {
        q: "Cho tam giác $ABC$ có $\\widehat{A} = 80^\\circ$, $I$ là giao điểm ba đường phân giác. Tính $\\widehat{BIC}$.",
        solution: "Ta có $\\widehat{ABC} + \\widehat{ACB} = 180^\\circ - 80^\\circ = 100^\\circ$.<br>" +
          "$BI, CI$ là các tia phân giác nên $\\widehat{IBC} + \\widehat{ICB} = \\frac{1}{2}(\\widehat{ABC} + \\widehat{ACB}) = 50^\\circ$.<br>" +
          "Trong tam giác $IBC$: $\\widehat{BIC} = 180^\\circ - 50^\\circ = 130^\\circ$."
      },
      {
        q: "Cho tam giác nhọn $ABC$ có ba đường cao $AI, BJ, CK$ cắt nhau tại trực tâm $H$. Chứng minh $\\widehat{BHC} = 180^\\circ - \\widehat{BAC}$." + FIG_H,
        solution: "Tam giác $AKH$ vuông tại $K$ nên $\\widehat{KHA} + \\widehat{KAH} = 90^\\circ$; tam giác $AJH$ vuông tại $J$ nên $\\widehat{JHA} + \\widehat{JAH} = 90^\\circ$.<br>" +
          "Cộng lại: $(\\widehat{KHA} + \\widehat{JHA}) + (\\widehat{KAH} + \\widehat{JAH}) = 180^\\circ$, hay $\\widehat{KHJ} + \\widehat{BAC} = 180^\\circ$.<br>" +
          "Mà $\\widehat{BHC} = \\widehat{KHJ}$ (hai góc đối đỉnh) nên $\\widehat{BHC} = 180^\\circ - \\widehat{BAC}$. (SBT Bài 35 – Ví dụ 2)"
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "mới",
            q: "Cho tam giác $ABC$ có đường trung tuyến $AM = 9$ cm và trọng tâm $G$. Độ dài $AG$ là",
            options: ["$3$ cm", "$6$ cm", "$4{,}5$ cm", "$9$ cm"],
            answer: 1,
            explain: "$AG = \\frac{2}{3}AM = \\frac{2}{3} \\cdot 9 = 6$ (cm)."
          },
          {
            id: "d1q2", level: "de", source: "mới",
            q: "Giao điểm ba đường phân giác của một tam giác",
            options: ["cách đều ba đỉnh của tam giác", "là trung điểm của một cạnh", "cách đều ba cạnh của tam giác", "luôn nằm ngoài tam giác"],
            answer: 2,
            explain: "Ba đường phân giác của tam giác đồng quy tại một điểm cách đều ba cạnh của tam giác (và điểm đó luôn nằm trong tam giác). Điểm cách đều ba đỉnh là giao điểm ba đường trung trực."
          },
          {
            id: "d1q3", level: "de", source: "mới",
            q: "Trực tâm của một tam giác là giao điểm của ba đường",
            options: ["cao", "trung tuyến", "phân giác", "trung trực"],
            answer: 0,
            explain: "Ba đường cao của tam giác đồng quy tại một điểm gọi là trực tâm. Giao điểm ba đường trung tuyến là trọng tâm."
          },
          {
            id: "d1q4", level: "de", source: "mới",
            q: "Cho tam giác $ABC$ vuông tại $A$. Trực tâm của tam giác $ABC$ là",
            options: ["trung điểm của $BC$", "điểm $B$", "điểm $C$", "điểm $A$"],
            answer: 3,
            explain: "$AB \\perp AC$ nên $BA$ là đường cao xuất phát từ $B$, $CA$ là đường cao xuất phát từ $C$. Hai đường cao này cắt nhau tại $A$, nên trực tâm là $A$."
          },
          {
            id: "d1q5", level: "vua", source: "mới",
            q: "Cho tam giác $ABC$ có trọng tâm $G$, $M$ là trung điểm của $BC$. Biết $GM = 2{,}5$ cm. Độ dài đường trung tuyến $AM$ là",
            options: ["$5$ cm", "$2{,}5$ cm", "$7{,}5$ cm", "$10$ cm"],
            answer: 2,
            explain: "$GM = \\frac{1}{3}AM$ nên $AM = 3 \\cdot GM = 3 \\cdot 2{,}5 = 7{,}5$ (cm)."
          },
          {
            id: "d1q6", level: "vua", source: "mới",
            q: "Gọi $O$ là giao điểm ba đường trung trực của tam giác $ABC$. Biết $OA = 5$ cm. Khi đó $OB + OC$ bằng",
            options: ["$10$ cm", "$5$ cm", "$15$ cm", "$2{,}5$ cm"],
            answer: 0,
            explain: "Giao điểm ba đường trung trực cách đều ba đỉnh: $OA = OB = OC = 5$ cm. Vậy $OB + OC = 10$ cm."
          },
          {
            id: "d1q7", level: "vua", source: "mới",
            q: "Cho tam giác $ABC$ có $\\widehat{A} = 70^\\circ$, $I$ là giao điểm ba đường phân giác. Số đo $\\widehat{BIC}$ là",
            options: ["$110^\\circ$", "$140^\\circ$", "$55^\\circ$", "$125^\\circ$"],
            answer: 3,
            explain: "$\\widehat{ABC} + \\widehat{ACB} = 180^\\circ - 70^\\circ = 110^\\circ$, nên $\\widehat{IBC} + \\widehat{ICB} = 110^\\circ : 2 = 55^\\circ$. Trong tam giác $IBC$: $\\widehat{BIC} = 180^\\circ - 55^\\circ = 125^\\circ$."
          },
          {
            id: "d1q8", level: "vua", source: "SBT Bài 34 – Kiến thức cần nhớ",
            q: "Cho $I$ là giao điểm ba đường phân giác của tam giác $ABC$. Kẻ $IK \\perp AB$ ($K \\in AB$), $IH \\perp BC$ ($H \\in BC$). Biết $IK = 3$ cm. Độ dài $IH$ là",
            options: ["$1{,}5$ cm", "$3$ cm", "$6$ cm", "chưa xác định được"],
            answer: 1,
            explain: "Giao điểm ba đường phân giác cách đều ba cạnh của tam giác, nên khoảng cách từ $I$ đến $BC$ bằng khoảng cách từ $I$ đến $AB$: $IH = IK = 3$ cm."
          },
          {
            id: "d1q9", level: "kho", source: "SBT Bài 35 – Ví dụ 1",
            q: "Cho tam giác $ABC$ vuông tại $A$ có $BC = 10$ cm. Gọi $O$ là giao điểm ba đường trung trực của tam giác. Độ dài $OA$ là",
            options: ["$5$ cm", "$10$ cm", "$\\frac{10}{3}$ cm", "$20$ cm"],
            answer: 0,
            explain: "Ba đường trung trực của tam giác vuông đồng quy tại trung điểm của cạnh huyền, nên $O$ là trung điểm của $BC$. Điểm $O$ cách đều ba đỉnh nên $OA = OB = \\frac{BC}{2} = 5$ cm."
          },
          {
            id: "d1q10", level: "kho", source: "SBT Bài 35 – Ví dụ 2",
            q: "Cho tam giác nhọn $ABC$ có $\\widehat{BAC} = 65^\\circ$ và trực tâm $H$. Số đo $\\widehat{BHC}$ là",
            options: ["$65^\\circ$", "$130^\\circ$", "$115^\\circ$", "$25^\\circ$"],
            answer: 2,
            explain: "Gọi $BJ, CK$ là hai đường cao. Từ hai tam giác vuông $AKH$ và $AJH$: $\\widehat{KHA} + \\widehat{KAH} = 90^\\circ$, $\\widehat{JHA} + \\widehat{JAH} = 90^\\circ$, nên $\\widehat{KHJ} + \\widehat{BAC} = 180^\\circ$. Mà $\\widehat{BHC} = \\widehat{KHJ}$ (đối đỉnh) nên $\\widehat{BHC} = 180^\\circ - 65^\\circ = 115^\\circ$."
          },
          {
            id: "d1q11", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có hai đường trung tuyến $BN = 12$ cm và $CP = 9$ cm cắt nhau tại $G$. Tổng $GB + GC$ bằng",
            options: ["$21$ cm", "$14$ cm", "$7$ cm", "$10{,}5$ cm"],
            answer: 1,
            explain: "$G$ là giao điểm của hai đường trung tuyến nên là trọng tâm. $GB = \\frac{2}{3} \\cdot 12 = 8$ (cm), $GC = \\frac{2}{3} \\cdot 9 = 6$ (cm). Vậy $GB + GC = 14$ cm."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK Luyện tập chung – BT 9.31", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ có $M$ là trung điểm của $BC$ và đường trung tuyến $AM$ đồng thời là đường cao ($AM \\perp BC$). Chứng minh rằng tam giác $ABC$ cân tại $A$." +
              fig({ P: { A: [150, 20], B: [60, 180], C: [240, 180], M: [150, 180] }, seg: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "M"]],
                ticks: [["B", "M", 1], ["M", "C", 1]], right: [["A", "M", "C"]], lp: { M: [0, 17] } }),
            modelAnswer: "<table><tr><td>GT</td><td>$\\Delta ABC$, $MB = MC$, $AM \\perp BC$</td></tr><tr><td>KL</td><td>$\\Delta ABC$ cân tại $A$</td></tr></table>" +
              "<i>Chứng minh.</i> Xét $\\Delta AMB$ và $\\Delta AMC$ có:<br>" +
              "• $MB = MC$ ($M$ là trung điểm của $BC$);<br>• $\\widehat{AMB} = \\widehat{AMC} = 90^\\circ$ ($AM \\perp BC$);<br>• $AM$ là cạnh chung.<br>" +
              "Do đó $\\Delta AMB = \\Delta AMC$ (c.g.c), suy ra $AB = AC$ (hai cạnh tương ứng).<br>" +
              "Vậy tam giác $ABC$ cân tại $A$.",
            rubric: [
              { pts: 0.5, text: "Nêu đủ ba yếu tố: $MB = MC$, $\\widehat{AMB} = \\widehat{AMC} = 90^\\circ$, $AM$ chung (có lí do)." },
              { pts: 0.5, text: "Kết luận $\\Delta AMB = \\Delta AMC$ (c.g.c) hoặc (hai cạnh góc vuông), đúng thứ tự đỉnh." },
              { pts: 0.5, text: "Suy ra $AB = AC$ và kết luận tam giác $ABC$ cân tại $A$." }
            ]
          },
          {
            id: "d1e2", level: "kho", source: "mới", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ có ba góc nhọn và $\\widehat{BAC} = 60^\\circ$. Hai đường cao $BD$ ($D \\in AC$) và $CE$ ($E \\in AB$) cắt nhau tại $H$.<br>a) Chứng minh $AH \\perp BC$.<br>b) Tính $\\widehat{BHC}$." + e12,
            modelAnswer: "a) Trong tam giác $ABC$, $BD$ và $CE$ là hai đường cao cắt nhau tại $H$ nên $H$ là trực tâm của tam giác $ABC$ (ba đường cao đồng quy).<br>" +
              "Do đó đường thẳng $AH$ chứa đường cao xuất phát từ $A$, tức là $AH \\perp BC$.<br>" +
              "b) Tam giác $AEH$ vuông tại $E$ nên $\\widehat{EHA} + \\widehat{EAH} = 90^\\circ$.<br>" +
              "Tam giác $ADH$ vuông tại $D$ nên $\\widehat{DHA} + \\widehat{DAH} = 90^\\circ$.<br>" +
              "Cộng vế: $\\widehat{EHD} + \\widehat{BAC} = 180^\\circ$, suy ra $\\widehat{EHD} = 180^\\circ - 60^\\circ = 120^\\circ$.<br>" +
              "Mà $\\widehat{BHC} = \\widehat{EHD}$ (hai góc đối đỉnh) nên $\\widehat{BHC} = 120^\\circ$.",
            rubric: [
              { pts: 0.5, text: "Chỉ ra $H$ là trực tâm (giao của hai đường cao) và suy ra $AH \\perp BC$." },
              { pts: 0.5, text: "Lập được $\\widehat{EHA} + \\widehat{EAH} = 90^\\circ$ và $\\widehat{DHA} + \\widehat{DAH} = 90^\\circ$, suy ra $\\widehat{EHD} = 120^\\circ$." },
              { pts: 0.5, text: "Dùng góc đối đỉnh kết luận $\\widehat{BHC} = 120^\\circ$." }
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
            q: "Điểm cách đều ba đỉnh của một tam giác là giao điểm của ba đường",
            options: ["cao", "phân giác", "trung trực", "trung tuyến"],
            answer: 2,
            explain: "Ba đường trung trực của tam giác đồng quy tại một điểm cách đều ba đỉnh của tam giác."
          },
          {
            id: "d2q2", level: "de", source: "mới",
            q: "Cho tam giác $ABC$ có đường trung tuyến $AM$ và trọng tâm $G$. Tỉ số $\\frac{GM}{AM}$ bằng",
            options: ["$\\frac{1}{3}$", "$\\frac{2}{3}$", "$\\frac{1}{2}$", "$2$"],
            answer: 0,
            explain: "$AG = \\frac{2}{3}AM$ nên $GM = AM - AG = \\frac{1}{3}AM$, tức $\\frac{GM}{AM} = \\frac{1}{3}$."
          },
          {
            id: "d2q3", level: "de", source: "SGK tr.82 – Ví dụ 2",
            q: "Tam giác $ABC$ có $\\widehat{BAC} = 120^\\circ$. Trực tâm của tam giác $ABC$ nằm",
            options: ["bên trong tam giác", "trên cạnh $BC$", "tại đỉnh $A$", "bên ngoài tam giác"],
            answer: 3,
            explain: "Tam giác $ABC$ có góc $A$ tù nên là tam giác tù; trực tâm của tam giác tù nằm bên ngoài tam giác (xem hình 9.50 SGK)."
          },
          {
            id: "d2q4", level: "de", source: "mới",
            q: "Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
            options: ["$1$ cm, $2$ cm, $3$ cm", "$4$ cm, $5$ cm, $8$ cm", "$3$ cm, $4$ cm, $8$ cm", "$2$ cm, $5$ cm, $7$ cm"],
            answer: 1,
            explain: "Theo bất đẳng thức tam giác, cạnh lớn nhất phải nhỏ hơn tổng hai cạnh kia. $8 < 4 + 5 = 9$ đúng. Các bộ còn lại: $3 = 1 + 2$; $8 > 3 + 4$; $7 = 2 + 5$ đều không thỏa mãn."
          },
          {
            id: "d2q5", level: "vua", source: "mới",
            q: "Cho tam giác $ABC$ có trọng tâm $G$, đường trung tuyến $BN$. Biết $BG = 8$ cm. Độ dài $GN$ là",
            options: ["$8$ cm", "$12$ cm", "$16$ cm", "$4$ cm"],
            answer: 3,
            explain: "$BG = 2GN$ nên $GN = 8 : 2 = 4$ (cm)."
          },
          {
            id: "d2q6", level: "vua", source: "mới",
            q: "Cho tam giác $ABC$ cân tại $A$ có $\\widehat{BAC} = 50^\\circ$, $AM$ là đường trung tuyến. Số đo $\\widehat{BAM}$ là",
            options: ["$50^\\circ$", "$25^\\circ$", "$65^\\circ$", "$90^\\circ$"],
            answer: 1,
            explain: "$\\Delta ABM = \\Delta ACM$ (c.c.c: $AB = AC$, $MB = MC$, $AM$ chung) nên $\\widehat{BAM} = \\widehat{CAM}$: đường trung tuyến $AM$ đồng thời là đường phân giác. Vậy $\\widehat{BAM} = 50^\\circ : 2 = 25^\\circ$."
          },
          {
            id: "d2q7", level: "vua", source: "mới",
            q: "Cho tam giác $ABC$ có $\\widehat{B} = 80^\\circ$, $\\widehat{C} = 40^\\circ$, $I$ là giao điểm ba đường phân giác. Số đo $\\widehat{BIC}$ là",
            options: ["$120^\\circ$", "$60^\\circ$", "$130^\\circ$", "$100^\\circ$"],
            answer: 0,
            explain: "$\\widehat{IBC} = 80^\\circ : 2 = 40^\\circ$, $\\widehat{ICB} = 40^\\circ : 2 = 20^\\circ$. Trong tam giác $IBC$: $\\widehat{BIC} = 180^\\circ - 40^\\circ - 20^\\circ = 120^\\circ$."
          },
          {
            id: "d2q8", level: "vua", source: "mới",
            q: "Gọi $O$ là giao điểm ba đường trung trực của tam giác $ABC$ ($O$ không nằm trên $BC$). Biết $\\widehat{OBC} = 25^\\circ$. Số đo $\\widehat{BOC}$ là",
            options: ["$25^\\circ$", "$50^\\circ$", "$130^\\circ$", "$155^\\circ$"],
            answer: 2,
            explain: "$O$ cách đều ba đỉnh nên $OB = OC$, tam giác $OBC$ cân tại $O$. Suy ra $\\widehat{OCB} = \\widehat{OBC} = 25^\\circ$ và $\\widehat{BOC} = 180^\\circ - 2 \\cdot 25^\\circ = 130^\\circ$."
          },
          {
            id: "d2q9", level: "kho", source: "mới",
            q: "Cho tam giác đều $ABC$ có trọng tâm $G$, $M$ là trung điểm của $BC$. Khẳng định nào sau đây <b>sai</b>?",
            options: ["$GA = GB = GC$", "$G$ cách đều ba cạnh của tam giác", "$G$ là trực tâm của tam giác", "$AG = GM$"],
            answer: 3,
            explain: "Trong tam giác đều, mỗi đường trung tuyến đồng thời là đường cao, đường phân giác và nằm trên đường trung trực, nên trọng tâm $G$ cũng là trực tâm, giao điểm ba đường phân giác (cách đều ba cạnh) và giao điểm ba đường trung trực ($GA = GB = GC$). Nhưng $AG = 2GM$, không phải $AG = GM$."
          },
          {
            id: "d2q10", level: "kho", source: "SBT Bài 35 – Ví dụ 2",
            q: "Cho tam giác nhọn $ABC$ có trực tâm $H$. Biết $\\widehat{BHC} = 130^\\circ$. Số đo $\\widehat{BAC}$ là",
            options: ["$50^\\circ$", "$130^\\circ$", "$65^\\circ$", "$40^\\circ$"],
            answer: 0,
            explain: "Với tam giác nhọn có trực tâm $H$: $\\widehat{BHC} + \\widehat{BAC} = 180^\\circ$ (chứng minh qua hai tam giác vuông $AKH$, $AJH$ và góc đối đỉnh). Vậy $\\widehat{BAC} = 180^\\circ - 130^\\circ = 50^\\circ$."
          },
          {
            id: "d2q11", level: "kho", source: "SBT Bài 34 – Ví dụ 2 (biến đổi)",
            q: "Tam giác $ABC$ có $AB = 5$ cm, $BC = 7$ cm, $CA = 6$ cm. Gọi $I$ là giao điểm ba đường phân giác. Khẳng định nào sau đây đúng?",
            options: ["$IB < IA < IC$", "$IA < IB < IC$", "$IC < IB < IA$", "$IA = IB = IC$"],
            answer: 1,
            explain: "$AB < CA < BC$ nên $\\widehat{C} < \\widehat{B} < \\widehat{A}$ (góc đối diện cạnh lớn hơn thì lớn hơn).<br>" +
              "Trong tam giác $IAB$: $\\widehat{IAB} = \\frac{\\widehat{A}}{2} > \\frac{\\widehat{B}}{2} = \\widehat{IBA}$ nên $IB > IA$.<br>" +
              "Trong tam giác $IBC$: $\\widehat{IBC} = \\frac{\\widehat{B}}{2} > \\frac{\\widehat{C}}{2} = \\widehat{ICB}$ nên $IC > IB$. Vậy $IA < IB < IC$."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SBT Bài 34 – Ví dụ 1 (biến đổi)", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ có trọng tâm $G$, $M$ là trung điểm của $BC$. Trên tia đối của tia $MG$ lấy điểm $D$ sao cho $MD = MG$. Chứng minh rằng:<br>a) $BD = CG$;<br>b) $AG = GD$." + e21,
            modelAnswer: "a) Xét $\\Delta MBD$ và $\\Delta MCG$ có:<br>" +
              "• $MB = MC$ ($M$ là trung điểm của $BC$);<br>• $\\widehat{BMD} = \\widehat{CMG}$ (hai góc đối đỉnh);<br>• $MD = MG$ (giả thiết).<br>" +
              "Do đó $\\Delta MBD = \\Delta MCG$ (c.g.c), suy ra $BD = CG$ (hai cạnh tương ứng).<br>" +
              "b) $G$ là trọng tâm của tam giác $ABC$, $AM$ là đường trung tuyến nên $AG = 2GM$.<br>" +
              "Mặt khác $G, M, D$ thẳng hàng, $M$ nằm giữa $G$ và $D$ nên $GD = GM + MD = 2GM$.<br>" +
              "Vậy $AG = GD$.",
            rubric: [
              { pts: 0.5, text: "Chứng minh $\\Delta MBD = \\Delta MCG$ (c.g.c), nêu đủ ba yếu tố và lí do." },
              { pts: 0.25, text: "Suy ra $BD = CG$ (cạnh tương ứng)." },
              { pts: 0.5, text: "Dùng tính chất trọng tâm: $AG = 2GM$." },
              { pts: 0.25, text: "Lập luận $GD = 2GM$ và kết luận $AG = GD$." }
            ]
          },
          {
            id: "d2e2", level: "kho", source: "SBT Bài 35 – BT 9.21 (biến đổi); SGK tr.82 – Ví dụ 2", maxPoints: 1.5,
            q: "Cho tam giác nhọn $ABC$ có $\\widehat{BAC} = 45^\\circ$. Hai đường cao $BD$ ($D \\in AC$) và $AI$ ($I \\in BC$) cắt nhau tại $H$. Chứng minh rằng:<br>a) $DA = DB$;<br>b) $AH = BC$." + e22,
            modelAnswer: "a) Tam giác $ADB$ vuông tại $D$ có $\\widehat{DAB} = 45^\\circ$ nên $\\widehat{DBA} = 90^\\circ - 45^\\circ = 45^\\circ = \\widehat{DAB}$.<br>" +
              "Do đó tam giác $ADB$ vuông cân tại $D$, suy ra $DA = DB$.<br>" +
              "b) Tam giác $AIC$ vuông tại $I$ nên $\\widehat{IAC} = 90^\\circ - \\widehat{C}$, tức $\\widehat{DAH} = 90^\\circ - \\widehat{C}$.<br>" +
              "Tam giác $BDC$ vuông tại $D$ nên $\\widehat{DBC} = 90^\\circ - \\widehat{C}$. Suy ra $\\widehat{DAH} = \\widehat{DBC}$.<br>" +
              "Xét hai tam giác vuông $HDA$ và $CDB$ (vuông tại $D$) có: $DA = DB$ (câu a); $\\widehat{DAH} = \\widehat{DBC}$ (chứng minh trên).<br>" +
              "Do đó $\\Delta HDA = \\Delta CDB$ (cạnh góc vuông – góc nhọn kề), suy ra $AH = BC$ (hai cạnh tương ứng).",
            rubric: [
              { pts: 0.5, text: "Tính $\\widehat{DBA} = 45^\\circ$, kết luận tam giác $ADB$ vuông cân tại $D$ nên $DA = DB$." },
              { pts: 0.5, text: "Chứng minh $\\widehat{DAH} = \\widehat{DBC}$ (cùng bằng $90^\\circ - \\widehat{C}$)." },
              { pts: 0.5, text: "Chứng minh $\\Delta HDA = \\Delta CDB$ (cạnh góc vuông – góc nhọn kề) và suy ra $AH = BC$." }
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
            q: "Đường trung tuyến xuất phát từ đỉnh $A$ của tam giác $ABC$ là đoạn thẳng nối $A$ với",
            options: ["chân đường vuông góc kẻ từ $A$ xuống $BC$", "giao điểm của tia phân giác góc $A$ với $BC$", "trung điểm của $AB$", "trung điểm của $BC$"],
            answer: 3,
            explain: "Đường trung tuyến nối một đỉnh với trung điểm của cạnh đối diện. Đoạn kẻ từ $A$ vuông góc với $BC$ là đường cao, đoạn nối $A$ với giao điểm của tia phân giác góc $A$ và $BC$ là đường phân giác."
          },
          {
            id: "d3q2", level: "de", source: "mới",
            q: "Gọi $O$ là giao điểm ba đường trung trực của tam giác $ABC$. Khẳng định nào sau đây đúng?",
            options: ["$O$ cách đều ba cạnh của tam giác", "$OA = OB = OC$", "$O$ là trọng tâm của tam giác", "$O$ là trực tâm của tam giác"],
            answer: 1,
            explain: "Giao điểm ba đường trung trực cách đều ba đỉnh: $OA = OB = OC$. Các khẳng định còn lại không đúng với mọi tam giác."
          },
          {
            id: "d3q3", level: "de", source: "mới",
            q: "Cho tam giác $ABC$ có trọng tâm $G$, $M$ là trung điểm của $BC$. Biết $AG = 10$ cm. Độ dài $GM$ là",
            options: ["$10$ cm", "$20$ cm", "$5$ cm", "$15$ cm"],
            answer: 2,
            explain: "$AG = 2GM$ nên $GM = 10 : 2 = 5$ (cm)."
          },
          {
            id: "d3q4", level: "de", source: "mới",
            q: "Tam giác $ABC$ có $AB = 4$ cm, $BC = 5$ cm, $AC = 7$ cm. Góc lớn nhất của tam giác là",
            options: ["$\\widehat{B}$", "$\\widehat{A}$", "$\\widehat{C}$", "không xác định được"],
            answer: 0,
            explain: "Cạnh lớn nhất là $AC = 7$ cm; góc đối diện với cạnh $AC$ là $\\widehat{B}$. Trong một tam giác, góc đối diện với cạnh lớn hơn là góc lớn hơn, nên $\\widehat{B}$ lớn nhất."
          },
          {
            id: "d3q5", level: "vua", source: "mới",
            q: "Cho $I$ là giao điểm ba đường phân giác của tam giác $ABC$. Biết $\\widehat{IBC} = 35^\\circ$ và $\\widehat{ICB} = 25^\\circ$. Số đo $\\widehat{BAC}$ là",
            options: ["$60^\\circ$", "$120^\\circ$", "$30^\\circ$", "$90^\\circ$"],
            answer: 0,
            explain: "$BI, CI$ là các tia phân giác nên $\\widehat{ABC} = 70^\\circ$, $\\widehat{ACB} = 50^\\circ$. Vậy $\\widehat{BAC} = 180^\\circ - 70^\\circ - 50^\\circ = 60^\\circ$."
          },
          {
            id: "d3q6", level: "vua", source: "mới",
            q: "Trực tâm của tam giác $ABC$ trùng với đỉnh $B$. Tam giác $ABC$ là",
            options: ["tam giác đều", "tam giác vuông tại $A$", "tam giác vuông tại $B$", "tam giác tù"],
            answer: 2,
            explain: "Trực tâm là $B$ nên đường cao xuất phát từ $A$ đi qua $B$, tức $AB \\perp BC$. Vậy tam giác $ABC$ vuông tại $B$."
          },
          {
            id: "d3q7", level: "vua", source: "mới (kết hợp Bài 32)",
            q: "Cho $I$ là giao điểm ba đường phân giác của tam giác $ABC$, $K$ là chân đường vuông góc kẻ từ $I$ đến $AC$, $IK = 2$ cm. Độ dài $IA$ có thể bằng",
            options: ["$1$ cm", "$1{,}5$ cm", "$2$ cm", "$3$ cm"],
            answer: 3,
            explain: "$\\widehat{IAC} = \\frac{\\widehat{BAC}}{2} < 90^\\circ$ nên $K$ khác $A$. Khi đó $IK$ là đường vuông góc, $IA$ là đường xiên kẻ từ $I$ đến đường thẳng $AC$, nên $IA > IK = 2$ cm. Chỉ có $3$ cm thỏa mãn."
          },
          {
            id: "d3q8", level: "vua", source: "mới",
            q: "Cho tam giác $ABC$ cân tại $A$, $M$ là trung điểm của $BC$. Trọng tâm, trực tâm, giao điểm ba đường phân giác, giao điểm ba đường trung trực của tam giác $ABC$ đều nằm trên đường thẳng",
            options: ["$BC$", "$AM$", "$AB$", "qua $B$ và song song với $AC$"],
            answer: 1,
            explain: "Trong tam giác cân tại $A$, đường trung tuyến $AM$ đồng thời là đường cao, đường phân giác và nằm trên đường trung trực của $BC$. Do đó cả bốn điểm đều thuộc đường thẳng $AM$."
          },
          {
            id: "d3q9", level: "kho", source: "SBT Bài 35 – Ví dụ 1b",
            q: "Giao điểm ba đường trung trực của tam giác $ABC$ nằm trên cạnh $BC$. Biết $\\widehat{B} = 35^\\circ$. Số đo $\\widehat{C}$ là",
            options: ["$35^\\circ$", "$55^\\circ$", "$110^\\circ$", "$145^\\circ$"],
            answer: 1,
            explain: "Giao điểm $O$ cách đều ba đỉnh nằm trên cạnh $BC$ thì $O$ là trung điểm $BC$ và $OA = OB = OC$; các tam giác $OAB$, $OAC$ cân tại $O$ nên $\\widehat{BAC} = \\widehat{B} + \\widehat{C}$; mà $\\widehat{BAC} + \\widehat{B} + \\widehat{C} = 180^\\circ$ nên $\\widehat{BAC} = 90^\\circ$ (SBT Bài 35 – Ví dụ 1b). Vậy $\\widehat{C} = 90^\\circ - 35^\\circ = 55^\\circ$."
          },
          {
            id: "d3q10", level: "kho", source: "mới",
            q: "Cho tam giác $ABC$ vuông tại $A$ có $BC = 10$ cm, $AM$ là đường trung tuyến và $G$ là trọng tâm. Độ dài $AG$ là",
            options: ["$\\frac{10}{3}$ cm", "$5$ cm", "$\\frac{20}{3}$ cm", "$\\frac{5}{3}$ cm"],
            answer: 0,
            explain: "Trung điểm $M$ của cạnh huyền là giao điểm ba đường trung trực của tam giác vuông nên $MA = MB = MC = 5$ cm. Do đó $AG = \\frac{2}{3}AM = \\frac{2}{3} \\cdot 5 = \\frac{10}{3}$ (cm)."
          },
          {
            id: "d3q11", level: "kho", source: "SGK tr.82 – Ví dụ 2 (biến đổi)",
            q: "Cho tam giác $ABC$ có $\\widehat{BAC} = 135^\\circ$, hai đường cao $BJ$, $CK$ và trực tâm $H$ (nằm ngoài tam giác). Số đo $\\widehat{BHC}$ là",
            options: ["$135^\\circ$", "$90^\\circ$", "$45^\\circ$", "$67{,}5^\\circ$"],
            answer: 2,
            explain: "$\\widehat{KAC} = 180^\\circ - 135^\\circ = 45^\\circ$ (kề bù). Tam giác $AKC$ vuông tại $K$ nên $\\widehat{ACK} = 45^\\circ$. Tam giác $HJC$ vuông tại $J$ có $\\widehat{JCH} = \\widehat{ACK} = 45^\\circ$ nên $\\widehat{JHC} = 45^\\circ$, tức $\\widehat{BHC} = 45^\\circ$."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "mới", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ cân tại $A$, $I$ là giao điểm ba đường phân giác. Đường thẳng $AI$ cắt $BC$ tại $M$. Chứng minh rằng:<br>a) $AM \\perp BC$;<br>b) $IB = IC$." + e31,
            modelAnswer: "a) $I$ là giao điểm ba đường phân giác nên $AI$ là tia phân giác của góc $BAC$: $\\widehat{BAM} = \\widehat{CAM}$.<br>" +
              "Xét $\\Delta ABM$ và $\\Delta ACM$ có: $AB = AC$ (tam giác $ABC$ cân tại $A$); $\\widehat{BAM} = \\widehat{CAM}$; $AM$ là cạnh chung.<br>" +
              "Do đó $\\Delta ABM = \\Delta ACM$ (c.g.c), suy ra $\\widehat{AMB} = \\widehat{AMC}$. Mà $\\widehat{AMB} + \\widehat{AMC} = 180^\\circ$ (kề bù) nên $\\widehat{AMB} = 90^\\circ$, tức $AM \\perp BC$.<br>" +
              "b) $BI, CI$ là các tia phân giác nên $\\widehat{IBC} = \\frac{\\widehat{ABC}}{2}$, $\\widehat{ICB} = \\frac{\\widehat{ACB}}{2}$. Mà $\\widehat{ABC} = \\widehat{ACB}$ (tam giác $ABC$ cân tại $A$) nên $\\widehat{IBC} = \\widehat{ICB}$.<br>" +
              "Do đó tam giác $IBC$ cân tại $I$, suy ra $IB = IC$.",
            rubric: [
              { pts: 0.5, text: "Chứng minh $\\Delta ABM = \\Delta ACM$ (c.g.c), có nêu $AI$ là phân giác góc $A$." },
              { pts: 0.5, text: "Lập luận hai góc kề bù bằng nhau nên $AM \\perp BC$." },
              { pts: 0.5, text: "Chứng minh $\\widehat{IBC} = \\widehat{ICB}$, suy ra tam giác $IBC$ cân tại $I$ và $IB = IC$." }
            ]
          },
          {
            id: "d3e2", level: "kho", source: "SBT Bài 35 – BT 9.19", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ vuông tại $A$. Trên tia đối của tia $CB$ lấy điểm $D$. Đường thẳng vuông góc với $BC$ tại $D$ cắt đường thẳng $AB$ tại $E$ và cắt đường thẳng $AC$ tại $F$. Chứng minh rằng:<br>a) $C$ là trực tâm của tam giác $BEF$;<br>b) $EC \\perp BF$." + e32,
            modelAnswer: "a) Xét tam giác $BEF$:<br>" +
              "• $BD \\perp EF$ tại $D$ (giả thiết) nên đường thẳng $BC$ (chứa $BD$) chứa đường cao xuất phát từ $B$;<br>" +
              "• $AC \\perp AB$ (tam giác $ABC$ vuông tại $A$), $F$ thuộc đường thẳng $AC$ và $E$ thuộc đường thẳng $AB$, nên $FA \\perp BE$: đường thẳng $AC$ chứa đường cao xuất phát từ $F$.<br>" +
              "Hai đường cao này cắt nhau tại $C$, nên $C$ là trực tâm của tam giác $BEF$.<br>" +
              "b) Ba đường cao của tam giác $BEF$ đồng quy tại trực tâm $C$, nên đường thẳng $EC$ chứa đường cao xuất phát từ $E$. Vậy $EC \\perp BF$.",
            rubric: [
              { pts: 0.5, text: "Chỉ ra đường thẳng $BC$ chứa đường cao xuất phát từ $B$ của tam giác $BEF$ (vì $BD \\perp EF$)." },
              { pts: 0.5, text: "Chỉ ra đường thẳng $AC$ chứa đường cao xuất phát từ $F$ (vì $FA \\perp BE$) và kết luận $C$ là trực tâm." },
              { pts: 0.5, text: "Dùng tính chất ba đường cao đồng quy suy ra $EC \\perp BF$." }
            ]
          }
        ]
      }
    ]
  });
})();
