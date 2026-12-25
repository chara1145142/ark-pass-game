import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve card-ratio print art first. For stage-1 cards where no E1 print exists,
// fall back to the same operator's E2 print so the face remains full-body and centered.
const root = path.dirname(fileURLToPath(import.meta.url));
const cards = JSON.parse(fs.readFileSync(path.join(root, "cards-resolved.json"), "utf8"));
const source = "https://ark.rainfall.asia";

async function ok(url) {
  try {
    const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(15000) });
    return res.status === 200;
  } catch {
    return false;
  }
}

const queue = cards.slice();
const resolved = new Array(queue.length);
let next = 0;

async function resolve(card) {
  const same = `${source}/_v024/minigames/pass/print/${card.id}_${card.stage}.webp`;
  if (await ok(same)) return { ...card, art: same, artKind: "print" };
  if (card.stage === 1 && await ok(`${source}/_v024/minigames/pass/print/${card.id}_2.webp`)) {
    return { ...card, art: `${source}/_v024/minigames/pass/print/${card.id}_2.webp`, artKind: "print-e2-fallback" };
  }
  return card;
}

await Promise.all(Array.from({ length: 24 }, async () => {
  while (next < queue.length) {
    const index = next++;
    resolved[index] = await resolve(queue[index]);
  }
}));

const counts = {};
for (const card of resolved) counts[card.artKind] = (counts[card.artKind] || 0) + 1;
fs.writeFileSync(path.join(root, "cards-resolved-print.json"), JSON.stringify(resolved, null, 2));
fs.writeFileSync(path.join(root, "cards-resolved-print.js"), "window.CARDS = " + JSON.stringify(resolved) + ";\n");
console.log({ cards: resolved.length, sources: counts });
