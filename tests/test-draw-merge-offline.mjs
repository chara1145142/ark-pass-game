#!/usr/bin/env node
/**
 * 抽卡合并（仓库 1.12.0 抽卡 + 本站原有经济/钱包/180 上限 + 本站图鉴适配）离线回归测试。
 * 零第三方依赖、不连网络、不连真实数据库、不含任何服务器地址。
 *
 * 原理：把真实的 source/app/{draw,catalog,state,showcase,util,errors,config}.js 复制到系统临时目录，
 * 旁边写入一个支持快照回滚的内存版 db.js（模拟 pass_stamps / pass_counters / idempotency / players），
 * 动态 import 运行真实业务代码；结束后在 finally 里彻底删除临时目录。
 *
 * 用法：在 source/ 目录或任意目录执行
 *   node tests/test-draw-merge-offline.mjs
 * 退出码：0 = 全部通过；1 = 有断言失败。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(rootDir, 'data');
const passDir = path.join(rootDir, 'public', '_v024', 'minigames', 'pass');

let passed = 0;
const failures = [];
async function test(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`  PASS ${name}`);
  } catch (error) {
    failures.push({ name, message: error?.message || String(error) });
    console.error(`  FAIL ${name}\n    ${error?.stack || error}`);
  }
}

const MOCK_DB_JS = `
const tables = {
  players: new Map(), // player_id -> { state_json, version }
  pass_counters: new Map([['instance', 0]]),
  pass_stamps: new Set(), // "\${card_key}::\${serial}"
  idempotency: [], // rows
};
export const __tables = tables;

function snapshot() {
  return {
    players: new Map([...tables.players].map(([k, v]) => [k, { ...v }])),
    pass_counters: new Map(tables.pass_counters),
    pass_stamps: new Set(tables.pass_stamps),
    idempotency: tables.idempotency.map((r) => ({ ...r })),
  };
}
function restore(snap) {
  tables.players = snap.players;
  tables.pass_counters = snap.pass_counters;
  tables.pass_stamps = snap.pass_stamps;
  tables.idempotency = snap.idempotency;
  // keep exported reference in sync
  tables.players = tables.players;
}

async function executeOn(tablesRef, sql, params = []) {
  const norm = String(sql).replace(/\\s+/g, ' ').replace(/FOR UPDATE/gi, '').trim();
  const up = norm.toUpperCase();

  if (up.startsWith("INSERT IGNORE INTO PASS_COUNTERS")) {
    if (!tablesRef.pass_counters.has('instance')) { tablesRef.pass_counters.set('instance', 0); return [{ affectedRows: 1 }]; }
    return [{ affectedRows: 0 }];
  }
  if (up.startsWith("SELECT VALUE FROM PASS_COUNTERS")) {
    return [[{ value: tablesRef.pass_counters.get('instance') || 0 }]];
  }
  if (up.startsWith("UPDATE PASS_COUNTERS SET VALUE = VALUE + ?")) {
    tablesRef.pass_counters.set('instance', Number(tablesRef.pass_counters.get('instance') || 0) + Number(params[0]));
    return [{ affectedRows: 1 }];
  }
  if (up.startsWith("INSERT IGNORE INTO PASS_STAMPS")) {
    const key = params[0] + '::' + Number(params[1]);
    if (tablesRef.pass_stamps.has(key)) return [{ affectedRows: 0 }];
    tablesRef.pass_stamps.add(key);
    return [{ affectedRows: 1 }];
  }
  if (up.startsWith("SELECT STATE_JSON FROM PLAYERS WHERE PLAYER_ID = ?")) {
    const row = tablesRef.players.get(params[0]);
    return [row ? [{ state_json: row.state_json }] : []];
  }
  if (up.startsWith("SELECT REQUEST_HASH, RESPONSE_JSON FROM IDEMPOTENCY")) {
    const found = tablesRef.idempotency.filter((r) => r.player_id === params[0] && r.request_id === params[1]);
    return [found.map((r) => ({ request_hash: r.request_hash, response_json: r.response_json }))];
  }
  if (up.startsWith("UPDATE PLAYERS SET STATE_JSON = ?, VERSION = VERSION + 1 WHERE PLAYER_ID = ?")) {
    const row = tablesRef.players.get(params[1]);
    if (!row) return [{ affectedRows: 0 }];
    row.state_json = params[0];
    row.version = Number(row.version || 1) + 1;
    return [{ affectedRows: 1 }];
  }
  if (up.startsWith("INSERT INTO IDEMPOTENCY")) {
    tablesRef.idempotency.push({
      player_id: params[0], request_id: params[1], action: params[2], request_hash: params[3], status: 'done', response_json: params[4],
    });
    return [{ affectedRows: 1 }];
  }
  throw new Error('Mock db.js: unhandled SQL -> ' + norm);
}

let tail = Promise.resolve();
function enqueue(task) {
  const result = tail.then(task, task);
  tail = result.then(() => undefined, () => undefined);
  return result;
}

export function withTransaction(fn) {
  return enqueue(async () => {
    const snap = {
      players: new Map([...tables.players].map(([k, v]) => [k, { ...v }])),
      pass_counters: new Map(tables.pass_counters),
      pass_stamps: new Set(tables.pass_stamps),
      idempotency: tables.idempotency.map((r) => ({ ...r })),
    };
    const conn = { execute: async (sql, params = []) => executeOn(tables, sql, params) };
    try {
      const out = await fn(conn);
      return out;
    } catch (err) {
      tables.players.clear(); for (const [k, v] of snap.players) tables.players.set(k, v);
      tables.pass_counters.clear(); for (const [k, v] of snap.pass_counters) tables.pass_counters.set(k, v);
      tables.pass_stamps.clear(); for (const v of snap.pass_stamps) tables.pass_stamps.add(v);
      tables.idempotency.length = 0; for (const r of snap.idempotency) tables.idempotency.push(r);
      throw err;
    }
  });
}

export function query(sql, params = []) {
  return enqueue(async () => {
    const [rows] = await executeOn(tables, sql, params);
    return Array.isArray(rows) ? rows : [rows];
  });
}
export async function one(sql, params = []) {
  const rows = await query(sql, params);
  return Array.isArray(rows) ? (rows[0] || null) : null;
}
export async function closeDb() {}
`;

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'yyz-draw-merge-test-'));
let exitCode = 0;

try {
  const appDir = path.join(tmpRoot, 'app');
  fs.mkdirSync(appDir, { recursive: true });
  for (const f of ['draw.js', 'catalog.js', 'state.js', 'showcase.js', 'util.js', 'errors.js', 'config.js']) {
    fs.copyFileSync(path.join(rootDir, 'app', f), path.join(appDir, f));
  }
  fs.writeFileSync(path.join(appDir, 'db.js'), MOCK_DB_JS, 'utf8');
  // Pure profile helpers used by showcase.js (same logic as app/profile.js, without SQL dependencies).
  fs.writeFileSync(path.join(appDir, 'profile.js'), [
    "export function ownerLabel(playerId, nickname = '') {",
    "  if (nickname) return nickname;",
    "  const tail = String(playerId || '').replace(/[^a-zA-Z0-9]/g, '').slice(-4).toUpperCase();",
    "  return tail ? `PASS-${tail}` : 'PASS-OWNER';",
    "}",
    "export const profileOf = (state) => ({ nickname: state?.profile?.nickname || '', avatar: state?.profile?.avatar || '' });",
    "",
  ].join('\n'), 'utf8');
  process.env.ARK_DATA_DIR = dataDir;
  process.env.ARK_COOKIE_NAME = 'yyz_offline_draw_test_sid';

  const { __tables } = await import(pathToFileURL(path.join(appDir, 'db.js')).href);
  const catalogMod = await import(pathToFileURL(path.join(appDir, 'catalog.js')).href);
  const drawMod = await import(pathToFileURL(path.join(appDir, 'draw.js')).href);
  const showcaseMod = await import(pathToFileURL(path.join(appDir, 'showcase.js')).href);
  const traitsPath = path.join(passDir, 'pass-traits.js');
  // pass-traits.js only touches document inside canvas helpers; importing it in Node is safe.
  const traitsMod = await import(pathToFileURL(traitsPath).href);

  const seed = JSON.parse(fs.readFileSync(path.join(dataDir, 'seed-state.json'), 'utf8'));
  let playerSeq = 0;
  function makePlayer(overrides = {}, farmExtra = {}) {
    playerSeq += 1;
    const playerId = `RI-TEST${String(playerSeq).padStart(6, '0')}`;
    const state = structuredClone(seed);
    state.player = playerId;
    Object.assign(state, overrides);
    state.farm = { yuan: Number(state.balance || 0), ...farmExtra };
    __tables.players.set(playerId, { state_json: JSON.stringify(state), version: 1 });
    return { session: { player_id: playerId, email: null }, playerId };
  }
  function getStored(playerId) {
    return JSON.parse(__tables.players.get(playerId).state_json);
  }
  const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;

  await test('新版卡池：784 款活跃官方形态（:1/:2）、56 期、135 适格干员、旧 :3/:4 软退役', () => {
    const { TIERS, getPoolKeys, getCard, getCatalogPayload, getActiveCards } = catalogMod;
    assert.deepEqual(TIERS, ['common', 'rare', 'epic', 'legendary', 'ultimate']);
    const active = getPoolKeys(0);
    assert.equal(active.length, 784);
    assert.equal(getActiveCards().length, 784);
    assert.ok(active.every((k) => Number(k.split(':')[1]) <= 2), 'active pool must contain only official stages');
    assert.equal(active.filter((k) => getCard(k).rarity === 'ultimate').length, 0);
    // 旧 :3/:4 软退役：可解析老存档实例，但不进任何卡池
    assert.ok(getCard('char_002_amiya:3')?.retired === true);
    assert.ok(getCard('char_002_amiya:4')?.retired === true);
    assert.ok(getCard('char_373_lionhd:3')?.retired === true);
    assert.ok(!active.includes('char_002_amiya:3'));

    const rawCatalog = JSON.parse(fs.readFileSync(path.join(dataDir, 'catalog.json'), 'utf8'));
    const rawOps = new Map();
    for (const iss of rawCatalog) for (const op of iss.operators || []) rawOps.set(op.id, op);
    // core 只保留阿米娅；总数 135（134 位官方 6 星 + 阿米娅）
    const coreOps = [...rawOps.values()].filter((op) => op.core);
    assert.equal(coreOps.length, 135);
    assert.equal(rawOps.get('char_002_amiya').core, true);
    for (const id of ['char_373_lionhd', 'char_294_ayer', 'char_102_texas', 'char_140_whitew']) {
      assert.equal(rawOps.get(id).core, false, `${id} should be demoted`);
    }
    // 56 期，每期池只含活跃官方形态，款数 = 各干员 editions 之和
    const payload = getCatalogPayload();
    assert.equal(payload.issues.length, 56);
    assert.equal(payload.hidden_share, 0.05);
    for (const issue of payload.issues) {
      const raw = rawCatalog.find((x) => Number(x.number) === Number(issue.number));
      const expectLen = raw.operators.reduce((sum, op) => sum + Math.min(2, Math.max(1, Number(op.editions) || 1)), 0);
      assert.equal(issue.cards.length, expectLen, `issue ${issue.number} len=${issue.cards.length} expected=${expectLen}`);
      assert.ok(issue.cards.every((k) => Number(k.split(':')[1]) <= 2));
    }
    // 官方星级校验
    for (const key of active) {
      const c = getCard(key);
      const op = rawOps.get(c.id);
      assert.equal(c.stars, Number(op.stars), `stars mismatch on ${key}: got ${c.stars}, official ${op.stars}`);
      assert.ok(c.stars >= 1 && c.stars <= 6);
    }
    assert.equal(getCard('char_002_amiya:1').stars, 5);
    assert.equal(getCard('char_002_amiya:2').stars, 5);
    assert.equal(getCard('char_113_cqbw:1').stars, 6);
    assert.equal(getCard('char_298_susuro:1').stars, 4);
    assert.equal(payload.finish_odds, 0.1);
    assert.equal(payload.ultimate_odds.mixed, 0.002);
    assert.equal(payload.ultimate_odds.series, 0.0005);
    assert.equal(payload.serial.range, 10000);
  });
  await test('784 活跃卡面 + 旧 278 材质位共 1062 卡面/缩略图/立绘与 794 深度图齐全、URL 带 ?v=9', () => {
    const { getPoolKeys, getCard, getCards } = catalogMod;
    const urlToPath = (u) => path.join(passDir, u.split('?')[0].replace(/^\.\//, ''));
    for (const c of getCards()) {
      assert.ok(c.key, 'card key missing');
      assert.ok(c.face.includes('?v=9') && c.art.includes('?v=9') && c.thumb.includes('?v=9'), `cache version missing on ${c.key}`);
      for (const u of [c.face, c.art, c.thumb]) {
        const p = urlToPath(u);
        assert.ok(fs.existsSync(p) && fs.statSync(p).size > 0, `asset missing: ${u}`);
      }
    }
    // 活跃卡的深度图完整、光栅 pair 卡面存在
    for (const k of getPoolKeys(0)) {
      const c = getCard(k);
      if (c.rarity !== 'common') {
        const depthUrl = c.art.replace('/card-art/', '/card-depth/');
        assert.ok(fs.existsSync(urlToPath(depthUrl)), `depth map missing for ${k}: ${depthUrl}`);
      }
      if (c.pair) assert.ok(fs.existsSync(urlToPath(c.pair)), `pair face missing: ${c.pair}`);
    }
    const countFiles = (sub) => fs.readdirSync(path.join(passDir, 'media', sub)).length;
    assert.equal(countFiles('card-faces'), 1062);
    assert.equal(countFiles('thumbs'), 1062);
    assert.equal(countFiles('card-art'), 1062);
    assert.equal(countFiles('card-depth'), 794);
    // 老旧 .jpg 立绘已全部移除
    assert.equal(fs.readdirSync(path.join(passDir, 'media', 'card-art')).filter((n) => n.endsWith('.jpg')).length, 0);
  });
  await test('概率权重：新普通池无 ultimate，混盒 73.3/21/4.5/1.2/0%，系列 70/27/2.75/0.25/0%', () => {
    const { buildPool } = drawMod;
    assert.deepEqual(buildPool({}, 0).weights.map((w) => Number(w.toFixed(6))), [0.733, 0.21, 0.045, 0.012, 0]);
    const sum = buildPool({}, 0).weights.reduce((a, b) => a + b, 0);
    assert.ok(near(sum, 1));
    for (const s of new Set(catalogMod.getPoolKeys(0).map((k) => catalogMod.getCard(k).number))) {
      const keys = catalogMod.getPoolKeys(s);
      const cards = keys.map((k) => catalogMod.getCard(k));
      const raw = [0.7, 0.27, 0.0275, 0.0025];
      // 缺失的权重档位为 0（如第 6 期新核心规则下无 epic/legendary 卡）；有效档位按其在池内的原始权重抽取
      const exp = raw.map((w, i) => (cards.some((c) => catalogMod.TIERS.indexOf(c.rarity) === i) ? w : 0)).concat([0]);
      const w = buildPool({}, s).weights;
      assert.ok(w.every((x, i) => near(x, exp[i])), `series ${s} weights ${w} expected ${exp}`);
    }
  });
  await test('rollWear 与 rollFinish 分布区间符合仓库口径', () => {
    const { rollWear, rollFinish } = drawMod;
    const single = Array.from({ length: 20000 }, (_, i) => rollWear(1, 0, (i + 0.5) / 20000));
    const many = Array.from({ length: 20000 }, (_, i) => rollWear(10, 0, (i + 0.5) / 20000));
    const spec = Array.from({ length: 20000 }, (_, i) => rollWear(1, 2, (i + 0.5) / 20000));
    const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
    assert.ok(single.every((w) => w >= 0 && w <= 1));
    assert.ok(many.every((w) => w >= 0 && w <= 1));
    assert.ok(near(mean(single), 1 / 1.55, 0.01), `single mean ${mean(single)}`);
    assert.ok(near(mean(many), 1 / 2.3, 0.01), `many mean ${mean(many)}`);
    assert.ok(spec.every((w) => w >= 0 && w <= 0.5));
    assert.ok(near(mean(spec), 0.2, 0.005), `special mean ${mean(spec)}`);
    const fs = Array.from({ length: 100000 }, (_, i) => rollFinish((i + 0.5) / 100000));
    assert.equal(fs.filter((x) => x === 0).length, 90000);
    for (const k of [1, 2, 3, 4]) assert.ok(near(fs.filter((x) => x === k).length / 100000, 0.025, 0.001));
  });

  await test('rollStyle 三层漏斗：仅六星精二/阿米娅精二隐藏，C 档 H=5%，猩红殿堂各半，其余 90% 素面 / 10% 普通特殊', () => {
    const { rollStyle, isHiddenEligible } = drawMod;
    const wE2 = catalogMod.getCard('char_113_cqbw:2');
    const amiyaE2 = catalogMod.getCard('char_002_amiya:2');
    const amiyaE1 = catalogMod.getCard('char_002_amiya:1');
    const fiveE2 = catalogMod.getCard('char_174_slbell:2');
    const fourE2 = catalogMod.getCard('char_298_susuro:2');
    assert.ok(isHiddenEligible(wE2) && isHiddenEligible(amiyaE2));
    assert.ok(!isHiddenEligible(amiyaE1) && !isHiddenEligible(fiveE2) && !isHiddenEligible(fourE2));
    // 第一层：unit1 >= 10% 直接素面，不进入隐藏判定（即使 unit2 很小）
    for (let i = 0; i < 1000; i++) {
      assert.deepEqual(rollStyle(wE2, 0.1 + (i + 0.5) * 0.9 / 1000, 0.001), { finish: 0, hidden: 0 });
    }
    // 特殊分支内：H=5% 隐藏（猩红/殿堂各 2.5%），其余 95% 四款均分（各 23.75%）
    const N = 100000;
    let c1 = 0, c2 = 0;
    const fc = [0, 0, 0, 0, 0];
    for (let i = 0; i < N; i++) {
      const r = rollStyle(wE2, 0.05, (i + 0.5) / N);
      if (r.hidden === 1) c1 += 1;
      else if (r.hidden === 2) c2 += 1;
      else fc[r.finish] += 1;
    }
    assert.equal(c1, 2500);
    assert.equal(c2, 2500);
    for (const k of [1, 2, 3, 4]) assert.ok(Math.abs(fc[k] - 23750) <= 2, `finish ${k}: ${fc[k]}`);
    // 非适格卡：特殊分支内只有普通特殊，没有隐藏
    let seenHidden = false, seenFinish = false;
    for (let i = 0; i < N; i++) {
      const r = rollStyle(fiveE2, 0.05, (i + 0.5) / N);
      if (r.hidden) seenHidden = true;
      if (r.finish > 0) seenFinish = true;
    }
    assert.equal(seenHidden, false);
    assert.equal(seenFinish, true);
    // 阿米娅精二走同一漏斗
    assert.deepEqual(rollStyle(amiyaE2, 0.05, 0.01), { finish: 0, hidden: 1 });
    assert.deepEqual(rollStyle(amiyaE2, 0.05, 0.03), { finish: 0, hidden: 2 });
  });

  await test('随机钢印 rollSerial / keepSerial：小号只给特殊款、0000 抽不到、吉利号低保留率', () => {
    const { rollSerial, keepSerial } = drawMod;
    for (let i = 0; i < 20000; i++) {
      const u = (i + 0.5) / 20000;
      const plain = rollSerial(0, 10000, u);
      assert.ok(plain >= 100 && plain <= 9999);
      const sp = rollSerial(3, 10000, u);
      assert.ok(sp >= 0 && sp <= 9999);
    }
    assert.ok(keepSerial(0, 0) === false && keepSerial(0, 0.999) === false);
    for (const s of [520, 1314, 6666, 1234]) assert.ok(keepSerial(s, 0.0999) && !keepSerial(s, 0.1));
  });

  await test('本地 finishOf / finishNameOf：默认素面、按官方星级模板查款式、大隐藏显示猩红/殿堂', () => {
    const { finishOf, finishNameOf } = traitsMod;
    assert.equal(finishOf('legendary', { rarity: 'legendary', serial_number: 5 }, 12345), 0);
    assert.equal(finishOf('epic', {}, 99), 0);
    assert.equal(finishOf('rare', { finish: 0 }, 1), 0);
    assert.equal(finishOf('rare', { finish: 3 }, 1), 3);
    assert.equal(finishOf('common', null, 1), 0);
    assert.equal(finishNameOf({ stars: 5 }, { finish: 1 }), '极光');
    assert.equal(finishNameOf({ stars: 6 }, { finish: 1 }), '星轨');
    assert.equal(finishNameOf({ stars: 6 }, { finish: 4 }), '熔金');
    assert.equal(finishNameOf({ stars: 4 }, { finish: 4 }), '光栅');
    assert.equal(finishNameOf({ stars: 3 }, { finish: 2 }), '珠光');
    assert.equal(finishNameOf({ stars: 5 }, { finish: 0, hidden: 1 }), '猩红');
    assert.equal(finishNameOf({ stars: 5 }, { finish: 0, hidden: 2 }), '殿堂');
    assert.equal(finishNameOf({ stars: 6 }, { finish: 1, hidden: 2 }), '殿堂');
  });

  await test('draw() 全流程：钱包 balance/farm.yuan 同步、剔除 farm、扣费、finish 落库、幂等回放与 409', async () => {
    const { draw } = drawMod;
    const { session, playerId } = makePlayer({ balance: 50000 });
    const res = await draw(session, { series: 0, mode: 'many', count: 100, request_id: 'req-draw-1' });
    assert.equal(res.results.length, 100);
    assert.equal(res.cost, 1000);
    assert.ok(!('farm' in res.state), 'response.state should not contain farm');
    const stored = getStored(playerId);
    assert.equal(stored.balance, 49000);
    assert.equal(stored.farm.yuan, 49000, 'farm.yuan must mirror balance after draw');
    assert.equal(stored.draws, 100);
    assert.equal(stored.mixed_draws, 100);
    for (const r of res.results) {
      assert.ok(Number.isInteger(r.drawn.finish) && r.drawn.finish >= 0 && r.drawn.finish <= 4);
      assert.ok(Number.isInteger(r.drawn.hidden) && r.drawn.hidden >= 0 && r.drawn.hidden <= 2);
      if (r.drawn.hidden > 0) assert.equal(r.drawn.finish, 0, 'hidden base style keeps finish=0');
      assert.ok(Number.isInteger(r.drawn.serial_number) && r.drawn.serial_number > 0);
    }
    // 幂等回放：同 request_id 同 body 不重复扣钱；不同 body 同 request_id 409
    const replay = await draw(session, { series: 0, mode: 'many', count: 100, request_id: 'req-draw-1' });
    assert.deepEqual(replay, res);
    assert.equal(getStored(playerId).balance, 49000);
    await assert.rejects(
      draw(session, { series: 0, mode: 'many', count: 10, request_id: 'req-draw-1' }),
      /请求编号与内容不一致/,
    );
  });

  await test('自动售卖：特殊款式不被回收、普通素面按规则回收并回款同步 farm.yuan、六星默认不卖', async () => {
    const { draw, setAutoSell } = drawMod;
    const { session, playerId } = makePlayer({ balance: 100000, mixed_max_draws: 0 }); // 压测 1000 连抽时显式关闭 180 上限（与仓库压测一致）
    await setAutoSell(session, {
      request_id: 'as-cfg-1',
      config: {
        enabled: true,
        tiers: {
          common: { enabled: true, keep_wear_lt: 0 },
          rare: { enabled: false, keep_wear_lt: 0.9 },
          epic: { enabled: false, keep_wear_lt: 0.9 },
          legendary: { enabled: false, keep_wear_lt: 0.7 },
        },
        protect_serial_lte: 0, // 关掉前 N 号保护以便验证纯 finish 豁免
        protect_heavy: false,
        keep_last: false,
      },
    });
    // 老玩家 cfg 缺 ultimate 档 → normalizeAutoSellConfig 自动补默认 ultimate.enabled=false
    const st = getStored(playerId);
    assert.ok(st.auto_sell_cfg.tiers.ultimate && st.auto_sell_cfg.tiers.ultimate.enabled === false);

    const drawCount = 1000;
    const res = await draw(session, { series: 0, mode: 'many', count: drawCount, request_id: 'req-as-draw' });
    const plainCommonSold = res.results.filter((r) => r.drawn.rarity === 'common' && r.drawn.finish === 0);
    assert.ok(plainCommonSold.length > 100, 'expected a healthy number of plain common cards to auto-sell');
    assert.ok(plainCommonSold.every((r) => r.auto_sold > 0), 'plain common should auto-sell under keep_wear_lt=0 & serial_lte=0');
    const specialInResults = res.results.filter((r) => r.drawn.finish > 0);
    assert.ok(specialInResults.length > 20);
    assert.ok(specialInResults.every((r) => r.auto_sold === 0), 'special finish must never be auto-sold');
    assert.ok(specialInResults.every((r) => r.drawn.wear_float <= 0.5));
    const hiddenInResults = res.results.filter((r) => r.drawn.hidden > 0);
    assert.ok(hiddenInResults.every((r) => r.auto_sold === 0), 'hidden base styles must never be auto-sold');
    assert.ok(hiddenInResults.every((r) => r.drawn.wear_float <= 0.5));
    const stored = getStored(playerId);
    const specialHeld = stored.instances.filter((it) => it.finish > 0);
    assert.equal(specialHeld.length, specialInResults.length);
    assert.equal(stored.farm.yuan, stored.balance, 'farm.yuan must sync after auto-sell refunds');
    const refundTotal = res.results.reduce((s, r) => s + Number(r.auto_sold || 0), 0);
    assert.equal(stored.balance, 100000 - drawCount * 10 + refundTotal, 'wallet balance = start - cost + auto-sell refunds');

    // 历史遗留无 finish 字段实例不被误判为特殊款豁免：再测一次（shouldAutoSell 内部 if (item.finish)）
    // 这里直接验证 setAutoSell 全禁用时拒绝
    await assert.rejects(
      setAutoSell(session, { request_id: 'as-cfg-bad', config: { enabled: true, tiers: { common: { enabled: false }, rare: { enabled: false }, epic: { enabled: false }, legendary: { enabled: false }, ultimate: { enabled: false } } } }),
      /至少要启用一个自动回收品质/,
    );
  });

  await test('混盒 180 抽上限：原站提示文案、抽满后精选池仍可抽、非 featured 期拒绝', async () => {
    const { draw } = drawMod;
    const { session, playerId } = makePlayer({ balance: 100000, mixed_draws: 179, mixed_max_draws: 180 });
    await assert.rejects(draw(session, { series: 0, mode: 'many', count: 3, request_id: 'mx-1' }), (e) => e.status === 400 && /最多还能抽 1 抽/.test(e.message));
    const r = await draw(session, { series: 0, mode: 'single', request_id: 'mx-2' });
    assert.equal(r.results.length, 1);
    assert.equal(getStored(playerId).mixed_draws, 180);
    await assert.rejects(draw(session, { series: 0, mode: 'single', request_id: 'mx-3' }), (e) => e.status === 400 && e.message === '混盒池已抽满，该卡池已结束。');
    // 精选池不受影响
    const s = await draw(session, { series: 27, mode: 'many', count: 10, request_id: 'sr-1' });
    assert.equal(s.results.length, 10);
    assert.ok(s.results.every((r) => catalogMod.getCard(r.key).number === 27));
    // 非 featured 期（如第 2 期不在 featured [27,3,41,51,6]）拒绝
    await assert.rejects(draw(session, { series: 2, mode: 'single', request_id: 'sr-2' }), (e) => e.status === 400 && e.message === '这个卡池暂未开放。');
  });

  await test('随机钢印唯一性：已发号不再发、快发完扩 range 出五位数、0000 不出', async () => {
    const { draw } = drawMod;
    const { session, playerId } = makePlayer({ balance: 100000000, mixed_max_draws: 0 });
    const featured = getStored(playerId).featured[0];
    const keys = catalogMod.getPoolKeys(featured);
    // 人为预占 100..8999，模拟大部分四位号已发
    for (const k of keys) {
      for (let v = 100; v <= 8999; v++) __tables.pass_stamps.add(`${k}::${v}`);
    }
    const before = __tables.pass_stamps.size;
    const seen = [];
    for (let round = 0; round < 4; round++) {
      const { results } = await draw(session, { series: featured, mode: 'many', count: 1000, request_id: `st-${round}` });
      seen.push(...results.map((r) => r.drawn));
    }
    assert.equal(new Set(seen.map((it) => `${it.key}#${it.serial_number}`)).size, seen.length, 'all drawn stamps unique');
    assert.equal(__tables.pass_stamps.size, before + seen.length);
    assert.ok(seen.every((it) => it.serial_number !== 0));
    assert.ok(seen.every((it) => it.serial_number < 100 || it.serial_number > 8999));
    assert.ok(seen.some((it) => it.serial_number > 9999), 'five-digit serials should appear after range expansion');
    assert.ok(seen.filter((it) => it.serial_number < 100).every((it) => it.finish > 0 || it.hidden > 0));
  });

  await test('givePass 手动发卡：可发 0000 特殊款全新、扣号原子唯一、失败回滚不占号不扣钱', async () => {
    const { givePass } = drawMod;
    const { playerId } = makePlayer({ balance: 500 });
    const item = await givePass(playerId, 'char_002_amiya:3', 0, 2);
    assert.equal(item.serial_number, 0);
    assert.equal(item.wear_float, 0);
    assert.equal(item.finish, 2);
    assert.equal(item.hidden, 0);
    assert.ok(item.protected);
    await assert.rejects(givePass(playerId, 'char_002_amiya:3', 0, 1), (e) => e.status === 409);
    await assert.rejects(givePass(playerId, 'char_002_amiya:3', 5, 0), (e) => e.status === 400);
    // 手动发一张隐藏（阿米娅精二，hidden 1），并验证隐藏解锁历史字段
    const hid = await givePass(playerId, 'char_002_amiya:2', 6, 1, 1);
    assert.equal(hid.hidden, 1);
    assert.equal(hid.finish, 1);
    assert.ok(hid.protected);
    const st = getStored(playerId);
    assert.equal(st.balance, 500);
    assert.equal(st.draws, 0);
    assert.equal(st.instances.length, 2);
    assert.ok(st.unlocked.includes('char_002_amiya:3'));
    assert.ok(st.unlocked.includes('char_002_amiya:2'));
    assert.equal(st.hidden_unlocked.char_002_amiya.crimson, true);
    assert.ok(!__tables.pass_stamps.has('char_002_amiya:3::5'), 'failed givePass must rollback stamp claim');
  });

  await test('setNickname 保留可用并同步 farm.yuan', async () => {
    const { setNickname } = drawMod;
    const { session, playerId } = makePlayer({ balance: 234 });
    const res = await setNickname(session, { name: '缘缘测试' });
    assert.equal(res.nickname, '缘缘测试');
    assert.ok(!('farm' in res.state));
    const st = getStored(playerId);
    assert.equal(st.nickname, '缘缘测试');
    assert.equal(st.farm.yuan, 234);
  });

  await test('公开分享 showcase：5 档排序、返回 finish/prism/pair 且不泄露邮箱、免登录可读', async () => {
    const { setShowcase, getPublicShowcase } = showcaseMod;
    const { session, playerId } = makePlayer({
      balance: 100,
      account: { registered: true, email_hint: 'a***@b.com' },
      instances: [
        { instance_id: 1, key: 'char_002_amiya:1', rarity: 'epic', serial_number: 1, wear_float: 0.01 },
        { instance_id: 2, key: 'char_002_amiya:3', rarity: 'ultimate', serial_number: 2, wear_float: 0.2, finish: 1 },
      ],
    });
    // 默认自动选最佳：wear 0.01 的 :1 最低磨损
    const autoView = await getPublicShowcase(playerId);
    assert.equal(autoView.item.instance_id, 1);
    // 自定义展示六星卡
    await setShowcase(session, { instance_id: 2 });
    const custom = await getPublicShowcase(playerId);
    assert.equal(custom.custom, true);
    assert.equal(custom.item.finish, 1);
    assert.equal(custom.card.rarity, 'ultimate');
    assert.equal(custom.card.prism, false);
    assert.ok(custom.card.face.includes('?v=9'));
    const serialized = JSON.stringify(custom);
    assert.ok(!serialized.includes('@') && !serialized.includes('email_hint'), 'public showcase payload must not leak email');

    // 大隐藏公开分享：item.hidden=2 用阿米娅 :4 材质底图，星数仍官方 5 星，卡片进入 prism 渲染
    const hiddenPlayer = makePlayer({
      balance: 100,
      instances: [{ instance_id: 1, key: 'char_002_amiya:2', rarity: 'legendary', serial_number: 3, wear_float: 0.1, finish: 0, hidden: 2 }],
    });
    const hiddenView = await getPublicShowcase(hiddenPlayer.playerId);
    assert.equal(hiddenView.item.hidden, 2);
    assert.equal(hiddenView.card.hidden, 2);
    assert.equal(hiddenView.card.stars, 5);
    assert.equal(hiddenView.card.prism, true);
    assert.ok(hiddenView.card.face.includes('_e4.jpg'), `hidden material face: ${hiddenView.card.face}`);
  });
} finally {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
}

console.log(JSON.stringify({ ok: failures.length === 0, passed, failed: failures.length, failures }, null, 2));
process.exit(failures.length ? 1 : 0);
