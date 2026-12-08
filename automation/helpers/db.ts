import { resolve } from 'node:path';
import { promisify } from 'node:util';
import { Database, OPEN_READWRITE } from 'sqlite3';

const dbPath = resolve(__dirname, '../../backend/database.sqlite');
const insertProduct = 'INSERT INTO products (name, price, description, imageUrl, category_id) VALUES (?, ?, ?, ?, ?)';
const insertOrder = 'INSERT INTO orders (id, user_id, status, created_at, total_amount) VALUES (?, ?, ?, ?, ?)';

type OrderSeed = {
  id: number;
  user_id: number;
  status: string;
  created_at: string | null;
  total_amount: number | null;
};

// Keep this snapshot aligned with the product seeds in backend/database.js.
const seedProducts = [
  ['iPhone 15 Pro Max', 30000000, 'Điện thoại cao cấp của Apple', 'https://placehold.co/300x300/png?text=iPhone+15', 1],
  ['Samsung Galaxy S24 Ultra', 28000000, 'Màn hình hiển thị xuất sắc, camera siêu zoom', 'https://placehold.co/300x300/png?text=Samsung+S24', 1],
  ['MacBook Pro M3', 45000000, 'Laptop chuyên nghiệp mạnh mẽ', 'https://placehold.co/300x300/png?text=Macbook+Pro', 2],
  ['Tai nghe AirPods Pro 2', 6000000, 'Chống ồn chủ động xuất sắc', 'https://placehold.co/300x300/png?text=AirPods+Pro', 3],
  ['Bàn phím cơ Keychron Q1', 4000000, 'Gõ cực sướng, thiết kế kim loại', 'https://placehold.co/300x300/png?text=Keychron+Q1', 3],
] as const;

async function inTransaction(
  work: (
    exec: (sql: string) => Promise<void>,
    run: (sql: string, params: readonly unknown[]) => Promise<unknown>,
  ) => Promise<void>,
): Promise<void> {
  const db = await new Promise<Database>((resolve, reject) => {
    const connection = new Database(dbPath, OPEN_READWRITE, (error) => {
      if (error) reject(error);
      else resolve(connection);
    });
  });
  const exec = promisify(db.exec.bind(db));
  const run = promisify(db.run.bind(db));
  const close = promisify(db.close.bind(db));

  try {
    db.configure('busyTimeout', 5000);
    await exec('BEGIN IMMEDIATE');
    try {
      await work(exec, run);
      await exec('COMMIT');
    } catch (error) {
      await exec('ROLLBACK');
      throw error;
    }
  } finally {
    await close();
  }
}

export async function resetDb(catalogProducts?: readonly string[]): Promise<void> {
  const products = catalogProducts === undefined
    ? seedProducts
    : seedProducts.filter(([name]) => catalogProducts.includes(name));
  if (catalogProducts !== undefined && products.length !== catalogProducts.length) {
    throw new Error('Catalog setup must contain unique names from the product seed');
  }

  await inTransaction(async (exec, run) => {
    await exec(`
      DELETE FROM orders;
      DELETE FROM products;
      DELETE FROM sqlite_sequence WHERE name IN ('orders', 'products');
    `);
    for (const product of products) {
      await run(insertProduct, product);
    }
  });
}

export async function resetOrders(orders: readonly OrderSeed[]): Promise<void> {
  await inTransaction(async (exec, run) => {
    await exec("DELETE FROM orders; DELETE FROM sqlite_sequence WHERE name = 'orders';");
    for (const { id, user_id, status, created_at, total_amount } of orders) {
      await run(insertOrder, [id, user_id, status, created_at, total_amount]);
    }
  });
}
