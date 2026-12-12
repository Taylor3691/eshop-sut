import { test } from '@playwright/test';
import { applyCoupon, cases, checkAcceptedCoupon, openCheckout, withCheckoutFixture } from '../../support/fr-09.js';

for (const { id, title, input, expected } of cases.filter(({ id }) => ['B01', 'B02'].includes(id))) {
  test(`${id} — ${title}`, async ({ page, request }, testInfo) => {
    await withCheckoutFixture(request, input, async (fixture) => {
      await openCheckout(page, fixture, input.subtotal);
      const result = await applyCoupon(page, input, fixture, testInfo);
      await checkAcceptedCoupon(page, result, expected);
    });
  });
}
