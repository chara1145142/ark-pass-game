const RARITY_LABEL = { common: '普通', rare: '稀有', epic: '史诗', legendary: '传说' };

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function pad(value, length) {
  return String(value).padStart(length, '0');
}

function cardMarkup(card) {
  const title = String(card.title || '').toUpperCase();
  const rarityLabel = RARITY_LABEL[card.rarity] || card.rarity;
  const stageLabel = card.stage === 1 ? '精英一阶段' : '精英二阶段';
  const artClass = card.artKind === "portrait" ? "art-portrait" : (card.artKind === "print" || card.artKind === "print-e2-fallback") ? "art-print" : "art-full";
  return `
    <article class="render-card" data-key="${esc(card.key)}" data-serial="${esc(card.serial)}">
      <div class="pass-card">
        <div class="card-face front">
          <div class="front-bg"></div>
          <div class="front-grid"></div>
          <div class="front-emblem" aria-hidden="true">RI</div>
          <div class="front-hero ${artClass}"><img src="${esc(card.art)}" alt=""></div>
          <div class="front-veil" aria-hidden="true"></div>
          <div class="front-topline"><span>RHODES ISLAND</span><i>PASS ARCHIVE / ${esc(pad(card.issue, 2))}</i></div>
          <div class="front-side-title" aria-hidden="true">RHODES ISLAND</div>
          <div class="front-rarity rarity-${esc(card.rarity)}"><span>✦</span> ${esc(rarityLabel)}</div>
          <div class="front-titleplate">
            <div class="front-stage">${esc(stageLabel)} <i>E${esc(card.stage)}</i></div>
            <strong data-name>${esc(title)}</strong>
            <span class="front-name-en">RHODES ISLAND</span>
          </div>
          <div class="front-footer">
            <div class="front-serial"><small>NO.</small><b>${esc(pad(card.serial, 4))}</b></div>
            <div class="front-barcode" aria-hidden="true"></div>
            <div class="front-limit">非卖品 <i>·</i> FAN PASS</div>
          </div>
          <div class="front-rim"></div>
          <div class="foil"></div>
          <div class="glare"></div>
        </div>
      </div>
    </article>`;
}

function fitNames() {
  document.querySelectorAll('.render-card [data-name]').forEach((el) => {
    el.style.fontSize = '27px';
    el.style.letterSpacing = '.05em';
    let size = 27;
    const max = el.clientWidth;
    while (size > 11 && el.scrollWidth > max + 0.5) {
      size -= 0.5;
      el.style.fontSize = `${size}px`;
    }
    if (el.scrollWidth > max + 0.5) {
      el.style.letterSpacing = '0';
      while (size > 9 && el.scrollWidth > max + 0.5) {
        size -= 0.5;
        el.style.fontSize = `${size}px`;
      }
    }
  });
}

const params = new URLSearchParams(location.search);
const issue = params.get('issue');
const cards = window.CARDS.filter((card) => !issue || String(card.issue) === issue);
const grid = document.querySelector('#grid');
grid.innerHTML = cards.map(cardMarkup).join('');

const imageJobs = [...document.querySelectorAll('.render-card img')].map((img) => {
  if (img.complete && img.naturalWidth) return Promise.resolve();
  return new Promise((resolve) => {
    img.addEventListener('load', resolve, { once: true });
    img.addEventListener('error', resolve, { once: true });
  });
});

window.__cardsReady = Promise.all([document.fonts.ready, ...imageJobs]).then(() => {
  fitNames();
  return cards.length;
});
