# TC-REGISTER-043 · Shape phản hồi đăng ký trùng email

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Register |
| Method / Path | `POST /api/register` |
| Requirement ID | FR-01 |
| Loại test | Schema |
| Kỹ thuật | Schema Validation |
| Điều kiện cần bao phủ | `register-reject-shape` |
| Oracle | README.md FR-01 · api_specification.md §1.1 · HW6/Scope_API.md · `UNKNOWN` — **provisional, cần xác nhận oracle** |
| Nguồn case / ID nguồn | AI / `A-043` |

## Preconditions

- Email fixture chưa tồn tại; dùng bản SUT và DB thử nghiệm riêng.
- Tạo trước tài khoản cùng email.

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
    "email": "{{freshEmail}}",
    "password": "Abcdef1!"
  },
  "fixture": "Tạo trước tài khoản cùng email."
}
```

## Test steps

1. Chuẩn bị và xác nhận trạng thái đầu theo Preconditions; mọi request phụ có `X-Student-Id`.
2. Gửi request `POST /api/register` với header và dữ liệu ở trên.
3. Ghi mã HTTP, response và hậu điều kiện. Đọc tài khoản trong DB thử nghiệm hoặc điểm kiểm chứng tương đương; với ca hợp lệ, thử đăng nhập bằng tài khoản vừa tạo.

## Expected result

- Từ chối và không tạo bản ghi mới; status/body lỗi chưa được đặc tả. **[UNKNOWN]**
- Status hoặc schema response chỉ được chấm ở những trường hợp `api_specification.md` mô tả rõ; các phần chưa mô tả giữ `UNKNOWN`.



## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Observed |
| Test run | [Newman 06/12/2026](../../reports/newman/results.json) |
| Related bugs | — |
