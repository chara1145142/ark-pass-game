// 通行证的品质与磨损：名称、颜色、等级，以及由种子画出的固定伤痕。不依赖 three.js，平面画面也能用。
/** 五档从低到高。界面上不写品质名，只显示星星。 */
export const TIERS = ['common', 'rare', 'epic', 'legendary', 'ultimate'];
export const TIER_NAME = { common: '★★', rare: '★★★', epic: '★★★★', legendary: '★★★★★', ultimate: '★★★★★★' };
export const TIER_COLOR = { common: '#d5dae1', rare: '#6ea6ee', epic: '#b988f2', legendary: '#ffc64d', ultimate: '#ff4038', prism: '#f1f5fb' };
/** 棱彩版的一段彩虹，从左到右。星级标签和分享图上的星星用。 */
export const PRISM_TINTS = ['#ff9dbd', '#ffc08a', '#ffe88c', '#8eebc4', '#8fcaff', '#c9b1ff'];
/** 6 星卡有红色和白色棱彩两种，棱彩版的颜色和款式另有一套：FINISHES、TIER_COLOR 用 toneOf() 的结果去查，class 用 tierClass()。card 是图鉴里的卡。 */
export const toneOf = (card) => (card?.prism ? 'prism' : card?.rarity || 'common');
export const tierClass = (card, rarity = card?.rarity || 'common') => `r-${rarity}${card?.prism ? ' prism' : ''}`;
export const rankOf = (rarity) => Math.max(0, TIERS.indexOf(rarity));

/** 卡面款式：按官方星级模板查表（1–3 星共用 low，4/5/6 星各自一套；大隐藏只有固定的猩红/殿堂基础款）。顺序对应该星级模板的普通特殊效果，素面为 0。 */
export const FINISHES = {
  low: ['素面', '流光', '珠光', '星点', '柔晕'],
  star4: ['素面', '镭射', '水纹', '立体', '光栅'],
  star5: ['素面', '极光', '星河', '碎冰', '虹彩'],
  star6: ['素面', '星轨', '镜湖', '引力', '熔金'],
  crimson: ['猩红'],
  prism: ['殿堂'],
};

/** 大隐藏标签：1 猩红基础款，2 殿堂基础款。 */
export const hiddenLabel = (hidden) => (Number(hidden) === 1 ? '猩红' : Number(hidden) === 2 ? '殿堂' : '');

/** 按官方星级决定走哪套普通特殊模板。 */
export const finishGroupOf = (card) => {
  const stars = Number(card?.stars) || 0;
  return stars >= 6 ? 'star6' : stars === 5 ? 'star5' : stars === 4 ? 'star4' : 'low';
};

/**
 * 这张卡是哪种款式，抽到时由服务器定下、记在 item.finish 里；没有 item（图鉴预览）就是默认款。
 * 本站（本地合并）历史实例从未记录过种子工艺，早先没记 finish 的旧卡统一按默认款（0）显示，
 * 与服务端 shouldAutoSell 只对 item.finish 非空的卡豁免自动售卖保持一致。
 */
export function finishOf(rarity, item, seed) {
  if (!item) return 0;
  const own = Number(item.finish ?? -1);
  if (own >= 0) return own < 5 ? own : 0;
  return 0;
}

/** 展示用款式名：大隐藏优先（猩红/殿堂），否则按官方星级模板查 item.finish。 */
export function finishNameOf(card, item) {
  const hidden = Number(item?.hidden) || 0;
  if (hidden > 0) return hiddenLabel(hidden);
  const finish = finishOf(card?.rarity, item, 0);
  return FINISHES[finishGroupOf(card)]?.[finish] || '';
}

// ---------- 磨损 ----------

/** 磨损等级，low 是下限；磨损值 0–1，越小越新。 */
export const WEAR_GRADES = [
  { low: 0, name: '崭新' },
  { low: 0.07, name: '近新' },
  { low: 0.15, name: '轻微磨损' },
  { low: 0.38, name: '明显磨损' },
  { low: 0.65, name: '严重磨损' },
  { low: 0.85, name: '战痕累累' },
];
export const wearGrade = (wear) => WEAR_GRADES.filter((grade) => wear >= grade.low).pop().name;

/** 由卡号和钢印号算出的固定种子：同一张卡每次看到的伤痕都一样，别人看到的也一样。 */
export function seedOf(text) {
  let hash = 2166136261;
  for (const char of String(text)) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
  return (hash >>> 0) % 1000003;
}

function randomOf(seed) {
  let a = seed + 0x6d2b79f5;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 画划痕。line(kind, alpha, width, points) 负责落笔，kind 是 0 细划痕、1 露底的深划痕、2 蹭花。
 * 坐标以 700×1400 的卡面为准。磨边、褪色和污渍是大面积的，由着色器按同一个种子算。
 */
function drawMarks(seed, wear, line) {
  const random = randomOf(seed);
  const between = (low, high) => low + (high - low) * random();
  // 细划痕：多数顺着抽插卡套的方向，少数横着。
  for (let i = Math.round(wear ** 0.8 * 190); i > 0; i--) {
    const long = 24 + random() ** 3 * 520;
    const angle = (random() < 0.72 ? Math.PI / 2 : 0) + between(-0.42, 0.42);
    const [x, y] = [between(-40, 740), between(-60, 1460)];
    const [dx, dy] = [Math.cos(angle) * long, Math.sin(angle) * long];
    const bow = between(-0.05, 0.05);
    line(0, between(0.12, 0.35 + wear * 0.55), between(0.7, 1.5), [[x, y], [x + dx / 2 - dy * bow, y + dy / 2 + dx * bow], [x + dx, y + dy]]);
  }
  // 蹭花：一小片平行的细痕。
  for (let i = Math.round(Math.max(0, wear - 0.1) * 17); i > 0; i--) {
    const [x, y, angle, spread] = [between(20, 680), between(20, 1380), between(0, Math.PI), between(24, 90)];
    for (let n = 0; n < 26; n++) {
      const [ox, oy, long] = [between(-spread, spread), between(-spread, spread), between(14, 60)];
      line(2, between(0.12, 0.4), between(1, 3), [[x + ox, y + oy], [x + ox + Math.cos(angle) * long, y + oy + Math.sin(angle) * long]]);
    }
  }
  const jagged = (from, to, steps, shake) => Array.from({ length: steps + 1 }, (_, n) => {
    const t = n / steps;
    const loose = n && n < steps ? shake : 0;
    return [from[0] + (to[0] - from[0]) * t + between(-loose, loose), from[1] + (to[1] - from[1]) * t + between(-loose, loose)];
  });
  for (let i = Math.round(Math.max(0, wear - 0.22) * 20); i > 0; i--) {
    const long = between(50, 90 + wear * 330);
    const angle = between(0, Math.PI);
    const [x, y] = [between(0, 700), between(0, 1400)];
    line(1, between(0.6, 1), between(1.1, 1.4 + wear * 2), jagged([x, y], [x + Math.cos(angle) * long, y + Math.sin(angle) * long], 7, 2.6));
  }
  // 磨损很重的卡，角上会有一两道折痕。
  for (let i = wear > 0.85 ? 2 : wear > 0.65 ? 1 : 0; i > 0; i--) {
    const [left, top] = [random() < 0.5, i === 2 || random() < 0.4];
    const [a, b] = [between(110, 260), between(120, 300)];
    const crease = jagged([left ? a : 700 - a, top ? 0 : 1400], [left ? 0 : 700, top ? b : 1400 - b], 16, 3);
    line(2, 0.75, 15, crease);
    line(1, 1, 2.6, crease);
  }
}

function stroke(ctx, points) {
  ctx.beginPath();
  points.forEach(([x, y], index) => (index ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
}

function blank(width, height) {
  const ctx = Object.assign(document.createElement('canvas'), { width, height }).getContext('2d');
  ctx.lineCap = ctx.lineJoin = 'round';
  return ctx;
}

/** 给着色器用的伤痕图：红、绿、蓝分别是细划痕、深划痕、蹭花。 */
export function marksOf(seed, wear) {
  const ctx = blank(700, 1400);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 700, 1400);
  ctx.globalCompositeOperation = 'lighter';
  drawMarks(seed, wear, (kind, alpha, width, points) => {
    ctx.strokeStyle = `rgba(${['255,0,0', '0,255,0', '0,0,255'][kind]},${alpha})`;
    ctx.lineWidth = width;
    stroke(ctx, points);
  });
  return ctx.canvas;
}

/** 没有 WebGL 时盖在平面卡面上的划痕。 */
export function flatMarks(seed, wear) {
  const ctx = blank(700, 1400);
  drawMarks(seed, wear, (kind, alpha, width, points) => {
    ctx.strokeStyle = `rgba(236,234,226,${alpha * [0.4, 0.9, 0.2][kind]})`;
    ctx.lineWidth = width;
    stroke(ctx, points);
  });
  return ctx.canvas;
}

/** 官方星级配色（与卡面右上角星标胶囊一致）：1 银灰、2 银白、3 稀有蓝、4 稀有紫、5 标准暖金、6 亮金。大隐藏统一亮金。 */
export const OFFICIAL_STAR_HEX = { 1: '#c4ccd4', 2: '#e2eaf0', 3: '#6ec3ff', 4: '#c69cff', 5: '#f2c138', 6: '#ffe14d' };
export const HIDDEN_STAR_HEX = '#ffe14d';
export const officialStars = (card, fallback = 3) => {
  const s = Number(card?.stars);
  return Number.isFinite(s) && s >= 1 && s <= 6 ? Math.round(s) : fallback;
};
export const starsText = (card, fallback = 3) => '★'.repeat(officialStars(card, fallback));
export const starClass = (card, fallback = 3) => (Number(card?.hidden) > 0 ? 'ostars-hidden' : `ostars-${officialStars(card, fallback)}`);

/** 阶段状态：精一 / 精二（特殊六星卡面使用精二立绘，标为精二·猩红 / 精二·棱彩）。 */
export const stageStatusText = (card) => ({ 1: '精一', 2: '精二', 3: '精二·猩红', 4: '精二·棱彩' }[Number(card?.stage)] || '');
export const stageShortText = (card) => ({ 1: '精一', 2: '精二', 3: '猩红', 4: '棱彩' }[Number(card?.stage)] || '');

/** 卡池内部抽取权重桶名称（概率计算与自动售卖按权重桶走，与卡片右上角官方星级标注区分）。 */
export const TIER_BUCKET_LABEL = { common: '普通档', rare: '稀有档', epic: '史诗档', legendary: '传说档', ultimate: '六星特别档' };
