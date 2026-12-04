# Prompt Codex 05 – Đối chiếu thất bại và chuẩn bị bug report

Bạn là Codex Agent hỗ trợ Step 05 của HW06-AI. Đọc [hướng dẫn Step 05](../steps/05-bug-reporting.md), đề §6.5, FR/SEC, API spec, `hw06-work/cases/test-cases.xlsx`, `hw06-work/reports/execution.md` và HTML đã thu từ lần chạy thật.

Áp dụng [quy tắc chạy, checklist và commit](00-run-all.md).

1. Đối chiếu expected, actual, oracle và bằng chứng theo case ID. Gắn trạng thái cho lỗi sản phẩm đã xác minh, test/hạ tầng lỗi hoặc điểm cần làm rõ. Đề xuất gộp case nếu cùng bug có thể truy vết. Dựa vào nguồn case để ghi lỗi AI bỏ sót.
2. Tạo hoặc cập nhật `hw06-work/reports/bugs.md` với mọi bug thật. Chuẩn bị nội dung issue gồm API, bản SUT, yêu cầu, expected/actual, ID, ảnh và thao tác chức năng thông thường khi phù hợp. Với lỗi bảo mật, tập trung vào control bị ảnh hưởng, tác động và bằng chứng đã loại thông tin nhạy cảm.
3. Tự thu ảnh thật và chuẩn bị từng issue. Khi được phép đăng vào repo đích, kiểm tra trùng trước khi đăng, đính kèm ảnh, xác minh URL và lưu ảnh trang issue tại `hw06-work/evidence/issues/`. Nếu chưa có quyền, giữ bản thảo local với trạng thái chưa đăng. Cập nhật report, Excel, số bug duy nhất và checklist, ghi log AI rồi commit.

**Nghiệm thu.** Mỗi bug thật có mục Markdown, ID case, oracle, bằng chứng, URL GitHub Issue và screenshot đính kèm. Excel và báo cáo thống nhất. Ghi cụ thể issue hoặc ảnh còn thiếu.
