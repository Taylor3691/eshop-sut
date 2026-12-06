# API-A · Ma trận coverage

Nguồn thiết kế: [Scope_API](../../Scope_API.md). `ASSUMPTION` và `UNKNOWN` cần làm rõ trước khi chấm Pass/Fail.

| Kỹ thuật | Mục tiêu | Case | Oracle |
| --- | --- | --- | --- |
| state | `new-to-registered` | [TC-REGISTER-001](register/TC-REGISTER-001.md) | SPEC |
| state | `duplicate-email` | [TC-REGISTER-002](register/TC-REGISTER-002.md) | SPEC |
| state | `rejected-then-corrected` | [TC-REGISTER-003](register/TC-REGISTER-003.md) | SPEC |
| state | `distinct-emails` | [TC-REGISTER-004](register/TC-REGISTER-004.md) | SPEC |
| domain | `name-missing` | [TC-REGISTER-005](register/TC-REGISTER-005.md) | SPEC |
| domain | `name-empty` | [TC-REGISTER-006](register/TC-REGISTER-006.md) | INFERENCE |
| domain | `name-null` | [TC-REGISTER-007](register/TC-REGISTER-007.md) | INFERENCE |
| domain | `name-whitespace` | [TC-REGISTER-008](register/TC-REGISTER-008.md) | ASSUMPTION |
| domain | `name-number` | [TC-REGISTER-009](register/TC-REGISTER-009.md) | ASSUMPTION |
| domain | `name-unicode` | [TC-REGISTER-010](register/TC-REGISTER-010.md) | ASSUMPTION |
| domain | `email-missing` | [TC-REGISTER-011](register/TC-REGISTER-011.md) | SPEC |
| domain | `email-empty` | [TC-REGISTER-012](register/TC-REGISTER-012.md) | INFERENCE |
| domain | `email-null` | [TC-REGISTER-013](register/TC-REGISTER-013.md) | INFERENCE |
| domain | `email-no-at` | [TC-REGISTER-014](register/TC-REGISTER-014.md) | SPEC |
| domain | `email-no-local` | [TC-REGISTER-015](register/TC-REGISTER-015.md) | INFERENCE |
| domain | `email-no-domain` | [TC-REGISTER-016](register/TC-REGISTER-016.md) | INFERENCE |
| domain | `email-internal-space` | [TC-REGISTER-017](register/TC-REGISTER-017.md) | INFERENCE |
| domain | `email-case-duplicate` | [TC-REGISTER-018](register/TC-REGISTER-018.md) | ASSUMPTION |
| domain | `email-plus` | [TC-REGISTER-019](register/TC-REGISTER-019.md) | ASSUMPTION |
| domain | `email-trim` | [TC-REGISTER-020](register/TC-REGISTER-020.md) | ASSUMPTION |
| domain | `password-missing` | [TC-REGISTER-021](register/TC-REGISTER-021.md) | SPEC |
| domain | `password-empty` | [TC-REGISTER-022](register/TC-REGISTER-022.md) | SPEC |
| domain | `password-null` | [TC-REGISTER-023](register/TC-REGISTER-023.md) | INFERENCE |
| domain | `password-length-7` | [TC-REGISTER-024](register/TC-REGISTER-024.md) | SPEC |
| domain | `password-length-8` | [TC-REGISTER-025](register/TC-REGISTER-025.md) | SPEC |
| domain | `password-length-9` | [TC-REGISTER-026](register/TC-REGISTER-026.md) | SPEC |
| domain | `password-no-upper` | [TC-REGISTER-027](register/TC-REGISTER-027.md) | SPEC |
| domain | `password-no-lower` | [TC-REGISTER-028](register/TC-REGISTER-028.md) | SPEC |
| domain | `password-no-digit` | [TC-REGISTER-029](register/TC-REGISTER-029.md) | SPEC |
| domain | `password-no-special` | [TC-REGISTER-030](register/TC-REGISTER-030.md) | SPEC |
| domain | `special-at` | [TC-REGISTER-031](register/TC-REGISTER-031.md) | SPEC |
| domain | `special-dollar` | [TC-REGISTER-032](register/TC-REGISTER-032.md) | SPEC |
| domain | `special-percent` | [TC-REGISTER-033](register/TC-REGISTER-033.md) | SPEC |
| domain | `special-star` | [TC-REGISTER-034](register/TC-REGISTER-034.md) | SPEC |
| domain | `special-question` | [TC-REGISTER-035](register/TC-REGISTER-035.md) | SPEC |
| domain | `special-amp` | [TC-REGISTER-036](register/TC-REGISTER-036.md) | SPEC |
| domain | `special-hash` | [TC-REGISTER-037](register/TC-REGISTER-037.md) | ASSUMPTION |
| security | `name-sql-payload` | [TC-REGISTER-038](register/TC-REGISTER-038.md) | INFERENCE |
| security | `email-sql-payload` | [TC-REGISTER-039](register/TC-REGISTER-039.md) | INFERENCE |
| security | `password-response-exposure` | [TC-REGISTER-040](register/TC-REGISTER-040.md) | INFERENCE |
| security | `role-mass-assignment` | [TC-REGISTER-041](register/TC-REGISTER-041.md) | INFERENCE |
| schema | `register-success-shape` | [TC-REGISTER-042](register/TC-REGISTER-042.md) | SPEC |
| schema | `register-reject-shape` | [TC-REGISTER-043](register/TC-REGISTER-043.md) | UNKNOWN |

## Khoảng trống

- Response lỗi và schema đóng chưa được đặc tả đầy đủ; xem Scope_API.md mục 5.
- SEC-04, SEC-06, SEC-07 không được chứng minh bởi ba POST trọng tâm. SEC-01/05 cần kiểm tra bổ trợ ở DB, mã hoặc UI.
