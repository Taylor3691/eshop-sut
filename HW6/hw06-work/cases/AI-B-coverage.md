# API-B · Ma trận coverage

Nguồn thiết kế: [Scope_API](../../Scope_API.md). `ASSUMPTION` và `UNKNOWN` cần làm rõ trước khi chấm Pass/Fail.

| Kỹ thuật | Mục tiêu | Case | Oracle |
| --- | --- | --- | --- |
| state | `empty-to-one` | [TC-CART-001](cart/TC-CART-001.md) | INFERENCE |
| state | `same-product-sum` | [TC-CART-002](cart/TC-CART-002.md) | SPEC |
| state | `different-product` | [TC-CART-003](cart/TC-CART-003.md) | INFERENCE |
| state | `interleaved-same-product` | [TC-CART-004](cart/TC-CART-004.md) | SPEC |
| state | `two-user-isolation` | [TC-CART-005](cart/TC-CART-005.md) | INFERENCE |
| state | `rejection-preserves-cart` | [TC-CART-006](cart/TC-CART-006.md) | SPEC |
| security | `auth-missing` | [TC-CART-007](cart/TC-CART-007.md) | SPEC |
| security | `auth-empty-bearer` | [TC-CART-008](cart/TC-CART-008.md) | SPEC |
| security | `auth-invalid-signature` | [TC-CART-009](cart/TC-CART-009.md) | SPEC |
| security | `auth-expired` | [TC-CART-010](cart/TC-CART-010.md) | SPEC |
| security | `auth-wrong-scheme` | [TC-CART-011](cart/TC-CART-011.md) | INFERENCE |
| security | `cart-user-id-extra` | [TC-CART-012](cart/TC-CART-012.md) | INFERENCE |
| security | `id-sql-payload` | [TC-CART-013](cart/TC-CART-013.md) | INFERENCE |
| domain | `quantity-two` | [TC-CART-014](cart/TC-CART-014.md) | INFERENCE |
| domain | `id-missing` | [TC-CART-015](cart/TC-CART-015.md) | ASSUMPTION |
| domain | `id-null` | [TC-CART-016](cart/TC-CART-016.md) | ASSUMPTION |
| domain | `id-negative` | [TC-CART-017](cart/TC-CART-017.md) | ASSUMPTION |
| domain | `id-nonexistent` | [TC-CART-018](cart/TC-CART-018.md) | ASSUMPTION |
| domain | `id-string` | [TC-CART-019](cart/TC-CART-019.md) | ASSUMPTION |
| domain | `name-missing` | [TC-CART-020](cart/TC-CART-020.md) | ASSUMPTION |
| domain | `name-empty` | [TC-CART-021](cart/TC-CART-021.md) | ASSUMPTION |
| domain | `name-null` | [TC-CART-022](cart/TC-CART-022.md) | ASSUMPTION |
| domain | `name-forged` | [TC-CART-023](cart/TC-CART-023.md) | ASSUMPTION |
| domain | `name-html` | [TC-CART-024](cart/TC-CART-024.md) | UNKNOWN |
| domain | `price-missing` | [TC-CART-025](cart/TC-CART-025.md) | ASSUMPTION |
| domain | `price-zero` | [TC-CART-026](cart/TC-CART-026.md) | ASSUMPTION |
| domain | `price-negative` | [TC-CART-027](cart/TC-CART-027.md) | ASSUMPTION |
| domain | `price-null` | [TC-CART-028](cart/TC-CART-028.md) | ASSUMPTION |
| domain | `price-forged` | [TC-CART-029](cart/TC-CART-029.md) | ASSUMPTION |
| domain | `quantity-missing` | [TC-CART-030](cart/TC-CART-030.md) | ASSUMPTION |
| domain | `quantity-null` | [TC-CART-031](cart/TC-CART-031.md) | ASSUMPTION |
| domain | `quantity-zero` | [TC-CART-032](cart/TC-CART-032.md) | ASSUMPTION |
| domain | `quantity-negative` | [TC-CART-033](cart/TC-CART-033.md) | ASSUMPTION |
| domain | `quantity-fraction` | [TC-CART-034](cart/TC-CART-034.md) | ASSUMPTION |
| domain | `quantity-string` | [TC-CART-035](cart/TC-CART-035.md) | ASSUMPTION |
| domain | `quantity-boolean` | [TC-CART-036](cart/TC-CART-036.md) | ASSUMPTION |
| domain | `extra-total` | [TC-CART-037](cart/TC-CART-037.md) | ASSUMPTION |
| domain | `malformed-json` | [TC-CART-038](cart/TC-CART-038.md) | INFERENCE |
| schema | `cart-response-shape` | [TC-CART-039](cart/TC-CART-039.md) | UNKNOWN |

## Khoảng trống

- Response lỗi và schema đóng chưa được đặc tả đầy đủ; xem Scope_API.md mục 5.
- SEC-04, SEC-06, SEC-07 không được chứng minh bởi ba POST trọng tâm. SEC-01/05 cần kiểm tra bổ trợ ở DB, mã hoặc UI.
