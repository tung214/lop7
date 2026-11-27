(function () {
  // ===== Hình vẽ hình học bằng SVG (currentColor để hợp chế độ sáng/tối) =====
  // o = { w, h, max, pts: {A:[x,y],...},
  //       segs: [[P, Q, "dash|red|line"]]   (line = kéo dài hai phía),
  //       ticks: [[P, Q, k]]                  (k gạch đánh dấu cạnh bằng nhau),
  //       right: [[V, P, Q]]                  (kí hiệu góc vuông tại V giữa VP và VQ),
  //       arcs: [[V, P, Q, k, red]]           (cung đánh dấu góc tại V),
  //       texts: [[chuỗi, x, y, red]], names: ["A",...] (mặc định: mọi điểm), off: {A:[dx,dy]} }
  function fig(o) {
    var P = o.pts, W = o.w || 300, H = o.h || 200;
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
      var v = P[r[0]], ua = unit(sub(P[r[1]], v)), ub = unit(sub(P[r[2]], v)), z = 8;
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
  function mid(A, B) { return along(A, B, 0.5); }
  function foot(Pt, A, B) {   // chân đường vuông góc hạ từ Pt xuống đường thẳng AB
    var dx = B[0] - A[0], dy = B[1] - A[1], t = ((Pt[0] - A[0]) * dx + (Pt[1] - A[1]) * dy) / (dx * dx + dy * dy);
    return along(A, B, t);
  }
  function meet(P1, P2, P3, P4) {   // giao điểm hai đường thẳng P1P2 và P3P4
    var d = (P1[0] - P2[0]) * (P3[1] - P4[1]) - (P1[1] - P2[1]) * (P3[0] - P4[0]);
    var a = P1[0] * P2[1] - P1[1] * P2[0], b = P3[0] * P4[1] - P3[1] * P4[0];
    return [(a * (P3[0] - P4[0]) - (P1[0] - P2[0]) * b) / d, (a * (P3[1] - P4[1]) - (P1[1] - P2[1]) * b) / d];
  }
  function ortho(A, B, C) { return meet(A, foot(A, B, C), B, foot(B, A, C)); }      // trực tâm
  function circum(A, B, C) {                                                       // giao điểm ba đường trung trực
    var mAB = mid(A, B), mBC = mid(B, C);
    return meet(mAB, [mAB[0] - (B[1] - A[1]), mAB[1] + (B[0] - A[0])], mBC, [mBC[0] - (C[1] - B[1]), mBC[1] + (C[0] - B[0])]);
  }

  // ----- Lý thuyết: ba đường trung trực -----
  var tA = [110, 25], tB = [30, 180], tC = [275, 180], tO = circum(tA, tB, tC);
  var figTrungTruc = fig({
    pts: { A: tA, B: tB, C: tC, O: tO, M: mid(tB, tC), N: mid(tA, tC), P: mid(tA, tB) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["M", "O", "line red"], ["N", "O", "line red"], ["P", "O", "line red"],
      ["O", "A", "dash"], ["O", "B", "dash"], ["O", "C", "dash"]],
    ticks: [["B", "M", 1], ["M", "C", 1], ["A", "N", 2], ["N", "C", 2], ["A", "P", 3], ["P", "B", 3]],
    right: [["M", "C", "O"], ["N", "C", "O"], ["P", "B", "O"]],
    names: ["A", "B", "C", "O"], off: { O: [14, 8], A: [0, -13] }, h: 205
  });
  // ----- Lý thuyết: trực tâm trong ba loại tam giác -----
  var hA = [110, 25], hB = [30, 180], hC = [275, 180], hH = ortho(hA, hB, hC);
  var hI = foot(hA, hB, hC), hJ = foot(hB, hA, hC), hK = foot(hC, hA, hB);
  var figTrucTamNhon = fig({
    pts: { A: hA, B: hB, C: hC, H: hH, I: hI, J: hJ, K: hK },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "I", "red"], ["B", "J", "red"], ["C", "K", "red"]],
    right: [["I", "C", "A"], ["J", "C", "B"], ["K", "B", "C"]],
    off: { H: [10, 12], I: [0, 14], A: [0, -13], K: [-12, -4], J: [12, -4] }, h: 205
  });
  var vA = [100, 72], vB = [40, 170], vC = [260, 170], vI = foot(vA, vB, vC);
  var figTrucTamVuong = fig({
    pts: { A: vA, B: vB, C: vC, I: vI },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "I", "red"]],
    right: [["A", "B", "C"], ["I", "C", "A"]],
    names: ["B", "C", "I"], texts: [["A ≡ H", 100, 56]], off: { I: [0, 14] }, h: 190
  });
  var uA = [120, 124], uB = [40, 190], uC = [260, 190], uH = ortho(uA, uB, uC);
  var uI = foot(uA, uB, uC), uJ = foot(uB, uA, uC), uK = foot(uC, uA, uB);
  var figTrucTamTu = fig({
    pts: { A: uA, B: uB, C: uC, H: uH, I: uI, J: uJ, K: uK },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "I", "red"], ["H", "A", "dash red"], ["B", "H", "dash red"], ["C", "H", "dash red"],
      ["A", "J", "dash"], ["A", "K", "dash"]],
    right: [["I", "C", "A"], ["J", "A", "B"], ["K", "A", "C"]],
    off: { A: [8, 14], I: [0, 14], H: [0, -12], J: [12, -4], K: [-12, -4] }, h: 212
  });

  // ----- Ví dụ -----
  var eA = [150, 25], eB = [60, 170], eC = [240, 170];
  var figVidu1 = fig({
    pts: { A: eA, B: eB, C: eC, I: mid(eB, eC) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "I"]],
    ticks: [["A", "B", 2], ["A", "C", 2], ["B", "I", 1], ["I", "C", 1]], right: [["I", "C", "A"]], off: { I: [0, 15] }, h: 190
  });
  var gA = [110, 25], gB = [30, 180], gC = [275, 180], gH = ortho(gA, gB, gC);
  var figVidu2 = fig({
    pts: { A: gA, B: gB, C: gC, H: gH, I: foot(gA, gB, gC), J: foot(gB, gA, gC), K: foot(gC, gA, gB) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "I"], ["B", "J"], ["C", "K"]],
    right: [["I", "C", "A"], ["J", "C", "B"], ["K", "B", "C"]], arcs: [["H", "B", "C", 1, true]],
    off: { H: [10, -12], I: [0, 14], A: [0, -13], K: [-12, -4], J: [12, -4] }, h: 205
  });
  var rA = [100, 72], rB = [40, 170], rC = [260, 170], rM = mid(rB, rC);
  var figVuongM = fig({
    pts: { A: rA, B: rB, C: rC, M: rM },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "M"]],
    ticks: [["B", "M", 1], ["M", "C", 1], ["A", "M", 1]], right: [["A", "B", "C"]], off: { M: [0, 15] }, h: 190
  });

  // ----- Hình trong các đề -----
  var aA = [110, 25], aB = [40, 170], aC = [270, 170];
  var figDuongCaoAI = fig({
    pts: { A: aA, B: aB, C: aC, I: foot(aA, aB, aC) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "I"]], right: [["I", "C", "A"]], off: { I: [0, 15] }, h: 192
  });
  // Đề 1 – tự luận: tam giác cân, O và H cùng nằm trên AM
  var cA = [150, 22], cB = [70, 185], cC = [230, 185], cM = mid(cB, cC), cK = foot(cB, cA, cC), cH = ortho(cA, cB, cC), cO = circum(cA, cB, cC);
  var figCanOH = fig({
    pts: { A: cA, B: cB, C: cC, M: cM, K: cK, H: cH, O: cO },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "M"], ["B", "K"]],
    ticks: [["A", "B", 2], ["A", "C", 2], ["B", "M", 1], ["M", "C", 1]], right: [["K", "C", "B"]],
    off: { M: [0, 15], O: [-13, -2], H: [12, 6], K: [13, -3] }, h: 205
  });
  // Đề 2 – tự luận 1: O nằm trên cạnh BC
  var figOtrenBC = fig({
    pts: { A: rA, B: rB, C: rC, O: rM },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["O", "A", "dash"]],
    ticks: [["B", "O", 1], ["O", "C", 1], ["O", "A", 1]], off: { O: [0, 15] }, h: 190
  });
  // Đề 3 – tự luận 1: tam giác đều, ba trung tuyến
  var qA = [150, 22], qB = [55, 187], qC = [245, 187], qG = [(qA[0] + qB[0] + qC[0]) / 3, (qA[1] + qB[1] + qC[1]) / 3];
  var figDeuG = fig({
    pts: { A: qA, B: qB, C: qC, G: qG, M: mid(qB, qC), N: mid(qA, qC), P: mid(qA, qB) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "M"], ["B", "N"], ["C", "P"]],
    ticks: [["B", "M", 1], ["M", "C", 1], ["C", "N", 1], ["N", "A", 1], ["A", "P", 1], ["P", "B", 1]], off: { G: [13, 5], M: [0, 14] }, h: 205
  });
  // Đề 3 – tự luận 2 (SBT 9.19)
  var sB = [150, 25], sD = [150, 180], sE = [55, 180], sA = along(sB, sE, 0.6);
  var sC = meet(sA, [sA[0] + (sE[1] - sB[1]), sA[1] - (sE[0] - sB[0])], sB, sD), sF = meet(sA, sC, sE, [sE[0] + 10, sE[1]]);
  var figBEF = fig({
    pts: { B: sB, E: sE, F: sF, D: sD, A: sA, C: sC },
    segs: [["B", "E"], ["E", "F"], ["B", "F"], ["B", "D"], ["A", "F"]],
    right: [["D", "F", "B"], ["A", "B", "C"]], off: { A: [-12, -6], C: [-12, 4], D: [0, 15] }, h: 200
  });
  // Đề 4 – tự luận 1 (SBT 9.21): góc A = 45°, AH = BC
  var kA = [30, 180], kB = [170, 40], kC = [270, 180], kJ = foot(kB, kA, kC), kI = foot(kA, kB, kC), kH = ortho(kA, kB, kC);
  var figAH = fig({
    pts: { A: kA, B: kB, C: kC, J: kJ, I: kI, H: kH },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "J"], ["A", "I"]],
    right: [["J", "C", "B"], ["I", "C", "A"]], off: { J: [0, 15], H: [-12, -8], I: [12, -4] }, h: 200
  });
  // Đề 4 – tự luận 2 (SBT 9.22)
  var wA = [90, 40], wB = [35, 180], wC = [270, 180], wN = mid(wB, wC), wD = meet(wN, [wN[0], 0], wA, wC), wM = [wN[0], 140];
  var figTrungTrucD = fig({
    pts: { A: wA, B: wB, C: wC, D: wD, M: wM, N: wN },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["N", "D", "line"], ["D", "B"], ["M", "A", "dash"], ["M", "B", "dash"], ["M", "C", "dash"]],
    ticks: [["B", "N", 1], ["N", "C", 1]], right: [["N", "C", "D"]],
    names: ["A", "B", "C", "D", "M"], texts: [["d", wN[0] + 10, 52]], off: { D: [13, -6], M: [12, 4] }, h: 200
  });

  registerLesson({
    id: "c9-b35",
    chapter: 9,
    kind: "lesson",
    title: "Bài 35. Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác",
    sgkPages: [77, 81],
    sbtPages: [56, 58],
    objectives: [
      "Nhận biết đường trung trực, đường cao của tam giác",
      "Nhận biết sự đồng quy của ba đường trung trực; giao điểm của chúng cách đều ba đỉnh của tam giác",
      "Nhận biết sự đồng quy của ba đường cao; trực tâm của tam giác và vị trí của nó với tam giác nhọn, vuông, tù",
      "Vận dụng các tính chất trên (cùng với tam giác cân, tam giác bằng nhau) để tính góc, chứng minh"
    ],

    theory: [
      {
        heading: "1. Đường trung trực của tam giác. Sự đồng quy",
        html: "Trong một tam giác, đường trung trực của mỗi cạnh gọi là <b>đường trung trực của tam giác</b>. Mỗi tam giác có ba đường trung trực." +
          "<br><b>Định lí 1.</b> Ba đường trung trực của một tam giác <b>đồng quy tại một điểm</b>. Điểm này <b>cách đều ba đỉnh</b> của tam giác: $OA = OB = OC$." +
          figTrungTruc +
          "<ul><li>Lí do: $O$ thuộc trung trực của $BC$ nên $OB = OC$; $O$ thuộc trung trực của $CA$ nên $OC = OA$. Suy ra $OA = OB$, tức $O$ thuộc trung trực của $AB$.</li>" +
          "<li><b>Ngược lại:</b> điểm nào cách đều ba đỉnh của tam giác thì phải là giao điểm ba đường trung trực của tam giác đó.</li>" +
          "<li>Vì $OA = OB = OC$ nên có một <b>đường tròn tâm $O$ đi qua ba đỉnh</b> $A$, $B$, $C$.</li>" +
          "<li><b>Tam giác vuông:</b> giao điểm $O$ của ba đường trung trực là <b>trung điểm cạnh huyền</b> (xem Ví dụ 3). Ngược lại, nếu $O$ nằm trên một cạnh thì tam giác đó vuông.</li><li><i>Quan sát hình vẽ (không chứng minh):</i> với tam giác nhọn, $O$ nằm bên trong tam giác; với tam giác tù, $O$ nằm bên ngoài tam giác.</li>" +
          "<li>Trong tam giác $ABC$ cân tại $A$, đường trung trực của cạnh đáy $BC$ <b>đi qua đỉnh $A$</b>; nó đồng thời là đường trung tuyến, đường phân giác, đường cao xuất phát từ $A$.</li></ul>"
      },
      {
        heading: "2. Đường cao của tam giác. Trực tâm",
        html: "Đoạn thẳng $AI$ kẻ từ đỉnh $A$, vuông góc với đường thẳng chứa cạnh đối diện $BC$ gọi là một <b>đường cao</b> của tam giác $ABC$ (đường cao xuất phát từ đỉnh $A$, hay đường cao ứng với cạnh $BC$). Đôi khi ta cũng gọi đường thẳng $AI$ là một đường cao. Mỗi tam giác có ba đường cao." +
          "<br><b>Định lí 2.</b> Ba đường cao của một tam giác <b>đồng quy tại một điểm</b>. Điểm đó gọi là <b>trực tâm</b> của tam giác (thường kí hiệu $H$)." +
          figTrucTamNhon +
          "<b>Vị trí của trực tâm $H$:</b><ul>" +
          "<li>Tam giác <b>nhọn</b>: $H$ nằm <b>bên trong</b> tam giác (hình trên).</li>" +
          "<li>Tam giác <b>vuông tại $A$</b>: $H$ <b>trùng với đỉnh góc vuông</b> $A$ (kí hiệu $H \\equiv A$), vì hai cạnh góc vuông $AB$, $AC$ cũng là hai đường cao." + figTrucTamVuong + "</li>" +
          "<li>Tam giác <b>tù</b> (tù tại $A$): $H$ nằm <b>bên ngoài</b> tam giác; hai đường cao kẻ từ $B$, $C$ có chân nằm trên phần kéo dài của các cạnh $AC$, $AB$." + figTrucTamTu + "</li></ul>" +
          "<ul><li>Nếu $H$ là trực tâm của tam giác $ABC$ (không vuông) thì $A$ là trực tâm của tam giác $HBC$, $B$ là trực tâm của tam giác $HCA$, $C$ là trực tâm của tam giác $HAB$.</li>" +
          "<li>Trong <b>tam giác đều</b>, mỗi đường cao đồng thời là đường trung trực, trung tuyến, phân giác. Vì vậy trực tâm, trọng tâm, giao điểm ba đường trung trực và giao điểm ba đường phân giác <b>trùng nhau</b>; điểm đó cách đều ba đỉnh và cách đều ba cạnh.</li></ul>"
      }
    ],

    skills: [
      "<b>Chứng minh hai đoạn bằng nhau qua điểm cách đều:</b> nếu $O$ là giao điểm của hai đường trung trực (của hai cạnh) thì $O$ cách đều cả ba đỉnh, nên $O$ cũng thuộc đường trung trực thứ ba.",
      "<b>Chứng minh ba điểm thẳng hàng / một điểm nằm trên đường thẳng:</b> trong tam giác cân tại $A$, chỉ ra đường thẳng qua $A$ là trung trực của $BC$; mọi điểm cách đều $B$, $C$ (như giao điểm ba trung trực) đều nằm trên đường thẳng đó.",
      "<b>Dùng trực tâm:</b> nếu đã có hai đường cao cắt nhau tại $H$ thì đường thẳng nối đỉnh thứ ba với $H$ vuông góc với cạnh đối diện. Muốn chứng minh $CH \\perp AB$, chứng minh $H$ là trực tâm của tam giác $ABC$.",
      "<b>Tính góc tạo bởi các đường cao:</b> dùng tam giác vuông (hai góc nhọn phụ nhau). Với $H$ là trực tâm: $\\widehat{BHC} = 180^\\circ - \\widehat{BAC}$; góc $\\widehat{HBC} = 90^\\circ - \\widehat{C}$ (khi các góc $B$, $C$ nhọn).",
      "<b>Tam giác vuông:</b> giao điểm ba đường trung trực là trung điểm $M$ của cạnh huyền $BC$, nên $MA = MB = MC = \\dfrac{BC}{2}$; trực tâm là đỉnh góc vuông.",
      "<b>Lỗi hay gặp:</b> nhầm giao điểm ba đường trung trực (cách đều ba <b>đỉnh</b>) với giao điểm ba đường phân giác (cách đều ba <b>cạnh</b>); nhầm đường cao với đường trung tuyến; cho rằng trực tâm luôn nằm trong tam giác."
    ],

    examples: [
      {
        q: "Cho tam giác $ABC$ cân tại $A$. Vẽ đường trung tuyến $AI$ của tam giác $ABC$.<br>a) Chứng minh $AI$ là đường trung trực của cạnh $BC$.<br>b) Điểm cách đều ba đỉnh của tam giác $ABC$ có nằm trên $AI$ không?" + figVidu1,
        solution: "a) Hai tam giác $AIB$ và $AIC$ có: $AB = AC$ (giả thiết), $IB = IC$ (do $AI$ là trung tuyến), cạnh $AI$ chung. Do đó $\\triangle AIB = \\triangle AIC$ (c.c.c).<br>" +
          "Suy ra $\\widehat{AIB} = \\widehat{AIC}$, mà hai góc này kề bù nên $\\widehat{AIB} = \\widehat{AIC} = 90^\\circ$. Vậy $AI$ vuông góc với $BC$ tại trung điểm $I$, tức $AI$ là đường trung trực của $BC$.<br>" +
          "b) Điểm cách đều ba đỉnh nằm trên đường trung trực của $BC$, theo câu a đó là đường thẳng $AI$. Vậy điểm đó nằm trên $AI$."
      },
      {
        q: "Tam giác $ABC$ có trực tâm $H$ nằm bên trong tam giác. Chứng minh $\\widehat{BHC} = 180^\\circ - \\widehat{BAC}$. Áp dụng: tính $\\widehat{BHC}$ khi $\\widehat{BAC} = 70^\\circ$." + figVidu2,
        solution: "Ba đường cao $AI$, $BJ$, $CK$ đồng quy tại $H$.<br>" +
          "Tam giác $AKH$ vuông tại $K$ nên $\\widehat{KHA} + \\widehat{KAH} = 90^\\circ$; tam giác $AJH$ vuông tại $J$ nên $\\widehat{JHA} + \\widehat{JAH} = 90^\\circ$.<br>" +
          "Cộng lại: $\\widehat{KHA} + \\widehat{JHA} + \\widehat{KAH} + \\widehat{JAH} = 180^\\circ$, hay $\\widehat{KHJ} + \\widehat{BAC} = 180^\\circ$.<br>" +
          "Mà $\\widehat{KHJ} = \\widehat{BHC}$ (hai góc đối đỉnh) nên $\\widehat{BHC} = 180^\\circ - \\widehat{BAC}$.<br>" +
          "Áp dụng: $\\widehat{BHC} = 180^\\circ - 70^\\circ = 110^\\circ$."
      },
      {
        q: "Cho tam giác $ABC$ vuông tại $A$, $M$ là trung điểm của cạnh huyền $BC$. Chứng minh $MA = MB = MC$, tức ba đường trung trực của tam giác vuông đồng quy tại trung điểm cạnh huyền." + figVuongM,
        solution: "Đường trung trực của cạnh $AB$ cắt cạnh huyền $BC$ tại $M'$. Khi đó $M'A = M'B$, tam giác $ABM'$ cân tại $M'$ nên $\\widehat{M'AB} = \\widehat{M'BA}$.<br>" +
          "Ta có $\\widehat{M'AC} + \\widehat{M'AB} = 90^\\circ$ và $\\widehat{M'CA} + \\widehat{M'BA} = 90^\\circ$ (tam giác $ABC$ vuông tại $A$). Suy ra $\\widehat{M'AC} = \\widehat{M'CA}$, tam giác $M'AC$ cân tại $M'$, nên $M'A = M'C$.<br>" +
          "Vậy $M'B = M'C$, tức $M'$ là trung điểm $BC$, $M' \\equiv M$ và $MA = MB = MC$. Điểm $M$ cách đều ba đỉnh nên là giao điểm ba đường trung trực của tam giác $ABC$."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.77 – Định nghĩa",
            q: "Đường trung trực của tam giác là",
            options: ["đường trung trực của mỗi cạnh của tam giác", "đường thẳng nối một đỉnh với trung điểm cạnh đối diện", "đường thẳng kẻ từ một đỉnh vuông góc với cạnh đối diện", "tia phân giác của mỗi góc của tam giác"],
            answer: 0,
            explain: "Trong một tam giác, đường trung trực của mỗi cạnh gọi là đường trung trực của tam giác. Các phương án còn lại nói về đường trung tuyến, đường cao, đường phân giác."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.78 – Định lí 1",
            q: "Giao điểm của ba đường trung trực của một tam giác",
            options: ["cách đều ba cạnh của tam giác", "cách đều ba đỉnh của tam giác", "là trọng tâm của tam giác", "luôn nằm bên trong tam giác"],
            answer: 1,
            explain: "Theo Định lí 1, ba đường trung trực đồng quy tại một điểm cách đều ba đỉnh. (Điểm cách đều ba cạnh là giao điểm ba đường phân giác; giao điểm ba trung trực không phải lúc nào cũng nằm trong tam giác.)"
          },
          {
            id: "d1q3", level: "de", source: "SGK tr.79 – Câu hỏi",
            q: "Mỗi tam giác có bao nhiêu đường cao?",
            options: ["$1$", "$2$", "$3$", "$6$"],
            answer: 2,
            explain: "Từ mỗi đỉnh kẻ được một đường cao vuông góc với cạnh đối diện, nên mỗi tam giác có $3$ đường cao."
          },
          {
            id: "d1q4", level: "de", source: "SGK tr.80 – Chú ý",
            q: "Điểm đồng quy của ba đường cao của một tam giác gọi là",
            options: ["trọng tâm của tam giác", "điểm cách đều ba cạnh", "giao điểm ba đường trung trực", "trực tâm của tam giác"],
            answer: 3,
            explain: "Điểm đồng quy của ba đường cao của một tam giác gọi là trực tâm của tam giác đó."
          },
          {
            id: "d1q5", level: "vua", source: "SGK tr.78 – Định lí 1",
            q: "Cho $O$ là giao điểm ba đường trung trực của tam giác $ABC$, biết $OA = 5$ cm. Tổng $OB + OC$ bằng",
            options: ["$5$ cm", "$10$ cm", "$15$ cm", "$2{,}5$ cm"],
            answer: 1,
            explain: "$O$ cách đều ba đỉnh nên $OB = OC = OA = 5$ cm, do đó $OB + OC = 10$ cm."
          },
          {
            id: "d1q6", level: "vua", source: "SGK tr.80 – Chú ý",
            q: "Tam giác $ABC$ vuông tại $A$. Trực tâm của tam giác $ABC$ là",
            options: ["điểm $A$", "điểm $B$", "trung điểm của $BC$", "điểm $C$"],
            answer: 0,
            explain: "$AB \\perp AC$ nên $AB$ là đường cao từ $B$, $AC$ là đường cao từ $C$; hai đường cao này cắt nhau tại $A$. Vậy trực tâm trùng với đỉnh góc vuông $A$."
          },
          {
            id: "d1q7", level: "vua", source: "SGK tr.80 – Chú ý",
            q: "Tam giác $ABC$ có $\\widehat{A} = 110^\\circ$. Trực tâm $H$ của tam giác $ABC$",
            options: ["nằm bên trong tam giác", "nằm trên cạnh $BC$", "trùng với đỉnh $A$", "nằm bên ngoài tam giác"],
            answer: 3,
            explain: "Tam giác $ABC$ có góc $A$ tù nên là tam giác tù; trực tâm của tam giác tù nằm bên ngoài tam giác."
          },
          {
            id: "d1q8", level: "vua", source: "SGK tr.81 – Luyện tập 2a",
            q: "Cho tam giác $ABC$ cân tại $A$ có đường cao $AH$. Khẳng định nào sau đây <b>sai</b>?",
            options: ["$AH$ là đường trung trực của $BC$", "$AH$ là tia phân giác của góc $BAC$", "$AH \\perp AB$", "$H$ là trung điểm của $BC$"],
            answer: 2,
            explain: "Trong tam giác cân tại $A$, đường cao $AH$ đồng thời là đường trung trực của $BC$, đường phân giác, đường trung tuyến (nên $H$ là trung điểm $BC$). Còn $AH \\perp BC$ nên $AH$ không thể vuông góc với $AB$ (vì $AB$ cắt $BC$), do đó $AH \\perp AB$ là sai."
          },
          {
            id: "d1q9", level: "kho", source: "SBT Bài 35 – Ví dụ 1",
            q: "Tam giác $ABC$ vuông tại $A$ có $BC = 10$ cm. Gọi $O$ là giao điểm ba đường trung trực của tam giác. Độ dài $OA$ là",
            options: ["$10$ cm", "$20$ cm", "$2{,}5$ cm", "$5$ cm"],
            answer: 3,
            explain: "Trong tam giác vuông, ba đường trung trực đồng quy tại trung điểm $O$ của cạnh huyền $BC$. Do đó $OA = OB = OC = \\dfrac{BC}{2} = 5$ cm."
          },
          {
            id: "d1q10", level: "kho", source: "SBT Bài 35 – Ví dụ 2",
            q: "Tam giác $ABC$ nhọn có $\\widehat{A} = 70^\\circ$, $H$ là trực tâm. Số đo góc $BHC$ là",
            options: ["$70^\\circ$", "$110^\\circ$", "$140^\\circ$", "$20^\\circ$"],
            answer: 1,
            explain: "Tam giác nhọn nên $H$ nằm trong tam giác. Gọi $BJ$, $CK$ là hai đường cao. Từ hai tam giác vuông $AKH$, $AJH$: $\\widehat{KHJ} + \\widehat{BAC} = 180^\\circ$, mà $\\widehat{BHC} = \\widehat{KHJ}$ (đối đỉnh). Vậy $\\widehat{BHC} = 180^\\circ - 70^\\circ = 110^\\circ$."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK tr.78 – Ví dụ 1 (mở rộng)", maxPoints: 3,
            q: "Cho tam giác $ABC$ cân tại $A$ (góc $A$ nhọn), $M$ là trung điểm của $BC$. Kẻ đường cao $BK$ ($K$ thuộc $AC$), $BK$ cắt $AM$ tại $H$." + figCanOH +
              "a) Chứng minh $AM$ là đường trung trực của đoạn thẳng $BC$.<br>b) Gọi $O$ là điểm cách đều ba đỉnh của tam giác $ABC$. Chứng minh $O$ nằm trên đường thẳng $AM$.<br>c) Chứng minh $CH \\perp AB$.",
            modelAnswer: "a) Xét $\\triangle AMB$ và $\\triangle AMC$ có: $AB = AC$ ($\\triangle ABC$ cân tại $A$); $MB = MC$ ($M$ là trung điểm $BC$); $AM$ là cạnh chung.<br>" +
              "Vậy $\\triangle AMB = \\triangle AMC$ (c.c.c), suy ra $\\widehat{AMB} = \\widehat{AMC}$ (hai góc tương ứng). Mà $\\widehat{AMB} + \\widehat{AMC} = 180^\\circ$ (kề bù) nên $\\widehat{AMB} = \\widehat{AMC} = 90^\\circ$.<br>" +
              "Do đó $AM$ vuông góc với $BC$ tại trung điểm $M$, tức $AM$ là đường trung trực của $BC$.<br>" +
              "b) $O$ cách đều ba đỉnh nên $OB = OC$, suy ra $O$ nằm trên đường trung trực của $BC$. Theo câu a, đường trung trực đó là $AM$. Vậy $O$ nằm trên đường thẳng $AM$.<br>" +
              "c) Theo câu a, $AM \\perp BC$ nên $AM$ là đường cao xuất phát từ $A$; $BK$ là đường cao xuất phát từ $B$. Hai đường cao cắt nhau tại $H$ nên $H$ là trực tâm của tam giác $ABC$.<br>" +
              "Do ba đường cao đồng quy tại $H$ nên đường thẳng $CH$ là đường cao xuất phát từ $C$, tức $CH \\perp AB$.",
            rubric: [
              { pts: 1, text: "Câu a: chứng minh $\\triangle AMB = \\triangle AMC$ (c.c.c)." },
              { pts: 0.5, text: "Câu a: suy ra $\\widehat{AMB} = 90^\\circ$ và kết luận $AM$ là trung trực của $BC$." },
              { pts: 0.75, text: "Câu b: $OB = OC$ nên $O$ thuộc trung trực của $BC$, tức thuộc $AM$." },
              { pts: 0.75, text: "Câu c: chỉ ra $H$ là trực tâm (giao của hai đường cao $AM$, $BK$), kết luận $CH \\perp AB$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK tr.79 – Hình 9.42",
            q: "Trong hình dưới, $AI \\perp BC$ ($I$ thuộc $BC$). Đoạn thẳng $AI$ là" + figDuongCaoAI,
            options: ["đường trung tuyến của tam giác $ABC$", "đường phân giác của tam giác $ABC$", "đường trung trực của tam giác $ABC$", "đường cao của tam giác $ABC$"],
            answer: 3,
            explain: "$AI$ kẻ từ đỉnh $A$ và vuông góc với cạnh đối diện $BC$ nên $AI$ là đường cao xuất phát từ $A$. $I$ không phải trung điểm $BC$ nên $AI$ không là trung tuyến, cũng không là trung trực."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.78 – Định lí 1",
            q: "Ba đường trung trực của một tam giác",
            options: ["đồng quy tại một điểm", "đôi một song song", "luôn đi qua ba đỉnh của tam giác", "đồng quy tại trọng tâm của tam giác"],
            answer: 0,
            explain: "Định lí 1: ba đường trung trực của một tam giác đồng quy tại một điểm (cách đều ba đỉnh). Điểm này nói chung không phải trọng tâm."
          },
          {
            id: "d2q3", level: "de", source: "SGK tr.80 – Chú ý",
            q: "Trực tâm của một tam giác nhọn",
            options: ["nằm bên ngoài tam giác", "nằm bên trong tam giác", "trùng với một đỉnh của tam giác", "nằm trên một cạnh của tam giác"],
            answer: 1,
            explain: "Khi $ABC$ là tam giác nhọn thì trực tâm $H$ nằm bên trong tam giác."
          },
          {
            id: "d2q4", level: "de", source: "SBT tr.56 – Kiến thức cần nhớ",
            q: "Đường cao xuất phát từ đỉnh $A$ của tam giác $ABC$ là đoạn thẳng",
            options: ["nối $A$ với trung điểm của $BC$", "chia góc $A$ thành hai góc bằng nhau", "kẻ từ $A$ vuông góc với đường thẳng $BC$", "vuông góc với $BC$ tại trung điểm của $BC$"],
            answer: 2,
            explain: "Đoạn thẳng kẻ từ đỉnh $A$ vuông góc với đường thẳng chứa cạnh đối diện $BC$ là đường cao xuất phát từ $A$."
          },
          {
            id: "d2q5", level: "vua", source: "mới",
            q: "Cho $O$ là giao điểm ba đường trung trực của tam giác $ABC$, biết $\\widehat{OAB} = 25^\\circ$. Số đo góc $AOB$ là",
            options: ["$25^\\circ$", "$50^\\circ$", "$155^\\circ$", "$130^\\circ$"],
            answer: 3,
            explain: "$OA = OB$ nên tam giác $OAB$ cân tại $O$, suy ra $\\widehat{OBA} = \\widehat{OAB} = 25^\\circ$. Do đó $\\widehat{AOB} = 180^\\circ - 2 \\cdot 25^\\circ = 130^\\circ$."
          },
          {
            id: "d2q6", level: "vua", source: "SGK Bài 35 – BT 9.26",
            q: "Gọi $H$ là trực tâm của tam giác $ABC$ không vuông. Trực tâm của tam giác $HBC$ là",
            options: ["điểm $A$", "điểm $H$", "điểm $B$", "điểm $C$"],
            answer: 0,
            explain: "Trong tam giác $HBC$: $BA \\perp HC$ (vì $CH$ là đường cao của $\\triangle ABC$) và $CA \\perp HB$. Vậy hai đường cao của tam giác $HBC$ kẻ từ $B$, $C$ nằm trên $BA$, $CA$ và cắt nhau tại $A$. Trực tâm của $\\triangle HBC$ là $A$."
          },
          {
            id: "d2q7", level: "vua", source: "SBT Bài 35 – Ví dụ 1a",
            q: "Tam giác $ABC$ vuông tại $A$. Giao điểm ba đường trung trực của tam giác này",
            options: ["trùng với đỉnh $A$", "là trọng tâm của tam giác", "là trung điểm của cạnh $BC$", "nằm bên ngoài tam giác"],
            answer: 2,
            explain: "Ba đường trung trực của tam giác vuông đồng quy tại trung điểm của cạnh huyền $BC$. (Đỉnh góc vuông $A$ là trực tâm, đừng nhầm.)"
          },
          {
            id: "d2q8", level: "vua", source: "SGK tr.80 – Ví dụ 2",
            q: "Cho tam giác đều $ABC$ có trọng tâm $G$, trực tâm $H$ và giao điểm ba đường trung trực $O$. Khẳng định nào đúng?",
            options: ["$G$, $H$, $O$ là ba điểm phân biệt", "$G$, $H$, $O$ trùng nhau", "$G$ trùng $H$ nhưng khác $O$", "$H$ trùng $O$ nhưng khác $G$"],
            answer: 1,
            explain: "Tam giác đều cân tại mỗi đỉnh, nên mỗi đường cao đồng thời là đường trung trực và đường trung tuyến. Vì vậy trực tâm, trọng tâm và giao điểm ba đường trung trực trùng nhau."
          },
          {
            id: "d2q9", level: "kho", source: "SGK Bài 35 – BT 9.27",
            q: "Tam giác $ABC$ có $\\widehat{A} = 100^\\circ$ và trực tâm $H$. Số đo góc $BHC$ là",
            options: ["$100^\\circ$", "$50^\\circ$", "$80^\\circ$", "$160^\\circ$"],
            answer: 2,
            explain: "Góc $A$ tù nên $H$ nằm ngoài tam giác. Gọi $J$, $K$ là chân đường cao kẻ từ $B$, $C$ (nằm trên tia đối của $AC$, $AB$). Tam giác $BKH$ vuông tại $K$ nên $\\widehat{BHC} = 90^\\circ - \\widehat{KBH}$; tam giác $BJA$ vuông tại $J$ nên $\\widehat{JBA} = 90^\\circ - \\widehat{JAB} = 90^\\circ - (180^\\circ - 100^\\circ) = 10^\\circ$. Suy ra $\\widehat{BHC} = 90^\\circ - 10^\\circ = 80^\\circ$ $(= 180^\\circ - \\widehat{A})$."
          },
          {
            id: "d2q10", level: "kho", source: "SGK Bài 35 – BT 9.28",
            q: "Điểm $O$ cách đều ba đỉnh của tam giác $ABC$ và nằm trên cạnh $BC$. Biết $\\widehat{B} = 35^\\circ$. Số đo góc $C$ là",
            options: ["$55^\\circ$", "$35^\\circ$", "$90^\\circ$", "$110^\\circ$"],
            answer: 0,
            explain: "Điểm cách đều ba đỉnh nằm trên một cạnh thì tam giác vuông, ở đây vuông tại $A$ ($\\widehat{A} = 90^\\circ$). Vậy $\\widehat{C} = 90^\\circ - 35^\\circ = 55^\\circ$."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SGK Bài 35 – BT 9.28", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ và điểm $O$ cách đều ba đỉnh của tam giác. Biết $O$ nằm trên cạnh $BC$. Chứng minh tam giác $ABC$ vuông tại $A$." + figOtrenBC,
            modelAnswer: "Ta có $OA = OB = OC$ và $O$ nằm trên cạnh $BC$.<br>" +
              "$OA = OB$ nên tam giác $OAB$ cân tại $O$, suy ra $\\widehat{OBA} = \\widehat{OAB}$.<br>" +
              "$OA = OC$ nên tam giác $OAC$ cân tại $O$, suy ra $\\widehat{OCA} = \\widehat{OAC}$.<br>" +
              "Trong tam giác $ABC$: $\\widehat{B} + \\widehat{C} + \\widehat{BAC} = 180^\\circ$, mà $\\widehat{BAC} = \\widehat{OAB} + \\widehat{OAC}$ ($O$ nằm giữa $B$ và $C$).<br>" +
              "Do đó $2(\\widehat{OAB} + \\widehat{OAC}) = 180^\\circ$, hay $\\widehat{BAC} = 90^\\circ$. Vậy tam giác $ABC$ vuông tại $A$.",
            rubric: [
              { pts: 0.5, text: "Chỉ ra hai tam giác cân $OAB$, $OAC$ và các cặp góc bằng nhau." },
              { pts: 0.5, text: "Dùng tổng ba góc của tam giác $ABC$ và $\\widehat{BAC} = \\widehat{OAB} + \\widehat{OAC}$." },
              { pts: 0.5, text: "Suy ra $\\widehat{BAC} = 90^\\circ$, kết luận tam giác vuông tại $A$." }
            ]
          },
          {
            id: "d2e2", level: "kho", source: "SBT Bài 35 – Ví dụ 2", maxPoints: 1.5,
            q: "Tam giác $ABC$ nhọn có ba đường cao $AI$, $BJ$, $CK$ đồng quy tại $H$. Chứng minh $\\widehat{BHC} = 180^\\circ - \\widehat{BAC}$. Áp dụng: tính $\\widehat{BHC}$ khi $\\widehat{BAC} = 65^\\circ$." + figVidu2,
            modelAnswer: "Tam giác $AKH$ vuông tại $K$ nên $\\widehat{KHA} + \\widehat{KAH} = 90^\\circ$.<br>" +
              "Tam giác $AJH$ vuông tại $J$ nên $\\widehat{JHA} + \\widehat{JAH} = 90^\\circ$.<br>" +
              "Cộng vế: $(\\widehat{KHA} + \\widehat{JHA}) + (\\widehat{KAH} + \\widehat{JAH}) = 180^\\circ$, hay $\\widehat{KHJ} + \\widehat{BAC} = 180^\\circ$.<br>" +
              "Mà $\\widehat{KHJ} = \\widehat{BHC}$ (hai góc đối đỉnh) nên $\\widehat{BHC} = 180^\\circ - \\widehat{BAC}$.<br>" +
              "Áp dụng: $\\widehat{BHC} = 180^\\circ - 65^\\circ = 115^\\circ$.",
            rubric: [
              { pts: 0.5, text: "Viết đúng hai đẳng thức từ hai tam giác vuông $AKH$, $AJH$." },
              { pts: 0.5, text: "Cộng lại được $\\widehat{KHJ} + \\widehat{BAC} = 180^\\circ$ và dùng góc đối đỉnh để kết luận." },
              { pts: 0.5, text: "Tính đúng $\\widehat{BHC} = 115^\\circ$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.79 – Thử thách nhỏ",
            q: "Điểm cách đều ba đỉnh của một tam giác là giao điểm của",
            options: ["ba đường trung tuyến", "ba đường phân giác", "ba đường trung trực", "ba đường cao"],
            answer: 2,
            explain: "Điểm cách đều ba đỉnh của tam giác phải là giao điểm ba đường trung trực của tam giác đó."
          },
          {
            id: "d3q2", level: "de", source: "SGK tr.80 – Chú ý",
            q: "Tam giác $MNP$ vuông tại $N$. Trực tâm của tam giác $MNP$ là",
            options: ["điểm $M$", "điểm $N$", "điểm $P$", "trung điểm của $MP$"],
            answer: 1,
            explain: "Trực tâm của tam giác vuông trùng với đỉnh góc vuông, ở đây là $N$."
          },
          {
            id: "d3q3", level: "de", source: "SGK tr.79 – Đường cao",
            q: "Trong tam giác $ABC$, $BJ$ là đường cao xuất phát từ $B$ ($J$ thuộc đường thẳng $AC$). Khi đó",
            options: ["$BJ \\perp AB$", "$J$ là trung điểm của $AC$", "$BJ \\perp BC$", "$BJ \\perp AC$"],
            answer: 3,
            explain: "Đường cao xuất phát từ $B$ vuông góc với đường thẳng chứa cạnh đối diện $AC$."
          },
          {
            id: "d3q4", level: "de", source: "SGK tr.77 – Định nghĩa",
            q: "Đường trung trực ứng với cạnh $BC$ của tam giác $ABC$ là đường thẳng",
            options: ["vuông góc với $BC$ tại trung điểm của $BC$", "đi qua $A$ và vuông góc với $BC$", "đi qua $A$ và trung điểm của $BC$", "đi qua $A$ và song song với $BC$"],
            answer: 0,
            explain: "Đường trung trực của cạnh $BC$ là đường thẳng vuông góc với $BC$ tại trung điểm của $BC$. Nói chung nó không đi qua đỉnh $A$ (chỉ đi qua $A$ khi tam giác cân tại $A$)."
          },
          {
            id: "d3q5", level: "vua", source: "SGK tr.77 – Nhận xét",
            q: "Tam giác $ABC$ cân tại $A$. Đường trung trực của cạnh $BC$ luôn đi qua điểm nào?",
            options: ["Điểm $B$", "Điểm $C$", "Trung điểm của $AB$", "Điểm $A$"],
            answer: 3,
            explain: "$AB = AC$ nên $A$ cách đều $B$ và $C$, do đó $A$ nằm trên đường trung trực của $BC$."
          },
          {
            id: "d3q6", level: "vua", source: "mới",
            q: "Gọi $O$ là giao điểm ba đường trung trực của tam giác $ABC$ ($O$ không nằm trên $BC$). Tam giác $OBC$ là",
            options: ["tam giác cân tại $O$", "tam giác đều", "tam giác vuông tại $O$", "tam giác cân tại $B$"],
            answer: 0,
            explain: "$O$ thuộc trung trực của $BC$ nên $OB = OC$, tam giác $OBC$ cân tại $O$. Nó chưa chắc đều hay vuông."
          },
          {
            id: "d3q7", level: "vua", source: "SGK tr.80 – Chú ý",
            q: "Tam giác $ABC$ có trực tâm trùng với đỉnh $C$. Tam giác $ABC$ là",
            options: ["tam giác đều", "tam giác vuông tại $C$", "tam giác tù", "tam giác vuông tại $A$"],
            answer: 1,
            explain: "Trực tâm là $C$ nên đường cao kẻ từ $A$ đi qua $C$, tức $AC \\perp BC$. Vậy tam giác $ABC$ vuông tại $C$."
          },
          {
            id: "d3q8", level: "vua", source: "SGK tr.80 – Chú ý",
            q: "Tam giác $ABC$ có trực tâm $H$ nằm bên ngoài tam giác. Tam giác $ABC$ là",
            options: ["tam giác nhọn", "tam giác vuông", "tam giác tù", "tam giác đều"],
            answer: 2,
            explain: "Trực tâm nằm trong tam giác nhọn, trùng đỉnh góc vuông của tam giác vuông, nằm ngoài tam giác tù. Vậy $ABC$ là tam giác tù."
          },
          {
            id: "d3q9", level: "kho", source: "SBT Bài 35 – Ví dụ 2",
            q: "Tam giác $ABC$ nhọn có trực tâm $H$ và $\\widehat{BHC} = 125^\\circ$. Số đo góc $BAC$ là",
            options: ["$125^\\circ$", "$62{,}5^\\circ$", "$35^\\circ$", "$55^\\circ$"],
            answer: 3,
            explain: "Với $H$ nằm trong tam giác: $\\widehat{BHC} = 180^\\circ - \\widehat{BAC}$, nên $\\widehat{BAC} = 180^\\circ - 125^\\circ = 55^\\circ$."
          },
          {
            id: "d3q10", level: "kho", source: "SBT Bài 35 – Ví dụ 1",
            q: "Tam giác $ABC$ vuông tại $A$ có $\\widehat{B} = 40^\\circ$, $M$ là trung điểm của $BC$. Số đo góc $AMC$ là",
            options: ["$40^\\circ$", "$80^\\circ$", "$100^\\circ$", "$50^\\circ$"],
            answer: 1,
            explain: "$M$ là trung điểm cạnh huyền nên $MA = MB = MC$. Tam giác $MAB$ cân tại $M$: $\\widehat{MAB} = \\widehat{B} = 40^\\circ$, nên $\\widehat{AMB} = 180^\\circ - 80^\\circ = 100^\\circ$. Suy ra $\\widehat{AMC} = 180^\\circ - 100^\\circ = 80^\\circ$ (kề bù)."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK tr.79 – Luyện tập 1", maxPoints: 1.5,
            q: "Cho tam giác đều $ABC$ có ba đường trung tuyến $AM$, $BN$, $CP$ cắt nhau tại trọng tâm $G$. Chứng minh $G$ cách đều ba đỉnh của tam giác $ABC$." + figDeuG,
            modelAnswer: "Tam giác $ABC$ đều nên cân tại $A$. Xét $\\triangle AMB$ và $\\triangle AMC$ có: $AB = AC$; $MB = MC$ ($M$ là trung điểm $BC$); $AM$ chung. Vậy $\\triangle AMB = \\triangle AMC$ (c.c.c), suy ra $\\widehat{AMB} = \\widehat{AMC} = 90^\\circ$ (bằng nhau và kề bù).<br>" +
              "Do đó trung tuyến $AM$ là đường trung trực của $BC$.<br>" +
              "Tương tự (tam giác đều cũng cân tại $B$ và tại $C$), $BN$ là đường trung trực của $CA$, $CP$ là đường trung trực của $AB$.<br>" +
              "Vậy $G$ là giao điểm ba đường trung trực của tam giác $ABC$, nên $GA = GB = GC$.",
            rubric: [
              { pts: 0.75, text: "Chứng minh trung tuyến $AM$ là đường trung trực của $BC$ (qua hai tam giác bằng nhau)." },
              { pts: 0.25, text: "Lập luận tương tự cho $BN$, $CP$." },
              { pts: 0.5, text: "Kết luận $G$ là giao điểm ba đường trung trực nên cách đều ba đỉnh." }
            ]
          },
          {
            id: "d3e2", level: "kho", source: "SBT Bài 35 – BT 9.19", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ vuông tại $A$. Trên tia đối của tia $CB$ lấy điểm $D$. Đường thẳng vuông góc với $BC$ tại $D$ cắt đường thẳng $AB$ tại $E$ và cắt đường thẳng $AC$ tại $F$.<br>a) Chứng minh $C$ là trực tâm của tam giác $BEF$.<br>b) Chứng minh $EC \\perp BF$." + figBEF,
            modelAnswer: "a) Xét tam giác $BEF$:<br>" +
              "• $BD \\perp EF$ (giả thiết) nên đường thẳng $BD$ (tức đường thẳng $BC$) là đường cao xuất phát từ $B$.<br>" +
              "• $FA \\perp BE$ (vì $AC \\perp AB$, mà $F$ thuộc đường thẳng $AC$, $E$ thuộc đường thẳng $AB$) nên đường thẳng $FA$ là đường cao xuất phát từ $F$.<br>" +
              "Hai đường cao $BD$ và $FA$ cắt nhau tại $C$, nên $C$ là trực tâm của tam giác $BEF$.<br>" +
              "b) Ba đường cao của tam giác $BEF$ đồng quy tại trực tâm $C$, nên đường thẳng $EC$ là đường cao xuất phát từ $E$. Do đó $EC \\perp BF$.",
            rubric: [
              { pts: 0.5, text: "Chỉ ra $BD$ là đường cao từ $B$ của tam giác $BEF$." },
              { pts: 0.5, text: "Chỉ ra $FA$ là đường cao từ $F$ và kết luận $C$ (giao điểm) là trực tâm." },
              { pts: 0.5, text: "Câu b: dùng ba đường cao đồng quy, suy ra $EC \\perp BF$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "SGK Bài 35 – BT 9.26",
            q: "Gọi $H$ là trực tâm của tam giác $ABC$ không vuông. Trực tâm của tam giác $HAB$ là",
            options: ["điểm $H$", "điểm $A$", "điểm $C$", "điểm $B$"],
            answer: 2,
            explain: "Trong tam giác $HAB$: $AC \\perp HB$ (vì $BH$ là đường cao của $\\triangle ABC$) và $BC \\perp HA$. Vậy hai đường cao kẻ từ $A$, $B$ của tam giác $HAB$ nằm trên $AC$, $BC$ và cắt nhau tại $C$."
          },
          {
            id: "d4q2", level: "vua", source: "mới",
            q: "Tam giác $ABC$ vuông tại $A$ có $\\widehat{B} = 60^\\circ$ và $BC = 8$ cm. Độ dài cạnh $AB$ là",
            options: ["$4$ cm", "$8$ cm", "$6$ cm", "$16$ cm"],
            answer: 0,
            explain: "Gọi $O$ là trung điểm $BC$ thì $O$ là giao điểm ba đường trung trực, $OA = OB = 4$ cm. Tam giác $OAB$ cân tại $O$ có $\\widehat{B} = 60^\\circ$ nên là tam giác đều, do đó $AB = OB = 4$ cm."
          },
          {
            id: "d4q3", level: "kho", source: "mới",
            q: "Tam giác $ABC$ nhọn có trực tâm $H$, biết $\\widehat{HBC} = 20^\\circ$. Số đo góc $ACB$ là",
            options: ["$20^\\circ$", "$110^\\circ$", "$60^\\circ$", "$70^\\circ$"],
            answer: 3,
            explain: "Đường cao $BJ$ đi qua $H$ nên $\\widehat{JBC} = \\widehat{HBC} = 20^\\circ$. Tam giác $BJC$ vuông tại $J$ nên $\\widehat{ACB} = 90^\\circ - 20^\\circ = 70^\\circ$."
          },
          {
            id: "d4q4", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có $\\widehat{A} = 50^\\circ$, $\\widehat{B} = 60^\\circ$, $\\widehat{C} = 70^\\circ$ và $O$ là giao điểm ba đường trung trực. Số đo góc $BOC$ là",
            options: ["$50^\\circ$", "$100^\\circ$", "$130^\\circ$", "$80^\\circ$"],
            answer: 1,
            explain: "Tam giác nhọn nên (thừa nhận qua hình vẽ) $O$ nằm trong tam giác. Các tam giác $OAB$, $OBC$, $OCA$ cân tại $O$ nên $\\widehat{OAB} = \\widehat{OBA}$, $\\widehat{OBC} = \\widehat{OCB}$, $\\widehat{OCA} = \\widehat{OAC}$. Tổng ba góc của $\\triangle ABC$: $2\\widehat{OAB} + 2\\widehat{OAC} + 2\\widehat{OBC} = 180^\\circ$, tức $2 \\cdot 50^\\circ + 2\\widehat{OBC} = 180^\\circ$, nên $\\widehat{OBC} = 40^\\circ$. Vậy $\\widehat{BOC} = 180^\\circ - 80^\\circ = 100^\\circ$."
          },
          {
            id: "d4q5", level: "kho", source: "mới",
            q: "Tam giác $ABC$ cân tại $A$ có $\\widehat{A} = 40^\\circ$, $O$ là giao điểm ba đường trung trực. Số đo góc $OBC$ là",
            options: ["$40^\\circ$", "$20^\\circ$", "$50^\\circ$", "$70^\\circ$"],
            answer: 2,
            explain: "$\\widehat{B} = \\widehat{C} = 70^\\circ$. Trung trực của $BC$ đi qua $A$ và là tia phân giác góc $A$, $O$ nằm trên đó (theo hình vẽ, $O$ nằm trong tam giác nhọn này) nên $\\widehat{OAB} = 20^\\circ$. Tam giác $OAB$ cân tại $O$ nên $\\widehat{OBA} = 20^\\circ$. Vậy $\\widehat{OBC} = 70^\\circ - 20^\\circ = 50^\\circ$."
          },
          {
            id: "d4q6", level: "kho", source: "SBT Bài 35 – BT 9.22 (biến đổi)",
            q: "Tam giác $ABC$ có $\\widehat{B} = 70^\\circ$, $\\widehat{C} = 40^\\circ$. Đường trung trực của $BC$ cắt cạnh $AC$ tại $D$. Số đo góc $ABD$ là",
            options: ["$40^\\circ$", "$70^\\circ$", "$110^\\circ$", "$30^\\circ$"],
            answer: 3,
            explain: "$D$ thuộc trung trực của $BC$ nên $DB = DC$, tam giác $DBC$ cân tại $D$: $\\widehat{DBC} = \\widehat{C} = 40^\\circ$. Vậy $\\widehat{ABD} = 70^\\circ - 40^\\circ = 30^\\circ$."
          },
          {
            id: "d4q7", level: "kho", source: "SBT Bài 35 – BT 9.21",
            q: "Tam giác $ABC$ nhọn có trực tâm $H$ và $AH = BC$. Số đo góc $BAC$ là",
            options: ["$45^\\circ$", "$30^\\circ$", "$60^\\circ$", "$90^\\circ$"],
            answer: 0,
            explain: "Gọi $BJ$ là đường cao. Hai tam giác vuông $AHJ$, $BCJ$ có cạnh huyền $AH = BC$ và $\\widehat{JAH} = \\widehat{JBC}$ (cùng phụ $\\widehat{C}$) nên bằng nhau, suy ra $AJ = BJ$. Tam giác $ABJ$ vuông cân tại $J$ nên $\\widehat{BAC} = 45^\\circ$."
          },
          {
            id: "d4q8", level: "kho", source: "mới",
            q: "Tam giác $ABC$ nhọn có $\\widehat{ABC} = 70^\\circ$, $\\widehat{ACB} = 60^\\circ$. Hai đường cao $AI$ và $BJ$ cắt nhau tại $H$. Số đo góc $AHB$ là",
            options: ["$60^\\circ$", "$110^\\circ$", "$120^\\circ$", "$130^\\circ$"],
            answer: 2,
            explain: "$\\widehat{BAC} = 180^\\circ - 70^\\circ - 60^\\circ = 50^\\circ$. Tam giác $ABI$ vuông tại $I$: $\\widehat{BAH} = 90^\\circ - 70^\\circ = 20^\\circ$. Tam giác $ABJ$ vuông tại $J$: $\\widehat{ABH} = 90^\\circ - 50^\\circ = 40^\\circ$. Vậy $\\widehat{AHB} = 180^\\circ - 20^\\circ - 40^\\circ = 120^\\circ$ $(= 180^\\circ - \\widehat{C})$."
          },
          {
            id: "d4q9", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có trực tâm $H$ trùng với giao điểm $O$ của ba đường trung trực. Tam giác $ABC$ là",
            options: ["tam giác vuông cân", "tam giác đều", "tam giác cân nhưng không đều", "tam giác tù"],
            answer: 1,
            explain: "Đường cao từ $A$ và trung trực của $BC$ cùng vuông góc với $BC$ và cùng đi qua $H \\equiv O$ nên trùng nhau; do đó $A$ nằm trên trung trực của $BC$, $AB = AC$. Tương tự $BA = BC$. Vậy tam giác $ABC$ đều."
          },
          {
            id: "d4q10", level: "kho", source: "mới",
            q: "Tam giác $ABC$ vuông tại $A$ có $BC = 12$ cm. Gọi $H$ là trực tâm và $O$ là giao điểm ba đường trung trực của tam giác. Độ dài $OH$ là",
            options: ["$6$ cm", "$12$ cm", "$0$ cm", "$3$ cm"],
            answer: 0,
            explain: "Tam giác vuông tại $A$ nên trực tâm $H \\equiv A$, còn $O$ là trung điểm cạnh huyền $BC$. Do đó $OH = OA = \\dfrac{BC}{2} = 6$ cm."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 35 – BT 9.21", maxPoints: 1.5,
            q: "Gọi $H$ là trực tâm của tam giác nhọn $ABC$, $AI$ và $BJ$ là hai đường cao. Biết $AH = BC$, chứng minh $\\widehat{BAC} = 45^\\circ$." + figAH,
            modelAnswer: "Tam giác $AIC$ vuông tại $I$ nên $\\widehat{JAH} = \\widehat{IAC} = 90^\\circ - \\widehat{C}$.<br>" +
              "Tam giác $BJC$ vuông tại $J$ nên $\\widehat{JBC} = 90^\\circ - \\widehat{C}$. Suy ra $\\widehat{JAH} = \\widehat{JBC}$.<br>" +
              "Xét hai tam giác vuông $AJH$ (vuông tại $J$) và $BJC$ (vuông tại $J$) có: cạnh huyền $AH = BC$ (giả thiết); $\\widehat{JAH} = \\widehat{JBC}$ (chứng minh trên).<br>" +
              "Vậy $\\triangle AJH = \\triangle BJC$ (cạnh huyền – góc nhọn), suy ra $AJ = BJ$.<br>" +
              "Tam giác $AJB$ vuông tại $J$ có $AJ = BJ$ nên là tam giác vuông cân, do đó $\\widehat{BAJ} = 45^\\circ$, tức $\\widehat{BAC} = 45^\\circ$.",
            rubric: [
              { pts: 0.5, text: "Chứng minh $\\widehat{JAH} = \\widehat{JBC}$ (cùng phụ với $\\widehat{C}$)." },
              { pts: 0.5, text: "Chứng minh $\\triangle AJH = \\triangle BJC$ (cạnh huyền – góc nhọn), suy ra $AJ = BJ$." },
              { pts: 0.5, text: "Tam giác $AJB$ vuông cân, kết luận $\\widehat{BAC} = 45^\\circ$." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 35 – BT 9.22a, c", maxPoints: 1.5,
            q: "Cho tam giác $ABC$. Đường trung trực $d$ của cạnh $BC$ cắt cạnh $AC$ tại điểm $D$ nằm giữa $A$ và $C$.<br>a) Chứng minh $AC > AB$.<br>b) Lấy điểm $M$ bất kì thuộc $d$, $M$ khác $D$. Chứng minh $MA + MB > DA + DB$." + figTrungTrucD,
            modelAnswer: "a) $D$ thuộc trung trực của $BC$ nên $DB = DC$. $D$ nằm giữa $A$ và $C$ nên $AC = AD + DC = AD + DB$.<br>" +
              "Trong tam giác $ABD$, theo bất đẳng thức tam giác: $AD + DB > AB$. Vậy $AC > AB$.<br>" +
              "b) $M$ thuộc $d$ nên $MB = MC$, do đó $MA + MB = MA + MC$.<br>" +
              "$M$ khác $D$ nên $M$ không nằm trên đường thẳng $AC$ ($d$ chỉ cắt $AC$ tại $D$). Trong tam giác $AMC$, theo bất đẳng thức tam giác: $MA + MC > AC$.<br>" +
              "Mà $AC = AD + DC = DA + DB$. Vậy $MA + MB > DA + DB$.",
            rubric: [
              { pts: 0.5, text: "Câu a: dùng $DB = DC$ để có $AC = AD + DB$." },
              { pts: 0.25, text: "Câu a: áp dụng bất đẳng thức tam giác trong $\\triangle ABD$, kết luận $AC > AB$." },
              { pts: 0.75, text: "Câu b: $MB = MC$, áp dụng bất đẳng thức tam giác trong $\\triangle AMC$ và $AC = DA + DB$ để kết luận." }
            ]
          }
        ]
      }
    ]
  });
})();
