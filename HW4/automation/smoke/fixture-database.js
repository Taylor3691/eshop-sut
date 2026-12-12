import { execFileSync } from 'node:child_process';
import { realpathSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const baseline = 'aff1bb8f7638e7925c808c69affa2fbef0ecd0e3';

export function openFixtureDatabase() {
  if (!process.env.SUT_DIR) {
    throw new Error('Cần đặt SUT_DIR trỏ tới worktree SUT riêng dùng cho kiểm thử.');
  }

  const sutDir = realpathSync(process.env.SUT_DIR);
  const git = (...args) => execFileSync('git', ['-C', sutDir, ...args], { encoding: 'utf8' }).trim();
  if (!statSync(join(sutDir, '.git')).isFile() || git('rev-parse', 'HEAD') !== baseline
    || git('rev-parse', '--abbrev-ref', 'HEAD') !== 'HEAD') {
    throw new Error('Fixture yêu cầu worktree riêng ở detached HEAD tại SHA baseline S01.');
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
