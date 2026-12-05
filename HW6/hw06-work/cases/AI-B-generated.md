# API-B · POST /api/checkout

Bản sinh bởi AI · 35 case · Hồ sơ kiểm thử chưa thực thi.

[Dữ liệu AI nguyên bản](raw/AI-B-cases.json) · [Ma trận coverage](AI-B-coverage.md) · [Nhật ký](../audit/interactions/2026-12-05-step-02-api-b-generation.md)

Khi chuyển sang thực thi, dùng SQLite thử riêng, fixture theo tiền điều kiện và X-Student-Id ở mọi request. Các giá trị trong ngoặc kép dạng {{...}} là biến thử nghiệm. Chỉ ghi bằng chứng sau lần chạy thật.

[Luồng FR-10 bổ trợ](AI-B-fr10-flows.md) dùng ID FLOW-B riêng và không tính vào số case checkout.

## Hợp đồng HTTP

| Thành phần | Hợp đồng |
| --- | --- |
| Actor | Tài khoản khách hàng đã xác thực bằng Bearer JWT. Sử dụng khách U và V độc lập. |
| Request | API spec §4.3 nêu JSON shipping_address và ví dụ total_amount. Backend phải dùng giỏ để tính tổng theo FR-08. Không có path/query được mô tả. |
| Response | §4.3 chưa công bố status hoặc trường JSON chính xác. Dùng delta lịch sử của chủ đơn và giỏ làm oracle hậu điều kiện. |
| Fixture và hậu điều kiện | Mỗi case dùng fixture riêng. Dùng POST/GET /api/cart để chuẩn bị và kiểm tra, GET /api/orders/my-orders để đọc đơn mới. Các dòng giỏ có đơn giá/số lượng đã biết. |

[Đặc tả API](../../../api_specification.md) · [Oracle nghiệp vụ](../../../README.md) · [Phạm vi HW06](../scope.md)

## Coverage

- **domain** · 18 case · `cart-one-line-one-unit`, `cart-one-line-many-units`, `cart-different-lines`, `cart-same-item-added-twice`, `address-vietnamese`, `address-unit-and-slash`, `amount-below`, `amount-above`, `amount-zero`, `amount-negative`, `amount-fraction`, `amount-string`, `amount-null`, `amount-missing`, `amount-boolean`, `amount-array`, `amount-object`, `amount-large`
- **state** · 8 case · `first-pending-state`, `clear-nonempty-cart`, `repopulate-after-checkout`, `clear-only-actor-cart`, `existing-pending-order-unaffected`, `existing-terminal-order-unaffected`, `retry-with-auth-after-denial`, `stored-total-survives-cart-changes`
- **security** · 8 case · `no-authorization`, `empty-bearer`, `non-bearer-scheme`, `invalid-jwt-format`, `expired-token`, `token-not-in-authorization`, `order-history-owner-isolation`, `owner-from-authenticated-context`
- **schema** · 1 case · `order-documented-business-fields`

## Test case

Mở từng tệp TC theo [mẫu test case](test-case-template.md). Cột ID nguồn dùng để đối chiếu JSON gốc và nhật ký.

| Test case | ID nguồn | Hành vi cần kiểm tra |
| --- | --- | --- |
| [TC-CHECKOUT-001](<checkout/TC-CHECKOUT-001.md>) | `B-001` | Tổng giỏ một sản phẩm số lượng một |
| [TC-CHECKOUT-002](<checkout/TC-CHECKOUT-002.md>) | `B-002` | Nhân đơn giá với số lượng của một sản phẩm |
| [TC-CHECKOUT-003](<checkout/TC-CHECKOUT-003.md>) | `B-003` | Cộng các thành tiền từ nhiều sản phẩm |
| [TC-CHECKOUT-004](<checkout/TC-CHECKOUT-004.md>) | `B-004` | Checkout tính cả hai lượt thêm cùng sản phẩm |
| [TC-CHECKOUT-005](<checkout/TC-CHECKOUT-005.md>) | `B-005` | Đặt hàng với địa chỉ tiếng Việt có dấu |
| [TC-CHECKOUT-006](<checkout/TC-CHECKOUT-006.md>) | `B-006` | Địa chỉ có số căn hộ và số nhà dạng phân nhánh |
| [TC-CHECKOUT-007](<checkout/TC-CHECKOUT-007.md>) | `B-007` | Tổng client thấp hơn tổng giỏ một đơn vị |
| [TC-CHECKOUT-008](<checkout/TC-CHECKOUT-008.md>) | `B-008` | Tổng client cao hơn tổng giỏ một đơn vị |
| [TC-CHECKOUT-009](<checkout/TC-CHECKOUT-009.md>) | `B-009` | Tổng client bằng 0 với giỏ có giá trị |
| [TC-CHECKOUT-010](<checkout/TC-CHECKOUT-010.md>) | `B-010` | Tổng client âm |
| [TC-CHECKOUT-011](<checkout/TC-CHECKOUT-011.md>) | `B-011` | Tổng client có phần thập phân |
| [TC-CHECKOUT-012](<checkout/TC-CHECKOUT-012.md>) | `B-012` | Tổng client là chuỗi số |
| [TC-CHECKOUT-013](<checkout/TC-CHECKOUT-013.md>) | `B-013` | Tổng client là null |
| [TC-CHECKOUT-014](<checkout/TC-CHECKOUT-014.md>) | `B-014` | Request không có total_amount |
| [TC-CHECKOUT-015](<checkout/TC-CHECKOUT-015.md>) | `B-015` | Tổng client là boolean |
| [TC-CHECKOUT-016](<checkout/TC-CHECKOUT-016.md>) | `B-016` | Tổng client là mảng |
| [TC-CHECKOUT-017](<checkout/TC-CHECKOUT-017.md>) | `B-017` | Tổng client là object |
| [TC-CHECKOUT-018](<checkout/TC-CHECKOUT-018.md>) | `B-018` | Tổng client tại giới hạn số nguyên an toàn JSON |
| [TC-CHECKOUT-019](<checkout/TC-CHECKOUT-019.md>) | `B-019` | Đơn mới bắt đầu ở pending |
| [TC-CHECKOUT-020](<checkout/TC-CHECKOUT-020.md>) | `B-020` | Checkout thành công chuyển giỏ U sang trống |
| [TC-CHECKOUT-021](<checkout/TC-CHECKOUT-021.md>) | `B-021` | Đặt đơn thứ hai từ giỏ mới, không mang giá trị giỏ cũ |
| [TC-CHECKOUT-022](<checkout/TC-CHECKOUT-022.md>) | `B-022` | Checkout U không xóa giỏ V |
| [TC-CHECKOUT-023](<checkout/TC-CHECKOUT-023.md>) | `B-023` | Checkout mới không ghi đè đơn pending đã có |
| [TC-CHECKOUT-024](<checkout/TC-CHECKOUT-024.md>) | `B-024` | Checkout mới không thay đổi đơn delivered đã có |
| [TC-CHECKOUT-025](<checkout/TC-CHECKOUT-025.md>) | `B-025` | Một lần checkout bị từ chối rồi thử lại có xác thực |
| [TC-CHECKOUT-026](<checkout/TC-CHECKOUT-026.md>) | `B-026` | Đơn đã tạo giữ tổng tiền khi giỏ sau đó thay đổi |
| [TC-CHECKOUT-027](<checkout/TC-CHECKOUT-027.md>) | `B-027` | Checkout thiếu Authorization |
| [TC-CHECKOUT-028](<checkout/TC-CHECKOUT-028.md>) | `B-028` | Bearer có scheme nhưng không có giá trị JWT |
| [TC-CHECKOUT-029](<checkout/TC-CHECKOUT-029.md>) | `B-029` | Checkout dùng scheme khác Bearer |
| [TC-CHECKOUT-030](<checkout/TC-CHECKOUT-030.md>) | `B-030` | JWT không hợp lệ về định dạng |
| [TC-CHECKOUT-031](<checkout/TC-CHECKOUT-031.md>) | `B-031` | JWT đã hết hạn |
| [TC-CHECKOUT-032](<checkout/TC-CHECKOUT-032.md>) | `B-032` | JWT không được gửi trong Authorization |
| [TC-CHECKOUT-033](<checkout/TC-CHECKOUT-033.md>) | `B-033` | Đơn checkout của U không xuất hiện trong lịch sử V |
| [TC-CHECKOUT-034](<checkout/TC-CHECKOUT-034.md>) | `B-034` | Thông tin chủ đơn bổ sung trong JSON không thay danh tính xác thực |
| [TC-CHECKOUT-035](<checkout/TC-CHECKOUT-035.md>) | `B-035` | Đơn mới hiển thị các trường nghiệp vụ của lịch sử |

## Điểm cần làm rõ

- FR-08 ưu tiên tổng do backend tính. Với total_amount không hợp lệ, đặc tả chưa chọn giữa bỏ qua và từ chối hay quy định mã lỗi. Case chỉ có oracle về tổng tiền và hiệu ứng khi bị từ chối.
- Chưa có oracle rõ cho giỏ trống. Quan sát riêng trường hợp giỏ trống và gửi lại checkout sau khi giỏ đã được xóa. Không gán pass/fail từ giả định.
- shipping_address thiếu, null, rỗng, sai kiểu, độ dài, chuẩn hóa Unicode/xuống dòng chưa có quy tắc đầy đủ. Không áp mã lỗi hoặc quy tắc chấp nhận từ UI cho API.
- Path/query, Content-Type sai và trường JSON dư nói chung chưa có quy tắc chấp nhận. Các trường do client cung cấp không thay thế user xác thực.
- §4.3 không công bố response JSON của checkout hoặc quy tắc extra fields. Schema case dựa vào dữ liệu đơn quan sát được theo FR-11.
- README FR-10 chưa xác định rõ Admin có được hủy từ shipping hay không. Ghi quan sát ở luồng FR-10 và tránh gán oracle nhánh này.
