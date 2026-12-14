# [HW04][BUG_05][FR-07] Xóa sản phẩm khỏi giỏ hàng không hiển thị hộp thoại xác nhận

## 1. Mô tả lỗi

Một lần nhấn **Xóa** làm sản phẩm biến mất ngay. Người mua không có cơ hội hủy thao tác trước khi giỏ hàng thay đổi.

## 2. Môi trường

| Thuộc tính | Thông tin |
|---|---|
| Ứng dụng | EShop Web · Giỏ hàng |
| Hệ điều hành | Windows |
| Trình duyệt | Google Chrome, Microsoft Edge, Mozilla Firefox |
| Công cụ kiểm thử | Playwright Test 1.66.0 |
| Yêu cầu | FR-07 |
| Ca kiểm thử | [TC-FR07-006](https://github.com/Taylor3691/eshop-sut/blob/aa01c8b2cc197160d46cdee51d37722158c08047/HW4/Test_Cases/F07/TC-FR07-006.md) |
| Kỹ thuật | Phân lớp tương đương (EP) |
| Điều kiện ban đầu | Phiên trình duyệt mới, giỏ hàng trống. |

## 3. Steps to reproduce

1. Mở `http://127.0.0.1:5173` trong phiên trình duyệt mới để bắt đầu với giỏ hàng trống.
2. Nhấn **Thêm vào giỏ** một lần trên thẻ **iPhone 15 Pro Max**.
3. Mở **Giỏ hàng** và kiểm tra giỏ chỉ có một dòng iPhone 15 Pro Max.
4. Nhấn **Xóa** ở dòng đó một lần. Không thực hiện thêm thao tác nào. Quan sát hộp thoại và trạng thái giỏ.

## 4. Actual result

Sản phẩm bị xóa ngay và trang chuyển sang trạng thái giỏ trống. Không có hộp thoại xác nhận.

## 5. Expected result

Hệ thống hiển thị hộp thoại xác nhận và giữ nguyên sản phẩm trong lúc chờ. Chỉ xóa khi người dùng xác nhận. Nếu người dùng hủy, sản phẩm vẫn ở trong giỏ.

## 6. Evidence

Trong `TC-FR07-006`, Playwright ghi nhận `sawDialog = false`. Trong báo cáo HTML, mở ca này và xem bước **Phải hiện xác nhận trước khi xóa**. Giá trị mong đợi là `true`, kết quả là `false`. Ảnh và tệp `error-context` cho thấy trang đã hiển thị “Giỏ hàng của bạn đang trống”.

[Ca kiểm thử TC-FR07-006](../../Test_Cases/F07/TC-FR07-006.md) · [Chrome](../../HTML_Reports/FR07/chrome/index.html) · [Edge](../../HTML_Reports/FR07/edge/index.html) · [Firefox](../../HTML_Reports/FR07/firefox/index.html)

### Ảnh chụp trên Chrome

Giỏ hàng đã trống sau một lần nhấn Xóa.

![Giỏ hàng đã trống sau một lần nhấn Xóa.](../evidence/screenshots/BUG-FR07-DELETE-CONFIRM-chrome.png)

### Ảnh chụp GitHub Issue

[Mở Issue #330 trên GitHub](https://github.com/Taylor3691/eshop-sut/issues/330)

![Ảnh chụp GitHub Issue của BUG_05](screenshot/Issue5.png)
