# FR-04 generated API test cases

**Endpoint** `PUT /api/users/me`  
**Design status** AI-generated draft for student audit  
**Status at generation** `NOT RUN` for all 35 cases. See the [execution summary](execution-results.md) for the live results.

Use the [FR-04 requirements and boundary analysis](requirements-and-boundaries.md) for the `R04`, `P04`, and `B04` trace IDs. Use [API §§2.1–2.2](../../api_specification.md#2-người-dùng-users) for the request and readback routes.

## Shared preconditions and inputs

- Use the isolated HW06 backend. Start each case with a fresh or restored disposable account A and verify its baseline `A0`. For the ownership case, also verify a separate account B with different baseline profile values. Capture the role from an available read-only test fixture view when the profile readback lacks it.
- Log in as A to obtain its own valid Bearer JWT. Use that token by default and for A's readback. Use B's own token for B's readback. Record profile values through `GET /api/users/me` before and after the operation. Treat unavailable observations as blocked assertions.
- Send JSON with `Content-Type: application/json`. Add the actual `X-Student-Id` to each request, including supporting requests. Isolate or reset the test data before the next case.
- Each row specifies a `PUT /api/users/me` request. `U` is the full valid update body below. A field override means every other value in `U` stays the same. An omission removes the key entirely. Quoted values are JSON strings.

| Field | Baseline `A0` | Valid update `U` |
| --- | --- | --- |
| `name` | `Nguyen Minh An` | `Nguyen Van A` |
| `shipping_address` | `45 Nguyen Trai, Q1, TP.HCM` | `123 Le Loi, Q1, TP.HCM` |
| `phone` | `0900000000` | `0912345678` |

## Phone validation

| Case ID | Objective | Technique and trace | Request or sequence | Expected outcome |
| --- | --- | --- | --- | --- |
| `TC-PROFILE-001` | Accept the inclusive 10-digit minimum | BVA · `R04-01`, `R04-02`, `P04-05`, `B04-02` | Send `U`. | The readback shows the three values in `U`, including the literal leading zero in `0912345678`. |
| `TC-PROFILE-002` | Accept the inclusive 11-digit maximum | BVA · `R04-02`, `P04-05`, `B04-03` | Send `U` with `phone = "09123456789"`. | The saved phone is `09123456789`. |
| `TC-PROFILE-003` | Decline a phone one digit below the minimum | BVA · `R04-02`, `P04-06`, `B04-01` | Send `U` with `phone = "091234567"`. | The phone is declined. The saved phone remains `0900000000`. |
| `TC-PROFILE-004` | Decline a phone one digit above the maximum | BVA · `R04-02`, `P04-07`, `B04-04` | Send `U` with `phone = "091234567890"`. | The phone is declined. The saved phone remains `0900000000`. |
| `TC-PROFILE-005` | Require a leading zero at a valid length | Equivalence partitioning · `R04-02`, `P04-08` | Send `U` with `phone = "1912345678"`. | The phone is declined. The saved phone remains `0900000000`. |
| `TC-PROFILE-006` | Decline a phone containing a letter | Equivalence partitioning · `R04-02`, `P04-09` | Send `U` with `phone = "09123a45678"`. | The phone is declined. The saved phone remains `0900000000`. |

## Authentication and profile ownership

| Case ID | Objective | Technique and trace | Request or sequence | Expected outcome |
| --- | --- | --- | --- | --- |
| `TC-PROFILE-007` | Require the authentication header | Access control · `R04-03`, `P04-12` | Send `U` with no `Authorization` header. | Access is denied. A's profile remains `A0`. |
| `TC-PROFILE-008` | Require the documented Bearer scheme | Access control · `R04-03`, `P04-12` | Send `U` with the valid JWT from A's login as the entire `Authorization` header value, without the `Bearer` scheme. | Access is denied. A's profile remains `A0`. |
| `TC-PROFILE-009` | Require a valid JWT | Access control · `R04-03`, `P04-12` | Send `U` with `Authorization: Bearer not-a-jwt`. | Access is denied. A's profile remains `A0`. |
| `TC-PROFILE-010` | Keep two users' profiles independent | Ownership and state verification · `R04-04`, `P04-11` | With A and B signed in independently, send `U` as A. Read each profile using its own token. | A's profile reflects `U`. B's profile matches B's captured baseline. |
| `TC-PROFILE-011` | Preserve the role during a profile update | State invariant · `R04-01`, `R04-05` | Capture A's current role. Send `U` as A and read the profile and role afterward. | Profile values match `U`. A has the same role as before. |

## Profile state changes

| Case ID | Objective | Technique and trace | Request or sequence | Expected outcome |
| --- | --- | --- | --- | --- |
| `TC-PROFILE-012` | Persist the latest valid update | State transition · `R04-01`, `P04-01` | Send `U` and verify its saved name. Send `U` again with `name = "Tran Minh Anh"`. | The first readback has `Nguyen Van A`. The final readback has `Tran Minh Anh` and retains the address and phone from `U`. |
| `TC-PROFILE-013` | Accept a valid update after a declined phone | State transition · `R04-01`, `R04-02`, `P04-05`, `P04-08` | Send `A0` with `phone = "1912345678"` and read back the phone. Then send `U` in the same session. | The first request leaves the baseline phone in place. The second persists `U`. |
| `TC-PROFILE-014` | Read the change after signing in again | Persistence · `R04-01`, `R04-03` | Send `U` as A and verify its readback. Sign in again as A and read the profile using the token returned by that login. | The second login's readback still matches `U`. |
| `TC-PROFILE-015` | Change the name while retaining other field values | Field independence · `R04-01`, `P04-01` | Send the complete `A0` body with only `name = "Nguyen Van A"` changed. | The name changes. Address and phone match their baseline values. |
| `TC-PROFILE-016` | Change the address while retaining other field values | Field independence · `R04-01`, `P04-03` | Send the complete `A0` body with only `shipping_address = "123 Le Loi, Q1, TP.HCM"` changed. | The address changes. Name and phone match their baseline values. |
| `TC-PROFILE-017` | Change the phone while retaining other field values | Field independence · `R04-01`, `R04-02`, `P04-05` | Send the complete `A0` body with only `phone = "0912345678"` changed. | The phone changes. Name and address match their baseline values. |

## Open-contract observations

These cases capture behavior where the sources leave the expected result open. A concrete response code or stored value becomes a compliance assertion only when the review can cite a requirement for it.

| Case ID | Objective | Technique and trace | Request or sequence | Observation to record |
| --- | --- | --- | --- | --- |
| `TC-PROFILE-018` | Check the digit repertoire in phone validation | Equivalence partitioning · `R04-02`, phone normalization question | Send `U` with `phone = "0９１２３４５６７８"`, using an ASCII zero and nine full-width digits. | Record whether the request is declined or the phone is stored. If stored, capture whether the digits were preserved or normalized. |
| `TC-PROFILE-019` | Observe an omitted name | Equivalence partitioning · `R04-01`, `P04-02` | Send `U` with `name` omitted. | Record the response and whether the name is retained or cleared, and which provided fields persist. |
| `TC-PROFILE-020` | Observe an omitted shipping address | Equivalence partitioning · `R04-01`, `P04-04` | Send `U` with `shipping_address` omitted. | Record the response and whether the address is retained or cleared, and which provided fields persist. |
| `TC-PROFILE-021` | Observe an omitted phone | Equivalence partitioning · `R04-01`, `P04-10` | Send `U` with `phone` omitted. | Record the response and whether the phone is retained or cleared, and which provided fields persist. |
| `TC-PROFILE-022` | Observe a JSON object with zero update fields | Equivalence partitioning · `R04-01`, `P04-02`, `P04-04`, `P04-10` | Send `{}`. | Record whether the empty update is declined, leaves the profile unchanged, or alters stored fields. |
| `TC-PROFILE-023` | Observe an explicitly empty name | Equivalence partitioning · `R04-01`, `P04-02` | Send `U` with `name = ""`. | Record whether the name is rejected, cleared, or stored as an empty string, along with other changes. |
| `TC-PROFILE-024` | Observe an explicitly empty shipping address | Equivalence partitioning · `R04-01`, `P04-04` | Send `U` with `shipping_address = ""`. | Record whether the address is rejected, cleared, or stored as an empty string, along with other changes. |
| `TC-PROFILE-025` | Observe whether an empty phone requests clearing | Equivalence partitioning · `R04-02`, phone clearing question | Send `U` with `phone = ""`. | Record whether the request is declined or the field is cleared, and which other fields persist. An empty string satisfies no valid phone format. |
| `TC-PROFILE-026` | Observe an explicit null name | Equivalence partitioning · `R04-01`, `P04-02` | Send `U` with `name = null`. | Record the response and whether the original name remains or is cleared. |
| `TC-PROFILE-027` | Observe an explicit null shipping address | Equivalence partitioning · `R04-01`, `P04-04` | Send `U` with `shipping_address = null`. | Record the response and whether the original address remains or is cleared. |
| `TC-PROFILE-028` | Observe an explicit null phone | Equivalence partitioning · `R04-02`, `P04-10` | Send `U` with `phone = null`. | Record the response and whether the original phone remains or is cleared. |
| `TC-PROFILE-029` | Observe a numeric name value | JSON type partition · `R04-01`, `P04-02` | Send `U` with `name = 123` as a JSON number. | Record whether the request is declined or the value is accepted, and the saved value and type if exposed. |
| `TC-PROFILE-030` | Observe a list-valued shipping address | JSON type partition · `R04-01`, `P04-04` | Send `U` with `shipping_address = ["123 Le Loi", "TP.HCM"]` as a JSON array. | Record whether the request is declined or the value is accepted, and the saved value and type if exposed. |
| `TC-PROFILE-031` | Observe a numeric phone value | JSON type partition · `R04-02`, `P04-10` | Send `U` with `phone = 912345678` as a JSON number. | Record the response and saved phone. Any saved phone value still has to meet the required length and prefix. |
| `TC-PROFILE-032` | Observe handling of surrounding phone whitespace | Equivalence partitioning · `R04-02`, `P04-10` | Send `U` with `phone = " 0912345678 "`. | Record the response and any stored normalization. A saved phone must satisfy the required format. |
| `TC-PROFILE-033` | Observe handling of an internal phone separator | Equivalence partitioning · `R04-02`, `P04-10` | Send `U` with `phone = "0912-345678"`. | Record the response and any stored normalization. A saved phone must satisfy the required format. |
| `TC-PROFILE-034` | Observe handling of an extra email field | Contract field handling · `R04-06` | Capture A's fixture email. Send `U` with an additional `email = "fr04-observation@example.invalid"`. | Record whether the field is ignored, rejected, or reflected in A's own profile. The UI requirement alone leaves this API outcome open. |
| `TC-PROFILE-035` | Inspect the success and validation-error response shapes | Response schema observation · `R04-01`, `R04-02`, API §2.2 | Send `U`. Then send `U` with `phone = "091234567"`. Inspect each `PUT` response. | Record the HTTP status, media type, and body shape and field types, if a body is present. Compare with any response schema established during review. |

## Coverage and review

- **35 cases total.** Cases 001–017 have behavior assertions grounded in the requirements. Cases 018–035 explore open parts of the contract. Cases 001–004 cover all four phone-length boundaries.
- An invalid-phone case asserts the previous phone remains. Whether the same request may apply updates to the other fields remains an open question.
- Case 011 checks the role invariant during a normal update. The review still needs evidence that the API enforces the protected-field rule in SEC-06.
- Review the deliberately provisional outcomes for omitted values, clearing, JSON types, normalization, and response schemas before using them as pass or fail criteria.

## AI interaction record

**Tool** Codex  
**Generation session** 2026-12-06, UTC+07:00

**User prompt**

> looks good, lets use the generator skill to make 35 test cases for FR-04.

**Recorded output** The 35 cases and coverage notes in this document.
