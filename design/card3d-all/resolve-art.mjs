import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const cards = JSON.parse(fs.readFileSync(path.join(root, "cards.json"), "utf8"));
const source = "https://ark.rainfall.asia";
const publicBase = (process.env.ARK_PASS_PUBLIC_BASE || "http://127.0.0.1/_v024/minigames/pass").replace(/\/+$/, "");

async function ok(url) {
  try {
    const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(15000) });
    return res.status === 200;
  } catch {
    return false;
  }
}

async function resolve(card, index) {
  const full = `${source}/_v024/minigames/pass/full/${card.id}_${card.stage}.webp`;
  let art = "";
  let artKind = "";
  if (await ok(full)) {
    art = full;
    artKind = "full";
  } else if (card.stage === 2 && await ok(`${source}/_v024/minigames/pass/full/${card.id}_1.webp`)) {
    art = `${source}/_v024/minigames/pass/full/${card.id}_1.webp`;
    artKind = "full";
  } else {
    const portrait = `${source}/assets/char/portrait/${card.id}_1.webp`;
    if (await ok(portrait)) {
      art = portrait;
      artKind = "portrait";
    } else {
      art = `${publicBase}/media/cards/${card.id}.jpg`;
      artKind = "print";
    }
  }
  return { ...card, serial: index + 1, art, artKind };
}

const queue = cards.slice();
const resolved = new Array(queue.length);
let next = 0;
await Promise.all(Array.from({ length: 18 }, async () => {
  while (next < queue.length) {
    const index = next++;
    resolved[index] = await resolve(queue[index], index);
  }
}));

const counts = {};
for (const card of resolved) counts[card.artKind] = (counts[card.artKind] || 0) + 1;
fs.writeFileSync(path.join(root, "cards-resolved.json"), JSON.stringify(resolved, null, 2));
fs.writeFileSync(path.join(root, "cards-resolved.js"), "window.CARDS = " + JSON.stringify(resolved) + ";\n");
console.log({ cards: resolved.length, sources: counts });
