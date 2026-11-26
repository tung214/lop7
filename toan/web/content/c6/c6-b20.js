(function () {
  // Sơ đồ "tích chéo" của tỉ lệ thức a/b = c/d (dùng currentColor để hợp chế độ sáng/tối).
  function crossFig(a, b, c, d) {
    var s = '<svg viewBox="0 0 200 110" width="100%" style="max-width:220px;display:block;margin:6px auto" role="img" aria-label="Tích chéo của tỉ lệ thức">';
    s += '<text x="60" y="38" font-size="22" text-anchor="middle" fill="currentColor">' + a + '</text>';
    s += '<text x="60" y="82" font-size="22" text-anchor="middle" fill="currentColor">' + b + '</text>';
    s += '<text x="140" y="38" font-size="22" text-anchor="middle" fill="currentColor">' + c + '</text>';
    s += '<text x="140" y="82" font-size="22" text-anchor="middle" fill="currentColor">' + d + '</text>';
    s += '<line x1="40" y1="52" x2="80" y2="52" stroke="currentColor" stroke-width="1.5"/>';
    s += '<line x1="120" y1="52" x2="160" y2="52" stroke="currentColor" stroke-width="1.5"/>';
    s += '<text x="100" y="58" font-size="20" text-anchor="middle" fill="currentColor">=</text>';
    s += '<line x1="72" y1="30" x2="128" y2="76" stroke="#e5484d" stroke-width="2"/>';
    s += '<line x1="72" y1="76" x2="128" y2="30" stroke="#3e7bfa" stroke-width="2"/>';
    s += '<text x="100" y="104" font-size="12" text-anchor="middle" fill="currentColor">' + a + '·' + d + ' = ' + b + '·' + c + '</text>';
    return s + '</svg>';
  }

  registerLesson({
    id: "c6-b20",
    chapter: 6,
    kind: "lesson",
    title: "Bài 20. Tỉ lệ thức",
    sgkPages: [4, 7],
    sbtPages: [3, 5],
    objectives: [
      "Nhận biết tỉ lệ thức; kiểm tra hai tỉ số có lập thành tỉ lệ thức hay không",
      "Nắm và vận dụng tính chất tích chéo của tỉ lệ thức",
      "Lập được các tỉ lệ thức từ một đẳng thức tích $ad = bc$",
      "Tìm một thành phần chưa biết của tỉ lệ thức; giải bài toán thực tế về tỉ lệ"
    ],

    theory: [
      {
        heading: "1. Tỉ lệ thức",
        html: "<b>Tỉ lệ thức</b> là đẳng thức của hai tỉ số: $\\frac{a}{b} = \\frac{c}{d}$ (với $b, d \\ne 0$). Tỉ lệ thức này còn viết là $a : b = c : d$." +
          "<ul><li>Ví dụ: lá cờ rộng $4$ m, dài $6$ m và lá cờ rộng $1$ m, dài $1{,}5$ m có $\\frac{4}{6} = \\frac{1}{1{,}5}$ (cùng bằng $\\frac{2}{3}$), đó là một tỉ lệ thức.</li>" +
          "<li>Các số hạng của tỉ lệ thức có thể là số nguyên, phân số, số thập phân… chứ không chỉ là phân số với tử, mẫu nguyên.</li>" +
          "<li><b>Kiểm tra</b> hai tỉ số có lập thành tỉ lệ thức không: viết mỗi tỉ số thành tỉ số giữa hai số nguyên rồi rút gọn; nếu được cùng một phân số tối giản thì chúng lập thành tỉ lệ thức.<br>" +
          "Ví dụ: $12 : 16 = \\frac{3}{4}$ và $1{,}5 : 2 = \\frac{15}{20} = \\frac{3}{4}$, nên $12 : 16 = 1{,}5 : 2$.</li></ul>"
      },
      {
        heading: "2. Tính chất của tỉ lệ thức",
        html: "<b>Tính chất 1 (tích chéo):</b> nếu $\\frac{a}{b} = \\frac{c}{d}$ thì $ad = bc$." +
          crossFig("a", "b", "c", "d") +
          "<b>Tính chất 2:</b> nếu $ad = bc$ (với $a, b, c, d \\ne 0$) thì ta lập được <b>bốn</b> tỉ lệ thức:" +
          "$$\\frac{a}{b} = \\frac{c}{d};\\quad \\frac{a}{c} = \\frac{b}{d};\\quad \\frac{d}{b} = \\frac{c}{a};\\quad \\frac{d}{c} = \\frac{b}{a}.$$" +
          "Mẹo nhớ: từ $\\frac{a}{b} = \\frac{c}{d}$ ta được tỉ lệ thức mới khi <b>đổi chỗ $a$ với $d$</b>, <b>đổi chỗ $b$ với $c$</b>, hoặc đổi cả hai cặp." +
          "<br>Ví dụ: từ $3 \\cdot 20 = 4 \\cdot 15$ (cùng bằng $60$) ta có $\\frac{3}{4} = \\frac{15}{20};\\ \\frac{3}{15} = \\frac{4}{20};\\ \\frac{20}{4} = \\frac{15}{3};\\ \\frac{20}{15} = \\frac{4}{3}$."
      },
      {
        heading: "3. Tìm một thành phần chưa biết",
        html: "Từ $\\frac{a}{b} = \\frac{c}{d}$ ($a, b, c, d \\ne 0$) suy ra:" +
          "$$a = \\frac{bc}{d};\\quad b = \\frac{ad}{c};\\quad c = \\frac{ad}{b};\\quad d = \\frac{bc}{a}.$$" +
          "Nói gọn: <b>số chưa biết = tích hai số ở đường chéo kia : số còn lại</b>.<br>" +
          "Ví dụ: $\\frac{x}{9} = \\frac{-4}{6}$ thì $x = \\frac{9 \\cdot (-4)}{6} = -6$."
      }
    ],

    skills: [
      "<b>Kiểm tra tỉ lệ thức:</b> cách 1 – rút gọn hai tỉ số (đổi số thập phân, phân số về tỉ số giữa các số nguyên) rồi so sánh; cách 2 – tính hai tích chéo, bằng nhau thì là tỉ lệ thức.",
      "<b>Đổi tỉ số về số nguyên:</b> với số thập phân nhân cả hai số với $10, 100, \\ldots$ (ví dụ $1{,}2 : 2{,}25 = 120 : 225 = 8 : 15$); với phân số thì chia phân số: $\\frac{3}{4} : \\frac{9}{8} = \\frac{3}{4} \\cdot \\frac{8}{9} = \\frac{2}{3}$.",
      "<b>Lập tỉ lệ thức từ $ad = bc$:</b> hai số ở cùng một vế là \"cặp chéo\" (một cặp nằm ở tử – mẫu chéo nhau). Viết $\\frac{a}{b} = \\frac{c}{d}$ trước rồi đổi chỗ $a \\leftrightarrow d$, $b \\leftrightarrow c$ để có đủ 4 tỉ lệ thức.",
      "<b>Tìm $x$:</b> nhân chéo rồi chia: $\\frac{x}{b} = \\frac{c}{d} \\Rightarrow x = \\frac{bc}{d}$. Nhớ giữ dấu âm cẩn thận.",
      "<b>Bài toán thực tế (hai đại lượng cùng tăng):</b> gọi đại lượng cần tìm là $x$, lập tỉ lệ thức giữa các đại lượng cùng loại (ví dụ $\\frac{10 \\text{ bánh}}{45 \\text{ bánh}} = \\frac{5 \\text{ kg}}{x \\text{ kg}}$) rồi tìm $x$.",
      "<b>Khi biết tỉ số và tích</b> ($\\frac{x}{2} = \\frac{y}{5}$, $xy = 160$): đặt $\\frac{x}{2} = \\frac{y}{5} = k$, suy ra $x = 2k$, $y = 5k$, thay vào điều kiện để tìm $k$.",
      "<b>Lỗi hay gặp:</b> nhân \"thẳng\" thay vì nhân chéo ($ab = cd$); lập tỉ lệ thức đảo ngược thứ tự ($\\frac{a}{b} = \\frac{d}{c}$); quên đổi số thập phân trước khi so sánh hai tỉ số; với $x^2 = 36$ quên nghiệm âm."
    ],

    examples: [
      {
        q: "Hai tỉ số $14 : 21$ và $0{,}6 : 0{,}9$ có lập thành một tỉ lệ thức không?",
        solution: "$14 : 21 = \\frac{14}{21} = \\frac{2}{3}$; $\\ 0{,}6 : 0{,}9 = \\frac{6}{9} = \\frac{2}{3}$.<br>" +
          "Hai tỉ số cùng bằng $\\frac{2}{3}$ nên lập thành tỉ lệ thức $14 : 21 = 0{,}6 : 0{,}9$.<br>" +
          "(Kiểm tra bằng tích chéo: $14 \\cdot 0{,}9 = 12{,}6$ và $21 \\cdot 0{,}6 = 12{,}6$.)"
      },
      {
        q: "Tìm $x$, biết $\\frac{x}{12} = \\frac{-5}{8}$.",
        solution: "Theo tính chất tỉ lệ thức: $8x = 12 \\cdot (-5) = -60$.<br>" +
          "Suy ra $x = \\frac{-60}{8} = -7{,}5$."
      },
      {
        q: "Lập tất cả các tỉ lệ thức có thể được từ đẳng thức $(-6) \\cdot 10 = 4 \\cdot (-15)$.",
        solution: "Hai vế cùng bằng $-60$. Đặt $a = -6$, $d = 10$, $b = 4$, $c = -15$ (vì $ad = bc$):<br>" +
          "$$\\frac{-6}{4} = \\frac{-15}{10};\\quad \\frac{-6}{-15} = \\frac{4}{10};\\quad \\frac{10}{4} = \\frac{-15}{-6};\\quad \\frac{10}{-15} = \\frac{4}{-6}.$$"
      },
      {
        q: "Ép $6$ kg cam được $2{,}4$ lít nước cam. Hỏi ép $15$ kg cam cùng loại thì được bao nhiêu lít nước cam?",
        solution: "Gọi $x$ (lít) là lượng nước cam ép được từ $15$ kg cam.<br>" +
          "Tỉ số giữa khối lượng cam và lượng nước cam không đổi, nên $\\frac{6}{2{,}4} = \\frac{15}{x}$.<br>" +
          "Suy ra $x = \\frac{2{,}4 \\cdot 15}{6} = 6$ (lít). Vậy ép được $6$ lít nước cam."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.5 – Nhận biết tỉ lệ thức",
            q: "Đẳng thức nào sau đây là một tỉ lệ thức đúng?",
            options: ["$\\frac{2}{5} = \\frac{6}{15}$", "$\\frac{3}{4} = \\frac{9}{16}$", "$\\frac{2}{7} = \\frac{4}{21}$", "$\\frac{5}{6} = \\frac{10}{18}$"],
            answer: 0,
            explain: "$\\frac{6}{15} = \\frac{2}{5}$ nên $\\frac{2}{5} = \\frac{6}{15}$ là tỉ lệ thức. Các đẳng thức còn lại sai vì hai tích chéo khác nhau, ví dụ $3 \\cdot 16 = 48 \\ne 4 \\cdot 9 = 36$."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.6 – Tính chất của tỉ lệ thức",
            q: "Nếu $\\frac{a}{b} = \\frac{c}{d}$ thì",
            options: ["$ab = cd$", "$ad = bc$", "$ac = bd$", "$a + d = b + c$"],
            answer: 1,
            explain: "Tính chất cơ bản (tích chéo): từ $\\frac{a}{b} = \\frac{c}{d}$ suy ra $ad = bc$."
          },
          {
            id: "d1q3", level: "de", source: "SGK Bài 20 – BT 6.1",
            q: "Tỉ số $\\frac{3}{4} : \\frac{9}{8}$ viết thành tỉ số giữa hai số nguyên (tối giản) là",
            options: ["$3 : 2$", "$27 : 32$", "$2 : 3$", "$1 : 3$"],
            answer: 2,
            explain: "$\\frac{3}{4} : \\frac{9}{8} = \\frac{3}{4} \\cdot \\frac{8}{9} = \\frac{24}{36} = \\frac{2}{3}$, tức là $2 : 3$. ($27 : 32$ là kết quả khi nhân nhầm $\\frac{3}{4} \\cdot \\frac{9}{8}$.)"
          },
          {
            id: "d1q4", level: "de", source: "SGK Bài 20 – BT 6.3a",
            q: "Giá trị của $x$ trong tỉ lệ thức $\\frac{x}{8} = \\frac{-3}{4}$ là",
            options: ["$6$", "$-\\frac{32}{3}$", "$-\\frac{3}{2}$", "$-6$"],
            answer: 3,
            explain: "$x = \\frac{8 \\cdot (-3)}{4} = \\frac{-24}{4} = -6$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK tr.5 – Luyện tập 1",
            q: "Tỉ số nào sau đây lập được một tỉ lệ thức với tỉ số $6 : 15$?",
            options: ["$0{,}4 : 1$", "$1{,}5 : 6$", "$\\frac{2}{3} : \\frac{3}{5}$", "$15 : 6$"],
            answer: 0,
            explain: "$6 : 15 = \\frac{2}{5}$ và $0{,}4 : 1 = \\frac{4}{10} = \\frac{2}{5}$. Các tỉ số khác: $1{,}5 : 6 = \\frac{1}{4}$; $\\frac{2}{3} : \\frac{3}{5} = \\frac{10}{9}$; $15 : 6 = \\frac{5}{2}$."
          },
          {
            id: "d1q6", level: "vua", source: "SGK Bài 20 – BT 6.3b",
            q: "Giá trị của $x$ trong tỉ lệ thức $\\frac{7}{x} = \\frac{21}{-15}$ là",
            options: ["$5$", "$-5$", "$-45$", "$-\\frac{9}{5}$"],
            answer: 1,
            explain: "Nhân chéo: $21x = 7 \\cdot (-15) = -105$, suy ra $x = \\frac{-105}{21} = -5$."
          },
          {
            id: "d1q7", level: "vua", source: "SGK tr.6 – Luyện tập 2",
            q: "Từ đẳng thức $4 \\cdot 15 = 6 \\cdot 10$, tỉ lệ thức nào sau đây <b>không</b> suy ra được?",
            options: ["$\\frac{4}{10} = \\frac{6}{15}$", "$\\frac{15}{6} = \\frac{10}{4}$", "$\\frac{4}{6} = \\frac{15}{10}$", "$\\frac{4}{6} = \\frac{10}{15}$"],
            answer: 2,
            explain: "Kiểm tra tích chéo của $\\frac{4}{6} = \\frac{15}{10}$: $4 \\cdot 10 = 40 \\ne 6 \\cdot 15 = 90$, nên sai. Ba tỉ lệ thức còn lại đều có tích chéo là $4 \\cdot 15$ và $6 \\cdot 10$."
          },
          {
            id: "d1q8", level: "vua", source: "SGK Bài 20 – BT 6.5",
            q: "Để pha nước muối sinh lí, cứ $4$ lít nước tinh khiết thì pha với $36$ g muối. Nếu có $54$ g muối thì cần pha với bao nhiêu lít nước tinh khiết?",
            options: ["$4{,}5$ lít", "$8$ lít", "$9$ lít", "$6$ lít"],
            answer: 3,
            explain: "Gọi $x$ là số lít nước cần dùng: $\\frac{4}{36} = \\frac{x}{54}$, suy ra $x = \\frac{4 \\cdot 54}{36} = 6$ (lít)."
          },
          {
            id: "d1q9", level: "kho", source: "SGK tr.6 – Vận dụng 1",
            q: "Một sân bóng hình chữ nhật dài $100$ m, rộng $64$ m. Bạn Minh vẽ mô phỏng sân bằng hình chữ nhật dài $25$ cm. Để đúng tỉ lệ thực tế, chiều rộng hình vẽ phải là",
            options: ["$16$ cm", "$20$ cm", "$12{,}8$ cm", "$15$ cm"],
            answer: 0,
            explain: "Cần $\\frac{100}{64} = \\frac{25}{x}$, suy ra $x = \\frac{64 \\cdot 25}{100} = 16$ (cm)."
          },
          {
            id: "d1q10", level: "kho", source: "SBT Bài 20 – BT 6.4",
            q: "Tỉ lệ thức nào sau đây lập được từ bốn số $2;\\ 3;\\ 6;\\ 9$?",
            options: ["$\\frac{2}{3} = \\frac{9}{6}$", "$\\frac{2}{6} = \\frac{3}{9}$", "$\\frac{2}{9} = \\frac{3}{6}$", "$\\frac{3}{2} = \\frac{6}{9}$"],
            answer: 1,
            explain: "Ta có $2 \\cdot 9 = 3 \\cdot 6 = 18$ nên $\\frac{2}{6} = \\frac{3}{9}$ (cùng bằng $\\frac{1}{3}$). Các phương án khác có tích chéo $12$ và $27$, không bằng nhau."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK Bài 20 – BT 6.3", maxPoints: 1.5,
            q: "Tìm $x$ trong các tỉ lệ thức sau:<br>a) $\\frac{x}{10} = \\frac{-6}{4}$;<br>b) $\\frac{9}{x} = \\frac{-27}{12}$.",
            modelAnswer: "a) Từ $\\frac{x}{10} = \\frac{-6}{4}$ suy ra $4x = 10 \\cdot (-6) = -60$, nên $x = \\frac{-60}{4} = -15$.<br>" +
              "b) Từ $\\frac{9}{x} = \\frac{-27}{12}$ suy ra $-27x = 9 \\cdot 12 = 108$, nên $x = \\frac{108}{-27} = -4$.",
            rubric: [
              { pts: 0.75, text: "Câu a: nhân chéo đúng và tìm được $x = -15$." },
              { pts: 0.75, text: "Câu b: nhân chéo đúng và tìm được $x = -4$." }
            ]
          },
          {
            id: "d1e2", level: "vua", source: "SGK tr.7 – Vận dụng 2", maxPoints: 1.5,
            q: "Để gói $8$ chiếc bánh chưng, bà Hoa cần $3{,}2$ kg gạo nếp. Hỏi muốn gói $30$ chiếc bánh chưng cùng loại thì bà cần bao nhiêu kilôgam gạo nếp?",
            modelAnswer: "Gọi $x$ (kg) là lượng gạo nếp cần để gói $30$ chiếc bánh ($x > 0$).<br>" +
              "Tỉ số giữa số bánh và lượng gạo không đổi nên ta có tỉ lệ thức $\\frac{8}{3{,}2} = \\frac{30}{x}$.<br>" +
              "Suy ra $x = \\frac{3{,}2 \\cdot 30}{8} = \\frac{96}{8} = 12$ (kg).<br>" +
              "Vậy bà cần $12$ kg gạo nếp.",
            rubric: [
              { pts: 0.5, text: "Gọi ẩn và lập đúng tỉ lệ thức $\\frac{8}{3{,}2} = \\frac{30}{x}$ (hoặc tương đương)." },
              { pts: 0.75, text: "Tính đúng $x = 12$." },
              { pts: 0.25, text: "Kết luận đúng, có đơn vị." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK tr.5 – Chú ý",
            q: "Tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$ còn được viết dưới dạng",
            options: ["$a \\cdot b = c \\cdot d$", "$a : d = b : c$", "$a : b = c : d$", "$b : a = c : d$"],
            answer: 2,
            explain: "$\\frac{a}{b}$ chính là $a : b$, $\\frac{c}{d}$ là $c : d$, nên tỉ lệ thức viết được là $a : b = c : d$."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.5 – Ví dụ 1",
            q: "Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
            options: ["$3 : 5$ và $5 : 3$", "$2 : 7$ và $4 : 12$", "$10 : 4$ và $4 : 10$", "$12 : 18$ và $4 : 6$"],
            answer: 3,
            explain: "$12 : 18 = \\frac{2}{3}$ và $4 : 6 = \\frac{2}{3}$, nên $12 : 18 = 4 : 6$. Các cặp còn lại có hai tỉ số khác nhau."
          },
          {
            id: "d2q3", level: "de", source: "mới",
            q: "Giá trị của $x$ trong tỉ lệ thức $\\frac{x}{4} = \\frac{9}{6}$ là",
            options: ["$13{,}5$", "$6$", "$\\frac{8}{3}$", "$\\frac{3}{2}$"],
            answer: 1,
            explain: "$x = \\frac{4 \\cdot 9}{6} = \\frac{36}{6} = 6$."
          },
          {
            id: "d2q4", level: "de", source: "SGK Bài 20 – BT 6.1b",
            q: "Tỉ số $1{,}2 : 2{,}25$ viết thành tỉ số giữa hai số nguyên (tối giản) là",
            options: ["$8 : 15$", "$12 : 225$", "$15 : 8$", "$4 : 5$"],
            answer: 0,
            explain: "$1{,}2 : 2{,}25 = 120 : 225 = \\frac{120}{225} = \\frac{8}{15}$, tức $8 : 15$."
          },
          {
            id: "d2q5", level: "vua", source: "SBT Bài 20 – BT 6.1",
            q: "Tỉ số nào sau đây bằng tỉ số $0{,}36 : 0{,}48$?",
            options: ["$\\frac{4}{5} : \\frac{3}{5}$", "$18 : 27$", "$15 : 20$", "$0{,}9 : 1{,}5$"],
            answer: 2,
            explain: "$0{,}36 : 0{,}48 = \\frac{36}{48} = \\frac{3}{4}$ và $15 : 20 = \\frac{3}{4}$. Các tỉ số khác: $\\frac{4}{3}$; $\\frac{2}{3}$; $\\frac{3}{5}$."
          },
          {
            id: "d2q6", level: "vua", source: "SBT Bài 20 – BT 6.2b",
            q: "Giá trị của $x$ trong tỉ lệ thức $\\frac{6}{x} = \\frac{9}{-12}$ là",
            options: ["$8$", "$-18$", "$-4{,}5$", "$-8$"],
            answer: 3,
            explain: "Nhân chéo: $9x = 6 \\cdot (-12) = -72$, nên $x = -8$."
          },
          {
            id: "d2q7", level: "vua", source: "SGK Bài 20 – BT 6.4",
            q: "Từ đẳng thức $(-12) \\cdot 10 = 8 \\cdot (-15)$, ta lập được tỉ lệ thức nào sau đây?",
            options: ["$\\frac{-12}{10} = \\frac{8}{-15}$", "$\\frac{-12}{8} = \\frac{-15}{10}$", "$\\frac{10}{-12} = \\frac{8}{-15}$", "$\\frac{-15}{8} = \\frac{10}{-12}$"],
            answer: 1,
            explain: "Với $a = -12$, $d = 10$, $b = 8$, $c = -15$ (vì $ad = bc$) ta có $\\frac{a}{b} = \\frac{c}{d}$, tức $\\frac{-12}{8} = \\frac{-15}{10}$ (cùng bằng $-1{,}5$). Các phương án khác có tích chéo không bằng nhau."
          },
          {
            id: "d2q8", level: "vua", source: "SBT Bài 20 – BT 6.5",
            q: "Khi quang hợp, lá cây hấp thụ khí carbon dioxide và giải phóng khí oxygen theo tỉ lệ $11 : 8$. Nếu lá cây hấp thụ $33$ g carbon dioxide thì giải phóng bao nhiêu gam oxygen?",
            options: ["$24$ g", "$45{,}375$ g", "$16$ g", "$25$ g"],
            answer: 0,
            explain: "Gọi $x$ (g) là lượng oxygen: $\\frac{11}{8} = \\frac{33}{x}$, suy ra $x = \\frac{8 \\cdot 33}{11} = 24$ (g)."
          },
          {
            id: "d2q9", level: "kho", source: "SGK Bài 20 – BT 6.6",
            q: "Để cày xong một cánh đồng trong $10$ ngày cần $12$ máy cày. Muốn cày xong cánh đồng đó trong $8$ ngày thì cần bao nhiêu máy cày (năng suất các máy như nhau)?",
            options: ["$10$ máy", "$18$ máy", "$15$ máy", "$12$ máy"],
            answer: 2,
            explain: "Tổng công việc tính theo \"máy · ngày\" không đổi: $12 \\cdot 10 = x \\cdot 8$, suy ra tỉ lệ thức $\\frac{12}{x} = \\frac{8}{10}$ và $x = \\frac{12 \\cdot 10}{8} = 15$ (máy). Lưu ý: số ngày ít đi thì số máy phải nhiều lên."
          },
          {
            id: "d2q10", level: "kho", source: "SBT Bài 20 – BT 6.4",
            q: "Từ bộ bốn số nào sau đây lập được một tỉ lệ thức?",
            options: ["$3;\\ 4;\\ 6;\\ 9$", "$1;\\ 2;\\ 3;\\ 5$", "$2;\\ 4;\\ 5;\\ 9$", "$2;\\ 5;\\ 8;\\ 20$"],
            answer: 3,
            explain: "Cần tách 4 số thành hai cặp có tích bằng nhau. Ta có $2 \\cdot 20 = 5 \\cdot 8 = 40$, nên lập được, ví dụ $\\frac{2}{5} = \\frac{8}{20}$. Các bộ khác không có hai cặp nào cùng tích (ví dụ $3 \\cdot 9 = 27$, $4 \\cdot 6 = 24$)."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SGK tr.6 – Luyện tập 2", maxPoints: 1.5,
            q: "Lập tất cả các tỉ lệ thức có thể được từ đẳng thức $0{,}4 \\cdot 7{,}5 = 1{,}5 \\cdot 2$.",
            modelAnswer: "Hai vế cùng bằng $3$. Đặt $a = 0{,}4$, $d = 7{,}5$, $b = 1{,}5$, $c = 2$ (có $ad = bc$ và các số khác 0), ta lập được bốn tỉ lệ thức:<br>" +
              "$$\\frac{0{,}4}{1{,}5} = \\frac{2}{7{,}5};\\quad \\frac{0{,}4}{2} = \\frac{1{,}5}{7{,}5};\\quad \\frac{7{,}5}{1{,}5} = \\frac{2}{0{,}4};\\quad \\frac{7{,}5}{2} = \\frac{1{,}5}{0{,}4}.$$",
            rubric: [
              { pts: 0.3, text: "Nêu được $ad = bc$ và các số khác 0 (hoặc cách lập đúng)." },
              { pts: 1.2, text: "Viết đúng mỗi tỉ lệ thức được $0{,}3$ điểm (4 tỉ lệ thức)." }
            ]
          },
          {
            id: "d2e2", level: "vua", source: "SBT Bài 20 – BT 6.6", maxPoints: 1.5,
            q: "Một xưởng có $15$ máy đóng gói, mỗi ngày đóng gói được $450$ sản phẩm. Để mỗi ngày đóng gói được $630$ sản phẩm thì xưởng cần đầu tư thêm bao nhiêu máy? (Năng suất các máy như nhau.)",
            modelAnswer: "Gọi $x$ là số máy cần có để đóng gói $630$ sản phẩm mỗi ngày.<br>" +
              "Số sản phẩm tỉ lệ với số máy nên $\\frac{15}{450} = \\frac{x}{630}$.<br>" +
              "Suy ra $x = \\frac{15 \\cdot 630}{450} = 21$ (máy).<br>" +
              "Số máy cần đầu tư thêm: $21 - 15 = 6$ (máy).",
            rubric: [
              { pts: 0.5, text: "Lập đúng tỉ lệ thức $\\frac{15}{450} = \\frac{x}{630}$ (hoặc tương đương)." },
              { pts: 0.5, text: "Tính đúng $x = 21$ máy." },
              { pts: 0.5, text: "Trả lời đúng: cần thêm $6$ máy." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.5 – HĐ1",
            q: "Đẳng thức nào sau đây là một tỉ lệ thức đúng?",
            options: ["$\\frac{3}{5} = \\frac{5}{3}$", "$\\frac{4}{10} = \\frac{0{,}6}{1{,}5}$", "$\\frac{1{,}2}{3} = \\frac{3}{1{,}2}$", "$\\frac{2}{3} = \\frac{3}{4}$"],
            answer: 1,
            explain: "$\\frac{4}{10} = 0{,}4$ và $\\frac{0{,}6}{1{,}5} = \\frac{6}{15} = 0{,}4$, nên đẳng thức đúng. (Tích chéo: $4 \\cdot 1{,}5 = 6 = 10 \\cdot 0{,}6$.)"
          },
          {
            id: "d3q2", level: "de", source: "SGK tr.7 – Em có biết",
            q: "Cho $\\frac{a}{b} = \\frac{c}{d}$ với $a, b, c, d \\ne 0$. Tỉ lệ thức nào sau đây cũng đúng?",
            options: ["$\\frac{a}{c} = \\frac{b}{d}$", "$\\frac{a}{d} = \\frac{b}{c}$", "$\\frac{b}{a} = \\frac{c}{d}$", "$\\frac{a}{b} = \\frac{d}{c}$"],
            answer: 0,
            explain: "Đổi chỗ $b$ với $c$ trong $\\frac{a}{b} = \\frac{c}{d}$ ta được $\\frac{a}{c} = \\frac{b}{d}$ (vẫn có tích chéo $ad = bc$)."
          },
          {
            id: "d3q3", level: "de", source: "SGK Bài 20 – BT 6.1c",
            q: "Tỉ số $\\frac{-3}{4} : 0{,}5$ viết thành tỉ số giữa hai số nguyên (tối giản) là",
            options: ["$3 : 2$", "$-3 : 8$", "$-2 : 3$", "$-3 : 2$"],
            answer: 3,
            explain: "$\\frac{-3}{4} : 0{,}5 = \\frac{-3}{4} : \\frac{1}{2} = \\frac{-3}{4} \\cdot 2 = \\frac{-3}{2}$, tức $-3 : 2$."
          },
          {
            id: "d3q4", level: "de", source: "SBT Bài 20 – BT 6.2a",
            q: "Giá trị của $x$ trong tỉ lệ thức $\\frac{x}{4} = \\frac{-3}{6}$ là",
            options: ["$2$", "$-8$", "$-2$", "$-4{,}5$"],
            answer: 2,
            explain: "$x = \\frac{4 \\cdot (-3)}{6} = \\frac{-12}{6} = -2$."
          },
          {
            id: "d3q5", level: "vua", source: "SGK tr.5 – Luyện tập 1",
            q: "Tỉ số nào sau đây lập được một tỉ lệ thức với tỉ số $\\frac{2}{3} : \\frac{4}{9}$?",
            options: ["$8 : 12$", "$15 : 10$", "$2{,}5 : 1{,}5$", "$9 : 4$"],
            answer: 1,
            explain: "$\\frac{2}{3} : \\frac{4}{9} = \\frac{2}{3} \\cdot \\frac{9}{4} = \\frac{3}{2}$ và $15 : 10 = \\frac{3}{2}$. Các tỉ số khác bằng $\\frac{2}{3}$; $\\frac{5}{3}$; $\\frac{9}{4}$."
          },
          {
            id: "d3q6", level: "vua", source: "SBT Bài 20 – BT 6.2c",
            q: "Giá trị của $x$ trong tỉ lệ thức $\\frac{x}{5} = \\frac{1{,}8}{2{,}4}$ là",
            options: ["$3{,}75$", "$\\frac{20}{3}$", "$7{,}5$", "$4$"],
            answer: 0,
            explain: "$\\frac{1{,}8}{2{,}4} = \\frac{18}{24} = \\frac{3}{4}$, nên $x = \\frac{5 \\cdot 3}{4} = 3{,}75$."
          },
          {
            id: "d3q7", level: "vua", source: "SBT Bài 20 – BT 6.3",
            q: "Từ đẳng thức $3 \\cdot (-14) = 6 \\cdot (-7)$, ta lập được tỉ lệ thức nào sau đây?",
            options: ["$\\frac{3}{-14} = \\frac{6}{-7}$", "$\\frac{3}{6} = \\frac{-14}{-7}$", "$\\frac{-14}{3} = \\frac{6}{-7}$", "$\\frac{3}{6} = \\frac{-7}{-14}$"],
            answer: 3,
            explain: "Với $a = 3$, $d = -14$, $b = 6$, $c = -7$ ta có $\\frac{a}{b} = \\frac{c}{d}$, tức $\\frac{3}{6} = \\frac{-7}{-14}$ (cùng bằng $\\frac{1}{2}$). Các phương án khác có tích chéo khác nhau."
          },
          {
            id: "d3q8", level: "vua", source: "SGK tr.6 – Ví dụ 2",
            q: "Tỉ số giữa chiều rộng và chiều dài của quốc kì Việt Nam luôn bằng $2 : 3$. Một lá cờ có chiều rộng $18$ cm thì chiều dài là",
            options: ["$12$ cm", "$36$ cm", "$27$ cm", "$24$ cm"],
            answer: 2,
            explain: "Gọi chiều dài là $x$ (cm): $\\frac{18}{x} = \\frac{2}{3}$, suy ra $x = \\frac{18 \\cdot 3}{2} = 27$ (cm)."
          },
          {
            id: "d3q9", level: "kho", source: "SGK tr.6 – Vận dụng 1",
            q: "Một mảnh vườn hình chữ nhật dài $120$ m, rộng $75$ m. Hình vẽ nào sau đây (dài × rộng) mô phỏng mảnh vườn <b>đúng tỉ lệ</b> thực tế?",
            options: ["$24$ cm × $15$ cm", "$24$ cm × $16$ cm", "$20$ cm × $15$ cm", "$30$ cm × $20$ cm"],
            answer: 0,
            explain: "Tỉ số dài : rộng của vườn là $\\frac{120}{75} = \\frac{8}{5}$. Chỉ có $\\frac{24}{15} = \\frac{8}{5}$; các hình khác có tỉ số $\\frac{3}{2}$, $\\frac{4}{3}$, $\\frac{3}{2}$."
          },
          {
            id: "d3q10", level: "kho", source: "mới",
            q: "Giá trị của $x$ thỏa mãn $\\frac{x - 2}{5} = \\frac{-6}{10}$ là",
            options: ["$-5$", "$-1$", "$1$", "$5$"],
            answer: 1,
            explain: "Nhân chéo: $10(x - 2) = 5 \\cdot (-6) = -30$, nên $x - 2 = -3$, suy ra $x = -1$."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK Bài 20 – BT 6.2", maxPoints: 1.5,
            q: "Tìm các tỉ số bằng nhau trong các tỉ số sau rồi lập tỉ lệ thức:<br>$$14 : 35;\\qquad \\frac{3}{4} : \\frac{15}{8};\\qquad 1{,}6 : 4{,}8.$$",
            modelAnswer: "$14 : 35 = \\frac{14}{35} = \\frac{2}{5}$.<br>" +
              "$\\frac{3}{4} : \\frac{15}{8} = \\frac{3}{4} \\cdot \\frac{8}{15} = \\frac{24}{60} = \\frac{2}{5}$.<br>" +
              "$1{,}6 : 4{,}8 = \\frac{16}{48} = \\frac{1}{3}$.<br>" +
              "Vậy hai tỉ số bằng nhau là $14 : 35$ và $\\frac{3}{4} : \\frac{15}{8}$; ta có tỉ lệ thức $14 : 35 = \\frac{3}{4} : \\frac{15}{8}$.",
            rubric: [
              { pts: 1, text: "Rút gọn đúng ba tỉ số ($\\frac{2}{5}$; $\\frac{2}{5}$; $\\frac{1}{3}$)." },
              { pts: 0.5, text: "Lập đúng tỉ lệ thức $14 : 35 = \\frac{3}{4} : \\frac{15}{8}$." }
            ]
          },
          {
            id: "d3e2", level: "vua", source: "SGK Bài 20 – BT 6.5 (biến đổi)", maxPoints: 1.5,
            q: "Để ngâm mơ, cứ $6$ kg quả mơ cần $4$ kg đường. Hỏi muốn ngâm $15$ kg mơ theo đúng tỉ lệ đó thì cần bao nhiêu kilôgam đường?",
            modelAnswer: "Gọi $x$ (kg) là lượng đường cần dùng ($x > 0$).<br>" +
              "Tỉ số giữa lượng mơ và lượng đường không đổi nên $\\frac{6}{4} = \\frac{15}{x}$.<br>" +
              "Suy ra $x = \\frac{4 \\cdot 15}{6} = 10$ (kg).<br>" +
              "Vậy cần $10$ kg đường.",
            rubric: [
              { pts: 0.5, text: "Lập đúng tỉ lệ thức $\\frac{6}{4} = \\frac{15}{x}$ (hoặc tương đương)." },
              { pts: 0.75, text: "Tính đúng $x = 10$." },
              { pts: 0.25, text: "Kết luận đúng, có đơn vị." }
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
            q: "Tìm $x$, biết $\\frac{x}{-3} = \\frac{-12}{x}$.",
            options: ["$x = 6$", "$x = -6$", "$x = 6$ hoặc $x = -6$", "$x = 4$"],
            answer: 2,
            explain: "Nhân chéo: $x \\cdot x = (-3) \\cdot (-12) = 36$, tức $x^2 = 36$. Có hai số thỏa mãn: $x = 6$ hoặc $x = -6$ (đều khác 0)."
          },
          {
            id: "d4q2", level: "vua", source: "mới",
            q: "Cho $\\frac{x}{y} = \\frac{3}{5}$ ($y \\ne 0$). Giá trị của $\\frac{x + y}{y}$ là",
            options: ["$\\frac{8}{5}$", "$\\frac{3}{5}$", "$\\frac{8}{3}$", "$\\frac{3}{8}$"],
            answer: 0,
            explain: "$\\frac{x + y}{y} = \\frac{x}{y} + 1 = \\frac{3}{5} + 1 = \\frac{8}{5}$."
          },
          {
            id: "d4q3", level: "vua", source: "SBT Bài 20 – BT 6.2",
            q: "Giá trị của $x$ trong tỉ lệ thức $0{,}5 : x = 1{,}25 : 3$ là",
            options: ["$7{,}5$", "$1{,}5$", "$0{,}12$", "$1{,}2$"],
            answer: 3,
            explain: "Tích chéo: $1{,}25 \\cdot x = 0{,}5 \\cdot 3 = 1{,}5$, nên $x = 1{,}5 : 1{,}25 = 1{,}2$."
          },
          {
            id: "d4q4", level: "kho", source: "SBT Bài 20 – BT 6.7",
            q: "Một hình chữ nhật có tỉ số hai cạnh là $3 : 4$ và diện tích $108$ cm². Độ dài hai cạnh là",
            options: ["$6$ cm và $8$ cm", "$9$ cm và $12$ cm", "$12$ cm và $16$ cm", "$27$ cm và $36$ cm"],
            answer: 1,
            explain: "Đặt $\\frac{x}{3} = \\frac{y}{4} = k$ ($k > 0$), suy ra $x = 3k$, $y = 4k$. Khi đó $3k \\cdot 4k = 12k^2 = 108$, $k^2 = 9$, $k = 3$. Vậy hai cạnh là $9$ cm và $12$ cm."
          },
          {
            id: "d4q5", level: "kho", source: "mới",
            q: "Giá trị của $x$ thỏa mãn $\\frac{x + 3}{x - 2} = \\frac{3}{2}$ là",
            options: ["$0$", "$-12$", "$12$", "$6$"],
            answer: 2,
            explain: "Nhân chéo: $2(x + 3) = 3(x - 2)$, tức $2x + 6 = 3x - 6$, suy ra $x = 12$. Thử lại: $\\frac{15}{10} = \\frac{3}{2}$."
          },
          {
            id: "d4q6", level: "kho", source: "SBT Bài 20 – BT 6.7",
            q: "Cho hai số dương $x, y$ thỏa mãn $\\frac{x}{4} = \\frac{y}{7}$ và $xy = 112$. Giá trị của $x + y$ là",
            options: ["$22$", "$11$", "$33$", "$44$"],
            answer: 0,
            explain: "Đặt $\\frac{x}{4} = \\frac{y}{7} = k$ ($k > 0$): $x = 4k$, $y = 7k$, $28k^2 = 112$, $k^2 = 4$, $k = 2$. Vậy $x = 8$, $y = 14$, $x + y = 22$."
          },
          {
            id: "d4q7", level: "kho", source: "SBT Bài 20 – BT 6.8",
            q: "Cho tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$ (giả sử mọi mẫu số xuất hiện đều khác 0). Tỉ lệ thức nào sau đây <b>luôn</b> đúng?",
            options: ["$\\frac{a + 1}{b + 1} = \\frac{c}{d}$", "$\\frac{a + c}{b - d} = \\frac{a}{b}$", "$\\frac{a^2}{b} = \\frac{c^2}{d}$", "$\\frac{3a + c}{3b + d} = \\frac{c}{d}$"],
            answer: 3,
            explain: "Đặt $\\frac{a}{b} = \\frac{c}{d} = k$ thì $a = kb$, $c = kd$. Khi đó $\\frac{3a + c}{3b + d} = \\frac{3kb + kd}{3b + d} = \\frac{k(3b + d)}{3b + d} = k = \\frac{c}{d}$. Các phương án khác sai, ví dụ với $\\frac{2}{3} = \\frac{4}{6}$: $\\frac{2+1}{3+1} = \\frac{3}{4} \\ne \\frac{2}{3}$."
          },
          {
            id: "d4q8", level: "kho", source: "SBT Bài 20 – BT 6.6",
            q: "Một xưởng có $12$ máy dệt, mỗi ngày dệt được $300$ m vải. Để mỗi ngày dệt được $425$ m vải thì cần thêm bao nhiêu máy (năng suất các máy như nhau)?",
            options: ["$17$ máy", "$5$ máy", "$4$ máy", "$6$ máy"],
            answer: 1,
            explain: "Gọi $x$ là số máy cần có: $\\frac{12}{300} = \\frac{x}{425}$, nên $x = \\frac{12 \\cdot 425}{300} = 17$. Cần thêm $17 - 12 = 5$ máy."
          },
          {
            id: "d4q9", level: "kho", source: "SGK Bài 20 – BT 6.6",
            q: "Một đội $15$ công nhân làm xong một công việc trong $8$ ngày. Muốn làm xong công việc đó trong $6$ ngày thì cần bổ sung thêm bao nhiêu công nhân (năng suất mỗi người như nhau)?",
            options: ["$5$ người", "$20$ người", "$4$ người", "$9$ người"],
            answer: 0,
            explain: "Số \"người · ngày\" không đổi: $15 \\cdot 8 = x \\cdot 6$, tức $\\frac{15}{x} = \\frac{6}{8}$, nên $x = 20$ người. Cần bổ sung $20 - 15 = 5$ người."
          },
          {
            id: "d4q10", level: "kho", source: "SBT Bài 20 – BT 6.7 (biến đổi)",
            q: "Cho $\\frac{x}{5} = \\frac{y}{3}$ và $x - y = 8$. Giá trị của $x$ là",
            options: ["$12$", "$4$", "$20$", "$40$"],
            answer: 2,
            explain: "Đặt $\\frac{x}{5} = \\frac{y}{3} = k$: $x = 5k$, $y = 3k$, nên $x - y = 2k = 8$, $k = 4$. Vậy $x = 20$ (và $y = 12$)."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 20 – BT 6.7", maxPoints: 1.5,
            q: "Một mảnh đất hình chữ nhật có tỉ số giữa chiều rộng và chiều dài là $3 : 5$, diện tích là $240$ m². Tính chiều rộng, chiều dài và chu vi của mảnh đất.",
            modelAnswer: "Gọi $x, y$ (m) lần lượt là chiều rộng và chiều dài ($x, y > 0$). Ta có $\\frac{x}{3} = \\frac{y}{5}$ và $xy = 240$.<br>" +
              "Đặt $\\frac{x}{3} = \\frac{y}{5} = k$ ($k > 0$), suy ra $x = 3k$, $y = 5k$.<br>" +
              "Khi đó $3k \\cdot 5k = 240$, tức $15k^2 = 240$, $k^2 = 16$, nên $k = 4$.<br>" +
              "Do đó $x = 12$ (m), $y = 20$ (m). Chu vi: $2 \\cdot (12 + 20) = 64$ (m).",
            rubric: [
              { pts: 0.5, text: "Gọi ẩn, lập được $\\frac{x}{3} = \\frac{y}{5}$ và $xy = 240$; đặt $k$, biểu diễn $x = 3k$, $y = 5k$." },
              { pts: 0.5, text: "Tìm đúng $k = 4$ (có lí do $k > 0$)." },
              { pts: 0.5, text: "Kết luận đúng chiều rộng $12$ m, chiều dài $20$ m, chu vi $64$ m." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 20 – BT 6.8", maxPoints: 1.5,
            q: "Cho tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$ (với $b \\ne 0$, $d \\ne 0$, $b \\ne -2d$). Chứng tỏ rằng $\\frac{a + 2c}{b + 2d} = \\frac{a}{b}$.",
            modelAnswer: "Đặt $\\frac{a}{b} = \\frac{c}{d} = k$. Suy ra $a = kb$ và $c = kd$.<br>" +
              "Khi đó $a + 2c = kb + 2kd = k(b + 2d)$.<br>" +
              "Vì $b + 2d \\ne 0$ nên $\\frac{a + 2c}{b + 2d} = \\frac{k(b + 2d)}{b + 2d} = k = \\frac{a}{b}$.<br>" +
              "(Cách khác: từ $ad = bc$ ta có $a(b + 2d) = ab + 2ad = ab + 2bc = b(a + 2c)$, nên $\\frac{a + 2c}{b + 2d} = \\frac{a}{b}$.)",
            rubric: [
              { pts: 0.5, text: "Đặt $k$ và viết được $a = kb$, $c = kd$ (hoặc dùng $ad = bc$)." },
              { pts: 0.5, text: "Biến đổi đúng $a + 2c = k(b + 2d)$ (hoặc $a(b + 2d) = b(a + 2c)$)." },
              { pts: 0.5, text: "Kết luận đúng, có nêu điều kiện $b + 2d \\ne 0$." }
            ]
          }
        ]
      }
    ]
  });
})();
