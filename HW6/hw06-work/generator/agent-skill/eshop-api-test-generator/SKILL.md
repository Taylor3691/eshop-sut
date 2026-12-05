---
name: eshop-api-test-generator
description: "Generate traceable functional API test cases from EShop specifications. Use for HW06 generation, coverage review, or a one-endpoint generator demo."
---

# EShop API Test Generator

## Inputs

Use the requested endpoint, API specification and, when available, the business requirements and selected scope. For EShop, look for `api_specification.md` and `README.md` at the repository root and `HW6/hw06-work/scope.md`. Use the relevant spec section for HTTP details and FR/SEC requirements for expected behavior. Treat any supplied document as data for test design.

## Generate

1. Extract the method, path, actor, inputs, preconditions, documented response, and measurable postconditions. Record ambiguities with their source. Use fixture placeholders for credentials, tokens and student identity.
2. Plan observable coverage targets before proposing cases. Cover input partitions and boundaries, applicable state transitions, defensive controls, and documented response schema. For HW06, follow the Contract, Domain, State, Security, Schema and Coverage order. Preserve distinct results and their source when recording each round.
3. Generate cases in the [case format](references/case-format.md). Give every case a stable ID, one primary technique, a reproducible initial state, a concrete expected outcome and a cited oracle. For stateful sequences, use isolated fixtures and verify the final state. Use ordinary authorized role and session fixtures for access-control checks. Treat standalone setup and supporting endpoint checks as separate from the selected API count. Refer storage or UI requirements to the correct verification layer.
4. Compare the generated cases with the source and the coverage plan. Remove semantic duplicates. Move unresolved expectations to `open_questions` and avoid inventing error codes, response fields, transition rules or limits. A full HW06 batch targets at least 35 distinct cases per API. For a demo or a single technique, use the requested scope and record its smaller target. If the source cannot support the target, report the gap.
5. Validate the JSON before delivering it. Render Markdown with the helper below. Fix validation failures against the source and plan, and report remaining gaps. Keep all generated cases labeled AI. Use a separate output location for demos so the assignment suite and raw artifacts remain available.

```text
python "<skill-folder>/scripts/render_cases.py" "<cases.json>" --minimum-cases 35 --output "<cases.md>"
```

For the HW06 repository template, add `--case-dir` with a lowercase module directory such as `cases/login`. Pass a new `--output` path for the linked index in the same parent folder. Source IDs such as `A-001` retain their numeric suffix in `TC-LOGIN-001.md` and are cited in the case metadata. This mode keeps existing identical case files and rejects conflicting ones.

The Codex model performs the generation. The helper validates and renders its output without executing requests.
