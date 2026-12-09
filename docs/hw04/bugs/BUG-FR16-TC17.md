# BUG-FR16-TC17 — Import CSV không validate giá: `-1`, `0`, `abc`, `100@` đều được lưu

**Ca kiểm thử** — FR-16, TC-17, TC-18, TC-19, TC-20. [Danh sách ca kiểm thử FR-16](../../fr-16/04-test-cases.md#test-case-không-hợp-lệ)

**Mức độ:** Cao — dữ liệu sai được lưu vào bảng `products` và hiển thị cho khách hàng. Giá chữ (`abc`) có thể làm sai tính toán giỏ hàng và đơn hàng.

## Bước tái hiện

1. Dùng cơ sở dữ liệu kiểm thử có 5 sản phẩm seed. Mở EShop Admin tại `http://localhost:5174/` và đăng nhập bằng tài khoản admin mẫu.
2. Mở tab **Sản phẩm**. Trong mục **Import sản phẩm từ CSV**, import lần lượt 4 file:

| TC | File | Giá |
| --- | --- | --- |
| TC-17 | [tc-17.csv](../../../automation/data/fr16-csv/tc-17.csv) | `-1` |
| TC-18 | [tc-18.csv](../../../automation/data/fr16-csv/tc-18.csv) | `0` |
| TC-19 | [tc-19.csv](../../../automation/data/fr16-csv/tc-19.csv) | `abc` |
| TC-20 | [tc-20.csv](../../../automation/data/fr16-csv/tc-20.csv) | `100@` |

Mỗi file có dạng:

```csv
name,price,description,imageUrl,category_id
SP Import,-1,Mo ta san pham,https://placehold.co/300,1
```

3. Xem báo cáo import và bảng sản phẩm phía dưới.

## Kết quả mong đợi

Theo FR-16 ("`price` phải là số dương") và TC-17–20: không thêm sản phẩm, báo lỗi giá ở dòng 2, seed giữ nguyên. [Đặc tả FR-16](../../../README.md#fr-16-import-sản-phẩm-từ-csv)

## Kết quả thực tế

Cả 4 file đều báo `✅ Import hoàn tất: 1/1 sản phẩm được thêm`. Bảng sản phẩm hiện `-1 ₫`, `0 ₫`, `abc ₫`, `100@ ₫`. Trong DB, `price` lưu là `-1`, `0`, `"abc"`, `"100@"`. Assertion **Lý do lỗi ở dòng tệp 2**, **Tổng số sản phẩm trong DB** và **Dữ liệu sản phẩm được nhập** thất bại ở cả 4 test.

Nguyên nhân: cả frontend lẫn backend đều không kiểm `price`. Frontend chuyển nguyên chuỗi lên ([App.jsx dòng 392](../../../frontend-admin/src/App.jsx#L392)); backend chỉ kiểm `name` rồi `INSERT` thẳng ([server.js dòng 213–218](../../../backend/server.js#L213-L218)). SQLite không ép kiểu nên chuỗi `abc` được lưu vào cột giá.

## Trình duyệt và bằng chứng

Ảnh chụp là bảng sản phẩm trên trang Admin sau khi import cả 4 file trong cùng một phiên, chụp riêng trên từng trình duyệt. Ảnh lỗi của từng test nằm trong HTML report `automation/reports/fr16-<trình duyệt>/`.

| Trình duyệt | Kết quả | Ảnh chụp |
| --- | --- | --- |
| Chromium | Tái hiện | [Ảnh Chromium](BUG-FR16-TC17-chromium.png) |
| Firefox | Tái hiện | [Ảnh Firefox](BUG-FR16-TC17-firefox.png) |
| WebKit | Tái hiện | [Ảnh WebKit](BUG-FR16-TC17-webkit.png) |

**GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/310
