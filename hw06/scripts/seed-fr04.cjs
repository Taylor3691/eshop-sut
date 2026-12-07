const { join } = require('node:path');
const { profiles } = require('./fr04-collection.cjs');

const password = process.env.HW06_FIXTURE_PASSWORD;
if (!password) throw new Error('Missing FR-04 fixture password.');

const db = require(join(__dirname, '..', '.local', 'backend', 'database.js'));

db.serialize(() => {
  for (const profile of profiles()) {
    db.run(
      'INSERT INTO users (email, password, name, shipping_address, phone) VALUES (?, ?, ?, ?, ?)',
      [profile.email, password, profile.name, profile.shipping_address, profile.phone],
      (error) => { if (error) throw error; }
    );
  }

  db.get('SELECT COUNT(*) AS count FROM users', (error, row) => {
    if (error) throw error;
    if (row.count !== profiles().length + 2) throw new Error('Unexpected FR-04 fixture count.');
    console.log('FR-04 fixtures ready');
  });
});
