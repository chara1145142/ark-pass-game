# 后端（app/）

Fastify 服务端的全部源码。表格说明：「位置」是源文件中的行范围；名称前的 `↳` 表示嵌套在上一级条目内部；「调用 → / 被调用 ←」按名字解析，仅供导航。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`app/admin.js`](#f-fefad14ecf) | 100 | 10 | 运维命令行脚本（node app/admin.js &lt;子命令>），直接连接同一 SQLite 数据库，提供签发/作废密码恢复码、踢掉全部会话、列出最近账号、清空玩家昵称头像、手动… |
| [`app/auth.js`](#f-e8a50a699f) | 416 | 31 | 服务端账号与会话模块：处理会话 Cookie 读写、游客入场与设备绑定、邮箱注册登录、游客注销、登出和密码恢复码签发/重置，事务读写 sessions、players、accou… |
| [`app/catalog.js`](#f-46d4d69acf) | 169 | 36 | 卡池目录模块：加载 data/catalog.json 与可选的 card-assets.json 构建以 &lt;干员id>:&lt;stage> 为键的卡片元数据，维护五档稀有度 TIE… |
| [`app/config.js`](#f-ac5176d362) | 36 | 6 | 集中读取环境变量并导出唯一的 `config` 对象（监听地址、Cookie 名、会话时长、数据目录与各数据文件路径、请求体上限、日志级别、限流参数、恢复码有效期、每日刷新小时、… |
| [`app/db.js`](#f-c18ecdc614) | 91 | 28 | SQLite 数据访问层：模块加载时用 `better-sqlite3` 打开 `config.sqlitePath`，设置 WAL、外键、`busy_timeout`，并执行 … |
| [`app/dev.js`](#f-533c6ec596) | 92 | 28 | 本地预览：`npm run dev` 运行，在一个进程里启动服务端，再起一个网页服务器提供 `public/` 并转发接口，路径规则和 `deploy/ark-game.ngin… |
| [`app/draw.js`](#f-4d730287a9) | 480 | 43 | 抽卡与自动回收服务端模块：实现按系列/混盒建池与权重归一、普通特殊款式与隐藏款随机（rollFinish/rollStyle）、磨损 rollWear、随机钢印号 rollSer… |
| [`app/errors.js`](#f-e9332ddcda) | 7 | 2 | 只定义并导出 `HttpError`：一个带 HTTP 状态码 `status` 的 `Error` 子类，是后端表达「可预期的业务错误」的唯一方式。`auth.js`、`dra… |
| [`app/farm-engine/engine-farm.js`](#f-47338bda5b) | 374 | 30 | 农场种植与加工规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现播种等级与费用校验、田间问题随机排期与处理恢复、施肥催熟、按天气季节和升级加成收获品质/变异作物… |
| [`app/farm-engine/engine-inn.js`](#f-84177ca8d6) | 246 | 12 | 客栈经营与仓库产物处置规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现按口味偏好范围/饮品需求选菜上菜、每日庄务单项与全清奖励领取、非原料产物品质溢价出售，以… |
| [`app/farm-engine/engine-pond.js`](#f-08cf591515) | 156 | 18 | 鱼塘与养殖综合照料规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现买苗放养等级与资金校验、撒食加速与水质维护、增氧、按水质/天气/升级加成的起网收获、一键起网… |
| [`app/farm-engine/engine-ranch.js`](#f-17c9d52cc8) | 139 | 14 | 牧场养殖规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现按洁净度、天气季节与升级加成的畜产收获及变异结算、优先消耗普通玉米保持品质标签守恒的喂食、单栏/一键收… |
| [`app/farm-engine/engine-state.js`](#f-8630b70415) | 807 | 80 | 农庄共享引擎基础模块（IIFE 初始化 window.YYZ_ENGINE）：提供 04:00 日切日期键、按日确定性随机、库存与品质标签增减守恒、变异独立乘区、天气季节加成、每… |
| [`app/farm.js`](#f-91f4013c4d) | 1,020 | 96 | 农庄服务端接口模块（app/farm.js）：读写 players.state_json 中的 farm 存档与好友关系表，通过 vm 沙箱加载共享纯规则引擎（app/farm-… |
| [`app/limits.js`](#f-5a5c51a8c6) | 30 | 3 | 进程内的固定窗口限流器，导出 `checkRate`，按「桶名 + 客户端 IP」在内存 `Map` 里计数，超限抛 `HttpError(429)`。只被 `server.js… |
| [`app/maintenance.js`](#f-c4bfdd8fc2) | 11 | 3 | 数据库轻量维护模块（app/maintenance.js）：导出异步函数 runMaintenance(now)，在线安全地清理过期会话、已用/过期恢复码、7 天前旧幂等记录以及… |
| [`app/market-engine.js`](#f-f47d7fe5fa) | 250 | 33 | 模拟股市的纯计算模块，不碰数据库和网络：标的与剧本定义、每跳行情生成、K 线聚合、拆股换算、杠杆与囤股估值、强平价和量化盯盘等级。文件开头列出三条防印钞前提（涨跌期望为 0、单跳… |
| [`app/market-macro.js`](#f-eb4b31f808) | 49 | 11 | 每天从 Frankfurter 取美元兑日元、人民币、欧元的公开汇率，换算成全市场波动系数和一句宏观文案。汇率只影响波动大小，不影响方向。由 `app/market.js` 的 … |
| [`app/market-story.js`](#f-d7244098bc) | 159 | 32 | 模拟股市的氛围层：NPC 大户、快讯文案、剧本复盘、散户多空比和财报夜日程。只能依据已经发生的价格，不能读取未收场的剧本，否则会泄露方向。由 `app/market.js` 在行… |
| [`app/market.js`](#f-e2b32bc91f) | 983 | 122 | 模拟股市的运行时：首次启动补历史 K 线，每 2 秒推进行情并在一个事务里完成成交、强平、结算和落库，提供杠杆下单、平仓、止盈止损、囤股买卖、快照、周榜和账目查询。资金池先锁定最… |
| [`app/password.js`](#f-f02d9e2d0f) | 69 | 14 | 密码与恢复码的密码学工具，只依赖 Node 内置模块 `node:crypto` 和 `node:util`（仅用其 `promisify` 包装 `crypto.scrypt`… |
| [`app/profile.js`](#f-cac0d9f37d) | 87 | 16 | 玩家资料：昵称和头像。昵称、头像编号存在存档的 `profile` 字段，图片存在 `avatars` 表。导出 `saveProfile`、`sendAvatar`、`clea… |
| [`app/release.js`](#f-39429b437c) | 38 | 7 | 安卓安装包的发布信息与下载。读取 `releaseDir` 里的 `release.json` 和安装包，每次请求现读，换文件就算发布，不用重启。由 `server.js` 的两… |
| [`app/server.js`](#f-75230ab44c) | 415 | 129 | 后端进程入口（app/server.js）：创建 Fastify 服务并注册全部 HTTP 路由（卡池/抽卡/自动售卖、账号登录注册与资料头像、公开展示、股市操作、新版农庄与好友… |
| [`app/showcase.js`](#f-0bc54b6e4c) | 123 | 17 | 展示卡功能模块（app/showcase.js）：从玩家持有藏品中挑选展示实例（优先手动指定 state.showcase.instance_id，否则自动选磨损最低、稀有度高者… |
| [`app/state.js`](#f-607e749407) | 46 | 9 | 玩家存档（`players.state_json`）的辅助模块：加载 `data/seed-state.json` 作为新存档模板，导出 `newGuestState`、`app… |
| [`app/stubs.js`](#f-1b08db705e) | 72 | 7 | 未实现只读接口的占位模块（app/stubs.js）：为客户端旧版启动可能请求但本站尚未实现的广播、库存、编号查询等功能提供结构完整的空数据响应（统计里的总款数改用活跃卡总数 g… |
| [`app/util.js`](#f-232b5e880d) | 92 | 16 | 后端通用小工具集合，无状态、无数据库依赖：Unix 秒时间、随机玩家编号/令牌、SHA-256、Cookie 解析、邮箱与密码格式校验、邮箱打码，以及按 Asia/Shangha… |
| [`app/welfare.js`](#f-3d3e3342a2) | 95 | 17 | 福利模块：每日签到（50 缘元，加返还基金最多 20 的加成）和每周破产低保（100 缘元）。领取标记 `checkin_day`、`relief_week` 与入账在同一条语句… |

## 逐文件索引

### `app/admin.js` <a id="f-fefad14ecf"></a>

> 运维命令行脚本（node app/admin.js &lt;子命令>），直接连接同一 SQLite 数据库，提供签发/作废密码恢复码、踢掉全部会话、列出最近账号、清空玩家昵称头像、手动发卡 give-pass（支持指定钢印号、款式 1-4 与隐藏标记 0-2）以及查看股市账目等子命令，无 HTTP 入口。

- 类型 js · 100 行 · 4,018 字节 · blob `0736a7ace8` · 解析：acorn (module) · 索引单元 10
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
| <a id="u-55410adf9b"></a>L9–19 | 函数 | `usage()` | 函数 usage：向标准错误打印七条命令行用法说明（issue-recovery-code、revoke-sessions、revoke-recovery-codes、list-accounts、clear-profile、give-pass 支持 [finish 1-4] [hidden 0-2]、market-status），自身不设置退出码。 | ← [`try`](#u-64e9367b24) |
| <a id="u-89fcf03381"></a>L21–24 | 函数 | `async findAccount(emailRaw)` | 用 `normalizeEmail`（去首尾空白并转小写）规范化邮箱后查 `accounts` 表，返回 `{ id, email }`，查不到返回 `null`。供 `revoke-sessions` 和 `revoke-recovery-codes` 两个子命令定位账号。 | → [`normalizeEmail`](#u-2d52560640) [`one`](#u-7bdae5ba16)<br>← [`try`](#u-64e9367b24) |
| <a id="u-7f9ccf5b2c"></a>L26 | const | `[command, argument, ...rest]` | 命令行参数：子命令、它的第一个参数（邮箱或玩家号），以及其余参数（`give-pass` 的卡号、钢印号和款式）。 |  |
| <a id="u-64e9367b24"></a>L28–100 | 语句 | `try` | 运维脚本主体 try/switch 分支：按 command 分发股市账目查看、清空玩家资料、give-pass 手动发卡（参数含卡 key、钢印号、款式默认 1、隐藏标记默认 0，调 givePass 并打印结果）、恢复码签发与作废会话等操作。 | → [`marketStatus`](#u-875c363df1) [`usage`](#u-55410adf9b) [`clearProfile`](#u-63e3433cb2) [`givePass`](#u-aa29625ce3) [`issueRecoveryCode`](#u-2aaefe5b3e) [`formatShanghai`](#u-86882bbdee) …+4 |

### `app/auth.js` <a id="f-e8a50a699f"></a>

> 服务端账号与会话模块：处理会话 Cookie 读写、游客入场与设备绑定、邮箱注册登录、游客注销、登出和密码恢复码签发/重置，事务读写 sessions、players、accounts、guest_devices、recovery_codes、idempotency、device_perks 等表，注销时联动处理市场持仓，向 server.js 路由导出鉴权与账号操作函数。

- 类型 js · 416 行 · 15,618 字节 · blob `d0e50d7610` · 解析：acorn (module) · 索引单元 31
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/server.js`](#f-75230ab44c)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)
- 引用：[`app/config.js`](#f-ac5176d362)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/farm.js`](#f-91f4013c4d)、[`app/market.js`](#f-e2b32bc91f)、[`app/password.js`](#f-f02d9e2d0f)、[`app/state.js`](#f-607e749407)、[`app/util.js`](#f-232b5e880d)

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
| <a id="u-5f22336f1e"></a>L23 | `./farm.js` | `createInitialFarmState` | [`app/farm.js`](#f-91f4013c4d) |

**导出**：[`setSessionCookie`](#u-880fe1efb6)、[`clearSessionCookie`](#u-aecf9ef6bd)、[`checkPlayerHeader`](#u-5d60a81d7b)、[`requestDeviceHash`](#u-9e2381211b)、[`getSessionDetailed`](#u-4f5974a006)、[`getSession`](#u-f7afa923d5)、[`requireSession`](#u-683059e373)、[`createGuest`](#u-0251fcc933)、[`login`](#u-2d4c22607a)、[`registerAccount`](#u-71a6709a24)、[`deleteGuestAccount`](#u-5c583a98be)、[`logout`](#u-8f40364145)、[`resetPassword`](#u-af0590bfb2)、[`issueRecoveryCode`](#u-2aaefe5b3e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0da3eef16a"></a>L25–28 | 函数 | `isSecureRequest(req)` | 判断请求是否走 HTTPS：`req.protocol === 'https'`，或 `X-Forwarded-Proto` 头的第一个逗号分隔值为 `https`（兼容反向代理）。只供 `setSessionCookie`/`clearSessionCookie` 决定是否给 Cookie 加 `Secure` 属性。 | ← [`setSessionCookie`](#u-880fe1efb6) [`clearSessionCookie`](#u-aecf9ef6bd) |
| <a id="u-880fe1efb6"></a>L30–40 | 函数 | `setSessionCookie(reply, req, token)` | 给响应写 `Set-Cookie` 头下发会话令牌：Cookie 名取 `config.cookieName`（默认 `ark_sid`），值经 `encodeURIComponent`，属性为 `Path=/; HttpOnly; SameSite=Lax; Max-Age=config.sessionTtlSec`（默认 30 天），`isSecureRequest` 判定为 HTTPS 时追加 `Secure`。被 `app/server.js` 的 `/api/guest` 和 `/api/login` 在拿到新令牌后调用。写入方式是 `reply.header('Set-Cookie', …)`，Fastify 对这个头是追加而非覆盖（同一响应若已有 `Set-Cookie` 会并存多条），目前每个路由只写一次所以只有一条。 | → [`isSecureRequest`](#u-0da3eef16a)<br>← [`app.post('/api/guest')`](#u-effb47d774) [`app.post('/api/login')`](#u-fb2c39c954) |
| <a id="u-aecf9ef6bd"></a>L42–53 | 函数 | `clearSessionCookie(reply, req)` | 写一个同名、空值、`Max-Age=0` 且 `Expires` 为 1970 年的 `Set-Cookie` 头让浏览器删除会话 Cookie（`Path`/`HttpOnly`/`SameSite=Lax`/`Secure` 与下发时一致）。被 `/api/session`（原因是 `guest_device` 或 `expired` 时）、`/api/delete_guest`、`/api/logout` 调用；本身不删 `sessions` 表的行。 | → [`isSecureRequest`](#u-0da3eef16a)<br>← [`app.post('/api/session')`](#u-509a6af74d) [`app.post('/api/delete_guest')`](#u-af6714decf) [`app.post('/api/logout')`](#u-30b6c279b8) |
| <a id="u-5d60a81d7b"></a>L55–60 | 函数 | `checkPlayerHeader(req, session)` | 函数 checkPlayerHeader：校验请求头 x-ri-player 若存在则必须与 session.player_id 一致，否则抛 HttpError(412, '当前存档已切换。')，防止旧页面误写新会话存档，请求未带该头时直接放行。 | → [`HttpError`](#u-3d8d4af116)<br>← [`requireSession`](#u-683059e373) [`app.post('/api/session')`](#u-509a6af74d) |
| <a id="u-9e2381211b"></a>L63–69 | 函数 | `requestDeviceHash(req)` | 从请求头 `x-ri-device` 取设备标识（数组取第一个，去空白并转小写），必须匹配 `/^[0-9a-f]{32,128}$/`，否则返回 `null`；合法时返回其 `sha256Hex` 结果（库里只存散列，不存原始设备 id）。被 `getSessionDetailed` 和 `createGuest` 用来做游客存档的设备绑定。 | → [`sha256Hex`](#u-34351acb76)<br>← [`getSessionDetailed`](#u-4f5974a006) [`requireSession`](#u-683059e373) [`createGuest`](#u-0251fcc933) |
| <a id="u-39688d331e"></a>L71–86 | 函数 | `async sessionByToken(token)` | 按明文令牌查有效会话：用 `sha256Hex(token)` 匹配 `sessions.token_hash` 且 `expires_at > nowSec()`，JOIN `players`、LEFT JOIN `accounts`，返回含 `token_hash`、`player_id`、`expires_at`、`device_hash`、`state_json`、`version`、`account_id`、`email` 的行并附加别名 `tokenHash`。令牌为空或查不到/已过期返回 `null`；只读，不刷新 `last_seen` 也不续期。模块内部函数，仅被 `getSessionDetailed` 调用。 | → [`query`](#u-6b241a7273) [`sha256Hex`](#u-34351acb76) [`nowSec`](#u-7ef54d3d0b)<br>← [`getSessionDetailed`](#u-4f5974a006) |
| <a id="u-4f5974a006"></a>L88–134 | 函数 | `async getSessionDetailed(req)` | 解析请求的会话并给出失败原因，返回 `{ session, reason }`：无 Cookie 为 `'none'`，令牌无效/过期为 `'expired'`，游客请求缺少合法 `X-RI-Device` 为 `'device_missing'`，设备与存档不符为 `'guest_device'`，成功时 `reason` 为 `null`。已绑定账号（`account_id` 非空）的会话不做设备检查；游客会话必须与 `sessions.device_hash` 一致，若该列为空（旧会话）则查 `guest_devices`，没有映射就 `INSERT` 一条（撞 `ER_DUP_ENTRY` 时重查确认归属）并 `UPDATE sessions SET device_hash` 把会话钉到当前设备。被 `requireSession`、`getSession` 和 `/api/session` 路由使用。 | → [`getCookie`](#u-8384069343) [`sessionByToken`](#u-39688d331e) [`requestDeviceHash`](#u-9e2381211b) [`query`](#u-6b241a7273)<br>← [`getSession`](#u-f7afa923d5) [`requireSession`](#u-683059e373) [`app.post('/api/session')`](#u-509a6af74d) |
| <a id="u-f7afa923d5"></a>L136–138 | 函数 | `async getSession(req)` | `getSessionDetailed` 的简化包装：只返回会话对象，失败时返回 `null` 而不抛错、也不给原因。已导出，但目前仓库内没有其它模块调用它。 | → [`getSessionDetailed`](#u-4f5974a006) |
| <a id="u-683059e373"></a>L140–150 | 函数 | `async requireSession(req)` | 需要登录的路由的统一入口：调用 `getSessionDetailed`，拿不到会话就抛 `HttpError(401)`——原因是 `guest_device` 时文案为「游客存档仅限原设备使用，请使用账号登录。」，其余为「登录已过期，请重新登录。」；随后执行 `checkPlayerHeader`（可能抛 412）并返回会话行（含 `player_id`、`account_id`、`email`、`state_json` 等），另附当前设备的哈希 `device`，供签到和低保记到设备上。被 `app/server.js` 中 `/api/state`、`/api/draw`、`/api/register`、`/api/delete_guest`、`/api/quotes` 等几乎所有业务路由调用。 | → [`getSessionDetailed`](#u-4f5974a006) [`HttpError`](#u-3d8d4af116) [`checkPlayerHeader`](#u-5d60a81d7b) [`requestDeviceHash`](#u-9e2381211b)<br>← [`app.post('/api/state')`](#u-0e162d317c) [`app.post('/api/profile')`](#u-827302b23b) [`app.post('/api/quotes')`](#u-7b669ae6fc) [`app.post('/api/draw')`](#u-fb591f539b) [`app.post('/api/set_auto_sell')`](#u-067fd428df) [`app.post('/api/showcase')`](#u-e27353b252) …+26 |
| <a id="u-bf64b3b00f"></a>L152–170 | 函数 | `async createSession(conn, playerId, accountId, req, deviceHash = null)` | 在给定事务连接 `conn` 上新建一条会话：生成 `randomToken(32)`，向 `sessions` 插入 `token_hash`（令牌的 SHA-256）、`player_id`、`account_id`、`device_hash`、`expires_at = nowSec() + config.sessionTtlSec`、`last_seen`、`ip`（`req.ip`）和截断到 500 字符的 `user_agent`，返回明文令牌（只在此处出现，库里不存明文）。模块内部函数，被 `createGuest`（带设备散列）和 `login`（`deviceHash` 为 `null`）的事务回调调用。 | → [`randomToken`](#u-809d558bb3) [`nowSec`](#u-7ef54d3d0b) [`sha256Hex`](#u-34351acb76)<br>← [`createGuest`](#u-0251fcc933) [`login`](#u-2d4c22607a) |
| <a id="u-0251fcc933"></a>L180–239 | 函数 | `async createGuest(req)` | 异步函数 createGuest：游客入场入口，要求合法设备请求头（requestDeviceHash）否则抛 400；一台设备对应一个游客存档（已有未绑定存档则复用、已绑定账号则解除映射新建），设备首次建存档按 device_perks 决定是否发新手缘元，事务遇唯一键冲突最多重试 5 次并返回玩家编号、会话令牌与存档。 | → [`requestDeviceHash`](#u-9e2381211b) [`HttpError`](#u-3d8d4af116) [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`createSession`](#u-bf64b3b00f) [`randomPlayerId`](#u-19dec1fc63) …+3<br>← [`app.post('/api/guest')`](#u-effb47d774) |
| <a id="u-80bc06f66e"></a>L187–232 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | createGuest 的事务回调：按设备哈希查询 guest_devices 关联玩家行，若为未绑定游客则复用并发会话、更新 last_seen_at；若已绑定账号则删除旧映射后新建玩家编号、会话与初始存档并写回设备映射和新手记账。 |  |
| <a id="u-2d4c22607a"></a>L241–276 | 函数 | `async login(req, emailRaw, password)` | 邮箱密码登录（`POST /api/login`）：邮箱经 `normalizeEmail` 后格式不合法或密码为空抛 `HttpError(400, '请填写邮箱和密码。')`；账号不存在时仍执行一次 `hashPassword` 以拉平耗时（防止用时间差探测邮箱是否注册），与密码错误一样抛 `HttpError(401, '邮箱或密码错误。')`；账号没有绑定 `players` 行抛 `HttpError(500, '账号没有绑定存档。')`。成功后在事务里替换会话，返回 `{ token, playerId, accountId, email }`。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`one`](#u-7bdae5ba16) [`hashPassword`](#u-c3789c9373) [`verifyPassword`](#u-7de5a0e5c8) …+4<br>← [`app.post('/api/login')`](#u-fb2c39c954) |
| <a id="u-ca732dae54"></a>L268–273 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `login` 的事务体：若请求原本带会话 Cookie，先按其 SHA-256 删除 `sessions` 中对应的旧会话（例如登录前的游客会话），再用 `createSession` 为账号的存档创建新会话（`device_hash` 为空，正式账号不限设备），返回新令牌。 |  |
| <a id="u-71a6709a24"></a>L278–328 | 函数 | `async registerAccount(req, session, data)` | 把当前游客存档绑定为正式账号（`POST /api/register`）：入参 `data.email`、`data.password`、可选 `data.player`（缺省取 `session.player_id`）。校验失败依次抛 `HttpError(400, '请填写有效的邮箱地址。')`、`HttpError(400, '密码需要 8 至 128 个字符。')`、`HttpError(412, '当前存档已切换。')`（`data.player` 与会话存档不一致）、`HttpError(409, '当前存档已经绑定账号。')`；密码散列在事务外先算好，再进事务落库，成功返回 `{ accountId }`。参数 `req` 目前未被使用。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`isValidPassword`](#u-e5b8065756) [`hashPassword`](#u-c3789c9373) [`withTransaction`](#u-a1db5820a4)<br>← [`app.post('/api/register')`](#u-c4c253a37c) |
| <a id="u-c07c20e3c6"></a>L290–327 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `registerAccount` 的事务体：重新读取 `players` 行，不存在抛 `HttpError(401, '存档不存在。')`，已绑定抛 409；邮箱已存在于 `accounts`（预查或插入时撞 `ER_DUP_ENTRY`）抛 `HttpError(409, '该邮箱已注册。')`。随后插入 `accounts(email, password_hash)`，把 `players.account_id` 和该存档所有 `sessions.account_id` 更新为新账号 id，并删除该存档的 `guest_devices` 映射（绑定后不再受设备限制，同一设备可再开新游客档）。 |  |
| <a id="u-5c583a98be"></a>L330–352 | 函数 | `async deleteGuestAccount(session)` | 游客自助注销存档（`POST /api/delete_guest`）：会话已绑定账号时直接抛 `HttpError(409, '正式账号不支持自助注销。')`，否则在事务里先没收未了结的股市保证金，再删除该游客存档及其所有关联数据，成功返回 `{ ok: true }`。调用方随后 `clearSessionCookie`。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`forfeitPositions`](#u-9fd9d277f7)<br>← [`app.post('/api/delete_guest')`](#u-af6714decf) |
| <a id="u-09c8f0db02"></a>L332–351 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `deleteGuestAccount` 的事务体：再次查 `players.account_id`，存档不存在抛 `HttpError(404, '游客存档不存在或已注销。')`，已绑定账号抛 409；然后调 `forfeitPositions` 把未了结的股市保证金归入资金池，再按 `player_id` 依次删除 `idempotency`、`guest_devices`、`sessions`、`players` 四张表的行（设备映射一并删除，所以同一设备之后可重新走游客入场）。 |  |
| <a id="u-8f40364145"></a>L354–359 | 函数 | `async logout(req)` | 登出（`POST /api/logout`）：读取会话 Cookie，存在则按其 SHA-256 从 `sessions` 删除这一条会话；没有 Cookie 时静默返回，不抛错。只注销当前这一个会话，清 Cookie 由路由里的 `clearSessionCookie` 完成。 | → [`getCookie`](#u-8384069343) [`query`](#u-6b241a7273) [`sha256Hex`](#u-34351acb76)<br>← [`app.post('/api/logout')`](#u-30b6c279b8) |
| <a id="u-af0590bfb2"></a>L361–390 | 函数 | `async resetPassword(req, data)` | 用恢复码重置密码（`POST /api/reset_password`）：入参 `data.email`、`data.code`、`data.password`；恢复码经 `normalizeRecoveryCode` 后必须匹配 `/^RIPR[A-Z0-9]{28}$/`。邮箱格式、恢复码格式、密码规则不合格以及账号不存在（「邮箱或恢复码无效。」）、恢复码不匹配/已用/过期（「恢复码无效或已过期。」）全部抛 `HttpError(400)`；恢复码按 `recovery_codes` 中 `account_id + code_hash + used_at IS NULL + expires_at > now` 查找。通过后计算新密码散列并进事务落库，无返回值；参数 `req` 未使用。 | → [`normalizeEmail`](#u-2d52560640) [`normalizeRecoveryCode`](#u-c8285dbf44) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`isValidPassword`](#u-e5b8065756) [`one`](#u-7bdae5ba16) …+4<br>← [`app.post('/api/reset_password')`](#u-63f4f0378d) |
| <a id="u-d72ca933c7"></a>L382–389 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `resetPassword` 的事务体：更新 `accounts.password_hash`，把用掉的那条 `recovery_codes.used_at` 置为当前秒数（一次性），并删除该账号名下所有存档的 `sessions` 行，使账号在全部设备上强制下线。 |  |
| <a id="u-2aaefe5b3e"></a>L393–416 | 函数 | `async issueRecoveryCode(emailRaw)` | 管理员签发一次性密码恢复码：邮箱格式不对抛 `HttpError(400)`，账号不存在抛 `HttpError(404, '账号不存在。')`；有效期为 `config.recoveryCodeTtlSec`（默认 2 小时，环境变量 `ARK_RECOVERY_TTL_HOURS`）。返回 `{ email, code, expiresAt }`，其中 `code` 是带连字符的明文（库里只存散列，明文只在这里出现一次）。仅被 `app/admin.js` 的 `issue-recovery-code` 命令调用，没有对应 HTTP 接口。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`one`](#u-7bdae5ba16) [`nowSec`](#u-7ef54d3d0b) [`makeRecoveryCode`](#u-e739e5c145) …+2<br>← [`try`](#u-64e9367b24) |
| <a id="u-71dba1e27e"></a>L403–413 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `issueRecoveryCode` 的事务体：先把该账号所有未使用的 `recovery_codes` 置 `used_at = now` 作废，再插入一条新记录（`code_hash` 为紧凑形式恢复码的 SHA-256、`expires_at`、`used_at` 为 NULL、`created_by` 固定为 `'admin-cli'`），保证每个账号同时只有一个有效恢复码。 |  |

### `app/catalog.js` <a id="f-46d4d69acf"></a>

> 卡池目录模块：加载 data/catalog.json 与可选的 card-assets.json 构建以 &lt;干员id>:&lt;stage> 为键的卡片元数据，维护五档稀有度 TIERS、卡池权重、特殊款式与隐藏款比例常量及钢印号规则，导出 getCard、getPoolKeys、getActiveCards、getCatalogPayload 等只读查询接口。

- 类型 js · 169 行 · 6,408 字节 · blob `df44b93ca1` · 解析：acorn (module) · 索引单元 36
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/draw.js`](#f-4d730287a9)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/stubs.js`](#f-1b08db705e)、[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`tests/test-draw-merge-offline.mjs`](10-deploy-meta.md#f-b4bb348da0)
- 引用：[`app/admin.js`](#f-fefad14ecf)、[`app/config.js`](#f-ac5176d362)、[`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1e1474e054"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-1b6f17863a"></a>L2 | `node:path` | `path` | 外部模块 |
| <a id="u-a840534952"></a>L3 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |

**导出**：[`TIERS`](#u-3260208e98)、[`ULTIMATE_ODDS`](#u-6e494d18aa)、[`FINISH_ODDS`](#u-ba24e616cb)、[`FINISH_KINDS`](#u-412a7e4338)、[`HIDDEN_SHARE`](#u-09f7c24bdd)、[`SERIAL_RANGE`](#u-06d1475e60)、[`SERIAL_LOW`](#u-d36b2c6029)、[`SERIAL_CURVE`](#u-39754af9cf)、[`SERIAL_LUCKY`](#u-ec35e25ad6)、[`SERIAL_LUCKY_ODDS`](#u-93311cfd84)、[`lowSerialOdds`](#u-5312d64bf2)、[`quoteKeysForSeries`](#u-2f28d26a1a)、[`allIssueNumbers`](#u-38da531003)、[`getPoolKeys`](#u-b1d37d58c4)、[`getCard`](#u-f7b4aeeae8)、[`getCards`](#u-dcc9ed7c0f)、[`getActiveCards`](#u-299776e7b9)、[`getCatalogPayload`](#u-dd898b90c6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-820163e937"></a>L5 | const | `catalog` | 模块加载时同步读取并解析 `config.catalogPath`（默认 `data/catalog.json`）得到的原始目录：期的数组（当前 56 期、407 名干员），每项为 `{ number, tint, operators[] }`，干员含 `id`/`name`/`title`/`profession`/`team`/`editions`/`stars`/`core` 等字段。文件缺失或 JSON 非法会直接抛错使进程无法启动；只被下方的 `for` 循环展开成 `cards`/`issueCards`/`issues`。 |  |
| <a id="u-61d104ca65"></a>L6 | let | `cardAssets` 键： | 卡面资源映射，键为卡片 key（如 `char_002_amiya:1`），值为 `{ face, art, artKind, previewSerial }`（`face`/`art` 是 `./media/card-faces/…jpg`、`./media/card-art/…webp` 这样的相对路径，`artKind` 取 `print`/`print-e2-fallback`/`full`）。初值 `{}`，由紧随其后的 `try` 从 `card-assets.json` 填充（当前 784 条），构建 `cards` 时被展开合并进每张卡的元数据。 |  |
| <a id="u-1d1368f541"></a>L7–11 | 语句 | `try` | 尝试同步读取 `path.join(config.dataDir, 'card-assets.json')` 并赋给 `cardAssets`；读取或解析失败时静默吞掉异常、保持 `{}`。卡面包是可选的，旧数据目录没有它也能启动，只是卡片元数据里不会有 `face`/`art`/`artKind`/`previewSerial`。 |  |
| <a id="u-3260208e98"></a>L14 | const | `TIERS` | 导出的五档顺序 `['common', 'rare', 'epic', 'legendary', 'ultimate']`（由低到高，对应 2–6 星），下标即档位。`catalog.js` 用它推算每张卡的档位，`draw.js` 用它对应各档概率并遍历自动回收配置，`showcase.js` 用它比较高低，同时作为 `/api/catalog` 响应里的 `tiers`。 |  |
| <a id="u-6e494d18aa"></a>L17 | const | `ULTIMATE_ODDS` 键：`mixed` `series` | 6 星的概率：混盒池 0.002，单期池 0.0005。由 `draw.js` 的 `buildPool` 从 2 星里扣，卡池里没有 6 星时不扣；同时经 `getCatalogPayload` 下发给前端概率表。 |  |
| <a id="u-ba24e616cb"></a>L20 | const | `FINISH_ODDS` | 每抽出特殊款式的概率（0.1），和品质无关，其余是素面。`draw.js` 的 `rollFinish` 用它，并由 `getCatalogPayload` 下发给前端概率说明。 |  |
| <a id="u-412a7e4338"></a>L21 | const | `FINISH_KINDS` | 每档品质的特殊款式数（4），机会均等；名字在前端 `pass-traits.js` 的 `FINISHES`，两边数目要一致。 |  |
| <a id="u-09f7c24bdd"></a>L24 | const | `HIDDEN_SHARE` | 常量 HIDDEN_SHARE：隐藏款在特殊款式分支内的抽取占比阈值，取值为 0.05（即 5%）。 |  |
| <a id="u-06d1475e60"></a>L31 | const | `SERIAL_RANGE` | 钢印号的初始范围（10000，即 0000–9999，其中 0000 抽不到）。`draw.js` 的 `takeSerial` 从它开始发号，快发完时扩大十倍；`getCatalogPayload` 下发给前端概率说明。 |  |
| <a id="u-d36b2c6029"></a>L32 | const | `SERIAL_LOW` | 小号的界线（100）：小于它的钢印号只发给特殊款式。 |  |
| <a id="u-39754af9cf"></a>L33 | const | `SERIAL_CURVE` | 钢印号分布曲线的指数（1.25）：抽到小于 n 的概率是 n 除以范围再取这个次方，大于 1 所以号码越小越难出；0000 不参与抽取，见 `draw.js` 的 `keepSerial`。 |  |
| <a id="u-ec35e25ad6"></a>L35–40 | const | `SERIAL_LUCKY` | 有特殊含义的钢印号集合：520、1314 一类的谐音号，1024、2333 等常见梗，三位和四位的叠号与顺子。抽中后还要过 `SERIAL_LUCKY_ODDS` 一关，所以比旁边的号难出得多。 |  |
| <a id="u-93311cfd84"></a>L41 | const | `SERIAL_LUCKY_ODDS` | 抽中有特殊含义的号时真正留下的机会（0.1），没留下就重抽。 |  |
| <a id="u-5312d64bf2"></a>L42 | 函数 | `lowSerialOdds(range = SERIAL_RANGE)` | 算出每抽得到小号（小于 `SERIAL_LOW`）的概率，默认范围下约 0.316%，范围扩大后更低。`rollSerial` 和 `getCatalogPayload` 使用。 | ← [`getCatalogPayload`](#u-dd898b90c6) [`rollSerial`](#u-1816fbbff0) |
| <a id="u-e9e986068f"></a>L45 | const | `ART_VERSION` | 常量 ART_VERSION：卡面、立绘、缩略图与深度图 URL 共用的缓存版本号（当前为 9），替换卡面素材后递增以使浏览器丢弃旧缓存。 |  |
| <a id="u-069f636ad5"></a>L46 | 函数 | `versioned(url)` | 给图片地址加上 `?v=<ART_VERSION>`；地址为空时原样返回。 | ← [`for (… of catalog)`](#u-88e1c3b1cc) [`for (… of Object.entries(cardAssets))`](#u-70fdeb928b) |
| <a id="u-a029332391"></a>L49 | const | `cards` | 映射表 cards：以卡片 key（&lt;干员id>:&lt;stage>）为键存储每张卡的元数据对象（含稀有度、官方星级 stars、阶段、退役标记与卡面资源路径等），是目录查询接口的数据源。 |  |
| <a id="u-70df0f312d"></a>L50 | const | `activeKeys` | 模块级数组 activeKeys：收集当前活跃进入卡池的卡片 key 列表（官方精一/精二形态），供 getPoolKeys 与 getActiveCards 返回活跃卡池内容。 |  |
| <a id="u-5a6b2ac9d2"></a>L51 | const | `issueCards` | `Map`：期号 `number`（数字）→ 该期全部卡片 key 的数组（按目录中干员顺序，每名干员 stage 1 在前）。供 `quoteKeysForSeries`、`allIssueNumbers`、`getPoolKeys` 按期查询。 |  |
| <a id="u-2c44a3e5b9"></a>L52 | const | `issues` | 按 `catalog.json` 顺序排列的期列表，每项 `{ number, tint, cards }`，其中 `cards` 与 `issueCards` 里存的是同一个 key 数组引用。只被 `getCatalogPayload` 用来输出响应的 `issues`。 |  |
| <a id="u-a5dc2ef1cd"></a>L53 | const | `operatorIndex` | 映射表 operatorIndex：以干员 id 为键索引每个干员的对象、所属期号 number 与色调 tint 等信息，供补充退役高阶卡或构建目录元数据时查询干员属性。 |  |
| <a id="u-88e1c3b1cc"></a>L55–92 | 语句 | `for (… of catalog)` | 目录初始化主循环：遍历各期干员并写入 operatorIndex，按 editions（限 1–2）只生成官方精一/精二 :1/:2 活跃卡（加入 activeKeys 与期号索引）并按 core 与阶段计算稀有度，合并卡面资源路径并保留干员原始星级。 | → [`versioned`](#u-069f636ad5) |
| <a id="u-70fdeb928b"></a>L95–123 | 语句 | `for (… of Object.entries(cardAssets))` | 循环遍历 cardAssets 中的条目：把不在 cards 主目录里的 stage >= 3 高阶材质卡补充写入 cards（标为 ultimate 稀有度并挂接干员名称、头衔、期号和卡面资源），让旧六星材质卡仍可被按 key 查询但独立于活跃卡池。 | → [`versioned`](#u-069f636ad5) |
| <a id="u-209120bb9b"></a>L126–129 | 语句 | `for (… of cards.values())` | 给同一位干员的两张卡互相挂上 `pair`（对方的 `face` 地址），光栅卡倾斜时翻到它；没有另一阶段或对方没有卡面的不挂。 |  |
| <a id="u-2f28d26a1a"></a>L131–135 | 函数 | `quoteKeysForSeries(series)` | 返回某卡池需要报价的卡片 key 列表：`series` 不是非负整数返回 `null`；`0`（混池）返回所有期的 key 拼接；其余返回该期的 key 数组，期号不存在返回 `null`。被 `server.js` 的 `POST /api/quotes` 使用，返回 `null` 时该接口回 400「期数不存在。」。 | ← [`app.post('/api/quotes')`](#u-7b669ae6fc) |
| <a id="u-38da531003"></a>L137–139 | 函数 | `allIssueNumbers()` | 返回 `issueCards` 中全部期号组成的新数组（按目录顺序）。已导出，但目前 `app/` 内没有任何调用方。 |  |
| <a id="u-b1d37d58c4"></a>L141–144 | 函数 | `getPoolKeys(series)` | 函数 getPoolKeys：返回抽卡池卡片 key 数组——series 为 0 时返回全部活跃卡 key（activeKeys 的副本），否则返回指定期号对应的活跃 key 列表，期号不存在返回空数组。 | ← [`buildPool`](#u-c271e2776c) |
| <a id="u-f7b4aeeae8"></a>L146–148 | 函数 | `getCard(key)` | 按卡片 key 从 `cards` 取元数据对象，找不到返回 `null`。返回的是 Map 中的同一对象引用，调用方不应修改；被 `draw.js`（建池）和 `showcase.js`（排序比较、拼展示卡信息）使用。 | ← [`buildPool`](#u-c271e2776c) [`givePass`](#u-aa29625ce3) [`bestInstance`](#u-eed1c61019) [`showcasePayload`](#u-98dfd4b09f) |
| <a id="u-dcc9ed7c0f"></a>L150–152 | 函数 | `getCards()` | 函数 getCards：返回目录中全部卡片元数据组成的新数组（含活跃与软退役卡），元素仍为内部卡片对象引用，供目录汇总与资源检查使用。 |  |
| <a id="u-299776e7b9"></a>L155–157 | 函数 | `getActiveCards()` | 函数 getActiveCards：返回活跃卡池 activeKeys 对应的卡片元数据对象数组（过滤空值），与只含活跃 key 的列表接口配套供外部读取当前可抽卡面。 | ← [`emptyOverview`](#u-42d48c848b) |
| <a id="u-efe76e3c13"></a>L156 | 回调 | ↳ `activeKeys.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-dd898b90c6"></a>L159–169 | 函数 | `getCatalogPayload()` | 函数 getCatalogPayload：组装卡池目录接口响应对象，包含五档 TIERS、普通特殊款式概率 finish_odds、隐藏占比 hidden_share、钢印号规则 serial、6 星概率 ultimate_odds、按期浅拷贝的 issues 列表及全部卡片元数据数组 cards。 | → [`lowSerialOdds`](#u-5312d64bf2)<br>← [`app.get('/api/catalog')`](#u-903469a68e) |
| <a id="u-a9fd33df02"></a>L166 | 回调 | ↳ `issues.map(fn) callback(issue)` | （内联小回调） |  |

### `app/config.js` <a id="f-ac5176d362"></a>

> 集中读取环境变量并导出唯一的 `config` 对象（监听地址、Cookie 名、会话时长、数据目录与各数据文件路径、请求体上限、日志级别、限流参数、恢复码有效期、每日刷新小时、安装包发布目录、模拟股市与汇率开关）。模块加载时一次性求值，之后不会再读环境变量；`server.js`、`auth.js`、`db.js`、`catalog.js`、`state.js`、`market.js`、`market-macro.js`、`release.js` 都从这里取配置。所有 `ARK_*` 变量都有默认值，不设任何环境变量也能在 `127.0.0.1:3010` 启动。

- 类型 js · 36 行 · 1,685 字节 · blob `ec0db8b9ee` · 解析：acorn (module) · 索引单元 6
- 被引用：[`app/auth.js`](#f-e8a50a699f)、[`app/catalog.js`](#f-46d4d69acf)、[`app/db.js`](#f-c18ecdc614)、[`app/dev.js`](#f-533c6ec596)、[`app/market-macro.js`](#f-eb4b31f808)、[`app/market.js`](#f-e2b32bc91f)、[`app/release.js`](#f-39429b437c)、[`app/server.js`](#f-75230ab44c)、[`app/state.js`](#f-607e749407)、[`tests/test-draw-merge-offline.mjs`](10-deploy-meta.md#f-b4bb348da0)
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
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/farm.js`](#f-91f4013c4d)、[`app/maintenance.js`](#f-c4bfdd8fc2)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/welfare.js`](#f-3d3e3342a2)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)、[`tests/test-draw-merge-offline.mjs`](10-deploy-meta.md#f-b4bb348da0)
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
| <a id="u-6b241a7273"></a>L63–65 | 函数 | `query(sql, params = [])` | 导出的单语句入口：把 `executeNow(sql, params)` 放进串行队列并返回 Promise，`SELECT` 得到行数组，写语句得到 `{ affectedRows, insertId }`。在事务之外使用（`auth.js`、`admin.js`、`server.js`、`showcase.js`）；不要在 `withTransaction` 的回调里 await 它，否则它排在当前事务之后，双方互相等待而卡死。 | → [`enqueue`](#u-d460032595) [`executeNow`](#u-e5459c38d3)<br>← [`try`](#u-64e9367b24) [`sessionByToken`](#u-39688d331e) [`getSessionDetailed`](#u-4f5974a006) [`logout`](#u-8f40364145) [`one`](#u-7bdae5ba16) [`runMaintenance`](#u-53a658b7e8) …+9 |
| <a id="u-45b79d56d3"></a>L64 | 回调 | ↳ `enqueue(fn) callback()` | （内联小回调） |  |
| <a id="u-7bdae5ba16"></a>L67–70 | 函数 | `async one(sql, params = [])` | 执行 `query` 并返回第一行，没有行时返回 `null`；若执行的是写语句（结果不是数组）同样返回 `null`。被 `auth.js`、`admin.js` 用来查询单条记录。 | → [`query`](#u-6b241a7273)<br>← [`findAccount`](#u-89fcf03381) [`login`](#u-2d4c22607a) [`resetPassword`](#u-af0590bfb2) [`issueRecoveryCode`](#u-2aaefe5b3e) |
| <a id="u-a1db5820a4"></a>L72–87 | 函数 | `withTransaction(fn)` | 导出的事务入口：把整个事务作为一个任务入队，`BEGIN IMMEDIATE` 后以只含 `execute(sql, params)` 的 `conn` 调用 `fn(conn)`，成功则 `COMMIT` 并返回 `fn` 的结果，抛错则 `ROLLBACK` 后原样重抛。事务会占住队列直到结束，回调内必须用 `conn.execute` 而不是 `query`/`one`；被 `auth.js`、`draw.js`、`showcase.js` 使用。 | → [`enqueue`](#u-d460032595)<br>← [`createGuest`](#u-0251fcc933) [`login`](#u-2d4c22607a) [`registerAccount`](#u-71a6709a24) [`deleteGuestAccount`](#u-5c583a98be) [`resetPassword`](#u-af0590bfb2) [`issueRecoveryCode`](#u-2aaefe5b3e) …+24 |
| <a id="u-bcd7e7a9d6"></a>L73–86 | 回调 | ↳ `async enqueue(fn) callback()` | 实际在队列里执行的事务体：`db.exec('BEGIN IMMEDIATE')` 立即获取写锁，构造 `conn = { execute }`，`await fn(conn)` 后 `COMMIT` 并返回结果；出错时尝试 `ROLLBACK`（回滚自身的异常被忽略）再重抛原错误。 |  |
| <a id="u-3dbfd5248a"></a>L76 | 函数 | 　↳ `async conn.execute(sql, params = [])` | 事务内的语句执行器：直接调用 `executeNow`（不再入队），并把结果包成单元素数组返回，以模仿 mysql2 的 `[rows, fields]`，所以调用方写 `const [rows] = await conn.execute(...)`。写语句时数组首元素是 `{ affectedRows, insertId }`。 | → [`executeNow`](#u-e5459c38d3) |
| <a id="u-a340257321"></a>L89–91 | 函数 | `async closeDb()` | 把 `db.close()` 排到队列末尾并等待，即等所有已入队的语句和事务跑完后再关闭连接。`server.js` 的 `shutdown`（收到 `SIGINT`/`SIGTERM`）和 `admin.js` 命令行结束时调用。 | → [`enqueue`](#u-d460032595)<br>← [`try`](#u-64e9367b24) [`shutdown`](#u-af793feb04) |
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

> 抽卡与自动回收服务端模块：实现按系列/混盒建池与权重归一、普通特殊款式与隐藏款随机（rollFinish/rollStyle）、磨损 rollWear、随机钢印号 rollSerial/takeSerial、回收估价与自动售卖判定，以及幂等的 draw、setAutoSell 和管理用 givePass、昵称兼容函数 setNickname，藏品钢印与实例号分别记入 pass_stamps 和 pass_counters。

- 类型 js · 480 行 · 20,504 字节 · blob `7696541180` · 解析：acorn (module) · 索引单元 43
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/server.js`](#f-75230ab44c)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`tests/test-draw-merge-offline.mjs`](10-deploy-meta.md#f-b4bb348da0)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/state.js`](#f-607e749407)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-21b2fb70f7"></a>L1 | `node:crypto` | `crypto` | 外部模块 |
| <a id="u-fa53d1a86f"></a>L2 | `./db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-64fa103957"></a>L3 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-c8cac16391"></a>L4–7 | `./catalog.js` | `FINISH_KINDS, FINISH_ODDS, HIDDEN_SHARE, SERIAL_CURVE, SERIAL_LOW, SERIAL_LUCKY, SERIAL_LUCKY_ODDS, SERIAL_RANGE, TIERS, ULTIMATE_ODDS, getCard, getPoolKeys, lowSerialOdds` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-73db1b325f"></a>L8 | `./state.js` | `applyDynamicState` | [`app/state.js`](#f-607e749407) |
| <a id="u-dcfe37cb4a"></a>L9 | `./util.js` | `nowSec, sha256Hex` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`rollFinish`](#u-f04629aebd)、[`isHiddenEligible`](#u-cf5104e3a0)、[`rollStyle`](#u-2168b12a7a)、[`rollWear`](#u-ee97ffb2a8)、[`rollSerial`](#u-1816fbbff0)、[`keepSerial`](#u-6af86862a3)、[`buildPool`](#u-c271e2776c)、[`draw`](#u-1d92df7686)、[`givePass`](#u-aa29625ce3)、[`setAutoSell`](#u-a2bcede8c7)、[`setNickname`](#u-ef14272a6d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-54f98da213"></a>L11 | const | `RARITY_BASE` 键：`common` `rare` `epic` `legendary` `ultimate` | 各稀有度的基础回收价（缘元）：`common` 1、`rare` 10、`epic` 30、`legendary` 100、`ultimate` 500。`valuation` 以它为基数计算成色加成、低编号加成和中度磨损折价；未知稀有度按 1 处理。 |  |
| <a id="u-27ef0615c9"></a>L12–24 | const | `DEFAULT_AUTO_SELL` 键：`enabled` `tiers` `protect_serial_lte` `protect_heavy` `keep_last` | 自动回收配置的默认值：总开关 `enabled: false`；`tiers` 里 `common`/`rare`/`epic` 默认参与回收、`legendary` 和 `ultimate` 不参与，`keep_wear_lt` 分别为 0 / 0.9 / 0.9 / 0.7 / 0.7（磨损低于该值的保留）；`protect_serial_lte: 10`、`protect_heavy: false`、`keep_last: false`。作为 `normalizeAutoSellConfig` 的兜底值，比 `data/seed-state.json` 里的 `auto_sell_cfg` 多 `ultimate` 一档，旧存档缺这一档时用它补。 |  |
| <a id="u-01b5dd8f23"></a>L26–28 | 函数 | `randomUnit()` | 用 `crypto.randomInt(0, 1_000_000) / 1_000_000` 生成 `[0, 1)` 内的密码学安全随机数，粒度为百万分之一。用于抽卡掷点（`pickFromPool`）和生成实例磨损值 `wear_float`（`drawCore`）。 | ← [`rollFinish`](#u-f04629aebd) [`rollStyle`](#u-2168b12a7a) [`rollWear`](#u-ee97ffb2a8) [`rollSerial`](#u-1816fbbff0) [`keepSerial`](#u-6af86862a3) [`pickFromPool`](#u-15a17d0732) |
| <a id="u-f04629aebd"></a>L31–33 | 函数 | `rollFinish(unit = randomUnit())` | 函数 rollFinish：计算普通特殊款式编号——随机值小于 FINISH_ODDS（0.1）时按四档均分概率返回 1 至 4，否则返回 0（素面），支持测试注入随机值。 | → [`randomUnit`](#u-01b5dd8f23) |
| <a id="u-cf5104e3a0"></a>L36–38 | 函数 | `isHiddenEligible(card)` | 函数 isHiddenEligible：判断卡片是否有资格出隐藏款——必须是精二（stage===2）且官方星级为 6 星，或干员 id 为阿米娅 char_002_amiya。 | ← [`rollStyle`](#u-2168b12a7a) |
| <a id="u-2168b12a7a"></a>L46–54 | 函数 | `rollStyle(card, unit1 = randomUnit(), unit2 = randomUnit())` | 函数 rollStyle：款式与隐藏款三层漏斗判定，先按 FINISH_ODDS 决定是否进入特殊分支（否则素面 0）；可隐藏卡（isHiddenEligible）在特殊分支内按 HIDDEN_SHARE 掷出 hidden 1 或 2，其余概率映射到 1..FINISH_KINDS 的普通特殊款式，不可隐藏卡则均匀随机普通特殊款式。 | → [`randomUnit`](#u-01b5dd8f23) [`isHiddenEligible`](#u-cf5104e3a0)<br>← [`drawCore`](#u-d1789b5cba) |
| <a id="u-ee97ffb2a8"></a>L60–63 | 函数 | `rollWear(count, finish = 0, unit = randomUnit())` | 生成一张卡的磨损值（0 最新、1 最旧，保留 6 位小数）。素面：单次请求不足 10 张按 `u^0.55`，平均约 0.65，偏旧；10 张以上用 `u^1.3`，平均约 0.43，偏新，两种都能取到整个范围。特殊款式（`finish` 不为 0）不分张数，用 `0.5 × u^1.5`，平均约 0.2，最高 0.5。 | → [`randomUnit`](#u-01b5dd8f23)<br>← [`drawCore`](#u-d1789b5cba) [`givePass`](#u-aa29625ce3) |
| <a id="u-1816fbbff0"></a>L69–75 | 函数 | `rollSerial(finish, range = SERIAL_RANGE, unit = randomUnit())` | 按款式抽一个钢印号（0 到 `range - 1`），不查是否重复。素面只会得到 `SERIAL_LOW` 以上的号；特殊款式里有 `lowSerialOdds / FINISH_ODDS` 的份额落在小号，这样两类合起来符合 `SERIAL_CURVE` 那条曲线，特殊款式的总概率不受影响。`unit` 是 0–1 的随机数，测试时可以传入。 | → [`randomUnit`](#u-01b5dd8f23) [`lowSerialOdds`](#u-5312d64bf2)<br>← [`takeSerial`](#u-3f8058b81e) |
| <a id="u-6af86862a3"></a>L78 | 函数 | `keepSerial(serial, unit = randomUnit())` | 判断抽到的钢印号要不要：0 一律不要（只能手动发），`SERIAL_LUCKY` 里的号按 `SERIAL_LUCKY_ODDS` 留下，其余都要。`unit` 是 0–1 的随机数，测试时可以传入。 | → [`randomUnit`](#u-01b5dd8f23)<br>← [`takeSerial`](#u-3f8058b81e) |
| <a id="u-e4526f175c"></a>L80–89 | 函数 | `absoluteOdds(state, series)` | 返回四档稀有度的归一化概率数组（和为 1，顺序同 `TIERS`）：`series === 0` 读 `state.base_odds.mixed`，否则读 `state.base_odds.series`；不是长度为 4 的数组时用默认 `[73.3, 21, 4.5, 1.2]`（混池）或 `[70, 27, 2.75, 0.25]`（单期池）。非有限或非正的权重按 0 处理，总和不大于 0 时退回内置的默认概率。 | ← [`buildPool`](#u-c271e2776c) |
| <a id="u-67bdfceb98"></a>L85 | 回调 | ↳ `source.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-18eb1e09ce"></a>L86 | 回调 | ↳ `cleaned.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-be3597ee11"></a>L88 | 回调 | ↳ `cleaned.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-c271e2776c"></a>L92–110 | 函数 | `buildPool(state, series)` | 为一次抽卡请求构建卡池：用 `getPoolKeys(series)` 取 key（为空抛 `HttpError(400, '这个卡池不存在。')`），按稀有度把卡片分到 `byTier` 的五个数组；有 6 星卡时按 `ULTIMATE_ODDS` 从 2 星里扣出 6 星的概率，并把没有卡的档位权重置 0；总权重不大于 0 抛 `HttpError(500, '卡池概率数据不完整。')`。返回 `{ byTier, weights, totalWeight }` 供 `pickFromPool` 使用；导出给测试核对概率。 | → [`getPoolKeys`](#u-b1d37d58c4) [`HttpError`](#u-3d8d4af116) [`getCard`](#u-f7b4aeeae8) [`absoluteOdds`](#u-e4526f175c)<br>← [`drawCore`](#u-d1789b5cba) |
| <a id="u-01f8b47c5e"></a>L95 | 回调 | ↳ `TIERS.map(fn) callback()` | （内联小回调） |  |
| <a id="u-8a32cf497a"></a>L106 | 回调 | ↳ `rawWeights.map(fn) callback(w, index)` | （内联小回调） |  |
| <a id="u-981cf670b2"></a>L107 | 回调 | ↳ `weights.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-15a17d0732"></a>L112–130 | 函数 | `pickFromPool(pool)` | 从卡池抽出一张卡：先用 `randomUnit() * totalWeight` 在累计权重上确定稀有度档位（循环未命中时默认最高档），再用 `crypto.randomInt` 在该档位内等概率取一张。命中档位为空时改用第一个非空档位，全部为空抛 `HttpError(500, '卡池没有可用通行证。')`。 | → [`randomUnit`](#u-01b5dd8f23) [`HttpError`](#u-3d8d4af116)<br>← [`drawCore`](#u-d1789b5cba) |
| <a id="u-517de7fc53"></a>L125 | 回调 | ↳ `pool.byTier.find(fn) callback(list)` | （内联小回调） |  |
| <a id="u-cd43f54f59"></a>L132–153 | 函数 | `valuation(card, item)` | 函数 valuation：计算单张藏品实例的回收估价与保护原因——基础价按稀有度表取，高磨损或极低磨损加成、低钢印号加成，磨损在 0.65–0.85 区间按基础价三折计，综合精二/核心/低磨损等条件生成保护标记列表。 | ← [`drawCore`](#u-d1789b5cba) [`givePass`](#u-aa29625ce3) |
| <a id="u-26c5710737"></a>L155–185 | 函数 | `normalizeAutoSellConfig(input, previous)` | 把客户端提交或存档里的自动回收配置清洗成完整结构 `{ enabled, tiers, protect_serial_lte, protect_heavy, keep_last }`，缺失或类型不对的字段回退到 `previous`（没有则用 `DEFAULT_AUTO_SELL`）。`keep_wear_lt` 钳制到 0~1；`protect_serial_lte` 必须是正整数且上限 99999，否则为 0（关闭编号保护）；`enabled` 还兼容从 `input.config.enabled` 读取。被 `drawCore` 和 `setAutoSell` 调用。 | ← [`drawCore`](#u-d1789b5cba) [`setAutoSell`](#u-a2bcede8c7) |
| <a id="u-924b493663"></a>L187–198 | 函数 | `shouldAutoSell(cfg, card, item, ownedBefore)` | 函数 shouldAutoSell：判断抽到的实例是否立即自动售卖——总开关关闭、特殊款式或隐藏款、小号保护、重磨损保护、保留每款首件、档位未启用或磨损低于该档保留阈值时均返回 false，其余返回 true。 | ← [`drawCore`](#u-d1789b5cba) |
| <a id="u-8cec239f7a"></a>L200–206 | 函数 | `async allocateInstanceIds(conn, count)` | 在事务内从 `pass_counters` 表 `name = 'instance'` 的行一次性预留 `count` 个全局实例号：必要时先插入初值 0，读出当前值后执行 `value = value + count`，返回本批第一个 id（旧值 + 1）。随后被自动回收的卡同样会占用号码。 | ← [`drawCore`](#u-d1789b5cba) [`givePass`](#u-aa29625ce3) |
| <a id="u-e9c4faaad1"></a>L209–212 | 函数 | `async claimSerial(conn, cardKey, serial)` | 往 `pass_stamps` 登记某款卡的一个钢印号，已经发过就返回 `false`。`takeSerial` 和 `givePass` 使用。 | ← [`takeSerial`](#u-3f8058b81e) [`givePass`](#u-aa29625ce3) |
| <a id="u-3f8058b81e"></a>L215–222 | 函数 | `async takeSerial(conn, cardKey, finish)` | 在事务内给某款卡发一个没用过的钢印号：用 `rollSerial` 抽号，先过 `keepSerial`（不要 0，特殊含义的号多数不要），再由 `claimSerial` 登记，没成就重抽；同一范围连着 20 次没成就把范围扩大十倍。被自动回收的卡同样占号。`drawCore` 每抽一张调用一次，结果写入实例的 `serial_number`。 | → [`rollSerial`](#u-1816fbbff0) [`keepSerial`](#u-6af86862a3) [`claimSerial`](#u-e9c4faaad1)<br>← [`drawCore`](#u-d1789b5cba) |
| <a id="u-bf2d34dbf3"></a>L224–272 | 函数 | `async runIdempotent(session, body, action, mutate)` | 函数 runIdempotent：带请求幂等保护的存档修改流程——要求 request_id（去空格截 64 字符，缺失抛 400），用请求体 SHA-256 作指纹在事务里查重放记录（同编号不同内容抛 409），未命中时执行 mutate 回调、刷新动态状态并落库与记录响应。 | → [`HttpError`](#u-3d8d4af116) [`sha256Hex`](#u-34351acb76) [`withTransaction`](#u-a1db5820a4) [`applyDynamicState`](#u-7b55c6c3a8) [`nowSec`](#u-7ef54d3d0b)<br>← [`draw`](#u-1d92df7686) [`setAutoSell`](#u-a2bcede8c7) |
| <a id="u-d29965d584"></a>L229–271 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | runIdempotent 的事务回调：锁定玩家存档行并查询幂等记录，命中时校验请求指纹一致后重放已存响应（内容不符抛 409），未命中则调用业务修改函数、更新动态字段并去掉下发给前端的农庄字段后写回存档。 |  |
| <a id="u-d1789b5cba"></a>L274–392 | 函数 | `async drawCore(conn, state, body)` | 异步函数 drawCore：抽卡核心结算——校验期号参数与精选池开放状态、抽卡方式与连抽数量后，在事务内扣费/扣免费抽数、预留实例号并随机发钢印，逐张按卡池权重抽卡并用 rollStyle 决定普通特殊款式或隐藏款，写入库存与图鉴解锁、处理自动售卖并返回结果列表与最新状态。 | → [`HttpError`](#u-3d8d4af116) [`buildPool`](#u-c271e2776c) [`allocateInstanceIds`](#u-8cec239f7a) [`normalizeAutoSellConfig`](#u-26c5710737) [`pickFromPool`](#u-15a17d0732) [`rollStyle`](#u-2168b12a7a) …+4<br>← [`draw`](#u-1d92df7686) |
| <a id="u-1d92df7686"></a>L394–396 | 函数 | `async draw(session, body)` | 导出的抽卡入口，供 `server.js` 的 `POST /api/draw` 调用：以动作名 `'draw'` 走 `runIdempotent`，在其中执行 `drawCore`。请求体为 `{ request_id, series, mode?, count? }`，响应为 `{ results, new_unlocked, first_reward, cost, state }`。 | → [`runIdempotent`](#u-bf2d34dbf3) [`drawCore`](#u-d1789b5cba)<br>← [`app.post('/api/draw')`](#u-fb591f539b) |
| <a id="u-971ac0d4c0"></a>L395 | 回调 | ↳ `runIdempotent(session) callback(conn, state)` | （内联小回调） |  |
| <a id="u-aa29625ce3"></a>L399–439 | 函数 | `async givePass(playerId, cardKey, serial, finish, hidden = 0)` | 异步函数 givePass：管理端手动发卡——校验卡片存在、钢印号范围（0 到 999999）、款式 1–4 和隐藏标记 0–2，在事务内原子认领钢印号并写入新实例（含 finish 与 hidden）、同步农庄余额，不扣缘元也不计抽数。 | → [`getCard`](#u-f7b4aeeae8) [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`claimSerial`](#u-e9c4faaad1) [`rollWear`](#u-ee97ffb2a8) [`allocateInstanceIds`](#u-8cec239f7a) …+1<br>← [`try`](#u-64e9367b24) |
| <a id="u-bb3ec77958"></a>L405–438 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | givePass 的事务回调：锁定目标玩家存档行并认领钢印号（已被占用抛 409 回滚），分配新实例号、生成带款式和隐藏标记的藏品对象加入 instances，更新图鉴与数量统计后写回数据库。 |  |
| <a id="u-a2bcede8c7"></a>L441–450 | 函数 | `async setAutoSell(session, body)` | 导出的自动回收设置入口，供 `POST /api/set_auto_sell` 调用：以动作名 `'set_auto_sell'` 走 `runIdempotent`（同样必须带 `request_id`），把规范化后的配置写入存档的 `state.auto_sell_cfg`，响应为 `{ state }`。 | → [`runIdempotent`](#u-bf2d34dbf3) [`normalizeAutoSellConfig`](#u-26c5710737) [`HttpError`](#u-3d8d4af116)<br>← [`app.post('/api/set_auto_sell')`](#u-067fd428df) |
| <a id="u-d447082ddc"></a>L442–449 | 回调 | ↳ `runIdempotent(session) callback(conn, state)` | 取 `body.config`（没有则用整个 `body`）与现有 `state.auto_sell_cfg` 合并规范化；若总开关开启但四个品质档位都未启用，抛 `HttpError(400, '至少要启用一个自动回收品质。')`；否则赋给 `state.auto_sell_cfg` 并返回空对象（响应里没有额外字段）。 |  |
| <a id="u-95a4689d5d"></a>L444 | 回调 | 　↳ `TIERS.some(fn) callback(tier)` | （内联小回调） |  |
| <a id="u-ef14272a6d"></a>L452–480 | 函数 | `async setNickname(session, body)` | 异步函数 setNickname：校验昵称长度 1–16 字符（否则抛 400），在事务内锁定并读取玩家 state_json，更新 state.nickname、调用 applyDynamicState 同步动态字段并把 farm.yuan 对齐 balance 后写回。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`applyDynamicState`](#u-7b55c6c3a8) [`nowSec`](#u-7ef54d3d0b)<br>← [`app.post('/api/rename')`](#u-6773553ce0) |
| <a id="u-61474b6fa4"></a>L457–479 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | setNickname 内的事务回调：在事务连接上 SELECT ... FOR UPDATE 锁定当前玩家存档行，写入修剪后的昵称，刷新动态状态并把农庄钱包 farm.yuan 同步为当前 balance，保证昵称变更与资产一致落库。 |  |

### `app/errors.js` <a id="f-e9332ddcda"></a>

> 只定义并导出 `HttpError`：一个带 HTTP 状态码 `status` 的 `Error` 子类，是后端表达「可预期的业务错误」的唯一方式。`auth.js`、`draw.js`、`showcase.js`、`limits.js`、`server.js` 抛出它，`server.js` 的 `setErrorHandler` 把它转成对应状态码和 `{ error: message }` 的 JSON 响应。

- 类型 js · 7 行 · 153 字节 · blob `dc5fd63b2d` · 解析：acorn (module) · 索引单元 2
- 被引用：[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/farm.js`](#f-91f4013c4d)、[`app/limits.js`](#f-5a5c51a8c6)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/release.js`](#f-39429b437c)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/welfare.js`](#f-3d3e3342a2)、[`tests/test-draw-merge-offline.mjs`](10-deploy-meta.md#f-b4bb348da0)

**导出**：[`HttpError`](#u-3d8d4af116)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3d8d4af116"></a>L1–7 | 类 | `class HttpError extends Error` | 带 HTTP 状态码的业务错误类，继承 `Error`，实例上有 `name = 'HttpError'`、`status` 和面向玩家的中文 `message`。业务模块用它表达 400/401/404/409/412/429/500/501 等可预期错误，`server.js` 的 `setErrorHandler` 靠 `instanceof HttpError` 识别并回 `{ error: message }`；`limits.js` 还会在实例上额外挂一个 `retryAfter` 属性。 | ← [`checkPlayerHeader`](#u-5d60a81d7b) [`requireSession`](#u-683059e373) [`createGuest`](#u-0251fcc933) [`login`](#u-2d4c22607a) [`registerAccount`](#u-71a6709a24) [`deleteGuestAccount`](#u-5c583a98be) …+41 |
| <a id="u-0e18a6425c"></a>L2–6 | 方法 | ↳ `HttpError.constructor(status, message)` | 构造函数：`message` 交给 `Error`，把 `name` 设为 `'HttpError'`，把 `status` 存到 `this.status`。不校验 `status` 的取值范围，传什么就作为响应状态码使用。 |  |

### `app/farm-engine/engine-farm.js` <a id="f-47338bda5b"></a>

> 农场种植与加工规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现播种等级与费用校验、田间问题随机排期与处理恢复、施肥催熟、按天气季节和升级加成收获品质/变异作物、加工队列高级标签优先消耗与完工结算，以及地块/栏舍/鱼塘扩建施工和升级入口；被服务端 vm 加载并同步到前端农庄页。

- 类型 js · 374 行 · 16,262 字节 · blob `e5d3f33cbb` · 解析：acorn (module) · 索引单元 30
- 内容完全相同的副本：[`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-22bfb0181c"></a>L5–374 | 语句 | `(IIFE)()` | 农场种植与加工模块的整体 IIFE（engine-farm.js 文件主体）：挂载到 window.YYZ_ENGINE，实现播种等级与花费校验、随机排期田间问题、处理问题恢复生长、施肥催熟、按天气季节与升级加成收获品质/变异作物，以及加工队列排产、高级标签优先消耗与完工结算、扩建施工和地块/栏舍/鱼塘升级入口。 |  |
| <a id="u-ab153538df"></a>L5–374 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-df07a6059a"></a>L12–14 | 函数 | 　↳ `farmLevel(state)` | 内部函数 farmLevel：从引擎等级接口 E.levels(state) 中读取当前农场的等级数值，用于种子解锁校验。 | ← [`E.plant`](#u-e49da5349f) |
| <a id="u-9a7b31a9eb"></a>L16–26 | 函数 | 　↳ `scheduleIssue(p, crop, now)` | 内部函数 scheduleIssue：按 CONFIG.issueChance 概率为刚播种的地块随机排期杂草、害虫或缺水问题，触发时间取生长周期的 35%–75%，且只排严格早于成熟时刻（预留至少 1 秒）的问题以避免卡在 0 秒。 | ← [`E.plant`](#u-e49da5349f) |
| <a id="u-e49da5349f"></a>L28–46 | 函数 | 　↳ `E.plant(state, index, seedId, now)` | 引擎方法 E.plant：在指定地块播种——校验地块空闲、种子存在、农场等级达标与缘元足够，扣除种子成本、增加 2 点农场经验，初始化地块成熟时间并调用 scheduleIssue 排期潜在问题。 | → [`farmLevel`](#u-df07a6059a) [`scheduleIssue`](#u-9a7b31a9eb) |
| <a id="u-28a1cc3563"></a>L48–60 | 函数 | 　↳ `finishIssue(state, p, now)` | 内部函数 finishIssue：处理问题地块后按 stoppedAt 记录的剩余生长时长恢复 readyAt（防止离线段被重复叠加），清空问题与排期字段，奖励 2 点农场经验和 1 缘元并推进 care 庄务进度。 | ← [`E.fixPlot`](#u-e007f6221a) [`E.careAll`](#u-4aab9e8a05) |
| <a id="u-e007f6221a"></a>L62–68 | 函数 | 　↳ `E.fixPlot(state, index, now)` | 引擎方法 E.fixPlot：手动照料单块出问题的地块，确认地块存在 p.issue 后调用 finishIssue 恢复生长并返回对应问题处理完成与经验/缘元奖励的提示文案。 | → [`finishIssue`](#u-28a1cc3563) |
| <a id="u-338773c197"></a>L70–84 | 函数 | 　↳ `E.fertilize(state, index, now)` | 引擎方法 E.fertilize：给生长中的无问题地块施肥——扣除 CONFIG.fertilizerCost 缘元后把 readyAt 直接拉到当前时间立即成熟，清理未触发问题并排程任务 fertilize 进度。 |  |
| <a id="u-1280270f69"></a>L86–103 | 函数 | 　↳ `harvestPlot(state, index, now)` | 内部函数 harvestPlot：收获单块已成熟且无问题的地块——结合田地升级 yieldPct 与天气季节 cropPct 计算总产量，经 E.addGain 拆分品质与变异产出，发放作物经验、推进 harvest 任务并把地块重置为空地。 | ← [`E.harvest`](#u-3cdd8c45d9) [`E.harvestAll`](#u-d595cbf5d1) |
| <a id="u-3babc3aa89"></a>L105–113 | 函数 | 　↳ `gainText(r)` | 内部函数 gainText：把单块收获的结算对象格式化为中文提示文本，包含总数量、精良/优质品质标签数量以及额外获得的变异材料数量。 | ← [`E.harvest`](#u-3cdd8c45d9) |
| <a id="u-3cdd8c45d9"></a>L115–130 | 函数 | 　↳ `E.harvest(state, index, now)` | 引擎方法 E.harvest：收获指定地块的对外接口，依次校验有作物、无未处理问题且已到成熟时间，调用 harvestPlot 结算后返回 ok、收获说明及普通/精良/优质/变异各项数量字段。 | → [`harvestPlot`](#u-1280270f69) [`gainText`](#u-3babc3aa89) |
| <a id="u-4aab9e8a05"></a>L132–142 | 函数 | 　↳ `E.careAll(state, now)` | 引擎方法 E.careAll：一键照料全部农场地块——遍历所有种了作物且当前有问题的地块调用 finishIssue 处理并计数，无可照料地块时返回 ok:false 提示，否则返回处理地块总数。 | → [`finishIssue`](#u-28a1cc3563) |
| <a id="u-7b6caf1572"></a>L134–139 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p)` | E.careAll 内的地块遍历回调：检查每块地同时有 crop 和 issue 时调用 finishIssue 立即处理问题并给计数器 count 加 1。 |  |
| <a id="u-d595cbf5d1"></a>L144–153 | 函数 | 　↳ `E.harvestAll(state, now)` | 引擎方法 E.harvestAll：一键收获全部已成熟、无问题且有作物的地块，收集每块的收获名称与数量（含变异提示）拼成汇总文案，没有可收作物时返回失败提示。 | → [`harvestPlot`](#u-1280270f69) |
| <a id="u-ad0b4e1949"></a>L146–150 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p, index)` | E.harvestAll 内的地块遍历回调：跳过空地、有问题或未成熟地块，对其余地块调用 harvestPlot 并把名称与产量（及变异数）追加到收获汇总数组。 |  |
| <a id="u-b8c2663b74"></a>L156–159 | 函数 | 　↳ `E.processQueueList(state)` | 引擎方法 E.processQueueList：确保 state.processQueue 是数组（缺失时初始化为空数组）并返回当前加工队列引用。 | ← [`rescheduleEstimates`](#u-a71e9df4d4) [`E.processItem`](#u-47a1313ce6) [`E.tickProcessQueue`](#u-a9dc010e35) |
| <a id="u-a71e9df4d4"></a>L161–167 | 函数 | 　↳ `rescheduleEstimates(state)` | 内部函数 rescheduleEstimates：按加工队列顺序重排第 2 单起的预计 startAt 与 doneAt，使后一单的开工时间等于前一单的完成时间。 | → [`E.processQueueList`](#u-b8c2663b74)<br>← [`E.processItem`](#u-47a1313ce6) |
| <a id="u-47a1313ce6"></a>L170–223 | 函数 | 　↳ `E.processItem(state, productId, count, now)` | 引擎方法 E.processItem：把指定数量的原料排入加工队列——校验产品可加工、队列未满（上限 maxJobs，默认 12）与库存充足后扣减库存，并按优质优先、精良其次的顺序消耗品质标签，把高级标签数量记录进工单。 | → [`E.processQueueList`](#u-b8c2663b74) [`rescheduleEstimates`](#u-a71e9df4d4)<br>← [`E.processAllQueued`](#u-84aa5fc065) |
| <a id="u-84aa5fc065"></a>L226–246 | 函数 | 　↳ `E.processAllQueued(state, now)` | 引擎方法 E.processAllQueued：一键把仓库中所有可加工且有库存的原料送入加工队列，先按各原料高级品质标签占比从高到低排序再依次调用 E.processItem 批量入队。 | → [`rank`](#u-dc74eb4ac8) [`E.processItem`](#u-47a1313ce6) |
| <a id="u-07c850f046"></a>L228–231 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).filter(fn) callback(id)` | E.processAllQueued 内的候选筛选回调：从 PRODUCTS 中挑出具有 processTo 加工产物且当前库存大于 0 的原料 id 列表。 |  |
| <a id="u-dc74eb4ac8"></a>L233–237 | 函数 | 　　↳ `rank(id)` | E.processAllQueued 内的 rank 排序权重函数：计算某原料库存中优质与精良标签的加权占比（(优质*2+精良)/库存总数），占比越高的原料越优先入队加工。 | ← [`E.processAllQueued`](#u-84aa5fc065) |
| <a id="u-10089fc9c4"></a>L238 | 回调 | 　　↳ `ids.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-a9dc010e35"></a>L249–274 | 函数 | 　↳ `E.tickProcessQueue(state, now, events)` | 引擎方法 E.tickProcessQueue：结算到点的加工工单——把队首已完成工单的产物入库并累加对应精良/优质品质标签、推进 process 庄务，出队后把下一单的开工时间顺接到刚完成时刻，循环直到队首未完工。 | → [`E.processQueueList`](#u-b8c2663b74) |
| <a id="u-6fe8c393e4"></a>L276–291 | 函数 | 　↳ `E.clearPlot(state, index)` | 引擎方法 E.clearPlot：强制清空指定地块（不返还种子与缘元），重置作物、时间、问题、排期、停工与祝福层等全部字段为空地状态。 |  |
| <a id="u-6d66074fb8"></a>L293–302 | 函数 | 　↳ `E.clearPen(state, index)` | 引擎方法 E.clearPen：强制清空指定畜栏（不返还幼崽资金），清空 animalId、把状态置回 empty、出产时间归零并把洁净度恢复 100。 |  |
| <a id="u-edc2c6e164"></a>L304–316 | 函数 | 　↳ `E.clearPond(state, index)` | 引擎方法 E.clearPond：强制清空指定鱼塘（不返还鱼苗资金），清空鱼种、把状态置回 empty、重置放养/成熟时间与投喂标记并把水质恢复为 90。 |  |
| <a id="u-63924d1bed"></a>L319–330 | 函数 | 　↳ `startBuild(state, kind, index, now)` | 内部函数 startBuild：发起田地/畜栏/鱼塘扩建施工——按 D.EXPAND 读取第 index 档价格与所需等级，校验对应业务等级和缘元后扣款并把 { kind, doneAt } 施工单推入 state.builds。 | ← [`E.expand`](#u-2da88a586e) |
| <a id="u-2da88a586e"></a>L332–340 | 函数 | 　↳ `E.expand(state, kind, now)` | 引擎方法 E.expand：扩建下一块田/栏/塘的入口，计算已拥有数量与施工中同类扩建单数得到下标，校验未达 CONFIG 最大上限后调用 startBuild 扣费开工。 | → [`startBuild`](#u-63924d1bed) |
| <a id="u-495b64e196"></a>L336 | 回调 | 　　↳ `state.builds.filter(fn) callback(b)` | （内联小回调） |  |
| <a id="u-720d8a22ae"></a>L343–371 | 函数 | 　↳ `E.startUpgrade(state, kind, now)` | 引擎方法 E.startUpgrade：发起田地、牧场、鱼塘或客栈升级——校验项目存在且不在施工中、还有更高等级定义，客栈额外校验客栈评级门槛（其余校验业务等级），满足后进入施工流程。 |  |

### `app/farm-engine/engine-inn.js` <a id="f-84177ca8d6"></a>

> 客栈经营与仓库产物处置规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现按口味偏好范围/饮品需求选菜上菜、每日庄务单项与全清奖励领取、非原料产物品质溢价出售，以及到访游商的报价生成、定时刷新状态与限量收购。

- 类型 js · 246 行 · 11,229 字节 · blob `d90bae9812` · 解析：acorn (module) · 索引单元 12
- 内容完全相同的副本：[`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-cd0e6fea98"></a>L6–246 | 语句 | `(IIFE)()` | 客栈与仓库经营模块的整体 IIFE（engine-inn.js 文件主体）：在 window.YYZ_ENGINE 上实现按口味范围/饮品需求选菜上菜（serveOrder）、批次接待与评级小费结算、每日庄务任务与总奖励领取、非原料类产物品质溢价出售，以及到访游商的报价生成、定时刷新与限量收购。 |  |
| <a id="u-1f4cd58c3b"></a>L6–246 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e58291a8a3"></a>L15–108 | 函数 | 　↳ `E.serveOrder(state, index, now, dishId)` | 引擎方法 E.serveOrder：给指定座位客人上菜——校验订单处于 waiting 阶段后，判断所选菜是饮品还是食物，匹配客人剩余饮品/菜品需求或口味偏好范围（pref）决定上菜模式并消耗库存结算。 |  |
| <a id="u-2f3c2d58f3"></a>L110–116 | 函数 | 　↳ `E.claimDaily(state)` | 引擎方法 E.claimDaily：领取每日庄务全清大奖，校验当天未领过且 E.allTasksDone 全部任务已完成，发放 TASK_BONUS 缘元并标记 daily.claimed。 |  |
| <a id="u-e014c6b597"></a>L119–128 | 函数 | 　↳ `E.claimTask(state, taskKey)` | 引擎方法 E.claimTask：领取单项已完成庄务奖励——按 taskKey 找到当天任务，校验未领取且进度达标后标记 claimed 并把 t.reward 缘元加入余额。 |  |
| <a id="u-f983ba89bd"></a>L121 | 回调 | 　　↳ `tasks.find(fn) callback(x)` | （内联小回调） |  |
| <a id="u-cf08c49067"></a>L130–153 | 函数 | 　↳ `E.sellProduct(state, productId, count)` | 引擎方法 E.sellProduct：出售仓库产物——原材料（kind==='crop'）拒绝常价直售并引导交给游商或加工做菜，其余产物按库存与精良/优质标签占比计算溢价比例（精良 +15%、优质 +35%）后扣货结款。 |  |
| <a id="u-e79711d91f"></a>L156–178 | 函数 | 　↳ `E.rollMerchantOffers(state)` | 引擎方法 E.rollMerchantOffers：随机生成到访游商的收购报价列表——从作物、畜产、鱼获三类有售价的物品池中抽取 minOffers 到 maxOffers 种不重复商品并计算各自的收购价与额度。 | ← [`E.ensureMerchant`](#u-f543fda96e) |
| <a id="u-33ff25e3b8"></a>L158–161 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).filter(fn) callback(id)` | E.rollMerchantOffers 内的候选商品池筛选：从 D.PRODUCTS 中选出类别为 crop、ranch 或 fish 且基础售价 sell 大于 0 的原料类商品 id。 |  |
| <a id="u-f543fda96e"></a>L180–209 | 函数 | 　↳ `E.ensureMerchant(state, now)` | 引擎方法 E.ensureMerchant：维护游商到访状态机——首次调用时初始化游商结构并把首次到访排在 1 分钟后；已在到访期且超过 until 时间则结束本次到访、清空报价并排定下次到访时间（返回是否改动存档）。 | → [`E.rollMerchantOffers`](#u-e79711d91f)<br>← [`E.sellToMerchant`](#u-f19b5e5e9d) |
| <a id="u-3934b602ed"></a>L211–213 | 函数 | 　↳ `E.merchantActive(state, now)` | 引擎方法 E.merchantActive：判断游商当前是否在庄内营业，返回 state.merchant.active 为真且当前时间 now 小于到访截止时间 until 的布尔值。 | ← [`E.sellToMerchant`](#u-f19b5e5e9d) |
| <a id="u-f19b5e5e9d"></a>L215–243 | 函数 | 　↳ `E.sellToMerchant(state, productId, count, now)` | 引擎方法 E.sellToMerchant：把仓库物品卖给当前到访的游商——先刷新游商状态并确认正在营业，再匹配报价商品与剩余收购额度，按库存、剩余额度和玩家出售数量三者的最小值成交结算。 | → [`E.ensureMerchant`](#u-f543fda96e) [`E.merchantActive`](#u-3934b602ed) |

### `app/farm-engine/engine-pond.js` <a id="f-08cf591515"></a>

> 鱼塘与养殖综合照料规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现买苗放养等级与资金校验、撒食加速与水质维护、增氧、按水质/天气/升级加成的起网收获、一键起网，以及牧场畜栏与鱼塘联合的一键投喂清洁和收获。

- 类型 js · 156 行 · 6,720 字节 · blob `33d1f606df` · 解析：acorn (module) · 索引单元 18
- 内容完全相同的副本：[`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-37f8246240"></a>L6–156 | 语句 | `(IIFE)()` | 鱼塘养殖模块的整体 IIFE（engine-pond.js 文件主体）：挂载鱼塘相关引擎方法，覆盖买苗放养等级/花费校验、撒食缩短生长并改善水质、增氧提升水质、结合天气与升级加成起网收获（水质影响鳞肉产量）、多塘一键起网，以及牧场+鱼塘联合的一键投喂清洁与收获汇总。 |  |
| <a id="u-bc16bf0f01"></a>L6–156 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-29306fcd93"></a>L13–15 | 函数 | 　↳ `getPond(state, index)` | 内部函数 getPond：按数组下标安全读取 state.ponds 中的一口鱼塘对象，不存在时返回 null。 | ← [`E.stockPond`](#u-1981e6a7f2) [`E.feedPond`](#u-67884d0f75) [`E.oxygenatePond`](#u-61e99048fc) [`harvestPond`](#u-2b4bfefc3b) [`E.harvestPond`](#u-6a07422c1a) |
| <a id="u-8e1e27542e"></a>L17–19 | 函数 | 　↳ `pondLevel(state)` | 内部函数 pondLevel：读取当前玩家鱼塘业务的等级（E.levels(state).pond.level），用于鱼苗品种解锁判断。 | ← [`E.stockPond`](#u-1981e6a7f2) |
| <a id="u-1981e6a7f2"></a>L21–41 | 函数 | 　↳ `E.stockPond(state, index, speciesId, now)` | 引擎方法 E.stockPond：向空鱼塘投苗放养——校验鱼塘存在且为空、鱼种存在、鱼塘等级达标且缘元足够，扣鱼苗费后把该塘重置为 growing 状态并设置生长周期与初始水质 90。 | → [`getPond`](#u-29306fcd93) [`pondLevel`](#u-8e1e27542e) |
| <a id="u-67884d0f75"></a>L43–56 | 函数 | 　↳ `E.feedPond(state, index, now)` | 引擎方法 E.feedPond：给生长中的鱼塘撒食——每轮限撒一次、扣除 CONFIG.feedPondCost，把剩余生长时间缩短约 28%（乘 0.72），同时把水质提升 12 点（上限 100）并推进 feedpond 任务。 | → [`getPond`](#u-29306fcd93)<br>← [`E.livestockCareAll`](#u-b4f2e5583c) |
| <a id="u-61e99048fc"></a>L58–67 | 函数 | 　↳ `E.oxygenatePond(state, index)` | 引擎方法 E.oxygenatePond：给水质未达 96 的鱼塘增氧，扣除 CONFIG.oxygenCost 缘元后把水质提升 25（上限 100）并推进 feedpond 任务进度。 | → [`getPond`](#u-29306fcd93) |
| <a id="u-2b4bfefc3b"></a>L69–98 | 函数 | 　↳ `harvestPond(state, index, now)` | 内部函数 harvestPond：结算一口已达 ready 状态鱼塘的内部收获逻辑——结合鱼塘升级与气候加成计算各产出物数量，按水质规则调整（低于 60 减产、高于 90 鳞肉多收）后经 E.addGain 入库品质与变异，累计农场经验与任务后把鱼塘重置为空塘并返回各产出明细文本。 | → [`getPond`](#u-29306fcd93)<br>← [`E.harvestPond`](#u-6a07422c1a) [`E.harvestAllPonds`](#u-d394312834) |
| <a id="u-25a889b999"></a>L77–93 | 回调 | 　　↳ `Object.keys(species.yield).forEach(fn) callback(id)` | 鱼塘起网收获的内部循环：遍历该鱼种各项产出物，按升级与气候加成计算数量并应用水质规则（低于 60 减产、高于 90 鳞肉多收一份），经 E.addGain 入仓品质与变异后拼接中文收获明细。 |  |
| <a id="u-6a07422c1a"></a>L100–106 | 函数 | 　↳ `E.harvestPond(state, index, now)` | 引擎方法 E.harvestPond：给单口已达 ready 状态的鱼塘起网收获，调用内部收获结算函数后返回 ok 与拼接好的鱼获清单文案。 | → [`getPond`](#u-29306fcd93) [`harvestPond`](#u-2b4bfefc3b)<br>← [`E.livestockHarvestAll`](#u-8ad756869b) |
| <a id="u-d394312834"></a>L108–118 | 函数 | 　↳ `E.harvestAllPonds(state, now)` | 引擎方法 E.harvestAllPonds：一键起网所有鱼群已成熟（state==='ready'）的鱼塘，汇总各塘收获清单文本，没有可收鱼塘时返回失败提示。 | → [`harvestPond`](#u-2b4bfefc3b) |
| <a id="u-3c8c97e3dc"></a>L110–115 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, index)` | E.harvestAllPonds 内的遍历回调：对每个放有鱼种且状态为 ready 的鱼塘调用内部 harvestPond 结算并把产出文本追加到汇总数组。 |  |
| <a id="u-b4f2e5583c"></a>L121–133 | 函数 | 　↳ `E.livestockCareAll(state, now)` | 引擎方法 E.livestockCareAll：养殖区一键照料——自动给饥饿畜栏喂食、给洁净度低于 70 的畜栏清扫、给未撒食的生长鱼塘投喂，汇总各类完成的次数并返回中文提示。 | → [`E.feedPond`](#u-67884d0f75) |
| <a id="u-bd6076af11"></a>L123–126 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, i)` | E.livestockCareAll 内的畜栏遍历回调：对处于 hungry 状态的畜栏调用 E.feedPen 喂食并计数，对洁净度低于 70 的栏舍调用 E.cleanPen 清洁并计数。 |  |
| <a id="u-f0392c00d5"></a>L127–129 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, i)` | E.livestockCareAll 内的鱼塘遍历回调：挑出已放鱼、处于 growing 阶段且本轮未撒食的鱼塘调用 E.feedPond 投喂并累加完成塘数。 |  |
| <a id="u-8ad756869b"></a>L135–153 | 函数 | 　↳ `E.livestockHarvestAll(state, now)` | 引擎方法 E.livestockHarvestAll：一键收取所有已达 ready 状态的畜栏和鱼塘产出，分别调用 E.collectPen 与 E.harvestPond 并统计成功收取总数。 | → [`E.harvestPond`](#u-6a07422c1a) |
| <a id="u-5e5f47be6a"></a>L137–142 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, i)` | E.livestockHarvestAll 内的畜栏遍历回调：对放有牲畜且状态为 ready 的栏位调用 E.collectPen，成功收取则把提示文案追加到汇总列表。 |  |
| <a id="u-66c1e8d2f0"></a>L144–149 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, i)` | E.livestockHarvestAll 内的鱼塘遍历回调：对放有鱼且状态为 ready 的鱼塘调用 E.harvestPond，成功起网则给 pondCount 计数加 1。 |  |

### `app/farm-engine/engine-ranch.js` <a id="f-17c9d52cc8"></a>

> 牧场养殖规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现按洁净度、天气季节与升级加成的畜产收获及变异结算、优先消耗普通玉米保持品质标签守恒的喂食、单栏/一键收取与清洁，以及幼崽购买入栏校验。

- 类型 js · 139 行 · 5,885 字节 · blob `267d1bf5d5` · 解析：acorn (module) · 索引单元 14
- 内容完全相同的副本：[`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7af8c3bf24"></a>L5–139 | 语句 | `(IIFE)()` | 牧场养殖模块的整体 IIFE（engine-ranch.js 文件主体）：挂载牲畜养殖规则到 window.YYZ_ENGINE，包含按洁净度与升级/气候加成结算畜产与品质变异、优先消耗普通玉米再动高级标签的喂食逻辑、单栏/全部收取与清洁、幼崽购买入栏的等级/栏位/资金校验。 |  |
| <a id="u-18337db7f6"></a>L5–139 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c187e1d3af"></a>L11–13 | 函数 | 　↳ `getPen(state, index)` | 内部函数 getPen：按下标读取 state.pens 中的畜栏对象，越界或不存在时返回 null。 | ← [`collectPen`](#u-1df89bb888) [`E.feedPen`](#u-6b6fe0913f) [`E.collectPen`](#u-21452e1043) [`E.cleanPen`](#u-a8f5d2c956) |
| <a id="u-1df89bb888"></a>L15–35 | 函数 | 　↳ `collectPen(state, index)` | 内部函数 collectPen：结算一个已达 ready 状态畜栏的内部收取逻辑——按牧场升级与季节天气加成计算产量，栏舍洁净度低于 60 时减产 1 份并标记 dirty，经 E.addGain 分配品质与变异、增加牧场经验后重置栏位并返回数量明细。 | → [`getPen`](#u-c187e1d3af)<br>← [`E.collectPen`](#u-21452e1043) [`E.collectAllPens`](#u-b2e90f0dea) |
| <a id="u-cbc12cb5b1"></a>L37–46 | 函数 | 　↳ `gainText(r)` | 内部函数 gainText（牧场）：把畜产收取结果格式化为中文说明，列出总数量、精良/优质标签数量、额外变异产出，并在因栏舍脏污少收时附上提示。 | ← [`E.collectPen`](#u-21452e1043) |
| <a id="u-6b6fe0913f"></a>L48–75 | 函数 | 　↳ `E.feedPen(state, index, now)` | 引擎方法 E.feedPen：给饥饿畜栏喂玉米——校验牲畜处于 hungry 且库存玉米满足饲料需求后，按普通无标签玉米优先、精良其次、优质最后的顺序扣减并同步扣减品质标签保持库存守恒。 | → [`getPen`](#u-c187e1d3af) |
| <a id="u-21452e1043"></a>L77–83 | 函数 | 　↳ `E.collectPen(state, index)` | 引擎方法 E.collectPen：收取单个已达 ready 状态畜栏的畜产，校验栏内牲畜与产出状态后调用内部 collectPen 计算产量与变异并返回格式化提示。 | → [`getPen`](#u-c187e1d3af) [`collectPen`](#u-1df89bb888) [`gainText`](#u-cbc12cb5b1) |
| <a id="u-a8f5d2c956"></a>L85–92 | 函数 | 　↳ `E.cleanPen(state, index)` | 引擎方法 E.cleanPen：清洁单个洁净度未满 100 的畜栏，把 clean 直接恢复为 100 并推进 clean 庄务进度。 | → [`getPen`](#u-c187e1d3af) |
| <a id="u-b2e90f0dea"></a>L94–104 | 函数 | 　↳ `E.collectAllPens(state)` | 引擎方法 E.collectAllPens：一键收取全部已达 ready 状态的畜栏产出，汇总各栏收取的名称、数量与变异提示，没有可收栏位时返回失败提示。 | → [`collectPen`](#u-1df89bb888) |
| <a id="u-9c6d5d4565"></a>L96–101 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, index)` | E.collectAllPens 内的畜栏遍历回调：跳过空栏与未成熟栏，对 ready 栏位调用内部 collectPen 收获并把名称、产量及变异提示加入汇总数组。 |  |
| <a id="u-fcd503877e"></a>L106–117 | 函数 | 　↳ `E.cleanAllPens(state)` | 引擎方法 E.cleanAllPens：一键清洁所有洁净度不足 100 的畜栏，将每栏 clean 置为 100、统计清洁栏数并按数量推进 clean 任务。 |  |
| <a id="u-4a62427a85"></a>L108–113 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen)` | E.cleanAllPens 内的遍历回调：把 clean 小于 100 的栏舍洁净度重置为 100 并把已清洁栏数计数加 1。 |  |
| <a id="u-38875ecd96"></a>L119–136 | 函数 | 　↳ `E.buyAnimal(state, animalId)` | 引擎方法 E.buyAnimal：购买幼崽放入首个空畜栏——校验动物品种存在、牧场等级达标、存在空栏位且缘元足够，扣除幼崽价格后把该栏置为 hungry 状态且洁净度 100。 |  |
| <a id="u-61bf40de1c"></a>L124 | 回调 | 　　↳ `state.pens.findIndex(fn) callback(pen)` | （内联小回调） |  |

### `app/farm-engine/engine-state.js` <a id="f-8630b70415"></a>

> 农庄共享引擎基础模块（IIFE 初始化 window.YYZ_ENGINE）：提供 04:00 日切日期键、按日确定性随机、库存与品质标签增减守恒、变异独立乘区、天气季节加成、每日任务池抽取与进度、作物问题冻结结算、客栈订单与营业批次排单/惩罚、初始存档、等级换算、读档补水和全局 tick 推进。

- 类型 js · 807 行 · 32,480 字节 · blob `9520d4cd36` · 解析：acorn (module) · 索引单元 80
- 内容完全相同的副本：[`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-55af8e15de"></a>L6–807 | 语句 | `(IIFE)()` | 农庄引擎公共基础模块的整体 IIFE（engine-state.js 主体）：初始化 window.YYZ_ENGINE 与 04:00 日切常量，提供按日确定性随机（dayKey/dayRandom/mulberry）、库存与品质标签拆分/扣料、变异独立乘区产出、天气季节加成、每日任务与气候轮换、地块/订单进度与问题结算、客栈批次排单与开局、等级/读档补水、批次流失惩罚和全局 tick 推进。 |  |
| <a id="u-92c329328b"></a>L6–807 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4a0974d8ad"></a>L17–20 | 函数 | 　↳ `E.dayKey(ts)` | 引擎方法 E.dayKey：把传入时间戳（秒或毫秒）按配置的每日重置小时（默认凌晨 4 点）回推偏移后，格式化为本地 YYYY-M-D 业务日期字符串。 | ← [`E.ensureDaily`](#u-999dbc227a) |
| <a id="u-df84a5028a"></a>L23–30 | 函数 | 　↳ `seedOf(str)` | 内部函数 seedOf：用 FNV-1a 哈希算法把字符串映射为 32 位无符号整数随机种子，供按天确定性随机使用。 | ← [`E.dayRandom`](#u-8e52e6d1e2) [`E.rollDailyClimate`](#u-a3a0c03829) |
| <a id="u-dd99010821"></a>L31–39 | 函数 | 　↳ `mulberry(seed)` | 内部函数 mulberry：实现 mulberry32 伪随机数生成器工厂，根据初始种子返回一个每次调用产出 [0,1) 均匀分布浮点数的闭包函数。 | ← [`E.dayRandom`](#u-8e52e6d1e2) |
| <a id="u-12e2d7a074"></a>L33–38 | 回调 | 　　↳ `(returned fn)()` | mulberry32 生成器返回的内部采样闭包：推进内部状态 a 并通过位运算与乘法混淆输出 [0,1) 区间的确定性伪随机小数。 |  |
| <a id="u-8e52e6d1e2"></a>L40–42 | 函数 | 　↳ `E.dayRandom(key, salt)` | 引擎方法 E.dayRandom：以「日期 key + 盐值 salt」拼字符串经 seedOf 取种子后创建 mulberry 随机源，保证同一天同一盐值的随机序列可复现。 | → [`mulberry`](#u-dd99010821) [`seedOf`](#u-df84a5028a)<br>← [`E.rollDailyTasks`](#u-f1fe2f6e06) [`E.rollDailyClimate`](#u-a3a0c03829) |
| <a id="u-17d0e092bc"></a>L44–46 | 函数 | 　↳ `E.addItem(state, id, count)` | 引擎方法 E.addItem：向仓库增加指定物品 id 的数量（无库存记录时从 0 起累加）。 | ← [`E.addGain`](#u-001329f798) |
| <a id="u-9f39169ab4"></a>L48–53 | 函数 | 　↳ `E.hasItems(state, need)` | 引擎方法 E.hasItems：检查仓库库存是否满足 need 字典中列出的每一种物品及其所需数量，全部满足才返回 true。 | ← [`E.hasNeed`](#u-7cb2ca9376) |
| <a id="u-3c2e89f5bb"></a>L56–58 | 函数 | 　↳ `E.mutantCount(state, id)` | 引擎方法 E.mutantCount：读取仓库中指定物品的独立变异库存数量（state.mutant[id]），没有记录时返回 0。 | ← [`E.hasNeed`](#u-7cb2ca9376) |
| <a id="u-7cb2ca9376"></a>L60–68 | 函数 | 　↳ `E.hasNeed(state, dish)` | 引擎方法 E.hasNeed：判断当前库存能否做出指定菜品——普通原料（need）与变异原料需求（needMutant）都足够才返回 true。 | → [`E.hasItems`](#u-9f39169ab4) [`E.mutantCount`](#u-3c2e89f5bb)<br>← [`E.makeableDishes`](#u-6bc65b399b) [`E.makeableFoods`](#u-7dc8e188f9) [`E.makeableDrinks`](#u-a43a857a45) |
| <a id="u-95076ca738"></a>L70–91 | 函数 | 　↳ `E.takeNeed(state, dish)` | 引擎方法 E.takeNeed：按菜品需求扣减仓库原料并统计实际消耗的高级品质——每种原料按优质优先、精良其次的顺序扣品质标签并记录用量，供后续计算菜品品质加成（后段处理变异原料扣减）。 |  |
| <a id="u-c4bf931d31"></a>L94–104 | 函数 | 　↳ `E.qualitySplit(total, rand)` | 引擎方法 E.qualitySplit：把总产量按概率拆分为普通、精良（22% 区间）、优质（8% 概率）三档标签数量，可选传入自定义随机函数 rand。 | ← [`E.addGain`](#u-001329f798) |
| <a id="u-001329f798"></a>L107–125 | 函数 | 　↳ `E.addGain(state, id, total, rareBonusPct)` | 引擎方法 E.addGain：收获物入库统一入口——把数量取整后加入 inventory 并按 qualitySplit 累加精良/优质标签，再独立判定变异概率（基础 mutationChance + rareBonusPct）额外产出变异材料并累计到 state.mutant。 | → [`E.qualitySplit`](#u-c4bf931d31) [`E.addItem`](#u-17d0e092bc) |
| <a id="u-d313e1e0bf"></a>L128–136 | 函数 | 　↳ `E.climate(state)` | 引擎方法 E.climate：汇总当日天气与当前季节对作物产量（cropPct）、畜产产量（animalPct）与稀有/变异加成（rarePct）的三项百分比加成。 |  |
| <a id="u-d696aafbd0"></a>L139–149 | 函数 | 　↳ `E.upgradeBonus(state, kind)` | 引擎方法 E.upgradeBonus：根据指定升级线（field/ranch/pond/inn）当前等级，累加 D.UPGRADES 配置中从 1 级到当前级的产量百分比 yieldPct 与稀有加成 rarePct。 |  |
| <a id="u-1de563dc99"></a>L151–153 | 函数 | 　↳ `E.emptyPlot()` | 引擎方法 E.emptyPlot：构造并返回一个未种植的标准空地块对象（作物、时间与问题字段全空）。 | ← [`E.createInitialState`](#u-a6da51f9d2) [`E.tick`](#u-fe8f3b8fc7) |
| <a id="u-ae57e1fe45"></a>L155–157 | 函数 | 　↳ `E.emptyPen(id)` | 引擎方法 E.emptyPen：按栏位 id 构造一个未放养的标准空畜栏对象（状态 empty、洁净度 100）。 | ← [`E.createInitialState`](#u-a6da51f9d2) [`E.tick`](#u-fe8f3b8fc7) |
| <a id="u-af54aa5371"></a>L159–161 | 函数 | 　↳ `E.emptyPond(id)` | 引擎方法 E.emptyPond：按塘位 id 构造一个未放鱼的标准空鱼塘对象（状态 empty、水质 90、未投喂）。 | ← [`E.tick`](#u-fe8f3b8fc7) |
| <a id="u-f1fe2f6e06"></a>L167–188 | 函数 | 　↳ `E.rollDailyTasks(key)` | 引擎方法 E.rollDailyTasks：用日期种子确定性随机抽取每日庄务——从 TASK_POOL 按难度 1/2/3 分组不放回抽 4 个简单 + 2 个中等任务，另有 10% 概率加入困难任务。 | → [`E.dayRandom`](#u-8e52e6d1e2) [`pick`](#u-5736a1314c)<br>← [`E.ensureDaily`](#u-999dbc227a) |
| <a id="u-3dca9d3947"></a>L170 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-dbcd6c01cb"></a>L171 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-c11afd60a8"></a>L172 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-5736a1314c"></a>L173–180 | 函数 | 　　↳ `pick(arr, n)` | 内部辅助函数 pick：从数组 arr 中用传入的日种子随机函数 rand 不放回地随机抽取 n 个元素，返回新数组且不改动原列表。 | ← [`E.rollDailyTasks`](#u-f1fe2f6e06) |
| <a id="u-29611e7c23"></a>L185–187 | 回调 | 　　↳ `chosen.map(fn) callback(t)` | E.rollDailyTasks 内的任务映射：把抽中的任务模板转成运行期任务实例，附带初始进度 0、难度对应的目标奖励（E.TASK_REWARD）及未领取标记。 |  |
| <a id="u-a3a0c03829"></a>L190–206 | 函数 | 　↳ `E.rollDailyClimate(key)` | 引擎方法 E.rollDailyClimate：按日期 key 确定当日季节与天气——季节按 epochDays/seasonDays 周期在 SEASONS 列表中轮转，天气用日种子在 WEATHERS 中随机抽取，返回两者的产出加成字段。 | → [`E.dayRandom`](#u-8e52e6d1e2) [`seedOf`](#u-df84a5028a)<br>← [`E.ensureDaily`](#u-999dbc227a) |
| <a id="u-1af9ca1d74"></a>L208–218 | 函数 | 　↳ `E.tasks(state)` | 引擎方法 E.tasks：把存档里的每日任务进度列表映射成前端视图结构（id、文案、封顶后的进度 count、目标 target、完成 done 与已领 claimed 状态）。 | ← [`E.allTasksDone`](#u-922f637a31) |
| <a id="u-7ecae9d553"></a>L210–217 | 回调 | 　　↳ `(daily.tasks \|\| []).map(fn) callback(t)` | E.tasks 内的任务映射回调：把单条任务记录格式化为展示对象，进度封顶在目标值以内并计算是否已完成与是否已领奖。 |  |
| <a id="u-922f637a31"></a>L220–223 | 函数 | 　↳ `E.allTasksDone(state)` | 引擎方法 E.allTasksDone：判断今日是否存在庄务任务且 E.tasks 返回的每一项任务进度均已达标（done 全部为真）。 | → [`E.tasks`](#u-1af9ca1d74) |
| <a id="u-83ef0e3688"></a>L222 | 回调 | 　　↳ `list.every(fn) callback(t)` | （内联小回调） |  |
| <a id="u-b2f393a758"></a>L225–236 | 函数 | 　↳ `E.progressTask(state, key, n)` | 引擎方法 E.progressTask：给指定 key 的当日未完成任务推进 n（默认 1）点进度（封顶在 target），返回 1 表示本次有推进、0 表示无匹配任务或已完成。 | ← [`E.tick`](#u-fe8f3b8fc7) |
| <a id="u-245cd0bd1d"></a>L238–243 | 函数 | 　↳ `E.plotStatus(p, now)` | 引擎方法 E.plotStatus：返回地块当前状态标签——空地 empty、有问题待处理 issue、已到成熟期 ready 或生长中 growing。 |  |
| <a id="u-5b6e420ea0"></a>L245–249 | 函数 | 　↳ `E.plotRemaining(p, now)` | 引擎方法 E.plotRemaining：计算地块距离成熟的剩余毫秒数，若因问题处于停工状态则返回冻结在 stoppedAt 时的剩余时长。 | ← [`E.plotProgress`](#u-2e49129a83) |
| <a id="u-0d0d04d89e"></a>L252–284 | 函数 | 　↳ `E.settlePlotIssueState(p, now, events, index)` | 引擎方法 E.settlePlotIssueState：结算单块作物地块的问题触发状态——清理已经过期或无效的排期问题（pending），或到达 issueAt 时把 pending 转为正式问题 issue、记录停工时刻 stoppedAt 并暂停成熟提示。 | ← [`E.hydrate`](#u-a9d075c34a) [`E.tick`](#u-fe8f3b8fc7) |
| <a id="u-2e49129a83"></a>L286–291 | 函数 | 　↳ `E.plotProgress(p, now)` | 引擎方法 E.plotProgress：计算作物生长进度比例（0 到 1），用 1 减去剩余时间占该作物总生长周期 growMs 的比值。 | → [`E.plotRemaining`](#u-5b6e420ea0) |
| <a id="u-e614b4c296"></a>L293–297 | 函数 | 　↳ `E.orderRemaining(order, now)` | 引擎方法 E.orderRemaining：按订单所处阶段返回剩余毫秒数——等餐阶段取耐心截止剩余时间，用餐阶段取用餐结束剩余时间，离店阶段返回 0。 | ← [`E.orderProgress`](#u-26df494e9a) |
| <a id="u-26df494e9a"></a>L299–303 | 函数 | 　↳ `E.orderProgress(order, now)` | 引擎方法 E.orderProgress：返回订单当前阶段的进度比例（0 到 1），等餐按 patienceMs、用餐按 CONFIG.eatMs 归一化。 | → [`E.orderRemaining`](#u-e614b4c296) |
| <a id="u-fe190d5d35"></a>L305–318 | 函数 | 　↳ `E.feedBatch(state, now)` | 引擎方法 E.feedBatch（水质自然衰减）：按 waterTickMs 周期步长结算各已放鱼鱼塘的水质自然下降，每步扣 1 点且最低不低于 35，推进 lastWaterAt 计时并返回水质是否有变化。 | ← [`E.hydrate`](#u-a9d075c34a) [`E.tick`](#u-fe8f3b8fc7) |
| <a id="u-1926c835df"></a>L307–316 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p)` | E.feedBatch 内的鱼塘水质衰减循环：对距离上次结算累计了整周期步数的鱼塘扣减对应水质点数（下限 35）并把 lastWaterAt 向前推进相应毫秒。 |  |
| <a id="u-3380f6f841"></a>L321–340 | 函数 | 　↳ `E.makeOrder(slot, spec, now)` | 引擎方法 E.makeOrder：按槽位号、客人点单规格 spec 与当前时间构造一个客栈订单对象，初始化等待阶段、偏好范围、饮品/菜品份数、老饕事件和耐心截止时间。 | ← [`E.fillSlot`](#u-e211401258) |
| <a id="u-2687dafa0c"></a>L343–345 | 函数 | 　↳ `E.isDrink(dish)` | 引擎方法 E.isDrink：判断一道菜品是否属于饮品（dish.drink 为真或分类 cat 为「饮品」）。 | ← [`E.makeableFoods`](#u-7dc8e188f9) [`E.makeableDrinks`](#u-a43a857a45) |
| <a id="u-6bc65b399b"></a>L348–350 | 函数 | 　↳ `E.makeableDishes(state)` | 引擎方法 E.makeableDishes：筛选出当前仓库原料（含变异需求）足够制作的全部菜品列表（含饮品与食物）。 | → [`E.hasNeed`](#u-7cb2ca9376)<br>← [`E.rollOrderSpec`](#u-c56faeceae) |
| <a id="u-aa96de80bb"></a>L349 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-7dc8e188f9"></a>L352–354 | 函数 | 　↳ `E.makeableFoods(state)` | 引擎方法 E.makeableFoods：筛选出当前库存能制作且不属于饮品的食物菜品列表。 | → [`E.isDrink`](#u-2687dafa0c) [`E.hasNeed`](#u-7cb2ca9376)<br>← [`E.rollOrderSpec`](#u-c56faeceae) [`E.startBatch`](#u-f9168788db) |
| <a id="u-b210ec4b00"></a>L353 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-a43a857a45"></a>L356–358 | 函数 | 　↳ `E.makeableDrinks(state)` | 引擎方法 E.makeableDrinks：筛选出当前库存能制作且属于饮品分类的菜品列表。 | → [`E.isDrink`](#u-2687dafa0c) [`E.hasNeed`](#u-7cb2ca9376)<br>← [`E.rollOrderSpec`](#u-c56faeceae) |
| <a id="u-63d159bcef"></a>L357 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-410479f9d1"></a>L361–376 | 函数 | 　↳ `E.pickWeightedDish(list, r, counts)` | 引擎方法 E.pickWeightedDish：按菜品 weight 加权随机挑一道菜，内部权重函数会对本轮已出现过的锚点菜按出现次数降权（除以 1+2*已选次数）以减少重复点同一道菜。 | → [`w`](#u-3acf7c9a97)<br>← [`E.rollOrderSpec`](#u-c56faeceae) |
| <a id="u-3acf7c9a97"></a>L362–367 | 函数 | 　　↳ `w(d)` | E.pickWeightedDish 内的菜品权重函数：基础权重取 d.weight（默认 100）除以 1 + 本轮已出现次数的两倍，实现重复锚点菜降权。 | ← [`E.pickWeightedDish`](#u-410479f9d1) |
| <a id="u-c56faeceae"></a>L378–433 | 函数 | 　↳ `E.rollOrderSpec(state, rand, counts)` | 引擎方法 E.rollOrderSpec：随机生成一份客人点单规格——优先从当前可做的食物（不足时退到可做菜品）中抽取，按 prefChance 概率产生口味偏好范围（品类或具体材料）、按 gourmetChance 概率产生老饕事件及对应需求份数。 | → [`E.makeableFoods`](#u-7dc8e188f9) [`E.makeableDishes`](#u-6bc65b399b) [`E.pickWeightedDish`](#u-410479f9d1) [`E.innBonus`](#u-a337939525) [`E.makeableDrinks`](#u-a43a857a45)<br>← [`E.startBatch`](#u-f9168788db) |
| <a id="u-a68ec138e2"></a>L436–440 | 函数 | 　↳ `E.dishMatchesPref(dish, pref)` | 引擎方法 E.dishMatchesPref：判断菜品是否符合客人点单的口味偏好范围——无偏好时恒真，type 为 cat 时比对菜品分类，否则检查菜品配方 need 是否包含指定材料。 |  |
| <a id="u-ad7361147b"></a>L442–444 | 函数 | 　↳ `E.initialOrders(now)` | 引擎方法 E.initialOrders：返回初始空订单座位数组（开局尚未接待客人时为空列表 []）。 |  |
| <a id="u-2bec0a4f35"></a>L446–448 | 函数 | 　↳ `E.minDishesToOpen()` | 引擎方法 E.minDishesToOpen：读取开始客栈营业所需的最少可做菜品种类数（取配置 I.minDishesToOpen，默认 5 道）。 | ← [`E.startBatch`](#u-f9168788db) |
| <a id="u-037da9b654"></a>L450–456 | 函数 | 　↳ `E.batchDishCap(state)` | 引擎方法 E.batchDishCap：计算营业批次内同一道菜最多可点份数上限，按批次总人数乘 sameDishCapRatio（默认 0.35）向上取整并不低于最小上限 minCap（默认 3）。 |  |
| <a id="u-f9168788db"></a>L458–482 | 函数 | 　↳ `E.startBatch(state, now)` | 引擎方法 E.startBatch：开启一轮客栈营业批次——校验当前无进行中批次且可做食物不少于最低门槛后，随机决定本批接待总人数并初始化批次计数，生成整批客人的点单队列。 | → [`E.makeableFoods`](#u-7dc8e188f9) [`E.minDishesToOpen`](#u-2bec0a4f35) [`E.rollOrderSpec`](#u-c56faeceae) [`E.innSlots`](#u-6718f75eb0) [`E.fillSlot`](#u-e211401258) |
| <a id="u-6718f75eb0"></a>L484–489 | 函数 | 　↳ `E.innSlots(state)` | 引擎方法 E.innSlots：获取客栈当前可用接待座位数——客栈升级后取对应升级等级定义的 slots，未升级时取配置默认 I.slots。 | ← [`E.startBatch`](#u-f9168788db) |
| <a id="u-a337939525"></a>L491–502 | 函数 | 　↳ `E.innBonus(state)` | 引擎方法 E.innBonus：累加客栈当前升级等级带来的耐心时长加成 patiencePct、小费加成 tipPct 和老饕出现率加成 gourmetPct。 | ← [`E.rollOrderSpec`](#u-c56faeceae) [`E.fillSlot`](#u-e211401258) |
| <a id="u-e211401258"></a>L504–521 | 函数 | 　↳ `E.fillSlot(state, slot, now)` | 引擎方法 E.fillSlot：从点单队列取一份规格填充指定空座位——避开其他在座客人已选中的角色随机分配顾客形象，套用客栈耐心加成后创建订单对象放入 state.orders。 | → [`E.innBonus`](#u-a337939525) [`E.makeOrder`](#u-3380f6f841)<br>← [`E.startBatch`](#u-f9168788db) [`E.tick`](#u-fe8f3b8fc7) |
| <a id="u-ac501313d7"></a>L511–513 | 回调 | 　　↳ `state.orders.forEach(fn) callback(o, i)` | E.fillSlot 内的在座顾客去重遍历：把其他非本槽位且非离店状态的顾客 customerId 记录进已占用集合，避免同一客人同时坐两位。 |  |
| <a id="u-83ffa9f569"></a>L514 | 回调 | 　　↳ `D.CUSTOMERS.filter(fn) callback(c)` | （内联小回调） |  |
| <a id="u-b7c90b663c"></a>L523–526 | 函数 | 　↳ `E.batchFinished(state)` | 引擎方法 E.batchFinished：判断当前营业批次是否已完成——批次对象存在且处于 active 状态并且标记了 done。 |  |
| <a id="u-e56cdcad90"></a>L529–532 | 函数 | 　↳ `E.upgradeDef(kind, level)` | 引擎方法 E.upgradeDef：在指定升级线配置表（D.UPGRADES[kind]）中查找等级等于 level 的升级定义项，找不到时返回 null。 |  |
| <a id="u-be9b3ea910"></a>L531 | 回调 | 　　↳ `list.find(fn) callback(u)` | （内联小回调） |  |
| <a id="u-a6da51f9d2"></a>L534–579 | 函数 | 　↳ `E.createInitialState(now)` | 引擎方法 E.createInitialState：创建一份全新的 v1 农庄初始存档（初始缘元、农场/牧场/鱼塘经验与客栈声望初值、预置几块不同进度含杂草问题的示范田以及后续空栏/空塘、默认升级与库存结构）。 | → [`E.emptyPlot`](#u-1de563dc99) [`E.emptyPen`](#u-ae57e1fe45) [`E.ensureDaily`](#u-999dbc227a)<br>← [`E.hydrate`](#u-a9d075c34a) |
| <a id="u-999dbc227a"></a>L581–614 | 函数 | 　↳ `E.ensureDaily(state, now)` | 引擎方法 E.ensureDaily：确保存档的每日数据与当前业务日期 key 对齐——跨日时重置 daily 并重新掷当天庄务、天气季节与批次状态；同日缺失字段（任务、天气或批次）时补全默认值。 | → [`E.dayKey`](#u-4a0974d8ad) [`E.rollDailyClimate`](#u-a3a0c03829) [`E.rollDailyTasks`](#u-f1fe2f6e06)<br>← [`E.createInitialState`](#u-a6da51f9d2) [`E.hydrate`](#u-a9d075c34a) |
| <a id="u-33e5589811"></a>L616–635 | 函数 | 　↳ `E.levels(state)` | 引擎方法 E.levels：根据农场、牧场、鱼塘各自经验值对照 D.LEVELS 阈值表计算当前等级、本级起点、下一级门槛与升级进度比例。 |  |
| <a id="u-13241df7e4"></a>L619–632 | 回调 | 　　↳ `['farm', 'ranch', 'pond'].forEach(fn) callback(key)` | E.levels 内的业务线遍历回调：为 farm、ranch、pond 三条线分别用对应经验字段算出等级与到下一级的进度比例并写入返回对象。 |  |
| <a id="u-a9d075c34a"></a>L637–663 | 函数 | 　↳ `E.hydrate(raw, now)` | 引擎方法 E.hydrate：把存档里的原始农庄 JSON 补水为可用运行态——版本或核心数组不符时重建初始存档；有效存档则刷新每日数据并结算离线期间的作物问题、牲畜与鱼塘成熟状态。 | → [`E.createInitialState`](#u-a6da51f9d2) [`E.ensureDaily`](#u-999dbc227a) [`E.settlePlotIssueState`](#u-0d0d04d89e) [`E.feedBatch`](#u-fe190d5d35) |
| <a id="u-16b3dd1006"></a>L644–646 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p)` | E.hydrate 内的作物地块补水遍历：逐块调用 E.settlePlotIssueState 结算离线期间的排期问题触发与状态推进。 |  |
| <a id="u-8b027e7574"></a>L648–650 | 回调 | 　　↳ `state.pens.forEach(fn) callback(p)` | E.hydrate 内的畜栏补水遍历：把离线期间已到成熟时刻 readyAt 的 producing 畜栏状态推进为可收取的 ready。 |  |
| <a id="u-fee440068c"></a>L652–654 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p)` | E.hydrate 内的鱼塘补水遍历：把离线期间已过 readyAt 的 growing 鱼塘状态推进为可起网的 ready。 |  |
| <a id="u-87146a1583"></a>L666–688 | 函数 | 　↳ `E.settleBatchPenalty(state, b)` | 引擎方法 E.settleBatchPenalty：结算客栈营业批次的客人流失惩罚（只结算一次）——按流失客人数占批次总人数的比例扣减部分营业收入（保底余额不为负）并按比例扣减客栈声望进度。 | ← [`E.tick`](#u-fe8f3b8fc7) |
| <a id="u-fe8f3b8fc7"></a>L690–804 | 函数 | 　↳ `E.tick(state, now)` | 引擎方法 E.tick：农庄主时间推进函数——依次结算农田问题触发与成熟事件、畜栏与鱼塘产出成熟、升级施工完工，以及后续加工队列与客栈订单超时/用餐/散场推进，返回状态变更标记与提示事件数组。 | → [`E.settlePlotIssueState`](#u-0d0d04d89e) [`E.emptyPlot`](#u-1de563dc99) [`E.emptyPen`](#u-ae57e1fe45) [`E.emptyPond`](#u-af54aa5371) [`E.feedBatch`](#u-fe190d5d35) [`E.fillSlot`](#u-e211401258) …+2 |
| <a id="u-e2a706aa6b"></a>L694–701 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p, index)` | E.tick 内的农田遍历：对种有作物的地块调用 E.settlePlotIssueState 结算问题状态，若首次进入无问题的可收获状态则推送「作物成熟了」事件。 |  |
| <a id="u-d67b9be807"></a>L703–709 | 回调 | 　　↳ `state.pens.forEach(fn) callback(p, index)` | E.tick 内的畜栏遍历：把已到 readyAt 的 producing 畜栏转为 ready 并推送「第 X 栏的某牲畜可以收取了」提示事件。 |  |
| <a id="u-28a1b1ec3f"></a>L711–717 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p, index)` | E.tick 内的鱼塘遍历：把已到 readyAt 的 growing 鱼塘转为 ready 并推送「第 X 号塘的某鱼可以起网了」提示事件。 |  |
| <a id="u-a5cba59dfb"></a>L738–750 | 回调 | 　　↳ `['field', 'ranch', 'pond', 'inn'].forEach(fn) callback(kind)` | E.tick 内的升级施工结算循环：遍历田地/牧场/鱼塘/客栈四条升级线，施工截止时间一到就提升等级并清零 busyUntil，遇到非有限数值的异常计时器则清零兜底。 |  |
| <a id="u-60f4da6203"></a>L762–800 | 回调 | 　　↳ `state.orders.forEach(fn) callback(order, slot)` | E.tick 内的客栈订单状态推进：处理等待超时离开（累计本批流失人数 left）、用餐完毕转离店，以及离店倒计时结束后按营业批次规则腾位/散场（不再无限自动补客）。 |  |
| <a id="u-90648a91fc"></a>L782 | 回调 | 　　　↳ `state.orders.some(fn) callback(o)` | （内联小回调） |  |
| <a id="u-83208e2dfe"></a>L783 | 回调 | 　　　↳ `state.orders.some(fn) callback(o)` | （内联小回调） |  |

### `app/farm.js` <a id="f-91f4013c4d"></a>

> 农庄服务端接口模块（app/farm.js）：读写 players.state_json 中的 farm 存档与好友关系表，通过 vm 沙箱加载共享纯规则引擎（app/farm-engine 模块与 farm-catalog.json 数值）做权威结算，导出 getFarmState、farmAction、getFarmSocial、好友申请/回应/删除、visitFarm、stealFarm 与收件箱等异步接口供 server.js 挂到 /api/farm/*。

- 类型 js · 1,020 行 · 37,559 字节 · blob `0c509a0c17` · 解析：acorn (module) · 索引单元 96
- 被引用：[`app/auth.js`](#f-e8a50a699f)、[`app/server.js`](#f-75230ab44c)、[`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)、[`tests/test-farm-v41-engine.mjs`](10-deploy-meta.md#f-11d35240b9)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/state.js`](#f-607e749407)、[`app/util.js`](#f-232b5e880d)、[`data/farm-catalog.json`](08-data.md#f-06002241b1)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-30451577e5"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-e981121d43"></a>L2 | `node:vm` | `vm` | 外部模块 |
| <a id="u-eb495f65fe"></a>L3 | `node:crypto` | `crypto` | 外部模块 |
| <a id="u-b824f2b476"></a>L4 | `./db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-150558c069"></a>L5 | `./state.js` | `applyDynamicState` | [`app/state.js`](#f-607e749407) |
| <a id="u-955b8ac48e"></a>L6 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-1e4db9437e"></a>L7 | `./util.js` | `dayStringShanghai, nowSec` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`stealAmountForPct`](#u-c8fb2611cc)、[`createInitialFarmState`](#u-62c4d3f375)、[`normalizeFarm`](#u-2613ddf2b5)、[`getFarmState`](#u-28dd20c97a)、[`farmAction`](#u-ecc9ef0bd4)、[`getFarmSocial`](#u-f534c0c5f5)、[`sendFriendRequest`](#u-7f9994d6eb)、[`respondFriendRequest`](#u-934af5c21d)、[`removeFriend`](#u-8c784ff13e)、[`visitFarm`](#u-4cbf6b8e5c)、[`readInbox`](#u-7e65042bd1)、[`stealFarm`](#u-0941623bd7)、[`farmEngine`](#u-412fbd3438)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8b932f2e45"></a>L9–11 | const | `catalog` | 常量 catalog：模块加载时同步读取并解析 data/farm-catalog.json 得到的农庄数值表对象，包含作物/动物/鱼种/菜品/顾客/评级/配置与好友规则等，供服务端逻辑与引擎沙箱共用。 |  |
| <a id="u-f4a57e5fcc"></a>L12 | const | `C` | 常量 C：引用农庄数值目录 catalog 中的全局数值配置节 CONFIG（初始资金、生长/照料参数、扩建上限与成本等）。 |  |
| <a id="u-9dd6a1242b"></a>L13 | const | `FRIENDS` | 常量 FRIENDS：引用农庄数值目录中的好友规则配置节 FRIEND_RULES（好友上限、偷菜与来访限制等参数）。 |  |
| <a id="u-a569c0fb54"></a>L14 | const | `GUEST_SLOTS` | 常量 GUEST_SLOTS：规定客栈基础客座/宾客相关槽位上限常量，取值为 3。 |  |
| <a id="u-ca5667fcaf"></a>L15 | const | `UNIT_SCALE` | 常量 UNIT_SCALE：农庄物品计数单位缩放系数，取值为 10（配合整数份数与精细比例换算的内部存储精度）。 |  |
| <a id="u-534e9c9a07"></a>L16 | const | `UNIT_SCALE_VERSION` | 常量 UNIT_SCALE_VERSION：当前农庄物品单位缩放格式的版本号，取值 2，用于读档时识别旧版缩放数据并迁移。 |  |
| <a id="u-06fc09ec70"></a>L18–21 | 函数 | `byId(list, id)` | 函数 byId：在带 id 字段的对象数组 list 中线性查找 id 等于目标值的元素，找到返回该对象，找不到返回 null。 | ← [`ensurePlotExtras`](#u-f5c72111ce) [`harvestOne`](#u-bfb6d80da0) [`farmView`](#u-d1aae68901) [`stealFarm`](#u-0941623bd7) |
| <a id="u-3a877658c2"></a>L23–27 | 函数 | `getLevel(xp, thresholds)` | 函数 getLevel：根据经验值 xp 在递增等级门槛数组 thresholds 中计算等级（从 1 级起，满足第 i 项门槛则至少为 i+1 级），测试文件中也有一份相同实现。 |  |
| <a id="u-f2cb595cdc"></a>L29–48 | 函数 | `getRating(rep)` | 函数 getRating：根据客栈声望值 rep 对照 RATINGS 门槛表计算当前评级档位、当前与下一档名称、0–1 进度以及带正负号的进度（用于流失处罚后的显示），返回结构化评级信息。 |  |
| <a id="u-214d338b9d"></a>L50–52 | 函数 | `productName(id)` | 函数 productName：按货品 id 查询数值表 catalog.PRODUCTS 里的中文名称，找不到对应商品时返回 id 字符串本身。 | ← [`harvestOne`](#u-bfb6d80da0) [`farmView`](#u-d1aae68901) [`stealFarm`](#u-0941623bd7) |
| <a id="u-490a6ccc7f"></a>L54–60 | const | `engineData` 键：`...catalog` `getLevel` `getRating` `byId` `productName` | 常量 engineData：注入给 vm 引擎沙箱 window.YYZ_DATA 的数据对象——在 farm-catalog.json 数值表基础上附带 getLevel、getRating、byId 和 productName 工具函数。 |  |
| <a id="u-fb90b1548b"></a>L62–82 | 函数 | `loadEngine()` | 函数 loadEngine：用 Node vm 模块创建带 window.YYZ_DATA 的沙箱上下文，依次读取并执行 app/farm-engine 目录下的 5 个引擎文件得到共享 YYZ_ENGINE，并覆盖 dayKey 使每日轮换按上海时区对齐，未加载成功则抛错。 | ← [`E`](#u-f95c01b633) |
| <a id="u-556ebea163"></a>L80 | 函数 | ↳ `engine.dayKey(ms)` | 箭头函数覆盖引擎的 dayKey：把毫秒时间戳换算成秒并减去每日重置偏移秒数后调用 dayStringShanghai，使引擎日切日期与全站北京时间日切保持一致。 | → [`dayStringShanghai`](#u-c34320818e) |
| <a id="u-f95c01b633"></a>L84 | const | `E` | 常量 E：调用 loadEngine() 在服务端 vm 沙箱中加载共享农庄规则引擎，得到挂载全部种植、养殖、加工与客栈方法的 YYZ_ENGINE 对象。 | → [`loadEngine`](#u-fb90b1548b) |
| <a id="u-ec17fc41c6"></a>L86–88 | 函数 | `amount(value)` | 函数 amount：把数值四舍五入为整数并用中文地区格式 toLocaleString('zh-CN') 加上千位分隔符转成展示字符串。 | ← [`harvestOne`](#u-bfb6d80da0) [`harvestAll`](#u-a19680157c) [`stealFarm`](#u-0941623bd7) |
| <a id="u-e24a26ac4f"></a>L90–93 | 函数 | `clampInt(value, min, max)` | 函数 clampInt：把输入值转成整数并限制在闭区间 [min, max] 之间（非法数值按 0 处理后钳制）。 | ← [`clampLayerPct`](#u-4171729885) [`stealAmountForPct`](#u-c8fb2611cc) [`ensurePlotExtras`](#u-f5c72111ce) [`harvestOne`](#u-bfb6d80da0) [`farmView`](#u-d1aae68901) |
| <a id="u-4171729885"></a>L95–97 | 函数 | `clampLayerPct(value)` | 函数 clampLayerPct：把单层祈福加成百分比限制在 1 到好友规则配置的单层上限 maxBlessingPctPerLayer 之间。 | → [`clampInt`](#u-e24a26ac4f)<br>← [`normalizeLayerArray`](#u-6bfae79726) [`harvestOne`](#u-bfb6d80da0) |
| <a id="u-8f7b8de0ad"></a>L99–101 | 函数 | `sumLayers(layers)` | 函数 sumLayers：把祈福层数组里各层的整数百分比相加求和，作为聚合字段 blessingPct 的值。 | ← [`setPlotBlessingLayers`](#u-c12c835097) [`ensurePlotExtras`](#u-f5c72111ce) [`harvestOne`](#u-bfb6d80da0) [`farmView`](#u-d1aae68901) |
| <a id="u-1a527255cb"></a>L100 | 回调 | ↳ `layers.reduce(fn) callback(sum, pct)` | （内联小回调） |  |
| <a id="u-ce52f3a810"></a>L105–117 | 函数 | `decomposeBlessingPct(pct)` | 函数 decomposeBlessingPct：把地块祈福百分比数值拆解为分层数组——先钳制在 0 到（最大层数 × 单层上限）之间，再按单层上限逐层切分，兼容旧的单数值祈福字段。 | ← [`getBlessingLayers`](#u-ac5f33bf05) |
| <a id="u-6bfae79726"></a>L119–125 | 函数 | `normalizeLayerArray(layers)` | 函数 normalizeLayerArray：清洗祈福层数组——非数组返回 null，其余把每项百分比钳制在 1 到单层上限之间、去掉无效值并截断到最大层数。 | → [`clampLayerPct`](#u-4171729885)<br>← [`getBlessingLayers`](#u-ac5f33bf05) [`setPlotBlessingLayers`](#u-c12c835097) |
| <a id="u-7c3f4c203d"></a>L122 | 回调 | ↳ `layers .map(fn) callback(pct)` | （内联小回调） |  |
| <a id="u-17c59877b6"></a>L123 | 回调 | ↳ `layers .map((pct) => clampLayerPct(pct)) .filter(fn) callba…(pct)` | （内联小回调） |  |
| <a id="u-ac5f33bf05"></a>L127–131 | 函数 | `getBlessingLayers(plot)` | 函数 getBlessingLayers：读取地块当前的祈福层数组——优先规范化已有的 blessingLayers 字段，缺失时从旧的聚合数值 blessingPct 拆解兼容。 | → [`normalizeLayerArray`](#u-6bfae79726) [`decomposeBlessingPct`](#u-ce52f3a810)<br>← [`ensurePlotExtras`](#u-f5c72111ce) [`harvestOne`](#u-bfb6d80da0) [`applyFarmAction`](#u-5ab622a44a) [`farmView`](#u-d1aae68901) |
| <a id="u-c12c835097"></a>L133–137 | 函数 | `setPlotBlessingLayers(plot, layers)` | 函数 setPlotBlessingLayers：把清洗后的祈福层数组写回地块的 blessingLayers，并把各层百分比求和同步到聚合字段 blessingPct。 | → [`normalizeLayerArray`](#u-6bfae79726) [`sumLayers`](#u-8f7b8de0ad)<br>← [`harvestOne`](#u-bfb6d80da0) [`applyFarmAction`](#u-5ab622a44a) |
| <a id="u-c8fb2611cc"></a>L140–146 | 函数 | `stealAmountForPct(cropYield, pct)` | 函数 stealAmountForPct：按作物基础产量与偷取百分比计算实际偷取整数份数——百分比钳制在好友规则上下限内，结果再钳制在按上下限换算的最小/最大整数份数之间（至少 1）。 | → [`clampInt`](#u-e24a26ac4f)<br>← [`visitorUnits`](#u-d3f1fbfd90) [`stealFarm`](#u-0941623bd7) |
| <a id="u-d3f1fbfd90"></a>L148–152 | 函数 | `visitorUnits(visitor, cropYield)` | 函数 visitorUnits：计算某位来访记录实际占用的偷菜整数份数——若访客记录已有正整数 amount 则直接采用，否则按其 pct 调用 stealAmountForPct 折算。 | → [`stealAmountForPct`](#u-c8fb2611cc)<br>← [`ensurePlotExtras`](#u-f5c72111ce) [`harvestOne`](#u-bfb6d80da0) |
| <a id="u-98b6708e5c"></a>L154–157 | 函数 | `playerLabel(playerId, nickname)` | 函数 playerLabel：生成玩家展示名——有昵称时直接返回昵称，否则用玩家编号去掉非字母数字字符后的后 4 位大写拼成带前缀的默认编号标签。 | ← [`socialPayload`](#u-aa13f4122e) [`mk`](#u-e56f32e046) [`farmView`](#u-d1aae68901) [`publicFarmPayload`](#u-6600f509af) [`visitFarm`](#u-4cbf6b8e5c) [`stealFarm`](#u-0941623bd7) |
| <a id="u-c273f3f75f"></a>L158–160 | 函数 | `emptyPlot()` | 函数 emptyPlot：在共享引擎 E.emptyPlot() 基础上构造带社交扩展字段的空地块，额外初始化来访记录数组 visitors 与祈福层数组 blessingLayers、聚合加成 blessingPct。 | ← [`normalizeFarm`](#u-2613ddf2b5) |
| <a id="u-96a7545d20"></a>L162–178 | 函数 | `async loadNicknames(conn, ids)` | 异步函数 loadNicknames：批量查询指定玩家 id 集合的昵称——用 IN 占位查询 players 的 state_json 并解析 nickname 字段，忽略损坏 JSON，返回 { player_id: nickname } 映射对象。 | ← [`socialPayload`](#u-aa13f4122e) |
| <a id="u-f78fa185c9"></a>L166 | 回调 | ↳ `unique.map(fn) callback()` | （内联小回调） |  |
| <a id="u-276fc017a2"></a>L180–182 | 函数 | `emptyPen(id)` | 函数 emptyPen：调用共享引擎 E.emptyPen(id) 返回一个状态为 empty、洁净度 100 的标准空畜栏对象。 | ← [`createInitialFarmState`](#u-62c4d3f375) [`normalizeFarm`](#u-2613ddf2b5) |
| <a id="u-d5ed537d2a"></a>L184–186 | 函数 | `emptyPond(id)` | 函数 emptyPond：调用共享引擎 E.emptyPond(id) 返回一个状态为 empty、水质 90、未撒食的标准空鱼塘对象。 | ← [`createInitialFarmState`](#u-62c4d3f375) [`normalizeFarm`](#u-2613ddf2b5) |
| <a id="u-62c4d3f375"></a>L188–218 | 函数 | `createInitialFarmState(nowMs, yuan = 0)` | 函数 createInitialFarmState：创建服务端初始农庄存档对象（version 1、单位缩放版本号、初始缘元与各业务经验、按配置初始化的地块/畜栏/鱼塘数组、初始库存、品质与变异字典等）。 | → [`emptyPen`](#u-276fc017a2) [`emptyPond`](#u-d5ed537d2a)<br>← [`createGuest`](#u-0251fcc933) [`normalizeFarm`](#u-2613ddf2b5) |
| <a id="u-b7f22d220d"></a>L202 | 回调 | ↳ `Array.from({ length: C.penCount }) callback(_, i)` | （内联小回调） |  |
| <a id="u-eeb95f6c36"></a>L203 | 回调 | ↳ `Array.from({ length: C.pondCount }) callback(_, i)` | （内联小回调） |  |
| <a id="u-f5c72111ce"></a>L220–251 | 函数 | `ensurePlotExtras(plot)` | 函数 ensurePlotExtras：补齐并清洗地块社交扩展字段——保证 visitors 为数组，并把每条来访记录的比例 pct 钳制在偷菜上下限内、份数 amount 规范为合法整数，返回是否有字段被改动。 | → [`byId`](#u-06fc09ec70) [`clampInt`](#u-e24a26ac4f) [`visitorUnits`](#u-d3f1fbfd90) [`getBlessingLayers`](#u-ac5f33bf05) [`sumLayers`](#u-8f7b8de0ad)<br>← [`normalizeFarm`](#u-2613ddf2b5) |
| <a id="u-956c114e67"></a>L244 | 回调 | ↳ `layers.some(fn) callback(v, i)` | （内联小回调） |  |
| <a id="u-2613ddf2b5"></a>L253–427 | 函数 | `normalizeFarm(state, nowMs)` | 函数 normalizeFarm：对读出的玩家存档中的 farm 做结构补齐与迁移——无 farm 时新建初始农庄；统一版本号与数值字段、按单位缩放版本迁移旧物品数量、补齐田块/畜栏/鱼塘与祈福层、刷新每日状态并裁剪收件箱长度，返回是否发生改动。 | → [`createInitialFarmState`](#u-62c4d3f375) [`emptyPlot`](#u-c273f3f75f) [`ensurePlotExtras`](#u-f5c72111ce) [`emptyPen`](#u-276fc017a2) [`emptyPond`](#u-d5ed537d2a)<br>← [`prepareFarm`](#u-b9c354cbac) [`getFarmSocial`](#u-f534c0c5f5) [`sendFriendRequest`](#u-7f9994d6eb) [`respondFriendRequest`](#u-934af5c21d) [`removeFriend`](#u-8c784ff13e) [`readInbox`](#u-7e65042bd1) |
| <a id="u-b9c354cbac"></a>L429–445 | 函数 | `prepareFarm(state, nowMs, { tick = true } = {})` | 函数 prepareFarm：操作前统一准备农庄状态——调用 normalizeFarm 补齐字段，把主钱包 balance 写入引擎读写的 farm.yuan（主钱包为准），刷新每日数据并执行 E.tick 推进时间，返回是否有改动及本次产生的提示事件列表。 | → [`normalizeFarm`](#u-2613ddf2b5)<br>← [`getFarmState`](#u-28dd20c97a) [`farmAction`](#u-ecc9ef0bd4) [`visitFarm`](#u-4cbf6b8e5c) [`stealFarm`](#u-0941623bd7) |
| <a id="u-2b6d8cda19"></a>L447–450 | 函数 | `syncMoneyOut(state)` | 函数 syncMoneyOut：把引擎计算后的农庄钱包 farm.yuan 回写到玩家主钱包 balance，保证两个余额字段一致。 | ← [`getFarmState`](#u-28dd20c97a) [`farmAction`](#u-ecc9ef0bd4) [`stealFarm`](#u-0941623bd7) |
| <a id="u-bfb6d80da0"></a>L452–528 | 函数 | `harvestOne(farm, index, nowMs)` | 函数 harvestOne：服务端单块田收获处理——校验有作物、无问题且已成熟后，统计本茬已被好友偷走的份数/比例、处理祈福层继承与品质变异产出，结算主钱包余额并组装返回给前端的收获结果对象。 | → [`byId`](#u-06fc09ec70) [`getBlessingLayers`](#u-ac5f33bf05) [`visitorUnits`](#u-d3f1fbfd90) [`clampInt`](#u-e24a26ac4f) [`clampLayerPct`](#u-4171729885) [`sumLayers`](#u-8f7b8de0ad) …+3<br>← [`harvestAll`](#u-a19680157c) [`applyFarmAction`](#u-5ab622a44a) |
| <a id="u-67dcd911d9"></a>L465 | 回调 | ↳ `visitors.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-9739b5d994"></a>L466 | 回调 | ↳ `visitors.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-490a824811"></a>L468 | 回调 | ↳ `visitors.slice(0, FRIENDS.maxBlessingLayers).map(fn) callba…(item)` | （内联小回调） |  |
| <a id="u-c5f77df072"></a>L476 | 回调 | ↳ `activeLayers.map(fn) callback(layerPct)` | （内联小回调） |  |
| <a id="u-45d55bc8cc"></a>L477 | 回调 | ↳ `layerBonuses.reduce(fn) callback(sum, n)` | （内联小回调） |  |
| <a id="u-a19680157c"></a>L530–540 | 函数 | `harvestAll(farm, nowMs)` | 函数 harvestAll：一键收获所有已成熟且无问题的地块，逐块调用 harvestOne 并收集名称与格式化产量，全部无可收地块时返回失败提示，否则返回汇总收获文案。 | → [`harvestOne`](#u-bfb6d80da0) [`amount`](#u-ec17fc41c6)<br>← [`applyFarmAction`](#u-5ab622a44a) |
| <a id="u-541b36e916"></a>L542–551 | 函数 | `sellProduct(farm, productId, all, countInput)` | 函数 sellProduct：按整份出售仓库货品——校验商品存在与库存大于 0，all 为真时取全部库存否则取 count（至少 1、封顶库存）后委托给引擎 E.sellProduct 计算品质溢价并结算。 | ← [`applyFarmAction`](#u-5ab622a44a) |
| <a id="u-5ab622a44a"></a>L553–642 | 函数 | `applyFarmAction(state, action, body, nowMs)` | 函数 applyFarmAction：把具体农庄动作分发给对应处理逻辑——支持种植（继承旧祈福层并清空访客）、处理/施肥/收获、养殖、鱼塘、上菜/庄务/售卖/游商、加工、升级及清理地块/栏舍/鱼塘等命令。 | → [`setPlotBlessingLayers`](#u-c12c835097) [`getBlessingLayers`](#u-ac5f33bf05) [`harvestOne`](#u-bfb6d80da0) [`harvestAll`](#u-a19680157c) [`sellProduct`](#u-541b36e916) [`HttpError`](#u-3d8d4af116)<br>← [`farmAction`](#u-ecc9ef0bd4) |
| <a id="u-3687b0e6a4"></a>L556–636 | 回调 | ↳ `(IIFE)()` | applyFarmAction 内部的立即执行分支函数：用 switch 按 action 类型调用引擎 E 或本地辅助函数执行种植、照料、收获、养殖、客栈与升级等操作并返回动作结果。 |  |
| <a id="u-4bef2f9704"></a>L644–651 | 函数 | `async readPlayer(conn, playerId)` | 异步函数 readPlayer：在事务连接上用 SELECT ... FOR UPDATE 锁定并读取指定玩家的 state_json 与 version，查无此人抛 HttpError(404)，返回解析后的 state 对象与版本号。 | → [`HttpError`](#u-3d8d4af116)<br>← [`getFarmState`](#u-28dd20c97a) [`farmAction`](#u-ecc9ef0bd4) [`getFarmSocial`](#u-f534c0c5f5) [`sendFriendRequest`](#u-7f9994d6eb) [`respondFriendRequest`](#u-934af5c21d) [`removeFriend`](#u-8c784ff13e) …+3 |
| <a id="u-64155b64c4"></a>L653–658 | 函数 | `async writePlayer(conn, playerId, state)` | 异步函数 writePlayer：在事务内把修改后的玩家 state 序列化写回 players.state_json，同时递增 version 乐观锁版本并更新 updated_at 时间戳。 | ← [`getFarmState`](#u-28dd20c97a) [`farmAction`](#u-ecc9ef0bd4) [`visitFarm`](#u-4cbf6b8e5c) [`readInbox`](#u-7e65042bd1) [`stealFarm`](#u-0941623bd7) |
| <a id="u-e6947186c2"></a>L660–666 | 函数 | `areFriends(conn, a, b)` | 异步函数 areFriends：把两位玩家编号按字典序排列成 player_a/player_b 后查询 friends 表是否存在记录，返回布尔值表示是否为好友。 | ← [`sendFriendRequest`](#u-7f9994d6eb) [`visitFarm`](#u-4cbf6b8e5c) [`stealFarm`](#u-0941623bd7) |
| <a id="u-ad34735f80"></a>L665 | 回调 | ↳ `conn .execute('SELECT 1 AS ok FROM friends WHERE player_a =…([rows])` | （内联小回调） |  |
| <a id="u-e1df2b4c3e"></a>L668–670 | 函数 | `inboxUnread(farm)` | 函数 inboxUnread：统计农庄收件箱 inbox 数组中 read 标记为假的未读消息条数，空收件箱返回 0。 | ← [`socialPayload`](#u-aa13f4122e) [`publicFarmPayload`](#u-6600f509af) [`farmAction`](#u-ecc9ef0bd4) |
| <a id="u-71105407ad"></a>L669 | 回调 | ↳ `(farm.inbox \|\| []).filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-aa13f4122e"></a>L672–698 | 函数 | `async socialPayload(conn, playerId, farm)` | 异步函数 socialPayload：组装社交页快照——查询玩家好友列表（friends 表）、收到和发出的待处理好友申请（friend_requests 表）、加载相关玩家昵称后组装好友/申请人条目及收件箱数据。 | → [`loadNicknames`](#u-96a7545d20) [`playerLabel`](#u-98b6708e5c) [`inboxUnread`](#u-e1df2b4c3e)<br>← [`getFarmSocial`](#u-f534c0c5f5) [`sendFriendRequest`](#u-7f9994d6eb) [`respondFriendRequest`](#u-934af5c21d) [`removeFriend`](#u-8c784ff13e) |
| <a id="u-9f6653ceeb"></a>L677 | 回调 | ↳ `friendRows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-71e61dd71d"></a>L686 | 回调 | ↳ `inRows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-d7a3a60394"></a>L687 | 回调 | ↳ `outRows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-e56f32e046"></a>L689 | 函数 | ↳ `mk(id)` | 箭头函数 mk：把好友或申请人的玩家编号映射成 { id, label } 展示对象，label 优先取 nickMap 中查到的昵称、否则回退到默认编号标签。 | → [`playerLabel`](#u-98b6708e5c) |
| <a id="u-d1aae68901"></a>L700–740 | 函数 | `farmView(ownerId, farm, { viewerId = null, ownerName = null } = {})` | 函数 farmView：为访客或主人构造农庄地块视图数据——计算每块地的状态、进度、来访偷菜比例、祈福层信息以及农场/牧场/鱼塘等分级概览，供拜访接口与内部展示使用。 | → [`byId`](#u-06fc09ec70) [`clampInt`](#u-e24a26ac4f) [`productName`](#u-214d338b9d) [`playerLabel`](#u-98b6708e5c) [`sumLayers`](#u-8f7b8de0ad) [`getBlessingLayers`](#u-ac5f33bf05)<br>← [`visitFarm`](#u-4cbf6b8e5c) [`stealFarm`](#u-0941623bd7) |
| <a id="u-2c7c8c72e3"></a>L702–729 | 回调 | ↳ `farm.plots.map(fn) callback(plot, index)` | farmView 内的地块映射回调：把单块地转成前端展示对象，计算当前状态（empty/issue/ready/growing）、按问题冻结时间修正的生长进度及来访记录摘要。 |  |
| <a id="u-dbbd1a8573"></a>L705 | 回调 | 　↳ `visitors.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-e47c5cc6c9"></a>L719–723 | 回调 | 　↳ `visitors.map(fn) callback(item)` | 地块视图中的来访记录映射回调：把每条访客记录转为 { label, pct, mine } 形式，label 取昵称或编号标签，mine 标记是否就是当前查看者本人偷的。 |  |
| <a id="u-6600f509af"></a>L742–752 | 函数 | `publicFarmPayload(state, playerId, nowMs)` | 函数 publicFarmPayload：组装返回给前端的农庄状态响应体，包含 ok 标记、玩家编号与展示标签、主钱包 balance、完整 farm 存档、服务器当前时间 serverNow 和未读消息数 inboxUnread。 | → [`playerLabel`](#u-98b6708e5c) [`inboxUnread`](#u-e1df2b4c3e)<br>← [`getFarmState`](#u-28dd20c97a) |
| <a id="u-28dd20c97a"></a>L754–768 | 函数 | `async getFarmState(session)` | 异步函数 getFarmState：农庄读取接口 /api/farm/state 的处理函数——在事务中锁定玩家存档、调用 prepareFarm 推进时间与刷新每日数据、刷新动态状态并同步余额，仅在有变化时写库，返回公开农庄数据与提示事件。 | → [`withTransaction`](#u-a1db5820a4) [`readPlayer`](#u-4bef2f9704) [`prepareFarm`](#u-b9c354cbac) [`applyDynamicState`](#u-7b55c6c3a8) [`nowSec`](#u-7ef54d3d0b) [`syncMoneyOut`](#u-2b6d8cda19) …+2<br>← [`app.post('/api/farm/state')`](#u-5f61377aed) |
| <a id="u-e9f7deb2e4"></a>L756–767 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | getFarmState 的事务回调：锁定读取玩家存档后运行 prepareFarm 和 applyDynamicState，把引擎钱包同步回主钱包，若有字段变化则写回数据库并返回最新农庄负载。 |  |
| <a id="u-ecc9ef0bd4"></a>L770–804 | 函数 | `async farmAction(session, body)` | 异步函数 farmAction：农庄动作接口的处理入口——先用内置的 allowed 白名单 Set 校验 action 是否为支持的农庄操作（不在列表抛 400），再在事务中执行 prepareFarm 与 applyFarmAction、同步钱包并写回存档。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`readPlayer`](#u-4bef2f9704) [`prepareFarm`](#u-b9c354cbac) [`applyFarmAction`](#u-5ab622a44a) [`syncMoneyOut`](#u-2b6d8cda19) …+4<br>← [`app.post('/api/farm/action')`](#u-5ef2ac5d36) |
| <a id="u-62e5933ded"></a>L782–803 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | farmAction 的事务回调：锁定读取玩家存档后推进时间、执行指定动作 applyFarmAction 并把结果钱包同步回主钱包、刷新动态字段，动作成功才写库并返回提示信息、收获明细、余额与最新农庄快照。 |  |
| <a id="u-f534c0c5f5"></a>L806–813 | 函数 | `async getFarmSocial(session)` | 异步函数 getFarmSocial：农庄社交信息接口处理——在事务内读取并规范化玩家农庄数据，返回 ok 与 socialPayload 组装出的好友、申请与收件箱快照。 | → [`withTransaction`](#u-a1db5820a4) [`readPlayer`](#u-4bef2f9704) [`normalizeFarm`](#u-2613ddf2b5) [`socialPayload`](#u-aa13f4122e)<br>← [`app.post('/api/farm/social')`](#u-e89cd90a6d) |
| <a id="u-16b3312dba"></a>L808–812 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | getFarmSocial 的事务回调：读取玩家行并用 normalizeFarm 补齐农场结构后直接返回包含社交负载的响应（不在此函数内修改好友关系）。 |  |
| <a id="u-7d82a47d85"></a>L815–818 | 函数 | `async findPlayerOrThrow(conn, target)` | 异步函数 findPlayerOrThrow：按玩家编号查询 players 表确认目标农庄存在，查不到时抛 HttpError(404, '没有找到这个农庄号。')。 | → [`HttpError`](#u-3d8d4af116)<br>← [`sendFriendRequest`](#u-7f9994d6eb) |
| <a id="u-7f9994d6eb"></a>L820–847 | 函数 | `async sendFriendRequest(session, body)` | 异步函数 sendFriendRequest：发送好友申请接口——清洗目标农庄号并拒绝空号和对自己发送，事务中校验目标存在、双方尚不是好友且无重复待处理申请后向 friend_requests 表写入 pending 申请。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`findPlayerOrThrow`](#u-7d82a47d85) [`areFriends`](#u-e6947186c2) [`readPlayer`](#u-4bef2f9704) [`normalizeFarm`](#u-2613ddf2b5) …+1<br>← [`app.post('/api/farm/friend/request')`](#u-ef8ad1ed29) |
| <a id="u-40f44c07be"></a>L824–846 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | sendFriendRequest 的事务回调：依次检查目标玩家存在、未成为好友，再查 friend_requests 已有申请状态（pending 提示重复申请、rejected 提示曾被拒绝）后插入新申请记录并返回社交快照。 |  |
| <a id="u-934af5c21d"></a>L849–872 | 函数 | `async respondFriendRequest(session, body)` | 异步函数 respondFriendRequest：处理收到的好友申请——参数 action 仅接受 accept 或 reject，事务中确认存在来自对方且状态为 pending 的申请后，同意则按字典序写入 friends 表并更新申请状态为 accepted，拒绝则改为 rejected。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`readPlayer`](#u-4bef2f9704) [`normalizeFarm`](#u-2613ddf2b5) [`socialPayload`](#u-aa13f4122e)<br>← [`app.post('/api/farm/friend/respond')`](#u-6e851c4ac8) |
| <a id="u-561121623f"></a>L854–871 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | respondFriendRequest 的事务回调：查询并锁定 pending 好友申请，根据 action 分支向 friends 表插入双向关系并更新申请状态为 accepted，或标记为 rejected，随后规范化本人农场数据并返回最新社交快照。 |  |
| <a id="u-8c784ff13e"></a>L874–885 | 函数 | `async removeFriend(session, body)` | 异步函数 removeFriend：删除好友接口——校验目标农庄号非空后，在事务中按字典序删除 friends 表中双方关系记录并返回删除成功提示与最新社交数据。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`readPlayer`](#u-4bef2f9704) [`normalizeFarm`](#u-2613ddf2b5) [`socialPayload`](#u-aa13f4122e)<br>← [`app.post('/api/farm/friend/remove')`](#u-f2e3c9535f) |
| <a id="u-ff39584aeb"></a>L877–884 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | removeFriend 的事务回调：删除规范化顺序的双方 friends 记录，读取本人存档做规范化后返回删除提示与最新好友/申请/收件箱快照。 |  |
| <a id="u-4cbf6b8e5c"></a>L887–903 | 函数 | `async visitFarm(session, body)` | 异步函数 visitFarm：拜访好友农庄接口（POST /api/farm/visit）——拒绝空编号和拜访自己，在事务中确认双方为好友后推进对方农场到当前时间（有变化则保存），返回对方农庄的访客视图 farmView 与目标标签。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`readPlayer`](#u-4bef2f9704) [`areFriends`](#u-e6947186c2) [`prepareFarm`](#u-b9c354cbac) [`writePlayer`](#u-64155b64c4) …+2<br>← [`app.post('/api/farm/visit')`](#u-b253ece793) |
| <a id="u-690d9c999e"></a>L892–902 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | visitFarm 的事务回调：读取目标玩家存档并验证好友关系（非好友抛 403），对目标农场执行 prepareFarm 同步时间状态，生成带查看者标识的地块视图后连同目标昵称标签返回。 |  |
| <a id="u-7e65042bd1"></a>L905–930 | 函数 | `async readInbox(session)` | 异步函数 readInbox：收件箱一键已读接口——在事务中把玩家农庄收件箱内所有未读消息的 read 字段改为 true，有变动才写回存档并返回最新未读计数状态。 | → [`withTransaction`](#u-a1db5820a4) [`readPlayer`](#u-4bef2f9704) [`normalizeFarm`](#u-2613ddf2b5) [`applyDynamicState`](#u-7b55c6c3a8) [`nowSec`](#u-7ef54d3d0b) [`writePlayer`](#u-64155b64c4)<br>← [`app.post('/api/farm/inbox/read')`](#u-fd48a7fc9d) |
| <a id="u-9e9076f107"></a>L907–929 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | readInbox 的事务回调：读取并规范化农庄收件箱，遍历所有未读项置为已读，随后刷新动态状态并在有改动时写回数据库。 |  |
| <a id="u-0941623bd7"></a>L932–1018 | 函数 | `async stealFarm(session, body)` | 异步函数 stealFarm：好友串门偷菜接口——校验目标农庄号与田块下标合法且不能偷自己，在事务内验证好友关系、锁定双方存档并推进时间，对成熟无问题作物按规则扣除可偷产量与记录访客，同步双方钱包与收件箱通知后保存两份存档。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`areFriends`](#u-e6947186c2) [`readPlayer`](#u-4bef2f9704) [`prepareFarm`](#u-b9c354cbac) [`byId`](#u-06fc09ec70) …+9<br>← [`app.post('/api/farm/steal')`](#u-19f79e0ec9) |
| <a id="u-a403ac77fc"></a>L940–1017 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | stealFarm 的事务回调：确认双方好友关系并并发锁定读取双方存档后调用 prepareFarm 推进各自农场时间，接着校验目标田块存在、无未处理问题且已成熟，继续执行限量偷取与入库逻辑。 |  |
| <a id="u-61f653b125"></a>L960 | 回调 | 　↳ `visitors.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-899ad5e963"></a>L1020 | export | `{ createInitialFarmState, farmEngine, normalizeFarm, stealAmountForPct }` |  |  |
| <a id="u-412fbd3438"></a>L1020 | export | `farmEngine` |  |  |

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
| <a id="u-53478323f0"></a>L10–30 | 函数 | `checkRate(req, bucketName, limit, windowSec)` | 固定窗口限流：客户端标识取 `req.ip`（开启 `trustProxy` 时来自代理头），其次 `x-real-ip` 头，否则为 `unknown`；每次调用给桶 `<bucketName>:<客户端>` 的计数加 1，窗口过期（`resetAt <= now`）则重开一个 `windowSec` 秒的新窗口。计数超过 `limit` 时抛 `HttpError(429, '操作太频繁，请稍后重试。')` 并附带 `retryAfter`（距窗口结束的秒数，由错误处理器写成 `Retry-After` 响应头）；超限后的请求仍会累加计数但不会延长窗口。当 `buckets` 超过 5000 项时顺带清理所有已过期的桶。被 `/api/login`、`/api/register`、`/api/reset_password` 分别以桶名 `login`、`register`、`reset` 调用。 | → [`HttpError`](#u-3d8d4af116)<br>← [`app.post('/api/guest')`](#u-effb47d774) [`app.post('/api/profile')`](#u-827302b23b) [`app.post('/api/market_open')`](#u-8405a9f9ca) [`app.post('/api/market_spot')`](#u-b4c6cd7186) [`app.post('/api/market_protect')`](#u-e66b921fa2) [`app.post('/api/login')`](#u-fb2c39c954) …+2 |

### `app/maintenance.js` <a id="f-c4bfdd8fc2"></a>

> 数据库轻量维护模块（app/maintenance.js）：导出异步函数 runMaintenance(now)，在线安全地清理过期会话、已用/过期恢复码、7 天前旧幂等记录以及不属于任何账号的游离玩家行；由 server.js 在启动时和每 30 分钟定时执行。

- 类型 js · 11 行 · 623 字节 · blob `d77a06e52c` · 解析：acorn (module) · 索引单元 3
- 被引用：[`app/server.js`](#f-75230ab44c)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8d7c2c3dea"></a>L1 | `./db.js` | `query` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-d31b638b96"></a>L2 | `./util.js` | `nowSec` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`runMaintenance`](#u-53a658b7e8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-53a658b7e8"></a>L6–11 | 函数 | `async runMaintenance(now = nowSec())` | 异步函数 runMaintenance：执行单文件 SQLite 库的轻量 housekeeping——删除已过期会话、已使用或已过期的密码恢复码、7 天前的旧幂等记录，以及不属于任何正式账号的游离玩家记录；可在服务运行中安全重复执行。 | → [`nowSec`](#u-7ef54d3d0b) [`query`](#u-6b241a7273)<br>← [`try`](#u-efece61cdd) |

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
| <a id="u-bd46b69512"></a>L46–51 | const | `SCRIPTS` | 常量 SCRIPTS：四种庄家行情剧本配置数组（bull_trap 诱多、bear_trap 诱空、range 震荡、swing 变盘），每项含抽取权重 weight、上下边界 up/dn、引爆线 trig 以及常态波动率 calm 字段（注意该字段名仍在本对象字面量中定义）和高波动率 wild。 |  |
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
| <a id="u-c2a22caf3c"></a>L258–270 | 函数 | `async startMarket(log)` | 服务启动时调用：初始化后开始行情循环。`config.marketEnabled` 为假时不启动，股市接口会返回 503。 | → [`initMarket`](#u-e8400d3fae)<br>← [`try`](#u-efece61cdd) |
| <a id="u-80354e39d9"></a>L262–268 | 函数 | ↳ `async loop()` | 行情循环的一轮：执行 `tickMarket`、顺带检查当日汇率，再按耗时安排下一轮；单轮失败只记日志。 | → [`tickMarket`](#u-73d5ec90aa) [`refreshMacro`](#u-05e7f09526) |
| <a id="u-5b87f4c100"></a>L264 | 回调 | 　↳ `tickMarket().catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-f6ed6d4971"></a>L266 | 回调 | 　↳ `refreshMacro().catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-8d21b29e0a"></a>L272–276 | 函数 | `async stopMarket()` | 停止行情循环并等待正在执行的一跳结束，服务退出时在关闭数据库前调用。 | ← [`shutdown`](#u-af793feb04) |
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
| <a id="u-d351da34b9"></a>L583–640 | 函数 | `async openPosition(session, body = {})` | 处理杠杆下单：校验参数，扣保证金，按最高赔付锁定资金池，写入 `pending` 持仓等下一跳成交。以玩家和 `request_id` 去重，手续费率与抽成按下单时的盯盘等级固定。 | → [`requireMarket`](#u-0d7d1a6f53) [`requireRequestId`](#u-2f35ab6fd5) [`defOf`](#u-0b379ad887) [`HttpError`](#u-3d8d4af116) [`optionalPrice`](#u-13ca09dc65) [`withTransaction`](#u-a1db5820a4) …+10<br>← [`app.post('/api/market_open')`](#u-8405a9f9ca) |
| <a id="u-cf7a102b65"></a>L597–639 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `openPosition` 的事务体：先按请求编号去重，再检查持仓数、余额和资金池容量，扣款、锁定赔付并写入挂单。 |  |
| <a id="u-222f671abb"></a>L642–646 | 函数 | `async ownActivePosition(conn, playerId, id)` | 按编号取属于该玩家的持仓，不存在或不属于本人时抛 404。 | → [`HttpError`](#u-3d8d4af116)<br>← [`closePosition`](#u-f2f544da16) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-f2f544da16"></a>L649–658 | 函数 | `async closePosition(session, body = {})` | 登记平仓申请，由下一跳成交；已了结的持仓重复提交无副作用。 | → [`requireMarket`](#u-0d7d1a6f53) [`withTransaction`](#u-a1db5820a4) [`ownActivePosition`](#u-222f671abb)<br>← [`app.post('/api/market_close')`](#u-291d9fbcfc) |
| <a id="u-75818426f6"></a>L651–657 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `closePosition` 的事务体：确认归属后把未了结持仓标记为待平仓。 |  |
| <a id="u-96cafb58a8"></a>L661–672 | 函数 | `async protectPosition(session, body = {})` | 修改或取消未了结持仓的止盈止损价。 | → [`requireMarket`](#u-0d7d1a6f53) [`optionalPrice`](#u-13ca09dc65) [`withTransaction`](#u-a1db5820a4) [`ownActivePosition`](#u-222f671abb) [`HttpError`](#u-3d8d4af116) [`checkProtection`](#u-aade3d4dfc)<br>← [`app.post('/api/market_protect')`](#u-e66b921fa2) |
| <a id="u-222002b26c"></a>L665–671 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `protectPosition` 的事务体：确认归属且未了结，校验价格方向后更新止盈止损。 |  |
| <a id="u-fcb62c32c2"></a>L678–732 | 函数 | `async tradeSpot(session, body = {})` | 囤股买卖入口：买入按缘元金额立即扣款并锁定赔付，卖出按持股百分比登记，都等下一跳成交。以玩家和 `request_id` 去重，同一标的同时只允许一笔未成交订单。 | → [`requireMarket`](#u-0d7d1a6f53) [`requireRequestId`](#u-2f35ab6fd5) [`defOf`](#u-0b379ad887) [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`readBalance`](#u-8e3ec56312) …+8<br>← [`app.post('/api/market_spot')`](#u-b4c6cd7186) |
| <a id="u-6ee54e5c72"></a>L690–731 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `tradeSpot` 的事务体：先按请求编号去重并检查有无未成交订单；买入检查余额与容量后扣款、锁定赔付，卖出确认有持股，最后写入待成交订单。 |  |
| <a id="u-9fd9d277f7"></a>L735–747 | 函数 | `async forfeitPositions(conn, playerId)` | 注销游客前把其未了结保证金、囤股成本和待成交买单转入资金池并释放锁定，避免级联删除后账目不平。 | → [`read`](#u-ae417fc129) [`loadPool`](#u-3d0b3a6019) [`lockedReserve`](#u-b12cf41790) [`savePool`](#u-538f1777b4)<br>← [`deleteGuestAccount`](#u-5c583a98be) |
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
| <a id="u-ec307bbbea"></a>L866–943 | 函数 | `async marketSnapshot(session, body = {})` | 行情页主接口：`trends` 为真时附带全部标的的当日走势；一次返回报价、K 线、复盘标记、杠杆持仓、囤股、待成交订单、合并历史、战绩与当前费率、快讯、NPC、财报夜、宏观和下单规则。不返回剧本内容、盯盘等级和资金池账目。 | → [`requireMarket`](#u-0d7d1a6f53) [`defOf`](#u-0b379ad887) [`marketBars`](#u-0a050d4552) [`marketTrends`](#u-e1e2c18d3a) [`query`](#u-6b241a7273) [`crowdReader`](#u-4333dfeb37) …+10<br>← [`app.post('/api/market_snapshot')`](#u-2936049689) |
| <a id="u-7e7f0b4ff2"></a>L889 | 函数 | ↳ `async execute(sql, params)` | 只读的连接替身，把 `query` 包装成事务连接的形状，让 `reserveRoom` 能在事务外复用。 | → [`query`](#u-6b241a7273) |
| <a id="u-2ff473368d"></a>L902–917 | 回调 | ↳ `SYMBOLS.map(fn) callback(def)` | `marketSnapshot` 对单个标的的报价转换：现价、当日涨跌、开盘价、成交量、当日高低价和散户做多占比（百分数）。 |  |
| <a id="u-eca5c1d18f"></a>L919 | 回调 | ↳ `held.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-3f45110cd2"></a>L921 | 回调 | ↳ `[...closed.map(positionView), ...sold.map(soldView)].sort(f…(a, b)` | （内联小回调） |  |
| <a id="u-cf9d24ef23"></a>L927 | 回调 | ↳ `M.earnings.leads.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-68c256220a"></a>L946–963 | 函数 | `async marketRank(session)` | 返回本周盈利榜和亏损榜各 10 人及自己的战绩，连同 `players` 表取昵称和头像编号，没取昵称的用 `ownerLabel` 匿名；只排名，不发奖励。 | → [`requireMarket`](#u-0d7d1a6f53) [`weekKey`](#u-28d27eeb57) [`nowSec`](#u-7ef54d3d0b) [`profileColumns`](#u-da4d0cddf4) [`query`](#u-6b241a7273) [`view`](#u-e0c23dbf06)<br>← [`app.post('/api/market_rank')`](#u-83d1462151) |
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
| <a id="u-c3789c9373"></a>L12–21 | 函数 | `async hashPassword(password)` | 用 scrypt 生成密码散列：16 字节随机盐、参数 `SCRYPT_N`/`SCRYPT_R`/`SCRYPT_P`、输出 64 字节，返回形如 `scrypt$16384$8$1$<salt base64>$<hash base64>` 的自描述字符串，存入 `accounts.password_hash`。被 `registerAccount`、`resetPassword` 使用，`login` 在账号不存在时也调用一次来拉平响应耗时。 | ← [`login`](#u-2d4c22607a) [`registerAccount`](#u-71a6709a24) [`resetPassword`](#u-af0590bfb2) |
| <a id="u-7de5a0e5c8"></a>L23–49 | 函数 | `async verifyPassword(password, stored)` | 校验明文密码与存储串是否匹配，返回布尔值且从不抛错：入参非字符串、存储串不是 6 段 `$` 分隔或前缀不是 `scrypt`、scrypt 派生出错都返回 `false`。按存储串里的 N/r/p 和盐重新派生同等长度的密钥，用 `crypto.timingSafeEqual` 做常数时间比较。仅被 `login` 调用。 | ← [`login`](#u-2d4c22607a) |
| <a id="u-551f54f77f"></a>L51 | const | `RECOVERY_ALPHABET` | 恢复码随机部分的字符表：32 个字符（大写字母去掉 `I`、`O`，数字去掉 `0`、`1`），避免人工抄写时混淆，每个字符正好 5 比特。仅 `makeRecoveryCode` 使用。 |  |
| <a id="u-e739e5c145"></a>L53–60 | 函数 | `makeRecoveryCode()` | 生成一个恢复码：固定前缀 `RIPR` 加 28 个用 `crypto.randomInt` 从 `RECOVERY_ALPHABET` 抽取的字符（约 140 比特熵），返回 `{ compact, formatted }`——`compact` 是 32 字符无分隔形式（用于算散列），`formatted` 是 `RIPR-XXXX-XXXX-…`（7 组、每组 4 字符）的展示形式。被 `issueRecoveryCode` 调用。 | ← [`issueRecoveryCode`](#u-2aaefe5b3e) |
| <a id="u-c8285dbf44"></a>L62–65 | 函数 | `normalizeRecoveryCode(value)` | 把用户输入的恢复码规范化：去掉所有空白和连字符 `-` 并转大写；非字符串返回空串 `''`。`resetPassword` 用它把展示形式还原成紧凑形式后再做格式校验和散列比对。 | ← [`resetPassword`](#u-af0590bfb2) |
| <a id="u-c470ae61c1"></a>L67–69 | 函数 | `recoveryCodeHash(value)` | 对恢复码（应传入紧凑形式）计算 SHA-256 十六进制散列，对应 `recovery_codes.code_hash` 列；签发（`issueRecoveryCode`）和核销（`resetPassword`）两端都用它，实现与 `util.js` 的 `sha256Hex` 相同。 | ← [`resetPassword`](#u-af0590bfb2) [`issueRecoveryCode`](#u-2aaefe5b3e) |

### `app/profile.js` <a id="f-cac0d9f37d"></a>

> 玩家资料：昵称和头像。昵称、头像编号存在存档的 `profile` 字段，图片存在 `avatars` 表。导出 `saveProfile`、`sendAvatar`、`clearProfile`，以及全站统一的显示名 `ownerLabel`、`profileOf` 和取资料的 SQL 片段 `profileColumns`，被 `server.js`、`showcase.js`、`market.js`、`farm.js`、`admin.js` 使用。

- 类型 js · 87 行 · 4,710 字节 · blob `57ec80f846` · 解析：acorn (module) · 索引单元 16
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/market.js`](#f-e2b32bc91f)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`tests/test-draw-merge-offline.mjs`](10-deploy-meta.md#f-b4bb348da0)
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
| <a id="u-3b320a2c77"></a>L16–20 | 函数 | `ownerLabel(playerId, nickname = '')` | 生成对外显示的玩家名：有昵称就用昵称，否则取玩家编号的字母数字最后 4 位大写拼成 `PASS-XXXX`；编号为空时返回 `PASS-OWNER`。展示页、周榜、爆仓快讯和农庄好友共用。 | ← [`nameOf`](#u-4a6c293a87) [`view`](#u-e0c23dbf06) [`saveProfile`](#u-065404bd39) [`showcasePayload`](#u-98dfd4b09f) |
| <a id="u-68fed1d0e2"></a>L22 | 函数 | `profileOf(state)` | 从存档取出 `{ nickname, avatar }`，缺的补空字符串；`avatar` 是图片的随机编号。 | ← [`saveProfile`](#u-065404bd39) [`showcasePayload`](#u-98dfd4b09f) |
| <a id="u-da4d0cddf4"></a>L25 | 函数 | `profileColumns(alias)` | 返回一段 SQL 列表达式，从指定别名的 `players.state_json` 里取昵称和头像编号；别名只由代码写死，不接受外部输入。 | ← [`nameOf`](#u-4a6c293a87) [`marketRank`](#u-68c256220a) |
| <a id="u-9eac466d46"></a>L28–35 | 函数 | `cleanNickname(raw)` | 整理昵称：非字符串报错；空白统一成单个空格，去掉控制、零宽、改变文字方向的字符和看不见的填充字符，再检查字数、是否只有空白、组合符号是否过多。返回空字符串表示不用昵称。 | → [`HttpError`](#u-3d8d4af116)<br>← [`saveProfile`](#u-065404bd39) |
| <a id="u-10987d38d7"></a>L38–47 | 函数 | `jpegSize(data)` | 从 JPEG 数据的分段里读出宽高；文件头不对或找不到尺寸段时返回 `null`。 | ← [`readAvatar`](#u-8a3c5b047d) |
| <a id="u-8a3c5b047d"></a>L50–56 | 函数 | `readAvatar(raw)` | 把上传的 Base64 解成图片数据；过大、不是 JPEG、不是正方形或边长超出 `AVATAR_SIDE` 都抛 400。 | → [`HttpError`](#u-3d8d4af116) [`jpegSize`](#u-10987d38d7)<br>← [`saveProfile`](#u-065404bd39) |
| <a id="u-065404bd39"></a>L59–78 | 函数 | `async saveProfile(session, body)` | `POST /api/profile` 的处理：改昵称和头像，没传的项不动，`avatar` 传 `null` 表示恢复默认。先校验输入，再在事务里写库，返回新的资料和显示名。 | → [`cleanNickname`](#u-9eac466d46) [`readAvatar`](#u-8a3c5b047d) [`withTransaction`](#u-a1db5820a4) [`HttpError`](#u-3d8d4af116) [`profileOf`](#u-68fed1d0e2) [`randomToken`](#u-809d558bb3) …+1<br>← [`clearProfile`](#u-63e3433cb2) [`app.post('/api/profile')`](#u-827302b23b) |
| <a id="u-35dd47f767"></a>L62–77 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `saveProfile` 的事务体：读出现有资料，换头像时先删旧图再用新的随机编号插入 `avatars`，然后只更新存档的 `profile` 字段并把版本号加 1，不动余额等其他内容。 |  |
| <a id="u-63e3433cb2"></a>L81 | 函数 | `clearProfile(playerId)` | 清空一位玩家的昵称和头像，由命令行 `clear-profile` 调用。 | → [`saveProfile`](#u-065404bd39)<br>← [`try`](#u-64e9367b24) |
| <a id="u-9b393dffc5"></a>L83–87 | 函数 | `async sendAvatar(token, reply)` | 按随机编号取头像图片并以 JPEG 返回，允许浏览器长期缓存（换头像编号会变）；找不到抛 404。 | → [`query`](#u-6b241a7273) [`HttpError`](#u-3d8d4af116)<br>← [`app.get('/api/avatar/:token')`](#u-3d4c692be3) |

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
| <a id="u-7ba1f01cee"></a>L24–29 | 函数 | `async releaseInfo()` | 返回给客户端的版本信息 `{ release }`，去掉了服务器上的路径；没发布时 `release` 为 `null`。 | → [`currentRelease`](#u-f1879ddc2a)<br>← [`app.get('/api/app_release')`](#u-c03b44eddd) |
| <a id="u-94f33186a7"></a>L31–38 | 函数 | `async sendApk(reply)` | 把安装包作为附件发给浏览器或 APP；没发布时抛 404。 | → [`currentRelease`](#u-f1879ddc2a) [`HttpError`](#u-3d8d4af116)<br>← [`app.get('/api/app_download')`](#u-4849de9738) |

### `app/server.js` <a id="f-75230ab44c"></a>

> 后端进程入口（app/server.js）：创建 Fastify 服务并注册全部 HTTP 路由（卡池/抽卡/自动售卖、账号登录注册与资料头像、公开展示、股市操作、新版农庄与好友社交/偷菜/收件箱、签到低保与安装包更新等），委托 auth/draw/farm/market/welfare 等模块处理业务；启动时做数据库健康探测与首次维护、每 30 分钟定时维护，支持 SIGINT/SIGTERM 优雅停机。

- 类型 js · 415 行 · 13,227 字节 · blob `cf76ab1ec3` · 解析：acorn (module) · 索引单元 129
- 被引用：[`app/dev.js`](#f-533c6ec596)、[`package.json`](10-deploy-meta.md#f-7030d0b2f7)
- 引用：[`app/auth.js`](#f-e8a50a699f)、[`app/catalog.js`](#f-46d4d69acf)、[`app/config.js`](#f-ac5176d362)、[`app/db.js`](#f-c18ecdc614)、[`app/draw.js`](#f-4d730287a9)、[`app/errors.js`](#f-e9332ddcda)、[`app/farm.js`](#f-91f4013c4d)、[`app/limits.js`](#f-5a5c51a8c6)、[`app/maintenance.js`](#f-c4bfdd8fc2)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/release.js`](#f-39429b437c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/state.js`](#f-607e749407)、[`app/stubs.js`](#f-1b08db705e)、[`app/util.js`](#f-232b5e880d)、[`app/welfare.js`](#f-3d3e3342a2)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b1c6d2f689"></a>L1 | `fastify` | `Fastify` | 外部模块 |
| <a id="u-72e2ced8a0"></a>L2 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |
| <a id="u-a1ef27e4aa"></a>L3 | `./db.js` | `closeDb, query` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-1436e058b3"></a>L4 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-613e9f219c"></a>L5 | `./limits.js` | `checkRate` | [`app/limits.js`](#f-5a5c51a8c6) |
| <a id="u-cd0b5bdcd6"></a>L6 | `./catalog.js` | `getCatalogPayload, quoteKeysForSeries` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-cec2e4a0b1"></a>L7 | `./draw.js` | `draw, setAutoSell, setNickname` | [`app/draw.js`](#f-4d730287a9) |
| <a id="u-783a60d82f"></a>L8–18 | `./farm.js` | `farmAction, getFarmSocial, getFarmState, readInbox, sendFriendRequest, respondFriendRequest, removeFriend, stealFarm, visitFarm` | [`app/farm.js`](#f-91f4013c4d) |
| <a id="u-b6db5b3f6e"></a>L19–28 | `./market.js` | `closePosition, marketRank, marketSnapshot, openPosition, protectPosition, startMarket, stopMarket, tradeSpot` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-145dd0c1f6"></a>L29 | `./profile.js` | `saveProfile, sendAvatar` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-05664dad02"></a>L30 | `./release.js` | `releaseInfo, sendApk` | [`app/release.js`](#f-39429b437c) |
| <a id="u-a3a1584c41"></a>L31 | `./showcase.js` | `getPublicShowcase, setShowcase` | [`app/showcase.js`](#f-0bc54b6e4c) |
| <a id="u-750f7dffc1"></a>L32–44 | `./auth.js` | `checkPlayerHeader, clearSessionCookie, createGuest, deleteGuestAccount, getSessionDetailed, login, logout, registerAccount, requireSession, resetPassword, setSessionCookie` | [`app/auth.js`](#f-e8a50a699f) |
| <a id="u-ea35542ff2"></a>L45 | `./state.js` | `applyDynamicState, parseState, publicState` | [`app/state.js`](#f-607e749407) |
| <a id="u-91101bb5cb"></a>L46–51 | `./stubs.js` | `broadcastsResponse, portfolioPulseResponse, serialLookupResponse, systemStockResponse` | [`app/stubs.js`](#f-1b08db705e) |
| <a id="u-9ce3e0571b"></a>L52 | `./util.js` | `nowSec` | [`app/util.js`](#f-232b5e880d) |
| <a id="u-fba708b01e"></a>L53 | `./welfare.js` | `claimCheckin, claimRelief, welfareStatus` | [`app/welfare.js`](#f-3d3e3342a2) |
| <a id="u-6bf86d7c6e"></a>L54 | `./maintenance.js` | `runMaintenance` | [`app/maintenance.js`](#f-c4bfdd8fc2) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e153ef71f7"></a>L56–61 | const | `app` | 全局唯一的 Fastify 实例：日志级别取 `config.logLevel`，`trustProxy` 取 `config.trustProxy`（决定 `req.ip`/`req.protocol` 是否信任 nginx 转发头），请求体上限取 `config.bodyLimit`（默认 2 MiB，超出走 413）。`disableRequestLogging: true` 关掉了每个请求的自动访问日志，只保留代码里显式写的日志。 |  |
| <a id="u-dfc07d4fb9"></a>L63 | 语句 | `app.removeAllContentTypeParsers()` | 移除 Fastify 内置的 `application/json` 和 `text/plain` 解析器，为下一句注册自定义 JSON 解析器让路。副作用是带请求体但 `Content-Type` 不是 JSON 的请求会得到 415，被错误处理器转成 `{ error: '请求格式错误。' }`。 |  |
| <a id="u-7206e49d91"></a>L64–75 | 语句 | `app.addContentTypeParser('application/json')` | 自定义 `application/json` 解析器（按字符串读入请求体）：空请求体或全是空白时解析为 `{}`，否则 `JSON.parse`；解析失败时把 `error.statusCode` 设为 400，最终由错误处理器返回 `{ error: '请求格式错误。' }`。它不保证结果是对象（合法的 `null`、数组也会通过），所以各路由都用 `req.body \|\| {}` 或 `req.body?.x` 取值。 |  |
| <a id="u-417f5125f4"></a>L64–75 | 回调 | ↳ `app.addContentTypeParser('application/json') callback(req, body, done)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d80ff8529d"></a>L77–81 | 语句 | `app.addHook('onSend')` | `onSend` 钩子：给每一个响应（包括错误和 404）加上 `Cache-Control: no-store`（头像这类已自己设了缓存头的除外） 和 `X-Content-Type-Options: nosniff`，响应体原样返回。 |  |
| <a id="u-556bc6a240"></a>L77–81 | 回调 | ↳ `async app.addHook('onSend') callback(req, reply, payload)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f1bf4c71fc"></a>L83–90 | 函数 | `stateForSession(session)` | 把会话行里的 `state_json` 解析成存档对象，再用 `applyDynamicState` 补上动态字段（`player`、`account.registered`、`account.email_hint`、`server_time`、`day`、`reset_at` 等，并删掉旧版托盘相关字段），经 `publicState` 去掉农庄存档后返回，入参是 `requireSession` 返回的会话行。只在内存里加工、不写库；仅被 `POST /api/state` 使用。 | → [`parseState`](#u-dd31a95096) [`publicState`](#u-081bed2479) [`applyDynamicState`](#u-7b55c6c3a8) [`nowSec`](#u-7ef54d3d0b)<br>← [`app.post('/api/state')`](#u-0e162d317c) |
| <a id="u-8f95f2e842"></a>L92 | 语句 | `app.get('/healthz')` | `GET /healthz`：存活探针，固定返回 `{ ok: true }`，不鉴权也不访问数据库。nginx 把站点根下的 `/healthz` 原样转发到这里。 |  |
| <a id="u-58c4da7f83"></a>L92 | 回调 | ↳ `async app.get('/healthz') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0e162d317c"></a>L97–100 | 语句 | `app.post('/api/state')` | `POST /api/state`：要求有效会话（否则 `requireSession` 抛 401；`X-RI-Player` 头与会话玩家不一致时抛 412），返回 `stateForSession` 加工后的完整存档 JSON。它不会再为匿名访客自动创建游客存档。前端 `loadSession()`、`refreshState()` 以及绑定账号后的刷新都调用它。 | → [`requireSession`](#u-683059e373) [`stateForSession`](#u-f1bf4c71fc) |
| <a id="u-71af9f999a"></a>L97–100 | 回调 | ↳ `async app.post('/api/state') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-effb47d774"></a>L102–112 | 语句 | `app.post('/api/guest')` | `POST /api/guest`：显式的游客入口，按 IP 限流后调用 `createGuest(req)`——缺少合法的 `X-RI-Device` 头时抛 400；同一设备已有未绑定账号的游客存档则复用，否则新建 `players`、`guest_devices` 记录——并总是新建一条 `sessions` 记录。随后用 `setSessionCookie` 写入会话 Cookie，返回经 `applyDynamicState` 加工、`publicState` 去掉农庄的存档（`email` 为 `null`），另带 `resumed` 和 `starter` 供前端提示。前端「游客进入」和入口页注册流程（先建游客再调 `/api/register`）都会调用。 | → [`checkRate`](#u-53478323f0) [`createGuest`](#u-0251fcc933) [`setSessionCookie`](#u-880fe1efb6) [`parseState`](#u-dd31a95096) [`publicState`](#u-081bed2479) [`applyDynamicState`](#u-7b55c6c3a8) …+1 |
| <a id="u-c4695562fc"></a>L102–112 | 回调 | ↳ `async app.post('/api/guest') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-827302b23b"></a>L115–119 | 语句 | `app.post('/api/profile')` | `POST /api/profile`：登录后修改昵称和头像，10 分钟最多 30 次，交给 `saveProfile`。 | → [`requireSession`](#u-683059e373) [`checkRate`](#u-53478323f0) [`saveProfile`](#u-065404bd39) |
| <a id="u-322e1d142d"></a>L115–119 | 回调 | ↳ `async app.post('/api/profile') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3d4c692be3"></a>L120 | 语句 | `app.get('/api/avatar/:token')` | `GET /api/avatar/:token`：按随机编号返回头像图片，不需要登录。 | → [`sendAvatar`](#u-9b393dffc5) |
| <a id="u-80f37398df"></a>L120 | 回调 | ↳ `app.get('/api/avatar/:token') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7b669ae6fc"></a>L125–136 | 语句 | `app.post('/api/quotes')` | `POST /api/quotes`：要求有效会话；请求体 `series` 必须是非负整数，否则 400「参数错误。」，期数不存在则 400「期数不存在。」（`0` 表示全部期）。由于市场功能未实现，对该期每个卡牌 key 都返回空报价 `{ trend: [], count: 0, low: null }`，整体为 `{ series, server_time, quotes }`。这是为旧版落地页会话探测和行情页保留的接口，当前仓库里的前端 `app.js` 没有调用它。 | → [`requireSession`](#u-683059e373) [`HttpError`](#u-3d8d4af116) [`quoteKeysForSeries`](#u-2f28d26a1a) [`nowSec`](#u-7ef54d3d0b) |
| <a id="u-a7186186bc"></a>L125–136 | 回调 | ↳ `async app.post('/api/quotes') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-903469a68e"></a>L138 | 语句 | `app.get('/api/catalog')` | `GET /api/catalog`：无需登录，返回 `getCatalogPayload()` 的 `{ tiers, issues, cards }`（四档品质、各期卡牌 key 列表、全部卡牌元数据）。前端 `loadCatalog()` 和设计脚本 `design/card3d-all/build-cards.mjs` 都从这里取卡池资料。 | → [`getCatalogPayload`](#u-dd898b90c6) |
| <a id="u-c3e8fe1dac"></a>L138 | 回调 | ↳ `async app.get('/api/catalog') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c03b44eddd"></a>L141 | 语句 | `app.get('/api/app_release')` | `GET /api/app_release`：查当前发布的安卓版本，不需要登录。由前端 `update.js` 调用。 | → [`releaseInfo`](#u-7ba1f01cee) |
| <a id="u-3db0764a3a"></a>L141 | 回调 | ↳ `async app.get('/api/app_release') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4849de9738"></a>L142 | 语句 | `app.get('/api/app_download')` | `GET /api/app_download`：下载安卓安装包，不需要登录。网页上的下载入口和 APP 的 `Updater` 都用它。 | → [`sendApk`](#u-94f33186a7) |
| <a id="u-b337f35d47"></a>L142 | 回调 | ↳ `async app.get('/api/app_download') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fb591f539b"></a>L144–147 | 语句 | `app.post('/api/draw')` | `POST /api/draw`：要求有效会话，把请求体交给 `draw.js` 的 `draw(session, body)`；该函数靠 `request_id` 做幂等，在事务内扣费、生成通行证实例并更新 `players.state_json`。成功返回 `{ results, new_unlocked, first_reward, cost, state }`；缺 `request_id`、卡池未开放、余额不足等返回 400，同一 `request_id` 内容不一致返回 409。由前端 `performDraw()` 调用。 | → [`requireSession`](#u-683059e373) [`draw`](#u-1d92df7686) |
| <a id="u-240c434ec1"></a>L144–147 | 回调 | ↳ `async app.post('/api/draw') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-067fd428df"></a>L149–152 | 语句 | `app.post('/api/set_auto_sell')` | `POST /api/set_auto_sell`：要求有效会话，调用 `setAutoSell(session, body)`，把规范化后的自动回收配置写入存档的 `auto_sell_cfg`（同样需要 `request_id` 做幂等），返回 `{ state }`。启用自动回收却没有勾选任何品质时返回 400「至少要启用一个自动回收品质。」。 | → [`requireSession`](#u-683059e373) [`setAutoSell`](#u-a2bcede8c7) |
| <a id="u-1fc504765e"></a>L149–152 | 回调 | ↳ `async app.post('/api/set_auto_sell') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e27353b252"></a>L154–157 | 语句 | `app.post('/api/showcase')` | `POST /api/showcase`：要求有效会话，调用 `setShowcase(session, body)` 设置或清除「我的展示」。`instance_id` 为空（`null`、空串或缺省）时删除 `state.showcase`，否则必须是玩家持有的实例（不存在返回 404，非数字返回 400）；写回 `players.state_json` 并把 `version` 加 1，返回 `{ showcase }`。 | → [`requireSession`](#u-683059e373) [`setShowcase`](#u-1e7eec3368) |
| <a id="u-d361ff786f"></a>L154–157 | 回调 | ↳ `async app.post('/api/showcase') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-36049f8fb7"></a>L159 | 语句 | `app.get('/api/public_showcase/:player')` | 路由注册 GET /api/public_showcase/:player：免登录公开分享接口，直接调用 getPublicShowcase(req.params.player) 返回玩家选定的展示卡数据，供公开分享页使用。 | → [`getPublicShowcase`](#u-5f99666768) |
| <a id="u-af27a5e656"></a>L159 | 回调 | ↳ `async app.get('/api/public_showcase/:player') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2936049689"></a>L162–165 | 语句 | `app.post('/api/market_snapshot')` | `POST /api/market_snapshot`：要求有效会话，返回 `marketSnapshot` 的行情页数据，供前端每 2 秒轮询。 | → [`requireSession`](#u-683059e373) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-be6f2776dd"></a>L162–165 | 回调 | ↳ `async app.post('/api/market_snapshot') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8405a9f9ca"></a>L167–171 | 语句 | `app.post('/api/market_open')` | `POST /api/market_open`：下单，要求有效会话，与止盈止损共用每分钟 120 次的限流，交给 `openPosition`。 | → [`requireSession`](#u-683059e373) [`checkRate`](#u-53478323f0) [`openPosition`](#u-d351da34b9) |
| <a id="u-abb0eddba1"></a>L167–171 | 回调 | ↳ `async app.post('/api/market_open') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b4c6cd7186"></a>L174–178 | 语句 | `app.post('/api/market_spot')` | `POST /api/market_spot`：校验会话和频率后交给 `tradeSpot`，买入和卖出由 `body.action` 区分。 | → [`requireSession`](#u-683059e373) [`checkRate`](#u-53478323f0) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-891c904d40"></a>L174–178 | 回调 | ↳ `async app.post('/api/market_spot') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-291d9fbcfc"></a>L180–183 | 语句 | `app.post('/api/market_close')` | `POST /api/market_close`：申请平仓或撤单，交给 `closePosition`；不限流，保证玩家随时能离场。 | → [`requireSession`](#u-683059e373) [`closePosition`](#u-f2f544da16) |
| <a id="u-bf953d2202"></a>L180–183 | 回调 | ↳ `async app.post('/api/market_close') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e66b921fa2"></a>L185–189 | 语句 | `app.post('/api/market_protect')` | `POST /api/market_protect`：修改止盈止损，要求有效会话并限流，交给 `protectPosition`。 | → [`requireSession`](#u-683059e373) [`checkRate`](#u-53478323f0) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-c9ffa6d028"></a>L185–189 | 回调 | ↳ `async app.post('/api/market_protect') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-83d1462151"></a>L191–194 | 语句 | `app.post('/api/market_rank')` | `POST /api/market_rank`：要求有效会话，返回 `marketRank` 的本周盈亏榜。 | → [`requireSession`](#u-683059e373) [`marketRank`](#u-68c256220a) |
| <a id="u-72ce1084fc"></a>L191–194 | 回调 | ↳ `async app.post('/api/market_rank') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5f61377aed"></a>L197–202 | 语句 | `app.post('/api/farm/state')` | 路由注册 POST /api/farm/state：需登录的农庄状态读取接口，先 requireSession 鉴权再调用 getFarmState(session)，并在返回负载上刷新 serverNow 为当前时间戳。 | → [`requireSession`](#u-683059e373) [`getFarmState`](#u-28dd20c97a) |
| <a id="u-e51129b2b2"></a>L197–202 | 回调 | ↳ `async app.post('/api/farm/state') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5ef2ac5d36"></a>L204–207 | 语句 | `app.post('/api/farm/action')` | 路由注册 POST /api/farm/action：需登录的农庄动作接口，先 requireSession 鉴权再把会话和请求体（默认空对象）交给 farmAction 执行并返回结果。 | → [`requireSession`](#u-683059e373) [`farmAction`](#u-ecc9ef0bd4) |
| <a id="u-1a67cf013e"></a>L204–207 | 回调 | ↳ `async app.post('/api/farm/action') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e89cd90a6d"></a>L209–212 | 语句 | `app.post('/api/farm/social')` | 路由注册 POST /api/farm/social：需登录的社交数据接口，鉴权后调用 getFarmSocial(session) 返回好友、申请与收件箱快照（不传请求体给第二个参数）。 | → [`requireSession`](#u-683059e373) [`getFarmSocial`](#u-f534c0c5f5) |
| <a id="u-1929e9847b"></a>L209–212 | 回调 | ↳ `async app.post('/api/farm/social') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ef8ad1ed29"></a>L214–217 | 语句 | `app.post('/api/farm/friend/request')` | 路由注册 POST /api/farm/friend/request：需登录的发送好友申请接口，鉴权后把会话和请求体转交 sendFriendRequest 处理。 | → [`requireSession`](#u-683059e373) [`sendFriendRequest`](#u-7f9994d6eb) |
| <a id="u-d9bacda15f"></a>L214–217 | 回调 | ↳ `async app.post('/api/farm/friend/request') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6e851c4ac8"></a>L219–222 | 语句 | `app.post('/api/farm/friend/respond')` | 路由注册 POST /api/farm/friend/respond：需登录的回应好友申请接口，鉴权后调用 respondFriendRequest(session, req.body \|\| {}) 处理同意或拒绝。 | → [`requireSession`](#u-683059e373) [`respondFriendRequest`](#u-934af5c21d) |
| <a id="u-65935cf4d4"></a>L219–222 | 回调 | ↳ `async app.post('/api/farm/friend/respond') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f2e3c9535f"></a>L224–227 | 语句 | `app.post('/api/farm/friend/remove')` | 路由注册 POST /api/farm/friend/remove：需登录的删除好友接口，鉴权后调用 removeFriend(session, req.body \|\| {}) 解除双方好友关系。 | → [`requireSession`](#u-683059e373) [`removeFriend`](#u-8c784ff13e) |
| <a id="u-96d8a34e54"></a>L224–227 | 回调 | ↳ `async app.post('/api/farm/friend/remove') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b253ece793"></a>L229–232 | 语句 | `app.post('/api/farm/visit')` | 路由注册 POST /api/farm/visit：需登录的拜访好友农庄接口，鉴权后把会话与请求体交给 visitFarm 校验好友身份并返回好友农庄视图。 | → [`requireSession`](#u-683059e373) [`visitFarm`](#u-4cbf6b8e5c) |
| <a id="u-59d77b786a"></a>L229–232 | 回调 | ↳ `async app.post('/api/farm/visit') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-19f79e0ec9"></a>L234–237 | 语句 | `app.post('/api/farm/steal')` | 路由注册 POST /api/farm/steal：需登录的偷菜接口，鉴权后调用 stealFarm(session, req.body \|\| {}) 对指定好友田块执行偷取并返回结果。 | → [`requireSession`](#u-683059e373) [`stealFarm`](#u-0941623bd7) |
| <a id="u-592c0469ce"></a>L234–237 | 回调 | ↳ `async app.post('/api/farm/steal') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fd48a7fc9d"></a>L239–242 | 语句 | `app.post('/api/farm/inbox/read')` | 路由注册 POST /api/farm/inbox/read：需登录的收件箱已读接口，鉴权后调用 readInbox(session) 把未读消息全部标记为已读。 | → [`requireSession`](#u-683059e373) [`readInbox`](#u-7e65042bd1) |
| <a id="u-61d2b376de"></a>L239–242 | 回调 | ↳ `async app.post('/api/farm/inbox/read') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6773553ce0"></a>L244–247 | 语句 | `app.post('/api/rename')` | 路由注册 POST /api/rename：需登录的旧版改名接口，鉴权后调用 draw.js 导出的 setNickname(session, req.body \|\| {}) 保存昵称并返回更新后的状态。 | → [`requireSession`](#u-683059e373) [`setNickname`](#u-ef14272a6d) |
| <a id="u-fac12e22eb"></a>L244–247 | 回调 | ↳ `async app.post('/api/rename') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ca45c45b91"></a>L250–253 | 语句 | `app.post('/api/welfare')` | `POST /api/welfare`：返回当前玩家的签到与低保状态。 | → [`requireSession`](#u-683059e373) [`welfareStatus`](#u-1a04e2d46b) |
| <a id="u-b1f37a936b"></a>L250–253 | 回调 | ↳ `async app.post('/api/welfare') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9c95f6f246"></a>L255–258 | 语句 | `app.post('/api/welfare_checkin')` | `POST /api/welfare_checkin`：领取当天签到，已领过时返回 409。 | → [`requireSession`](#u-683059e373) [`claimCheckin`](#u-57bf8f416d) |
| <a id="u-df81850afb"></a>L255–258 | 回调 | ↳ `async app.post('/api/welfare_checkin') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-56eb2c0cb9"></a>L260–263 | 语句 | `app.post('/api/welfare_relief')` | `POST /api/welfare_relief`：领取每周低保，不满足条件返回 400，已领过返回 409。 | → [`requireSession`](#u-683059e373) [`claimRelief`](#u-4ee4f4afe7) |
| <a id="u-a4bae42719"></a>L260–263 | 回调 | ↳ `async app.post('/api/welfare_relief') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-509a6af74d"></a>L268–284 | 语句 | `app.post('/api/session')` | `POST /api/session`：前端 `boot()` 启动时用的轻量会话探针，匿名访客也返回 200 而不是 401。无有效会话时返回 `{ authenticated: false, reason }`，`reason` 取 `none`、`expired`、`device_missing`、`guest_device` 之一，其中 `guest_device`（游客 Cookie 被拿到别的设备）和 `expired` 两种情况会顺手清掉会话 Cookie。有会话时先 `checkPlayerHeader`（`X-RI-Player` 不一致抛 412），再返回 `{ authenticated: true, player, registered }`，`registered` 表示存档是否已绑定账号。 | → [`getSessionDetailed`](#u-4f5974a006) [`clearSessionCookie`](#u-aecf9ef6bd) [`checkPlayerHeader`](#u-5d60a81d7b) |
| <a id="u-1e0efa3471"></a>L268–284 | 回调 | ↳ `async app.post('/api/session') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fb2c39c954"></a>L286–292 | 语句 | `app.post('/api/login')` | `POST /api/login`：先按 IP 走 `login` 桶限流（默认 300 秒 60 次，超限 429），再用请求体的 `email`、`password` 调 `login()`，成功后把新会话令牌写入 Cookie 并返回 `{ ok: true }`。`login()` 会删除旧 Cookie 对应的 `sessions` 行并新建会话；缺邮箱或密码返回 400，邮箱或密码错误返回 401，账号没有绑定存档返回 500。响应里不带存档，前端随后再调 `/api/state`。 | → [`checkRate`](#u-53478323f0) [`login`](#u-2d4c22607a) [`setSessionCookie`](#u-880fe1efb6) |
| <a id="u-7f80a2b82c"></a>L286–292 | 回调 | ↳ `async app.post('/api/login') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c4c253a37c"></a>L294–299 | 语句 | `app.post('/api/register')` | `POST /api/register`：先走 `register` 桶限流，再要求已有会话（必须先以游客身份进入），调用 `registerAccount()` 把请求体的 `email`、`password` 绑定到当前游客存档，返回 `{ ok: true }`。成功时新建 `accounts` 行、给 `players` 和该玩家所有 `sessions` 行填上 `account_id`，并删除 `guest_devices` 映射；Cookie 不变。邮箱或密码不合规返回 400，请求体的 `player` 与会话不一致返回 412，存档已绑定或邮箱已注册返回 409。 | → [`checkRate`](#u-53478323f0) [`requireSession`](#u-683059e373) [`registerAccount`](#u-71a6709a24) |
| <a id="u-b3544f13b7"></a>L294–299 | 回调 | ↳ `async app.post('/api/register') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-af6714decf"></a>L301–306 | 语句 | `app.post('/api/delete_guest')` | `POST /api/delete_guest`：游客自助注销。要求有效会话，调用 `deleteGuestAccount()` 在事务里删除该玩家在 `idempotency`、`guest_devices`、`sessions`、`players` 四张表的记录，然后清除会话 Cookie 并返回 `{ ok: true }`。已绑定正式账号的存档返回 409「正式账号不支持自助注销。」，存档不存在返回 404。 | → [`requireSession`](#u-683059e373) [`deleteGuestAccount`](#u-5c583a98be) [`clearSessionCookie`](#u-aecf9ef6bd) |
| <a id="u-428f05d840"></a>L301–306 | 回调 | ↳ `async app.post('/api/delete_guest') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-30b6c279b8"></a>L308–312 | 语句 | `app.post('/api/logout')` | `POST /api/logout`：不要求有效会话。调用 `logout(req)` 按 Cookie 里的令牌删除对应的 `sessions` 行（没有 Cookie 就什么都不做），然后清除会话 Cookie，返回 `{ ok: true }`。 | → [`logout`](#u-8f40364145) [`clearSessionCookie`](#u-aecf9ef6bd) |
| <a id="u-79a12796dc"></a>L308–312 | 回调 | ↳ `async app.post('/api/logout') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-63f4f0378d"></a>L314–318 | 语句 | `app.post('/api/reset_password')` | `POST /api/reset_password`：无需登录，先走 `reset` 桶限流，再把请求体 `{ email, code, password }` 交给 `resetPassword()`，成功返回 `{ ok: true }`。恢复码须匹配 `RIPR` 加 28 位字母数字且未使用、未过期；成功后更新 `accounts.password_hash`、把该码标记为已用，并删除该账号的全部会话。任一项校验失败都返回 400；成功后不会自动登录。 | → [`checkRate`](#u-53478323f0) [`resetPassword`](#u-af0590bfb2) |
| <a id="u-8dd2433128"></a>L314–318 | 回调 | ↳ `async app.post('/api/reset_password') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3a96b26a9d"></a>L322–325 | 语句 | `app.post('/api/broadcasts')` | `POST /api/broadcasts`：占位的只读接口，要求有效会话，固定返回 `broadcastsResponse()` 的 `{ broadcasts: [], profiles: {} }`。 | → [`requireSession`](#u-683059e373) [`broadcastsResponse`](#u-b79418cefd) |
| <a id="u-9ec229399c"></a>L322–325 | 回调 | ↳ `async app.post('/api/broadcasts') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d4131d3a13"></a>L327–330 | 语句 | `app.post('/api/system_stock')` | `POST /api/system_stock`：占位的只读接口，要求有效会话，固定返回 `systemStockResponse()` 的 `{ items: [], total: 0 }`。 | → [`requireSession`](#u-683059e373) [`systemStockResponse`](#u-343a7e7631) |
| <a id="u-5be99159e8"></a>L327–330 | 回调 | ↳ `async app.post('/api/system_stock') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d0a8868d12"></a>L332–335 | 语句 | `app.post('/api/app_portfolio_pulse')` | `POST /api/app_portfolio_pulse`：占位的只读接口，要求有效会话，固定返回 `portfolioPulseResponse()` 的空对象 `{}`。 | → [`requireSession`](#u-683059e373) [`portfolioPulseResponse`](#u-323449d142) |
| <a id="u-a94588143c"></a>L332–335 | 回调 | ↳ `async app.post('/api/app_portfolio_pulse') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9ef019be71"></a>L337–340 | 语句 | `app.post('/api/serial_lookup')` | `POST /api/serial_lookup`：占位的编号查询接口，要求有效会话，返回 `serialLookupResponse(req.body \|\| {})`——结构完整但命中数恒为 0 的查询结果。 | → [`requireSession`](#u-683059e373) [`serialLookupResponse`](#u-15c6cc2fa5) |
| <a id="u-9c44b4eebd"></a>L337–340 | 回调 | ↳ `async app.post('/api/serial_lookup') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4e1cafbd33"></a>L344–350 | 语句 | `app.post('/api/lungmen')` | `POST /api/lungmen`：街市（城市模块）的占位接口，要求有效会话。请求体 `action` 缺省或为 `state` 时返回 `{ me: { player } }`，其他动作一律抛 `HttpError(501, '街市功能尚未开放。')`。 | → [`requireSession`](#u-683059e373) [`HttpError`](#u-3d8d4af116) |
| <a id="u-48cd17ffc9"></a>L344–350 | 回调 | ↳ `async app.post('/api/lungmen') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a4bd4c6583"></a>L354–357 | 语句 | `app.post('/api/:action')` | `POST /api/:action` 兜底路由：所有没有单独注册的 POST 动作都落到这里，不检查会话。以 `warn` 级别记录 `unimplemented action`（带动作名和 `x-ri-player` 头），然后抛 `HttpError(501, '该功能尚未开放。')`，保证客户端拿到的是 JSON 错误而不是 404。 | → [`HttpError`](#u-3d8d4af116) |
| <a id="u-dfb22baef2"></a>L354–357 | 回调 | ↳ `async app.post('/api/:action') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-48c20fb216"></a>L359–361 | 语句 | `app.setNotFoundHandler(fn)` | 未匹配任何路由时（例如未注册的 GET 路径）返回 404 和 `{ error: '接口不存在。' }`。未知的 `POST /api/<动作>` 不会到这里，而是被兜底路由处理成 501。 |  |
| <a id="u-4b27453697"></a>L359–361 | 回调 | ↳ `app.setNotFoundHandler(fn) callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-90949fcd5a"></a>L363–379 | 语句 | `app.setErrorHandler(fn)` | 统一错误处理器：`HttpError` 按其 `status` 返回 `{ error: message }`，带 `retryAfter` 时加 `Retry-After` 响应头；Fastify 自身的 `statusCode` 400 和 415 返回「请求格式错误。」，413 返回「请求过大。」。其余异常用 `req.log.error` 记录后统一返回 500「服务器暂时出错，请稍后再试。」，不向客户端泄露内部错误信息。 |  |
| <a id="u-b6b1fe46fc"></a>L363–379 | 回调 | ↳ `app.setErrorHandler(fn) callback(error, req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6de26cf543"></a>L381 | let | `closing` | 退出重入标志：`shutdown` 第一次执行时置为 `true`，之后重复收到的信号直接忽略。 |  |
| <a id="u-af793feb04"></a>L382–397 | 函数 | `async shutdown(signal)` | 异步函数 shutdown：优雅停机处理——用 closing 标志防重入，清除维护定时器后关闭 Fastify 监听（app.close）、停止股市循环（stopMarket）并在 finally 中关闭 SQLite（closeDb），最后退出进程。 | → [`stopMarket`](#u-8d21b29e0a) [`closeDb`](#u-a340257321)<br>← [`process.on('SIGINT')`](#u-109ff79b3c) [`process.on('SIGTERM')`](#u-76c7f38486) |
| <a id="u-109ff79b3c"></a>L399 | 语句 | `process.on('SIGINT')` | 收到 `SIGINT`（如 Ctrl+C）时调用 `shutdown('SIGINT')`；若它被拒绝则以退出码 1 结束进程。 | → [`shutdown`](#u-af793feb04) |
| <a id="u-d6254f79fb"></a>L399 | 回调 | ↳ `process.on('SIGINT') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-efe63b388f"></a>L399 | 回调 | 　↳ `shutdown('SIGINT').catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-76c7f38486"></a>L400 | 语句 | `process.on('SIGTERM')` | 收到 `SIGTERM`（如 systemd 停止或重启服务）时调用 `shutdown('SIGTERM')`；若它被拒绝则以退出码 1 结束进程。 | → [`shutdown`](#u-af793feb04) |
| <a id="u-5a1f89cfbf"></a>L400 | 回调 | ↳ `process.on('SIGTERM') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9c67ee9dc3"></a>L400 | 回调 | 　↳ `shutdown('SIGTERM').catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-efece61cdd"></a>L402–415 | 语句 | `try` | 服务启动 try 序列：先 SELECT 1 验证数据库可用并立即执行一次启动维护 runMaintenance，设置每 30 分钟一次的维护定时器（unref 不阻止退出），随后启动模拟股市循环 startMarket 并在 config.host:config.port 上监听端口；任何失败记录日志并以退出码 1 结束。 | → [`query`](#u-6b241a7273) [`runMaintenance`](#u-53a658b7e8) [`startMarket`](#u-c2a22caf3c) |
| <a id="u-797de0e17d"></a>L404 | 回调 | ↳ `runMaintenance().catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-1a4dce7843"></a>L405–407 | 回调 | ↳ `setInterval(fn) callback()` | 维护定时器回调：每 30 分钟触发一次 runMaintenance()，若清理失败则捕获错误并仅记录 app.log.warn('maintenance failed') 而不中断服务。 |  |
| <a id="u-7e56a8f4e8"></a>L406 | 回调 | 　↳ `runMaintenance().catch(fn) callback(error)` | （内联小回调） |  |

### `app/showcase.js` <a id="f-0bc54b6e4c"></a>

> 展示卡功能模块（app/showcase.js）：从玩家持有藏品中挑选展示实例（优先手动指定 state.showcase.instance_id，否则自动选磨损最低、稀有度高者）并拼出含归属玩家信息、款式与隐藏材质卡面的对外展示数据；导出 showcasePayload、setShowcase 与 getPublicShowcase 供服务端路由挂载。

- 类型 js · 123 行 · 4,627 字节 · blob `0554bc0e90` · 解析：acorn (module) · 索引单元 17
- 被引用：[`app/server.js`](#f-75230ab44c)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/profile.js`](#f-cac0d9f37d)、[`app/state.js`](#f-607e749407)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-e1cad7882e"></a>L1 | `./db.js` | `withTransaction, query` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-64897d7ea9"></a>L2 | `./catalog.js` | `getCard` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-e994a07a7b"></a>L3 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-b16eaebb7e"></a>L4 | `./state.js` | `parseState` | [`app/state.js`](#f-607e749407) |
| <a id="u-ead1d38ce0"></a>L5 | `./profile.js` | `ownerLabel, profileOf` | [`app/profile.js`](#f-cac0d9f37d) |

**导出**：[`showcasePayload`](#u-98dfd4b09f)、[`setShowcase`](#u-1e7eec3368)、[`getPublicShowcase`](#u-5f99666768)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c3b8a2bf50"></a>L7 | const | `TIER_RANK` 键：`common` `rare` `epic` `legendary` `ultimate` | 常量 TIER_RANK：五档稀有度到排序数值的映射表（common 0、rare 1、epic 2、legendary 3、ultimate 4），供展示实例排序或前端视图按稀有度高低排列使用。 |  |
| <a id="u-f25c8e9546"></a>L9–13 | 函数 | `ownedInstances(state)` | 从存档取出有效的持有实例：`state.instances` 不是数组时返回 `[]`，否则过滤出「是对象、有 `key`、`instance_id` 能转成有限数字」的项。被 `bestInstance`、`selectedInstance`、`setShowcase` 共用。 | ← [`bestInstance`](#u-eed1c61019) [`selectedInstance`](#u-97acf9f856) [`setShowcase`](#u-1e7eec3368) |
| <a id="u-f7dcfd7475"></a>L11 | 回调 | ↳ `state.instances.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-eed1c61019"></a>L15–29 | 函数 | `bestInstance(state)` | 函数 bestInstance：当玩家未手动指定展示卡时挑选默认展示实例——从拥有的实例中按磨损最低优先，磨损相同取目录稀有度更高者，仍相同取 instance_id 更大（更新获得）的一张，无实例返回 null。 | → [`ownedInstances`](#u-f25c8e9546) [`getCard`](#u-f7b4aeeae8)<br>← [`selectedInstance`](#u-97acf9f856) |
| <a id="u-272d56025c"></a>L18–28 | 回调 | ↳ `[...items].sort(fn) callback(a, b)` | bestInstance 的排序比较函数：先比较 wear_float 升序，再按卡片稀有度在 TIER_RANK 中的权重降序（查不到记 -1），最后按 instance_id 降序排列。 |  |
| <a id="u-97acf9f856"></a>L31–39 | 函数 | `selectedInstance(state)` | 决定展示哪一张实例：`state.showcase.instance_id` 是有限数字且该实例仍在仓库中时返回 `{ item, custom: true }`；否则（未设置或已不再持有）回退为 `{ item: bestInstance(state), custom: false }`，此时 `item` 可能是 `null`。 | → [`ownedInstances`](#u-f25c8e9546) [`bestInstance`](#u-eed1c61019)<br>← [`showcasePayload`](#u-98dfd4b09f) |
| <a id="u-5b9ae0f103"></a>L35 | 回调 | ↳ `items.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-98dfd4b09f"></a>L41–85 | 函数 | `showcasePayload(state)` | 函数 showcasePayload：由存档生成对外展示对象 { owner, custom, empty, item, card }——无实例时返回空态；有实例时组装编号、款式与磨损信息，并在 item.hidden 为隐藏款（1 或 2）时借用同干员 :3 或 :4 材质位的卡面立绘作为展示图但保留官方星级。 | → [`profileOf`](#u-68fed1d0e2) [`ownerLabel`](#u-3b320a2c77) [`selectedInstance`](#u-97acf9f856) [`getCard`](#u-f7b4aeeae8)<br>← [`setShowcase`](#u-1e7eec3368) [`getPublicShowcase`](#u-5f99666768) |
| <a id="u-1e7eec3368"></a>L87–112 | 函数 | `async setShowcase(session, body = {})` | `POST /api/showcase` 的处理函数：在事务中设置或清除当前会话玩家的展示通行证，返回 `{ showcase }`（即 `showcasePayload` 的结果）。`body.instance_id` 为 `null`、空串或缺省时删除 `state.showcase`（恢复自动选最佳），否则必须是该玩家持有的实例。它不走幂等表，不需要 `request_id`。 | → [`withTransaction`](#u-a1db5820a4) [`HttpError`](#u-3d8d4af116) [`parseState`](#u-dd31a95096) [`ownedInstances`](#u-f25c8e9546) [`showcasePayload`](#u-98dfd4b09f)<br>← [`app.post('/api/showcase')`](#u-e27353b252) |
| <a id="u-114a092a74"></a>L88–111 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务体：读 `players.state_json`（无行抛 404「玩家存档不存在。」）；`instance_id` 不是有限数字抛 400「展示通行证参数错误。」，不在持有实例中抛 404「没有找到这张通行证，请刷新仓库后重试。」；写入 `state.showcase = { instance_id }` 或删除该字段后执行 `UPDATE players SET state_json = ?, version = version + 1`，返回 `{ showcase: showcasePayload(state) }`。 |  |
| <a id="u-2df00c7dc1"></a>L102 | 回调 | 　↳ `ownedInstances(state).find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-5f99666768"></a>L114–123 | 函数 | `async getPublicShowcase(playerId)` | 异步函数 getPublicShowcase：免登录的公开展示查询——playerId 不符合字符与长度规则或在 players 表查不到时抛 404，否则只读解析存档并调用 showcasePayload 返回对外展示数据。 | → [`HttpError`](#u-3d8d4af116) [`query`](#u-6b241a7273) [`parseState`](#u-dd31a95096) [`showcasePayload`](#u-98dfd4b09f)<br>← [`app.get('/api/public_showcase/:player')`](#u-36049f8fb7) |

### `app/state.js` <a id="f-607e749407"></a>

> 玩家存档（`players.state_json`）的辅助模块：加载 `data/seed-state.json` 作为新存档模板，导出 `newGuestState`、`applyDynamicState`（补上服务器时间、每日重置时间、账号提示等动态字段并清理废弃字段）`publicState`（下发前去掉农庄存档）以及 `parseState`/`serializeState` 两个 JSON 薄封装。被 `auth.js`（创建游客存档）、`server.js`（返回存档）、`draw.js`、`showcase.js` 使用。

- 类型 js · 46 行 · 1,550 字节 · blob `3086d3201c` · 解析：acorn (module) · 索引单元 9
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/farm.js`](#f-91f4013c4d)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)、[`tests/test-draw-merge-offline.mjs`](10-deploy-meta.md#f-b4bb348da0)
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
| <a id="u-7b55c6c3a8"></a>L7–28 | 函数 | `applyDynamicState(state, { player, email, now })` | 就地给存档补上每次返回前都要重算的字段并返回它：`player`、`account.registered`、`account.email_hint`（`maskEmail` 打码后的邮箱）、缺省的 `account.guest_buy_draws = 15`、`server_time`、`day`（上海时区日期）、`reset_at`（下一次 `config.dailyResetHour` 点的每日刷新，默认 4 点）以及 `battlegrounds.now`。同时删除已废弃的 `trays`、`odds`、`free_refresh_left`、`free_refresh_max`、`refresh_cost`。被 `server.js`（`/api/state`、`/api/guest`）、`draw.js` 的 `runIdempotent` 和 `newGuestState` 调用。 | → [`maskEmail`](#u-ff61cbfb8b) [`dayStringShanghai`](#u-c34320818e) [`nextDailyResetShanghai`](#u-67071e5f51)<br>← [`runIdempotent`](#u-bf2d34dbf3) [`setNickname`](#u-ef14272a6d) [`getFarmState`](#u-28dd20c97a) [`farmAction`](#u-ecc9ef0bd4) [`readInbox`](#u-7e65042bd1) [`stealFarm`](#u-0941623bd7) …+3 |
| <a id="u-1d08d458e6"></a>L30–33 | 函数 | `newGuestState(playerId, now)` | 生成新游客存档：`structuredClone(seedState)` 后以 `email: null` 调用 `applyDynamicState`，填入 `playerId` 和时间相关字段。被 `auth.js` 的 `createGuest` 在插入 `players` 行时使用。 | → [`applyDynamicState`](#u-7b55c6c3a8)<br>← [`createGuest`](#u-0251fcc933) |
| <a id="u-081bed2479"></a>L36–38 | 函数 | `publicState({ farm, ...state })` | 去掉存档里的 `farm` 后返回其余字段。农庄数据较大，由 `/api/farm/*` 单独下发，其他接口的响应都经过它。 | ← [`stateForSession`](#u-f1bf4c71fc) [`app.post('/api/guest')`](#u-effb47d774) |
| <a id="u-dd31a95096"></a>L40–42 | 函数 | `parseState(json)` | `JSON.parse` 的薄封装，把 `players.state_json` 文本解析成存档对象（非法 JSON 会抛 `SyntaxError`）。被 `server.js` 和 `showcase.js` 使用；`draw.js` 则直接调用 `JSON.parse`。 | ← [`stateForSession`](#u-f1bf4c71fc) [`app.post('/api/guest')`](#u-effb47d774) [`setShowcase`](#u-1e7eec3368) [`getPublicShowcase`](#u-5f99666768) |
| <a id="u-e8f2555f9d"></a>L44–46 | 函数 | `serializeState(state)` | `JSON.stringify` 的薄封装，把存档对象序列化成写入 `players.state_json` 的文本。目前只有 `auth.js` 的 `createGuest` 使用，`draw.js` 和 `showcase.js` 写库时直接调用 `JSON.stringify`。 | ← [`createGuest`](#u-0251fcc933) |

### `app/stubs.js` <a id="f-1b08db705e"></a>

> 未实现只读接口的占位模块（app/stubs.js）：为客户端旧版启动可能请求但本站尚未实现的广播、库存、编号查询等功能提供结构完整的空数据响应（统计里的总款数改用活跃卡总数 getActiveCards().length），避免前端因字段缺失报错。

- 类型 js · 72 行 · 1,609 字节 · blob `e1d1eb381a` · 解析：acorn (module) · 索引单元 7
- 被引用：[`app/server.js`](#f-75230ab44c)
- 引用：[`app/catalog.js`](#f-46d4d69acf)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-04773aa778"></a>L7 | `./catalog.js` | `getActiveCards` | [`app/catalog.js`](#f-46d4d69acf) |

**导出**：[`emptyOverview`](#u-42d48c848b)、[`serialLookupResponse`](#u-15c6cc2fa5)、[`broadcastsResponse`](#u-b79418cefd)、[`systemStockResponse`](#u-343a7e7631)、[`portfolioPulseResponse`](#u-323449d142)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7fab1e5e38"></a>L1–5 | 注释 | `* * Read-only endpoints that the untouched client…` |  |  |
| <a id="u-42d48c848b"></a>L9–32 | 函数 | `emptyOverview()` | 函数 emptyOverview：构造全零计数的全服概览对象，包含 pass_stats（仅 total_styles 取活跃卡总数 getActiveCards().length，其余计数为 0）、apple_stats 与空数组 top_collectors。 | → [`getActiveCards`](#u-299776e7b9)<br>← [`serialLookupResponse`](#u-15c6cc2fa5) |
| <a id="u-15c6cc2fa5"></a>L34–60 | 函数 | `serialLookupResponse(body)` | 函数 serialLookupResponse：为编号查询接口构造结构完整的空结果——family 字段为 apple 或普通通行证类别（代码默认值为 pass 字符串），serial 为整数时回显否则为 null，命中列表与统计均为空并附带 emptyOverview，不同 family 分支附带各自默认筛选字段。 | → [`emptyOverview`](#u-42d48c848b)<br>← [`app.post('/api/serial_lookup')`](#u-9ef019be71) |
| <a id="u-b79418cefd"></a>L62–64 | 函数 | `broadcastsResponse()` | 返回空的广播列表 `{ broadcasts: [], profiles: {} }`，供 `POST /api/broadcasts` 使用。 | ← [`app.post('/api/broadcasts')`](#u-3a96b26a9d) |
| <a id="u-343a7e7631"></a>L66–68 | 函数 | `systemStockResponse()` | 返回空的系统库存 `{ items: [], total: 0 }`，供 `POST /api/system_stock` 使用。 | ← [`app.post('/api/system_stock')`](#u-d4131d3a13) |
| <a id="u-323449d142"></a>L70–72 | 函数 | `portfolioPulseResponse()` | 返回空对象 `{}` 作为持仓脉冲数据，供 `POST /api/app_portfolio_pulse` 使用。 | ← [`app.post('/api/app_portfolio_pulse')`](#u-d0a8868d12) |

### `app/util.js` <a id="f-232b5e880d"></a>

> 后端通用小工具集合，无状态、无数据库依赖：Unix 秒时间、随机玩家编号/令牌、SHA-256、Cookie 解析、邮箱与密码格式校验、邮箱打码，以及按 Asia/Shanghai（固定 UTC+8）计算日期串和下一次每日重置时间。被 `app/auth.js`、`app/state.js`、`app/draw.js`、`app/server.js`、`app/admin.js` 引用；其中 `sleep` 目前在 `app/` 内没有调用方。

- 类型 js · 92 行 · 2,816 字节 · blob `fb7acee8ab` · 解析：acorn (module) · 索引单元 16
- 被引用：[`app/admin.js`](#f-fefad14ecf)、[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/farm.js`](#f-91f4013c4d)、[`app/maintenance.js`](#f-c4bfdd8fc2)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/server.js`](#f-75230ab44c)、[`app/state.js`](#f-607e749407)、[`app/welfare.js`](#f-3d3e3342a2)、[`tests/test-draw-merge-offline.mjs`](10-deploy-meta.md#f-b4bb348da0)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f17ae1d111"></a>L1 | `node:crypto` | `crypto` | 外部模块 |

**导出**：[`nowSec`](#u-7ef54d3d0b)、[`randomPlayerId`](#u-19dec1fc63)、[`randomToken`](#u-809d558bb3)、[`sha256Hex`](#u-34351acb76)、[`parseCookies`](#u-fb531b29ce)、[`getCookie`](#u-8384069343)、[`normalizeEmail`](#u-2d52560640)、[`isValidEmail`](#u-2f19e4653c)、[`isValidPassword`](#u-e5b8065756)、[`maskEmail`](#u-ff61cbfb8b)、[`dayStringShanghai`](#u-c34320818e)、[`nextDailyResetShanghai`](#u-67071e5f51)、[`sleep`](#u-54b052b8bb)、[`formatShanghai`](#u-86882bbdee)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7ef54d3d0b"></a>L3–5 | 函数 | `nowSec()` | 返回当前 Unix 时间（秒，向下取整）。会话与恢复码的 `expires_at`、`sessions.last_seen`、`recovery_codes.used_at`、响应里的 `server_time` 以及传给 `applyDynamicState` 的 `now` 都取自它（单位秒）；但各表的 `created_at`/`updated_at` 和 `guest_devices.last_seen_at` 是 SQL `CURRENT_TIMESTAMP` 文本，不经过它。被 `auth.js`、`draw.js`、`server.js`、`admin.js` 使用。 | ← [`try`](#u-64e9367b24) [`sessionByToken`](#u-39688d331e) [`createSession`](#u-bf64b3b00f) [`createGuest`](#u-0251fcc933) [`resetPassword`](#u-af0590bfb2) [`issueRecoveryCode`](#u-2aaefe5b3e) …+21 |
| <a id="u-19dec1fc63"></a>L7–9 | 函数 | `randomPlayerId()` | 生成随机玩家编号：`'RI-'` 加 5 个随机字节的大写十六进制（共 10 位，如 `RI-3FA91C07B2`）。仅 `createGuest` 新建游客存档时使用，撞主键靠事务重试解决。 | ← [`createGuest`](#u-0251fcc933) |
| <a id="u-809d558bb3"></a>L11–13 | 函数 | `randomToken(bytes = 32)` | 生成密码学安全的随机令牌，返回 `bytes`（默认 32）个随机字节的 `base64url` 字符串（32 字节约 43 字符）。目前只被 `createSession` 用作会话 Cookie 的明文值。 | ← [`createSession`](#u-bf64b3b00f) [`processSpot`](#u-b1a13bb030) [`saveProfile`](#u-065404bd39) |
| <a id="u-34351acb76"></a>L15–17 | 函数 | `sha256Hex(value)` | 把入参转成字符串后求 SHA-256，返回 64 位小写十六进制。用于会话令牌散列（`sessions.token_hash`）、设备 id 散列（`device_hash`），以及 `app/draw.js` 中对请求体 JSON 求 `requestHash` 做幂等比对。 | ← [`requestDeviceHash`](#u-9e2381211b) [`sessionByToken`](#u-39688d331e) [`createSession`](#u-bf64b3b00f) [`login`](#u-2d4c22607a) [`logout`](#u-8f40364145) [`runIdempotent`](#u-bf2d34dbf3) |
| <a id="u-fb531b29ce"></a>L19–36 | 函数 | `parseCookies(header)` | 把 `Cookie` 请求头解析成无原型对象（`Object.create(null)`）：按 `;` 切分，以第一个 `=` 分名和值并去空白，值尝试 `decodeURIComponent`，解码失败保留原值；没有 `=` 或名字为空的片段被跳过，同名取后者。头为空时返回空对象；仅被 `getCookie` 调用。 | ← [`getCookie`](#u-8384069343) |
| <a id="u-8384069343"></a>L38–40 | 函数 | `getCookie(req, name)` | 从 `req.headers.cookie` 取指定名字的 Cookie 值，不存在或为空串时返回 `null`。`auth.js` 用它读取 `config.cookieName` 对应的会话令牌（`getSessionDetailed`、`login`、`logout`）。 | → [`parseCookies`](#u-fb531b29ce)<br>← [`getSessionDetailed`](#u-4f5974a006) [`login`](#u-2d4c22607a) [`logout`](#u-8f40364145) |
| <a id="u-2d52560640"></a>L42–44 | 函数 | `normalizeEmail(value)` | 邮箱规范化：字符串则去首尾空白并转小写，非字符串返回空串 `''`。所有按邮箱查 `accounts` 的入口（登录、注册、重置密码、签发恢复码以及 `app/admin.js` 的 `findAccount`）都先经过它，所以库里的邮箱一律是小写。 | ← [`findAccount`](#u-89fcf03381) [`login`](#u-2d4c22607a) [`registerAccount`](#u-71a6709a24) [`resetPassword`](#u-af0590bfb2) [`issueRecoveryCode`](#u-2aaefe5b3e) |
| <a id="u-2f19e4653c"></a>L47–52 | 函数 | `isValidEmail(value)` | 函数 isValidEmail：校验邮箱字符串——长度不超过 254、匹配可见 ASCII 本地部分加字母数字点连字符域名的正则且恰好含一个 @ 字符，返回布尔值，供登录、注册、重置密码和签发恢复码调用。 | ← [`login`](#u-2d4c22607a) [`registerAccount`](#u-71a6709a24) [`resetPassword`](#u-af0590bfb2) [`issueRecoveryCode`](#u-2aaefe5b3e) |
| <a id="u-e5b8065756"></a>L54–60 | 函数 | `isValidPassword(value)` | 密码规则校验：必须是字符串，按 Unicode 码点计数（`[...value].length`）在 8 至 128 之间，且不能全是空白。返回布尔值，被 `registerAccount` 和 `resetPassword` 使用，不合格时它们抛 400「密码需要 8 至 128 个字符。」。 | ← [`registerAccount`](#u-71a6709a24) [`resetPassword`](#u-af0590bfb2) |
| <a id="u-ff61cbfb8b"></a>L62–69 | 函数 | `maskEmail(email)` | 邮箱打码用于展示：保留本地部分的第一个字符，其余替换成 `***`，域名原样保留（如 `a***@example.com`）；入参为空、非字符串或 `@` 不在有效位置时返回空串。被 `app/state.js` 的 `applyDynamicState` 用来填充 `state.account.email_hint`。 | ← [`applyDynamicState`](#u-7b55c6c3a8) |
| <a id="u-c34320818e"></a>L71–74 | 函数 | `dayStringShanghai(epochSeconds)` | 把 Unix 秒转换成 Asia/Shanghai 的日期串 `YYYY-MM-DD`（实现是固定加 8 小时后取 ISO 日期，按自然日零点切换，与每日重置小时无关）。被 `app/state.js` 用来写 `state.day`。 | ← [`engine.dayKey`](#u-556ebea163) [`weekKey`](#u-28d27eeb57) [`refreshMacro`](#u-05e7f09526) [`applyDynamicState`](#u-7b55c6c3a8) [`readStatus`](#u-5c1d544ef5) [`claimCheckin`](#u-57bf8f416d) |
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
| <a id="u-1a04e2d46b"></a>L66–68 | 函数 | `async welfareStatus(session, now = nowSec())` | 查询签到与低保状态，不改数据；`now` 参数供测试指定时间。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5)<br>← [`app.post('/api/welfare')`](#u-ca45c45b91) |
| <a id="u-0fa78168c2"></a>L67 | 回调 | ↳ `withTransaction(fn) callback(conn)` | （内联小回调） |  |
| <a id="u-57bf8f416d"></a>L71–84 | 函数 | `async claimCheckin(session, now = nowSec())` | 领取每日签到：按北京时间零点换日，基础金额加返还基金加成一次入账，重复领取抛出 409。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5) [`HttpError`](#u-3d8d4af116) [`grant`](#u-1c82b5e86b) [`dayStringShanghai`](#u-c34320818e)<br>← [`app.post('/api/welfare_checkin')`](#u-9c95f6f246) |
| <a id="u-1d10eadd36"></a>L72–83 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `claimCheckin` 的事务体：检查当天是否已领，入账并写标记，有加成时同步扣减返还基金。 |  |
| <a id="u-4ee4f4afe7"></a>L87–95 | 函数 | `async claimRelief(session, now = nowSec())` | 领取破产低保：余额低于破产线且没有任何持仓时，每周可领一次。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5) [`HttpError`](#u-3d8d4af116) [`grant`](#u-1c82b5e86b) [`weekKey`](#u-28d27eeb57)<br>← [`app.post('/api/welfare_relief')`](#u-56eb2c0cb9) |
| <a id="u-f1051b530f"></a>L88–94 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `claimRelief` 的事务体：核对本周标记与领取条件，满足后入账并写入本周标记。 |  |

