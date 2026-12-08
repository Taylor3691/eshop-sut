import type { Locator, Page, Response } from '@playwright/test';
import { loginAdminUI } from '../helpers/auth';

export class AdminProductsPage {
  readonly fileInput: Locator;
  readonly importButton: Locator;
  readonly importMessage: Locator;
  readonly importErrors: Locator;

  constructor(private readonly page: Page) {
    const importHeading = page.getByRole('heading', { name: '📂 Import sản phẩm từ CSV', exact: true });
    // The heading is in a header row inside the import panel.
    const importPanel = importHeading.locator('..').locator('..');
    // The file input has no associated label.
    this.fileInput = importPanel.locator('input[type="file"]');
    this.importButton = importPanel.getByRole('button', { name: /^Import \d+ sản phẩm$/ });
    this.importMessage = importPanel.getByRole('paragraph').filter({ hasText: /^(?:✅|❌)/ });
    this.importErrors = this.importMessage.locator('..').getByRole('listitem');
  }

  async login(baseUrl = 'http://localhost:5174'): Promise<void> {
    await loginAdminUI(this.page, baseUrl);
  }

  async openProducts(): Promise<void> {
    await this.page.getByText('Sản phẩm', { exact: true }).click();
    await this.fileInput.waitFor({ state: 'visible' });
  }

  async selectCsv(filePath: string): Promise<void> {
    await this.fileInput.setInputFiles(filePath);
  }

  async submitImport(): Promise<Response> {
    const [response] = await Promise.all([
      this.page.waitForResponse(response =>
        response.request().method() === 'POST'
        && new URL(response.url()).pathname === '/api/admin/import-products'),
      this.importButton.click(),
    ]);
    await this.importMessage.waitFor({ state: 'visible' });
    return response;
  }
}
