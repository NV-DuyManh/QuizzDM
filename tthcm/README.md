# TN-TTHCM — Trắc nghiệm Tư tưởng Hồ Chí Minh

Trang ôn tập **90 câu trắc nghiệm** môn **Tư tưởng Hồ Chí Minh**, bao quát đầy đủ **6 chương** (15 câu/chương) từ **Bộ hỏi đáp môn Tư tưởng Hồ Chí Minh**.

Đáp án được lấy chuẩn xác theo các phương án đánh dấu `*` trong bộ tài liệu gốc; mỗi câu đều kèm phần giải thích ngắn gọn và mẹo ghi nhớ nhanh bằng tiếng Việt. Phần câu hỏi trả lời ngắn và tự luận không đưa vào giao diện thi trắc nghiệm.

## Cấu trúc bộ đề (90 câu)
- **Chương 1 (Câu 1–15):** Khái niệm, đối tượng, phương pháp nghiên cứu và ý nghĩa học tập Tư tưởng Hồ Chí Minh.
- **Chương 2 (Câu 16–30):** Cơ sở, quá trình hình thành và phát triển Tư tưởng Hồ Chí Minh.
- **Chương 3 (Câu 31–45):** Tư tưởng Hồ Chí Minh về độc lập dân tộc và chủ nghĩa xã hội.
- **Chương 4 (Câu 46–60):** Tư tưởng Hồ Chí Minh về Đảng Cộng sản Việt Nam và Nhà nước của nhân dân, do nhân dân, vì nhân dân.
- **Chương 5 (Câu 61–75):** Tư tưởng Hồ Chí Minh về đại đoàn kết toàn dân tộc và đoàn kết quốc tế.
- **Chương 6 (Câu 76–90):** Tư tưởng Hồ Chí Minh về văn hóa, đạo đức, con người.

## Sử dụng
Mở `index.html` trực tiếp bằng trình duyệt web hoặc qua Live Server (không cần backend hay thư viện ngoài). `questions.js` chứa dữ liệu 90 câu hỏi và `index.html` có sẵn bản dự phòng `window.quizData` đồng bộ.

- **Chế độ Luyện tập:** Chấm điểm tức thì, hiện đáp án đúng/sai, giải thích và mẹo ghi nhớ.
- **Chế độ Thi thử 60 phút:** Xáo trộn 90 câu hỏi, ẩn đáp án đến khi nộp bài hoặc hết giờ.
- **Kho Ôn tập:** Đánh dấu câu chưa thuộc ("Không biết") hoặc lưu lại sau khi làm bài để ôn tập riêng.
- **Tìm kiếm & Điều hướng:** Lọc nhanh câu hỏi theo từ khóa, lưới 90 ô chuyển câu trực tiếp.
- **Tiện ích khác:** Chế độ Sáng/Tối, âm thanh phản hồi, lịch sử điểm, sao lưu và khôi phục dữ liệu JSON.

## Dữ liệu lưu trữ độc lập
Trang sử dụng các khóa `localStorage` riêng cho môn Tư tưởng Hồ Chí Minh:
- `tthcm_history`, `tthcm_review`, `tthcm_dark`, `tthcm_sound`.
- File sao lưu JSON có định danh `tthcm_quiz_backup` (`tthcm_quiz_backup_YYYY-MM-DD.json`).

## Nhánh Git & Tài liệu
- Nhánh Git: `TN-KTCT2` (kèm thanh chuyển qua lại trực tiếp với môn KTCT tại `../index.html`)
- Bảng đáp án & giải thích chi tiết: [ANSWERS.md](ANSWERS.md)
