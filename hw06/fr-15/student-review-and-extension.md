# FR-15 student review and extension cases

**Endpoint** `POST /api/products`  
**Suite total** 40 cases, including 35 AI-generated cases and 5 student-proposed extensions formalized with Codex  
**Execution results** [FR-15 Newman run](execution-results.md)

## Student review

The student marked `TC-PRODUCT-001` through `TC-PRODUCT-035` as `VALID` in the review recorded below. This was a set-level decision. Case-specific review reasons remain to be recorded for the audit appendix. The [original cases](generated-test-cases.md) include both requirement-based assertions and observations of open contract behavior.

## Extension cases

Use `U`, `C1`, `C2`, and the [shared preconditions and test data](generated-test-cases.md#shared-preconditions-and-test-data). The [requirements analysis](requirements-and-boundaries.md) defines the trace IDs. Use the isolated backend and retain the actual `X-Student-Id` header on every request, including fixture setup and catalog readback.

### TC-PRODUCT-036 — Create with a stale category ID

**Trace** `R15-04`, `P15-11` · Reference integrity after a state change  
**Steps** As admin, create an unused disposable category named `FR15 Temporary Category` with `POST /api/categories`. Confirm its ID appears in `GET /api/categories`, then delete it with `DELETE /api/categories/:id`. Verify the ID is absent from the category list before sending `U` with that ID as `category_id`. Compare the catalog before and after the product request.  
**Expected** The stale reference is rejected and the catalog gains no product. Record the actual response status. If the category lifecycle cannot be established, report the case as blocked.  
**Gap in generated cases** `TC-PRODUCT-018` uses an ID absent from the category list. This case verifies the transition from an existing category to a stale reference.

### TC-PRODUCT-037 — Check an existing product after a rejected create

**Trace** `R15-01`, `R15-03`, `B15-08` · State preservation after rejection  
**Steps** As admin, establish the fixture by sending `U` with `name = "FR15 Existing Fixture"`. Capture its product ID and detail response. Submit a second request with the same name, `price = 0`, `category_id = C2`, and `description = "FR15 rejected create description"`. Compare the catalog ID set and read back the existing product by its captured ID.  
**Expected** The catalog gains no ID. The existing product retains its original name, price, category, description, and image URL where exposed by readback.  
**Gap in generated cases** `TC-PRODUCT-013` checks for an unexpected new row after a zero-price request. This case also checks for an unintended change to an existing record.

### TC-PRODUCT-038 — Save a Vietnamese product name

**Trace** `R15-01`, `R15-02`, `P15-01` · Unicode input and persistence  
**Steps** Send `U` with `name = "Ấm đun nước điện"`. Identify the new ID from the catalog difference and read back the product.  
**Expected** Exactly one product is created. After NFC normalization, the decoded name matches `Ấm đun nước điện`, including its diacritics. Its price and category match `U`.  
**Gap in generated cases** `TC-PRODUCT-026` explores Unicode counting near the length limit. This case verifies preservation of an ordinary Vietnamese name well within that limit.

### TC-PRODUCT-039 — Create two distinct products concurrently

**Trace** `R15-01`, `R15-04`, `P15-10`, `P15-17` · Concurrent state changes  
**Steps** Capture the starting catalog. Prepare two valid bodies from `U`. Use `FR15 Concurrent A`, price `100000`, and category `C1` in the first. Use `FR15 Concurrent B`, price `200000`, and category `C2` in the second. Dispatch both POSTs with the valid admin token before awaiting either response. Record dispatch and completion for each request to verify overlap at the client. Once both finish, compare catalog IDs and read back both new records.  
**Expected** Exactly two distinct new IDs appear. Each product retains the name, price, and category from its own request. If client-side overlap cannot be shown, record the trial as inconclusive and repeat from a fresh catalog baseline.  
**Gap in generated cases** The original cases send one create at a time. This case checks whether overlapping valid requests both persist their own data.

### TC-PRODUCT-040 — Send an explicitly empty image URL

**Trace** `R15-06`, `P15-16` · Empty-value equivalence partition  
**Steps** Send `U` with `imageUrl = ""`, keeping the key in the JSON body. Capture the response and compare the catalog before and after. If a product was created, read back the image field and the required product fields.  
**Observation** Record whether the request is rejected or creates a product. If it creates one, capture whether `imageUrl` remains the empty string, becomes null, is absent, or receives a default. The spec leaves the image result open. The required product fields can still be compared with `U`.  
**Gap in generated cases** `TC-PRODUCT-032` omits the key and `TC-PRODUCT-033` supplies nonempty text. This case covers a present key with an explicitly empty value.

## AI interaction record

**Tool** Codex  
**Recorded** 2026-12-06 at 22:38:04 UTC+07:00

**Student review and suggestions**

> 35 test cases are valid, i suggest adding create with a stale category id, check an existing product after a rejected create, save a vietnamese product name, create two distinct products concurrently, send an explicitly empty image URL to cover the gap

**Recorded output** Cases `TC-PRODUCT-036` through `TC-PRODUCT-040` with the setup, test data, expected outcomes or observations, and trace to the earlier coverage.
