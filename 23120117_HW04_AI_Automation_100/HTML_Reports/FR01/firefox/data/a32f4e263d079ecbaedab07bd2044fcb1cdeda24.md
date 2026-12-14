# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr01.spec.js >> FR-01 đăng ký tài khoản >> TC-FR01-011 Một chữ thường
- Location: tests\fr01.spec.js:10:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/login$/
Received string:  "http://127.0.0.1:5173/register"
Timeout: 4000ms

Call log:
  - Expect "soft toHaveURL" with timeout 4000ms
    11 × locator resolved to <html lang="en">…</html>
       - unexpected value "http://127.0.0.1:5173/register"

```

```yaml
- banner:
  - link "EShop":
    - /url: /
  - navigation:
    - link "Giỏ hàng":
      - /url: /cart
    - link "Đăng nhập":
      - /url: /login
    - link "Đăng ký":
      - /url: /register
- main:
  - heading "Đăng Ký Tài Khoản" [level=2]
  - text: Mật khẩu quá yếu! Phải dài tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, số và KÝ TỰ ĐẶC BIỆT. Họ Tên
  - textbox [required]: Nguyễn Văn An
  - text: Email
  - textbox [required]: bva008@example.com
  - text: Mật khẩu
  - textbox [required]: ABCDEa12!@$%
  - paragraph: "Yêu cầu: Tối thiểu 8 ký tự, có chữ hoa, chữ thường, số và ký tự đặc biệt."
  - button "Đăng Ký"
  - text: Đã có tài khoản?
  - link "Đăng nhập":
    - /url: /login
- contentinfo: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
```

```
Error: Đăng ký hợp lệ phải được backend chấp nhận

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Test source

```ts
  1  | import fs from 'node:fs';
  2  | import { test, expect } from '@playwright/test';
  3  | 
  4  | const { cases } = JSON.parse(fs.readFileSync(new URL('../data/fr01.json', import.meta.url), 'utf8'));
  5  | const web = 'http://127.0.0.1:5173';
  6  | const api = 'http://127.0.0.1:3000';
  7  | 
  8  | test.describe('FR-01 đăng ký tài khoản', () => {
  9  |   for (const item of cases) {
  10 |     test(`${item.id} ${item.title}`, async ({ page, request }) => {
  11 |       test.info().annotations.push({ type: 'test-case', description: `Test_Cases/F01/${item.id}.md` });
  12 |       if (item.scenario === 'duplicate_email') {
  13 |         const setup = await request.post(`${api}/api/register`, {
  14 |           data: { name: item.name, email: item.email, password: item.password },
  15 |         });
  16 |         expect(setup.ok(), 'Dữ liệu tiền điều kiện phải được tạo').toBeTruthy();
  17 |       }
  18 | 
  19 |       await page.goto(`${web}/register`);
  20 |       const name = page.locator('label:has-text("Họ Tên") + input');
  21 |       const email = page.locator('label:has-text("Email") + input');
  22 |       const password = page.locator('label:has-text("Mật khẩu") + input');
  23 |       await name.fill(item.name);
  24 |       await email.fill(item.email);
  25 |       await password.fill(item.password);
  26 |       const registrationResponses = [];
  27 |       page.on('response', response => {
  28 |         if (response.url().endsWith('/api/register') && response.request().method() === 'POST') {
  29 |           registrationResponses.push(response);
  30 |         }
  31 |       });
  32 |       await page.getByRole('button', { name: 'Đăng Ký' }).click();
  33 | 
  34 |       if (item.scenario.startsWith('missing_')) {
  35 |         const field = item.scenario === 'missing_name' ? name : item.scenario === 'missing_email' ? email : password;
  36 |         expect(await field.evaluate(el => el.validity.valueMissing), 'Trường bắt buộc bị bỏ trống').toBe(true);
  37 |         await expect(page).toHaveURL(/\/register$/);
  38 |       } else if (item.scenario === 'invalid_email') {
  39 |         const nativeInvalid = await email.evaluate(el => el.validity.typeMismatch);
  40 |         const error = await page.locator('.bg-red-100').textContent({ timeout: 500 }).catch(() => '');
  41 |         expect(nativeInvalid || /email/i.test(error ?? ''), 'Phải từ chối do email sai định dạng').toBe(true);
  42 |         await expect(page).toHaveURL(/\/register$/);
  43 |       } else if (item.scenario === 'duplicate_email') {
  44 |         expect.soft(registrationResponses.length, 'Phải thử đăng ký bằng email trùng trước khi đánh giá phản hồi').toBe(1);
  45 |         await expect(page.locator('.bg-red-100')).toContainText(/email|unique|tồn tại/i);
  46 |         await expect(page).toHaveURL(/\/register$/);
  47 |       } else if (item.scenario === 'invalid_password') {
  48 |         await expect(page.locator('.bg-red-100')).toContainText(/mật khẩu/i);
  49 |         expect(registrationResponses).toHaveLength(0);
  50 |         await expect(page).toHaveURL(/\/register$/);
  51 |       } else if (item.scenario === 'valid_password') {
  52 |         await expect.soft(page).toHaveURL(/\/login$/);
> 53 |         expect.soft(registrationResponses.some(response => response.ok()), 'Đăng ký hợp lệ phải được backend chấp nhận').toBe(true);
     |                                                                                                                          ^ Error: Đăng ký hợp lệ phải được backend chấp nhận
  54 |       } else {
  55 |         throw new Error(`Unknown scenario: ${item.scenario}`);
  56 |       }
  57 |     });
  58 |   }
  59 | });
  60 | 
```