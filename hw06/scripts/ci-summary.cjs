const { appendFileSync, readdirSync, readFileSync } = require('node:fs');
const { join } = require('node:path');

const directory = process.env.HW06_REPORT_DIR;
const summary = process.env.GITHUB_STEP_SUMMARY;
if (!directory || !summary) throw new Error('The CI report directory and step summary are required.');

const files = readdirSync(directory).filter((name) => name.endsWith('.json'));
if (files.length !== 1) throw new Error(`Expected one Newman JSON report, found ${files.length}.`);
const result = JSON.parse(readFileSync(join(directory, files[0]), 'utf8'));
const { totals, results } = result;
const failing = results.filter(({ status }) => status === 'FAIL').map(({ id }) => id);

appendFileSync(summary, [
  '## Verified Newman case results', '',
  `- Tested commit ${result.commit}`,
  `- Base URL ${result.baseUrl}`,
  `- Executed cases ${results.length}`,
  `- Passed ${totals.PASS}, failed ${totals.FAIL}, observed ${totals.OBSERVED}, blocked ${totals.BLOCKED}`,
  `- Student header verified on ${result.requestCount} suite requests: ${result.allRequestsCarryStudentId}`,
  ...(failing.length ? [`- Failing cases ${failing.join(', ')}`] : []), '',
  'OBSERVED cases executed and recorded an outcome for an open contract question.', ''
].join('\n'));

if (results.length !== 40 || !result.allRequestsCarryStudentId || totals.BLOCKED) {
  throw new Error('The expected 40 attributable case records were not all verified.');
}
