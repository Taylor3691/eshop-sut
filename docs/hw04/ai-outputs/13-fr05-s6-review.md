### Selector dễ vỡ

- **Card sản phẩm** lấy cha trực tiếp của mọi heading cấp 2 trong `main`. Thêm một lớp bọc quanh tên sản phẩm sẽ làm trỏ sai card. Một heading `h2` trong empty state cũng có thể bị đếm thành sản phẩm. [HomePage.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/HomePage.ts:21)
- **Giá và ảnh** dựa vào giả định mỗi card chỉ có một đoạn văn và một ảnh. Thêm mô tả hoặc ảnh phụ có thể làm locator khớp nhiều phần tử. [HomePage.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/HomePage.ts:38)
- **Empty state** lấy cha trực tiếp của thông báo rồi chọn `img` hoặc `svg` đầu tiên. Ảnh nằm ngoài lớp bọc đó sẽ bị bỏ sót, còn icon trang trí bên trong có thể làm assertion pass nhầm. [HomePage.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/HomePage.ts:48)
- **Ô tìm kiếm và dòng kết quả** phụ thuộc vào chữ giao diện. Đổi dấu `...` trong placeholder hoặc đổi câu dẫn `Kết quả tìm kiếm cho:` có thể làm test fail dù hành vi tìm kiếm vẫn đúng. [HomePage.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/HomePage.ts:19)

### Assertion yếu

- **Loading** bắt đầu kiểm tra song song với điều hướng, trước khi xác nhận request đã bị giữ. Test có thể pass nếu thấy loading thoáng qua trước khi request bắt đầu. Test cũng chưa kiểm tra loading biến mất sau khi có phản hồi. [fr05-search.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr05-search.spec.ts:13)
- **`alt` ảnh** chỉ kiểm tra `/\S/`. Chuỗi như `ảnh` hoặc `x` vẫn pass dù không mô tả sản phẩm. [fr05-search.json](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/data/fr05-search.json:17)
- **Số thẻ `h1`** đang đếm theo role heading cấp 1. Một phần tử có `role="heading"` và `aria-level="1"` cũng được đếm, trong khi yêu cầu nói đến thẻ `<h1>`. [HomePage.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/pages/HomePage.ts:30)
- **Trạng thái sau tìm kiếm** chỉ đối chiếu status, query và DOM. TC-08, TC-52 và TC-53 có cùng kết quả trước và sau khi bấm **Tìm**, nên có thể pass nếu UI giữ nguyên danh sách cũ dù request mới đã được gửi. [fr05-search.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr05-search.spec.ts:47)

### Case còn thiếu

- **TC-11, TC-12** kiểm tra từ khóa 2 và 254 ký tự, bổ sung cho các mốc 1, 255 và 256 đã có. [Danh sách ca FR-05](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-05/04-test-cases.md:56)
- **TC-48, TC-49** kiểm tra `#` và `?` trong từ khóa. Bộ hiện tại mới có `&` trong nhóm ca mã hóa URL. [Danh sách ca FR-05](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-05/04-test-cases.md:104)
- **TC-50, TC-51, TC-54** kiểm tra bố cục desktop/mobile và danh mục đúng 2 sản phẩm. [Danh sách ca FR-05](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-05/04-test-cases.md:114)
- **Luồng nhiều lần tìm trên cùng trang** còn thiếu ca tìm ra kết quả → tìm không ra → xóa từ khóa để khôi phục danh sách. Mỗi test hiện mở trang rồi chỉ gửi một lượt tìm. [fr05-search.spec.ts](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr05-search.spec.ts:37)