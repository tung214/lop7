# Định dạng file nội dung

Mỗi đơn vị (bài học / luyện tập chung / ôn tập chương) là một file `.js`, gọi `registerLesson({...})`.
Thêm file mới thì khai báo id trong `content/toc.js` (danh sách file được nạp) và đổi `ready: true`.

## Thư mục
- **Mỗi chương một thư mục con** `content/c<chương>/`, ví dụ `content/c1/c1-b01.js`, `content/c2/c2-b05.js`.
  Trong `toc.js`, chương đó khai báo `dir: "c2"` → app nạp `content/c2/<id>.js` (không có `dir` thì nạp `content/<id>.js`).

## Id
- Bài học: `c1-b01`, `c1-b02`, … (`c<chương>-b<số bài 2 chữ số>`)
- Luyện tập chung: `c1-lt1`, `c1-lt2`, …
- Ôn tập / bài tập cuối chương: `c1-on`

## Cấu trúc

```js
registerLesson({
  id: "c1-b01",
  chapter: 1,
  kind: "lesson",                 // "lesson" | "review"
  title: "Bài 1. Tập hợp các số hữu tỉ",
  sgkPages: [5, 9],               // trang SGK (số in trên sách)
  sbtPages: [5, 8],               // trang Sách bài tập (số in trên sách)
  objectives: ["Nhận biết số hữu tỉ", "..."],

  // Lý thuyết (kind "review": có thể chỉ là tóm tắt ngắn các ý chính của các bài liên quan)
  theory: [
    { heading: "1. Số hữu tỉ", html: "Số hữu tỉ là số viết được dưới dạng phân số $\\frac{a}{b}$ với $a, b \\in \\mathbb{Z}, b \\ne 0$." }
  ],
  skills: [ "Muốn so sánh hai số hữu tỉ ta …" ],          // mẹo / kĩ năng giải toán
  examples: [ { q: "So sánh $-0{,}75$ và $\\frac{-4}{5}$.", solution: "…" } ],

  sets: [
    { id: "d1", name: "Đề 1",
      mcq: [
        { id: "d1q1", level: "de", source: "mới",
          q: "Số nào sau đây là số hữu tỉ âm?",
          options: ["$\\frac{3}{4}$", "$0$", "$-\\frac{2}{5}$", "$\\frac{-3}{-7}$"],
          answer: 2,                                     // chỉ số 0..3 của đáp án đúng
          explain: "$-\\frac{2}{5} < 0$. Còn $\\frac{-3}{-7} = \\frac{3}{7} > 0$." }
      ],
      essay: [
        { id: "d1e1", level: "vua", source: "SBT Bài 1 – BT 1.10", maxPoints: 3,
          q: "…",
          modelAnswer: "…",                              // lời giải mẫu đầy đủ, từng bước
          rubric: [ { pts: 1, text: "…" }, { pts: 2, text: "…" } ] }   // tổng pts = maxPoints
      ] },
    { id: "d2", name: "Đề 2", mcq: [...], essay: [...] },
    { id: "d3", name: "Đề 3", mcq: [...], essay: [...] },
    { id: "d4", name: "Đề 4 – Nâng cao", advanced: true, mcq: [...], essay: [...] }   // chỉ kind "lesson"
  ]
});
```

## Quy tắc
- **Thang điểm 10**: trắc nghiệm 7 điểm (chia đều), tự luận 3 điểm → **tổng `maxPoints` các câu tự luận trong 1 đề = 3**.
- Mỗi đề bài học: 8–10 câu trắc nghiệm, 1–2 câu tự luận. Đề ôn tập (`review`): 10–12 câu trắc nghiệm, 2 câu tự luận.
- `level`: `"de"` | `"vua"` | `"kho"`. **Câu trong đề sắp xếp từ dễ đến khó**; app giữ nguyên thứ tự câu, chỉ xáo thứ tự đáp án A/B/C/D.
- Đúng 4 phương án, không trùng nhau; không dùng "Cả A, B, C đều đúng" (vì đáp án bị xáo).
- `source`: `"SGK Bài 1 – BT 1.3"`, `"SGK tr.8 – Luyện tập 2"`, `"SBT Bài 1 – BT 1.12"`, `"SBT Ôn tập chương I – câu 3"`, hoặc `"mới"`.
- Công thức toán dùng KaTeX trong `$...$` (`$$...$$` để xuống dòng riêng). Trong chuỗi JS **phải gấp đôi dấu `\`** (`"\\frac{1}{2}"`). Số thập phân viết kiểu Việt Nam: `$0{,}75$`.
- Được dùng HTML đơn giản (`<b>`, `<br>`, `<ul><li>`, `<table>`) và SVG nội tuyến cho hình vẽ.
- Id câu hỏi không trùng trong cùng một file.

## Đề thi (kind `"exam"`, ví dụ ôn thi TIMO)
File trong `content/timo/`, id `timo-vl1` … `timo-vl7` (Vòng loại), `timo-qg1` … `timo-qg7` (Vòng quốc gia). Mỗi file **một đề** (một set `d1`).
Khác bài học: không xáo thứ tự A–D (giữ như đề gốc), câu giữ nguyên thứ tự đề gốc, có đồng hồ đếm ngược, tính điểm theo thang của đề.

```js
registerLesson({
  id: "timo-vl1", chapter: 100, kind: "exam",
  title: "TIMO Vòng loại – Đề số 1",
  exam: { round: "Vòng loại TIMO", minutes: 60, points: 4, count: 25 },   // Vòng quốc gia: minutes 90
  source: "Bộ đề ôn thi TIMO Khối 7 (FERMAT) – đề tr.5–8, lời giải tr.55–60",
  theory: [ { heading: "Thể lệ", html: "25 câu · 60 phút · …" } ],          // đoạn giới thiệu ngắn (không bắt buộc)
  sets: [{ id: "d1", name: "Đề số 1",
    mcq: [   // Vòng loại: trắc nghiệm
      { id: "q1", topic: "logic", level: "de", source: "TIMO VL Đề 1 – câu 1",
        q: "Có bao nhiêu số nguyên tố có 2 chữ số mà có chứa chữ số 3?<span class=\"en\">How many 2-digit prime numbers containing digit 3 are there?</span>",
        options: ["$7$", "$8$", "$9$", "$6$"], answer: 1,
        explain: "Lời giải chi tiết …" } ],
    fill: [  // Vòng quốc gia: điền đáp án, chấm tự động
      { id: "q1", topic: "logic", level: "vua", source: "TIMO VQG Đề 1 – câu 1",
        q: "…", answers: ["40"],          // các cách viết được chấp nhận; số/phân số/thập phân so theo GIÁ TRỊ (3/4 = 0,75)
        shown: "$40$",                    // (tuỳ chọn) cách hiển thị đáp án, có thể dùng KaTeX
        unit: "chiếc",                    // (tuỳ chọn) đơn vị hiện sau ô nhập
        explain: "Lời giải chi tiết …" } ]
  }]
});
```
- `topic`: `logic` (Tư duy logic) · `algebra` (Số học/Đại số) · `number` (Lý thuyết số) · `geometry` (Hình học) · `combi` (Tổ hợp).
- Đáp án dạng biểu thức (vd phân tích nhân tử) so theo chuỗi sau khi bỏ dấu cách → liệt kê đủ các cách viết, ví dụ `["(x+8)(x-13)", "(x-13)(x+8)"]`. Phụ huynh vẫn bấm "Tính là đúng" được nếu máy chấm sót.
- Hình minh hoạ: ảnh PNG trong `content/timo/img/`, chèn `<img class="fig" src="content/timo/img/vl1-q03.png" alt="Hình câu 3">` (đường dẫn tính từ `index.html`; validator báo nếu thiếu file).

Kiểm tra: `node tools/validate.js` (quét cả các thư mục chương; báo lỗi định dạng, đáp án, công thức KaTeX hỏng, bài `ready` mà thiếu file).
