# Lỗi đã đối chiếu từ lượt chạy cục bộ

Nguồn: [kết quả Newman](newman/results.json), [HTML](newman/all.html), `README.md` FR-01/FR-07/FR-12/FR-17 và `backend/server.js` / `backend/database.js`. Trên SUT gốc có 72 case Fail; đây là số case, không phải 72 lỗi độc lập. Tám nhóm dưới đây đã có GitHub Issues và ảnh chụp Postman của biến thể đại diện. Các biến thể khác được nêu đúng phạm vi chứng cứ có sẵn.

## BUG-01 · Đăng ký chấp nhận dữ liệu bắt buộc không hợp lệ

**GitHub Issue:** [#261 · Email sai định dạng](https://github.com/Taylor3691/eshop-sut/issues/261).

- **Case đại diện:** `TC-REGISTER-003`, `005–007`, `011–017`, `021–024`, `027–030`, `039`.
- **Tái hiện:** gửi `POST /api/register` với một trong các biến thể thiếu/rỗng/null của `name`, `email` hoặc `password`, email sai định dạng hay mật khẩu không đạt FR-01.
- **Mong đợi:** từ chối đăng ký; không tạo tài khoản.
- **Thực tế:** API trả HTTP 200. Handler `register` chèn trực tiếp ba trường vào bảng `users` mà không validate; bảng cho phép `NULL` ở các cột này. Cần chụp thêm hậu điều kiện DB để xác nhận tác động của từng case.
- **Ảnh Postman:** [email sai định dạng được chấp nhận](../evidence/postman/BUG-01-invalid-email-200.png). SQLite thử nghiệm có 2 dòng với email `sai-dinh-dang` sau hai request; ảnh chỉ minh họa biến thể email sai định dạng.
- **Mức độ đề xuất:** High.

## BUG-02 · Email trùng vẫn đăng ký thành công

**GitHub Issue:** [#262 · Email trùng](https://github.com/Taylor3691/eshop-sut/issues/262).

- **Case đại diện:** `TC-REGISTER-002`, `044`.
- **Tái hiện:** đăng ký hai lần với cùng email trong môi trường thử.
- **Mong đợi:** lần thứ hai bị từ chối, không có bản ghi thứ hai.
- **Thực tế:** request thứ hai trả HTTP 200. Bảng `users.email` không có ràng buộc `UNIQUE`; handler cũng không kiểm trùng.
- **Ảnh Postman:** [lần đầu, ID 5](../evidence/postman/BUG-02-valid-email-first-200.png) · [lần hai, ID 6](../evidence/postman/BUG-02-valid-email-second-200.png). SQLite thử nghiệm xác nhận hai dòng ID 5 và 6 cùng email `hw6-duplicate-23120117@example.com`.
- **Mức độ đề xuất:** High.

## BUG-03 · Thêm lại sản phẩm tạo dòng giỏ mới

**GitHub Issue:** [#263 · Hai dòng giỏ](https://github.com/Taylor3691/eshop-sut/issues/263).

- **Case đại diện:** `TC-CART-002`, `TC-CART-004`, `TC-CART-042`.
- **Tái hiện:** cùng user thêm P1 hai lần, đọc `GET /api/cart`.
- **Mong đợi:** một dòng P1, số lượng cộng dồn theo FR-07.
- **Thực tế:** giỏ có hai dòng P1. Handler dùng `userCarts[userId].push(req.body)` không tìm dòng cũ.
- **Ảnh Postman:** [giỏ ban đầu rỗng](../evidence/postman/BUG-03-cart-before-empty.png), [thêm lần 1](../evidence/postman/BUG-03-add-product-first-200.png), [thêm lần 2](../evidence/postman/BUG-03-add-product-second-200.png), [GET trả hai dòng cùng sản phẩm](../evidence/postman/BUG-03-cart-two-lines-after-duplicate.png).
- **Mức độ đề xuất:** Medium.

## BUG-04 · API giỏ chấp nhận Authorization scheme sai

**GitHub Issue:** [#264 · Basic scheme](https://github.com/Taylor3691/eshop-sut/issues/264).

- **Case:** `TC-CART-011`.
- **Tái hiện:** gửi token JWT hợp lệ nhưng header `Authorization: Basic <token>`.
- **Mong đợi:** từ chối vì API spec yêu cầu `Bearer <token>`.
- **Thực tế:** trả HTTP 200. Middleware tách phần thứ hai của header rồi `jwt.verify`, không kiểm scheme.
- **Ảnh Postman:** [header `Authorization: Basic …` và phản hồi 200](../evidence/postman/BUG-04-basic-scheme-accepted-200.png). Ảnh chỉ hiện phần đầu JWT, không lộ token đầy đủ. Lần thử đầu bằng pre-request script trả 401 vì Postman không gửi header đó; kết quả này đã loại khỏi bằng chứng lỗi.
- **Mức độ đề xuất:** Medium.

## BUG-05 · User thường tạo được coupon Admin

**GitHub Issue:** [#265 · User tạo coupon Admin](https://github.com/Taylor3691/eshop-sut/issues/265).

- **Case đại diện:** `TC-COUPON-008`, `TC-COUPON-009`, `TC-COUPON-010`, `TC-COUPON-052` (case 010 cũng liên quan BUG-04).
- **Tái hiện:** user thường gửi `POST /api/admin/coupons` với JWT hợp lệ; thử thêm `role: admin` trong body.
- **Mong đợi:** từ chối theo FR-12/SEC-03.
- **Thực tế:** HTTP 200. Route chỉ gọi `authenticateToken` và không kiểm `req.user.role`. Có thể tạo mã với scheme Basic vì middleware bỏ qua tên scheme.
- **Ảnh Postman:** [user thường tạo coupon qua endpoint Admin, nhận 200 và ID 6](../evidence/postman/BUG-05-user-created-admin-coupon-200.png). JWT thử nghiệm được lấy từ đăng nhập `test@eshop.com` (role `user`); SQLite thử nghiệm có bản ghi ID 6, mã `HW6USERROLE23120117`.
- **Mức độ đề xuất:** Critical.

## BUG-06 · Coupon thiếu trường bắt buộc hoặc giá trị ngoài miền vẫn được tạo

**GitHub Issue:** [#266 · Discount âm](https://github.com/Taylor3691/eshop-sut/issues/266).

- **Case đại diện:** `TC-COUPON-003`, `012–014`, `017`, `019–021`, `023–026`, `030–031`, `033–035`, `039–041`.
- **Tái hiện:** gửi một trường coupon bắt buộc thiếu, rỗng, `null` hoặc giá trị sai miền nêu trong FR-17.
- **Mong đợi:** từ chối và không tạo mã.
- **Thực tế:** API trả HTTP 200. Handler chèn trường vào SQLite không validate; biểu thức `max_uses_per_user || 1` còn biến `0` thành `1`. Issue #266 chứng minh riêng biến thể discount âm; các nhóm biến thể khác cần ghi body/response và hậu điều kiện trước khi kết luận từng lỗi.
- **Ảnh Postman:** [discount_value = -5 vẫn tạo coupon ID 7](../evidence/postman/BUG-06-negative-discount-200.png). SQLite thử nghiệm lưu giá trị `-5` cho mã `HW6NEGATIVE23120117`; ảnh minh họa riêng biến thể số âm.
- **Mức độ đề xuất:** High.

## BUG-07 · Giỏ hàng chấp nhận body không hợp lệ

**GitHub Issue:** [#267 · Body thiếu id](https://github.com/Taylor3691/eshop-sut/issues/267).

- **Case đại diện:** `TC-CART-013`, `015–023`, `025–028`, `030–036`.
- **Quy tắc chấm:** theo [Scope_API](../../Scope_API.md), người học chọn từ chối body thiếu, sai kiểu hoặc sai miền bằng 4xx và giữ nguyên giỏ.
- **Thực tế:** handler `POST /api/cart` đẩy nguyên body vào giỏ, nhiều request trả 200. Case kiểm cả mã HTTP và trạng thái giỏ trước/sau. Đây là phát hiện theo quy tắc bổ sung đã ghi rõ, không gán nhầm cho nội dung API spec gốc.
- **Ảnh Postman:** [TC-CART-015, fixture đạt, HTTP 200 thay vì 4xx](../evidence/postman/BUG-07-cart-invalid-body-200.jpg).

## BUG-08 · Response đăng nhập trả trường password của tài khoản mới

**GitHub Issue:** [#268 · Password plaintext trong response](https://github.com/Taylor3691/eshop-sut/issues/268).

- **Case:** `TC-REGISTER-048`.
- **Tái hiện:** đăng ký tài khoản thử hợp lệ, sau đó đăng nhập; đọc JSON response.
- **Mong đợi:** response không chứa mật khẩu plaintext đã gửi lúc đăng ký.
- **Thực tế:** SUT gốc lưu password plaintext vào DB rồi trả cả object `user` khi đăng nhập, nên response chứa password. Case có assertion so trực tiếp với mật khẩu fixture.
- **Ảnh Postman:** [TC-REGISTER-048, fixture đạt, assertion phát hiện plaintext](../evidence/postman/BUG-08-login-plaintext-test-fail.jpg).

Hai case JWT hết hạn (`TC-CART-010`, `TC-COUPON-007`) đã Pass. Ảnh hiện có chỉ chứng minh đúng biến thể được hiển thị; không thay cho việc rà thủ công toàn bộ case.
