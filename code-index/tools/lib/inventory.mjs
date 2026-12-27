// 清点工作区：git 看得见的文件 = 已跟踪 + 未跟踪但没被忽略 − 已从磁盘删除；不含索引自身目录。
// 每个文件给出「当前磁盘内容」对应的 blob id，因此改了还没提交、甚至还没 git add 的代码也能建索引。
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { ROOT, SELF_DIR, IMAGE_EXT, extOf, abs } from './common.mjs';

export const git = (args, input) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, input });
const nul = (s) => s.split('\0').filter(Boolean);
/** 索引自身目录之外（以 / 结尾的是嵌套的其它仓库，也跳过） */
export const outside = (p) => p !== SELF_DIR && !p.startsWith(`${SELF_DIR}/`) && !p.endsWith('/');

export function inventory() {
  // git status 一次给出删除 / 修改 / 未跟踪，并顺带刷新 git 自己的文件状态缓存，之后的 git 命令都会快很多
  const status = nul(git(['status', '--porcelain', '--no-renames', '-uall', '-z'])).map((r) => ({ xy: r.slice(0, 2), path: r.slice(3) })).filter((r) => outside(r.path));
  const files = new Map();
  for (const rec of nul(git(['ls-files', '-s', '-z']))) {
    const [meta, path] = rec.split('\t');
    const [mode, oid] = meta.split(' ');
    if (outside(path)) files.set(path, { path, mode, oid });
  }
  for (const r of status) if (r.xy[1] === 'D') files.delete(r.path);

  // 换行符信息要逐个读文件内容，只对文本文件取（压缩包分卷有上百 MB）
  const text = [...files.keys()].filter((p) => !IMAGE_EXT.has(extOf(p)) && !/\.part-\d+$/.test(p));
  if (text.length) {
    for (const rec of nul(git(['ls-files', '--eol', '-z', '--', ...text]))) {
      const [meta, path] = rec.split('\t');
      const m = /i\/(\S*)\s+w\/(\S*)/.exec(meta);
      if (m && files.has(path)) files.get(path).eol = { index: m[1], worktree: m[2] };
    }
  }

  // 已提交内容的字节数
  const head = new Map();
  for (const rec of nul(git(['ls-tree', '-r', '-l', '-z', 'HEAD']))) {
    const [meta, path] = rec.split('\t');
    const [, , oid, size] = meta.split(/\s+/);
    head.set(path, { oid, size: Number(size) });
  }

  // 改过的和未跟踪的文件：按 git add 时会得到的内容重新算 blob id。
  // 仓库里本来就是 CRLF 的文件，git 不会再做换行归一化，所以按原始字节算。
  for (const r of status) if (r.xy === '??') files.set(r.path, { path: r.path, mode: '100644' });
  const changed = status.filter((r) => r.xy[1] !== ' ' && files.has(r.path)).map((r) => r.path);
  const hash = (list, raw) => { if (list.length) git(['hash-object', ...(raw ? ['--no-filters'] : []), '--stdin-paths'], `${list.join('\n')}\n`).trim().split('\n').forEach((oid, i) => { files.get(list[i]).oid = oid; }); };
  const isCrlf = (p) => ['crlf', 'mixed'].includes(files.get(p).eol?.index);
  hash(changed.filter(isCrlf), true);
  hash(changed.filter((p) => !isCrlf(p)), false);

  const uncommitted = [];
  for (const f of files.values()) {
    const h = head.get(f.path);
    if (h && h.oid === f.oid) { f.blobBytes = h.size; continue; }
    uncommitted.push(`${h ? 'M' : 'A'} ${f.path}`);
    const buf = fs.readFileSync(abs(f.path));
    f.blobBytes = IMAGE_EXT.has(extOf(f.path)) || isCrlf(f.path) ? buf.length : Buffer.byteLength(buf.toString('latin1').replace(/\r\n/g, '\n'), 'latin1');
  }
  for (const p of head.keys()) if (outside(p) && !files.has(p)) uncommitted.push(`D ${p}`);
  return { files: [...files.values()].sort((a, b) => (a.path < b.path ? -1 : 1)), uncommitted: uncommitted.sort() };
}
