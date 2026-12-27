/**
 * 账号测试：游客、绑定、换新存档时缘元不凭空变多，以及昵称头像、款式和磨损分布。npm test 运行。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-account-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');
process.env.ARK_FX_ENABLED = 'false';

const { createGuest, deleteGuestAccount, registerAccount, requestDeviceHash } = await import('../app/auth.js');
const { closeDb, one, query } = await import('../app/db.js');
const { TIERS, getCard, getPoolKeys } = await import('../app/catalog.js');
const { buildPool, draw, rollFinish, rollWear, setAutoSell } = await import('../app/draw.js');
const { stopMarket } = await import('../app/market.js');
const { clearProfile, ownerLabel, saveProfile, sendAvatar } = await import('../app/profile.js');
const { claimCheckin, claimRelief, welfareStatus } = await import('../app/welfare.js');
const { seeded } = await import('./seeded.mjs');

after(async () => {
  await stopMarket();
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

const request = (device) => ({ headers: { 'x-ri-device': device.repeat(32) }, ip: '127.0.0.1' });
const enter = async (device) => {
  const req = request(device);
  const guest = await createGuest(req);
  return { ...guest, req, session: { player_id: guest.playerId, device: requestDeviceHash(req) } };
};
const stateOf = async (id) => JSON.parse((await one('SELECT state_json FROM players WHERE player_id = ?', [id])).state_json);
const setBalance = (id, balance) => query("UPDATE players SET state_json = json_set(state_json, '$.balance', ?) WHERE player_id = ?", [balance, id]);

/** 只有尺寸信息的最小 JPEG。 */
const jpeg = (width, height = width) => {
  const data = Buffer.alloc(64);
  data.set([0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, 0, 0xff, 0xc0, 0, 17, 8]);
  data.writeUInt16BE(height, 13);
  data.writeUInt16BE(width, 15);
  return data.toString('base64');
};

test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保', async () => {
  const first = await enter('a');
  assert.equal(first.starter, true);
  assert.equal((await stateOf(first.playerId)).balance, 100);
  await claimCheckin(first.session);
  await setBalance(first.playerId, 5);
  await claimRelief(first.session);
  await registerAccount(first.req, first.session, { email: 'a@example.com', password: 'password-1' });
  assert.equal((await stateOf(first.playerId)).balance, 105);

  for (let round = 0; round < 3; round += 1) {
    const next = await enter('a');
    assert.notEqual(next.playerId, first.playerId);
    assert.equal(next.starter, false);
    assert.equal((await stateOf(next.playerId)).balance, 0);
    await assert.rejects(claimCheckin(next.session), /已经签到/);
    await assert.rejects(claimRelief(next.session), /已经领过/);
    assert.equal((await enter('a')).playerId, next.playerId);
    await deleteGuestAccount(next.session);
  }
  assert.equal((await enter('b')).starter, true);
});

test('新存档隔天照常签到', async () => {
  const day = 86400;
  const now = Math.floor(Date.now() / 1000);
  const guest = await enter('c');
  await claimCheckin(guest.session, now);
  await deleteGuestAccount(guest.session);
  const next = await enter('c');
  assert.equal((await welfareStatus(next.session, now)).checkin.claimed, true);
  assert.equal((await claimCheckin(next.session, now + day)).gained, 50);
});

test('昵称：清理隐藏字符，限制长度，清空后恢复编号', async () => {
  const { session, playerId } = await enter('d');
  const saved = await saveProfile(session, { nickname: '  阿米\u200b娅 \u202e 的\n兔子 ' });
  assert.equal(saved.label, '阿米娅 的 兔子');
  assert.equal((await stateOf(playerId)).profile.nickname, '阿米娅 的 兔子');
  await assert.rejects(saveProfile(session, { nickname: '一二三四五六七八九十一二三' }), /最多/);
  await assert.rejects(saveProfile(session, { nickname: { a: 1 } }), /格式/);
  await assert.rejects(saveProfile(session, { nickname: `啊${'\u0335'.repeat(11)}\u0335\u0335` }), /最多|太多/);
  assert.equal((await saveProfile(session, { nickname: '\u3164\u200b' })).label, ownerLabel(playerId));
  assert.equal((await stateOf(playerId)).balance, 100);
});

test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删', async () => {
  const { session } = await enter('e');
  const reply = { header: () => reply, type: () => reply, send: (data) => data };
  for (const bad of ['<svg/>', jpeg(200, 100), jpeg(2000), 'A'.repeat(400_000), 5, Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0]).toString('base64')]) {
    await assert.rejects(saveProfile(session, { avatar: bad }), { name: 'HttpError' });
  }
  const one1 = (await saveProfile(session, { avatar: jpeg(256) })).profile.avatar;
  assert.equal((await sendAvatar(one1, reply)).toString('base64'), jpeg(256));
  const two = (await saveProfile(session, { avatar: jpeg(128) })).profile.avatar;
  assert.notEqual(one1, two);
  await assert.rejects(sendAvatar(one1, reply), /不存在/);
  assert.equal((await saveProfile(session, { nickname: '小明' })).profile.avatar, two);
  assert.deepEqual((await clearProfile(session.player_id)).profile, { nickname: '', avatar: '' });
  const last = (await saveProfile(session, { avatar: jpeg(128) })).profile.avatar;
  await deleteGuestAccount(session);
  await assert.rejects(sendAvatar(last, reply), /不存在/);
});

test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围', () => {
  const random = seeded(3);
  const sample = (count) => Array.from({ length: 20000 }, () => rollWear(count, 0, random()));
  const mean = (list) => list.reduce((sum, value) => sum + value, 0) / list.length;
  const [single, many] = [sample(1), sample(10)];
  assert.ok(Math.abs(mean(single) - 0.645) < 0.01, mean(single));
  assert.ok(Math.abs(mean(many) - 0.435) < 0.01, mean(many));
  for (const list of [single, many]) assert.ok(list.some((wear) => wear < 0.07) && list.some((wear) => wear > 0.95) && list.every((wear) => wear >= 0 && wear <= 1));
});

test('六星：12 位干员各有红色和白色棱彩两张，概率从二星里扣，没有六星卡的卡池和原来一样', () => {
  const six = getPoolKeys(0).filter((key) => getCard(key).rarity === 'ultimate');
  assert.equal(six.length, 24);
  assert.equal(six.filter((key) => getCard(key).prism).length, 12);
  assert.equal(new Set(six.map((key) => getCard(key).face)).size, 24);
  assert.ok(six.every((key) => getCard(key).face && getCard(key).art && getCard(key.replace(/:[34]$/, ':2')).rarity === 'legendary'));
  const near = (series, expected) => buildPool({}, series).weights.forEach((weight, tier) => assert.ok(Math.abs(weight - expected[tier]) < 1e-9, `${series} ${tier} ${weight}`));
  near(0, [0.731, 0.21, 0.045, 0.012, 0.002]);
  near(getCard(six[0]).number, [0.6995, 0.27, 0.0275, 0.0025, 0.0005]);
  near(2, [0.7, 0.27, 0.0275, 0.0025, 0]);
});

test('特殊款式：约一成概率，四种均等，磨损偏低且不超过 50%', () => {
  const random = seeded(5);
  const styles = Array.from({ length: 40000 }, () => rollFinish(random()));
  const share = (finish) => styles.filter((one) => one === finish).length / styles.length;
  assert.ok(Math.abs(share(0) - 0.9) < 0.006, share(0));
  for (const finish of [1, 2, 3, 4]) assert.ok(Math.abs(share(finish) - 0.025) < 0.004, share(finish));
  assert.ok([0, 0.0999999, 0.1, 0.999999].every((unit, index) => rollFinish(unit) === [1, 4, 0, 0][index]));
  for (const count of [1, 100]) {
    const wears = Array.from({ length: 20000 }, () => rollWear(count, 1 + Math.floor(random() * 4), random()));
    assert.ok(wears.every((wear) => wear >= 0 && wear <= 0.5) && wears.some((wear) => wear > 0.47));
    assert.ok(Math.abs(wears.reduce((sum, wear) => sum + wear, 0) / wears.length - 0.2) < 0.01);
  }
});

test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖', async () => {
  const { session } = await enter('e');
  await setBalance(session.player_id, 100000);
  await query("UPDATE players SET state_json = json_set(state_json, '$.mixed_max_draws', 0) WHERE player_id = ?", [session.player_id]);
  const tiers = Object.fromEntries(TIERS.map((tier) => [tier, { enabled: true, keep_wear_lt: 0 }]));
  await setAutoSell(session, { request_id: 'sell', config: { enabled: true, protect_serial_lte: 0, tiers } });
  const { results, state } = await draw(session, { request_id: 'draw', series: 0, mode: 'many', count: 1000 });
  const special = results.filter(({ drawn }) => drawn.finish > 0);
  assert.ok(special.length > 50 && special.length < 160, special.length);
  for (const { drawn, auto_sold } of results) {
    assert.ok(Number.isInteger(drawn.finish) && drawn.finish >= 0 && drawn.finish <= 4);
    assert.equal(auto_sold > 0, drawn.finish === 0);
    if (drawn.finish) assert.ok(drawn.wear_float <= 0.5 && drawn.protected);
  }
  assert.equal(state.instances.filter((item) => item.finish > 0).length, special.length);
});
