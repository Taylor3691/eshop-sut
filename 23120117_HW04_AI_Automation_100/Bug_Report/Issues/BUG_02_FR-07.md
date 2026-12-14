# [HW04][BUG_02][FR-07] Giỏ hàng trống không hiển thị hình ảnh minh họa

## 1. Mô tả lỗi

Khi giỏ hàng có 0 sản phẩm, phần nội dung chỉ có thông báo và liên kết quay lại mua sắm. Hình minh họa cho trạng thái trống bị thiếu.

## 2. Môi trường

| Thuộc tính | Thông tin |
|---|---|
| Ứng dụng | EShop Web · Giỏ hàng |
| Hệ điều hành | Windows |
| Trình duyệt | Google Chrome, Microsoft Edge, Mozilla Firefox |
| Công cụ kiểm thử | Playwright Test 1.66.0 |
| Yêu cầu | FR-07 |
| Ca kiểm thử | [TC-FR07-002](https://github.com/Taylor3691/eshop-sut/blob/aa01c8b2cc197160d46cdee51d37722158c08047/HW4/Test_Cases/F07/TC-FR07-002.md) |
| Kỹ thuật | Phân lớp tương đương (EP) |
| Điều kiện ban đầu | Phiên trình duyệt mới, giỏ hàng trống. |

## 3. Steps to reproduce

1. Mở `http://127.0.0.1:5173` trong phiên trình duyệt mới để bắt đầu với giỏ hàng trống.
2. Chọn **Giỏ hàng** trên thanh điều hướng khi chưa thêm sản phẩm nào.
3. Quan sát vùng nội dung quanh thông báo giỏ trống và liên kết **Tiếp tục mua sắm**.

## 4. Actual result

Trang hiển thị “Giỏ hàng của bạn đang trống” và “Tiếp tục mua sắm”. Vùng nội dung chính không có hình minh họa.

## 5. Expected result

Trang hiển thị cả hình minh họa và thông báo cho biết giỏ hàng đang trống.

## 6. Evidence

Playwright đếm được `0` phần tử `main img` trong khi ca kiểm thử yêu cầu ít nhất một hình.

[Ca kiểm thử TC-FR07-002](../../Test_Cases/F07/TC-FR07-002.md) · [Chrome](../../HTML_Reports/FR07/chrome/index.html) · [Edge](../../HTML_Reports/FR07/edge/index.html) · [Firefox](../../HTML_Reports/FR07/firefox/index.html)

### Ảnh chụp trên Chrome

Trạng thái giỏ trống chỉ có thông báo và liên kết mua sắm.

![Trạng thái giỏ trống chỉ có thông báo và liên kết mua sắm.](../evidence/screenshots/BUG-FR07-EMPTY-IMAGE-chrome.png)

### Ảnh chụp GitHub Issue

[Mở Issue #327 trên GitHub](https://github.com/Taylor3691/eshop-sut/issues/327)

![Ảnh chụp GitHub Issue của BUG_02](screenshot/Issue2.png)
