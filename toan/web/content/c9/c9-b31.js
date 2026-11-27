(function () {
  // ===== Hình vẽ hình học bằng SVG (currentColor để hợp chế độ sáng/tối) =====
  // o = { w, h, max, pts: {A:[x,y],...},
  //       segs: [[P, Q, "dash|red|line"]]   (line = kéo dài hai phía),
  //       ticks: [[P, Q, k]]                  (k gạch đánh dấu cạnh bằng nhau),
  //       right: [[V, P, Q]]                  (kí hiệu góc vuông tại V giữa VP và VQ),
  //       arcs: [[V, P, Q, k, red]]           (cung đánh dấu góc tại V),
  //       texts: [[chuỗi, x, y, red]], names: ["A",...] (mặc định: mọi điểm), off: {A:[dx,dy]} }
  function fig(o) {
    var P = o.pts, W = o.w || 300, H = o.h || 195;
    var sub = function (a, b) { return [a[0] - b[0], a[1] - b[1]]; };
    var unit = function (v) { var l = Math.sqrt(v[0] * v[0] + v[1] * v[1]) || 1; return [v[0] / l, v[1] / l]; };
    var f = function (n) { return (+n).toFixed(1); };
    var col = function (r) { return r ? '#e5484d' : 'currentColor'; };
    var ln = function (a, b, extra) { return '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" ' + extra + '/>'; };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" style="max-width:' + (o.max || 320) + 'px;display:block;margin:6px auto" role="img" aria-label="Hình vẽ">';
    (o.segs || []).forEach(function (g) {
      var a = P[g[0]], b = P[g[1]], st = g[2] || '';
      if (st.indexOf('line') >= 0) {
        var u = unit(sub(b, a)), e = 22;
        a = [a[0] - u[0] * e, a[1] - u[1] * e]; b = [b[0] + u[0] * e, b[1] + u[1] * e];
      }
      s += ln(a, b, 'stroke="' + col(st.indexOf('red') >= 0) + '" stroke-width="1.6"' + (st.indexOf('dash') >= 0 ? ' stroke-dasharray="5 4"' : ''));
    });
    (o.ticks || []).forEach(function (t) {
      var a = P[t[0]], b = P[t[1]], k = t[2] || 1, u = unit(sub(b, a)), n = [-u[1], u[0]];
      var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      for (var i = 0; i < k; i++) {
        var d = (i - (k - 1) / 2) * 4, c = [m[0] + u[0] * d, m[1] + u[1] * d];
        s += ln([c[0] + n[0] * 5, c[1] + n[1] * 5], [c[0] - n[0] * 5, c[1] - n[1] * 5], 'stroke="currentColor" stroke-width="1.3"');
      }
    });
    (o.right || []).forEach(function (r) {
      var v = P[r[0]], ua = unit(sub(P[r[1]], v)), ub = unit(sub(P[r[2]], v)), z = 9;
      s += '<path d="M' + f(v[0] + ua[0] * z) + ' ' + f(v[1] + ua[1] * z) + ' L' + f(v[0] + (ua[0] + ub[0]) * z) + ' ' + f(v[1] + (ua[1] + ub[1]) * z) +
        ' L' + f(v[0] + ub[0] * z) + ' ' + f(v[1] + ub[1] * z) + '" fill="none" stroke="currentColor" stroke-width="1.2"/>';
    });
    (o.arcs || []).forEach(function (r) {
      var v = P[r[0]], ua = unit(sub(P[r[1]], v)), ub = unit(sub(P[r[2]], v)), k = r[3] || 1;
      var sw = (ua[0] * ub[1] - ua[1] * ub[0]) > 0 ? 1 : 0;
      for (var i = 0; i < k; i++) {
        var R = 16 + 4 * i;
        s += '<path d="M' + f(v[0] + ua[0] * R) + ' ' + f(v[1] + ua[1] * R) + ' A' + R + ' ' + R + ' 0 0 ' + sw + ' ' +
          f(v[0] + ub[0] * R) + ' ' + f(v[1] + ub[1] * R) + '" fill="none" stroke="' + col(r[4]) + '" stroke-width="1.3"/>';
      }
    });
    (o.texts || []).forEach(function (t) {
      s += '<text x="' + t[1] + '" y="' + t[2] + '" font-size="13" text-anchor="middle" dominant-baseline="middle" fill="' + col(t[3]) + '">' + t[0] + '</text>';
    });
    var names = o.names || Object.keys(P), cx = 0, cy = 0, keys = Object.keys(P);
    keys.forEach(function (k) { cx += P[k][0]; cy += P[k][1]; });
    cx /= keys.length; cy /= keys.length;
    names.forEach(function (k) {
      var p = P[k], d = (o.off && o.off[k]) || (function () { var u = unit([p[0] - cx, p[1] - cy]); return [u[0] * 13, u[1] * 13]; })();
      s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="2" fill="currentColor"/>';
      s += '<text x="' + f(p[0] + d[0]) + '" y="' + f(p[1] + d[1]) + '" font-size="14" font-style="italic" font-weight="bold" text-anchor="middle" dominant-baseline="middle" fill="currentColor">' + k + '</text>';
    });
    return s + '</svg>';
  }
  function along(A, B, t) { return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; }
  function dist(A, B) { return Math.sqrt((A[0] - B[0]) * (A[0] - B[0]) + (A[1] - B[1]) * (A[1] - B[1])); }
  // đỉnh A của tam giác ABC (B bên trái, C bên phải, A phía trên) khi biết góc B, góc C (độ)
  function apex(B, C, angB, angC) {
    var r = Math.PI / 180, a = dist(B, C), c = a * Math.sin(angC * r) / Math.sin((180 - angB - angC) * r);
    return [B[0] + c * Math.cos(angB * r), B[1] - c * Math.sin(angB * r)];
  }
  // chân đường phân giác kẻ từ A xuống BC
  function bisFoot(A, B, C) { var b = dist(A, B), c = dist(A, C); return along(B, C, b / (b + c)); }

  // ----- các hình dùng trong bài -----
  var figDL = fig({
    pts: { A: [35, 150], B: [115, 40], C: [275, 150] },
    segs: [["A", "B"], ["A", "C"], ["B", "C"]], arcs: [["B", "A", "C", 2], ["C", "B", "A", 1]], h: 175
  });
  var figVuongTu = fig({
    w: 320, h: 170,
    pts: { A: [40, 140], B: [40, 30], C: [140, 140], D: [210, 140], E: [180, 50], F: [305, 140] },
    segs: [["A", "B"], ["A", "C"], ["B", "C", "red"], ["D", "E"], ["E", "F", "red"], ["D", "F"]],
    right: [["A", "B", "C"]], arcs: [["E", "D", "F", 1]],
    names: [], texts: [["cạnh huyền", 115, 75, 1], ["cạnh lớn nhất", 262, 75, 1]]
  });
  var figVD1 = fig({
    pts: { A: [35, 150], B: [95, 60], C: [270, 150] },
    segs: [["A", "B"], ["A", "C"], ["B", "C"]],
    texts: [["2", 55, 100], ["4", 190, 92], ["5", 152, 165]], h: 180
  });
  var vA = [200, 25], vB = [30, 160], vC = [260, 160], vH = [200, 160];
  var figVD2 = fig({
    pts: { A: vA, B: vB, C: vC, H: vH, D: bisFoot(vA, vB, vC) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "H"], ["A", "D"]],
    right: [["H", "C", "A"]], arcs: [["A", "B", "D", 1], ["A", "D", "C", 1]],
    off: { H: [6, 14], D: [-6, 14] }, h: 190
  });
  // Đề 1
  var figAB4AC6 = fig({
    pts: { A: [40, 160], B: [115, 35], C: [270, 160] },
    segs: [["A", "B"], ["A", "C"], ["B", "C"]],
    texts: [["4 cm", 58, 92], ["6 cm", 155, 176]], h: 190
  });
  var bA = [40, 170], bC = [205, 25], bB = [250, 170];
  var figCDCB = fig({
    pts: { A: bA, B: bB, C: bC, D: along(bC, bA, dist(bC, bB) / dist(bC, bA)) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "D"]],
    ticks: [["C", "D", 2], ["C", "B", 2]], off: { D: [-13, -4] }, h: 195
  });
  // Đề 2
  var gB = [50, 170], gC = [250, 170];
  var fig7540 = fig({
    pts: { A: apex(gB, gC, 75, 40), B: gB, C: gC },
    segs: [["A", "B"], ["A", "C"], ["B", "C"]], arcs: [["B", "C", "A", 1], ["C", "A", "B", 1]],
    texts: [["75°", 82, 150], ["40°", 205, 160]], h: 195
  });
  var figTruong = fig({
    w: 320, h: 195,
    pts: { A: [30, 165], B: [125, 165], C: [205, 165], D: [270, 35] },
    segs: [["A", "C"], ["A", "D"], ["B", "D"], ["C", "D"]], arcs: [["C", "D", "A", 1]],
    off: { A: [0, 15], B: [0, 15], C: [0, 15], D: [10, -10] }
  });
  // Đề 3
  var figVuongM = fig({
    pts: { A: [60, 165], B: [60, 35], C: [265, 165], M: [165, 165] },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "M"]], right: [["A", "B", "C"]],
    off: { A: [-12, 10], M: [0, 15] }, h: 190
  });
  // Đề 4
  var figADE = fig({
    w: 320, h: 190,
    pts: { A: [130, 30], B: [40, 165], C: [220, 165], D: [95, 165], E: [295, 165] },
    segs: [["A", "B"], ["A", "C"], ["B", "E"], ["A", "D"], ["A", "E"]],
    ticks: [["A", "B", 1], ["A", "C", 1]], off: { B: [-8, 13], D: [0, 15], C: [0, 15], E: [6, 13] }
  });
  var mA = [200, 25], mB = [30, 120], mC = [270, 120], mM = [150, 120];
  var figTrungTuyen = fig({
    h: 240,
    pts: { A: mA, B: mB, C: mC, M: mM, P: [2 * mM[0] - mA[0], 2 * mM[1] - mA[1]] },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "P", "dash"], ["B", "P", "dash"]],
    ticks: [["B", "M", 1], ["M", "C", 1], ["A", "M", 2], ["M", "P", 2]],
    off: { M: [-12, -10], P: [0, 15] }
  });

  registerLesson({
    id: "c9-b31",
    chapter: 9,
    kind: "lesson",
    title: "Bài 31. Quan hệ giữa góc và cạnh đối diện trong một tam giác",
    sgkPages: [59, 62],
    sbtPages: [47, 48],
    objectives: [
      "Nhận biết góc đối diện với một cạnh, cạnh đối diện với một góc trong tam giác",
      "Nắm và vận dụng hai định lí: góc đối diện với cạnh lớn hơn là góc lớn hơn; cạnh đối diện với góc lớn hơn là cạnh lớn hơn",
      "Sắp xếp các góc theo các cạnh đối diện và ngược lại",
      "Nhận biết cạnh huyền là cạnh lớn nhất trong tam giác vuông; cạnh đối diện góc tù là cạnh lớn nhất trong tam giác tù"
    ],

    theory: [
      {
        heading: "1. Góc đối diện, cạnh đối diện",
        html: "Trong tam giác $ABC$:<ul>" +
          "<li>Góc $A$ đối diện với cạnh $BC$; góc $B$ đối diện với cạnh $AC$; góc $C$ đối diện với cạnh $AB$.</li>" +
          "<li>Mẹo: góc đối diện với một cạnh là góc ở <b>đỉnh không nằm trên cạnh đó</b>.</li>" +
          "<li>Ta đã biết: trong tam giác cân $ABC$ ($AB = AC$), hai góc đối diện với hai cạnh bằng nhau thì bằng nhau: $\\widehat{C} = \\widehat{B}$.</li></ul>"
      },
      {
        heading: "2. Góc đối diện với cạnh lớn hơn",
        html: "<b>Định lí 1.</b> Trong một tam giác, <b>góc đối diện với cạnh lớn hơn là góc lớn hơn</b>." + figDL +
          "<table><tr><td>GT</td><td>$\\triangle ABC$, $AC > AB$</td></tr><tr><td>KL</td><td>$\\widehat{B} > \\widehat{C}$</td></tr></table>" +
          "Ví dụ: tam giác $ABC$ có $AB = 2$ cm, $BC = 4$ cm, $AC = 5$ cm. Vì $AC > BC > AB$ nên $\\widehat{B} > \\widehat{A} > \\widehat{C}$."
      },
      {
        heading: "3. Cạnh đối diện với góc lớn hơn",
        html: "<b>Định lí 2.</b> Trong một tam giác, <b>cạnh đối diện với góc lớn hơn là cạnh lớn hơn</b>." +
          "<table><tr><td>GT</td><td>$\\triangle ABC$, $\\widehat{B} > \\widehat{C}$</td></tr><tr><td>KL</td><td>$AC > AB$</td></tr></table>" +
          "Như vậy trong một tam giác: $AC > AB \\Leftrightarrow \\widehat{B} > \\widehat{C}$. Cạnh lớn nhất đối diện với góc lớn nhất, cạnh nhỏ nhất đối diện với góc nhỏ nhất."
      },
      {
        heading: "4. Nhận xét: tam giác vuông, tam giác tù",
        html: figVuongTu +
          "<ul><li>Trong tam giác vuông, góc vuông là góc lớn nhất nên cạnh đối diện với góc vuông (tức là <b>cạnh huyền</b>) là <b>cạnh lớn nhất</b>.</li>" +
          "<li>Tương tự, trong tam giác tù, <b>cạnh đối diện với góc tù là cạnh lớn nhất</b>.</li></ul>"
      }
    ],

    skills: [
      "<b>So sánh hai góc của một tam giác:</b> xác định cạnh đối diện của mỗi góc rồi so sánh hai cạnh đó (Định lí 1).",
      "<b>So sánh hai cạnh của một tam giác:</b> xác định góc đối diện của mỗi cạnh rồi so sánh hai góc đó (Định lí 2). Nếu chưa biết đủ ba góc, tính góc còn lại nhờ tổng ba góc bằng $180^\\circ$.",
      "<b>Sắp xếp:</b> thứ tự các góc (từ bé đến lớn) giống hệt thứ tự các cạnh đối diện tương ứng (từ bé đến lớn).",
      "<b>Tìm cạnh lớn nhất nhanh:</b> tam giác vuông → cạnh huyền; tam giác tù → cạnh đối diện góc tù. Tam giác có một góc tù hoặc vuông thì hai góc còn lại đều nhọn.",
      "<b>Muốn so sánh hai đoạn thẳng không cùng nằm trong một tam giác:</b> tìm một tam giác chứa cả hai đoạn, hoặc so sánh qua đoạn trung gian (ví dụ $AD > BD$ và $BD > CD$ thì $AD > CD$).",
      "<b>Lỗi hay gặp:</b> nhầm góc đối diện với góc kề (cạnh $AB$ đối diện góc $C$, không phải góc $A$ hay $B$); chỉ áp dụng định lí cho các góc, cạnh trong <b>cùng một tam giác</b>."
    ],

    examples: [
      {
        q: "Cho tam giác $ABC$ có $AB = 2$ cm, $BC = 4$ cm, $AC = 5$ cm." + figVD1 + "a) So sánh góc $A$ và góc $C$.<br>b) Trong tam giác $ABC$, góc nào lớn nhất, góc nào nhỏ nhất?",
        solution: "a) Góc $A$ đối diện cạnh $BC$, góc $C$ đối diện cạnh $AB$. Vì $BC > AB$ ($4 > 2$) nên theo Định lí 1: $\\widehat{A} > \\widehat{C}$.<br>" +
          "b) Sắp xếp các cạnh từ lớn đến bé: $AC > BC > AB$. Các góc đối diện tương ứng là $\\widehat{B}$, $\\widehat{A}$, $\\widehat{C}$, nên $\\widehat{B} > \\widehat{A} > \\widehat{C}$.<br>Vậy góc $B$ lớn nhất, góc $C$ nhỏ nhất."
      },
      {
        q: "Cho tam giác $ABC$ có $\\widehat{A} = 45^\\circ$, $\\widehat{B} = 75^\\circ$. Hãy sắp xếp độ dài các cạnh của tam giác từ bé đến lớn.",
        solution: "Trong tam giác $ABC$: $\\widehat{C} = 180^\\circ - \\widehat{A} - \\widehat{B} = 180^\\circ - 45^\\circ - 75^\\circ = 60^\\circ$.<br>" +
          "Vậy $\\widehat{A} < \\widehat{C} < \\widehat{B}$. Các cạnh đối diện tương ứng là $BC$, $AB$, $AC$, nên theo Định lí 2: $BC < AB < AC$."
      },
      {
        q: "Cho tam giác $ABC$ có góc $A$ là góc tù. Bạn Vuông nói: \"Cạnh $AB$ lớn nhất\"; bạn Tròn nói: \"Cạnh $BC$ lớn nhất\". Bạn nào đúng?",
        solution: "Góc $A$ tù nên là góc lớn nhất của tam giác (hai góc còn lại đều nhọn). Cạnh đối diện với góc $A$ là $BC$, nên $BC$ là cạnh lớn nhất. Bạn Tròn nói đúng."
      },
      {
        q: "Cho tam giác $ABC$ có $AB > AC$, đường cao $AH$ ($H$ nằm giữa $B$ và $C$)." + figVD2 +
          "a) So sánh hai góc $HAB$ và $HAC$.<br>b) Tia phân giác của góc $BAC$ cắt $BC$ tại $D$. Hỏi $H$ thuộc đoạn thẳng $DC$ hay đoạn thẳng $DB$?",
        solution: "a) Trong tam giác $ABC$, $AB > AC$ nên $\\widehat{C} > \\widehat{B}$ (1). Vì $H$ nằm giữa $B$ và $C$ nên các góc $B$, $C$ là góc nhọn. Các tam giác $ABH$, $ACH$ vuông tại $H$ nên $\\widehat{HAB} + \\widehat{B} = 90^\\circ = \\widehat{HAC} + \\widehat{C}$. Từ (1) suy ra $\\widehat{HAB} > \\widehat{HAC}$.<br>" +
          "b) $\\widehat{DAB} = \\widehat{DAC}$ (vì $AD$ là phân giác). Ta có $\\widehat{HAC} + \\widehat{HAB} = \\widehat{BAC} = 2\\widehat{DAC}$, mà $\\widehat{HAB} > \\widehat{HAC}$ nên $2\\widehat{HAC} < 2\\widehat{DAC}$, tức $\\widehat{HAC} < \\widehat{DAC}$.<br>Vậy tia $AH$ nằm giữa hai tia $AD$ và $AC$, tức $H$ thuộc đoạn thẳng $DC$."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.60 – Ví dụ 1",
            q: "Trong tam giác $ABC$, góc đối diện với cạnh $BC$ là",
            options: ["$\\widehat{A}$", "$\\widehat{B}$", "$\\widehat{C}$", "góc kề bù với góc $B$"],
            answer: 0,
            explain: "Góc đối diện với cạnh $BC$ là góc ở đỉnh không nằm trên cạnh $BC$, tức là góc $A$."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.60 – Định lí 1",
            q: "Trong một tam giác, góc đối diện với cạnh lớn hơn là",
            options: ["góc nhỏ hơn", "góc lớn hơn", "góc vuông", "góc tù"],
            answer: 1,
            explain: "Định lí 1: Trong một tam giác, góc đối diện với cạnh lớn hơn là góc lớn hơn."
          },
          {
            id: "d1q3", level: "de", source: "SGK tr.60 – HĐ2",
            q: "Tam giác $ABC$ trong hình dưới có $AB = 4$ cm, $AC = 6$ cm. So sánh góc $B$ và góc $C$." + figAB4AC6,
            options: ["$\\widehat{B} < \\widehat{C}$", "$\\widehat{B} = \\widehat{C}$", "$\\widehat{B} > \\widehat{C}$", "Không so sánh được"],
            answer: 2,
            explain: "Góc $B$ đối diện cạnh $AC$, góc $C$ đối diện cạnh $AB$. Vì $AC > AB$ ($6 > 4$) nên $\\widehat{B} > \\widehat{C}$."
          },
          {
            id: "d1q4", level: "de", source: "SGK tr.61 – Định lí 2",
            q: "Tam giác $ABC$ có $\\widehat{B} = 70^\\circ$, $\\widehat{C} = 50^\\circ$. Khẳng định nào sau đây đúng?",
            options: ["$AB > AC$", "$AB = AC$", "$BC < AB$", "$AC > AB$"],
            answer: 3,
            explain: "$\\widehat{A} = 180^\\circ - 70^\\circ - 50^\\circ = 60^\\circ$. Vì $\\widehat{B} > \\widehat{C}$ nên cạnh đối diện góc $B$ lớn hơn cạnh đối diện góc $C$: $AC > AB$. Còn $\\widehat{A} > \\widehat{C}$ nên $BC > AB$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK tr.60 – Luyện tập 1",
            q: "Tam giác $MNP$ có $MN = 4$ cm, $NP = 6$ cm, $MP = 8$ cm. Sắp xếp các góc của tam giác theo thứ tự từ bé đến lớn.",
            options: ["$\\widehat{P} < \\widehat{M} < \\widehat{N}$", "$\\widehat{M} < \\widehat{N} < \\widehat{P}$", "$\\widehat{N} < \\widehat{M} < \\widehat{P}$", "$\\widehat{P} < \\widehat{N} < \\widehat{M}$"],
            answer: 0,
            explain: "Góc đối diện với $MN$, $NP$, $MP$ lần lượt là $\\widehat{P}$, $\\widehat{M}$, $\\widehat{N}$. Vì $MN < NP < MP$ nên $\\widehat{P} < \\widehat{M} < \\widehat{N}$."
          },
          {
            id: "d1q6", level: "vua", source: "SBT Bài 31 – Ví dụ 1",
            q: "Tam giác $ABC$ có $\\widehat{A} = 50^\\circ$, $\\widehat{B} = 70^\\circ$. Sắp xếp các cạnh theo thứ tự từ bé đến lớn.",
            options: ["$AB < BC < AC$", "$BC < AC < AB$", "$AC < AB < BC$", "$BC < AB < AC$"],
            answer: 3,
            explain: "$\\widehat{C} = 180^\\circ - 50^\\circ - 70^\\circ = 60^\\circ$. Vậy $\\widehat{A} < \\widehat{C} < \\widehat{B}$, các cạnh đối diện tương ứng: $BC < AB < AC$."
          },
          {
            id: "d1q7", level: "vua", source: "SGK tr.62 – Nhận xét",
            q: "Tam giác $ABC$ vuông tại $A$. Cạnh lớn nhất của tam giác là",
            options: ["$AB$", "$AC$", "$BC$", "chưa xác định được"],
            answer: 2,
            explain: "Góc vuông $A$ là góc lớn nhất, nên cạnh đối diện $BC$ (cạnh huyền) là cạnh lớn nhất."
          },
          {
            id: "d1q8", level: "vua", source: "SGK Bài 31 – BT 9.1",
            q: "Tam giác $ABC$ có $\\widehat{A} = 110^\\circ$, $\\widehat{B} = 30^\\circ$. Cạnh lớn nhất của tam giác $ABC$ là",
            options: ["$AB$", "$BC$", "$AC$", "$AB$ và $AC$ (bằng nhau)"],
            answer: 1,
            explain: "Góc $A$ tù nên tam giác $ABC$ là tam giác tù, cạnh đối diện góc tù là $BC$ lớn nhất. ($\\widehat{C} = 40^\\circ \\ne \\widehat{B}$ nên $AB \\ne AC$.)"
          },
          {
            id: "d1q9", level: "kho", source: "SGK Bài 31 – BT 9.3",
            q: "Một tam giác cân có một góc bằng $100^\\circ$. Cạnh lớn nhất của tam giác đó là",
            options: ["cạnh bên", "cạnh đáy", "ba cạnh bằng nhau", "chưa xác định được"],
            answer: 1,
            explain: "Hai góc ở đáy bằng nhau nên không thể cùng bằng $100^\\circ$; vậy góc $100^\\circ$ là góc ở đỉnh, mỗi góc đáy bằng $40^\\circ$. Góc ở đỉnh lớn nhất nên cạnh đối diện nó — cạnh đáy — là cạnh lớn nhất."
          },
          {
            id: "d1q10", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có $\\widehat{A} = 75^\\circ$ và $\\widehat{B} = 2\\widehat{C}$. Sắp xếp các cạnh theo thứ tự từ bé đến lớn.",
            options: ["$AB < AC < BC$", "$BC < AC < AB$", "$AC < AB < BC$", "$AB < BC < AC$"],
            answer: 0,
            explain: "$\\widehat{B} + \\widehat{C} = 180^\\circ - 75^\\circ = 105^\\circ$, tức $3\\widehat{C} = 105^\\circ$, nên $\\widehat{C} = 35^\\circ$, $\\widehat{B} = 70^\\circ$. Vậy $\\widehat{C} < \\widehat{B} < \\widehat{A}$, các cạnh đối diện: $AB < AC < BC$."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK Bài 31 – BT 9.2 (mở rộng)", maxPoints: 3,
            q: "Cho tam giác $ABC$, điểm $D$ nằm giữa $A$ và $C$ sao cho $CD = CB$ (hình dưới)." + figCDCB +
              "a) So sánh $AC$ và $BC$.<br>b) So sánh $\\widehat{BAC}$ và $\\widehat{ABC}$.<br>c) Biết $\\widehat{ACB} = 40^\\circ$. Tính $\\widehat{CBD}$ và chứng minh $\\widehat{ABC} > 70^\\circ$.",
            modelAnswer: "a) $D$ nằm giữa $A$ và $C$ nên $AC = AD + DC > DC$. Mà $DC = BC$ nên $AC > BC$.<br>" +
              "b) Trong tam giác $ABC$: góc $ABC$ đối diện cạnh $AC$, góc $BAC$ đối diện cạnh $BC$. Vì $AC > BC$ (câu a) nên $\\widehat{ABC} > \\widehat{BAC}$ (Định lí 1).<br>" +
              "c) Tam giác $CBD$ có $CD = CB$ nên cân tại $C$, suy ra $\\widehat{CBD} = \\widehat{CDB} = \\dfrac{180^\\circ - 40^\\circ}{2} = 70^\\circ$.<br>" +
              "Vì $D$ nằm giữa $A$ và $C$ nên tia $BD$ nằm giữa hai tia $BA$, $BC$, do đó $\\widehat{ABC} = \\widehat{ABD} + \\widehat{DBC} > \\widehat{DBC} = 70^\\circ$.",
            rubric: [
              { pts: 1, text: "Câu a: lập luận $AC = AD + DC > DC = BC$, kết luận $AC > BC$." },
              { pts: 1, text: "Câu b: chỉ đúng góc đối diện với $AC$, $BC$ và áp dụng Định lí 1: $\\widehat{ABC} > \\widehat{BAC}$." },
              { pts: 1, text: "Câu c: tam giác $CBD$ cân tại $C$, tính $\\widehat{CBD} = 70^\\circ$ (0,5 điểm); lập luận tia $BD$ nằm giữa để có $\\widehat{ABC} > 70^\\circ$ (0,5 điểm)." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK tr.61 – Định lí 2",
            q: "Trong tam giác $MNP$, cạnh đối diện với góc $N$ là",
            options: ["$MN$", "$NP$", "$MP$", "$MN$ và $NP$"],
            answer: 2,
            explain: "Cạnh đối diện với góc $N$ là cạnh không chứa đỉnh $N$, tức là $MP$."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.61 – Định lí 2",
            q: "Trong một tam giác, cạnh đối diện với góc lớn hơn là",
            options: ["cạnh lớn hơn", "cạnh nhỏ hơn", "cạnh huyền", "cạnh đáy"],
            answer: 0,
            explain: "Định lí 2: Trong một tam giác, cạnh đối diện với góc lớn hơn là cạnh lớn hơn."
          },
          {
            id: "d2q3", level: "de", source: "SGK tr.61 – HĐ3",
            q: "Tam giác $ABC$ trong hình dưới có $\\widehat{B} = 75^\\circ$, $\\widehat{C} = 40^\\circ$. Khẳng định nào sau đây đúng?" + fig7540,
            options: ["$AB > AC$", "$AB = AC$", "$AB = BC$", "$AC > AB$"],
            answer: 3,
            explain: "Cạnh đối diện góc $B$ là $AC$, cạnh đối diện góc $C$ là $AB$. Vì $\\widehat{B} > \\widehat{C}$ nên $AC > AB$."
          },
          {
            id: "d2q4", level: "de", source: "mới",
            q: "Tam giác $DEF$ có $DE = 5$ cm, $EF = 7$ cm, $DF = 6$ cm. Góc lớn nhất của tam giác $DEF$ là",
            options: ["$\\widehat{D}$", "$\\widehat{E}$", "$\\widehat{F}$", "$\\widehat{D}$ và $\\widehat{F}$ (bằng nhau)"],
            answer: 0,
            explain: "Cạnh lớn nhất là $EF = 7$ cm, góc đối diện với nó là $\\widehat{D}$, nên $\\widehat{D}$ lớn nhất."
          },
          {
            id: "d2q5", level: "vua", source: "SGK tr.61 – Luyện tập 2",
            q: "Tam giác $MNP$ có $\\widehat{M} = 52^\\circ$, $\\widehat{N} = 58^\\circ$. Các cạnh của tam giác theo thứ tự độ dài từ bé đến lớn là",
            options: ["$MN < MP < NP$", "$NP < MP < MN$", "$MP < NP < MN$", "$NP < MN < MP$"],
            answer: 1,
            explain: "$\\widehat{P} = 180^\\circ - 52^\\circ - 58^\\circ = 70^\\circ$. Vậy $\\widehat{M} < \\widehat{N} < \\widehat{P}$, các cạnh đối diện tương ứng: $NP < MP < MN$."
          },
          {
            id: "d2q6", level: "vua", source: "SGK tr.62 – Nhận xét",
            q: "Tam giác $ABC$ vuông tại $B$. Khẳng định nào sau đây đúng?",
            options: ["$AB > AC$", "$BC > AC$", "$AC > AB$ và $AC > BC$", "$AB = AC$"],
            answer: 2,
            explain: "Góc vuông $B$ là góc lớn nhất nên cạnh huyền $AC$ (đối diện góc $B$) là cạnh lớn nhất: $AC > AB$, $AC > BC$."
          },
          {
            id: "d2q7", level: "vua", source: "mới",
            q: "Tam giác $DEF$ có $\\widehat{D} = \\widehat{E} = 40^\\circ$. Khẳng định nào sau đây đúng?",
            options: ["$DE < DF = EF$", "$DF = EF < DE$", "$DF < EF < DE$", "$DE = DF = EF$"],
            answer: 1,
            explain: "$\\widehat{F} = 180^\\circ - 80^\\circ = 100^\\circ$. Hai góc $D$, $E$ bằng nhau nên $EF = DF$ (tam giác cân tại $F$). Góc $F$ tù, lớn nhất, nên cạnh đối diện $DE$ lớn nhất. Vậy $DF = EF < DE$."
          },
          {
            id: "d2q8", level: "vua", source: "mới",
            q: "Tam giác $ABC$ có $AB = 6$ cm, $AC = 6$ cm, $BC = 8$ cm. Khẳng định nào sau đây đúng?",
            options: ["$\\widehat{A} < \\widehat{B} = \\widehat{C}$", "$\\widehat{A} = \\widehat{B}$", "$\\widehat{B} > \\widehat{C}$", "$\\widehat{B} = \\widehat{C} < \\widehat{A}$"],
            answer: 3,
            explain: "$AB = AC$ nên $\\widehat{C} = \\widehat{B}$. Góc $A$ đối diện cạnh $BC = 8$ cm, góc $B$ đối diện cạnh $AC = 6$ cm; $BC > AC$ nên $\\widehat{A} > \\widehat{B}$. Vậy $\\widehat{B} = \\widehat{C} < \\widehat{A}$."
          },
          {
            id: "d2q9", level: "kho", source: "SBT Bài 31 – BT 9.2 (biến đổi)",
            q: "Tam giác $ABC$ cân tại $A$, điểm $D$ nằm giữa $B$ và $C$. Khẳng định nào sau đây đúng?",
            options: ["$AD > AB$", "$AD = AB$", "$AD < AB$", "$AD = BC$"],
            answer: 2,
            explain: "$\\widehat{ADB} + \\widehat{ADC} = 180^\\circ$ (kề bù) nên một trong hai góc này không nhọn. Nếu $\\widehat{ADB} \\ge 90^\\circ$ thì nó là góc lớn nhất của tam giác $ABD$, suy ra $AB > AD$. Nếu $\\widehat{ADC} \\ge 90^\\circ$ thì tương tự trong tam giác $ADC$: $AC > AD$, mà $AC = AB$. Vậy luôn có $AD < AB$."
          },
          {
            id: "d2q10", level: "kho", source: "SGK Bài 31 – BT 9.5",
            q: "Ba địa điểm $A$, $B$, $C$ là ba đỉnh của tam giác $ABC$ có góc $A$ tù, $AC = 400$ m. Đặt một loa tại điểm $M$ nằm giữa $A$ và $B$. Biết bán kính nghe rõ tiếng loa là $400$ m. Tại $C$ có nghe rõ tiếng loa không?",
            options: ["Có, vì $CM < 400$ m", "Không, vì $CM > 400$ m", "Có, vì $CM = 400$ m", "Chỉ nghe rõ khi $M$ là trung điểm của $AB$"],
            answer: 1,
            explain: "$M$ nằm giữa $A$ và $B$ nên trong tam giác $AMC$, góc $CAM$ chính là góc $A$, là góc tù. Cạnh đối diện góc tù là $CM$ lớn nhất: $CM > CA = 400$ m. Vậy tại $C$ không nghe rõ tiếng loa."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SBT Bài 31 – BT 9.1", maxPoints: 1.5,
            q: "Tam giác $ABC$ có cạnh $BC$ dài nhất. Chứng minh rằng $\\widehat{A} \\ge 60^\\circ$.",
            modelAnswer: "Cạnh $BC$ dài nhất nên $BC \\ge AC$ và $BC \\ge AB$. Góc $A$ đối diện cạnh $BC$, góc $B$ đối diện cạnh $AC$, góc $C$ đối diện cạnh $AB$, do đó $\\widehat{A} \\ge \\widehat{B}$ và $\\widehat{A} \\ge \\widehat{C}$ (Định lí 1; hai cạnh bằng nhau thì hai góc đối diện bằng nhau).<br>" +
              "Giả sử $\\widehat{A} < 60^\\circ$. Khi đó $\\widehat{B} \\le \\widehat{A} < 60^\\circ$ và $\\widehat{C} \\le \\widehat{A} < 60^\\circ$, nên $\\widehat{A} + \\widehat{B} + \\widehat{C} < 180^\\circ$, vô lí (tổng ba góc của tam giác bằng $180^\\circ$).<br>" +
              "Vậy $\\widehat{A} \\ge 60^\\circ$.",
            rubric: [
              { pts: 0.5, text: "Từ $BC$ dài nhất suy ra $\\widehat{A} \\ge \\widehat{B}$, $\\widehat{A} \\ge \\widehat{C}$ (chỉ đúng góc đối diện)." },
              { pts: 0.5, text: "Giả sử $\\widehat{A} < 60^\\circ$ thì $\\widehat{B}, \\widehat{C} < 60^\\circ$, tổng ba góc nhỏ hơn $180^\\circ$." },
              { pts: 0.5, text: "Chỉ ra mâu thuẫn và kết luận $\\widehat{A} \\ge 60^\\circ$." }
            ]
          },
          {
            id: "d2e2", level: "kho", source: "SGK Bài 31 – BT 9.4", maxPoints: 1.5,
            q: "Ba bạn Lan, Minh và Hoa đi đến trường tại địa điểm $D$ lần lượt theo ba con đường $AD$, $BD$ và $CD$. Biết ba điểm $A$, $B$, $C$ cùng nằm trên một đường thẳng, $B$ nằm giữa $A$ và $C$, góc $ACD$ là góc tù (hình dưới). Hỏi bạn nào đi xa nhất, bạn nào đi gần nhất? Vì sao?" + figTruong,
            modelAnswer: "Tam giác $BCD$ có $\\widehat{BCD}$ tù (vì $\\widehat{BCD} = \\widehat{ACD}$) nên cạnh đối diện góc tù là cạnh lớn nhất: $BD > CD$.<br>" +
              "Cũng vì tam giác $BCD$ có một góc tù nên $\\widehat{CBD}$ là góc nhọn. Suy ra $\\widehat{ABD} = 180^\\circ - \\widehat{CBD}$ (hai góc kề bù) là góc tù.<br>" +
              "Tam giác $ABD$ có $\\widehat{ABD}$ tù nên $AD > BD$.<br>" +
              "Vậy $AD > BD > CD$: bạn Lan (đi đường $AD$) đi xa nhất, bạn Hoa (đi đường $CD$) đi gần nhất.",
            rubric: [
              { pts: 0.5, text: "Trong tam giác $BCD$: góc $C$ tù nên $BD > CD$." },
              { pts: 0.5, text: "Chỉ ra $\\widehat{CBD}$ nhọn nên $\\widehat{ABD}$ tù, suy ra $AD > BD$." },
              { pts: 0.5, text: "Kết luận $AD > BD > CD$: Lan đi xa nhất, Hoa đi gần nhất." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.60 – Ví dụ 1",
            q: "Trong tam giác $ABC$, góc đối diện với cạnh $AC$ là",
            options: ["$\\widehat{A}$", "$\\widehat{C}$", "$\\widehat{B}$", "$\\widehat{A}$ và $\\widehat{C}$"],
            answer: 2,
            explain: "Cạnh $AC$ không chứa đỉnh $B$, nên góc đối diện với cạnh $AC$ là góc $B$."
          },
          {
            id: "d3q2", level: "de", source: "mới",
            q: "Tam giác $ABC$ có $AB = 5$ cm, $BC = 3$ cm, $AC = 6$ cm. Góc nhỏ nhất của tam giác $ABC$ là",
            options: ["$\\widehat{B}$", "$\\widehat{C}$", "ba góc bằng nhau", "$\\widehat{A}$"],
            answer: 3,
            explain: "Cạnh nhỏ nhất là $BC = 3$ cm, góc đối diện với nó là $\\widehat{A}$, nên $\\widehat{A}$ nhỏ nhất."
          },
          {
            id: "d3q3", level: "de", source: "SGK tr.61 – Ví dụ 2",
            q: "Tam giác $ABC$ có $\\widehat{A} = 80^\\circ$, $\\widehat{B} = 40^\\circ$. Cạnh lớn nhất của tam giác $ABC$ là",
            options: ["$BC$", "$AB$", "$AC$", "$AB$ và $BC$ (bằng nhau)"],
            answer: 0,
            explain: "$\\widehat{C} = 180^\\circ - 80^\\circ - 40^\\circ = 60^\\circ$. Góc $A$ lớn nhất nên cạnh đối diện $BC$ lớn nhất."
          },
          {
            id: "d3q4", level: "de", source: "SGK tr.62 – Nhận xét",
            q: "Khẳng định nào sau đây là <b>sai</b>?",
            options: ["Trong tam giác vuông, cạnh huyền là cạnh lớn nhất", "Trong một tam giác, cạnh lớn nhất đối diện với góc nhỏ nhất", "Trong tam giác tù, cạnh đối diện với góc tù là cạnh lớn nhất", "Trong một tam giác, góc nhỏ nhất đối diện với cạnh nhỏ nhất"],
            answer: 1,
            explain: "Cạnh lớn nhất đối diện với góc <b>lớn nhất</b> (Định lí 1, 2), nên khẳng định \"cạnh lớn nhất đối diện với góc nhỏ nhất\" là sai. Các khẳng định còn lại đều đúng."
          },
          {
            id: "d3q5", level: "vua", source: "SBT Bài 31 – Ví dụ 1",
            q: "Tam giác $ABC$ có $\\widehat{A} = 40^\\circ$, $\\widehat{C} = 65^\\circ$. Sắp xếp các cạnh theo thứ tự từ lớn đến bé.",
            options: ["$AB > AC > BC$", "$BC > AB > AC$", "$AC > BC > AB$", "$AC > AB > BC$"],
            answer: 3,
            explain: "$\\widehat{B} = 180^\\circ - 40^\\circ - 65^\\circ = 75^\\circ$. Vậy $\\widehat{B} > \\widehat{C} > \\widehat{A}$, các cạnh đối diện tương ứng: $AC > AB > BC$."
          },
          {
            id: "d3q6", level: "vua", source: "mới",
            q: "Tam giác $ABC$ cân tại $A$ có $\\widehat{B} = 50^\\circ$. So sánh $BC$ và $AB$.",
            options: ["$BC < AB$", "$BC = AB$", "$BC > AB$", "$BC = 2AB$"],
            answer: 2,
            explain: "$\\widehat{C} = \\widehat{B} = 50^\\circ$, $\\widehat{A} = 180^\\circ - 100^\\circ = 80^\\circ$. Góc $A$ (đối diện $BC$) lớn hơn góc $C$ (đối diện $AB$) nên $BC > AB$."
          },
          {
            id: "d3q7", level: "vua", source: "mới",
            q: "Tam giác $ABC$ có $AB = BC = 4$ cm, $AC = 5$ cm. Khẳng định nào sau đây đúng?",
            options: ["$\\widehat{A} = \\widehat{C} < \\widehat{B}$", "$\\widehat{A} = \\widehat{C} > \\widehat{B}$", "$\\widehat{A} = \\widehat{B}$", "$\\widehat{B} < \\widehat{A}$"],
            answer: 0,
            explain: "$AB = BC$ nên tam giác cân tại $B$: $\\widehat{A} = \\widehat{C}$. Góc $B$ đối diện cạnh $AC = 5$ cm lớn hơn cạnh $BC = 4$ cm (đối diện góc $A$), nên $\\widehat{B} > \\widehat{A}$. Vậy $\\widehat{A} = \\widehat{C} < \\widehat{B}$."
          },
          {
            id: "d3q8", level: "vua", source: "mới",
            q: "Tam giác $ABC$ vuông tại $A$ có $\\widehat{B} = 35^\\circ$. Sắp xếp các cạnh theo thứ tự từ bé đến lớn.",
            options: ["$AB < AC < BC$", "$AC < AB < BC$", "$BC < AC < AB$", "$AC < BC < AB$"],
            answer: 1,
            explain: "$\\widehat{C} = 90^\\circ - 35^\\circ = 55^\\circ$. Vậy $\\widehat{B} < \\widehat{C} < \\widehat{A}$, các cạnh đối diện tương ứng: $AC < AB < BC$."
          },
          {
            id: "d3q9", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có $AB = 3$ cm, $AC = 5$ cm. Khẳng định nào sau đây <b>chắc chắn</b> đúng?",
            options: ["$\\widehat{B}$ là góc nhọn", "$\\widehat{B}$ là góc tù", "$\\widehat{A}$ là góc nhọn", "$\\widehat{C}$ là góc nhọn"],
            answer: 3,
            explain: "$AC > AB$ nên $\\widehat{B} > \\widehat{C}$. Nếu $\\widehat{C} \\ge 90^\\circ$ thì $\\widehat{B} > 90^\\circ$, tổng hai góc đã vượt $180^\\circ$, vô lí. Vậy $\\widehat{C}$ chắc chắn nhọn. Góc $A$, góc $B$ có thể nhọn, vuông hoặc tù tuỳ độ dài $BC$."
          },
          {
            id: "d3q10", level: "kho", source: "SGK tr.61 – Tranh luận",
            q: "Tam giác $ABC$ có $\\widehat{A} = 95^\\circ$. Bạn Vuông nói: \"Cạnh $AB$ lớn nhất\". Bạn Tròn nói: \"Cạnh $BC$ lớn nhất\". Nhận định nào đúng?",
            options: ["Bạn Vuông đúng", "Bạn Tròn đúng", "Không bạn nào đúng", "Chưa đủ dữ kiện để kết luận"],
            answer: 1,
            explain: "Góc $A$ tù nên là góc lớn nhất; cạnh đối diện với góc $A$ là $BC$, nên $BC$ lớn nhất. Bạn Tròn đúng."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK Bài 31 – BT 9.1 (biến đổi)", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ có $\\widehat{A} = 105^\\circ$ và $\\widehat{B} = 2\\widehat{C}$.<br>a) Tính $\\widehat{B}$ và $\\widehat{C}$.<br>b) Sắp xếp các cạnh của tam giác $ABC$ theo thứ tự từ bé đến lớn.",
            modelAnswer: "a) Trong tam giác $ABC$: $\\widehat{B} + \\widehat{C} = 180^\\circ - \\widehat{A} = 180^\\circ - 105^\\circ = 75^\\circ$.<br>" +
              "Mà $\\widehat{B} = 2\\widehat{C}$ nên $3\\widehat{C} = 75^\\circ$, suy ra $\\widehat{C} = 25^\\circ$, $\\widehat{B} = 50^\\circ$.<br>" +
              "b) Ta có $\\widehat{C} < \\widehat{B} < \\widehat{A}$ ($25^\\circ < 50^\\circ < 105^\\circ$). Các cạnh đối diện với góc $C$, $B$, $A$ lần lượt là $AB$, $AC$, $BC$.<br>" +
              "Theo Định lí 2: $AB < AC < BC$.",
            rubric: [
              { pts: 0.5, text: "Tính $\\widehat{B} + \\widehat{C} = 75^\\circ$ và lập được $3\\widehat{C} = 75^\\circ$." },
              { pts: 0.5, text: "Tính đúng $\\widehat{C} = 25^\\circ$, $\\widehat{B} = 50^\\circ$." },
              { pts: 0.5, text: "Xác định đúng cạnh đối diện và kết luận $AB < AC < BC$." }
            ]
          },
          {
            id: "d3e2", level: "kho", source: "mới", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ vuông tại $A$, điểm $M$ nằm giữa $A$ và $C$. Chứng minh rằng $BM < BC$." + figVuongM,
            modelAnswer: "Tam giác $ABM$ vuông tại $A$ nên $\\widehat{AMB}$ là góc nhọn.<br>" +
              "Vì $M$ nằm giữa $A$ và $C$ nên $\\widehat{AMB}$ và $\\widehat{BMC}$ là hai góc kề bù: $\\widehat{BMC} = 180^\\circ - \\widehat{AMB} > 90^\\circ$, tức $\\widehat{BMC}$ là góc tù.<br>" +
              "Trong tam giác $BMC$, cạnh $BC$ đối diện với góc tù $BMC$ nên là cạnh lớn nhất. Vậy $BM < BC$.",
            rubric: [
              { pts: 0.5, text: "Chỉ ra $\\widehat{AMB}$ nhọn (tam giác $ABM$ vuông tại $A$)." },
              { pts: 0.5, text: "Suy ra $\\widehat{BMC}$ tù (kề bù với góc nhọn)." },
              { pts: 0.5, text: "Trong tam giác $BMC$, cạnh đối diện góc tù lớn nhất, kết luận $BM < BC$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "mới",
            q: "Tam giác $ABC$ có $\\widehat{A} : \\widehat{B} : \\widehat{C} = 3 : 4 : 5$. Cạnh lớn nhất và cạnh nhỏ nhất của tam giác lần lượt là",
            options: ["$AB$ và $BC$", "$BC$ và $AB$", "$AC$ và $BC$", "$AB$ và $AC$"],
            answer: 0,
            explain: "$\\widehat{A} = 45^\\circ$, $\\widehat{B} = 60^\\circ$, $\\widehat{C} = 75^\\circ$. Góc $C$ lớn nhất nên cạnh đối diện $AB$ lớn nhất; góc $A$ nhỏ nhất nên cạnh đối diện $BC$ nhỏ nhất."
          },
          {
            id: "d4q2", level: "vua", source: "mới",
            q: "Tam giác $ABC$ có $\\widehat{B} = 45^\\circ$, góc kề bù với góc $ACB$ bằng $100^\\circ$. Sắp xếp các cạnh theo thứ tự từ bé đến lớn.",
            options: ["$BC < AC < AB$", "$AB < BC < AC$", "$AC < AB < BC$", "$AC < BC < AB$"],
            answer: 3,
            explain: "$\\widehat{ACB} = 180^\\circ - 100^\\circ = 80^\\circ$, $\\widehat{A} = 180^\\circ - 45^\\circ - 80^\\circ = 55^\\circ$. Vậy $\\widehat{B} < \\widehat{A} < \\widehat{C}$, các cạnh đối diện: $AC < BC < AB$."
          },
          {
            id: "d4q3", level: "kho", source: "SGK Bài 31 – BT 9.3 (biến đổi)",
            q: "Một tam giác cân có một góc bằng $50^\\circ$. Về cạnh lớn nhất của tam giác đó, ta có thể kết luận gì?",
            options: ["Cạnh đáy là cạnh lớn nhất", "Hai cạnh bên là hai cạnh lớn nhất", "Chưa đủ dữ kiện để xác định", "Ba cạnh bằng nhau"],
            answer: 2,
            explain: "Nếu $50^\\circ$ là góc ở đỉnh thì hai góc đáy bằng $65^\\circ$, lớn hơn góc đỉnh → hai cạnh bên lớn hơn cạnh đáy. Nếu $50^\\circ$ là góc ở đáy thì góc đỉnh bằng $80^\\circ$, lớn nhất → cạnh đáy lớn nhất. Hai trường hợp cho kết quả khác nhau nên chưa đủ dữ kiện."
          },
          {
            id: "d4q4", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có $AB < AC$. Trên cạnh $AC$ lấy điểm $D$ sao cho $AD = AB$. Khẳng định nào sau đây đúng?",
            options: ["$\\widehat{BDC}$ là góc nhọn", "$BC > BD$", "$BD > BC$", "$\\widehat{ABC} < \\widehat{ACB}$"],
            answer: 1,
            explain: "Tam giác $ABD$ cân tại $A$ nên $\\widehat{ADB}$ là góc ở đáy, là góc nhọn. Suy ra $\\widehat{BDC}$ (kề bù) là góc tù. Trong tam giác $BDC$, cạnh $BC$ đối diện góc tù nên $BC > BD$. Ngoài ra $AC > AB$ nên $\\widehat{ABC} > \\widehat{ACB}$."
          },
          {
            id: "d4q5", level: "kho", source: "SBT Bài 31 – Ví dụ 2",
            q: "Tam giác $ABC$ có $AB < AC$, đường cao $AH$ ($H$ nằm giữa $B$ và $C$). Khẳng định nào sau đây đúng?",
            options: ["$\\widehat{HAB} > \\widehat{HAC}$", "$\\widehat{HAB} = \\widehat{HAC}$", "$\\widehat{HAB} < \\widehat{HAC}$", "$\\widehat{HAB} + \\widehat{HAC} = 90^\\circ$"],
            answer: 2,
            explain: "$AB < AC$ nên $\\widehat{C} < \\widehat{B}$. Trong các tam giác vuông $ABH$, $ACH$: $\\widehat{HAB} = 90^\\circ - \\widehat{B}$, $\\widehat{HAC} = 90^\\circ - \\widehat{C}$, nên $\\widehat{HAB} < \\widehat{HAC}$. (Tổng $\\widehat{HAB} + \\widehat{HAC} = \\widehat{BAC}$, không nhất thiết bằng $90^\\circ$.)"
          },
          {
            id: "d4q6", level: "kho", source: "mới",
            q: "Cho tam giác $ABC$, điểm $D$ nằm giữa $B$ và $C$ sao cho $\\widehat{ADB}$ là góc tù. Khẳng định nào sau đây <b>chắc chắn</b> đúng?",
            options: ["$AC > AD$ và $AB < AD$", "$AB < AD$", "$AC < AD$", "$AB > AD$"],
            answer: 3,
            explain: "Trong tam giác $ABD$, $\\widehat{ADB}$ tù nên cạnh đối diện $AB$ là cạnh lớn nhất: $AB > AD$. Còn $\\widehat{ADC}$ là góc nhọn nên chưa so sánh được ngay $AC$ với $AD$."
          },
          {
            id: "d4q7", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có chu vi $24$ cm, $AB = 7$ cm và $BC - AC = 3$ cm. Khẳng định nào sau đây đúng?",
            options: ["$\\widehat{A} < \\widehat{B} = \\widehat{C}$", "$\\widehat{B} = \\widehat{C} < \\widehat{A}$", "$\\widehat{A} = \\widehat{B} < \\widehat{C}$", "$\\widehat{C} < \\widehat{B} < \\widehat{A}$"],
            answer: 1,
            explain: "$BC + AC = 24 - 7 = 17$ cm, $BC - AC = 3$ cm nên $BC = 10$ cm, $AC = 7$ cm. Vì $AB = AC$ nên $\\widehat{C} = \\widehat{B}$; $BC > AC$ nên $\\widehat{A} > \\widehat{B}$. Vậy $\\widehat{B} = \\widehat{C} < \\widehat{A}$."
          },
          {
            id: "d4q8", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có $\\widehat{B} = 60^\\circ$ và $AB < BC$. Khẳng định nào sau đây đúng?",
            options: ["$AB < AC < BC$", "$AC < AB < BC$", "$AB < BC < AC$", "$AC = BC$"],
            answer: 0,
            explain: "$AB < BC$ nên $\\widehat{C} < \\widehat{A}$, mà $\\widehat{A} + \\widehat{C} = 120^\\circ$, nên $\\widehat{C} < 60^\\circ < \\widehat{A}$, tức $\\widehat{C} < \\widehat{B} < \\widehat{A}$. Các cạnh đối diện: $AB < AC < BC$."
          },
          {
            id: "d4q9", level: "kho", source: "SBT Bài 31 – BT 9.1",
            q: "Tam giác $ABC$ có $BC$ là cạnh dài nhất. Khẳng định nào sau đây <b>chắc chắn</b> đúng?",
            options: ["$\\widehat{A} < 60^\\circ$", "$\\widehat{A} \\ge 60^\\circ$", "$\\widehat{A}$ là góc tù", "$\\widehat{B} > 60^\\circ$"],
            answer: 1,
            explain: "$BC$ dài nhất nên $\\widehat{A} \\ge \\widehat{B}$, $\\widehat{A} \\ge \\widehat{C}$. Nếu $\\widehat{A} < 60^\\circ$ thì tổng ba góc nhỏ hơn $180^\\circ$, vô lí. Vậy $\\widehat{A} \\ge 60^\\circ$ (góc $A$ chưa chắc tù, ví dụ tam giác đều)."
          },
          {
            id: "d4q10", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có $\\widehat{B} = 70^\\circ$, $\\widehat{C} = 40^\\circ$. Tia phân giác của góc $A$ cắt $BC$ tại $D$. Khẳng định nào sau đây đúng?",
            options: ["$AB < AD < AC$", "$AB < AC < AD$", "$AC < AB < AD$", "$AD < AB < AC$"],
            answer: 3,
            explain: "$\\widehat{BAC} = 70^\\circ$ nên $\\widehat{BAD} = \\widehat{DAC} = 35^\\circ$. Tam giác $ABD$: $\\widehat{ADB} = 180^\\circ - 70^\\circ - 35^\\circ = 75^\\circ > \\widehat{B} = 70^\\circ$ nên $AB > AD$. Tam giác $ABC$: $\\widehat{B} > \\widehat{C}$ nên $AC > AB$. Vậy $AD < AB < AC$."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 31 – BT 9.2", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ cân tại $A$, hai điểm $D$, $E$ nằm trên đường thẳng $BC$ sao cho $D$ nằm giữa $B$ và $C$, $C$ nằm giữa $D$ và $E$ (hình dưới). Chứng minh rằng $AD < AC < AE$." + figADE,
            modelAnswer: "Tam giác $ABC$ cân tại $A$ nên $\\widehat{ABC} = \\widehat{ACB}$; hai góc ở đáy này đều là góc nhọn.<br>" +
              "• <b>Chứng minh $AC < AE$:</b> $C$ nằm giữa $D$ và $E$ nên $B$, $C$, $E$ thẳng hàng theo thứ tự đó; $\\widehat{ACE}$ kề bù với góc nhọn $\\widehat{ACB}$ nên $\\widehat{ACE}$ là góc tù. Trong tam giác $ACE$, cạnh $AE$ đối diện góc tù nên $AE > AC$.<br>" +
              "• <b>Chứng minh $AD < AC$:</b> Trong tam giác $ABD$: $\\widehat{ADB} = 180^\\circ - \\widehat{ABD} - \\widehat{BAD} < 180^\\circ - \\widehat{ABC}$.<br>" +
              "Mà $\\widehat{ADC} = 180^\\circ - \\widehat{ADB}$ (kề bù) nên $\\widehat{ADC} > \\widehat{ABC} = \\widehat{ACB}$, tức $\\widehat{ADC} > \\widehat{ACD}$.<br>" +
              "Trong tam giác $ADC$: cạnh $AC$ đối diện $\\widehat{ADC}$, cạnh $AD$ đối diện $\\widehat{ACD}$, nên $AC > AD$ (Định lí 2).<br>" +
              "Vậy $AD < AC < AE$.",
            rubric: [
              { pts: 0.5, text: "Chỉ ra $\\widehat{ACE}$ tù (kề bù với góc nhọn ở đáy), suy ra $AE > AC$." },
              { pts: 0.5, text: "Chứng minh $\\widehat{ADC} > \\widehat{ACD}$ (qua tổng ba góc tam giác $ABD$ và góc kề bù), hoặc lập luận tương đương." },
              { pts: 0.5, text: "Áp dụng Định lí 2 trong tam giác $ADC$ được $AD < AC$, kết luận $AD < AC < AE$." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 31 – BT 9.4", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ với $AB > AC$. Gọi $M$ là trung điểm của cạnh $BC$.<br>a) So sánh hai góc $MAB$ và $MAC$. (Gợi ý: lấy điểm $P$ sao cho $M$ là trung điểm của $AP$.)<br>b) Tia phân giác của góc $BAC$ cắt $BC$ tại $D$. Hỏi $D$ thuộc đoạn thẳng $MB$ hay đoạn thẳng $MC$? Vì sao?" + figTrungTuyen,
            modelAnswer: "a) Lấy điểm $P$ sao cho $M$ là trung điểm của $AP$. Xét $\\triangle AMC$ và $\\triangle PMB$ có: $MC = MB$ ($M$ là trung điểm $BC$); $\\widehat{AMC} = \\widehat{PMB}$ (đối đỉnh); $MA = MP$ (cách lấy $P$).<br>" +
              "Vậy $\\triangle AMC = \\triangle PMB$ (c.g.c), suy ra $AC = PB$ và $\\widehat{MAC} = \\widehat{MPB}$.<br>" +
              "Do $AB > AC$ nên $AB > PB$. Trong tam giác $ABP$: $AB > PB$ nên $\\widehat{APB} > \\widehat{BAP}$, tức $\\widehat{MPB} > \\widehat{MAB}$. Vậy $\\widehat{MAC} > \\widehat{MAB}$.<br>" +
              "b) $\\widehat{DAB} = \\widehat{DAC}$ ($AD$ là phân giác). Ta có $2\\widehat{MAC} > \\widehat{MAC} + \\widehat{MAB} = \\widehat{BAC} = 2\\widehat{DAC}$, nên $\\widehat{MAC} > \\widehat{DAC}$.<br>" +
              "Do đó tia $AD$ nằm giữa hai tia $AM$ và $AC$, tức $D$ thuộc đoạn thẳng $MC$.",
            rubric: [
              { pts: 0.5, text: "Chứng minh $\\triangle AMC = \\triangle PMB$ (c.g.c), suy ra $AC = PB$, $\\widehat{MAC} = \\widehat{MPB}$." },
              { pts: 0.5, text: "Từ $AB > PB$ áp dụng Định lí 1 trong tam giác $ABP$, kết luận $\\widehat{MAC} > \\widehat{MAB}$." },
              { pts: 0.5, text: "Câu b: suy ra $\\widehat{MAC} > \\widehat{DAC}$ và kết luận $D$ thuộc đoạn $MC$." }
            ]
          }
        ]
      }
    ]
  });
})();
