# HW06 API testing setup

Use Node.js 24 and npm. The tool lockfile pins Newman 6.2.3 and the HTML reporter 1.23.1. Postman Desktop can import the same collection and environment for interactive checks and the required console screenshot.

| Pool | Requirement | Endpoint under test |
| --- | --- | --- |
| A | FR-04 Profile management | `PUT /api/users/me` |
| B | FR-09 Coupon eligibility and calculation | `POST /api/apply-coupon` |
| C | FR-15 Product creation | `POST /api/products` |

Use [the system requirements](../README.md) for business expectations and [the API specification](../api_specification.md) for request shapes. The starter collection contains a setup smoke check for `GET /api/products`.

## Install and start the isolated backend

From the repository root, run these commands in one terminal.

```powershell
npm --prefix hw06 ci
npm --prefix hw06 run setup:backend
npm --prefix hw06 run start:backend
```

The setup command copies the backend source and package files to `hw06/.local/backend`. The copy uses port `3000` and creates its own SQLite database. Each start recreates the seeded tables in that copy, and the tracked database stays outside the runtime directory. Use a free port `3000` and wait for the initialization message. Run `setup:backend` again whenever you need to refresh the backend from the checkout. Stop the process with Ctrl+C when finished.

## Run the smoke check with Newman

Keep the backend open. In a second PowerShell terminal, enter your actual student ID when prompted.

```powershell
$env:HW06_STUDENT_ID = Read-Host 'Student ID'
npm --prefix hw06 run smoke
```

Newman should report two passing assertions. It writes a timestamped HTML report under `hw06/reports/`. The report omits request and response headers and bodies. The student ID is supplied at runtime and is visible in the pre-request console output for evidence capture.

## Open the collection in Postman Desktop

Import [the collection](postman/eshop-hw06.postman_collection.json) and [the local environment](postman/local.postman_environment.json). Select **EShop HW06 Local**, set `studentId` as a local environment value, open the Postman Console, and send **Seeded product catalog is reachable**. The pre-request message displays `X-Student-Id`. Keep the exported environment template blank in Git.

## Run the FR-04 suite

Install both sets of dependencies as shown above. Keep port `3000` free and run `npm --prefix hw06 run fr04` from the repository root. The runner starts and stops its own isolated backend and seeds a separate profile for each case. It accepts `HW06_STUDENT_ID` or the first line of the Git-ignored `hw06/.local/student-id.txt`.

The run exports the expanded Postman collection to `hw06/.local/eshop-hw06-fr04.postman_collection.json` and saves HTML and JSON reports under `hw06/reports/`. The collection uses disposable fixtures from the runner. Use `npm --prefix hw06 run fr04 -- --build` to export the collection alone or `npm --prefix hw06 run fr04 -- --smoke-only` to run the catalog check and display the actual pre-request console message for evidence capture.

See the [FR-04 execution summary](fr-04/execution-results.md) for the case totals and the confirmed phone validation defect.

## Run the FR-15 suite

With port `3000` free and the same private student ID configuration, run `npm --prefix hw06 run fr15` from the repository root. The runner starts its own isolated backend, signs in with the demo fixtures, restores the product catalog between cases, and stops the backend after the run.

The [FR-15 execution summary](fr-15/execution-results.md) links the Newman HTML report, per-case JSON evidence, and the expanded Postman collection. The HTML lists the case assertions. The JSON also records the HTTP responses for requests issued from case scripts, such as the pair of concurrent creates. Add `-- --build` to export the collection without running it or `-- --smoke-only` to display the live smoke request's pre-request console output.

## Run the FR-09 suite

With port `3000` free, run `npm --prefix hw06 run fr09` from the repository root. The runner uses the same private student ID configuration and starts the isolated backend with disposable accounts, coupons, and prior usage counts. The expiry fixtures are calculated from the evaluation date in `Asia/Ho_Chi_Minh`. Usage counts are verified independently through a read-only connection to the isolated SQLite database.

The [FR-09 execution summary](fr-09/execution-results.md) links the Newman HTML report, per-case JSON evidence, and the expanded Postman collection. The JSON preserves each HTTP request event and the before-and-after usage counts. Add `-- --build` to export the collection alone or `-- --smoke-only` to display the actual pre-request console output.
