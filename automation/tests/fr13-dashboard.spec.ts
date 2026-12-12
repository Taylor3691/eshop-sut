import { test, expect, APIRequestContext } from '@playwright/test';
import { CONFIG } from '../utils/config';
import { loadJsonData } from '../utils/dataLoader';
import { AdminDashboardPage } from '../pages/AdminDashboardPage';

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
  expectedStatuses?: number[];
}

interface OrderRecord {
  id: number;
  total_amount: number;
  status: string;
}

const testCases = loadJsonData<DashboardTestCase[]>('fr13-dashboard.json');

async function getAdminToken(request: APIRequestContext): Promise<string> {
  const res = await request.post(`${CONFIG.apiUrl}/login`, {
    data: CONFIG.seedAccounts.admin,
  });
  expect(res.status()).toBe(200);
  const body = await res.json();
  return body.token;
}

async function getCustomerToken(request: APIRequestContext): Promise<string> {
  const res = await request.post(`${CONFIG.apiUrl}/login`, {
    data: CONFIG.seedAccounts.customer,
  });
  expect(res.status()).toBe(200);
  const body = await res.json();
  return body.token;
}

test.describe('FR-13: Admin Dashboard', () => {
  for (const tc of testCases) {
    test(`${tc.id} [${tc.type}] - ${tc.title}`, async ({ page, request }) => {
      const adminPage = new AdminDashboardPage(page);

      switch (tc.scenario) {
        case 'admin_login_dashboard': {
          await adminPage.loginAsAdmin(tc.email!, tc.password!);

          await expect(adminPage.sidebarHeading).toBeVisible();
          await expect(adminPage.dashboardHeading).toBeVisible();
          const token = await page.evaluate(() => localStorage.getItem('adminToken'));
          expect(token).toBeTruthy();
          break;
        }

        case 'dashboard_cards_visible': {
          await adminPage.loginAsAdmin();
          await expect(adminPage.revenueCardHeading).toBeVisible();
          await expect(adminPage.totalOrdersCardHeading).toBeVisible();
          await expect(adminPage.deliveredRevenueValue).toContainText('₫');
          break;
        }

        case 'total_orders_matches_api': {
          const adminToken = await getAdminToken(request);
          const ordersRes = await request.get(`${CONFIG.apiUrl}/admin/orders`, {
            headers: { Authorization: `Bearer ${adminToken}` },
          });
          expect(ordersRes.status()).toBe(200);
          const orders: OrderRecord[] = await ordersRes.json();

          await adminPage.loginAsAdmin();
          await expect(adminPage.totalOrdersValue).toHaveText(String(orders.length));
          break;
        }

        case 'delivered_revenue_exact': {
          const adminToken = await getAdminToken(request);
          const ordersRes = await request.get(`${CONFIG.apiUrl}/admin/orders`, {
            headers: { Authorization: `Bearer ${adminToken}` },
          });
          expect(ordersRes.status()).toBe(200);
          const orders: OrderRecord[] = await ordersRes.json();
          const expectedRevenue = orders
            .filter((o) => o.status === 'delivered')
            .reduce((sum, o) => sum + Number(o.total_amount), 0);

          await adminPage.loginAsAdmin();
          const displayedRevenue = await adminPage.getDeliveredRevenue();

          // Per FR-13: revenue must be 1x sum of delivered orders
          expect(displayedRevenue).toBe(expectedRevenue);
          break;
        }

        case 'non_admin_blocked': {
          await adminPage.goto();
          const alertMsg = await adminPage.submitLoginAndCaptureAlert(
            tc.email!,
            tc.password!
          );

          expect(alertMsg).toContain(tc.expectedAlert!);
          await expect(adminPage.loginHeading).toBeVisible();
          await expect(adminPage.dashboardHeading).not.toBeVisible();
          break;
        }

        case 'invalid_admin_credentials': {
          await adminPage.goto();
          const alertMsg = await adminPage.submitLoginAndCaptureAlert(
            tc.email!,
            tc.password!
          );

          expect(alertMsg).toContain(tc.expectedAlert!);
          await expect(adminPage.loginHeading).toBeVisible();
          break;
        }

        case 'unauthenticated_login_screen': {
          await adminPage.goto();
          await expect(adminPage.loginHeading).toBeVisible();
          await expect(adminPage.revenueCardHeading).not.toBeVisible();
          break;
        }

        case 'invalid_stored_token': {
          await adminPage.goto();
          await page.evaluate((t) => localStorage.setItem('adminToken', t), tc.fakeToken!);
          await page.reload();

          await expect(adminPage.loginHeading).toBeVisible();
          const storedToken = await page.evaluate(() => localStorage.getItem('adminToken'));
          expect(storedToken).toBeNull();
          break;
        }

        case 'pending_order_metrics': {
          await adminPage.loginAsAdmin();
          const beforeOrders = await adminPage.getTotalOrdersCount();
          const beforeRevenue = await adminPage.getDeliveredRevenue();

          const customerToken = await getCustomerToken(request);
          const createRes = await request.post(`${CONFIG.apiUrl}/checkout`, {
            headers: { Authorization: `Bearer ${customerToken}` },
            data: {
              items: [{ id: 1, name: 'Test Product', price: tc.orderAmount!, quantity: 1 }],
              total_amount: tc.orderAmount!,
            },
          });
          // EShop backend returns HTTP 200 on POST /api/checkout (accept 200/201 for setup)
          expect([200, 201]).toContain(createRes.status());

          await adminPage.reloadAndWaitForOrders();
          const afterOrders = await adminPage.getTotalOrdersCount();
          const afterRevenue = await adminPage.getDeliveredRevenue();

          expect(afterOrders).toBe(beforeOrders + 1);
          expect(afterRevenue).toBe(beforeRevenue);
          break;
        }

        case 'canceled_order_excluded': {
          await adminPage.loginAsAdmin();
          const beforeRevenue = await adminPage.getDeliveredRevenue();

          const customerToken = await getCustomerToken(request);
          const adminToken = await getAdminToken(request);
          const createRes = await request.post(`${CONFIG.apiUrl}/checkout`, {
            headers: { Authorization: `Bearer ${customerToken}` },
            data: {
              items: [{ id: 1, name: 'Cancel Product', price: tc.orderAmount!, quantity: 1 }],
              total_amount: tc.orderAmount!,
            },
          });
          expect([200, 201]).toContain(createRes.status());
          const { orderId } = await createRes.json();

          const cancelRes = await request.put(`${CONFIG.apiUrl}/admin/orders/${orderId}/status`, {
            headers: { Authorization: `Bearer ${adminToken}` },
            data: { status: 'canceled' },
          });
          expect(cancelRes.status()).toBe(200);

          await adminPage.reloadAndWaitForOrders();
          const afterRevenue = await adminPage.getDeliveredRevenue();
          expect(afterRevenue).toBe(beforeRevenue);
          break;
        }

        case 'delivered_order_revenue_delta': {
          await adminPage.loginAsAdmin();
          const beforeRevenue = await adminPage.getDeliveredRevenue();

          const customerToken = await getCustomerToken(request);
          const adminToken = await getAdminToken(request);
          const createRes = await request.post(`${CONFIG.apiUrl}/checkout`, {
            headers: { Authorization: `Bearer ${customerToken}` },
            data: {
              items: [{ id: 1, name: 'Delivered Product', price: tc.orderAmount!, quantity: 1 }],
              total_amount: tc.orderAmount!,
            },
          });
          expect([200, 201]).toContain(createRes.status());
          const { orderId } = await createRes.json();

          // Transition pending -> confirmed -> shipping -> delivered
          for (const nextStatus of ['confirmed', 'shipping', 'delivered']) {
            const statusRes = await request.put(`${CONFIG.apiUrl}/admin/orders/${orderId}/status`, {
              headers: { Authorization: `Bearer ${adminToken}` },
              data: { status: nextStatus },
            });
            expect(statusRes.status()).toBe(200);
          }

          await adminPage.reloadAndWaitForOrders();
          const afterRevenue = await adminPage.getDeliveredRevenue();

          // Per FR-13: delivered revenue must increase by exactly 1x orderAmount
          expect(afterRevenue - beforeRevenue).toBe(tc.orderAmount!);
          break;
        }

        case 'admin_logout': {
          await adminPage.loginAsAdmin();
          await adminPage.logoutItem.click();
          await expect(adminPage.loginHeading).toBeVisible();
          const token = await page.evaluate(() => localStorage.getItem('adminToken'));
          expect(token).toBeNull();
          break;
        }

        case 'api_admin_orders_no_token': {
          const res = await request.get(`${CONFIG.apiUrl}/admin/orders`);
          expect(tc.expectedStatuses!).toContain(res.status());
          break;
        }

        case 'api_admin_orders_customer_forbidden': {
          const customerToken = await getCustomerToken(request);
          const res = await request.get(`${CONFIG.apiUrl}/admin/orders`, {
            headers: { Authorization: `Bearer ${customerToken}` },
          });
          expect(tc.expectedStatuses!).toContain(res.status());
          break;
        }

        case 'confirmed_and_shipping_excluded': {
          await adminPage.loginAsAdmin();
          const beforeRevenue = await adminPage.getDeliveredRevenue();

          const customerToken = await getCustomerToken(request);
          const adminToken = await getAdminToken(request);
          const createRes = await request.post(`${CONFIG.apiUrl}/checkout`, {
            headers: { Authorization: `Bearer ${customerToken}` },
            data: {
              items: [{ id: 1, name: 'Shipping Product', price: tc.orderAmount!, quantity: 1 }],
              total_amount: tc.orderAmount!,
            },
          });
          expect([200, 201]).toContain(createRes.status());
          const { orderId } = await createRes.json();

          for (const nextStatus of ['confirmed', 'shipping']) {
            const statusRes = await request.put(`${CONFIG.apiUrl}/admin/orders/${orderId}/status`, {
              headers: { Authorization: `Bearer ${adminToken}` },
              data: { status: nextStatus },
            });
            expect(statusRes.status()).toBe(200);
          }

          await adminPage.reloadAndWaitForOrders();
          const afterRevenue = await adminPage.getDeliveredRevenue();
          expect(afterRevenue).toBe(beforeRevenue);
          break;
        }
      }
    });
  }
});
