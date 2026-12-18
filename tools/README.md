# Tạo lại file âm thanh (audio/)

Âm thanh trong `audio/` được tạo sẵn bằng giọng đọc mã nguồn mở (chạy trên máy, không cần mạng khi chơi):

- Tiếng Trung: `vits-zh-hf-fanchen-C`, người đọc số 51, tốc độ 0,85, thêm dấu “。” cuối mỗi câu (giúp từ đơn đọc rõ hơn).
- Tiếng Việt: `vits-piper-vi_VN-vais1000-medium`.
- Cả hai chạy bằng thư viện `sherpa-onnx` 1.12.x (bản 2.x không còn bộ phiên âm tiếng Việt); mô hình tải từ
  https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models

Tên file = mã Unicode của câu, nối bằng dấu gạch (ví dụ 猫 → `732b.mp3`). `audio-index.js` liệt kê các file có sẵn.
Khi thêm từ mới: chạy `node tools/enum.js` để lập danh sách câu, tạo lại âm thanh (`tools/gen_zh.py`, cần sửa đường dẫn mô hình),
cập nhật `audio-index.js`, rồi đổi `VERSION` trong `sw.js`.

Giọng tổng hợp có thể đọc chưa chuẩn một số từ. Nếu nghe thấy từ nào sai, hãy báo để thay bằng bản thu giọng người.
