/**
 * 安卓安装包的发布信息。android/build.mjs 会同时生成安装包和 release.json，
 * 把两个文件放进 config.releaseDir 就算发布，不用重启服务。
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from './config.js';
import { HttpError } from './errors.js';

/** 读取当前发布的版本；还没发布过，或安装包文件不在，返回 null。 */
export async function currentRelease() {
  try {
    const info = JSON.parse(await fs.readFile(path.join(config.releaseDir, 'release.json'), 'utf8'));
    const file = path.join(config.releaseDir, path.basename(info.file));
    const { size } = await fs.stat(file);
    return { file, version_code: Number(info.version_code), version_name: String(info.version_name), notes: String(info.notes || ''), size };
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

/** 给客户端看的版本信息，不含服务器上的路径。 */
export async function releaseInfo() {
  const release = await currentRelease();
  if (!release) return { release: null };
  const { file, ...info } = release;
  return { release: info };
}

export async function sendApk(reply) {
  const release = await currentRelease();
  if (!release) throw new HttpError(404, '安装包还没有发布。');
  return reply
    .type('application/vnd.android.package-archive')
    .header('Content-Disposition', `attachment; filename="${path.basename(release.file)}"`)
    .send(await fs.readFile(release.file));
}
