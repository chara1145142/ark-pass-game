// SQL 提取器：手写分词（感知字符串与注释），按语句拆分；CREATE TABLE 再拆出列与约束。
import { UnitSink, clip, lineLocator } from './common.mjs';

const CONSTRAINT_RE = /^(PRIMARY\s+KEY|UNIQUE|FOREIGN\s+KEY|CONSTRAINT|CHECK|KEY|INDEX|FULLTEXT|SPATIAL)\b/i;

/** 把注释替换成等长空白（保留换行），便于后续按偏移定位 */
function blankComments(text) {
  const out = text.split('');
  let i = 0;
  const n = text.length;
  while (i < n) {
    const c = text[i];
    const d = text[i + 1];
    if (c === '-' && d === '-') {
      while (i < n && text[i] !== '\n') { if (text[i] !== '\r') out[i] = ' '; i++; }
    } else if (c === '/' && d === '*') {
      while (i < n && !(text[i] === '*' && text[i + 1] === '/')) { if (text[i] !== '\n' && text[i] !== '\r') out[i] = ' '; i++; }
      if (i < n) { out[i] = ' '; out[i + 1] = ' '; i += 2; }
    } else if (c === "'" || c === '"' || c === '`') {
      i++;
      while (i < n && text[i] !== c) i++;
      i++;
    } else i++;
  }
  return out.join('');
}

function splitTopLevel(body, baseOffset) {
  const parts = [];
  let depth = 0;
  let start = 0;
  let quote = null;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if (c === "'" || c === '"' || c === '`') { quote = c; continue; }
    if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === ',' && depth === 0) { parts.push({ text: body.slice(start, i), offset: baseOffset + start }); start = i + 1; }
  }
  parts.push({ text: body.slice(start), offset: baseOffset + start });
  return parts.filter((p) => p.text.trim());
}

export function extractSql(file, text, lines) {
  const sink = new UnitSink(file);
  const refs = { tables: [], indexes: [] };
  const clean = blankComments(text);
  const lineOf = lineLocator(text);

  // 语句切分
  const stmts = [];
  let start = 0;
  let quote = null;
  let inTrigger = false;
  for (let i = 0; i < clean.length; i++) {
    const c = clean[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if (c === "'" || c === '"' || c === '`') { quote = c; continue; }
    if (c !== ';') continue;
    const chunk = clean.slice(start, i);
    if (/^\s*CREATE\s+(TEMP\s+|TEMPORARY\s+)?TRIGGER\b/i.test(chunk)) {
      inTrigger = !/\bEND\s*$/i.test(chunk);
      if (inTrigger) continue;
    }
    if (chunk.trim()) stmts.push({ text: chunk, offset: start, end: i });
    start = i + 1;
  }
  if (clean.slice(start).trim()) stmts.push({ text: clean.slice(start), offset: start, end: clean.length - 1 });

  const isCommentLine = (n) => /^\s*(--|\/\*|\*)/.test(lines[n - 1] || '');
  const used = new Set();

  for (const s of stmts) {
    const lead = s.text.length - s.text.trimStart().length;
    const startLine = lineOf(s.offset + lead);
    const endLine = lineOf(s.end);
    const flat = s.text.replace(/\s+/g, ' ').trim();
    let docStart;
    let cursor = startLine - 1;
    while (cursor >= 1 && isCommentLine(cursor)) { used.add(cursor); docStart = cursor; cursor--; }
    const doc = docStart ? clip(lines.slice(docStart - 1, startLine - 1).map((l) => l.replace(/^\s*(--|\/\*|\*\/?)\s?/, '')).join(' '), 300) : undefined;

    let m;
    if ((m = /^CREATE\s+(?:TEMP(?:ORARY)?\s+)?TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?[`"\[]?([\w.]+)[`"\]]?\s*\(/i.exec(flat))) {
      const table = m[1];
      const open = s.text.indexOf('(');
      let depth = 0;
      let close = -1;
      for (let i = open; i < s.text.length; i++) {
        if (s.text[i] === '(') depth++;
        else if (s.text[i] === ')') { depth--; if (depth === 0) { close = i; break; } }
      }
      const options = clip(s.text.slice(close + 1), 120) || undefined;
      const tUnit = sink.add({ kind: 'table', name: table, start: startLine, end: endLine, docStart, doc, describe: true, options });
      const columns = [];
      const constraints = [];
      for (const part of splitTopLevel(s.text.slice(open + 1, close), s.offset + open + 1)) {
        const pl = part.text.length - part.text.trimStart().length;
        const pStart = lineOf(part.offset + pl);
        const pEnd = lineOf(part.offset + part.text.trimEnd().length - 1);
        const ptext = part.text.replace(/\s+/g, ' ').trim();
        if (CONSTRAINT_RE.test(ptext)) {
          constraints.push(ptext);
          sink.add({ kind: 'constraint', name: clip(ptext, 70), start: pStart, end: pEnd, parent: tUnit.id, describe: false, def: ptext });
        } else {
          const cm = /^[`"\[]?(\w+)[`"\]]?\s*(.*)$/.exec(ptext);
          const col = cm ? cm[1] : ptext;
          const def = cm ? cm[2] : '';
          columns.push({ name: col, def });
          sink.add({ kind: 'column', name: `${table}.${col}`, start: pStart, end: pEnd, parent: tUnit.id, describe: true, def });
        }
      }
      refs.tables.push({ table, columns, constraints, line: startLine });
    } else if ((m = /^CREATE\s+(UNIQUE\s+)?INDEX\s+(?:IF\s+NOT\s+EXISTS\s+)?[`"\[]?(\w+)[`"\]]?\s+ON\s+[`"\[]?(\w+)[`"\]]?\s*\((.*)\)/i.exec(flat))) {
      sink.add({ kind: 'index', name: m[2], start: startLine, end: endLine, docStart, doc, describe: true, table: m[3], columns: m[4].trim(), unique: Boolean(m[1]) || undefined });
      refs.indexes.push({ index: m[2], table: m[3], columns: m[4].trim(), unique: Boolean(m[1]), line: startLine });
    } else {
      const verb = flat.split(' ').slice(0, 3).join(' ');
      sink.add({ kind: 'stmt', name: clip(flat, 70), start: startLine, end: endLine, docStart, doc, describe: true, verb: clip(verb, 40) });
    }
  }

  // 未归属的注释行：连续成组，单列。
  let group = null;
  for (let n = 1; n <= lines.length; n++) {
    const free = isCommentLine(n) && !used.has(n) && !sink.units.some((u) => n >= u.start && n <= u.end);
    if (free) {
      if (group && group.end === n - 1) group.end = n;
      else { group = { start: n, end: n }; sink.add({ kind: 'comment', name: clip(lines[n - 1], 60), start: n, end: n, describe: false }); group.unit = sink.units[sink.units.length - 1]; }
      group.unit.end = n;
    }
  }
  return { units: sink.units, refs };
}
