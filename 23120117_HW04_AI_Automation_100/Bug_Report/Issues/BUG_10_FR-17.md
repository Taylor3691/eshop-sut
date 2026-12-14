# [HW04][BUG_10][FR-17] Hệ thống cho phép tạo mã giảm giá khi bỏ trống số lần sử dụng tối đa mỗi người

## 1. Mô tả lỗi

Khi quản trị viên bỏ trống giới hạn lượt sử dụng, hệ thống tự gán một lượt cho mỗi người và tạo mã.

## 2. Môi trường

| Thuộc tính | Thông tin |
|---|---|
| Ứng dụng | EShop Web Admin · Quản lý mã giảm giá |
| Hệ điều hành | Windows |
| Trình duyệt | Google Chrome, Microsoft Edge, Mozilla Firefox |
| Công cụ kiểm thử | Playwright Test 1.66.0 |
| Yêu cầu | FR-17 |
| Ca kiểm thử | [TC-FR17-009](https://github.com/Taylor3691/eshop-sut/blob/aa01c8b2cc197160d46cdee51d37722158c08047/HW4/Test_Cases/F17/TC-FR17-009.md) |
| Kỹ thuật | Phân lớp tương đương (EP) |
| Điều kiện ban đầu | Đăng nhập bằng tài khoản quản trị. Mã `EP_MAX_EMPTY_CHROME` chưa có trong danh sách. |

## 3. Steps to reproduce

1. Mở `http://127.0.0.1:5174` và chọn **Mã Giảm Giá** trong thanh điều hướng của EShop Admin.
2. Ở biểu mẫu **Tạo mã giảm giá mới**, nhập mã `EP_MAX_EMPTY_CHROME` và chọn **Số tiền cố định (₫)**.
3. Đặt hạn sử dụng là ngày 31/12/2099. Nhập `10` vào ô số tiền giảm. Đặt đơn tối thiểu là `100000` đồng.
4. Xóa hết nội dung ô **Số lần dùng tối đa/người**, kể cả số `1` nếu có. Kiểm tra ô đã trống trước khi gửi.
5. Nhấn **Tạo mã** và tìm `EP_MAX_EMPTY_CHROME` trong bảng **Quản lý Mã Giảm Giá**.

## 4. Actual result

Ứng dụng trả về HTTP 200 cho `POST /api/admin/coupons` trong lần chụp lại trên Chrome và thêm dòng `EP_MAX_EMPTY_CHROME` vào bảng. Cột **Giới hạn/người** hiển thị `1 lần` dù quản trị viên đã để trống trường này.

## 5. Expected result

Hệ thống phải từ chối tạo mã vì thiếu giá trị `max_uses_per_user`. Mã `EP_MAX_EMPTY_CHROME` không được lưu hoặc xuất hiện trong danh sách.

## 6. Evidence

Phép kiểm tra `Backend phải từ chối input không hợp lệ` thất bại. Playwright ghi nhận `response.ok()` bằng `true` trong khi kỳ vọng `false`.

[Ca kiểm thử TC-FR17-009](../../Test_Cases/F17/TC-FR17-009.md) · [Chrome](../../HTML_Reports/FR17/chrome/index.html) · [Edge](../../HTML_Reports/FR17/edge/index.html) · [Firefox](../../HTML_Reports/FR17/firefox/index.html)

### Ảnh chụp trên Chrome

**Trước khi gửi** — Ô Số lần dùng tối đa/người đang trống.

![Biểu mẫu có mã EP_MAX_EMPTY_CHROME và ô giới hạn lượt dùng để trống](../evidence/screenshots/before-submit/BUG-FR17-MAX-MISSING-chrome.png)

**Sau khi gửi** — Dòng EP_MAX_EMPTY_CHROME có giới hạn 1 lần mỗi người.

![Sau khi gửi, dòng EP_MAX_EMPTY_CHROME có giới hạn 1 lần mỗi người.](../evidence/screenshots/BUG-FR17-MAX-MISSING-chrome.png)

### Ảnh chụp GitHub Issue

[Mở Issue #335 trên GitHub](https://github.com/Taylor3691/eshop-sut/issues/335)

![Ảnh chụp GitHub Issue của BUG_10](screenshot/Issue10.png)
