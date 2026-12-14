# [HW04][BUG_04][FR-07] Giỏ hàng thiếu nút tăng và giảm số lượng sản phẩm

## 1. Mô tả lỗi

Người mua có thể xem số lượng hiện tại nhưng không thể điều chỉnh trực tiếp số lượng sản phẩm trong giỏ.

## 2. Môi trường

| Thuộc tính | Thông tin |
|---|---|
| Ứng dụng | EShop Web · Giỏ hàng |
| Hệ điều hành | Windows |
| Trình duyệt | Google Chrome, Microsoft Edge, Mozilla Firefox |
| Công cụ kiểm thử | Playwright Test 1.66.0 |
| Yêu cầu | FR-07 |
| Ca kiểm thử | [TC-FR07-004](https://github.com/Taylor3691/eshop-sut/blob/aa01c8b2cc197160d46cdee51d37722158c08047/HW4/Test_Cases/F07/TC-FR07-004.md) và [TC-FR07-005](https://github.com/Taylor3691/eshop-sut/blob/aa01c8b2cc197160d46cdee51d37722158c08047/HW4/Test_Cases/F07/TC-FR07-005.md) |
| Kỹ thuật | Phân lớp tương đương (EP) |
| Điều kiện ban đầu | Phiên trình duyệt mới, giỏ hàng trống. |

## 3. Steps to reproduce

1. Mở trang chi tiết **iPhone 15 Pro Max** tại `http://127.0.0.1:5173/product/1` trong phiên mới có giỏ trống.
2. Đặt **Số lượng** bằng `2`. Nhấn **Thêm vào giỏ hàng**. Nếu lần đầu chưa hiện **Đã thêm**, nhấn thêm một lần như trong kịch bản Playwright.
3. Chọn **Giỏ hàng** trên thanh điều hướng. Kiểm tra bảng có một dòng iPhone 15 Pro Max với số lượng `2`.
4. Tìm nút `+` và `-` ở hai bên số lượng. Thử tăng và giảm số lượng ngay tại dòng sản phẩm.

## 4. Actual result

Cột **Số lượng** chỉ hiển thị số `2`. Cả hai nút `+` và `-` đều vắng mặt.

## 5. Expected result

Cột **Số lượng** có hai nút `+` và `-`. Khi bắt đầu với số lượng `2`, nhấn `+` phải làm số lượng tăng và nhấn `-` phải làm số lượng giảm.

## 6. Evidence

`TC-FR07-004` không tìm thấy nút `+`. Ca bổ sung `TC-FR07-005` cũng không tìm thấy nút `-`.

[Ca kiểm thử TC-FR07-004](../../Test_Cases/F07/TC-FR07-004.md) · [Chrome](../../HTML_Reports/FR07/chrome/index.html) · [Edge](../../HTML_Reports/FR07/edge/index.html) · [Firefox](../../HTML_Reports/FR07/firefox/index.html)

### Ảnh chụp trên Chrome

Ô số lượng của sản phẩm chỉ chứa số 2.

![Ô số lượng của sản phẩm chỉ chứa số 2.](../evidence/screenshots/BUG-FR07-QUANTITY-CONTROLS-chrome.png)

### Ảnh chụp GitHub Issue

[Mở Issue #329 trên GitHub](https://github.com/Taylor3691/eshop-sut/issues/329)

![Ảnh chụp GitHub Issue của BUG_04](screenshot/Issue4.png)
