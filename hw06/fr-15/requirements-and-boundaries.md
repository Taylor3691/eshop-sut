# FR-15 product creation requirements and boundaries

**Endpoint** `POST /api/products`  
**Status** AI-assisted draft for student review

Use the [system requirements](../../README.md#fr-15-quản-lý-sản-phẩm-product-crud) for FR-15, FR-12, SEC-02, and SEC-03. Use the [API specification](../../api_specification.md) §§3.1–3.4 for product creation, category lookup, and product readback.

## Requirements

| ID | Source | Requirement | Observable result |
| --- | --- | --- | --- |
| `R15-01` | FR-15, API §3.3 | An admin can create a product from valid input. | The catalog gains one product with the submitted name, price, and category. |
| `R15-02` | FR-15, API §3.3 | The product name is required and has a maximum of 255 characters. | A valid name can be saved. A missing, empty, or overlength name prevents creation. |
| `R15-03` | FR-15, API §3.3 | The product price is required and must be a number greater than zero. | A valid positive price can be saved. A missing, zero, negative, or nonnumeric price prevents creation. |
| `R15-04` | FR-15, API §§3.3–3.4 | The product category is required and must come from the existing category list. | A successful create refers to the selected category. A missing or nonexistent category prevents creation. |
| `R15-05` | FR-12, SEC-02, SEC-03 | Product creation requires a valid JWT carrying the admin role. | An admin can create with valid data. The catalog stays unchanged after an unauthenticated request or a request from a regular user. |
| `R15-06` | API §3.3 | The request example includes the strings `description` and `imageUrl`. | Use documented example shapes for a valid control request. Record field handling and read back their values when available. |

## Test setup and readback

- Use the isolated backend with a controlled admin and regular user. Obtain their own tokens through normal login. Include the actual `X-Student-Id` on setup, target, and readback requests during execution.
- Get an existing category ID from `GET /api/categories`. Confirm that the ID chosen for the nonexistent-category partition is absent from that list. Use valid control values for the other fields when testing a single parameter.
- Capture the product list before and after a create attempt. Use `GET /api/products/:id` for detail readback when a product ID is available. For a denied or invalid request, compare the created IDs and catalog count so the check can also detect malformed products with missing names. Use an isolated fixture for each starting state.

## Input partitions

| ID | Input | Partition or representative | Classification and trace |
| --- | --- | --- | --- |
| `P15-01` | `name` | Nonempty name within 255 characters | Valid under `R15-02`. |
| `P15-02` | `name` | Omitted, null, or empty string | Required name is missing under `R15-02`. |
| `P15-03` | `name` | More than 255 characters | Invalid under `R15-02`. |
| `P15-04` | `name` | Whitespace-only or non-string JSON | Contract open on trimming and type coercion. |
| `P15-05` | `price` | Positive JSON number, such as `100000` | Valid under the sign rule in `R15-03`. |
| `P15-06` | `price` | Zero or a negative number | Invalid under `R15-03`. |
| `P15-07` | `price` | Omitted or null | Required price is missing under `R15-03`. |
| `P15-08` | `price` | Nonnumeric input, such as `"free"` | Invalid under `R15-03`. |
| `P15-09` | `price` | Numeric string, such as `"100000"`, or a positive fractional number | Contract open on coercion for strings and monetary precision for fractions. A positive fraction satisfies the sign rule. |
| `P15-10` | `category_id` | An ID returned by `GET /api/categories` | Valid under `R15-04`. |
| `P15-11` | `category_id` | Omitted, null, or an ID absent from the category list | Invalid under `R15-04`. |
| `P15-12` | `category_id` | An existing numeric ID represented as a JSON string | Contract open on ID coercion. API §3.3 shows a number. |
| `P15-13` | `description` | Example-shaped, nonempty string | Documented request shape under `R15-06`. |
| `P15-14` | `description` | Omitted, empty, null, or non-string JSON | Contract open on defaulting, requiredness, type handling, and maximum length. |
| `P15-15` | `imageUrl` | URL-shaped string as in API §3.3 | Documented request shape under `R15-06`. |
| `P15-16` | `imageUrl` | Omitted, empty, null, or a non-URL value | Contract open on defaulting, requiredness, and URL validation. |
| `P15-17` | Authorization | Valid JWT with the admin role | Authorized under `R15-05`. |
| `P15-18` | Authorization | Valid JWT for a regular user | Creation denied under `R15-05`. |
| `P15-19` | Authorization | Missing credentials or invalid JWT | Creation denied under `R15-05`. |

## Boundary values

Use ASCII names so character count is unambiguous. Treat an empty string as the absence of a name under the required-field rule. For a price, zero is the exclusive boundary. The table uses a one-unit step to illustrate that threshold, since the sources leave the minimum currency increment open.

| ID | Input | Position | Test value | Expected result with other inputs valid | Trace |
| --- | --- | --- | --- | --- | --- |
| `B15-01` | `name` | Absent content | 0 characters, `""` | Creation denied. | `R15-02`, `P15-02` |
| `B15-02` | `name` | Shortest nonempty name | 1 character | Passes the documented name rule. | `R15-02`, `P15-01` |
| `B15-03` | `name` | Above the lower edge | 2 characters | Passes the documented name rule. | `R15-02`, `P15-01` |
| `B15-04` | `name` | Below the maximum | 254 characters | Passes the documented name rule. | `R15-02`, `P15-01` |
| `B15-05` | `name` | At the inclusive maximum | 255 characters | Passes the documented name rule. | `R15-02`, `P15-01` |
| `B15-06` | `name` | Above the maximum | 256 characters | Creation denied. | `R15-02`, `P15-03` |
| `B15-07` | `price` | Below zero | `-1` | Creation denied. | `R15-03`, `P15-06` |
| `B15-08` | `price` | At the exclusive boundary | `0` | Creation denied. | `R15-03`, `P15-06` |
| `B15-09` | `price` | Above zero | `1` | Passes the documented price rule. | `R15-03`, `P15-05` |

Category membership and access roles are categorical. Use existing versus nonexistent categories and admin versus ordinary account credentials for those checks.

## Open contract questions for review

- Which Unicode counting rule applies to the 255-character limit, and are blank or padded names trimmed? Is a duplicate name allowed?
- What price precision, maximum, and numeric-string coercion are supported? How does `category_id` handle string values?
- What happens when `description` or `imageUrl` is omitted or empty? Which formats and limits apply?
- Which status codes, success and error fields, and response types does the endpoint guarantee? API §3.3 shows the create request shape. Product readback confirms the required state change while the response contract remains open.
