import type { APIRequestContext, Locator, Page } from '@playwright/test';
import fixture from '../data/fr11-orders.json';
import { expect, test } from '../fixtures';
import { loginUserAPI, loginUserUI } from '../helpers/auth';
import { resetOrders } from '../helpers/db';
import { ProfilePage } from '../pages/ProfilePage';

type HistoryCase = (typeof fixture.cases)[number];
type TabOrder = NonNullable<HistoryCase['expected']['tabOrder']>;
type VisibleOrderOverride = Omit<Partial<typeof fixture.baseVisibleOrder>, 'date' | 'total'> & {
  date?: string | null;
  total?: string | null;
  statusColorDistinct?: boolean;
};

const apiUrl = new URL(fixture.apiDefaults.path, 'http://localhost:3000').href;
const statusLabels = new Map([[fixture.baseVisibleOrder.status, fixture.baseVisibleOrder.statusLabel]]);
for (const row of fixture.cases.flatMap<VisibleOrderOverride>(({ expected }) => expected.visibleOrders ?? [])) {
  if (row.status !== undefined && row.statusLabel !== undefined) {
    statusLabels.set(row.status, row.statusLabel);
  }
}

test.use({ viewport: { width: 1280, height: 720 } });

function readOrders(body: unknown): { id: number; user_id: number }[] | undefined {
  const orders = Array.isArray(body) ? body : (body as { orders?: unknown } | null)?.orders;
  return Array.isArray(orders) ? orders : undefined;
}

async function checkApi(request: APIRequestContext, { request: input, expected }: HistoryCase): Promise<void> {
  const headers: Record<string, string> = {};
  if (input?.headers?.Authorization !== undefined) {
    headers.Authorization = input.headers.Authorization;
  }
  if (input?.tokenUserId !== undefined) {
    expect(input.tokenUserId).toBe(fixture.uiDefaults.signedInUserId);
    headers.Authorization = `Bearer ${await loginUserAPI(request)}`;
  }

  const response = await request.fetch(apiUrl, {
    method: fixture.apiDefaults.method,
    headers,
    params: input?.query,
  });

  if (expected.apiStatusIn) {
    expect(expected.apiStatusIn, 'Mã HTTP khi yêu cầu bị từ chối').toContain(response.status());
    // Rejection responses can have a plain-text body.
    const orders = readOrders(await response.json().catch(() => undefined));
    for (const id of expected.absentOrderIds ?? []) {
      expect(orders?.map(order => order.id) ?? [], `API không trả đơn #${id}`).not.toContain(id);
    }
    return;
  }

  expect(response.status(), 'Mã HTTP của API lịch sử đơn hàng').toBe(expected.apiStatus);
  const orders = readOrders(await response.json());
  expect(orders?.map(({ id, user_id }) => ({ id, user_id }))).toEqual(expected.orders);

  if (expected.sameOrdersAsWithoutQuery) {
    const baseline = await request.fetch(apiUrl, { method: fixture.apiDefaults.method, headers });
    expect(baseline.status(), 'Mã HTTP khi bỏ tham số truy vấn').toBe(expected.apiStatus);
    expect(orders).toEqual(readOrders(await baseline.json()));
  }
}

function readStatusColors(label: Locator) {
  return label.evaluate(element => {
    const { color, backgroundColor } = getComputedStyle(element);
    const cellColor = getComputedStyle(element.closest('td')!).color;
    return { color, backgroundColor, cellColor };
  });
}

async function checkDistinctStatusColor(profile: ProfilePage, status: string, userId: number): Promise<void> {
  const comparisonOrders = [...statusLabels].map(([status, label], index) => ({
    ...fixture.baseOrder,
    id: index + 1,
    user_id: userId,
    status,
    label,
  }));
  await resetOrders(comparisonOrders);
  await profile.gotoAndWaitForOrders();
  await expect(profile.orderRows).toHaveCount(comparisonOrders.length);

  const colors = await Promise.all(comparisonOrders.map(async ({ id, label }) => {
    const badge = profile.orderStatus(id).getByText(label, { exact: true });
    const { color, backgroundColor } = await readStatusColors(badge);
    return [color, backgroundColor];
  }));
  const target = comparisonOrders.findIndex(order => order.status === status);
  for (const [index, color] of colors.entries()) {
    if (index !== target) {
      expect.soft(colors[target], `Màu ${comparisonOrders[target].label} khác màu ${comparisonOrders[index].label}`)
        .not.toEqual(color);
    }
  }
}

async function checkTabOrder(page: Page, profile: ProfilePage, orderIds: number[], expected: TabOrder): Promise<void> {
  for (const id of orderIds) {
    await expect(profile.cancelButton(id)).toBeVisible();
  }
  const start = await page.evaluate(() => document.activeElement === document.body ? 'pageStart' : 'element');
  expect(start).toBe(expected.startFrom);

  const cancelButtonsReached = new Set<number>();
  let previous: { x: number; y: number; height: number; label: string } | undefined;
  let completed = false;
  await page.keyboard.press('Tab');
  const first = await page.evaluateHandle(() => document.activeElement);
  try {
    for (let step = 0; step < 50; step++) {
      const current = await page.evaluate(firstElement => {
        const element = document.activeElement;
        if (!element || element === document.body) return null;
        const { x, y, height } = element.getBoundingClientRect();
        return {
          x: x + window.scrollX,
          y: y + window.scrollY,
          height,
          label: element.textContent?.trim() || element.getAttribute('placeholder') || element.tagName,
          isFirst: element === firstElement,
        };
      }, first);
      if (!current || (step > 0 && current.isFirst)) {
        completed = true;
        break;
      }

      if (previous) {
        const movement = `${previous.label} → ${current.label}`;
        const currentCenter = current.y + current.height / 2;
        const previousCenter = previous.y + previous.height / 2;
        const sameRow = currentCenter >= previous.y && currentCenter <= previous.y + previous.height
          && previousCenter >= current.y && previousCenter <= current.y + current.height;
        if (sameRow) {
          expect.soft(current.x > previous.x ? 'leftToRight' : 'rightToLeft', movement).toBe(expected.withinRow);
        } else {
          expect.soft(current.y > previous.y ? 'topToBottom' : 'bottomToTop', movement).toBe(expected.acrossRows);
        }
      }
      for (const id of orderIds) {
        if (await profile.cancelButton(id).and(page.locator(':focus')).count()) {
          cancelButtonsReached.add(id);
        }
      }
      previous = current;
      await page.keyboard.press('Tab');
    }
  } finally {
    await first.dispose();
  }

  expect.soft(completed, 'Đã duyệt hết một vòng Tab').toBe(true);
  expect([...cancelButtonsReached].sort(), 'Tab đi qua các nút Hủy đơn').toEqual([...orderIds].sort());
}

async function checkUi(page: Page, scenario: HistoryCase): Promise<void> {
  const { expected } = scenario;
  const visibleOrders: VisibleOrderOverride[] | undefined = expected.visibleOrders;
  const profile = new ProfilePage(page);
  const userId = scenario.signedInUserId === undefined ? fixture.uiDefaults.signedInUserId : scenario.signedInUserId;
  const pageErrors: string[] = [];
  if (expected.noPageErrors) {
    page.on('pageerror', error => pageErrors.push(error.message));
  }

  if (userId === null) {
    await profile.goto();
    await expect(profile.loginPrompt).toBeVisible();
  } else {
    expect(userId).toBe(fixture.uiDefaults.signedInUserId);
    await loginUserUI(page);
    await profile.gotoAndWaitForOrders();
  }

  for (const id of expected.hiddenOrderIds ?? []) {
    await expect(page.getByText(`#${id}`, { exact: true }), `Đơn #${id} không được hiển thị`).not.toBeVisible();
  }
  for (const total of expected.hiddenOrderTotals ?? []) {
    await expect(page.getByText(total, { exact: true })).not.toBeVisible();
  }

  if (visibleOrders) {
    await expect.soft(profile.orderRows, 'Số đơn hiển thị').toHaveCount(visibleOrders.length);
    for (const overrides of visibleOrders) {
      const { id, date, total, statusLabel, statusHasColor } = { ...fixture.baseVisibleOrder, ...overrides };
      await expect(profile.orderRow(id), `Đơn #${id} phải hiển thị`).toBeVisible();
      const dateCell = expect.soft(profile.orderDate(id), `Ngày đặt của đơn #${id}`);
      if (date === null) {
        await dateCell.not.toHaveText(/\d{1,4}\s*[/.-]\s*\d{1,2}\s*[/.-]\s*\d{1,4}|\d{1,2}\s+tháng\s+\d{1,2}/iu);
      } else {
        await dateCell.toHaveText(date);
      }
      const totalCell = expect.soft(profile.orderTotal(id), `Tổng tiền của đơn #${id}`);
      if (total === null) {
        await totalCell.not.toHaveText(/^0\s*₫$/u);
      } else {
        await totalCell.toHaveText(total);
      }
      const statusCell = profile.orderStatus(id);
      await expect.soft(statusCell).toHaveText(statusLabel);
      const label = statusCell.getByText(statusLabel, { exact: true });
      if (statusHasColor && await label.isVisible()) {
        const { color, backgroundColor, cellColor } = await readStatusColors(label);
        expect.soft(color !== cellColor || backgroundColor !== 'rgba(0, 0, 0, 0)', `Nhãn của đơn #${id} có màu`)
          .toBe(true);
      }
    }
  }

  if (expected.ordersTableVisible === false) {
    await expect.soft(profile.ordersTable).not.toBeVisible();
  }
  if (expected.emptyState) {
    const { iconVisible, messagePattern, messageFlags } = expected.emptyState;
    const pattern = new RegExp(messagePattern, messageFlags);
    await expect.soft(profile.emptyStateMessage(pattern)).toHaveText(pattern);
    if (iconVisible) {
      await expect.soft(profile.emptyStateIcon(pattern), 'Biểu tượng đi cùng thông báo chưa có đơn hàng').toBeVisible();
    }
  }
  if (expected.h1Count !== undefined) {
    await expect.soft(profile.h1Headings).toHaveCount(expected.h1Count);
  }
  if (expected.tabOrder && expected.focusableCancelButtonOrderIds) {
    await checkTabOrder(page, profile, expected.focusableCancelButtonOrderIds, expected.tabOrder);
  }

  // Compare the colors after checking the case with its original DB rows.
  const distinctStatus = visibleOrders?.find(order => order.statusColorDistinct)?.status;
  if (distinctStatus && userId !== null) {
    await checkDistinctStatusColor(profile, distinctStatus, userId);
  }
  if (expected.noPageErrors) {
    expect.soft(pageErrors, 'Trang không phát sinh lỗi JavaScript').toEqual([]);
  }
}

async function withOrders(scenario: HistoryCase, run: () => Promise<void>): Promise<void> {
  await resetOrders(scenario.ordersToInsert.map(overrides => ({ ...fixture.baseOrder, ...overrides })));
  try {
    await run();
  } finally {
    await resetOrders([]);
  }
}

for (const scenario of fixture.cases) {
  const title = `${scenario.id} — ${scenario.title}`;
  if (scenario.surface === 'api') {
    test(title, async ({ request }) => withOrders(scenario, () => checkApi(request, scenario)));
  } else {
    test(title, async ({ page }) => withOrders(scenario, () => checkUi(page, scenario)));
  }
}
