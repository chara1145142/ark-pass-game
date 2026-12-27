// CSS 提取器：postcss 解析。每条规则/at 规则都是机械单元；顶层节点再按注释划成「段(section)」供语义描述。
import postcss from 'postcss';
import selectorParser from 'postcss-selector-parser';
import { UnitSink, clip } from './common.mjs';

const SECTION_MAX_LINES = 110;

/** 顶层规则的签名，用来记住长段的切分点 */
const sigOf = (kind, selector, name) => (kind === 'rule' ? selector.replace(/\s+/g, ' ').trim() : name);

/** 从上一份索引里取出各样式表长段的切分点：文件 → Set(段标题 + 签名 + 第几次出现) */
export function cssSplitsOf(prev) {
  const out = new Map();
  if (!prev) return out;
  const base = (s) => s.name.replace(/ · 第\d+部分$/, '');
  const sections = prev.units.filter((u) => u.kind === 'section' && u.file.endsWith('.css'));
  for (const s of sections) if (!out.has(s.file)) out.set(s.file, new Set());
  const byId = new Map(sections.map((s) => [s.id, s]));
  const seen = new Map();
  for (const u of prev.units.filter((x) => byId.has(x.parent) && ['rule', 'atrule'].includes(x.kind) && !x.ctx).sort((a, b) => a.start - b.start)) {
    const s = byId.get(u.parent);
    const key = `${base(s)}\u0000${sigOf(u.kind, u.selector || '', u.name)}`;
    const n = (seen.get(`${u.file}\u0000${key}`) || 0) + 1;
    seen.set(`${u.file}\u0000${key}`, n);
    if (u.start === s.start && / · 第(?!1部分)\d+部分$/.test(s.name)) out.get(u.file).add(`${key}\u0000${n}`);
  }
  return out;
}

export function extractCss(file, text, { lineOffset = 0, parentId = null, splits = null } = {}) {
  const sink = new UnitSink(file);
  const refs = { customProps: [], varUses: [], keyframes: [], animationUses: [], urls: [], media: [], classTokens: [], idTokens: [], imports: [] };
  let root;
  try {
    root = postcss.parse(text, { from: undefined });
  } catch (error) {
    return { units: [], refs, error: String(error.message || error) };
  }
  const starts = new Map();
  const L = (node) => { if (!starts.has(node)) starts.set(node, node.source.start.line + lineOffset); return starts.get(node); };
  const LE = (node) => node.source.end.line + lineOffset;
  const ctxOf = (node) => {
    const chain = [];
    for (let p = node.parent; p && p.type !== 'root'; p = p.parent) {
      if (p.type === 'atrule') chain.unshift(`@${p.name} ${clip(p.params, 80)}`.trim());
      else if (p.type === 'rule') chain.unshift(clip(p.selector, 60));
    }
    return chain;
  };

  // —— 划段：每个顶层注释开启新段；过长的段在顶层节点边界处再切。
  // 以前切过的沿用旧切点，这样插入几行不会让后面每一部分都错位；没切过的放宽到两倍才切。
  const limit = splits ? SECTION_MAX_LINES * 2 : SECTION_MAX_LINES;
  const seenSig = new Map();
  const top = root.nodes;
  const sections = [];
  let cur = null;
  const open = (title, node, auto) => {
    cur = { title, start: L(node), end: LE(node), auto, part: 1 };
    sections.push(cur);
  };
  for (const node of top) {
    if (node.type === 'comment') {
      open(clip(node.text.replace(/^[\s\-=*]+|[\s\-=*]+$/g, ''), 70) || '(comment)', node, false);
      continue;
    }
    if (!cur) {
      open('(文件开头)', node, true);
      continue;
    }
    const wouldSpan = LE(node) - cur.start + 1;
    const key = `${cur.baseTitle || cur.title}\u0000${sigOf(node.type, node.selector || '', `@${node.name} ${clip(node.params || '', 70)}`.trim())}`;
    seenSig.set(key, (seenSig.get(key) || 0) + 1);
    const planned = splits && splits.has(`${key}\u0000${seenSig.get(key)}`);
    if (planned || (wouldSpan > limit && cur.end > cur.start && (cur.end - cur.start + 1) >= 25)) {
      const prev = cur;
      open(prev.title, node, prev.auto);
      cur.baseTitle = prev.baseTitle || prev.title;
      cur.part = prev.part + 1;
      prev.baseTitle = cur.baseTitle;
      continue;
    }
    cur.end = LE(node);
  }
  const sectionUnits = sections.map((s) => sink.add({
    kind: 'section',
    name: s.baseTitle ? `${s.baseTitle} · 第${s.part}部分` : s.title,
    start: s.start, end: s.end, parent: parentId, describe: true,
  }));
  const sectionAt = (line) => {
    for (const u of sectionUnits) if (line >= u.start && line <= u.end) return u.id;
    return parentId;
  };

  const tokenize = (rule, line) => {
    try {
      selectorParser((selectors) => {
        selectors.walkClasses((c) => refs.classTokens.push({ name: c.value, line }));
        selectors.walkIds((c) => refs.idTokens.push({ name: c.value, line }));
      }).processSync(rule.selector);
    } catch { /* 非常规选择器（如 keyframes 的 from/to/百分比）忽略 */ }
  };

  root.walk((node) => {
    if (node.type === 'rule') {
      const chain = ctxOf(node);
      const inKeyframes = chain.some((c) => /^@(-\w+-)?keyframes\b/.test(c));
      const decls = node.nodes.filter((n) => n.type === 'decl').length;
      sink.add({
        kind: 'rule', name: clip(node.selector, 80), start: L(node), end: LE(node), parent: sectionAt(L(node)),
        describe: false, selector: node.selector.replace(/\s+/g, ' ').trim(), ctx: chain.length ? chain : undefined, decls,
        keyframeStep: inKeyframes || undefined,
      });
      if (!inKeyframes) tokenize(node, L(node));
    } else if (node.type === 'atrule') {
      const chain = ctxOf(node);
      sink.add({
        kind: 'atrule', name: `@${node.name} ${clip(node.params, 70)}`.trim(), start: L(node), end: LE(node),
        parent: sectionAt(L(node)), describe: false, ctx: chain.length ? chain : undefined,
        rules: node.nodes ? node.nodes.length : undefined,
      });
      if (/keyframes$/.test(node.name)) refs.keyframes.push({ name: node.params.trim(), line: L(node) });
      if (node.name === 'media' || node.name === 'supports' || node.name === 'container') refs.media.push({ at: node.name, params: node.params.replace(/\s+/g, ' ').trim(), line: L(node) });
      if (node.name === 'import') refs.imports.push({ params: node.params, line: L(node) });
    } else if (node.type === 'decl') {
      if (!node.prop.startsWith('--') && !/var\(|url\(/.test(node.value) && !/^animation(-name)?$/.test(node.prop)) return;
      const line = L(node);
      const owner = node.parent && node.parent.type === 'rule' ? node.parent.selector.replace(/\s+/g, ' ').trim() : '';
      if (node.prop.startsWith('--')) {
        refs.customProps.push({ name: node.prop, value: clip(node.value, 100), selector: clip(owner, 80), ctx: ctxOf(node).filter((c) => c.startsWith('@')), line });
      }
      const varRe = /var\(\s*(--[\w-]+)/g;
      let m;
      while ((m = varRe.exec(node.value))) refs.varUses.push({ name: m[1], line });
      const urlRe = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
      while ((m = urlRe.exec(node.value))) refs.urls.push({ url: m[2], prop: node.prop, line });
      if (node.prop === 'animation' || node.prop === 'animation-name') refs.animationUses.push({ value: clip(node.value, 100), selector: clip(owner, 80), line });
    }
  });

  return { units: sink.units, refs };
}
