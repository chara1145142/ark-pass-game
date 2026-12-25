import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(root, "cards");
const cards = JSON.parse(fs.readFileSync(path.join(root, "cards-resolved.json"), "utf8"));
const START_ISSUE = Number(process.env.START_ISSUE || 1);
const WORKERS = Number(process.env.WORKERS || 8);
const RENDER_HTML = process.env.RENDER_HTML || "render.html";

function pad(value, length) { return String(value).padStart(length, "0"); }
function fileName(card) {
  const slug = String(card.title).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, "").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, "").toLowerCase();
  return `${pad(card.serial, 4)}_issue-${pad(card.issue, 2)}_${slug}_e${card.stage}.jpg`;
}
const issues = [...new Set(cards.map((card) => card.issue))].filter((issue) => issue >= START_ISSUE).sort((a, b) => a - b);
const jobs = [];
for (const issue of issues) {
  const issueCards = cards.filter((card) => card.issue === issue);
  const missing = issueCards.filter((card) => { const file = path.join(outDir, fileName(card)); return !(fs.existsSync(file) && fs.statSync(file).size > 1000); });
  if (missing.length) jobs.push({ issue, issueCards, missing });
}
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const context = await browser.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2, ignoreHTTPSErrors: true });
let next = 0, written = 0;
const failures = [];
async function worker() {
  while (next < jobs.length) {
    const { issue, issueCards, missing } = jobs[next++];
    const page = await context.newPage();
    page.on("requestfailed", (request) => { if (request.resourceType() === "image") failures.push({ issue, url: request.url() }); });
    await page.goto(`file://${root}/${RENDER_HTML}?issue=${issue}`, { waitUntil: "load", timeout: 60000 });
    await page.evaluate(() => window.__cardsReady);
    await page.waitForTimeout(80);
    const nodes = page.locator(".render-card");
    for (const card of missing) {
      const index = issueCards.findIndex((item) => item.serial === card.serial);
      await nodes.nth(index).screenshot({ path: path.join(outDir, fileName(card)), type: "jpeg", quality: 90, timeout: 60000 });
      written += 1;
    }
    console.log(`issue ${issue} missing ${missing.length} done; total new ${written}`);
    await page.close();
  }
}
await Promise.all(Array.from({ length: WORKERS }, () => worker()));
console.log(JSON.stringify({ missingJobs: jobs.length, newWritten: written, total: fs.readdirSync(outDir).filter((name) => name.endsWith(".jpg")).length, failures: failures.length, failuresSample: failures.slice(0, 5) }));
await browser.close();
