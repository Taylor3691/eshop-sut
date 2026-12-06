# Pseudocode · EShop API Test Generator

Pseudocode do Codex soạn để mô tả hành vi của [Agent Skill](https://github.com/Taylor3691/eshop-sut/blob/d11030574953ac3d502f7806e22997aa13923113/HW6/hw06-work/generator/agent-skill/eshop-api-test-generator/SKILL.md).

**Đầu vào** Đặc tả API, endpoint, yêu cầu nghiệp vụ được cung cấp, phạm vi và số case mục tiêu.

**Đầu ra** JSON chứa case AI, coverage và điểm chưa có oracle. Markdown là bản đọc được sinh từ JSON đã xác minh.

```text
GENERATE(specification, endpoint, requirements, scope, target_count):
    contract ← find endpoint in specification and extract HTTP contract
    oracle ← map documented behavior from contract and requirements
    open_questions ← record unresolved expectations with source
    plan ← select observable targets for applicable techniques

    for each applicable technique in domain, state, security, schema:
        candidates ← AI_GENERATE(contract, oracle, plan[technique], scope)
        for each candidate in candidates:
            if its expected behavior lacks a source:
                record the unresolved expectation in open_questions
            else if its scenario adds distinct behavior:
                retain it with stable ID, fixtures and oracle

    compare retained cases with plan and target_count
    if supported targets or case count are missing:
        generate another focused batch for the identified gaps
        recheck coverage and counts
    if a gap remains because the oracle is insufficient:
        report the gap and keep supported cases separate

    candidate_document ← package cases, plan and open_questions
    validate required fields, target coverage, IDs and duplicate scenarios
    if valid:
        render candidate_document as Markdown marked AI-generated
    else:
        report the validation failure and revise from the source
```

Trong triển khai này, Codex thực hiện phần đọc đặc tả và sinh case. Script Python chỉ kiểm tra cấu trúc, đếm case, đối chiếu coverage đã khai báo và render Markdown. Tính đúng của oracle được đối chiếu với đặc tả khi rà đầu ra.

## Đối chiếu với sơ đồ quy trình

Sơ đồ Mermaid tham khảo diễn tả cùng trình tự và ba điểm ra quyết định về oracle, coverage và tính hợp lệ của đầu ra. Nguồn của sơ đồ là Codex. [Sơ đồ tham khảo](diagram-ai-reference.mmd)

Quy trình dùng đặc tả và yêu cầu nghiệp vụ để lập ma trận coverage trước khi gọi AI. Case được giữ khi có oracle và hành vi riêng. Quy trình sinh thêm case cho mục tiêu coverage chưa đạt và ghi câu hỏi mở khi nguồn chưa đủ để xác định kỳ vọng. Helper chuyển JSON đã kiểm tra thành Markdown gồm ID, fixture, bước, kỳ vọng và oracle.

Ví dụ `POST /api/login` dùng oracle FR-02 để thiết kế ba case trạng thái quanh ngưỡng khóa và hết hạn khóa. Mã HTTP chính xác ở từng nhánh thất bại được ghi là câu hỏi mở theo §1.2. [Demo và đầu ra được ghi hình](demo/README.md)
