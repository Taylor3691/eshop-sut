# BUG-FR05-TC28 — Ký tự `%` và `_` trong từ khóa bị xử lý như wildcard của LIKE

**Ca kiểm thử** — FR-05, TC-28 và TC-29. [Danh sách ca kiểm thử FR-05](../../fr-05/04-test-cases.md#ký-tự-đặc-biệt-và-kiểm-tra-độ-bền-không-mặc-nhiên-là-input-invalid)

**Mức độ:** Trung bình — kết quả tìm kiếm sai. Đây là triệu chứng của việc nối chuỗi SQL (SEC-05).

## Bước tái hiện

1. Dùng cơ sở dữ liệu kiểm thử có 5 sản phẩm seed (không tên nào chứa `%` hay `_`). Mở EShop tại `http://localhost:5173/`.
2. Nhập `%` vào ô tìm kiếm và bấm **Tìm**.
3. Lặp lại với `_`.

## Kết quả mong đợi

Theo TC-28 và TC-29, `%` và `_` được tìm như ký tự thường. Không sản phẩm nào khớp nên trang hiện empty state. [SEC-05](../../../README.md#9-yêu-cầu-bảo-mật-security-requirements--tham-khảo)

## Kết quả thực tế

Cả hai từ khóa đều trả về **đủ 5 sản phẩm**. Assertion **Số thẻ sản phẩm** thất bại: `Expected: 0, Received: 5`.

| Từ khóa | Câu SQL thực tế | Ý nghĩa với SQLite |
| --- | --- | --- |
| `%` | `name LIKE '%%%'` | khớp mọi chuỗi |
| `_` | `name LIKE '%_%'` | khớp mọi chuỗi có ít nhất 1 ký tự |

Nguyên nhân: từ khóa được nối thẳng vào mẫu `LIKE`, không escape và không có mệnh đề `ESCAPE`. [server.js dòng 144](../../../backend/server.js#L144)

Cùng nguyên nhân gốc với [BUG-FR05-TC30](BUG-FR05-TC30.md).

## Trình duyệt và bằng chứng

Ảnh chụp lấy từ TC-28 (`%`). TC-29 (`_`) cho cùng kết quả trên cả 3 trình duyệt (xem `run-results.md`).

| Trình duyệt | Kết quả | Ảnh chụp |
| --- | --- | --- |
| Chromium | Tái hiện | [Ảnh Chromium](BUG-FR05-TC28-chromium.png) |
| Firefox | Tái hiện | [Ảnh Firefox](BUG-FR05-TC28-firefox.png) |
| WebKit | Tái hiện | [Ảnh WebKit](BUG-FR05-TC28-webkit.png) |

**GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/307
