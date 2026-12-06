# Thực thi API test trên SUT cục bộ

**Người thực hiện:** Võ Hoàng Danh · **MSSV:** 23120117  
**Lượt chạy:** 06/12/2026, 18:53:46–18:54:08 (GMT+7)  
**SUT:** bản sao backend tại `127.0.0.1:3000`, SQLite thử nghiệm riêng. Mã nguồn gốc không bị sửa khi chạy.

Collection có 129 case AI sinh cho ba API. Newman thực hiện 602 HTTP request, gồm cả request chuẩn bị, kiểm tra và dọn dữ liệu. Tệp JSON gốc của Newman được giữ riêng vì chứa dữ liệu xác thực; [báo cáo HTML](newman/all.html) và [tóm tắt đã lọc](newman/results.json) là chứng cứ chia sẻ được. Kiểm tra JSON gốc cho thấy cả **602/602 request** có đúng một header `X-Student-Id: 23120117` và đều tới `127.0.0.1:3000`. Tổng 456 assertion, 44 thất bại.

| API | Case trong collection | Pass | Fail | Observed | Blocked |
| --- | ---: | ---: | ---: | ---: | ---: |
| F01 · Register | 43 | 11 | 19 | 13 | 0 |
| F07 · Cart | 39 | 7 | 3 | 28 | 1 |
| F17 · Coupon | 47 | 9 | 22 | 15 | 1 |
| **Tổng** | **129** | **27** | **44** | **56** | **2** |

`Pass` nghĩa là assertion đã chạy và đạt. `Fail` nghĩa là assertion thất bại; cần đối chiếu oracle trước khi kết luận lỗi sản phẩm. `Observed` nghĩa là request đã chạy nhưng collection chưa có đủ oracle hoặc bước xác minh để chấm Pass/Fail. `Blocked` là case chưa thực hiện do thiếu JWT hết hạn thật: `TC-CART-010`, `TC-COUPON-007`. Không tính `Observed` hay `Blocked` là Pass.

Các case F01 và F17 bị từ chối dựa trên ràng buộc FR-01/FR-17 trong README. Collection kiểm mã phản hồi ở lượt chạy này; việc chứng minh **không có side effect** cần đối chiếu DB trước/sau hoặc endpoint đọc dữ liệu. Với F07, collection dùng `GET /api/cart` để kiểm việc cộng số lượng. Các case bổ sung AI đề xuất (15 case) chưa được đưa vào collection và chưa chạy.

## Tính năng Postman/Newman đã dùng

- Collection chia ba folder API, 129 request đặt tên theo ID case; environment dùng `baseUrl`, `studentId` và thông tin tài khoản thử.
- Pre-request scripts tạo fixture, lấy JWT và gắn header; test scripts kiểm phản hồi và trạng thái giỏ. Mọi request phụ do script gửi cũng gắn MSSV.
- Collection chạy bằng Newman; xuất JSON riêng và HTML chia sẻ. Chưa dùng Postman workspace online, monitor, mock server hoặc data-driven CSV; không ghi những tính năng đó là đã dùng.

## Cách chạy lại

Khởi động backend trên bản sao dữ liệu thử tại `127.0.0.1:3000`, điền environment cá nhân ở ngoài Git, sau đó chạy collection bằng Newman. `postman/build_collection.py` sinh lại collection; `postman/summarize_newman.py` tạo tóm tắt từ JSON Newman. Không commit environment đã điền JWT hoặc mật khẩu.
