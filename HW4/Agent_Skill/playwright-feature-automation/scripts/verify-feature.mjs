import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = new Map(process.argv.slice(2).map(arg => {
  const match = arg.match(/^--([^=]+)(?:=(.*))?$/);
  if (!match) throw new Error(`Invalid argument: ${arg}`);
  return [match[1], match[2] ?? true];
}));
const supported = new Set(['feature', 'root', 'data-file', 'spec-file']);
for (const option of args.keys()) {
  if (!supported.has(option)) throw new Error(`Unknown option: --${option}`);
}

const feature = String(args.get('feature') ?? '');
const root = path.resolve(String(args.get('root') ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')));
if (!/^FR\d{2}$/.test(feature)) throw new Error('Pass --feature=FR01 (or another two-digit FR code)');

function resolveFile(option, defaultPath) {
  return path.resolve(root, String(args.get(option) ?? defaultPath));
}

const caseDir = path.join(root, 'Test_Cases', feature.replace('FR', 'F'));
const dataPath = resolveFile('data-file', path.join('data', `${feature.toLowerCase()}.json`));
const specPath = resolveFile('spec-file', path.join('tests', `${feature.toLowerCase()}.spec.js`));
const caseIds = fs.readdirSync(caseDir)
  .filter(name => name.endsWith('.md'))
  .map(name => name.replace(/\.md$/, ''))
  .sort();
if (!caseIds.length || caseIds.some(id => !new RegExp(`^TC-${feature}-\\d{3}$`).test(id))) {
  throw new Error(`Invalid or missing Markdown case IDs in ${caseDir}`);
}

const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
if (!Array.isArray(data.cases)) throw new Error(`${dataPath} must have a cases array`);
const dataIds = data.cases.map(item => item.id).sort();
const duplicateIds = dataIds.filter((id, index) => dataIds.indexOf(id) !== index);
const missingIds = caseIds.filter(id => !dataIds.includes(id));
const extraIds = dataIds.filter(id => !caseIds.includes(id));
if (duplicateIds.length || missingIds.length || extraIds.length) {
  throw new Error(`JSON ↔ Markdown mismatch: duplicate=${duplicateIds.join(',') || '-'} missing=${missingIds.join(',') || '-'} extra=${extraIds.join(',') || '-'}`);
}

const spec = fs.readFileSync(specPath, 'utf8');
if (!spec.includes(path.basename(dataPath))) throw new Error(`Spec does not reference ${path.basename(dataPath)}`);
console.log(`${feature}: ${caseIds.length} Markdown cases match JSON; spec references ${path.basename(dataPath)}`);
console.log('Đây là kiểm tra tĩnh; sinh viên cần tự rà soát script và chạy Playwright.');
