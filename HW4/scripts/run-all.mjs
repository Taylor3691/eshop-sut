import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(root, '..');
const requestedFeature = process.argv.find(arg => arg.startsWith('--feature='))?.split('=')[1];
const requestedBrowser = process.argv.find(arg => arg.startsWith('--browser='))?.split('=')[1];
const requestedCase = process.argv.find(arg => arg.startsWith('--case='))?.split('=')[1];
const headed = process.argv.includes('--headed');
const requestedArtifactRoot = process.argv.find(arg => arg.startsWith('--artifact-root='))?.split('=')[1];
const artifactRoot = requestedArtifactRoot ? path.resolve(root, requestedArtifactRoot) : root;
if (requestedArtifactRoot && artifactRoot !== root && !artifactRoot.startsWith(`${root}${path.sep}`)) {
  throw new Error('Artifact root must be inside HW4');
}
const features = requestedFeature ? [requestedFeature] : ['FR01', 'FR07', 'FR17'];
const browsers = requestedBrowser ? [requestedBrowser] : ['chrome', 'edge', 'firefox'];
const runs = [];
const services = [];

function startService(name, args, cwd) {
  const child = spawn(process.execPath, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.on('data', data => process.stdout.write(`[${name}] ${data}`));
  child.stderr.on('data', data => process.stderr.write(`[${name}] ${data}`));
  services.push(child);
  return child;
}

async function waitFor(url, label) {
  const deadline = Date.now() + 45_000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(2_000) });
      if (response.ok) return;
    } catch { /* Service is still starting. */ }
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  throw new Error(`${label} did not become available at ${url}`);
}

try {
  startService('backend', ['scripts/start-backend.cjs'], root);
  startService('web', ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5173', '--strictPort'], path.join(repo, 'frontend-web'));
  startService('admin', ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5174', '--strictPort'], path.join(repo, 'frontend-admin'));
  await Promise.all([
    waitFor('http://127.0.0.1:3000/api/products', 'backend'),
    waitFor('http://127.0.0.1:5173', 'web'),
    waitFor('http://127.0.0.1:5174', 'admin'),
  ]);

  for (const feature of features) {
    for (const browser of browsers) {
      const startedAt = new Date().toISOString();
      console.log(`\nRunning ${feature} on ${browser} at ${startedAt}`);
      const args = ['node_modules/@playwright/test/cli.js', 'test', `tests/${feature.toLowerCase()}.spec.js`, `--project=${browser}`];
      if (requestedCase) args.push('--grep', requestedCase);
      if (headed) args.push('--headed');
      const run = spawnSync(process.execPath, args, {
        cwd: root,
        env: { ...process.env, RUN_FEATURE: feature, RUN_BROWSER: browser, RUN_TIMESTAMP: startedAt, RUN_ARTIFACT_ROOT: artifactRoot },
        stdio: 'inherit',
      });
      const reportPath = path.join(artifactRoot, 'reports', feature, browser, 'index.html');
      if (!fs.existsSync(reportPath) || fs.statSync(reportPath).mtimeMs < Date.parse(startedAt)) {
        throw new Error(`Playwright did not create a fresh HTML report at ${reportPath}`);
      }
      runs.push({ feature, browser, startedAt, endedAt: new Date().toISOString(), exitCode: run.status ?? 1 });
    }
  }
} finally {
  for (const child of services) child.kill();
  fs.mkdirSync(path.join(artifactRoot, 'results'), { recursive: true });
  const manifestPath = path.join(artifactRoot, 'results', requestedCase ? 'smoke-manifest.json' : 'run-manifest.json');
  let previousRuns = [];
  if (!requestedCase && (requestedFeature || requestedBrowser) && fs.existsSync(manifestPath)) {
    previousRuns = JSON.parse(fs.readFileSync(manifestPath, 'utf8')).runs;
  }
  const updatedKeys = new Set(runs.map(run => `${run.feature}/${run.browser}`));
  const combinedRuns = [...previousRuns.filter(run => !updatedKeys.has(`${run.feature}/${run.browser}`)), ...runs];
  fs.writeFileSync(manifestPath, JSON.stringify({ studentId: '23120117', runs: combinedRuns }, null, 2));
}

process.exitCode = runs.some(run => run.exitCode !== 0) ? 1 : 0;
