// 机械提取驱动：清点全部文件 → 逐个解析 → 交叉引用 → 写出 data/index.json，并把已有说明对应到新条目（data/semantic.json）。
// 一般不单独运行，由 update.mjs 调用。
import fs from 'node:fs';
import path from 'node:path';
import sizeOf from 'image-size';
import { ROOT, DATA_DIR, SELF_DIR, IMAGE_EXT, extOf, abs, readText, uncoveredLines, clip, sha256, readJson, writeJson } from './lib/common.mjs';
import { git, inventory } from './lib/inventory.mjs';
import { textHash, factsHash, syncSemantic } from './lib/semantic.mjs';
import { extractJs, FILE_REF_RE } from './lib/js.mjs';
import { extractCss, cssSplitsOf } from './lib/css.mjs';
import { extractHtml } from './lib/html.mjs';
import { extractSql } from './lib/sql.mjs';
import {
  extractJson, extractCsv, extractMarkdown, extractEnv, extractGitignore, extractIni, extractNginx,
  extractShell, extractPython, extractWholeFile, zipEntries,
} from './lib/data.mjs';

/* ============ 1. 清点 ============ */
const { files: tracked, uncommitted } = inventory();
const head = git(['rev-parse', 'HEAD']).trim();
const branch = git(['rev-parse', '--abbrev-ref', 'HEAD']).trim();
const INDEX_FILE = path.join(DATA_DIR, 'index.json');
const prev = fs.existsSync(INDEX_FILE) ? readJson(INDEX_FILE) : null;
// 图片内容没变就沿用上次读到的宽高，不必每次重读几百 MB
const cssSplits = cssSplitsOf(prev);
const knownImage = new Map((prev ? prev.files : []).filter((f) => f.image && f.image.w).map((f) => [f.oid, f.image]));

/* ============ 2. 分类 ============ */
const FRONT = 'public/_v024/minigames/pass';
function categoryOf(p) {
  if (p.startsWith('app/')) return 'backend';
  if (p.startsWith(`${FRONT}/media/`)) return 'assets';
  if (p.startsWith('public/')) return 'frontend';
  if (p.startsWith('data/')) return 'data';
  if (p.startsWith('sql/')) return 'sql';
  if (p.startsWith('deploy/')) return 'deploy';
  if (p.startsWith('design/')) return IMAGE_EXT.has(extOf(p)) ? 'design-assets' : 'design';
  return 'meta';
}
function typeOf(p) {
  const ext = extOf(p);
  const base = p.split('/').pop();
  if (IMAGE_EXT.has(ext)) return 'image';
  if (/\/vendor\/.+\.min\.js$/.test(p)) return 'other'; // 第三方压缩库只登记整个文件
  if (ext === 'js' || ext === 'mjs' || ext === 'cjs') return 'js';
  if (ext === 'css') return 'css';
  if (ext === 'html' || ext === 'htm') return 'html';
  if (ext === 'sql') return 'sql';
  if (ext === 'json' || ext === 'webmanifest') return 'json';
  if (ext === 'csv') return 'csv';
  if (ext === 'md') return 'markdown';
  if (ext === 'py') return 'python';
  if (ext === 'sh') return 'shell';
  if (ext === 'conf') return 'nginx';
  if (ext === 'service') return 'ini';
  if (ext === 'svg') return 'svg';
  if (ext === 'txt') return 'text';
  if (base === '.gitignore') return 'gitignore';
  if (base.startsWith('.env')) return 'env';
  if (/^part-\d+$/.test(ext)) return 'binary';
  return 'other';
}

/* ============ 3. 逐文件提取 ============ */
const files = [];
const units = [];
const X = {
  imports: [], exports: [], routes: [], serverHooks: [], processEvents: [], env: [], sql: [], errors: [],
  apiCalls: [], fetches: [], dom: [], events: [], storage: [], timers: [], dataset: [], globals: [],
  fileRefs: [], pathPatterns: [],
  htmlIds: [], htmlClasses: [], htmlDataAttrs: [], htmlResources: [], htmlInlineHandlers: [], htmlInputs: [],
  cssCustomProps: [], cssVarUses: [], cssKeyframes: [], cssAnimationUses: [], cssUrls: [], cssMedia: [], cssClassTokens: [], cssIdTokens: [], cssImports: [],
  sqlTables: [], sqlIndexes: [], envExample: [], iniKeys: [], nginx: [],
};
const jsStrings = new Map(); // file -> [{line,text}]
const jsLiteralCalls = new Map(); // file -> [{callee,arg,line,unit}]
const jsonValues = new Map(); // file -> parsed value
const csvData = new Map();
const texts = new Map(); // file -> {lines}

const JS_REF_MAP = { imports: 'imports', exports: 'exports', routes: 'routes', serverHooks: 'serverHooks', processEvents: 'processEvents', env: 'env', sql: 'sql', errors: 'errors', apiCalls: 'apiCalls', fetches: 'fetches', dom: 'dom', events: 'events', storage: 'storage', timers: 'timers', dataset: 'dataset', globals: 'globals', fileRefs: 'fileRefs', pathPatterns: 'pathPatterns' };
const CSS_REF_MAP = { customProps: 'cssCustomProps', varUses: 'cssVarUses', keyframes: 'cssKeyframes', animationUses: 'cssAnimationUses', urls: 'cssUrls', media: 'cssMedia', classTokens: 'cssClassTokens', idTokens: 'cssIdTokens', imports: 'cssImports' };
const HTML_REF_MAP = { ids: 'htmlIds', classes: 'htmlClasses', dataAttrs: 'htmlDataAttrs', resources: 'htmlResources', inlineHandlers: 'htmlInlineHandlers', inputs: 'htmlInputs' };
const pushRefs = (file, refs, map, extra = {}) => {
  for (const [k, rows] of Object.entries(refs || {})) {
    const table = map[k] || (X[k] ? k : null);
    if (!table) continue;
    for (const row of rows) X[table].push({ file, ...row, ...extra });
  }
};

for (const t of tracked) {
  const p = t.path;
  const type = typeOf(p);
  const entry = {
    path: p, category: categoryOf(p), type, ext: extOf(p), mode: t.mode, oid: t.oid,
    blobBytes: t.blobBytes, bytes: fs.statSync(abs(p)).size, eol: t.eol,
  };
  files.push(entry);

  if (type === 'image') {
    if (knownImage.has(t.oid)) { entry.image = knownImage.get(t.oid); continue; }
    try {
      const d = sizeOf(fs.readFileSync(abs(p)));
      entry.image = { w: d.width, h: d.height, format: d.type };
    } catch (error) { entry.image = { error: String(error.message || error) }; }
    continue;
  }
  if (type === 'binary') {
    entry.binary = true;
    const r = extractWholeFile(p, [''], { binary: true });
    r.units[0].end = 1;
    units.push(...r.units);
    entry.unitCount = 1; entry.describeCount = 1;
    continue;
  }

  const t0 = readText(p);
  entry.lines = t0.lineCount;
  if (t0.bom) entry.bom = true;
  texts.set(p, t0);
  let r;
  let coverUnits = null;
  let ignore;
  switch (type) {
    case 'js': {
      r = extractJs(p, t0.text);
      entry.parser = `acorn (${r.mode})`;
      pushRefs(p, r.refs, JS_REF_MAP);
      jsStrings.set(p, r.strings);
      jsLiteralCalls.set(p, r.literalCalls || []);
      if (r.dataLiteral) {
        entry.dataJs = true;
        try {
          const value = JSON.parse(t0.text.slice(r.dataLiteral.start, r.dataLiteral.end));
          jsonValues.set(p, value);
          const j = extractJson(p, JSON.stringify(value), t0.lines);
          for (const u of j.units) if (u.kind === 'path') { u.name = `${r.dataLiteral.target} ${u.name}`; u.id = u.id.replace('#path:', `#path:${r.dataLiteral.target} `); r.units.push(u); }
        } catch { entry.dataJsNote = '右值不是纯 JSON，未做结构推断'; }
      }
      coverUnits = r.units.filter((u) => !u.parent);
      break;
    }
    case 'css':
      r = extractCss(p, t0.text, { splits: cssSplits.get(p) });
      entry.parser = 'postcss';
      pushRefs(p, r.refs, CSS_REF_MAP);
      coverUnits = r.units.filter((u) => u.kind === 'section');
      break;
    case 'html': {
      r = extractHtml(p, t0.text);
      entry.parser = 'parse5';
      pushRefs(p, r.refs, HTML_REF_MAP);
      const strs = [];
      for (const s of r.inline.js) { pushRefs(p, s.refs, JS_REF_MAP, { inline: true }); strs.push(...s.strings); }
      for (const s of r.inline.css) pushRefs(p, s.refs, CSS_REF_MAP, { inline: true });
      if (strs.length) jsStrings.set(p, strs);
      coverUnits = r.units.filter((u) => !u.parent && !u.inline);
      break;
    }
    case 'sql':
      r = extractSql(p, t0.text, t0.lines);
      entry.parser = '手写 SQL 分词';
      pushRefs(p, { sqlTables: r.refs.tables, sqlIndexes: r.refs.indexes }, {});
      coverUnits = r.units.filter((u) => !u.parent);
      break;
    case 'json': {
      const isLock = p.endsWith('package-lock.json');
      r = extractJson(p, t0.text, t0.lines, { describePaths: !isLock });
      entry.parser = 'JSON.parse + 结构推断';
      if (isLock) r.units.find((u) => u.kind === 'file').describe = true;
      if (r.value !== undefined) jsonValues.set(p, r.value);
      break;
    }
    case 'csv':
      r = extractCsv(p, t0.text, t0.lines);
      entry.parser = 'CSV(RFC4180)';
      csvData.set(p, r);
      break;
    case 'markdown':
      r = extractMarkdown(p, t0.text, t0.lines);
      entry.parser = 'Markdown 标题';
      break;
    case 'env':
      r = extractEnv(p, t0.text, t0.lines); entry.parser = 'KEY=VALUE'; pushRefs(p, r.refs, {});
      break;
    case 'gitignore':
      r = extractGitignore(p, t0.text, t0.lines); entry.parser = '逐行';
      break;
    case 'ini':
      r = extractIni(p, t0.text, t0.lines); entry.parser = 'INI'; pushRefs(p, r.refs, {});
      break;
    case 'nginx':
      r = extractNginx(p, t0.text, t0.lines); entry.parser = 'nginx 花括号/分号'; pushRefs(p, r.refs, {});
      coverUnits = r.units.filter((u) => !u.parent);
      break;
    case 'shell':
      r = extractShell(p, t0.text, t0.lines); entry.parser = 'shell 分段';
      break;
    case 'python':
      r = extractPython(p, t0.text, t0.lines); entry.parser = r.parser || 'python';
      pushRefs(p, r.refs, JS_REF_MAP);
      coverUnits = r.units.filter((u) => !u.parent);
      break;
    default:
      r = extractWholeFile(p, t0.lines);
      entry.parser = '整文件';
  }
  if (r.error) entry.parseError = r.error;
  if (type === 'html') ignore = undefined;
  const unc = uncoveredLines(t0.lines, coverUnits || r.units, { ignore });
  entry.uncovered = unc;
  entry.unitCount = r.units.length;
  entry.describeCount = r.units.filter((u) => u.describe).length;
  units.push(...r.units);
}

// id 唯一性
{
  const seen = new Set();
  for (const u of units) {
    if (seen.has(u.id)) throw new Error(`重复的单元 id: ${u.id}`);
    seen.add(u.id);
  }
}
const fileSet = new Set(files.map((f) => f.path));
const fileByPath = new Map(files.map((f) => [f.path, f]));
const unitById = new Map(units.map((u) => [u.id, u]));

/* ============ 4. 解析引用 ============ */
const stripQuery = (s) => s.replace(/[?#].*$/, '');
function resolveRef(from, ref) {
  if (/^(https?:)?\/\//.test(ref) || /^(data|mailto|javascript|node):/.test(ref)) return { external: true };
  const clean = stripQuery(ref);
  if (!clean) return {};
  const dir = path.posix.dirname(from);
  const candidates = [];
  if (clean.startsWith('/')) {
    candidates.push(`public${clean}`, clean.slice(1));
  } else {
    candidates.push(path.posix.normalize(`${dir}/${clean}`));
    candidates.push(path.posix.normalize(clean));
    candidates.push(path.posix.normalize(`${FRONT}/${clean}`));
  }
  for (const c of candidates) if (fileSet.has(c)) return { target: c };
  return {};
}

const edges = []; // {from,to,kind,line}
const unresolved = [];
const externalDeps = [];
for (const im of X.imports) {
  const src = im.source;
  if (src.startsWith('.') || src.startsWith('/')) {
    const r = resolveRef(im.file, src);
    if (r.target) { im.target = r.target; edges.push({ from: im.file, to: r.target, kind: 'import', line: im.line }); } else unresolved.push({ file: im.file, line: im.line, ref: src, kind: 'import' });
  } else {
    im.external = true;
    externalDeps.push({ file: im.file, module: src, line: im.line });
  }
}
for (const row of X.htmlResources) {
  for (const url of row.attr === 'srcset' ? row.url.split(',').map((s) => s.trim().split(/\s+/)[0]) : [row.url]) {
    const r = resolveRef(row.file, url);
    if (r.external) { row.external = true; continue; }
    if (url.startsWith('#') || !stripQuery(url)) continue;
    if (r.target) { row.target = r.target; edges.push({ from: row.file, to: r.target, kind: `html:${row.tag}[${row.attr}]`, line: row.line }); } else if (!/^\.?\/?$/.test(stripQuery(url)) && !stripQuery(url).endsWith('/')) unresolved.push({ file: row.file, line: row.line, ref: url, kind: `html:${row.tag}[${row.attr}]` });
  }
}
for (const row of X.cssUrls) {
  const r = resolveRef(row.file, row.url);
  if (r.external) { row.external = true; continue; }
  if (r.target) { row.target = r.target; edges.push({ from: row.file, to: r.target, kind: 'css:url()', line: row.line }); } else unresolved.push({ file: row.file, line: row.line, ref: row.url, kind: 'css:url()' });
}
for (const row of X.fileRefs) {
  const r = resolveRef(row.file, row.ref);
  if (r.external) { row.external = true; continue; }
  if (r.target) { row.target = r.target; edges.push({ from: row.file, to: r.target, kind: 'js:string', line: row.line }); } else row.unresolved = true;
}

// —— JS 字符串里内嵌的 HTML 片段：href/src 引用、动态创建的 id、data-* 属性
X.jsHtmlIds = [];
X.jsHtmlDataAttrs = [];
for (const [file, strs] of jsStrings) {
  if (fileByPath.get(file).dataJs) continue;
  for (const s of strs) {
    if (!s.text.includes('<') && !s.text.includes('=')) continue;
    for (const m of s.text.matchAll(/\b(href|src|poster)\s*=\s*["']([^"'<>]+)["']/g)) {
      if (m[2].includes('${')) continue;
      const r = resolveRef(file, m[2]);
      const row = { file, line: s.line, ref: m[2], via: `html-in-js:${m[1]}` };
      if (r.external) row.external = true;
      else if (r.target) { row.target = r.target; edges.push({ from: file, to: r.target, kind: `js:html[${m[1]}]`, line: s.line }); } else row.unresolved = true;
      X.fileRefs.push(row);
    }
    for (const m of s.text.matchAll(/\bid\s*=\s*["']([^"'<>]+)["']/g)) X.jsHtmlIds.push({ file, line: s.line, id: m[1], dynamic: m[1].includes('${') || undefined });
    for (const m of s.text.matchAll(/\b(data-[a-z0-9-]+)(?:\s*=\s*["']([^"'<>]*)["'])?/g)) X.jsHtmlDataAttrs.push({ file, line: s.line, name: m[1], value: m[2] === undefined ? undefined : clip(m[2], 60) });
  }
}

// —— 文本提及：任何文本文件里出现的「仓库内其它文件的路径 / 唯一文件名」
const nonImage = files.filter((f) => f.type !== 'image');
const baseCount = new Map();
for (const f of nonImage) { const b = f.path.split('/').pop(); baseCount.set(b, (baseCount.get(b) || 0) + 1); }
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const mentionTargets = nonImage.map((f) => {
  const base = f.path.split('/').pop();
  return { file: f.path, base, re: new RegExp(`(^|[^\\w./-])(${esc(f.path)}|${esc(base)})(?![\\w-])`) };
});
const mentions = [];
for (const f of nonImage) {
  const t = texts.get(f.path);
  if (!t || f.dataJs || (f.type === 'json' && f.bytes > 20000) || f.type === 'csv') continue;
  t.lines.forEach((line, i) => {
    if (line.length > 2000) return;
    for (const mt of mentionTargets) {
      if (mt.file === f.path) continue;
      if (!line.includes(mt.base)) continue;
      const m = mt.re.exec(line);
      if (!m) continue;
      const byPath = line.includes(mt.file);
      if (!byPath && baseCount.get(mt.base) > 1) {
        // 同名文件有多个：只认同目录的那个
        if (path.posix.dirname(mt.file) !== path.posix.dirname(f.path)) continue;
      }
      mentions.push({ from: f.path, to: mt.file, line: i + 1, via: byPath ? 'path' : 'basename' });
    }
  });
}
for (const m of mentions) if (!edges.some((e) => e.from === m.from && e.to === m.to && e.line === m.line)) edges.push({ from: m.from, to: m.to, kind: `mention:${m.via}`, line: m.line });

/* ============ 5. 调用图（按名字解析，近似） ============ */
const unitsByFile = new Map();
for (const u of units) { if (!unitsByFile.has(u.file)) unitsByFile.set(u.file, []); unitsByFile.get(u.file).push(u); }
const exportedByFile = new Map();
for (const [file, list] of unitsByFile) {
  const m = new Map();
  for (const u of list) if (u.exported && !u.parent) m.set(u.name, u.id);
  exportedByFile.set(file, m);
}
for (const [file, list] of unitsByFile) {
  const callables = list.filter((u) => ['fn', 'class', 'method'].includes(u.kind));
  const byName = new Map();
  for (const u of callables) { if (!byName.has(u.name)) byName.set(u.name, []); byName.get(u.name).push(u); }
  const imported = new Map();
  for (const im of X.imports.filter((r) => r.file === file && r.target)) {
    for (const s of im.specifiers) {
      const id = exportedByFile.get(im.target)?.get(s.imported);
      if (id) imported.set(s.local, id);
    }
  }
  for (const u of list) {
    if (!u.calls) continue;
    const out = [];
    for (const name of u.calls) {
      let target = null;
      const cands = byName.get(name);
      if (cands) target = (cands.find((c) => c.parent === u.id) || cands.find((c) => c.parent === u.parent) || cands.find((c) => !c.parent) || cands[0]).id;
      else if (imported.has(name)) target = imported.get(name);
      if (target && target !== u.id && !out.includes(target)) out.push(target);
    }
    delete u.calls;
    if (out.length) u.calls = out;
  }
}
for (const u of units) for (const t of u.calls || []) { const tu = unitById.get(t); if (tu) (tu.calledBy ||= []).push(u.id); }

/* ============ 6. 专题交叉表 ============ */
// 6.1 路由 ↔ 前端调用
const routes = X.routes.map((r) => {
  const stmt = unitById.get(r.unit);
  return { ...r, handlerCalls: stmt?.calls || [] };
});
const frontCalls = [
  ...X.apiCalls.map((c) => ({ file: c.file, line: c.line, unit: c.unit, method: 'POST', path: c.literal ? `/api/${c.path}` : null, raw: c.path, via: 'api()' })),
  ...X.fetches.map((c) => {
    const m = /^\.?\/?api\/(.*)$/.exec(c.url);
    return { file: c.file, line: c.line, unit: c.unit, method: /method:\s*['"]POST/i.test(c.options) ? 'POST' : 'GET', path: m ? `/api/${m[1]}` : null, raw: c.url, via: 'fetch()' };
  }),
];
const routeMatch = (routePath, callPath) => {
  if (!callPath) return false;
  const re = new RegExp(`^${routePath.replace(/:[^/]+/g, '[^/]+')}$`);
  return re.test(callPath.replace(/\$\{[^}]*\}/g, 'X'));
};
for (const r of routes) {
  r.frontendCallers = frontCalls.filter((c) => c.method === r.method && routeMatch(r.path, c.path) && !(r.path.includes(':action') && routes.some((o) => o !== r && o.method === c.method && routeMatch(o.path, c.path)))).map((c) => ({ file: c.file, line: c.line, unit: c.unit, via: c.via }));
}
for (const c of frontCalls) {
  const hit = routes.filter((r) => r.method === c.method && routeMatch(r.path, c.path));
  c.routes = hit.map((r) => `${r.method} ${r.path}`);
}

// 6.2 环境变量
// 先解析封装函数：函数体里有 process.env[参数]，则每次用字符串字面量调用它都算一次读取。
for (const dyn of X.env.filter((e) => e.dynamic)) {
  let owner = dyn.unit ? unitById.get(dyn.unit) : null;
  while (owner && !['fn', 'method'].includes(owner.kind)) owner = owner.parent ? unitById.get(owner.parent) : null;
  if (!owner) continue;
  dyn.wrapper = owner.name;
  for (const call of (jsLiteralCalls.get(dyn.file) || [])) {
    if (call.callee !== owner.name || !/^[A-Z][A-Z0-9_]*$/.test(call.arg)) continue;
    X.env.push({ file: dyn.file, name: call.arg, line: call.line, unit: call.unit, via: `${owner.name}()` });
  }
}
const envNames = new Map();
const envOf = (n) => { if (!envNames.has(n)) envNames.set(n, { name: n, example: null, codeUses: [], mentions: [] }); return envNames.get(n); };
for (const e of X.envExample) envOf(e.name).example = { file: e.file, line: e.line, value: e.value };
for (const e of X.env) if (e.name) envOf(e.name).codeUses.push({ file: e.file, line: e.line, unit: e.unit, via: e.via });
for (const f of nonImage) {
  const t = texts.get(f.path);
  if (!t || f.type === 'js' || f.type === 'env' || f.bytes > 300000) continue;
  t.lines.forEach((line, i) => {
    for (const m of line.matchAll(/\b(ARK_[A-Z0-9_]+|NODE_ENV)\b/g)) envOf(m[1]).mentions.push({ file: f.path, line: i + 1 });
  });
}

// 6.3 SQL：表 ↔ 使用点
const tableUse = new Map();
const tOf = (n) => { if (!tableUse.has(n)) tableUse.set(n, { table: n, definedIn: [], uses: [] }); return tableUse.get(n); };
for (const t of X.sqlTables) tOf(t.table).definedIn.push({ file: t.file, line: t.line, columns: t.columns.length });
for (const s of X.sql) for (const t of s.tables) tOf(t).uses.push({ file: s.file, line: s.line, unit: s.unit, verb: s.verb });

// 6.4 class / id 索引（按目录分作用域）
const SCOPES = [FRONT, 'design/card3d-all', 'design/card3d'];
const scopeOf = (p) => SCOPES.find((s) => p.startsWith(`${s}/`)) || null;
const classIndex = {};
const idIndex = {};
for (const s of SCOPES) { classIndex[s] = Object.create(null); idIndex[s] = Object.create(null); }
const slot = (table, scope, name) => (table[scope][name] ||= { css: [], html: [], js: [] });
for (const r of X.cssClassTokens) { const s = scopeOf(r.file); if (s) slot(classIndex, s, r.name).css.push(`${r.file}:${r.line}`); }
for (const r of X.htmlClasses) { const s = scopeOf(r.file); if (s) slot(classIndex, s, r.name).html.push(`${r.file}:${r.line}`); }
for (const r of X.cssIdTokens) { const s = scopeOf(r.file); if (s) slot(idIndex, s, r.name).css.push(`${r.file}:${r.line}`); }
for (const r of X.htmlIds) { const s = scopeOf(r.file); if (s) slot(idIndex, s, r.id).html.push(`${r.file}:${r.line}`); }
for (const [file, strs] of jsStrings) {
  const s = scopeOf(file);
  if (!s || fileByPath.get(file).dataJs) continue;
  for (const str of strs) {
    const seen = new Set();
    for (const m of str.text.matchAll(/#?[A-Za-z_][\w-]*/g)) {
      const tok = m[0];
      if (seen.has(tok)) continue;
      seen.add(tok);
      if (tok.startsWith('#')) { const id = tok.slice(1); if (idIndex[s][id]) idIndex[s][id].js.push(`${file}:${str.line}`); continue; }
      if (classIndex[s][tok]) classIndex[s][tok].js.push(`${file}:${str.line}`);
    }
  }
}
for (const r of X.jsHtmlIds) {
  const s = scopeOf(r.file);
  if (!s || r.dynamic) continue;
  const e = slot(idIndex, s, r.id);
  (e.jsDefined ||= []).push(`${r.file}:${r.line}`);
}
for (const r of X.dom) {
  const s = scopeOf(r.file);
  if (!s || !r.literal) continue;
  if (r.fn === 'getElementById' && idIndex[s][r.selector]) idIndex[s][r.selector].js.push(`${r.file}:${r.line}`);
}
const uniq = (a) => [...new Set(a)];
for (const table of [classIndex, idIndex]) for (const s of SCOPES) for (const k of Object.keys(table[s])) { const e = table[s][k]; e.css = uniq(e.css); e.html = uniq(e.html); e.js = uniq(e.js); }

// 6.5 重复文件（同一 git blob）
const byOid = new Map();
for (const f of files) { if (!byOid.has(f.oid)) byOid.set(f.oid, []); byOid.get(f.oid).push(f.path); }
const duplicates = [...byOid.entries()].filter(([, v]) => v.length > 1).map(([oid, paths]) => ({ oid, bytes: fileByPath.get(paths[0]).blobBytes, paths }));
for (const d of duplicates) for (const p of d.paths) fileByPath.get(p).duplicateOf = d.paths.filter((x) => x !== p);

// 6.6 URL / 域名
const urlHosts = new Map();
for (const f of nonImage) {
  const t = texts.get(f.path);
  if (!t) continue;
  t.lines.forEach((line, i) => {
    for (const m of line.matchAll(/https?:\/\/([A-Za-z0-9.-]+)(?::\d+)?[^\s"'<>)\\]*/g)) {
      const key = `${m[1]}\u0000${f.path}`;
      if (!urlHosts.has(key)) urlHosts.set(key, { host: m[1], file: f.path, count: 0, firstLine: i + 1, sample: clip(m[0], 110) });
      urlHosts.get(key).count++;
    }
  });
}

// 6.7 数据文件里的路径型字符串 → 是否指向仓库内真实文件
const dataPathRefs = [];
const allByBase = new Map();
for (const f of files) { const b = f.path.split('/').pop(); if (!allByBase.has(b)) allByBase.set(b, []); allByBase.get(b).push(f.path); }
const flatRef = (a) => ({ file: a.file, path: a.path, total: a.total, resolved: a.resolved, distinctTargets: a.distinctTargets.size, sameNameElsewhere: a.byBasename || 0, sameNameDirs: [...a.basenameDirs], external: a.external, externalHosts: [...a.externalHosts], notInRepo: a.missing, notInRepoSamples: a.missingSamples });
const assetRefs = new Map(); // image path -> [{by, how}]
const addAssetRef = (target, by, how) => { if (!assetRefs.has(target)) assetRefs.set(target, []); const a = assetRefs.get(target); if (!a.some((x) => x.by === by && x.how === how)) a.push({ by, how }); };
function scanValue(file, v, p, acc) {
  if (typeof v === 'string') {
    if (v.length < 300 && FILE_REF_RE.test(v) && !/\s/.test(v)) {
      const key = p;
      const a = (acc[key] ||= { file, path: p, total: 0, resolved: 0, external: 0, missing: 0, distinctTargets: new Set(), missingSamples: [], externalHosts: new Set(), basenameDirs: new Set() });
      a.total++;
      const r = resolveRef(file, v);
      if (r.external) { a.external++; const h = /\/\/([^/]+)/.exec(v); if (h) a.externalHosts.add(h[1]); } else if (r.target) { a.resolved++; a.distinctTargets.add(r.target); addAssetRef(r.target, file, p); } else {
        const sameName = allByBase.get(v.split('/').pop().replace(/[?#].*$/, ''));
        if (sameName && sameName.length === 1) { a.byBasename = (a.byBasename || 0) + 1; a.basenameDirs.add(path.posix.dirname(sameName[0])); } else { a.missing++; if (a.missingSamples.length < 3) a.missingSamples.push(v); }
      }
    }
  } else if (Array.isArray(v)) {
    for (const item of v) scanValue(file, item, `${p}[]`, acc);
  } else if (v && typeof v === 'object') {
    const keys = Object.keys(v);
    const map = keys.length >= 20;
    for (const k of keys) scanValue(file, v[k], map ? `${p}.*` : `${p}.${k}`, acc);
  }
}
for (const [file, value] of jsonValues) {
  if (file.endsWith('package-lock.json')) continue;
  const acc = {};
  scanValue(file, value, '$', acc);
  for (const a of Object.values(acc)) dataPathRefs.push(flatRef(a));
}
for (const [file, c] of csvData) {
  c.header.forEach((col, i) => {
    const acc = {};
    for (const row of c.rows) scanValue(file, row[i], `列 ${col}`, acc);
    for (const a of Object.values(acc)) dataPathRefs.push(flatRef(a));
  });
}

// 6.8 路径模板（JS 里拼出来的素材路径）→ 命中的文件
for (const pp of X.pathPatterns) {
  const clean = stripQuery(pp.pattern);
  if (!/\.(png|jpe?g|webp|gif|svg|json|css|js)$/i.test(clean)) continue;
  const dir = path.posix.dirname(pp.file);
  const bases = [path.posix.normalize(`${dir}/${clean}`), path.posix.normalize(clean), path.posix.normalize(`${FRONT}/${clean}`)];
  let hits = [];
  for (const b of bases) {
    if (!b.includes('${')) continue;
    const re = new RegExp(`^${b.split(/\$\{[^}]*\}/).map(esc).join('[^/]+')}$`);
    hits = files.filter((f) => re.test(f.path)).map((f) => f.path);
    if (hits.length) break;
  }
  pp.matches = hits.length;
  for (const h of hits) addAssetRef(h, pp.file, `模板 ${pp.pattern} (L${pp.line})`);
}
for (const e of edges) if (fileByPath.get(e.to)?.type === 'image') addAssetRef(e.to, e.from, e.kind);

// 6.9 素材分组
const groups = new Map();
for (const f of files.filter((x) => x.type === 'image')) {
  const dir = path.posix.dirname(f.path);
  if (!groups.has(dir)) groups.set(dir, { dir, category: f.category, count: 0, bytes: 0, formats: {}, sizes: {}, referenced: 0, unreferenced: [], referencedBy: {}, names: [] });
  const g = groups.get(dir);
  g.count++;
  g.bytes += f.blobBytes;
  g.formats[f.ext] = (g.formats[f.ext] || 0) + 1;
  const sz = f.image && f.image.w ? `${f.image.w}x${f.image.h}` : 'unknown';
  g.sizes[sz] = (g.sizes[sz] || 0) + 1;
  g.names.push(f.path.split('/').pop());
  const refs = assetRefs.get(f.path) || [];
  f.refs = refs.length ? refs.map((r) => `${r.by} :: ${r.how}`) : undefined;
  if (refs.length) { g.referenced++; for (const r of refs) { const k = `${r.by} :: ${r.how}`; g.referencedBy[k] = (g.referencedBy[k] || 0) + 1; } } else g.unreferenced.push(f.path.split('/').pop());
}
const assetGroups = [...groups.values()].map((g) => {
  const shape = (n) => n.replace(/\d+/g, '#');
  const shapes = {};
  for (const n of g.names) shapes[shape(n)] = (shapes[shape(n)] || 0) + 1;
  const topShapes = Object.entries(shapes).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([s, n]) => ({ shape: s, n }));
  const { names, ...rest } = g;
  return { id: `${g.dir}/#assets`, ...rest, firstNames: names.slice(0, 3), lastNames: names.slice(-2), nameShapes: Object.keys(shapes).length > 6 ? topShapes : Object.entries(shapes).map(([s, n]) => ({ shape: s, n })), unreferencedCount: g.unreferenced.length, unreferenced: g.unreferenced.slice(0, 40) };
});

// 6.10 入度：谁引用了这个文件
const inbound = new Map();
for (const e of edges) { if (!inbound.has(e.to)) inbound.set(e.to, new Set()); inbound.get(e.to).add(e.from); }
for (const f of nonImage) { const s = inbound.get(f.path); if (s) f.referencedBy = [...s].sort(); }
const outbound = new Map();
for (const e of edges) { if (fileByPath.get(e.to)?.type === 'image') continue; if (!outbound.has(e.from)) outbound.set(e.from, new Set()); outbound.get(e.from).add(e.to); }
for (const f of nonImage) { const s = outbound.get(f.path); if (s) f.references = [...s].sort(); }
const unreferencedFiles = nonImage.filter((f) => !f.referencedBy).map((f) => f.path);

// 6.11 分卷压缩包
let zip = null;
const parts = files.filter((f) => /\.zip\.part-\d+$/.test(f.path)).map((f) => f.path).sort();
if (parts.length) {
  const buf = Buffer.concat(parts.map((p) => fs.readFileSync(abs(p))));
  const z = zipEntries(buf);
  zip = { parts, combinedBytes: buf.length, combinedSha256: sha256(buf) };
  if (z) {
    const exts = {};
    const dirs = {};
    for (const e of z.entries) {
      if (e.name.endsWith('/')) continue;
      const ext = extOf(e.name) || '(none)';
      exts[ext] = (exts[ext] || 0) + 1;
      const d = e.name.includes('/') ? e.name.slice(0, e.name.lastIndexOf('/')) : '(root)';
      dirs[d] = (dirs[d] || 0) + 1;
    }
    zip.entries = z.entries.length;
    zip.declaredEntries = z.declared;
    zip.fileEntries = z.entries.filter((e) => !e.name.endsWith('/')).length;
    zip.byExt = exts;
    zip.byDir = dirs;
    zip.uncompressedBytes = z.entries.reduce((s, e) => s + e.usize, 0);
    zip.firstEntries = z.entries.slice(0, 4).map((e) => e.name);
    zip.lastEntries = z.entries.slice(-2).map((e) => e.name);
    writeJson(path.join(DATA_DIR, 'zip-entries.json'), z.entries);
  }
  for (const p of parts) fileByPath.get(p).zipPartOf = 'ark-pass-card-v6.1-previews.zip';
}

// 6.12 种子存档(seed-state.json)顶层字段 ↔ 代码中的出现位置（按整词匹配，可能有误报）
const codeFiles = files.filter((f) => f.type === 'js' && !f.dataJs && (f.category === 'backend' || f.category === 'frontend'));
for (const u of units) {
  if (u.file !== 'data/seed-state.json' || u.kind !== 'path' || u.depth !== 1) continue;
  const key = u.name.slice(2).replace(/^"|"$/g, '');
  const re = new RegExp(`(^|[^\\w$])${esc(key)}(?![\\w$])`);
  const hits = {};
  let count = 0;
  for (const f of codeFiles) {
    texts.get(f.path).lines.forEach((line, i) => {
      if (/^\s*(\/\/|\*)/.test(line) || !re.test(line)) return;
      count++;
      (hits[f.path] ||= []).push(i + 1);
    });
  }
  u.codeRefs = { count, files: Object.fromEntries(Object.entries(hits).map(([f, l]) => [f, l.length > 10 ? [...l.slice(0, 10), `…共${l.length}`] : l])) };
}
for (const u of units) {
  if (u.file !== 'data/seed-state.json' || u.kind !== 'path' || u.depth !== 2 || u.name.includes('[]') || u.name.includes('*')) continue;
  const [, parentKey, childKey] = u.name.split('.');
  if (!parentKey || !childKey || !/^[\w$]+$/.test(parentKey) || !/^[\w$]+$/.test(childKey)) continue;
  const re = new RegExp(`(^|[^\\w$])${esc(parentKey)}\\??\\.${esc(childKey)}(?![\\w$])`);
  const hits = {};
  let count = 0;
  for (const f of codeFiles) {
    texts.get(f.path).lines.forEach((line, i) => {
      if (/^\s*(\/\/|\*)/.test(line) || !re.test(line)) return;
      count++;
      (hits[f.path] ||= []).push(i + 1);
    });
  }
  if (count) u.codeRefs = { count, files: hits };
}

/* ============ 7. 内容指纹（判断说明是否还对得上代码） ============ */
for (const u of units) {
  if (!u.describe || u.noLines) continue;
  const t = texts.get(u.file);
  u.hash = t ? textHash(t.lines, u.docStart || u.start, u.end) : fileByPath.get(u.file).oid.slice(0, 12);
  // 「没有被调用」常写进说明里，所以从没人调用变成有人调用也算变化
  if (['fn', 'class', 'method'].includes(u.kind) && !u.calledBy) u.hash += '!';
}
for (const f of nonImage) f.hash = texts.has(f.path) ? textHash(texts.get(f.path).lines) : f.oid.slice(0, 12);
for (const g of assetGroups) g.hash = factsHash([g.count, g.bytes, g.formats, g.sizes, g.unreferencedCount]);

const broken = files.filter((f) => f.parseError);
if (broken.length) {
  for (const f of broken) console.error(`解析失败 ${f.path}：${f.parseError}`);
  console.error('先修好语法错误再更新索引（没有写入任何文件）');
  process.exit(1);
}

/* ============ 8. 写出 ============ */
const kindCounts = {};
for (const u of units) kindCounts[u.kind] = (kindCounts[u.kind] || 0) + 1;
const index = {
  meta: {
    generatedAt: new Date().toISOString(),
    commit: head, branch,
    uncommitted,
    selfDir: SELF_DIR,
    tools: { node: process.version, acorn: '8', postcss: '8', parse5: '7' },
    counts: {
      files: files.length,
      images: files.filter((f) => f.type === 'image').length,
      nonImages: nonImage.length,
      textLines: nonImage.reduce((s, f) => s + (f.lines || 0), 0),
      units: units.length,
      unitsToDescribe: units.filter((u) => u.describe).length,
      unitKinds: kindCounts,
      uncoveredLines: files.reduce((s, f) => s + (f.uncovered ? f.uncovered.length : 0), 0),
    },
  },
  files,
  units,
  xref: {
    ...X,
    routes,
    frontCalls,
    edges, unresolved, externalDeps, mentions,
    env: X.env,
    envTable: [...envNames.values()],
    tableUse: [...tableUse.values()],
    classIndex, idIndex,
    duplicates,
    urlHosts: [...urlHosts.values()],
    dataPathRefs,
    assetGroups,
    unreferencedFiles,
    zip,
  },
};
const SEMANTIC_FILE = path.join(DATA_DIR, 'semantic.json');
const semantic = syncSemantic(fs.existsSync(SEMANTIC_FILE) ? readJson(SEMANTIC_FILE) : { units: {}, files: {} }, index, prev);
writeJson(INDEX_FILE, index);
writeJson(SEMANTIC_FILE, semantic);

const c = index.meta.counts;
console.log(`提交 ${head.slice(0, 7)}（${branch}）${uncommitted.length ? `，另有未提交的改动 ${uncommitted.length} 个文件` : ''}`);
console.log(`文件 ${c.files} = 图片 ${c.images} + 非图片 ${c.nonImages}；文本行 ${c.textLines}；条目 ${c.units}（需说明 ${c.unitsToDescribe}）`);
if (c.uncoveredLines) console.log(`未覆盖的非空行: ${c.uncoveredLines}`);
for (const f of files) if (f.uncovered && f.uncovered.length) console.log(`  ! ${f.path}: ${f.uncovered.slice(0, 20).join(',')}`);

