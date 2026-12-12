import { expect, test } from '@playwright/test';
import {
  applyCoupon, attachObservation, cases, checkCoupon, formatMoney, openCart, openCheckout, withCheckoutFixture,
} from '../../support/fr-09.js';

async function checkGuestGate(page, fixture, input, expected, testInfo) {
  await openCart(page, fixture, input.subtotal);
  await expect(page.getByRole('link', { name: 'Đăng nhập', exact: true })).toBeVisible();
  const messages = [];
  page.on('dialog', async (dialog) => {
    messages.push(dialog.message());
    await dialog.dismiss();
  });
  await page.getByRole('button', { name: 'Tiến hành thanh toán', exact: true }).click();
  testInfo.annotations.push({ type: 'fr09-target', description: 'Khách đã bấm tiếp tục từ giỏ có hàng và đúng tổng.' });
  const login = page.getByRole('button', { name: 'Sign In', exact: true });
  const checkout = page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng', exact: true });
  await expect(login.or(checkout)).toBeVisible();
  const observed = {
    referenceCode: input.referenceCode,
    subtotal: input.subtotal,
    path: new URL(page.url()).pathname,
    loginRequired: await login.isVisible(),
    checkoutAvailable: await checkout.isVisible(),
    couponApplied: await page.getByText('Tiết kiệm:', { exact: false }).isVisible(),
    messages,
  };
  await attachObservation(testInfo, 'cua-vao-checkout', observed);
  expect(observed).toMatchObject(expected);
}

async function prepareOrders(browser, baseURL, fixture, input, testInfo) {
  const histories = [fixture.usageCount()];
  expect(histories).toEqual([0]);
  for (let order = 1; order <= input.usageBefore; order++) {
    const orderPage = await browser.newPage({ baseURL });
    try {
      await openCheckout(orderPage, fixture, input.subtotal);
      const result = await applyCoupon(orderPage, input, fixture, testInfo, `phan-hoi-don-nen-${order}`);
      expect(result.accepted, 'Điều kiện đầu: mã áp dụng được ở đơn chuẩn bị').toBe(true);
      expect(result.body.coupon_id).toBe(fixture.coupon.id);
      expect(result.body.discount_amount).toBe(input.priorOrderDiscount);
      expect(result.body.final_amount).toBe(input.priorOrderTotal);
      await expect(orderPage.getByText(/^Tổng thanh toán:/))
        .toHaveText(`Tổng thanh toán: ${await formatMoney(orderPage, input.priorOrderTotal)}`);
      await orderPage.getByRole('button', { name: 'Xác Nhận Thanh Toán', exact: true }).click();
      await expect(orderPage.getByRole('heading', { name: 'Thanh toán thành công!', exact: true })).toBeVisible();
      histories.push(fixture.usageCount());
      expect(histories.at(-1), 'Điều kiện đầu: đơn thành công đã ghi lượt').toBe(order);
      expect(fixture.orders()).toHaveLength(order);
      expect(fixture.orders().at(-1).total).toBe(input.priorOrderTotal);
    } finally { await orderPage.close(); }
  }
  await attachObservation(testInfo, 'lich-su-qua-checkout', { source: 'checkout UI', usage: histories, orders: fixture.orders() });
}

const eligibilityIds = ['B12', 'B13', 'B14', 'B15'];
for (const scenario of cases.filter(({ id }) => eligibilityIds.includes(id))) {
  const { id, title, input, expected, fixture: profile } = scenario;
  test(`${id} — ${title}`, async ({ page, request, browser, baseURL }, testInfo) => {
    await withCheckoutFixture(request, scenario, async (fixture) => {
      if (profile === 'guestCart') {
        await checkGuestGate(page, fixture, input, expected, testInfo);
        return;
      }

      if (profile === 'priorOrders') await prepareOrders(browser, baseURL, fixture, input, testInfo);
      const before = fixture.usageCount();
      expect(before, 'Điều kiện đầu: lịch sử dùng mã đã sẵn sàng').toBe(input.usageBefore);
      await openCheckout(page, fixture, input.subtotal);
      const result = await applyCoupon(page, input, fixture, testInfo);
      await checkCoupon(page, result, expected, testInfo);
      const after = fixture.usageCount();
      const orders = fixture.orders().length;
      await attachObservation(testInfo, 'hau-dieu-kien-luot-dung', { before, after, orders, source: profile });
      expect(after, 'Áp mã ở giỏ chưa thanh toán không làm tăng lượt').toBe(expected.usageAfter ?? before);
      if (profile === 'priorOrders') expect(orders).toBe(input.usageBefore);
    });
  });
}
