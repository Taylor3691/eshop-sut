# Báo cáo review đầu ra AI – HW04

Người thực hiện: 23120175. AI sinh code: Codex CLI (gpt-6.2-sol, reasoning medium). Mỗi mục dưới đây dẫn tới số thứ tự trong `docs/hw04/ai-audit-log.md`.

## 1. Tổng quan

| Chỉ số | Giá trị |
|---|---|
| Tổng số prompt gửi AI | 45 = 40 prompt gửi Codex (#01–#40) + 5 prompt gửi Claude Code (#41–#45) |
| Prompt gửi Claude Code (review bài theo đề, bổ sung bug report, README, báo cáo chính, đưa HTML report lên GitHub) | 5 (#41–#45) |
| Prompt gửi Codex theo kế hoạch (P0, S1–S7 ×3, chọn điểm sửa S6 ×3, tổng hợp số liệu, đếm từ critique, Agent Skill) | 31 |
| Prompt sửa (do đầu ra AI sai/thiếu) | 6 (#03, #08, #10, #19, #27, #29) |
| Prompt sửa lỗi script phát hiện khi chạy đa trình duyệt / type-check | 2 (#15 WebKit 304, #39 lỗi kiểu TypeScript) |
| Đếm lại số từ sau khi rút gọn critique | 1 (#37) |
| Lần AI phân loại sai "lỗi script / lỗi app" ở S5 | 0 / 3 tính năng |
| Điểm người review phát hiện mà review của AI (S6) bỏ sót | 5 (FR-05 status dùng `expect.soft`; mục 8–11 bên dưới) |

## 2. AI sai hoặc thiếu gì, vì sao, sửa thế nào

Nguyên nhân chia ba nhóm: **(P)** prompt thiếu thông tin, **(M)** giới hạn của model/công cụ, **(F)** đặc thù tính năng.

| # | Sai / thiếu | Nhóm | Vì sao | Cách sửa |
|---|---|---|---|---|
| 1 | P0.2: sửa `backend/database.js` (code SUT) để tách seed ra module dùng chung | P, M | Prompt không nói "không được sửa backend". Model ưu tiên tránh lặp code (DRY) hơn ranh giới "test không được đụng vào hệ thống đang kiểm thử". | Prompt sửa #03: hoàn tác backend, chuyển helper vào `automation/helpers/db.ts`, reset luôn `orders`. Kiểm `git diff -- backend` rỗng. |
| 2 | FR-05 S2 và FR-16 S2: đặt dữ liệu ở `data/` gốc repo thay vì `automation/data/` | P, M | Prompt trong kế hoạch ghi `data/...` (mơ hồ). Mỗi tính năng là một phiên Codex mới nên không nhớ quy ước đã sửa ở tính năng trước. FR-11 làm đúng vì thấy thư mục `automation/data/` đã có. | Prompt sửa #08, #29. Bài học: ghi đường dẫn tuyệt đối trong prompt hoặc dùng file hướng dẫn chung (AGENTS.md). |
| 3 | Expected ở dạng mô tả/boolean: `emptyStateMessage: true`, `statusLabelLanguage: "vi"`, `messageMeaning`, `rejected: true`, câu lỗi tự bịa "Đuôi tệp không phải .csv" | M, P | Lặp lại ở **cả 3 tính năng**. Model chép gần nguyên văn cột "Expected Result" dạng văn xuôi của tài liệu HW02 thay vì chuyển thành giá trị assert được. Prompt S2 không nói "expected phải là giá trị cụ thể". | Prompt sửa #08, #19, #29: regex có cờ `i` cho message spec chưa chốt chữ, `apiStatusIn: [401, 403]`, nhãn trạng thái lấy từ `Profile.jsx`. |
| 4 | FR-05 TC-31: chuỗi 256 chữ `a` bị viết sẵn trong `keywordShownAsText` | M | Vi phạm một phần quy tắc "chuỗi dài lưu dạng {char, times}" — AI áp dụng quy tắc cho `keyword` nhưng không cho trường expected mới thêm. | Sửa tay thành `{"char": "a", "times": 256}` (#08). |
| 5 | FR-05 S3: Page Object chỉ có ô tìm kiếm, nút Tìm, tên sản phẩm | P | Prompt liệt kê đúng 3 thành phần nên AI làm đúng 3, không đối chiếu với file dữ liệu vừa viết (giá, ảnh, empty state, h1). | Prompt sửa #10. |
| 6 | FR-16 S1: không chọn TC-27 (CRLF) dù kế hoạch S2 cần file CRLF | P, F | Prompt S1 chỉ bắt buộc rollback và token user thường. CRLF là rủi ro đặc thù của parser CSV. | Prompt sửa #27. |
| 7 | FR-05 TC-08 fail riêng trên WebKit: `Expected 200, Received 304` | F (+ lỗi của tôi) | Status assertion cứng do chính tôi yêu cầu ở #14. WebKit gửi `If-None-Match` khi gọi lại cùng URL nên backend trả 304 hợp lệ. Chỉ lộ ra khi chạy trình duyệt thứ ba. | Prompt #15 (đầu ra `16-fr05-s7-webkit-304.md`): Codex đọc trace, xác định đúng lỗi script, tắt HTTP cache bằng `page.route` cho từ khóa rỗng; expected vẫn 200. |
| 8 | FR-11: `test.use({ locale: 'vi-VN' })` chỉ đặt trong spec FR-11 | M | Lựa chọn cục bộ giúp test FR-11 pass định dạng tiền, nhưng FR-05 chạy locale mặc định nên cùng hàm `toLocaleString()` cho kết quả khác. AI không nhận ra mâu thuẫn giữa hai spec; review S6 của AI cũng bỏ sót. | Prompt #24: đặt `locale: 'vi-VN'` một lần trong `playwright.config.ts`. |
| 9 | FR-11: import `test` từ `@playwright/test` → bỏ qua fixture reset DB chung | M | Phiên FR-11 không đọc `fixtures.ts`. Review S6 của AI bỏ sót. | Prompt #24. |
| 10 | FR-11: map nhãn trạng thái nằm trong Page Object, trùng `statusLabel` trong data | M | Expected bị lấy từ Page Object thay vì file dữ liệu. Review S6 bỏ sót. | Prompt #24: POM chỉ trả ô trạng thái. |
| 11 | FR-16: `if (scenario.id === 'TC-22')` trong spec | M | Rẽ nhánh theo ID test, trái tinh thần data-driven. Review S6 nêu hành vi TC-22 nhưng không nêu việc gắn cứng ID. | Prompt #34: thêm trường `expectImportDisabled` vào JSON. |
| 12 | Regex báo cáo FR-16 khớp một phần (`1/2` vẫn pass cho TC-02), regex lỗi quá rộng (`csv`, `không hợp lệ`) | M | Model viết regex "khoan dung" để tránh fail giả, đánh đổi bằng assertion yếu. | Chính review S6 của AI phát hiện và chứng minh bằng cách chạy regex; sửa ở #34. |
| 13 | Lỗi kiểu `price` trong spec FR-05 bị che vì Playwright chỉ transpile, không type-check | M | Union type sinh từ JSON; không ai chạy `tsc` cho tới khi Codex tình cờ báo ở #24. | Prompt #39: thêm `typescript`, `tsconfig.json`, script `npm run typecheck`, sửa kiểu (JS sau biên dịch không đổi). |
| 14 | Codex không mở được trình duyệt (sandbox) nhưng vẫn báo "đã kiểm tra bằng mô phỏng" | M (công cụ) | Giới hạn môi trường sandbox. Câu trả lời dễ khiến người đọc tưởng đã chạy thật. | Tôi tự chạy mọi lần Playwright và dán kết quả thật vào prompt S5. |

## 3. AI làm tốt

- **Phân loại lỗi S5 chính xác ở cả 3 tính năng** (13 + 3 + 8 test fail ban đầu, đều là lỗi app), có dẫn dòng code gây lỗi (`Home.jsx` dùng `dangerouslySetInnerHTML`, `split(",")` trong `App.jsx`, thiếu kiểm role trong `server.js`). Không lần nào sửa expected để test pass.
- Tự đề xuất kỹ thuật hợp lý không cần nhắc: giữ response bằng `page.route` để bắt trạng thái loading, so `getComputedStyle` của 5 trạng thái để kiểm "màu khác nhau", so bounding box khi nhấn Tab, đọc DB chế độ READONLY.
- Kiểm byte (`od`, SHA-256) khi tạo/chuyển file CSV CRLF.

## 4. Bài học về cách viết prompt

1. Ghi rõ ranh giới: "không sửa code trong `backend/`, `frontend-*/`".
2. Ghi đường dẫn đầy đủ (`automation/data/...`) — mỗi phiên AI mới không nhớ quy ước.
3. Yêu cầu "expected phải là giá trị assert được (chuỗi, số, regex, mã HTTP), không mô tả bằng lời".
4. Không tin review của AI là đầy đủ: 5 điểm (status API của FR-05 đang là `expect.soft`, và mục 8–11) do người review tự phát hiện, review S6 của AI không nêu. AI review tốt ở mức một file, kém ở mức nhất quán giữa các file/tính năng (locale, fixture dùng chung).
5. Luôn chạy trên đủ 3 trình duyệt trước khi kết luận script ổn (trường hợp 304 của WebKit).
