---
name: api-testing-eshop
description: Disciplined AI-driven API test generator and 5-step testing workflow for EShop backend REST APIs (HW06). Use when generating ≥35 structured API test cases per endpoint across domain partitions, state transitions (FR-10), security (SEC-01 to SEC-07), and schema validation; auditing AI outputs (VALID/INVALID/INCOMPLETE); extending missed security/state cases; building Postman/Newman collections with X-Student-Id headers; setting up GitHub Actions CI/CD; or drafting bug reports.
---

# EShop AI-Driven API Test Generator & Testing Skill (HW06)

Use this skill to execute a disciplined, step-by-step API testing pipeline against EShop backend REST APIs (`http://localhost:3000`) and to automatically generate structured API test cases from the SUT specification.

## Scope & Guardrails

1. **Test Oracle First:** Always treat `README.md` (`FR-01`–`FR-19`, `SEC-01`–`SEC-07`) and `api_specification.md` as the authoritative test oracle — even when `backend/server.js` behaves differently.
2. **Preserve Intentional Bugs:** Do **not** fix or harden intentional EShop defects unless the user explicitly asks to patch them.
3. **No Single Generic Prompt:** Never dump all test cases in one monolithic pass. Always run the 4-stage generation engine (Domain Partitions → State Transitions → Security → Schema Validation) so every step is auditable.
4. **Anti-AI-Cheat Compliance:**
   - Every Postman request MUST inject `X-Student-Id: {StudentID}` via a Collection Pre-request Script.
   - Never fabricate Newman HTML reports, Postman console screenshots, GitHub Actions run screenshots, or self-drawn architecture diagrams. Prompt the human to execute Newman locally, capture real screenshots, and draw the generator diagram themselves.
5. **Group Non-Duplication:** Confirm the user selected 3 distinct APIs — 1 from **Pool A** (`FR-01`–`FR-06`), 1 from **Pool B** (`FR-07`–`FR-11`), and 1 from **Pool C** (`FR-12`–`FR-19`) — not overlapping with teammates.

---

## Input Contract

Before generating tests for an API, collect or confirm:
- `student_id`: Student ID for `X-Student-Id` header.
- `target_api`: HTTP method + path + Pool (`A`, `B`, or `C`) + linked `FR-xx` / `SEC-xx`.
- `base_url`: Default `http://localhost:3000`.
- `spec_sources`: `api_specification.md` and `README.md`.

---

## AI-Driven API Test Generator — 4-Stage Pipeline (Pseudocode)

```python
def generate_api_test_suite(api_spec, srs_oracle, target_api, student_id):
    endpoint = parse_endpoint(api_spec, target_api)
    rules = extract_business_and_security_rules(srs_oracle, endpoint)
    suite = []

    # Stage 1: Domain Partitions & Boundary Value Analysis (>= 12 cases)
    for param in endpoint.params + endpoint.body_fields:
        partitions = derive_equivalence_partitions(param, rules)
        boundaries = derive_bva_points(param, rules)
        suite.extend(build_test_cases(endpoint, "DOMAIN_BVA", partitions + boundaries))

    # Stage 2: State Transitions (>= 8 cases)
    fsm = extract_state_machine(rules, endpoint)  # e.g., FR-10 order states, lockout, OTP, cart
    if fsm:
        suite.extend(build_valid_transitions(endpoint, fsm))
        suite.extend(build_invalid_transitions(endpoint, fsm))  # skips, reverse from final states

    # Stage 3: Security Testing — SEC-01..SEC-07 (>= 10 cases)
    for sec_rule in ["SEC-02_AUTH", "SEC-03_RBAC", "SEC-04_XSS", "SEC-05_SQLI",
                     "SEC-06_MASS_ASSIGNMENT", "SEC-07_OTP_IDOR_LOGIC"]:
        if is_applicable(sec_rule, endpoint):
            suite.extend(build_security_cases(endpoint, sec_rule))

    # Stage 4: Response Schema Validation (>= 5 cases)
    suite.extend(build_schema_cases(endpoint, [
        "exact_2xx_schema", "error_4xx_schema", "content_type_json",
        "no_sensitive_field_leak", "type_and_nullability_strict"
    ]))

    assert len(suite) >= 35, "Target at least 35 test cases per API"
    collection = compile_postman_v2_1(suite, student_id=student_id)
    return suite, collection
```

---

## Step-by-Step Execution Workflow

### Step 1 — Disciplined AI Test Generation (≥ 35 Cases / API)
For each target API, read the matching section in `api_specification.md` and `README.md`, then generate test cases in **4 explicit stages**:
1. **Domain Partitions & BVA (≥ 12 cases):** Valid equivalence class, missing required fields, wrong data types, empty/whitespace strings, max-length boundaries (`255` vs `256`), numeric boundaries (`-1`, `0`, `1`, decimals), invalid email/phone/password formats.
2. **State Transitions (≥ 8 cases):**
   - For Orders (`FR-10`): valid path `pending → confirmed → shipping → delivered`, valid cancel from `pending`/`confirmed`, invalid cancel from `shipping`/`delivered`/`canceled`, invalid jump `pending → delivered`, invalid reverse from final states (`delivered`/`canceled`).
   - For Auth/Cart/Coupons: lockout after 3 failed logins (`FR-02`), single-use OTP (`FR-03`), empty cart checkout (`FR-08`), coupon conditions `C1`–`C5` (`FR-09`).
3. **Security (`SEC-01`–`SEC-07`, ≥ 10 cases):** Missing token, malformed/expired JWT, customer token on Admin endpoint (`SEC-03`), IDOR accessing another user's resource, Mass Assignment injecting `"role": "admin"` (`SEC-06`), SQLi payloads (`' OR '1'='1`), stored/reflected XSS payloads (`<script>alert(1)</script>`), client-side price/`total_amount` tampering (`FR-08`).
4. **Schema Validation (≥ 5 cases):** Exact HTTP status code, `Content-Type: application/json`, required JSON keys & data types, absence of sensitive fields (e.g., `password` hash in user responses), consistent error payload structure.

Output every test case in a standardized table ready for Excel export:
`TC_ID | Category | Title | Preconditions | Method & Endpoint | Headers | Payload/Query | Expected Status | Expected Schema/Behavior | Oracle Ref (FR/SEC)`

### Step 2 — Human Audit Protocol
Prompt the human reviewer to audit **every** generated test case and populate:
- `Audit_Status`: `VALID` | `INVALID` | `INCOMPLETE`
- `Audit_Reasoning`: Concrete justification against `README.md` / `api_specification.md`.
- `Correction`: Exact fix applied to `INVALID` or `INCOMPLETE` cases.

Common audit traps on EShop to highlight for the reviewer:
- Status code mismatch (`200 OK` vs `201 Created` in `api_specification.md`).
- Missing prerequisite setup (e.g., testing `POST /api/checkout` without first populating cart via `POST /api/cart`).
- Confusing EShop's buggy actual implementation with the expected oracle behavior.

### Step 3 — Human Extension (+5 Missed Cases / API)
Guide the human to design **at least 5 additional test cases per API** that AI typically misses, focusing on cross-endpoint state and security logic:
- Cross-user IDOR (`GET /api/orders/:id` or `PUT /api/orders/:id/cancel` using User B's JWT on User A's order).
- Admin self-deletion (`DELETE /api/admin/users/:id` targeting the logged-in admin, `FR-19`).
- Cross-email OTP replay (`POST /api/reset-password` using Email A's OTP for Email B, `FR-03`).
- Atomic CSV import rollback when row N fails validation (`FR-16`).
- Coupon boundary `total_amount == min_order_amount` and `max_uses_per_user` exhaustion (`FR-09`).

Record for each added test case: `Why AI Missed It` (`Prompt quality` | `Model limitation` | `API characteristic`).

### Step 4 — Postman Collection, Newman Execution & CI/CD
1. **Generate Postman Collection v2.1 JSON** containing:
   - Collection-level Pre-request Script injecting `X-Student-Id`:
     ```javascript
     pm.request.headers.upsert({
       key: "X-Student-Id",
       value: pm.environment.get("student_id") || "{{student_id}}"
     });
     console.log("X-Student-Id:", pm.request.headers.get("X-Student-Id"));
     ```
   - Environment variables (`baseUrl`, `student_id`, `userToken`, `adminToken`, `createdId`).
   - Post-response `pm.test(...)` assertions for status code, business logic, and JSON schema validation (`tv4` / `ajv`).
   - Data-driven CSV/JSON dataset for Collection Runner boundary iterations.
2. **Execute via Newman** against running `http://localhost:3000`:
   ```powershell
   newman run postman/eshop-hw06.postman_collection.json `
     -e postman/local.postman_environment.json `
     -r cli,htmlextra `
     --reporter-htmlextra-export reports/newman-report.html
   ```
3. **CI/CD Integration (GitHub Actions):**
   - Provide `.github/workflows/api-tests.yml` that starts `backend/server.js`, waits for `http://localhost:3000/api/products`, runs Newman, and uploads the HTML report artifact.
   - Remind the user to produce **two sample commits**: one **All-Passing** run and one **Single-Failing** run, capturing links and screenshots for the CI/CD report.

### Step 5 — Bug Reporting & Mandatory HW06 Deliverables
For each genuine discrepancy between EShop's actual response and `README.md` / `api_specification.md`:
- Draft a structured bug report (for both `bug-report.md` and **GitHub Issues** with screenshot):
  - `Bug ID`, `Title`, `Severity`, `Oracle Ref (FR/SEC)`, `Endpoint`, `Steps to Reproduce`, `Expected Result`, `Actual Result`, `Found By (AI / Human Extension)`, `Evidence Screenshot`.
- Remind the user to finalize all mandatory submission artifacts before zipping `<StudentID>_HW06_AI_API_<SelfAssessedGrade>.zip`:
  - `main-report.md/.pdf`, `AI-audit-report.md/.pdf`, `AI-critique.md/.pdf` (**strictly 200–300 words**), `bug-report.md/.pdf`, `cicd-report.md`, Excel test cases & summary, Postman `.json` + Newman HTML report + Postman feature list, **self-drawn** generator diagram + pseudocode, `git-log.txt` (1 commit per step), and `README.md` (30/30/30/10 self-assessment table + metrics summary).
