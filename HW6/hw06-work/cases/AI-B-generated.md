# API-B · POST /api/cart · Test case AI ban đầu

**Số lượng:** 39 ca AI; domain 25, state 6, security 7, schema 1. **Provisional/UNKNOWN:** 24. Mọi ca `Not Run`.

Nguồn: [Scope_API](../../Scope_API.md), [README](../../../README.md), [API specification](../../../api_specification.md). [JSON nguồn](raw/AI-B-cases.json) · [Coverage](AI-B-coverage.md).

| Test case | ID nguồn | Nhóm | Mục tiêu | Hành vi | Oracle |
| --- | --- | --- | --- | --- | --- |
| [TC-CART-001](cart/TC-CART-001.md) | `B-001` | state | `empty-to-one` | Giỏ trống nhận một sản phẩm | INFERENCE |
| [TC-CART-002](cart/TC-CART-002.md) | `B-002` | state | `same-product-sum` | Thêm lại P1 cộng số lượng | SPEC |
| [TC-CART-003](cart/TC-CART-003.md) | `B-003` | state | `different-product` | Thêm P2 tạo dòng riêng | INFERENCE |
| [TC-CART-004](cart/TC-CART-004.md) | `B-004` | state | `interleaved-same-product` | Thêm xen kẽ P1 P2 rồi P1 | SPEC |
| [TC-CART-005](cart/TC-CART-005.md) | `B-005` | state | `two-user-isolation` | Hai người dùng có giỏ riêng | INFERENCE |
| [TC-CART-006](cart/TC-CART-006.md) | `B-006` | state | `rejection-preserves-cart` | Thao tác bị từ chối giữ nguyên giỏ | SPEC |
| [TC-CART-007](cart/TC-CART-007.md) | `B-007` | security | `auth-missing` | Thiếu Authorization | SPEC |
| [TC-CART-008](cart/TC-CART-008.md) | `B-008` | security | `auth-empty-bearer` | Bearer rỗng | SPEC |
| [TC-CART-009](cart/TC-CART-009.md) | `B-009` | security | `auth-invalid-signature` | JWT sai chữ ký | SPEC |
| [TC-CART-010](cart/TC-CART-010.md) | `B-010` | security | `auth-expired` | JWT hết hạn thật | SPEC |
| [TC-CART-011](cart/TC-CART-011.md) | `B-011` | security | `auth-wrong-scheme` | Sai scheme Basic | INFERENCE |
| [TC-CART-012](cart/TC-CART-012.md) | `B-012` | security | `cart-user-id-extra` | Body thêm user_id không đổi chủ giỏ | INFERENCE |
| [TC-CART-013](cart/TC-CART-013.md) | `B-013` | security | `id-sql-payload` | ID chứa chuỗi SQL không thay catalog | INFERENCE |
| [TC-CART-014](cart/TC-CART-014.md) | `B-014` | domain | `quantity-two` | Thêm P1 số lượng 2 | INFERENCE |
| [TC-CART-015](cart/TC-CART-015.md) | `B-015` | domain | `id-missing` | Thiếu id | ASSUMPTION |
| [TC-CART-016](cart/TC-CART-016.md) | `B-016` | domain | `id-null` | id null | ASSUMPTION |
| [TC-CART-017](cart/TC-CART-017.md) | `B-017` | domain | `id-negative` | id âm | ASSUMPTION |
| [TC-CART-018](cart/TC-CART-018.md) | `B-018` | domain | `id-nonexistent` | id không tồn tại | ASSUMPTION |
| [TC-CART-019](cart/TC-CART-019.md) | `B-019` | domain | `id-string` | id là chuỗi số | ASSUMPTION |
| [TC-CART-020](cart/TC-CART-020.md) | `B-020` | domain | `name-missing` | Thiếu name | ASSUMPTION |
| [TC-CART-021](cart/TC-CART-021.md) | `B-021` | domain | `name-empty` | name rỗng | ASSUMPTION |
| [TC-CART-022](cart/TC-CART-022.md) | `B-022` | domain | `name-null` | name null | ASSUMPTION |
| [TC-CART-023](cart/TC-CART-023.md) | `B-023` | domain | `name-forged` | name khác catalog | ASSUMPTION |
| [TC-CART-024](cart/TC-CART-024.md) | `B-024` | domain | `name-html` | name có HTML | UNKNOWN |
| [TC-CART-025](cart/TC-CART-025.md) | `B-025` | domain | `price-missing` | Thiếu price | ASSUMPTION |
| [TC-CART-026](cart/TC-CART-026.md) | `B-026` | domain | `price-zero` | price bằng 0 | ASSUMPTION |
| [TC-CART-027](cart/TC-CART-027.md) | `B-027` | domain | `price-negative` | price âm | ASSUMPTION |
| [TC-CART-028](cart/TC-CART-028.md) | `B-028` | domain | `price-null` | price null | ASSUMPTION |
| [TC-CART-029](cart/TC-CART-029.md) | `B-029` | domain | `price-forged` | price khác catalog | ASSUMPTION |
| [TC-CART-030](cart/TC-CART-030.md) | `B-030` | domain | `quantity-missing` | Thiếu quantity | ASSUMPTION |
| [TC-CART-031](cart/TC-CART-031.md) | `B-031` | domain | `quantity-null` | quantity null | ASSUMPTION |
| [TC-CART-032](cart/TC-CART-032.md) | `B-032` | domain | `quantity-zero` | quantity bằng 0 | ASSUMPTION |
| [TC-CART-033](cart/TC-CART-033.md) | `B-033` | domain | `quantity-negative` | quantity âm | ASSUMPTION |
| [TC-CART-034](cart/TC-CART-034.md) | `B-034` | domain | `quantity-fraction` | quantity thập phân | ASSUMPTION |
| [TC-CART-035](cart/TC-CART-035.md) | `B-035` | domain | `quantity-string` | quantity là chuỗi số | ASSUMPTION |
| [TC-CART-036](cart/TC-CART-036.md) | `B-036` | domain | `quantity-boolean` | quantity là boolean | ASSUMPTION |
| [TC-CART-037](cart/TC-CART-037.md) | `B-037` | domain | `extra-total` | Thêm total_amount dư | ASSUMPTION |
| [TC-CART-038](cart/TC-CART-038.md) | `B-038` | domain | `malformed-json` | Body JSON sai cú pháp | INFERENCE |
| [TC-CART-039](cart/TC-CART-039.md) | `B-039` | schema | `cart-response-shape` | Response và trạng thái sau khi thêm | UNKNOWN |
