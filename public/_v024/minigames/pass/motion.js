// 页面切换的过渡：先截下旧画面，换好内容后新旧两张一起滑动。换内容再慢，动起来也是顺的。
// 浏览器不支持 View Transitions 时，只让新页面滑入。
const root = document.documentElement;
const still = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = null;

/** update 负责换内容；go 是方向：next 往后、prev 往前、in 进下一级、out 回上一级、fade 原地换。 */
export function glide(update, go = 'fade') {
  if (still.matches || document.hidden) {
    update();
    return;
  }
  root.dataset.go = go;
  const mark = {};
  current = mark;
  const done = () => {
    if (current === mark) delete root.dataset.go;
  };
  if (document.startViewTransition) {
    const run = document.startViewTransition(update);
    // 连着点会打断上一次，这不算出错；换内容时真出的错照样报出来。
    run.ready.catch(() => {});
    run.finished.then(done, done);
    return;
  }
  update();
  setTimeout(done, 340);
}

/** 导航栏上跟着当前页滑动的底块；中途拉长一点，像被带过去的。 */
export function createTabGlide(bar) {
  const glider = document.createElement('i');
  glider.className = 'tab-glide';
  glider.setAttribute('aria-hidden', 'true');
  bar.prepend(glider);
  let link = null;
  let at = 0;
  const place = () => {
    if (!link?.offsetWidth) return;
    at = link.offsetLeft;
    glider.style.width = `${link.offsetWidth}px`;
    glider.style.transform = `translateX(${at}px)`;
  };
  new ResizeObserver(place).observe(bar);
  return (next) => {
    const from = at;
    const known = Boolean(link);
    link = next;
    place();
    if (!known || from === at || still.matches) return;
    const far = Math.min(1.7, 1 + Math.abs(at - from) / 420);
    glider.getAnimations().forEach((animation) => animation.cancel());
    glider.animate([
      { transform: `translateX(${from}px)` },
      { transform: `translateX(${from + (at - from) * 0.55}px) scaleX(${far})`, offset: 0.42 },
      { transform: `translateX(${at}px)` },
    ], { duration: 420, easing: 'cubic-bezier(.3, .7, .2, 1)' });
  };
}

// ---------- 系统栏 ----------

let themeDark = true;
let covered = false;

function paintBars() {
  const dark = themeDark || covered;
  document.querySelector('meta[name="theme-color"]:not([media])')?.setAttribute('content', dark ? '#16191e' : '#ffffff');
  window.ArkApp?.setDark(dark);
}

/** 浏览器地址栏和安卓 APP 的系统栏跟随主题。 */
export function setSystemBars(dark) {
  themeDark = dark;
  paintBars();
}

/** 检视、开盒这类全屏深色画面打开时系统栏也变深，关掉再换回来。 */
export function coverSystemBars(on) {
  covered = on;
  paintBars();
}
