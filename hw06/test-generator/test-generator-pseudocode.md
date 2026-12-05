# AI-driven API Test Generator — Pseudocode

> Sơ đồ đi kèm: [`test-generator-design.excalidraw`](test-generator-design.excalidraw) (file nguồn) và [`test-generator-design.png`](test-generator-design.png).
> Generator này tự động hóa đúng quy trình 7 bước đã dùng cho Pool A/B/C của HW06. Có thể đóng gói thành Agent Skill `/gen-api-tests <METHOD> <path>`.

## 1. Nguyên tắc thiết kế

| # | Quyết định | Lý do |
| --- | --- | --- |
| D-1 | LLM chỉ làm 4 việc: trích yêu cầu (S1), lập ma trận (S2), sinh ca (S3), tự rà soát (S4). Parser, Validator và Exporter là **code xác định**. | Kết quả lặp lại được; LLM không tự quyết định ca nào đạt. |
| D-2 | Chỉ đọc đặc tả (black-box): `api_specification.md`, `README.md` (FR/SEC), `test-oracle-policy.md`. Không đọc `backend/`. | Ca do AI sinh phải xuất phát từ spec. Đọc code là việc của người ở bước HUM. |
| D-3 | Mọi điểm spec không nói rõ được gắn cờ `chưa quy định` hoặc `exploratory`, không đoán. | Tránh oracle bịa. Ca `[EXP]` chỉ assert điều chắc chắn: không 5xx, là JSON, DB không đổi sai. |
| D-4 | Có 3 cổng Human-in-the-loop: G1 (duyệt REQ), G2 (duyệt ma trận), G3 (audit từng ca + thêm ca HUM). | Lỗi ở bước đầu lan sang mọi bước sau, nên chặn sớm. |
| D-5 | Mỗi ca có `trace` về ô ma trận và mỗi ô về REQ, mỗi REQ về FR/SEC/mục spec. | Validator kiểm tra được độ phủ; audit lần ngược được nguồn gốc. |
| D-6 | Mọi output LLM phải khớp JSON schema; sai schema thì retry có giới hạn. | Không để output tự do phá các bước sau. |

## 2. Kiểu dữ liệu

```text
EndpointModel {
  method, path                       # "PUT", "/api/admin/orders/:id/status"
  auth        : {required: bool, role: "admin" | "user" | null}
  params      : map<name, TypeHint>  # {"id": "integer > 0"}
  body        : map<name, TypeHint>  # {"status": enum(pending, confirmed, shipping, delivered, canceled)}
  rules       : list<RuleRef>        # FR-10, FR-12, SEC-02, SEC-03 ...
  oracle      : OraclePolicy         # status code, schema, error schema
  undefined   : list<string>         # những gì spec không nói: mã lỗi, biên trên id ...
}

Requirement {                        # một dòng trong REQ table (S1)
  id          : "R-xx"
  statement   : string               # "pending -> confirmed => 2xx"
  source      : FR / SEC / spec § / "D<n>"
  label       : CERTAIN | UNSPECIFIED | EXPLORATORY
  question    : string | null        # câu hỏi xác minh D<n> cho người, nếu label != CERTAIN
}

MatrixCell {                         # một ô trong coverage matrix (S2)
  id          : "DP-02" | "ST-pending-confirmed" | "SEC-03a" | "SV-02" ...
  technique   : DP_BVA | STATE_TRANSITION | SECURITY | SCHEMA
  reqIds      : list<"R-xx">
  priority    : HIGH | MEDIUM | LOW
}

TestCase {                           # output S3
  id          : "<Pool>-AI-nnn" | "<Pool>-HUM-nnn"
  trace       : list<MatrixCell.id>
  label       : CERTAIN | EXPLORATORY
  precondition, request {method, url, headers, body}
  expected    : {status, schema, postcondition}
  auditStatus : null | VALID | INCOMPLETE | INVALID      # chỉ người gán (G3)
}
```

## 3. Luồng chính

```text
function GENERATE_API_TESTS(targetEndpoint, poolPrefix):
    # ---- 1. INPUT (code) ---------------------------------------------
    docs  ← READ(["api_specification.md", "README.md", "hw06/test-oracle-policy.md"])
    model ← SPEC_PARSER(docs, targetEndpoint)              # §4
    if model is null: FAIL("Không tìm thấy endpoint trong spec")

    # ---- S1 + G1: requirements ---------------------------------------
    reqs ← LOOP_UNTIL_APPROVED(gate = "G1"):
        reqs ← LLM_STEP(prompt = P1_EXTRACT, input = model,
                        schema = list<Requirement>)
        reqs ← FLAG_AMBIGUITY(reqs, model)                 # §5
        return HUMAN_GATE("G1", reqs,
                          ask = [r.question for r in reqs if r.question])
        # người sửa REQ, trả lời D1..Dn; câu đã chốt → label = CERTAIN

    # ---- S2 + G2: coverage matrix ------------------------------------
    matrix ← LOOP_UNTIL_APPROVED(gate = "G2"):
        cells ← LLM_STEP(prompt = P2_MATRIX, input = (model, reqs),
                         schema = list<MatrixCell>)
        cells ← cells ∪ STATE_TABLE_CELLS(model)           # 5×5 FR-10, sinh bằng code
        return HUMAN_GATE("G2", cells)                     # người thêm/bớt ô (IDOR, ô mơ hồ ...)

    # ---- S3 + Validator: test cases ----------------------------------
    cases ← []
    for attempt in 1..MAX_REGEN (= 3):
        missing ← matrix.cells − COVERED_CELLS(cases)
        cases   ← cases ∪ LLM_STEP(prompt = P3_GENERATE,
                                   input = (model, reqs, missing, oracle),
                                   schema = list<TestCase>)
        report  ← VALIDATE(cases, matrix, reqs, model.oracle)   # §6
        if report.ok: break
        cases   ← cases − report.rejected               # giữ ca tốt, sinh lại phần lỗi
    if not report.ok: WARN("Validator còn lỗi → chuyển cho người ở G3", report)
    SAVE("03-testcases-ai.md", cases)                    # bản gốc, không sửa (bằng chứng)

    # ---- S4 + G3: review & audit -------------------------------------
    hints ← LLM_STEP(prompt = P4_CRITIC, input = (cases, reqs, matrix),
                     schema = list<{caseId, problem, suggestion}>)
    SAVE("04-review-ai.md", hints)
    final ← HUMAN_GATE("G3", cases, hints):
        for c in cases:
            c.auditStatus ← HUMAN_LABEL(c)              # VALID | INCOMPLETE | INVALID
            if c.auditStatus == INCOMPLETE: c.expected ← HUMAN_EDIT(c.expected)
            if c.auditStatus == INVALID:    mark for drop or regenerate (back to S3)
        humCases ← HUMAN_WRITE(≥ 5, prefix = poolPrefix + "-HUM-")
        return KEEP(cases, VALID ∪ INCOMPLETE) ∪ humCases
    SAVE("05-testcases-final.md", final)

    # ---- 3. OUTPUT & EXECUTION (code) --------------------------------
    collection ← EXPORT_POSTMAN(final, model)            # §7
    dataFiles  ← EXPORT_ITERATION_DATA(final)
    EXPORT_XLSX(final, "HW06_TestCases.xlsx")
    results    ← RUN("newman run collection -e Local.postman_environment.json -d dataFiles")
    for r in results where r.failed and not r.isExploratory:
        HUMAN_VERIFY(r)                                  # oracle đúng? → bug thật hay ca sai
        if bug: OPEN_GITHUB_ISSUE(r)  else: back to G3 for this case
    return {final, collection, results}
```

## 4. Spec Parser (code, không LLM)

```text
function SPEC_PARSER(docs, target):
    section ← FIND_HEADING_CONTAINING(docs.api_spec, target.method + " " + target.path)
    model.method, model.path ← target
    model.params ← EXTRACT_PATH_PARAMS(target.path)     # ":id" → {"id": unknown}
    model.body   ← PARSE_JSON_BLOCK(section) with enum hints from text in "(...)"
    model.auth   ← "Authorization: Bearer" in section or in parent section header
                   role ← "admin" if path starts with "/api/admin" or text says "Admin"
    model.rules  ← FR/SEC ids in README whose text mentions the resource / path
                   (vd. "/api/admin/*" → FR-12, SEC-02, SEC-03; "trạng thái" → FR-10)
    model.oracle ← PARSE(docs.oracle_policy)
    model.undefined ← [k for k in {error codes, response body, bounds, idempotency}
                        if not STATED_IN(section ∪ model.rules)]
    return model
```

## 5. Xử lý điểm đặc tả mơ hồ

```text
function FLAG_AMBIGUITY(reqs, model):
    for r in reqs:
        if r.source is a concrete FR / SEC / spec § and r.statement is stated there:
            r.label ← CERTAIN
        else if r touches something in model.undefined:      # vd. id = 0 → 400 hay 404?
            r.label    ← UNSPECIFIED
            r.question ← "D" + next() + ": " + QUESTION_FOR(r)
        else:                                                # vd. Admin hủy đơn đang shipping?
            r.label    ← EXPLORATORY
    return reqs

# Sau G1:
#   câu đã trả lời → CERTAIN, oracle theo câu trả lời của người
#   câu chưa trả lời → ca sinh ra mang tiền tố "[EXP]" và chỉ được assert:
#       status < 500, Content-Type JSON, không lộ dữ liệu, DB không đổi sai
#   ca [EXP] FAIL không tính là bug nếu không có căn cứ FR/SEC
```

## 6. Validator (code, không LLM)

```text
function VALIDATE(cases, matrix, reqs, oracle):
    errors ← []
    for cell in matrix.cells:
        if no case has cell.id in trace: errors += MISSING(cell)
    for c in cases:
        if not MATCHES_SCHEMA(c, TestCase):                   errors += BAD_SHAPE(c)
        if DUPLICATE_ID(c) or DUPLICATE_REQUEST(c):          errors += DUPLICATE(c)
        if any(t not in matrix.cells for t in c.trace):       errors += DANGLING_TRACE(c)
        if c.label == CERTAIN and not ORACLE_ALLOWS(oracle, c.expected.status, c):
                                                              errors += ORACLE_CONFLICT(c)
        if c.label == EXPLORATORY and c.expected asserts more than {status<500, JSON, no-change}:
                                                              errors += OVER_ASSERT(c)
        if CONTAINS_SECRET(c.request):                        errors += SECRET(c)    # token phải là {{biến}}
    return {ok: errors is empty, errors, rejected: cases referenced by errors}
```

## 7. Exporter (code)

```text
function EXPORT_POSTMAN(final, model):
    col ← new Collection(name = "EShop-HW06")
    col.prerequest ← "pm.request.headers.add({key:'X-Student-Id', value: pm.environment.get('studentId')})"
    for c in final grouped by technique:
        item ← Request(c.request with {{baseUrl}}, {{adminToken}} ...)
        item.prerequest ← SETUP_SCRIPT(c.precondition)        # vd. POST /api/checkout tạo đơn riêng
        name ← (c.label == EXPLORATORY ? "[EXP] " : "") + c.id
        item.test ← [
            pm.test(name + " · status",  expect status == c.expected.status),
            pm.test(name + " · schema",  validate(c.expected.schema)),
            pm.test(name + " · post",    GET lại tài nguyên, so c.expected.postcondition)
        ]
        if setup fails: pm.test.skip(...) → BLOCKED, không tính FAIL
        col.add(item)
    return col
```

## 8. Đóng gói thành Agent Skill (gợi ý)

```text
.claude/skills/gen-api-tests/
├── SKILL.md            # mô tả, cách gọi: /gen-api-tests PUT /api/admin/orders/:id/status C
├── prompts/            # P1_EXTRACT, P2_MATRIX, P3_GENERATE, P4_CRITIC
├── schemas/            # requirement.json, matrix-cell.json, test-case.json
└── scripts/            # parse_spec.py, validate.py, export_postman.py
```

Skill dừng lại ở mỗi cổng G1/G2/G3 và chờ người trả lời trước khi đi tiếp.
