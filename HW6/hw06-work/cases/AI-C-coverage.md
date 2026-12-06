# API-C · Ma trận coverage

Nguồn thiết kế: [Scope_API](../../Scope_API.md). `ASSUMPTION` và `UNKNOWN` cần làm rõ trước khi chấm Pass/Fail.

| Kỹ thuật | Mục tiêu | Case | Oracle |
| --- | --- | --- | --- |
| state | `new-coupon` | [TC-COUPON-001](coupon/TC-COUPON-001.md) | SPEC |
| state | `duplicate-code` | [TC-COUPON-002](coupon/TC-COUPON-002.md) | SPEC |
| state | `invalid-then-corrected` | [TC-COUPON-003](coupon/TC-COUPON-003.md) | SPEC |
| state | `create-read-delete` | [TC-COUPON-004](coupon/TC-COUPON-004.md) | SPEC |
| security | `admin-auth-missing` | [TC-COUPON-005](coupon/TC-COUPON-005.md) | SPEC |
| security | `admin-auth-invalid` | [TC-COUPON-006](coupon/TC-COUPON-006.md) | SPEC |
| security | `admin-auth-expired` | [TC-COUPON-007](coupon/TC-COUPON-007.md) | SPEC |
| security | `admin-role-user` | [TC-COUPON-008](coupon/TC-COUPON-008.md) | SPEC |
| security | `body-role-escalation` | [TC-COUPON-009](coupon/TC-COUPON-009.md) | INFERENCE |
| security | `admin-wrong-scheme` | [TC-COUPON-010](coupon/TC-COUPON-010.md) | INFERENCE |
| security | `code-sql-payload` | [TC-COUPON-011](coupon/TC-COUPON-011.md) | INFERENCE |
| domain | `code-missing` | [TC-COUPON-012](coupon/TC-COUPON-012.md) | SPEC |
| domain | `code-empty` | [TC-COUPON-013](coupon/TC-COUPON-013.md) | INFERENCE |
| domain | `code-null` | [TC-COUPON-014](coupon/TC-COUPON-014.md) | INFERENCE |
| domain | `type-missing` | [TC-COUPON-017](coupon/TC-COUPON-017.md) | SPEC |
| domain | `type-fixed` | [TC-COUPON-018](coupon/TC-COUPON-018.md) | SPEC |
| domain | `type-invalid` | [TC-COUPON-019](coupon/TC-COUPON-019.md) | SPEC |
| domain | `type-empty` | [TC-COUPON-020](coupon/TC-COUPON-020.md) | SPEC |
| domain | `type-null` | [TC-COUPON-021](coupon/TC-COUPON-021.md) | SPEC |
| domain | `discount-missing` | [TC-COUPON-023](coupon/TC-COUPON-023.md) | SPEC |
| domain | `discount-zero` | [TC-COUPON-024](coupon/TC-COUPON-024.md) | SPEC |
| domain | `discount-negative` | [TC-COUPON-025](coupon/TC-COUPON-025.md) | SPEC |
| domain | `discount-null` | [TC-COUPON-026](coupon/TC-COUPON-026.md) | INFERENCE |
| domain | `percent-100` | [TC-COUPON-028](coupon/TC-COUPON-028.md) | SPEC |
| domain | `min-order-missing` | [TC-COUPON-030](coupon/TC-COUPON-030.md) | SPEC |
| domain | `min-order-negative` | [TC-COUPON-031](coupon/TC-COUPON-031.md) | SPEC |
| domain | `min-order-zero` | [TC-COUPON-032](coupon/TC-COUPON-032.md) | SPEC |
| domain | `min-order-null` | [TC-COUPON-033](coupon/TC-COUPON-033.md) | INFERENCE |
| domain | `max-uses-missing` | [TC-COUPON-034](coupon/TC-COUPON-034.md) | SPEC |
| domain | `max-uses-zero` | [TC-COUPON-035](coupon/TC-COUPON-035.md) | SPEC |
| domain | `max-uses-one` | [TC-COUPON-036](coupon/TC-COUPON-036.md) | SPEC |
| domain | `max-uses-two` | [TC-COUPON-037](coupon/TC-COUPON-037.md) | SPEC |
| domain | `expiry-missing` | [TC-COUPON-039](coupon/TC-COUPON-039.md) | SPEC |
| domain | `expiry-empty` | [TC-COUPON-040](coupon/TC-COUPON-040.md) | INFERENCE |
| domain | `expiry-null` | [TC-COUPON-041](coupon/TC-COUPON-041.md) | INFERENCE |

## Khoảng trống

- Response lỗi và schema đóng chưa được đặc tả đầy đủ; xem Scope_API.md mục 5.
- SEC-04, SEC-06, SEC-07 không được chứng minh bởi ba POST trọng tâm. SEC-01/05 cần kiểm tra bổ trợ ở DB, mã hoặc UI.
