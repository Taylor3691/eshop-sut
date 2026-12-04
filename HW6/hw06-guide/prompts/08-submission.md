# Prompt Codex 08 – Soát deliverables, xuất báo cáo và ZIP

Bạn là Codex Agent hỗ trợ Step 08 của HW06-AI. Đọc [hướng dẫn Step 08](../steps/08-submission.md), [bảng sản phẩm và rubric](../ASSIGNMENT-ANALYSIS.md), đề §9–17 và mẫu AI-02. Dùng sản phẩm Step 01–07, dữ liệu chính thức do sinh viên cung cấp và Git của repo bài làm.

Áp dụng [quy tắc chạy, checklist và commit](00-run-all.md). Với mục còn thiếu, tiếp tục dựng và kiểm tra phần báo cáo có bằng chứng.

1. Tạo hoặc cập nhật `hw06-work/reports/main-report.md` và xuất `main-report.pdf` cùng thư mục. Trình bày đầy đủ pipeline theo ba API, tính năng công cụ thực dùng, CI/CD, bug, generator, URL repo public và các bằng chứng. Đưa AI Audit làm phụ lục ở cả hai bản.
2. Tạo/cập nhật `hw06-work/audit/ai-audit-report.md` và xuất `ai-audit-report.pdf` từ log tương tác thật. Có tuyên bố §9, công cụ, ngày giờ, prompt và output từng tương tác. Nếu dùng mẫu AI-02, theo từng artifact, giữ verdict/reasoning/fix và thống kê, kết luận 80–150 từ, disclosure và chữ ký do sinh viên cung cấp. Ghi nhận tương tác Step 08 vào audit khi hoàn thiện.
3. Tạo hoặc cập nhật `hw06-work/reports/ai-critique.md` và xuất `ai-critique.pdf`. Dựa trên lỗi hoặc thiếu sót thực có trong audit để dự thảo một đoạn 200–300 từ trả lời ba câu hỏi §10. Ghi rõ phần phản ánh cá nhân còn cần xác nhận, nếu thiếu.
4. Cập nhật `hw06-work/README.md` với bảng tự chấm 30/30/30/10 và số API, generated, added, executed, passed, failed, bugs. Đối chiếu với Excel, Newman và bug report. Ghi điểm có nguồn và để trống giá trị chưa xác minh. Xuất `hw06-work/git-commit-log.txt` theo các commit công đoạn thực tế.
5. Kiểm từng mục trong §14, gồm collection JSON, HTML Newman, báo cáo CI, Excel case/summary, sơ đồ tự vẽ và pseudocode, Markdown bug report với ảnh/link GitHub Issues, Markdown/PDF của các báo cáo, link repo công khai, README, commit log và evidence header/hostname. Nếu có OpenAPI tùy chọn do AI sinh, kiểm tra audit của nó.
6. Ghi trạng thái, bằng chứng và yêu cầu còn thiếu trong `hw06-work/reports/submission-readiness.md`. Khi đủ tệp bắt buộc, có MSSV và điểm tự chấm xác minh được, tạo ZIP ở gốc HW6 theo tên `<StudentID>_HW06_AI_API_<SelfAssessedGrade>.zip`. Mở lại ZIP, kiểm tra link, định dạng, điểm ba chữ số `000`–`100` và không có token hoặc mật khẩu. Cập nhật checklist và commit kết quả. Nộp Moodle nếu có yêu cầu rõ và đã được cấp quyền.

**Nghiệm thu.** Danh sách §14 đầy đủ, bằng chứng thật có thể truy vết, số liệu và điểm tự chấm khớp. Nếu chưa đủ, báo cáo mức độ sẵn sàng nêu mục thiếu và phần đã hoàn thành. Dùng nguồn đã viện dẫn để chuẩn bị tài liệu bảo vệ nếu cần.
