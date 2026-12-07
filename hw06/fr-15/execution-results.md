# FR-15 Newman execution results

The verification run on 2026-12-06 at 15:45:00 UTC exercised all 40 cases against the isolated backend at `http://127.0.0.1:3000`, using SUT commit `13e4a5c9d79992b38d73db99f3388a39f5a5fec2`. The catalog smoke check passed. The runner verified `X-Student-Id` on the smoke request and all 311 suite requests. Those 311 requests include 40 catalog baseline requests and 271 requests issued from the case scripts.

| Total cases | Passed | Failed | Contract observations | Blocked |
| ---: | ---: | ---: | ---: | ---: |
| 40 | 10 | 17 | 13 | 0 |

Newman ran 118 assertions with 21 failures, grouped into 17 failed cases. The runner returned exit code 1 for the failures. The tracked SQLite database hash matched before and after both runs. The verification run corrected the request-count calculation and produced the same case outcomes as the first run.

## Confirmed defects

| Requirement | Failing case suffixes (`TC-PRODUCT-`) | Expected | Observed |
| --- | --- | --- | --- |
| FR-15 name validation | `002`, `003`, `004`, `009` | A product requires a name of at most 255 characters. | HTTP `200` and new rows with an omitted, null, empty, or 256-character name. |
| FR-15 price validation | `010`, `011`, `012`, `013`, `015`, `037` | A product requires a numeric price greater than zero. | HTTP `200` and new rows with a missing or null price, `-1`, `0`, or `"free"`. Case `037` created a second product at price `0`, and the first product's values were preserved. |
| FR-15 category validation | `016`, `017`, `018`, `036` | A product must reference an existing category. | HTTP `200` and new rows with a missing, null, nonexistent, or previously deleted category. |
| FR-12 and SEC-02–03 admin access | `020`, `021`, `022` | Product creation requires a valid admin JWT. | All three negative authorization checks returned HTTP `200` and added products to the isolated catalog. |

For the functional validation findings, start with the [valid control request](generated-test-cases.md#shared-preconditions-and-test-data) in the isolated environment and apply the field change from the cited case. Compare the starting and ending catalog ID sets. The JSON report preserves the status and the new row for each finding.

## Extension results

- `036` failed. The fixture category was present before deletion and absent afterward. The create still persisted its ID.
- `037` failed because the zero-price request added a second row. The existing product remained intact.
- `038` passed. `Ấm đun nước điện` retained its diacritics on readback.
- `039` passed. Both POST requests were dispatched before the first completion. They produced two distinct product IDs with the requested values.
- `040` recorded an observation. The API accepted the request and stored `imageUrl` as the empty string. The contract leaves this outcome open.

## Run artifacts

- [Newman HTML report](../reports/fr15-2026-12-06T15-45-00-960Z.html)
- [Per-case JSON results and scripted request details](../reports/fr15-2026-12-06T15-45-00-960Z.json)
- [Expanded Postman collection](../postman/eshop-hw06-fr15.postman_collection.json)
- Private live pre-request console log in `hw06/.local/fr15-smoke-console-2026-12-06T15-45-00-960Z.log`. Screenshot capture is pending.

Re-run from the repository root with `npm --prefix hw06 run fr15` using the [local setup](../README.md).
