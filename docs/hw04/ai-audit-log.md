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
