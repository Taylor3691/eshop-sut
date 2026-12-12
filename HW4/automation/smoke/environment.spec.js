import { expect, test } from '@playwright/test';
import fixtures from '../data/s02-preconditions.json' with { type: 'json' };

test('S02-SMOKE: backend, storefront và Web Admin có thể truy cập', async ({ browser, page, request }, testInfo) => {
  const response = await request.get('http://localhost:3000/api/products');
  await expect(response).toBeOK();
  const products = await response.json();
  expect(products, 'Danh sách sản phẩm phải khớp seed demo của S02').toHaveLength(fixtures.seedProductCount);

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Danh sách sản phẩm', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Thêm vào giỏ', exact: true }).first()).toBeVisible();

  await page.getByRole('link', { name: 'Đăng nhập', exact: true }).click();
  await page.getByRole('link', { name: 'Quên mật khẩu?', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Lấy mã OTP', exact: true })).toBeVisible();

  await page.goto('http://localhost:5174/');
  await expect(page.getByRole('heading', { name: 'Admin Login', exact: true })).toBeVisible();

  await testInfo.attach('moi-truong-smoke', {
    contentType: 'application/json',
    body: JSON.stringify({
      browser: testInfo.project.name,
      browserVersion: browser.version(),
      products: products.length,
      node: process.version,
    }, null, 2),
  });
});
