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
  function meet(A, B, C, D) {   // giao điểm của đường thẳng AB và đường thẳng CD
    var d = (B[0] - A[0]) * (D[1] - C[1]) - (B[1] - A[1]) * (D[0] - C[0]);
    var t = ((C[0] - A[0]) * (D[1] - C[1]) - (C[1] - A[1]) * (D[0] - C[0])) / d;
    return along(A, B, t);
  }

  // ----- các hình dùng trong bài -----
  var figTG = fig({
    pts: { A: [45, 150], B: [120, 40], C: [265, 150] },
    segs: [["A", "B"], ["B", "C"], ["C", "A"]], h: 180
  });
  // tam giác cạnh 2 – 3 – 4 (tỉ lệ 1 cm = 50 đơn vị): AB = 4, AC = 2, BC = 3
  var fig234 = fig({
    pts: { A: [50, 150], B: [250, 150], C: [118.75, 77.4] },
    segs: [["A", "B"], ["B", "C"], ["C", "A"]],
    texts: [["2 cm", 66, 104], ["3 cm", 208, 104], ["4 cm", 150, 166]], h: 180
  });
  var mA = [50, 165], mB = [262, 165], mC = [110, 25], mN = along([110, 25], [262, 165], 0.55), mM = along([50, 165], mN, 0.52);
  var figMN = fig({
    pts: { A: mA, B: mB, C: mC, N: mN, M: mM },
    segs: [["A", "B"], ["B", "C"], ["C", "A"], ["A", "N"], ["M", "B"]],
    off: { M: [-2, -13], N: [12, -6] }
  });
  var figAD = fig({
    pts: { A: [130, 25], B: [40, 165], C: [268, 165], D: [178, 165] },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "D"]], off: { D: [0, 15] }
  });
  var pA = [140, 22], pB = [40, 170], pC = [268, 170], pM = [158, 122], pE = meet(pB, pM, pA, pC);
  var figPE = fig({
    pts: { A: pA, B: pB, C: pC, P: pM, N: pE },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "N"], ["P", "C"]],
    off: { P: [-4, 13], N: [12, -6] }
  });
  var figMABC = fig({
    pts: { A: pA, B: pB, C: pC, M: pM, E: pE },
    segs: [["A", "B"], ["A", "C"], ["B", "C"], ["M", "A"], ["M", "C"], ["B", "E", "dash"]],
    off: { M: [-4, 13], E: [12, -6] }
  });

  registerLesson({
    id: "c9-b33",
    chapter: 9,
    kind: "lesson",
    title: "Bài 33. Quan hệ giữa ba cạnh của một tam giác",
    sgkPages: [66, 69],
    sbtPages: [51, 52],
    objectives: [
      "Nhận biết và phát biểu bất đẳng thức tam giác: mỗi cạnh nhỏ hơn tổng và lớn hơn hiệu hai cạnh còn lại",
      "Kiểm tra ba độ dài cho trước có là độ dài ba cạnh của một tam giác hay không",
      "Tìm độ dài (số nguyên) của cạnh thứ ba; tính chu vi tam giác cân khi biết hai cạnh",
      "Dùng bất đẳng thức tam giác để so sánh, chứng minh bất đẳng thức giữa các đoạn thẳng"
    ],

    theory: [
      {
        heading: "1. Bất đẳng thức tam giác",
        html: "<b>Định lí.</b> Trong một tam giác, độ dài của một cạnh bất kì luôn <b>nhỏ hơn tổng</b> độ dài hai cạnh còn lại." + figTG +
          "<table><tr><td>GT</td><td>$\\triangle ABC$</td></tr>" +
          "<tr><td>KL</td><td>$AB < AC + BC$, $AC < AB + BC$, $BC < AB + AC$</td></tr></table>" +
          "Ba hệ thức trên gọi là các <b>bất đẳng thức tam giác</b>. Nếu ba độ dài $a, b, c$ không thoả mãn một bất đẳng thức tam giác thì chúng không phải là độ dài ba cạnh của một tam giác."
      },
      {
        heading: "2. Cạnh lớn hơn hiệu hai cạnh còn lại",
        html: "<b>Tính chất.</b> Trong một tam giác, độ dài của một cạnh bất kì luôn <b>lớn hơn hiệu</b> độ dài hai cạnh còn lại." +
          "<br><b>Nhận xét.</b> Nếu $a, b, c$ là độ dài ba cạnh tuỳ ý của một tam giác (với $b \\ge c$) thì $$b - c < a < b + c.$$" +
          "Ví dụ: tam giác có hai cạnh $3$ cm và $7$ cm thì cạnh thứ ba lớn hơn $7 - 3 = 4$ cm và nhỏ hơn $7 + 3 = 10$ cm."
      },
      {
        heading: "3. Kiểm tra ba độ dài có là ba cạnh của một tam giác",
        html: "<b>Chú ý.</b> Để kiểm tra ba độ dài có là độ dài ba cạnh của một tam giác hay không, ta chỉ cần so sánh <b>độ dài lớn nhất</b> có nhỏ hơn <b>tổng hai độ dài còn lại</b> hay không (hoặc độ dài nhỏ nhất có lớn hơn hiệu hai độ dài còn lại hay không)." +
          "<ul><li>$2$ cm, $4$ cm, $7$ cm: $2 + 4 = 6 < 7$ nên <b>không</b> là ba cạnh của một tam giác.</li>" +
          "<li>$2$ cm, $3$ cm, $4$ cm: $4 < 2 + 3 = 5$ nên là ba cạnh của một tam giác; dùng thước và compa vẽ được tam giác đó:</li></ul>" + fig234 +
          "<b>Lưu ý:</b> chỉ thấy <i>một</i> bất đẳng thức đúng thì chưa đủ. Chẳng hạn $1$ cm, $2$ cm, $4$ cm có $2 < 4 + 1$ nhưng $4 > 1 + 2$, nên không ghép được thành tam giác. Phải kiểm tra với <b>độ dài lớn nhất</b>." +
          " Khi tổng hai độ dài <b>bằng</b> độ dài thứ ba (như $2$, $3$, $5$) thì cũng không có tam giác (ba điểm thẳng hàng)."
      },
      {
        heading: "4. Ứng dụng: đường đi ngắn nhất",
        html: "Với ba điểm $A$, $B$, $C$ bất kì: nếu $C$ nằm trên đoạn thẳng $AB$ thì $AC + CB = AB$; nếu $C$ không nằm trên đoạn thẳng $AB$ thì $AC + CB > AB$ (bất đẳng thức tam giác khi $C$ không thuộc đường thẳng $AB$)." +
          "<br>Vì vậy tổng $AC + CB$ <b>nhỏ nhất</b> khi $C$ nằm trên đoạn thẳng $AB$. Đó là lí do trong tình huống mở đầu, cột điện $C$ đặt trên đoạn thẳng $AB$ (giao của $AB$ với bờ sông) thì tổng độ dài dây dẫn ngắn nhất."
      }
    ],

    skills: [
      "<b>Kiểm tra bộ ba độ dài:</b> tìm độ dài lớn nhất, so với tổng hai độ dài còn lại. Lớn nhất $<$ tổng → là ba cạnh của một tam giác; lớn nhất $\\ge$ tổng → không phải.",
      "<b>Tìm cạnh thứ ba:</b> biết hai cạnh $b \\ge c$ thì cạnh thứ ba $a$ thoả mãn $b - c < a < b + c$. Nếu $a$ là số nguyên thì liệt kê các số nguyên nằm <b>giữa</b> (không lấy hai đầu mút).",
      "<b>Tam giác cân biết hai cạnh $m$ và $n$:</b> xét hai trường hợp ba cạnh là $m, m, n$ hoặc $m, n, n$; loại trường hợp không thoả mãn bất đẳng thức tam giác rồi mới tính chu vi.",
      "<b>Chứng minh bất đẳng thức giữa các đoạn thẳng:</b> chọn tam giác chứa các đoạn cần so sánh, viết bất đẳng thức tam giác, rồi <b>cộng</b> các bất đẳng thức cùng chiều; dùng điểm nằm giữa để gộp đoạn ($M$ nằm giữa $A$ và $N$ thì $AM + MN = AN$).",
      "<b>Kết hợp Bài 31:</b> sau khi tìm được độ dài các cạnh, góc đối diện với cạnh lớn hơn thì lớn hơn; hai cạnh bằng nhau thì tam giác cân, hai góc đối diện bằng nhau.",
      "<b>Lỗi hay gặp:</b> chỉ kiểm tra một bất đẳng thức bất kì (không phải với cạnh lớn nhất); lấy cả hai đầu mút khi tìm cạnh nguyên; quên loại trường hợp sai khi tính chu vi tam giác cân."
    ],

    examples: [
      {
        q: "Bộ ba độ dài nào sau đây không thể là độ dài ba cạnh của một tam giác? Vì sao?<br>a) $3$ cm, $5$ cm, $9$ cm.<br>b) $4$ cm, $5$ cm, $7$ cm.",
        solution: "a) Độ dài lớn nhất là $9$ cm, mà $3 + 5 = 8 < 9$ nên bộ ba $3$ cm, $5$ cm, $9$ cm không thoả mãn bất đẳng thức tam giác, <b>không</b> là độ dài ba cạnh của một tam giác.<br>" +
          "b) Độ dài lớn nhất là $7$ cm, mà $7 < 4 + 5 = 9$ nên bộ ba $4$ cm, $5$ cm, $7$ cm là độ dài ba cạnh của một tam giác (vẽ được bằng thước và compa: vẽ đoạn $BC = 7$ cm, vẽ cung tâm $B$ bán kính $5$ cm và cung tâm $C$ bán kính $4$ cm, chúng cắt nhau tại $A$)."
      },
      {
        q: "Tam giác $ABC$ có $AB = 2$ cm, $BC = 7$ cm. Tìm độ dài cạnh $CA$, biết đó là một số nguyên (cm).",
        solution: "Theo bất đẳng thức tam giác: $BC - AB < CA < BC + AB$, tức là $7 - 2 < CA < 7 + 2$, hay $5 < CA < 9$.<br>" +
          "Vì $CA$ là số nguyên nên $CA \\in \\{6; 7; 8\\}$ (cm)."
      },
      {
        q: "Một tam giác cân có độ dài hai cạnh là $3$ cm và $7$ cm. Tính chu vi của tam giác đó.",
        solution: "Vì tam giác cân nên độ dài ba cạnh là $3$ cm, $3$ cm, $7$ cm hoặc $3$ cm, $7$ cm, $7$ cm.<br>" +
          "Trường hợp $3$, $3$, $7$: $3 + 3 = 6 < 7$, không thoả mãn bất đẳng thức tam giác, loại.<br>" +
          "Trường hợp $3$, $7$, $7$: $7 < 3 + 7$, thoả mãn.<br>Vậy chu vi tam giác là $3 + 7 + 7 = 17$ (cm)."
      },
      {
        q: "Cho tam giác $ABC$, điểm $D$ nằm giữa $B$ và $C$. Chứng minh rằng $AD$ nhỏ hơn nửa chu vi tam giác $ABC$." + figAD,
        solution: "Trong tam giác $ABD$: $AD < AB + BD$ (bất đẳng thức tam giác).<br>" +
          "Trong tam giác $ACD$: $AD < AC + CD$ (bất đẳng thức tam giác).<br>" +
          "Cộng vế với vế: $2AD < AB + AC + BD + DC = AB + AC + BC$ (vì $D$ nằm giữa $B$ và $C$ nên $BD + DC = BC$).<br>" +
          "Vậy $AD < \\dfrac{AB + BC + CA}{2}$, tức $AD$ nhỏ hơn nửa chu vi tam giác $ABC$."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.66 – Định lí",
            q: "Cho tam giác $ABC$. Khẳng định nào sau đây đúng?",
            options: ["$AB > AC + BC$", "$AB < AC + BC$", "$AB = AC + BC$", "$AB + AC < BC$"],
            answer: 1,
            explain: "Theo bất đẳng thức tam giác, mỗi cạnh nhỏ hơn tổng hai cạnh còn lại: $AB < AC + BC$."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.68 – Luyện tập",
            q: "Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
            options: ["$2$ cm, $3$ cm, $6$ cm", "$3$ cm, $4$ cm, $8$ cm", "$4$ cm, $5$ cm, $7$ cm", "$1$ cm, $2$ cm, $3$ cm"],
            answer: 2,
            explain: "Với $4$, $5$, $7$: độ dài lớn nhất $7 < 4 + 5 = 9$, thoả mãn. Các bộ còn lại: $6 > 2 + 3$; $8 > 3 + 4$; $3 = 1 + 2$, đều không thoả mãn."
          },
          {
            id: "d1q3", level: "de", source: "SGK Bài 33 – BT 9.10",
            q: "Bộ ba độ dài nào sau đây <b>không</b> thể là độ dài ba cạnh của một tam giác?",
            options: ["$3$ cm, $4$ cm, $5$ cm", "$5$ cm, $6$ cm, $7$ cm", "$2$ cm, $2$ cm, $3$ cm", "$2$ cm, $3$ cm, $5$ cm"],
            answer: 3,
            explain: "Với $2$, $3$, $5$: $2 + 3 = 5$, độ dài lớn nhất không nhỏ hơn tổng hai độ dài còn lại, nên không có tam giác. Các bộ khác: $5 < 7$, $7 < 11$, $3 < 4$ đều thoả mãn."
          },
          {
            id: "d1q4", level: "de", source: "mới",
            q: "Tam giác $ABC$ có $AB = 3$ cm, $AC = 5$ cm. Độ dài cạnh $BC$ có thể là",
            options: ["$6$ cm", "$2$ cm", "$8$ cm", "$1$ cm"],
            answer: 0,
            explain: "$5 - 3 < BC < 5 + 3$, tức $2 < BC < 8$. Chỉ có $6$ cm thoả mãn ($2$ cm và $8$ cm là hai đầu mút, không được lấy)."
          },
          {
            id: "d1q5", level: "vua", source: "SGK tr.67 – Tranh luận",
            q: "Bạn An nói: \"Ba đoạn thẳng dài $2$ cm, $3$ cm, $6$ cm ghép được thành một tam giác vì $3 < 6 + 2$.\" Nhận xét nào sau đây đúng?",
            options: ["An nói đúng vì $3 < 6 + 2$", "An nói đúng vì $6 > 3 - 2$", "An nói sai vì $6 > 2 + 3$", "An nói sai vì $2 < 3 + 6$"],
            answer: 2,
            explain: "Phải kiểm tra với độ dài lớn nhất: $6 > 2 + 3 = 5$, không thoả mãn bất đẳng thức tam giác, nên không ghép được thành tam giác. An sai vì chỉ kiểm tra một bất đẳng thức không chứa cạnh lớn nhất ở vế trái."
          },
          {
            id: "d1q6", level: "vua", source: "SBT Bài 33 – BT 9.11",
            q: "Tam giác $ABC$ có $AB = 3$ cm, $BC = 8$ cm, độ dài $CA$ là một số nguyên (cm). Có bao nhiêu giá trị của $CA$?",
            options: ["$4$", "$5$", "$6$", "$7$"],
            answer: 1,
            explain: "$8 - 3 < CA < 8 + 3$, tức $5 < CA < 11$. $CA$ nguyên nên $CA \\in \\{6; 7; 8; 9; 10\\}$: có $5$ giá trị."
          },
          {
            id: "d1q7", level: "vua", source: "SBT Bài 33 – Ví dụ 2",
            q: "Một tam giác cân có độ dài hai cạnh là $3$ cm và $8$ cm. Chu vi của tam giác đó là",
            options: ["$14$ cm", "$11$ cm", "$14$ cm hoặc $19$ cm", "$19$ cm"],
            answer: 3,
            explain: "Ba cạnh là $3, 3, 8$ hoặc $3, 8, 8$. Trường hợp $3, 3, 8$ loại vì $3 + 3 = 6 < 8$. Vậy ba cạnh là $3$, $8$, $8$ và chu vi bằng $3 + 8 + 8 = 19$ (cm)."
          },
          {
            id: "d1q8", level: "kho", source: "SGK Bài 33 – BT 9.11",
            q: "Tam giác $ABC$ có $AB = 1$ cm, $BC = 5$ cm. Biết độ dài $CA$ là một số nguyên (cm). Độ dài $CA$ là",
            options: ["$5$ cm", "$4$ cm", "$6$ cm", "$4$ cm hoặc $6$ cm"],
            answer: 0,
            explain: "$5 - 1 < CA < 5 + 1$, tức $4 < CA < 6$. Số nguyên duy nhất nằm giữa $4$ và $6$ là $5$, nên $CA = 5$ cm (tam giác $ABC$ cân tại $C$)."
          },
          {
            id: "d1q9", level: "kho", source: "SBT Bài 33 – BT 9.10",
            q: "Một tam giác có cạnh lớn nhất dài $6$ cm, hai cạnh còn lại đều nhỏ hơn $6$ cm. Gọi $P$ là chu vi của tam giác. Khẳng định nào sau đây đúng?",
            options: ["$P < 12$", "$18 < P < 24$", "$12 < P < 18$", "$6 < P < 12$"],
            answer: 2,
            explain: "Gọi hai cạnh còn lại là $b$, $c$. Theo bất đẳng thức tam giác $b + c > 6$ nên $P = 6 + b + c > 12$. Mặt khác $b < 6$, $c < 6$ nên $P < 6 + 6 + 6 = 18$. Vậy $12 < P < 18$."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "de", source: "SGK Bài 33 – BT 9.10", maxPoints: 1.5,
            q: "Bộ ba độ dài nào sau đây không thể là độ dài ba cạnh của một tam giác? Vì sao?<br>a) $3$ cm, $5$ cm, $8$ cm;<br>b) $4$ cm, $5$ cm, $8$ cm;<br>c) $2$ cm, $6$ cm, $9$ cm.",
            modelAnswer: "a) Độ dài lớn nhất là $8$ cm, mà $3 + 5 = 8$, không thoả mãn bất đẳng thức tam giác ($8$ không nhỏ hơn $3 + 5$). Vậy bộ ba này <b>không</b> là độ dài ba cạnh của một tam giác.<br>" +
              "b) Độ dài lớn nhất là $8$ cm, mà $8 < 4 + 5 = 9$. Vậy bộ ba này là độ dài ba cạnh của một tam giác.<br>" +
              "c) Độ dài lớn nhất là $9$ cm, mà $2 + 6 = 8 < 9$. Vậy bộ ba này <b>không</b> là độ dài ba cạnh của một tam giác.<br>" +
              "Kết luận: bộ a) và bộ c) không thể là độ dài ba cạnh của một tam giác.",
            rubric: [
              { pts: 0.5, text: "Câu a: so sánh $8$ với $3 + 5$, kết luận không là ba cạnh của tam giác." },
              { pts: 0.5, text: "Câu b: so sánh $8 < 4 + 5$, kết luận là ba cạnh của một tam giác." },
              { pts: 0.5, text: "Câu c: so sánh $9 > 2 + 6$, kết luận không là ba cạnh của tam giác." }
            ]
          },
          {
            id: "d1e2", level: "vua", source: "SBT Bài 33 – Ví dụ 2", maxPoints: 1.5,
            q: "Một tam giác cân có độ dài hai cạnh là $4$ cm và $9$ cm. Tính chu vi của tam giác đó.",
            modelAnswer: "Vì tam giác cân nên độ dài ba cạnh là $4$ cm, $4$ cm, $9$ cm hoặc $4$ cm, $9$ cm, $9$ cm.<br>" +
              "• Trường hợp $4$, $4$, $9$: ta có $4 + 4 = 8 < 9$, không thoả mãn bất đẳng thức tam giác, nên loại.<br>" +
              "• Trường hợp $4$, $9$, $9$: độ dài lớn nhất $9 < 4 + 9 = 13$, thoả mãn.<br>" +
              "Vậy ba cạnh của tam giác là $4$ cm, $9$ cm, $9$ cm và chu vi là $4 + 9 + 9 = 22$ (cm).",
            rubric: [
              { pts: 0.5, text: "Nêu được hai trường hợp về độ dài ba cạnh." },
              { pts: 0.5, text: "Loại trường hợp $4, 4, 9$ bằng bất đẳng thức tam giác; chỉ ra $4, 9, 9$ thoả mãn." },
              { pts: 0.5, text: "Tính đúng chu vi $22$ cm." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK tr.67 – Tính chất",
            q: "Cho tam giác $ABC$. Khẳng định nào sau đây đúng?",
            options: ["$BC < AB - AC$", "$BC > AB + AC$", "$BC = AB + AC$", "$BC > AB - AC$"],
            answer: 3,
            explain: "Trong một tam giác, mỗi cạnh lớn hơn hiệu hai cạnh còn lại: $BC > AB - AC$ (và $BC < AB + AC$)."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.68 – Luyện tập",
            q: "Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
            options: ["$4$ cm, $6$ cm, $9$ cm", "$1$ cm, $2$ cm, $3$ cm", "$2$ cm, $4$ cm, $7$ cm", "$3$ cm, $3$ cm, $7$ cm"],
            answer: 0,
            explain: "Với $4$, $6$, $9$: $9 < 4 + 6 = 10$, thoả mãn. Các bộ còn lại: $3 = 1 + 2$; $7 > 2 + 4$; $7 > 3 + 3$, không thoả mãn."
          },
          {
            id: "d2q3", level: "de", source: "SGK tr.67 – Chú ý",
            q: "Để kiểm tra ba độ dài có là độ dài ba cạnh của một tam giác hay không, ta chỉ cần",
            options: ["so sánh độ dài nhỏ nhất với tổng hai độ dài còn lại", "so sánh độ dài lớn nhất với tổng hai độ dài còn lại", "so sánh độ dài lớn nhất với hiệu hai độ dài còn lại", "kiểm tra ba độ dài có khác nhau hay không"],
            answer: 1,
            explain: "Theo Chú ý (SGK tr.67): chỉ cần xét độ dài lớn nhất có nhỏ hơn tổng hai độ dài còn lại hay không (hoặc độ dài nhỏ nhất có lớn hơn hiệu hai độ dài còn lại hay không)."
          },
          {
            id: "d2q4", level: "de", source: "mới",
            q: "Tam giác $ABC$ có $AB = 4$ cm, $AC = 9$ cm. Độ dài cạnh $BC$ có thể là",
            options: ["$5$ cm", "$4$ cm", "$10$ cm", "$13$ cm"],
            answer: 2,
            explain: "$9 - 4 < BC < 9 + 4$, tức $5 < BC < 13$. Chỉ có $10$ cm thoả mãn."
          },
          {
            id: "d2q5", level: "vua", source: "SBT Bài 33 – BT 9.12",
            q: "Tam giác $ABC$ có $AB = 3$ cm, $BC = 7$ cm, $CA = b$ (cm). Khẳng định nào sau đây đúng?",
            options: ["$3 < b < 7$", "$5 < b < 10$", "$7 < b < 10$", "$4 < b < 10$"],
            answer: 3,
            explain: "Theo bất đẳng thức tam giác: $7 - 3 < b < 7 + 3$, tức $4 < b < 10$."
          },
          {
            id: "d2q6", level: "vua", source: "SBT Bài 33 – Ví dụ 2",
            q: "Một tam giác cân có độ dài hai cạnh là $4$ cm và $10$ cm. Chu vi của tam giác đó là",
            options: ["$18$ cm", "$24$ cm", "$14$ cm", "$18$ cm hoặc $24$ cm"],
            answer: 1,
            explain: "Ba cạnh là $4, 4, 10$ hoặc $4, 10, 10$. Loại $4, 4, 10$ vì $4 + 4 = 8 < 10$. Vậy ba cạnh là $4$, $10$, $10$, chu vi bằng $24$ cm."
          },
          {
            id: "d2q7", level: "vua", source: "SGK Bài 33 – BT 9.11",
            q: "Tam giác $ABC$ có $AB = 3$ cm, $BC = 7$ cm, $CA < BC$ và $CA$ là một số nguyên (cm). Độ dài $CA$ có thể là",
            options: ["$6$ cm", "$5$ cm, $6$ cm hoặc $7$ cm", "$5$ cm hoặc $6$ cm", "$4$ cm, $5$ cm hoặc $6$ cm"],
            answer: 2,
            explain: "$7 - 3 < CA < 7 + 3$, tức $4 < CA < 10$. Kết hợp $CA < 7$ được $4 < CA < 7$. $CA$ nguyên nên $CA = 5$ cm hoặc $CA = 6$ cm."
          },
          {
            id: "d2q8", level: "kho", source: "mới",
            q: "Một tam giác cân có chu vi $17$ cm và một cạnh dài $3$ cm. Độ dài mỗi cạnh bên là",
            options: ["$7$ cm", "$3$ cm", "$11$ cm", "$3$ cm hoặc $7$ cm"],
            answer: 0,
            explain: "Nếu cạnh bên là $3$ cm thì cạnh đáy $= 17 - 6 = 11$ cm, nhưng $3 + 3 = 6 < 11$, loại. Vậy cạnh đáy là $3$ cm, mỗi cạnh bên $= (17 - 3) : 2 = 7$ cm (kiểm tra: $7 < 3 + 7$, thoả mãn)."
          },
          {
            id: "d2q9", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có $AB = 2$ cm, $BC = 6$ cm và độ dài $AC$ là một số nguyên chẵn (cm). Khẳng định nào sau đây đúng?",
            options: ["$\\widehat{A} > \\widehat{B} > \\widehat{C}$", "$\\widehat{C} > \\widehat{A} = \\widehat{B}$", "$\\widehat{A} = \\widehat{B} > \\widehat{C}$", "$\\widehat{A} = \\widehat{C} > \\widehat{B}$"],
            answer: 2,
            explain: "$6 - 2 < AC < 6 + 2$, tức $4 < AC < 8$; $AC$ chẵn nên $AC = 6$ cm. Khi đó $BC = AC = 6$ cm nên $\\widehat{A} = \\widehat{B}$ (đối diện hai cạnh bằng nhau), và $AB = 2$ cm là cạnh nhỏ nhất nên góc đối diện $\\widehat{C}$ nhỏ nhất. Vậy $\\widehat{A} = \\widehat{B} > \\widehat{C}$."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SBT Bài 33 – BT 9.12", maxPoints: 3,
            q: "Tam giác $ABC$ có $AB = 3$ cm, $BC = 4$ cm. Đặt $CA = b$ (cm).<br>a) Chứng minh rằng $1 < b < 7$.<br>b) Biết $b$ là số nguyên và tam giác $ABC$ là tam giác cân. Tìm $b$.<br>c) Với $b = 6$, hãy sắp xếp ba góc $A$, $B$, $C$ của tam giác $ABC$ theo thứ tự từ bé đến lớn.",
            modelAnswer: "a) Theo bất đẳng thức tam giác trong tam giác $ABC$: $BC - AB < CA < BC + AB$, tức là $4 - 3 < b < 4 + 3$, hay $1 < b < 7$.<br>" +
              "b) Vì $AB = 3 \\ne 4 = BC$ nên tam giác $ABC$ cân khi $CA = AB$ hoặc $CA = BC$, tức $b = 3$ hoặc $b = 4$. Cả hai giá trị đều thoả mãn $1 < b < 7$. Vậy $b = 3$ hoặc $b = 4$.<br>" +
              "c) Với $b = 6$: $AB = 3$ cm $< BC = 4$ cm $< CA = 6$ cm.<br>" +
              "Góc đối diện với cạnh $AB$ là $\\widehat{C}$, đối diện với $BC$ là $\\widehat{A}$, đối diện với $CA$ là $\\widehat{B}$. Trong một tam giác, góc đối diện với cạnh lớn hơn thì lớn hơn, nên $\\widehat{C} < \\widehat{A} < \\widehat{B}$.",
            rubric: [
              { pts: 1, text: "Câu a: viết đúng bất đẳng thức tam giác và suy ra $1 < b < 7$." },
              { pts: 1, text: "Câu b: lập luận hai trường hợp cân, đối chiếu điều kiện, kết luận $b = 3$ hoặc $b = 4$." },
              { pts: 1, text: "Câu c: so sánh ba cạnh, xác định đúng góc đối diện và kết luận $\\widehat{C} < \\widehat{A} < \\widehat{B}$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.67 – Chú ý",
            q: "Cho ba độ dài $a$, $b$, $c$, trong đó $a$ là độ dài lớn nhất. Ba độ dài này là độ dài ba cạnh của một tam giác khi",
            options: ["$a < b + c$", "$a > b + c$", "$a = b + c$", "$a > b - c$"],
            answer: 0,
            explain: "Chỉ cần độ dài lớn nhất nhỏ hơn tổng hai độ dài còn lại: $a < b + c$. Điều kiện $a > b - c$ luôn đúng khi $a$ lớn nhất nên chưa đủ."
          },
          {
            id: "d3q2", level: "de", source: "SGK Bài 33 – BT 9.10",
            q: "Bộ ba độ dài nào sau đây <b>không</b> thể là độ dài ba cạnh của một tam giác?",
            options: ["$6$ cm, $8$ cm, $10$ cm", "$5$ cm, $5$ cm, $9$ cm", "$3$ cm, $4$ cm, $6$ cm", "$2$ cm, $5$ cm, $8$ cm"],
            answer: 3,
            explain: "Với $2$, $5$, $8$: $2 + 5 = 7 < 8$, không thoả mãn. Các bộ còn lại: $10 < 14$; $9 < 10$; $6 < 7$ đều thoả mãn."
          },
          {
            id: "d3q3", level: "de", source: "mới",
            q: "Tam giác $ABC$ có $AB = 5$ cm, $BC = 8$ cm. Độ dài cạnh $AC$ <b>không</b> thể bằng",
            options: ["$4$ cm", "$10$ cm", "$13$ cm", "$12$ cm"],
            answer: 2,
            explain: "$8 - 5 < AC < 8 + 5$, tức $3 < AC < 13$. Vậy $AC$ không thể bằng $13$ cm; các giá trị $4$, $10$, $12$ đều được."
          },
          {
            id: "d3q4", level: "vua", source: "SGK tr.68 – Vận dụng",
            q: "Cho hai điểm $A$, $B$ cố định. Với điểm $C$ thay đổi, tổng $AC + CB$ nhỏ nhất khi $C$",
            options: ["nằm trên đường trung trực của $AB$", "nằm trên đoạn thẳng $AB$", "nằm ngoài đường thẳng $AB$", "nằm trên đường thẳng $AB$ nhưng ngoài đoạn $AB$"],
            answer: 1,
            explain: "Nếu $C$ nằm trên đoạn $AB$ thì $AC + CB = AB$. Nếu $C$ không nằm trên đoạn $AB$ thì $AC + CB > AB$ (bất đẳng thức tam giác, hoặc $C$ nằm ngoài đoạn trên đường thẳng $AB$). Vậy tổng nhỏ nhất khi $C$ nằm trên đoạn $AB$."
          },
          {
            id: "d3q5", level: "vua", source: "SBT Bài 33 – BT 9.11",
            q: "Tam giác $ABC$ có $AB = BC = 4$ cm, độ dài $CA$ là một số nguyên (cm). Có bao nhiêu giá trị của $CA$?",
            options: ["$8$", "$6$", "$9$", "$7$"],
            answer: 3,
            explain: "$4 - 4 < CA < 4 + 4$, tức $0 < CA < 8$. $CA$ nguyên nên $CA \\in \\{1; 2; 3; 4; 5; 6; 7\\}$: có $7$ giá trị."
          },
          {
            id: "d3q6", level: "vua", source: "SBT Bài 33 – Ví dụ 2",
            q: "Một tam giác cân có độ dài hai cạnh là $5$ cm và $11$ cm. Chu vi của tam giác đó là",
            options: ["$27$ cm", "$21$ cm", "$16$ cm", "$21$ cm hoặc $27$ cm"],
            answer: 0,
            explain: "Loại trường hợp $5, 5, 11$ vì $5 + 5 = 10 < 11$. Ba cạnh là $5$, $11$, $11$ ($11 < 16$, thoả mãn), chu vi $= 27$ cm."
          },
          {
            id: "d3q7", level: "vua", source: "mới",
            q: "Một tam giác cân có độ dài hai cạnh là $6$ cm và $8$ cm. Chu vi của tam giác đó là",
            options: ["$20$ cm", "$22$ cm", "$20$ cm hoặc $22$ cm", "$14$ cm"],
            answer: 2,
            explain: "Trường hợp $6, 6, 8$: $8 < 12$, thoả mãn, chu vi $20$ cm. Trường hợp $6, 8, 8$: $8 < 14$, thoả mãn, chu vi $22$ cm. Cả hai trường hợp đều xảy ra nên chu vi là $20$ cm hoặc $22$ cm."
          },
          {
            id: "d3q8", level: "kho", source: "SGK Bài 33 – BT 9.11",
            q: "Một tam giác có hai cạnh dài $1$ cm và $6$ cm, độ dài cạnh thứ ba là một số nguyên (cm). Tam giác đó là",
            options: ["tam giác đều", "tam giác cân", "tam giác vuông", "tam giác có ba cạnh khác nhau"],
            answer: 1,
            explain: "Cạnh thứ ba $x$ thoả mãn $6 - 1 < x < 6 + 1$, tức $5 < x < 7$, nên $x = 6$ cm. Tam giác có hai cạnh bằng $6$ cm nên là tam giác cân (không đều vì cạnh còn lại $1$ cm)."
          },
          {
            id: "d3q9", level: "kho", source: "SGK Bài 33 – BT 9.12",
            q: "Cho điểm $M$ nằm bên trong tam giác $ABC$. Khẳng định nào sau đây đúng?",
            options: ["$MB + MC = AB + AC$", "$MB + MC < AB + AC$", "$MB + MC > AB + AC$", "$MB + MC > AB + BC + CA$"],
            answer: 1,
            explain: "Gọi $N$ là giao điểm của tia $BM$ với cạnh $AC$. Ta có $MB + MC < MB + MN + NC = BN + NC < AB + AN + NC = AB + AC$. Vậy $MB + MC < AB + AC$."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "kho", source: "SGK Bài 33 – BT 9.12", maxPoints: 3,
            q: "Cho điểm $M$ nằm bên trong tam giác $ABC$. Gọi $N$ là giao điểm của đường thẳng $AM$ và cạnh $BC$." + figMN +
              "a) So sánh $MB$ với $MN + NB$, từ đó suy ra $MA + MB < NA + NB$.<br>b) So sánh $NA$ với $CA + CN$, từ đó suy ra $NA + NB < CA + CB$.<br>c) Chứng minh $MA + MB < CA + CB$.",
            modelAnswer: "a) Trong tam giác $MNB$: $MB < MN + NB$ (bất đẳng thức tam giác).<br>" +
              "Cộng $MA$ vào hai vế: $MA + MB < MA + MN + NB$. Vì $M$ nằm giữa $A$ và $N$ nên $MA + MN = NA$. Do đó $MA + MB < NA + NB$.<br>" +
              "b) Trong tam giác $ACN$: $NA < CA + CN$ (bất đẳng thức tam giác).<br>" +
              "Cộng $NB$ vào hai vế: $NA + NB < CA + CN + NB$. Vì $N$ nằm giữa $C$ và $B$ nên $CN + NB = CB$. Do đó $NA + NB < CA + CB$.<br>" +
              "c) Từ câu a và câu b: $MA + MB < NA + NB < CA + CB$. Vậy $MA + MB < CA + CB$.",
            rubric: [
              { pts: 1, text: "Câu a: viết $MB < MN + NB$ (có lí do), cộng $MA$ và dùng $MA + MN = NA$ để suy ra $MA + MB < NA + NB$." },
              { pts: 1, text: "Câu b: viết $NA < CA + CN$ (có lí do), cộng $NB$ và dùng $CN + NB = CB$ để suy ra $NA + NB < CA + CB$." },
              { pts: 1, text: "Câu c: kết hợp hai bất đẳng thức, kết luận $MA + MB < CA + CB$." }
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
            q: "Số nguyên dương $x$ nhỏ nhất để ba độ dài $x$ cm, $(x + 1)$ cm, $(x + 2)$ cm là độ dài ba cạnh của một tam giác là",
            options: ["$1$", "$2$", "$3$", "$4$"],
            answer: 1,
            explain: "Độ dài lớn nhất là $x + 2$, cần $x + 2 < x + (x + 1) = 2x + 1$, tức $x > 1$. Vậy $x$ nhỏ nhất là $2$ (bộ $2$, $3$, $4$). Với $x = 1$: $1 + 2 = 3$, không thoả mãn."
          },
          {
            id: "d4q2", level: "vua", source: "SBT Bài 33 – Ví dụ 2",
            q: "Một tam giác cân có độ dài hai cạnh là $3{,}9$ cm và $7{,}9$ cm. Chu vi của tam giác đó là",
            options: ["$15{,}7$ cm", "$11{,}8$ cm", "$15{,}7$ cm hoặc $19{,}7$ cm", "$19{,}7$ cm"],
            answer: 3,
            explain: "Trường hợp $3{,}9$; $3{,}9$; $7{,}9$: $3{,}9 + 3{,}9 = 7{,}8 < 7{,}9$, loại. Trường hợp $3{,}9$; $7{,}9$; $7{,}9$: thoả mãn. Chu vi $= 3{,}9 + 7{,}9 + 7{,}9 = 19{,}7$ (cm)."
          },
          {
            id: "d4q3", level: "vua", source: "mới",
            q: "Có bao nhiêu tam giác (khác nhau về bộ độ dài ba cạnh) có độ dài ba cạnh là các số nguyên (cm) và chu vi bằng $12$ cm?",
            options: ["$3$", "$2$", "$4$", "$5$"],
            answer: 0,
            explain: "Gọi ba cạnh là $a \\le b \\le c$, $a + b + c = 12$. Cần $c < a + b = 12 - c$ nên $c < 6$; lại có $3c \\ge 12$ nên $c \\ge 4$.<br>$c = 4$: $(4; 4; 4)$. $c = 5$: $a + b = 7$, $b \\le 5$: $(2; 5; 5)$, $(3; 4; 5)$. Vậy có $3$ tam giác."
          },
          {
            id: "d4q4", level: "kho", source: "mới",
            q: "Có bao nhiêu tam giác (khác nhau về bộ độ dài ba cạnh) có cạnh lớn nhất dài $5$ cm và hai cạnh còn lại có độ dài là số nguyên (cm)?",
            options: ["$5$", "$8$", "$9$", "$15$"],
            answer: 2,
            explain: "Gọi hai cạnh còn lại là $a \\le b \\le 5$ với $a + b > 5$.<br>$b = 5$: $a = 1, 2, 3, 4, 5$ ($5$ tam giác). $b = 4$: $a > 1$, $a \\le 4$: $a = 2, 3, 4$ ($3$ tam giác). $b = 3$: $a > 2$, $a \\le 3$: $a = 3$ ($1$ tam giác). $b \\le 2$: không có.<br>Tổng cộng $9$ tam giác."
          },
          {
            id: "d4q5", level: "kho", source: "SGK Bài 33 – BT 9.13",
            q: "Cho tam giác $ABC$ có chu vi $p$, điểm $D$ nằm giữa $B$ và $C$. Khẳng định nào sau đây đúng?",
            options: ["$AD > p$", "$AD = \\dfrac{p}{2}$", "$AD < \\dfrac{p}{2}$", "$AD > \\dfrac{p}{2}$"],
            answer: 2,
            explain: "$AD < AB + BD$ và $AD < AC + CD$ (bất đẳng thức tam giác trong $\\triangle ABD$, $\\triangle ACD$). Cộng lại: $2AD < AB + AC + BC = p$, nên $AD < \\dfrac{p}{2}$."
          },
          {
            id: "d4q6", level: "kho", source: "SBT Bài 33 – BT 9.13",
            q: "Cho điểm $M$ nằm bên trong tam giác $ABC$ có chu vi $p$. Khẳng định nào sau đây đúng?",
            options: ["$\\dfrac{p}{2} < MA + MB + MC < p$", "$MA + MB + MC < \\dfrac{p}{2}$", "$MA + MB + MC > p$", "$MA + MB + MC = p$"],
            answer: 0,
            explain: "Cộng ba bất đẳng thức $MA + MB > AB$, $MB + MC > BC$, $MC + MA > CA$ được $2(MA + MB + MC) > p$. Mặt khác $MB + MC < AB + AC$, $MA + MC < BA + BC$, $MA + MB < CA + CB$; cộng lại được $2(MA + MB + MC) < 2p$. Vậy $\\dfrac{p}{2} < MA + MB + MC < p$."
          },
          {
            id: "d4q7", level: "kho", source: "mới",
            q: "Tam giác $ABC$ có $AB = 5$ cm, $AC = 9$ cm, $M$ là trung điểm của $BC$. Độ dài $AM$ có thể là",
            options: ["$7$ cm", "$1$ cm", "$2$ cm", "$5$ cm"],
            answer: 3,
            explain: "Trên tia đối của tia $MA$ lấy $D$ sao cho $MD = MA$. Ta có $\\triangle MAC = \\triangle MDB$ (c.g.c) nên $BD = AC = 9$ cm. Trong tam giác $ABD$: $9 - 5 < AD < 9 + 5$, tức $4 < 2AM < 14$, hay $2 < AM < 7$. Trong các phương án chỉ có $5$ cm thoả mãn."
          },
          {
            id: "d4q8", level: "kho", source: "mới",
            q: "Một tam giác có hai cạnh dài $2$ cm và $9$ cm, cạnh thứ ba có độ dài là số nguyên (cm) và chu vi là một số chẵn (cm). Độ dài cạnh thứ ba là",
            options: ["$8$ cm", "$9$ cm", "$10$ cm", "$8$ cm hoặc $10$ cm"],
            answer: 1,
            explain: "Cạnh thứ ba $x$: $9 - 2 < x < 9 + 2$, tức $7 < x < 11$, nên $x \\in \\{8; 9; 10\\}$. Chu vi $11 + x$ chẵn nên $x$ lẻ, do đó $x = 9$ cm."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "vua", source: "SGK Bài 33 – BT 9.13", maxPoints: 1.5,
            q: "Cho tam giác $ABC$, điểm $D$ nằm giữa $B$ và $C$. Chứng minh rằng $AD$ nhỏ hơn nửa chu vi tam giác $ABC$." + figAD,
            modelAnswer: "Trong tam giác $ABD$: $AD < AB + BD$ (bất đẳng thức tam giác). (1)<br>" +
              "Trong tam giác $ACD$: $AD < AC + CD$ (bất đẳng thức tam giác). (2)<br>" +
              "Cộng (1) và (2) vế với vế: $2AD < AB + AC + BD + CD$.<br>" +
              "Vì $D$ nằm giữa $B$ và $C$ nên $BD + CD = BC$. Do đó $2AD < AB + BC + CA$, hay $AD < \\dfrac{AB + BC + CA}{2}$.<br>" +
              "Vậy $AD$ nhỏ hơn nửa chu vi tam giác $ABC$.",
            rubric: [
              { pts: 0.5, text: "Viết đúng hai bất đẳng thức tam giác trong $\\triangle ABD$ và $\\triangle ACD$." },
              { pts: 0.5, text: "Cộng vế với vế và dùng $BD + CD = BC$." },
              { pts: 0.5, text: "Kết luận $AD < \\dfrac{AB + BC + CA}{2}$." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 33 – BT 9.13", maxPoints: 1.5,
            q: "Cho $M$ là một điểm bên trong tam giác $ABC$. Chứng minh rằng $$\\frac{1}{2}(AB + BC + CA) < MA + MB + MC < AB + BC + CA.$$" + figMABC,
            modelAnswer: "<b>Vế trái.</b> Theo bất đẳng thức tam giác trong các tam giác $MAB$, $MBC$, $MCA$: $MA + MB > AB$, $MB + MC > BC$, $MC + MA > CA$. Cộng vế với vế: $2(MA + MB + MC) > AB + BC + CA$, suy ra $MA + MB + MC > \\frac{1}{2}(AB + BC + CA)$.<br>" +
              "<b>Vế phải.</b> Tia $BM$ cắt cạnh $AC$ tại $E$ ($M$ nằm giữa $B$ và $E$, $E$ nằm giữa $A$ và $C$).<br>" +
              "Trong tam giác $ABE$: $BE < AB + AE$, tức $MB + ME < AB + AE$. (1)<br>" +
              "Trong tam giác $MEC$: $MC < ME + EC$. (2)<br>" +
              "Cộng (1) và (2): $MB + ME + MC < AB + AE + ME + EC$, suy ra $MB + MC < AB + AE + EC = AB + AC$.<br>" +
              "Tương tự: $MA + MC < BA + BC$ và $MA + MB < CA + CB$.<br>" +
              "Cộng ba bất đẳng thức: $2(MA + MB + MC) < 2(AB + BC + CA)$, tức $MA + MB + MC < AB + BC + CA$.",
            rubric: [
              { pts: 0.5, text: "Chứng minh vế trái: cộng ba bất đẳng thức tam giác $MA + MB > AB$, …" },
              { pts: 0.5, text: "Chứng minh được $MB + MC < AB + AC$ (lấy giao điểm $E$, dùng hai bất đẳng thức tam giác)." },
              { pts: 0.5, text: "Viết hai bất đẳng thức tương tự, cộng lại và kết luận vế phải." }
            ]
          }
        ]
      }
    ]
  });
})();
