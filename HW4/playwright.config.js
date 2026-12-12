import { defineConfig } from "@playwright/test";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const studentId = process.env.STUDENT_ID?.trim() || "unknown";
if (studentId !== "unknown" && !/^\d{8}$/.test(studentId)) {
  throw new Error("STUDENT_ID phải gồm đúng 8 chữ số nếu được đặt.");
}

const startedAt = new Date().toISOString();
const projectDir = fileURLToPath(new URL(".", import.meta.url));
const reportsDir = resolve(projectDir, "reports");
const runDir = resolve(
  reportsDir,
  "local",
  "runs",
  startedAt.replace(/[:.]/g, "-"),
);
const reportDir = process.env.PLAYWRIGHT_HTML_OUTPUT_DIR
  ? resolve(projectDir, process.env.PLAYWRIGHT_HTML_OUTPUT_DIR)
  : resolve(runDir, "html");

const reportLocation = relative(reportsDir, reportDir);
const [area, section, run] = reportLocation.toLowerCase().split(sep);
if (
  !reportLocation ||
  isAbsolute(reportLocation) ||
  area === ".." ||
  (area === "html" && !section) ||
  (area === "local" && (!run || section === "ai-audit"))
) {
  throw new Error(
    "Hãy chọn thư mục con của HW4/reports/ dành riêng cho HTML report.",
  );
}

// Playwright đọc biến này trước tùy chọn outputFolder của reporter.
process.env.PLAYWRIGHT_HTML_OUTPUT_DIR = reportDir;

export default defineConfig({
  testDir: "./automation",
  outputDir: resolve(runDir, "test-results"),
  workers: 1,
  retries: 0,
  forbidOnly: true,
  reporter: [
    ["./automation/support/input-reporter.js"],
    ["list"],
    [
      "html",
      {
        open: "never",
        outputFolder: reportDir,
        title: [`Run by: ${studentId}`, startedAt, process.env.HW4_REPORT_LABEL].filter(Boolean).join(" | "),
      },
    ],
  ],
  use: {
    baseURL: "http://localhost:5173",
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
});
