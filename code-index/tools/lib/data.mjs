// 数据 / 配置 / 文档类文件的提取器。
import { execFileSync } from 'node:child_process';
import { UnitSink, clip, abs } from './common.mjs';

/* ---------------- JSON：结构(schema)推断 ---------------- */

const MAX_DEPTH = 7;
const typeOf = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v);

export function inferSchema(value) {
  const paths = new Map();
  const stat = (p) => {
    if (!paths.has(p)) paths.set(p, { path: p, count: 0, types: {}, distinct: new Map(), overflow: false });
    return paths.get(p);
  };
  const note = (s, v) => {
    const t = typeOf(v);
    s.count++;
    s.types[t] = (s.types[t] || 0) + 1;
    if (t === 'string' || t === 'number' || t === 'boolean') {
      if (!s.overflow) {
        const k = `${t}:${v}`;
        s.distinct.set(k, (s.distinct.get(k) || 0) + 1);
        if (s.distinct.size > 40) s.overflow = true;
      }
      if (t === 'number') { s.min = s.min === undefined ? v : Math.min(s.min, v); s.max = s.max === undefined ? v : Math.max(s.max, v); }
      if (t === 'string') { s.minLen = s.minLen === undefined ? v.length : Math.min(s.minLen, v.length); s.maxLen = s.maxLen === undefined ? v.length : Math.max(s.maxLen, v.length); }
    } else if (t === 'array') {
      s.minItems = s.minItems === undefined ? v.length : Math.min(s.minItems, v.length);
      s.maxItems = s.maxItems === undefined ? v.length : Math.max(s.maxItems, v.length);
      s.totalItems = (s.totalItems || 0) + v.length;
    } else if (t === 'object') {
      const n = Object.keys(v).length;
      s.minKeys = s.minKeys === undefined ? n : Math.min(s.minKeys, n);
      s.maxKeys = s.maxKeys === undefined ? n : Math.max(s.maxKeys, n);
    }
  };
  const isMap = (obj) => {
    const keys = Object.keys(obj);
    if (keys.length < 20) return false;
    const t0 = typeOf(obj[keys[0]]);
    return keys.every((k) => typeOf(obj[k]) === t0);
  };
  const walk = (v, p, depth) => {
    const s = stat(p);
    note(s, v);
    if (depth >= MAX_DEPTH) return;
    const t = typeOf(v);
    if (t === 'array') {
      for (const item of v) walk(item, `${p}[]`, depth + 1);
    } else if (t === 'object') {
      if (isMap(v)) {
        s.map = true;
        const keys = Object.keys(v);
        s.keySamples = keys.slice(0, 3);
        for (const k of keys) walk(v[k], `${p}.*`, depth + 1);
      } else {
        for (const k of Object.keys(v)) walk(v[k], `${p}.${/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}`, depth + 1);
      }
    }
  };
  walk(value, '$', 0);
  return [...paths.values()].map((s) => {
    const out = { path: s.path, count: s.count, types: s.types };
    for (const k of ['min', 'max', 'minLen', 'maxLen', 'minItems', 'maxItems', 'totalItems', 'minKeys', 'maxKeys', 'map', 'keySamples']) if (s[k] !== undefined) out[k] = s[k];
    if (s.distinct.size) {
      const values = [...s.distinct.entries()].map(([k, n]) => ({ v: clip(k.slice(k.indexOf(':') + 1), 60), n }));
      if (!s.overflow && values.length <= 12) out.enum = values;
      else { out.examples = values.slice(0, 3).map((x) => x.v); out.distinct = s.overflow ? '>40' : values.length; }
    }
    return out;
  });
}

export function extractJson(file, text, lines, { describePaths = true } = {}) {
  const sink = new UnitSink(file);
  let value;
  try {
    value = JSON.parse(text);
  } catch (error) {
    sink.add({ kind: 'file', name: '(整个文件)', start: 1, end: lines.length, describe: true });
    return { units: sink.units, refs: {}, error: String(error.message || error) };
  }
  const schema = inferSchema(value);
  sink.add({ kind: 'file', name: '(整个文件)', start: 1, end: lines.length, describe: false });
  const many = schema.length > 100;
  for (const s of schema) {
    const depth = (s.path.match(/\.|\[\]/g) || []).length;
    sink.add({ kind: 'path', name: s.path, start: 1, end: lines.length, describe: describePaths && (!many || depth <= 1), noLines: true, depth, schema: s });
  }
  return { units: sink.units, refs: {}, value };
}

/* ---------------- CSV ---------------- */

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

export function extractCsv(file, text, lines) {
  const sink = new UnitSink(file);
  const rows = parseCsv(text);
  const header = rows[0] || [];
  const body = rows.slice(1);
  sink.add({ kind: 'file', name: '(整个文件)', start: 1, end: lines.length, describe: false, rows: body.length, columns: header.length });
  header.forEach((name, i) => {
    const counts = new Map();
    for (const r of body) counts.set(r[i], (counts.get(r[i]) || 0) + 1);
    const values = [...counts.entries()];
    sink.add({
      kind: 'column', name, start: 1, end: 1, describe: true, noLines: true,
      distinct: values.length,
      ...(values.length <= 12 ? { enum: values.map(([v, n]) => ({ v: clip(v, 60), n })) } : { examples: values.slice(0, 3).map(([v]) => clip(v, 80)) }),
    });
  });
  return { units: sink.units, refs: {}, rows: body, header };
}

/* ---------------- Markdown ---------------- */

export function extractMarkdown(file, text, lines) {
  const sink = new UnitSink(file);
  const heads = [];
  let fence = false;
  lines.forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; return; }
    if (fence) return;
    const m = /^(#{1,6})\s+(.*)$/.exec(line);
    if (m) heads.push({ level: m[1].length, title: m[2].trim(), line: i + 1 });
  });
  if (!heads.length || heads[0].line > 1) {
    const end = heads.length ? heads[0].line - 1 : lines.length;
    sink.add({ kind: 'preamble', name: '(标题前内容)', start: 1, end, describe: false });
  }
  const stack = [];
  heads.forEach((h, i) => {
    let end = lines.length;
    for (let j = i + 1; j < heads.length; j++) if (heads[j].level <= h.level) { end = heads[j].line - 1; break; }
    while (stack.length && stack[stack.length - 1].level >= h.level) stack.pop();
    const unit = sink.add({ kind: 'heading', name: `${'#'.repeat(h.level)} ${h.title}`, start: h.line, end, parent: stack.length ? stack[stack.length - 1].unit.id : null, describe: false, level: h.level });
    stack.push({ level: h.level, unit });
  });
  return { units: sink.units, refs: {} };
}

/* ---------------- 通用：按行的小格式 ---------------- */

/** 把紧贴在 startLine 上方的注释行并入 doc，返回 docStart（或 undefined） */
function docAbove(lines, startLine, isComment, used) {
  let docStart;
  let cursor = startLine - 1;
  while (cursor >= 1 && isComment(lines[cursor - 1])) { used.add(cursor); docStart = cursor; cursor--; }
  return docStart;
}
function looseComments(sink, lines, isComment, used) {
  let unit = null;
  for (let n = 1; n <= lines.length; n++) {
    const free = isComment(lines[n - 1]) && !used.has(n) && !sink.units.some((u) => n >= (u.docStart || u.start) && n <= u.end);
    if (!free) { unit = null; continue; }
    if (unit && unit.end === n - 1) unit.end = n;
    else unit = sink.add({ kind: 'comment', name: clip(lines[n - 1], 60), start: n, end: n, describe: false });
  }
}
const hashComment = (l) => /^\s*#/.test(l);

export function extractEnv(file, text, lines) {
  const sink = new UnitSink(file);
  const used = new Set();
  const refs = { envExample: [] };
  lines.forEach((line, i) => {
    const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(line);
    if (!m) return;
    const docStart = docAbove(lines, i + 1, hashComment, used);
    sink.add({ kind: 'envvar', name: m[1], start: i + 1, end: i + 1, docStart, describe: true, value: m[2] });
    refs.envExample.push({ name: m[1], value: m[2], line: i + 1 });
  });
  looseComments(sink, lines, hashComment, used);
  return { units: sink.units, refs };
}

export function extractGitignore(file, text, lines) {
  const sink = new UnitSink(file);
  lines.forEach((line, i) => {
    if (!line.trim()) return;
    sink.add({ kind: hashComment(line) ? 'comment' : 'pattern', name: line.trim(), start: i + 1, end: i + 1, describe: false });
  });
  return { units: sink.units, refs: {} };
}

export function extractIni(file, text, lines) {
  const sink = new UnitSink(file);
  const used = new Set();
  const refs = { iniKeys: [] };
  const isComment = (l) => /^\s*[#;]/.test(l);
  const heads = [];
  lines.forEach((line, i) => { const m = /^\s*\[([^\]]+)\]\s*$/.exec(line); if (m) heads.push({ name: m[1], line: i + 1 }); });
  heads.forEach((h, i) => {
    let end = (heads[i + 1] ? heads[i + 1].line - 1 : lines.length);
    while (end > h.line && (!lines[end - 1].trim() || isComment(lines[end - 1]))) end--;
    const docStart = docAbove(lines, h.line, isComment, used);
    const keys = [];
    for (let n = h.line + 1; n <= end; n++) {
      const m = /^\s*([\w.-]+)\s*=\s*(.*)$/.exec(lines[n - 1]);
      if (m) { keys.push({ key: m[1], value: m[2], line: n }); refs.iniKeys.push({ section: h.name, key: m[1], value: m[2], line: n }); }
    }
    sink.add({ kind: 'section', name: `[${h.name}]`, start: h.line, end, docStart, describe: true, keys });
  });
  looseComments(sink, lines, isComment, used);
  return { units: sink.units, refs };
}

/* ---------------- nginx ---------------- */

export function extractNginx(file, text, lines) {
  const sink = new UnitSink(file);
  const used = new Set();
  const refs = { nginx: [] };
  const lineOfOffset = (() => { const starts = [0]; for (let i = 0; i < text.length; i++) if (text[i] === '\n') starts.push(i + 1); return (o) => { let lo = 0, hi = starts.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= o) lo = mid; else hi = mid - 1; } return lo + 1; }; })();
  const stack = [];
  let buf = '';
  let bufStart = -1;
  let quote = null;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quote) { buf += c; if (c === quote) quote = null; continue; }
    if (c === '#') { while (i < text.length && text[i] !== '\n') i++; continue; }
    if (c === '"' || c === "'") { quote = c; if (bufStart < 0) bufStart = i; buf += c; continue; }
    if (c === '{') {
      const head = buf.replace(/\s+/g, ' ').trim();
      const startLine = lineOfOffset(bufStart < 0 ? i : bufStart);
      const parent = stack[stack.length - 1] || null;
      const unit = sink.add({ kind: 'block', name: head, start: startLine, end: startLine, parent: parent ? parent.id : null, describe: true, directives: [] });
      if (!parent) unit.docStart = docAbove(lines, startLine, hashComment, used);
      stack.push(unit);
      buf = ''; bufStart = -1;
    } else if (c === '}') {
      const unit = stack.pop();
      if (unit) unit.end = lineOfOffset(i);
      buf = ''; bufStart = -1;
    } else if (c === ';') {
      const d = buf.replace(/\s+/g, ' ').trim();
      if (d) {
        const line = lineOfOffset(bufStart);
        const parent = stack[stack.length - 1];
        refs.nginx.push({ block: parent ? parent.name : '(top)', directive: d, line });
        if (parent) parent.directives.push({ text: clip(d, 200), line });
        else sink.add({ kind: 'directive', name: clip(d, 70), start: line, end: lineOfOffset(i), docStart: docAbove(lines, line, hashComment, used), describe: true });
      }
      buf = ''; bufStart = -1;
    } else {
      if (bufStart < 0 && !/\s/.test(c)) bufStart = i;
      if (bufStart >= 0) buf += c;
    }
  }
  looseComments(sink, lines, hashComment, used);
  return { units: sink.units, refs };
}

/* ---------------- shell ---------------- */

export function extractShell(file, text, lines) {
  const sink = new UnitSink(file);
  let depth = 0;
  let heredoc = null;
  let start = null;
  const flush = (end) => {
    if (start === null) return;
    const first = lines.slice(start - 1, end).find((l) => l.trim() && !hashComment(l)) || lines[start - 1];
    const allComment = lines.slice(start - 1, end).every((l) => !l.trim() || hashComment(l));
    sink.add({ kind: allComment ? 'comment' : 'step', name: clip(first, 70), start, end, describe: !allComment });
    start = null;
  };
  lines.forEach((line, i) => {
    const n = i + 1;
    const t = line.trim();
    if (heredoc) { if (t === heredoc) heredoc = null; return; }
    if (!t) { if (depth === 0) flush(n - 1); return; }
    if (start === null) start = n;
    if (hashComment(line)) return;
    const hd = /<<-?\s*(['"]?)([A-Za-z_][\w]*)\1/.exec(line);
    if (hd) heredoc = hd[2];
    const code = t.replace(/(["'])(?:\\.|(?!\1).)*\1/g, '');
    if (/^(if|for|while|until|case)\b/.test(code)) depth++;
    if (/(^|[\s;])(fi|done|esac)\b\s*(;|$|\||&|>)/.test(code) || /^(fi|done|esac)\b/.test(code)) depth = Math.max(0, depth - 1);
    const opens = (code.match(/\{\s*$/g) || []).length + (/^\w[\w-]*\s*\(\)\s*\{/.test(code) && !/\{\s*$/.test(code) ? 1 : 0);
    const closes = /^\}/.test(code) ? 1 : 0;
    depth = Math.max(0, depth + opens - closes);
  });
  flush(lines.length);
  return { units: sink.units, refs: {} };
}

/* ---------------- Python（调用系统 python 的 ast 模块） ---------------- */

const PY_AST = `
import ast, json, sys
src = open(sys.argv[1], encoding='utf-8-sig').read()
tree = ast.parse(src)
out = []
def label(node):
    seg = ast.get_source_segment(src, node) or type(node).__name__
    return ' '.join(seg.split())[:70]
def walk(body, parent):
    for node in body:
        kind = 'stmt'; name = label(node)
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            kind = 'fn'; name = node.name
        elif isinstance(node, ast.ClassDef):
            kind = 'class'; name = node.name
        elif isinstance(node, (ast.Import, ast.ImportFrom)):
            kind = 'import'
        elif isinstance(node, (ast.Assign, ast.AnnAssign, ast.AugAssign)) and parent is None:
            kind = 'assign'
            targets = node.targets if isinstance(node, ast.Assign) else [node.target]
            name = ', '.join(ast.get_source_segment(src, t) or '?' for t in targets)
        elif parent is not None:
            continue
        idx = len(out)
        calls = sorted({ast.get_source_segment(src, c.func) or '' for c in ast.walk(node) if isinstance(c, ast.Call)})
        out.append({'kind': kind, 'name': name, 'start': min([node.lineno] + [d.lineno for d in getattr(node, 'decorator_list', [])]), 'end': node.end_lineno, 'parent': parent, 'calls': [c for c in calls if len(c) < 60]})
        if kind in ('fn', 'class'):
            walk(node.body, idx)
walk(tree.body, None)
print(json.dumps(out))
`;

export function extractPython(file, text, lines) {
  const sink = new UnitSink(file);
  const used = new Set();
  let nodes;
  try {
    nodes = JSON.parse(execFileSync('python', ['-I', '-c', PY_AST, abs(file)], { encoding: 'utf8' }));
  } catch (error) {
    sink.add({ kind: 'file', name: '(整个文件)', start: 1, end: lines.length, describe: true });
    return { units: sink.units, refs: {}, error: String(error.message || error).slice(0, 300) };
  }
  const made = [];
  const refs = { imports: [] };
  nodes.forEach((n) => {
    const unit = sink.add({
      kind: n.kind, name: n.name, start: n.start, end: n.end, parent: n.parent === null ? null : made[n.parent].id,
      describe: n.kind !== 'import', calls: n.calls.length ? n.calls : undefined,
    });
    if (n.parent === null) unit.docStart = docAbove(lines, n.start, hashComment, used);
    if (n.kind === 'import') refs.imports.push({ source: n.name, line: n.start, unit: unit.id, specifiers: [] });
    made.push(unit);
  });
  looseComments(sink, lines, hashComment, used);
  return { units: sink.units, refs, parser: 'python ast' };
}

/* ---------------- 其它 ---------------- */

export function extractWholeFile(file, lines, extra = {}) {
  const sink = new UnitSink(file);
  sink.add({ kind: 'file', name: '(整个文件)', start: 1, end: Math.max(1, lines.length), describe: true, ...extra });
  return { units: sink.units, refs: {} };
}

/** ZIP 中央目录（不解压）。传入完整 zip 的 Buffer。 */
export function zipEntries(buf) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 65535); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) return null;
  const total = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const entries = [];
  for (let n = 0; n < total; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) break;
    const method = buf.readUInt16LE(p + 10);
    const csize = buf.readUInt32LE(p + 20);
    const usize = buf.readUInt32LE(p + 24);
    const nlen = buf.readUInt16LE(p + 28);
    const elen = buf.readUInt16LE(p + 30);
    const clen = buf.readUInt16LE(p + 32);
    const flags = buf.readUInt16LE(p + 8);
    const name = buf.subarray(p + 46, p + 46 + nlen).toString(flags & 0x800 ? 'utf8' : 'latin1');
    entries.push({ name, method, csize, usize });
    p += 46 + nlen + elen + clen;
  }
  return { declared: total, entries };
}
