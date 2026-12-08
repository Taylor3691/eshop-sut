# AI Critique – HW04

Trong HW04, Codex sinh gần như toàn bộ code Playwright, còn tôi ra đề, chạy test và quyết định giữ hay sửa. Có ba điểm đáng nói.

Thứ nhất, AI viết nhanh nhưng không tự đặt ranh giới. Ngay prompt thứ hai, Codex sửa thẳng `backend/database.js` để dùng chung mảng seed. Code gọn hơn, nhưng test đã thay đổi chính hệ thống đang kiểm thử. AI tối ưu cho "code đẹp", không cho "kiểm thử đúng".

Thứ hai, AI lặp lại cùng một lỗi ở cả ba tính năng: expected dạng văn xuôi bị chép thành cờ `true/false` hoặc câu thông báo tự bịa. Mỗi tính năng chạy trong phiên mới nên bài học từ FR-05 không sang được FR-11, FR-16. Muốn AI nhất quán, người dùng phải tự mang quy ước theo.

Thứ ba, AI review tốt ở mức một file nhưng yếu ở mức dự án. Codex tự chứng minh được regex báo cáo khớp nhầm `1/2`, nhưng bỏ sót việc spec FR-11 bỏ qua fixture dùng chung, đặt locale riêng làm định dạng tiền ở hai tính năng lệch nhau, hay rẽ nhánh theo ID test. Những lỗi này chỉ thấy khi đặt các file cạnh nhau.

Tôi cũng sai: tôi yêu cầu đổi status API sang assertion cứng, rồi WebKit trả 304 do cache làm test fail. AI đọc trace và sửa đúng.

Điểm mạnh rõ nhất là phân loại lỗi. Ở cả ba tính năng, AI không lần nào sửa expected để test pass và luôn chỉ ra dòng code gây lỗi. Kết luận: AI thay được phần gõ code, chưa thay được phán đoán về phạm vi, tính nhất quán và việc chạy thật trên nhiều trình duyệt.
