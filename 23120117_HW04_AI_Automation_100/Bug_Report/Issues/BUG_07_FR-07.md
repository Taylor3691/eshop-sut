# [HW04][BUG_07][FR-07] Nhãn Tổng cộng hiển thị thành Tổng tạm tính

## 1. Mô tả lỗi

Dòng tổng tiền bên dưới bảng giỏ hàng dùng nhãn khác với yêu cầu FR-07. Phạm vi lỗi là nội dung nhãn.

## 2. Môi trường

| Thuộc tính | Thông tin |
|---|---|
| Ứng dụng | EShop Web · Giỏ hàng |
| Hệ điều hành | Windows |
| Trình duyệt | Google Chrome, Microsoft Edge, Mozilla Firefox |
| Công cụ kiểm thử | Playwright Test 1.66.0 |
| Yêu cầu | FR-07 |
| Ca kiểm thử | [TC-FR07-001](https://github.com/Taylor3691/eshop-sut/blob/aa01c8b2cc197160d46cdee51d37722158c08047/HW4/Test_Cases/F07/TC-FR07-001.md) |
| Kỹ thuật | Phân lớp tương đương (EP) |
| Điều kiện ban đầu | Phiên trình duyệt mới, giỏ hàng trống. |

## 3. Steps to reproduce

1. Mở trang chi tiết **iPhone 15 Pro Max** tại `http://127.0.0.1:5173/product/1` trong phiên mới có giỏ trống.
2. Đặt **Số lượng** bằng `2`. Nhấn **Thêm vào giỏ hàng**. Nếu lần đầu chưa hiện **Đã thêm**, nhấn thêm một lần như trong kịch bản Playwright.
3. Chọn **Giỏ hàng** trên thanh điều hướng. Kiểm tra bảng có một dòng iPhone 15 Pro Max với số lượng `2`.
4. Quan sát nhãn ngay trước số tiền ở góc dưới bên trái bảng, cùng hàng với nút **Tiến hành thanh toán**.

## 4. Actual result

Giao diện hiển thị **Tổng tạm tính** với số tiền `60,000,000 ₫`.

## 5. Expected result

Dòng tổng tiền phải dùng đúng nhãn **Tổng cộng**. Với hai sản phẩm có đơn giá `30,000,000 ₫`, số tiền vẫn là `60,000,000 ₫`.

## 6. Evidence

Phép kiểm tra `Nhãn tổng tiền phải là Tổng cộng` không tìm thấy nhãn yêu cầu.

[Ca kiểm thử TC-FR07-001](../../Test_Cases/F07/TC-FR07-001.md) · [Chrome](../../HTML_Reports/FR07/chrome/index.html) · [Edge](../../HTML_Reports/FR07/edge/index.html) · [Firefox](../../HTML_Reports/FR07/firefox/index.html)

### Ảnh chụp trên Chrome

Nhãn Tổng tạm tính xuất hiện ngay trước tổng tiền của giỏ.

![Nhãn Tổng tạm tính xuất hiện ngay trước tổng tiền của giỏ.](../evidence/screenshots/BUG-FR07-TOTAL-LABEL-chrome.png)

### Ảnh chụp GitHub Issue

[Mở Issue #332 trên GitHub](https://github.com/Taylor3691/eshop-sut/issues/332)

![Ảnh chụp GitHub Issue của BUG_07](screenshot/Issue7.png)
