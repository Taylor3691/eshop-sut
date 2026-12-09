# BUG-FR05-TC47 — Từ khóa tìm kiếm không được URL-encode: `a&b`, `a#b` bị cắt còn `a`

**Ca kiểm thử** — FR-05, TC-47 và TC-48. [Danh sách ca kiểm thử FR-05](../../fr-05/04-test-cases.md#test-bổ-sung-từ-ai-gap-analysis)

**Mức độ:** Trung bình — kết quả tìm kiếm sai và không khớp với từ khóa đang hiển thị.

## Bước tái hiện

1. Dùng cơ sở dữ liệu kiểm thử có 5 sản phẩm seed. Mở EShop tại `http://localhost:5173/`.
2. Nhập `a&b` vào ô tìm kiếm và bấm **Tìm**.
3. Quan sát request `GET /api/products?...` trong DevTools và danh sách sản phẩm.
4. Lặp lại với `a#b`.

## Kết quả mong đợi

Theo TC-47 và TC-48, API nhận đúng cả chuỗi (`search=a%26b`, `search=a%23b`). Không sản phẩm nào khớp nên trang hiện empty state.

## Kết quả thực tế

API chỉ nhận được `a`, nên trả về 4 sản phẩm có chữ `a`, trong khi trang vẫn ghi `Kết quả tìm kiếm cho: a&b`. Assertion **Từ khóa gửi đến API** thất bại:

| Từ khóa nhập | URL thực tế | `search` server nhận | Số thẻ hiển thị |
| --- | --- | --- | --- |
| `a&b` | `?search=a&b` | `a` (`b` thành tham số riêng) | 4 (mong đợi 0) |
| `a#b` | `?search=a#b` | `a` (`#b` thành fragment, không gửi lên server) | 4 (mong đợi 0) |

Nguyên nhân: URL được ghép bằng template string, không dùng `encodeURIComponent` hay `params` của axios. [Home.jsx dòng 16](../../../frontend-web/src/pages/Home.jsx#L16)

```js
`http://localhost:3000/api/products?search=${query}`
```

Ghi chú: TC-49 (`a?b`) **không** bị lỗi này. Dấu `?` thứ hai vẫn hợp lệ trong query string nên server nhận đúng `a?b`; TC-49 chỉ fail ở phần empty state ([BUG-FR05-TC03](BUG-FR05-TC03.md)).

## Trình duyệt và bằng chứng

Ảnh chụp lấy từ TC-47 (`a&b`). TC-48 cho cùng kết quả trên cả 3 trình duyệt.

| Trình duyệt | Kết quả | Ảnh chụp |
| --- | --- | --- |
| Chromium | Tái hiện | [Ảnh Chromium](BUG-FR05-TC47-chromium.png) |
| Firefox | Tái hiện | [Ảnh Firefox](BUG-FR05-TC47-firefox.png) |
| WebKit | Tái hiện | [Ảnh WebKit](BUG-FR05-TC47-webkit.png) |

**GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/308
