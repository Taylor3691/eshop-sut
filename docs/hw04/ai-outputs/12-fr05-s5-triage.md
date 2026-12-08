**Chromium: 2 pass, 13 fail do ứng dụng, 0 fail do script.** Hai ca pass là TC-02 và TC-10. Mình giữ nguyên script và expected vì các lỗi trong log đều khớp với hành vi của ứng dụng.

| Ca fail | Nguyên nhân |
|---|---|
| TC-01 | Trang thiếu loading, hiển thị giá dạng `30,000,000 VND`, có hai thẻ `h1` và để trống `alt` của ảnh. |
| TC-06, TC-08, TC-53 | Giá hiển thị dấu phẩy và `VND`, sai định dạng theo đặc tả. |
| TC-03, TC-13, TC-31, TC-52 | Đã có đúng 0 thẻ sản phẩm, nhưng trang thiếu thông báo và hình minh họa. Hai ca 255 và 256 ký tự chỉ fail ở empty state. |
| TC-09 | Trang xử lý `<script>` như HTML nên từ khóa không hiện nguyên văn. Empty state cũng thiếu. |
| TC-28, TC-29 | Backend xử lý `%` và `_` như ký tự đại diện, trả 5 sản phẩm thay vì 0. |
| TC-30 | Dấu `'` làm truy vấn SQL lỗi, API trả HTTP 500 và trang hiển thị lỗi cơ sở dữ liệu. |
| TC-47 | Frontend gửi `a&b` mà chưa mã hóa, nên API nhận `a` và trả 4 sản phẩm. |

Đối chiếu theo [FR-05 và FR-24](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/README.md:73), [Home.jsx](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/frontend-web/src/pages/Home.jsx:12) và [API tìm kiếm](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/backend/server.js:141).