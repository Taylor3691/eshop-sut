# TC-REGISTER-003 · Request sai mật khẩu không chiếm email

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Register |
| Method / Path | `POST /api/register` |
| Requirement ID | FR-01 |
| Loại test | Functional |
| Kỹ thuật | State Transition |
| Điều kiện cần bao phủ | `rejected-then-corrected` |
| Oracle | README.md FR-01 · api_specification.md §1.1 · HW6/Scope_API.md · `SPEC` |
| Nguồn case / ID nguồn | AI / `A-003` |

## Preconditions

- Email fixture chưa tồn tại; dùng bản SUT và DB thử nghiệm riêng.
- Email mới chưa tồn tại; gửi lần hai với password Abcdef1!.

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
    "password": "Abcde1!"
  },
  "fixture": "Email mới chưa tồn tại; gửi lần hai với password Abcdef1!."
}
```

## Test steps

1. Chuẩn bị và xác nhận trạng thái đầu theo Preconditions; mọi request phụ có `X-Student-Id`.
2. Gửi request `POST /api/register` với header và dữ liệu ở trên.
3. Ghi mã HTTP, response và hậu điều kiện. Đọc tài khoản trong DB thử nghiệm hoặc điểm kiểm chứng tương đương; với ca hợp lệ, thử đăng nhập bằng tài khoản vừa tạo.

## Expected result

- Request đầu bị từ chối; sau khi sửa mật khẩu cùng email, đăng ký thành công đúng một lần. **[SPEC]**
- Status hoặc schema response chỉ được chấm ở những trường hợp `api_specification.md` mô tả rõ; các phần chưa mô tả giữ `UNKNOWN`.
## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Fail |
| Test run | [Newman 06/12/2026](../../reports/newman/results.json) |
| Related bugs | [BUG-01](../../reports/bugs.md) |
