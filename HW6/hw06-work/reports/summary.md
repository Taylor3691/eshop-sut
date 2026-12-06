# Báo cáo tổng kết kiểm thử API

**Sinh viên:** Võ Hoàng Danh · **MSSV:** 23120117  
**Phạm vi:** F01 `POST /api/register`, F07 `POST /api/cart`, F17 `POST /api/admin/coupons`.

| Chỉ số trên SUT gốc | F01 | F07 | F17 | Tổng |
| --- | ---: | ---: | ---: | ---: |
| Case AI sinh | 35 | 35 | 35 | 105 |
| Case AI gợi ý bổ sung, chờ sinh viên rà | 5 | 5 | 5 | 15 |
| Case đã chạy và có kết quả cuối | 40 | 40 | 40 | 120 |
| Pass | 17 | 15 | 16 | 48 |
| Fail | 23 | 25 | 24 | 72 |

Newman đã gửi **651 request**, tất cả có `X-Student-Id: 23120117`, tới `127.0.0.1:3000`. [Kết quả từng case](newman/results.json), [HTML đã ẩn JWT](newman/all.html) và [báo cáo thực thi](execution.md) ghi bằng chứng. 72 là số **case Fail**, không phải số lỗi sản phẩm độc lập. [Báo cáo lỗi](bugs.md) phân nhóm nguyên nhân và liên kết các GitHub Issues có ảnh đại diện.

Bộ 15 case bổ sung đã chạy nhưng vẫn là đề xuất của AI. Để đáp ứng yêu cầu “sinh viên tự bổ sung”, sinh viên cần tự xem xét, sửa hoặc viết lại ít nhất năm case mỗi API, giải thích khoảng trống AI bỏ sót và xác nhận trong hồ sơ review. Báo cáo CI demo [tại đây](ci-cd.md) tách rõ SUT gốc và SUT đã sửa trên nhánh riêng.
