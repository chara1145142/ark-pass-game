import { query } from './db.js';
import { nowSec } from './util.js';

// Low-cost housekeeping for the single-file database. Run at boot and then
// periodically; everything here is safe to execute while the service is live.
export async function runMaintenance(now = nowSec()) {
  await query('DELETE FROM sessions WHERE expires_at <= ?', [now]);
  await query('DELETE FROM recovery_codes WHERE used_at IS NOT NULL OR expires_at <= ?', [now]);
  await query("DELETE FROM idempotency WHERE created_at < datetime('now', '-7 days')");
  await query("DELETE FROM players WHERE account_id NOT IN (SELECT id FROM accounts)");
}
