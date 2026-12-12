import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { realpathSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const baseline = 'aff1bb8f7638e7925c808c69affa2fbef0ecd0e3';
const workspace = fileURLToPath(new URL('../../.local', import.meta.url));

export function openFixtureDatabase() {
  if (!process.env.SUT_DIR) {
    throw new Error('Cần đặt SUT_DIR trỏ tới worktree SUT riêng dùng cho kiểm thử.');
  }

  const sutDir = realpathSync(process.env.SUT_DIR);
  const git = (...args) => execFileSync('git', ['-C', sutDir, ...args], { encoding: 'utf8' }).trim();
  if (dirname(sutDir) !== workspace || !statSync(join(sutDir, '.git')).isFile() || git('rev-parse', 'HEAD') !== baseline
    || git('rev-parse', '--abbrev-ref', 'HEAD') !== 'HEAD') {
    throw new Error('Fixture yêu cầu worktree riêng dưới HW4/.local/ ở detached HEAD tại SHA baseline S01.');
  }

  const databasePath = realpathSync(join(sutDir, 'backend', 'database.sqlite'));
  const expectedPath = join(sutDir, 'backend', 'database.sqlite');
  if (databasePath !== expectedPath || !statSync(databasePath).isFile()) {
    throw new Error('Đường dẫn database phải thuộc trực tiếp worktree SUT.');
  }

  const db = new DatabaseSync(databasePath);
  db.exec('PRAGMA busy_timeout = 3000');
  return db;
}

export function insertFixtureProduct(db, name, price, categoryId) {
  return db.prepare('INSERT INTO products (name, price, description, imageUrl, category_id) VALUES (?, ?, ?, ?, ?)')
    .run(name, price, name, null, categoryId).lastInsertRowid;
}

export async function verifyFixtureBackend(db, request, api) {
  const category = db.prepare('SELECT id FROM categories ORDER BY id LIMIT 1').get();
  if (!category) throw new Error('Cần khởi động lại backend của worktree để nạp seed danh mục.');

  const name = `S02-${randomUUID()}`;
  const id = insertFixtureProduct(db, name, 1, category.id);
  try {
    const response = await request.get(`${api}/products/${id}`);
    if (!response.ok() || (await response.json())?.name !== name) {
      throw new Error('Backend không đọc database của SUT_DIR. Hãy kiểm tra dịch vụ cổng 3000.');
    }
  } finally {
    db.prepare('DELETE FROM products WHERE id = ?').run(id);
  }
}

export function replaceFixtureCategories(db, categories) {
  const insert = db.prepare('INSERT INTO categories (id, name) VALUES (?, ?)');
  db.exec('BEGIN');
  try {
    db.exec('DELETE FROM categories');
    for (const category of categories) {
      insert.run(category.id, category.name);
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
