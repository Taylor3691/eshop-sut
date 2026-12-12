import { test } from '@playwright/test';
import { applyCoupon, cases, checkCoupon, openCheckout, withCheckoutFixture } from '../../support/fr-09.js';

const checkoutCaseIds = ['B01', 'B02', 'B03', 'B04', 'B05', 'B06', 'B07', 'B08', 'B09', 'B10', 'B11'];

for (const scenario of cases.filter(({ id }) => checkoutCaseIds.includes(id))) {
  const { id, title, input, expected } = scenario;
  test(`${id} — ${title}`, async ({ page, request }, testInfo) => {
    await withCheckoutFixture(request, scenario, async (fixture) => {
      await openCheckout(page, fixture, input.subtotal);
      const result = await applyCoupon(page, input, fixture, testInfo);
      await checkCoupon(page, result, expected, testInfo);
    });
  });
}
