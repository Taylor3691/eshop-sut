# Luồng kiểm thử bổ trợ FR-10 · API-B

12 luồng do AI đề xuất, dùng mã `FLOW-B` riêng. [Bộ 35 case checkout](AI-B-generated.md) · [Phạm vi](../scope.md) · [Oracle FR-10 và FR-11](../../../README.md) · [Hợp đồng §4.3–4.6, §6.2](../../../api_specification.md)

## Tiền điều kiện và thao tác chung

- Dùng fixture SQLite thử nghiệm, khách U, khách V và một tài khoản Admin thử. Giữ JWT của từng actor trong biến riêng. Gắn `X-Student-Id` ở tất cả request khi thực thi.
- Tạo một đơn riêng cho từng luồng qua `POST /api/checkout` với giỏ có sản phẩm và JWT của U. Lấy ID đơn từ phần chênh lệch trong `GET /api/orders/my-orders`, rồi xác nhận `pending`.
- Để dựng `confirmed`, `shipping` hoặc `delivered`, dùng các chuyển đổi Admin hợp lệ theo thứ tự và đọc lại trạng thái sau từng bước. Nếu chưa dựng được trạng thái đích, ghi luồng bị chặn ở tiền điều kiện.
- Admin đổi trạng thái qua `PUT /api/admin/orders/:id/status` với body `{"status":"<đích>"}`. Khách hủy qua `PUT /api/orders/:id/cancel`. Sau sự kiện, dùng JWT của U đọc lại đúng ID trong lịch sử.

| ID | Trạng thái trước | Actor và dữ liệu thao tác | Kết quả mong đợi | Oracle |
| --- | --- | --- | --- | --- |
| FLOW-B-001 | `pending` | Admin cập nhật `status=confirmed`. | Chuyển thành `confirmed`. | FR-10, §6.2 |
| FLOW-B-002 | `confirmed` | Admin cập nhật `status=shipping`. | Chuyển thành `shipping`. | FR-10, §6.2 |
| FLOW-B-003 | `shipping` | Admin cập nhật `status=delivered`. | Chuyển thành `delivered`. | FR-10, §6.2 |
| FLOW-B-004 | `pending` | U hủy đơn của mình. | Chuyển thành `canceled`. | FR-10, §4.6 |
| FLOW-B-005 | `confirmed` | U hủy đơn của mình. | Chuyển thành `canceled`. | FR-10, §4.6 |
| FLOW-B-006 | `pending` | Admin cập nhật `status=canceled`. | Chuyển thành `canceled`. | FR-10, §6.2 |
| FLOW-B-007 | `confirmed` | Admin cập nhật `status=canceled`. | Chuyển thành `canceled`. | FR-10, §6.2 |
| FLOW-B-008 | `shipping` | U yêu cầu hủy đơn của mình. | Yêu cầu bị từ chối và trạng thái vẫn `shipping`. | FR-10, §4.6 |
| FLOW-B-009 | `pending` | Admin gửi `status=shipping` khi chưa xác nhận đơn. | Yêu cầu bị từ chối và trạng thái vẫn `pending`. | FR-10, §6.2 |
| FLOW-B-010 | `delivered` | Admin gửi `status=confirmed`. | Yêu cầu bị từ chối và trạng thái vẫn `delivered`. | FR-10, §6.2 |
| FLOW-B-011 | `canceled` | Admin gửi `status=pending`. | Yêu cầu bị từ chối và trạng thái vẫn `canceled`. | FR-10, §6.2 |
| FLOW-B-012 | `pending` | Khách V thử thao tác hủy đơn fixture thuộc U. | Yêu cầu bị từ chối. U vẫn thấy đơn của mình ở `pending`. | FR-10, FR-11, §4.6 |

Sơ đồ FR-10 thể hiện `shipping → delivered`. Phần mô tả chỉ rõ khách không được tự hủy ở `shipping` và Admin có thể thao tác ở trạng thái đó. Chưa gán oracle pass/fail cho Admin hủy từ `shipping`.
