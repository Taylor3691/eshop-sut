# API-C · POST /api/admin/import-products

Bản sinh bởi AI · 37 case · Hồ sơ kiểm thử chưa thực thi.

[Dữ liệu AI nguyên bản](raw/AI-C-cases.json) · [Ma trận coverage](AI-C-coverage.md) · [Nhật ký](../audit/interactions/2026-12-05-step-02-api-c-generation.md)

Khi chuyển sang thực thi, dùng SQLite thử riêng, fixture theo tiền điều kiện và X-Student-Id ở mọi request. Các giá trị trong ngoặc kép dạng {{...}} là biến thử nghiệm. Chỉ ghi bằng chứng sau lần chạy thật.

## Hợp đồng HTTP

| Thành phần | Hợp đồng |
| --- | --- |
| Actor | Admin có Bearer JWT hợp lệ. Tài khoản khách thông thường hoặc request không xác thực không có quyền nhập. |
| Request | JSON object chứa mảng products. Mỗi dòng mẫu gồm name, price, description, imageUrl và category_id. Kiểm thử đường dẫn này với JSON đã qua bước đọc CSV. |
| Response | §6.3 chưa quy định schema/status. FR-16 yêu cầu báo số dòng thành công, số dòng lỗi và lý do. Khi lỗi ở bất kỳ dòng nào, không dòng nào được lưu. |
| Fixture và hậu điều kiện | Danh mục CAT1/CAT2 hiện hữu, ID kiểu số. Prefix tên riêng theo case. Snapshot sản phẩm trước/sau bằng GET /api/products hoặc kiểm chứng dữ liệu fixture được phép. |

[Đặc tả API](../../../api_specification.md) · [Oracle nghiệp vụ](../../../README.md) · [Phạm vi HW06](../scope.md)

## Coverage

- **domain** · 22 case · `one-valid-row`, `image-url-empty-example`, `products-missing`, `products-null`, `products-object`, `products-string`, `products-empty`, `row-null`, `row-primitive`, `name-missing`, `name-empty`, `name-null`, `price-missing`, `price-null`, `price-zero`, `price-negative`, `price-not-number`, `price-boolean`, `price-small-positive`, `description-contains-comma`, `price-array`, `image-url-populated`, `second-category`
- **state** · 7 case · `commit-all-valid`, `rollback-first-invalid`, `rollback-middle-invalid`, `rollback-last-invalid`, `rollback-multiple-invalid`, `rollback-preserves-existing`, `retry-corrected-batch`
- **security** · 6 case · `admin-no-authorization`, `admin-invalid-jwt`, `admin-wrong-scheme`, `admin-expired-jwt`, `ordinary-user-role`, `admin-bearer-without-token`
- **schema** · 2 case · `all-valid-report`, `rollback-report-count-and-reason`

## Test case

Mở từng tệp TC theo [mẫu test case](test-case-template.md). Cột ID nguồn dùng để đối chiếu JSON gốc và nhật ký.

| Test case | ID nguồn | Hành vi cần kiểm tra |
| --- | --- | --- |
| [TC-IMPORT-PRODUCTS-001](<import-products/TC-IMPORT-PRODUCTS-001.md>) | `C-001` | Mảng một dòng hợp lệ với imageUrl rỗng |
| [TC-IMPORT-PRODUCTS-002](<import-products/TC-IMPORT-PRODUCTS-002.md>) | `C-002` | JSON thiếu trường products |
| [TC-IMPORT-PRODUCTS-003](<import-products/TC-IMPORT-PRODUCTS-003.md>) | `C-003` | Trường products là null |
| [TC-IMPORT-PRODUCTS-004](<import-products/TC-IMPORT-PRODUCTS-004.md>) | `C-004` | Trường products là object thay vì mảng |
| [TC-IMPORT-PRODUCTS-005](<import-products/TC-IMPORT-PRODUCTS-005.md>) | `C-005` | Trường products là chuỗi |
| [TC-IMPORT-PRODUCTS-006](<import-products/TC-IMPORT-PRODUCTS-006.md>) | `C-006` | Mảng products rỗng |
| [TC-IMPORT-PRODUCTS-007](<import-products/TC-IMPORT-PRODUCTS-007.md>) | `C-007` | Một phần tử của mảng là null |
| [TC-IMPORT-PRODUCTS-008](<import-products/TC-IMPORT-PRODUCTS-008.md>) | `C-008` | Một phần tử của mảng là chuỗi |
| [TC-IMPORT-PRODUCTS-009](<import-products/TC-IMPORT-PRODUCTS-009.md>) | `C-009` | Dòng thiếu trường name |
| [TC-IMPORT-PRODUCTS-010](<import-products/TC-IMPORT-PRODUCTS-010.md>) | `C-010` | Tên sản phẩm là chuỗi rỗng |
| [TC-IMPORT-PRODUCTS-011](<import-products/TC-IMPORT-PRODUCTS-011.md>) | `C-011` | Tên sản phẩm là null |
| [TC-IMPORT-PRODUCTS-012](<import-products/TC-IMPORT-PRODUCTS-012.md>) | `C-012` | Dòng thiếu giá |
| [TC-IMPORT-PRODUCTS-013](<import-products/TC-IMPORT-PRODUCTS-013.md>) | `C-013` | Giá là null |
| [TC-IMPORT-PRODUCTS-014](<import-products/TC-IMPORT-PRODUCTS-014.md>) | `C-014` | Giá bằng 0 tại ranh giới |
| [TC-IMPORT-PRODUCTS-015](<import-products/TC-IMPORT-PRODUCTS-015.md>) | `C-015` | Giá âm ngay dưới ranh giới 0 |
| [TC-IMPORT-PRODUCTS-016](<import-products/TC-IMPORT-PRODUCTS-016.md>) | `C-016` | Giá là chuỗi không biểu diễn số |
| [TC-IMPORT-PRODUCTS-017](<import-products/TC-IMPORT-PRODUCTS-017.md>) | `C-017` | Giá là boolean thay vì số |
| [TC-IMPORT-PRODUCTS-018](<import-products/TC-IMPORT-PRODUCTS-018.md>) | `C-018` | Giá nguyên dương 1 ngay trên ranh giới 0 |
| [TC-IMPORT-PRODUCTS-019](<import-products/TC-IMPORT-PRODUCTS-019.md>) | `C-019` | Mô tả có dấu phẩy sau khi đã đọc CSV |
| [TC-IMPORT-PRODUCTS-020](<import-products/TC-IMPORT-PRODUCTS-020.md>) | `C-020` | Giá là mảng thay vì một số |
| [TC-IMPORT-PRODUCTS-021](<import-products/TC-IMPORT-PRODUCTS-021.md>) | `C-021` | imageUrl là URL thử không rỗng |
| [TC-IMPORT-PRODUCTS-022](<import-products/TC-IMPORT-PRODUCTS-022.md>) | `C-022` | Dòng nhập dùng danh mục có sẵn khác |
| [TC-IMPORT-PRODUCTS-023](<import-products/TC-IMPORT-PRODUCTS-023.md>) | `C-023` | Batch nhiều dòng hợp lệ lưu toàn bộ |
| [TC-IMPORT-PRODUCTS-024](<import-products/TC-IMPORT-PRODUCTS-024.md>) | `C-024` | Lỗi ở dòng đầu ngăn cả dòng hợp lệ phía sau |
| [TC-IMPORT-PRODUCTS-025](<import-products/TC-IMPORT-PRODUCTS-025.md>) | `C-025` | Lỗi ở giữa lô rollback cả dòng trước và sau |
| [TC-IMPORT-PRODUCTS-026](<import-products/TC-IMPORT-PRODUCTS-026.md>) | `C-026` | Lỗi ở dòng cuối rollback mọi dòng trước |
| [TC-IMPORT-PRODUCTS-027](<import-products/TC-IMPORT-PRODUCTS-027.md>) | `C-027` | Hai dòng sai khác lý do vẫn giữ lô nguyên tử |
| [TC-IMPORT-PRODUCTS-028](<import-products/TC-IMPORT-PRODUCTS-028.md>) | `C-028` | Lô lỗi không thay đổi sản phẩm đã có |
| [TC-IMPORT-PRODUCTS-029](<import-products/TC-IMPORT-PRODUCTS-029.md>) | `C-029` | Sửa dữ liệu rồi nhập lại sau một lô bị lỗi |
| [TC-IMPORT-PRODUCTS-030](<import-products/TC-IMPORT-PRODUCTS-030.md>) | `C-030` | Nhập sản phẩm thiếu Authorization |
| [TC-IMPORT-PRODUCTS-031](<import-products/TC-IMPORT-PRODUCTS-031.md>) | `C-031` | Bearer JWT sai định dạng |
| [TC-IMPORT-PRODUCTS-032](<import-products/TC-IMPORT-PRODUCTS-032.md>) | `C-032` | Header dùng scheme khác Bearer |
| [TC-IMPORT-PRODUCTS-033](<import-products/TC-IMPORT-PRODUCTS-033.md>) | `C-033` | JWT Admin đã hết hạn |
| [TC-IMPORT-PRODUCTS-034](<import-products/TC-IMPORT-PRODUCTS-034.md>) | `C-034` | JWT hợp lệ của user thường không cấp quyền import |
| [TC-IMPORT-PRODUCTS-035](<import-products/TC-IMPORT-PRODUCTS-035.md>) | `C-035` | Header Bearer không có giá trị token |
| [TC-IMPORT-PRODUCTS-036](<import-products/TC-IMPORT-PRODUCTS-036.md>) | `C-036` | Báo cáo của lô thành công nêu số dòng thành công và lỗi |
| [TC-IMPORT-PRODUCTS-037](<import-products/TC-IMPORT-PRODUCTS-037.md>) | `C-037` | Báo cáo lô lỗi nêu số dòng lỗi và nguyên nhân |

## Điểm cần làm rõ

- §6.3 không quy định status, danh sách khóa JSON của báo cáo hay quy tắc trường dư. Kiểm tra ý nghĩa báo cáo và lưu actual riêng.
- Tệp .csv, header và dấu nháy RFC 4180 thuộc trình đọc CSV phía frontend. Một ca JSON chỉ kiểm tra giá trị đã đọc, không chứng minh parser CSV hoạt động đúng.
- FR-16 yêu cầu tên không rỗng và giá là số dương. Chưa rõ xử lý tên chỉ toàn khoảng trắng, độ dài tên, giá lẻ theo đơn vị tiền, ép kiểu chuỗi số, hay giới hạn kích thước lô.
- Cần làm rõ quan hệ FR-15 và FR-16 cho category_id thiếu/sai/không tồn tại, giới hạn của name, và các kiểu không hợp lệ của description/imageUrl. Không gán pass/fail cho phần oracle thiếu.
- Mảng rỗng có thể trả no-op hoặc từ chối. Chỉ kiểm chứng không phát sinh sản phẩm.
- Path/query không có tham số theo §6.3. Content-Type thiếu/sai, chính sách tải ảnh và việc trùng tên chưa có oracle cho API này.
