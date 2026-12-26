/**
 * 模拟股市页面：轮询行情、绘制 K 线、下单和持仓管理。
 * 所有价格、盈亏和费用以服务器返回为准，这里只做展示和下单前的预估。
 */
const TF_LABEL = { 60: '1分', 300: '5分', 900: '15分', 3600: '1时', 86400: '日线' };
const CAT_LABEL = { futures: '期货', equity: '股票', index: '指数' };
const FEED_LABEL = { news: '快讯', review: '复盘', whale: '大户', liq: '爆仓', rumor: '突发', macro: '宏观', split: '公告', earnings: '财报', sweep: '周报' };
const REASON_LABEL = { liq: '强平', cap: '封顶止盈', tp: '止盈', sl: '止损', manual: '平仓', cancel: '撤单' };
const POLL_MS = 2000;
const MAX_BARS = 1500;

const $ = (selector) => document.querySelector(selector);
const pad2 = (value) => String(value).padStart(2, '0');
const formatPrice = (value) => (Number.isFinite(value) ? value.toFixed(2) : '—');
const formatPercent = (value, digits = 2) => `${value > 0 ? '+' : ''}${(value * 100).toFixed(digits)}%`;
const formatNet = (value) => `${value > 0 ? '+' : ''}${Number(value || 0).toFixed(2)}`;
const toneOf = (value) => (value > 0 ? 'up' : value < 0 ? 'down' : 'flat');

/** 按北京时间格式化秒级时间戳。 */
function formatTime(seconds, mode = 'time') {
  const date = new Date((seconds + 28800) * 1000);
  const day = `${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`;
  const time = `${pad2(date.getUTCHours())}:${pad2(date.getUTCMinutes())}`;
  if (mode === 'day') return day;
  return mode === 'full' ? `${day} ${time}` : time;
}

/** K 线图：蜡烛、均线、成交量、持仓线和复盘标记，支持拖动、滚轮缩放和十字线。 */
function createChart(canvas, readout) {
  const view = { bars: [], marks: [], lines: [], tf: 60, count: 80, offset: 0, hover: null };
  let drag = null;

  const colors = () => {
    const style = getComputedStyle(canvas);
    const read = (name) => style.getPropertyValue(name).trim();
    return {
      up: read('--mk-up'), down: read('--mk-down'), grid: read('--line-soft'), text: read('--muted'),
      strong: read('--text'), panel: read('--panel'), fast: read('--mk-ma5'), slow: read('--mk-ma20'), danger: read('--danger'),
    };
  };

  const clampOffset = () => {
    view.offset = Math.max(0, Math.min(Math.max(0, view.bars.length - 10), view.offset));
  };

  function average(index, size) {
    if (index < size - 1) return null;
    let sum = 0;
    for (let i = index - size + 1; i <= index; i++) sum += view.bars[i][4];
    return sum / size;
  }

  function showReadout(bar, mark) {
    if (!bar) {
      readout.textContent = '';
      return;
    }
    const change = bar[4] / bar[1] - 1;
    readout.textContent = `${formatTime(bar[0], view.tf === 86400 ? 'day' : 'full')}　开 ${formatPrice(bar[1])}　高 ${formatPrice(bar[2])}　低 ${formatPrice(bar[3])}　收 ${formatPrice(bar[4])}　${formatPercent(change)}${mark ? `　${mark.text}` : ''}`;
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
    if (!view.bars.length) return;

    const color = colors();
    const plotWidth = width - 58;
    const volumeHeight = Math.round(height * 0.16);
    const top = 10;
    const bottom = height - 22 - volumeHeight - 8;
    const end = view.bars.length - Math.round(view.offset);
    const start = Math.max(0, end - view.count);
    const visible = view.bars.slice(start, end);
    const step = plotWidth / view.count;
    const x = (index) => (index - start + 0.5) * step;

    let high = -Infinity;
    let low = Infinity;
    let maxVolume = 1;
    for (const bar of visible) {
      high = Math.max(high, bar[2]);
      low = Math.min(low, bar[3]);
      maxVolume = Math.max(maxVolume, bar[5]);
    }
    const room = (high - low || high * 0.01) * 0.08;
    high += room;
    low -= room;
    const y = (price) => top + ((high - price) / (high - low)) * (bottom - top);

    ctx.font = '11px "Segoe UI", "PingFang SC", sans-serif';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const price = high - ((high - low) * i) / 4;
      const at = Math.round(y(price)) + 0.5;
      ctx.strokeStyle = color.grid;
      ctx.beginPath();
      ctx.moveTo(0, at);
      ctx.lineTo(plotWidth, at);
      ctx.stroke();
      ctx.fillStyle = color.text;
      ctx.fillText(formatPrice(price), plotWidth + 6, at);
    }

    const labelEvery = Math.max(1, Math.round(90 / step));
    ctx.fillStyle = color.text;
    ctx.textAlign = 'center';
    for (let i = start; i < end; i++) {
      if (i % labelEvery) continue;
      if (x(i) < 24 || x(i) > plotWidth - 24) continue;
      ctx.fillText(formatTime(view.bars[i][0], view.tf >= 3600 ? (view.tf === 86400 ? 'day' : 'full') : 'time'), x(i), height - 9);
    }
    ctx.textAlign = 'left';

    const body = Math.max(1, Math.min(14, step * 0.66));
    visible.forEach((bar, index) => {
      const [, open, barHigh, barLow, close, volume] = bar;
      const rising = close >= open;
      const center = x(start + index);
      const upper = y(Math.max(open, close));
      const lower = y(Math.min(open, close));
      ctx.strokeStyle = rising ? color.up : color.down;
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      ctx.moveTo(center, y(barHigh));
      ctx.lineTo(center, upper);
      ctx.moveTo(center, lower);
      ctx.lineTo(center, y(barLow));
      ctx.stroke();
      const size = Math.max(1, lower - upper);
      if (rising && body > 3) ctx.strokeRect(center - body / 2, upper, body, size);
      else ctx.fillRect(center - body / 2, upper, body, size);
      const volumeSize = Math.max(1, (volume / maxVolume) * volumeHeight);
      ctx.globalAlpha = 0.45;
      ctx.fillRect(center - body / 2, height - 22 - volumeSize, body, volumeSize);
      ctx.globalAlpha = 1;
    });

    for (const [size, stroke] of [[5, color.fast], [20, color.slow]]) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      let started = false;
      for (let i = start; i < end; i++) {
        const value = average(i, size);
        if (value === null) continue;
        if (started) ctx.lineTo(x(i), y(value));
        else ctx.moveTo(x(i), y(value));
        started = true;
      }
      ctx.stroke();
      ctx.lineWidth = 1;
    }

    const marked = new Map();
    for (const mark of view.marks) {
      for (let i = end - 1; i >= start; i--) {
        if (view.bars[i][0] > mark.t) continue;
        if (mark.t < view.bars[i][0] + view.tf) marked.set(i, mark);
        break;
      }
    }
    for (const [index, mark] of marked) {
      const above = mark.tone === 'down';
      const at = above ? y(view.bars[index][2]) - 9 : y(view.bars[index][3]) + 9;
      ctx.fillStyle = above ? color.down : color.up;
      ctx.beginPath();
      ctx.moveTo(x(index), at + (above ? 5 : -5));
      ctx.lineTo(x(index) - 4, at - (above ? 2 : -2));
      ctx.lineTo(x(index) + 4, at - (above ? 2 : -2));
      ctx.fill();
    }

    const tag = (price, text, stroke, dash, right = false) => {
      if (price > high || price < low) return;
      const at = Math.round(y(price)) + 0.5;
      ctx.strokeStyle = stroke;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(0, at);
      ctx.lineTo(plotWidth, at);
      ctx.stroke();
      ctx.setLineDash([]);
      if (text) {
        const size = ctx.measureText(text).width + 8;
        const left = right ? plotWidth - size - 2 : 2;
        ctx.fillStyle = color.panel;
        ctx.fillRect(left, at - 8, size, 16);
        ctx.fillStyle = color.strong;
        ctx.fillText(text, left + 4, at);
      }
    };
    for (const line of view.lines) tag(line.price, line.text, line.danger ? color.danger : color.text, [5, 4], line.danger);

    const last = view.bars[view.bars.length - 1];
    const lastColor = last[4] >= last[1] ? color.up : color.down;
    if (last[4] <= high && last[4] >= low) {
      tag(last[4], '', lastColor, [2, 3]);
      ctx.fillStyle = lastColor;
      ctx.fillRect(plotWidth, y(last[4]) - 9, 58, 18);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(formatPrice(last[4]), plotWidth + 6, y(last[4]));
    }

    if (view.hover) {
      const index = Math.max(start, Math.min(end - 1, start + Math.floor(view.hover.x / step)));
      ctx.strokeStyle = color.text;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(x(index), 0);
      ctx.lineTo(x(index), height - 22);
      if (view.hover.y < bottom) {
        ctx.moveTo(0, view.hover.y);
        ctx.lineTo(plotWidth, view.hover.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      showReadout(view.bars[index], marked.get(index));
    } else {
      showReadout(last, null);
    }
  }

  function zoom(factor) {
    view.count = Math.round(Math.max(20, Math.min(300, view.count * factor)));
    draw();
  }

  canvas.addEventListener('wheel', (event) => {
    event.preventDefault();
    zoom(event.deltaY > 0 ? 1.15 : 1 / 1.15);
  }, { passive: false });
  canvas.addEventListener('pointerdown', (event) => {
    drag = { id: event.pointerId, x: event.clientX, offset: view.offset };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    const box = canvas.getBoundingClientRect();
    view.hover = { x: event.clientX - box.left, y: event.clientY - box.top };
    if (drag && drag.id === event.pointerId) {
      view.offset = drag.offset + (event.clientX - drag.x) / ((box.width - 58) / view.count);
      clampOffset();
    }
    draw();
  });
  const release = () => { drag = null; };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('pointerleave', () => {
    view.hover = null;
    draw();
  });
  new ResizeObserver(draw).observe(canvas);

  return {
    draw,
    zoom,
    update(patch) {
      Object.assign(view, patch);
      clampOffset();
      draw();
    },
    reset(tf) {
      Object.assign(view, { bars: [], marks: [], lines: [], tf, offset: 0, hover: null });
      draw();
    },
  };
}

export function createMarketView({ api, esc, requestId, showToast, openModal, closeModal, onBalance, onAuthError }) {
  const refs = {
    root: $('#view-market'),
    symbols: $('#marketSymbols'),
    name: $('#marketName'),
    price: $('#marketPrice'),
    change: $('#marketChange'),
    range: $('#marketRange'),
    crowd: $('#marketCrowd'),
    crowdBar: $('#marketCrowdBar'),
    macro: $('#marketMacro'),
    frames: $('#marketFrames'),
    earnings: $('#marketEarnings'),
    chart: $('#marketChart'),
    readout: $('#marketReadout'),
    modes: $('#marketModes'),
    spotForm: $('#marketSpotForm'),
    amount: $('#marketAmount'),
    spotEstimate: $('#marketSpotEstimate'),
    buy: $('#marketBuy'),
    holding: $('#marketHolding'),
    form: $('#marketForm'),
    sides: $('#marketSides'),
    margin: $('#marketMargin'),
    leverages: $('#marketLeverages'),
    tp: $('#marketTp'),
    sl: $('#marketSl'),
    estimate: $('#marketEstimate'),
    submit: $('#marketSubmit'),
    watch: $('#marketWatch'),
    tabs: $('#marketTabs'),
    panel: $('#marketPanel'),
    rules: $('#marketRules'),
    flash: $('#marketFlash'),
  };
  const V = {
    active: false,
    timer: null,
    token: 0,
    symbol: 'RHINE',
    tf: 60,
    mode: 'spot',
    side: 'long',
    leverage: 10,
    tab: 'positions',
    data: null,
    bars: [],
    rank: null,
    seen: null,
    holding: false,
    submitting: false,
  };
  const chart = createChart(refs.chart, refs.readout);
  const quote = () => V.data?.symbols.find((item) => item.code === V.symbol);

  // ---------- 渲染 ----------

  function renderSymbols() {
    refs.symbols.innerHTML = V.data.symbols.map((item) => `
      <button class="mk-symbol${item.code === V.symbol ? ' active' : ''}" type="button" data-symbol="${esc(item.code)}">
        <span class="mk-symbol-name">${esc(item.name)}<small>${CAT_LABEL[item.cat] || ''}</small></span>
        <span class="mk-symbol-price">${formatPrice(item.price)}<small class="mk-${toneOf(item.change)}">${formatPercent(item.change)}</small></span>
      </button>`).join('');
  }

  function renderQuote() {
    const item = quote();
    if (!item) return;
    refs.name.textContent = `${item.name} ${item.code}`;
    refs.price.textContent = formatPrice(item.price);
    refs.price.className = `mk-price mk-${toneOf(item.change)}`;
    refs.change.textContent = `今日 ${formatPercent(item.change)}`;
    refs.change.className = `mk-${toneOf(item.change)}`;
    refs.range.textContent = `高 ${formatPrice(item.high)} · 低 ${formatPrice(item.low)}`;
    const lean = item.long_pct >= 65 ? '，多头被盯上' : item.long_pct <= 35 ? '，空头被盯上' : '';
    refs.crowd.textContent = `散户 多 ${item.long_pct}% / 空 ${100 - item.long_pct}%${lean}`;
    refs.crowdBar.style.setProperty('--long', `${item.long_pct}%`);
    refs.macro.textContent = V.data.macro.text;
    const { earnings, server_time: now } = V.data;
    const left = earnings.end - now;
    refs.earnings.textContent = earnings.active
      ? `财报夜进行中，还剩 ${Math.floor(left / 60)}:${pad2(left % 60)}${earnings.leads.length ? `，主角：${earnings.leads.join('、')}` : ''}`
      : `下一场财报夜 ${formatTime(earnings.start)} 开始，全场波动放大`;
    refs.earnings.classList.toggle('mk-hot', earnings.active);
  }

  function renderChart() {
    const lines = [];
    for (const position of V.data.positions) {
      if (position.symbol !== V.symbol || position.status !== 'open') continue;
      const side = position.side === 'long' ? '多' : '空';
      lines.push({ price: position.entry, text: `${side} ${position.leverage}x 开仓` });
      lines.push({ price: position.liq, text: `${side} ${position.leverage}x 强平`, danger: true });
    }
    const held = V.data.holdings.find((item) => item.symbol === V.symbol);
    if (held) lines.push({ price: held.avg, text: '囤股成本' });
    chart.update({ bars: V.bars, marks: V.data.marks, lines, tf: V.tf });
  }

  function renderWatch() {
    const { trader, rules, pool } = V.data;
    const next = trader.next_at === null
      ? '已到最高等级'
      : trader.realized >= 0 || trader.level > 0
        ? `累计净赚到 ${trader.next_at} 缘元会升级`
        : '你在亏钱，量化集团暂时没兴趣';
    refs.watch.innerHTML = `
      <div class="mk-watch-head"><span>量化盯盘</span><strong>Lv.${trader.level} ${esc(trader.level_name)}</strong></div>
      <div class="mk-watch-bar">${rules.levels.slice(1).map((item) => `<i class="${item.level <= trader.level ? 'on' : ''}"></i>`).join('')}</div>
      <p>手续费 ${spotFee().toFixed(2)}%（囤股）/ ${(trader.fee_rate * 100).toFixed(2)}%（杠杆）· 盈利抽成 ${Math.round(trader.cut_rate * 100)}%<br>${next}</p>
      <p>累计净盈亏 <b class="mk-${toneOf(trader.realized)}">${formatNet(trader.realized)}</b> · 最高曾赚 ${trader.peak.toFixed(0)}<br>量化集团已收割全服 ${pool.harvested.toFixed(0)} 缘元</p>`;
  }

  /** 当前等级的囤股单边手续费，百分数。 */
  const spotFee = () => {
    const { trader, rules } = V.data;
    return rules.spot_fee * rules.levels[trader.level].fee * 100;
  };

  const fillEstimate = (box, rows) => {
    box.innerHTML = rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  };

  function renderSpot() {
    if (!V.data) return;
    const item = quote();
    const { trader, rules } = V.data;
    const amount = Number(refs.amount.value) || 0;
    const fee = spotFee() / 100;
    // 卖出还要再付一次手续费，回本价要把两边都算进去。
    const even = item.price / (1 - fee) ** 2;
    fillEstimate(refs.spotEstimate, [
      ['约可买', `${((amount * (1 - fee)) / item.price).toFixed(4)} 股`],
      ['手续费', `${(fee * 100).toFixed(2)}%/边，约 ${(amount * fee).toFixed(2)}`],
      ['回本价', `${formatPrice(even)}（${formatPercent(even / item.price - 1)}）`],
      ['盈利抽成', `${Math.round(trader.cut_rate * 100)}%`],
      ['自动卖出', `涨到成本的 ${rules.spot_cap_mult} 倍`],
    ]);
    refs.buy.textContent = `买入 ${item.name}`;
    refs.buy.disabled = V.submitting;
    if (V.holding) return;
    const held = V.data.holdings.find((entry) => entry.symbol === V.symbol);
    const busy = V.data.spot_orders.some((order) => order.symbol === V.symbol);
    refs.holding.innerHTML = held ? `
      <div class="mk-holding-head"><span>持有 ${held.shares} 股</span><strong class="mk-${toneOf(held.net)}">${formatNet(held.net)}</strong></div>
      <p>成本 ${held.cost}，均价 ${formatPrice(held.avg)}，现在全卖到手约 ${held.value}</p>
      <div class="mk-seg">${rules.sell_percents.map((percent) => `<button type="button" data-sell="${percent}" data-sell-symbol="${esc(held.symbol)}"${busy ? ' disabled' : ''}>${percent === 100 ? '全部卖出' : `卖 ${percent}%`}</button>`).join('')}</div>` : '';
  }

  function renderEstimate() {
    if (!V.data) return;
    renderSpot();
    const item = quote();
    const { trader, rules } = V.data;
    const margin = Number(refs.margin.value) || 0;
    const side = V.side === 'long' ? 1 : -1;
    const cost = V.leverage * trader.fee_rate;
    const ratio = side > 0
      ? (V.leverage - 1 + cost) / (V.leverage * (1 - rules.maintenance))
      : (V.leverage + 1 - cost) / (V.leverage * (1 + rules.maintenance));
    const notional = margin * V.leverage;
    const best = Math.min(rules.max_profit_mult, side < 0 ? V.leverage : Infinity) * margin * (1 - trader.cut_rate);
    const rows = [
      ['仓位价值', `${notional} 缘元`],
      ['预计强平价', `${formatPrice(item.price * ratio)}（${formatPercent(ratio - 1)}）`],
      ['最多亏 / 最多赚', `${margin} / 约 ${Math.floor(best)}`],
      ['开平手续费', `约 ${(notional * trader.fee_rate * 2).toFixed(2)}（保证金的 ${(cost * 200).toFixed(1)}%）`],
      ['盈利抽成', `${Math.round(trader.cut_rate * 100)}%`],
    ];
    fillEstimate(refs.estimate, rows);
    refs.submit.textContent = `${V.side === 'long' ? '做多' : '做空'} ${item.name} ${V.leverage}x`;
    refs.submit.className = `mk-submit mk-bg-${V.side === 'long' ? 'up' : 'down'}`;
    refs.submit.disabled = V.submitting;
  }

  function renderTicket() {
    refs.leverages.innerHTML = V.data.rules.leverages.map((value) => `<button type="button" data-leverage="${value}" aria-pressed="${value === V.leverage}">${value}x</button>`).join('');
    for (const button of refs.sides.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button.dataset.side === V.side));
    for (const button of refs.modes.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button.dataset.mode === V.mode));
    refs.spotForm.classList.toggle('hidden', V.mode !== 'spot');
    refs.form.classList.toggle('hidden', V.mode !== 'lever');
    refs.margin.placeholder = `至少 ${V.data.rules.min_margin}`;
    renderEstimate();
  }

  const sideTag = (item) => `<span class="mk-side mk-${item.side === 'long' ? 'up' : 'down'}">${item.side === 'long' ? '多' : '空'} ${item.leverage}x</span>`;

  const symbolLink = (item) => `<button class="link-btn" type="button" data-symbol="${esc(item.symbol)}">${esc(item.name)}</button>`;
  const SPOT_TAG = '<span class="mk-side mk-spot">囤股</span>';

  function holdingsHtml() {
    const { holdings, spot_orders: orders } = V.data;
    const waiting = orders.map((order) => `
      <div class="mk-row">
        <div class="mk-row-main">${symbolLink(order)}${SPOT_TAG}</div>
        <div class="mk-row-detail">${order.action === 'buy' ? `买入 ${order.amount} 缘元` : `卖出 ${order.amount}%`}，等待下一跳成交</div>
      </div>`);
    const rows = holdings.map((item) => `
      <div class="mk-row">
        <div class="mk-row-main">${symbolLink(item)}${SPOT_TAG}<span>成本 ${item.cost}</span></div>
        <div class="mk-row-detail">${item.shares} 股 · 均价 ${formatPrice(item.avg)} · 自动卖出 ${formatPrice(item.cap)}</div>
        <div class="mk-row-net"><strong class="mk-${toneOf(item.net)}">${formatNet(item.net)}<small>${formatPercent(item.net / item.cost, 1)}</small></strong></div>
        <div class="mk-row-actions"><button class="btn small" type="button" data-sell="100" data-sell-symbol="${esc(item.symbol)}"${orders.some((order) => order.symbol === item.symbol) ? ' disabled' : ''}>全部卖出</button></div>
      </div>`);
    return [...waiting, ...rows].join('');
  }

  function positionsHtml() {
    const { holdings, spot_orders: orders, positions } = V.data;
    if (!positions.length && !holdings.length && !orders.length) return '<p class="mk-empty">还没有持仓。可以先囤一点股票，涨了再卖。</p>';
    return holdingsHtml() + positions.map((item) => {
      const pending = item.status === 'pending';
      const net = pending ? '' : `<strong class="mk-${toneOf(item.net)}">${formatNet(item.net)}<small>${formatPercent(item.net / item.margin, 1)}</small></strong>`;
      const detail = pending
        ? '等待下一跳成交'
        : `开仓 ${formatPrice(item.entry)} · 强平 ${formatPrice(item.liq)}${item.tp ? ` · 止盈 ${formatPrice(item.tp)}` : ''}${item.sl ? ` · 止损 ${formatPrice(item.sl)}` : ''}`;
      return `
        <div class="mk-row">
          <div class="mk-row-main">${symbolLink(item)}${sideTag(item)}<span>保证金 ${item.margin}</span></div>
          <div class="mk-row-detail">${detail}</div>
          <div class="mk-row-net">${net}</div>
          <div class="mk-row-actions">
            ${pending ? '' : `<button class="btn small" type="button" data-protect="${item.id}">止盈止损</button>`}
            <button class="btn small" type="button" data-close="${item.id}"${item.closing ? ' disabled' : ''}>${item.closing ? '处理中' : pending ? '撤单' : '平仓'}</button>
          </div>
        </div>`;
    }).join('');
  }

  const reasonOf = (item) => (item.kind === 'spot' && item.reason === 'manual' ? '卖出' : REASON_LABEL[item.reason] || '');

  function historyHtml() {
    if (!V.data.history.length) return '<p class="mk-empty">还没有了结的交易。</p>';
    return V.data.history.map((item) => `
      <div class="mk-row">
        <div class="mk-row-main"><span>${esc(item.name)}</span>${item.kind === 'spot' ? SPOT_TAG : sideTag(item)}<span class="${item.reason === 'liq' ? 'mk-danger' : ''}">${reasonOf(item)}</span></div>
        <div class="mk-row-detail">${formatTime(item.closed_at, 'full')} · ${item.kind === 'spot' ? `成本 ${item.cost} · 卖价 ${formatPrice(item.exit)}` : `保证金 ${item.margin}${item.exit ? ` · ${formatPrice(item.entry)} → ${formatPrice(item.exit)}` : ''}`}</div>
        <div class="mk-row-net"><strong class="mk-${toneOf(item.net)}">${formatNet(item.net)}</strong></div>
      </div>`).join('');
  }

  function feedHtml() {
    if (!V.data.feed.length) return '<p class="mk-empty">市场刚开盘，还没有消息。</p>';
    return V.data.feed.map((item) => `
      <div class="mk-feed"><time>${formatTime(item.t)}</time><span class="mk-feed-tag mk-kind-${esc(item.kind)}">${FEED_LABEL[item.kind] || '消息'}</span><span>${esc(item.text)}</span></div>`).join('');
  }

  function whalesHtml() {
    return `
      <div class="mk-row">
        <div class="mk-row-main"><span>量化集团 · 十步之外</span></div>
        <div class="mk-row-detail">站在所有散户的对面，赚手续费、抽成和爆仓的钱</div>
        <div class="mk-row-net"><strong class="mk-${toneOf(V.data.pool.harvested)}">${formatNet(V.data.pool.harvested)}</strong></div>
      </div>${V.data.npcs.map((npc) => {
    const position = npc.position;
    const name = position && V.data.symbols.find((item) => item.code === position.symbol)?.name;
    return `
      <div class="mk-row">
        <div class="mk-row-main"><span>${esc(npc.name)}</span>${position ? sideTag({ side: position.side > 0 ? 'long' : 'short', leverage: position.leverage }) : ''}</div>
        <div class="mk-row-detail">${esc(npc.note)}${position ? ` · 持有 ${esc(name)}，浮动 ${formatNet(position.pnl)}` : ' · 空仓观望'}</div>
        <div class="mk-row-net"><strong class="mk-${toneOf(npc.realized)}">${formatNet(npc.realized)}</strong></div>
      </div>`;
  }).join('')}`;
  }

  function rankHtml() {
    if (!V.rank) return '<p class="mk-empty">正在载入榜单。</p>';
    const list = (title, rows) => `<div class="mk-rank"><h3>${title}</h3>${rows.length ? `<ol>${rows.map((row) => `<li class="${row.me ? 'me' : ''}"><span>${esc(row.label)}${row.me ? '（我）' : ''}</span><b class="mk-${toneOf(row.pnl)}">${formatNet(row.pnl)}</b></li>`).join('')}</ol>` : '<p class="mk-empty">本周暂无</p>'}</div>`;
    const me = V.rank.me ? `我本周 ${V.rank.me.trades} 笔，净盈亏 ${formatNet(V.rank.me.pnl)}` : '我本周还没有交易';
    return `<p class="mk-rank-note">${me}。每周一重置，只排名，不发奖励。</p><div class="mk-ranks">${list('本周赌神', V.rank.top)}${list('本周韭菜', V.rank.bottom)}</div>`;
  }

  function renderPanel() {
    for (const button of refs.tabs.querySelectorAll('button')) {
      const active = button.dataset.tab === V.tab;
      button.setAttribute('aria-selected', String(active));
      if (button.dataset.tab === 'positions') button.textContent = `持仓 ${V.data.positions.length + V.data.holdings.length}`;
    }
    const views = { positions: positionsHtml, history: historyHtml, feed: feedHtml, whales: whalesHtml, rank: rankHtml };
    refs.panel.innerHTML = views[V.tab]();
  }

  function render() {
    renderQuote();
    renderChart();
    renderWatch();
    renderEstimate();
    // 按住鼠标或手指时不重建按钮，否则点击会落空。
    if (V.holding) return;
    renderSymbols();
    renderPanel();
  }

  // ---------- 数据 ----------

  function mergeBars(snapshot) {
    if (!snapshot.after || !V.bars.length) {
      V.bars = snapshot.bars;
      return;
    }
    const from = snapshot.bars.length ? snapshot.bars[0][0] : Infinity;
    V.bars = V.bars.filter((bar) => bar[0] < from).concat(snapshot.bars).slice(-MAX_BARS);
  }

  /** 对比历史记录，发现刚了结的交易就提示；首次载入只记录不提示。 */
  function announceClosed(history) {
    const fresh = V.seen ? history.filter((item) => !V.seen.has(item.key)) : [];
    V.seen = new Set(history.map((item) => item.key));
    for (const item of fresh.reverse()) {
      if (item.reason === 'cancel') showToast('已撤单，保证金全额退回。');
      else if (item.reason === 'liq') {
        showToast(`${item.name} ${item.leverage}x 爆仓，亏损 ${Math.abs(item.net).toFixed(2)} 缘元`, 'error');
        refs.flash.classList.remove('on');
        void refs.flash.offsetWidth;
        refs.flash.classList.add('on');
      } else showToast(`${item.name} ${reasonOf(item)} ${formatNet(item.net)} 缘元`, item.net >= 0 ? 'success' : 'error');
    }
  }

  async function load(full = false) {
    const token = ++V.token;
    const after = !full && V.bars.length > 1 ? V.bars[V.bars.length - 2][0] : 0;
    try {
      const snapshot = await api('market_snapshot', { symbol: V.symbol, tf: V.tf, after });
      if (token !== V.token || !V.active) return;
      const first = !V.data;
      const splitting = V.data && snapshot.feed.some((item) => item.kind === 'split' && item.symbol === V.symbol && item.id > V.data.feed[0]?.id);
      V.data = snapshot;
      if (splitting) V.bars = [];
      mergeBars(snapshot);
      announceClosed(snapshot.history);
      onBalance(snapshot.balance);
      if (first) renderTicket();
      render();
      if (first) revealSymbol();
      if (splitting) load(true);
    } catch (error) {
      if (token !== V.token || !V.active) return;
      if (error.status === 401) onAuthError(error);
      else if (!V.data || error.status === 503) refs.readout.textContent = error.message;
    }
  }

  async function loadRank() {
    try {
      V.rank = await api('market_rank', {});
      if (V.active && V.tab === 'rank') renderPanel();
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  function schedule() {
    clearTimeout(V.timer);
    if (!V.active) return;
    V.timer = setTimeout(async () => {
      if (!document.hidden) await load();
      schedule();
    }, POLL_MS);
  }

  /** 窄屏时标的列表横向滚动，把当前标的滚到可见处。 */
  function revealSymbol() {
    const active = refs.symbols.querySelector('.active');
    if (active && refs.symbols.scrollWidth > refs.symbols.clientWidth) {
      refs.symbols.scrollLeft = active.offsetLeft - refs.symbols.offsetLeft - refs.symbols.clientWidth / 2 + active.offsetWidth / 2;
    }
  }

  function selectSeries(patch) {
    Object.assign(V, patch);
    V.bars = [];
    chart.reset(V.tf);
    for (const button of refs.frames.querySelectorAll('[data-tf]')) button.setAttribute('aria-pressed', String(Number(button.dataset.tf) === V.tf));
    if (V.data) {
      renderSymbols();
      if (patch.symbol) revealSymbol();
      renderQuote();
      renderEstimate();
    }
    load(true);
  }

  // ---------- 操作 ----------

  /** 下单共用流程：防重复点击、更新余额、切到持仓页。成功返回 true。 */
  async function placeOrder(path, body) {
    if (V.submitting || !V.data) return false;
    V.submitting = true;
    renderEstimate();
    try {
      const result = await api(path, { symbol: V.symbol, ...body, request_id: requestId() });
      onBalance(result.balance);
      V.tab = 'positions';
      showToast('已下单，按下一跳价格成交。', 'success');
      await load();
      return true;
    } catch (error) {
      if (error.status === 401) onAuthError(error);
      else showToast(error.message, 'error');
      return false;
    } finally {
      V.submitting = false;
      renderEstimate();
    }
  }

  function submitSpot(event) {
    event.preventDefault();
    placeOrder('market_spot', { action: 'buy', amount: Number(refs.amount.value) });
  }

  async function submitOrder(event) {
    event.preventDefault();
    const done = await placeOrder('market_open', {
      side: V.side,
      margin: Number(refs.margin.value),
      leverage: V.leverage,
      tp: refs.tp.value || null,
      sl: refs.sl.value || null,
    });
    if (!done) return;
    refs.tp.value = '';
    refs.sl.value = '';
  }

  async function closeOrder(id) {
    try {
      await api('market_close', { position_id: id });
      await load();
    } catch (error) {
      if (error.status === 401) onAuthError(error);
      else showToast(error.message, 'error');
    }
  }

  function openProtect(id) {
    const item = V.data.positions.find((position) => position.id === id);
    if (!item) return;
    openModal('止盈止损', `<form id="marketProtect" class="auth-form" novalidate>
      <p class="modal-note">${esc(item.name)} ${item.side === 'long' ? '做多' : '做空'} ${item.leverage}x，开仓价 ${formatPrice(item.entry)}。触价后按当时价格成交，留空表示不设置。</p>
      <label for="protectTp">止盈价</label>
      <input id="protectTp" type="number" inputmode="decimal" step="any" min="0" value="${item.tp ?? ''}">
      <label for="protectSl">止损价</label>
      <input id="protectSl" type="number" inputmode="decimal" step="any" min="0" value="${item.sl ?? ''}">
      <div class="modal-actions"><button class="btn primary" type="submit">保存</button></div>
    </form>`);
    $('#marketProtect').addEventListener('submit', async (event) => {
      event.preventDefault();
      try {
        await api('market_protect', { position_id: id, tp: $('#protectTp').value || null, sl: $('#protectSl').value || null });
        closeModal();
        showToast('止盈止损已更新。', 'success');
        load();
      } catch (error) {
        showToast(error.message, 'error');
      }
    });
  }

  function openRules() {
    if (!V.data) return;
    const { rules } = V.data;
    openModal('股市规则', `
      <p class="modal-note">这是用缘元玩的模拟市场，和真实行情无关。<b>长期玩下去平均是亏的</b>，请当成娱乐。</p>
      <ul class="mk-rules">
        <li>价格每 ${rules.tick_sec} 秒跳一次，单跳最多 0.5%。涨跌方向是随机的，系统不会针对任何玩家的持仓改价格；有人爆仓时，波动会短暂放大。</li>
        <li><b>囤股</b>：低买高卖，没有杠杆，不会爆仓，也没有持仓费。涨到成本的 ${rules.spot_cap_mult} 倍会自动卖出。拿得越久波动越大，不代表越容易赚。</li>
        <li><b>杠杆</b>：可做多做空。最多亏完保证金，最多赚保证金的 ${rules.max_profit_mult} 倍；强平后剩余的钱会退回，仓位每小时另收 0.02% 持仓费。</li>
        <li>买卖和平仓都按下一跳价格成交。</li>
        <li>诱多、诱空只决定涨跌空间和快慢：诱多多半小涨收场，少数时候急速砸盘。散户越是一边倒做多，越容易遇到诱多，做空则容易遇到诱空，幅度也更大。结束后才会公布复盘。</li>
        <li>财报夜每天 12:30 和 20:30 各 20 分钟，全场波动放大，方向仍然随机。</li>
        <li>累计净赚越多，量化集团盯得越紧，手续费和抽成越高；亏回去就会降级。杠杆按开仓时的等级算，囤股按买卖当时的等级算。</li>
        <li>量化集团每周一结算收割款，多出来的 80% 销毁，20% 补贴每日签到。</li>
        <li>大户、多空比和快讯只反映已经发生的行情，不是内幕消息。</li>
      </ul>
      <div class="mk-table-wrap"><table class="mk-table"><thead><tr><th>盯盘等级</th><th>累计净赚</th><th>囤股手续费/边</th><th>杠杆手续费/边</th><th>盈利抽成</th></tr></thead><tbody>${rules.levels.map((item) => `<tr><td>Lv.${item.level} ${esc(item.name)}</td><td>${item.min === null ? '—' : `≥ ${item.min}`}</td><td>${(rules.spot_fee * item.fee * 100).toFixed(2)}%</td><td>${(rules.base_fee * item.fee * 100).toFixed(2)}%</td><td>${Math.round(item.cut * 100)}%</td></tr>`).join('')}</tbody></table></div>`);
  }

  // ---------- 事件 ----------

  refs.root.addEventListener('pointerdown', () => { V.holding = true; });
  for (const name of ['pointerup', 'pointercancel']) {
    window.addEventListener(name, () => { setTimeout(() => { V.holding = false; }, 0); });
  }
  refs.root.addEventListener('click', (event) => {
    const button = event.target.closest?.('button');
    if (!button || !V.data) return;
    const { symbol, tf, mode, side, leverage, share, tab, close, protect, sell, sellSymbol, zoom } = button.dataset;
    if (symbol) selectSeries({ symbol });
    else if (tf) selectSeries({ tf: Number(tf) });
    else if (zoom) chart.zoom(zoom === 'in' ? 1 / 1.3 : 1.3);
    else if (mode) {
      V.mode = mode;
      renderTicket();
    } else if (sell) {
      button.disabled = true;
      placeOrder('market_spot', { action: 'sell', symbol: sellSymbol, percent: Number(sell) });
    } else if (side) {
      V.side = side;
      renderTicket();
    } else if (leverage) {
      V.leverage = Number(leverage);
      renderTicket();
    } else if (share) {
      const { rules, balance } = V.data;
      const spot = V.mode === 'spot';
      const mult = Math.min(rules.max_profit_mult, V.side === 'short' ? V.leverage : Infinity);
      const room = spot ? rules.spot_room : Math.floor(rules.lever_room / mult);
      (spot ? refs.amount : refs.margin).value = String(Math.max(0, Math.min(room, Math.floor(balance * Number(share)))));
      renderEstimate();
    } else if (tab) {
      V.tab = tab;
      renderPanel();
      if (tab === 'rank') loadRank();
    } else if (close) {
      button.disabled = true;
      closeOrder(Number(close));
    } else if (protect) openProtect(Number(protect));
  });
  refs.margin.addEventListener('input', renderEstimate);
  refs.amount.addEventListener('input', renderEstimate);
  refs.form.addEventListener('submit', submitOrder);
  refs.spotForm.addEventListener('submit', submitSpot);
  refs.rules.addEventListener('click', openRules);
  document.addEventListener('visibilitychange', () => {
    if (V.active && !document.hidden) load();
  });

  refs.frames.insertAdjacentHTML('afterbegin', Object.entries(TF_LABEL)
    .map(([tf, label]) => `<button type="button" data-tf="${tf}" aria-pressed="${Number(tf) === V.tf}">${label}</button>`).join(''));

  return {
    show() {
      if (V.active) return;
      V.active = true;
      load(true);
      schedule();
    },
    hide() {
      V.active = false;
      V.token += 1;
      clearTimeout(V.timer);
    },
    /** 换账号时清空上一个存档的数据。 */
    reset() {
      this.hide();
      Object.assign(V, { data: null, bars: [], rank: null, seen: null, tab: 'positions' });
    },
    /** 主题切换后重画，画布颜色取自 CSS 变量。 */
    redraw: chart.draw,
  };
}
