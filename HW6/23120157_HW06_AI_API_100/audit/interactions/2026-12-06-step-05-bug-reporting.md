# Nhật ký AI · Step 05 · Báo cáo lỗi

**Công cụ** Codex, PyMuPDF, Python, Newman artifacts, GitHub CLI, Chrome, Artifact Tool và Git.

**Ngày** 06/12/2026 ICT (UTC+07:00).

**Prompt gốc**

> thực hiện prompt 05, lưu ý đọc file docs/03_github_bug_management để tạo github issue theo đúng template

**Prompt áp dụng** [Prompt 05](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-guide/prompts/05-bug-reporting.md). Đọc đề §6.5 và kiểm tra trực quan slide 6 cùng slide checklist của [tài liệu GitHub Bug Management](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/docs/03%20-%20github_bug_management.pptx.pdf). Áp dụng sáu đề mục và định dạng tiêu đề `[BUG][Module]` của tài liệu.

| Công việc | Kết quả thực tế |
| --- | --- |
| Đối chiếu kết quả Newman đã lưu với yêu cầu FR và API spec | 37 Fail tương ứng 7 bug SUT. Rà riêng 8 Blocked và 2 Not Run. [Kết quả triage](../../reports/bugs.md) |
| Tìm trùng trên GitHub, kiểm tra sự khác nhau giữa lỗi UI/API và giữa các endpoint | Nối 5 issue hiện hữu. Tạo [#259](https://github.com/Taylor3691/eshop-sut/issues/259) và [#260](https://github.com/Taylor3691/eshop-sut/issues/260), đính kèm ảnh Newman và xác minh nội dung trên trang GitHub. |
| Chuẩn bị bằng chứng và đồng bộ workbook | Lưu 7 ảnh trích từ kết quả Newman và 7 ảnh chụp trang GitHub. Gắn mã bug cho 37 Fail và hai Blocked do điều kiện thiết lập. [Ảnh](../../evidence/issues/) · [Workbook](../../cases/test-cases.xlsx) |
