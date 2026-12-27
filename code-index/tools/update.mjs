// 更新代码索引的唯一入口，在任何目录下都能运行：
//   node code-index/tools/update.mjs           收下 todo.json 里已核实的说明 → 提取 → 渲染 → 校验 → 列出还缺的说明
//   node code-index/tools/update.mjs --check   只看索引和当前代码是否一致，不写任何文件
// 退出码 0 = 索引已是最新且全部校验通过。
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, INDEX_DIR, DATA_DIR, TOOLS_DIR, readJson, writeJson } from './lib/common.mjs';
import { inventory } from './lib/inventory.mjs';
import { fingerprint, hasLineRef, pending } from './lib/semantic.mjs';

const INDEX = path.join(DATA_DIR, 'index.json');
const SEMANTIC = path.join(DATA_DIR, 'semantic.json');
const TODO = path.join(INDEX_DIR, 'todo.json');
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const CMD = `node ${rel(TOOLS_DIR)}/update.mjs`;

/* ---------- --check ---------- */
if (process.argv.includes('--check')) {
  const index = readJson(INDEX);
  const was = new Map(index.files.map((f) => [f.path, f.oid]));
  const now = new Map(inventory().files.map((f) => [f.path, f.oid]));
  const diff = [
    ...[...now].filter(([p]) => !was.has(p)).map(([p]) => `新文件  ${p}`),
    ...[...was].filter(([p]) => !now.has(p)).map(([p]) => `已删除  ${p}`),
    ...[...now].filter(([p, oid]) => was.has(p) && was.get(p) !== oid).map(([p]) => `有改动  ${p}`),
  ];
  const todo = pending(readJson(SEMANTIC), index).length;
  for (const d of diff.slice(0, 40)) console.log(d);
  if (diff.length > 40) console.log(`… 共 ${diff.length} 个文件`);
  if (todo) console.log(`另有 ${todo} 条说明待写或待核对`);
  console.log(diff.length || todo ? `索引不是最新的，先运行：${CMD}` : `索引与当前代码一致（${now.size} 个文件）`);
  process.exit(diff.length || todo ? 1 : 0);
}

if (!fs.existsSync(path.join(TOOLS_DIR, 'node_modules'))) {
  console.error(`缺少解析器，先运行一次：npm install --prefix ${rel(TOOLS_DIR)}`);
  process.exit(2);
}

/* ---------- 收下已核实的说明 ---------- */
const drafts = new Map();
if (fs.existsSync(TODO)) {
  const index = readJson(INDEX);
  const S = readJson(SEMANTIC);
  const targets = new Map([...index.units, ...index.xref.assetGroups].map((u) => [u.id, u]));
  const files = new Map(index.files.map((f) => [f.path, f]));
  let taken = 0;
  for (const it of readJson(TODO).items) {
    const isFile = files.has(it.id);
    const target = isFile ? files.get(it.id) : targets.get(it.id);
    const desc = String(it.desc || '').trim();
    if (!target) { if (it.done) console.log(`未收下 ${it.id}：索引里没有这个条目`); continue; }
    if (!it.done) { if (desc) drafts.set(it.id, desc); continue; }
    const bad = desc.length < (isFile ? 15 : 6) ? '说明太短' : hasLineRef(desc) ? '说明里写了行号（行一动就错，改用函数名 / 选择器名）' : it.hash !== undefined && fingerprint(target, '') !== it.hash ? '待办生成之后索引又变过' : null; // 手工加的条目不带 hash
    if (bad) { console.log(`未收下 ${it.id}：${bad}`); drafts.set(it.id, desc); continue; }
    const entry = { [isFile ? 'summary' : 'desc']: desc, verified: 'author', hash: fingerprint(target, desc) };
    if (isFile) S.files[it.id] = entry; else S.units[it.id] = entry;
    taken++;
  }
  if (taken) writeJson(SEMANTIC, S);
  console.log(`收下 ${taken} 条说明`);
}

/* ---------- 提取 → 渲染 → 校验 ---------- */
const run = (script) => {
  const r = spawnSync(process.execPath, ['--no-warnings', path.join(TOOLS_DIR, script)], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return { ok: r.status === 0, out: `${r.stdout || ''}${r.stderr || ''}`.trimEnd() };
};
const must = (script) => { const r = run(script); if (!r.ok) { console.error(`${script} 失败，索引没有更新：\n${r.out}`); process.exit(1); } return r; };
console.log(must('extract.mjs').out);
must('render.mjs');
const verified = run('verify.mjs');
must('render.mjs'); // 首页要写上刚得到的校验结果

/* ---------- 待办 ---------- */
const items = pending(readJson(SEMANTIC), readJson(INDEX)).map(({ hash, ...it }) => ({ ...it, desc: drafts.get(it.id) || it.desc, done: false, hash }));
if (items.length) {
  writeJson(TODO, { note: `逐条打开 where 指向的源码，把 desc 写成或改成与现在代码相符的说明（不写行号），再把 done 改成 true；全部处理完重新运行 ${CMD}`, items });
} else fs.rmSync(TODO, { force: true });

const lines = verified.out.split('\n');
// 说明没写完时 I 组必然不过，由下面的待办清单说明，不重复列
const failed = [];
let show = false;
for (const l of lines) {
  if (/^(PASS|FAIL|DETECTED|MISSED)/.test(l)) show = /^MISSED/.test(l) || (/^FAIL/.test(l) && !(items.length && /^FAIL\s+I\d/.test(l)));
  else if (!l.startsWith('        ')) show = false;
  if (show) failed.push(l);
}
if (failed.length) console.log(`\n校验发现问题：\n${failed.join('\n')}`);
if (items.length) {
  console.log(`\n还有 ${items.length} 条说明要写或核对 → ${rel(TODO)}`);
  for (const it of items.slice(0, 40)) console.log(`  [${it.reason}] ${it.id.includes('#') ? it.id : it.where}`);
  if (items.length > 40) console.log(`  … 其余见文件`);
}
console.log(`\n${lines.filter((l) => l.startsWith('结论：')).pop() || verified.out}`);
if (verified.ok && !items.length) console.log('索引已是最新');
process.exit(verified.ok && !items.length ? 0 : 1);
