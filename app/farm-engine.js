/**
 * 农庄规则：农场、牧场、鱼塘、客栈。只算数，不碰数据库，也不认识玩家。
 *
 * 每个动作拿到一局 game = { farm, wallet, now, random }，直接改 farm 和 wallet，返回一句提示；
 * 不满足条件时抛 HttpError。数值都在 data/farm-catalog.json。
 *
 * 缘元与主站共用。所有进出都走 earn / spend，按北京时间每天的净收入封顶（CONFIG.dailyIncome）：
 * 花出去的能再赚回来，净赚到上限后货只能留着明天卖。
 */
import fs from 'node:fs';
import { HttpError } from './errors.js';
import { dayStringShanghai } from './util.js';

export const catalog = JSON.parse(fs.readFileSync(new URL('../data/farm-catalog.json', import.meta.url), 'utf8'));
const { CONFIG: C, FRIEND_RULES: FRIENDS, PRODUCTS, CROPS, ANIMALS, SPECIES, DISHES, CUSTOMERS, INITIAL_ORDERS, RATINGS, LEVELS, TASKS } = catalog;
const ISSUES = ['杂草', '害虫', '缺水'];

const fail = (message, status = 400) => {
  throw new HttpError(status, message);
};
const find = (list, id) => list.find((item) => item.id === id);
const pick = (list, random) => list[Math.floor(random() * list.length)];
export const round3 = (value) => Math.round(((Number(value) || 0) + Number.EPSILON) * 1000) / 1000;
export const productName = (id) => PRODUCTS[id]?.name || id;
const dayOf = (now) => dayStringShanghai(Math.floor(now / 1000));

// ---------- 存档 ----------

const emptyPlot = (blessingPct = 0) => ({ crop: null, plantedAt: 0, readyAt: 0, issue: null, pending: null, issueAt: 0, stoppedAt: 0, visitors: [], blessingPct });
const emptyPen = (id) => ({ id, animalId: null, state: 'empty', readyAt: 0, clean: 100 });
const emptyPond = (id) => ({ id, speciesId: null, state: 'empty', readyAt: 0, stockedAt: 0, quality: 90, fed: false, lastWaterAt: 0 });
const emptyDay = (now) => ({ key: dayOf(now), crop: 0, ranch: 0, pond: 0, inn: 0, claimed: false, net: 0 });
const makeOrder = (slot, customerId, dishId, now, patienceMs) => ({
  slot, customerId, dishId, phase: 'waiting', arrivedAt: now, patienceMs, patienceEnd: now + patienceMs, eatEnd: 0, nextAt: 0, usedBuy: false, reward: 0,
});
const initialOrders = (now) => INITIAL_ORDERS.map((order) => makeOrder(order.slot, order.customerId, order.dishId, now, order.patienceMs));

export function createFarm(now) {
  return {
    version: 1,
    farmXp: 0,
    ranchXp: 0,
    pondXp: 0,
    innRep: 0,
    served: 0,
    plots: Array.from({ length: C.initialPlots }, () => emptyPlot()),
    inventory: { ...C.initialInventory },
    pens: Array.from({ length: C.penCount }, (_, i) => emptyPen(i + 1)),
    ponds: Array.from({ length: C.pondCount }, (_, i) => emptyPond(i + 1)),
    daily: emptyDay(now),
    orders: initialOrders(now),
    inbox: [],
    lastSeen: now,
  };
}

/** 补齐旧存档缺的字段。没有农庄，或是存档种子里那份没有版本号的占位数据，就新开一座。 */
export function normalizeFarm(raw, now) {
  if (raw?.version !== 1) return createFarm(now);
  const fresh = createFarm(now);
  const farm = raw;
  delete farm.yuan;
  for (const key of ['farmXp', 'ranchXp', 'pondXp', 'innRep', 'served']) farm[key] = Number(farm[key]) || 0;
  for (const key of ['inventory', 'daily']) if (!farm[key] || typeof farm[key] !== 'object') farm[key] = fresh[key];
  farm.daily.net = Number(farm.daily.net) || 0;
  for (const key of ['plots', 'pens', 'ponds']) {
    if (!Array.isArray(farm[key])) farm[key] = [];
    farm[key].push(...fresh[key].slice(farm[key].length));
  }
  farm.plots.length = Math.min(farm.plots.length, C.maxPlots);
  farm.pens.length = C.penCount;
  farm.ponds.length = C.pondCount;
  for (const plot of farm.plots) {
    if (!Array.isArray(plot.visitors)) plot.visitors = [];
    plot.blessingPct = Number(plot.blessingPct) || 0;
  }
  if (!Array.isArray(farm.orders) || farm.orders.length !== INITIAL_ORDERS.length) farm.orders = fresh.orders;
  farm.inbox = Array.isArray(farm.inbox) ? farm.inbox.slice(0, FRIENDS.inboxLimit) : [];
  return farm;
}

// ---------- 等级 ----------

export function levelOf(xp, steps) {
  let level = 1;
  steps.forEach((need, index) => {
    if (xp >= need) level = index + 1;
  });
  return level;
}
const ratingOf = (rep) => levelOf(rep, RATINGS.map((rating) => rating.need)) - 1;
const requireLevel = (xp, steps, level, place, what) => {
  if (levelOf(xp, steps) < level) fail(`${place} Lv.${level} 才能${what}`);
};

// ---------- 缘元 ----------

/** 今天还能净赚多少。 */
export const allowance = (farm) => Math.max(0, C.dailyIncome - farm.daily.net);

function spend(game, cost, message) {
  if (game.wallet < cost) fail(message);
  game.wallet -= cost;
  game.farm.daily.net -= cost;
}

/** 入账，超过今日上限的部分不发；返回实际到账。 */
function earn(game, amount) {
  const paid = Math.min(amount, allowance(game.farm));
  game.wallet += paid;
  game.farm.daily.net += paid;
  return paid;
}

const addItem = (farm, id, count) => {
  farm.inventory[id] = round3((Number(farm.inventory[id]) || 0) + count);
};
const stockOf = (farm, id) => Number(farm.inventory[id]) || 0;

// ---------- 客人点菜 ----------

/** 备一样食材要多久（毫秒）。现有的等级和牲口弄不到时是 Infinity。 */
function sourceMs(farm, id) {
  const crop = find(CROPS, id);
  if (crop) return levelOf(farm.farmXp, LEVELS.farm) >= crop.level ? crop.growMs : Infinity;
  const animal = ANIMALS.find((item) => item.product === id);
  if (animal) {
    if (!farm.pens.some((pen) => pen.animalId === animal.id)) return Infinity;
    return animal.cycleMs + (stockOf(farm, 'corn') >= animal.feed ? 0 : sourceMs(farm, 'corn'));
  }
  const level = levelOf(farm.pondXp, LEVELS.pond);
  return Math.min(...SPECIES.filter((item) => item.yield[id] && item.level <= level).map((item) => item.growMs));
}

/** 做一道菜还要备多久：仓库够的食材不用等，其余取最慢的一样。 */
const prepMs = (farm, dish) => Math.max(...Object.entries(dish.need).map(([id, count]) => (stockOf(farm, id) >= count ? 0 : sourceMs(farm, id))));

/** 新客人只点做得出来的菜，尽量不和邻座重样，仓库里现成的更常点；耐心至少够现做一份。 */
function takeOrder(farm, slot, now, random) {
  const seated = farm.orders.filter((other, i) => i !== slot && other.phase !== 'leaving');
  const others = CUSTOMERS.filter((customer) => !seated.some((order) => order.customerId === customer.id));
  const doable = DISHES.map((dish) => ({ id: dish.id, prep: prepMs(farm, dish) })).filter((dish) => dish.prep < Infinity);
  const fresh = doable.filter((dish) => !seated.some((order) => order.dishId === dish.id));
  const menu = (fresh.length ? fresh : doable).flatMap((dish) => (dish.prep ? [dish] : [dish, dish, dish]));
  const customer = pick(others.length ? others : CUSTOMERS, random);
  const dish = pick(menu, random);
  return makeOrder(slot, customer.id, dish.id, now, Math.max(C.patienceMs, dish.prep + C.patienceSpareMs));
}

// ---------- 时间 ----------

/** 把农庄推进到 now，返回期间发生的事 [{ type, text }]。 */
export function advance(game) {
  const { farm, now, random } = game;
  const events = [];
  if (farm.daily.key !== dayOf(now)) farm.daily = emptyDay(now);

  farm.plots.forEach((plot, index) => {
    if (!plot.crop || !plot.pending || now < plot.issueAt) return;
    // 离线期间也从出问题的那一刻停止生长，不看玩家什么时候回来。
    Object.assign(plot, { issue: plot.pending, stoppedAt: plot.issueAt, pending: null, issueAt: 0 });
    events.push({ type: 'issue', text: `第 ${index + 1} 号田：${plot.issue}出现了` });
  });
  farm.pens.forEach((pen, index) => {
    if (pen.state !== 'producing' || now < pen.readyAt) return;
    pen.state = 'ready';
    events.push({ type: 'ranch', text: `第 ${index + 1} 栏的${productName(find(ANIMALS, pen.animalId).product)}可以收取了` });
  });
  farm.ponds.forEach((pond, index) => {
    if (!pond.speciesId) return;
    const steps = Math.floor((now - (pond.lastWaterAt || now)) / C.waterTickMs);
    if (steps > 0) {
      pond.quality = Math.max(35, pond.quality - steps);
      pond.lastWaterAt += steps * C.waterTickMs;
    }
    if (pond.state !== 'growing' || now < pond.readyAt) return;
    pond.state = 'ready';
    events.push({ type: 'pond', text: `第 ${index + 1} 号塘的${find(SPECIES, pond.speciesId).name}可以起网了` });
  });
  farm.orders.forEach((order, slot) => {
    if (order.phase !== 'leaving') {
      if (now < (order.phase === 'waiting' ? order.patienceEnd : order.eatEnd)) return;
      if (order.phase === 'waiting' && now - order.patienceEnd < C.patienceMs) events.push({ type: 'guest', text: '一位客人等不及，先走了' });
      order.nextAt = (order.phase === 'waiting' ? order.patienceEnd : order.eatEnd) + C.nextGuestMs;
      order.phase = 'leaving';
    }
    if (now < order.nextAt) return;
    farm.orders[slot] = takeOrder(farm, slot, now, random);
  });
  farm.lastSeen = now;
  return events;
}

// ---------- 农场 ----------

function plotAt(farm, index) {
  const plot = farm.plots[index];
  if (!plot?.crop) fail('这块地还没有作物');
  return plot;
}

function plant(game, { index, seed }) {
  const { farm, now, random } = game;
  const plot = farm.plots[index];
  const crop = find(CROPS, seed);
  if (!plot || plot.crop) fail('这块地已经种上了');
  if (!crop) fail('没有选中种子');
  requireLevel(farm.farmXp, LEVELS.farm, crop.level, '农场', `种${productName(seed)}`);
  spend(game, crop.cost, '缘元不够买种子');
  farm.farmXp += 2;
  const next = { ...emptyPlot(plot.blessingPct), crop: seed, plantedAt: now, readyAt: now + crop.growMs };
  if (random() < C.issueChance) {
    next.pending = pick(ISSUES, random);
    next.issueAt = now + Math.round(crop.growMs * (0.35 + random() * 0.4));
  }
  farm.plots[index] = next;
  return `种下${productName(seed)}，-${crop.cost} 缘元`;
}

/** 把所有空地种上同一种作物，缘元不够时能种几块种几块。 */
function plantAll(game, { seed }) {
  const crop = find(CROPS, seed);
  const empty = game.farm.plots.flatMap((plot, index) => (plot.crop ? [] : [index]));
  if (!empty.length) fail('没有空着的田');
  if (!crop) fail('没有选中种子');
  const count = Math.max(1, Math.min(empty.length, Math.floor(game.wallet / crop.cost)));
  for (const index of empty.slice(0, count)) plant(game, { index, seed });
  return `种下${productName(seed)} ${count} 块，-${crop.cost * count} 缘元`;
}

function care(game, plot) {
  plot.readyAt += Math.max(0, game.now - plot.stoppedAt);
  Object.assign(plot, { issue: null, stoppedAt: 0 });
  game.farm.farmXp += 2;
  earn(game, 1);
}

function fix(game, { index }) {
  const plot = game.farm.plots[index];
  if (!plot?.issue) fail('这块地不需要照料');
  const { issue } = plot;
  care(game, plot);
  return `${issue}处理好了，+2 农场经验`;
}

function careAll(game) {
  const plots = game.farm.plots.filter((plot) => plot.crop && plot.issue);
  if (!plots.length) fail('没有需要照料的地块');
  plots.forEach((plot) => care(game, plot));
  return `照料了 ${plots.length} 块地`;
}

function fertilize(game, { index }) {
  const plot = plotAt(game.farm, index);
  if (plot.issue) fail(`先处理${plot.issue}，再施肥`);
  if (game.now >= plot.readyAt) fail('已经成熟了，直接收获即可');
  spend(game, C.fertilizerCost, '缘元不够施肥');
  Object.assign(plot, { readyAt: game.now, pending: null, issueAt: 0 });
  return `施肥完成，${productName(plot.crop)}立刻成熟`;
}

const sumPct = (visitors) => visitors.reduce((sum, visitor) => sum + visitor.pct, 0);

/** 收一块地。好友摘走的份额从本茬扣，下一茬按同样的比例祈福加成。 */
function reap(game, index) {
  const { farm, random } = game;
  const plot = farm.plots[index];
  const crop = find(CROPS, plot.crop);
  const mutated = random() < C.mutationChance;
  const taken = sumPct(plot.visitors);
  const gain = round3(crop.yield * (mutated ? 2 : 1) * (1 + plot.blessingPct / 100) * (1 - taken / 100));
  addItem(farm, crop.id, gain);
  farm.farmXp += crop.xp;
  farm.daily.crop += 1;
  farm.plots[index] = emptyPlot(taken);
  return { mutated, taken, blessed: plot.blessingPct, text: `${productName(crop.id)} ×${gain}` };
}

function harvest(game, { index }) {
  const plot = plotAt(game.farm, index);
  if (plot.issue) fail(`先处理${plot.issue}才能收获`);
  if (game.now < plot.readyAt) fail('还没成熟，再等等');
  const { mutated, taken, blessed, text } = reap(game, index);
  const notes = [blessed && `本茬祈福 +${blessed}%`, taken && `被摘走 ${taken}%，下一茬祈福 +${taken}%`].filter(Boolean);
  return `${mutated ? '变异了！' : ''}收获 ${text}${notes.length ? `（${notes.join('，')}）` : ''}`;
}

function harvestAll(game) {
  const gains = [];
  game.farm.plots.forEach((plot, index) => {
    if (plot.crop && !plot.issue && game.now >= plot.readyAt) gains.push(reap(game, index).text);
  });
  if (!gains.length) fail('还没有可收的作物');
  return `收获：${gains.join('、')}`;
}

function expand(game) {
  const { plots } = game.farm;
  if (plots.length >= C.maxPlots) fail('田垄已经扩建到头了');
  const cost = C.plotPrices[plots.length - C.initialPlots];
  spend(game, cost, `扩建需要 ${cost} 缘元`);
  plots.push(emptyPlot());
  return `开垦了一块新田，共 ${plots.length} 块`;
}

// ---------- 牧场 ----------

function penAt(farm, index) {
  const pen = farm.pens[index];
  if (!pen?.animalId) fail('这一栏还空着');
  return pen;
}

/** 买一只放进指定的空栏；没说哪一栏就放第一个空栏。 */
function buyAnimal(game, { index, animal: id }) {
  const { farm } = game;
  const animal = find(ANIMALS, id);
  if (!animal) fail('没有这种幼崽');
  requireLevel(farm.ranchXp, LEVELS.ranch, animal.level, '牧场', '入栏');
  const wanted = farm.pens[index];
  if (wanted?.animalId) fail('这一栏已经有动物了');
  const pen = wanted || farm.pens.find((item) => !item.animalId);
  if (!pen) fail('畜栏已满');
  spend(game, animal.price, '缘元不够买幼崽');
  Object.assign(pen, { animalId: id, state: 'hungry', readyAt: 0, clean: 100 });
  return '新成员入栏，喂点玉米吧';
}

/** 放走动物，把畜栏空出来。不退钱，没收的产出一起放弃。 */
function releasePen(game, { index }) {
  const pen = penAt(game.farm, index);
  const { name } = find(ANIMALS, pen.animalId);
  Object.assign(pen, emptyPen(pen.id));
  return `${name}已经放走，这一栏空出来了`;
}

function feedPen(game, { index }) {
  const { farm, now } = game;
  const pen = penAt(farm, index);
  if (pen.state !== 'hungry') fail('这一栏现在不需要喂食');
  const animal = find(ANIMALS, pen.animalId);
  if (stockOf(farm, 'corn') < animal.feed) fail('玉米不足，先去农场收获玉米');
  addItem(farm, 'corn', -animal.feed);
  Object.assign(pen, { state: 'producing', readyAt: now + animal.cycleMs });
  return `喂下玉米 ×${animal.feed}，开始产出${productName(animal.product)}`;
}

function gather(game, pen) {
  const { farm } = game;
  const animal = find(ANIMALS, pen.animalId);
  const dirty = pen.clean < 60;
  const gain = dirty ? Math.max(1, animal.yield - 1) : animal.yield;
  addItem(farm, animal.product, gain);
  farm.ranchXp += animal.xp;
  farm.daily.ranch += 1;
  Object.assign(pen, { state: 'hungry', readyAt: 0, clean: Math.max(0, pen.clean - 8) });
  return `${productName(animal.product)} ×${gain}${dirty ? '（栏舍脏了，少收 1 份）' : ''}`;
}

function collectPen(game, { index }) {
  const pen = penAt(game.farm, index);
  if (pen.state !== 'ready') fail('还没有产出可以收取');
  return `收取 ${gather(game, pen)}`;
}

function collectAllPens(game) {
  const ready = game.farm.pens.filter((pen) => pen.state === 'ready');
  if (!ready.length) fail('还没有可收取的畜产');
  return `收取：${ready.map((pen) => gather(game, pen)).join('、')}`;
}

function cleanPen(game, { index }) {
  const pen = penAt(game.farm, index);
  if (pen.clean >= 100) fail('这一栏已经很干净了');
  pen.clean = 100;
  return '清扫完成，洁净度恢复 100%';
}

function cleanAllPens(game) {
  const dirty = game.farm.pens.filter((pen) => pen.animalId && pen.clean < 100);
  if (!dirty.length) fail('所有栏舍都很干净');
  for (const pen of dirty) pen.clean = 100;
  return `清扫了 ${dirty.length} 个栏舍`;
}

// ---------- 鱼塘 ----------

function pondAt(farm, index) {
  const pond = farm.ponds[index];
  if (!pond?.speciesId) fail('这口塘还没有鱼');
  return pond;
}

function stockPond(game, { index, species: id }) {
  const { farm, now } = game;
  const pond = farm.ponds[index];
  const species = find(SPECIES, id);
  if (!pond) fail('没有这口塘');
  if (pond.speciesId) fail('这口塘还有鱼');
  if (!species) fail('没有选中鱼苗');
  requireLevel(farm.pondXp, LEVELS.pond, species.level, '鱼塘', `养${species.name}`);
  spend(game, species.fryCost, '缘元不够买鱼苗');
  farm.ponds[index] = { ...emptyPond(pond.id), speciesId: id, state: 'growing', readyAt: now + species.growMs, stockedAt: now, lastWaterAt: now };
  return `投下${species.name}鱼苗，-${species.fryCost} 缘元`;
}

function feedPond(game, { index }) {
  const pond = pondAt(game.farm, index);
  if (pond.state !== 'growing') fail('现在不需要撒食');
  if (pond.fed) fail('这一轮已经撒过食了');
  spend(game, C.feedPondCost, '缘元不够买鱼食');
  pond.readyAt = game.now + Math.round(Math.max(0, pond.readyAt - game.now) * 0.72);
  pond.fed = true;
  return '撒食完成，这一轮生长加快约 28%';
}

function oxygenatePond(game, { index }) {
  const pond = pondAt(game.farm, index);
  if (pond.quality >= 96) fail('这口塘的水质已经很好了');
  spend(game, C.oxygenCost, '缘元不够增氧');
  pond.quality = Math.min(100, pond.quality + 25);
  return `增氧完成，水质回到 ${pond.quality}%`;
}

function net(game, index) {
  const { farm } = game;
  const pond = farm.ponds[index];
  const species = find(SPECIES, pond.speciesId);
  const parts = Object.entries(species.yield).map(([id, base]) => {
    // 水质只影响鳞肉：差了少一份，好了多一份。
    const count = id !== 'scale' ? base : pond.quality < 60 ? Math.max(1, base - 1) : pond.quality >= 90 ? base + 1 : base;
    addItem(farm, id, count);
    return `${productName(id)} ×${count}`;
  });
  farm.pondXp += species.xp;
  farm.daily.pond += 1;
  farm.ponds[index] = emptyPond(pond.id);
  return parts.join('、');
}

function harvestPond(game, { index }) {
  if (pondAt(game.farm, index).state !== 'ready') fail('鱼群还没长成，再等等');
  return `起网：${net(game, index)}`;
}

function harvestAllPonds(game) {
  const ready = game.farm.ponds.flatMap((pond, index) => (pond.state === 'ready' ? [index] : []));
  if (!ready.length) fail('还没有可以起网的鱼塘');
  return `起网：${ready.map((index) => net(game, index)).join('、')}`;
}

// ---------- 客栈与仓库 ----------

const directCost = (dish) => Math.round(dish.price * 1.2) * 2;

/** 上菜。食材齐就用仓库的，不齐就花高价临时采买。 */
function serveOrder(game, { index }) {
  const { farm, now, random } = game;
  const order = farm.orders[index];
  if (!order || order.phase !== 'waiting') fail('这位客人现在不需要上菜');
  const dish = find(DISHES, order.dishId);
  const need = Object.entries(dish.need);
  const usedBuy = need.some(([id, count]) => stockOf(farm, id) < count);
  if (usedBuy) spend(game, directCost(dish), '食材和缘元都不够，先去补货');
  else need.forEach(([id, count]) => addItem(farm, id, -count));

  const tip = Math.round(dish.price * random() * 0.3);
  const bill = Math.round((dish.price + tip) * (1 + ratingOf(farm.innRep) * 0.1) * (usedBuy ? 0.55 : 1));
  const reward = earn(game, bill);
  const rep = usedBuy ? 4 + Math.round(dish.price / 8) : 8 + Math.round(dish.price / 4);
  farm.innRep += rep;
  farm.served += 1;
  farm.daily.inn += 1;
  Object.assign(order, { phase: 'eating', eatEnd: now + C.eatMs, usedBuy, reward });
  return `端上「${dish.name}」，${usedBuy ? '临时采买，' : ''}+${reward} 缘元，+${rep} 口碑${reward < bill ? '（今日收入已满）' : ''}`;
}

/** 婉拒客人，马上换下一位，没有惩罚。 */
function dismissOrder(game, { index }) {
  const order = game.farm.orders[index];
  if (order?.phase !== 'waiting') fail('这位客人现在不用婉拒');
  Object.assign(order, { phase: 'leaving', nextAt: game.now + C.nextGuestMs });
  return '客人去别家了，下一位马上就到';
}

function sellProduct(game, { product: id, all, count }) {
  const { farm } = game;
  const product = PRODUCTS[id];
  const whole = product ? Math.floor(stockOf(farm, id) + 1e-9) : 0;
  if (whole < 1) fail('没有可以整份出售的货物');
  const wanted = all ? whole : Math.min(whole, Math.max(1, Math.floor(Number(count) || 1)));
  const sold = Math.min(wanted, Math.floor(allowance(farm) / product.sell));
  if (sold < 1) fail('今天的农庄收入已经到上限了，货先留着明天卖');
  addItem(farm, id, -sold);
  earn(game, product.sell * sold);
  return `卖出 ${product.name} ×${sold}，+${product.sell * sold} 缘元${sold < wanted ? '（今日收入已满，余下的明天再卖）' : ''}`;
}

/** 今日庄务做完的一次性奖励，不占每日收入上限。 */
function claimDaily(game) {
  const { daily } = game.farm;
  if (daily.claimed) fail('今日庄务奖励已经领过了');
  if (TASKS.some((task) => daily[task.key] < task.target)) fail('还有庄务没完成');
  game.wallet += C.dailyReward;
  daily.claimed = true;
  return `今日庄务完成，+${C.dailyReward} 缘元`;
}

// ---------- 串门 ----------

/** 好友来摘一块成熟的地，返回 { crop, pct, amount }；visitor 是 { player, label }。 */
export function pilfer(host, guest, index, visitor, now, random) {
  const plot = host.plots[index];
  if (!plot?.crop) fail('这块地还没有作物');
  if (plot.issue) fail('这块地正等主人照料，暂时不能摘');
  if (now < plot.readyAt) fail('这块作物还没有成熟');
  if (plot.visitors.some((item) => item.player === visitor.player)) fail('这块地这一茬已经摘过了', 409);
  if (plot.visitors.length >= FRIENDS.maxVisitors) fail('这块地所剩不多，给主人留点吧', 409);
  const crop = find(CROPS, plot.crop);
  const pct = FRIENDS.stealMinPct + Math.floor(random() * (FRIENDS.stealMaxPct - FRIENDS.stealMinPct + 1));
  const amount = round3((crop.yield * pct) / 100);
  addItem(guest, crop.id, amount);
  plot.visitors.push({ ...visitor, pct, at: now });
  return { crop: crop.id, pct, amount };
}

export const ACTIONS = {
  plant,
  plant_all: plantAll,
  fix,
  fertilize,
  harvest,
  care_all: careAll,
  harvest_all: harvestAll,
  expand,
  buy_animal: buyAnimal,
  release_pen: releasePen,
  feed_pen: feedPen,
  collect_pen: collectPen,
  clean_pen: cleanPen,
  collect_all_pens: collectAllPens,
  clean_all_pens: cleanAllPens,
  stock_pond: stockPond,
  feed_pond: feedPond,
  oxygenate_pond: oxygenatePond,
  harvest_pond: harvestPond,
  harvest_all_ponds: harvestAllPonds,
  serve_order: serveOrder,
  dismiss_order: dismissOrder,
  claim_daily: claimDaily,
  sell_product: sellProduct,
};
