# Bug report – HW04

Mười bug được viết chi tiết và tạo GitHub Issue: 3 bug đầu từ bước S7 (mỗi tính năng một bug), 7 bug sau bổ sung cho các lỗi bảo mật và toàn vẹn dữ liệu. Bảng thứ hai liệt kê các lỗi app khác mà bộ test tự động phát hiện (cùng xuất hiện trên Chromium, Firefox, WebKit) — chi tiết lỗi trong HTML report `automation/reports/<tính năng>-<trình duyệt>/`.

## Bug đã báo cáo

| Bug | Tính năng / Test | Tóm tắt | GitHub Issue | Chi tiết |
|---|---|---|---|---|
| BUG-FR05-TC03 | FR-05 / TC-03 | Tìm kiếm không có kết quả: không có message và hình minh họa empty state (FR-05, FR-24) | [#302](https://github.com/Taylor3691/eshop-sut/issues/302) | [BUG-FR05-TC03.md](bugs/BUG-FR05-TC03.md) |
| BUG-FR11-TC02 | FR-11 / TC-02 | Lịch sử đơn hàng trống chỉ có chữ, thiếu icon/hình minh họa (FR-24) | [#303](https://github.com/Taylor3691/eshop-sut/issues/303) | [BUG-FR11-TC02.md](bugs/BUG-FR11-TC02.md) |
| BUG-FR16-TC03 | FR-16 / TC-03 | Mô tả `"Mo ta, co phay"` bị cắt ở dấu phẩy, phần sau lệch sang `imageUrl`; UI vẫn báo thành công | [#304](https://github.com/Taylor3691/eshop-sut/issues/304) | [BUG-FR16-TC03.md](bugs/BUG-FR16-TC03.md) |
| BUG-FR05-TC09 | FR-05 / TC-09 | Từ khóa tìm kiếm bị render như HTML qua `dangerouslySetInnerHTML` (SEC-04) | [#305](https://github.com/Taylor3691/eshop-sut/issues/305) | [BUG-FR05-TC09.md](bugs/BUG-FR05-TC09.md) |
| BUG-FR05-TC30 | FR-05 / TC-30 | Dấu `'` làm API trả HTTP 500, lộ lỗi SQL; truy vấn nối chuỗi (SEC-05) | [#306](https://github.com/Taylor3691/eshop-sut/issues/306) | [BUG-FR05-TC30.md](bugs/BUG-FR05-TC30.md) |
| BUG-FR05-TC28 | FR-05 / TC-28, 29 | `%` và `_` bị xử lý như wildcard của `LIKE`, trả về cả 5 sản phẩm | [#307](https://github.com/Taylor3691/eshop-sut/issues/307) | [BUG-FR05-TC28.md](bugs/BUG-FR05-TC28.md) |
| BUG-FR05-TC47 | FR-05 / TC-47, 48 | Từ khóa không được URL-encode: `a&b`, `a#b` bị cắt còn `a` | [#308](https://github.com/Taylor3691/eshop-sut/issues/308) | [BUG-FR05-TC47.md](bugs/BUG-FR05-TC47.md) |
| BUG-FR16-TC12 | FR-16 / TC-12 | API import không kiểm quyền admin: token user thường import được (SEC-03) | [#309](https://github.com/Taylor3691/eshop-sut/issues/309) | [BUG-FR16-TC12.md](bugs/BUG-FR16-TC12.md) |
| BUG-FR16-TC17 | FR-16 / TC-17–20 | Không validate giá: `-1`, `0`, `abc`, `100@` đều được lưu | [#310](https://github.com/Taylor3691/eshop-sut/issues/310) | [BUG-FR16-TC17.md](bugs/BUG-FR16-TC17.md) |
| BUG-FR16-TC23 | FR-16 / TC-23 | Không rollback: dòng lỗi nhưng dòng hợp lệ vẫn được lưu (`1/2`) | [#311](https://github.com/Taylor3691/eshop-sut/issues/311) | [BUG-FR16-TC23.md](bugs/BUG-FR16-TC23.md) |

Ảnh chụp trang issue: `bugs/*-github.png`. Ảnh lỗi trên từng trình duyệt: `bugs/<bug>-<trình duyệt>.png`.

## Lỗi app khác do test tự động phát hiện (chưa tạo issue riêng)

| Tính năng | Test | Lỗi |
|---|---|---|
| FR-05 | TC-01, 06, 08, 53 | Giá hiển thị đơn vị `VND` (`30.000.000 VND`) thay vì `₫` (`30.000.000 ₫`) |
| FR-05 | TC-01 | Không có trạng thái loading; trang có 2 thẻ `h1`; ảnh sản phẩm `alt=""` |
| FR-05 | TC-03, 11–13, 31, 49, 52 | Không có empty state (cùng nguyên nhân BUG-FR05-TC03). TC-49 (`a?b`) chỉ fail ở điểm này: server nhận đúng `a?b` |
| FR-11 | TC-01 | Trang `/profile` không có thẻ `h1` |
| FR-11 | TC-21 | `created_at = NULL` hiển thị ngày bịa `1/1/1970` |
| FR-11 | TC-22 | `total_amount = NULL` hiển thị `0 ₫` |
| FR-11 | TC-28 | Thứ tự Tab: từ nút "Cập nhật" nhảy ngược lên nút "Hủy đơn" phía trên |
| FR-16 | TC-13, 14 | Không kiểm đuôi file (`.txt` được import) và không kiểm header |
| FR-16 | TC-15, 25, 26 | Parser `split(",")`/`split("\n")` không theo RFC 4180: dấu phẩy ngoài nháy được nhận, `""` và xuống dòng trong trường bị phá |
