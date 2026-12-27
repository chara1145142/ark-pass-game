/**
 * 农庄的存取和好友串门。规则在 farm-engine.js。
 *
 * 农庄存档放在玩家 state_json 的 farm 字段，只由 /api/farm/* 返回，主站的状态接口会剔除它。
 * 时间推进是惰性的：每次读写前先把农庄推进到当前时刻。
 */
import crypto from 'node:crypto';
import { withTransaction } from './db.js';
import { HttpError } from './errors.js';
import { ownerLabel, profileColumns, profileOf } from './profile.js';
import { ACTIONS, advance, allowance, catalog, normalizeFarm, pilfer, productName } from './farm-engine.js';

const { FRIEND_RULES: FRIENDS } = catalog;
const LIST_MAX = 200;

/** 读出玩家并推进到 now，返回 { state, events } 和引擎用的 farm / wallet / now / random。 */
async function load(conn, playerId, now) {
  const [[row]] = await conn.execute('SELECT state_json FROM players WHERE player_id = ?', [playerId]);
  if (!row) throw new HttpError(404, '没有找到这个农庄号。');
  const state = JSON.parse(row.state_json);
  const profile = profileOf(state);
  const game = { id: playerId, state, label: ownerLabel(playerId, profile.nickname), avatar: profile.avatar, farm: normalizeFarm(state.farm, now), wallet: Number(state.balance) || 0, now, random: Math.random };
  game.events = advance(game);
  return game;
}

async function save(conn, game) {
  game.state.farm = game.farm;
  game.state.balance = game.wallet;
  await conn.execute(
    'UPDATE players SET state_json = ?, version = version + 1, updated_at = CURRENT_TIMESTAMP WHERE player_id = ?',
    [JSON.stringify(game.state), game.id]
  );
}

/** 田块、畜栏、鱼塘、客位的序号；没给或不是整数时用 -1，对应不到任何一格。 */
const indexOf = (body) => (Number.isInteger(body.index) ? body.index : -1);
const unreadOf = (farm) => farm.inbox.filter((item) => !item.read).length;

function payload(game) {
  const { inbox, ...farm } = game.farm;
  return {
    player: game.id,
    label: game.label,
    server_now: game.now,
    balance: game.wallet,
    allowance: allowance(game.farm),
    unread: unreadOf(game.farm),
    farm,
    events: game.events,
  };
}

/** 当前农庄；body.catalog 为真时带上数值表。 */
export async function farmState(session, body, now = Date.now()) {
  return withTransaction(async (conn) => {
    const game = await load(conn, session.player_id, now);
    await save(conn, game);
    return { ...payload(game), ...(body.catalog ? { catalog } : {}) };
  });
}

export async function farmAction(session, body, now = Date.now()) {
  const input = { ...body, index: indexOf(body) };
  if (!Object.hasOwn(ACTIONS, body.action)) throw new HttpError(400, '未知的农庄操作。');
  return withTransaction(async (conn) => {
    const game = await load(conn, session.player_id, now);
    const message = ACTIONS[body.action](game, input);
    await save(conn, game);
    return { message, ...payload(game) };
  });
}

// ---------- 好友 ----------

function targetOf(session, body) {
  const target = String(body.player || '').trim().toUpperCase();
  if (!target) throw new HttpError(400, '请填写农庄号。');
  if (target === session.player_id) throw new HttpError(400, '这是你自己的农庄。');
  return target;
}

async function requireMutual(conn, me, other) {
  const [rows] = await conn.execute(
    'SELECT 1 FROM follows WHERE (follower_id = ? AND followee_id = ?) OR (follower_id = ? AND followee_id = ?)',
    [me, other, other, me]
  );
  if (rows.length < 2) throw new HttpError(403, '互相关注后才能串门。');
}

async function socialOf(conn, game) {
  const [following] = await conn.execute(
    `SELECT f.followee_id AS id, ${profileColumns('p')}, EXISTS (SELECT 1 FROM follows b WHERE b.follower_id = f.followee_id AND b.followee_id = f.follower_id) AS mutual
       FROM follows f JOIN players p ON p.player_id = f.followee_id WHERE f.follower_id = ? ORDER BY f.created_at DESC, f.followee_id`,
    [game.id]
  );
  const [followers] = await conn.execute(
    `SELECT f.follower_id AS id, ${profileColumns('p')} FROM follows f JOIN players p ON p.player_id = f.follower_id
      WHERE f.followee_id = ? AND NOT EXISTS (SELECT 1 FROM follows b WHERE b.follower_id = f.followee_id AND b.followee_id = f.follower_id)
      ORDER BY f.created_at DESC, f.follower_id LIMIT ${LIST_MAX}`,
    [game.id]
  );
  const named = (rows) => rows.map(({ id, nickname, avatar }) => ({ id, label: ownerLabel(id, nickname), avatar: avatar || '' }));
  return {
    player: game.id,
    friends: named(following.filter((row) => row.mutual)),
    waiting: named(following.filter((row) => !row.mutual)),
    followers: named(followers),
    inbox: game.farm.inbox,
    unread: unreadOf(game.farm),
  };
}

export async function farmSocial(session, now = Date.now()) {
  return withTransaction(async (conn) => socialOf(conn, await load(conn, session.player_id, now)));
}

export async function setFollow(session, body, now = Date.now()) {
  const target = targetOf(session, body);
  return withTransaction(async (conn) => {
    if (body.follow) {
      await load(conn, target, now);
      const [[{ total }]] = await conn.execute('SELECT COUNT(*) AS total FROM follows WHERE follower_id = ? AND followee_id <> ?', [session.player_id, target]);
      if (total >= LIST_MAX) throw new HttpError(400, `最多关注 ${LIST_MAX} 座农庄。`);
      await conn.execute('INSERT OR IGNORE INTO follows (follower_id, followee_id) VALUES (?, ?)', [session.player_id, target]);
    } else {
      await conn.execute('DELETE FROM follows WHERE follower_id = ? AND followee_id = ?', [session.player_id, target]);
    }
    const social = await socialOf(conn, await load(conn, session.player_id, now));
    const mutual = social.friends.some((friend) => friend.id === target);
    return { message: !body.follow ? '已取消关注' : mutual ? '已互相关注，可以串门了' : '已关注，等对方回关后就能串门', ...social };
  });
}

/** 给来访好友看的田地，不带库存、缘元和收件箱。 */
function visitView(game, viewer) {
  return {
    player: game.id,
    label: game.label,
    avatar: game.avatar,
    server_now: game.now,
    farmXp: game.farm.farmXp,
    innRep: game.farm.innRep,
    plots: game.farm.plots.map(({ crop, plantedAt, readyAt, issue, stoppedAt, visitors }) => ({
      crop, plantedAt, readyAt, issue, stoppedAt,
      visitors: visitors.length,
      taken: visitors.some((item) => item.player === viewer),
    })),
  };
}

export async function visitFarm(session, body, now = Date.now()) {
  const target = targetOf(session, body);
  return withTransaction(async (conn) => {
    await requireMutual(conn, session.player_id, target);
    return visitView(await load(conn, target, now), session.player_id);
  });
}

/** 摘走好友一块成熟作物的 5–10%，对方下一茬按同样比例加成。 */
export async function stealCrop(session, body, now = Date.now()) {
  const target = targetOf(session, body);
  const index = indexOf(body);
  return withTransaction(async (conn) => {
    await requireMutual(conn, session.player_id, target);
    const guest = await load(conn, session.player_id, now);
    const host = await load(conn, target, now);
    const visitor = { player: guest.id, label: guest.label };
    const { crop, pct, amount } = pilfer(host.farm, guest.farm, index, visitor, now, Math.random);
    host.farm.inbox.unshift({ id: crypto.randomUUID(), from: guest.id, fromLabel: visitor.label, fieldNo: index + 1, crop, pct, amount, at: now, read: false });
    host.farm.inbox.length = Math.min(host.farm.inbox.length, FRIENDS.inboxLimit);
    await save(conn, guest);
    await save(conn, host);
    return { message: `摘走 ${productName(crop)} ×${amount}，对方下一茬祈福 +${pct}%`, visit: visitView(host, guest.id), ...payload(guest) };
  });
}

export async function readInbox(session, now = Date.now()) {
  return withTransaction(async (conn) => {
    const game = await load(conn, session.player_id, now);
    for (const item of game.farm.inbox) item.read = true;
    await save(conn, game);
    return { unread: 0 };
  });
}
