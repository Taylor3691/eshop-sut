import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const source = process.argv[2];
if (!source) throw new Error('Usage: node scripts/export-audit.mjs <Codex-session.jsonl>');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const entries = [];
let current = null;

function messageText(payload) {
  const blocks = Array.isArray(payload.content) ? payload.content : [payload.content];
  return blocks.map(block => block?.text ?? '').filter(Boolean).join('\n');
}

for (const line of fs.readFileSync(source, 'utf8').split(/\r?\n/)) {
  if (!line) continue;
  const event = JSON.parse(line);
  const payload = event.payload;
  if (event.type !== 'response_item' || payload?.type !== 'message') continue;
  const body = messageText(payload);
  if (!body) continue;
  if (payload.role === 'user' && !body.startsWith('<environment_context>')) {
    current = { timestamp: event.timestamp, prompt: body, outputs: [] };
    entries.push(current);
  } else if (payload.role === 'assistant' && current && ['commentary', 'final_answer'].includes(payload.phase)) {
    current.outputs.push({ phase: payload.phase, text: body });
  }
}

const lines = [
  '# AI Audit Report — HW04',
  '',
  '> I use AI tools for the following tasks,',
  '',
  'Công cụ AI: OpenAI Codex (GPT-6). Công cụ thực thi/kiểm chứng: Playwright Test, Playwright HTML reporter, Git, GitHub CLI. Codex được dùng để phân tích yêu cầu, chọn và chuyển test case, tạo/sửa script, phân tích kết quả, viết báo cáo và ghi minh chứng lỗi.',
  '',
  'Thời gian dưới đây được lấy từ bản ghi phiên chat và đổi sang múi giờ Asia/Bangkok. Nội dung prompt và phản hồi chat được giữ nguyên. Các file mã và tài liệu do AI tạo ra được lưu tại `HW4/tests`, `HW4/data`, `HW4/scripts`, `HW4/Task1_Report.md`, `HW4/Bug_Report.md`, `HW4/AI_Critique.md`; thay đổi theo thời gian được ghi trong Git commit log. Nội dung phản hồi trong phiên chat không bao gồm stdout của từng lệnh công cụ; log chạy thật nằm tại `HW4/results`.',
  '',
];

for (const [index, entry] of entries.entries()) {
  const localTime = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Bangkok', dateStyle: 'short', timeStyle: 'medium' }).format(new Date(entry.timestamp));
  lines.push(`## Tương tác ${index + 1} — ${localTime} (Asia/Bangkok)`, '', '**Tên công cụ:** OpenAI Codex (GPT-6)', '', '**Prompt:**', '', '~~~~text', entry.prompt, '~~~~', '', '**Đầu ra AI trong chat:**', '');
  if (entry.outputs.length === 0) lines.push('_Phiên này chưa có phản hồi chat hoàn tất tại thời điểm xuất bản ghi._', '');
  for (const output of entry.outputs) {
    lines.push(`*${output.phase === 'final_answer' ? 'Phản hồi cuối' : 'Cập nhật tiến độ'}:*`, '', '~~~~text', output.text, '~~~~', '');
  }
}

const destination = path.join(root, 'AI_Audit_Report.md');
fs.writeFileSync(destination, lines.join('\n'));
console.log(`Wrote ${entries.length} interactions to ${destination}`);
