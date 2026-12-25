import crypto from 'node:crypto';
import { withTransaction } from './db.js';
import { HttpError } from './errors.js';
import { TIERS, getCard, getPoolKeys } from './catalog.js';
import { applyDynamicState } from './state.js';
import { nowSec, sha256Hex } from './util.js';

const RARITY_BASE = { common: 1, rare: 10, epic: 30, legendary: 100 };
const DEFAULT_AUTO_SELL = {
  enabled: false,
  tiers: {
    common: { enabled: true, keep_wear_lt: 0 },
    rare: { enabled: true, keep_wear_lt: 0.9 },
    epic: { enabled: true, keep_wear_lt: 0.9 },
    legendary: { enabled: false, keep_wear_lt: 0.7 },
  },
  protect_serial_lte: 10,
  protect_heavy: false,
  keep_last: false,
};

function randomUnit() {
  return crypto.randomInt(0, 1_000_000) / 1_000_000;
}

function normalizedOdds(state, series) {
  const raw = state.odds && state.odds[String(series)];
  let weights;
  if (Array.isArray(raw) && raw.length === 4) {
    weights = raw.map((entry) => {
      if (Array.isArray(entry)) return Number(entry[0]) / Number(entry[1]);
      return Number(entry);
    });
  } else {
    const base = state.base_odds && (series === 0 ? state.base_odds.mixed : state.base_odds.series);
    if (Array.isArray(base) && base.length === 4) weights = base.map(Number);
  }
  if (!Array.isArray(weights)) weights = [73.3, 21, 4.5, 1.2];
  const cleaned = weights.map((w) => (Number.isFinite(w) && w > 0 ? w : 0));
  const sum = cleaned.reduce((a, b) => a + b, 0);
  if (!(sum > 0)) return [0.733, 0.21, 0.045, 0.012];
  return cleaned.map((w) => w / sum);
}

function buildPool(state, series) {
  const keys = getPoolKeys(series);
  if (!keys.length) throw new HttpError(400, '这个卡池不存在。');
  const byTier = TIERS.map(() => []);
  for (const key of keys) {
    const card = getCard(key);
    if (!card) continue;
    const tier = TIERS.indexOf(card.rarity);
    if (tier >= 0) byTier[tier].push(card);
  }
  const rawWeights = normalizedOdds(state, series);
  const weights = rawWeights.map((w, index) => (byTier[index].length ? w : 0));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  if (!(totalWeight > 0)) throw new HttpError(500, '卡池概率数据不完整。');
  return { byTier, weights, totalWeight };
}

function pickFromPool(pool) {
  const roll = randomUnit() * pool.totalWeight;
  let seen = 0;
  let index = pool.byTier.length - 1;
  for (let i = 0; i < pool.weights.length; i++) {
    seen += pool.weights[i];
    if (pool.weights[i] > 0 && roll < seen) {
      index = i;
      break;
    }
  }
  const cards = pool.byTier[index];
  if (!cards || !cards.length) {
    const available = pool.byTier.find((list) => list.length);
    if (!available) throw new HttpError(500, '卡池没有可用通行证。');
    return available[crypto.randomInt(0, available.length)];
  }
  return cards[crypto.randomInt(0, cards.length)];
}

function valuation(card, item) {
  const wear = item.wear_float;
  const base = RARITY_BASE[card.rarity] || 1;
  const tenth = Math.max(1, Math.floor(base / 10));
  const heavy = wear > 0.85;
  const finish = wear < 0.07 || heavy
    ? Math.max(2, Math.floor(base / 5))
    : wear < 0.15 ? tenth : 0;
  const stamp = item.serial_number <= 10 && (wear < 0.65 || heavy) ? tenth : 0;
  const resale = wear >= 0.65 && !heavy
    ? Math.max(1, Math.floor((base * 3) / 10))
    : base + finish + stamp;
  const reasons = [];
  if (card.stage === 2) reasons.push('stage2');
  if (card.core) reasons.push('core');
  if (wear < 0.15) reasons.push(wear < 0.07 ? 'flawless' : 'near_flawless');
  if (heavy) reasons.push('heavy');
  if (item.serial_number <= 10) reasons.push('low_serial');
  return { resale, protected: reasons.length > 0 };
}

function normalizeAutoSellConfig(input, previous) {
  const fallback = previous && typeof previous === 'object' ? previous : DEFAULT_AUTO_SELL;
  const source = input && typeof input === 'object' ? input : {};
  const tiersSource = source.tiers && typeof source.tiers === 'object' ? source.tiers : fallback.tiers || {};
  const tiers = {};
  for (const tier of TIERS) {
    const current = (fallback.tiers && fallback.tiers[tier]) || DEFAULT_AUTO_SELL.tiers[tier];
    const incoming = tiersSource[tier] && typeof tiersSource[tier] === 'object' ? tiersSource[tier] : current;
    const enabled = typeof incoming.enabled === 'boolean' ? incoming.enabled : Boolean(current.enabled);
    const rawKeep = Number(incoming.keep_wear_lt);
    const keep = Number.isFinite(rawKeep) ? Math.max(0, Math.min(1, rawKeep)) : Number(current.keep_wear_lt) || 0;
    tiers[tier] = { enabled, keep_wear_lt: keep };
  }
  const serialRaw = source.protect_serial_lte === undefined ? fallback.protect_serial_lte : source.protect_serial_lte;
  const serial = Number(serialRaw);
  const protect_serial_lte = Number.isInteger(serial) && serial > 0 ? Math.min(99999, serial) : 0;
  const enabled = typeof source.enabled === 'boolean'
    ? source.enabled
    : (source.config && typeof source.config.enabled === 'boolean' ? source.config.enabled : Boolean(fallback.enabled));
  return {
    enabled,
    tiers,
    protect_serial_lte,
    protect_heavy: typeof source.protect_heavy === 'boolean'
      ? source.protect_heavy
      : Boolean(fallback.protect_heavy),
    keep_last: typeof source.keep_last === 'boolean'
      ? source.keep_last
      : Boolean(fallback.keep_last),
  };
}

function shouldAutoSell(cfg, card, item, ownedBefore) {
  if (!cfg || !cfg.enabled) return false;
  if (cfg.protect_serial_lte > 0 && item.serial_number <= cfg.protect_serial_lte) return false;
  if (cfg.protect_heavy && item.wear_float > 0.85) return false;
  if (cfg.keep_last && ownedBefore === 0) return false;
  const tier = cfg.tiers && cfg.tiers[card.rarity];
  if (!tier || !tier.enabled) return false;
  const keepLt = Number(tier.keep_wear_lt) || 0;
  if (keepLt > 0 && item.wear_float < keepLt) return false;
  return true;
}

function ensureTray(state, series) {
  if (!state.trays || typeof state.trays !== 'object') state.trays = {};
  let tray = state.trays[String(series)];
  if (!tray || typeof tray !== 'object') tray = { round: 1, used: [] };
  if (!Number.isInteger(tray.round) || tray.round < 1) tray.round = 1;
  if (!Array.isArray(tray.used)) tray.used = [];
  tray.used = [...new Set(tray.used.filter((n) => Number.isInteger(n) && n >= 1 && n <= 8))];
  if (tray.used.length >= 8) {
    tray.round += 1;
    tray.used = [];
  }
  state.trays[String(series)] = tray;
  return tray;
}

async function allocateInstanceIds(conn, count) {
  await conn.execute("INSERT IGNORE INTO pass_counters (name, value) VALUES ('instance', 0)");
  const [rows] = await conn.execute("SELECT value FROM pass_counters WHERE name = 'instance' FOR UPDATE");
  const start = Number(rows[0].value) + 1;
  await conn.execute("UPDATE pass_counters SET value = value + ? WHERE name = 'instance'", [count]);
  return start;
}

async function nextSerial(conn, cardKey) {
  const [rows] = await conn.execute(
    'SELECT last_serial FROM pass_serials WHERE card_key = ? FOR UPDATE',
    [cardKey]
  );
  if (!rows.length) {
    await conn.execute('INSERT INTO pass_serials (card_key, last_serial) VALUES (?, 1)', [cardKey]);
    return 1;
  }
  const next = Number(rows[0].last_serial) + 1;
  await conn.execute('UPDATE pass_serials SET last_serial = ? WHERE card_key = ?', [next, cardKey]);
  return next;
}

async function runIdempotent(session, body, action, mutate) {
  const requestId = typeof body?.request_id === 'string' ? body.request_id.trim().slice(0, 64) : '';
  if (!requestId) throw new HttpError(400, '缺少请求编号。');
  const requestHash = sha256Hex(JSON.stringify(body));

  return withTransaction(async (conn) => {
    const [rows] = await conn.execute(
      'SELECT state_json FROM players WHERE player_id = ? FOR UPDATE',
      [session.player_id]
    );
    if (!rows.length) throw new HttpError(404, '玩家不存在。');
    const state = JSON.parse(rows[0].state_json);

    const [idem] = await conn.execute(
      'SELECT request_hash, response_json FROM idempotency WHERE player_id = ? AND request_id = ? LIMIT 1',
      [session.player_id, requestId]
    );
    if (idem.length) {
      if (idem[0].request_hash !== requestHash) {
        throw new HttpError(409, '请求编号与内容不一致，请刷新后重试。');
      }
      if (!idem[0].response_json) throw new HttpError(409, '请求正在处理，请稍后重试。');
      return JSON.parse(idem[0].response_json);
    }

    const extras = await mutate(conn, state);
    applyDynamicState(state, {
      player: session.player_id,
      email: session.email || null,
      now: nowSec(),
    });
    const response = { ...(extras || {}), state };
    await conn.execute(
      'UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?',
      [JSON.stringify(state), session.player_id]
    );
    await conn.execute(
      `INSERT INTO idempotency (player_id, request_id, action, request_hash, status, response_json)
       VALUES (?, ?, ?, ?, 'done', ?)`,
      [session.player_id, requestId, action, requestHash, JSON.stringify(response)]
    );
    return response;
  });
}

async function drawCore(conn, state, body) {
  const series = Number(body?.series);
  if (!Number.isInteger(series) || series < 0) throw new HttpError(400, '卡池参数错误。');
  if (series !== 0) {
    const featured = Array.isArray(state.featured) ? state.featured.map(Number) : [];
    if (!featured.includes(series)) throw new HttpError(400, '这个卡池暂未开放。');
  }

  const mode = body?.mode || 'single';
  if (!['single', 'tray', 'many'].includes(mode)) throw new HttpError(400, '抽卡方式错误。');

  const tray = ensureTray(state, series);
  let available = [1, 2, 3, 4, 5, 6, 7, 8].filter((n) => !tray.used.includes(n));
  if (!available.length) {
    tray.round += 1;
    tray.used = [];
    available = [1, 2, 3, 4, 5, 6, 7, 8];
  }

  let requestedSlot = null;
  if (mode === 'single' && body?.slot !== undefined && body?.slot !== null) {
    requestedSlot = Number(body.slot);
    if (!Number.isInteger(requestedSlot) || requestedSlot < 1 || requestedSlot > 8) {
      throw new HttpError(400, '盒号错误。');
    }
    if (tray.used.includes(requestedSlot)) throw new HttpError(400, '这一盒已经开过了。');
  }

  let count;
  if (mode === 'single') count = 1;
  else if (mode === 'tray') count = available.length;
  else {
    count = Number(body?.count);
    if (!Number.isInteger(count) || count < 1 || count > 1000) {
      throw new HttpError(400, '连抽数量错误。');
    }
  }

  const cost = series === 0 ? Number(state.costs?.mixed ?? 10) : Number(state.costs?.series ?? 25);
  const totalCost = cost * count;
  if (!Number.isFinite(totalCost) || totalCost < 0) throw new HttpError(500, '卡池价格配置错误。');
  const balance = Number(state.balance || 0);
  if (balance < totalCost) {
    throw new HttpError(400, `缘元不足，需要 ${totalCost}，当前 ${balance}。`);
  }
  if (series === 0) {
    const max = Number(state.mixed_max_draws || 0);
    const done = Number(state.mixed_draws || 0);
    if (max > 0 && done + count > max) {
      throw new HttpError(400, `混盒池本次最多还能抽 ${Math.max(0, max - done)} 盒。`);
    }
  }

  const pool = buildPool(state, series);
  const firstInstanceId = await allocateInstanceIds(conn, count);

  state.balance = balance - totalCost;
  state.instances = Array.isArray(state.instances) ? state.instances : [];
  state.counts = state.counts && typeof state.counts === 'object' ? state.counts : {};
  state.unlocked = Array.isArray(state.unlocked) ? state.unlocked : [];
  const unlockedSet = new Set(state.unlocked);
  const autoSellCfg = normalizeAutoSellConfig(state.auto_sell_cfg, DEFAULT_AUTO_SELL);
  state.auto_sell_cfg = autoSellCfg;

  const results = [];
  const newUnlocked = [];
  let nextInstanceId = firstInstanceId;

  for (let index = 0; index < count; index++) {
    let slot;
    if (mode === 'tray') {
      slot = available[index];
    } else if (mode === 'single' && requestedSlot) {
      slot = requestedSlot;
    } else {
      let free = [1, 2, 3, 4, 5, 6, 7, 8].filter((n) => !tray.used.includes(n));
      if (!free.length) {
        tray.round += 1;
        tray.used = [];
        free = [1, 2, 3, 4, 5, 6, 7, 8];
      }
      slot = free[crypto.randomInt(0, free.length)];
    }

    const round = tray.round;
    if (tray.used.includes(slot)) throw new HttpError(409, '盒子状态已变化，请刷新后重试。');
    tray.used.push(slot);
    if (tray.used.length >= 8) {
      tray.round += 1;
      tray.used = [];
      if (Array.isArray(tray.opened)) tray.opened = [];
    }

    const card = pickFromPool(pool);
    const serial = await nextSerial(conn, card.key);
    const wear = randomUnit();
    const value = valuation(card, { serial_number: serial, wear_float: wear });
    const ownedBefore = Number(state.counts[card.key] || 0);
    const isNew = !unlockedSet.has(card.key);

    const item = {
      instance_id: nextInstanceId++,
      key: card.key,
      rarity: card.rarity,
      serial_number: serial,
      wear_float: wear,
      resale: value.resale,
      protected: value.protected,
      locked: false,
      pinned: false,
      auto_sold: 0,
    };

    if (shouldAutoSell(autoSellCfg, card, item, ownedBefore)) {
      item.auto_sold = value.resale;
      state.balance += value.resale;
    } else {
      state.instances.push(item);
      state.counts[card.key] = ownedBefore + 1;
    }

    if (isNew) {
      unlockedSet.add(card.key);
      state.unlocked.push(card.key);
      newUnlocked.push(card.key);
    }

    results.push({
      slot,
      round,
      key: card.key,
      new: isNew,
      auto_sold: item.auto_sold,
      drawn: item,
    });
  }

  state.draws = Number(state.draws || 0) + count;
  if (series === 0) state.mixed_draws = Number(state.mixed_draws || 0) + count;

  return {
    results,
    new_unlocked: newUnlocked,
    first_reward: 0,
    cost: totalCost,
  };
}

export async function draw(session, body) {
  return runIdempotent(session, body, 'draw', (conn, state) => drawCore(conn, state, body));
}

export async function reshuffle(session, body) {
  const series = Number(body?.series);
  if (!Number.isInteger(series) || series <= 0) throw new HttpError(400, '混盒池不支持换盘。');
  return runIdempotent(session, body, 'reshuffle', (conn, state) => {
    const tray = ensureTray(state, series);
    if (!tray.used.length) throw new HttpError(400, '这一盘还没有开过，不需要换盘。');
    if (tray.used.length >= 8) throw new HttpError(400, '这一盘已经开完了。');
    const freeLeft = Number(state.free_refresh_left || 0);
    let charge = 0;
    if (freeLeft > 0) {
      state.free_refresh_left = freeLeft - 1;
    } else {
      charge = Number(state.refresh_cost || 0);
      if (charge > 0) {
        const balance = Number(state.balance || 0);
        if (balance < charge) throw new HttpError(400, '缘元不足，无法换盘。');
        state.balance = balance - charge;
      }
    }
    tray.round += 1;
    tray.used = [];
    if (Array.isArray(tray.opened)) tray.opened = [];
    return { cost: charge };
  });
}

export async function setAutoSell(session, body) {
  return runIdempotent(session, body, 'set_auto_sell', (conn, state) => {
    const config = normalizeAutoSellConfig(body?.config || body, state.auto_sell_cfg);
    if (config.enabled && !TIERS.some((tier) => config.tiers[tier].enabled)) {
      throw new HttpError(400, '至少要启用一个自动回收品质。');
    }
    state.auto_sell_cfg = config;
    return {};
  });
}
