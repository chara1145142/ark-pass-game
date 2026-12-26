/**
 * 模拟股市的氛围层：NPC 大户、快讯文案、散户多空比、财报夜日程。
 *
 * 这里的一切只能依据已经发生的价格，绝不能读取剧本（state.script），
 * 否则文案就成了泄露方向的内幕消息，玩家可以据此稳定获利。
 */
import { INDEX_CODE, SYMBOLS } from './market-engine.js';

const CROWD_BASE = 500;
const EARNINGS_SEC = 1200;
const EARNINGS_STARTS = [12.5 * 3600, 20.5 * 3600];

const NPCS = [
  { id: 'nian', name: '年 · 火锅基金', style: 'trend', note: '追涨杀跌，满仓才有意思' },
  { id: 'shu', name: '黍 · 慢耕资本', style: 'fade', note: '越跌越买，越涨越卖' },
  { id: 'silver', name: '银灰 · 喀兰资管', style: 'fade', note: '波段老手，不追高' },
  { id: 'jie', name: '孑 · 大排档散户团', style: 'trend', note: '听说涨了就冲' },
];

const UP_TEXT = [
  '{n} 放量拉升，5 分钟涨 {p}，空头连夜补仓',
  '{n} 突然走强 {p}，群里都在喊还能追',
  '资金涌入 {n}，短线上冲 {p}',
];
const DOWN_TEXT = [
  '{n} 快速跳水，5 分钟跌 {p}，多头止损盘涌出',
  '{n} 遭遇抛售，短线下挫 {p}',
  '{n} 直线走低 {p}，有人说这是洗盘，也有人已经没了',
];
const REVIEW_TEXT = {
  'bull_trap:-1': '{n}：先诱多再砸盘，追高的都挂在山顶',
  'bull_trap:1': '{n}：看着像诱多，结果真的涨了，等砸盘的踏空',
  'bear_trap:1': '{n}：先诱空再拉升，割肉的都割在地板',
  'bear_trap:-1': '{n}：看着像诱空，结果真的跌了，抄底的被套',
};

const pick = (list, rand) => list[Math.floor(rand() * list.length)];
const percent = (value) => `${(Math.abs(value) * 100).toFixed(1)}%`;

export function newNpcState() {
  return NPCS.map((npc) => ({ id: npc.id, realized: 0, position: null }));
}

/** 剧本收场后的复盘快讯；震荡和变盘不播。 */
export function reviewItem(event) {
  const text = REVIEW_TEXT[`${event.key}:${event.dir}`];
  if (!text) return null;
  return { kind: 'review', symbol: event.code, tone: event.dir > 0 ? 'up' : 'down', text: text.replace('{n}', event.name) };
}

/** 5 分钟线内涨跌超过阈值时的快讯，同一标的 10 分钟内只播一次。 */
export function moveItem(def, state, time, rand) {
  const bar = state.bars[300];
  const change = bar.c / bar.o - 1;
  if (Math.abs(change) < 0.022 * def.vol || time - (state.newsAt || 0) < 600) return null;
  state.newsAt = time;
  const text = pick(change > 0 ? UP_TEXT : DOWN_TEXT, rand);
  return {
    kind: 'news',
    symbol: def.code,
    tone: change > 0 ? 'up' : 'down',
    text: text.replace('{n}', def.name).replace('{p}', percent(change)),
  };
}

/** 推进一个随机 NPC：有仓位就可能平仓，没有就按性格依据近一小时涨跌开仓。 */
export function stepNpc(npcs, states, time, rand) {
  const npc = pick(npcs, rand);
  const profile = NPCS.find((item) => item.id === npc.id);
  if (!profile) return null;
  if (npc.position) {
    if (time < npc.position.until) return null;
    const { symbol, side, entry, size, leverage } = npc.position;
    const price = states.get(symbol).price;
    const pnl = Math.max(-size, Math.min(size * 5, side * size * leverage * (price / entry - 1)));
    npc.realized += Math.round(pnl);
    npc.position = null;
    const def = SYMBOLS.find((item) => item.code === symbol);
    return {
      kind: 'whale',
      symbol,
      tone: pnl >= 0 ? 'up' : 'down',
      text: `${profile.name} 平掉 ${def.name} ${side > 0 ? '多' : '空'}单，${pnl >= 0 ? '赚' : '亏'} ${Math.abs(Math.round(pnl))} 缘元`,
    };
  }
  const def = pick(SYMBOLS.filter((item) => item.code !== INDEX_CODE), rand);
  const state = states.get(def.code);
  const change = state.price / state.bars[3600].o - 1;
  const trend = change >= 0 ? 1 : -1;
  const side = profile.style === 'trend' ? trend : -trend;
  const leverage = pick([3, 5, 10, 20], rand);
  const size = Math.round(200 + rand() * 1800);
  npc.position = {
    symbol: def.code,
    side,
    entry: state.price,
    size,
    leverage,
    until: time + 600 + Math.floor(rand() * 5400),
  };
  return {
    kind: 'whale',
    symbol: def.code,
    tone: side > 0 ? 'up' : 'down',
    text: `${profile.name} ${leverage}x ${side > 0 ? '做多' : '做空'} ${def.name}，保证金 ${size} 缘元`,
  };
}

/** 供前端展示的 NPC 席位。 */
export function npcView(npcs, states) {
  return npcs.map((npc) => {
    const profile = NPCS.find((item) => item.id === npc.id) || { name: npc.id, note: '' };
    const position = npc.position;
    let current = null;
    if (position) {
      const ratio = states.get(position.symbol).price / position.entry - 1;
      const pnl = Math.max(-position.size, Math.min(position.size * 5, position.side * position.size * position.leverage * ratio));
      current = { symbol: position.symbol, side: position.side, leverage: position.leverage, size: position.size, pnl: Math.round(pnl) };
    }
    return { id: npc.id, name: profile.name, note: profile.note, realized: npc.realized, position: current };
  });
}

/** 散户做多占比（0–1）：由近一小时涨跌推算的跟风盘，再并入玩家的真实持仓（缘元）。 */
export function crowdShare(state, long = 0, short = 0) {
  const hour = state.bars[3600];
  const change = hour ? state.price / hour.o - 1 : 0;
  const trend = 0.5 + 0.32 * Math.tanh(change * 22);
  return (trend * CROWD_BASE + long) / (CROWD_BASE + long + short);
}

/** 财报夜日程：每天北京时间 12:30 和 20:30，各 20 分钟。返回正在进行或下一场的起止时间。 */
export function earningsAt(time) {
  const day = Math.floor((time + 28800) / 86400) * 86400 - 28800;
  const starts = [...EARNINGS_STARTS.map((offset) => day + offset), day + 86400 + EARNINGS_STARTS[0]];
  const start = starts.find((at) => time < at + EARNINGS_SEC);
  return { start, end: start + EARNINGS_SEC, active: time >= start };
}

/** 财报夜开场时随机抽 3 个主角，它们的波动会再放大。 */
export function earningsLeads(rand) {
  const pool = SYMBOLS.filter((item) => item.code !== INDEX_CODE);
  return Array.from({ length: 3 }, () => pool.splice(Math.floor(rand() * pool.length), 1)[0].code);
}

export function earningsItem(leads) {
  const names = leads.map((code) => SYMBOLS.find((item) => item.code === code).name).join('、');
  return { kind: 'earnings', tone: 'hot', text: `财报夜开始，未来 20 分钟全场波动放大，主角是 ${names}` };
}

/** 突发传闻：只说有大事，不说方向；配合 state.shock 放大一段时间的波动。 */
export function rumorItem(def, rand) {
  const texts = [
    '{n} 传出未经证实的重大消息，多空激辩，波动加剧',
    '有人在茶馆听到 {n} 的内幕，两种说法完全相反',
    '{n} 临时说明会即将召开，盘面剧烈震荡',
  ];
  return { kind: 'rumor', symbol: def.code, tone: 'hot', text: pick(texts, rand).replace('{n}', def.name) };
}
