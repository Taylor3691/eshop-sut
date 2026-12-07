---
name: api-test-execution
description: Implement and execute reviewed functional API cases with Postman and Newman, manage test fixtures, capture HTML reports, and prepare API test CI and defect evidence. Use for authorized API test runs or HW06 execution evidence.
---

# API test execution

Use the reviewed cases, environment configuration, and existing project runner. Confirm the target and fixture state before running. Keep case IDs visible in request or assertion names so results trace back to the workbook and requirements.

## Run the suite

1. Check the test base URL, available roles, and initial fixture state. Use an isolated database or documented test environment for write tests. Start only the service needed for the selected cases. For EShop, start with `hw06/README.md`. Starting the backend recreates its SQLite tables, so use the isolated copy described there.
2. Implement the cases in the existing collection. Keep setup and readback requests tied to their parent case. Use environment variables for credentials and generated IDs. For HW06, load the actual student ID at runtime and attach `X-Student-Id` to every request, including setup and cleanup. When sending a supporting request inside a script, attach the header explicitly. Keep the shared environment template blank.
3. Run the smallest relevant smoke check, then the cases. Assert the business result and the documented response contract. Report fixture or runner errors separately from failed expectations. Retry only when you can reestablish the intended starting state, and keep the original result identifiable.
4. Save the actual HTML output and record the tested commit, hostname, test data, command, and results by case ID. For HW06, capture the real console evidence showing the student header. Keep credentials and bearer tokens out of shareable reports. Derive workbook totals from observed case results, accounting for cases that were skipped or blocked.

## CI and defect evidence

- When requested, wire the same command into CI with a fresh test database. Upload the report on failures as well as successes. Keep the original assertions and outcomes for the submitted SUT. For HW06, retain links, commit IDs, and screenshots for the required all-passing run and the run with one failing case. If confirmed defects prevent the all-passing run, document the conflict and use a course-approved demonstration setup when available.
- For a confirmed functional defect, prepare a draft with the requirement, case ID, initial state, expected and observed results, and real supporting evidence. Publish issues or upload external evidence only with authorization. Save screenshots from real runs and record pending evidence when a run or screenshot is unavailable.
