import type { Page, Route } from '@playwright/test';
import searchCases from '../data/fr05-search.json';
import { expect, test } from '../fixtures';
import { resetDb } from '../helpers/db';
import { HomePage } from '../pages/HomePage';

type Keyword = string | { char: string; times: number };

function expandKeyword(keyword: Keyword): string {
  return typeof keyword === 'string' ? keyword : keyword.char.repeat(keyword.times);
}

async function checkInitialLoading(page: Page, home: HomePage): Promise<void> {
  const productsUrl = (url: URL) => url.pathname === '/api/products';
  let releaseRequest!: () => void;
  const pending = new Promise<void>(resolve => {
    releaseRequest = resolve;
  });
  const holdResponse = async (route: Route) => {
    await pending;
    await route.continue();
  };

  await page.route(productsUrl, holdResponse);
  try {
    await Promise.all([
      home.goto(),
      expect.soft(home.loadingIndicator, 'Hiện loading khi đang tải sản phẩm').toBeVisible()
        .finally(releaseRequest),
    ]);
  } finally {
    releaseRequest();
    await page.unroute(productsUrl, holdResponse);
  }
}

for (const { id, title, keyword, catalogProducts, expected } of searchCases) {
  test(`${id} — ${title}`, async ({ page }) => {
    const searchTerm = expandKeyword(keyword);
    const home = new HomePage(page);

    try {
      if (catalogProducts !== undefined) {
        await resetDb(catalogProducts);
      }

      if (expected.loadingState === 'visibleWhilePending') {
        await checkInitialLoading(page, home);
      } else {
        await home.goto();
      }

      const response = await home.search(searchTerm);
      expect.soft(response.status(), 'HTTP status của API tìm kiếm').toBe(expected.apiStatus);
      expect.soft(new URL(response.url()).searchParams.get('search'), 'Từ khóa gửi đến API').toBe(searchTerm);

      await expect.soft(home.productCards, 'Số thẻ sản phẩm').toHaveCount(expected.products.length);
      for (const { name, price } of expected.products) {
        await expect.soft(home.productCard(name), `Thẻ sản phẩm ${name}`).toHaveCount(1);
        if (price !== undefined) {
          await expect.soft(home.productPrice(name), `Giá của ${name}`).toHaveText(price);
        }
      }

      if (expected.keywordShownAsText !== undefined) {
        const text = expandKeyword(expected.keywordShownAsText);
        await expect.soft(home.searchResultLine, 'Từ khóa hiển thị nguyên văn')
          .toHaveText(`Kết quả tìm kiếm cho: ${text}`, { useInnerText: true });
      }

      if (expected.emptyState) {
        const { messagePattern, messageFlags, hasIllustration } = expected.emptyState;
        const { message, illustration } = home.emptyState(new RegExp(messagePattern, messageFlags));
        await expect.soft(message, 'Thông báo không có kết quả').toBeVisible();
        if (hasIllustration) {
          await expect.soft(illustration, 'Hình minh họa khi không có kết quả').toBeVisible();
        }
      }

      if (expected.h1Count !== undefined) {
        await expect.soft(home.h1Headings, 'Số heading cấp 1').toHaveCount(expected.h1Count);
      }

      if (expected.imageAlt) {
        const { subject, pattern } = expected.imageAlt;
        await expect.soft(home.productImage(subject), `Alt của ảnh ${subject}`)
          .toHaveAttribute('alt', new RegExp(pattern));
      }
    } finally {
      if (catalogProducts !== undefined) {
        await resetDb();
      }
    }
  });
}
