# Bug report — Task 1

MSSV **23120117**. Dưới đây là **11 lỗi phân biệt** tái hiện bằng Playwright UI trên Chrome, Edge, Firefox. Mỗi dòng liên kết test case, GitHub Issue và ảnh chụp Chrome lưu cùng commit minh chứng `aa01c8b2`. Các HTML report/trace nằm trong [`reports`](reports). Issue #234 đã đóng từ bài HW05; lần chạy HW04 vẫn tái hiện hành vi và đã bổ sung minh chứng vào issue đó.

| Feature / ca | Sai khác với mong đợi | GitHub Issue | Screenshot |
|---|---|---|---|
| FR-01 / `TC-FR01-007` | Mật khẩu hợp lệ bị từ chối | [#212](https://github.com/Taylor3691/eshop-sut/issues/212) | [Ảnh](evidence/screenshots/BUG-FR01-PASSWORD-chrome.png) |
| FR-07 / `TC-FR07-002` | Giỏ trống thiếu hình minh họa | [#83](https://github.com/Taylor3691/eshop-sut/issues/83) | [Ảnh](evidence/screenshots/BUG-FR07-EMPTY-IMAGE-chrome.png) |
| FR-07 / `TC-FR07-003` | Thêm lại cùng sản phẩm tạo dòng trùng | [#234](https://github.com/Taylor3691/eshop-sut/issues/234) | [Ảnh](evidence/screenshots/BUG-FR07-DUPLICATE-LINE-chrome.png) |
| FR-07 / `TC-FR07-004` | Giỏ thiếu nút tăng/giảm số lượng | [#102](https://github.com/Taylor3691/eshop-sut/issues/102) | [Ảnh](evidence/screenshots/BUG-FR07-QUANTITY-CONTROLS-chrome.png) |
| FR-07 / `TC-FR07-006` | Xóa dòng không có xác nhận | [#103](https://github.com/Taylor3691/eshop-sut/issues/103) | [Ảnh](evidence/screenshots/BUG-FR07-DELETE-CONFIRM-chrome.png) |
| FR-07 / `TC-FR07-001` | Cột `Đơn giá` hiển thị thành `Giá` | [#312](https://github.com/Taylor3691/eshop-sut/issues/312) | [Ảnh](evidence/screenshots/BUG-FR07-PRICE-HEADER-chrome.png) |
| FR-07 / `TC-FR07-001` | Nhãn `Tổng cộng` hiển thị thành `Tổng tạm tính` | [#99](https://github.com/Taylor3691/eshop-sut/issues/99) | [Ảnh](evidence/screenshots/BUG-FR07-TOTAL-LABEL-chrome.png) |
| FR-17 / `TC-FR17-007` | Coupon thiếu `min_order_amount` vẫn được tạo | [#87](https://github.com/Taylor3691/eshop-sut/issues/87) | [Ảnh](evidence/screenshots/BUG-FR17-MIN-MISSING-chrome.png) |
| FR-17 / `TC-FR17-008` | Coupon có `min_order_amount` âm vẫn được tạo | [#84](https://github.com/Taylor3691/eshop-sut/issues/84) | [Ảnh](evidence/screenshots/BUG-FR17-MIN-NEGATIVE-chrome.png) |
| FR-17 / `TC-FR17-009` | Coupon thiếu `max_uses_per_user` vẫn được tạo | [#86](https://github.com/Taylor3691/eshop-sut/issues/86) | [Ảnh](evidence/screenshots/BUG-FR17-MAX-MISSING-chrome.png) |
| FR-17 / `TC-FR17-012` | Coupon có `discount_value = 0` vẫn được tạo | [#89](https://github.com/Taylor3691/eshop-sut/issues/89) | [Ảnh](evidence/screenshots/BUG-FR17-DISCOUNT-ZERO-chrome.png) |

**Giới hạn kết luận:** FR-01 `TC-FR01-003` và `TC-FR01-004` thất bại nhưng có thể bị lỗi mật khẩu chặn trước khi ứng dụng kiểm tra email. Chúng được ghi là fail trong report, chưa mở issue email riêng.
