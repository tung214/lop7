registerLesson({
  id: "c6-lt1",
  chapter: 6,
  kind: "review",
  title: "Luyện tập chung (Bài 20–21)",
  sgkPages: [10, 10],
  sbtPages: [3, 7],
  objectives: [
    "Nhận biết tỉ lệ thức; kiểm tra hai tỉ số có lập thành tỉ lệ thức hay không",
    "Lập các tỉ lệ thức từ một đẳng thức tích hoặc từ bốn số cho trước",
    "Tìm một thành phần chưa biết của tỉ lệ thức",
    "Vận dụng tính chất của dãy tỉ số bằng nhau để tìm hai, ba số khi biết tổng (hiệu) của chúng",
    "Giải bài toán thực tế về chia theo tỉ lệ"
  ],

  theory: [
    { heading: "1. Tỉ lệ thức",
      html: "Tỉ lệ thức là đẳng thức của hai tỉ số $\\frac{a}{b} = \\frac{c}{d}$, còn viết là $a : b = c : d$. Các số $a, d$ gọi là ngoại tỉ, $b, c$ gọi là trung tỉ.<br>" +
            "Muốn biết hai tỉ số có lập thành tỉ lệ thức không, ta rút gọn mỗi tỉ số về tỉ số giữa hai số nguyên (phân số tối giản) rồi so sánh. Ví dụ $10 : 15 = \\frac{2}{3}$ và $\\frac{2}{7} : \\frac{3}{7} = \\frac{2}{3}$ nên $10 : 15 = \\frac{2}{7} : \\frac{3}{7}$." },
    { heading: "2. Tính chất của tỉ lệ thức",
      html: "<ul><li><b>Tính chất 1:</b> Nếu $\\frac{a}{b} = \\frac{c}{d}$ thì $a\\cdot d = b\\cdot c$ (tích ngoại tỉ bằng tích trung tỉ).</li>" +
            "<li><b>Tính chất 2:</b> Nếu $a\\cdot d = b\\cdot c$ với $a, b, c, d$ khác $0$ thì ta có bốn tỉ lệ thức: $$\\frac{a}{b} = \\frac{c}{d};\\quad \\frac{a}{c} = \\frac{b}{d};\\quad \\frac{d}{b} = \\frac{c}{a};\\quad \\frac{d}{c} = \\frac{b}{a}.$$</li>" +
            "<li>Tìm thành phần chưa biết: từ $\\frac{x}{b} = \\frac{c}{d}$ suy ra $x = \\frac{b\\cdot c}{d}$.</li></ul>" },
    { heading: "3. Dãy tỉ số bằng nhau",
      html: "Từ $\\frac{a}{b} = \\frac{c}{d}$ suy ra $\\frac{a}{b} = \\frac{c}{d} = \\frac{a + c}{b + d} = \\frac{a - c}{b - d}$ (các mẫu khác $0$).<br>" +
            "Mở rộng: $\\frac{a}{b} = \\frac{c}{d} = \\frac{e}{f} = \\frac{a + c + e}{b + d + f} = \\frac{a - c + e}{b - d + f}$ (các mẫu khác $0$).<br>" +
            "Khi nói các số $x, y, z$ <b>tỉ lệ với</b> $a, b, c$ ta hiểu $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c}$, còn viết $x : y : z = a : b : c$." }
  ],

  skills: [
    "Đổi đẳng thức tích thành tỉ lệ thức: từ $3x = 4y$ suy ra $\\frac{x}{4} = \\frac{y}{3}$ (mỗi ẩn đi với hệ số của ẩn <b>kia</b>).",
    "Đổi $\\frac{x}{y} = \\frac{m}{n}$ thành $\\frac{x}{m} = \\frac{y}{n}$ rồi mới dùng tính chất dãy tỉ số bằng nhau.",
    "Đề cho $x + 2y - 3z$ thì nhân tử và mẫu cho đúng hệ số: $\\frac{x}{2} = \\frac{2y}{6} = \\frac{3z}{12} = \\frac{x + 2y - 3z}{2 + 6 - 12}$.",
    "Thường đặt giá trị chung bằng $k$: $x = ak,\\ y = bk$. Cách này rất tiện khi đề cho <b>tích</b> (ví dụ diện tích hình chữ nhật $= ak\\cdot bk$).",
    "Lỗi hay gặp: cộng sai mẫu (lấy tổng các mẫu mà quên hệ số hoặc dấu trừ); đặt ngược ẩn khi đổi $3x = 4y$ thành $\\frac{x}{3} = \\frac{y}{4}$; quên tìm lại từng số sau khi tìm được giá trị chung.",
    "Bài toán thực tế: gọi ẩn có đơn vị, viết dãy tỉ số theo đúng thứ tự đề cho, giải xong phải trả lời đủ ý."
  ],

  examples: [
    { q: "Lập tất cả các tỉ lệ thức có thể được từ bốn số $6;\\ 8;\\ 9;\\ 12$.",
      solution: "Ta có $6\\cdot 12 = 8\\cdot 9$ (đều bằng $72$).<br>" +
                "Từ đẳng thức này lập được bốn tỉ lệ thức: $\\frac{6}{8} = \\frac{9}{12};\\ \\frac{6}{9} = \\frac{8}{12};\\ \\frac{12}{8} = \\frac{9}{6};\\ \\frac{12}{9} = \\frac{8}{6}$." },
    { q: "Tìm $x$ và $y$, biết $\\frac{x}{y} = \\frac{4}{7}$ và $y - x = 12$.",
      solution: "Từ $\\frac{x}{y} = \\frac{4}{7}$ suy ra $\\frac{x}{4} = \\frac{y}{7}$.<br>" +
                "Theo tính chất của dãy tỉ số bằng nhau: $\\frac{x}{4} = \\frac{y}{7} = \\frac{y - x}{7 - 4} = \\frac{12}{3} = 4$.<br>" +
                "Suy ra $x = 4\\cdot 4 = 16$; $y = 4\\cdot 7 = 28$." },
    { q: "Ba bạn chia $90$ quyển vở theo tỉ lệ $2;\\ 3;\\ 4$. Tính số vở mỗi bạn nhận được.",
      solution: "Gọi số vở ba bạn nhận được lần lượt là $x, y, z$ (quyển). Ta có $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4}$ và $x + y + z = 90$.<br>" +
                "Do đó $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4} = \\frac{x + y + z}{2 + 3 + 4} = \\frac{90}{9} = 10$.<br>" +
                "Suy ra $x = 20$; $y = 30$; $z = 40$. Vậy ba bạn nhận lần lượt $20$, $30$, $40$ quyển vở." }
  ],

  sets: [
    /* ======================= ĐỀ 1 ======================= */
    { id: "d1", name: "Đề 1",
      mcq: [
        { id: "d1q1", level: "de", source: "SBT Bài 20 – BT 6.1",
          q: "Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
          options: ["$12 : 18$ và $0{,}24 : 0{,}32$", "$0{,}24 : 0{,}32$ và $\\frac{4}{7} : \\frac{6}{7}$", "$12 : 18$ và $\\frac{4}{7} : \\frac{6}{7}$", "$12 : 18$ và $18 : 12$"],
          answer: 2,
          explain: "$12 : 18 = \\frac{2}{3}$; $0{,}24 : 0{,}32 = \\frac{24}{32} = \\frac{3}{4}$; $\\frac{4}{7} : \\frac{6}{7} = \\frac{4}{6} = \\frac{2}{3}$; $18 : 12 = \\frac{3}{2}$. Chỉ có $12 : 18 = \\frac{4}{7} : \\frac{6}{7}$." },
        { id: "d1q2", level: "de", source: "mới",
          q: "Nếu $\\frac{a}{b} = \\frac{c}{d}$ (với $b, d \\ne 0$) thì",
          options: ["$a\\cdot b = c\\cdot d$", "$a\\cdot d = b\\cdot c$", "$a\\cdot c = b\\cdot d$", "$a + d = b + c$"],
          answer: 1,
          explain: "Tính chất 1 của tỉ lệ thức: tích ngoại tỉ bằng tích trung tỉ, $a\\cdot d = b\\cdot c$." },
        { id: "d1q3", level: "de", source: "SBT Bài 20 – BT 6.2",
          q: "Giá trị của $x$ trong tỉ lệ thức $\\frac{x}{3} = \\frac{-2}{5}$ là",
          options: ["$-\\frac{6}{5}$", "$-\\frac{15}{2}$", "$\\frac{6}{5}$", "$-\\frac{2}{15}$"],
          answer: 0,
          explain: "$x = \\frac{3\\cdot(-2)}{5} = -\\frac{6}{5}$." },
        { id: "d1q4", level: "de", source: "mới",
          q: "Cho $\\frac{x}{2} = \\frac{y}{3}$. Khẳng định nào sau đây đúng?",
          options: ["$\\frac{x}{2} = \\frac{y}{3} = \\frac{x + y}{6}$", "$\\frac{x}{2} = \\frac{y}{3} = \\frac{x - y}{5}$", "$\\frac{x}{2} = \\frac{y}{3} = \\frac{x\\cdot y}{6}$", "$\\frac{x}{2} = \\frac{y}{3} = \\frac{x + y}{5}$"],
          answer: 3,
          explain: "Theo tính chất dãy tỉ số bằng nhau: $\\frac{x}{2} = \\frac{y}{3} = \\frac{x + y}{2 + 3} = \\frac{x + y}{5}$ (còn hiệu thì $\\frac{x - y}{2 - 3}$)." },
        { id: "d1q5", level: "vua", source: "SGK tr.10 – BT 6.11",
          q: "Từ đẳng thức $3x = 4y$ (với $x, y \\ne 0$) ta lập được tỉ lệ thức nào sau đây?",
          options: ["$\\frac{x}{3} = \\frac{y}{4}$", "$\\frac{x}{4} = \\frac{y}{3}$", "$\\frac{x}{y} = \\frac{3}{4}$", "$\\frac{3}{x} = \\frac{4}{y}$"],
          answer: 1,
          explain: "Chia hai vế của $3x = 4y$ cho $12$: $\\frac{x}{4} = \\frac{y}{3}$. Các phương án còn lại đều tương đương với $4x = 3y$." },
        { id: "d1q6", level: "vua", source: "SGK tr.10 – BT 6.13",
          q: "Tìm $x, y$ biết $\\frac{x}{y} = \\frac{5}{3}$ và $x + y = 16$.",
          options: ["$x = 6;\\ y = 10$", "$x = 8;\\ y = 8$", "$x = 10;\\ y = 6$", "$x = 5;\\ y = 3$"],
          answer: 2,
          explain: "$\\frac{x}{5} = \\frac{y}{3} = \\frac{x + y}{5 + 3} = \\frac{16}{8} = 2$, suy ra $x = 10$, $y = 6$." },
        { id: "d1q7", level: "vua", source: "SBT Bài 20 – BT 6.5",
          q: "Khi quang hợp, lá cây hấp thụ khí carbon dioxide và giải phóng khí oxygen theo tỉ lệ $11 : 8$ (về khối lượng). Nếu lá cây hấp thụ $44$ g carbon dioxide thì lượng oxygen giải phóng là",
          options: ["$60{,}5$ g", "$40$ g", "$28$ g", "$32$ g"],
          answer: 3,
          explain: "Gọi lượng oxygen là $x$ (g): $\\frac{44}{x} = \\frac{11}{8}$, suy ra $x = \\frac{44\\cdot 8}{11} = 32$ (g)." },
        { id: "d1q8", level: "vua", source: "SBT Bài 21 – BT 6.14",
          q: "Ba bạn Đức, Loan, Hà góp tổng cộng $120$ nghìn đồng, số tiền góp theo thứ tự tỉ lệ với $2;\\ 1;\\ 3$. Bạn Hà góp bao nhiêu?",
          options: ["$60$ nghìn đồng", "$40$ nghìn đồng", "$20$ nghìn đồng", "$30$ nghìn đồng"],
          answer: 0,
          explain: "$\\frac{x}{2} = \\frac{y}{1} = \\frac{z}{3} = \\frac{120}{2 + 1 + 3} = 20$, nên Hà góp $z = 3\\cdot 20 = 60$ (nghìn đồng)." },
        { id: "d1q9", level: "vua", source: "SGK tr.10 – BT 6.12",
          q: "Tỉ lệ thức nào sau đây <b>không</b> lập được từ bốn số $5;\\ 10;\\ 25;\\ 50$?",
          options: ["$\\frac{5}{10} = \\frac{25}{50}$", "$\\frac{5}{50} = \\frac{10}{25}$", "$\\frac{50}{10} = \\frac{25}{5}$", "$\\frac{5}{25} = \\frac{10}{50}$"],
          answer: 1,
          explain: "Ta có $5\\cdot 50 = 10\\cdot 25$, từ đó lập được $\\frac{5}{10} = \\frac{25}{50}$; $\\frac{5}{25} = \\frac{10}{50}$; $\\frac{50}{10} = \\frac{25}{5}$; $\\frac{50}{25} = \\frac{10}{5}$. Còn $\\frac{5}{50} = \\frac{1}{10}$ khác $\\frac{10}{25} = \\frac{2}{5}$." },
        { id: "d1q10", level: "kho", source: "SGK tr.10 – BT 6.13",
          q: "Tìm $x, y$ biết $\\frac{x}{y} = \\frac{9}{4}$ và $x - y = -15$.",
          options: ["$x = 27;\\ y = 12$", "$x = -12;\\ y = -27$", "$x = -9;\\ y = -4$", "$x = -27;\\ y = -12$"],
          answer: 3,
          explain: "$\\frac{x}{9} = \\frac{y}{4} = \\frac{x - y}{9 - 4} = \\frac{-15}{5} = -3$, suy ra $x = -27$, $y = -12$. Thử lại: $-27 - (-12) = -15$." },
        { id: "d1q11", level: "kho", source: "SGK tr.10 – BT 6.16",
          q: "Cho $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4}$ và $x + 2y - 3z = -12$. Giá trị của $z$ là",
          options: ["$-12$", "$4$", "$12$", "$-4$"],
          answer: 2,
          explain: "$\\frac{x}{2} = \\frac{2y}{6} = \\frac{3z}{12} = \\frac{x + 2y - 3z}{2 + 6 - 12} = \\frac{-12}{-4} = 3$. Suy ra $z = 3\\cdot 4 = 12$ (và $x = 6$, $y = 9$)." }
      ],
      essay: [
        { id: "d1e1", level: "vua", source: "SBT Bài 21 – BT 6.10", maxPoints: 1.5,
          q: "Tìm hai số $x$ và $y$, biết $5x = 2y$ và $y - x = 12$.",
          modelAnswer: "Từ $5x = 2y$ suy ra $\\frac{x}{2} = \\frac{y}{5}$.<br>" +
                       "Theo tính chất của dãy tỉ số bằng nhau: $\\frac{x}{2} = \\frac{y}{5} = \\frac{y - x}{5 - 2} = \\frac{12}{3} = 4$.<br>" +
                       "Suy ra $x = 4\\cdot 2 = 8$; $y = 4\\cdot 5 = 20$.<br>" +
                       "Thử lại: $5\\cdot 8 = 40 = 2\\cdot 20$ và $20 - 8 = 12$. Vậy $x = 8$, $y = 20$.",
          rubric: [
            { pts: 0.5, text: "Đổi đúng $5x = 2y$ thành $\\frac{x}{2} = \\frac{y}{5}$." },
            { pts: 0.5, text: "Áp dụng đúng tính chất dãy tỉ số bằng nhau, tìm được giá trị chung bằng $4$." },
            { pts: 0.5, text: "Kết quả đúng $x = 8$, $y = 20$." }
          ] },
        { id: "d1e2", level: "kho", source: "SGK tr.10 – BT 6.14", maxPoints: 1.5,
          q: "Tỉ số giữa số học sinh của lớp 7A và lớp 7B là $0{,}95$. Biết một lớp có nhiều hơn lớp kia $2$ học sinh. Tính số học sinh của mỗi lớp.",
          modelAnswer: "Gọi số học sinh lớp 7A, 7B lần lượt là $a, b$ (học sinh, $a, b \\in \\mathbb{N}^*$).<br>" +
                       "Ta có $\\frac{a}{b} = 0{,}95 = \\frac{19}{20}$, suy ra $a \\lt b$, nên lớp 7B nhiều hơn lớp 7A $2$ học sinh: $b - a = 2$.<br>" +
                       "Từ $\\frac{a}{b} = \\frac{19}{20}$ suy ra $\\frac{a}{19} = \\frac{b}{20} = \\frac{b - a}{20 - 19} = \\frac{2}{1} = 2$.<br>" +
                       "Suy ra $a = 2\\cdot 19 = 38$; $b = 2\\cdot 20 = 40$.<br>" +
                       "Vậy lớp 7A có $38$ học sinh, lớp 7B có $40$ học sinh.",
          rubric: [
            { pts: 0.5, text: "Đổi $0{,}95 = \\frac{19}{20}$, lập được $\\frac{a}{19} = \\frac{b}{20}$ và nhận ra $b - a = 2$." },
            { pts: 0.5, text: "Áp dụng tính chất dãy tỉ số bằng nhau, tìm được giá trị chung bằng $2$." },
            { pts: 0.5, text: "Kết luận đúng: 7A có $38$ học sinh, 7B có $40$ học sinh." }
          ] }
      ] },

    /* ======================= ĐỀ 2 ======================= */
    { id: "d2", name: "Đề 2",
      mcq: [
        { id: "d2q1", level: "de", source: "mới",
          q: "Tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$ còn được viết dưới dạng",
          options: ["$a : b = d : c$", "$b : a = c : d$", "$a : b = c : d$", "$a : d = c : b$"],
          answer: 2,
          explain: "$\\frac{a}{b} = a : b$ và $\\frac{c}{d} = c : d$, nên tỉ lệ thức viết là $a : b = c : d$." },
        { id: "d2q2", level: "de", source: "SBT Bài 20 – BT 6.2",
          q: "Giá trị của $x$ trong tỉ lệ thức $\\frac{x}{4} = \\frac{2{,}4}{3{,}2}$ là",
          options: ["$3$", "$\\frac{16}{3}$", "$1{,}92$", "$\\frac{3}{4}$"],
          answer: 0,
          explain: "$x = \\frac{4\\cdot 2{,}4}{3{,}2} = \\frac{9{,}6}{3{,}2} = 3$." },
        { id: "d2q3", level: "de", source: "SBT Bài 20 – BT 6.2",
          q: "Giá trị của $x$ trong tỉ lệ thức $\\frac{4}{x} = \\frac{8}{-10}$ là",
          options: ["$5$", "$-5$", "$-20$", "$-\\frac{16}{5}$"],
          answer: 1,
          explain: "Từ tính chất 1: $8\\cdot x = 4\\cdot(-10) = -40$, suy ra $x = -5$." },
        { id: "d2q4", level: "vua", source: "SBT Bài 20 – BT 6.3",
          q: "Từ đẳng thức $(-16)\\cdot 35 = 28\\cdot(-20)$ ta lập được tỉ lệ thức nào sau đây?",
          options: ["$\\frac{-16}{35} = \\frac{28}{-20}$", "$\\frac{-16}{28} = \\frac{35}{-20}$", "$\\frac{35}{28} = \\frac{-16}{-20}$", "$\\frac{-16}{28} = \\frac{-20}{35}$"],
          answer: 3,
          explain: "Từ $a\\cdot d = b\\cdot c$ với $a = -16$, $d = 35$, $b = 28$, $c = -20$ ta có $\\frac{a}{b} = \\frac{c}{d}$, tức là $\\frac{-16}{28} = \\frac{-20}{35}$ (cùng bằng $-\\frac{4}{7}$)." },
        { id: "d2q5", level: "vua", source: "SBT Bài 21 – BT 6.9",
          q: "Cho $\\frac{x}{3} = \\frac{y}{5}$ và $x + y = 16$. Giá trị của $y$ là",
          options: ["$6$", "$2$", "$10$", "$-10$"],
          answer: 2,
          explain: "$\\frac{x}{3} = \\frac{y}{5} = \\frac{x + y}{8} = \\frac{16}{8} = 2$, suy ra $y = 2\\cdot 5 = 10$ (và $x = 6$)." },
        { id: "d2q6", level: "vua", source: "SBT Bài 20 – BT 6.4",
          q: "Tỉ lệ thức nào sau đây lập được từ bốn số $3;\\ 18;\\ 72;\\ 12$?",
          options: ["$\\frac{3}{12} = \\frac{72}{18}$", "$\\frac{3}{18} = \\frac{12}{72}$", "$\\frac{3}{72} = \\frac{12}{18}$", "$\\frac{18}{3} = \\frac{12}{72}$"],
          answer: 1,
          explain: "$3\\cdot 72 = 18\\cdot 12 = 216$, nên $\\frac{3}{18} = \\frac{12}{72}$ (cùng bằng $\\frac{1}{6}$). Các phương án còn lại có hai tỉ số khác nhau." },
        { id: "d2q7", level: "vua", source: "SBT Bài 20 – BT 6.6",
          q: "Một phân xưởng có $20$ máy, mỗi ngày đóng gói được $400$ sản phẩm. Muốn mỗi ngày đóng gói $600$ sản phẩm thì cần đầu tư thêm bao nhiêu máy (năng suất các máy như nhau)?",
          options: ["$10$ máy", "$30$ máy", "$20$ máy", "$15$ máy"],
          answer: 0,
          explain: "Gọi số máy cần có là $x$: $\\frac{20}{400} = \\frac{x}{600}$, suy ra $x = 30$. Cần thêm $30 - 20 = 10$ (máy)." },
        { id: "d2q8", level: "vua", source: "SBT Bài 21 – BT 6.12",
          q: "Một mảnh vườn hình chữ nhật có tỉ số hai cạnh là $\\frac{3}{5}$ và chu vi $48$ m. Diện tích mảnh vườn là",
          options: ["$540\\ \\mathrm{m}^2$", "$60\\ \\mathrm{m}^2$", "$144\\ \\mathrm{m}^2$", "$135\\ \\mathrm{m}^2$"],
          answer: 3,
          explain: "Nửa chu vi $24$ m. $\\frac{a}{3} = \\frac{b}{5} = \\frac{24}{8} = 3$ nên $a = 9$ m, $b = 15$ m. Diện tích $9\\cdot 15 = 135\\ (\\mathrm{m}^2)$. (Nếu quên chia đôi chu vi sẽ ra $540$.)" },
        { id: "d2q9", level: "vua", source: "SBT Bài 21 – Ví dụ 2",
          q: "Anh Khoa chia thu nhập $20$ triệu đồng mỗi tháng cho chi tiêu cần thiết, tiết kiệm và chi tiêu cá nhân theo tỉ lệ $5 : 2 : 3$. Số tiền tiết kiệm mỗi tháng là",
          options: ["$4$ triệu đồng", "$6$ triệu đồng", "$10$ triệu đồng", "$8$ triệu đồng"],
          answer: 0,
          explain: "$\\frac{x}{5} = \\frac{y}{2} = \\frac{z}{3} = \\frac{20}{10} = 2$, nên tiền tiết kiệm $y = 2\\cdot 2 = 4$ (triệu đồng)." },
        { id: "d2q10", level: "kho", source: "SBT Bài 21 – BT 6.11",
          q: "Cho $x : y : z = 3 : 5 : 7$ và $x - y + z = 35$. Giá trị của $z$ là",
          options: ["$35$", "$49$", "$7$", "$21$"],
          answer: 1,
          explain: "$\\frac{x}{3} = \\frac{y}{5} = \\frac{z}{7} = \\frac{x - y + z}{3 - 5 + 7} = \\frac{35}{5} = 7$, suy ra $z = 49$ (và $x = 21$, $y = 35$)." },
        { id: "d2q11", level: "kho", source: "SBT Bài 21 – BT 6.15",
          q: "Tìm $x, y$ biết $3x = 5y$ và $2x + 3y = 38$.",
          options: ["$x = 6;\\ y = 10$", "$x = 15;\\ y = 9$", "$x = 10;\\ y = 6$", "$x = 5;\\ y = 3$"],
          answer: 2,
          explain: "$3x = 5y \\Rightarrow \\frac{x}{5} = \\frac{y}{3} = \\frac{2x}{10} = \\frac{3y}{9} = \\frac{2x + 3y}{19} = \\frac{38}{19} = 2$. Suy ra $x = 10$, $y = 6$." }
      ],
      essay: [
        { id: "d2e1", level: "vua", source: "SGK tr.10 – BT 6.12", maxPoints: 1.5,
          q: "Lập tất cả các tỉ lệ thức có thể được từ bốn số $4;\\ 6;\\ 10;\\ 15$.",
          modelAnswer: "Ta có $4\\cdot 15 = 6\\cdot 10$ (đều bằng $60$).<br>" +
                       "Từ đẳng thức này lập được bốn tỉ lệ thức:<br>" +
                       "$\\frac{4}{6} = \\frac{10}{15};\\quad \\frac{4}{10} = \\frac{6}{15};\\quad \\frac{15}{6} = \\frac{10}{4};\\quad \\frac{15}{10} = \\frac{6}{4}$.",
          rubric: [
            { pts: 0.5, text: "Tìm đúng đẳng thức tích $4\\cdot 15 = 6\\cdot 10$." },
            { pts: 1, text: "Viết đúng đủ bốn tỉ lệ thức (mỗi tỉ lệ thức đúng $0{,}25$ điểm)." }
          ] },
        { id: "d2e2", level: "kho", source: "SBT Bài 20 – BT 6.7", maxPoints: 1.5,
          q: "Một khu vườn hình chữ nhật có tỉ số hai cạnh là $3 : 4$ và diện tích $192\\ \\mathrm{m}^2$. Tính chiều dài và chiều rộng của khu vườn.",
          modelAnswer: "Gọi chiều rộng, chiều dài là $a, b$ (m, $a, b > 0$). Ta có $\\frac{a}{3} = \\frac{b}{4} = k$ ($k > 0$), suy ra $a = 3k$, $b = 4k$.<br>" +
                       "Diện tích: $a\\cdot b = 3k\\cdot 4k = 12k^2 = 192$, suy ra $k^2 = 16$, mà $k > 0$ nên $k = 4$.<br>" +
                       "Do đó $a = 3\\cdot 4 = 12$ (m); $b = 4\\cdot 4 = 16$ (m).<br>" +
                       "Vậy khu vườn có chiều rộng $12$ m, chiều dài $16$ m.",
          rubric: [
            { pts: 0.5, text: "Đặt $\\frac{a}{3} = \\frac{b}{4} = k$, biểu diễn $a = 3k$, $b = 4k$." },
            { pts: 0.5, text: "Lập được $12k^2 = 192$ và tìm đúng $k = 4$." },
            { pts: 0.5, text: "Kết luận đúng chiều rộng $12$ m, chiều dài $16$ m." }
          ] }
      ] },

    /* ======================= ĐỀ 3 ======================= */
    { id: "d3", name: "Đề 3",
      mcq: [
        { id: "d3q1", level: "de", source: "SGK tr.5 – Ví dụ 1",
          q: "Tỉ số nào sau đây lập được tỉ lệ thức với tỉ số $10 : 15$?",
          options: ["$\\frac{3}{5} : \\frac{2}{5}$", "$4 : 9$", "$0{,}6 : 0{,}9$", "$6 : 4$"],
          answer: 2,
          explain: "$10 : 15 = \\frac{2}{3}$ và $0{,}6 : 0{,}9 = \\frac{6}{9} = \\frac{2}{3}$. Còn $\\frac{3}{5} : \\frac{2}{5} = \\frac{3}{2}$; $4 : 9 = \\frac{4}{9}$; $6 : 4 = \\frac{3}{2}$." },
        { id: "d3q2", level: "de", source: "mới",
          q: "Cho tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$ với $a, b, c, d$ khác $0$. Tỉ lệ thức nào sau đây cũng đúng?",
          options: ["$\\frac{a}{c} = \\frac{b}{d}$", "$\\frac{a}{d} = \\frac{c}{b}$", "$\\frac{b}{a} = \\frac{c}{d}$", "$\\frac{a}{c} = \\frac{d}{b}$"],
          answer: 0,
          explain: "Từ $\\frac{a}{b} = \\frac{c}{d}$ có $a\\cdot d = b\\cdot c$, suy ra $\\frac{a}{c} = \\frac{b}{d}$ (đổi chỗ hai trung tỉ)." },
        { id: "d3q3", level: "de", source: "mới",
          q: "Giá trị của $x$ trong tỉ lệ thức $x : 6 = 5 : 3$ là",
          options: ["$\\frac{18}{5}$", "$10$", "$\\frac{5}{2}$", "$30$"],
          answer: 1,
          explain: "$x = \\frac{6\\cdot 5}{3} = 10$." },
        { id: "d3q4", level: "de", source: "mới",
          q: "Cho $\\frac{a}{3} = \\frac{b}{4}$ và $a + b = 21$. Giá trị chung của hai tỉ số là",
          options: ["$7$", "$\\frac{7}{4}$", "$\\frac{1}{3}$", "$3$"],
          answer: 3,
          explain: "$\\frac{a}{3} = \\frac{b}{4} = \\frac{a + b}{3 + 4} = \\frac{21}{7} = 3$." },
        { id: "d3q5", level: "vua", source: "SGK tr.5 – Luyện tập 1",
          q: "Trong các tỉ số $4 : 20$; $0{,}5 : 1{,}25$; $\\frac{3}{5} : \\frac{3}{2}$, tỉ lệ thức lập được là",
          options: ["$4 : 20 = 0{,}5 : 1{,}25$", "$4 : 20 = \\frac{3}{5} : \\frac{3}{2}$", "$0{,}5 : 1{,}25 = \\frac{3}{5} : \\frac{3}{2}$", "$4 : 20 = 1{,}25 : 0{,}5$"],
          answer: 2,
          explain: "$4 : 20 = \\frac{1}{5}$; $0{,}5 : 1{,}25 = \\frac{50}{125} = \\frac{2}{5}$; $\\frac{3}{5} : \\frac{3}{2} = \\frac{3}{5}\\cdot\\frac{2}{3} = \\frac{2}{5}$." },
        { id: "d3q6", level: "vua", source: "SGK tr.10 – Ví dụ 3",
          q: "Độ dài ba cạnh của một tam giác tỉ lệ với $3;\\ 4;\\ 5$ và chu vi tam giác là $36$ cm. Cạnh lớn nhất dài",
          options: ["$12$ cm", "$15$ cm", "$9$ cm", "$5$ cm"],
          answer: 1,
          explain: "$\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{5} = \\frac{36}{12} = 3$, nên cạnh lớn nhất $z = 15$ cm (hai cạnh kia $9$ cm, $12$ cm)." },
        { id: "d3q7", level: "vua", source: "SBT Bài 21 – BT 6.13",
          q: "Số lượt khách quốc tịch Mỹ đến Việt Nam năm 2014 và năm 2019 tỉ lệ với $317$ và $533$; năm 2019 nhiều hơn năm 2014 là $302\\,400$ lượt. Số lượt khách năm 2014 là",
          options: ["$443\\,800$", "$746\\,200$", "$302\\,400$", "$1\\,400$"],
          answer: 0,
          explain: "$\\frac{x}{317} = \\frac{y}{533} = \\frac{y - x}{216} = \\frac{302\\,400}{216} = 1\\,400$, nên $x = 317\\cdot 1\\,400 = 443\\,800$ (lượt)." },
        { id: "d3q8", level: "vua", source: "SBT Bài 21 – BT 6.10",
          q: "Tìm $x, y$ biết $7x = 3y$ và $y - x = -16$.",
          options: ["$x = 12;\\ y = 28$", "$x = -28;\\ y = -12$", "$x = -3;\\ y = -7$", "$x = -12;\\ y = -28$"],
          answer: 3,
          explain: "$7x = 3y \\Rightarrow \\frac{x}{3} = \\frac{y}{7} = \\frac{y - x}{7 - 3} = \\frac{-16}{4} = -4$. Suy ra $x = -12$, $y = -28$." },
        { id: "d3q9", level: "kho", source: "SGK tr.10 – BT 6.13",
          q: "Tìm $x, y$ biết $\\frac{x}{y} = \\frac{-3}{5}$ và $2x - y = -22$.",
          options: ["$x = -6;\\ y = 10$", "$x = 6;\\ y = -10$", "$x = -3;\\ y = 5$", "$x = -12;\\ y = 20$"],
          answer: 0,
          explain: "Từ $\\frac{x}{y} = \\frac{-3}{5}$ suy ra $\\frac{x}{-3} = \\frac{y}{5}$, do đó $\\frac{2x}{-6} = \\frac{y}{5} = \\frac{2x - y}{-6 - 5} = \\frac{-22}{-11} = 2$. Suy ra $x = -6$, $y = 10$. Thử lại: $2\\cdot(-6) - 10 = -22$." },
        { id: "d3q10", level: "kho", source: "SBT Bài 20 – BT 6.8",
          q: "Cho $\\frac{a}{b} = \\frac{c}{d}$ (các mẫu đều khác $0$). Tỉ số nào sau đây luôn bằng $\\frac{a}{b}$?",
          options: ["$\\frac{a + c}{b - d}$", "$\\frac{2a + c}{2b + d}$", "$\\frac{a + d}{b + c}$", "$\\frac{a\\cdot c}{b + d}$"],
          answer: 1,
          explain: "$\\frac{a}{b} = \\frac{2a}{2b} = \\frac{c}{d}$, theo tính chất dãy tỉ số bằng nhau: $\\frac{2a}{2b} = \\frac{c}{d} = \\frac{2a + c}{2b + d}$." },
        { id: "d3q11", level: "kho", source: "SGK tr.10 – BT 6.16",
          q: "Cho $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{5}$ và $2x + y - z = 10$. Giá trị của $x + y + z$ là",
          options: ["$12$", "$48$", "$24$", "$10$"],
          answer: 2,
          explain: "$\\frac{2x}{6} = \\frac{y}{4} = \\frac{z}{5} = \\frac{2x + y - z}{6 + 4 - 5} = \\frac{10}{5} = 2$. Suy ra $x = 6$, $y = 8$, $z = 10$, nên $x + y + z = 24$." }
      ],
      essay: [
        { id: "d3e1", level: "vua", source: "SBT Bài 20 – BT 6.2", maxPoints: 1.5,
          q: "Tìm $x$ trong các tỉ lệ thức sau:<br>a) $x : 1{,}5 = 4 : 0{,}6$;<br>b) $\\frac{x + 2}{3} = \\frac{8}{-6}$.",
          modelAnswer: "a) $x = \\frac{1{,}5\\cdot 4}{0{,}6} = \\frac{6}{0{,}6} = 10$.<br>" +
                       "b) Từ tính chất của tỉ lệ thức: $(x + 2)\\cdot(-6) = 3\\cdot 8 = 24$.<br>" +
                       "Suy ra $x + 2 = 24 : (-6) = -4$, do đó $x = -4 - 2 = -6$.<br>" +
                       "Vậy a) $x = 10$; b) $x = -6$.",
          rubric: [
            { pts: 0.75, text: "a) Áp dụng đúng tính chất và tìm được $x = 10$." },
            { pts: 0.5, text: "b) Lập đúng $(x + 2)\\cdot(-6) = 24$ và suy ra $x + 2 = -4$." },
            { pts: 0.25, text: "b) Kết quả đúng $x = -6$." }
          ] },
        { id: "d3e2", level: "kho", source: "mới", maxPoints: 1.5,
          q: "Số cây ba lớp 7A, 7B, 7C trồng được tỉ lệ với $4;\\ 5;\\ 6$. Biết lớp 7C trồng nhiều hơn lớp 7A $18$ cây. Tính số cây mỗi lớp trồng được.",
          modelAnswer: "Gọi số cây ba lớp 7A, 7B, 7C trồng được lần lượt là $x, y, z$ (cây, $x, y, z \\in \\mathbb{N}^*$).<br>" +
                       "Theo đề bài: $\\frac{x}{4} = \\frac{y}{5} = \\frac{z}{6}$ và $z - x = 18$.<br>" +
                       "Theo tính chất của dãy tỉ số bằng nhau: $\\frac{x}{4} = \\frac{y}{5} = \\frac{z}{6} = \\frac{z - x}{6 - 4} = \\frac{18}{2} = 9$.<br>" +
                       "Suy ra $x = 9\\cdot 4 = 36$; $y = 9\\cdot 5 = 45$; $z = 9\\cdot 6 = 54$.<br>" +
                       "Vậy lớp 7A trồng $36$ cây, lớp 7B trồng $45$ cây, lớp 7C trồng $54$ cây.",
          rubric: [
            { pts: 0.5, text: "Gọi ẩn và lập đúng $\\frac{x}{4} = \\frac{y}{5} = \\frac{z}{6}$, $z - x = 18$." },
            { pts: 0.5, text: "Áp dụng đúng tính chất dãy tỉ số bằng nhau, tìm được giá trị chung bằng $9$." },
            { pts: 0.5, text: "Tính đúng và kết luận $36$; $45$; $54$ cây." }
          ] }
      ] }
  ]
});
