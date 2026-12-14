# [HW04][BUG_01][FR-01] Hệ thống từ chối mật khẩu hợp lệ khi đăng ký tài khoản

## 1. Mô tả lỗi

Người dùng không thể đăng ký với mật khẩu 8 ký tự dù đã đáp ứng đủ các điều kiện hiển thị trên biểu mẫu.

## 2. Môi trường

| Thuộc tính | Thông tin |
|---|---|
| Ứng dụng | EShop Web · Đăng ký tài khoản |
| Hệ điều hành | Windows |
| Trình duyệt | Google Chrome, Microsoft Edge, Mozilla Firefox |
| Công cụ kiểm thử | Playwright Test 1.66.0 |
| Yêu cầu | FR-01 |
| Ca kiểm thử | [TC-FR01-007](https://github.com/Taylor3691/eshop-sut/blob/aa01c8b2cc197160d46cdee51d37722158c08047/HW4/Test_Cases/F01/TC-FR01-007.md) |
| Kỹ thuật | Phân tích giá trị biên (BVA) |
| Điều kiện ban đầu | Email `bva002@example.com` chưa được đăng ký. |

## 3. Steps to reproduce

1. Mở trang **Đăng Ký Tài Khoản** tại `http://127.0.0.1:5173/register`.
2. Nhập **Họ Tên** là `Nguyễn Văn An` và **Email** là `bva002@example.com`.
3. Nhập `ABcd12!@` vào ô **Mật khẩu**. Chuỗi này gồm 8 ký tự, có chữ hoa, chữ thường, chữ số và ký tự đặc biệt.
4. Nhấn **Đăng Ký** và quan sát thông báo cùng địa chỉ trang.

## 4. Actual result

Biểu mẫu báo **“Mật khẩu quá yếu!”** và giữ người dùng ở `/register`. Playwright không ghi nhận phản hồi đăng ký thành công.

## 5. Expected result

Hệ thống chấp nhận mật khẩu, tạo tài khoản với email chưa sử dụng và chuyển người dùng đến trang đăng nhập `/login`.

## 6. Evidence

Kiểm tra chuyển trang đến `/login` thất bại. Trang vẫn ở `/register`.

[Ca kiểm thử TC-FR01-007](../../Test_Cases/F01/TC-FR01-007.md) · [Chrome](../../HTML_Reports/FR01/chrome/index.html) · [Edge](../../HTML_Reports/FR01/edge/index.html) · [Firefox](../../HTML_Reports/FR01/firefox/index.html)

### Ảnh chụp trên Chrome

Biểu mẫu hiển thị cảnh báo mật khẩu yếu sau khi gửi dữ liệu hợp lệ.

![Biểu mẫu hiển thị cảnh báo mật khẩu yếu sau khi gửi dữ liệu hợp lệ.](../evidence/screenshots/BUG-FR01-PASSWORD-chrome.png)

### Ảnh chụp GitHub Issue

[Mở Issue #326 trên GitHub](https://github.com/Taylor3691/eshop-sut/issues/326)

![Ảnh chụp GitHub Issue của BUG_01](screenshot/Issue1.png)
