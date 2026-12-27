/**
 * 农庄测试：规则用固定时钟和随机源直接跑引擎，串门和存取用临时数据库。npm test 运行。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-farm-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');

const { ACTIONS, advance, catalog, createFarm, normalizeFarm } = await import('../app/farm-engine.js');
const farm = await import('../app/farm.js');
const { closeDb, one, query } = await import('../app/db.js');
const { publicState } = await import('../app/state.js');
const { seeded } = await import('./seeded.mjs');

after(async () => {
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

const START = Date.UTC(2027, 0, 4, 2);
const calm = () => 0.99;
const newGame = (extra = {}) => ({ farm: createFarm(START), wallet: 1000, now: START, random: calm, ...extra });
const run = (game, action, body = {}) => ACTIONS[action](game, body);
const pass = (game, ms) => {
  game.now += ms;
  return advance(game);
};
const session = (id) => ({ player_id: id });
async function addPlayer(id, balance = 100) {
  await query('INSERT INTO players (player_id, state_json) VALUES (?, ?)', [id, JSON.stringify({ player: id, balance })]);
}
const stateOf = async (id) => JSON.parse((await one('SELECT state_json FROM players WHERE player_id = ?', [id])).state_json);

test('种植：扣种子钱，到点成熟，收获进仓库', () => {
  const game = newGame();
  run(game, 'plant', { index: 0, seed: 'nuomi' });
  assert.equal(game.wallet, 994);
  assert.throws(() => run(game, 'harvest', { index: 0 }), /还没成熟/);
  assert.throws(() => run(game, 'plant', { index: 1, seed: 'rice' }), /Lv\.4/);
  assert.throws(() => run(game, 'plant', { index: -1, seed: 'nuomi' }));
  pass(game, 20000);
  run(game, 'harvest', { index: 0 });
  assert.equal(game.farm.inventory.nuomi, 4);
  assert.equal(game.farm.plots[0].crop, null);
});

test('一键播种：缘元不够时能种几块种几块', () => {
  const game = newGame({ wallet: 20 });
  assert.match(run(game, 'plant_all', { seed: 'nuomi' }), /3 块/);
  assert.equal(game.wallet, 2);
  assert.equal(game.farm.plots.filter((plot) => plot.crop).length, 3);
  assert.throws(() => run(game, 'plant_all', { seed: 'nuomi' }), /缘元不够/);
});

test('杂草从出现那一刻起停止生长，离线多久都一样', () => {
  const game = newGame({ random: () => 0 });
  run(game, 'plant', { index: 0, seed: 'nuomi' });
  assert.equal(game.farm.plots[0].issueAt, START + 7000);
  pass(game, 3600_000);
  const [plot] = game.farm.plots;
  assert.equal(plot.issue, '杂草');
  run(game, 'fix', { index: 0 });
  assert.equal(plot.readyAt - game.now, 13000);
});

test('施肥：剩下的时间减半，每茬一次，下一茬重新计', () => {
  const game = newGame();
  run(game, 'plant', { index: 0, seed: 'nuomi' });
  run(game, 'fertilize', { index: 0 });
  assert.equal(game.farm.plots[0].readyAt - game.now, 10000);
  assert.throws(() => run(game, 'fertilize', { index: 0 }), /施过肥/);
  assert.throws(() => run(game, 'harvest', { index: 0 }), /还没成熟/);
  pass(game, 10000);
  run(game, 'harvest', { index: 0 });
  run(game, 'plant', { index: 0, seed: 'nuomi' });
  run(game, 'fertilize', { index: 0 });
});

test('牧场和鱼塘走完一轮', () => {
  const game = newGame();
  run(game, 'buy_animal', { animal: 'hen' });
  run(game, 'feed_pen', { index: 0 });
  assert.equal(game.farm.inventory.corn, 0);
  run(game, 'stock_pond', { index: 0, species: 'carp' });
  run(game, 'feed_pond', { index: 0 });
  assert.equal(game.farm.ponds[0].readyAt - game.now, 36000);
  assert.deepEqual(pass(game, 40000).map((event) => event.type), ['ranch', 'pond']);
  run(game, 'collect_pen', { index: 0 });
  assert.equal(game.farm.inventory.egg, 4);
  assert.throws(() => run(game, 'feed_pen', { index: 0 }), /玉米不足/);
  run(game, 'harvest_pond', { index: 0 });
  assert.equal(game.farm.inventory.scale, 4);
  assert.equal(game.farm.ponds[0].speciesId, null);
});

test('放走动物：腾出畜栏，不退钱，任何状态都可以', () => {
  const game = newGame();
  run(game, 'buy_animal', { index: 2, animal: 'hen' });
  assert.equal(game.farm.pens[2].animalId, 'hen');
  assert.equal(game.farm.pens[0].animalId, null);
  assert.throws(() => run(game, 'buy_animal', { index: 2, animal: 'cow' }), /已经有动物/);
  run(game, 'feed_pen', { index: 2 });
  for (const wait of [0, 40000]) {
    pass(game, wait);
    const before = [game.wallet, { ...game.farm.inventory }];
    run(game, 'release_pen', { index: 2 });
    assert.deepEqual([game.wallet, game.farm.inventory], before);
    assert.deepEqual(game.farm.pens[2], { id: 3, animalId: null, state: 'empty', readyAt: 0, clean: 100 });
    assert.throws(() => run(game, 'release_pen', { index: 2 }), /空着/);
    run(game, 'buy_animal', { index: 2, animal: 'cow' });
  }
  run(game, 'buy_animal', { index: -1, animal: 'hen' });
  assert.equal(game.farm.pens[0].animalId, 'hen');
});

test('客栈：食材齐用仓库，不齐高价采买，客人等久了会走', () => {
  const game = newGame();
  run(game, 'serve_order', { index: 0 });
  assert.equal(game.farm.inventory.nuomi, 0);
  assert.ok(game.wallet > 1000);
  const before = game.wallet;
  game.farm.inventory.egg = 0;
  run(game, 'serve_order', { index: 1 });
  assert.ok(game.wallet < before);
  assert.ok(pass(game, 58000).some((event) => event.type === 'guest'));
  pass(game, 30000);
  assert.ok(game.farm.orders.every((order) => order.phase === 'waiting'));
});

test('客人只点做得出来的菜，耐心够现做一份，邻座不重样', () => {
  const random = seeded(11);
  const game = newGame({ random });
  const levels = { farm: 1, pond: 1 };
  const sources = { egg: 'hen', milk: 'cow', wool: 'sheep', honey: 'bee' };
  const seen = new Set();
  const nextGuests = () => {
    game.farm.orders.forEach((order, index) => order.phase === 'waiting' && run(game, 'dismiss_order', { index }));
    pass(game, catalog.CONFIG.nextGuestMs);
    assert.equal(new Set(game.farm.orders.map((order) => order.dishId)).size, 3);
    return game.farm.orders.map((order) => {
      assert.equal(order.phase, 'waiting');
      seen.add(order.dishId);
      return order;
    });
  };
  game.farm.inventory = {};
  for (let round = 0; round < 100; round += 1) {
    for (const { dishId, patienceMs } of nextGuests()) {
      let slowest = 0;
      for (const id of Object.keys(catalog.DISHES.find((dish) => dish.id === dishId).need)) {
        const crop = catalog.CROPS.find((item) => item.id === id);
        assert.ok(!sources[id], id);
        if (crop) assert.ok(crop.level <= levels.farm, id);
        slowest = Math.max(slowest, crop ? crop.growMs : 50000);
      }
      assert.ok(patienceMs >= Math.max(catalog.CONFIG.patienceMs, slowest + 30000));
    }
  }
  assert.deepEqual([...seen].sort(), ['nuomituanzi', 'tangzifanqie', 'xiangjianlinrou']);
  // 等级到顶、牲口齐了，所有菜都会出现。
  Object.assign(game.farm, { farmXp: 9999, pondXp: 9999 });
  game.farm.pens[0].animalId = 'hen';
  game.farm.pens[1].animalId = 'cow';
  for (let round = 0; round < 200; round += 1) nextGuests();
  assert.equal(seen.size, catalog.DISHES.length);
});

test('婉拒客人：不扣东西，吃饭中的不能婉拒', () => {
  const game = newGame();
  const before = [game.wallet, { ...game.farm.inventory }];
  run(game, 'dismiss_order', { index: 0 });
  assert.deepEqual([game.wallet, game.farm.inventory], before);
  assert.throws(() => run(game, 'dismiss_order', { index: 0 }), /不用婉拒/);
  run(game, 'serve_order', { index: 1 });
  assert.throws(() => run(game, 'dismiss_order', { index: 1 }), /不用婉拒/);
  assert.throws(() => run(game, 'dismiss_order', { index: 9 }), /不用婉拒/);
});

test('卖货没有每日上限，庄务奖励每天领一次', () => {
  const game = newGame();
  game.farm.inventory.pearl = 1000;
  run(game, 'sell_product', { product: 'pearl', all: true });
  assert.equal(game.wallet, 1000 + 1000 * catalog.PRODUCTS.pearl.sell);
  assert.equal(game.farm.inventory.pearl, 0);
  const done = { crop: 5, ranch: 3, pond: 2, inn: 3 };
  Object.assign(game.farm.daily, done);
  const before = game.wallet;
  run(game, 'claim_daily');
  assert.equal(game.wallet, before + catalog.CONFIG.dailyReward);
  assert.throws(() => run(game, 'claim_daily'), /领过/);
  pass(game, 86400_000);
  Object.assign(game.farm.daily, done);
  run(game, 'claim_daily');
});

/** 随机乱点 steps 次，每步之后调用 check。 */
function mash(game, steps, check) {
  const actions = Object.keys(ACTIONS);
  const any = (list) => list[Math.floor(game.random() * list.length)];
  for (let step = 0; step < steps; step += 1) {
    const body = { index: Math.floor(game.random() * 12), seed: any(catalog.CROPS).id, animal: any(catalog.ANIMALS).id, species: any(catalog.SPECIES).id, product: any(Object.keys(catalog.PRODUCTS)), all: true };
    try {
      run(game, any(actions), body);
    } catch (error) {
      assert.equal(error.name, 'HttpError', error.stack);
    }
    assert.ok(game.wallet >= 0 && Number.isInteger(game.wallet));
    assert.ok(Object.values(game.farm.inventory).every((count) => count >= 0));
    check?.(step);
  }
}

test('随便怎么操作一整天，缘元和库存都不会变成负数或小数', () => {
  const game = newGame({ random: seeded(7) });
  mash(game, 40000, (step) => {
    if (step % 3 === 0) pass(game, 1000);
  });
  assert.ok(game.farm.farmXp > 3000);
});

test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加', () => {
  for (const seed of [1, 2, 3, 4, 5]) {
    const random = seeded(seed);
    const game = newGame({ random, wallet: 1e6 });
    Object.assign(game.farm, { farmXp: 1e6, ranchXp: 1e6, pondXp: 1e6, innRep: 1e6 });
    mash(game, 4000);
    let last = game.wallet;
    mash(game, 4000, () => {
      assert.ok(game.wallet <= last);
      last = game.wallet;
    });
  }
});

test('旧存档补齐字段，去掉重复记账的 yuan', () => {
  const fixed = normalizeFarm({ version: 1, yuan: 999999, farmXp: 70, plots: [{ crop: 'corn', readyAt: START }], inventory: { corn: 3 }, daily: { key: '2027-01-04', crop: 2 } }, START);
  assert.equal(fixed.yuan, undefined);
  assert.equal(fixed.plots.length, catalog.CONFIG.initialPlots);
  assert.deepEqual(fixed.plots[0].visitors, []);
  assert.equal(fixed.daily.crop, 2);
  assert.equal(fixed.farmXp, 70);
  const { farm: placeholder } = JSON.parse(fs.readFileSync(new URL('../data/seed-state.json', import.meta.url), 'utf8'));
  assert.deepEqual(normalizeFarm(placeholder, START), createFarm(START));
});

test('存取：钱包与主站共用，主站状态不带农庄', async () => {
  await addPlayer('RI-FARM000001');
  const me = session('RI-FARM000001');
  const opened = await farm.farmState(me, { catalog: true }, START);
  assert.equal(opened.balance, 100);
  assert.ok(opened.catalog.CROPS.length);
  const acted = await farm.farmAction(me, { action: 'plant', index: 0, seed: 'tomato' }, START);
  assert.equal(acted.balance, 92);
  const state = await stateOf('RI-FARM000001');
  assert.equal(state.balance, 92);
  assert.equal(publicState(state).farm, undefined);
  await assert.rejects(farm.farmAction(me, { action: 'constructor' }, START), /未知/);
  await assert.rejects(farm.farmAction(me, { action: 'plant', index: '__proto__', seed: 'tomato' }, START), /种上/);
});

test('串门：互关才能摘，每人每茬一次，对方收到来信和祈福', async () => {
  await addPlayer('RI-FARM000002');
  await addPlayer('RI-FARM000003');
  const [host, guest] = [session('RI-FARM000002'), session('RI-FARM000003')];
  await farm.farmAction(host, { action: 'plant_all', seed: 'nuomi' }, START);
  await query("UPDATE players SET state_json = json_set(state_json, '$.farm.plots[0].pending', NULL) WHERE player_id = ?", [host.player_id]);
  await farm.setFollow(guest, { player: 'ri-farm000002', follow: true }, START);
  await assert.rejects(farm.visitFarm(guest, { player: host.player_id }, START), /互相关注/);
  await assert.rejects(farm.setFollow(guest, { player: 'RI-NOBODY', follow: true }, START), /没有找到/);
  const social = await farm.setFollow(host, { player: guest.player_id, follow: true }, START);
  assert.equal(social.friends.length, 1);
  await assert.rejects(farm.stealCrop(guest, { player: host.player_id, index: 0 }, START), /还没有成熟/);
  const ripe = START + 30000;
  const taken = await farm.stealCrop(guest, { player: host.player_id, index: 0 }, ripe);
  assert.ok(taken.farm.inventory.nuomi > 2 && taken.farm.inventory.nuomi <= 2.2);
  assert.equal(taken.visit.plots[0].taken, true);
  assert.equal(taken.visit.farm, undefined);
  await assert.rejects(farm.stealCrop(guest, { player: host.player_id, index: 0 }, ripe), /已经摘过/);
  const mail = await farm.farmSocial(host, ripe);
  assert.equal(mail.unread, 1);
  await farm.readInbox(host, ripe);
  const after = await farm.farmAction(host, { action: 'harvest', index: 0 }, ripe);
  assert.equal(after.unread, 0);
  assert.equal(after.farm.plots[0].blessingPct, mail.inbox[0].pct);
  await farm.setFollow(host, { player: guest.player_id, follow: false }, ripe);
  await assert.rejects(farm.visitFarm(guest, { player: host.player_id }, ripe), /互相关注/);
});
