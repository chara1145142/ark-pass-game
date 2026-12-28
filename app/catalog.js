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

/** 五档从低到高，界面上只显示 2–6 颗星。ultimate（6 星）是有传说卡的干员另外多出来的。 */
export const TIERS = ['common', 'rare', 'epic', 'legendary', 'ultimate'];

/** 6 星的概率，从 2 星里扣，其余各档不变；卡池里没有 6 星时不扣。前四档的概率在存档的 base_odds。 */
export const ULTIMATE_ODDS = { mixed: 0.002, series: 0.0005 };

/** 每抽出特殊款式的概率，和品质无关；其余是素面。每档品质各有 FINISH_KINDS 种特殊款式，机会均等，名字在前端 pass-traits.js 的 FINISHES。 */
export const FINISH_ODDS = 0.1;
export const FINISH_KINDS = 4;

/** 大隐藏出货漏斗第三层：仅官方 6 星精二 / 阿米娅精二在中了 10% 特殊模板后，再按此比例（C 档 H=5%）进入大隐藏权重池。 */
export const HIDDEN_SHARE = 0.05;

/**
 * 钢印号：同一款卡从 0 到 SERIAL_RANGE - 1 里随机，不重复，发完了范围扩大十倍。
 * 抽到小于 n 的概率是 (n / 范围) 的 SERIAL_CURVE 次方，所以号码越小越难出；小于 SERIAL_LOW 的只给特殊款式。
 * 0000 抽不到，只能用 admin.js 的 give-pass 手动发。
 */
export const SERIAL_RANGE = 10_000;
export const SERIAL_LOW = 100;
export const SERIAL_CURVE = 1.25;
/** 有特殊含义的号：叠号、顺子、520 和 1314 之类。抽中后只有 SERIAL_LUCKY_ODDS 的机会留下，否则重抽。 */
export const SERIAL_LUCKY = new Set([
  520, 521, 1314, 3344, 5200, 5201, 9420, 1024, 1688, 2333, 9527,
  111, 222, 333, 444, 555, 666, 777, 888, 999,
  1111, 2222, 3333, 4444, 5555, 6666, 7777, 8888, 9999,
  123, 234, 345, 456, 567, 678, 789, 1234, 2345, 3456, 4567, 5678, 6789,
]);
export const SERIAL_LUCKY_ODDS = 0.1;
export const lowSerialOdds = (range = SERIAL_RANGE) => (SERIAL_LOW / range) ** SERIAL_CURVE;

/** 卡面、立绘、缩略图和深度图换过之后加 1，否则浏览器会接着用旧缓存。 */
const ART_VERSION = 9;
const versioned = (url) => (url ? `${url}?v=${ART_VERSION}` : url);

/** "char_002_amiya:1" -> card metadata, issue number -> card keys；旧版六星 :3/:4 标记为 retired 仅用于老存档与隐藏材质展示。 */
const cards = new Map();
const activeKeys = [];
const issueCards = new Map();
const issues = [];
const operatorIndex = new Map();

for (const issue of catalog) {
  const number = Number(issue.number);
  const keys = [];
  for (const operator of issue.operators || []) {
    const editions = Math.min(2, Math.max(1, Number(operator.editions) || 1));
    operatorIndex.set(operator.id, { operator, number, tint: issue.tint || '#888888' });
    // 新版规则：普通卡池只放官方形态卡（精一 :1、精二 :2）；旧版 :3/:4 不再进池。
    for (let stage = 1; stage <= editions; stage++) {
      const key = `${operator.id}:${stage}`;
      const rarity = TIERS[(operator.core ? 2 : 0) + stage - 1];
      const assets = cardAssets[key] || {};
      keys.push(key);
      activeKeys.push(key);
      cards.set(key, {
        key,
        id: operator.id,
        name: operator.name || operator.id,
        title: operator.title || '',
        number,
        stage,
        rarity,
        prism: stage === 4,
        core: Boolean(operator.core),
        stars: Number(operator.stars) || 0,
        profession: operator.profession || '',
        team: operator.team || '',
        tint: issue.tint || '#888888',
        retired: false,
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

// 旧版 :3/:4 六星卡：软退役。保留元数据供老存档老物品在仓库/检视/分享中查看回收，但不再进入任何抽卡池与图鉴主形态。
for (const [key, assets] of Object.entries(cardAssets)) {
  if (cards.has(key)) continue;
  const [id, stageText] = key.split(':');
  const stage = Number(stageText);
  if (!(stage >= 3)) continue;
  const info = operatorIndex.get(id);
  if (!info) continue;
  const { operator, number, tint } = info;
  cards.set(key, {
    key,
    id,
    name: operator.name || id,
    title: operator.title || '',
    number,
    stage,
    rarity: 'ultimate',
    prism: stage === 4,
    core: Boolean(operator.core),
    stars: Number(operator.stars) || 0,
    profession: operator.profession || '',
    team: operator.team || '',
    tint,
    retired: true,
    ...assets,
    face: versioned(assets.face),
    art: versioned(assets.art),
    thumb: versioned(`./media/thumbs/${id}_${stage}.jpg`),
  });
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
  if (series === 0) return [...activeKeys];
  return issueCards.get(series) || [];
}

export function getCard(key) {
  return cards.get(key) || null;
}

export function getCards() {
  return [...cards.values()];
}

/** 当前正式卡池/图鉴使用的活跃官方形态卡（784 款）；老存档里的 retired :3/:4 不计入。 */
export function getActiveCards() {
  return activeKeys.map((key) => cards.get(key)).filter(Boolean);
}

export function getCatalogPayload() {
  return {
    tiers: TIERS,
    finish_odds: FINISH_ODDS,
    hidden_share: HIDDEN_SHARE,
    serial: { range: SERIAL_RANGE, low: SERIAL_LOW, low_odds: lowSerialOdds() },
    ultimate_odds: ULTIMATE_ODDS,
    issues: issues.map((issue) => ({ ...issue })),
    cards: [...cards.values()],
  };
}
