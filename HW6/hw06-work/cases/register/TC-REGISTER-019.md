# TC-REGISTER-019 · Email có dấu cộng ở local part

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Register |
| Method / Path | `POST /api/register` |
| Requirement ID | FR-01 |
| Loại test | Functional |
| Kỹ thuật | EP / BVA |
| Điều kiện cần bao phủ | `email-plus` |
| Oracle | README.md FR-01 · api_specification.md §1.1 · HW6/Scope_API.md · `ASSUMPTION` — **provisional, cần xác nhận oracle** |
| Nguồn case / ID nguồn | AI / `A-019` |

## Preconditions

- Email fixture chưa tồn tại; dùng bản SUT và DB thử nghiệm riêng.
- Dùng fixture mới, không phụ thuộc ca trước.

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | Không có tham số path/query trong API trọng tâm. |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` |
| Body / Fixture | JSON bên dưới; trường có `{{...}}` lấy từ fixture của lần chạy. |

```json
{
  "body": {
    "name": "Võ Hoàng Danh",
    "email": "u+{{nonce}}@example.test",
    "password": "Abcdef1!"
  }
}
```

## Test steps

1. Chuẩn bị và xác nhận trạng thái đầu theo Preconditions; mọi request phụ có `X-Student-Id`.
2. Gửi request `POST /api/register` với header và dữ liệu ở trên.
3. Ghi mã HTTP, response và hậu điều kiện. Đọc tài khoản trong DB thử nghiệm hoặc điểm kiểm chứng tương đương; với ca hợp lệ, thử đăng nhập bằng tài khoản vừa tạo.

## Expected result

- Cần xác nhận định dạng email hợp lệ hỗ trợ local part có dấu cộng. **[ASSUMPTION]**
- Status hoặc schema response chỉ được chấm ở những trường hợp `api_specification.md` mô tả rõ; các phần chưa mô tả giữ `UNKNOWN`.



## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Observed |
| Test run | [Newman 06/12/2026](../../reports/newman/results.json) |
| Related bugs | — |
