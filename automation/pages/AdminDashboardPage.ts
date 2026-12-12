import { expect, Locator, Page } from '@playwright/test';
import { CONFIG } from '../utils/config';

export class AdminDashboardPage {
  readonly page: Page;
  readonly loginHeading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly sidebarHeading: Locator;
  readonly dashboardHeading: Locator;
  readonly revenueCardHeading: Locator;
  readonly totalOrdersCardHeading: Locator;
  readonly deliveredRevenueValue: Locator;
  readonly totalOrdersValue: Locator;
  readonly logoutItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginHeading = page.getByRole('heading', { name: 'Admin Login' });
    this.emailInput = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.sidebarHeading = page.getByRole('heading', { name: 'EShop Admin' });
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
    this.revenueCardHeading = page.getByRole('heading', {
      name: 'Tổng doanh thu (Delivered)',
    });
    this.totalOrdersCardHeading = page.getByRole('heading', {
      name: 'Tổng số đơn hàng',
    });
    this.deliveredRevenueValue = this.revenueCardHeading.locator('..').locator('p');
    this.totalOrdersValue = this.totalOrdersCardHeading.locator('..').locator('p');
    this.logoutItem = page.getByText('Đăng xuất');
  }

  async goto(): Promise<void> {
    await this.page.goto(CONFIG.adminUrl);
  }

  async fillLoginForm(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async loginAsAdmin(
    email: string = CONFIG.seedAccounts.admin.email,
    password: string = CONFIG.seedAccounts.admin.password
  ): Promise<void> {
    await this.goto();
    await this.fillLoginForm(email, password);
    await Promise.all([
      this.page.waitForResponse(
        (res) =>
          res.url().includes('/api/admin/orders') &&
          res.request().method() === 'GET' &&
          res.status() === 200
      ),
      this.loginButton.click(),
    ]);
    await expect(this.dashboardHeading).toBeVisible();
  }

  async reloadAndWaitForOrders(): Promise<void> {
    await Promise.all([
      this.page.waitForResponse(
        (res) =>
          res.url().includes('/api/admin/orders') &&
          res.request().method() === 'GET' &&
          res.status() === 200
      ),
      this.page.reload(),
    ]);
    await expect(this.dashboardHeading).toBeVisible();
  }

  async submitLoginAndCaptureAlert(email: string, password: string): Promise<string> {
    await this.fillLoginForm(email, password);
    const dialogPromise = this.page.waitForEvent('dialog');
    const clickPromise = this.loginButton.click();
    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();
    await clickPromise;
    return message;
  }

  async getTotalOrdersCount(): Promise<number> {
    const text = await this.totalOrdersValue.innerText();
    return Number(text.trim());
  }

  async getDeliveredRevenue(): Promise<number> {
    const text = await this.deliveredRevenueValue.innerText();
    const digits = text.replace(/[^\d]/g, '');
    return Number(digits || '0');
  }
}
