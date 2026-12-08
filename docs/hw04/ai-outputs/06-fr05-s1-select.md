Đề xuất tự động hóa 15 ca dưới đây từ [tài liệu test case FR-05](/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/docs/fr-05/04-test-cases.md).

| ID | Loại | Lý do chọn |
|---|---|---|
| TC-01 | UI · Khớp một phần | Bao phủ luồng tìm kiếm chính với `iPhone`, đồng thời kiểm tra loading, giá, alt ảnh và đúng một `h1`. |
| TC-02 | UI · Khớp toàn bộ tên | Xác nhận tên đầy đủ có nhiều từ trả về đúng một sản phẩm. |
| TC-03 | UI · Không có kết quả | Xác nhận từ khóa không khớp hiển thị thông báo rỗng và không hiện lại lưới mặc định. |
| TC-06 | UI · Tiếng Việt có dấu | Kiểm tra `Bàn phím` khớp đúng sản phẩm khi dấu và hoa thường giống dữ liệu seed. |
| TC-08 | UI · Từ khóa rỗng | Xác nhận từ khóa rỗng trả đủ 5 sản phẩm và giá được định dạng đúng. |
| TC-09 | UI · Hiển thị văn bản | Kiểm tra `<script>` được hiển thị nguyên văn và trang báo không có kết quả. |
| TC-10 | UI · Biên 1 ký tự | Kiểm tra từ khóa ngắn nhất có kết quả trả đúng tập 4 sản phẩm. |
| TC-13 | UI · Biên 255 ký tự | Xác nhận 255 ký tự `a` cho kết quả rỗng mà không báo lỗi. |
| TC-28 | UI · Ký tự `%` | Phát hiện trường hợp `%` bị xử lý như ký tự đại diện và làm trả về toàn bộ sản phẩm. |
| TC-29 | UI · Ký tự `_` | Phát hiện trường hợp `_` bị xử lý như ký tự đại diện cho một ký tự bất kỳ. |
| TC-30 | UI · Dấu nháy đơn `'` | Xác nhận dấu nháy đơn hiển thị nguyên văn, cho kết quả rỗng và không gây lỗi truy vấn. |
| TC-31 | UI · Biên 256 ký tự | Xác nhận 256 ký tự `a` vẫn hiển thị nguyên văn, cho kết quả rỗng và không báo lỗi độ dài. |
| TC-47 | UI · Mã hóa tham số URL | Kiểm tra `a&b` được giữ nguyên khi tìm kiếm. Nếu bị cắt thành `a`, dữ liệu seed sẽ trả kết quả và làm lộ lỗi. |
| TC-52 | UI · CSDL có 0 sản phẩm | Kiểm tra trạng thái danh mục rỗng khi từ khóa trống, gồm thông báo, hình minh họa và không có thẻ sản phẩm. |
| TC-53 | UI · CSDL có 1 sản phẩm | Kiểm tra lưới hiển thị đúng một sản phẩm và đúng giá ở biên nhỏ nhất có dữ liệu. |

Đã loại TC-04, TC-05, TC-07 và TC-27 vì expected result chấp nhận hai kết quả khác nhau.