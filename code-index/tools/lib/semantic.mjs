// 说明文字（data/semantic.json）的匹配规则：按「文件 + 类型 + 名字 + 内容指纹」认条目，不按行号。
//   行号移动            → 说明原样保留
//   内容变了            → 说明保留，但判为「待核对」
//   搬到别的文件         → 说明跟着走；搬的时候内容也变了则「待核对」
//   提到的东西被删掉了    → 判为「待核对」
import crypto from 'node:crypto';

const sha = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 12);

/** 一段源码的指纹：忽略换行符、缩进与空行 */
export const textHash = (lines, from = 1, to = lines.length) => sha(lines.slice(from - 1, to).map((l) => l.trim()).filter(Boolean).join('\n'));
export const factsHash = (value) => sha(JSON.stringify(value));

/** 没有行范围的条目（JSON 字段、CSV 列）：类型、枚举值、代码是否用到，以及说明里引用到的那几个统计数字 */
function schemaHash(u, desc) {
  const s = u.schema || u;
  const facts = [Object.keys(s.types || {}).sort(), (s.enum || []).map((e) => String(e.v)).sort(), u.codeRefs ? u.codeRefs.count > 0 : null];
  const numbers = new Set(String(desc).replace(/(\d),(?=\d{3})/g, '$1').match(/\d+(?:\.\d+)?/g) || []);
  for (const k of ['count', 'distinct', 'min', 'max', 'minItems', 'maxItems', 'totalItems', 'minKeys', 'maxKeys']) if (typeof s[k] === 'number' && numbers.has(String(s[k]))) facts.push(`${k}=${s[k]}`);
  return factsHash(facts);
}
export const fingerprint = (u, desc) => u.hash || schemaHash(u, desc);

/** 说明里不许写行号：别处的行一动就错，而且没法自动发现 */
export const hasLineRef = (text) => /\bL\d+\b|第\s*\d+\s*行/.test(String(text).replace(/`[^`]*`/g, ''));

const splitId = (id) => { const m = /^(.*?)#([a-zA-Z]+):([\s\S]*)@(\d+)(?:~\d+)?$/.exec(id); return m && { file: m[1], kind: m[2], name: m[3], start: Number(m[4]) }; };
const NAMED = new Set(['fn', 'class', 'method', 'const', 'let', 'var', 'table', 'column', 'index', 'envvar', 'assign']);
const lastPart = (name) => name.split('.').pop();
const tokensOf = (ix) => new Set([
  ...ix.units.filter((u) => NAMED.has(u.kind)).map((u) => lastPart(u.name)),
  ...ix.xref.htmlIds.map((r) => r.id), ...ix.xref.htmlClasses.map((r) => r.name), ...ix.xref.cssClassTokens.map((r) => r.name),
  ...ix.xref.envTable.map((e) => e.name), ...ix.xref.routes.map((r) => r.path), ...ix.files.map((f) => f.path.split('/').pop()),
].filter((t) => t.length >= 4));
const mentions = (text, token) => text.includes(token) && new RegExp(`(?<![\\w$-])${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w$-])`).test((text.match(/`[^`]*`/g) || []).join(' '));

/** 重新提取之后，把旧说明对应到新条目上。prev 为上一份 index.json（可为空）。 */
export function syncSemantic(S, index, prev) {
  const units = index.units.filter((u) => u.describe);
  const pool = [];
  const load = (table, removed) => { for (const [id, e] of Object.entries(table || {})) { const p = splitId(id); if (p) pool.push({ id, ...p, e, removed, used: false }); } };
  load(S.units, 0);
  load(S.removed, 1); // 以前删掉的也参与匹配：撤销删除、切换分支时说明能找回来
  pool.sort((a, b) => a.removed - b.removed || a.start - b.start);
  const bucket = (keyOf) => { const m = new Map(); for (const o of pool) { const k = keyOf(o); if (!m.has(k)) m.set(k, []); m.get(k).push(o); } return m; };
  const local = (x) => `${x.file}\u0000${x.kind}\u0000${x.name}`;
  const global = (x) => `${x.kind}\u0000${x.name}`;
  const byLocal = bucket(local);
  const byGlobal = bucket(global);

  const next = {};
  const same = (o, u) => o.e.hash === fingerprint(u, o.e.desc);
  const claim = (u, o) => { o.used = true; next[u.id] = o.e; };
  for (const u of units) { const o = (byLocal.get(local(u)) || []).find((x) => !x.used && same(x, u)); if (o) claim(u, o); }
  for (const u of units) { if (next[u.id]) continue; const o = (byLocal.get(local(u)) || []).find((x) => !x.used); if (o) claim(u, o); }
  for (const u of units) {
    if (next[u.id]) continue;
    const list = (byGlobal.get(global(u)) || []).filter((x) => same(x, u));
    const moved = list.find((x) => !x.used);
    if (moved) claim(u, moved);
    else if (list.length) next[u.id] = { ...list[0].e, hash: null, why: `与 ${list[0].id} 内容相同，说明是照搬的` };
  }
  // 搬家时顺手改了内容（例如加上 export）：旧说明带过来，等着核对
  for (const u of units) {
    if (next[u.id]) continue;
    const o = (byGlobal.get(global(u)) || []).find((x) => !x.used && !x.removed);
    if (o) { o.used = true; next[u.id] = { ...o.e, hash: null, why: `从 ${o.file} 搬来，内容有变` }; }
  }
  for (const g of index.xref.assetGroups) if (S.units[g.id]) next[g.id] = S.units[g.id];

  const files = {};
  const oldFiles = { ...S.removedFiles, ...S.files };
  const texts = index.files.filter((f) => f.type !== 'image');
  for (const f of texts) if (oldFiles[f.path]) files[f.path] = oldFiles[f.path];
  const free = Object.entries(oldFiles).filter(([p]) => !files[p]);
  for (const f of texts) {
    if (files[f.path]) continue;
    const hit = free.find(([, e]) => e.hash === f.hash);
    if (hit) files[f.path] = { ...hit[1], hash: null, why: `由 ${hit[0]} 改名而来` };
  }

  // 说明里提到、但这次改动后已经不存在的名字；名字又回来了（撤销删除）就自动解除
  const now = tokensOf(index);
  for (const table of [next, files]) for (const [id, e] of Object.entries(table)) if (e.gone && now.has(e.gone.name)) { const { gone, why, ...rest } = e; table[id] = { ...rest, hash: gone.hash }; }
  if (prev) {
    for (const t of [...tokensOf(prev)].filter((x) => !now.has(x))) {
      for (const [id, e] of Object.entries(next)) if (e.hash && mentions(e.desc, t)) next[id] = { ...e, hash: null, why: `说明提到的 ${t} 已不存在`, gone: { name: t, hash: e.hash } };
      for (const [p, e] of Object.entries(files)) if (e.hash && mentions(e.summary, t)) files[p] = { ...e, hash: null, why: `小结提到的 ${t} 已不存在`, gone: { name: t, hash: e.hash } };
    }
  }

  const removed = Object.fromEntries(pool.filter((o) => !o.used).slice(0, 500).reverse().map((o) => [o.id, o.e]));
  const removedFiles = Object.fromEntries(free.slice(-100));
  return { units: next, files, removed, removedFiles };
}

/** 还需要写或核对的说明 */
export function pending(S, index) {
  const out = [];
  const reasonOf = (e, hash) => (!e ? '新增' : e.hash === hash ? null : e.why || '代码已改');
  const push = (id, where, target, e, text) => {
    const reason = reasonOf(e, e ? fingerprint(target, text) : null);
    if (reason) out.push({ id, where, reason, desc: text || '', hash: fingerprint(target, '') });
  };
  for (const u of index.units) if (u.describe) { const e = S.units[u.id]; push(u.id, u.noLines ? u.file : `${u.file}:${u.start}${u.end > u.start ? `-${u.end}` : ''}`, u, e, e && e.desc); }
  for (const f of index.files) if (f.type !== 'image') { const e = S.files[f.path]; push(f.path, `${f.path}（文件小结）`, f, e, e && e.summary); }
  for (const g of index.xref.assetGroups) { const e = S.units[g.id]; push(g.id, `${g.dir}/（素材目录）`, g, e, e && e.desc); }
  return out;
}
