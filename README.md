# IELTS Reading Test Lab

Ứng dụng luyện thi IELTS Academic Reading (trích nguyên văn Test 1–3 từ *IELTS Reading (Academic) Actual Tests 2021*, 9 passages, 120 câu hỏi) kèm chấm điểm chi tiết, quy đổi Band Score, thống kê dạng bài thường sai, gợi ý kĩ năng cải thiện và lưu tên người test + điểm số.

## Tính năng
- Làm **Full Test (60 phút)** hoặc luyện từng **Passage (20 phút)**.
- Chia đôi màn hình đọc/làm bài, kéo thay đổi độ rộng, tăng/giảm cỡ chữ, **highlight đoạn văn**.
- Chấm điểm chi tiết, quy đổi **Band IELTS Academic Reading (0.0–9.0)**, giải thích tiếng Việt.
- Thống kê dạng bài hay sai, biểu đồ xu hướng Band Score, so sánh Passage 1/2/3, **bảng điểm theo người test**.
- Nhập/xuất đề JSON và backup lịch sử làm bài.

## Chạy local (lưu điểm trên `scores.json`)
```bash
node server.js
# Mở http://localhost:6868
```

## Deploy tĩnh (GitHub Pages)
Khi deploy lên GitHub Pages, ứng dụng chạy trực tiếp trên trình duyệt và tự động lưu tên người test, điểm số, bản nháp và lịch sử bằng `localStorage`.
