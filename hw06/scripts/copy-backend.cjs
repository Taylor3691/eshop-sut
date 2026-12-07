const { copyFileSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');

const sourceDir = join(__dirname, '..', '..', 'backend');
const runtimeDir = join(__dirname, '..', '.local', 'backend');
const sourceFiles = ['server.js', 'database.js', 'package.json', 'package-lock.json'];

mkdirSync(runtimeDir, { recursive: true });

for (const file of sourceFiles) {
  copyFileSync(join(sourceDir, file), join(runtimeDir, file));
}

console.log(`Backend source copied to ${runtimeDir}`);
