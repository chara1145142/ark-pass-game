import { openCardViewer, passSeed } from './card-viewer.js?v=20261229-55';
import { finishNameOf, starClass, starsText, wearGrade } from './pass-traits.js?v=20261229-55';

const content = document.querySelector('#showcaseContent');
const STAGE_LABEL = { 1: '精一（精英一阶段）', 2: '精二（精英二阶段）', 3: '精二 · 猩红卡面', 4: '精二 · 棱彩卡面' };

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

function pad(value, width = 4) {
  return String(value ?? '').padStart(width, '0');
}

function wearParts(wearFloat) {
  const wear = Math.min(1, Math.max(0, Number(wearFloat) || 0));
  const raw = Math.min(5, Math.max(0.000001, wear * 5));
  return { raw: raw.toFixed(6), percent: `${(raw / 5 * 100).toFixed(2)}%` };
}

function fallbackCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
  document.body.append(area);
  area.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  area.remove();
  return ok;
}

function renderError(title, message) {
  content.innerHTML = `<div class="showcase-error"><strong>${esc(title)}</strong>${esc(message)}</div>`;
}

function openShowcase(data) {
  if (!data || !data.card) return;
  openCardViewer({
    card: data.card,
    item: data.item,
    context: {
      owned: true,
      boxLabel: '公开展示位',
      note: `来自 ${data.owner?.label || 'PASS-OWNER'} 的公开分享`,
    },
  });
}

async function load() {
  const player = new URLSearchParams(location.search).get('u');
  if (!player) {
    renderError('缺少展示号', '这个展示链接不完整。');
    return;
  }
  let response;
  try {
    response = await fetch(`./api/public_showcase/${encodeURIComponent(player)}`, { credentials: 'same-origin', cache: 'no-store' });
  } catch {
    renderError('网络连接失败', '请稍后再打开这个展示链接。');
    return;
  }
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    renderError('没有找到这个展示', data.error || '对方可能还没有设置公开展示。');
    return;
  }
  const data = await response.json();
  if (data.empty || !data.card || !data.item) {
    renderError('这个展示还没有通行证', '对方还没有仓库藏品，或展示已经失效。');
    return;
  }
  const card = data.card;
  const item = data.item;
  const wear = wearParts(item.wear_float);
  const title = card.name || card.title || card.key;
  const finishName = finishNameOf(card, item);
  const wgrade = wearGrade(Math.min(1, Math.max(0, Number(item.wear_float) || 0)));
  content.innerHTML = `<section class="showcase-card">
    <div class="showcase-copy">
      <div class="showcase-kicker">${data.custom ? 'CUSTOM DISPLAY / 玩家自定义展示' : 'BEST WEAR / 成色最佳展示'}</div>
      <h1>${esc(title)}</h1>
      <p>${data.custom ? '这是对方从仓库中挑选的通行证。' : '这是对方仓库中成色最好的一张通行证。'}</p>
      <div class="showcase-details">
        <span><b class="${starClass(card)}">${starsText(card)}</b></span>
        <span>款式 · ${esc(finishName)}</span>
        <span>${esc(STAGE_LABEL[card.stage] || '通行证')}</span>
        <span>NO. ${esc(pad(item.serial_number, 4))}</span>
        <span>磨损 ${esc(wear.raw)} / ${esc(wear.percent)}（${esc(wgrade)}）</span>
        <span>第 ${esc(pad(card.issue || card.number, 2))} 期 · 源文件 ${esc(pad(card.issue || card.number, 2))}</span>
      </div>
      <div class="showcase-owner">展示号 <b>${esc(data.owner?.label || 'PASS-OWNER')}</b> · 此页面可直接分享给其他玩家</div>
      <div class="showcase-actions">
        <button class="showcase-button" type="button" id="showcaseOpen3d">打开 3D 展示</button>
        <button class="showcase-button secondary" type="button" id="showcaseCopyLink">复制展示链接</button>
      </div>
    </div>
    <div class="showcase-art"><div class="showcase-art-frame"><img src="${esc(card.face || card.art || '')}" alt="${esc(title)}" loading="eager" decoding="async"></div></div>
  </section>`;
  content.querySelector('#showcaseOpen3d').addEventListener('click', () => openShowcase(data));
  content.querySelector('#showcaseCopyLink').addEventListener('click', async () => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(location.href);
        copied = true;
      }
    } catch { copied = false; }
    if (!copied) copied = fallbackCopy(location.href);
    content.querySelector('#showcaseCopyLink').textContent = copied ? '已复制链接' : '复制失败';
  });
  window.setTimeout(() => openShowcase(data), 120);
}

load();
