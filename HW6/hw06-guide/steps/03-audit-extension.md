# Step 03 – Audit, mở rộng test case và tổng hợp Excel

[Tiến độ](../README.md) · [Lộ trình](../ROADMAP.md) · [Prompt 03](../prompts/03-audit-extension.md)

**Mục tiêu.** Agent rà và chuẩn bị bộ kiểm thử kỹ thuật. Bộ case cuối phản ánh audit và case bổ sung của sinh viên theo đề.

**Phụ thuộc.** Step 02. Đọc bản generated, coverage, log AI, FR/SEC, API spec và bài giảng.

## Thực hiện

1. Agent rà từng ID, giữ bản gốc và ghi verdict sơ bộ `VALID`, `INVALID` hoặc `INCOMPLETE` cùng lý do, nguồn và bản sửa đề xuất. Đối chiếu oracle, precondition, role, sequence, response schema và tính trùng.
2. Nhập riêng nhận định và bản sửa thực tế của sinh viên khi có. Khi thiếu, giữ nhãn AI và ghi audit chính thức còn thiếu. Lưu audit thành công đoạn riêng.
3. Nhập ≥5 case mới do sinh viên tự viết cho mỗi API, kèm lý do AI bỏ sót. Kiểm tra trùng với bản gốc. Ghi số thực có và tách case AI bổ sung khỏi case sinh viên.
4. Hợp nhất Excel với API, ID, nguồn AI/human, FR/SEC, kỹ thuật, precondition, dữ liệu, thao tác, expected, oracle, actual, verdict chạy, link evidence và issue. Ghi rõ phần nháp và chuyển case có oracle rõ sang Step 04. Cập nhật checklist và commit audit/extend. [Quy tắc chạy](../prompts/00-run-all.md).

## Kết quả mong đợi

`hw06-work/audit/AI-<A|B|C>-review.md`, `hw06-work/cases/AI-<A|B|C>-human-extension.md`, `hw06-work/cases/test-cases.xlsx` với bảng case và summary, cùng commit audit và extend riêng cho mỗi API.

## Checklist

- [ ] Từng case AI đều có verdict của sinh viên, lý do và xử lý case sai/thiếu.
- [ ] Có ≥5 case sinh viên tự viết/API, có lý do AI bỏ sót từng case.
- [ ] Excel có suite cuối, ID/nguồn rõ ràng và chỗ ghi kết quả thật.
- [ ] Tách được commit audit và extend của từng API.
