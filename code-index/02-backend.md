# 后端（app/）

Fastify 服务端的全部源码。表格说明：「位置」是源文件中的行范围；名称前的 `↳` 表示嵌套在上一级条目内部；「调用 → / 被调用 ←」按名字解析，仅供导航。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`app/admin.js`](#f-fefad14ecf) | 100 | 10 | 运维用的命令行脚本（`node app/admin.js <子命令> [参数]`，也可用 `npm run admin --`），直接读写与服务端同一个 SQLite 库。七个子… |
| [`app/auth.js`](#f-e8a50a699f) | 414 | 30 | 服务端的账号与会话层：负责会话 Cookie 的写入/清除、按 Cookie 令牌查会话、游客存档与设备（`X-RI-Device` 头）的绑定校验，以及游客入场、登录、绑定邮箱… |
| [`app/catalog.js`](#f-46d4d69acf) | 127 | 30 | 卡池目录模块：模块加载时把 `data/catalog.json`（期 → 干员）展开成以 `<干员id>:<stage>` 为 key 的卡片元数据并推算稀有度，同时合并可选的… |
| [`app/config.js`](#f-ac5176d362) | 36 | 6 | 集中读取环境变量并导出唯一的 `config` 对象（监听地址、Cookie 名、会话时长、数据目录与各数据文件路径、请求体上限、日志级别、限流参数、恢复码有效期、每日刷新小时、… |
| [`app/db.js`](#f-c18ecdc614) | 91 | 28 | SQLite 数据访问层：模块加载时用 `better-sqlite3` 打开 `config.sqlitePath`，设置 WAL、外键、`busy_timeout`，并执行 … |
| [`app/dev.js`](#f-533c6ec596) | 92 | 28 | 本地预览：`npm run dev` 运行，在一个进程里启动服务端，再起一个网页服务器提供 `public/` 并转发接口，路径规则和 `deploy/ark-game.ngin… |
| [`app/draw.js`](#f-4d730287a9) | 400 | 39 | 抽卡与自动回收的服务端逻辑。导出 `draw`（`POST /api/draw`）和 `setAutoSell`（`POST /api/set_auto_sell`），以及管理命… |
| [`app/errors.js`](#f-e9332ddcda) | 7 | 2 | 只定义并导出 `HttpError`：一个带 HTTP 状态码 `status` 的 `Error` 子类，是后端表达「可预期的业务错误」的唯一方式。`auth.js`、`dra… |
| [`app/farm-engine.js`](#f-59335ec287) | 540 | 115 | 农庄规则引擎（农场、牧场、鱼塘、客栈、仓库、每日庄务和好友摘菜），只做计算不碰数据库。导出 `catalog`、`createFarm`、`normalizeFarm`、`adv… |
| [`app/farm.js`](#f-91f4013c4d) | 184 | 39 | 农庄的数据库存取和好友串门：在事务里读写 `players.state_json` 的 `farm` 字段和 `follows` 表。导出 `farmState`、`farmAc… |
| [`app/limits.js`](#f-5a5c51a8c6) | 30 | 3 | 进程内的固定窗口限流器，导出 `checkRate`，按「桶名 + 客户端 IP」在内存 `Map` 里计数，超限抛 `HttpError(429)`。只被 `server.js… |
| [`app/market-engine.js`](#f-f47d7fe5fa) | 250 | 33 | 模拟股市的纯计算模块，不碰数据库和网络：标的与剧本定义、每跳行情生成、K 线聚合、拆股换算、杠杆与囤股估值、强平价和量化盯盘等级。文件开头列出三条防印钞前提（涨跌期望为 0、单跳… |
| [`app/market-macro.js`](#f-eb4b31f808) | 49 | 11 | 每天从 Frankfurter 取美元兑日元、人民币、欧元的公开汇率，换算成全市场波动系数和一句宏观文案。汇率只影响波动大小，不影响方向。由 `app/market.js` 的 … |
| [`app/market-story.js`](#f-d7244098bc) | 159 | 32 | 模拟股市的氛围层：NPC 大户、快讯文案、剧本复盘、散户多空比和财报夜日程。只能依据已经发生的价格，不能读取未收场的剧本，否则会泄露方向。由 `app/market.js` 在行… |
| [`app/market.js`](#f-e2b32bc91f) | 983 | 122 | 模拟股市的运行时：首次启动补历史 K 线，每 2 秒推进行情并在一个事务里完成成交、强平、结算和落库，提供杠杆下单、平仓、止盈止损、囤股买卖、快照、周榜和账目查询。资金池先锁定最… |
| [`app/password.js`](#f-f02d9e2d0f) | 69 | 14 | 密码与恢复码的密码学工具，只依赖 Node 内置模块 `node:crypto` 和 `node:util`（仅用其 `promisify` 包装 `crypto.scrypt`… |
| [`app/profile.js`](#f-cac0d9f37d) | 87 | 16 | 玩家资料：昵称和头像。昵称、头像编号存在存档的 `profile` 字段，图片存在 `avatars` 表。导出 `saveProfile`、`sendAvatar`、`clea… |
| [`app/release.js`](#f-39429b437c) | 38 | 7 | 安卓安装包的发布信息与下载。读取 `releaseDir` 里的 `release.json` 和安装包，每次请求现读，换文件就算发布，不用重启。由 `server.js` 的两… |
| [`app/server.js`](#f-75230ab44c) | 359 | 122 | 后端进程入口（`npm start`、systemd 的 `ark-game.service` 都执行 `node app/server.js`）：创建 Fastify 实例，装… |
| [`app/showcase.js`](#f-0bc54b6e4c) | 114 | 16 | 「展示通行证」功能：从玩家存档里选出要展示的一张实例（手动指定的 `state.showcase.instance_id`，否则自动取磨损最低的一张）并拼出对外展示数据。导出 `… |
| [`app/state.js`](#f-607e749407) | 46 | 9 | 玩家存档（`players.state_json`）的辅助模块：加载 `data/seed-state.json` 作为新存档模板，导出 `newGuestState`、`app… |
| [`app/stubs.js`](#f-1b08db705e) | 72 | 7 | 为旧版客户端启动时会请求、但本服务尚未实现的只读功能（广播、系统库存、持仓脉冲、编号查询）提供结构完整的空响应，让界面能渲染空状态而不是因缺字段报错。导出 `emptyOverv… |
| [`app/util.js`](#f-232b5e880d) | 92 | 16 | 后端通用小工具集合，无状态、无数据库依赖：Unix 秒时间、随机玩家编号/令牌、SHA-256、Cookie 解析、邮箱与密码格式校验、邮箱打码，以及按 Asia/Shangha… |
| [`app/welfare.js`](#f-3d3e3342a2) | 95 | 17 | 福利模块：每日签到（50 缘元，加返还基金最多 20 的加成）和每周破产低保（100 缘元）。领取标记 `checkin_day`、`relief_week` 与入账在同一条语句… |

## 逐文件索引

### `app/admin.js` <a id="f-fefad14ecf"></a>

> 运维用的命令行脚本（`node app/admin.js <子命令> [参数]`，也可用 `npm run admin --`），直接读写与服务端同一个 SQLite 库。七个子命令：`clear-profile` 清空玩家的昵称和头像、`give-pass` 手动发一张指定钢印号的卡（0000 只能这样发）、`issue-recovery-code` 签发一次性密码恢复码、`revoke-sessions` 踢掉账号的所有会话、`revoke-recovery-codes` 作废未使用的恢复码、`list-accounts` 列出最近 100 个账号、`market-status` 打印股市资金池账目。没有 HTTP 入口，是「找回密码」流程中发放恢复码的唯一途径；它通过 `db.js` 按 `config.sqlitePath`（环境变量 `ARK_DB_PATH`）定位数据库，所以 README 要求运行前先加载 `/etc/ark-game.env`，以保证操作的是线上那份库。

- 类型 js · 100 行 · 3,953 字节 · blob `8c1cb9e78b` · 解析：acorn (module) · 索引单元 10
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/catalog.js`](#f-46d4d69acf)、[`package.json`](10-deploy-meta.md#f-7030d0b2f7)
- 引用：[`app/auth.js`](#f-e8a50a699f)、[`app/db.js`](#f-c18ecdc614)、[`app/draw.js`](#f-4d730287a9)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bc0fc342a5"></a>L2 | `./db.js` | `closeDb, one, query` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-4dc3377a56"></a>L3 | `./auth.js` | `issueRecoveryCode` | [`app/auth.js`](#f-e8a50a699f) |
| <a id="u-f22738d2f4"></a>L4 | `./draw.js` | `givePass` | [`app/draw.js`](#f-4d730287a9) |
| <a id="u-94f9ae03bd"></a>L5 | `./market.js` | `marketStatus` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-5b3958c7b3"></a>L6 | `./profile.js` | `clearProfile` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-07552728a3"></a>L7 | `./util.js` | `formatShanghai, normalizeEmail, nowSec` | [`app/util.js`](#f-232b5e880d) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-55410adf9b"></a>L9–19 | 函数 | `usage()` | 向 `console.error` 打印命令行用法，列出七个子命令 `issue-recovery-code <email>`、`revoke-sessions <email>`、`revoke-recovery-codes <email>`、`list-accounts`、`clear-profile <player>`、`give-pass <player> <card> <serial> [finish]`、`market-status`。它自己不设置退出码，由调用处在缺少参数或命令未知时另行设置 `process.exitCode`。 | ← [`try`](#u-64e9367b24) |
| <a id="u-89fcf03381"></a>L21–24 | 函数 | `async findAccount(emailRaw)` | 用 `normalizeEmail`（去首尾空白并转小写）规范化邮箱后查 `accounts` 表，返回 `{ id, email }`，查不到返回 `null`。供 `revoke-sessions` 和 `revoke-recovery-codes` 两个子命令定位账号。 | → [`normalizeEmail`](#u-2d52560640) [`one`](#u-7bdae5ba16)<br>← [`try`](#u-64e9367b24) |
| <a id="u-7f9ccf5b2c"></a>L26 | const | `[command, argument, ...rest]` | 命令行参数：子命令、它的第一个参数（邮箱或玩家号），以及其余参数（`give-pass` 的卡号、钢印号和款式）。 |  |
| <a id="u-64e9367b24"></a>L28–100 | 语句 | `try` | 脚本主体，按 `command` 分支：`clear-profile` 调 `clearProfile` 清空一位玩家的昵称和头像；`give-pass` 校验参数后调 `givePass` 给玩家发一张指定钢印号和款式（缺省 1）的卡；`market-status` 打印 `marketStatus()` 返回的股市资金池账目；`issue-recovery-code` 调 `issueRecoveryCode`（作废该账号旧的未用码并向 `recovery_codes` 插入新码）后打印账号、恢复码和上海时区的过期时间；`revoke-sessions` 删除该账号绑定玩家在 `sessions` 表的所有行；`revoke-recovery-codes` 把 `recovery_codes` 中未使用的码的 `used_at` 置为当前时间；`list-accounts` 按 `id` 倒序取最近 100 个账号并 `LEFT JOIN players`，逐行打印制表符分隔的 账号 id / 邮箱 / `player_id`（无则 `-`）/ 创建时间。需要邮箱的子命令缺参数时打印用法并置 `process.exitCode = 1`；未知命令同样置 1，完全不带命令则打印用法并以 0 退出；任何异常（如 `account not found`、`issueRecoveryCode` 抛的 `HttpError`）只打印 `message` 并置退出码 1，`finally` 中总会 `closeDb()`。打印里的 `(one-time, 2 hours)` 是写死的文案，实际有效期取 `config.recoveryCodeTtlSec`。 | → [`marketStatus`](#u-875c363df1) [`usage`](#u-55410adf9b) [`clearProfile`](#u-63e3433cb2) [`givePass`](#u-f345c067bd) [`issueRecoveryCode`](#u-c4b14c6ac0) [`formatShanghai`](#u-86882bbdee) …+4 |

### `app/auth.js` <a id="f-e8a50a699f"></a>

> 服务端的账号与会话层：负责会话 Cookie 的写入/清除、按 Cookie 令牌查会话、游客存档与设备（`X-RI-Device` 头）的绑定校验，以及游客入场、登录、绑定邮箱注册、游客注销、登出、恢复码重置密码、签发恢复码等业务。读写 `sessions`、`players`、`accounts`、`guest_devices`、`recovery_codes`、`idempotency`、`device_perks` 七张表，注销游客时还会调 `app/market.js` 的 `forfeitPositions` 处理未了结持仓。失败统一抛 `HttpError`（400/401/404/409/412/500）。主要导出 `requireSession`、`getSessionDetailed`、`createGuest`、`login`、`registerAccount` 等，被 `app/server.js` 的各 `/api/*` 路由调用；`issueRecoveryCode` 只被命令行工具 `app/admin.js` 调用。

- 类型 js · 414 行 · 15,481 字节 · blob `2ec01ba1ac` · 解析：acorn (module) · 索引单元 30
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/server.js`](#f-75230ab44c)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)
- 引用：[`app/config.js`](#f-ac5176d362)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/market.js`](#f-e2b32bc91f)、[`app/password.js`](#f-f02d9e2d0f)、[`app/state.js`](#f-607e749407)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8639b647f8"></a>L1 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |
| <a id="u-55e9ccc023"></a>L2 | `./db.js` | `query, one, withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-5641d629a7"></a>L3 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-4bd69e582c"></a>L4–13 | `./util.js` | `getCookie, isValidEmail, isValidPassword, normalizeEmail, nowSec, randomPlayerId, randomToken, sha256Hex` | [`app/util.js`](#f-232b5e880d) |
| <a id="u-7be4d14ae3"></a>L14–20 | `./password.js` | `hashPassword, makeRecoveryCode, normalizeRecoveryCode, recoveryCodeHash, verifyPassword` | [`app/password.js`](#f-f02d9e2d0f) |
| <a id="u-2603a993b3"></a>L21 | `./market.js` | `forfeitPositions` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-dfba34cea6"></a>L22 | `./state.js` | `newGuestState, serializeState` | [`app/state.js`](#f-607e749407) |

**导出**：[`setSessionCookie`](#u-2212628467)、[`clearSessionCookie`](#u-74a0ec9646)、[`checkPlayerHeader`](#u-16cbbbcbb3)、[`requestDeviceHash`](#u-f29d5d2c54)、[`getSessionDetailed`](#u-3f4e269678)、[`getSession`](#u-94b3d3c584)、[`requireSession`](#u-c8483a0a2f)、[`createGuest`](#u-ac08392931)、[`login`](#u-f53ca726ec)、[`registerAccount`](#u-effdcde5fb)、[`deleteGuestAccount`](#u-e75bc83637)、[`logout`](#u-431889965b)、[`resetPassword`](#u-a4d1f9b498)、[`issueRecoveryCode`](#u-c4b14c6ac0)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-34bb63d4f5"></a>L24–27 | 函数 | `isSecureRequest(req)` | 判断请求是否走 HTTPS：`req.protocol === 'https'`，或 `X-Forwarded-Proto` 头的第一个逗号分隔值为 `https`（兼容反向代理）。只供 `setSessionCookie`/`clearSessionCookie` 决定是否给 Cookie 加 `Secure` 属性。 | ← [`setSessionCookie`](#u-2212628467) [`clearSessionCookie`](#u-74a0ec9646) |
| <a id="u-2212628467"></a>L29–39 | 函数 | `setSessionCookie(reply, req, token)` | 给响应写 `Set-Cookie` 头下发会话令牌：Cookie 名取 `config.cookieName`（默认 `ark_sid`），值经 `encodeURIComponent`，属性为 `Path=/; HttpOnly; SameSite=Lax; Max-Age=config.sessionTtlSec`（默认 30 天），`isSecureRequest` 判定为 HTTPS 时追加 `Secure`。被 `app/server.js` 的 `/api/guest` 和 `/api/login` 在拿到新令牌后调用。写入方式是 `reply.header('Set-Cookie', …)`，Fastify 对这个头是追加而非覆盖（同一响应若已有 `Set-Cookie` 会并存多条），目前每个路由只写一次所以只有一条。 | → [`isSecureRequest`](#u-34bb63d4f5)<br>← [`app.post('/api/guest')`](#u-9ac5d1631e) [`app.post('/api/login')`](#u-3f45c3e217) |
| <a id="u-74a0ec9646"></a>L41–52 | 函数 | `clearSessionCookie(reply, req)` | 写一个同名、空值、`Max-Age=0` 且 `Expires` 为 1970 年的 `Set-Cookie` 头让浏览器删除会话 Cookie（`Path`/`HttpOnly`/`SameSite=Lax`/`Secure` 与下发时一致）。被 `/api/session`（原因是 `guest_device` 或 `expired` 时）、`/api/delete_guest`、`/api/logout` 调用；本身不删 `sessions` 表的行。 | → [`isSecureRequest`](#u-34bb63d4f5)<br>← [`app.post('/api/session')`](#u-70f0f20d7c) [`app.post('/api/delete_guest')`](#u-bc2a51300a) [`app.post('/api/logout')`](#u-7cf23f1d9f) |
| <a id="u-16cbbbcbb3"></a>L54–59 | 函数 | `checkPlayerHeader(req, session)` | 防止前端页面拿着旧存档操作新会话：若请求带了 `x-ri-player` 头且与 `session.player_id` 不一致，抛 `HttpError(412, '当前存档已切换。')`；没带该头则放行。由 `requireSession` 和 `/api/session` 路由调用，前端 `public/_v024/minigames/pass/app.js` 在请求里以 `X-RI-Player` 发送当前 `S.state.player`。 | → [`HttpError`](#u-3d8d4af116)<br>← [`requireSession`](#u-c8483a0a2f) [`app.post('/api/session')`](#u-70f0f20d7c) |
| <a id="u-f29d5d2c54"></a>L62–68 | 函数 | `requestDeviceHash(req)` | 从请求头 `x-ri-device` 取设备标识（数组取第一个，去空白并转小写），必须匹配 `/^[0-9a-f]{32,128}$/`，否则返回 `null`；合法时返回其 `sha256Hex` 结果（库里只存散列，不存原始设备 id）。被 `getSessionDetailed` 和 `createGuest` 用来做游客存档的设备绑定。 | → [`sha256Hex`](#u-34351acb76)<br>← [`getSessionDetailed`](#u-3f4e269678) [`requireSession`](#u-c8483a0a2f) [`createGuest`](#u-ac08392931) |
| <a id="u-f9bdcb70cb"></a>L70–85 | 函数 | `async sessionByToken(token)` | 按明文令牌查有效会话：用 `sha256Hex(token)` 匹配 `sessions.token_hash` 且 `expires_at > nowSec()`，JOIN `players`、LEFT JOIN `accounts`，返回含 `token_hash`、`player_id`、`expires_at`、`device_hash`、`state_json`、`version`、`account_id`、`email` 的行并附加别名 `tokenHash`。令牌为空或查不到/已过期返回 `null`；只读，不刷新 `last_seen` 也不续期。模块内部函数，仅被 `getSessionDetailed` 调用。 | → [`query`](#u-6b241a7273) [`sha256Hex`](#u-34351acb76) [`nowSec`](#u-7ef54d3d0b)<br>← [`getSessionDetailed`](#u-3f4e269678) |
| <a id="u-3f4e269678"></a>L87–133 | 函数 | `async getSessionDetailed(req)` | 解析请求的会话并给出失败原因，返回 `{ session, reason }`：无 Cookie 为 `'none'`，令牌无效/过期为 `'expired'`，游客请求缺少合法 `X-RI-Device` 为 `'device_missing'`，设备与存档不符为 `'guest_device'`，成功时 `reason` 为 `null`。已绑定账号（`account_id` 非空）的会话不做设备检查；游客会话必须与 `sessions.device_hash` 一致，若该列为空（旧会话）则查 `guest_devices`，没有映射就 `INSERT` 一条（撞 `ER_DUP_ENTRY` 时重查确认归属）并 `UPDATE sessions SET device_hash` 把会话钉到当前设备。被 `requireSession`、`getSession` 和 `/api/session` 路由使用。 | → [`getCookie`](#u-8384069343) [`sessionByToken`](#u-f9bdcb70cb) [`requestDeviceHash`](#u-f29d5d2c54) [`query`](#u-6b241a7273)<br>← [`getSession`](#u-94b3d3c584) [`requireSession`](#u-c8483a0a2f) [`app.post('/api/session')`](#u-70f0f20d7c) |
| <a id="u-94b3d3c584"></a>L135–137 | 函数 | `async getSession(req)` | `getSessionDetailed` 的简化包装：只返回会话对象，失败时返回 `null` 而不抛错、也不给原因。已导出，但目前仓库内没有其它模块调用它。 | → [`getSessionDetailed`](#u-3f4e269678) |
| <a id="u-c8483a0a2f"></a>L139–149 | 函数 | `async requireSession(req)` | 需要登录的路由的统一入口：调用 `getSessionDetailed`，拿不到会话就抛 `HttpError(401)`——原因是 `guest_device` 时文案为「游客存档仅限原设备使用，请使用账号登录。」，其余为「登录已过期，请重新登录。」；随后执行 `checkPlayerHeader`（可能抛 412）并返回会话行（含 `player_id`、`account_id`、`email`、`state_json` 等），另附当前设备的哈希 `device`，供签到和低保记到设备上。被 `app/server.js` 中 `/api/state`、`/api/draw`、`/api/register`、`/api/delete_guest`、`/api/quotes` 等几乎所有业务路由调用。 | → [`getSessionDetailed`](#u-3f4e269678) [`HttpError`](#u-3d8d4af116) [`checkPlayerHeader`](#u-16cbbbcbb3) [`requestDeviceHash`](#u-f29d5d2c54)<br>← [`app.post('/api/state')`](#u-f15a02774b) [`app.post('/api/profile')`](#u-9ee06efb41) [`app.post('/api/quotes')`](#u-2c3c8e1738) [`app.post('/api/draw')`](#u-70835b1872) [`app.post('/api/set_auto_sell')`](#u-ea71f12360) [`app.post('/api/showcase')`](#u-869777da29) …+17 |
| <a id="u-c28c16e364"></a>L151–169 | 函数 | `async createSession(conn, playerId, accountId, req, deviceHash = null)` | 在给定事务连接 `conn` 上新建一条会话：生成 `randomToken(32)`，向 `sessions` 插入 `token_hash`（令牌的 SHA-256）、`player_id`、`account_id`、`device_hash`、`expires_at = nowSec() + config.sessionTtlSec`、`last_seen`、`ip`（`req.ip`）和截断到 500 字符的 `user_agent`，返回明文令牌（只在此处出现，库里不存明文）。模块内部函数，被 `createGuest`（带设备散列）和 `login`（`deviceHash` 为 `null`）的事务回调调用。 | → [`randomToken`](#u-809d558bb3) [`nowSec`](#u-7ef54d3d0b) [`sha256Hex`](#u-34351acb76)<br>← [`createGuest`](#u-ac08392931) [`login`](#u-f53ca726ec) |
| <a id="u-ac08392931"></a>L179–237 | 函数 | `async createGuest(req)` | 游客入场（`POST /api/guest`）：要求请求带合法设备头（`requestDeviceHash` 非空），否则抛 `HttpError(400, '无法识别当前设备，请刷新页面后重试。')`；一台设备只对应一个游客存档，已有未绑定存档则复用，否则新建；新手缘元每台设备只发一次。事务遇到 `ER_DUP_ENTRY`（玩家编号或设备映射撞唯一约束）就整体重跑，含首次在内总共最多尝试 5 次，仍失败抛普通 `Error('无法生成唯一的玩家编号')`（不是 `HttpError`），其它错误直接上抛。返回 `{ playerId, token, stateJson, expiresAt, resumed }`，新建时另有 `starter` 表示有没有发新手缘元，由调用方 `setSessionCookie` 下发令牌。 | → [`requestDeviceHash`](#u-f29d5d2c54) [`HttpError`](#u-3d8d4af116) [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`createSession`](#u-c28c16e364) [`randomPlayerId`](#u-19dec1fc63) …+2<br>← [`app.post('/api/guest')`](#u-9ac5d1631e) |
| <a id="u-b20e942f47"></a>L186–230 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `createGuest` 的事务体：按 `device_hash` 查 `guest_devices` JOIN `players`；若映射到的存档仍是游客（`account_id` 为空），直接 `createSession` 并更新 `guest_devices.last_seen_at`，返回 `resumed: true` 和原 `state_json`；若该存档已绑定账号则删除这条设备映射继续走新建。新建流程：`randomPlayerId()` 生成编号；`device_perks` 里有这台设备时余额从 0 开始并沿用已领过的签到日和低保周，没有则补一条记录；再用 `serializeState(newGuestState(playerId, now))` 写入 `players`（`version` 为 1），插入 `guest_devices` 映射，创建带设备散列的会话，返回 `resumed: false`。 |  |
| <a id="u-f53ca726ec"></a>L239–274 | 函数 | `async login(req, emailRaw, password)` | 邮箱密码登录（`POST /api/login`）：邮箱经 `normalizeEmail` 后格式不合法或密码为空抛 `HttpError(400, '请填写邮箱和密码。')`；账号不存在时仍执行一次 `hashPassword` 以拉平耗时（防止用时间差探测邮箱是否注册），与密码错误一样抛 `HttpError(401, '邮箱或密码错误。')`；账号没有绑定 `players` 行抛 `HttpError(500, '账号没有绑定存档。')`。成功后在事务里替换会话，返回 `{ token, playerId, accountId, email }`。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`one`](#u-7bdae5ba16) [`hashPassword`](#u-c3789c9373) [`verifyPassword`](#u-7de5a0e5c8) …+4<br>← [`app.post('/api/login')`](#u-3f45c3e217) |
| <a id="u-862d836b5e"></a>L266–271 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `login` 的事务体：若请求原本带会话 Cookie，先按其 SHA-256 删除 `sessions` 中对应的旧会话（例如登录前的游客会话），再用 `createSession` 为账号的存档创建新会话（`device_hash` 为空，正式账号不限设备），返回新令牌。 |  |
| <a id="u-effdcde5fb"></a>L276–326 | 函数 | `async registerAccount(req, session, data)` | 把当前游客存档绑定为正式账号（`POST /api/register`）：入参 `data.email`、`data.password`、可选 `data.player`（缺省取 `session.player_id`）。校验失败依次抛 `HttpError(400, '请填写有效的邮箱地址。')`、`HttpError(400, '密码需要 8 至 128 个字符。')`、`HttpError(412, '当前存档已切换。')`（`data.player` 与会话存档不一致）、`HttpError(409, '当前存档已经绑定账号。')`；密码散列在事务外先算好，再进事务落库，成功返回 `{ accountId }`。参数 `req` 目前未被使用。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`isValidPassword`](#u-e5b8065756) [`hashPassword`](#u-c3789c9373) [`withTransaction`](#u-a1db5820a4)<br>← [`app.post('/api/register')`](#u-b824507a92) |
| <a id="u-d7f6a0ba1a"></a>L288–325 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `registerAccount` 的事务体：重新读取 `players` 行，不存在抛 `HttpError(401, '存档不存在。')`，已绑定抛 409；邮箱已存在于 `accounts`（预查或插入时撞 `ER_DUP_ENTRY`）抛 `HttpError(409, '该邮箱已注册。')`。随后插入 `accounts(email, password_hash)`，把 `players.account_id` 和该存档所有 `sessions.account_id` 更新为新账号 id，并删除该存档的 `guest_devices` 映射（绑定后不再受设备限制，同一设备可再开新游客档）。 |  |
| <a id="u-e75bc83637"></a>L328–350 | 函数 | `async deleteGuestAccount(session)` | 游客自助注销存档（`POST /api/delete_guest`）：会话已绑定账号时直接抛 `HttpError(409, '正式账号不支持自助注销。')`，否则在事务里先没收未了结的股市保证金，再删除该游客存档及其所有关联数据，成功返回 `{ ok: true }`。调用方随后 `clearSessionCookie`。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`forfeitPositions`](#u-9fd9d277f7)<br>← [`app.post('/api/delete_guest')`](#u-bc2a51300a) |
| <a id="u-d835be6f7b"></a>L330–349 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `deleteGuestAccount` 的事务体：再次查 `players.account_id`，存档不存在抛 `HttpError(404, '游客存档不存在或已注销。')`，已绑定账号抛 409；然后调 `forfeitPositions` 把未了结的股市保证金归入资金池，再按 `player_id` 依次删除 `idempotency`、`guest_devices`、`sessions`、`players` 四张表的行（设备映射一并删除，所以同一设备之后可重新走游客入场）。 |  |
| <a id="u-431889965b"></a>L352–357 | 函数 | `async logout(req)` | 登出（`POST /api/logout`）：读取会话 Cookie，存在则按其 SHA-256 从 `sessions` 删除这一条会话；没有 Cookie 时静默返回，不抛错。只注销当前这一个会话，清 Cookie 由路由里的 `clearSessionCookie` 完成。 | → [`getCookie`](#u-8384069343) [`query`](#u-6b241a7273) [`sha256Hex`](#u-34351acb76)<br>← [`app.post('/api/logout')`](#u-7cf23f1d9f) |
| <a id="u-a4d1f9b498"></a>L359–388 | 函数 | `async resetPassword(req, data)` | 用恢复码重置密码（`POST /api/reset_password`）：入参 `data.email`、`data.code`、`data.password`；恢复码经 `normalizeRecoveryCode` 后必须匹配 `/^RIPR[A-Z0-9]{28}$/`。邮箱格式、恢复码格式、密码规则不合格以及账号不存在（「邮箱或恢复码无效。」）、恢复码不匹配/已用/过期（「恢复码无效或已过期。」）全部抛 `HttpError(400)`；恢复码按 `recovery_codes` 中 `account_id + code_hash + used_at IS NULL + expires_at > now` 查找。通过后计算新密码散列并进事务落库，无返回值；参数 `req` 未使用。 | → [`normalizeEmail`](#u-2d52560640) [`normalizeRecoveryCode`](#u-c8285dbf44) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`isValidPassword`](#u-e5b8065756) [`one`](#u-7bdae5ba16) …+4<br>← [`app.post('/api/reset_password')`](#u-758d502167) |
| <a id="u-59be6fc09d"></a>L380–387 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `resetPassword` 的事务体：更新 `accounts.password_hash`，把用掉的那条 `recovery_codes.used_at` 置为当前秒数（一次性），并删除该账号名下所有存档的 `sessions` 行，使账号在全部设备上强制下线。 |  |
| <a id="u-c4b14c6ac0"></a>L391–414 | 函数 | `async issueRecoveryCode(emailRaw)` | 管理员签发一次性密码恢复码：邮箱格式不对抛 `HttpError(400)`，账号不存在抛 `HttpError(404, '账号不存在。')`；有效期为 `config.recoveryCodeTtlSec`（默认 2 小时，环境变量 `ARK_RECOVERY_TTL_HOURS`）。返回 `{ email, code, expiresAt }`，其中 `code` 是带连字符的明文（库里只存散列，明文只在这里出现一次）。仅被 `app/admin.js` 的 `issue-recovery-code` 命令调用，没有对应 HTTP 接口。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`one`](#u-7bdae5ba16) [`nowSec`](#u-7ef54d3d0b) [`makeRecoveryCode`](#u-e739e5c145) …+2<br>← [`try`](#u-64e9367b24) |
| <a id="u-d428d20b53"></a>L401–411 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `issueRecoveryCode` 的事务体：先把该账号所有未使用的 `recovery_codes` 置 `used_at = now` 作废，再插入一条新记录（`code_hash` 为紧凑形式恢复码的 SHA-256、`expires_at`、`used_at` 为 NULL、`created_by` 固定为 `'admin-cli'`），保证每个账号同时只有一个有效恢复码。 |  |

### `app/catalog.js` <a id="f-46d4d69acf"></a>

> 卡池目录模块：模块加载时把 `data/catalog.json`（期 → 干员）展开成以 `<干员id>:<stage>` 为 key 的卡片元数据并推算稀有度，同时合并可选的 `data/card-assets.json` 卡面路径，图片地址统一带版本号 `ART_VERSION`。6 星的概率、特殊款式的概率和种数、钢印号的范围、小号界线、分布曲线和有特殊含义的号也定在这里。导出 `TIERS` 以及 `getCard`、`getPoolKeys`、`quoteKeysForSeries`、`getCatalogPayload` 等只读查询，供 `draw.js`、`showcase.js` 和 `server.js` 的 `/api/catalog`、`/api/quotes` 使用；`allIssueNumbers`、`getCards` 目前没有调用方。

- 类型 js · 127 行 · 4,978 字节 · blob `5587cc9ad5` · 解析：acorn (module) · 索引单元 30
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/draw.js`](#f-4d730287a9)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/stubs.js`](#f-1b08db705e)、[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)
- 引用：[`app/admin.js`](#f-fefad14ecf)、[`app/config.js`](#f-ac5176d362)、[`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1e1474e054"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-1b6f17863a"></a>L2 | `node:path` | `path` | 外部模块 |
| <a id="u-a840534952"></a>L3 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |

**导出**：[`TIERS`](#u-3260208e98)、[`ULTIMATE_ODDS`](#u-6e494d18aa)、[`FINISH_ODDS`](#u-ba24e616cb)、[`FINISH_KINDS`](#u-412a7e4338)、[`SERIAL_RANGE`](#u-001a26e48e)、[`SERIAL_LOW`](#u-01027c083a)、[`SERIAL_CURVE`](#u-0d0d49880b)、[`SERIAL_LUCKY`](#u-352c493caa)、[`SERIAL_LUCKY_ODDS`](#u-7c60dd8d3c)、[`lowSerialOdds`](#u-78af54208a)、[`quoteKeysForSeries`](#u-af83f7f1be)、[`allIssueNumbers`](#u-47adddef40)、[`getPoolKeys`](#u-8298598d7c)、[`getCard`](#u-66f4179a4a)、[`getCards`](#u-6ca0eec09a)、[`getCatalogPayload`](#u-d017d94f8e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-820163e937"></a>L5 | const | `catalog` | 模块加载时同步读取并解析 `config.catalogPath`（默认 `data/catalog.json`）得到的原始目录：期的数组（当前 56 期、407 名干员），每项为 `{ number, tint, operators[] }`，干员含 `id`/`name`/`title`/`profession`/`team`/`editions`/`stars`/`core` 等字段。文件缺失或 JSON 非法会直接抛错使进程无法启动；只被下方的 `for` 循环展开成 `cards`/`issueCards`/`issues`。 |  |
| <a id="u-61d104ca65"></a>L6 | let | `cardAssets` 键： | 卡面资源映射，键为卡片 key（如 `char_002_amiya:1`），值为 `{ face, art, artKind, previewSerial }`（`face`/`art` 是 `./media/card-faces/…jpg`、`./media/card-art/…webp` 这样的相对路径，`artKind` 取 `print`/`print-e2-fallback`/`full`）。初值 `{}`，由紧随其后的 `try` 从 `card-assets.json` 填充（当前 784 条），构建 `cards` 时被展开合并进每张卡的元数据。 |  |
| <a id="u-1d1368f541"></a>L7–11 | 语句 | `try` | 尝试同步读取 `path.join(config.dataDir, 'card-assets.json')` 并赋给 `cardAssets`；读取或解析失败时静默吞掉异常、保持 `{}`。卡面包是可选的，旧数据目录没有它也能启动，只是卡片元数据里不会有 `face`/`art`/`artKind`/`previewSerial`。 |  |
| <a id="u-3260208e98"></a>L14 | const | `TIERS` | 导出的五档顺序 `['common', 'rare', 'epic', 'legendary', 'ultimate']`（由低到高，对应 2–6 星），下标即档位。`catalog.js` 用它推算每张卡的档位，`draw.js` 用它对应各档概率并遍历自动回收配置，`showcase.js` 用它比较高低，同时作为 `/api/catalog` 响应里的 `tiers`。 |  |
| <a id="u-6e494d18aa"></a>L17 | const | `ULTIMATE_ODDS` 键：`mixed` `series` | 6 星的概率：混盒池 0.002，单期池 0.0005。由 `draw.js` 的 `buildPool` 从 2 星里扣，卡池里没有 6 星时不扣；同时经 `getCatalogPayload` 下发给前端概率表。 |  |
| <a id="u-ba24e616cb"></a>L20 | const | `FINISH_ODDS` | 每抽出特殊款式的概率（0.1），和品质无关，其余是素面。`draw.js` 的 `rollFinish` 用它，并由 `getCatalogPayload` 下发给前端概率说明。 |  |
| <a id="u-412a7e4338"></a>L21 | const | `FINISH_KINDS` | 每档品质的特殊款式数（4），机会均等；名字在前端 `pass-traits.js` 的 `FINISHES`，两边数目要一致。 |  |
| <a id="u-001a26e48e"></a>L28 | const | `SERIAL_RANGE` | 钢印号的初始范围（10000，即 0000–9999，其中 0000 抽不到）。`draw.js` 的 `takeSerial` 从它开始发号，快发完时扩大十倍；`getCatalogPayload` 下发给前端概率说明。 |  |
| <a id="u-01027c083a"></a>L29 | const | `SERIAL_LOW` | 小号的界线（100）：小于它的钢印号只发给特殊款式。 |  |
| <a id="u-0d0d49880b"></a>L30 | const | `SERIAL_CURVE` | 钢印号分布曲线的指数（1.25）：抽到小于 n 的概率是 n 除以范围再取这个次方，大于 1 所以号码越小越难出；0000 不参与抽取，见 `draw.js` 的 `keepSerial`。 |  |
| <a id="u-352c493caa"></a>L32–37 | const | `SERIAL_LUCKY` | 有特殊含义的钢印号集合：520、1314 一类的谐音号，1024、2333 等常见梗，三位和四位的叠号与顺子。抽中后还要过 `SERIAL_LUCKY_ODDS` 一关，所以比旁边的号难出得多。 |  |
| <a id="u-7c60dd8d3c"></a>L38 | const | `SERIAL_LUCKY_ODDS` | 抽中有特殊含义的号时真正留下的机会（0.1），没留下就重抽。 |  |
| <a id="u-78af54208a"></a>L39 | 函数 | `lowSerialOdds(range = SERIAL_RANGE)` | 算出每抽得到小号（小于 `SERIAL_LOW`）的概率，默认范围下约 0.316%，范围扩大后更低。`rollSerial` 和 `getCatalogPayload` 使用。 | ← [`getCatalogPayload`](#u-d017d94f8e) [`rollSerial`](#u-c9db70d6ee) |
| <a id="u-41199f3e6c"></a>L42 | const | `ART_VERSION` | 卡面、立绘、缩略图和深度图共用的版本号，拼在图片地址后面；换过图之后加 1，否则浏览器接着用旧缓存。 |  |
| <a id="u-c3b45f4a4c"></a>L43 | 函数 | `versioned(url)` | 给图片地址加上 `?v=<ART_VERSION>`；地址为空时原样返回。 | ← [`for (… of catalog)`](#u-450c2b6cb9) |
| <a id="u-2a6e730913"></a>L46 | const | `cards` | `Map`：卡片 key（`<干员id>:<stage>`，如 `char_002_amiya:1`）→ 卡片元数据 `{ key, id, name, title, number, stage, rarity, core, stars, profession, team, tint }` 外加可选的 `face`/`art`/`artKind`/`previewSerial`。模块加载时由 `for (… of catalog)` 填充（当前 784 张），是 `getCard`、`getCards`、`getPoolKeys(0)`、`getCatalogPayload` 的数据源。 |  |
| <a id="u-98116c7ea8"></a>L47 | const | `issueCards` | `Map`：期号 `number`（数字）→ 该期全部卡片 key 的数组（按目录中干员顺序，每名干员 stage 1 在前）。供 `quoteKeysForSeries`、`allIssueNumbers`、`getPoolKeys` 按期查询。 |  |
| <a id="u-c405a8bcab"></a>L48 | const | `issues` | 按 `catalog.json` 顺序排列的期列表，每项 `{ number, tint, cards }`，其中 `cards` 与 `issueCards` 里存的是同一个 key 数组引用。只被 `getCatalogPayload` 用来输出响应的 `issues`。 |  |
| <a id="u-450c2b6cb9"></a>L50–87 | 语句 | `for (… of catalog)` | 模块加载时把原始目录展开为卡片：每名干员按 `editions`（钳制到 1~2）生成 stage 1/2 的卡，有传说卡的（`core` 且有两个阶段）再加 stage 3（红色）和 stage 4（白色棱彩）各一张，key 为 `${operator.id}:${stage}`，稀有度按 `TIERS[(core ? 2 : 0) + stage - 1]` 计算（非核心 1 阶 `common`、2 阶 `rare`；核心 1 阶 `epic`、2 阶 `legendary`），stage 3、4 固定为 `ultimate`，stage 4 的 `prism` 为 `true`、其余为 `false`。结果写入 `cards`、`issueCards`、`issues`；缺省处理：`name` 回退为 `id`、`tint` 回退 `#888888`、`stars` 回退 0，并把 `cardAssets[key]` 的卡面字段合并进去，其中 `face`、`art` 和另外拼出的缩略图 `thumb` 都经 `versioned` 加上版本号。 | → [`versioned`](#u-c3b45f4a4c) |
| <a id="u-237503eab7"></a>L90–93 | 语句 | `for (… of cards.values())` | 给同一位干员的两张卡互相挂上 `pair`（对方的 `face` 地址），光栅卡倾斜时翻到它；没有另一阶段或对方没有卡面的不挂。 |  |
| <a id="u-af83f7f1be"></a>L95–99 | 函数 | `quoteKeysForSeries(series)` | 返回某卡池需要报价的卡片 key 列表：`series` 不是非负整数返回 `null`；`0`（混池）返回所有期的 key 拼接；其余返回该期的 key 数组，期号不存在返回 `null`。被 `server.js` 的 `POST /api/quotes` 使用，返回 `null` 时该接口回 400「期数不存在。」。 | ← [`app.post('/api/quotes')`](#u-2c3c8e1738) |
| <a id="u-47adddef40"></a>L101–103 | 函数 | `allIssueNumbers()` | 返回 `issueCards` 中全部期号组成的新数组（按目录顺序）。已导出，但目前 `app/` 内没有任何调用方。 |  |
| <a id="u-8298598d7c"></a>L105–108 | 函数 | `getPoolKeys(series)` | 返回抽卡池的卡片 key：`series === 0` 为全部卡（混池），否则为该期的 key 数组，期号不存在时返回空数组 `[]`（与 `quoteKeysForSeries` 返回 `null` 不同，也不校验入参类型）。被 `draw.js` 的 `buildPool` 调用，空数组会触发 400「这个卡池不存在。」。 | ← [`buildPool`](#u-915a3777a0) |
| <a id="u-66f4179a4a"></a>L110–112 | 函数 | `getCard(key)` | 按卡片 key 从 `cards` 取元数据对象，找不到返回 `null`。返回的是 Map 中的同一对象引用，调用方不应修改；被 `draw.js`（建池）和 `showcase.js`（排序比较、拼展示卡信息）使用。 | ← [`buildPool`](#u-915a3777a0) [`givePass`](#u-f345c067bd) [`bestInstance`](#u-06ceb5dd7d) [`showcasePayload`](#u-04acfd3ac6) |
| <a id="u-6ca0eec09a"></a>L114–116 | 函数 | `getCards()` | 返回全部卡片元数据组成的新数组（元素仍是 `cards` 里的原对象）。`stubs.js` 用它的长度当总款数。 | ← [`emptyOverview`](#u-42d48c848b) |
| <a id="u-d017d94f8e"></a>L118–127 | 函数 | `getCatalogPayload()` | 组装 `GET /api/catalog` 的响应 `{ tiers, finish_odds, serial, ultimate_odds, issues, cards }`：`tiers` 即 `TIERS`，`finish_odds` 是每抽出特殊款式的概率，`serial` 是钢印号的范围、小号界线和小号概率 `{ range, low, low_odds }`，`ultimate_odds` 是两种卡池的 6 星概率，`issues` 是每期 `{ number, tint, cards }` 的浅拷贝，`cards` 是全部卡片元数据数组。该接口不需要登录；前端 `public/_v024/minigames/pass/app.js` 和脚本 `design/card3d-all/build-cards.mjs` 通过它获取卡池目录。 | → [`lowSerialOdds`](#u-78af54208a)<br>← [`app.get('/api/catalog')`](#u-236430ebe0) |
| <a id="u-34e257aa8f"></a>L124 | 回调 | ↳ `issues.map(fn) callback(issue)` | （内联小回调） |  |

### `app/config.js` <a id="f-ac5176d362"></a>

> 集中读取环境变量并导出唯一的 `config` 对象（监听地址、Cookie 名、会话时长、数据目录与各数据文件路径、请求体上限、日志级别、限流参数、恢复码有效期、每日刷新小时、安装包发布目录、模拟股市与汇率开关）。模块加载时一次性求值，之后不会再读环境变量；`server.js`、`auth.js`、`db.js`、`catalog.js`、`state.js`、`market.js`、`market-macro.js`、`release.js` 都从这里取配置。所有 `ARK_*` 变量都有默认值，不设任何环境变量也能在 `127.0.0.1:3010` 启动。

- 类型 js · 36 行 · 1,685 字节 · blob `ec0db8b9ee` · 解析：acorn (module) · 索引单元 6
- 被引用：[`app/auth.js`](#f-e8a50a699f)、[`app/catalog.js`](#f-46d4d69acf)、[`app/db.js`](#f-c18ecdc614)、[`app/dev.js`](#f-533c6ec596)、[`app/market-macro.js`](#f-eb4b31f808)、[`app/market.js`](#f-e2b32bc91f)、[`app/release.js`](#f-39429b437c)、[`app/server.js`](#f-75230ab44c)、[`app/state.js`](#f-607e749407)
- 引用：[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`data/seed-state.json`](08-data.md#f-8b7f2f70cc)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-76933b9b10"></a>L1 | `node:path` | `path` | 外部模块 |
| <a id="u-d39562e01c"></a>L2 | `node:url` | `fileURLToPath` | 外部模块 |

**导出**：[`config`](#u-73e0953f4d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0a6b080463"></a>L4 | const | `rootDir` | 仓库根目录的绝对路径（`app/` 的上一级），由 `import.meta.url` 推算。未导出，只用来拼出默认的 `dataDir`。 |  |
| <a id="u-c778997391"></a>L5 | const | `dataDir` | 数据目录：优先取环境变量 `ARK_DATA_DIR`，否则为 `<rootDir>/data`。`config.seedPath`、`config.catalogPath` 和默认的 `config.sqlitePath` 都由它拼出，并以 `config.dataDir` 导出（`catalog.js` 用它查找可选的 `card-assets.json`）。 |  |
| <a id="u-5be7e22f94"></a>L7–10 | 函数 | `intEnv(name, fallback)` | 读取名为 `name` 的环境变量并用 `Number.parseInt(…, 10)` 转成整数；未设置、为空或解析不出数字时返回 `fallback`。不做范围校验：`0` 和负数会被原样采用，`12abc` 这类值会被解析成 `12`。 | ← [`config`](#u-73e0953f4d) |
| <a id="u-73e0953f4d"></a>L12–36 | const | `config` 键：`nodeEnv` `host` `port` `cookieName` `sessionDays` `sessionTtlSec` `dataDir` `seedPath` `catalogPath` `sqlitePath` `releaseDir` `trustProxy` … | 全局配置对象，模块加载时由环境变量一次性求值，括号内为默认值：`host`←`ARK_HOST`（`127.0.0.1`）、`port`←`ARK_PORT`（3010）、`cookieName`←`ARK_COOKIE_NAME`（`ark_sid`）、`sessionDays`←`ARK_SESSION_DAYS`（30）及其换算的 `sessionTtlSec`（天数×86400）、`dataDir`←`ARK_DATA_DIR`（`<仓库根>/data`）、`sqlitePath`←`ARK_DB_PATH`（`<dataDir>/ark-game.sqlite`）、`releaseDir`←`ARK_RELEASE_DIR`（`<dataDir>/app`）、`trustProxy`←`ARK_TRUST_PROXY`（仅当值为字符串 `false` 时关闭）、`bodyLimit`←`ARK_BODY_LIMIT`（2 MiB）、`logLevel`←`ARK_LOG_LEVEL`（`info`）、`loginRateLimit`/`loginRateWindowSec`←`ARK_LOGIN_RATE_LIMIT`/`ARK_LOGIN_RATE_WINDOW_SEC`（300 秒内 60 次）、`guestRateLimit`←`ARK_GUEST_RATE_LIMIT`（30，每 10 分钟）、`recoveryCodeTtlSec`←`ARK_RECOVERY_TTL_HOURS`（2 小时，换算成秒）、`dailyResetHour`←`ARK_DAILY_RESET_HOUR`（4）、`marketEnabled`←`ARK_MARKET_ENABLED`（仅 `false` 关闭）、`marketPool`←`ARK_MARKET_POOL`（50000，最低 1000）、`fxEnabled`←`ARK_FX_ENABLED`（仅 `false` 关闭）、`fxBaseUrl`←`ARK_FX_BASE_URL`（`https://api.frankfurter.dev`）、`nodeEnv`←`NODE_ENV`（`production`）。`seedPath` 和 `catalogPath` 没有独立的环境变量，固定为 `<dataDir>/seed-state.json` 和 `<dataDir>/catalog.json`，因此只随 `ARK_DATA_DIR` 变动。`nodeEnv` 和 `sessionDays` 目前在 `app/` 内没有任何读取方；其余字段分别被 `server.js`、`auth.js`、`db.js`、`catalog.js`、`state.js`、`release.js`、`market.js`、`market-macro.js` 使用。 | → [`intEnv`](#u-5be7e22f94) |

### `app/db.js` <a id="f-c18ecdc614"></a>

> SQLite 数据访问层：模块加载时用 `better-sqlite3` 打开 `config.sqlitePath`，设置 WAL、外键、`busy_timeout`，并执行 `sql/sqlite-schema.sql` 建表。导出 `query`、`one`、`withTransaction`、`closeDb`；所有访问都经一个 Promise 串行队列排队，并把 MySQL 风格的 SQL、绑定参数和约束错误码（统一成 `ER_DUP_ENTRY`）适配到 SQLite。被 `auth.js`、`draw.js`、`showcase.js`、`server.js`、`admin.js` 使用。

- 类型 js · 91 行 · 2,815 字节 · blob `a032f34827` · 解析：acorn (module) · 索引单元 28
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/farm.js`](#f-91f4013c4d)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/welfare.js`](#f-3d3e3342a2)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)
- 引用：[`app/config.js`](#f-ac5176d362)、[`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-18041c6ac9"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-59aa5dc1c6"></a>L2 | `node:path` | `path` | 外部模块 |
| <a id="u-791b41fab6"></a>L3 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-87eeed9004"></a>L4 | `better-sqlite3` | `Database` | 外部模块 |
| <a id="u-61ee735d19"></a>L5 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |

**导出**：[`query`](#u-6b241a7273)、[`one`](#u-7bdae5ba16)、[`withTransaction`](#u-a1db5820a4)、[`closeDb`](#u-a340257321)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-64c62e6076"></a>L7 | const | `rootDir` | 仓库根目录的绝对路径（`app/` 的上一级），由 `import.meta.url` 推出。本文件只用它来定位 `sql/sqlite-schema.sql`。 |  |
| <a id="u-7650fc0806"></a>L8 | const | `schemaPath` | `sql/sqlite-schema.sql` 的绝对路径；模块加载时该文件被读取并整体执行，用于建表。 |  |
| <a id="u-5bf17d010f"></a>L9 | 语句 | `fs.mkdirSync(path.dirname(config.sqlitePath))` | 模块加载时递归创建 SQLite 文件所在目录（`config.sqlitePath` 的父目录，默认 `data/`，可由 `ARK_DB_PATH` 改到别处），保证随后打开数据库不会因目录不存在而失败。 |  |
| <a id="u-1ce2d9ac66"></a>L10 | const | `db` | 全进程唯一的 `better-sqlite3` 连接，打开 `config.sqlitePath`（默认 `data/ark-game.sqlite`，不存在则新建）。模块私有、不导出，所有读写都经 `executeNow` 走它，`closeDb` 负责关闭。 |  |
| <a id="u-514025859e"></a>L11 | 语句 | `db.pragma('journal_mode = WAL')` | 把数据库日志模式设为 WAL（库文件旁会出现 `-wal`/`-shm` 文件），减少读写互相阻塞并提高写入性能。 |  |
| <a id="u-496f40b901"></a>L12 | 语句 | `db.pragma('foreign_keys = ON')` | 打开 SQLite 的外键约束（默认关闭），使 schema 中 `sessions`/`guest_devices`/`recovery_codes` 的 `ON DELETE CASCADE` 以及 `players.account_id`、`sessions.account_id` 的 `ON DELETE SET NULL` 真正生效。 |  |
| <a id="u-7f4dbb7f93"></a>L13 | 语句 | `db.pragma('busy_timeout = 5000')` | 设置 `busy_timeout = 5000`：数据库被其他连接或进程（例如同时运行的 `admin.js` 命令行）锁住时，最多等待 5 秒再报 `SQLITE_BUSY`。 |  |
| <a id="u-635920d5da"></a>L14 | 语句 | `db.exec(fs.readFileSync(schemaPath, 'utf8'))` | 每次启动同步读取并执行 `sql/sqlite-schema.sql` 全文：用 `CREATE TABLE/INDEX IF NOT EXISTS` 建好 `accounts`、`players`、`sessions`、`guest_devices`、`recovery_codes`、`idempotency`、`pass_serials`、`pass_counters`、`schema_migrations`，并 `INSERT OR IGNORE` 写入 `instance` 计数器和迁移版本记录。语句全部幂等，可重复执行。 |  |
| <a id="u-8f881f403d"></a>L18 | let | `tail` | 串行队列的队尾 Promise（初值为已 resolve）。`enqueue` 把每个任务接在它后面，并把它更新为「该任务结束（无论成败）」的 Promise，因此所有数据库访问严格按入队顺序逐个执行，事务进行期间其他请求的语句不会插进来。 |  |
| <a id="u-d460032595"></a>L20–24 | 函数 | `enqueue(task)` | 把 `task` 排到队列末尾：等前一个任务结束后执行它，返回带有 `task` 返回值或异常的 Promise；同时把 `tail` 换成吞掉成败的版本，保证一个任务失败不会卡死后面的任务。`query`、`withTransaction`、`closeDb` 都通过它入队。 | ← [`query`](#u-6b241a7273) [`withTransaction`](#u-a1db5820a4) [`closeDb`](#u-a340257321) |
| <a id="u-9d7e2795fe"></a>L22 | 回调 | ↳ `result.then(fn) callback #0()` | （内联小回调） |  |
| <a id="u-021255be54"></a>L22 | 回调 | ↳ `result.then(fn) callback #1()` | （内联小回调） |  |
| <a id="u-44828f47b2"></a>L26–31 | 函数 | `normalizeParam(value)` | 把绑定参数转成 `better-sqlite3` 能接受的值：`undefined` → `null`，布尔 → `1`/`0`，`Date` → ISO 字符串，其余原样返回。由 `executeNow` 对每个参数调用。 |  |
| <a id="u-452ee5ee12"></a>L33–38 | 函数 | `adaptSql(sql)` | 把沿用 MySQL 写法的 SQL 改写成 SQLite 方言（正则、不区分大小写）：删除 `FOR UPDATE`，`NOW()` → `CURRENT_TIMESTAMP`，`INSERT IGNORE INTO` → `INSERT OR IGNORE INTO`。业务代码因此可以继续写 MySQL 风格语句，行锁语义由串行队列加 `BEGIN IMMEDIATE` 代替。 | ← [`executeNow`](#u-e5459c38d3) |
| <a id="u-e5459c38d3"></a>L40–61 | 函数 | `executeNow(sql, params = [])` | 同步执行一条语句：SQL 经 `adaptSql` 后 `db.prepare`（每次重新 prepare、无缓存），参数经 `normalizeParam`；读语句（`statement.reader`）返回行数组，写语句返回仿 mysql2 的 `{ affectedRows, insertId }`。`code` 以 `SQLITE_CONSTRAINT` 开头的错误会被改抛为 `code = 'ER_DUP_ENTRY'` 的新 Error（原码保存在 `sqliteCode`）——所有约束冲突（含外键、NOT NULL）都映射成它，`auth.js` 靠这个码识别重复邮箱、重复设备映射和玩家编号撞号。 | → [`adaptSql`](#u-452ee5ee12)<br>← [`query`](#u-6b241a7273) [`conn.execute`](#u-3dbfd5248a) |
| <a id="u-6b241a7273"></a>L63–65 | 函数 | `query(sql, params = [])` | 导出的单语句入口：把 `executeNow(sql, params)` 放进串行队列并返回 Promise，`SELECT` 得到行数组，写语句得到 `{ affectedRows, insertId }`。在事务之外使用（`auth.js`、`admin.js`、`server.js`、`showcase.js`）；不要在 `withTransaction` 的回调里 await 它，否则它排在当前事务之后，双方互相等待而卡死。 | → [`enqueue`](#u-d460032595) [`executeNow`](#u-e5459c38d3)<br>← [`try`](#u-64e9367b24) [`sessionByToken`](#u-f9bdcb70cb) [`getSessionDetailed`](#u-3f4e269678) [`logout`](#u-431889965b) [`one`](#u-7bdae5ba16) [`marketBars`](#u-0a050d4552) …+8 |
| <a id="u-45b79d56d3"></a>L64 | 回调 | ↳ `enqueue(fn) callback()` | （内联小回调） |  |
| <a id="u-7bdae5ba16"></a>L67–70 | 函数 | `async one(sql, params = [])` | 执行 `query` 并返回第一行，没有行时返回 `null`；若执行的是写语句（结果不是数组）同样返回 `null`。被 `auth.js`、`admin.js` 用来查询单条记录。 | → [`query`](#u-6b241a7273)<br>← [`findAccount`](#u-89fcf03381) [`login`](#u-f53ca726ec) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) |
| <a id="u-a1db5820a4"></a>L72–87 | 函数 | `withTransaction(fn)` | 导出的事务入口：把整个事务作为一个任务入队，`BEGIN IMMEDIATE` 后以只含 `execute(sql, params)` 的 `conn` 调用 `fn(conn)`，成功则 `COMMIT` 并返回 `fn` 的结果，抛错则 `ROLLBACK` 后原样重抛。事务会占住队列直到结束，回调内必须用 `conn.execute` 而不是 `query`/`one`；被 `auth.js`、`draw.js`、`showcase.js` 使用。 | → [`enqueue`](#u-d460032595)<br>← [`createGuest`](#u-ac08392931) [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`deleteGuestAccount`](#u-e75bc83637) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) …+21 |
| <a id="u-bcd7e7a9d6"></a>L73–86 | 回调 | ↳ `async enqueue(fn) callback()` | 实际在队列里执行的事务体：`db.exec('BEGIN IMMEDIATE')` 立即获取写锁，构造 `conn = { execute }`，`await fn(conn)` 后 `COMMIT` 并返回结果；出错时尝试 `ROLLBACK`（回滚自身的异常被忽略）再重抛原错误。 |  |
| <a id="u-3dbfd5248a"></a>L76 | 函数 | 　↳ `async conn.execute(sql, params = [])` | 事务内的语句执行器：直接调用 `executeNow`（不再入队），并把结果包成单元素数组返回，以模仿 mysql2 的 `[rows, fields]`，所以调用方写 `const [rows] = await conn.execute(...)`。写语句时数组首元素是 `{ affectedRows, insertId }`。 | → [`executeNow`](#u-e5459c38d3) |
| <a id="u-a340257321"></a>L89–91 | 函数 | `async closeDb()` | 把 `db.close()` 排到队列末尾并等待，即等所有已入队的语句和事务跑完后再关闭连接。`server.js` 的 `shutdown`（收到 `SIGINT`/`SIGTERM`）和 `admin.js` 命令行结束时调用。 | → [`enqueue`](#u-d460032595)<br>← [`try`](#u-64e9367b24) [`shutdown`](#u-fb805d80f7) |
| <a id="u-c100b796b2"></a>L90 | 回调 | ↳ `enqueue(fn) callback()` | （内联小回调） |  |

### `app/dev.js` <a id="f-533c6ec596"></a>

> 本地预览：`npm run dev` 运行，在一个进程里启动服务端，再起一个网页服务器提供 `public/` 并转发接口，路径规则和 `deploy/ark-game.nginx.conf` 一致，不用装 nginx。只用于开发，默认只限本机访问，数据库用 `data/dev.sqlite`。

- 类型 js · 92 行 · 3,685 字节 · blob `1fc4041584` · 解析：acorn (module) · 索引单元 28
- 被引用：[`package.json`](10-deploy-meta.md#f-7030d0b2f7)、[`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70)
- 引用：[`app/config.js`](#f-ac5176d362)、[`app/server.js`](#f-75230ab44c)、[`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-548adb48be"></a>L9 | `node:fs` | `fs` | 外部模块 |
| <a id="u-c026a249ff"></a>L10 | `node:http` | `http` | 外部模块 |
| <a id="u-6b829f5ba7"></a>L11 | `node:path` | `path` | 外部模块 |
| <a id="u-07309298cb"></a>L12 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-99e1ab6edc"></a>L14 | const | `root` | 仓库根目录，由本文件的位置推出。 |  |
| <a id="u-c2efc108a7"></a>L15 | const | `publicDir` | 网页文件的根目录 `public/`，`sendFile` 不会给出它外面的文件。 |  |
| <a id="u-97bf4026a6"></a>L16 | const | `HOME` | 游戏页面的路径，和 nginx 配置里的一致；接口在它下面的 `api/`。 |  |
| <a id="u-55da1b707a"></a>L17–28 | const | `TYPES` 键：`.html` `.js` `.css` `.webmanifest` `.json` `.svg` `.png` `.jpg` `.webp` `.woff2` | 扩展名到 `Content-Type` 的对照表，没列出的按二进制文件发送。 |  |
| <a id="u-c6edcacc04"></a>L30 | 语句 | `process.env.ARK_DB_PATH \|\|=` | 没设 `ARK_DB_PATH` 时用 `data/dev.sqlite`，不碰正式库；要在加载 `config.js` 之前设好。 |  |
| <a id="u-5e672ddfa9"></a>L31 | 语句 | `process.env.ARK_LOG_LEVEL \|\|=` | 没设日志级别时只显示警告以上，终端里才看得清网址。 |  |
| <a id="u-690d888d79"></a>L32 | 语句 | `process.env.ARK_HOST =` | 服务端固定只在本机监听，对外由网页端口转发。 |  |
| <a id="u-f3cca31b82"></a>L34–45 | 函数 | `forward(req, res, port)` | 把接口请求转给服务端：去掉页面路径前缀，补上 `X-Forwarded-For` 和 `X-Forwarded-Proto`，响应原样返回；服务端连不上时回 502。 | ← [`web`](#u-71b08b5031) |
| <a id="u-e3d8058f30"></a>L36–39 | 回调 | ↳ `http.request({ host: '127.0.0.1', port, method: req.…) call…(reply)` | 收到服务端的响应后，把状态码、响应头和内容原样转回浏览器。 |  |
| <a id="u-355403c165"></a>L40–43 | 回调 | ↳ `upstream.on('error') callback()` | 服务端连不上时回 502；响应已经开始就直接断开。 |  |
| <a id="u-7418935bca"></a>L47–68 | 函数 | `sendFile(res, pathname)` | 发送 `public/` 里的文件，以 `/` 结尾时给 `index.html`。路径解码失败回 400；走出 `public/`、经过点开头的名字或文件不存在回 404。一律不缓存，改了网页刷新就能看到。 | ← [`web`](#u-71b08b5031) |
| <a id="u-499b891da8"></a>L57 | 回调 | ↳ `inside.split(path.sep).some(fn) callback(part)` | （内联小回调） |  |
| <a id="u-a9cea9e7f6"></a>L59–62 | 回调 | ↳ `stream.on('open') callback()` | 文件打开成功后才写响应头并开始发送。 |  |
| <a id="u-91429324d0"></a>L63–66 | 回调 | ↳ `stream.on('error') callback()` | 文件不存在或读不了时回 404；已经开始发送就直接断开。 |  |
| <a id="u-22d0eeb747"></a>L67 | 回调 | ↳ `res.on('close') callback()` | （内联小回调） |  |
| <a id="u-7e3dfe8e52"></a>L70 | 语句 | `console.log(fs.existsSync(process.env.ARK_DB_PATH) …)` | 提示正在启动；数据库还不存在时说明第一次要先生成一周的行情。 |  |
| <a id="u-61c16d627f"></a>L71 | const | `{ config }` | 环境变量设好以后再加载配置，用其中的 `port` 转发接口。 |  |
| <a id="u-3aced8e29a"></a>L72–78 | 语句 | `try` | 在同一个进程里启动服务端。`fastify` 或 `better-sqlite3` 没装好、或装的时候用的 Node 版本不同，就提示该用的 Node 版本并退出；其他错误照常抛出。 |  |
| <a id="u-71b08b5031"></a>L80–85 | const | `web` | 网页服务器：`api/` 开头的转给服务端，根路径跳到游戏页面，其余按文件处理。 | → [`forward`](#u-f3cca31b82) [`sendFile`](#u-7418935bca) |
| <a id="u-bb56a0685b"></a>L80–85 | 回调 | ↳ `http.createServer(fn) callback(req, res)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b233febd7e"></a>L86–89 | 语句 | `web.on('error')` | 端口被占用时提示用 `ARK_DEV_PORT` 换一个；出错都退出。 |  |
| <a id="u-8315cbfe2c"></a>L86–89 | 回调 | ↳ `web.on('error') callback(error)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-34eda18ce2"></a>L90–92 | 语句 | `web.listen(Number(process.env.ARK_DEV_PORT \|\| 8080))` | 按 `ARK_DEV_PORT`（默认 8080）和 `ARK_DEV_HOST`（默认只限本机）监听，就绪后打印网址。 |  |
| <a id="u-f219da9e01"></a>L90–92 | 回调 | ↳ `web.listen(Number(process.env.ARK_DEV_PORT \|\| 8080)) callba…()` | （与所在语句同范围，说明见其上级） |  |

### `app/draw.js` <a id="f-4d730287a9"></a>

> 抽卡与自动回收的服务端逻辑。导出 `draw`（`POST /api/draw`）和 `setAutoSell`（`POST /api/set_auto_sell`），以及管理命令用的 `givePass`（手动发卡）；前两者都经内部的 `runIdempotent` 在单个事务里读改写 `players.state_json`，并用 `idempotency` 表按 `request_id` 去重重放。文件内还包含概率归一化与建池、随机取卡、款式（`rollFinish`）、钢印号（`rollSerial`）与磨损（`rollWear`）的随机、回收估价、自动回收判定，以及同款不重复的钢印号（`takeSerial`，记在 `pass_stamps`）和实例号（`pass_counters`）的分配。

- 类型 js · 400 行 · 16,657 字节 · blob `d2fde22ce4` · 解析：acorn (module) · 索引单元 39
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/server.js`](#f-75230ab44c)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/state.js`](#f-607e749407)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-21b2fb70f7"></a>L1 | `node:crypto` | `crypto` | 外部模块 |
| <a id="u-fa53d1a86f"></a>L2 | `./db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-64fa103957"></a>L3 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-c8cac16391"></a>L4–7 | `./catalog.js` | `FINISH_KINDS, FINISH_ODDS, SERIAL_CURVE, SERIAL_LOW, SERIAL_LUCKY, SERIAL_LUCKY_ODDS, SERIAL_RANGE, TIERS, ULTIMATE_ODDS, getCard, getPoolKeys, lowSerialOdds` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-73db1b325f"></a>L8 | `./state.js` | `applyDynamicState, publicState` | [`app/state.js`](#f-607e749407) |
| <a id="u-dcfe37cb4a"></a>L9 | `./util.js` | `nowSec, sha256Hex` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`rollFinish`](#u-f04629aebd)、[`rollWear`](#u-a5769008ff)、[`rollSerial`](#u-c9db70d6ee)、[`keepSerial`](#u-ca5cef0180)、[`buildPool`](#u-915a3777a0)、[`draw`](#u-7ba9afb799)、[`givePass`](#u-f345c067bd)、[`setAutoSell`](#u-80d1b27cfd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-54f98da213"></a>L11 | const | `RARITY_BASE` 键：`common` `rare` `epic` `legendary` `ultimate` | 各稀有度的基础回收价（缘元）：`common` 1、`rare` 10、`epic` 30、`legendary` 100、`ultimate` 500。`valuation` 以它为基数计算成色加成、低编号加成和中度磨损折价；未知稀有度按 1 处理。 |  |
| <a id="u-27ef0615c9"></a>L12–24 | const | `DEFAULT_AUTO_SELL` 键：`enabled` `tiers` `protect_serial_lte` `protect_heavy` `keep_last` | 自动回收配置的默认值：总开关 `enabled: false`；`tiers` 里 `common`/`rare`/`epic` 默认参与回收、`legendary` 和 `ultimate` 不参与，`keep_wear_lt` 分别为 0 / 0.9 / 0.9 / 0.7 / 0.7（磨损低于该值的保留）；`protect_serial_lte: 10`、`protect_heavy: false`、`keep_last: false`。作为 `normalizeAutoSellConfig` 的兜底值，比 `data/seed-state.json` 里的 `auto_sell_cfg` 多 `ultimate` 一档，旧存档缺这一档时用它补。 |  |
| <a id="u-01b5dd8f23"></a>L26–28 | 函数 | `randomUnit()` | 用 `crypto.randomInt(0, 1_000_000) / 1_000_000` 生成 `[0, 1)` 内的密码学安全随机数，粒度为百万分之一。用于抽卡掷点（`pickFromPool`）和生成实例磨损值 `wear_float`（`drawCore`）。 | ← [`rollFinish`](#u-f04629aebd) [`rollWear`](#u-a5769008ff) [`rollSerial`](#u-c9db70d6ee) [`keepSerial`](#u-ca5cef0180) [`pickFromPool`](#u-b603a7901c) |
| <a id="u-f04629aebd"></a>L31–33 | 函数 | `rollFinish(unit = randomUnit())` | 抽一次款式：小于 `FINISH_ODDS` 时返回 1–4（四种特殊款式均分这段概率），否则返回 0，即素面。`unit` 是 0–1 的随机数，测试时可以传入。 | → [`randomUnit`](#u-01b5dd8f23)<br>← [`drawCore`](#u-95a85336bf) |
| <a id="u-a5769008ff"></a>L39–42 | 函数 | `rollWear(count, finish = 0, unit = randomUnit())` | 生成一张卡的磨损值（0 最新、1 最旧，保留 6 位小数）。素面：单次请求不足 10 张按 `u^0.55`，平均约 0.65，偏旧；10 张以上用 `u^1.3`，平均约 0.43，偏新，两种都能取到整个范围。特殊款式（`finish` 不为 0）不分张数，用 `0.5 × u^1.5`，平均约 0.2，最高 0.5。 | → [`randomUnit`](#u-01b5dd8f23)<br>← [`drawCore`](#u-95a85336bf) [`givePass`](#u-f345c067bd) |
| <a id="u-c9db70d6ee"></a>L48–54 | 函数 | `rollSerial(finish, range = SERIAL_RANGE, unit = randomUnit())` | 按款式抽一个钢印号（0 到 `range - 1`），不查是否重复。素面只会得到 `SERIAL_LOW` 以上的号；特殊款式里有 `lowSerialOdds / FINISH_ODDS` 的份额落在小号，这样两类合起来符合 `SERIAL_CURVE` 那条曲线，特殊款式的总概率不受影响。`unit` 是 0–1 的随机数，测试时可以传入。 | → [`randomUnit`](#u-01b5dd8f23) [`lowSerialOdds`](#u-78af54208a)<br>← [`takeSerial`](#u-7ac3b50a05) |
| <a id="u-ca5cef0180"></a>L57 | 函数 | `keepSerial(serial, unit = randomUnit())` | 判断抽到的钢印号要不要：0 一律不要（只能手动发），`SERIAL_LUCKY` 里的号按 `SERIAL_LUCKY_ODDS` 留下，其余都要。`unit` 是 0–1 的随机数，测试时可以传入。 | → [`randomUnit`](#u-01b5dd8f23)<br>← [`takeSerial`](#u-7ac3b50a05) |
| <a id="u-19157d5d25"></a>L59–68 | 函数 | `absoluteOdds(state, series)` | 返回四档稀有度的归一化概率数组（和为 1，顺序同 `TIERS`）：`series === 0` 读 `state.base_odds.mixed`，否则读 `state.base_odds.series`；不是长度为 4 的数组时用默认 `[73.3, 21, 4.5, 1.2]`（混池）或 `[70, 27, 2.75, 0.25]`（单期池）。非有限或非正的权重按 0 处理，总和不大于 0 时退回内置的默认概率。 | ← [`buildPool`](#u-915a3777a0) |
| <a id="u-7c12479a68"></a>L64 | 回调 | ↳ `source.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-c74e1c0358"></a>L65 | 回调 | ↳ `cleaned.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-d650de9859"></a>L67 | 回调 | ↳ `cleaned.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-915a3777a0"></a>L71–89 | 函数 | `buildPool(state, series)` | 为一次抽卡请求构建卡池：用 `getPoolKeys(series)` 取 key（为空抛 `HttpError(400, '这个卡池不存在。')`），按稀有度把卡片分到 `byTier` 的五个数组；有 6 星卡时按 `ULTIMATE_ODDS` 从 2 星里扣出 6 星的概率，并把没有卡的档位权重置 0；总权重不大于 0 抛 `HttpError(500, '卡池概率数据不完整。')`。返回 `{ byTier, weights, totalWeight }` 供 `pickFromPool` 使用；导出给测试核对概率。 | → [`getPoolKeys`](#u-8298598d7c) [`HttpError`](#u-3d8d4af116) [`getCard`](#u-66f4179a4a) [`absoluteOdds`](#u-19157d5d25)<br>← [`drawCore`](#u-95a85336bf) |
| <a id="u-ea1e4d1763"></a>L74 | 回调 | ↳ `TIERS.map(fn) callback()` | （内联小回调） |  |
| <a id="u-d5a2264ae8"></a>L85 | 回调 | ↳ `rawWeights.map(fn) callback(w, index)` | （内联小回调） |  |
| <a id="u-c99c59e724"></a>L86 | 回调 | ↳ `weights.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-b603a7901c"></a>L91–109 | 函数 | `pickFromPool(pool)` | 从卡池抽出一张卡：先用 `randomUnit() * totalWeight` 在累计权重上确定稀有度档位（循环未命中时默认最高档），再用 `crypto.randomInt` 在该档位内等概率取一张。命中档位为空时改用第一个非空档位，全部为空抛 `HttpError(500, '卡池没有可用通行证。')`。 | → [`randomUnit`](#u-01b5dd8f23) [`HttpError`](#u-3d8d4af116)<br>← [`drawCore`](#u-95a85336bf) |
| <a id="u-de60459e91"></a>L104 | 回调 | ↳ `pool.byTier.find(fn) callback(list)` | （内联小回调） |  |
| <a id="u-923c9c413d"></a>L111–131 | 函数 | `valuation(card, item)` | 计算一张实例的回收价和是否「受保护」，返回 `{ resale, protected }`。`wear_float` 落在 `[0.65, 0.85]` 时按基础价的 30%（向下取整、至少 1）折价；否则为基础价 + 成色加成（磨损 `< 0.07` 或 `> 0.85` 加 `max(2, floor(base / 5))`，`< 0.15` 加 `max(1, floor(base / 10))`）+ 低编号加成（`serial_number <= 10` 再加 `max(1, floor(base / 10))`）。满足任一条件即 `protected: true`：`card.stage >= 2`、`card.core`、磨损 `< 0.15`、磨损 `> 0.85`、特殊款式（`finish` 不为 0）、编号 `<= 10`。款式不影响回收价。 | ← [`drawCore`](#u-95a85336bf) [`givePass`](#u-f345c067bd) |
| <a id="u-ad88f47bc4"></a>L133–163 | 函数 | `normalizeAutoSellConfig(input, previous)` | 把客户端提交或存档里的自动回收配置清洗成完整结构 `{ enabled, tiers, protect_serial_lte, protect_heavy, keep_last }`，缺失或类型不对的字段回退到 `previous`（没有则用 `DEFAULT_AUTO_SELL`）。`keep_wear_lt` 钳制到 0~1；`protect_serial_lte` 必须是正整数且上限 99999，否则为 0（关闭编号保护）；`enabled` 还兼容从 `input.config.enabled` 读取。被 `drawCore` 和 `setAutoSell` 调用。 | ← [`drawCore`](#u-95a85336bf) [`setAutoSell`](#u-80d1b27cfd) |
| <a id="u-f9b8e869b1"></a>L165–176 | 函数 | `shouldAutoSell(cfg, card, item, ownedBefore)` | 判断刚抽到的实例是否立即自动回收。以下任一成立返回 `false`：总开关关闭、特殊款式（`finish` 不为 0）、编号 `<= protect_serial_lte`（大于 0 时生效）、开启 `protect_heavy` 且磨损 `> 0.85`、开启 `keep_last` 且抽到前该卡持有数为 0、该稀有度档位未启用、磨损低于该档 `keep_wear_lt`（大于 0 时生效）；否则返回 `true`。 | ← [`drawCore`](#u-95a85336bf) |
| <a id="u-78058d3bf6"></a>L178–184 | 函数 | `async allocateInstanceIds(conn, count)` | 在事务内从 `pass_counters` 表 `name = 'instance'` 的行一次性预留 `count` 个全局实例号：必要时先插入初值 0，读出当前值后执行 `value = value + count`，返回本批第一个 id（旧值 + 1）。随后被自动回收的卡同样会占用号码。 | ← [`drawCore`](#u-95a85336bf) [`givePass`](#u-f345c067bd) |
| <a id="u-f2ab783971"></a>L187–190 | 函数 | `async claimSerial(conn, cardKey, serial)` | 往 `pass_stamps` 登记某款卡的一个钢印号，已经发过就返回 `false`。`takeSerial` 和 `givePass` 使用。 | ← [`takeSerial`](#u-7ac3b50a05) [`givePass`](#u-f345c067bd) |
| <a id="u-7ac3b50a05"></a>L193–200 | 函数 | `async takeSerial(conn, cardKey, finish)` | 在事务内给某款卡发一个没用过的钢印号：用 `rollSerial` 抽号，先过 `keepSerial`（不要 0，特殊含义的号多数不要），再由 `claimSerial` 登记，没成就重抽；同一范围连着 20 次没成就把范围扩大十倍。被自动回收的卡同样占号。`drawCore` 每抽一张调用一次，结果写入实例的 `serial_number`。 | → [`rollSerial`](#u-c9db70d6ee) [`keepSerial`](#u-ca5cef0180) [`claimSerial`](#u-f2ab783971)<br>← [`drawCore`](#u-95a85336bf) |
| <a id="u-446bdaa08a"></a>L202–245 | 函数 | `async runIdempotent(session, body, action, mutate)` | 带幂等保护的存档修改通用流程。要求 `body.request_id`（去首尾空白并截到 64 字符，缺失抛 400「缺少请求编号。」），以 `sha256Hex(JSON.stringify(body))` 作为请求指纹，在一个事务里读出玩家存档、查 `idempotency` 表做重放或冲突判断。未命中时执行 `mutate(conn, state)`、`applyDynamicState`，把 `{ ...extras, state: publicState(state) }`（去掉农庄存档）作为响应，同时更新 `players.state_json`（`version + 1`）并写入幂等记录；`draw` 和 `setAutoSell` 都基于它。 | → [`HttpError`](#u-3d8d4af116) [`sha256Hex`](#u-34351acb76) [`withTransaction`](#u-a1db5820a4) [`applyDynamicState`](#u-7b55c6c3a8) [`nowSec`](#u-7ef54d3d0b) [`publicState`](#u-081bed2479)<br>← [`draw`](#u-7ba9afb799) [`setAutoSell`](#u-80d1b27cfd) |
| <a id="u-4ab48a7e0f"></a>L207–244 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务回调本体：`SELECT state_json FROM players ... FOR UPDATE` 读存档（无行抛 404「玩家不存在。」）；按 `(player_id, request_id)` 查 `idempotency`，`request_hash` 不一致抛 409「请求编号与内容不一致，请刷新后重试。」，`response_json` 为空抛 409「请求正在处理，请稍后重试。」，否则直接返回已存的响应。未命中则调用 `mutate`、刷新动态字段并去掉响应里的农庄存档，`UPDATE players SET state_json = ?, version = version + 1`，再 `INSERT INTO idempotency`（`status = 'done'`，`response_json` 含完整 `state`）；`mutate` 抛错会使整个事务回滚、不留幂等记录。 |  |
| <a id="u-95a85336bf"></a>L247–353 | 函数 | `async drawCore(conn, state, body)` | 抽卡核心逻辑，在 `runIdempotent` 的事务里就地修改 `state`，并经 `conn` 写库：`allocateInstanceIds` 在 `pass_counters` 预留 `count` 个实例号，每张卡由 `takeSerial` 随机发一个同款不重复的钢印号并记进 `pass_stamps`。校验失败抛 400：`series` 须为非负整数（「卡池参数错误。」）且非 0 时须在 `state.featured` 中（「这个卡池暂未开放。」），`mode`（缺省 `single`）只能是 `single`/`many`，`many` 的 `count` 为 1~1000，余额不足（「缘元不足…」），混池累计超过 `state.mixed_max_draws`（大于 0 才限制）；单价取 `state.costs.mixed`（默认 10）或 `state.costs.series`（默认 25），总价非法抛 500，`buildPool` 也可能抛 400/500。通过后扣 `balance`、把规范化后的 `state.auto_sell_cfg` 写回，逐张 `pickFromPool` 取卡、先用 `rollFinish` 定款式，再按款式发钢印号、`rollWear` 按本次张数和款式生成磨损，并生成实例 `{ instance_id, key, rarity, serial_number, wear_float, finish, resale, protected, locked, pinned, auto_sold }`：命中自动回收则把 `resale` 加回余额且不放进 `state.instances`，否则写入 `state.instances` 和 `state.counts`；同时更新 `unlocked`、`draws`、`mixed_draws`，返回 `{ results, new_unlocked, first_reward: 0, cost }`，`results` 每项为 `{ draw_number, key, new, auto_sold, drawn }`。 | → [`HttpError`](#u-3d8d4af116) [`buildPool`](#u-915a3777a0) [`allocateInstanceIds`](#u-78058d3bf6) [`normalizeAutoSellConfig`](#u-ad88f47bc4) [`pickFromPool`](#u-b603a7901c) [`rollFinish`](#u-f04629aebd) …+4<br>← [`draw`](#u-7ba9afb799) |
| <a id="u-7ba9afb799"></a>L355–357 | 函数 | `async draw(session, body)` | 导出的抽卡入口，供 `server.js` 的 `POST /api/draw` 调用：以动作名 `'draw'` 走 `runIdempotent`，在其中执行 `drawCore`。请求体为 `{ request_id, series, mode?, count? }`，响应为 `{ results, new_unlocked, first_reward, cost, state }`。 | → [`runIdempotent`](#u-446bdaa08a) [`drawCore`](#u-95a85336bf)<br>← [`app.post('/api/draw')`](#u-70835b1872) |
| <a id="u-1d33da5114"></a>L356 | 回调 | ↳ `runIdempotent(session) callback(conn, state)` | （内联小回调） |  |
| <a id="u-f345c067bd"></a>L360–389 | 函数 | `async givePass(playerId, cardKey, serial, finish)` | 手动发一张卡：指定玩家、卡号、钢印号（0–999999，可以是 0）和特殊款式（1–4）。参数不对抛 400，玩家不存在抛 404，这个号已经发过抛 409；成功返回发出的实例。不扣缘元、不计抽数。只由 `admin.js` 的 `give-pass` 调用。 | → [`getCard`](#u-66f4179a4a) [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`claimSerial`](#u-f2ab783971) [`rollWear`](#u-a5769008ff) [`allocateInstanceIds`](#u-78058d3bf6) …+1<br>← [`try`](#u-64e9367b24) |
| <a id="u-dd19f221d9"></a>L365–388 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 在事务里读玩家存档、登记钢印号、分配实例号，生成一张全新（磨损 0）的卡放进 `instances`，更新 `counts` 和 `unlocked` 后写回；中途出错整体回滚，号不会被占。 |  |
| <a id="u-80d1b27cfd"></a>L391–400 | 函数 | `async setAutoSell(session, body)` | 导出的自动回收设置入口，供 `POST /api/set_auto_sell` 调用：以动作名 `'set_auto_sell'` 走 `runIdempotent`（同样必须带 `request_id`），把规范化后的配置写入存档的 `state.auto_sell_cfg`，响应为 `{ state }`。 | → [`runIdempotent`](#u-446bdaa08a) [`normalizeAutoSellConfig`](#u-ad88f47bc4) [`HttpError`](#u-3d8d4af116)<br>← [`app.post('/api/set_auto_sell')`](#u-ea71f12360) |
| <a id="u-e490022892"></a>L392–399 | 回调 | ↳ `runIdempotent(session) callback(conn, state)` | 取 `body.config`（没有则用整个 `body`）与现有 `state.auto_sell_cfg` 合并规范化；若总开关开启但四个品质档位都未启用，抛 `HttpError(400, '至少要启用一个自动回收品质。')`；否则赋给 `state.auto_sell_cfg` 并返回空对象（响应里没有额外字段）。 |  |
| <a id="u-b8c5a37a00"></a>L394 | 回调 | 　↳ `TIERS.some(fn) callback(tier)` | （内联小回调） |  |

### `app/errors.js` <a id="f-e9332ddcda"></a>

> 只定义并导出 `HttpError`：一个带 HTTP 状态码 `status` 的 `Error` 子类，是后端表达「可预期的业务错误」的唯一方式。`auth.js`、`draw.js`、`showcase.js`、`limits.js`、`server.js` 抛出它，`server.js` 的 `setErrorHandler` 把它转成对应状态码和 `{ error: message }` 的 JSON 响应。

- 类型 js · 7 行 · 153 字节 · blob `dc5fd63b2d` · 解析：acorn (module) · 索引单元 2
- 被引用：[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/farm-engine.js`](#f-59335ec287)、[`app/farm.js`](#f-91f4013c4d)、[`app/limits.js`](#f-5a5c51a8c6)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/release.js`](#f-39429b437c)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/welfare.js`](#f-3d3e3342a2)

**导出**：[`HttpError`](#u-3d8d4af116)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3d8d4af116"></a>L1–7 | 类 | `class HttpError extends Error` | 带 HTTP 状态码的业务错误类，继承 `Error`，实例上有 `name = 'HttpError'`、`status` 和面向玩家的中文 `message`。业务模块用它表达 400/401/404/409/412/429/500/501 等可预期错误，`server.js` 的 `setErrorHandler` 靠 `instanceof HttpError` 识别并回 `{ error: message }`；`limits.js` 还会在实例上额外挂一个 `retryAfter` 属性。 | ← [`checkPlayerHeader`](#u-16cbbbcbb3) [`requireSession`](#u-c8483a0a2f) [`createGuest`](#u-ac08392931) [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`deleteGuestAccount`](#u-e75bc83637) …+37 |
| <a id="u-0e18a6425c"></a>L2–6 | 方法 | ↳ `HttpError.constructor(status, message)` | 构造函数：`message` 交给 `Error`，把 `name` 设为 `'HttpError'`，把 `status` 存到 `this.status`。不校验 `status` 的取值范围，传什么就作为响应状态码使用。 |  |

### `app/farm-engine.js` <a id="f-59335ec287"></a>

> 农庄规则引擎（农场、牧场、鱼塘、客栈、仓库、每日庄务和好友摘菜），只做计算不碰数据库。导出 `catalog`、`createFarm`、`normalizeFarm`、`advance`、`pilfer`、`ACTIONS`、`levelOf`、`round3`、`productName`，供 `app/farm.js` 和测试使用。

- 类型 js · 540 行 · 23,125 字节 · blob `14f62c5ce0` · 解析：acorn (module) · 索引单元 115
- 被引用：[`app/farm.js`](#f-91f4013c4d)、[`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6)、[`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)
- 引用：[`app/errors.js`](#f-e9332ddcda)、[`app/util.js`](#f-232b5e880d)、[`data/farm-catalog.json`](08-data.md#f-06002241b1)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-2638da908c"></a>L10 | `node:fs` | `fs` | 外部模块 |
| <a id="u-c9b6a65a1f"></a>L11 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-d6e32bc9ae"></a>L12 | `./util.js` | `dayStringShanghai` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`catalog`](#u-04e4469f1b)、[`round3`](#u-141af1ba1c)、[`productName`](#u-1d21d3619c)、[`createFarm`](#u-9d5fd7ec40)、[`normalizeFarm`](#u-565715e86f)、[`levelOf`](#u-b29c272b6e)、[`advance`](#u-b763d5172c)、[`pilfer`](#u-3f0b33960d)、[`ACTIONS`](#u-1b97071cb7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-04e4469f1b"></a>L14 | const | `catalog` | 导出的农庄数值表：模块加载时同步读取并解析 `data/farm-catalog.json`；引擎据此计算，`farm.js` 的 `farmState` 可原样返回给前端。 |  |
| <a id="u-0e813edddc"></a>L15 | const | `{ CONFIG: C, FRIEND_RULES: FRIENDS, PRODUCTS, CROPS, ANIMALS, SPECIES, DISHES, …` | 从 `catalog` 解构出各张表，其中 `CONFIG` 简写为 `C`、`FRIEND_RULES` 简写为 `FRIENDS`。 |  |
| <a id="u-20bdb76b69"></a>L16 | const | `ISSUES` | 作物可能出现的三种问题：杂草、害虫、缺水。`plant` 从中随机抽一种。 |  |
| <a id="u-95f2a04207"></a>L18–20 | 函数 | `fail(message, status = 400)` | 抛出 `HttpError`（默认状态码 400），引擎里所有条件不满足时都用它中止动作。 | → [`HttpError`](#u-3d8d4af116)<br>← [`requireLevel`](#u-ec4a559255) [`spend`](#u-bf4d197e95) [`plotAt`](#u-c704d5bb9d) [`plant`](#u-b20a1eb5cb) [`plantAll`](#u-abc487e0f8) [`fix`](#u-25037e7587) …+23 |
| <a id="u-f34fac9efb"></a>L21 | 函数 | `find(list, id)` | 在列表中按 `id` 查找条目，找不到返回 undefined。 | ← [`sourceMs`](#u-70cecea126) [`advance`](#u-b763d5172c) [`plant`](#u-b20a1eb5cb) [`plantAll`](#u-abc487e0f8) [`reap`](#u-fbb9737ecf) [`buyAnimal`](#u-a38f8808ae) …+7 |
| <a id="u-523c4488d9"></a>L21 | 回调 | ↳ `list.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-08bd98341d"></a>L22 | 函数 | `pick(list, random)` | 用传入的 `random` 从列表中随机取一项。 | ← [`takeOrder`](#u-d2ee81c37a) [`plant`](#u-b20a1eb5cb) |
| <a id="u-141af1ba1c"></a>L23 | 函数 | `round3(value)` | 导出的数值取整工具：保留三位小数，非数字按 0 处理；库存和摘取份额用它避免浮点误差。 | ← [`addItem`](#u-fbf82b96cc) [`reap`](#u-fbb9737ecf) [`pilfer`](#u-3f0b33960d) |
| <a id="u-1d21d3619c"></a>L24 | 函数 | `productName(id)` | 按货品 id 取 `PRODUCTS` 里的中文名，查不到时返回 id 本身。 | ← [`advance`](#u-b763d5172c) [`plant`](#u-b20a1eb5cb) [`plantAll`](#u-abc487e0f8) [`fertilize`](#u-4a17ecdc9e) [`reap`](#u-fbb9737ecf) [`feedPen`](#u-568d5b7abd) …+3 |
| <a id="u-a51991343b"></a>L25 | 函数 | `dayOf(now)` | 把毫秒时间戳换成北京时间的日期字符串，用作每日数据的 `key`。 | → [`dayStringShanghai`](#u-c34320818e)<br>← [`emptyDay`](#u-24507e7f44) [`advance`](#u-b763d5172c) |
| <a id="u-a984b2f3dd"></a>L27 | 注释 | `---------- 存档 ----------` |  |  |
| <a id="u-e61c15db7b"></a>L29 | 函数 | `emptyPlot(blessingPct = 0)` | 生成一块空田；`blessingPct` 是下一茬的祈福加成百分比，`fertilized` 记这一茬施过肥没有，`visitors` 记录本茬摘过的好友。 | ← [`createFarm`](#u-9d5fd7ec40) [`plant`](#u-b20a1eb5cb) [`reap`](#u-fbb9737ecf) [`expand`](#u-11e927b549) |
| <a id="u-4c1fd43cae"></a>L30 | 函数 | `emptyPen(id)` | 生成一个空畜栏（`state` 为 empty、洁净度 100）。 | ← [`createFarm`](#u-9d5fd7ec40) [`releasePen`](#u-4c57d7f362) |
| <a id="u-37060d8c7f"></a>L31 | 函数 | `emptyPond(id)` | 生成一口空鱼塘（`state` 为 empty、水质 90、未撒食）。 | ← [`createFarm`](#u-9d5fd7ec40) [`stockPond`](#u-acf640c870) [`net`](#u-abb088c215) |
| <a id="u-24507e7f44"></a>L32 | 函数 | `emptyDay(now)` | 生成当天的计数记录：日期 `key`、四类庄务次数和 `claimed` 是否已领奖。 | → [`dayOf`](#u-a51991343b)<br>← [`createFarm`](#u-9d5fd7ec40) [`advance`](#u-b763d5172c) |
| <a id="u-8358c96c82"></a>L33–35 | 函数 | `makeOrder(slot, customerId, dishId, now, patienceMs)` | 生成一位等候中的客人订单：客位、顾客、菜品、到达时间和耐心截止时间 `patienceEnd`，其余字段清零。 | ← [`initialOrders`](#u-0983679418) [`takeOrder`](#u-d2ee81c37a) |
| <a id="u-0983679418"></a>L36 | 函数 | `initialOrders(now)` | 按 `INITIAL_ORDERS` 生成新农庄开张时的几位客人，耐心时长用各自配置的值。 | → [`makeOrder`](#u-8358c96c82)<br>← [`createFarm`](#u-9d5fd7ec40) |
| <a id="u-b330c51f86"></a>L36 | 回调 | ↳ `INITIAL_ORDERS.map(fn) callback(order)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9d5fd7ec40"></a>L38–55 | 函数 | `createFarm(now)` | 新建一座版本 1 的农庄存档：经验与口碑清零，初始田块、库存、畜栏、鱼塘、当日记录、客人订单和空收件箱。 | → [`emptyPlot`](#u-e61c15db7b) [`emptyPen`](#u-4c1fd43cae) [`emptyPond`](#u-37060d8c7f) [`emptyDay`](#u-24507e7f44) [`initialOrders`](#u-0983679418)<br>← [`normalizeFarm`](#u-565715e86f) |
| <a id="u-944f448321"></a>L46 | 回调 | ↳ `Array.from({ length: C.initialPlots }) callback()` | （内联小回调） |  |
| <a id="u-179325116b"></a>L48 | 回调 | ↳ `Array.from({ length: C.penCount }) callback(_, i)` | （内联小回调） |  |
| <a id="u-0f72fbbd3a"></a>L49 | 回调 | ↳ `Array.from({ length: C.pondCount }) callback(_, i)` | （内联小回调） |  |
| <a id="u-565715e86f"></a>L58–80 | 函数 | `normalizeFarm(raw, now)` | 读档时补齐旧存档缺的字段：没有 `version: 1` 就整座新开；否则原地修改 `raw`，删掉不再用的 `yuan` 和 `daily.net`，数值字段转为数字，补足并截断田块、畜栏、鱼塘，客位数量不对则重置订单，收件箱截到上限。 | → [`createFarm`](#u-9d5fd7ec40)<br>← [`load`](#u-2b416e7a57) |
| <a id="u-25478eed88"></a>L82 | 注释 | `---------- 等级 ----------` |  |  |
| <a id="u-b29c272b6e"></a>L84–90 | 函数 | `levelOf(xp, steps)` | 按经验门槛表 `steps` 算等级（从 1 起），取经验达到的最后一档。 | ← [`ratingOf`](#u-f035421dc1) [`requireLevel`](#u-ec4a559255) [`sourceMs`](#u-70cecea126) |
| <a id="u-f1bdeac665"></a>L86–88 | 回调 | ↳ `steps.forEach(fn) callback(need, index)` | 遍历经验门槛，`xp` 达标就把等级记为该档序号加一。 |  |
| <a id="u-f035421dc1"></a>L91 | 函数 | `ratingOf(rep)` | 按口碑 `rep` 对照 `RATINGS` 门槛，返回从 0 开始的客栈评级序号，用于上菜收入加成。 | → [`levelOf`](#u-b29c272b6e)<br>← [`serveOrder`](#u-a640755a47) |
| <a id="u-9e7989db38"></a>L91 | 回调 | ↳ `RATINGS.map(fn) callback(rating)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ec4a559255"></a>L92–94 | 函数 | `requireLevel(xp, steps, level, place, what)` | 等级门槛检查：按经验算出的等级不足 `level` 时抛错，提示某处达到几级才能做某事。 | → [`levelOf`](#u-b29c272b6e) [`fail`](#u-95f2a04207)<br>← [`plant`](#u-b20a1eb5cb) [`buyAnimal`](#u-a38f8808ae) [`stockPond`](#u-acf640c870) |
| <a id="u-cedcfdd1c9"></a>L96 | 注释 | `---------- 缘元 ----------` |  |  |
| <a id="u-bf4d197e95"></a>L98–101 | 函数 | `spend(game, cost, message)` | 扣缘元：钱包不足时以 `message` 抛错，否则从钱包扣除。 | → [`fail`](#u-95f2a04207)<br>← [`plant`](#u-b20a1eb5cb) [`fertilize`](#u-4a17ecdc9e) [`expand`](#u-11e927b549) [`buyAnimal`](#u-a38f8808ae) [`stockPond`](#u-acf640c870) [`feedPond`](#u-14522f4418) …+2 |
| <a id="u-fbf82b96cc"></a>L103–105 | 函数 | `addItem(farm, id, count)` | 增减仓库里某货品的数量（`count` 可为负），结果用 `round3` 取整。 | → [`round3`](#u-141af1ba1c)<br>← [`reap`](#u-fbb9737ecf) [`feedPen`](#u-568d5b7abd) [`gather`](#u-246c05ad72) [`net`](#u-abb088c215) [`serveOrder`](#u-a640755a47) [`sellProduct`](#u-d6dcf48c1b) …+1 |
| <a id="u-c5c038d027"></a>L106 | 函数 | `stockOf(farm, id)` | 读某货品的库存数量，缺省为 0。 | ← [`sourceMs`](#u-70cecea126) [`prepMs`](#u-00a864bb63) [`feedPen`](#u-568d5b7abd) [`serveOrder`](#u-a640755a47) [`sellProduct`](#u-d6dcf48c1b) |
| <a id="u-5eafcb21da"></a>L108 | 注释 | `---------- 客人点菜 ----------` |  |  |
| <a id="u-70cecea126"></a>L111–121 | 函数 | `sourceMs(farm, id)` | 估算备齐一样食材要多少毫秒：作物看农场等级，畜产要求栏里已有这种牲口（玉米不够时加上种玉米的时间），水产看鱼塘等级；现有条件弄不到时返回 `Infinity`。 | → [`find`](#u-f34fac9efb) [`levelOf`](#u-b29c272b6e) [`stockOf`](#u-c5c038d027)<br>← [`prepMs`](#u-00a864bb63) |
| <a id="u-b055d30f46"></a>L114 | 回调 | ↳ `ANIMALS.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-75a2341700"></a>L116 | 回调 | ↳ `farm.pens.some(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-c664456ffd"></a>L120 | 回调 | ↳ `SPECIES.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-46ee8037f4"></a>L120 | 回调 | ↳ `SPECIES.filter((item) => item.yield[id] && item.level <= le…(item)` | （内联小回调） |  |
| <a id="u-00a864bb63"></a>L124 | 函数 | `prepMs(farm, dish)` | 一道菜还要备多久：仓库数量够的食材算 0，其余取 `sourceMs` 里最慢的一样。 | → [`stockOf`](#u-c5c038d027) [`sourceMs`](#u-70cecea126)<br>← [`takeOrder`](#u-d2ee81c37a) |
| <a id="u-63dea84912"></a>L124 | 回调 | ↳ `Object.entries(dish.need).map(fn) callback([id, count])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d2ee81c37a"></a>L127–136 | 函数 | `takeOrder(farm, slot, now, random)` | 给一个客位安排新客人：客人尽量不与在座的重复，只从 `prepMs` 有限的菜里点，优先和邻座不同的菜，仓库现成的菜权重是三倍；耐心取 `patienceMs` 与备菜时间加 `patienceSpareMs` 的较大值。 | → [`prepMs`](#u-00a864bb63) [`pick`](#u-08bd98341d) [`makeOrder`](#u-8358c96c82)<br>← [`advance`](#u-b763d5172c) |
| <a id="u-b27f86a107"></a>L128 | 回调 | ↳ `farm.orders.filter(fn) callback(other, i)` | （内联小回调） |  |
| <a id="u-76ef2aa1ae"></a>L129 | 回调 | ↳ `CUSTOMERS.filter(fn) callback(customer)` | （内联小回调） |  |
| <a id="u-76ada0961f"></a>L129 | 回调 | 　↳ `seated.some(fn) callback(order)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1400d3e32c"></a>L130 | 回调 | ↳ `DISHES.map(fn) callback(dish)` | （内联小回调） |  |
| <a id="u-c16e3e8994"></a>L130 | 回调 | ↳ `DISHES.map((dish) => ({ id: dish.id, prep: prepMs(farm, dis…(dish)` | （内联小回调） |  |
| <a id="u-791e92ee1b"></a>L131 | 回调 | ↳ `doable.filter(fn) callback(dish)` | （内联小回调） |  |
| <a id="u-3fe1ee701a"></a>L131 | 回调 | 　↳ `seated.some(fn) callback(order)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2bea48bc5e"></a>L132 | 回调 | ↳ `(fresh.length ? fresh : doable).flatMap(fn) callback(dish)` | （内联小回调） |  |
| <a id="u-24ee194069"></a>L138 | 注释 | `---------- 时间 ----------` |  |  |
| <a id="u-b763d5172c"></a>L141–180 | 函数 | `advance(game)` | 把农庄惰性推进到 `game.now`：跨日重置计数，让到点的作物出问题、畜产和鱼成熟、水质下降、客人离席与换新客；直接改 `farm`，返回事件列表 `[{ type, text }]`。 | → [`dayOf`](#u-a51991343b) [`emptyDay`](#u-24507e7f44) [`productName`](#u-1d21d3619c) [`find`](#u-f34fac9efb) [`takeOrder`](#u-d2ee81c37a)<br>← [`load`](#u-2b416e7a57) |
| <a id="u-ea48c482d8"></a>L146–151 | 回调 | ↳ `farm.plots.forEach(fn) callback(plot, index)` | 到了 `issueAt` 的田把待发问题转为当前问题，停长时间记为问题出现时刻而非当前时刻，并记一条事件。 |  |
| <a id="u-a34cc3f72d"></a>L152–156 | 回调 | ↳ `farm.pens.forEach(fn) callback(pen, index)` | 生产中且到点的畜栏改为可收取，并记一条畜产事件。 |  |
| <a id="u-872b90bb26"></a>L157–167 | 回调 | ↳ `farm.ponds.forEach(fn) callback(pond, index)` | 有鱼的塘按经过的 `waterTickMs` 段数降水质（最低 35）；生长到点的改为可起网并记事件。 |  |
| <a id="u-635ec3d7e6"></a>L168–177 | 回调 | ↳ `farm.orders.forEach(fn) callback(order, slot)` | 处理每个客位：等候超时或吃完的客人转为离席（超时未过久才发“先走了”事件），过了 `nextAt` 后由 `takeOrder` 换一位新客人和他点的菜。 |  |
| <a id="u-699527aa20"></a>L182 | 注释 | `---------- 农场 ----------` |  |  |
| <a id="u-c704d5bb9d"></a>L184–188 | 函数 | `plotAt(farm, index)` | 取指定田块，没有作物时抛错。 | → [`fail`](#u-95f2a04207)<br>← [`fertilize`](#u-4a17ecdc9e) [`harvest`](#u-32cafcf19a) |
| <a id="u-b20a1eb5cb"></a>L190–206 | 函数 | `plant(game, { index, seed })` | 在空田播种：检查种子和农场等级，扣种子钱、加 2 经验，按生长时间设成熟时刻，并以 `issueChance` 概率预定一个在生长 35%–75% 处出现的问题；保留该田的祈福加成。 | → [`find`](#u-f34fac9efb) [`fail`](#u-95f2a04207) [`requireLevel`](#u-ec4a559255) [`productName`](#u-1d21d3619c) [`spend`](#u-bf4d197e95) [`emptyPlot`](#u-e61c15db7b) …+1<br>← [`plantAll`](#u-abc487e0f8) |
| <a id="u-abc487e0f8"></a>L209–217 | 函数 | `plantAll(game, { seed })` | 一键播种：把空田种上同一种作物，钱不够时能种几块种几块（至少尝试 1 块，买不起则由 `plant` 报错），逐块调用 `plant`。 | → [`find`](#u-f34fac9efb) [`fail`](#u-95f2a04207) [`plant`](#u-b20a1eb5cb) [`productName`](#u-1d21d3619c) |
| <a id="u-c910e036f9"></a>L211 | 回调 | ↳ `game.farm.plots.flatMap(fn) callback(plot, index)` | （内联小回调） |  |
| <a id="u-b91345f378"></a>L219–224 | 函数 | `care(game, plot)` | 照料一块出问题的田：成熟时间顺延停长的时长，清除问题，加 2 农场经验和 1 缘元。 | ← [`fix`](#u-25037e7587) [`careAll`](#u-1477689cc7) |
| <a id="u-25037e7587"></a>L226–232 | 函数 | `fix(game, { index })` | 动作 `fix`：照料指定田块的问题，没有问题时抛错。 | → [`fail`](#u-95f2a04207) [`care`](#u-b91345f378) |
| <a id="u-1477689cc7"></a>L234–239 | 函数 | `careAll(game)` | 动作 `care_all`：对所有有问题的田逐一调用 `care`，一块都没有时抛错。 | → [`fail`](#u-95f2a04207) [`care`](#u-b91345f378) |
| <a id="u-4232a3fbf5"></a>L235 | 回调 | ↳ `game.farm.plots.filter(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-d81c28db9f"></a>L237 | 回调 | ↳ `plots.forEach(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-4a17ecdc9e"></a>L242–250 | 函数 | `fertilize(game, { index })` | 动作 `fertilize`：花 `fertilizerCost` 让剩下的生长时间减半，并取消尚未出现的问题；每茬只能一次，有问题未处理或已成熟时拒绝。不能立刻成熟，否则可以不等时间反复刷钱。 | → [`plotAt`](#u-c704d5bb9d) [`fail`](#u-95f2a04207) [`spend`](#u-bf4d197e95) [`productName`](#u-1d21d3619c) |
| <a id="u-4ea22e5914"></a>L252 | 函数 | `sumPct(visitors)` | 累加一块田各访客摘走的百分比。 | ← [`reap`](#u-fbb9737ecf) |
| <a id="u-2c59412e19"></a>L252 | 回调 | ↳ `visitors.reduce(fn) callback(sum, visitor)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fbb9737ecf"></a>L255–267 | 函数 | `reap(game, index)` | 收一块田：产量受变异（概率翻倍）、祈福加成和被摘比例影响，入库并加经验与庄务计数；田地重置，被摘比例转为下一茬祈福。返回是否变异、被摘与祈福百分比及收成文字。 | → [`find`](#u-f34fac9efb) [`sumPct`](#u-4ea22e5914) [`round3`](#u-141af1ba1c) [`addItem`](#u-fbf82b96cc) [`emptyPlot`](#u-e61c15db7b) [`productName`](#u-1d21d3619c)<br>← [`harvest`](#u-32cafcf19a) [`harvestAll`](#u-cf41ae5414) |
| <a id="u-32cafcf19a"></a>L269–276 | 函数 | `harvest(game, { index })` | 动作 `harvest`：收一块成熟且无问题的田，返回的提示附带变异、祈福加成和被摘说明。 | → [`plotAt`](#u-c704d5bb9d) [`fail`](#u-95f2a04207) [`reap`](#u-fbb9737ecf) |
| <a id="u-cf41ae5414"></a>L278–285 | 函数 | `harvestAll(game)` | 动作 `harvest_all`：收掉所有成熟且无问题的田，一块都没有时抛错。 | → [`reap`](#u-fbb9737ecf) [`fail`](#u-95f2a04207) |
| <a id="u-4b65bae897"></a>L280–282 | 回调 | ↳ `game.farm.plots.forEach(fn) callback(plot, index)` | 对成熟且无问题的田调用 `reap`，收集收成文字。 |  |
| <a id="u-11e927b549"></a>L287–294 | 函数 | `expand(game)` | 动作 `expand`：按 `plotPrices` 花钱开一块新田，达到 `maxPlots` 后拒绝。 | → [`fail`](#u-95f2a04207) [`spend`](#u-bf4d197e95) [`emptyPlot`](#u-e61c15db7b) |
| <a id="u-ff0a077c25"></a>L296 | 注释 | `---------- 牧场 ----------` |  |  |
| <a id="u-ab9b7fccfe"></a>L298–302 | 函数 | `penAt(farm, index)` | 取指定畜栏，没有动物时抛错。 | → [`fail`](#u-95f2a04207)<br>← [`releasePen`](#u-4c57d7f362) [`feedPen`](#u-568d5b7abd) [`collectPen`](#u-176c63b004) [`cleanPen`](#u-670f299399) |
| <a id="u-a38f8808ae"></a>L305–317 | 函数 | `buyAnimal(game, { index, animal: id })` | 动作 `buy_animal`：检查牧场等级和缘元，买幼崽放进 `index` 指定的空栏（没指定就放第一个空栏，指定的已有动物则报错），状态为待喂食。 | → [`find`](#u-f34fac9efb) [`fail`](#u-95f2a04207) [`requireLevel`](#u-ec4a559255) [`spend`](#u-bf4d197e95) |
| <a id="u-7b949341f5"></a>L312 | 回调 | ↳ `farm.pens.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-4c57d7f362"></a>L320–325 | 函数 | `releasePen(game, { index })` | 动作 `release_pen`：放走一栏的动物，任何状态都可以，不退钱也不给产物，畜栏恢复成 `emptyPen` 的样子。 | → [`penAt`](#u-ab9b7fccfe) [`find`](#u-f34fac9efb) [`emptyPen`](#u-4c1fd43cae) |
| <a id="u-568d5b7abd"></a>L327–336 | 函数 | `feedPen(game, { index })` | 动作 `feed_pen`：给待喂食的畜栏消耗玉米，开始按该动物的 `cycleMs` 生产。 | → [`penAt`](#u-ab9b7fccfe) [`fail`](#u-95f2a04207) [`find`](#u-f34fac9efb) [`stockOf`](#u-c5c038d027) [`addItem`](#u-fbf82b96cc) [`productName`](#u-1d21d3619c) |
| <a id="u-246c05ad72"></a>L338–348 | 函数 | `gather(game, pen)` | 收取一栏畜产：洁净度低于 60 时少收 1 份（至少 1 份）；入库、加牧场经验与庄务计数，栏回到待喂食并减 8 点洁净度。返回收成文字。 | → [`find`](#u-f34fac9efb) [`addItem`](#u-fbf82b96cc) [`productName`](#u-1d21d3619c)<br>← [`collectPen`](#u-176c63b004) [`collectAllPens`](#u-068217e616) |
| <a id="u-176c63b004"></a>L350–354 | 函数 | `collectPen(game, { index })` | 动作 `collect_pen`：收取一个可收取的畜栏。 | → [`penAt`](#u-ab9b7fccfe) [`fail`](#u-95f2a04207) [`gather`](#u-246c05ad72) |
| <a id="u-068217e616"></a>L356–360 | 函数 | `collectAllPens(game)` | 动作 `collect_all_pens`：收取全部可收取的畜栏，没有时抛错。 | → [`fail`](#u-95f2a04207) [`gather`](#u-246c05ad72) |
| <a id="u-bb859cfc8e"></a>L357 | 回调 | ↳ `game.farm.pens.filter(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-17f52963ca"></a>L359 | 回调 | ↳ `ready.map(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-670f299399"></a>L362–367 | 函数 | `cleanPen(game, { index })` | 动作 `clean_pen`：把指定畜栏洁净度恢复到 100，已经干净时抛错。 | → [`penAt`](#u-ab9b7fccfe) [`fail`](#u-95f2a04207) |
| <a id="u-81aaaad58c"></a>L369–374 | 函数 | `cleanAllPens(game)` | 动作 `clean_all_pens`：清扫所有有动物且洁净度不满的畜栏。 | → [`fail`](#u-95f2a04207) |
| <a id="u-e66aef087c"></a>L370 | 回调 | ↳ `game.farm.pens.filter(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-ad335c56ba"></a>L376 | 注释 | `---------- 鱼塘 ----------` |  |  |
| <a id="u-dc1bada822"></a>L378–382 | 函数 | `pondAt(farm, index)` | 取指定鱼塘，塘里没鱼时抛错。 | → [`fail`](#u-95f2a04207)<br>← [`feedPond`](#u-14522f4418) [`oxygenatePond`](#u-f353439469) [`harvestPond`](#u-023234520d) |
| <a id="u-acf640c870"></a>L384–395 | 函数 | `stockPond(game, { index, species: id })` | 动作 `stock_pond`：检查空塘、鱼苗和鱼塘等级，扣鱼苗钱后投放，记录成熟、投放和水质计时起点。 | → [`find`](#u-f34fac9efb) [`fail`](#u-95f2a04207) [`requireLevel`](#u-ec4a559255) [`spend`](#u-bf4d197e95) [`emptyPond`](#u-37060d8c7f) |
| <a id="u-14522f4418"></a>L397–405 | 函数 | `feedPond(game, { index })` | 动作 `feed_pond`：生长中的塘每轮可撒食一次，花 `feedPondCost`，剩余生长时间缩为原来的 72%。 | → [`pondAt`](#u-dc1bada822) [`fail`](#u-95f2a04207) [`spend`](#u-bf4d197e95) |
| <a id="u-f353439469"></a>L407–413 | 函数 | `oxygenatePond(game, { index })` | 动作 `oxygenate_pond`：花 `oxygenCost` 让水质加 25（最高 100），水质达 96 时拒绝。 | → [`pondAt`](#u-dc1bada822) [`fail`](#u-95f2a04207) [`spend`](#u-bf4d197e95) |
| <a id="u-abb088c215"></a>L415–429 | 函数 | `net(game, index)` | 起网一口塘：按鱼种产出入库（水质只影响鳞肉数量：低于 60 少一份，90 及以上多一份），加鱼塘经验与庄务计数并清空鱼塘，返回收成文字。 | → [`find`](#u-f34fac9efb) [`addItem`](#u-fbf82b96cc) [`productName`](#u-1d21d3619c) [`emptyPond`](#u-37060d8c7f)<br>← [`harvestPond`](#u-023234520d) [`harvestAllPonds`](#u-6da9924a22) |
| <a id="u-f456bc0e0f"></a>L419–424 | 回调 | ↳ `Object.entries(species.yield).map(fn) callback([id, base])` | 逐项处理鱼种产物：按水质调整鳞肉数量，入库并拼出“名称 ×数量”。 |  |
| <a id="u-023234520d"></a>L431–434 | 函数 | `harvestPond(game, { index })` | 动作 `harvest_pond`：对已长成的鱼塘起网。 | → [`pondAt`](#u-dc1bada822) [`fail`](#u-95f2a04207) [`net`](#u-abb088c215) |
| <a id="u-6da9924a22"></a>L436–440 | 函数 | `harvestAllPonds(game)` | 动作 `harvest_all_ponds`：对所有可起网的鱼塘调用 `net`，没有时抛错。 | → [`fail`](#u-95f2a04207) [`net`](#u-abb088c215) |
| <a id="u-d9a17b8a3b"></a>L437 | 回调 | ↳ `game.farm.ponds.flatMap(fn) callback(pond, index)` | （内联小回调） |  |
| <a id="u-c11f0620dd"></a>L439 | 回调 | ↳ `ready.map(fn) callback(index)` | （内联小回调） |  |
| <a id="u-4213390f18"></a>L442 | 注释 | `---------- 客栈与仓库 ----------` |  |  |
| <a id="u-5c69815bf6"></a>L444 | 函数 | `directCost(dish)` | 食材不齐时临时采买的价格：菜价的 1.2 倍取整后再乘 2。 | ← [`serveOrder`](#u-a640755a47) |
| <a id="u-a640755a47"></a>L447–466 | 函数 | `serveOrder(game, { index })` | 动作 `serve_order`：给等候的客人上菜。食材齐则扣库存，否则按 `directCost` 花钱采买（收入打 0.55 折、口碑较少）；收入含随机小费和评级加成，客人转为用餐中。 | → [`fail`](#u-95f2a04207) [`find`](#u-f34fac9efb) [`stockOf`](#u-c5c038d027) [`spend`](#u-bf4d197e95) [`directCost`](#u-5c69815bf6) [`addItem`](#u-fbf82b96cc) …+1 |
| <a id="u-767d17cebb"></a>L453 | 回调 | ↳ `need.some(fn) callback([id, count])` | （内联小回调） |  |
| <a id="u-9ec04531fd"></a>L455 | 回调 | ↳ `need.forEach(fn) callback([id, count])` | （内联小回调） |  |
| <a id="u-9b61ede74f"></a>L469–474 | 函数 | `dismissOrder(game, { index })` | 动作 `dismiss_order`：婉拒正在等菜的客人，客位转为离席，`nextGuestMs` 后换下一位，不扣任何东西；不在等菜时报错。 | → [`fail`](#u-95f2a04207) |
| <a id="u-d6dcf48c1b"></a>L476–485 | 函数 | `sellProduct(game, { product: id, all, count })` | 动作 `sell_product`：按整份出售货品，`all` 为真卖全部，否则卖 `count` 份（至少 1、至多现有整份数），数量没有每日限制。 | → [`stockOf`](#u-c5c038d027) [`fail`](#u-95f2a04207) [`addItem`](#u-fbf82b96cc) |
| <a id="u-c0a11c3633"></a>L488–495 | 函数 | `claimDaily(game)` | 动作 `claim_daily`：当天庄务全部达标后发一次性 `dailyReward`，直接进钱包。 | → [`fail`](#u-95f2a04207) |
| <a id="u-58135e448d"></a>L491 | 回调 | ↳ `TASKS.some(fn) callback(task)` | （内联小回调） |  |
| <a id="u-8f2b3a3439"></a>L497 | 注释 | `---------- 串门 ----------` |  |  |
| <a id="u-3f0b33960d"></a>L500–513 | 函数 | `pilfer(host, guest, index, visitor, now, random)` | 好友摘菜：要求作物成熟、无问题、本茬未摘过且访客未满 `maxVisitors`；随机取 `stealMinPct`–`stealMaxPct` 百分比的基础产量加到访客仓库，记录访客，返回 `{ crop, pct, amount }`。 | → [`fail`](#u-95f2a04207) [`find`](#u-f34fac9efb) [`round3`](#u-141af1ba1c) [`addItem`](#u-fbf82b96cc)<br>← [`stealCrop`](#u-81cdd10977) |
| <a id="u-97d3ad0cbc"></a>L505 | 回调 | ↳ `plot.visitors.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-1b97071cb7"></a>L515–540 | const | `ACTIONS` 键：`plant` `plant_all` `fix` `fertilize` `harvest` `care_all` `harvest_all` `expand` `buy_animal` `release_pen` `feed_pen` `collect_pen` … | 动作名到处理函数的对照表；`farmAction` 按请求里的 `action` 查它分发。 |  |

### `app/farm.js` <a id="f-91f4013c4d"></a>

> 农庄的数据库存取和好友串门：在事务里读写 `players.state_json` 的 `farm` 字段和 `follows` 表。导出 `farmState`、`farmAction`、`farmSocial`、`setFollow`、`visitFarm`、`stealCrop`、`readInbox`，由 `app/server.js` 挂到 `/api/farm/*`。

- 类型 js · 184 行 · 8,104 字节 · blob `77beaa0c3f` · 解析：acorn (module) · 索引单元 39
- 被引用：[`app/server.js`](#f-75230ab44c)、[`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/farm-engine.js`](#f-59335ec287)、[`app/profile.js`](#f-cac0d9f37d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-6795c7f7e9"></a>L7 | `node:crypto` | `crypto` | 外部模块 |
| <a id="u-764b85e400"></a>L8 | `./db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-b700326e03"></a>L9 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-9e25a7f8c8"></a>L10 | `./profile.js` | `ownerLabel, profileColumns, profileOf` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-c4644bdd22"></a>L11 | `./farm-engine.js` | `ACTIONS, advance, catalog, normalizeFarm, pilfer, productName` | [`app/farm-engine.js`](#f-59335ec287) |

**导出**：[`farmState`](#u-0901e649e4)、[`farmAction`](#u-7e13889b5c)、[`farmSocial`](#u-2a1758f20c)、[`setFollow`](#u-87dad0502b)、[`visitFarm`](#u-fb215dc4c5)、[`stealCrop`](#u-81cdd10977)、[`readInbox`](#u-60c83c0335)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-02e2bed68f"></a>L13 | const | `{ FRIEND_RULES: FRIENDS }` | 从数值表取好友规则 `FRIEND_RULES`，这里用到收件箱上限。 |  |
| <a id="u-864dae697c"></a>L14 | const | `LIST_MAX` | 常量 200：最多关注的农庄数，也是 `socialOf` 里“关注我但未回关”列表的查询上限。 |  |
| <a id="u-2b416e7a57"></a>L17–25 | 函数 | `async load(conn, playerId, now)` | 读出玩家 `state_json`（不存在抛 404），规整农庄并推进到 `now`，返回含 `state`、显示名 `label`、头像编号 `avatar`、`farm`、`wallet`、`events` 等的 game 对象；本身不写库。 | → [`HttpError`](#u-3d8d4af116) [`profileOf`](#u-68fed1d0e2) [`ownerLabel`](#u-3b320a2c77) [`normalizeFarm`](#u-565715e86f) [`advance`](#u-b763d5172c)<br>← [`farmState`](#u-0901e649e4) [`farmAction`](#u-7e13889b5c) [`farmSocial`](#u-2a1758f20c) [`setFollow`](#u-87dad0502b) [`visitFarm`](#u-fb215dc4c5) [`stealCrop`](#u-81cdd10977) …+1 |
| <a id="u-1e6d6a13da"></a>L27–34 | 函数 | `async save(conn, game)` | 把 `farm` 和钱包余额写回 `state_json`，同时递增 `version`、更新 `updated_at`。 | ← [`farmState`](#u-0901e649e4) [`farmAction`](#u-7e13889b5c) [`stealCrop`](#u-81cdd10977) [`readInbox`](#u-60c83c0335) |
| <a id="u-5b992dfbf1"></a>L37 | 函数 | `indexOf(body)` | 取请求里的格子序号，不是整数时返回 -1，使其对应不到任何格子。 | ← [`farmAction`](#u-7e13889b5c) [`stealCrop`](#u-81cdd10977) |
| <a id="u-d0d52648ef"></a>L38 | 函数 | `unreadOf(farm)` | 统计收件箱里未读来信数。 | ← [`payload`](#u-614a8c92f6) [`socialOf`](#u-9269ff3cc5) |
| <a id="u-ff08876793"></a>L38 | 回调 | ↳ `farm.inbox.filter(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-614a8c92f6"></a>L40–51 | 函数 | `payload(game)` | 拼农庄接口的响应：编号、显示名、头像、服务器时间、余额、未读数、不含收件箱的 `farm` 和事件。 | → [`unreadOf`](#u-d0d52648ef)<br>← [`farmState`](#u-0901e649e4) [`farmAction`](#u-7e13889b5c) [`stealCrop`](#u-81cdd10977) |
| <a id="u-0901e649e4"></a>L54–60 | 函数 | `async farmState(session, body, now = Date.now())` | 接口 `/api/farm/state`：读取并推进当前玩家农庄后保存；`body.catalog` 为真时附带数值表。 | → [`withTransaction`](#u-a1db5820a4) [`load`](#u-2b416e7a57) [`save`](#u-1e6d6a13da) [`payload`](#u-614a8c92f6) |
| <a id="u-a5de8f88e6"></a>L55–59 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内载入、保存农庄并返回响应。 |  |
| <a id="u-7e13889b5c"></a>L62–71 | 函数 | `async farmAction(session, body, now = Date.now())` | 接口 `/api/farm/action`：`body.action` 不是 `ACTIONS` 自有键时抛 400；序号经 `indexOf` 清洗后在事务里执行动作并保存，返回提示和最新农庄。 | → [`indexOf`](#u-5b992dfbf1) [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`load`](#u-2b416e7a57) [`save`](#u-1e6d6a13da) [`payload`](#u-614a8c92f6) |
| <a id="u-fdb6df249b"></a>L65–70 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内载入农庄、执行对应动作、保存并返回结果；动作抛错则不会保存。 |  |
| <a id="u-343bc5c08a"></a>L73 | 注释 | `---------- 好友 ----------` |  |  |
| <a id="u-c8b279339f"></a>L75–80 | 函数 | `targetOf(session, body)` | 从 `body.player` 取目标农庄号（去空格、转大写）；为空或是自己时抛 400。 | → [`HttpError`](#u-3d8d4af116)<br>← [`setFollow`](#u-87dad0502b) [`visitFarm`](#u-fb215dc4c5) [`stealCrop`](#u-81cdd10977) |
| <a id="u-797adfc13d"></a>L82–88 | 函数 | `async requireMutual(conn, me, other)` | 检查两人在 `follows` 表里互相关注，否则抛 403。 | → [`HttpError`](#u-3d8d4af116)<br>← [`visitFarm`](#u-fb215dc4c5) [`stealCrop`](#u-81cdd10977) |
| <a id="u-9269ff3cc5"></a>L90–111 | 函数 | `async socialOf(conn, game)` | 组装好友数据：已互关的 `friends`、等对方回关的 `waiting`、关注我但我未关注的 `followers`（最多 200），以及收件箱和未读数。 | → [`profileColumns`](#u-da4d0cddf4) [`named`](#u-cdea34ddff) [`unreadOf`](#u-d0d52648ef)<br>← [`farmSocial`](#u-2a1758f20c) [`setFollow`](#u-87dad0502b) |
| <a id="u-cdea34ddff"></a>L102 | 函数 | ↳ `named(rows)` | 把查询行映射成 `{ id, label, avatar }` 列表，有昵称用昵称。 | → [`ownerLabel`](#u-3b320a2c77)<br>← [`socialOf`](#u-9269ff3cc5) |
| <a id="u-19af186fd5"></a>L102 | 回调 | 　↳ `rows.map(fn) callback({ id, nickname, avatar })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9cdc4c08c3"></a>L105 | 回调 | ↳ `following.filter(fn) callback(row)` | （内联小回调） |  |
| <a id="u-3de3714e5c"></a>L106 | 回调 | ↳ `following.filter(fn) callback(row)` | （内联小回调） |  |
| <a id="u-2a1758f20c"></a>L113–115 | 函数 | `async farmSocial(session, now = Date.now())` | 好友页接口：返回当前玩家的好友、待回关、关注者列表和收件箱，不保存农庄推进结果。 | → [`withTransaction`](#u-a1db5820a4) [`socialOf`](#u-9269ff3cc5) [`load`](#u-2b416e7a57)<br>← [`app.post('/api/farm/social')`](#u-3a287e961a) |
| <a id="u-7d25d73708"></a>L114 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | （内联小回调） |  |
| <a id="u-87dad0502b"></a>L117–132 | 函数 | `async setFollow(session, body, now = Date.now())` | 关注接口：`body.follow` 为真时关注（目标须存在，除目标外最多已关注 200 座，重复关注不受上限影响），否则取消关注；返回提示和最新好友数据。 | → [`targetOf`](#u-c8b279339f) [`withTransaction`](#u-a1db5820a4) [`load`](#u-2b416e7a57) [`HttpError`](#u-3d8d4af116) [`socialOf`](#u-9269ff3cc5) |
| <a id="u-e94e3c8d1e"></a>L119–131 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内增删 `follows` 记录，再读出好友数据，按是否已互关选择提示语。 |  |
| <a id="u-6fc41a5619"></a>L129 | 回调 | 　↳ `social.friends.some(fn) callback(friend)` | （内联小回调） |  |
| <a id="u-06774900ad"></a>L135–149 | 函数 | `visitView(game, viewer)` | 生成给来访者看的农庄视图：显示名、头像编号、农场经验、客栈口碑和各田作物状态、访客数、`viewer` 是否已摘过；不含库存、缘元和收件箱。 | ← [`visitFarm`](#u-fb215dc4c5) [`stealCrop`](#u-81cdd10977) |
| <a id="u-41393dfcab"></a>L143–147 | 回调 | ↳ `game.farm.plots.map(fn) callback({ crop, plantedAt, readyAt, issue, stoppedAt, visitors })` | 把每块田精简为公开字段，访客名单换成人数和“我是否摘过”。 |  |
| <a id="u-194b28f309"></a>L146 | 回调 | 　↳ `visitors.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-fb215dc4c5"></a>L151–157 | 函数 | `async visitFarm(session, body, now = Date.now())` | 接口 `/api/farm/visit`：互关才能查看好友农庄，返回 `visitView`，不写库。 | → [`targetOf`](#u-c8b279339f) [`withTransaction`](#u-a1db5820a4) [`requireMutual`](#u-797adfc13d) [`visitView`](#u-06774900ad) [`load`](#u-2b416e7a57) |
| <a id="u-9f5e1c21fe"></a>L153–156 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内校验互关，载入目标农庄并返回访客视图。 |  |
| <a id="u-81cdd10977"></a>L160–175 | 函数 | `async stealCrop(session, body, now = Date.now())` | 接口 `/api/farm/steal`：互关后摘好友指定田块的一部分作物，向对方收件箱插入来信（截到上限），保存双方；返回提示、对方视图和自己的最新农庄。 | → [`targetOf`](#u-c8b279339f) [`indexOf`](#u-5b992dfbf1) [`withTransaction`](#u-a1db5820a4) [`requireMutual`](#u-797adfc13d) [`load`](#u-2b416e7a57) [`pilfer`](#u-3f0b33960d) …+4 |
| <a id="u-1421a556f5"></a>L163–174 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内依次校验互关、载入双方、调用 `pilfer`、写来信并保存两份存档。 |  |
| <a id="u-60c83c0335"></a>L177–184 | 函数 | `async readInbox(session, now = Date.now())` | 标记来信已读的接口：把收件箱来信全部标为已读并保存，返回 `{ unread: 0 }`。 | → [`withTransaction`](#u-a1db5820a4) [`load`](#u-2b416e7a57) [`save`](#u-1e6d6a13da)<br>← [`app.post('/api/farm/inbox_read')`](#u-b5bc708970) |
| <a id="u-eeb10fd51d"></a>L178–183 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内载入农庄、逐条置 `read` 后保存。 |  |

### `app/limits.js` <a id="f-5a5c51a8c6"></a>

> 进程内的固定窗口限流器，导出 `checkRate`，按「桶名 + 客户端 IP」在内存 `Map` 里计数，超限抛 `HttpError(429)`。只被 `server.js` 的 `/api/login`、`/api/register`、`/api/reset_password` 三个路由调用；计数不落库、重启即清零，且假定只有一个 API 进程（源码注释说明扩容时应改用 Redis）。

- 类型 js · 30 行 · 992 字节 · blob `302924776c` · 解析：acorn (module) · 索引单元 3
- 被引用：[`app/server.js`](#f-75230ab44c)
- 引用：[`app/errors.js`](#f-e9332ddcda)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-874461ab15"></a>L1 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |

**导出**：[`checkRate`](#u-53478323f0)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-80e9a3265e"></a>L3 | const | `buckets` | 限流计数表：键为 `<桶名>:<客户端 IP>`，值为 `{ count, resetAt }`（`resetAt` 是窗口结束的 Unix 秒）。纯内存、模块私有，进程重启即清空，只被 `checkRate` 读写。 |  |
| <a id="u-53478323f0"></a>L10–30 | 函数 | `checkRate(req, bucketName, limit, windowSec)` | 固定窗口限流：客户端标识取 `req.ip`（开启 `trustProxy` 时来自代理头），其次 `x-real-ip` 头，否则为 `unknown`；每次调用给桶 `<bucketName>:<客户端>` 的计数加 1，窗口过期（`resetAt <= now`）则重开一个 `windowSec` 秒的新窗口。计数超过 `limit` 时抛 `HttpError(429, '操作太频繁，请稍后重试。')` 并附带 `retryAfter`（距窗口结束的秒数，由错误处理器写成 `Retry-After` 响应头）；超限后的请求仍会累加计数但不会延长窗口。当 `buckets` 超过 5000 项时顺带清理所有已过期的桶。被 `/api/login`、`/api/register`、`/api/reset_password` 分别以桶名 `login`、`register`、`reset` 调用。 | → [`HttpError`](#u-3d8d4af116)<br>← [`app.post('/api/guest')`](#u-9ac5d1631e) [`app.post('/api/profile')`](#u-9ee06efb41) [`app.post('/api/market_open')`](#u-a9f468a92b) [`app.post('/api/market_spot')`](#u-de0475aaf5) [`app.post('/api/market_protect')`](#u-10c2672759) [`farmCall`](#u-796b89f59e) …+3 |

### `app/market-engine.js` <a id="f-f47d7fe5fa"></a>

> 模拟股市的纯计算模块，不碰数据库和网络：标的与剧本定义、每跳行情生成、K 线聚合、拆股换算、杠杆与囤股估值、强平价和量化盯盘等级。文件开头列出三条防印钞前提（涨跌期望为 0、单跳上限小于维持保证金率、盈利封顶并锁定赔付）。被 `app/market.js`、`app/market-story.js` 和 `test/` 下的测试使用。

- 类型 js · 250 行 · 10,731 字节 · blob `62a7741ef8` · 解析：acorn (module) · 索引单元 33
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/market-story.js`](#f-d7244098bc)、[`app/market.js`](#f-e2b32bc91f)、[`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-72fa2456f5"></a>L10 | `node:crypto` | `crypto` | 外部模块 |

**导出**：[`TICK_SEC`](#u-5d7587cae0)、[`TICK_CAP`](#u-6bec989176)、[`MAINTENANCE`](#u-79943c67fc)、[`MAX_PROFIT_MULT`](#u-5813d7e7a3)、[`LEVERAGES`](#u-4efeb667da)、[`BASE_FEE`](#u-d96cd8f71c)、[`SPOT_FEE`](#u-7286fed150)、[`SPOT_CAP_MULT`](#u-b221467e78)、[`FUNDING_PER_TICK`](#u-3f0ad968c4)、[`TIMEFRAMES`](#u-209790c14f)、[`INDEX_CODE`](#u-cec668a5b7)、[`SYMBOLS`](#u-8da872ab4a)、[`WATCH_LEVELS`](#u-9f55dd7756)、[`watchLevel`](#u-7fb8ea8b48)、[`secureRandom`](#u-7c8d9fbc5a)、[`pickScript`](#u-f2e045525b)、[`newSymbolState`](#u-f6de683474)、[`stepSymbol`](#u-92388d6c05)、[`stepMarket`](#u-284e591b84)、[`barStart`](#u-3a9c4c1a1a)、[`pushTick`](#u-958022a535)、[`rescaleState`](#u-41f4d90f7d)、[`reserveMult`](#u-10b291b1c4)、[`valuePosition`](#u-83161da340)、[`liquidationPrice`](#u-563cb429c4)、[`valueHolding`](#u-05dbdefda5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5d7587cae0"></a>L12 | const | `TICK_SEC` | 一跳的秒数，2。行情循环间隔、持仓费换算和补历史 K 线都按它计算。 |  |
| <a id="u-6bec989176"></a>L13 | const | `TICK_CAP` | 单跳涨跌幅上限，0.5%。由 `clampMove` 执行，是不穿仓的前提之一。 |  |
| <a id="u-79943c67fc"></a>L14 | const | `MAINTENANCE` | 维持保证金率，0.7%。权益不高于「当前仓位价值 × 该比例」就强平；必须大于 `TICK_CAP` 加最高档平仓手续费。 |  |
| <a id="u-5813d7e7a3"></a>L15 | const | `MAX_PROFIT_MULT` | 单笔盈利封顶倍数，5 倍保证金，也是开仓锁定赔付的上限。 |  |
| <a id="u-4efeb667da"></a>L16 | const | `LEVERAGES` | 可选杠杆倍数：2、3、5、10、20、50。 |  |
| <a id="u-d96cd8f71c"></a>L17 | const | `BASE_FEE` | 单边基础手续费率，仓位价值的 0.04%，再乘以盯盘等级的 `fee` 倍数。 |  |
| <a id="u-7286fed150"></a>L18 | const | `SPOT_FEE` | 囤股单边基础手续费率 0.15%，实际按盯盘等级的手续费倍数放大。 |  |
| <a id="u-b221467e78"></a>L19 | const | `SPOT_CAP_MULT` | 囤股封顶倍数：市值涨到成本的 3 倍自动卖出，锁定赔付也按它计算。 |  |
| <a id="u-3f0ad968c4"></a>L20 | const | `FUNDING_PER_TICK` | 每跳持仓费率，由每小时 0.02% 换算而来，按跳数累计，停服期间不收。 |  |
| <a id="u-209790c14f"></a>L21 | const | `TIMEFRAMES` | K 线周期（秒）：1 分、5 分、15 分、1 小时、1 天。 |  |
| <a id="u-cec668a5b7"></a>L22 | const | `INDEX_CODE` | 泰拉指数的代码 `TERRA-ETF`，它没有剧本，涨跌取成分股平均。 |  |
| <a id="u-8da872ab4a"></a>L24–40 | const | `SYMBOLS` | 15 个标的的定义：代码、中文名、分类（期货 / 股票 / 指数）、基准价 `base` 和波动倍数 `vol`。基准价用于初始化和判断是否拆合股。 |  |
| <a id="u-bd46b69512"></a>L46–51 | const | `SCRIPTS` | 四种庄家剧本：诱多、诱空、震荡、变盘，含抽取权重、上下收场边界、引爆线和两档波动率。引爆线外波动从 `calm` 切到 `wild`，只影响快慢，不影响涨跌期望。 |  |
| <a id="u-9f55dd7756"></a>L54–61 | const | `WATCH_LEVELS` | 量化盯盘的 6 个等级：累计净赚门槛（缘元）、手续费倍数（1–4 倍）和盈利抽成比例（0–20%），逐级升高。属于平衡设计，只在服务端使用，不下发给玩家。 |  |
| <a id="u-7fb8ea8b48"></a>L63–67 | 函数 | `watchLevel(realized)` | 按累计净赚（缘元）返回对应的盯盘等级对象。 | ← [`sellHolding`](#u-795068ec94) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-7c8d9fbc5a"></a>L70–82 | 函数 | `secureRandom()` | 创建密码学随机源，返回取 [0, 1) 随机数的函数；成批取 16 KB 随机字节复用，避免频繁系统调用。 | ← [`rand`](#u-c86a36a2eb) |
| <a id="u-8c47e868ae"></a>L73–81 | 回调 | ↳ `(returned fn)()` | `secureRandom` 返回的取数函数：缓冲用尽时重新取随机字节，每次读 4 字节换算成 [0, 1)。 |  |
| <a id="u-f2e045525b"></a>L88–105 | 函数 | `pickScript(state, def, rand, crowd = 0.5)` | 按权重抽一个剧本写入 `state.script`，以当前价为参考价，边界和波动率按标的 `vol` 与随机系数缩放。`crowd` 是散户做多占比：越偏多诱多权重越高，越偏空诱空权重越高，一边倒时边界也更宽。 | ← [`newSymbolState`](#u-f6de683474) [`stepSymbol`](#u-92388d6c05) |
| <a id="u-893c79ff41"></a>L90 | 回调 | ↳ `SCRIPTS.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f6de683474"></a>L107–111 | 函数 | `newSymbolState(def, rand)` | 创建标的的初始行情状态：价格取基准价，`shock` 为 0，K 线为空；非指数标的立即抽一个剧本。 | → [`pickScript`](#u-f2e045525b)<br>← [`initMarket`](#u-e8400d3fae) |
| <a id="u-1261237e5f"></a>L114–116 | 函数 | `symmetricMove(rand, sigma)` | 两个均匀随机数相加得到对称三角分布的涨跌，标准差约为 `sigma`，期望为 0。 | ← [`stepSymbol`](#u-92388d6c05) [`stepMarket`](#u-284e591b84) |
| <a id="u-9c26e16afc"></a>L118 | 函数 | `clampMove(move)` | 把单跳涨跌截断到正负 `TICK_CAP` 之内；截断对称，不改变期望。 | ← [`stepSymbol`](#u-92388d6c05) |
| <a id="u-92388d6c05"></a>L124–143 | 函数 | `stepSymbol(state, def, rand, { market = 0, volIndex = 1, crowd = 0.5 } = {})` | 推进单个标的一跳：先按已发生的价格和 `shock` 决定波动率，再抽方向并加上全市场共同涨跌。碰到剧本边界时返回收场信息，并按传入的 `crowd` 抽下一个剧本。 | → [`clampMove`](#u-9c26e16afc) [`symmetricMove`](#u-1261237e5f) [`pickScript`](#u-f2e045525b)<br>← [`stepMarket`](#u-284e591b84) |
| <a id="u-284e591b84"></a>L149–168 | 函数 | `stepMarket(states, rand, { volIndex = 1, marketMult = 1, boost = [], crowdOf = () => 0.5 } = {})` | 推进全市场一跳：抽一个共同涨跌，逐个调用 `stepSymbol`，指数按成分股平均涨跌更新，返回本跳收场的剧本。选项 `volIndex`、`marketMult`、`boost`、`crowdOf` 分别控制整体波动、共同涨跌幅度、额外放大的标的和散户多空占比。 | → [`symmetricMove`](#u-1261237e5f) [`stepSymbol`](#u-92388d6c05)<br>← [`backfill`](#u-abd23c776d) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-b7b416f65b"></a>L149 | 回调 | ↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-3a9c4c1a1a"></a>L171–174 | 函数 | `barStart(time, tf)` | 计算某时刻所在 K 线的起始时间；日线按北京时间零点切分。 | ← [`pushTick`](#u-958022a535) |
| <a id="u-958022a535"></a>L177–195 | 函数 | `pushTick(state, time, volume)` | 把当前价和成交量并入各周期正在形成的 K 线，跨周期时新开一根（开盘价接上一根收盘价），返回刚走完的 K 线。 | → [`barStart`](#u-3a9c4c1a1a)<br>← [`backfill`](#u-abd23c776d) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-41f4d90f7d"></a>L198–204 | 函数 | `rescaleState(state, factor)` | 拆股或合股时把价格、剧本参考价和未完成 K 线统一乘以系数。 | ← [`backfill`](#u-abd23c776d) [`splitIfNeeded`](#u-628de5f66d) |
| <a id="u-10b291b1c4"></a>L207–209 | 函数 | `reserveMult(side, leverage)` | 返回开仓要锁定的最高赔付倍数：做多为 5 倍，做空取 5 倍与杠杆倍数中较小者。 | ← [`openPosition`](#u-d351da34b9) |
| <a id="u-83161da340"></a>L212–232 | 函数 | `valuePosition(position, price, tick)` | 按给定价格和跳数计算持仓的盈亏、费用、盈利抽成、应付金额，以及是否触发强平或封顶。强平判定用现价计算仓位价值，不用开仓价。 | ← [`processPositions`](#u-f0e7e42518) [`positionView`](#u-4546ba81b4) |
| <a id="u-563cb429c4"></a>L235–242 | 函数 | `liquidationPrice(position, tick)` | 由 `valuePosition` 的强平条件反解出当前费用水平下的强平价。 | ← [`positionView`](#u-4546ba81b4) |
| <a id="u-05dbdefda5"></a>L245–250 | 函数 | `valueHolding({ shares, cost }, price, level)` | 按现价和盯盘等级估算卖出囤股的所得：市值封顶后扣手续费，再对盈利抽成，并返回是否触发自动卖出。 | ← [`sellHolding`](#u-795068ec94) [`holdingView`](#u-a25c84dd77) |

### `app/market-macro.js` <a id="f-eb4b31f808"></a>

> 每天从 Frankfurter 取美元兑日元、人民币、欧元的公开汇率，换算成全市场波动系数和一句宏观文案。汇率只影响波动大小，不影响方向。由 `app/market.js` 的 `refreshMacro` 调用。

- 类型 js · 49 行 · 2,401 字节 · blob `3a885019aa` · 解析：acorn (module) · 索引单元 11
- 被引用：[`app/market.js`](#f-e2b32bc91f)、[`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26)
- 引用：[`app/config.js`](#f-ac5176d362)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-da12fc496f"></a>L6 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |

**导出**：[`summarizeRates`](#u-0fa7eac8e3)、[`fetchMacro`](#u-68c5fdf878)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-821b4beaf6"></a>L8–12 | const | `PAIRS` | 参与计算的三个货币对及中文名：JPY、CNY、EUR。 |  |
| <a id="u-d2d9621575"></a>L14–24 | 函数 | `dailyChange(rows, quote)` | 从汇率行里取出某币种按日期排序，返回最近一日涨跌和它相对典型日波动的倍数；少于 10 个数据返回 `null`。 | ← [`summarizeRates`](#u-0fa7eac8e3) |
| <a id="u-ec426c1d59"></a>L16 | 回调 | ↳ `rows .filter(fn) callback(row)` | （内联小回调） |  |
| <a id="u-3cd3bdedcf"></a>L17 | 回调 | ↳ `rows .filter((row) => row.quote === quote && Number(row.rat…(a, b)` | （内联小回调） |  |
| <a id="u-38ad581728"></a>L18 | 回调 | ↳ `rows .filter((row) => row.quote === quote && Number(row.rat…(row)` | （内联小回调） |  |
| <a id="u-39f24f8837"></a>L20 | 回调 | ↳ `rates.slice(1).map(fn) callback(rate, index)` | （内联小回调） |  |
| <a id="u-81a18ef19f"></a>L22 | 回调 | ↳ `moves.reduce(fn) callback(sum, move)` | （内联小回调） |  |
| <a id="u-0fa7eac8e3"></a>L27–39 | 函数 | `summarizeRates(rows)` | 选出相对波动最大的货币对，换算成 0.85–1.35 之间的 `volIndex` 和中文说明；数据不是数组或不足时返回 `null`。 | → [`dailyChange`](#u-d2d9621575)<br>← [`fetchMacro`](#u-68c5fdf878) [`test('汇率只换算成有界的波动系数')`](10-deploy-meta.md#u-a37131c20b) |
| <a id="u-68c5fdf878"></a>L42–49 | 函数 | `async fetchMacro(now)` | 请求 `config.fxBaseUrl` 的 `/v2/rates`，取近 45 天数据，10 秒超时；非 2xx 时抛错，成功则返回 `summarizeRates` 的结果。 | → [`summarizeRates`](#u-0fa7eac8e3)<br>← [`refreshMacro`](#u-05e7f09526) |
| <a id="u-df30705ad7"></a>L44 | 回调 | ↳ `PAIRS.map(fn) callback(pair)` | （内联小回调） |  |

### `app/market-story.js` <a id="f-d7244098bc"></a>

> 模拟股市的氛围层：NPC 大户、快讯文案、剧本复盘、散户多空比和财报夜日程。只能依据已经发生的价格，不能读取未收场的剧本，否则会泄露方向。由 `app/market.js` 在行情循环和快照接口里调用。

- 类型 js · 159 行 · 7,016 字节 · blob `3009aeee4f` · 解析：acorn (module) · 索引单元 32
- 被引用：[`app/market.js`](#f-e2b32bc91f)、[`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26)
- 引用：[`app/market-engine.js`](#f-f47d7fe5fa)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-0bdb829c6d"></a>L7 | `./market-engine.js` | `INDEX_CODE, SYMBOLS` | [`app/market-engine.js`](#f-f47d7fe5fa) |

**导出**：[`newNpcState`](#u-ca33ddd72b)、[`reviewItem`](#u-5abad1ad79)、[`moveItem`](#u-2b4470b59d)、[`stepNpc`](#u-8c37add9f9)、[`npcView`](#u-b656aea57f)、[`crowdShare`](#u-8b99acf835)、[`earningsAt`](#u-1361580a8f)、[`earningsLeads`](#u-ecc17717bd)、[`earningsItem`](#u-895321eb99)、[`rumorItem`](#u-8d528a654e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d4f71282c1"></a>L9 | const | `CROWD_BASE` | 推算跟风盘的虚拟体量（500 缘元），玩家真实持仓按它加权并入多空比。 |  |
| <a id="u-ca09cc6d77"></a>L10 | const | `EARNINGS_SEC` | 每场财报夜的时长，1200 秒（20 分钟）。 |  |
| <a id="u-c278b1712d"></a>L11 | const | `EARNINGS_STARTS` | 每天两场财报夜的开始时刻，以北京时间零点起的秒数表示（12:30 和 20:30）。 |  |
| <a id="u-f5c388288f"></a>L13–18 | const | `NPCS` | 四个 NPC 大户的编号、名称、性格（`trend` 追涨杀跌 / `fade` 反向）和简介。 |  |
| <a id="u-2ed304e805"></a>L20–24 | const | `UP_TEXT` | 急涨快讯的文案模板，`{n}` 为标的名，`{p}` 为涨幅。 |  |
| <a id="u-4b7138378a"></a>L25–29 | const | `DOWN_TEXT` | 急跌快讯的文案模板，占位符同 `UP_TEXT`。 |  |
| <a id="u-023ed18c29"></a>L30–35 | const | `REVIEW_TEXT` 键：`bull_trap:-1` `bull_trap:1` `bear_trap:1` `bear_trap:-1` | 诱多、诱空剧本收场后的复盘文案，键为「剧本:方向」；震荡和变盘没有文案，因此不播报。 |  |
| <a id="u-90837a2b16"></a>L37 | 函数 | `pick(list, rand)` | 用给定随机源从数组里等概率取一项。 | ← [`moveItem`](#u-2b4470b59d) [`stepNpc`](#u-8c37add9f9) [`rumorItem`](#u-8d528a654e) |
| <a id="u-f98033a048"></a>L38 | 函数 | `percent(value)` | 把比例的绝对值格式化成一位小数的百分数。 | ← [`moveItem`](#u-2b4470b59d) |
| <a id="u-ca33ddd72b"></a>L40–42 | 函数 | `newNpcState()` | 生成 NPC 的初始状态数组：编号、累计盈亏 0、无持仓。 | ← [`initMarket`](#u-e8400d3fae) |
| <a id="u-cc7bd5f39a"></a>L41 | 回调 | ↳ `NPCS.map(fn) callback(npc)` | （内联小回调） |  |
| <a id="u-5abad1ad79"></a>L45–49 | 函数 | `reviewItem(event)` | 把刚收场的剧本转换成 `review` 类快讯；没有对应文案时返回 `null`。 | ← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-2b4470b59d"></a>L52–64 | 函数 | `moveItem(def, state, time, rand)` | 当前 5 分钟 K 线涨跌超过阈值时生成快讯，并在 `state.newsAt` 记录时间，同一标的 10 分钟内只播一次。 | → [`pick`](#u-90837a2b16) [`percent`](#u-f98033a048)<br>← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-8c37add9f9"></a>L67–107 | 函数 | `stepNpc(npcs, states, time, rand)` | 随机推进一个 NPC：到期则按现价平仓并累计盈亏，空仓则按性格依据近一小时涨跌开仓，返回 `whale` 类快讯。NPC 盈亏只用于展示，不经过资金池。 | → [`pick`](#u-90837a2b16)<br>← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-f4b76d98d0"></a>L69 | 回调 | ↳ `NPCS.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-07c85dd38b"></a>L78 | 回调 | ↳ `SYMBOLS.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-d31008870d"></a>L86 | 回调 | ↳ `SYMBOLS.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-b656aea57f"></a>L110–122 | 函数 | `npcView(npcs, states)` | 生成前端展示用的 NPC 席位：名称、简介、累计盈亏和当前持仓的浮动盈亏。 | ← [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-22527c19df"></a>L111–121 | 回调 | ↳ `npcs.map(fn) callback(npc)` | `npcView` 对单个 NPC 的转换：补上名称与简介，有持仓时按现价算浮动盈亏，限制在亏 1 倍到赚 5 倍本金之间。 |  |
| <a id="u-0a51665a13"></a>L112 | 回调 | 　↳ `NPCS.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-8b99acf835"></a>L125–130 | 函数 | `crowdShare(state, long = 0, short = 0)` | 计算散户做多占比（0–1）：由近一小时涨跌推算跟风盘，再并入玩家真实多空金额。既用于展示，也用于抽下一个剧本。 | ← [`crowdReader`](#u-4333dfeb37) |
| <a id="u-1361580a8f"></a>L133–138 | 函数 | `earningsAt(time)` | 按北京时间日程返回正在进行或下一场财报夜的起止时间和 `active` 标志，纯函数。 | ← [`marketMood`](#u-82da60e3e4) [`tickMarket`](#u-73d5ec90aa) [`marketSnapshot`](#u-ec307bbbea) [`at`](10-deploy-meta.md#u-5e5e3bdce3) |
| <a id="u-a5b3514205"></a>L135 | 回调 | ↳ `EARNINGS_STARTS.map(fn) callback(offset)` | （内联小回调） |  |
| <a id="u-2a7098f07d"></a>L136 | 回调 | ↳ `starts.find(fn) callback(at)` | （内联小回调） |  |
| <a id="u-ecc17717bd"></a>L141–144 | 函数 | `earningsLeads(rand)` | 从非指数标的里不重复地随机抽 3 个作为财报夜主角，返回代码列表。 | ← [`tickMarket`](#u-73d5ec90aa) [`test('财报夜每天两场，按北京时间 12:30 和 20:30 开始')`](10-deploy-meta.md#u-0a0ea21423) |
| <a id="u-99ae53de08"></a>L142 | 回调 | ↳ `SYMBOLS.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-9e77443cc8"></a>L143 | 回调 | ↳ `Array.from({ length: 3 }) callback()` | （内联小回调） |  |
| <a id="u-895321eb99"></a>L146–149 | 函数 | `earningsItem(leads)` | 生成财报夜开场的快讯，列出主角名称，不提示方向。 | ← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-5fce70d496"></a>L147 | 回调 | ↳ `leads.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-129faa3f44"></a>L147 | 回调 | 　↳ `SYMBOLS.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8d528a654e"></a>L152–159 | 函数 | `rumorItem(def, rand)` | 生成只提示波动、不提示方向的突发传闻快讯。 | → [`pick`](#u-90837a2b16)<br>← [`tickMarket`](#u-73d5ec90aa) |

### `app/market.js` <a id="f-e2b32bc91f"></a>

> 模拟股市的运行时：首次启动补历史 K 线，每 2 秒推进行情并在一个事务里完成成交、强平、结算和落库，提供杠杆下单、平仓、止盈止损、囤股买卖、快照、周榜和账目查询。资金池先锁定最高赔付再接单，每周结算收割款，账目恒等式写在文件开头。路由在 `app/server.js`，注销游客时由 `app/auth.js` 调 `forfeitPositions`。

- 类型 js · 983 行 · 42,778 字节 · blob `884fd3dc3d` · 解析：acorn (module) · 索引单元 122
- 被引用：[`app/admin.js`](#f-fefad14ecf)、[`app/auth.js`](#f-e8a50a699f)、[`app/server.js`](#f-75230ab44c)、[`app/welfare.js`](#f-3d3e3342a2)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)
- 引用：[`app/config.js`](#f-ac5176d362)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/market-engine.js`](#f-f47d7fe5fa)、[`app/market-macro.js`](#f-eb4b31f808)、[`app/market-story.js`](#f-d7244098bc)、[`app/profile.js`](#f-cac0d9f37d)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-955590956c"></a>L10 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |
| <a id="u-53cf7fc83e"></a>L11 | `./db.js` | `query, withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-e20e5ad187"></a>L12 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-14e656a37b"></a>L13–34 | `./market-engine.js` | `BASE_FEE, INDEX_CODE, LEVERAGES, MAINTENANCE, MAX_PROFIT_MULT, SPOT_CAP_MULT, SPOT_FEE, SYMBOLS, TICK_SEC, TIMEFRAMES, liquidationPrice, newSymbolState, pushTick, rescaleState, reserveMult, secureRandom, stepMarket, valueHolding, valuePosition, watchLevel` | [`app/market-engine.js`](#f-f47d7fe5fa) |
| <a id="u-c52d66c1a9"></a>L35 | `./market-macro.js` | `fetchMacro` | [`app/market-macro.js`](#f-eb4b31f808) |
| <a id="u-67f1db616c"></a>L36–47 | `./market-story.js` | `crowdShare, earningsAt, earningsItem, earningsLeads, moveItem, newNpcState, npcView, reviewItem, rumorItem, stepNpc` | [`app/market-story.js`](#f-d7244098bc) |
| <a id="u-1d2349b47c"></a>L48 | `./profile.js` | `ownerLabel, profileColumns` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-bdd7b55ff0"></a>L49 | `./util.js` | `dayStringShanghai, nowSec, randomToken` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`weekKey`](#u-28d27eeb57)、[`initMarket`](#u-e8400d3fae)、[`startMarket`](#u-c2a22caf3c)、[`stopMarket`](#u-8d21b29e0a)、[`tickMarket`](#u-73d5ec90aa)、[`openPosition`](#u-d351da34b9)、[`closePosition`](#u-f2f544da16)、[`protectPosition`](#u-96cafb58a8)、[`tradeSpot`](#u-fcb62c32c2)、[`forfeitPositions`](#u-9fd9d277f7)、[`marketSnapshot`](#u-ec307bbbea)、[`marketRank`](#u-68c256220a)、[`marketStatus`](#u-875c363df1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-91b257209f"></a>L51 | const | `MILLI` | 1 缘元等于 1000 厘；资金池、赔付和战绩都以厘为整数单位。 |  |
| <a id="u-f3f7bf3c2a"></a>L52 | const | `MIN_MARGIN` | 单笔最低保证金，20 缘元。 |  |
| <a id="u-b82617cb5e"></a>L53 | const | `MAX_POSITIONS` | 每个玩家同时持有的挂单与持仓上限，5 笔。 |  |
| <a id="u-a3ac38246c"></a>L54 | const | `PLAYER_POOL_SHARE` | 单个玩家锁定的赔付额最多占资金池余额的 20%。 |  |
| <a id="u-1714e18962"></a>L55 | const | `SPOT_POOL_SHARE` | 全服囤股锁定赔付最多占资金池余额的比例（50%）。 |  |
| <a id="u-fb917b6b24"></a>L56 | const | `SELL_PERCENTS` | 囤股允许的卖出比例：25%、50%、100%。 |  |
| <a id="u-680acbfc63"></a>L57 | const | `BURN_SHARE` | 每周结算时超额收割款里直接销毁的比例（80%），其余进返还基金。 |  |
| <a id="u-4e7d3c56dc"></a>L58 | const | `EARNINGS_VOL` | 财报夜期间全场波动系数的放大倍数（1.8）。 |  |
| <a id="u-bc8541d490"></a>L59 | const | `EARNINGS_MARKET` | 财报夜期间全市场共同涨跌的额外放大倍数（2.5）。 |  |
| <a id="u-c3069abd59"></a>L60 | const | `BACKFILL_DAYS` | 首次启动补历史行情的天数，7 天。 |  |
| <a id="u-0d29968102"></a>L61 | const | `SPLIT_FACTOR` | 拆股合股倍数，5：价格涨到基准价 5 倍就 1 拆 5，跌到五分之一就 5 合 1。 |  |
| <a id="u-b84b7e0b38"></a>L63 | const | `BARS_PER_REQUEST` 键：`60` `default` | 快照接口一次最多返回的已完成 K 线数量：1 分钟线 1440 根，够画一整天的分时图，其余周期 400 根。 |  |
| <a id="u-19063c6ceb"></a>L64 | const | `TREND_POINTS` | 当日走势抽稀后的目标点数。 |  |
| <a id="u-513f04d3fe"></a>L65 | const | `RETAIN_BARS` 键：`60` `300` `900` `3600` `86400` | 各周期 K 线在数据库中保留的根数，`backfill` 和 `prune` 共用。 |  |
| <a id="u-0b4f083263"></a>L67–81 | const | `M` 键：`ready` `states` `npcs` `earnings` `tick` `week` `volIndex` `macroText` `macroDay` `macroTriedAt` `timer` `running` … | 模块内存状态：就绪标志、各标的行情、NPC、本场财报夜主角、跳数、当前结算周、当日波动系数与宏观文案、循环定时器和正在执行的一跳。 |  |
| <a id="u-c86a36a2eb"></a>L82 | const | `rand` | 行情循环使用的密码学随机源，由 `secureRandom()` 创建。 | → [`secureRandom`](#u-7c8d9fbc5a) |
| <a id="u-0b379ad887"></a>L83 | 函数 | `defOf(code)` | 按代码查找标的定义，找不到返回 `undefined`。 | ← [`processPositions`](#u-f0e7e42518) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) [`holdingView`](#u-a25c84dd77) [`spotOrderView`](#u-53e2ff673d) [`soldView`](#u-36f3bd123a) …+2 |
| <a id="u-03abdc3bee"></a>L83 | 回调 | ↳ `SYMBOLS.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0e95144670"></a>L85 | 注释 | `---------- 数据读写 ----------` |  |  |
| <a id="u-3d0b3a6019"></a>L87–90 | 函数 | `async loadPool(conn)` | 在事务内读取 `market_pool` 唯一一行。 | ← [`tickMarket`](#u-73d5ec90aa) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) [`forfeitPositions`](#u-9fd9d277f7) |
| <a id="u-538f1777b4"></a>L92–97 | 函数 | `async savePool(conn, pool)` | 把余额、押金、锁定、已销毁和返还基金写回资金池那一行。 | ← [`tickMarket`](#u-73d5ec90aa) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) [`forfeitPositions`](#u-9fd9d277f7) |
| <a id="u-b332bb277e"></a>L100–107 | 函数 | `sweepPool(pool)` | 每周一结算收割款：把超出初始资金且没被锁定的部分移出余额，按 `BURN_SHARE` 销毁，其余转入返还基金。直接修改传入的资金池，没有返回值，也不发快讯。 | ← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-aa4dcd4aa2"></a>L110 | 函数 | `spotReserve(cost)` | 按囤股成本计算需要锁定的最高赔付（成本的 2 倍）。 | ← [`lockedReserve`](#u-b12cf41790) [`sellHolding`](#u-795068ec94) [`tradeSpot`](#u-fcb62c32c2) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-b12cf41790"></a>L113–122 | 函数 | `async lockedReserve(conn, playerId = null)` | 汇总已锁定的赔付（厘）：杠杆持仓的 `reserve`，加上囤股与待成交买单折算的锁定额。不传玩家时统计全服，返回囤股部分和合计。 | → [`read`](#u-c21cd171fe) [`spotReserve`](#u-aa4dcd4aa2)<br>← [`reserveRoom`](#u-02c28be46f) [`forfeitPositions`](#u-9fd9d277f7) |
| <a id="u-c21cd171fe"></a>L116 | 函数 | ↳ `async read(sql)` | `lockedReserve` 内的查询助手：执行汇总语句并取出 `total`。 | ← [`lockedReserve`](#u-b12cf41790) |
| <a id="u-1686b14def"></a>L124–134 | 函数 | `async addBalance(conn, playerId, amount)` | 用 SQLite `json_set` 直接增减存档 JSON 里的 `$.balance` 并递增 `version`，不解析整份存档；金额为 0 时跳过。 | ← [`payOut`](#u-e899dd5b05) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-8e3ec56312"></a>L136–143 | 函数 | `async readBalance(conn, playerId)` | 在事务内读取玩家存档里的缘元余额，玩家不存在时抛 404。 | → [`HttpError`](#u-3d8d4af116)<br>← [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-55f5523c34"></a>L145–149 | 函数 | `async loadTrader(conn, playerId)` | 读取玩家战绩行，没有则先插入默认行。 | ← [`payOut`](#u-e899dd5b05) [`sellHolding`](#u-795068ec94) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-0dffee392a"></a>L151–153 | 函数 | `async saveMeta(conn, name, value)` | 把一项元数据以 JSON 写入 `market_meta`，同名覆盖。 | ← [`initMarket`](#u-e8400d3fae) [`refreshMacro`](#u-05e7f09526) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-5d33b688c0"></a>L155–160 | 函数 | `async saveCandle(conn, code, bar)` | 写入一根走完的 K 线到 `market_candles`，同键覆盖。 | ← [`initMarket`](#u-e8400d3fae) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-a7cdb13f08"></a>L162–167 | 函数 | `async saveSymbol(conn, state, time)` | 把标的的当前价和完整行情状态写入 `market_symbols`。 | ← [`initMarket`](#u-e8400d3fae) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-9994312a85"></a>L169–176 | 函数 | `async addFeed(conn, time, item)` | 写入一条快讯；未给出价格时取该标的的内存现价，空项直接跳过。 | ← [`refreshMacro`](#u-05e7f09526) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-28d27eeb57"></a>L179–182 | 函数 | `weekKey(time)` | 返回所在周的周一日期（北京时间），作为周榜的键。 | → [`dayStringShanghai`](#u-c34320818e)<br>← [`initMarket`](#u-e8400d3fae) [`payOut`](#u-e899dd5b05) [`tickMarket`](#u-73d5ec90aa) [`marketRank`](#u-68c256220a) [`readStatus`](#u-5c1d544ef5) [`claimRelief`](#u-4ee4f4afe7) |
| <a id="u-82da60e3e4"></a>L185–193 | 函数 | `marketMood(time, volIndex = 1, leads = [], crowdOf = crowdShare)` | 给出本跳传给 `stepMarket` 的选项；财报夜期间放大整体波动和共同涨跌，并点名主角标的。 | → [`earningsAt`](#u-1361580a8f)<br>← [`backfill`](#u-abd23c776d) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-aaee40ca20"></a>L195 | 注释 | `---------- 启动 ----------` |  |  |
| <a id="u-b358691da0"></a>L198 | 函数 | `tickVolume(state, before)` | 生成展示用的成交量：随机基数乘以随本跳波幅增大的系数。 | ← [`backfill`](#u-abd23c776d) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-abd23c776d"></a>L201–222 | 函数 | `backfill(states, now)` | 在内存里模拟 7 天行情（含财报夜和散户多空比的影响）并收集各周期 K 线，最后整体缩放，使末价等于基准价。 | → [`stepMarket`](#u-284e591b84) [`marketMood`](#u-82da60e3e4) [`pushTick`](#u-958022a535) [`tickVolume`](#u-b358691da0) [`rescaleState`](#u-41f4d90f7d)<br>← [`initMarket`](#u-e8400d3fae) |
| <a id="u-5a25692c19"></a>L202 | 回调 | ↳ `SYMBOLS.map(fn) callback(def)` | （内联小回调） |  |
| <a id="u-3ea6f3bdcd"></a>L206 | 回调 | ↳ `SYMBOLS.map(fn) callback(def)` | （内联小回调） |  |
| <a id="u-3ae7ddd5e2"></a>L208–213 | 回调 | ↳ `SYMBOLS.forEach(fn) callback(def, at)` | `backfill` 中对单个标的的处理：把本跳并入 K 线，并收集仍在保留期内的已完成 K 线。 |  |
| <a id="u-e8400d3fae"></a>L224–255 | 函数 | `async initMarket(now = nowSec())` | 初始化股市：建资金池，载入行情状态与元数据（含财报夜主角和结算周）；标的不齐全时重新生成并补历史 K 线。重复调用不会重置已有行情。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`newSymbolState`](#u-f6de683474) [`backfill`](#u-abd23c776d) [`saveCandle`](#u-5d33b688c0) [`saveSymbol`](#u-a7cdb13f08) …+3<br>← [`startMarket`](#u-c2a22caf3c) |
| <a id="u-a83e1d3fea"></a>L225–253 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `initMarket` 的事务体：确保资金池和结算周存在，载入或重新生成行情，再把行情、跳数、NPC、财报夜主角和波动系数放进内存状态。 |  |
| <a id="u-2dacc4879c"></a>L232 | 回调 | 　↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-a50b9a9ed8"></a>L233 | 回调 | 　↳ `SYMBOLS.some(fn) callback(def)` | （内联小回调） |  |
| <a id="u-2907b07ba0"></a>L243 | 回调 | 　↳ `metaRows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-c2a22caf3c"></a>L258–270 | 函数 | `async startMarket(log)` | 服务启动时调用：初始化后开始行情循环。`config.marketEnabled` 为假时不启动，股市接口会返回 503。 | → [`initMarket`](#u-e8400d3fae)<br>← [`try`](#u-369998b0d5) |
| <a id="u-80354e39d9"></a>L262–268 | 函数 | ↳ `async loop()` | 行情循环的一轮：执行 `tickMarket`、顺带检查当日汇率，再按耗时安排下一轮；单轮失败只记日志。 | → [`tickMarket`](#u-73d5ec90aa) [`refreshMacro`](#u-05e7f09526) |
| <a id="u-5b87f4c100"></a>L264 | 回调 | 　↳ `tickMarket().catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-f6ed6d4971"></a>L266 | 回调 | 　↳ `refreshMacro().catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-8d21b29e0a"></a>L272–276 | 函数 | `async stopMarket()` | 停止行情循环并等待正在执行的一跳结束，服务退出时在关闭数据库前调用。 | ← [`shutdown`](#u-fb805d80f7) |
| <a id="u-05e7f09526"></a>L279–292 | 函数 | `async refreshMacro(now = nowSec())` | 每个北京时间自然日取一次汇率，更新波动系数并播报；失败后至少一小时才重试，期间沿用旧值。 | → [`nowSec`](#u-7ef54d3d0b) [`dayStringShanghai`](#u-c34320818e) [`fetchMacro`](#u-68c5fdf878) [`withTransaction`](#u-a1db5820a4) [`saveMeta`](#u-0dffee392a) [`addFeed`](#u-9994312a85)<br>← [`loop`](#u-80354e39d9) |
| <a id="u-a099d7c85e"></a>L285–288 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `refreshMacro` 的事务体：保存当日波动系数并写入一条宏观快讯。 |  |
| <a id="u-cd119e697b"></a>L294 | 注释 | `---------- 行情循环 ----------` |  |  |
| <a id="u-e899dd5b05"></a>L297–329 | 函数 | `async payOut(conn, pool, playerId, { cost, reserve, payout, reason, time })` | 了结一笔本金的公共流程，杠杆和囤股共用：释放押金和锁定，盈亏计入资金池，应付金额连同零头折成整数缘元入账，更新累计与本周战绩。撤单不计入交易数。 | → [`loadTrader`](#u-55f5523c34) [`addBalance`](#u-1686b14def) [`weekKey`](#u-28d27eeb57)<br>← [`settle`](#u-756b2647ac) [`sellHolding`](#u-795068ec94) |
| <a id="u-756b2647ac"></a>L332–345 | 函数 | `async settle(conn, pool, position, { price, payout, reason, time })` | 结算一笔杠杆持仓：调用 `payOut` 入账，再把持仓标记为已了结并记录出场价、原因和应付金额。 | → [`payOut`](#u-e899dd5b05)<br>← [`processPositions`](#u-f0e7e42518) |
| <a id="u-c9688bcdaf"></a>L347–353 | 函数 | `exitReason(position, value, price)` | 按优先级判断持仓是否该了结：强平、封顶、止盈、止损、玩家申请平仓，都不满足返回 `null`。 | ← [`processPositions`](#u-f0e7e42518) |
| <a id="u-f0e7e42518"></a>L356–390 | 函数 | `async processPositions(conn, pool, states, tick, time)` | 用本跳新价处理全部挂单与持仓：挂单成交或撤单退款，持仓估值后按 `exitReason` 结算。爆仓会短暂放大该标的波动并返回快讯，快讯里的玩家名由 `nameOf` 取。 | → [`settle`](#u-756b2647ac) [`valuePosition`](#u-83161da340) [`exitReason`](#u-c9688bcdaf) [`nameOf`](#u-4a6c293a87) [`defOf`](#u-0b379ad887)<br>← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-4a6c293a87"></a>L392–395 | 函数 | `async nameOf(conn, playerId)` | 在当前事务里查玩家的昵称，返回对外显示名（没有昵称时是 `PASS-XXXX`），供爆仓快讯使用。 | → [`profileColumns`](#u-da4d0cddf4) [`ownerLabel`](#u-3b320a2c77)<br>← [`processPositions`](#u-f0e7e42518) |
| <a id="u-795068ec94"></a>L398–414 | 函数 | `async sellHolding(conn, pool, holding, percent, { price, reason, time })` | 按现价卖出一部分或全部囤股：以卖出时的盯盘等级计费和抽成，经 `payOut` 入账，更新或删除持股，返回本次成本与到手金额（厘）。 | → [`loadTrader`](#u-55f5523c34) [`valueHolding`](#u-05dbdefda5) [`watchLevel`](#u-7fb8ea8b48) [`payOut`](#u-e899dd5b05) [`spotReserve`](#u-aa4dcd4aa2)<br>← [`processSpot`](#u-b1a13bb030) |
| <a id="u-b1a13bb030"></a>L417–451 | 函数 | `async processSpot(conn, pool, states, time)` | 每跳处理囤股：成交待处理的买单（并入持股）和卖单，再把市值达到封顶倍数的持股自动卖出并补一条卖出记录。 | → [`finish`](#u-6aa00386bd) [`sellHolding`](#u-795068ec94) [`randomToken`](#u-809d558bb3)<br>← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-6aa00386bd"></a>L419–422 | 函数 | ↳ `finish(order, { price, cost, payout, reason })` | `processSpot` 内的助手：把订单标记为完成，写入成交价、成本、到手金额和原因。 | ← [`processSpot`](#u-b1a13bb030) |
| <a id="u-57d684e2db"></a>L454–460 | const | `CROWD_SQL` | 按标的汇总玩家多空金额的语句：杠杆按保证金计入对应方向，囤股按成本计入做多。 |  |
| <a id="u-4333dfeb37"></a>L462–465 | 函数 | `crowdReader(rows)` | 把 `CROWD_SQL` 的结果包装成函数，传入行情状态即可得到该标的的散户做多占比。 | → [`crowdShare`](#u-8b99acf835)<br>← [`tickMarket`](#u-73d5ec90aa) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-a2789a55f3"></a>L463 | 回调 | ↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-b911455759"></a>L464 | 回调 | ↳ `(returned fn)(state)` | （内联小回调） |  |
| <a id="u-628de5f66d"></a>L468–483 | 函数 | `async splitIfNeeded(conn, def, state, npcs)` | 价格偏离基准价达到 5 倍时拆股或合股，同步调整 K 线、快讯价格、未了结杠杆持仓、囤股股数和 NPC 的开仓价。 | → [`rescaleState`](#u-41f4d90f7d)<br>← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-01ccb23d2b"></a>L485–492 | 函数 | `async prune(conn, time)` | 删除超出保留期的 K 线、较早的快讯，以及 60 天前了结的杠杆持仓和囤股订单。 | ← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-73d5ec90aa"></a>L495–548 | 函数 | `async tickMarket(time = nowSec())` | 推进一跳：在内存副本上计算行情，在一个事务里写 K 线、快讯、两种玩法的成交与结算，跨周时结算收割款；提交成功后才替换内存状态。 | → [`nowSec`](#u-7ef54d3d0b) [`weekKey`](#u-28d27eeb57) [`earningsAt`](#u-1361580a8f) [`withTransaction`](#u-a1db5820a4) [`earningsLeads`](#u-ecc17717bd) [`saveMeta`](#u-0dffee392a) …+20<br>← [`loop`](#u-80354e39d9) |
| <a id="u-a5e2c5a4e3"></a>L502–542 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `tickMarket` 的事务体：财报夜开场时抽主角，读取散户多空比后推进价格，处理拆合股、写 K 线、生成各类快讯，处理杠杆与囤股，跨周时清算资金池（不发快讯），最后保存资金池、行情和跳数；每 1800 跳清理一次旧数据。 |  |
| <a id="u-011a0f54bc"></a>L511 | 回调 | 　↳ `[...states].map(fn) callback([code, state])` | （内联小回调） |  |
| <a id="u-061540b675"></a>L550 | 注释 | `---------- 玩家操作 ----------` |  |  |
| <a id="u-0d7d1a6f53"></a>L552–554 | 函数 | `requireMarket()` | 股市未启动或正在停止时抛 503。 | → [`HttpError`](#u-3d8d4af116)<br>← [`openPosition`](#u-d351da34b9) [`closePosition`](#u-f2f544da16) [`protectPosition`](#u-96cafb58a8) [`tradeSpot`](#u-fcb62c32c2) [`marketSnapshot`](#u-ec307bbbea) [`marketRank`](#u-68c256220a) |
| <a id="u-13ca09dc65"></a>L556–561 | 函数 | `optionalPrice(value)` | 解析可选的止盈止损价：空值返回 `null`，非正数或非数字抛 400。 | → [`HttpError`](#u-3d8d4af116)<br>← [`openPosition`](#u-d351da34b9) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-aade3d4dfc"></a>L563–566 | 函数 | `checkProtection(side, reference, tp, sl)` | 校验止盈止损价相对现价的方向，做多与做空相反，不合理时抛 400。 | → [`HttpError`](#u-3d8d4af116)<br>← [`openPosition`](#u-d351da34b9) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-2f35ab6fd5"></a>L568–572 | 函数 | `requireRequestId(body)` | 取出并截断请求编号，缺少时抛出 400；杠杆和囤股下单共用。 | → [`HttpError`](#u-3d8d4af116)<br>← [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-02c28be46f"></a>L575–580 | 函数 | `async reserveRoom(conn, pool, playerId)` | 计算玩家还能锁定多少赔付（厘）：受资金池空余和单人 20% 占比限制，囤股另受全服占比上限，分别返回 `lever` 和 `spot`。 | → [`lockedReserve`](#u-b12cf41790)<br>← [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-d351da34b9"></a>L583–640 | 函数 | `async openPosition(session, body = {})` | 处理杠杆下单：校验参数，扣保证金，按最高赔付锁定资金池，写入 `pending` 持仓等下一跳成交。以玩家和 `request_id` 去重，手续费率与抽成按下单时的盯盘等级固定。 | → [`requireMarket`](#u-0d7d1a6f53) [`requireRequestId`](#u-2f35ab6fd5) [`defOf`](#u-0b379ad887) [`HttpError`](#u-3d8d4af116) [`optionalPrice`](#u-13ca09dc65) [`withTransaction`](#u-a1db5820a4) …+10<br>← [`app.post('/api/market_open')`](#u-a9f468a92b) |
| <a id="u-cf7a102b65"></a>L597–639 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `openPosition` 的事务体：先按请求编号去重，再检查持仓数、余额和资金池容量，扣款、锁定赔付并写入挂单。 |  |
| <a id="u-222f671abb"></a>L642–646 | 函数 | `async ownActivePosition(conn, playerId, id)` | 按编号取属于该玩家的持仓，不存在或不属于本人时抛 404。 | → [`HttpError`](#u-3d8d4af116)<br>← [`closePosition`](#u-f2f544da16) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-f2f544da16"></a>L649–658 | 函数 | `async closePosition(session, body = {})` | 登记平仓申请，由下一跳成交；已了结的持仓重复提交无副作用。 | → [`requireMarket`](#u-0d7d1a6f53) [`withTransaction`](#u-a1db5820a4) [`ownActivePosition`](#u-222f671abb)<br>← [`app.post('/api/market_close')`](#u-4d1f791cc3) |
| <a id="u-75818426f6"></a>L651–657 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `closePosition` 的事务体：确认归属后把未了结持仓标记为待平仓。 |  |
| <a id="u-96cafb58a8"></a>L661–672 | 函数 | `async protectPosition(session, body = {})` | 修改或取消未了结持仓的止盈止损价。 | → [`requireMarket`](#u-0d7d1a6f53) [`optionalPrice`](#u-13ca09dc65) [`withTransaction`](#u-a1db5820a4) [`ownActivePosition`](#u-222f671abb) [`HttpError`](#u-3d8d4af116) [`checkProtection`](#u-aade3d4dfc)<br>← [`app.post('/api/market_protect')`](#u-10c2672759) |
| <a id="u-222002b26c"></a>L665–671 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `protectPosition` 的事务体：确认归属且未了结，校验价格方向后更新止盈止损。 |  |
| <a id="u-fcb62c32c2"></a>L678–732 | 函数 | `async tradeSpot(session, body = {})` | 囤股买卖入口：买入按缘元金额立即扣款并锁定赔付，卖出按持股百分比登记，都等下一跳成交。以玩家和 `request_id` 去重，同一标的同时只允许一笔未成交订单。 | → [`requireMarket`](#u-0d7d1a6f53) [`requireRequestId`](#u-2f35ab6fd5) [`defOf`](#u-0b379ad887) [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`readBalance`](#u-8e3ec56312) …+8<br>← [`app.post('/api/market_spot')`](#u-de0475aaf5) |
| <a id="u-6ee54e5c72"></a>L690–731 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `tradeSpot` 的事务体：先按请求编号去重并检查有无未成交订单；买入检查余额与容量后扣款、锁定赔付，卖出确认有持股，最后写入待成交订单。 |  |
| <a id="u-9fd9d277f7"></a>L735–747 | 函数 | `async forfeitPositions(conn, playerId)` | 注销游客前把其未了结保证金、囤股成本和待成交买单转入资金池并释放锁定，避免级联删除后账目不平。 | → [`read`](#u-ae417fc129) [`loadPool`](#u-3d0b3a6019) [`lockedReserve`](#u-b12cf41790) [`savePool`](#u-538f1777b4)<br>← [`deleteGuestAccount`](#u-e75bc83637) |
| <a id="u-ae417fc129"></a>L736 | 函数 | ↳ `async read(sql)` | `forfeitPositions` 内的查询助手：按玩家执行汇总语句并取出 `total`。 | ← [`forfeitPositions`](#u-9fd9d277f7) |
| <a id="u-020940dbe7"></a>L749 | 注释 | `---------- 查询 ----------` |  |  |
| <a id="u-5d2e83f60f"></a>L751 | 函数 | `round(value, digits = 2)` | 按指定小数位四舍五入，默认两位。 | ← [`px`](#u-65fc39370a) [`toYuan`](#u-9bcac4d3ad) [`holdingView`](#u-a25c84dd77) [`positionView`](#u-4546ba81b4) |
| <a id="u-65fc39370a"></a>L752 | 函数 | `px(value)` | 价格输出格式化为三位小数，空值返回 `null`。 | → [`round`](#u-5d2e83f60f)<br>← [`holdingView`](#u-a25c84dd77) [`soldView`](#u-36f3bd123a) [`positionView`](#u-4546ba81b4) [`barView`](#u-fef2d895cb) [`marketTrends`](#u-e1e2c18d3a) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-9bcac4d3ad"></a>L753 | 函数 | `toYuan(milli)` | 把厘换算成保留两位小数的缘元。 | → [`round`](#u-5d2e83f60f)<br>← [`harvestedYuan`](#u-078e104191) [`soldView`](#u-36f3bd123a) [`positionView`](#u-4546ba81b4) [`traderView`](#u-2186660276) [`marketSnapshot`](#u-ec307bbbea) [`view`](#u-e0c23dbf06) …+1 |
| <a id="u-078e104191"></a>L755 | 函数 | `harvestedYuan(pool)` | 计算股市累计从玩家手里收走的缘元：资金池余额、已销毁、返还基金和已发放返还之和减去初始资金。只有运维用的 `marketStatus` 使用。 | → [`toYuan`](#u-9bcac4d3ad)<br>← [`marketStatus`](#u-875c363df1) |
| <a id="u-a25c84dd77"></a>L757–771 | 函数 | `holdingView(row, level)` | 把持股行转换成接口字段：股数、成本、均价、现在全部卖出的到手金额、净盈亏和自动卖出价。 | → [`valueHolding`](#u-05dbdefda5) [`defOf`](#u-0b379ad887) [`round`](#u-5d2e83f60f) [`px`](#u-65fc39370a)<br>← [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-53e2ff673d"></a>L773 | 函数 | `spotOrderView(row)` | 把待成交的囤股订单转换成接口字段：标的、买卖动作和金额或百分比。 | → [`defOf`](#u-0b379ad887) |
| <a id="u-36f3bd123a"></a>L776–786 | 函数 | `soldView(row)` | 把已成交的囤股卖出记录转换成历史条目，`key` 以 `s` 开头，与杠杆记录区分。 | → [`defOf`](#u-0b379ad887) [`toYuan`](#u-9bcac4d3ad) [`px`](#u-65fc39370a) |
| <a id="u-4546ba81b4"></a>L788–817 | 函数 | `positionView(row)` | 把杠杆持仓行转换成接口字段（`key` 以 `p` 开头）：已了结的给出场价、原因和净盈亏，持仓中的按现价给出预估净盈亏、费用和强平价。 | → [`defOf`](#u-0b379ad887) [`px`](#u-65fc39370a) [`toYuan`](#u-9bcac4d3ad) [`valuePosition`](#u-83161da340) [`round`](#u-5d2e83f60f) [`liquidationPrice`](#u-563cb429c4) |
| <a id="u-2186660276"></a>L820–831 | 函数 | `traderView(row, level)` | 把战绩行转换成接口字段：累计盈亏、最高盈利、笔数，以及按传入等级算出的杠杆费率、囤股费率和抽成。等级和升级门槛不下发；没有战绩时按零处理。 | → [`toYuan`](#u-9bcac4d3ad)<br>← [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-fef2d895cb"></a>L833 | 函数 | `barView(bar)` | 把一根 K 线转换成 `[t, o, h, l, c, v]` 数组。 | → [`px`](#u-65fc39370a)<br>← [`marketBars`](#u-0a050d4552) |
| <a id="u-0a050d4552"></a>L835–844 | 函数 | `async marketBars(code, tf, after)` | 读取某标的某周期从 `after` 起的已完成 K 线，并接上内存里正在形成的一根。 | → [`query`](#u-6b241a7273) [`barView`](#u-fef2d895cb)<br>← [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-e1e2c18d3a"></a>L847–863 | 函数 | `async marketTrends()` | 取全部标的的当日走势，给行情列表画迷你图：读当天 5 分钟收盘价，按 `TREND_POINTS` 抽稀，首点固定为开盘价，末点为现价。返回以代码为键的数组。 | → [`nowSec`](#u-7ef54d3d0b) [`query`](#u-6b241a7273) [`px`](#u-65fc39370a)<br>← [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-e91dd2c1d2"></a>L848 | 回调 | ↳ `SYMBOLS.map(fn) callback(def)` | （内联小回调） |  |
| <a id="u-85c7a6e626"></a>L851 | 回调 | ↳ `codes.map(fn) callback()` | （内联小回调） |  |
| <a id="u-fc9d998df4"></a>L854 | 回调 | ↳ `codes.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-3a68382cd2"></a>L856–862 | 回调 | ↳ `codes.map(fn) callback(code)` | 把单个标的的收盘价序列抽稀，并补上开盘价和现价。 |  |
| <a id="u-2705deae5c"></a>L860 | 回调 | 　↳ `list.filter(fn) callback(close, index)` | （内联小回调） |  |
| <a id="u-ec307bbbea"></a>L866–943 | 函数 | `async marketSnapshot(session, body = {})` | 行情页主接口：`trends` 为真时附带全部标的的当日走势；一次返回报价、K 线、复盘标记、杠杆持仓、囤股、待成交订单、合并历史、战绩与当前费率、快讯、NPC、财报夜、宏观和下单规则。不返回剧本内容、盯盘等级和资金池账目。 | → [`requireMarket`](#u-0d7d1a6f53) [`defOf`](#u-0b379ad887) [`marketBars`](#u-0a050d4552) [`marketTrends`](#u-e1e2c18d3a) [`query`](#u-6b241a7273) [`crowdReader`](#u-4333dfeb37) …+10<br>← [`app.post('/api/market_snapshot')`](#u-7b59ceffe5) |
| <a id="u-7e7f0b4ff2"></a>L889 | 函数 | ↳ `async execute(sql, params)` | 只读的连接替身，把 `query` 包装成事务连接的形状，让 `reserveRoom` 能在事务外复用。 | → [`query`](#u-6b241a7273) |
| <a id="u-2ff473368d"></a>L902–917 | 回调 | ↳ `SYMBOLS.map(fn) callback(def)` | `marketSnapshot` 对单个标的的报价转换：现价、当日涨跌、开盘价、成交量、当日高低价和散户做多占比（百分数）。 |  |
| <a id="u-eca5c1d18f"></a>L919 | 回调 | ↳ `held.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-3f45110cd2"></a>L921 | 回调 | ↳ `[...closed.map(positionView), ...sold.map(soldView)].sort(f…(a, b)` | （内联小回调） |  |
| <a id="u-cf9d24ef23"></a>L927 | 回调 | ↳ `M.earnings.leads.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-68c256220a"></a>L946–963 | 函数 | `async marketRank(session)` | 返回本周盈利榜和亏损榜各 10 人及自己的战绩，连同 `players` 表取昵称和头像编号，没取昵称的用 `ownerLabel` 匿名；只排名，不发奖励。 | → [`requireMarket`](#u-0d7d1a6f53) [`weekKey`](#u-28d27eeb57) [`nowSec`](#u-7ef54d3d0b) [`profileColumns`](#u-da4d0cddf4) [`query`](#u-6b241a7273) [`view`](#u-e0c23dbf06)<br>← [`app.post('/api/market_rank')`](#u-46aebfb19f) |
| <a id="u-e0c23dbf06"></a>L955–961 | 函数 | ↳ `view(row)` | `marketRank` 里把战绩行转换成榜单项：显示名、头像编号、盈亏、笔数和是否本人。 | → [`ownerLabel`](#u-3b320a2c77) [`toYuan`](#u-9bcac4d3ad)<br>← [`marketRank`](#u-68c256220a) |
| <a id="u-875c363df1"></a>L966–983 | 函数 | `async marketStatus()` | 运维用的资金池账目汇总，含返还基金、杠杆持仓数和囤股数，供 `app/admin.js market-status` 打印；未初始化时返回 `null`。 | → [`query`](#u-6b241a7273) [`toYuan`](#u-9bcac4d3ad) [`harvestedYuan`](#u-078e104191)<br>← [`try`](#u-64e9367b24) |

### `app/password.js` <a id="f-f02d9e2d0f"></a>

> 密码与恢复码的密码学工具，只依赖 Node 内置模块 `node:crypto` 和 `node:util`（仅用其 `promisify` 包装 `crypto.scrypt`），不碰数据库。导出 `hashPassword`/`verifyPassword`（scrypt，存储格式 `scrypt$N$r$p$salt$hash`，盐和散列为 base64）以及恢复码的生成、规范化和 SHA-256 散列（`makeRecoveryCode`、`normalizeRecoveryCode`、`recoveryCodeHash`）。全部导出仅被 `app/auth.js` 使用（登录、注册、重置密码、签发恢复码）。

- 类型 js · 69 行 · 1,986 字节 · blob `8350bbdfb6` · 解析：acorn (module) · 索引单元 14
- 被引用：[`app/auth.js`](#f-e8a50a699f)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f8a2bc7712"></a>L1 | `node:crypto` | `crypto` | 外部模块 |
| <a id="u-1e4ffb38bd"></a>L2 | `node:util` | `promisify` | 外部模块 |

**导出**：[`hashPassword`](#u-c3789c9373)、[`verifyPassword`](#u-7de5a0e5c8)、[`makeRecoveryCode`](#u-e739e5c145)、[`normalizeRecoveryCode`](#u-c8285dbf44)、[`recoveryCodeHash`](#u-c470ae61c1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-01da2aa88b"></a>L4 | const | `scryptAsync` | `crypto.scrypt` 的 Promise 化版本（`promisify`），供 `hashPassword` 和 `verifyPassword` 以 `await` 方式做密钥派生，避免同步 scrypt 阻塞事件循环。 |  |
| <a id="u-a463d19ee9"></a>L6 | const | `SCRYPT_N` | scrypt 的 CPU/内存成本参数 N = 16384（2^14）。生成新散列时使用并写进存储串的第 2 段；校验时读取存储串里的值而非此常量，所以调整它不会让旧密码失效。 |  |
| <a id="u-16b5d7385e"></a>L7 | const | `SCRYPT_R` | scrypt 的块大小参数 r = 8，生成新散列时使用并写进存储串第 3 段（与 N=16384 搭配约占 16 MiB 内存）。 |  |
| <a id="u-51cebf36f7"></a>L8 | const | `SCRYPT_P` | scrypt 的并行度参数 p = 1，生成新散列时使用并写进存储串第 4 段。 |  |
| <a id="u-915f49a66f"></a>L9 | const | `KEY_LENGTH` | 新生成的密码散列的派生密钥长度：64 字节。仅 `hashPassword` 使用；`verifyPassword` 以存储串里解出的散列长度为准。 |  |
| <a id="u-d0a516e7e0"></a>L10 | const | `MAX_MEM` | 传给 scrypt 的 `maxmem` 上限：64 MiB（Node 默认 32 MiB）。`hashPassword` 和 `verifyPassword` 都使用；校验时若存储串里的参数所需内存超过它，scrypt 抛错并被当作校验失败。 |  |
| <a id="u-c3789c9373"></a>L12–21 | 函数 | `async hashPassword(password)` | 用 scrypt 生成密码散列：16 字节随机盐、参数 `SCRYPT_N`/`SCRYPT_R`/`SCRYPT_P`、输出 64 字节，返回形如 `scrypt$16384$8$1$<salt base64>$<hash base64>` 的自描述字符串，存入 `accounts.password_hash`。被 `registerAccount`、`resetPassword` 使用，`login` 在账号不存在时也调用一次来拉平响应耗时。 | ← [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`resetPassword`](#u-a4d1f9b498) |
| <a id="u-7de5a0e5c8"></a>L23–49 | 函数 | `async verifyPassword(password, stored)` | 校验明文密码与存储串是否匹配，返回布尔值且从不抛错：入参非字符串、存储串不是 6 段 `$` 分隔或前缀不是 `scrypt`、scrypt 派生出错都返回 `false`。按存储串里的 N/r/p 和盐重新派生同等长度的密钥，用 `crypto.timingSafeEqual` 做常数时间比较。仅被 `login` 调用。 | ← [`login`](#u-f53ca726ec) |
| <a id="u-551f54f77f"></a>L51 | const | `RECOVERY_ALPHABET` | 恢复码随机部分的字符表：32 个字符（大写字母去掉 `I`、`O`，数字去掉 `0`、`1`），避免人工抄写时混淆，每个字符正好 5 比特。仅 `makeRecoveryCode` 使用。 |  |
| <a id="u-e739e5c145"></a>L53–60 | 函数 | `makeRecoveryCode()` | 生成一个恢复码：固定前缀 `RIPR` 加 28 个用 `crypto.randomInt` 从 `RECOVERY_ALPHABET` 抽取的字符（约 140 比特熵），返回 `{ compact, formatted }`——`compact` 是 32 字符无分隔形式（用于算散列），`formatted` 是 `RIPR-XXXX-XXXX-…`（7 组、每组 4 字符）的展示形式。被 `issueRecoveryCode` 调用。 | ← [`issueRecoveryCode`](#u-c4b14c6ac0) |
| <a id="u-c8285dbf44"></a>L62–65 | 函数 | `normalizeRecoveryCode(value)` | 把用户输入的恢复码规范化：去掉所有空白和连字符 `-` 并转大写；非字符串返回空串 `''`。`resetPassword` 用它把展示形式还原成紧凑形式后再做格式校验和散列比对。 | ← [`resetPassword`](#u-a4d1f9b498) |
| <a id="u-c470ae61c1"></a>L67–69 | 函数 | `recoveryCodeHash(value)` | 对恢复码（应传入紧凑形式）计算 SHA-256 十六进制散列，对应 `recovery_codes.code_hash` 列；签发（`issueRecoveryCode`）和核销（`resetPassword`）两端都用它，实现与 `util.js` 的 `sha256Hex` 相同。 | ← [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) |

### `app/profile.js` <a id="f-cac0d9f37d"></a>

> 玩家资料：昵称和头像。昵称、头像编号存在存档的 `profile` 字段，图片存在 `avatars` 表。导出 `saveProfile`、`sendAvatar`、`clearProfile`，以及全站统一的显示名 `ownerLabel`、`profileOf` 和取资料的 SQL 片段 `profileColumns`，被 `server.js`、`showcase.js`、`market.js`、`farm.js`、`admin.js` 使用。

- 类型 js · 87 行 · 4,710 字节 · blob `57ec80f846` · 解析：acorn (module) · 索引单元 16
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/farm.js`](#f-91f4013c4d)、[`app/market.js`](#f-e2b32bc91f)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8b75cc9fd3"></a>L7 | `./db.js` | `query, withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-3e6d021d67"></a>L8 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-4565288721"></a>L9 | `./util.js` | `randomToken` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`ownerLabel`](#u-3b320a2c77)、[`profileOf`](#u-68fed1d0e2)、[`profileColumns`](#u-da4d0cddf4)、[`saveProfile`](#u-065404bd39)、[`clearProfile`](#u-63e3433cb2)、[`sendAvatar`](#u-9b393dffc5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-83abaaf442"></a>L11 | const | `NICKNAME_MAX` | 昵称的字数上限（按字符算）；前端 `profile-edit.js` 里有同样的限制。 |  |
| <a id="u-044beaaef0"></a>L12 | const | `AVATAR_BYTES` | 头像图片的大小上限 200 KB，用来限制 Base64 文本的长度。 |  |
| <a id="u-105d1111c2"></a>L13 | const | `AVATAR_SIDE` | 头像边长允许的范围：64 到 512 像素。 |  |
| <a id="u-3b320a2c77"></a>L16–20 | 函数 | `ownerLabel(playerId, nickname = '')` | 生成对外显示的玩家名：有昵称就用昵称，否则取玩家编号的字母数字最后 4 位大写拼成 `PASS-XXXX`；编号为空时返回 `PASS-OWNER`。展示页、周榜、爆仓快讯和农庄好友共用。 | ← [`load`](#u-2b416e7a57) [`named`](#u-cdea34ddff) [`nameOf`](#u-4a6c293a87) [`view`](#u-e0c23dbf06) [`saveProfile`](#u-065404bd39) [`showcasePayload`](#u-04acfd3ac6) |
| <a id="u-68fed1d0e2"></a>L22 | 函数 | `profileOf(state)` | 从存档取出 `{ nickname, avatar }`，缺的补空字符串；`avatar` 是图片的随机编号。 | ← [`load`](#u-2b416e7a57) [`saveProfile`](#u-065404bd39) [`showcasePayload`](#u-04acfd3ac6) |
| <a id="u-da4d0cddf4"></a>L25 | 函数 | `profileColumns(alias)` | 返回一段 SQL 列表达式，从指定别名的 `players.state_json` 里取昵称和头像编号；别名只由代码写死，不接受外部输入。 | ← [`socialOf`](#u-9269ff3cc5) [`nameOf`](#u-4a6c293a87) [`marketRank`](#u-68c256220a) |
| <a id="u-9eac466d46"></a>L28–35 | 函数 | `cleanNickname(raw)` | 整理昵称：非字符串报错；空白统一成单个空格，去掉控制、零宽、改变文字方向的字符和看不见的填充字符，再检查字数、是否只有空白、组合符号是否过多。返回空字符串表示不用昵称。 | → [`HttpError`](#u-3d8d4af116)<br>← [`saveProfile`](#u-065404bd39) |
| <a id="u-10987d38d7"></a>L38–47 | 函数 | `jpegSize(data)` | 从 JPEG 数据的分段里读出宽高；文件头不对或找不到尺寸段时返回 `null`。 | ← [`readAvatar`](#u-8a3c5b047d) |
| <a id="u-8a3c5b047d"></a>L50–56 | 函数 | `readAvatar(raw)` | 把上传的 Base64 解成图片数据；过大、不是 JPEG、不是正方形或边长超出 `AVATAR_SIDE` 都抛 400。 | → [`HttpError`](#u-3d8d4af116) [`jpegSize`](#u-10987d38d7)<br>← [`saveProfile`](#u-065404bd39) |
| <a id="u-065404bd39"></a>L59–78 | 函数 | `async saveProfile(session, body)` | `POST /api/profile` 的处理：改昵称和头像，没传的项不动，`avatar` 传 `null` 表示恢复默认。先校验输入，再在事务里写库，返回新的资料和显示名。 | → [`cleanNickname`](#u-9eac466d46) [`readAvatar`](#u-8a3c5b047d) [`withTransaction`](#u-a1db5820a4) [`HttpError`](#u-3d8d4af116) [`profileOf`](#u-68fed1d0e2) [`randomToken`](#u-809d558bb3) …+1<br>← [`clearProfile`](#u-63e3433cb2) [`app.post('/api/profile')`](#u-9ee06efb41) |
| <a id="u-35dd47f767"></a>L62–77 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `saveProfile` 的事务体：读出现有资料，换头像时先删旧图再用新的随机编号插入 `avatars`，然后只更新存档的 `profile` 字段并把版本号加 1，不动余额等其他内容。 |  |
| <a id="u-63e3433cb2"></a>L81 | 函数 | `clearProfile(playerId)` | 清空一位玩家的昵称和头像，由命令行 `clear-profile` 调用。 | → [`saveProfile`](#u-065404bd39)<br>← [`try`](#u-64e9367b24) |
| <a id="u-9b393dffc5"></a>L83–87 | 函数 | `async sendAvatar(token, reply)` | 按随机编号取头像图片并以 JPEG 返回，允许浏览器长期缓存（换头像编号会变）；找不到抛 404。 | → [`query`](#u-6b241a7273) [`HttpError`](#u-3d8d4af116)<br>← [`app.get('/api/avatar/:token')`](#u-10dd98071a) |

### `app/release.js` <a id="f-39429b437c"></a>

> 安卓安装包的发布信息与下载。读取 `releaseDir` 里的 `release.json` 和安装包，每次请求现读，换文件就算发布，不用重启。由 `server.js` 的两条 GET 路由使用。

- 类型 js · 38 行 · 1,547 字节 · blob `0d3b18303e` · 解析：acorn (module) · 索引单元 7
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/server.js`](#f-75230ab44c)、[`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210)
- 引用：[`android/build.mjs`](10-deploy-meta.md#f-d790f97635)、[`app/config.js`](#f-ac5176d362)、[`app/errors.js`](#f-e9332ddcda)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-54ba63280f"></a>L5 | `node:fs/promises` | `fs` | 外部模块 |
| <a id="u-9da6b6261e"></a>L6 | `node:path` | `path` | 外部模块 |
| <a id="u-a2da73029d"></a>L7 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |
| <a id="u-f304700c8e"></a>L8 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |

**导出**：[`currentRelease`](#u-f1879ddc2a)、[`releaseInfo`](#u-7ba1f01cee)、[`sendApk`](#u-94f33186a7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f1879ddc2a"></a>L11–21 | 函数 | `async currentRelease()` | 读取 `releaseDir` 里的 `release.json`，返回安装包路径、版本号、版本名、更新说明和实际文件大小。没发布过或安装包不存在时返回 `null`，内容损坏则抛错。文件名只取最后一段，不能指向目录以外。 | ← [`releaseInfo`](#u-7ba1f01cee) [`sendApk`](#u-94f33186a7) |
| <a id="u-7ba1f01cee"></a>L24–29 | 函数 | `async releaseInfo()` | 返回给客户端的版本信息 `{ release }`，去掉了服务器上的路径；没发布时 `release` 为 `null`。 | → [`currentRelease`](#u-f1879ddc2a)<br>← [`app.get('/api/app_release')`](#u-0a73ea9224) |
| <a id="u-94f33186a7"></a>L31–38 | 函数 | `async sendApk(reply)` | 把安装包作为附件发给浏览器或 APP；没发布时抛 404。 | → [`currentRelease`](#u-f1879ddc2a) [`HttpError`](#u-3d8d4af116)<br>← [`app.get('/api/app_download')`](#u-ea9652a6be) |

### `app/server.js` <a id="f-75230ab44c"></a>

> 后端进程入口（`npm start`、systemd 的 `ark-game.service` 都执行 `node app/server.js`）：创建 Fastify 实例，装上自定义 JSON 解析器和统一响应头，声明全部 HTTP 路由（`GET /healthz`、`GET /api/catalog`、`GET /api/app_release`、`GET /api/app_download`、`GET /api/public_showcase/:player`、`GET /api/avatar/:token` 以及一组 `POST /api/*`），再注册 404/错误处理、`SIGINT`/`SIGTERM` 优雅退出，并用顶层 `await` 探测数据库后开始监听。路由处理器本身很薄：鉴权与账号委托 `auth.js`，抽卡委托 `draw.js`，展示委托 `showcase.js`，模拟股市委托 `market.js`，农庄委托 `farm.js`，签到与低保委托 `welfare.js`，昵称与头像委托 `profile.js`，安装包委托 `release.js`，卡池目录委托 `catalog.js`，尚未实现的功能由 `stubs.js` 返回空数据或落到兜底的 501。线上由 nginx 把 `/_v024/minigames/pass/api/` 反向代理到本进程的 `/api/`，前端 `public/_v024/minigames/pass/app.js` 的 `api()` 是主要调用方。

- 类型 js · 359 行 · 11,925 字节 · blob `b9122fae57` · 解析：acorn (module) · 索引单元 122
- 被引用：[`app/dev.js`](#f-533c6ec596)、[`package.json`](10-deploy-meta.md#f-7030d0b2f7)
- 引用：[`app/auth.js`](#f-e8a50a699f)、[`app/catalog.js`](#f-46d4d69acf)、[`app/config.js`](#f-ac5176d362)、[`app/db.js`](#f-c18ecdc614)、[`app/draw.js`](#f-4d730287a9)、[`app/errors.js`](#f-e9332ddcda)、[`app/farm.js`](#f-91f4013c4d)、[`app/limits.js`](#f-5a5c51a8c6)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/release.js`](#f-39429b437c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/state.js`](#f-607e749407)、[`app/stubs.js`](#f-1b08db705e)、[`app/util.js`](#f-232b5e880d)、[`app/welfare.js`](#f-3d3e3342a2)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b1c6d2f689"></a>L1 | `fastify` | `Fastify` | 外部模块 |
| <a id="u-72e2ced8a0"></a>L2 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |
| <a id="u-a1ef27e4aa"></a>L3 | `./db.js` | `closeDb, query` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-1436e058b3"></a>L4 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-613e9f219c"></a>L5 | `./limits.js` | `checkRate` | [`app/limits.js`](#f-5a5c51a8c6) |
| <a id="u-cd0b5bdcd6"></a>L6 | `./catalog.js` | `getCatalogPayload, quoteKeysForSeries` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-cec2e4a0b1"></a>L7 | `./draw.js` | `draw, setAutoSell` | [`app/draw.js`](#f-4d730287a9) |
| <a id="u-783a60d82f"></a>L8 | `./farm.js` | `farmAction, farmSocial, farmState, readInbox, setFollow, stealCrop, visitFarm` | [`app/farm.js`](#f-91f4013c4d) |
| <a id="u-1f02de059a"></a>L9–18 | `./market.js` | `closePosition, marketRank, marketSnapshot, openPosition, protectPosition, startMarket, stopMarket, tradeSpot` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-1b4cda276b"></a>L19 | `./profile.js` | `saveProfile, sendAvatar` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-c95152886e"></a>L20 | `./release.js` | `releaseInfo, sendApk` | [`app/release.js`](#f-39429b437c) |
| <a id="u-6562c8855c"></a>L21 | `./showcase.js` | `getPublicShowcase, setShowcase` | [`app/showcase.js`](#f-0bc54b6e4c) |
| <a id="u-12a0a19810"></a>L22–34 | `./auth.js` | `checkPlayerHeader, clearSessionCookie, createGuest, deleteGuestAccount, getSessionDetailed, login, logout, registerAccount, requireSession, resetPassword, setSessionCookie` | [`app/auth.js`](#f-e8a50a699f) |
| <a id="u-a5abf48526"></a>L35 | `./state.js` | `applyDynamicState, parseState, publicState` | [`app/state.js`](#f-607e749407) |
| <a id="u-9698c301cb"></a>L36–41 | `./stubs.js` | `broadcastsResponse, portfolioPulseResponse, serialLookupResponse, systemStockResponse` | [`app/stubs.js`](#f-1b08db705e) |
| <a id="u-a5b738d1ea"></a>L42 | `./util.js` | `nowSec` | [`app/util.js`](#f-232b5e880d) |
| <a id="u-1bbf9930b2"></a>L43 | `./welfare.js` | `claimCheckin, claimRelief, welfareStatus` | [`app/welfare.js`](#f-3d3e3342a2) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8690d7942e"></a>L45–50 | const | `app` | 全局唯一的 Fastify 实例：日志级别取 `config.logLevel`，`trustProxy` 取 `config.trustProxy`（决定 `req.ip`/`req.protocol` 是否信任 nginx 转发头），请求体上限取 `config.bodyLimit`（默认 2 MiB，超出走 413）。`disableRequestLogging: true` 关掉了每个请求的自动访问日志，只保留代码里显式写的日志。 |  |
| <a id="u-f64a0a016b"></a>L52 | 语句 | `app.removeAllContentTypeParsers()` | 移除 Fastify 内置的 `application/json` 和 `text/plain` 解析器，为下一句注册自定义 JSON 解析器让路。副作用是带请求体但 `Content-Type` 不是 JSON 的请求会得到 415，被错误处理器转成 `{ error: '请求格式错误。' }`。 |  |
| <a id="u-88f703c5a5"></a>L53–64 | 语句 | `app.addContentTypeParser('application/json')` | 自定义 `application/json` 解析器（按字符串读入请求体）：空请求体或全是空白时解析为 `{}`，否则 `JSON.parse`；解析失败时把 `error.statusCode` 设为 400，最终由错误处理器返回 `{ error: '请求格式错误。' }`。它不保证结果是对象（合法的 `null`、数组也会通过），所以各路由都用 `req.body \|\| {}` 或 `req.body?.x` 取值。 |  |
| <a id="u-2bf3409af8"></a>L53–64 | 回调 | ↳ `app.addContentTypeParser('application/json') callback(req, body, done)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-478d3831a4"></a>L66–70 | 语句 | `app.addHook('onSend')` | `onSend` 钩子：给每一个响应（包括错误和 404）加上 `Cache-Control: no-store`（头像这类已自己设了缓存头的除外） 和 `X-Content-Type-Options: nosniff`，响应体原样返回。 |  |
| <a id="u-9115185a9e"></a>L66–70 | 回调 | ↳ `async app.addHook('onSend') callback(req, reply, payload)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c6c4c0ad9d"></a>L72–79 | 函数 | `stateForSession(session)` | 把会话行里的 `state_json` 解析成存档对象，再用 `applyDynamicState` 补上动态字段（`player`、`account.registered`、`account.email_hint`、`server_time`、`day`、`reset_at` 等，并删掉旧版托盘相关字段），经 `publicState` 去掉农庄存档后返回，入参是 `requireSession` 返回的会话行。只在内存里加工、不写库；仅被 `POST /api/state` 使用。 | → [`parseState`](#u-dd31a95096) [`publicState`](#u-081bed2479) [`applyDynamicState`](#u-7b55c6c3a8) [`nowSec`](#u-7ef54d3d0b)<br>← [`app.post('/api/state')`](#u-f15a02774b) |
| <a id="u-792480ca3d"></a>L81 | 语句 | `app.get('/healthz')` | `GET /healthz`：存活探针，固定返回 `{ ok: true }`，不鉴权也不访问数据库。nginx 把站点根下的 `/healthz` 原样转发到这里。 |  |
| <a id="u-11753ecd54"></a>L81 | 回调 | ↳ `async app.get('/healthz') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f15a02774b"></a>L86–89 | 语句 | `app.post('/api/state')` | `POST /api/state`：要求有效会话（否则 `requireSession` 抛 401；`X-RI-Player` 头与会话玩家不一致时抛 412），返回 `stateForSession` 加工后的完整存档 JSON。它不会再为匿名访客自动创建游客存档。前端 `loadSession()`、`refreshState()` 以及绑定账号后的刷新都调用它。 | → [`requireSession`](#u-c8483a0a2f) [`stateForSession`](#u-c6c4c0ad9d) |
| <a id="u-372c2c9da7"></a>L86–89 | 回调 | ↳ `async app.post('/api/state') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9ac5d1631e"></a>L91–101 | 语句 | `app.post('/api/guest')` | `POST /api/guest`：显式的游客入口，按 IP 限流后调用 `createGuest(req)`——缺少合法的 `X-RI-Device` 头时抛 400；同一设备已有未绑定账号的游客存档则复用，否则新建 `players`、`guest_devices` 记录——并总是新建一条 `sessions` 记录。随后用 `setSessionCookie` 写入会话 Cookie，返回经 `applyDynamicState` 加工、`publicState` 去掉农庄的存档（`email` 为 `null`），另带 `resumed` 和 `starter` 供前端提示。前端「游客进入」和入口页注册流程（先建游客再调 `/api/register`）都会调用。 | → [`checkRate`](#u-53478323f0) [`createGuest`](#u-ac08392931) [`setSessionCookie`](#u-2212628467) [`parseState`](#u-dd31a95096) [`publicState`](#u-081bed2479) [`applyDynamicState`](#u-7b55c6c3a8) …+1 |
| <a id="u-8a573c27e8"></a>L91–101 | 回调 | ↳ `async app.post('/api/guest') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9ee06efb41"></a>L104–108 | 语句 | `app.post('/api/profile')` | `POST /api/profile`：登录后修改昵称和头像，10 分钟最多 30 次，交给 `saveProfile`。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0) [`saveProfile`](#u-065404bd39) |
| <a id="u-2f3b323cb2"></a>L104–108 | 回调 | ↳ `async app.post('/api/profile') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-10dd98071a"></a>L109 | 语句 | `app.get('/api/avatar/:token')` | `GET /api/avatar/:token`：按随机编号返回头像图片，不需要登录。 | → [`sendAvatar`](#u-9b393dffc5) |
| <a id="u-7bc55cbdf5"></a>L109 | 回调 | ↳ `app.get('/api/avatar/:token') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2c3c8e1738"></a>L114–125 | 语句 | `app.post('/api/quotes')` | `POST /api/quotes`：要求有效会话；请求体 `series` 必须是非负整数，否则 400「参数错误。」，期数不存在则 400「期数不存在。」（`0` 表示全部期）。由于市场功能未实现，对该期每个卡牌 key 都返回空报价 `{ trend: [], count: 0, low: null }`，整体为 `{ series, server_time, quotes }`。这是为旧版落地页会话探测和行情页保留的接口，当前仓库里的前端 `app.js` 没有调用它。 | → [`requireSession`](#u-c8483a0a2f) [`HttpError`](#u-3d8d4af116) [`quoteKeysForSeries`](#u-af83f7f1be) [`nowSec`](#u-7ef54d3d0b) |
| <a id="u-577f7997a2"></a>L114–125 | 回调 | ↳ `async app.post('/api/quotes') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-236430ebe0"></a>L127 | 语句 | `app.get('/api/catalog')` | `GET /api/catalog`：无需登录，返回 `getCatalogPayload()` 的 `{ tiers, issues, cards }`（四档品质、各期卡牌 key 列表、全部卡牌元数据）。前端 `loadCatalog()` 和设计脚本 `design/card3d-all/build-cards.mjs` 都从这里取卡池资料。 | → [`getCatalogPayload`](#u-d017d94f8e) |
| <a id="u-1689fe0e72"></a>L127 | 回调 | ↳ `async app.get('/api/catalog') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0a73ea9224"></a>L130 | 语句 | `app.get('/api/app_release')` | `GET /api/app_release`：查当前发布的安卓版本，不需要登录。由前端 `update.js` 调用。 | → [`releaseInfo`](#u-7ba1f01cee) |
| <a id="u-5bc35a431f"></a>L130 | 回调 | ↳ `async app.get('/api/app_release') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ea9652a6be"></a>L131 | 语句 | `app.get('/api/app_download')` | `GET /api/app_download`：下载安卓安装包，不需要登录。网页上的下载入口和 APP 的 `Updater` 都用它。 | → [`sendApk`](#u-94f33186a7) |
| <a id="u-d31e3fc622"></a>L131 | 回调 | ↳ `async app.get('/api/app_download') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-70835b1872"></a>L133–136 | 语句 | `app.post('/api/draw')` | `POST /api/draw`：要求有效会话，把请求体交给 `draw.js` 的 `draw(session, body)`；该函数靠 `request_id` 做幂等，在事务内扣费、生成通行证实例并更新 `players.state_json`。成功返回 `{ results, new_unlocked, first_reward, cost, state }`；缺 `request_id`、卡池未开放、余额不足等返回 400，同一 `request_id` 内容不一致返回 409。由前端 `performDraw()` 调用。 | → [`requireSession`](#u-c8483a0a2f) [`draw`](#u-7ba9afb799) |
| <a id="u-2b676f175d"></a>L133–136 | 回调 | ↳ `async app.post('/api/draw') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ea71f12360"></a>L138–141 | 语句 | `app.post('/api/set_auto_sell')` | `POST /api/set_auto_sell`：要求有效会话，调用 `setAutoSell(session, body)`，把规范化后的自动回收配置写入存档的 `auto_sell_cfg`（同样需要 `request_id` 做幂等），返回 `{ state }`。启用自动回收却没有勾选任何品质时返回 400「至少要启用一个自动回收品质。」。 | → [`requireSession`](#u-c8483a0a2f) [`setAutoSell`](#u-80d1b27cfd) |
| <a id="u-ece736e8e9"></a>L138–141 | 回调 | ↳ `async app.post('/api/set_auto_sell') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-869777da29"></a>L143–146 | 语句 | `app.post('/api/showcase')` | `POST /api/showcase`：要求有效会话，调用 `setShowcase(session, body)` 设置或清除「我的展示」。`instance_id` 为空（`null`、空串或缺省）时删除 `state.showcase`，否则必须是玩家持有的实例（不存在返回 404，非数字返回 400）；写回 `players.state_json` 并把 `version` 加 1，返回 `{ showcase }`。 | → [`requireSession`](#u-c8483a0a2f) [`setShowcase`](#u-d146acc65d) |
| <a id="u-c2a3bb1c96"></a>L143–146 | 回调 | ↳ `async app.post('/api/showcase') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-637a13c0dd"></a>L148 | 语句 | `app.get('/api/public_showcase/:player')` | `GET /api/public_showcase/:player`：无需登录的公开展示接口，返回 `getPublicShowcase(req.params.player)` 的展示数据（`owner`、`custom`、`empty`、`item`、`card`）。玩家编号不符合 `/^[a-zA-Z0-9_-]{6,80}$/` 或查无此人时返回 404「没有找到这个展示。」；供公开分享页 `public/_v024/minigames/pass/showcase.js` 使用。 | → [`getPublicShowcase`](#u-23e8fcd965) |
| <a id="u-334cb67b0d"></a>L148 | 回调 | ↳ `async app.get('/api/public_showcase/:player') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7b59ceffe5"></a>L151–154 | 语句 | `app.post('/api/market_snapshot')` | `POST /api/market_snapshot`：要求有效会话，返回 `marketSnapshot` 的行情页数据，供前端每 2 秒轮询。 | → [`requireSession`](#u-c8483a0a2f) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-aaa7868af0"></a>L151–154 | 回调 | ↳ `async app.post('/api/market_snapshot') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a9f468a92b"></a>L156–160 | 语句 | `app.post('/api/market_open')` | `POST /api/market_open`：下单，要求有效会话，与止盈止损共用每分钟 120 次的限流，交给 `openPosition`。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0) [`openPosition`](#u-d351da34b9) |
| <a id="u-cee232ed6e"></a>L156–160 | 回调 | ↳ `async app.post('/api/market_open') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-de0475aaf5"></a>L163–167 | 语句 | `app.post('/api/market_spot')` | `POST /api/market_spot`：校验会话和频率后交给 `tradeSpot`，买入和卖出由 `body.action` 区分。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-4902f97ca1"></a>L163–167 | 回调 | ↳ `async app.post('/api/market_spot') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4d1f791cc3"></a>L169–172 | 语句 | `app.post('/api/market_close')` | `POST /api/market_close`：申请平仓或撤单，交给 `closePosition`；不限流，保证玩家随时能离场。 | → [`requireSession`](#u-c8483a0a2f) [`closePosition`](#u-f2f544da16) |
| <a id="u-4799eab048"></a>L169–172 | 回调 | ↳ `async app.post('/api/market_close') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-10c2672759"></a>L174–178 | 语句 | `app.post('/api/market_protect')` | `POST /api/market_protect`：修改止盈止损，要求有效会话并限流，交给 `protectPosition`。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-7a094df875"></a>L174–178 | 回调 | ↳ `async app.post('/api/market_protect') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-46aebfb19f"></a>L180–183 | 语句 | `app.post('/api/market_rank')` | `POST /api/market_rank`：要求有效会话，返回 `marketRank` 的本周盈亏榜。 | → [`requireSession`](#u-c8483a0a2f) [`marketRank`](#u-68c256220a) |
| <a id="u-208aaccc40"></a>L180–183 | 回调 | ↳ `async app.post('/api/market_rank') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-796b89f59e"></a>L186–190 | 函数 | `async farmCall(req, handler)` | 农庄接口的统一入口：要求登录、每分钟限 240 次，再把会话和请求体交给对应处理函数。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0)<br>← [`app.post('/api/farm/state')`](#u-95db4770e1) [`app.post('/api/farm/action')`](#u-350cbd916e) [`app.post('/api/farm/social')`](#u-3a287e961a) [`app.post('/api/farm/follow')`](#u-1679d4a33f) [`app.post('/api/farm/visit')`](#u-52d1fab516) [`app.post('/api/farm/steal')`](#u-fb5dbf4a31) …+1 |
| <a id="u-95db4770e1"></a>L191 | 语句 | `app.post('/api/farm/state')` | `POST /api/farm/state`：读取农庄并推进到当前时间，由 `farmState` 处理。 | → [`farmCall`](#u-796b89f59e) |
| <a id="u-7780f8d0e6"></a>L191 | 回调 | ↳ `app.post('/api/farm/state') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-350cbd916e"></a>L192 | 语句 | `app.post('/api/farm/action')` | `POST /api/farm/action`：执行一个农庄动作（`body.action` 指定），由 `farmAction` 处理。 | → [`farmCall`](#u-796b89f59e) |
| <a id="u-16fedf381d"></a>L192 | 回调 | ↳ `app.post('/api/farm/action') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3a287e961a"></a>L193 | 语句 | `app.post('/api/farm/social')` | `POST /api/farm/social`：读取好友与来访记录，由 `farmSocial` 处理；不把请求体传下去，因为它的第二个参数是时间。 | → [`farmCall`](#u-796b89f59e) [`farmSocial`](#u-2a1758f20c) |
| <a id="u-590b269e4e"></a>L193 | 回调 | ↳ `app.post('/api/farm/social') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4e0596913e"></a>L193 | 回调 | 　↳ `farmCall(req) callback(session)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1679d4a33f"></a>L194 | 语句 | `app.post('/api/farm/follow')` | `POST /api/farm/follow`：关注或取消关注一座农庄，由 `setFollow` 处理。 | → [`farmCall`](#u-796b89f59e) |
| <a id="u-ed56b767b9"></a>L194 | 回调 | ↳ `app.post('/api/farm/follow') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-52d1fab516"></a>L195 | 语句 | `app.post('/api/farm/visit')` | `POST /api/farm/visit`：查看互关好友的田地，由 `visitFarm` 处理。 | → [`farmCall`](#u-796b89f59e) |
| <a id="u-b098619d7b"></a>L195 | 回调 | ↳ `app.post('/api/farm/visit') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fb5dbf4a31"></a>L196 | 语句 | `app.post('/api/farm/steal')` | `POST /api/farm/steal`：摘走好友一点成熟作物，由 `stealCrop` 处理。 | → [`farmCall`](#u-796b89f59e) |
| <a id="u-9e9e2fcd4c"></a>L196 | 回调 | ↳ `app.post('/api/farm/steal') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b5bc708970"></a>L197 | 语句 | `app.post('/api/farm/inbox_read')` | `POST /api/farm/inbox_read`：把来访记录标为已读，由 `readInbox` 处理；同样不传请求体。 | → [`farmCall`](#u-796b89f59e) [`readInbox`](#u-60c83c0335) |
| <a id="u-6b2c00969d"></a>L197 | 回调 | ↳ `app.post('/api/farm/inbox_read') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-af56446fd3"></a>L197 | 回调 | 　↳ `farmCall(req) callback(session)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bb29a43ca6"></a>L200–203 | 语句 | `app.post('/api/welfare')` | `POST /api/welfare`：返回当前玩家的签到与低保状态。 | → [`requireSession`](#u-c8483a0a2f) [`welfareStatus`](#u-1a04e2d46b) |
| <a id="u-6baf8b7987"></a>L200–203 | 回调 | ↳ `async app.post('/api/welfare') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c75b0ed05a"></a>L205–208 | 语句 | `app.post('/api/welfare_checkin')` | `POST /api/welfare_checkin`：领取当天签到，已领过时返回 409。 | → [`requireSession`](#u-c8483a0a2f) [`claimCheckin`](#u-57bf8f416d) |
| <a id="u-aa74b50f6d"></a>L205–208 | 回调 | ↳ `async app.post('/api/welfare_checkin') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-71ac20789a"></a>L210–213 | 语句 | `app.post('/api/welfare_relief')` | `POST /api/welfare_relief`：领取每周低保，不满足条件返回 400，已领过返回 409。 | → [`requireSession`](#u-c8483a0a2f) [`claimRelief`](#u-4ee4f4afe7) |
| <a id="u-ebfcdc25bc"></a>L210–213 | 回调 | ↳ `async app.post('/api/welfare_relief') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-70f0f20d7c"></a>L218–234 | 语句 | `app.post('/api/session')` | `POST /api/session`：前端 `boot()` 启动时用的轻量会话探针，匿名访客也返回 200 而不是 401。无有效会话时返回 `{ authenticated: false, reason }`，`reason` 取 `none`、`expired`、`device_missing`、`guest_device` 之一，其中 `guest_device`（游客 Cookie 被拿到别的设备）和 `expired` 两种情况会顺手清掉会话 Cookie。有会话时先 `checkPlayerHeader`（`X-RI-Player` 不一致抛 412），再返回 `{ authenticated: true, player, registered }`，`registered` 表示存档是否已绑定账号。 | → [`getSessionDetailed`](#u-3f4e269678) [`clearSessionCookie`](#u-74a0ec9646) [`checkPlayerHeader`](#u-16cbbbcbb3) |
| <a id="u-457de3fd1f"></a>L218–234 | 回调 | ↳ `async app.post('/api/session') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3f45c3e217"></a>L236–242 | 语句 | `app.post('/api/login')` | `POST /api/login`：先按 IP 走 `login` 桶限流（默认 300 秒 60 次，超限 429），再用请求体的 `email`、`password` 调 `login()`，成功后把新会话令牌写入 Cookie 并返回 `{ ok: true }`。`login()` 会删除旧 Cookie 对应的 `sessions` 行并新建会话；缺邮箱或密码返回 400，邮箱或密码错误返回 401，账号没有绑定存档返回 500。响应里不带存档，前端随后再调 `/api/state`。 | → [`checkRate`](#u-53478323f0) [`login`](#u-f53ca726ec) [`setSessionCookie`](#u-2212628467) |
| <a id="u-8222515e43"></a>L236–242 | 回调 | ↳ `async app.post('/api/login') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b824507a92"></a>L244–249 | 语句 | `app.post('/api/register')` | `POST /api/register`：先走 `register` 桶限流，再要求已有会话（必须先以游客身份进入），调用 `registerAccount()` 把请求体的 `email`、`password` 绑定到当前游客存档，返回 `{ ok: true }`。成功时新建 `accounts` 行、给 `players` 和该玩家所有 `sessions` 行填上 `account_id`，并删除 `guest_devices` 映射；Cookie 不变。邮箱或密码不合规返回 400，请求体的 `player` 与会话不一致返回 412，存档已绑定或邮箱已注册返回 409。 | → [`checkRate`](#u-53478323f0) [`requireSession`](#u-c8483a0a2f) [`registerAccount`](#u-effdcde5fb) |
| <a id="u-b26e04a562"></a>L244–249 | 回调 | ↳ `async app.post('/api/register') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bc2a51300a"></a>L251–256 | 语句 | `app.post('/api/delete_guest')` | `POST /api/delete_guest`：游客自助注销。要求有效会话，调用 `deleteGuestAccount()` 在事务里删除该玩家在 `idempotency`、`guest_devices`、`sessions`、`players` 四张表的记录，然后清除会话 Cookie 并返回 `{ ok: true }`。已绑定正式账号的存档返回 409「正式账号不支持自助注销。」，存档不存在返回 404。 | → [`requireSession`](#u-c8483a0a2f) [`deleteGuestAccount`](#u-e75bc83637) [`clearSessionCookie`](#u-74a0ec9646) |
| <a id="u-88117a86c1"></a>L251–256 | 回调 | ↳ `async app.post('/api/delete_guest') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7cf23f1d9f"></a>L258–262 | 语句 | `app.post('/api/logout')` | `POST /api/logout`：不要求有效会话。调用 `logout(req)` 按 Cookie 里的令牌删除对应的 `sessions` 行（没有 Cookie 就什么都不做），然后清除会话 Cookie，返回 `{ ok: true }`。 | → [`logout`](#u-431889965b) [`clearSessionCookie`](#u-74a0ec9646) |
| <a id="u-7586f254c1"></a>L258–262 | 回调 | ↳ `async app.post('/api/logout') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-758d502167"></a>L264–268 | 语句 | `app.post('/api/reset_password')` | `POST /api/reset_password`：无需登录，先走 `reset` 桶限流，再把请求体 `{ email, code, password }` 交给 `resetPassword()`，成功返回 `{ ok: true }`。恢复码须匹配 `RIPR` 加 28 位字母数字且未使用、未过期；成功后更新 `accounts.password_hash`、把该码标记为已用，并删除该账号的全部会话。任一项校验失败都返回 400；成功后不会自动登录。 | → [`checkRate`](#u-53478323f0) [`resetPassword`](#u-a4d1f9b498) |
| <a id="u-7ed495e6a8"></a>L264–268 | 回调 | ↳ `async app.post('/api/reset_password') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6325efd76d"></a>L272–275 | 语句 | `app.post('/api/broadcasts')` | `POST /api/broadcasts`：占位的只读接口，要求有效会话，固定返回 `broadcastsResponse()` 的 `{ broadcasts: [], profiles: {} }`。 | → [`requireSession`](#u-c8483a0a2f) [`broadcastsResponse`](#u-b79418cefd) |
| <a id="u-18b81f8299"></a>L272–275 | 回调 | ↳ `async app.post('/api/broadcasts') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c022ca5b41"></a>L277–280 | 语句 | `app.post('/api/system_stock')` | `POST /api/system_stock`：占位的只读接口，要求有效会话，固定返回 `systemStockResponse()` 的 `{ items: [], total: 0 }`。 | → [`requireSession`](#u-c8483a0a2f) [`systemStockResponse`](#u-343a7e7631) |
| <a id="u-b66338d4e8"></a>L277–280 | 回调 | ↳ `async app.post('/api/system_stock') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d5d88056cc"></a>L282–285 | 语句 | `app.post('/api/app_portfolio_pulse')` | `POST /api/app_portfolio_pulse`：占位的只读接口，要求有效会话，固定返回 `portfolioPulseResponse()` 的空对象 `{}`。 | → [`requireSession`](#u-c8483a0a2f) [`portfolioPulseResponse`](#u-323449d142) |
| <a id="u-c61a844ca3"></a>L282–285 | 回调 | ↳ `async app.post('/api/app_portfolio_pulse') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-66e319f650"></a>L287–290 | 语句 | `app.post('/api/serial_lookup')` | `POST /api/serial_lookup`：占位的编号查询接口，要求有效会话，返回 `serialLookupResponse(req.body \|\| {})`——结构完整但命中数恒为 0 的查询结果。 | → [`requireSession`](#u-c8483a0a2f) [`serialLookupResponse`](#u-15c6cc2fa5) |
| <a id="u-0c9bc3e50e"></a>L287–290 | 回调 | ↳ `async app.post('/api/serial_lookup') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ef640d8cac"></a>L294–300 | 语句 | `app.post('/api/lungmen')` | `POST /api/lungmen`：街市（城市模块）的占位接口，要求有效会话。请求体 `action` 缺省或为 `state` 时返回 `{ me: { player } }`，其他动作一律抛 `HttpError(501, '街市功能尚未开放。')`。 | → [`requireSession`](#u-c8483a0a2f) [`HttpError`](#u-3d8d4af116) |
| <a id="u-6d8caa7a38"></a>L294–300 | 回调 | ↳ `async app.post('/api/lungmen') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-48a51db23f"></a>L304–307 | 语句 | `app.post('/api/:action')` | `POST /api/:action` 兜底路由：所有没有单独注册的 POST 动作都落到这里，不检查会话。以 `warn` 级别记录 `unimplemented action`（带动作名和 `x-ri-player` 头），然后抛 `HttpError(501, '该功能尚未开放。')`，保证客户端拿到的是 JSON 错误而不是 404。 | → [`HttpError`](#u-3d8d4af116) |
| <a id="u-48b3e6342d"></a>L304–307 | 回调 | ↳ `async app.post('/api/:action') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b9ac1fac5a"></a>L309–311 | 语句 | `app.setNotFoundHandler(fn)` | 未匹配任何路由时（例如未注册的 GET 路径）返回 404 和 `{ error: '接口不存在。' }`。未知的 `POST /api/<动作>` 不会到这里，而是被兜底路由处理成 501。 |  |
| <a id="u-39b1caddf8"></a>L309–311 | 回调 | ↳ `app.setNotFoundHandler(fn) callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-149dbe716a"></a>L313–329 | 语句 | `app.setErrorHandler(fn)` | 统一错误处理器：`HttpError` 按其 `status` 返回 `{ error: message }`，带 `retryAfter` 时加 `Retry-After` 响应头；Fastify 自身的 `statusCode` 400 和 415 返回「请求格式错误。」，413 返回「请求过大。」。其余异常用 `req.log.error` 记录后统一返回 500「服务器暂时出错，请稍后再试。」，不向客户端泄露内部错误信息。 |  |
| <a id="u-e7b537669b"></a>L313–329 | 回调 | ↳ `app.setErrorHandler(fn) callback(error, req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-63d74f9296"></a>L331 | let | `closing` | 退出重入标志：`shutdown` 第一次执行时置为 `true`，之后重复收到的信号直接忽略。 |  |
| <a id="u-fb805d80f7"></a>L332–346 | 函数 | `async shutdown(signal)` | 优雅退出：记录 `shutting down` 日志后依次 `await app.close()`（停止接收请求）、`stopMarket()`（停止行情循环并等本跳结束）和 `closeDb()`（关闭 SQLite），两层 `finally` 保证即使其中一步抛错也会执行 `process.exit(0)`。由 `closing` 标志防止重入。 | → [`stopMarket`](#u-8d21b29e0a) [`closeDb`](#u-a340257321)<br>← [`process.on('SIGINT')`](#u-14f3a523c9) [`process.on('SIGTERM')`](#u-447ffe6484) |
| <a id="u-14f3a523c9"></a>L348 | 语句 | `process.on('SIGINT')` | 收到 `SIGINT`（如 Ctrl+C）时调用 `shutdown('SIGINT')`；若它被拒绝则以退出码 1 结束进程。 | → [`shutdown`](#u-fb805d80f7) |
| <a id="u-83225fbaa8"></a>L348 | 回调 | ↳ `process.on('SIGINT') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6226d8c7f1"></a>L348 | 回调 | 　↳ `shutdown('SIGINT').catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-447ffe6484"></a>L349 | 语句 | `process.on('SIGTERM')` | 收到 `SIGTERM`（如 systemd 停止或重启服务）时调用 `shutdown('SIGTERM')`；若它被拒绝则以退出码 1 结束进程。 | → [`shutdown`](#u-fb805d80f7) |
| <a id="u-3c389db841"></a>L349 | 回调 | ↳ `process.on('SIGTERM') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-653811d987"></a>L349 | 回调 | 　↳ `shutdown('SIGTERM').catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-369998b0d5"></a>L351–359 | 语句 | `try` | 启动序列（顶层 `await`）：先执行 `query('SELECT 1')` 确认数据库可用，再 `startMarket(app.log)` 初始化模拟股市并启动行情循环，然后在 `config.host`:`config.port`（默认 `127.0.0.1:3010`）上监听，并记录 `ark-game API listening`。任一步失败则记录 `failed to start` 并以退出码 1 结束进程。 | → [`query`](#u-6b241a7273) [`startMarket`](#u-c2a22caf3c) |

### `app/showcase.js` <a id="f-0bc54b6e4c"></a>

> 「展示通行证」功能：从玩家存档里选出要展示的一张实例（手动指定的 `state.showcase.instance_id`，否则自动取磨损最低的一张）并拼出对外展示数据。导出 `showcasePayload`、`setShowcase`（`POST /api/showcase`，事务内改写存档）和 `getPublicShowcase`（`GET /api/public_showcase/:player`，免登录只读），由 `server.js` 挂到路由上；显示名和头像来自 `profile.js`。

- 类型 js · 114 行 · 4,120 字节 · blob `dd766ab294` · 解析：acorn (module) · 索引单元 16
- 被引用：[`app/server.js`](#f-75230ab44c)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/profile.js`](#f-cac0d9f37d)、[`app/state.js`](#f-607e749407)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-e1cad7882e"></a>L1 | `./db.js` | `withTransaction, query` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-64897d7ea9"></a>L2 | `./catalog.js` | `TIERS, getCard` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-e994a07a7b"></a>L3 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-9684c7b3e1"></a>L4 | `./profile.js` | `ownerLabel, profileOf` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-6b742fea7a"></a>L5 | `./state.js` | `parseState` | [`app/state.js`](#f-607e749407) |

**导出**：[`showcasePayload`](#u-04acfd3ac6)、[`setShowcase`](#u-d146acc65d)、[`getPublicShowcase`](#u-23e8fcd965)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2bf3ac4bf4"></a>L7–11 | 函数 | `ownedInstances(state)` | 从存档取出有效的持有实例：`state.instances` 不是数组时返回 `[]`，否则过滤出「是对象、有 `key`、`instance_id` 能转成有限数字」的项。被 `bestInstance`、`selectedInstance`、`setShowcase` 共用。 | ← [`bestInstance`](#u-06ceb5dd7d) [`selectedInstance`](#u-8bcdab0aec) [`setShowcase`](#u-d146acc65d) |
| <a id="u-dc406aa25c"></a>L9 | 回调 | ↳ `state.instances.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-06ceb5dd7d"></a>L13–27 | 函数 | `bestInstance(state)` | 玩家没有手动指定展示卡时的默认选择：在持有实例里取 `wear_float` 最小的一张；磨损相同取稀有度更高的；仍相同取 `instance_id` 更大（更新获得）的。没有任何实例时返回 `null`。 | → [`ownedInstances`](#u-2bf3ac4bf4) [`getCard`](#u-66f4179a4a)<br>← [`selectedInstance`](#u-8bcdab0aec) |
| <a id="u-d567f74a72"></a>L16–26 | 回调 | ↳ `[...items].sort(fn) callback(a, b)` | 排序比较函数：先按 `wear_float` 升序，再按卡在 `TIERS` 里的档位降序（目录里查不到的卡记为 -1），最后按 `instance_id` 降序。 |  |
| <a id="u-8bcdab0aec"></a>L29–37 | 函数 | `selectedInstance(state)` | 决定展示哪一张实例：`state.showcase.instance_id` 是有限数字且该实例仍在仓库中时返回 `{ item, custom: true }`；否则（未设置或已不再持有）回退为 `{ item: bestInstance(state), custom: false }`，此时 `item` 可能是 `null`。 | → [`ownedInstances`](#u-2bf3ac4bf4) [`bestInstance`](#u-06ceb5dd7d)<br>← [`showcasePayload`](#u-04acfd3ac6) |
| <a id="u-293ecb06a3"></a>L33 | 回调 | ↳ `items.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-04acfd3ac6"></a>L39–76 | 函数 | `showcasePayload(state)` | 由存档生成展示数据 `{ owner: { id, label, avatar }, custom, empty, item, card }`。没有可展示实例时 `custom: false`、`empty: true` 且 `item`/`card` 为 `null`；否则 `item` 为 `{ instance_id, key, rarity, serial_number, wear_float, finish }`（`rarity` 依次回退到目录稀有度、`common`，编号和磨损缺省为 0，早先的卡没有 `finish` 就不带），`card` 取目录元数据里的 `{ key, id, name, title, number, stage, prism, rarity, face, art, artKind }` 并另加一个与 `number` 同值的 `issue`（目录里查不到则为 `null`）。导出，被 `setShowcase` 和 `getPublicShowcase` 使用；注意 `owner.id` 是完整的 `player_id`，会随公开接口返回。 | → [`profileOf`](#u-68fed1d0e2) [`ownerLabel`](#u-3b320a2c77) [`selectedInstance`](#u-8bcdab0aec) [`getCard`](#u-66f4179a4a)<br>← [`setShowcase`](#u-d146acc65d) [`getPublicShowcase`](#u-23e8fcd965) |
| <a id="u-d146acc65d"></a>L78–103 | 函数 | `async setShowcase(session, body = {})` | `POST /api/showcase` 的处理函数：在事务中设置或清除当前会话玩家的展示通行证，返回 `{ showcase }`（即 `showcasePayload` 的结果）。`body.instance_id` 为 `null`、空串或缺省时删除 `state.showcase`（恢复自动选最佳），否则必须是该玩家持有的实例。它不走幂等表，不需要 `request_id`。 | → [`withTransaction`](#u-a1db5820a4) [`HttpError`](#u-3d8d4af116) [`parseState`](#u-dd31a95096) [`ownedInstances`](#u-2bf3ac4bf4) [`showcasePayload`](#u-04acfd3ac6)<br>← [`app.post('/api/showcase')`](#u-869777da29) |
| <a id="u-f308bee711"></a>L79–102 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务体：读 `players.state_json`（无行抛 404「玩家存档不存在。」）；`instance_id` 不是有限数字抛 400「展示通行证参数错误。」，不在持有实例中抛 404「没有找到这张通行证，请刷新仓库后重试。」；写入 `state.showcase = { instance_id }` 或删除该字段后执行 `UPDATE players SET state_json = ?, version = version + 1`，返回 `{ showcase: showcasePayload(state) }`。 |  |
| <a id="u-6b71c69f52"></a>L93 | 回调 | 　↳ `ownedInstances(state).find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-23e8fcd965"></a>L105–114 | 函数 | `async getPublicShowcase(playerId)` | 公开（免登录）的展示查询，供 `GET /api/public_showcase/:player` 使用：`playerId` 不匹配 `/^[a-zA-Z0-9_-]{6,80}$/` 或在 `players` 表里查不到都抛 404「没有找到这个展示。」，否则只读地解析存档并返回 `showcasePayload`。前端 `public/_v024/minigames/pass/showcase.js` 调用该接口。 | → [`HttpError`](#u-3d8d4af116) [`query`](#u-6b241a7273) [`parseState`](#u-dd31a95096) [`showcasePayload`](#u-04acfd3ac6)<br>← [`app.get('/api/public_showcase/:player')`](#u-637a13c0dd) |

### `app/state.js` <a id="f-607e749407"></a>

> 玩家存档（`players.state_json`）的辅助模块：加载 `data/seed-state.json` 作为新存档模板，导出 `newGuestState`、`applyDynamicState`（补上服务器时间、每日重置时间、账号提示等动态字段并清理废弃字段）`publicState`（下发前去掉农庄存档）以及 `parseState`/`serializeState` 两个 JSON 薄封装。被 `auth.js`（创建游客存档）、`server.js`（返回存档）、`draw.js`、`showcase.js` 使用。

- 类型 js · 46 行 · 1,550 字节 · blob `3086d3201c` · 解析：acorn (module) · 索引单元 9
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)
- 引用：[`app/config.js`](#f-ac5176d362)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-320c6b3c6f"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-feb3595ab1"></a>L2 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |
| <a id="u-098d26450a"></a>L3 | `./util.js` | `dayStringShanghai, maskEmail, nextDailyResetShanghai` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`applyDynamicState`](#u-7b55c6c3a8)、[`newGuestState`](#u-1d08d458e6)、[`publicState`](#u-081bed2479)、[`parseState`](#u-dd31a95096)、[`serializeState`](#u-e8f2555f9d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7b902193d9"></a>L5 | const | `seedState` | 模块加载时同步读取 `config.seedPath`（`data/seed-state.json`）得到的新存档模板，含 `balance: 100`、`costs`、`base_odds`、`featured`、`mixed_max_draws: 180`、`auto_sell_cfg` 等初始值以及大量旧玩法的占位字段。只被 `newGuestState` 深拷贝使用；文件缺失或 JSON 非法会让服务启动失败。 |  |
| <a id="u-7b55c6c3a8"></a>L7–28 | 函数 | `applyDynamicState(state, { player, email, now })` | 就地给存档补上每次返回前都要重算的字段并返回它：`player`、`account.registered`、`account.email_hint`（`maskEmail` 打码后的邮箱）、缺省的 `account.guest_buy_draws = 15`、`server_time`、`day`（上海时区日期）、`reset_at`（下一次 `config.dailyResetHour` 点的每日刷新，默认 4 点）以及 `battlegrounds.now`。同时删除已废弃的 `trays`、`odds`、`free_refresh_left`、`free_refresh_max`、`refresh_cost`。被 `server.js`（`/api/state`、`/api/guest`）、`draw.js` 的 `runIdempotent` 和 `newGuestState` 调用。 | → [`maskEmail`](#u-ff61cbfb8b) [`dayStringShanghai`](#u-c34320818e) [`nextDailyResetShanghai`](#u-67071e5f51)<br>← [`runIdempotent`](#u-446bdaa08a) [`stateForSession`](#u-c6c4c0ad9d) [`app.post('/api/guest')`](#u-9ac5d1631e) [`newGuestState`](#u-1d08d458e6) |
| <a id="u-1d08d458e6"></a>L30–33 | 函数 | `newGuestState(playerId, now)` | 生成新游客存档：`structuredClone(seedState)` 后以 `email: null` 调用 `applyDynamicState`，填入 `playerId` 和时间相关字段。被 `auth.js` 的 `createGuest` 在插入 `players` 行时使用。 | → [`applyDynamicState`](#u-7b55c6c3a8)<br>← [`createGuest`](#u-ac08392931) |
| <a id="u-081bed2479"></a>L36–38 | 函数 | `publicState({ farm, ...state })` | 去掉存档里的 `farm` 后返回其余字段。农庄数据较大，由 `/api/farm/*` 单独下发，其他接口的响应都经过它。 | ← [`runIdempotent`](#u-446bdaa08a) [`stateForSession`](#u-c6c4c0ad9d) [`app.post('/api/guest')`](#u-9ac5d1631e) |
| <a id="u-dd31a95096"></a>L40–42 | 函数 | `parseState(json)` | `JSON.parse` 的薄封装，把 `players.state_json` 文本解析成存档对象（非法 JSON 会抛 `SyntaxError`）。被 `server.js` 和 `showcase.js` 使用；`draw.js` 则直接调用 `JSON.parse`。 | ← [`stateForSession`](#u-c6c4c0ad9d) [`app.post('/api/guest')`](#u-9ac5d1631e) [`setShowcase`](#u-d146acc65d) [`getPublicShowcase`](#u-23e8fcd965) |
| <a id="u-e8f2555f9d"></a>L44–46 | 函数 | `serializeState(state)` | `JSON.stringify` 的薄封装，把存档对象序列化成写入 `players.state_json` 的文本。目前只有 `auth.js` 的 `createGuest` 使用，`draw.js` 和 `showcase.js` 写库时直接调用 `JSON.stringify`。 | ← [`createGuest`](#u-ac08392931) |

### `app/stubs.js` <a id="f-1b08db705e"></a>

> 为旧版客户端启动时会请求、但本服务尚未实现的只读功能（广播、系统库存、持仓脉冲、编号查询）提供结构完整的空响应，让界面能渲染空状态而不是因缺字段报错。导出 `emptyOverview`、`serialLookupResponse`、`broadcastsResponse`、`systemStockResponse`、`portfolioPulseResponse`，除 `emptyOverview` 外都由 `server.js` 的对应 `POST /api/*` 路由直接返回。都不访问数据库，只从 `catalog.js` 取总款数；当前仓库里的前端 `public/_v024/minigames/pass/app.js` 并不调用这些接口。

- 类型 js · 72 行 · 1,597 字节 · blob `7e0ae870a4` · 解析：acorn (module) · 索引单元 7
- 被引用：[`app/server.js`](#f-75230ab44c)
- 引用：[`app/catalog.js`](#f-46d4d69acf)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-04773aa778"></a>L7 | `./catalog.js` | `getCards` | [`app/catalog.js`](#f-46d4d69acf) |

**导出**：[`emptyOverview`](#u-42d48c848b)、[`serialLookupResponse`](#u-15c6cc2fa5)、[`broadcastsResponse`](#u-b79418cefd)、[`systemStockResponse`](#u-343a7e7631)、[`portfolioPulseResponse`](#u-323449d142)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7fab1e5e38"></a>L1–5 | 注释 | `* * Read-only endpoints that the untouched client…` |  |  |
| <a id="u-42d48c848b"></a>L9–32 | 函数 | `emptyOverview()` | 返回全为 0 的全服统计概览：`pass_stats`（各项计数为 0，只有 `total_styles` 取目录里的总款数）、`apple_stats`（`total` 为 0、`by_kind` 为空对象）和空数组 `top_collectors`。虽然被导出，但只在本文件的 `serialLookupResponse` 里用作 `overview` 字段。 | → [`getCards`](#u-6ca0eec09a)<br>← [`serialLookupResponse`](#u-15c6cc2fa5) |
| <a id="u-15c6cc2fa5"></a>L34–60 | 函数 | `serialLookupResponse(body)` | 按请求体生成结构完整的「空」编号查询结果：`family` 只有等于 `apple` 时取 `apple`，否则归为 `pass`；`serial` 为整数时原样回显，否则为 `null`；命中数、`items`、`cleanest`、`profiles` 均为空，并附带 `emptyOverview()`。`apple` 分支额外返回 `search_by`（`body.card === 'seed'` 时为 `seed`，否则 `id`）；`pass` 分支额外返回 `mode: 'serial'`、回显的 `card` 和 `default_legendary_only: false`。供 `POST /api/serial_lookup` 使用。 | → [`emptyOverview`](#u-42d48c848b)<br>← [`app.post('/api/serial_lookup')`](#u-66e319f650) |
| <a id="u-b79418cefd"></a>L62–64 | 函数 | `broadcastsResponse()` | 返回空的广播列表 `{ broadcasts: [], profiles: {} }`，供 `POST /api/broadcasts` 使用。 | ← [`app.post('/api/broadcasts')`](#u-6325efd76d) |
| <a id="u-343a7e7631"></a>L66–68 | 函数 | `systemStockResponse()` | 返回空的系统库存 `{ items: [], total: 0 }`，供 `POST /api/system_stock` 使用。 | ← [`app.post('/api/system_stock')`](#u-c022ca5b41) |
| <a id="u-323449d142"></a>L70–72 | 函数 | `portfolioPulseResponse()` | 返回空对象 `{}` 作为持仓脉冲数据，供 `POST /api/app_portfolio_pulse` 使用。 | ← [`app.post('/api/app_portfolio_pulse')`](#u-d5d88056cc) |

### `app/util.js` <a id="f-232b5e880d"></a>

> 后端通用小工具集合，无状态、无数据库依赖：Unix 秒时间、随机玩家编号/令牌、SHA-256、Cookie 解析、邮箱与密码格式校验、邮箱打码，以及按 Asia/Shanghai（固定 UTC+8）计算日期串和下一次每日重置时间。被 `app/auth.js`、`app/state.js`、`app/draw.js`、`app/server.js`、`app/admin.js` 引用；其中 `sleep` 目前在 `app/` 内没有调用方。

- 类型 js · 92 行 · 2,816 字节 · blob `fb7acee8ab` · 解析：acorn (module) · 索引单元 16
- 被引用：[`app/admin.js`](#f-fefad14ecf)、[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/farm-engine.js`](#f-59335ec287)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/server.js`](#f-75230ab44c)、[`app/state.js`](#f-607e749407)、[`app/welfare.js`](#f-3d3e3342a2)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f17ae1d111"></a>L1 | `node:crypto` | `crypto` | 外部模块 |

**导出**：[`nowSec`](#u-7ef54d3d0b)、[`randomPlayerId`](#u-19dec1fc63)、[`randomToken`](#u-809d558bb3)、[`sha256Hex`](#u-34351acb76)、[`parseCookies`](#u-fb531b29ce)、[`getCookie`](#u-8384069343)、[`normalizeEmail`](#u-2d52560640)、[`isValidEmail`](#u-2f19e4653c)、[`isValidPassword`](#u-e5b8065756)、[`maskEmail`](#u-ff61cbfb8b)、[`dayStringShanghai`](#u-c34320818e)、[`nextDailyResetShanghai`](#u-67071e5f51)、[`sleep`](#u-54b052b8bb)、[`formatShanghai`](#u-86882bbdee)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7ef54d3d0b"></a>L3–5 | 函数 | `nowSec()` | 返回当前 Unix 时间（秒，向下取整）。会话与恢复码的 `expires_at`、`sessions.last_seen`、`recovery_codes.used_at`、响应里的 `server_time` 以及传给 `applyDynamicState` 的 `now` 都取自它（单位秒）；但各表的 `created_at`/`updated_at` 和 `guest_devices.last_seen_at` 是 SQL `CURRENT_TIMESTAMP` 文本，不经过它。被 `auth.js`、`draw.js`、`server.js`、`admin.js` 使用。 | ← [`try`](#u-64e9367b24) [`sessionByToken`](#u-f9bdcb70cb) [`createSession`](#u-c28c16e364) [`createGuest`](#u-ac08392931) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) …+15 |
| <a id="u-19dec1fc63"></a>L7–9 | 函数 | `randomPlayerId()` | 生成随机玩家编号：`'RI-'` 加 5 个随机字节的大写十六进制（共 10 位，如 `RI-3FA91C07B2`）。仅 `createGuest` 新建游客存档时使用，撞主键靠事务重试解决。 | ← [`createGuest`](#u-ac08392931) |
| <a id="u-809d558bb3"></a>L11–13 | 函数 | `randomToken(bytes = 32)` | 生成密码学安全的随机令牌，返回 `bytes`（默认 32）个随机字节的 `base64url` 字符串（32 字节约 43 字符）。目前只被 `createSession` 用作会话 Cookie 的明文值。 | ← [`createSession`](#u-c28c16e364) [`processSpot`](#u-b1a13bb030) [`saveProfile`](#u-065404bd39) |
| <a id="u-34351acb76"></a>L15–17 | 函数 | `sha256Hex(value)` | 把入参转成字符串后求 SHA-256，返回 64 位小写十六进制。用于会话令牌散列（`sessions.token_hash`）、设备 id 散列（`device_hash`），以及 `app/draw.js` 中对请求体 JSON 求 `requestHash` 做幂等比对。 | ← [`requestDeviceHash`](#u-f29d5d2c54) [`sessionByToken`](#u-f9bdcb70cb) [`createSession`](#u-c28c16e364) [`login`](#u-f53ca726ec) [`logout`](#u-431889965b) [`runIdempotent`](#u-446bdaa08a) |
| <a id="u-fb531b29ce"></a>L19–36 | 函数 | `parseCookies(header)` | 把 `Cookie` 请求头解析成无原型对象（`Object.create(null)`）：按 `;` 切分，以第一个 `=` 分名和值并去空白，值尝试 `decodeURIComponent`，解码失败保留原值；没有 `=` 或名字为空的片段被跳过，同名取后者。头为空时返回空对象；仅被 `getCookie` 调用。 | ← [`getCookie`](#u-8384069343) |
| <a id="u-8384069343"></a>L38–40 | 函数 | `getCookie(req, name)` | 从 `req.headers.cookie` 取指定名字的 Cookie 值，不存在或为空串时返回 `null`。`auth.js` 用它读取 `config.cookieName` 对应的会话令牌（`getSessionDetailed`、`login`、`logout`）。 | → [`parseCookies`](#u-fb531b29ce)<br>← [`getSessionDetailed`](#u-3f4e269678) [`login`](#u-f53ca726ec) [`logout`](#u-431889965b) |
| <a id="u-2d52560640"></a>L42–44 | 函数 | `normalizeEmail(value)` | 邮箱规范化：字符串则去首尾空白并转小写，非字符串返回空串 `''`。所有按邮箱查 `accounts` 的入口（登录、注册、重置密码、签发恢复码以及 `app/admin.js` 的 `findAccount`）都先经过它，所以库里的邮箱一律是小写。 | ← [`findAccount`](#u-89fcf03381) [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) |
| <a id="u-2f19e4653c"></a>L47–52 | 函数 | `isValidEmail(value)` | 邮箱格式校验：必须是字符串、长度不超过 254、匹配 `/^[\x21-\x7e]+@[a-zA-Z0-9.-]+$/`（本地部分为可见 ASCII，域名只含字母数字点和连字符，不要求含点）且恰好只有一个 `@`。返回布尔值，被 `login`、`registerAccount`、`resetPassword`、`issueRecoveryCode` 使用。源码注释称与客户端规则一致，但当前前端 `public/_v024/minigames/pass/app.js` 的表单都是 `novalidate`、提交时只判邮箱非空（输入框仅有 `maxlength="254"`），邮箱格式实际只由这里把关。 | ← [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) |
| <a id="u-e5b8065756"></a>L54–60 | 函数 | `isValidPassword(value)` | 密码规则校验：必须是字符串，按 Unicode 码点计数（`[...value].length`）在 8 至 128 之间，且不能全是空白。返回布尔值，被 `registerAccount` 和 `resetPassword` 使用，不合格时它们抛 400「密码需要 8 至 128 个字符。」。 | ← [`registerAccount`](#u-effdcde5fb) [`resetPassword`](#u-a4d1f9b498) |
| <a id="u-ff61cbfb8b"></a>L62–69 | 函数 | `maskEmail(email)` | 邮箱打码用于展示：保留本地部分的第一个字符，其余替换成 `***`，域名原样保留（如 `a***@example.com`）；入参为空、非字符串或 `@` 不在有效位置时返回空串。被 `app/state.js` 的 `applyDynamicState` 用来填充 `state.account.email_hint`。 | ← [`applyDynamicState`](#u-7b55c6c3a8) |
| <a id="u-c34320818e"></a>L71–74 | 函数 | `dayStringShanghai(epochSeconds)` | 把 Unix 秒转换成 Asia/Shanghai 的日期串 `YYYY-MM-DD`（实现是固定加 8 小时后取 ISO 日期，按自然日零点切换，与每日重置小时无关）。被 `app/state.js` 用来写 `state.day`。 | ← [`dayOf`](#u-a51991343b) [`weekKey`](#u-28d27eeb57) [`refreshMacro`](#u-05e7f09526) [`applyDynamicState`](#u-7b55c6c3a8) [`readStatus`](#u-5c1d544ef5) [`claimCheckin`](#u-57bf8f416d) |
| <a id="u-67071e5f51"></a>L77–84 | 函数 | `nextDailyResetShanghai(epochSeconds, resetHour = 4)` | 计算给定时刻之后下一次每日重置的 Unix 秒：重置点为上海时间 `resetHour` 点整（默认 4，非法值回退 4，并取整后夹到 0~23）；若当前时刻正好等于或已过当天重置点则返回次日的。被 `app/state.js` 以 `config.dailyResetHour` 调用，写入 `state.reset_at`。 | ← [`applyDynamicState`](#u-7b55c6c3a8) |
| <a id="u-54b052b8bb"></a>L86–88 | 函数 | `sleep(ms)` | 返回一个在 `ms` 毫秒后通过 `setTimeout` 兑现的 Promise，供 `await sleep(ms)` 延时用。已导出，但当前 `app/` 目录内没有任何调用方。 |  |
| <a id="u-3470a69b08"></a>L87 | 回调 | ↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-86882bbdee"></a>L90–92 | 函数 | `formatShanghai(epochSeconds)` | 把 Unix 秒格式化为上海时区的中文本地时间字符串（`toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' })`）。目前只被 `app/admin.js` 在打印恢复码过期时间时使用。 | ← [`try`](#u-64e9367b24) |

### `app/welfare.js` <a id="f-3d3e3342a2"></a>

> 福利模块：每日签到（50 缘元，加返还基金最多 20 的加成）和每周破产低保（100 缘元）。领取标记 `checkin_day`、`relief_week` 与入账在同一条语句写进玩家存档，同时记到设备表 `device_perks`。路由在 `app/server.js`，周的划分复用 `market.js` 的 `weekKey`。

- 类型 js · 95 行 · 4,336 字节 · blob `6c677a080f` · 解析：acorn (module) · 索引单元 17
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/server.js`](#f-75230ab44c)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/market.js`](#f-e2b32bc91f)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-279ca52012"></a>L7 | `./db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-b6de9f0318"></a>L8 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-353ea5e60f"></a>L9 | `./market.js` | `weekKey` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-f1b011277c"></a>L10 | `./util.js` | `dayStringShanghai, nowSec` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`welfareStatus`](#u-1a04e2d46b)、[`claimCheckin`](#u-57bf8f416d)、[`claimRelief`](#u-4ee4f4afe7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-4346d4750c"></a>L12 | const | `CHECKIN_BASE` | 每日签到的基础金额，50 缘元，属于新发的缘元。 |  |
| <a id="u-0b2f83bc76"></a>L13 | const | `CHECKIN_BONUS_MAX` | 签到加成上限，20 缘元，从股市返还基金里支付。 |  |
| <a id="u-f69ac6e5c6"></a>L14 | const | `RELIEF_AMOUNT` | 每周低保金额，100 缘元，属于新发的缘元。 |  |
| <a id="u-b3c0724ebb"></a>L15 | const | `RELIEF_LINE` | 破产线：余额低于 20 缘元才可能领取低保。 |  |
| <a id="u-223513a468"></a>L18–21 | 函数 | `async readBonus(conn)` | 计算当前签到加成：返还基金的 1%，最多 `CHECKIN_BONUS_MAX`；资金池未建立时为 0。 | ← [`readStatus`](#u-5c1d544ef5) |
| <a id="u-5c1d544ef5"></a>L23–46 | 函数 | `async readStatus(conn, playerId, now)` | 读取玩家余额、签到日、低保周以及是否还有持仓、囤股或挂单，换算成前端需要的签到与低保状态。 | → [`HttpError`](#u-3d8d4af116) [`weekKey`](#u-28d27eeb57) [`dayStringShanghai`](#u-c34320818e) [`readBonus`](#u-223513a468)<br>← [`welfareStatus`](#u-1a04e2d46b) [`claimCheckin`](#u-57bf8f416d) [`claimRelief`](#u-4ee4f4afe7) |
| <a id="u-1c82b5e86b"></a>L49–64 | 函数 | `async grant(conn, session, amount, field, mark)` | 入账并写领取标记：用一条 `json_set` 语句同时改余额和 `field`（`checkin_day` 或 `relief_week`）；请求带了设备号时把标记也写进 `device_perks`，同一台设备换新存档也算领过。 | ← [`claimCheckin`](#u-57bf8f416d) [`claimRelief`](#u-4ee4f4afe7) |
| <a id="u-1a04e2d46b"></a>L66–68 | 函数 | `async welfareStatus(session, now = nowSec())` | 查询签到与低保状态，不改数据；`now` 参数供测试指定时间。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5)<br>← [`app.post('/api/welfare')`](#u-bb29a43ca6) |
| <a id="u-0fa78168c2"></a>L67 | 回调 | ↳ `withTransaction(fn) callback(conn)` | （内联小回调） |  |
| <a id="u-57bf8f416d"></a>L71–84 | 函数 | `async claimCheckin(session, now = nowSec())` | 领取每日签到：按北京时间零点换日，基础金额加返还基金加成一次入账，重复领取抛出 409。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5) [`HttpError`](#u-3d8d4af116) [`grant`](#u-1c82b5e86b) [`dayStringShanghai`](#u-c34320818e)<br>← [`app.post('/api/welfare_checkin')`](#u-c75b0ed05a) |
| <a id="u-1d10eadd36"></a>L72–83 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `claimCheckin` 的事务体：检查当天是否已领，入账并写标记，有加成时同步扣减返还基金。 |  |
| <a id="u-4ee4f4afe7"></a>L87–95 | 函数 | `async claimRelief(session, now = nowSec())` | 领取破产低保：余额低于破产线且没有任何持仓时，每周可领一次。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5) [`HttpError`](#u-3d8d4af116) [`grant`](#u-1c82b5e86b) [`weekKey`](#u-28d27eeb57)<br>← [`app.post('/api/welfare_relief')`](#u-71ac20789a) |
| <a id="u-f1051b530f"></a>L88–94 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `claimRelief` 的事务体：核对本周标记与领取条件，满足后入账并写入本周标记。 |  |

