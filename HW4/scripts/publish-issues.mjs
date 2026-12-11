import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mapPath = path.join(root, 'evidence', 'issue-map.json');
const issues = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
const repo = 'Taylor3691/eshop-sut';
const commit = 'aa01c8b2';
const marker = '<!-- HW04-23120117-Playwright-evidence -->';

function gh(args) {
  return execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

function withBody(body, callback) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hw4-issue-'));
  const file = path.join(dir, 'body.md');
  try {
    fs.writeFileSync(file, body, 'utf8');
    return callback(file);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function evidenceBody(item) {
  const image = `https://raw.githubusercontent.com/${repo}/${commit}/HW4/evidence/screenshots/${item.id}-chrome.png`;
  const report = `https://github.com/${repo}/blob/${commit}/HW4/reports/${item.feature}/chrome/index.html`;
  return `${marker}\n\n### Minh chứng HW04 — Playwright UI\n\n- MSSV: 23120117; test case: \`${item.caseId}\` (\`${item.feature}\`).\n- Đã tái hiện qua Chrome, Edge và Firefox trên SUT chạy cục bộ. Kết quả kiểm thử và HTML report được lưu trong nhánh \`DANH/HW4\`.\n- Kết quả thực tế: ${item.summary}.\n- [HTML report Chrome](${report})\n\n![${item.id} — ảnh chụp từ Playwright](${image})\n`;
}

for (const item of issues) {
  if (!item.issue) {
    const title = '[BUG][FR-07][HW04] Cột Đơn giá trong giỏ hàng hiển thị thành Giá';
    const body = `### Test case và bước tái hiện\n\n\`${item.caseId}\`: đăng nhập, thêm sản phẩm vào giỏ, mở trang Giỏ hàng và quan sát hàng tiêu đề.\n\n### Mong đợi\n\nTheo đặc tả FR-07 và test case, cột giá của từng sản phẩm mang nhãn \`Đơn giá\`.\n\n### Thực tế\n\nCột hiển thị nhãn \`Giá\`. Lỗi tái hiện trên Chrome, Edge và Firefox khi chạy Playwright.\n\n${evidenceBody(item)}`;
    const url = withBody(body, file => gh(['issue', 'create', '--repo', repo, '--title', title, '--body-file', file]));
    const match = url.match(/\/(\d+)$/);
    if (!match) throw new Error(`Cannot parse issue URL: ${url}`);
    item.issue = Number(match[1]);
    fs.writeFileSync(mapPath, `${JSON.stringify(issues, null, 2)}\n`, 'utf8');
    console.log(`${item.id}: created ${url}`);
    continue;
  }

  const existing = JSON.parse(gh(['issue', 'view', String(item.issue), '--repo', repo, '--json', 'comments']));
  if (existing.comments.some(comment => comment.body.includes(marker))) {
    console.log(`${item.id}: evidence already linked to #${item.issue}`);
    continue;
  }
  withBody(evidenceBody(item), file => gh(['issue', 'comment', String(item.issue), '--repo', repo, '--body-file', file]));
  console.log(`${item.id}: commented on #${item.issue}`);
}
