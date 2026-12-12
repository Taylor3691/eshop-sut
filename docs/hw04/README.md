# HW04 — Automation Testing (AI-first) — 23120175

Nhánh: `hw04/toanhuynh`. Kế hoạch: [`docs/hw04-plan.md`](../hw04-plan.md). Test case gốc (HW02): `docs/fr-05`, `docs/fr-11`, `docs/fr-16`.

## Phạm vi

| Pool | Tính năng | Ứng dụng | Spec | Dữ liệu | Số test |
|---|---|---|---|---|---|
| A | FR-05 Tìm kiếm sản phẩm | Web `:5173` | `automation/tests/fr05-search.spec.ts` | `automation/data/fr05-search.json` | 20 |
| B | FR-11 Lịch sử đơn hàng | Web `:5173/profile` | `automation/tests/fr11-order-history.spec.ts` | `automation/data/fr11-orders.json` | 20 |
| C | FR-16 Import CSV | Admin `:5174` | `automation/tests/fr16-csv-import.spec.ts` | `automation/data/fr16-cases.json` + `automation/data/fr16-csv/` | 20 |

## Cấu trúc `automation/`

```
automation/
├── playwright.config.ts   # 3 project chromium/firefox/webkit, workers=1, timezone Asia/Ho_Chi_Minh, locale vi-VN,
│                          # title report "Run by: 23120175 | <ISO time>", screenshot + trace khi fail
├── fixtures.ts            # auto fixture: reset DB (5 sản phẩm seed, orders rỗng) trước mỗi test
├── helpers/db.ts          # resetDb / resetOrders / readProducts — DELETE + INSERT trong transaction, không chép đè file
├── helpers/auth.ts        # đăng nhập user/admin qua UI và qua API (JWT)
├── pages/                 # HomePage, ProfilePage, AdminProductsPage
├── data/                  # dữ liệu test + expected (JSON, CSV)
├── tests/                 # 3 spec data-driven
└── run-all.sh             # 3 tính năng × 3 trình duyệt = 9 lượt → reports/<tính năng>-<trình duyệt>/
```

Kiểu assertion dùng ở mỗi tính năng: nội dung UI (`toHaveText`, `toContainText`, `toHaveCount`, `toBeVisible`, `toHaveAttribute`), status/payload API (`response.status()`, `request.fetch`), trạng thái DB (`readProducts`), và `expect.soft` để gom nhiều lỗi trong một test.

## Cách chạy

```bash
# 1. Chạy hệ thống (3 terminal)
cd backend && npm install && node server.js
cd frontend-web && npm install && npx vite --port 5173
cd frontend-admin && npm install && npx vite --port 5174

# 2. Cài và chạy test
cd automation && npm install && npx playwright install
npm run typecheck
./run-all.sh                 # 9 lượt, report tại automation/reports/
npx playwright show-report reports/fr05-chromium
```

## Test summary report

| Chỉ số | Giá trị |
|---|---|
| Số tính năng | 3 (FR-05, FR-11, FR-16) |
| Số test case tự động hóa | 60 (mỗi tính năng 20) |
| Số lượt chạy trình duyệt | 9 (3 tính năng × Chromium, Firefox, WebKit) |
| Số lần thực thi test | 180 (60 test × 3 trình duyệt) |
| Pass | 78 |
| Fail | 102 (đều do lỗi ứng dụng, 0 lỗi script) |
| Số bug | 10 bug có bug report và GitHub Issue (#302–#311); thêm 9 dòng lỗi khác ghi trong [`bug-report.md`](bug-report.md) |
| Video demo Task 2 | [FR-11 — Lịch sử đơn hàng trên YouTube](https://youtu.be/NnZEQVWoCaM) (13 phút 49 giây) |
| Video demo Agent Skill | [FR-06 — Xem chi tiết sản phẩm trên YouTube](https://youtu.be/j8AtrG840C4) (13 phút 41 giây) |

Kết quả theo tính năng (giống nhau trên cả 3 trình duyệt):

| Tính năng | Test | Pass / lượt | Fail / lượt | Pass (3 lượt) | Fail (3 lượt) |
|---|---:|---:|---:|---:|---:|
| FR-05 Tìm kiếm sản phẩm | 20 | 3 | 17 | 9 | 51 |
| FR-11 Lịch sử đơn hàng | 20 | 15 | 5 | 45 | 15 |
| FR-16 Import CSV | 20 | 8 | 12 | 24 | 36 |
| **Tổng** | **60** | **26** | **34** | **78** | **102** |

Chi tiết từng lượt, tiêu đề report `Run by: 23120175 | <ISO>` và danh sách test fail: [`run-results.md`](run-results.md).

## HTML report (9 lượt)

9 Playwright HTML report của lượt chạy chính thức (2026-12-08 17:34–17:48 UTC) được commit trong [`automation/reports/`](../../automation/reports/), mỗi thư mục một lượt: `fr05-chromium`, `fr05-firefox`, `fr05-webkit`, `fr11-chromium`, `fr11-firefox`, `fr11-webkit`, `fr16-chromium`, `fr16-firefox`, `fr16-webkit`. Mỗi report có tiêu đề `Run by: 23120175 | <ISO timestamp>`, ảnh chụp lỗi và trace của test fail. Ảnh tiêu đề từng report: [`report-screenshots/`](report-screenshots/).

GitHub không hiển thị trực tiếp HTML report của Playwright (report tải dữ liệu bằng JavaScript). Để xem:

```bash
git clone -b hw04/toanhuynh https://github.com/Taylor3691/eshop-sut.git
cd eshop-sut/automation && npm install
npx playwright show-report reports/fr16-webkit   # đổi tên thư mục để xem lượt khác
```

## Bảng tự đánh giá

| No. | Criteria | Grade | Self-Assessed Grade |
|---|---|---:|---:|
| 1 | Task 1 – Feature A (FR-05) | 25 | 25 |
| 1 | Task 1 – Feature B (FR-11) | 25 | 25 |
| 1 | Task 1 – Feature C (FR-16) | 25 | 25 |
| 2 | Task 2 — Demo video | 15 | 15 |
| 3 | Agent Skills | 10 | 10 |
| | **Total** | **100** | **100** |

## Tài liệu nộp

| Mục | File |
|---|---|
| **Báo cáo chính** (automation report + review / gap analysis) | [`report.md`](report.md), [`report.pdf`](report.pdf) |
| AI Audit Log (mọi prompt, nguyên văn) | [`ai-audit-log.md`](ai-audit-log.md), [`ai-audit-log.pdf`](ai-audit-log.pdf), đầu ra gốc ở [`ai-outputs/`](ai-outputs/) |
| Báo cáo review AI sai/thiếu gì, vì sao | [`ai-review-report.md`](ai-review-report.md) |
| AI Critique (284 từ) | [`ai-critique.md`](ai-critique.md), [`ai-critique.pdf`](ai-critique.pdf) |
| Bug report + GitHub Issue (#302–#311, 10 bug) | [`bug-report.md`](bug-report.md), [`bugs/`](bugs/) |
| Test case không / chưa tự động hóa | [`not-automated.md`](not-automated.md) |
| Kết quả 9 lượt chạy | [`run-results.md`](run-results.md) |
| 9 HTML report (Playwright) | [`automation/reports/`](../../automation/reports/) |
| Git log | [`git-commit-log.txt`](git-commit-log.txt) |
| Agent Skill | [`.agents/skills/playwright-feature-automation/SKILL.md`](../../.agents/skills/playwright-feature-automation/SKILL.md) |

## Công cụ AI

Codex CLI (gpt-6.2-sol, reasoning medium) sinh code và tài liệu theo từng prompt; Claude Code (Claude Opus 5.5) review bài theo đề và bổ sung bug report (#41, #42). Chi tiết trong AI Audit Log.
