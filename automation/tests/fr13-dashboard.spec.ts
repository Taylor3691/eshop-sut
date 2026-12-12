import { test, expect, Page, APIRequestContext } from '@playwright/test';
import { CONFIG } from '../utils/config';
import { loadJsonData } from '../utils/dataLoader';

interface DashboardTestCase {
  id: string;
  title: string;
  type: 'positive' | 'negative' | 'edge';
  scenario: string;
  email?: string;
  password?: string;
  expectedAlert?: string;
  fakeToken?: string;
  orderAmount?: number;
}

interface OrderRecord {
  id: number;
  total_amount: number;
  status: string;
}

const testCases = loadJsonData<DashboardTestCase[]>('fr13-dashboard.json');

async function loginAdminUI(page: Page) {
  await page.goto(CONFIG.adminUrl);
  await page.getByPlaceholder('Email').fill(CONFIG.seedAccounts.admin.email);
  await page.getByPlaceholder('Password').fill(CONFIG.seedAccounts.admin.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
}

async function getAdminToken(request: APIRequestContext): Promise<string> {
  const res = await request.post(`${CONFIG.apiUrl}/login`, {
    data: CONFIG.seedAccounts.admin,
  });
  const body = await res.json();
  return body.token;
}

async function getCustomerToken(request: APIRequestContext): Promise<string> {
  const res = await request.post(`${CONFIG.apiUrl}/login`, {
    data: CONFIG.seedAccounts.customer,
  });
  const body = await res.json();
  return body.token;
}

function parseCurrencyNumber(text: string): number {
  const digits = text.replace(/[^\d]/g, '');
  return Number(digits || '0');
}

test.describe('FR-13: Admin Dashboard', () => {
  for (const tc of testCases) {
    test(`${tc.id} [${tc.type}] - ${tc.title}`, async ({ page, request }) => {
      switch (tc.scenario) {
        case 'admin_login_dashboard': {
          await page.goto(CONFIG.adminUrl);
          await page.getByPlaceholder('Email').fill(tc.email!);
          await page.getByPlaceholder('Password').fill(tc.password!);
          await page.getByRole('button', { name: 'Login' }).click();

          await expect(page.getByRole('heading', { name: 'EShop Admin' })).toBeVisible();
          await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
          const token = await page.evaluate(() => localStorage.getItem('adminToken'));
          expect(token).toBeTruthy();
          break;
        }

        case 'dashboard_cards_visible': {
          await loginAdminUI(page);
          await expect(page.getByRole('heading', { name: 'Tổng doanh thu (Delivered)' })).toBeVisible();
          await expect(page.getByRole('heading', { name: 'Tổng số đơn hàng' })).toBeVisible();
          await expect(page.locator('.text-green-600')).toContainText('₫');
          break;
        }

        case 'total_orders_matches_api': {
          const adminToken = await getAdminToken(request);
          const ordersRes = await request.get(`${CONFIG.apiUrl}/admin/orders`, {
            headers: { Authorization: `Bearer ${adminToken}` },
          });
          const orders: OrderRecord[] = await ordersRes.json();

          await loginAdminUI(page);
          const totalOrdersCard = page.locator('div.bg-white', { hasText: 'Tổng số đơn hàng' }).locator('p');
          await expect(totalOrdersCard).toHaveText(String(orders.length));
          break;
        }

        case 'delivered_revenue_exact': {
          const adminToken = await getAdminToken(request);
          const ordersRes = await request.get(`${CONFIG.apiUrl}/admin/orders`, {
            headers: { Authorization: `Bearer ${adminToken}` },
          });
          const orders: OrderRecord[] = await ordersRes.json();
          const expectedRevenue = orders
            .filter((o) => o.status === 'delivered')
            .reduce((sum, o) => sum + Number(o.total_amount), 0);

          await loginAdminUI(page);
          const revenueText = await page
            .locator('div.bg-white', { hasText: 'Tổng doanh thu (Delivered)' })
            .locator('p')
            .innerText();
          const displayedRevenue = parseCurrencyNumber(revenueText);

          // Per FR-13: revenue must be 1x sum of delivered orders
          expect(displayedRevenue).toBe(expectedRevenue);
          break;
        }

        case 'non_admin_blocked': {
          await page.goto(CONFIG.adminUrl);
          let alertMsg = '';
          page.once('dialog', async (dialog) => {
            alertMsg = dialog.message();
            await dialog.accept();
          });

          await page.getByPlaceholder('Email').fill(tc.email!);
          await page.getByPlaceholder('Password').fill(tc.password!);
          await page.getByRole('button', { name: 'Login' }).click();

          await page.waitForTimeout(500);
          expect(alertMsg).toContain(tc.expectedAlert!);
          await expect(page.getByRole('heading', { name: 'Admin Login' })).toBeVisible();
          await expect(page.getByRole('heading', { name: 'Dashboard' })).not.toBeVisible();
          break;
        }

        case 'invalid_admin_credentials': {
          await page.goto(CONFIG.adminUrl);
          let alertMsg = '';
          page.once('dialog', async (dialog) => {
            alertMsg = dialog.message();
            await dialog.accept();
          });

          await page.getByPlaceholder('Email').fill(tc.email!);
          await page.getByPlaceholder('Password').fill(tc.password!);
          await page.getByRole('button', { name: 'Login' }).click();

          await page.waitForTimeout(500);
          expect(alertMsg).toContain(tc.expectedAlert!);
          await expect(page.getByRole('heading', { name: 'Admin Login' })).toBeVisible();
          break;
        }

        case 'unauthenticated_login_screen': {
          await page.goto(CONFIG.adminUrl);
          await expect(page.getByRole('heading', { name: 'Admin Login' })).toBeVisible();
          await expect(page.getByRole('heading', { name: 'Tổng doanh thu (Delivered)' })).not.toBeVisible();
          break;
        }

        case 'invalid_stored_token': {
          await page.goto(CONFIG.adminUrl);
          await page.evaluate((t) => localStorage.setItem('adminToken', t), tc.fakeToken!);
          await page.reload();

          await expect(page.getByRole('heading', { name: 'Admin Login' })).toBeVisible();
          const storedToken = await page.evaluate(() => localStorage.getItem('adminToken'));
          expect(storedToken).toBeNull();
          break;
        }

        case 'pending_order_metrics': {
          await loginAdminUI(page);
          const beforeOrders = Number(
            await page.locator('div.bg-white', { hasText: 'Tổng số đơn hàng' }).locator('p').innerText()
          );
          const beforeRevenue = parseCurrencyNumber(
            await page.locator('div.bg-white', { hasText: 'Tổng doanh thu (Delivered)' }).locator('p').innerText()
          );

          const customerToken = await getCustomerToken(request);
          const createRes = await request.post(`${CONFIG.apiUrl}/checkout`, {
            headers: { Authorization: `Bearer ${customerToken}` },
            data: {
              items: [{ id: 1, name: 'Test Product', price: tc.orderAmount!, quantity: 1 }],
              total_amount: tc.orderAmount!,
            },
          });
          expect(createRes.status()).toBe(201);

          await page.reload();
          await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
          const afterOrders = Number(
            await page.locator('div.bg-white', { hasText: 'Tổng số đơn hàng' }).locator('p').innerText()
          );
          const afterRevenue = parseCurrencyNumber(
            await page.locator('div.bg-white', { hasText: 'Tổng doanh thu (Delivered)' }).locator('p').innerText()
          );

          expect(afterOrders).toBe(beforeOrders + 1);
          expect(afterRevenue).toBe(beforeRevenue);
          break;
        }

        case 'canceled_order_excluded': {
          await loginAdminUI(page);
          const beforeRevenue = parseCurrencyNumber(
            await page.locator('div.bg-white', { hasText: 'Tổng doanh thu (Delivered)' }).locator('p').innerText()
          );

          const customerToken = await getCustomerToken(request);
          const adminToken = await getAdminToken(request);
          const createRes = await request.post(`${CONFIG.apiUrl}/checkout`, {
            headers: { Authorization: `Bearer ${customerToken}` },
            data: {
              items: [{ id: 1, name: 'Cancel Product', price: tc.orderAmount!, quantity: 1 }],
              total_amount: tc.orderAmount!,
            },
          });
          const { orderId } = await createRes.json();

          await request.put(`${CONFIG.apiUrl}/admin/orders/${orderId}/status`, {
            headers: { Authorization: `Bearer ${adminToken}` },
            data: { status: 'canceled' },
          });

          await page.reload();
          await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
          const afterRevenue = parseCurrencyNumber(
            await page.locator('div.bg-white', { hasText: 'Tổng doanh thu (Delivered)' }).locator('p').innerText()
          );
          expect(afterRevenue).toBe(beforeRevenue);
          break;
        }

        case 'delivered_order_revenue_delta': {
          await loginAdminUI(page);
          const beforeRevenue = parseCurrencyNumber(
            await page.locator('div.bg-white', { hasText: 'Tổng doanh thu (Delivered)' }).locator('p').innerText()
          );

          const customerToken = await getCustomerToken(request);
          const adminToken = await getAdminToken(request);
          const createRes = await request.post(`${CONFIG.apiUrl}/checkout`, {
            headers: { Authorization: `Bearer ${customerToken}` },
            data: {
              items: [{ id: 1, name: 'Delivered Product', price: tc.orderAmount!, quantity: 1 }],
              total_amount: tc.orderAmount!,
            },
          });
          const { orderId } = await createRes.json();

          // Transition pending -> confirmed -> shipping -> delivered
          for (const nextStatus of ['confirmed', 'shipping', 'delivered']) {
            await request.put(`${CONFIG.apiUrl}/admin/orders/${orderId}/status`, {
              headers: { Authorization: `Bearer ${adminToken}` },
              data: { status: nextStatus },
            });
          }

          await page.reload();
          await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
          const afterRevenue = parseCurrencyNumber(
            await page.locator('div.bg-white', { hasText: 'Tổng doanh thu (Delivered)' }).locator('p').innerText()
          );

          // Per FR-13: delivered revenue must increase by exactly 1x orderAmount
          expect(afterRevenue - beforeRevenue).toBe(tc.orderAmount!);
          break;
        }

        case 'admin_logout': {
          await loginAdminUI(page);
          await page.getByText('Đăng xuất').click();
          await expect(page.getByRole('heading', { name: 'Admin Login' })).toBeVisible();
          const token = await page.evaluate(() => localStorage.getItem('adminToken'));
          expect(token).toBeNull();
          break;
        }
      }
    });
  }
});
