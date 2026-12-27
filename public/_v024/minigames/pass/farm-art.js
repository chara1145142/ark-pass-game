// 农庄的画面素材：田野背景、秧苗和小图标。作物、菜肴、动物和客人的图在 farm/ 目录。
const SVG_ART = new Set(['hen', 'cow', 'sheep', 'bee', 'carp', 'perch', 'koi', 'corn', 'nuomi', 'wool', 'pearl', 'zhenzhulianggao', 'nuomituanzi', 'tangzifanqie']);

export const artUrl = (id) => `./farm/${id}.${SVG_ART.has(id) ? 'svg' : 'webp'}`;
export const art = (id, className = '') => `<img class="${className}" src="${artUrl(id)}" alt="" draggable="false">`;

const ICONS = {
  杂草: '<path d="M12 21V10M12 21c-1-5-4-7-8-8M12 21c1-5 4-7 8-8M12 12C11 8 9 5 7 3M12 12c1-4 3-7 5-9"/>',
  害虫: '<path d="M12 8c3 0 5 2.500 5 6s-2 6-5 6-5-2.500-5-6 2-6 5-6zM12 8v12M9.500 8.500 8 5M14.500 8.500 16 5M7 12H3.500M17 12h3.500M7.500 16.500 4.500 19M16.500 16.500l3 2.500"/>',
  缺水: '<path d="M12 3.500c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM9 15a3 3 0 0 0 3 3"/>',
  fert: '<path d="M13 3 6 13h5l-1 8 7-10h-5z"/>',
  lock: '<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>',
};
export const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

const LEAF = '<path d="M0 0C-1-8-7-12-13-12c1 7 5 11 13 12z"/><path d="M0-3C1-12 7-17 14-17 13-9 9-4 0-3z"/><path d="M0-2C-3-11-1-19 4-24 8-16 6-8 0-2z"/>';
const SPOTS = [[19, 26], [50, 26], [81, 26], [19, 53], [50, 53], [81, 53]];
/** 一垄秧苗，两排六棵；长多高由外层的 --done 决定。 */
export const SPROUTS = `<svg class="fm-sprouts" viewBox="0 -4 100 62" aria-hidden="true">${SPOTS.map(([x, y]) => `<g transform="translate(${x} ${y})"><g class="fm-leaf">${LEAF}</g></g>`).join('')}</svg>`;

const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="fs-trunk" d="M-3 0h6v-22h-6z"/><circle class="fs-tree" cy="-34" r="18"/><circle class="fs-tree" cx="-12" cy="-26" r="13"/><circle class="fs-tree" cx="12" cy="-26" r="13"/><circle class="fs-glow" cx="-5" cy="-40" r="7"/></g>`;
const fence = Array.from({ length: 22 }, (_, i) => `<path d="M${i * 40 + 6} 150v-19l4-4 4 4v19z"/>`).join('');
/** 远山、农舍、树和篱笆。颜色都来自 CSS，亮暗两套。 */
export const SCENE = `<svg class="fm-scene" viewBox="0 0 860 180" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
  <circle class="fs-sun" cx="690" cy="42" r="21"/>
  <g class="fs-cloud"><ellipse cx="180" cy="36" rx="46" ry="9"/><ellipse cx="204" cy="28" rx="26" ry="10"/><ellipse cx="520" cy="52" rx="38" ry="7"/><ellipse cx="500" cy="46" rx="20" ry="8"/></g>
  <path class="fs-far" d="M0 118C90 72 150 62 230 96c60-46 130-56 210-8 70-44 150-46 230 4 60-30 120-34 190-6v94H0z"/>
  <path class="fs-near" d="M0 142c120-34 220-34 330-10 130-30 300-34 530 2v46H0z"/>
  ${tree(70, 146, 1)}${tree(118, 150, 0.72)}${tree(792, 148, 1.05)}${tree(742, 150, 0.7)}${tree(330, 142, 0.6)}
  <g class="fs-house" transform="translate(556 88)"><path class="fs-wall" d="M8 24h76v36H8z"/><path class="fs-roof" d="M-2 28 20 4h52l22 24z"/><path class="fs-door" d="M38 38h16v22H38z"/><path class="fs-window" d="M16 36h13v11H16zM63 36h13v11H63z"/><path class="fs-roof" d="M64 0h9v14h-9z"/></g>
  <g class="fs-fence"><path d="M0 134h860v4H0zM0 142h860v4H0z"/>${fence}</g>
</svg>`;

const tuft = (x, y, s = 1) => `<path class="fs-tuft" transform="translate(${x} ${y}) scale(${s})" d="M0 0c-2-6-6-9-10-10 2 4 3 7 4 10zM2 0c0-8 1-13 4-17 2 6 1 12 0 17zM7 0c1-5 5-8 9-8-1 3-4 6-5 8z"/>`;
const rails = Array.from({ length: 12 }, (_, i) => `<path d="M${i * 40 + 4} 96V70l4-4 4 4v26z"/>`).join('');
/** 牧场一栏：谷仓、草垛和食槽，中间留给动物。corn 是食槽里的玉米，vacant 是空栏立的牌子。 */
export const yard = ({ corn = false, vacant = false } = {}) => `<svg class="fm-view" viewBox="0 0 440 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <circle class="fs-sun" cx="330" cy="26" r="13"/>
  <g class="fs-cloud"><ellipse cx="210" cy="26" rx="26" ry="5"/><ellipse cx="222" cy="21" rx="14" ry="6"/></g>
  <path class="fs-far" d="M0 72c60-30 120-32 190-8 60-26 150-28 250 4v40H0z"/><path class="fs-near" d="M0 88c120-18 300-20 440-4v30H0z"/>
  ${tree(372, 92, 0.62)}${tree(28, 92, 0.55)}${tree(404, 94, 0.45)}
  <g class="fs-house" transform="translate(92 40)"><path class="fs-wall barn" d="M4 24h56v30H4z"/><path class="fs-roof" d="M-3 26 8 8 32-2 56 8l11 18-6 1L52 13 32 5 12 13 3 27z"/><path class="fs-door" d="M20 30h24v24H20z"/><path class="fs-cross" d="M20 30l24 24M44 30 20 54M20 30h24v24H20z"/><path class="fs-window" d="M26 14h12v9H26z"/></g>
  <path class="fs-lawn" d="M0 90c140-10 300-8 440 0v70H0z"/>
  <g class="fs-fence"><path d="M0 74h440v4H0zM0 85h440v4H0z"/>${rails}</g>
  <path class="fs-shade" d="M0 100h440v60H0z"/>
  <ellipse class="fs-dirt" cx="220" cy="142" rx="92" ry="13"/>
  ${tuft(96, 118)}${tuft(338, 114, 0.9)}${tuft(330, 152, 1.2)}${tuft(20, 134, 1.2)}${tuft(410, 138, 1.2)}
  <g class="fs-bloom"><circle cx="122" cy="110" r="2.500"/><circle cx="352" cy="128" r="2.500"/><circle cx="306" cy="108" r="2"/><circle cx="60" cy="124" r="2.500"/><circle cx="386" cy="118" r="2.500"/></g>
  <g transform="translate(88 126)"><path class="fs-trough" d="M0 0h52l-6 18H6z"/>${corn ? '<path class="fs-corn" d="M3 0c6-8 14-9 20-6 8-5 18-3 26 6z"/>' : ''}<path class="fs-rim" d="M-3-2h58v5H-3zM8 18h5v7H8zM39 18h5v7h-5z"/></g>
  ${vacant ? '<g transform="translate(220 84)"><path class="fs-post" d="M-4 24h8v32h-8z"/><rect class="fs-board" x="-40" y="-12" width="80" height="38" rx="5"/><path class="fs-grain" d="M-32-4h42M-14 18h44"/><text class="fs-text" y="13">空栏</text></g>' : ''}
</svg>`;

const weed = (x, y, s, h = 1) => `<path class="fs-weed" transform="translate(${x} ${y}) scale(${s} ${s * h})" d="M-9 0c-7-14 3-22-3-36 10 9 5 21 11 36zM0 0c-5-20 7-30 1-52 13 15 5 33 9 52zM12 0c0-12 9-18 6-30 9 11 4 21 1 30z"/>`;
const pad = (x, y, s) => `<path class="fs-pad" transform="translate(${x} ${y}) scale(${s})" d="M0 0 24-5A26 8 0 1 0 25 3z"/>`;
/** 鱼塘剖面：岸边芦苇、荷叶、水草和卵石。empty 是空塘，多一朵荷花。 */
export const pool = ({ empty = false } = {}) => `<svg class="fm-view" viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <path class="fs-far" d="M0 18c60-16 100-12 160-4 60-12 110-10 160 2v20H0z"/><path class="fs-near" d="M0 26c90-8 230-8 320 0v14H0z"/>
  <path class="fs-deep" d="M0 34h320v136H0z"/>
  <g class="fs-ray"><path d="M70 34h26L58 150H16zM150 34h34l-6 120h-46zM236 34h20l50 106h-40z"/></g>
  <path class="fs-sand" d="M0 146c50-12 90-4 140-4s110-12 180 2v26H0z"/>
  <g class="fs-stone"><ellipse cx="92" cy="152" rx="13" ry="7"/><ellipse cx="110" cy="156" rx="8" ry="5"/><ellipse cx="226" cy="154" rx="15" ry="8"/><ellipse cx="286" cy="158" rx="11" ry="6"/><ellipse cx="28" cy="158" rx="12" ry="6"/></g>
  ${weed(72, 152, 0.9)}${weed(246, 154, 1.05)}${weed(14, 158, 1)}${weed(304, 158, 0.9)}${weed(204, 154, 0.55)}
  <path class="fs-line" d="M0 36c40-5 60 4 100 0s60 4 110 0 70 3 110 0"/>
  ${pad(96, 37, 0.9)}${pad(222, 38, 1.05)}${pad(258, 35, 0.65)}${pad(30, 36, 0.7)}
  ${empty ? '<g class="fs-lotus" transform="translate(222 34)"><path d="M0 0c-14 0-22-6-24-14 9 0 16 3 20 8-2-9 0-16 4-22 4 6 6 13 4 22 4-5 11-8 20-8C22-6 14 0 0 0z"/></g>' : '<g class="fs-bubble"><circle cx="112" cy="112" r="3"/><circle cx="118" cy="96" r="2"/><circle cx="208" cy="120" r="2.500"/><circle cx="203" cy="102" r="3.500"/></g>'}
  <g class="fs-reed"><path d="M82 34V6M90 34V14M242 34V10M250 34V4"/><path class="fs-head" d="M82 12V2M90 19v-8M242 15V6M250 10V0"/></g>
</svg>`;
