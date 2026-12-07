# FR-09 discount coupon requirements and boundaries

**Endpoint** `POST /api/apply-coupon`  
**Status** AI-assisted draft for student review

Use the [system requirements](../../README.md#fr-09-mã-giảm-giá-coupon) for FR-09 and SEC-02. Use the [API specification](../../api_specification.md#51-áp-dụng-mã-giảm-giá) for the request fields and the documented response amounts.

## Requirements

| ID | Source | Requirement | Observable result |
| --- | --- | --- | --- |
| `R09-01` | FR-09 C1 | The code must exist and its coupon must be active (`is_active = 1`). | An unknown code or an inactive coupon is declined. |
| `R09-02` | FR-09 C2 | The evaluation date must be strictly before `expired_at`. | Expiry on or before the evaluation date makes the coupon ineligible under the calendar-date reading of the rule. |
| `R09-03` | FR-09 C3 | The order total must be greater than or equal to `min_order_amount`. | A total below the coupon's threshold is ineligible. Equality meets this condition. |
| `R09-04` | FR-09 C4, SEC-02 | Coupon application requires a valid JWT. | A request without valid authentication cannot obtain an applied discount. |
| `R09-05` | FR-09 C5 | The user's previous uses of this coupon must be fewer than `max_uses_per_user`. | A user at or above the limit is ineligible. Another user's recorded uses do not count toward this user's limit. |
| `R09-06` | FR-09 formula | For a percentage coupon, multiply the total by `discount_value` and divide by 100. | On an eligible request, `discount_amount` equals the percentage calculation. |
| `R09-07` | FR-09 formula | For a fixed coupon, the discount equals `discount_value`. | On an eligible request, `discount_amount` equals the configured fixed amount. |
| `R09-08` | FR-09 formula, API §5.1 | Return JSON containing `discount_amount` and `final_amount` for a successful application. The final amount equals the total minus the discount. | Both amounts are present and their values satisfy the applicable calculation. |

## Test setup and observation

- Use an isolated backend and controlled user accounts. Obtain JWTs through normal login. The valid control request uses `Authorization: Bearer <token>` and the same account's `user_id` in the JSON body. Include the actual `X-Student-Id` on all requests at execution time.
- Hold all other eligibility conditions valid when testing one. Establish coupon activity, expiry, and per-user counts before sending the request. Use a dedicated fixture for inactive coupons or for usage counts that a correctly enforced limit would prevent through normal use.
- Begin formula checks with totals that produce whole-number results. At a total of `600000`, seeded `SAVE10` should return a `60000` discount and `540000` final amount. Seeded `BIGBUY` should return `50000` and `550000` respectively.
- Record whether a discount was applied along with the response status and shape. Verify usage counts independently when the case depends on them. Whether application itself records a use remains open in the specification.

## Input and state partitions

| ID | Input or state | Partition or representative | Classification and trace |
| --- | --- | --- | --- |
| `P09-01` | `code` and coupon activity | Exact code for an existing active coupon | Satisfies `R09-01`. |
| `P09-02` | `code` and coupon activity | Exact code for an existing inactive coupon | Ineligible under `R09-01`. |
| `P09-03` | `code` | Unknown code, or no code supplied | Fails the existence condition in `R09-01`. The error response is open. |
| `P09-04` | `code` | Different letter case, surrounding whitespace, or non-string JSON | Contract open on normalization and type handling. |
| `P09-05` | `total_amount` | Numeric total at or above the coupon's minimum | Satisfies `R09-03`. |
| `P09-06` | `total_amount` | Numeric total below the coupon's minimum | Ineligible under `R09-03`. |
| `P09-07` | `total_amount` | Omitted, null, numeric string, or nonnumeric input | The request example uses a number. Defaulting, coercion, and error handling are open. |
| `P09-08` | Authorization | Valid JWT for the controlled user | Satisfies `R09-04`. |
| `P09-09` | Authorization | Missing credentials or invalid JWT | Ineligible under `R09-04`. |
| `P09-10` | `user_id` | Numeric ID of the authenticated test user | Valid control data from API §5.1 and `R09-05`. |
| `P09-11` | `user_id` | Omitted, null, or otherwise inconsistent with the authenticated user | Contract open on field handling. Eligibility still requires a valid JWT and the relevant user's usage count. |
| `P09-12` | Expiry | Evaluation date before `expired_at` | Satisfies `R09-02`. |
| `P09-13` | Expiry | Evaluation date on or after `expired_at` | Ineligible under `R09-02` at calendar-day granularity. |
| `P09-14` | Prior uses by the caller | From zero up to one below the coupon's limit | Satisfies `R09-05`. |
| `P09-15` | Prior uses by the caller | Count at or above the coupon's limit | Ineligible under `R09-05`. |
| `P09-16` | Coupon type | `percent`, such as `SAVE10` | Percentage rule in `R09-06`. |
| `P09-17` | Coupon type | `fixed`, such as `BIGBUY` or `VIP100` | Fixed rule in `R09-07`. |

## Boundary values

Use a one-đồng step for order totals. For expiry, `D` is the recorded evaluation date in the test environment. Use a date-only fixture for the three expiry checks and document its timezone and the assumed day-level cutoff. For usage, use the `VIP100` limit of 2 and isolate the count per account and coupon.

| ID | Boundary | Test value | Expected eligibility with other conditions valid | Trace |
| --- | --- | --- | --- | --- |
| `B09-01` | `SAVE10` just below minimum | `299999` | Ineligible | `R09-03`, `P09-06` |
| `B09-02` | `SAVE10` at inclusive minimum | `300000` | Eligible | `R09-03`, `P09-05` |
| `B09-03` | `SAVE10` just above minimum | `300001` | Eligible | `R09-03`, `P09-05` |
| `B09-04` | `BIGBUY` just below minimum | `499999` | Ineligible | `R09-03`, `P09-06` |
| `B09-05` | `BIGBUY` at inclusive minimum | `500000` | Eligible | `R09-03`, `P09-05` |
| `B09-06` | `BIGBUY` just above minimum | `500001` | Eligible | `R09-03`, `P09-05` |
| `B09-07` | Expiry one day before evaluation | `expired_at = D − 1 day` | Ineligible | `R09-02`, `P09-13` |
| `B09-08` | Expiry on evaluation date | `expired_at = D` | Ineligible | `R09-02`, `P09-13` |
| `B09-09` | Expiry one day after evaluation | `expired_at = D + 1 day` | Eligible | `R09-02`, `P09-12` |
| `B09-10` | One use below limit | 1 use of `VIP100` | Eligible | `R09-05`, `P09-14` |
| `B09-11` | At exclusive usage limit | 2 uses of `VIP100` | Ineligible | `R09-05`, `P09-15` |
| `B09-12` | One use above limit | 3 uses of `VIP100` in a controlled fixture | Ineligible | `R09-05`, `P09-15` |

## Eligibility decision table

`—` marks a condition that is unavailable or unnecessary to determine the result for that row. Coupon type determines the formula once all five conditions pass.

| Setup | C1 Existing and active | C2 Unexpired | C3 Minimum met | C4 Valid JWT | C5 Uses available | Apply discount |
| --- | --- | --- | --- | --- | --- | --- |
| Valid control | Yes | Yes | Yes | Yes | Yes | Yes |
| Unknown code | No | — | — | Yes | — | No |
| Inactive coupon | No | Yes | Yes | Yes | Yes | No |
| Expired coupon | Yes | No | Yes | Yes | Yes | No |
| Below minimum | Yes | Yes | No | Yes | Yes | No |
| Invalid authentication | Yes | Yes | Yes | No | — | No |
| Usage limit reached | Yes | Yes | Yes | Yes | No | No |

## Open contract questions for review

- Which timezone and timestamp granularity define the expiry cutoff? FR-09 states the strict comparison in terms of the current date.
- Does the backend take `total_amount` from the request or derive it from cart state? Which types, precision, and rounding rules apply? Are there other amount limits or a floor on the final amount?
- Is `user_id` required when a valid JWT is present? How should the server respond if the body ID is inconsistent with the authenticated account? At what step is one use recorded?
- Are coupon codes normalized for case or whitespace? Which exact status codes, amount types, and error fields are guaranteed? Which response, if any, takes precedence when several conditions fail?
