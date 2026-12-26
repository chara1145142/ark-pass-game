/** 行情引擎的回归测试：无方向、不穿仓、费用规则。npm test 运行。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as engine from '../app/market-engine.js';
import { summarizeRates } from '../app/market-macro.js';
import { earningsAt, earningsLeads } from '../app/market-story.js';
import { seeded } from './seeded.mjs';

function newMarket(rand) {
  return new Map(engine.SYMBOLS.map((def) => [def.code, engine.newSymbolState(def, rand)]));
}

test('单跳不超过上限，加最高手续费仍小于维持保证金率', () => {
  const topFee = engine.BASE_FEE * engine.WATCH_LEVELS.at(-1).fee;
  assert.ok(engine.TICK_CAP + topFee < engine.MAINTENANCE);
  const rand = seeded(7);
  const states = newMarket(rand);
  for (const state of states.values()) state.shock = 1e9;
  let worst = 0;
  for (let i = 0; i < 40000; i++) {
    const before = [...states.values()].map((state) => state.price);
    engine.stepMarket(states, rand, { volIndex: 1.35 * 1.8, marketMult: 2.5, boost: ['PENGUIN', 'NM-01'], crowdOf: () => 0.9 });
    [...states.values()].forEach((state, at) => { worst = Math.max(worst, Math.abs(state.price / before[at] - 1)); });
  }
  assert.ok(worst <= engine.TICK_CAP + 1e-12, `最大单跳 ${worst}`);
});

test('同样的历史下，涨和跌严格对称（期望为 0）', () => {
  // 用互补随机数（u 与 1-u）推进同一状态，两次涨跌必须互为相反数。
  const rand = seeded(11);
  const def = engine.SYMBOLS[0];
  const state = engine.newSymbolState(def, rand);
  for (let i = 0; i < 20000; i++) {
    const draws = [rand(), rand()];
    const market = (rand() - 0.5) * 0.001;
    const run = (values, common) => {
      const copy = structuredClone(state);
      let at = 0;
      return engine.stepSymbol(copy, def, () => (at < values.length ? values[at++] : 0.5), { market: common, crowd: 0.85 }).move;
    };
    const up = run(draws, market);
    const down = run(draws.map((value) => 1 - value), -market);
    assert.ok(Math.abs(up + down) < 1e-12);
    engine.stepSymbol(state, def, rand, { crowd: 0.85 });
  }
});

test('死扛到强平也不会穿仓', () => {
  const rand = seeded(23);
  const def = engine.SYMBOLS[8];
  for (const leverage of engine.LEVERAGES) {
    for (let run = 0; run < 60; run++) {
      const state = engine.newSymbolState(def, rand);
      const position = { margin: 100, leverage, side: run % 2 ? 1 : -1, entry: state.price, open_tick: 0, fee_rate: engine.BASE_FEE * 4, cut_rate: 0.2 };
      for (let tick = 1; tick < 20000; tick++) {
        engine.stepSymbol(state, def, rand, { volIndex: 1.35 * 1.8 * 1.6 });
        const value = engine.valuePosition(position, state.price, tick);
        const raw = position.margin + value.pnl - value.fees;
        if (value.liquidate || value.capped) {
          assert.ok(raw >= 0, `${leverage}x 穿仓 ${raw}`);
          assert.ok(value.payout <= position.margin * (1 + engine.reserveMult(position.side, leverage)));
          break;
        }
      }
    }
  }
});

test('强平价与强平判定一致', () => {
  for (const leverage of engine.LEVERAGES) {
    for (const side of [1, -1]) {
      const position = { margin: 100, leverage, side, entry: 400, open_tick: 0, fee_rate: 0.0004, cut_rate: 0 };
      const price = engine.liquidationPrice(position, 500);
      assert.equal(engine.valuePosition(position, price * (1 - side * 1e-6), 500).liquidate, true);
      assert.equal(engine.valuePosition(position, price * (1 + side * 1e-6), 500).liquidate, false);
    }
  }
});

test('盯盘等级随净赚升高，费用只增不减', () => {
  assert.equal(engine.watchLevel(-500).level, 0);
  assert.equal(engine.watchLevel(200).level, 2);
  for (let i = 1; i < engine.WATCH_LEVELS.length; i++) {
    assert.ok(engine.WATCH_LEVELS[i].fee > engine.WATCH_LEVELS[i - 1].fee);
    assert.ok(engine.WATCH_LEVELS[i].cut > engine.WATCH_LEVELS[i - 1].cut);
  }
});

test('汇率只换算成有界的波动系数', () => {
  const rows = Array.from({ length: 30 }, (_, i) => ({
    date: `2026-11-${String(i + 1).padStart(2, '0')}`, quote: 'JPY', rate: 150 * (1 + 0.002 * Math.sin(i * 1.7)) * (i === 29 ? 1.2 : 1),
  }));
  assert.equal(summarizeRates(rows).volIndex, 1.35);
  assert.equal(summarizeRates([]), null);
  assert.equal(summarizeRates({ message: 'x' }), null);
});

test('散户一边倒时诱多诱空的比例会偏，但跟着买和反着买都没有正期望', () => {
  const rand = seeded(31);
  const def = engine.SYMBOLS[7];
  const count = (crowd) => {
    const seen = {};
    for (let i = 0; i < 20000; i++) {
      const state = { price: 100 };
      engine.pickScript(state, def, rand, crowd);
      seen[state.script.key] = (seen[state.script.key] || 0) + 1;
    }
    return seen;
  };
  const long = count(0.9);
  const short = count(0.1);
  assert.ok(long.bull_trap > long.bear_trap * 3);
  assert.ok(short.bear_trap > short.bull_trap * 3);

  // 一直一边倒做多：抽到剧本后拿到收场，平均收益应当在 0 附近（3.5 倍标准误以内）。
  let sum = 0;
  let squares = 0;
  const runs = 6000;
  for (let i = 0; i < runs; i++) {
    const state = { price: 100, shock: 0, script: null, bars: {} };
    engine.pickScript(state, def, rand, 0.9);
    let ended = null;
    while (!ended) ({ ended } = engine.stepSymbol(state, def, rand, { crowd: 0.9 }));
    const change = state.price / 100 - 1;
    sum += change;
    squares += change * change;
  }
  const mean = sum / runs;
  assert.ok(Math.abs(mean) < 3.5 * Math.sqrt(squares / runs / runs), `平均 ${mean}`);
});

test('囤股估值：手续费和抽成从收益里扣，最多到成本的封顶倍数', () => {
  const level = engine.WATCH_LEVELS.at(-1);
  const flat = engine.valueHolding({ shares: 1, cost: 100 }, 100, engine.WATCH_LEVELS[0]);
  assert.ok(Math.abs(flat.payout - 100 * (1 - engine.SPOT_FEE)) < 1e-9);
  assert.equal(flat.cut, 0);
  const huge = engine.valueHolding({ shares: 1, cost: 100 }, 5000, level);
  assert.equal(huge.capped, true);
  assert.equal(huge.gross, 100 * engine.SPOT_CAP_MULT);
  assert.ok(huge.payout < 100 * engine.SPOT_CAP_MULT);
});

test('财报夜每天两场，按北京时间 12:30 和 20:30 开始', () => {
  const day = Date.parse('2026-12-26T00:00:00+08:00') / 1000;
  const at = (hour, minute) => earningsAt(day + hour * 3600 + minute * 60);
  assert.equal(at(3, 0).active, false);
  assert.equal(at(3, 0).start, day + 12.5 * 3600);
  assert.equal(at(12, 30).active, true);
  assert.equal(at(12, 50).active, false);
  assert.equal(at(12, 50).start, day + 20.5 * 3600);
  assert.equal(at(20, 49).active, true);
  assert.equal(at(23, 0).start, day + 86400 + 12.5 * 3600);
  const leads = earningsLeads(seeded(3));
  assert.equal(new Set(leads).size, 3);
  assert.ok(!leads.includes(engine.INDEX_CODE));
});
