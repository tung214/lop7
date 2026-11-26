(function () {
  // Bảng giá trị hai dòng: tbl(["$x$", 1, 2], ["$y$", 3, 4])
  function tbl() {
    var rows = Array.prototype.slice.call(arguments);
    var s = '<table class="tbl" style="border-collapse:collapse;margin:6px 0">';
    rows.forEach(function (r) {
      s += '<tr>' + r.map(function (c, i) {
        return '<td style="border:1px solid currentColor;padding:3px 10px;text-align:center' + (i === 0 ? ';font-weight:bold' : '') + '">' + c + '</td>';
      }).join('') + '</tr>';
    });
    return s + '</table>';
  }

  registerLesson({
    id: "c6-b22",
    chapter: 6,
    kind: "lesson",
    title: "Bài 22. Đại lượng tỉ lệ thuận",
    sgkPages: [11, 14],
    sbtPages: [8, 11],
    objectives: [
      "Nhận biết hai đại lượng tỉ lệ thuận, tìm hệ số tỉ lệ",
      "Viết công thức liên hệ $y = ax$, tính một đại lượng khi biết đại lượng kia",
      "Điền bảng giá trị và kiểm tra hai đại lượng có tỉ lệ thuận hay không",
      "Giải bài toán biết tổng/hiệu và bài toán chia một số thành các phần tỉ lệ thuận"
    ],

    theory: [
      {
        heading: "1. Định nghĩa",
        html: "Nếu đại lượng $y$ liên hệ với đại lượng $x$ theo công thức $y = ax$ ($a$ là hằng số <b>khác 0</b>) thì ta nói $y$ <b>tỉ lệ thuận</b> với $x$ theo <b>hệ số tỉ lệ</b> $a$." +
          "<ul><li>Ví dụ: ô tô chạy đều $60$ km/h thì quãng đường $s = 60t$, nên $s$ tỉ lệ thuận với thời gian $t$ theo hệ số $60$.</li>" +
          "<li>Nếu $y$ tỉ lệ thuận với $x$ theo hệ số $a$ thì $x$ tỉ lệ thuận với $y$ theo hệ số $\\frac{1}{a}$ (vì $y = ax \\Rightarrow x = \\frac{1}{a}y$). Ta nói gọn: $x$ và $y$ là hai đại lượng tỉ lệ thuận.</li>" +
          "<li>Các công thức như $y = x + 3$, $y = \\frac{6}{x}$, $y = x^2$ <b>không</b> cho hai đại lượng tỉ lệ thuận.</li></ul>"
      },
      {
        heading: "2. Tính chất",
        html: "Nếu $y$ tỉ lệ thuận với $x$ thì:" +
          "<ul><li>Tỉ số hai giá trị tương ứng luôn không đổi và bằng hệ số tỉ lệ: $\\frac{y_1}{x_1} = \\frac{y_2}{x_2} = \\frac{y_3}{x_3} = \\ldots = a$.</li>" +
          "<li>Tỉ số hai giá trị bất kì của đại lượng này bằng tỉ số hai giá trị tương ứng của đại lượng kia: $\\frac{y_1}{y_2} = \\frac{x_1}{x_2}$; $\\ \\frac{y_1}{y_3} = \\frac{x_1}{x_3}$; …</li></ul>" +
          "Ví dụ: với $y = 5x$ ta có bảng" +
          tbl(["$x$", "$2$", "$3$", "$4$"], ["$y$", "$10$", "$15$", "$20$"]) +
          "và $\\frac{10}{2} = \\frac{15}{3} = \\frac{20}{4} = 5$."
      },
      {
        heading: "3. Một số bài toán về đại lượng tỉ lệ thuận",
        html: "<ul><li><b>Bước 1:</b> nhận ra hai đại lượng tỉ lệ thuận trong bài (ví dụ: khối lượng của vật đồng chất tỉ lệ thuận với thể tích; số sản phẩm tỉ lệ thuận với số công nhân khi năng suất như nhau; tiền mua tỉ lệ thuận với số lượng hàng khi đơn giá không đổi).</li>" +
          "<li><b>Bước 2:</b> gọi ẩn, lập dãy tỉ số bằng nhau, ví dụ $\\frac{x}{25} = \\frac{y}{30}$, kèm điều kiện tổng/hiệu.</li>" +
          "<li><b>Bước 3:</b> dùng tính chất dãy tỉ số bằng nhau: $\\frac{x}{25} = \\frac{y}{30} = \\frac{y - x}{30 - 25}$ hoặc $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c} = \\frac{x + y + z}{a + b + c}$.</li>" +
          "<li><b>Chia số $N$ thành ba phần tỉ lệ thuận với $a; b; c$</b> nghĩa là tìm $x, y, z$ sao cho $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c}$ và $x + y + z = N$.</li></ul>"
      }
    ],

    skills: [
      "<b>Tìm hệ số tỉ lệ:</b> biết một cặp giá trị tương ứng $(x_0; y_0)$ với $x_0 \\ne 0$ thì $a = \\frac{y_0}{x_0}$. Chú ý thứ tự: hệ số của $y$ đối với $x$ là $\\frac{y}{x}$, còn của $x$ đối với $y$ là $\\frac{x}{y}$.",
      "<b>Điền bảng:</b> tìm $a$ từ cột đã đủ hai số; biết $x$ thì $y = ax$, biết $y$ thì $x = \\frac{y}{a}$.",
      "<b>Kiểm tra bảng có tỉ lệ thuận không:</b> tính tất cả các tỉ số $\\frac{y}{x}$; chỉ cần <b>một</b> tỉ số khác là kết luận không tỉ lệ thuận.",
      "<b>Bắc cầu:</b> $y = ax$ và $x = bz$ thì $y = (ab)z$: $y$ tỉ lệ thuận với $z$ theo hệ số $ab$.",
      "<b>Bài toán tổng/hiệu:</b> gọi ẩn, lập $\\frac{x}{m} = \\frac{y}{n}$, rồi chia tổng (hiệu) các ẩn cho tổng (hiệu) tương ứng của các mẫu.",
      "<b>Chia theo phân số:</b> chia tỉ lệ thuận với $\\frac{1}{2}; \\frac{2}{3}; \\frac{3}{4}$ thì quy đồng ($\\frac{6}{12}; \\frac{8}{12}; \\frac{9}{12}$) và chia tỉ lệ thuận với $6; 8; 9$.",
      "<b>Lỗi hay gặp:</b> nhầm $\\frac{y}{x}$ với $\\frac{x}{y}$; quên đổi đơn vị (tạ, tấn sang kg); cho rằng \"cùng tăng\" là đủ để tỉ lệ thuận (ví dụ $y = x + 3$ cùng tăng nhưng không tỉ lệ thuận)."
    ],

    examples: [
      {
        q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận, khi $x = 6$ thì $y = -4$.<br>a) Tìm hệ số tỉ lệ của $y$ đối với $x$ và viết công thức tính $y$ theo $x$.<br>b) Tính $y$ khi $x = 9$.<br>c) Tính $x$ khi $y = 1{,}2$.",
        solution: "a) $a = \\frac{y}{x} = \\frac{-4}{6} = -\\frac{2}{3}$. Do đó $y = -\\frac{2}{3}x$.<br>" +
          "b) Khi $x = 9$: $y = -\\frac{2}{3} \\cdot 9 = -6$.<br>" +
          "c) Từ $y = -\\frac{2}{3}x$ suy ra $x = -\\frac{3}{2}y$. Khi $y = 1{,}2$: $x = -\\frac{3}{2} \\cdot 1{,}2 = -1{,}8$."
      },
      {
        q: "Hai thanh nhôm đồng chất có thể tích $12\\ \\text{cm}^3$ và $18\\ \\text{cm}^3$. Thanh lớn nặng hơn thanh nhỏ $16{,}2$ g. Mỗi thanh nặng bao nhiêu gam?",
        solution: "Gọi khối lượng hai thanh lần lượt là $x, y$ (g). Ta có $y - x = 16{,}2$.<br>" +
          "Khối lượng vật đồng chất tỉ lệ thuận với thể tích nên $\\frac{x}{12} = \\frac{y}{18}$.<br>" +
          "Theo tính chất dãy tỉ số bằng nhau: $\\frac{x}{12} = \\frac{y}{18} = \\frac{y - x}{18 - 12} = \\frac{16{,}2}{6} = 2{,}7$.<br>" +
          "Suy ra $x = 2{,}7 \\cdot 12 = 32{,}4$ (g); $y = 2{,}7 \\cdot 18 = 48{,}6$ (g)."
      },
      {
        q: "Chia số $360$ thành ba phần tỉ lệ thuận với $3; 4; 5$.",
        solution: "Gọi ba phần là $x, y, z$. Ta có $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{5}$ và $x + y + z = 360$.<br>" +
          "$\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{5} = \\frac{x + y + z}{3 + 4 + 5} = \\frac{360}{12} = 30$.<br>" +
          "Suy ra $x = 90$; $y = 120$; $z = 150$."
      },
      {
        q: "Cho $y$ tỉ lệ thuận với $x$ theo hệ số $3$, $x$ tỉ lệ thuận với $z$ theo hệ số $-2$. Hỏi $y$ có tỉ lệ thuận với $z$ không? Nếu có, hệ số tỉ lệ bằng bao nhiêu?",
        solution: "Ta có $y = 3x$ và $x = -2z$. Thay vào: $y = 3 \\cdot (-2z) = -6z$.<br>" +
          "Vậy $y$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $-6$."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.11 – Định nghĩa",
            q: "Công thức nào sau đây cho biết $y$ tỉ lệ thuận với $x$?",
            options: ["$y = \\frac{4}{x}$", "$y = x + 4$", "$y = 4x$", "$y = x^2$"],
            answer: 2,
            explain: "$y = 4x$ có dạng $y = ax$ với $a = 4 \\ne 0$. Các công thức còn lại không có dạng $y = ax$."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.11 – Chú ý",
            q: "Nếu $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $5$ thì $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ",
            options: ["$\\frac{1}{5}$", "$5$", "$-5$", "$-\\frac{1}{5}$"],
            answer: 0,
            explain: "$y = 5x \\Rightarrow x = \\frac{1}{5}y$. Hệ số tỉ lệ của $x$ đối với $y$ là $\\frac{1}{5}$."
          },
          {
            id: "d1q3", level: "de", source: "SGK tr.12 – Ví dụ 1",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận, khi $x = 4$ thì $y = 10$. Hệ số tỉ lệ của $y$ đối với $x$ là",
            options: ["$\\frac{2}{5}$", "$40$", "$6$", "$\\frac{5}{2}$"],
            answer: 3,
            explain: "$a = \\frac{y}{x} = \\frac{10}{4} = \\frac{5}{2}$. ($\\frac{2}{5}$ là hệ số của $x$ đối với $y$.)"
          },
          {
            id: "d1q4", level: "de", source: "mới",
            q: "Cho $y = -3x$. Khi $x = 2$ thì $y$ bằng",
            options: ["$6$", "$-6$", "$-\\frac{2}{3}$", "$-1$"],
            answer: 1,
            explain: "$y = -3 \\cdot 2 = -6$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK Bài 22 – BT 6.17",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận với bảng giá trị:" +
              tbl(["$x$", "$3$", "$5$", "?"], ["$y$", "$12$", "?", "$-8$"]) +
              "Hai số cần điền vào ô trống của dòng $y$ và dòng $x$ lần lượt là",
            options: ["$20$ và $2$", "$\\frac{15}{4}$ và $-32$", "$20$ và $-2$", "$17$ và $-11$"],
            answer: 2,
            explain: "$a = \\frac{12}{3} = 4$, nên $y = 4x$. Khi $x = 5$: $y = 20$. Khi $y = -8$: $x = \\frac{-8}{4} = -2$."
          },
          {
            id: "d1q6", level: "vua", source: "SGK Bài 22 – BT 6.18",
            q: "Cho bảng giá trị:" +
              tbl(["$x$", "$4$", "$7$", "$10$", "$15$"], ["$y$", "$10$", "$17{,}5$", "$25$", "$36$"]) +
              "Hai đại lượng $x$ và $y$ có tỉ lệ thuận không?",
            options: ["Có, hệ số tỉ lệ của $y$ đối với $x$ là $2{,}5$", "Có, hệ số tỉ lệ của $y$ đối với $x$ là $0{,}4$", "Không, vì khi $x$ tăng thì $y$ giảm", "Không, vì $\\frac{36}{15} \\ne 2{,}5$"],
            answer: 3,
            explain: "$\\frac{10}{4} = \\frac{17{,}5}{7} = \\frac{25}{10} = 2{,}5$ nhưng $\\frac{36}{15} = 2{,}4 \\ne 2{,}5$. Tỉ số không giữ nguyên nên $x$, $y$ không tỉ lệ thuận."
          },
          {
            id: "d1q7", level: "vua", source: "mới",
            q: "Mua $3$ kg gạo hết $54\\,000$ đồng. Với cùng loại gạo đó, mua $7$ kg thì hết",
            options: ["$126\\,000$ đồng", "$108\\,000$ đồng", "$162\\,000$ đồng", "$132\\,000$ đồng"],
            answer: 0,
            explain: "Số tiền tỉ lệ thuận với khối lượng gạo. Giá $1$ kg là $54\\,000 : 3 = 18\\,000$ đồng, nên $7$ kg hết $18\\,000 \\cdot 7 = 126\\,000$ đồng."
          },
          {
            id: "d1q8", level: "vua", source: "SGK tr.14 – Luyện tập 3",
            q: "Chia số $120$ thành hai phần tỉ lệ thuận với $3$ và $5$. Hai phần đó là",
            options: ["$40$ và $80$", "$45$ và $75$", "$50$ và $70$", "$72$ và $48$"],
            answer: 1,
            explain: "$\\frac{x}{3} = \\frac{y}{5} = \\frac{x + y}{3 + 5} = \\frac{120}{8} = 15$, nên $x = 45$, $y = 75$."
          },
          {
            id: "d1q9", level: "kho", source: "SGK tr.13 – Ví dụ 3",
            q: "Xưởng I có $18$ công nhân, xưởng II có $24$ công nhân; năng suất mỗi công nhân như nhau. Mỗi ngày xưởng II làm nhiều hơn xưởng I là $30$ sản phẩm. Mỗi ngày xưởng I làm được bao nhiêu sản phẩm?",
            options: ["$120$", "$75$", "$90$", "$100$"],
            answer: 2,
            explain: "Số sản phẩm tỉ lệ thuận với số công nhân: $\\frac{x}{18} = \\frac{y}{24} = \\frac{y - x}{24 - 18} = \\frac{30}{6} = 5$. Vậy $x = 90$ (xưởng II: $120$)."
          },
          {
            id: "d1q10", level: "kho", source: "SGK tr.11 – Bài toán mở đầu",
            q: "Cứ $5$ kg củ sắn dây tươi thì làm được khoảng $1{,}2$ kg bột. Với $2$ tạ củ sắn dây tươi thì làm được khoảng bao nhiêu kilôgam bột?",
            options: ["$480$ kg", "$4{,}8$ kg", "$240$ kg", "$48$ kg"],
            answer: 3,
            explain: "Đổi $2$ tạ $= 200$ kg. Khối lượng bột tỉ lệ thuận với khối lượng củ, hệ số $\\frac{1{,}2}{5} = 0{,}24$. Vậy được $0{,}24 \\cdot 200 = 48$ (kg)."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SBT Bài 22 – BT 6.17", maxPoints: 1.5,
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận, khi $x = -3$ thì $y = 12$.<br>a) Viết công thức tính $y$ theo $x$.<br>b) Tính $y$ khi $x = 2{,}5$.<br>c) Tính $x$ khi $y = \\frac{2}{3}$.",
            modelAnswer: "a) Hệ số tỉ lệ $a = \\frac{y}{x} = \\frac{12}{-3} = -4$. Vậy $y = -4x$.<br>" +
              "b) Khi $x = 2{,}5$: $y = -4 \\cdot 2{,}5 = -10$.<br>" +
              "c) Từ $y = -4x$ suy ra $x = -\\frac{1}{4}y$. Khi $y = \\frac{2}{3}$: $x = -\\frac{1}{4} \\cdot \\frac{2}{3} = -\\frac{1}{6}$.",
            rubric: [
              { pts: 0.5, text: "Tìm đúng hệ số $a = -4$ và viết $y = -4x$." },
              { pts: 0.5, text: "Tính đúng $y = -10$ khi $x = 2{,}5$." },
              { pts: 0.5, text: "Tính đúng $x = -\\frac{1}{6}$ khi $y = \\frac{2}{3}$." }
            ]
          },
          {
            id: "d1e2", level: "vua", source: "SGK Bài 22 – BT 6.21", maxPoints: 1.5,
            q: "Cô giáo chia $2{,}4$ lít dung dịch thành ba phần tỉ lệ thuận với $3; 4; 5$ để đựng vào ba bình. Hỏi mỗi bình đựng bao nhiêu lít dung dịch?",
            modelAnswer: "Gọi số lít dung dịch trong ba bình là $x, y, z$. Ta có $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{5}$ và $x + y + z = 2{,}4$.<br>" +
              "Theo tính chất dãy tỉ số bằng nhau: $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{5} = \\frac{x + y + z}{3 + 4 + 5} = \\frac{2{,}4}{12} = 0{,}2$.<br>" +
              "Suy ra $x = 0{,}2 \\cdot 3 = 0{,}6$; $y = 0{,}2 \\cdot 4 = 0{,}8$; $z = 0{,}2 \\cdot 5 = 1$.<br>" +
              "Vậy ba bình đựng lần lượt $0{,}6$ lít, $0{,}8$ lít và $1$ lít.",
            rubric: [
              { pts: 0.5, text: "Gọi ẩn, lập đúng dãy tỉ số và điều kiện tổng $2{,}4$." },
              { pts: 0.5, text: "Áp dụng tính chất dãy tỉ số bằng nhau, được giá trị chung $0{,}2$." },
              { pts: 0.5, text: "Tính đúng $0{,}6$; $0{,}8$; $1$ (lít) và kết luận." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK tr.11 – Định nghĩa",
            q: "Cho $y = -0{,}5x$. Đại lượng $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ",
            options: ["$0{,}5$", "$-0{,}5$", "$-2$", "$2$"],
            answer: 1,
            explain: "$y = -0{,}5x$ có dạng $y = ax$ với $a = -0{,}5$."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.11 – HĐ1, HĐ2",
            q: "Cặp đại lượng nào sau đây tỉ lệ thuận với nhau?",
            options: ["Tuổi và chiều cao của một bạn học sinh", "Chiều dài và chiều rộng của hình chữ nhật có diện tích không đổi", "Quãng đường đi được và thời gian đi khi vận tốc không đổi", "Thời gian đi và vận tốc khi đi hết một quãng đường cố định"],
            answer: 2,
            explain: "Với vận tốc $v$ không đổi, $s = vt$ nên $s$ tỉ lệ thuận với $t$. Hai cặp có tích không đổi không phải tỉ lệ thuận; tuổi và chiều cao không liên hệ theo công thức $y = ax$."
          },
          {
            id: "d2q3", level: "de", source: "SGK tr.12 – Ví dụ 1",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận, khi $x = 3$ thì $y = -12$. Hệ số tỉ lệ của $y$ đối với $x$ là",
            options: ["$-4$", "$4$", "$-\\frac{1}{4}$", "$-36$"],
            answer: 0,
            explain: "$a = \\frac{y}{x} = \\frac{-12}{3} = -4$."
          },
          {
            id: "d2q4", level: "de", source: "SGK tr.11 – Chú ý",
            q: "Nếu $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $-\\frac{2}{3}$ thì $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ",
            options: ["$\\frac{2}{3}$", "$-\\frac{2}{3}$", "$\\frac{3}{2}$", "$-\\frac{3}{2}$"],
            answer: 3,
            explain: "Hệ số mới là nghịch đảo của hệ số cũ: $\\frac{1}{-\\frac{2}{3}} = -\\frac{3}{2}$."
          },
          {
            id: "d2q5", level: "vua", source: "SBT Bài 22 – BT 6.17",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận, khi $x = 6$ thì $y = 4$. Khi $x = 15$ thì $y$ bằng",
            options: ["$22{,}5$", "$10$", "$13$", "$9$"],
            answer: 1,
            explain: "$a = \\frac{4}{6} = \\frac{2}{3}$, nên $y = \\frac{2}{3} \\cdot 15 = 10$."
          },
          {
            id: "d2q6", level: "vua", source: "SBT Bài 22 – BT 6.18",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận với bảng giá trị:" +
              tbl(["$x$", "$4$", "$-2$", "?"], ["$y$", "$-10$", "?", "$7{,}5$"]) +
              "Hai số cần điền vào ô trống của dòng $y$ và dòng $x$ lần lượt là",
            options: ["$-5$ và $3$", "$5$ và $3$", "$-5$ và $-3$", "$5$ và $-3$"],
            answer: 3,
            explain: "$a = \\frac{-10}{4} = -2{,}5$, nên $y = -2{,}5x$. Khi $x = -2$: $y = 5$. Khi $y = 7{,}5$: $x = \\frac{7{,}5}{-2{,}5} = -3$."
          },
          {
            id: "d2q7", level: "vua", source: "SBT Bài 22 – BT 6.20",
            q: "Lượng xăng một xe máy tiêu thụ được cho trong bảng:" +
              tbl(["Quãng đường (km)", "$20$", "$40$", "$60$"], ["Lượng xăng (lít)", "$1{,}5$", "$3$", "$4{,}5$"]) +
              "Khi xe đi được $140$ km thì tiêu thụ hết bao nhiêu lít xăng?",
            options: ["$9$ lít", "$12$ lít", "$10{,}5$ lít", "$7{,}5$ lít"],
            answer: 2,
            explain: "$\\frac{1{,}5}{20} = \\frac{3}{40} = \\frac{4{,}5}{60} = 0{,}075$ nên lượng xăng tỉ lệ thuận với quãng đường. Đi $140$ km tốn $0{,}075 \\cdot 140 = 10{,}5$ (lít)."
          },
          {
            id: "d2q8", level: "vua", source: "SBT Bài 22 – BT 6.22",
            q: "Ba người góp vốn theo tỉ lệ $2 : 3 : 5$; tiền lãi $600$ triệu đồng được chia tỉ lệ thuận với số vốn đã góp. Người góp nhiều vốn nhất được chia",
            options: ["$300$ triệu đồng", "$250$ triệu đồng", "$200$ triệu đồng", "$360$ triệu đồng"],
            answer: 0,
            explain: "$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5} = \\frac{600}{10} = 60$, nên $z = 60 \\cdot 5 = 300$ (triệu đồng). (Hai người còn lại: $120$ và $180$ triệu đồng.)"
          },
          {
            id: "d2q9", level: "kho", source: "SGK tr.13 – Luyện tập 2",
            q: "Hai thanh sắt đồng chất có thể tích $12\\ \\text{cm}^3$ và $20\\ \\text{cm}^3$. Thanh lớn nặng hơn thanh nhỏ $62{,}4$ g. Thanh nhỏ nặng",
            options: ["$156$ g", "$93{,}6$ g", "$78$ g", "$124{,}8$ g"],
            answer: 1,
            explain: "Khối lượng tỉ lệ thuận với thể tích: $\\frac{x}{12} = \\frac{y}{20} = \\frac{y - x}{20 - 12} = \\frac{62{,}4}{8} = 7{,}8$. Thanh nhỏ: $x = 7{,}8 \\cdot 12 = 93{,}6$ (g); thanh lớn $156$ g."
          },
          {
            id: "d2q10", level: "kho", source: "SGK Bài 22 – BT 6.19",
            q: "Cho $y$ tỉ lệ thuận với $x$ theo hệ số $2$, $x$ tỉ lệ thuận với $z$ theo hệ số $-3$. Khi đó $y$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ",
            options: ["$6$", "$-\\frac{2}{3}$", "$-\\frac{1}{6}$", "$-6$"],
            answer: 3,
            explain: "$y = 2x$ và $x = -3z$ nên $y = 2 \\cdot (-3z) = -6z$. Hệ số tỉ lệ là $-6$."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SBT Bài 22 – BT 6.21", maxPoints: 1.5,
            q: "Hai công nhân có năng suất lao động tỉ lệ với $5$ và $7$. Tiền thưởng cuối năm được chia tỉ lệ thuận với năng suất, và người thứ hai được thưởng nhiều hơn người thứ nhất $3$ triệu đồng. Tính tiền thưởng của mỗi người.",
            modelAnswer: "Gọi tiền thưởng của hai người lần lượt là $x, y$ (triệu đồng). Ta có $y - x = 3$ và $\\frac{x}{5} = \\frac{y}{7}$.<br>" +
              "Theo tính chất dãy tỉ số bằng nhau: $\\frac{x}{5} = \\frac{y}{7} = \\frac{y - x}{7 - 5} = \\frac{3}{2} = 1{,}5$.<br>" +
              "Suy ra $x = 1{,}5 \\cdot 5 = 7{,}5$; $y = 1{,}5 \\cdot 7 = 10{,}5$.<br>" +
              "Vậy người thứ nhất được $7{,}5$ triệu đồng, người thứ hai được $10{,}5$ triệu đồng.",
            rubric: [
              { pts: 0.5, text: "Gọi ẩn, lập đúng $\\frac{x}{5} = \\frac{y}{7}$ và $y - x = 3$." },
              { pts: 0.5, text: "Dùng tính chất dãy tỉ số bằng nhau, được giá trị chung $1{,}5$." },
              { pts: 0.5, text: "Tính đúng $7{,}5$ và $10{,}5$ triệu đồng, kết luận." }
            ]
          },
          {
            id: "d2e2", level: "kho", source: "SGK Bài 22 – BT 6.20", maxPoints: 1.5,
            q: "Hai bể nước hình hộp chữ nhật có chiều dài bằng nhau và chiều rộng bằng nhau; chiều cao bể thứ nhất bằng $\\frac{2}{3}$ chiều cao bể thứ hai. Dùng một máy bơm, bơm đầy bể thứ nhất mất $4$ giờ. Hỏi bơm đầy bể thứ hai bằng máy bơm đó mất bao lâu?",
            modelAnswer: "Hai bể có cùng diện tích đáy nên thể tích tỉ lệ thuận với chiều cao: $V_1 = \\frac{2}{3}V_2$.<br>" +
              "Cùng một máy bơm nên thời gian bơm tỉ lệ thuận với thể tích: $\\frac{t_1}{t_2} = \\frac{V_1}{V_2} = \\frac{2}{3}$.<br>" +
              "Suy ra $t_2 = t_1 : \\frac{2}{3} = 4 \\cdot \\frac{3}{2} = 6$ (giờ).<br>" +
              "Vậy bơm đầy bể thứ hai mất $6$ giờ.",
            rubric: [
              { pts: 0.5, text: "Nhận xét thể tích tỉ lệ thuận với chiều cao, $V_1 = \\frac{2}{3}V_2$." },
              { pts: 0.5, text: "Nhận xét thời gian bơm tỉ lệ thuận với thể tích, lập được $\\frac{t_1}{t_2} = \\frac{2}{3}$." },
              { pts: 0.5, text: "Tính đúng $t_2 = 6$ giờ và kết luận." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.11 – Định nghĩa",
            q: "Công thức nào sau đây <b>không</b> cho biết $y$ tỉ lệ thuận với $x$?",
            options: ["$y = -2x$", "$y = 2x + 1$", "$y = \\frac{x}{3}$", "$y = 0{,}7x$"],
            answer: 1,
            explain: "$y = 2x + 1$ không có dạng $y = ax$. Các công thức còn lại có dạng $y = ax$ với $a$ lần lượt là $-2$; $\\frac{1}{3}$; $0{,}7$."
          },
          {
            id: "d3q2", level: "de", source: "SGK tr.11 – Chú ý",
            q: "Cho $y = \\frac{1}{4}x$. Khi đó $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ",
            options: ["$\\frac{1}{4}$", "$-4$", "$-\\frac{1}{4}$", "$4$"],
            answer: 3,
            explain: "$y = \\frac{1}{4}x \\Rightarrow x = 4y$. Hệ số tỉ lệ là $4$."
          },
          {
            id: "d3q3", level: "de", source: "SBT Bài 22 – BT 6.17",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận, khi $x = 5$ thì $y = 3$. Công thức liên hệ giữa $y$ và $x$ là",
            options: ["$y = \\frac{3}{5}x$", "$y = \\frac{5}{3}x$", "$y = 15x$", "$y = x - 2$"],
            answer: 0,
            explain: "$a = \\frac{y}{x} = \\frac{3}{5}$, nên $y = \\frac{3}{5}x$."
          },
          {
            id: "d3q4", level: "de", source: "mới",
            q: "Cho $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $1{,}5$. Khi $x = -4$ thì $y$ bằng",
            options: ["$6$", "$-\\frac{8}{3}$", "$-6$", "$-2{,}5$"],
            answer: 2,
            explain: "$y = 1{,}5 \\cdot (-4) = -6$."
          },
          {
            id: "d3q5", level: "vua", source: "SGK tr.12 – Nhận xét",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận; $x_1 = 4$, $x_2 = 10$ và $y_1 = 6$. Giá trị $y_2$ tương ứng là",
            options: ["$12$", "$15$", "$2{,}4$", "$24$"],
            answer: 1,
            explain: "$\\frac{y_1}{y_2} = \\frac{x_1}{x_2}$ nên $y_2 = \\frac{y_1 \\cdot x_2}{x_1} = \\frac{6 \\cdot 10}{4} = 15$."
          },
          {
            id: "d3q6", level: "vua", source: "SBT Bài 22 – BT 6.19",
            q: "Cho hai bảng giá trị:<br>(a)" +
              tbl(["$x$", "$2$", "$-3$", "$5$", "$8$"], ["$y$", "$7$", "$-10{,}5$", "$17{,}5$", "$28$"]) +
              "(b)" +
              tbl(["$x$", "$3$", "$6$", "$9$", "$12$"], ["$y$", "$6$", "$12$", "$20$", "$24$"]) +
              "Bảng nào cho $x$ và $y$ là hai đại lượng tỉ lệ thuận?",
            options: ["Chỉ bảng (b)", "Hai bảng đều thỏa mãn", "Không bảng nào thỏa mãn", "Chỉ bảng (a)"],
            answer: 3,
            explain: "Bảng (a): $\\frac{7}{2} = \\frac{-10{,}5}{-3} = \\frac{17{,}5}{5} = \\frac{28}{8} = 3{,}5$, tỉ lệ thuận. Bảng (b): $\\frac{6}{3} = 2$ nhưng $\\frac{20}{9} \\ne 2$, không tỉ lệ thuận."
          },
          {
            id: "d3q7", level: "vua", source: "SGK tr.12 – Luyện tập 1",
            q: "Cứ $100$ g hạt lạc có khoảng $26$ g protein. Trong $350$ g hạt lạc có khoảng bao nhiêu gam protein?",
            options: ["$78$ g", "$104$ g", "$91$ g", "$9{,}1$ g"],
            answer: 2,
            explain: "Khối lượng protein tỉ lệ thuận với khối lượng lạc, hệ số $\\frac{26}{100} = 0{,}26$. Vậy $0{,}26 \\cdot 350 = 91$ (g)."
          },
          {
            id: "d3q8", level: "vua", source: "SGK tr.14 – Luyện tập 3",
            q: "Chia $900$ kg gạo thành ba phần có khối lượng tỉ lệ thuận với $2; 3; 4$. Phần nhỏ nhất nặng",
            options: ["$300$ kg", "$200$ kg", "$225$ kg", "$180$ kg"],
            answer: 1,
            explain: "$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4} = \\frac{900}{9} = 100$, nên phần nhỏ nhất $x = 200$ kg (các phần: $200$; $300$; $400$ kg)."
          },
          {
            id: "d3q9", level: "kho", source: "SGK tr.13 – Ví dụ 4",
            q: "Có $600$ quyển vở được chia cho ba lớp 7A, 7B, 7C tỉ lệ thuận với sĩ số lần lượt là $36$; $40$; $44$ học sinh. Lớp 7C nhận được",
            options: ["$200$ quyển", "$180$ quyển", "$240$ quyển", "$220$ quyển"],
            answer: 3,
            explain: "$\\frac{x}{36} = \\frac{y}{40} = \\frac{z}{44} = \\frac{600}{120} = 5$, nên $z = 5 \\cdot 44 = 220$ (quyển)."
          },
          {
            id: "d3q10", level: "kho", source: "mới",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận, $x_1 = 2$, $x_2 = 5$ và $y_2 - y_1 = 9$. Giá trị $y_1$ là",
            options: ["$6$", "$15$", "$3$", "$4{,}5$"],
            answer: 0,
            explain: "$\\frac{y_1}{2} = \\frac{y_2}{5} = \\frac{y_2 - y_1}{5 - 2} = \\frac{9}{3} = 3$, nên $y_1 = 6$ (và $y_2 = 15$)."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK Bài 22 – BT 6.17", maxPoints: 1.5,
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận. Thay mỗi dấu \"?\" trong bảng sau bằng số thích hợp và viết công thức tính $y$ theo $x$." +
              tbl(["$x$", "$3$", "$6$", "?", "?"], ["$y$", "$-4$", "?", "$2$", "$-10$"]),
            modelAnswer: "Hệ số tỉ lệ $a = \\frac{-4}{3} = -\\frac{4}{3}$, nên $y = -\\frac{4}{3}x$ (và $x = -\\frac{3}{4}y$).<br>" +
              "• $x = 6$: $y = -\\frac{4}{3} \\cdot 6 = -8$.<br>" +
              "• $y = 2$: $x = -\\frac{3}{4} \\cdot 2 = -1{,}5$.<br>" +
              "• $y = -10$: $x = -\\frac{3}{4} \\cdot (-10) = 7{,}5$.<br>Bảng hoàn chỉnh:" +
              tbl(["$x$", "$3$", "$6$", "$-1{,}5$", "$7{,}5$"], ["$y$", "$-4$", "$-8$", "$2$", "$-10$"]),
            rubric: [
              { pts: 0.5, text: "Tìm đúng hệ số $-\\frac{4}{3}$ và công thức $y = -\\frac{4}{3}x$." },
              { pts: 0.5, text: "Điền đúng $y = -8$ khi $x = 6$." },
              { pts: 0.5, text: "Điền đúng $x = -1{,}5$ và $x = 7{,}5$." }
            ]
          },
          {
            id: "d3e2", level: "vua", source: "SGK tr.13 – Ví dụ 3", maxPoints: 1.5,
            q: "Một công ty có hai xưởng may: xưởng I có $32$ công nhân, xưởng II có $40$ công nhân. Mỗi ngày cả hai xưởng may được tổng cộng $288$ bộ quần áo. Biết năng suất mỗi công nhân như nhau, hỏi mỗi ngày mỗi xưởng may được bao nhiêu bộ?",
            modelAnswer: "Gọi số bộ quần áo xưởng I, xưởng II may mỗi ngày là $x, y$ (bộ). Ta có $x + y = 288$.<br>" +
              "Năng suất như nhau nên số bộ may được tỉ lệ thuận với số công nhân: $\\frac{x}{32} = \\frac{y}{40}$.<br>" +
              "Theo tính chất dãy tỉ số bằng nhau: $\\frac{x}{32} = \\frac{y}{40} = \\frac{x + y}{32 + 40} = \\frac{288}{72} = 4$.<br>" +
              "Suy ra $x = 4 \\cdot 32 = 128$; $y = 4 \\cdot 40 = 160$.<br>Vậy xưởng I may $128$ bộ, xưởng II may $160$ bộ mỗi ngày.",
            rubric: [
              { pts: 0.5, text: "Gọi ẩn, nêu được quan hệ tỉ lệ thuận và lập $\\frac{x}{32} = \\frac{y}{40}$, $x + y = 288$." },
              { pts: 0.5, text: "Tính đúng giá trị chung $4$." },
              { pts: 0.5, text: "Tính đúng $128$ và $160$ bộ, kết luận." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "SBT Bài 22 – BT 6.23a",
            q: "Cho $x$ tỉ lệ thuận với $y$ theo hệ số $0{,}5$ và $y$ tỉ lệ thuận với $z$ theo hệ số $8$. Khi đó $x$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ",
            options: ["$8{,}5$", "$4$", "$16$", "$\\frac{1}{4}$"],
            answer: 1,
            explain: "$x = 0{,}5y$ và $y = 8z$ nên $x = 0{,}5 \\cdot 8z = 4z$. Hệ số tỉ lệ là $4$."
          },
          {
            id: "d4q2", level: "vua", source: "SBT Bài 22 – BT 6.23c",
            q: "Cho $x$ tỉ lệ thuận với $y$ theo hệ số $0{,}6$ và $y$ tỉ lệ thuận với $z$ theo hệ số $5$. Khi $x = 12$ thì $z$ bằng",
            options: ["$36$", "$2{,}4$", "$4$", "$20$"],
            answer: 2,
            explain: "$x = 0{,}6 \\cdot 5z = 3z$. Khi $x = 12$: $z = 12 : 3 = 4$."
          },
          {
            id: "d4q3", level: "vua", source: "SBT Bài 22 – BT 6.24a",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận; $x_1, x_2$ là hai giá trị khác nhau của $x$, $y_1, y_2$ là hai giá trị tương ứng của $y$. Biết $x_2 = 4$, $y_1 = -6$, $y_2 = 8$. Giá trị của $x_1$ là",
            options: ["$3$", "$-\\frac{16}{3}$", "$\\frac{16}{3}$", "$-3$"],
            answer: 3,
            explain: "$\\frac{x_1}{x_2} = \\frac{y_1}{y_2}$ nên $x_1 = \\frac{x_2 \\cdot y_1}{y_2} = \\frac{4 \\cdot (-6)}{8} = -3$."
          },
          {
            id: "d4q4", level: "kho", source: "SBT Bài 22 – BT 6.24b",
            q: "Cho $x$ và $y$ là hai đại lượng tỉ lệ thuận; $x_1 = 4$, $y_1 = -10$. Biết $y_2 - x_2 = -42$, khi đó",
            options: ["$x_2 = 12;\\ y_2 = -30$", "$x_2 = -12;\\ y_2 = 30$", "$x_2 = 28;\\ y_2 = -70$", "$x_2 = -30;\\ y_2 = 12$"],
            answer: 0,
            explain: "$\\frac{y_2}{x_2} = \\frac{y_1}{x_1} = \\frac{-10}{4} = -2{,}5$ nên $y_2 = -2{,}5x_2$. Do đó $y_2 - x_2 = -3{,}5x_2 = -42$, suy ra $x_2 = 12$, $y_2 = -30$."
          },
          {
            id: "d4q5", level: "kho", source: "mới",
            q: "Chia số $520$ thành ba phần tỉ lệ thuận với $\\frac{1}{2};\\ \\frac{1}{3};\\ \\frac{1}{4}$. Phần lớn nhất là",
            options: ["$260$", "$160$", "$240$", "$120$"],
            answer: 2,
            explain: "$\\frac{1}{2} : \\frac{1}{3} : \\frac{1}{4} = \\frac{6}{12} : \\frac{4}{12} : \\frac{3}{12} = 6 : 4 : 3$. Giá trị chung $\\frac{520}{6 + 4 + 3} = 40$, nên ba phần là $240$; $160$; $120$. Phần lớn nhất là $240$."
          },
          {
            id: "d4q6", level: "kho", source: "SBT Bài 22 – BT 6.22",
            q: "Ba đơn vị góp vốn lần lượt $200$, $300$ và $500$ triệu đồng. Tổng tiền lãi $150$ triệu đồng được chia tỉ lệ thuận với số vốn đã góp. Đơn vị thứ hai được chia",
            options: ["$50$ triệu đồng", "$30$ triệu đồng", "$75$ triệu đồng", "$45$ triệu đồng"],
            answer: 3,
            explain: "$\\frac{x}{200} = \\frac{y}{300} = \\frac{z}{500} = \\frac{150}{1000} = 0{,}15$, nên $y = 0{,}15 \\cdot 300 = 45$ (triệu đồng)."
          },
          {
            id: "d4q7", level: "kho", source: "mới",
            q: "Ba cạnh của một tam giác tỉ lệ thuận với $3; 4; 5$, và cạnh lớn nhất dài hơn cạnh nhỏ nhất $8$ cm. Chu vi tam giác là",
            options: ["$48$ cm", "$96$ cm", "$24$ cm", "$40$ cm"],
            answer: 0,
            explain: "$\\frac{a}{3} = \\frac{b}{4} = \\frac{c}{5} = \\frac{c - a}{5 - 3} = \\frac{8}{2} = 4$, nên các cạnh là $12$; $16$; $20$ cm. Chu vi $= 48$ cm."
          },
          {
            id: "d4q8", level: "kho", source: "mới",
            q: "Cho $y$ tỉ lệ thuận với $x$. Nếu giá trị của $x$ tăng thêm $20\\%$ thì giá trị tương ứng của $y$",
            options: ["tăng thêm $20$ đơn vị", "gấp $1{,}2$ lần giá trị cũ", "giảm đi $20\\%$", "gấp $0{,}8$ lần giá trị cũ"],
            answer: 1,
            explain: "$y = ax$. Giá trị mới $x' = 1{,}2x$ thì $y' = a \\cdot 1{,}2x = 1{,}2y$, tức $y$ mới gấp $1{,}2$ lần $y$ cũ."
          },
          {
            id: "d4q9", level: "kho", source: "SGK Bài 22 – BT 6.20",
            q: "Hai bể hình hộp chữ nhật có cùng chiều dài và chiều rộng; chiều cao bể I bằng $\\frac{5}{6}$ chiều cao bể II. Dùng cùng một máy bơm, bơm đầy bể II mất $3$ giờ. Bơm đầy bể I mất",
            options: ["$3{,}6$ giờ", "$2$ giờ", "$2{,}5$ giờ", "$3{,}5$ giờ"],
            answer: 2,
            explain: "Cùng đáy nên thể tích tỉ lệ thuận với chiều cao; cùng máy bơm nên thời gian tỉ lệ thuận với thể tích. Vậy $t_1 = \\frac{5}{6} \\cdot 3 = 2{,}5$ (giờ)."
          },
          {
            id: "d4q10", level: "kho", source: "mới",
            q: "Ba số $x, y, z$ tỉ lệ thuận với $2; 3; 5$ và $2x + y - z = 12$. Giá trị của $z$ là",
            options: ["$18$", "$12$", "$20$", "$30$"],
            answer: 3,
            explain: "$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5} = \\frac{2x}{4} = \\frac{2x + y - z}{4 + 3 - 5} = \\frac{12}{2} = 6$. Suy ra $x = 12$, $y = 18$, $z = 30$."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 22 – BT 6.23", maxPoints: 1.5,
            q: "Cho $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ $1{,}5$ và $y$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $-4$.<br>a) Hỏi $x$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ bao nhiêu?<br>b) Tìm $x$ khi $z = -\\frac{2}{3}$.<br>c) Tìm $z$ khi $x = 9$.",
            modelAnswer: "a) $x = 1{,}5y$ và $y = -4z$ nên $x = 1{,}5 \\cdot (-4z) = -6z$. Vậy $x$ tỉ lệ thuận với $z$ theo hệ số $-6$.<br>" +
              "b) Khi $z = -\\frac{2}{3}$: $x = -6 \\cdot \\left(-\\frac{2}{3}\\right) = 4$.<br>" +
              "c) Từ $x = -6z$ suy ra $z = -\\frac{1}{6}x$. Khi $x = 9$: $z = -\\frac{9}{6} = -1{,}5$.",
            rubric: [
              { pts: 0.5, text: "Lập luận $x = -6z$, hệ số tỉ lệ $-6$." },
              { pts: 0.5, text: "Tính đúng $x = 4$." },
              { pts: 0.5, text: "Tính đúng $z = -1{,}5$." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 22 – BT 6.22 (nâng cao)", maxPoints: 1.5,
            q: "Một quỹ khen thưởng $46$ triệu đồng được chia cho ba tổ tỉ lệ thuận với $\\frac{1}{2};\\ \\frac{2}{3};\\ \\frac{3}{4}$. Tính số tiền mỗi tổ nhận được.",
            modelAnswer: "Quy đồng: $\\frac{1}{2} = \\frac{6}{12}$; $\\frac{2}{3} = \\frac{8}{12}$; $\\frac{3}{4} = \\frac{9}{12}$. Chia tỉ lệ thuận với $\\frac{1}{2}; \\frac{2}{3}; \\frac{3}{4}$ cũng là chia tỉ lệ thuận với $6; 8; 9$.<br>" +
              "Gọi số tiền ba tổ nhận là $x, y, z$ (triệu đồng): $\\frac{x}{6} = \\frac{y}{8} = \\frac{z}{9}$ và $x + y + z = 46$.<br>" +
              "$\\frac{x}{6} = \\frac{y}{8} = \\frac{z}{9} = \\frac{x + y + z}{6 + 8 + 9} = \\frac{46}{23} = 2$.<br>" +
              "Suy ra $x = 12$; $y = 16$; $z = 18$.<br>Vậy ba tổ nhận lần lượt $12$, $16$ và $18$ triệu đồng.",
            rubric: [
              { pts: 0.5, text: "Quy đồng, đưa về chia tỉ lệ thuận với $6; 8; 9$ (hoặc lập đúng dãy tỉ số với các phân số)." },
              { pts: 0.5, text: "Áp dụng tính chất dãy tỉ số bằng nhau, được giá trị chung đúng." },
              { pts: 0.5, text: "Tính đúng $12$; $16$; $18$ triệu đồng và kết luận." }
            ]
          }
        ]
      }
    ]
  });
})();
