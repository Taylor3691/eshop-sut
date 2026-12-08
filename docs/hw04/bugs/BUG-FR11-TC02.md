# BUG-FR11-TC02 — Thiếu biểu tượng khi lịch sử đơn hàng trống

**Ca kiểm thử** — TC-02, hiển thị trạng thái rỗng khi chưa có đơn hàng. [Danh sách ca kiểm thử FR-11](../../fr-11/04-test-cases.md#test-case-hợp-lệ)

## Bước tái hiện

1. Dùng cơ sở dữ liệu kiểm thử không có bản ghi trong bảng `orders`.
2. Đăng nhập EShop Web bằng tài khoản mẫu `test@eshop.com` (user ID 2).
3. Mở `http://localhost:5173/profile`. Sau khi lịch sử đơn hàng tải xong, quan sát vùng **Lịch sử đơn hàng**.

## Kết quả mong đợi

Theo **FR-24**, trạng thái rỗng phải hiển thị thông báo thân thiện kèm biểu tượng hoặc hình minh họa. Theo **TC-02**, bảng đơn hàng không xuất hiện trong trạng thái này. [Đặc tả FR-24](../../../README.md#fr-24-feedback--state-requirements)

## Kết quả thực tế

Vùng **Lịch sử đơn hàng** hiển thị “Bạn chưa có đơn hàng nào.” và không có bảng đơn hàng. Thông báo thiếu biểu tượng hoặc hình minh họa đi kèm.

Assertion “Biểu tượng đi cùng thông báo chưa có đơn hàng” thất bại với lỗi `element(s) not found` sau 5.000 ms. [Assertion trong spec Playwright](../../../automation/tests/fr11-order-history.spec.ts#L223)

## Trình duyệt và bằng chứng

| Trình duyệt | Kết quả | Ảnh chụp |
| --- | --- | --- |
| Chromium | Tái hiện | [Ảnh Chromium](BUG-FR11-TC02-chromium.png) |
| Firefox | Tái hiện | [Ảnh Firefox](BUG-FR11-TC02-firefox.png) |
| WebKit | Tái hiện | [Ảnh WebKit](BUG-FR11-TC02-webkit.png) |

**GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/303
