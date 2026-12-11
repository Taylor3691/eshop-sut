import fs from 'node:fs';
import { test, expect } from '@playwright/test';

const { cases } = JSON.parse(fs.readFileSync(new URL('../data/fr01.json', import.meta.url), 'utf8'));
const web = 'http://127.0.0.1:5173';
const api = 'http://127.0.0.1:3000';

test.describe('FR-01 đăng ký tài khoản', () => {
  for (const item of cases) {
    test(`${item.id} ${item.title}`, async ({ page, request }) => {
      test.info().annotations.push({ type: 'test-case', description: `Test_Cases/F01/${item.id}.md` });
      if (item.scenario === 'duplicate_email') {
        const setup = await request.post(`${api}/api/register`, {
          data: { name: item.name, email: item.email, password: item.password },
        });
        expect(setup.ok(), 'Dữ liệu tiền điều kiện phải được tạo').toBeTruthy();
      }

      await page.goto(`${web}/register`);
      const name = page.locator('label:has-text("Họ Tên") + input');
      const email = page.locator('label:has-text("Email") + input');
      const password = page.locator('label:has-text("Mật khẩu") + input');
      await name.fill(item.name);
      await email.fill(item.email);
      await password.fill(item.password);
      const registrationResponses = [];
      page.on('response', response => {
        if (response.url().endsWith('/api/register') && response.request().method() === 'POST') {
          registrationResponses.push(response);
        }
      });
      await page.getByRole('button', { name: 'Đăng Ký' }).click();

      if (item.scenario.startsWith('missing_')) {
        const field = item.scenario === 'missing_name' ? name : item.scenario === 'missing_email' ? email : password;
        expect(await field.evaluate(el => el.validity.valueMissing), 'Trường bắt buộc bị bỏ trống').toBe(true);
        await expect(page).toHaveURL(/\/register$/);
      } else if (item.scenario === 'invalid_email') {
        const nativeInvalid = await email.evaluate(el => el.validity.typeMismatch);
        const error = await page.locator('.bg-red-100').textContent({ timeout: 500 }).catch(() => '');
        expect(nativeInvalid || /email/i.test(error ?? ''), 'Phải từ chối do email sai định dạng').toBe(true);
        await expect(page).toHaveURL(/\/register$/);
      } else if (item.scenario === 'duplicate_email') {
        expect.soft(registrationResponses.length, 'Phải thử đăng ký bằng email trùng trước khi đánh giá phản hồi').toBe(1);
        await expect(page.locator('.bg-red-100')).toContainText(/email|unique|tồn tại/i);
        await expect(page).toHaveURL(/\/register$/);
      } else if (item.scenario === 'invalid_password') {
        await expect(page.locator('.bg-red-100')).toContainText(/mật khẩu/i);
        expect(registrationResponses).toHaveLength(0);
        await expect(page).toHaveURL(/\/register$/);
      } else if (item.scenario === 'valid_password') {
        await expect.soft(page).toHaveURL(/\/login$/);
        expect.soft(registrationResponses.some(response => response.ok()), 'Đăng ký hợp lệ phải được backend chấp nhận').toBe(true);
      } else {
        throw new Error(`Unknown scenario: ${item.scenario}`);
      }
    });
  }
});
