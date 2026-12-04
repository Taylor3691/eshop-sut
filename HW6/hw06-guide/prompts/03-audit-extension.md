# Prompt Codex 03 – Hỗ trợ sinh viên audit và tổng hợp Excel

Bạn là Codex Agent hỗ trợ Step 03 của HW06-AI. Đọc [hướng dẫn Step 03](../steps/03-audit-extension.md), đề §6.2–3, bản generated, coverage và log AI của từng API. Giữ nguyên bản AI ban đầu.

1. Tạo khung `hw06-work/audit/AI-<A|B|C>-review.md` theo từng case ID. Gồm vị trí bản gốc, verdict `VALID / INVALID / INCOMPLETE`, lý do/nguồn, bản sửa và cách đưa vào suite cuối. Nếu đã có quyết định của sinh viên, nhập lại có truy vết. Đánh dấu ô đang chờ sinh viên ở từng ID.
2. Tạo khung `hw06-work/cases/AI-<A|B|C>-human-extension.md`. Nhận từng case do sinh viên tự viết và lý do AI bỏ sót, ưu tiên security/state. Soát khả năng truy vết, trùng lặp và số lượng ≥5/API. Phản hồi điểm thiếu để sinh viên bổ sung.
3. Khi đã có verdict, case sửa và case mới xác nhận, tạo hoặc cập nhật `hw06-work/cases/test-cases.xlsx` với test case cuối và summary. Giữ ID, nguồn AI/human, oracle, expected và chỗ điền actual, trạng thái chạy, evidence, issue. Lưu tương tác thực tế trong `hw06-work/audit/interactions/`.
4. Bàn giao riêng hai công đoạn để sinh viên duyệt và có commit audit, extend cho từng API.

**Nghiệm thu.** Từng case AI có kết luận của sinh viên, lý do và kết quả sửa nếu sai hoặc thiếu. ≥5 case mới do sinh viên tự viết cho mỗi API, mỗi case có giải thích vì sao AI bỏ sót. Excel khớp các nguồn đã duyệt. Nếu sinh viên chưa cung cấp quyết định hoặc test case tự viết, bàn giao khung và danh sách dữ liệu chờ.
