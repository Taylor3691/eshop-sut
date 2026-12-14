# [HW04][BUG_08][FR-17] Hệ thống cho phép tạo mã giảm giá khi bỏ trống giá trị đơn hàng tối thiểu

## 1. Mô tả lỗi

Quản trị viên có thể tạo mã giảm giá mà không nhập trường bắt buộc **Đơn tối thiểu (₫)**.

## 2. Môi trường

| Thuộc tính | Thông tin |
|---|---|
| Ứng dụng | EShop Web Admin · Quản lý mã giảm giá |
| Hệ điều hành | Windows |
| Trình duyệt | Google Chrome, Microsoft Edge, Mozilla Firefox |
| Công cụ kiểm thử | Playwright Test 1.66.0 |
| Yêu cầu | FR-17 |
| Ca kiểm thử | [TC-FR17-007](https://github.com/Taylor3691/eshop-sut/blob/aa01c8b2cc197160d46cdee51d37722158c08047/HW4/Test_Cases/F17/TC-FR17-007.md) |
| Kỹ thuật | Phân lớp tương đương (EP) |
| Điều kiện ban đầu | Đăng nhập bằng tài khoản quản trị. Mã `EP_MIN_EMPTY_CHROME` chưa có trong danh sách. |

## 3. Steps to reproduce

1. Mở `http://127.0.0.1:5174` và chọn **Mã Giảm Giá** trong thanh điều hướng của EShop Admin.
2. Ở biểu mẫu **Tạo mã giảm giá mới**, nhập mã `EP_MIN_EMPTY_CHROME` và chọn **Số tiền cố định (₫)**.
3. Đặt hạn sử dụng là ngày 31/12/2099. Nhập `10` vào ô số tiền giảm. Đặt giới hạn sử dụng là `2` lần/người.
4. Xóa hết nội dung ô **Đơn tối thiểu (₫)**, kể cả số `0` nếu có. Giữ ô này trống.
5. Nhấn **Tạo mã** và tìm `EP_MIN_EMPTY_CHROME` trong bảng **Quản lý Mã Giảm Giá**.

## 4. Actual result

Ứng dụng trả về HTTP 200 cho `POST /api/admin/coupons` trong lần chụp lại trên Chrome và thêm dòng `EP_MIN_EMPTY_CHROME` vào bảng. Ô **Đơn tối thiểu** chỉ hiển thị ký hiệu `₫`, không có số tiền.

## 5. Expected result

Hệ thống phải từ chối tạo mã vì thiếu giá trị `min_order_amount`. Mã `EP_MIN_EMPTY_CHROME` không được lưu hoặc xuất hiện trong danh sách.

## 6. Evidence

Phép kiểm tra `Backend phải từ chối input không hợp lệ` thất bại. Playwright ghi nhận `response.ok()` bằng `true` trong khi kỳ vọng `false`.

[Ca kiểm thử TC-FR17-007](../../Test_Cases/F17/TC-FR17-007.md) · [Chrome](../../HTML_Reports/FR17/chrome/index.html) · [Edge](../../HTML_Reports/FR17/edge/index.html) · [Firefox](../../HTML_Reports/FR17/firefox/index.html)

### Ảnh chụp trên Chrome

Dòng EP_MIN_EMPTY_CHROME chỉ có ký hiệu tiền tệ trong cột Đơn tối thiểu.

![Dòng EP_MIN_EMPTY_CHROME chỉ có ký hiệu tiền tệ trong cột Đơn tối thiểu.](../evidence/screenshots/BUG-FR17-MIN-MISSING-chrome.png)

### Ảnh chụp GitHub Issue

[Mở Issue #334 trên GitHub](https://github.com/Taylor3691/eshop-sut/issues/334)

![Ảnh chụp GitHub Issue của BUG_08](screenshot/Issue8.png)
