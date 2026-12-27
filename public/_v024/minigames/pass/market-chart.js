/**
 * 看盘图表：分时 / K 线主图、均线或布林带、成交量和一个副图指标，画在同一张 canvas 上。
 * 鼠标：移动看十字线，拖动平移，滚轮缩放。手指：拖动平移，双指缩放，点一下或长按出十字线。
 * 键盘：左右键移动十字线，加减号缩放，Esc 收起十字线。
 */
const AXIS_W = 54;
const AXIS_H = 20;
const MIN_COUNT = 20;
const MAX_COUNT = 360;
const EASE_MS = 260;

export const pad2 = (value) => String(value).padStart(2, '0');
export const formatPrice = (value) => (Number.isFinite(value) ? value.toFixed(2) : '—');
export const formatPercent = (value, digits = 2) => `${value > 0 ? '+' : ''}${(value * 100).toFixed(digits)}%`;
export const toneOf = (value) => (value > 0 ? 'up' : value < 0 ? 'down' : 'flat');

/** 成交量缩写：12345 → 1.23万。 */
export function formatVolume(value) {
  if (!Number.isFinite(value)) return '—';
  if (value >= 1e8) return `${(value / 1e8).toFixed(2)}亿`;
  if (value >= 1e4) return `${(value / 1e4).toFixed(2)}万`;
  return String(Math.round(value));
}

/** 按北京时间格式化秒级时间戳。 */
export function formatTime(seconds, mode = 'time') {
  const date = new Date((seconds + 28800) * 1000);
  const day = `${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`;
  const time = `${pad2(date.getUTCHours())}:${pad2(date.getUTCMinutes())}`;
  if (mode === 'day') return day;
  return mode === 'full' ? `${day} ${time}` : time;
}

// ---------- 指标 ----------

/** 简单移动平均，前 size-1 个位置为 null。 */
function sma(values, size) {
  let sum = 0;
  return values.map((value, index) => {
    sum += value;
    if (index >= size) sum -= values[index - size];
    return index >= size - 1 ? sum / size : null;
  });
}

function ema(values, size) {
  const k = 2 / (size + 1);
  let last = values[0];
  return values.map((value) => { last = value * k + last * (1 - k); return last; });
}

function boll(closes, size = 20) {
  const mid = sma(closes, size);
  const band = mid.map((value, index) => {
    if (value === null) return null;
    let sum = 0;
    for (let i = index - size + 1; i <= index; i++) sum += (closes[i] - value) ** 2;
    return Math.sqrt(sum / size) * 2;
  });
  return [mid.map((value, i) => (value === null ? null : value + band[i])), mid, mid.map((value, i) => (value === null ? null : value - band[i]))];
}

function macd(closes) {
  const slow = ema(closes, 26);
  const dif = ema(closes, 12).map((value, index) => value - slow[index]);
  const dea = ema(dif, 9);
  return { dif, dea, hist: dif.map((value, index) => (value - dea[index]) * 2) };
}

function rsi(closes, size = 14) {
  let gain = 0;
  let loss = 0;
  return closes.map((value, index) => {
    if (!index) return null;
    const change = value - closes[index - 1];
    const weight = Math.min(index, size);
    gain += (Math.max(change, 0) - gain) / weight;
    loss += (Math.max(-change, 0) - loss) / weight;
    if (index < size) return null;
    return gain + loss ? (gain / (gain + loss)) * 100 : 50;
  });
}

function kdj(bars, size = 9) {
  let k = 50;
  let d = 50;
  const lines = [[], [], []];
  bars.forEach((bar, index) => {
    let high = -Infinity;
    let low = Infinity;
    for (let i = Math.max(0, index - size + 1); i <= index; i++) {
      high = Math.max(high, bars[i][2]);
      low = Math.min(low, bars[i][3]);
    }
    const rsv = high > low ? ((bar[4] - low) / (high - low)) * 100 : 50;
    k += (rsv - k) / 3;
    d += (k - d) / 3;
    lines[0].push(k);
    lines[1].push(d);
    lines[2].push(3 * k - 2 * d);
  });
  return lines;
}

/** 分时均价：成交量加权。 */
function averagePrice(bars) {
  let amount = 0;
  let volume = 0;
  return bars.map((bar) => {
    amount += bar[4] * bar[5];
    volume += bar[5];
    return volume ? amount / volume : bar[4];
  });
}

// ---------- 图表 ----------

/** @param {{ canvas: HTMLCanvasElement, legend: HTMLElement, tip: HTMLElement }} parts */
export function createChart({ canvas, legend, tip }) {
  const view = { bars: [], marks: [], lines: [], tf: 60, line: false, base: null, main: 'ma', sub: 'none', count: 80, offset: 0, hover: null };
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let series = { main: [], sub: null };
  let palette = null;
  let shown = null; // 正在过渡的最新价
  let frame = 0;
  let geometry = null;

  function colors() {
    const style = getComputedStyle(canvas);
    const read = (name) => style.getPropertyValue(name).trim();
    return {
      up: read('--mk-up'), down: read('--mk-down'), grid: read('--line-soft'), text: read('--muted'), strong: read('--text'),
      panel: read('--panel'), danger: read('--danger'), accent: read('--accent'), accentInk: read('--accent-ink'),
      lines: [read('--mk-line-1'), read('--mk-line-2'), read('--mk-line-3')],
    };
  }

  function compute() {
    const { bars } = view;
    const closes = bars.map((bar) => bar[4]);
    if (!bars.length) series = { main: [], sub: null };
    else {
      series.main = view.line ? [['均价', averagePrice(bars)]]
        : view.main === 'ma' ? [5, 10, 20].map((size) => [`MA${size}`, sma(closes, size)])
          : view.main === 'boll' ? boll(closes).map((values, index) => [['上轨', '中轨', '下轨'][index], values])
            : [];
      series.sub = { macd: () => macd(closes), rsi: () => rsi(closes), kdj: () => kdj(bars) }[view.sub]?.() || null;
    }
  }

  const clampOffset = () => {
    view.offset = Math.max(0, Math.min(Math.max(0, view.bars.length - 10), view.offset));
  };

  const range = () => {
    const end = view.bars.length - Math.round(view.offset);
    return { start: Math.max(0, end - view.count), end };
  };

  /** 图例：主图指标的当前值；十字线所在位置优先。 */
  function writeLegend(index) {
    legend.innerHTML = series.main.map(([name, values], at) => `<span><i style="--key:var(--mk-line-${at + 1})"></i>${name} ${formatPrice(values[index] ?? NaN)}</span>`).join('');
  }

  function writeTip(index, mark, x, width) {
    const bar = view.bars[index];
    tip.hidden = !bar || !view.hover;
    if (tip.hidden) return;
    const from = view.line ? view.base : view.bars[index - 1]?.[4] ?? bar[1];
    const change = bar[4] / from - 1;
    const rows = view.line
      ? [['价格', formatPrice(bar[4])], ['均价', formatPrice(series.main[0]?.[1][index])]]
      : [['开盘', formatPrice(bar[1])], ['最高', formatPrice(bar[2])], ['最低', formatPrice(bar[3])], ['收盘', formatPrice(bar[4])]];
    tip.innerHTML = `<time>${formatTime(bar[0], view.tf === 86400 ? 'day' : view.line ? 'time' : 'full')}</time><dl>${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}
      <div><dt>涨跌</dt><dd class="mk-${toneOf(change)}">${formatPercent(change)}</dd></div><div><dt>成交量</dt><dd>${formatVolume(bar[5])}</dd></div></dl>`;
    if (mark) {
      const note = document.createElement('p');
      note.textContent = mark.text;
      tip.append(note);
    }
    tip.classList.toggle('at-right', x < width / 2);
  }

  function draw() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (!view.bars.length) {
      legend.textContent = '';
      tip.hidden = true;
      return;
    }

    const color = palette ||= colors();
    const { bars } = view;
    const { start, end } = range();
    const last = bars.length - 1;
    const closeAt = (index) => (index === last && shown !== null ? shown : bars[index][4]);
    const plot = width - AXIS_W;
    const step = plot / view.count;
    const x = (index) => (index - start + 0.5) * step;
    const floor = height - AXIS_H;
    const subHeight = series.sub ? Math.max(46, Math.round(floor * 0.19)) : 0;
    const volumeHeight = Math.max(34, Math.round(floor * 0.15));
    const volumeBottom = floor - (subHeight ? subHeight + 18 : 0);
    const top = 26;
    const bottom = volumeBottom - volumeHeight - 20;

    ctx.font = '11px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    // 纵轴范围：可见 K 线加主图指标；分时图以开盘价为中线上下对称。
    let high = -Infinity;
    let low = Infinity;
    let peak = start;
    let valley = start;
    let maxVolume = 1;
    for (let i = start; i < end; i++) {
      const top = view.line ? closeAt(i) : Math.max(bars[i][2], closeAt(i));
      const down = view.line ? closeAt(i) : Math.min(bars[i][3], closeAt(i));
      if (top > high) { high = top; peak = i; }
      if (down < low) { low = down; valley = i; }
      maxVolume = Math.max(maxVolume, bars[i][5]);
    }
    const extreme = { high, low };
    for (const [, values] of series.main) {
      for (let i = start; i < end; i++) {
        if (values[i] === null) continue;
        high = Math.max(high, values[i]);
        low = Math.min(low, values[i]);
      }
    }
    if (view.line && view.base) {
      const spread = Math.max(high - view.base, view.base - low, view.base * 0.001);
      high = view.base + spread;
      low = view.base - spread;
    }
    const room = (high - low || high * 0.01) * 0.07;
    high += room;
    low -= room;
    const y = (price) => top + ((high - price) / (high - low)) * (bottom - top);
    geometry = { start, end, step, plot };

    const hline = (at, from = 0, to = plot) => {
      ctx.beginPath();
      ctx.moveTo(from, Math.round(at) + 0.5);
      ctx.lineTo(to, Math.round(at) + 0.5);
      ctx.stroke();
    };
    const curve = (values, scale, stroke, size = 1.5) => {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = size;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      let started = false;
      for (let i = start; i < end; i++) {
        if (values[i] === null) continue;
        if (started) ctx.lineTo(x(i), scale(values[i]));
        else ctx.moveTo(x(i), scale(values[i]));
        started = true;
      }
      ctx.stroke();
      ctx.lineWidth = 1;
    };

    // 网格与纵轴
    ctx.lineWidth = 1;
    const rows = bottom - top > 220 ? 6 : 4;
    for (let i = 0; i <= rows; i++) {
      const price = high - ((high - low) * i) / rows;
      const at = y(price);
      ctx.strokeStyle = color.grid;
      hline(at);
      ctx.fillStyle = color.text;
      // 给最新价和持仓价签让位，不叠字。
      if ([closeAt(last), ...view.lines.map((line) => line.price)].every((value) => Math.abs(at - y(value)) > 15)) ctx.fillText(formatPrice(price), plot + 6, at);
      if (view.line && view.base && i !== rows / 2) ctx.fillText(formatPercent(price / view.base - 1), 2, at + (i ? -8 : 8));
    }
    ctx.strokeStyle = color.grid;
    hline(volumeBottom);
    if (subHeight) hline(floor);

    // 时间轴
    const every = Math.max(1, Math.ceil(76 / step));
    ctx.fillStyle = color.text;
    ctx.textAlign = 'center';
    for (let i = start; i < end; i++) {
      if (i % every || x(i) < 20 || x(i) > plot - 20) continue;
      const mode = view.tf === 86400 ? 'day' : view.tf >= 3600 && plot > 420 ? 'full' : view.tf >= 900 && formatTime(bars[i][0]) === '00:00' ? 'day' : 'time';
      ctx.fillText(formatTime(bars[i][0], mode), x(i), height - 9);
    }
    ctx.textAlign = 'left';

    // 主图
    const body = Math.max(1, Math.min(16, step * 0.68));
    const rising = (index) => (view.line && index ? closeAt(index) >= bars[index - 1][4] : closeAt(index) >= bars[index][1]);
    if (view.line) {
      const tone = closeAt(end - 1) >= (view.base ?? bars[0][1]) ? color.up : color.down;
      ctx.beginPath();
      for (let i = start; i < end; i++) ctx.lineTo(x(i), y(closeAt(i)));
      ctx.lineTo(x(end - 1), bottom);
      ctx.lineTo(x(start), bottom);
      ctx.closePath();
      const wash = ctx.createLinearGradient(0, top, 0, bottom);
      wash.addColorStop(0, `${tone}38`);
      wash.addColorStop(1, `${tone}00`);
      ctx.fillStyle = wash;
      ctx.fill();
      if (view.base) {
        ctx.strokeStyle = color.text;
        ctx.setLineDash([2, 4]);
        hline(y(view.base));
        ctx.setLineDash([]);
      }
      const prices = bars.map((bar, index) => closeAt(index));
      curve(prices, y, tone, 1.8);
    } else {
      for (let i = start; i < end; i++) {
        const [, open, barHigh, barLow] = bars[i];
        const close = closeAt(i);
        const up = close >= open;
        const center = Math.round(x(i)) + 0.5;
        const upper = y(Math.max(open, close));
        const lower = y(Math.min(open, close));
        ctx.strokeStyle = up ? color.up : color.down;
        ctx.fillStyle = ctx.strokeStyle;
        ctx.beginPath();
        ctx.moveTo(center, y(Math.max(barHigh, close)));
        ctx.lineTo(center, upper);
        ctx.moveTo(center, lower);
        ctx.lineTo(center, y(Math.min(barLow, close)));
        ctx.stroke();
        const size = Math.max(1, lower - upper);
        // 阳线空心、阴线实心，不只靠颜色区分涨跌。
        if (up && body > 4) ctx.strokeRect(center - body / 2, upper, body, size);
        else ctx.fillRect(center - body / 2, upper, body, size);
      }
    }
    series.main.forEach(([, values], index) => curve(values, y, color.lines[index], 1.4));

    // 可见范围内的最高、最低价
    if (!view.line) {
      ctx.fillStyle = color.strong;
      for (const [index, price] of [[peak, extreme.high], [valley, extreme.low]]) {
        const left = x(index) < plot / 2;
        ctx.textAlign = left ? 'left' : 'right';
        ctx.fillText(left ? `← ${formatPrice(price)}` : `${formatPrice(price)} →`, x(index) + (left ? 3 : -3), y(price) + (index === peak ? -7 : 8));
      }
      ctx.textAlign = 'left';
    }

    // 成交量
    for (let i = start; i < end; i++) {
      const size = Math.max(1, (bars[i][5] / maxVolume) * volumeHeight);
      ctx.fillStyle = rising(i) ? color.up : color.down;
      ctx.globalAlpha = 0.55;
      ctx.fillRect(x(i) - body / 2, volumeBottom - size, body, size);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = color.text;
    ctx.fillText(formatVolume(maxVolume), plot + 6, volumeBottom - volumeHeight + 4);

    // 十字线位置决定图例和副图读数
    const hoverIndex = view.hover ? Math.max(start, Math.min(end - 1, start + Math.floor(view.hover.x / step))) : -1;
    const focus = hoverIndex >= 0 ? hoverIndex : end - 1;
    ctx.fillText(`成交量 ${formatVolume(bars[focus][5])}`, 2, volumeBottom - volumeHeight - 9);

    // 副图
    if (series.sub) {
      const from = floor - subHeight;
      const lines = view.sub === 'macd' ? [series.sub.dif, series.sub.dea] : view.sub === 'rsi' ? [series.sub] : series.sub;
      let max = view.sub === 'macd' ? 0 : 100;
      let min = 0;
      const all = view.sub === 'macd' ? [...lines, series.sub.hist] : lines;
      for (const values of all) for (let i = start; i < end; i++) if (values[i] !== null) { max = Math.max(max, values[i]); min = Math.min(min, values[i]); }
      if (view.sub === 'macd') { max = Math.max(max, -min, 1e-6); min = -max; }
      const sy = (value) => from + ((max - value) / (max - min)) * (subHeight - 2);
      ctx.strokeStyle = color.grid;
      ctx.setLineDash([2, 4]);
      for (const guide of view.sub === 'macd' ? [0] : view.sub === 'rsi' ? [30, 70] : [20, 80]) {
        hline(sy(guide));
        if (guide) {
          ctx.fillStyle = color.text;
          ctx.fillText(String(guide), plot + 6, sy(guide));
        }
      }
      ctx.setLineDash([]);
      if (view.sub === 'macd') {
        for (let i = start; i < end; i++) {
          const value = series.sub.hist[i];
          ctx.fillStyle = value >= 0 ? color.up : color.down;
          ctx.globalAlpha = 0.6;
          ctx.fillRect(x(i) - body / 2, Math.min(sy(0), sy(value)), body, Math.max(1, Math.abs(sy(value) - sy(0))));
        }
        ctx.globalAlpha = 1;
      }
      lines.forEach((values, index) => curve(values, sy, color.lines[index], 1.3));
      const names = { macd: ['DIF', 'DEA'], rsi: ['RSI14'], kdj: ['K', 'D', 'J'] }[view.sub];
      let at = 2;
      names.forEach((name, index) => {
        const value = lines[index][focus];
        const text = `${name} ${value === null ? '—' : value.toFixed(view.sub === 'macd' ? 2 : 1)}`;
        ctx.fillStyle = color.lines[index];
        ctx.fillRect(at, from - 10, 8, 2);
        ctx.fillStyle = color.text;
        ctx.fillText(text, at + 12, from - 9);
        at += ctx.measureText(text).width + 24;
      });
    }

    // 复盘标记
    const marked = new Map();
    for (const mark of view.marks) {
      for (let i = end - 1; i >= start; i--) {
        if (bars[i][0] > mark.t) continue;
        if (mark.t < bars[i][0] + view.tf) marked.set(i, mark);
        break;
      }
    }
    if (!view.line) {
      for (const [index, mark] of marked) {
        const above = mark.tone === 'down';
        const at = above ? y(bars[index][2]) - 18 : y(bars[index][3]) + 18;
        ctx.beginPath();
        ctx.arc(x(index), at, 7, 0, Math.PI * 2);
        ctx.fillStyle = above ? color.down : color.up;
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText('评', x(index), at + 0.5);
        ctx.textAlign = 'left';
      }
    }

    // 右侧价格标签
    const tag = (price, fill, ink = '#ffffff') => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.roundRect(plot + 1, y(price) - 9, AXIS_W - 2, 18, 3);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.fillText(formatPrice(price), plot + 6, y(price) + 0.5);
    };

    // 最新价
    const price = closeAt(last);
    const lastUp = view.line ? price >= (view.base ?? bars[0][1]) : rising(last);
    const lastColor = lastUp ? color.up : color.down;
    if (price <= high && price >= low) {
      ctx.strokeStyle = lastColor;
      ctx.setLineDash([2, 3]);
      hline(y(price));
      ctx.setLineDash([]);
      if (view.line && end === bars.length) {
        ctx.fillStyle = `${lastColor}44`;
        ctx.beginPath();
        ctx.arc(x(last), y(price), 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = lastColor;
        ctx.beginPath();
        ctx.arc(x(last), y(price), 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 持仓线：开仓、成本、强平
    const used = [];
    const inView = view.lines.filter((line) => line.price <= high && line.price >= low);
    const lineInk = (line) => (line.danger ? color.danger : color.strong);
    ctx.setLineDash([6, 4]);
    for (const line of inView) {
      ctx.strokeStyle = lineInk(line);
      hline(y(line.price));
    }
    ctx.setLineDash([]);
    for (const line of inView) {
      const at = y(line.price);
      ctx.strokeStyle = lineInk(line);
      const size = ctx.measureText(line.text).width + 12;
      let left = 4;
      while (used.some((box) => Math.abs(box.at - at) < 18 && left < box.left + box.size + 4 && box.left < left + size + 4)) left += 24;
      used.push({ at, left, size });
      ctx.fillStyle = color.panel;
      ctx.beginPath();
      ctx.roundRect(left, at - 9, size, 18, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = lineInk(line);
      ctx.fillText(line.text, left + 6, at + 0.5);
      tag(line.price, lineInk(line), color.panel);
    }

    // 最新价标签最后画，盖在持仓价签上面
    if (price <= high && price >= low) tag(price, lastColor);

    // 十字线
    if (hoverIndex >= 0) {
      const center = Math.round(x(hoverIndex)) + 0.5;
      ctx.strokeStyle = color.text;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(center, 0);
      ctx.lineTo(center, floor);
      ctx.stroke();
      const inside = view.hover.y >= top - 10 && view.hover.y <= bottom;
      if (inside) hline(view.hover.y);
      ctx.setLineDash([]);
      if (inside) tag(high - ((view.hover.y - top) / (bottom - top)) * (high - low), color.accent, color.accentInk);
      const text = formatTime(bars[hoverIndex][0], view.tf === 86400 ? 'day' : view.line ? 'time' : 'full');
      const size = ctx.measureText(text).width + 12;
      const left = Math.max(0, Math.min(plot - size, center - size / 2));
      ctx.fillStyle = color.accent;
      ctx.beginPath();
      ctx.roundRect(left, floor + 1, size, 18, 3);
      ctx.fill();
      ctx.fillStyle = color.accentInk;
      ctx.fillText(text, left + 6, floor + 10.5);
    }
    writeLegend(focus);
    writeTip(hoverIndex, marked.get(hoverIndex), hoverIndex >= 0 ? x(hoverIndex) : 0, plot);
  }

  /** 新报价到达时让最新价滑过去，不是一格一格跳。 */
  function glide(from, to) {
    cancelAnimationFrame(frame);
    if (from === null || from === to || calm.matches || document.hidden) {
      shown = null;
      draw();
      return;
    }
    const begin = performance.now();
    const move = (now) => {
      const t = Math.min(1, (now - begin) / EASE_MS);
      shown = t < 1 ? from + (to - from) * (1 - (1 - t) ** 3) : null;
      draw();
      if (t < 1) frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
  }

  /** 以 anchor（0 最左，1 最右）为中心缩放。 */
  function zoom(factor, anchor = 1) {
    const before = view.count;
    const max = Math.max(MAX_COUNT, view.line ? view.bars.length : 0);
    view.count = Math.round(Math.max(MIN_COUNT, Math.min(max, view.count * factor)));
    view.offset += (before - view.count) * (1 - anchor);
    clampOffset();
    draw();
  }

  // ---------- 手势 ----------

  const pointers = new Map();
  let drag = null;
  let pinch = 0;
  let press = 0;
  let reading = false; // 手指正在拖十字线

  const locate = (event) => {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const spread = () => {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  canvas.addEventListener('wheel', (event) => {
    event.preventDefault();
    if (geometry) zoom(event.deltaY > 0 ? 1.15 : 1 / 1.15, Math.min(1, locate(event).x / geometry.plot));
  }, { passive: false });

  canvas.addEventListener('pointerdown', (event) => {
    const at = locate(event);
    pointers.set(event.pointerId, at);
    canvas.setPointerCapture(event.pointerId);
    clearTimeout(press);
    if (pointers.size === 2) {
      pinch = spread();
      drag = null;
      return;
    }
    drag = { x: at.x, y: at.y, offset: view.offset, moved: false, had: Boolean(view.hover) };
    if (event.pointerType !== 'mouse') {
      press = setTimeout(() => {
        reading = true;
        view.hover = at;
        draw();
      }, 260);
    }
  });

  canvas.addEventListener('pointermove', (event) => {
    const at = locate(event);
    const touch = event.pointerType !== 'mouse';
    if (pointers.has(event.pointerId)) pointers.set(event.pointerId, at);
    if (pointers.size === 2) {
      const now = spread();
      if (pinch && now) zoom(pinch / now, 0.5);
      pinch = now;
      return;
    }
    if (!touch || reading) view.hover = at;
    if (drag && !reading && geometry) {
      if (Math.abs(at.x - drag.x) > 6) {
        drag.moved = true;
        clearTimeout(press);
        if (touch) view.hover = null;
      }
      if (drag.moved) {
        view.offset = drag.offset + (at.x - drag.x) / geometry.step;
        clampOffset();
      }
    }
    draw();
  });

  function release(event, tapped) {
    clearTimeout(press);
    if (event.pointerType !== 'mouse' && tapped && drag && !drag.moved && !reading) view.hover = drag.had ? null : locate(event);
    pointers.delete(event.pointerId);
    drag = null;
    pinch = 0;
    reading = false;
    draw();
  }
  canvas.addEventListener('pointerup', (event) => release(event, true));
  canvas.addEventListener('pointercancel', (event) => release(event, false));
  canvas.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    view.hover = null;
    draw();
  });
  // 拖十字线时不让页面跟着滚。
  canvas.addEventListener('touchmove', (event) => { if (reading) event.preventDefault(); }, { passive: false });

  canvas.addEventListener('keydown', (event) => {
    if (!geometry) return;
    const { start, end, step } = geometry;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const index = view.hover ? start + Math.floor(view.hover.x / step) : end;
      const next = index + (event.key === 'ArrowLeft' ? -1 : 1);
      if (next < start) view.offset += 1;
      if (next >= end) view.offset -= 1;
      clampOffset();
      view.hover = { x: (Math.max(start, Math.min(end - 1, next)) - start + 0.5) * step, y: -1 };
      draw();
    } else if (event.key === '+' || event.key === '=') zoom(1 / 1.2);
    else if (event.key === '-') zoom(1.2);
    else if (event.key === 'Escape' && view.hover) {
      view.hover = null;
      draw();
      event.stopPropagation();
    } else return;
    event.preventDefault();
  });
  canvas.addEventListener('blur', () => {
    view.hover = null;
    draw();
  });
  new ResizeObserver(draw).observe(canvas);

  return {
    zoom,
    /** 主题切换后重新取色。 */
    redraw() {
      palette = null;
      draw();
    },
    update(patch) {
      const before = view.bars.at(-1);
      const from = shown ?? before?.[4] ?? null;
      const grown = before && patch.bars?.length ? patch.bars.filter((bar) => bar[0] > before[0]).length : 0;
      Object.assign(view, patch);
      // 正在翻看历史时，新 K 线不把画面往前推。
      if (grown && view.offset > 0) view.offset += grown;
      clampOffset();
      compute();
      const last = view.bars.at(-1);
      if (last && before && last[0] === before[0]) glide(from, last[4]);
      else glide(null, null);
    },
    reset(patch) {
      cancelAnimationFrame(frame);
      shown = null;
      Object.assign(view, { bars: [], marks: [], lines: [], offset: 0, hover: null }, patch);
      compute();
      draw();
    },
  };
}
