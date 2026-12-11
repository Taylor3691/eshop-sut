import fs from 'node:fs';
import { test, expect } from '@playwright/test';

const data = JSON.parse(fs.readFileSync(new URL('../data/fr17.json', import.meta.url), 'utf8'));
const adminUrl = 'http://127.0.0.1:5174';
const runSuffix = (process.env.RUN_BROWSER ?? 'local').toUpperCase();

function couponFor(item) {
  const coupon = structuredClone(data.base);
  Object.assign(coupon, item.input);
  if (coupon.code) coupon.code += `_${runSuffix}`;
  return coupon;
}

async function openCoupons(page) {
  await page.goto(adminUrl);
  await page.getByPlaceholder('Email').fill(data.admin.email);
  await page.getByPlaceholder('Password').fill(data.admin.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'EShop Admin' })).toBeVisible();
  await page.locator('li').filter({ hasText: 'Mã Giảm Giá' }).click();
  await expect(page.getByRole('heading', { name: 'Quản lý Mã Giảm Giá' })).toBeVisible();
}

function fields(page) {
  return {
    code: page.getByPlaceholder('Mã coupon (VD: SAVE10)'),
    type: page.locator('form select'),
    discount_value: page.getByPlaceholder(/Giá trị %|Số tiền/),
    min_order_amount: page.getByPlaceholder('Đơn tối thiểu (₫)'),
    expired_at: page.locator('form input[type="date"]'),
    max_uses_per_user: page.getByPlaceholder('Số lần dùng tối đa/người'),
  };
}

async function fillCoupon(page, coupon) {
  const field = fields(page);
  await field.code.fill(coupon.code);
  await field.type.selectOption(coupon.type);
  await field.discount_value.fill(coupon.discount_value);
  await field.min_order_amount.fill(coupon.min_order_amount);
  await field.expired_at.fill(coupon.expired_at);
  await field.max_uses_per_user.fill(coupon.max_uses_per_user);
}

function couponRow(page, code) {
  return page.locator('tbody tr').filter({ hasText: code });
}

async function submitCoupon(page) {
  const responsePromise = page.waitForResponse(response =>
    response.url().includes('/api/admin/coupons') && response.request().method() === 'POST',
    { timeout: 1_000 },
  ).catch(() => null);
  await page.getByRole('button', { name: 'Tạo mã' }).click();
  return responsePromise;
}

test.describe('FR-17 quản lý mã giảm giá', () => {
  for (const item of data.cases) {
    test(`${item.id} ${item.title}`, async ({ page }) => {
      test.info().annotations.push({ type: 'test-case', description: `Test_Cases/F17/${item.id}.md` });
      await openCoupons(page);
      const coupon = couponFor(item);
      if (['duplicate_code', 'view', 'delete'].includes(item.scenario)) {
        await fillCoupon(page, coupon);
        const setup = await submitCoupon(page);
        expect(setup?.ok(), 'Tạo coupon tiền điều kiện').toBe(true);
        await expect(couponRow(page, coupon.code)).toHaveCount(1);
        if (item.scenario === 'view') {
          await expect(couponRow(page, coupon.code).locator('td').nth(1)).toContainText('Cố định');
          return;
        }
        if (item.scenario === 'delete') {
          await couponRow(page, coupon.code).getByRole('button', { name: 'Xóa' }).click();
          await expect(couponRow(page, coupon.code)).toHaveCount(0);
          return;
        }
      }

      await fillCoupon(page, coupon);
      const response = await submitCoupon(page);
      if (item.scenario === 'required') {
        const field = fields(page)[item.field];
        expect(await field.evaluate(el => el.validity.valueMissing), `${item.field} phải là trường bắt buộc`).toBe(true);
        expect(response, 'Form không được gửi khi thiếu trường bắt buộc').toBeNull();
        if (coupon.code) await expect(couponRow(page, coupon.code)).toHaveCount(0);
      } else if (item.scenario === 'duplicate_code') {
        expect(response?.ok(), 'Code trùng phải bị từ chối').toBe(false);
        await expect(couponRow(page, coupon.code)).toHaveCount(1);
      } else if (item.scenario === 'reject') {
        if (response) {
          if (response.ok()) {
            const unexpectedRow = couponRow(page, coupon.code);
            await expect(unexpectedRow).toHaveCount(1);
            await unexpectedRow.scrollIntoViewIfNeeded();
            const evidencePath = test.info().outputPath('accepted-invalid-coupon.png');
            await unexpectedRow.screenshot({ path: evidencePath });
            await test.info().attach('accepted-invalid-coupon', { path: evidencePath, contentType: 'image/png' });
          }
          expect(response.ok(), 'Backend phải từ chối input không hợp lệ').toBe(false);
        } else {
          const nativeInvalid = await page.locator('form').evaluate(form => !form.checkValidity());
          expect(nativeInvalid, 'Nếu không gửi request, form phải có lỗi validation').toBe(true);
        }
        await expect(couponRow(page, coupon.code)).toHaveCount(0);
      } else if (item.scenario === 'create_percent' || item.scenario === 'create_fixed') {
        expect(response?.ok(), 'Tạo coupon hợp lệ').toBe(true);
        const row = couponRow(page, coupon.code);
        await expect(row).toHaveCount(1);
        await expect(row.locator('td').nth(1)).toContainText(item.scenario === 'create_percent' ? 'Phần trăm' : 'Cố định');
        const displayedDiscount = await row.locator('td').nth(2).textContent();
        expect(Number(displayedDiscount.replace(/[^\d]/g, ''))).toBe(Number(coupon.discount_value));
        const displayedMinimum = await row.locator('td').nth(3).textContent();
        expect(Number(displayedMinimum.replace(/[^\d]/g, ''))).toBe(Number(coupon.min_order_amount));
        const displayedMaxUses = await row.locator('td').nth(5).textContent();
        expect(Number(displayedMaxUses.replace(/[^\d]/g, ''))).toBe(Number(coupon.max_uses_per_user));
      } else {
        throw new Error(`Unknown scenario: ${item.scenario}`);
      }
    });
  }
});
