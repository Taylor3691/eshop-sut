# Step 08 – Hoàn thiện báo cáo và bộ nộp

[Tiến độ](../README.md) · [Lộ trình](../ROADMAP.md) · [Prompt 08](../prompts/08-submission.md)

**Mục tiêu.** Hoàn thành báo cáo có thể đối chiếu với evidence, kiểm tra file và đóng gói theo §14–15.

**Phụ thuộc.** Step 01–07. Dùng bảng sản phẩm trong [Phân tích đề](../ASSIGNMENT-ANALYSIS.md).

## Thực hiện

1. Viết báo cáo chính về cách chọn API, generate, audit, extend, execute, bug theo từng API và các nội dung xuyên suốt. Gắn đường dẫn collection, suite Excel, HTML Newman, danh sách tính năng đã dùng, báo cáo CI, file generator, bug report, repo công khai và issue. Đưa AI Audit thành phụ lục trong cả bản Markdown và PDF.
2. Hoàn thiện AI Audit Report riêng. Dùng tuyên bố thực tế theo §9, liệt kê công cụ và đủ tên AI, ngày giờ, prompt, output cho mỗi tương tác. Nếu dùng mẫu AI-02, hoàn tất các mục thông tin, bảng từng artifact, số lượng và tỷ lệ verdict, đoạn kết luận 80–150 từ, disclosure theo mẫu và chữ ký.
3. Sinh viên hoàn thiện AI Critique thành một đoạn 200–300 từ dựa trên case thực tế. Đoạn văn trả lời AI sai, thiên lệch hoặc thiếu ở đâu, vì sao bỏ sót và bài học cộng tác. Xuất AI Critique và AI Audit Report mỗi tài liệu ở cả Markdown lẫn PDF.
4. Làm README repo với bảng tự chấm 30/30/30/10 và tổng 100. Ghi số API, generated, added, executed, passed, failed, bugs. Đối chiếu từng số với Excel, run và bug report, ghi phạm vi đếm rõ ràng nếu có rerun hoặc bị chặn. Hoàn tất commit công đoạn, xuất Git commit log dạng text sau các commit cần ghi nhận.
5. Kiểm tra link repo công khai có collections, scripts và reports. Đối chiếu ZIP với danh sách §14, mở thử PDF, Excel, JSON, HTML và ảnh, soát link, header, hostname, commit/run và issue. Nếu có OpenAPI `.yaml`/`.json` do AI sinh, đưa audit tương ứng vào phụ lục. Gói file theo tên `<StudentID>_HW06_AI_API_<SelfAssessedGrade>.zip`, kiểm tra ba chữ số `000`–`100` khớp tổng tự chấm.
6. Sinh viên kiểm tra deadline trên link Moodle và tự nộp ZIP. Chuẩn bị giải thích phạm vi API, cách phát hiện/sửa lỗi AI, nguồn bằng chứng và quyết định generator nếu được chọn bảo vệ 5–7 phút trong tuần sau hạn nộp.

## Kết quả mong đợi

- `hw06-work/reports/main-report.md` và `main-report.pdf`, `hw06-work/reports/ai-critique.md` và `ai-critique.pdf`.
- `hw06-work/audit/ai-audit-report.md` và `ai-audit-report.pdf`, `hw06-work/README.md`, `hw06-work/git-commit-log.txt`.
- ZIP tại gốc HW6 cùng toàn bộ artifact và bằng chứng theo đề, để sinh viên nộp Moodle.

## Checklist

- [ ] Đủ tài liệu bắt buộc trong §14 và có thể mở được bản xuất.
- [ ] Phụ lục audit đủ tương tác và disclosure, critique là một đoạn 200–300 từ.
- [ ] Header, hostname, kết quả chạy, ảnh và sơ đồ tự vẽ đều kiểm chứng được.
- [ ] Số liệu Excel/README/báo cáo khớp, điểm tự chấm khớp tên ZIP.
- [ ] Có Git log, link repo public, Issues và CI.
- [ ] Đã kiểm tra ZIP trước khi nộp Moodle.
