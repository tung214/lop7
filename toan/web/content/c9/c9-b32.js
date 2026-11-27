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
  function foot(Pt, A, B) {   // chân đường vuông góc hạ từ Pt xuống đường thẳng AB
    var dx = B[0] - A[0], dy = B[1] - A[1], t = ((Pt[0] - A[0]) * dx + (Pt[1] - A[1]) * dy) / (dx * dx + dy * dy);
    return [A[0] + dx * t, A[1] + dy * t];
  }

  // ----- các hình dùng trong bài -----
  // Hình 9.9: đường vuông góc AH, đường xiên AM
  var figDinhNghia = fig({
    pts: { A: [110, 30], H: [110, 160], M: [225, 160], D1: [35, 160], D2: [275, 160] },
    names: ["A", "H", "M"],
    segs: [["D1", "D2"], ["A", "H"], ["A", "M", "red"]], right: [["H", "D2", "A"]],
    texts: [["d", 268, 147], ["đường vuông góc", 54, 95], ["đường xiên", 205, 88, 1]],
    off: { A: [0, -13], H: [0, 15], M: [0, 15] }
  });
  // Hình 9.11: H, M, N trên d, M nằm giữa H và N
  var figHMN = fig({
    pts: { A: [80, 30], H: [80, 160], M: [160, 160], N: [255, 160], D1: [35, 160], D2: [285, 160] },
    names: ["A", "H", "M", "N"],
    segs: [["D1", "D2"], ["A", "H"], ["A", "M"], ["A", "N"]], right: [["H", "D2", "A"]],
    arcs: [["M", "A", "N", 1, 1]],
    texts: [["d", 45, 147]], off: { A: [0, -13], H: [0, 15], M: [0, 15], N: [0, 15] }
  });
  // Hình vuông ABCD có M trên cạnh BC (ví dụ 1 và Đề 1)
  function figVuong(side) {
    return fig({
      pts: { A: [90, 30], B: [90, 170], C: [230, 170], D: [230, 30], M: [150, 170] },
      segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "M"], ["A", "C", "dash"]],
      right: [["B", "C", "A"]], texts: [[side, 160, 16]],
      off: { A: [-12, -6], B: [-12, 8], C: [12, 8], D: [12, -6], M: [0, 15] }
    });
  }
  var figVuong3 = figVuong("3 cm"), figVuong4 = figVuong("4 cm");
  // Tam giác cân ABC, BI ⊥ AC, CK ⊥ AB (SBT 9.8)
  var cA = [150, 22], cB = [65, 175], cC = [235, 175];
  var figCanBI = fig({
    pts: { A: cA, B: cB, C: cC, I: foot(cB, cA, cC), K: foot(cC, cA, cB) },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "I"], ["C", "K"]],
    ticks: [["A", "B", 1], ["A", "C", 1]], right: [["I", "C", "B"], ["K", "B", "C"]],
    off: { I: [13, -4], K: [-13, -4] }
  });
  // Tam giác cân ABC, H trung điểm BC, M nằm giữa B và H (Đề 2)
  var figCanM = fig({
    pts: { A: [150, 25], B: [60, 170], C: [240, 170], H: [150, 170], M: [120, 170] },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "H", "dash"], ["A", "M"]],
    ticks: [["A", "B", 1], ["A", "C", 1], ["B", "H", 2], ["H", "C", 2]], right: [["H", "C", "A"]],
    off: { H: [0, 15], M: [0, 15] }
  });
  // Tam giác ABC vuông tại A, M thuộc AB, N thuộc AC (SGK 9.9)
  var figVuongMN = fig({
    pts: { A: [70, 170], B: [250, 170], C: [70, 28], M: [160, 170], N: [70, 95] },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["M", "N"], ["N", "B", "dash"]],
    right: [["A", "B", "C"]],
    off: { A: [-12, 8], B: [12, 8], C: [-12, -4], M: [0, 15], N: [-13, 0] }
  });
  // Tam giác ABC, M trung điểm BC, AH ⊥ BC (Đề 3)
  var figTrungTuyen = fig({
    pts: { A: [115, 30], B: [45, 170], C: [265, 170], H: [115, 170], M: [155, 170] },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "H"], ["A", "M"]],
    ticks: [["B", "M", 2], ["M", "C", 2]], right: [["H", "C", "A"]],
    off: { H: [0, 15], M: [0, 15] }
  });
  // Bể bơi (tình huống mở đầu)
  var figBeBoi = fig({
    pts: { A: [90, 40], B: [170, 40], C: [250, 40], O: [90, 165], E1: [40, 40], E2: [285, 40] },
    names: ["A", "B", "C", "O"],
    segs: [["E1", "E2"], ["O", "A"], ["O", "B"], ["O", "C"]], right: [["A", "E2", "O"]],
    texts: [["bờ bể", 268, 56]], off: { A: [0, -13], B: [0, -13], C: [0, -13], O: [0, 15] }
  });
  // Đường xiên AK, đường vuông góc AH (Đề 3)
  var figAK = fig({
    pts: { A: [200, 30], H: [200, 160], K: [85, 160], D1: [35, 160], D2: [275, 160] },
    names: ["A", "H", "K"],
    segs: [["D1", "D2"], ["A", "H"], ["A", "K"]], right: [["H", "K", "A"]],
    texts: [["d", 268, 147]], off: { A: [0, -13], H: [0, 15], K: [0, 15] }
  });
  // Hai đường thẳng song song c, d (SBT 9.5)
  var figSongSong = fig({
    pts: { M: [90, 50], "M'": [210, 50], H: [90, 160], "H'": [210, 160], C1: [35, 50], C2: [275, 50], D1: [35, 160], D2: [275, 160] },
    names: ["M", "M'", "H", "H'"],
    segs: [["C1", "C2"], ["D1", "D2"], ["M", "H"], ["M'", "H'"], ["M", "H'", "dash"]],
    right: [["H", "D1", "M"], ["H'", "D2", "M'"]],
    texts: [["c", 268, 38], ["d", 268, 148]],
    off: { M: [0, -13], "M'": [0, -13], H: [0, 15], "H'": [0, 15] }
  });
  // Tam giác ABC có AB < AC, AH ⊥ BC, B' đối xứng với B qua H (Đề 4)
  var figAB = fig({
    pts: { A: [125, 28], B: [55, 165], C: [265, 165], H: [125, 165], "B'": [195, 165] },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "H"], ["A", "B'", "dash"]],
    ticks: [["B", "H", 1], ["H", "B'", 1]], right: [["H", "C", "A"]],
    off: { H: [0, 15], "B'": [0, 15] }
  });

  registerLesson({
    id: "c9-b32",
    chapter: 9,
    kind: "lesson",
    title: "Bài 32. Quan hệ giữa đường vuông góc và đường xiên",
    sgkPages: [63, 65],
    sbtPages: [49, 50],
    objectives: [
      "Nhận biết đường vuông góc, đường xiên kẻ từ một điểm đến một đường thẳng; chân đường vuông góc",
      "Nhận biết khoảng cách từ một điểm đến một đường thẳng",
      "Biết và vận dụng quan hệ giữa đường vuông góc và đường xiên: đường vuông góc là đường ngắn nhất",
      "Dùng quan hệ giữa góc và cạnh đối diện trong tam giác (Bài 31) để so sánh các đường xiên"
    ],

    theory: [
      {
        heading: "1. Đường vuông góc và đường xiên",
        html: "Từ một điểm $A$ không nằm trên đường thẳng $d$, kẻ đường thẳng vuông góc với $d$ tại $H$." + figDinhNghia +
          "<ul><li>Đoạn thẳng $AH$ gọi là <b>đoạn vuông góc</b> hay <b>đường vuông góc</b> kẻ từ điểm $A$ đến đường thẳng $d$. Điểm $H$ gọi là <b>chân đường vuông góc</b> hạ từ $A$ xuống $d$.</li>" +
          "<li>Lấy một điểm $M$ trên $d$ ($M$ khác $H$). Đoạn thẳng $AM$ gọi là một <b>đường xiên</b> kẻ từ $A$ đến đường thẳng $d$.</li>" +
          "<li>Từ $A$ chỉ kẻ được <b>đúng một</b> đường vuông góc đến $d$, nhưng kẻ được <b>vô số</b> đường xiên.</li></ul>"
      },
      {
        heading: "2. So sánh đường vuông góc và đường xiên",
        html: "<b>Định lí.</b> Trong các đường xiên và đường vuông góc kẻ từ một điểm nằm ngoài một đường thẳng đến đường thẳng đó thì <b>đường vuông góc là đường ngắn nhất</b>: $AH < AM$." +
          "<ul><li><i>Giải thích:</i> tam giác $AHM$ vuông tại $H$ nên $\\widehat{AHM} = 90^\\circ$ là góc lớn nhất (hai góc còn lại nhọn). Cạnh $AM$ đối diện góc lớn nhất nên là cạnh lớn nhất (quan hệ giữa góc và cạnh đối diện – Bài 31). Vậy $AM > AH$.</li>" +
          "<li>Nói cách khác: trong tam giác vuông, cạnh huyền lớn hơn mỗi cạnh góc vuông.</li></ul>"
      },
      {
        heading: "3. Khoảng cách từ một điểm đến một đường thẳng",
        html: "<ul><li>Độ dài đoạn vuông góc $AH$ (ngắn nhất trong các đoạn thẳng kẻ từ $A$ đến $d$) gọi là <b>khoảng cách từ điểm $A$ đến đường thẳng $d$</b>.</li>" +
          "<li>Khi điểm $A$ nằm trên đường thẳng $d$, ta coi khoảng cách từ $A$ đến $d$ bằng $0$.</li>" +
          "<li>Chiều cao của tam giác ứng với một cạnh chính là khoảng cách từ đỉnh đối diện đến đường thẳng chứa cạnh đó.</li>" +
          "<li>Nếu khoảng cách từ $A$ đến $d$ bằng $h$ thì mọi điểm $M$ thuộc $d$ đều có $AM \\ge h$ (dấu bằng khi và chỉ khi $M$ trùng $H$).</li>" +
          "<li>Hai đường thẳng song song $c$ và $d$: mọi điểm của $c$ cách $d$ cùng một khoảng (gọi là <b>khoảng cách giữa hai đường thẳng song song</b>) – SBT BT 9.5.</li></ul>"
      },
      {
        heading: "4. So sánh hai đường xiên (Thử thách nhỏ – SGK tr.64)",
        html: "Cho $AH \\perp d$ tại $H$; $M$, $N$ thuộc $d$, $M$ nằm giữa $H$ và $N$ (tức $HM < HN$)." + figHMN +
          "<ul><li>Tam giác $AHM$ vuông tại $H$ nên $\\widehat{AMH}$ nhọn, suy ra góc kề bù $\\widehat{AMN}$ là góc tù.</li>" +
          "<li>Trong tam giác $AMN$, cạnh $AN$ đối diện góc tù nên là cạnh lớn nhất: $AN > AM$.</li>" +
          "<li>Vậy: trên một tia gốc $H$ của $d$, điểm $M$ <b>càng xa $H$</b> thì đường xiên $AM$ <b>càng dài</b>.</li>" +
          "<li>Nếu $HM = HN$ ($M$, $N$ ở hai phía của $H$) thì $\\triangle AHM = \\triangle AHN$ (c.g.c) nên $AM = AN$.</li></ul>"
      }
    ],

    skills: [
      "<b>Nhận diện:</b> đoạn thẳng từ $A$ đến $d$ mà vuông góc với $d$ là đường vuông góc; mọi đoạn thẳng khác nối $A$ với một điểm của $d$ là đường xiên.",
      "<b>So sánh đường vuông góc với đường xiên:</b> tìm tam giác vuông chứa cả hai đoạn — đường xiên là cạnh huyền nên dài hơn.",
      "<b>So sánh hai đường xiên:</b> đưa về một tam giác có một góc tù (góc kề bù với góc nhọn của tam giác vuông) — cạnh đối diện góc tù là cạnh lớn nhất.",
      "<b>Tìm khoảng cách từ điểm đến đường thẳng:</b> chỉ ra (hoặc kẻ) đoạn vuông góc từ điểm đó đến đường thẳng, rồi tính độ dài đoạn đó. Trong hình vuông, hình chữ nhật, tam giác vuông, cạnh vuông góc có sẵn chính là khoảng cách.",
      "<b>Chứng minh hai khoảng cách bằng nhau:</b> thường chứng minh hai tam giác vuông bằng nhau (cạnh huyền – góc nhọn, cạnh huyền – cạnh góc vuông…).",
      "<b>Lỗi hay gặp:</b> lấy độ dài một đường xiên làm khoảng cách; quên rằng khoảng cách phải đo theo đường vuông góc tới <b>đường thẳng chứa</b> cạnh."
    ],

    examples: [
      {
        q: "(SGK tr.64 – Luyện tập) Cho hình vuông $ABCD$ cạnh $3$ cm, $M$ là một điểm trên cạnh $BC$ ($M$ khác $B$)." + figVuong3 +
          "a) Chỉ ra đường vuông góc và các đường xiên kẻ từ $A$ đến đường thẳng $BC$ có trong hình.<br>b) So sánh $AB$ và $AM$.<br>c) Tìm khoảng cách từ điểm $C$ đến đường thẳng $AB$.",
        solution: "a) $AB \\perp BC$ nên $AB$ là đường vuông góc kẻ từ $A$ đến đường thẳng $BC$; $AM$ và $AC$ là các đường xiên.<br>" +
          "b) $AB$ là đường vuông góc, $AM$ là đường xiên kẻ từ $A$ đến $BC$ nên $AB < AM$.<br>" +
          "c) $CB \\perp AB$ (góc $B$ của hình vuông là góc vuông) nên khoảng cách từ $C$ đến đường thẳng $AB$ là $CB = 3$ cm."
      },
      {
        q: "(SGK tr.64 – Thử thách nhỏ) Cho $AH \\perp d$ tại $H$; hai điểm $M$, $N$ thuộc $d$ sao cho $M$ nằm giữa $H$ và $N$. Chứng minh $AM < AN$." + figHMN,
        solution: "Tam giác $AHM$ vuông tại $H$ nên $\\widehat{AMH} < 90^\\circ$.<br>" +
          "Mà $\\widehat{AMN} + \\widehat{AMH} = 180^\\circ$ (hai góc kề bù) nên $\\widehat{AMN} > 90^\\circ$, tức $\\widehat{AMN}$ là góc tù.<br>" +
          "Trong tam giác $AMN$, $\\widehat{AMN}$ tù nên là góc lớn nhất, do đó cạnh đối diện $AN$ là cạnh lớn nhất. Vậy $AM < AN$."
      },
      {
        q: "(SBT Bài 32 – BT 9.8) Cho tam giác $ABC$ cân tại $A$ (các góc đều nhọn). Chứng minh rằng khoảng cách từ $B$ đến đường thẳng $AC$ bằng khoảng cách từ $C$ đến đường thẳng $AB$." + figCanBI,
        solution: "Kẻ $BI \\perp AC$ ($I \\in AC$), $CK \\perp AB$ ($K \\in AB$). Khi đó $BI$, $CK$ lần lượt là khoảng cách từ $B$ đến $AC$ và từ $C$ đến $AB$.<br>" +
          "Xét hai tam giác vuông $BCK$ (vuông tại $K$) và $CBI$ (vuông tại $I$) có: cạnh huyền $BC$ chung; $\\widehat{KBC} = \\widehat{ICB}$ (hai góc ở đáy của tam giác cân $ABC$).<br>" +
          "Vậy $\\triangle BCK = \\triangle CBI$ (cạnh huyền – góc nhọn), suy ra $CK = BI$."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.63 – Khái niệm",
            q: "Cho điểm $A$ không nằm trên đường thẳng $d$, $AH \\perp d$ tại $H$. Đoạn thẳng $AH$ gọi là",
            options: ["đường xiên kẻ từ $A$ đến $d$", "đường vuông góc kẻ từ $A$ đến $d$", "đường trung trực của $d$", "đường phân giác kẻ từ $A$"],
            answer: 1,
            explain: "$AH$ vuông góc với $d$ tại $H$ nên $AH$ là đoạn vuông góc (đường vuông góc) kẻ từ $A$ đến $d$."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.63 – Khái niệm",
            q: "Cho điểm $A$ không nằm trên đường thẳng $d$, $AH \\perp d$ tại $H$, $M$ là điểm thuộc $d$ khác $H$. Đoạn thẳng $AM$ gọi là",
            options: ["đường vuông góc kẻ từ $A$ đến $d$", "chân đường vuông góc", "đường xiên kẻ từ $A$ đến $d$", "khoảng cách từ $A$ đến $d$"],
            answer: 2,
            explain: "$M \\in d$, $M \\ne H$ nên $AM$ không vuông góc với $d$; $AM$ là một đường xiên kẻ từ $A$ đến $d$."
          },
          {
            id: "d1q3", level: "de", source: "SGK tr.63 – Khái niệm",
            q: "Cho điểm $A$ không nằm trên đường thẳng $d$, $AH \\perp d$ tại $H$. Điểm $H$ gọi là",
            options: ["chân đường vuông góc hạ từ $A$ xuống $d$", "trung điểm của đường xiên", "chân đường xiên kẻ từ $A$", "điểm cách đều $A$ và $d$"],
            answer: 0,
            explain: "Theo SGK, $H$ là chân đường vuông góc hạ từ $A$ xuống $d$."
          },
          {
            id: "d1q4", level: "de", source: "SGK tr.64 – Định lí",
            q: "Cho $AH$ là đường vuông góc, $AM$ là một đường xiên kẻ từ điểm $A$ đến đường thẳng $d$. Khẳng định nào đúng?",
            options: ["$AH > AM$", "$AH = AM$", "$AM = 2AH$", "$AH < AM$"],
            answer: 3,
            explain: "Đường vuông góc là đường ngắn nhất nên $AH < AM$ (trong tam giác $AHM$ vuông tại $H$, cạnh huyền $AM$ lớn nhất)."
          },
          {
            id: "d1q5", level: "vua", source: "SGK tr.64 – Chú ý",
            q: "Từ điểm $A$ nằm ngoài đường thẳng $d$, kẻ $AH \\perp d$ ($H \\in d$) và hai đường xiên $AM$, $AN$. Biết $AH = 4$ cm, $AM = 5$ cm, $AN = 6$ cm. Khoảng cách từ $A$ đến $d$ bằng",
            options: ["$5$ cm", "$6$ cm", "$4$ cm", "$15$ cm"],
            answer: 2,
            explain: "Khoảng cách từ $A$ đến $d$ là độ dài đoạn vuông góc $AH = 4$ cm (không phải độ dài đường xiên)."
          },
          {
            id: "d1q6", level: "vua", source: "SGK tr.64 – Chú ý",
            q: "Điểm $A$ nằm trên đường thẳng $d$. Khoảng cách từ $A$ đến $d$ bằng",
            options: ["$1$", "$0$", "không xác định được", "độ dài một đường xiên bất kì"],
            answer: 1,
            explain: "Khi điểm $A$ nằm trên đường thẳng $d$, người ta coi khoảng cách từ $A$ đến $d$ bằng $0$."
          },
          {
            id: "d1q7", level: "vua", source: "SGK Bài 32 – BT 9.6",
            q: "Chiều cao của tam giác $ABC$ ứng với cạnh $BC$ là",
            options: ["độ dài cạnh $AB$", "khoảng cách từ $B$ đến đường thẳng $AC$", "độ dài cạnh $AC$", "khoảng cách từ $A$ đến đường thẳng $BC$"],
            answer: 3,
            explain: "Chiều cao ứng với cạnh $BC$ là độ dài đoạn vuông góc kẻ từ $A$ đến đường thẳng $BC$, tức là khoảng cách từ $A$ đến đường thẳng $BC$."
          },
          {
            id: "d1q8", level: "vua", source: "SGK tr.64 – Luyện tập c",
            q: "Cho hình vuông $ABCD$ có cạnh $5$ cm. Khoảng cách từ $C$ đến đường thẳng $AB$ bằng",
            options: ["$5$ cm", "$10$ cm", "$2{,}5$ cm", "độ dài đoạn $AC$"],
            answer: 0,
            explain: "$CB \\perp AB$ (góc $B$ vuông) nên khoảng cách từ $C$ đến đường thẳng $AB$ là $CB = 5$ cm. $AC$ chỉ là một đường xiên."
          },
          {
            id: "d1q9", level: "vua", source: "mới",
            q: "Từ điểm $A$ nằm ngoài đường thẳng $d$, kẻ $AH \\perp d$ ($H \\in d$), $AH = 3$ cm. Với $M$ là điểm thuộc $d$, độ dài $AM$ có thể bằng",
            options: ["$2$ cm", "$3{,}2$ cm", "$2{,}9$ cm", "$1{,}5$ cm"],
            answer: 1,
            explain: "$AH$ là khoảng cách từ $A$ đến $d$ nên mọi $M \\in d$ đều có $AM \\ge AH = 3$ cm. Chỉ $3{,}2$ cm thoả mãn."
          },
          {
            id: "d1q10", level: "kho", source: "mới",
            q: "Cho tam giác $ABC$ vuông tại $A$, $M$ là một điểm nằm giữa $A$ và $C$. Sắp xếp đúng là",
            options: ["$BM < BA < BC$", "$BA < BC < BM$", "$BA < BM < BC$", "$BC < BM < BA$"],
            answer: 2,
            explain: "$BA \\perp AC$ nên $BA$ là đường vuông góc, $BM$ là đường xiên: $BA < BM$.<br>Tam giác $ABM$ vuông tại $A$ nên $\\widehat{AMB}$ nhọn, suy ra $\\widehat{BMC}$ tù. Trong tam giác $BMC$, cạnh $BC$ đối diện góc tù nên $BM < BC$. Vậy $BA < BM < BC$."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK tr.64 – Luyện tập (đổi số liệu)", maxPoints: 3,
            q: "Cho hình vuông $ABCD$ có cạnh bằng $4$ cm, $M$ là một điểm trên cạnh $BC$ ($M$ khác $B$ và $C$)." + figVuong4 +
              "a) Chỉ ra đường vuông góc và các đường xiên kẻ từ điểm $A$ đến đường thẳng $BC$ có trong hình.<br>b) So sánh $AB$ và $AM$; so sánh $AM$ và $AC$.<br>c) Tìm khoảng cách từ điểm $D$ đến đường thẳng $BC$.",
            modelAnswer: "a) Vì $AB \\perp BC$ (góc $B$ của hình vuông là góc vuông) nên $AB$ là đường vuông góc kẻ từ $A$ đến đường thẳng $BC$; $AM$ và $AC$ là các đường xiên kẻ từ $A$ đến đường thẳng $BC$.<br>" +
              "b) • $AB$ là đường vuông góc, $AM$ là đường xiên kẻ từ $A$ đến $BC$ nên $AB < AM$ (đường vuông góc là đường ngắn nhất).<br>" +
              "• Tam giác $ABM$ vuông tại $B$ nên $\\widehat{AMB} < 90^\\circ$. Do $\\widehat{AMC} + \\widehat{AMB} = 180^\\circ$ (hai góc kề bù) nên $\\widehat{AMC} > 90^\\circ$ (góc tù).<br>" +
              "Trong tam giác $AMC$, góc $AMC$ tù là góc lớn nhất nên cạnh đối diện $AC$ là cạnh lớn nhất. Vậy $AM < AC$.<br>" +
              "c) $DC \\perp BC$ (góc $C$ của hình vuông là góc vuông) nên khoảng cách từ $D$ đến đường thẳng $BC$ là $DC = 4$ cm.",
            rubric: [
              { pts: 0.75, text: "Câu a: chỉ đúng đường vuông góc $AB$ (có lí do $AB \\perp BC$) và các đường xiên $AM$, $AC$." },
              { pts: 0.5, text: "Câu b: kết luận $AB < AM$ theo quan hệ đường vuông góc – đường xiên." },
              { pts: 1, text: "Câu b: chứng minh $\\widehat{AMC}$ tù và suy ra $AM < AC$ (cạnh đối diện góc tù lớn nhất)." },
              { pts: 0.75, text: "Câu c: chỉ ra $DC \\perp BC$ và kết luận khoảng cách bằng $4$ cm." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK tr.64 – Định lí",
            q: "Trong các đường xiên và đường vuông góc kẻ từ một điểm nằm ngoài một đường thẳng đến đường thẳng đó, đường ngắn nhất là",
            options: ["đường xiên bất kì", "đường xiên có chân xa nhất", "đường vuông góc", "không có đường ngắn nhất"],
            answer: 2,
            explain: "Theo định lí SGK tr.64: đường vuông góc là đường ngắn nhất."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.63 – Khái niệm",
            q: "Từ một điểm $A$ nằm ngoài đường thẳng $d$, kẻ được bao nhiêu đường vuông góc đến $d$?",
            options: ["Đúng một", "Hai", "Vô số", "Không kẻ được"],
            answer: 0,
            explain: "Qua một điểm nằm ngoài đường thẳng chỉ có đúng một đường thẳng vuông góc với đường thẳng đó, nên có đúng một đường vuông góc."
          },
          {
            id: "d2q3", level: "de", source: "SGK tr.63 – Khái niệm",
            q: "Từ một điểm $A$ nằm ngoài đường thẳng $d$, kẻ được bao nhiêu đường xiên đến $d$?",
            options: ["Đúng một", "Hai", "Không kẻ được", "Vô số"],
            answer: 3,
            explain: "Mỗi điểm $M$ thuộc $d$, khác chân đường vuông góc $H$, cho một đường xiên $AM$. Đường thẳng $d$ có vô số điểm nên có vô số đường xiên."
          },
          {
            id: "d2q4", level: "de", source: "SGK tr.64 – Chú ý",
            q: "Khoảng cách từ điểm $A$ đến đường thẳng $d$ ($A \\notin d$) là",
            options: ["độ dài đường xiên dài nhất kẻ từ $A$ đến $d$", "độ dài đoạn vuông góc $AH$ kẻ từ $A$ đến $d$", "độ dài một đoạn $AM$ bất kì với $M \\in d$", "độ dài đoạn thẳng nối $A$ với một điểm bất kì"],
            answer: 1,
            explain: "Độ dài đoạn vuông góc $AH$ (ngắn nhất trong các đoạn kẻ từ $A$ đến $d$) gọi là khoảng cách từ $A$ đến $d$."
          },
          {
            id: "d2q5", level: "vua", source: "mới",
            q: "Cho tam giác $ABC$ vuông tại $A$. Khoảng cách từ điểm $B$ đến đường thẳng $AC$ bằng",
            options: ["độ dài $BC$", "độ dài $AC$", "độ dài $BA$", "một nửa độ dài $BC$"],
            answer: 2,
            explain: "$BA \\perp AC$ nên $BA$ là đường vuông góc kẻ từ $B$ đến $AC$; khoảng cách cần tìm là $BA$. $BC$ chỉ là đường xiên."
          },
          {
            id: "d2q6", level: "vua", source: "mới",
            q: "Cho tam giác $ABC$ vuông tại $A$ có $AB = 6$ cm, $AC = 8$ cm, $BC = 10$ cm. Khoảng cách từ $C$ đến đường thẳng $AB$ bằng",
            options: ["$6$ cm", "$10$ cm", "$4$ cm", "$8$ cm"],
            answer: 3,
            explain: "$CA \\perp AB$ nên khoảng cách từ $C$ đến đường thẳng $AB$ là $CA = 8$ cm."
          },
          {
            id: "d2q7", level: "vua", source: "SBT Bài 32 – Ví dụ 1",
            q: "Cho tam giác $ABC$, $AH \\perp BC$ tại $H$ ($H$ nằm giữa $B$ và $C$). Khẳng định nào đúng?",
            options: ["$AH < AB$ và $AH < AC$", "$AH > AB$", "$AH = AC$", "$AB < AH < AC$"],
            answer: 0,
            explain: "$AH$ là đường vuông góc, $AB$ và $AC$ là các đường xiên kẻ từ $A$ đến đường thẳng $BC$, nên $AH < AB$ và $AH < AC$."
          },
          {
            id: "d2q8", level: "vua", source: "SBT Bài 32 – BT 9.5",
            q: "Hai đường thẳng $a$ và $b$ song song. Điểm $A$ thuộc $a$ có khoảng cách đến $b$ là $3$ cm. Một điểm $B$ khác thuộc $a$ có khoảng cách đến $b$",
            options: ["nhỏ hơn $3$ cm", "bằng $3$ cm", "lớn hơn $3$ cm", "không xác định được"],
            answer: 1,
            explain: "Khoảng cách từ mọi điểm thuộc $a$ đến $b$ đều bằng nhau (khoảng cách giữa hai đường thẳng song song), nên bằng $3$ cm."
          },
          {
            id: "d2q9", level: "kho", source: "SGK Bài 32 – BT 9.8a",
            q: "Cho hình vuông $ABCD$, $M$ là điểm di động trên cạnh $BC$. Độ dài $AM$ nhỏ nhất khi",
            options: ["$M$ trùng $C$", "$M$ là trung điểm của $BC$", "$M$ trùng $B$", "$AM$ không đổi khi $M$ di động"],
            answer: 2,
            explain: "$AB \\perp BC$ nên $AB$ là đường vuông góc kẻ từ $A$ đến $BC$; mọi $AM$ khác là đường xiên, dài hơn $AB$. Vậy $AM$ nhỏ nhất khi $M$ trùng $B$."
          },
          {
            id: "d2q10", level: "kho", source: "SGK Bài 32 – BT 9.8b",
            q: "Cho tam giác $ABC$ cân tại $A$, $M$ là điểm tùy ý nằm giữa $B$ và $C$. Khẳng định đúng là",
            options: ["$AM > AB$", "$AM = AB$", "Chưa so sánh được", "$AM < AB$"],
            answer: 3,
            explain: "Trong hai góc kề bù $\\widehat{AMB}$, $\\widehat{AMC}$ có một góc không nhọn (lớn hơn hoặc bằng $90^\\circ$). Nếu $\\widehat{AMB} \\ge 90^\\circ$ thì nó là góc lớn nhất của tam giác $AMB$, nên $AB > AM$; nếu $\\widehat{AMC} \\ge 90^\\circ$ thì tương tự $AC > AM$. Mà $AB = AC$, vậy $AM < AB$."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SGK Bài 32 – BT 9.8", maxPoints: 3,
            q: "Cho tam giác $ABC$ cân tại $A$, $H$ là trung điểm của $BC$. Lấy điểm $M$ tùy ý nằm giữa $B$ và $C$." + figCanM +
              "a) Chứng minh $AH \\perp BC$.<br>b) Khi $M$ thay đổi trên đoạn $BC$, xác định vị trí của $M$ để độ dài $AM$ nhỏ nhất.<br>c) Chứng minh rằng với mọi vị trí của $M$ thì $AM < AB$.",
            modelAnswer: "a) Xét $\\triangle ABH$ và $\\triangle ACH$ có: $AB = AC$ ($\\triangle ABC$ cân tại $A$); $HB = HC$ ($H$ là trung điểm $BC$); $AH$ là cạnh chung.<br>" +
              "Vậy $\\triangle ABH = \\triangle ACH$ (c.c.c), suy ra $\\widehat{AHB} = \\widehat{AHC}$. Mà $\\widehat{AHB} + \\widehat{AHC} = 180^\\circ$ (kề bù) nên $\\widehat{AHB} = 90^\\circ$, tức $AH \\perp BC$.<br>" +
              "b) $AH$ là đường vuông góc kẻ từ $A$ đến đường thẳng $BC$; với $M \\ne H$ thì $AM$ là đường xiên nên $AM > AH$. Vậy $AM$ nhỏ nhất khi $M$ trùng $H$ (trung điểm của $BC$).<br>" +
              "c) • Nếu $M$ trùng $H$: $AH$ là đường vuông góc, $AB$ là đường xiên nên $AM = AH < AB$.<br>" +
              "• Nếu $M$ nằm giữa $B$ và $H$: tam giác $AHM$ vuông tại $H$ nên $\\widehat{AMH}$ nhọn, suy ra góc kề bù $\\widehat{AMB}$ tù. Trong tam giác $AMB$, cạnh $AB$ đối diện góc tù nên $AM < AB$.<br>" +
              "• Nếu $M$ nằm giữa $H$ và $C$: tương tự $\\widehat{AMC}$ tù nên $AM < AC = AB$.<br>" +
              "Vậy với mọi vị trí của $M$ thì $AM < AB$.",
            rubric: [
              { pts: 1, text: "Câu a: chứng minh $\\triangle ABH = \\triangle ACH$ (c.c.c) và suy ra $AH \\perp BC$." },
              { pts: 0.75, text: "Câu b: lập luận $AM \\ge AH$ (đường vuông góc ngắn nhất) và kết luận $M$ trùng $H$." },
              { pts: 1.25, text: "Câu c: xét đủ các trường hợp ($M \\equiv H$; $M$ thuộc đoạn $BH$; $M$ thuộc đoạn $HC$), dùng góc tù để suy ra $AM < AB$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.63 – Hình 9.9",
            q: "Quan sát hình vẽ ($AH \\perp d$). Đường xiên kẻ từ $A$ đến $d$ là" + figAK,
            options: ["$AH$", "$HK$", "$AK$", "đường thẳng $d$"],
            answer: 2,
            explain: "$AH \\perp d$ nên $AH$ là đường vuông góc; $AK$ nối $A$ với điểm $K \\in d$, $K \\ne H$, nên $AK$ là đường xiên."
          },
          {
            id: "d3q2", level: "de", source: "SGK tr.64 – HĐ",
            q: "Tam giác $AHM$ vuông tại $H$. Cạnh lớn nhất của tam giác là",
            options: ["$AM$", "$AH$", "$HM$", "$AH$ hoặc $HM$"],
            answer: 0,
            explain: "Góc $H$ vuông là góc lớn nhất nên cạnh đối diện $AM$ (cạnh huyền) là cạnh lớn nhất. Đây chính là lí do đường vuông góc $AH$ ngắn hơn đường xiên $AM$."
          },
          {
            id: "d3q3", level: "de", source: "mới",
            q: "Từ điểm $A$ nằm ngoài đường thẳng $d$, kẻ đường vuông góc $AH$ và đường xiên $AM$ đến $d$. Biết $AM = 7$ cm. Độ dài $AH$ có thể bằng",
            options: ["$7$ cm", "$8$ cm", "$9$ cm", "$6$ cm"],
            answer: 3,
            explain: "Đường vuông góc ngắn hơn đường xiên nên $AH < AM = 7$ cm. Chỉ có $6$ cm thoả mãn."
          },
          {
            id: "d3q4", level: "vua", source: "SGK tr.63 – Tình huống mở đầu",
            q: "Bạn Nam ở điểm $O$ trong bể bơi, $OA$ vuông góc với bờ bể, $B$, $C$ là hai điểm khác trên bờ. Bơi cùng tốc độ, để sang bờ nhanh nhất Nam nên chọn đường bơi nào?" + figBeBoi,
            options: ["$OB$", "$OA$", "$OC$", "Ba đường bơi mất thời gian như nhau"],
            answer: 1,
            explain: "$OA$ là đường vuông góc, $OB$, $OC$ là các đường xiên kẻ từ $O$ đến bờ bể. Đường vuông góc ngắn nhất nên bơi theo $OA$ là nhanh nhất."
          },
          {
            id: "d3q5", level: "vua", source: "mới",
            q: "Hình chữ nhật $ABCD$ có $AB = 5$ cm, $BC = 3$ cm. Khoảng cách từ $A$ đến đường thẳng $BC$ bằng",
            options: ["$3$ cm", "$8$ cm", "$5$ cm", "$4$ cm"],
            answer: 2,
            explain: "$AB \\perp BC$ (góc $B$ của hình chữ nhật vuông) nên khoảng cách từ $A$ đến đường thẳng $BC$ là $AB = 5$ cm."
          },
          {
            id: "d3q6", level: "vua", source: "SBT Bài 32 – Kiến thức cần nhớ",
            q: "Khoảng cách từ điểm $A$ đến đường thẳng $d$ là $4$ cm. Với mọi điểm $M$ thuộc $d$ ta luôn có",
            options: ["$AM < 4$ cm", "$AM \\ge 4$ cm", "$AM = 4$ cm", "$AM \\le 4$ cm"],
            answer: 1,
            explain: "Đoạn vuông góc $AH = 4$ cm là đoạn ngắn nhất trong các đoạn kẻ từ $A$ đến $d$, nên $AM \\ge 4$ cm (bằng khi $M$ trùng $H$)."
          },
          {
            id: "d3q7", level: "vua", source: "SGK tr.64 – Thử thách nhỏ a",
            q: "Cho $AH \\perp d$ tại $H$; $M$, $N$ thuộc $d$, $M$ nằm giữa $H$ và $N$. Khẳng định đúng là",
            options: ["$AM > AN$", "$AM = AN$", "$AN < AH$", "$AM < AN$"],
            answer: 3,
            explain: "$\\widehat{AMH}$ nhọn (tam giác $AHM$ vuông tại $H$) nên $\\widehat{AMN}$ tù. Trong tam giác $AMN$, $AN$ đối diện góc tù nên $AN > AM$."
          },
          {
            id: "d3q8", level: "kho", source: "SBT Bài 32 – BT 9.8",
            q: "Cho tam giác $ABC$ cân tại $A$ có ba góc nhọn. Kẻ $BI \\perp AC$ ($I \\in AC$), biết $BI = 4$ cm. Khoảng cách từ $C$ đến đường thẳng $AB$ bằng",
            options: ["$4$ cm", "$2$ cm", "$8$ cm", "không xác định được"],
            answer: 0,
            explain: "Kẻ $CK \\perp AB$. Hai tam giác vuông $BCK$ và $CBI$ có cạnh huyền $BC$ chung, $\\widehat{B} = \\widehat{C}$ nên bằng nhau (cạnh huyền – góc nhọn). Suy ra $CK = BI = 4$ cm."
          },
          {
            id: "d3q9", level: "kho", source: "SGK Bài 32 – BT 9.9",
            q: "Cho tam giác $ABC$ vuông tại $A$, $M$ nằm trên cạnh $AB$, $N$ nằm trên cạnh $AC$ ($M$, $N$ không là đỉnh của tam giác). Khẳng định đúng là",
            options: ["$MN > BC$", "$MN = BC$", "$MN < BC$", "$MN > NB$"],
            answer: 2,
            explain: "Từ $N$ đến đường thẳng $AB$: $NA$ là đường vuông góc, $M$ nằm giữa $A$ và $B$ nên $NM < NB$. Từ $B$ đến đường thẳng $AC$: $N$ nằm giữa $A$ và $C$ nên $BN < BC$. Vậy $MN < NB < BC$."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK Bài 32 – BT 9.9", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ vuông tại $A$. Hai điểm $M$, $N$ theo thứ tự nằm trên các cạnh $AB$, $AC$ ($M$, $N$ không phải là đỉnh của tam giác). Chứng minh rằng $MN < BC$." + figVuongMN,
            modelAnswer: "• So sánh $MN$ và $NB$: tam giác $ANM$ vuông tại $A$ nên $\\widehat{AMN}$ nhọn, suy ra góc kề bù $\\widehat{NMB}$ tù. Trong tam giác $NMB$, cạnh $NB$ đối diện góc tù nên $NM < NB$. (1)<br>" +
              "• So sánh $NB$ và $BC$: tam giác $ABN$ vuông tại $A$ nên $\\widehat{ANB}$ nhọn, suy ra góc kề bù $\\widehat{BNC}$ tù. Trong tam giác $BNC$, cạnh $BC$ đối diện góc tù nên $NB < BC$. (2)<br>" +
              "Từ (1) và (2) suy ra $MN < BC$.",
            rubric: [
              { pts: 0.75, text: "Chứng minh được $MN < NB$ (qua góc tù $\\widehat{NMB}$ hoặc quan hệ hai đường xiên)." },
              { pts: 0.5, text: "Chứng minh được $NB < BC$." },
              { pts: 0.25, text: "Kết luận $MN < BC$." }
            ]
          },
          {
            id: "d3e2", level: "kho", source: "mới", maxPoints: 1.5,
            q: "Cho tam giác $ABC$, $M$ là trung điểm của $BC$, $H$ là chân đường vuông góc hạ từ $A$ xuống đường thẳng $BC$." + figTrungTuyen +
              "a) Chứng minh $AM \\ge AH$.<br>b) Chứng minh rằng nếu $AM = AH$ thì tam giác $ABC$ cân tại $A$.",
            modelAnswer: "a) Nếu $M$ trùng $H$ thì $AM = AH$. Nếu $M$ khác $H$ thì $AH$ là đường vuông góc, $AM$ là đường xiên kẻ từ $A$ đến đường thẳng $BC$ nên $AM > AH$. Vậy $AM \\ge AH$.<br>" +
              "b) Nếu $AM = AH$ thì $M$ trùng $H$ (vì $M \\ne H$ thì $AM > AH$). Khi đó $AM \\perp BC$ tại trung điểm $M$ của $BC$, nên $AM$ là đường trung trực của đoạn thẳng $BC$.<br>" +
              "$A$ nằm trên đường trung trực của $BC$ nên $AB = AC$. Vậy tam giác $ABC$ cân tại $A$.",
            rubric: [
              { pts: 0.75, text: "Câu a: xét hai trường hợp $M \\equiv H$ và $M \\ne H$, dùng đường vuông góc ngắn hơn đường xiên." },
              { pts: 0.75, text: "Câu b: suy ra $M \\equiv H$, $AM$ là trung trực của $BC$ (hoặc $\\triangle AMB = \\triangle AMC$), kết luận $AB = AC$." }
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
            q: "Khoảng cách từ điểm $A$ đến đường thẳng $d$ bằng $3$ cm. Có bao nhiêu điểm $M$ thuộc $d$ sao cho $AM < 3$ cm?",
            options: ["$1$", "$2$", "Vô số", "Không có điểm nào"],
            answer: 3,
            explain: "Mọi điểm $M \\in d$ đều có $AM \\ge 3$ cm (đường vuông góc là ngắn nhất), nên không có điểm nào thoả mãn."
          },
          {
            id: "d4q2", level: "vua", source: "mới",
            q: "Khoảng cách từ điểm $A$ đến đường thẳng $d$ bằng $3$ cm. Có bao nhiêu điểm $M$ thuộc $d$ sao cho $AM = 3$ cm?",
            options: ["$1$", "$2$", "Không có", "Vô số"],
            answer: 0,
            explain: "Gọi $H$ là chân đường vuông góc, $AH = 3$ cm. Với $M \\ne H$ thì $AM > AH = 3$ cm. Vậy chỉ có một điểm là $M \\equiv H$."
          },
          {
            id: "d4q3", level: "vua", source: "mới",
            q: "Khoảng cách từ điểm $A$ đến đường thẳng $d$ bằng $3$ cm. Có bao nhiêu điểm $M$ thuộc $d$ sao cho $AM = 5$ cm?",
            options: ["$1$", "Không có", "$2$", "Vô số"],
            answer: 2,
            explain: "Đường tròn tâm $A$ bán kính $5$ cm cắt $d$ tại hai điểm nằm ở hai phía của chân đường vuông góc $H$ (trên mỗi tia gốc $H$, điểm càng xa $H$ thì đường xiên càng dài nên mỗi tia chỉ có một điểm). Vậy có $2$ điểm."
          },
          {
            id: "d4q4", level: "vua", source: "SBT Bài 32 – BT 9.5",
            q: "Hai đường thẳng song song $a$ và $b$ cách nhau $4$ cm. Lấy $A \\in a$, $B \\in b$. Độ dài $AB$ <b>không thể</b> bằng",
            options: ["$4$ cm", "$3$ cm", "$5$ cm", "$6$ cm"],
            answer: 1,
            explain: "Khoảng cách từ $A$ đến $b$ là $4$ cm nên $AB \\ge 4$ cm (bằng $4$ cm khi $AB \\perp b$). Vậy $AB$ không thể bằng $3$ cm."
          },
          {
            id: "d4q5", level: "kho", source: "SGK tr.64 – Thử thách nhỏ b",
            q: "Cho hình vuông $ABCD$ và một điểm $M$ tùy ý nằm trên các cạnh của hình vuông. Độ dài $AM$ lớn nhất khi",
            options: ["$M$ trùng $B$", "$M$ là trung điểm của $BC$", "$M$ là trung điểm của $CD$", "$M$ trùng $C$"],
            answer: 3,
            explain: "Nếu $M$ thuộc cạnh $BC$: $B$ là chân đường vuông góc từ $A$, $M$ càng xa $B$ thì $AM$ càng dài nên $AM \\le AC$. Tương tự nếu $M$ thuộc cạnh $CD$ thì $AM \\le AC$. Nếu $M$ thuộc $AB$ hoặc $AD$ thì $AM \\le AB < AC$. Vậy $AM$ lớn nhất khi $M \\equiv C$."
          },
          {
            id: "d4q6", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có $AB < AC$, $AH \\perp BC$ tại $H$ ($H$ nằm giữa $B$ và $C$). Khẳng định đúng là",
            options: ["$HB > HC$", "$HB < HC$", "$HB = HC$", "Chưa đủ dữ kiện để so sánh"],
            answer: 1,
            explain: "Lấy $B'$ trên tia $HC$ với $HB' = HB$; $\\triangle AHB = \\triangle AHB'$ (c.g.c) nên $AB' = AB < AC$. Nếu $HC \\le HB'$ thì hoặc $C \\equiv B'$ ($AC = AB$), hoặc $C$ nằm giữa $H$ và $B'$ ($AC < AB' = AB$) — đều vô lí. Vậy $HB = HB' < HC$."
          },
          {
            id: "d4q7", level: "kho", source: "mới",
            q: "Tam giác $ABC$ cân tại $A$ có $AB = 5$ cm, $BC = 6$ cm. $M$ là điểm nằm giữa $B$ và $C$. Độ dài $AM$ có thể bằng giá trị nào sau đây?",
            options: ["$4{,}5$ cm", "$5$ cm", "$5{,}5$ cm", "$6$ cm"],
            answer: 0,
            explain: "Theo SGK BT 9.8, với mọi $M$ nằm giữa $B$ và $C$ thì $AM < AB = 5$ cm. Trong các giá trị đã cho chỉ $4{,}5$ cm nhỏ hơn $5$ cm."
          },
          {
            id: "d4q8", level: "kho", source: "SBT Bài 32 – BT 9.8 (đảo)",
            q: "Tam giác $ABC$ có $\\widehat{B}$, $\\widehat{C}$ nhọn, $BI \\perp AC$ ($I \\in AC$), $CK \\perp AB$ ($K \\in AB$) và $BI = CK$. Tam giác $ABC$ là",
            options: ["tam giác vuông tại $A$", "tam giác tù", "tam giác cân tại $A$", "tam giác cân tại $B$"],
            answer: 2,
            explain: "Hai tam giác vuông $CBI$ và $BCK$ có cạnh huyền $BC$ chung, $BI = CK$ nên bằng nhau (cạnh huyền – cạnh góc vuông). Suy ra $\\widehat{ICB} = \\widehat{KBC}$, tức $\\widehat{C} = \\widehat{B}$, nên tam giác $ABC$ cân tại $A$."
          },
          {
            id: "d4q9", level: "kho", source: "SBT Bài 32 – BT 9.9",
            q: "Tam giác $ABC$ cân tại $A$, khoảng cách từ $B$ đến đường thẳng $AC$ bằng $5$ cm. $M$ là điểm tùy ý thuộc đoạn $BC$. Tổng khoảng cách từ $M$ đến hai đường thẳng $AB$ và $AC$ bằng",
            options: ["$2{,}5$ cm", "$10$ cm", "phụ thuộc vị trí của $M$", "$5$ cm"],
            answer: 3,
            explain: "Theo SBT BT 9.9, tổng này không đổi. Khi $M \\equiv B$: khoảng cách từ $B$ đến $AB$ là $0$, đến $AC$ là $5$ cm, tổng bằng $5$ cm. Vậy với mọi $M$ tổng đều bằng $5$ cm."
          },
          {
            id: "d4q10", level: "kho", source: "SBT Bài 32 – BT 9.6",
            q: "Hai điểm phân biệt $M$, $M'$ cùng nằm về một phía của đường thẳng $d$ và có cùng khoảng cách đến $d$. Khi đó",
            options: ["$MM' \\parallel d$", "$MM' \\perp d$", "$MM'$ cắt $d$", "$MM'$ bằng khoảng cách từ $M$ đến $d$"],
            answer: 0,
            explain: "Kẻ $MH$, $M'H'$ vuông góc với $d$ thì $MH \\parallel M'H'$, $MH = M'H'$. $\\triangle MHH' = \\triangle H'M'M$ (c.g.c) nên $\\widehat{MH'H} = \\widehat{H'MM'}$, hai góc so le trong bằng nhau nên $MM' \\parallel d$."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 32 – BT 9.5", maxPoints: 1.5,
            q: "Cho hai đường thẳng song song $c$ và $d$. Lấy hai điểm phân biệt $M$, $M'$ thuộc $c$; kẻ $MH$, $M'H'$ vuông góc với $d$ ($H$, $H' \\in d$). Chứng minh rằng $MH = M'H'$, tức là mọi điểm thuộc $c$ cách $d$ cùng một khoảng." + figSongSong,
            modelAnswer: "Vì $MH \\perp d$, $M'H' \\perp d$ nên $MH \\parallel M'H'$.<br>" +
              "Xét $\\triangle MHH'$ và $\\triangle H'M'M$ có:<br>" +
              "• $\\widehat{MH'H} = \\widehat{H'MM'}$ (so le trong, vì $c \\parallel d$);<br>" +
              "• $MH'$ là cạnh chung;<br>" +
              "• $\\widehat{HMH'} = \\widehat{M'H'M}$ (so le trong, vì $MH \\parallel M'H'$).<br>" +
              "Vậy $\\triangle MHH' = \\triangle H'M'M$ (g.c.g), suy ra $MH = H'M'$ (hai cạnh tương ứng).<br>" +
              "$MH$, $M'H'$ lần lượt là khoảng cách từ $M$, $M'$ đến $d$, nên mọi điểm thuộc $c$ cách $d$ cùng một khoảng.",
            rubric: [
              { pts: 0.25, text: "Chỉ ra $MH \\parallel M'H'$ (cùng vuông góc với $d$)." },
              { pts: 0.75, text: "Nêu đủ hai cặp góc so le trong bằng nhau (có lí do) và cạnh chung $MH'$; kết luận hai tam giác bằng nhau (g.c.g)." },
              { pts: 0.5, text: "Suy ra $MH = M'H'$ và kết luận về khoảng cách." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "mới", maxPoints: 1.5,
            q: "Cho tam giác $ABC$ có $AB < AC$. Kẻ $AH \\perp BC$ tại $H$ ($H$ nằm giữa $B$ và $C$). Trên tia $HC$ lấy điểm $B'$ sao cho $HB' = HB$." + figAB +
              "a) Chứng minh $AB' = AB$.<br>b) Chứng minh $HB < HC$.",
            modelAnswer: "a) Xét $\\triangle AHB$ và $\\triangle AHB'$ có: $HB = HB'$ (giả thiết); $\\widehat{AHB} = \\widehat{AHB'} = 90^\\circ$; $AH$ là cạnh chung.<br>" +
              "Vậy $\\triangle AHB = \\triangle AHB'$ (c.g.c), suy ra $AB' = AB$.<br>" +
              "b) Giả sử $HC \\le HB'$. Khi đó:<br>" +
              "• Nếu $HC = HB'$ thì $C$ trùng $B'$ (cùng nằm trên tia $HC$), suy ra $AC = AB' = AB$, trái với giả thiết $AB < AC$.<br>" +
              "• Nếu $HC < HB'$ thì $C$ nằm giữa $H$ và $B'$. Tam giác $AHC$ vuông tại $H$ nên $\\widehat{ACH}$ nhọn, suy ra góc kề bù $\\widehat{ACB'}$ tù. Trong tam giác $ACB'$, cạnh $AB'$ đối diện góc tù nên $AC < AB' = AB$, trái với giả thiết.<br>" +
              "Vậy $HC > HB' = HB$, tức $HB < HC$.",
            rubric: [
              { pts: 0.5, text: "Câu a: chứng minh $\\triangle AHB = \\triangle AHB'$ (c.g.c) và suy ra $AB' = AB$." },
              { pts: 0.75, text: "Câu b: loại được hai trường hợp $C \\equiv B'$ và $C$ nằm giữa $H$, $B'$ (dùng góc tù để có $AC < AB'$)." },
              { pts: 0.25, text: "Kết luận $HB < HC$." }
            ]
          }
        ]
      }
    ]
  });
})();
