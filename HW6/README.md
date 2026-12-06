# HW06 · API Testing · Võ Hoàng Danh (23120117)

Ba API: F01 `POST /api/register`, F07 `POST /api/cart`, F17 `POST /api/admin/coupons`. [Phạm vi](Scope_API.md), [hướng dẫn thư mục](hw06-guide/README.md), [báo cáo chính](hw06-work/reports/main-report.md), [tiến độ](hw06-work/checklist.md).

## Test summary trên SUT gốc

| Chỉ số | F01 | F07 | F17 | Tổng |
| --- | ---: | ---: | ---: | ---: |
| Case AI sinh | 35 | 35 | 35 | 105 |
| Case AI gợi ý thêm, chờ sinh viên rà | 5 | 5 | 5 | 15 |
| Case đã chạy, có kết quả cuối | 40 | 40 | 40 | 120 |
| Pass | 17 | 15 | 16 | 48 |
| Fail | 23 | 25 | 24 | 72 |

Newman gửi 651 request tới SUT thử cục bộ, tất cả có header MSSV. [HTML](hw06-work/reports/newman/all.html), [JSON tóm tắt](hw06-work/reports/newman/results.json), [báo cáo lỗi](hw06-work/reports/bugs.md), [CI demo](hw06-work/reports/ci-cd.md). Sáu nhóm lỗi đã có GitHub Issues [#261](https://github.com/Taylor3691/eshop-sut/issues/261)–[#266](https://github.com/Taylor3691/eshop-sut/issues/266) với ảnh Postman đại diện. Các case bổ sung chưa được ghi là sinh viên tự viết cho đến khi sinh viên rà và sửa.

## Bảng tự đánh giá

| STT | Tiêu chí | Điểm tối đa | Điểm tự đánh giá |
| ---: | --- | ---: | --- |
| 1 | API 1: generate, audit, extend, execute, bugs | 30 | Sinh viên điền |
| 2 | API 2: generate, audit, extend, execute, bugs | 30 | Sinh viên điền |
| 3 | API 3: generate, audit, extend, execute, bugs | 30 | Sinh viên điền |
| 4 | Agent Skill và test generator | 10 | Sinh viên điền |
| | **Tổng** | **100** | **Chưa chốt** |

Các báo cáo hiện ở Markdown; sinh viên tự xuất PDF và ZIP sau khi hoàn thiện phần rà soát cá nhân, sơ đồ tự vẽ và ảnh cần nộp.
