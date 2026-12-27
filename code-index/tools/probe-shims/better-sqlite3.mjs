// 运行时探针用的 better-sqlite3 适配层：用 Node 内置的 node:sqlite 实现项目用到的那几个方法，
// 这样无需编译原生模块，也能让 app/db.js 真实执行 sql/sqlite-schema.sql。
import { DatabaseSync } from 'node:sqlite';

export default class Database {
  constructor(file) { this.db = new DatabaseSync(file); }
  pragma(text) {
    try { return this.db.prepare(`PRAGMA ${text}`).all(); } catch { this.db.exec(`PRAGMA ${text}`); return []; }
  }
  exec(sql) { this.db.exec(sql); return this; }
  prepare(sql) {
    const st = this.db.prepare(sql);
    return {
      reader: /^\s*(select|pragma|with|explain)\b/i.test(sql),
      all: (...a) => st.all(...a),
      get: (...a) => st.get(...a),
      run: (...a) => { const r = st.run(...a); return { changes: Number(r.changes), lastInsertRowid: r.lastInsertRowid }; },
    };
  }
  transaction(fn) {
    return (...a) => {
      this.db.exec('BEGIN');
      try { const r = fn(...a); this.db.exec('COMMIT'); return r; } catch (e) { this.db.exec('ROLLBACK'); throw e; }
    };
  }
  close() { this.db.close(); }
}
