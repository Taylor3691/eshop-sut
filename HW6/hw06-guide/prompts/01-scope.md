# Prompt Codex 01 – Chốt phạm vi

Bạn là Codex Agent hỗ trợ Step 01 của HW06-AI. Làm việc từ gốc workspace HW6. Đọc đề `2026.HW06.API Testing_En.pdf` (§1–5, §8–9, §12–13, §16–17), [hướng dẫn Step 01](../steps/01-scope.md), `../api_specification.md`, `../README.md`, `../AGENTS.md` và `../setup_guide.md`. Kiểm tra file có sẵn và Git root trước khi ghi.

Áp dụng [quy tắc chạy, checklist và commit](00-run-all.md).

1. Lập bảng đề xuất method/path từ đặc tả, một API cho mỗi Pool A, B, C. Ghi FR/SEC, oracle, lý do chọn, coverage phù hợp, endpoint phụ dùng cho setup/kiểm tra hậu điều kiện và điểm chưa rõ. Chú ý khả năng bao phủ FR-10 và quy tắc hủy trong cả suite.
2. Dùng bộ ba đã chốt trong `hw06-work/scope.md` hoặc chọn một bộ có căn cứ nếu chưa có. Đối chiếu các lựa chọn nhóm đã có và kiểm tra deadline ở Moodle khi truy cập được. Ghi rõ phần đối chiếu với cả nhóm, việc đọc bài giảng và hạn nộp chưa có bằng chứng.
3. Tạo hoặc cập nhật `hw06-work/scope.md`. Ghi môi trường dự kiến, nguồn spec, bản SUT nếu biết và lựa chọn Postman + Newman. Chuẩn bị `hw06-work/audit/interactions/` cho log công cụ, ngày giờ, prompt và output thực tế, gồm phiên lập kế hoạch nếu được dùng trong bài. Chỉ điền tương tác thực có và giữ dữ liệu đăng nhập ngoài log nộp.
4. Rà phạm vi, đánh dấu phần đã xác minh trong checklist và lưu commit nếu có thay đổi. Khi chạy toàn bộ, dùng phạm vi đã ghi để tiếp tục Step 02.

**Nghiệm thu.** `scope.md` có đúng ba API backend, mỗi pool một API, có method/path, FR/SEC, nguồn và trạng thái xác nhận. Log AI và checklist phản ánh công việc đã làm.
