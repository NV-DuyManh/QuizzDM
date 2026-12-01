# TN-KTCT2 — Kinh tế chính trị Mác – Lênin & Tư tưởng Hồ Chí Minh

Website trắc nghiệm gồm hai môn độc lập trên nhánh **`TN-KTCT2`**, có thanh chuyển đổi qua lại trực tiếp giữa hai môn:

| Môn | Trang | Bộ đề | Số câu |
| --- | ----- | ----- | ------ |
| Kinh tế chính trị Mác – Lênin (KTCT) | [Trang mặc định](index.html) | POS 151 (2026–2027) | 80 |
| Tư tưởng Hồ Chí Minh (TTHCM) | [Trang TTHCM](tthcm/index.html) | Chương 1 – Chương 6 | 90 |

Bấm **KTCT** hoặc **TTHCM** trên thanh chọn môn để chuyển qua lại giữa hai môn. Khi đang thi thử, chuyển sang môn khác sẽ yêu cầu xác nhận vì bài chưa nộp sẽ kết thúc; có thể Ctrl/Cmd-click để mở môn kia ở tab mới.

## Dữ liệu lưu trữ độc lập

- **KTCT** dùng `ktct2_history`, `ktct2_review_v3`, `ktct2_dark`, `ktct2_sound`; bản sao lưu có định danh `ktct2_quiz_backup`. Trang vẫn hỗ trợ khôi phục danh sách ôn tập từ bản 70 và 77 câu.
- **TTHCM** dùng `tthcm_history`, `tthcm_review`, `tthcm_dark`, `tthcm_sound`; bản sao lưu có định danh `tthcm_quiz_backup`.
- Lịch sử điểm, câu ôn tập, giao diện sáng/tối và âm thanh của từng môn được lưu tách biệt, không ghi đè lẫn nhau.

## Sử dụng & Triển khai

Mở `index.html` trực tiếp bằng trình duyệt hoặc qua Live Server / máy chủ tĩnh tại thư mục gốc (tương thích GitHub Pages).

- Bảng đáp án: [KTCT](ANSWERS.md), [TTHCM](tthcm/ANSWERS.md).
- Chi tiết môn TTHCM: [tthcm/README.md](tthcm/README.md).
