# Test Oracle Policy — HW06

Căn cứ chung cho expected result của cả 3 API. API spec của EShop không định nghĩa response body và hầu như không nêu status code lỗi, nên các quy ước dưới đây được chốt trước khi sinh test case.

## Schema phản hồi thành công

Spec không định nghĩa schema; các schema dưới đây suy ra từ cấu trúc bảng CSDL của EShop.

- **products** (phần tử của `GET /api/products`, phản hồi là JSON array):
  `id` integer, `name` string, `price` integer, `description` string, `imageUrl` string, `category_id` integer.
- **orders** (`GET /api/orders/:id`):
  `id` integer, `user_id` integer, `total_amount` integer,
  `status` string thuộc enum {`pending`, `confirmed`, `shipping`, `delivered`, `canceled`},
  `shipping_address` string, `created_at` string (datetime). Không được có field ngoài danh sách trên.
- **PUT /api/admin/orders/:id/status thành công**: spec không quy định body; chỉ assert 2xx, là JSON, và hậu điều kiện `status` mới khi đọc lại qua `GET /api/orders/:id` hoặc `GET /api/admin/orders`.

## Schema phản hồi lỗi

JSON object có field `error` (string), `Content-Type: application/json`. Phản hồi lỗi dạng HTML hoặc chứa chi tiết lỗi CSDL / stack trace là không đạt.

## Status code

| Tình huống | Expected | Căn cứ |
| --- | --- | --- |
| GET danh sách thành công, kể cả tìm kiếm không có kết quả | `200` + JSON array (có thể rỗng `[]`); không dùng `404` cho kết quả rỗng | RFC 9110 §15.3.1; quyết định D2 trong `pool-a/01-requirements.md` §6 |
| Thiếu token / token không hợp lệ | `401` | RFC 9110 §15.5.2 |
| Token hợp lệ nhưng không đủ quyền (role khác admin) | `403`; bắt buộc không phải 2xx và dữ liệu không bị thay đổi | RFC 9110 §15.5.4; FR-12; SEC-03 |
| Token hợp lệ nhưng không phải chủ sở hữu tài nguyên | `403` hoặc `404` (chấp nhận cả hai); bắt buộc không phải 200 và không trả dữ liệu | OWASP API1:2023 (BOLA); FR-11 |
| Tài nguyên không tồn tại | `404` + `{"error": ...}` | Quy ước REST |
| Input sai định dạng / giá trị không hợp lệ / chuyển trạng thái không hợp lệ | `400` + `{"error": ...}`; dữ liệu trong DB không đổi | FR-10: "Mọi chuyển đổi không hợp lệ phải trả về lỗi với thông báo phù hợp" |

## Điểm tài liệu không quy định

Gắn nhãn `chưa quy định` hoặc `exploratory`. Assertion chỉ kiểm tra điều chắc chắn: không phải 5xx, là JSON, không lộ dữ liệu, dữ liệu không bị đổi sai. Không đưa ca `exploratory` vào thống kê bug nếu không có căn cứ FR/SEC.
