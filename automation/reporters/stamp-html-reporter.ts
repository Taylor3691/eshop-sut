import fs from 'fs';
import path from 'path';
import type { Reporter } from '@playwright/test/reporter';

interface StampHtmlReporterOptions {
  reportDir?: string;
  studentId: string;
  timestamp?: string;
}

/**
 * Post-processes the generated Playwright HTML report so that
 * "Run by: {StudentID}" and an ISO timestamp are visibly displayed
 * in both the document <title> and a top header banner.
 */
class StampHtmlReporter implements Reporter {
  private readonly reportDir: string;
  private readonly studentId: string;
  private readonly timestamp: string;

  constructor(options: StampHtmlReporterOptions) {
    this.reportDir = path.resolve(
      process.cwd(),
      options?.reportDir || 'reports/html-report'
    );
    this.studentId = options?.studentId || process.env.STUDENT_ID || '23120146';
    this.timestamp = options?.timestamp || new Date().toISOString();
  }

  async onExit(): Promise<void> {
    const indexPath = path.join(this.reportDir, 'index.html');
    if (!fs.existsSync(indexPath)) {
      return;
    }

    let html = fs.readFileSync(indexPath, 'utf-8');
    const titleText = `Run by: ${this.studentId} | ${this.timestamp} — EShop HW04 Playwright Report`;

    if (/<title>.*?<\/title>/i.test(html)) {
      html = html.replace(/<title>.*?<\/title>/i, `<title>${titleText}</title>`);
    }

    const bannerMarker = 'id="hw04-student-stamp-banner"';
    if (!html.includes(bannerMarker)) {
      const bannerHtml = [
        `<div ${bannerMarker} style="`,
        'background:#0f172a;color:#f8fafc;padding:10px 16px;',
        'font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;',
        'font-size:13px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;',
        'border-bottom:2px solid #38bdf8;z-index:9999;position:relative;">',
        `<strong>Run by: ${this.studentId}</strong>`,
        `<span>ISO Timestamp: <code>${this.timestamp}</code></span>`,
        '<span>Suite: EShop HW04 (FR-02, FR-08, FR-13) — Multi-browser</span>',
        '</div>',
      ].join('');

      html = html.replace(/<body([^>]*)>/i, `<body$1>${bannerHtml}`);
    }

    fs.writeFileSync(indexPath, html, 'utf-8');
  }
}

export default StampHtmlReporter;
