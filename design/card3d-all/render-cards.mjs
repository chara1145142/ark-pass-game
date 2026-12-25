import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(root, "cards");
const cards = JSON.parse(fs.readFileSync(path.join(root, "cards-resolved.json"), "utf8"));
const START_ISSUE = Number(process.env.START_ISSUE || 1);
const RENDER_HTML = process.env.RENDER_HTML || "render.html";

function pad(value, length) {
  return String(value).padStart(length, "0");
}
function fileName(card) {
  const slug = String(card.title)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();
  return `${pad(card.serial, 4)}_issue-${pad(card.issue, 2)}_${slug}_e${card.stage}.jpg`;
}

fs.mkdirSync(outDir, { recursive: true });
for (const file of fs.readdirSync(outDir)) {
  if (file.endsWith(".jpg")) fs.rmSync(path.join(outDir, file));
}

const issues = [...new Set(cards.map((card) => card.issue))]
  .filter((issue) => issue >= START_ISSUE)
  .sort((a, b) => a - b);
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const context = await browser.newContext({
  viewport: { width: 1200, height: 900 },
  deviceScaleFactor: 2,
  ignoreHTTPSErrors: true,
});

let written = 0;
const failures = [];
const manifest = [];

for (const issue of issues) {
  const page = await context.newPage();
  const issueCards = cards.filter((card) => card.issue === issue);
  page.on("requestfailed", (request) => {
    if (request.resourceType() === "image") failures.push({ issue, url: request.url() });
  });
  page.on("pageerror", (error) => console.log(`pageerror issue ${issue}: ${error.message}`));
  await page.goto(`file://${root}/${RENDER_HTML}?issue=${issue}`, { waitUntil: "load", timeout: 60000 });
  const rendered = await page.evaluate(() => window.__cardsReady);
  if (rendered !== issueCards.length) console.log(`issue ${issue}: rendered ${rendered} / ${issueCards.length}`);
  await page.waitForTimeout(120);
  const nodes = page.locator(".render-card");
  for (let index = 0; index < issueCards.length; index += 1) {
    const card = issueCards[index];
    const file = fileName(card);
    const nameInfo = await nodes.nth(index).locator("[data-name]").evaluate((el) => ({ width: el.clientWidth, scrollWidth: el.scrollWidth, fontSize: getComputedStyle(el).fontSize }));
    if (nameInfo.scrollWidth > nameInfo.width + 0.5) console.log(`name overflow ${file}`, nameInfo);
    await nodes.nth(index).screenshot({
      path: path.join(outDir, file),
      type: "jpeg",
      quality: 90,
      timeout: 60000,
    });
    manifest.push({
      serial: pad(card.serial, 4),
      issue: pad(card.issue, 2),
      key: card.key,
      id: card.id,
      title: card.title,
      display_title: String(card.title).toUpperCase(),
      stage: card.stage,
      rarity: card.rarity,
      rarity_label: { common: "普通", rare: "稀有", epic: "史诗", legendary: "传说" }[card.rarity],
      filename: file,
      art: card.art,
      art_kind: card.artKind,
    });
    written += 1;
    if (written % 50 === 0) console.log(`written ${written} / ${cards.length}`);
  }
  await page.close();
}

const header = ["serial", "issue", "key", "id", "title", "display_title", "stage", "rarity", "rarity_label", "filename", "art", "art_kind"];
const csv = [header.join(","), ...manifest.map((row) => header.map((key) => `"${String(row[key] ?? "").replace(/"/g, '""')}"`).join(","))].join("\n") + "\n";
fs.writeFileSync(path.join(root, "manifest.csv"), "\uFEFF" + csv);
fs.writeFileSync(path.join(root, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(JSON.stringify({ written, images: fs.readdirSync(outDir).filter((name) => name.endsWith(".jpg")).length, failures: failures.length, failuresSample: failures.slice(0, 10) }));
await browser.close();
