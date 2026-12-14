# [HW04][BUG_06][FR-07] Tiêu đề cột Đơn giá hiển thị thành Giá

## 1. Mô tả lỗi

Cột thứ hai của bảng giỏ hàng dùng nhãn “Giá”, khiến tên cột khác với nhãn “Đơn giá” quy định trong FR-07.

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
4. Đọc tiêu đề cột nằm giữa **Sản phẩm** và **Số lượng**, ngay phía trên giá của một chiếc điện thoại.

## 4. Actual result

Tiêu đề cột là **Giá**. Giá trị bên dưới là `30,000,000 ₫`.

## 5. Expected result

Tiêu đề cột thứ hai phải là **Đơn giá** để phân biệt với cột **Thành tiền**.

## 6. Evidence

Phép kiểm tra `Cột Đơn giá phải hiển thị` tìm thấy `0` tiêu đề khớp trong khi kỳ vọng `1`.

[Ca kiểm thử TC-FR07-001](../../Test_Cases/F07/TC-FR07-001.md) · [Chrome](../../HTML_Reports/FR07/chrome/index.html) · [Edge](../../HTML_Reports/FR07/edge/index.html) · [Firefox](../../HTML_Reports/FR07/firefox/index.html)

### Ảnh chụp trên Chrome

Cột thứ hai có nhãn Giá, nằm giữa Sản phẩm và Số lượng.

![Cột thứ hai có nhãn Giá, nằm giữa Sản phẩm và Số lượng.](../evidence/screenshots/BUG-FR07-PRICE-HEADER-chrome.png)

### Ảnh chụp GitHub Issue

[Mở Issue #331 trên GitHub](https://github.com/Taylor3691/eshop-sut/issues/331)

![Ảnh chụp GitHub Issue của BUG_06](screenshot/Issue6.png)
