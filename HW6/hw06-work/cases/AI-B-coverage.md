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
| domain | `id-missing` | [TC-CART-015](cart/TC-CART-015.md) | INFERENCE |
| domain | `id-null` | [TC-CART-016](cart/TC-CART-016.md) | INFERENCE |
| domain | `id-negative` | [TC-CART-017](cart/TC-CART-017.md) | INFERENCE |
| domain | `id-nonexistent` | [TC-CART-018](cart/TC-CART-018.md) | INFERENCE |
| domain | `id-string` | [TC-CART-019](cart/TC-CART-019.md) | INFERENCE |
| domain | `name-missing` | [TC-CART-020](cart/TC-CART-020.md) | INFERENCE |
| domain | `name-empty` | [TC-CART-021](cart/TC-CART-021.md) | INFERENCE |
| domain | `name-null` | [TC-CART-022](cart/TC-CART-022.md) | INFERENCE |
| domain | `name-forged` | [TC-CART-023](cart/TC-CART-023.md) | INFERENCE |
| domain | `price-missing` | [TC-CART-025](cart/TC-CART-025.md) | INFERENCE |
| domain | `price-zero` | [TC-CART-026](cart/TC-CART-026.md) | INFERENCE |
| domain | `price-negative` | [TC-CART-027](cart/TC-CART-027.md) | INFERENCE |
| domain | `price-null` | [TC-CART-028](cart/TC-CART-028.md) | INFERENCE |
| domain | `quantity-missing` | [TC-CART-030](cart/TC-CART-030.md) | INFERENCE |
| domain | `quantity-null` | [TC-CART-031](cart/TC-CART-031.md) | INFERENCE |
| domain | `quantity-zero` | [TC-CART-032](cart/TC-CART-032.md) | INFERENCE |
| domain | `quantity-negative` | [TC-CART-033](cart/TC-CART-033.md) | INFERENCE |
| domain | `quantity-fraction` | [TC-CART-034](cart/TC-CART-034.md) | INFERENCE |
| domain | `quantity-string` | [TC-CART-035](cart/TC-CART-035.md) | INFERENCE |
| domain | `quantity-boolean` | [TC-CART-036](cart/TC-CART-036.md) | INFERENCE |
| domain | `malformed-json` | [TC-CART-038](cart/TC-CART-038.md) | INFERENCE |

## Khoảng trống

- Response lỗi và schema đóng chưa được đặc tả đầy đủ; xem Scope_API.md mục 5.
- SEC-04, SEC-06, SEC-07 không được chứng minh bởi ba POST trọng tâm. SEC-01/05 cần kiểm tra bổ trợ ở DB, mã hoặc UI.
