registerLesson({
  id: "timo-vl6", chapter: 100, kind: "exam",
  title: "TIMO Vòng loại – Đề số 6",
  exam: { round: "Vòng loại TIMO", minutes: 60, points: 4, count: 25 },
  source: "Bộ đề ôn thi TIMO Khối 7 (FERMAT) – đề tr.25–29, lời giải tr.80–84, đáp án tham khảo tr.131",
  theory: [
    { heading: "Thể lệ", html: "25 câu trắc nghiệm · 60 phút · mỗi câu đúng được 4 điểm (tối đa 100 điểm), câu sai hoặc bỏ trống không bị trừ điểm.<br>Đề gồm 5 chủ đề, mỗi chủ đề 5 câu: Tư duy lô-gic (câu 1–5), Đại số (6–10), Lý thuyết số (11–15), Hình học (16–20), Tổ hợp (21–25)." }
  ],
  sets: [{ id: "d1", name: "Đề số 6",
    mcq: [
      // ---------- Tư duy lô-gic ----------
      { id: "q1", topic: "logic", level: "vua", source: "TIMO VL Đề 6 – câu 1",
        q: "Theo quy luật dưới đây, tìm số thích hợp thay thế cho dấu hỏi chấm.<br>$$2,\\ 3,\\ 4,\\ 10,\\ 38,\\ ?,\\ \\ldots$$<span class=\"en\">According to the pattern shown below, find a number to replace the question mark.</span>",
        options: ["$60$", "$96$", "$160$", "$378$"], answer: 3,
        explain: "Quy luật: kể từ số thứ ba, mỗi số bằng <b>tích hai số liền trước trừ đi 2</b>:<br>$2 \\times 3 - 2 = 4$; $\\ 3 \\times 4 - 2 = 10$; $\\ 4 \\times 10 - 2 = 38$.<br>Số tiếp theo là $10 \\times 38 - 2 = 378$.<br>Đáp số: $378$." },

      { id: "q2", topic: "logic", level: "de", source: "TIMO VL Đề 6 – câu 2",
        q: "Có 50 học sinh tham dự vào buổi cắm trại hè và họ được phân vào năm phòng. Số học sinh được cho ở sơ đồ dưới đây. Tìm giá trị của biểu thức $2A + 3B + 4C + 5D + 6E$ biết rằng $A, B, C, D$ và $E$ ứng với số lượng học sinh trong mỗi phòng.<br><img class=\"fig\" src=\"content/timo/img/vl6-q02.png\" alt=\"Hình câu 2\"><span class=\"en\">There were 50 students who attended a summer camp and they were assigned to five rooms. The numbers of students are indicated in the diagram below. Find the value of the following expression: $2A+3B+4C+5D+6E$ given that A, B, C, D and E correspond to the number of students in each room.</span>",
        options: ["$130$", "$154$", "$177$", "$200$"], answer: 2,
        explain: "Từ sơ đồ: $A + B = 27$, $B + C = 23$, $C + D = 18$, $D + E = 13$ và $A + B + C + D + E = 50$.<br>Số học sinh phòng $A$: $50 - (B + C) - (D + E) = 50 - (23 + 13) = 14$.<br>Phòng $B$: $27 - 14 = 13$. Phòng $C$: $23 - 13 = 10$. Phòng $D$: $18 - 10 = 8$. Phòng $E$: $13 - 8 = 5$.<br>Do đó $2A + 3B + 4C + 5D + 6E = 28 + 39 + 40 + 40 + 30 = 177$.<br>Đáp số: $177$." },

      { id: "q3", topic: "logic", level: "de", source: "TIMO VL Đề 6 – câu 3",
        q: "Biết rằng kim giờ của một đồng hồ dài 3.5cm. Trong 24 giờ, hỏi đầu kim giờ di chuyển được bao xa? (Lấy $\\pi = \\dfrac{22}{7}$).<span class=\"en\">Given that the hour hand of a clock is 3.5 cm long. In 24 hours, how far does the tip of the hour hand travel? (Take $\\pi = \\dfrac{22}{7}$).</span>",
        options: ["$22$ cm", "$44$ cm", "$24$ cm", "$48$ cm"], answer: 1,
        explain: "Kim giờ quay đúng 1 vòng trong 12 giờ, nên trong 24 giờ nó quay 2 vòng.<br>Mỗi vòng, đầu kim đi được quãng đường bằng chu vi đường tròn bán kính $3{,}5$ cm: $2\\pi r = 2 \\cdot \\dfrac{22}{7} \\cdot 3{,}5 = 22$ (cm).<br>Quãng đường trong 24 giờ: $2 \\times 22 = 44$ (cm).<br>Đáp số: $44$ cm." },

      { id: "q4", topic: "logic", level: "vua", source: "TIMO VL Đề 6 – câu 4",
        q: "Trong một chiếc túi có 3 quả táo xanh, 5 quả táo vàng, 7 quả lê xanh và 2 quả lê vàng. Simon lấy ngẫu nhiên từng quả một ra khỏi túi. Hỏi anh ấy phải lấy ra bao nhiêu quả để chắc chắn rằng anh ấy có ít nhất 1 quả táo và 1 quả lê cùng màu?<span class=\"en\">In a bag, there are 3 green apples, 5 yellow apples, 7 green pears and 2 yellow pears. Simon randomly takes fruits out of the bag one by one. How many fruits must he take out in order to be sure that he has at least one apple and one pear of the same colour?</span>",
        options: ["$5$", "$9$", "$13$", "$10$"], answer: 2,
        explain: "Xét trường hợp xấu nhất (lấy được nhiều quả nhất mà vẫn chưa có táo và lê cùng màu):<br>• Màu xanh: chỉ lấy một loại, nhiều nhất là 7 quả lê xanh (không lấy táo xanh).<br>• Màu vàng: chỉ lấy một loại, nhiều nhất là 5 quả táo vàng (không lấy lê vàng).<br>Vậy có thể lấy $5 + 7 = 12$ quả mà chưa đạt yêu cầu. Lấy thêm 1 quả bất kì (táo xanh hoặc lê vàng) thì chắc chắn có 1 quả táo và 1 quả lê cùng màu.<br>Số quả cần lấy ít nhất: $5 + 7 + 1 = 13$.<br>Đáp số: $13$." },

      { id: "q5", topic: "logic", level: "de", source: "TIMO VL Đề 6 – câu 5",
        q: "Trong mùa giảm giá, mỗi chiếc váy được giảm xuống còn 49% giá của nó, và nếu mua hai chiếc váy cùng lúc thì hai chiếc sẽ được giảm còn 45% giá của chúng. Lily mua hai chiếc váy cùng nhau và trả 90 đôla cho hai chiếc. Hỏi cô ấy đã tiết kiệm được bao nhiêu đôla so với mua riêng hai chiếc váy?<span class=\"en\">In a sale, each dress is reduced to 49% of its price and if two dresses are purchased at the same time, both are reduced to 45% of their prices. Lily buys two dresses together and pays 90 dollars for both. How many dollars has she saved compared to buying them separately?</span>",
        options: ["$8$", "$6$", "$4$", "$2$"], answer: 0,
        explain: "Mua hai chiếc cùng lúc trả 90 đôla, tức mỗi chiếc 45 đôla, bằng 45% giá gốc.<br>Giá gốc mỗi chiếc: $45 : 45\\% = 100$ (đôla).<br>Nếu mua riêng, mỗi chiếc giá $100 \\times 49\\% = 49$ (đôla), hai chiếc là $98$ đôla.<br>Số tiền tiết kiệm được: $98 - 90 = 8$ (đôla).<br>Đáp số: $8$ đôla." },

      // ---------- Đại số ----------
      { id: "q6", topic: "algebra", level: "vua", source: "TIMO VL Đề 6 – câu 6",
        q: "Cho số nguyên $x$ và $y$. Tìm giá trị nguyên dương nhỏ nhất của $x + y$ nếu $8x + 5y = 46$.<span class=\"en\">Given integers $x$ and $y$. Find the smallest positive integer value of $x + y$ if $8x + 5y = 46$.</span>",
        options: ["$1$", "$2$", "$6$", "$8$"], answer: 1,
        explain: "Ta có $8x + 5y = 46 \\iff 5(x + y) + 3x = 46$.<br>• Nếu $x + y = 1$ thì $3x = 46 - 5 = 41$, $x$ không nguyên (loại).<br>• Nếu $x + y = 2$ thì $3x = 46 - 10 = 36$, nên $x = 12$, $y = -10$ (thoả mãn: $8 \\cdot 12 + 5 \\cdot (-10) = 96 - 50 = 46$).<br>Vậy giá trị nguyên dương nhỏ nhất của $x + y$ là $2$.<br>Đáp số: $2$." },

      { id: "q7", topic: "algebra", level: "de", source: "TIMO VL Đề 6 – câu 7",
        q: "Tìm giá trị nhỏ nhất của $A = 3x^2 - 6x$.<span class=\"en\">Find the minimum value of $A = 3x^2 - 6x$.</span>",
        options: ["$-1$", "$-2$", "$-3$", "$-4$"], answer: 2,
        explain: "$A = 3x^2 - 6x = 3(x^2 - 2x + 1) - 3 = 3(x - 1)^2 - 3 \\ge -3$ vì $(x-1)^2 \\ge 0$.<br>Dấu bằng xảy ra khi $x = 1$.<br>Vậy giá trị nhỏ nhất của $A$ là $-3$." },

      { id: "q8", topic: "algebra", level: "vua", source: "TIMO VL Đề 6 – câu 8",
        q: "Tìm giá trị của $(3 \\boxtimes 3)$. Cho phép toán $\\boxtimes$ như sau:<br>i) Với mọi $x$ và $y$: $x \\boxtimes y = (x - 1) \\boxtimes (y - 1) + x + y$;<br>ii) Với mọi $x$: $x \\boxtimes 1 = 1$.<span class=\"en\">Find the value of $(3 \\boxtimes 3)$. Given the operation $\\boxtimes$ such that:<br>i) For all $x$ and $y$, $x \\boxtimes y = (x - 1) \\boxtimes (y - 1) + x + y$;<br>ii) For all $x$, $x \\boxtimes 1 = 1$.</span>",
        options: ["$10$", "$11$", "$12$", "$13$"], answer: 1,
        explain: "Áp dụng quy tắc (i) hai lần rồi quy tắc (ii):<br>$3 \\boxtimes 3 = 2 \\boxtimes 2 + 3 + 3 = (1 \\boxtimes 1 + 2 + 2) + 6 = 1 \\boxtimes 1 + 10 = 1 + 10 = 11$.<br>Đáp số: $11$." },

      { id: "q9", topic: "algebra", level: "vua", source: "TIMO VL Đề 6 – câu 9",
        q: "Có bao nhiêu số nguyên $a$ thỏa mãn $|2a + 7| + |2a - 1| = 8$?<span class=\"en\">How many integers $a$ satisfies $|2a + 7| + |2a - 1| = 8$?</span>",
        options: ["$7$", "$6$", "$5$", "$4$"], answer: 3,
        explain: "Xét dấu các biểu thức trong dấu giá trị tuyệt đối.<br>• Trường hợp 1: $a \\le -\\dfrac{7}{2}$. Khi đó $|2a+7| + |2a-1| = -2a - 7 - 2a + 1 = -4a - 6 = 8 \\Rightarrow a = -\\dfrac{7}{2}$, không phải số nguyên (loại).<br>• Trường hợp 2: $-\\dfrac{7}{2} < a < \\dfrac{1}{2}$. Khi đó $|2a+7| + |2a-1| = 2a + 7 - 2a + 1 = 8$, luôn đúng. Các số nguyên trong khoảng này: $-3 \\le a \\le 0$.<br>• Trường hợp 3: $a \\ge \\dfrac{1}{2}$. Khi đó $|2a+7| + |2a-1| = 4a + 6 = 8 \\Rightarrow a = \\dfrac{1}{2}$, không nguyên (loại).<br>Vậy có 4 số nguyên thoả mãn: $-3, -2, -1, 0$.<br>Đáp số: $4$." },

      { id: "q10", topic: "algebra", level: "kho", source: "TIMO VL Đề 6 – câu 10",
        q: "Cho $x < y < 0$ và $x^2 + y^2 = 4xy$. Tìm giá trị của $\\dfrac{x + y}{x - y}$.<span class=\"en\">Given that $x < y < 0$ and $x^2 + y^2 = 4xy$. What is the value of $\\dfrac{x + y}{x - y}$?</span>",
        options: ["$2$", "$\\sqrt{3}$", "$\\sqrt{5}$", "$\\sqrt{6}$"], answer: 1,
        explain: "Bình phương biểu thức cần tính và thay $x^2 + y^2 = 4xy$:<br>$$\\left(\\dfrac{x+y}{x-y}\\right)^2 = \\dfrac{x^2 + y^2 + 2xy}{x^2 + y^2 - 2xy} = \\dfrac{6xy}{2xy} = 3.$$Vì $x < y < 0$ nên $x + y < 0$ và $x - y < 0$, do đó $\\dfrac{x+y}{x-y} > 0$.<br>Suy ra $\\dfrac{x+y}{x-y} = \\sqrt{3}$." },

      // ---------- Lý thuyết số ----------
      { id: "q11", topic: "number", level: "de", source: "TIMO VL Đề 6 – câu 11",
        q: "Tìm một số nhỏ hơn 100. Biết rằng số đó chia cho 2, 3, 4 hoặc 6 đều có số dư là 1, nhưng khi chia cho 7 thì không dư.<span class=\"en\">Find a number which is under 100. Given that when this number is divided by 2, 3, 4 or 6, there is always a remainder of 1, but when divided by 7 there is no remainder.</span>",
        options: ["$28$", "$49$", "$56$", "$63$"], answer: 1,
        explain: "Gọi $x$ là số cần tìm. Khi đó $x - 1$ chia hết cho 2, 3, 4, 6, nên $x - 1$ chia hết cho $\\text{BCNN}(2, 3, 4, 6) = 12$.<br>Vậy $x \\in \\{13, 25, 37, 49, 61, 73, 85, 97\\}$. Trong các số này chỉ có $49$ chia hết cho 7.<br>Đáp số: $49$." },

      { id: "q12", topic: "number", level: "vua", source: "TIMO VL Đề 6 – câu 12",
        q: "Tìm chữ số tận cùng của $A = 13^{2021} + 15^{2021} + \\ldots + 2017^{2021} + 2019^{2021} + 2021^{2021}$.<span class=\"en\">Find the last digit of $A = 13^{2021} + 15^{2021} + \\ldots + 2017^{2021} + 2019^{2021} + 2021^{2021}$.</span>",
        options: ["$5$", "$0$", "$3$", "$7$"], answer: 0,
        explain: "Nhận thấy $2021 = 4k + 1$ (với $k = 505$). Chữ số tận cùng của các luỹ thừa:<br>• $3^{2021} = 3^{4k+1} = 81^k \\cdot 3$ có tận cùng là $3$;<br>• $5^{2021}$ có tận cùng là $5$;<br>• $7^{2021} = 7^{4k+1} = 2401^k \\cdot 7$ có tận cùng là $7$;<br>• $9^{2021} = 9^{4k+1} = 81^{2k} \\cdot 9$ có tận cùng là $9$;<br>• $1^{2021}$ có tận cùng là $1$.<br>Như vậy mỗi số hạng $n^{2021}$ có cùng chữ số tận cùng với $n$. Chữ số tận cùng của $A$ bằng chữ số tận cùng của tổng $(3 + 5 + 7 + 9 + 1) + (3 + 5 + 7 + 9 + 1) + \\ldots$<br>Số số hạng của $A$: $(2021 - 13) : 2 + 1 = 1005$, chia được thành $1005 : 5 = 201$ nhóm, mỗi nhóm có tổng $25$ (tận cùng là 5).<br>Tổng $201 \\times 25 = 5025$ có tận cùng là $5$, nên $A$ có chữ số tận cùng là $5$." },

      { id: "q13", topic: "number", level: "vua", source: "TIMO VL Đề 6 – câu 13",
        q: "Tìm $a$ biết rằng $\\underbrace{\\overline{8a58a5\\ldots 8a5}}_{9\\text{ lần}}$ chia hết cho 11.<span class=\"en\">Find $a$ such that $\\underbrace{\\overline{8a58a5\\ldots 8a5}}_{9\\text{ times}}$ is divisible by 11.</span>",
        options: ["$1$", "$7$", "$2$", "$5$"], answer: 2,
        explain: "Số đã cho gồm 9 nhóm $\\overline{8a5}$, tức là có 27 chữ số. Một số chia hết cho 11 khi hiệu giữa tổng các chữ số ở vị trí lẻ và tổng các chữ số ở vị trí chẵn (đếm từ phải sang) chia hết cho 11.<br>Đếm từ phải sang, các chữ số là $5, a, 8, 5, a, 8, \\ldots$ (lặp lại chu kì 6 vị trí):<br>• Vị trí lẻ (14 chữ số): $(5 + 8 + a) \\times 4 + 5 + 8 = 65 + 4a$.<br>• Vị trí chẵn (13 chữ số): $(a + 5 + 8) \\times 4 + a = 52 + 5a$.<br>Hiệu: $(65 + 4a) - (52 + 5a) = 13 - a$ phải chia hết cho 11. Vì $a$ là chữ số nên $a = 2$.<br>Đáp số: $a = 2$." },

      { id: "q14", topic: "number", level: "vua", source: "TIMO VL Đề 6 – câu 14",
        q: "Có bao nhiêu cách tách số 31 thành tổng $a + b + c$ $(a \\le b \\le c)$ với $a, b$ và $c$ là các số nguyên tố?<span class=\"en\">In how many ways can 31 be expressed in the form $a + b + c$ $(a \\le b \\le c)$, where $a$, $b$ and $c$ are prime numbers?</span>",
        options: ["$4$", "$5$", "$6$", "$7$"], answer: 2,
        explain: "Vì 31 lẻ nên không thể có đúng một số bằng 2 (khi đó hai số còn lại lẻ, tổng chẵn); nếu có hai số bằng 2 thì số còn lại là 27, không nguyên tố. Vậy cả ba số đều là số nguyên tố lẻ.<br>Liệt kê theo $a$ (với $a \\le b \\le c$):<br>$31 = 3 + 5 + 23 = 3 + 11 + 17 = 5 + 7 + 19 = 5 + 13 + 13 = 7 + 7 + 17 = 7 + 11 + 13$.<br>($a \\ge 11$ thì $a + b + c \\ge 33 > 31$.)<br>Vậy có $6$ cách." },

      { id: "q15", topic: "number", level: "vua", source: "TIMO VL Đề 6 – câu 15",
        q: "Có bao nhiêu ước của số 14400 là số chính phương?<span class=\"en\">How many factors of 14400 are square number?</span>",
        options: ["$12$", "$14$", "$15$", "$16$"], answer: 3,
        explain: "Ta có $14400 = 2^6 \\times 3^2 \\times 5^2$.<br>Một ước chính phương có dạng $2^{x} \\cdot 3^{y} \\cdot 5^{z}$ với $x, y, z$ chẵn:<br>• $x \\in \\{0, 2, 4, 6\\}$: 4 cách (ứng với $1, 2^2, 2^4, 2^6$);<br>• $y \\in \\{0, 2\\}$: 2 cách;<br>• $z \\in \\{0, 2\\}$: 2 cách.<br>Số ước chính phương của 14400 là $4 \\times 2 \\times 2 = 16$." },

      // ---------- Hình học ----------
      { id: "q16", topic: "geometry", level: "kho", source: "TIMO VL Đề 6 – câu 16",
        q: "Cắt một khối lập phương bằng hai mặt phẳng song song với đáy của khối lập phương thành ba khối hình hộp chữ nhật. Tỉ số diện tích bề mặt của ba khối đó là $3 : 4 : 5$. Tìm tỉ số thể tích của chúng dưới dạng tối giản.<span class=\"en\">Cut a cube by two planes parallel to the base of the cube into three rectangular blocks. The ratio of surface areas of these three blocks is $3 : 4 : 5$. Find the ratio of their volumes in simplified form?</span>",
        options: ["$2 : 3 : 5$", "$3 : 4 : 5$", "$3 : 8 : 13$", "$5 : 8 : 13$"], answer: 2,
        explain: "Gọi chiều cao ba khối hộp là $a, b, c$; cạnh hình lập phương là $a + b + c$.<br><img class=\"fig\" src=\"content/timo/img/vl6-q16-giai.png\" alt=\"Hình lời giải câu 16\"><br>Ba khối có cùng đáy (hình vuông cạnh $a + b + c$) nên tỉ số thể tích bằng tỉ số chiều cao $a : b : c$.<br>Diện tích toàn phần của khối có chiều cao $a$:<br>$S_1 = 4a(a+b+c) + 2(a+b+c)^2 = 2(a+b+c)(3a + b + c)$.<br>Tương tự: $S_2 = 2(a+b+c)(a + 3b + c)$, $\\ S_3 = 2(a+b+c)(a + b + 3c)$.<br>Từ $S_1 : S_2 : S_3 = 3 : 4 : 5$ suy ra<br>$$\\dfrac{3a+b+c}{3} = \\dfrac{a+3b+c}{4} = \\dfrac{a+b+3c}{5} = \\dfrac{5(a+b+c)}{12}$$(tính chất dãy tỉ số bằng nhau: cộng tử và mẫu).<br>Do đó $3a + b + c = \\dfrac{5}{4}(a+b+c) \\Rightarrow a = \\dfrac{1}{8}(a+b+c)$; tương tự $b = \\dfrac{1}{3}(a+b+c)$, $c = \\dfrac{13}{24}(a+b+c)$.<br>Vậy $a : b : c = \\dfrac{3}{24} : \\dfrac{8}{24} : \\dfrac{13}{24} = 3 : 8 : 13$." },

      { id: "q17", topic: "geometry", level: "de", source: "TIMO VL Đề 6 – câu 17",
        q: "Tìm số đo góc $BAC$ được cho như hình dưới đây. Biết rằng $AD = BD = DC$.<br><img class=\"fig\" src=\"content/timo/img/vl6-q17.png\" alt=\"Hình câu 17\"><span class=\"en\">Find the size of $\\angle BAC$ as shown in the following figure, given that AD = BD = DC.</span>",
        options: ["$70^\\circ$", "$90^\\circ$", "$85^\\circ$", "$95^\\circ$"], answer: 1,
        explain: "Tam giác $DAB$ cân tại $D$ ($DA = DB$) nên $\\widehat{DAB} = \\widehat{DBA}$.<br>Tam giác $DAC$ cân tại $D$ ($DA = DC$) nên $\\widehat{DAC} = \\widehat{DCA}$.<br>Tổng ba góc của tam giác $ABC$:<br>$\\widehat{BAC} + \\widehat{BCA} + \\widehat{CBA} = \\widehat{BAC} + \\widehat{DAC} + \\widehat{DAB} = \\widehat{BAC} + \\widehat{BAC} = 180^\\circ$.<br>Suy ra $\\widehat{BAC} = 90^\\circ$." },

      { id: "q18", topic: "geometry", level: "de", source: "TIMO VL Đề 6 – câu 18",
        q: "Bán kính của một đường tròn tăng lên 60%. Tìm phần trăm tăng lên của diện tích hình tròn.<span class=\"en\">The radius of a circle increases by 60%. Find the percentage increase in the area?</span>",
        options: ["$136\\%$", "$148\\%$", "$156\\%$", "$160\\%$"], answer: 2,
        explain: "Gọi $r$ là bán kính ban đầu. Bán kính mới là $160\\% \\cdot r = 1{,}6r$.<br>Tỉ số diện tích lúc sau so với ban đầu: $\\dfrac{\\pi (1{,}6r)^2}{\\pi r^2} = 2{,}56 = 256\\%$.<br>Vậy diện tích tăng thêm $256\\% - 100\\% = 156\\%$." },

      { id: "q19", topic: "geometry", level: "vua", source: "TIMO VL Đề 6 – câu 19",
        q: "Trong hình dưới đây, $E$ là điểm trên cạnh $AD$ của hình chữ nhật $ABCD$. Các điểm $F, G, H$ và $I$ lần lượt là trung điểm của $CE, BF, CG$ và $BH$. Nếu diện tích của tam giác $BCI$ là 1 cm², tìm diện tích của hình chữ nhật $ABCD$ theo cm².<br><img class=\"fig\" src=\"content/timo/img/vl6-q19.png\" alt=\"Hình câu 19\"><span class=\"en\">In the following figure, E is a point on side AD of the rectangle ABCD. Points F, G, H, and I are midpoints of CE, BF, CG and BH respectively. If the area of the triangle BCI is 1 cm², find the area of the rectangle ABCD in cm².</span>",
        options: ["$16$", "$32$", "$24$", "$18$"], answer: 1,
        explain: "Tam giác $BEC$ có đáy $BC$ và chiều cao bằng $AB$ nên $S_{ABCD} = AB \\times BC = 2S_{BEC}$.<br>Mỗi lần lấy trung điểm, diện tích tam giác giảm một nửa (hai tam giác có chung đường cao, đáy bằng một nửa):<br>• $F$ là trung điểm $CE$: $S_{BEC} = 2S_{BFC}$;<br>• $G$ là trung điểm $BF$: $S_{BFC} = 2S_{BGC}$;<br>• $H$ là trung điểm $CG$: $S_{BGC} = 2S_{BHC}$;<br>• $I$ là trung điểm $BH$: $S_{BHC} = 2S_{BIC}$.<br>Vậy $S_{ABCD} = 2^5 \\cdot S_{BIC} = 32 \\cdot 1 = 32$ (cm²)." },

      { id: "q20", topic: "geometry", level: "vua", source: "TIMO VL Đề 6 – câu 20",
        q: "Sơ đồ cho biết hình trải phẳng của một hình hộp chữ nhật. Tìm thể tích của hộp đó theo đơn vị cm³. (Hình vẽ chỉ mang tính minh họa).<br><img class=\"fig\" src=\"content/timo/img/vl6-q20.png\" alt=\"Hình câu 20\"><span class=\"en\">The diagram shows a net of an unfolded rectangular box. Find the volume of this box in cm³. (Figure is used for illustration purpose only).</span>",
        options: ["$40$", "$80$", "$100$", "$120$"], answer: 1,
        explain: "Gọi $a, b, c$ (cm) lần lượt là chiều rộng, chiều dài và chiều cao của hình hộp ($c$ là chiều rộng của dải ngang).<br>Dải ngang gồm 4 mặt bên nên dài $2a + 2b = 26$. Cạnh 10 cm gồm chiều cao dải cộng với mặt phía trên: $b + c = 10$. Cạnh 7 cm gồm chiều cao dải cộng với mặt phía dưới: $a + c = 7$.<br>Từ $a + b = 13$ và $(b + c) + (a + c) = 17$ suy ra $2c = 4$, $c = 2$; khi đó $b = 8$, $a = 5$.<br>Thể tích hình hộp: $5 \\times 8 \\times 2 = 80$ (cm³)." },

      // ---------- Tổ hợp ----------
      { id: "q21", topic: "combi", level: "vua", source: "TIMO VL Đề 6 – câu 21",
        q: "Một bài kiểm tra có 10 câu hỏi, mỗi câu có 4 lựa chọn trả lời và chỉ có 1 câu trả lời chính xác. Hỏi xác suất để một học sinh hoàn toàn không chuẩn bị gì có thể trả lời chính xác đúng 9 câu?<span class=\"en\">A test contains 10 questions, each one with available four different answers, among which just one is correct. What is the probability that a completely unprepared student have exactly 9 correct answers?</span>",
        options: ["$\\dfrac{9}{4^{10}}$", "$\\dfrac{10 \\times 3^{10}}{4^{10}}$", "$\\dfrac{30}{4^{10}}$", "$\\dfrac{9 \\times 3^{10}}{4^{10}}$"], answer: 2,
        explain: "Số cách trả lời toàn bộ 10 câu hỏi (mỗi câu 4 lựa chọn): $4^{10}$.<br>Để đúng chính xác 9 câu thì học sinh phải trả lời sai đúng 1 câu:<br>• Chọn câu trả lời sai: 10 cách;<br>• Chọn đáp án sai cho câu đó: 3 cách.<br>Số khả năng thuận lợi: $10 \\times 3 = 30$.<br>Xác suất cần tìm: $\\dfrac{30}{4^{10}}$." },

      { id: "q22", topic: "combi", level: "kho", source: "TIMO VL Đề 6 – câu 22",
        q: "Sophia có 52 hình tam giác vuông cân giống nhau. Cô ấy muốn sử dụng một số hình trong chúng để tạo một hình vuông. Hỏi có bao nhiêu hình vuông có kích thước khác nhau mà cô ấy có thể tạo được?<span class=\"en\">Sophia has 52 identical isosceles right-angled triangles. She wants to make a square using some of them. How many different sized squares can she make?</span>",
        options: ["$3$", "$5$", "$6$", "$8$"], answer: 3,
        explain: "Gọi cạnh góc vuông của mỗi tam giác là $1$.<br><b>Cách ghép 1:</b> ghép 2 tam giác theo cạnh huyền thành 1 hình vuông nhỏ cạnh $1$.<br><img class=\"fig\" src=\"content/timo/img/vl6-q22-giai1.png\" alt=\"Hình lời giải câu 22 – cách 1\"><br>Dùng $k^2$ hình vuông nhỏ (tức $2k^2$ tam giác) được hình vuông cạnh $k$: cần 2, 8, 18, 32, 50 tam giác (cạnh 1, 2, 3, 4, 5). Với $k = 6$ cần 72 tam giác, không đủ. → 5 kích thước.<br><b>Cách ghép 2:</b> ghép 4 tam giác chung đỉnh góc vuông thành 1 hình vuông có cạnh là cạnh huyền $\\sqrt{2}$.<br><img class=\"fig\" src=\"content/timo/img/vl6-q22-giai2.png\" alt=\"Hình lời giải câu 22 – cách 2\"><br>Dùng $k^2$ hình vuông loại này (tức $4k^2$ tam giác) được hình vuông cạnh $k\\sqrt{2}$: cần 4, 16, 36 tam giác. Với $k = 4$ cần 64 tam giác, không đủ. → 3 kích thước.<br>Các cạnh $k$ và $k\\sqrt{2}$ không bao giờ bằng nhau, nên có tất cả $5 + 3 = 8$ hình vuông có kích thước khác nhau." },

      { id: "q23", topic: "combi", level: "vua", source: "TIMO VL Đề 6 – câu 23",
        q: "Jack muốn trèo lên một cầu thang có 26 bậc. Anh ấy chỉ được phép đi 2 hoặc 4 bậc mỗi lần đi. Hỏi có bao nhiêu cách khác nhau để anh ấy có thể leo lên đến đỉnh của cầu thang với đúng 8 lần di chuyển?<span class=\"en\">Jack wants to climb up a 26-step staircase. He is only allowed to take 2 or 4 steps for each move. In how many different ways can he climb up to the top of the staircase with exactly 8 moves?</span>",
        options: ["$40$", "$56$", "$48$", "$60$"], answer: 1,
        explain: "Gọi $x$ là số lần đi 2 bậc, $y$ là số lần đi 4 bậc. Ta có $x + y = 8$ và $2x + 4y = 26$.<br>Suy ra $2y = 26 - 16 = 10$, nên $y = 5$, $x = 3$: Jack có 3 lần đi 2 bậc và 5 lần đi 4 bậc ($26 = 3 \\times 2 + 5 \\times 4$).<br>Ta chỉ cần chọn ra 3 lượt (trong 8 lượt) để đi 2 bậc; 5 lượt còn lại đi 4 bậc.<br>Số cách chọn: $\\dfrac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$ (cách)." },

      { id: "q24", topic: "combi", level: "kho", source: "TIMO VL Đề 6 – câu 24",
        q: "Số dưới đây được tạo bởi tất cả các chữ số của các số tự nhiên từ 1 đến 2021. Tìm số chữ số 0 có trong số đó.<br>$$12345678910\\ldots 201920202021$$<span class=\"en\">The following number is made up of all the digits of the whole numbers from 1 to 2021. Find the number of digits 0 in this number.</span>",
        options: ["$305$", "$525$", "$420$", "$524$"], answer: 3,
        explain: "• Từ 2000 đến 2021: liệt kê trực tiếp được 35 chữ số 0 (2000 có 3; 2001–2009 mỗi số 2 → 18; 2010 có 2; 2011–2019 mỗi số 1 → 9; 2020 có 2; 2021 có 1).<br>• Từ 1 đến 1999, đếm chữ số 0 theo từng hàng:<br>– Hàng trăm: chỉ các số 4 chữ số dạng $\\overline{10cd}$: $1 \\times 1 \\times 10 \\times 10 = 100$ chữ số.<br>– Hàng chục: số 4 chữ số $\\overline{1b0d}$: $1 \\times 10 \\times 1 \\times 10 = 100$; số 3 chữ số $\\overline{a0d}$: $9 \\times 1 \\times 10 = 90$. Tổng $190$.<br>– Hàng đơn vị: số 4 chữ số $\\overline{1bc0}$: $1 \\times 10 \\times 10 = 100$; số 3 chữ số $\\overline{ab0}$: $9 \\times 10 = 90$; số 2 chữ số $\\overline{a0}$: $9$. Tổng $199$.<br>Vậy số chữ số 0 là $35 + 100 + 190 + 199 = 524$." },

      { id: "q25", topic: "combi", level: "vua", source: "TIMO VL Đề 6 – câu 25",
        q: "Nếu Alice đi từ điểm màu trắng ở dưới cùng đến điểm màu đen ở trên cùng, mỗi bước đi chỉ được di chuyển lên trên hoặc sang phải. Hỏi có bao nhiêu cách di chuyển?<br><img class=\"fig\" src=\"content/timo/img/vl6-q25.png\" alt=\"Hình câu 25\"><span class=\"en\">If Alice goes from white point at the bottom to black point at the top, each step can only move up or move right. How many ways are there?</span>",
        options: ["$924$", "$900$", "$950$", "$972$"], answer: 0,
        explain: "Số cách đến một điểm bằng tổng số cách đến các điểm liền trước nó (điểm ngay bên trái và điểm ngay bên dưới). Các điểm trên cạnh trái và cạnh dưới chỉ có 1 cách. Điền dần ta được:<br><img class=\"fig\" src=\"content/timo/img/vl6-q25-giai.png\" alt=\"Hình lời giải câu 25\"><br>Vậy có $924$ cách đi từ điểm trắng đến điểm đen.<br>(Cách khác: lưới $6 \\times 6$ ô, mỗi đường đi gồm 6 bước sang phải và 6 bước lên trên, nên số cách là số cách chọn 6 vị trí trong 12 bước: $\\dfrac{12 \\cdot 11 \\cdot 10 \\cdot 9 \\cdot 8 \\cdot 7}{6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1} = 924$.)" }
    ]
  }]
});
