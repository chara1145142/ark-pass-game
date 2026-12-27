import fs from 'node:fs';
import { config } from './config.js';
import { dayStringShanghai, maskEmail, nextDailyResetShanghai } from './util.js';

const seedState = JSON.parse(fs.readFileSync(config.seedPath, 'utf8'));

export function applyDynamicState(state, { player, email, now }) {
  state.player = player;
  state.account = state.account && typeof state.account === 'object' ? state.account : {};
  state.account.registered = Boolean(email);
  state.account.email_hint = email ? maskEmail(email) : '';
  if (typeof state.account.guest_buy_draws !== 'number') {
    state.account.guest_buy_draws = 15;
  }
  state.server_time = now;
  state.day = dayStringShanghai(now);
  state.reset_at = nextDailyResetShanghai(now, config.dailyResetHour);
  // Legacy 8-box tray state and tray-derived odds are no longer used.
  delete state.trays;
  delete state.odds;
  delete state.free_refresh_left;
  delete state.free_refresh_max;
  delete state.refresh_cost;
  if (state.battlegrounds && typeof state.battlegrounds === 'object') {
    state.battlegrounds.now = now;
  }
  return state;
}

export function newGuestState(playerId, now) {
  const state = structuredClone(seedState);
  return applyDynamicState(state, { player: playerId, email: null, now });
}

/** 发给前端的主站状态：农庄存档较大，只由农庄接口返回。 */
export function publicState({ farm, ...state }) {
  return state;
}

export function parseState(json) {
  return JSON.parse(json);
}

export function serializeState(state) {
  return JSON.stringify(state);
}
