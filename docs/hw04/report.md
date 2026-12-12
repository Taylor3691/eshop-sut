# HW04 — Automation Testing (AI-first) — Báo cáo chính

| | |
|---|---|
| MSSV | 23120175 |
| Bài | HW04-AI — Automation Testing |
| SUT | EShop — https://github.com/ttbhanh/eshop-sut |
| Repo nộp bài | https://github.com/Taylor3691/eshop-sut (nhánh `hw04/toanhuynh`) |
| Công cụ | Playwright 1.65.2 (TypeScript), Playwright HTML reporter, Codex CLI (gpt-6.2-sol), Claude Code (Claude Opus 5.5) |
| Trình duyệt | Chromium, Firefox, WebKit |

## 1. Tóm tắt

Tôi tự động hóa 3 tính năng web đã chọn ở HW02 (một tính năng mỗi pool A, B, C). Mỗi tính năng có 20 test data-driven, cả bộ chạy trên 3 trình duyệt thành 9 lượt, mỗi lượt có HTML report ghi `Run by: 23120175 | <ISO timestamp>`.

| Chỉ số | Giá trị |
|---|---|
| Tính năng | 3 (FR-05, FR-11, FR-16) |
| Test tự động hóa | 60 (20 mỗi tính năng, yêu cầu ≥ 12) |
| Lượt chạy trình duyệt | 9 |
| Lần thực thi test | 180 — 78 pass, 102 fail |
| Fail do lỗi script | 0 (mọi test fail đều do lỗi ứng dụng) |
| Bug có bug report + GitHub Issue | 10 (#302–#311) |
| Commit có sửa `.spec.ts` | 8 |
| Prompt gửi AI | 45 (40 gửi Codex, 5 gửi Claude Code; ghi nguyên văn trong AI Audit Log) |

## 2. Tính năng được chọn

Cùng 3 tính năng của HW02. Test case gốc lấy từ `docs/fr-05`, `docs/fr-11`, `docs/fr-16` (sinh bằng phân hoạch miền, phân lớp tương đương và phân tích giá trị biên ở HW02).

| Pool | Tính năng | Ứng dụng | Test case gốc |
|---|---|---|---|
| A | FR-05 Xem danh sách & tìm kiếm sản phẩm | Web `localhost:5173` | [`docs/fr-05/04-test-cases.md`](../fr-05/04-test-cases.md) |
| B | FR-11 Lịch sử đơn hàng (user) | Web `localhost:5173/profile` | [`docs/fr-11/04-test-cases.md`](../fr-11/04-test-cases.md) |
| C | FR-16 Import sản phẩm từ CSV | Admin `localhost:5174` | [`docs/fr-16/04-test-cases.md`](../fr-16/04-test-cases.md) |

## 3. Quy trình làm việc với AI

Tôi không dùng một prompt chung kiểu "viết hết script cho tính năng này". Kế hoạch ([`docs/hw04-plan.md`](../hw04-plan.md)) chia việc thành các bước nhỏ, mỗi prompt chỉ giao một việc và kèm sẵn quy tắc. Sau mỗi bước tôi dừng lại review, chạy thử, rồi mới gửi prompt tiếp. AI làm sai thì tôi viết prompt sửa và ghi lại nguyên văn.

**Dựng khung (một lần):** P0.1 cấu hình Playwright 3 trình duyệt + tiêu đề report → P0.2 hàm reset DB → P0.3 hàm đăng nhập UI/API → P0.4 script chạy 9 lượt.

**Mỗi tính năng (S1–S7):**

| Bước | Việc | Ai làm |
|---|---|---|
| S1 | Chọn test case nên tự động hóa từ tài liệu HW02 | AI đề xuất, tôi duyệt |
| S2 | Viết file dữ liệu JSON/CSV (input + expected) | AI viết, tôi review |
| S3 | Viết Page Object | AI viết, tôi review |
| S4 | Viết spec data-driven | AI viết |
| S5 | Chạy Chromium, phân loại fail: lỗi script hay lỗi app | Tôi chạy, AI phân loại, tôi đối chiếu code SUT |
| S6 | AI review spec (chỉ liệt kê) → tôi chọn điểm cần sửa và bổ sung điểm AI bỏ sót → AI sửa | Tôi quyết định |
| S7 | Chạy 3 trình duyệt, viết bug report | Tôi chạy, AI viết nháp, tôi sửa |

Quy tắc đưa sẵn vào prompt: locator dùng `getByRole`/`getByPlaceholder`/`getByText`, không dùng class CSS; không dùng `waitForTimeout`, chờ response API; expected lấy từ file dữ liệu, không viết trong spec; không sửa expected để test pass; không sửa code SUT.

Tổng cộng 45 prompt: 40 prompt gửi Codex để sinh và sửa automation (#01–#40), 5 prompt gửi Claude Code để review bài theo đề và hoàn thiện tài liệu (#41–#45). Trong 40 prompt gửi Codex có 6 prompt sửa do đầu ra AI sai/thiếu và 2 prompt sửa lỗi script phát hiện khi chạy đa trình duyệt / type-check. Chi tiết: [`ai-audit-log.md`](ai-audit-log.md), đầu ra gốc của AI ở [`ai-outputs/`](ai-outputs/).

## 4. Bộ automation

### 4.1. Cấu trúc

```
automation/
├── playwright.config.ts   # 3 project chromium/firefox/webkit, workers=1, timezone Asia/Ho_Chi_Minh, locale vi-VN,
│                          # title report "Run by: 23120175 | <ISO time>", screenshot + trace khi fail
├── fixtures.ts            # auto fixture: reset DB (5 sản phẩm seed, orders rỗng) trước mỗi test
├── helpers/db.ts          # resetDb / resetOrders / readProducts — DELETE + INSERT trong transaction
├── helpers/auth.ts        # đăng nhập user/admin qua UI và qua API (JWT)
├── pages/                 # HomePage, ProfilePage, AdminProductsPage (Page Object)
├── data/                  # dữ liệu test + expected (JSON, CSV)
├── tests/                 # 3 spec data-driven
├── reports/               # 9 HTML report của lượt chạy chính thức
└── run-all.sh             # 3 tính năng × 3 trình duyệt = 9 lượt → reports/<tính năng>-<trình duyệt>/
```

`workers: 1` vì mọi test dùng chung một file SQLite. `npm run typecheck` chạy `tsc --noEmit` để bắt lỗi kiểu mà Playwright (chỉ transpile) bỏ qua.

### 4.2. Data-driven

Spec không chứa mảng hay object dữ liệu viết cứng. Mỗi spec lặp qua file dữ liệu, mỗi phần tử sinh một test.

| Tính năng | Spec | Dữ liệu |
|---|---|---|
| FR-05 | [`fr05-search.spec.ts`](../../automation/tests/fr05-search.spec.ts) | [`fr05-search.json`](../../automation/data/fr05-search.json): từ khóa (chuỗi dài lưu dạng `{char, times}`), danh mục sản phẩm chèn vào DB, expected (sản phẩm, giá, status API, empty state, số `h1`, `alt`) |
| FR-11 | [`fr11-order-history.spec.ts`](../../automation/tests/fr11-order-history.spec.ts) | [`fr11-orders.json`](../../automation/data/fr11-orders.json): một đơn chuẩn dùng chung, mỗi case chỉ ghi phần khác; đơn chèn thẳng DB; expected (nhãn trạng thái, ngày, tiền, status API, thứ tự Tab) |
| FR-16 | [`fr16-csv-import.spec.ts`](../../automation/tests/fr16-csv-import.spec.ts) | [`fr16-cases.json`](../../automation/data/fr16-cases.json) ghép với 17 file đầu vào trong [`fr16-csv/`](../../automation/data/fr16-csv/) (có file CRLF, được `.gitattributes` bảo vệ) |

### 4.3. Kiểu assertion

| Kiểu | FR-05 | FR-11 | FR-16 |
|---|---|---|---|
| Nội dung UI (`toHaveText`, `toHaveCount`, `toBeVisible`, `toHaveAttribute`) | ✔ | ✔ | ✔ |
| HTTP status / payload API (`response.status()`, `request.fetch`, `toEqual`) | ✔ | ✔ | ✔ |
| Trạng thái DB (`readProducts`, `toHaveLength`, `not.toContain`) | | | ✔ |
| `expect.soft` gom nhiều lỗi trong một test | ✔ | ✔ | ✔ |
| `expect.poll` chờ điều kiện | ✔ | | |
| Style tính toán (`getComputedStyle`), vị trí tiêu điểm (bounding box khi nhấn Tab) | | ✔ | |
| Trạng thái điều khiển (`toBeEnabled`, `toBeDisabled`) | | | ✔ |

Mỗi tính năng dùng ít nhất 3 kiểu (yêu cầu ≥ 3).

### 4.4. Test đã tự động hóa

| Tính năng | Test case (20 mỗi tính năng) |
|---|---|
| FR-05 | TC-01, 02, 03, 06, 08, 09, 10, 11, 12, 13, 28, 29, 30, 31, 47, 48, 49, 52, 53, 54 |
| FR-11 | TC-01, 02, 03, 04, 05, 08, 09, 10, 11, 12, 13, 15, 16, 21, 22, 24, 25, 26, 27, 28 |
| FR-16 | TC-01, 02, 03, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 23, 25, 26, 27, 30 |

Bao gồm case hợp lệ, không hợp lệ, biên (từ khóa 254/255/256 ký tự, tiền 999/1.000, giá 0/0,01), bảo mật (`<script>`, `'`, `%`, `_`, token user thường, thiếu token, token sai định dạng) và khả năng truy cập (số `h1`, `alt`, thứ tự Tab).

## 5. Kết quả chạy trên 3 trình duyệt

| Tính năng | Chromium | Firefox | WebKit |
|---|---|---|---|
| FR-05 | 3 pass / 17 fail | 3 / 17 | 3 / 17 |
| FR-11 | 15 pass / 5 fail | 15 / 5 | 15 / 5 |
| FR-16 | 8 pass / 12 fail | 8 / 12 | 8 / 12 |

Tổng 180 lần thực thi: 78 pass, 102 fail. Kết quả giống nhau trên cả 3 trình duyệt; mọi test fail đều đã được phân loại là lỗi ứng dụng (S5 của từng tính năng, đối chiếu với code SUT).

FR-05 fail nhiều vì một số lỗi lặp lại ở hầu hết test: giá hiển thị `30.000.000 VND` thay vì `30.000.000 ₫` theo đặc tả FR-05 ("đơn vị ₫, định dạng phân cách hàng nghìn"), và không có empty state khi không có kết quả. Expected của giá lấy từ đặc tả, không lấy từ giao diện hiện tại (quy tắc đã ghi trong prompt S2).

HTML report: [`automation/reports/`](../../automation/reports/) (9 thư mục). Tiêu đề từng report:

```
fr05-chromium: Run by: 23120175 | 2026-12-08T17:34:22.555Z
fr05-firefox:  Run by: 23120175 | 2026-12-08T17:37:52.197Z
fr05-webkit:   Run by: 23120175 | 2026-12-08T17:41:37.725Z
fr11-chromium: Run by: 23120175 | 2026-12-08T17:45:11.585Z
fr11-firefox:  Run by: 23120175 | 2026-12-08T17:45:38.161Z
fr11-webkit:   Run by: 23120175 | 2026-12-08T17:46:10.750Z
fr16-chromium: Run by: 23120175 | 2026-12-08T17:46:39.123Z
fr16-firefox:  Run by: 23120175 | 2026-12-08T17:47:23.475Z
fr16-webkit:   Run by: 23120175 | 2026-12-08T17:48:19.124Z
```

Ảnh chụp tiêu đề report: [`report-screenshots/`](report-screenshots/). Danh sách test fail từng lượt: [`run-results.md`](run-results.md). Log đầy đủ: [`run-all-output.txt`](run-all-output.txt).

## 6. Review script do AI sinh và gap analysis

Mỗi mục dưới đây dẫn tới số thứ tự prompt trong AI Audit Log. Nguyên nhân chia ba nhóm: **(P)** prompt thiếu thông tin, **(M)** giới hạn của model/công cụ, **(F)** đặc thù tính năng. Bản đầy đủ: [`ai-review-report.md`](ai-review-report.md).

### 6.1. AI sai hoặc thiếu gì

| # | Sai / thiếu | Loại lỗi | Nhóm | Vì sao | Cách sửa |
|---|---|---|---|---|---|
| 1 | P0.2: sửa `backend/database.js` (code SUT) để dùng chung mảng seed | Vượt phạm vi | P, M | Prompt không nói "không sửa backend"; model ưu tiên tránh lặp code hơn ranh giới "test không được đụng vào SUT" | Prompt #03: hoàn tác, chuyển helper vào `automation/helpers/db.ts`; kiểm `git diff -- backend` rỗng |
| 2 | FR-05, FR-16 S2: đặt dữ liệu ở `data/` gốc repo thay vì `automation/data/` | Sai cấu trúc | P, M | Prompt ghi `data/...` mơ hồ; mỗi tính năng một phiên AI mới, không nhớ quy ước | Prompt #08, #29 |
| 3 | Expected dạng mô tả/boolean (`emptyStateMessage: true`, `rejected: true`, câu lỗi tự bịa) — lặp ở cả 3 tính năng | Assertion yếu | M, P | Model chép cột "Expected Result" dạng văn xuôi của HW02 thay vì chuyển thành giá trị assert được | Prompt #08, #19, #29: regex, `apiStatusIn: [401, 403]`, nhãn lấy từ `Profile.jsx` |
| 4 | FR-05 TC-31: chuỗi 256 chữ `a` viết tay trong expected | Dữ liệu khó bảo trì | M | Áp dụng quy tắc `{char, times}` cho input nhưng quên trường expected mới | Sửa tay (#08) |
| 5 | FR-05 S3: Page Object chỉ có ô tìm kiếm, nút, tên sản phẩm | Thiếu locator | P | Prompt liệt kê đúng 3 thành phần, AI không đối chiếu với file dữ liệu | Prompt #10 |
| 6 | FR-16 S1: không chọn TC-27 (CRLF) | Thiếu case | P, F | CRLF là rủi ro riêng của parser CSV, prompt không nhắc | Prompt #27 |
| 7 | FR-05 TC-08 fail riêng trên WebKit: `Expected 200, Received 304` | Flaky theo trình duyệt | F (+ lỗi của tôi) | Status assertion cứng do chính tôi yêu cầu ở #14; WebKit gửi `If-None-Match` nên backend trả 304 hợp lệ — chỉ lộ ra ở trình duyệt thứ ba | Prompt #15: AI đọc trace, tắt HTTP cache bằng `page.route` cho từ khóa rỗng; expected giữ 200 |
| 8 | FR-11: `locale: 'vi-VN'` chỉ đặt trong spec FR-11 | Không nhất quán | M | Định dạng tiền ở FR-05 và FR-11 lệch nhau; AI và review S6 của AI đều bỏ sót | Prompt #24: đặt locale trong `playwright.config.ts` |
| 9 | FR-11: import `test` từ `@playwright/test` → bỏ qua fixture reset DB | Test phụ thuộc trạng thái | M | Phiên FR-11 không đọc `fixtures.ts`; review S6 bỏ sót | Prompt #24 |
| 10 | FR-11: map nhãn trạng thái nằm trong Page Object, trùng expected trong JSON | Expected sai chỗ | M | Review S6 bỏ sót | Prompt #24: POM chỉ trả ô trạng thái |
| 11 | FR-16: `if (scenario.id === 'TC-22')` trong spec | Trái data-driven | M | Review S6 nêu hành vi TC-22 nhưng không nêu việc gắn cứng ID | Prompt #34: trường `expectImportDisabled` trong JSON |
| 12 | FR-16: regex báo cáo khớp một phần (`1/2` vẫn pass TC-02), regex lỗi quá rộng | Assertion yếu | M | Model viết regex "khoan dung" để tránh fail giả | Chính review S6 của AI phát hiện; sửa ở #34 |
| 13 | Lỗi kiểu `price` trong spec FR-05 bị che | Lỗi script ẩn | M | Playwright chỉ transpile, không type-check | Prompt #39: thêm `tsconfig.json`, `npm run typecheck` |
| 14 | Codex báo "đã kiểm tra bằng mô phỏng" khi không mở được trình duyệt (sandbox) | Báo cáo gây hiểu nhầm | M (công cụ) | Giới hạn sandbox | Tôi tự chạy mọi lần Playwright và dán kết quả thật vào prompt S5 |

### 6.2. Điểm review của AI bỏ sót

Ở bước S6, AI review từng spec khá tốt ở mức một file (chỉ ra selector dựa vào cha của `h2`, regex khớp nhầm, case còn thiếu). Nhưng 5 điểm do tôi tự phát hiện, AI không nêu:

- FR-05: mọi assertion kể cả HTTP status đều là `expect.soft` → API lỗi thì test vẫn chạy tiếp và báo hàng loạt lỗi UI phái sinh. Tôi đổi status sang assertion cứng.
- FR-11: bỏ qua fixture dùng chung; locale đặt cục bộ; nhãn trạng thái nằm trong Page Object (mục 8–10).
- FR-16: rẽ nhánh theo ID test (mục 11).

Các điểm này chỉ thấy khi đặt nhiều file, nhiều tính năng cạnh nhau. AI làm từng tính năng trong phiên riêng nên không có góc nhìn đó.

### 6.3. AI làm tốt

- Phân loại lỗi ở S5 chính xác ở cả 3 tính năng (13 + 3 + 8 test fail ban đầu, đều là lỗi app), có dẫn dòng code gây lỗi. Không lần nào sửa expected để test pass.
- Tự đề xuất kỹ thuật hợp lý: giữ response bằng `page.route` để bắt trạng thái loading, so `getComputedStyle` để kiểm "màu trạng thái khác nhau", so bounding box khi nhấn Tab, đọc DB chế độ READONLY, kiểm byte (`od`, SHA-256) cho file CRLF.

### 6.4. Bài học về prompt

1. Ghi rõ ranh giới: "không sửa code trong `backend/`, `frontend-*/`".
2. Ghi đường dẫn đầy đủ — mỗi phiên AI mới không nhớ quy ước.
3. Yêu cầu "expected phải là giá trị assert được (chuỗi, số, regex, mã HTTP)".
4. Không tin review của AI là đầy đủ; tự kiểm tính nhất quán giữa các file.
5. Luôn chạy đủ 3 trình duyệt trước khi kết luận script ổn.

## 7. Bug report

10 bug có bug report Markdown, GitHub Issue và ảnh chụp trên 3 trình duyệt. Chi tiết: [`bug-report.md`](bug-report.md), [`bugs/`](bugs/).

| Bug | Test | Tóm tắt | Mức độ | Issue |
|---|---|---|---|---|
| BUG-FR05-TC03 | FR-05 TC-03 | Không có empty state khi tìm không có kết quả | Thấp | [#302](https://github.com/Taylor3691/eshop-sut/issues/302) |
| BUG-FR11-TC02 | FR-11 TC-02 | Lịch sử đơn trống thiếu icon/hình minh họa | Thấp | [#303](https://github.com/Taylor3691/eshop-sut/issues/303) |
| BUG-FR16-TC03 | FR-16 TC-03 | Mô tả có dấu phẩy trong nháy kép bị cắt, lệch sang `imageUrl` | Cao | [#304](https://github.com/Taylor3691/eshop-sut/issues/304) |
| BUG-FR05-TC09 | FR-05 TC-09 | Từ khóa bị render như HTML (`dangerouslySetInnerHTML`, SEC-04) | Cao | [#305](https://github.com/Taylor3691/eshop-sut/issues/305) |
| BUG-FR05-TC30 | FR-05 TC-30 | Dấu `'` làm API trả 500, lộ lỗi SQL; truy vấn nối chuỗi (SEC-05) | Nghiêm trọng | [#306](https://github.com/Taylor3691/eshop-sut/issues/306) |
| BUG-FR05-TC28 | FR-05 TC-28, 29 | `%`, `_` bị xử lý như wildcard của `LIKE` | Trung bình | [#307](https://github.com/Taylor3691/eshop-sut/issues/307) |
| BUG-FR05-TC47 | FR-05 TC-47, 48 | Từ khóa không được URL-encode (`a&b`, `a#b` → `a`) | Trung bình | [#308](https://github.com/Taylor3691/eshop-sut/issues/308) |
| BUG-FR16-TC12 | FR-16 TC-12 | API import không kiểm quyền admin (SEC-03) | Nghiêm trọng | [#309](https://github.com/Taylor3691/eshop-sut/issues/309) |
| BUG-FR16-TC17 | FR-16 TC-17–20 | Không validate giá: `-1`, `0`, `abc`, `100@` đều được lưu | Cao | [#310](https://github.com/Taylor3691/eshop-sut/issues/310) |
| BUG-FR16-TC23 | FR-16 TC-23 | Không rollback khi có dòng lỗi | Cao | [#311](https://github.com/Taylor3691/eshop-sut/issues/311) |

Ngoài ra còn 9 dòng lỗi khác do test phát hiện (định dạng giá, thiếu loading, số `h1`, `alt` rỗng, ngày/tiền `NULL`, thứ tự Tab, không kiểm đuôi file/header, parser không theo RFC 4180), ghi trong bảng thứ hai của [`bug-report.md`](bug-report.md).

## 8. Test case không tự động hóa

Chi tiết: [`not-automated.md`](not-automated.md). Tóm tắt:

- **Không tự động hóa được:** expected dạng "chấp nhận A hoặc B" khi đặc tả chưa chốt (FR-05 TC-04, 05, 07, 27; FR-16 TC-28); tiêu chí bố cục/thẩm mỹ cần đánh giá bằng mắt (FR-05 TC-50, 51); bộ lọc `accept` của hộp thoại chọn file hệ điều hành (phần UI của FR-16 TC-13); payload XSS ngoài oracle của TC-09.
- **Chưa tự động hóa ở vòng này:** các biên trùng ý với case đã có, query thừa trên API — tự động hóa được, chỉ cần thêm phần tử vào file dữ liệu.

## 9. Agent Skill

[`.agents/skills/playwright-feature-automation/SKILL.md`](../../.agents/skills/playwright-feature-automation/SKILL.md) đóng gói quy trình P0 + S1–S7 ở trên (data-driven, đa trình duyệt, phân loại lỗi script/app, review rồi mới sửa) để áp dụng cho tính năng khác. Video demo trên một tính năng mới: [FR-06 — Xem chi tiết sản phẩm trên YouTube](https://youtu.be/j8AtrG840C4) (13 phút 41 giây).

## 10. Video demo

[Xem video demo FR-11 trên YouTube](https://youtu.be/NnZEQVWoCaM) (13 phút 49 giây).

## 11. Tài liệu kèm theo

| Mục | File |
|---|---|
| README (bảng tự đánh giá, test summary) | [`README.md`](README.md) |
| AI Audit Log | [`ai-audit-log.md`](ai-audit-log.md), [`ai-outputs/`](ai-outputs/) |
| AI Critique | [`ai-critique.md`](ai-critique.md) |
| Review đầu ra AI (bản đầy đủ) | [`ai-review-report.md`](ai-review-report.md) |
| Bug report | [`bug-report.md`](bug-report.md), [`bugs/`](bugs/) |
| Test case không tự động hóa | [`not-automated.md`](not-automated.md) |
| Kết quả 9 lượt chạy | [`run-results.md`](run-results.md), [`automation/reports/`](../../automation/reports/) |
| Git commit log | [`git-commit-log.txt`](git-commit-log.txt) |
| Kế hoạch | [`docs/hw04-plan.md`](../hw04-plan.md) |
