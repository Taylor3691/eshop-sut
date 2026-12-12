import { expect } from '@playwright/test';
import {
  cases, emailLabel, formInput, observeDialogs, observeSubmission, openRequestForm, otpNotice, reachTarget,
  requestButtonName, resetPasswordUrl, test,
} from '../../support/fr-03.js';

const resetName = 'Đặt lại mật khẩu';
const fieldLabels = {
  otp: /^Mã OTP(?:\s*\([^)]*\))?\s*\*?$/i,
  passwordConfirmation: /^Xác nhận mật khẩu mới\s*\*?$/i,
  newPassword: /^Mật khẩu mới\s*\*?$/i,
};

async function openResetForm(page, email) {
  const requestForm = await openRequestForm(page);
  await formInput(requestForm, emailLabel).fill(email);
  await requestForm.getByRole('button', { name: requestButtonName, exact: true }).click();
  const form = page.locator('form').filter({ has: page.getByRole('button', { name: resetName, exact: true }) });
  await expect(form, 'Điều kiện đầu chưa đạt: form đặt lại mật khẩu chưa hiện').toBeVisible();
  return form;
}

async function checkPasswordInput({ form, testInfo, input, expected }) {
  const field = formInput(form, fieldLabels[input.field]);
  reachTarget(testInfo, 'Form bước 2 đã tải để kiểm ô mật khẩu được chỉ định.');
  await expect.poll(() => field.isVisible(), { message: 'Ô mật khẩu được chỉ định phải hiển thị' }).toBe(expected.visible);
  await expect.poll(() => field.getAttribute('type'), { message: 'Kiểu ô mật khẩu được chỉ định' }).toBe(expected.type);
}

async function fillCompanionFields(page, form, input) {
  if (input.otpRef === 'issued') {
    const notice = otpNotice(page);
    await expect(notice, 'Điều kiện đầu chưa đạt: chưa thấy mã demo của tài khoản thử').toBeVisible();
    const code = (await notice.textContent()).split(':').at(-1).trim();
    if (!code) throw new Error('Điều kiện đầu chưa đạt: thông báo không chứa mã demo.');
    await formInput(form, fieldLabels.otp).fill(code);
  }
  const confirmation = formInput(form, fieldLabels.passwordConfirmation);
  const confirmationValue = input.confirmationRef === 'sameValueIfPresent' ? input.newPassword : input.confirmationValue;
  if (confirmationValue && await confirmation.isVisible()) {
    await confirmation.fill(confirmationValue);
  }
}

async function checkRequiredField({ page, form, testInfo, input, expected }) {
  observeDialogs(page);
  await fillCompanionFields(page, form, input);
  if (input.newPassword) await formInput(form, fieldLabels.newPassword).fill(input.newPassword);

  const field = formInput(form, fieldLabels[input.blankField]);
  const submit = form.getByRole('button', { name: resetName, exact: true });
  const observation = await observeSubmission(page, field, input.blankValue, resetPasswordUrl, submit);
  const valueMissing = await field.evaluate((element) => element.validity.valueMissing);
  reachTarget(testInfo, 'Đã thử gửi form và đọc validity của trường để trống.');
  expect.soft(valueMissing).toBe(expected.valueMissing);
  expect.soft(observation.targetInvalid, 'Chính trường để trống phải phát sự kiện invalid').toBe(true);
  expect.soft(observation.submitted, 'Trường bắt buộc để trống phải chặn submit').toBe(false);
  expect.soft(observation.requestSent).toBe(expected.requestSent);
  await expect(submit).toBeVisible();
}

async function checkPasswordErrorPlacement({ page, form, testInfo, input, expected }) {
  const dialogs = observeDialogs(page);
  await fillCompanionFields(page, form, input);

  const field = formInput(form, fieldLabels.newPassword);
  const submit = form.getByRole('button', { name: resetName, exact: true });
  const passwordError = /mật khẩu.*(?:yếu|không hợp lệ|không đạt)/i;
  const inlineError = form.getByText(passwordError).filter({ visible: true });
  await expect(inlineError).not.toBeVisible();
  const observed = await observeSubmission(page, field, input.newPassword, resetPasswordUrl, submit);
  expect(observed.submitted || observed.targetInvalid,
    'Điều kiện đầu chưa đạt: form chưa xử lý trường mật khẩu thử').toBe(true);
  reachTarget(testInfo, 'Đã kích hoạt kiểm tra mật khẩu để quan sát vị trí thông báo.');

  await expect.poll(async () => dialogs.some((message) => passwordError.test(message)) || await inlineError.isVisible(),
    { message: 'Form cần phản hồi về mật khẩu không đạt yêu cầu' }).toBe(true);
  await expect.poll(() => inlineError.isVisible(), { message: 'Lỗi mật khẩu phải hiện trên form' })
    .toBe(expected.passwordErrorInForm);

  const [errorBox, submitBox] = await Promise.all([inlineError.boundingBox(), submit.boundingBox()]);
  const isAbove = Boolean(errorBox && submitBox && errorBox.y + errorBox.height <= submitBox.y);
  expect(isAbove, 'Thông báo lỗi phải nằm phía trên nút đặt lại').toBe(expected.passwordErrorAboveSubmit);
}

const resetChecks = {
  A19: checkPasswordInput,
  A20: checkRequiredField,
  A21: checkRequiredField,
  A23: checkPasswordInput,
  A25: checkPasswordErrorPlacement,
};

for (const { id, title, input, expected } of cases.filter(({ id }) => Object.hasOwn(resetChecks, id))) {
  test(`${id} — ${title}`, async ({ page, accountFixture }, testInfo) => {
    const account = await accountFixture.createDemoAccount();
    const form = await openResetForm(page, account.email);
    await resetChecks[id]({ page, form, testInfo, input, expected });
  });
}
