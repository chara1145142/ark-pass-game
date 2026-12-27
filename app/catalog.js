import fs from 'node:fs';
import path from 'node:path';
import { config } from './config.js';

const catalog = JSON.parse(fs.readFileSync(config.catalogPath, 'utf8'));
let cardAssets = {};
try {
  cardAssets = JSON.parse(fs.readFileSync(path.join(config.dataDir, 'card-assets.json'), 'utf8'));
} catch {
  /* The card-face pack is optional so the base catalog still boots on older data dirs. */
}

export const TIERS = ['common', 'rare', 'epic', 'legendary'];

/** 每抽出特殊款式的概率，和品质无关；其余是素面。每档品质各有 FINISH_KINDS 种特殊款式，机会均等，名字在前端 pass-traits.js 的 FINISHES。 */
export const FINISH_ODDS = 0.1;
export const FINISH_KINDS = 4;

/** 卡面、立绘、缩略图和深度图换过之后加 1，否则浏览器会接着用旧缓存。 */
const ART_VERSION = 4;
const versioned = (url) => (url ? `${url}?v=${ART_VERSION}` : url);

/** "char_002_amiya:1" -> card metadata, issue number -> card keys */
const cards = new Map();
const issueCards = new Map();
const issues = [];

for (const issue of catalog) {
  const number = Number(issue.number);
  const keys = [];
  for (const operator of issue.operators || []) {
    const editions = Math.min(2, Math.max(1, Number(operator.editions) || 1));
    for (let stage = 1; stage <= editions; stage++) {
      const key = `${operator.id}:${stage}`;
      // This is the same rule the original client uses: core operators occupy
      // the top two tiers, everything else the bottom two, and stage shifts
      // the card one tier up.
      const rarity = TIERS[(operator.core ? 2 : 0) + stage - 1];
      const assets = cardAssets[key] || {};
      keys.push(key);
      cards.set(key, {
        key,
        id: operator.id,
        name: operator.name || operator.id,
        title: operator.title || '',
        number,
        stage,
        rarity,
        core: Boolean(operator.core),
        stars: Number(operator.stars) || 0,
        profession: operator.profession || '',
        team: operator.team || '',
        tint: issue.tint || '#888888',
        ...assets,
        face: versioned(assets.face),
        art: versioned(assets.art),
        thumb: versioned(`./media/thumbs/${operator.id}_${stage}.jpg`),
      });
    }
  }
  issueCards.set(number, keys);
  issues.push({ number, tint: issue.tint || '#888888', cards: keys });
}

// 光栅卡倾斜时翻到同一位干员另一阶段的卡面。
for (const card of cards.values()) {
  const other = cards.get(`${card.id}:${3 - card.stage}`);
  if (other?.face) card.pair = other.face;
}

export function quoteKeysForSeries(series) {
  if (!Number.isInteger(series) || series < 0) return null;
  if (series === 0) return [...issueCards.values()].flat();
  return issueCards.get(series) || null;
}

export function allIssueNumbers() {
  return [...issueCards.keys()];
}

export function getPoolKeys(series) {
  if (series === 0) return [...cards.keys()];
  return issueCards.get(series) || [];
}

export function getCard(key) {
  return cards.get(key) || null;
}

export function getCards() {
  return [...cards.values()];
}

export function getCatalogPayload() {
  return {
    tiers: TIERS,
    finish_odds: FINISH_ODDS,
    issues: issues.map((issue) => ({ ...issue })),
    cards: [...cards.values()],
  };
}
