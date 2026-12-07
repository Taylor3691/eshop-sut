# FR-04 profile update requirements and boundaries

**Endpoint** `PUT /api/users/me`  
**Status** AI-assisted draft for student review

Use the [system requirements](../../README.md#fr-04-quản-lý-hồ-sơ-cá-nhân) for business behavior and the [API specification](../../api_specification.md#22-cập-nhật-hồ-sơ-cá-nhân) for the request contract. The source sections are FR-04, SEC-02, SEC-06, and API §§2.1–2.2.

## Requirements

| ID | Source | Requirement | Observable result |
| --- | --- | --- | --- |
| `R04-01` | FR-04, API §2.2 | An authenticated user can update their name, default shipping address, and phone using `name`, `shipping_address`, and `phone`. | Read the user's profile before and after submitting documented valid values. The new values persist. |
| `R04-02` | FR-04 | A valid phone number starts with `0` and contains 10 or 11 digits, including the leading zero. | A valid phone can be saved. A phone that violates the rule must never become the saved phone. |
| `R04-03` | SEC-02, API §2 | Access requires a valid JWT in the `Authorization: Bearer <token>` header. | A request without valid authentication is denied and leaves the profile unchanged. |
| `R04-04` | FR-04 | Users can only update their own profile. | With two controlled accounts, a valid update as account A persists for A. Account B retains its baseline profile. |
| `R04-05` | FR-04, SEC-06 | The profile endpoint must prevent changes to the caller's role. | The stored role remains unchanged. The contract leaves the response to unsupported properties open. |
| `R04-06` | FR-04, API §2.2 | FR-04 restricts email changes through the UI. The API update example lists the three profile fields. | Keep the UI email restriction traceable to FR-04. Record any API-level email field handling as an open contract question. |

Log in using controlled accounts as setup. Use `GET /api/users/me` as the readback request and compare fields where the endpoint exposes them. Set up a known baseline and use replacement values that differ from it. Supply the actual `X-Student-Id` header on both setup and test requests during HW06 execution.

## Input partitions

| ID | Input | Partition or representative | Classification and source |
| --- | --- | --- | --- |
| `P04-01` | `name` | Documented example string `Nguyen Van A` | Documented example, API §2.2 and `R04-01`. |
| `P04-02` | `name` | Omitted, empty, whitespace-only, null, or non-string | Contract open. Presence, normalization, and rejection rules need clarification. |
| `P04-03` | `shipping_address` | Documented example string `123 Le Loi, Q1, TP.HCM` | Documented example, API §2.2 and `R04-01`. |
| `P04-04` | `shipping_address` | Omitted, empty, whitespace-only, null, or non-string | Contract open. Presence, normalization, and rejection rules need clarification. |
| `P04-05` | `phone` | Starts with `0` and has 10 or 11 digits | Valid under `R04-02`. |
| `P04-06` | `phone` | Starts with `0` and has fewer than 10 digits | Invalid under `R04-02`. |
| `P04-07` | `phone` | Starts with `0` and has more than 11 digits | Invalid under `R04-02`. |
| `P04-08` | `phone` | 10 or 11 digits starting with a nonzero digit, e.g. `1912345678` | Invalid under `R04-02`. |
| `P04-09` | `phone` | Contains a letter, e.g. `09123a45678` | Invalid under `R04-02`. |
| `P04-10` | `phone` | Omitted, null, numeric JSON, or formatted with whitespace or punctuation | Contract open on omission, clearing, coercion, and normalization. The documented request uses a JSON string. |
| `P04-11` | `Authorization` | Valid Bearer JWT for the controlled caller | Valid under `R04-03`. |
| `P04-12` | `Authorization` | Missing header or invalid JWT | Invalid under `R04-03`. |

`role` and `email` are outside the documented update fields. Track the role invariant under `R04-05` and the email scope under `R04-06`.

## Phone-length boundaries

The accepted range is **10–11 digits inclusive**. Keep the leading zero and all other inputs valid when varying length. The examples are strings so the zero counts toward the length.

| ID | Boundary | Digits | Input | Expected phone outcome | Trace |
| --- | --- | ---: | --- | --- | --- |
| `B04-01` | Below the minimum | 9 | `091234567` | Invalid. The submitted phone never persists. | `R04-02`, `P04-06` |
| `B04-02` | At the minimum | 10 | `0912345678` | Valid. The submitted phone persists. | `R04-02`, `P04-05` |
| `B04-03` | At the maximum | 11 | `09123456789` | Valid. The submitted phone persists. | `R04-02`, `P04-05` |
| `B04-04` | Above the maximum | 12 | `091234567890` | Invalid. The submitted phone never persists. | `R04-02`, `P04-07` |

Leading zero, digit-only content, authentication, and profile ownership are categorical checks. The sources give no numeric limits for name and address lengths.

## Open contract questions for review

- Does `PUT` permit partial updates? What happens when a field is omitted, null, or empty? If one field is invalid, do the other valid updates persist?
- How does the API handle spaces, punctuation, and non-ASCII digits in phone input? What normalization, if any, occurs before validation?
- Which HTTP statuses and response fields are guaranteed on success and failure? API §§2.1–2.2 specify the request fields but give no exact response schemas. Use observable state and the access decision for assertions supported by the requirements.
