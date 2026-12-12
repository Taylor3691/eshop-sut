import { expect } from '@playwright/test';
import { cases, formInput, openRequestForm, reachTarget, test } from '../../support/fr-03.js';

const emailLabel = /^Nhập Email của bạn\s*\*?$/;
const resetName = 'Đặt lại mật khẩu';
const fieldLabels = {
  passwordConfirmation: /^Xác nhận mật khẩu mới\s*\*?$/i,
  newPassword: /^Mật khẩu mới\s*\*?$/i,
};

async function openResetForm(page, email) {
  const requestForm = await openRequestForm(page);
  await formInput(requestForm, emailLabel).fill(email);
  await requestForm.getByRole('button', { name: 'Lấy mã OTP', exact: true }).click();
  const form = page.locator('form').filter({ has: page.getByRole('button', { name: resetName, exact: true }) });
  await expect(form, 'Điều kiện đầu chưa đạt: form đặt lại mật khẩu chưa hiện').toBeVisible();
  return form;
}

async function checkPasswordInput({ form, testInfo, input, expected }) {
  const field = formInput(form, fieldLabels[input.field]);
  reachTarget(testInfo, 'Form bước 2 đã tải để kiểm ô mật khẩu được chỉ định.');
  await expect(field).toBeVisible({ visible: expected.visible });
  await expect(field).toHaveAttribute('type', expected.type);
}

const resetChecks = {
  A19: checkPasswordInput,
  A23: checkPasswordInput,
};

for (const { id, title, input, expected } of cases.filter(({ id }) => Object.hasOwn(resetChecks, id))) {
  test(`${id} — ${title}`, async ({ page, createDemoAccount }, testInfo) => {
    const account = await createDemoAccount();
    const form = await openResetForm(page, account.email);
    await resetChecks[id]({ page, form, account, testInfo, input, expected });
  });
}
