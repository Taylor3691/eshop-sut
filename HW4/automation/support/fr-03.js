import { randomUUID } from 'node:crypto';
import { expect, test as base } from '@playwright/test';
import design from '../data/fr-03.json' with { type: 'json' };
import { openFixtureDatabase, verifyFixtureBackend } from '../smoke/fixture-database.js';

const api = 'http://localhost:3000/api';

export const cases = design.cases.filter(({ selection, readiness }) =>
  selection === 'primary' && readiness === 'projected',
);

export const test = base.extend({
  createDemoAccount: async ({ request }, use) => {
    let account;
    let db;
    try {
      await use(async () => {
        db = openFixtureDatabase();
        await verifyFixtureBackend(db, request, api);

        const id = randomUUID();
        const email = `s04-${id}@example.test`;
        const password = `S04!${id}`;
        const { lastInsertRowid } = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)')
          .run('S04 - Tài khoản kiểm thử', email, password);
        account = { id: lastInsertRowid, email, password };
        return account;
      });
    } finally {
      if (db) {
        try {
          if (account) db.prepare('DELETE FROM users WHERE id = ? AND email = ?').run(account.id, account.email);
        } finally {
          db.close();
        }
      }
    }
  },
});

export const requestOtpUrl = `${api}/forgot-password`;
export const resetPasswordUrl = `${api}/reset-password`;

export async function openRequestForm(page) {
  await page.goto('/login');
  await page.getByRole('link', { name: 'Quên mật khẩu?', exact: true }).click();
  const form = page.locator('form').filter({ has: page.getByRole('button', { name: 'Lấy mã OTP', exact: true }) });
  await expect(form, 'Điều kiện đầu chưa đạt: form yêu cầu OTP chưa hiện').toBeVisible();
  return form;
}

export function formInput(form, name) {
  const label = form.locator('label').filter({ hasText: name });
  return form.getByLabel(name).or(label.locator('..').locator('input'));
}

export function otpNotice(page) {
  return page.getByText(/^Mã OTP của bạn là:/);
}

export function observeDialogs(page) {
  const messages = [];
  page.on('dialog', async (dialog) => {
    messages.push(dialog.message());
    await dialog.dismiss();
  });
  return messages;
}

export function reachTarget(testInfo, description) {
  testInfo.annotations.push({ type: 'fr03-target', description });
}

export async function observeSubmission(page, form, field, value, endpoint, button) {
  await field.fill(value);
  await form.evaluate((element) => {
    window.hw04ObservedSubmit = false;
    element.addEventListener('submit', () => { window.hw04ObservedSubmit = true; }, { once: true });
  });
  const requests = [];
  const observe = (request) => {
    if (request.url() === endpoint && request.method() === 'POST') requests.push(request.url());
  };
  page.on('request', observe);
  try {
    await button.click();
    const submitted = await page.evaluate(() => window.hw04ObservedSubmit === true);
    return { submitted, requestSent: requests.length > 0 };
  } finally {
    page.off('request', observe);
  }
}
