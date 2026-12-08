import type { Locator, Page } from '@playwright/test';

export class ProfilePage {
  readonly historyHeading: Locator;
  readonly ordersTable: Locator;
  readonly orderRows: Locator;
  readonly loginPrompt: Locator;
  readonly h1Headings: Locator;
  private readonly history: Locator;

  constructor(private readonly page: Page) {
    const main = page.getByRole('main');
    this.historyHeading = main.getByRole('heading', {
      level: 2,
      name: 'Lịch sử đơn hàng',
      exact: true,
    });
    this.history = this.historyHeading.locator('..');
    this.ordersTable = this.history.getByRole('table');
    this.orderRows = this.ordersTable.getByRole('row').filter({
      has: page.getByRole('cell'),
    });
    this.loginPrompt = main.getByText('Vui lòng đăng nhập', { exact: true });
    this.h1Headings = page.getByRole('heading', { level: 1, includeHidden: true });
  }

  async goto(baseUrl = 'http://localhost:5173'): Promise<void> {
    await this.page.goto(new URL('/profile', baseUrl).href);
  }

  async gotoAndWaitForOrders(baseUrl = 'http://localhost:5173'): Promise<void> {
    const [response] = await Promise.all([
      this.page.waitForResponse(response =>
        response.request().method() === 'GET'
        && new URL(response.url()).pathname === '/api/orders/my-orders'),
      this.goto(baseUrl),
    ]);
    if (!response.ok()) {
      throw new Error(`GET /api/orders/my-orders failed: HTTP ${response.status()}`);
    }

    // Profile initially renders the empty message while the request is pending.
    const data: unknown = await response.json();
    const orders = Array.isArray(data) ? data : (data as { orders?: unknown } | null)?.orders;
    if (!Array.isArray(orders)) {
      throw new Error('GET /api/orders/my-orders did not return an order list');
    }
    if (orders.length > 0) {
      await this.orderRows.first().waitFor();
    } else {
      await this.emptyStateMessage().waitFor();
    }
  }

  emptyStateMessage(pattern: RegExp = /chưa có đơn hàng/i): Locator {
    return this.history.getByText(pattern);
  }

  emptyStateIcon(pattern: RegExp): Locator {
    const message = this.emptyStateMessage(pattern);
    const graphics = this.page.getByRole('img').or(this.page.locator('img, svg'));
    // Exclude the entire history panel when the message has no dedicated wrapper.
    const wrapper = message.locator('..').filter({
      hasNot: this.page.getByRole('heading', { name: 'Lịch sử đơn hàng', exact: true }),
    });
    return message.locator(graphics).or(wrapper.locator(graphics)).filter({ visible: true });
  }

  orderRow(orderId: number): Locator {
    return this.orderRows.filter({
      has: this.page.getByRole('cell', { name: `#${orderId}`, exact: true }),
    });
  }

  orderDate(orderId: number): Locator {
    return this.orderRow(orderId).getByRole('cell').nth(1);
  }

  orderTotal(orderId: number): Locator {
    return this.orderRow(orderId).getByRole('cell').nth(2);
  }

  orderStatus(orderId: number): Locator {
    return this.orderRow(orderId).getByRole('cell').nth(3);
  }

  cancelButton(orderId: number): Locator {
    return this.orderRow(orderId).getByRole('button', { name: 'Hủy đơn', exact: true });
  }
}
