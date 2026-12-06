# Lỗi đã đối chiếu từ lượt chạy cục bộ

Nguồn: [kết quả Newman](newman/results.json), [HTML](newman/all.html), `README.md` FR-01/FR-07/FR-12/FR-17 và `backend/server.js` / `backend/database.js`. Sáu nhóm lỗi đã có GitHub Issues kèm ảnh chụp Postman của biến thể được tái hiện. Số 44 là số case Fail, không phải 44 lỗi độc lập. Các biến thể ngoài ảnh đại diện cần xác minh hậu điều kiện riêng.

## BUG-01 · Đăng ký chấp nhận dữ liệu bắt buộc không hợp lệ

**GitHub Issue:** [#261 · Email sai định dạng](https://github.com/Taylor3691/eshop-sut/issues/261).

- **Case:** `TC-REGISTER-005–007`, `011–017`, `021–024`, `027–030` (18 Fail).
- **Tái hiện:** gửi `POST /api/register` với một trong các biến thể thiếu/rỗng/null của `name`, `email` hoặc `password`, email sai định dạng hay mật khẩu không đạt FR-01.
- **Mong đợi:** từ chối đăng ký; không tạo tài khoản.
- **Thực tế:** API trả HTTP 200. Handler `register` chèn trực tiếp ba trường vào bảng `users` mà không validate; bảng cho phép `NULL` ở các cột này. Cần chụp thêm hậu điều kiện DB để xác nhận tác động của từng case.
- **Ảnh Postman:** [email sai định dạng được chấp nhận](../evidence/postman/BUG-01-invalid-email-200.png). SQLite thử nghiệm có 2 dòng với email `sai-dinh-dang` sau hai request; ảnh chỉ minh họa biến thể email sai định dạng.
- **Mức độ đề xuất:** High.

## BUG-02 · Email trùng vẫn đăng ký thành công

**GitHub Issue:** [#262 · Email trùng](https://github.com/Taylor3691/eshop-sut/issues/262).

- **Case:** `TC-REGISTER-002`.
- **Tái hiện:** đăng ký hai lần với cùng email trong môi trường thử.
- **Mong đợi:** lần thứ hai bị từ chối, không có bản ghi thứ hai.
- **Thực tế:** request thứ hai trả HTTP 200. Bảng `users.email` không có ràng buộc `UNIQUE`; handler cũng không kiểm trùng.
- **Ảnh Postman:** [lần đầu, ID 5](../evidence/postman/BUG-02-valid-email-first-200.png) · [lần hai, ID 6](../evidence/postman/BUG-02-valid-email-second-200.png). SQLite thử nghiệm xác nhận hai dòng ID 5 và 6 cùng email `hw6-duplicate-23120117@example.com`.
- **Mức độ đề xuất:** High.

## BUG-03 · Thêm lại sản phẩm tạo dòng giỏ mới

**GitHub Issue:** [#263 · Hai dòng giỏ](https://github.com/Taylor3691/eshop-sut/issues/263).

- **Case:** `TC-CART-002`, `TC-CART-004`.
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

- **Case:** `TC-COUPON-008`, `TC-COUPON-009`, `TC-COUPON-010` (case 010 cũng liên quan BUG-04).
- **Tái hiện:** user thường gửi `POST /api/admin/coupons` với JWT hợp lệ; thử thêm `role: admin` trong body.
- **Mong đợi:** từ chối theo FR-12/SEC-03.
- **Thực tế:** HTTP 200. Route chỉ gọi `authenticateToken` và không kiểm `req.user.role`. Có thể tạo mã với scheme Basic vì middleware bỏ qua tên scheme.
- **Ảnh Postman:** [user thường tạo coupon qua endpoint Admin, nhận 200 và ID 6](../evidence/postman/BUG-05-user-created-admin-coupon-200.png). JWT thử nghiệm được lấy từ đăng nhập `test@eshop.com` (role `user`); SQLite thử nghiệm có bản ghi ID 6, mã `HW6USERROLE23120117`.
- **Mức độ đề xuất:** Critical.

## BUG-06 · Coupon thiếu trường bắt buộc hoặc giá trị ngoài miền vẫn được tạo

**GitHub Issue:** [#266 · Discount âm](https://github.com/Taylor3691/eshop-sut/issues/266).

- **Case:** `TC-COUPON-012–014`, `017`, `019–021`, `023–026`, `030–031`, `033–035`, `039–041` (19 Fail).
- **Tái hiện:** gửi một trường coupon bắt buộc thiếu, rỗng, `null` hoặc giá trị sai miền nêu trong FR-17.
- **Mong đợi:** từ chối và không tạo mã.
- **Thực tế:** API trả HTTP 200. Handler chèn trường vào SQLite không validate; biểu thức `max_uses_per_user || 1` còn biến `0` thành `1`. Issue #266 chứng minh riêng biến thể discount âm; các nhóm biến thể khác cần ghi body/response và hậu điều kiện trước khi kết luận từng lỗi.
- **Ảnh Postman:** [discount_value = -5 vẫn tạo coupon ID 7](../evidence/postman/BUG-06-negative-discount-200.png). SQLite thử nghiệm lưu giá trị `-5` cho mã `HW6NEGATIVE23120117`; ảnh minh họa riêng biến thể số âm.
- **Mức độ đề xuất:** High.

**Chưa kết luận:** các case `Observed`, dữ liệu password ở DB (SEC-01) và các giả định chưa được đặc tả. Hai case JWT hết hạn (`TC-CART-010`, `TC-COUPON-007`) đã Pass trong lượt chạy mới. Không lấy các case chưa đủ xác minh làm issue.
