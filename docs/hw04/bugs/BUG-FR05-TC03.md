# BUG-FR05-TC03 — Thiếu thông báo và hình minh họa khi tìm kiếm không có kết quả

**Ca kiểm thử** — TC-03, Tìm từ khóa không khớp. [Danh sách ca kiểm thử FR-05](../../fr-05/04-test-cases.md)

## Bước tái hiện

1. Mở trang chủ EShop tại `http://localhost:5173/` với dữ liệu mẫu gồm 5 sản phẩm.
2. Nhập `zzzz-khong-co` vào ô tìm kiếm và bấm **Tìm**.
3. Sau khi kết quả tải xong, quan sát vùng bên dưới dòng kết quả tìm kiếm.

## Kết quả mong đợi

- Theo **FR-05**, trang không hiển thị thẻ sản phẩm và có thông báo phù hợp khi không tìm thấy kết quả.
- Theo **FR-24**, vùng trạng thái rỗng có thông báo thân thiện kèm biểu tượng hoặc hình minh họa. [Đặc tả EShop](../../../README.md)

## Kết quả thực tế

Trang hiển thị dòng `Kết quả tìm kiếm cho: zzzz-khong-co` và không có thẻ sản phẩm. Vùng bên dưới để trống, thiếu cả thông báo không có kết quả lẫn biểu tượng hoặc hình minh họa.

Playwright ghi nhận `element(s) not found` sau 5.000 ms cho mỗi kiểm tra hiển thị của thông báo và hình minh họa. Trace WebKit ghi nhận API trả HTTP 200 với danh sách rỗng (`[]`).

## Trình duyệt và bằng chứng

| Trình duyệt | Kết quả | Ảnh chụp |
| --- | --- | --- |
| Chromium | Tái hiện | [Ảnh Chromium](BUG-FR05-TC03-chromium.png) |
| Firefox | Tái hiện | [Ảnh Firefox](BUG-FR05-TC03-firefox.png) |
| WebKit | Tái hiện | [Ảnh WebKit](BUG-FR05-TC03-webkit.png) |

**GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/302
