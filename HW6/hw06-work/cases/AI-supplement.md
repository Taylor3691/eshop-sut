# Case bổ sung do AI đề xuất — cần sinh viên rà soát

Đây là **15 case do AI đề xuất**, không tự động đáp ứng yêu cầu 'sinh viên tự bổ sung ≥5 case/API'. Khi sinh viên chọn, sửa hoặc viết lại, cần ghi rõ nguồn và giải thích AI đã bỏ sót điều gì. Trạng thái chạy được ghi trong báo cáo Newman.

| API | Case | Hành vi mới | Oracle |
| --- | --- | --- | --- |
| API-A | [TC-REGISTER-044](ai-supplement/register/TC-REGISTER-044.md) | Hai request đồng thời cùng email | INFERENCE |
| API-A | [TC-REGISTER-045](ai-supplement/register/TC-REGISTER-045.md) | ID trả về trỏ đúng tài khoản mới | INFERENCE |
| API-A | [TC-REGISTER-046](ai-supplement/register/TC-REGISTER-046.md) | Mật khẩu dài hơn ngưỡng tối thiểu | INFERENCE |
| API-A | [TC-REGISTER-047](ai-supplement/register/TC-REGISTER-047.md) | Mật khẩu có hai ký tự đặc biệt được phép | INFERENCE |
| API-A | [TC-REGISTER-048](ai-supplement/register/TC-REGISTER-048.md) | Đăng nhập sau đăng ký không trả mật khẩu plaintext | INFERENCE |
| API-B | [TC-CART-040](ai-supplement/cart/TC-CART-040.md) | Hai phiên JWT cùng user cùng thấy một giỏ | INFERENCE |
| API-B | [TC-CART-041](ai-supplement/cart/TC-CART-041.md) | Hai user thêm cùng SKU nhưng quantity khác | INFERENCE |
| API-B | [TC-CART-042](ai-supplement/cart/TC-CART-042.md) | Mười lượt thêm tuần tự cùng sản phẩm | INFERENCE |
| API-B | [TC-CART-043](ai-supplement/cart/TC-CART-043.md) | Request thiếu token và body sai không đổi giỏ | SPEC |
| API-B | [TC-CART-044](ai-supplement/cart/TC-CART-044.md) | Thiếu token khi giỏ đã có hai sản phẩm | SPEC |
| API-C | [TC-COUPON-048](ai-supplement/coupon/TC-COUPON-048.md) | Hai Admin tạo đồng thời cùng code | INFERENCE |
| API-C | [TC-COUPON-049](ai-supplement/coupon/TC-COUPON-049.md) | Mã mới xuất hiện đúng một lần trong danh sách | INFERENCE |
| API-C | [TC-COUPON-050](ai-supplement/coupon/TC-COUPON-050.md) | Xóa rồi tạo lại cùng code | INFERENCE |
| API-C | [TC-COUPON-051](ai-supplement/coupon/TC-COUPON-051.md) | min_order_amount lớn nhưng không âm | INFERENCE |
| API-C | [TC-COUPON-052](ai-supplement/coupon/TC-COUPON-052.md) | User thường không xóa được coupon vừa tạo | SPEC |
