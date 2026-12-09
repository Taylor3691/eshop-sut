# BUG-FR16-TC23 — Import CSV không rollback khi có dòng lỗi

**Ca kiểm thử** — FR-16, TC-23. [Danh sách ca kiểm thử FR-16](../../fr-16/04-test-cases.md#test-case-không-hợp-lệ)

**Mức độ:** Cao — vi phạm yêu cầu giao dịch nguyên tử (all-or-nothing). Admin sửa file rồi import lại sẽ tạo sản phẩm trùng.

## Bước tái hiện

1. Dùng cơ sở dữ liệu kiểm thử có 5 sản phẩm seed. Mở EShop Admin tại `http://localhost:5174/` và đăng nhập bằng tài khoản admin mẫu.
2. Mở tab **Sản phẩm**. Trong mục **Import sản phẩm từ CSV**, chọn file TC-23. [File đầu vào](../../../automation/data/fr16-csv/tc-23.csv)
3. Bấm **Import 2 sản phẩm** và chờ báo cáo import.
4. Kiểm tra bảng `products`.

File đầu vào (dòng dữ liệu thứ hai thiếu tên):

```csv
name,price,description,imageUrl,category_id
SP Import,100000,Mo ta san pham,https://placehold.co/300,1
,100000,Mo ta san pham,https://placehold.co/300,1
```

## Kết quả mong đợi

Theo FR-16 ("nếu có lỗi ở bất kỳ dòng nào, toàn bộ import phải được rollback") và TC-23: không thêm `SP Import`, seed giữ nguyên 5 sản phẩm, báo lỗi thiếu tên ở dòng 3 của tệp. [Đặc tả FR-16](../../../README.md#fr-16-import-sản-phẩm-từ-csv)

## Kết quả thực tế

Báo cáo hiện `✅ Import hoàn tất: 1/2 sản phẩm được thêm` (nền xanh, biểu tượng thành công) kèm `Hàng 3: Thiếu tên sản phẩm`. Dòng 1 **vẫn được lưu**: DB có 6 sản phẩm, gồm `SP Import`. Assertion **Số dòng thành công và tổng số dòng trên báo cáo**, **Tổng số sản phẩm trong DB** và **Sản phẩm phải được hoàn tác** thất bại.

Nguyên nhân: backend chạy `INSERT` cho từng dòng hợp lệ, không bọc trong `BEGIN`/`ROLLBACK`. [server.js dòng 213–234](../../../backend/server.js#L213-L234)

## Trình duyệt và bằng chứng

| Trình duyệt | Kết quả | Ảnh chụp |
| --- | --- | --- |
| Chromium | Tái hiện | [Ảnh Chromium](BUG-FR16-TC23-chromium.png) |
| Firefox | Tái hiện | [Ảnh Firefox](BUG-FR16-TC23-firefox.png) |
| WebKit | Tái hiện | [Ảnh WebKit](BUG-FR16-TC23-webkit.png) |

**GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/311
