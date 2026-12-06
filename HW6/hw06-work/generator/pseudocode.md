# Pseudocode bộ sinh API test case · bản thảo AI

Đầu vào: đặc tả API, yêu cầu FR/SEC, phạm vi ba API, mục tiêu số case. Đầu ra: JSON case, Markdown từng case, ma trận coverage và câu hỏi chưa có oracle.

```text
GENERATE(spec, requirements, scope, target_per_api):
    for api in scope.selected_apis:
        contract = extract_method_path_actor_fields_and_responses(spec, api)
        oracle = map_documented_fr_sec(requirements, api)
        gaps = record_ambiguities(contract, oracle)
        targets = plan_domain_state_security_schema(contract, oracle)
        cases = []
        for technique in [domain, state, security, schema]:
            candidates = AI_generate_focused_batch(technique, targets)
            for candidate in candidates:
                label_expected(candidate, SPEC | INFERENCE | ASSUMPTION | UNKNOWN)
                if distinct_goal_and_reproducible_fixture(candidate, cases):
                    cases.append(candidate)
        while count(cases) < target_per_api and supported_gap(targets, cases):
            candidates = AI_generate_from_only_missing_targets(targets, cases)
            review_and_append_distinct(candidates, cases)
        validate_ids_sources_coverage_and_case_fields(cases)
        emit_json_and_one_markdown_per_case(cases)
        emit_coverage_and_open_questions(targets, cases, gaps)
    return generated_artifacts
```

Script định dạng không thể tự xác nhận oracle. Sinh viên rà từng case theo đặc tả trước khi chốt suite. Bản thảo này cần đối chiếu với thiết kế/sơ đồ cuối do sinh viên quyết định.
