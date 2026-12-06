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
- [F07: TC-CART-006 chạy từ collection đã import trong Postman, trả 401](../evidence/postman/F07-imported-TC-CART-006-401.png). Môi trường `HW06 local Danh` đặt `baseUrl` và `studentId`; [ảnh collection](../evidence/postman/collection-imported-129.png) hiển thị ba folder, 129 request. Ảnh Console trong lần chạy này có các request chuẩn bị fixture; kết quả 401 là của request chính.
- [F17: thiếu JWT, API trả 401 và Console ghi MSSV](../evidence/postman/F17-no-token-and-header.png).
- F07, thêm lại sản phẩm: [giỏ ban đầu rỗng](../evidence/postman/BUG-03-cart-before-empty.png), [thêm lần 1](../evidence/postman/BUG-03-add-product-first-200.png), [thêm lần 2](../evidence/postman/BUG-03-add-product-second-200.png), [giỏ có hai dòng](../evidence/postman/BUG-03-cart-two-lines-after-duplicate.png).
- [F07: header `Basic <JWT>` vẫn được chấp nhận](../evidence/postman/BUG-04-basic-scheme-accepted-200.png).
- F17: [user tạo coupon Admin](../evidence/postman/BUG-05-user-created-admin-coupon-200.png) và [discount âm vẫn được tạo](../evidence/postman/BUG-06-negative-discount-200.png). SQLite thử nghiệm xác nhận hai bản ghi tương ứng ID 6 và 7.

Các ảnh này là lượt tái hiện riêng trong ứng dụng Postman, không phải ảnh của lượt chạy Newman ở trên. Request giỏ hàng thử trước khi token được chuẩn bị trả `401`; đó là lỗi chuẩn bị fixture, không đưa vào bằng chứng lỗi SUT. Lần thử header Basic bằng pre-request script cũng không được Postman gửi đi; ảnh BUG-04 được chụp sau khi đặt header trực tiếp và xác nhận phản hồi `200`.

## Tính năng Postman/Newman đã dùng

- Collection chia ba folder API, 129 request đặt tên theo ID case. Collection đã được import vào Postman workspace và môi trường `HW06 local Danh` có `baseUrl`, `studentId`; Newman dùng environment riêng với thông tin tài khoản thử.
- Pre-request scripts tạo fixture, lấy JWT và gắn header; test scripts kiểm phản hồi và trạng thái giỏ. Mọi request phụ do script gửi cũng gắn MSSV.
- Collection chạy bằng Newman; xuất JSON riêng và HTML chia sẻ. Đã dùng Postman workspace, collection, environment, variables, pre-request scripts, test scripts và Console. Chưa dùng monitor, mock server hoặc data-driven CSV.

## Cách chạy lại

Khởi động backend trên bản sao dữ liệu thử tại `127.0.0.1:3000`, chạy `node postman/prepare_expired_env.js` để tạo JWT hết hạn trong `.runtime/`, điền MSSV và tài khoản thử vào environment riêng rồi chạy collection bằng Newman. `postman/build_collection.py` sinh lại collection; `postman/summarize_newman.py` tạo tóm tắt từ JSON Newman; `postman/sanitize_newman_html.py` ẩn JWT trước khi chia sẻ HTML. Không commit environment đã điền JWT hoặc mật khẩu.
