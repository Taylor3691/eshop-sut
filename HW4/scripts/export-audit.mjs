import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const source = process.argv[2];
if (!source) throw new Error('Usage: node scripts/export-audit.mjs <Codex-session.jsonl>');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const entries = [];
let current = null;

function localTime(timestamp) {
  return `${new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Bangkok',
    dateStyle: 'short',
    timeStyle: 'medium',
  }).format(new Date(timestamp))} (UTC+07:00)`;
}

function fencedText(value) {
  const maxTildes = Math.max(5, ...[...value.matchAll(/~+/g)].map(match => match[0].length));
  const fence = '~'.repeat(maxTildes + 1);
  return [`${fence}text`, value, fence];
}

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
    current.outputs.push({ phase: payload.phase, timestamp: event.timestamp, text: body });
  }
}

const lines = [
  '# AI Audit Report — HW04',
  '',
  '> I use AI tools for the following tasks,',
  '',
  'Codex: phân tích yêu cầu, lựa chọn test case, tạo và chỉnh sửa Playwright scripts, đánh giá kết quả chạy, viết báo cáo. Công cụ hỗ trợ: Playwright Test, Playwright HTML reporter, Git và GitHub CLI.',
  '',
];

for (const [index, entry] of entries.entries()) {
  lines.push(
    `## Interaction ${index + 1}`,
    '',
    '**Name of the AI tool:** OpenAI Codex (GPT-6)',
    '',
    `**Date and time:** ${localTime(entry.timestamp)}`,
    '',
    '**Your prompt:**',
    '',
    ...fencedText(entry.prompt),
    '',
    '**The AI output:**',
    '',
  );
  for (const [outputIndex, output] of entry.outputs.entries()) {
    lines.push(
      `**Assistant message ${outputIndex + 1} — ${localTime(output.timestamp)}:**`,
      '',
      ...fencedText(output.text),
      '',
    );
  }
}

const destination = path.join(root, 'AI_Audit_Report.md');
fs.writeFileSync(destination, lines.join('\n'));
console.log(`Wrote ${entries.length} interactions to ${destination}`);
