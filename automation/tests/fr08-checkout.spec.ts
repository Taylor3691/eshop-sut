import { test, expect, Page } from '@playwright/test';
import { CONFIG } from '../utils/config';
import { loadJsonData } from '../utils/dataLoader';

interface CheckoutTestCase {
  id: string;
  title: string;
  type: 'positive' | 'negative' | 'edge';
  scenario: string;
  productIndices?: number[];
  expectedSuccessHeading?: string;
  expectedAlert?: string;
  expectedUrl?: string;
  tamperedTotal?: number;
  expectedStatuses?: number[];
  invalidToken?: string;
}

const testCases = loadJsonData<CheckoutTestCase[]>('fr08-checkout.json');

async function loginCustomer(page: Page) {
  await page.goto(`${CONFIG.storefrontUrl}/login`);
  await page.locator('form input').nth(0).fill(CONFIG.seedAccounts.customer.email);
  await page.locator('form input').nth(1).fill(CONFIG.seedAccounts.customer.password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(`${CONFIG.storefrontUrl}/`);
}

async function addProductsAndGoToCheckout(page: Page, indices: number[]) {
  await page.waitForSelector('button:has-text("Thêm vào giỏ")');
  const addButtons = page.getByRole('button', { name: 'Thêm vào giỏ' });
  for (const idx of indices) {
    await addButtons.nth(idx).click();
  }
  await page.getByRole('link', { name: 'Giỏ hàng' }).click();
  await expect(page).toHaveURL(`${CONFIG.storefrontUrl}/cart`);
  await page.getByRole('button', { name: 'Tiến hành thanh toán' }).click();
  await expect(page).toHaveURL(`${CONFIG.storefrontUrl}/checkout`);
}

test.describe('FR-08: Checkout', () => {
  for (const tc of testCases) {
    test(`${tc.id} [${tc.type}] - ${tc.title}`, async ({ page, request }) => {
      switch (tc.scenario) {
        case 'display_single_item':
        case 'display_multiple_items': {
          await loginCustomer(page);
          await addProductsAndGoToCheckout(page, tc.productIndices!);

          await expect(page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng' })).toBeVisible();
          await expect(page.locator('ul.list-disc li')).toHaveCount(tc.productIndices!.length);
          const totalInput = page.locator('input[type="number"]');
          const displayedTotal = Number(await totalInput.inputValue());
          expect(displayedTotal).toBeGreaterThan(0);
          break;
        }

        case 'checkout_success': {
          await loginCustomer(page);
          await addProductsAndGoToCheckout(page, tc.productIndices!);

          await page.getByRole('button', { name: 'Xác Nhận Thanh Toán' }).click();
          await expect(page.getByRole('heading', { name: tc.expectedSuccessHeading! })).toBeVisible();
          await expect(page.getByText('Cảm ơn bạn đã mua sắm tại EShop.')).toBeVisible();
          break;
        }

        case 'guest_cart_checkout_redirect': {
          await page.goto(`${CONFIG.storefrontUrl}/`);
          await page.waitForSelector('button:has-text("Thêm vào giỏ")');
          await page.getByRole('button', { name: 'Thêm vào giỏ' }).nth(tc.productIndices![0]).click();
          await page.getByRole('link', { name: 'Giỏ hàng' }).click();

          let dialogMessage = '';
          page.once('dialog', async (dialog) => {
            dialogMessage = dialog.message();
            await dialog.accept();
          });

          await page.getByRole('button', { name: 'Tiến hành thanh toán' }).click();
          expect(dialogMessage).toContain(tc.expectedAlert!);
          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}${tc.expectedUrl}`);
          break;
        }

        case 'guest_direct_checkout_blocked': {
          await page.goto(`${CONFIG.storefrontUrl}/checkout`);
          let dialogMessage = '';
          page.once('dialog', async (dialog) => {
            dialogMessage = dialog.message();
            await dialog.accept();
          });

          await page.getByRole('button', { name: 'Xác Nhận Thanh Toán' }).click();
          await expect(page.getByRole('heading', { name: 'Thanh toán thành công!' })).not.toBeVisible();
          expect(dialogMessage).toContain('Lỗi khi thanh toán');
          break;
        }

        case 'total_not_editable': {
          await loginCustomer(page);
          await addProductsAndGoToCheckout(page, tc.productIndices!);

          // Per FR-08: total amount must not be directly editable by user
          const totalInput = page.locator('input[type="number"]');
          const isReadOnlyOrDisabled = await totalInput.evaluate(
            (el: HTMLInputElement) => el.readOnly || el.disabled
          );
          expect(isReadOnlyOrDisabled).toBe(true);
          break;
        }

        case 'cart_cleared_after_checkout': {
          await loginCustomer(page);
          await addProductsAndGoToCheckout(page, tc.productIndices!);

          await page.getByRole('button', { name: 'Xác Nhận Thanh Toán' }).click();
          await expect(page.getByRole('heading', { name: 'Thanh toán thành công!' })).toBeVisible();

          // Navigate back to Cart via SPA header link; cart should be empty per FR-08
          await page.getByRole('link', { name: 'Giỏ hàng' }).click();
          await expect(page.getByText('Giỏ hàng của bạn đang trống')).toBeVisible();
          break;
        }

        case 'tampered_total_rejected': {
          await loginCustomer(page);
          await addProductsAndGoToCheckout(page, tc.productIndices!);

          const totalInput = page.locator('input[type="number"]');
          const originalTotal = Number(await totalInput.inputValue());
          expect(originalTotal).toBeGreaterThan(tc.tamperedTotal!);

          await totalInput.fill(String(tc.tamperedTotal!));
          const checkoutRespPromise = page.waitForResponse(
            (res) => res.url().includes('/api/checkout') && res.request().method() === 'POST'
          );
          await page.getByRole('button', { name: 'Xác Nhận Thanh Toán' }).click();
          const checkoutResp = await checkoutRespPromise;
          const body = await checkoutResp.json();

          // Fetch created order via admin API to verify persisted total_amount
          const adminLogin = await request.post(`${CONFIG.apiUrl}/login`, {
            data: CONFIG.seedAccounts.admin,
          });
          const { token: adminToken } = await adminLogin.json();
          const ordersRes = await request.get(`${CONFIG.apiUrl}/admin/orders`, {
            headers: { Authorization: `Bearer ${adminToken}` },
          });
          const orders = await ordersRes.json();
          const createdOrder = orders.find((o: { id: number }) => o.id === body.orderId);

          // Per FR-08: backend must compute total from cart, not accept tamperedTotal=1
          expect(createdOrder.total_amount).toBe(originalTotal);
          break;
        }

        case 'api_no_token': {
          const res = await request.post(`${CONFIG.apiUrl}/checkout`, {
            data: { items: [{ id: 1, name: 'Test', price: 100000, quantity: 1 }], total_amount: 100000 },
          });
          expect(tc.expectedStatuses!).toContain(res.status());
          break;
        }

        case 'api_invalid_token': {
          const res = await request.post(`${CONFIG.apiUrl}/checkout`, {
            headers: { Authorization: tc.invalidToken! },
            data: { items: [{ id: 1, name: 'Test', price: 100000, quantity: 1 }], total_amount: 100000 },
          });
          expect(tc.expectedStatuses!).toContain(res.status());
          break;
        }

        case 'success_back_to_home': {
          await loginCustomer(page);
          await addProductsAndGoToCheckout(page, tc.productIndices!);

          await page.getByRole('button', { name: 'Xác Nhận Thanh Toán' }).click();
          await expect(page.getByRole('heading', { name: 'Thanh toán thành công!' })).toBeVisible();
          await page.getByRole('button', { name: 'Quay lại trang chủ' }).click();
          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}${tc.expectedUrl}`);
          break;
        }

        case 'empty_cart_checkout_view': {
          await loginCustomer(page);
          await page.goto(`${CONFIG.storefrontUrl}/checkout`);
          await expect(page.locator('ul.list-disc li')).toHaveCount(0);
          await expect(page.locator('input[type="number"]')).toHaveValue('0');
          break;
        }
      }
    });
  }
});
