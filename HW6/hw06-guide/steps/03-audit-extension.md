# Step 03 – Sinh viên audit và mở rộng test case

[Tiến độ](../README.md) · [Lộ trình](../ROADMAP.md) · [Prompt 03](../prompts/03-audit-extension.md)

**Mục tiêu.** Tạo bộ test case cuối sau khi sinh viên kiểm chứng mọi case AI và tự bù khoảng trống.

**Phụ thuộc.** Step 02. Đọc bản generated, coverage, log AI, FR/SEC, API spec và bài giảng.

## Thực hiện

1. Mở bảng audit theo từng API. Sinh viên gán `VALID` nếu case đúng và đầy đủ, `INVALID` nếu sai oracle hoặc thiết kế sai, `INCOMPLETE` nếu thiếu điều kiện, dữ liệu, expected hoặc coverage cần có. Giữ nguyên ID và bản gốc. Với case sai hoặc thiếu, ghi bản sửa, phần thay đổi và cách xử lý vào suite cuối.
2. Soát từng verdict với nguồn phù hợp. Kiểm tra oracle, tham số, precondition, role, sequence, response schema và tính trùng. Nếu dùng mẫu AI-02, viện dẫn slide, ISTQB hoặc RFC trong cột reasoning tương ứng. Sinh viên xác nhận các nhận định và chỉnh sửa. Lưu audit thành công đoạn riêng.
3. Sinh viên tự thiết kế ≥5 case mới cho **mỗi API**, ưu tiên khoảng trống về security và state transitions. Ghi lý do AI bỏ sót từng case, đối chiếu lại prompt cũ và phần coverage chưa có. Lưu extension thành công đoạn riêng.
4. Hợp nhất case đã được duyệt và case sinh viên vào Excel. Có thể dùng các cột API, ID, nguồn AI/human, FR/SEC, kỹ thuật, precondition, dữ liệu, thao tác, expected, nguồn oracle, actual, verdict chạy, link evidence và issue. Để kết quả chạy chờ Step 04. Giữ số generated và added riêng để tổng hợp sau này.

## Kết quả mong đợi

`hw06-work/audit/AI-<A|B|C>-review.md`, `hw06-work/cases/AI-<A|B|C>-human-extension.md`, `hw06-work/cases/test-cases.xlsx` với bảng case và summary, cùng commit audit và extend riêng cho mỗi API.

## Checklist

- [ ] Từng case AI đều có verdict, lý do và xử lý case sai/thiếu.
- [ ] Có ≥5 case sinh viên tự viết/API, có lý do AI bỏ sót từng case.
- [ ] Excel có suite cuối, ID/nguồn rõ ràng và chỗ ghi kết quả thật.
- [ ] Tách được commit audit và extend của từng API.
