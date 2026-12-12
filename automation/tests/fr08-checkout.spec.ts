import { test, expect, Page } from '@playwright/test';
import { CONFIG } from '../utils/config';
import { loadJsonData } from '../utils/dataLoader';
import { LoginPage } from '../pages/LoginPage';
import { CheckoutPage } from '../pages/CheckoutPage';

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
  couponCode?: string;
  expectedError?: string;
}

const testCases = loadJsonData<CheckoutTestCase[]>('fr08-checkout.json');

async function loginCustomer(page: Page): Promise<void> {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(
    CONFIG.seedAccounts.customer.email,
    CONFIG.seedAccounts.customer.password
  );
  await expect(page).toHaveURL(`${CONFIG.storefrontUrl}/`);
}

test.describe('FR-08: Checkout', () => {
  for (const tc of testCases) {
    test(`${tc.id} [${tc.type}] - ${tc.title}`, async ({ page, request }) => {
      const checkoutPage = new CheckoutPage(page);

      switch (tc.scenario) {
        case 'display_single_item':
        case 'display_multiple_items': {
          await loginCustomer(page);
          await checkoutPage.addProductsAndGoToCheckout(tc.productIndices!);

          await expect(checkoutPage.confirmOrderHeading).toBeVisible();
          await expect(checkoutPage.orderItems).toHaveCount(tc.productIndices!.length);
          const displayedTotal = Number(await checkoutPage.totalAmountInput.inputValue());
          expect(displayedTotal).toBeGreaterThan(0);
          break;
        }

        case 'checkout_success': {
          await loginCustomer(page);
          await checkoutPage.addProductsAndGoToCheckout(tc.productIndices!);

          await checkoutPage.confirmCheckoutButton.click();
          await expect(
            page.getByRole('heading', { name: tc.expectedSuccessHeading! })
          ).toBeVisible();
          await expect(checkoutPage.thankYouText).toBeVisible();
          break;
        }

        case 'guest_cart_checkout_redirect': {
          await checkoutPage.gotoHome();
          await checkoutPage.addProductsToCart([tc.productIndices![0]]);
          await checkoutPage.openCart();

          const dialogMessage = await checkoutPage.clickAndCaptureDialog(
            checkoutPage.proceedToCheckoutButton
          );
          expect(dialogMessage).toContain(tc.expectedAlert!);
          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}${tc.expectedUrl}`);
          break;
        }

        case 'guest_direct_checkout_blocked': {
          await checkoutPage.gotoCheckoutDirectly();

          const dialogMessage = await checkoutPage.clickAndCaptureDialog(
            checkoutPage.confirmCheckoutButton
          );
          await expect(checkoutPage.successHeading).not.toBeVisible();
          expect(dialogMessage).toContain('Lỗi khi thanh toán');
          break;
        }

        case 'total_not_editable': {
          await loginCustomer(page);
          await checkoutPage.addProductsAndGoToCheckout(tc.productIndices!);

          // Per FR-08: total amount must not be directly editable by user
          const isReadOnlyOrDisabled = await checkoutPage.totalAmountInput.evaluate(
            (el: HTMLInputElement) => el.readOnly || el.disabled
          );
          expect(isReadOnlyOrDisabled).toBe(true);
          break;
        }

        case 'cart_cleared_after_checkout': {
          await loginCustomer(page);
          await checkoutPage.addProductsAndGoToCheckout(tc.productIndices!);

          await checkoutPage.confirmCheckoutButton.click();
          await expect(checkoutPage.successHeading).toBeVisible();

          // Navigate back to Cart via SPA header link; cart should be empty per FR-08
          await checkoutPage.openCart();
          await expect(checkoutPage.emptyCartText).toBeVisible();
          break;
        }

        case 'tampered_total_rejected': {
          await loginCustomer(page);
          await checkoutPage.addProductsAndGoToCheckout(tc.productIndices!);

          const originalTotal = Number(await checkoutPage.totalAmountInput.inputValue());
          expect(originalTotal).toBeGreaterThan(tc.tamperedTotal!);

          await checkoutPage.totalAmountInput.fill(String(tc.tamperedTotal!));
          const [checkoutResp] = await Promise.all([
            page.waitForResponse(
              (res) => res.url().includes('/api/checkout') && res.request().method() === 'POST'
            ),
            checkoutPage.confirmCheckoutButton.click(),
          ]);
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
            data: {
              items: [{ id: 1, name: 'Test', price: 100000, quantity: 1 }],
              total_amount: 100000,
            },
          });
          expect(tc.expectedStatuses!).toContain(res.status());
          break;
        }

        case 'api_invalid_token': {
          const res = await request.post(`${CONFIG.apiUrl}/checkout`, {
            headers: { Authorization: tc.invalidToken! },
            data: {
              items: [{ id: 1, name: 'Test', price: 100000, quantity: 1 }],
              total_amount: 100000,
            },
          });
          expect(tc.expectedStatuses!).toContain(res.status());
          break;
        }

        case 'success_back_to_home': {
          await loginCustomer(page);
          await checkoutPage.addProductsAndGoToCheckout(tc.productIndices!);

          await checkoutPage.confirmCheckoutButton.click();
          await expect(checkoutPage.successHeading).toBeVisible();
          await checkoutPage.backToHomeButton.click();
          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}${tc.expectedUrl}`);
          break;
        }

        case 'empty_cart_checkout_view': {
          await loginCustomer(page);
          await checkoutPage.gotoCheckoutDirectly();
          await expect(checkoutPage.orderItems).toHaveCount(0);
          await expect(checkoutPage.totalAmountInput).toHaveValue('0');
          break;
        }

        case 'invalid_coupon_error': {
          await loginCustomer(page);
          await checkoutPage.addProductsAndGoToCheckout(tc.productIndices!);

          const originalTotal = await checkoutPage.totalAmountInput.inputValue();
          await checkoutPage.couponInput.fill(tc.couponCode!);
          await Promise.all([
            page.waitForResponse(
              (res) => res.url().includes('/api/apply-coupon') && res.request().method() === 'POST'
            ),
            checkoutPage.applyCouponButton.click(),
          ]);

          await expect(page.getByText(tc.expectedError!)).toBeVisible();
          await expect(checkoutPage.totalAmountInput).toHaveValue(originalTotal);
          break;
        }

        case 'api_negative_total_rejected': {
          const loginRes = await request.post(`${CONFIG.apiUrl}/login`, {
            data: CONFIG.seedAccounts.customer,
          });
          expect(loginRes.status()).toBe(200);
          const { token } = await loginRes.json();

          const res = await request.post(`${CONFIG.apiUrl}/checkout`, {
            headers: { Authorization: `Bearer ${token}` },
            data: {
              items: [{ id: 1, name: 'Negative Total Test', price: 100000, quantity: 1 }],
              total_amount: tc.tamperedTotal!,
            },
          });
          expect(tc.expectedStatuses!).toContain(res.status());
          break;
        }

        case 'checkout_persists_order_record': {
          await loginCustomer(page);
          await checkoutPage.addProductsAndGoToCheckout(tc.productIndices!);

          const [checkoutResp] = await Promise.all([
            page.waitForResponse(
              (res) => res.url().includes('/api/checkout') && res.request().method() === 'POST'
            ),
            checkoutPage.confirmCheckoutButton.click(),
          ]);
          expect([200, 201]).toContain(checkoutResp.status());
          const { orderId } = await checkoutResp.json();
          await expect(checkoutPage.successHeading).toBeVisible();

          const token = await page.evaluate(() => localStorage.getItem('token'));
          const myOrdersRes = await request.get(`${CONFIG.apiUrl}/orders/my-orders`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          expect(myOrdersRes.status()).toBe(200);
          const myOrders: Array<{ id: number; status: string }> = await myOrdersRes.json();
          const created = myOrders.find((o) => o.id === orderId);
          expect(created).toBeDefined();
          expect(created?.status).toBe('pending');
          break;
        }
      }
    });
  }
});
