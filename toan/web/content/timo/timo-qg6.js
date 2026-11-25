registerLesson({
  id: "timo-qg6", chapter: 100, kind: "exam",
  title: "TIMO Vòng quốc gia – Đề số 6",
  exam: { round: "Vòng quốc gia TIMO", minutes: 90, points: 4, count: 25 },
  source: "Bộ đề ôn thi TIMO Khối 7 (FERMAT) – đề tr.49–51, lời giải tr.117–121, đáp án tham khảo tr.138",
  theory: [
    { heading: "Thể lệ", html: "25 câu điền đáp án · 90 phút · mỗi câu đúng được 4 điểm (tối đa 100 điểm), câu sai hoặc bỏ trống không bị trừ điểm.<br>Đề gồm 5 chủ đề, mỗi chủ đề 5 câu: Tư duy lô-gic (câu 1–5), Đại số (6–10), Lý thuyết số (11–15), Hình học (16–20), Tổ hợp (21–25)." }
  ],
  sets: [{ id: "d1", name: "Đề số 6",
    fill: [
      // ---------- Tư duy lô-gic ----------
      { id: "q1", topic: "logic", level: "vua", source: "TIMO VQG Đề 6 – câu 1",
        q: "Có 22 chiếc đũa màu trắng, 18 chiếc đũa màu vàng và 39 chiếc đũa màu xanh được trộn lẫn với nhau. Nếu muốn lấy được 2 đôi đũa màu xanh và 2 đôi đũa không phải màu xanh trong bóng tối thì cần lấy ra ít nhất bao nhiêu chiếc đũa?<span class=\"en\">There are 22 pieces of white chopsticks, 18 pieces of yellow chopsticks and 39 pieces of blue chopsticks mixed together. If you want to get 2 pairs of blue chopsticks and 2 pairs of chopsticks which are not blue in the dark, at least how many pieces of chopsticks are needed to be taken?</span>",
        answers: ["44"], unit: "chiếc",
        explain: "Một đôi đũa gồm 2 chiếc cùng màu. Xét trường hợp xấu nhất:<br>• Lấy ra hết 39 chiếc đũa xanh (đã đủ 2 đôi xanh nhưng chưa có đũa trắng, vàng).<br>• Sau đó lấy được 3 chiếc trắng và 1 chiếc vàng (hoặc 3 chiếc vàng và 1 chiếc trắng): mới có 1 đôi không phải màu xanh.<br>Lúc này chỉ cần lấy thêm 1 chiếc nữa (trắng hay vàng đều được) là có đủ 2 đôi không phải màu xanh.<br>(Trường hợp ngược lại: lấy hết $22 + 18 = 40$ chiếc trắng, vàng và 3 chiếc xanh, tức 43 chiếc, vẫn chưa đủ 2 đôi xanh; chiếc thứ 44 sẽ giúp đạt yêu cầu.)<br>Số chiếc đũa cần lấy ít nhất: $39 + 3 + 1 + 1 = 44$." },

      { id: "q2", topic: "logic", level: "kho", source: "TIMO VQG Đề 6 – câu 2",
        q: "A, B, C, D và E đang chuyền bóng cho nhau. Bắt đầu từ A, sau lần chuyền thứ năm bóng sẽ đến B. Trong quá trình chuyền, có ít nhất 1 lần bóng được chuyền đến A. Hỏi có bao nhiêu cách chuyền bóng?<span class=\"en\">A, B, C, D and E are passing balls. Starting from A, 5th time pass will return to B. Within the pass, there is at least 1 time to A, how many passing methods are there?</span>",
        answers: ["124"], unit: "cách",
        explain: "Quy luật: kể từ lượt thứ 2, số cách để bóng đến một bạn bằng tổng số cách để bóng đến các bạn còn lại ở lượt trước đó (vì không ai tự chuyền cho mình).<br><b>Bước 1: Đếm tất cả các cách</b> (bắt đầu từ A, sau 5 lượt bóng ở B):<table><tr><th></th><th>Lượt 1</th><th>Lượt 2</th><th>Lượt 3</th><th>Lượt 4</th><th>Lượt 5</th></tr><tr><td>A</td><td>0</td><td>4</td><td>12</td><td>52</td><td></td></tr><tr><td>B</td><td>1</td><td>3</td><td>13</td><td>51</td><td>205</td></tr><tr><td>C</td><td>1</td><td>3</td><td>13</td><td>51</td><td></td></tr><tr><td>D</td><td>1</td><td>3</td><td>13</td><td>51</td><td></td></tr><tr><td>E</td><td>1</td><td>3</td><td>13</td><td>51</td><td></td></tr></table>Có $205$ cách chuyền trong 5 lượt bắt đầu từ A và kết thúc ở B (ví dụ lượt 5 đến B: $52 + 51 + 51 + 51 = 205$).<br><b>Bước 2: Đếm các cách mà A không lần nào nhận bóng</b>:<table><tr><th></th><th>Lượt 1</th><th>Lượt 2</th><th>Lượt 3</th><th>Lượt 4</th><th>Lượt 5</th></tr><tr><td>A</td><td>0</td><td>0</td><td>0</td><td>0</td><td></td></tr><tr><td>B</td><td>1</td><td>3</td><td>9</td><td>27</td><td>81</td></tr><tr><td>C</td><td>1</td><td>3</td><td>9</td><td>27</td><td></td></tr><tr><td>D</td><td>1</td><td>3</td><td>9</td><td>27</td><td></td></tr><tr><td>E</td><td>1</td><td>3</td><td>9</td><td>27</td><td></td></tr></table>Có $81$ cách.<br><b>Bước 3:</b> Số cách chuyền mà A nhận bóng ít nhất 1 lần: $205 - 81 = 124$ (cách)." },

      { id: "q3", topic: "logic", level: "vua", source: "TIMO VQG Đề 6 – câu 3",
        q: "Nếu $\\overline{abcd} + \\overline{badc} = 17743$, tính giá trị của $a + b + c + d$.<span class=\"en\">If $\\overline{abcd} + \\overline{badc} = 17743$, calculate $a + b + c + d$.</span>",
        answers: ["29"],
        explain: "Phân tích cấu tạo số:<br>$\\overline{abcd} + \\overline{badc} = (1000a + 100b + 10c + d) + (1000b + 100a + 10d + c) = 1100(a + b) + 11(c + d) = 17743$.<br>Chia hai vế cho 11: $100(a + b) + (c + d) = 1613$.<br>Vì $c + d \\le 18$ nên $a + b = 16$ và $c + d = 13$.<br>Suy ra $a + b + c + d = 29$." },

      { id: "q4", topic: "logic", level: "de", source: "TIMO VQG Đề 6 – câu 4",
        q: "Có một số con gà và thỏ ở trong chuồng. Số gà gấp 5 lần số thỏ. Tổng số chân gà nhiều hơn tổng số chân thỏ là 72. Hỏi có bao nhiêu con thỏ?<span class=\"en\">There are some chickens and rabbits in a cage. The number of chickens is 5 times as the number of rabbits. The total number of chicken legs is 72 more than that of rabbit. How many rabbit(s) is / are there?</span>",
        answers: ["12"], unit: "con",
        explain: "Gọi $x$ là số thỏ. Khi đó số chân thỏ là $4x$.<br>Số gà là $5x$, số chân gà là $2 \\times 5x = 10x$.<br>Vì số chân gà nhiều hơn số chân thỏ là 72 nên $10x - 4x = 72$, tức $6x = 72$, $x = 12$.<br>Vậy có $12$ con thỏ." },

      { id: "q5", topic: "logic", level: "vua", source: "TIMO VQG Đề 6 – câu 5",
        q: "Theo quy luật dưới đây, số ở chỗ trống là số nào?<br>$$1,\\ 1,\\ 4,\\ 13,\\ 43,\\ 142,\\ ?,\\ \\ldots$$<span class=\"en\">According to the pattern shown below, what is the number in the blank?</span>",
        answers: ["469"],
        explain: "Quy luật: kể từ số thứ ba, mỗi số bằng <b>3 lần số liền trước cộng với số đứng trước đó nữa</b>:<br>$1 \\times 3 + 1 = 4$; $\\ 4 \\times 3 + 1 = 13$; $\\ 13 \\times 3 + 4 = 43$; $\\ 43 \\times 3 + 13 = 142$.<br>Số tiếp theo là $142 \\times 3 + 43 = 469$." },

      // ---------- Đại số ----------
      { id: "q6", topic: "algebra", level: "de", source: "TIMO VQG Đề 6 – câu 6",
        q: "Phân tích đa thức $x^2 + 2x - 63$ thành nhân tử.<span class=\"en\">Factorize $x^2 + 2x - 63$.</span>",
        answers: ["(x+9)(x-7)", "(x-7)(x+9)"], shown: "$(x+9)(x-7)$",
        explain: "Tách hạng tử $2x = 9x - 7x$:<br>$x^2 + 2x - 63 = x^2 - 7x + 9x - 63 = x(x - 7) + 9(x - 7) = (x + 9)(x - 7)$." },

      { id: "q7", topic: "algebra", level: "de", source: "TIMO VQG Đề 6 – câu 7",
        q: "Có bao nhiêu nghiệm nguyên âm $x$ thoả mãn $8x + 92 > 16$?<span class=\"en\">How many negative integral solution(s) is / are there for $x$ if $8x + 92 > 16$?</span>",
        answers: ["9"],
        explain: "$8x + 92 > 16 \\iff 8x > -76 \\iff x > -9{,}5$.<br>Các số nguyên âm thoả mãn là $-9, -8, \\ldots, -1$.<br>Vậy có $9$ nghiệm nguyên âm." },

      { id: "q8", topic: "algebra", level: "vua", source: "TIMO VQG Đề 6 – câu 8",
        q: "Cho $a$ là một số thực âm và $a \\ne -1$. Nếu $a + \\dfrac{10}{a + 1} = -8$, tìm giá trị nhỏ nhất của $a$.<span class=\"en\">Given that $a$ is a negative real number and $a \\ne -1$. If $a + \\dfrac{10}{a + 1} = -8$, find the minimum value of $a$.</span>",
        answers: ["-6"],
        explain: "Nhân hai vế với $a + 1 \\ne 0$:<br>$a(a + 1) + 10 = -8(a + 1) \\iff a^2 + 9a + 18 = 0$<br>$\\iff a^2 + 6a + 3a + 18 = 0 \\iff (a + 6)(a + 3) = 0 \\iff a = -3$ hoặc $a = -6$.<br>Cả hai giá trị đều âm và khác $-1$. Giá trị nhỏ nhất của $a$ là $-6$." },

      { id: "q9", topic: "algebra", level: "de", source: "TIMO VQG Đề 6 – câu 9",
        q: "Tìm giá trị của $x$ biết $(96 + 23x) - (11x - 48) = 0$.<span class=\"en\">Find the value of $x$ if $(96 + 23x) - (11x - 48) = 0$.</span>",
        answers: ["-12"],
        explain: "$(96 + 23x) - (11x - 48) = 0$<br>$96 + 23x - 11x + 48 = 0$<br>$12x + 144 = 0$<br>$x = -12$." },

      { id: "q10", topic: "algebra", level: "vua", source: "TIMO VQG Đề 6 – câu 10",
        q: "Cho $a$ và $b$ là các số thực thoả mãn $a - b = 6$ và $ab = 6$. Tìm giá trị của $\\dfrac{(a + b)^3}{a^2 - b^2}$.<span class=\"en\">Given $a$ and $b$ are real numbers so that $a - b = 6$ and $ab = 6$, find the value of $\\dfrac{(a + b)^3}{a^2 - b^2}$.</span>",
        answers: ["10"],
        explain: "Từ $a - b = 6$ suy ra $(a - b)^2 = 36$, nên $a^2 + b^2 = 36 + 2ab = 36 + 12 = 48$.<br>Ta có<br>$$\\dfrac{(a+b)^3}{a^2 - b^2} = \\dfrac{(a+b)^3}{(a+b)(a-b)} = \\dfrac{(a+b)^2}{a-b} = \\dfrac{a^2 + 2ab + b^2}{a - b} = \\dfrac{48 + 2 \\times 6}{6} = 10.$$" },

      // ---------- Lý thuyết số ----------
      { id: "q11", topic: "number", level: "vua", source: "TIMO VQG Đề 6 – câu 11",
        q: "Biết $x$ là số hữu tỉ, $x > 0$ và $x = 3 + \\cfrac{10}{3 + \\cfrac{10}{3 + \\ldots}}$. Tìm $x$.<span class=\"en\">It is known that $x$ is rational, $x > 0$ and $x = 3 + \\cfrac{10}{3 + \\cfrac{10}{3 + \\ldots}}$. Find $x$.</span>",
        answers: ["5"],
        explain: "Phần mẫu $3 + \\cfrac{10}{3 + \\ldots}$ lặp lại chính biểu thức $x$, nên $x = 3 + \\dfrac{10}{x}$ (với $x > 0$).<br>$\\Rightarrow x^2 = 3x + 10 \\iff x^2 - 3x - 10 = 0 \\iff x^2 - 5x + 2x - 10 = 0 \\iff (x - 5)(x + 2) = 0$.<br>$\\Rightarrow x = 5$ hoặc $x = -2$. Vì $x > 0$ nên $x = 5$." },

      { id: "q12", topic: "number", level: "de", source: "TIMO VQG Đề 6 – câu 12",
        q: "Tìm tổng tất cả các ước dương của 786.<span class=\"en\">Find the sum of all positive factors of 786.</span>",
        answers: ["1584"],
        explain: "Ta có $786 = 2 \\times 3 \\times 131$ (131 là số nguyên tố).<br>Mỗi ước dương có dạng $2^{x} \\cdot 3^{y} \\cdot 131^{z}$ với $x, y, z \\in \\{0; 1\\}$, nên tổng các ước dương là<br>$(1 + 2) \\times (1 + 3) \\times (1 + 131) = 3 \\times 4 \\times 132 = 1584$." },

      { id: "q13", topic: "number", level: "de", source: "TIMO VQG Đề 6 – câu 13",
        q: "Cho $x > 0$ và $x + \\dfrac{1}{x} = 22$. Tìm giá trị của $x^2 + \\dfrac{1}{x^2}$.<span class=\"en\">Given $x > 0$ and $x + \\dfrac{1}{x} = 22$, find the value of $x^2 + \\dfrac{1}{x^2}$.</span>",
        answers: ["482"],
        explain: "$x^2 + \\dfrac{1}{x^2} = \\left(x + \\dfrac{1}{x}\\right)^2 - 2 \\cdot x \\cdot \\dfrac{1}{x} = 22^2 - 2 = 484 - 2 = 482$." },

      { id: "q14", topic: "number", level: "vua", source: "TIMO VQG Đề 6 – câu 14",
        q: "Tìm chữ số hàng đơn vị của $A$ biết $A = 13 + 13^2 + 13^3 + 13^4 + \\ldots + 13^{24} + 13^{25}$.<span class=\"en\">Find the unit digit of $A$ if $A = 13 + 13^2 + 13^3 + 13^4 + \\ldots + 13^{24} + 13^{25}$.</span>",
        answers: ["3"],
        explain: "Chữ số hàng đơn vị của $13^k$ bằng chữ số hàng đơn vị của $3^k$, nên chỉ cần xét $B = 3 + 3^2 + 3^3 + \\ldots + 3^{25}$.<br>Ghép cặp các luỹ thừa hơn kém nhau 2 bậc:<br>$B = 3 + (3^2 + 3^4) + (3^3 + 3^5) + \\ldots + (3^{22} + 3^{24}) + (3^{23} + 3^{25})$<br>$\\ \\ = 3 + 3^2(1 + 9) + 3^3(1 + 9) + \\ldots + 3^{22}(1 + 9) + 3^{23}(1 + 9)$<br>$\\ \\ = 3 + 10 \\cdot (3^2 + 3^3 + \\ldots + 3^{23})$.<br>Phần sau tận cùng là 0, nên chữ số hàng đơn vị của $A$ là $3$." },

      { id: "q15", topic: "number", level: "vua", source: "TIMO VQG Đề 6 – câu 15",
        q: "Hiệu của hai số chính phương là 253. Tìm giá trị lớn nhất của số chính phương lớn hơn.<span class=\"en\">The difference between two square numbers is 253. Find the maximum value of the larger square.</span>",
        answers: ["16129"],
        explain: "Gọi hai số chính phương là $a^2$ và $b^2$ ($a > b \\ge 0$). Theo đề bài $a^2 - b^2 = 253$, tức $(a - b)(a + b) = 253$.<br>Vì $a - b < a + b$ và $253 = 1 \\times 253 = 11 \\times 23$ nên:<br>• Trường hợp 1: $a - b = 1$, $a + b = 253 \\Rightarrow a = 127$, $b = 126$.<br>• Trường hợp 2: $a - b = 11$, $a + b = 23 \\Rightarrow a = 17$, $b = 6$.<br>Giá trị lớn nhất của số chính phương lớn hơn là $127^2 = 16129$." },

      // ---------- Hình học ----------
      { id: "q16", topic: "geometry", level: "de", source: "TIMO VQG Đề 6 – câu 16",
        q: "$M(-18; -22)$ là trung điểm của $A(x; 8)$ và $B(10; y)$. Tìm $x + y$.<span class=\"en\">$M(-18, -22)$ is the mid-point of $A(x, 8)$, and $B(10, y)$. Find $x + y$.</span>",
        answers: ["-98"],
        explain: "Toạ độ trung điểm bằng trung bình cộng toạ độ hai đầu mút:<br>$-18 = \\dfrac{x + 10}{2} \\Rightarrow x + 10 = -36 \\Rightarrow x = -46$;<br>$-22 = \\dfrac{8 + y}{2} \\Rightarrow 8 + y = -44 \\Rightarrow y = -52$.<br>Vậy $x + y = -46 + (-52) = -98$." },

      { id: "q17", topic: "geometry", level: "vua", source: "TIMO VQG Đề 6 – câu 17",
        q: "Một góc trong của đa giác đều $n$ cạnh gấp 17 lần một góc ngoài. Tìm $n$.<span class=\"en\">An interior angle of an $n$-sided regular polygon is 17 times of an exterior angle. Find $n$.</span>",
        answers: ["36"],
        explain: "Góc trong và góc ngoài tại một đỉnh bù nhau (tổng $180^\\circ$), góc trong gấp 17 lần góc ngoài nên góc trong bằng $180^\\circ : (17 + 1) \\times 17 = 170^\\circ$.<br>Đa giác $n$ cạnh chia được thành $n - 2$ tam giác nên tổng các góc trong là $180^\\circ (n - 2)$.<br>Do đó $170^\\circ \\cdot n = 180^\\circ (n - 2) \\Rightarrow 10n = 360 \\Rightarrow n = 36$.<br>(Cách khác: góc ngoài bằng $10^\\circ$, tổng các góc ngoài của đa giác lồi là $360^\\circ$, nên $n = 360 : 10 = 36$.)" },

      { id: "q18", topic: "geometry", level: "vua", source: "TIMO VQG Đề 6 – câu 18",
        q: "Như hình vẽ, $ABCDEFGH$ là một hình lập phương. Nếu khoảng cách giữa $A$ và $F$ là $4\\sqrt{3}$, tìm thể tích của hình lập phương.<br><img class=\"fig\" src=\"content/timo/img/qg6-q18.png\" alt=\"Hình câu 18\"><span class=\"en\">Shown in the graph, ABCDEFGH is a cube. If the distance between of A and F is $4\\sqrt{3}$, find the volume of the cube.</span>",
        answers: ["64"],
        explain: "Gọi cạnh hình lập phương là $AH$. $AF$ là đường chéo của hình lập phương.<br>Tam giác $AHF$ vuông tại $H$, tam giác $HEF$ vuông tại $E$, nên theo định lí Pythagore:<br>$AF = \\sqrt{AH^2 + HF^2} = \\sqrt{AH^2 + HE^2 + EF^2} = \\sqrt{3AH^2} = AH\\sqrt{3}$.<br>Vì $AF = 4\\sqrt{3}$ nên $AH = 4$.<br>Thể tích hình lập phương: $4 \\times 4 \\times 4 = 64$." },

      { id: "q19", topic: "geometry", level: "vua", source: "TIMO VQG Đề 6 – câu 19",
        q: "Một khối hộp chữ nhật đặc được tạo thành bằng cách ghép 770 khối lập phương có độ dài cạnh 1cm. Tìm giá trị nhỏ nhất của diện tích toàn phần của hình hộp chữ nhật đó.<span class=\"en\">A solid cuboid is formed by merging 770 cubes with side length 1cm. Find the minimum value of the total surface area of the cuboid.</span>",
        answers: ["514"], unit: "cm²", shown: "$514$ cm²",
        explain: "Các kích thước $a, b, c$ (cm) của hình hộp là số nguyên dương với $a \\cdot b \\cdot c = 770 = 2 \\times 5 \\times 7 \\times 11$.<br>Diện tích toàn phần $2(ab + bc + ca)$ nhỏ nhất khi ba kích thước gần nhau nhất có thể, tức là $7 \\times 10 \\times 11$ (so sánh: $5 \\times 11 \\times 14$ cho $558$, $2 \\times 35 \\times 11$ cho $1064$, …).<br>Diện tích toàn phần nhỏ nhất: $2 \\times (7 \\times 10 + 10 \\times 11 + 7 \\times 11) = 2 \\times 257 = 514$ (cm²)." },

      { id: "q20", topic: "geometry", level: "kho", source: "TIMO VQG Đề 6 – câu 20",
        q: "Hình dưới đây là một hình chữ nhật được chồng lên bởi một phần tư hình tròn và một tam giác vuông. Tìm chu vi của phần tô đậm. (Lấy $\\pi = \\dfrac{22}{7}$) <i>(Căn bậc hai viết dạng <code>√2</code> hoặc <code>sqrt(2)</code>.)</i><br><img class=\"fig\" src=\"content/timo/img/qg6-q20.png\" alt=\"Hình câu 20\"><span class=\"en\">The figure below is a rectangle overlapped by a quarter circle and a right-angled triangle. Find the perimeter of the shaded region. (Take $\\pi = \\dfrac{22}{7}$)</span>",
        answers: ["25+7√2", "7√2+25", "25+7sqrt2", "7sqrt2+25", "25+7sqrt(2)", "7sqrt(2)+25", "25+7√(2)", "7√(2)+25"], shown: "$25 + 7\\sqrt{2}$",
        explain: "Hình chữ nhật có chiều rộng 7, chiều dài 14. Phần tư hình tròn có tâm ở góc dưới bên trái, bán kính 7. Phần tô đậm được giới hạn bởi cạnh huyền của tam giác vuông, cạnh dài 14 bên phải và cung phần tư đường tròn.<br>• Tam giác vuông có hai cạnh góc vuông là $7$ và $14 - 7 = 7$, theo định lí Pythagore, cạnh huyền là $\\sqrt{7^2 + 7^2} = 7\\sqrt{2}$.<br>• Độ dài cung phần tư đường tròn: $\\dfrac{2\\pi \\cdot 7}{4} = \\dfrac{2 \\cdot 22 \\cdot 7}{7 \\cdot 4} = 11$.<br>Chu vi phần tô đậm: $11 + 14 + 7\\sqrt{2} = 25 + 7\\sqrt{2}$." },

      // ---------- Tổ hợp ----------
      { id: "q21", topic: "combi", level: "kho", source: "TIMO VQG Đề 6 – câu 21",
        q: "Dùng các chữ số 1, 4, 6, 7, 8, 9 để lập các số có 5 chữ số. Biết rằng mỗi chữ số chỉ được dùng một lần và các chữ số lẻ không được đứng cạnh nhau. Hỏi lập được bao nhiêu số như vậy?<span class=\"en\">Use 1, 4, 6, 7, 8, 9 to form 5-digit numbers. Given that each digit can only be used once and the odd digits cannot be next to each other. How many number(s) can be formed in this way?</span>",
        answers: ["252"], unit: "số",
        explain: "Có 3 chữ số lẻ (1, 7, 9) và 3 chữ số chẵn (4, 6, 8). Số có 5 chữ số nên có 3 lẻ + 2 chẵn hoặc 2 lẻ + 3 chẵn (kí hiệu L là lẻ, C là chẵn).<br><b>Trường hợp 1: 3 chữ số lẻ, 2 chữ số chẵn.</b> Chỉ có 1 cách sắp xếp chẵn – lẻ: LCLCL.<br>Xếp 3 chữ số lẻ vào 3 vị trí L: $3 \\times 2 \\times 1 = 6$ cách; chọn và xếp 2 trong 3 chữ số chẵn vào 2 vị trí C: $3 \\times 2 = 6$ cách.<br>Số các số: $6 \\times 6 = 36$.<br><b>Trường hợp 2: 2 chữ số lẻ, 3 chữ số chẵn.</b> Có 6 cách sắp xếp chẵn – lẻ: LCLCC, LCCLC, LCCCL, CLCLC, CLCCL, CCLCL.<br>Với mỗi cách: chọn và xếp 2 trong 3 chữ số lẻ: $3 \\times 2 = 6$ cách; xếp 3 chữ số chẵn: $3 \\times 2 \\times 1 = 6$ cách → $36$ số.<br>Số các số: $36 \\times 6 = 216$.<br>Vậy có tất cả $36 + 216 = 252$ số." },

      { id: "q22", topic: "combi", level: "kho", source: "TIMO VQG Đề 6 – câu 22",
        q: "Trong khoảng từ 10 giờ sáng đến 11 giờ sáng, thời điểm gần nhất mà kim giờ và kim phút vuông góc với nhau là lúc mấy giờ? <i>(Điền số phút sau 10 giờ, ví dụ: lúc 10 giờ $3\\frac{1}{2}$ phút thì điền <code>3 1/2</code>.)</i><span class=\"en\">What is the nearest time while the hour hand and the minute hand are perpendicular to each other between 10am and 11am?</span>",
        answers: ["5 5/11", "60/11", "10:5 5/11", "10:05 5/11", "10h5 5/11", "10h05 5/11"], unit: "phút", shown: "10 giờ $5\\frac{5}{11}$ phút",
        explain: "Gọi $t$ (phút) là thời gian kể từ lúc 10 giờ đến lúc kim giờ và kim phút vuông góc.<br>Mỗi phút kim phút quay được $360^\\circ : 60 = 6^\\circ$; kim giờ quay được $360^\\circ : 12 : 60 = 0{,}5^\\circ$.<br>Lúc 10 giờ, kim phút chỉ số 12, kim giờ chỉ số 10, hai kim cách nhau $360^\\circ : 12 \\times 2 = 60^\\circ$.<br>Sau $t$ phút, kim phút quay ra xa kim giờ, góc giữa hai kim là $(60 - 0{,}5t) + 6t = 60 + 5{,}5t$ (độ).<br>Hai kim vuông góc lần đầu khi $60 + 5{,}5t = 90 \\Rightarrow t = \\dfrac{30}{5{,}5} = \\dfrac{60}{11} = 5\\dfrac{5}{11}$.<br>Vậy thời điểm cần tìm là 10 giờ $5\\dfrac{5}{11}$ phút." },

      { id: "q23", topic: "combi", level: "vua", source: "TIMO VQG Đề 6 – câu 23",
        q: "Có 40 lá bài được đánh số từ 1 đến 40, rút ngẫu nhiên 2 lá bài. Tìm xác suất để cả hai lá bài rút được đều là bội của 3.<span class=\"en\">40 cards are marked from 1 to 40 and 2 cards are drawn at random. Find the probability that both cards drawn are multiples of 3.</span>",
        answers: ["1/10"], shown: "$\\dfrac{1}{10}$",
        explain: "Số cách chọn cùng lúc 2 lá bài từ 40 lá: $\\dfrac{40 \\times 39}{2} = 780$.<br>Từ 1 đến 40 có 13 bội của 3: $3, 6, 9, \\ldots, 39$.<br>Số cách chọn 2 lá trong 13 lá là bội của 3: $\\dfrac{13 \\times 12}{2} = 78$.<br>Xác suất cần tìm: $\\dfrac{78}{780} = \\dfrac{1}{10}$." },

      { id: "q24", topic: "combi", level: "vua", source: "TIMO VQG Đề 6 – câu 24",
        q: "Có bao nhiêu cách để chia 9 bông hoa giống nhau vào 3 bình hoa khác nhau sao cho mỗi bình có ít nhất một bông?<span class=\"en\">In how many possible ways can 9 identical flowers be distributed to 3 distinct vases with at least one in each vase?</span>",
        answers: ["28"], unit: "cách",
        explain: "Xếp 9 bông hoa thành một hàng. Dùng 2 vách ngăn để chia 9 bông hoa thành 3 phần (mỗi phần ít nhất 1 bông) và lần lượt cho vào 3 bình hoa khác nhau.<br>Giữa 9 bông hoa có 8 khoảng trống để đặt vách ngăn, mỗi khoảng đặt nhiều nhất một vách.<br>Có 8 cách chọn vách thứ nhất, 7 cách chọn vách thứ hai; vì không xét thứ tự chọn 2 vách nên số cách là $\\dfrac{8 \\times 7}{2} = 28$.<br>Vậy có $28$ cách." },

      { id: "q25", topic: "combi", level: "vua", source: "TIMO VQG Đề 6 – câu 25",
        q: "Xếp 7 quyển sách đen giống nhau và 10 quyển sách trắng giống nhau thành một hàng từ trái sang phải. Hỏi có bao nhiêu cách sắp xếp khác nhau?<span class=\"en\">7 identical black books and 10 identical white books are put from left to right. How many different permutation(s) is / are there?</span>",
        answers: ["19448"], unit: "cách",
        explain: "Có $7 + 10 = 17$ quyển sách, ứng với 17 vị trí. Mỗi cách sắp xếp được xác định bởi việc chọn 7 vị trí cho sách đen (các vị trí còn lại là sách trắng).<br>Nếu các quyển sách đen khác nhau thì số cách đặt lần lượt là $17 \\times 16 \\times 15 \\times 14 \\times 13 \\times 12 \\times 11$.<br>Vì 7 quyển sách đen giống nhau nên mỗi cách chọn vị trí bị đếm lặp $7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 5040$ lần.<br>Số cách chọn vị trí cho 7 quyển sách đen: $\\dfrac{17 \\times 16 \\times \\ldots \\times 11}{5040} = 19448$.<br>Sau đó chỉ có 1 cách xếp các quyển sách trắng vào những vị trí còn lại.<br>Vậy có $19448$ cách sắp xếp." }
    ]
  }]
});
