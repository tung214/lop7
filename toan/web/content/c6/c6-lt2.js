registerLesson({
  "id": "c6-lt2",
  "chapter": 6,
  "kind": "review",
  "title": "Luyện tập chung (Bài 22–23)",
  "sgkPages": [
    19,
    20
  ],
  "sbtPages": [
    8,
    15
  ],
  "objectives": [
    "Nhận biết và phân biệt hai đại lượng tỉ lệ thuận, tỉ lệ nghịch qua công thức, bảng giá trị và tình huống thực tế",
    "Tìm hệ số tỉ lệ, tìm giá trị tương ứng; xác định quan hệ giữa $x$ và $z$ qua đại lượng trung gian $y$",
    "Giải bài toán chia một số thành các phần tỉ lệ thuận hoặc tỉ lệ nghịch với các số cho trước"
  ],
  "theory": [
    {
      "heading": "1. Đại lượng tỉ lệ thuận (Bài 22)",
      "html": "$y$ tỉ lệ thuận với $x$ theo hệ số $k$ ($k \\ne 0$) nếu $y = kx$. Khi đó $x$ tỉ lệ thuận với $y$ theo hệ số $\\frac{1}{k}$.<ul><li>Tỉ số hai giá trị tương ứng không đổi: $\\frac{y_1}{x_1} = \\frac{y_2}{x_2} = \\cdots = k$.</li><li>Tỉ số hai giá trị bất kì của đại lượng này bằng tỉ số hai giá trị tương ứng của đại lượng kia: $\\frac{x_1}{x_2} = \\frac{y_1}{y_2}$.</li></ul>"
    },
    {
      "heading": "2. Đại lượng tỉ lệ nghịch (Bài 23)",
      "html": "$y$ tỉ lệ nghịch với $x$ theo hệ số $a$ ($a \\ne 0$) nếu $y = \\frac{a}{x}$ hay $x\\cdot y = a$. Khi đó $x$ cũng tỉ lệ nghịch với $y$ theo <b>cùng</b> hệ số $a$.<ul><li>Tích hai giá trị tương ứng không đổi: $x_1y_1 = x_2y_2 = \\cdots = a$.</li><li>$\\frac{x_1}{x_2} = \\frac{y_2}{y_1}$ (tỉ số bị “đảo ngược”).</li></ul>"
    },
    {
      "heading": "3. So sánh nhanh",
      "html": "<table><tr><td></td><td><b>Tỉ lệ thuận</b></td><td><b>Tỉ lệ nghịch</b></td></tr><tr><td>Công thức</td><td>$y = kx$</td><td>$y = \\frac{a}{x}$ ($xy = a$)</td></tr><tr><td>Cái không đổi</td><td>thương $\\frac{y}{x}$</td><td>tích $x\\cdot y$</td></tr><tr><td>$x$ gấp $2$ lần thì $y$</td><td>gấp $2$ lần</td><td>giảm $2$ lần</td></tr><tr><td>Chia tỉ lệ với $a, b, c$</td><td>$\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c}$</td><td>$ax = by = cz$, tức $\\frac{x}{1/a} = \\frac{y}{1/b} = \\frac{z}{1/c}$</td></tr></table>"
    },
    {
      "heading": "4. Bắc cầu qua đại lượng trung gian",
      "html": "Thuận – thuận → thuận; nghịch – nghịch → thuận; thuận – nghịch (hoặc nghịch – thuận) → nghịch. Để tìm hệ số, thay công thức này vào công thức kia, ví dụ $x = 2y$, $y = \\frac{3}{z}$ thì $x = \\frac{6}{z}$."
    }
  ],
  "skills": [
    "Nhận dạng qua bảng: tính thử <b>thương</b> $\\frac{y}{x}$ và <b>tích</b> $x\\cdot y$ của mọi cặp; cái nào không đổi thì cho biết loại quan hệ. Chỉ cần một cặp khác là kết luận “không phải”.",
    "Nhận dạng qua thực tế: “cùng số tiền” (số lượng – giá), “cùng quãng đường” (vận tốc – thời gian), “cùng công việc” (số người/máy – thời gian) là <b>tỉ lệ nghịch</b>; “cùng giá”, “cùng vận tốc”, “cùng khối lượng riêng” là <b>tỉ lệ thuận</b>.",
    "Chia tỉ lệ nghịch với $a, b, c$: viết $ax = by = cz$ rồi chia tất cả cho BCNN của $a, b, c$ để được dãy tỉ số với mẫu nguyên, ví dụ $2x = 3y = 4z \\Leftrightarrow \\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3}$.",
    "Giá giảm $p\\%$ thì với cùng số tiền, số lượng mua được bằng số lượng cũ chia cho $(1 - p\\%)$ — <b>không</b> tăng đúng $p\\%$.",
    "<b>Lỗi hay gặp:</b> dùng $\\frac{x}{a} = \\frac{y}{b}$ cho bài tỉ lệ nghịch; nhầm hệ số tỉ lệ của $x$ đối với $y$ với hệ số của $y$ đối với $x$ (tỉ lệ thuận); quên kiểm tra đáp số có hợp lí (số người, số máy phải là số tự nhiên)."
  ],
  "examples": [
    {
      "q": "Cho biết $x$ tỉ lệ thuận với $y$ theo hệ số $3$, $y$ tỉ lệ nghịch với $z$ theo hệ số $5$. Hỏi $x$ tỉ lệ thuận hay tỉ lệ nghịch với $z$, hệ số bằng bao nhiêu?",
      "solution": "Ta có $x = 3y$ và $y = \\frac{5}{z}$. Suy ra $x = 3\\cdot\\frac{5}{z} = \\frac{15}{z}$. Vậy $x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $15$."
    },
    {
      "q": "Giá một hộp bút màu loại nhỏ bằng $60\\%$ giá một hộp loại lớn. Với số tiền đủ mua $12$ hộp loại lớn thì mua được bao nhiêu hộp loại nhỏ?",
      "solution": "Gọi $x$ là số hộp loại nhỏ mua được. Cùng số tiền thì số hộp và giá một hộp tỉ lệ nghịch, nên $12 = 0{,}6\\cdot x$. Suy ra $x = \\frac{12}{0{,}6} = 20$ hộp."
    },
    {
      "q": "Tính độ dài ba cạnh của một tam giác có chu vi $48$ cm, biết độ dài ba cạnh tỉ lệ với $3; 4; 5$.",
      "solution": "Gọi ba cạnh là $x, y, z$ (cm): $\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{5}$ và $x + y + z = 48$.$$\\frac{x}{3} = \\frac{y}{4} = \\frac{z}{5} = \\frac{x+y+z}{3+4+5} = \\frac{48}{12} = 4.$$Suy ra $x = 12$, $y = 16$, $z = 20$. Ba cạnh dài $12$ cm, $16$ cm, $20$ cm."
    }
  ],
  "sets": [
    {
      "id": "d1",
      "name": "Đề 1",
      "mcq": [
        {
          "id": "d1q1",
          "level": "de",
          "source": "SGK tr.20 – BT 6.27",
          "q": "Cho bảng giá trị của hai đại lượng $x$ và $y$:<table><tr><td>$x$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr><td>$y$</td><td>$4$</td><td>$8$</td><td>$12$</td><td>$16$</td></tr></table>Công thức liên hệ giữa $x$ và $y$ là:",
          "options": [
            "$y = 4x$",
            "$y = \\frac{4}{x}$",
            "$y = x + 3$",
            "$x = 4y$"
          ],
          "answer": 0,
          "explain": "Tỉ số $\\frac{y}{x} = \\frac{4}{1} = \\frac{8}{2} = \\frac{12}{3} = \\frac{16}{4} = 4$ không đổi nên $y$ tỉ lệ thuận với $x$: $y = 4x$. (Công thức $y = x + 3$ chỉ đúng với cặp đầu tiên.)"
        },
        {
          "id": "d1q2",
          "level": "de",
          "source": "SBT Bài 23 – BT 6.25",
          "q": "Cho biết $x$ và $y$ tỉ lệ nghịch với nhau và khi $x = 4$ thì $y = 15$. Hệ số tỉ lệ là:",
          "options": [
            "$\\frac{15}{4}$",
            "$60$",
            "$\\frac{4}{15}$",
            "$19$"
          ],
          "answer": 1,
          "explain": "Hai đại lượng tỉ lệ nghịch có $x\\cdot y = a$ không đổi, nên $a = 4\\cdot 15 = 60$."
        },
        {
          "id": "d1q3",
          "level": "de",
          "source": "SBT Bài 22 – BT 6.17",
          "q": "Cho biết $x$ và $y$ tỉ lệ thuận với nhau và khi $x = 5$ thì $y = 3$. Khi $x = 10$ thì $y$ bằng:",
          "options": [
            "$15$",
            "$\\frac{3}{2}$",
            "$6$",
            "$\\frac{50}{3}$"
          ],
          "answer": 2,
          "explain": "$y = kx$ với $k = \\frac{3}{5}$. Khi $x = 10$: $y = \\frac{3}{5}\\cdot 10 = 6$. (Hoặc: $x$ gấp đôi thì $y$ cũng gấp đôi.)"
        },
        {
          "id": "d1q4",
          "level": "de",
          "source": "mới",
          "q": "Cặp đại lượng nào dưới đây là hai đại lượng <b>tỉ lệ nghịch</b>?",
          "options": [
            "Quãng đường đi được và thời gian đi (với vận tốc không đổi)",
            "Khối lượng và thể tích của một thanh đồng",
            "Chu vi và độ dài cạnh của hình vuông",
            "Số quyển vở mua được và giá một quyển (với cùng một số tiền)"
          ],
          "answer": 3,
          "explain": "Cùng số tiền $S$: (số vở)$\\cdot$(giá một quyển) $= S$ không đổi → tỉ lệ nghịch. Ba cặp còn lại đều là tỉ lệ thuận: $s = v\\cdot t$, $m = D\\cdot V$, $C = 4a$."
        },
        {
          "id": "d1q5",
          "level": "vua",
          "source": "SGK tr.20 – BT 6.28",
          "q": "Cho biết $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ $3$, $y$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $4$. Khi đó:",
          "options": [
            "$x$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $12$",
            "$x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $12$",
            "$x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $\\frac{4}{3}$",
            "$x$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $\\frac{3}{4}$"
          ],
          "answer": 1,
          "explain": "Ta có $x = 3y$ và $y = \\frac{4}{z}$, nên $x = 3\\cdot\\frac{4}{z} = \\frac{12}{z}$. Vậy $x$ tỉ lệ nghịch với $z$ theo hệ số $12$."
        },
        {
          "id": "d1q6",
          "level": "vua",
          "source": "SGK tr.20 – BT 6.29",
          "q": "Một loại hợp kim được pha từ đồng và kẽm theo tỉ lệ $7 : 3$. Khối lượng kẽm cần để làm $120$ kg hợp kim đó là:",
          "options": [
            "$36$ kg",
            "$84$ kg",
            "$40$ kg",
            "$12$ kg"
          ],
          "answer": 0,
          "explain": "Gọi khối lượng đồng, kẽm là $x, y$ (kg): $\\frac{x}{7} = \\frac{y}{3} = \\frac{x+y}{7+3} = \\frac{120}{10} = 12$. Suy ra $y = 3\\cdot 12 = 36$ kg (và $x = 84$ kg)."
        },
        {
          "id": "d1q7",
          "level": "vua",
          "source": "SGK tr.20 – BT 6.30",
          "q": "Trong cùng một thời gian, thợ cả làm được $15$ sản phẩm còn thợ phụ làm được $10$ sản phẩm. Khối lượng công việc thợ cả làm trong $40$ giờ thì thợ phụ phải làm trong bao lâu?",
          "options": [
            "$\\frac{80}{3}$ giờ",
            "$50$ giờ",
            "$35$ giờ",
            "$60$ giờ"
          ],
          "answer": 3,
          "explain": "Năng suất của thợ cả và thợ phụ tỉ lệ với $15$ và $10$. Cùng một khối lượng công việc thì thời gian làm tỉ lệ nghịch với năng suất: $15\\cdot 40 = 10\\cdot t$, nên $t = 60$ giờ."
        },
        {
          "id": "d1q8",
          "level": "vua",
          "source": "SBT Bài 23 – BT 6.29",
          "q": "Một ô tô và một xe máy cùng đi trên quãng đường $AB$. Vận tốc ô tô gấp $1{,}6$ lần vận tốc xe máy; xe máy đi hết $4$ giờ. Ô tô đi hết quãng đường đó trong:",
          "options": [
            "$6{,}4$ giờ",
            "$3$ giờ",
            "$2{,}5$ giờ",
            "$2$ giờ"
          ],
          "answer": 2,
          "explain": "Cùng quãng đường thì vận tốc và thời gian tỉ lệ nghịch: vận tốc gấp $1{,}6$ lần thì thời gian giảm $1{,}6$ lần: $4 : 1{,}6 = 2{,}5$ (giờ)."
        },
        {
          "id": "d1q9",
          "level": "vua",
          "source": "SBT Bài 22 – BT 6.22",
          "q": "Ba đơn vị góp vốn theo tỉ lệ $2 : 3 : 5$, tiền lãi chia tỉ lệ thuận với số vốn góp. Tổng tiền lãi là $450$ triệu đồng. Đơn vị góp nhiều vốn nhất được chia:",
          "options": [
            "$150$ triệu đồng",
            "$225$ triệu đồng",
            "$135$ triệu đồng",
            "$180$ triệu đồng"
          ],
          "answer": 1,
          "explain": "$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5} = \\frac{450}{2+3+5} = 45$. Đơn vị thứ ba được $z = 5\\cdot 45 = 225$ triệu đồng."
        },
        {
          "id": "d1q10",
          "level": "kho",
          "source": "SGK tr.20 – BT 6.32",
          "q": "Một thư viện mua ba loại sách giá $20$ nghìn, $30$ nghìn và $40$ nghìn đồng một cuốn, tổng cộng $65$ cuốn; số tiền mua mỗi loại như nhau. Số cuốn sách loại giá $30$ nghìn đồng là:",
          "options": [
            "$20$ cuốn",
            "$30$ cuốn",
            "$15$ cuốn",
            "$25$ cuốn"
          ],
          "answer": 0,
          "explain": "Cùng số tiền nên số cuốn tỉ lệ nghịch với giá: $20x = 30y = 40z$, tức $\\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3} = \\frac{65}{13} = 5$. Vậy $y = 4\\cdot 5 = 20$ cuốn ($x = 30$, $z = 15$)."
        },
        {
          "id": "d1q11",
          "level": "kho",
          "source": "SBT Bài 23 – BT 6.30",
          "q": "$4$ máy cày cùng loại, mỗi ngày làm $6$ giờ thì $10$ ngày cày xong một cánh đồng. Muốn cày xong cánh đồng đó trong $5$ ngày, mỗi ngày làm $8$ giờ thì cần bao nhiêu máy?",
          "options": [
            "$5$ máy",
            "$8$ máy",
            "$4$ máy",
            "$6$ máy"
          ],
          "answer": 3,
          "explain": "Tổng thời gian làm của cả cánh đồng: $4\\cdot 6\\cdot 10 = 240$ (giờ-máy). Mỗi máy làm được $5\\cdot 8 = 40$ giờ, nên số máy (tỉ lệ nghịch với số giờ mỗi máy làm) là $240 : 40 = 6$ máy."
        }
      ],
      "essay": [
        {
          "id": "d1e1",
          "level": "vua",
          "source": "SGK tr.20 – BT 6.31",
          "maxPoints": 1.5,
          "q": "Bốn lớp 7A, 7B, 7C, 7D có số học sinh lần lượt là $35$; $36$; $38$; $40$. Số sách mỗi lớp quyên góp tỉ lệ với số học sinh của lớp, và lớp 7D góp nhiều hơn lớp 7A là $10$ quyển. Hỏi mỗi lớp góp được bao nhiêu quyển sách?",
          "modelAnswer": "Gọi số sách các lớp 7A, 7B, 7C, 7D góp được lần lượt là $a, b, c, d$ (quyển).<br>Theo đề bài: $\\frac{a}{35} = \\frac{b}{36} = \\frac{c}{38} = \\frac{d}{40}$ và $d - a = 10$.<br>Theo tính chất dãy tỉ số bằng nhau: $\\frac{d}{40} = \\frac{a}{35} = \\frac{d - a}{40 - 35} = \\frac{10}{5} = 2$.<br>Suy ra $a = 35\\cdot 2 = 70$; $b = 36\\cdot 2 = 72$; $c = 38\\cdot 2 = 76$; $d = 40\\cdot 2 = 80$.<br>Vậy các lớp 7A, 7B, 7C, 7D góp lần lượt $70$; $72$; $76$; $80$ quyển.",
          "rubric": [
            {
              "pts": 0.5,
              "text": "Gọi ẩn, lập đúng dãy tỉ số bằng nhau và $d - a = 10$."
            },
            {
              "pts": 0.5,
              "text": "Áp dụng tính chất dãy tỉ số bằng nhau, tìm được giá trị chung bằng $2$."
            },
            {
              "pts": 0.5,
              "text": "Tính đúng $70$; $72$; $76$; $80$ quyển và kết luận."
            }
          ]
        },
        {
          "id": "d1e2",
          "level": "kho",
          "source": "SBT Bài 23 – BT 6.31",
          "maxPoints": 1.5,
          "q": "Ba tổ công nhân có tổng cộng $74$ người. Để làm xong cùng một khối lượng công việc, tổ I cần $4$ ngày, tổ II cần $5$ ngày, tổ III cần $6$ ngày. Biết năng suất mỗi người như nhau, tính số công nhân của mỗi tổ.",
          "modelAnswer": "Gọi số công nhân tổ I, II, III lần lượt là $x, y, z$ (người), $x + y + z = 74$.<br>Cùng khối lượng công việc, năng suất mỗi người như nhau nên số người và số ngày tỉ lệ nghịch: $4x = 5y = 6z$.<br>Chia cho $60$ (BCNN của $4, 5, 6$): $\\frac{x}{15} = \\frac{y}{12} = \\frac{z}{10} = \\frac{x+y+z}{15+12+10} = \\frac{74}{37} = 2$.<br>Suy ra $x = 30$; $y = 24$; $z = 20$.<br>Vậy tổ I có $30$ người, tổ II có $24$ người, tổ III có $20$ người.",
          "rubric": [
            {
              "pts": 0.5,
              "text": "Nhận ra số người và số ngày tỉ lệ nghịch, lập được $4x = 5y = 6z$."
            },
            {
              "pts": 0.5,
              "text": "Đưa về $\\frac{x}{15} = \\frac{y}{12} = \\frac{z}{10}$ và tính được giá trị chung bằng $2$."
            },
            {
              "pts": 0.5,
              "text": "Tìm đúng $30$; $24$; $20$ người và kết luận."
            }
          ]
        }
      ]
    },
    {
      "id": "d2",
      "name": "Đề 2",
      "mcq": [
        {
          "id": "d2q1",
          "level": "de",
          "source": "SGK tr.20 – BT 6.27",
          "q": "Cho bảng giá trị của hai đại lượng $x$ và $y$:<table><tr><td>$x$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$6$</td></tr><tr><td>$y$</td><td>$12$</td><td>$8$</td><td>$6$</td><td>$4$</td></tr></table>Công thức liên hệ giữa $x$ và $y$ là:",
          "options": [
            "$y = 6x$",
            "$y = 24x$",
            "$y = \\frac{24}{x}$",
            "$y = 14 - x$"
          ],
          "answer": 2,
          "explain": "Tích $x\\cdot y = 2\\cdot 12 = 3\\cdot 8 = 4\\cdot 6 = 6\\cdot 4 = 24$ không đổi nên $y$ tỉ lệ nghịch với $x$: $y = \\frac{24}{x}$."
        },
        {
          "id": "d2q2",
          "level": "de",
          "source": "SBT Bài 22 – Ví dụ 1",
          "q": "Cho biết $x$ và $y$ tỉ lệ thuận, khi $x = 4$ thì $y = 6$. Hệ số tỉ lệ của $y$ đối với $x$ là:",
          "options": [
            "$\\frac{3}{2}$",
            "$\\frac{2}{3}$",
            "$24$",
            "$10$"
          ],
          "answer": 0,
          "explain": "$y = kx$ nên $k = \\frac{y}{x} = \\frac{6}{4} = \\frac{3}{2}$. ($\\frac{2}{3}$ là hệ số tỉ lệ của $x$ đối với $y$.)"
        },
        {
          "id": "d2q3",
          "level": "de",
          "source": "SBT Bài 23 – BT 6.25",
          "q": "Cho biết $x$ và $y$ tỉ lệ nghịch, khi $x = 3$ thì $y = 8$. Khi $x = 6$ thì $y$ bằng:",
          "options": [
            "$16$",
            "$12$",
            "$2$",
            "$4$"
          ],
          "answer": 3,
          "explain": "Hệ số $a = 3\\cdot 8 = 24$. Khi $x = 6$: $y = \\frac{24}{6} = 4$. ($x$ gấp đôi thì $y$ giảm một nửa.)"
        },
        {
          "id": "d2q4",
          "level": "de",
          "source": "mới",
          "q": "Nếu $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $k$ ($k \\ne 0$) thì $x$ tỉ lệ thuận với $y$ theo hệ số tỉ lệ:",
          "options": [
            "$k$",
            "$\\frac{1}{k}$",
            "$-k$",
            "$k^2$"
          ],
          "answer": 1,
          "explain": "Từ $y = kx$ suy ra $x = \\frac{1}{k}\\,y$. Chú ý: với tỉ lệ <b>nghịch</b> thì hai hệ số tỉ lệ bằng nhau, còn với tỉ lệ <b>thuận</b> thì hai hệ số là nghịch đảo của nhau."
        },
        {
          "id": "d2q5",
          "level": "vua",
          "source": "SGK tr.20 – BT 6.28",
          "q": "Cho biết $x$ tỉ lệ nghịch với $y$ theo hệ số tỉ lệ $6$, $y$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $2$. Khi đó:",
          "options": [
            "$x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $12$",
            "$x$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $12$",
            "$x$ tỉ lệ thuận với $z$ theo hệ số tỉ lệ $3$",
            "$x$ tỉ lệ nghịch với $z$ theo hệ số tỉ lệ $3$"
          ],
          "answer": 2,
          "explain": "$x = \\frac{6}{y}$ và $y = \\frac{2}{z}$ nên $x = 6 : \\frac{2}{z} = \\frac{6z}{2} = 3z$. Vậy $x$ tỉ lệ <b>thuận</b> với $z$ theo hệ số $3$ (hai lần “nghịch” thành “thuận”)."
        },
        {
          "id": "d2q6",
          "level": "vua",
          "source": "SBT Bài 22 – BT 6.21",
          "q": "Hai công nhân được thưởng tỉ lệ với năng suất lao động là $5$ và $7$. Người thứ hai được thưởng nhiều hơn người thứ nhất $3$ triệu đồng. Người thứ nhất được thưởng:",
          "options": [
            "$10{,}5$ triệu đồng",
            "$15$ triệu đồng",
            "$12{,}5$ triệu đồng",
            "$7{,}5$ triệu đồng"
          ],
          "answer": 3,
          "explain": "$\\frac{x}{5} = \\frac{y}{7} = \\frac{y - x}{7 - 5} = \\frac{3}{2} = 1{,}5$. Suy ra $x = 5\\cdot 1{,}5 = 7{,}5$ triệu đồng (người thứ hai $10{,}5$ triệu đồng)."
        },
        {
          "id": "d2q7",
          "level": "vua",
          "source": "SGK tr.19 – Ví dụ 2",
          "q": "Giá một cây bút loại A bằng $75\\%$ giá một cây bút loại B. Với số tiền đủ mua $18$ cây bút loại B thì mua được bao nhiêu cây bút loại A?",
          "options": [
            "$24$ cây",
            "$14$ cây",
            "$30$ cây",
            "$22$ cây"
          ],
          "answer": 0,
          "explain": "Cùng số tiền thì số bút mua được tỉ lệ nghịch với giá một cây: $18 = 0{,}75\\cdot x$, nên $x = \\frac{18}{0{,}75} = 24$ cây."
        },
        {
          "id": "d2q8",
          "level": "vua",
          "source": "SBT Bài 22 – BT 6.20",
          "q": "Bảng sau cho biết lượng xăng một xe máy tiêu thụ theo quãng đường đi được:<table><tr><td>Quãng đường (km)</td><td>$10$</td><td>$20$</td><td>$50$</td><td>$100$</td></tr><tr><td>Xăng (lít)</td><td>$0{,}6$</td><td>$1{,}2$</td><td>$3$</td><td>$6$</td></tr></table>Để đi $250$ km, xe cần bao nhiêu lít xăng?",
          "options": [
            "$12$ lít",
            "$15$ lít",
            "$25$ lít",
            "$16{,}5$ lít"
          ],
          "answer": 1,
          "explain": "Tỉ số $\\frac{0{,}6}{10} = \\frac{1{,}2}{20} = \\frac{3}{50} = \\frac{6}{100} = 0{,}06$ không đổi → lượng xăng tỉ lệ thuận với quãng đường theo hệ số $0{,}06$. Đi $250$ km cần $0{,}06\\cdot 250 = 15$ lít."
        },
        {
          "id": "d2q9",
          "level": "vua",
          "source": "SBT Bài 22 – BT 6.24",
          "q": "Cho $x$ và $y$ tỉ lệ thuận; $x_1, x_2$ là hai giá trị của $x$ và $y_1, y_2$ là hai giá trị tương ứng của $y$. Biết $x_2 = 4$, $y_1 = -6$, $y_2 = 10$. Giá trị của $x_1$ là:",
          "options": [
            "$-\\frac{20}{3}$",
            "$\\frac{12}{5}$",
            "$-\\frac{15}{4}$",
            "$-\\frac{12}{5}$"
          ],
          "answer": 3,
          "explain": "Tỉ lệ thuận nên $\\frac{x_1}{x_2} = \\frac{y_1}{y_2}$, suy ra $x_1 = \\frac{x_2\\cdot y_1}{y_2} = \\frac{4\\cdot(-6)}{10} = -\\frac{12}{5}$."
        },
        {
          "id": "d2q10",
          "level": "kho",
          "source": "SBT Bài 23 – BT 6.32",
          "q": "Cho $x$ và $y$ tỉ lệ nghịch; $x_1 = 4$, $x_2 = 3$ là hai giá trị của $x$ và $y_1, y_2$ là hai giá trị tương ứng của $y$. Biết $3y_1 + 2y_2 = 34$. Khi đó:",
          "options": [
            "$y_1 = 8;\\ y_2 = 6$",
            "$y_1 = 4;\\ y_2 = 11$",
            "$y_1 = 6;\\ y_2 = 8$",
            "$y_1 = 2;\\ y_2 = 14$"
          ],
          "answer": 2,
          "explain": "Tỉ lệ nghịch nên $x_1y_1 = x_2y_2$: $4y_1 = 3y_2$, tức $\\frac{y_1}{3} = \\frac{y_2}{4} = \\frac{3y_1 + 2y_2}{9 + 8} = \\frac{34}{17} = 2$. Suy ra $y_1 = 6$, $y_2 = 8$. (Các cặp $4; 11$ và $2; 14$ cũng thoả $3y_1 + 2y_2 = 34$ nhưng không có $4y_1 = 3y_2$.)"
        },
        {
          "id": "d2q11",
          "level": "kho",
          "source": "mới",
          "q": "Quãng đường $AB$ được chia thành ba chặng dài bằng nhau. Một ô tô đi ba chặng với vận tốc lần lượt $40$ km/h, $60$ km/h và $120$ km/h, tổng thời gian là $3$ giờ. Quãng đường $AB$ dài:",
          "options": [
            "$180$ km",
            "$220$ km",
            "$120$ km",
            "$60$ km"
          ],
          "answer": 0,
          "explain": "Mỗi chặng dài bằng nhau nên thời gian tỉ lệ nghịch với vận tốc: $40t_1 = 60t_2 = 120t_3$, tức $\\frac{t_1}{3} = \\frac{t_2}{2} = \\frac{t_3}{1} = \\frac{3}{6} = \\frac{1}{2}$. Suy ra $t_1 = 1{,}5$ giờ, mỗi chặng dài $40\\cdot 1{,}5 = 60$ km, nên $AB = 3\\cdot 60 = 180$ km."
        }
      ],
      "essay": [
        {
          "id": "d2e1",
          "level": "vua",
          "source": "SGK tr.19 – Ví dụ 3",
          "maxPoints": 1.5,
          "q": "Một tam giác có chu vi $72$ cm và độ dài ba cạnh tỉ lệ với $2; 3; 4$. Tính độ dài các cạnh của tam giác.",
          "modelAnswer": "Gọi độ dài ba cạnh là $x, y, z$ (cm).<br>Theo đề bài: $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4}$ và $x + y + z = 72$.<br>Theo tính chất dãy tỉ số bằng nhau: $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4} = \\frac{x+y+z}{2+3+4} = \\frac{72}{9} = 8$.<br>Suy ra $x = 16$; $y = 24$; $z = 32$.<br>Vậy ba cạnh dài $16$ cm, $24$ cm, $32$ cm.",
          "rubric": [
            {
              "pts": 0.5,
              "text": "Gọi ẩn, lập đúng $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4}$ và $x + y + z = 72$."
            },
            {
              "pts": 0.5,
              "text": "Áp dụng tính chất dãy tỉ số bằng nhau được giá trị chung $8$."
            },
            {
              "pts": 0.5,
              "text": "Tính đúng $16$; $24$; $32$ cm và kết luận."
            }
          ]
        },
        {
          "id": "d2e2",
          "level": "kho",
          "source": "SBT Bài 23 – BT 6.28",
          "maxPoints": 1.5,
          "q": "Nam định mua $24$ hộp sữa. Cửa hàng giảm giá mỗi hộp $25\\%$. An nói: “Với số tiền đó bây giờ mua được $30$ hộp (thêm $25\\%$)”. Bình nói: “Mua được $32$ hộp”. Ai đúng? Giải thích.",
          "modelAnswer": "Sau khi giảm $25\\%$, giá mỗi hộp bằng $100\\% - 25\\% = 75\\% = 0{,}75$ giá cũ.<br>Với cùng số tiền, số hộp mua được tỉ lệ nghịch với giá một hộp. Gọi $x$ là số hộp mua được lúc giảm giá, ta có $24 = 0{,}75\\cdot x$.<br>Suy ra $x = \\frac{24}{0{,}75} = 32$ (hộp).<br>Vậy Bình đúng, An sai (số hộp tăng thêm $8$ hộp, tức khoảng $33\\%$ chứ không phải $25\\%$).",
          "rubric": [
            {
              "pts": 0.25,
              "text": "Tính được giá mới bằng $75\\%$ giá cũ."
            },
            {
              "pts": 0.5,
              "text": "Nhận ra số hộp và giá một hộp tỉ lệ nghịch, lập được $24 = 0{,}75\\cdot x$."
            },
            {
              "pts": 0.5,
              "text": "Tính đúng $x = 32$ hộp."
            },
            {
              "pts": 0.25,
              "text": "Kết luận Bình đúng, An sai."
            }
          ]
        }
      ]
    },
    {
      "id": "d3",
      "name": "Đề 3",
      "mcq": [
        {
          "id": "d3q1",
          "level": "de",
          "source": "mới",
          "q": "Công thức nào dưới đây cho biết $y$ tỉ lệ nghịch với $x$?",
          "options": [
            "$y = -3x$",
            "$y = \\frac{-3}{x}$",
            "$y = x - 3$",
            "$y = \\frac{x}{3}$"
          ],
          "answer": 1,
          "explain": "$y = \\frac{a}{x}$ với $a = -3 \\ne 0$ là tỉ lệ nghịch. $y = -3x$ và $y = \\frac{x}{3}$ là tỉ lệ thuận; $y = x - 3$ không thuộc hai loại."
        },
        {
          "id": "d3q2",
          "level": "de",
          "source": "SGK tr.20 – BT 6.27",
          "q": "Cho bảng giá trị:<table><tr><td>$x$</td><td>$0{,}5$</td><td>$1$</td><td>$1{,}5$</td><td>$2$</td></tr><tr><td>$y$</td><td>$1{,}5$</td><td>$3$</td><td>$4{,}5$</td><td>$6$</td></tr></table>Khẳng định nào đúng?",
          "options": [
            "$y$ tỉ lệ nghịch với $x$, $y = \\frac{3}{x}$",
            "$y$ tỉ lệ thuận với $x$, $y = \\frac{x}{3}$",
            "$y$ tỉ lệ nghịch với $x$, $xy = 0{,}75$",
            "$y$ tỉ lệ thuận với $x$, $y = 3x$"
          ],
          "answer": 3,
          "explain": "$\\frac{1{,}5}{0{,}5} = \\frac{3}{1} = \\frac{4{,}5}{1{,}5} = \\frac{6}{2} = 3$ không đổi nên $y = 3x$ (tỉ lệ thuận). Tích $xy$ thay đổi ($0{,}75$; $3$; …) nên không tỉ lệ nghịch."
        },
        {
          "id": "d3q3",
          "level": "de",
          "source": "mới",
          "q": "Nếu $y$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $a$ thì $x$ tỉ lệ nghịch với $y$ theo hệ số tỉ lệ:",
          "options": [
            "$a$",
            "$\\frac{1}{a}$",
            "$-a$",
            "$a^2$"
          ],
          "answer": 0,
          "explain": "$y = \\frac{a}{x} \\Leftrightarrow xy = a \\Leftrightarrow x = \\frac{a}{y}$. Hệ số vẫn là $a$ (khác với tỉ lệ thuận, hệ số đổi thành nghịch đảo)."
        },
        {
          "id": "d3q4",
          "level": "vua",
          "source": "SBT Bài 23 – BT 6.27",
          "q": "Cho bảng giá trị:<table><tr><td>$x$</td><td>$4$</td><td>$-6$</td><td>$8$</td><td>$12$</td></tr><tr><td>$y$</td><td>$9$</td><td>$-6$</td><td>$4{,}5$</td><td>$3$</td></tr></table>Khẳng định nào đúng?",
          "options": [
            "$x$ và $y$ tỉ lệ thuận, hệ số tỉ lệ $\\frac{9}{4}$",
            "$x$ và $y$ tỉ lệ nghịch, hệ số tỉ lệ $\\frac{1}{36}$",
            "$x$ và $y$ tỉ lệ nghịch, hệ số tỉ lệ $36$",
            "$x$ và $y$ không tỉ lệ thuận, cũng không tỉ lệ nghịch"
          ],
          "answer": 2,
          "explain": "$4\\cdot 9 = (-6)\\cdot(-6) = 8\\cdot 4{,}5 = 12\\cdot 3 = 36$ nên $x$ và $y$ tỉ lệ nghịch với hệ số $36$. Tỉ số $\\frac{y}{x}$ thay đổi ($\\frac{9}{4}$; $1$; …) nên không tỉ lệ thuận."
        },
        {
          "id": "d3q5",
          "level": "vua",
          "source": "SBT Bài 22 – BT 6.23",
          "q": "Cho $x$ tỉ lệ thuận với $y$ theo hệ số $0{,}6$ và $y$ tỉ lệ thuận với $z$ theo hệ số $5$. Khi $x = 12$ thì $z$ bằng:",
          "options": [
            "$4$",
            "$36$",
            "$0{,}25$",
            "$12$"
          ],
          "answer": 0,
          "explain": "$x = 0{,}6y = 0{,}6\\cdot 5z = 3z$, nên $x$ tỉ lệ thuận với $z$ theo hệ số $3$. Khi $x = 12$: $z = 12 : 3 = 4$."
        },
        {
          "id": "d3q6",
          "level": "vua",
          "source": "SGK tr.20 – BT 6.28",
          "q": "Cho $x$ tỉ lệ nghịch với $y$ theo hệ số $8$ và $y$ tỉ lệ thuận với $z$ theo hệ số $2$. Khi đó:",
          "options": [
            "$x$ tỉ lệ nghịch với $z$ theo hệ số $16$",
            "$x$ tỉ lệ nghịch với $z$ theo hệ số $4$",
            "$x$ tỉ lệ thuận với $z$ theo hệ số $4$",
            "$x$ tỉ lệ thuận với $z$ theo hệ số $16$"
          ],
          "answer": 1,
          "explain": "$x = \\frac{8}{y}$ và $y = 2z$ nên $x = \\frac{8}{2z} = \\frac{4}{z}$. Vậy $x$ tỉ lệ nghịch với $z$ theo hệ số $4$."
        },
        {
          "id": "d3q7",
          "level": "vua",
          "source": "mới",
          "q": "$12$ công nhân xây xong một bức tường trong $10$ ngày. Nếu có $15$ công nhân (năng suất như nhau) thì xây xong bức tường đó trong:",
          "options": [
            "$12{,}5$ ngày",
            "$7$ ngày",
            "$8$ ngày",
            "$13$ ngày"
          ],
          "answer": 2,
          "explain": "Cùng khối lượng công việc thì số công nhân và số ngày tỉ lệ nghịch: $12\\cdot 10 = 15\\cdot t$, nên $t = 120 : 15 = 8$ ngày."
        },
        {
          "id": "d3q8",
          "level": "vua",
          "source": "SBT Bài 22 – Ví dụ 3",
          "q": "Ba lớp trồng tổng cộng $180$ cây; số cây mỗi lớp trồng tỉ lệ thuận với $4; 5; 6$. Lớp thứ hai trồng được:",
          "options": [
            "$48$ cây",
            "$72$ cây",
            "$45$ cây",
            "$60$ cây"
          ],
          "answer": 3,
          "explain": "$\\frac{x}{4} = \\frac{y}{5} = \\frac{z}{6} = \\frac{180}{4+5+6} = 12$. Lớp thứ hai trồng $y = 5\\cdot 12 = 60$ cây."
        },
        {
          "id": "d3q9",
          "level": "vua",
          "source": "mới",
          "q": "Chia số $26$ thành ba phần <b>tỉ lệ nghịch</b> với $2; 3; 4$. Phần ứng với số $2$ là:",
          "options": [
            "$12$",
            "$6$",
            "$8$",
            "$10$"
          ],
          "answer": 0,
          "explain": "$2x = 3y = 4z$, chia cho $12$: $\\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3} = \\frac{26}{13} = 2$. Suy ra $x = 12$, $y = 8$, $z = 6$. (Phần ứng với số nhỏ nhất lại lớn nhất.)"
        },
        {
          "id": "d3q10",
          "level": "kho",
          "source": "SBT Bài 22 – BT 6.24",
          "q": "Cho $x$ và $y$ tỉ lệ thuận; $x_1, x_2$ là hai giá trị khác nhau của $x$ và $y_1, y_2$ là hai giá trị tương ứng của $y$. Biết $x_1 = 3$, $y_1 = -6$ và $y_2 - x_2 = 27$. Khi đó:",
          "options": [
            "$x_2 = 9;\\ y_2 = -18$",
            "$x_2 = 27;\\ y_2 = -54$",
            "$x_2 = -18;\\ y_2 = 9$",
            "$x_2 = -9;\\ y_2 = 18$"
          ],
          "answer": 3,
          "explain": "Hệ số $k = \\frac{y_1}{x_1} = \\frac{-6}{3} = -2$, nên $y_2 = -2x_2$. Thay vào: $-2x_2 - x_2 = 27 \\Rightarrow -3x_2 = 27 \\Rightarrow x_2 = -9$, $y_2 = 18$."
        },
        {
          "id": "d3q11",
          "level": "kho",
          "source": "SBT Bài 23 – BT 6.32",
          "q": "Cho $x$ và $y$ tỉ lệ nghịch; $x_1, x_2$ là hai giá trị khác nhau của $x$ và $y_1, y_2$ là hai giá trị tương ứng của $y$. Biết $x_2 = 6$, $y_1 = -4$ và $x_1 + 3y_2 = 6$. Khi đó:",
          "options": [
            "$x_1 = 6;\\ y_2 = -4$",
            "$x_1 = -6;\\ y_2 = 4$",
            "$x_1 = -6;\\ y_2 = -4$",
            "$x_1 = 3;\\ y_2 = 1$"
          ],
          "answer": 1,
          "explain": "Tỉ lệ nghịch nên $x_1y_1 = x_2y_2$: $-4x_1 = 6y_2$, suy ra $3y_2 = -2x_1$. Thay vào: $x_1 - 2x_1 = 6 \\Rightarrow x_1 = -6$, $y_2 = \\frac{-4\\cdot(-6)}{6} = 4$."
        }
      ],
      "essay": [
        {
          "id": "d3e1",
          "level": "vua",
          "source": "SGK tr.19 – Ví dụ 2",
          "maxPoints": 1.5,
          "q": "a) Mua $5$ m vải hết $400$ nghìn đồng. Hỏi mua $8$ m vải cùng loại hết bao nhiêu tiền?<br>b) Với số tiền mua $8$ m vải ở câu a, nếu mua loại vải khác có giá mỗi mét bằng $80\\%$ giá loại cũ thì mua được bao nhiêu mét?<br>(Ở mỗi câu, nói rõ hai đại lượng tỉ lệ thuận hay tỉ lệ nghịch.)",
          "modelAnswer": "a) Giá mỗi mét không đổi nên số tiền tỉ lệ thuận với số mét vải: $\\frac{x}{8} = \\frac{400}{5} = 80$, suy ra $x = 640$ (nghìn đồng).<br>b) Với cùng số tiền $640$ nghìn đồng, số mét vải mua được tỉ lệ nghịch với giá một mét. Gọi $y$ là số mét vải loại mới: $8 = 0{,}8\\cdot y$, suy ra $y = \\frac{8}{0{,}8} = 10$ (m).<br>(Kiểm tra: giá loại mới $0{,}8\\cdot 80 = 64$ nghìn đồng/m; $640 : 64 = 10$ m.)",
          "rubric": [
            {
              "pts": 0.25,
              "text": "a) Nêu được số tiền và số mét vải tỉ lệ thuận."
            },
            {
              "pts": 0.5,
              "text": "a) Tính đúng $640$ nghìn đồng."
            },
            {
              "pts": 0.25,
              "text": "b) Nêu được số mét vải và giá một mét tỉ lệ nghịch."
            },
            {
              "pts": 0.5,
              "text": "b) Tính đúng $10$ m."
            }
          ]
        },
        {
          "id": "d3e2",
          "level": "kho",
          "source": "mới",
          "maxPoints": 1.5,
          "q": "Ba đội máy cày, cày ba cánh đồng có diện tích bằng nhau. Đội I cày xong trong $3$ ngày, đội II trong $5$ ngày, đội III trong $6$ ngày. Đội I nhiều hơn đội II $4$ máy. Hỏi mỗi đội có bao nhiêu máy (năng suất các máy như nhau)?",
          "modelAnswer": "Gọi số máy của ba đội lần lượt là $x, y, z$ (máy), $x - y = 4$.<br>Cùng diện tích, số máy và số ngày tỉ lệ nghịch: $3x = 5y = 6z$.<br>Chia cho $30$ (BCNN của $3, 5, 6$): $\\frac{x}{10} = \\frac{y}{6} = \\frac{z}{5} = \\frac{x - y}{10 - 6} = \\frac{4}{4} = 1$.<br>Suy ra $x = 10$; $y = 6$; $z = 5$.<br>Vậy đội I có $10$ máy, đội II có $6$ máy, đội III có $5$ máy.",
          "rubric": [
            {
              "pts": 0.5,
              "text": "Nhận ra số máy và số ngày tỉ lệ nghịch, lập được $3x = 5y = 6z$ và $x - y = 4$."
            },
            {
              "pts": 0.5,
              "text": "Đưa về $\\frac{x}{10} = \\frac{y}{6} = \\frac{z}{5}$, tính được giá trị chung bằng $1$."
            },
            {
              "pts": 0.5,
              "text": "Tìm đúng $10$; $6$; $5$ máy và kết luận."
            }
          ]
        }
      ]
    }
  ]
});
