// 渲染：data/index.json（机械层）+ data/semantic.json（语义层）→ code-index/*.md
// 一般不单独运行，由 update.mjs 调用。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { INDEX_DIR, DATA_DIR, SELF_DIR, readJson } from './lib/common.mjs';
import { fingerprint } from './lib/semantic.mjs';

const index = readJson(path.join(DATA_DIR, 'index.json'));
const opt = (name, fallback) => { const p = path.join(DATA_DIR, name); return fs.existsSync(p) ? readJson(p) : fallback; };
const S = opt('semantic.json', { units: {}, files: {} });
const report = opt('verify-report.json', null);
const X = index.xref;
const FRONT = 'public/_v024/minigames/pass';

/* ---------- 基础工具 ---------- */
const anchorId = (prefix, id) => `${prefix}-${crypto.createHash('sha1').update(id).digest('hex').slice(0, 10)}`;
const emitted = new Map();
const A = (prefix, id) => { const a = anchorId(prefix, id); emitted.set(a, (emitted.get(a) || 0) + 1); return `<a id="${a}"></a>`; };
const fmt = (n) => Number(n).toLocaleString('en-US');
const pipe = (s) => String(s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const c = (s) => { const t = String(s).replace(/\r?\n/g, ' '); return pipe(t.includes('`') ? `\`\` ${t} \`\`` : `\`${t}\``); };
/** 说明文字：代码段外的 < 转义，避免被当成 HTML；表格里的 | 转义 */
const safe = (s) => String(s || '').split('`').map((seg, i) => (i % 2 ? seg : seg.replace(/</g, '&lt;'))).join('`').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const clip = (s, n) => { const t = String(s); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };
const loc = (u) => (u.noLines ? '' : u.start === u.end ? `L${u.start}` : `L${u.start}–${u.end}`);

const fileByPath = new Map(index.files.map((f) => [f.path, f]));
const unitById = new Map(index.units.map((u) => [u.id, u]));
const unitsByFile = new Map();
for (const u of index.units) { if (!unitsByFile.has(u.file)) unitsByFile.set(u.file, []); unitsByFile.get(u.file).push(u); }
const unitsOf = (p) => unitsByFile.get(p) || [];

const DOCS = {
  files: '01-files.md', backend: '02-backend.md', feJs: '03-frontend-js.md', feHtml: '04-frontend-html.md', feCss: '05-frontend-css.md',
  designCode: '06-design-code.md', designData: '07-design-data.md', data: '08-data.md', sql: '09-sql.md', meta: '10-deploy-meta.md',
  assets: '11-assets.md', assetList: '12-assets-list.md', xref: '13-xref.md', css: '14-css-classes.md',
};
function docOf(f) {
  if (f.type === 'image') return DOCS.assetList;
  if (f.category === 'backend') return DOCS.backend;
  if (f.category === 'frontend') return f.type === 'js' ? DOCS.feJs : f.type === 'css' ? DOCS.feCss : DOCS.feHtml;
  if (f.category === 'design') return ['js', 'css', 'html', 'python'].includes(f.type) && !f.dataJs ? DOCS.designCode : DOCS.designData;
  if (f.category === 'data') return DOCS.data;
  if (f.category === 'sql') return DOCS.sql;
  return DOCS.meta;
}
const fileLink = (p, here) => { const f = fileByPath.get(p); if (!f) return c(p); const d = docOf(f); return `[${c(p)}](${d === here ? '' : d}#${anchorId('f', p)})`; };
const unitLink = (id, here, label) => {
  const u = unitById.get(id);
  if (!u) return c(label || id);
  const d = docOf(fileByPath.get(u.file));
  return `[${c(label || u.name)}](${d === here ? '' : d}#${anchorId('u', id)})`;
};
const at = (file, line, here) => `${fileLink(file, here)}:${line}`;
const shortAt = (file, line) => `${file.split('/').pop()}:${line}`;

const KIND = {
  fn: '函数', cb: '回调', method: '方法', class: '类', const: 'const', let: 'let', var: 'var', stmt: '语句', import: 'import', export: 'export',
  comment: '注释', section: '段', rule: '规则', atrule: '@规则', block: '区块', head: 'head', structure: '结构', script: 'script', style: 'style',
  table: '表', column: '列', constraint: '约束', index: '索引', path: '字段', file: '文件', heading: '章节', preamble: '前言', envvar: '环境变量',
  pattern: '忽略规则', step: '步骤', assign: '赋值', directive: '指令', field: '类字段',
};
const depthOf = (u) => { let d = 0; let p = u.parent ? unitById.get(u.parent) : null; while (p && p.file === u.file) { d++; p = p.parent ? unitById.get(p.parent) : null; } return d; };
const indent = (d) => (d ? `${'　'.repeat(d - 1)}↳ ` : '');
const order = (list) => list.map((u, i) => [u, i]).sort((a, b) => a[0].start - b[0].start || b[0].end - a[0].end || a[1] - b[1]).map((x) => x[0]);

/** 说明还没跟上代码时，在正文里直接标出来 */
const STALE = '⚠️（代码已改，这段说明待核对）';
const textOf = (entry, target, key = 'desc') => `${entry.hash === fingerprint(target, entry[key]) ? '' : STALE}${safe(entry[key])}`;

function descOf(u) {
  const s = S.units[u.id];
  if (s && s.desc) return textOf(s, u);
  if (u.describe) return '（待补）';
  switch (u.kind) {
    case 'cb': return u.via ? '（与所在语句同范围，说明见其上级）' : '（内联小回调）';
    case 'import': return (u.specifiers || []).length ? `绑定：${u.specifiers.map((s2) => (s2.imported === s2.local || s2.imported === 'default' ? s2.local : `${s2.imported} as ${s2.local}`)).map(c).join('、')}` : '（仅为副作用导入）';
    case 'block': return u.text ? `文本「${safe(u.text)}」` : '';
    default: return '';
  }
}
function rel(u, here) {
  const out = [];
  const list = (ids) => { const shown = ids.slice(0, 6).map((id) => unitLink(id, here)); return shown.join(' ') + (ids.length > 6 ? ` …+${ids.length - 6}` : ''); };
  if (u.calls && u.calls.length) out.push(`→ ${list(u.calls)}`);
  if (u.calledBy && u.calledBy.length) out.push(`← ${list(u.calledBy)}`);
  return out.join('<br>');
}

/* ---------- 文件小节 ---------- */
function fileHeader(f, here, level = '###') {
  const out = [];
  out.push(`${level} ${c(f.path)} ${A('f', f.path)}`, '');
  const s = S.files[f.path];
  out.push(`> ${s ? textOf(s, f, 'summary') : '（小结待补）'}`, '');
  const meta = [
    `类型 ${f.type}${f.dataJs ? '（数据型 JS）' : ''}`,
    f.lines !== undefined ? `${fmt(f.lines)} 行` : null,
    `${fmt(f.blobBytes)} 字节`,
    `blob ${c(f.oid.slice(0, 10))}`,
    f.parser ? `解析：${f.parser}` : null,
    f.bom ? '带 BOM' : null,
    f.eol && f.eol.index !== 'lf' && f.eol.index !== '-text' ? `仓库内换行：${f.eol.index}` : null,
    `索引单元 ${f.unitCount}`,
  ].filter(Boolean).join(' · ');
  out.push(`- ${meta}`);
  if (f.referencedBy) out.push(`- 被引用：${f.referencedBy.map((p) => fileLink(p, here)).join('、')}`);
  if (f.references) out.push(`- 引用：${f.references.map((p) => fileLink(p, here)).join('、')}`);
  if (f.duplicateOf) out.push(`- 内容完全相同的副本：${f.duplicateOf.map((p) => fileLink(p, here)).join('、')}`);
  if (f.zipPartOf) out.push(`- 分卷所属压缩包：${c(f.zipPartOf)}（合并后内容见 [交叉引用 · 预览压缩包](${DOCS.xref}#预览压缩包分卷)）`);
  out.push('');
  return out;
}

function genericTable(list, here, { detail, relations = false } = {}) {
  const out = [];
  out.push(`| 位置 | 类型 | 名称 | 说明 |${relations ? ' 调用 → / 被调用 ← |' : ''}`);
  out.push(`|---|---|---|---|${relations ? '---|' : ''}`);
  for (const u of order(list)) {
    const d = detail ? detail(u) : '';
    out.push(`| ${A('u', u.id)}${loc(u)} | ${KIND[u.kind] || u.kind} | ${indent(depthOf(u))}${c(u.sig || u.name)}${d ? ` ${d}` : ''} | ${descOf(u)} |${relations ? ` ${rel(u, here)} |` : ''}`);
  }
  out.push('');
  return out;
}

function valueCell(s) {
  const parts = [];
  if (s.enum) parts.push(s.enum.map((e) => `${c(e.v)}×${e.n}`).join(' '));
  else if (s.examples) parts.push(`例：${s.examples.map((e) => c(e)).join(' ')}${s.distinct ? `（不同值 ${s.distinct}）` : ''}`);
  if (s.min !== undefined && !s.enum) parts.push(`范围 ${s.min}–${s.max}`);
  if (s.minItems !== undefined) parts.push(`长度 ${s.minItems === s.maxItems ? s.minItems : `${s.minItems}–${s.maxItems}`}${s.totalItems !== undefined && s.count > 1 ? `（共 ${s.totalItems} 项）` : ''}`);
  if (s.map) parts.push(`映射表，键例：${(s.keySamples || []).map((k) => c(k)).join(' ')}`);
  else if (s.minKeys !== undefined) parts.push(`${s.minKeys === s.maxKeys ? s.minKeys : `${s.minKeys}–${s.maxKeys}`} 个键`);
  return parts.join('；');
}
function pathTable(list) {
  const hasRefs = list.some((u) => u.codeRefs);
  const out = [];
  out.push(`| 路径 | 类型 | 出现次数 | 取值 | 说明 |${hasRefs ? ' 字段名在代码中出现 |' : ''}`);
  out.push(`|---|---|---|---|---|${hasRefs ? '---|' : ''}`);
  for (const u of list) {
    const s = u.schema;
    const types = Object.entries(s.types).map(([t, n]) => (Object.keys(s.types).length > 1 ? `${t}×${n}` : t)).join(' ');
    let refs = '';
    if (hasRefs) refs = u.codeRefs ? (u.codeRefs.count ? Object.entries(u.codeRefs.files).map(([f, l]) => `${f.split('/').pop()}: ${l.join(',')}`).join('；') : '未出现') : '';
    out.push(`| ${A('u', u.id)}${c(u.name)} | ${types} | ${s.count} | ${valueCell(s)} | ${descOf(u)} |${hasRefs ? ` ${pipe(refs)} |` : ''}`);
  }
  out.push('');
  return out;
}

function jsUnits(list, here) {
  const out = [];
  const imports = list.filter((u) => u.kind === 'import');
  const paths = list.filter((u) => u.kind === 'path');
  const rest = list.filter((u) => u.kind !== 'import' && u.kind !== 'path');
  if (imports.length) {
    out.push('**导入**', '', '| 位置 | 模块 | 绑定 | 解析到 |', '|---|---|---|---|');
    for (const u of imports) {
      const row = X.imports.find((r) => r.unit === u.id);
      const binds = (u.specifiers || []).map((s) => (s.imported === s.local || s.imported === 'default' || s.imported === '*' ? s.local : `${s.imported} as ${s.local}`)).join(', ');
      out.push(`| ${A('u', u.id)}${loc(u)} | ${c(u.name)} | ${binds ? c(binds) : '（副作用导入）'} | ${row && row.target ? fileLink(row.target, here) : row && row.external ? '外部模块' : '—'} |`);
    }
    out.push('');
  }
  const exported = rest.filter((u) => u.exported && !u.parent);
  if (exported.length) out.push(`**导出**：${exported.map((u) => unitLink(u.id, here)).join('、')}`, '');
  if (rest.length) out.push(...genericTable(rest, here, { relations: true, detail: (u) => (u.initType === 'object' && u.keys ? `键：${u.keys.slice(0, 12).map(c).join(' ')}${u.keys.length > 12 ? ' …' : ''}` : '') }));
  if (paths.length) out.push('**数据结构**（右值按 JSON 解析后推断）', '', ...pathTable(paths));
  return out;
}

function cssUnits(list) {
  const out = [];
  const sections = order(list.filter((u) => u.kind === 'section'));
  const others = list.filter((u) => u.kind !== 'section');
  const sectionIds = new Set(sections.map((s) => s.id));
  for (const s of sections) {
    out.push(`#### ${A('u', s.id)}${loc(s)} · ${safe(s.name)}`, '', descOf(s), '');
    const kids = order(others.filter((u) => u.parent === s.id));
    if (kids.length) {
      out.push('| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |', '|---|---|---|---|');
      for (const u of kids) out.push(`| ${A('u', u.id)}${loc(u)} | ${c(u.kind === 'rule' ? u.selector : u.name)} | ${u.ctx ? u.ctx.map(c).join(' › ') : ''} | ${u.kind === 'rule' ? u.decls : `${u.rules ?? ''}${u.rules !== undefined ? ' 条子规则' : ''}`} |`);
      out.push('');
    }
  }
  const loose = order(others.filter((u) => !sectionIds.has(u.parent)));
  if (loose.length) {
    out.push('| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |', '|---|---|---|---|');
    for (const u of loose) out.push(`| ${A('u', u.id)}${loc(u)} | ${c(u.kind === 'rule' ? u.selector : u.name)} | ${u.ctx ? u.ctx.map(c).join(' › ') : ''} | ${u.kind === 'rule' ? u.decls : ''} |`);
    out.push('');
  }
  return out;
}

function sqlUnits(list) {
  const out = ['| 位置 | 类型 | 对象 | 定义 | 说明 |', '|---|---|---|---|---|'];
  for (const u of order(list)) {
    const def = u.def ? c(clip(u.def, 160)) : u.kind === 'index' ? `${u.unique ? 'UNIQUE ' : ''}ON ${c(`${u.table}(${u.columns})`)}` : u.options ? c(u.options) : '';
    out.push(`| ${A('u', u.id)}${loc(u)} | ${KIND[u.kind] || u.kind} | ${indent(depthOf(u))}${c(u.name)} | ${def} | ${descOf(u)} |`);
  }
  out.push('');
  return out;
}

function detailOther(u) {
  if (u.kind === 'envvar') return `= ${c(u.value)}`;
  if (u.keys && u.kind === 'section') return `<br>${u.keys.map((k) => c(`${k.key}=${clip(k.value, 70)}`)).join(' ')}`;
  if (u.directives && u.directives.length) return `<br>${u.directives.map((d) => c(clip(d.text, 90))).join(' ')}`;
  if (u.kind === 'column' && u.enum) return `取值：${u.enum.map((e) => `${c(e.v)}×${e.n}`).join(' ')}`;
  if (u.kind === 'column' && u.examples) return `例：${u.examples.map(c).join(' ')}（不同值 ${u.distinct}）`;
  if (u.kind === 'file' && u.rows !== undefined) return `${u.rows} 行数据 × ${u.columns} 列`;
  return '';
}

function fileSection(f, here) {
  const out = fileHeader(f, here);
  const us = unitsOf(f.path);
  if (f.type === 'js') out.push(...jsUnits(us, here));
  else if (f.type === 'css') out.push(...cssUnits(us));
  else if (f.type === 'html') {
    const html = us.filter((u) => !u.inline);
    out.push('| 位置 | 类型 | 元素 | 说明 |', '|---|---|---|---|');
    for (const u of order(html)) out.push(`| ${A('u', u.id)}${loc(u)} | ${KIND[u.kind] || u.kind} | ${indent(depthOf(u))}${c(u.name)} | ${descOf(u)} |`);
    out.push('');
    const js = us.filter((u) => u.inline === 'js');
    if (js.length) out.push('**内联脚本**', '', ...jsUnits(js, here));
    const css = us.filter((u) => u.inline === 'css');
    if (css.length) out.push('**内联样式**', '', ...cssUnits(css));
  } else if (f.type === 'sql') out.push(...sqlUnits(us));
  else if (f.type === 'json') {
    const fileUnit = us.filter((u) => u.kind !== 'path');
    if (fileUnit.length) out.push(...genericTable(fileUnit, here));
    out.push(...pathTable(us.filter((u) => u.kind === 'path')));
  } else if (f.type === 'markdown') {
    for (const u of order(us)) out.push(`${'  '.repeat(depthOf(u))}- ${A('u', u.id)}${loc(u)} ${c(u.name)}`);
    out.push('');
  } else out.push(...genericTable(us, here, { detail: detailOther, relations: f.type === 'python' }));
  return out;
}

function fileDoc(name, title, intro, filter) {
  const list = index.files.filter((f) => f.type !== 'image' && docOf(f) === name && (!filter || filter(f)));
  const out = [`# ${title}`, '', intro, '', '[← 返回索引首页](README.md)', '', '## 本页文件', ''];
  out.push('| 文件 | 行数 | 单元 | 小结 |', '|---|---|---|---|');
  for (const f of list) out.push(`| [${c(f.path)}](#${anchorId('f', f.path)}) | ${f.lines !== undefined ? fmt(f.lines) : '—'} | ${f.unitCount} | ${S.files[f.path] ? safe(clip(S.files[f.path].summary, 90)) : ''} |`);
  out.push('');
  out.push('## 逐文件索引', '');
  for (const f of list) out.push(...fileSection(f, name));
  write(name, out);
}

const VERSION = `提交 ${c(index.meta.commit.slice(0, 10))}（${index.meta.branch}）${index.meta.uncommitted.length ? `，加上 ${index.meta.uncommitted.length} 个文件的未提交改动` : ''}`;
const written = [];
function write(name, lines) {
  const text = `${lines.join('\n').replace(/\n{3,}/g, '\n\n')}\n`;
  fs.writeFileSync(path.join(INDEX_DIR, name), text);
  written.push({ name, bytes: Buffer.byteLength(text), lines: text.split('\n').length });
}

/* ================= 02–10：逐文件索引 ================= */
const READ = '表格说明：「位置」是源文件中的行范围；名称前的 `↳` 表示嵌套在上一级条目内部；「调用 → / 被调用 ←」按名字解析，仅供导航。';
fileDoc(DOCS.backend, '后端（app/）', `Fastify 服务端的全部源码。${READ}`);
fileDoc(DOCS.feJs, '前端脚本', `\`${FRONT}/\` 下的 JavaScript。${READ}`);
fileDoc(DOCS.feHtml, '前端页面与清单', `\`${FRONT}/\` 下的 HTML、图标与 PWA 清单。带 \`id\` 的元素、语义化区块都有条目；元素上的 class / data-* 见 [CSS 类索引](${DOCS.css}) 与 [交叉引用](${DOCS.xref})。`);
fileDoc(DOCS.feCss, '前端样式', `\`${FRONT}/\` 下的样式表。每个样式表按源码中的注释划分为若干「段」并附说明，段内逐条列出全部规则与 @规则。按 class 名反查请用 [CSS 类索引](${DOCS.css})。`);
fileDoc(DOCS.designCode, '设计脚本与原型页（design/）', `3D 卡面检视原型、784 张卡面的生成 / 渲染脚本及其页面与样式。不参与线上运行。${READ}`);
fileDoc(DOCS.designData, '设计数据与文档（design/）', '卡面生成流程产出的数据文件（JSON / 数据型 JS / CSV / 列表）、说明文档与预览压缩包分卷。JSON 的「路径」一列用 `$` 表示根、`[]` 表示数组元素、`.*` 表示映射表的值。');
fileDoc(DOCS.data, '运行时数据（data/）', '服务端启动时读取的数据文件。JSON 的「路径」一列用 `$` 表示根、`[]` 表示数组元素、`.*` 表示映射表的值。');
fileDoc(DOCS.sql, '数据库结构（sql/）', '`sqlite-schema.sql` 是实际生效的结构（服务启动时自动执行）；`00x_*.sql` 是历史 MySQL 脚本，仅供参考。表与使用它的代码位置见 [交叉引用 · 数据库](13-xref.md#数据库)。');
fileDoc(DOCS.meta, '部署与仓库元文件', 'nginx / systemd / 一键部署脚本，以及仓库根目录的说明、依赖声明与忽略规则。');

/* ================= 11：素材分组 ================= */
{
  const out = ['# 图片素材（按目录）', '', `共 ${fmt(index.meta.counts.images)} 张图片，分布在 ${X.assetGroups.length} 个目录。每张图片的逐条清单见 [素材清单](${DOCS.assetList})。`, '', '[← 返回索引首页](README.md)', ''];
  out.push('| 目录 | 数量 | 总字节 | 格式 | 已被引用 | 未被引用 |', '|---|---|---|---|---|---|');
  for (const g of X.assetGroups) out.push(`| [${c(g.dir)}](#${anchorId('g', g.id)}) | ${g.count} | ${fmt(g.bytes)} | ${Object.entries(g.formats).map(([k, v]) => `${k}×${v}`).join(' ')} | ${g.referenced} | ${g.unreferencedCount} |`);
  out.push('');
  for (const g of X.assetGroups) {
    out.push(`## ${c(g.dir)} ${A('g', g.id)}`, '');
    const s = S.units[g.id];
    out.push(`> ${s ? textOf(s, g) : '（待补）'}`, '');
    out.push(`- 数量 ${g.count} · 总字节 ${fmt(g.bytes)} · 格式 ${Object.entries(g.formats).map(([k, v]) => `${k}×${v}`).join(' ')}`);
    out.push(`- 尺寸分布：${Object.entries(g.sizes).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}×${v}`).join('、')}`);
    out.push(`- 命名形态（数字记作 #）：${g.nameShapes.map((n) => `${c(n.shape)}×${n.n}`).join('、')}`);
    out.push(`- 首尾文件名：${[...g.firstNames, '…', ...g.lastNames].map((n) => (n === '…' ? n : c(n))).join(' ')}`);
    const by = Object.entries(g.referencedBy);
    out.push(by.length ? `- 引用来源：${by.map(([k, v]) => `${c(k)}（${v} 张）`).join('；')}` : '- 引用来源：仓库内没有找到对它们的引用');
    if (g.unreferencedCount) out.push(`- 未被引用的文件（${g.unreferencedCount}）：${g.unreferenced.map(c).join(' ')}${g.unreferencedCount > g.unreferenced.length ? ' …' : ''}`);
    out.push('');
  }
  const dups = X.duplicates.filter((d) => fileByPath.get(d.paths[0]).type === 'image');
  out.push('## 内容完全相同的图片', '', `共 ${dups.length} 组（按 git blob 判定，字节级相同）。按所在目录归类：`, '');
  const byDirs = {};
  for (const d of dups) { const k = [...new Set(d.paths.map((p) => p.slice(0, p.lastIndexOf('/'))))].join(' ＝ '); (byDirs[k] ||= []).push(d); }
  out.push('| 目录组合 | 组数 | 示例 |', '|---|---|---|');
  for (const [k, v] of Object.entries(byDirs)) out.push(`| ${c(k)} | ${v.length} | ${v[0].paths.map((p) => c(p.split('/').pop())).join(' ＝ ')} |`);
  out.push('');
  write(DOCS.assets, out);
}

/* ================= 12：素材逐条清单 ================= */
{
  const imgs = index.files.filter((f) => f.type === 'image');
  const legend = new Map();
  const code = (s) => { if (!legend.has(s)) legend.set(s, `R${legend.size + 1}`); return legend.get(s); };
  const rows = new Map();
  for (const f of imgs) {
    const dir = f.path.slice(0, f.path.lastIndexOf('/'));
    if (!rows.has(dir)) rows.set(dir, []);
    rows.get(dir).push(`| ${A('f', f.path)}${c(f.path.split('/').pop())} | ${f.image && f.image.w ? `${f.image.w}×${f.image.h}` : '?'} | ${fmt(f.blobBytes)} | ${c(f.oid.slice(0, 8))} | ${(f.refs || []).map(code).join(' ') || '—'} | ${f.duplicateOf ? f.duplicateOf.map((p) => c(p.split('/').slice(-2).join('/'))).join(' ') : ''} |`);
  }
  const out = ['# 图片素材逐条清单', '', `全部 ${fmt(imgs.length)} 张图片，每行一个文件。分组说明见 [图片素材（按目录）](${DOCS.assets})。`, '', '[← 返回索引首页](README.md)', '', '## 「引用」列代号', ''];
  for (const [k, v] of legend) out.push(`- **${v}**：${c(k)}`);
  out.push('');
  for (const [dir, list] of rows) {
    out.push(`## ${c(dir)}（${list.length}）`, '', '| 文件 | 尺寸 | 字节 | blob | 引用 | 内容相同的文件 |', '|---|---|---|---|---|---|', ...list, '');
  }
  write(DOCS.assetList, out);
}

/* ================= 13：交叉引用 ================= */
{
  const here = DOCS.xref;
  const out = ['# 交叉引用', '', '按主题汇总的机械提取结果：每一行都带源码位置。', '', '[← 返回索引首页](README.md)', ''];
  const T = (title, head, rows) => { out.push(`## ${title}`, ''); if (!rows.length) { out.push('（无）', ''); return; } out.push(`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.join(' | ')} |`), ''); };
  const U = (id) => (id && unitById.has(id) ? unitLink(id, here, clip(unitById.get(id).name, 40)) : '（模块顶层）');

  T('HTTP 路由', ['方法', '路径', '定义位置', '处理中调用', '前端调用点'], X.routes.map((r) => [r.method, c(r.path), at(r.file, r.line, here), r.handlerCalls.map((id) => unitLink(id, here)).join(' ') || '—', r.frontendCallers.map((f) => `${at(f.file, f.line, here)}（${f.via}）`).join('<br>') || '—']));
  out.push(`> 运行时实际注册的路由表与上表逐条一致（见 [完整性证据](EVIDENCE.md) 的 C3）。GET 路由另由 Fastify 自动补出同路径的 HEAD。`, '');
  T('前端发起的请求', ['位置', '所在函数', '方式', '请求', '命中的路由'], X.frontCalls.map((f) => [at(f.file, f.line, here), U(f.unit), f.via, c(f.raw), f.routes.length ? f.routes.map(c).join(' ') : (f.path ? '**无匹配路由**' : '（动态路径）')]));
  T('服务端钩子与进程事件', ['位置', '调用', '参数'], [...X.serverHooks.map((h) => [at(h.file, h.line, here), c(`${h.object}.${h.method}`), h.arg ? c(h.arg) : '']), ...X.processEvents.map((h) => [at(h.file, h.line, here), c('process.on'), c(h.event)])]);
  T('环境变量', ['变量', '.env.example', '代码读取位置', '其它文件提及'], X.envTable.sort((a, b) => a.name.localeCompare(b.name)).map((e) => [c(e.name), e.example ? `${c(e.example.value)}（L${e.example.line}）` : '**未列出**', e.codeUses.map((u) => shortAt(u.file, u.line)).join(' ') || '**代码未读取**', [...new Set(e.mentions.map((m) => m.file))].map((p) => c(p)).join(' ')]));

  out.push('## 数据库', '');
  out.push('### 表 ↔ 定义 ↔ 使用', '', '| 表 | 定义于 | SQL 使用点（动词@位置） |', '|---|---|---|');
  for (const t of X.tableUse.sort((a, b) => a.table.localeCompare(b.table))) out.push(`| ${c(t.table)} | ${t.definedIn.map((d) => `${shortAt(d.file, d.line)}（${d.columns} 列）`).join(' ') || '**无建表语句**'} | ${t.uses.map((u) => `${u.verb}@${shortAt(u.file, u.line)}`).join(' ') || '**代码中未使用**'} |`);
  out.push('', '### 代码中的全部 SQL 语句', '', '| 位置 | 所在函数 | 动词 | 表 | 语句 |', '|---|---|---|---|---|');
  for (const s of X.sql) out.push(`| ${at(s.file, s.line, here)} | ${U(s.unit)} | ${s.verb} | ${s.tables.map(c).join(' ')} | ${c(clip(s.text, 200))} |`);
  out.push('');

  T('抛出的错误', ['位置', '所在函数', '构造器', '参数'], X.errors.map((e) => [at(e.file, e.line, here), U(e.unit), c(e.ctor), e.args.map((a) => c(clip(a, 90))).join(' ')]));
  T('事件绑定', ['位置', '所在函数', '操作', '目标', '事件', '处理函数'], X.events.map((e) => [at(e.file, e.line, here), U(e.unit), e.op === 'add' ? '监听' : e.op === 'remove' ? '移除' : '赋值 on*', c(e.target), c(e.type), e.handlerUnit ? unitLink(e.handlerUnit, here, '内联回调') : c(e.handler)]));
  T('存储（localStorage / cookie）', ['位置', '所在函数', '对象', '操作', '键'], X.storage.map((s) => [at(s.file, s.line, here), U(s.unit), c(s.store), c(s.op), s.key ? c(s.key) : '']));
  T('定时器', ['位置', '所在函数', '调用', '延时'], X.timers.map((s) => [at(s.file, s.line, here), U(s.unit), c(s.fn), s.delay ? c(s.delay) : '']));
  T('挂到全局对象上的名字', ['位置', '名字'], X.globals.map((g) => [at(g.file, g.line, here), c(g.name)]));

  out.push('## DOM 选择器使用', '', '同一文件内按选择器归并。', '', '| 文件 | 选择器 | 调用方式 | 行 |', '|---|---|---|---|');
  {
    const g = new Map();
    for (const d of X.dom) { const k = `${d.file}\u0000${d.selector}\u0000${d.fn}`; if (!g.has(k)) g.set(k, { ...d, lines: [] }); g.get(k).lines.push(d.line); }
    for (const d of g.values()) out.push(`| ${c(d.file.split('/').pop())} | ${c(d.selector)}${d.literal ? '' : '（非字面量）'} | ${c(d.fn)} | ${d.lines.join(' ')} |`);
  }
  out.push('');

  out.push('## HTML id 索引', '', '| 作用域 | id | HTML 中定义 | JS 模板中创建 | CSS 引用 | JS 引用 |', '|---|---|---|---|---|---|');
  for (const [scope, table] of Object.entries(X.idIndex)) {
    for (const [id, e] of Object.entries(table).sort((a, b) => a[0].localeCompare(b[0]))) {
      const f = (list) => (list || []).map((x) => { const i = x.lastIndexOf(':'); return shortAt(x.slice(0, i), x.slice(i + 1)); });
      const lim = (list) => { const a = f(list); return a.slice(0, 8).join(' ') + (a.length > 8 ? ` …+${a.length - 8}` : ''); };
      out.push(`| ${c(scope.split('/').slice(-1)[0])} | ${c(id)} | ${lim(e.html)} | ${lim(e.jsDefined)} | ${lim(e.css)} | ${lim(e.js)} |`);
    }
  }
  out.push('');
  T('HTML 中的 data-* 属性', ['位置', '元素', '属性', '值'], X.htmlDataAttrs.map((d) => [at(d.file, d.line, here), c(d.tag + (d.id ? `#${d.id}` : '')), c(d.name), c(d.value)]));
  {
    const g = new Map();
    for (const d of X.jsHtmlDataAttrs) { const k = `${d.file}\u0000${d.name}`; if (!g.has(k)) g.set(k, { file: d.file, name: d.name, lines: [], values: new Set() }); const e = g.get(k); e.lines.push(d.line); if (d.value !== undefined) e.values.add(d.value); }
    T('JS 字符串 / 模板里的 data-* 属性', ['文件', '属性', '出现的值', '行'], [...g.values()].map((d) => [c(d.file.split('/').pop()), c(d.name), [...d.values].slice(0, 8).map(c).join(' '), [...new Set(d.lines)].join(' ')]));
  }
  T('JS 中读写的 dataset 键', ['位置', '所在函数', '对象', '键'], X.dataset.map((d) => [at(d.file, d.line, here), U(d.unit), c(d.on), c(d.key)]));
  T('表单控件与按钮', ['位置', '标签', 'type', 'name', 'id', '文字'], X.htmlInputs.map((d) => [at(d.file, d.line, here), d.tag, d.type ? c(d.type) : '', d.name ? c(d.name) : '', d.id ? c(d.id) : '', d.text ? safe(d.text) : '']));

  out.push('## 文件依赖', '', '### 模块导入', '', '| 文件 | 导入 | 解析到 |', '|---|---|---|');
  for (const im of X.imports) out.push(`| ${at(im.file, im.line, here)} | ${c(im.source)} | ${im.target ? fileLink(im.target, here) : im.external ? '外部模块' : '**未解析**'} |`);
  out.push('', '### 外部模块', '', '| 模块 | 使用它的文件 |', '|---|---|');
  {
    const g = new Map();
    for (const d of X.externalDeps) { if (!g.has(d.module)) g.set(d.module, new Set()); g.get(d.module).add(d.file); }
    for (const [m, fset] of [...g.entries()].sort()) out.push(`| ${c(m)} | ${[...fset].map((p) => c(p)).join(' ')} |`);
  }
  out.push('', '### HTML / CSS 引用的资源', '', '| 位置 | 方式 | 地址 | 解析到 |', '|---|---|---|---|');
  for (const r of X.htmlResources) out.push(`| ${at(r.file, r.line, here)} | ${c(`<${r.tag} ${r.attr}>`)} | ${c(r.url)} | ${r.target ? fileLink(r.target, here) : r.external ? '外部地址' : '**仓库内不存在**'} |`);
  for (const r of X.cssUrls) out.push(`| ${at(r.file, r.line, here)} | ${c(`url() in ${r.prop}`)} | ${c(clip(r.url, 80))} | ${r.target ? fileLink(r.target, here) : r.external ? '外部地址' : /^data:/.test(r.url) ? '内嵌 data URI' : '**仓库内不存在**'} |`);
  out.push('', '### JS 字符串中出现的文件路径', '', '| 位置 | 字符串 | 解析到 |', '|---|---|---|');
  for (const r of X.fileRefs) out.push(`| ${at(r.file, r.line, here)} | ${c(clip(r.ref, 90))}${r.via ? `（${r.via}）` : ''} | ${r.target ? fileLink(r.target, here) : r.external ? '外部地址' : '运行时路径 / 仓库内不存在'} |`);
  out.push('', '### JS 中拼接的路径模板', '', '| 位置 | 模板 | 命中的仓库文件数 |', '|---|---|---|');
  for (const r of X.pathPatterns) out.push(`| ${at(r.file, r.line, here)} | ${c(r.pattern)} | ${r.matches === undefined ? '—' : r.matches} |`);
  out.push('', '### 文本中提到的其它文件', '', '| 位置 | 提到 | 匹配方式 |', '|---|---|---|');
  for (const m of X.mentions) out.push(`| ${at(m.from, m.line, here)} | ${fileLink(m.to, here)} | ${m.via === 'path' ? '完整路径' : '文件名'} |`);
  out.push('');

  T('数据文件里的路径型字段', ['数据文件', '字段', '总数', '指向仓库内文件', '不同目标', '仓库内有同名文件', '外部地址', '仓库内找不到'], X.dataPathRefs.map((d) => [c(d.file), c(d.path), d.total, d.resolved, d.distinctTargets, d.sameNameElsewhere ? `${d.sameNameElsewhere}（在 ${d.sameNameDirs.map(c).join(' ')}）` : 0, d.external ? `${d.external}（${d.externalHosts.map(c).join(' ')}）` : 0, d.notInRepo ? `${d.notInRepo}（如 ${d.notInRepoSamples.map(c).join(' ')}）` : 0]));
  T('出现的外部域名', ['域名', '文件', '次数', '首次出现', '示例'], X.urlHosts.sort((a, b) => a.host.localeCompare(b.host) || a.file.localeCompare(b.file)).map((u) => [c(u.host), fileLink(u.file, here), u.count, `L${u.firstLine}`, c(u.sample)]));
  T('内容完全相同的非图片文件', ['字节', '文件'], X.duplicates.filter((d) => fileByPath.get(d.paths[0]).type !== 'image').map((d) => [fmt(d.bytes), d.paths.map((p) => fileLink(p, here)).join(' ＝ ')]));
  T('引用了但仓库里不存在的文件', ['位置', '方式', '地址'], X.unresolved.map((u) => [at(u.file, u.line, here), c(u.kind), c(u.ref)]));
  out.push('## 没有被其它文件引用的非图片文件', '', '指仓库内没有任何 import / 资源引用 / 文本提及指向它。入口文件、说明文档、手动运行的脚本出现在这里是正常的。', '');
  for (const p of X.unreferencedFiles) out.push(`- ${fileLink(p, here)}`);
  out.push('');
  out.push('## 预览压缩包分卷', '');
  if (X.zip) {
    const z = X.zip;
    out.push(`- 分卷：${z.parts.map((p) => fileLink(p, here)).join(' + ')}`);
    out.push(`- 合并后 ${fmt(z.combinedBytes)} 字节，SHA-256 ${c(z.combinedSha256)}`);
    out.push(`- 压缩包内 ${z.fileEntries} 个文件（中央目录声明 ${z.declaredEntries} 条），解压后共 ${fmt(z.uncompressedBytes)} 字节`);
    out.push(`- 按扩展名：${Object.entries(z.byExt).map(([k, v]) => `${k}×${v}`).join('、')}`);
    out.push(`- 按目录：${Object.entries(z.byDir).map(([k, v]) => `${c(k)}×${v}`).join('、')}`);
    out.push(`- 首尾条目：${[...z.firstEntries, ...z.lastEntries].map(c).join(' ')}`);
    out.push(`- 完整条目列表：${c(`${SELF_DIR}/data/zip-entries.json`)}`);
  } else out.push('（无）');
  out.push('');
  write(here, out);
}

/* ================= 14：CSS 类 / 变量 / 断点 ================= */
{
  const out = ['# CSS 类索引、变量与断点', '', '按 class 名反查：在哪条 CSS 规则里定义、哪些 HTML 元素用到、哪些 JS 字符串里出现。JS 一列是按「字符串中出现同名词」匹配的，拼接出来的 class 名匹配不到。', '', '[← 返回索引首页](README.md)', ''];
  const lim = (list, n = 6) => { const a = (list || []).map((x) => { const i = x.lastIndexOf(':'); return shortAt(x.slice(0, i), x.slice(i + 1)); }); return a.slice(0, n).join(' ') + (a.length > n ? ` …+${a.length - n}` : ''); };
  for (const [scope, table] of Object.entries(X.classIndex)) {
    const names = Object.keys(table).sort();
    out.push(`## ${c(scope)}（${names.length} 个 class）`, '');
    const cssOnly = names.filter((n) => table[n].css.length && !table[n].html.length && !table[n].js.length);
    const noCss = names.filter((n) => !table[n].css.length);
    out.push(`- 只在 CSS 中出现、HTML/JS 里没找到同名词的（${cssOnly.length}）：${cssOnly.map(c).join(' ') || '无'}`);
    out.push(`- 在 HTML/JS 中出现但没有任何 CSS 规则的（${noCss.length}）：${noCss.map(c).join(' ') || '无'}`, '');
    out.push('| class | CSS 规则 | HTML | JS |', '|---|---|---|---|');
    for (const n of names) out.push(`| ${c(n)} | ${lim(table[n].css)} | ${lim(table[n].html)} | ${lim(table[n].js)} |`);
    out.push('');
  }
  out.push('## CSS 自定义属性（变量）', '', '| 变量 | 定义（文件:行 @选择器） | 被 var() 使用次数 |', '|---|---|---|');
  {
    const defs = new Map();
    for (const d of X.cssCustomProps) { if (!defs.has(d.name)) defs.set(d.name, []); defs.get(d.name).push(d); }
    const uses = new Map();
    for (const u of X.cssVarUses) uses.set(u.name, (uses.get(u.name) || 0) + 1);
    for (const n of [...new Set([...defs.keys(), ...uses.keys()])].sort()) {
      const d = defs.get(n) || [];
      out.push(`| ${c(n)} | ${d.slice(0, 5).map((x) => `${shortAt(x.file, x.line)} @${c(clip(x.selector || '(根)', 30))}`).join('<br>')}${d.length > 5 ? `<br>…共 ${d.length} 处` : ''}${d.length ? '' : '**未定义**'} | ${uses.get(n) || 0} |`);
    }
  }
  out.push('', '## 动画', '', '| @keyframes | 定义 | 被使用（选择器@位置） |', '|---|---|---|');
  for (const k of X.cssKeyframes) {
    const used = X.cssAnimationUses.filter((a) => a.file.startsWith(k.file.slice(0, k.file.lastIndexOf('/'))) && new RegExp(`(^|[\\s,])${k.name}([\\s,]|$)`).test(a.value));
    out.push(`| ${c(k.name)} | ${shortAt(k.file, k.line)} | ${used.map((a) => `${c(clip(a.selector, 40))}@${shortAt(a.file, a.line)}`).join('<br>') || '**未使用**'} |`);
  }
  out.push('', '## 媒体查询断点', '', '| 文件 | 条件 | 次数 | 行 |', '|---|---|---|---|');
  {
    const g = new Map();
    for (const m of X.cssMedia) { const k = `${m.file}\u0000${m.params}`; if (!g.has(k)) g.set(k, { ...m, lines: [] }); g.get(k).lines.push(m.line); }
    for (const m of g.values()) out.push(`| ${c(m.file.split('/').pop())} | ${c(`@${m.at} ${m.params}`)} | ${m.lines.length} | ${m.lines.join(' ')} |`);
  }
  out.push('');
  write(DOCS.css, out);
}

/* ================= 01：文件清单 ================= */
{
  const here = DOCS.files;
  const out = ['# 文件清单', '', `全部 ${fmt(index.meta.counts.files)} 个文件（${VERSION}）。`, '', '[← 返回索引首页](README.md)', ''];
  out.push('## 按类别', '', '| 类别 | 文件数 | 字节 | 文本行数 |', '|---|---|---|---|');
  const CAT = { backend: '后端 app/', frontend: '前端（不含素材）', assets: '前端图片素材', data: '运行时数据 data/', sql: '数据库 sql/', deploy: '部署 deploy/', design: '设计脚本与数据 design/', 'design-assets': '设计用图片', meta: '仓库根元文件' };
  for (const [k, label] of Object.entries(CAT)) {
    const list = index.files.filter((f) => f.category === k);
    out.push(`| ${label} | ${list.length} | ${fmt(list.reduce((s, f) => s + f.blobBytes, 0))} | ${fmt(list.reduce((s, f) => s + (f.lines || 0), 0)) || '—'} |`);
  }
  out.push(`| **合计** | **${index.files.length}** | **${fmt(index.files.reduce((s, f) => s + f.blobBytes, 0))}** | **${fmt(index.meta.counts.textLines)}** |`, '');
  out.push('## 非图片文件（逐个）', '', '| 文件 | 类型 | 行数 | 字节 | 单元 | 小结 |', '|---|---|---|---|---|---|');
  for (const f of index.files.filter((x) => x.type !== 'image')) out.push(`| ${fileLink(f.path, here)} | ${f.type}${f.dataJs ? '（数据）' : ''} | ${f.lines !== undefined ? fmt(f.lines) : '—'} | ${fmt(f.blobBytes)} | ${f.unitCount} | ${S.files[f.path] ? safe(clip(S.files[f.path].summary, 110)) : ''} |`);
  out.push('', '## 图片目录', '', '| 目录 | 数量 | 字节 | 说明 |', '|---|---|---|---|');
  for (const g of X.assetGroups) out.push(`| [${c(g.dir)}](${DOCS.assets}#${anchorId('g', g.id)}) | ${g.count} | ${fmt(g.bytes)} | ${S.units[g.id] ? safe(clip(S.units[g.id].desc, 110)) : ''} |`);
  out.push('', `逐张图片见 [素材清单](${DOCS.assetList})。`, '');
  write(here, out);
}

/* ================= README ================= */
{
  const cnt = index.meta.counts;
  const out = ['# 代码索引 · 缘缘庄通行证（ark-pass-game）', ''];
  out.push(`这是整个仓库的索引：每个文件、每个函数 / 样式规则 / 页面区块 / 数据字段 / 数据库对象都有一条带源码位置的条目，重要条目附中文说明。对应${VERSION}。`, '');
  out.push(`「有没有漏」不靠人看，靠程序比对：见 **[完整性证据](EVIDENCE.md)**${report ? `（当前：校验 ${report.results.filter((r) => r.pass).length}/${report.results.length} 通过，变异自测 ${report.mutations.filter((m) => m.detected).length}/${report.mutations.length} 被检出）` : ''}。`, '');
  const overview = path.join(DATA_DIR, 'overview.md');
  // 总览里的数量写成 {{名字}}，渲染时填入实际值，免得改了代码忘了改数字
  const schemaOf = (file, name) => (index.units.find((u) => u.file === file && u.kind === 'path' && u.name === name) || {}).schema || {};
  const media = (dir) => (X.assetGroups.find((g) => g.dir === `${FRONT}/media/${dir}`) || { count: 0 }).count;
  const inMedia = X.assetGroups.filter((g) => g.dir.startsWith(`${FRONT}/media/`));
  const VARS = {
    routes: X.routes.length, tables: X.sqlTables.filter((t) => t.file === 'sql/sqlite-schema.sql').length,
    issues: schemaOf('data/catalog.json', '$').minItems, operators: schemaOf('data/catalog.json', '$[].operators[].id').count, cards: schemaOf('data/card-assets.json', '$').minKeys,
    mediaDirs: inMedia.length, mediaImages: fmt(inMedia.reduce((s, g) => s + g.count, 0)), otherImages: fmt(cnt.images - inMedia.reduce((s, g) => s + g.count, 0)),
    faces: media('card-faces'), arts: media('card-art'), thumbs: media('thumbs'), smallCards: media('cards'), showcases: media('showcase'),
  };
  if (fs.existsSync(overview)) out.push(fs.readFileSync(overview, 'utf8').trim().replace(/\{\{(\w+)\}\}/g, (m, k) => { if (VARS[k] === undefined) throw new Error(`overview.md 里的 ${m} 没有对应的值`); return VARS[k]; }), '');
  out.push('## 怎么查', '', '| 想找什么 | 去哪里 |', '|---|---|');
  out.push(`| 某个文件是干什么的 | [文件清单](${DOCS.files}) |`);
  out.push(`| 某个后端函数 / 路由处理逻辑 | [后端](${DOCS.backend})；路由总表在 [交叉引用 · HTTP 路由](${DOCS.xref}#http-路由) |`);
  out.push(`| 某个前端函数、事件处理 | [前端脚本](${DOCS.feJs})；[事件绑定](${DOCS.xref}#事件绑定) |`);
  out.push(`| 页面上某个元素 / id | [前端页面](${DOCS.feHtml})；[HTML id 索引](${DOCS.xref}#html-id-索引) |`);
  out.push(`| 某个 class 在哪定义、哪里用 | [CSS 类索引](${DOCS.css})；样式分段说明在 [前端样式](${DOCS.feCss}) |`);
  out.push(`| 数据库表、列、哪段代码读写 | [数据库结构](${DOCS.sql})；[交叉引用 · 数据库](${DOCS.xref}#数据库) |`);
  out.push(`| 数据文件的字段含义 | [运行时数据](${DOCS.data})、[设计数据](${DOCS.designData}) |`);
  out.push(`| 环境变量、部署配置 | [部署与元文件](${DOCS.meta})；[环境变量](${DOCS.xref}#环境变量) |`);
  out.push(`| 图片素材的命名、尺寸、谁在用 | [图片素材](${DOCS.assets})、[逐条清单](${DOCS.assetList}) |`);
  out.push(`| 卡面生成 / 渲染脚本 | [设计脚本](${DOCS.designCode}) |`);
  out.push(`| 机器可读的完整索引 | ${c('data/index.json')}（机械层）、${c('data/semantic.json')}（说明文字） |`, '');
  out.push('## 规模', '', '| 项 | 数量 |', '|---|---|');
  out.push(`| 文件 | ${fmt(cnt.files)}（图片 ${fmt(cnt.images)} + 非图片 ${cnt.nonImages}） |`);
  out.push(`| 文本行 | ${fmt(cnt.textLines)} |`);
  out.push(`| 索引单元 | ${fmt(cnt.units)}，其中附文字说明 ${fmt(Object.keys(S.units).length)} |`);
  out.push(`| HTTP 路由 | ${X.routes.length} |`);
  out.push(`| 数据库表（SQLite） | ${X.sqlTables.filter((t) => t.file === 'sql/sqlite-schema.sql').length} |`);
  out.push(`| 事件绑定 / DOM 选择器调用 | ${X.events.length} / ${X.dom.length} |`);
  out.push(`| CSS 规则 | ${cnt.unitKinds.rule} |`, '');
  out.push('## 文档目录', '', '| 文档 | 内容 | 行数 |', '|---|---|---|');
  const TITLES = { [DOCS.files]: '文件清单：全部文件一览', [DOCS.backend]: '后端 app/：逐文件、逐函数', [DOCS.feJs]: '前端脚本：app.js、card-viewer.js、showcase.js', [DOCS.feHtml]: '前端页面：index.html、showcase.html、图标、PWA 清单', [DOCS.feCss]: '前端样式：分段说明 + 全部规则', [DOCS.designCode]: '设计脚本与原型页', [DOCS.designData]: '设计数据与文档', [DOCS.data]: '运行时数据：卡池、资源映射、种子存档', [DOCS.sql]: '数据库结构', [DOCS.meta]: '部署与仓库元文件', [DOCS.assets]: '图片素材：按目录', [DOCS.assetList]: '图片素材：逐条清单', [DOCS.xref]: '交叉引用：路由、环境变量、SQL、事件、DOM、依赖…', [DOCS.css]: 'CSS 类索引、变量、动画、断点' };
  for (const w of [...written].sort((a, b) => a.name.localeCompare(b.name))) out.push(`| [${w.name}](${w.name}) | ${TITLES[w.name] || ''} | ${fmt(w.lines)} |`);
  out.push('| [EVIDENCE.md](EVIDENCE.md) | 完整性证据：校验结果、变异自测、复现方法 | — |', '');
  out.push('## 索引粒度', '', '一条「单元」= 源码里一段有名字、有行范围的内容。下表是各类单元的数量；标 ✎ 的类型每条都有文字说明，其余只有机械条目（位置、名称、所属上级）。', '', '| 类型 | 数量 | 含义 |', '|---|---|---|');
  const MEANING = { fn: '✎ 具名函数（声明、赋值给变量 / 属性的函数）', cb: '匿名回调；3 行及以上的 ✎ 有说明', method: '✎ 类方法', class: '✎ 类', const: '✎ 模块级 const', let: '✎ 模块级 let', stmt: '✎ 模块级语句（路由注册、启动调用等）', import: 'import 语句', comment: '独立注释块', section: '✎ CSS 段（按注释划分）', rule: 'CSS 规则', atrule: 'CSS @规则（@media、@keyframes…）', block: 'HTML 区块（带 id 或语义标签）；跨多行的 ✎ 有说明', head: '<head> 内的元素', structure: 'html/head/body 标签行', script: '<script>', style: '✎ 内联 <style>', table: '✎ 数据库表', column: '✎ 数据库列 / CSV 列', constraint: '表级约束', index: '✎ 数据库索引', path: 'JSON 字段路径；浅层的 ✎ 有说明', file: '整文件条目', heading: 'Markdown 章节', preamble: 'Markdown 标题前内容', envvar: '✎ 环境变量', pattern: '.gitignore 规则', step: '✎ shell 脚本步骤', assign: '✎ Python 模块级赋值', directive: '✎ nginx 顶层指令', field: '类字段' };
  for (const [k, n] of Object.entries(cnt.unitKinds).sort((a, b) => b[1] - a[1])) out.push(`| ${KIND[k] || k} | ${n} | ${pipe(MEANING[k] || '')} |`);
  out.push('');
  const findings = path.join(DATA_DIR, 'findings.md');
  if (fs.existsSync(findings)) out.push(fs.readFileSync(findings, 'utf8').trim(), '');
  out.push('## 维护', '', '改了项目里的任何文件之后，在仓库根目录运行：', '', '```bash', `npm install --prefix ${SELF_DIR}/tools   # 仅首次`, `node ${SELF_DIR}/tools/update.mjs`, '```', '');
  out.push('它会重新提取、渲染、校验，并把还缺说明或说明可能过期的条目写进 `todo.json`。逐条对照源码填好 `desc`、把 `done` 改成 `true`，再运行同一条命令，直到显示「索引已是最新」。加 `--check` 只检查索引与当前代码是否一致。', '');
  out.push('- 本目录的 Markdown 都是生成的，直接改会被覆盖。能手改的只有 `todo.json`、`data/overview.md`（项目总览）和 `data/findings.md`（整理发现）。');
  out.push('- 条目按「文件 + 类型 + 名字 + 内容」认说明：行号移动不影响说明；内容变了、或说明里提到的名字被删掉了，会列为待核对。');
  out.push('- 发现某条说明写错了：在 `todo.json` 里写 `{ "items": [{ "id": "…", "desc": "改正后的说明", "done": true }] }` 再运行上面的命令。`id` 到 `data/index.json` 里查，文件小结的 `id` 就是文件路径。');
  out.push('- 说明里引用的别处代码如果只是改了行为、名字还在，程序发现不了。改动影响面较大时，用 [交叉引用](13-xref.md) 看一眼调用方的说明。');
  out.push('- 本目录不参与项目的运行与部署。', '');
  write('README.md', out);
}

/* ---------- 自检：每个文件 / 单元 / 素材目录恰好渲染一次 ---------- */
const expect = [...index.files.map((f) => anchorId('f', f.path)), ...index.units.map((u) => anchorId('u', u.id)), ...X.assetGroups.map((g) => anchorId('g', g.id))];
const missing = expect.filter((a) => !emitted.has(a));
const twice = [...emitted.entries()].filter(([, n]) => n > 1);
for (const w of written) console.log(`${w.name.padEnd(24)} ${String(w.lines).padStart(6)} 行 ${fmt(w.bytes).padStart(10)} 字节`);
console.log(`锚点：应有 ${expect.length}，已渲染 ${emitted.size}，缺 ${missing.length}，重复 ${twice.length}`);
if (missing.length || twice.length) {
  for (const a of missing.slice(0, 10)) { const u = index.units.find((x) => anchorId('u', x.id) === a); console.log(`  缺：${u ? u.id : a}`); }
  process.exit(1);
}
