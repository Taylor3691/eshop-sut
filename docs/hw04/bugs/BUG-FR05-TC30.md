# BUG-FR05-TC30 — Dấu nháy đơn làm API tìm kiếm trả HTTP 500 và lộ lỗi SQL

**Ca kiểm thử** — FR-05, TC-30. [Danh sách ca kiểm thử FR-05](../../fr-05/04-test-cases.md#ký-tự-đặc-biệt-và-kiểm-tra-độ-bền-không-mặc-nhiên-là-input-invalid)

**Mức độ:** Nghiêm trọng — vi phạm SEC-05. Câu truy vấn được nối chuỗi trực tiếp từ từ khóa, nên đây là điểm SQL injection. Thông báo lỗi CSDL còn hiển thị cho người dùng.

## Bước tái hiện

1. Dùng cơ sở dữ liệu kiểm thử có 5 sản phẩm seed. Mở EShop tại `http://localhost:5173/`.
2. Nhập `'` (một dấu nháy đơn) vào ô tìm kiếm và bấm **Tìm**.
3. Quan sát response của `GET /api/products?search='` và nội dung trang.

## Kết quả mong đợi

Theo TC-30: API trả HTTP 200 với danh sách rỗng, trang hiện empty state và hiển thị `'` dạng text, không có trang lỗi SQL. Theo SEC-05, truy vấn phải dùng parameterized query. [SEC-05](../../../README.md#9-yêu-cầu-bảo-mật-security-requirements--tham-khảo)

## Kết quả thực tế

API trả **HTTP 500** với body HTML. Trang hiển thị khung đỏ:

```
Database Error
SQLITE_ERROR: unrecognized token: "'"
```

Assertion **HTTP status của API tìm kiếm** thất bại: `Expected: 200, Received: 500`.

Nguyên nhân: từ khóa được nối thẳng vào câu SQL, và thông báo lỗi CSDL được trả về cho client. [server.js dòng 144–148](../../../backend/server.js#L144-L148)

```js
const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
...
.send(`<h1>Database Error</h1><p>${err.message}</p>`);
```

Frontend sau đó còn render chuỗi lỗi này bằng `dangerouslySetInnerHTML`. [Home.jsx dòng 71](../../../frontend-web/src/pages/Home.jsx#L71)

Cùng nguyên nhân gốc với [BUG-FR05-TC28](BUG-FR05-TC28.md) (`%`, `_` thành wildcard).

## Trình duyệt và bằng chứng

| Trình duyệt | Kết quả | Ảnh chụp |
| --- | --- | --- |
| Chromium | Tái hiện | [Ảnh Chromium](BUG-FR05-TC30-chromium.png) |
| Firefox | Tái hiện | [Ảnh Firefox](BUG-FR05-TC30-firefox.png) |
| WebKit | Tái hiện | [Ảnh WebKit](BUG-FR05-TC30-webkit.png) |

**GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/306
