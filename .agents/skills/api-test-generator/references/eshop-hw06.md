# EShop HW06 test design

Read the assignment brief, `README.md` for FR and SEC expectations, and `api_specification.md` for methods, paths, and payloads. Use the selected feature and endpoint from the assignment workspace. The target is at least 35 AI-generated cases per API. Report coverage gaps when additional cases would require unsupported rules or duplicate existing objectives.

For this workspace, the selected endpoints and useful starting points are:

| Endpoint | Coverage anchors | Decisions to record |
| --- | --- | --- |
| FR-04 `PUT /api/users/me` | `name`, `shipping_address`, and `phone` input domains. Phone lengths 9, 10, 11, and 12 and the leading zero rule. Compare the authenticated user's profile before and after a write. | Partial updates, null and empty values for other fields, and the exact success and error response shapes are underspecified. Cite FR-04 and applicable access-control requirements. |
| FR-09 `POST /api/apply-coupon` | Model the five eligibility conditions separately and in meaningful combinations. Test below, at, and above minimum spend, expiry, per-user usage limits, and the fixed and percentage discount formulas. Verify `discount_amount` and `final_amount`. | Clarify expiry granularity, discount rounding, and how coupon usage is recorded. Establish usage counts through controlled fixtures or the documented workflow. Treat applying a coupon and consuming a use as distinct operations unless the requirements say otherwise. |
| FR-15 `POST /api/products` | Cover name lengths 254, 255, and 256, the strict positive-price boundary, existing categories, and admin-only creation under FR-12. Read back successful creates through the product API. | Record assumptions about price precision, required fields beyond those specified, and success response fields. Include `description` and `imageUrl` in domain analysis and flag missing constraints. |

Use a fresh runnable fixture for each relevant starting state. For coupon expiry, define the evaluation date and fixture granularity. For price boundaries, use a documented unit or declare the chosen unit. When requirements specify access decisions without an exact HTTP code, assert the access decision and its observable state effects.
