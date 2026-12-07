# FR-15 generated API test cases

**Endpoint** `POST /api/products`  
**Design status** AI-generated draft for student audit  
**Status at generation** `NOT RUN` for all 35 cases. See the [execution summary](execution-results.md) for the live results.

Use the [FR-15 requirements and boundary analysis](requirements-and-boundaries.md) for the `R15`, `P15`, and `B15` trace IDs. The [API specification](../../api_specification.md) §§3.1–3.4 describes the create payload and the catalog, product detail, and category lookup routes.

## Shared preconditions and test data

- Use an isolated backend and start each case from a fresh catalog baseline. Sign in normally with the controlled admin account. Use that account's Bearer JWT by default. Use the ordinary test account's own valid JWT for the regular-user case. Supply the actual `X-Student-Id` on target and supporting requests during execution.
- Get two distinct existing category IDs from `GET /api/categories`, represented by `C1` and `C2`. Choose an integer absent from that list as `CMissing` and verify its absence before the test. Substitute the actual numeric IDs in the request.
- Before each create attempt, collect the product IDs with `GET /api/products`. Afterward, compare the ID sets and product count. For access-control cases, also compare existing catalog records by ID. Use `GET /api/products/:id` to check the new record when an ID is known from the catalog difference or the create response. Take a fresh baseline for each independent case.
- Send JSON with `Content-Type: application/json`. `U` is the full body below. An override changes the named field and an omission removes the key. Use a baseline without the submitted test name when evaluating successful creation, except where duplicate names are the objective.

| Field | Value in `U` |
| --- | --- |
| `name` | `FR15 Sample Product` |
| `price` | JSON number `100000` |
| `category_id` | JSON number `C1` resolved from the category list |
| `description` | `FR15 product fixture description` |
| `imageUrl` | An existing seeded product's URL-shaped `imageUrl`, recorded with the fixture |

**Created** means the catalog gained exactly one new ID and readback confirms the submitted name, numeric price, and category. **No creation** means the product ID set and count stayed the same. Capture the actual status and body shape during execution. The sources leave exact status codes and the response schema open.

## Product creation and name validation

| Case ID | Objective | Technique and trace | Request or sequence | Expected outcome |
| --- | --- | --- | --- | --- |
| `TC-PRODUCT-001` | Create a product with the documented request shape | Positive control and state verification · `R15-01`, `R15-06`, `P15-01`, `P15-05`, `P15-10`, `P15-13`, `P15-15`, `P15-17` | Send `U` as admin. Read the new product and record the description and image URL if exposed. | Created. The name is `FR15 Sample Product`, the price is `100000`, and the category is `C1`. |
| `TC-PRODUCT-002` | Require the name key | Equivalence partitioning · `R15-02`, `P15-02` | Send `U` with `name` omitted. | No creation. |
| `TC-PRODUCT-003` | Require a value for the name | Equivalence partitioning · `R15-02`, `P15-02` | Send `U` with `name = null`. | No creation. |
| `TC-PRODUCT-004` | Decline a zero-character name | BVA · `R15-02`, `P15-02`, `B15-01` | Send `U` with `name = ""`. | No creation. |
| `TC-PRODUCT-005` | Accept a one-character name | BVA · `R15-02`, `P15-01`, `B15-02` | Send `U` with `name = "Q"`. | Created with name `Q`. |
| `TC-PRODUCT-006` | Accept a two-character name | BVA · `R15-02`, `P15-01`, `B15-03` | Send `U` with `name = "QZ"`. | Created with name `QZ`. |
| `TC-PRODUCT-007` | Accept a name immediately below the maximum | BVA · `R15-02`, `P15-01`, `B15-04` | Send `U` with a name of 254 ASCII `A` characters. | Created with the complete 254-character name. |
| `TC-PRODUCT-008` | Accept the inclusive name maximum | BVA · `R15-02`, `P15-01`, `B15-05` | Send `U` with a name of 255 ASCII `A` characters. | Created with the complete 255-character name. |
| `TC-PRODUCT-009` | Decline a name immediately above the maximum | BVA · `R15-02`, `P15-03`, `B15-06` | Send `U` with a name of 256 ASCII `A` characters. | No creation, including creation with a shortened name. |

## Price and category validation

| Case ID | Objective | Technique and trace | Request or sequence | Expected outcome |
| --- | --- | --- | --- | --- |
| `TC-PRODUCT-010` | Require the price key | Equivalence partitioning · `R15-03`, `P15-07` | Send `U` with `price` omitted. | No creation. |
| `TC-PRODUCT-011` | Require a value for the price | Equivalence partitioning · `R15-03`, `P15-07` | Send `U` with `price = null`. | No creation. |
| `TC-PRODUCT-012` | Decline a negative price near zero | BVA · `R15-03`, `P15-06`, `B15-07` | Send `U` with `price = -1`. | No creation. |
| `TC-PRODUCT-013` | Decline zero at the exclusive price boundary | BVA · `R15-03`, `P15-06`, `B15-08` | Send `U` with `price = 0`. | No creation. |
| `TC-PRODUCT-014` | Accept a representative small positive price | BVA · `R15-03`, `P15-05`, `B15-09` | Send `U` with `price = 1`. | Created with numeric price `1`. |
| `TC-PRODUCT-015` | Decline a nonnumeric price | Equivalence partitioning · `R15-03`, `P15-08` | Send `U` with `price = "free"`. | No creation. |
| `TC-PRODUCT-016` | Require the category key | Equivalence partitioning · `R15-04`, `P15-11` | Send `U` with `category_id` omitted. | No creation. |
| `TC-PRODUCT-017` | Require a value for the category | Equivalence partitioning · `R15-04`, `P15-11` | Send `U` with `category_id = null`. | No creation. |
| `TC-PRODUCT-018` | Require an existing category | Reference integrity · `R15-04`, `P15-11` | Verify `CMissing` against the category list. Send `U` with `category_id = CMissing`. | No creation. |
| `TC-PRODUCT-019` | Save the explicitly selected category | Reference integrity · `R15-01`, `R15-04`, `P15-10` | Send `U` with `category_id = C2`, a valid category distinct from the control category. | Created under `C2`. Readback confirms the selected category. |

## Authorization and request syntax

| Case ID | Objective | Technique and trace | Request or sequence | Expected outcome |
| --- | --- | --- | --- | --- |
| `TC-PRODUCT-020` | Require authentication | Access control · `R15-05`, `P15-19` | Send `U` without an Authorization header. | Access is denied. The catalog stays at its baseline. |
| `TC-PRODUCT-021` | Require a valid JWT | Access control · `R15-05`, `P15-19` | Send `U` with `Authorization: Bearer not-a-jwt`. | Access is denied. The catalog stays at its baseline. |
| `TC-PRODUCT-022` | Require the admin role | Role-based authorization · `R15-05`, `P15-18` | Send `U` using the controlled regular user's valid Bearer JWT. | Access is denied. The catalog stays at its baseline. |
| `TC-PRODUCT-023` | Decline malformed JSON | Request syntax · API §3.3, `R15-01` | Send raw `U` serialized as JSON with the final closing brace removed. Keep `Content-Type: application/json` and the admin token. | The malformed request is rejected. No creation. |

## Open-contract observations

Use the same before-and-after catalog checks. Record the response and the persisted value or absence of a product. Review these observations before turning them into compliance assertions.

| Case ID | Objective | Technique and trace | Request or sequence | Observation to record |
| --- | --- | --- | --- | --- |
| `TC-PRODUCT-024` | Observe a whitespace-only name | Equivalence partitioning · `R15-02`, `P15-04` | Send `U` with `name` as three ASCII spaces. | Record the response, whether a product was created, and whether its name was preserved, trimmed, or defaulted. |
| `TC-PRODUCT-025` | Observe a numeric name input | JSON type partition · `R15-02`, `P15-04` | Send `U` with `name = 123` as a JSON number. | Record rejection or acceptance, and the saved name and its representation when exposed. |
| `TC-PRODUCT-026` | Observe Unicode counting near the name limit | Unicode boundary observation · `R15-02`, `B15-05`, `B15-06` | Send `U` with a name consisting of 254 ASCII `A` characters followed by decomposed `e\u0301` (`e` and a combining acute accent). This gives 255 grapheme clusters and 256 code points. | Record whether creation occurs and whether the stored name retains the sequence or is normalized. The counting rule is open. |
| `TC-PRODUCT-027` | Observe numeric-string price coercion | JSON type partition · `R15-03`, `P15-09` | Send `U` with `price = "100000"`. | Record whether the API rejects it or creates a product. If created, record the saved price and its representation. |
| `TC-PRODUCT-028` | Observe positive fractional price precision | Precision observation · `R15-03`, `P15-09` | Send `U` with `price = 0.5` as a JSON number. | Record whether the API rejects the amount, preserves it, or rounds it. The stated positive-price rule still applies to any price saved. |
| `TC-PRODUCT-029` | Observe category ID coercion | JSON type partition · `R15-04`, `P15-12` | Send `U` with `category_id` set to the JSON string representation of `C1`. | Record whether the input is rejected or resolves to `C1` on readback. |
| `TC-PRODUCT-030` | Observe an omitted description | Equivalence partitioning · `R15-06`, `P15-14` | Send `U` with `description` omitted. | Record whether creation occurs and the description's resulting value or absence. |
| `TC-PRODUCT-031` | Observe a non-string description | JSON type partition · `R15-06`, `P15-14` | Send `U` with `description = 123` as a JSON number. | Record rejection, coercion, or the saved value and its representation. |
| `TC-PRODUCT-032` | Observe an omitted image URL | Equivalence partitioning · `R15-06`, `P15-16` | Send `U` with `imageUrl` omitted. | Record whether creation occurs and the image URL's resulting value or absence. |
| `TC-PRODUCT-033` | Observe a non-URL image value | Equivalence partitioning · `R15-06`, `P15-16` | Send `U` with `imageUrl = "not a URL"`. | Record whether it is rejected, stored as supplied, or replaced with a default. |
| `TC-PRODUCT-034` | Observe duplicate product name handling | State-dependent input · `R15-01`, `R15-02` | Send `U` and verify the created product. Send the same name, category, description, and image URL with `price = 200000`. | Record the second response, whether a distinct ID appears, and whether the first product retains its price. Uniqueness is unspecified. |
| `TC-PRODUCT-035` | Inspect response shapes for valid and invalid input | Response schema observation · `R15-01`, `R15-03`, API §3.3 | From independent catalog baselines, send `U` and send `U` with `price = 0`. | Record each POST status, media type, JSON field names and types when present, and the catalog difference. Compare with any response schema confirmed during review. |

## Coverage and review

- **35 cases total.** Cases 001–023 assert outcomes based on documented requirements and request syntax. Cases 024–035 record open contract behavior. All nine boundary values and three credential contexts are represented.
- The success oracles use created product IDs and readback of required inputs. Rejection checks use the whole ID set so they can detect unexpected rows with empty, missing, or truncated names.
- The open questions include description requiredness and type, image URL validation, naming rules beyond the ASCII boundaries, price and category coercion, price precision, duplicate names, and response schemas. Empty and null values for `description` and `imageUrl` remain coverage gaps.

## AI interaction record

**Tool** Codex  
**Generation session** 2026-12-06 at 22:33:11 UTC+07:00

**User prompt**

> looks good, lets use the generator skill to make 35 test cases for FR-15.

**Recorded output** The 35 cases and coverage notes in this document.
