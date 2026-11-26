(function () {
  registerLesson({
    id: "c6-b21",
    chapter: 6,
    kind: "lesson",
    title: "Bài 21. Tính chất của dãy tỉ số bằng nhau",
    sgkPages: [8, 9],
    sbtPages: [6, 7],
    objectives: [
      "Nhận biết dãy tỉ số bằng nhau và cách viết $a : c : e = b : d : f$",
      "Vận dụng tính chất của dãy tỉ số bằng nhau để tìm hai hay nhiều số khi biết tổng hoặc hiệu của chúng",
      "Giải các bài toán thực tế chia theo tỉ lệ (chia tiền, chia lợi nhuận, trồng cây, …)"
    ],

    theory: [
      {
        heading: "1. Tính chất của dãy hai tỉ số bằng nhau",
        html: "Nếu có tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$ thì ta được thêm hai tỉ số nữa cũng bằng chúng:" +
          "$$\\frac{a}{b} = \\frac{c}{d} = \\frac{a+c}{b+d} = \\frac{a-c}{b-d}$$" +
          "(giả thiết các tỉ số đều có nghĩa, tức là các mẫu khác 0)." +
          "<ul><li>Nói gọn: <b>cộng tử với tử, cộng mẫu với mẫu</b> (hoặc trừ tử cho tử, trừ mẫu cho mẫu) thì vẫn được tỉ số bằng tỉ số ban đầu.</li>" +
          "<li>Ví dụ: $\\frac{2}{5} = \\frac{6}{15}$ nên $\\frac{2+6}{5+15} = \\frac{8}{20} = \\frac{2}{5}$ và $\\frac{2-6}{5-15} = \\frac{-4}{-10} = \\frac{2}{5}$.</li>" +
          "<li>Lí do: đặt $\\frac{a}{b} = \\frac{c}{d} = k$ thì $a = kb,\\ c = kd$, nên $\\frac{a+c}{b+d} = \\frac{k(b+d)}{b+d} = k$.</li></ul>"
      },
      {
        heading: "2. Mở rộng cho dãy tỉ số bằng nhau",
        html: "Với ba (hay nhiều) tỉ số bằng nhau, tính chất vẫn đúng:" +
          "$$\\frac{a}{b} = \\frac{c}{d} = \\frac{e}{f} = \\frac{a+c+e}{b+d+f} = \\frac{a-c+e}{b-d+f}$$" +
          "(giả thiết các tỉ số đều có nghĩa). Dấu cộng/trừ ở tử và ở mẫu phải <b>giống nhau</b> theo từng vị trí." +
          "<ul><li>Khi $\\frac{a}{b} = \\frac{c}{d} = \\frac{e}{f}$, ta nói các số $a, c, e$ <b>tỉ lệ với</b> các số $b, d, f$ và viết $a : c : e = b : d : f$.</li>" +
          "<li>Ví dụ: \"$x, y, z$ tỉ lệ với $3; 5; 7$\" hay \"$x : y : z = 3 : 5 : 7$\" đều có nghĩa là $\\frac{x}{3} = \\frac{y}{5} = \\frac{z}{7}$.</li></ul>"
      },
      {
        heading: "3. Ứng dụng: tìm các số khi biết tổng (hiệu) và tỉ lệ",
        html: "Bài toán mẫu: chia $450$ triệu đồng cho ba người theo tỉ lệ $3 : 5 : 7$." +
          "<ul><li>Gọi số tiền là $x, y, z$: $\\frac{x}{3} = \\frac{y}{5} = \\frac{z}{7}$ và $x + y + z = 450$.</li>" +
          "<li>Áp dụng tính chất: $\\frac{x}{3} = \\frac{y}{5} = \\frac{z}{7} = \\frac{x+y+z}{3+5+7} = \\frac{450}{15} = 30$.</li>" +
          "<li>Suy ra $x = 30 \\cdot 3 = 90$; $y = 30 \\cdot 5 = 150$; $z = 30 \\cdot 7 = 210$ (triệu đồng).</li></ul>"
      }
    ],

    skills: [
      "<b>Các bước giải bài toán chia theo tỉ lệ:</b> (1) gọi ẩn và ghi điều kiện; (2) viết dãy tỉ số bằng nhau; (3) dùng tổng/hiệu đã biết để tính giá trị chung $k$; (4) nhân $k$ với từng mẫu; (5) kết luận, có đơn vị.",
      "<b>Chọn tổng hay hiệu:</b> đề cho $x + y$ thì cộng các mẫu; đề cho $x - y$ thì lấy hiệu các mẫu <b>đúng thứ tự</b>: $\\frac{x}{a} = \\frac{y}{b} = \\frac{x - y}{a - b}$.",
      "<b>Đề cho dạng tích</b> như $5x = 2y$: chuyển về $\\frac{x}{2} = \\frac{y}{5}$ (số đi với $x$ sang làm mẫu của $y$ và ngược lại). Với $4x = 3y = 2z$, chia cả ba cho $\\mathrm{BCNN}(4, 3, 2) = 12$: $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{6}$.",
      "<b>Đề cho dạng $2x + 3y$, $x - y + z$, …:</b> nhân cả tử và mẫu của từng tỉ số với hệ số tương ứng, ví dụ $\\frac{x}{5} = \\frac{2x}{10}$, rồi cộng/trừ cho khớp với điều kiện. Cách khác: đặt chung bằng $k$, thay $x = 5k,\\ y = 3k$ vào điều kiện để tìm $k$.",
      "<b>Hình chữ nhật biết tỉ số hai cạnh và chu vi:</b> nhớ lấy <b>nửa chu vi</b> làm tổng hai cạnh.",
      "<b>Lỗi hay gặp:</b> lấy hiệu mẫu sai thứ tự (dẫn tới sai dấu); quên nhân $k$ với mẫu mà lấy luôn $k$ làm đáp số; dùng chu vi thay cho nửa chu vi; nhầm \"$5x = 2y$\" thành $\\frac{x}{5} = \\frac{y}{2}$."
    ],

    examples: [
      {
        q: "Tìm hai số $x$ và $y$, biết $\\frac{x}{4} = \\frac{y}{7}$ và $x + y = 33$.",
        solution: "Áp dụng tính chất của dãy tỉ số bằng nhau: $\\frac{x}{4} = \\frac{y}{7} = \\frac{x+y}{4+7} = \\frac{33}{11} = 3$.<br>" +
          "Suy ra $x = 3 \\cdot 4 = 12$ và $y = 3 \\cdot 7 = 21$.<br>Thử lại: $12 + 21 = 33$ ✓."
      },
      {
        q: "Tìm hai số $x$ và $y$, biết $3x = 2y$ và $x - y = -7$.",
        solution: "Từ $3x = 2y$ suy ra $\\frac{x}{2} = \\frac{y}{3}$.<br>" +
          "Áp dụng tính chất: $\\frac{x}{2} = \\frac{y}{3} = \\frac{x - y}{2 - 3} = \\frac{-7}{-1} = 7$.<br>" +
          "Suy ra $x = 7 \\cdot 2 = 14$; $y = 7 \\cdot 3 = 21$. Thử lại: $3 \\cdot 14 = 42 = 2 \\cdot 21$ và $14 - 21 = -7$ ✓."
      },
      {
        q: "Ba nhà đầu tư góp vốn theo tỉ lệ $2 : 3 : 4$. Lợi nhuận $72$ triệu đồng được chia theo tỉ lệ góp vốn. Tính số tiền mỗi người nhận.",
        solution: "Gọi số tiền ba người nhận là $x, y, z$ (triệu đồng). Ta có $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4}$ và $x + y + z = 72$.<br>" +
          "$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4} = \\frac{x+y+z}{2+3+4} = \\frac{72}{9} = 8$.<br>" +
          "Suy ra $x = 16$; $y = 24$; $z = 32$. Vậy ba người nhận lần lượt $16$; $24$; $32$ triệu đồng."
      },
      {
        q: "Tìm ba số $x, y, z$, biết $x : y : z = 2 : 3 : 5$ và $x - y + z = 20$.",
        solution: "Ta có $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5} = \\frac{x - y + z}{2 - 3 + 5} = \\frac{20}{4} = 5$.<br>" +
          "Suy ra $x = 10$; $y = 15$; $z = 25$. Thử lại: $10 - 15 + 25 = 20$ ✓."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "mới",
            q: "Từ tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$ (các tỉ số đều có nghĩa), ta suy ra $\\frac{a}{b}$ bằng",
            options: ["$\\frac{a+c}{b+d}$", "$\\frac{a+c}{b \\cdot d}$", "$\\frac{a \\cdot c}{b+d}$", "$\\frac{a+d}{b+c}$"],
            answer: 0,
            explain: "Theo tính chất của dãy tỉ số bằng nhau: cộng tử với tử, mẫu với mẫu: $\\frac{a}{b} = \\frac{c}{d} = \\frac{a+c}{b+d}$."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.8 – HĐ1",
            q: "Cho tỉ lệ thức $\\frac{3}{4} = \\frac{9}{12}$. Tỉ số $\\frac{3+9}{4+12}$ bằng",
            options: ["$\\frac{4}{3}$", "$\\frac{3}{4}$", "$\\frac{1}{4}$", "$3$"],
            answer: 1,
            explain: "$\\frac{3+9}{4+12} = \\frac{12}{16} = \\frac{3}{4}$, đúng bằng các tỉ số trong tỉ lệ thức đã cho."
          },
          {
            id: "d1q3", level: "de", source: "SGK Bài 21 – BT 6.7",
            q: "Hai số $x, y$ thỏa mãn $\\frac{x}{7} = \\frac{y}{9}$ và $x + y = 48$ là",
            options: ["$x = 27;\\ y = 21$", "$x = 24;\\ y = 24$", "$x = 21;\\ y = 27$", "$x = 3;\\ y = 3$"],
            answer: 2,
            explain: "$\\frac{x}{7} = \\frac{y}{9} = \\frac{x+y}{7+9} = \\frac{48}{16} = 3$. Suy ra $x = 21$, $y = 27$."
          },
          {
            id: "d1q4", level: "de", source: "SGK tr.8 – Mở rộng",
            q: "Viết $\\frac{x}{3} = \\frac{y}{5} = \\frac{z}{2}$ dưới dạng tỉ lệ, ta được",
            options: ["$x : y : z = 2 : 5 : 3$", "$x : y : z = 5 : 3 : 2$", "$x : y : z = 3 : 2 : 5$", "$x : y : z = 3 : 5 : 2$"],
            answer: 3,
            explain: "$\\frac{x}{3} = \\frac{y}{5} = \\frac{z}{2}$ nghĩa là $x, y, z$ tỉ lệ với $3; 5; 2$, viết $x : y : z = 3 : 5 : 2$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK Bài 21 – BT 6.8",
            q: "Hai số $x, y$ thỏa mãn $\\frac{x}{13} = \\frac{y}{19}$ và $x - y = -12$ là",
            options: ["$x = 26;\\ y = 38$", "$x = -26;\\ y = -38$", "$x = 38;\\ y = 26$", "$x = 2;\\ y = 2$"],
            answer: 0,
            explain: "$\\frac{x}{13} = \\frac{y}{19} = \\frac{x - y}{13 - 19} = \\frac{-12}{-6} = 2$. Suy ra $x = 26$, $y = 38$. Thử lại: $26 - 38 = -12$ ✓."
          },
          {
            id: "d1q6", level: "vua", source: "SBT Bài 21 – BT 6.10",
            q: "Hai số $x, y$ thỏa mãn $4x = 3y$ và $x + y = 28$ là",
            options: ["$x = 16;\\ y = 12$", "$x = 12;\\ y = 16$", "$x = -12;\\ y = -16$", "$x = 4;\\ y = 24$"],
            answer: 1,
            explain: "Từ $4x = 3y$ suy ra $\\frac{x}{3} = \\frac{y}{4} = \\frac{x+y}{3+4} = \\frac{28}{7} = 4$. Suy ra $x = 12$, $y = 16$ (thử: $4 \\cdot 12 = 48 = 3 \\cdot 16$)."
          },
          {
            id: "d1q7", level: "vua", source: "SGK Bài 21 – BT 6.10",
            q: "Ba lớp 7A, 7B, 7C trồng tổng cộng $180$ cây, số cây của ba lớp tỉ lệ với $4; 5; 6$. Số cây lớp 7C trồng được là",
            options: ["$48$ cây", "$60$ cây", "$72$ cây", "$36$ cây"],
            answer: 2,
            explain: "$\\frac{a}{4} = \\frac{b}{5} = \\frac{c}{6} = \\frac{180}{15} = 12$. Lớp 7C: $c = 12 \\cdot 6 = 72$ cây (7A: $48$, 7B: $60$)."
          },
          {
            id: "d1q8", level: "vua", source: "SBT Bài 21 – BT 6.11",
            q: "Cho $x : y : z = 2 : 3 : 4$ và $x - y + z = 18$. Khi đó",
            options: ["$x = 4;\\ y = 6;\\ z = 8$", "$x = 6;\\ y = 6;\\ z = 6$", "$x = 8;\\ y = 12;\\ z = 16$", "$x = 12;\\ y = 18;\\ z = 24$"],
            answer: 3,
            explain: "$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4} = \\frac{x - y + z}{2 - 3 + 4} = \\frac{18}{3} = 6$. Suy ra $x = 12$, $y = 18$, $z = 24$."
          },
          {
            id: "d1q9", level: "kho", source: "SBT Bài 21 – BT 6.12",
            q: "Một mảnh vườn hình chữ nhật có tỉ số hai cạnh là $\\frac{2}{3}$ và chu vi bằng $40$ m. Diện tích mảnh vườn là",
            options: ["$96$ m²", "$384$ m²", "$100$ m²", "$24$ m²"],
            answer: 0,
            explain: "Nửa chu vi: $a + b = 20$. $\\frac{a}{2} = \\frac{b}{3} = \\frac{20}{5} = 4$ nên $a = 8$, $b = 12$. Diện tích $8 \\cdot 12 = 96$ (m²). ($384$ là kết quả sai khi lấy cả chu vi $40$ làm tổng hai cạnh.)"
          },
          {
            id: "d1q10", level: "kho", source: "SGK Bài 21 – BT 6.9",
            q: "Tỉ số giữa số sản phẩm làm được của hai công nhân là $0{,}8$. Người thứ hai làm nhiều hơn người thứ nhất $6$ sản phẩm. Số sản phẩm của hai người lần lượt là",
            options: ["$30$ và $24$", "$24$ và $30$", "$48$ và $60$", "$8$ và $14$"],
            answer: 1,
            explain: "$\\frac{x}{y} = 0{,}8 = \\frac{4}{5}$ nên $\\frac{x}{4} = \\frac{y}{5} = \\frac{y - x}{5 - 4} = \\frac{6}{1} = 6$. Suy ra $x = 24$, $y = 30$."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK tr.8 – Luyện tập (biến đổi)", maxPoints: 1.5,
            q: "Tìm hai số $x$ và $y$, biết $\\frac{x}{4} = \\frac{y}{7}$ và $y - x = 9$.",
            modelAnswer: "Áp dụng tính chất của dãy tỉ số bằng nhau: $\\frac{x}{4} = \\frac{y}{7} = \\frac{y - x}{7 - 4} = \\frac{9}{3} = 3$.<br>" +
              "Suy ra $x = 3 \\cdot 4 = 12$; $y = 3 \\cdot 7 = 21$.<br>Vậy $x = 12$, $y = 21$ (thử lại: $21 - 12 = 9$).",
            rubric: [
              { pts: 0.5, text: "Viết đúng $\\frac{x}{4} = \\frac{y}{7} = \\frac{y - x}{7 - 4}$." },
              { pts: 0.5, text: "Tính đúng giá trị chung bằng $3$." },
              { pts: 0.5, text: "Tìm đúng $x = 12$, $y = 21$." }
            ]
          },
          {
            id: "d1e2", level: "vua", source: "SGK tr.9 – Vận dụng (biến đổi)", maxPoints: 1.5,
            q: "Ba nhà đầu tư góp vốn mở công ty theo tỉ lệ $3 : 4 : 5$. Cuối năm, lợi nhuận $96$ triệu đồng được chia theo tỉ lệ góp vốn. Tính số tiền lợi nhuận mỗi nhà đầu tư nhận được.",
            modelAnswer: "Gọi số tiền ba nhà đầu tư nhận được là $x, y, z$ (triệu đồng), $x, y, z > 0$.<br>" +
              "Ta có $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{5}$ và $x + y + z = 96$.<br>" +
              "Áp dụng tính chất: $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{5} = \\frac{x+y+z}{3+4+5} = \\frac{96}{12} = 8$.<br>" +
              "Suy ra $x = 24$; $y = 32$; $z = 40$.<br>Vậy ba nhà đầu tư nhận lần lượt $24$; $32$; $40$ triệu đồng.",
            rubric: [
              { pts: 0.5, text: "Gọi ẩn, lập đúng dãy tỉ số bằng nhau và điều kiện tổng $96$." },
              { pts: 0.5, text: "Áp dụng tính chất, tính được giá trị chung $8$." },
              { pts: 0.5, text: "Tính đúng $24$; $32$; $40$ và kết luận." }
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
            q: "Cho $\\frac{a}{b} = \\frac{c}{d} = \\frac{e}{f}$ (các tỉ số đều có nghĩa). Tỉ số nào sau đây cũng bằng các tỉ số đó?",
            options: ["$\\frac{a+c+e}{b \\cdot d \\cdot f}$", "$\\frac{a \\cdot c \\cdot e}{b+d+f}$", "$\\frac{a+c+e}{b+d+f}$", "$\\frac{a+b+c}{d+e+f}$"],
            answer: 2,
            explain: "Tính chất mở rộng: $\\frac{a}{b} = \\frac{c}{d} = \\frac{e}{f} = \\frac{a+c+e}{b+d+f}$ (cộng các tử, cộng các mẫu)."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.8 – HĐ1",
            q: "Cho tỉ lệ thức $\\frac{4}{6} = \\frac{10}{15}$. Tỉ số $\\frac{10-4}{15-6}$ bằng",
            options: ["$\\frac{3}{2}$", "$\\frac{6}{21}$", "$\\frac{2}{5}$", "$\\frac{2}{3}$"],
            answer: 3,
            explain: "$\\frac{10-4}{15-6} = \\frac{6}{9} = \\frac{2}{3}$, bằng $\\frac{4}{6}$ và $\\frac{10}{15}$."
          },
          {
            id: "d2q3", level: "de", source: "SGK Bài 21 – BT 6.7",
            q: "Hai số $x, y$ thỏa mãn $\\frac{x}{2} = \\frac{y}{3}$ và $x + y = 35$ là",
            options: ["$x = 14;\\ y = 21$", "$x = 21;\\ y = 14$", "$x = 7;\\ y = 7$", "$x = 10;\\ y = 25$"],
            answer: 0,
            explain: "$\\frac{x}{2} = \\frac{y}{3} = \\frac{x+y}{5} = \\frac{35}{5} = 7$. Suy ra $x = 14$, $y = 21$."
          },
          {
            id: "d2q4", level: "de", source: "SGK tr.8 – Mở rộng",
            q: "\"Các số $a, b, c$ tỉ lệ với các số $5; 6; 7$\" được viết là",
            options: ["$5a = 6b = 7c$", "$\\frac{a}{5} = \\frac{b}{6} = \\frac{c}{7}$", "$a + 5 = b + 6 = c + 7$", "$\\frac{a}{7} = \\frac{b}{6} = \\frac{c}{5}$"],
            answer: 1,
            explain: "$a, b, c$ tỉ lệ với $5; 6; 7$ nghĩa là $\\frac{a}{5} = \\frac{b}{6} = \\frac{c}{7}$ (hay $a : b : c = 5 : 6 : 7$)."
          },
          {
            id: "d2q5", level: "vua", source: "SGK Bài 21 – BT 6.8",
            q: "Hai số $x, y$ thỏa mãn $\\frac{x}{5} = \\frac{y}{8}$ và $y - x = 15$ là",
            options: ["$x = 40;\\ y = 25$", "$x = -25;\\ y = -40$", "$x = 25;\\ y = 40$", "$x = 5;\\ y = 20$"],
            answer: 2,
            explain: "$\\frac{x}{5} = \\frac{y}{8} = \\frac{y - x}{8 - 5} = \\frac{15}{3} = 5$. Suy ra $x = 25$, $y = 40$."
          },
          {
            id: "d2q6", level: "vua", source: "SBT Bài 21 – BT 6.10",
            q: "Hai số $x, y$ thỏa mãn $7x = 3y$ và $x + y = 30$ là",
            options: ["$x = 21;\\ y = 9$", "$x = 3;\\ y = 27$", "$x = 15;\\ y = 15$", "$x = 9;\\ y = 21$"],
            answer: 3,
            explain: "Từ $7x = 3y$ suy ra $\\frac{x}{3} = \\frac{y}{7} = \\frac{x+y}{10} = \\frac{30}{10} = 3$. Suy ra $x = 9$, $y = 21$ (thử: $7 \\cdot 9 = 63 = 3 \\cdot 21$)."
          },
          {
            id: "d2q7", level: "vua", source: "SBT Bài 21 – BT 6.14",
            q: "Ba bạn góp tổng cộng $150$ nghìn đồng ủng hộ bạn khó khăn, số tiền góp theo thứ tự tỉ lệ với $2; 3; 5$. Số tiền ba bạn góp lần lượt là",
            options: ["$30;\\ 45;\\ 75$ nghìn đồng", "$50;\\ 50;\\ 50$ nghìn đồng", "$20;\\ 30;\\ 50$ nghìn đồng", "$75;\\ 45;\\ 30$ nghìn đồng"],
            answer: 0,
            explain: "$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5} = \\frac{150}{10} = 15$. Suy ra $30$; $45$; $75$ nghìn đồng."
          },
          {
            id: "d2q8", level: "vua", source: "mới",
            q: "Cho $\\frac{x}{3} = \\frac{y}{5} = \\frac{z}{6}$ và $x + y + z = -42$. Giá trị của $z$ là",
            options: ["$18$", "$-18$", "$-3$", "$-15$"],
            answer: 1,
            explain: "$\\frac{x}{3} = \\frac{y}{5} = \\frac{z}{6} = \\frac{-42}{14} = -3$. Suy ra $z = -3 \\cdot 6 = -18$ (còn $x = -9$, $y = -15$)."
          },
          {
            id: "d2q9", level: "kho", source: "SBT Bài 21 – BT 6.13",
            q: "Số khách đến một khu du lịch trong năm thứ nhất và năm thứ hai tỉ lệ với $5; 8$. Năm thứ hai nhiều hơn năm thứ nhất $1\\,200$ lượt khách. Số lượt khách năm thứ hai là",
            options: ["$2\\,000$", "$4\\,800$", "$3\\,200$", "$1\\,920$"],
            answer: 2,
            explain: "$\\frac{x}{5} = \\frac{y}{8} = \\frac{y - x}{8 - 5} = \\frac{1\\,200}{3} = 400$. Năm thứ hai: $y = 400 \\cdot 8 = 3\\,200$ lượt (năm thứ nhất $2\\,000$)."
          },
          {
            id: "d2q10", level: "kho", source: "SBT Bài 21 – BT 6.11",
            q: "Cho $x : y : z = 1 : 2 : 3$ và $2x + y - z = 12$. Giá trị của $x$ là",
            options: ["$4$", "$6$", "$24$", "$12$"],
            answer: 3,
            explain: "$\\frac{x}{1} = \\frac{y}{2} = \\frac{z}{3}$ nên $\\frac{2x}{2} = \\frac{y}{2} = \\frac{z}{3} = \\frac{2x + y - z}{2 + 2 - 3} = \\frac{12}{1} = 12$. Suy ra $x = 12$ ($y = 24$, $z = 36$)."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SBT Bài 21 – BT 6.11 (biến đổi)", maxPoints: 1.5,
            q: "Tìm ba số $x, y, z$, biết $\\frac{x}{2} = \\frac{y}{4} = \\frac{z}{5}$ và $x - y + z = 18$.",
            modelAnswer: "Áp dụng tính chất của dãy tỉ số bằng nhau:<br>" +
              "$\\frac{x}{2} = \\frac{y}{4} = \\frac{z}{5} = \\frac{x - y + z}{2 - 4 + 5} = \\frac{18}{3} = 6$.<br>" +
              "Suy ra $x = 12$; $y = 24$; $z = 30$. Thử lại: $12 - 24 + 30 = 18$ ✓.",
            rubric: [
              { pts: 0.5, text: "Viết đúng $\\frac{x - y + z}{2 - 4 + 5}$ (dấu ở mẫu khớp với dấu ở tử)." },
              { pts: 0.5, text: "Tính đúng giá trị chung $6$." },
              { pts: 0.5, text: "Tìm đúng $x = 12$, $y = 24$, $z = 30$." }
            ]
          },
          {
            id: "d2e2", level: "vua", source: "SGK Bài 21 – BT 6.9 (biến đổi)", maxPoints: 1.5,
            q: "Tỉ số giữa số sản phẩm làm được của hai công nhân là $0{,}75$. Hỏi mỗi người làm được bao nhiêu sản phẩm, biết người này làm nhiều hơn người kia $15$ sản phẩm?",
            modelAnswer: "Gọi số sản phẩm của người thứ nhất và người thứ hai là $x, y$ ($x, y \\in \\mathbb{N}^*$), với $\\frac{x}{y} = 0{,}75 = \\frac{3}{4}$, nên $x \\lt y$ và $y - x = 15$.<br>" +
              "Từ $\\frac{x}{y} = \\frac{3}{4}$ suy ra $\\frac{x}{3} = \\frac{y}{4} = \\frac{y - x}{4 - 3} = \\frac{15}{1} = 15$.<br>" +
              "Suy ra $x = 45$; $y = 60$.<br>Vậy hai người làm được $45$ và $60$ sản phẩm.",
            rubric: [
              { pts: 0.5, text: "Đổi $0{,}75 = \\frac{3}{4}$, lập được $\\frac{x}{3} = \\frac{y}{4}$ và $y - x = 15$." },
              { pts: 0.5, text: "Áp dụng tính chất, được giá trị chung $15$." },
              { pts: 0.5, text: "Kết luận đúng $45$ và $60$ sản phẩm." }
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
            q: "Từ tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$ (các tỉ số đều có nghĩa), ta suy ra",
            options: ["$\\frac{a}{b} = \\frac{a-c}{b+d}$", "$\\frac{a}{b} = \\frac{a+c}{b-d}$", "$\\frac{a}{b} = \\frac{a-d}{b-c}$", "$\\frac{a}{b} = \\frac{a-c}{b-d}$"],
            answer: 3,
            explain: "Trừ tử cho tử, trừ mẫu cho mẫu (cùng thứ tự): $\\frac{a}{b} = \\frac{c}{d} = \\frac{a-c}{b-d}$."
          },
          {
            id: "d3q2", level: "de", source: "mới",
            q: "Dãy nào sau đây là dãy tỉ số bằng nhau?",
            options: ["$\\frac{1}{2} = \\frac{3}{6} = \\frac{5}{10}$", "$\\frac{1}{2} = \\frac{2}{3} = \\frac{3}{4}$", "$\\frac{2}{3} = \\frac{4}{6} = \\frac{6}{8}$", "$\\frac{3}{5} = \\frac{6}{10} = \\frac{9}{12}$"],
            answer: 0,
            explain: "$\\frac{3}{6} = \\frac{5}{10} = \\frac{1}{2}$. Các dãy khác sai vì $\\frac{6}{8} = \\frac{3}{4} \\ne \\frac{2}{3}$, $\\frac{9}{12} = \\frac{3}{4} \\ne \\frac{3}{5}$, còn $\\frac{1}{2} \\ne \\frac{2}{3}$."
          },
          {
            id: "d3q3", level: "de", source: "SGK Bài 21 – BT 6.7",
            q: "Hai số $x, y$ thỏa mãn $\\frac{x}{4} = \\frac{y}{6}$ và $x + y = 50$ là",
            options: ["$x = 30;\\ y = 20$", "$x = 20;\\ y = 30$", "$x = 5;\\ y = 5$", "$x = 25;\\ y = 25$"],
            answer: 1,
            explain: "$\\frac{x}{4} = \\frac{y}{6} = \\frac{50}{10} = 5$. Suy ra $x = 20$, $y = 30$."
          },
          {
            id: "d3q4", level: "de", source: "SGK tr.8 – Mở rộng",
            q: "Cho $x : y : z = 2 : 3 : 4$. Khẳng định nào sau đây đúng?",
            options: ["$2x = 3y = 4z$", "$\\frac{x}{4} = \\frac{y}{3} = \\frac{z}{2}$", "$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4}$", "$x + 2 = y + 3 = z + 4$"],
            answer: 2,
            explain: "$x : y : z = 2 : 3 : 4$ nghĩa là $x, y, z$ tỉ lệ với $2; 3; 4$, tức $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4}$."
          },
          {
            id: "d3q5", level: "vua", source: "SGK Bài 21 – BT 6.8",
            q: "Hai số $x, y$ thỏa mãn $\\frac{x}{9} = \\frac{y}{4}$ và $x - y = 20$ là",
            options: ["$x = 16;\\ y = 36$", "$x = -36;\\ y = -16$", "$x = 9;\\ y = 4$", "$x = 36;\\ y = 16$"],
            answer: 3,
            explain: "$\\frac{x}{9} = \\frac{y}{4} = \\frac{x - y}{9 - 4} = \\frac{20}{5} = 4$. Suy ra $x = 36$, $y = 16$."
          },
          {
            id: "d3q6", level: "vua", source: "SBT tr.6 – Ví dụ 1 (biến đổi)",
            q: "Hai số $x, y$ thỏa mãn $3x = 5y$ và $x + y = -16$ là",
            options: ["$x = -10;\\ y = -6$", "$x = -6;\\ y = -10$", "$x = 10;\\ y = 6$", "$x = -8;\\ y = -8$"],
            answer: 0,
            explain: "Từ $3x = 5y$ suy ra $\\frac{x}{5} = \\frac{y}{3} = \\frac{x+y}{8} = \\frac{-16}{8} = -2$. Suy ra $x = -10$, $y = -6$ (thử: $3 \\cdot (-10) = -30 = 5 \\cdot (-6)$)."
          },
          {
            id: "d3q7", level: "vua", source: "SGK tr.9 – Ví dụ 2 (biến đổi)",
            q: "Ba người góp $600$ triệu đồng theo tỉ lệ $2 : 3 : 5$. Người góp nhiều nhất đã góp",
            options: ["$200$ triệu đồng", "$300$ triệu đồng", "$180$ triệu đồng", "$120$ triệu đồng"],
            answer: 1,
            explain: "$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5} = \\frac{600}{10} = 60$. Người góp nhiều nhất: $z = 60 \\cdot 5 = 300$ triệu đồng."
          },
          {
            id: "d3q8", level: "vua", source: "mới",
            q: "Một tam giác có chu vi $45$ cm, độ dài ba cạnh tỉ lệ với $3; 5; 7$. Cạnh dài nhất của tam giác là",
            options: ["$15$ cm", "$9$ cm", "$21$ cm", "$7$ cm"],
            answer: 2,
            explain: "$\\frac{a}{3} = \\frac{b}{5} = \\frac{c}{7} = \\frac{45}{15} = 3$. Cạnh dài nhất $c = 3 \\cdot 7 = 21$ cm."
          },
          {
            id: "d3q9", level: "kho", source: "SBT Bài 21 – BT 6.12",
            q: "Một mảnh vườn hình chữ nhật có tỉ số hai cạnh là $\\frac{3}{4}$ và chu vi bằng $56$ m. Diện tích mảnh vườn là",
            options: ["$768$ m²", "$196$ m²", "$48$ m²", "$192$ m²"],
            answer: 3,
            explain: "Nửa chu vi $a + b = 28$; $\\frac{a}{3} = \\frac{b}{4} = \\frac{28}{7} = 4$ nên $a = 12$, $b = 16$. Diện tích $12 \\cdot 16 = 192$ (m²). ($768$ là sai lầm khi lấy $56$ làm tổng hai cạnh.)"
          },
          {
            id: "d3q10", level: "kho", source: "SBT Bài 21 – BT 6.11",
            q: "Cho $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{5}$ và $2x - y + z = 21$. Giá trị của $z$ là",
            options: ["$15$", "$3$", "$21$", "$35$"],
            answer: 0,
            explain: "$\\frac{2x}{6} = \\frac{y}{4} = \\frac{z}{5} = \\frac{2x - y + z}{6 - 4 + 5} = \\frac{21}{7} = 3$. Suy ra $z = 15$ ($x = 9$, $y = 12$)."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK tr.9 – Ví dụ 2 (biến đổi)", maxPoints: 1.5,
            q: "Tìm ba số $x, y, z$, biết $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{6}$ và $x + y + z = 52$.",
            modelAnswer: "Áp dụng tính chất của dãy tỉ số bằng nhau:<br>" +
              "$\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{6} = \\frac{x+y+z}{3+4+6} = \\frac{52}{13} = 4$.<br>" +
              "Suy ra $x = 12$; $y = 16$; $z = 24$.",
            rubric: [
              { pts: 0.5, text: "Áp dụng đúng tính chất (cộng tử, cộng mẫu)." },
              { pts: 0.5, text: "Tính đúng giá trị chung $4$." },
              { pts: 0.5, text: "Tìm đúng $x = 12$, $y = 16$, $z = 24$." }
            ]
          },
          {
            id: "d3e2", level: "vua", source: "SGK Bài 21 – BT 6.10 (biến đổi)", maxPoints: 1.5,
            q: "Ba lớp 7A, 7B, 7C quyên góp được tất cả $90$ quyển sách. Tính số sách mỗi lớp quyên góp, biết số sách của ba lớp tỉ lệ với $4; 5; 6$.",
            modelAnswer: "Gọi số sách của lớp 7A, 7B, 7C lần lượt là $a, b, c$ (quyển), $a, b, c \\in \\mathbb{N}^*$.<br>" +
              "Ta có $\\frac{a}{4} = \\frac{b}{5} = \\frac{c}{6}$ và $a + b + c = 90$.<br>" +
              "$\\frac{a}{4} = \\frac{b}{5} = \\frac{c}{6} = \\frac{a+b+c}{4+5+6} = \\frac{90}{15} = 6$.<br>" +
              "Suy ra $a = 24$; $b = 30$; $c = 36$.<br>Vậy lớp 7A góp $24$ quyển, 7B góp $30$ quyển, 7C góp $36$ quyển.",
            rubric: [
              { pts: 0.5, text: "Gọi ẩn, lập đúng dãy tỉ số và tổng $90$." },
              { pts: 0.5, text: "Tính đúng giá trị chung $6$." },
              { pts: 0.5, text: "Kết luận đúng $24$; $30$; $36$ quyển." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "SBT Bài 21 – BT 6.15",
            q: "Hai số $x, y$ thỏa mãn $2x = 3y$ và $3x + 2y = 26$ là",
            options: ["$x = 4;\\ y = 6$", "$x = 6;\\ y = 4$", "$x = 3;\\ y = 2$", "$x = 2;\\ y = 10$"],
            answer: 1,
            explain: "Từ $2x = 3y$ suy ra $\\frac{x}{3} = \\frac{y}{2}$, hay $\\frac{3x}{9} = \\frac{2y}{4} = \\frac{3x + 2y}{13} = \\frac{26}{13} = 2$. Suy ra $x = 6$, $y = 4$."
          },
          {
            id: "d4q2", level: "vua", source: "SBT Bài 21 – BT 6.10",
            q: "Hai số $x, y$ thỏa mãn $3x = 7y$ và $x - y = -16$ là",
            options: ["$x = 28;\\ y = 12$", "$x = -12;\\ y = -28$", "$x = -28;\\ y = -12$", "$x = -4;\\ y = 12$"],
            answer: 2,
            explain: "Từ $3x = 7y$ suy ra $\\frac{x}{7} = \\frac{y}{3} = \\frac{x - y}{7 - 3} = \\frac{-16}{4} = -4$. Suy ra $x = -28$, $y = -12$."
          },
          {
            id: "d4q3", level: "vua", source: "SBT Bài 21 – BT 6.11 (biến đổi)",
            q: "Cho $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5}$ và $2x + 3y - z = 24$. Giá trị của $y$ là",
            options: ["$3$", "$6$", "$15$", "$9$"],
            answer: 3,
            explain: "Đặt giá trị chung là $k$: $x = 2k$, $y = 3k$, $z = 5k$. Khi đó $4k + 9k - 5k = 8k = 24$ nên $k = 3$, $y = 9$."
          },
          {
            id: "d4q4", level: "kho", source: "mới",
            q: "Cho $4x = 3y = 2z$ và $x + y + z = 39$. Khi đó",
            options: ["$x = 9;\\ y = 12;\\ z = 18$", "$x = 18;\\ y = 12;\\ z = 9$", "$x = 12;\\ y = 9;\\ z = 18$", "$x = 13;\\ y = 13;\\ z = 13$"],
            answer: 0,
            explain: "Chia cho $12$: $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{6} = \\frac{39}{13} = 3$. Suy ra $x = 9$, $y = 12$, $z = 18$ (thử: $36 = 36 = 36$)."
          },
          {
            id: "d4q5", level: "kho", source: "SBT Bài 21 – BT 6.16",
            q: "Từ tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$ (các tỉ số đều có nghĩa), tỉ lệ thức nào sau đây <b>luôn</b> đúng?",
            options: ["$\\frac{a}{a+b} = \\frac{c}{c+b}$", "$\\frac{a}{2a+b} = \\frac{c}{2c+d}$", "$\\frac{a+1}{b} = \\frac{c+1}{d}$", "$\\frac{a}{b+d} = \\frac{c}{b+d}$"],
            answer: 1,
            explain: "Đặt $\\frac{a}{b} = \\frac{c}{d} = k$: $a = kb$, $c = kd$. Khi đó $\\frac{a}{2a+b} = \\frac{kb}{(2k+1)b} = \\frac{k}{2k+1}$ và $\\frac{c}{2c+d} = \\frac{k}{2k+1}$. Các phương án khác sai, ví dụ với $\\frac{1}{2} = \\frac{2}{4}$."
          },
          {
            id: "d4q6", level: "kho", source: "SBT Bài 21 – BT 6.13 (biến đổi)",
            q: "Số lượt khách đến một tỉnh trong năm 2022 và năm 2023 tỉ lệ với $7; 11$. Năm 2023 nhiều hơn năm 2022 là $48\\,000$ lượt. Tổng số lượt khách của hai năm là",
            options: ["$132\\,000$", "$84\\,000$", "$216\\,000$", "$192\\,000$"],
            answer: 2,
            explain: "$\\frac{x}{7} = \\frac{y}{11} = \\frac{y - x}{4} = \\frac{48\\,000}{4} = 12\\,000$. Suy ra $x = 84\\,000$, $y = 132\\,000$; tổng $216\\,000$ lượt."
          },
          {
            id: "d4q7", level: "kho", source: "mới",
            q: "Tìm $x, y$ biết $\\frac{x}{2} = \\frac{y}{3}$ và $x \\cdot y = 54$.",
            options: ["Chỉ có $x = 6;\\ y = 9$", "Chỉ có $x = -6;\\ y = -9$", "$x = 9;\\ y = 6$ hoặc $x = -9;\\ y = -6$", "$x = 6;\\ y = 9$ hoặc $x = -6;\\ y = -9$"],
            answer: 3,
            explain: "Đặt $\\frac{x}{2} = \\frac{y}{3} = k$: $x = 2k$, $y = 3k$, nên $6k^2 = 54$, $k^2 = 9$, $k = 3$ hoặc $k = -3$. Vậy $(x; y) = (6; 9)$ hoặc $(-6; -9)$. Không dùng được tính chất cộng tử – mẫu cho tích."
          },
          {
            id: "d4q8", level: "kho", source: "mới",
            q: "Ba số dương $x, y, z$ tỉ lệ với $2; 3; 4$ và $x^2 + y^2 + z^2 = 116$. Ba số đó là",
            options: ["$4;\\ 6;\\ 8$", "$8;\\ 12;\\ 16$", "$2;\\ 3;\\ 4$", "$6;\\ 9;\\ 12$"],
            answer: 0,
            explain: "$x = 2k$, $y = 3k$, $z = 4k$ ($k > 0$): $4k^2 + 9k^2 + 16k^2 = 29k^2 = 116$, nên $k^2 = 4$, $k = 2$. Vậy $x = 4$, $y = 6$, $z = 8$."
          },
          {
            id: "d4q9", level: "kho", source: "mới",
            q: "Chia số $260$ thành ba phần tỉ lệ với $\\frac{1}{2};\\ \\frac{1}{3};\\ \\frac{1}{4}$. Phần lớn nhất là",
            options: ["$130$", "$120$", "$80$", "$60$"],
            answer: 1,
            explain: "$\\frac{1}{2} : \\frac{1}{3} : \\frac{1}{4} = 6 : 4 : 3$ (nhân với $12$). Nên $\\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3} = \\frac{260}{13} = 20$; phần lớn nhất $x = 120$ (còn $80$ và $60$)."
          },
          {
            id: "d4q10", level: "kho", source: "SBT Bài 21 – BT 6.13 (biến đổi)",
            q: "Số học sinh ba khối 6, 7, 8 của một trường tỉ lệ với $9; 8; 7$. Khối 6 nhiều hơn khối 8 là $40$ học sinh. Tổng số học sinh của ba khối là",
            options: ["$240$", "$960$", "$480$", "$500$"],
            answer: 2,
            explain: "$\\frac{a}{9} = \\frac{b}{8} = \\frac{c}{7} = \\frac{a - c}{9 - 7} = \\frac{40}{2} = 20$. Tổng $a + b + c = 20 \\cdot (9 + 8 + 7) = 480$ học sinh ($180$; $160$; $140$)."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 21 – BT 6.16 (biến đổi)", maxPoints: 1.5,
            q: "Cho tỉ lệ thức $\\frac{a}{b} = \\frac{c}{d}$ (giả thiết các tỉ số đều có nghĩa). Chứng minh rằng $\\frac{2a + 3b}{2a - 3b} = \\frac{2c + 3d}{2c - 3d}$.",
            modelAnswer: "Đặt $\\frac{a}{b} = \\frac{c}{d} = k$, suy ra $a = kb$, $c = kd$.<br>" +
              "Ta có $\\frac{2a + 3b}{2a - 3b} = \\frac{2kb + 3b}{2kb - 3b} = \\frac{(2k+3)b}{(2k-3)b} = \\frac{2k+3}{2k-3}$.<br>" +
              "Tương tự $\\frac{2c + 3d}{2c - 3d} = \\frac{(2k+3)d}{(2k-3)d} = \\frac{2k+3}{2k-3}$.<br>" +
              "Do đó $\\frac{2a + 3b}{2a - 3b} = \\frac{2c + 3d}{2c - 3d}$.<br>" +
              "(Cách khác: từ $\\frac{a}{b} = \\frac{c}{d}$ suy ra $\\frac{a}{c} = \\frac{b}{d} = \\frac{2a}{2c} = \\frac{3b}{3d} = \\frac{2a+3b}{2c+3d} = \\frac{2a-3b}{2c-3d}$, rồi hoán vị trung tỉ.)",
            rubric: [
              { pts: 0.5, text: "Đặt $k$ và biểu diễn $a = kb$, $c = kd$ (hoặc lập được dãy tỉ số phù hợp)." },
              { pts: 0.5, text: "Biến đổi đúng vế trái về $\\frac{2k+3}{2k-3}$." },
              { pts: 0.5, text: "Biến đổi đúng vế phải và kết luận." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 21 – BT 6.15 (biến đổi)", maxPoints: 1.5,
            q: "Tìm hai số $x$ và $y$, biết $2x = 5y$ và $3x - 4y = 21$.",
            modelAnswer: "Từ $2x = 5y$ suy ra $\\frac{x}{5} = \\frac{y}{2}$, hay $\\frac{3x}{15} = \\frac{4y}{8}$.<br>" +
              "Áp dụng tính chất của dãy tỉ số bằng nhau: $\\frac{3x}{15} = \\frac{4y}{8} = \\frac{3x - 4y}{15 - 8} = \\frac{21}{7} = 3$.<br>" +
              "Suy ra $\\frac{x}{5} = 3$ nên $x = 15$; $\\frac{y}{2} = 3$ nên $y = 6$.<br>Thử lại: $2 \\cdot 15 = 30 = 5 \\cdot 6$; $3 \\cdot 15 - 4 \\cdot 6 = 45 - 24 = 21$ ✓.",
            rubric: [
              { pts: 0.5, text: "Chuyển đúng $2x = 5y$ thành $\\frac{x}{5} = \\frac{y}{2}$." },
              { pts: 0.5, text: "Nhân hệ số để có $\\frac{3x}{15} = \\frac{4y}{8}$ và tính được giá trị chung $3$." },
              { pts: 0.5, text: "Tìm đúng $x = 15$, $y = 6$." }
            ]
          }
        ]
      }
    ]
  });
})();
