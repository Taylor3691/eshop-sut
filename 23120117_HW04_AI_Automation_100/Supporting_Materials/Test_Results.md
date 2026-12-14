# Kết quả 42 ca kiểm thử trên ba trình duyệt

Võ Hoàng Danh · 23120117 · HW04 · 14/12/2026

Mỗi dòng là một ca kiểm thử. Chọn mã ca để xem yêu cầu, hoặc chọn tên trình duyệt ở đầu bảng để mở báo cáo Playwright rồi tìm theo mã ca. Kết quả được tổng hợp từ [9 lượt chạy](Results/run-manifest.json).

## FR-01 · Đăng ký tài khoản

| Mã ca | Nội dung | [Chrome](../HTML_Reports/FR01/chrome/index.html) | [Edge](../HTML_Reports/FR01/edge/index.html) | [Firefox](../HTML_Reports/FR01/firefox/index.html) |
|---|---|:---:|:---:|:---:|
| [TC-FR01-001](../Test_Cases/F01/TC-FR01-001.md) | Thiếu họ tên | Đạt | Đạt | Đạt |
| [TC-FR01-002](../Test_Cases/F01/TC-FR01-002.md) | Thiếu email | Đạt | Đạt | Đạt |
| [TC-FR01-003](../Test_Cases/F01/TC-FR01-003.md) | Email sai định dạng | Trượt | Trượt | Trượt |
| [TC-FR01-004](../Test_Cases/F01/TC-FR01-004.md) | Email đã tồn tại | Trượt | Trượt | Trượt |
| [TC-FR01-005](../Test_Cases/F01/TC-FR01-005.md) | Thiếu mật khẩu | Đạt | Đạt | Đạt |
| [TC-FR01-006](../Test_Cases/F01/TC-FR01-006.md) | Mật khẩu 7 ký tự | Đạt | Đạt | Đạt |
| [TC-FR01-007](../Test_Cases/F01/TC-FR01-007.md) | Mật khẩu 8 ký tự hợp lệ | Trượt | Trượt | Trượt |
| [TC-FR01-008](../Test_Cases/F01/TC-FR01-008.md) | Không có chữ hoa | Đạt | Đạt | Đạt |
| [TC-FR01-009](../Test_Cases/F01/TC-FR01-009.md) | Một chữ hoa | Trượt | Trượt | Trượt |
| [TC-FR01-010](../Test_Cases/F01/TC-FR01-010.md) | Không có chữ thường | Đạt | Đạt | Đạt |
| [TC-FR01-011](../Test_Cases/F01/TC-FR01-011.md) | Một chữ thường | Trượt | Trượt | Trượt |
| [TC-FR01-012](../Test_Cases/F01/TC-FR01-012.md) | Không có chữ số | Đạt | Đạt | Đạt |
| [TC-FR01-013](../Test_Cases/F01/TC-FR01-013.md) | Một chữ số | Trượt | Trượt | Trượt |
| [TC-FR01-014](../Test_Cases/F01/TC-FR01-014.md) | Không có ký tự đặc biệt | Đạt | Đạt | Đạt |
| [TC-FR01-015](../Test_Cases/F01/TC-FR01-015.md) | Một ký tự đặc biệt | Trượt | Trượt | Trượt |
| **Tổng** | **Đạt / trượt** | 8 / 7 | 8 / 7 | 8 / 7 |

## FR-07 · Giỏ hàng

| Mã ca | Nội dung | [Chrome](../HTML_Reports/FR07/chrome/index.html) | [Edge](../HTML_Reports/FR07/edge/index.html) | [Firefox](../HTML_Reports/FR07/firefox/index.html) |
|---|---|:---:|:---:|:---:|
| [TC-FR07-001](../Test_Cases/F07/TC-FR07-001.md) | Giỏ một dòng số lượng hai và đủ thông tin | Trượt | Trượt | Trượt |
| [TC-FR07-002](../Test_Cases/F07/TC-FR07-002.md) | Trạng thái giỏ trống | Trượt | Trượt | Trượt |
| [TC-FR07-003](../Test_Cases/F07/TC-FR07-003.md) | Thêm lại cùng sản phẩm | Trượt | Trượt | Trượt |
| [TC-FR07-004](../Test_Cases/F07/TC-FR07-004.md) | Nút cộng tăng số lượng | Trượt | Trượt | Trượt |
| [TC-FR07-005](../Test_Cases/F07/TC-FR07-005.md) | Nút trừ giảm số lượng | Trượt | Trượt | Trượt |
| [TC-FR07-006](../Test_Cases/F07/TC-FR07-006.md) | Xác nhận trước khi xóa | Trượt | Trượt | Trượt |
| [TC-FR07-007](../Test_Cases/F07/TC-FR07-007.md) | Xóa sau khi xác nhận | Trượt | Trượt | Trượt |
| [TC-FR07-008](../Test_Cases/F07/TC-FR07-008.md) | Hủy xác nhận thì giữ sản phẩm | Trượt | Trượt | Trượt |
| [TC-FR07-009](../Test_Cases/F07/TC-FR07-009.md) | Tiếp tục mua sắm | Đạt | Đạt | Đạt |
| [TC-FR07-010](../Test_Cases/F07/TC-FR07-010.md) | Biên giỏ 0 dòng | Trượt | Trượt | Trượt |
| [TC-FR07-011](../Test_Cases/F07/TC-FR07-011.md) | Biên giỏ 1 dòng | Trượt | Trượt | Trượt |
| [TC-FR07-012](../Test_Cases/F07/TC-FR07-012.md) | Biên giỏ 2 dòng | Trượt | Trượt | Trượt |
| **Tổng** | **Đạt / trượt** | 1 / 11 | 1 / 11 | 1 / 11 |

## FR-17 · Quản lý mã giảm giá

| Mã ca | Nội dung | [Chrome](../HTML_Reports/FR17/chrome/index.html) | [Edge](../HTML_Reports/FR17/edge/index.html) | [Firefox](../HTML_Reports/FR17/firefox/index.html) |
|---|---|:---:|:---:|:---:|
| [TC-FR17-001](../Test_Cases/F17/TC-FR17-001.md) | Tạo mã percent | Đạt | Đạt | Đạt |
| [TC-FR17-002](../Test_Cases/F17/TC-FR17-002.md) | Tạo mã fixed | Đạt | Đạt | Đạt |
| [TC-FR17-003](../Test_Cases/F17/TC-FR17-003.md) | Thiếu code | Đạt | Đạt | Đạt |
| [TC-FR17-004](../Test_Cases/F17/TC-FR17-004.md) | Code đã tồn tại | Đạt | Đạt | Đạt |
| [TC-FR17-005](../Test_Cases/F17/TC-FR17-005.md) | Thiếu discount_value | Đạt | Đạt | Đạt |
| [TC-FR17-006](../Test_Cases/F17/TC-FR17-006.md) | Thiếu expired_at | Đạt | Đạt | Đạt |
| [TC-FR17-007](../Test_Cases/F17/TC-FR17-007.md) | Thiếu min_order_amount | Trượt | Trượt | Trượt |
| [TC-FR17-008](../Test_Cases/F17/TC-FR17-008.md) | min_order_amount âm | Trượt | Trượt | Trượt |
| [TC-FR17-009](../Test_Cases/F17/TC-FR17-009.md) | Thiếu max_uses_per_user | Trượt | Trượt | Trượt |
| [TC-FR17-010](../Test_Cases/F17/TC-FR17-010.md) | Xem mã hiện có | Đạt | Đạt | Đạt |
| [TC-FR17-011](../Test_Cases/F17/TC-FR17-011.md) | Xóa mã hiện có | Đạt | Đạt | Đạt |
| [TC-FR17-012](../Test_Cases/F17/TC-FR17-012.md) | discount_value bằng 0 | Trượt | Trượt | Trượt |
| [TC-FR17-013](../Test_Cases/F17/TC-FR17-013.md) | min_order_amount bằng 0 | Đạt | Đạt | Đạt |
| [TC-FR17-014](../Test_Cases/F17/TC-FR17-014.md) | max_uses_per_user bằng 0 | Đạt | Đạt | Đạt |
| [TC-FR17-015](../Test_Cases/F17/TC-FR17-015.md) | max_uses_per_user bằng 1 | Đạt | Đạt | Đạt |
| **Tổng** | **Đạt / trượt** | 11 / 4 | 11 / 4 | 11 / 4 |

[Báo cáo chính](../Main_report/Main_Report.md) · [Đối chiếu 11 lỗi](../Bug_Report/Bug_Report.md) · [Tổng quan](../README.md)
