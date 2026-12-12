import { expect } from '@playwright/test';
import {
  cases, emailLabel, formInput, observeDialogs, observeSubmission, openRequestForm, otpNotice, reachTarget,
  requestButtonName, requestOtpUrl, test,
} from '../../support/fr-03.js';

const resetName = 'Đặt lại mật khẩu';

async function submitRegisteredEmail(form, email) {
  await formInput(form, emailLabel).fill(email);
  await form.getByRole('button', { name: requestButtonName, exact: true }).click();
}

async function checkEmailValidation({ page, form, testInfo, input, expected }) {
  const field = formInput(form, emailLabel);
  const dialogs = observeDialogs(page);
  const submit = form.getByRole('button', { name: requestButtonName, exact: true });
  const observation = await observeSubmission(page, field, input.email, requestOtpUrl, submit);
  const validity = await field.evaluate((element) => ({
    valueMissing: element.validity.valueMissing,
    typeMismatch: element.validity.typeMismatch,
  }));
  reachTarget(testInfo, 'Đã thử submit và đọc validity của trường email.');
  if (expected.emailType) {
    await expect.soft(field).toHaveAttribute('type', expected.emailType);
    expect.soft(validity.typeMismatch).toBe(expected.typeMismatch);
  } else {
    expect.soft(validity.valueMissing).toBe(expected.valueMissing);
  }
  expect.soft(observation.targetInvalid, 'Ô email phải phát sự kiện invalid').toBe(true);
  expect.soft(observation.submitted, 'Trường email không hợp lệ phải chặn submit').toBe(false);
  expect.soft(observation.requestSent).toBe(expected.requestSent);
  await expect(submit).toBeVisible();
  // Dialog lỗi được đóng để quan sát trạng thái form sau thao tác.
  if (!observation.submitted) expect(dialogs).toHaveLength(0);
}

const requestChecks = {
  async A01({ page, form, accountFixture, testInfo, expected }) {
    const { email } = await accountFixture.createDemoAccount();
    await submitRegisteredEmail(form, email);
    await expect(page.getByRole('button', { name: resetName, exact: true })).toBeVisible();
    reachTarget(testInfo, 'Đã tới bước 2 để kiểm thông báo và định dạng OTP.');
    const notice = otpNotice(page);
    await expect(notice).toBeVisible({ visible: expected.messageVisible });
    const value = (await notice.textContent()).split(':').at(-1).trim();
    expect(new RegExp(expected.otpFormat).test(value), `OTP phải có 6 chữ số. Độ dài quan sát: ${value.length}.`).toBe(true);
  },

  async A02({ page, form, accountFixture, testInfo, input, expected }) {
    await accountFixture.verifyUnknownEmail(input.email);
    const dialogs = observeDialogs(page);
    const rejection = /user not found|(?:email|tài khoản|người dùng).*(?:chưa đăng ký|không tồn tại)|không tìm thấy.*(?:email|tài khoản|người dùng)/i;
    const inlineError = form.locator('..').getByText(rejection).filter({ visible: true });
    await expect(inlineError).toHaveCount(0);
    await formInput(form, emailLabel).fill(input.email);
    const [response] = await Promise.all([
      page.waitForResponse((response) => response.url() === requestOtpUrl && response.request().method() === 'POST'),
      form.getByRole('button', { name: requestButtonName, exact: true }).click(),
    ]);
    reachTarget(testInfo, 'Form đã gửi email thử hợp lệ về cú pháp và nhận phản hồi.');
    expect([400, 404]).toContain(response.status());
    await expect.poll(async () => dialogs.some((message) => rejection.test(message)) || await inlineError.first().isVisible(),
      { message: 'Cần thấy phản hồi về email chưa đăng ký' })
      .toBe(expected.errorVisible);
    await expect(otpNotice(page)).toBeVisible({ visible: expected.otpIssued });
    await expect(form.getByRole('button', { name: requestButtonName, exact: true })).toBeVisible();
  },

  A03: checkEmailValidation,

  async A04({ page, form, testInfo, expected }) {
    const section = form.locator('..');
    const control = section.getByRole('link', { name: 'Quay lại đăng nhập', exact: true })
      .or(section.getByRole('button', { name: 'Quay lại đăng nhập', exact: true }));
    reachTarget(testInfo, 'Form bước 1 đã tải để kiểm điều khiển quay lại.');
    await expect(control).toBeVisible({ visible: expected.controlVisible });
    await control.click();
    await expect(page).toHaveURL((url) => url.pathname === expected.path);
  },

  async A05({ page, form, accountFixture, testInfo, expected }) {
    const { email } = await accountFixture.createDemoAccount();
    const [first, second] = expected.indicatorSteps;
    const indicator = (step) => page.getByText(new RegExp(`Bước\\s+${step}\\s*(?:/|trên)\\s*${expected.totalSteps}`, 'i'));
    await expect.soft(indicator(first), 'Chỉ báo ở bước 1').toBeVisible();
    await submitRegisteredEmail(form, email);
    await expect(page.getByRole('button', { name: resetName, exact: true })).toBeVisible();
    reachTarget(testInfo, 'Đã quan sát được hai trạng thái để kiểm chỉ báo của từng bước.');
    await expect.poll(() => indicator(second).isVisible(), { message: 'Chỉ báo ở bước 2' }).toBe(true);
  },

  A18: checkEmailValidation,

  async A24({ form, testInfo, expected }) {
    const label = form.locator('label').filter({ hasText: emailLabel });
    await expect(label, 'Điều kiện đầu chưa đạt: không tìm thấy nhãn email').toBeVisible();
    reachTarget(testInfo, 'Đã tới nhãn email để kiểm dấu bắt buộc.');
    const marker = label.locator('..').getByText(expected.visibleRequiredMarker, { exact: true }).filter({ visible: true });
    const renderedMarker = async () => (await label.innerText()).includes(expected.visibleRequiredMarker) || await marker.count() > 0;
    await expect.poll(renderedMarker, { message: 'Dấu bắt buộc phải hiển thị cạnh nhãn email' })
      .toBe(expected.markerAdjacentToEmailLabel);
  },
};

for (const { id, title, input, expected } of cases.filter(({ id }) => Object.hasOwn(requestChecks, id))) {
  test(`${id} — ${title}`, async ({ page, accountFixture }, testInfo) => {
    const form = await openRequestForm(page);
    await requestChecks[id]({ page, form, accountFixture, testInfo, input, expected });
  });
}
