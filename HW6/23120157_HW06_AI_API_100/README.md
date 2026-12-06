# HW06-AI · API Testing

**Nguyễn Hữu Phúc · MSSV 23120157**

Hồ sơ kiểm thử **3 API** trong EShop và các luồng FR-10 bổ trợ. Nhánh làm bài `hw6/phuc`. [Repo GitHub công khai](https://github.com/Taylor3691/eshop-sut) · [Hồ sơ trên GitHub](https://github.com/Taylor3691/eshop-sut/tree/hw6/phuc/HW6/hw06-work)

## Kết quả kiểm thử

| Phạm vi | AI sinh | Sinh viên thêm | Đã chạy | Pass | Fail | Blocked | Not Run | Bug duy nhất |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| API-A · Login | 35 | 0 | 34 | 30 | 4 | 1 | 0 | 1 |
| API-B · Checkout | 35 | 0 | 31 | 13 | 18 | 3 | 1 | 2 |
| API-C · Import Products | 37 | 0 | 33 | 19 | 14 | 3 | 1 | 3 |
| Ba API chính | **107** | **0** | **98** | **62** | **36** | **7** | **2** | **6** |
| FR-10 · Luồng bổ trợ | — | — | 11 | 10 | 1 | 1 | 0 | 1 |
| Toàn bộ phạm vi | **107** | **0** | **109** | **72** | **37** | **8** | **2** | **7** |

«Đã chạy» đếm case có verdict Pass hoặc Fail trong lần Newman toàn suite, theo công thức tại sheet `Summary`. FR-10 có 12 luồng bổ trợ. 15 case do AI bổ sung, 5 mỗi API, được ghi trạng thái `Not Run` trong hồ sơ ứng viên. [Excel](cases/test-cases.xlsx) · [JSON Newman](reports/newman/results.json) · [HTML Newman](reports/newman/all.html) · [15 case bổ sung do AI soạn](cases/ai-extension-review.md) · [7 bug và ảnh](reports/bugs.md)

## Bảng tự chấm §15

| Tiêu chí | Điểm tối đa | Tự chấm | Bằng chứng |
| --- | ---: | ---: | --- |
| API-A · Generate, audit, extend, execute, bugs | 30 | 30 | 35 case AI, 34 có kết quả Pass/Fail, 1 bug. [Rà kỹ thuật API-A](audit/AI-A-review.md) |
| API-B · Generate, audit, extend, execute, bugs | 30 | 30 | 35 case AI, 31 có kết quả Pass/Fail, 2 bug Checkout và 1 bug FR-10. [Rà kỹ thuật API-B](audit/AI-B-review.md) |
| API-C · Generate, audit, extend, execute, bugs | 30 | 30 | 37 case AI, 33 có kết quả Pass/Fail, 3 bug. [Rà kỹ thuật API-C](audit/AI-C-review.md) |
| Agent Skill · AI-driven test generator | 10 | 10 | [Pseudocode](generator/pseudocode.md) · [Video demo](https://youtu.be/Bbkeu_LAoBE) |
| **Tổng** | **100** | **100** | Tổng tự chấm do sinh viên cung cấp. |

Điểm thành phần được phân bổ từ tổng tự chấm theo mức tối đa của §15. [Đề §15](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/2026.HW06.API%20Testing_En.pdf)

## Tệp đối chiếu

- Báo cáo chính kèm phụ lục AI Audit. [Markdown](reports/main-report.md) · [PDF](reports/main-report.pdf)
- AI Audit Report. [Markdown](audit/ai-audit-report.md) · [PDF](audit/ai-audit-report.pdf)
- AI Critique. [Markdown](reports/ai-critique.md) · [PDF](reports/ai-critique.pdf)
- Postman, Newman và CI/CD. [Collection](postman/eshop.postman_collection.json) · [Báo cáo thực thi](reports/execution.md) · [CI/CD](reports/ci-cd.md)
- Generator và lịch sử thực hiện. [Pseudocode](generator/pseudocode.md) · [Video demo](https://youtu.be/Bbkeu_LAoBE) · [Git log](git-commit-log.txt) · [Checklist](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/checklist.md)


## Đối chiếu yêu cầu nộp bài

| Điều khoản | Hồ sơ trong thư mục |
| --- | --- |
| §9, §14 · Báo cáo chính và AI Audit | [Báo cáo chính](reports/main-report.md) · [PDF có phụ lục](reports/main-report.pdf) · [AI Audit](audit/ai-audit-report.md) · [PDF AI Audit](audit/ai-audit-report.pdf) · [Nhật ký](audit/interactions/) |
| §14 · Repo công khai, collection, scripts và báo cáo | [Nhánh HW06 công khai](https://github.com/Taylor3691/eshop-sut/tree/hw6/phuc/HW6/hw06-work) · [Collection](postman/eshop.postman_collection.json) · [Environment mẫu](postman/eshop.postman_environment.json) · [Tính năng đã dùng](reports/execution.md#tính-năng-postman-đã-dùng) |
| §6, §11, §14 · Newman và bằng chứng nhận diện | [HTML toàn suite](reports/newman/all.html) · [JSON kết quả và hostname](reports/newman/results.json) · [Ảnh console header](evidence/header/newman-console.private.jpg) |
| §6, §14 · Hai run CI mẫu | [Cấu hình, commit và run](reports/ci-cd.md) · [Ảnh 111 Pass](evidence/ci/demo-green.png) · [Ảnh 110 Pass và 1 Fail](evidence/ci/demo-red.png) |
| §6, §14 · Excel case và summary | [Workbook](cases/test-cases.xlsx) gồm 107 case AI và 12 luồng FR-10. [Hồ sơ 15 case bổ sung](cases/ai-extension-review.md) ghi fixture, oracle và trạng thái thực thi. |
| §7, §11, §14 · Generator | [Pseudocode](generator/pseudocode.md) · [Sơ đồ Mermaid do Codex soạn](generator/diagram-ai-reference.mmd) · [Bằng chứng demo](generator/demo/README.md) |
| §6, §14 · Báo cáo lỗi | [Báo cáo 7 bug](reports/bugs.md), kèm URL và ảnh từng trang issue cùng ảnh bằng chứng Newman. |
| §10, §14 · AI Critique | Phân tích 245 từ dựa trên case Checkout và kết quả Newman. [Markdown](reports/ai-critique.md) · [PDF](reports/ai-critique.pdf) |
| §12, §14–15 · Git log và tự chấm | [Git log](git-commit-log.txt) và bảng tự chấm ở trên. |
| §14 · OpenAPI tùy chọn | Đặc tả hiện có ở dạng Markdown trong repo. [Đặc tả API](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/api_specification.md) |

Nguồn gốc của từng tài liệu được ghi trong phần khai báo AI. [Khai báo sử dụng AI](audit/ai-audit-report.md#6-khai-báo-sử-dụng-ai)
