# [HW04][BUG_11][FR-17] Hệ thống cho phép tạo mã giảm giá có giá trị giảm bằng 0

## 1. Mô tả lỗi

Với mã giảm theo số tiền cố định, hệ thống chấp nhận mức giảm bằng 0 dù số tiền giảm phải lớn hơn 0.

## 2. Môi trường

| Thuộc tính | Thông tin |
|---|---|
| Ứng dụng | EShop Web Admin · Quản lý mã giảm giá |
| Hệ điều hành | Windows |
| Trình duyệt | Google Chrome, Microsoft Edge, Mozilla Firefox |
| Công cụ kiểm thử | Playwright Test 1.66.0 |
| Yêu cầu | FR-17 |
| Ca kiểm thử | [TC-FR17-012](https://github.com/Taylor3691/eshop-sut/blob/aa01c8b2cc197160d46cdee51d37722158c08047/HW4/Test_Cases/F17/TC-FR17-012.md) |
| Kỹ thuật | Phân tích giá trị biên (BVA) |
| Điều kiện ban đầu | Đăng nhập bằng tài khoản quản trị. Mã `BVA17DV0_CHROME` chưa có trong danh sách. |

## 3. Steps to reproduce

1. Mở `http://127.0.0.1:5174` và chọn **Mã Giảm Giá** trong thanh điều hướng của EShop Admin.
2. Ở biểu mẫu **Tạo mã giảm giá mới**, nhập mã `BVA17DV0_CHROME` và chọn **Số tiền cố định (₫)**.
3. Đặt hạn sử dụng là ngày 31/12/2099. Đặt đơn tối thiểu là `100000` đồng. Đặt giới hạn sử dụng là `2` lần/người.
4. Nhập số `0` vào ô **Số tiền**. Kiểm tra ô có giá trị `0` trước khi gửi.
5. Nhấn **Tạo mã** và tìm `BVA17DV0_CHROME` trong bảng **Quản lý Mã Giảm Giá**.

**Dữ liệu thực thi** — Ca gốc ghi giới hạn 5 lần/người. Lần chạy này dùng 2 lần/người theo `base.max_uses_per_user` trong JSON. Giá trị biên cần kiểm tra là `discount_value = 0`.

## 4. Actual result

Ứng dụng trả về HTTP 200 cho `POST /api/admin/coupons` trong lần chụp lại trên Chrome và thêm dòng `BVA17DV0_CHROME` vào bảng. Cột **Giá trị** hiển thị `0 ₫` cho mã loại **Cố định**.

## 5. Expected result

Hệ thống phải từ chối tạo mã vì `discount_value = 0` không thỏa điều kiện số tiền giảm phải dương. Mã `BVA17DV0_CHROME` không được lưu hoặc xuất hiện trong danh sách.

## 6. Evidence

Phép kiểm tra `Backend phải từ chối input không hợp lệ` thất bại. Playwright ghi nhận `response.ok()` bằng `true` trong khi kỳ vọng `false`.

[Ca kiểm thử TC-FR17-012](../../Test_Cases/F17/TC-FR17-012.md) · [Chrome](../../HTML_Reports/FR17/chrome/index.html) · [Edge](../../HTML_Reports/FR17/edge/index.html) · [Firefox](../../HTML_Reports/FR17/firefox/index.html)

### Ảnh chụp trên Chrome

Dòng BVA17DV0_CHROME có giá trị giảm bằng 0 đồng.

![Dòng BVA17DV0_CHROME có giá trị giảm bằng 0 đồng.](../evidence/screenshots/BUG-FR17-DISCOUNT-ZERO-chrome.png)

### Ảnh chụp GitHub Issue

[Mở Issue #336 trên GitHub](https://github.com/Taylor3691/eshop-sut/issues/336)

![Ảnh chụp GitHub Issue của BUG_11](screenshot/Issue11.png)
