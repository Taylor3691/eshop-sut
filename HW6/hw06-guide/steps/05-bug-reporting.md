# Step 05 – Xác nhận và báo cáo lỗi

[Tiến độ](../README.md) · [Lộ trình](../ROADMAP.md) · [Prompt 05](../prompts/05-bug-reporting.md)

**Mục tiêu.** Ghi nhận mọi bug thật, kể cả lỗi phát hiện từ case sinh viên tự thêm hoặc góc kiểm thử AI bỏ sót.

**Phụ thuộc.** Step 04. Dùng Excel, HTML, log chạy và FR/SEC liên quan.

## Thực hiện

1. Phân loại từng thất bại dựa vào expected, actual và nguồn oracle. Kiểm tra khả năng sai test data, sai assertion, lỗi môi trường hoặc điểm đặc tả chưa rõ trước khi kết luận.
2. Gộp các biểu hiện của cùng bug khi có căn cứ, giữ đầy đủ ID case liên quan. Mỗi mục có tiêu đề, deployment/bản SUT, API và yêu cầu, precondition, expected, actual, bằng chứng, và thao tác chức năng thông thường để QA đối chiếu khi phù hợp. Với lỗi bảo mật, mô tả control bị ảnh hưởng, tác động và bằng chứng đã loại thông tin nhạy cảm.
3. Agent thu ảnh thật và đăng mỗi lỗi đã xác minh khi được phép trên repo đích. Kiểm tra trùng, đính kèm screenshot, xác minh URL và lưu ảnh trang issue. Khi thiếu quyền, giữ bản thảo local và đánh dấu chưa đăng. [Quy tắc chạy](../prompts/00-run-all.md).
4. Đồng bộ số bug đã xác minh với Excel và báo cáo chạy. Gắn nhãn nguồn phát hiện theo thực tế, đặc biệt các lỗi AI bỏ sót. Cập nhật checklist và commit phần báo cáo lỗi.

## Kết quả mong đợi

`hw06-work/reports/bugs.md`, ảnh thật trong `hw06-work/evidence/issues/`, GitHub Issues có ảnh đính kèm và cập nhật cột issue trong `hw06-work/cases/test-cases.xlsx`.

## Checklist

- [ ] Đã phân loại thất bại và viện dẫn oracle khi xác nhận bug.
- [ ] Mọi bug thật, kể cả bug AI bỏ sót, có trong Markdown và GitHub Issues.
- [ ] Mỗi issue có screenshot đính kèm, URL dùng được và ảnh lưu trong bộ bằng chứng.
- [ ] Số bug theo ID duy nhất khớp giữa các tài liệu.
