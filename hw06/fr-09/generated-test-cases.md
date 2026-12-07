# FR-09 generated API test cases

**Endpoint** `POST /api/apply-coupon`  
**Design status** AI-generated draft for student audit  
**Status at generation** `NOT RUN` for all 35 cases. See the [execution summary](execution-results.md) for live results.

Use the [FR-09 requirements and boundary analysis](requirements-and-boundaries.md) for the `R09`, `P09`, and `B09` trace IDs and the [API specification](../../api_specification.md#51-áp-dụng-mã-giảm-giá) for the request and response contract.

## Shared preconditions and test data

- Use an isolated backend. Sign in normally as disposable user A. Use A's own JWT and numerical account ID by default. For cases involving user B, sign in separately and use B's own JWT and ID. Include the actual `X-Student-Id` on every HTTP request during execution.
- Verify the coupon state and prior uses for the specified user and code before each case. Begin with zero prior uses unless the case says otherwise. Restore the case fixtures between independent cases. Use controlled records for counts at or above a limit.
- `U` denotes the complete JSON body `{"code":"SAVE10","total_amount":600000,"user_id":A_ID}` after replacing `A_ID` with A's numeric ID. Overrides replace a field and omissions remove it. Use `Content-Type: application/json` and a valid Bearer JWT unless stated otherwise.
- Use seeded `SAVE10` (10%, minimum `300000`, one use), `BIGBUY` (fixed `50000`, minimum `500000`, one use), and `VIP100` (fixed `100000`, minimum `300000`, two uses). Confirm these fixtures are active and unexpired during the run.
- Record the evaluation date `D`, timezone, and clock when preparing the date-only expiry cases. Apply the approved calendar-day reading of the strict expiry rule and record any uncertainty about the runtime cutoff.

| Additional fixture | Type and discount | Minimum | Activity and expiry | Limit |
| --- | --- | ---: | --- | ---: |
| `INACTIVE10` | Percentage, 10% | `300000` | Inactive, expires after `D` | 1 |
| `DATE10` | Percentage, 10% | `300000` | Active, expiry set per case | 1 |
| `EQUAL100` | Fixed, `100000` | `100000` | Active, expires after `D` | 1 |

**Applied** means the response reports an applied discount and includes `discount_amount` and `final_amount` in its JSON body. **Declined** means it grants no usable discount. Capture the actual status, media type, and shape. Exact codes and field types remain open. Compare numeric amounts where the required arithmetic is exact and record the raw representations.

## Coupon eligibility and discount calculations

| Case ID | Objective | Technique and trace | Request or sequence | Expected outcome |
| --- | --- | --- | --- | --- |
| `TC-COUPON-001` | Calculate a percentage discount for an eligible request | Positive control · `R09-01`, `R09-06`, `R09-08`, `P09-01`, `P09-08`, `P09-10`, `P09-16` | Send `U`. | Applied. `discount_amount = 60000` and `final_amount = 540000`. |
| `TC-COUPON-002` | Calculate a fixed discount for an eligible request | Formula partition · `R09-07`, `R09-08`, `P09-17` | Send `U` with `code = "BIGBUY"`. | Applied. `discount_amount = 50000` and `final_amount = 550000`. |
| `TC-COUPON-003` | Require a code that exists | Decision rule C1 · `R09-01`, `P09-03` | Verify that `FR09_UNKNOWN` is absent from the fixture catalog. Send `U` with that code. | Declined. |
| `TC-COUPON-004` | Require an active coupon | Decision rule C1 · `R09-01`, `P09-02` | Confirm `INACTIVE10` is inactive and its other conditions are valid. Send `U` with `code = "INACTIVE10"`. | Declined. |
| `TC-COUPON-005` | Decline an application without a code | Equivalence partitioning · `R09-01`, `P09-03` | Send `U` with `code` omitted. | Declined. |
| `TC-COUPON-006` | Decline `SAVE10` one đồng below its minimum | BVA · `R09-03`, `P09-06`, `B09-01` | Send `U` with `total_amount = 299999`. | Declined. |
| `TC-COUPON-007` | Accept `SAVE10` at its minimum | BVA · `R09-03`, `R09-06`, `R09-08`, `P09-05`, `B09-02` | Send `U` with `total_amount = 300000`. | Applied. `discount_amount = 30000` and `final_amount = 270000`. |
| `TC-COUPON-008` | Accept `SAVE10` one đồng above its minimum | BVA · `R09-03`, `P09-05`, `B09-03` | Send `U` with `total_amount = 300001`. | Applied. Record the amounts for rounding review. |
| `TC-COUPON-009` | Decline `BIGBUY` one đồng below its minimum | BVA · `R09-03`, `P09-06`, `B09-04` | Send `U` with `code = "BIGBUY"` and `total_amount = 499999`. | Declined. |
| `TC-COUPON-010` | Accept `BIGBUY` at its minimum | BVA · `R09-03`, `R09-07`, `R09-08`, `P09-05`, `B09-05` | Send `U` with `code = "BIGBUY"` and `total_amount = 500000`. | Applied. `discount_amount = 50000` and `final_amount = 450000`. |
| `TC-COUPON-011` | Accept `BIGBUY` one đồng above its minimum | BVA · `R09-03`, `R09-07`, `R09-08`, `P09-05`, `B09-06` | Send `U` with `code = "BIGBUY"` and `total_amount = 500001`. | Applied. `discount_amount = 50000` and `final_amount = 450001`. |
| `TC-COUPON-012` | Decline expiry one day before evaluation | BVA · `R09-02`, `P09-13`, `B09-07` | Set `DATE10.expired_at` to `D − 1 day`. Send `U` with `code = "DATE10"`. | Declined. |
| `TC-COUPON-013` | Decline expiry on the evaluation date | BVA · `R09-02`, `P09-13`, `B09-08` | Set `DATE10.expired_at` to `D`. Send `U` with `code = "DATE10"`. | Declined under the calendar-date interpretation. Record the timezone and cutoff assumption with the result. |
| `TC-COUPON-014` | Accept expiry one day after evaluation | BVA · `R09-02`, `P09-12`, `B09-09` | Set `DATE10.expired_at` to `D + 1 day`. Send `U` with `code = "DATE10"`. | Applied. |

## Authentication and usage state

| Case ID | Objective | Technique and trace | Request or sequence | Expected outcome |
| --- | --- | --- | --- | --- |
| `TC-COUPON-015` | Require authentication even with a body user ID | Decision rule C4 · `R09-04`, `P09-09` | Send `U` without the Authorization header. | Declined. |
| `TC-COUPON-016` | Require a valid JWT | Decision rule C4 · `R09-04`, `P09-09` | Send `U` with `Authorization: Bearer not-a-jwt`. | Declined. |
| `TC-COUPON-017` | Enforce a single-use limit | Usage counter · `R09-05`, `P09-15` | Seed one prior use of `SAVE10` for A. Send `U` as A. | Declined. The single-use limit is reached. |
| `TC-COUPON-018` | Allow one use below the two-use limit | BVA · `R09-05`, `R09-07`, `P09-14`, `B09-10` | Seed one prior use of `VIP100` for A. Send `U` with `code = "VIP100"`. | Applied. `discount_amount = 100000` and `final_amount = 500000`. |
| `TC-COUPON-019` | Decline at the two-use limit | BVA · `R09-05`, `P09-15`, `B09-11` | Seed two prior uses of `VIP100` for A. Send `U` with `code = "VIP100"`. | Declined. |
| `TC-COUPON-020` | Decline an existing count above the limit | BVA · `R09-05`, `P09-15`, `B09-12` | Seed three prior uses of `VIP100` for A in the isolated fixture. Send `U` with `code = "VIP100"`. | Declined. |
| `TC-COUPON-021` | Track availability per user | State partition · `R09-05`, `P09-14`, `P09-15` | Seed two `VIP100` uses for B and zero for A. Apply `VIP100` at total `600000` first as B and then as A, with each account's own JWT and body ID. | B is declined. A is eligible and receives the `100000` discount. |
| `TC-COUPON-022` | Track availability per coupon | State partition · `R09-05`, `P09-14`, `P09-15` | Seed two `VIP100` uses and zero `SAVE10` uses for A. Apply `VIP100` at `600000`, then send `U` under the same account. | `VIP100` is declined. `SAVE10` is applied with a `60000` discount. |
| `TC-COUPON-023` | Decline when two eligibility rules fail | Decision rules C1 and C3 · `R09-01`, `R09-03`, `P09-02`, `P09-06` | Send `U` with `code = "INACTIVE10"` and `total_amount = 299999`. | Declined. Record which error is returned as an observation. |
| `TC-COUPON-024` | Decline malformed JSON | Request syntax · API §5.1, `R09-08` | Serialize `U` and remove the final closing brace. Send the raw body with the valid token and JSON content type. | The malformed request is rejected and grants no discount. |
| `TC-COUPON-025` | Return a zero final amount when a fixed discount equals the total | Formula boundary · `R09-07`, `R09-08`, `P09-17` | Send `U` with `code = "EQUAL100"` and `total_amount = 100000`. | Applied. `discount_amount = 100000` and `final_amount = 0`. |

## Open-contract observations

| Case ID | Objective | Technique and trace | Request or sequence | Observation to record |
| --- | --- | --- | --- | --- |
| `TC-COUPON-026` | Observe coupon code case handling | Equivalence partitioning · `R09-01`, `P09-04` | Send `U` with `code = "save10"`. | Record whether the code is declined or resolves to `SAVE10`, including the returned amounts if applied. |
| `TC-COUPON-027` | Observe surrounding whitespace in the code | Equivalence partitioning · `R09-01`, `P09-04` | Send `U` with `code = " SAVE10 "`. | Record whether the spaces are trimmed or the code is declined. |
| `TC-COUPON-028` | Observe numeric-string coercion of the total | JSON type partition · `R09-03`, `P09-07` | Send `U` with `total_amount = "600000"`. | Record rejection or coercion, raw field types, and amounts if applied. |
| `TC-COUPON-029` | Observe an omitted total | Equivalence partitioning · `R09-03`, `P09-07` | Send `U` with `total_amount` omitted. | Record whether the API declines, derives, or defaults the total, and any amounts returned. Keep the fixture cart state recorded. |
| `TC-COUPON-030` | Observe a nonnumeric total | JSON type partition · `R09-03`, `P09-07` | Send `U` with `total_amount = "free"`. | Record the response and any amount fields. An application still needs usable monetary values to meet `R09-08`. |
| `TC-COUPON-031` | Observe whether the JWT suffices when the body ID is omitted | Contract field handling · `R09-04`, `R09-05`, `P09-11` | Send `U` with `user_id` omitted and A's valid JWT. Keep A's usage count at zero and record it. | Record whether the API declines or applies and what can be verified about the chosen user context. |
| `TC-COUPON-032` | Observe an explicitly null body ID | JSON type partition · `R09-04`, `R09-05`, `P09-11` | Send `U` with `user_id = null` and A's valid JWT, with the same controlled initial state as `031`. | Record whether null is rejected, treated as omission, or handled differently. |
| `TC-COUPON-033` | Observe rounding of an otherwise eligible percentage discount | Precision observation · `R09-06`, `R09-08`, `P09-16` | Send `U` with `total_amount = 333333`. | Record both amounts and any rounding. The mathematical values before rounding are `33333.3` and `299999.7`. |
| `TC-COUPON-034` | Observe whether repeated applications record a use | State observation · `R09-05`, `P09-14`, `P09-15` | Verify zero `SAVE10` uses for A. Send the same `U` twice. Read the count after each request using independent fixture readback. | Record both eligibility outcomes and the sequence of usage counts. The spec leaves consumption timing open. |
| `TC-COUPON-035` | Compare applied and declined response shapes | Response schema observation · `R09-01`, `R09-08`, API §5.1 | From independent baselines, send `U` and send `U` with `code = "FR09_UNKNOWN"`. | Record each status, media type, and JSON keys and types where present. The successful response must include both documented amount fields. |

## Coverage and review

- **35 cases total.** Cases 001–025 assert outcomes based on requirements and request syntax. Cases 026–035 record open contract behavior. All five eligibility conditions and all twelve boundary rows are covered.
- The tests use known starting counts and independent coupon fixtures. The ambiguity around when a quote consumes a use is tested explicitly in `TC-COUPON-034`.
- Remaining questions include a null `total_amount`, non-string code inputs, the rules for conflicting user context, the source of the order total, and any minimum final amount when a fixed discount exceeds the total. The required rounding policy and exact error schemas still need review.

## AI interaction record

**Tool** Codex  
**Generation session** 2026-12-07 at 09:00:30 UTC+07:00

**User prompt**

> looks good, lets use the generator skill to make 35 test cases for FR-09.

**Recorded output** The 35 cases and coverage notes in this document.
