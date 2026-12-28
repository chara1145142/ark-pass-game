import { config } from './config.js';
import { query, one, withTransaction } from './db.js';
import { HttpError } from './errors.js';
import {
  getCookie,
  isValidEmail,
  isValidPassword,
  normalizeEmail,
  nowSec,
  randomPlayerId,
  randomToken,
  sha256Hex,
} from './util.js';
import {
  hashPassword,
  makeRecoveryCode,
  normalizeRecoveryCode,
  recoveryCodeHash,
  verifyPassword,
} from './password.js';
import { forfeitPositions } from './market.js';
import { newGuestState, serializeState } from './state.js';
import { createInitialFarmState } from './farm.js';

function isSecureRequest(req) {
  return req.protocol === 'https' ||
    String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https';
}

export function setSessionCookie(reply, req, token) {
  const parts = [
    `${config.cookieName}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${config.sessionTtlSec}`,
  ];
  if (isSecureRequest(req)) parts.push('Secure');
  reply.header('Set-Cookie', parts.join('; '));
}

export function clearSessionCookie(reply, req) {
  const parts = [
    `${config.cookieName}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
    'Expires=Thu, 01 Jan 1970 00:00:00 GMT',
  ];
  if (isSecureRequest(req)) parts.push('Secure');
  reply.header('Set-Cookie', parts.join('; '));
}

export function checkPlayerHeader(req, session) {
  const header = req.headers['x-ri-player'];
  if (header && String(header) !== session.player_id) {
    throw new HttpError(412, '当前存档已切换。');
  }
}

/** The browser keeps one device id in localStorage + a first-party cookie. */
export function requestDeviceHash(req) {
  const raw = req.headers['x-ri-device'];
  const value = Array.isArray(raw) ? raw[0] : raw;
  const normalized = String(value || '').trim().toLowerCase();
  if (!/^[0-9a-f]{32,128}$/.test(normalized)) return null;
  return sha256Hex(normalized);
}

async function sessionByToken(token) {
  if (!token) return null;
  const rows = await query(
    `SELECT s.token_hash, s.player_id, s.expires_at, s.device_hash,
            p.state_json, p.version, p.account_id, a.email
       FROM sessions s
       JOIN players p ON p.player_id = s.player_id
       LEFT JOIN accounts a ON a.id = p.account_id
      WHERE s.token_hash = ? AND s.expires_at > ?
      LIMIT 1`,
    [sha256Hex(token), nowSec()]
  );
  const row = rows[0];
  if (!row) return null;
  return { ...row, tokenHash: row.token_hash };
}

export async function getSessionDetailed(req) {
  const token = getCookie(req, config.cookieName);
  if (!token) return { session: null, reason: 'none' };
  const session = await sessionByToken(token);
  if (!session) return { session: null, reason: 'expired' };

  // Registered accounts may keep several pages/devices online. Guests are
  // pinned to the device that created the save.
  if (session.account_id) return { session, reason: null };
  const deviceHash = requestDeviceHash(req);
  if (!deviceHash) return { session: null, reason: 'device_missing' };

  if (!session.device_hash) {
    const mapping = await query(
      'SELECT player_id FROM guest_devices WHERE device_hash = ? LIMIT 1',
      [deviceHash]
    );
    if (mapping.length && mapping[0].player_id !== session.player_id) {
      return { session: null, reason: 'guest_device' };
    }
    if (!mapping.length) {
      try {
        await query(
          'INSERT INTO guest_devices (device_hash, player_id) VALUES (?, ?)',
          [deviceHash, session.player_id]
        );
      } catch (error) {
        if (!error || error.code !== 'ER_DUP_ENTRY') throw error;
        const again = await query(
          'SELECT player_id FROM guest_devices WHERE device_hash = ? LIMIT 1',
          [deviceHash]
        );
        if (!again.length || again[0].player_id !== session.player_id) {
          return { session: null, reason: 'guest_device' };
        }
      }
    }
    await query(
      'UPDATE sessions SET device_hash = ? WHERE token_hash = ? AND device_hash IS NULL',
      [deviceHash, session.token_hash]
    );
    session.device_hash = deviceHash;
  } else if (session.device_hash !== deviceHash) {
    return { session: null, reason: 'guest_device' };
  }
  return { session, reason: null };
}

export async function getSession(req) {
  return (await getSessionDetailed(req)).session;
}

export async function requireSession(req) {
  const result = await getSessionDetailed(req);
  if (!result.session) {
    const message = result.reason === 'guest_device'
      ? '游客存档仅限原设备使用，请使用账号登录。'
      : '登录已过期，请重新登录。';
    throw new HttpError(401, message);
  }
  checkPlayerHeader(req, result.session);
  return Object.assign(result.session, { device: requestDeviceHash(req) });
}

async function createSession(conn, playerId, accountId, req, deviceHash = null) {
  const token = randomToken(32);
  const expiresAt = nowSec() + config.sessionTtlSec;
  await conn.execute(
    `INSERT INTO sessions (token_hash, player_id, account_id, device_hash, expires_at, last_seen, ip, user_agent)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      sha256Hex(token),
      playerId,
      accountId,
      deviceHash,
      expiresAt,
      nowSec(),
      req.ip || null,
      String(req.headers['user-agent'] || '').slice(0, 500),
    ]
  );
  return token;
}

/**
 * Guest entry. One guest save per device: the device mapping is created on
 * first use and reused afterwards. A guest that was already bound to an
 * account is not a guest anymore, so a fresh guest save can be created on the
 * same device; entering the bound account always requires the login form.
 *
 * 新手缘元每台设备只发一次：绑定或注销后再建的存档从 0 开始，当天的签到和当周的低保领过也算领过。
 */
export async function createGuest(req) {
  const deviceHash = requestDeviceHash(req);
  if (!deviceHash) throw new HttpError(400, '无法识别当前设备，请刷新页面后重试。');
  const now = nowSec();

  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await withTransaction(async (conn) => {
        const [mapped] = await conn.execute(
          `SELECT g.player_id, p.account_id, p.state_json
             FROM guest_devices g
             JOIN players p ON p.player_id = g.player_id
            WHERE g.device_hash = ?
             FOR UPDATE`,
          [deviceHash]
        );
        if (mapped.length) {
          const row = mapped[0];
          if (!row.account_id) {
            const token = await createSession(conn, row.player_id, null, req, deviceHash);
            await conn.execute(
              'UPDATE guest_devices SET last_seen_at = NOW() WHERE device_hash = ?',
              [deviceHash]
            );
            return {
              playerId: row.player_id,
              token,
              stateJson: row.state_json,
              expiresAt: now + config.sessionTtlSec,
              resumed: true,
            };
          }
          await conn.execute('DELETE FROM guest_devices WHERE device_hash = ?', [deviceHash]);
        }

        const playerId = randomPlayerId();
        const [[perks]] = await conn.execute('SELECT checkin_day, relief_week FROM device_perks WHERE device_hash = ?', [deviceHash]);
        const state = newGuestState(playerId, now);
        if (perks) Object.assign(state, { balance: 0, ...perks });
        else await conn.execute('INSERT INTO device_perks (device_hash) VALUES (?)', [deviceHash]);
        state.farm = createInitialFarmState(Date.now(), Number(state.balance) || 0);
        const stateJson = serializeState(state);
        await conn.execute(
          'INSERT INTO players (player_id, state_json, version) VALUES (?, ?, 1)',
          [playerId, stateJson]
        );
        await conn.execute(
          'INSERT INTO guest_devices (device_hash, player_id) VALUES (?, ?)',
          [deviceHash, playerId]
        );
        const token = await createSession(conn, playerId, null, req, deviceHash);
        return { playerId, token, stateJson, expiresAt: now + config.sessionTtlSec, resumed: false, starter: !perks };
      });
    } catch (error) {
      if (error && error.code === 'ER_DUP_ENTRY') continue;
      throw error;
    }
  }
  throw new Error('无法生成唯一的玩家编号');
}

export async function login(req, emailRaw, password) {
  const email = normalizeEmail(emailRaw);
  if (!isValidEmail(email) || typeof password !== 'string' || !password) {
    throw new HttpError(400, '请填写邮箱和密码。');
  }

  const account = await one(
    'SELECT id, email, password_hash FROM accounts WHERE email = ? LIMIT 1',
    [email]
  );
  if (!account) {
    // Keep the cost close to a real check so probing does not reveal whether
    // an email is registered just by timing.
    await hashPassword(password);
    throw new HttpError(401, '邮箱或密码错误。');
  }
  if (!(await verifyPassword(password, account.password_hash))) {
    throw new HttpError(401, '邮箱或密码错误。');
  }

  const player = await one(
    'SELECT player_id FROM players WHERE account_id = ? LIMIT 1',
    [account.id]
  );
  if (!player) throw new HttpError(500, '账号没有绑定存档。');

  const oldToken = getCookie(req, config.cookieName);
  const token = await withTransaction(async (conn) => {
    if (oldToken) {
      await conn.execute('DELETE FROM sessions WHERE token_hash = ?', [sha256Hex(oldToken)]);
    }
    return createSession(conn, player.player_id, account.id, req);
  });

  return { token, playerId: player.player_id, accountId: account.id, email: account.email };
}

export async function registerAccount(req, session, data) {
  const email = normalizeEmail(data?.email);
  const password = data?.password;
  const claimedPlayer = typeof data?.player === 'string' && data.player ? data.player : session.player_id;

  if (!isValidEmail(email)) throw new HttpError(400, '请填写有效的邮箱地址。');
  if (!isValidPassword(password)) throw new HttpError(400, '密码需要 8 至 128 个字符。');
  if (claimedPlayer !== session.player_id) throw new HttpError(412, '当前存档已切换。');
  if (session.account_id) throw new HttpError(409, '当前存档已经绑定账号。');

  const passwordHash = await hashPassword(password);

  return withTransaction(async (conn) => {
    const [rows] = await conn.execute(
      'SELECT player_id, account_id FROM players WHERE player_id = ? FOR UPDATE',
      [session.player_id]
    );
    const player = rows[0];
    if (!player) throw new HttpError(401, '存档不存在。');
    if (player.account_id) throw new HttpError(409, '当前存档已经绑定账号。');

    const [existing] = await conn.execute('SELECT id FROM accounts WHERE email = ? LIMIT 1', [email]);
    if (existing.length) throw new HttpError(409, '该邮箱已注册。');

    let accountId;
    try {
      const [inserted] = await conn.execute(
        'INSERT INTO accounts (email, password_hash) VALUES (?, ?)',
        [email, passwordHash]
      );
      accountId = inserted.insertId;
    } catch (error) {
      if (error && error.code === 'ER_DUP_ENTRY') throw new HttpError(409, '该邮箱已注册。');
      throw error;
    }

    await conn.execute(
      'UPDATE players SET account_id = ? WHERE player_id = ?',
      [accountId, session.player_id]
    );
    await conn.execute(
      'UPDATE sessions SET account_id = ? WHERE player_id = ?',
      [accountId, session.player_id]
    );
    await conn.execute(
      'DELETE FROM guest_devices WHERE player_id = ?',
      [session.player_id]
    );
    return { accountId };
  });
}

export async function deleteGuestAccount(session) {
  if (session.account_id) throw new HttpError(409, '正式账号不支持自助注销。');
  return withTransaction(async (conn) => {
    const [rows] = await conn.execute(
      'SELECT account_id FROM players WHERE player_id = ? LIMIT 1',
      [session.player_id]
    );
    const row = rows[0];
    if (!row) throw new HttpError(404, '游客存档不存在或已注销。');
    if (row.account_id !== null && row.account_id !== undefined) {
      throw new HttpError(409, '正式账号不支持自助注销。');
    }
    await forfeitPositions(conn, session.player_id);
    // Remove the guest save and every session/idempotency row attached to it.
    // The device mapping is removed too, so the same device may create a fresh
    // guest save through the explicit guest-entry endpoint.
    await conn.execute('DELETE FROM idempotency WHERE player_id = ?', [session.player_id]);
    await conn.execute('DELETE FROM guest_devices WHERE player_id = ?', [session.player_id]);
    await conn.execute('DELETE FROM sessions WHERE player_id = ?', [session.player_id]);
    await conn.execute('DELETE FROM players WHERE player_id = ?', [session.player_id]);
    return { ok: true };
  });
}

export async function logout(req) {
  const token = getCookie(req, config.cookieName);
  if (token) {
    await query('DELETE FROM sessions WHERE token_hash = ?', [sha256Hex(token)]);
  }
}

export async function resetPassword(req, data) {
  const email = normalizeEmail(data?.email);
  const code = normalizeRecoveryCode(data?.code);
  const password = data?.password;

  if (!isValidEmail(email)) throw new HttpError(400, '请填写有效的邮箱地址。');
  if (!/^RIPR[A-Z0-9]{28}$/.test(code)) throw new HttpError(400, '请填写完整的恢复码。');
  if (!isValidPassword(password)) throw new HttpError(400, '密码需要 8 至 128 个字符。');

  const account = await one('SELECT id, email FROM accounts WHERE email = ? LIMIT 1', [email]);
  if (!account) throw new HttpError(400, '邮箱或恢复码无效。');

  const codeRow = await one(
    `SELECT id FROM recovery_codes
      WHERE account_id = ? AND code_hash = ? AND used_at IS NULL AND expires_at > ?
      LIMIT 1`,
    [account.id, recoveryCodeHash(code), nowSec()]
  );
  if (!codeRow) throw new HttpError(400, '恢复码无效或已过期。');

  const passwordHash = await hashPassword(password);
  await withTransaction(async (conn) => {
    await conn.execute('UPDATE accounts SET password_hash = ? WHERE id = ?', [passwordHash, account.id]);
    await conn.execute('UPDATE recovery_codes SET used_at = ? WHERE id = ?', [nowSec(), codeRow.id]);
    await conn.execute(
      'DELETE FROM sessions WHERE player_id IN (SELECT player_id FROM players WHERE account_id = ?)',
      [account.id]
    );
  });
}

/** Admin-only: replace any unused code for the account with a fresh one. */
export async function issueRecoveryCode(emailRaw) {
  const email = normalizeEmail(emailRaw);
  if (!isValidEmail(email)) throw new HttpError(400, '请填写有效的邮箱地址。');
  const account = await one('SELECT id, email FROM accounts WHERE email = ? LIMIT 1', [email]);
  if (!account) throw new HttpError(404, '账号不存在。');

  const now = nowSec();
  const expiresAt = now + config.recoveryCodeTtlSec;
  const { compact, formatted } = makeRecoveryCode();

  await withTransaction(async (conn) => {
    await conn.execute(
      'UPDATE recovery_codes SET used_at = ? WHERE account_id = ? AND used_at IS NULL',
      [now, account.id]
    );
    await conn.execute(
      `INSERT INTO recovery_codes (account_id, code_hash, expires_at, used_at, created_at, created_by)
       VALUES (?, ?, ?, NULL, NOW(), ?)`,
      [account.id, recoveryCodeHash(compact), expiresAt, 'admin-cli']
    );
  });

  return { email: account.email, code: formatted, expiresAt };
}
