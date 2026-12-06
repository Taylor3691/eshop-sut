# Nhật ký AI · Step 08 · Hoàn thiện hồ sơ

**Công cụ** OpenAI Codex, PowerShell, Git, Python, openpyxl, PyMuPDF, markdown-it-py, Chrome và GitHub API.

## Lượt tạo thư mục

**Ngày ghi nhận** 06/12/2026 ICT. Cuộc trao đổi hiện có không lưu giờ riêng của lượt tạo thư mục.

**Prompt gốc, đã ẩn MSSV**

> thực hiện prompt 08, chỉ tạo thư mục \<StudentID>\_HW06_AI_API\_\<SelfAssessedGrade> với MSSV: [đã ẩn] và Grade 100, không thực hiện đóng zip và nộp bài

**Đầu ra** Codex đọc Prompt 08 và checklist, tạo thư mục ở gốc `eshop-sut/HW6` theo MSSV đã nhập và Grade 100, rồi kiểm tra thư mục có 0 mục. Tên thư mục chứa MSSV được giữ ở workspace cục bộ.

## Lượt hoàn thiện hồ sơ

**Thời điểm** 06/12/2026, từ 16:57 ICT theo mốc kiểm tra đầu của phiên.

**Prompt gốc**

> thực hiện prompt 08, lưu ý không thực hiện đóng zip và nộp bài, thực hiện các phần còn lại

**Đầu vào** [Prompt 08](../../../hw06-guide/prompts/08-submission.md), [quy tắc chạy](../../../hw06-guide/prompts/00-run-all.md), đề §9–17, mẫu AI-02, hồ sơ Step 01–07 và thông tin Grade 100 do sinh viên cung cấp ở lượt trước.

**Đầu ra** [Báo cáo chính kèm audit](../../reports/main-report.md), [AI Audit Report](../ai-audit-report.md), [AI Critique nháp](../../reports/ai-critique.md), các bản PDF tương ứng, [README](../../README.md), [Git log](../../git-commit-log.txt), [đối chiếu §14](../../reports/submission-readiness.md) và [checklist](../../checklist.md). Codex đối chiếu số liệu Excel, Newman và báo cáo lỗi, kiểm tra repo, issue và run CI đã ghi, ghi rõ trạng thái tài liệu còn chờ xác nhận của sinh viên.
