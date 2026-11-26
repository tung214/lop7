(function () {
  // Hình chữ nhật (x + 3) × x bị cắt một hình vuông cạnh 2 ở góc trên bên phải
  function cutRect() {
    var s = '<svg viewBox="0 0 230 130" width="100%" style="max-width:260px;display:block;margin:6px auto" role="img" aria-label="Hình chữ nhật bị cắt góc">';
    s += '<g fill="none" stroke="currentColor" stroke-width="1.5">';
    s += '<path d="M30 20 H150 V50 H190 V110 H30 Z"/>';
    s += '<path d="M150 20 H190 V50" stroke-dasharray="4 3"/>';
    s += '</g><g fill="currentColor" font-size="13" font-style="italic" text-anchor="middle">';
    s += '<text x="110" y="126">x + 3</text>';
    s += '<text x="14" y="70">x</text>';
    s += '<text x="170" y="15">2</text>';
    s += '<text x="200" y="38">2</text>';
    s += '</g></svg>';
    return s;
  }

  registerLesson({
    id: "c7-b24",
    chapter: 7,
    kind: "lesson",
    title: "Bài 24. Biểu thức đại số",
    sgkPages: [22, 24],
    sbtPages: [19, 21],
    objectives: [
      "Phân biệt biểu thức số và biểu thức đại số",
      "Chỉ ra các biến của một biểu thức đại số",
      "Viết biểu thức đại số biểu thị một đại lượng từ lời văn, hình vẽ, tình huống thực tế",
      "Tính giá trị của biểu thức đại số tại giá trị cho trước của các biến"
    ],

    theory: [
      {
        heading: "1. Biểu thức số và biểu thức đại số",
        html: "Các số và chữ nối với nhau bởi dấu phép tính (cộng, trừ, nhân, chia, nâng lên lũy thừa), có thể kèm dấu ngoặc, tạo thành một <b>biểu thức</b>." +
          "<ul><li><b>Biểu thức số</b>: không chứa chữ, ví dụ $12 + 3 \\cdot 5$; $\\ (2^3 - 1) : 7$.</li>" +
          "<li><b>Biểu thức đại số</b>: chỉ chứa số, hoặc chỉ chứa chữ, hoặc chứa cả số và chữ, ví dụ $4x - 1$; $\\ ab$; $\\ \\frac{2}{y} + x^2$.</li>" +
          "<li>Các chữ trong biểu thức đại số dùng để đại diện cho những số nào đó gọi là <b>biến số</b> (gọi tắt là <b>biến</b>). Một biểu thức có thể có nhiều biến: $3a + b$ có hai biến $a$ và $b$.</li></ul>" +
          "Ví dụ: ô tô chạy đều $60$ km/h thì quãng đường đi được trong $t$ giờ là $60t$ (km); $t$ là biến."
      },
      {
        heading: "2. Quy ước viết gọn",
        html: "<ul><li>Không viết dấu nhân giữa các biến, giữa số và biến: $a \\cdot b$ viết là $ab$; $\\ 5 \\cdot x$ viết là $5x$ (số viết trước chữ).</li>" +
          "<li>Không viết thừa số $1$: $1xy$ viết là $xy$; $\\ (-1)ab$ viết là $-ab$.</li>" +
          "<li>Với các biến, dùng được mọi quy tắc, tính chất phép tính như với số:<br>" +
          "$x + x = 2x$; $\\ x \\cdot x \\cdot x = x^3$; $\\ x + y = y + x$; $\\ x - x = 0$;<br>" +
          "$x(y + z) = xy + xz$; $\\ -(x + y - z) = -x - y + z$.</li></ul>"
      },
      {
        heading: "3. Giá trị của biểu thức đại số",
        html: "Muốn tính giá trị của một biểu thức đại số tại những giá trị cho trước của các biến, ta <b>thay</b> giá trị của mỗi biến vào biểu thức rồi <b>thực hiện các phép tính</b>." +
          "<br>Ví dụ: với $A = 2m - n$, tại $m = 4$ và $n = 3$ ta có $A = 2 \\cdot 4 - 3 = 5$. Ta nói $5$ là giá trị của $A$ tại $m = 4$, $n = 3$."
      }
    ],

    skills: [
      "<b>Nhận biết biểu thức số:</b> chỉ cần còn <b>một chữ</b> là biểu thức đại số; biểu thức số không có chữ nào.",
      "<b>Tìm biến:</b> liệt kê các <b>chữ</b> xuất hiện (mỗi chữ kể một lần); các số, hệ số, số mũ không phải là biến.",
      "<b>Dịch lời sang biểu thức:</b> \"tổng\" → $+$, \"hiệu\" → $-$, \"tích\" → $\\cdot$, \"thương\" → $:$, \"nửa\" → chia $2$, \"bình phương\" → mũ $2$, \"lập phương\" → mũ $3$. Phân biệt: \"tổng các bình phương\" $x^2 + y^2$ khác \"bình phương của tổng\" $(x + y)^2$.",
      "<b>Bài toán thực tế:</b> đại lượng = đơn giá × số lượng, quãng đường = vận tốc × thời gian; cộng các phần lại. Nhớ đổi phút ra giờ ($20$ phút $= \\frac{1}{3}$ giờ).",
      "<b>Tính giá trị:</b> thay số vào <b>trong ngoặc</b>, nhất là số âm: $a^2$ tại $a = -3$ là $(-3)^2 = 9$, không phải $-9$. Làm đúng thứ tự: lũy thừa → nhân, chia → cộng, trừ.",
      "<b>Hai biểu thức bằng nhau với mọi giá trị?</b> Muốn chứng tỏ <b>sai</b>, chỉ cần một giá trị làm hai biểu thức khác nhau; muốn chứng tỏ <b>đúng</b>, phải dùng tính chất phép tính (ví dụ $a(b + c) = ab + ac$)."
    ],

    examples: [
      {
        q: "Viết biểu thức đại số biểu thị:<br>a) Hiệu của $x$ và ba lần $y$;<br>b) Bình phương của tổng $a$ và $b$;<br>c) Chu vi hình chữ nhật có chiều rộng $x$ (cm) và chiều dài gấp đôi chiều rộng.",
        solution: "a) $x - 3y$.<br>b) $(a + b)^2$.<br>c) Chiều dài là $2x$ (cm), nên chu vi là $2(x + 2x) = 6x$ (cm)."
      },
      {
        q: "Tính giá trị của biểu thức $B = 2a^2 - ab + 1$ tại $a = -2$ và $b = 3$.",
        solution: "Thay $a = -2$, $b = 3$ vào $B$:<br>$B = 2 \\cdot (-2)^2 - (-2) \\cdot 3 + 1 = 2 \\cdot 4 + 6 + 1 = 15$.<br>Vậy giá trị của $B$ tại $a = -2$, $b = 3$ là $15$."
      },
      {
        q: "Một cửa hàng bán bánh mì giá $15$ nghìn đồng một chiếc và sữa giá $8$ nghìn đồng một hộp.<br>a) Viết biểu thức biểu thị số tiền phải trả khi mua $x$ chiếc bánh mì và $y$ hộp sữa.<br>b) Tính số tiền khi $x = 4$, $y = 3$.",
        solution: "a) Tiền bánh mì: $15x$; tiền sữa: $8y$ (nghìn đồng). Tổng số tiền: $15x + 8y$ (nghìn đồng).<br>" +
          "b) Thay $x = 4$, $y = 3$: $15 \\cdot 4 + 8 \\cdot 3 = 60 + 24 = 84$ (nghìn đồng)."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.23 – HĐ1",
            q: "Biểu thức nào sau đây là biểu thức số?",
            options: ["$(2^3 - 4) : 7$", "$5a + 1$", "$x^2 - 3$", "$\\frac{2}{y} + 1$"],
            answer: 0,
            explain: "$(2^3 - 4) : 7$ không chứa chữ nên là biểu thức số. Ba biểu thức còn lại chứa chữ $a$, $x$, $y$."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.23 – Luyện tập",
            q: "Các biến của biểu thức đại số $5m^2 - 2n + 7$ là",
            options: ["$m$", "$m$ và $n$", "$5$; $m$ và $n$", "$m$; $n$ và $7$"],
            answer: 1,
            explain: "Biến là các chữ có trong biểu thức: $m$ và $n$. Các số $5$; $2$; $7$ không phải là biến."
          },
          {
            id: "d1q3", level: "de", source: "SGK Bài 24 – BT 7.1",
            q: "Biểu thức đại số biểu thị \"nửa hiệu của $a$ và $b$\" là",
            options: ["$a - \\frac{b}{2}$", "$\\frac{a + b}{2}$", "$\\frac{a - b}{2}$", "$2(a - b)$"],
            answer: 2,
            explain: "Hiệu của $a$ và $b$ là $a - b$; nửa hiệu là $\\frac{a - b}{2}$."
          },
          {
            id: "d1q4", level: "de", source: "SGK tr.23 – Chú ý",
            q: "Biểu thức $x \\cdot x \\cdot x \\cdot y$ được viết gọn là",
            options: ["$3xy$", "$x^3 + y$", "$3x + y$", "$x^3y$"],
            answer: 3,
            explain: "$x \\cdot x \\cdot x = x^3$, nên $x \\cdot x \\cdot x \\cdot y = x^3y$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK Bài 24 – BT 7.3a",
            q: "Giá trị của biểu thức $3x - 5$ tại $x = 4{,}2$ là",
            options: ["$7{,}6$", "$-2{,}4$", "$12{,}6$", "$2{,}6$"],
            answer: 0,
            explain: "$3 \\cdot 4{,}2 - 5 = 12{,}6 - 5 = 7{,}6$."
          },
          {
            id: "d1q6", level: "vua", source: "SGK tr.23 – HĐ2",
            q: "Một hình chữ nhật có chiều rộng $x$ (cm) và chiều dài hơn chiều rộng $5$ cm. Biểu thức biểu thị chu vi hình chữ nhật đó là",
            options: ["$2x + 5$", "$4x + 10$", "$x(x + 5)$", "$4x + 5$"],
            answer: 1,
            explain: "Chiều dài là $x + 5$ (cm). Chu vi $= 2(x + x + 5) = 2(2x + 5) = 4x + 10$ (cm). ($x(x + 5)$ là diện tích.)"
          },
          {
            id: "d1q7", level: "vua", source: "SGK tr.24 – Ví dụ",
            q: "Táo giá $35$ nghìn đồng/kg, một hộp sữa giá $20$ nghìn đồng. Mẹ mua $x$ kg táo và một hộp sữa. Khi $x = 1{,}6$ thì mẹ phải trả",
            options: ["$88$ nghìn đồng", "$56$ nghìn đồng", "$76$ nghìn đồng", "$91$ nghìn đồng"],
            answer: 2,
            explain: "Số tiền phải trả là $35x + 20$ (nghìn đồng). Với $x = 1{,}6$: $35 \\cdot 1{,}6 + 20 = 56 + 20 = 76$ (nghìn đồng)."
          },
          {
            id: "d1q8", level: "vua", source: "SGK Bài 24 – BT 7.3b",
            q: "Giá trị của biểu thức $a^2 - 4a + 4$ tại $a = -1$ là",
            options: ["$1$", "$-1$", "$3$", "$9$"],
            answer: 3,
            explain: "$(-1)^2 - 4 \\cdot (-1) + 4 = 1 + 4 + 4 = 9$."
          },
          {
            id: "d1q9", level: "kho", source: "SGK Bài 24 – BT 7.3c",
            q: "Giá trị của biểu thức $(m + 2n)(m - n)$ tại $m = 4{,}5$ và $n = 1{,}5$ là",
            options: ["$22{,}5$", "$18$", "$13{,}5$", "$9$"],
            answer: 0,
            explain: "$m + 2n = 4{,}5 + 3 = 7{,}5$; $m - n = 4{,}5 - 1{,}5 = 3$. Giá trị là $7{,}5 \\cdot 3 = 22{,}5$."
          },
          {
            id: "d1q10", level: "kho", source: "SGK tr.24 – Vận dụng",
            q: "Một người đi xe máy với vận tốc $35$ km/h trong $x$ giờ, rồi đi bộ với vận tốc $4$ km/h trong $y$ giờ. Khi $x = 1{,}5$ và $y = 0{,}75$ thì tổng quãng đường người đó đi được là",
            options: ["$52{,}5$ km", "$55{,}5$ km", "$58{,}5$ km", "$29{,}25$ km"],
            answer: 1,
            explain: "Tổng quãng đường là $35x + 4y$ (km). Thay số: $35 \\cdot 1{,}5 + 4 \\cdot 0{,}75 = 52{,}5 + 3 = 55{,}5$ (km)."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK Bài 24 – BT 7.4", maxPoints: 1.5,
            q: "Một bể nước được cấp bởi hai vòi. Vòi thứ nhất mỗi giờ chảy được $4\\ \\text{m}^3$ nước, vòi thứ hai mỗi giờ chảy được $2{,}5\\ \\text{m}^3$ nước.<br>a) Viết biểu thức đại số biểu thị lượng nước hai vòi chảy được nếu vòi thứ nhất mở trong $x$ giờ và vòi thứ hai mở trong $y$ giờ.<br>b) Tính lượng nước đó khi $x = 3$ và $y = 4$.",
            modelAnswer: "a) Trong $x$ giờ vòi thứ nhất chảy được $4x$ ($\\text{m}^3$); trong $y$ giờ vòi thứ hai chảy được $2{,}5y$ ($\\text{m}^3$).<br>" +
              "Biểu thức cần tìm: $4x + 2{,}5y$ ($\\text{m}^3$).<br>" +
              "b) Thay $x = 3$, $y = 4$: $4 \\cdot 3 + 2{,}5 \\cdot 4 = 12 + 10 = 22$ ($\\text{m}^3$).<br>Vậy hai vòi chảy được $22\\ \\text{m}^3$ nước.",
            rubric: [
              { pts: 0.75, text: "Viết đúng biểu thức $4x + 2{,}5y$ (có giải thích từng phần)." },
              { pts: 0.75, text: "Thay số và tính đúng $22\\ \\text{m}^3$, kết luận." }
            ]
          },
          {
            id: "d1e2", level: "vua", source: "SGK Bài 24 – BT 7.2", maxPoints: 1.5,
            q: "a) Viết biểu thức đại số biểu thị diện tích $S$ của hình thang có hai đáy là $a$ và $b$, chiều cao là $h$ ($a$, $b$, $h$ cùng đơn vị đo). Chỉ ra các biến của biểu thức.<br>b) Tính $S$ khi $a = 6$ cm, $b = 4$ cm, $h = 5$ cm.",
            modelAnswer: "a) Diện tích hình thang bằng nửa tích của tổng hai đáy với chiều cao: $S = \\frac{(a + b)h}{2}$.<br>" +
              "Các biến là $a$, $b$, $h$.<br>" +
              "b) Thay $a = 6$, $b = 4$, $h = 5$: $S = \\frac{(6 + 4) \\cdot 5}{2} = \\frac{50}{2} = 25$ ($\\text{cm}^2$).",
            rubric: [
              { pts: 0.75, text: "Viết đúng $S = \\frac{(a + b)h}{2}$ và nêu đúng các biến $a, b, h$." },
              { pts: 0.75, text: "Tính đúng $S = 25\\ \\text{cm}^2$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK tr.23 – Khái niệm",
            q: "Trong một biểu thức đại số, các chữ dùng để thay thế hay đại diện cho những số nào đó được gọi là",
            options: ["hệ số", "số mũ", "biến số", "hằng số"],
            answer: 2,
            explain: "Theo định nghĩa, các chữ đại diện cho số trong biểu thức đại số gọi là biến số (gọi tắt là biến)."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.23 – Luyện tập",
            q: "Các biến của biểu thức $2a + b - 3c$ là",
            options: ["$a$; $b$ và $c$", "$2$ và $3$", "$a$ và $b$", "$2a$; $b$ và $3c$"],
            answer: 0,
            explain: "Các chữ có trong biểu thức là $a$, $b$, $c$; đó là các biến."
          },
          {
            id: "d2q3", level: "de", source: "SBT Bài 24 – BT 7.1",
            q: "Biểu thức đại số biểu thị \"tổng các bình phương của hai số $x$ và $y$\" là",
            options: ["$(x + y)^2$", "$2x + 2y$", "$x^2 - y^2$", "$x^2 + y^2$"],
            answer: 3,
            explain: "Bình phương của $x$ và $y$ là $x^2$, $y^2$; tổng của chúng là $x^2 + y^2$. Còn $(x + y)^2$ là bình phương của tổng."
          },
          {
            id: "d2q4", level: "de", source: "SGK tr.23 – Chú ý",
            q: "Biểu thức $x + x + x$ bằng",
            options: ["$x^3$", "$3x$", "$3 + x$", "$x$"],
            answer: 1,
            explain: "Cộng ba lần $x$ được $3x$. (Còn $x \\cdot x \\cdot x = x^3$.)"
          },
          {
            id: "d2q5", level: "vua", source: "SGK Bài 24 – BT 7.3a",
            q: "Giá trị của biểu thức $5y + 2$ tại $y = -1{,}4$ là",
            options: ["$-9$", "$3$", "$-5$", "$5$"],
            answer: 2,
            explain: "$5 \\cdot (-1{,}4) + 2 = -7 + 2 = -5$."
          },
          {
            id: "d2q6", level: "vua", source: "SBT Bài 24 – BT 7.2a",
            q: "Một hình hộp chữ nhật có chiều dài $x$, chiều rộng $y$ và chiều cao gấp đôi chiều rộng. Biểu thức biểu thị thể tích của hình hộp chữ nhật đó là",
            options: ["$2xy^2$", "$2xy$", "$x + 3y$", "$xy + 2y$"],
            answer: 0,
            explain: "Chiều cao là $2y$. Thể tích $= x \\cdot y \\cdot 2y = 2xy^2$."
          },
          {
            id: "d2q7", level: "vua", source: "mới",
            q: "Mỗi quyển vở giá $8$ nghìn đồng, mỗi chiếc bút giá $5$ nghìn đồng. Biểu thức biểu thị số tiền (nghìn đồng) phải trả khi mua $a$ quyển vở và $b$ chiếc bút là",
            options: ["$13(a + b)$", "$8b + 5a$", "$40ab$", "$8a + 5b$"],
            answer: 3,
            explain: "Tiền vở là $8a$, tiền bút là $5b$ (nghìn đồng). Tổng: $8a + 5b$."
          },
          {
            id: "d2q8", level: "vua", source: "SBT Bài 24 – BT 7.4a",
            q: "Giá trị của biểu thức $3a^2b - ab^2$ tại $a = -1$ và $b = 2$ là",
            options: ["$2$", "$10$", "$-10$", "$-2$"],
            answer: 1,
            explain: "$3 \\cdot (-1)^2 \\cdot 2 - (-1) \\cdot 2^2 = 3 \\cdot 1 \\cdot 2 + 4 = 6 + 4 = 10$."
          },
          {
            id: "d2q9", level: "kho", source: "SBT Bài 24 – BT 7.4b",
            q: "Giá trị của biểu thức $xy(x - y) + x^2$ tại $x = 0{,}5$ và $y = -1{,}5$ là",
            options: ["$1{,}75$", "$-1{,}75$", "$-1{,}25$", "$1{,}25$"],
            answer: 2,
            explain: "$xy = 0{,}5 \\cdot (-1{,}5) = -0{,}75$; $x - y = 0{,}5 + 1{,}5 = 2$; $x^2 = 0{,}25$.<br>Giá trị: $-0{,}75 \\cdot 2 + 0{,}25 = -1{,}5 + 0{,}25 = -1{,}25$."
          },
          {
            id: "d2q10", level: "kho", source: "mới",
            q: "Từ một tấm bìa hình chữ nhật có chiều dài $x + 3$ (cm), chiều rộng $x$ (cm), người ta cắt bỏ một hình vuông cạnh $2$ cm ở một góc (hình dưới)." + cutRect() +
              "Khi $x = 5$, diện tích phần bìa còn lại là",
            options: ["$40\\ \\text{cm}^2$", "$32\\ \\text{cm}^2$", "$44\\ \\text{cm}^2$", "$36\\ \\text{cm}^2$"],
            answer: 3,
            explain: "Diện tích còn lại là $x(x + 3) - 2^2 = x(x + 3) - 4$ ($\\text{cm}^2$). Với $x = 5$: $5 \\cdot 8 - 4 = 36$ ($\\text{cm}^2$)."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SGK tr.24 – Vận dụng", maxPoints: 1.5,
            q: "Bạn Minh đạp xe với vận tốc $12$ km/h trong $x$ giờ, sau đó dắt xe đi bộ với vận tốc $4$ km/h trong $y$ giờ.<br>a) Viết biểu thức đại số biểu thị tổng quãng đường Minh đi được.<br>b) Tính giá trị của biểu thức đó khi $x = 1{,}5$ và $y = 0{,}25$.",
            modelAnswer: "a) Quãng đường đạp xe: $12x$ (km); quãng đường đi bộ: $4y$ (km).<br>Tổng quãng đường: $12x + 4y$ (km).<br>" +
              "b) Thay $x = 1{,}5$, $y = 0{,}25$: $12 \\cdot 1{,}5 + 4 \\cdot 0{,}25 = 18 + 1 = 19$ (km).<br>Vậy Minh đi được $19$ km.",
            rubric: [
              { pts: 0.75, text: "Viết đúng biểu thức $12x + 4y$." },
              { pts: 0.75, text: "Tính đúng $19$ km và kết luận." }
            ]
          },
          {
            id: "d2e2", level: "kho", source: "SBT Bài 24 – BT 7.5", maxPoints: 1.5,
            q: "Trong hai kết luận sau, kết luận nào đúng? Giải thích.<br>a) Hai biểu thức $A = (x - 1)^2$ và $B = x^2 - 1$ bằng nhau với mọi giá trị của $x$.<br>b) Hai biểu thức $C = x(y - z)$ và $D = xy - xz$ bằng nhau với mọi giá trị của $x$, $y$, $z$.",
            modelAnswer: "a) <b>Sai.</b> Chẳng hạn tại $x = 0$: $A = (0 - 1)^2 = 1$, còn $B = 0^2 - 1 = -1$; $A \\ne B$. Chỉ cần một giá trị làm hai biểu thức khác nhau là kết luận sai.<br>" +
              "b) <b>Đúng.</b> Theo tính chất phân phối của phép nhân đối với phép trừ, $x(y - z) = xy - xz$ với mọi giá trị của $x$, $y$, $z$. Vậy $C = D$ với mọi giá trị của các biến.",
            rubric: [
              { pts: 0.75, text: "Kết luận a) sai và chỉ ra một giá trị cụ thể làm $A \\ne B$ (tính đúng hai giá trị)." },
              { pts: 0.75, text: "Kết luận b) đúng và giải thích bằng tính chất phân phối." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.23 – HĐ1",
            q: "Biểu thức nào sau đây <b>không</b> phải là biểu thức số?",
            options: ["$7 \\cdot 3 - 1$", "$(2 + 5)^2$", "$3k + 1$", "$\\frac{4}{9} - 0{,}5$"],
            answer: 2,
            explain: "$3k + 1$ chứa chữ $k$ nên là biểu thức đại số, không phải biểu thức số."
          },
          {
            id: "d3q2", level: "de", source: "SGK tr.23 – Luyện tập",
            q: "Các biến của biểu thức $\\frac{u}{3} + v^2 - 1$ là",
            options: ["$u$", "$u$; $v$ và $1$", "$v$", "$u$ và $v$"],
            answer: 3,
            explain: "Các chữ trong biểu thức là $u$ và $v$; đó là các biến."
          },
          {
            id: "d3q3", level: "de", source: "SBT Bài 24 – BT 7.1",
            q: "Biểu thức đại số biểu thị \"hiệu các lập phương của hai số $a$ và $b$\" là",
            options: ["$a^3 - b^3$", "$(a - b)^3$", "$3a - 3b$", "$a^3 + b^3$"],
            answer: 0,
            explain: "Lập phương của $a$ và $b$ là $a^3$ và $b^3$; hiệu của chúng là $a^3 - b^3$. Còn $(a - b)^3$ là lập phương của hiệu."
          },
          {
            id: "d3q4", level: "de", source: "SGK tr.23 – Chú ý",
            q: "Biểu thức $2 \\cdot a \\cdot b \\cdot b$ được viết gọn là",
            options: ["$2a^2b$", "$2ab^2$", "$2a + b^2$", "$4ab$"],
            answer: 1,
            explain: "$b \\cdot b = b^2$, nên $2 \\cdot a \\cdot b \\cdot b = 2ab^2$."
          },
          {
            id: "d3q5", level: "vua", source: "SGK Bài 24 – BT 7.3a",
            q: "Giá trị của biểu thức $2t - 7$ tại $t = 3{,}5$ là",
            options: ["$-7$", "$7$", "$-3{,}5$", "$0$"],
            answer: 3,
            explain: "$2 \\cdot 3{,}5 - 7 = 7 - 7 = 0$."
          },
          {
            id: "d3q6", level: "vua", source: "SBT Bài 24 – BT 7.2b",
            q: "Một tứ giác có hai đường chéo vuông góc với nhau, độ dài hai đường chéo là $m$ và $n$. Biểu thức biểu thị diện tích tứ giác đó là",
            options: ["$mn$", "$2(m + n)$", "$\\frac{1}{2}mn$", "$\\frac{m + n}{2}$"],
            answer: 2,
            explain: "Một đường chéo chia tứ giác thành hai tam giác có chung đáy $m$, tổng hai chiều cao bằng $n$. Diện tích $= \\frac{1}{2}m \\cdot n = \\frac{1}{2}mn$."
          },
          {
            id: "d3q7", level: "vua", source: "mới",
            q: "Năm nay An $x$ tuổi, mẹ An hơn An $26$ tuổi. Biểu thức biểu thị tổng số tuổi của hai mẹ con sau $5$ năm nữa là",
            options: ["$2x + 36$", "$2x + 31$", "$x + 31$", "$2x + 26$"],
            answer: 0,
            explain: "Sau $5$ năm, An $x + 5$ tuổi, mẹ $x + 26 + 5 = x + 31$ tuổi. Tổng: $(x + 5) + (x + 31) = 2x + 36$."
          },
          {
            id: "d3q8", level: "vua", source: "SBT Bài 24 – BT 7.4a",
            q: "Giá trị của biểu thức $x^2 - 3xy + y^2$ tại $x = 2$ và $y = -1$ là",
            options: ["$-1$", "$11$", "$9$", "$3$"],
            answer: 1,
            explain: "$2^2 - 3 \\cdot 2 \\cdot (-1) + (-1)^2 = 4 + 6 + 1 = 11$."
          },
          {
            id: "d3q9", level: "kho", source: "mới",
            q: "Một mảnh vườn hình chữ nhật có chiều dài $a$ (m), chiều rộng $b$ (m). Người ta làm một lối đi rộng $1$ m chạy dọc theo suốt chiều dài vườn. Khi $a = 12$, $b = 7$, diện tích phần vườn còn lại là",
            options: ["$84\\ \\text{m}^2$", "$71\\ \\text{m}^2$", "$66\\ \\text{m}^2$", "$72\\ \\text{m}^2$"],
            answer: 3,
            explain: "Lối đi chiếm hình chữ nhật $a \\times 1$, phần còn lại là hình chữ nhật $a \\times (b - 1)$, diện tích $a(b - 1)$. Với $a = 12$, $b = 7$: $12 \\cdot 6 = 72$ ($\\text{m}^2$)."
          },
          {
            id: "d3q10", level: "kho", source: "SGK tr.24 – Ví dụ",
            q: "Một hãng taxi tính giá: km đầu tiên $12$ nghìn đồng, mỗi km tiếp theo $15$ nghìn đồng. Đi quãng đường $x$ km ($x$ là số tự nhiên lớn hơn $1$) thì số tiền là $12 + 15(x - 1)$ nghìn đồng. Đi $8$ km thì phải trả",
            options: ["$117$ nghìn đồng", "$132$ nghìn đồng", "$120$ nghìn đồng", "$105$ nghìn đồng"],
            answer: 0,
            explain: "Thay $x = 8$: $12 + 15 \\cdot (8 - 1) = 12 + 105 = 117$ (nghìn đồng)."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SGK Bài 24 – BT 7.1", maxPoints: 1.5,
            q: "a) Viết biểu thức đại số biểu thị: tích của tổng $x$ và $y$ với hiệu của $x$ và $y$; ba lần bình phương của $a$ trừ đi $b$.<br>b) Tính giá trị biểu thức thứ nhất tại $x = 3$, $y = -2$ và giá trị biểu thức thứ hai tại $a = -2$, $b = 5$.",
            modelAnswer: "a) Biểu thức thứ nhất: $(x + y)(x - y)$. Biểu thức thứ hai: $3a^2 - b$.<br>" +
              "b) Tại $x = 3$, $y = -2$: $(3 + (-2))(3 - (-2)) = 1 \\cdot 5 = 5$.<br>" +
              "Tại $a = -2$, $b = 5$: $3 \\cdot (-2)^2 - 5 = 3 \\cdot 4 - 5 = 7$.",
            rubric: [
              { pts: 0.5, text: "Viết đúng hai biểu thức $(x + y)(x - y)$ và $3a^2 - b$." },
              { pts: 0.5, text: "Tính đúng giá trị $5$." },
              { pts: 0.5, text: "Tính đúng giá trị $7$ (thay $(-2)^2 = 4$)." }
            ]
          },
          {
            id: "d3e2", level: "vua", source: "SGK tr.24 – Ví dụ", maxPoints: 1.5,
            q: "Một cửa hàng bán áo phông giá $120$ nghìn đồng một chiếc và quần soóc giá $180$ nghìn đồng một chiếc.<br>a) Viết biểu thức biểu thị số tiền phải trả khi mua $x$ áo phông và $y$ quần soóc.<br>b) Cô Lan mua $3$ áo phông và $2$ quần soóc, đưa cho người bán $1$ triệu đồng. Cô Lan được trả lại bao nhiêu tiền?",
            modelAnswer: "a) Số tiền phải trả: $120x + 180y$ (nghìn đồng).<br>" +
              "b) Thay $x = 3$, $y = 2$: $120 \\cdot 3 + 180 \\cdot 2 = 360 + 360 = 720$ (nghìn đồng).<br>" +
              "Đổi $1$ triệu đồng $= 1\\,000$ nghìn đồng. Tiền trả lại: $1\\,000 - 720 = 280$ (nghìn đồng).<br>Vậy cô Lan được trả lại $280\\,000$ đồng.",
            rubric: [
              { pts: 0.5, text: "Viết đúng biểu thức $120x + 180y$." },
              { pts: 0.5, text: "Tính đúng số tiền phải trả $720$ nghìn đồng." },
              { pts: 0.5, text: "Tính đúng tiền trả lại $280$ nghìn đồng và kết luận." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "SBT Bài 24 – BT 7.4a",
            q: "Giá trị của biểu thức $2a^2b + ab^2 - 3ab$ tại $a = -1$ và $b = 3$ là",
            options: ["$-12$", "$6$", "$24$", "$0$"],
            answer: 1,
            explain: "$2a^2b = 2 \\cdot 1 \\cdot 3 = 6$; $ab^2 = (-1) \\cdot 9 = -9$; $-3ab = -3 \\cdot (-1) \\cdot 3 = 9$.<br>Giá trị: $6 - 9 + 9 = 6$."
          },
          {
            id: "d4q2", level: "vua", source: "SBT Bài 24 – Kiến thức cần nhớ",
            q: "Đẳng thức nào sau đây đúng với mọi giá trị của các biến?",
            options: ["$(a + b)^2 = a^2 + b^2$", "$a^3 = 3a$", "$a - (b - c) = a - b - c$", "$-(a - b + c) = -a + b - c$"],
            answer: 3,
            explain: "Bỏ ngoặc có dấu trừ đằng trước thì đổi dấu mọi số hạng: $-(a - b + c) = -a + b - c$. Các đẳng thức khác sai, chẳng hạn tại $a = b = c = 1$: $(1 + 1)^2 = 4 \\ne 2$; $1^3 = 1 \\ne 3$; $1 - 0 = 1 \\ne -1$."
          },
          {
            id: "d4q3", level: "vua", source: "SBT Bài 24 – BT 7.2a",
            q: "Một hình hộp chữ nhật có chiều dài $a$, chiều rộng $b$ và chiều cao $a + b$ (cùng đơn vị cm). Khi $a = 3$, $b = 2$ thì thể tích hình hộp là",
            options: ["$30\\ \\text{cm}^3$", "$11\\ \\text{cm}^3$", "$25\\ \\text{cm}^3$", "$36\\ \\text{cm}^3$"],
            answer: 0,
            explain: "Thể tích $V = ab(a + b)$. Với $a = 3$, $b = 2$: $V = 3 \\cdot 2 \\cdot 5 = 30$ ($\\text{cm}^3$)."
          },
          {
            id: "d4q4", level: "kho", source: "SBT Bài 24 – BT 7.4b",
            q: "Giá trị của biểu thức $xy(x + y) - (x^2 + y^2)$ tại $x = 1{,}5$ và $y = -0{,}5$ là",
            options: ["$1{,}75$", "$-0{,}75$", "$-3{,}25$", "$-2{,}5$"],
            answer: 2,
            explain: "$xy = -0{,}75$; $x + y = 1$; $x^2 + y^2 = 2{,}25 + 0{,}25 = 2{,}5$.<br>Giá trị: $-0{,}75 \\cdot 1 - 2{,}5 = -3{,}25$."
          },
          {
            id: "d4q5", level: "kho", source: "SBT Bài 24 – BT 7.5a",
            q: "Tại giá trị nào sau đây của $x$ thì hai biểu thức $(x + 1)^2$ và $x^2 + 1$ có giá trị bằng nhau?",
            options: ["$x = 1$", "$x = 0$", "$x = -1$", "$x = 2$"],
            answer: 1,
            explain: "Tại $x = 0$: cả hai bằng $1$. Tại $x = 1$: $4 \\ne 2$; tại $x = -1$: $0 \\ne 2$; tại $x = 2$: $9 \\ne 5$. Vậy hai biểu thức <b>không</b> bằng nhau với mọi $x$."
          },
          {
            id: "d4q6", level: "kho", source: "SBT Bài 24 – Ví dụ",
            q: "Lúc $7$ giờ, một tàu khách đi từ ga A đến ga B với vận tốc $x$ km/h. $30$ phút sau, một tàu hàng đi từ B về A với vận tốc $y$ km/h. Quãng đường AB dài $150$ km. Biết lúc $9$ giờ hai tàu chưa gặp nhau, biểu thức biểu thị khoảng cách giữa hai tàu lúc $9$ giờ là",
            options: ["$150 - (2x + 2y)$", "$150 - (1{,}5x + 2y)$", "$2x + 1{,}5y - 150$", "$150 - (2x + 1{,}5y)$"],
            answer: 3,
            explain: "Đến $9$ giờ, tàu khách đi $2$ giờ được $2x$ km; tàu hàng đi $1{,}5$ giờ được $1{,}5y$ km. Hai tàu đi ngược chiều nên còn cách nhau $150 - (2x + 1{,}5y)$ (km)."
          },
          {
            id: "d4q7", level: "kho", source: "SBT Bài 24 – Ví dụ",
            q: "Với tình huống ở câu trên (AB $= 150$ km, tàu khách xuất phát lúc $7$ giờ, tàu hàng xuất phát muộn hơn $30$ phút), nếu $x = 40$ và $y = 36$ thì lúc $9$ giờ hai tàu cách nhau",
            options: ["$18$ km", "$34$ km", "$16$ km", "$70$ km"],
            answer: 2,
            explain: "$150 - (2 \\cdot 40 + 1{,}5 \\cdot 36) = 150 - (80 + 54) = 16$ (km)."
          },
          {
            id: "d4q8", level: "kho", source: "SBT Bài 24 – BT 7.6",
            q: "Tình huống nào sau đây có đại lượng được biểu thị bởi biểu thức $x - y$?",
            options: ["Bạn có $x$ nghìn đồng, mua một món đồ giá $y$ nghìn đồng; số tiền còn lại", "Một luống rau có $x$ hàng, mỗi hàng $y$ cây; số cây rau trên luống", "Hình chữ nhật có hai cạnh $x$ và $y$; chu vi hình chữ nhật", "Đi với vận tốc $x$ km/h trong $y$ giờ; quãng đường đi được"],
            answer: 0,
            explain: "Số tiền còn lại là $x - y$ (nghìn đồng). Các tình huống khác ứng với $xy$, $2(x + y)$ và $xy$."
          },
          {
            id: "d4q9", level: "kho", source: "SGK tr.22 – Mở đầu chương",
            q: "Từ một khối hộp chữ nhật có ba kích thước $x + 1$, $x + 2$, $x + 3$ (cm), người ta khoét đi một khối lập phương cạnh $x$ (cm). Khi $x = 2$, thể tích phần còn lại là",
            options: ["$60\\ \\text{cm}^3$", "$56\\ \\text{cm}^3$", "$44\\ \\text{cm}^3$", "$52\\ \\text{cm}^3$"],
            answer: 3,
            explain: "Thể tích còn lại là $(x + 1)(x + 2)(x + 3) - x^3$. Với $x = 2$: $3 \\cdot 4 \\cdot 5 - 2^3 = 60 - 8 = 52$ ($\\text{cm}^3$)."
          },
          {
            id: "d4q10", level: "kho", source: "mới",
            q: "Biết $x + y = 4$ và $xy = -2$. Giá trị của biểu thức $x^2y + xy^2 - 3xy$ là",
            options: ["$-14$", "$-2$", "$10$", "$2$"],
            answer: 1,
            explain: "$x^2y + xy^2 = xy \\cdot x + xy \\cdot y = xy(x + y)$ (tính chất phân phối).<br>Do đó biểu thức bằng $xy(x + y) - 3xy = (-2) \\cdot 4 - 3 \\cdot (-2) = -8 + 6 = -2$."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 24 – Ví dụ", maxPoints: 2,
            q: "Lúc $6$ giờ sáng, một tàu khách khởi hành từ ga A đi ga B với vận tốc $x$ km/h. Sau đó $30$ phút, một tàu hàng khởi hành từ ga B đi ga A với vận tốc $y$ km/h ($x \\le 60$, $y \\le 40$). Đến $7$ giờ sáng, tàu hàng dừng lại ở một ga giữa đường để chờ tàu khách đi qua. Biết hai ga A và B cách nhau $120$ km và tàu khách không dừng lại.<br>a) Viết biểu thức đại số biểu thị khoảng cách giữa hai tàu lúc $7$ giờ sáng.<br>b) Cho $x = 60$, $y = 40$. Tính giá trị biểu thức ở câu a và cho biết hai tàu gặp nhau lúc mấy giờ.",
            modelAnswer: "a) Đến $7$ giờ, tàu khách đã đi $1$ giờ, được $x$ (km). Tàu hàng đi sau $30$ phút nên mới đi $\\frac{1}{2}$ giờ, được $\\frac{1}{2}y$ (km).<br>" +
              "Hai tàu đi ngược chiều nên lúc $7$ giờ chúng còn cách nhau $D = 120 - \\left(x + \\frac{1}{2}y\\right)$ (km).<br>" +
              "b) Tại $x = 60$, $y = 40$: $D = 120 - (60 + 20) = 40$ (km).<br>" +
              "Từ $7$ giờ, tàu hàng đứng yên, tàu khách phải đi thêm $40$ km, mất $40 : 60 = \\frac{2}{3}$ (giờ) $= 40$ phút.<br>" +
              "Vậy hai tàu gặp nhau lúc $7$ giờ $40$ phút.",
            rubric: [
              { pts: 0.5, text: "Tính đúng quãng đường mỗi tàu đến $7$ giờ: $x$ và $\\frac{1}{2}y$." },
              { pts: 0.5, text: "Viết đúng biểu thức $120 - \\left(x + \\frac{1}{2}y\\right)$." },
              { pts: 0.5, text: "Tính đúng giá trị $40$ km." },
              { pts: 0.5, text: "Tính thời gian $40$ phút và kết luận gặp nhau lúc $7$ giờ $40$ phút." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT Bài 24 – BT 7.2b", maxPoints: 1,
            q: "Tứ giác ABCD có hai đường chéo AC và BD vuông góc với nhau tại H, $AC = p$, $BD = q$.<br>a) Giải thích vì sao diện tích tứ giác là $S = \\frac{1}{2}pq$.<br>b) Tính $S$ khi $p = 8$ cm, $q = 5{,}5$ cm.",
            modelAnswer: "a) Đường chéo AC chia tứ giác thành hai tam giác ABC và ADC có chung cạnh đáy AC $= p$; chiều cao tương ứng là BH và DH (vì BD vuông góc với AC).<br>" +
              "$S = \\frac{1}{2}p \\cdot BH + \\frac{1}{2}p \\cdot DH = \\frac{1}{2}p(BH + DH) = \\frac{1}{2}pq$ (vì $BH + DH = BD = q$).<br>" +
              "b) $S = \\frac{1}{2} \\cdot 8 \\cdot 5{,}5 = 22$ ($\\text{cm}^2$).",
            rubric: [
              { pts: 0.5, text: "Chia thành hai tam giác, dùng tính chất phân phối để được $S = \\frac{1}{2}pq$." },
              { pts: 0.5, text: "Tính đúng $S = 22\\ \\text{cm}^2$." }
            ]
          }
        ]
      }
    ]
  });
})();
