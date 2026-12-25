function pad(value, length) {
  return String(value).padStart(length, '0');
}
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
function fileName(card) {
  const slug = String(card.title)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .toLowerCase();
  return `${pad(card.serial, 4)}_issue-${pad(card.issue, 2)}_${slug}_e${card.stage}.jpg`;
}

const cards = window.CARDS.slice();
const RARITY_LABEL = { common: '普通', rare: '稀有', epic: '史诗', legendary: '传说' };
function rarityLabel(value) { return RARITY_LABEL[value] || value; }
const grid = document.querySelector('#grid');
const search = document.querySelector('#search');
const issueSelect = document.querySelector('#issue');
const stageSelect = document.querySelector('#stage');
const raritySelect = document.querySelector('#rarity');
const countLabel = document.querySelector('#countLabel');

for (const issue of [...new Set(cards.map((card) => card.issue))].sort((a, b) => a - b)) {
  const option = document.createElement('option');
  option.value = String(issue);
  option.textContent = `第 ${pad(issue, 2)} 期`;
  issueSelect.append(option);
}

function render() {
  const query = search.value.trim().toLowerCase();
  const issue = issueSelect.value;
  const stage = stageSelect.value;
  const rarity = raritySelect.value;
  const filtered = cards.filter((card) => {
    if (issue && String(card.issue) !== issue) return false;
    if (stage && String(card.stage) !== stage) return false;
    if (rarity && card.rarity !== rarity) return false;
    if (query && !`${card.title} ${card.key}`.toLowerCase().includes(query)) return false;
    return true;
  });
  countLabel.textContent = `共 ${cards.length} 张卡面 · 当前显示 ${filtered.length} 张`;
  grid.innerHTML = filtered.length
    ? filtered.map((card) => `
      <a class="card-tile" href="./cards/${fileName(card)}" target="_blank" rel="noopener" title="${esc(card.title)}">
        <img src="./cards/${fileName(card)}" alt="${esc(card.title)}" loading="lazy">
        <div class="meta">
          <strong>${esc(card.title)}</strong>
          <span>ISSUE ${pad(card.issue, 2)} · ${card.stage === 1 ? 'E1' : 'E2'} · ${rarityLabel(card.rarity)}</span>
        </div>
      </a>`).join('')
    : '<div class="empty">没有匹配的卡面。</div>';
}

search.addEventListener('input', render);
issueSelect.addEventListener('change', render);
stageSelect.addEventListener('change', render);
raritySelect.addEventListener('change', render);
render();
