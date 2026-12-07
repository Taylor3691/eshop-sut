---
name: api-test-generator
description: Generate traceable API test cases from requirements and endpoint specifications. Use for API contract analysis, input partitions, boundary values, role and state coverage, or staged test case design for EShop HW06.
---

# API test generator

Turn the selected method and path, API contract, and business requirements into a reviewable case set. Use the repo's designated test oracle. Treat implementation details and example responses as evidence about the system, with their source recorded.

For EShop HW06, read the [assignment-specific guidance](references/eshop-hw06.md) before starting. The design works for other APIs with their own sources and constraints.

## Design and generate

1. Identify the target endpoint, authoritative rules, supported input fields and locations, documented output, caller roles, and required setup. Mark supporting calls as setup, state verification, or cleanup. Keep the selected endpoint as the operation under test.
2. Make an input and behavior model. For each input, identify meaningful valid and invalid equivalence partitions and dependencies between inputs. Apply boundary value analysis only to documented ordered limits. For stateful rules, map the starting state, action, expected outcome, and state afterward. Cover ordinary permission checks with authorized test accounts and documented roles.
3. Derive expected results from cited rules. Check response shape and types at the level the API contract specifies. Mark undocumented status codes, field requirements, and business behavior as open questions. If the spec only shows an example, use confirmed fields and types, and record any inference about the full schema.
4. Generate cases with a stable ID, requirement reference, technique, initial state, concrete input, steps, response and state assertions, and cleanup where needed. Use one primary objective per case. For rejected writes, check the relevant persisted state when it can be safely observed. Use placeholders for credentials and other environment values.
5. Map cases back to partitions, boundaries, states, and contract rules. Report uncovered rules, duplicate coverage, and assumptions requiring review. Keep proposed cases and open questions identifiable in the output.

Follow the user's requested stage. When a course requires separate AI interactions, preserve each actual prompt and output at the time of the interaction. Generated cases stay in draft pending student review, and their execution status starts as `NOT RUN`.
