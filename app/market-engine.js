/**
 * 模拟股市的纯计算部分：行情生成、K 线聚合、杠杆损益。不碰数据库和网络。
 *
 * 防印钞的前提都在这个文件里，改动时必须保持：
 *  1. 每一跳的涨跌期望严格为 0。剧本、散户多空比、财报夜、爆仓只能改变波动快慢，不能改变方向。
 *  2. TICK_CAP 加上最高档平仓手续费不超过维持保证金率 MAINTENANCE，所以不会穿仓。
 *  3. 杠杆单笔盈利封顶 MAX_PROFIT_MULT 倍保证金，囤股涨到成本的 SPOT_CAP_MULT 倍自动卖出，
 *     开仓和买入时都按封顶值锁定资金池。
 */
import crypto from 'node:crypto';

export const TICK_SEC = 2;
export const TICK_CAP = 0.005;
export const MAINTENANCE = 0.007;
export const MAX_PROFIT_MULT = 5;
export const LEVERAGES = [2, 3, 5, 10, 20, 50];
export const BASE_FEE = 0.0004;
export const SPOT_FEE = 0.0015;
export const SPOT_CAP_MULT = 3;
export const FUNDING_PER_TICK = 0.0002 / (3600 / TICK_SEC);
export const TIMEFRAMES = [60, 300, 900, 3600, 86400];
export const INDEX_CODE = 'TERRA-ETF';

export const SYMBOLS = [
  { code: 'NM-01', name: '年泡泡', cat: 'futures', base: 275, vol: 1.25 },
  { code: 'NM-02', name: '夕泡泡', cat: 'futures', base: 391, vol: 1.15 },
  { code: 'NM-03', name: '令泡泡', cat: 'futures', base: 261, vol: 1.05 },
  { code: 'NM-04', name: '重岳泡泡', cat: 'futures', base: 245, vol: 1 },
  { code: 'NM-05', name: '黍泡泡', cat: 'futures', base: 237, vol: 0.75 },
  { code: 'NM-06', name: '余泡泡', cat: 'futures', base: 305, vol: 1.15 },
  { code: 'NM-07', name: '望泡泡', cat: 'futures', base: 244, vol: 1.1 },
  { code: 'RHINE', name: '莱茵生命', cat: 'equity', base: 1439, vol: 1.1 },
  { code: 'PENGUIN', name: '企鹅物流', cat: 'equity', base: 72, vol: 1.35 },
  { code: 'KARLAN', name: '喀兰贸易', cat: 'equity', base: 430, vol: 0.7 },
  { code: 'BSW', name: '黑钢国际', cat: 'equity', base: 744, vol: 0.95 },
  { code: 'CHOEARTH', name: '大地巡旅', cat: 'equity', base: 475, vol: 0.9 },
  { code: 'ORIG', name: '源石能源', cat: 'equity', base: 321, vol: 1.05 },
  { code: 'KGCC', name: '卡西米尔商会', cat: 'equity', base: 236, vol: 1 },
  { code: INDEX_CODE, name: '泰拉指数', cat: 'index', base: 391, vol: 1 },
];

/**
 * 庄家剧本。up / dn 是上下两条收场边界，trig 是引爆线：越线后波动从 calm 切到 wild。
 * 诱多上近下远：多半小涨收场，少数时候加速砸盘；诱空相反。概率和幅度互相抵消。
 */
const SCRIPTS = [
  { key: 'bull_trap', weight: 0.24, up: 0.025, dn: 0.075, trig: -0.012, calm: 0.00055, wild: 0.0028 },
  { key: 'bear_trap', weight: 0.24, up: 0.075, dn: 0.025, trig: 0.012, calm: 0.00055, wild: 0.0028 },
  { key: 'range', weight: 0.32, up: 0.03, dn: 0.03, trig: 0, calm: 0.0006, wild: 0.0006 },
  { key: 'swing', weight: 0.2, up: 0.05, dn: 0.05, trig: 0, calm: 0.0015, wild: 0.0015 },
];

/** 量化盯盘等级：累计净赚越多，手续费倍数和盈利抽成越高；亏回去就降级。属于平衡设计，不下发给玩家。 */
export const WATCH_LEVELS = [
  { level: 0, name: '未被盯上', min: -Infinity, fee: 1, cut: 0 },
  { level: 1, name: '进入视野', min: 50, fee: 1.5, cut: 0.03 },
  { level: 2, name: '重点关注', min: 200, fee: 2, cut: 0.06 },
  { level: 3, name: '策略跟单', min: 800, fee: 2.5, cut: 0.1 },
  { level: 4, name: '围猎名单', min: 3000, fee: 3, cut: 0.15 },
  { level: 5, name: '收割目标', min: 10000, fee: 4, cut: 0.2 },
];

export function watchLevel(realized) {
  let found = WATCH_LEVELS[0];
  for (const item of WATCH_LEVELS) if (realized >= item.min) found = item;
  return found;
}

/** 密码学随机源，返回 [0, 1)。成批取字节，避免每次都进系统调用。 */
export function secureRandom() {
  let buffer = crypto.randomBytes(16384);
  let offset = 0;
  return () => {
    if (offset >= buffer.length) {
      buffer = crypto.randomBytes(16384);
      offset = 0;
    }
    const value = buffer.readUInt32LE(offset) / 4294967296;
    offset += 4;
    return value;
  };
}

/**
 * 抽下一段剧本。crowd 是散户做多占比：越是一边倒做多越容易抽到诱多，做空则容易抽到诱空，
 * 幅度也更大。只改变剧本的概率和尺寸，每一跳仍然没有方向，反着散户买同样占不到便宜。
 */
export function pickScript(state, def, rand, crowd = 0.5) {
  const lean = Math.max(-1, Math.min(1, 2 * crowd - 1));
  const weights = SCRIPTS.map((item) => item.weight * (1 + 0.8 * lean * (item.key === 'bull_trap' ? 1 : item.key === 'bear_trap' ? -1 : 0)));
  let roll = rand();
  let index = 0;
  while (index < SCRIPTS.length - 1 && (roll -= weights[index]) > 0) index += 1;
  const source = SCRIPTS[index];
  const size = def.vol * (0.75 + rand() * 0.6) * (1 + 0.4 * Math.abs(lean));
  state.script = {
    key: source.key,
    ref: state.price,
    up: source.up * size,
    dn: source.dn * size,
    trig: source.trig * size,
    calm: source.calm * def.vol,
    wild: source.wild * def.vol,
  };
}

export function newSymbolState(def, rand) {
  const state = { code: def.code, price: def.base, shock: 0, script: null, bars: {} };
  if (def.code !== INDEX_CODE) pickScript(state, def, rand);
  return state;
}

/** 对称三角分布的随机涨跌，标准差约为 sigma，期望为 0。 */
function symmetricMove(rand, sigma) {
  return (rand() + rand() - 1) * sigma * 2.45;
}

const clampMove = (move) => Math.max(-TICK_CAP, Math.min(TICK_CAP, move));

/**
 * 推进一跳。先根据已经发生的价格决定波动率，再抽方向，两步不能对调。
 * 返回本跳收益率和刚收场的剧本（没有则为 null）。
 */
export function stepSymbol(state, def, rand, { market = 0, volIndex = 1, crowd = 0.5 } = {}) {
  const script = state.script;
  const drift = state.price / script.ref - 1;
  const hot = script.trig < 0 ? drift < script.trig : script.trig > 0 ? drift > script.trig : false;
  let sigma = (hot ? script.wild : script.calm) * volIndex;
  if (state.shock > 0) {
    sigma = Math.max(sigma, 0.0024 * def.vol);
    state.shock -= 1;
  }
  const move = clampMove(symmetricMove(rand, sigma) + market);
  state.price *= 1 + move;

  const after = state.price / script.ref - 1;
  let ended = null;
  if (after >= script.up || after <= -script.dn) {
    ended = { key: script.key, dir: after > 0 ? 1 : -1, ref: script.ref, price: state.price };
    pickScript(state, def, rand, crowd);
  }
  return { move, ended };
}

/**
 * 全市场推进一跳；指数的涨跌等于成分股涨跌的平均。返回收场的剧本列表。
 * marketMult 放大全场同涨同跌的部分，boost 是额外放大波动的标的代码，crowdOf 返回散户做多占比。
 */
export function stepMarket(states, rand, { volIndex = 1, marketMult = 1, boost = [], crowdOf = () => 0.5 } = {}) {
  const market = symmetricMove(rand, 0.00035 * volIndex * marketMult);
  const events = [];
  let sum = 0;
  let count = 0;
  for (const def of SYMBOLS) {
    if (def.code === INDEX_CODE) continue;
    const state = states.get(def.code);
    const { move, ended } = stepSymbol(state, def, rand, {
      market,
      volIndex: boost.includes(def.code) ? volIndex * 1.6 : volIndex,
      crowd: crowdOf(state),
    });
    sum += move;
    count += 1;
    if (ended) events.push({ code: def.code, name: def.name, ...ended });
  }
  states.get(INDEX_CODE).price *= 1 + sum / count;
  return events;
}

/** K 线起始时间；日线按北京时间零点切分。 */
export function barStart(time, tf) {
  const shift = tf === 86400 ? 28800 : 0;
  return Math.floor((time + shift) / tf) * tf - shift;
}

/** 把一跳价格并入各周期 K 线，返回刚走完的 K 线。 */
export function pushTick(state, time, volume) {
  const done = [];
  const price = state.price;
  for (const tf of TIMEFRAMES) {
    const t = barStart(time, tf);
    const bar = state.bars[tf];
    if (bar && bar.t === t) {
      if (price > bar.h) bar.h = price;
      if (price < bar.l) bar.l = price;
      bar.c = price;
      bar.v += volume;
      continue;
    }
    if (bar) done.push({ tf, ...bar });
    const open = bar ? bar.c : price;
    state.bars[tf] = { t, o: open, h: Math.max(open, price), l: Math.min(open, price), c: price, v: volume };
  }
  return done;
}

/** 价格整体乘以系数（拆股 / 合股），不影响任何收益率。 */
export function rescaleState(state, factor) {
  state.price *= factor;
  if (state.script) state.script.ref *= factor;
  for (const bar of Object.values(state.bars)) {
    for (const key of ['o', 'h', 'l', 'c']) bar[key] *= factor;
  }
}

/** 开仓时需要向资金池锁定的最高赔付倍数。做空最多赚到价格归零。 */
export function reserveMult(side, leverage) {
  return side < 0 ? Math.min(MAX_PROFIT_MULT, leverage) : MAX_PROFIT_MULT;
}

/** 按给定价格计算一笔持仓的损益、费用和是否触发强平 / 封顶。金额单位：缘元，可为小数。 */
export function valuePosition(position, price, tick) {
  const { margin, leverage, side, entry } = position;
  const notional = margin * leverage;
  const ratio = price / entry;
  const cap = MAX_PROFIT_MULT * margin;
  const pnl = Math.min(cap, side * notional * (ratio - 1));
  const openFee = notional * position.fee_rate;
  const funding = notional * FUNDING_PER_TICK * Math.max(0, tick - position.open_tick);
  const closeFee = notional * ratio * position.fee_rate;
  const equity = margin + pnl - openFee - funding;
  const beforeCut = Math.max(0, equity - closeFee);
  const cut = Math.max(0, beforeCut - margin) * position.cut_rate;
  return {
    pnl,
    fees: openFee + funding + closeFee,
    cut,
    payout: beforeCut - cut,
    liquidate: equity <= MAINTENANCE * notional * ratio,
    capped: pnl >= cap,
  };
}

/** 当前费用水平下的强平价。 */
export function liquidationPrice(position, tick) {
  const { leverage, side, entry } = position;
  const cost = leverage * (position.fee_rate + FUNDING_PER_TICK * Math.max(0, tick - position.open_tick));
  const ratio = side > 0
    ? (leverage - 1 + cost) / (leverage * (1 - MAINTENANCE))
    : (leverage + 1 - cost) / (leverage * (1 + MAINTENANCE));
  return entry * Math.max(0, ratio);
}

/** 按给定价格计算卖出一份囤股的所得。cost 和返回金额都以缘元计，可为小数。 */
export function valueHolding({ shares, cost }, price, level) {
  const gross = Math.min(shares * price, cost * SPOT_CAP_MULT);
  const fee = gross * SPOT_FEE * level.fee;
  const cut = Math.max(0, gross - fee - cost) * level.cut;
  return { gross, fee, cut, payout: gross - fee - cut, capped: shares * price >= cost * SPOT_CAP_MULT };
}
