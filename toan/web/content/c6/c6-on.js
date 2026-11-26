registerLesson({
  id: "c6-on",
  chapter: 6,
  kind: "review",
  title: "Ôn tập chương VI",
  sgkPages: [4, 21],
  sbtPages: [16, 18],
  objectives: [
    "Hệ thống lại khái niệm và tính chất của tỉ lệ thức; tìm thành phần chưa biết của tỉ lệ thức",
    "Vận dụng tính chất của dãy tỉ số bằng nhau để tìm các số khi biết tổng, hiệu hoặc một biểu thức của chúng",
    "Nhận biết hai đại lượng tỉ lệ thuận, tỉ lệ nghịch; tìm hệ số tỉ lệ và các giá trị tương ứng",
    "Giải các bài toán thực tế về đại lượng tỉ lệ thuận, tỉ lệ nghịch"
  ],

  theory: [
    {
      heading: "1. Tỉ lệ thức (Bài 20)",
      html: "<ul>" +
        "<li><b>Tỉ lệ thức</b> là đẳng thức của hai tỉ số: $\\frac{a}{b} = \\frac{c}{d}$ (hay $a : b = c : d$). Các số $a, d$ là <b>ngoại tỉ</b>; $b, c$ là <b>trung tỉ</b>.</li>" +
        "<li><b>Tính chất 1</b>: Nếu $\\frac{a}{b} = \\frac{c}{d}$ thì $ad = bc$ (tích ngoại tỉ bằng tích trung tỉ).</li>" +
        "<li><b>Tính chất 2</b>: Nếu $ad = bc$ (với $a, b, c, d \\ne 0$) thì ta lập được bốn tỉ lệ thức: $\\frac{a}{b} = \\frac{c}{d}$; $\\ \\frac{a}{c} = \\frac{b}{d}$; $\\ \\frac{d}{b} = \\frac{c}{a}$; $\\ \\frac{d}{c} = \\frac{b}{a}$.</li>" +
        "<li><b>Tìm thành phần chưa biết</b>: từ $\\frac{x}{b} = \\frac{c}{d}$ suy ra $x = \\frac{b \\cdot c}{d}$; từ $\\frac{a}{b} = \\frac{c}{x}$ suy ra $x = \\frac{b \\cdot c}{a}$.</li>" +
        "</ul>"
    },
    {
      heading: "2. Tính chất của dãy tỉ số bằng nhau (Bài 21)",
      html: "<ul>" +
        "<li>Từ $\\frac{a}{b} = \\frac{c}{d}$ suy ra $\\frac{a}{b} = \\frac{c}{d} = \\frac{a + c}{b + d} = \\frac{a - c}{b - d}$ (các mẫu khác $0$).</li>" +
        "<li>Mở rộng: $\\frac{a}{b} = \\frac{c}{d} = \\frac{e}{f} = \\frac{a + c + e}{b + d + f} = \\frac{a - c + e}{b - d + f}$ (các mẫu khác $0$). Dấu ở tử và ở mẫu phải <b>giống nhau</b>.</li>" +
        "<li>Có thể nhân tử và mẫu của một tỉ số với cùng một số trước khi cộng: $\\frac{x}{3} = \\frac{y}{5} = \\frac{2x}{6} = \\frac{2x + y}{6 + 5}$.</li>" +
        "<li>Khi nói $a, b, c$ <b>tỉ lệ với</b> $3; 4; 5$ ta viết $\\frac{a}{3} = \\frac{b}{4} = \\frac{c}{5}$ hoặc $a : b : c = 3 : 4 : 5$.</li>" +
        "</ul>"
    },
    {
      heading: "3. Đại lượng tỉ lệ thuận và tỉ lệ nghịch (Bài 22, Bài 23)",
      html: "<table>" +
        "<tr><th></th><th>Tỉ lệ thuận</th><th>Tỉ lệ nghịch</th></tr>" +
        "<tr><td>Định nghĩa</td><td>$y = kx$ ($k \\ne 0$): $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $k$</td><td>$y = \\frac{a}{x}$ hay $xy = a$ ($a \\ne 0$): $y$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $a$</td></tr>" +
        "<tr><td>Chiều ngược lại</td><td>$x$ tỉ lệ thuận với $y$ theo hệ số $\\frac{1}{k}$</td><td>$x$ tỉ lệ nghịch với $y$ cũng theo hệ số $a$</td></tr>" +
        "<tr><td>Tính chất 1</td><td>$\\frac{y_1}{x_1} = \\frac{y_2}{x_2} = \\frac{y_3}{x_3} = \\dots = k$</td><td>$x_1 y_1 = x_2 y_2 = x_3 y_3 = \\dots = a$</td></tr>" +
        "<tr><td>Tính chất 2</td><td>$\\frac{x_1}{x_2} = \\frac{y_1}{y_2}$ (tỉ số hai giá trị bằng nhau)</td><td>$\\frac{x_1}{x_2} = \\frac{y_2}{y_1}$ (tỉ số hai giá trị của đại lượng này bằng <b>nghịch đảo</b> tỉ số hai giá trị tương ứng của đại lượng kia)</td></tr>" +
        "<tr><td>Ví dụ</td><td>Số mét vải và số tiền (giá không đổi); quãng đường và thời gian (vận tốc không đổi)</td><td>Vận tốc và thời gian (quãng đường không đổi); số người và số ngày làm xong một công việc (năng suất như nhau)</td></tr>" +
        "</table>"
    },
    {
      heading: "4. Chia một số thành các phần tỉ lệ thuận / tỉ lệ nghịch",
      html: "<ul>" +
        "<li>Chia $S$ thành ba phần $x, y, z$ <b>tỉ lệ thuận</b> với $a, b, c$: $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c} = \\frac{S}{a + b + c}$.</li>" +
        "<li>Chia thành ba phần <b>tỉ lệ nghịch</b> với $a, b, c$ (tức $ax = by = cz$): viết thành $\\frac{x}{\\frac{1}{a}} = \\frac{y}{\\frac{1}{b}} = \\frac{z}{\\frac{1}{c}}$ rồi dùng tính chất dãy tỉ số bằng nhau.</li>" +
        "</ul>"
    }
  ],

  skills: [
    "<b>Nhận dạng tỉ lệ thuận hay tỉ lệ nghịch</b>: tự hỏi \"đại lượng này tăng gấp đôi thì đại lượng kia thế nào?\". Cùng tăng gấp đôi là tỉ lệ thuận; một cái tăng gấp đôi, cái kia giảm một nửa là tỉ lệ nghịch.",
    "<b>Kiểm tra bốn số có lập được tỉ lệ thức không</b>: tìm hai cặp số có tích bằng nhau. Ví dụ $0{,}2 \\cdot 1{,}2 = 0{,}3 \\cdot 0{,}8 = 0{,}24$ nên lập được bốn tỉ lệ thức.",
    "<b>Tìm $x$ trong tỉ lệ thức</b>: dùng \"nhân chéo\" $ad = bc$. Nếu $x$ nằm trong một biểu thức như $\\frac{x + 5}{4} = \\frac{-1}{2}$ thì tìm cả cụm $x + 5$ trước.",
    "<b>Bài toán tìm các số biết tổng / hiệu</b>: viết dãy tỉ số bằng nhau rồi chọn tử, mẫu sao cho tử đúng bằng biểu thức đề cho. Ví dụ biết $2x - 3y$ thì dùng $\\frac{2x}{2a} = \\frac{3y}{3b} = \\frac{2x - 3y}{2a - 3b}$.",
    "<b>Bài toán tỉ lệ nghịch nhiều đại lượng</b> (đội công nhân, máy cày…): số người $\\times$ số ngày $=$ hằng số. Đổi về dãy tỉ số $\\frac{x}{\\frac{1}{4}} = \\frac{y}{\\frac{1}{5}}$ hoặc gọi chung $4x = 5y = 6z = k$.",
    "<b>Lỗi hay gặp 1</b>: nhầm hệ số tỉ lệ khi đổi chiều. $y$ tỉ lệ thuận với $x$ theo hệ số $k$ thì $x$ tỉ lệ thuận với $y$ theo hệ số $\\frac{1}{k}$ (không phải $k$). Với tỉ lệ nghịch thì hệ số giữ nguyên.",
    "<b>Lỗi hay gặp 2</b>: dùng tính chất dãy tỉ số mà dấu ở tử và mẫu không khớp: $\\frac{a}{b} = \\frac{c}{d} = \\frac{a - c}{b + d}$ là <i>sai</i>.",
    "<b>Lỗi hay gặp 3</b>: chia theo tỉ lệ nghịch mà lại làm như tỉ lệ thuận. Ba đội làm xong trong $4; 5; 6$ ngày thì đội làm <i>ít</i> ngày nhất có <i>nhiều</i> người nhất.",
    "<b>Lỗi hay gặp 4</b>: quên kiểm tra lại kết quả. Tìm xong nên thay vào điều kiện của đề (tổng, hiệu, tích) để thử."
  ],

  examples: [
    {
      q: "Tìm ba số $x, y, z$, biết $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4}$ và $x + 2y - z = 12$.",
      solution: "Ta có $\\frac{x}{2} = \\frac{2y}{6} = \\frac{z}{4}$. Theo tính chất dãy tỉ số bằng nhau:<br>" +
        "$\\frac{x}{2} = \\frac{2y}{6} = \\frac{z}{4} = \\frac{x + 2y - z}{2 + 6 - 4} = \\frac{12}{4} = 3$.<br>" +
        "Suy ra $x = 2 \\cdot 3 = 6$; $\\ y = 3 \\cdot 3 = 9$; $\\ z = 4 \\cdot 3 = 12$.<br>" +
        "Thử lại: $6 + 18 - 12 = 12$ ✓."
    },
    {
      q: "Cho biết $y$ tỉ lệ nghịch với $x$, và khi $x = 2{,}5$ thì $y = -4$. Tìm hệ số tỉ lệ và tính $y$ khi $x = -5$.",
      solution: "Hệ số tỉ lệ: $a = xy = 2{,}5 \\cdot (-4) = -10$, nên $y = \\frac{-10}{x}$.<br>" +
        "Khi $x = -5$: $y = \\frac{-10}{-5} = 2$."
    },
    {
      q: "Ba đội máy cày cùng cày ba cánh đồng có diện tích như nhau. Đội I cày xong trong $3$ ngày, đội II trong $5$ ngày, đội III trong $6$ ngày. Đội I có nhiều hơn đội II là $4$ máy. Hỏi mỗi đội có bao nhiêu máy (năng suất các máy như nhau)?",
      solution: "Gọi số máy của ba đội là $x, y, z$; $x - y = 4$. Cùng một khối lượng công việc nên số máy và số ngày tỉ lệ nghịch: $3x = 5y = 6z$.<br>" +
        "Suy ra $\\frac{x}{\\frac{1}{3}} = \\frac{y}{\\frac{1}{5}} = \\frac{z}{\\frac{1}{6}} = \\frac{x - y}{\\frac{1}{3} - \\frac{1}{5}} = \\frac{4}{\\frac{2}{15}} = 30$.<br>" +
        "Vậy $x = 30 \\cdot \\frac{1}{3} = 10$; $\\ y = 30 \\cdot \\frac{1}{5} = 6$; $\\ z = 30 \\cdot \\frac{1}{6} = 5$.<br>" +
        "Thử lại: $3 \\cdot 10 = 5 \\cdot 6 = 6 \\cdot 5 = 30$ ✓ và $10 - 6 = 4$ ✓. Ba đội có lần lượt $10$, $6$, $5$ máy."
    }
  ],

  sets: [
    // ========================= ĐỀ 1 =========================
    { id: "d1", name: "Đề 1",
      mcq: [
        { id: "d1q1", level: "de", source: "SBT Ôn tập chương VI – câu 1",
          q: "Từ đẳng thức $2 \\cdot 15 = 5 \\cdot 6$, tỉ lệ thức nào sau đây là <b>sai</b>?",
          options: ["$\\frac{2}{5} = \\frac{6}{15}$", "$\\frac{2}{5} = \\frac{15}{6}$", "$\\frac{15}{5} = \\frac{6}{2}$", "$\\frac{2}{6} = \\frac{5}{15}$"],
          answer: 1,
          explain: "$\\frac{2}{5} = 0{,}4$ còn $\\frac{15}{6} = 2{,}5$ nên tỉ lệ thức này sai. Ba tỉ lệ thức còn lại đều có tích ngoại tỉ bằng tích trung tỉ: $2 \\cdot 15 = 5 \\cdot 6$." },
        { id: "d1q2", level: "de", source: "SBT Ôn tập chương VI – câu 5",
          q: "Hai đại lượng nào sau đây tỉ lệ thuận với nhau?",
          options: [
            "Số công nhân và thời gian hoàn thành một công việc (năng suất mỗi người như nhau)",
            "Vận tốc và thời gian đi hết một quãng đường cố định",
            "Số ki-lô-gam gạo mua được và số tiền phải trả (giá gạo không đổi)",
            "Chiều dài và chiều rộng của hình chữ nhật có diện tích $24\\ \\text{cm}^2$"
          ],
          answer: 2,
          explain: "Số tiền $=$ giá $\\cdot$ số kg nên số tiền tỉ lệ thuận với số kg gạo. Ba cặp còn lại có tích không đổi nên tỉ lệ nghịch." },
        { id: "d1q3", level: "de", source: "SGK tr.21 – BT 6.34",
          q: "Tìm $x$ trong tỉ lệ thức $\\frac{x}{2{,}5} = \\frac{10}{15}$.",
          options: ["$\\frac{5}{3}$", "$3{,}75$", "$\\frac{3}{5}$", "$6$"],
          answer: 0,
          explain: "$x = \\frac{2{,}5 \\cdot 10}{15} = \\frac{25}{15} = \\frac{5}{3}$." },
        { id: "d1q4", level: "de", source: "SBT Ôn tập chương VI – câu 3",
          q: "Cho $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $4$. Khi đó $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ:",
          options: ["$4$", "$-4$", "$-\\frac{1}{4}$", "$\\frac{1}{4}$"],
          answer: 3,
          explain: "$y = 4x$ nên $x = \\frac{1}{4}y$: hệ số tỉ lệ là $\\frac{1}{4}$." },
        { id: "d1q5", level: "vua", source: "mới",
          q: "Tìm hai số $x, y$, biết $\\frac{x}{3} = \\frac{y}{5}$ và $x + y = 32$.",
          options: ["$x = 20,\\ y = 12$", "$x = 12,\\ y = 20$", "$x = 6,\\ y = 10$", "$x = 15,\\ y = 17$"],
          answer: 1,
          explain: "$\\frac{x}{3} = \\frac{y}{5} = \\frac{x + y}{3 + 5} = \\frac{32}{8} = 4$ nên $x = 12$, $y = 20$." },
        { id: "d1q6", level: "vua", source: "mới",
          q: "Cho $y$ tỉ lệ nghịch với $x$, khi $x = 3$ thì $y = 8$. Khi $x = 6$ thì $y$ bằng:",
          options: ["$16$", "$24$", "$4$", "$2$"],
          answer: 2,
          explain: "Hệ số tỉ lệ $a = 3 \\cdot 8 = 24$. Khi $x = 6$: $y = \\frac{24}{6} = 4$." },
        { id: "d1q7", level: "vua", source: "mới",
          q: "Cho $y$ tỉ lệ thuận với $x$ và bảng giá trị:<br>" +
            "<table><tr><td>$x$</td><td>$2$</td><td>$5$</td><td>?</td></tr>" +
            "<tr><td>$y$</td><td>$-6$</td><td>?</td><td>$12$</td></tr></table>" +
            "Hai số cần điền vào dấu \"?\" (theo thứ tự ô của $y$ rồi ô của $x$) là:",
          options: ["$-15$ và $-4$", "$15$ và $4$", "$-15$ và $4$", "$-10$ và $-4$"],
          answer: 0,
          explain: "Hệ số tỉ lệ $k = \\frac{-6}{2} = -3$, tức $y = -3x$. Khi $x = 5$: $y = -15$. Khi $y = 12$: $x = 12 : (-3) = -4$." },
        { id: "d1q8", level: "vua", source: "SGK tr.21 – BT 6.37",
          q: "Số đo ba góc $A, B, C$ của tam giác $ABC$ tỉ lệ với $5; 6; 7$. Số đo ba góc lần lượt là:",
          options: ["$25^\\circ;\\ 30^\\circ;\\ 35^\\circ$", "$45^\\circ;\\ 60^\\circ;\\ 75^\\circ$", "$40^\\circ;\\ 60^\\circ;\\ 80^\\circ$", "$50^\\circ;\\ 60^\\circ;\\ 70^\\circ$"],
          answer: 3,
          explain: "Tổng ba góc là $180^\\circ$: $\\frac{A}{5} = \\frac{B}{6} = \\frac{C}{7} = \\frac{180^\\circ}{18} = 10^\\circ$ nên $A = 50^\\circ$, $B = 60^\\circ$, $C = 70^\\circ$." },
        { id: "d1q9", level: "vua", source: "SBT Ôn tập chương VI – BT 6.41",
          q: "Một đội $15$ công nhân làm xong một công việc trong $6$ ngày. Nếu số công nhân tăng lên gấp đôi (năng suất mỗi người như nhau) thì làm xong công việc đó trong:",
          options: ["$12$ ngày", "$3$ ngày", "$6$ ngày", "$4$ ngày"],
          answer: 1,
          explain: "Số công nhân và số ngày tỉ lệ nghịch: số người gấp đôi thì số ngày giảm một nửa, còn $6 : 2 = 3$ ngày." },
        { id: "d1q10", level: "kho", source: "SBT Ôn tập chương VI – câu 6",
          q: "Cho $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ $3$ và $y$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $6$. Phát biểu nào sau đây là đúng?",
          options: [
            "$x$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $18$",
            "$x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $2$",
            "$x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $18$",
            "$x$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $2$"
          ],
          answer: 2,
          explain: "$x = 3y$ và $y = \\frac{6}{z}$ nên $x = 3 \\cdot \\frac{6}{z} = \\frac{18}{z}$: $x$ tỉ lệ nghịch với $z$ theo hệ số $18$." },
        { id: "d1q11", level: "kho", source: "mới",
          q: "Tìm $x$, biết $\\frac{x - 1}{3} = \\frac{x + 4}{8}$.",
          options: ["$4$", "$-4$", "$\\frac{4}{5}$", "$2$"],
          answer: 0,
          explain: "Nhân chéo: $8(x - 1) = 3(x + 4)$, tức $8x - 8 = 3x + 12$, suy ra $5x = 20$, $x = 4$. Thử lại: $\\frac{3}{3} = \\frac{8}{8} = 1$ ✓." }
      ],
      essay: [
        { id: "d1e1", level: "vua", source: "SGK tr.21 – BT 6.36", maxPoints: 1.5,
          q: "Biết $1$ inch (viết tắt là in) $= 2{,}54$ cm.<br>a) Một người cao $170$ cm thì cao khoảng bao nhiêu inch (làm tròn đến hàng đơn vị)?<br>b) Chiều cao tính theo xentimét có tỉ lệ thuận với chiều cao tính theo inch không? Nếu có, tìm hệ số tỉ lệ.",
          modelAnswer: "a) Số inch tương ứng: $170 : 2{,}54 \\approx 66{,}93$.<br>" +
            "Làm tròn đến hàng đơn vị: người đó cao khoảng $67$ in.<br>" +
            "b) Gọi $h$ là chiều cao tính theo cm, $t$ là chiều cao tính theo inch. Ta có $h = 2{,}54 \\cdot t$.<br>" +
            "Vậy $h$ tỉ lệ thuận với $t$ theo hệ số tỉ lệ $2{,}54$.",
          rubric: [
            { pts: 0.5, text: "Câu a: lập đúng phép tính $170 : 2{,}54$" },
            { pts: 0.5, text: "Câu a: kết quả làm tròn đúng $67$ in" },
            { pts: 0.5, text: "Câu b: viết được $h = 2{,}54\\,t$, kết luận tỉ lệ thuận với hệ số $2{,}54$" }
          ] },
        { id: "d1e2", level: "kho", source: "SBT Ôn tập chương VI – BT 6.37", maxPoints: 1.5,
          q: "Tìm ba số $x, y, z$, biết $x : y : z = 3 : 5 : 8$ và $5x + y - 2z = 112$.",
          modelAnswer: "Từ $x : y : z = 3 : 5 : 8$ ta có $\\frac{x}{3} = \\frac{y}{5} = \\frac{z}{8}$, suy ra $\\frac{5x}{15} = \\frac{y}{5} = \\frac{2z}{16}$.<br>" +
            "Theo tính chất dãy tỉ số bằng nhau: $\\frac{5x}{15} = \\frac{y}{5} = \\frac{2z}{16} = \\frac{5x + y - 2z}{15 + 5 - 16} = \\frac{112}{4} = 28$.<br>" +
            "Do đó $x = 3 \\cdot 28 = 84$; $\\ y = 5 \\cdot 28 = 140$; $\\ z = 8 \\cdot 28 = 224$.<br>" +
            "Thử lại: $5 \\cdot 84 + 140 - 2 \\cdot 224 = 420 + 140 - 448 = 112$ ✓.",
          rubric: [
            { pts: 0.5, text: "Viết được dãy tỉ số $\\frac{x}{3} = \\frac{y}{5} = \\frac{z}{8}$ và biến đổi thành $\\frac{5x}{15} = \\frac{y}{5} = \\frac{2z}{16}$" },
            { pts: 0.5, text: "Áp dụng đúng tính chất dãy tỉ số bằng nhau, được giá trị chung $28$" },
            { pts: 0.5, text: "Tính đúng $x = 84$, $y = 140$, $z = 224$" }
          ] }
      ] },

    // ========================= ĐỀ 2 =========================
    { id: "d2", name: "Đề 2",
      mcq: [
        { id: "d2q1", level: "de", source: "SGK tr.21 – BT 6.33",
          q: "Tỉ lệ thức nào sau đây lập được từ bốn số $0{,}2;\\ 0{,}3;\\ 0{,}8;\\ 1{,}2$?",
          options: ["$\\frac{0{,}2}{0{,}8} = \\frac{1{,}2}{0{,}3}$", "$\\frac{0{,}2}{0{,}3} = \\frac{1{,}2}{0{,}8}$", "$\\frac{0{,}2}{0{,}3} = \\frac{0{,}8}{1{,}2}$", "$\\frac{0{,}3}{0{,}2} = \\frac{0{,}8}{1{,}2}$"],
          answer: 2,
          explain: "$0{,}2 \\cdot 1{,}2 = 0{,}3 \\cdot 0{,}8 = 0{,}24$ nên $\\frac{0{,}2}{0{,}3} = \\frac{0{,}8}{1{,}2}$ (cùng bằng $\\frac{2}{3}$). Các đẳng thức còn lại có hai vế khác nhau." },
        { id: "d2q2", level: "de", source: "SBT Ôn tập chương VI – câu 4",
          q: "Cho $y = \\frac{20}{x}$. Gọi $x_1, x_2, x_3$ là các giá trị khác nhau của $x$ và $y_1, y_2, y_3$ là các giá trị tương ứng của $y$. Phát biểu nào sau đây là đúng?",
          options: ["$x_1 y_1 = x_2 y_2 = x_3 y_3 = 20$", "$x$ và $y$ là hai đại lượng tỉ lệ thuận", "$\\frac{y_1}{y_2} = \\frac{x_1}{x_2}$", "$\\frac{y_1}{x_1} = \\frac{y_2}{x_2} = \\frac{y_3}{x_3}$"],
          answer: 0,
          explain: "$y = \\frac{20}{x}$ nên $y$ tỉ lệ nghịch với $x$ theo hệ số $20$, do đó $x_1 y_1 = x_2 y_2 = x_3 y_3 = 20$. Với tỉ lệ nghịch thì $\\frac{y_1}{y_2} = \\frac{x_2}{x_1}$." },
        { id: "d2q3", level: "de", source: "SBT Ôn tập chương VI – BT 6.35",
          q: "Tìm $x$, biết $\\frac{x}{-2{,}5} = \\frac{-20}{25}$.",
          options: ["$-2$", "$2$", "$\\frac{1}{2}$", "$-\\frac{1}{2}$"],
          answer: 1,
          explain: "$x = \\frac{(-2{,}5) \\cdot (-20)}{25} = \\frac{50}{25} = 2$." },
        { id: "d2q4", level: "de", source: "mới",
          q: "Cho $y$ tỉ lệ thuận với $x$; khi $x = 4$ thì $y = 10$. Hệ số tỉ lệ của $y$ đối với $x$ là:",
          options: ["$40$", "$\\frac{2}{5}$", "$6$", "$\\frac{5}{2}$"],
          answer: 3,
          explain: "$k = \\frac{y}{x} = \\frac{10}{4} = \\frac{5}{2}$. ($\\frac{2}{5}$ là hệ số tỉ lệ của $x$ đối với $y$.)" },
        { id: "d2q5", level: "vua", source: "SBT Ôn tập chương VI – câu 2",
          q: "Cho $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c}$ (các mẫu số đều khác $0$). Đẳng thức nào sau đây luôn đúng?",
          options: ["$\\frac{x}{a} = \\frac{x + y - z}{a + b - c}$", "$\\frac{x}{a} = \\frac{x - y + z}{a + b - c}$", "$\\frac{x}{a} = \\frac{x + z}{a - c}$", "$\\frac{x}{a} = \\frac{x - y}{a + b}$"],
          answer: 0,
          explain: "Theo tính chất dãy tỉ số bằng nhau, dấu giữa các số hạng ở tử và ở mẫu phải giống nhau: $\\frac{x + y - z}{a + b - c}$. Ba đẳng thức còn lại có dấu ở tử và mẫu không khớp." },
        { id: "d2q6", level: "vua", source: "SBT Ôn tập chương VI – BT 6.33",
          q: "Từ bốn số nào sau đây lập được tỉ lệ thức?",
          options: ["$4;\\ 18;\\ 64;\\ 256$", "$-49;\\ -28;\\ 4;\\ 7$", "$2;\\ 3;\\ 5;\\ 7$", "$1;\\ 2;\\ 3;\\ 5$"],
          answer: 1,
          explain: "$(-49) \\cdot 4 = (-28) \\cdot 7 = -196$ nên lập được, ví dụ $\\frac{-49}{-28} = \\frac{7}{4}$. Các bộ số khác không có hai cặp tích bằng nhau (ví dụ $4 \\cdot 256 = 1024 \\ne 18 \\cdot 64 = 1152$)." },
        { id: "d2q7", level: "vua", source: "mới",
          q: "Chia số $150$ thành ba phần tỉ lệ nghịch với $2; 3; 6$. Ba phần đó lần lượt là:",
          options: ["$25;\\ 50;\\ 75$", "$50;\\ 50;\\ 50$", "$75;\\ 50;\\ 25$", "$30;\\ 45;\\ 75$"],
          answer: 2,
          explain: "$2x = 3y = 6z$ nên $\\frac{x}{\\frac{1}{2}} = \\frac{y}{\\frac{1}{3}} = \\frac{z}{\\frac{1}{6}} = \\frac{150}{\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6}} = 150$. Vậy $x = 75$, $y = 50$, $z = 25$." },
        { id: "d2q8", level: "vua", source: "SBT Ôn tập chương VI – BT 6.41",
          q: "Một đội $15$ công nhân làm xong một công việc trong $6$ ngày. Nếu đội chỉ còn $10$ người (năng suất mỗi người như nhau) thì làm xong công việc đó trong:",
          options: ["$4$ ngày", "$10$ ngày", "$12$ ngày", "$9$ ngày"],
          answer: 3,
          explain: "Số người và số ngày tỉ lệ nghịch: $15 \\cdot 6 = 10 \\cdot x$ nên $x = 90 : 10 = 9$ ngày." },
        { id: "d2q9", level: "vua", source: "mới",
          q: "Mua $5$ m vải hết $350$ nghìn đồng. Với cùng loại vải đó, mua $8$ m vải hết bao nhiêu tiền?",
          options: ["$560$ nghìn đồng", "$480$ nghìn đồng", "$600$ nghìn đồng", "$218{,}75$ nghìn đồng"],
          answer: 0,
          explain: "Số tiền tỉ lệ thuận với số mét vải: giá $1$ m là $350 : 5 = 70$ nghìn đồng, nên $8$ m hết $8 \\cdot 70 = 560$ nghìn đồng." },
        { id: "d2q10", level: "kho", source: "SBT Ôn tập chương VI – BT 6.39",
          q: "Cho $y$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $4$ và $z$ tỉ lệ nghịch với $y$ theo hệ số tỉ lệ $6$. Khẳng định nào đúng?",
          options: [
            "$z$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $24$",
            "$z$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $\\frac{2}{3}$",
            "$z$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $\\frac{3}{2}$",
            "$z$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $\\frac{3}{2}$"
          ],
          answer: 2,
          explain: "$y = \\frac{4}{x}$ và $z = \\frac{6}{y} = 6 : \\frac{4}{x} = \\frac{6x}{4} = \\frac{3}{2}x$. Vậy $z$ tỉ lệ thuận với $x$ theo hệ số $\\frac{3}{2}$." },
        { id: "d2q11", level: "kho", source: "mới",
          q: "Cho $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5}$ và $xyz = 810$. Giá trị của $x + y + z$ là:",
          options: ["$10$", "$27$", "$-30$", "$30$"],
          answer: 3,
          explain: "Đặt $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5} = k$ thì $x = 2k$, $y = 3k$, $z = 5k$. Khi đó $xyz = 30k^3 = 810$, $k^3 = 27$, $k = 3$. Vậy $x = 6$, $y = 9$, $z = 15$ và $x + y + z = 30$." }
      ],
      essay: [
        { id: "d2e1", level: "vua", source: "SBT Ôn tập chương VI – BT 6.36", maxPoints: 1.5,
          q: "Tìm hai số $x$ và $y$, biết:<br>a) $\\frac{x}{5} = \\frac{y}{7}$ và $2x - 3y = 22$;<br>b) $\\frac{x}{y} = \\frac{2}{3}$ và $x + 2y = 40$.",
          modelAnswer: "a) $\\frac{x}{5} = \\frac{y}{7}$ nên $\\frac{2x}{10} = \\frac{3y}{21} = \\frac{2x - 3y}{10 - 21} = \\frac{22}{-11} = -2$.<br>" +
            "Suy ra $x = 5 \\cdot (-2) = -10$; $\\ y = 7 \\cdot (-2) = -14$. Thử lại: $-20 + 42 = 22$ ✓.<br>" +
            "b) $\\frac{x}{y} = \\frac{2}{3}$ nên $\\frac{x}{2} = \\frac{y}{3} = \\frac{2y}{6} = \\frac{x + 2y}{2 + 6} = \\frac{40}{8} = 5$.<br>" +
            "Suy ra $x = 10$; $\\ y = 15$. Thử lại: $10 + 30 = 40$ ✓.",
          rubric: [
            { pts: 0.5, text: "Câu a: biến đổi và áp dụng đúng dãy tỉ số $\\frac{2x - 3y}{10 - 21} = -2$" },
            { pts: 0.25, text: "Câu a: kết quả $x = -10$, $y = -14$" },
            { pts: 0.5, text: "Câu b: đưa về $\\frac{x}{2} = \\frac{y}{3}$ và tính đúng $\\frac{x + 2y}{8} = 5$" },
            { pts: 0.25, text: "Câu b: kết quả $x = 10$, $y = 15$" }
          ] },
        { id: "d2e2", level: "kho", source: "SBT Ôn tập chương VI – BT 6.42", maxPoints: 1.5,
          q: "Ba tổ công nhân được giao ba khối lượng công việc như nhau. Tổ thứ nhất làm xong trong $5$ ngày, tổ thứ hai trong $6$ ngày, tổ thứ ba trong $4$ ngày. Tính số công nhân mỗi tổ, biết tổ thứ nhất nhiều hơn tổ thứ hai $2$ người và năng suất các công nhân như nhau.",
          modelAnswer: "Gọi số công nhân ba tổ lần lượt là $x, y, z$ (người, số tự nhiên khác $0$); $x - y = 2$.<br>" +
            "Cùng khối lượng công việc nên số người tỉ lệ nghịch với số ngày: $5x = 6y = 4z$.<br>" +
            "Suy ra $\\frac{x}{\\frac{1}{5}} = \\frac{y}{\\frac{1}{6}} = \\frac{z}{\\frac{1}{4}} = \\frac{x - y}{\\frac{1}{5} - \\frac{1}{6}} = \\frac{2}{\\frac{1}{30}} = 60$.<br>" +
            "Do đó $x = 60 \\cdot \\frac{1}{5} = 12$; $\\ y = 60 \\cdot \\frac{1}{6} = 10$; $\\ z = 60 \\cdot \\frac{1}{4} = 15$.<br>" +
            "Vậy ba tổ có lần lượt $12$, $10$, $15$ công nhân.",
          rubric: [
            { pts: 0.5, text: "Gọi ẩn, lập được quan hệ tỉ lệ nghịch $5x = 6y = 4z$ và $x - y = 2$" },
            { pts: 0.5, text: "Áp dụng đúng tính chất dãy tỉ số bằng nhau, được giá trị chung $60$" },
            { pts: 0.5, text: "Tính đúng $12$, $10$, $15$ công nhân và kết luận" }
          ] }
      ] },

    // ========================= ĐỀ 3 =========================
    { id: "d3", name: "Đề 3",
      mcq: [
        { id: "d3q1", level: "de", source: "SGK tr.21 – BT 6.35",
          q: "Từ tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$ (với $a, b, c, d$ khác $0$) ta suy ra được tỉ lệ thức nào sau đây?",
          options: ["$\\frac{a}{d} = \\frac{c}{b}$", "$\\frac{d}{b} = \\frac{c}{a}$", "$\\frac{b}{a} = \\frac{c}{d}$", "$\\frac{a}{c} = \\frac{d}{b}$"],
          answer: 1,
          explain: "Từ $\\frac{a}{b} = \\frac{c}{d}$ có $ad = bc$; chia hai vế cho $ab$ được $\\frac{d}{b} = \\frac{c}{a}$. Các tỉ lệ thức khác cần $ab = cd$ hoặc $bd = ac$, không suy ra được." },
        { id: "d3q2", level: "de", source: "mới",
          q: "Hai đại lượng nào sau đây tỉ lệ nghịch với nhau?",
          options: [
            "Vận tốc và thời gian đi hết quãng đường $120$ km",
            "Số quyển vở mua được và số tiền phải trả (giá không đổi)",
            "Chu vi và độ dài cạnh của hình vuông",
            "Quãng đường đi được và thời gian đi (vận tốc không đổi)"
          ],
          answer: 0,
          explain: "Vận tốc $\\cdot$ thời gian $= 120$ (không đổi) nên hai đại lượng tỉ lệ nghịch. Ba cặp còn lại tỉ lệ thuận." },
        { id: "d3q3", level: "de", source: "SBT Ôn tập chương VI – BT 6.35",
          q: "Tìm $x$, biết $\\frac{x + 5}{4} = \\frac{-1}{2}$.",
          options: ["$-3$", "$7$", "$-2$", "$-7$"],
          answer: 3,
          explain: "$x + 5 = \\frac{4 \\cdot (-1)}{2} = -2$ nên $x = -2 - 5 = -7$." },
        { id: "d3q4", level: "de", source: "mới",
          q: "Cho $y$ tỉ lệ nghịch với $x$; khi $x = -2$ thì $y = 6$. Hệ số tỉ lệ là:",
          options: ["$-3$", "$12$", "$-12$", "$-\\frac{1}{3}$"],
          answer: 2,
          explain: "Hệ số tỉ lệ $a = xy = (-2) \\cdot 6 = -12$." },
        { id: "d3q5", level: "vua", source: "SBT Ôn tập chương VI – BT 6.35",
          q: "Tìm $x$, biết $3{,}8 : x = 0{,}75 : 1{,}5$.",
          options: ["$7{,}6$", "$1{,}9$", "$0{,}3$", "$76$"],
          answer: 0,
          explain: "$0{,}75 \\cdot x = 3{,}8 \\cdot 1{,}5 = 5{,}7$ nên $x = 5{,}7 : 0{,}75 = 7{,}6$." },
        { id: "d3q6", level: "vua", source: "SBT Ôn tập chương VI – BT 6.38",
          q: "Cho $y$ và $x$ tỉ lệ nghịch với nhau và bảng giá trị:<br>" +
            "<table><tr><td>$x$</td><td>$2{,}4$</td><td>?</td></tr>" +
            "<tr><td>$y$</td><td>$-1{,}25$</td><td>$6$</td></tr></table>" +
            "Hệ số tỉ lệ $a$ và giá trị $x$ cần điền là:",
          options: ["$a = 3$; $\\ x = 0{,}5$", "$a = -3$; $\\ x = -0{,}5$", "$a = -3$; $\\ x = -18$", "$a = -3$; $\\ x = 0{,}5$"],
          answer: 1,
          explain: "$a = xy = 2{,}4 \\cdot (-1{,}25) = -3$. Khi $y = 6$: $x = \\frac{-3}{6} = -0{,}5$." },
        { id: "d3q7", level: "vua", source: "mới",
          q: "Ba lớp 7A, 7B, 7C trồng được tổng cộng $96$ cây. Số cây của ba lớp tỉ lệ với $3; 4; 5$. Lớp 7B trồng được bao nhiêu cây?",
          options: ["$24$", "$40$", "$32$", "$36$"],
          answer: 2,
          explain: "$\\frac{a}{3} = \\frac{b}{4} = \\frac{c}{5} = \\frac{96}{12} = 8$ nên lớp 7B trồng $4 \\cdot 8 = 32$ cây." },
        { id: "d3q8", level: "vua", source: "mới",
          q: "Một ô tô đi $150$ km tiêu thụ hết $12$ lít xăng. Với mức tiêu thụ như vậy, ô tô đi $225$ km cần bao nhiêu lít xăng?",
          options: ["$8$ lít", "$15$ lít", "$20$ lít", "$18$ lít"],
          answer: 3,
          explain: "Lượng xăng tỉ lệ thuận với quãng đường: $x = \\frac{225 \\cdot 12}{150} = 18$ lít." },
        { id: "d3q9", level: "vua", source: "mới",
          q: "Tìm hai số $x, y$, biết $\\frac{x}{y} = \\frac{3}{4}$ và $y - x = 5$.",
          options: ["$x = 15;\\ y = 20$", "$x = -15;\\ y = -20$", "$x = 20;\\ y = 15$", "$x = 3;\\ y = 8$"],
          answer: 0,
          explain: "$\\frac{x}{3} = \\frac{y}{4} = \\frac{y - x}{4 - 3} = 5$ nên $x = 15$, $y = 20$." },
        { id: "d3q10", level: "kho", source: "mới",
          q: "$12$ máy cày (cùng năng suất) cày xong một cánh đồng trong $10$ ngày. Muốn cày xong cánh đồng đó trong $8$ ngày thì cần <b>thêm</b> bao nhiêu máy cày?",
          options: ["$15$ máy", "$3$ máy", "$2$ máy", "$5$ máy"],
          answer: 1,
          explain: "Số máy và số ngày tỉ lệ nghịch: $12 \\cdot 10 = x \\cdot 8$ nên $x = 15$ máy. Cần thêm $15 - 12 = 3$ máy." },
        { id: "d3q11", level: "kho", source: "mới",
          q: "Cho $2x = 3y = 4z$ và $x + y + z = 26$. Giá trị của $z$ là:",
          options: ["$12$", "$8$", "$6$", "$4$"],
          answer: 2,
          explain: "Chia các vế của $2x = 3y = 4z$ cho $12$: $\\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3} = \\frac{x + y + z}{13} = \\frac{26}{13} = 2$. Vậy $x = 12$, $y = 8$, $z = 6$." }
      ],
      essay: [
        { id: "d3e1", level: "vua", source: "SBT Ôn tập chương VI – BT 6.40", maxPoints: 1.5,
          q: "Bình xăng xe máy của bác Minh có dung tích $3{,}7$ lít. Đổ đầy bình, bác phải trả $68\\,450$ đồng.<br>a) Bình xăng xe máy của cô Hoa có dung tích $4{,}5$ lít. Đổ đầy loại xăng đó, cô Hoa phải trả bao nhiêu tiền?<br>b) Với $388\\,500$ đồng thì đổ được bao nhiêu lít xăng loại đó?",
          modelAnswer: "Số tiền phải trả tỉ lệ thuận với số lít xăng. Giá $1$ lít xăng (hệ số tỉ lệ):<br>" +
            "$68\\,450 : 3{,}7 = 18\\,500$ (đồng/lít).<br>" +
            "a) Cô Hoa phải trả: $4{,}5 \\cdot 18\\,500 = 83\\,250$ (đồng).<br>" +
            "b) Số lít xăng đổ được: $388\\,500 : 18\\,500 = 21$ (lít).",
          rubric: [
            { pts: 0.5, text: "Nhận ra quan hệ tỉ lệ thuận, tính đúng giá $1$ lít là $18\\,500$ đồng" },
            { pts: 0.5, text: "Câu a: kết quả đúng $83\\,250$ đồng" },
            { pts: 0.5, text: "Câu b: kết quả đúng $21$ lít" }
          ] },
        { id: "d3e2", level: "kho", source: "SGK tr.21 – BT 6.38", maxPoints: 1.5,
          q: "Ba đội công nhân làm đường được giao ba khối lượng công việc như nhau. Đội thứ nhất làm xong trong $4$ ngày, đội thứ hai trong $5$ ngày, đội thứ ba trong $6$ ngày. Tính số công nhân mỗi đội, biết đội thứ nhất nhiều hơn đội thứ hai $3$ người và năng suất các công nhân như nhau.",
          modelAnswer: "Gọi số công nhân ba đội lần lượt là $x, y, z$ (người, số tự nhiên khác $0$); $x - y = 3$.<br>" +
            "Cùng khối lượng công việc nên số người tỉ lệ nghịch với số ngày: $4x = 5y = 6z$.<br>" +
            "Suy ra $\\frac{x}{\\frac{1}{4}} = \\frac{y}{\\frac{1}{5}} = \\frac{z}{\\frac{1}{6}} = \\frac{x - y}{\\frac{1}{4} - \\frac{1}{5}} = \\frac{3}{\\frac{1}{20}} = 60$.<br>" +
            "Do đó $x = 60 \\cdot \\frac{1}{4} = 15$; $\\ y = 60 \\cdot \\frac{1}{5} = 12$; $\\ z = 60 \\cdot \\frac{1}{6} = 10$.<br>" +
            "Vậy ba đội có lần lượt $15$, $12$, $10$ công nhân.",
          rubric: [
            { pts: 0.5, text: "Gọi ẩn, lập được quan hệ tỉ lệ nghịch $4x = 5y = 6z$ và $x - y = 3$" },
            { pts: 0.5, text: "Áp dụng đúng tính chất dãy tỉ số bằng nhau, được giá trị chung $60$" },
            { pts: 0.5, text: "Tính đúng $15$, $12$, $10$ công nhân và kết luận" }
          ] }
      ] }
  ]
});
