(function () {
  // Bảng giá trị 2 dòng: tbl("x", [..], "y", [..]) — các ô là chuỗi KaTeX hoặc văn bản.
  function tbl(h1, r1, h2, r2) {
    var td = function (c) { return '<td>' + c + '</td>'; };
    return '<table><tr><th>' + h1 + '</th>' + r1.map(td).join('') + '</tr><tr><th>' + h2 + '</th>' + r2.map(td).join('') + '</tr></table>';
  }

  registerLesson({
    id: "c6-b23",
    chapter: 6,
    kind: "lesson",
    title: "Bài 23. Đại lượng tỉ lệ nghịch",
    sgkPages: [15, 18],
    sbtPages: [12, 15],
    objectives: [
      "Nhận biết hai đại lượng tỉ lệ nghịch, tìm hệ số tỉ lệ",
      "Viết công thức liên hệ, tính giá trị của đại lượng này khi biết giá trị của đại lượng kia",
      "Vận dụng tính chất tỉ lệ nghịch để giải bài toán thực tế (số người – thời gian, vận tốc – thời gian, giá – số lượng…)",
      "Chia một số thành các phần tỉ lệ nghịch với các số cho trước; phân biệt tỉ lệ nghịch với tỉ lệ thuận"
    ],

    theory: [
      {
        heading: "1. Định nghĩa",
        html: "Nếu đại lượng $y$ liên hệ với đại lượng $x$ theo công thức $y = \\frac{a}{x}$ (hay $xy = a$), với $a$ là một hằng số <b>khác 0</b>, thì ta nói $y$ <b>tỉ lệ nghịch</b> với $x$ theo <b>hệ số tỉ lệ</b> $a$." +
          "<ul><li>Hệ số tỉ lệ tìm bằng cách nhân hai giá trị tương ứng: $a = xy$. Ví dụ khi $x = 2$ thì $y = -4$ thì $a = 2 \\cdot (-4) = -8$, công thức là $y = \\frac{-8}{x}$.</li>" +
          "<li><b>Chú ý:</b> nếu $y$ tỉ lệ nghịch với $x$ theo hệ số $a$ thì $x$ cũng tỉ lệ nghịch với $y$ theo <b>cùng</b> hệ số $a$ (vì $x = \\frac{a}{y}$). Ta nói $x$ và $y$ tỉ lệ nghịch với nhau.</li>" +
          "<li>So với tỉ lệ thuận: nếu $y = kx$ thì $x$ tỉ lệ thuận với $y$ theo hệ số $\\frac{1}{k}$ (nghịch đảo), còn với tỉ lệ nghịch hệ số giữ nguyên.</li>" +
          "<li>Ví dụ thực tế: trên cùng một quãng đường $s$, vận tốc $v$ và thời gian $t$ tỉ lệ nghịch ($vt = s$); các hình chữ nhật cùng diện tích $S$ thì chiều dài và chiều rộng tỉ lệ nghịch.</li></ul>"
      },
      {
        heading: "2. Tính chất",
        html: "Nếu $x$ và $y$ tỉ lệ nghịch với nhau (hệ số $a$) thì:" +
          "<ul><li><b>Tích</b> hai giá trị tương ứng luôn không đổi và bằng hệ số tỉ lệ: $x_1y_1 = x_2y_2 = x_3y_3 = \\dots = a$.</li>" +
          "<li>Tỉ số hai giá trị bất kì của đại lượng này bằng <b>nghịch đảo</b> tỉ số hai giá trị tương ứng của đại lượng kia: $\\frac{y_1}{y_2} = \\frac{x_2}{x_1}$; $\\ \\frac{y_1}{y_3} = \\frac{x_3}{x_1}$; …</li>" +
          "<li>Hệ quả: một đại lượng gấp lên $n$ lần thì đại lượng kia giảm đi $n$ lần (bị chia cho $n$).</li></ul>" +
          "Ví dụ: $y = \\frac{12}{x}$ có bảng giá trị" +
          tbl("$x$", ["$2$", "$3$", "$4$", "$6$"], "$y$", ["$6$", "$4$", "$3$", "$2$"]) +
          "Mọi tích $xy$ đều bằng $12$. Để kiểm tra một bảng có phải tỉ lệ nghịch không, ta tính <b>tất cả</b> các tích $xy$: chỉ cần một tích khác là kết luận <b>không</b> tỉ lệ nghịch."
      },
      {
        heading: "3. Giải toán về đại lượng tỉ lệ nghịch",
        html: "<ul><li><b>Bước 1:</b> nhận biết hai đại lượng tỉ lệ nghịch trong bài (dấu hiệu: tích của chúng không đổi, ví dụ cùng khối lượng công việc, cùng quãng đường, cùng số tiền).</li>" +
          "<li><b>Bước 2:</b> lập tích bằng nhau hoặc tỉ số bằng nhau. Ví dụ 4 thợ xây xong tường trong 9 ngày, 6 thợ cần $x$ ngày: $\\frac{x}{9} = \\frac{4}{6}$, suy ra $x = 6$.</li>" +
          "<li><b>Chia phần tỉ lệ nghịch:</b> $x, y, z$ tỉ lệ nghịch với $a, b, c$ nghĩa là $ax = by = cz$, tương đương $\\frac{x}{\\frac{1}{a}} = \\frac{y}{\\frac{1}{b}} = \\frac{z}{\\frac{1}{c}}$ ($x, y, z$ tỉ lệ <b>thuận</b> với $\\frac{1}{a}, \\frac{1}{b}, \\frac{1}{c}$). Sau đó dùng tính chất dãy tỉ số bằng nhau.</li>" +
          "<li>Mẹo: từ $4x = 3y = 2z$, chia cả ba cho $\\mathrm{BCNN}(4, 3, 2) = 12$ được $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{6}$ (toàn số nguyên, dễ tính hơn).</li></ul>"
      },
      {
        heading: "4. Phân biệt tỉ lệ thuận và tỉ lệ nghịch",
        html: "<table><tr><th></th><th>Tỉ lệ thuận</th><th>Tỉ lệ nghịch</th></tr>" +
          "<tr><td>Công thức</td><td>$y = kx$</td><td>$y = \\frac{a}{x}$</td></tr>" +
          "<tr><td>Đại lượng không đổi</td><td>thương $\\frac{y}{x} = k$</td><td>tích $xy = a$</td></tr>" +
          "<tr><td>Tỉ số</td><td>$\\frac{y_1}{y_2} = \\frac{x_1}{x_2}$</td><td>$\\frac{y_1}{y_2} = \\frac{x_2}{x_1}$</td></tr>" +
          "<tr><td>$x$ gấp $n$ lần</td><td>$y$ gấp $n$ lần</td><td>$y$ giảm $n$ lần</td></tr></table>" +
          "Lưu ý: \"$x$ tăng thì $y$ giảm\" <b>chưa đủ</b> để kết luận tỉ lệ nghịch (ví dụ $y = 10 - x$); phải kiểm tra tích $xy$ không đổi."
      }
    ],

    skills: [
      "<b>Tìm hệ số tỉ lệ:</b> nhân một cặp giá trị tương ứng, $a = xy$. Sau đó $y = \\frac{a}{x}$ và $x = \\frac{a}{y}$.",
      "<b>Điền bảng giá trị:</b> tìm $a$ từ cột đã biết đủ hai số, rồi chia $a$ cho giá trị đã biết ở mỗi cột còn lại.",
      "<b>Bài toán số người – thời gian (năng suất như nhau):</b> số người $\\times$ thời gian = không đổi. Nếu có thêm số giờ làm mỗi ngày thì dùng \"số người $\\times$ số giờ mỗi ngày $\\times$ số ngày\" không đổi.",
      "<b>Bài toán giá – số lượng (cùng số tiền):</b> giá giảm còn $80\\%$ thì số lượng mua được bằng $\\frac{1}{0{,}8} = 1{,}25$ lần, tức <b>tăng $25\\%$</b> chứ không phải tăng $20\\%$.",
      "<b>Bánh răng ăn khớp:</b> số răng $\\times$ số vòng quay = không đổi, nên số răng và số vòng quay tỉ lệ nghịch.",
      "<b>Chia phần tỉ lệ nghịch với $a, b, c$:</b> viết $ax = by = cz$, chia cho BCNN của $a, b, c$ để được dãy tỉ số có mẫu nguyên, rồi áp dụng tính chất dãy tỉ số bằng nhau.",
      "<b>Lỗi hay gặp:</b> lập tỉ số như tỉ lệ thuận ($\\frac{x_1}{x_2} = \\frac{y_1}{y_2}$); cho rằng hệ số của $x$ theo $y$ là $\\frac{1}{a}$; chỉ kiểm tra một vài cột của bảng; quên đổi đơn vị (phút – giờ)."
    ],

    examples: [
      {
        q: "Biết $x$ và $y$ tỉ lệ nghịch với nhau và khi $x = 3$ thì $y = -8$.<br>a) Viết công thức tính $y$ theo $x$.<br>b) Tính $y$ khi $x = 6$.<br>c) Tính $x$ khi $y = 1{,}5$.",
        solution: "a) Hệ số tỉ lệ $a = xy = 3 \\cdot (-8) = -24$, nên $y = \\frac{-24}{x}$.<br>" +
          "b) Khi $x = 6$: $y = \\frac{-24}{6} = -4$.<br>" +
          "c) Từ $y = \\frac{-24}{x}$ suy ra $x = \\frac{-24}{y}$. Khi $y = 1{,}5$: $x = \\frac{-24}{1{,}5} = -16$."
      },
      {
        q: "8 công nhân làm xong một công việc trong 15 ngày. Hỏi 12 công nhân làm xong công việc đó trong bao nhiêu ngày (năng suất mỗi người như nhau)?",
        solution: "Gọi $x$ (ngày) là thời gian 12 công nhân làm xong việc.<br>" +
          "Khối lượng công việc không đổi nên số công nhân và thời gian là hai đại lượng tỉ lệ nghịch: $\\frac{x}{15} = \\frac{8}{12}$.<br>" +
          "Suy ra $x = \\frac{15 \\cdot 8}{12} = 10$ (ngày). Vậy 12 công nhân làm xong trong 10 ngày."
      },
      {
        q: "Chia số $26$ thành ba phần tỉ lệ nghịch với $2;\\ 3;\\ 4$.",
        solution: "Gọi ba phần là $x, y, z$. Ta có $x + y + z = 26$ và $2x = 3y = 4z$.<br>" +
          "Chia cho $\\mathrm{BCNN}(2, 3, 4) = 12$: $\\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3}$.<br>" +
          "Theo tính chất dãy tỉ số bằng nhau: $\\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3} = \\frac{x + y + z}{6 + 4 + 3} = \\frac{26}{13} = 2$.<br>" +
          "Suy ra $x = 12$, $y = 8$, $z = 6$. Thử lại: $2 \\cdot 12 = 3 \\cdot 8 = 4 \\cdot 6 = 24$ ✓."
      },
      {
        q: "Theo mỗi bảng dưới đây, $x$ và $y$ có tỉ lệ nghịch với nhau không?<br>a)" +
          tbl("$x$", ["$-3$", "$-1$", "$4$", "$6$"], "$y$", ["$-8$", "$-24$", "$6$", "$4$"]) +
          "b)" + tbl("$x$", ["$2$", "$4$", "$5$", "$8$"], "$y$", ["$20$", "$10$", "$8$", "$4$"]),
        solution: "a) Các tích: $(-3)(-8) = 24$; $(-1)(-24) = 24$; $4 \\cdot 6 = 24$; $6 \\cdot 4 = 24$. Mọi tích bằng nhau nên $x$ và $y$ tỉ lệ nghịch với hệ số $24$.<br>" +
          "b) $2 \\cdot 20 = 4 \\cdot 10 = 5 \\cdot 8 = 40$ nhưng $8 \\cdot 4 = 32 \\ne 40$. Vậy $x$ và $y$ <b>không</b> tỉ lệ nghịch (dù $x$ tăng thì $y$ giảm)."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.15 – Định nghĩa",
            q: "Công thức nào sau đây cho biết $y$ tỉ lệ nghịch với $x$?",
            options: ["$y = 5x$", "$y = \\frac{x}{5}$", "$y = \\frac{5}{x}$", "$y = x + 5$"],
            answer: 2,
            explain: "$y = \\frac{5}{x}$ có dạng $y = \\frac{a}{x}$ với $a = 5 \\ne 0$. Hai công thức $y = 5x$ và $y = \\frac{x}{5}$ là tỉ lệ thuận; $y = x + 5$ không tỉ lệ."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.16 – Ví dụ 1",
            q: "Cho $y$ tỉ lệ nghịch với $x$; khi $x = 4$ thì $y = 6$. Hệ số tỉ lệ là",
            options: ["$24$", "$\\frac{2}{3}$", "$\\frac{3}{2}$", "$10$"],
            answer: 0,
            explain: "$a = xy = 4 \\cdot 6 = 24$. ($\\frac{3}{2} = \\frac{6}{4}$ là hệ số nếu tỉ lệ thuận.)"
          },
          {
            id: "d1q3", level: "de", source: "SGK tr.15 – Chú ý",
            q: "Nếu $y$ tỉ lệ nghịch với $x$ theo hệ số $-12$ thì $x$ tỉ lệ nghịch với $y$ theo hệ số",
            options: ["$-\\frac{1}{12}$", "$12$", "$\\frac{1}{12}$", "$-12$"],
            answer: 3,
            explain: "$y = \\frac{-12}{x}$ thì $x = \\frac{-12}{y}$: hệ số giữ nguyên là $-12$ (khác với tỉ lệ thuận, hệ số đổi thành nghịch đảo)."
          },
          {
            id: "d1q4", level: "de", source: "SGK tr.16 – Luyện tập 1",
            q: "Xét các hình chữ nhật có cùng diện tích $18\\ \\text{cm}^2$. Chiều dài và chiều rộng của chúng là hai đại lượng",
            options: ["tỉ lệ thuận với hệ số $18$", "tỉ lệ nghịch với hệ số $18$", "tỉ lệ nghịch với hệ số $\\frac{1}{18}$", "tỉ lệ thuận với hệ số $\\frac{1}{18}$"],
            answer: 1,
            explain: "Chiều dài $\\times$ chiều rộng $= 18$ không đổi, nên chiều dài bằng $18$ chia cho chiều rộng: hai đại lượng tỉ lệ nghịch với hệ số $18$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK Bài 23 – BT 6.22",
            q: "Biết $x$ và $y$ tỉ lệ nghịch, khi $x = 3$ thì $y = -8$. Khi $x = 12$ thì $y$ bằng",
            options: ["$-32$", "$2$", "$-\\frac{1}{2}$", "$-2$"],
            answer: 3,
            explain: "$a = 3 \\cdot (-8) = -24$, nên $y = \\frac{-24}{12} = -2$. ($-32$ là kết quả nếu nhầm thành tỉ lệ thuận.)"
          },
          {
            id: "d1q6", level: "vua", source: "SGK Bài 23 – BT 6.23",
            q: "Cho bảng giá trị:" + tbl("$x$", ["$4$", "$6$", "$10$", "$12$"], "$y$", ["$15$", "$10$", "$6$", "$5$"]) + "Khẳng định nào đúng?",
            options: ["$x$ và $y$ tỉ lệ nghịch với hệ số $60$", "$x$ và $y$ tỉ lệ thuận với hệ số $\\frac{15}{4}$", "$x$ và $y$ tỉ lệ nghịch với hệ số $\\frac{1}{60}$", "$x$ và $y$ không phải hai đại lượng tỉ lệ nghịch"],
            answer: 0,
            explain: "$4 \\cdot 15 = 6 \\cdot 10 = 10 \\cdot 6 = 12 \\cdot 5 = 60$. Mọi tích bằng nhau nên $x$ và $y$ tỉ lệ nghịch với hệ số $60$."
          },
          {
            id: "d1q7", level: "vua", source: "SGK tr.15 – Bài toán mở đầu",
            q: "5 người thợ cùng làm thì xây xong một bức tường trong 12 ngày. Nếu có 6 người thợ (năng suất mỗi người như nhau) thì xây xong bức tường đó trong",
            options: ["$14{,}4$ ngày", "$13$ ngày", "$10$ ngày", "$11$ ngày"],
            answer: 2,
            explain: "Số thợ và số ngày tỉ lệ nghịch: $5 \\cdot 12 = 6 \\cdot x$, suy ra $x = 10$ (ngày). ($14{,}4$ là kết quả khi nhầm thành tỉ lệ thuận.)"
          },
          {
            id: "d1q8", level: "vua", source: "SGK Bài 23 – BT 6.22",
            q: "Cho $x$ và $y$ tỉ lệ nghịch với bảng giá trị:" + tbl("$x$", ["$2$", "$5$", "$?$"], "$y$", ["$-10$", "$?$", "$4$"]) + "Hai số cần điền vào dấu \"?\" (theo thứ tự từ trái sang phải) là",
            options: ["$-4$ và $-5$", "$4$ và $5$", "$-25$ và $-0{,}8$", "$-4$ và $5$"],
            answer: 0,
            explain: "$a = 2 \\cdot (-10) = -20$. Khi $x = 5$: $y = \\frac{-20}{5} = -4$. Khi $y = 4$: $x = \\frac{-20}{4} = -5$."
          },
          {
            id: "d1q9", level: "kho", source: "SGK Bài 23 – BT 6.25",
            q: "Với số tiền đủ mua 20 cuộn băng dính loại I, có thể mua được bao nhiêu cuộn loại II, biết giá mỗi cuộn loại II chỉ bằng $80\\%$ giá mỗi cuộn loại I?",
            options: ["$16$", "$25$", "$24$", "$100$"],
            answer: 1,
            explain: "Cùng số tiền nên giá và số cuộn tỉ lệ nghịch. Gọi giá loại I là $p$, số cuộn loại II là $x$: $20p = 0{,}8p \\cdot x$, suy ra $x = \\frac{20}{0{,}8} = 25$ (cuộn)."
          },
          {
            id: "d1q10", level: "kho", source: "SGK Bài 23 – BT 6.24",
            q: "Cho biết $y$ tỉ lệ nghịch với $x$ theo hệ số $6$ và $x$ tỉ lệ nghịch với $z$ theo hệ số $3$. Khẳng định nào đúng?",
            options: ["$y$ tỉ lệ nghịch với $z$ theo hệ số $18$", "$y$ tỉ lệ thuận với $z$ theo hệ số $18$", "$y$ tỉ lệ nghịch với $z$ theo hệ số $2$", "$y$ tỉ lệ thuận với $z$ theo hệ số $2$"],
            answer: 3,
            explain: "$y = \\frac{6}{x}$ và $x = \\frac{3}{z}$, nên $y = 6 : \\frac{3}{z} = \\frac{6z}{3} = 2z$. Vậy $y$ tỉ lệ thuận với $z$ theo hệ số $2$."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK Bài 23 – BT 6.26", maxPoints: 3,
            q: "Ba đội máy cày làm trên ba cánh đồng có diện tích bằng nhau. Đội thứ nhất cày xong trong 3 ngày, đội thứ hai trong 5 ngày, đội thứ ba trong 6 ngày. Hỏi mỗi đội có bao nhiêu máy cày, biết đội thứ nhất nhiều hơn đội thứ hai 4 máy và năng suất các máy như nhau?",
            modelAnswer: "Gọi số máy của ba đội lần lượt là $x, y, z$ (máy, nguyên dương). Ta có $x - y = 4$.<br>" +
              "Diện tích như nhau, năng suất mỗi máy như nhau nên số máy và số ngày tỉ lệ nghịch: $3x = 5y = 6z$.<br>" +
              "Chia cho $\\mathrm{BCNN}(3, 5, 6) = 30$: $\\frac{x}{10} = \\frac{y}{6} = \\frac{z}{5}$.<br>" +
              "Theo tính chất dãy tỉ số bằng nhau: $\\frac{x}{10} = \\frac{y}{6} = \\frac{x - y}{10 - 6} = \\frac{4}{4} = 1$.<br>" +
              "Suy ra $x = 10$, $y = 6$, $z = 5$.<br>" +
              "Thử lại: $3 \\cdot 10 = 5 \\cdot 6 = 6 \\cdot 5 = 30$ ✓. Vậy ba đội có lần lượt 10 máy, 6 máy và 5 máy.",
            rubric: [
              { pts: 0.5, text: "Gọi ẩn, nêu điều kiện và $x - y = 4$." },
              { pts: 1, text: "Lập luận tỉ lệ nghịch và viết đúng $3x = 5y = 6z$ (hoặc dãy tỉ số tương đương)." },
              { pts: 1, text: "Áp dụng tính chất dãy tỉ số bằng nhau, tính đúng $x = 10$, $y = 6$, $z = 5$." },
              { pts: 0.5, text: "Kết luận đúng (có thử lại hoặc đối chiếu điều kiện)." }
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
            q: "Hệ thức nào sau đây cho biết $x$ và $y$ là hai đại lượng tỉ lệ nghịch?",
            options: ["$y = -7x$", "$xy = -7$", "$x - y = 7$", "$\\frac{y}{x} = 7$"],
            answer: 1,
            explain: "$xy = -7$ tức $y = \\frac{-7}{x}$: tỉ lệ nghịch với hệ số $-7$. Còn $y = -7x$ và $\\frac{y}{x} = 7$ là tỉ lệ thuận."
          },
          {
            id: "d2q2", level: "de", source: "SBT Bài 23 – BT 6.25",
            q: "Biết $x$ và $y$ tỉ lệ nghịch, khi $x = -3$ thì $y = 5$. Hệ số tỉ lệ là",
            options: ["$-\\frac{5}{3}$", "$15$", "$2$", "$-15$"],
            answer: 3,
            explain: "$a = xy = (-3) \\cdot 5 = -15$."
          },
          {
            id: "d2q3", level: "de", source: "mới",
            q: "Cho $y = \\frac{30}{x}$. Khi $x = 6$ thì $y$ bằng",
            options: ["$5$", "$180$", "$\\frac{1}{5}$", "$24$"],
            answer: 0,
            explain: "$y = \\frac{30}{6} = 5$."
          },
          {
            id: "d2q4", level: "de", source: "mới",
            q: "Cặp đại lượng nào sau đây tỉ lệ nghịch với nhau?",
            options: ["Quãng đường đi được và thời gian đi (vận tốc không đổi)", "Số quyển vở mua được và số tiền phải trả (giá mỗi quyển không đổi)", "Vận tốc và thời gian đi hết một quãng đường cố định", "Chu vi và độ dài cạnh của hình vuông"],
            answer: 2,
            explain: "Quãng đường cố định $s$: $v \\cdot t = s$ không đổi, nên vận tốc và thời gian tỉ lệ nghịch. Ba cặp còn lại là tỉ lệ thuận."
          },
          {
            id: "d2q5", level: "vua", source: "SGK tr.16 – Vận dụng",
            q: "Một cửa hàng cần đóng 240 kg gạo thành các túi có khối lượng như nhau. Nếu đóng thành 16 túi thì mỗi túi chứa",
            options: ["$12$ kg", "$15$ kg", "$30$ kg", "$18$ kg"],
            answer: 1,
            explain: "Số túi $\\times$ khối lượng mỗi túi $= 240$, nên mỗi túi chứa $\\frac{240}{16} = 15$ (kg)."
          },
          {
            id: "d2q6", level: "vua", source: "SBT Bài 23 – BT 6.27",
            q: "Cho bảng giá trị:" + tbl("$x$", ["$-2$", "$-1$", "$3$", "$6$"], "$y$", ["$-12$", "$-24$", "$8$", "$4$"]) + "Khẳng định nào đúng?",
            options: ["$x$ và $y$ không phải hai đại lượng tỉ lệ nghịch", "$x$ và $y$ tỉ lệ thuận với hệ số $6$", "$x$ và $y$ tỉ lệ nghịch với hệ số $-24$", "$x$ và $y$ tỉ lệ nghịch với hệ số $24$"],
            answer: 3,
            explain: "$(-2)(-12) = 24$; $(-1)(-24) = 24$; $3 \\cdot 8 = 24$; $6 \\cdot 4 = 24$. Tích không đổi bằng $24$ nên $x, y$ tỉ lệ nghịch với hệ số $24$ (không phải $-24$)."
          },
          {
            id: "d2q7", level: "vua", source: "SBT Bài 23 – BT 6.29",
            q: "Một ô tô và một xe máy cùng đi từ A đến B. Vận tốc ô tô gấp $1{,}25$ lần vận tốc xe máy, xe máy đi hết 5 giờ. Ô tô đi hết",
            options: ["$4$ giờ", "$6{,}25$ giờ", "$3{,}75$ giờ", "$4{,}5$ giờ"],
            answer: 0,
            explain: "Cùng quãng đường nên vận tốc và thời gian tỉ lệ nghịch: $\\frac{v_1}{v_2} = \\frac{t_2}{t_1}$, tức $1{,}25 = \\frac{5}{t_1}$, suy ra $t_1 = \\frac{5}{1{,}25} = 4$ (giờ)."
          },
          {
            id: "d2q8", level: "vua", source: "SBT Bài 23 – Ví dụ 2",
            q: "24 công nhân làm xong một công việc trong 10 giờ. Nếu có thêm 6 công nhân (năng suất như nhau) thì thời gian hoàn thành công việc giảm được",
            options: ["$8$ giờ", "$2{,}5$ giờ", "$2$ giờ", "$12{,}5$ giờ"],
            answer: 2,
            explain: "Số công nhân lúc sau: $24 + 6 = 30$. Số người và thời gian tỉ lệ nghịch: $24 \\cdot 10 = 30 \\cdot x$, suy ra $x = 8$ (giờ). Thời gian giảm $10 - 8 = 2$ (giờ). (Đừng nhầm đáp số $8$ giờ là thời gian mới.)"
          },
          {
            id: "d2q9", level: "kho", source: "SBT Bài 23 – Ví dụ 3",
            q: "Chia số $54$ thành ba phần tỉ lệ nghịch với $3;\\ 4;\\ 6$. Phần lớn nhất là",
            options: ["$12$", "$18$", "$27$", "$24$"],
            answer: 3,
            explain: "$3x = 4y = 6z$, chia cho $12$: $\\frac{x}{4} = \\frac{y}{3} = \\frac{z}{2} = \\frac{54}{4 + 3 + 2} = 6$. Suy ra $x = 24$, $y = 18$, $z = 12$. Phần lớn nhất là $24$ (ứng với số nhỏ nhất $3$)."
          },
          {
            id: "d2q10", level: "kho", source: "SBT Bài 23 – BT 6.30",
            q: "4 máy bơm cùng loại, mỗi ngày chạy 6 giờ thì 10 ngày bơm xong nước cho một khu ruộng. Muốn bơm xong trong 5 ngày, mỗi ngày chạy 8 giờ thì cần bao nhiêu máy?",
            options: ["$6$ máy", "$5$ máy", "$8$ máy", "$3$ máy"],
            answer: 0,
            explain: "Tổng số giờ chạy của một máy: lúc đầu $6 \\cdot 10 = 60$ (giờ), lúc sau $8 \\cdot 5 = 40$ (giờ). Số máy và số giờ chạy mỗi máy tỉ lệ nghịch: $4 \\cdot 60 = x \\cdot 40$, suy ra $x = 6$ (máy)."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SBT Bài 23 – BT 6.25", maxPoints: 1.5,
            q: "Biết $x$ và $y$ tỉ lệ nghịch với nhau và khi $x = 5$ thì $y = 12$.<br>a) Viết công thức tính $y$ theo $x$.<br>b) Tìm $y$ khi $x = -4$.<br>c) Tìm $x$ khi $y = 0{,}8$.",
            modelAnswer: "a) Hệ số tỉ lệ $a = xy = 5 \\cdot 12 = 60$, nên $y = \\frac{60}{x}$.<br>" +
              "b) Khi $x = -4$: $y = \\frac{60}{-4} = -15$.<br>" +
              "c) Từ $y = \\frac{60}{x}$ suy ra $x = \\frac{60}{y}$. Khi $y = 0{,}8$: $x = \\frac{60}{0{,}8} = 75$.",
            rubric: [
              { pts: 0.5, text: "a) Tìm đúng $a = 60$ và viết $y = \\frac{60}{x}$." },
              { pts: 0.5, text: "b) Tính đúng $y = -15$." },
              { pts: 0.5, text: "c) Tính đúng $x = 75$." }
            ]
          },
          {
            id: "d2e2", level: "kho", source: "SBT Bài 23 – BT 6.31", maxPoints: 1.5,
            q: "Ba tổ công nhân có tổng cộng 45 người. Để hoàn thành cùng một khối lượng công việc, tổ I cần 3 ngày, tổ II cần 4 ngày, tổ III cần 6 ngày. Hỏi mỗi tổ có bao nhiêu công nhân, biết năng suất mỗi người như nhau?",
            modelAnswer: "Gọi số công nhân ba tổ lần lượt là $x, y, z$ (người). Ta có $x + y + z = 45$.<br>" +
              "Cùng khối lượng công việc nên số người và số ngày tỉ lệ nghịch: $3x = 4y = 6z$.<br>" +
              "Chia cho $\\mathrm{BCNN}(3, 4, 6) = 12$: $\\frac{x}{4} = \\frac{y}{3} = \\frac{z}{2} = \\frac{x + y + z}{4 + 3 + 2} = \\frac{45}{9} = 5$.<br>" +
              "Suy ra $x = 20$, $y = 15$, $z = 10$. Vậy tổ I có 20 người, tổ II có 15 người, tổ III có 10 người.",
            rubric: [
              { pts: 0.5, text: "Gọi ẩn và lập được $3x = 4y = 6z$, $x + y + z = 45$." },
              { pts: 0.5, text: "Đưa về dãy tỉ số và tính đúng giá trị chung bằng $5$." },
              { pts: 0.5, text: "Kết luận đúng $20$; $15$; $10$ người." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.15 – Định nghĩa",
            q: "Cho hai đại lượng $x, y$ (khác 0) thỏa mãn $xy = 9$. Khẳng định nào đúng?",
            options: ["$y$ tỉ lệ thuận với $x$ theo hệ số $9$", "$y$ tỉ lệ thuận với $x$ theo hệ số $\\frac{1}{9}$", "$y$ tỉ lệ nghịch với $x$ theo hệ số $9$", "$y$ tỉ lệ nghịch với $x$ theo hệ số $\\frac{1}{9}$"],
            answer: 2,
            explain: "$xy = 9$ nên $y = \\frac{9}{x}$: $y$ tỉ lệ nghịch với $x$ theo hệ số $9$."
          },
          {
            id: "d3q2", level: "de", source: "SBT Bài 23 – Ví dụ 1",
            q: "Biết $x$ và $y$ tỉ lệ nghịch, khi $x = 0{,}5$ thì $y = 8$. Hệ số tỉ lệ là",
            options: ["$16$", "$4$", "$8{,}5$", "$\\frac{1}{16}$"],
            answer: 1,
            explain: "$a = xy = 0{,}5 \\cdot 8 = 4$. ($16 = 8 : 0{,}5$ là hệ số nếu tỉ lệ thuận.)"
          },
          {
            id: "d3q3", level: "de", source: "SGK tr.16 – Ví dụ 1",
            q: "Cho $y$ tỉ lệ nghịch với $x$ theo hệ số $18$. Khi $y = -3$ thì $x$ bằng",
            options: ["$6$", "$-54$", "$-\\frac{1}{6}$", "$-6$"],
            answer: 3,
            explain: "$x = \\frac{18}{y} = \\frac{18}{-3} = -6$."
          },
          {
            id: "d3q4", level: "de", source: "SGK tr.16 – Nhận xét",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ nghịch. Nếu giá trị của $x$ gấp lên 3 lần thì giá trị tương ứng của $y$",
            options: ["giảm đi 3 lần (bị chia cho 3)", "gấp lên 3 lần", "giảm đi 3 đơn vị", "không thay đổi"],
            answer: 0,
            explain: "$x_1y_1 = x_2y_2$ với $x_2 = 3x_1$ nên $y_2 = \\frac{y_1}{3}$: $y$ giảm đi 3 lần."
          },
          {
            id: "d3q5", level: "vua", source: "SGK tr.17 – Ví dụ 3",
            q: "18 người làm cỏ xong một cánh đồng trong 10 ngày. Nếu chỉ có 15 người (năng suất như nhau) thì làm xong trong",
            options: ["$8\\frac{1}{3}$ ngày", "$13$ ngày", "$12$ ngày", "$15$ ngày"],
            answer: 2,
            explain: "Số người và số ngày tỉ lệ nghịch: $18 \\cdot 10 = 15 \\cdot x$, suy ra $x = 12$ (ngày)."
          },
          {
            id: "d3q6", level: "vua", source: "SGK tr.16 – Nhận xét",
            q: "Cho $x$ và $y$ tỉ lệ nghịch; $x_1 = 6$, $x_2 = 9$ và $y_1 = 12$. Giá trị của $y_2$ là",
            options: ["$18$", "$8$", "$3$", "$72$"],
            answer: 1,
            explain: "$\\frac{y_1}{y_2} = \\frac{x_2}{x_1}$ nên $y_2 = \\frac{y_1 x_1}{x_2} = \\frac{12 \\cdot 6}{9} = 8$. ($18$ là kết quả nếu nhầm tỉ lệ thuận.)"
          },
          {
            id: "d3q7", level: "vua", source: "SGK Bài 23 – BT 6.23",
            q: "Cho bảng giá trị:" + tbl("$x$", ["$1$", "$2$", "$4$", "$8$"], "$y$", ["$40$", "$20$", "$10$", "$4$"]) + "Khẳng định nào đúng?",
            options: ["$x$ và $y$ tỉ lệ nghịch với hệ số $40$", "$x$ và $y$ tỉ lệ thuận", "$x$ và $y$ tỉ lệ nghịch với hệ số $32$", "$x$ và $y$ không tỉ lệ nghịch vì $8 \\cdot 4 \\ne 40$"],
            answer: 3,
            explain: "$1 \\cdot 40 = 2 \\cdot 20 = 4 \\cdot 10 = 40$ nhưng $8 \\cdot 4 = 32$. Các tích không bằng nhau hết nên $x$ và $y$ không tỉ lệ nghịch. Cũng không tỉ lệ thuận vì $x$ tăng thì $y$ giảm."
          },
          {
            id: "d3q8", level: "vua", source: "SGK tr.17 – Luyện tập 2",
            q: "Một nhà thầu ước tính hoàn thành một công trình trong 15 tháng với 120 công nhân. Nếu phải hoàn thành trong 12 tháng thì cần bao nhiêu công nhân (năng suất như nhau)?",
            options: ["$150$", "$96$", "$135$", "$160$"],
            answer: 0,
            explain: "Số công nhân và thời gian tỉ lệ nghịch: $120 \\cdot 15 = x \\cdot 12$, suy ra $x = 150$ (công nhân). ($96$ là kết quả khi nhầm tỉ lệ thuận.)"
          },
          {
            id: "d3q9", level: "kho", source: "SGK tr.18 – Luyện tập 3",
            q: "Bình mua tổng cộng 42 chiếc bút gồm ba loại có giá 5 nghìn, 6 nghìn và 10 nghìn đồng một chiếc. Số tiền mua mỗi loại như nhau. Số bút loại 6 nghìn đồng là",
            options: ["$18$", "$9$", "$15$", "$14$"],
            answer: 2,
            explain: "Gọi số bút ba loại là $x, y, z$: $5x = 6y = 10z$, chia cho $30$: $\\frac{x}{6} = \\frac{y}{5} = \\frac{z}{3} = \\frac{42}{14} = 3$. Suy ra $x = 18$, $y = 15$, $z = 9$."
          },
          {
            id: "d3q10", level: "kho", source: "mới",
            q: "Bánh răng A có 30 răng ăn khớp với bánh răng B có 24 răng. Khi bánh răng A quay 40 vòng mỗi phút thì bánh răng B quay mỗi phút",
            options: ["$32$ vòng", "$50$ vòng", "$45$ vòng", "$60$ vòng"],
            answer: 1,
            explain: "Hai bánh răng ăn khớp: số răng $\\times$ số vòng quay không đổi. $30 \\cdot 40 = 24 \\cdot x$, suy ra $x = 50$ (vòng/phút). Bánh nhỏ hơn thì quay nhanh hơn."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "kho", source: "SBT Bài 23 – Ví dụ 3 (biến đổi)", maxPoints: 3,
            q: "Một ô tô đi từ A đến B gồm ba chặng đường dài bằng nhau với vận tốc trên mỗi chặng lần lượt là 40 km/h, 60 km/h và 80 km/h. Tổng thời gian đi cả ba chặng là 6 giờ 30 phút. Tính độ dài quãng đường AB.",
            modelAnswer: "Đổi 6 giờ 30 phút $= 6{,}5$ giờ. Gọi $x, y, z$ (giờ) lần lượt là thời gian đi ba chặng. Ta có $x + y + z = 6{,}5$.<br>" +
              "Các chặng dài bằng nhau nên vận tốc và thời gian tỉ lệ nghịch: $40x = 60y = 80z$.<br>" +
              "Chia cho $\\mathrm{BCNN}(40, 60, 80) = 240$: $\\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3}$.<br>" +
              "Theo tính chất dãy tỉ số bằng nhau: $\\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3} = \\frac{x + y + z}{6 + 4 + 3} = \\frac{6{,}5}{13} = 0{,}5$.<br>" +
              "Suy ra $x = 3$, $y = 2$, $z = 1{,}5$ (giờ).<br>" +
              "Mỗi chặng dài $40 \\cdot 3 = 120$ (km). Quãng đường AB dài $3 \\cdot 120 = 360$ (km).",
            rubric: [
              { pts: 0.5, text: "Đổi đơn vị, gọi ẩn và lập $x + y + z = 6{,}5$." },
              { pts: 1, text: "Lập luận tỉ lệ nghịch, viết $40x = 60y = 80z$ và đưa về dãy tỉ số $\\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3}$." },
              { pts: 1, text: "Tính đúng $x = 3$, $y = 2$, $z = 1{,}5$." },
              { pts: 0.5, text: "Tính đúng quãng đường AB $= 360$ km." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "SBT Bài 23 – BT 6.26",
            q: "Cho $x$ và $y$ tỉ lệ nghịch. Khi $x = 2$ thì $y = 15$; khi $x = m$ thì $y = 6$. Giá trị của $m$ là",
            options: ["$\\frac{4}{5}$", "$45$", "$5$", "$12$"],
            answer: 2,
            explain: "$a = 2 \\cdot 15 = 30$, nên $m = \\frac{30}{6} = 5$."
          },
          {
            id: "d4q2", level: "vua", source: "SBT Bài 23 – BT 6.32a",
            q: "Cho $x$ và $y$ tỉ lệ nghịch; $x_1 = 8$, $x_2 = 12$ là hai giá trị của $x$ và $y_1, y_2$ là hai giá trị tương ứng của $y$. Biết $y_1 + y_2 = 25$. Giá trị của $y_2$ là",
            options: ["$15$", "$10$", "$12{,}5$", "$5$"],
            answer: 1,
            explain: "$\\frac{y_1}{y_2} = \\frac{x_2}{x_1} = \\frac{12}{8} = \\frac{3}{2}$, nên $\\frac{y_1}{3} = \\frac{y_2}{2} = \\frac{y_1 + y_2}{5} = 5$. Suy ra $y_1 = 15$, $y_2 = 10$. Thử lại: $8 \\cdot 15 = 12 \\cdot 10 = 120$."
          },
          {
            id: "d4q3", level: "kho", source: "SGK Bài 23 – BT 6.24",
            q: "Cho $y$ tỉ lệ thuận với $x$ theo hệ số $3$, còn $x$ tỉ lệ nghịch với $z$ theo hệ số $12$. Khi đó",
            options: ["$y$ tỉ lệ nghịch với $z$ theo hệ số $36$", "$y$ tỉ lệ thuận với $z$ theo hệ số $36$", "$y$ tỉ lệ nghịch với $z$ theo hệ số $4$", "$y$ tỉ lệ thuận với $z$ theo hệ số $4$"],
            answer: 0,
            explain: "$y = 3x$ và $x = \\frac{12}{z}$ nên $y = 3 \\cdot \\frac{12}{z} = \\frac{36}{z}$: $y$ tỉ lệ nghịch với $z$ theo hệ số $36$."
          },
          {
            id: "d4q4", level: "kho", source: "mới",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ nghịch (các giá trị đều dương). Nếu $x$ tăng thêm $25\\%$ thì $y$",
            options: ["giảm $25\\%$", "tăng $25\\%$", "giảm $80\\%$", "giảm $20\\%$"],
            answer: 3,
            explain: "$x$ mới $= 1{,}25x$ nên $y$ mới $= \\frac{a}{1{,}25x} = 0{,}8y$, tức $y$ giảm $20\\%$ (không phải $25\\%$)."
          },
          {
            id: "d4q5", level: "kho", source: "SBT Bài 23 – BT 6.30",
            q: "Một đội 12 công nhân, mỗi ngày làm 8 giờ thì 15 ngày xong một công việc. Nếu đội có 16 công nhân và mỗi ngày làm 9 giờ thì xong công việc đó trong bao nhiêu ngày (năng suất mỗi người mỗi giờ như nhau)?",
            options: ["$11{,}25$ ngày", "$10$ ngày", "$9$ ngày", "$12$ ngày"],
            answer: 1,
            explain: "Tổng số giờ công không đổi: $12 \\cdot 8 \\cdot 15 = 1440$. Lúc sau mỗi ngày đội làm $16 \\cdot 9 = 144$ giờ công, nên cần $\\frac{1440}{144} = 10$ (ngày). ($11{,}25$ ngày là kết quả nếu quên thay đổi số giờ mỗi ngày.)"
          },
          {
            id: "d4q6", level: "kho", source: "SGK Bài 23 – BT 6.26",
            q: "Ba đội làm cùng một khối lượng công việc như nhau: đội I xong trong 4 ngày, đội II trong 6 ngày, đội III trong 10 ngày. Đội II ít hơn đội I 5 người, năng suất mỗi người như nhau. Tổng số người của ba đội là",
            options: ["$25$", "$30$", "$31$", "$36$"],
            answer: 2,
            explain: "$4x = 6y = 10z$, chia cho $60$: $\\frac{x}{15} = \\frac{y}{10} = \\frac{z}{6} = \\frac{x - y}{15 - 10} = \\frac{5}{5} = 1$. Suy ra $x = 15$, $y = 10$, $z = 6$; tổng $31$ người."
          },
          {
            id: "d4q7", level: "kho", source: "SBT Bài 23 – Ví dụ 3",
            q: "Chia số $94$ thành ba phần tỉ lệ nghịch với $3;\\ 4;\\ 5$. Phần nhỏ nhất là",
            options: ["$24$", "$23{,}5$", "$40$", "$30$"],
            answer: 0,
            explain: "$3x = 4y = 5z$, chia cho $60$: $\\frac{x}{20} = \\frac{y}{15} = \\frac{z}{12} = \\frac{94}{47} = 2$. Suy ra $x = 40$, $y = 30$, $z = 24$. Phần nhỏ nhất là $24$. ($23{,}5$ là phần nhỏ nhất nếu chia tỉ lệ thuận với $3; 4; 5$.)"
          },
          {
            id: "d4q8", level: "kho", source: "mới",
            q: "Bánh răng A có 60 răng ăn khớp với bánh răng B có 20 răng; bánh răng B lại ăn khớp với bánh răng C có 30 răng. Khi A quay 10 vòng mỗi phút thì C quay mỗi phút",
            options: ["$30$ vòng", "$45$ vòng", "$5$ vòng", "$20$ vòng"],
            answer: 3,
            explain: "A và B: $60 \\cdot 10 = 20 \\cdot n_B$ nên $n_B = 30$. B và C: $20 \\cdot 30 = 30 \\cdot n_C$ nên $n_C = 20$ (vòng/phút). (Có thể tính thẳng $60 \\cdot 10 = 30 \\cdot n_C$: bánh trung gian không làm thay đổi kết quả.)"
          },
          {
            id: "d4q9", level: "kho", source: "mới",
            q: "Một đội 10 người dự định làm xong một công việc trong 12 ngày. Làm được 4 ngày thì có thêm 6 người đến cùng làm (năng suất mọi người như nhau). Đội hoàn thành công việc sớm hơn dự định",
            options: ["$5$ ngày", "$7{,}5$ ngày", "$3$ ngày", "$4{,}8$ ngày"],
            answer: 2,
            explain: "Phần việc còn lại 10 người phải làm trong $12 - 4 = 8$ ngày. Với $16$ người: $10 \\cdot 8 = 16 \\cdot x$ nên $x = 5$ (ngày). Tổng thời gian $4 + 5 = 9$ ngày, sớm hơn $12 - 9 = 3$ ngày."
          },
          {
            id: "d4q10", level: "kho", source: "mới",
            q: "Một người đi từ A đến B. Nếu tăng vận tốc thêm $20\\%$ thì đến B sớm hơn dự định 30 phút. Thời gian dự định đi từ A đến B là",
            options: ["$3$ giờ", "$2{,}5$ giờ", "$3{,}5$ giờ", "$6$ giờ"],
            answer: 0,
            explain: "Cùng quãng đường nên $v \\cdot t = 1{,}2v \\cdot t'$, suy ra $t' = \\frac{t}{1{,}2} = \\frac{5t}{6}$. Thời gian giảm $t - \\frac{5t}{6} = \\frac{t}{6} = 0{,}5$ giờ, nên $t = 3$ giờ."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 23 – BT 6.32b", maxPoints: 1.5,
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ nghịch; $x_1, x_2$ là hai giá trị khác nhau của $x$ và $y_1, y_2$ là hai giá trị tương ứng của $y$. Tính $x_1$ và $y_2$, biết $2x_1 + y_2 = 14$, $x_2 = 6$ và $y_1 = -9$.",
            modelAnswer: "Vì $x, y$ tỉ lệ nghịch nên $x_1y_1 = x_2y_2$, tức $-9x_1 = 6y_2$, suy ra $y_2 = \\frac{-9x_1}{6} = -\\frac{3}{2}x_1$.<br>" +
              "Thay vào $2x_1 + y_2 = 14$: $2x_1 - \\frac{3}{2}x_1 = 14$, tức $\\frac{1}{2}x_1 = 14$, nên $x_1 = 28$.<br>" +
              "Suy ra $y_2 = -\\frac{3}{2} \\cdot 28 = -42$.<br>" +
              "Thử lại: $x_1y_1 = 28 \\cdot (-9) = -252$; $x_2y_2 = 6 \\cdot (-42) = -252$ ✓; $2 \\cdot 28 + (-42) = 14$ ✓.",
            rubric: [
              { pts: 0.5, text: "Viết được $x_1y_1 = x_2y_2$, suy ra $y_2 = -\\frac{3}{2}x_1$ (hoặc dãy tỉ số tương đương)." },
              { pts: 0.5, text: "Thay vào và tìm đúng $x_1 = 28$." },
              { pts: 0.5, text: "Tìm đúng $y_2 = -42$." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 23 – BT 6.28 (nâng cao)", maxPoints: 1.5,
            q: "Mẹ dự định mua 48 hộp sữa chua. Siêu thị giảm giá mỗi hộp $20\\%$.<br>a) Với số tiền dự định ban đầu, bây giờ mẹ mua được bao nhiêu hộp? (Có bạn cho rằng chỉ mua thêm được $20\\%$, tức khoảng 57 hộp. Bạn đó đúng hay sai?)<br>b) Nếu muốn với số tiền đó mua được 64 hộp thì giá mỗi hộp phải giảm bao nhiêu phần trăm so với giá ban đầu?",
            modelAnswer: "Gọi giá ban đầu mỗi hộp là $p$ (đồng). Số tiền không đổi nên giá mỗi hộp và số hộp mua được là hai đại lượng tỉ lệ nghịch.<br>" +
              "a) Giá mới $0{,}8p$. Gọi số hộp mua được là $x$: $48p = 0{,}8p \\cdot x$, suy ra $x = \\frac{48}{0{,}8} = 60$ (hộp). Số hộp tăng $\\frac{12}{48} = 25\\%$, nên bạn kia sai.<br>" +
              "b) Gọi giá mới là $q$: $48p = 64q$, suy ra $q = \\frac{48}{64}p = 0{,}75p$. Vậy giá mỗi hộp phải giảm $25\\%$.",
            rubric: [
              { pts: 0.5, text: "Nêu đúng giá và số hộp tỉ lệ nghịch (tích không đổi)." },
              { pts: 0.5, text: "a) Tính đúng 60 hộp, kết luận bạn kia sai (tăng $25\\%$)." },
              { pts: 0.5, text: "b) Tính đúng giá mới $0{,}75p$, giảm $25\\%$." }
            ]
          }
        ]
      }
    ]
  });
})();
