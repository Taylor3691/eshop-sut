# FR-09 Newman execution results

The verified run on 2026-12-07 at 02:22:26 UTC exercised all 40 cases against the isolated backend at `http://127.0.0.1:3000`, using SUT commit `13e4a5c9d79992b38d73db99f3388a39f5a5fec2`. The evaluation date was 2026-12-07 in `Asia/Ho_Chi_Minh`. The catalog smoke check passed. The runner verified `X-Student-Id` on the smoke request and all 95 suite requests, including both concurrent application requests.

| Total cases | Passed | Failed | Contract observations | Blocked |
| ---: | ---: | ---: | ---: | ---: |
| 40 | 18 | 7 | 15 | 0 |

Newman ran 94 assertions with 7 failures. The runner returned exit code 1 for those failures. An initial harness error was corrected before scoring the run. Two complete runs returned the same case outcomes. The final JSON records Newman request events as they happen so the setup and the two concurrent POSTs have distinct records. The tracked SQLite database hash matched before and after execution.

## Confirmed defects

| Requirement | Failing case suffixes (`TC-COUPON-`) | Expected | Observed |
| --- | --- | --- | --- |
| FR-09 minimum order amount, C3 | `007`, `010`, `025` | An otherwise eligible total equal to the coupon's minimum qualifies. | HTTP `400` at `300000` for `SAVE10`, at `500000` for `BIGBUY`, and at `100000` for `EQUAL100`. The corresponding above-minimum `SAVE10` and `BIGBUY` cases applied the coupon. |
| FR-09 percentage formula | `001`, `022` | At total `600000`, `SAVE10` gives a `60000` discount and `540000` final amount. | HTTP `200`, a discount of `-5400000`, and a final amount of `6000000`. The exhausted `VIP100` request in case `022` was correctly declined before the incorrect `SAVE10` quote. |
| FR-09 authentication, C4 and SEC-02 | `015`, `016` | Coupon application requires a valid JWT. | Both negative authentication cases returned HTTP `200` and reported an applied discount. |

The approved inputs, prerequisites, and expected outcomes are in the [generated case set](generated-test-cases.md). Compare those cases with the HTTP responses in the per-case JSON report.

## Extension observations

| Case | Observed |
| --- | --- |
| `036` — Null total | HTTP `400` with the minimum-order error. The fixture cart subtotal was zero. |
| `037` — Mismatched user ID | HTTP `400` with the usage-limit error. The independent readback showed both fixture usage counts stayed at their starting values, A at zero and B at two. |
| `038` — Cart and body totals differ | The verified cart subtotal was `600000`. The request body total was `299999`, and the API returned HTTP `400` with the minimum-order error. The source of the coupon total remains an open contract question. |
| `039` — Potential negative final amount | The planned request at `100000` returned HTTP `400`. A separate fresh account ran a diagnostic request at `100001` to clear the minimum boundary, and the API returned a fixed discount of `150000` and a final amount of `-49999`. The spec leaves the payable-amount floor open. |
| `040` — Concurrent requests | Both POSTs were dispatched before either response completed. Both returned HTTP `200` with a `100000` discount and a `500000` final amount. The stored usage count stayed at one after both completed. |

The three expiry cases used independent date-only `DATE10` variants for the previous day, evaluation day, and next day. The observed sequence was declined, declined, applied. Sequential quotes in case `034` also left the stored use count unchanged.

## Run artifacts

- [Newman HTML report](../reports/fr09-2026-12-07T02-22-26-960Z.html)
- [Per-case JSON results, HTTP evidence, and usage readbacks](../reports/fr09-2026-12-07T02-22-26-960Z.json)
- [Expanded Postman collection](../postman/eshop-hw06-fr09.postman_collection.json)
- Private live pre-request console log in `hw06/.local/fr09-smoke-console-2026-12-07T02-22-26-960Z.log`. Screenshot capture is pending.

Re-run from the repository root with `npm --prefix hw06 run fr09` using the [local setup](../README.md).
