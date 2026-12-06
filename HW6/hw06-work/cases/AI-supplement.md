# Case bổ sung do AI đề xuất — cần sinh viên rà soát

Đây là **15 case do AI đề xuất**, không tự động đáp ứng yêu cầu 'sinh viên tự bổ sung ≥5 case/API'. Khi sinh viên chọn, sửa hoặc viết lại, cần ghi rõ nguồn và giải thích AI đã bỏ sót điều gì. Mọi case hiện `Not Run`.

| API | Case | Hành vi mới | Oracle |
| --- | --- | --- | --- |
| API-A | [TC-REGISTER-044](ai-supplement/register/TC-REGISTER-044.md) | Hai request đồng thời cùng email | INFERENCE |
| API-A | [TC-REGISTER-045](ai-supplement/register/TC-REGISTER-045.md) | ID trả về trỏ đúng tài khoản mới | INFERENCE |
| API-A | [TC-REGISTER-046](ai-supplement/register/TC-REGISTER-046.md) | Mật khẩu dài hơn nhiều so với ngưỡng tối thiểu | ASSUMPTION |
| API-A | [TC-REGISTER-047](ai-supplement/register/TC-REGISTER-047.md) | Mật khẩu có khoảng trắng nhưng đủ bốn nhóm | ASSUMPTION |
| API-A | [TC-REGISTER-048](ai-supplement/register/TC-REGISTER-048.md) | Đọc mật khẩu lưu trữ sau đăng ký | SPEC |
| API-B | [TC-CART-040](ai-supplement/cart/TC-CART-040.md) | Hai phiên JWT cùng user cùng thấy một giỏ | INFERENCE |
| API-B | [TC-CART-041](ai-supplement/cart/TC-CART-041.md) | Hai user thêm cùng SKU nhưng quantity khác | INFERENCE |
| API-B | [TC-CART-042](ai-supplement/cart/TC-CART-042.md) | Mười lượt thêm đồng thời cùng sản phẩm | ASSUMPTION |
| API-B | [TC-CART-043](ai-supplement/cart/TC-CART-043.md) | Giá client thay đổi sau lần thêm đầu | UNKNOWN |
| API-B | [TC-CART-044](ai-supplement/cart/TC-CART-044.md) | Thiếu token khi giỏ đã có hai sản phẩm | SPEC |
| API-C | [TC-COUPON-048](ai-supplement/coupon/TC-COUPON-048.md) | Hai Admin tạo đồng thời cùng code | INFERENCE |
| API-C | [TC-COUPON-049](ai-supplement/coupon/TC-COUPON-049.md) | Mã mới xuất hiện đúng một lần trong danh sách | INFERENCE |
| API-C | [TC-COUPON-050](ai-supplement/coupon/TC-COUPON-050.md) | Code có ký tự HTML | UNKNOWN |
| API-C | [TC-COUPON-051](ai-supplement/coupon/TC-COUPON-051.md) | min_order_amount lớn nhưng hợp lệ | ASSUMPTION |
| API-C | [TC-COUPON-052](ai-supplement/coupon/TC-COUPON-052.md) | User thường không xóa được coupon vừa tạo | SPEC |
