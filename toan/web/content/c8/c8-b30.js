(function () {
  // Bảng giá trị: tbl(["Ngày", "T2", "T3"], ["Khả năng mưa", "35%", "70%"])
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

  // Trục xác suất 0 – 1/2 – 1
  var axis =
    '<svg viewBox="0 0 320 70" width="320" height="70" style="max-width:100%;display:block;margin:6px 0" fill="none" stroke="currentColor">' +
    '<line x1="20" y1="25" x2="300" y2="25" stroke-width="2"/>' +
    '<line x1="20" y1="18" x2="20" y2="32" stroke-width="2"/>' +
    '<line x1="160" y1="18" x2="160" y2="32" stroke-width="2"/>' +
    '<line x1="300" y1="18" x2="300" y2="32" stroke-width="2"/>' +
    '<g fill="currentColor" stroke="none" font-size="13" text-anchor="middle">' +
    '<text x="20" y="12">0</text><text x="160" y="12">1/2</text><text x="300" y="12">1</text>' +
    '<text x="90" y="50">ít khả năng</text><text x="90" y="65">xảy ra</text>' +
    '<text x="230" y="50">nhiều khả năng</text><text x="230" y="65">xảy ra</text>' +
    '</g></svg>';

  registerLesson({
    id: "c8-b30",
    chapter: 8,
    kind: "lesson",
    title: "Bài 30. Làm quen với xác suất của biến cố",
    sgkPages: [51, 55],
    sbtPages: [40, 43],
    objectives: [
      "Hiểu xác suất của biến cố là số đo khả năng xảy ra, nhận giá trị từ $0$ đến $1$",
      "So sánh khả năng xảy ra của các biến cố khi biết xác suất (phân số, số thập phân, phần trăm)",
      "Biết biến cố chắc chắn có xác suất $1$, biến cố không thể có xác suất $0$",
      "Nhận biết các biến cố đồng khả năng và tính xác suất $\\frac{1}{k}$ trong các trò chơi đơn giản"
    ],

    theory: [
      {
        heading: "1. Xác suất của biến cố",
        html: "Khả năng xảy ra của một biến cố được đo lường bởi một số nhận giá trị <b>từ $0$ đến $1$</b>, gọi là <b>xác suất của biến cố</b> đó." +
          "<ul><li>Xác suất được viết dưới dạng phân số, số thập phân hoặc phần trăm. Ví dụ: xác suất xuất hiện mặt sấp khi gieo một đồng xu cân đối là $\\frac{1}{2}$ hay $0{,}5$ hay $50\\%$.</li>" +
          "<li><b>Nhận xét:</b> xác suất càng gần $1$ thì biến cố càng <b>nhiều</b> khả năng xảy ra; càng gần $0$ thì càng <b>ít</b> khả năng xảy ra.</li></ul>" +
          axis +
          "Ví dụ: chuyên gia nhận định trận đấu giữa đội A và đội B: xác suất A thắng $60\\%$, A thua $35\\%$, hoà $5\\%$. Xác suất B thắng chính là xác suất A thua, bằng $35\\%$ &lt; $60\\%$, nên đội A có khả năng thắng cao hơn."
      },
      {
        heading: "2. Xác suất của biến cố chắc chắn, biến cố không thể",
        html: "<ul><li>Biến cố <b>chắc chắn</b> (luôn xảy ra) có khả năng xảy ra $100\\%$, nên có <b>xác suất bằng $1$</b>.</li>" +
          "<li>Biến cố <b>không thể</b> (không bao giờ xảy ra) có khả năng xảy ra $0\\%$, nên có <b>xác suất bằng $0$</b>.</li>" +
          "<li>Biến cố <b>ngẫu nhiên</b> có xác suất lớn hơn $0$ và nhỏ hơn $1$.</li></ul>" +
          "Ví dụ: \"Ngày mai Mặt Trời mọc ở phía tây\" có xác suất $0$; \"Tháng Ba có ít hơn $32$ ngày\" có xác suất $1$; gieo hai con xúc xắc, \"Tổng số chấm nhỏ hơn $13$\" có xác suất $1$."
      },
      {
        heading: "3. Xác suất của các biến cố đồng khả năng",
        html: "Các biến cố gọi là <b>đồng khả năng</b> nếu khả năng xảy ra của mỗi biến cố là như nhau." +
          "<div style=\"border-left:4px solid currentColor;padding:4px 10px;margin:6px 0\">Trong một trò chơi hay thí nghiệm, nếu có $k$ biến cố <b>đồng khả năng</b> và <b>luôn xảy ra duy nhất một</b> biến cố trong $k$ biến cố này thì xác suất của mỗi biến cố đó đều bằng $\\frac{1}{k}$.</div>" +
          "<ul><li>Gieo đồng xu cân đối: \"mặt sấp\", \"mặt ngửa\" là $2$ biến cố đồng khả năng, mỗi biến cố có xác suất $\\frac{1}{2}$.</li>" +
          "<li>Gieo con xúc xắc cân đối: $6$ biến cố \"xuất hiện mặt $1$ chấm\", …, \"xuất hiện mặt $6$ chấm\" đồng khả năng, mỗi biến cố có xác suất $\\frac{1}{6}$.</li>" +
          "<li>Rút ngẫu nhiên $1$ trong $10$ lá phiếu giống nhau ghi số $1$ đến $10$: mỗi biến cố \"rút được phiếu ghi số $n$\" có xác suất $\\frac{1}{10}$.</li></ul>"
      },
      {
        heading: "4. Gộp thành các nhóm bằng nhau",
        html: "Khi biến cố ứng với <b>nhiều</b> kết quả, ta chia tất cả các kết quả thành các nhóm có <b>số kết quả bằng nhau</b>, trong đó một nhóm chính là biến cố đang xét." +
          "<ul><li>Hộp có $8$ thẻ ghi $5; 6; 7; 8; 9; 11; 12; 13$. Có $4$ thẻ số nguyên tố ($5; 7; 11; 13$) và $4$ thẻ hợp số ($6; 8; 9; 12$), nên \"rút được thẻ số nguyên tố\" và \"rút được thẻ hợp số\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Vậy xác suất rút được thẻ số nguyên tố là $\\frac{1}{2}$.</li>" +
          "<li>Với hộp thẻ trên, chia thành $4$ nhóm hai thẻ: $\\{5; 6\\}$, $\\{7; 8\\}$, $\\{9; 11\\}$, $\\{12; 13\\}$. Bốn biến cố \"rút được thẻ thuộc nhóm …\" đồng khả năng, nên xác suất \"rút được thẻ ghi số $5$ hoặc $6$\" là $\\frac{1}{4}$.</li></ul>" +
          "<b>Chú ý:</b> nếu các nhóm không bằng nhau (ví dụ hộp có $13$ bi đỏ và $7$ bi đen) thì \"lấy được bi đỏ\" và \"lấy được bi đen\" <b>không</b> đồng khả năng; ta chỉ kết luận được bi đỏ có khả năng được lấy cao hơn."
      }
    ],

    skills: [
      "<b>Bước 1 – Phân loại biến cố</b> (như Bài 29): chắc chắn, không thể hay ngẫu nhiên. Chắc chắn → xác suất $1$; không thể → xác suất $0$.",
      "<b>Bước 2 – Biến cố ngẫu nhiên:</b> chỉ ra biến cố nằm trong nhóm $k$ biến cố <b>đồng khả năng</b> và <b>luôn xảy ra duy nhất một</b> trong $k$ biến cố đó; khi đó xác suất bằng $\\frac{1}{k}$.",
      "<b>Dấu hiệu đồng khả năng:</b> đồng xu, xúc xắc <b>cân đối</b>; các tấm thẻ, lá phiếu, quả bóng <b>giống nhau</b> (cùng kích thước) được lấy <b>ngẫu nhiên</b>; vòng quay chia thành các hình quạt <b>diện tích bằng nhau</b>.",
      "<b>Gộp nhóm:</b> nếu chia được tất cả các kết quả thành $k$ nhóm có số kết quả bằng nhau, trong đó một nhóm chính là biến cố đang xét, thì $k$ biến cố \"kết quả thuộc nhóm …\" đồng khả năng, luôn xảy ra duy nhất một, nên xác suất là $\\frac{1}{k}$. Ví dụ: số nam bằng số nữ → xác suất gọi được bạn nữ là $\\frac{1}{2}$.",
      "<b>So sánh khả năng:</b> đổi các xác suất về cùng một dạng (phần trăm hoặc số thập phân) rồi so sánh; xác suất lớn hơn thì khả năng xảy ra cao hơn.",
      "<b>Lỗi hay gặp:</b> cho xác suất lớn hơn $1$ hoặc âm; coi \"bi đỏ / bi đen\" là đồng khả năng khi số bi hai màu khác nhau; quên kiểm tra biến cố có phải chắc chắn hay không thể trước khi tính."
    ],

    examples: [
      {
        q: "Một hộp có $8$ tấm thẻ giống nhau ghi các số $2; 3; 4; 6; 7; 9; 11; 15$. Rút ngẫu nhiên một tấm thẻ. Tính xác suất để:<br>a) Rút được thẻ ghi số nhỏ hơn $16$;<br>b) Rút được thẻ ghi số $5$;<br>c) Rút được thẻ ghi số nguyên tố;<br>d) Rút được thẻ ghi số $9$;<br>e) Rút được thẻ ghi số $2$ hoặc $3$.",
        solution: "a) Cả tám thẻ đều ghi số nhỏ hơn $16$ nên đây là biến cố chắc chắn. Xác suất bằng $1$.<br>" +
          "b) Không có thẻ ghi số $5$ nên đây là biến cố không thể. Xác suất bằng $0$.<br>" +
          "c) Do rút ngẫu nhiên nên mỗi thẻ có khả năng được rút như nhau. Có $4$ thẻ ghi số nguyên tố ($2; 3; 7; 11$) và $4$ thẻ ghi hợp số ($4; 6; 9; 15$), nên biến cố \"Rút được thẻ ghi số nguyên tố\" và \"Rút được thẻ ghi hợp số\" đồng khả năng. Vì luôn xảy ra duy nhất một trong hai biến cố này nên xác suất cần tìm là $\\frac{1}{2}$.<br>" +
          "d) Có $8$ thẻ nên có $8$ biến cố đồng khả năng \"Rút được thẻ ghi số …\", luôn xảy ra duy nhất một trong số đó. Xác suất rút được thẻ ghi số $9$ là $\\frac{1}{8}$.<br>" +
          "e) Xét bốn biến cố $E$: \"Rút được thẻ ghi số $2$ hoặc $3$\"; $F$: \"… số $4$ hoặc $6$\"; $G$: \"… số $7$ hoặc $9$\"; $H$: \"… số $11$ hoặc $15$\". Bốn biến cố này đồng khả năng và luôn xảy ra duy nhất một biến cố, nên xác suất của $E$ là $\\frac{1}{4}$."
      },
      {
        q: "Một tấm bìa hình tròn chia thành $6$ hình quạt có diện tích bằng nhau, ghi các chữ $A, B, C, D, E, F$; hai hình quạt $A, D$ tô màu xám, hai hình quạt $B, E$ tô màu xanh, hai hình quạt $C, F$ tô màu trắng. Quay tấm bìa. Tính xác suất để mũi tên dừng ở:<br>a) Hình quạt ghi chữ $G$;<br>b) Hình quạt ghi chữ $E$;<br>c) Hình quạt màu xám.",
        solution: "a) Không có hình quạt ghi chữ $G$ nên đây là biến cố không thể. Xác suất bằng $0$.<br>" +
          "b) Sáu hình quạt có diện tích bằng nhau nên sáu biến cố \"Mũi tên dừng ở hình quạt ghi chữ $A$\", …, \"… chữ $F$\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Vậy xác suất dừng ở chữ $E$ là $\\frac{1}{6}$.<br>" +
          "c) Diện tích hai hình quạt xám, hai hình quạt xanh, hai hình quạt trắng bằng nhau nên ba biến cố \"dừng ở màu xám\", \"dừng ở màu xanh\", \"dừng ở màu trắng\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Vậy xác suất dừng ở hình quạt màu xám là $\\frac{1}{3}$."
      },
      {
        q: "Bình luận viên nhận định trận đấu giữa đội Sao Mai và đội Hừng Đông: xác suất đội Sao Mai thắng là $0{,}45$, xác suất thua là $40\\%$, xác suất hoà là $\\frac{3}{20}$. Đội nào có khả năng thắng cao hơn?",
        solution: "Xác suất đội Sao Mai thua là $40\\%$, tức là xác suất đội Hừng Đông thắng là $40\\%$.<br>" +
          "Xác suất đội Sao Mai thắng là $0{,}45 = 45\\%$ &gt; $40\\%$.<br>Vậy đội Sao Mai có khả năng thắng cao hơn."
      },
      {
        q: "Một hộp có $13$ viên bi đỏ và $7$ viên bi đen cùng kích thước. Lấy ngẫu nhiên một viên bi. Hai biến cố \"Lấy được bi đỏ\" và \"Lấy được bi đen\" có đồng khả năng không? Màu nào có khả năng được lấy cao hơn?",
        solution: "Số bi đỏ ($13$) nhiều hơn số bi đen ($7$) nên hai biến cố trên <b>không</b> đồng khả năng (vì vậy <b>không</b> được kết luận mỗi biến cố có xác suất $\\frac{1}{2}$).<br>" +
          "Bi đỏ nhiều hơn nên khả năng lấy được bi đỏ cao hơn khả năng lấy được bi đen."
      }
    ],

    sets: [
      // ======================= ĐỀ 1 =======================
      {
        id: "d1", name: "Đề 1",
        mcq: [
          {
            id: "d1q1", level: "de", source: "SGK tr.51 – Khái niệm",
            q: "Xác suất của một biến cố là một số nhận giá trị",
            options: ["từ $0$ đến $1$", "từ $1$ đến $100$", "lớn hơn $1$", "từ $-1$ đến $1$"],
            answer: 0,
            explain: "Khả năng xảy ra của một biến cố được đo lường bởi một số nhận giá trị từ $0$ đến $1$, gọi là xác suất của biến cố đó."
          },
          {
            id: "d1q2", level: "de", source: "SGK tr.53 – Ví dụ 3",
            q: "Xác suất của biến cố \"Tháng Hai có ít hơn $30$ ngày\" bằng",
            options: ["$0$", "$\\frac{1}{2}$", "$1$", "$\\frac{1}{12}$"],
            answer: 2,
            explain: "Tháng Hai chỉ có $28$ hoặc $29$ ngày nên đây là biến cố chắc chắn. Biến cố chắc chắn có xác suất bằng $1$."
          },
          {
            id: "d1q3", level: "de", source: "SGK tr.53 – Đồng khả năng",
            q: "Gieo một đồng xu cân đối. Xác suất để đồng xu xuất hiện mặt ngửa là",
            options: ["$1$", "$0$", "$\\frac{1}{4}$", "$\\frac{1}{2}$"],
            answer: 3,
            explain: "Đồng xu cân đối nên hai biến cố \"xuất hiện mặt ngửa\" và \"xuất hiện mặt sấp\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Vậy xác suất mỗi biến cố là $\\frac{1}{2}$."
          },
          {
            id: "d1q4", level: "de", source: "SGK tr.54 – Luyện tập 4",
            q: "Gieo một con xúc xắc được chế tạo cân đối. Xác suất để số chấm xuất hiện là $4$ bằng",
            options: ["$\\frac{1}{4}$", "$\\frac{1}{6}$", "$\\frac{4}{6}$", "$\\frac{1}{2}$"],
            answer: 1,
            explain: "Xúc xắc cân đối nên $6$ biến cố \"xuất hiện mặt $1$ chấm\", …, \"xuất hiện mặt $6$ chấm\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Vậy xác suất xuất hiện mặt $4$ chấm là $\\frac{1}{6}$."
          },
          {
            id: "d1q5", level: "vua", source: "SGK tr.52 – Luyện tập 1",
            q: "Bản tin dự báo khả năng có mưa trong bốn ngày như sau:" +
              tbl(["Ngày", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm"], ["Khả năng có mưa", "$35\\%$", "$70\\%$", "$15\\%$", "$52\\%$"]) +
              "Ngày nào ít khả năng có mưa nhất?",
            options: ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm"],
            answer: 2,
            explain: "Xác suất càng gần $0$ thì càng ít khả năng xảy ra. Xác suất nhỏ nhất là $15\\%$ (Thứ Tư)."
          },
          {
            id: "d1q6", level: "vua", source: "SGK tr.54 – Ví dụ 4",
            q: "Cô giáo chuẩn bị $12$ lá phiếu giống nhau ghi các số từ $1$ đến $12$, gấp lại và bỏ vào hộp. Bạn Lan rút ngẫu nhiên một lá phiếu và trúng thưởng nếu rút được phiếu ghi số $7$. Xác suất để Lan trúng thưởng là",
            options: ["$\\frac{1}{7}$", "$\\frac{7}{12}$", "$\\frac{1}{12}$", "$\\frac{1}{2}$"],
            answer: 2,
            explain: "Rút ngẫu nhiên nên $12$ biến cố \"Rút được phiếu ghi số $1$\", …, \"Rút được phiếu ghi số $12$\" đồng khả năng và luôn xảy ra duy nhất một biến cố. Vậy xác suất rút được phiếu số $7$ là $\\frac{1}{12}$."
          },
          {
            id: "d1q7", level: "vua", source: "SGK Bài 30 – BT 8.7",
            q: "Gieo một con xúc xắc cân đối. Xác suất của biến cố \"Số chấm xuất hiện nhỏ hơn $7$\" bằng",
            options: ["$1$", "$0$", "$\\frac{1}{6}$", "$\\frac{6}{7}$"],
            answer: 0,
            explain: "Số chấm trên xúc xắc luôn là một trong các số $1; 2; …; 6$, đều nhỏ hơn $7$. Đây là biến cố chắc chắn nên xác suất bằng $1$."
          },
          {
            id: "d1q8", level: "vua", source: "SGK tr.52 – Ví dụ 2",
            q: "Trong trận đấu giữa đội A và đội B, chuyên gia nhận định: xác suất đội A thắng là $30\\%$, xác suất hoà là $25\\%$, xác suất đội A thua là $45\\%$. Khẳng định nào sau đây đúng?",
            options: ["Đội A có khả năng thắng cao hơn đội B", "Đội B có khả năng thắng cao hơn đội A", "Hai đội có khả năng thắng như nhau", "Trận đấu chắc chắn hoà"],
            answer: 1,
            explain: "Xác suất đội A thua là $45\\%$, tức xác suất đội B thắng là $45\\%$. Vì $45\\% > 30\\%$ nên đội B có khả năng thắng cao hơn."
          },
          {
            id: "d1q9", level: "kho", source: "SBT tr.42 – Ví dụ 2",
            q: "Một hộp có $8$ tấm thẻ giống nhau ghi các số $2; 3; 4; 5; 6; 7; 8; 9$. Rút ngẫu nhiên một tấm thẻ. Xác suất rút được thẻ ghi số chẵn là",
            options: ["$\\frac{1}{8}$", "$\\frac{1}{2}$", "$\\frac{1}{4}$", "$1$"],
            answer: 1,
            explain: "Có $4$ thẻ số chẵn ($2; 4; 6; 8$) và $4$ thẻ số lẻ ($3; 5; 7; 9$), nên \"Rút được thẻ số chẵn\" và \"Rút được thẻ số lẻ\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Xác suất cần tìm là $\\frac{1}{2}$."
          },
          {
            id: "d1q10", level: "kho", source: "SBT tr.41 – Ví dụ 1",
            q: "Một vòng quay được chia thành $6$ hình quạt có diện tích bằng nhau; $2$ hình quạt tô màu đỏ, $2$ hình quạt màu xanh, $2$ hình quạt màu vàng. Quay vòng quay một lần. Xác suất để mũi tên dừng ở hình quạt màu đỏ là",
            options: ["$\\frac{1}{6}$", "$\\frac{2}{3}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$"],
            answer: 3,
            explain: "Diện tích phần đỏ, phần xanh, phần vàng bằng nhau nên ba biến cố \"dừng ở màu đỏ\", \"dừng ở màu xanh\", \"dừng ở màu vàng\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Vậy xác suất dừng ở màu đỏ là $\\frac{1}{3}$."
          }
        ],
        essay: [
          {
            id: "d1e1", level: "vua", source: "SGK Bài 30 – BT 8.6", maxPoints: 1.5,
            q: "Một tổ của lớp 7C có $6$ bạn nam và $6$ bạn nữ. Giáo viên gọi ngẫu nhiên một bạn lên bảng. Xét hai biến cố:<br>$A$: \"Bạn được gọi là bạn nam\"; $\\ B$: \"Bạn được gọi là bạn nữ\".<br>a) Hai biến cố $A$ và $B$ có đồng khả năng không? Vì sao?<br>b) Tìm xác suất của biến cố $A$ và biến cố $B$.",
            modelAnswer: "a) Giáo viên gọi ngẫu nhiên nên mỗi bạn có khả năng được gọi như nhau. Số bạn nam ($6$) bằng số bạn nữ ($6$) nên hai biến cố $A$ và $B$ đồng khả năng.<br>" +
              "b) Bạn được gọi hoặc là nam hoặc là nữ, nên luôn xảy ra duy nhất một trong hai biến cố $A$, $B$.<br>" +
              "Vậy xác suất của biến cố $A$ và xác suất của biến cố $B$ bằng nhau và bằng $\\frac{1}{2}$.",
            rubric: [
              { pts: 0.5, text: "Giải thích đúng $A$, $B$ đồng khả năng vì số nam bằng số nữ." },
              { pts: 0.5, text: "Nêu được luôn xảy ra duy nhất một trong hai biến cố." },
              { pts: 0.5, text: "Kết luận đúng xác suất của $A$ và $B$ đều bằng $\\frac{1}{2}$." }
            ]
          },
          {
            id: "d1e2", level: "vua", source: "SGK Bài 30 – BT 8.7", maxPoints: 1.5,
            q: "Gieo một con xúc xắc được chế tạo cân đối. Tìm xác suất của các biến cố sau:<br>$A$: \"Số chấm xuất hiện lớn hơn $0$\";<br>$B$: \"Số chấm xuất hiện là $7$\";<br>$C$: \"Số chấm xuất hiện là $5$\".",
            modelAnswer: "• Số chấm xuất hiện luôn là một trong các số $1; 2; 3; 4; 5; 6$, đều lớn hơn $0$, nên $A$ là biến cố chắc chắn. Xác suất của $A$ bằng $1$.<br>" +
              "• Không có mặt nào có $7$ chấm nên $B$ là biến cố không thể. Xác suất của $B$ bằng $0$.<br>" +
              "• Xúc xắc cân đối nên $6$ biến cố \"Xuất hiện mặt $1$ chấm\", …, \"Xuất hiện mặt $6$ chấm\" đồng khả năng và luôn xảy ra duy nhất một biến cố. Vậy xác suất của $C$ bằng $\\frac{1}{6}$.",
            rubric: [
              { pts: 0.5, text: "Nhận ra $A$ là biến cố chắc chắn, xác suất bằng $1$." },
              { pts: 0.5, text: "Nhận ra $B$ là biến cố không thể, xác suất bằng $0$." },
              { pts: 0.5, text: "Lập luận $6$ biến cố đồng khả năng, tính đúng xác suất của $C$ là $\\frac{1}{6}$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 2 =======================
      {
        id: "d2", name: "Đề 2",
        mcq: [
          {
            id: "d2q1", level: "de", source: "SGK tr.53 – Xác suất của biến cố không thể",
            q: "Biến cố không thể có xác suất bằng",
            options: ["$1$", "$0$", "$\\frac{1}{2}$", "$100\\%$"],
            answer: 1,
            explain: "Khả năng xảy ra của biến cố không thể là $0\\%$, nên biến cố không thể có xác suất bằng $0$."
          },
          {
            id: "d2q2", level: "de", source: "SGK tr.52 – Nhận xét",
            q: "Xác suất của một biến cố càng gần $1$ thì",
            options: ["biến cố đó càng ít khả năng xảy ra", "biến cố đó là biến cố không thể", "biến cố đó càng có nhiều khả năng xảy ra", "không nói được gì về khả năng xảy ra của biến cố đó"],
            answer: 2,
            explain: "Xác suất càng gần $1$ thì biến cố càng có nhiều khả năng xảy ra; càng gần $0$ thì càng ít khả năng xảy ra."
          },
          {
            id: "d2q3", level: "de", source: "SGK tr.52 – Ví dụ 1",
            q: "Bản tin thời tiết cho biết xác suất ngày mai có mưa là $0{,}8$. Viết xác suất này dưới dạng phần trăm ta được",
            options: ["$80\\%$", "$8\\%$", "$0{,}8\\%$", "$20\\%$"],
            answer: 0,
            explain: "$0{,}8 = \\frac{80}{100} = 80\\%$. Xác suất có thể viết dưới dạng phân số, số thập phân hoặc phần trăm."
          },
          {
            id: "d2q4", level: "de", source: "SGK tr.54 – Luyện tập 3",
            q: "Trong trò chơi <i>Ô cửa bí mật</i> có bốn ô cửa $1, 2, 3, 4$; phần thưởng được đặt sau một ô cửa. Người chơi chọn ngẫu nhiên một ô cửa. Xác suất người chơi chọn được ô cửa có phần thưởng là",
            options: ["$\\frac{1}{3}$", "$\\frac{3}{4}$", "$\\frac{1}{2}$", "$\\frac{1}{4}$"],
            answer: 3,
            explain: "Chọn ngẫu nhiên nên bốn biến cố \"Chọn ô cửa $1$\", …, \"Chọn ô cửa $4$\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Vậy xác suất chọn được ô cửa có thưởng là $\\frac{1}{4}$."
          },
          {
            id: "d2q5", level: "vua", source: "SBT Ôn tập chương VIII – BT 8.13",
            q: "Một túi có $5$ quả bóng cùng kích thước, màu đỏ, xanh, vàng, tím và trắng. Lấy ngẫu nhiên một quả bóng. Xác suất lấy được quả bóng màu vàng là",
            options: ["$\\frac{1}{5}$", "$\\frac{1}{4}$", "$\\frac{4}{5}$", "$1$"],
            answer: 0,
            explain: "Mỗi quả bóng có khả năng được lấy như nhau nên $5$ biến cố \"lấy được bóng đỏ / xanh / vàng / tím / trắng\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Xác suất lấy được bóng vàng là $\\frac{1}{5}$."
          },
          {
            id: "d2q6", level: "vua", source: "SBT Bài 30 – BT 8.7",
            q: "Một túi đựng sáu tấm thẻ ghi các số $4; 8; 10; 14; 16; 20$. Rút ngẫu nhiên một tấm thẻ. Xác suất rút được thẻ ghi số lẻ là",
            options: ["$\\frac{1}{6}$", "$0$", "$1$", "$\\frac{1}{2}$"],
            answer: 1,
            explain: "Tất cả các thẻ đều ghi số chẵn nên \"Rút được thẻ ghi số lẻ\" là biến cố không thể. Xác suất bằng $0$."
          },
          {
            id: "d2q7", level: "vua", source: "SBT Bài 30 – BT 8.8",
            q: "Tại một buổi giao lưu có $40$ khách mời, trong đó có $20$ khách mời nữ. Người dẫn chương trình chọn ngẫu nhiên một khách mời để phỏng vấn. Xác suất để khách mời được chọn là nam bằng",
            options: ["$\\frac{1}{20}$", "$\\frac{1}{40}$", "$\\frac{1}{2}$", "$\\frac{1}{4}$"],
            answer: 2,
            explain: "Có $40 - 20 = 20$ khách mời nam, bằng số khách mời nữ. Hai biến cố \"chọn được khách nam\" và \"chọn được khách nữ\" đồng khả năng, luôn xảy ra duy nhất một biến cố, nên xác suất cần tìm là $\\frac{1}{2}$."
          },
          {
            id: "d2q8", level: "vua", source: "SBT Bài 30 – BT 8.5",
            q: "Lớp 7D có $36$ học sinh, trong đó có $12$ học sinh nam. Giáo viên gọi ngẫu nhiên một bạn lên bảng. Khẳng định nào sau đây đúng?",
            options: ["Bạn nam có khả năng được gọi nhiều hơn", "Bạn nam và bạn nữ có khả năng được gọi như nhau", "Bạn nữ có khả năng được gọi nhiều hơn", "Chắc chắn giáo viên gọi được bạn nữ"],
            answer: 2,
            explain: "Lớp có $36 - 12 = 24$ bạn nữ, nhiều hơn số bạn nam. Mỗi bạn có khả năng được gọi như nhau nên bạn nữ có khả năng được gọi nhiều hơn. (Gọi được bạn nữ là biến cố ngẫu nhiên, không chắc chắn.)"
          },
          {
            id: "d2q9", level: "kho", source: "SBT Bài 30 – BT 8.6",
            q: "Ba bạn Nam, Việt, Mai mỗi người gieo một con xúc xắc. Xác suất của biến cố \"Tổng số chấm xuất hiện trên ba con xúc xắc nhỏ hơn $19$\" bằng",
            options: ["$\\frac{1}{3}$", "$0$", "$\\frac{1}{6}$", "$1$"],
            answer: 3,
            explain: "Mỗi con xúc xắc có nhiều nhất $6$ chấm nên tổng số chấm nhiều nhất là $6 + 6 + 6 = 18 < 19$. Đây là biến cố chắc chắn, xác suất bằng $1$."
          },
          {
            id: "d2q10", level: "kho", source: "SBT Bài 30 – BT 8.9",
            q: "Một túi đựng tám quả cầu giống nhau ghi các số $10; 15; 20; 25; 30; 35; 40; 45$. Lấy ngẫu nhiên một quả cầu. Xác suất lấy được quả cầu ghi số $15$ hoặc $35$ là",
            options: ["$\\frac{1}{8}$", "$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$"],
            answer: 1,
            explain: "Chia tám quả cầu thành bốn nhóm hai quả: $\\{15; 35\\}$, $\\{10; 20\\}$, $\\{25; 30\\}$, $\\{40; 45\\}$. Bốn biến cố \"lấy được quả cầu thuộc nhóm …\" đồng khả năng và luôn xảy ra duy nhất một biến cố, nên xác suất cần tìm là $\\frac{1}{4}$."
          }
        ],
        essay: [
          {
            id: "d2e1", level: "vua", source: "SBT tr.42 – Ví dụ 2", maxPoints: 1.5,
            q: "Một hộp có $8$ tấm thẻ giống nhau ghi các số $3; 4; 5; 7; 9; 10; 11; 15$. Rút ngẫu nhiên một tấm thẻ. Tính xác suất để:<br>a) Rút được thẻ ghi số nhỏ hơn $16$;<br>b) Rút được thẻ ghi số $6$;<br>c) Rút được thẻ ghi số nguyên tố.",
            modelAnswer: "a) Cả tám thẻ đều ghi số nhỏ hơn $16$ nên đây là biến cố chắc chắn. Xác suất bằng $1$.<br>" +
              "b) Trong hộp không có thẻ ghi số $6$ nên đây là biến cố không thể. Xác suất bằng $0$.<br>" +
              "c) Do rút ngẫu nhiên nên mỗi thẻ có khả năng được rút như nhau. Có $4$ thẻ ghi số nguyên tố là $3; 5; 7; 11$ và $4$ thẻ ghi hợp số là $4; 9; 10; 15$. Vậy biến cố \"Rút được thẻ ghi số nguyên tố\" và biến cố \"Rút được thẻ ghi hợp số\" đồng khả năng.<br>" +
              "Vì luôn xảy ra duy nhất một trong hai biến cố này nên xác suất rút được thẻ ghi số nguyên tố là $\\frac{1}{2}$.",
            rubric: [
              { pts: 0.5, text: "a) Nêu biến cố chắc chắn, xác suất $1$." },
              { pts: 0.5, text: "b) Nêu biến cố không thể, xác suất $0$." },
              { pts: 0.5, text: "c) Chỉ ra $4$ số nguyên tố, $4$ hợp số, hai biến cố đồng khả năng và kết luận xác suất $\\frac{1}{2}$." }
            ]
          },
          {
            id: "d2e2", level: "kho", source: "SBT Ôn tập chương VIII – BT 8.11", maxPoints: 1.5,
            q: "Một tấm bìa hình tròn được chia thành $8$ hình quạt có diện tích bằng nhau, ghi các số $1; 2; 3; 4; 5; 6; 7; 8$, gắn vào trục quay có mũi tên ở tâm. Quay tấm bìa. Tính xác suất để mũi tên dừng ở:<br>a) Hình quạt ghi số $3$;<br>b) Hình quạt ghi số chẵn;<br>c) Hình quạt ghi số $1$ hoặc số $2$.",
            modelAnswer: "a) Tám hình quạt có diện tích bằng nhau nên tám biến cố \"Mũi tên dừng ở hình quạt ghi số $1$\", …, \"… ghi số $8$\" đồng khả năng và luôn xảy ra duy nhất một biến cố. Vậy xác suất dừng ở số $3$ là $\\frac{1}{8}$.<br>" +
              "b) Có $4$ hình quạt ghi số chẵn ($2; 4; 6; 8$) và $4$ hình quạt ghi số lẻ ($1; 3; 5; 7$), tổng diện tích bằng nhau. Biến cố \"dừng ở số chẵn\" và \"dừng ở số lẻ\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Xác suất cần tìm là $\\frac{1}{2}$.<br>" +
              "c) Xét bốn biến cố: \"dừng ở số $1$ hoặc $2$\"; \"dừng ở số $3$ hoặc $4$\"; \"dừng ở số $5$ hoặc $6$\"; \"dừng ở số $7$ hoặc $8$\". Bốn biến cố này đồng khả năng và luôn xảy ra duy nhất một biến cố, nên xác suất dừng ở số $1$ hoặc $2$ là $\\frac{1}{4}$.",
            rubric: [
              { pts: 0.5, text: "a) Lập luận $8$ biến cố đồng khả năng, xác suất $\\frac{1}{8}$." },
              { pts: 0.5, text: "b) Chia thành nhóm chẵn/lẻ bằng nhau, xác suất $\\frac{1}{2}$." },
              { pts: 0.5, text: "c) Chia thành $4$ nhóm hai số, xác suất $\\frac{1}{4}$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 3 =======================
      {
        id: "d3", name: "Đề 3",
        mcq: [
          {
            id: "d3q1", level: "de", source: "SGK tr.53 – Ví dụ 3",
            q: "Biến cố nào sau đây có xác suất bằng $1$?",
            options: ["\"Ngày mai, Mặt Trời mọc ở phía tây\"", "\"Một tuần lễ có $7$ ngày\"", "\"Ngày mai trời có mưa\"", "\"Gieo một con xúc xắc được mặt $6$ chấm\""],
            answer: 1,
            explain: "Một tuần luôn có $7$ ngày nên đây là biến cố chắc chắn, xác suất bằng $1$. \"Mặt Trời mọc ở phía tây\" là biến cố không thể (xác suất $0$); hai biến cố còn lại là ngẫu nhiên."
          },
          {
            id: "d3q2", level: "de", source: "SBT tr.40 – Kiến thức cần nhớ",
            q: "Xác suất của một biến cố ngẫu nhiên là một số",
            options: ["bằng $0$", "bằng $1$", "lớn hơn $1$", "lớn hơn $0$ và nhỏ hơn $1$"],
            answer: 3,
            explain: "Biến cố ngẫu nhiên có thể xảy ra hoặc không xảy ra, nên xác suất của nó lớn hơn $0$ và nhỏ hơn $1$."
          },
          {
            id: "d3q3", level: "de", source: "SGK Bài 30 – BT 8.7",
            q: "Gieo một con xúc xắc cân đối. Xác suất của biến cố \"Số chấm xuất hiện là $0$\" bằng",
            options: ["$0$", "$\\frac{1}{6}$", "$1$", "$\\frac{1}{7}$"],
            answer: 0,
            explain: "Không có mặt nào có $0$ chấm nên đây là biến cố không thể. Xác suất bằng $0$."
          },
          {
            id: "d3q4", level: "de", source: "SGK Bài 30 – BT 8.5",
            q: "Để dự đoán trận đấu giữa đội Xanh và đội Đỏ, người ta đặt hai bát thức ăn giống nhau, một bát gắn cờ đội Xanh, một bát gắn cờ đội Đỏ, rồi cho chú mèo chọn ngẫu nhiên một bát. Xác suất để chú mèo \"dự đoán\" đội Đỏ thắng (chọn bát gắn cờ đội Đỏ) là",
            options: ["$1$", "$\\frac{1}{2}$", "$0$", "$\\frac{1}{3}$"],
            answer: 1,
            explain: "Hai bát giống nhau, mèo chọn ngẫu nhiên nên hai biến cố \"chọn bát cờ Xanh\" và \"chọn bát cờ Đỏ\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Xác suất là $\\frac{1}{2}$."
          },
          {
            id: "d3q5", level: "vua", source: "SGK tr.53 – Đồng khả năng",
            q: "Một túi đựng các viên bi đỏ và bi xanh cùng kích thước; lấy ngẫu nhiên một viên. Trường hợp nào sau đây thì hai biến cố \"Lấy được bi đỏ\" và \"Lấy được bi xanh\" là đồng khả năng?",
            options: ["Túi có $4$ bi đỏ và $6$ bi xanh", "Túi có $7$ bi đỏ và $3$ bi xanh", "Túi có $5$ bi đỏ và $5$ bi xanh", "Túi có $1$ bi đỏ và $10$ bi xanh"],
            answer: 2,
            explain: "Hai biến cố đồng khả năng khi khả năng xảy ra như nhau, tức số bi đỏ bằng số bi xanh: $5$ bi đỏ và $5$ bi xanh."
          },
          {
            id: "d3q6", level: "vua", source: "SGK tr.54 – Ví dụ 4",
            q: "Hộp phiếu bốc thăm có $20$ lá phiếu giống nhau ghi các số từ $1$ đến $20$. Bạn Hùng rút ngẫu nhiên một lá và trúng thưởng nếu rút được phiếu ghi số $20$. Xác suất để Hùng trúng thưởng là",
            options: ["$\\frac{1}{2}$", "$\\frac{1}{10}$", "$\\frac{1}{19}$", "$\\frac{1}{20}$"],
            answer: 3,
            explain: "$20$ biến cố \"Rút được phiếu ghi số $1$\", …, \"Rút được phiếu ghi số $20$\" đồng khả năng và luôn xảy ra duy nhất một biến cố. Xác suất rút được phiếu số $20$ là $\\frac{1}{20}$."
          },
          {
            id: "d3q7", level: "vua", source: "SGK tr.52 – Nhận xét",
            q: "Trong một trò chơi, xác suất giành giải của bốn bạn lần lượt là: An $0{,}3$; Bình $25\\%$; Chi $\\frac{1}{5}$; Dũng $0{,}35$. Bạn nào có khả năng giành giải cao nhất?",
            options: ["An", "Bình", "Chi", "Dũng"],
            answer: 3,
            explain: "Đổi về số thập phân: An $0{,}3$; Bình $0{,}25$; Chi $0{,}2$; Dũng $0{,}35$. Xác suất lớn nhất là $0{,}35$ nên Dũng có khả năng cao nhất."
          },
          {
            id: "d3q8", level: "vua", source: "SBT Bài 30 – BT 8.7",
            q: "Một túi đựng sáu tấm thẻ ghi các số $5; 7; 9; 11; 13; 15$. Rút ngẫu nhiên một tấm thẻ. Xác suất rút được thẻ ghi số lớn hơn $4$ là",
            options: ["$\\frac{1}{6}$", "$1$", "$\\frac{5}{6}$", "$0$"],
            answer: 1,
            explain: "Tất cả các thẻ đều ghi số lớn hơn $4$ nên đây là biến cố chắc chắn. Xác suất bằng $1$."
          },
          {
            id: "d3q9", level: "kho", source: "SBT tr.42 – Ví dụ 2e",
            q: "Một hộp có $12$ tấm thẻ giống nhau ghi các số từ $1$ đến $12$. Rút ngẫu nhiên một tấm thẻ. Xác suất rút được thẻ ghi số chia hết cho $4$ là",
            options: ["$\\frac{1}{4}$", "$\\frac{1}{3}$", "$\\frac{1}{12}$", "$\\frac{3}{4}$"],
            answer: 0,
            explain: "Các số chia hết cho $4$ là $4; 8; 12$ (ba thẻ). Chia $12$ thẻ thành bốn nhóm ba thẻ: $\\{4; 8; 12\\}$, $\\{1; 2; 3\\}$, $\\{5; 6; 7\\}$, $\\{9; 10; 11\\}$. Bốn biến cố \"rút được thẻ thuộc nhóm …\" đồng khả năng, luôn xảy ra duy nhất một biến cố, nên xác suất cần tìm là $\\frac{1}{4}$."
          },
          {
            id: "d3q10", level: "kho", source: "SBT tr.41 – Ví dụ 1c",
            q: "Một tấm bìa hình tròn chia thành $6$ hình quạt có diện tích bằng nhau ghi các chữ $A, B, C, D, E, F$. Quay tấm bìa. Xác suất để mũi tên dừng ở hình quạt ghi chữ $A$ hoặc $B$ hoặc $C$ là",
            options: ["$\\frac{1}{6}$", "$\\frac{1}{3}$", "$\\frac{1}{2}$", "$\\frac{3}{4}$"],
            answer: 2,
            explain: "Tổng diện tích ba hình quạt $A, B, C$ bằng tổng diện tích ba hình quạt $D, E, F$. Biến cố \"dừng ở $A$ hoặc $B$ hoặc $C$\" và \"dừng ở $D$ hoặc $E$ hoặc $F$\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Xác suất là $\\frac{1}{2}$."
          }
        ],
        essay: [
          {
            id: "d3e1", level: "vua", source: "SBT Ôn tập chương VIII – BT 8.10", maxPoints: 1.5,
            q: "Một đề luyện tập có $18$ câu hỏi đánh số thứ tự từ $1$ đến $18$. Bạn Minh chọn ngẫu nhiên một câu để làm trước. Xét hai biến cố:<br>$A$: \"Câu được chọn có số thứ tự là số có một chữ số\";<br>$B$: \"Câu được chọn có số thứ tự là số có hai chữ số\".<br>a) Hai biến cố $A$ và $B$ có đồng khả năng không? Vì sao?<br>b) Tính xác suất của biến cố $A$ và biến cố $B$.",
            modelAnswer: "a) Các câu có số thứ tự một chữ số là $1; 2; …; 9$ ($9$ câu); các câu có số thứ tự hai chữ số là $10; 11; …; 18$ ($9$ câu).<br>" +
              "Minh chọn ngẫu nhiên nên mỗi câu có khả năng được chọn như nhau. Số câu ở hai nhóm bằng nhau nên $A$ và $B$ đồng khả năng.<br>" +
              "b) Câu được chọn luôn thuộc đúng một trong hai nhóm, nên luôn xảy ra duy nhất một trong hai biến cố $A$, $B$. Vậy xác suất của $A$ và của $B$ đều bằng $\\frac{1}{2}$.",
            rubric: [
              { pts: 0.5, text: "Đếm đúng mỗi nhóm có $9$ câu." },
              { pts: 0.5, text: "Kết luận $A$, $B$ đồng khả năng và giải thích." },
              { pts: 0.5, text: "Nêu luôn xảy ra duy nhất một biến cố và tính đúng xác suất $\\frac{1}{2}$." }
            ]
          },
          {
            id: "d3e2", level: "kho", source: "SBT Bài 30 – BT 8.9", maxPoints: 1.5,
            q: "Một túi đựng tám quả cầu giống nhau ghi các số $12; 14; 20; 21; 24; 25; 30; 32$. Lấy ngẫu nhiên một quả cầu. Tính xác suất để:<br>a) Lấy được quả cầu ghi số chia hết cho $3$;<br>b) Lấy được quả cầu ghi số chia hết cho $25$;<br>c) Lấy được quả cầu ghi số $12$ hoặc $14$.",
            modelAnswer: "a) Có $4$ quả cầu ghi số chia hết cho $3$ ($12; 21; 24; 30$) và $4$ quả cầu ghi số không chia hết cho $3$ ($14; 20; 25; 32$). Biến cố \"Lấy được quả cầu ghi số chia hết cho $3$\" và \"Lấy được quả cầu ghi số không chia hết cho $3$\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Xác suất cần tìm là $\\frac{1}{2}$.<br>" +
              "b) Biến cố \"Lấy được quả cầu ghi số chia hết cho $25$\" chính là \"Lấy được quả cầu ghi số $25$\". Mỗi quả cầu có khả năng được lấy như nhau; có $8$ biến cố đồng khả năng và luôn xảy ra duy nhất một biến cố, nên xác suất là $\\frac{1}{8}$.<br>" +
              "c) Xét bốn biến cố: \"Lấy được quả cầu ghi số $12$ hoặc $14$\"; \"… số $20$ hoặc $21$\"; \"… số $24$ hoặc $25$\"; \"… số $30$ hoặc $32$\". Bốn biến cố này đồng khả năng và luôn xảy ra duy nhất một biến cố, nên xác suất cần tìm là $\\frac{1}{4}$.",
            rubric: [
              { pts: 0.5, text: "a) Chỉ ra hai nhóm $4$ quả, xác suất $\\frac{1}{2}$." },
              { pts: 0.5, text: "b) Nhận ra chỉ có quả số $25$, xác suất $\\frac{1}{8}$." },
              { pts: 0.5, text: "c) Chia thành $4$ nhóm hai quả, xác suất $\\frac{1}{4}$." }
            ]
          }
        ]
      },

      // ======================= ĐỀ 4 – NÂNG CAO =======================
      {
        id: "d4", name: "Đề 4 – Nâng cao", advanced: true,
        mcq: [
          {
            id: "d4q1", level: "vua", source: "SGK tr.53 – Luyện tập 2",
            q: "Gieo đồng thời hai con xúc xắc. Xác suất của biến cố \"Tổng số chấm xuất hiện trên hai con xúc xắc nhỏ hơn $13$\" bằng",
            options: ["$0$", "$\\frac{1}{12}$", "$1$", "$\\frac{1}{2}$"],
            answer: 2,
            explain: "Tổng số chấm lớn nhất là $6 + 6 = 12 < 13$, nên đây là biến cố chắc chắn. Xác suất bằng $1$."
          },
          {
            id: "d4q2", level: "vua", source: "SGK Bài 30 – BT 8.4",
            q: "Mai và Việt mỗi người gieo một con xúc xắc. Xác suất của biến cố \"Tích số chấm xuất hiện trên hai con xúc xắc lớn hơn $36$\" bằng",
            options: ["$0$", "$\\frac{1}{36}$", "$1$", "$\\frac{1}{6}$"],
            answer: 0,
            explain: "Tích số chấm lớn nhất là $6 \\cdot 6 = 36$, không thể lớn hơn $36$. Đây là biến cố không thể, xác suất bằng $0$."
          },
          {
            id: "d4q3", level: "vua", source: "SBT Ôn tập chương VIII – câu 3",
            q: "Hai túi I và II, mỗi túi chứa năm tấm thẻ ghi các số $4; 5; 6; 7; 8$. Từ mỗi túi rút ngẫu nhiên một tấm thẻ. Xác suất của biến cố \"Tích hai số ghi trên hai tấm thẻ lớn hơn $15$\" bằng",
            options: ["$\\frac{1}{2}$", "$0{,}25$", "$0$", "$1$"],
            answer: 3,
            explain: "Mỗi thẻ ghi số ít nhất là $4$ nên tích hai số ít nhất là $4 \\cdot 4 = 16 > 15$. Đây là biến cố chắc chắn, xác suất bằng $1$."
          },
          {
            id: "d4q4", level: "kho", source: "mới",
            q: "Một hộp có $10$ tấm thẻ giống nhau ghi các số từ $1$ đến $10$. Rút ngẫu nhiên một tấm thẻ. Biến cố nào sau đây có xác suất bằng $\\frac{1}{2}$?",
            options: ["\"Rút được thẻ ghi số nguyên tố\"", "\"Rút được thẻ ghi số lẻ\"", "\"Rút được thẻ ghi số chia hết cho $3$\"", "\"Rút được thẻ ghi số lớn hơn $8$\""],
            answer: 1,
            explain: "Có $5$ thẻ số lẻ ($1; 3; 5; 7; 9$) và $5$ thẻ số chẵn, nên \"rút được số lẻ\" và \"rút được số chẵn\" đồng khả năng, mỗi biến cố có xác suất $\\frac{1}{2}$. Các biến cố khác: số nguyên tố có $4$ thẻ ($2; 3; 5; 7$), chia hết cho $3$ có $3$ thẻ, lớn hơn $8$ có $2$ thẻ – không chia $10$ thẻ thành hai nhóm bằng nhau được."
          },
          {
            id: "d4q5", level: "kho", source: "SBT tr.42 – Ví dụ 2e",
            q: "Một hộp có $15$ tấm thẻ giống nhau ghi các số từ $1$ đến $15$. Rút ngẫu nhiên một tấm thẻ. Xác suất rút được thẻ ghi số chia hết cho $5$ là",
            options: ["$\\frac{1}{3}$", "$\\frac{1}{5}$", "$\\frac{1}{15}$", "$\\frac{3}{5}$"],
            answer: 1,
            explain: "Các số chia hết cho $5$ là $5; 10; 15$ (ba thẻ). Chia $15$ thẻ thành năm nhóm ba thẻ, chẳng hạn $\\{5; 10; 15\\}$, $\\{1; 2; 3\\}$, $\\{4; 6; 7\\}$, $\\{8; 9; 11\\}$, $\\{12; 13; 14\\}$. Năm biến cố \"rút được thẻ thuộc nhóm …\" đồng khả năng, luôn xảy ra duy nhất một biến cố, nên xác suất là $\\frac{1}{5}$."
          },
          {
            id: "d4q6", level: "kho", source: "SBT tr.41 – Ví dụ 1",
            q: "Một vòng quay chia thành $8$ hình quạt có diện tích bằng nhau: $2$ hình quạt màu đỏ, $2$ màu xanh, $2$ màu vàng, $2$ màu trắng. Quay một lần. Xác suất để mũi tên dừng ở hình quạt màu đỏ hoặc màu xanh là",
            options: ["$\\frac{1}{4}$", "$\\frac{1}{8}$", "$\\frac{1}{2}$", "$\\frac{3}{4}$"],
            answer: 2,
            explain: "Phần đỏ và xanh gồm $4$ hình quạt, phần vàng và trắng gồm $4$ hình quạt, diện tích bằng nhau. Hai biến cố \"dừng ở đỏ hoặc xanh\" và \"dừng ở vàng hoặc trắng\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Xác suất là $\\frac{1}{2}$."
          },
          {
            id: "d4q7", level: "kho", source: "SBT Ôn tập chương VIII – câu 4",
            q: "Một thùng kín có $15$ quả bóng đỏ, $15$ quả bóng xanh và $15$ quả bóng vàng cùng kích thước. Lấy ngẫu nhiên một quả bóng. Xác suất lấy được quả bóng màu xanh là",
            options: ["$\\frac{1}{15}$", "$\\frac{1}{45}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$"],
            answer: 3,
            explain: "Số bóng ba màu bằng nhau nên ba biến cố \"lấy được bóng đỏ\", \"lấy được bóng xanh\", \"lấy được bóng vàng\" đồng khả năng và luôn xảy ra duy nhất một biến cố. Xác suất lấy được bóng xanh là $\\frac{1}{3}$."
          },
          {
            id: "d4q8", level: "kho", source: "mới",
            q: "Gieo một con xúc xắc cân đối. Khẳng định nào sau đây đúng?",
            options: ["Xác suất số chấm xuất hiện là số chẵn bằng $\\frac{1}{2}$", "Xác suất số chấm xuất hiện là số nguyên tố bằng $\\frac{1}{6}$", "Xác suất số chấm xuất hiện lớn hơn $6$ bằng $\\frac{1}{6}$", "Xác suất số chấm xuất hiện nhỏ hơn $7$ bằng $\\frac{6}{7}$"],
            answer: 0,
            explain: "Có $3$ mặt chẵn ($2; 4; 6$) và $3$ mặt lẻ, nên \"số chẵn\" và \"số lẻ\" đồng khả năng, xác suất $\\frac{1}{2}$: đúng. Các khẳng định còn lại sai: số nguyên tố ($2; 3; 5$) cũng có xác suất $\\frac{1}{2}$; \"lớn hơn $6$\" là biến cố không thể (xác suất $0$); \"nhỏ hơn $7$\" là biến cố chắc chắn (xác suất $1$)."
          },
          {
            id: "d4q9", level: "kho", source: "mới",
            q: "Khối 7 có $40$ học sinh đăng kí câu lạc bộ, chia đều vào $5$ câu lạc bộ. Chọn ngẫu nhiên một bạn trong $40$ bạn đó. Xác suất để bạn được chọn thuộc câu lạc bộ Cờ vua (một trong $5$ câu lạc bộ) là",
            options: ["$\\frac{1}{5}$", "$\\frac{1}{8}$", "$\\frac{1}{40}$", "$\\frac{1}{4}$"],
            answer: 0,
            explain: "Mỗi câu lạc bộ có $8$ bạn, số bạn các câu lạc bộ bằng nhau nên năm biến cố \"bạn được chọn thuộc câu lạc bộ thứ $1$ / … / thứ $5$\" đồng khả năng và luôn xảy ra duy nhất một biến cố. Xác suất là $\\frac{1}{5}$."
          },
          {
            id: "d4q10", level: "kho", source: "mới",
            q: "Một hộp có $20$ tấm thẻ giống nhau ghi các số từ $1$ đến $20$. Rút ngẫu nhiên một tấm thẻ. Xác suất rút được thẻ ghi số chia hết cho $4$ là",
            options: ["$\\frac{1}{5}$", "$\\frac{1}{4}$", "$\\frac{1}{20}$", "$\\frac{4}{5}$"],
            answer: 1,
            explain: "Có $5$ thẻ ghi số chia hết cho $4$: $4; 8; 12; 16; 20$. Chia $20$ thẻ thành bốn nhóm, mỗi nhóm $5$ thẻ, trong đó một nhóm là $\\{4; 8; 12; 16; 20\\}$. Bốn biến cố \"rút được thẻ thuộc nhóm …\" đồng khả năng, luôn xảy ra duy nhất một biến cố, nên xác suất là $\\frac{1}{4}$."
          }
        ],
        essay: [
          {
            id: "d4e1", level: "kho", source: "SBT Bài 30 – BT 8.6", maxPoints: 1.5,
            q: "Ba bạn Hà, Khánh, Long mỗi người gieo một con xúc xắc.<br>a) Tính xác suất của biến cố \"Tổng số chấm xuất hiện trên ba con xúc xắc lớn hơn $2$\".<br>b) Tính xác suất của biến cố \"Tích số chấm xuất hiện trên ba con xúc xắc lớn hơn $216$\".<br>c) Biến cố \"Số chấm xuất hiện trên cả ba con xúc xắc đều là $6$\" thuộc loại biến cố nào? Xác suất của nó nằm trong khoảng nào?",
            modelAnswer: "a) Mỗi con xúc xắc có ít nhất $1$ chấm nên tổng số chấm ít nhất là $1 + 1 + 1 = 3 > 2$. Đây là biến cố chắc chắn, xác suất bằng $1$.<br>" +
              "b) Mỗi con xúc xắc có nhiều nhất $6$ chấm nên tích số chấm nhiều nhất là $6 \\cdot 6 \\cdot 6 = 216$, không thể lớn hơn $216$. Đây là biến cố không thể, xác suất bằng $0$.<br>" +
              "c) Biến cố này có thể xảy ra (khi cả ba bạn đều gieo được mặt $6$ chấm) nhưng không chắc chắn xảy ra, nên là biến cố ngẫu nhiên. Xác suất của nó lớn hơn $0$ và nhỏ hơn $1$.",
            rubric: [
              { pts: 0.5, text: "a) Lập luận tổng ít nhất là $3$, biến cố chắc chắn, xác suất $1$." },
              { pts: 0.5, text: "b) Lập luận tích nhiều nhất là $216$, biến cố không thể, xác suất $0$." },
              { pts: 0.5, text: "c) Nêu đúng biến cố ngẫu nhiên, xác suất lớn hơn $0$ và nhỏ hơn $1$." }
            ]
          },
          {
            id: "d4e2", level: "kho", source: "SBT tr.42 – Ví dụ 2 (nâng cao)", maxPoints: 1.5,
            q: "Một hộp có $12$ tấm thẻ giống nhau ghi các số từ $1$ đến $12$. Rút ngẫu nhiên một tấm thẻ. Tính xác suất để:<br>a) Rút được thẻ ghi số chẵn;<br>b) Rút được thẻ ghi số chia hết cho $3$;<br>c) Rút được thẻ ghi số $5$ hoặc số $7$.",
            modelAnswer: "Do rút ngẫu nhiên nên mỗi thẻ có khả năng được rút như nhau.<br>" +
              "a) Có $6$ thẻ số chẵn ($2; 4; 6; 8; 10; 12$) và $6$ thẻ số lẻ. Biến cố \"Rút được thẻ số chẵn\" và \"Rút được thẻ số lẻ\" đồng khả năng, luôn xảy ra duy nhất một biến cố. Xác suất là $\\frac{1}{2}$.<br>" +
              "b) Các số chia hết cho $3$ là $3; 6; 9; 12$ ($4$ thẻ). Chia $12$ thẻ thành ba nhóm bốn thẻ: $\\{3; 6; 9; 12\\}$, $\\{1; 2; 4; 5\\}$, $\\{7; 8; 10; 11\\}$. Ba biến cố \"rút được thẻ thuộc nhóm …\" đồng khả năng và luôn xảy ra duy nhất một biến cố. Xác suất là $\\frac{1}{3}$.<br>" +
              "c) Chia $12$ thẻ thành sáu nhóm hai thẻ: $\\{5; 7\\}$, $\\{1; 2\\}$, $\\{3; 4\\}$, $\\{6; 8\\}$, $\\{9; 10\\}$, $\\{11; 12\\}$. Sáu biến cố \"rút được thẻ thuộc nhóm …\" đồng khả năng và luôn xảy ra duy nhất một biến cố. Xác suất rút được thẻ số $5$ hoặc $7$ là $\\frac{1}{6}$.",
            rubric: [
              { pts: 0.5, text: "a) Hai nhóm chẵn/lẻ $6$ thẻ, xác suất $\\frac{1}{2}$." },
              { pts: 0.5, text: "b) Chia đúng ba nhóm bốn thẻ, xác suất $\\frac{1}{3}$." },
              { pts: 0.5, text: "c) Chia đúng sáu nhóm hai thẻ, xác suất $\\frac{1}{6}$." }
            ]
          }
        ]
      }
    ]
  });
})();
