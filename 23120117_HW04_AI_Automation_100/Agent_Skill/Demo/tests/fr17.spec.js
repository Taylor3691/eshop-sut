import fs from 'node:fs';
import { test, expect } from '@playwright/test';

const data = JSON.parse(fs.readFileSync(new URL('../data/fr17.json', import.meta.url), 'utf8'));
const adminUrl = 'http://localhost:5174/';
const runId = (process.env.FR17_RUN_ID ?? `${Date.now().toString(36)}_${process.pid}`).toUpperCase();

function caseCoupon(item) {
  return { ...item.input, code: item.input.code ? `${item.input.code}_${runId}` : '' };
}

async function openCoupons(page) {
  await page.goto(adminUrl);
  await page.getByPlaceholder('Email').fill(data.admin.email);
  await page.getByPlaceholder('Password').fill(data.admin.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(adminUrl);
  await expect(page.getByRole('heading', { name: 'EShop Admin' })).toBeVisible();
  await page.locator('li').filter({ hasText: 'Mã Giảm Giá' }).click();
  await expect(page.getByRole('heading', { name: 'Quản lý Mã Giảm Giá' })).toBeVisible();
}

function fields(page) {
  const form = page.locator('form').filter({ has: page.getByRole('heading', { name: 'Tạo mã giảm giá mới' }) });
  return {
    form,
    code: form.getByPlaceholder('Mã coupon (VD: SAVE10)'),
    type: form.locator('select'),
    discount_value: form.getByPlaceholder(/Giá trị %|Số tiền/),
    min_order_amount: form.getByPlaceholder('Đơn tối thiểu (₫)'),
    expired_at: form.locator('input[type="date"]'),
    max_uses_per_user: form.getByPlaceholder('Số lần dùng tối đa/người'),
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
  return page.locator('tbody tr').filter({ has: page.getByRole('cell', { name: code, exact: true }) });
}

function couponResponse(page, method) {
  return page.waitForResponse(response =>
    new URL(response.url()).pathname === '/api/admin/coupons' &&
    response.request().method() === method,
    { timeout: 1500 },
  ).catch(error => {
    if (error.name === 'TimeoutError') return null;
    throw error;
  });
}

async function submitCoupon(page) {
  const responsePromise = couponResponse(page, 'POST');
  await fields(page).form.getByRole('button', { name: 'Tạo mã' }).click();
  return responsePromise;
}

async function expectCreated(page, coupon, response) {
  expect(response, 'Phải có phản hồi POST tạo coupon').not.toBeNull();
  expect(response.ok(), 'Coupon hợp lệ phải được tạo').toBe(true);
  expect((await response.json()).id).toEqual(expect.any(Number));
  const row = couponRow(page, coupon.code);
  await expect(row).toHaveCount(1);
  await expect(row.locator('td').nth(1)).toHaveText(coupon.type === 'percent' ? 'Phần trăm' : 'Cố định');
  for (const [index, value] of [[2, coupon.discount_value], [3, coupon.min_order_amount], [5, coupon.max_uses_per_user]]) {
    const displayed = await row.locator('td').nth(index).textContent();
    expect(Number(displayed.replace(/[^\d-]/g, ''))).toBe(Number(value));
  }
}

test.describe('FR-17 quản lý mã giảm giá', () => {
  for (const item of data.cases) {
    test(`${item.id} ${item.title}`, async ({ page }) => {
      test.info().annotations.push({ type: 'test-case', description: `Test_Cases/F17/${item.id}.md` });
      await openCoupons(page);
      const coupon = caseCoupon(item);
      const row = couponRow(page, coupon.code);

      if (['duplicate', 'view', 'delete'].includes(item.scenario)) {
        await fillCoupon(page, coupon);
        await expectCreated(page, coupon, await submitCoupon(page));
        if (item.scenario === 'view') {
          await expect(row.getByRole('cell', { name: coupon.code, exact: true })).toBeVisible();
          return;
        }
        if (item.scenario === 'delete') {
          const deleted = page.waitForResponse(response =>
            new URL(response.url()).pathname.startsWith('/api/admin/coupons/') &&
            response.request().method() === 'DELETE',
          );
          await row.getByRole('button', { name: 'Xóa' }).click();
          expect((await deleted).ok(), 'Xóa phải được backend chấp nhận').toBe(true);
          await expect(row).toHaveCount(0);
          return;
        }
      }

      await fillCoupon(page, coupon);
      const response = await submitCoupon(page);
      if (item.scenario === 'create') {
        await expectCreated(page, coupon, response);
      } else if (item.scenario === 'required') {
        expect(await fields(page)[item.field].evaluate(el => el.validity.valueMissing), `${item.field} phải bị chặn bởi validation`).toBe(true);
        expect(response, 'Không được gửi POST khi thiếu trường bắt buộc').toBeNull();
        await expect(row).toHaveCount(0);
      } else if (item.scenario === 'duplicate') {
        expect(response, 'Phải có phản hồi POST cho code trùng').not.toBeNull();
        expect(response.ok(), 'Code trùng phải bị từ chối').toBe(false);
        await expect(row).toHaveCount(1);
      } else if (item.scenario === 'reject') {
        if (response) {
          expect(response.ok(), 'Input không hợp lệ phải bị backend từ chối').toBe(false);
        } else {
          expect(await fields(page).form.evaluate(form => form.checkValidity()), 'Nếu không có POST, form phải báo invalid').toBe(false);
        }
        await expect(row).toHaveCount(0);
      } else {
        throw new Error(`Scenario chưa được hỗ trợ: ${item.scenario}`);
      }
    });
  }
});
