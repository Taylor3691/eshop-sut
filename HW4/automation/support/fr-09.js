import { randomUUID } from 'node:crypto';
import { expect } from '@playwright/test';
import design from '../data/fr-09.json' with { type: 'json' };
import { insertFixtureProduct, openFixtureDatabase, verifyFixtureBackend } from '../smoke/fixture-database.js';

const api = 'http://localhost:3000/api';
export const cases = design.cases.filter(({ selection }) => selection === 'primary');

export async function withCheckoutFixture(request, input, run) {
  const db = openFixtureDatabase();
  let product;
  let account;
  try {
    await verifyFixtureBackend(db, request, api);
    const suffix = randomUUID();
    const category = db.prepare('SELECT id FROM categories ORDER BY id LIMIT 1').get();
    const name = `S05 - Sản phẩm ${suffix}`;
    product = { id: insertFixtureProduct(db, name, input.subtotal, category.id), name };

    const email = `s05-${suffix}@example.test`;
    const password = `S05!${suffix}`;
    const { lastInsertRowid } = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)')
      .run('S05 - Tài khoản kiểm thử', email, password);
    account = { id: Number(lastInsertRowid), email, password };

    const coupon = db.prepare('SELECT * FROM coupons WHERE code = ?').get(input.code);
    const { type, value, threshold, expiry, active, maxUses } = design.couponFixtures[input.code];
    expect(coupon, 'Điều kiện đầu: mã mẫu phải khớp dữ liệu S05').toMatchObject({
      type, discount_value: value, min_order_amount: threshold,
      expired_at: expiry, is_active: Number(active), max_uses_per_user: maxUses,
    });
    expect(input.threshold).toBe(threshold);
    expect(Date.parse(expiry)).toBeGreaterThan(Date.now());
    const usageBefore = db.prepare('SELECT COUNT(*) AS count FROM coupon_usage WHERE coupon_id = ? AND user_id = ?')
      .get(coupon.id, account.id).count;
    expect(usageBefore, 'Điều kiện đầu: đúng số lượt dùng của tài khoản fixture').toBe(input.usageBefore);
    await run({ product, account, coupon, usageBefore });
  } finally {
    try {
      if (account) db.prepare('DELETE FROM users WHERE id = ? AND email = ?').run(account.id, account.email);
      if (product) db.prepare('DELETE FROM products WHERE id = ? AND name = ?').run(product.id, product.name);
    } finally { db.close(); }
  }
}

async function signIn(page, account) {
  await page.goto('/login');
  await page.getByText('Username', { exact: true }).locator('..').getByRole('textbox').fill(account.email);
  await page.getByText('Mật khẩu', { exact: true }).locator('..').getByRole('textbox').fill(account.password);
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Thoát', exact: true }), 'Điều kiện đầu: đã đăng nhập tài khoản fixture')
    .toBeVisible();
}

export function formatMoney(page, amount) {
  return page.evaluate((value) => `${value.toLocaleString()} ₫`, amount);
}

export async function openCheckout(page, fixture, subtotal) {
  await signIn(page, fixture.account);
  await page.goto('/');
  const card = page.getByRole('heading', { name: fixture.product.name, exact: true }).locator('..');
  await card.getByRole('button', { name: 'Thêm vào giỏ', exact: true }).click();
  await page.getByRole('link', { name: 'Giỏ hàng', exact: true }).click();
  const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: fixture.product.name, exact: true }) });
  await expect(row).toHaveCount(1);
  const cartTotal = page.getByText('Tổng tạm tính:', { exact: false }).locator('span');
  await expect(cartTotal).toHaveText(await formatMoney(page, subtotal));
  await page.getByRole('button', { name: 'Tiến hành thanh toán', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng', exact: true })).toBeVisible();
  await expect(page.getByRole('spinbutton'), 'Điều kiện đầu: tổng đơn lấy từ giỏ hàng').toHaveValue(String(subtotal));
}

export async function attachObservation(testInfo, name, observation) {
  await testInfo.attach(name, {
    contentType: 'application/json', body: JSON.stringify(observation, null, 2),
  });
}

export async function applyCoupon(page, { code, subtotal }, fixture, testInfo) {
  await page.getByPlaceholder('Nhập mã giảm giá...').fill(code);
  const submit = page.getByRole('button', { name: 'Áp dụng', exact: true });
  const [response] = await Promise.all([
    page.waitForResponse((received) => received.url() === `${api}/apply-coupon` && received.request().method() === 'POST'),
    submit.click(),
  ]);
  const submitted = response.request().postDataJSON();
  expect(submitted.code, 'Điều kiện đầu: UI gửi đúng mã thử').toBe(code);
  expect(Number(submitted.total_amount), 'Điều kiện đầu: UI gửi đúng tổng từ giỏ').toBe(subtotal);
  expect(submitted.user_id, 'Điều kiện đầu: UI gửi đúng tài khoản fixture').toBe(fixture.account.id);
  testInfo.annotations.push({ type: 'fr09-target', description: 'Checkout đã gửi đúng mã, tổng giỏ và người dùng fixture.' });

  const body = await response.json();
  await attachObservation(testInfo, 'phan-hoi-coupon', {
    code, subtotal, usageBefore: fixture.usageBefore, status: response.status(),
    discount: body.discount_amount ?? null, finalTotal: body.final_amount ?? null, error: body.error ?? null,
  });
  await expect(submit).toBeEnabled();
  return { accepted: response.ok(), body };
}

export async function checkAcceptedCoupon(page, result, expected) {
  expect(result.accepted, 'Mã phải được chấp nhận tại checkout').toBe(expected.accepted);
  const discount = page.getByText('Tiết kiệm:', { exact: false }).locator('strong');
  const finalAmount = page.getByText('Thành tiền:', { exact: false }).locator('strong');
  await expect(discount).toBeVisible();
  await expect(finalAmount).toBeVisible();
  if (expected.discount !== undefined) {
    expect.soft(await discount.innerText(), 'Tiền giảm hiển thị').toBe(await formatMoney(page, expected.discount));
    expect.soft(await finalAmount.innerText(), 'Thành tiền hiển thị').toBe(await formatMoney(page, expected.total));
    const total = await formatMoney(page, expected.total);
    expect.soft(await page.getByText(/^Tổng thanh toán:/).innerText(), 'Tổng xác nhận thanh toán')
      .toBe(`Tổng thanh toán: ${total}`);
  }
}
