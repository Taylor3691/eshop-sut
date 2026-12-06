# Báo cáo chính · kiểm thử API HW06

**Sinh viên:** Võ Hoàng Danh · **MSSV:** 23120117<br>
**Lượt đối chứng trên SUT gốc:** 06/12/2026, `127.0.0.1:3000`, database thử riêng.

## 1. Phạm vi và thiết kế

Ba API thuộc ba pool: F01 `POST /api/register`, F07 `POST /api/cart`, F17 `POST /api/admin/coupons`. [Scope_API](../../Scope_API.md) đối chiếu FR-01, FR-07, FR-12, FR-17 và API specification. Skill `.agents/skills/API_skills.md` quy định thứ tự sinh và định dạng case. Quy tắc F07 đối với body thiếu hoặc sai kiểu là quyết định bổ sung đã được người học xác nhận: từ chối bằng 4xx và giữ nguyên giỏ.

## 2. Sinh, rà soát và bổ sung

Mỗi API có 35 case AI sinh, trình bày thành file Markdown riêng, cùng [ma trận coverage F01](../cases/AI-A-coverage.md), [F07](../cases/AI-B-coverage.md), [F17](../cases/AI-C-coverage.md). Các case bao phủ miền dữ liệu, trạng thái, bảo mật và response shape. [Audit AI](../audit/AI-A-review.md) đề xuất nhãn và lý do cho từng case; verdict cuối trong ba CSV human review phải do sinh viên đọc và xác nhận.

AI còn [gợi ý 5 case mỗi API](../cases/AI-supplement.md). Cả 15 case đã được đưa vào collection và chạy. Chúng vẫn mang nhãn AI gợi ý; sinh viên cần tự chọn, sửa hoặc viết lại, giải thích khoảng trống AI bỏ sót để đáp ứng phần tự bổ sung.

## 3. Kết quả đối chứng trên SUT gốc

| API | AI sinh | AI gợi ý thêm | Pass | Fail |
| --- | ---: | ---: | ---: | ---: |
| F01 | 35 | 5 | 17 | 23 |
| F07 | 35 | 5 | 15 | 25 |
| F17 | 35 | 5 | 16 | 24 |
| **Tổng** | **105** | **15** | **48** | **72** |

Newman gửi 651 request, tất cả có header `X-Student-Id: 23120117`. Toàn bộ 120 case có kết quả Pass hoặc Fail; 526 assertion, 74 assertion thất bại. [Báo cáo thực thi](execution.md), [JSON tóm tắt](newman/results.json), [HTML đã ẩn JWT](newman/all.html) và [Excel](Excel_cases.xlsx) là chứng cứ. 72 Fail là số case, không phải 72 lỗi độc lập.

## 4. Lỗi và CI demo

[Báo cáo lỗi](bugs.md) gom các biểu hiện theo nguyên nhân, gắn sáu Issues có ảnh Postman đại diện. [CI/CD report](ci-cd.md) phân biệt SUT gốc và SUT demo đã sửa trên `HW6/CI-demo`. Run đỏ và xanh đều dùng cùng full collection; bản sửa backend chỉ nằm trên nhánh demo.

## 5. Công cụ và phần người học cần chốt

Đã dùng Postman workspace, collection, environment, variables, pre-request script, test script, Console, Newman JSON/HTML và GitHub Actions. [Mermaid gợi ý](../generator/diagram-draft.md) và [pseudocode](../generator/pseudocode.md) để sinh viên tự quyết định, tự vẽ sơ đồ cuối. [AI Audit](../audit/AI-audit-report.md) và [AI Critique](ai-critique-draft.md) cần sinh viên rà lại; nhật ký từng tương tác cần đối chiếu lịch sử chat. Sinh viên tự xuất PDF và ZIP nộp sau khi chốt nội dung. [Checklist](../checklist.md) ghi chi tiết.
