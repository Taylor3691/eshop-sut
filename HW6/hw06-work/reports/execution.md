# Thực thi API test trên SUT cục bộ

**Người thực hiện:** Võ Hoàng Danh · **MSSV:** 23120117  
**Lượt chạy:** 06/12/2026, 20:10:49–20:11:10 (GMT+7)<br>
**SUT:** bản sao backend tại `127.0.0.1:3000`, SQLite thử nghiệm riêng. Mã nguồn gốc không bị sửa khi chạy.

Collection có 129 case AI sinh cho ba API. Newman thực hiện 611 HTTP request, gồm cả request chuẩn bị, kiểm tra và dọn dữ liệu. Tệp JSON gốc của Newman được giữ riêng vì chứa dữ liệu xác thực; [báo cáo HTML đã ẩn JWT](newman/all.html) và [tóm tắt đã lọc](newman/results.json) là chứng cứ chia sẻ được. Kiểm tra JSON gốc cho thấy cả **611/611 request** có đúng một header `X-Student-Id: 23120117` và đều tới `127.0.0.1:3000`. Tổng 464 assertion, 44 thất bại.

| API | Case trong collection | Pass | Fail | Observed | Blocked |
| --- | ---: | ---: | ---: | ---: | ---: |
| F01 · Register | 43 | 11 | 19 | 13 | 0 |
| F07 · Cart | 39 | 8 | 3 | 28 | 0 |
| F17 · Coupon | 47 | 10 | 22 | 15 | 0 |
| **Tổng** | **129** | **29** | **44** | **56** | **0** |

`Pass` nghĩa là assertion đã chạy và đạt. `Fail` nghĩa là assertion thất bại; cần đối chiếu oracle trước khi kết luận lỗi sản phẩm. `Observed` nghĩa là request đã chạy nhưng collection chưa có đủ oracle hoặc bước xác minh để chấm Pass/Fail. Hai case JWT hết hạn thật `TC-CART-010` và `TC-COUPON-007` đã chạy và Pass. Không tính `Observed` là Pass.

Các case F01 và F17 bị từ chối dựa trên ràng buộc FR-01/FR-17 trong README. Collection kiểm mã phản hồi ở lượt chạy này; việc chứng minh **không có side effect** cần đối chiếu DB trước/sau hoặc endpoint đọc dữ liệu. Với F07, collection dùng `GET /api/cart` để kiểm việc cộng số lượng. Các case bổ sung AI đề xuất (15 case) chưa được đưa vào collection và chưa chạy.

## Ảnh Postman từ lượt tái hiện

- [F01: pre-request script ghi MSSV trong Console](../evidence/postman/F01-invalid-email-and-header.png).
- [F01: email sai định dạng được API chấp nhận](../evidence/postman/BUG-01-invalid-email-200.png).
- F01, email trùng: [lần đăng ký thứ nhất](../evidence/postman/BUG-02-valid-email-first-200.png) và [lần thứ hai](../evidence/postman/BUG-02-valid-email-second-200.png). SQLite thử nghiệm có hai bản ghi cùng email, ID 5 và 6.
- [F07: thiếu JWT, API trả 401 và Console ghi MSSV](../evidence/postman/F07-no-token-and-header.png).
- [F17: thiếu JWT, API trả 401 và Console ghi MSSV](../evidence/postman/F17-no-token-and-header.png).

Các ảnh này là lượt tái hiện riêng trong ứng dụng Postman, không phải ảnh của lượt chạy Newman ở trên. Request giỏ hàng thử trước khi token được chuẩn bị trả `401`; đó là lỗi chuẩn bị fixture, không đưa vào bằng chứng lỗi SUT.

## Tính năng Postman/Newman đã dùng

- Collection chia ba folder API, 129 request đặt tên theo ID case; environment dùng `baseUrl`, `studentId` và thông tin tài khoản thử.
- Pre-request scripts tạo fixture, lấy JWT và gắn header; test scripts kiểm phản hồi và trạng thái giỏ. Mọi request phụ do script gửi cũng gắn MSSV.
- Collection chạy bằng Newman; xuất JSON riêng và HTML chia sẻ. Chưa dùng Postman workspace online, monitor, mock server hoặc data-driven CSV; không ghi những tính năng đó là đã dùng.

## Cách chạy lại

Khởi động backend trên bản sao dữ liệu thử tại `127.0.0.1:3000`, chạy `node postman/prepare_expired_env.js` để tạo JWT hết hạn trong `.runtime/`, điền MSSV và tài khoản thử vào environment riêng rồi chạy collection bằng Newman. `postman/build_collection.py` sinh lại collection; `postman/summarize_newman.py` tạo tóm tắt từ JSON Newman; `postman/sanitize_newman_html.py` ẩn JWT trước khi chia sẻ HTML. Không commit environment đã điền JWT hoặc mật khẩu.
