---
name: api-test-audit
description: Review AI-generated API test cases and compile an AI interaction audit. Use for VALID, INVALID, and INCOMPLETE labels, test oracles and coverage review, student-authored extension cases, or HW06 AI Audit Report preparation.
---

# API test audit

Use the original generated cases, requirement sources, and interaction records to prepare an auditable review. Preserve the case IDs and link any corrected version to the original. Identify assistant findings as suggestions until the human reviewer confirms them.

## Review cases

1. For each case, check the requirement citation, setup and input, expected response, observable state, and supporting steps. Use `VALID` for a justified runnable case, `INVALID` for an objective or expectation that conflicts with the sources, and `INCOMPLETE` when a missing assertion, fixture, or requirement detail prevents a reliable verdict. Give a specific reason and propose a correction or record the open question.
2. Check what the set covers by endpoint and requirement. Look for untested partitions, boundaries, rule combinations, state changes, permission expectations, and documented response fields. For each confirmed omission, cite the gap in the original case set. Record the student's stated reason for the miss, or identify possible explanations as hypotheses.
3. Record student-authored cases and acceptance decisions only when the student supplies them. Give assistant-proposed cases independent provenance. For HW06, track progress toward at least five student additions for each API.

## Compile the audit appendix

- Capture each actual interaction with tool name, date and time when available, the user's prompt, and the AI output. Keep the original wording and label unavailable material. Mark any redaction of secrets or personal data in copies for submission.
- For each case track ID, endpoint, requirement source, provenance, original expectation, human disposition and reason, correction, and execution reference when available. Keep design review labels independent of run results such as `PASS`, `FAIL`, and `NOT RUN`.
- Produce the AI declaration and interaction log from the available evidence. For HW06, ground the 200–300-word critique in observed mistakes and the student's own reflections. Keep unresolved human review visible in the handoff.
