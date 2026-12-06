---
name: api-testgen
description: Sinh test case API black-box từ đặc tả EShop theo quy trình 5 phase (extract → matrix → generate → review → postman), mỗi lần gọi chạy đúng 1 phase rồi dừng để con người duyệt. Dùng khi người dùng gọi /api-testgen <pool> <phase>.
argument-hint: <pool: a|b|c|d> <phase: extract|matrix|generate|review|postman>
disable-model-invocation: true
---

# api-testgen — AI-driven API test generator (HW06)

Skill này đóng gói quy trình sinh test case đã dùng thủ công cho Pool A thành một
generator dùng lại được cho mọi API. Mỗi lần gọi **chỉ chạy một phase**, lưu đúng một
file output, rồi **dừng** để con người duyệt và sửa trước khi gọi phase tiếp theo.

## Cách gọi

```
/api-testgen <pool> <phase>
```

| Phase | Template | Đầu vào chính | Output | Gate con người sau phase |
| --- | --- | --- | --- | --- |
| `extract` | `phases/1-extract.md` | đặc tả + quan sát SUT bằng curl | `hw06/pool-<x>/01-requirements.md` | Duyệt bảng, tách endpoint/UI, trả lời câu hỏi xác minh |
| `matrix` | `phases/2-matrix.md` | `01` đã duyệt + oracle policy | `hw06/pool-<x>/02-matrix.md` | Sửa ma trận, ghi lại chỗ AI bỏ sót |
| `generate` | `phases/3-generate.md` | `02` đã duyệt + oracle policy | `hw06/pool-<x>/03-testcases-ai.md` | Commit bản gốc, không sửa file |
| `review` | `phases/4-review.md` | tài liệu phase 1 + `02` + `03` | `hw06/pool-<x>/04-review-ai.md` | Con người gắn nhãn VALID/INVALID/INCOMPLETE, viết ca HUM, tạo `05` |
| `postman` | `phases/5-postman.md` | `05-testcases-final.md` do con người viết | folder Postman + data file | Import, đọc lại assertion, chạy Newman |

## Quy trình thực hiện (bắt buộc làm đúng thứ tự)

1. **Kiểm tra tham số.** `pool` phải là `a`, `b`, `c` hoặc `d` và có file `pools/<pool>.md`;
   `phase` phải thuộc bảng trên. Sai thì báo lỗi và dừng, không đoán.
2. **Kiểm tra điều kiện tiên quyết** của phase (mục "Tiên quyết" bên dưới). Thiếu file
   đầu vào thì báo rõ thiếu gì và dừng.
3. **Dựng prompt**: trong file pool, giá trị của `{{TÊN}}` là toàn bộ nội dung nằm dưới
   heading `## TÊN` (đến heading kế tiếp, bỏ dòng trống đầu/cuối). Đọc `pools/<pool>.md` và template `phases/<n>-<phase>.md`, thay
   từng placeholder `{{TÊN}}` bằng giá trị cùng tên trong file pool. Chỉ thay các tên
   VIẾT HOA có trong file pool; `{{baseUrl}}` và các biến Postman viết thường khác
   giữ nguyên. Không thêm, bớt hay diễn giải lại câu chữ của template.
4. **In prompt đã dựng** ra cho người dùng xem (đây là "nguyên prompt" cho AI log),
   rồi thực hiện đúng prompt đó.
5. **Kiểm tra tự động** (chỉ phase `generate`):
   `python3 .claude/skills/api-testgen/scripts/check_cases.py <pool>`.
   Script báo lỗi cấu trúc thì sửa file `03` cho đến khi hết lỗi; cảnh báo thì giữ
   nguyên và liệt kê trong báo cáo cuối phase.
6. **Ghi AI log**: thêm một mục mới vào cuối `hw06/AILOG.md` theo đúng định dạng các
   mục sẵn có (số thứ tự tiếp theo, AI tool, Date & time lấy từ lệnh `date`, Prompt là
   lệnh gọi skill + prompt đã dựng ở bước 4, AI output là tóm tắt + link file). Trường
   quyết định giữ/sửa/loại để `<người dùng điền sau khi review>`.
7. **Dừng và bàn giao**: báo file đã tạo, việc con người cần làm ở gate (cột cuối bảng
   trên), phase tiếp theo, và gợi ý commit message ở mục "Commit". **Không tự chạy
   phase tiếp theo. Không tự commit.**

## Tiên quyết theo phase

- `extract`: không có. Server sẽ được khởi động trong phase; trước đó kiểm tra cổng
  3000 đang trống.
- `matrix`: có `01-requirements.md` và phần câu hỏi xác minh đã có câu trả lời của
  người dùng. Câu hỏi nào chưa có câu trả lời thì hỏi người dùng trước khi chạy.
- `generate`: có `02-matrix.md`.
- `review`: có `03-testcases-ai.md`.
- `postman`: có `05-testcases-final.md` và `postman/EShop-HW06.postman_collection.json`.

## Ràng buộc cứng (áp dụng cho mọi phase)

- **Black-box**: không đọc thư mục `backend/` và file `HW06-KE-HOACH.md`. Chỉ đọc các
  file và mục được liệt kê trong template. Ngoại lệ duy nhất là lệnh chạy
  `node server.js` trong `backend/` ở phase `extract`.
- **Expected status** chỉ lấy theo `hw06/test-oracle-policy.md`. Điểm đặc tả không
  quy định thì ghi `chưa quy định` / `exploratory`, không bịa status code.
- **Không sửa** `03-testcases-ai.md` sau khi đã lưu (bản gốc làm bằng chứng audit).
- **Không gắn nhãn** VALID/INVALID/INCOMPLETE, **không sinh ca HUM**, **không tạo**
  `05-testcases-final.md`. Đó là phần việc của con người.
- **Không chạy Newman**, không điền Actual/Pass/Fail.
- Sau khi dừng server: `git checkout -- backend/database.sqlite`.
- Che token trong mọi output thành `<token>`. Không ghi mật khẩu ra log ngoài các
  tài khoản mặc định đã công bố trong `README.md`.

## Commit gợi ý (người dùng tự commit)

| Sau phase / bước | Commit message |
| --- | --- |
| `generate` | `hw06(<X>): generate {{COMMIT_NOUN}} test cases` |
| `review` + con người gắn nhãn | `hw06(<X>): audit {{COMMIT_NOUN}} test cases` |
| con người thêm ca HUM | `hw06(<X>): extend human test cases` |
| `postman` + chạy Newman | `hw06(<X>): execute Postman/Newman and log bugs` |

`{{COMMIT_NOUN}}` lấy từ file pool.

## Thêm API mới

Tạo `pools/<x>.md` theo cùng cấu trúc các file pool hiện có (endpoint, mục tài liệu,
request quan sát, data file Postman). Template phase không cần sửa.
