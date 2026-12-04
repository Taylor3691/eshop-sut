# Prompt Codex 03 – Rà case, nhập audit và tổng hợp Excel

Bạn là Codex Agent hỗ trợ Step 03 của HW06-AI. Đọc [hướng dẫn Step 03](../steps/03-audit-extension.md), đề §6.2–3, bản generated, coverage và log AI của từng API. Giữ nguyên bản AI ban đầu.

Áp dụng [quy tắc chạy, checklist và commit](00-run-all.md).

1. Tạo `hw06-work/audit/AI-<A|B|C>-review.md`. Rà từng ID, ghi vị trí bản gốc, verdict sơ bộ `VALID / INVALID / INCOMPLETE`, lý do/nguồn và bản sửa đề xuất. Ghi riêng verdict, lý do và sửa đổi thực tế của sinh viên khi có.
2. Tạo hoặc cập nhật `hw06-work/cases/AI-<A|B|C>-human-extension.md` với các case thực sự do sinh viên tự viết. Kiểm tra nguồn, trùng lặp, mục tiêu ≥5/API và lý do AI bỏ sót từng case. Khi thiếu, ghi số đã xác minh và phần còn chờ. Case bổ sung do AI tạo phải giữ nhãn AI.
3. Tạo hoặc cập nhật `hw06-work/cases/test-cases.xlsx` với case có oracle đủ rõ, summary, ID, nguồn AI/human, trạng thái audit, expected, actual, evidence và issue. Dùng trạng thái nháp kỹ thuật cho phần còn thiếu audit/extension bắt buộc. Chuyển phần đủ oracle sang Step 04 để chạy kỹ thuật. Lưu tương tác AI.
4. Cập nhật checklist và commit phần audit/extend theo từng API. Rà lại Excel khi nhận được đầu vào mới và xác định case cần chạy lại.

**Nghiệm thu.** Audit chính thức có kết luận, lý do và bản sửa từ sinh viên cho từng case cần xử lý. Extend có ≥5 case do sinh viên tự viết/API kèm lý do AI bỏ sót. Excel khớp nguồn và phân biệt rõ phần kỹ thuật đã làm với hai yêu cầu còn thiếu.
