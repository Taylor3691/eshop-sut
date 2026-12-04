# Lộ trình thực hiện HW06-AI

## Quy ước làm việc

- `hw06-guide/` là bộ hướng dẫn. `hw06-work/` chứa sản phẩm trong thư mục `HW6/`. Git root là `eshop-sut/`. [Prompt chạy toàn bộ](prompts/00-run-all.md).
- Bản SUT tham chiếu nằm ở gốc repo `eshop-sut`. Đọc `../AGENTS.md` từ thư mục `HW6/` trước khi thao tác với SUT. Lưu các commit HW06 trên nhánh `hw6/phuc`. Khi cần chạy SUT, dùng môi trường thử nghiệm có thể tái tạo. Khởi động backend có thể reset và seed lại SQLite. [Hướng dẫn của SUT](../../AGENTS.md).
- Roadmap dùng Postman + Newman. Trong tài liệu làm bài, `API-A`, `API-B`, `API-C` chỉ ba API theo Pool A/B/C. Thay `<A|B|C>` bằng một chữ cái và dùng ID case ổn định để nối bản AI sinh, bản audit, bản cuối, collection, kết quả và issue.
- Mọi Step có AI đều lưu tương tác vào `hw06-work/audit/interactions/`. Sau khi kiểm tra đầu ra, agent cập nhật [checklist](../hw06-work/checklist.md) và commit theo công đoạn. Với công đoạn lặp theo API, lưu được dấu vết generate, audit, extend, execute riêng. CI có hai commit mẫu bổ sung theo đề. Thiếu đầu vào chỉ chặn phần phụ thuộc.

## Thứ tự và điểm bàn giao

| Step | Phụ thuộc | Mục tiêu và công việc | Điều kiện bàn giao |
| --- | --- | --- | --- |
| [01](steps/01-scope.md) | — | Đọc bài giảng và đặc tả, chốt một API mỗi pool, lập hồ sơ phạm vi và log AI. | Sinh viên xác nhận bộ ba với nhóm và ghi method/path, FR/SEC, nguồn oracle, môi trường dự kiến. |
| [02](steps/02-ai-generation.md) | 01 | Dẫn AI lần lượt theo từng kỹ thuật cho từng API, giữ bản thô và lý do chọn coverage. | Tập case AI theo từng API đạt mục tiêu ≥35/API, có log từng lượt và ma trận coverage. |
| [03](steps/03-audit-extension.md) | 02 | Agent rà từng case và tổng hợp Excel. Nhập riêng audit và case tự viết khi đã có nguồn sinh viên. | Mỗi case có verdict của sinh viên và lý do, bản sửa truy được về bản thô, ≥5 case tự viết/API kèm lý do, có suite cuối. Khi thiếu, đánh dấu suite kỹ thuật là nháp. |
| [04](steps/04-test-execution.md) | 03 | Tạo collection, chạy trên SUT, tự thu bằng chứng và kết quả. Có thể chạy phần đủ oracle khi Excel còn là bản nháp. | Mọi request có header thực, HTML thực khớp hostname, Excel có actual và kết quả từng case, có ảnh console. |
| [05](steps/05-bug-reporting.md) | 04 | Phân loại thất bại theo expected và actual, lập bug report và đối chiếu issue. | Mọi bug thật, kể cả lỗi AI bỏ sót, có nội dung Markdown và issue có ảnh. |
| [06](steps/06-ci-cd.md) | 04, 05 | Tích hợp suite đã chạy vào pipeline, đối chiếu với lỗi đã xác nhận. | Có cấu hình, hai commit và run thật, một toàn pass và một đúng một case fail, có ảnh và link. |
| [07](steps/07-generator-design.md) | 01–03. Có thể chuẩn bị khi 06 còn chờ bằng chứng. | Agent chuẩn bị đặc tả kỹ thuật và hoàn thiện pseudocode theo thiết kế sinh viên cung cấp. | Sơ đồ PNG/Mermaid do sinh viên tự vẽ, pseudocode nhất quán với thiết kế. |
| [08](steps/08-submission.md) | 01–07 cho ZIP cuối. Có thể soạn báo cáo với phần đã xác minh. | Ghép báo cáo, audit, critique, README, commit log và kiểm tra bộ nộp. | Mở được tệp, số liệu và link được xác minh, đủ yêu cầu §14, đúng tên ZIP. Báo cáo mục còn thiếu nếu chưa đủ. |

Ở Step 02–05, đối chiếu từng API riêng dù collection, Excel và báo cáo có thể dùng chung. Step 07 có thể chuẩn bị sau Step 03 nếu cần sắp xếp thời gian, nhưng bộ hướng dẫn được đánh số theo thứ tự trên.

## Ma trận truy vết với đề

| Mục đề | Kiểm tra coverage ở đâu |
| --- | --- |
| §1–3, §8 – cá nhân, thời lượng, Moodle, AI-First, Bloom-AI, công cụ, văn bản | Phân tích đề, Step 01–03, 07–08 |
| §4–5 – EShop, pool, API spec, không trùng bộ ba | Step 01 |
| §6.1 – mục tiêu số lượng, domain/state/security/schema | Step 02–03 |
| §6.2–3 – verdict, lý do, sửa, case sinh viên tự thêm và giải thích | Step 03 |
| §6.4 và §11 – thực thi, header, console, Newman HTML/hostname | Step 04, 06, 08 |
| §6.5 – bug Markdown và GitHub Issues có ảnh | Step 05, 08 |
| §6 – tính năng Postman, CI/CD, hai commit/run có bằng chứng | Step 04, 06, 08 |
| §7, §11 – generator, sơ đồ tự vẽ, pseudocode, Skill/video khuyến khích | Step 07, 08 |
| §9–10 – khai báo, mỗi tương tác AI, audit và critique | Step 01–08, chốt ở 08 |
| §12 – commit theo công đoạn và log text | Step 01–08 |
| §13, §16–17 – oral defense, tham khảo, nộp muộn, thiếu tài liệu, sao chép | Step 01, 08 |
| §14–15 – định dạng, bộ nộp, bảng 30/30/30/10, tên ZIP | Step 08 và bảng sản phẩm trong [Phân tích đề](ASSIGNMENT-ANALYSIS.md) |

[Checklist tiến độ và prompt](README.md) · [Đề HW06](<../2026.HW06.API Testing_En.pdf>)
