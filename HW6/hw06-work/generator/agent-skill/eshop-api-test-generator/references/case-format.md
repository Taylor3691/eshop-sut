# Case format and coverage

Generate one UTF-8 JSON object per endpoint.

| Field | Value |
| --- | --- |
| `api_id`, `method`, `path` | Display ID, uppercase HTTP method and relative path beginning with `/`. |
| `coverage` | Object mapping each in-scope technique to its nonempty list of target IDs. Techniques are `domain`, `state`, `security` and `schema`. |
| `excluded` | Object mapping each remaining technique to a reason. Keep this empty when all techniques apply to the batch. |
| `open_questions` | Array of source-linked uncertainties, or an empty array. |
| `cases` | Array of case objects in generation order. |

Every case uses the following shape.

```json
{
  "id": "A-001",
  "technique": "domain",
  "title": "Registered account with the correct password",
  "targets": ["registered-email", "correct-password"],
  "requirements": ["FR-02"],
  "preconditions": ["Use an unlocked registered account with no failed attempts."],
  "data": {"email": "{{testUserEmail}}", "password": "{{testUserPassword}}"},
  "steps": ["Send the JSON body to POST /api/login."],
  "expected": ["The login succeeds with HTTP 200."],
  "oracle": ["api_specification.md §1.2", "README.md FR-02"]
}
```

Each target must be exercised by a case of its technique. Design targets from the contract and requirements before generating cases. When an expected value is unspecified, state only the behavior supported by the oracle. For example, record that invalid credentials cannot authenticate and leave the precise error response in `open_questions`.

For multi-request cases, `data` can contain fixture settings instead of a single body. Describe the initial state, reset strategy when needed, actor and order of requests in the case. The validation helper checks target coverage, IDs, required fields and exact duplicate scenarios. Source fidelity, meaningful partitions and semantic duplication still require reviewing the case against the specification.
