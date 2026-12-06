# HW06-AI · API Testing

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

«Đã chạy» đếm case có verdict Pass hoặc Fail trong lần Newman toàn suite, theo công thức tại sheet `Summary`. FR-10 có 12 luồng bổ trợ. 15 case nháp do AI bổ sung, 5 mỗi API, nằm ngoài bộ đã thực thi và ngoài cột sinh viên thêm. [Excel](cases/test-cases.xlsx) · [JSON Newman](reports/newman/results.json) · [HTML Newman](reports/newman/all.html) · [15 case AI nháp](cases/AI-supplement.md) · [7 bug và ảnh](reports/bugs.md)

## Bảng tự chấm §15

| Tiêu chí | Điểm tối đa | Tự chấm | Căn cứ hiện có |
| --- | ---: | ---: | --- |
| API-A · Generate, audit, extend, execute, bugs | 30 | | 35 case AI, 34 có verdict chạy, 1 bug. Chờ audit chính thức và case tự viết. [Audit A](audit/AI-A-review.md) |
| API-B · Generate, audit, extend, execute, bugs | 30 | | 35 case AI, 31 có verdict chạy, 2 bug Checkout và 1 bug FR-10. Chờ audit chính thức và case tự viết. [Audit B](audit/AI-B-review.md) |
| API-C · Generate, audit, extend, execute, bugs | 30 | | 37 case AI, 33 có verdict chạy, 3 bug. Chờ audit chính thức và case tự viết. [Audit C](audit/AI-C-review.md) |
| Agent Skill · AI-driven test generator | 10 | | Skill và video demo có sẵn. Chờ quyết định thiết kế và sơ đồ tự vẽ. [Pseudocode](generator/pseudocode.md) |
| **Tổng** | **100** | **100** | Giá trị do sinh viên cung cấp trong yêu cầu Step 08. |

Các ô điểm thành phần chờ xác nhận theo rubric và bằng chứng. Tổng 100 được ghi theo yêu cầu của sinh viên. [Đề §15](<../2026.HW06.API Testing_En.pdf>) · [Mức độ sẵn sàng](reports/submission-readiness.md)

## Tệp đối chiếu

- Báo cáo chính kèm phụ lục AI Audit. [Markdown](reports/main-report.md) · [PDF](reports/main-report.pdf)
- AI Audit Report. [Markdown](audit/ai-audit-report.md) · [PDF](audit/ai-audit-report.pdf)
- AI Critique. [Markdown](reports/ai-critique.md) · [PDF](reports/ai-critique.pdf)
- Postman, Newman và CI/CD. [Collection](postman/eshop.postman_collection.json) · [Báo cáo thực thi](reports/execution.md) · [CI/CD](reports/ci-cd.md)
- Generator và lịch sử thực hiện. [Pseudocode](generator/pseudocode.md) · [Video demo](https://youtu.be/Bbkeu_LAoBE) · [Git log](git-commit-log.txt) · [Checklist](checklist.md)
