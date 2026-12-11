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
  'Công cụ: OpenAI Codex (GPT-6). Thời gian dưới đây được lấy từ bản ghi phiên chat và đổi sang múi giờ Asia/Bangkok. Nội dung prompt và phản hồi được giữ nguyên; code tạo ra được lưu trong các tệp của `HW4/tests` và lịch sử Git.',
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
