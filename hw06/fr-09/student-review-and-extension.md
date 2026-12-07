# FR-09 student review and extension cases

**Endpoint** `POST /api/apply-coupon`  
**Suite total** 40 cases, including 35 AI-generated cases and 5 student-proposed extensions formalized with Codex  
**Execution results** [FR-09 Newman run](execution-results.md)

## Student review

The student marked `TC-COUPON-001` through `TC-COUPON-035` as `VALID` in the review recorded below. This was a set-level decision. Case-specific review reasons remain to be recorded for the audit appendix. The [original cases](generated-test-cases.md) include requirement-based assertions and observations of open contract behavior.

## Extension cases

Use `U`, the controlled accounts, and the [shared preconditions and test data](generated-test-cases.md#shared-preconditions-and-test-data). The [requirements analysis](requirements-and-boundaries.md) defines the trace IDs. Start from isolated fixtures and include the actual `X-Student-Id` on every request, including setup and readback requests.

### TC-COUPON-036 — Send an explicitly null total

**Trace** `R09-03`, `R09-08`, `P09-07` · JSON null partition  
**Steps** Verify that A's fixture cart is empty. As A, send `U` with `total_amount = null`, keeping the key in the JSON body. Record the response status, media type, and amount fields.  
**Observation** Record whether the API declines, defaults the value, or otherwise determines a total. If the response reports a discount, record whether its amounts are usable and whether the effective total meets the coupon minimum where that total can be established.  
**Gap in generated cases** `TC-COUPON-029` omits the field and `TC-COUPON-030` uses nonnumeric text. This case covers an explicit JSON null.

### TC-COUPON-037 — Check a mismatched body user ID

**Trace** `R09-04`, `R09-05`, `P09-11` · Authenticated identity and usage isolation  
**Steps** Use two disposable accounts. Verify that A has zero prior `VIP100` uses and B is at the two-use limit. Submit the `VIP100` request with A's valid JWT and B's numeric ID in the body. Read both accounts' usage counts independently after the request.  
**Expected and observed** The request must leave B's stored state intact. Record whether the mismatch is declined or an application is reported under A's authenticated context. A decline alone cannot establish which account's usage count was consulted. Exact mismatch handling remains open.  
**Gap in generated cases** `TC-COUPON-021` uses matching credentials and body IDs for both accounts. `TC-COUPON-031` and `032` cover an absent or null ID. This case covers a conflicting ID.

### TC-COUPON-038 — Compare the submitted total with the cart total

**Trace** `R09-03`, `R09-06`, `R09-08`, `B09-01` · Cross-field and cart-state observation  
**Steps** Put one controlled product priced at `600000` into A's cart using the documented cart setup routes. Verify the quantity and calculate the subtotal using the fixture price. Send `U` with `total_amount = 299999`, one đồng below the `SAVE10` minimum.  
**Observation** Record whether the API declines the request or uses the verified cart subtotal, which would produce a `60000` discount and `540000` final amount. Capture any other outcome and its basis if observable. FR-08 requires server-side recalculation at checkout. FR-09 and API §5.1 leave the source for the coupon calculation open.  
**Gap in generated cases** `TC-COUPON-006` tests the below-minimum input by itself. This case sets up an opposite eligibility result based on the cart.

### TC-COUPON-039 — Observe a negative mathematical final amount

**Trace** `R09-03`, `R09-07`, `R09-08`, `P09-17` · Fixed-discount arithmetic and final-amount policy  
**Steps** Seed an active, unexpired fixed coupon `OVER150` with discount `150000`, minimum total `100000`, and one available use. Send `U` with `code = "OVER150"` and `total_amount = 100000`.  
**Observation** The uncapped FR-09 arithmetic gives `final_amount = -50000`. Record whether the endpoint returns the negative amount, caps the discount, declines the coupon, or returns another result. Record both amount fields if present. The handling of a negative payable amount remains open.  
**Gap in generated cases** `TC-COUPON-025` covers a fixed discount equal to the total. This case checks behavior when the discount is larger.

### TC-COUPON-040 — Apply concurrently with one use remaining

**Trace** `R09-05`, `R09-07`, `R09-08`, `B09-10`, `B09-11` · Concurrent usage-state observation  
**Steps** Give A one prior use of `VIP100` against its limit of two. Prepare two identical requests using A's own JWT and body ID, `code = "VIP100"`, and `total_amount = 600000`. Dispatch both before awaiting either response and record dispatch and completion order. Read A's usage count after both finish. Use a fresh starting state if client overlap cannot be verified.  
**Expected and observed** Any applied discount should be `100000` with final amount `500000`. Record the two responses and the actual count before and after. If application consumes uses, the stored count must stay at or below two. Two successful responses with no count change record two quotes and zero net uses in this trial.  
**Gap in generated cases** `TC-COUPON-034` repeats a request sequentially. This case checks overlapping requests when only one use remains.

## AI interaction record

**Tool** Codex  
**Recorded** 2026-12-07 at 09:10:05 UTC+07:00

**Student review and suggestions**

> 35 cases are valid, add five for null total, mismatched user id, cart total mismatch, negative final amount, and concurrency

**Recorded output** Cases `TC-COUPON-036` through `TC-COUPON-040` with setup, test data, expected outcomes or observations, and coverage gaps.
