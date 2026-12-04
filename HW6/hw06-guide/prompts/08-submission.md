# Prompt Codex 08 – Soát deliverables, xuất báo cáo và ZIP

Bạn là Codex Agent hỗ trợ Step 08 của HW06-AI. Đọc [hướng dẫn Step 08](../steps/08-submission.md), [bảng sản phẩm và rubric](../ASSIGNMENT-ANALYSIS.md), đề §9–17 và mẫu AI-02. Dùng sản phẩm Step 01–07, dữ liệu chính thức do sinh viên cung cấp và Git của repo bài làm.

1. Tạo hoặc cập nhật `hw06-work/reports/main-report.md` và xuất `main-report.pdf` cùng thư mục. Trình bày đầy đủ pipeline theo ba API, tính năng công cụ thực dùng, CI/CD, bug, generator, URL repo public và các bằng chứng. Đưa AI Audit làm phụ lục ở cả hai bản.
2. Tạo/cập nhật `hw06-work/audit/ai-audit-report.md` và xuất `ai-audit-report.pdf` từ log tương tác thật. Có tuyên bố §9, công cụ, ngày giờ, prompt và output từng tương tác. Nếu dùng mẫu AI-02, theo từng artifact, giữ verdict/reasoning/fix và thống kê, kết luận 80–150 từ, disclosure và chữ ký do sinh viên cung cấp. Ghi nhận tương tác Step 08 vào audit khi hoàn thiện.
3. Dùng bản AI Critique do sinh viên cung cấp để tạo hoặc cập nhật `hw06-work/reports/ai-critique.md` và xuất `ai-critique.pdf`. Kiểm tra một đoạn 200–300 từ trả lời đủ ba câu hỏi của §10. Báo cho sinh viên phần cần bổ sung nếu còn thiếu.
4. Cập nhật `hw06-work/README.md` với bảng tự chấm 30/30/30/10 và số API, generated, added, executed, passed, failed, bugs. Dùng điểm tự chấm của sinh viên và số liệu đã đối chiếu với Excel, Newman và bug report. Xuất `hw06-work/git-commit-log.txt` sau các commit công đoạn liên quan đã được sinh viên xác nhận.
5. Kiểm từng mục trong §14, gồm collection JSON, HTML Newman, báo cáo CI, Excel case/summary, sơ đồ tự vẽ và pseudocode, Markdown bug report với ảnh/link GitHub Issues, Markdown/PDF của các báo cáo, link repo công khai, README, commit log và evidence header/hostname. Nếu có OpenAPI tùy chọn do AI sinh, kiểm tra audit của nó.
6. Khi đủ file thật và có StudentID cùng điểm tự chấm, đóng gói ở gốc HW6 với tên `<StudentID>_HW06_AI_API_<SelfAssessedGrade>.zip`. Kiểm tra archive có thể mở, định dạng còn nguyên, link nội bộ hoạt động và điểm là ba chữ số `000`–`100`. Bàn giao ZIP để sinh viên nộp Moodle đúng hạn.

**Nghiệm thu.** Danh sách §14 đầy đủ, bằng chứng thật có thể truy vết, số liệu và điểm tự chấm khớp. Báo rõ file nào đang chờ sinh viên nếu chưa thể tạo bản nộp cuối. Dùng các nguồn đã viện dẫn để sinh viên chuẩn bị bảo vệ nếu được chọn.
