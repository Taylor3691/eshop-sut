# AI Audit Log – HW04

**Tuyên bố:** I use AI tools for the following tasks.

| AI tool | Model | Dùng cho |
|---|---|---|
| Codex CLI (`codex exec`) | gpt-6.2-sol, reasoning effort medium | Sinh code Playwright (config, helper, Page Object, spec), file dữ liệu test, phân loại lỗi, review spec, viết bug report, tổng hợp số liệu, viết SKILL.md |
| Claude Code | Claude Opus 5.5 | Review bài làm theo đề HW04, bổ sung bug report và GitHub Issue cho lỗi bảo mật / toàn vẹn dữ liệu (#41, #42) |

Đầu ra gốc (tin nhắn cuối của Codex) của từng prompt được lưu tại `docs/hw04/ai-outputs/NN-*.md`.

---

## #01 — P0.1 Cấu hình Playwright

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:11
- **Prompt:**

```text
Tạo project Playwright TypeScript trong thư mục automation/, chạy trên chromium, firefox, webkit.
Tiêu đề HTML report ghi "Run by: 23120175" và giờ chạy dạng ISO. Đặt workers = 1 vì các test dùng chung
một file SQLite. Đặt timezoneId Asia/Ho_Chi_Minh. Chưa viết test.
```

- **AI output:**
  - Tạo `automation/` (package.json, `@playwright/test` 1.65.2, `playwright.config.ts`, `.gitignore`), 3 project chromium/firefox/webkit, `workers: 1`, `timezoneId: 'Asia/Ho_Chi_Minh'`, title report `Run by: 23120175 | <ISO UTC>`.
  - Thiếu: `baseURL`, `screenshot`/`trace` khi fail (cần cho bug report) — sẽ bổ sung ở bước sau. Codex không cài được Firefox/WebKit vì sandbox; tôi tự chạy `npx playwright install`.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/01-p0.1-config.md`

## #02 — P0.2 Reset dữ liệu

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:14
- **Prompt:**

```text
Đọc backend/database.js. Viết hàm reset DB về 5 sản phẩm seed ban đầu, gọi trước mỗi test.
Dùng DELETE và INSERT, không chép đè file .sqlite vì backend đang mở file đó.
```

- **AI output:**
  - Tạo `backend/product-seed.js` + fixture `automation/fixtures.ts` (auto fixture gọi reset trước mỗi test, DELETE + INSERT trong transaction `BEGIN IMMEDIATE`).
  - **Sai:** Codex sửa `backend/database.js` (code của hệ thống đang kiểm thử) để tách mảng seed ra module dùng chung. Test không được phép thay đổi SUT. Ngoài ra chỉ reset `products`, chưa reset `orders` (FR-11 sẽ cần).
  - Quyết định sau khi tự review: **Sửa** — gửi prompt sửa #03.
  - File: `docs/hw04/ai-outputs/02-p0.2-reset-db.md`

## #03 — P0.2 (prompt sửa) Không sửa backend, reset cả orders

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:16
- **Prompt:**

```text
Không được sửa code trong backend/ vì đó là hệ thống đang được kiểm thử. Hoàn tác backend/database.js về như cũ
và xóa backend/product-seed.js. Chuyển hàm reset vào automation/helpers/db.ts (TypeScript, cài sqlite3 làm
devDependency của automation/), đường dẫn DB trỏ tới ../backend/database.sqlite. Ngoài products, reset luôn bảng
orders về rỗng để các test sau không bị đơn cũ ảnh hưởng. Fixture vẫn tự gọi reset trước mỗi test.
```

- **AI output:**
  - Hoàn tác `backend/database.js`, xóa `backend/product-seed.js`; hàm `resetDb()` chuyển sang `automation/helpers/db.ts` (sqlite3 là devDependency của automation), reset 5 sản phẩm seed + làm rỗng `orders` + reset `sqlite_sequence`, có ROLLBACK khi lỗi.
  - Đã kiểm tra `git diff -- backend` rỗng. Seed được chép cứng trong helper (có comment cần đồng bộ với `database.js`) — chấp nhận được vì không được import code SUT có side effect `initDatabase()`.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/03-p0.2-fix-reset.md`

## #04 — P0.3 Hàm đăng nhập UI + API

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:18
- **Prompt:**

```text
Viết hàm đăng nhập cho user test@eshop.com và admin admin@eshop.com, mật khẩu xem trong database.js.
Có cả bản đăng nhập qua giao diện và bản gọi API lấy token.
```

- **AI output:**
  - Tạo `automation/helpers/auth.ts`: `loginUserUI`, `loginAdminUI` (qua giao diện), `loginUserAPI`, `loginAdminAPI` (POST `/api/login`, trả JWT, kiểm tra role).
  - Codex không chạy được trình duyệt trong sandbox nên chưa xác minh bản UI. Tôi tự chạy smoke test tạm (không commit) trên 3 trình duyệt: 9/9 pass.
  - Nhận xét: locator ô Username dùng `getByText(...).locator('..')` vì label không gắn `htmlFor` — hơi phụ thuộc cấu trúc DOM nhưng không dùng class CSS; chấp nhận.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/04-p0.3-login.md`

## #05 — P0.4 Script chạy 9 lượt

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:20
- **Prompt:**

```text
Viết script run-all.sh chạy từng tính năng (fr05, fr11, fr16) trên từng trình duyệt,
mỗi lần lưu report vào thư mục riêng reports/<tính năng>-<trình duyệt>/.
```

- **AI output:**
  - Tạo `automation/run-all.sh`: lặp fr05/fr11/fr16 × chromium/firefox/webkit, mỗi lượt đặt `PLAYWRIGHT_HTML_OUTPUT_DIR=reports/<feature>-<browser>`, lượt lỗi vẫn chạy tiếp và trả exit 1 cuối cùng; thêm `/reports/` vào `.gitignore`.
  - Lọc file bằng regex `tests/${feature}[-./]` — đúng với tên spec dự kiến (`fr05-search.spec.ts`...).
  - Quyết định sau khi tự review: **Giữ** (sẽ kiểm chứng khi chạy đủ 9 lượt ở phần chung).
  - File: `docs/hw04/ai-outputs/05-p0.4-run-all.md`

## #06 — FR-05 S1 Chọn test case

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:21
- **Prompt:**

```text
Đọc docs/fr-05/04-test-cases.md. Chọn 15 test case nên tự động hóa, trả bảng gồm ID, loại, lý do chọn.
Phải có ký tự đặc biệt % _ ' và từ khóa dài 255, 256 ký tự. Bỏ các test case có expected
"chấp nhận A hoặc B". Chưa viết code.
```

- **AI output:**
  - Bảng 15 test case: TC-01, 02, 03, 06, 08, 09, 10, 13, 28, 29, 30, 31, 47, 52, 53. Đã loại TC-04, 05, 07, 27 (expected "chấp nhận A hoặc B").
  - Đã đối chiếu `docs/fr-05/04-test-cases.md`: đủ `%` (TC-28), `_` (TC-29), `'` (TC-30), 255 (TC-13), 256 (TC-31); không chọn nhầm case có "hoặc".
  - Nhận xét: cả 15 đều là UI, không chọn nhóm API EXTRA-QUERY (TC-14…45) — hợp lý vì không thuộc miền chức năng. TC-52/53 cần thay đổi bảng `products` trước test → spec phải có bước chuẩn bị DB riêng.
  - Quyết định sau khi tự review: **Giữ** danh sách.
  - File: `docs/hw04/ai-outputs/06-fr05-s1-select.md`

## #07 — FR-05 S2 File dữ liệu

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:21
- **Prompt:**

```text
Viết data/fr05-search.json cho các test case đã chọn: từ khóa và kết quả mong đợi.
Chuỗi dài lưu dạng {char: "a", times: 255}, không viết tay. Giá mong đợi theo spec ("30.000.000 ₫"),
không theo giao diện hiện tại.
```

- **AI output:**
  - Tạo `data/fr05-search.json` (15 phần tử), chuỗi dài dạng `{char, times}`, giá theo spec (`30.000.000 ₫`).
  - **Thiếu/sai:** (1) đặt ở `data/` gốc repo thay vì trong project `automation/`; (2) expected dạng cờ boolean (`emptyStateMessage: true`, `keywordDisplayedAsText: true`, `sqlError: false`) — không có giá trị cụ thể để assert, spec sẽ phải tự viết expected; (3) không có tên test.
  - Quyết định sau khi tự review: **Sửa** — prompt sửa #08.
  - File: `docs/hw04/ai-outputs/07-fr05-s2-data.md`

## #08 — FR-05 S2 (prompt sửa) Dữ liệu cụ thể, đúng thư mục

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:23
- **Prompt:**

```text
Sửa file dữ liệu vừa tạo:
1. Chuyển vào automation/data/fr05-search.json (project Playwright nằm trong automation/), xóa thư mục data/ ở gốc repo.
2. Mỗi phần tử thêm "title" ngắn tiếng Việt để làm tên test.
3. Các cờ true/false như emptyStateMessage, keywordDisplayedAsText, sqlError không assert được. Thay bằng giá trị cụ thể:
   emptyState: { "messagePattern": "<regex message thân thiện, spec không chốt chữ nên dùng regex không phân biệt hoa thường, ví dụ không tìm thấy|không có sản phẩm>", "hasIllustration": true }
   (FR-24 yêu cầu empty state có icon/hình minh họa), "keywordShownAsText": "<chuỗi phải thấy nguyên văn trên trang>",
   "apiStatus": 200. Không viết expected dựa theo giao diện hiện tại.
```

- **AI output:**
  - Chuyển sang `automation/data/fr05-search.json`, thêm `title`, `apiStatus: 200`, `emptyState { messagePattern, messageFlags: "i", hasIllustration }`, `keywordShownAsText`.
  - **Sai nhỏ:** TC-31 `keywordShownAsText` bị ghi thành chuỗi 256 chữ `a` viết sẵn, trái quy tắc "chuỗi dài lưu dạng {char, times}". Tôi sửa tay thành `{"char": "a", "times": 256}`.
  - Quyết định sau khi tự review: **Giữ** (sau khi sửa tay TC-31).
  - File: `docs/hw04/ai-outputs/08-fr05-s2-fix-data.md`

## #09 — FR-05 S3 Page Object HomePage

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:24
- **Prompt:**

```text
Đọc frontend-web/src/pages/Home.jsx. Viết HomePage.ts gồm ô tìm kiếm, nút Tìm, danh sách sản phẩm.
Dùng getByRole hoặc getByPlaceholder, không dùng class CSS. Không dùng waitForTimeout, chờ response /api/products.
```

- **AI output:**
  - Tạo `automation/pages/HomePage.ts`: ô tìm kiếm (`getByPlaceholder('Tìm kiếm...')`), nút Tìm (`getByRole('button')`), tên sản phẩm (`heading level 2`); `goto()`/`search()` chờ request + response `GET /api/products` và trả `Response` để assert status. Không dùng class CSS, không `waitForTimeout`.
  - **Thiếu:** chỉ có tên sản phẩm; không có giá, ảnh, empty state, dòng "Kết quả tìm kiếm cho:", số `h1` — trong khi file dữ liệu S2 có expected cho các mục này. Nếu để vậy, spec sẽ phải tự viết locator.
  - Quyết định sau khi tự review: **Sửa** — prompt bổ sung #10.
  - File: `docs/hw04/ai-outputs/09-fr05-s3-pom.md`

## #10 — FR-05 S3 (prompt sửa) Bổ sung locator card/giá/ảnh/empty state

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:25
- **Prompt:**

```text
HomePage.ts mới có tên sản phẩm, chưa đủ cho các expected trong automation/data/fr05-search.json.
Bổ sung vào Page Object (không để locator trong spec): thẻ sản phẩm (card) và hàm lấy giá, ảnh của từng card theo tên,
dòng "Kết quả tìm kiếm cho:", vùng empty state (message + hình/icon) và số thẻ h1 trên trang.
Vẫn dùng getByRole/getByText/getByPlaceholder, không dùng class CSS, không waitForTimeout.
```

- **AI output:**
  - Bổ sung `productCards`, `productCard(name)`, `productPrice(name)`, `productImage(name)`, `searchResultLine`, `emptyState(regex)`, `h1Headings`/`getH1Count()`.
  - Codex chủ động ghi nhận `Home.jsx` chưa có empty state → các assertion empty state sẽ fail (đúng kỳ vọng tìm bug, không phải lỗi script).
  - Điểm yếu ghi nhận cho S6: card và vùng empty state lấy bằng `locator('..')` (phụ thuộc cấu trúc DOM cha–con); `locator('img, svg')` là selector theo thẻ (không phải class) — chấp nhận.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/10-fr05-s3-fix-pom.md`

## #11 — FR-05 S4 Viết spec

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:27
- **Prompt:**

```text
Viết tests/fr05-search.spec.ts, lặp qua fr05-search.json, mỗi phần tử là một test.
Dùng ít nhất 3 kiểu assertion: toHaveCount/toHaveText, kiểm tra status API, expect.soft.
```

- **AI output:**
  - Tạo `automation/tests/fr05-search.spec.ts`: lặp `fr05-search.json`, mỗi phần tử một test `TC-xx — title`; chuỗi dài sinh bằng `char.repeat(times)`. Assertion: `toHaveCount`, `toHaveText`, `toHaveAttribute`, `toBeVisible`, `response.status()` + tham số `search` gửi lên API, tất cả bọc `expect.soft`.
  - Tự mở rộng: `resetDb(catalogProducts)` để dựng DB 0/1 sản phẩm cho TC-52/53 (có `finally` reset lại); thêm `loadingIndicator` vào Page Object và giữ response bằng `page.route` để bắt trạng thái loading (TC-01) — không dùng `waitForTimeout`.
  - Ghi nhận cho S6: toàn bộ assertion đều là `expect.soft`, kể cả status API — nếu API lỗi test vẫn chạy tiếp các bước sau.
  - Quyết định sau khi tự review: **Giữ**, chạy thử ở S5.
  - File: `docs/hw04/ai-outputs/11-fr05-s4-spec.md`

## #12 — FR-05 S5 Chạy Chromium và phân loại lỗi

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:32
- **Prompt:**

````text
Đây là kết quả chạy trên Chromium:

```
  ✘   1 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-01 — Tìm theo một phần tên (20.2s)
  ✓   2 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-02 — Tìm theo tên đầy đủ (170ms)
  ✘   3 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-03 — Tìm từ khóa không khớp (10.1s)
  ✘   4 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-06 — Tìm tiếng Việt có dấu (5.2s)
  ✘   5 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-08 — Để trống từ khóa (25.2s)
  ✘   6 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-09 — Hiển thị nguyên văn thẻ script (15.2s)
  ✓   7 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-10 — Tìm với một ký tự (159ms)
  ✘   8 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-13 — Tìm với 255 ký tự (10.2s)
  ✘   9 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-28 — Tìm dấu phần trăm (15.2s)
  ✘  10 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-29 — Tìm dấu gạch dưới (15.2s)
  ✘  11 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-30 — Tìm dấu nháy đơn (15.2s)
  ✘  12 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-31 — Tìm với 256 ký tự (10.2s)
  ✘  13 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-47 — Giữ nguyên chuỗi a&b (15.2s)
  ✘  14 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-52 — Hiển thị danh mục rỗng (10.2s)
  ✘  15 [chromium] › tests/fr05-search.spec.ts:38:3 › TC-53 — Hiển thị danh mục có một sản phẩm (5.2s)

  1) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-01 — Tìm theo một phần tên ───────────────────
    Error: Hiện loading khi đang tải sản phẩm
    Locator: getByRole('main').getByRole('progressbar').or(getByRole('main').getByRole('status').filter({ hasText: /đang tải|loading/i })).or(getByRole('main').getByText(/^(?:đang tải|loading)/i)).visible().first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
    Error: Giá của iPhone 15 Pro Max
    Locator:  getByRole('main').getByRole('heading', { level: 2 }).locator('..').filter({ has: getByRole('heading', { name: 'iPhone 15 Pro Max', exact: true, level: 2 }) }).getByRole('paragraph')
    Expected: "30.000.000 ₫"
    Received: "30,000,000 VND"
    Timeout:  5000ms
    Error: Số heading cấp 1
    Locator:  getByRole('heading', { includeHidden: true, level: 1 })
    Expected: 1
    Received: 2
    Timeout:  5000ms
    Error: Alt của ảnh iPhone 15 Pro Max
    Locator: getByRole('main').getByRole('heading', { level: 2 }).locator('..').filter({ has: getByRole('heading', { name: 'iPhone 15 Pro Max', exact: true, level: 2 }) }).getByRole('img').or(getByRole('main').getByRole('heading', { level: 2 }).locator('..').filter({ has: getByRole('heading', { name: 'iPhone 15 Pro Max', exact: true, level: 2 }) }).locator('img'))
    Expected pattern: /\S/
    Received string:  ""
    Timeout: 5000ms
  2) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-03 — Tìm từ khóa không khớp ──────────────────
    Error: Thông báo không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
    Error: Hình minh họa khi không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
  3) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-06 — Tìm tiếng Việt có dấu ───────────────────
    Error: Giá của Bàn phím cơ Keychron Q1
    Locator:  getByRole('main').getByRole('heading', { level: 2 }).locator('..').filter({ has: getByRole('heading', { name: 'Bàn phím cơ Keychron Q1', exact: true, level: 2 }) }).getByRole('paragraph')
    Expected: "4.000.000 ₫"
    Received: "4,000,000 VND"
    Timeout:  5000ms
  4) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-08 — Để trống từ khóa ────────────────────────
    Error: Giá của iPhone 15 Pro Max
    Locator:  getByRole('main').getByRole('heading', { level: 2 }).locator('..').filter({ has: getByRole('heading', { name: 'iPhone 15 Pro Max', exact: true, level: 2 }) }).getByRole('paragraph')
    Expected: "30.000.000 ₫"
    Received: "30,000,000 VND"
    Timeout:  5000ms
    Error: Giá của Samsung Galaxy S24 Ultra
    Locator:  getByRole('main').getByRole('heading', { level: 2 }).locator('..').filter({ has: getByRole('heading', { name: 'Samsung Galaxy S24 Ultra', exact: true, level: 2 }) }).getByRole('paragraph')
    Expected: "28.000.000 ₫"
    Received: "28,000,000 VND"
    Timeout:  5000ms
    Error: Giá của MacBook Pro M3
    Locator:  getByRole('main').getByRole('heading', { level: 2 }).locator('..').filter({ has: getByRole('heading', { name: 'MacBook Pro M3', exact: true, level: 2 }) }).getByRole('paragraph')
    Expected: "45.000.000 ₫"
    Received: "45,000,000 VND"
    Timeout:  5000ms
    Error: Giá của Tai nghe AirPods Pro 2
    Locator:  getByRole('main').getByRole('heading', { level: 2 }).locator('..').filter({ has: getByRole('heading', { name: 'Tai nghe AirPods Pro 2', exact: true, level: 2 }) }).getByRole('paragraph')
    Expected: "6.000.000 ₫"
    Received: "6,000,000 VND"
    Timeout:  5000ms
    Error: Giá của Bàn phím cơ Keychron Q1
    Locator:  getByRole('main').getByRole('heading', { level: 2 }).locator('..').filter({ has: getByRole('heading', { name: 'Bàn phím cơ Keychron Q1', exact: true, level: 2 }) }).getByRole('paragraph')
    Expected: "4.000.000 ₫"
    Received: "4,000,000 VND"
    Timeout:  5000ms
  5) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-09 — Hiển thị nguyên văn thẻ script ──────────
    Error: Từ khóa hiển thị nguyên văn
    Locator:  getByRole('main').getByText(/^Kết quả tìm kiếm cho:/)
    Expected: "Kết quả tìm kiếm cho: <script>"
    Received: "Kết quả tìm kiếm cho:"
    Timeout:  5000ms
    Error: Thông báo không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
    Error: Hình minh họa khi không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
  6) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-13 — Tìm với 255 ký tự ───────────────────────
    Error: Thông báo không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
    Error: Hình minh họa khi không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
  7) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-28 — Tìm dấu phần trăm ───────────────────────
    Error: Số thẻ sản phẩm
    Locator:  getByRole('main').getByRole('heading', { level: 2 }).locator('..')
    Expected: 0
    Received: 5
    Timeout:  5000ms
    Error: Thông báo không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
    Error: Hình minh họa khi không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
  8) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-29 — Tìm dấu gạch dưới ───────────────────────
    Error: Số thẻ sản phẩm
    Locator:  getByRole('main').getByRole('heading', { level: 2 }).locator('..')
    Expected: 0
    Received: 5
    Timeout:  5000ms
    Error: Thông báo không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
    Error: Hình minh họa khi không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
  9) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-30 — Tìm dấu nháy đơn ────────────────────────
    Error: HTTP status của API tìm kiếm
    Expected: 200
    Received: 500
    Error: Từ khóa hiển thị nguyên văn
    Locator: getByRole('main').getByText(/^Kết quả tìm kiếm cho:/)
    Expected: "Kết quả tìm kiếm cho: '"
    Timeout: 5000ms
    Error: element(s) not found
    Error: Thông báo không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
    Error: Hình minh họa khi không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
  10) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-31 — Tìm với 256 ký tự ──────────────────────
    Error: Thông báo không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
    Error: Hình minh họa khi không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
  11) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-47 — Giữ nguyên chuỗi a&b ───────────────────
    Error: Từ khóa gửi đến API
    Expected: "a&b"
    Received: "a"
    Error: Số thẻ sản phẩm
    Locator:  getByRole('main').getByRole('heading', { level: 2 }).locator('..')
    Expected: 0
    Received: 4
    Timeout:  5000ms
    Error: Thông báo không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
    Error: Hình minh họa khi không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
  12) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-52 — Hiển thị danh mục rỗng ─────────────────
    Error: Thông báo không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
    Error: Hình minh họa khi không có kết quả
    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
  13) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-53 — Hiển thị danh mục có một sản phẩm ──────
    Error: Giá của iPhone 15 Pro Max
    Locator:  getByRole('main').getByRole('heading', { level: 2 }).locator('..').filter({ has: getByRole('heading', { name: 'iPhone 15 Pro Max', exact: true, level: 2 }) }).getByRole('paragraph')
    Expected: "30.000.000 ₫"
    Received: "30,000,000 VND"
    Timeout:  5000ms
```

Test nào fail do script, test nào fail do lỗi app?
Chỉ sửa lỗi script. Không sửa expected để test pass.
````

- **AI output:**
  - Phân loại: 2 pass (TC-02, TC-10), 13 fail **đều do lỗi app**, 0 lỗi script → không sửa script/expected. Các nhóm lỗi app: giá hiển thị `30,000,000 VND` thay vì `30.000.000 ₫`; thiếu loading; 2 thẻ `h1`; `alt` ảnh rỗng; không có empty state (message + hình); `<script>` bị render HTML; `%`/`_` là wildcard (trả 5 sản phẩm); `'` gây HTTP 500 lỗi SQL; `a&b` không được encode nên API nhận `a`.
  - Tôi đã đối chiếu với `Home.jsx` (`dangerouslySetInnerHTML`, `toLocaleString() VND`, `<h1>Hiển thị … sản phẩm`, `alt=""`, query nối chuỗi không encode) và `server.js` (LIKE nối chuỗi) — phân loại của Codex đúng.
  - Quyết định sau khi tự review: **Giữ** phân loại; không có thay đổi code ở bước này.
  - File: `docs/hw04/ai-outputs/12-fr05-s5-triage.md`

## #13 — FR-05 S6 Review spec

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:33
- **Prompt:**

```text
Review fr05-search.spec.ts: chỉ ra selector dễ vỡ, assertion yếu, case còn thiếu. Chỉ liệt kê, chưa sửa.
```

- **AI output:**
  - Review liệt kê 4 selector dễ vỡ (card = cha của `h2`, giá/ảnh giả định 1 phần tử/card, empty state = cha của message, phụ thuộc chữ placeholder), 4 assertion yếu (loading kiểm tra song song điều hướng, `alt` chỉ `/\S/`, đếm `h1` theo role, TC-08/52/53 có thể pass nhờ danh sách cũ), case thiếu (TC-11, 12, 48, 49, 50, 51, 54, luồng tìm nhiều lần).
  - Review của AI **bỏ sót**: mọi assertion kể cả HTTP status đều là `expect.soft` → API lỗi thì test vẫn tiếp tục và báo hàng loạt lỗi UI phái sinh.
  - Quyết định sau khi tự review: chọn sửa assertion yếu số 4, case thiếu số 1–2 + TC-54, và bổ sung điểm status hard assertion (prompt #14). Không sửa TC-50/51 (layout, đã ghi vào mục không tự động hóa).
  - File: `docs/hw04/ai-outputs/13-fr05-s6-review.md`

## #14 — FR-05 S6 Sửa các điểm đã chọn

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:34
- **Prompt:**

```text
Sửa giúp tôi các điểm sau:
- Assertion yếu số 4 (TC-08, TC-52, TC-53 có thể pass nhờ danh sách cũ).
- Case còn thiếu số 1, 2 và TC-54: thêm TC-11, TC-12, TC-48, TC-49, TC-54 vào fr05-search.json (chuỗi dài vẫn dạng {char, times}).
- Thêm một điểm bạn chưa nêu: status API đang là expect.soft. Đổi thành expect thường, vì API lỗi thì các assertion sau không còn ý nghĩa.
Không sửa expected của các case cũ.
```

- **AI output:**
  - TC-08 tìm từ khóa không khớp trước (danh sách về 0) rồi mới xóa từ khóa; TC-52/53/54 kiểm tra danh sách ban đầu nhiều hơn danh mục kiểm thử (`expect.poll`) rồi mới thu hẹp DB và tìm lại; status API đổi sang `expect` thường. Thêm TC-11, TC-12 (`{char:"a",times:254}`), TC-48, TC-49, TC-54 → 20 test.
  - Tôi chạy lại Chromium: 3 pass (TC-02, TC-10, TC-54), 17 fail — đã kiểm tra từng lỗi đều là lỗi app (giá, empty state, wildcard, SQL 500, encode URL); TC-30 giờ dừng ngay ở status 500 (156 ms) thay vì chờ timeout các assertion UI.
  - Nhận xét: từ khóa dọn dẹp `zzzz-khong-co` của TC-08 viết cứng trong spec (là dữ liệu chuẩn bị, không phải expected) — chấp nhận.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/14-fr05-s6-fix.md`

## #15 — FR-05 S7 Sửa lỗi script WebKit trả 304

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:50
- **Prompt:**

````text
Chạy fr05 trên 3 trình duyệt: chromium và firefox 17 fail/3 pass như cũ. Riêng WebKit, TC-08 fail khác hẳn (407ms):

```
  4) [webkit] › tests/fr05-search.spec.ts:38:3 › TC-08 — Để trống từ khóa ──────────────────────────

    Error: HTTP status của API tìm kiếm

    expect(received).toBe(expected) // Object.is equality

    Expected: 200
    Received: 304

      60 |
      61 |       const response = await home.search(searchTerm);
    > 62 |       expect(response.status(), 'HTTP status của API tìm kiếm').toBe(expected.apiStatus);
         |                                                                 ^
      63 |       expect.soft(new URL(response.url()).searchParams.get('search'), 'Từ khóa gửi đến API').toBe(searchTerm);
      64 |
      65 |       await expect.soft(home.productCards, 'Số thẻ sản phẩm').toHaveCount(expected.products.length);
        at /Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr05-search.spec.ts:62:65
```

Đây là lỗi script hay lỗi app? Chỉ sửa lỗi script. Không sửa expected để test pass.
````

- **AI output:**
  - Codex đọc trace, xác định WebKit gửi `If-None-Match` khi gọi lại cùng URL `/api/products?search=` → backend trả `304 Not Modified` (hành vi cache hợp lệ) → **lỗi script**, phát sinh từ việc đổi status sang hard assertion ở #14. Sửa: với từ khóa rỗng, đăng ký `page.route(... route.continue())` để Playwright tắt HTTP cache; expected vẫn là 200.
  - Tôi chạy lại WebKit cho TC-08/52/53/54: TC-08 giờ fail đúng lý do lỗi app (giá `VND`), TC-54 pass.
  - Bài học: assertion status cứng là đúng, nhưng prompt #14 (do tôi thêm) không tính tới cache khác nhau giữa trình duyệt — chỉ lộ ra khi chạy WebKit.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/16-fr05-s7-webkit-304.md`

## #16 — FR-11 S1 Chọn test case

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:49
- **Prompt:**

```text
Đọc docs/fr-11/04-test-cases.md. Chọn 15 test case nên tự động hóa, trả bảng gồm ID, loại, lý do chọn.
Phải có test đơn của user khác không được hiện và test gọi API không có token. Chưa viết code.
```

- **AI output:**
  - Bảng 15 test case: TC-01, 02, 03, 04 (đơn user khác), 08, 09, 10, 11, 15, 16, 24, 25 (API không token), 26, 27, 28.
  - Đã đối chiếu `docs/fr-11/04-test-cases.md`: có đủ 2 case bắt buộc (TC-04, TC-25); thêm TC-26/27 cùng nhóm bảo mật là hợp lý; TC-15/16 là cặp biên 999/1.000 ₫.
  - Nhận xét: expected "màu khác bốn trạng thái kia" (TC-08…11) cần so sánh computed style — khả thi nhưng phải lấy màu từ cả 5 trạng thái. TC-28 (thứ tự Tab) cần so tọa độ bounding box.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/15-fr11-s1-select.md`

## #17 — FR-05 S7 Bug report TC-03

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:53
- **Prompt:**

````text
Viết bug report cho test TC-03 fail:

```
  2) [chromium] › tests/fr05-search.spec.ts:38:3 › TC-03 — Tìm từ khóa không khớp ──────────────────

    Error: Thông báo không có kết quả

    expect(locator).toBeVisible() failed

    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Thông báo không có kết quả getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i) with timeout 5000ms
      - waiting for getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i)


      80 |         const { messagePattern, messageFlags, hasIllustration } = expected.emptyState;
      81 |         const { message, illustration } = home.emptyState(new RegExp(messagePattern, messageFlags));
    > 82 |         await expect.soft(message, 'Thông báo không có kết quả').toBeVisible();
         |                                                                  ^
      83 |         if (hasIllustration) {
      84 |           await expect.soft(illustration, 'Hình minh họa khi không có kết quả').toBeVisible();
      85 |         }
        at /Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr05-search.spec.ts:82:66

    Error: Hình minh họa khi không có kết quả

    expect(locator).toBeVisible() failed

    Locator: getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Hình minh họa khi không có kết quả getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first() with timeout 5000ms
      - waiting for getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').getByRole('img').or(getByRole('main').getByText(/không tìm thấy|(?:không|chưa) có (?:sản phẩm|kết quả)/i).locator('..').locator('img, svg')).visible().first()


      82 |         await expect.soft(message, 'Thông báo không có kết quả').toBeVisible();
      83 |         if (hasIllustration) {
-
    [chromium] › tests/fr05-search.spec.ts:38:3 › TC-03 — Tìm từ khóa không khớp ───────────────────
    [chromium] › tests/fr05-search.spec.ts:38:3 › TC-06 — Tìm tiếng Việt có dấu ────────────────────
    [chromium] › tests/fr05-search.spec.ts:38:3 › TC-08 — Để trống từ khóa ─────────────────────────
```

Kết quả giống nhau trên chromium, firefox, webkit. Screenshot đã chép vào docs/hw04/bugs/BUG-FR05-TC03-<chromium|firefox|webkit>.png.
Gồm bước tái hiện, expected theo spec, actual, trình duyệt. Lưu vào docs/hw04/bugs/BUG-FR05-TC03.md.
````

- **AI output:**
  - Tạo `docs/hw04/bugs/BUG-FR05-TC03.md`: bước tái hiện, expected theo FR-05 + FR-24, actual, bảng 3 trình duyệt kèm screenshot (tôi chạy lại TC-03 trên từng trình duyệt và chép ảnh `test-failed-1.png` vào `docs/hw04/bugs/`).
  - Đã xem ảnh Chromium: chỉ có dòng "Kết quả tìm kiếm cho: zzzz-khong-co", vùng dưới trống — khớp mô tả. Link tương đối tới test case và README đúng.
  - Thiếu nhỏ: chưa ghi mức độ nghiêm trọng/môi trường (OS, phiên bản Playwright) — bổ sung khi tạo GitHub Issue.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/17-fr05-s7-bug.md`

## #18 — FR-11 S2 File dữ liệu đơn hàng

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:54
- **Prompt:**

```text
Viết data/fr11-orders.json: mỗi test case gồm các đơn cần chèn thẳng vào DB (không đi qua checkout)
và kết quả mong đợi. Khai báo một đơn chuẩn dùng chung, mỗi test case chỉ ghi phần khác đi.
```

- **AI output:**
  - Tạo `automation/data/fr11-orders.json`: `baseOrder` (id 1, user 2, pending, 2026-10-15, 30.000.000) + `baseVisibleOrder`; mỗi case chỉ ghi phần khác trong `ordersToInsert`, có `surface` ui/api. TC-04 có `hiddenOrderIds`, TC-25 thiếu header.
  - **Sai (lặp lại lỗi của FR-05):** expected vẫn mô tả bằng lời/boolean — `statusLabelLanguage: "vi"`, `statusLabelDiffersFromCode: true`, `messageMeaning: "Người dùng chưa có đơn hàng"`, `rejected: true` (không có mã HTTP) → spec không assert được. Thiếu `title`.
  - Quyết định sau khi tự review: **Sửa** — prompt #19.
  - File: `docs/hw04/ai-outputs/18-fr11-s2-data.md`

## #19 — FR-11 S2 (prompt sửa) Expected cụ thể

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:56
- **Prompt:**

```text
Expected trong fr11-orders.json còn mô tả bằng lời/boolean nên spec không assert được. Sửa:
1. Nhãn trạng thái: thay statusLabelLanguage/statusLabelDiffersFromCode bằng "statusLabel" là chữ cụ thể, lấy từ map nhãn trong
   frontend-web/src/pages/Profile.jsx (spec README chỉ yêu cầu "tiếng Việt rõ ràng", không chốt chữ).
2. Empty state TC-02: thay messageMeaning bằng "messagePattern" (regex, cờ i) cho message thân thiện, kiểu "chưa có đơn hàng".
3. API bị từ chối: thay "rejected": true bằng "apiStatusIn": [401, 403]. TC-27 dùng "apiStatus": 200.
4. Thêm "title" tiếng Việt cho mỗi case để làm tên test.
Giữ cấu trúc baseOrder + phần khác đi. Không sửa gì ngoài file này.
```

- **AI output:**
  - Thay bằng `statusLabel` cụ thể (Chờ xác nhận / Đã xác nhận / Đang giao / Đã giao / Đã hủy — lấy từ map trong `Profile.jsx`), `messagePattern: "chưa có đơn hàng"` cờ `i`, `apiStatusIn: [401, 403]` cho TC-25/26, `apiStatus: 200` cho TC-27, thêm `title`.
  - Đã đối chiếu `backend/server.js`: thiếu token → 401, token sai → 403, nên dùng tập [401, 403] là đúng với yêu cầu "bị từ chối" của test case.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/19-fr11-s2-fix-data.md`

## #20 — FR-11 S3 Page Object ProfilePage

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:56
- **Prompt:**

```text
Đọc frontend-web/src/pages/Profile.jsx. Viết ProfilePage.ts cho phần "Lịch sử đơn hàng".
Nhãn trạng thái tiếng Việt lấy từ Profile.jsx, không tự đoán. Không dùng class CSS và waitForTimeout.
```

- **AI output:**
  - Tạo `automation/pages/ProfilePage.ts`: heading "Lịch sử đơn hàng", bảng, dòng đơn (lọc theo ô `#<id>`), ô ngày/tiền/trạng thái theo vị trí cột, nút "Hủy đơn", empty state, `h1Headings`; `gotoAndWaitForOrders()` chờ response `GET /api/orders/my-orders`, rồi chờ dòng đầu hoặc message rỗng (vì trang render message rỗng trong lúc chờ). Nhãn trạng thái chép từ map trong `Profile.jsx`.
  - Ghi nhận (để xem S6 có bắt được không): (1) map nhãn nằm trong Page Object trùng với `statusLabel` trong file dữ liệu → `orderStatus(id, status)` dùng nhãn của POM chứ không phải expected trong data; (2) ô theo `nth(1..3)` phụ thuộc thứ tự cột; (3) vùng lịch sử = `historyHeading.locator('..')`.
  - Quyết định sau khi tự review: **Giữ**, đánh giá lại ở S6.
  - File: `docs/hw04/ai-outputs/20-fr11-s3-pom.md`

## #21 — FR-11 S4 Viết spec

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-08 23:58
- **Prompt:**

```text
Viết tests/fr11-order-history.spec.ts, lặp qua fr11-orders.json, mỗi phần tử là một test.
Test đơn của user khác phải kiểm tra đơn đó không hiện, không chỉ đếm số dòng.
Dùng ít nhất 3 kiểu assertion: toHaveText, kiểm tra status API, expect.soft.
```

- **AI output:**
  - Tạo `automation/tests/fr11-order-history.spec.ts` (15 test: 12 UI + 3 API) và `resetOrders()` trong `helpers/db.ts` (chèn đơn thẳng vào SQLite, ghép `baseOrder` + phần khác). TC-04 kiểm tra đơn `#1` hiện **và** `#2` của user khác `not.toBeVisible()`, không chỉ đếm dòng. Màu trạng thái: dựng 5 đơn đủ 5 trạng thái rồi so `getComputedStyle`. TC-28: nhấn Tab, so tọa độ bounding box từng phần tử nhận focus.
  - Assertion: `toHaveText`, `toHaveCount`, `toBeVisible`/`not.toBeVisible`, `toContain`/`toBe` cho status API, `toEqual`, `expect.soft`.
  - Tôi chạy Chromium: 12 pass / 3 fail (TC-01, TC-02, TC-28).
  - Ghi nhận cho S6: (1) spec import `test` từ `@playwright/test` thay vì `../fixtures` → bỏ qua auto-reset DB dùng chung; (2) `test.use({ locale: 'vi-VN' })` chỉ đặt cho FR-11 trong khi FR-05 chạy locale mặc định (en-US) → cùng hàm `toLocaleString()` mà FR-05 fail, FR-11 pass (TC-15/16) — kết quả phụ thuộc locale chứ không phản ánh nhất quán bug định dạng tiền.
  - Quyết định sau khi tự review: **Giữ** tạm, đưa 2 điểm trên vào S6.
  - File: `docs/hw04/ai-outputs/21-fr11-s4-spec.md`

## #22 — FR-11 S5 Chạy Chromium và phân loại lỗi

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:02
- **Prompt:**

````text
Đây là kết quả chạy trên Chromium:

```
  ✘   1 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-01 — Hiển thị đầy đủ thông tin của một đơn hàng (5.4s)
  ✘   2 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-02 — Hiển thị trạng thái rỗng khi chưa có đơn hàng (5.3s)
  ✓   3 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-03 — Hiển thị đầy đủ thông tin của cả hai đơn hàng (310ms)
  ✓   4 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-04 — Ẩn đơn hàng của người dùng khác (264ms)
  ✓   5 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-08 — Hiển thị trạng thái Đã xác nhận (331ms)
  ✓   6 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-09 — Hiển thị trạng thái Đang giao (327ms)
  ✓   7 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-10 — Hiển thị đơn Đã giao trong lịch sử (324ms)
  ✓   8 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-11 — Hiển thị đơn Đã hủy trong lịch sử (323ms)
  ✓   9 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-15 — Hiển thị 999 ₫ dưới ngưỡng phân cách hàng nghìn (258ms)
  ✓  10 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-16 — Hiển thị 1.000 ₫ với dấu phân cách hàng nghìn (264ms)
  ✓  11 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-24 — Ẩn thông tin đơn hàng khi chưa đăng nhập (125ms)
  ✓  12 [chromium] › tests/fr11-order-history.spec.ts:227:5 › TC-25 — Từ chối yêu cầu API khi thiếu token (18ms)
  ✓  13 [chromium] › tests/fr11-order-history.spec.ts:227:5 › TC-26 — Từ chối yêu cầu API khi token sai định dạng (4ms)
  ✓  14 [chromium] › tests/fr11-order-history.spec.ts:227:5 › TC-27 — Giữ nguyên danh sách đơn khi gửi tham số người dùng khác (5ms)
  ✘  15 [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-28 — Di chuyển tiêu điểm bằng Tab từ trên xuống dưới và trái sang phải (334ms)
    Error: expect(locator).toHaveCount(expected) failed
    expect(locator).toBeVisible() failed
  3 failed
  12 passed (14.5s)

  1) [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-01 — Hiển thị đầy đủ thông tin của một đơn hàng 
    Error: expect(locator).toHaveCount(expected) failed
    Locator:  getByRole('heading', { includeHidden: true, level: 1 })
    Expected: 1
    Received: 0
    > 202 |     await expect.soft(profile.h1Headings).toHaveCount(expected.h1Count);
  2) [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-02 — Hiển thị trạng thái rỗng khi chưa có đơn hàng 
    Error: Biểu tượng trạng thái rỗng
    Locator: getByRole('main').getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true, level: 2 }).locator('..').getByRole('img').or(getByRole('main').getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true, level: 2 }).locator('..').locator('img, svg'))
    Expected: visible
    Error: element(s) not found
    > 198 |       await expect.soft(profile.emptyStateIcon, 'Biểu tượng trạng thái rỗng').toBeVisible();
  3) [chromium] › tests/fr11-order-history.spec.ts:229:5 › TC-28 — Di chuyển tiêu điểm bằng Tab từ trên xuống dưới và trái sang phải 
    Error: Cập nhật → Hủy đơn
    Expected: "topToBottom"
    Received: "bottomToTop"
    > 132 |           expect.soft(current.y > previous.y ? 'topToBottom' : 'bottomToTop', movement).toBe(expected.acrossRows);
```

Test nào fail do script, test nào fail do lỗi app?
Chỉ sửa lỗi script. Không sửa expected để test pass.
````

- **AI output:**
  - Phân loại: 3 fail đều do lỗi app — TC-01 trang `/profile` không có `<h1>` (FR-21), TC-02 empty state "Bạn chưa có đơn hàng nào." thiếu icon (FR-24), TC-28 Tab từ "Cập nhật" nhảy lên "Hủy đơn" ở phía trên (FR-21). Không sửa file nào.
  - Tôi đã đối chiếu `docs/fr-11/04-test-cases.md` (TC-01 có yêu cầu "Trang một h1", TC-28 oracle row-major) và kết quả HW02 (BUG-10, 11, 24) — khớp.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/22-fr11-s5-triage.md`

## #23 — FR-11 S6 Review spec

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:02
- **Prompt:**

```text
Review fr11-order-history.spec.ts: chỉ ra selector dễ vỡ, assertion yếu, case còn thiếu. Chỉ liệt kê, chưa sửa.
```

- **AI output:**
  - Review liệt kê: selector dễ vỡ (vùng lịch sử = cha của `h2`, cột theo `nth`, tìm `#id` trên toàn trang), assertion yếu (TC-27 fixture chỉ có đơn của user 2 nên API bỏ lọc vẫn pass; TC-25/26 coi body không parse được là rỗng; đếm `h1` theo ARIA; icon TC-02 không gắn với message), case thiếu (TC-05, 06, 07, 12–14, 17–20, 21–23).
  - Review của AI **bỏ sót 3 điểm** mà tôi đã ghi nhận từ S3/S4: spec import `test` từ `@playwright/test` nên bỏ qua fixture reset DB; `locale: 'vi-VN'` chỉ đặt cho FR-11 làm kết quả định dạng tiền không nhất quán với FR-05; map nhãn trạng thái nằm trong Page Object trùng với expected trong data.
  - Quyết định sau khi tự review: chọn sửa assertion yếu số 1, số 4, thêm TC-05/12/13/21/22 và 3 điểm AI bỏ sót (prompt #24).
  - File: `docs/hw04/ai-outputs/23-fr11-s6-review.md`

## #24 — FR-11 S6 Sửa các điểm đã chọn

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:03
- **Prompt:**

```text
Sửa giúp tôi các điểm sau:
- Assertion yếu số 1 (TC-27): chèn thêm đơn của user khác để kiểm chứng API thật sự lọc theo chủ đơn.
- Assertion yếu số 4 (TC-02): gắn icon với chính thông báo rỗng, không lấy img/svg bất kỳ trong vùng lịch sử.
- Case còn thiếu: thêm TC-05, TC-12, TC-13, TC-21, TC-22 vào fr11-orders.json theo đúng expected trong docs/fr-11/04-test-cases.md.
- Hai điểm bạn chưa nêu:
  a) Spec import test từ '@playwright/test' nên bỏ qua fixture reset DB trong automation/fixtures.ts. Đổi sang import từ '../fixtures'.
  b) test.use({ locale: 'vi-VN' }) chỉ đặt riêng cho FR-11, trong khi FR-05 chạy locale mặc định, nên cùng một hàm
     toLocaleString() cho kết quả khác nhau giữa hai tính năng. Bỏ dòng này khỏi spec, đặt locale 'vi-VN' một lần trong
     playwright.config.ts cho mọi project (người dùng mục tiêu là người Việt).
  c) Map nhãn trạng thái đang nằm trong ProfilePage.ts, trùng với statusLabel trong file dữ liệu. Page Object chỉ trả ô
     trạng thái; expected nhãn lấy từ file dữ liệu.
Không sửa expected của các case cũ.
```

- **AI output:**
  - TC-27 chèn thêm đơn của user 1; icon TC-02 chỉ tìm trong/ngay quanh message rỗng; thêm TC-05, 12, 13, 21, 22 (chèn `NULL` thật); spec import từ `../fixtures`; `locale: 'vi-VN'` chuyển vào `playwright.config.ts` cho mọi project; `ProfilePage.orderStatusCell(id)` chỉ trả ô, nhãn mong đợi lấy từ JSON → 20 test.
  - Tôi chạy Chromium: 15 pass / 5 fail — TC-01 (không có h1), TC-02 (thiếu icon), TC-28 (Tab order) như cũ + **2 bug mới**: TC-21 ngày `NULL` hiện `1/1/1970`, TC-22 tiền `NULL` hiện `0 ₫`.
  - Codex báo `tsc` có lỗi kiểu ở trường `price` trong spec FR-05 (union type của JSON) — Playwright không type-check khi chạy nên không ảnh hưởng; ghi nhận, chưa sửa.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/24-fr11-s6-fix.md`

## #25 — FR-11 S7 Bug report TC-02

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:08
- **Prompt:**

````text
Viết bug report cho test TC-02 fail (empty state không có icon):

```
  1) [chromium] › tests/fr11-order-history.spec.ts:257:5 › TC-02 — Hiển thị trạng thái rỗng khi chưa có đơn hàng 

    Error: Biểu tượng đi cùng thông báo chưa có đơn hàng

    expect(locator).toBeVisible() failed

    Locator: getByRole('main').getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true, level: 2 }).locator('..').getByText(/chưa có đơn hàng/i).locator(getByRole('img').or(locator('img, svg'))).or(getByRole('main').getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true, level: 2 }).locator('..').getByText(/chưa có đơn hàng/i).locator('..').filter({ hasNot: getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true }) }).locator(getByRole('img').or(locator('img, svg')))).visible()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Biểu tượng đi cùng thông báo chưa có đơn hàng getByRole('main').getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true, level: 2 }).locator('..').getByText(/chưa có đơn hàng/i).locator(getByRole('img').or(locator('img, svg'))).or(getByRole('main').getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true, level: 2 }).locator('..').getByText(/chưa có đơn hàng/i).locator('..').filter({ hasNot: getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true }) }).locator(getByRole('img').or(locator('img, svg')))).visible() with timeout 5000ms
      - waiting for getByRole('main').getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true, level: 2 }).locator('..').getByText(/chưa có đơn hàng/i).locator(getByRole('img').or(locator('img, svg'))).or(getByRole('main').getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true, level: 2 }).locator('..').getByText(/chưa có đơn hàng/i).locator('..').filter({ hasNot: getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true }) }).locator(getByRole('img').or(locator('img, svg')))).visible()


      221 |     await expect.soft(profile.emptyStateMessage(pattern)).toHaveText(pattern);
      222 |     if (iconVisible) {
    > 223 |       await expect.soft(profile.emptyStateIcon(pattern), 'Biểu tượng đi cùng thông báo chưa có đơn hàng').toBeVisible();
          |                                                                                                           ^
      224 |     }
      225 |   }
      226 |   if (expected.h1Count !== undefined) {
        at checkUi (/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr11-order-history.spec.ts:223:107)
        at withOrders (/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr11-order-history.spec.ts:246:5)

    attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
    test-results/fr11-order-history-TC-02-—-58058-i-rỗng-khi-chưa-có-đơn-hàng-chromium/test-failed-1.png
    ────────────────────────────────────────────────────────────────────────────────────────────────

    Error Context: test-results/fr11-order-history-TC-02-—-58058-i-rỗng-khi-chưa-có-đơn-hàng-chromium/error-context.md
```

Kết quả giống nhau trên chromium, firefox, webkit. Screenshot đã chép vào docs/hw04/bugs/BUG-FR11-TC02-<chromium|firefox|webkit>.png.
Gồm bước tái hiện, expected theo spec, actual, trình duyệt. Lưu vào docs/hw04/bugs/BUG-FR11-TC02.md.
````

- **AI output:**
  - Tạo `docs/hw04/bugs/BUG-FR11-TC02.md`: bước tái hiện (DB không có đơn, đăng nhập test@eshop.com, mở /profile), expected theo FR-24, actual ("Bạn chưa có đơn hàng nào." không có icon), bảng 3 trình duyệt + screenshot.
  - Trước đó tôi đã chạy FR-11 trên Firefox và WebKit: cả hai 15 pass / 5 fail, cùng 5 test như Chromium. Screenshot TC-02 do tôi chụp lại từng trình duyệt; đã xem ảnh Firefox — khớp mô tả.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/25-fr11-s7-bug.md`

## #26 — FR-16 S1 Chọn test case

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:08
- **Prompt:**

```text
Đọc docs/fr-16/04-test-cases.md. Chọn 15 test case nên tự động hóa, trả bảng gồm ID, loại, lý do chọn.
Phải có test rollback (dòng 2 lỗi thì dòng 1 cũng không được thêm) và test dùng token của user thường.
Chưa viết code.
```

- **AI output:**
  - Bảng 15 case: TC-01, 02, 03, 10, 11, 12 (token user thường), 13, 14, 15, 16, 18, 20, 22, 23 (rollback), 30.
  - Có đủ 2 case bắt buộc (TC-12, TC-23). **Thiếu:** không chọn TC-27 (CRLF) trong khi kế hoạch S2 cần file CRLF — lỗi parser `\r` dính vào cột cuối là rủi ro thực tế với file tạo trên Windows.
  - Quyết định sau khi tự review: **Sửa** — prompt #27 bổ sung TC-27.
  - File: `docs/hw04/ai-outputs/26-fr16-s1-select.md`

## #27 — FR-16 S1 (prompt sửa) Bổ sung TC-27 CRLF

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:09
- **Prompt:**

```text
Danh sách thiếu TC-27 (header và dòng dữ liệu dùng CRLF) — đây là lỗi parser hay gặp khi file tạo trên Windows.
Thêm TC-27 vào danh sách (tổng 16 case). Trả lại bảng đầy đủ. Chưa viết code.
```

- **AI output:**
  - Trả lại bảng 16 case, thêm TC-27 (UI · CSV dùng CRLF); giữ nguyên 15 case cũ.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/27-fr16-s1-fix.md`

## #28 — FR-16 S2 File CSV và dữ liệu

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:10
- **Prompt:**

```text
Tạo các file CSV đầu vào trong data/fr16-csv/ và data/fr16-cases.json ghép mỗi file với kết quả mong đợi.
File có dấu phẩy trong mô tả phải bọc nháy kép ("Mo ta, co phay"). File test CRLF phải dùng xuống dòng \r\n.
```

- **AI output:**
  - Tạo 13 file trong `data/fr16-csv/` + `data/fr16-cases.json` (16 case). Đã kiểm tra bằng `od -c`: TC-03 bọc `"Mo ta, co phay"`, TC-15 cố ý không bọc, TC-27 có `\r\n` ở cả header và dòng dữ liệu, TC-23 dòng 2 tên rỗng.
  - **Sai/thiếu:** (1) lại đặt ở `data/` gốc repo (phiên Codex mới, không nhớ quy ước đã sửa ở FR-05); (2) message lỗi là câu AI tự đặt ("Đuôi tệp không phải .csv", "Header CSV không đúng"…) trong khi README không chốt chữ; (3) API chỉ ghi `rejected: true`; (4) `dataRow` dễ nhầm với số dòng của file (server đếm `index + 2`).
  - Quyết định sau khi tự review: **Sửa** — prompt #29.
  - File: `docs/hw04/ai-outputs/28-fr16-s2-data.md`

## #29 — FR-16 S2 (prompt sửa) Thư mục, regex, status API

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:11
- **Prompt:**

```text
Sửa dữ liệu FR-16:
1. Chuyển data/fr16-csv/ và data/fr16-cases.json vào automation/data/ (project Playwright nằm trong automation/,
   FR-05 và FR-11 đã để ở đó). Xóa thư mục data/ ở gốc repo. Giữ nguyên byte của các file CSV (đặc biệt \r\n của TC-27).
2. Các "error" như "Đuôi tệp không phải .csv", "Header CSV không đúng" là câu tự đặt, README FR-16 không chốt chữ.
   Thay bằng "errorPattern" (regex, cờ i) đủ rộng theo ý nghĩa, ví dụ csv|định dạng|đuôi. "reason" trong rowErrors cũng đổi thành regex.
3. API: thay "rejected": true bằng "apiStatusIn": [401, 403] cho TC-10, TC-11, TC-12.
4. "dataRow" dễ nhầm với số dòng trong file (header là dòng 1). Ghi rõ cả "fileLine" (TC-23 dòng lỗi là dòng 3 của file).
5. Thêm "title" tiếng Việt cho mỗi case.
```

- **AI output:**
  - Chuyển sang `automation/data/` (SHA-256 13 file khớp, `\r\n` của TC-27 còn nguyên), thêm `title`, `errorPattern`/`reasonPattern` dạng regex cờ `i`, `apiStatusIn: [401, 403]` cho TC-10/11/12, `rowErrors` có cả `dataRow` và `fileLine` (TC-23: dòng 3 của file).
  - Ghi nhận cho S6: regex của TC-13/TC-15 quá rộng (`csv|cột|định dạng`) — có thể khớp nhầm tiêu đề "Import sản phẩm từ CSV" trên trang → assertion yếu nếu không giới hạn vùng thông báo.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/29-fr16-s2-fix-data.md`

## #30 — FR-16 S3 Page Object AdminProductsPage

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:12
- **Prompt:**

```text
Đọc frontend-admin/src/App.jsx. Viết AdminProductsPage.ts gồm đăng nhập, chọn file CSV, nút Import,
thông báo kết quả. Không dùng class CSS và waitForTimeout, chờ response /api/admin/import-products.
```

- **AI output:**
  - Tạo `automation/pages/AdminProductsPage.ts`: `login()` (dùng `loginAdminUI`), `openProducts()`, `selectCsv()` (`setInputFiles`), `submitImport()` chờ `POST /api/admin/import-products` song song với click rồi chờ thông báo; locator thông báo kết quả và danh sách lỗi từng dòng. Không dùng class CSS/`waitForTimeout`.
  - Ghi nhận rủi ro: (1) `importMessage` lọc theo emoji `✅`/`❌` — phụ thuộc chữ giao diện; (2) `submitImport()` luôn chờ request — với file bị chặn phía client (`.txt`, file chỉ có header → nút `Import 0 sản phẩm` bị disable) sẽ treo tới timeout; (3) panel = `heading.locator('..').locator('..')` phụ thuộc DOM; file input chọn bằng `input[type="file"]` (không có label).
  - Quyết định sau khi tự review: **Giữ**, để S4/S5 lộ ra hành vi thực tế.
  - File: `docs/hw04/ai-outputs/30-fr16-s3-pom.md`

## #31 — FR-16 S4 Viết spec

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:14
- **Prompt:**

```text
Viết tests/fr16-csv-import.spec.ts, lặp qua fr16-cases.json, mỗi phần tử là một test.
Dùng ít nhất 3 kiểu assertion: thông báo trên UI, status API, số sản phẩm trong DB.
```

- **AI output:**
  - Tạo `automation/tests/fr16-csv-import.spec.ts` (16 test: 13 UI + 3 API) và `readProducts()` (đọc DB chế độ READONLY). Mỗi test chụp DB trước, chạy, rồi trong `finally` so tổng số sản phẩm, seed không đổi, sản phẩm thêm vào khớp `addedProducts`, TC-23 kiểm `SP Import` (dòng 1) không có trong DB. UI kiểm thông báo, số dòng thành công/lỗi, lý do theo dòng; API kiểm `apiStatusIn`.
  - Tôi chạy Chromium: 8 pass / 8 fail.
  - Ghi nhận cho S6: (1) `if (scenario.id === 'TC-22')` — rẽ nhánh theo ID test ngay trong spec, trái tinh thần data-driven; (2) regex đếm "thành công/lỗi" dựng trong spec khá phức tạp, dễ khớp nhầm; (3) thông báo lỗi API so trên `response.text()` toàn bộ body.
  - Quyết định sau khi tự review: **Giữ**, chạy S5.
  - File: `docs/hw04/ai-outputs/31-fr16-s4-spec.md`

## #32 — FR-16 S5 Chạy Chromium và phân loại lỗi

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:18
- **Prompt:**

````text
Đây là kết quả chạy trên Chromium:

```
  ✓   1 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-01 — Nhập một dòng sản phẩm hợp lệ (436ms)
  ✓   2 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-02 — Nhập hai dòng sản phẩm hợp lệ (325ms)
  ✘   3 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-03 — Giữ dấu phẩy trong mô tả bọc nháy kép (320ms)
  ✓   4 [chromium] › tests/fr16-csv-import.spec.ts:143:5 › TC-10 — Từ chối yêu cầu API khi thiếu token (26ms)
  ✓   5 [chromium] › tests/fr16-csv-import.spec.ts:143:5 › TC-11 — Từ chối yêu cầu API khi JWT sai định dạng (4ms)
  ✘   6 [chromium] › tests/fr16-csv-import.spec.ts:143:5 › TC-12 — Từ chối yêu cầu API dùng token của người dùng thường (11ms)
  ✘   7 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-13 — Từ chối tệp có đuôi .txt (5.4s)
  ✘   8 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-14 — Từ chối tệp CSV có tiêu đề cột sai (5.4s)
  ✘   9 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-15 — Báo lỗi khi mô tả có dấu phẩy ngoài nháy kép (5.4s)
  ✓  10 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-16 — Từ chối dòng có tên sản phẩm rỗng (359ms)
  ✘  11 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-18 — Từ chối dòng có giá bằng 0 (5.3s)
  ✘  12 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-20 — Từ chối dòng có giá chứa ký tự không hợp lệ (5.4s)
  ✓  13 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-22 — Không thêm sản phẩm khi tệp chỉ có tiêu đề cột (284ms)
  ✘  14 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-23 — Hoàn tác toàn bộ lượt nhập khi dòng dữ liệu thứ hai bị lỗi (5.4s)
  ✓  15 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-27 — Nhập tệp CSV dùng xuống dòng CRLF (349ms)
  ✓  16 [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-30 — Nhập sản phẩm có giá 0,01 (326ms)
    expect(locator).toContainText(expected) failed
    expect(locator).toContainText(expected) failed
    expect(locator).toContainText(expected) failed
    expect(locator).toBeVisible() failed
    expect(locator).toBeVisible() failed
    expect(locator).toContainText(expected) failed
  8 failed
  8 passed (36.9s)

  1) [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-03 — Giữ dấu phẩy trong mô tả bọc nháy kép 
    Error: Dữ liệu sản phẩm được nhập
    - Expected  - 2
    -     "description": "Mo ta, co phay",
    -     "imageUrl": "https://placehold.co/300",
    +     "description": "\"Mo ta",
    +     "imageUrl": "co phay\"",
  2) [chromium] › tests/fr16-csv-import.spec.ts:143:5 › TC-12 — Từ chối yêu cầu API dùng token của người dùng thường 
    Error: Mã HTTP của yêu cầu không có quyền
    Expected value: 200
    Received array: [401, 403]
    Error: Lý do API từ chối
    Expected pattern: /quyền|quản trị|admin|access denied|permission|forbidden|unauthori[sz]ed/i
    Received string:  "{\"message\":\"Import hoàn tất: 1/1 sản phẩm được thêm\",\"inserted\":1,\"errors\":[]}"
    Error: Tổng số sản phẩm trong DB
    Expected length: 5
    Received length: 6
    Error: Dữ liệu sản phẩm được nhập
    - Expected  - 1
    +     "description": "Mo ta san pham",
    +     "imageUrl": "https://placehold.co/300",
  3) [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-13 — Từ chối tệp có đuôi .txt ───────────
    Error: Thông báo lỗi nhập CSV
    Expected pattern: /csv|định dạng|đuôi|phần mở rộng|file extension/i
    Received string:  "✅ Import hoàn tất: 1/1 sản phẩm được thêm"
    Error: Tổng số sản phẩm trong DB
    Expected length: 5
    Received length: 6
    Error: Dữ liệu sản phẩm được nhập
    - Expected  - 1
    +     "description": "Mo ta san pham",
    +     "imageUrl": "https://placehold.co/300",
  4) [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-14 — Từ chối tệp CSV có tiêu đề cột sai ─
    Error: Thông báo lỗi nhập CSV
    Expected pattern: /header|tiêu đề|tên cột|đầu cột|cấu trúc/i
    Received string:  "✅ Import hoàn tất: 1/1 sản phẩm được thêm"
    Error: Tổng số sản phẩm trong DB
    Expected length: 5
    Received length: 6
    Error: Dữ liệu sản phẩm được nhập
    - Expected  - 1
    +     "description": "Mo ta san pham",
    +     "imageUrl": "https://placehold.co/300",
  5) [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-15 — Báo lỗi khi mô tả có dấu phẩy ngoài nháy kép 
    Error: Thông báo lỗi nhập CSV
    Expected pattern: /csv|dấu phẩy|nháy|số cột|định dạng|cột|quote|delimiter|column/i
    Received string:  "✅ Import hoàn tất: 1/1 sản phẩm được thêm"
    Error: Tổng số sản phẩm trong DB
    Expected length: 5
    Received length: 6
    Error: Dữ liệu sản phẩm được nhập
    - Expected  - 1
    +     "description": "Mo ta",
    +     "imageUrl": "co phay",
  6) [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-18 — Từ chối dòng có giá bằng 0 ─────────
    Error: Lý do lỗi ở dòng tệp 2
    Expected: visible
    Error: element(s) not found
    Error: Tổng số sản phẩm trong DB
    Expected length: 5
    Received length: 6
    Error: Dữ liệu sản phẩm được nhập
    - Expected  - 1
    +     "description": "Mo ta san pham",
    +     "imageUrl": "https://placehold.co/300",
  7) [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-20 — Từ chối dòng có giá chứa ký tự không hợp lệ 
    Error: Lý do lỗi ở dòng tệp 2
    Expected: visible
    Error: element(s) not found
    Error: Tổng số sản phẩm trong DB
    Expected length: 5
    Received length: 6
    Error: Dữ liệu sản phẩm được nhập
    - Expected  - 1
    +     "description": "Mo ta san pham",
    +     "imageUrl": "https://placehold.co/300",
  8) [chromium] › tests/fr16-csv-import.spec.ts:145:5 › TC-23 — Hoàn tác toàn bộ lượt nhập khi dòng dữ liệu thứ hai bị lỗi 
    Error: Số dòng thành công trên báo cáo
    Expected pattern: /\b0\s*\/\s*\d+|\b0\s*(?:(?:dòng|sản phẩm)\s+)?(?:thành công|(?:được|đã) thêm)|thành công\s*[:=]?\s*0\b/i
    Received string:  "✅ Import hoàn tất: 1/2 sản phẩm được thêm"
    Error: Tổng số sản phẩm trong DB
    Expected length: 5
    Received length: 6
    Error: Dữ liệu sản phẩm được nhập
    - Expected  - 1
    +     "description": "Mo ta san pham",
    +     "imageUrl": "https://placehold.co/300",
    Error: Sản phẩm phải được hoàn tác
    Expected value: not "SP Import"
```

Test nào fail do script, test nào fail do lỗi app?
Chỉ sửa lỗi script. Không sửa expected để test pass.
````

- **AI output:**
  - Phân loại: 8 fail **đều do lỗi app**: TC-03/15 frontend tách cột bằng `split(",")` (mô tả `"Mo ta, co phay"` bị cắt thành `"Mo ta` và `co phay"` lệch sang `imageUrl`); TC-12 API không kiểm quyền admin (user thường nhận 200, DB 5→6); TC-13/14 không kiểm đuôi file và header; TC-18/20 backend không validate giá (`0`, `100@` được lưu); TC-23 không rollback (báo `1/2`, `SP Import` vẫn trong DB).
  - Tôi đã đối chiếu `frontend-admin/src/App.jsx` (dòng 367–371) và `backend/server.js` (dòng 199–235) — phân loại đúng. Không có thay đổi code.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/32-fr16-s5-triage.md`

## #33 — FR-16 S6 Review spec và CSV

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:18
- **Prompt:**

```text
Review fr16-csv-import.spec.ts và các file CSV: chỉ ra lỗi quoting, assertion yếu, case còn thiếu.
Chỉ liệt kê, chưa sửa.
```

- **AI output:**
  - Review liệt kê: quoting (TC-03 đúng, TC-15 cố ý sai, TC-27 CRLF đúng nhưng chưa có `.gitattributes` bảo vệ), assertion yếu (regex báo cáo khớp nhầm `1/2` cho TC-02 — Codex tự chạy regex để chứng minh; regex lỗi chứa từ chung `csv`, `không hợp lệ`; khóa vào emoji; TC-22 phụ thuộc nút bị disable; TC-12 bỏ qua `authorization.account`), case thiếu (TC-04–09, 17, 19, 24–26, 28, 29, 31).
  - Review của AI **bỏ sót**: rẽ nhánh `if (scenario.id === 'TC-22')` trong spec (nêu hành vi của TC-22 nhưng không chỉ ra việc gắn cứng ID).
  - Quyết định sau khi tự review: chọn sửa quoting số 3, assertion yếu số 1, 2, thêm TC-17/19/25/26 và điểm AI bỏ sót (prompt #34).
  - File: `docs/hw04/ai-outputs/33-fr16-s6-review.md`

## #34 — FR-16 S6 Sửa các điểm đã chọn

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:19
- **Prompt:**

```text
Sửa giúp tôi các điểm sau:
- Quoting số 3: thêm .gitattributes để file CSV CRLF (TC-27) giữ nguyên \r\n bất kể cấu hình git.
- Assertion yếu số 1: kiểm tra báo cáo theo đúng cặp thành công/tổng (ví dụ 2/2), không khớp một phần chuỗi.
- Assertion yếu số 2: regex lỗi phải gắn với đúng trường (TC-18/20 phải nói về giá, TC-13 phải nói về đuôi/định dạng file),
  bỏ các từ quá chung như "csv", "không hợp lệ" đứng một mình.
- Case còn thiếu: thêm TC-17, TC-19, TC-25, TC-26 (file CSV mới + expected theo docs/fr-16/04-test-cases.md).
- Một điểm bạn chưa nêu: spec có `if (scenario.id === 'TC-22')` — rẽ nhánh theo ID test là trái data-driven.
  Đưa hành vi đó thành một trường trong fr16-cases.json (ví dụ "expectImportDisabled": true).
Không sửa expected của các case cũ.
```

- **AI output:**
  - Thêm `.gitattributes` (`tc-27.csv -text`, Codex kiểm với `core.autocrlf` true/false/input); báo cáo so cặp thành công/tổng (`2/2`, `0/2`); regex lỗi gắn với trường (giá, đuôi/định dạng file, quoting); `expectImportDisabled` trong JSON thay cho `if (id === 'TC-22')`; thêm TC-17 (`-1`), TC-19 (`abc`), TC-25 (`""` thoát nháy), TC-26 (xuống dòng trong trường) → 20 test. Đã kiểm `od -c` file TC-26: `"Dong 1\nDong 2"` đúng.
  - Tôi chạy Chromium: 8 pass / 12 fail — 4 case mới đều fail do lỗi app (giá âm / `abc` vẫn lưu; `split(",")` + `split("\n")` phá `""` và xuống dòng trong trường).
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/34-fr16-s6-fix.md`

## #35 — FR-16 S7 Bug report TC-03

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:25
- **Prompt:**

````text
Viết bug report cho test TC-03 fail (mô tả bị cắt ở dấu phẩy):

```
  1) [chromium] › tests/fr16-csv-import.spec.ts:139:5 › TC-03 — Giữ dấu phẩy trong mô tả bọc nháy kép 

    Error: Dữ liệu sản phẩm được nhập

    expect(received).toEqual(expected) // deep equality

    - Expected  - 2
    + Received  + 2

      Array [
        Object {
          "category_id": 1,
    -     "description": "Mo ta, co phay",
    -     "imageUrl": "https://placehold.co/300",
    +     "description": "\"Mo ta",
    +     "imageUrl": "co phay\"",
          "name": "SP Import",
          "price": 100000,
        },
      ]

      125 |     const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name);
      126 |     expect.soft(added.sort(byName), 'Dữ liệu sản phẩm được nhập')
    > 127 |       .toEqual([...expected.addedProducts].sort(byName));
          |        ^
      128 |     for (const name of expected.absentProductNames ?? []) {
      129 |       expect.soft(after.map(product => product.name), 'Sản phẩm phải được hoàn tác').not.toContain(name);
      130 |     }
        at checkProducts (/Users/toanhuynh/orca/workspaces/eshop-sut/hw04-toanhuynh/automation/tests/fr16-csv-import.spec.ts:127:8)

    attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
```

Kết quả giống nhau trên chromium, firefox, webkit. Screenshot đã chép vào docs/hw04/bugs/BUG-FR16-TC03-<chromium|firefox|webkit>.png.
Gồm bước tái hiện, expected theo spec, actual, trình duyệt. Lưu vào docs/hw04/bugs/BUG-FR16-TC03.md.
````

- **AI output:**
  - Tạo `docs/hw04/bugs/BUG-FR16-TC03.md`: bước tái hiện, nội dung file CSV, expected theo FR-16 (RFC 4180), bảng so sánh `description`/`imageUrl` mong đợi – thực tế, nguyên nhân `line.split(",")` (App.jsx:371), bảng 3 trình duyệt + screenshot.
  - Thiếu nhỏ: chưa nêu rằng UI báo "✅ Import hoàn tất: 1/1" (thấy rõ trong screenshot) dù dữ liệu sai — người dùng không có tín hiệu lỗi. Bổ sung khi tạo GitHub Issue.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/35-fr16-s7-bug.md`

## #36 — AI Critique – đếm số từ

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:28
- **Prompt:**

```text
Đếm số từ phần thân của docs/hw04/ai-critique.md (không tính dòng tiêu đề "# AI Critique – HW04").
Đếm theo khoảng trắng, chỉ trả về con số và cách đếm. Không sửa file.
```

- **AI output:**
  - AI Critique do người thực hiện tự viết; chỉ nhờ Codex đếm từ. Kết quả: **313 từ** (tách theo khoảng trắng, bỏ dòng tiêu đề) — vượt giới hạn 300.
  - Quyết định sau khi tự review: tự rút gọn critique, nhờ đếm lại (#37).
  - File: `docs/hw04/ai-outputs/36-critique-wordcount.md`

## #37 — AI Critique – đếm lại số từ

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:29
- **Prompt:**

```text
Tôi đã rút gọn docs/hw04/ai-critique.md. Đếm lại số từ phần thân (không tính dòng tiêu đề), cùng cách đếm như trước.
Chỉ trả về con số. Không sửa file.
```

- **AI output:**
  - Đếm lại sau khi rút gọn: **284 từ** — nằm trong khoảng 200–300.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/37-critique-wordcount2.md`

## #38 — Agent Skill SKILL.md

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:31
- **Prompt:**

```text
Từ các bước S1–S7 tôi đã làm (xem docs/hw04-plan.md, docs/hw04/ai-audit-log.md và docs/hw04/ai-review-report.md),
viết một SKILL.md để áp dụng lại cho tính năng khác. Lưu ở .agents/skills/playwright-feature-automation/SKILL.md.
Không gắn cứng MSSV hay tên tính năng.
```

- **AI output:**
  - Codex đọc kế hoạch, audit log và báo cáo review rồi viết `SKILL.md` (frontmatter `name`/`description`, S1–S7 + phần ghi log/bàn giao). Không chứa MSSV hay tên tính năng; đưa các bài học thực tế vào quy tắc: không sửa SUT, expected phải assert được, chuỗi dài `{char, times}`, kiểm byte CRLF, import `test` từ fixture chung, không rẽ nhánh theo ID, status là assertion thường, kiểm cache/locale khi lỗi chỉ xuất hiện ở một trình duyệt.
  - Sandbox của Codex chặn ghi vào `.agents/` nên file nằm ở thư mục tạm; tôi đã đọc lại toàn bộ và tự chép vào `.agents/skills/playwright-feature-automation/SKILL.md`.
  - Nhận xét: còn một câu gắn với repo ("Trong repo này, dùng `automation/data/`…") — chấp nhận vì là quy ước thư mục, không phải MSSV/tên tính năng.
  - Quyết định sau khi tự review: **Giữ**. Demo trên FR-19 do người thực hiện tự quay video.
  - File: `docs/hw04/ai-outputs/38-agent-skill.md`

## #39 — Sửa lỗi kiểu TypeScript, thêm typecheck

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:33
- **Prompt:**

```text
Khi kiểm tra kiểu TypeScript, spec FR-05 báo lỗi ở trường `price` (bạn đã ghi nhận ở lượt trước). Playwright không
type-check khi chạy nên lỗi bị che. Cài typescript làm devDependency của automation/, thêm tsconfig.json và script
"typecheck": "tsc --noEmit" trong automation/package.json, rồi sửa mọi lỗi kiểu trong tests/, pages/, helpers/.
Chỉ sửa kiểu, không đổi logic test, không đổi expected trong data/.
```

- **AI output:**
  - Thêm `typescript`, `@types/node`, `automation/tsconfig.json` (strict) và script `npm run typecheck`. Lỗi kiểu duy nhất: union type sinh từ JSON làm `price` không tồn tại trên phần tử chỉ có `name` → khai báo `price` là trường tùy chọn trong spec FR-05. Codex xác nhận JS sau biên dịch không đổi.
  - Tôi chạy `npm run typecheck`: pass. Đây là lỗi script thật bị che vì Playwright chỉ transpile, không type-check.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/39-typecheck.md`

## #40 — Tổng hợp số liệu 9 lần chạy

- **AI tool:** Codex CLI — gpt-6.2-sol (reasoning medium)
- **Date & time:** 2026-12-09 00:49
- **Prompt:**

````text
Đây là kết quả 9 lần chạy:

```
Running fr05 on chromium → reports/fr05-chromium/
  17 failed
  3 passed (3.5m)
Failed: fr05 on chromium
Running fr05 on firefox → reports/fr05-firefox/
  17 failed
  3 passed (3.8m)
Failed: fr05 on firefox
Running fr05 on webkit → reports/fr05-webkit/
  17 failed
  3 passed (3.6m)
Failed: fr05 on webkit
Running fr11 on chromium → reports/fr11-chromium/
  5 failed
  15 passed (26.3s)
Failed: fr11 on chromium
Running fr11 on firefox → reports/fr11-firefox/
  5 failed
  15 passed (32.3s)
Failed: fr11 on firefox
Running fr11 on webkit → reports/fr11-webkit/
  5 failed
  15 passed (28.1s)
Failed: fr11 on webkit
Running fr16 on chromium → reports/fr16-chromium/
  12 failed
  8 passed (44.1s)
Failed: fr16 on chromium
Running fr16 on firefox → reports/fr16-firefox/
  12 failed
  8 passed (55.3s)
Failed: fr16 on firefox
Running fr16 on webkit → reports/fr16-webkit/
  12 failed
  8 passed (47.3s)
Failed: fr16 on webkit

# Tiêu đề report (đọc từ index.html):
fr05-chromium: Run by: 23120175 | 2026-12-08T17:34:22.555Z
fr05-firefox: Run by: 23120175 | 2026-12-08T17:37:52.197Z
fr05-webkit: Run by: 23120175 | 2026-12-08T17:41:37.725Z
fr11-chromium: Run by: 23120175 | 2026-12-08T17:45:11.585Z
fr11-firefox: Run by: 23120175 | 2026-12-08T17:45:38.161Z
fr11-webkit: Run by: 23120175 | 2026-12-08T17:46:10.750Z
fr16-chromium: Run by: 23120175 | 2026-12-08T17:46:39.123Z
fr16-firefox: Run by: 23120175 | 2026-12-08T17:47:23.475Z
fr16-webkit: Run by: 23120175 | 2026-12-08T17:48:19.124Z

# Test fail trong từng lượt:
fr05-chromium: TC-01 TC-03 TC-06 TC-08 TC-09 TC-11 TC-12 TC-13 TC-28 TC-29 TC-30 TC-31 TC-47 TC-48 TC-49 TC-52 TC-53
fr05-firefox: TC-01 TC-03 TC-06 TC-08 TC-09 TC-11 TC-12 TC-13 TC-28 TC-29 TC-30 TC-31 TC-47 TC-48 TC-49 TC-52 TC-53
fr05-webkit: TC-01 TC-03 TC-06 TC-08 TC-09 TC-11 TC-12 TC-13 TC-28 TC-29 TC-30 TC-31 TC-47 TC-48 TC-49 TC-52 TC-53
fr11-chromium: TC-01 TC-02 TC-21 TC-22 TC-28
fr11-firefox: TC-01 TC-02 TC-21 TC-22 TC-28
fr11-webkit: TC-01 TC-02 TC-21 TC-22 TC-28
fr16-chromium: TC-03 TC-12 TC-13 TC-14 TC-15 TC-17 TC-18 TC-19 TC-20 TC-23 TC-25 TC-26
fr16-firefox: TC-03 TC-12 TC-13 TC-14 TC-15 TC-17 TC-18 TC-19 TC-20 TC-23 TC-25 TC-26
fr16-webkit: TC-03 TC-12 TC-13 TC-14 TC-15 TC-17 TC-18 TC-19 TC-20 TC-23 TC-25 TC-26
```

Lập bảng số test pass/fail theo tính năng và trình duyệt.
Không tự suy ra số liệu không có trong output. Lưu vào docs/hw04/run-results.md.
````

- **AI output:**
  - Codex tạo `docs/hw04/run-results.md` với bảng 9 dòng pass/fail theo tính năng × trình duyệt; số liệu khớp output thật (FR-05 3/17, FR-11 15/5, FR-16 8/12 trên cả 3 trình duyệt), không tự thêm số liệu.
  - **Thiếu:** chỉ có bảng, bỏ qua phần tiêu đề report và danh sách test fail đã có trong input. Tôi bổ sung tay: tổng 180 test (78 pass / 102 fail), 9 dòng `Run by: 23120175 | <ISO>` đọc từ từng `index.html` (kèm ảnh trong `report-screenshots/`), danh sách test fail từng lượt, log đầy đủ `run-all-output.txt`.
  - Quyết định sau khi tự review: **Giữ** bảng, bổ sung phần còn thiếu.
  - File: `docs/hw04/ai-outputs/40-run-stats.md`

## #41 — Bổ sung bug report cho lỗi bảo mật và toàn vẹn dữ liệu

- **AI tool:** Claude Code — Claude Opus 5.5
- **Date & time:** 2026-12-09 13:30
- **Prompt:**

```text
Bài phát hiện khoảng 15 nhóm lỗi nhưng chỉ tạo 3 issue, và cả 3 lại là lỗi nhẹ (hai lỗi thiếu hình minh họa empty state). Các lỗi nghiêm trọng hơn vẫn chỉ nằm trong bảng phụ:

FR-05 TC-09: XSS qua dangerouslySetInnerHTML.
FR-05 TC-30: dấu ' làm API trả HTTP 500, tức lỗi cú pháp SQL và dấu hiệu SQL injection.
FR-16 TC-12: user thường import được sản phẩm vì API không kiểm quyền admin.
FR-16 TC-17–20: không validate giá. TC-23: không rollback.
FR-05 TC-28/29: % và _ bị xử lý như wildcard. TC-47–49: từ khóa không được URL-encode.
Nên tạo issue cho ít nhất mỗi lỗi bảo mật hoặc toàn vẹn dữ liệu, mỗi issue kèm screenshot.
```

- **AI output:**
  - Chạy lại 13 test liên quan trên 3 trình duyệt, đọc code SUT để xác định nguyên nhân, viết 7 bug report `BUG-FR05-TC09/TC30/TC28/TC47`, `BUG-FR16-TC12/TC17/TC23` kèm ảnh từng trình duyệt, tạo GitHub Issue #305–#311 và chụp trang issue.
  - **Sửa lỗi trong tài liệu cũ:** TC-49 (`a?b`) không bị lỗi URL-encode (chỉ fail empty state) nên bị loại khỏi BUG-FR05-TC47; định dạng giá trong bảng phụ sửa thành `30.000.000 VND`.
  - XSS được ghi đúng mức: từ khóa chỉ lấy từ ô nhập nên là self-XSS, không nói quá thành reflected XSS.
  - Quyết định sau khi tự review: **Giữ**.
  - File: `docs/hw04/ai-outputs/41-extra-bug-reports.md`

## #42 — Review bài làm theo đề HW04

- **AI tool:** Claude Code — Claude Opus 5.5
- **Date & time:** 2026-12-09 13:33
- **Prompt:**

```text
hãy review giúp tôi bài làm dựa trên yêu cầu sau
https://drive.google.com/file/d/1h0sYjuk7kPHAsInVxOi2UF3B-eSEbr5j/view
```

- **AI output:**
  - Tải và đọc đề HW04 (PDF 8 trang), đối chiếu với nhánh `hw04/toanhuynh` (spec, dữ liệu, config, report, tài liệu, git log, GitHub Issue).
  - Đạt: 3 tính năng Pool A/B/C, 20 test mỗi tính năng, dữ liệu tách JSON/CSV, ≥ 3 kiểu assertion, 9 lượt chạy có "Run by: 23120175 | <ISO>", review report, not-automated, audit log, critique (~290 từ), đúng 8 commit sửa `.spec.ts`, repo public, issue #302–#304 có ảnh.
  - Thiếu: video demo Task 2, video demo Agent Skill, README chưa có bảng tự đánh giá / test summary / link video, chưa có bản PDF, chưa có main report gộp, HTML report bị `.gitignore` nên không có trên GitHub.
  - Nên cải thiện: chỉ 3 issue cho ~15 nhóm lỗi (các lỗi bảo mật chưa có issue — đã làm ở #41), audit log chưa ghi prompt gửi Claude Code, số commit spec vừa đúng ngưỡng 8, cần ghi nguồn expected định dạng giá FR-05; `git-commit-log.txt` thiếu commit mới nhất; commit `setup` xóa `AGENTS.md` và skill `domain-testing-bva`.
  - Không sửa file nào ở bước này.

## #43 — README: test summary và bảng tự đánh giá

- **AI tool:** Claude Code — Claude Opus 5.5
- **Date & time:** 2026-12-09 14:03
- **Prompt:**

```text
cập nhật README thêm bảng tự đánh giá và test summary
```

- **AI output:**
  - Hỏi lại cách điền điểm tự đánh giá; tôi chọn "theo hiện trạng".
  - Thêm mục **Test summary report** vào `docs/hw04/README.md`: 3 tính năng, 60 test tự động hóa, 9 lượt chạy trình duyệt, 180 lần thực thi, 78 pass / 102 fail (0 lỗi script), 10 bug có issue #302–#311 + 9 dòng lỗi khác; bảng pass/fail theo tính năng lấy từ `run-results.md`. Link video demo và video Agent Skill để "chưa có".
  - Thêm **Bảng tự đánh giá** theo mục 15 của đề: Feature A/B/C 25/25/25, Video 0, Agent Skill 5 (chưa có video) → tổng 80.
  - File: `docs/hw04/README.md`

## #44 — Đưa 9 HTML report lên GitHub

- **AI tool:** Claude Code — Claude Opus 5.5
- **Date & time:** 2026-12-09 14:05
- **Prompt:**

```text
sửa lại phần này
HTML report không có trên GitHub. automation/.gitignore đang bỏ qua /reports/, trong khi đề ghi "public GitHub repository link (scripts, data files, and HTML reports)". Nên commit 9 thư mục report (hoặc đưa lên GitHub Pages) và nhớ cho vào file zip.
```

- **AI output:**
  - Kiểm tra `automation/reports/`: 9 thư mục, 76 MB, 477 file, file lớn nhất 4,6 MB (dưới giới hạn 100 MB của GitHub); thời gian ghi `index.html` khớp lượt chạy chính thức trong `run-results.md`, không sinh lại report.
  - Bỏ dòng `/reports/` khỏi `automation/.gitignore` (vẫn bỏ qua `playwright-report/`, `test-results/`), commit 9 report và push.
  - Thêm mục "HTML report (9 lượt)" và dòng trong bảng tài liệu nộp ở `docs/hw04/README.md`, kèm cách xem bằng `npx playwright show-report` vì GitHub không hiển thị trực tiếp report Playwright. Không làm GitHub Pages.
  - File: `automation/.gitignore`, `automation/reports/`, `docs/hw04/README.md`

## #45 — Tạo báo cáo chính (Markdown + PDF)

- **AI tool:** Claude Code — Claude Opus 5.5
- **Date & time:** 2026-12-09 14:07
- **Prompt:**

```text
tạo main report
```

- **AI output:**
  - Tạo `docs/hw04/report.md` gộp báo cáo automation và review / gap analysis: tóm tắt số liệu, 3 tính năng, quy trình P0 + S1–S7, cấu trúc bộ automation, data-driven, bảng kiểu assertion theo tính năng, 60 TC đã tự động hóa, kết quả 9 lượt + tiêu đề `Run by`, 14 điểm AI sai/thiếu (nhóm P/M/F, vì sao, cách sửa), 5 điểm review của AI bỏ sót, điểm AI làm tốt, bài học prompt, bảng 10 bug, test không tự động hóa, Agent Skill, video, tài liệu kèm theo. Số liệu lấy từ `run-results.md`, `ai-review-report.md`, `bug-report.md`, `not-automated.md`, AI Audit Log và file dữ liệu test.
  - Xuất `docs/hw04/report.pdf` (7 trang A4) bằng pandoc → HTML → Chromium; kiểm tra lại hiển thị, sửa tiêu đề bị lặp.
  - Root `.gitignore` bỏ qua `*.pdf` nên thêm riêng `report.pdf` bằng `git add -f`, không đổi quy tắc chung.
  - Mức độ của bug #302–#304 (bug report gốc không ghi) do AI gán: #302, #303 Thấp; #304 Cao — cần tôi xác nhận.
  - Thêm dòng "Báo cáo chính" vào bảng tài liệu nộp trong `docs/hw04/README.md`.
  - File: `docs/hw04/report.md`, `docs/hw04/report.pdf`, `docs/hw04/README.md`
