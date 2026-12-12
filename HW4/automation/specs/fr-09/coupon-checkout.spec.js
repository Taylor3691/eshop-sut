import { test } from '@playwright/test';
import { applyCoupon, checkCoupon, checkoutCases, openCheckout, withCheckoutFixture } from '../../support/fr-09.js';

for (const scenario of checkoutCases) {
  const { id, title, input, expected } = scenario;
  test(`${id} — ${title}`, async ({ page, request }, testInfo) => {
    await withCheckoutFixture(request, scenario, async (fixture) => {
      await openCheckout(page, fixture, input.subtotal);
      const result = await applyCoupon(page, input, fixture, testInfo);
      await checkCoupon(page, result, expected, testInfo);
    });
  });
}
