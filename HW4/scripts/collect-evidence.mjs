import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const issues = JSON.parse(fs.readFileSync(path.join(root, 'evidence', 'issue-map.json'), 'utf8'));
const target = path.join(root, 'evidence', 'screenshots');
fs.mkdirSync(target, { recursive: true });

function allSpecs(suites) {
  return suites.flatMap(suite => [...(suite.specs ?? []), ...allSpecs(suite.suites ?? [])]);
}

for (const issue of issues) {
  const resultPath = path.join(root, 'results', issue.feature, 'chrome.json');
  const report = JSON.parse(fs.readFileSync(resultPath, 'utf8'));
  const spec = allSpecs(report.suites).find(item => item.title.startsWith(issue.caseId));
  if (!spec) throw new Error(`Missing result for ${issue.caseId}`);
  const result = spec.tests[0].results[0];
  if (result.status !== 'failed') throw new Error(`${issue.caseId} is ${result.status}; screenshot would not demonstrate a failure`);
  const screenshot = result.attachments.find(item => item.name === 'accepted-invalid-coupon' && item.path)
    ?? result.attachments.find(item => item.name === 'screenshot' && item.path);
  if (!screenshot || !fs.existsSync(screenshot.path)) throw new Error(`Missing screenshot for ${issue.caseId}`);
  const destination = path.join(target, `${issue.id}-chrome.png`);
  fs.copyFileSync(screenshot.path, destination);
  console.log(`${issue.id}: ${destination}`);
}
