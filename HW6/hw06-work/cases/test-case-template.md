# TC-[MODULE]-[NNN] · [Tên hành vi cần kiểm tra]

Sao chép mẫu thành một tệp `TC-[MODULE]-[NNN].md` cho mỗi case. Chọn mã từ bảng dưới, điền các mục trong ngoặc vuông rồi bỏ bảng hướng dẫn khỏi bản case. Giữ mã ổn định khi đổi tên. Khi nhập case đã có ID từ bản AI, Excel hoặc Postman, ghi lại ID nguồn.

| API   | Module          | Dạng mã                  | Endpoint                          | FR chính |
| ----- | --------------- | ------------------------ | --------------------------------- | -------- |
| API-A | Login           | `TC-LOGIN-NNN`           | `POST /api/login`                 | FR-02    |
| API-B | Checkout        | `TC-CHECKOUT-NNN`        | `POST /api/checkout`              | FR-08    |
| API-C | Import Products | `TC-IMPORT-PRODUCTS-NNN` | `POST /api/admin/import-products` | FR-16    |

## Thông tin test case

| Trường                | Giá trị                                                            |
| --------------------- | ------------------------------------------------------------------ |
| API / Module          | [Ví dụ `API-A / Login`]                                            |
| Method / Path         | [Ví dụ `POST /api/login`]                                          |
| Requirement ID        | [FR chính, FR/SEC liên quan nếu áp dụng]                           |
| Loại test             | [Functional / Security / Schema]                                   |
| Kỹ thuật              | [EP / BVA / Decision Table / State Transition / Schema Validation] |
| Điều kiện cần bao phủ | [Phân lớp, giá trị biên, điều kiện hoặc chuyển trạng thái cụ thể]  |
| Oracle                | [Tệp và mục đặc tả, ví dụ API spec §1.2 và README FR-02]           |
| Nguồn case / ID nguồn | [AI hoặc sinh viên / ID gốc nếu có]                                |

## Preconditions

- [Phiên bản hoặc môi trường SUT, dữ liệu đã seed, trạng thái ban đầu]
- [Vai trò, tài khoản fixture hoặc điều kiện xác thực nếu áp dụng]

## Test data

| Thành phần     | Giá trị                                                                                  |
| -------------- | ---------------------------------------------------------------------------------------- |
| Path / Query   | [Tham số tương ứng hoặc N/A]                                                             |
| Headers        | [`Content-Type`, `Authorization` nếu có, `X-Student-Id: {{studentId}}` khi thực thi HW6] |
| Body / Fixture | [JSON request hoặc tham chiếu dữ liệu thử]                                               |

Giữ mật khẩu và token trong biến môi trường thử. Ví dụ dùng `{{testUserPassword}}` trong dữ liệu mẫu.

## Test steps

1. [Chuẩn bị fixture theo tiền điều kiện nếu cần.]
2. [Gửi request với method, path và dữ liệu đã ghi.]
3. [Đọc response và kiểm tra trạng thái hoặc dữ liệu sau request nếu áp dụng.]

## Expected result

- [HTTP status, trường và kiểu dữ liệu response có căn cứ trong oracle.]
- [Hành vi nghiệp vụ và hậu điều kiện có thể xác minh.]

## Status / Related bugs

| Trường          | Giá trị |
| --------------- | ------- |
| Status gần nhất | Not Run |
| Test run        | —       |
| Related bugs    | —       |

Ghi tester, ngày chạy, môi trường, actual result và bằng chứng trong test run theo đúng mã case. Dùng một trong `Not Run`, `Pass`, `Fail`, `Blocked`. Với `Fail` hoặc `Blocked`, ghi link issue hoặc lý do cụ thể. Trong bug issue, ghi `Found by Test Case` cùng mã case.

_Nguồn mẫu là tài liệu 03 - github_testcase_management.pptx.pdf, slide 4 và 6–8, cùng hướng dẫn liên kết bug ở slide 11._
