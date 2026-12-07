const { join } = require('node:path');
const { cases, email, twoUsers, storedUsage, cartFixtureName, cartFixturePrice } = require('./fr09-collection.cjs');

const password = process.env.HW06_FR09_FIXTURE_PASSWORD;
const date = process.env.HW06_FR09_DATE;
if (!password || !/^\d{4}-\d{2}-\d{2}$/.test(date ?? '')) throw new Error('Missing FR-09 fixture configuration.');

const db = require(join(__dirname, '..', '.local', 'backend', 'database.js'));
const shifted = (days) => new Date(Date.parse(date + 'T00:00:00Z') + days * 86400000).toISOString().slice(0, 10);
const coupons = [
  ['INACTIVE10', 'percent', 10, 300000, shifted(30), 0],
  ['DATE10-PREV', 'percent', 10, 300000, shifted(-1), 1],
  ['DATE10-TODAY', 'percent', 10, 300000, date, 1],
  ['DATE10-NEXT', 'percent', 10, 300000, shifted(1), 1],
  ['EQUAL100', 'fixed', 100000, 100000, shifted(30), 1],
  ['OVER150', 'fixed', 150000, 100000, shifted(30), 1]
];

function execute(sql, params) {
  db.run(sql, params, (error) => { if (error) throw error; });
}

db.serialize(() => {
  for (const fixture of coupons) {
    execute('INSERT INTO coupons (code, type, discount_value, min_order_amount, expired_at, is_active) VALUES (?, ?, ?, ?, ?, ?)', fixture);
  }
  execute('INSERT INTO products (name, price, description, imageUrl, category_id) VALUES (?, ?, ?, ?, ?)',
    [cartFixtureName, cartFixturePrice, 'Isolated coupon cart fixture', 'https://example.invalid/fr09-fixture.png', 1]);
  for (const { number } of cases) {
    for (const user of twoUsers.has(number) ? ['A', 'B'] : ['A']) {
      execute('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [`FR09 case ${number} user ${user}`, email(number, user), password]);
    }
    for (const [code, user, count] of storedUsage[number] ?? []) {
      for (let use = 0; use < count; use++) {
        execute('INSERT INTO coupon_usage (coupon_id, user_id) SELECT coupons.id, users.id FROM coupons, users WHERE coupons.code = ? AND users.email = ?',
          [code, email(number, user)]);
      }
    }
  }
  db.get('SELECT COUNT(*) AS count FROM users', (error, row) => {
    if (error) throw error;
    if (row.count !== cases.length + twoUsers.size + 2) throw new Error('Unexpected FR-09 fixture count.');
    console.log('FR-09 fixtures ready');
  });
});
