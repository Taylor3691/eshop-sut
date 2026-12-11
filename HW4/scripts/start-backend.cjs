const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const Module = require('node:module');

const source = path.resolve(__dirname, '../../backend');
const runtime = fs.mkdtempSync(path.join(os.tmpdir(), 'eshop-hw4-'));
for (const name of ['server.js', 'database.js']) {
  fs.copyFileSync(path.join(source, name), path.join(runtime, name));
}

// The copied backend seeds its own SQLite file in runtime. It never opens the
// repository's backend/database.sqlite. NODE_PATH resolves the installed deps.
process.env.NODE_PATH = path.join(source, 'node_modules');
Module._initPaths();
console.log(`HW4 isolated backend: ${runtime}`);
require(path.join(runtime, 'server.js'));
