# API-C · POST /api/admin/coupons · Test case AI ban đầu

**Số lượng:** 35 ca AI; domain 24, state 4, security 7, schema 0. **Provisional/UNKNOWN:** 0. Mọi ca `Not Run`.

Nguồn: [Scope_API](../../Scope_API.md), [README](../../../README.md), [API specification](../../../api_specification.md). [JSON nguồn](raw/AI-C-cases.json) · [Coverage](AI-C-coverage.md).

| Test case | ID nguồn | Nhóm | Mục tiêu | Hành vi | Oracle |
| --- | --- | --- | --- | --- | --- |
| [TC-COUPON-001](coupon/TC-COUPON-001.md) | `C-001` | state | `new-coupon` | Admin tạo coupon mới | SPEC |
| [TC-COUPON-002](coupon/TC-COUPON-002.md) | `C-002` | state | `duplicate-code` | Tạo trùng code nguyên văn | SPEC |
| [TC-COUPON-003](coupon/TC-COUPON-003.md) | `C-003` | state | `invalid-then-corrected` | Request sai không chiếm code | SPEC |
| [TC-COUPON-004](coupon/TC-COUPON-004.md) | `C-004` | state | `create-read-delete` | Tạo xem rồi xóa coupon | SPEC |
| [TC-COUPON-005](coupon/TC-COUPON-005.md) | `C-005` | security | `admin-auth-missing` | Thiếu JWT Admin | SPEC |
| [TC-COUPON-006](coupon/TC-COUPON-006.md) | `C-006` | security | `admin-auth-invalid` | JWT sai chữ ký | SPEC |
| [TC-COUPON-007](coupon/TC-COUPON-007.md) | `C-007` | security | `admin-auth-expired` | JWT Admin hết hạn thật | SPEC |
| [TC-COUPON-008](coupon/TC-COUPON-008.md) | `C-008` | security | `admin-role-user` | JWT user thường | SPEC |
| [TC-COUPON-009](coupon/TC-COUPON-009.md) | `C-009` | security | `body-role-escalation` | Body khai role admin với JWT user | INFERENCE |
| [TC-COUPON-010](coupon/TC-COUPON-010.md) | `C-010` | security | `admin-wrong-scheme` | JWT sai scheme | INFERENCE |
| [TC-COUPON-011](coupon/TC-COUPON-011.md) | `C-011` | security | `code-sql-payload` | Code chứa payload SQL | INFERENCE |
| [TC-COUPON-012](coupon/TC-COUPON-012.md) | `C-012` | domain | `code-missing` | Thiếu code | SPEC |
| [TC-COUPON-013](coupon/TC-COUPON-013.md) | `C-013` | domain | `code-empty` | Code rỗng | INFERENCE |
| [TC-COUPON-014](coupon/TC-COUPON-014.md) | `C-014` | domain | `code-null` | Code null | INFERENCE |
| [TC-COUPON-017](coupon/TC-COUPON-017.md) | `C-017` | domain | `type-missing` | Thiếu type | SPEC |
| [TC-COUPON-018](coupon/TC-COUPON-018.md) | `C-018` | domain | `type-fixed` | Type fixed hợp lệ | SPEC |
| [TC-COUPON-019](coupon/TC-COUPON-019.md) | `C-019` | domain | `type-invalid` | Type ngoài enum | SPEC |
| [TC-COUPON-020](coupon/TC-COUPON-020.md) | `C-020` | domain | `type-empty` | Type rỗng | SPEC |
| [TC-COUPON-021](coupon/TC-COUPON-021.md) | `C-021` | domain | `type-null` | Type null | SPEC |
| [TC-COUPON-023](coupon/TC-COUPON-023.md) | `C-023` | domain | `discount-missing` | Thiếu discount_value | SPEC |
| [TC-COUPON-024](coupon/TC-COUPON-024.md) | `C-024` | domain | `discount-zero` | discount_value bằng 0 | SPEC |
| [TC-COUPON-025](coupon/TC-COUPON-025.md) | `C-025` | domain | `discount-negative` | discount_value âm | SPEC |
| [TC-COUPON-026](coupon/TC-COUPON-026.md) | `C-026` | domain | `discount-null` | discount_value null | INFERENCE |
| [TC-COUPON-028](coupon/TC-COUPON-028.md) | `C-028` | domain | `percent-100` | discount_value percent bằng 100 | SPEC |
| [TC-COUPON-030](coupon/TC-COUPON-030.md) | `C-030` | domain | `min-order-missing` | Thiếu min_order_amount | SPEC |
| [TC-COUPON-031](coupon/TC-COUPON-031.md) | `C-031` | domain | `min-order-negative` | min_order_amount âm | SPEC |
| [TC-COUPON-032](coupon/TC-COUPON-032.md) | `C-032` | domain | `min-order-zero` | min_order_amount bằng 0 | SPEC |
| [TC-COUPON-033](coupon/TC-COUPON-033.md) | `C-033` | domain | `min-order-null` | min_order_amount null | INFERENCE |
| [TC-COUPON-034](coupon/TC-COUPON-034.md) | `C-034` | domain | `max-uses-missing` | Thiếu max_uses_per_user | SPEC |
| [TC-COUPON-035](coupon/TC-COUPON-035.md) | `C-035` | domain | `max-uses-zero` | max_uses_per_user bằng 0 | SPEC |
| [TC-COUPON-036](coupon/TC-COUPON-036.md) | `C-036` | domain | `max-uses-one` | max_uses_per_user bằng 1 | SPEC |
| [TC-COUPON-037](coupon/TC-COUPON-037.md) | `C-037` | domain | `max-uses-two` | max_uses_per_user bằng 2 | SPEC |
| [TC-COUPON-039](coupon/TC-COUPON-039.md) | `C-039` | domain | `expiry-missing` | Thiếu expired_at | SPEC |
| [TC-COUPON-040](coupon/TC-COUPON-040.md) | `C-040` | domain | `expiry-empty` | expired_at rỗng | INFERENCE |
| [TC-COUPON-041](coupon/TC-COUPON-041.md) | `C-041` | domain | `expiry-null` | expired_at null | INFERENCE |
