import { randomUUID } from 'node:crypto';
import { expect, test as base } from '@playwright/test';
import design from '../data/fr-03.json' with { type: 'json' };
import { openFixtureDatabase, verifyFixtureBackend } from '../smoke/fixture-database.js';

const api = 'http://localhost:3000/api';

export const cases = design.cases.filter(({ selection, readiness }) =>
  selection === 'primary' && readiness === 'projected',
);

export const test = base.extend({
  page: async ({ page }, use) => {
    await use(page);
    if (page.isClosed() || new URL(page.url()).pathname !== '/forgot-password') return;

    // Che thông tin sau assertion, trước khi Playwright chụp trạng thái trang lúc kết thúc.
    await otpNotice(page).evaluateAll((notices) => {
      for (const notice of notices) notice.textContent = 'Mã OTP của bạn là: [đã che]';
    });
    const resetFields = formInput(page.locator('form'), /^(?:Mã OTP|(?:Xác nhận )?Mật khẩu mới)/i);
    await resetFields.evaluateAll((fields) => {
      for (const field of fields) {
        if (field.value) field.value = '[đã che]';
      }
    });
  },
  accountFixture: async ({ request }, use) => {
    let account;
    let db;
    const getDatabase = async () => {
      if (!db) {
        db = openFixtureDatabase();
        await verifyFixtureBackend(db, request, api);
      }
      return db;
    };
    try {
      await use({
        async createDemoAccount() {
          if (account) throw new Error('Mỗi ca FR-03 chỉ tạo một tài khoản demo.');
          const database = await getDatabase();
          const id = randomUUID();
          const email = `s04-${id}@example.test`;
          const { lastInsertRowid } = database.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)')
            .run('S04 - Tài khoản kiểm thử', email, `S04!${id}`);
          account = { id: lastInsertRowid, email };
          return account;
        },
        async verifyUnknownEmail(email) {
          const database = await getDatabase();
          expect(database.prepare('SELECT id FROM users WHERE email = ?').get(email),
            'Điều kiện đầu chưa đạt: email thử đã có tài khoản').toBeUndefined();
        },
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
export const emailLabel = /^\*?\s*Nhập Email của bạn\s*\*?$/;
export const requestButtonName = 'Lấy mã OTP';

export async function openRequestForm(page) {
  await page.goto('/login');
  await page.getByRole('link', { name: 'Quên mật khẩu?', exact: true }).click();
  const form = page.locator('form').filter({ has: page.getByRole('button', { name: requestButtonName, exact: true }) });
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

export async function observeSubmission(page, field, value, endpoint, button) {
  await field.fill(value);
  const invalidCompanions = await field.evaluate((element) => {
    const form = element.form;
    if (!form) throw new Error('Không tìm thấy form của trường đang kiểm.');
    const observation = { submitted: false, targetInvalid: false };
    window.hw04ObservedSubmit = observation;
    form.addEventListener('submit', () => { observation.submitted = true; }, { once: true });
    element.addEventListener('invalid', () => { observation.targetInvalid = true; }, { once: true });
    return [...form.elements].filter((control) => control !== element && control.willValidate && !control.validity.valid).length;
  });
  expect(invalidCompanions, 'Điều kiện đầu chưa đạt: trường khác đang không hợp lệ').toBe(0);
  let requestSent = false;
  const observe = (request) => {
    if (request.url() === endpoint && request.method() === 'POST') requestSent = true;
  };
  page.on('request', observe);
  try {
    await button.click();
    const events = await page.evaluate(() => window.hw04ObservedSubmit);
    expect(events, 'Cần quan sát sự kiện form sau khi bấm nút').toBeDefined();
    return { ...events, requestSent };
  } finally {
    page.off('request', observe);
  }
}
