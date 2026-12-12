import { randomUUID } from 'node:crypto';
import { expect } from '@playwright/test';
import design from '../data/fr-09.json' with { type: 'json' };
import { insertFixtureProduct, openFixtureDatabase, verifyFixtureBackend } from '../smoke/fixture-database.js';

const api = 'http://localhost:3000/api';
const primaryCases = design.cases.filter(({ selection }) => selection === 'primary');
const eligibilityProfiles = new Set(['guestCart', 'priorUsage', 'priorOrders']);
export const checkoutCases = primaryCases.filter(({ fixture }) => !eligibilityProfiles.has(fixture));
export const eligibilityCases = primaryCases.filter(({ fixture }) => eligibilityProfiles.has(fixture));

export async function withCheckoutFixture(request, { input, fixture: profile }, run) {
  const db = openFixtureDatabase();
  let product;
  let account;
  let insertedCoupon;
  try {
    await verifyFixtureBackend(db, request, api);
    const suffix = randomUUID();
    const category = db.prepare('SELECT id FROM categories ORDER BY id LIMIT 1').get();
    const name = `S05 - Sản phẩm ${suffix}`;
    product = { id: insertFixtureProduct(db, name, input.subtotal, category.id), name };

    if (profile !== 'guestCart') {
      const email = `s05-${suffix}@example.test`;
      const password = `S05!${suffix}`;
      const { lastInsertRowid } = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)')
        .run('S05 - Tài khoản kiểm thử', email, password);
      account = { id: Number(lastInsertRowid), email, password };
    }

    const selectCoupon = db.prepare('SELECT * FROM coupons WHERE code = ?');
    const code = input.code ?? input.referenceCode;
    let coupon = selectCoupon.get(code);
    if (input.exists === false) {
      expect(coupon, 'Điều kiện đầu: mã thử chưa tồn tại').toBeUndefined();
    } else {
      const { type, value, threshold, expiry, active, maxUses } = design.couponFixtures[code];
      if (input.active === false) {
        expect(coupon, 'Điều kiện đầu: mã inactive dành riêng cho fixture').toBeUndefined();
        const insert = db.prepare(`
          INSERT INTO coupons (code, type, discount_value, min_order_amount, expired_at, is_active, max_uses_per_user)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `);
        const { lastInsertRowid } = insert.run(input.code, type, value, threshold, expiry, Number(active), maxUses);
        insertedCoupon = { id: lastInsertRowid, code: input.code };
        coupon = selectCoupon.get(input.code);
      }
      expect(coupon, 'Điều kiện đầu: mã mẫu phải khớp dữ liệu S05').toMatchObject({
        type, discount_value: value, min_order_amount: threshold,
        expired_at: expiry, is_active: Number(active), max_uses_per_user: maxUses,
      });
      if (input.threshold !== undefined) expect(input.threshold).toBe(threshold);
      if (input.maxUses !== undefined) expect(input.maxUses).toBe(maxUses);
      if (input.expiry) {
        expect(input.expiry).toBe(expiry);
        expect(Date.parse(expiry)).toBeLessThan(Date.now());
      } else {
        expect(Date.parse(expiry)).toBeGreaterThan(Date.now());
      }
    }
    const usageCount = () => coupon && account
      ? db.prepare('SELECT COUNT(*) AS count FROM coupon_usage WHERE coupon_id = ? AND user_id = ?')
        .get(coupon.id, account.id).count
      : null;
    const orders = () => db.prepare('SELECT total_amount AS total FROM orders WHERE user_id = ? ORDER BY id')
      .all(account.id);
    if (coupon && account) {
      expect(usageCount(), 'Điều kiện đầu: tài khoản mới chưa dùng mã').toBe(0);
      if (profile === 'priorUsage') {
        const insertUse = db.prepare('INSERT INTO coupon_usage (coupon_id, user_id) VALUES (?, ?)');
        for (let use = 0; use < input.usageBefore; use++) insertUse.run(coupon.id, account.id);
      }
      const initialUsage = profile === 'priorOrders' ? 0 : input.usageBefore;
      expect(usageCount(), 'Điều kiện đầu: số lượt của đúng tài khoản và mã').toBe(initialUsage);
    }
    await run({ product, account, coupon, usageCount, orders });
  } finally {
    try {
      if (account || product || insertedCoupon) removeFixture(db, { account, product, insertedCoupon });
    } finally { db.close(); }
  }
}

function removeFixture(db, { account, product, insertedCoupon }) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const stillOwnsAccount = account && db.prepare('SELECT id FROM users WHERE id = ? AND email = ?')
      .get(account.id, account.email);
    if (stillOwnsAccount) {
      db.prepare('DELETE FROM coupon_usage WHERE user_id = ?').run(account.id);
      db.prepare('DELETE FROM orders WHERE user_id = ?').run(account.id);
      db.prepare('DELETE FROM users WHERE id = ? AND email = ?').run(account.id, account.email);
    }
    if (product) db.prepare('DELETE FROM products WHERE id = ? AND name = ?').run(product.id, product.name);
    if (insertedCoupon) db.prepare('DELETE FROM coupons WHERE id = ? AND code = ?').run(insertedCoupon.id, insertedCoupon.code);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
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

export async function openCart(page, fixture, subtotal) {
  if (fixture.account) await signIn(page, fixture.account);
  await page.goto('/');
  if (fixture.account) {
    // Sau điều hướng, ứng dụng cần tải lại người dùng trước khi cho phép thanh toán.
    await expect(page.getByRole('button', { name: 'Thoát', exact: true }), 'Điều kiện đầu: phiên đã được khôi phục trên trang chủ')
      .toBeVisible();
  }
  const card = page.getByRole('heading', { name: fixture.product.name, exact: true }).locator('..');
  await card.getByRole('button', { name: 'Thêm vào giỏ', exact: true }).click();
  await page.getByRole('link', { name: 'Giỏ hàng', exact: true }).click();
  const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: fixture.product.name, exact: true }) });
  await expect(row).toHaveCount(1);
  const cartTotal = page.getByText('Tổng tạm tính:', { exact: false }).locator('span');
  await expect(cartTotal).toHaveText(await formatMoney(page, subtotal));
}

export async function openCheckout(page, fixture, subtotal) {
  await openCart(page, fixture, subtotal);
  await page.getByRole('button', { name: 'Tiến hành thanh toán', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng', exact: true })).toBeVisible();
  await expect(page.getByRole('spinbutton'), 'Điều kiện đầu: tổng đơn lấy từ giỏ hàng').toHaveValue(String(subtotal));
}

export async function attachObservation(testInfo, name, observation) {
  await testInfo.attach(name, {
    contentType: 'application/json', body: JSON.stringify(observation, null, 2),
  });
}

export async function applyCoupon(page, { code, subtotal }, fixture, testInfo, preparation = null) {
  const usageBefore = fixture.usageCount();
  const field = page.getByPlaceholder('Nhập mã giảm giá...');
  await field.fill(code);
  await expect(field, 'Điều kiện đầu: ô mã giữ đúng dữ liệu thử').toHaveValue(code);
  const submit = page.getByRole('button', { name: 'Áp dụng', exact: true });
  const [response] = await Promise.all([
    page.waitForResponse((received) => received.url() === `${api}/apply-coupon` && received.request().method() === 'POST'),
    submit.click(),
  ]);
  if (!preparation) {
    testInfo.annotations.push({ type: 'fr09-target', description: 'Checkout đã phát yêu cầu sau khi bấm áp dụng mã.' });
  }

  const payload = response.request().postDataJSON();
  const submitted = {
    code: payload?.code ?? null,
    subtotal: payload?.total_amount === undefined ? null : Number(payload.total_amount),
    accountMatches: payload?.user_id === fixture.account.id,
  };
  const body = await response.json().catch(() => null);
  const validBody = body !== null && typeof body === 'object' && !Array.isArray(body);
  await attachObservation(testInfo, preparation ?? 'phan-hoi-coupon', {
    code, subtotal, usageBefore, status: response.status(), submitted, validBody,
    exists: Boolean(fixture.coupon), active: fixture.coupon?.is_active ?? null,
    expiry: fixture.coupon?.expired_at ?? null, threshold: fixture.coupon?.min_order_amount ?? null,
    maxUses: fixture.coupon?.max_uses_per_user ?? null,
    discount: body?.discount_amount ?? null, finalTotal: body?.final_amount ?? null, error: body?.error ?? null,
  });
  expect(submitted, 'Dữ liệu checkout gửi phải khớp mã, tổng giỏ và tài khoản').toEqual({ code, subtotal, accountMatches: true });
  expect(validBody, 'Phản hồi áp mã cần có object JSON').toBe(true);
  await expect(submit).toBeEnabled();
  return { accepted: response.ok(), status: response.status(), body, couponId: fixture.coupon?.id };
}

export async function checkCoupon(page, result, expected, testInfo) {
  expect(result.accepted, 'Trạng thái áp dụng mã tại checkout phải đúng oracle').toBe(expected.accepted);
  const discount = page.getByText('Tiết kiệm:', { exact: false }).locator('strong');
  const payable = page.getByText(/^Tổng thanh toán:/);
  if (!expected.accepted) {
    expect(result.status, 'Từ chối nghiệp vụ phải có phản hồi 4xx').toBeGreaterThanOrEqual(400);
    expect(result.status, 'Từ chối nghiệp vụ phải có phản hồi 4xx').toBeLessThan(500);
    expect(result.body.error, 'Phản hồi phải đúng nhóm lý do từ chối').toMatch(new RegExp(design.rejectionMessages[expected.reason], 'i'));
    await expect(page.getByText(result.body.error, { exact: true })).toBeVisible();
    await expect(discount).toHaveCount(0);
    await expect(payable).toHaveText(`Tổng thanh toán: ${await formatMoney(page, expected.total)}`);
    return;
  }

  expect(result.body.success, 'Phản hồi áp mã thành công').toBe(true);
  expect(result.body.coupon_id, 'Phản hồi phải nhận đúng mã fixture').toBe(result.couponId);
  const amounts = { discount: result.body.discount_amount, finalTotal: result.body.final_amount };
  expect(Number.isFinite(amounts.discount) && Number.isFinite(amounts.finalTotal), 'Phản hồi phải có hai số tiền hữu hạn').toBe(true);
  const finalAmount = page.getByText('Thành tiền:', { exact: false }).locator('strong');
  await expect(discount).toBeVisible();
  await expect(finalAmount).toBeVisible();
  const displayed = { discount: await discount.innerText(), finalTotal: await finalAmount.innerText(), payable: await payable.innerText() };
  await attachObservation(testInfo, 'tien-hien-thi', displayed);
  // Ca chỉ đo chấp nhận mã đối chiếu tính nhất quán khi hiển thị. Ca công thức dùng oracle độc lập trong JSON.
  const discountValue = expected.discount ?? amounts.discount;
  const totalValue = expected.total ?? amounts.finalTotal;
  const total = await formatMoney(page, totalValue);
  expect.soft(displayed.discount, 'Tiền giảm hiển thị').toBe(await formatMoney(page, discountValue));
  expect.soft(displayed.finalTotal, 'Thành tiền hiển thị').toBe(total);
  expect.soft(displayed.payable, 'Tổng xác nhận thanh toán').toBe(`Tổng thanh toán: ${total}`);
}
