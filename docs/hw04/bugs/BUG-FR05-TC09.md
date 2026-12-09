# BUG-FR05-TC09 — Từ khóa tìm kiếm bị render như HTML (dangerouslySetInnerHTML)

**Ca kiểm thử** — FR-05, TC-09. [Danh sách ca kiểm thử FR-05](../../fr-05/04-test-cases.md#test-case-hợp-lệ)

**Mức độ:** Cao — vi phạm yêu cầu bảo mật SEC-04. Từ khóa chỉ lấy từ ô nhập (không đọc từ URL), nên hiện tại là self-XSS; nếu sau này từ khóa được đọc từ query string thì thành reflected XSS.

## Bước tái hiện

1. Dùng cơ sở dữ liệu kiểm thử có 5 sản phẩm seed. Mở EShop tại `http://localhost:5173/`.
2. Nhập `<script>` vào ô tìm kiếm và bấm **Tìm**.
3. Quan sát dòng **Kết quả tìm kiếm cho:** và DOM của thẻ `<span>` ngay sau đó.

## Kết quả mong đợi

Theo FR-05 ("từ khóa tìm kiếm phải được hiển thị an toàn, không render HTML") và SEC-04, trang hiển thị nguyên văn `Kết quả tìm kiếm cho: <script>`, không tạo phần tử HTML nào từ từ khóa, kèm empty state vì không có sản phẩm khớp. [Đặc tả FR-05](../../../README.md#fr-05-xem-danh-sách--tìm-kiếm-sản-phẩm), [SEC-04](../../../README.md#9-yêu-cầu-bảo-mật-security-requirements--tham-khảo)

## Kết quả thực tế

Dòng kết quả chỉ còn `Kết quả tìm kiếm cho:`. Chuỗi `<script>` biến mất vì trình duyệt đã parse nó thành một thẻ `<script>` thật trong DOM. Assertion **Từ khóa hiển thị nguyên văn** thất bại:

```
Expected: "Kết quả tìm kiếm cho: <script>"
Received: "Kết quả tìm kiếm cho:"
```

Nguyên nhân: từ khóa được gán thẳng vào `innerHTML`. [Home.jsx dòng 64](../../../frontend-web/src/pages/Home.jsx#L64)

```jsx
<span dangerouslySetInnerHTML={{ __html: search }} />
```

Thẻ `<script>` chèn qua `innerHTML` không chạy, nhưng các payload dùng thuộc tính sự kiện (ví dụ `<img src=x onerror=...>`) sẽ chạy. Payload đó nằm ngoài oracle của TC-09 nên test không kiểm (xem `not-automated.md`).

## Trình duyệt và bằng chứng

| Trình duyệt | Kết quả | Ảnh chụp |
| --- | --- | --- |
| Chromium | Tái hiện | [Ảnh Chromium](BUG-FR05-TC09-chromium.png) |
| Firefox | Tái hiện | [Ảnh Firefox](BUG-FR05-TC09-firefox.png) |
| WebKit | Tái hiện | [Ảnh WebKit](BUG-FR05-TC09-webkit.png) |

**GitHub Issue:** https://github.com/Taylor3691/eshop-sut/issues/305
