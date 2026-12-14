# [HW04][BUG_03][FR-07] Thêm cùng một sản phẩm nhiều lần tạo các dòng sản phẩm trùng lặp

## 1. Mô tả lỗi

Mỗi lần thêm lại iPhone 15 Pro Max từ trang chủ, giỏ hàng tạo thêm một dòng cho cùng sản phẩm.

## 2. Môi trường

| Thuộc tính | Thông tin |
|---|---|
| Ứng dụng | EShop Web · Giỏ hàng |
| Hệ điều hành | Windows |
| Trình duyệt | Google Chrome, Microsoft Edge, Mozilla Firefox |
| Công cụ kiểm thử | Playwright Test 1.66.0 |
| Yêu cầu | FR-07 |
| Ca kiểm thử | [TC-FR07-003](https://github.com/Taylor3691/eshop-sut/blob/aa01c8b2cc197160d46cdee51d37722158c08047/HW4/Test_Cases/F07/TC-FR07-003.md) |
| Kỹ thuật | Phân lớp tương đương (EP) |
| Điều kiện ban đầu | Phiên trình duyệt mới, giỏ hàng trống. |

## 3. Steps to reproduce

1. Mở `http://127.0.0.1:5173` trong phiên trình duyệt mới để bắt đầu với giỏ hàng trống.
2. Tìm thẻ **iPhone 15 Pro Max** trên trang chủ và nhấn **Thêm vào giỏ** một lần.
3. Trên chính thẻ sản phẩm đó, nhấn **Thêm vào giỏ** lần thứ hai.
4. Chọn **Giỏ hàng**. Đếm các dòng iPhone 15 Pro Max và đọc cột **Số lượng** của từng dòng.

## 4. Actual result

Bảng có hai dòng iPhone 15 Pro Max. Mỗi dòng ghi số lượng `1` và thành tiền `30,000,000 ₫`.

## 5. Expected result

Giỏ hàng chỉ có một dòng iPhone 15 Pro Max. Số lượng của dòng đã có tăng so với lần thêm đầu tiên.

## 6. Evidence

Playwright tìm thấy `2` dòng trong `table tbody` khi kỳ vọng `1` dòng.

[Ca kiểm thử TC-FR07-003](../../Test_Cases/F07/TC-FR07-003.md) · [Chrome](../../HTML_Reports/FR07/chrome/index.html) · [Edge](../../HTML_Reports/FR07/edge/index.html) · [Firefox](../../HTML_Reports/FR07/firefox/index.html)

### Ảnh chụp trên Chrome

Hai dòng iPhone 15 Pro Max cùng xuất hiện trong một giỏ hàng.

![Hai dòng iPhone 15 Pro Max cùng xuất hiện trong một giỏ hàng.](../evidence/screenshots/BUG-FR07-DUPLICATE-LINE-chrome.png)

### Ảnh chụp GitHub Issue

[Mở Issue #328 trên GitHub](https://github.com/Taylor3691/eshop-sut/issues/328)

![Ảnh chụp GitHub Issue của BUG_03](screenshot/Issue3.png)
