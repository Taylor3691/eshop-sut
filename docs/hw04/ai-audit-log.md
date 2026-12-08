# AI Audit Log – HW04

**Tuyên bố:** I use AI tools for the following tasks.

| AI tool | Model | Dùng cho |
|---|---|---|
| Codex CLI (`codex exec`) | gpt-6.2-sol, reasoning effort medium | Sinh code Playwright (config, helper, Page Object, spec), file dữ liệu test, phân loại lỗi, review spec, viết bug report, tổng hợp số liệu, viết SKILL.md |
| Claude Code | Claude Opus 5.5 | Điều phối: gửi prompt theo `docs/hw04-plan.md` cho Codex, chạy test, review đầu ra, ghi log này, commit |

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
  - Thiếu: `baseURL`, `screenshot`/`trace` khi fail (cần cho bug report) — sẽ bổ sung ở bước sau. Codex không cài được Firefox/WebKit vì sandbox; người điều phối tự chạy `npx playwright install`.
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
  - Codex không chạy được trình duyệt trong sandbox nên chưa xác minh bản UI. Người điều phối tự chạy smoke test tạm (không commit) trên 3 trình duyệt: 9/9 pass.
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
