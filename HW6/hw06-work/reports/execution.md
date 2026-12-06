# Thực thi API test trên SUT gốc

**Sinh viên:** Võ Hoàng Danh · **MSSV:** 23120117<br>
**Lượt chạy:** 06/12/2026, 23:58:19–23:58:37 (GMT+7)<br>
**SUT:** bản sao backend gốc tại `127.0.0.1:3000`, SQLite thử nghiệm riêng.

Collection có 120 case chính: 35 case AI sinh và 5 case AI gợi ý bổ sung cho mỗi API. Newman gửi 651 request, gồm request chuẩn bị, kiểm tra và dọn dữ liệu. Kiểm JSON gốc xác nhận **651/651 request** có đúng `X-Student-Id: 23120117` và hostname `127.0.0.1:3000`. JSON gốc được giữ riêng vì chứa JWT; [HTML đã ẩn JWT](newman/all.html) và [kết quả đã lọc](newman/results.json) có thể chia sẻ. Tổng 526 assertion, 74 assertion thất bại.

| API | Case | Pass | Fail |
| --- | ---: | ---: | ---: |
| F01 · Register | 40 | 17 | 23 |
| F07 · Cart | 40 | 15 | 25 |
| F17 · Coupon | 40 | 16 | 24 |
| **Tổng** | **120** | **48** | **72** |

Mỗi case trong collection đều có oracle và assertion để chấm Pass/Fail. Hai case JWT hết hạn thật `TC-CART-010` và `TC-COUPON-007` đã chạy và Pass. Quy tắc body không hợp lệ ở F07 là quy tắc bổ sung được người học chọn; xem [Scope_API](../../Scope_API.md). 72 case Fail cần phân nhóm nguyên nhân, không được xem là 72 lỗi độc lập.

## Ảnh Postman đã có

- [Collection mới: 120 request trong ba folder F01/F07/F17](../evidence/postman/collection-imported-120.jpg).
- [F07: TC-CART-015, fixture đạt nhưng assertion 4xx thất bại](../evidence/postman/BUG-07-cart-invalid-body-200.jpg).
- [F17: TC-COUPON-008, fixture đạt nhưng user thường tạo được coupon](../evidence/postman/F17-TC-COUPON-008-test-results.jpg).
- [F01: TC-REGISTER-048, fixture đạt nhưng response đăng nhập chứa mật khẩu plaintext](../evidence/postman/BUG-08-login-plaintext-test-fail.jpg).

- [F01: email không hợp lệ và Console MSSV](../evidence/postman/F01-invalid-email-and-header.png); [email sai vẫn được chấp nhận](../evidence/postman/BUG-01-invalid-email-200.png).
- [F01: email trùng lần đầu](../evidence/postman/BUG-02-valid-email-first-200.png), [lần hai](../evidence/postman/BUG-02-valid-email-second-200.png).
- [F07: thiếu JWT, 401 và Console MSSV](../evidence/postman/F07-no-token-and-header.png); [case collection F07](../evidence/postman/F07-imported-TC-CART-006-401.png).
- [F07: giỏ trước khi thêm](../evidence/postman/BUG-03-cart-before-empty.png), [thêm lần một](../evidence/postman/BUG-03-add-product-first-200.png), [lần hai](../evidence/postman/BUG-03-add-product-second-200.png), [hai dòng trong giỏ](../evidence/postman/BUG-03-cart-two-lines-after-duplicate.png); [Basic scheme được chấp nhận](../evidence/postman/BUG-04-basic-scheme-accepted-200.png).
- [F17: thiếu JWT và Console MSSV](../evidence/postman/F17-no-token-and-header.png); [user tạo coupon Admin](../evidence/postman/BUG-05-user-created-admin-coupon-200.png); [discount âm được tạo](../evidence/postman/BUG-06-negative-discount-200.png).

Ảnh là các lượt tái hiện trong Postman, tách khỏi lượt Newman ở bảng trên. Các ảnh chỉ chứng minh biến thể hiển thị, không tự chứng minh mọi biến thể trong cùng nhóm lỗi. [Ảnh F01 có Console ghi MSSV](../evidence/postman/F01-invalid-email-and-header.png) và hai ảnh F07/F17 thiếu JWT cũng thể hiện header trong log request; ba ảnh Test Results mới cho thấy bước xác thực fixture đạt trước assertion lỗi.

## Cách chạy lại

Khởi động backend trên bản sao dữ liệu thử tại `127.0.0.1:3000`; chạy `node postman/prepare_expired_env.js` để tạo JWT hết hạn trong `.runtime/`, rồi chạy full collection bằng Newman với environment riêng và `studentId=23120117`. `postman/summarize_newman.py` lọc kết quả JSON và `postman/sanitize_newman_html.py` ẩn JWT trước khi chia sẻ. Không commit JWT, mật khẩu hoặc Newman JSON gốc.
