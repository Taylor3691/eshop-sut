# FR-04 student review and extension cases

**Endpoint** `PUT /api/users/me`  
**Suite total** 40 cases, including 35 AI-generated cases and 5 student-proposed extensions formalized with Codex  
**Execution results** [FR-04 Newman run](execution-results.md)

## Student review

The student marked `TC-PROFILE-001` through `TC-PROFILE-035` as `VALID` in the review recorded below. This was a set-level decision. Case-specific review reasons remain to be recorded for the audit appendix. The [original cases](generated-test-cases.md) include both requirement-based assertions and observations of open contract behavior.

## Extension cases

Use `A0`, `U`, and the shared environment and readback steps from the [generated cases](generated-test-cases.md#shared-preconditions-and-inputs). The [requirements analysis](requirements-and-boundaries.md) defines the trace IDs. Start each case from the documented baseline and use the actual `X-Student-Id` on every request.

### TC-PROFILE-036 — Retry the same valid update

**Trace** `R04-01` · State transition and retry  
**Steps** As A, send `U` and verify it with `GET /api/users/me`. Resend the same `U` as A and read back the profile again.  
**Expected** Both readbacks match `U`. Record both PUT response statuses. The required outcome is the same persisted name, address, and phone after the retry.  
**Gap in generated cases** `TC-PROFILE-012` changes the second payload. This case checks the effect of replaying the identical update.

### TC-PROFILE-037 — Interleave updates from two users

**Trace** `R04-01`, `R04-04` · Ownership and state transition  
**Setup** Select two independent accounts A and B. Capture both baselines. Give B a replacement profile with `name = "Le Quoc Bao"`, `shipping_address = "88 Pasteur, Q3, TP.HCM"`, and `phone = "0987654321"`.

| Step | Update | Expected readback with each account's own token |
| --- | --- | --- |
| 1 | A sends `U`. | A matches `U`. B matches B's baseline. |
| 2 | B sends B's replacement profile. | A still matches `U`. B matches B's replacement profile. |
| 3 | A resends `U` with `name = "Tran Minh Anh"`. | A has the new name and retains the address and phone in `U`. B still matches B's replacement profile. |

**Gap in generated cases** `TC-PROFILE-010` uses B as a readback observer. This sequence checks that writes remain isolated when both users take turns updating their profiles.

### TC-PROFILE-038 — Send malformed JSON

**Trace** `R04-01`, API §2.2 · Request syntax validation  
**Steps** Send the raw text below as A with `Content-Type: application/json`. Then read back A's profile. The missing closing brace is intentional.

```text
{"name":"Nguyen Van A","shipping_address":"123 Le Loi, Q1, TP.HCM","phone":"0912345678"
```

**Expected** The malformed request is rejected. All three fields remain at `A0`. Record the response status and body format because API §2.2 leaves the exact error contract open.  
**Gap in generated cases** The original body cases cover valid JSON with missing or unusual field values. This case checks JSON parsing before field validation.

### TC-PROFILE-039 — Save a Vietnamese name with diacritics

**Trace** `R04-01` · Unicode input and persistence  
**Steps** As A, send the full `A0` body with `name = "Nguyễn Thị Minh Châu"`. Read back the profile.  
**Expected** The decoded name contains the same spelling and diacritics as the submitted name. Compare the names after NFC normalization to allow equivalent Unicode representations. The address and phone match `A0`.  
**Gap in generated cases** `TC-PROFILE-015` uses a name written with ASCII characters. This case checks that the profile path preserves Vietnamese diacritics.

### TC-PROFILE-040 — Check for a partial write after an invalid phone

**Trace** `R04-01`, `R04-02`, `B04-01` · Cross-field validation and state verification  
**Steps** As A, send `U` with `phone = "091234567"` so the name and address are valid replacements and the phone is one digit below the minimum. Capture the PUT response and read back all three fields. Use the same request as `TC-PROFILE-003` during execution if one run can retain a distinct result for each objective.  
**Required outcome** The invalid phone is declined and the saved phone stays at `0900000000`.  
**Observation** Compare the saved name and address with `A0` and `U`. Record whether neither, one, or both fields changed and record any unexpected values. The sources leave the atomicity of a rejected update open, so any partial change is a finding for review.  
**Gap in generated cases** `TC-PROFILE-003` asserts only the phone outcome. `TC-PROFILE-013` keeps the other field values at baseline during the invalid request. This case observes whether the valid replacements survive an invalid phone.

## AI interaction record

**Tool** Codex  
**Recorded** 2026-12-06 at 22:04:55 UTC+07:00

**Student review and suggestions**

> the 35 test cases are valid, i suggest adding retry the same valid update interleave 2 users update, send malformed json, save a vietnamese name with diacritics, check for partial write after an invalid phone to cover the gap

**Recorded output** Cases `TC-PROFILE-036` through `TC-PROFILE-040`, with the setup, test data, observations, and original coverage gaps documented above.
