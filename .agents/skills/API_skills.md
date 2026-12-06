---
name: eshop-api-test-case-generator
description: Sinh bộ test case API có truy vết cho bài HW06 của EShop với FR-01, FR-07 và FR-17; dùng khi cần thiết kế hoặc mở rộng Bước 1 từ đặc tả, không dùng để nhận là đã audit hay chạy test.
---

# Sinh test case API cho HW06 — Võ Hoàng Danh

## Phạm vi

Skill này tạo **bộ ca kiểm thử AI ban đầu** cho đúng ba API đã chọn, mỗi pool một API:

| API | Pool | Yêu cầu | API trọng tâm | Tiền tố ID case |
| --- | --- | --- | --- | --- |
| API-A | A | FR-01 — Đăng ký tài khoản | `POST /api/register` | `TC-REGISTER-NNN` |
| API-B | B | FR-07 — Giỏ hàng | `POST /api/cart` | `TC-CART-NNN` |
| API-C | C | FR-17 — Quản lý mã giảm giá | `POST /api/admin/coupons` | `TC-COUPON-NNN` |

Mỗi API có mục tiêu **ít nhất 35 ca AI có mục đích khác nhau** theo `HW6.md` §6. Chỉ đếm ca của API trọng tâm. Các request đăng nhập, đọc sản phẩm, đọc giỏ, đọc coupon hoặc xóa coupon có thể dùng để chuẩn bị, xác minh và dọn dữ liệu, nhưng không được tính vào mốc 35. Nếu tài liệu không đủ căn cứ cho 35 ca độc lập, báo số thực tế và khoảng trống; không lặp ca chỉ để đủ số.

## Nguồn phải đọc trước khi sinh

1. `HW6.md` — phạm vi bài, các bước, số lượng, yêu cầu về minh chứng và AI Audit Report.
2. `HW6/Scope_API.md` — ba API đã chọn, actor, request hỗ trợ, fixture, điểm thiếu hợp đồng và câu hỏi mở. Đọc file này trước khi lập coverage hoặc sinh case; nếu nội dung khác nguồn chính thức, ghi mâu thuẫn để làm rõ.
3. `README.md` — FR-01, FR-07, FR-12, FR-17 và SEC-01 đến SEC-07; đây là oracle nghiệp vụ và bảo mật.
4. `api_specification.md` — method, path, header, body và response được công bố cho từng API.
5. Tài liệu đặc tả bổ sung của người học, **nếu thực sự tồn tại**. Không giả định các file của lần làm bài trước còn trong repo.

Đọc mã SUT khi cần xác định cách dựng fixture hoặc điểm quan sát, nhưng không lấy hành vi hiện tại của mã làm expected result. Nếu nguồn mâu thuẫn, ghi từng nguồn và câu hỏi cần xác nhận. Mọi case, prompt, oracle, kết quả chạy và bằng chứng của F01/F07/F17 phải được tạo từ nguồn và lần làm việc thực tế của bài này.

## Quy trình sinh theo từng kỹ thuật

Thực hiện các lượt phân tích có đầu ra riêng, thay vì yêu cầu AI sinh toàn bộ bằng một prompt chung:

1. **Chốt hợp đồng:** Ghi actor, method/path, tham số path/query/header/body, tiền điều kiện, phản hồi được mô tả, hậu điều kiện và API hỗ trợ cho từng API trọng tâm. Mọi nhận định có nguồn và vị trí cụ thể.
2. **Lập kế hoạch coverage:** Với từng tham số, xác định phân lớp hợp lệ, không hợp lệ, thiếu, `null`, sai kiểu, trùng, định dạng và giá trị biên **chỉ khi có ngưỡng từ nguồn**. Lập ma trận chuyển trạng thái, quyền truy cập và các nhánh response. Gán ID cho từng mục tiêu coverage trước khi sinh ca.
3. **Sinh theo vòng:** Tạo các nhóm domain, state, security và schema. Sau mỗi nhóm, so với ma trận, loại ca trùng nghĩa và chỉ yêu cầu AI bổ sung đúng khoảng trống còn lại. Giữ nguyên đầu ra và prompt thật của từng lượt để phục vụ AI Audit Report.
4. **Kiểm tra oracle:** Mỗi expected result phải mang một trong bốn nhãn: `SPEC` (nguồn nói trực tiếp), `INFERENCE` (suy ra từ quy tắc có nguồn), `ASSUMPTION` (đề xuất cần xác nhận) hoặc `UNKNOWN` (chưa thể chấm). Đánh số giả định và câu hỏi mở. Ca dựa trên `ASSUMPTION` phải ghi **provisional**; không biến `UNKNOWN` thành Pass/Fail oracle.
5. **Rà bộ AI:** Kiểm đủ số lượng, ID duy nhất, mục tiêu riêng, fixture tái lập, request cụ thể, cách kiểm hậu điều kiện, nguồn oracle và liên kết coverage. Tách số ca có oracle đủ căn cứ khỏi số ca provisional.

### Điểm cần xét riêng cho từng API

- **FR-01:** Bao phủ name, email, password; email đúng định dạng và duy nhất; mật khẩu ở dưới/đúng/trên ngưỡng 8 ký tự và từng nhóm ký tự yêu cầu; trạng thái email chưa có → đăng ký → đã có. Kiểm tra response không lộ mật khẩu. FR-01 nêu xác nhận mật khẩu, nhưng body mẫu của `POST /api/register` không nêu tên trường tương ứng: ghi khoảng trống, không tự đặt field hay expected HTTP.
- **FR-07:** Bao phủ JWT, `id`, `name`, `price`, `quantity` theo body API; giỏ trống → thêm sản phẩm → thêm lại cùng sản phẩm phải tăng số lượng trên một dòng; giỏ của hai người dùng độc lập. Dùng `GET /api/cart` để kiểm trạng thái. Không sáng tác API sửa/xóa giỏ; không áp quy tắc tính lại giá của FR-08 cho `POST /api/cart` nếu FR-07 chưa quy định.
- **FR-17:** Bao phủ JWT Admin/User, `code` duy nhất, `type` thuộc `percent/fixed`, `discount_value > 0`, `min_order_amount >= 0`, `max_uses_per_user >= 1`, `expired_at` bắt buộc; trạng thái chưa có mã → tạo → đọc → xóa bằng API hỗ trợ. Kiểm tra User thường không được tạo coupon. Không tự đặt format ngày, giới hạn phần trăm, chuẩn hóa code hoặc schema lỗi khi đặc tả chưa nêu.

Xét SEC-01 đến SEC-07 và ghi `covered`, `needs complementary check`, `not applicable` hoặc `gap` với lý do. SEC-01 về mật khẩu lưu trong DB, SEC-04 về escape trên UI và SEC-05 về parameterized query cần kiểm tra bổ trợ thích hợp; một HTTP response hoặc payload injection không chứng minh trọn các yêu cầu đó. SEC-06 và SEC-07 thuộc API khác thì ghi ngoài phạm vi. Với schema, chỉ kiểm tra chính xác trường, kiểu và mã HTTP được đặc tả; ví dụ response không mặc nhiên là schema đóng.

## Cấu trúc đầu ra

Mặc định lưu dưới `HW6/hw06-work/` nếu người học chưa chỉ định nơi khác. Giữ JSON nguồn và Markdown đọc được để truy vết:

```text
HW6/hw06-work/
  scope.md
  cases/
    raw/AI-A-cases.json, AI-B-cases.json, AI-C-cases.json
    AI-A-generated.md, AI-B-generated.md, AI-C-generated.md
    AI-A-coverage.md, AI-B-coverage.md, AI-C-coverage.md
    register/TC-REGISTER-001.md, ...
    cart/TC-CART-001.md, ...
    coupon/TC-COUPON-001.md, ...
  audit/interactions/...
```

Mỗi JSON nguồn có `api_id`, `method`, `path`, `coverage`, `excluded`, `open_questions` và `cases`. Mỗi case chứa ID nguồn (`A-001`, `B-001`, `C-001`), kỹ thuật chính, tiêu đề, mục tiêu coverage, FR/SEC, preconditions, dữ liệu, steps, expected result và oracle. Index `AI-*-generated.md` nối đến từng file case, ghi số ca theo domain/state/security/schema, số provisional và các điểm chưa có oracle. Ma trận coverage nối **từng mục tiêu** với ID case; không chỉ báo tổng số.

### Mẫu trình bày bắt buộc cho từng file test case

Giữ cùng thứ tự mục, tên mục và bảng theo mẫu dưới đây. Nội dung phải viết riêng cho từng API:

~~~~markdown
# TC-REGISTER-001 · [Hành vi cần kiểm tra]

## Thông tin test case

| Trường | Giá trị |
| --- | --- |
| API / Module | API-A / Register |
| Method / Path | `POST /api/register` |
| Requirement ID | FR-01 [và SEC nếu áp dụng] |
| Loại test | Functional / Security / Schema |
| Kỹ thuật | EP / BVA / State Transition / Schema Validation / ... |
| Điều kiện cần bao phủ | [ID mục tiêu và lớp/biên/trạng thái] |
| Oracle | [Tệp và mục cụ thể; nhãn SPEC/INFERENCE/ASSUMPTION] |
| Nguồn case / ID nguồn | AI / `A-001` |

## Preconditions

- [Môi trường thử, actor, dữ liệu ban đầu và fixture riêng]

## Test data

| Thành phần | Giá trị |
| --- | --- |
| Path / Query | [Giá trị hoặc N/A] |
| Headers | `Content-Type: application/json` · `X-Student-Id: {{studentId}}` · [Authorization nếu cần] |
| Body / Fixture | [JSON hoặc tham chiếu fixture bên dưới] |

```json
{"body": {"name": "{{name}}", "email": "{{freshEmail}}", "password": "{{password}}"}}
```

## Test steps

1. [Chuẩn bị và xác nhận trạng thái đầu.]
2. [Gửi request đúng method/path, header, body.]
3. [Đọc response và kiểm hậu điều kiện qua điểm quan sát độc lập.]

## Expected result

- [Hành vi có nguồn; tách riêng phần còn UNKNOWN hoặc provisional.]

## Status / Related bugs

| Trường | Giá trị |
| --- | --- |
| Status gần nhất | Not Run |
| Test run | — |
| Related bugs | — |
~~~~

Đổi module, endpoint, FR, ID nguồn, fixture và dữ liệu theo F07/F17; không sao chép nguyên ví dụ F01 thành ca thật. Mỗi file chỉ có **một case**. ID ổn định qua các lần sửa. Mọi request trong steps, kể cả setup/xác minh/dọn, đều dự kiến mang `X-Student-Id: {{studentId}}`; mật khẩu và JWT dùng biến môi trường, không ghi giá trị thật vào case. Dùng fixture riêng và mã/email mới để ca chạy lặp được.

## Ranh giới bàn giao

Đầu ra của skill là **AI generated / Not Run**. Không ghi nhãn `VALID`, `INVALID`, `INCOMPLETE` thay cho lần audit chính thức của sinh viên. Tạo bảng trống để người học tự ghi verdict, lý do và bản sửa. Không ghi năm ca do AI tạo thành “case sinh viên tự bổ sung”; nếu AI đề xuất case mới, giữ nhãn AI riêng. Không tạo kết quả Newman, ảnh console, GitHub Issue, CI run, commit log hoặc sơ đồ “tự vẽ” khi chưa có hành động và bằng chứng thật. Khi kết thúc, báo rõ file đã tạo, số ca và coverage từng API, ca provisional, phần thiếu oracle và phần người học phải tự hoàn thành.
