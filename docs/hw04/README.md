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

## Kết quả 9 lượt chạy

Xem [`run-results.md`](run-results.md).

## Tài liệu nộp

| Mục | File |
|---|---|
| AI Audit Log (mọi prompt, nguyên văn) | [`ai-audit-log.md`](ai-audit-log.md), đầu ra gốc ở [`ai-outputs/`](ai-outputs/) |
| Báo cáo review AI sai/thiếu gì, vì sao | [`ai-review-report.md`](ai-review-report.md) |
| AI Critique (284 từ) | [`ai-critique.md`](ai-critique.md) |
| Bug report + GitHub Issue (#302–#311, 10 bug) | [`bug-report.md`](bug-report.md), [`bugs/`](bugs/) |
| Test case không / chưa tự động hóa | [`not-automated.md`](not-automated.md) |
| Kết quả 9 lượt chạy | [`run-results.md`](run-results.md) |
| Git log | [`git-commit-log.txt`](git-commit-log.txt) |
| Agent Skill | [`.agents/skills/playwright-feature-automation/SKILL.md`](../../.agents/skills/playwright-feature-automation/SKILL.md) |

## Công cụ AI

Codex CLI (gpt-6.2-sol, reasoning medium) sinh code và tài liệu theo từng prompt; Claude Code (Claude Opus 5.5) điều phối: gửi prompt, chạy test thật, review, ghi log, commit. Chi tiết trong AI Audit Log.
