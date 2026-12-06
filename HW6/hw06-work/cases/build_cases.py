"""Render the HW06 AI candidate cases for F01, F07 and F17.

The compact case definitions are authored for this assignment. This script only
formats and validates them; it does not make HTTP requests or assign human verdicts.
"""
from __future__ import annotations

import json
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OMIT = "<bỏ trường>"


def C(title, group, target, change, expected, oracle="SPEC", setup="Không có", note=""):
    return dict(title=title, technique=group, targets=[target], change=change,
                expected=expected, oracle_level=oracle, setup=setup, note=note)


REGISTER = [
 C("Đăng ký bằng dữ liệu hợp lệ", "state", "new-to-registered", {}, "HTTP 200, response có message và id; tạo đúng một tài khoản mới."),
 C("Email đã đăng ký không tạo tài khoản thứ hai", "state", "duplicate-email", {}, "Từ chối đăng ký và chỉ giữ một tài khoản của email đó.", setup="Tạo trước tài khoản với cùng email bằng dữ liệu hợp lệ."),
 C("Request sai mật khẩu không chiếm email", "state", "rejected-then-corrected", {"password":"Abcde1!"}, "Request đầu bị từ chối; sau khi sửa mật khẩu cùng email, đăng ký thành công đúng một lần.", setup="Email mới chưa tồn tại; gửi lần hai với password Abcdef1!."),
 C("Hai email khác nhau tạo hai tài khoản", "state", "distinct-emails", {}, "Hai email mới khác nhau nhận hai id khác nhau.", setup="Gửi hai request hợp lệ với hai email fixture khác nhau."),
 C("Thiếu họ tên", "domain", "name-missing", {"name":OMIT}, "Không tạo tài khoản vì thiếu họ tên."),
 C("Họ tên rỗng", "domain", "name-empty", {"name":""}, "Không tạo tài khoản vì họ tên rỗng.", "INFERENCE"),
 C("Họ tên null", "domain", "name-null", {"name":None}, "Không tạo tài khoản vì họ tên không được cung cấp.", "INFERENCE"),
 C("Họ tên toàn khoảng trắng", "domain", "name-whitespace", {"name":"   "}, "Cần xác nhận hệ thống trim hay từ chối; không dùng làm verdict trước khi chốt.", "ASSUMPTION"),
 C("Họ tên là số", "domain", "name-number", {"name":123}, "Cần xác nhận quy tắc kiểu dữ liệu của name.", "ASSUMPTION"),
 C("Họ tên tiếng Việt có dấu", "domain", "name-unicode", {"name":"Võ Hoàng Danh"}, "Cần xác nhận Unicode name được giữ nguyên khi lưu.", "ASSUMPTION"),
 C("Thiếu email", "domain", "email-missing", {"email":OMIT}, "Không tạo tài khoản vì thiếu email."),
 C("Email rỗng", "domain", "email-empty", {"email":""}, "Không tạo tài khoản vì email rỗng.", "INFERENCE"),
 C("Email null", "domain", "email-null", {"email":None}, "Không tạo tài khoản vì email null.", "INFERENCE"),
 C("Email thiếu ký tự @", "domain", "email-no-at", {"email":"userdomain.example"}, "Không tạo tài khoản vì email sai định dạng."),
 C("Email thiếu phần trước @", "domain", "email-no-local", {"email":"@example.test"}, "Không tạo tài khoản vì email sai định dạng.", "INFERENCE"),
 C("Email thiếu domain", "domain", "email-no-domain", {"email":"user@"}, "Không tạo tài khoản vì email sai định dạng.", "INFERENCE"),
 C("Email có khoảng trắng ở giữa", "domain", "email-internal-space", {"email":"u ser@example.test"}, "Không tạo tài khoản vì email sai định dạng.", "INFERENCE"),
 C("Email trùng khác chữ hoa chữ thường", "domain", "email-case-duplicate", {"email":"{{freshEmailUpper}}"}, "Cần xác nhận tính duy nhất có bỏ qua hoa thường hay không.", "ASSUMPTION", "Tạo trước tài khoản bằng {{freshEmail}}."),
 C("Email có dấu cộng ở local part", "domain", "email-plus", {"email":"u+{{nonce}}@example.test"}, "Cần xác nhận định dạng email hợp lệ hỗ trợ local part có dấu cộng.", "ASSUMPTION"),
 C("Email có khoảng trắng đầu cuối", "domain", "email-trim", {"email":" {{freshEmail}} "}, "Cần xác nhận hệ thống trim hay từ chối email có khoảng trắng.", "ASSUMPTION"),
 C("Thiếu mật khẩu", "domain", "password-missing", {"password":OMIT}, "Không tạo tài khoản vì thiếu mật khẩu."),
 C("Mật khẩu rỗng", "domain", "password-empty", {"password":""}, "Không tạo tài khoản vì mật khẩu dưới 8 ký tự."),
 C("Mật khẩu null", "domain", "password-null", {"password":None}, "Không tạo tài khoản vì không có mật khẩu hợp lệ.", "INFERENCE"),
 C("Mật khẩu 7 ký tự", "domain", "password-length-7", {"password":"Abcde1!"}, "Không tạo tài khoản vì dưới ngưỡng 8 ký tự."),
 C("Mật khẩu đúng 8 ký tự", "domain", "password-length-8", {"password":"Abcdef1!"}, "Đăng ký thành công với mật khẩu đạt ngưỡng 8 ký tự."),
 C("Mật khẩu 9 ký tự", "domain", "password-length-9", {"password":"Abcdefg1!"}, "Đăng ký thành công với mật khẩu dài hơn ngưỡng."),
 C("Mật khẩu không có chữ hoa", "domain", "password-no-upper", {"password":"abcdef1!"}, "Không tạo tài khoản vì thiếu chữ hoa."),
 C("Mật khẩu không có chữ thường", "domain", "password-no-lower", {"password":"ABCDEF1!"}, "Không tạo tài khoản vì thiếu chữ thường."),
 C("Mật khẩu không có chữ số", "domain", "password-no-digit", {"password":"Abcdefg!"}, "Không tạo tài khoản vì thiếu chữ số."),
 C("Mật khẩu không có ký tự đặc biệt", "domain", "password-no-special", {"password":"Abcdefg1"}, "Không tạo tài khoản vì thiếu ký tự đặc biệt."),
 C("Ký tự đặc biệt @ được chấp nhận", "domain", "special-at", {"password":"Abcdef1@"}, "Đăng ký thành công; @ nằm trong tập được nêu."),
 C("Ký tự đặc biệt $ được chấp nhận", "domain", "special-dollar", {"password":"Abcdef1$"}, "Đăng ký thành công; $ nằm trong tập được nêu."),
 C("Ký tự đặc biệt % được chấp nhận", "domain", "special-percent", {"password":"Abcdef1%"}, "Đăng ký thành công; % nằm trong tập được nêu."),
 C("Ký tự đặc biệt * được chấp nhận", "domain", "special-star", {"password":"Abcdef1*"}, "Đăng ký thành công; * nằm trong tập được nêu."),
 C("Ký tự đặc biệt ? được chấp nhận", "domain", "special-question", {"password":"Abcdef1?"}, "Đăng ký thành công; ? nằm trong tập được nêu."),
 C("Ký tự đặc biệt & được chấp nhận", "domain", "special-amp", {"password":"Abcdef1&"}, "Đăng ký thành công; & nằm trong tập được nêu."),
 C("Ký tự # ngoài tập được liệt kê", "domain", "special-hash", {"password":"Abcdef1#"}, "Cần làm rõ tập ký tự đặc biệt là giới hạn đóng hay ví dụ.", "ASSUMPTION"),
 C("Payload SQL trong tên không được thực thi", "security", "name-sql-payload", {"name":"x'); DROP TABLE users;--"}, "Payload không được thực thi như truy vấn; việc chấp nhận tên vẫn chưa rõ.", "INFERENCE"),
 C("Payload SQL trong email không đổi logic truy vấn", "security", "email-sql-payload", {"email":"' OR 1=1 --@example.test"}, "Không tạo hoặc sửa tài khoản ngoài mục tiêu; định dạng email bị từ chối theo FR-01.", "INFERENCE"),
 C("Response không chứa mật khẩu", "security", "password-response-exposure", {}, "Response không tiết lộ plaintext password; kiểm DB riêng để đánh giá SEC-01.", "INFERENCE"),
 C("Trường role do client gửi không cấp Admin", "security", "role-mass-assignment", {"role":"admin"}, "Tài khoản tự đăng ký không có quyền Admin; cách xử lý trường dư cần làm rõ.", "INFERENCE"),
 C("Shape phản hồi đăng ký thành công", "schema", "register-success-shape", {}, "HTTP 200, JSON có message và id theo ví dụ §1.1; không áp schema đóng."),
 C("Shape phản hồi đăng ký trùng email", "schema", "register-reject-shape", {}, "Từ chối và không tạo bản ghi mới; status/body lỗi chưa được đặc tả.", "UNKNOWN", "Tạo trước tài khoản cùng email."),
]

CART = [
 C("Giỏ trống nhận một sản phẩm", "state", "empty-to-one", {"quantity":1}, "Giỏ có một dòng P1, số lượng 1.", "INFERENCE"),
 C("Thêm lại P1 cộng số lượng", "state", "same-product-sum", {"quantity":3}, "Giỏ chỉ có một dòng P1 với quantity 5.", setup="Giỏ U có P1 quantity 2."),
 C("Thêm P2 tạo dòng riêng", "state", "different-product", {"product":"P2","quantity":1}, "Giỏ U có dòng P1 và P2 riêng.", "INFERENCE", "Giỏ U có P1 quantity 2."),
 C("Thêm xen kẽ P1 P2 rồi P1", "state", "interleaved-same-product", {"quantity":2}, "P1 nằm một dòng với quantity 3; P2 giữ một dòng quantity 1.", setup="Giỏ U có P1 quantity 1 và P2 quantity 1."),
 C("Hai người dùng có giỏ riêng", "state", "two-user-isolation", {"product":"P2","quantity":1}, "Thêm P2 cho U2 không đổi giỏ U1.", "INFERENCE", "U1 có P1 quantity 1; U2 có giỏ trống."),
 C("Thao tác bị từ chối giữ nguyên giỏ", "state", "rejection-preserves-cart", {"authorization":"<bỏ header>"}, "Không có JWT nên không được thêm P2; giỏ U1 giữ nguyên.", setup="U1 đã có P1 quantity 1; gửi thêm P2 khi thiếu JWT."),
 C("Thiếu Authorization", "security", "auth-missing", {"authorization":"<bỏ header>"}, "Không có JWT nên request bị từ chối và giỏ không đổi."),
 C("Bearer rỗng", "security", "auth-empty-bearer", {"authorization":"Bearer"}, "Không có JWT hợp lệ nên giỏ không đổi."),
 C("JWT sai chữ ký", "security", "auth-invalid-signature", {"authorization":"Bearer {{tamperedJwt}}"}, "JWT không hợp lệ bị từ chối và giỏ không đổi."),
 C("JWT hết hạn thật", "security", "auth-expired", {"authorization":"Bearer {{expiredJwt}}"}, "JWT hết hạn bị từ chối và giỏ không đổi; cần fixture JWT hết hạn thực.", "SPEC"),
 C("Sai scheme Basic", "security", "auth-wrong-scheme", {"authorization":"Basic {{userJwt}}"}, "Không dùng Bearer JWT nên request bị từ chối.", "INFERENCE"),
 C("Body thêm user_id không đổi chủ giỏ", "security", "cart-user-id-extra", {"user_id":"{{otherUserId}}"}, "Không được sửa giỏ của người khác; cách xử lý field dư chưa được nêu.", "INFERENCE"),
 C("ID chứa chuỗi SQL không thay catalog", "security", "id-sql-payload", {"id":"1 OR 1=1"}, "Payload không được thực thi như SQL; không thêm sản phẩm ngoài mục tiêu.", "INFERENCE"),
 C("Thêm P1 số lượng 2", "domain", "quantity-two", {"quantity":2}, "Giỏ có P1 quantity 2.", "INFERENCE"),
 C("Thiếu id", "domain", "id-missing", {"id":OMIT}, "Cần xác nhận id là trường bắt buộc của API cart.", "ASSUMPTION"),
 C("id null", "domain", "id-null", {"id":None}, "Cần xác nhận quy tắc xử lý id null.", "ASSUMPTION"),
 C("id âm", "domain", "id-negative", {"id":-1}, "Cần xác nhận miền id hợp lệ.", "ASSUMPTION"),
 C("id không tồn tại", "domain", "id-nonexistent", {"id":"{{nonexistentProductId}}"}, "Cần xác nhận cart đối chiếu id với catalog.", "ASSUMPTION"),
 C("id là chuỗi số", "domain", "id-string", {"id":"{{P1.id}}"}, "Cần xác nhận API có ép kiểu id hay không.", "ASSUMPTION"),
 C("Thiếu name", "domain", "name-missing", {"name":OMIT}, "Cần xác nhận name bắt buộc trong JSON cart.", "ASSUMPTION"),
 C("name rỗng", "domain", "name-empty", {"name":""}, "Cần xác nhận name rỗng được xử lý thế nào.", "ASSUMPTION"),
 C("name null", "domain", "name-null", {"name":None}, "Cần xác nhận kiểu và nullability của name.", "ASSUMPTION"),
 C("name khác catalog", "domain", "name-forged", {"name":"Tên không khớp catalog"}, "Cần xác nhận backend tin name client hay thay bằng catalog.", "ASSUMPTION"),
 C("name có HTML", "domain", "name-html", {"name":"<img src=x onerror=alert(1)>"}, "Quan sát dữ liệu giỏ; quy tắc escape thuộc UI, không chấm ở API.", "UNKNOWN"),
 C("Thiếu price", "domain", "price-missing", {"price":OMIT}, "Cần xác nhận price là trường bắt buộc của cart.", "ASSUMPTION"),
 C("price bằng 0", "domain", "price-zero", {"price":0}, "Cần xác nhận miền giá tại API cart; không dùng FR-08 làm oracle.", "ASSUMPTION"),
 C("price âm", "domain", "price-negative", {"price":-1}, "Cần xác nhận miền giá tại API cart.", "ASSUMPTION"),
 C("price null", "domain", "price-null", {"price":None}, "Cần xác nhận kiểu và nullability của price.", "ASSUMPTION"),
 C("price khác catalog", "domain", "price-forged", {"price":1}, "Cần xác nhận backend tin price client hay thay bằng catalog.", "ASSUMPTION"),
 C("Thiếu quantity", "domain", "quantity-missing", {"quantity":OMIT}, "Cần xác nhận quantity là trường bắt buộc của cart.", "ASSUMPTION"),
 C("quantity null", "domain", "quantity-null", {"quantity":None}, "Cần xác nhận xử lý quantity null.", "ASSUMPTION"),
 C("quantity bằng 0", "domain", "quantity-zero", {"quantity":0}, "Cần xác nhận ngưỡng quantity ở API cart.", "ASSUMPTION"),
 C("quantity âm", "domain", "quantity-negative", {"quantity":-1}, "Cần xác nhận ngưỡng quantity ở API cart.", "ASSUMPTION"),
 C("quantity thập phân", "domain", "quantity-fraction", {"quantity":1.5}, "Cần xác nhận quantity có bắt buộc số nguyên.", "ASSUMPTION"),
 C("quantity là chuỗi số", "domain", "quantity-string", {"quantity":"2"}, "Cần xác nhận API có ép kiểu quantity.", "ASSUMPTION"),
 C("quantity là boolean", "domain", "quantity-boolean", {"quantity":True}, "Cần xác nhận kiểu dữ liệu quantity.", "ASSUMPTION"),
 C("Thêm total_amount dư", "domain", "extra-total", {"total_amount":1}, "Cần xác nhận xử lý field không được mô tả.", "ASSUMPTION"),
 C("Body JSON sai cú pháp", "domain", "malformed-json", {"raw":"{bad json"}, "Request không được sửa giỏ; mã lỗi và shape chưa công bố.", "INFERENCE"),
 C("Response và trạng thái sau khi thêm", "schema", "cart-response-shape", {}, "Quan sát response; chỉ chấm giỏ được cập nhật, không áp schema response chưa công bố.", "UNKNOWN"),
]

COUPON = [
 C("Admin tạo coupon mới", "state", "new-coupon", {}, "Có đúng một coupon mới mang code fixture."),
 C("Tạo trùng code nguyên văn", "state", "duplicate-code", {}, "Request thứ hai không tạo thêm coupon cùng code.", setup="Admin tạo trước coupon bằng code fixture."),
 C("Request sai không chiếm code", "state", "invalid-then-corrected", {"discount_value":0}, "Request sai bị từ chối; sửa giá trị dương thì tạo được đúng một coupon.", setup="Gửi lần hai với discount_value=15."),
 C("Tạo xem rồi xóa coupon", "state", "create-read-delete", {}, "Coupon xuất hiện sau tạo và biến mất sau DELETE của đúng ID fixture.", setup="Dùng GET /api/coupons và DELETE /api/admin/coupons/:id hỗ trợ."),
 C("Thiếu JWT Admin", "security", "admin-auth-missing", {"authorization":"<bỏ header>"}, "Không tạo coupon."),
 C("JWT sai chữ ký", "security", "admin-auth-invalid", {"authorization":"Bearer {{tamperedJwt}}"}, "Không tạo coupon."),
 C("JWT Admin hết hạn thật", "security", "admin-auth-expired", {"authorization":"Bearer {{expiredAdminJwt}}"}, "Không tạo coupon; cần fixture JWT hết hạn thực."),
 C("JWT user thường", "security", "admin-role-user", {"authorization":"Bearer {{userJwt}}"}, "User thường không tạo coupon."),
 C("Body khai role admin với JWT user", "security", "body-role-escalation", {"authorization":"Bearer {{userJwt}}","role":"admin"}, "Role trong body không cấp quyền Admin.", "INFERENCE"),
 C("JWT sai scheme", "security", "admin-wrong-scheme", {"authorization":"Basic {{adminJwt}}"}, "Không có Bearer JWT hợp lệ nên không tạo coupon.", "INFERENCE"),
 C("Code chứa payload SQL", "security", "code-sql-payload", {"code":"X'); DROP TABLE coupons;--"}, "Payload không được thực thi như SQL; quy tắc chấp nhận code chưa rõ.", "INFERENCE"),
 C("Thiếu code", "domain", "code-missing", {"code":OMIT}, "Không tạo coupon vì code bắt buộc."),
 C("Code rỗng", "domain", "code-empty", {"code":""}, "Không tạo coupon vì code rỗng.", "INFERENCE"),
 C("Code null", "domain", "code-null", {"code":None}, "Không tạo coupon vì code không được cung cấp.", "INFERENCE"),
 C("Code khác chữ hoa chữ thường", "domain", "code-case-duplicate", {"code":"{{codeLower}}"}, "Cần xác nhận code duy nhất có phân biệt hoa thường hay không.", "ASSUMPTION", "Tạo trước code chữ hoa tương ứng."),
 C("Code có khoảng trắng đầu cuối", "domain", "code-whitespace", {"code":" {{codeUnique}} "}, "Cần xác nhận trim và định dạng code.", "ASSUMPTION"),
 C("Thiếu type", "domain", "type-missing", {"type":OMIT}, "Không tạo coupon vì type bắt buộc."),
 C("Type fixed hợp lệ", "domain", "type-fixed", {"type":"fixed"}, "Tạo coupon type fixed."),
 C("Type ngoài enum", "domain", "type-invalid", {"type":"rate"}, "Không tạo coupon vì type ngoài percent/fixed."),
 C("Type rỗng", "domain", "type-empty", {"type":""}, "Không tạo coupon vì type ngoài enum."),
 C("Type null", "domain", "type-null", {"type":None}, "Không tạo coupon vì type ngoài enum."),
 C("Type viết hoa", "domain", "type-uppercase", {"type":"PERCENT"}, "Cần xác nhận enum có phân biệt hoa thường.", "ASSUMPTION"),
 C("Thiếu discount_value", "domain", "discount-missing", {"discount_value":OMIT}, "Không tạo coupon vì discount_value bắt buộc."),
 C("discount_value bằng 0", "domain", "discount-zero", {"discount_value":0}, "Không tạo coupon vì discount_value phải dương."),
 C("discount_value âm", "domain", "discount-negative", {"discount_value":-1}, "Không tạo coupon vì discount_value phải dương."),
 C("discount_value null", "domain", "discount-null", {"discount_value":None}, "Không tạo coupon vì null không dương.", "INFERENCE"),
 C("discount_value 0.01", "domain", "discount-fraction", {"discount_value":0.01}, "Cần xác nhận số thập phân được chấp nhận hay không.", "ASSUMPTION"),
 C("discount_value percent bằng 100", "domain", "percent-100", {"discount_value":100}, "Theo FR-17, 100 là số dương; nếu có trần khác cần làm rõ."),
 C("discount_value percent 101", "domain", "percent-101", {"discount_value":101}, "Không tự áp trần 100 vì FR-17 chưa nêu; cần xác nhận.", "ASSUMPTION"),
 C("Thiếu min_order_amount", "domain", "min-order-missing", {"min_order_amount":OMIT}, "Không tạo coupon vì min_order_amount bắt buộc."),
 C("min_order_amount âm", "domain", "min-order-negative", {"min_order_amount":-1}, "Không tạo coupon vì dưới 0."),
 C("min_order_amount bằng 0", "domain", "min-order-zero", {"min_order_amount":0}, "Tạo coupon vì 0 nằm trong miền hợp lệ."),
 C("min_order_amount null", "domain", "min-order-null", {"min_order_amount":None}, "Không tạo coupon vì null không đáp ứng >= 0.", "INFERENCE"),
 C("Thiếu max_uses_per_user", "domain", "max-uses-missing", {"max_uses_per_user":OMIT}, "Không tạo coupon vì trường này bắt buộc."),
 C("max_uses_per_user bằng 0", "domain", "max-uses-zero", {"max_uses_per_user":0}, "Không tạo coupon vì phải >= 1."),
 C("max_uses_per_user bằng 1", "domain", "max-uses-one", {"max_uses_per_user":1}, "Tạo coupon ở ranh giới hợp lệ 1."),
 C("max_uses_per_user bằng 2", "domain", "max-uses-two", {"max_uses_per_user":2}, "Tạo coupon trên ranh giới hợp lệ."),
 C("max_uses_per_user là 1.5", "domain", "max-uses-fraction", {"max_uses_per_user":1.5}, "Cần xác nhận field phải là số nguyên.", "ASSUMPTION"),
 C("Thiếu expired_at", "domain", "expiry-missing", {"expired_at":OMIT}, "Không tạo coupon vì expired_at bắt buộc."),
 C("expired_at rỗng", "domain", "expiry-empty", {"expired_at":""}, "Không tạo coupon vì ngày rỗng.", "INFERENCE"),
 C("expired_at null", "domain", "expiry-null", {"expired_at":None}, "Không tạo coupon vì ngày không được cung cấp.", "INFERENCE"),
 C("expired_at ngày lịch sai", "domain", "expiry-invalid-date", {"expired_at":"2025-02-30"}, "Cần xác nhận validation ngày lịch.", "ASSUMPTION"),
 C("expired_at đã qua", "domain", "expiry-past", {"expired_at":"2020-01-01"}, "Cần xác nhận có cho tạo mã hết hạn không.", "ASSUMPTION"),
 C("expired_at dạng timestamp", "domain", "expiry-timestamp", {"expired_at":"2099-12-31T00:00:00Z"}, "Cần xác nhận format ngày được chấp nhận.", "ASSUMPTION"),
 C("Body gửi is_active dư", "domain", "extra-is-active", {"is_active":0}, "Cần xác nhận xử lý trường dư và quyền đặt trạng thái.", "ASSUMPTION"),
 C("Response tạo coupon", "schema", "coupon-success-shape", {}, "Quan sát response; chỉ chấm coupon đã tạo, vì §6.4 chưa công bố shape.", "UNKNOWN"),
 C("Response khi user bị từ chối", "schema", "coupon-reject-shape", {"authorization":"Bearer {{userJwt}}"}, "Không tạo coupon; status/body lỗi chưa công bố.", "UNKNOWN"),
]

# These are AI suggestions for the learner to review and rewrite if useful.
# They are never counted as the learner's five self-authored cases.
SUPPLEMENT = {
    "A": [
        C("Hai request đồng thời cùng email", "state", "concurrent-duplicate-registration", {}, "Sau hai request đồng thời, tối đa một tài khoản dùng email fixture; ít nhất một request bị từ chối.", "INFERENCE", "Gửi hai request đăng ký cùng email gần đồng thời trên DB thử riêng."),
        C("ID trả về trỏ đúng tài khoản mới", "schema", "response-id-maps-created-user", {}, "ID response phải trỏ đến đúng email vừa đăng ký trong DB thử; không chỉ kiểm id tồn tại.", "INFERENCE", "Lưu snapshot DB users trước request và truy vấn đúng ID sau request."),
        C("Mật khẩu dài hơn nhiều so với ngưỡng tối thiểu", "domain", "password-long-valid", {"password":"Abcdefghijklmnopqrstuvwxyz12345!"}, "Mật khẩu đủ bốn nhóm và dài hơn 8 phải được nhận nếu không có giới hạn trên; cần xác nhận giới hạn tối đa.", "ASSUMPTION"),
        C("Mật khẩu có khoảng trắng nhưng đủ bốn nhóm", "domain", "password-with-space", {"password":"Abc de1!"}, "Cần xác nhận khoảng trắng có được phép trong mật khẩu hay không.", "ASSUMPTION"),
        C("Đọc mật khẩu lưu trữ sau đăng ký", "security", "password-storage-not-plaintext", {}, "Mật khẩu tại DB thử không trùng plaintext gửi lên; kiểm này bổ trợ SEC-01 và phải thực hiện trên DB test.", "SPEC"),
    ],
    "B": [
        C("Hai phiên JWT cùng user cùng thấy một giỏ", "state", "same-user-two-sessions", {"quantity":1}, "Hai token của cùng U nhìn thấy giỏ U nhất quán sau khi thêm P1; cần xác nhận phiên được dùng đúng tài khoản.", "INFERENCE", "Login U hai lần lấy T1/T2; thêm P1 bằng T1, GET bằng T2."),
        C("Hai user thêm cùng SKU nhưng quantity khác", "state", "same-sku-two-users", {"quantity":3}, "Quantity của giỏ U1 và U2 độc lập dù cùng SKU.", "INFERENCE", "U1 có P1 quantity 1; U2 thêm P1 quantity 3."),
        C("Mười lượt thêm đồng thời cùng sản phẩm", "state", "concurrent-add-same-sku", {"quantity":1}, "Nếu API bảo đảm cộng số lượng, giỏ cuối có một dòng quantity 10; cần xác nhận chính sách xử lý đồng thời.", "ASSUMPTION", "Gửi 10 request POST P1 quantity 1 đồng thời trong fixture riêng."),
        C("Giá client thay đổi sau lần thêm đầu", "domain", "same-id-different-price", {"price":1}, "Cần xác nhận khi thêm lại cùng ID nhưng giá khác, một dòng giỏ lấy giá nào; không tự áp FR-08.", "UNKNOWN", "U đã có P1 quantity 1 với giá catalog; request thứ hai gửi cùng ID, price=1."),
        C("Thiếu token khi giỏ đã có hai sản phẩm", "security", "denied-add-preserves-two-lines", {"authorization":"<bỏ header>","quantity":1}, "Request không xác thực không đổi hai dòng hoặc quantity sẵn có.", "SPEC", "U có P1 quantity 1 và P2 quantity 2; gửi thêm P1 không token."),
    ],
    "C": [
        C("Hai Admin tạo đồng thời cùng code", "state", "concurrent-duplicate-coupon", {}, "Tối đa một coupon mang code duy nhất được tạo.", "INFERENCE", "Gửi hai request POST cùng code fixture gần đồng thời."),
        C("Mã mới xuất hiện đúng một lần trong danh sách", "state", "created-code-readback", {}, "GET /api/coupons của Admin có đúng một mục mang code và dữ liệu fixture sau tạo.", "INFERENCE", "Snapshot danh sách trước khi gửi request."),
        C("Code có ký tự HTML", "domain", "coupon-code-html", {"code":"<b>TEST</b>"}, "Cần xác nhận định dạng code cho phép ký tự HTML; escape khi hiển thị thuộc UI.", "UNKNOWN"),
        C("min_order_amount lớn nhưng hợp lệ", "domain", "min-order-large", {"min_order_amount":1000000000}, "Giá trị không âm thỏa FR-17; cần xác nhận giới hạn lưu trữ và miền tiền tệ.", "ASSUMPTION"),
        C("User thường không xóa được coupon vừa tạo", "security", "delete-role-after-create", {}, "JWT user không được xóa coupon của Admin; coupon vẫn tồn tại.", "SPEC", "Admin tạo coupon fixture; user thường gọi DELETE hỗ trợ; Admin đọc lại."),
    ],
}


SPECS = {
    "A": {"name":"Register", "folder":"register", "prefix":"TC-REGISTER", "path":"/api/register", "fr":"FR-01", "api_section":"§1.1", "cases":REGISTER,
          "body":{"name":"Võ Hoàng Danh","email":"{{freshEmail}}","password":"Abcdef1!"},
          "pre":"Email fixture chưa tồn tại; dùng bản SUT và DB thử nghiệm riêng.",
          "verify":"Đọc tài khoản trong DB thử nghiệm hoặc điểm kiểm chứng tương đương; với ca hợp lệ, thử đăng nhập bằng tài khoản vừa tạo."},
    "B": {"name":"Cart", "folder":"cart", "prefix":"TC-CART", "path":"/api/cart", "fr":"FR-07", "api_section":"§4.1–4.2", "cases":CART,
          "body":{"id":"{{P1.id}}","name":"{{P1.name}}","price":"{{P1.price}}","quantity":2},
          "pre":"U1 có JWT hợp lệ và giỏ riêng; P1/P2 được đọc từ GET /api/products trong môi trường thử.",
          "verify":"Đọc GET /api/cart bằng token của đúng user trước và sau request; so ID, số dòng và quantity."},
    "C": {"name":"Coupon", "folder":"coupon", "prefix":"TC-COUPON", "path":"/api/admin/coupons", "fr":"FR-17", "api_section":"§6.4", "cases":COUPON,
          "body":{"code":"{{codeUnique}}","type":"percent","discount_value":15,"min_order_amount":200000,"expired_at":"2099-12-31","max_uses_per_user":1},
          "pre":"Admin có JWT hợp lệ; codeUnique chưa có trong GET /api/coupons.",
          "verify":"So danh sách GET /api/coupons trước/sau; xóa đúng coupon fixture do ca tạo khi cần."},
}


def render_case(letter, spec, n, case):
    case_id = f"{spec['prefix']}-{n:03d}"
    source_id = f"{letter}-{n:03d}"
    change = dict(case["change"])
    auth = change.pop("authorization", None)
    raw = change.pop("raw", None)
    body = dict(spec["body"])
    for key, value in change.items():
        if value == OMIT:
            body.pop(key, None)
        elif key == "product":
            body.update({"id":"{{P2.id}}","name":"{{P2.name}}","price":"{{P2.price}}"})
        else:
            body[key] = value
    headers = "`Content-Type: application/json` · `X-Student-Id: {{studentId}}`"
    if letter != "A":
        headers += " · `Authorization: " + (auth or ("Bearer {{adminJwt}}" if letter == "C" else "Bearer {{userJwt}}")) + "`"
    if auth == "<bỏ header>":
        headers = headers.replace(" · `Authorization: <bỏ header>`", " · không gửi Authorization")
    data = {"body":body} if raw is None else {"raw_body":raw}
    if letter == "B" and raw is None:
        data["type_hint"] = "id và price của P1/P2 phải được thay bằng số JSON lấy từ catalog, không gửi chuỗi placeholder."
    if case["setup"] != "Không có":
        data["fixture"] = case["setup"]
    level = case["oracle_level"]
    source = f"README.md {spec['fr']} · api_specification.md {spec['api_section']} · HW6/Scope_API.md"
    if letter == "C" and case["technique"] == "security": source += " · README.md FR-12/SEC-02/SEC-03"
    if letter == "B" and case["technique"] == "security": source += " · README.md SEC-02/SEC-05"
    if letter == "A" and case["technique"] == "security": source += " · README.md SEC-01/SEC-05"
    kind = {"domain":"Functional", "state":"Functional", "security":"Security", "schema":"Schema"}[case["technique"]]
    technique = {"domain":"EP / BVA", "state":"State Transition", "security":"Security", "schema":"Schema Validation"}[case["technique"]]
    provisional = " — **provisional, cần xác nhận oracle**" if level in ("ASSUMPTION","UNKNOWN") else ""
    note = f"\n- Lưu ý: {case['note']}\n" if case["note"] else ""
    return f"""# {case_id} · {case['title']}

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-{letter} / {spec['name']} |
| Method / Path | `POST {spec['path']}` |
| Requirement ID | {spec['fr']} |
| Loại test | {kind} |
| Kỹ thuật | {technique} |
| Điều kiện cần bao phủ | `{case['targets'][0]}` |
| Oracle | {source} · `{level}`{provisional} |
| Nguồn case / ID nguồn | AI / `{source_id}` |

## Preconditions

- {spec['pre']}
- {case['setup'] if case['setup'] != 'Không có' else 'Dùng fixture mới, không phụ thuộc ca trước.'}

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Không có tham số path/query trong API trọng tâm. |
| Headers | {headers} |
| Body / Fixture | JSON bên dưới; trường có `{{{{...}}}}` lấy từ fixture của lần chạy. |

```json
{json.dumps(data, ensure_ascii=False, indent=2)}
```

## Test steps

1. Chuẩn bị và xác nhận trạng thái đầu theo Preconditions; mọi request phụ có `X-Student-Id`.
2. Gửi request `POST {spec['path']}` với header và dữ liệu ở trên.
3. Ghi mã HTTP, response và hậu điều kiện. {spec['verify']}

## Expected result

- {case['expected']} **[{level}]**
- Status hoặc schema response chỉ được chấm ở những trường hợp `api_specification.md` mô tả rõ; các phần chưa mô tả giữ `UNKNOWN`.{note}
## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
"""


def main():
    all_ids = []
    for letter, spec in SPECS.items():
        cases = spec["cases"]
        assert len(cases) >= 35, (letter, len(cases))
        assert len({c["targets"][0] for c in cases}) == len(cases), letter
        folder = ROOT / spec["folder"]
        folder.mkdir(parents=True, exist_ok=True)
        rows = []
        coverage = defaultdict(list)
        raw = {"api_id":f"API-{letter}","method":"POST","path":spec["path"],"coverage":{},"excluded":{},"open_questions":[],"cases":[]}
        for n, case in enumerate(cases, 1):
            case_id = f"{spec['prefix']}-{n:03d}"
            source_id = f"{letter}-{n:03d}"
            all_ids.append(case_id)
            (folder / f"{case_id}.md").write_text(render_case(letter,spec,n,case),encoding="utf-8")
            raw["cases"].append({"id":source_id,"case_id":case_id,"requirements":[spec["fr"]],**case})
            coverage[case["technique"]].extend(case["targets"])
            rows.append(f"| [{case_id}]({spec['folder']}/{case_id}.md) | `{source_id}` | {case['technique']} | `{case['targets'][0]}` | {case['title']} | {case['oracle_level']} |")
        raw["coverage"] = dict(coverage)
        raw["open_questions"] = ["Xem HW6/Scope_API.md mục 5; không tự áp oracle cho phần chưa được đặc tả."]
        raw_dir = ROOT / "raw"
        raw_dir.mkdir(exist_ok=True)
        (raw_dir / f"AI-{letter}-cases.json").write_text(json.dumps(raw,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
        counts=Counter(c["technique"] for c in cases)
        provisional=sum(c["oracle_level"] in ("ASSUMPTION","UNKNOWN") for c in cases)
        index=f"""# API-{letter} · POST {spec['path']} · Test case AI ban đầu

**Số lượng:** {len(cases)} ca AI; domain {counts['domain']}, state {counts['state']}, security {counts['security']}, schema {counts['schema']}. **Provisional/UNKNOWN:** {provisional}. Mọi ca `Not Run`.

Nguồn: [Scope_API](../../Scope_API.md), [README](../../../README.md), [API specification](../../../api_specification.md). [JSON nguồn](raw/AI-{letter}-cases.json) · [Coverage](AI-{letter}-coverage.md).

| Test case | ID nguồn | Nhóm | Mục tiêu | Hành vi | Oracle |
| --- | --- | --- | --- | --- | --- |
"""+"\n".join(rows)+"\n"
        (ROOT/f"AI-{letter}-generated.md").write_text(index,encoding="utf-8")
        cov=f"# API-{letter} · Ma trận coverage\n\nNguồn thiết kế: [Scope_API](../../Scope_API.md). `ASSUMPTION` và `UNKNOWN` cần làm rõ trước khi chấm Pass/Fail.\n\n| Kỹ thuật | Mục tiêu | Case | Oracle |\n| --- | --- | --- | --- |\n"
        for n,c in enumerate(cases,1):
            cov+=f"| {c['technique']} | `{c['targets'][0]}` | [{spec['prefix']}-{n:03d}]({spec['folder']}/{spec['prefix']}-{n:03d}.md) | {c['oracle_level']} |\n"
        cov+="\n## Khoảng trống\n\n- Response lỗi và schema đóng chưa được đặc tả đầy đủ; xem Scope_API.md mục 5.\n- SEC-04, SEC-06, SEC-07 không được chứng minh bởi ba POST trọng tâm. SEC-01/05 cần kiểm tra bổ trợ ở DB, mã hoặc UI.\n"
        (ROOT/f"AI-{letter}-coverage.md").write_text(cov,encoding="utf-8")
        print(letter,len(cases),dict(counts),"provisional",provisional)
        supplement_dir = ROOT / "ai-supplement" / spec["folder"]
        supplement_dir.mkdir(parents=True, exist_ok=True)
        for extra_n, case in enumerate(SUPPLEMENT[letter],1):
            n=len(cases)+extra_n
            case_id=f"{spec['prefix']}-{n:03d}"
            content=render_case(letter,spec,n,case).replace(
                f"AI / `{letter}-{n:03d}`", f"AI bổ sung / `AI-SUP-{letter}-{extra_n:03d}`")
            (supplement_dir/f"{case_id}.md").write_text(content,encoding="utf-8")
        assert len(SUPPLEMENT[letter])==5
    assert len(all_ids)==len(set(all_ids))
    supplement_index="# Case bổ sung do AI đề xuất — cần sinh viên rà soát\n\n"
    supplement_index+="Đây là **15 case do AI đề xuất**, không tự động đáp ứng yêu cầu 'sinh viên tự bổ sung ≥5 case/API'. Khi sinh viên chọn, sửa hoặc viết lại, cần ghi rõ nguồn và giải thích AI đã bỏ sót điều gì. Mọi case hiện `Not Run`.\n\n"
    supplement_index+="| API | Case | Hành vi mới | Oracle |\n| --- | --- | --- | --- |\n"
    for letter,spec in SPECS.items():
        for extra_n,case in enumerate(SUPPLEMENT[letter],1):
            n=len(spec["cases"])+extra_n
            case_id=f"{spec['prefix']}-{n:03d}"
            supplement_index+=f"| API-{letter} | [{case_id}](ai-supplement/{spec['folder']}/{case_id}.md) | {case['title']} | {case['oracle_level']} |\n"
    (ROOT/"AI-supplement.md").write_text(supplement_index,encoding="utf-8")
    print("TOTAL",len(all_ids))


if __name__=="__main__":
    main()
