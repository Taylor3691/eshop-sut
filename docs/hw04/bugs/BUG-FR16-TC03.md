# BUG-FR16-TC03 — Import CSV cắt mô tả tại dấu phẩy trong nháy kép

**Ca kiểm thử** — FR-16, TC-03. [Danh sách ca kiểm thử FR-16](../../fr-16/04-test-cases.md#test-case-hợp-lệ)

## Bước tái hiện

1. Dùng cơ sở dữ liệu kiểm thử có 5 sản phẩm seed. Mở EShop Admin tại `http://localhost:5174/` và đăng nhập bằng tài khoản admin mẫu.
2. Mở tab **Sản phẩm**. Trong mục **Import sản phẩm từ CSV**, chọn file TC-03. [File đầu vào](../../../automation/data/fr16-csv/tc-03.csv)
3. Bấm **Import 1 sản phẩm** và chờ báo cáo import.
4. Kiểm tra hai trường `description` và `imageUrl` của sản phẩm `SP Import` vừa lưu trong cơ sở dữ liệu.

File đầu vào

```csv
name,price,description,imageUrl,category_id
SP Import,100000,"Mo ta, co phay",https://placehold.co/300,1
```

## Kết quả mong đợi

Theo FR-16 và TC-03, dấu phẩy bên trong nháy kép thuộc cùng một trường. Hệ thống thêm một sản phẩm với `description` là `Mo ta, co phay` và `imageUrl` là `https://placehold.co/300`, giữ nguyên 5 sản phẩm seed và báo 1 dòng thành công, 0 dòng lỗi. [Đặc tả FR-16](../../../README.md#fr-16-import-sản-phẩm-từ-csv)

## Kết quả thực tế

Sản phẩm được lưu nhưng dấu phẩy làm nội dung bị tách sang cột ảnh. Assertion **Dữ liệu sản phẩm được nhập** thất bại khi so sánh bản ghi trong DB.

| Trường | Mong đợi | Thực tế |
| --- | --- | --- |
| `description` | `Mo ta, co phay` | `"Mo ta` |
| `imageUrl` | `https://placehold.co/300` | `co phay"` |

Frontend tách dòng dữ liệu bằng `line.split(",")`, nên coi cả dấu phẩy bên trong nháy kép là dấu phân cách cột. [Đoạn xử lý CSV](../../../frontend-admin/src/App.jsx#L371)

## Trình duyệt và bằng chứng

Cả ba trình duyệt cho cùng kết quả sai trong DB.

| Trình duyệt | Kết quả | Ảnh chụp |
| --- | --- | --- |
| Chromium | Tái hiện | [Ảnh Chromium](BUG-FR16-TC03-chromium.png) |
| Firefox | Tái hiện | [Ảnh Firefox](BUG-FR16-TC03-firefox.png) |
| WebKit | Tái hiện | [Ảnh WebKit](BUG-FR16-TC03-webkit.png) |

Ảnh trên chỉ thấy thông báo import thành công. Lỗi dữ liệu thấy rõ ở trang chi tiết sản phẩm trên web khách hàng (`http://localhost:5173/product/<id>`, FR-06 hiển thị mô tả): mô tả chỉ còn `"Mo ta`, ảnh sản phẩm bị vỡ vì `imageUrl` là `co phay"`.

| Trình duyệt | Kết quả | Ảnh trang chi tiết sản phẩm |
| --- | --- | --- |
| Chromium | Tái hiện | [Ảnh Chromium](BUG-FR16-TC03-detail-chromium.png) |
| Firefox | Tái hiện | [Ảnh Firefox](BUG-FR16-TC03-detail-firefox.png) |
| WebKit | Tái hiện | [Ảnh WebKit](BUG-FR16-TC03-detail-webkit.png) |

**GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/304
