/**
 * 农庄页：田地、牧场、鱼塘、客栈、仓房、好友。
 *
 * 规则和数值都在服务器（app/farm-engine.js），这里只显示和发动作。倒计时按服务器时间在本地走，
 * 到点后再同步一次。画面按格更新：内容没变的格子不动，动画和焦点不会被打断。
 */
import { avatarHtml } from './avatar.js?v=20261227-51';
import { copyText } from './copy.js?v=20261227-51';
import { SCENE, SPROUTS, art, icon, pool, yard } from './farm-art.js?v=20261227-51';

const $ = (selector) => document.querySelector(selector);
const TABS = [['field', '田地'], ['ranch', '牧场'], ['pond', '鱼塘'], ['inn', '客栈'], ['store', '仓房'], ['social', '好友']];
const SEED_KEY = 'ark-farm-seed';
const FEATURE = { field: ['farm', 'farmXp', '农场'], ranch: ['ranch', 'ranchXp', '牧场'], pond: ['pond', 'pondXp', '鱼塘'] };
const KIND = { crop: '农产', ranch: '牧产', fish: '水产' };

const find = (list, id) => list.find((item) => item.id === id);
const amountText = (value) => String(Math.round(value * 100) / 100);
const waitText = (ms) => {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return seconds < 60 ? `${seconds} 秒` : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
};
const levelOf = (xp, steps) => steps.filter((need) => xp >= need).length;

export function createFarmView({ api, esc, showToast, openModal, closeModal, onBalance, onAuthError }) {
  const root = $('#view-farm');
  const refs = { tabs: $('#farmTabs'), status: $('#farmStatus'), stage: $('#farmStage'), tools: $('#farmTools'), today: $('#farmToday') };
  let active = false;
  let token = 0;
  let clock = null;
  let syncing = false;
  let queue = Promise.resolve();
  let queued = 0;
  let revision = 0;
  let pressing = 0;
  const inFlight = new Set();
  const changedAt = new Map();
  let catalog = null;
  let data = null;
  let lag = 0;
  let syncAt = 0;
  let tab = 'field';
  let picked = -1;
  let social = null;
  let visit = null;
  let seed = localStorage.getItem(SEED_KEY) || 'nuomi';

  const now = () => Date.now() + lag;
  const name = (id) => esc(catalog.PRODUCTS[id].name);
  const stock = (id) => Number(data.farm.inventory[id]) || 0;
  const plotState = (plot) => (!plot.crop ? 'empty' : plot.issue ? 'issue' : now() >= plot.readyAt ? 'ripe' : 'growing');
  /**
   * 到点的变化先在本地推进，规则和服务器的 advance() 一样，不等同步。
   * 这样各处看到的都是同一个状态；服务器的钟只会比这里快，动作发过去不会被判“还没到”。
   */
  function settle() {
    const { plots, pens, ponds } = data.farm;
    const time = now();
    for (const plot of plots) {
      if (plot.crop && plot.pending && time >= plot.issueAt) Object.assign(plot, { issue: plot.pending, stoppedAt: plot.issueAt, pending: null, issueAt: 0 });
    }
    for (const pen of pens) if (pen.state === 'producing' && time >= pen.readyAt) pen.state = 'ready';
    for (const pond of ponds) if (pond.state === 'growing' && time >= pond.readyAt) pond.state = 'ready';
    if (picked >= 0 && plotState(plots[picked] || {}) !== 'growing') picked = -1;
  }
  const level = (key) => levelOf(data.farm[FEATURE[key][1]], catalog.LEVELS[FEATURE[key][0]]);

  // ---------- 按格更新 ----------

  /** 把 [{ key, html }] 同步到容器：同 key 且内容没变的元素原样保留。 */
  function patch(box, items) {
    const old = new Map([...box.children].map((element) => [element.dataset.key, element]));
    items.forEach(({ key, html }, index) => {
      let element = old.get(key);
      old.delete(key);
      if (!element || element.source !== html) {
        const holder = document.createElement('template');
        holder.innerHTML = html.trim();
        const next = holder.content.firstElementChild;
        next.dataset.key = key;
        next.source = html;
        const focused = element?.contains(document.activeElement);
        element?.replaceWith(next);
        element = next;
        if (focused) (next.matches('button') ? next : next.querySelector('button:not(:disabled)'))?.focus({ preventScroll: true });
      }
      if (box.children[index] !== element) box.insertBefore(element, box.children[index] || null);
    });
    for (const element of old.values()) element.remove();
  }

  /** 倒计时：data-until 是结束时刻，data-span 是总时长；进度写到 --done。 */
  function paintTimers() {
    for (const element of root.querySelectorAll('[data-until]')) {
      const left = Math.max(0, Number(element.dataset.until) - now());
      const span = Number(element.dataset.span) || 1;
      element.style.setProperty('--done', Math.min(1, 1 - left / span).toFixed(3));
      const label = element.querySelector('[data-left]');
      const text = waitText(left);
      if (label && label.textContent !== text) label.textContent = text;
    }
  }
  const timer = (until, span) => `data-until="${until}" data-span="${span}"`;
  /** 和按钮一样大的进度条，倒计时写在中间；时间由外层卡片的 timer 给。 */
  const progress = (text) => `<div class="fm-prog"><span>${text}</span></div>`;
  /** 一行指标：名称、进度条、百分比，右侧可以带一个小操作。 */
  const gauge = (label, value, action = '') => `<div class="fm-gauge${value < 60 ? ' low' : ''}"><span>${label}</span>${bar(value / 100)}<b>${value}%</b>${action}</div>`;
  const bar = (part) => `<i class="fm-bar" style="--done:${Math.min(1, Math.max(0, part)).toFixed(3)}"></i>`;

  // ---------- 田地 ----------

  function soil(plot, index, visiting) {
    const state = plotState(plot);
    const crop = plot.crop && find(catalog.CROPS, plot.crop);
    const visitors = visiting ? plot.visitors : plot.visitors.length;
    const hint = visiting
      ? { empty: '空地', issue: '等主人照料', growing: '还没成熟', ripe: plot.taken ? '已经摘过' : '点一下摘走一点' }[state]
      : { empty: '点一下播种', issue: `点一下处理${plot.issue}`, growing: '点一下查看', ripe: '点一下收获' }[state];
    const grown = !crop ? '' : state === 'ripe' ? `<span class="fm-ripe">${art(crop.id).repeat(3)}</span>` : SPROUTS;
    const badge = {
      empty: visiting ? '' : '<em class="fm-sow">播种</em>',
      issue: `<em class="fm-badge issue">${icon(plot.issue)}${plot.issue}</em>`,
      growing: '<em class="fm-time" data-left></em>',
      ripe: plot.taken ? '<em class="fm-badge">摘过了</em>' : `<em class="fm-badge ripe">${visiting ? '摘一点' : '可收'}</em>`,
    }[state];
    const done = state === 'issue' ? ` style="--done:${(1 - (plot.readyAt - plot.stoppedAt) / crop.growMs).toFixed(2)}"` : '';
    return `<button class="fm-plot ${state}${!visiting && picked === index ? ' picked' : ''}${!visiting && inFlight.has(`plot${index}`) ? ' sending' : ''}" type="button" data-plot="${index}"
      aria-label="${index + 1} 号田，${crop ? `${name(crop.id)}，` : ''}${hint}"${done}${state === 'growing' ? ` ${timer(plot.readyAt, crop.growMs)}` : ''}>
      <span class="fm-crop">${grown}</span>${badge}
      ${visitors ? `<small class="fm-guests">${visitors} 位来过</small>` : ''}
    </button>`;
  }

  function fieldItems(plots, visiting = false) {
    const items = plots.map((plot, index) => ({ key: `plot${index}`, html: soil(plot, index, visiting) }));
    const { maxPlots, initialPlots, plotPrices } = catalog.CONFIG;
    if (!visiting && plots.length < maxPlots) {
      const price = plotPrices[plots.length - initialPlots];
      items.push({ key: 'expand', html: `<button class="fm-plot wild" type="button" data-expand aria-label="开垦新田，${price} 缘元"><em class="fm-sign">开垦<b>${price}</b></em></button>` });
    }
    return items;
  }

  const fieldBox = () => `<div class="fm-land">${SCENE}<div class="fm-field"></div></div>`;

  function renderField() {
    const { plots } = data.farm;
    // 上次选的种子可能是别的账号留下的，这个等级还种不了。
    if (find(catalog.CROPS, seed)?.level > levelOf(data.farm.farmXp, catalog.LEVELS.farm)) seed = 'nuomi';
    patch(refs.stage, [{ key: 'land', html: fieldBox() }]);
    patch(refs.stage.querySelector('.fm-field'), fieldItems(plots));

    const count = (state) => plots.filter((plot) => plotState(plot) === state).length;
    const crop = find(catalog.CROPS, seed);
    const plot = plots[picked];
    const info = plot && plotState(plot) === 'growing' ? find(catalog.CROPS, plot.crop) : null;
    patch(refs.tools, [
      ...(info ? [{
        key: 'plot',
        html: `<div class="fm-picked" ${timer(plot.readyAt, info.growMs)}><span>${picked + 1} 号田 · ${name(info.id)}</span><b data-left></b>${plot.blessingPct ? `<small>祈福 +${plot.blessingPct}%</small>` : ''}
          <button class="btn small" type="button" data-act="fertilize" data-index="${picked}">${icon('fert')}施肥催熟 ${catalog.CONFIG.fertilizerCost}</button></div>`,
      }] : []),
      {
        key: 'batch',
        html: `<div class="fm-actions">
          <button class="btn primary" type="button" data-act="harvest_all"${count('ripe') ? '' : ' disabled'}>全部收获${count('ripe') ? ` ${count('ripe')}` : ''}</button>
          <button class="btn" type="button" data-act="care_all"${count('issue') ? '' : ' disabled'}>全部照料${count('issue') ? ` ${count('issue')}` : ''}</button>
          <button class="btn" type="button" data-act="plant_all" data-seed="${seed}"${count('empty') ? '' : ' disabled'}>全部播种${count('empty') ? ` ${count('empty')}` : ''}</button></div>`,
      },
      {
        key: 'seeds',
        html: `<div class="fm-seeds" role="group" aria-label="选择种子">${catalog.CROPS.map((item) => {
          const locked = item.level > level('field');
          return `<button type="button" data-seed-pick="${item.id}" aria-pressed="${item === crop}"${locked ? ' disabled' : ''}>
            ${art(item.id)}<b>${name(item.id)}</b><small>${locked ? `Lv.${item.level} 解锁` : `${item.cost} 缘元 · ${item.growMs / 1000} 秒`}</small></button>`;
        }).join('')}</div>`,
      },
    ]);
  }

  // ---------- 牧场 ----------

  function penCard(pen, index) {
    const animal = pen.animalId && find(catalog.ANIMALS, pen.animalId);
    if (!animal) {
      return `<article class="fm-card pen vacant"><div class="fm-yard">${yard({ vacant: true })}</div>
        <div class="fm-body"><h3>${index + 1} 号栏</h3><p>喂玉米就有产出</p><button class="btn primary" type="button" data-choose="animal" data-index="${index}">挑一只</button></div></article>`;
    }
    const ready = pen.state === 'ready';
    const act = ready ? `<button class="btn primary" type="button" data-act="collect_pen" data-index="${index}">收${name(animal.product)}</button>`
      : pen.state === 'hungry' ? (stock('corn') < animal.feed
        ? '<button class="btn" type="button" data-sow-corn>缺玉米，去种</button>'
        : `<button class="btn" type="button" data-act="feed_pen" data-index="${index}">喂玉米 ${animal.feed}</button>`)
        : progress('还要 <b data-left></b>');
    const clean = pen.clean < 100 ? `<button class="link-btn" type="button" data-act="clean_pen" data-index="${index}">清扫</button>` : '';
    return `<article class="fm-card pen ${ready ? 'ready' : pen.state}"${pen.state === 'producing' ? ` ${timer(pen.readyAt, animal.cycleMs)}` : ''}>
      <div class="fm-yard${pen.clean < 60 ? ' dirty' : ''}">${yard({ corn: pen.state === 'producing' })}${art(animal.id, 'fm-animal')}${ready ? `<span class="fm-drop">${art(animal.product)}</span>` : ''}${pen.clean < 60 ? '<em class="fm-say">脏了，会少收 1 份</em>' : pen.state === 'hungry' ? '<em class="fm-say">饿了</em>' : ''}</div>
      <div class="fm-body"><h3>${esc(animal.name)}<button class="link-btn" type="button" data-release="${index}" aria-label="放走${esc(animal.name)}">放走</button></h3>
      ${gauge('洁净', pen.clean, clean)}${act}</div></article>`;
  }

  function renderRanch() {
    const { pens } = data.farm;
    patch(refs.stage, [{ key: 'pens', html: '<div class="fm-cards pens"></div>' }]);
    patch(refs.stage.firstElementChild, pens.map((pen, index) => ({ key: `pen${index}`, html: penCard(pen, index) })));
    const ready = pens.filter((pen) => pen.state === 'ready').length;
    patch(refs.tools, [{
      key: 'batch',
      html: `<div class="fm-actions">
        <button class="btn primary" type="button" data-act="collect_all_pens"${ready ? '' : ' disabled'}>全部收取${ready ? ` ${ready}` : ''}</button>
        <button class="btn" type="button" data-act="clean_all_pens"${pens.some((pen) => pen.animalId && pen.clean < 100) ? '' : ' disabled'}>全部清扫</button></div>`,
    }]);
  }

  // ---------- 鱼塘 ----------

  function pondCard(pond, index) {
    const species = pond.speciesId && find(catalog.SPECIES, pond.speciesId);
    if (!species) {
      return `<article class="fm-card pond vacant"><div class="fm-water">${pool({ empty: true })}</div>
        <div class="fm-body"><h3>${index + 1} 号塘</h3><p>空着，投些鱼苗吧</p><button class="btn primary" type="button" data-choose="species" data-index="${index}">投鱼苗</button></div></article>`;
    }
    const ready = pond.state === 'ready';
    const { feedPondCost, oxygenCost } = catalog.CONFIG;
    // 和服务器起网时的算法一致：水质好多一份鳞肉，差了少一份。
    const haul = Object.entries(species.yield).map(([id, base]) => {
      const count = id !== 'scale' ? base : pond.quality < 60 ? Math.max(1, base - 1) : pond.quality >= 90 ? base + 1 : base;
      return `${name(id)} ×${count}`;
    }).join(' ');
    const air = pond.quality < 96 ? `<button class="link-btn" type="button" data-act="oxygenate_pond" data-index="${index}">增氧 ${oxygenCost}</button>` : '';
    return `<article class="fm-card pond ${ready ? 'ready' : 'growing'}"${ready ? '' : ` ${timer(pond.readyAt, species.growMs)}`}>
      <div class="fm-water${pond.quality < 60 ? ' murky' : ''}">${pool()}${art(species.id, 'fm-fish')}${art(species.id, 'fm-fish two')}${pond.quality < 60 ? '<em class="fm-say">水浑了</em>' : ''}</div>
      <div class="fm-body"><h3>${esc(species.name)}<small>${haul}</small></h3>
      ${gauge('水质', pond.quality, air)}
      ${ready ? `<button class="btn primary" type="button" data-act="harvest_pond" data-index="${index}">起网</button>`
    : `<div class="fm-row">${progress('还要 <b data-left></b>')}${pond.fed ? '' : `<button class="btn" type="button" data-act="feed_pond" data-index="${index}">撒食 ${feedPondCost}</button>`}</div>`}</div></article>`;
  }

  function renderPond() {
    const { ponds } = data.farm;
    patch(refs.stage, [{ key: 'ponds', html: '<div class="fm-cards ponds"></div>' }]);
    patch(refs.stage.firstElementChild, ponds.map((pond, index) => ({ key: `pond${index}`, html: pondCard(pond, index) })));
    const ready = ponds.filter((pond) => pond.state === 'ready').length;
    patch(refs.tools, [{ key: 'batch', html: `<div class="fm-actions"><button class="btn primary" type="button" data-act="harvest_all_ponds"${ready ? '' : ' disabled'}>全部起网${ready ? ` ${ready}` : ''}</button></div>` }]);
  }

  // ---------- 客栈 ----------

  function guestCard(order, index) {
    const dish = find(catalog.DISHES, order.dishId);
    const guest = find(catalog.CUSTOMERS, order.customerId);
    if (order.phase === 'leaving') return '<article class="fm-card guest away"><div class="fm-seat"></div><div class="fm-body"><p>下一位客人在路上</p></div></article>';
    if (order.phase === 'eating') {
      return `<article class="fm-card guest eating" ${timer(order.eatEnd, catalog.CONFIG.eatMs)}><div class="fm-seat">${art(guest.id)}<span class="fm-dish">${art(dish.id)}</span></div>
        <div class="fm-body"><h3>${esc(guest.name)}</h3><p>${esc(dish.name)}真好吃</p>${progress(`付了 ${order.reward} 缘元`)}</div></article>`;
    }
    const need = Object.entries(dish.need);
    const lacking = need.some(([id, count]) => stock(id) < count);
    return `<article class="fm-card guest" ${timer(order.patienceEnd, order.patienceMs)}><div class="fm-seat">${art(guest.id)}<span class="fm-dish">${art(dish.id)}</span></div>
      <div class="fm-body"><h3>${esc(guest.name)}<small>想吃${esc(dish.name)}</small><button class="link-btn" type="button" data-act="dismiss_order" data-index="${index}">婉拒</button></h3>
      <ul class="fm-need">${need.map(([id, count]) => `<li class="${stock(id) < count ? 'lack' : ''}">${art(id)}${name(id)} ${amountText(Math.min(stock(id), 99))}/${count}</li>`).join('')}</ul>
      <div class="fm-patience"><i class="fm-bar"></i><span data-left></span></div>
      ${lacking ? `<button class="btn" type="button" data-act="serve_order" data-index="${index}">花 ${Math.round(dish.price * 1.2) * 2} 临时采买</button>`
    : `<button class="btn primary" type="button" data-act="serve_order" data-index="${index}">上菜，收 ${dish.price} 起</button>`}</div></article>`;
  }

  function renderInn() {
    patch(refs.stage, [{ key: 'guests', html: '<div class="fm-cards guests"></div>' }]);
    patch(refs.stage.firstElementChild, data.farm.orders.map((order, index) => ({ key: `guest${index}`, html: guestCard(order, index) })));
    patch(refs.tools, [{ key: 'note', html: '<p class="fm-tip">客人只点现在做得出来的菜，用自家食材赚得更多。</p>' }]);
  }

  // ---------- 仓房 ----------

  function renderStore() {
    const goods = Object.entries(catalog.PRODUCTS).filter(([id]) => stock(id) > 0);
    patch(refs.stage, [{ key: 'goods', html: '<div class="fm-goods"></div>' }]);
    patch(refs.stage.firstElementChild, goods.length ? goods.map(([id, product]) => ({
      key: id,
      html: `<article class="fm-good">${art(id)}<div><h3>${name(id)}</h3><p>${KIND[product.kind]} · 单价 ${product.sell}</p></div><b>${amountText(stock(id))}</b>
        <button class="btn small" type="button" data-act="sell_product" data-product="${id}"${stock(id) < 1 ? ' disabled' : ''}>卖 1</button>
        <button class="btn small" type="button" data-act="sell_product" data-product="${id}" data-all="1"${stock(id) < 1 ? ' disabled' : ''}>全卖</button></article>`,
    })) : [{ key: 'none', html: '<p class="fm-tip">仓房是空的，先去田里收一茬。</p>' }]);
    const total = goods.reduce((sum, [id, product]) => sum + Math.floor(stock(id)) * product.sell, 0);
    patch(refs.tools, [{ key: 'note', html: `<p class="fm-tip">全部卖掉值 ${total} 缘元。做成菜在客栈卖，比直接卖食材赚得多。</p>` }]);
  }

  // ---------- 好友 ----------

  const friendRow = (friend, action) => `<li>${avatarHtml(friend)}<span class="fm-who">${esc(friend.label)}<small>${esc(friend.id)}</small></span>${action}</li>`;

  function renderSocial() {
    if (visit) {
      patch(refs.stage, [{ key: 'land', html: fieldBox() }]);
      patch(refs.stage.querySelector('.fm-field'), fieldItems(visit.plots, true));
      patch(refs.tools, [{ key: 'visit', html: `<div class="fm-actions"><button class="btn" type="button" data-visit-back>回自己的农庄</button><span class="fm-note">${avatarHtml(visit)}${esc(visit.label)} · 农场 Lv.${levelOf(visit.farmXp, catalog.LEVELS.farm)}</span></div>` }]);
      return;
    }
    if (!social) {
      patch(refs.stage, [{ key: 'wait', html: '<p class="fm-tip">正在载入</p>' }]);
      patch(refs.tools, []);
      return;
    }
    const { friends, waiting, followers, inbox } = social;
    const section = (title, rows) => (rows.length ? `<h3>${title}</h3><ul class="fm-list">${rows.join('')}</ul>` : '');
    patch(refs.stage, [{
      key: 'social',
      html: `<div class="fm-social">
        <div class="fm-me"><span>我的农庄号</span><b>${esc(social.player)}</b><button class="btn small" type="button" data-copy-id>复制</button></div>
        <form class="fm-follow"><input name="player" type="text" maxlength="40" autocomplete="off" autocapitalize="characters" placeholder="输入好友的农庄号" aria-label="好友的农庄号"><button class="btn primary" type="submit">关注</button></form>
        ${friends.length + waiting.length + followers.length ? '' : '<p class="fm-tip">互相关注后就能串门。好友来摘走一点，你的下一茬会多收同样的比例。</p>'}
        ${section('好友', friends.map((friend) => friendRow(friend, `<button class="btn small primary" type="button" data-visit="${esc(friend.id)}">串门</button><button class="btn small ghost" type="button" data-follow="${esc(friend.id)}">取消关注</button>`)))}
        ${section('关注了我', followers.map((friend) => friendRow(friend, `<button class="btn small primary" type="button" data-follow="${esc(friend.id)}" data-on="1">回关</button>`)))}
        ${section('等对方回关', waiting.map((friend) => friendRow(friend, `<button class="btn small ghost" type="button" data-follow="${esc(friend.id)}">取消关注</button>`)))}
        ${section('来访记录', inbox.slice(0, 20).map((mail) => `<li class="${mail.read ? '' : 'new'}"><span>${esc(mail.fromLabel)} 摘走 ${mail.fieldNo} 号田的${name(mail.crop)} ×${amountText(mail.amount)}<small>${new Date(mail.at).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })} · 下一茬 +${mail.pct}%</small></span></li>`))}
      </div>`,
    }]);
    patch(refs.tools, []);
  }

  // ---------- 状态栏与今日 ----------

  function renderFrame() {
    const { farm } = data;
    const busyTabs = {
      field: farm.plots.some((plot) => ['ripe', 'issue'].includes(plotState(plot))),
      ranch: farm.pens.some((pen) => pen.state === 'ready'),
      pond: farm.ponds.some((pond) => pond.state === 'ready'),
      social: data.unread > 0,
    };
    patch(refs.tabs, TABS.map(([key, label]) => ({
      key,
      html: `<button type="button" role="tab" data-farm-tab="${key}" aria-selected="${key === tab}">${label}${busyTabs[key] ? '<i aria-label="有事可做"></i>' : ''}</button>`,
    })));

    let rank;
    if (tab === 'inn') {
      const index = levelOf(farm.innRep, catalog.RATINGS.map((rating) => rating.need)) - 1;
      const next = catalog.RATINGS[index + 1];
      const { need, name: title } = catalog.RATINGS[index];
      rank = `<b>${esc(title)}</b><small>口碑 ${farm.innRep}${next ? ` / ${next.need}` : ''} · 接待 ${farm.served} 位</small>${bar(next ? (farm.innRep - need) / (next.need - need) : 1)}`;
    } else {
      const key = FEATURE[tab] ? tab : 'field';
      const [group, xpKey, label] = FEATURE[key];
      const steps = catalog.LEVELS[group];
      const at = level(key);
      const next = steps[at];
      rank = `<b>${label} Lv.${at}</b><small>${key === 'ranch' ? `玉米 ${amountText(stock('corn'))} · ` : ''}${next ? `经验 ${farm[xpKey]} / ${next}` : '已满级'}</small>${bar(next ? (farm[xpKey] - steps[at - 1]) / (next - steps[at - 1]) : 1)}`;
    }
    patch(refs.status, [{ key: 'rank', html: `<div class="fm-rank">${rank}</div>` }]);

    const { dailyIncome, dailyReward } = catalog.CONFIG;
    const tasks = catalog.TASKS.map((task) => ({ ...task, count: Math.min(farm.daily[task.key], task.target) }));
    const done = tasks.every((task) => task.count >= task.target);
    patch(refs.today, [{
      key: 'today',
      html: `<div><h2>今日庄务</h2>
        <ul class="fm-tasks">${tasks.map((task) => `<li class="${task.count >= task.target ? 'done' : ''}"><span>${esc(task.detail)}</span><b>${task.count}/${task.target}</b></li>`).join('')}</ul>
        <button class="btn ${done && !farm.daily.claimed ? 'primary' : ''} wide" type="button" data-act="claim_daily"${done && !farm.daily.claimed ? '' : ' disabled'}>${farm.daily.claimed ? '庄务奖励已领' : `做完领 ${dailyReward} 缘元`}</button>
        <div class="fm-quota"><span>今天还能净赚</span><b>${data.allowance}</b>${bar(data.allowance / dailyIncome)}</div>
        <p class="muted">农庄每天最多净赚 ${dailyIncome} 缘元，买种子和扩建花掉的会补回额度。超出的货留在仓房，明天再卖。</p></div>`,
    }]);
  }

  const renderers = { field: renderField, ranch: renderRanch, pond: renderPond, inn: renderInn, store: renderStore, social: renderSocial };
  function render() {
    if (!active || !data) return;
    settle();
    renderFrame();
    renderers[tab]();
    root.dataset.tab = tab;
    paintTimers();
  }

  // ---------- 同步 ----------

  function apply(next) {
    if (next.catalog) catalog = next.catalog;
    data = next;
    revision += 1;
    // 网络慢的那次会把钟往回拨，成熟的作物又变回没熟，所以取最快一次的；差太多说明手机改过时间，重新算。
    const offset = next.server_now - Date.now();
    lag = Math.abs(offset - lag) > 5000 ? offset : Math.max(lag, offset);
    const { plots, pens, ponds, orders } = next.farm;
    const moments = [
      ...plots.filter((plot) => plot.pending).map((plot) => plot.issueAt),
      ...pens.filter((pen) => pen.state === 'producing').map((pen) => pen.readyAt),
      ...ponds.filter((pond) => pond.state === 'growing').map((pond) => pond.readyAt),
      ...orders.map((order) => ({ waiting: order.patienceEnd, eating: order.eatEnd, leaving: order.nextAt })[order.phase]),
    ];
    syncAt = Math.max(next.server_now + 1000, Math.min(...moments) + 120);
    onBalance(next.balance);
  }

  function fail(error, mark) {
    if (mark !== token) return;
    if (error.status === 401) onAuthError(error);
    else showToast(error.message, 'error');
  }

  async function sync() {
    if (syncing || queued) return;
    syncing = true;
    const mark = token;
    const seen = revision;
    try {
      const next = await api('farm/state', { catalog: !catalog });
      // 等待期间做过动作的话，这份已经是旧的，用了会把刚收的地变回去。
      if (mark !== token || seen !== revision || queued) return;
      apply(next);
      render();
    } catch (error) {
      if (mark === token) syncAt = now() + 8000;
      if (!data && mark === token && error.status !== 401) refs.stage.innerHTML = `<p class="fm-tip">${esc(error.message)}</p>`;
      else fail(error, mark);
    } finally {
      if (mark === token) syncing = false;
    }
  }

  /** 动作排队发送，连点几块地也按顺序结算。 */
  function send(path, body, done, lost) {
    if (queued >= 24) return;
    const mark = token;
    queued += 1;
    queue = queue.then(async () => {
      try {
        if (mark !== token) return;
        const next = await api(path, body);
        if (mark === token) done(next);
      } catch (error) {
        fail(error, mark);
        if (mark === token) {
          syncAt = 0;
          lost?.();
        }
      } finally {
        queued -= 1;
      }
    });
  }

  function float(index, text) {
    const land = refs.stage.querySelector('.fm-land');
    const plot = land?.querySelector(`[data-key="plot${index}"]`);
    if (!plot) return showToast(text, 'success');
    const [from, to] = [land, plot].map((element) => element.getBoundingClientRect());
    const label = document.createElement('span');
    label.className = 'fm-float';
    label.textContent = text;
    label.style.top = `${to.top - from.top}px`;
    land.append(label);
    const half = label.offsetWidth / 2 + 6;
    label.style.left = `${Math.min(from.width - half, Math.max(half, to.left - from.left + to.width / 2))}px`;
    label.addEventListener('animationend', () => label.remove());
  }

  /** 发一个动作。同一格（或同一个按钮）的上一次还没回来时不重复发，卖货可以连点。 */
  function act(action, body = {}) {
    const field = tab === 'field' && body.index !== undefined;
    const key = field ? `plot${body.index}` : `${action}:${body.index ?? ''}`;
    if (action !== 'sell_product') {
      if (inFlight.has(key)) return;
      inFlight.add(key);
    }
    const over = () => {
      inFlight.delete(key);
      changedAt.set(key, performance.now());
      render();
    };
    send('farm/action', { action, ...body }, (next) => {
      apply(next);
      over();
      if (field) float(body.index, next.message);
      else showToast(next.message, 'success');
    }, over);
    if (field) render();
  }

  function loadSocial() {
    send('farm/social', {}, (next) => {
      social = next;
      render();
      if (next.unread) {
        send('farm/inbox_read', {}, () => {
          data.unread = 0;
          renderFrame();
        });
      }
    });
  }

  function tapPlot(index) {
    const key = `plot${index}`;
    // 刚处理完的那一格，手快的第二下不算，免得收完又误种一茬。
    if (inFlight.has(key) || performance.now() - (changedAt.get(key) ?? -1e9) < 350) return;
    if (visit) {
      const { player } = visit;
      inFlight.add(key);
      send('farm/steal', { player, index }, (next) => {
        inFlight.delete(key);
        if (visit) visit = next.visit;
        apply(next);
        render();
        showToast(next.message, 'success');
      }, () => {
        inFlight.delete(key);
        if (visit) openVisit(player);
      });
      return;
    }
    const plot = data.farm.plots[index];
    const state = plotState(plot);
    if (state === 'empty') act('plant', { index, seed });
    else if (state === 'issue') act('fix', { index });
    else if (state === 'ripe') act('harvest', { index });
    else {
      picked = picked === index ? -1 : index;
      render();
    }
  }

  function choose(kind, index) {
    const animals = kind === 'animal';
    const at = level(animals ? 'ranch' : 'pond');
    const list = animals ? catalog.ANIMALS : catalog.SPECIES;
    openModal(animals ? '挑一只养' : '投什么鱼苗', `<ul class="fm-list fm-choose">${list.map((item) => {
      const locked = item.level > at;
      const yields = animals ? `${name(item.product)} ×${item.yield}` : Object.entries(item.yield).map(([id, count]) => `${name(id)} ×${count}`).join('、');
      return `<li>${art(item.id)}<span>${esc(item.name)}<small>${esc(item.desc)}</small><small>${(item.cycleMs || item.growMs) / 1000} 秒产 ${yields}${animals ? `，每次吃玉米 ${item.feed}` : ''}</small></span>
        <button class="btn ${locked ? '' : 'primary'}" type="button" data-pick-one="${item.id}"${locked ? ' disabled' : ''}>${locked ? `Lv.${item.level}` : `${item.price || item.fryCost} 缘元`}</button></li>`;
    }).join('')}</ul>`);
    for (const button of document.querySelectorAll('[data-pick-one]')) {
      button.addEventListener('click', () => {
        closeModal();
        if (animals) act('buy_animal', { index, animal: button.dataset.pickOne });
        else act('stock_pond', { index, species: button.dataset.pickOne });
      });
    }
  }

  /** 花钱多或收不回来的操作先问一句。 */
  function ask(title, text, label, action, body) {
    openModal(title, `<p class="modal-note">${text}</p><div class="modal-actions"><button class="btn" type="button" data-no>取消</button><button class="btn primary" type="button" data-yes>${label}</button></div>`);
    document.querySelector('#modalBody [data-no]').addEventListener('click', closeModal);
    document.querySelector('#modalBody [data-yes]').addEventListener('click', () => {
      closeModal();
      act(action, body);
    });
  }

  function askRelease(index) {
    const pen = data.farm.pens[index];
    const animal = pen?.animalId && find(catalog.ANIMALS, pen.animalId);
    if (!animal) return;
    const loss = { ready: `，还没收的${name(animal.product)}会一起放弃`, producing: '，这一轮吃下的玉米也就白费了' }[pen.state] || '';
    ask(`放走${animal.name}`, `放走后这一栏会空出来，可以再养别的。买它花的 ${animal.price} 缘元不退${loss}。`, '放走', 'release_pen', { index });
  }

  function askExpand() {
    const { initialPlots, plotPrices } = catalog.CONFIG;
    const { length } = data.farm.plots;
    ask('开垦新田', `花 ${plotPrices[length - initialPlots]} 缘元开垦第 ${length + 1} 块田。`, '开垦', 'expand');
  }

  /** 缺玉米时带去田里，能种的话顺手选好种子。 */
  function sowCorn() {
    const corn = find(catalog.CROPS, 'corn');
    tab = 'field';
    if (level('field') >= corn.level) pickSeed('corn');
    else {
      render();
      showToast(`农场 Lv.${corn.level} 才能种玉米，先多种几茬别的`);
    }
  }

  function pickSeed(id) {
    seed = id;
    localStorage.setItem(SEED_KEY, seed);
    render();
  }

  function openVisit(player) {
    if (!player) return;
    send('farm/visit', { player }, (next) => {
      visit = next;
      render();
    });
  }

  // ---------- 事件 ----------

  root.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button || !data) return;
    const set = button.dataset;
    if (set.farmTab) {
      tab = set.farmTab;
      picked = -1;
      visit = null;
      render();
      if (tab === 'social') loadSocial();
    } else if (set.plot !== undefined) tapPlot(Number(set.plot));
    else if (set.expand !== undefined) askExpand();
    else if (set.release !== undefined) askRelease(Number(set.release));
    else if (set.sowCorn !== undefined) sowCorn();
    else if (set.seedPick) pickSeed(set.seedPick);
    else if (set.act) {
      act(set.act, {
        ...(set.index !== undefined && { index: Number(set.index) }),
        ...(set.seed && { seed: set.seed }),
        ...(set.product && { product: set.product, all: Boolean(set.all) }),
      });
    } else if (set.choose) choose(set.choose, Number(set.index));
    else if (set.visit) openVisit(set.visit);
    else if (set.visitBack !== undefined) leaveVisit();
    else if (set.follow) follow(set.follow, Boolean(set.on));
    else if (set.copyId !== undefined) {
      copyText(social.player).then((done) => showToast(done ? '已复制农庄号' : '请长按农庄号复制', done ? 'success' : 'error'));
    }
  });
  root.addEventListener('submit', (event) => {
    event.preventDefault();
    follow(new FormData(event.target).get('player'), true);
  });
  document.addEventListener('visibilitychange', () => {
    if (active && !document.hidden) sync();
  });

  function follow(player, on) {
    send('farm/follow', { player, follow: on }, (next) => {
      social = next;
      render();
      showToast(next.message, 'success');
    });
  }

  function leaveVisit() {
    if (!visit) return false;
    visit = null;
    render();
    return true;
  }

  // 按住的时候不重画，不然按下和松开落在两个元素上，这一下点击就丢了。
  root.addEventListener('pointerdown', () => {
    pressing = performance.now();
  });
  for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, () => setTimeout(() => {
    pressing = 0;
  }));

  function tick() {
    if (document.hidden) return;
    if (!pressing || performance.now() - pressing > 1500) render();
    if (now() >= syncAt) sync();
  }

  return {
    show() {
      if (active) return;
      active = true;
      render();
      sync();
      clock = setInterval(tick, 500);
    },
    hide() {
      active = false;
      clearInterval(clock);
      visit = null;
      picked = -1;
    },
    /** 切换账号时清空，避免看到上一位的农庄。 */
    reset() {
      this.hide();
      token += 1;
      syncing = false;
      syncAt = lag = 0;
      inFlight.clear();
      changedAt.clear();
      data = social = null;
      tab = 'field';
      for (const box of [refs.stage, refs.tools, refs.status, refs.today]) box.replaceChildren();
    },
    /** 正在串门时退回自己的农庄；没有可退的返回 false。 */
    back: () => active && leaveVisit(),
  };
}
