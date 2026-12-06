# Lỗi đã đối chiếu từ lượt chạy cục bộ

Nguồn: [kết quả Newman](newman/results.json), [HTML](newman/all.html), `README.md` FR-01/FR-07/FR-12/FR-17 và `backend/server.js` / `backend/database.js`. Đây là **nhóm lỗi để mở GitHub Issues**; chưa có ảnh nên chưa đăng Issues. Số 44 là số case Fail, không phải 44 lỗi độc lập. Mỗi issue cần ảnh chụp thực từ lần tái hiện, liên kết run và mã case.

## BUG-01 · Đăng ký chấp nhận dữ liệu bắt buộc không hợp lệ

- **Case:** `TC-REGISTER-005–007`, `011–017`, `021–024`, `027–030` (18 Fail).
- **Tái hiện:** gửi `POST /api/register` với một trong các biến thể thiếu/rỗng/null của `name`, `email` hoặc `password`, email sai định dạng hay mật khẩu không đạt FR-01.
- **Mong đợi:** từ chối đăng ký; không tạo tài khoản.
- **Thực tế:** API trả HTTP 200. Handler `register` chèn trực tiếp ba trường vào bảng `users` mà không validate; bảng cho phép `NULL` ở các cột này. Cần chụp thêm hậu điều kiện DB để xác nhận tác động của từng case.
- **Mức độ đề xuất:** High.

## BUG-02 · Email trùng vẫn đăng ký thành công

- **Case:** `TC-REGISTER-002`.
- **Tái hiện:** đăng ký hai lần với cùng email trong môi trường thử.
- **Mong đợi:** lần thứ hai bị từ chối, không có bản ghi thứ hai.
- **Thực tế:** request thứ hai trả HTTP 200. Bảng `users.email` không có ràng buộc `UNIQUE`; handler cũng không kiểm trùng. Cần bổ sung ảnh/đếm DB trước khi mở issue.
- **Mức độ đề xuất:** High.

## BUG-03 · Thêm lại sản phẩm tạo dòng giỏ mới

- **Case:** `TC-CART-002`, `TC-CART-004`.
- **Tái hiện:** cùng user thêm P1 hai lần, đọc `GET /api/cart`.
- **Mong đợi:** một dòng P1, số lượng cộng dồn theo FR-07.
- **Thực tế:** giỏ có hai dòng P1. Handler dùng `userCarts[userId].push(req.body)` không tìm dòng cũ.
- **Mức độ đề xuất:** Medium.

## BUG-04 · API giỏ chấp nhận Authorization scheme sai

- **Case:** `TC-CART-011`.
- **Tái hiện:** gửi token JWT hợp lệ nhưng header `Authorization: Basic <token>`.
- **Mong đợi:** từ chối vì API spec yêu cầu `Bearer <token>`.
- **Thực tế:** trả HTTP 200. Middleware tách phần thứ hai của header rồi `jwt.verify`, không kiểm scheme.
- **Mức độ đề xuất:** Medium.

## BUG-05 · User thường tạo được coupon Admin

- **Case:** `TC-COUPON-008`, `TC-COUPON-009`, `TC-COUPON-010` (case 010 cũng liên quan BUG-04).
- **Tái hiện:** user thường gửi `POST /api/admin/coupons` với JWT hợp lệ; thử thêm `role: admin` trong body.
- **Mong đợi:** từ chối theo FR-12/SEC-03.
- **Thực tế:** HTTP 200. Route chỉ gọi `authenticateToken` và không kiểm `req.user.role`. Có thể tạo mã với scheme Basic vì middleware bỏ qua tên scheme. Cần chụp danh sách coupon trước/sau để chứng minh side effect.
- **Mức độ đề xuất:** Critical.

## BUG-06 · Coupon thiếu trường bắt buộc hoặc giá trị ngoài miền vẫn được tạo

- **Case:** `TC-COUPON-012–014`, `017`, `019–021`, `023–026`, `030–031`, `033–035`, `039–041` (19 Fail).
- **Tái hiện:** gửi một trường coupon bắt buộc thiếu, rỗng, `null` hoặc giá trị sai miền nêu trong FR-17.
- **Mong đợi:** từ chối và không tạo mã.
- **Thực tế:** API trả HTTP 200. Handler chèn trường vào SQLite không validate; biểu thức `max_uses_per_user || 1` còn biến `0` thành `1`. Cần ghi body/response đã che dữ liệu riêng và hậu điều kiện cho từng nhóm biến thể trước khi đăng issue.
- **Mức độ đề xuất:** High.

**Chưa kết luận:** các case `Observed`, hai case thiếu JWT hết hạn thật, dữ liệu password ở DB (SEC-01) và các giả định chưa được đặc tả. Không lấy các case đó làm issue khi thiếu xác minh.
