"""
HW06 — AI-Driven API Test Generator (Pseudocode & Reference Architecture)
Student: Hoàng Ngọc (MSSV: 23120146)
SUT: EShop Backend REST API (http://localhost:3000)
Diagram: hw06/AI API Test Generator Architecture.pdf
Agent Skill: .agents/skills/api-testing-eshop/SKILL.md

Input Contract:
    - api_spec (Markdown/OpenAPI): api_specification.md (endpoints, methods, params, bodies, responses)
    - srs_oracle (Markdown): README.md (FR-01..FR-19 business rules, FR-10 state machine, SEC-01..SEC-07)
    - target_api (dict): {pool, fr_id, method, path} selected without teammate duplication
    - student_id (str): "23120146" injected into every request via X-Student-Id header

Output Artifacts:
    - test_suite (list[TestCase]): >= 35 structured test cases across 4 stages + >= 5 human extensions
    - postman_collection (Postman v2.1 JSON): executable collection with Pre-request & Test assertions
    - bva_dataset (CSV): data-driven boundary dataset for Postman Collection Runner / Newman -d
    - reports: Newman HTML/JSON reports, Excel Test Summary (.xlsx), Bug Reports & GitHub Issues
"""

from dataclasses import dataclass, field
from typing import Any, List, Dict, Tuple


@dataclass
class TestCase:
    tc_id: str
    stage: str               # DOMAIN_BVA | STATE_TRANSITION | SECURITY | SCHEMA | HUMAN_EXTEND
    title: str
    preconditions: str
    method: str
    endpoint: str
    headers: Dict[str, str]
    payload: Any
    expected_status: List[int]
    expected_behavior: str
    oracle_ref: str
    audit_status: str = "PENDING"       # VALID | INVALID | INCOMPLETE
    audit_reasoning: str = ""
    why_ai_missed: str = ""             # Prompt quality | Model limitations | API characteristics


def parse_spec_and_oracle(api_spec_md: str, srs_md: str, target_api: Dict[str, str]) -> Tuple[dict, dict]:
    """
    Stage 0 — Spec & Oracle Parser:
    Extracts endpoint contract (path params, query params, JSON body fields, auth header)
    and links business/security oracle rules (FR-xx, FR-10 FSM, SEC-01..SEC-07).
    """
    endpoint_meta = extract_endpoint_contract(api_spec_md, target_api["method"], target_api["path"])
    oracle_rules = extract_fr_and_sec_rules(srs_md, target_api["fr_id"])
    return endpoint_meta, oracle_rules


def generate_4_stage_test_suite(endpoint_meta: dict, oracle_rules: dict) -> List[TestCase]:
    """
    Stage 1–4 — Disciplined 4-Stage AI Test Generator (NO single monolithic prompt).
    Guarantees >= 35 structured, traceable test cases per API.
    """
    suite: List[TestCase] = []

    # STAGE 1: Domain Partitions & Boundary Value Analysis (Target >= 12 cases)
    for param in endpoint_meta["path_params"] + endpoint_meta["query_params"] + endpoint_meta["body_fields"]:
        valid_classes = derive_valid_equivalence_partitions(param, oracle_rules)
        invalid_classes = derive_invalid_partitions(param, oracle_rules)     # empty, whitespace, missing, null, wrong type
        bva_points = derive_boundary_values(param, oracle_rules)             # e.g., min-1, min, max, max+1, 0, -1
        suite.extend(build_cases("DOMAIN_BVA", endpoint_meta, valid_classes + invalid_classes + bva_points))

    # STAGE 2: State Transitions (Target >= 8 cases)
    fsm = extract_state_machine(oracle_rules, endpoint_meta)
    # Examples: FR-03 OTP lifecycle (S0->S1->S2), FR-10 Order FSM (pending->confirmed->shipping->delivered/canceled),
    #           FR-14 Category CRUD lifecycle (S0->S1->S2->S3)
    if fsm:
        suite.extend(build_valid_state_transitions(endpoint_meta, fsm))
        suite.extend(build_invalid_state_transitions(endpoint_meta, fsm))    # skip states, reverse from final states, replay

    # STAGE 3: Security Testing — SEC-01 to SEC-07 (Target >= 10 cases)
    security_vectors = [
        "SEC-01_SENSITIVE_DATA_LEAK",
        "SEC-02_MISSING_FORGED_EXPIRED_JWT",
        "SEC-03_RBAC_PRIVILEGE_ESCALATION",
        "SEC-04_STORED_REFLECTED_XSS",
        "SEC-05_SQL_INJECTION",
        "SEC-06_MASS_ASSIGNMENT",
        "SEC-07_IDOR_OTP_ENTROPY_LOGIC"
    ]
    for vector in security_vectors:
        if is_vector_applicable(vector, endpoint_meta, oracle_rules):
            suite.extend(build_security_cases(endpoint_meta, vector, oracle_rules))

    # STAGE 4: Schema Validation & Protocol Compliance (Target >= 5 cases)
    schema_checks = [
        "exact_2xx_json_schema_and_types",
        "error_4xx_json_schema_no_html_stacktrace",
        "content_type_application_json_strict",
        "wrong_http_method_or_content_type_no_500",
        "no_sensitive_field_exposure"
    ]
    suite.extend(build_schema_cases(endpoint_meta, schema_checks))

    assert len(suite) >= 35, f"Generated only {len(suite)} cases; HW06 requires >= 35 per API"
    return suite


def human_in_the_loop_gate(ai_suite: List[TestCase], oracle_rules: dict) -> List[TestCase]:
    """
    Human-in-the-Loop Gate (HW06 Steps 2 & 3):
    1. Audit every AI-generated test case: assign VALID / INVALID / INCOMPLETE + fix defects
       (e.g., eliminate ambiguous '200/400' expectations, state pollution, cross-FR hallucinations).
    2. Extend with >= 5 human-designed cases missed by AI (cross-endpoint state, deleted-user JWT,
       TOCTOU concurrency, SQLite type coercion, OTP atomicity) and classify root cause.
    """
    audited_suite = []
    for tc in ai_suite:
        tc.audit_status, tc.audit_reasoning = human_review_against_oracle(tc, oracle_rules)
        if tc.audit_status in ("INVALID", "INCOMPLETE"):
            tc = human_correct_test_case(tc)
        audited_suite.append(tc)

    extended_cases = human_design_missed_cases(oracle_rules, min_count=5)
    assert len(extended_cases) >= 5, "HW06 requires >= 5 human-extended cases per API"
    return audited_suite + extended_cases


def compile_and_execute(final_suite: List[TestCase], student_id: str, base_url: str = "http://localhost:3000"):
    """
    Stage 5 & 6 — Collection Compiler, Newman Runner & CI/CD Gate:
    1. Compiles final_suite into Postman Collection v2.1 JSON with:
       - Collection-level Pre-request Script injecting `X-Student-Id: {student_id}`
       - Isolated Setup/Teardown requests to prevent False Positives / State Pollution
       - Post-response pm.test(...) assertions against Test Oracle
    2. Exports BVA CSV dataset for Data-Driven Collection Runner / Newman -d.
    3. Executes Newman locally and in GitHub Actions CI/CD (All-Passing + Single-Failing commits).
    4. Exports Newman HTML/JSON reports, Excel Test Summary (.xlsx), and Bug Reports -> GitHub Issues.
    """
    collection_json = compile_postman_v2_1(
        suite=final_suite,
        pre_request_script=f'pm.request.headers.upsert({{ key: "X-Student-Id", value: "{student_id}" }});',
        base_url=base_url
    )
    bva_csv = export_bva_csv(final_suite)
    newman_result = run_newman_cli(collection_json, bva_csv, reporters=["cli", "htmlextra", "json"])
    bugs = extract_genuine_bugs(newman_result, oracle_only=True)
    return {
        "collection": collection_json,
        "newman_report": newman_result,
        "bugs": bugs,
    }


def run_hw06_pipeline(api_spec_md: str, srs_md: str, selected_apis: List[Dict[str, str]], student_id: str = "23120146"):
    """End-to-end orchestrator across Pool A (FR-03), Pool B (FR-10), and Pool C (FR-14)."""
    all_results = {}
    for target_api in selected_apis:
        endpoint_meta, oracle_rules = parse_spec_and_oracle(api_spec_md, srs_md, target_api)
        ai_suite = generate_4_stage_test_suite(endpoint_meta, oracle_rules)
        final_suite = human_in_the_loop_gate(ai_suite, oracle_rules)
        all_results[target_api["fr_id"]] = compile_and_execute(final_suite, student_id=student_id)
    return all_results
