import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const apiBase = (process.env.ARK_PASS_API_BASE || "http://127.0.0.1:3010").replace(/\/+$/, "");
const response = await fetch(`${apiBase}/api/catalog`);
if (!response.ok) throw new Error(`catalog ${response.status}`);
const catalog = await response.json();
const byKey = new Map(catalog.cards.map((card) => [card.key, card]));
const ordered = [];
const seen = new Set();
for (const issue of catalog.issues) {
  for (const key of issue.cards) {
    if (seen.has(key)) continue;
    seen.add(key);
    const card = byKey.get(key);
    if (card) ordered.push({ ...card, issue: issue.number, issueTint: issue.tint });
  }
}
fs.writeFileSync(path.join(root, "cards.json"), JSON.stringify(ordered, null, 2));
console.log({ issues: catalog.issues.length, cards: ordered.length });
