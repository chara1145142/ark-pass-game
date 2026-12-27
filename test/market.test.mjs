/**
 * 模拟股市的流程测试：用临时数据库跑下单、结算、守恒、注销和拆股。npm test 运行。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-market-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');
process.env.ARK_FX_ENABLED = 'false';
process.env.ARK_MARKET_POOL = '50000';

const engine = await import('../app/market-engine.js');
const market = await import('../app/market.js');
const { closeDb, one, query, withTransaction } = await import('../app/db.js');
const { seeded } = await import('./seeded.mjs');
const { deleteGuestAccount } = await import('../app/auth.js');
const welfare = await import('../app/welfare.js');

after(async () => {
  await market.stopMarket();
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

const players = ['RI-TEST000001', 'RI-TEST000002', 'RI-TEST000003'];
let clock = 1800000000;
const session = (id) => ({ player_id: id });
const balanceOf = async (id) => JSON.parse((await one('SELECT state_json FROM players WHERE player_id = ?', [id])).state_json).balance;

async function totalMilli() {
  const pool = await one('SELECT * FROM market_pool WHERE id = 1');
  const dust = await one('SELECT COALESCE(SUM(dust), 0) AS dust FROM market_traders');
  const rows = await query("SELECT SUM(json_extract(state_json, '$.balance')) AS total FROM players");
  return pool.balance + pool.escrow + pool.burned + pool.welfare + dust.dust + rows[0].total * 1000;
}

/** 押金和锁定额必须与逐笔明细之和一致。 */
async function assertLedger() {
  const pool = await one('SELECT * FROM market_pool WHERE id = 1');
  const open = await one("SELECT COALESCE(SUM(margin), 0) * 1000 AS cost, COALESCE(SUM(reserve), 0) AS reserve FROM market_positions WHERE status IN ('pending', 'open')");
  const held = await one('SELECT COALESCE(SUM(cost), 0) AS cost FROM market_holdings');
  const buying = await one("SELECT COALESCE(SUM(amount), 0) * 1000 AS cost FROM market_spot_orders WHERE status = 'pending' AND action = 'buy'");
  const spot = held.cost + buying.cost;
  assert.equal(pool.escrow, open.cost + spot);
  assert.equal(pool.reserved, open.reserve + spot * (engine.SPOT_CAP_MULT - 1));
  assert.ok(pool.balance >= pool.reserved);
}

/** 直接改库把某标的价格乘以系数，再重新载入内存。 */
async function movePrice(code, factor) {
  await withTransaction(async (conn) => {
    const [[row]] = await conn.execute('SELECT state_json FROM market_symbols WHERE code = ?', [code]);
    const state = JSON.parse(row.state_json);
    engine.rescaleState(state, factor);
    await conn.execute('UPDATE market_symbols SET state_json = ? WHERE code = ?', [JSON.stringify(state), code]);
  });
  await market.initMarket(clock);
}

async function rejects(promise, status) {
  await assert.rejects(promise, (error) => error.status === status);
}

test('初始化：补历史 K 线，重复启动不重置行情', async () => {
  for (const id of players) {
    await query('INSERT INTO players (player_id, state_json) VALUES (?, ?)', [id, JSON.stringify({ balance: 5000, note: '其他字段' })]);
  }
  await market.initMarket(clock);
  const snapshot = await market.marketSnapshot(session(players[0]), { symbol: 'RHINE', tf: 60 });
  assert.equal(snapshot.symbols.length, 15);
  assert.ok(snapshot.bars.length > 300);
  for (const [, o, h, l, c] of snapshot.bars) assert.ok(h >= Math.max(o, c) && l <= Math.min(o, c));
  assert.equal(snapshot.trends, undefined);
  const { trends, symbols } = await market.marketSnapshot(session(players[0]), { trends: true });
  for (const item of symbols) {
    assert.ok(trends[item.code].length <= 50);
    assert.equal(trends[item.code][0], item.open);
    assert.equal(trends[item.code].at(-1), item.price);
    assert.ok(item.low <= item.open && item.open <= item.high);
  }
  const price = snapshot.symbols[7].price;
  await market.initMarket(clock);
  assert.equal((await market.marketSnapshot(session(players[0]), {})).symbols[7].price, price);
});

test('下单校验、幂等与下一跳成交', async () => {
  const me = session(players[0]);
  const order = { symbol: 'RHINE', side: 'long', margin: 100, leverage: 10, request_id: 'a1' };
  await rejects(market.openPosition(me, { ...order, leverage: 7 }), 400);
  await rejects(market.openPosition(me, { ...order, margin: 19 }), 400);
  await rejects(market.openPosition(me, { ...order, margin: 20.5 }), 400);
  await rejects(market.openPosition(me, { ...order, margin: 6000 }), 400);
  await rejects(market.openPosition(me, { ...order, tp: 1 }), 400);
  await rejects(market.openPosition(me, { ...order, symbol: 'NOPE' }), 400);
  const total = await totalMilli();
  const first = await market.openPosition(me, order);
  const again = await market.openPosition(me, order);
  assert.equal(first.id, again.id);
  assert.equal(await balanceOf(players[0]), 4900);
  await rejects(market.openPosition(me, { ...order, margin: 200 }), 409);
  let view = await market.marketSnapshot(me, {});
  assert.equal(view.positions[0].status, 'pending');
  await market.tickMarket(clock += 2);
  view = await market.marketSnapshot(me, { symbol: 'RHINE' });
  assert.equal(view.positions[0].status, 'open');
  assert.equal(view.positions[0].entry, view.symbols[7].price);
  await rejects(market.closePosition(session(players[1]), { position_id: first.id }), 404);
  await market.closePosition(me, { position_id: first.id });
  await market.closePosition(me, { position_id: first.id });
  await market.tickMarket(clock += 2);
  view = await market.marketSnapshot(me, {});
  assert.equal(view.positions.length, 0);
  assert.equal(view.history[0].reason, 'manual');
  assert.equal(await totalMilli(), total);
});

test('未成交就撤单，全额退款且不计战绩', async () => {
  const me = session(players[1]);
  const { id } = await market.openPosition(me, { symbol: 'BSW', side: 'short', margin: 300, leverage: 5, request_id: 'c1' });
  await market.closePosition(me, { position_id: id });
  await market.tickMarket(clock += 2);
  assert.equal(await balanceOf(players[1]), 5000);
  assert.equal((await market.marketSnapshot(me, {})).trader.trades, 0);
});

test('资金池容量限制：单人占用和总赔付都有上限', async () => {
  const me = session(players[2]);
  await rejects(market.openPosition(me, { symbol: 'BSW', side: 'long', margin: 2500, leverage: 2, request_id: 'big' }), 400);
  await market.openPosition(me, { symbol: 'BSW', side: 'long', margin: 1900, leverage: 2, request_id: 'ok' });
  await rejects(market.openPosition(me, { symbol: 'BSW', side: 'long', margin: 500, leverage: 2, request_id: 'more' }), 400);
});

test('囤股：校验、幂等、合并成本、部分卖出和清仓', async () => {
  const me = session(players[1]);
  const buy = { symbol: 'KGCC', action: 'buy', amount: 200, request_id: 'b1' };
  await rejects(market.tradeSpot(me, { ...buy, amount: 19 }), 400);
  await rejects(market.tradeSpot(me, { ...buy, amount: 99999 }), 400);
  await rejects(market.tradeSpot(me, { ...buy, action: 'short' }), 400);
  await rejects(market.tradeSpot(me, { symbol: 'KGCC', action: 'sell', percent: 100, request_id: 's0' }), 400);
  const total = await totalMilli();
  const before = await balanceOf(players[1]);
  await market.tradeSpot(me, buy);
  await market.tradeSpot(me, buy);
  assert.equal(await balanceOf(players[1]), before - 200);
  await rejects(market.tradeSpot(me, { ...buy, amount: 300 }), 409);
  await rejects(market.tradeSpot(me, { ...buy, request_id: 'b2' }), 409);
  assert.equal((await market.marketSnapshot(me, {})).spot_orders.length, 1);
  await market.tickMarket(clock += 2);
  await market.tradeSpot(me, { ...buy, amount: 100, request_id: 'b3' });
  await market.tickMarket(clock += 2);
  let [holding] = (await market.marketSnapshot(me, {})).holdings;
  assert.equal(holding.cost, 300);
  await rejects(market.tradeSpot(me, { symbol: 'KGCC', action: 'sell', percent: 33, request_id: 's1' }), 400);
  await market.tradeSpot(me, { symbol: 'KGCC', action: 'sell', percent: 25, request_id: 's2' });
  await market.tickMarket(clock += 2);
  await market.tradeSpot(me, { symbol: 'KGCC', action: 'sell', percent: 25, request_id: 's2' });
  await market.tickMarket(clock += 2);
  [holding] = (await market.marketSnapshot(me, {})).holdings;
  assert.equal(holding.cost, 225);
  await assertLedger();
  await market.tradeSpot(me, { symbol: 'KGCC', action: 'sell', percent: 100, request_id: 's3' });
  await market.tickMarket(clock += 2);
  const view = await market.marketSnapshot(me, {});
  assert.equal(view.holdings.length, 0);
  assert.equal(view.history.filter((item) => item.kind === 'spot').length, 2);
  assert.equal(view.trader.trades, 2);
  assert.equal(await totalMilli(), total);
  await assertLedger();
});

test('囤股涨到成本 3 倍自动卖出，赔付不超过锁定额', async () => {
  const me = session(players[1]);
  await market.tradeSpot(me, { symbol: 'KGCC', action: 'buy', amount: 100, request_id: 'cap1' });
  await market.tickMarket(clock += 2);
  const total = await totalMilli();
  await movePrice('KGCC', 3.2);
  await market.tickMarket(clock += 2);
  const view = await market.marketSnapshot(me, {});
  assert.equal(view.holdings.length, 0);
  assert.equal(view.history[0].reason, 'cap');
  assert.ok(view.history[0].net > 190 && view.history[0].net <= 200);
  assert.equal(await totalMilli(), total);
  await movePrice('KGCC', 1 / 3.2);
});

test('随机交易 6000 跳，账目始终守恒且池子付得起', async () => {
  const rand = seeded(99);
  const total = await totalMilli();
  for (let i = 0; i < 6000; i++) {
    if (i % 20 === 0) {
      const id = players[Math.floor(rand() * 2)];
      await market.openPosition(session(id), {
        symbol: engine.SYMBOLS[Math.floor(rand() * 15)].code,
        side: rand() < 0.5 ? 'long' : 'short',
        margin: 20 + Math.floor(rand() * 60),
        leverage: engine.LEVERAGES[Math.floor(rand() * 6)],
        request_id: `r${i}`,
      }).catch((error) => { if (error.status !== 400) throw error; });
      const [oldest] = await query("SELECT id, player_id FROM market_positions WHERE status = 'open' AND player_id <> ? ORDER BY id LIMIT 1", [players[2]]);
      if (oldest && rand() < 0.7) await market.closePosition(session(oldest.player_id), { position_id: oldest.id });
    }
    if (i % 15 === 0) {
      const id = players[Math.floor(rand() * 2)];
      const symbol = engine.SYMBOLS[Math.floor(rand() * 15)].code;
      const order = rand() < 0.5
        ? { action: 'buy', amount: 20 + Math.floor(rand() * 100) }
        : { action: 'sell', percent: [25, 50, 100][Math.floor(rand() * 3)] };
      await market.tradeSpot(session(id), { symbol, ...order, request_id: `h${i}` })
        .catch((error) => { if (error.status !== 400) throw error; });
    }
    await market.tickMarket(clock += 2);
    if (i % 500 === 0) {
      assert.equal(await totalMilli(), total);
      await assertLedger();
    }
  }
  const stats = await query('SELECT * FROM market_traders WHERE trades > 5');
  assert.equal(stats.length, 2);
  assert.ok(stats.every((row) => row.dust >= 0 && row.dust < 1000));
  const state = JSON.parse((await one('SELECT state_json FROM players WHERE player_id = ?', [players[0]])).state_json);
  assert.equal(state.note, '其他字段');
  assert.ok(Number.isInteger(state.balance));
});

test('榜单匿名，接口不泄露剧本', async () => {
  const me = session(players[0]);
  const rank = JSON.stringify(await market.marketRank(me));
  assert.ok(!rank.includes('RI-'));
  const text = JSON.stringify(await market.marketSnapshot(me, {}));
  for (const secret of ['script', 'trig', 'shock', 'bull_trap', 'RI-TEST']) assert.ok(!text.includes(secret), secret);
});

test('注销游客时没收未了结保证金，账目不破', async () => {
  const id = players[2];
  await market.tradeSpot(session(id), { symbol: 'ORIG', action: 'buy', amount: 60, request_id: 'del1' });
  await market.tickMarket(clock += 2);
  await market.tradeSpot(session(id), { symbol: 'KGCC', action: 'buy', amount: 40, request_id: 'del2' });
  const total = await totalMilli();
  const left = await balanceOf(id);
  const { dust } = await one('SELECT dust FROM market_traders WHERE player_id = ?', [id]);
  await deleteGuestAccount({ player_id: id, account_id: null });
  assert.equal(await totalMilli(), total - left * 1000 - dust);
  await assertLedger();
  await market.tickMarket(clock += 2);
  await assertLedger();
});

test('拆股后价格、持仓和 K 线同比例调整', async () => {
  const me = session(players[1]);
  for (const item of (await market.marketSnapshot(me, {})).positions) await market.closePosition(me, { position_id: item.id });
  await market.tickMarket(clock += 2);
  const opened = await market.openPosition(me, { symbol: 'KARLAN', side: 'long', margin: 50, leverage: 2, request_id: 'split' });
  await market.tradeSpot(me, { symbol: 'KARLAN', action: 'buy', amount: 100, request_id: 'split-spot' });
  await market.tickMarket(clock += 2);
  // 直接改库模拟长期上涨，再重新载入内存。
  await withTransaction(async (conn) => {
    const [rows] = await conn.execute("SELECT state_json FROM market_symbols WHERE code = 'KARLAN'");
    const state = JSON.parse(rows[0].state_json);
    engine.rescaleState(state, 5.2 * 430 / state.price);
    await conn.execute("UPDATE market_symbols SET state_json = ? WHERE code = 'KARLAN'", [JSON.stringify(state)]);
    await conn.execute('UPDATE market_positions SET entry = ? WHERE id = ?', [state.price, opened.id]);
    await conn.execute("UPDATE market_holdings SET shares = cost / 1000.0 / ? WHERE code = 'KARLAN' AND player_id = ?", [state.price, players[1]]);
  });
  await market.initMarket(clock);
  await market.tickMarket(clock += 2);
  const view = await market.marketSnapshot(me, { symbol: 'KARLAN' });
  assert.ok(view.symbols[9].price < 460);
  const position = view.positions.find((item) => item.id === opened.id);
  assert.ok(Math.abs(position.entry / view.symbols[9].price - 1) < 0.02);
  const holding = view.holdings.find((item) => item.symbol === 'KARLAN');
  assert.ok(Math.abs(holding.value / holding.cost - 1) < 0.02);
});

test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金', async () => {
  await withTransaction(async (conn) => {
    await conn.execute('UPDATE market_pool SET balance = seed + 10000000, burned = burned - 10000000 WHERE id = 1');
  });
  const total = await totalMilli();
  const before = await one('SELECT * FROM market_pool WHERE id = 1');
  await market.tickMarket(clock += 7 * 86400);
  const pool = await one('SELECT * FROM market_pool WHERE id = 1');
  assert.equal(await totalMilli(), total);
  assert.ok(Math.abs(pool.balance - pool.seed) < 1000 * 1000);
  const swept = pool.burned - before.burned + pool.welfare - before.welfare;
  assert.ok(Math.abs((pool.burned - before.burned) / swept - 0.8) < 0.001);
  await market.tickMarket(clock += 2);
  assert.equal((await one('SELECT burned FROM market_pool WHERE id = 1')).burned, pool.burned);
});

test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人', async () => {
  const id = 'RI-TEST000004';
  await query('INSERT INTO players (player_id, state_json) VALUES (?, ?)', [id, JSON.stringify({ balance: 0 })]);
  const me = session(id);
  const now = Date.parse('2026-12-23T12:00:00+08:00') / 1000;
  const fund = (await one('SELECT welfare FROM market_pool WHERE id = 1')).welfare;
  const total = await totalMilli();

  const relief = await welfare.claimRelief(me, now);
  assert.equal(relief.gained, 100);
  await rejects(welfare.claimRelief(me, now + 86400), 409);
  const first = await welfare.claimCheckin(me, now);
  assert.equal(first.gained, 50 + Math.min(20, Math.floor(fund / 100000)));
  assert.ok(first.gained > 50);
  await rejects(welfare.claimCheckin(me, now + 3600), 409);
  assert.equal(await balanceOf(id), 100 + first.gained);
  // 只有基础签到和低保是新发的，加成来自基金。
  assert.equal(await totalMilli(), total + 150 * 1000);

  await welfare.claimCheckin(me, now + 86400);
  const nextWeek = now + 7 * 86400;
  await rejects(welfare.claimRelief(me, nextWeek), 400);
  // 把钱全买成股票，余额归零也不算破产。
  await market.tradeSpot(me, { symbol: 'BSW', action: 'buy', amount: await balanceOf(id), request_id: 'all-in' });
  assert.equal((await welfare.welfareStatus(me, nextWeek)).relief.available, false);
  await market.tickMarket(clock += 2);
  await rejects(welfare.claimRelief(me, nextWeek), 400);
});
