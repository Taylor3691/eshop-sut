# Báo cáo tổng kết kiểm thử API

**Sinh viên:** Võ Hoàng Danh · **MSSV:** 23120117  
**Phạm vi:** F01 `POST /api/register`, F07 `POST /api/cart`, F17 `POST /api/admin/coupons`.

| Nội dung | F01 | F07 | F17 | Tổng |
| --- | ---: | ---: | ---: | ---: |
| Case AI sinh | 43 | 39 | 47 | 129 |
| Case AI gợi ý bổ sung, chờ sinh viên sửa/chọn | 5 | 5 | 5 | 15 |
| Case trong collection đã chạy | 43 | 39 | 47 | 129 |
| Pass | 11 | 8 | 10 | 29 |
| Fail | 19 | 3 | 22 | 44 |
| Observed, chưa đủ chấm | 13 | 28 | 15 | 56 |
| Blocked | 0 | 0 | 0 | 0 |

Lượt Newman ngày 06/12/2026 đã gửi 611 request tới `127.0.0.1:3000`, tất cả có header MSSV thật. [Chi tiết thực thi](execution.md) và [HTML Newman](newman/all.html). Sáu **nhóm lỗi** được đối chiếu trong [bug report](bugs.md) và GitHub Issues [#261](https://github.com/Taylor3691/eshop-sut/issues/261)–[#266](https://github.com/Taylor3691/eshop-sut/issues/266), mỗi issue có ảnh Postman của biến thể được tái hiện; các case Fail không được đếm thành 44 lỗi riêng.

**Giới hạn:** phần audit cuối, năm case do chính sinh viên chọn/viết lại cho từng API, sơ đồ tự thiết kế/tự vẽ và run xanh cùng ảnh CI vẫn cần hoàn tất. Các case `Observed` cần bổ sung assertion hoặc oracle trước khi chốt kết quả.
