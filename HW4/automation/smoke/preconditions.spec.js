import { expect, test } from '@playwright/test';
import fixtures from '../data/s02-preconditions.json' with { type: 'json' };
import { insertFixtureProduct, openFixtureDatabase, replaceFixtureCategories, verifyFixtureBackend } from './fixture-database.js';

const demoEmail = process.env.S02_DEMO_USER_EMAIL;
const demoPassword = process.env.S02_DEMO_USER_PASSWORD;
const adminEmail = process.env.S02_DEMO_ADMIN_EMAIL;
const adminPassword = process.env.S02_DEMO_ADMIN_PASSWORD;
const api = 'http://localhost:3000/api';

test.beforeAll(async ({ request }) => {
  if (!demoEmail || !demoPassword || !adminEmail || !adminPassword) {
    throw new Error('Cần đặt S02_DEMO_USER_EMAIL, S02_DEMO_USER_PASSWORD, S02_DEMO_ADMIN_EMAIL và S02_DEMO_ADMIN_PASSWORD.');
  }
  const db = openFixtureDatabase();
  try {
    await verifyFixtureBackend(db, request, api);
  } finally {
    db.close();
  }
});

async function attachObservation(testInfo, observation) {
  await testInfo.attach('dieu-kien-dau', {
    contentType: 'application/json',
    body: JSON.stringify(observation, null, 2),
  });
}

test('S02-FR03: vào bước nhập OTP bằng tài khoản demo', async ({ page }, testInfo) => {
  await page.goto('/login');
  await page.getByRole('link', { name: 'Quên mật khẩu?', exact: true }).click();
  await page.getByText('Nhập Email của bạn', { exact: true }).locator('..').getByRole('textbox').fill(demoEmail);
  await page.getByRole('button', { name: 'Lấy mã OTP', exact: true }).click();
  await expect(page.getByText(/^Mã OTP của bạn là:/)).toBeVisible();
  await expect(page.getByText(/^Mã OTP\s*\(/).locator('..').getByRole('textbox')).toBeEditable();
  await expect(page.getByText('Mật khẩu mới', { exact: true }).locator('..').locator('input[type="password"]')).toBeEditable();
  await expect(page.getByRole('button', { name: 'Đặt lại mật khẩu', exact: true })).toBeVisible();
  await attachObservation(testInfo, { reachedResetForm: true, resetInputsEditable: true });
});

for (const { code, product, subtotal, threshold } of fixtures.coupons) {
  test(`S02-FR09: dựng giỏ ${subtotal} ₫ và ghi nhận lượt dùng ${code}`, async ({ page, request }, testInfo) => {
    const db = openFixtureDatabase();
    try {
      const coupon = db.prepare('SELECT min_order_amount, is_active, expired_at FROM coupons WHERE code = ?').get(code);
      expect(coupon).toMatchObject({ min_order_amount: threshold, is_active: 1 });
      expect(Date.parse(coupon.expired_at), 'Điều kiện đầu yêu cầu mã còn hạn').toBeGreaterThan(Date.now());
      const usage = db.prepare(`
        SELECT COUNT(*) AS count
        FROM coupon_usage
        JOIN coupons ON coupon_usage.coupon_id = coupons.id
        JOIN users ON coupon_usage.user_id = users.id
        WHERE coupons.code = ? AND users.email = ?
      `);
      const before = usage.get(code, demoEmail).count;
      expect(before, 'Khởi động lại backend của worktree để đưa lượt dùng về 0').toBe(0);

      const category = db.prepare('SELECT id FROM categories ORDER BY id LIMIT 1').get();
      expect(category, 'Cần seed danh mục trước khi dựng sản phẩm').toBeDefined();
      const productId = insertFixtureProduct(db, product, subtotal, category.id);

      try {
        const fixtureResponse = await request.get(`${api}/products/${productId}`);
        await expect(fixtureResponse).toBeOK();
        const loadedProduct = await fixtureResponse.json();
        expect(loadedProduct.name).toBe(product);
        expect(Number(loadedProduct.price)).toBe(subtotal);
        await page.goto('/login');
        await page.getByText('Username', { exact: true }).locator('..').getByRole('textbox').fill(demoEmail);
        await page.getByText('Mật khẩu', { exact: true }).locator('..').getByRole('textbox').fill(demoPassword);
        await page.getByRole('button', { name: 'Sign In', exact: true }).click();
        await expect(page.getByRole('button', { name: 'Thoát', exact: true })).toBeVisible();

        await page.goto('/');
        const productCard = page.getByRole('heading', { name: product, exact: true }).locator('..');
        await productCard.getByRole('button', { name: 'Thêm vào giỏ', exact: true }).click();
        await page.getByRole('link', { name: 'Giỏ hàng', exact: true }).click();
        await page.getByRole('button', { name: 'Tiến hành thanh toán', exact: true }).click();
        await expect(page.getByRole('spinbutton')).toHaveValue(String(subtotal));
        await page.getByPlaceholder('Nhập mã giảm giá...').fill(code);
        const [applied] = await Promise.all([
          page.waitForResponse(response =>
            response.url() === `${api}/apply-coupon` && response.request().method() === 'POST',
          ),
          page.getByRole('button', { name: 'Áp dụng', exact: true }).click(),
        ]);
        const { code: submittedCode, total_amount: submittedSubtotal } = applied.request().postDataJSON();
        const isJson = (applied.headers()['content-type'] ?? '').includes('application/json');
        const body = isJson ? await applied.json() : null;
        await attachObservation(testInfo, {
          code, subtotal, threshold, submittedCode, submittedSubtotal, status: applied.status(),
          responseError: body?.error ?? null, usageBefore: before,
        });
        expect(submittedCode).toBe(code);
        expect(Number(submittedSubtotal)).toBe(subtotal);
        expect(applied.status(), 'Mã hợp lệ phải áp dụng được khi giỏ đạt ngưỡng tối thiểu').toBe(200);
        await expect(page.getByText('Tiết kiệm:', { exact: false })).toBeVisible();
        await page.getByRole('button', { name: 'Xác Nhận Thanh Toán', exact: true }).click();
        await expect(page.getByRole('heading', { name: 'Thanh toán thành công!', exact: true })).toBeVisible();

        const after = usage.get(code, demoEmail).count;
        expect(after).toBe(1);
        await attachObservation(testInfo, { code, subtotal, usageBefore: before, usageAfter: after });
      } finally {
        db.prepare('DELETE FROM products WHERE id = ?').run(productId);
      }
    } finally {
      db.close();
    }
  });
}

test('S02-FR14: Web Admin tải danh sách có 0, 1 và nhiều danh mục', async ({ page, request }, testInfo) => {
  const db = openFixtureDatabase();
  try {
    const categories = db.prepare('SELECT id, name FROM categories ORDER BY id').all();
    expect(categories.length).toBeGreaterThanOrEqual(Math.max(...fixtures.categoryCounts));

    await page.goto('http://localhost:5174/');
    await page.getByPlaceholder('Email', { exact: true }).fill(adminEmail);
    await page.getByPlaceholder('Password', { exact: true }).fill(adminPassword);
    const waitForCategories = () => page.waitForResponse(response =>
      response.url() === `${api}/categories` && response.request().method() === 'GET',
    );
    const [initial] = await Promise.all([
      waitForCategories(),
      page.getByRole('button', { name: 'Login', exact: true }).click(),
    ]);
    await initial.finished();
    await expect(page.getByRole('heading', { name: 'EShop Admin', exact: true })).toBeVisible();

    const observed = [];
    try {
      for (const count of fixtures.categoryCounts) {
        const subset = categories.slice(0, count);
        replaceFixtureCategories(db, subset);
        const state = await request.get(`${api}/categories`);
        await expect(state).toBeOK();
        const expectedNames = subset.map(row => row.name);
        expect((await state.json()).map(row => row.name)).toEqual(expectedNames);
        const [response] = await Promise.all([waitForCategories(), page.reload()]);
        expect(response.status()).toBe(200);
        await response.finished();
        await page.getByText('Danh mục', { exact: true }).click();
        const table = page.getByRole('table');
        await expect(table.locator('tbody tr')).toHaveCount(count);
        await expect(table.locator('tbody tr td:nth-child(2)')).toHaveText(expectedNames);
        observed.push(count);
      }
    } finally {
      replaceFixtureCategories(db, categories);
    }
    await attachObservation(testInfo, { categoryCounts: observed });
  } finally {
    db.close();
  }
});
