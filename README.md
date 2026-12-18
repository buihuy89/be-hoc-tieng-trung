# Bé học tiếng Trung – bản MVP

Trò chơi học tiếng Trung cho bé 5 tuổi: từ vựng có hình, giọng đọc, ghép câu, bài kiểm tra cuối chặng và ôn tập.

## Chơi
Mở trang GitHub Pages của kho này. Trên iPad/iPhone dùng Safari, bấm **Chia sẻ → Thêm vào Màn hình chính**; trên Android/Chrome chọn **Cài đặt ứng dụng**.
Sau lần mở đầu tiên game chạy được cả khi không có mạng. Tiến độ học lưu trong trình duyệt của máy đó.

## Các file
| File | Nội dung |
|---|---|
| `index.html` | Khung trang + giao diện (CSS) |
| `app.js` | Logic: màn hình, giọng đọc, ghép từ, kiểm tra, ôn tập, lưu tiến độ |
| `data.js` | **Toàn bộ từ vựng** – thêm từ / chủ đề ở đây |
| `images.js` | Hình Twemoji (CC-BY 4.0) đóng gói sẵn |
| `audio/`, `audio-index.js` | Âm thanh thu sẵn từng từ, cụm từ, câu (xem `tools/README.md`) |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Để cài như app và chạy offline |

Mở `index.html` trực tiếp trong trình duyệt cũng chơi được (khi đó tiến độ lưu trong trình duyệt).

## Thêm từ mới
1. Trong `data.js`, thêm một dòng vào chặng mong muốn, ví dụ:
   `{ id: "gongji", zh: "公鸡", py: "gōngjī", vi: "con gà trống", vb: "gà trống", en: "rooster", img: "1f413", cl: "只", a: "大", h: "漂亮", v: "唱歌" }`
2. `img` là mã Twemoji của emoji (tra trên https://github.com/jdecked/twemoji, thư mục `assets/svg`).
   Sau đó cần cập nhật `images.js` (nhờ Claude chạy lại bước tải hình).
3. Cụm từ (cấp 1) và câu ngắn (cấp 2) được tự tạo từ `cl`, `a`, `h`, `v`; muốn tự viết thì dùng `p` và `s`.

## Luật chơi
- Mở thẻ từ = đã học. Học hết chặng → mở bài kiểm tra (10 câu, nghe chọn hình + nhìn hình chọn chữ).
- Đúng ≥ 80% → 3 sao, qua chặng, mở chặng tiếp. ≥ 60% → 2 sao. Còn lại 1 sao.
- Ôn tập ngắt quãng: đúng thì ôn lại sau 1 → 2 → 4 → 7 → 14 ngày; sai thì vào danh sách “Ôn lại” ngay.

Khi sửa game, nhớ đổi `VERSION` trong `sw.js` để máy tải bản mới.
