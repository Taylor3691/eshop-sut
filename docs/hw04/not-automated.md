# Test case chưa / không tự động hóa – HW04

Nguồn test case: `docs/fr-05`, `docs/fr-11`, `docs/fr-16` (HW02). Bảng dưới chia hai nhóm:

- **Không tự động hóa được (hoặc không nên)**: oracle không xác định, cần đánh giá bằng mắt, hoặc phụ thuộc thao tác hệ điều hành.
- **Chưa tự động hóa ở vòng này**: tự động hóa được, nhưng không nằm trong phạm vi đã chọn ở S1/S6. Ghi lại để vòng sau bổ sung.

Đã tự động hóa: FR-05 20 test, FR-11 20 test, FR-16 20 test (danh sách ID trong `automation/data/*.json`).

## 1. Không tự động hóa được

| Tính năng | Test case | Lý do |
|---|---|---|
| FR-05 | TC-04, TC-05, TC-07 | Expected "chấp nhận không có kết quả **hoặc** sản phẩm tương ứng" — spec chưa chốt chuẩn hóa hoa thường/bỏ dấu, nên không có oracle duy nhất để assert. Cần chốt spec trước. |
| FR-05 | TC-27 | Từ khóa 3 dấu cách: "chấp nhận đủ seed hoặc rỗng có empty state" — cùng lý do trên (spec chưa chốt trim). |
| FR-05 | TC-50, TC-51 | Bố cục lưới desktop/mobile, "ảnh giữ tỷ lệ", "không tràn ngang". Có thể đo `scrollWidth` nhưng tiêu chí "giữ tỷ lệ/đẹp" là đánh giá trực quan; screenshot so sánh (visual regression) cần baseline đã được người duyệt, chưa có. |
| FR-05 | Phần "không chạy script" của TC-09 | Playwright chỉ xác nhận chuỗi `<script>` hiển thị nguyên văn. Việc payload XSS khác (`<img onerror>`) có chạy hay không cần bộ payload và đánh giá bảo mật riêng, không thuộc oracle của TC-09. |
| FR-16 | TC-28 | Tên 3 dấu cách: tài liệu ghi "Giả định cần xác nhận" — expected chưa được chốt. |
| FR-16 | TC-13 (phần hộp thoại chọn file) | `setInputFiles` bỏ qua bộ lọc `accept` của hộp thoại chọn file hệ điều hành. Test tự động chỉ kiểm được validate của ứng dụng; việc hộp thoại có ẩn file `.txt` hay không phải kiểm tay. |

## 2. Chưa tự động hóa ở vòng này

| Tính năng | Test case | Lý do chưa làm | Ghi chú để làm tiếp |
|---|---|---|---|
| FR-05 | TC-14…TC-22, TC-32…TC-45 | Kiểm tra query thừa (`min_price`, `category`, `page`, `sort`) — tài liệu HW02 tự ghi "không phải miền chức năng". | Dễ tự động bằng `request.get`, chỉ cần thêm phần tử vào JSON với `surface: "api"`. |
| FR-11 | TC-06, TC-07 | Biên mã đơn `id=0`, `id=2` — giá trị thấp, trùng ý với TC-01/TC-03. | Thêm phần tử ghi đè `id` vào `fr11-orders.json`. |
| FR-11 | TC-14, TC-17…TC-20 | Biên định dạng tiền 1, 1.001, 999.999, 1.000.000, 1.000.001 — đã có cặp biên 999/1.000 (TC-15/16) và -1/0 (TC-12/13). | Chỉ cần thêm dữ liệu, không cần sửa spec. |
| FR-11 | TC-23 | `status=returned` (ngoài FR-10): expected "nhãn không phải nhãn của năm trạng thái" là phủ định, cần thêm kiểu assertion `not.toHaveText` danh sách. | Bổ sung trường `forbiddenLabels` trong JSON. |
| FR-16 | TC-04…TC-08 | Biên tên 1/2/254/255 ký tự, giá 1. | Thêm file CSV; tên dài nên sinh bằng `{char, times}` như FR-05 thay vì viết tay. |
| FR-16 | TC-09 | Import khi chưa đăng nhập (UI) — đã bao bởi TC-10 ở mức API. | Cần page object cho màn hình login admin khi chưa có token. |
| FR-16 | TC-24 | Query thừa `foo=1` khi import bằng token admin. | Thêm `request.query` vào phần tử API. |
| FR-16 | TC-29, TC-31 | Giá 1.5 và -0.01 — đã có 0.01 (TC-30) và -1 (TC-17). | Thêm file CSV. |
