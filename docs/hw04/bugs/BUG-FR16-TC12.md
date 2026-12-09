# BUG-FR16-TC12 — API import sản phẩm không kiểm tra quyền admin

**Ca kiểm thử** — FR-16, TC-12. [Danh sách ca kiểm thử FR-16](../../fr-16/04-test-cases.md#test-case-không-hợp-lệ)

**Mức độ:** Nghiêm trọng — vi phạm FR-12 và SEC-03. Bất kỳ tài khoản đã đăng nhập nào cũng thêm được sản phẩm vào cửa hàng.

## Bước tái hiện

1. Dùng cơ sở dữ liệu kiểm thử có 5 sản phẩm seed.
2. Đăng nhập bằng tài khoản **người dùng thường** `test@eshop.com` qua `POST /api/login` và lấy token.
3. Gửi request:

```http
POST http://localhost:3000/api/admin/import-products
Authorization: Bearer <token của test@eshop.com>
Content-Type: application/json

{"products":[{"name":"SP Import","price":100000,"description":"Mo ta san pham","imageUrl":"https://placehold.co/300","category_id":1}]}
```

4. Đọc lại bảng `products`.

## Kết quả mong đợi

Theo TC-12, FR-12 và SEC-03 ("API Admin phải kiểm tra `role = 'admin'` trong Token, không chỉ kiểm tra sự tồn tại của Token"), API trả 401 hoặc 403 kèm lý do, và không thêm `SP Import`. [FR-12](../../../README.md#fr-12-kiểm-soát-truy-cập-access-control), [SEC-03](../../../README.md#9-yêu-cầu-bảo-mật-security-requirements--tham-khảo)

## Kết quả thực tế

API trả **HTTP 200** và thêm sản phẩm:

```json
{"message":"Import hoàn tất: 1/1 sản phẩm được thêm","inserted":1,"errors":[]}
```

DB có 6 sản phẩm thay vì 5. Ba assertion thất bại: **Mã HTTP của yêu cầu không có quyền**, **Lý do API từ chối**, **Tổng số sản phẩm trong DB**.

Nguyên nhân: route chỉ dùng middleware `authenticateToken` (kiểm token hợp lệ) mà không kiểm `req.user.role === 'admin'`. [server.js dòng 199](../../../backend/server.js#L199)

```js
app.post("/api/admin/import-products", authenticateToken, (req, res) => {
```

## Trình duyệt và bằng chứng

Đây là test mức API nên trang không có giao diện để chụp. Ảnh chụp là trang chi tiết TC-12 trong HTML report chính thức của từng trình duyệt (`automation/reports/fr16-<trình duyệt>/`).

| Trình duyệt | Kết quả | Ảnh chụp |
| --- | --- | --- |
| Chromium | Tái hiện | [Ảnh Chromium](BUG-FR16-TC12-chromium.png) |
| Firefox | Tái hiện | [Ảnh Firefox](BUG-FR16-TC12-firefox.png) |
| WebKit | Tái hiện | [Ảnh WebKit](BUG-FR16-TC12-webkit.png) |

**GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/309
