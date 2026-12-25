import crypto from 'node:crypto';

export function nowSec() {
  return Math.floor(Date.now() / 1000);
}

export function randomPlayerId() {
  return 'RI-' + crypto.randomBytes(5).toString('hex').toUpperCase();
}

export function randomToken(bytes = 32) {
  return crypto.randomBytes(bytes).toString('base64url');
}

export function sha256Hex(value) {
  return crypto.createHash('sha256').update(String(value)).digest('hex');
}

export function parseCookies(header) {
  const out = Object.create(null);
  if (!header) return out;
  for (const part of String(header).split(';')) {
    const index = part.indexOf('=');
    if (index < 0) continue;
    const name = part.slice(0, index).trim();
    if (!name) continue;
    let value = part.slice(index + 1).trim();
    try {
      value = decodeURIComponent(value);
    } catch {
      /* keep the raw value */
    }
    out[name] = value;
  }
  return out;
}

export function getCookie(req, name) {
  return parseCookies(req.headers.cookie)[name] || null;
}

export function normalizeEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

/** Same shape the client validates: an ASCII mailbox with exactly one @. */
export function isValidEmail(value) {
  if (typeof value !== 'string' || value.length > 254) return false;
  if (!/^[\x21-\x7e]+@[a-zA-Z0-9.-]+$/.test(value)) return false;
  if (value.split('@').length !== 2) return false;
  return true;
}

export function isValidPassword(value) {
  if (typeof value !== 'string') return false;
  const length = [...value].length;
  if (length < 8 || length > 128) return false;
  if (!value.trim()) return false;
  return true;
}

export function maskEmail(email) {
  if (!email || typeof email !== 'string') return '';
  const at = email.indexOf('@');
  if (at <= 0) return '';
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  return local.slice(0, 1) + '***@' + domain;
}

export function dayStringShanghai(epochSeconds) {
  const d = new Date((epochSeconds + 8 * 3600) * 1000);
  return d.toISOString().slice(0, 10);
}

/** Next 00:00 Asia/Shanghai, as Unix seconds. Shanghai has no DST. */
export function nextMidnightShanghai(epochSeconds) {
  const shifted = epochSeconds + 8 * 3600;
  const startOfDay = Math.floor(shifted / 86400) * 86400;
  return startOfDay + 86400 - 8 * 3600;
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function formatShanghai(epochSeconds) {
  return new Date(epochSeconds * 1000).toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' });
}
