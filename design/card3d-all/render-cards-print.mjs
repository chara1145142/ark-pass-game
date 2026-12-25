import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(root, "cards-print");
const cards = JSON.parse(fs.readFileSync(path.join(root, "cards-resolved-print.json"), "utf8"));
const START_ISSUE = Number(process.env.START_ISSUE || 1);
const WORKERS = Number(process.env.WORKERS || 8);
const RENDER_HTML = process.env.RENDER_HTML || "render-print.html";

function pad(value, length) { return String(value).padStart(length, "0"); }
function fileName(card) {
  const slug = String(card.title).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, "").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, "").toLowerCase();
  return `${pad(card.serial, 4)}_issue-${pad(card.issue, 2)}_${slug}_e${card.stage}.jpg`;
}
fs.mkdirSync(outDir, { recursive: true });
const issues = [...new Set(cards.map((card) => card.issue))].filter((issue) => issue >= START_ISSUE).sort((a, b) => a - b);
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const context = await browser.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2, ignoreHTTPSErrors: true });
let next = 0, written = 0;
const failures = [];
async function worker() {
  while (next < issues.length) {
    const issue = issues[next++];
    const issueCards = cards.filter((card) => card.issue === issue);
    const page = await context.newPage();
    page.on("requestfailed", (request) => { if (request.resourceType() === "image") failures.push({ issue, url: request.url() }); });
    await page.goto(`file://${root}/${RENDER_HTML}?issue=${issue}`, { waitUntil: "load", timeout: 60000 });
    const count = await page.evaluate(() => window.__cardsReady);
    if (count !== issueCards.length) console.log(`issue ${issue}: count ${count}/${issueCards.length}`);
    await page.waitForTimeout(80);
    const nodes = page.locator(".render-card");
    for (let i = 0; i < issueCards.length; i += 1) {
      const card = issueCards[i];
      await nodes.nth(i).screenshot({ path: path.join(outDir, fileName(card)), type: "jpeg", quality: 90, timeout: 60000 });
      written += 1;
    }
    console.log(`issue ${issue} done; total ${written}`);
    await page.close();
  }
}
await Promise.all(Array.from({ length: WORKERS }, () => worker()));
console.log(JSON.stringify({ newWritten: written, total: fs.readdirSync(outDir).filter((name) => name.endsWith(".jpg")).length, failures: failures.length, failuresSample: failures.slice(0, 5) }));
await browser.close();
