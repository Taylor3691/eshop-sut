import { Locator, Page, Response } from '@playwright/test';
import { CONFIG } from '../utils/config';

export class LoginPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorAlert: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { level: 2 });
    this.emailInput = page
      .locator('form div', { has: page.locator('label', { hasText: 'Username' }) })
      .locator('input');
    this.passwordInput = page
      .locator('form div', { has: page.locator('label', { hasText: 'Mật khẩu' }) })
      .locator('input');
    this.submitButton = page.getByRole('button', { name: 'Sign In' });
    this.errorAlert = page.getByText(/Đăng nhập thất bại/i);
    this.logoutButton = page.getByRole('button', { name: 'Thoát' });
  }

  async goto(): Promise<void> {
    await this.page.goto(`${CONFIG.storefrontUrl}/login`);
  }

  async fillCredentials(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillCredentials(email, password);
    await this.submit();
  }

  async submitAndWaitForLoginResponse(): Promise<Response> {
    const [response] = await Promise.all([
      this.page.waitForResponse(
        (res) => res.url().includes('/api/login') && res.request().method() === 'POST'
      ),
      this.submitButton.click(),
    ]);
    return response;
  }
}
