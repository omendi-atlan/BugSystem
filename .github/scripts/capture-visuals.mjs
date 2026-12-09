import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const baseUrl = "http://127.0.0.1:8000";
const output = "assets/screenshots";
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
try {
  const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
  if (!response?.ok()) throw new Error(`Dashboard returned HTTP ${response?.status()}`);
  await page.locator(".board").waitFor();
  await page.screenshot({ path: `${output}/bugsystem-dashboard.png`, fullPage: true });

  await page.goto(`${baseUrl}/create-issue.html`, { waitUntil: "networkidle" });
  await page.locator("#issue-form").waitFor();
  await page.locator("#summary").fill("Visual capture QA sample");
  await page.locator("#description").fill("A temporary demonstration record created in an isolated browser context during the visual capture workflow.");
  await page.locator("#priority").selectOption("high");
  await page.locator("#issue-form button[type=submit]").click();
  await page.waitForURL("**/view-issue.html?id=*");
  await page.locator("body").waitFor();
  await page.screenshot({ path: `${output}/bugsystem-created-issue.png`, fullPage: true });
} finally {
  await browser.close();
}
