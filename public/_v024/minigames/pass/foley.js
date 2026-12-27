// 开盒音效：全部用 WebAudio 现场合成，没有音频文件。开关状态记在 localStorage。
const RATE = 44100;
const MUTED_KEY = 'ark-reveal-muted';
const LENGTHS = {
  lift: 400, grip: 145, fiber: 66, rip: 165, pop: 190, slide: 585, flip: 290, on: 290,
  common: 760, rare: 1040, epic: 1350, legendary: 1720, ultimate: 1980,
};
const TUNED = new Set(['on', 'common', 'rare', 'epic', 'legendary', 'ultimate']);
const frames = (ms) => Math.round((ms * RATE) / 1000);
const jitter = (amount) => (Math.random() * 2 - 1) * amount;

/** 合成一个音效。position 是 0–1 的左右位置，只有撕封条用得到。 */
function render(context, name, position) {
  const size = frames(LENGTHS[name]);
  const buffer = context.createBuffer(2, size, RATE);
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);

  // 基本发声单元：q 为 0 时是衰减正弦，大于 0 时是带通噪声。
  function band(at, length, hz, level, pan, q = 0, attack = 0.7) {
    const start = frames(at);
    const count = Math.min(frames(length), size - start);
    if (count <= 0) return;
    const rise = frames(attack) || 1;
    const angle = (2 * Math.PI * hz) / RATE;
    const alpha = q ? Math.sin(angle) / (2 * q) : 0;
    const b = alpha / (1 + alpha);
    const a1 = (2 * Math.cos(angle)) / (1 + alpha);
    const a2 = (alpha - 1) / (1 + alpha);
    const fall = Math.exp((q ? -3.8 : -5.5) / Math.max(1, count - rise));
    const gain = Math.sqrt(3 * b);
    const toLeft = level * Math.sqrt(0.5 - pan * 0.5);
    const toRight = level * Math.sqrt(0.5 + pan * 0.5);
    let env = 1;
    let y = 0;
    let previous = q ? 0 : -Math.sin(angle);
    let x1 = 0;
    let x2 = 0;
    for (let i = 0; i < count; i++) {
      const x = q ? Math.random() * 2 - 1 : 0;
      const next = a1 * y + a2 * previous + gain * (x - x2);
      x2 = x1;
      x1 = x;
      previous = y;
      y = next;
      if (i >= rise) env *= fall;
      const sample = y * env * Math.min(1, i / rise, (count - 1 - i) / 50);
      left[start + i] += sample * toLeft;
      right[start + i] += sample * toRight;
    }
  }
  function tap(at, pitch, level, pan = 0) {
    band(at, 78, pitch, level, pan);
    band(at, 37, pitch * 1.82, level * 0.62, pan + 0.05);
    band(at, 28, 1350, level * 0.49, pan, 0.85);
    band(at, 13, 4610, level * 0.28, pan, 1.25);
  }
  function rub(at, ms, level, from, to, pitch = 1) {
    band(at, ms, 720 * pitch, level * 0.72, from, 0.68, ms * 0.31);
    band(at + ms * 0.17, ms * 0.83, 2450 * pitch, level * 0.62, to, 0.85, ms * 0.32);
    for (let i = 0; i < ms / 13; i++) {
      const t = (i + Math.random()) / (Math.ceil(ms / 13) + 1);
      band(at + t * ms, 18 + jitter(10), (3720 + jitter(1900)) * pitch, level * (0.59 + jitter(0.33)) * Math.sin(t * Math.PI), from + (to - from) * t, 1.35);
    }
  }
  function metal(at, pitch, level, pan, ms) {
    band(at, 22, pitch * 1.8, level * 0.71, pan, 1.9);
    band(at, ms, pitch, level, pan);
    band(at, ms * 0.81, pitch * 1.51, level * 0.68, pan - 0.1);
    band(at, ms * 0.54, pitch * 2.44, level * 0.39, pan + 0.1);
  }
  function glass(at, pitch, level, pan, ms) {
    band(at, 41, 1190, level * 0.19, pan, 1.1, 3);
    band(at, ms, pitch, level, pan, 0, 6);
    band(at + 9, ms * 0.88, pitch * 1.004, level * 0.33, -pan, 0, 18);
    band(at, ms * 0.62, pitch * 2.012, level * 0.38, pan, 0, 4);
    band(at, ms * 0.29, pitch * 3.91, level * 0.17, -pan, 0, 2);
  }

  switch (name) {
    case 'lift':
      rub(0, 304, 0.057, -0.38, 0.17, 0.77);
      rub(84, 241, 0.039, 0.18, 0.39, 1.16);
      tap(238, 342, 0.052, 0.26);
      band(259, 91, 608, 0.023, 0.23, 1.8);
      break;
    case 'grip':
      rub(0, 110, 0.043, -0.46, -0.24);
      tap(28, 563, 0.082, -0.38);
      band(71, 35, 4190, 0.05, -0.34, 1.5);
      break;
    case 'fiber': {
      const pan = (position - 0.5) * 1.05;
      band(0, 55, 1160 + jitter(330), 0.036, pan, 1.15);
      band(4, 29, 2750 + jitter(820), 0.057, pan, 1.35);
      band(10 + jitter(6), 19, 5410 + jitter(1020), 0.035, pan, 2.1);
      break;
    }
    case 'rip':
      rub(0, 99, 0.065, 0.32, 0.58, 1.36);
      tap(22, 604, 0.119, 0.48);
      band(29, 69, 3890, 0.086, 0.49, 1.12);
      break;
    case 'pop':
      tap(0, 238, 0.144);
      band(5, 81, 807, 0.09, -0.11, 2.6);
      rub(16, 127, 0.036, -0.09, 0.31, 0.91);
      tap(61, 511, 0.046, 0.29);
      break;
    case 'slide':
      rub(0, 415, 0.056, 0.29, -0.41, 0.74);
      rub(73, 337, 0.045, -0.16, 0.25, 1.18);
      metal(301, 1803, 0.047, -0.26, 180);
      metal(346, 2172, 0.032, -0.13, 180);
      break;
    case 'flip':
      band(0, 189, 548, 0.047, -0.47, 0.68, 56);
      band(53, 167, 1350, 0.031, 0.43, 0.97, 60);
      tap(143, 463, 0.068, 0.4);
      metal(149, 1540, 0.023, 0.43, 128);
      break;
    case 'on':
      glass(0, 659.26, 0.056, 0, 265);
      break;
    // 五档品质共用一组 D / A 和声，档次越高声部越多、铺得越开。
    case 'common':
      rub(0, 148, 0.025, -0.19, 0.18);
      glass(4, 293.66, 0.095, -0.18, 628);
      glass(82, 440, 0.069, 0.22, 632);
      break;
    case 'rare':
      rub(0, 233, 0.024, -0.46, 0.4);
      band(13, 470, 1950, 0.019, -0.36, 0.73, 113);
      glass(5, 293.66, 0.086, -0.24, 816);
      glass(63, 440, 0.071, 0.28, 830);
      glass(139, 659.26, 0.052, -0.28, 787);
      glass(207, 880, 0.036, 0.4, 743);
      break;
    case 'epic':
      rub(0, 280, 0.027, -0.48, 0.3);
      band(12, 574, 1430, 0.014, -0.52, 0.94, 137);
      band(47, 537, 2780, 0.014, 0.48, 1.12, 180);
      band(0, 783, 146.83, 0.081, 0, 0, 8);
      glass(4, 293.66, 0.073, -0.16, 982);
      glass(54, 369.99, 0.053, 0.3, 933);
      glass(116, 440, 0.061, -0.29, 912);
      glass(165, 587.33, 0.05, 0.12, 965);
      glass(256, 739.99, 0.041, 0.44, 910);
      glass(347, 987.77, 0.03, -0.34, 953);
      break;
    // 6 星在 5 星的和声上再垫一记低音，尾巴上多三个高音。
    case 'ultimate':
      band(0, 1500, 55, 0.09, 0, 0, 5);
      band(30, 1300, 110, 0.05, 0.1, 0, 26);
      glass(742, 2349.32, 0.017, -0.4, 980);
      glass(838, 2959.96, 0.012, 0.46, 940);
      glass(936, 3520, 0.009, 0, 900);
    // 不 break，接着响 5 星的。
    case 'legendary':
      band(0, 461, 73.42, 0.079, 0, 0, 3.5);
      band(2, 1070, 146.83, 0.071, 0, 0, 13);
      band(67, 860, 220, 0.045, -0.14, 0, 48);
      rub(0, 343, 0.023, -0.56, 0.32);
      band(44, 735, 1100, 0.016, -0.55, 1.28, 196);
      band(112, 690, 3200, 0.014, 0.57, 1.65, 203);
      glass(6, 293.66, 0.075, -0.25, 1180);
      glass(68, 440, 0.061, 0.25, 1125);
      glass(126, 587.33, 0.054, -0.46, 1190);
      glass(213, 739.99, 0.041, 0.43, 1205);
      glass(272, 880, 0.038, -0.2, 1208);
      glass(373, 1174.66, 0.031, 0.14, 1250);
      glass(521, 1479.98, 0.019, -0.57, 947);
      glass(622, 1760, 0.015, 0.59, 980);
      break;
  }

  // 左右声道互相补一点短回声，再压限并收尾，避免爆音。
  const echoLeft = frames(7.3);
  const echoRight = frames(11.8);
  for (let i = 0; i < size; i++) {
    const fade = Math.min(1, (size - i - 1) / 150);
    left[i] = 0.234 * Math.tanh((left[i] + (i >= echoLeft ? right[i - echoLeft] * 0.113 : 0)) / 0.234) * fade;
    right[i] = 0.234 * Math.tanh((right[i] + (i >= echoRight ? left[i - echoRight] * 0.097 : 0)) / 0.234) * fade;
  }
  return buffer;
}

const cache = new Map();
const sources = new Set();
let context;
let muted = false;
let tooth = -1;
let lastFiber = 0;
try {
  muted = localStorage.getItem(MUTED_KEY) === '1';
} catch { /* 隐私模式下读不到，按默认开声音 */ }

function stop(source) {
  sources.delete(source);
  try {
    source.stop();
  } catch { /* 已经停了 */ }
}

export const foley = {
  get muted() {
    return muted;
  },
  /** 浏览器要求在用户操作之后才能出声，开动画时先调一次。 */
  unlock() {
    if (muted) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    context ||= new Audio({ latencyHint: 'interactive' });
    if (context.state !== 'running') context.resume().catch(() => {});
  },
  toggle() {
    muted = !muted;
    try {
      localStorage.setItem(MUTED_KEY, muted ? '1' : '0');
    } catch { /* 存不了就只在本次生效 */ }
    if (muted) for (const source of [...sources]) stop(source);
    else {
      this.unlock();
      this.play('on');
    }
    return muted;
  },
  play(name, position = 0.5) {
    if (muted || !context || !LENGTHS[name]) return;
    const varied = name === 'fiber';
    let buffer = cache.get(name);
    if (!buffer) {
      buffer = render(context, name, position);
      if (!varied) cache.set(name, buffer);
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = TUNED.has(name) ? 1 : 1 + jitter(name === 'fiber' ? 0.15 : 0.048);
    if (sources.size >= 10) stop(sources.values().next().value);
    source.onended = () => sources.delete(source);
    source.connect(context.destination);
    source.start();
    sources.add(source);
  },
  /** 撕封条：进度每走过一格出一声纤维断裂。 */
  tear(progress) {
    if (muted || !context) return;
    const step = Math.floor(Math.min(1, Math.max(0, progress)) * 32);
    if (step < tooth) tooth = -1;
    const now = context.currentTime;
    if (step <= tooth || now - lastFiber < 0.031) return;
    tooth = step;
    lastFiber = now;
    this.play('fiber', progress);
  },
};
