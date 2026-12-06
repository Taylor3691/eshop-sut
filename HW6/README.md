# HW06 · API Testing · Võ Hoàng Danh (23120117)

Ba API: F01 `POST /api/register`, F07 `POST /api/cart`, F17 `POST /api/admin/coupons`. [Phạm vi](Scope_API.md), [hướng dẫn thư mục](hw06-guide/README.md), [báo cáo chính](hw06-work/reports/main-report.md) và [tiến độ](hw06-work/checklist.md).

## Test summary

| Chỉ số | F01 | F07 | F17 | Tổng |
| --- | ---: | ---: | ---: | ---: |
| Case AI sinh | 43 | 39 | 47 | 129 |
| Case AI gợi ý bổ sung, chờ sinh viên xem xét | 5 | 5 | 5 | 15 |
| Case đã gửi request | 43 | 39 | 47 | 129 |
| Pass | 11 | 8 | 10 | 29 |
| Fail | 19 | 3 | 22 | 44 |
| Observed, chưa đủ chấm | 13 | 28 | 15 | 56 |
| Blocked | 0 | 0 | 0 | 0 |

Newman đã gửi 611 request tới SUT thử cục bộ; [HTML](hw06-work/reports/newman/all.html), [kết quả chi tiết](hw06-work/reports/newman/results.json). [Sáu nhóm lỗi](hw06-work/reports/bugs.md) đã có ảnh Postman và GitHub Issues [#261](https://github.com/Taylor3691/eshop-sut/issues/261)–[#266](https://github.com/Taylor3691/eshop-sut/issues/266). Cần rà tiếp các biến thể ngoài ảnh đại diện. Không coi `Observed` là Pass.

## Bảng tự đánh giá

| STT | Tiêu chí | Điểm tối đa | Điểm tự đánh giá |
| ---: | --- | ---: | --- |
| 1 | API 1: generate, audit, extend, execute, bugs | 30 | Sinh viên điền sau khi hoàn tất |
| 2 | API 2: generate, audit, extend, execute, bugs | 30 | Sinh viên điền sau khi hoàn tất |
| 3 | API 3: generate, audit, extend, execute, bugs | 30 | Sinh viên điền sau khi hoàn tất |
| 4 | Agent Skill và test generator | 10 | Sinh viên điền sau khi hoàn tất |
| | **Tổng** | **100** | **Chưa chốt** |

Các phần cần sinh viên trực tiếp kiểm tra và hoàn thiện được ghi trong [checklist](hw06-work/checklist.md). Các báo cáo nội dung hiện giữ dạng Markdown; sinh viên sẽ tự xuất PDF sau khi chốt bài. Chưa có ZIP nộp Moodle vì hai run CI/CD và ảnh CI chưa đủ.
