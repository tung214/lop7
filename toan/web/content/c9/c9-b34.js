(function () {
  // ===== Hình vẽ hình học bằng SVG (currentColor để hợp chế độ sáng/tối) =====
  // o = { w, h, max, pts: {A:[x,y],...},
  //       segs: [[P, Q, "dash|red|line"]]   (line = kéo dài hai phía),
  //       ticks: [[P, Q, k, t]]               (k gạch đánh dấu cạnh bằng nhau, đặt tại vị trí t trên PQ, mặc định 0.5),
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
      var tt = t[3] == null ? 0.5 : t[3], m = [a[0] + (b[0] - a[0]) * tt, a[1] + (b[1] - a[1]) * tt];
      for (var i = 0; i < k; i++) {
        var d = (i - (k - 1) / 2) * 4, c = [m[0] + u[0] * d, m[1] + u[1] * d];
        s += ln([c[0] + n[0] * 5, c[1] + n[1] * 5], [c[0] - n[0] * 5, c[1] - n[1] * 5], 'stroke="currentColor" stroke-width="1.3"');
      }
    });
    (o.right || []).forEach(function (r) {
      var v = P[r[0]], ua = unit(sub(P[r[1]], v)), ub = unit(sub(P[r[2]], v)), z = 8;
      s += '<path d="M' + f(v[0] + ua[0] * z) + ' ' + f(v[1] + ua[1] * z) + ' L' + f(v[0] + (ua[0] + ub[0]) * z) + ' ' + f(v[1] + (ua[1] + ub[1]) * z) +
        ' L' + f(v[0] + ub[0] * z) + ' ' + f(v[1] + ub[1] * z) + '" fill="none" stroke="currentColor" stroke-width="1.2"/>';
    });
    (o.arcs || []).forEach(function (r) {
      var v = P[r[0]], ua = unit(sub(P[r[1]], v)), ub = unit(sub(P[r[2]], v)), k = r[3] || 1;
      var sw = (ua[0] * ub[1] - ua[1] * ub[0]) > 0 ? 1 : 0;
      for (var i = 0; i < k; i++) {
        var R = (o.arcR || 16) + 4 * i;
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
  function mid(A, B) { return along(A, B, 0.5); }
  function dist(A, B) { return Math.sqrt((A[0] - B[0]) * (A[0] - B[0]) + (A[1] - B[1]) * (A[1] - B[1])); }
  function foot(Pt, A, B) {   // chân đường vuông góc hạ từ Pt xuống đường thẳng AB
    var dx = B[0] - A[0], dy = B[1] - A[1], t = ((Pt[0] - A[0]) * dx + (Pt[1] - A[1]) * dy) / (dx * dx + dy * dy);
    return along(A, B, t);
  }
  function centroid(A, B, C) { return [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; }
  function incenter(A, B, C) {   // giao điểm ba đường phân giác
    var a = dist(B, C), b = dist(C, A), c = dist(A, B), p = a + b + c;
    return [(a * A[0] + b * B[0] + c * C[0]) / p, (a * A[1] + b * B[1] + c * C[1]) / p];
  }
  function bisFoot(V, P, Q) {   // chân đường phân giác kẻ từ V xuống cạnh PQ
    var p = dist(V, P), q = dist(V, Q);
    return along(P, Q, p / (p + q));
  }

  // ----- các hình dùng trong bài -----
  var tA = [115, 22], tB = [40, 172], tC = [268, 172];
  var figTrungTuyen = fig({
    pts: { A: tA, B: tB, C: tC, M: mid(tB, tC) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "M", "red"]],
    ticks: [["B", "M", 1], ["M", "C", 1]], off: { M: [0, 15] }
  });
  var gG = centroid(tA, tB, tC);
  var figTrongTam = fig({
    pts: { A: tA, B: tB, C: tC, M: mid(tB, tC), N: mid(tA, tC), P: mid(tA, tB), G: gG },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "M"], ["B", "N"], ["C", "P"]],
    ticks: [["B", "M", 1], ["M", "C", 1], ["A", "N", 2], ["N", "C", 2], ["A", "P", 3], ["P", "B", 3]],
    off: { M: [0, 15], N: [12, -6], P: [-12, -4], G: [-4, 15] }
  });
  var figPhanGiac = fig({
    pts: { A: tA, B: tB, C: tC, D: bisFoot(tA, tB, tC) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "D", "red"]],
    arcs: [["A", "B", "D", 1], ["A", "D", "C", 2]], arcR: 22, off: { D: [0, 15] }
  });
  var iI = incenter(tA, tB, tC);
  var pA = [110, 26], pB = [30, 172], pC = [275, 172], pI = incenter(pA, pB, pC);
  var figGiaoPG = fig({
    pts: { A: pA, B: pB, C: pC, D: bisFoot(pA, pB, pC), E: bisFoot(pB, pC, pA), F: bisFoot(pC, pA, pB), I: pI,
      H: foot(pI, pB, pC), K: foot(pI, pA, pC), L: foot(pI, pA, pB) },
    names: ["A", "B", "C", "I", "H", "K", "L"],
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "D"], ["B", "E"], ["C", "F"],
      ["I", "H", "red dash"], ["I", "K", "red dash"], ["I", "L", "red dash"]],
    right: [["H", "B", "I"], ["K", "A", "I"], ["L", "A", "I"]],
    off: { H: [0, 15], K: [10, -10], L: [-12, -6], I: [13, 6] }
  });
  var cA = [150, 26], cB = [55, 172], cC = [245, 172], cI = incenter(cA, cB, cC);
  var figCanI = fig({
    pts: { A: cA, B: cB, C: cC, I: cI, M: mid(cB, cC) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "I"], ["C", "I"], ["A", "M", "red"]],
    ticks: [["A", "B", 1], ["A", "C", 1]],
    arcs: [["A", "B", "M", 1], ["A", "M", "C", 1], ["B", "C", "I", 2], ["B", "I", "A", 2], ["C", "A", "I", 3], ["C", "I", "B", 3]],
    arcR: 14, off: { M: [0, 15], I: [12, -6] }
  });
  var bA = [95, 25], bB = [40, 170], bC = [262, 170], bI = incenter(bA, bB, bC);
  var figBIC = fig({
    pts: { A: bA, B: bB, C: bC, I: bI },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "I", "red"], ["C", "I", "red"]],
    arcs: [["B", "C", "I", 1], ["B", "I", "A", 1], ["C", "A", "I", 2], ["C", "I", "B", 2]], arcR: 18,
    off: { I: [0, -13] }
  });
  // Đề 1 – tự luận
  var figD1E1 = fig({
    pts: { A: tA, B: tB, C: tC, M: mid(tB, tC), N: mid(tA, tC), G: gG },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "M"], ["B", "N"]],
    ticks: [["B", "M", 1], ["M", "C", 1], ["A", "N", 2], ["N", "C", 2]],
    off: { M: [0, 15], N: [12, -6], G: [-4, 15] }
  });
  var figD1E2 = fig({
    pts: { A: tA, B: tB, C: tC, M: bisFoot(tA, tB, tC), N: bisFoot(tB, tC, tA), I: iI },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "M"], ["B", "N"], ["C", "I", "dash"]],
    arcs: [["A", "B", "M", 1], ["A", "M", "C", 1], ["B", "C", "N", 2], ["B", "N", "A", 2]], arcR: 20,
    off: { M: [0, 15], N: [12, -6], I: [2, -13] }
  });
  // Đề 2 – tự luận (tam giác cân)
  var kA = [150, 26], kB = [55, 172], kC = [245, 172];
  var figD2E1 = fig({
    pts: { A: kA, B: kB, C: kC, E: bisFoot(kB, kC, kA), F: bisFoot(kC, kA, kB) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "E"], ["C", "F"]],
    ticks: [["A", "B", 1], ["A", "C", 1]],
    arcs: [["B", "C", "E", 1], ["B", "E", "A", 1], ["C", "A", "F", 1], ["C", "F", "B", 1]], arcR: 18,
    off: { E: [13, -4], F: [-13, -4] }
  });
  var figD2E2 = fig({
    pts: { A: kA, B: kB, C: kC, N: mid(kA, kC), P: mid(kA, kB) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "N"], ["C", "P"]],
    ticks: [["A", "P", 2], ["P", "B", 2], ["A", "N", 2], ["N", "C", 2]],
    off: { N: [13, -4], P: [-13, -4] }
  });
  // Đề 3 – trắc nghiệm và tự luận
  var figD3Q3 = fig({
    pts: { A: tA, B: tB, C: tC, M: mid(tB, tC), N: mid(tA, tC), P: mid(tA, tB), G: gG },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "M", "dash"], ["B", "N"], ["C", "P"]],
    ticks: [["A", "N", 2], ["N", "C", 2], ["A", "P", 3], ["P", "B", 3]],
    off: { M: [0, 15], N: [12, -6], P: [-12, -4], G: [-13, 6] }
  });
  var dD = incenter(tA, tB, tC);
  var figD3E1 = fig({
    pts: { A: tA, B: tB, C: tC, D: dD, P: foot(dD, tB, tC), Q: foot(dD, tC, tA), R: foot(dD, tA, tB) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "D"], ["C", "D"], ["A", "D", "dash"],
      ["D", "P", "red"], ["D", "Q", "red"], ["D", "R", "red"]],
    right: [["P", "C", "D"], ["Q", "C", "D"], ["R", "B", "D"]],
    arcs: [["B", "C", "D", 1], ["B", "D", "A", 1], ["C", "A", "D", 2], ["C", "D", "B", 2]], arcR: 20,
    off: { P: [0, 15], Q: [10, -11], R: [-13, -4], D: [-14, 2] }
  });
  var eA = [150, 24], eB = [66, 170], eC = [234, 170], eI = incenter(eA, eB, eC);
  var figD3E2 = fig({
    pts: { A: eA, B: eB, C: eC, M: mid(eB, eC), N: mid(eA, eC), I: eI },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "M"], ["B", "N"]],
    ticks: [["A", "B", 1], ["B", "C", 1, 0.3], ["A", "C", 1, 0.3]],
    arcs: [["A", "B", "M", 1], ["A", "M", "C", 1], ["B", "C", "N", 2], ["B", "N", "A", 2]], arcR: 20,
    off: { M: [0, 15], N: [13, -4], I: [12, -8] }
  });
  // Đề 4 – tự luận
  var jA = [120, 26], jB = [40, 172], jC = [272, 172], jI = incenter(jA, jB, jC);
  var jJ = along(jA, jB, (jI[1] - jA[1]) / (jB[1] - jA[1])), jK = along(jA, jC, (jI[1] - jA[1]) / (jC[1] - jA[1]));
  var figD4E1 = fig({
    pts: { A: jA, B: jB, C: jC, I: jI, J: jJ, K: jK },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "I"], ["C", "I"], ["J", "K", "red"]],
    arcs: [["B", "C", "I", 1], ["B", "I", "A", 1], ["C", "A", "I", 2], ["C", "I", "B", 2]], arcR: 18,
    off: { I: [0, 14], J: [-13, -2], K: [13, -2] }
  });
  var uA = [172, 26], uB = [45, 120], uC = [255, 120], uM = mid(uB, uC), uD = [2 * uM[0] - uA[0], 2 * uM[1] - uA[1]];
  var uE = mid(uA, uB), uF = mid(uA, uC), uU = centroid(uA, uB, uD), uV = centroid(uA, uC, uD);
  var figD4E2 = fig({
    h: 245, max: 300,
    pts: { A: uA, B: uB, C: uC, M: uM, D: uD, E: uE, F: uF, U: uU, V: uV },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "D"], ["B", "D", "dash"], ["C", "D", "dash"], ["D", "E", "red"], ["D", "F", "red"]],
    ticks: [["B", "M", 1], ["M", "C", 1], ["A", "M", 2], ["M", "D", 2], ["A", "E", 3], ["E", "B", 3], ["A", "F", 4], ["F", "C", 4]],
    off: { M: [-12, -9], U: [-6, -12], V: [10, -10], D: [0, 14], E: [-13, -4], F: [13, -4] }
  });

  registerLesson({
    id: "c9-b34",
    chapter: 9,
    kind: "lesson",
    title: "Bài 34. Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác",
    sgkPages: [72, 76],
    sbtPages: [53, 55],
    objectives: [
      "Nhận biết đường trung tuyến, đường phân giác của tam giác",
      "Nhận biết sự đồng quy của ba đường trung tuyến; trọng tâm $G$ và các tỉ số $AG = \\frac{2}{3}AM$, $GM = \\frac{1}{3}AM$, $AG = 2GM$",
      "Nhận biết sự đồng quy của ba đường phân giác; giao điểm của ba đường phân giác cách đều ba cạnh",
      "Vận dụng các tính chất trên để tính độ dài, tính góc và chứng minh"
    ],

    theory: [
      {
        heading: "1. Đường trung tuyến của tam giác",
        html: "Đoạn thẳng $AM$ nối đỉnh $A$ của tam giác $ABC$ với <b>trung điểm</b> $M$ của cạnh $BC$ gọi là <b>đường trung tuyến</b> (xuất phát từ đỉnh $A$, hay ứng với cạnh $BC$) của tam giác $ABC$. Đôi khi đường thẳng $AM$ cũng được gọi là đường trung tuyến." +
          figTrungTuyen +
          "Mỗi tam giác có <b>ba</b> đường trung tuyến."
      },
      {
        heading: "2. Sự đồng quy của ba đường trung tuyến – trọng tâm",
        html: "<b>Định lí 1.</b> Ba đường trung tuyến của một tam giác cùng đi qua một điểm (đồng quy tại một điểm). Điểm đó cách mỗi đỉnh một khoảng bằng $\\frac{2}{3}$ độ dài đường trung tuyến đi qua đỉnh ấy." +
          figTrongTam +
          "Điểm đồng quy $G$ của ba đường trung tuyến gọi là <b>trọng tâm</b> của tam giác. Với các trung tuyến $AM$, $BN$, $CP$:" +
          "$$\\frac{GA}{MA} = \\frac{GB}{NB} = \\frac{GC}{PC} = \\frac{2}{3}.$$" +
          "<ul><li>$GA = \\frac{2}{3}MA$, $GM = \\frac{1}{3}MA$, suy ra $GA = 2GM$ (tương tự $GB = 2GN$, $GC = 2GP$).</li>" +
          "<li>Muốn xác định trọng tâm, chỉ cần vẽ <b>hai</b> đường trung tuyến; giao điểm của chúng là trọng tâm. Hoặc lấy trên một trung tuyến $AM$ điểm $G$ với $AG = \\frac{2}{3}AM$.</li>" +
          "<li>Miếng bìa hình tam giác đặt lên giá nhọn tại trọng tâm thì thăng bằng.</li></ul>"
      },
      {
        heading: "3. Đường phân giác của tam giác",
        html: "Trong tam giác $ABC$, tia phân giác của góc $A$ cắt cạnh $BC$ tại $D$ thì đoạn thẳng $AD$ gọi là <b>đường phân giác</b> (xuất phát từ đỉnh $A$) của tam giác $ABC$. Đôi khi đường thẳng $AD$ cũng được gọi là đường phân giác." +
          figPhanGiac +
          "Mỗi tam giác có <b>ba</b> đường phân giác. Nhắc lại: mọi điểm trên tia phân giác của một góc cách đều hai cạnh của góc đó; ngược lại, điểm nằm bên trong góc và cách đều hai cạnh của góc thì nằm trên tia phân giác của góc đó."
      },
      {
        heading: "4. Sự đồng quy của ba đường phân giác",
        html: "<b>Định lí 2.</b> Ba đường phân giác của một tam giác đồng quy tại một điểm. Điểm này <b>cách đều ba cạnh</b> của tam giác đó." +
          figGiaoPG +
          "Các đường phân giác $AD$, $BE$, $CF$ (xuất phát từ $A$, $B$, $C$) đồng quy tại $I$ và $IH = IK = IL$ ($IH \\perp BC$, $IK \\perp CA$, $IL \\perp AB$)." +
          "<ul><li>Giao điểm của <b>hai</b> đường phân giác đã là giao điểm của ba đường phân giác: nếu hai phân giác $AM$, $BN$ cắt nhau tại $I$ thì $CI$ là tia phân giác của góc $C$.</li>" +
          "<li>Trong tam giác cân tại $A$, giao điểm của ba đường phân giác nằm trên đường trung tuyến xuất phát từ $A$. Trong tam giác đều, giao điểm ba đường phân giác cũng là trọng tâm.</li>" +
          "<li>Nếu $I$ là giao điểm ba đường phân giác thì $\\widehat{IBC} = \\frac{1}{2}\\widehat{B}$, $\\widehat{ICB} = \\frac{1}{2}\\widehat{C}$, nên $\\widehat{BIC} = 180^\\circ - \\frac{\\widehat{B} + \\widehat{C}}{2} = 90^\\circ + \\frac{\\widehat{A}}{2}$.</li></ul>"
      }
    ],

    skills: [
      "<b>Tính độ dài với trọng tâm:</b> chia trung tuyến thành 3 phần bằng nhau: đoạn từ đỉnh đến $G$ chiếm 2 phần, đoạn từ $G$ đến trung điểm chiếm 1 phần. Vậy $AG = \\frac{2}{3}AM$, $GM = \\frac{1}{3}AM$, $AG = 2GM$, $AM = 3GM = \\frac{3}{2}AG$.",
      "<b>Chứng minh một điểm là trọng tâm:</b> chỉ ra nó là giao điểm của hai đường trung tuyến; hoặc nó nằm trên một trung tuyến và cách đỉnh $\\frac{2}{3}$ trung tuyến đó.",
      "<b>Chứng minh một đường đi qua trung điểm:</b> chỉ ra đường đó đi qua một đỉnh và trọng tâm của một tam giác thích hợp (khi đó nó là đường trung tuyến).",
      "<b>Dùng giao điểm ba đường phân giác:</b> $I$ cách đều ba cạnh; $AI$, $BI$, $CI$ chia đôi các góc $A$, $B$, $C$. Muốn tính $\\widehat{BIC}$: tính $\\widehat{B} + \\widehat{C} = 180^\\circ - \\widehat{A}$, lấy một nửa, rồi lấy $180^\\circ$ trừ đi.",
      "<b>Lỗi hay gặp:</b> nhầm $AG = \\frac{2}{3}AM$ thành $GM = \\frac{2}{3}AM$; nhầm đường trung tuyến (đi qua trung điểm cạnh đối diện) với đường phân giác (chia đôi góc); nghĩ giao điểm ba phân giác cách đều ba <b>đỉnh</b> (thực ra cách đều ba <b>cạnh</b>)."
    ],

    examples: [
      {
        q: "Cho tam giác $ABC$ với $AM$ là đường trung tuyến và $G$ là trọng tâm.<br>a) Chứng minh $GA = 2GM$.<br>b) Biết $GM = 2$ cm, tính $GA$ và $AM$.",
        solution: "a) Vì $G$ là trọng tâm tam giác $ABC$ nên $\\dfrac{GA}{MA} = \\dfrac{2}{3}$ hay $GA = \\dfrac{2}{3}MA$.<br>" +
          "Ta có $GM = MA - GA = MA - \\dfrac{2}{3}MA = \\dfrac{1}{3}MA$.<br>" +
          "Vậy $GA = \\dfrac{2}{3}MA = 2 \\cdot \\dfrac{1}{3}MA = 2GM$.<br>" +
          "b) $GA = 2GM = 4$ cm; $AM = GA + GM = 4 + 2 = 6$ (cm)."
      },
      {
        q: "Chứng minh rằng trong tam giác $ABC$ cân tại $A$, giao điểm $I$ của ba đường phân giác nằm trên đường trung tuyến xuất phát từ đỉnh $A$." + figCanI,
        solution: "Gọi $M$ là giao điểm của đường thẳng $AI$ và $BC$. Xét $\\triangle ABM$ và $\\triangle ACM$ có:<br>" +
          "• $AB = AC$ (giả thiết);<br>• $AM$ là cạnh chung;<br>• $\\widehat{BAM} = \\widehat{CAM}$ (do $AI$ là phân giác của góc $BAC$).<br>" +
          "Do đó $\\triangle ABM = \\triangle ACM$ (c.g.c), suy ra $BM = CM$, tức $M$ là trung điểm của $BC$.<br>" +
          "Vậy $AM$ là đường trung tuyến của tam giác $ABC$ và $I$ nằm trên đường trung tuyến đó."
      },
      {
        q: "Gọi $I$ là giao điểm của ba đường phân giác trong tam giác $ABC$. Tính $\\widehat{BIC}$ khi biết $\\widehat{BAC} = 120^\\circ$." + figBIC,
        solution: "$\\widehat{ABC} + \\widehat{ACB} = 180^\\circ - 120^\\circ = 60^\\circ$.<br>" +
          "$BI$, $CI$ là các tia phân giác nên $\\widehat{IBC} + \\widehat{ICB} = \\dfrac{\\widehat{ABC} + \\widehat{ACB}}{2} = 30^\\circ$.<br>" +
          "Trong tam giác $IBC$: $\\widehat{BIC} = 180^\\circ - 30^\\circ = 150^\\circ$."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.72 – Định nghĩa",
            q: "Đường trung tuyến xuất phát từ đỉnh $A$ của tam giác $ABC$ là đoạn thẳng nối $A$ với",
            options: ["chân đường vuông góc hạ từ $A$ xuống $BC$", "trung điểm của cạnh $BC$", "điểm $B$", "trung điểm của cạnh $AB$"],
            answer: 1,
            explain: "Theo định nghĩa, đường trung tuyến xuất phát từ $A$ là đoạn thẳng nối đỉnh $A$ với trung điểm $M$ của cạnh đối diện $BC$."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.72 – Câu hỏi",
            q: "Mỗi tam giác có bao nhiêu đường trung tuyến?",
            options: ["$1$", "$2$", "$3$", "$6$"],
            answer: 2,
            explain: "Mỗi đỉnh có một đường trung tuyến (nối với trung điểm cạnh đối diện), nên tam giác có $3$ đường trung tuyến."
          },
          {
            id: "d1q3", level: "de", source: "SGK tr.73 – Chú ý",
            q: "Trọng tâm của tam giác là điểm đồng quy của ba đường",
            options: ["phân giác", "vuông góc hạ từ ba đỉnh", "thẳng nối ba đỉnh với nhau", "trung tuyến"],
            answer: 3,
            explain: "Điểm đồng quy của ba đường trung tuyến gọi là trọng tâm của tam giác."
          },
          {
            id: "d1q4", level: "de", source: "SGK tr.73 – Định lí 1",
            q: "Cho $G$ là trọng tâm của tam giác $ABC$ với đường trung tuyến $AM$. Tỉ số $\\dfrac{AG}{AM}$ bằng",
            options: ["$\\dfrac{2}{3}$", "$\\dfrac{1}{3}$", "$\\dfrac{1}{2}$", "$2$"],
            answer: 0,
            explain: "Trọng tâm cách mỗi đỉnh một khoảng bằng $\\frac{2}{3}$ độ dài đường trung tuyến đi qua đỉnh ấy: $AG = \\frac{2}{3}AM$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK tr.73 – Định lí 1",
            q: "Tam giác $ABC$ có đường trung tuyến $AM = 9$ cm và trọng tâm $G$. Độ dài $AG$ là",
            options: ["$3$ cm", "$6$ cm", "$4{,}5$ cm", "$9$ cm"],
            answer: 1,
            explain: "$AG = \\frac{2}{3}AM = \\frac{2}{3} \\cdot 9 = 6$ (cm)."
          },
          {
            id: "d1q6", level: "vua", source: "SGK tr.73 – Ví dụ 1",
            q: "Tam giác $ABC$ có trung tuyến $AM$, trọng tâm $G$ và $GM = 3$ cm. Độ dài $GA$ là",
            options: ["$1{,}5$ cm", "$9$ cm", "$6$ cm", "$4{,}5$ cm"],
            answer: 2,
            explain: "$GA = 2GM = 2 \\cdot 3 = 6$ (cm)."
          },
          {
            id: "d1q7", level: "vua", source: "SGK tr.75 – Định lí 2",
            q: "Giao điểm của ba đường phân giác của một tam giác",
            options: ["cách đều ba đỉnh của tam giác", "là trọng tâm của tam giác", "nằm trên một cạnh của tam giác", "cách đều ba cạnh của tam giác"],
            answer: 3,
            explain: "Định lí 2: ba đường phân giác của một tam giác đồng quy tại một điểm, điểm này cách đều ba cạnh của tam giác."
          },
          {
            id: "d1q8", level: "vua", source: "SGK tr.75 – Định lí 2",
            q: "Cho $I$ là giao điểm của ba đường phân giác của tam giác $ABC$. Khoảng cách từ $I$ đến cạnh $BC$ bằng $3$ cm. Khoảng cách từ $I$ đến cạnh $AB$ bằng",
            options: ["$3$ cm", "$6$ cm", "$1{,}5$ cm", "$2$ cm"],
            answer: 0,
            explain: "Giao điểm ba đường phân giác cách đều ba cạnh, nên khoảng cách từ $I$ đến $AB$ cũng bằng $3$ cm."
          },
          {
            id: "d1q9", level: "kho", source: "SGK tr.73 – Luyện tập 1",
            q: "Tam giác $ABC$ có trọng tâm $G$ và đường trung tuyến $BN = 12$ cm. Độ dài $GN$ là",
            options: ["$8$ cm", "$4$ cm", "$6$ cm", "$3$ cm"],
            answer: 1,
            explain: "$GN = \\frac{1}{3}BN = \\frac{1}{3} \\cdot 12 = 4$ (cm). ($8$ cm là độ dài $GB$.)"
          },
          {
            id: "d1q10", level: "kho", source: "SGK Bài 34 – BT 9.23 (đổi số)",
            q: "Gọi $I$ là giao điểm của ba đường phân giác của tam giác $ABC$. Biết $\\widehat{BAC} = 80^\\circ$. Số đo góc $BIC$ là",
            options: ["$100^\\circ$", "$140^\\circ$", "$130^\\circ$", "$120^\\circ$"],
            answer: 2,
            explain: "$\\widehat{B} + \\widehat{C} = 180^\\circ - 80^\\circ = 100^\\circ$, nên $\\widehat{IBC} + \\widehat{ICB} = 50^\\circ$. Vậy $\\widehat{BIC} = 180^\\circ - 50^\\circ = 130^\\circ$."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK tr.73 – Ví dụ 1, Luyện tập 1 (đổi số)", maxPoints: 2,
            q: "Cho tam giác $ABC$ có hai đường trung tuyến $AM$, $BN$ cắt nhau tại $G$." + figD1E1 +
              "a) Chứng minh $GA = 2GM$.<br>b) Biết $GM = 1{,}5$ cm. Tính $GA$ và $AM$.<br>c) Biết $GN = 1{,}2$ cm. Tính $GB$ và $BN$.",
            modelAnswer: "a) $G$ là giao điểm của hai đường trung tuyến nên $G$ là trọng tâm của tam giác $ABC$. Do đó $GA = \\dfrac{2}{3}MA$.<br>" +
              "Suy ra $GM = MA - GA = MA - \\dfrac{2}{3}MA = \\dfrac{1}{3}MA$.<br>" +
              "Vậy $GA = \\dfrac{2}{3}MA = 2 \\cdot \\dfrac{1}{3}MA = 2GM$.<br>" +
              "b) $GA = 2GM = 2 \\cdot 1{,}5 = 3$ (cm); $AM = GA + GM = 3 + 1{,}5 = 4{,}5$ (cm).<br>" +
              "c) Tương tự câu a, $GB = 2GN = 2 \\cdot 1{,}2 = 2{,}4$ (cm); $BN = GB + GN = 2{,}4 + 1{,}2 = 3{,}6$ (cm).",
            rubric: [
              { pts: 0.5, text: "Câu a: nêu $G$ là trọng tâm, suy ra $GA = \\frac{2}{3}MA$." },
              { pts: 0.5, text: "Câu a: tính $GM = \\frac{1}{3}MA$ và kết luận $GA = 2GM$." },
              { pts: 0.5, text: "Câu b: $GA = 3$ cm, $AM = 4{,}5$ cm." },
              { pts: 0.5, text: "Câu c: $GB = 2{,}4$ cm, $BN = 3{,}6$ cm." }
            ]
          },
          {
            id: "d1e2", level: "kho", source: "SGK tr.75 – Luyện tập 2", maxPoints: 1,
            q: "Cho tam giác $ABC$ có hai đường phân giác $AM$, $BN$ cắt nhau tại điểm $I$." + figD1E2 +
              "a) Tia $CI$ có là tia phân giác của góc $C$ không? Vì sao?<br>b) Biết khoảng cách từ $I$ đến cạnh $BC$ bằng $2$ cm. Tính khoảng cách từ $I$ đến các cạnh $AB$ và $AC$.",
            modelAnswer: "a) Theo Định lí 2, ba đường phân giác của tam giác $ABC$ đồng quy tại một điểm. Hai đường phân giác $AM$, $BN$ cắt nhau tại $I$ nên $I$ là điểm đồng quy đó, do đó đường phân giác xuất phát từ $C$ cũng đi qua $I$. Vậy $CI$ là tia phân giác của góc $C$.<br>" +
              "b) $I$ là giao điểm ba đường phân giác nên $I$ cách đều ba cạnh của tam giác. Vậy khoảng cách từ $I$ đến $AB$ và đến $AC$ đều bằng $2$ cm.",
            rubric: [
              { pts: 0.5, text: "Câu a: dùng Định lí 2 (ba đường phân giác đồng quy), kết luận $CI$ là tia phân giác của góc $C$." },
              { pts: 0.5, text: "Câu b: dùng tính chất cách đều ba cạnh, kết luận hai khoảng cách đều bằng $2$ cm." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK tr.74 – Định nghĩa",
            q: "Trong tam giác $ABC$, tia phân giác của góc $A$ cắt cạnh $BC$ tại $D$. Đoạn thẳng $AD$ gọi là",
            options: ["đường trung tuyến của tam giác $ABC$", "đường trung trực của $BC$", "đường phân giác của tam giác $ABC$", "trọng tâm của tam giác $ABC$"],
            answer: 2,
            explain: "Theo định nghĩa, đoạn $AD$ (với $AD$ là tia phân giác góc $A$, $D$ thuộc $BC$) là đường phân giác xuất phát từ đỉnh $A$ của tam giác $ABC$."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.74 – Câu hỏi",
            q: "Mỗi tam giác có bao nhiêu đường phân giác?",
            options: ["$1$", "$2$", "$6$", "$3$"],
            answer: 3,
            explain: "Mỗi góc của tam giác có một tia phân giác cắt cạnh đối diện, nên tam giác có $3$ đường phân giác."
          },
          {
            id: "d2q3", level: "de", source: "SGK Bài 34 – BT 9.20",
            q: "Cho tam giác $ABC$ với đường trung tuyến $BN$ và trọng tâm $G$. Ta có $BG = k \\cdot BN$ với $k$ bằng",
            options: ["$\\dfrac{2}{3}$", "$\\dfrac{1}{3}$", "$2$", "$\\dfrac{3}{2}$"],
            answer: 0,
            explain: "Trọng tâm cách đỉnh $B$ một khoảng bằng $\\frac{2}{3}$ trung tuyến $BN$: $BG = \\frac{2}{3}BN$."
          },
          {
            id: "d2q4", level: "de", source: "SGK Bài 34 – BT 9.20",
            q: "Cho tam giác $ABC$ với đường trung tuyến $CP$ và trọng tâm $G$. Ta có $CG = k \\cdot GP$ với $k$ bằng",
            options: ["$\\dfrac{2}{3}$", "$2$", "$3$", "$\\dfrac{1}{2}$"],
            answer: 1,
            explain: "$CG = \\frac{2}{3}CP$ và $GP = \\frac{1}{3}CP$, nên $CG = 2GP$."
          },
          {
            id: "d2q5", level: "vua", source: "SBT Bài 34 – BT 9.14b",
            q: "Tam giác $ABC$ có đường trung tuyến $AM$. Điểm $G$ nằm trên đoạn $AM$ sao cho $AG = \\frac{2}{3}AM$. Khi đó $G$ là",
            options: ["trung điểm của $AM$", "giao điểm của ba đường phân giác", "trọng tâm của tam giác $ABC$", "trung điểm của $BC$"],
            answer: 2,
            explain: "Trọng tâm nằm trên trung tuyến $AM$ và cách $A$ một khoảng $\\frac{2}{3}AM$. Trên đoạn $AM$ chỉ có một điểm như vậy, nên $G$ là trọng tâm."
          },
          {
            id: "d2q6", level: "vua", source: "SGK Bài 34 – BT 9.20 (đổi số)",
            q: "Tam giác $ABC$ có trọng tâm $G$ và đường trung tuyến $CP = 7{,}5$ cm. Độ dài $CG$ là",
            options: ["$2{,}5$ cm", "$3{,}75$ cm", "$15$ cm", "$5$ cm"],
            answer: 3,
            explain: "$CG = \\frac{2}{3}CP = \\frac{2}{3} \\cdot 7{,}5 = 5$ (cm)."
          },
          {
            id: "d2q7", level: "vua", source: "SGK tr.73 – Luyện tập 1 (đổi số)",
            q: "Tam giác $ABC$ có trung tuyến $BN$, trọng tâm $G$ và $GN = 2{,}5$ cm. Độ dài $BN$ là",
            options: ["$7{,}5$ cm", "$5$ cm", "$3{,}75$ cm", "$10$ cm"],
            answer: 0,
            explain: "$GB = 2GN = 5$ cm, nên $BN = GB + GN = 5 + 2{,}5 = 7{,}5$ (cm). (Hoặc $BN = 3GN$.)"
          },
          {
            id: "d2q8", level: "vua", source: "SGK tr.75 – Định lí 2",
            q: "Điểm nằm bên trong tam giác và cách đều ba cạnh của tam giác là",
            options: ["trọng tâm của tam giác", "giao điểm của ba đường phân giác", "trung điểm của một cạnh", "giao điểm của hai đường trung tuyến"],
            answer: 1,
            explain: "Theo Định lí 2, giao điểm của ba đường phân giác cách đều ba cạnh của tam giác. Trọng tâm nói chung không cách đều ba cạnh."
          },
          {
            id: "d2q9", level: "kho", source: "SGK tr.75 – Ví dụ 2",
            q: "Tam giác $ABC$ cân tại $A$ có trọng tâm $G$ và giao điểm ba đường phân giác là $I$. Khẳng định nào sau đây <b>luôn</b> đúng?",
            options: ["$I$ là trung điểm của $AG$", "$G$ và $I$ trùng nhau", "Ba điểm $A$, $G$, $I$ cùng nằm trên một đường thẳng", "$AI = AG$"],
            answer: 2,
            explain: "Trong tam giác cân tại $A$, $I$ nằm trên đường trung tuyến $AM$ (Ví dụ 2 SGK). $G$ cũng nằm trên $AM$. Vậy $A$, $G$, $I$ thẳng hàng. Các khẳng định còn lại không đúng với mọi tam giác cân (chẳng hạn $G$, $I$ chỉ trùng nhau khi tam giác đều)."
          },
          {
            id: "d2q10", level: "kho", source: "SGK Bài 34 – BT 9.23 (đổi số)",
            q: "Gọi $I$ là giao điểm của ba đường phân giác của tam giác $ABC$. Biết $\\widehat{BAC} = 60^\\circ$. Số đo góc $BIC$ là",
            options: ["$60^\\circ$", "$90^\\circ$", "$150^\\circ$", "$120^\\circ$"],
            answer: 3,
            explain: "$\\widehat{B} + \\widehat{C} = 120^\\circ$, nên $\\widehat{IBC} + \\widehat{ICB} = 60^\\circ$. Vậy $\\widehat{BIC} = 180^\\circ - 60^\\circ = 120^\\circ$."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SGK Bài 34 – BT 9.24", maxPoints: 1.5,
            q: "Gọi $BE$ và $CF$ là hai đường phân giác của tam giác $ABC$ cân tại $A$ ($E$ thuộc $AC$, $F$ thuộc $AB$). Chứng minh $BE = CF$." + figD2E1,
            modelAnswer: "Tam giác $ABC$ cân tại $A$ nên $AB = AC$ và $\\widehat{ABC} = \\widehat{ACB}$.<br>" +
              "$BE$, $CF$ là các đường phân giác nên $\\widehat{ABE} = \\dfrac{1}{2}\\widehat{ABC} = \\dfrac{1}{2}\\widehat{ACB} = \\widehat{ACF}$.<br>" +
              "Xét $\\triangle ABE$ và $\\triangle ACF$ có:<br>• $\\widehat{A}$ là góc chung;<br>• $AB = AC$ (chứng minh trên);<br>• $\\widehat{ABE} = \\widehat{ACF}$ (chứng minh trên).<br>" +
              "Vậy $\\triangle ABE = \\triangle ACF$ (g.c.g), suy ra $BE = CF$ (hai cạnh tương ứng).",
            rubric: [
              { pts: 0.5, text: "Từ tam giác cân và tính chất phân giác suy ra $\\widehat{ABE} = \\widehat{ACF}$." },
              { pts: 0.5, text: "Nêu đủ ba yếu tố, kết luận $\\triangle ABE = \\triangle ACF$ (g.c.g)." },
              { pts: 0.5, text: "Suy ra $BE = CF$." }
            ]
          },
          {
            id: "d2e2", level: "kho", source: "SGK Bài 34 – BT 9.21a", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ cân tại $A$ có hai đường trung tuyến $BN$, $CP$ ($N$ là trung điểm của $AC$, $P$ là trung điểm của $AB$). Chứng minh rằng $BN = CP$." + figD2E2,
            modelAnswer: "Tam giác $ABC$ cân tại $A$ nên $AB = AC$. Do đó $AP = \\dfrac{AB}{2} = \\dfrac{AC}{2} = AN$.<br>" +
              "Xét $\\triangle ABN$ và $\\triangle ACP$ có:<br>• $AB = AC$ (chứng minh trên);<br>• $\\widehat{A}$ là góc chung;<br>• $AN = AP$ (chứng minh trên).<br>" +
              "Vậy $\\triangle ABN = \\triangle ACP$ (c.g.c), suy ra $BN = CP$ (hai cạnh tương ứng).",
            rubric: [
              { pts: 0.5, text: "Chỉ ra $AN = AP$ (nửa hai cạnh bên bằng nhau)." },
              { pts: 0.5, text: "Nêu đủ ba yếu tố, kết luận $\\triangle ABN = \\triangle ACP$ (c.g.c)." },
              { pts: 0.5, text: "Suy ra $BN = CP$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.74 – Định nghĩa",
            q: "Cho $AD$ là đường phân giác của tam giác $ABC$ ($D$ thuộc $BC$). Khẳng định nào sau đây đúng?",
            options: ["$\\widehat{BAD} = \\widehat{CAD}$", "$BD = CD$", "$AD \\perp BC$", "$AB = AC$"],
            answer: 0,
            explain: "$AD$ là đường phân giác thì tia $AD$ là tia phân giác của góc $BAC$, nên $\\widehat{BAD} = \\widehat{CAD}$. Các khẳng định khác chỉ đúng khi tam giác cân tại $A$."
          },
          {
            id: "d3q2", level: "de", source: "SGK tr.73 – Ví dụ 1",
            q: "Cho $G$ là trọng tâm của tam giác $ABC$ với đường trung tuyến $AM$. Khẳng định nào sau đây đúng?",
            options: ["$GM = 2GA$", "$GA = 2GM$", "$GA = GM$", "$GA = 3GM$"],
            answer: 1,
            explain: "$GA = \\frac{2}{3}AM$, $GM = \\frac{1}{3}AM$, nên $GA = 2GM$."
          },
          {
            id: "d3q3", level: "de", source: "SGK tr.73 – HĐ2",
            q: "Trong hình dưới, $BN$ và $CP$ là hai đường trung tuyến của tam giác $ABC$, cắt nhau tại $G$; tia $AG$ cắt $BC$ tại $M$. Khẳng định nào sau đây đúng?" + figD3Q3,
            options: ["$AM \\perp BC$", "$AM$ là tia phân giác của góc $A$", "$M$ là trung điểm của $BC$", "$AG = GM$"],
            answer: 2,
            explain: "$G$ là giao điểm hai trung tuyến nên là trọng tâm; ba đường trung tuyến đồng quy tại $G$, nên $AM$ là đường trung tuyến, tức $M$ là trung điểm của $BC$. Ngoài ra $AG = 2GM$, không phải $AG = GM$."
          },
          {
            id: "d3q4", level: "de", source: "SGK tr.75 – Hình 9.34",
            q: "Các đường phân giác của tam giác $ABC$ đồng quy tại $I$. Gọi $IH$, $IK$, $IL$ lần lượt là khoảng cách từ $I$ đến $BC$, $CA$, $AB$. Khẳng định nào sau đây đúng?",
            options: ["$IH = IK = 2IL$", "$IA = IB = IC$", "$IH + IK = IL$", "$IH = IK = IL$"],
            answer: 3,
            explain: "Giao điểm của ba đường phân giác cách đều ba cạnh: $IH = IK = IL$. ($IA$, $IB$, $IC$ nói chung không bằng nhau.)"
          },
          {
            id: "d3q5", level: "vua", source: "mới",
            q: "Tam giác $ABC$ có đường trung tuyến $AM = 15$ cm và trọng tâm $G$. Độ dài $GM$ là",
            options: ["$5$ cm", "$10$ cm", "$7{,}5$ cm", "$3$ cm"],
            answer: 0,
            explain: "$GM = \\frac{1}{3}AM = \\frac{1}{3} \\cdot 15 = 5$ (cm)."
          },
          {
            id: "d3q6", level: "vua", source: "mới",
            q: "Tam giác $ABC$ có trung tuyến $AM$, trọng tâm $G$ và $AG = 8$ cm. Độ dài $AM$ là",
            options: ["$16$ cm", "$12$ cm", "$4$ cm", "$24$ cm"],
            answer: 1,
            explain: "$AG = \\frac{2}{3}AM$ nên $AM = \\frac{3}{2}AG = \\frac{3}{2} \\cdot 8 = 12$ (cm)."
          },
          {
            id: "d3q7", level: "vua", source: "mới",
            q: "Tam giác $ABC$ có $\\widehat{ABC} = 70^\\circ$; $I$ là giao điểm của ba đường phân giác. Số đo góc $IBC$ là",
            options: ["$70^\\circ$", "$140^\\circ$", "$35^\\circ$", "$20^\\circ$"],
            answer: 2,
            explain: "$BI$ là tia phân giác của góc $ABC$ nên $\\widehat{IBC} = \\frac{1}{2} \\cdot 70^\\circ = 35^\\circ$."
          },
          {
            id: "d3q8", level: "vua", source: "SGK tr.75 – Vận dụng 2",
            q: "Trong tam giác đều $ABC$, giao điểm của ba đường phân giác",
            options: ["nằm trên cạnh $BC$", "trùng với đỉnh $A$", "nằm ngoài tam giác", "cũng là trọng tâm của tam giác"],
            answer: 3,
            explain: "Tam giác đều cân tại mỗi đỉnh nên giao điểm ba đường phân giác nằm trên cả ba đường trung tuyến (Ví dụ 2 SGK), tức là trùng với trọng tâm."
          },
          {
            id: "d3q9", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có hai đường trung tuyến $AM = 9$ cm và $BN = 6$ cm cắt nhau tại $G$. Tổng $AG + GN$ bằng",
            options: ["$8$ cm", "$7$ cm", "$10$ cm", "$5$ cm"],
            answer: 0,
            explain: "$G$ là trọng tâm. $AG = \\frac{2}{3} \\cdot 9 = 6$ (cm), $GN = \\frac{1}{3} \\cdot 6 = 2$ (cm). Vậy $AG + GN = 8$ cm."
          },
          {
            id: "d3q10", level: "kho", source: "SGK Bài 34 – BT 9.23 (ngược)",
            q: "Gọi $I$ là giao điểm của ba đường phân giác của tam giác $ABC$. Biết $\\widehat{BIC} = 125^\\circ$. Số đo góc $BAC$ là",
            options: ["$55^\\circ$", "$70^\\circ$", "$62{,}5^\\circ$", "$35^\\circ$"],
            answer: 1,
            explain: "Trong tam giác $IBC$: $\\widehat{IBC} + \\widehat{ICB} = 180^\\circ - 125^\\circ = 55^\\circ$. Do đó $\\widehat{B} + \\widehat{C} = 110^\\circ$ và $\\widehat{BAC} = 180^\\circ - 110^\\circ = 70^\\circ$."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK Bài 34 – BT 9.25", maxPoints: 1.5,
            q: "Trong tam giác $ABC$, hai đường phân giác của các góc $B$ và $C$ cắt nhau tại $D$. Kẻ $DP \\perp BC$, $DQ \\perp CA$, $DR \\perp AB$ ($P$, $Q$, $R$ lần lượt thuộc $BC$, $CA$, $AB$)." + figD3E1 +
              "a) Giải thích tại sao $DP = DR$.<br>b) Giải thích tại sao $DP = DQ$.<br>c) Từ câu a và b, giải thích tại sao $D$ nằm trên tia phân giác của góc $A$.",
            modelAnswer: "a) $D$ nằm trên tia phân giác của góc $ABC$ nên $D$ cách đều hai cạnh $BA$, $BC$ của góc đó, tức $DP = DR$.<br>" +
              "b) $D$ nằm trên tia phân giác của góc $ACB$ nên $D$ cách đều hai cạnh $CA$, $CB$, tức $DP = DQ$.<br>" +
              "c) Từ a và b suy ra $DR = DQ$: $D$ cách đều hai cạnh $AB$, $AC$ của góc $BAC$. Mà $D$ nằm bên trong góc $BAC$ (vì $D$ nằm trong tam giác $ABC$), nên $D$ nằm trên tia phân giác của góc $A$.<br>" +
              "(Vậy ba đường phân giác cùng đi qua $D$ — đây là một cách chứng minh Định lí 2.)",
            rubric: [
              { pts: 0.5, text: "Câu a: dùng tính chất điểm trên tia phân giác góc $B$ cách đều hai cạnh, được $DP = DR$." },
              { pts: 0.5, text: "Câu b: tương tự với tia phân giác góc $C$, được $DP = DQ$." },
              { pts: 0.5, text: "Câu c: suy ra $DR = DQ$, $D$ nằm trong góc $A$ nên thuộc tia phân giác của góc $A$." }
            ]
          },
          {
            id: "d3e2", level: "kho", source: "SGK tr.75 – Vận dụng 2", maxPoints: 1.5,
            q: "Cho tam giác đều $ABC$. Gọi $I$ là giao điểm của ba đường phân giác (điểm cách đều ba cạnh của tam giác). Chứng minh rằng $I$ là trọng tâm của tam giác $ABC$." + figD3E2,
            modelAnswer: "Gọi $M$ là giao điểm của đường thẳng $AI$ với $BC$, $N$ là giao điểm của đường thẳng $BI$ với $CA$.<br>" +
              "Xét $\\triangle ABM$ và $\\triangle ACM$ có: $AB = AC$ (tam giác đều); $\\widehat{BAM} = \\widehat{CAM}$ ($AI$ là phân giác góc $A$); $AM$ là cạnh chung. Do đó $\\triangle ABM = \\triangle ACM$ (c.g.c), suy ra $BM = CM$, tức $AM$ là đường trung tuyến.<br>" +
              "Chứng minh tương tự (với $BA = BC$, $BI$ là phân giác góc $B$) ta được $AN = CN$, tức $BN$ là đường trung tuyến.<br>" +
              "$I$ là giao điểm của hai đường trung tuyến $AM$ và $BN$ nên $I$ là trọng tâm của tam giác $ABC$.",
            rubric: [
              { pts: 0.5, text: "Chứng minh $\\triangle ABM = \\triangle ACM$ (c.g.c), suy ra $AM$ là trung tuyến." },
              { pts: 0.5, text: "Chứng minh tương tự $BN$ là trung tuyến." },
              { pts: 0.5, text: "Kết luận $I$ là giao điểm hai trung tuyến nên là trọng tâm." }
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
            q: "Tam giác $ABC$ có trung tuyến $AM$, trọng tâm $G$. Biết $AG = 6$ cm. Độ dài $GM$ là",
            options: ["$2$ cm", "$4$ cm", "$3$ cm", "$12$ cm"],
            answer: 2,
            explain: "$AG = 2GM$ nên $GM = 6 : 2 = 3$ (cm)."
          },
          {
            id: "d4q2", level: "vua", source: "mới",
            q: "Tam giác $ABC$ có trung tuyến $BN$, trọng tâm $G$ và $BG - GN = 4$ cm. Độ dài $BN$ là",
            options: ["$8$ cm", "$12$ cm", "$6$ cm", "$16$ cm"],
            answer: 1,
            explain: "$BG = 2GN$ nên $BG - GN = GN = 4$ cm. Vậy $BN = 3GN = 12$ cm."
          },
          {
            id: "d4q3", level: "kho", source: "SBT tr.54 – Ví dụ 1",
            q: "Cho $G$ là trọng tâm của tam giác $ABC$, $M$ là trung điểm của $BC$. Lấy $N$ sao cho $M$ là trung điểm của $GN$, và $D$ sao cho $M$ là trung điểm của $AD$. Điểm $N$ là",
            options: ["trung điểm của $MD$", "trọng tâm của tam giác $ABD$", "giao điểm ba đường phân giác của tam giác $BCD$", "trọng tâm của tam giác $BCD$"],
            answer: 3,
            explain: "$M$ là trung điểm $BC$ nên $DM$ là trung tuyến của tam giác $BCD$. $MN = GM = \\frac{1}{3}AM = \\frac{1}{3}DM$, nên $N$ nằm trên $DM$ và $DN = \\frac{2}{3}DM$. Vậy $N$ là trọng tâm tam giác $BCD$."
          },
          {
            id: "d4q4", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có đường trung tuyến $AM$ và trọng tâm $G$. Gọi $N$ là trung điểm của $AG$. Khẳng định nào sau đây đúng?",
            options: ["$G$ là trung điểm của $NM$", "$AN = 2GM$", "$NM = \\frac{1}{2}AM$", "$AG = 3GM$"],
            answer: 0,
            explain: "$AG = \\frac{2}{3}AM$ nên $NG = AN = \\frac{1}{2}AG = \\frac{1}{3}AM$, mà $GM = \\frac{1}{3}AM$. Vậy $NG = GM$, $G$ là trung điểm của $NM$. Các khẳng định khác sai: $AN = GM$, $NM = \\frac{2}{3}AM$, $AG = 2GM$."
          },
          {
            id: "d4q5", level: "kho", source: "SGK Bài 34 – BT 9.21b",
            q: "Tam giác $ABC$ có hai đường trung tuyến $BN$ và $CP$ bằng nhau, cắt nhau tại $G$. Khẳng định nào sau đây đúng?",
            options: ["Tam giác $ABC$ vuông tại $A$", "Tam giác $ABC$ cân tại $A$", "Tam giác $ABC$ cân tại $B$", "$BN \\perp CP$"],
            answer: 1,
            explain: "$GB = \\frac{2}{3}BN = \\frac{2}{3}CP = GC$ và $GN = GP$. Hai tam giác $GBP$, $GCN$ bằng nhau (c.g.c, góc đối đỉnh) nên $BP = CN$, suy ra $AB = 2BP = 2CN = AC$. Vậy tam giác $ABC$ cân tại $A$."
          },
          {
            id: "d4q6", level: "kho", source: "SGK Bài 34 – BT 9.22",
            q: "Tam giác $ABC$ có các đường trung tuyến $BM$ và $CN$ cắt nhau tại $G$. Biết $\\widehat{GBC} > \\widehat{GCB}$. Khẳng định nào sau đây đúng?",
            options: ["$BM = CN$", "$BM > CN$", "$BM < CN$", "$BM = 2CN$"],
            answer: 2,
            explain: "Trong tam giác $GBC$, $\\widehat{GBC} > \\widehat{GCB}$ nên $GC > GB$ (cạnh đối diện góc lớn hơn thì lớn hơn). Mà $BM = \\frac{3}{2}GB$, $CN = \\frac{3}{2}GC$ nên $BM < CN$."
          },
          {
            id: "d4q7", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có đường trung tuyến $AM = 9$ cm và trọng tâm $G$. Trên tia đối của tia $MA$ lấy điểm $D$ sao cho $MD = MG$. Độ dài $AD$ là",
            options: ["$9$ cm", "$15$ cm", "$10{,}5$ cm", "$12$ cm"],
            answer: 3,
            explain: "$GM = \\frac{1}{3}AM = 3$ cm nên $MD = 3$ cm. $M$ nằm giữa $A$ và $D$, do đó $AD = AM + MD = 9 + 3 = 12$ (cm). (Khi đó $G$ là trung điểm của $AD$ vì $AG = 6 = GD$.)"
          },
          {
            id: "d4q8", level: "kho", source: "SBT tr.54 – Ví dụ 2 (đổi số liệu)",
            q: "Tam giác $ABC$ có $BC < CA < AB$. Gọi $I$ là giao điểm của ba đường phân giác. Khẳng định nào sau đây đúng?",
            options: ["$IC < IB < IA$", "$IA < IB < IC$", "$IB < IA < IC$", "$IA = IB = IC$"],
            answer: 0,
            explain: "$BC < CA < AB$ nên $\\widehat{A} < \\widehat{B} < \\widehat{C}$. Trong tam giác $IAB$: $\\widehat{IAB} = \\frac{\\widehat{A}}{2} < \\frac{\\widehat{B}}{2} = \\widehat{IBA}$ nên $IB < IA$. Trong tam giác $IBC$: $\\widehat{IBC} < \\widehat{ICB}$ nên $IC < IB$. Vậy $IC < IB < IA$."
          },
          {
            id: "d4q9", level: "kho", source: "SBT Bài 34 – BT 9.17",
            q: "Tam giác $ABC$ có $\\widehat{BAC} = 120^\\circ$, hai đường phân giác $AD$ và $BE$. Khẳng định nào sau đây đúng?",
            options: ["$DE$ là tia phân giác của góc $ADB$", "$DE \\perp AC$", "$DE$ là tia phân giác của góc $ADC$", "$DE \\parallel AB$"],
            answer: 2,
            explain: "Gọi $Ax$ là tia đối của tia $AB$: các góc $BAD$, $DAC$, $CAx$ đều bằng $60^\\circ$, nên $AE$ là tia phân giác của góc $DAx$. $E$ trên phân giác góc $B$ nên cách đều $AB$ và $BC$; $E$ trên phân giác góc $DAx$ nên cách đều $Ax$ và $AD$. Suy ra $E$ cách đều $DA$ và $DC$, nên $DE$ là tia phân giác của góc $ADC$."
          },
          {
            id: "d4q10", level: "kho", source: "mới",
            q: "Gọi $I$ là giao điểm của ba đường phân giác của tam giác $ABC$. Biết $\\widehat{BIC} = 2\\widehat{BAC}$. Số đo góc $BAC$ là",
            options: ["$45^\\circ$", "$90^\\circ$", "$30^\\circ$", "$60^\\circ$"],
            answer: 3,
            explain: "Đặt $\\widehat{BAC} = x$. Ta có $\\widehat{BIC} = 180^\\circ - \\frac{180^\\circ - x}{2} = 90^\\circ + \\frac{x}{2}$. Từ $90^\\circ + \\frac{x}{2} = 2x$ suy ra $\\frac{3x}{2} = 90^\\circ$, $x = 60^\\circ$."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 34 – BT 9.16a", maxPoints: 1.5,
            q: "Gọi $I$ là giao điểm của hai đường phân giác $BE$ và $CF$ của tam giác $ABC$. Đường thẳng qua $I$ song song với $BC$ cắt $AB$ tại $J$ và cắt $AC$ tại $K$. Chứng minh $JK = BJ + CK$." + figD4E1,
            modelAnswer: "Vì $JK \\parallel BC$ nên $\\widehat{JIB} = \\widehat{IBC}$ (hai góc so le trong).<br>" +
              "Mà $\\widehat{IBC} = \\widehat{JBI}$ ($BI$ là tia phân giác của góc $B$), nên $\\widehat{JIB} = \\widehat{JBI}$. Do đó tam giác $JBI$ cân tại $J$, suy ra $JI = BJ$.<br>" +
              "Tương tự, $\\widehat{KIC} = \\widehat{ICB}$ (so le trong) $= \\widehat{KCI}$ ($CI$ là tia phân giác góc $C$), nên tam giác $KCI$ cân tại $K$, suy ra $KI = CK$.<br>" +
              "$I$ nằm giữa $J$ và $K$ nên $JK = JI + IK = BJ + CK$.",
            rubric: [
              { pts: 0.5, text: "Chỉ ra $\\widehat{JIB} = \\widehat{IBC} = \\widehat{JBI}$ (so le trong, tia phân giác)." },
              { pts: 0.5, text: "Suy ra tam giác $JBI$ cân tại $J$: $JI = BJ$; tương tự $KI = CK$." },
              { pts: 0.5, text: "Kết luận $JK = JI + IK = BJ + CK$." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 34 – BT 9.15", maxPoints: 1.5,
            q: "Gọi $M$ là trung điểm của cạnh $BC$ của tam giác $ABC$ và $D$ là điểm sao cho $M$ là trung điểm của $AD$. Gọi $E$, $F$ lần lượt là trung điểm của $AB$, $AC$. Đường thẳng $DE$ cắt $BC$ tại $U$, đường thẳng $DF$ cắt $BC$ tại $V$. Chứng minh $BU = UV = VC$." + figD4E2,
            modelAnswer: "Trong tam giác $ABD$: $M$ là trung điểm của $AD$ nên $BM$ là đường trung tuyến; $E$ là trung điểm của $AB$ nên $DE$ là đường trung tuyến. Hai trung tuyến cắt nhau tại $U$ nên $U$ là trọng tâm tam giác $ABD$. Suy ra $BU = \\dfrac{2}{3}BM$, $UM = \\dfrac{1}{3}BM$.<br>" +
              "Tương tự, trong tam giác $ACD$: $CM$ và $DF$ là hai đường trung tuyến cắt nhau tại $V$, nên $V$ là trọng tâm tam giác $ACD$. Suy ra $CV = \\dfrac{2}{3}CM$, $VM = \\dfrac{1}{3}CM$.<br>" +
              "Vì $BM = CM$ nên $BU = CV = \\dfrac{2}{3}BM$ và $UV = UM + MV = \\dfrac{1}{3}BM + \\dfrac{1}{3}BM = \\dfrac{2}{3}BM$.<br>" +
              "Vậy $BU = UV = VC$.",
            rubric: [
              { pts: 0.5, text: "Chứng minh $U$ là trọng tâm tam giác $ABD$, suy ra $BU = \\frac{2}{3}BM$, $UM = \\frac{1}{3}BM$." },
              { pts: 0.5, text: "Chứng minh $V$ là trọng tâm tam giác $ACD$, suy ra $CV = \\frac{2}{3}CM$, $VM = \\frac{1}{3}CM$." },
              { pts: 0.5, text: "Dùng $BM = CM$ tính $UV = \\frac{2}{3}BM$ và kết luận $BU = UV = VC$." }
            ]
          }
        ]
      }
    ]
  });
})();
