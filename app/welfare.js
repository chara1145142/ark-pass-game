/**
 * 福利：每日签到和每周低保。
 *
 * 基础签到和低保是新发的缘元，数额固定；签到加成来自股市收割款的返还基金，发完即止。
 * 领取标记写在玩家存档里，与入账同一条语句完成，重复请求不会多发。
 */
import { withTransaction } from './db.js';
import { HttpError } from './errors.js';
import { weekKey } from './market.js';
import { dayStringShanghai, nowSec } from './util.js';

const CHECKIN_BASE = 50;
const CHECKIN_BONUS_MAX = 20;
const RELIEF_AMOUNT = 100;
const RELIEF_LINE = 20;

/** 基金越厚加成越高，每人每次最多拿 1%，不会被头几个人领空。 */
async function readBonus(conn) {
  const [[pool]] = await conn.execute('SELECT welfare FROM market_pool WHERE id = 1');
  return pool ? Math.min(CHECKIN_BONUS_MAX, Math.floor(pool.welfare / 1000 / 100)) : 0;
}

async function readStatus(conn, playerId, now) {
  const [[row]] = await conn.execute(
    `SELECT json_extract(state_json, '$.balance') AS balance,
            json_extract(state_json, '$.checkin_day') AS checkin_day,
            json_extract(state_json, '$.relief_week') AS relief_week,
            EXISTS (SELECT 1 FROM market_positions WHERE player_id = players.player_id AND status IN ('pending', 'open'))
              OR EXISTS (SELECT 1 FROM market_holdings WHERE player_id = players.player_id)
              OR EXISTS (SELECT 1 FROM market_spot_orders WHERE player_id = players.player_id AND status = 'pending') AS invested
       FROM players WHERE player_id = ?`,
    [playerId]
  );
  if (!row) throw new HttpError(404, '玩家不存在。');
  const claimed = row.relief_week === weekKey(now);
  return {
    balance: Number(row.balance || 0),
    checkin: { claimed: row.checkin_day === dayStringShanghai(now), base: CHECKIN_BASE, bonus: await readBonus(conn) },
    relief: {
      claimed,
      amount: RELIEF_AMOUNT,
      line: RELIEF_LINE,
      available: !claimed && !row.invested && Number(row.balance || 0) < RELIEF_LINE,
    },
  };
}

/** 入账并记下领取标记；标记同时记在设备上，换新存档也算领过。field 是 checkin_day 或 relief_week。 */
async function grant(conn, session, amount, field, mark) {
  await conn.execute(
    `UPDATE players
        SET state_json = json_set(state_json,
              '$.balance', COALESCE(json_extract(state_json, '$.balance'), 0) + CAST(? AS INTEGER),
              '$.${field}', ?),
            version = version + 1
      WHERE player_id = ?`,
    [amount, mark, session.player_id]
  );
  if (!session.device) return;
  await conn.execute(
    `INSERT INTO device_perks (device_hash, ${field}) VALUES (?, ?) ON CONFLICT (device_hash) DO UPDATE SET ${field} = excluded.${field}`,
    [session.device, mark]
  );
}

export async function welfareStatus(session, now = nowSec()) {
  return withTransaction((conn) => readStatus(conn, session.player_id, now));
}

/** 每日签到，按北京时间零点换日。 */
export async function claimCheckin(session, now = nowSec()) {
  return withTransaction(async (conn) => {
    const { checkin } = await readStatus(conn, session.player_id, now);
    if (checkin.claimed) throw new HttpError(409, '今天已经签到过了。');
    await grant(conn, session, checkin.base + checkin.bonus, 'checkin_day', dayStringShanghai(now));
    if (checkin.bonus) {
      await conn.execute(
        'UPDATE market_pool SET welfare = welfare - ?, welfare_paid = welfare_paid + ? WHERE id = 1',
        [checkin.bonus * 1000, checkin.bonus * 1000]
      );
    }
    return { gained: checkin.base + checkin.bonus, ...(await readStatus(conn, session.player_id, now)) };
  });
}

/** 破产低保：余额低于 RELIEF_LINE 且没有任何持仓，每周一刷新一次。 */
export async function claimRelief(session, now = nowSec()) {
  return withTransaction(async (conn) => {
    const { relief } = await readStatus(conn, session.player_id, now);
    if (relief.claimed) throw new HttpError(409, '本周低保已经领过了。');
    if (!relief.available) throw new HttpError(400, `余额低于 ${RELIEF_LINE} 缘元，且没有持仓和囤股时才能领取。`);
    await grant(conn, session, RELIEF_AMOUNT, 'relief_week', weekKey(now));
    return { gained: RELIEF_AMOUNT, ...(await readStatus(conn, session.player_id, now)) };
  });
}
