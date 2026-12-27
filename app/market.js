/**
 * 模拟股市的运行时：行情循环、下单、结算、资金池和查询接口。
 *
 * 两种玩法：杠杆（market_positions）和囤股（market_holdings，订单在 market_spot_orders）。
 * 资金守恒：玩家余额 + 零头 + 押金（escrow）+ 资金池（balance）+ 已销毁（burned）+ 返还基金（welfare）恒定。
 * 押金等于全部保证金、囤股成本和待成交买单之和。
 * 开仓和买入时先把最高赔付锁进 reserved，池子付不起的单不接，
 * 所以股市净发出的缘元不可能超过资金池的初始资金。
 */
import { config } from './config.js';
import { query, withTransaction } from './db.js';
import { HttpError } from './errors.js';
import {
  BASE_FEE,
  INDEX_CODE,
  LEVERAGES,
  MAINTENANCE,
  MAX_PROFIT_MULT,
  SPOT_CAP_MULT,
  SPOT_FEE,
  SYMBOLS,
  TICK_SEC,
  TIMEFRAMES,
  liquidationPrice,
  newSymbolState,
  pushTick,
  rescaleState,
  reserveMult,
  secureRandom,
  stepMarket,
  valueHolding,
  valuePosition,
  watchLevel,
} from './market-engine.js';
import { fetchMacro } from './market-macro.js';
import {
  crowdShare,
  earningsAt,
  earningsItem,
  earningsLeads,
  moveItem,
  newNpcState,
  npcView,
  reviewItem,
  rumorItem,
  stepNpc,
} from './market-story.js';
import { ownerLabel, profileColumns } from './profile.js';
import { dayStringShanghai, nowSec, randomToken } from './util.js';

const MILLI = 1000;
const MIN_MARGIN = 20;
const MAX_POSITIONS = 5;
const PLAYER_POOL_SHARE = 0.2;
const SPOT_POOL_SHARE = 0.5;
const SELL_PERCENTS = [25, 50, 100];
const BURN_SHARE = 0.8;
const EARNINGS_VOL = 1.8;
const EARNINGS_MARKET = 2.5;
const BACKFILL_DAYS = 7;
const SPLIT_FACTOR = 5;
/** 单次最多下发的 K 线数；1 分钟线要够画一整天的分时图。 */
const BARS_PER_REQUEST = { 60: 1440, default: 400 };
const TREND_POINTS = 48;
const RETAIN_BARS = { 60: 1440, 300: 2016, 900: 1344, 3600: 1440, 86400: 730 };

const M = {
  ready: false,
  states: new Map(),
  npcs: [],
  earnings: { start: 0, leads: [] },
  tick: 0,
  week: '',
  volIndex: 1,
  macroText: '',
  macroDay: '',
  macroTriedAt: 0,
  timer: null,
  running: null,
  log: null,
};
const rand = secureRandom();
const defOf = (code) => SYMBOLS.find((item) => item.code === code);

// ---------- 数据读写 ----------

async function loadPool(conn) {
  const [rows] = await conn.execute('SELECT * FROM market_pool WHERE id = 1');
  return rows[0];
}

async function savePool(conn, pool) {
  await conn.execute(
    'UPDATE market_pool SET balance = ?, escrow = ?, reserved = ?, burned = ?, welfare = ? WHERE id = 1',
    [pool.balance, pool.escrow, pool.reserved, pool.burned, pool.welfare]
  );
}

/** 每周一结算收割款：资金池超出初始资金且没被锁定的部分，大头销毁，其余进返还基金补贴签到。不发快讯。 */
function sweepPool(pool) {
  const excess = Math.min(pool.balance - pool.seed, pool.balance - pool.reserved);
  if (excess <= 0) return;
  const burned = Math.floor(excess * BURN_SHARE);
  pool.balance -= excess;
  pool.burned += burned;
  pool.welfare += excess - burned;
}

/** 囤股最多赚到成本的 SPOT_CAP_MULT 倍，按成本锁定这笔赔付。 */
const spotReserve = (cost) => cost * (SPOT_CAP_MULT - 1);

/** 已为持仓、囤股和待成交买单锁定的赔付（厘）。不传玩家则统计全服。 */
async function lockedReserve(conn, playerId = null) {
  const own = playerId === null ? '' : 'AND player_id = ?';
  const params = playerId === null ? [] : [playerId];
  const read = async (sql) => (await conn.execute(sql, params))[0][0].total;
  const margin = await read(`SELECT COALESCE(SUM(reserve), 0) AS total FROM market_positions WHERE status IN ('pending', 'open') ${own}`);
  const held = await read(`SELECT COALESCE(SUM(cost), 0) AS total FROM market_holdings WHERE 1 = 1 ${own}`);
  const buying = await read(`SELECT COALESCE(SUM(amount), 0) AS total FROM market_spot_orders WHERE status = 'pending' AND action = 'buy' ${own}`);
  const spot = spotReserve(held + buying * MILLI);
  return { spot, total: margin + spot };
}

async function addBalance(conn, playerId, amount) {
  if (!amount) return;
  await conn.execute(
    `UPDATE players
        SET state_json = json_set(state_json, '$.balance',
              COALESCE(json_extract(state_json, '$.balance'), 0) + CAST(? AS INTEGER)),
            version = version + 1
      WHERE player_id = ?`,
    [amount, playerId]
  );
}

async function readBalance(conn, playerId) {
  const [rows] = await conn.execute(
    "SELECT json_extract(state_json, '$.balance') AS balance FROM players WHERE player_id = ?",
    [playerId]
  );
  if (!rows.length) throw new HttpError(404, '玩家不存在。');
  return Number(rows[0].balance || 0);
}

async function loadTrader(conn, playerId) {
  await conn.execute('INSERT OR IGNORE INTO market_traders (player_id) VALUES (?)', [playerId]);
  const [rows] = await conn.execute('SELECT * FROM market_traders WHERE player_id = ?', [playerId]);
  return rows[0];
}

async function saveMeta(conn, name, value) {
  await conn.execute('INSERT OR REPLACE INTO market_meta (name, value) VALUES (?, ?)', [name, JSON.stringify(value)]);
}

async function saveCandle(conn, code, bar) {
  await conn.execute(
    'INSERT OR REPLACE INTO market_candles (code, tf, t, o, h, l, c, v) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [code, bar.tf, bar.t, bar.o, bar.h, bar.l, bar.c, Math.round(bar.v)]
  );
}

async function saveSymbol(conn, state, time) {
  await conn.execute(
    'INSERT OR REPLACE INTO market_symbols (code, price, state_json, updated_at) VALUES (?, ?, ?, ?)',
    [state.code, state.price, JSON.stringify(state), time]
  );
}

async function addFeed(conn, time, item) {
  if (!item) return;
  const state = item.symbol ? M.states.get(item.symbol) : null;
  await conn.execute(
    'INSERT INTO market_feed (t, kind, code, tone, text, price) VALUES (?, ?, ?, ?, ?, ?)',
    [time, item.kind, item.symbol || null, item.tone, item.text, item.price ?? state?.price ?? null]
  );
}

/** 本周一（北京时间）的日期，作为周榜的键。 */
export function weekKey(time) {
  const day = (Math.floor((time + 28800) / 86400) + 3) % 7;
  return dayStringShanghai(time - day * 86400);
}

/** 本跳的行情参数。财报夜全场放大波动，主角再放大；都不影响方向。 */
function marketMood(time, volIndex = 1, leads = [], crowdOf = crowdShare) {
  const { active } = earningsAt(time);
  return {
    volIndex: active ? volIndex * EARNINGS_VOL : volIndex,
    marketMult: active ? EARNINGS_MARKET : 1,
    boost: active ? leads : [],
    crowdOf,
  };
}

// ---------- 启动 ----------

/** 成交量只是展示用：随本跳波幅放大，急涨急跌时明显放量。 */
const tickVolume = (state, before) => Math.round((20 + rand() * 60) * (0.3 + (Math.abs(state.price / before - 1) * 1000) ** 1.6));

/** 首次启动时补一段历史 K 线，并把末价对齐到标的基准价。 */
function backfill(states, now) {
  const done = new Map(SYMBOLS.map((def) => [def.code, []]));
  const total = Math.floor((BACKFILL_DAYS * 86400) / TICK_SEC);
  for (let index = total; index >= 1; index--) {
    const time = now - index * TICK_SEC;
    const before = SYMBOLS.map((def) => states.get(def.code).price);
    stepMarket(states, rand, marketMood(time));
    SYMBOLS.forEach((def, at) => {
      const state = states.get(def.code);
      for (const bar of pushTick(state, time, tickVolume(state, before[at]))) {
        if (time - bar.t <= RETAIN_BARS[bar.tf] * bar.tf) done.get(def.code).push(bar);
      }
    });
  }
  for (const def of SYMBOLS) {
    const state = states.get(def.code);
    const factor = def.base / state.price;
    rescaleState(state, factor);
    for (const bar of done.get(def.code)) for (const key of ['o', 'h', 'l', 'c']) bar[key] *= factor;
  }
  return done;
}

export async function initMarket(now = nowSec()) {
  await withTransaction(async (conn) => {
    const seed = config.marketPool * MILLI;
    await conn.execute(
      'INSERT OR IGNORE INTO market_pool (id, seed, balance, escrow, reserved, burned) VALUES (1, ?, ?, 0, 0, 0)',
      [seed, seed]
    );
    const [rows] = await conn.execute('SELECT code, state_json FROM market_symbols');
    const states = new Map(rows.map((row) => [row.code, JSON.parse(row.state_json)]));
    if (SYMBOLS.some((def) => !states.has(def.code))) {
      states.clear();
      for (const def of SYMBOLS) states.set(def.code, newSymbolState(def, rand));
      await conn.execute('DELETE FROM market_candles');
      for (const [code, bars] of backfill(states, now)) {
        for (const bar of bars) await saveCandle(conn, code, bar);
      }
      for (const state of states.values()) await saveSymbol(conn, state, now);
    }
    const [metaRows] = await conn.execute('SELECT name, value FROM market_meta');
    const meta = Object.fromEntries(metaRows.map((row) => [row.name, JSON.parse(row.value)]));
    M.states = states;
    M.tick = meta.tick || 0;
    M.npcs = meta.npcs || newNpcState();
    M.earnings = meta.earnings || { start: 0, leads: [] };
    if (!meta.pool_week) await saveMeta(conn, 'pool_week', weekKey(now));
    M.week = meta.pool_week || weekKey(now);
    M.volIndex = meta.macro?.volIndex || 1;
    M.macroText = meta.macro?.text || '';
    M.macroDay = meta.macro?.day || '';
  });
  M.ready = true;
}

/** 启动行情循环。每跳结束后再排下一跳，避免重叠。 */
export async function startMarket(log) {
  if (!config.marketEnabled) return;
  M.log = log;
  await initMarket();
  const loop = async () => {
    const started = Date.now();
    M.running = tickMarket().catch((error) => log.error(error, 'market tick failed'));
    await M.running;
    refreshMacro().catch((error) => log.warn({ message: error.message }, 'fx rates unavailable'));
    if (M.ready) M.timer = setTimeout(loop, Math.max(50, TICK_SEC * 1000 - (Date.now() - started)));
  };
  M.timer = setTimeout(loop, TICK_SEC * 1000);
}

export async function stopMarket() {
  M.ready = false;
  clearTimeout(M.timer);
  await M.running;
}

/** 每天取一次汇率换算波动系数；失败则沿用旧值，一小时后重试。 */
async function refreshMacro(now = nowSec()) {
  const day = dayStringShanghai(now);
  if (!config.fxEnabled || M.macroDay === day || now - M.macroTriedAt < 3600) return;
  M.macroTriedAt = now;
  const macro = await fetchMacro(now);
  if (!macro) return;
  await withTransaction(async (conn) => {
    await saveMeta(conn, 'macro', { ...macro, day });
    await addFeed(conn, now, { kind: 'macro', tone: 'flat', text: macro.text });
  });
  M.volIndex = macro.volIndex;
  M.macroText = macro.text;
  M.macroDay = day;
}

// ---------- 行情循环 ----------

/** 了结一笔本金：退还押金、释放锁定、入账余额并更新战绩。金额单位都是厘。 */
async function payOut(conn, pool, playerId, { cost, reserve, payout, reason, time }) {
  pool.escrow -= cost;
  pool.reserved -= reserve;
  pool.balance += cost - payout;

  const trader = await loadTrader(conn, playerId);
  const credit = Math.floor((trader.dust + payout) / MILLI);
  const dust = trader.dust + payout - credit * MILLI;
  await addBalance(conn, playerId, credit);

  const net = payout - cost;
  const counted = reason === 'cancel' ? 0 : 1;
  const week = weekKey(time);
  const sameWeek = trader.week === week;
  const realized = trader.realized + net;
  await conn.execute(
    `UPDATE market_traders
        SET realized = ?, dust = ?, peak = ?, trades = ?, wins = ?, liquidations = ?, week = ?, week_pnl = ?, week_trades = ?
      WHERE player_id = ?`,
    [
      realized,
      dust,
      Math.max(trader.peak, realized),
      trader.trades + counted,
      trader.wins + (net > 0 ? 1 : 0),
      trader.liquidations + (reason === 'liq' ? 1 : 0),
      week,
      (sameWeek ? trader.week_pnl : 0) + net,
      (sameWeek ? trader.week_trades : 0) + counted,
      playerId,
    ]
  );
}

/** 结算一笔杠杆持仓。 */
async function settle(conn, pool, position, { price, payout, reason, time }) {
  const payoutMilli = Math.floor(payout * MILLI);
  await payOut(conn, pool, position.player_id, {
    cost: position.margin * MILLI,
    reserve: position.reserve,
    payout: payoutMilli,
    reason,
    time,
  });
  await conn.execute(
    "UPDATE market_positions SET status = 'closed', exit_price = ?, reason = ?, payout = ?, closed_at = ? WHERE id = ?",
    [price, reason, payoutMilli, time, position.id]
  );
}

function exitReason(position, value, price) {
  if (value.liquidate) return 'liq';
  if (value.capped) return 'cap';
  if (position.tp && (price - position.tp) * position.side >= 0) return 'tp';
  if (position.sl && (price - position.sl) * position.side <= 0) return 'sl';
  return position.close_req ? 'manual' : null;
}

/** 用新价格处理全部挂单和持仓，返回需要播报的快讯。 */
async function processPositions(conn, pool, states, tick, time) {
  const [positions] = await conn.execute("SELECT * FROM market_positions WHERE status IN ('pending', 'open') ORDER BY id");
  const items = [];
  for (const position of positions) {
    const state = states.get(position.code);
    const price = state.price;
    if (position.status === 'pending') {
      if (position.close_req) {
        await settle(conn, pool, position, { price: null, payout: position.margin, reason: 'cancel', time });
        continue;
      }
      await conn.execute(
        "UPDATE market_positions SET status = 'open', entry = ?, open_tick = ?, opened_at = ? WHERE id = ?",
        [price, tick, time, position.id]
      );
      continue;
    }
    const value = valuePosition(position, price, tick);
    const reason = exitReason(position, value, price);
    if (!reason) continue;
    await settle(conn, pool, position, { price, payout: value.payout, reason, time });
    if (reason === 'liq') {
      // 爆仓只放大随后的波动，不推动方向。
      state.shock = Math.max(state.shock, 15);
      items.push({
        kind: 'liq',
        symbol: position.code,
        tone: 'danger',
        price,
        text: `${await nameOf(conn, position.player_id)} 的 ${defOf(position.code).name} ${position.leverage}x ${position.side > 0 ? '多' : '空'}单爆仓`,
      });
    }
  }
  return items;
}

async function nameOf(conn, playerId) {
  const [[row]] = await conn.execute(`SELECT ${profileColumns('p')} FROM players p WHERE p.player_id = ?`, [playerId]);
  return ownerLabel(playerId, row?.nickname);
}

/** 按现价卖出一部分囤股；全部卖出时删除持股。返回本次成本和到手金额（厘）。 */
async function sellHolding(conn, pool, holding, percent, { price, reason, time }) {
  const cost = percent === 100 ? holding.cost : Math.floor((holding.cost * percent) / 100);
  const shares = percent === 100 ? holding.shares : (holding.shares * percent) / 100;
  const trader = await loadTrader(conn, holding.player_id);
  const value = valueHolding({ shares, cost: cost / MILLI }, price, watchLevel(trader.realized / MILLI));
  const payout = Math.floor(value.payout * MILLI);
  await payOut(conn, pool, holding.player_id, { cost, reserve: spotReserve(cost), payout, reason, time });
  if (percent === 100) {
    await conn.execute('DELETE FROM market_holdings WHERE player_id = ? AND code = ?', [holding.player_id, holding.code]);
  } else {
    await conn.execute(
      'UPDATE market_holdings SET shares = ?, cost = ? WHERE player_id = ? AND code = ?',
      [holding.shares - shares, holding.cost - cost, holding.player_id, holding.code]
    );
  }
  return { cost, payout };
}

/** 用新价格成交囤股买卖单，再检查涨到封顶的持股。 */
async function processSpot(conn, pool, states, time) {
  const [orders] = await conn.execute("SELECT * FROM market_spot_orders WHERE status = 'pending' ORDER BY id");
  const finish = (order, { price, cost, payout, reason }) => conn.execute(
    "UPDATE market_spot_orders SET status = 'done', price = ?, cost = ?, payout = ?, reason = ?, done_at = ? WHERE id = ?",
    [price, cost, payout, reason, time, order.id]
  );
  for (const order of orders) {
    const { price } = states.get(order.code);
    if (order.action === 'buy') {
      await conn.execute(
        `INSERT INTO market_holdings (player_id, code, shares, cost, opened_at) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT (player_id, code) DO UPDATE SET shares = shares + excluded.shares, cost = cost + excluded.cost`,
        [order.player_id, order.code, (order.amount * (1 - order.fee_rate)) / price, order.amount * MILLI, time]
      );
      await finish(order, { price, cost: order.amount * MILLI, payout: null, reason: 'buy' });
      continue;
    }
    const [[holding]] = await conn.execute('SELECT * FROM market_holdings WHERE player_id = ? AND code = ?', [order.player_id, order.code]);
    const sold = holding && await sellHolding(conn, pool, holding, order.amount, { price, reason: 'manual', time });
    // 排队期间持股已被封顶卖出时，这张卖单作废。
    await finish(order, sold ? { price, ...sold, reason: 'manual' } : { price: null, cost: null, payout: null, reason: 'void' });
  }

  const [holdings] = await conn.execute('SELECT * FROM market_holdings');
  for (const holding of holdings) {
    const { price } = states.get(holding.code);
    if (holding.shares * price < (holding.cost / MILLI) * SPOT_CAP_MULT) continue;
    const sold = await sellHolding(conn, pool, holding, 100, { price, reason: 'cap', time });
    await conn.execute(
      `INSERT INTO market_spot_orders (player_id, request_id, code, action, amount, fee_rate, status, created_at, price, cost, payout, reason, done_at)
       VALUES (?, ?, ?, 'sell', 100, 0, 'done', ?, ?, ?, ?, 'cap', ?)`,
      [holding.player_id, `cap:${randomToken(12)}`, holding.code, time, price, sold.cost, sold.payout, time]
    );
  }
}

/** 各标的的玩家多空金额（缘元）：杠杆按保证金计，囤股按成本计入做多。 */
const CROWD_SQL = `
  SELECT code, SUM(long) AS long, SUM(short) AS short FROM (
    SELECT code, CASE WHEN side > 0 THEN margin ELSE 0 END AS long, CASE WHEN side < 0 THEN margin ELSE 0 END AS short
      FROM market_positions WHERE status = 'open'
    UNION ALL
    SELECT code, cost / 1000.0, 0 FROM market_holdings
  ) GROUP BY code`;

function crowdReader(rows) {
  const sums = new Map(rows.map((row) => [row.code, row]));
  return (state) => crowdShare(state, sums.get(state.code)?.long, sums.get(state.code)?.short);
}

/** 价格偏离基准过多时拆股或合股，历史 K 线和持仓同步调整，收益不变。 */
async function splitIfNeeded(conn, def, state, npcs) {
  const ratio = state.price / def.base;
  if (ratio < SPLIT_FACTOR && ratio > 1 / SPLIT_FACTOR) return null;
  const factor = ratio >= SPLIT_FACTOR ? 1 / SPLIT_FACTOR : SPLIT_FACTOR;
  rescaleState(state, factor);
  await conn.execute('UPDATE market_candles SET o = o * ?, h = h * ?, l = l * ?, c = c * ? WHERE code = ?', [factor, factor, factor, factor, def.code]);
  await conn.execute(
    "UPDATE market_positions SET entry = entry * ?, tp = tp * ?, sl = sl * ? WHERE code = ? AND status IN ('pending', 'open')",
    [factor, factor, factor, def.code]
  );
  await conn.execute('UPDATE market_holdings SET shares = shares / ? WHERE code = ?', [factor, def.code]);
  await conn.execute('UPDATE market_feed SET price = price * ? WHERE code = ?', [factor, def.code]);
  for (const npc of npcs) if (npc.position?.symbol === def.code) npc.position.entry *= factor;
  const action = factor < 1 ? `1 拆 ${SPLIT_FACTOR}` : `${SPLIT_FACTOR} 合 1`;
  return { kind: 'split', symbol: def.code, tone: 'flat', price: state.price, text: `${def.name} ${action}，持仓与 K 线已同步调整，收益不受影响` };
}

async function prune(conn, time) {
  for (const tf of TIMEFRAMES) {
    await conn.execute('DELETE FROM market_candles WHERE tf = ? AND t < ?', [tf, time - RETAIN_BARS[tf] * tf]);
  }
  await conn.execute('DELETE FROM market_feed WHERE id <= (SELECT MAX(id) FROM market_feed) - 400');
  await conn.execute("DELETE FROM market_positions WHERE status = 'closed' AND closed_at < ?", [time - 60 * 86400]);
  await conn.execute("DELETE FROM market_spot_orders WHERE status = 'done' AND done_at < ?", [time - 60 * 86400]);
}

/** 推进一跳。先在副本上计算，数据库提交成功后才替换内存状态。 */
export async function tickMarket(time = nowSec()) {
  const states = structuredClone(M.states);
  const npcs = structuredClone(M.npcs);
  const tick = M.tick + 1;
  const week = weekKey(time);
  const night = earningsAt(time);
  let earnings = M.earnings;
  await withTransaction(async (conn) => {
    const items = [];
    if (night.active && earnings.start !== night.start) {
      earnings = { start: night.start, leads: earningsLeads(rand) };
      await saveMeta(conn, 'earnings', earnings);
      items.push(earningsItem(earnings.leads));
    }
    const [crowd] = await conn.execute(CROWD_SQL);
    const mood = marketMood(time, M.volIndex, earnings.leads, crowdReader(crowd));
    const before = new Map([...states].map(([code, state]) => [code, state.price]));
    for (const event of stepMarket(states, rand, mood)) items.push({ ...reviewItem(event), price: event.price });
    for (const def of SYMBOLS) {
      const state = states.get(def.code);
      const split = await splitIfNeeded(conn, def, state, npcs);
      if (split) items.push(split);
      for (const bar of pushTick(state, time, tickVolume(state, split ? state.price : before.get(def.code)))) {
        await saveCandle(conn, def.code, bar);
      }
      if (def.code !== INDEX_CODE) items.push(moveItem(def, state, time, rand));
    }
    if (rand() < TICK_SEC / 10800) {
      const def = SYMBOLS[Math.floor(rand() * (SYMBOLS.length - 1))];
      states.get(def.code).shock = 90;
      items.push(rumorItem(def, rand));
    }
    if (rand() < 0.05) items.push(stepNpc(npcs, states, time, rand));

    const pool = await loadPool(conn);
    items.push(...await processPositions(conn, pool, states, tick, time));
    await processSpot(conn, pool, states, time);
    if (week !== M.week) {
      sweepPool(pool);
      await saveMeta(conn, 'pool_week', week);
    }
    await savePool(conn, pool);
    for (const state of states.values()) await saveSymbol(conn, state, time);
    for (const item of items) if (item?.text) await addFeed(conn, time, { price: states.get(item.symbol)?.price, ...item });
    await saveMeta(conn, 'tick', tick);
    await saveMeta(conn, 'npcs', npcs);
    if (tick % 1800 === 0) await prune(conn, time);
  });
  M.states = states;
  M.npcs = npcs;
  M.tick = tick;
  M.week = week;
  M.earnings = earnings;
}

// ---------- 玩家操作 ----------

function requireMarket() {
  if (!M.ready) throw new HttpError(503, '股市暂时休市，请稍后再试。');
}

function optionalPrice(value) {
  if (value === undefined || value === null || value === '') return null;
  const price = Number(value);
  if (!Number.isFinite(price) || price <= 0) throw new HttpError(400, '止盈止损价格无效。');
  return price;
}

function checkProtection(side, reference, tp, sl) {
  if (tp !== null && (tp - reference) * side <= 0) throw new HttpError(400, side > 0 ? '做多的止盈价要高于现价。' : '做空的止盈价要低于现价。');
  if (sl !== null && (sl - reference) * side >= 0) throw new HttpError(400, side > 0 ? '做多的止损价要低于现价。' : '做空的止损价要高于现价。');
}

function requireRequestId(body) {
  const requestId = typeof body.request_id === 'string' ? body.request_id.trim().slice(0, 64) : '';
  if (!requestId) throw new HttpError(400, '缺少请求编号。');
  return requestId;
}

/** 还能锁定多少赔付（厘）：受资金池余量、单人占比限制，囤股另有全服占比上限。 */
async function reserveRoom(conn, pool, playerId) {
  const mine = await lockedReserve(conn, playerId);
  const all = await lockedReserve(conn);
  const lever = Math.min(pool.balance - pool.reserved, pool.balance * PLAYER_POOL_SHARE - mine.total);
  return { lever, spot: Math.min(lever, pool.balance * SPOT_POOL_SHARE - all.spot) };
}

/** 下单：立即扣保证金并锁定赔付额，按下一跳价格成交。 */
export async function openPosition(session, body = {}) {
  requireMarket();
  const requestId = requireRequestId(body);
  const def = defOf(body.symbol);
  if (!def) throw new HttpError(400, '标的不存在。');
  const side = body.side === 'long' ? 1 : body.side === 'short' ? -1 : 0;
  if (!side) throw new HttpError(400, '请选择做多或做空。');
  const leverage = Number(body.leverage);
  if (!LEVERAGES.includes(leverage)) throw new HttpError(400, '杠杆倍数无效。');
  const margin = Number(body.margin);
  if (!Number.isSafeInteger(margin) || margin < MIN_MARGIN) throw new HttpError(400, `保证金至少 ${MIN_MARGIN} 缘元，且必须是整数。`);
  const tp = optionalPrice(body.tp);
  const sl = optionalPrice(body.sl);

  return withTransaction(async (conn) => {
    const playerId = session.player_id;
    const [same] = await conn.execute('SELECT * FROM market_positions WHERE player_id = ? AND request_id = ?', [playerId, requestId]);
    if (same.length) {
      const old = same[0];
      if (old.code !== def.code || old.side !== side || old.margin !== margin || old.leverage !== leverage) {
        throw new HttpError(409, '请求编号与内容不一致，请刷新后重试。');
      }
      return { id: old.id, balance: await readBalance(conn, playerId) };
    }
    checkProtection(side, M.states.get(def.code).price, tp, sl);

    const [active] = await conn.execute(
      "SELECT COUNT(*) AS count FROM market_positions WHERE player_id = ? AND status IN ('pending', 'open')",
      [playerId]
    );
    if (active[0].count >= MAX_POSITIONS) throw new HttpError(400, `最多同时持有 ${MAX_POSITIONS} 笔。`);
    const balance = await readBalance(conn, playerId);
    if (balance < margin) throw new HttpError(400, `缘元不足，需要 ${margin}，当前 ${balance}。`);

    const pool = await loadPool(conn);
    const mult = reserveMult(side, leverage);
    const reserve = margin * mult * MILLI;
    const { lever: room } = await reserveRoom(conn, pool, playerId);
    if (reserve > room) {
      const limit = Math.max(0, Math.floor(room / mult / MILLI));
      throw new HttpError(400, limit >= MIN_MARGIN ? `市场容量有限，这笔保证金最多 ${limit} 缘元。` : '市场容量已满，请等其他持仓了结后再试。');
    }

    const trader = await loadTrader(conn, playerId);
    const level = watchLevel(trader.realized / MILLI);
    await addBalance(conn, playerId, -margin);
    pool.escrow += margin * MILLI;
    pool.reserved += reserve;
    await savePool(conn, pool);
    const [inserted] = await conn.execute(
      `INSERT INTO market_positions
         (player_id, request_id, code, side, margin, leverage, reserve, fee_rate, cut_rate, status, tp, sl, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)`,
      [playerId, requestId, def.code, side, margin, leverage, reserve, BASE_FEE * level.fee, level.cut, tp, sl, nowSec()]
    );
    return { id: inserted.insertId, balance: balance - margin };
  });
}

async function ownActivePosition(conn, playerId, id) {
  const [rows] = await conn.execute('SELECT * FROM market_positions WHERE id = ? AND player_id = ?', [Number(id) || 0, playerId]);
  if (!rows.length) throw new HttpError(404, '持仓不存在。');
  return rows[0];
}

/** 申请平仓，按下一跳价格成交；还没成交的挂单则撤单退款。重复提交无副作用。 */
export async function closePosition(session, body = {}) {
  requireMarket();
  return withTransaction(async (conn) => {
    const position = await ownActivePosition(conn, session.player_id, body.position_id);
    if (position.status !== 'closed') {
      await conn.execute('UPDATE market_positions SET close_req = 1 WHERE id = ?', [position.id]);
    }
    return { ok: true, status: position.status };
  });
}

/** 修改止盈止损；传空值即取消。 */
export async function protectPosition(session, body = {}) {
  requireMarket();
  const tp = optionalPrice(body.tp);
  const sl = optionalPrice(body.sl);
  return withTransaction(async (conn) => {
    const position = await ownActivePosition(conn, session.player_id, body.position_id);
    if (position.status === 'closed') throw new HttpError(409, '这笔持仓已经了结。');
    checkProtection(position.side, M.states.get(position.code).price, tp, sl);
    await conn.execute('UPDATE market_positions SET tp = ?, sl = ? WHERE id = ?', [tp, sl, position.id]);
    return { ok: true };
  });
}

/**
 * 囤股买卖：买入按缘元金额，立即扣款；卖出按持股百分比。都按下一跳价格成交。
 * 没有杠杆、不会强平、没有持仓费；涨到成本的 SPOT_CAP_MULT 倍时自动卖出。
 */
export async function tradeSpot(session, body = {}) {
  requireMarket();
  const requestId = requireRequestId(body);
  const def = defOf(body.symbol);
  if (!def) throw new HttpError(400, '标的不存在。');
  const { action } = body;
  const amount = Number(action === 'buy' ? body.amount : body.percent);
  if (action === 'buy') {
    if (!Number.isSafeInteger(amount) || amount < MIN_MARGIN) throw new HttpError(400, `买入金额至少 ${MIN_MARGIN} 缘元，且必须是整数。`);
  } else if (action !== 'sell') throw new HttpError(400, '请选择买入或卖出。');
  else if (!SELL_PERCENTS.includes(amount)) throw new HttpError(400, '卖出比例无效。');

  return withTransaction(async (conn) => {
    const playerId = session.player_id;
    const [[same]] = await conn.execute('SELECT * FROM market_spot_orders WHERE player_id = ? AND request_id = ?', [playerId, requestId]);
    if (same) {
      if (same.code !== def.code || same.action !== action || same.amount !== amount) {
        throw new HttpError(409, '请求编号与内容不一致，请刷新后重试。');
      }
      return { id: same.id, balance: await readBalance(conn, playerId) };
    }
    const [[busy]] = await conn.execute(
      "SELECT id FROM market_spot_orders WHERE player_id = ? AND code = ? AND status = 'pending'",
      [playerId, def.code]
    );
    if (busy) throw new HttpError(409, '上一笔还没成交，请稍等两秒。');

    let balance = await readBalance(conn, playerId);
    const trader = await loadTrader(conn, playerId);
    if (action === 'buy') {
      if (balance < amount) throw new HttpError(400, `缘元不足，需要 ${amount}，当前 ${balance}。`);
      const pool = await loadPool(conn);
      const reserve = spotReserve(amount * MILLI);
      const { spot: room } = await reserveRoom(conn, pool, playerId);
      if (reserve > room) {
        const limit = Math.max(0, Math.floor(room / spotReserve(MILLI)));
        throw new HttpError(400, limit >= MIN_MARGIN ? `市场容量有限，这次最多买入 ${limit} 缘元。` : '市场容量已满，请卖出一些或等其他人了结后再试。');
      }
      await addBalance(conn, playerId, -amount);
      balance -= amount;
      pool.escrow += amount * MILLI;
      pool.reserved += reserve;
      await savePool(conn, pool);
    } else {
      const [[holding]] = await conn.execute('SELECT code FROM market_holdings WHERE player_id = ? AND code = ?', [playerId, def.code]);
      if (!holding) throw new HttpError(400, `你没有囤 ${def.name}。`);
    }
    const [inserted] = await conn.execute(
      `INSERT INTO market_spot_orders (player_id, request_id, code, action, amount, fee_rate, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)`,
      [playerId, requestId, def.code, action, amount, SPOT_FEE * watchLevel(trader.realized / MILLI).fee, nowSec()]
    );
    return { id: inserted.insertId, balance };
  });
}

/** 注销游客前调用：未了结的保证金和囤股成本归资金池，否则级联删除会让账目对不上。 */
export async function forfeitPositions(conn, playerId) {
  const read = async (sql) => (await conn.execute(sql, [playerId]))[0][0].total;
  const margin = await read("SELECT COALESCE(SUM(margin), 0) AS total FROM market_positions WHERE player_id = ? AND status IN ('pending', 'open')");
  const held = await read('SELECT COALESCE(SUM(cost), 0) AS total FROM market_holdings WHERE player_id = ?');
  const buying = await read("SELECT COALESCE(SUM(amount), 0) AS total FROM market_spot_orders WHERE player_id = ? AND status = 'pending' AND action = 'buy'");
  const total = (margin + buying) * MILLI + held;
  if (!total) return;
  const pool = await loadPool(conn);
  pool.reserved -= (await lockedReserve(conn, playerId)).total;
  pool.escrow -= total;
  pool.balance += total;
  await savePool(conn, pool);
}

// ---------- 查询 ----------

const round = (value, digits = 2) => Math.round(value * 10 ** digits) / 10 ** digits;
const px = (value) => (value == null ? null : round(value, 3));
const toYuan = (milli) => round((milli || 0) / MILLI);
/** 股市累计从玩家手里收走的缘元，含已销毁和已返还的部分。只给运维看。 */
const harvestedYuan = (pool) => toYuan(pool.balance + pool.burned + pool.welfare + pool.welfare_paid - pool.seed);

function holdingView(row, level) {
  const { price } = M.states.get(row.code);
  const cost = row.cost / MILLI;
  const value = valueHolding({ shares: row.shares, cost }, price, level);
  return {
    symbol: row.code,
    name: defOf(row.code)?.name || row.code,
    shares: round(row.shares, 4),
    cost: round(cost),
    avg: px(cost / row.shares),
    value: round(value.payout),
    net: round(value.payout - cost),
    cap: px((cost * SPOT_CAP_MULT) / row.shares),
  };
}

const spotOrderView = (row) => ({ symbol: row.code, name: defOf(row.code)?.name || row.code, action: row.action, amount: row.amount });

/** 囤股卖出记录，与杠杆记录合并成一份历史。 */
const soldView = (row) => ({
  key: `s${row.id}`,
  kind: 'spot',
  symbol: row.code,
  name: defOf(row.code)?.name || row.code,
  cost: toYuan(row.cost),
  exit: px(row.price),
  reason: row.reason,
  net: toYuan(row.payout - row.cost),
  closed_at: row.done_at,
});

function positionView(row) {
  const base = {
    id: row.id,
    key: `p${row.id}`,
    kind: 'lever',
    symbol: row.code,
    name: defOf(row.code)?.name || row.code,
    side: row.side > 0 ? 'long' : 'short',
    margin: row.margin,
    leverage: row.leverage,
    status: row.status,
    entry: px(row.entry),
    tp: px(row.tp),
    sl: px(row.sl),
    cut_rate: row.cut_rate,
    opened_at: row.opened_at || row.created_at,
  };
  if (row.status === 'closed') {
    return { ...base, exit: px(row.exit_price), reason: row.reason, net: toYuan(row.payout - row.margin * MILLI), closed_at: row.closed_at };
  }
  if (row.status === 'pending') return { ...base, closing: Boolean(row.close_req) };
  const value = valuePosition(row, M.states.get(row.code).price, M.tick);
  return {
    ...base,
    closing: Boolean(row.close_req),
    net: round(value.payout - row.margin),
    fees: round(value.fees),
    liq: px(liquidationPrice(row, M.tick)),
  };
}

/** 盯盘等级和升级门槛属于平衡设计，不下发给玩家，只给实际要付的费率。 */
function traderView(row, level) {
  return {
    realized: toYuan(row?.realized),
    peak: toYuan(row?.peak),
    trades: row?.trades || 0,
    wins: row?.wins || 0,
    liquidations: row?.liquidations || 0,
    fee_rate: BASE_FEE * level.fee,
    spot_fee_rate: SPOT_FEE * level.fee,
    cut_rate: level.cut,
  };
}

const barView = (bar) => [bar.t, px(bar.o), px(bar.h), px(bar.l), px(bar.c), Math.round(bar.v)];

async function marketBars(code, tf, after) {
  const rows = await query(
    'SELECT t, o, h, l, c, v FROM market_candles WHERE code = ? AND tf = ? AND t >= ? ORDER BY t DESC LIMIT ?',
    [code, tf, after, BARS_PER_REQUEST[tf] || BARS_PER_REQUEST.default]
  );
  const bars = rows.reverse().map(barView);
  const live = M.states.get(code).bars[tf];
  if (live) bars.push(barView(live));
  return bars;
}

/** 各标的当日走势（5 分钟收盘价，抽稀到 TREND_POINTS 个点），给行情列表画迷你图。首点是开盘价，末点是现价。 */
async function marketTrends() {
  const codes = SYMBOLS.map((def) => def.code);
  const start = M.states.get(codes[0]).bars[86400]?.t ?? nowSec();
  const rows = await query(
    `SELECT code, c FROM market_candles WHERE code IN (${codes.map(() => '?').join(',')}) AND tf = 300 AND t >= ? ORDER BY code, t`,
    [...codes, start]
  );
  const closes = new Map(codes.map((code) => [code, []]));
  for (const row of rows) closes.get(row.code).push(row.c);
  return Object.fromEntries(codes.map((code) => {
    const state = M.states.get(code);
    const list = closes.get(code);
    const step = Math.max(1, Math.ceil(list.length / TREND_POINTS));
    const points = list.filter((close, index) => index % step === step - 1).map(px);
    return [code, [px(state.bars[86400]?.o ?? state.price), ...points, px(state.price)]];
  }));
}

/** 行情页的主接口：一次返回报价、K 线、持仓、战绩和快讯。after 用于只取新增 K 线，trends 为真时附带全部标的的当日走势。 */
export async function marketSnapshot(session, body = {}) {
  requireMarket();
  const symbol = defOf(body.symbol) ? body.symbol : SYMBOLS[7].code;
  const tf = TIMEFRAMES.includes(Number(body.tf)) ? Number(body.tf) : 60;
  const after = Number.isSafeInteger(body.after) && body.after > 0 ? body.after : 0;
  const playerId = session.player_id;
  const [bars, trends, open, closed, held, buying, sold, traders, feed, marks, crowd, pools, balances] = await Promise.all([
    marketBars(symbol, tf, after),
    body.trends === true ? marketTrends() : undefined,
    query("SELECT * FROM market_positions WHERE player_id = ? AND status IN ('pending', 'open') ORDER BY id DESC", [playerId]),
    query("SELECT * FROM market_positions WHERE player_id = ? AND status = 'closed' ORDER BY closed_at DESC, id DESC LIMIT 20", [playerId]),
    query('SELECT * FROM market_holdings WHERE player_id = ? ORDER BY opened_at DESC', [playerId]),
    query("SELECT * FROM market_spot_orders WHERE player_id = ? AND status = 'pending' ORDER BY id DESC", [playerId]),
    query("SELECT * FROM market_spot_orders WHERE player_id = ? AND status = 'done' AND payout IS NOT NULL ORDER BY id DESC LIMIT 20", [playerId]),
    query('SELECT * FROM market_traders WHERE player_id = ?', [playerId]),
    query('SELECT id, t, kind, code AS symbol, tone, text FROM market_feed ORDER BY id DESC LIMIT 80'),
    query("SELECT t, tone, text, price FROM market_feed WHERE code = ? AND kind = 'review' ORDER BY id DESC LIMIT 30", [symbol]),
    query(CROWD_SQL),
    query('SELECT * FROM market_pool WHERE id = 1'),
    query("SELECT json_extract(state_json, '$.balance') AS balance FROM players WHERE player_id = ?", [playerId]),
  ]);
  const crowdOf = crowdReader(crowd);
  const pool = pools[0];
  const room = await reserveRoom({ execute: async (sql, params) => [await query(sql, params)] }, pool, playerId);
  const level = watchLevel((traders[0]?.realized || 0) / MILLI);
  const now = nowSec();
  const earnings = earningsAt(now);
  return {
    server_time: now,
    balance: Number(balances[0]?.balance || 0),
    symbol,
    tf,
    after,
    bars,
    trends,
    marks,
    symbols: SYMBOLS.map((def) => {
      const state = M.states.get(def.code);
      const day = state.bars[86400];
      return {
        code: def.code,
        name: def.name,
        cat: def.cat,
        price: px(state.price),
        change: day ? state.price / day.o - 1 : 0,
        open: px(day?.o ?? state.price),
        volume: Math.round(day?.v ?? 0),
        high: px(day?.h ?? state.price),
        low: px(day?.l ?? state.price),
        long_pct: Math.round(crowdOf(state) * 100),
      };
    }),
    positions: open.map(positionView),
    holdings: held.map((row) => holdingView(row, level)),
    spot_orders: buying.map(spotOrderView),
    history: [...closed.map(positionView), ...sold.map(soldView)].sort((a, b) => b.closed_at - a.closed_at).slice(0, 20),
    trader: traderView(traders[0], level),
    feed,
    npcs: npcView(M.npcs, M.states),
    earnings: {
      ...earnings,
      leads: earnings.active && M.earnings.start === earnings.start ? M.earnings.leads.map((code) => defOf(code).name) : [],
    },
    macro: { vol_index: M.volIndex, text: M.macroText },
    rules: {
      tick_sec: TICK_SEC,
      min_margin: MIN_MARGIN,
      max_positions: MAX_POSITIONS,
      lever_room: toYuan(Math.max(0, room.lever)),
      spot_room: Math.max(0, Math.floor(room.spot / spotReserve(MILLI))),
      spot_cap_mult: SPOT_CAP_MULT,
      sell_percents: SELL_PERCENTS,
      leverages: LEVERAGES,
      max_profit_mult: MAX_PROFIT_MULT,
      maintenance: MAINTENANCE,
    },
  };
}

/** 本周盈亏榜。只有荣誉，不发缘元，否则等于额外增发。 */
export async function marketRank(session) {
  requireMarket();
  const week = weekKey(nowSec());
  const from = `SELECT t.player_id, t.week_pnl, t.week_trades, ${profileColumns('p')} FROM market_traders t JOIN players p ON p.player_id = t.player_id`;
  const [top, bottom, mine] = await Promise.all([
    query(`${from} WHERE t.week = ? AND t.week_pnl > 0 ORDER BY t.week_pnl DESC LIMIT 10`, [week]),
    query(`${from} WHERE t.week = ? AND t.week_pnl < 0 ORDER BY t.week_pnl ASC LIMIT 10`, [week]),
    query(`${from} WHERE t.week = ? AND t.player_id = ?`, [week, session.player_id]),
  ]);
  const view = (row) => ({
    label: ownerLabel(row.player_id, row.nickname),
    avatar: row.avatar || '',
    pnl: toYuan(row.week_pnl),
    trades: row.week_trades,
    me: row.player_id === session.player_id,
  });
  return { week, top: top.map(view), bottom: bottom.map(view), me: mine[0] ? view(mine[0]) : null };
}

/** 运维用：资金池账目。 */
export async function marketStatus() {
  const [pool] = await query('SELECT * FROM market_pool WHERE id = 1');
  const [active] = await query("SELECT COUNT(*) AS count FROM market_positions WHERE status IN ('pending', 'open')");
  const [held] = await query('SELECT COUNT(*) AS count FROM market_holdings');
  if (!pool) return null;
  return {
    seed: toYuan(pool.seed),
    balance: toYuan(pool.balance),
    escrow: toYuan(pool.escrow),
    reserved: toYuan(pool.reserved),
    burned: toYuan(pool.burned),
    welfare: toYuan(pool.welfare),
    welfare_paid: toYuan(pool.welfare_paid),
    harvested: harvestedYuan(pool),
    active_positions: active.count,
    holdings: held.count,
  };
}
