import { resolve } from 'node:path';
import { promisify } from 'node:util';
import { Database, OPEN_READONLY, OPEN_READWRITE } from 'sqlite3';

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

type ProductRow = {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category_id: number;
};

// Keep this snapshot aligned with the product seeds in backend/database.js.
const seedProducts = [
  ['iPhone 15 Pro Max', 30000000, 'Điện thoại cao cấp của Apple', 'https://placehold.co/300x300/png?text=iPhone+15', 1],
  ['Samsung Galaxy S24 Ultra', 28000000, 'Màn hình hiển thị xuất sắc, camera siêu zoom', 'https://placehold.co/300x300/png?text=Samsung+S24', 1],
  ['MacBook Pro M3', 45000000, 'Laptop chuyên nghiệp mạnh mẽ', 'https://placehold.co/300x300/png?text=Macbook+Pro', 2],
  ['Tai nghe AirPods Pro 2', 6000000, 'Chống ồn chủ động xuất sắc', 'https://placehold.co/300x300/png?text=AirPods+Pro', 3],
  ['Bàn phím cơ Keychron Q1', 4000000, 'Gõ cực sướng, thiết kế kim loại', 'https://placehold.co/300x300/png?text=Keychron+Q1', 3],
] as const;

function openDatabase(mode: number): Promise<Database> {
  return new Promise((resolve, reject) => {
    const connection = new Database(dbPath, mode, (error) => {
      if (error) reject(error);
      else resolve(connection);
    });
  });
}

export async function readProducts(): Promise<ProductRow[]> {
  const db = await openDatabase(OPEN_READONLY);
  try {
    return await new Promise((resolve, reject) => {
      db.all<ProductRow>('SELECT id, name, price, description, imageUrl, category_id FROM products ORDER BY id',
        (error, rows) => {
          if (error) reject(error);
          else resolve(rows);
        });
    });
  } finally {
    await promisify(db.close.bind(db))();
  }
}

async function inTransaction(
  work: (
    exec: (sql: string) => Promise<void>,
    run: (sql: string, params: readonly unknown[]) => Promise<unknown>,
  ) => Promise<void>,
): Promise<void> {
  const db = await openDatabase(OPEN_READWRITE);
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
