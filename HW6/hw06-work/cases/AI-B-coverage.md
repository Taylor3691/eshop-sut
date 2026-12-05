# Coverage sinh test · API-B

`POST /api/checkout` · **35 case AI**. Mục tiêu ≥35/API đã đạt ở mức thiết kế.

[Bộ case](AI-B-generated.md#test-case) · [JSON gốc](raw/AI-B-cases.json) · [Nhật ký](../audit/interactions/2026-12-05-step-02-api-b-generation.md)

| Lượt | ID case | Số case | Nội dung rà |
| --- | --- | ---: | --- |
| Contract | — | — | Trích actor, body, JWT và hậu kiểm giỏ/đơn. Dùng FR-08 cho tổng tiền dù §4.3 minh họa total_amount. |
| Domain | B-001–B-018 | 18 | Tách số lượng/đơn giá từ giỏ, địa chỉ hợp lệ và các dạng total_amount. Giữ oracle bất biến và không suy diễn mã lỗi. |
| State | B-019–B-026 | 8 | Kiểm tra khởi tạo pending, giỏ sau checkout, giao dịch kế tiếp và tính độc lập giữa tài khoản/đơn. Đặt luồng FR-10 hỗ trợ vào tệp riêng. |
| Security | B-027–B-034 | 8 | Kiểm tra Bearer JWT, phiên thử hết hạn, và cách ly danh tính với hai khách thuộc fixture. |
| Schema | B-035 | 1 | Kiểm tra phần dữ liệu quan sát được của đơn vừa tạo qua lịch sử theo FR-11. Ghi rõ hợp đồng response checkout chưa đầy đủ. |
| Coverage | Tổng | 35 | Đếm chỉ case checkout, giữ ma trận FR/SEC và tách 12 luồng FR-10 bổ trợ ra khỏi 35 case. |

## Truy vết mục tiêu

| Case | Kỹ thuật | Phân hoạch hoặc mục tiêu | Oracle |
| --- | --- | --- | --- |
| [B-001](<checkout/TC-CHECKOUT-001.md>) | Domain | Tổng giỏ một sản phẩm số lượng một | FR-08 |
| [B-002](<checkout/TC-CHECKOUT-002.md>) | Domain | Nhân đơn giá với số lượng của một sản phẩm | FR-08 |
| [B-003](<checkout/TC-CHECKOUT-003.md>) | Domain | Cộng các thành tiền từ nhiều sản phẩm | FR-08 |
| [B-004](<checkout/TC-CHECKOUT-004.md>) | Domain | Checkout tính cả hai lượt thêm cùng sản phẩm | FR-07, FR-08 |
| [B-005](<checkout/TC-CHECKOUT-005.md>) | Domain | Đặt hàng với địa chỉ tiếng Việt có dấu | FR-08, FR-18 |
| [B-006](<checkout/TC-CHECKOUT-006.md>) | Domain | Địa chỉ có số căn hộ và số nhà dạng phân nhánh | FR-08, FR-18 |
| [B-007](<checkout/TC-CHECKOUT-007.md>) | Domain | Tổng client thấp hơn tổng giỏ một đơn vị | FR-08 |
| [B-008](<checkout/TC-CHECKOUT-008.md>) | Domain | Tổng client cao hơn tổng giỏ một đơn vị | FR-08 |
| [B-009](<checkout/TC-CHECKOUT-009.md>) | Domain | Tổng client bằng 0 với giỏ có giá trị | FR-08 |
| [B-010](<checkout/TC-CHECKOUT-010.md>) | Domain | Tổng client âm | FR-08 |
| [B-011](<checkout/TC-CHECKOUT-011.md>) | Domain | Tổng client có phần thập phân | FR-08 |
| [B-012](<checkout/TC-CHECKOUT-012.md>) | Domain | Tổng client là chuỗi số | FR-08 |
| [B-013](<checkout/TC-CHECKOUT-013.md>) | Domain | Tổng client là null | FR-08 |
| [B-014](<checkout/TC-CHECKOUT-014.md>) | Domain | Request không có total_amount | FR-08 |
| [B-015](<checkout/TC-CHECKOUT-015.md>) | Domain | Tổng client là boolean | FR-08 |
| [B-016](<checkout/TC-CHECKOUT-016.md>) | Domain | Tổng client là mảng | FR-08 |
| [B-017](<checkout/TC-CHECKOUT-017.md>) | Domain | Tổng client là object | FR-08 |
| [B-018](<checkout/TC-CHECKOUT-018.md>) | Domain | Tổng client tại giới hạn số nguyên an toàn JSON | FR-08 |
| [B-019](<checkout/TC-CHECKOUT-019.md>) | State | Đơn mới bắt đầu ở pending | FR-08, FR-10 |
| [B-020](<checkout/TC-CHECKOUT-020.md>) | State | Checkout thành công chuyển giỏ U sang trống | FR-08 |
| [B-021](<checkout/TC-CHECKOUT-021.md>) | State | Đặt đơn thứ hai từ giỏ mới, không mang giá trị giỏ cũ | FR-08 |
| [B-022](<checkout/TC-CHECKOUT-022.md>) | State | Checkout U không xóa giỏ V | FR-08 |
| [B-023](<checkout/TC-CHECKOUT-023.md>) | State | Checkout mới không ghi đè đơn pending đã có | FR-08, FR-10 |
| [B-024](<checkout/TC-CHECKOUT-024.md>) | State | Checkout mới không thay đổi đơn delivered đã có | FR-08, FR-10 |
| [B-025](<checkout/TC-CHECKOUT-025.md>) | State | Một lần checkout bị từ chối rồi thử lại có xác thực | FR-08, SEC-02 |
| [B-026](<checkout/TC-CHECKOUT-026.md>) | State | Đơn đã tạo giữ tổng tiền khi giỏ sau đó thay đổi | FR-08 |
| [B-027](<checkout/TC-CHECKOUT-027.md>) | Security | Checkout thiếu Authorization | FR-08, SEC-02 |
| [B-028](<checkout/TC-CHECKOUT-028.md>) | Security | Bearer có scheme nhưng không có giá trị JWT | FR-08, SEC-02 |
| [B-029](<checkout/TC-CHECKOUT-029.md>) | Security | Checkout dùng scheme khác Bearer | FR-08, SEC-02 |
| [B-030](<checkout/TC-CHECKOUT-030.md>) | Security | JWT không hợp lệ về định dạng | FR-08, SEC-02 |
| [B-031](<checkout/TC-CHECKOUT-031.md>) | Security | JWT đã hết hạn | FR-08, SEC-02 |
| [B-032](<checkout/TC-CHECKOUT-032.md>) | Security | JWT không được gửi trong Authorization | FR-08, SEC-02 |
| [B-033](<checkout/TC-CHECKOUT-033.md>) | Security | Đơn checkout của U không xuất hiện trong lịch sử V | FR-08, FR-11, SEC-02 |
| [B-034](<checkout/TC-CHECKOUT-034.md>) | Security | Thông tin chủ đơn bổ sung trong JSON không thay danh tính xác thực | FR-08, FR-11, SEC-02 |
| [B-035](<checkout/TC-CHECKOUT-035.md>) | Schema | Đơn mới hiển thị các trường nghiệp vụ của lịch sử | FR-08, FR-11 |

## Đối chiếu SEC

| Yêu cầu | Phạm vi kiểm chứng |
| --- | --- |
| SEC-01 | Lưu mật khẩu nằm ngoài checkout. |
| SEC-02 | B-027–B-034 kiểm tra JWT/Bearer, phiên hết hạn và danh tính. B-033–B-034 có hậu kiểm sở hữu theo FR-11. |
| SEC-03 | Các chuyển đổi có actor Admin ở bộ FLOW-B; phân quyền Admin kiểm thử trực tiếp bằng API-C. |
| SEC-04 | Địa chỉ giao hàng cần hiển thị an toàn ở UI theo FR-18; checkout JSON không chứng minh hành vi DOM. |
| SEC-05 | Rà tham số hóa câu truy vấn đọc giỏ/ghi đơn ở tầng mã nguồn. Không tính vào số case API. |
| SEC-06 | Thuộc cập nhật hồ sơ, ngoài checkout. |
| SEC-07 | Thuộc OTP đặt lại mật khẩu, ngoài checkout. |

FR-10 có các luồng hỗ trợ riêng để thử các chuyển đổi, các nhánh hủy và trạng thái kết thúc. [Luồng FR-10](AI-B-fr10-flows.md)

## Oracle chưa đủ

- FR-08 ưu tiên tổng do backend tính. Với total_amount không hợp lệ, đặc tả chưa chọn giữa bỏ qua và từ chối hay quy định mã lỗi. Case chỉ có oracle về tổng tiền và hiệu ứng khi bị từ chối.
- Chưa có oracle rõ cho giỏ trống. Quan sát riêng trường hợp giỏ trống và gửi lại checkout sau khi giỏ đã được xóa. Không gán pass/fail từ giả định.
- shipping_address thiếu, null, rỗng, sai kiểu, độ dài, chuẩn hóa Unicode/xuống dòng chưa có quy tắc đầy đủ. Không áp mã lỗi hoặc quy tắc chấp nhận từ UI cho API.
- Path/query, Content-Type sai và trường JSON dư nói chung chưa có quy tắc chấp nhận. Các trường do client cung cấp không thay thế user xác thực.
- §4.3 không công bố response JSON của checkout hoặc quy tắc extra fields. Schema case dựa vào dữ liệu đơn quan sát được theo FR-11.
- README FR-10 chưa xác định rõ Admin có được hủy từ shipping hay không. Ghi quan sát ở luồng FR-10 và tránh gán oracle nhánh này.

Các mục này cần làm rõ hoặc chỉ quan sát. Số case bên trên gồm các kỳ vọng có nguồn.
