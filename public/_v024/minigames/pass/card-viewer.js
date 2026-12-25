const RARITY_LABEL = {
  common: ['普通', 'COMMON'],
  rare: ['稀有', 'RARE'],
  epic: ['史诗', 'EPIC'],
  legendary: ['传说', 'LEGENDARY'],
};
const STAGE_LABEL = { 1: '精英一阶段', 2: '精英二阶段' };
const MODE_COPY = {
  front: ['3D INSPECTION · 3D 检视', 'FRONT / 正面'],
  back: ['REVERSE SIDE · 背面检视', 'REVERSE / 背面'],
  holo: ['HOLO INSPECTION · 对光检视', 'HOLO / 对光'],
};
const BASE_TILT = {
  front: { x: 6, y: -14, z: -1.2 },
  back: { x: 5, y: -14, z: -1.2 },
  holo: { x: 7, y: -27, z: -2 },
};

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
  return { raw: raw.toFixed(6), percent: `${(raw / 5 * 100).toFixed(2)}%`, rawNumber: raw };
}

function wearMood(raw) {
  if (raw < 0.5) return '接近全新';
  if (raw < 2) return '轻微磨损';
  if (raw < 4) return '自然磨损';
  return '明显磨损';
}

function fitFont(el, start, min, maxWidth) {
  let size = start;
  el.style.fontSize = `${size}px`;
  while (size > min && el.scrollWidth > maxWidth + 0.5) {
    size -= 0.5;
    el.style.fontSize = `${size}px`;
  }
}

let activeViewer = null;

export function openCardViewer({ card, item = null, context = {}, onClose = null } = {}) {
  if (!card) return null;
  if (activeViewer) activeViewer.close(false);

  const host = document.createElement('div');
  host.className = 'card-viewer-host';
  host.style.cssText = 'position:fixed;inset:0;z-index:99999;';
  const shadow = host.attachShadow({ mode: 'open' });
  document.body.append(host);
  document.body.classList.add('card-viewer-open');

  const title = String(card.title || card.name || '').toUpperCase();
  const issue = Number(card.issue || card.number || 0);
  const stage = Number(card.stage || 1);
  const rarity = RARITY_LABEL[card.rarity] || [card.rarity || '', String(card.rarity || '').toUpperCase()];
  const serial = item && item.serial_number != null ? Number(item.serial_number) : Number(card.previewSerial || 0);
  const hasItem = Boolean(item && (item.instance_id != null || item.serial_number != null));
  const owned = context.owned !== undefined ? Boolean(context.owned) : hasItem;
  const wear = hasItem ? wearParts(item.wear_float) : null;
  const artClass = card.artKind === 'full' ? 'art-full' : 'art-print';
  const note = context.note || (hasItem ? '拖动卡片旋转 · 双击翻面' : '图鉴预览 · 拖动卡片旋转');
  const sourceLabel = issue ? `第 ${pad(issue, 2)} 期` : '通行证档案';
  const boxLabel = context.boxLabel || (hasItem ? '仓库持有' : '图鉴预览');

  shadow.innerHTML = `
    <link rel="stylesheet" href="./card-viewer.css?v=20261225-34">
    <div class="viewer" data-mode="front" role="dialog" aria-modal="true" aria-label="通行证 3D 检视">
      <header class="viewer-head">
        <button class="back-link" type="button" data-close aria-label="返回">
          <span class="back-chevron">‹</span><span>返回</span>
        </button>
        <div class="head-center">
          <span class="head-kicker" id="cvModeLabel">${MODE_COPY.front[0]}</span>
          <strong>通行证检视</strong>
        </div>
        <div class="head-right">
          <span class="result-count">3D VIEW</span>
          <button class="close-button" type="button" data-close aria-label="关闭检视">×</button>
        </div>
      </header>

      <main class="viewer-body">
        <section class="stage" aria-label="可旋转的通行证 3D 检视">
          <div class="stage-serial" aria-hidden="true">${esc(pad(serial, 4))}</div>
          <div class="stage-halo" aria-hidden="true"></div>
          <div class="stage-ring ring-one" aria-hidden="true"></div>
          <div class="stage-ring ring-two" aria-hidden="true"></div>
          <div class="stage-beam" aria-hidden="true"></div>
          <div class="datum" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <div class="floor-shadow" aria-hidden="true"></div>

          <div class="rig">
            <div class="lanyard" aria-hidden="true">
              <span class="lanyard-strap"></span>
              <span class="lanyard-clip"><i></i></span>
            </div>
            <div class="pass-card">
              <div class="card-side side-left" aria-hidden="true"></div>
              <div class="card-side side-right" aria-hidden="true"></div>
              <div class="card-side side-top" aria-hidden="true"></div>
              <div class="card-side side-bottom" aria-hidden="true"></div>
              <div class="card-face front">
                <div class="front-bg"></div>
                <div class="front-grid"></div>
                <div class="front-emblem" aria-hidden="true">RI</div>
                <div class="front-hero ${artClass}"><img id="cvArt" src="${esc(card.art || card.face || '')}" alt=""></div>
                <div class="front-veil" aria-hidden="true"></div>
                <div class="front-topline"><span>RHODES ISLAND</span><i>PASS ARCHIVE / ${esc(pad(issue, 2))}</i></div>
                <div class="front-side-title" aria-hidden="true">RHODES ISLAND</div>
                <div class="front-rarity rarity-${esc(card.rarity || 'common')}"><span>✦</span> ${esc(rarity[0])}</div>
                <div class="front-titleplate">
                  <div class="front-stage">${esc(STAGE_LABEL[stage] || STAGE_LABEL[1])} <i>E${esc(stage)}</i></div>
                  <strong id="cvName">${esc(title)}</strong>
                  <span class="front-name-en">RHODES ISLAND</span>
                </div>
                <div class="front-footer">
                  <div class="front-serial"><small>NO.</small><b>${esc(pad(serial, 4))}</b></div>
                  <div class="front-barcode" aria-hidden="true"></div>
                  <div class="front-limit">非卖品 <i>·</i> FAN PASS</div>
                </div>
                <div class="front-rim"></div>
                <div class="foil"></div>
                <div class="glare"></div>
              </div>

              <div class="card-face back">
                <div class="back-pattern"></div>
                <div class="back-slot"><span></span></div>
                <div class="back-topline">RHODES ISLAND <i>·</i> PASS ARCHIVE</div>
                <div class="back-crest">
                  <span class="crest-ring"></span>
                  <span class="crest-inner">缘</span>
                  <span class="crest-star">✦</span>
                </div>
                <div class="back-brand">缘缘庄通行证<small>YUANYUANZHUANG PASS</small></div>
                <div class="back-subline">COLLECTIBLE / FAN PASS / ${esc(pad(serial, 4))}</div>
                <div class="back-bottom">
                  <div class="back-serial"><small>SERIAL NO.</small><strong>${esc(pad(serial, 4))}</strong></div>
                  <div class="back-holo"><span>AUTHENTIC</span></div>
                  <div class="back-barcode"></div>
                </div>
                <div class="back-foil"></div>
                <div class="back-glare"></div>
              </div>
            </div>
          </div>

          <div class="state-chip" id="cvStateChip">${MODE_COPY.front[1]}</div>
          <div class="drag-hint"><span class="mouse-mark">↔</span> 按住拖动 · 旋转检视 <span class="hint-dot">·</span> 双击翻面</div>
        </section>

        <aside class="info-panel">
          <div class="info-topline"><span>CARD FILE / 通行证档案</span><span>NO. ${esc(pad(serial, 4))}</span></div>
          <div class="info-badges">
            <span class="rarity-badge"><i>✦</i> ${esc(rarity[0])} <small>${esc(rarity[1])}</small></span>
            <span class="stage-badge">${stage === 2 ? '精二' : '精一'} <small>E${esc(stage)}</small></span>
          </div>
          <h1 id="cvInfoName">${esc(title)}</h1>
          <div class="name-en">RHODES ISLAND</div>
          <p class="pool-line"><i></i> ${esc(sourceLabel)} · 源文件 ${esc(pad(issue, 2))}</p>
          <div class="info-rule"></div>
          <div class="facts">
            <div><small>来源</small><strong>${esc(sourceLabel)}</strong></div>
            <div><small>盘 / 盒</small><strong>${esc(boxLabel)}</strong></div>
            <div><small>阶段</small><strong>${stage === 2 ? '精英二' : '精英一'}</strong></div>
            <div><small>钢印</small><strong>No.${esc(pad(serial, 4))}</strong></div>
          </div>
          <div class="wear-block${hasItem ? '' : ' cv-no-wear'}">
            <div class="wear-head"><span>磨损值</span><strong>${wear ? esc(wear.raw) : '—'}</strong><em>${wear ? esc(wear.percent) : '—'}</em><b>${hasItem ? esc(wearMood(wear.rawNumber)) : '图鉴预览'}</b></div>
            <div class="wear-track"><span></span><i></i></div>
            <div class="wear-range"><span>0.000001</span><em>六位小数 · 随机生成</em><span>5.000000</span></div>
          </div>
          <div class="info-foot">
            <span class="unlock-chip${owned ? '' : ' cv-off'}"><i></i> ${owned ? '已拥有' : (hasItem ? '已自动售卖' : '未拥有')}</span>
            <span class="info-note">${esc(note)}</span>
          </div>
        </aside>
      </main>

      <footer class="control-dock">
        <div class="dock-actions">
          <button class="dock-btn" type="button" data-action="flip">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A8 8 0 0 1 19.2 6M20 15.5A8 8 0 0 1 4.8 18M19.2 6H15M19.2 6v4.2M4.8 18H9M4.8 18v-4.2"/></svg>
            <span>翻转</span><kbd>F</kbd>
          </button>
          <button class="dock-btn" type="button" data-action="holo">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>
            <span>对光检视</span>
          </button>
          <button class="dock-btn" type="button" data-action="share">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="5" r="2.4"/><circle cx="18" cy="19" r="2.4"/><path d="M8.2 10.8l7.4-4.4M8.2 13.2l7.4 4.4"/></svg>
            <span>分享</span>
          </button>
        </div>
      </footer>
      <div class="cv-toast" role="status" aria-live="polite"></div>
    </div>`;

  const viewer = shadow.querySelector('.viewer');
  const stageEl = shadow.querySelector('.stage');
  const rig = shadow.querySelector('.rig');
  const modeLabel = shadow.querySelector('#cvModeLabel');
  const stateChip = shadow.querySelector('#cvStateChip');
  const toast = shadow.querySelector('.cv-toast');
  const buttons = [...shadow.querySelectorAll('.dock-btn')];
  let mode = 'front';
  let toastTimer = null;
  let drag = null;
  let tilt = { ...BASE_TILT.front };

  function showToast(text) {
    if (toastTimer) clearTimeout(toastTimer);
    toast.textContent = text;
    toast.classList.add('show');
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      toastTimer = null;
    }, 1800);
  }

  function applyMode(next, resetTilt = true) {
    mode = next;
    viewer.dataset.mode = mode;
    modeLabel.textContent = MODE_COPY[mode][0];
    stateChip.textContent = MODE_COPY[mode][1];
    for (const button of buttons) {
      const action = button.dataset.action;
      button.classList.toggle('active', (action === 'flip' && mode === 'back') || (action === 'holo' && mode === 'holo'));
    }
    if (resetTilt) {
      tilt = { ...BASE_TILT[mode] };
      rig.style.transform = '';
    }
  }

  function close(notify = true) {
    if (activeViewer !== handle) return;
    activeViewer = null;
    if (toastTimer) clearTimeout(toastTimer);
    window.removeEventListener('keydown', onKey, true);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    window.removeEventListener('resize', refitTitles);
    host.remove();
    document.body.classList.remove('card-viewer-open');
    if (notify && typeof onClose === 'function') onClose();
  }

  function setTilt() {
    rig.style.transform = `translateY(20px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg) rotateZ(${tilt.z.toFixed(2)}deg)`;
  }

  function onMove(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    tilt.y = drag.y0 + dx * 0.32;
    tilt.x = Math.max(-28, Math.min(32, drag.x0 - dy * 0.28));
    setTilt();
  }

  function onUp(event) {
    if (!drag || event.pointerId !== drag.id) return;
    drag = null;
    stageEl.classList.remove('dragging');
  }

  function onKey(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    if (event.key.toLowerCase() === 'f') applyMode(mode === 'back' ? 'front' : 'back');
    if (event.key.toLowerCase() === 'z') applyMode(mode === 'holo' ? 'front' : 'holo');
  }

  shadow.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => close()));
  shadow.querySelector('[data-action="flip"]').addEventListener('click', () => applyMode(mode === 'back' ? 'front' : 'back'));
  shadow.querySelector('[data-action="holo"]').addEventListener('click', () => applyMode(mode === 'holo' ? 'front' : 'holo'));
  shadow.querySelector('[data-action="share"]').addEventListener('click', async () => {
    const play = Math.abs(Number(wear?.rawNumber || 0)).toFixed(3);
    const text = `${title} · E${stage} · No.${pad(serial, 4)}${wear ? ` · 磨损 ${wear.raw}（${wear.percent}）` : ''}${hasItem ? '' : ' · 图鉴预览'}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${title} · 缘缘庄通行证`, text });
        return;
      }
    } catch (error) {
      if (error && error.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast('已复制卡面信息');
    } catch {
      showToast('当前浏览器无法分享');
    }
  });

  stageEl.addEventListener('pointerdown', (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    if (event.target.closest('button')) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, x0: tilt.x, y0: tilt.y };
    stageEl.classList.add('dragging');
    try { stageEl.setPointerCapture(event.pointerId); } catch { /* ignore */ }
  });
  stageEl.addEventListener('dblclick', (event) => {
    if (event.target.closest('button')) return;
    applyMode(mode === 'back' ? 'front' : 'back');
  });
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
  window.addEventListener('keydown', onKey, true);

  const name = shadow.querySelector('#cvName');
  const infoName = shadow.querySelector('#cvInfoName');
  const refitTitles = () => {
    fitFont(name, 27, 11, 318);
    fitFont(infoName, 46, 16, Math.max(210, infoName.clientWidth));
  };
  const stylesheet = shadow.querySelector('link[rel="stylesheet"]');
  stylesheet?.addEventListener('load', refitTitles);
  requestAnimationFrame(refitTitles);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refitTitles).catch(() => {});
  window.addEventListener('resize', refitTitles);

  const handle = { host, close };
  activeViewer = handle;
  applyMode('front');
  requestAnimationFrame(() => shadow.querySelector('.back-link')?.focus({ preventScroll: true }));
  return handle;
}

export function closeCardViewer() {
  activeViewer?.close();
}












