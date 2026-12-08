import type { Locator, Page, Request, Response } from '@playwright/test';

function isProductsRequest(request: Request): boolean {
  return request.method() === 'GET' && new URL(request.url()).pathname === '/api/products';
}

export class HomePage {
  private readonly main: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productNames: Locator;
  readonly productCards: Locator;
  readonly searchResultLine: Locator;
  readonly loadingIndicator: Locator;
  readonly h1Headings: Locator;

  constructor(private readonly page: Page) {
    this.main = page.getByRole('main');
    this.searchInput = this.main.getByPlaceholder('Tìm kiếm...', { exact: true });
    this.searchButton = this.main.getByRole('button', { name: 'Tìm', exact: true });
    this.productNames = this.main.getByRole('heading', { level: 2 });
    // The card is the immediate parent of its product heading.
    this.productCards = this.productNames.locator('..');
    this.searchResultLine = this.main.getByText(/^Kết quả tìm kiếm cho:/);
    this.loadingIndicator = this.main.getByRole('progressbar')
      .or(this.main.getByRole('status').filter({ hasText: /đang tải|loading/i }))
      .or(this.main.getByText(/^(?:đang tải|loading)/i))
      .filter({ visible: true })
      .first();
    this.h1Headings = page.getByRole('heading', { level: 1, includeHidden: true });
  }

  productCard(name: string): Locator {
    const heading = this.page.getByRole('heading', { level: 2, name, exact: true });
    return this.productCards.filter({ has: heading });
  }

  productPrice(name: string): Locator {
    return this.productCard(name).getByRole('paragraph');
  }

  productImage(name: string): Locator {
    const card = this.productCard(name);
    // An img with empty alt has a presentational role.
    return card.getByRole('img').or(card.locator('img'));
  }

  emptyState(messagePattern: RegExp): { region: Locator; message: Locator; illustration: Locator } {
    const message = this.main.getByText(messagePattern);
    const region = message.locator('..');
    const illustration = region.getByRole('img')
      .or(region.locator('img, svg'))
      .filter({ visible: true })
      .first();
    return { region, message, illustration };
  }

  getH1Count(): Promise<number> {
    return this.h1Headings.count();
  }

  async goto(baseUrl = 'http://localhost:5173'): Promise<Response> {
    const [response] = await Promise.all([
      this.page.waitForResponse(response => isProductsRequest(response.request())),
      this.page.goto(new URL('/', baseUrl).href),
    ]);
    return response;
  }

  async search(keyword: string): Promise<Response> {
    await this.searchInput.fill(keyword);
    // Capture the new request so an earlier response cannot satisfy this search.
    const [request] = await Promise.all([
      this.page.waitForRequest(isProductsRequest),
      this.searchButton.click(),
    ]);
    const response = await request.response();
    if (!response) {
      throw new Error('GET /api/products finished without a response');
    }
    return response;
  }
}
