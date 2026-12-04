# Hướng dẫn thực hiện HW06 – API Testing

Đây là bộ tài liệu chuẩn bị cho HW06-AI. Bắt đầu với [Phân tích đề](ASSIGNMENT-ANALYSIS.md), sau đó đọc [Lộ trình và ma trận yêu cầu](ROADMAP.md). Khi làm bài, mở hướng dẫn của Step hiện tại rồi gửi prompt tương ứng cho Codex, kèm các đầu vào đã được sinh viên xác nhận.

## Theo dõi tiến độ

Đánh dấu một Step sau khi đạt checklist trong hướng dẫn và xác minh sản phẩm thực tế. Có thể ghi ngày hoàn tất, link bằng chứng hoặc việc đang chờ ngay dưới Step tương ứng. Xem [lộ trình](ROADMAP.md) để kiểm tra dependency.

- [ ] 01. Chốt phạm vi và thiết lập hồ sơ · [Hướng dẫn](steps/01-scope.md) · [Prompt 01](prompts/01-scope.md)
- [ ] 02. Sinh test case bằng AI · [Hướng dẫn](steps/02-ai-generation.md) · [Prompt 02](prompts/02-ai-generation.md)
- [ ] 03. Audit và bổ sung test case · [Hướng dẫn](steps/03-audit-extension.md) · [Prompt 03](prompts/03-audit-extension.md)
- [ ] 04. Triển khai và chạy suite · [Hướng dẫn](steps/04-test-execution.md) · [Prompt 04](prompts/04-test-execution.md)
- [ ] 05. Lập báo cáo lỗi · [Hướng dẫn](steps/05-bug-reporting.md) · [Prompt 05](prompts/05-bug-reporting.md)
- [ ] 06. Tích hợp và kiểm tra CI/CD · [Hướng dẫn](steps/06-ci-cd.md) · [Prompt 06](prompts/06-ci-cd.md)
- [ ] 07. Thiết kế test generator · [Hướng dẫn](steps/07-generator-design.md) · [Prompt 07](prompts/07-generator-design.md)
- [ ] 08. Hoàn thiện báo cáo và đóng gói · [Hướng dẫn](steps/08-submission.md) · [Prompt 08](prompts/08-submission.md)

## Cách giao việc cho Codex

1. Mở Codex tại thư mục `HW6/` của repo `eshop-sut`. Các đường dẫn trong prompt tính từ `HW6/`. Mã và tài liệu của SUT nằm ở gốc repo, một cấp trên thư mục này.
2. Mỗi lần chỉ giao một Step. Với Step 02, làm từng API và từng lượt kỹ thuật. Với Step 03, sinh viên cung cấp nhận định audit và các test case tự viết.
3. Lưu prompt và phản hồi thực tế, thời điểm và tên công cụ xuyên suốt quá trình, kể cả lượt hỗ trợ lập kế hoạch này nếu dùng tài liệu trong bài. Kiểm tra sản phẩm của agent trước khi commit hoặc chuyển Step.
4. Các tên thư mục và file trong roadmap là quy ước tổ chức của bộ hướng dẫn. Giữ định dạng và tên ZIP đúng theo đề. Sinh viên xác nhận bộ ba API với nhóm, kiểm tra link Moodle và hạn nộp thực tế, rồi tự nộp.

## Nguồn trong workspace

- [Đề HW06, 8 trang](<../2026.HW06.API Testing_En.pdf>)
- [Mẫu AI Audit Report, 3 trang](<../docs/[AI-02] - FIT@HCMUS - AI Audit Report_En.docx.pdf>)
- [API specification](../../api_specification.md), [yêu cầu FR/SEC](../../README.md), [hướng dẫn setup](../../setup_guide.md), [hướng dẫn làm việc với SUT](../../AGENTS.md)
