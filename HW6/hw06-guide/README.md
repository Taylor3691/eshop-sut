# Hướng dẫn thực hiện HW06 – API Testing

Đây là bộ tài liệu thực hiện HW06-AI. [Prompt 00](prompts/00-run-all.md) điều phối toàn bộ quy trình và tiếp tục từ mốc đã lưu. Từng prompt cũng có thể chạy riêng. [Phân tích đề](ASSIGNMENT-ANALYSIS.md) · [Lộ trình và ma trận yêu cầu](ROADMAP.md)

## Theo dõi tiến độ

Agent cập nhật từng mục có bằng chứng sau mỗi công đoạn và commit theo §12. Theo dõi tiến độ thực tế trong [checklist bài làm](../hw06-work/checklist.md).

- 01. Chốt phạm vi và thiết lập hồ sơ · [Hướng dẫn](steps/01-scope.md) · [Prompt 01](prompts/01-scope.md)
- 02. Sinh test case bằng AI · [Hướng dẫn](steps/02-ai-generation.md) · [Prompt 02](prompts/02-ai-generation.md)
- 03. Audit và bổ sung test case · [Hướng dẫn](steps/03-audit-extension.md) · [Prompt 03](prompts/03-audit-extension.md)
- 04. Triển khai và chạy suite · [Hướng dẫn](steps/04-test-execution.md) · [Prompt 04](prompts/04-test-execution.md)
- 05. Lập báo cáo lỗi · [Hướng dẫn](steps/05-bug-reporting.md) · [Prompt 05](prompts/05-bug-reporting.md)
- 06. Tích hợp và kiểm tra CI/CD · [Hướng dẫn](steps/06-ci-cd.md) · [Prompt 06](prompts/06-ci-cd.md)
- 07. Thiết kế test generator · [Hướng dẫn](steps/07-generator-design.md) · [Prompt 07](prompts/07-generator-design.md)
- 08. Hoàn thiện báo cáo và đóng gói · [Hướng dẫn](steps/08-submission.md) · [Prompt 08](prompts/08-submission.md)

## Cách giao việc cho Codex

1. Mở Codex tại thư mục `HW6/` của repo `eshop-sut`. Các đường dẫn trong prompt tính từ `HW6/`. Mã và tài liệu của SUT nằm ở gốc repo, một cấp trên thư mục này.
2. Yêu cầu Codex thực hiện `hw06-guide/prompts/00-run-all.md` để chạy tất cả bước, hoặc chỉ định một prompt để giới hạn phạm vi.
3. Agent tự kiểm tra các mốc kỹ thuật, lưu tương tác AI, tiếp tục phần độc lập khi thiếu đầu vào và gom các mục còn chờ vào báo cáo cuối. Điều kiện để ghi nhận phần sinh viên và bằng chứng thật có trong [quy tắc chạy](prompts/00-run-all.md).
4. Kiểm tra gói nộp theo §14–15. Khi còn thiếu mục bắt buộc, dùng báo cáo mức độ sẵn sàng để biết chính xác phần nào còn thiếu.

## Nguồn trong workspace

- [Đề HW06, 8 trang](<../2026.HW06.API Testing_En.pdf>)
- [Mẫu AI Audit Report, 3 trang](<../docs/[AI-02] - FIT@HCMUS - AI Audit Report_En.docx.pdf>)
- [API specification](../../api_specification.md), [yêu cầu FR/SEC](../../README.md), [hướng dẫn setup](../../setup_guide.md), [hướng dẫn làm việc với SUT](../../AGENTS.md)
