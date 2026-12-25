import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import { config } from './config.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schemaPath = path.join(rootDir, 'sql', 'sqlite-schema.sql');
fs.mkdirSync(path.dirname(config.sqlitePath), { recursive: true });
const db = new Database(config.sqlitePath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.pragma('busy_timeout = 5000');
db.exec(fs.readFileSync(schemaPath, 'utf8'));

// All access is serialized through this queue. A transaction keeps the queue
// until it finishes, so page requests cannot interleave statements.
let tail = Promise.resolve();

function enqueue(task) {
  const result = tail.then(task, task);
  tail = result.then(() => undefined, () => undefined);
  return result;
}

function normalizeParam(value) {
  if (value === undefined) return null;
  if (typeof value === 'boolean') return value ? 1 : 0;
  if (value instanceof Date) return value.toISOString();
  return value;
}

function adaptSql(sql) {
  return String(sql)
    .replace(/\bFOR\s+UPDATE\b/gi, '')
    .replace(/\bNOW\(\)/gi, 'CURRENT_TIMESTAMP')
    .replace(/\bINSERT\s+IGNORE\s+INTO\b/gi, 'INSERT OR IGNORE INTO');
}

function executeNow(sql, params = []) {
  const statement = db.prepare(adaptSql(sql));
  const values = (params || []).map(normalizeParam);
  try {
    if (statement.reader) return statement.all(...values);
    const info = statement.run(...values);
    return {
      affectedRows: Number(info.changes || 0),
      insertId: Number(info.lastInsertRowid || 0),
    };
  } catch (error) {
    // Keep the error codes expected by the account layer (duplicate email,
    // duplicate guest-device mapping, etc.).
    if (error && String(error.code || '').startsWith('SQLITE_CONSTRAINT')) {
      const duplicate = new Error(error.message);
      duplicate.code = 'ER_DUP_ENTRY';
      duplicate.sqliteCode = error.code;
      throw duplicate;
    }
    throw error;
  }
}

export function query(sql, params = []) {
  return enqueue(() => executeNow(sql, params));
}

export async function one(sql, params = []) {
  const rows = await query(sql, params);
  return Array.isArray(rows) ? rows[0] || null : null;
}

export function withTransaction(fn) {
  return enqueue(async () => {
    db.exec('BEGIN IMMEDIATE');
    const conn = {
      execute: async (sql, params = []) => [executeNow(sql, params)],
    };
    try {
      const result = await fn(conn);
      db.exec('COMMIT');
      return result;
    } catch (error) {
      try { db.exec('ROLLBACK'); } catch { /* ignore rollback errors */ }
      throw error;
    }
  });
}

export async function closeDb() {
  await enqueue(() => db.close());
}
