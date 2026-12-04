# Step 08 – Hoàn thiện báo cáo và bộ nộp

[Tiến độ](../README.md) · [Lộ trình](../ROADMAP.md) · [Prompt 08](../prompts/08-submission.md)

**Mục tiêu.** Hoàn thành báo cáo có thể đối chiếu với evidence, kiểm tra file và đóng gói theo §14–15.

**Phụ thuộc.** Đủ Step 01–07 để kết thúc bộ nộp. Khi còn thiếu, agent làm phần đã có căn cứ và ghi trạng thái từng mục. [Phân tích đề](../ASSIGNMENT-ANALYSIS.md).

## Thực hiện

1. Viết báo cáo chính về cách chọn API, generate, audit, extend, execute, bug theo từng API và các nội dung xuyên suốt. Gắn đường dẫn collection, suite Excel, HTML Newman, danh sách tính năng đã dùng, báo cáo CI, file generator, bug report, repo công khai và issue. Đưa AI Audit thành phụ lục trong cả bản Markdown và PDF.
2. Hoàn thiện AI Audit Report riêng. Dùng tuyên bố thực tế theo §9, liệt kê công cụ và đủ tên AI, ngày giờ, prompt, output cho mỗi tương tác. Nếu dùng mẫu AI-02, hoàn tất các mục thông tin, bảng từng artifact, số lượng và tỷ lệ verdict, đoạn kết luận 80–150 từ, disclosure theo mẫu và chữ ký.
3. Agent chuẩn bị bản AI Critique một đoạn 200–300 từ dựa trên case thực tế. Nêu AI sai, thiên lệch hoặc thiếu ở đâu, vì sao bỏ sót và bài học rút ra từ bằng chứng. Ghi rõ phần phản ánh cá nhân cần xác nhận nếu thiếu. Xuất AI Critique và AI Audit Report ở cả Markdown lẫn PDF.
4. Làm README repo với bảng tự chấm 30/30/30/10 và tổng 100. Ghi số API, generated, added, executed, passed, failed, bugs. Đối chiếu từng số với Excel, run và bug report, ghi phạm vi đếm rõ ràng nếu có rerun hoặc bị chặn. Hoàn tất commit công đoạn, xuất Git commit log dạng text sau các commit cần ghi nhận.
5. Kiểm tra link repo công khai có collections, scripts và reports. Đối chiếu ZIP với danh sách §14, mở thử PDF, Excel, JSON, HTML và ảnh, soát link, header, hostname, commit/run và issue. Nếu có OpenAPI `.yaml`/`.json` do AI sinh, đưa audit tương ứng vào phụ lục. Gói file theo tên `<StudentID>_HW06_AI_API_<SelfAssessedGrade>.zip`, kiểm tra ba chữ số `000`–`100` khớp tổng tự chấm.
6. Viết báo cáo mức độ sẵn sàng theo từng mục §14–15, cập nhật checklist và commit. Chỉ tạo ZIP cuối khi đủ điều kiện. Agent nộp Moodle khi người dùng đã yêu cầu rõ và có phiên truy cập hợp lệ. Chuẩn bị ghi chú bảo vệ dựa trên phạm vi, audit và quyết định generator đã lưu. [Quy tắc chạy](../prompts/00-run-all.md).

## Kết quả mong đợi

- `hw06-work/reports/main-report.md` và `main-report.pdf`, `hw06-work/reports/ai-critique.md` và `ai-critique.pdf`.
- `hw06-work/audit/ai-audit-report.md` và `ai-audit-report.pdf`, `hw06-work/README.md`, `hw06-work/git-commit-log.txt`.
- `hw06-work/reports/submission-readiness.md` và ZIP tại gốc HW6 khi đủ artifact, bằng chứng và đầu vào bắt buộc.

## Checklist

- [ ] Đủ tài liệu bắt buộc trong §14 và có thể mở được bản xuất.
- [ ] Phụ lục audit đủ tương tác và disclosure, critique là một đoạn 200–300 từ.
- [ ] Header, hostname, kết quả chạy, ảnh và sơ đồ tự vẽ đều kiểm chứng được.
- [ ] Số liệu Excel/README/báo cáo khớp, điểm tự chấm khớp tên ZIP.
- [ ] Có Git log, link repo public, Issues và CI.
- [ ] Đã kiểm tra ZIP trước khi nộp Moodle.
