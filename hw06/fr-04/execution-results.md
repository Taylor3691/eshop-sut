# FR-04 Newman execution results

The live run on 2026-12-06 at 15:11:44 UTC exercised all 40 profile update cases. The isolated backend was served at `http://127.0.0.1:3000` from SUT commit `13e4a5c9d79992b38d73db99f3388a39f5a5fec2`. The catalog smoke check passed. The runner verified the student header on the smoke request and all 180 suite requests.

| Total cases | Passed | Failed | Contract observations | Blocked |
| ---: | ---: | ---: | ---: | ---: |
| 40 | 16 | 6 | 18 | 0 |

The 18 observations cover behaviors whose expected outcomes remain open in the API spec. Newman ran 155 assertions and failed 6. The runner returned exit code 1 for the failures. The tracked SQLite database hash matched before and after execution.

## Confirmed defect — Invalid phone numbers persist

FR-04 requires 10 or 11 digits starting with `0`. The server returned HTTP `200` and saved each invalid phone below instead of preserving the account's valid baseline phone `0900000000`.

| Failed case | Invalid phone saved | Condition |
| --- | --- | --- |
| `TC-PROFILE-003` | `091234567` | 9 digits |
| `TC-PROFILE-004` | `091234567890` | 12 digits |
| `TC-PROFILE-005` | `1912345678` | Nonzero first digit |
| `TC-PROFILE-006` | `09123a45678` | Contains a letter |
| `TC-PROFILE-013` | `1912345678` | First update of the recovery sequence |
| `TC-PROFILE-040` | `091234567` | Invalid phone with valid name and address replacements |

To reproduce on an isolated fixture, sign in as its ordinary test user and confirm the baseline with `GET /api/users/me`. Send the [valid profile update body](generated-test-cases.md#shared-preconditions-and-inputs) with its phone replaced by the 9-digit example. Read the same profile with the same authenticated account. The invalid phone is returned as the stored value. In case `TC-PROFILE-040`, the name and address also changed to the submitted values.

The identical retry, interleaved updates, malformed JSON rejection, and Vietnamese name extension cases passed. See the [extension cases](student-review-and-extension.md) for their inputs.

## Run artifacts

- [Newman HTML report](../reports/fr04-2026-12-06T15-11-44-612Z.html)
- [Per-case JSON results](../reports/fr04-2026-12-06T15-11-44-612Z.json)
- [Expanded Postman collection](../postman/eshop-hw06-fr04.postman_collection.json)
- Private pre-request console log in `hw06/.local/fr04-smoke-console-2026-12-06T15-11-44-612Z.log`. The real output is also open in the **HW06 Newman header evidence** terminal tab for screenshot capture.

Re-run from the repository root with `npm --prefix hw06 run fr04` and the private student ID configuration described in the [setup guide](../README.md).
