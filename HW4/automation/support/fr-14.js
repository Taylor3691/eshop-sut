import { expect } from '@playwright/test';
import design from '../data/fr-14.json' with { type: 'json' };
import { openFixtureDatabase, replaceFixtureCategories, verifyFixtureBackend } from '../smoke/fixture-database.js';

const api = 'http://localhost:3000/api';
const admin = 'http://localhost:5174/';
export const categoriesUrl = `${api}/categories`;
export const cases = design.cases.filter(({ selection }) => selection === 'primary');
const responseTimeout = 10_000;

export const rowsById = (rows) => [...rows].sort((a, b) => a.id - b.id);

export async function withCategoryFixture(request, input, run) {
  const db = openFixtureDatabase();
  let snapshot;
  let sequence;
  let fixtureApplied = false;
  try {
    await verifyFixtureBackend(db, request, api);
    snapshot = db.prepare('SELECT id, name FROM categories ORDER BY id').all();
    sequence = db.prepare('SELECT seq FROM sqlite_sequence WHERE name = ?').get('categories');
    const count = input.categoryCount ?? input.beforeCount;
    const before = design.categoryFixture.slice(0, count).map((row) => ({ ...row }));
    expect(before, 'Điều kiện đầu: đủ danh mục fixture').toHaveLength(count);
    let target;
    if (input.targetName) {
      target = before[(input.targetRowPosition ?? 1) - 1];
      expect(target, 'Điều kiện đầu: tồn tại danh mục đích').toBeDefined();
      target.name = input.targetName;
      const { count: linkedProducts } = db.prepare('SELECT COUNT(*) AS count FROM products WHERE category_id = ?').get(target.id);
      expect(linkedProducts, 'Điều kiện đầu: đúng số sản phẩm liên kết').toBe(input.linkedProducts);
    }
    if (Object.hasOwn(input, 'name')) {
      expect(before.some(({ name }) => name === input.name), 'Điều kiện đầu: chưa có tên đang kiểm').toBe(false);
    }
    replaceFixtureCategories(db, before);
    fixtureApplied = true;
    await run({ before, target });
  } finally {
    try {
      if (fixtureApplied) {
        replaceFixtureCategories(db, snapshot);
        if (sequence) db.prepare('UPDATE sqlite_sequence SET seq = ? WHERE name = ?').run(sequence.seq, 'categories');
        else db.prepare('DELETE FROM sqlite_sequence WHERE name = ?').run('categories');
      }
    } finally { db.close(); }
  }
}

export function waitForCategories(page, timeout = responseTimeout) {
  return page.waitForResponse(
    (response) => response.url() === categoriesUrl && response.request().method() === 'GET',
    { timeout },
  );
}

export function waitForCategoryWrite(page, method) {
  return page.waitForResponse((response) => {
    if (response.request().method() !== method) return false;
    return method === 'POST' ? response.url() === categoriesUrl : response.url().startsWith(`${categoriesUrl}/`);
  }, { timeout: responseTimeout });
}

async function showCategoryTable(page) {
  await expect(page.getByRole('heading', { name: 'EShop Admin', exact: true })).toBeVisible();
  await page.getByText('Danh mục', { exact: true }).click();
  const section = page.getByRole('heading', { name: 'Quản lý Danh mục', exact: true }).locator('..');
  const table = section.getByRole('table');
  await expect(table.getByRole('columnheader', { name: 'Tên Danh Mục', exact: true })).toBeVisible();
  return { section, table };
}

export async function openCategoryTable(page) {
  const { S02_DEMO_ADMIN_EMAIL: email, S02_DEMO_ADMIN_PASSWORD: password } = process.env;
  if (!email || !password) throw new Error('Cần đặt thông tin Admin demo trong biến môi trường như hướng dẫn S02.');
  await page.goto(admin);
  await page.getByPlaceholder('Email', { exact: true }).fill(email);
  await page.getByPlaceholder('Password', { exact: true }).fill(password);
  const [response] = await Promise.all([
    waitForCategories(page), page.getByRole('button', { name: 'Login', exact: true }).click(),
  ]);
  const rowsFromServer = await categoryResponseRows(response);
  return { ...await showCategoryTable(page), rowsFromServer };
}

export async function reloadCategoryTable(page) {
  // Bỏ cache khi tải lại để lấy JSON mới từ SUT cho phép so sánh sau ghi.
  await page.route(categoriesUrl, (route) => route.continue(), { times: 1 });
  const [response] = await Promise.all([waitForCategories(page), page.reload()]);
  const rowsFromServer = await categoryResponseRows(response);
  return { ...await showCategoryTable(page), rowsFromServer };
}

export async function categoryResponseRows(response) {
  expect(response.status(), 'Tải danh mục phải trả HTTP 200').toBe(200);
  expect(await response.finished(), 'Phải tải xong nội dung danh mục').toBe(null);
  const rows = await response.json();
  expect(Array.isArray(rows), 'Phản hồi danh sách phải là mảng').toBe(true);
  return rows;
}

export function readRows(table) {
  return table.locator('tbody tr').evaluateAll((rows) => rows.map((row) => ({
    id: Number(row.cells[0].innerText.replace(/^#/, '')),
    name: row.cells[1].innerText,
  })));
}

export async function expectRows(table, expected) {
  await expect(table.locator('tbody tr')).toHaveCount(expected.length);
  await expect.poll(async () => rowsById(await readRows(table)), { message: 'Bảng phải khớp tập ID và tên danh mục' })
    .toEqual(rowsById(expected));
}

export function reachTarget(testInfo, description) {
  testInfo.annotations.push({ type: 'fr14-target', description });
}

export async function attachObservation(testInfo, name, observation) {
  await testInfo.attach(name, { contentType: 'application/json', body: JSON.stringify(observation, null, 2) });
}
