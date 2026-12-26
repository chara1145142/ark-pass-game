/**
 * 每日宏观数据：从 Frankfurter 取公开汇率，换算成当天的全市场波动系数。
 *
 * 汇率是公开的日度数据，只能影响波动大小，不能影响涨跌方向，否则可以被提前套利。
 */
import { config } from './config.js';

const PAIRS = [
  { quote: 'JPY', name: '美元兑日元' },
  { quote: 'CNY', name: '美元兑人民币' },
  { quote: 'EUR', name: '美元兑欧元' },
];

function dailyChange(rows, quote) {
  const rates = rows
    .filter((row) => row.quote === quote && Number(row.rate) > 0)
    .sort((a, b) => String(a.date).localeCompare(String(b.date)))
    .map((row) => Number(row.rate));
  if (rates.length < 10) return null;
  const moves = rates.slice(1).map((rate, index) => rate / rates[index] - 1);
  const last = moves[moves.length - 1];
  const typical = Math.sqrt(moves.reduce((sum, move) => sum + move * move, 0) / moves.length);
  return typical > 0 ? { last, score: Math.abs(last) / typical } : null;
}

/** 把汇率序列换算成 { volIndex, text }；数据不足时返回 null。 */
export function summarizeRates(rows) {
  if (!Array.isArray(rows)) return null;
  let best = null;
  for (const pair of PAIRS) {
    const change = dailyChange(rows, pair.quote);
    if (change && (!best || change.score > best.score)) best = { ...change, name: pair.name };
  }
  if (!best) return null;
  const volIndex = Math.round(Math.max(0.85, Math.min(1.35, 0.8 + best.score * 0.22)) * 100) / 100;
  const move = `${best.last >= 0 ? '+' : '-'}${(Math.abs(best.last) * 100).toFixed(2)}%`;
  const mood = volIndex >= 1.15 ? '汇市不平静，今日全场波动放大' : volIndex <= 0.95 ? '汇市平静，今日全场波动收窄' : '汇市平稳，今日波动正常';
  return { volIndex, text: `${best.name} ${move}，${mood}（×${volIndex.toFixed(2)}）` };
}

/** 拉取近 45 天汇率。失败时抛错，由调用方沿用旧系数。 */
export async function fetchMacro(now) {
  const from = new Date((now - 45 * 86400) * 1000).toISOString().slice(0, 10);
  const quotes = PAIRS.map((pair) => pair.quote.toLowerCase()).join(',');
  const url = `${config.fxBaseUrl}/v2/rates?base=usd&quotes=${quotes}&from=${from}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`汇率接口返回 ${response.status}`);
  return summarizeRates(await response.json());
}
