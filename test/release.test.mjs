/**
 * 安装包发布信息的测试：未发布、已发布、缺文件和越界路径。npm test 运行。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-release-'));
const dir = path.join(root, 'app');
fs.mkdirSync(dir);
process.env.ARK_RELEASE_DIR = dir;

const { currentRelease, releaseInfo, sendApk } = await import('../app/release.js');

after(() => fs.rmSync(root, { recursive: true, force: true }));

const publish = (info) => fs.writeFileSync(path.join(dir, 'release.json'), JSON.stringify(info));
const info = { version_code: 2, version_name: '1.1.0', file: 'ark-pass-1.1.0.apk', notes: '在线更新' };

test('没有发布时返回空，下载报 404', async () => {
  assert.deepEqual(await releaseInfo(), { release: null });
  await assert.rejects(sendApk({}), (error) => error.status === 404);
});

test('只有发布信息、没有安装包时按未发布处理', async () => {
  publish(info);
  assert.deepEqual(await releaseInfo(), { release: null });
});

test('发布后返回版本信息，大小取自文件，不带服务器路径', async () => {
  fs.writeFileSync(path.join(dir, info.file), 'apk!');
  assert.deepEqual(await releaseInfo(), { release: { version_code: 2, version_name: '1.1.0', notes: '在线更新', size: 4 } });
});

test('下载返回安装包内容和文件名', async () => {
  const sent = { headers: {} };
  const reply = {
    type(value) { sent.type = value; return this; },
    header(name, value) { sent.headers[name] = value; return this; },
    send(body) { sent.body = body; return this; },
  };
  await sendApk(reply);
  assert.equal(sent.type, 'application/vnd.android.package-archive');
  assert.equal(sent.headers['Content-Disposition'], 'attachment; filename="ark-pass-1.1.0.apk"');
  assert.equal(sent.body.toString(), 'apk!');
});

test('发布信息不能指向目录以外的文件', async () => {
  fs.writeFileSync(path.join(root, 'secret.apk'), 'secret');
  publish({ ...info, file: '../secret.apk' });
  assert.equal(await currentRelease(), null);
});

test('发布信息损坏时报错，不当成未发布', async () => {
  fs.writeFileSync(path.join(dir, 'release.json'), '{');
  await assert.rejects(currentRelease(), SyntaxError);
});
