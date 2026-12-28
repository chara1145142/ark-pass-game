# 部署与仓库元文件

nginx / systemd / 一键部署脚本，以及仓库根目录的说明、依赖声明与忽略规则。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`.env.example`](#f-d4dae00d11) | 14 | 10 | 环境变量样例文件，对应服务器上的 `/etc/ark-game.env`（root 属主、权限 600，由 systemd 的 `EnvironmentFile` 加载）；共 1… |
| [`.gitignore`](#f-a5cc2925ca) | 19 | 19 | Git 忽略规则，核心目的是不让线上数据和密钥进仓库：忽略 `node_modules/`、`*.log`、系统垃圾文件（`.DS_Store`、`Thumbs.db`）、`.e… |
| [`CLAUDE.md`](#f-2d5d10cfc5) | 34 | 3 | 给 Claude Code 的项目规则，每次会话自动加载。规定两件事：找代码、加功能之前先读 `code-index/` 索引再按位置核实源码，不凭印象；改了 `code-ind… |
| [`NOTICE.md`](#f-392074a183) | 6 | 1 | 权利声明文件，共四条：本项目是非商业同人作品，与 Hypergryph / 鹰角网络及《明日方舟》官方无隶属关系；角色名称、形象与素材权利归原权利方，权利方要求时应下架或删除；代… |
| [`README.md`](#f-8ec9a00bfd) | 283 | 19 | 项目总说明（中文）：介绍「缘缘庄通行证」是非商业同人网页游戏及其功能清单（56 期 / 1062 张通行证、2–6 星和两个卡池的固定概率、278 张 6 星卡（139 名有五星… |
| [`android/AndroidManifest.xml`](#f-b6e80bbb65) | 30 | 1 | 安卓 APP 的清单：包名、权限、主题、网络安全规则、唯一的界面 `MainActivity` 和分享图片用的 `ShareProvider`。 |
| [`android/assets/offline.html`](#f-80750b0a06) | 21 | 22 | APP 内置的断网页，明暗跟随系统：主页面加载失败或服务器返回 5xx 时显示，「重新连接」按钮调用 `ArkApp.retry()` 重新打开首页。 |
| [`android/build.mjs`](#f-d790f97635) | 81 | 47 | 安卓 APP 打包脚本，不依赖 Gradle：传入游戏网址和签名文件，依次编译资源、Java 和 dex，对齐并签名，输出 `android/build/ark-pass-<版本… |
| [`android/res/drawable/icon_back.xml`](#f-18ee9117c0) | 15 | 1 | 安卓自适应桌面图标的背景层：铺满整个画布的朱红渐变，前景是 `icon_card.xml` 的通行证。 |
| [`android/res/drawable/icon_card.xml`](#f-7310c85b4a) | 57 | 1 | 桌面图标的前景：挂着织带的「缘」字通行证和露出一角的镭射卡，启动底图也用它。 |
| [`android/res/drawable/icon_mono.xml`](#f-cc2f4c56a1) | 7 | 1 | 安卓 13 起主题图标用的单色剪影。 |
| [`android/res/drawable/splash.xml`](#f-0fd546d69a) | 5 | 1 | 安卓 11 及以下的启动底图，底色随系统明暗。 |
| [`android/res/mipmap-anydpi-v26/icon.xml`](#f-26bffa6725) | 6 | 1 | 自适应桌面图标，由朱红渐变底、通行证前景和单色剪影组成。 |
| [`android/res/values-night/app.xml`](#f-342f13911d) | 6 | 1 | 系统为深色时替换的底色、状态栏图标深浅和基础主题。 |
| [`android/res/values-v31/app.xml`](#f-6787c25368) | 11 | 1 | 安卓 12 及以上使用的主题，启动图交给系统显示。 |
| [`android/res/values/app.xml`](#f-4df54152c2) | 17 | 1 | APP 的文字、浅色配色和默认主题。 |
| [`android/src/app/arkpass/MainActivity.java`](#f-ce7a1418fa) | 265 | 1 | 安卓外壳的唯一界面：用 WebView 打开打包时写入的游戏网址，处理系统栏留空与明暗、返回键、外部链接、断网页、登录 Cookie 保存、网页选图、图片分享与存相册，并把在线更… |
| [`android/src/app/arkpass/ShareProvider.java`](#f-ab6fbcb9a8) | 98 | 1 | 把网页传来的分享图交给系统分享面板，或存进相册。 |
| [`android/src/app/arkpass/Updater.java`](#f-bf98112844) | 152 | 1 | APP 的在线更新：引导授权、下载安装包、调起系统安装并回报结果。 |
| [`deploy/ark-game.nginx.conf`](#f-7899303cbe) | 78 | 11 | 生产环境的 nginx 站点配置，由 `deploy/bootstrap.sh` 安装为 `/etc/nginx/conf.d/ark-game.conf`。只有一个 `serv… |
| [`deploy/ark-game.service`](#f-d0262d13f3) | 20 | 3 | API 进程的 systemd 单元文件，由 `deploy/bootstrap.sh` 安装为 `/etc/systemd/system/ark-game.service` 并… |
| [`deploy/bootstrap.sh`](#f-f6fa93b13c) | 58 | 11 | 一键部署脚本（可重复执行），在目标 Linux 服务器上以 root 运行 `sudo bash deploy/bootstrap.sh`，前提是完整仓库已放在 `/opt/ar… |
| [`package-lock.json`](#f-fa288d1472) | 1,080 | 120 | npm 自动生成的依赖锁文件（`lockfileVersion` 3，1080 行），把 `package.json` 的两个直接依赖连同全部传递依赖锁定到确定版本和完整性哈希，… |
| [`package.json`](#f-7030d0b2f7) | 19 | 16 | 服务端的 npm 清单：包名 `ark-game-server`、版本 `0.1.0`、`private`、ES Module（`type` 为 `module`）、要求 Nod… |
| [`test/account.test.mjs`](#f-1c8d3be68c) | 249 | 92 | 账号测试：用临时数据库核对绑定和重开存档不会多出缘元、签到低保不能靠换存档重复领，以及昵称头像的校验、6 星的张数与概率、款式概率、磨损分布、特殊款式不自动售卖，以及钢印号的分布… |
| [`test/dev.test.mjs`](#f-74e3acff70) | 79 | 28 | 本地预览 `app/dev.js` 的测试：用临时数据库和空闲端口真正启动一次，核对页面、图片、接口转发、登录状态和越界路径；`npm test` 运行。 |
| [`test/farm.test.mjs`](#f-2992658507) | 291 | 81 | 农庄测试：用固定时钟和随机源直接测引擎规则，用临时数据库测 `app/farm.js` 的存取与串门，`npm test` 运行。 |
| [`test/market-engine.test.mjs`](#f-ee7c61ab26) | 156 | 35 | 行情引擎的性质测试，不用数据库：单跳上限、涨跌对称、不穿仓、强平价一致、盯盘等级单调、汇率系数有界、散户一边倒时仍无正期望、囤股估值和财报夜日程。 |
| [`test/market.test.mjs`](#f-0e40c5d9ad) | 320 | 59 | 股市流程测试：在系统临时目录建库，跑初始化与当日走势、下单、撤单、容量限制、随机交易守恒、囤股买卖、自动卖出、匿名、注销、拆股、每周结算、签到与低保，结束后删除临时目录。 |
| [`test/release.test.mjs`](#f-bf40e70210) | 59 | 30 | `app/release.js` 的测试：未发布、缺文件、正常发布、下载、越界路径和损坏的发布信息。 |
| [`test/seeded.mjs`](#f-c3eaed9d23) | 10 | 2 | 测试共用的可复现随机源，不用于线上行情。 |

## 逐文件索引

### `.env.example` <a id="f-d4dae00d11"></a>

> 环境变量样例文件，对应服务器上的 `/etc/ark-game.env`（root 属主、权限 600，由 systemd 的 `EnvironmentFile` 加载）；共 10 个变量，前 7 个与 `deploy/bootstrap.sh` 首次生成的那份相同，另外 3 个控制模拟股市与每日汇率。这 10 个变量都由 `app/config.js` 读取，其中 9 个的样例值就是代码默认值，`ARK_DB_PATH` 的代码默认值则是 `<仓库根>/data/ark-game.sqlite`（设了 `ARK_DATA_DIR` 时在该目录下），只有仓库放在 `/opt/ark-game` 时才与样例相同，所以全都不设也能启动；代码本身不会自动加载 `.env` 文件（没有 dotenv），本地开发要在命令行内联或自行 `set -a; . 文件`。`app/config.js` 还支持没有列在这里的 `ARK_FX_BASE_URL`、`ARK_DATA_DIR`、`ARK_COOKIE_NAME`、`ARK_TRUST_PROXY`、`ARK_BODY_LIMIT`、`ARK_LOGIN_RATE_LIMIT`、`ARK_LOGIN_RATE_WINDOW_SEC`、`ARK_RECOVERY_TTL_HOURS`。

- 类型 env · 14 行 · 555 字节 · blob `2f97a55cd2` · 解析：KEY=VALUE · 索引单元 10

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-eac1636cd3"></a>L3 | 环境变量 | `ARK_HOST` = `127.0.0.1` | API 进程的监听地址，`app/config.js` 读成 `config.host`（未设置时默认同样是 `127.0.0.1`），`app/server.js` 的 `app.listen({ host, port })` 使用。只绑定回环地址，外部访问全部经 nginx 反向代理进来；`deploy/bootstrap.sh` 生成的 `/etc/ark-game.env` 写入的也是这个值。 |
| <a id="u-25fd702ce9"></a>L4 | 环境变量 | `ARK_PORT` = `3010` | API 进程的监听端口，`app/config.js` 用 `intEnv` 以 `parseInt` 解析成 `config.port`，不是数字时回退到 `3010`。`deploy/ark-game.nginx.conf` 里两处 `proxy_pass http://127.0.0.1:3010` 把端口写死了，改这个变量必须同步改 nginx 配置。 |
| <a id="u-a742963e44"></a>L5 | 环境变量 | `ARK_DB_PATH` = `/opt/ark-game/data/ark-game.sqlite` | SQLite 数据库文件的路径，读成 `config.sqlitePath`；未设置时默认是仓库根下的 `data/ark-game.sqlite`。`app/db.js` 启动时会创建其父目录、用 better-sqlite3 打开并开启 WAL（同目录会出现 `-wal`、`-shm` 伴生文件），再执行 `sql/sqlite-schema.sql` 建表；`app/admin.js` 也按它定位数据库，README 的开发示例用的是 `./data/dev.sqlite`。 |
| <a id="u-f7c3fff753"></a>L6 | 环境变量 | `ARK_SESSION_DAYS` = `30` | 登录会话的有效天数，`app/config.js` 读成 `config.sessionDays`，并换算出 `config.sessionTtlSec`（天数 × 86400）。`app/auth.js` 用 `sessionTtlSec` 作为会话 Cookie 的 `Max-Age`，以及正式账号和游客会话写入 `sessions.expires_at` 的过期时间；不是整数时回退到 30。 |
| <a id="u-cc73575f63"></a>L7 | 环境变量 | `ARK_DAILY_RESET_HOUR` = `4` | 每日卡池轮换倒计时的整点小时（按北京时间，取值 0–23，默认 4 即 04:00），读成 `config.dailyResetHour`。只被 `app/state.js` 的 `applyDynamicState` 用来通过 `nextDailyResetShanghai` 计算下发给前端的 `state.reset_at`，该函数会把值夹到 0–23、无效时回退 4；同一处的 `state.day` 仍按北京时间 0 点切日，不随这个变量变化。 |
| <a id="u-0ba4ada51e"></a>L8 | 环境变量 | `ARK_LOG_LEVEL` = `info` | 日志级别，读成 `config.logLevel`（默认 `info`），在 `app/server.js` 里传给 Fastify 的 `logger: { level }`（底层是 pino）。服务端同时设置了 `disableRequestLogging: true`，所以不会逐请求打日志；systemd 部署下日志进 journald。 |
| <a id="u-a950970995"></a>L10 | 环境变量 | `ARK_MARKET_ENABLED` = `true` | 模拟股市开关，读成 `config.marketEnabled`；设为 `false` 时不启动行情循环，股市接口返回 503。 |
| <a id="u-4434e4510d"></a>L11 | 环境变量 | `ARK_MARKET_POOL` = `50000` | 资金池初始缘元，读成 `config.marketPool`，默认 50000、最低 1000；只在首次建 `market_pool` 行时生效，也是股市净发出缘元的上限。 |
| <a id="u-1ef7d566c2"></a>L13 | 环境变量 | `ARK_FX_ENABLED` = `true` | 是否每天取公开汇率调节波动，读成 `config.fxEnabled`；设为 `false` 时沿用已有系数，默认为 1。 |
| <a id="u-0dc589b273"></a>L14 | 环境变量 | `NODE_ENV` = `production` | Node 运行环境标识，`app/config.js` 读成 `config.nodeEnv`（未设置时默认也是 `production`）。目前 `app/` 下没有任何代码引用 `config.nodeEnv`，这个变量只对自行读取 `NODE_ENV` 的 npm 与第三方库有意义。 |

### `.gitignore` <a id="f-a5cc2925ca"></a>

> Git 忽略规则，核心目的是不让线上数据和密钥进仓库：忽略 `node_modules/`、`*.log`、系统垃圾文件（`.DS_Store`、`Thumbs.db`）、`.env`、`*.pw`、所有 SQLite 数据库及其 WAL 伴生文件（`*.sqlite`、`*.sqlite-*`、`data/*.sqlite*`、`data/*.sqlite-*`）、`backups/`、`reference/`、`.tools/`（做卡用的模型和临时文件）、`__pycache__/`。还忽略安卓打包产物和签名文件（`android/build/`、发布目录 `data/app/`、`*.keystore`、`*.apk`）。另外忽略合并后的预览包 `design/card3d-all/ark-pass-card-v6.1-previews.zip`，仓库里只提交它的两个分卷 `.part-00` 和 `.part-01`。

- 类型 gitignore · 19 行 · 234 字节 · blob `b6ebb6b8d9` · 解析：逐行 · 索引单元 19

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-c11a24a702"></a>L1 | 忽略规则 | `node_modules/` |  |
| <a id="u-030dcf9798"></a>L2 | 忽略规则 | `*.log` |  |
| <a id="u-d1f3179279"></a>L3 | 忽略规则 | `.DS_Store` |  |
| <a id="u-dd98ba4608"></a>L4 | 忽略规则 | `Thumbs.db` |  |
| <a id="u-a218d85b26"></a>L5 | 忽略规则 | `.env` |  |
| <a id="u-c75e1c03c4"></a>L6 | 忽略规则 | `*.pw` |  |
| <a id="u-ac3cc02776"></a>L7 | 忽略规则 | `*.sqlite` |  |
| <a id="u-964258c086"></a>L8 | 忽略规则 | `*.sqlite-*` |  |
| <a id="u-f38ba1b646"></a>L9 | 忽略规则 | `data/*.sqlite*` |  |
| <a id="u-25b6104971"></a>L10 | 忽略规则 | `data/*.sqlite-*` |  |
| <a id="u-0b00c3e2a3"></a>L11 | 忽略规则 | `backups/` |  |
| <a id="u-f1eb47564e"></a>L12 | 忽略规则 | `reference/` |  |
| <a id="u-c1c30ba18e"></a>L13 | 忽略规则 | `.tools/` |  |
| <a id="u-64a3fe3d29"></a>L14 | 忽略规则 | `design/card3d-all/ark-pass-card-v6.1-previews.zip` |  |
| <a id="u-f0e70d2d84"></a>L15 | 忽略规则 | `android/build/` |  |
| <a id="u-aeca209995"></a>L16 | 忽略规则 | `data/app/` |  |
| <a id="u-62912289b2"></a>L17 | 忽略规则 | `*.keystore` |  |
| <a id="u-0b01a64336"></a>L18 | 忽略规则 | `*.apk` |  |
| <a id="u-714b248e8e"></a>L19 | 忽略规则 | `__pycache__/` |  |

### `CLAUDE.md` <a id="f-2d5d10cfc5"></a>

> 给 Claude Code 的项目规则，每次会话自动加载。规定两件事：找代码、加功能之前先读 `code-index/` 索引再按位置核实源码，不凭印象；改了 `code-index/` 以外的任何文件，都要在同一次任务里运行 `code-index/tools/update.mjs` 更新索引，直到显示「索引已是最新」。

- 类型 markdown · 34 行 · 2,522 字节 · blob `5aeb40c12e` · 解析：Markdown 标题 · 索引单元 3

- <a id="u-f11452506d"></a>L1–34 `# 项目规则`
  - <a id="u-9370a52da9"></a>L5–19 `## 1. 找代码：先读索引，不凭印象`
  - <a id="u-f79c4cf56c"></a>L20–34 `## 2. 改代码：同一次任务里更新索引`

### `NOTICE.md` <a id="f-392074a183"></a>

> 权利声明文件，共四条：本项目是非商业同人作品，与 Hypergryph / 鹰角网络及《明日方舟》官方无隶属关系；角色名称、形象与素材权利归原权利方，权利方要求时应下架或删除；代码不附带商业使用授权，二次分发或部署需遵守原素材与平台条款；仓库不包含真实账号、线上数据库、会话、服务器 IP、域名、备份或任何密钥。纯文档，不被任何代码读取。

- 类型 markdown · 6 行 · 553 字节 · blob `ec74e15310` · 解析：Markdown 标题 · 索引单元 1

- <a id="u-bd5eb025db"></a>L1–6 `# NOTICE / 权利声明`

### `README.md` <a id="f-8ec9a00bfd"></a>

> 项目总说明（中文）：介绍「缘缘庄通行证」是非商业同人网页游戏及其功能清单（56 期 / 1062 张通行证、2–6 星和两个卡池的固定概率、278 张 6 星卡（139 名有五星卡的干员，红色和白色棱彩各一张）、仓库、图鉴、3D 卡面检视、默认款式（素面，6 星红卡叫猩红、棱彩卡叫殿堂）与小概率特殊款式（每个星级四种，含按深度图分前后的立体卡与光栅卡，磨损最高 50%）、随机且同款不重复的钢印号、默认款式单抽与连抽的磨损差别、分享图片、逐张翻开的连抽、公开展示、模拟股市（囤股与杠杆）、每日签到与每周低保、农庄、手机五个入口与安卓 APP、设备绑定游客（新手缘元每台设备只发一次）、自定义昵称和头像、正式账号等）、技术栈和仓库目录结构。给出在 Linux 上克隆到 `/opt/ark-game` 后执行 `deploy/bootstrap.sh` 的搭建步骤与首次运行行为、用 `npm run dev` 在本地运行的方法、需要的 Node 版本、`node app/admin.js` 的七个管理子命令（含清空违规昵称头像的 `clear-profile` 和手动发卡的 `give-pass`）。「模拟股市」一节说明两种玩法、财报夜和相关环境变量，并提醒改数值前先看 `app/market-engine.js` 开头的说明，「农庄」一节说明收入没有每日上限、施肥和客栈点菜规则、串门和数值所在的 `data/farm-catalog.json`，「签到与低保」一节说明发放数额与来源、领取记录同时记在设备上，「安卓 APP」一节说明打包命令、发布方法、两个下载接口、在线更新的规则、签名文件备份、换网址要重新打包和版本号修改。还说明 `design/` 下脚本的用途、用 `make-cards.py` 一条命令做卡（补缺、重做某一张、整套换卡面）和加新干员的步骤、预览包两个分卷的大小与合并校验方法（含 SHA-256）、设计脚本用的 `ARK_PASS_API_BASE` 与 `ARK_PASS_PUBLIC_BASE` 环境变量，以及数据隐私和权利声明。

- 类型 markdown · 283 行 · 17,895 字节 · blob `231b4fc994` · 解析：Markdown 标题 · 索引单元 19
- 引用：[`android/build.mjs`](#f-d790f97635)、[`app/admin.js`](02-backend.md#f-fefad14ecf)、[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/market-engine.js`](02-backend.md#f-f47d7fe5fa)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`app/release.js`](02-backend.md#f-39429b437c)、[`app/state.js`](02-backend.md#f-607e749407)、[`app/welfare.js`](02-backend.md#f-3d3e3342a2)、[`data/card-assets.json`](08-data.md#f-38644af639)、[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`data/farm-catalog.json`](08-data.md#f-06002241b1)、[`data/seed-state.json`](08-data.md#f-8b7f2f70cc)、[`deploy/ark-game.nginx.conf`](#f-7899303cbe)、[`deploy/ark-game.service`](#f-d0262d13f3)、[`deploy/bootstrap.sh`](#f-f6fa93b13c)、[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54)、[`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37)、[`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e)、[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563)、[`test/account.test.mjs`](#f-1c8d3be68c)

- <a id="u-175d58d8fa"></a>L1–283 `# 缘缘庄通行证 · Ark Pass Game`
  - <a id="u-046c57aca3"></a>L7–35 `## 功能`
  - <a id="u-aed1f759bf"></a>L36–43 `## 技术栈`
  - <a id="u-596bdb39e1"></a>L44–68 `## 仓库结构`
  - <a id="u-ace642e2b9"></a>L69–109 `## 快速搭建`
    - <a id="u-80f7e0f2ac"></a>L96–109 `### 首次运行行为`
  - <a id="u-c4cc41671c"></a>L110–125 `## 本地运行（开发）`
  - <a id="u-3688596a3a"></a>L126–145 `## 模拟股市`
  - <a id="u-5cd87b37d0"></a>L146–154 `## 农庄`
  - <a id="u-a99feb4baa"></a>L155–161 `## 签到与低保`
  - <a id="u-558bbcfc43"></a>L162–195 `## 安卓 APP`
    - <a id="u-155ede0e92"></a>L174–188 `### 发布与在线更新`
    - <a id="u-12e9fe1414"></a>L189–195 `### 注意`
  - <a id="u-35036d8c5f"></a>L196–210 `## 管理命令`
  - <a id="u-c323332c63"></a>L211–273 `## 设计/卡面脚本`
    - <a id="u-f46499e503"></a>L238–258 `### 做卡`
    - <a id="u-c53df9b4b0"></a>L259–273 `### 加新干员`
  - <a id="u-794d3fabad"></a>L274–280 `## 数据与隐私`
  - <a id="u-88ed604c87"></a>L281–283 `## 权利声明`

### `android/AndroidManifest.xml` <a id="f-b6e80bbb65"></a>

> 安卓 APP 的清单：包名、权限、主题、网络安全规则、唯一的界面 `MainActivity` 和分享图片用的 `ShareProvider`。

- 类型 other · 30 行 · 1,336 字节 · blob `ae0e19314f` · 解析：整文件 · 索引单元 1
- 被引用：[`android/build.mjs`](#f-d790f97635)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-691b880014"></a>L1–30 | 文件 | `(整个文件)` | 安卓 APP 的清单：包名 `app.arkpass`，申请联网、振动和安装应用（`REQUEST_INSTALL_PACKAGES`，在线更新用）三个权限；关闭系统备份，网络安全规则指向打包时生成的 `@xml/network`。唯一的界面是 `MainActivity`，`singleTask` 启动，旋转、分屏、深色切换和字体密度变化时不重建界面，键盘弹出时缩小窗口。另注册 `ShareProvider`（地址 `app.arkpass.share`），不对外公开，只按次授权给用户选中的分享目标读图。 |

### `android/assets/offline.html` <a id="f-80750b0a06"></a>

> APP 内置的断网页，明暗跟随系统：主页面加载失败或服务器返回 5xx 时显示，「重新连接」按钮调用 `ArkApp.retry()` 重新打开首页。

- 类型 html · 21 行 · 1,162 字节 · blob `4a6176f277` · 解析：parse5 · 索引单元 22

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-46d4f902e2"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-9dac6258d9"></a>L2 | 结构 | `<html>` |  |
| <a id="u-da8e91fe9f"></a>L3 | 结构 | `<head>` |  |
| <a id="u-c2db6e29e8"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-8f7f39c28e"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1` |  |
| <a id="u-4f5e5f8b47"></a>L6 | head | `title: 连接不上` |  |
| <a id="u-1e19ce1384"></a>L7–14 | style | `style (inline)` | 断网页的内联样式：浅色和深色各一组冷灰配色，跟随系统；内容整屏居中，按钮不小于 160×46 像素。 |
| <a id="u-5aa1300877"></a>L15 | 结构 | `</head>` |  |
| <a id="u-a40d68a511"></a>L16 | 结构 | `<body>` |  |
| <a id="u-a4013eb9dc"></a>L17 | 区块 | `h1` | 断网页标题「连接不上缘缘庄」。 |
| <a id="u-a325a076e7"></a>L18 | 区块 | `p` | 断网页说明：请玩家检查网络，或等服务器维护结束。 |
| <a id="u-7aafaa4e32"></a>L19 | 区块 | `button[type=button]` | 「重新连接」按钮，点击调用外壳提供的 `ArkApp.retry()`，重新打开游戏首页。 |
| <a id="u-5f46d569ba"></a>L20 | 结构 | `</body>` |  |
| <a id="u-318854f3fe"></a>L21 | 结构 | `</html>` |  |

**内联样式**

#### <a id="u-99c33b0a49"></a>L8–13 · (文件开头)

断网页的内联样式内容：`:root` 里的明暗两组颜色变量，以及 `body`、`h1`、`p`、`button` 四条规则；页面正文是断网提示和「重新连接」按钮，按钮调用外壳提供的 `ArkApp.retry()`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-907a75f468"></a>L8 | `:root` |  | 5 |
| <a id="u-04f76e3a63"></a>L9 | `@media (prefers-color-scheme: dark)` |  | 1 条子规则 |
| <a id="u-e59dc9be87"></a>L9 | `:root` | `@media (prefers-color-scheme: dark)` | 5 |
| <a id="u-414ec72014"></a>L10 | `body` |  | 12 |
| <a id="u-2000c8e7ff"></a>L11 | `h1` |  | 2 |
| <a id="u-4cab6e0e7e"></a>L12 | `p` |  | 2 |
| <a id="u-80cfcd6f73"></a>L13 | `button` |  | 8 |

### `android/build.mjs` <a id="f-d790f97635"></a>

> 安卓 APP 打包脚本，不依赖 Gradle：传入游戏网址和签名文件，依次编译资源、Java 和 dex，对齐并签名，输出 `android/build/ark-pass-<版本名>.apk` 和发布用的 `release.json`。需要 JDK 17 以上和安卓 SDK 35；签名密码从 `ARK_KEYSTORE_PASSWORD` 读取，签名文件不存在时会新建。在系统临时目录里打包，因为 `aapt2` 不认中文路径。

- 类型 js · 81 行 · 5,554 字节 · blob `a22c89827f` · 解析：acorn (module) · 索引单元 47
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`app/release.js`](02-backend.md#f-39429b437c)
- 引用：[`android/AndroidManifest.xml`](#f-b6e80bbb65)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d655feb97c"></a>L7 | `node:child_process` | `execFileSync` | 外部模块 |
| <a id="u-4704549df7"></a>L8 | `node:fs` | `fs` | 外部模块 |
| <a id="u-f2cf40a0c0"></a>L9 | `node:os` | `os` | 外部模块 |
| <a id="u-62ec01cacd"></a>L10 | `node:path` | `path` | 外部模块 |
| <a id="u-d278463d05"></a>L11 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8fdad72fc9"></a>L13 | const | `VERSION_NAME` | APP 的版本名，写进 APK、浏览器标识（`ArkPassApp/` 后面的部分）、输出文件名和 `release.json`；发新版时手动修改。 |  |
| <a id="u-e6c976da25"></a>L14 | const | `VERSION_CODE` | APP 的版本号，发新版时要加 1，否则 APP 和系统都不认为是更新。 |  |
| <a id="u-2ec69e72a4"></a>L15 | const | `MIN_SDK` | 支持的最低安卓版本 API 26（安卓 8.0），传给 `aapt2 link` 和 D8。 |  |
| <a id="u-fd0e9d7142"></a>L16 | const | `TARGET_SDK` | 目标安卓版本 API 35（安卓 15），传给 `aapt2 link`。 |  |
| <a id="u-a521ad97e2"></a>L18 | const | `here` | 脚本所在的 `android/` 目录，用来找资源和存放成品。 |  |
| <a id="u-1e93961b4a"></a>L19 | const | `[site, keystore, notes = '']` | 命令行参数：游戏网址、签名文件路径，以及可选的更新说明。 |  |
| <a id="u-85f277c5e2"></a>L20 | const | `password` | 签名密码，从环境变量 `ARK_KEYSTORE_PASSWORD` 读取，没有就是空串。 |  |
| <a id="u-f959ca569d"></a>L21–24 | 语句 | `if (!site \|\| !keystore \|\| password.length < 6)` | 缺少网址、签名文件，或密码不足 6 位时，打印用法并以状态 1 退出。 |  |
| <a id="u-36b87e9146"></a>L25 | const | `url` | 解析后的游戏网址，格式不对会直接抛错。 |  |
| <a id="u-3e94ccd8bf"></a>L26 | 语句 | `if (!['http:', 'https:'].includes(url.protocol))` | 网址不是 `http:` 或 `https:` 时抛错停止打包。 |  |
| <a id="u-4d1f2fa5d3"></a>L28 | const | `sdk` | 安卓 SDK 目录：优先用 `ANDROID_HOME`，否则按系统取默认安装位置。 |  |
| <a id="u-b71fcdde61"></a>L29 | const | `tools` | SDK 里 `build-tools/35.0.0` 的目录。 |  |
| <a id="u-42ef6208e0"></a>L30 | const | `platform` | 编译用的安卓 35 平台库 `android.jar`。 |  |
| <a id="u-7f7dc5a34a"></a>L31 | 函数 | `exe(name)` | 拼出 `build-tools` 里某个工具的完整路径，Windows 上补 `.exe`。 | ← [`run(exe('aapt2'))`](#u-4689587867) [`run(exe('aapt2'))`](#u-dde4751631) [`run(exe('aapt2'))`](#u-da99ac633c) [`run(exe('zipalign'))`](#u-f2250adfed) |
| <a id="u-462c8ad9b5"></a>L32 | 函数 | `run(command, ...args)` | 运行一个外部命令并把输出直接显示出来；命令失败会抛错，打包随之中止。 | ← [`run(exe('aapt2'))`](#u-4689587867) [`run(exe('aapt2'))`](#u-dde4751631) [`run(exe('aapt2'))`](#u-da99ac633c) [`run('javac')`](#u-d8246cf31b) [`run('java')`](#u-500d81175c) [`run('jar')`](#u-9b9655ff89) …+3 |
| <a id="u-db2851fc41"></a>L35 | const | `out` | 系统临时目录里新建的工作目录；`aapt2` 不认中文路径，所以不在项目目录里打包。 |  |
| <a id="u-c8c106b6b9"></a>L36 | 语句 | `for (… of ['res', 'assets', 'src', 'AndroidManife…)` | 把资源、断网页、源码和清单拷进工作目录 `out`。 |  |
| <a id="u-9eb61dfc91"></a>L37 | 语句 | `for (… of ['gen/res/values', 'gen/res/xml', 'java…)` | 在工作目录里建好生成资源、Java、类文件和 dex 的子目录。 |  |
| <a id="u-488fbff2b7"></a>L40 | 函数 | `xml(text)` | 把 `&<>"'` 转成 XML 数字实体，供写入网址和域名时使用。 | ← [`fs.writeFileSync(path.join(out, 'gen/res/values/site.xml…)`](#u-54dec62002) [`fs.writeFileSync(path.join(out, 'gen/res/xml/network.xml…)`](#u-584465d977) |
| <a id="u-1c4fab96cd"></a>L40 | 回调 | ↳ `text.replace(/[&<>"']/g) callback(char)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-54dec62002"></a>L41–47 | 语句 | `fs.writeFileSync(path.join(out, 'gen/res/values/site.xml…)` | 生成 `site.xml`：把游戏网址写成 `home_url`、版本名写成 `version`、版本号写成 `version_code`，供 `MainActivity` 读取。网址只在打包时写入，不进仓库。 | → [`xml`](#u-488fbff2b7) |
| <a id="u-584465d977"></a>L48–53 | 语句 | `fs.writeFileSync(path.join(out, 'gen/res/xml/network.xml…)` | 生成 `network.xml`：默认禁止明文连接；网址是 `http:` 时只对这一个域名放行。 | → [`xml`](#u-488fbff2b7) |
| <a id="u-ac9b153799"></a>L55 | 函数 | `file(name)` | 拼出工作目录 `out` 里某个文件的路径。 | ← [`run(exe('aapt2'))`](#u-4689587867) [`run(exe('aapt2'))`](#u-dde4751631) [`run(exe('aapt2'))`](#u-da99ac633c) [`run('javac')`](#u-d8246cf31b) [`classes`](#u-59c3c96794) [`run('java')`](#u-500d81175c) …+4 |
| <a id="u-4689587867"></a>L56 | 语句 | `run(exe('aapt2'))` | 用 `aapt2 compile` 把 `res` 目录编译成 `res.zip`。 | → [`run`](#u-462c8ad9b5) [`exe`](#u-7f7dc5a34a) [`file`](#u-ac9b153799) |
| <a id="u-dde4751631"></a>L57 | 语句 | `run(exe('aapt2'))` | 用 `aapt2 compile` 把打包时生成的资源编译成 `gen.zip`。 | → [`run`](#u-462c8ad9b5) [`exe`](#u-7f7dc5a34a) [`file`](#u-ac9b153799) |
| <a id="u-da99ac633c"></a>L58–60 | 语句 | `run(exe('aapt2'))` | 用 `aapt2 link` 合并清单、两份资源和断网页，写入版本与 API 级别，得到 `base.apk`，同时生成 `R.java`。 | → [`run`](#u-462c8ad9b5) [`exe`](#u-7f7dc5a34a) [`file`](#u-ac9b153799) |
| <a id="u-d8246cf31b"></a>L61–62 | 语句 | `run('javac')` | 用 `javac` 按 Java 11 编译 `src/app/arkpass` 下的全部 Java 文件和生成的 `R.java`，新增类不用改这里。 | → [`run`](#u-462c8ad9b5) [`file`](#u-ac9b153799) |
| <a id="u-af3fdf4b02"></a>L62 | 回调 | ↳ `fs.readdirSync(file('src/app/arkpass')).map(fn) callback(name)` | （内联小回调） |  |
| <a id="u-59c3c96794"></a>L63 | const | `classes` | 列出编译出来的全部类文件（含内部类），交给 D8。 | → [`file`](#u-ac9b153799) |
| <a id="u-7524b99396"></a>L63 | 回调 | ↳ `fs.readdirSync(file('classes/app/arkpass')).map(fn) callback(name)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-500d81175c"></a>L64 | 语句 | `run('java')` | 用 SDK 自带的 D8 把类文件转成安卓可执行的 `classes.dex`。 | → [`run`](#u-462c8ad9b5) [`file`](#u-ac9b153799) |
| <a id="u-9b9655ff89"></a>L65 | 语句 | `run('jar')` | 用 `jar` 把 `classes.dex` 不压缩地加进 `base.apk`。 | → [`run`](#u-462c8ad9b5) [`file`](#u-ac9b153799) |
| <a id="u-f2250adfed"></a>L66 | 语句 | `run(exe('zipalign'))` | 用 `zipalign` 按 4 字节对齐，得到 `aligned.apk`；必须在签名之前做。 | → [`run`](#u-462c8ad9b5) [`exe`](#u-7f7dc5a34a) [`file`](#u-ac9b153799) |
| <a id="u-c868330d50"></a>L68–73 | 语句 | `if (!fs.existsSync(keystore))` | 签名文件不存在时，用 `keytool` 新建一个（RSA 3072、有效期 18250 天、别名 `ark-pass`），并提醒备份。 | → [`run`](#u-462c8ad9b5) |
| <a id="u-831df97c35"></a>L74 | const | `signed` | 签名后 APK 在工作目录里的路径。 | → [`file`](#u-ac9b153799) |
| <a id="u-205ded75a4"></a>L75 | 语句 | `run('java')` | 用 `apksigner` 给对齐后的 APK 签名，密码通过环境变量传入，不出现在命令行里。 | → [`run`](#u-462c8ad9b5) [`file`](#u-ac9b153799) |
| <a id="u-00ac4d6805"></a>L76 | const | `apk` | 成品路径：`android/build/ark-pass-<版本名>.apk`。 |  |
| <a id="u-36d26ec472"></a>L77 | 语句 | `fs.mkdirSync(path.dirname(apk))` | 确保成品目录存在。 |  |
| <a id="u-103013b4fe"></a>L78 | 语句 | `fs.copyFileSync(signed)` | 把签好名的 APK 拷到成品路径。 |  |
| <a id="u-e0e444bfaf"></a>L79 | 语句 | `fs.writeFileSync(path.join(here, 'build', 'release.json'))` | 生成 `release.json`：版本号、版本名、安装包文件名和更新说明，与安装包一起放到服务器上发布，由 `app/release.js` 读取。 |  |
| <a id="u-cf0d974bab"></a>L80 | 语句 | `fs.rmSync(out)` | 打包完成后删除临时工作目录；中途失败时不会执行到这里。 |  |
| <a id="u-91b15febcc"></a>L81 | 语句 | `console.log('完成：${apk}（${(fs.statSync(apk).size / 1024).toFixed(…} KB）')` | 打印成品路径和大小。 |  |

### `android/res/drawable/icon_back.xml` <a id="f-18ee9117c0"></a>

> 安卓自适应桌面图标的背景层：铺满整个画布的朱红渐变，前景是 `icon_card.xml` 的通行证。

- 类型 other · 15 行 · 883 字节 · blob `25431a94c9` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-99828093db"></a>L1–15 | 文件 | `(整个文件)` | 桌面图标的底层：铺满 108×108 画布的朱红斜向渐变。 |

### `android/res/drawable/icon_card.xml` <a id="f-7310c85b4a"></a>

> 桌面图标的前景：挂着织带的「缘」字通行证和露出一角的镭射卡，启动底图也用它。

- 类型 other · 57 行 · 7,208 字节 · blob `aa7d12621d` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-8f466e70e8"></a>L1–57 | 文件 | `(整个文件)` | 桌面图标的前景，启动底图也用它：一张挂着黑色织带、写着朱红「缘」字的米白通行证，微微左斜，后面露出一张右斜的镭射渐变卡，主体放在自适应图标的安全区内。 |

### `android/res/drawable/icon_mono.xml` <a id="f-cc2f4c56a1"></a>

> 安卓 13 起主题图标用的单色剪影。

- 类型 other · 7 行 · 3,864 字节 · blob `9090ec19bc` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-35127476d3"></a>L1–7 | 文件 | `(整个文件)` | 单色图标：通行证外形的白色剪影，「缘」字镂空；安卓 13 起系统按壁纸给它上色。 |

### `android/res/drawable/splash.xml` <a id="f-0fd546d69a"></a>

> 安卓 11 及以下的启动底图，底色随系统明暗。

- 类型 other · 5 行 · 290 字节 · blob `3677c4d7b1` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-4ff27aaaa8"></a>L1–5 | 文件 | `(整个文件)` | 安卓 11 及以下的启动底图：`ink` 底色（浅色或深色随系统），中间放 200dp 的 `icon_card`。 |

### `android/res/mipmap-anydpi-v26/icon.xml` <a id="f-26bffa6725"></a>

> 自适应桌面图标，由朱红渐变底、通行证前景和单色剪影组成。

- 类型 other · 6 行 · 305 字节 · blob `30e4336a65` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-6d945f0d3a"></a>L1–6 | 文件 | `(整个文件)` | 自适应桌面图标：背景 `icon_back`，前景 `icon_card`，主题图标用 `icon_mono`。 |

### `android/res/values-night/app.xml` <a id="f-342f13911d"></a>

> 系统为深色时替换的底色、状态栏图标深浅和基础主题。

- 类型 other · 6 行 · 215 字节 · blob `5c3884bc0e` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-f973e3a7d5"></a>L1–6 | 文件 | `(整个文件)` | 系统为深色时替换的资源：`ink` 换成近黑，`light` 为假，基础主题 `Base` 换成深色的 Material 主题。 |

### `android/res/values-v31/app.xml` <a id="f-6787c25368"></a>

> 安卓 12 及以上使用的主题，启动图交给系统显示。

- 类型 other · 11 行 · 526 字节 · blob `0e2f43a30c` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-6211293128"></a>L1–11 | 文件 | `(整个文件)` | 安卓 12 及以上的主题 `App`，继承 `Base`：启动图由系统显示，这里把窗口、状态栏、导航栏和启动页底色都设为 `ink`，状态栏图标深浅由 `light` 决定，明暗随系统。 |

### `android/res/values/app.xml` <a id="f-4df54152c2"></a>

> APP 的文字、浅色配色和默认主题。

- 类型 other · 17 行 · 910 字节 · blob `e38381be9f` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-df1e5d770e"></a>L1–17 | 文件 | `(整个文件)` | APP 的文字、颜色和默认主题：应用名「缘缘庄通行证」、返回键退出提示、允许安装应用的提示、分享失败提示、下载接口的相对地址 `update_file`，浅色时的底色 `ink` 与开关 `light`（深色版在 `values-night`），以及用 `splash` 作启动底图的主题 `App` 和它的浅色基础主题 `Base`。 |

### `android/src/app/arkpass/MainActivity.java` <a id="f-ce7a1418fa"></a>

> 安卓外壳的唯一界面：用 WebView 打开打包时写入的游戏网址，处理系统栏留空与明暗、返回键、外部链接、断网页、登录 Cookie 保存、网页选图、图片分享与存相册，并把在线更新交给 `Updater`。

- 类型 other · 265 行 · 10,256 字节 · blob `01bfe1c733` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-588d316da5"></a>L1–265 | 文件 | `(整个文件)` | 安卓外壳的唯一界面：全屏 WebView 打开打包时写入的 `home_url`。`applyInsets` 给系统栏、刘海和键盘留空；`setBars` 按深浅色改系统栏和网页底色，启动时用 `settings` 里记的上次明暗，第一次跟随系统；返回键先调网页的 `window.arkBack()`，网页没处理时 2 秒内连按两次才退出；切到后台时把 Cookie 写盘以保持登录。`Bridge` 以 `ArkApp` 的名字给网页提供 `setDark`、`isNight`、`shareImage`、`saveImage`、`retry`、`versionCode` 和 `update`：图片以 Base64 的 JPEG 传入，交给 `ShareProvider` 分享或存相册（存相册要安卓 10 以上）；`update` 交给 `Updater` 下载安装，结果通过 `window.arkUpdate` 回传。`Picker` 在网页请求选文件时打开系统选图界面，结果由 `picked` 交回网页（取消也要回一次空）。`Client` 只在 APP 内打开本站地址，其他 http(s) 链接交给浏览器，主页面加载失败或返回 5xx 时显示断网页。 |

### `android/src/app/arkpass/ShareProvider.java` <a id="f-ab6fbcb9a8"></a>

> 把网页传来的分享图交给系统分享面板，或存进相册。

- 类型 other · 98 行 · 3,878 字节 · blob `16c58534a5` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-d78bed6ee3"></a>L1–98 | 文件 | `(整个文件)` | 分享图的内容提供者。`share` 把图写进缓存里固定的一个文件，返回带读取授权的系统分享面板；`save` 用 MediaStore 存进相册的「缘缘庄」文件夹，写失败就删掉半成品。`openFile`、`query`、`getType` 供接收方读图，增删改都不支持。 |

### `android/src/app/arkpass/Updater.java` <a id="f-bf98112844"></a>

> APP 的在线更新：引导授权、下载安装包、调起系统安装并回报结果。

- 类型 other · 152 行 · 5,888 字节 · blob `e52efe60ef` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-787f0879f8"></a>L1–152 | 文件 | `(整个文件)` | 在线更新器：`start` 先确认玩家允许「安装未知应用」，没允许就打开对应设置页，返回后由 `onPermissionResult` 继续；`download` 在后台线程把安装包写进系统的 `PackageInstaller` 会话并提交，`onStatus` 收到系统回执后弹出安装确认框或回报失败原因。会话限定只能更新本应用，签名不同或版本更低的包由系统拒绝。 |

### `deploy/ark-game.nginx.conf` <a id="f-7899303cbe"></a>

> 生产环境的 nginx 站点配置，由 `deploy/bootstrap.sh` 安装为 `/etc/nginx/conf.d/ark-game.conf`。只有一个 `server` 块：监听 80 端口，以 `/opt/ark-game/public` 为根提供前端静态文件，把 `/_v024/minigames/pass/api/` 反向代理到 `127.0.0.1:3010/api/`、把 `/healthz` 反向代理到后端健康检查，并按文件类别设置缓存策略（外壳目录下一层的 HTML、JS、CSS、manifest、SVG 文件 `no-store`，`media/` 素材缓存 7 天）。不含 HTTPS 配置，`server_name _` 是占位符（README 让用 `sed` 换成自己的域名），后端端口 `3010` 写死，改 `ARK_PORT` 时要同步改这里。

- 类型 nginx · 78 行 · 2,249 字节 · blob `0017985568` · 解析：nginx 花括号/分号 · 索引单元 11
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`app/dev.js`](02-backend.md#f-533c6ec596)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-3b7e3ca2aa"></a>L1–78 | 区块 | `server` <br>`listen 80` `server_name _` `root /opt/ark-game/public` `index index.html` `charset utf-8` `client_max_body_size 2m` `access_log /var/log/nginx/ark-game.access.log` `error_log /var/log/nginx/ark-game.error.log` `gzip on` `gzip_min_length 512` `gzip_comp_level 5` `gzip_vary on` `gzip_proxied any` `gzip_types text/css application/javascript application/json application/manifest+json ima…` | 整个站点唯一的 `server` 块：`listen 80`（没有 TLS）、`server_name _`（占位，README 让替换成自己的域名）、`root /opt/ark-game/public`、`charset utf-8`、`client_max_body_size 2m`（与后端 `config.bodyLimit` 默认的 2 MiB 一致）、访问/错误日志写到 `/var/log/nginx/ark-game.access.log` 和 `ark-game.error.log`。开启 gzip（响应不小于 512 字节、压缩级别 5，覆盖 CSS、JS、JSON、manifest、SVG），内含 10 个 `location`：API 反代、健康检查、外壳文件（HTML、JS、CSS、manifest、SVG）禁缓存、`media/` 长缓存、其余静态文件、根路径跳转、兜底 404 和隐藏文件拒绝访问。 |
| <a id="u-f19090b782"></a>L24–34 | 区块 | ↳ `location /_v024/minigames/pass/api/` <br>`proxy_pass http://127.0.0.1:3010/api/` `proxy_http_version 1.1` `proxy_set_header Host $host` `proxy_set_header X-Real-IP $remote_addr` `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for` `proxy_set_header X-Forwarded-Proto $scheme` `proxy_connect_timeout 5s` `proxy_read_timeout 60s` `proxy_send_timeout 60s` | 把公开路径 `/_v024/minigames/pass/api/*` 去掉页面前缀后反向代理到 `http://127.0.0.1:3010/api/*`；之所以带前缀，是因为前端 `app.js`、`showcase.js` 用相对路径 `./api/...` 发请求。使用 HTTP/1.1，转发 `Host`、`X-Real-IP`、`X-Forwarded-For`、`X-Forwarded-Proto`：后端开启了 `trustProxy`，靠这些头得到真实 `req.ip`（限流、会话记录用），`app/auth.js` 的 `isSecureRequest` 靠 `X-Forwarded-Proto` 决定 Cookie 是否加 `Secure`。连接超时 5 秒，读、写超时各 60 秒；端口 `3010` 写死，需与 `ARK_PORT` 一致。 |
| <a id="u-6c866c4c4f"></a>L36–40 | 区块 | ↳ `location = /healthz` <br>`proxy_pass http://127.0.0.1:3010/healthz` `proxy_set_header Host $host` `proxy_set_header X-Forwarded-Proto $scheme` | 精确匹配 `/healthz`，反向代理到后端的 `GET /healthz`（`app/server.js` 返回 `{ ok: true }`），只转发 `Host` 和 `X-Forwarded-Proto`。供外部探活或监控确认 API 进程在线。 |
| <a id="u-420c03d21b"></a>L44–47 | 区块 | ↳ `location = /_v024/minigames/pass/` <br>`add_header Cache-Control "no-store"` `try_files /_v024/minigames/pass/index.html =404` | 精确匹配游戏入口目录 URL `/_v024/minigames/pass/`，用 `try_files` 直接返回同目录的 `index.html`（文件不存在则 404），并加 `Cache-Control: no-store`。UI 壳文件名不带内容哈希，禁止缓存是为了重新部署后浏览器下一次请求就能拿到新版。 |
| <a id="u-0afd62271e"></a>L49–52 | 区块 | ↳ `location ~ ^/_v024/minigames/pass/[\w-]+\.(html\|js\|css\|webmanifest\|svg)$` <br>`add_header Cache-Control "no-store"` `try_files $uri =404` | 正则匹配外壳目录下一层的 HTML、JS、CSS、manifest 和 SVG 文件，返回 `Cache-Control: no-store`，重新部署后刷新就能看到新版；用文件类型匹配，新增同类文件不用再改配置。`media/`、`fonts/` 等子目录和 PNG 图标不走这条。 |
| <a id="u-11a3f11630"></a>L54–57 | 区块 | ↳ `location ~* ^/_v024/minigames/pass/media/` <br>`add_header Cache-Control "public, max-age=604800"` `try_files $uri =404` | 不区分大小写地匹配 `/_v024/minigames/pass/media/` 下的运行时图片素材（`card-faces/`、`card-art/`、`cards/`、`thumbs/`、`showcase/` 等目录），加 `Cache-Control: public, max-age=604800`（7 天）后按 `try_files $uri =404` 提供。素材文件名不带哈希，同名替换图片后客户端最长要 7 天才会更新。 |
| <a id="u-00b284939e"></a>L59–61 | 区块 | ↳ `location /_v024/` <br>`try_files $uri $uri/ =404` | `/_v024/` 前缀下其余静态文件的通用规则：`try_files $uri $uri/ =404`，从 `/opt/ark-game/public` 直接读文件，不加任何缓存头。`card-viewer.js`、`card-viewer.css`、`showcase.html`、`showcase.js`、`showcase.css` 这些没被前面正则覆盖的前端文件都走这里。 |
| <a id="u-068866de96"></a>L63–65 | 区块 | ↳ `location /assets/` <br>`try_files $uri =404` | 把 `/assets/*` 作为 `public/assets/` 下的静态文件提供，找不到返回 404。当前仓库的 `public/` 下并没有 `assets/` 目录，`app/` 和 `public/` 的代码里也没有引用 `/assets/` 的地方，这条规则目前不会命中任何文件。 |
| <a id="u-2f86702552"></a>L67–69 | 区块 | ↳ `location = /` <br>`return 302 /_v024/minigames/pass/` | 精确匹配站点根路径 `/`，返回 302 跳转到游戏入口 `/_v024/minigames/pass/`。 |
| <a id="u-cc8bfd9948"></a>L71–73 | 区块 | ↳ `location /` <br>`return 404` | 兜底规则：没有被其它 `location` 匹配的路径一律返回 404，避免 `root` 目录下预期之外的内容被访问到。 |
| <a id="u-2b06173c1d"></a>L75–77 | 区块 | ↳ `location ~ /\.` <br>`deny all` | 正则 `/\.` 匹配路径里任何以点开头的文件或目录（如 `.git`、`.env`），`deny all` 返回 403。它在声明顺序上排在最后，nginx 按顺序取第一个命中的正则 `location`，所以已被前面 UI 壳文件正则或 `media/` 正则命中的路径不会走到这条规则。 |

### `deploy/ark-game.service` <a id="f-d0262d13f3"></a>

> API 进程的 systemd 单元文件，由 `deploy/bootstrap.sh` 安装为 `/etc/systemd/system/ark-game.service` 并 `enable`。以 `arkgame` 用户在 `/opt/ark-game` 下运行 `/usr/bin/node /opt/ark-game/app/server.js`，环境变量取自 `/etc/ark-game.env`，进程退出后 3 秒自动重启，并带 `NoNewPrivileges`、`PrivateTmp`、`ProtectSystem=full`、`ProtectHome` 几项沙箱加固。

- 类型 ini · 20 行 · 382 字节 · blob `341a5b141f` · 解析：INI · 索引单元 3
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`deploy/bootstrap.sh`](#f-f6fa93b13c)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-2163650415"></a>L1–3 | 段 | `[Unit]` <br>`Description=缘缘庄通行证 API (fan server)` `After=network.target` | 单元描述为「缘缘庄通行证 API (fan server)」，`After=network.target` 让服务排在网络初始化之后启动。没有声明对 nginx 或其它服务的依赖。 |
| <a id="u-717254476b"></a>L5–17 | 段 | `[Service]` <br>`Type=simple` `User=arkgame` `Group=arkgame` `WorkingDirectory=/opt/ark-game` `EnvironmentFile=/etc/ark-game.env` `ExecStart=/usr/bin/node /opt/ark-game/app/server.js` `Restart=always` `RestartSec=3` `NoNewPrivileges=true` `PrivateTmp=true` `ProtectSystem=full` `ProtectHome=true` | 服务运行方式：`Type=simple`，以 `arkgame` 用户和组、工作目录 `/opt/ark-game` 执行 `/usr/bin/node /opt/ark-game/app/server.js`（node 路径写死），环境变量来自 `/etc/ark-game.env`。`Restart=always` 加 `RestartSec=3` 使进程无论因何退出都在 3 秒后被拉起。加固项有 `NoNewPrivileges=true`、`PrivateTmp=true`、`ProtectSystem=full`（`/usr`、`/boot`、`/etc` 对进程只读，`/opt/ark-game/data` 仍可写）和 `ProtectHome=true`。 |
| <a id="u-c6be8324a8"></a>L19–20 | 段 | `[Install]` <br>`WantedBy=multi-user.target` | `WantedBy=multi-user.target`：执行 `systemctl enable ark-game.service`（`deploy/bootstrap.sh` 会做）后，服务随系统进入多用户模式时开机自启。 |

### `deploy/bootstrap.sh` <a id="f-f6fa93b13c"></a>

> 一键部署脚本（可重复执行），在目标 Linux 服务器上以 root 运行 `sudo bash deploy/bootstrap.sh`，前提是完整仓库已放在 `/opt/ark-game`，且 Node.js、npm、nginx、systemd 已装好（脚本不安装它们，也不检查 Node 版本）。依次完成：创建 `arkgame` 系统用户和 `data/` 目录、首次生成权限 600 的 `/etc/ark-game.env`、检查前端入口文件、按需 `npm ci --omit=dev`、修正目录属主与权限、安装 systemd 单元和 nginx 配置、`nginx -t` 后启用并重启 `ark-game.service`、重载 nginx、打印服务状态。它不创建数据库，SQLite 库由 `app/db.js` 在服务首次启动时按 `sql/sqlite-schema.sql` 建表。

- 类型 shell · 58 行 · 1,621 字节 · blob `ac0d6d365a` · 解析：shell 分段 · 索引单元 11
- 被引用：[`README.md`](#f-8ec9a00bfd)
- 引用：[`deploy/ark-game.service`](#f-d0262d13f3)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-46c38e0c01"></a>L1–4 | 步骤 | `set -euo pipefail` | 脚本头部：`#!/usr/bin/env bash` 加两行注释，说明这是 SQLite 版部署的幂等引导脚本，要在目标服务器上以 root 运行，且仓库已解压到 `/opt/ark-game`。`set -euo pipefail` 让任一命令失败、引用未定义变量或管道中任一段失败时脚本立即中止。 |
| <a id="u-76c8b41e6d"></a>L6–9 | 步骤 | `APP_DIR=/opt/ark-game` | 定义脚本用到的四个常量：`APP_DIR=/opt/ark-game`、`ENV_FILE=/etc/ark-game.env`、`APP_USER=arkgame`、`DB_FILE=$APP_DIR/data/ark-game.sqlite`。这些路径和用户名与 `deploy/ark-game.service`、`deploy/ark-game.nginx.conf` 里写死的值一致，换安装目录要三个文件一起改。 |
| <a id="u-0f227aebdc"></a>L11–13 | 步骤 | `if ! id -u "$APP_USER" >/dev/null 2>&1; then` | 系统里没有 `arkgame` 用户时，用 `useradd --system` 创建它，家目录设为 `/opt/ark-game`，登录 shell 设为 `/usr/sbin/nologin`（不可登录）。用户已存在则跳过。 |
| <a id="u-8c05728c8e"></a>L15 | 步骤 | `install -d -m 0755 -o "$APP_USER" -g "$APP_USER" "$APP_DIR" "$APP_DIR…` | 用 `install -d -m 0755 -o arkgame -g arkgame` 创建 `/opt/ark-game` 和 `/opt/ark-game/data`，已存在时把属主和权限修正为该值。`data/` 是 SQLite 数据库文件所在目录，服务用户必须可写。 |
| <a id="u-9cf363da3b"></a>L17–32 | 步骤 | `if [ ! -f "$ENV_FILE" ]; then` | 仅当 `/etc/ark-game.env` 不存在时生成它：在 `umask 077` 的子 shell 里用 heredoc 写入 `ARK_HOST=127.0.0.1`、`ARK_PORT=3010`、`ARK_DB_PATH=/opt/ark-game/data/ark-game.sqlite`、`ARK_SESSION_DAYS=30`、`ARK_DAILY_RESET_HOUR=4`、`ARK_LOG_LEVEL=info`、`NODE_ENV=production`（与 `.env.example` 相同），再 `chown root:root` 并 `chmod 600`。已有文件不会被覆盖，重复运行不会冲掉手工改过的配置。 |
| <a id="u-bd62f2aa8a"></a>L34–38 | 步骤 | `if [ ! -f "$APP_DIR/public/_v024/minigames/pass/index.html" ]; then` | 前置检查：`/opt/ark-game/public/_v024/minigames/pass/index.html` 不存在时，向标准错误输出 `Missing public/_v024/minigames/pass/index.html; copy the full repository first.` 并以退出码 1 结束，防止只拷了部分仓库就继续部署。 |
| <a id="u-1372f1e4a6"></a>L40–43 | 步骤 | `cd "$APP_DIR"` | 切到 `/opt/ark-game`，当 `node_modules/fastify` 或 `node_modules/better-sqlite3` 任一目录缺失时执行 `npm ci --omit=dev --no-audit --no-fund`，按 `package-lock.json` 安装生产依赖。两个目录都在就跳过，所以更新了依赖版本后要先删掉 `node_modules` 才会重装。 |
| <a id="u-557122ca2b"></a>L45–46 | 步骤 | `chown -R "$APP_USER:$APP_USER" "$APP_DIR"` | 把 `/opt/ark-game` 整棵目录树递归 `chown` 给 `arkgame:arkgame`，再 `chmod -R u=rwX,go=rX`：属主可读写，其他人只读，目录和原本可执行的文件保留执行位。这样服务用户能写 `data/`，nginx 的工作进程也能读 `public/`。 |
| <a id="u-dc5b63e59f"></a>L48–49 | 步骤 | `install -m 0644 "$APP_DIR/deploy/ark-game.service" /etc/systemd/syste…` | 用 `install -m 0644` 把 `deploy/ark-game.service` 复制为 `/etc/systemd/system/ark-game.service`，把 `deploy/ark-game.nginx.conf` 复制为 `/etc/nginx/conf.d/ark-game.conf`。每次运行都会覆盖目标文件，直接在服务器上改过的这两个文件会被仓库版本替换。 |
| <a id="u-7810446827"></a>L51–55 | 步骤 | `nginx -t` | 先 `nginx -t` 校验 nginx 配置，失败时因 `set -e` 中止，后面的命令都不执行。通过后依次 `systemctl daemon-reload`、`systemctl enable ark-game.service`、`systemctl restart ark-game.service`、`systemctl reload nginx`，让新的单元文件和站点配置生效并（重新）启动 API 进程。 |
| <a id="u-8b9beeeba8"></a>L57–58 | 步骤 | `sleep 2` | 等待 2 秒后打印 `systemctl --no-pager --full status ark-game.service` 输出的前 12 行，供人工确认服务是否正常运行。由于开了 `pipefail`，服务不在运行状态时 `systemctl status` 返回非零，整个脚本会以失败退出。 |

### `package-lock.json` <a id="f-fa288d1472"></a>

> npm 自动生成的依赖锁文件（`lockfileVersion` 3，1080 行），把 `package.json` 的两个直接依赖连同全部传递依赖锁定到确定版本和完整性哈希，共 85 个包条目，全部来自 `registry.npmjs.org`。`deploy/bootstrap.sh` 的 `npm ci --omit=dev` 和 README 开发流程里的 `npm ci` 都严格按它安装；不应手工编辑，改依赖后由 npm 重新生成。

- 类型 json · 1,080 行 · 38,891 字节 · blob `7319d3e7c1` · 解析：JSON.parse + 结构推断 · 索引单元 120

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-65282e60de"></a>L1–1080 | 文件 | `(整个文件)` | npm 锁文件，`lockfileVersion` 为 3，根条目是 `ark-game-server@0.1.0`（Node `>=20 <24`），锁定两个直接依赖及其传递依赖共 85 个包，全部来自 `registry.npmjs.org`，没有 dev 或 optional 条目。当前解析出的版本是 `fastify` 5.12.10、`better-sqlite3` 11.10.0、`pino` 10.4.0 等；`better-sqlite3` 是唯一带安装脚本的包（原生模块，依赖 `bindings` 和 `prebuild-install`）。`deploy/bootstrap.sh` 的 `npm ci --omit=dev` 按它精确安装。 |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-11866578c3"></a>`$` | object | 1 | 5 个键 |  |
| <a id="u-4b49bf3baf"></a>`$.name` | string | 1 | `ark-game-server`×1 |  |
| <a id="u-d9df1d7d72"></a>`$.version` | string | 1 | `0.1.0`×1 |  |
| <a id="u-932a13e88e"></a>`$.lockfileVersion` | number | 1 | `3`×1 |  |
| <a id="u-2cb1cf406d"></a>`$.requires` | boolean | 1 | `true`×1 |  |
| <a id="u-42183c865c"></a>`$.packages` | object | 1 | 映射表，键例：`` `node_modules/@fastify/ajv-compiler` `node_modules/@fastify/deepmerge` |  |
| <a id="u-a04fc1e97c"></a>`$.packages.*` | object | 86 | 4–8 个键 |  |
| <a id="u-e729e506be"></a>`$.packages.*.name` | string | 1 | `ark-game-server`×1 |  |
| <a id="u-dce8f825c6"></a>`$.packages.*.version` | string | 86 | 例：`0.1.0` `4.0.9` `3.2.4`（不同值 >40） |  |
| <a id="u-64dc628295"></a>`$.packages.*.dependencies` | object | 37 | 1–15 个键 |  |
| <a id="u-b87a67cea2"></a>`$.packages.*.dependencies."better-sqlite3"` | string | 1 | `^11.10.0`×1 |  |
| <a id="u-06c429d8d7"></a>`$.packages.*.dependencies.fastify` | string | 1 | `^5.0.0`×1 |  |
| <a id="u-4efcf8fa88"></a>`$.packages.*.engines` | object | 26 | 1–2 个键 |  |
| <a id="u-a81450d174"></a>`$.packages.*.engines.node` | string | 26 | 例：`>=20 <24` `>=8.0.0` `>=22`（不同值 14） |  |
| <a id="u-de89422be4"></a>`$.packages.*.resolved` | string | 85 | 例：`https://registry.npmjs.org/@fastify/ajv-compiler/-/ajv-comp…` `https://registry.npmjs.org/@fastify/deepmerge/-/deepmerge-3…` `https://registry.npmjs.org/@fastify/error/-/error-4.3.0.tgz`（不同值 >40） |  |
| <a id="u-0d95f2b792"></a>`$.packages.*.integrity` | string | 85 | 例：`sha512-r7l+tGli5qCwRda9RUxpm97PweKFAQQtSNjqSPaArN6Jhz0iEm1K…` `sha512-kc8GQq5gX9RRhw0rov3DMrN8wS8yRlxJRdDzsYwwdBV/wazuVgc/…` `sha512-mtIdc4R7HnUMOuUDQgnJkEF+Omr2p3JrSSJ44+RME/eAQ5TqdDy5…`（不同值 >40） |  |
| <a id="u-1907cc2981"></a>`$.packages.*.funding` | array×23 object×5 | 28 | 长度 2–3（共 52 项）；1–2 个键 |  |
| <a id="u-bc7fe6794c"></a>`$.packages.*.funding[]` | object | 52 | 2 个键 |  |
| <a id="u-219cb1e813"></a>`$.packages.*.funding[].type` | string | 52 | `github`×23 `opencollective`×17 `patreon`×6 `consulting`×6 |  |
| <a id="u-2325765349"></a>`$.packages.*.funding[].url` | string | 52 | `https://github.com/sponsors/fastify`×17 `https://opencollective.com/fastify`×17 `https://github.com/sponsors/feross`×6 `https://www.patreon.com/feross`×6 `https://feross.org/support`×6 |  |
| <a id="u-38e13a11eb"></a>`$.packages.*.license` | string | 85 | `MIT`×68 `BSD-3-Clause`×5 `ISC`×8 `Apache-2.0`×2 `(MIT OR WTFPL)`×1 `(BSD-2-Clause OR MIT OR Apache-2.0)`×1 |  |
| <a id="u-6da76be790"></a>`$.packages.*.dependencies.ajv` | string | 3 | `^8.12.0`×2 `^8.0.0`×1 |  |
| <a id="u-29e911a875"></a>`$.packages.*.dependencies."ajv-formats"` | string | 2 | `^3.0.1`×2 |  |
| <a id="u-1619ec3e52"></a>`$.packages.*.dependencies."fast-uri"` | string | 3 | `^4.0.0`×2 `^3.0.1`×1 |  |
| <a id="u-d8a45ce378"></a>`$.packages.*.dependencies."fast-json-stringify"` | string | 2 | `^7.3.0`×1 `^7.0.0`×1 |  |
| <a id="u-6892178141"></a>`$.packages.*.dependencies.dequal` | string | 2 | `^2.0.3`×2 |  |
| <a id="u-3753b51a94"></a>`$.packages.*.dependencies."@fastify/forwarded"` | string | 1 | `^3.0.0`×1 |  |
| <a id="u-9a012bf1ad"></a>`$.packages.*.dependencies."ipaddr.js"` | string | 1 | `^2.1.0`×1 |  |
| <a id="u-8e9b0ddb62"></a>`$.packages.*.dependencies."fast-deep-equal"` | string | 2 | `^3.1.3`×2 |  |
| <a id="u-223241a1e8"></a>`$.packages.*.dependencies."json-schema-traverse"` | string | 1 | `^1.0.0`×1 |  |
| <a id="u-b49dd33749"></a>`$.packages.*.dependencies."require-from-string"` | string | 1 | `^2.0.2`×1 |  |
| <a id="u-c3ff9836ab"></a>`$.packages.*.funding.type` | string | 2 | `github`×1 `opencollective`×1 |  |
| <a id="u-2af3895e8f"></a>`$.packages.*.funding.url` | string | 5 | `https://github.com/sponsors/epoberezkin`×1 `https://opencollective.com/express`×1 `https://github.com/sponsors/sindresorhus`×2 `https://github.com/sponsors/ljharb`×1 |  |
| <a id="u-df18088884"></a>`$.packages.*.peerDependencies` | object | 1 | 1 个键 |  |
| <a id="u-83d9e737d2"></a>`$.packages.*.peerDependencies.ajv` | string | 1 | `^8.0.0`×1 |  |
| <a id="u-0606f77ed1"></a>`$.packages.*.peerDependenciesMeta` | object | 1 | 1 个键 |  |
| <a id="u-2badbc754a"></a>`$.packages.*.peerDependenciesMeta.ajv` | object | 1 | 1 个键 |  |
| <a id="u-2ebc279e3d"></a>`$.packages.*.peerDependenciesMeta.ajv.optional` | boolean | 1 | `true`×1 |  |
| <a id="u-fcaffc1cc9"></a>`$.packages.*.dependencies."@fastify/error"` | string | 2 | `^4.0.0`×2 |  |
| <a id="u-fdbb0b6e6e"></a>`$.packages.*.dependencies.fastq` | string | 1 | `^1.17.1`×1 |  |
| <a id="u-5be5cbc598"></a>`$.packages.*.hasInstallScript` | boolean | 1 | `true`×1 |  |
| <a id="u-78417e7ef7"></a>`$.packages.*.dependencies.bindings` | string | 1 | `^1.5.0`×1 |  |
| <a id="u-582968e7c4"></a>`$.packages.*.dependencies."prebuild-install"` | string | 1 | `^7.1.1`×1 |  |
| <a id="u-5ea200ce46"></a>`$.packages.*.dependencies."file-uri-to-path"` | string | 1 | `1.0.0`×1 |  |
| <a id="u-b3ffc67aa3"></a>`$.packages.*.dependencies.buffer` | string | 1 | `^5.5.0`×1 |  |
| <a id="u-d02fccec64"></a>`$.packages.*.dependencies.inherits` | string | 3 | `^2.0.4`×1 `^2.0.3`×2 |  |
| <a id="u-c26798dec4"></a>`$.packages.*.dependencies."readable-stream"` | string | 2 | `^3.4.0`×1 `^3.1.1`×1 |  |
| <a id="u-f3a1138ae0"></a>`$.packages.*.dependencies."base64-js"` | string | 1 | `^1.3.1`×1 |  |
| <a id="u-9997a86cf3"></a>`$.packages.*.dependencies.ieee754` | string | 1 | `^1.1.13`×1 |  |
| <a id="u-c57fcf5c6c"></a>`$.packages.*.dependencies."mimic-response"` | string | 1 | `^3.1.0`×1 |  |
| <a id="u-ecfdc3cc08"></a>`$.packages.*.dependencies.once` | string | 3 | `^1.4.0`×1 `^1.3.1`×2 |  |
| <a id="u-fa40cd8aef"></a>`$.packages.*.dependencies."@fastify/merge-json-schemas"` | string | 1 | `^0.2.0`×1 |  |
| <a id="u-0d9f698717"></a>`$.packages.*.dependencies."json-schema-ref-resolver"` | string | 1 | `^3.0.0`×1 |  |
| <a id="u-3a346c6908"></a>`$.packages.*.dependencies.rfdc` | string | 2 | `^1.2.0`×1 `^1.3.1`×1 |  |
| <a id="u-8a1aa7c08c"></a>`$.packages.*.dependencies."fast-decode-uri-component"` | string | 1 | `^1.0.1`×1 |  |
| <a id="u-ff69f49752"></a>`$.packages.*.dependencies."@fastify/ajv-compiler"` | string | 1 | `^4.0.5`×1 |  |
| <a id="u-806326c3e6"></a>`$.packages.*.dependencies."@fastify/fast-json-stringify-compiler"` | string | 1 | `^5.0.0`×1 |  |
| <a id="u-1552cc0f1a"></a>`$.packages.*.dependencies."@fastify/proxy-addr"` | string | 1 | `^5.0.0`×1 |  |
| <a id="u-df79319265"></a>`$.packages.*.dependencies."abstract-logging"` | string | 1 | `^2.0.1`×1 |  |
| <a id="u-1d8c33d015"></a>`$.packages.*.dependencies.avvio` | string | 1 | `^9.0.0`×1 |  |
| <a id="u-56f83f7e60"></a>`$.packages.*.dependencies."find-my-way"` | string | 1 | `^9.10.0`×1 |  |
| <a id="u-0e4b08777b"></a>`$.packages.*.dependencies."light-my-request"` | string | 1 | `^6.0.0`×1 |  |
| <a id="u-a86942edeb"></a>`$.packages.*.dependencies.pino` | string | 1 | `^9.14.0 \|\| ^10.1.0`×1 |  |
| <a id="u-5208dbaf04"></a>`$.packages.*.dependencies."process-warning"` | string | 3 | `^5.1.0`×1 `^5.0.0`×2 |  |
| <a id="u-8e6ed53943"></a>`$.packages.*.dependencies."secure-json-parse"` | string | 1 | `^4.0.0`×1 |  |
| <a id="u-111226e99b"></a>`$.packages.*.dependencies.semver` | string | 2 | `^7.6.0`×1 `^7.3.5`×1 |  |
| <a id="u-0530b59b27"></a>`$.packages.*.dependencies."toad-cache"` | string | 1 | `^3.7.0`×1 |  |
| <a id="u-4053efa668"></a>`$.packages.*.dependencies.reusify` | string | 1 | `^1.0.4`×1 |  |
| <a id="u-e7af7eb7ef"></a>`$.packages.*.dependencies."fast-querystring"` | string | 1 | `^1.0.0`×1 |  |
| <a id="u-273c7e1409"></a>`$.packages.*.dependencies."safe-regex2"` | string | 1 | `^5.0.0`×1 |  |
| <a id="u-8bf44af91c"></a>`$.packages.*.dependencies."@fastify/deepmerge"` | string | 1 | `^3.1.0`×1 |  |
| <a id="u-354b493fed"></a>`$.packages.*.dependencies.cookie` | string | 1 | `^2.0.0`×1 |  |
| <a id="u-86354d2840"></a>`$.packages.*.dependencies."set-cookie-parser"` | string | 1 | `^4.0.0`×1 |  |
| <a id="u-62947e7de9"></a>`$.packages.*.dependencies.wrappy` | string | 1 | `1`×1 |  |
| <a id="u-cac44abb85"></a>`$.packages.*.dependencies."@pinojs/redact"` | string | 1 | `^0.4.0`×1 |  |
| <a id="u-f0fb91bdff"></a>`$.packages.*.dependencies."atomic-sleep"` | string | 2 | `^1.0.0`×2 |  |
| <a id="u-499a4dd1d2"></a>`$.packages.*.dependencies."on-exit-leak-free"` | string | 1 | `^2.1.0`×1 |  |
| <a id="u-b41db55bc3"></a>`$.packages.*.dependencies."pino-abstract-transport"` | string | 1 | `^3.0.0`×1 |  |
| <a id="u-975da6f17a"></a>`$.packages.*.dependencies."pino-std-serializers"` | string | 1 | `^7.0.0`×1 |  |
| <a id="u-85c63afbb6"></a>`$.packages.*.dependencies."quick-format-unescaped"` | string | 1 | `^4.0.3`×1 |  |
| <a id="u-8e91832b78"></a>`$.packages.*.dependencies."real-require"` | string | 2 | `^1.0.0`×2 |  |
| <a id="u-704a88b356"></a>`$.packages.*.dependencies."safe-stable-stringify"` | string | 1 | `^2.3.1`×1 |  |
| <a id="u-4a909cc488"></a>`$.packages.*.dependencies."sonic-boom"` | string | 1 | `^4.0.1`×1 |  |
| <a id="u-b386a72ae1"></a>`$.packages.*.dependencies."thread-stream"` | string | 1 | `^4.0.0`×1 |  |
| <a id="u-43dde03252"></a>`$.packages.*.bin` | object | 5 | 1 个键 |  |
| <a id="u-c1c73c3478"></a>`$.packages.*.bin.pino` | string | 1 | `bin.js`×1 |  |
| <a id="u-5c29edb633"></a>`$.packages.*.dependencies.split2` | string | 1 | `^4.0.0`×1 |  |
| <a id="u-e2439cfd04"></a>`$.packages.*.deprecated` | string | 1 | `No longer maintained. Please contact the author of the rele…`×1 |  |
| <a id="u-055e2989d6"></a>`$.packages.*.dependencies."detect-libc"` | string | 1 | `^2.0.0`×1 |  |
| <a id="u-7b9be90d13"></a>`$.packages.*.dependencies."expand-template"` | string | 1 | `^2.0.3`×1 |  |
| <a id="u-ddb02d198a"></a>`$.packages.*.dependencies."github-from-package"` | string | 1 | `0.0.0`×1 |  |
| <a id="u-262e8229bb"></a>`$.packages.*.dependencies.minimist` | string | 2 | `^1.2.3`×1 `^1.2.0`×1 |  |
| <a id="u-8f09bdca60"></a>`$.packages.*.dependencies."mkdirp-classic"` | string | 2 | `^0.5.3`×1 `^0.5.2`×1 |  |
| <a id="u-642609d3ec"></a>`$.packages.*.dependencies."napi-build-utils"` | string | 1 | `^2.0.0`×1 |  |
| <a id="u-13d55830e0"></a>`$.packages.*.dependencies."node-abi"` | string | 1 | `^3.3.0`×1 |  |
| <a id="u-4894a34324"></a>`$.packages.*.dependencies.pump` | string | 2 | `^3.0.0`×2 |  |
| <a id="u-d1b20c355b"></a>`$.packages.*.dependencies.rc` | string | 1 | `^1.2.7`×1 |  |
| <a id="u-5453127f41"></a>`$.packages.*.dependencies."simple-get"` | string | 1 | `^4.0.0`×1 |  |
| <a id="u-b5a5888c59"></a>`$.packages.*.dependencies."tar-fs"` | string | 1 | `^2.0.0`×1 |  |
| <a id="u-bd4c962305"></a>`$.packages.*.dependencies."tunnel-agent"` | string | 1 | `^0.6.0`×1 |  |
| <a id="u-c1457fda15"></a>`$.packages.*.bin."prebuild-install"` | string | 1 | `bin.js`×1 |  |
| <a id="u-ee74768dec"></a>`$.packages.*.dependencies."end-of-stream"` | string | 2 | `^1.1.0`×1 `^1.4.1`×1 |  |
| <a id="u-dd04bc11d6"></a>`$.packages.*.dependencies."deep-extend"` | string | 1 | `^0.6.0`×1 |  |
| <a id="u-c4e869c0ea"></a>`$.packages.*.dependencies.ini` | string | 1 | `~1.3.0`×1 |  |
| <a id="u-db75f7c34e"></a>`$.packages.*.dependencies."strip-json-comments"` | string | 1 | `~2.0.1`×1 |  |
| <a id="u-3a8139c95c"></a>`$.packages.*.bin.rc` | string | 1 | `cli.js`×1 |  |
| <a id="u-ceff81dbc9"></a>`$.packages.*.dependencies.string_decoder` | string | 1 | `^1.1.1`×1 |  |
| <a id="u-2969c8a304"></a>`$.packages.*.dependencies."util-deprecate"` | string | 1 | `^1.0.1`×1 |  |
| <a id="u-13ba73c586"></a>`$.packages.*.engines.iojs` | string | 1 | `>=1.0.0`×1 |  |
| <a id="u-546eb0bd52"></a>`$.packages.*.dependencies.ret` | string | 1 | `~0.5.0`×1 |  |
| <a id="u-d5ca191a54"></a>`$.packages.*.bin."safe-regex2"` | string | 1 | `bin/safe-regex2.js`×1 |  |
| <a id="u-f29570f541"></a>`$.packages.*.bin.semver` | string | 1 | `bin/semver.js`×1 |  |
| <a id="u-d3cb309d31"></a>`$.packages.*.dependencies."decompress-response"` | string | 1 | `^6.0.0`×1 |  |
| <a id="u-fc6a7b4419"></a>`$.packages.*.dependencies."simple-concat"` | string | 1 | `^1.0.0`×1 |  |
| <a id="u-5fafe27b30"></a>`$.packages.*.dependencies."safe-buffer"` | string | 2 | `~5.2.0`×1 `^5.0.1`×1 |  |
| <a id="u-ddace1cc0c"></a>`$.packages.*.dependencies.chownr` | string | 1 | `^1.1.1`×1 |  |
| <a id="u-42ec3ef406"></a>`$.packages.*.dependencies."tar-stream"` | string | 1 | `^2.1.4`×1 |  |
| <a id="u-4bbc3ee4cc"></a>`$.packages.*.dependencies.bl` | string | 1 | `^4.0.3`×1 |  |
| <a id="u-f49eca5c55"></a>`$.packages.*.dependencies."fs-constants"` | string | 1 | `^1.0.0`×1 |  |

### `package.json` <a id="f-7030d0b2f7"></a>

> 服务端的 npm 清单：包名 `ark-game-server`、版本 `0.1.0`、`private`、ES Module（`type` 为 `module`）、要求 Node `>=20 <24`。有四个脚本 `start`（`node app/server.js`）、`dev`（`node app/dev.js`，本地预览）、`admin`（`node app/admin.js`）和 `test`（Node 自带测试运行器执行 `test/`），运行时依赖只有 `fastify` 与 `better-sqlite3`。没有 devDependencies，也没有构建脚本；前端是原生 JS 无打包步骤，`design/card3d-all/` 的渲染脚本用到的 Playwright 不在这里声明。

- 类型 json · 19 行 · 380 字节 · blob `d60c56ff1c` · 解析：JSON.parse + 结构推断 · 索引单元 16
- 引用：[`app/admin.js`](02-backend.md#f-fefad14ecf)、[`app/dev.js`](02-backend.md#f-533c6ec596)、[`app/server.js`](02-backend.md#f-75230ab44c)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-75d690b3a1"></a>L1–19 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-ee161169d9"></a>`$` | object | 1 | 7 个键 | 清单的根对象，包含 `name`、`version`、`private`、`type`、`engines`、`scripts`、`dependencies` 七个键。没有 `devDependencies`、`main`、`bin`，也没有测试或构建相关配置。 |
| <a id="u-749f3a95c1"></a>`$.name` | string | 1 | `ark-game-server`×1 | npm 包名 `ark-game-server`。因为 `private` 为 `true` 不会发布，只起标识作用，同名也出现在 `package-lock.json` 的根条目里。 |
| <a id="u-ab05efe636"></a>`$.version` | string | 1 | `0.1.0`×1 | 包版本号 `0.1.0`。`app/`、`public/`、`deploy/` 里没有任何代码读取 `package.json` 或这个版本号，前端的缓存版本用的是另一套 `?v=<版本>` 形式的查询串。 |
| <a id="u-af4a21f1d3"></a>`$.private` | boolean | 1 | `true`×1 | 标记为私有包（`true`），npm 会拒绝 `npm publish`，防止把这个服务端项目误发布到 registry。 |
| <a id="u-110280978f"></a>`$.type` | string | 1 | `module`×1 | 取值 `module`，让该 `package.json` 管辖范围内的 `.js` 文件都按 ES Module 解析。`app/*.js` 因此可以直接写 `import`/`export`，`app/server.js` 还用了顶层 `await`；想写 CommonJS 就得改用 `.cjs` 扩展名。 |
| <a id="u-299286403b"></a>`$.engines` | object | 1 | 1 个键 | 运行环境约束对象，只有 `node` 一项。 |
| <a id="u-722f264f67"></a>`$.engines.node` | string | 1 | `>=20 <24`×1 | 要求 Node.js 20 到 23：锁定的 `better-sqlite3` 只给 20、22、23 提供编译好的文件，更新的版本要自己编译或装不上。npm 默认只在不满足时给出警告而不阻止安装，`deploy/bootstrap.sh` 也不检查 Node 版本，`deploy/ark-game.service` 直接调用 `/usr/bin/node`。 |
| <a id="u-4cd5d9c849"></a>`$.scripts` | object | 1 | 4 个键 | npm 脚本表，只有 `start` 和 `admin` 两项，没有 build、test、lint 之类的脚本。 |
| <a id="u-d332172001"></a>`$.scripts.start` | string | 1 | `node app/server.js`×1 | `npm start` 执行 `node app/server.js`，启动 Fastify API 进程（默认监听 `127.0.0.1:3010`）。生产环境不经过 npm，由 `deploy/ark-game.service` 的 `ExecStart` 直接运行 `/usr/bin/node /opt/ark-game/app/server.js`。 |
| <a id="u-68ae96c933"></a>`$.scripts.dev` | string | 1 | `node app/dev.js`×1 | `npm run dev` 执行 `node app/dev.js`，在本机同时启动服务端和网页，只用于开发。 |
| <a id="u-5a8238f47e"></a>`$.scripts.admin` | string | 1 | `node app/admin.js`×1 | `npm run admin -- <子命令> [邮箱]` 执行 `node app/admin.js`，即运维命令行，子命令有 `issue-recovery-code`、`revoke-sessions`、`revoke-recovery-codes`、`list-accounts`。它直接读写 `ARK_DB_PATH` 指向的 SQLite 库，README 的「管理命令」一节要求先 `set -a; . /etc/ark-game.env; set +a` 再运行，以保证操作的是线上数据库。 |
| <a id="u-1bbb9c6250"></a>`$.scripts.test` | string | 1 | `node --test test/*.test.mjs`×1 | `npm test`：用 Node 自带的测试运行器执行 `test/` 下的 `*.test.mjs`。 |
| <a id="u-54f497ed0a"></a>`$.dependencies` | object | 1 | 2 个键 | 运行时依赖表，只有 `better-sqlite3` 和 `fastify` 两个包。`deploy/bootstrap.sh` 正是用 `node_modules/` 下这两个目录是否存在来判断要不要执行 `npm ci`。 |
| <a id="u-071111b150"></a>`$.dependencies."better-sqlite3"` | string | 1 | `^11.10.0`×1 | 同步式 SQLite 驱动（原生模块），版本范围 `^11.10.0`，锁文件解析为 11.10.0。只有 `app/db.js` 导入它（`import Database from 'better-sqlite3'`），用来打开 `config.sqlitePath`，设置 WAL、外键和 `busy_timeout`，并执行 `sql/sqlite-schema.sql`。安装时要能拿到对应平台的预编译二进制，否则需要本机编译工具链。 |
| <a id="u-7e42732c53"></a>`$.dependencies.fastify` | string | 1 | `^5.0.0`×1 | HTTP 框架 Fastify，版本范围 `^5.0.0`，锁文件解析为 5.12.10。只有 `app/server.js` 导入它，用来创建应用实例、注册 `/healthz` 和全部 `/api/*` 路由、自定义 JSON 解析器、`onSend` 钩子以及 404/错误处理器。 |

### `test/account.test.mjs` <a id="f-1c8d3be68c"></a>

> 账号测试：用临时数据库核对绑定和重开存档不会多出缘元、签到低保不能靠换存档重复领，以及昵称头像的校验、6 星的张数与概率、款式概率、磨损分布、特殊款式不自动售卖，以及钢印号的分布、不重复、特殊号、旧号迁移和手动发卡；`npm test` 运行。

- 类型 js · 249 行 · 15,116 字节 · blob `17e5e5defe` · 解析：acorn (module) · 索引单元 92
- 被引用：[`README.md`](#f-8ec9a00bfd)
- 引用：[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/market.js`](02-backend.md#f-e2b32bc91f)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`app/welfare.js`](02-backend.md#f-3d3e3342a2)、[`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563)、[`test/seeded.mjs`](#f-c3eaed9d23)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b9379b3b26"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-124f8f5886"></a>L5 | `node:fs` | `fs` | 外部模块 |
| <a id="u-cc23dca6e6"></a>L6 | `node:os` | `os` | 外部模块 |
| <a id="u-b74c391c2f"></a>L7 | `node:path` | `path` | 外部模块 |
| <a id="u-a072a3a6e8"></a>L8 | `node:test` | `after, test` | 外部模块 |
| <a id="u-2c04e02820"></a>L9 | `better-sqlite3` | `Database` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-27f79cbbce"></a>L11 | const | `dir` | 本次测试用的临时目录，结束时删除。 |  |
| <a id="u-8261bcf74f"></a>L12 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-b006953c86"></a>L13 | 语句 | `process.env.ARK_FX_ENABLED =` | 测试时关闭汇率请求，不访问外网。 |  |
| <a id="u-73aaa6c5ec"></a>L15 | const | `{ createGuest, deleteGuestAccount, registerAccount, requestDeviceHash }` | 动态导入的账号函数：游客进入、注销、绑定和设备哈希。 |  |
| <a id="u-d537f6c33b"></a>L16 | const | `{ closeDb, one, query }` | 动态导入数据库的 `closeDb`、`one`、`query`。 |  |
| <a id="u-32c4574076"></a>L17 | const | `{ SERIAL_LOW, TIERS, getCard, getPoolKeys, lowSerialOdds }` | 从 `app/catalog.js` 动态导入星级列表、查卡、取卡池的函数，以及钢印小号的界线和概率。 |  |
| <a id="u-9f51a4d78b"></a>L18 | const | `{ buildPool, draw, givePass, keepSerial, rollFinish, rollSerial, rollWear, setA…` | 从 `app/draw.js` 动态导入抽卡、手动发卡、自动售卖设置、卡池概率，以及款式、钢印号和磨损的随机函数。 |  |
| <a id="u-2bf50099d7"></a>L19 | const | `{ stopMarket }` | 动态导入的股市停止函数，收尾时调用。 |  |
| <a id="u-1eeece9d28"></a>L20 | const | `{ clearProfile, ownerLabel, saveProfile, sendAvatar }` | 动态导入的昵称头像函数。 |  |
| <a id="u-c48e0bb5d7"></a>L21 | const | `{ claimCheckin, claimRelief, welfareStatus }` | 动态导入的签到、低保函数。 |  |
| <a id="u-a61edc475d"></a>L22 | const | `{ seeded }` | 动态导入的可复现随机源。 |  |
| <a id="u-b695439aac"></a>L24–28 | 语句 | `after(fn)` | 全部测试结束后停掉股市、关数据库并删除临时目录。 |  |
| <a id="u-d841c362fc"></a>L24–28 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2fc43563ed"></a>L30 | 函数 | `request(device)` | 造一个带设备头的假请求，参数是重复 32 次的一个十六进制字符。 | ← [`enter`](#u-a94b66de94) |
| <a id="u-a94b66de94"></a>L31–35 | 函数 | `async enter(device)` | 用指定设备以游客身份进入，返回进入结果、请求和带设备号的会话。 | → [`request`](#u-2fc43563ed)<br>← [`test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')`](#u-ef025b8648) [`test('新存档隔天照常签到')`](#u-b55a463ab5) [`test('昵称：清理隐藏字符，限制长度，清空后恢复编号')`](#u-2bcc6deb03) [`test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删')`](#u-d7327ff802) [`test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖')`](#u-dd7125b3d0) [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')`](#u-d78fc3c436) …+1 |
| <a id="u-5e081a4dd1"></a>L36 | 函数 | `async stateOf(id)` | 读出并解析某玩家存库的 `state_json`。 | ← [`test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')`](#u-ef025b8648) [`test('昵称：清理隐藏字符，限制长度，清空后恢复编号')`](#u-2bcc6deb03) |
| <a id="u-9361e6517b"></a>L37 | 函数 | `setBalance(id, balance)` | 直接改库里某玩家的余额。 | ← [`test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')`](#u-ef025b8648) [`test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖')`](#u-dd7125b3d0) [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')`](#u-d78fc3c436) |
| <a id="u-b400d002e7"></a>L40–46 | 函数 | `jpeg(width, height = width)` | 造一段只有尺寸信息的最小 JPEG，返回 Base64。 | ← [`test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删')`](#u-d7327ff802) |
| <a id="u-ef025b8648"></a>L48–69 | 语句 | `test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')` | 绑定后余额不变；之后同一台设备反复开新存档都是 0 缘元，也不能再签到和领低保；换一台设备照常发新手缘元。 | → [`enter`](#u-a94b66de94) [`stateOf`](#u-5e081a4dd1) [`setBalance`](#u-9361e6517b) |
| <a id="u-19fed4bd88"></a>L48–69 | 回调 | ↳ `async test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b55a463ab5"></a>L71–80 | 语句 | `test('新存档隔天照常签到')` | 注销后新开的存档当天算签过到，第二天可以照常签到。 | → [`enter`](#u-a94b66de94) |
| <a id="u-2f88534fb7"></a>L71–80 | 回调 | ↳ `async test('新存档隔天照常签到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2bcc6deb03"></a>L82–92 | 语句 | `test('昵称：清理隐藏字符，限制长度，清空后恢复编号')` | 昵称会去掉隐藏字符和多余空白，过长、格式不对、组合符号过多会被拒绝，清空后恢复编号，且不影响余额。 | → [`enter`](#u-a94b66de94) [`stateOf`](#u-5e081a4dd1) |
| <a id="u-63ff3dbb67"></a>L82–92 | 回调 | ↳ `async test('昵称：清理隐藏字符，限制长度，清空后恢复编号') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d7327ff802"></a>L94–110 | 语句 | `test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删')` | 非 JPEG、非正方形、过大和残缺的图片都被拒绝；换头像后旧编号失效；清除资料和删除存档后图片取不到。 | → [`enter`](#u-a94b66de94) [`jpeg`](#u-b400d002e7) |
| <a id="u-cd41059dbf"></a>L94–110 | 回调 | ↳ `async test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f21d623ef0"></a>L96 | 函数 | 　↳ `reply.header()` | 假的响应对象方法，返回自身以便连写。 |  |
| <a id="u-de42d14baf"></a>L96 | 函数 | 　↳ `reply.type()` | 假的响应对象方法，返回自身以便连写。 |  |
| <a id="u-21f39cb87d"></a>L96 | 函数 | 　↳ `reply.send(data)` | 假的响应对象方法，直接返回图片数据供断言。 |  |
| <a id="u-153c6b6bf3"></a>L112–120 | 语句 | `test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围')` | 各抽两万次素面磨损，核对单抽平均约 0.645、十连约 0.435，并且两种都出得到极新和极旧的。 | → [`sample`](#u-4129677565) [`mean`](#u-b2758f45dd) |
| <a id="u-9224bab144"></a>L112–120 | 回调 | ↳ `test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4129677565"></a>L114 | 函数 | 　↳ `sample(count)` | 按给定张数抽两万个素面磨损值。 | ← [`test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围')`](#u-153c6b6bf3) |
| <a id="u-f3dfa22e94"></a>L114 | 回调 | 　　↳ `Array.from({ length: 20000 }) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b2758f45dd"></a>L115 | 函数 | 　↳ `mean(list)` | 求一组数的平均值，用来核对磨损的分布。 | ← [`test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围')`](#u-153c6b6bf3) |
| <a id="u-992d678ea4"></a>L115 | 回调 | 　　↳ `list.reduce(fn) callback(sum, value)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a4da98157f"></a>L119 | 回调 | 　↳ `list.some(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-68376361c4"></a>L119 | 回调 | 　↳ `list.some(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-d91e8859e4"></a>L119 | 回调 | 　↳ `list.every(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-5afa91c1f6"></a>L122–134 | 语句 | `test('六星：每张五星卡都有红色和白色棱彩两张六星卡，素材齐全，概率从二星里扣')` | 核对 6 星卡：混盒里每张五星卡都恰好对应红色和白色棱彩两张，`prism` 标记正确，`face`、`art` 都有值，全部卡面互不重复，早先的 6 星卡编号没变；6 星的概率从二星里扣，混盒和每一期的各档概率都符合预期。 | → [`near`](#u-3e8e66dc88) |
| <a id="u-562c7c605b"></a>L122–134 | 回调 | ↳ `test('六星：每张五星卡都有红色和白色棱彩两张六星卡，素材齐全，概率从二星里扣') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8c5e064cb8"></a>L124 | 回调 | 　↳ `all.filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-5bd69f4094"></a>L125 | 回调 | 　↳ `all.filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-e5d42b1125"></a>L127 | 回调 | 　↳ `five.flatMap(fn) callback(key)` | （内联小回调） |  |
| <a id="u-0f5eb26750"></a>L128 | 回调 | 　↳ `six.every(fn) callback(key)` | （内联小回调） |  |
| <a id="u-c9c7a5a25b"></a>L129 | 回调 | 　↳ `all.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-3e8e66dc88"></a>L131 | 函数 | 　↳ `near(series, expected)` | 断言某个卡池各档的概率和预期一致。 | ← [`test('六星：每张五星卡都有红色和白色棱彩两张六星卡，素材齐全，概率从二星里扣')`](#u-5afa91c1f6) |
| <a id="u-b830c40a93"></a>L131 | 回调 | 　　↳ `buildPool({}, series).weights.forEach(fn) callback(weight, tier)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7d0f9b0912"></a>L133 | 回调 | 　↳ `all.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-b9a234bd55"></a>L136–148 | 语句 | `test('特殊款式：约一成概率，四种均等，磨损偏低且不超过 50%')` | 用固定随机数抽四万次款式，核对素面约九成、四种特殊款式各约 2.5%，并检查分界处的取值；再核对单抽和百连的特殊款式磨损都不超过 0.5、平均约 0.2。 | → [`share`](#u-43306b1477) |
| <a id="u-7ec556e876"></a>L136–148 | 回调 | ↳ `test('特殊款式：约一成概率，四种均等，磨损偏低且不超过 50%') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-199ac87a02"></a>L138 | 回调 | 　↳ `Array.from({ length: 40000 }) callback()` | （内联小回调） |  |
| <a id="u-43306b1477"></a>L139 | 函数 | 　↳ `share(finish)` | 某个款式在样本里占的比例。 | ← [`test('特殊款式：约一成概率，四种均等，磨损偏低且不超过 50%')`](#u-b9a234bd55) |
| <a id="u-b39310e3f5"></a>L139 | 回调 | 　　↳ `styles.filter(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7d9b139c40"></a>L142 | 回调 | 　↳ `[0, 0.0999999, 0.1, 0.999999].every(fn) callback(unit, index)` | （内联小回调） |  |
| <a id="u-b4ed2bf093"></a>L144 | 回调 | 　↳ `Array.from({ length: 20000 }) callback()` | （内联小回调） |  |
| <a id="u-135810bbd6"></a>L145 | 回调 | 　↳ `wears.every(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-8ae04a3561"></a>L145 | 回调 | 　↳ `wears.some(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-e3067f6120"></a>L146 | 回调 | 　↳ `wears.reduce(fn) callback(sum, wear)` | （内联小回调） |  |
| <a id="u-dd7125b3d0"></a>L150–165 | 语句 | `test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖')` | 真实抽 1000 张并打开全部品质的自动售卖：每张都记有 0–4 的款式，素面全部卖掉，特殊款式全部留下、受保护且磨损不超过 0.5，数量在合理范围内。 | → [`enter`](#u-a94b66de94) [`setBalance`](#u-9361e6517b) |
| <a id="u-04ddea740b"></a>L150–165 | 回调 | ↳ `async test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a2bf536dbe"></a>L154 | 回调 | 　↳ `TIERS.map(fn) callback(tier)` | （内联小回调） |  |
| <a id="u-b84293ac67"></a>L157 | 回调 | 　↳ `results.filter(fn) callback({ drawn })` | （内联小回调） |  |
| <a id="u-392db16ffb"></a>L164 | 回调 | 　↳ `state.instances.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-843da4b2ee"></a>L167–188 | 语句 | `test('钢印号：越小越难出，小号只给特殊款式，两端都抽得到')` | 核对 `rollSerial`：两端能取到 0 和 9999，素面从 100 起，小号份额的分界正确；再按一成特殊款式均匀取样二十万次，和 1.25 次方曲线误差在 2% 内，并且每一百个号的概率逐段变大。 | → [`below`](#u-8d46994252) |
| <a id="u-d2e9b08e0a"></a>L167–188 | 回调 | ↳ `test('钢印号：越小越难出，小号只给特殊款式，两端都抽得到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8d46994252"></a>L184 | 函数 | 　↳ `below(n)` | 小于 n 的钢印号的概率之和。 | ← [`test('钢印号：越小越难出，小号只给特殊款式，两端都抽得到')`](#u-843da4b2ee) |
| <a id="u-977579cc9d"></a>L184 | 回调 | 　　↳ `chance.slice(0, n).reduce(fn) callback(sum, value)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-546330b42f"></a>L186 | 回调 | 　↳ `Array.from({ length: 100 }) callback(_, index)` | （内联小回调） |  |
| <a id="u-8e49a62cbc"></a>L187 | 回调 | 　↳ `blocks.every(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-d78fc3c436"></a>L190–211 | 语句 | `test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')` | 把某期每款卡的 100–8999 都标成已发，再抽 8000 张：同款没有重复，每张都记进 `pass_stamps`，标过的号和 0 都没出现，小号都是受保护的特殊款式，四位数快发完后出现五位数。 | → [`enter`](#u-a94b66de94) [`setBalance`](#u-9361e6517b) |
| <a id="u-c75af3f481"></a>L190–211 | 回调 | ↳ `async test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7907b1a9c0"></a>L203 | 回调 | 　↳ `results.map(fn) callback(result)` | （内联小回调） |  |
| <a id="u-71362ad50c"></a>L205 | 回调 | 　↳ `drawn.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-33d6a9c6e4"></a>L207 | 回调 | 　↳ `drawn.every(fn) callback({ serial_number: serial })` | （内联小回调） |  |
| <a id="u-66e8eda982"></a>L208 | 回调 | 　↳ `drawn.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-57b4faedbe"></a>L209 | 回调 | 　↳ `low.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-5007a4b979"></a>L210 | 回调 | 　↳ `drawn.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-6e8474089f"></a>L213–217 | 语句 | `test('钢印号：0 不会抽到，有特殊含义的号十次只留一次')` | 核对 `keepSerial`：0 一律不要，520、1314、叠号和顺子按 0.1 的界线留下，普通号和五位数都要。 |  |
| <a id="u-bd8652df41"></a>L213–217 | 回调 | ↳ `test('钢印号：0 不会抽到，有特殊含义的号十次只留一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-20fb122cf4"></a>L214 | 回调 | 　↳ `[0, 0.05, 0.99].some(fn) callback(unit)` | （内联小回调） |  |
| <a id="u-17c3b0e6f5"></a>L219–234 | 语句 | `test('手动发卡：可以发 0000，同一款的同一个号只能发一次')` | 核对 `givePass`：能发 0000，不改缘元和抽数，图鉴和持有数跟着更新；同款同号再发、款式不对、卡号不对、玩家不存在都报错，失败的不占号。 | → [`enter`](#u-a94b66de94) |
| <a id="u-e06dd8f8e9"></a>L219–234 | 回调 | ↳ `async test('手动发卡：可以发 0000，同一款的同一个号只能发一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fd3209b30f"></a>L236–249 | 语句 | `test('钢印号：改成随机之前按顺序发的号只搬一次')` | 用带旧 `pass_serials` 的临时库执行表结构脚本：旧号 1 到 `last_serial` 搬进 `pass_stamps`，再执行一次不会重复搬。 | → [`stamps`](#u-338f4ec1a6) |
| <a id="u-ccf19d907d"></a>L236–249 | 回调 | ↳ `test('钢印号：改成随机之前按顺序发的号只搬一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-338f4ec1a6"></a>L243 | 函数 | 　↳ `stamps()` | 列出临时库里 `pass_stamps` 的全部记录，写成「卡面键#号」。 | ← [`test('钢印号：改成随机之前按顺序发的号只搬一次')`](#u-fd3209b30f) |
| <a id="u-a63933bb31"></a>L243 | 回调 | 　　↳ `db.prepare("SELECT card_key \|\| '#' \|\| serial AS s FROM pass…(row)` | （与所在语句同范围，说明见其上级） |  |

### `test/dev.test.mjs` <a id="f-74e3acff70"></a>

> 本地预览 `app/dev.js` 的测试：用临时数据库和空闲端口真正启动一次，核对页面、图片、接口转发、登录状态和越界路径；`npm test` 运行。

- 类型 js · 79 行 · 3,510 字节 · blob `9c37bdde86` · 解析：acorn (module) · 索引单元 28
- 引用：[`app/dev.js`](02-backend.md#f-533c6ec596)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3af76ddb75"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-f406c82533"></a>L5 | `node:child_process` | `spawn` | 外部模块 |
| <a id="u-70226c6985"></a>L6 | `node:events` | `once` | 外部模块 |
| <a id="u-39d091e9cc"></a>L7 | `node:fs` | `fs` | 外部模块 |
| <a id="u-a788da4e42"></a>L8 | `node:http` | `http` | 外部模块 |
| <a id="u-ae48e76b49"></a>L9 | `node:net` | `net` | 外部模块 |
| <a id="u-0157db93d2"></a>L10 | `node:os` | `os` | 外部模块 |
| <a id="u-fb83408470"></a>L11 | `node:path` | `path` | 外部模块 |
| <a id="u-74f272bfdf"></a>L12 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c6cea426d4"></a>L14 | const | `root` | 测试用的临时目录，放数据库，结束时删除。 |  |
| <a id="u-b0d543a924"></a>L15–22 | 函数 | `async freePort()` | 向系统要一个空闲端口：临时监听一下，记下端口号再关掉。 | ← [`[api, web]`](#u-c5ea39153b) |
| <a id="u-c5ea39153b"></a>L23 | const | `[api, web]` | 服务端和网页各用一个空闲端口，不会和正在运行的预览冲突。 | → [`freePort`](#u-b0d543a924) |
| <a id="u-d60849d3ec"></a>L24–27 | const | `child` | 启动 `app/dev.js` 子进程，端口和数据库都用临时的，不查汇率。 |  |
| <a id="u-3bb2d34e1f"></a>L28–32 | 语句 | `after(fn)` | 结束时停掉子进程，等它退出后删除临时目录。 |  |
| <a id="u-04effc934d"></a>L28–32 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7367518c1a"></a>L33–36 | 语句 | `Promise.race([ new Promise((resolve) => child.stdout…)` | 等子进程打印出网址再开始测试；提前退出就报错。 |  |
| <a id="u-0aa824b36b"></a>L34 | 回调 | ↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-e612e54225"></a>L34 | 回调 | 　↳ `child.stdout.on('data') callback(text)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bfeaad09b5"></a>L35 | 回调 | ↳ `once(child, 'exit').then(fn) callback()` | （内联小回调） |  |
| <a id="u-bbc9878bde"></a>L39–45 | 函数 | `async get(url, options = {})` | 发一个请求并收完响应，返回状态码、响应头和内容。不用 `fetch`，因为它会先化简路径里的 `..`。 | ← [`test('打开根路径跳到游戏，页面和图片都能取到')`](#u-5d7dda488f) [`test('接口转发到服务端，登录状态能带上')`](#u-d036a2dc0e) [`post`](#u-9c514362f9) [`test('走不出 public 目录，奇怪的路径也不会让它停掉')`](#u-84a54f23ff) |
| <a id="u-723b80d374"></a>L46 | const | `HOME` | 游戏页面的路径。 |  |
| <a id="u-5d7dda488f"></a>L48–59 | 语句 | `test('打开根路径跳到游戏，页面和图片都能取到')` | 核对根路径跳转到游戏页面，页面和图片都是 200，`Content-Type` 正确。 | → [`get`](#u-bbc9878bde) |
| <a id="u-f395e7a854"></a>L48–59 | 回调 | ↳ `async test('打开根路径跳到游戏，页面和图片都能取到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d036a2dc0e"></a>L61–71 | 语句 | `test('接口转发到服务端，登录状态能带上')` | 核对目录接口能取到，游客登录后带着 Cookie 能读存档。 | → [`get`](#u-bbc9878bde) [`post`](#u-9c514362f9) |
| <a id="u-3c0214c57e"></a>L61–71 | 回调 | ↳ `async test('接口转发到服务端，登录状态能带上') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9c514362f9"></a>L65 | 函数 | 　↳ `post(name, headers = {})` | 带设备号向接口发一个空的 POST 请求。 | → [`get`](#u-bbc9878bde)<br>← [`test('接口转发到服务端，登录状态能带上')`](#u-d036a2dc0e) |
| <a id="u-84a54f23ff"></a>L73–79 | 语句 | `test('走不出 public 目录，奇怪的路径也不会让它停掉')` | 核对各种越界路径、点开头的文件和目录都是 404，解码失败是 400，之后服务仍然正常。 | → [`get`](#u-bbc9878bde) |
| <a id="u-b20f08ce3e"></a>L73–79 | 回调 | ↳ `async test('走不出 public 目录，奇怪的路径也不会让它停掉') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/farm.test.mjs` <a id="f-2992658507"></a>

> 农庄测试：用固定时钟和随机源直接测引擎规则，用临时数据库测 `app/farm.js` 的存取与串门，`npm test` 运行。

- 类型 js · 291 行 · 13,510 字节 · blob `d27db90b5d` · 解析：acorn (module) · 索引单元 81
- 引用：[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/farm-engine.js`](02-backend.md#f-59335ec287)、[`app/farm.js`](02-backend.md#f-91f4013c4d)、[`app/state.js`](02-backend.md#f-607e749407)、[`data/seed-state.json`](08-data.md#f-8b7f2f70cc)、[`test/seeded.mjs`](#f-c3eaed9d23)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-35f0d4639f"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-33e86f399d"></a>L5 | `node:fs` | `fs` | 外部模块 |
| <a id="u-6a7002d140"></a>L6 | `node:os` | `os` | 外部模块 |
| <a id="u-49c57556ad"></a>L7 | `node:path` | `path` | 外部模块 |
| <a id="u-c332fa89c8"></a>L8 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6bbcc4e38c"></a>L10 | const | `dir` | 测试用临时目录，存放本次的 SQLite 数据库。 |  |
| <a id="u-c63d0050b3"></a>L11 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-a0803aef24"></a>L13 | const | `{ ACTIONS, advance, catalog, createFarm, normalizeFarm }` | 从农庄引擎取出被测的动作表、推进函数、数值表和存档函数。 |  |
| <a id="u-e5933dfabc"></a>L14 | const | `farm` | 动态导入农庄存取与好友模块 `app/farm.js`。 |  |
| <a id="u-ce759cb910"></a>L15 | const | `{ closeDb, one, query }` | 动态导入数据库的 `closeDb`、`one`、`query`。 |  |
| <a id="u-1eaba3c8dd"></a>L16 | const | `{ publicState }` | 动态导入 `publicState`，用来验证主站状态不含农庄。 |  |
| <a id="u-7a1a06bb68"></a>L17 | const | `{ seeded }` | 动态导入的可复现随机源。 |  |
| <a id="u-2d77ba5ab6"></a>L19–22 | 语句 | `after(fn)` | 全部测试结束后关闭数据库并删除临时目录。 |  |
| <a id="u-3cda57d993"></a>L19–22 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-357d45080c"></a>L24 | const | `START` | 固定的测试起始时刻：2027-01-04 02:00 UTC（北京时间 10 点）。 |  |
| <a id="u-86d8e10ba6"></a>L25 | 函数 | `calm()` | 恒返回 0.99 的随机源，使作物不变异、不出问题。 |  |
| <a id="u-8f103d1aa7"></a>L26 | 函数 | `newGame(extra = {})` | 构造一局引擎用的 game：新农庄、钱包 1000、固定时钟和 `calm` 随机源，可用 `extra` 覆盖。 | ← [`test('种植：扣种子钱，到点成熟，收获进仓库')`](#u-f731d8e3a8) [`test('一键播种：缘元不够时能种几块种几块')`](#u-3a4d5b9722) [`test('杂草从出现那一刻起停止生长，离线多久都一样')`](#u-7e5bf7a8cd) [`test('施肥：剩下的时间减半，每茬一次，下一茬重新计')`](#u-965bc7b3d1) [`test('牧场和鱼塘走完一轮')`](#u-ff4c5c8993) [`test('放走动物：腾出畜栏，不退钱，任何状态都可以')`](#u-b3622060b6) …+6 |
| <a id="u-a70083bfc2"></a>L27 | 函数 | `run(game, action, body = {})` | 按动作名调用 `ACTIONS` 执行一次农庄操作。 | ← [`test('种植：扣种子钱，到点成熟，收获进仓库')`](#u-f731d8e3a8) [`test('一键播种：缘元不够时能种几块种几块')`](#u-3a4d5b9722) [`test('杂草从出现那一刻起停止生长，离线多久都一样')`](#u-7e5bf7a8cd) [`test('施肥：剩下的时间减半，每茬一次，下一茬重新计')`](#u-965bc7b3d1) [`test('牧场和鱼塘走完一轮')`](#u-ff4c5c8993) [`test('放走动物：腾出畜栏，不退钱，任何状态都可以')`](#u-b3622060b6) …+5 |
| <a id="u-f6fa5df592"></a>L28–31 | 函数 | `pass(game, ms)` | 把测试时钟拨快 `ms` 毫秒并调用 `advance`，返回期间事件。 | ← [`test('种植：扣种子钱，到点成熟，收获进仓库')`](#u-f731d8e3a8) [`test('杂草从出现那一刻起停止生长，离线多久都一样')`](#u-7e5bf7a8cd) [`test('施肥：剩下的时间减半，每茬一次，下一茬重新计')`](#u-965bc7b3d1) [`test('牧场和鱼塘走完一轮')`](#u-ff4c5c8993) [`test('放走动物：腾出畜栏，不退钱，任何状态都可以')`](#u-b3622060b6) [`test('客栈：食材齐用仓库，不齐高价采买，客人等久了会走')`](#u-e2e3fd40bc) …+3 |
| <a id="u-4f4c88c1e3"></a>L32 | 函数 | `session(id)` | 由玩家编号构造最小会话对象。 | ← [`test('存取：钱包与主站共用，主站状态不带农庄')`](#u-b264c9b4bb) [`test('串门：互关才能摘，每人每茬一次，对方收到来信和祈福')`](#u-5daaf7e6b7) |
| <a id="u-22915a65f3"></a>L33–35 | 函数 | `async addPlayer(id, balance = 100)` | 向临时库插入一个指定余额（默认 100）的玩家。 | ← [`test('存取：钱包与主站共用，主站状态不带农庄')`](#u-b264c9b4bb) [`test('串门：互关才能摘，每人每茬一次，对方收到来信和祈福')`](#u-5daaf7e6b7) |
| <a id="u-4ae33f2a11"></a>L36 | 函数 | `async stateOf(id)` | 读出并解析某玩家存库的 `state_json`。 | ← [`test('存取：钱包与主站共用，主站状态不带农庄')`](#u-b264c9b4bb) |
| <a id="u-f731d8e3a8"></a>L38–49 | 语句 | `test('种植：扣种子钱，到点成熟，收获进仓库')` | 验证播种扣钱、未熟不能收、等级与非法序号被拒，成熟后收获入库并清空田块。 | → [`newGame`](#u-8f103d1aa7) [`run`](#u-a70083bfc2) [`pass`](#u-f6fa5df592) |
| <a id="u-8c3c515874"></a>L38–49 | 回调 | ↳ `test('种植：扣种子钱，到点成熟，收获进仓库') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2835da6c00"></a>L42 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-5db62d6af0"></a>L43 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-b75170bf34"></a>L44 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-3a4d5b9722"></a>L51–57 | 语句 | `test('一键播种：缘元不够时能种几块种几块')` | 验证钱只够 3 块时 `plant_all` 种 3 块，再种时报缘元不够。 | → [`newGame`](#u-8f103d1aa7) [`run`](#u-a70083bfc2) |
| <a id="u-9cd041ffb0"></a>L51–57 | 回调 | ↳ `test('一键播种：缘元不够时能种几块种几块') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a658f3bead"></a>L55 | 回调 | 　↳ `game.farm.plots.filter(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-6236bb098e"></a>L56 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-7e5bf7a8cd"></a>L59–68 | 语句 | `test('杂草从出现那一刻起停止生长，离线多久都一样')` | 验证杂草在预定时刻起让作物停长，离线一小时后照料仍剩原来的 13 秒。 | → [`newGame`](#u-8f103d1aa7) [`run`](#u-a70083bfc2) [`pass`](#u-f6fa5df592) |
| <a id="u-19c8a284be"></a>L59–68 | 回调 | ↳ `test('杂草从出现那一刻起停止生长，离线多久都一样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-749af81d07"></a>L60 | 函数 | 　↳ `random()` | 恒返回 0 的随机源，让播种必定预定杂草且在最早时刻出现。 |  |
| <a id="u-965bc7b3d1"></a>L70–81 | 语句 | `test('施肥：剩下的时间减半，每茬一次，下一茬重新计')` | 验证施肥让剩下的时间减半、每茬只能一次、没到时间不能收，下一茬可以再施。 | → [`newGame`](#u-8f103d1aa7) [`run`](#u-a70083bfc2) [`pass`](#u-f6fa5df592) |
| <a id="u-57ddef8f46"></a>L70–81 | 回调 | ↳ `test('施肥：剩下的时间减半，每茬一次，下一茬重新计') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9af3475cd2"></a>L75 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-f9ecfcc244"></a>L76 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-ff4c5c8993"></a>L83–98 | 语句 | `test('牧场和鱼塘走完一轮')` | 验证买鸡喂食与投鱼撒食的完整一轮：撒食缩短时间、到点事件、收蛋、玉米不足和起网产出。 | → [`newGame`](#u-8f103d1aa7) [`run`](#u-a70083bfc2) [`pass`](#u-f6fa5df592) |
| <a id="u-4d04d02c4b"></a>L83–98 | 回调 | ↳ `test('牧场和鱼塘走完一轮') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2ec322084f"></a>L91 | 回调 | 　↳ `pass(game, 40000).map(fn) callback(event)` | （内联小回调） |  |
| <a id="u-c5d4d89ecd"></a>L94 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-b3622060b6"></a>L100–118 | 语句 | `test('放走动物：腾出畜栏，不退钱，任何状态都可以')` | 放走动物的测试：买进指定畜栏、已占用时报错；待喂食和已喂食两种状态下放走都腾空畜栏，且缘元和仓库不变；空栏再放走报错。 | → [`newGame`](#u-8f103d1aa7) [`run`](#u-a70083bfc2) [`pass`](#u-f6fa5df592) |
| <a id="u-d20436159a"></a>L100–118 | 回调 | ↳ `test('放走动物：腾出畜栏，不退钱，任何状态都可以') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a8acb09580"></a>L105 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-720d645c1a"></a>L113 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-e2e3fd40bc"></a>L120–132 | 语句 | `test('客栈：食材齐用仓库，不齐高价采买，客人等久了会走')` | 验证上菜：食材齐时扣库存并赚钱，缺料时花钱采买而净亏；超时客人离开并换上新客。 | → [`newGame`](#u-8f103d1aa7) [`run`](#u-a70083bfc2) [`pass`](#u-f6fa5df592) |
| <a id="u-0f98602c2d"></a>L120–132 | 回调 | ↳ `test('客栈：食材齐用仓库，不齐高价采买，客人等久了会走') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f372516fe5"></a>L129 | 回调 | 　↳ `pass(game, 58000).some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-1da0f7fe3a"></a>L131 | 回调 | 　↳ `game.farm.orders.every(fn) callback(order)` | （内联小回调） |  |
| <a id="u-4c9d47c5c9"></a>L134–170 | 语句 | `test('客人只点做得出来的菜，耐心够现做一份，邻座不重样')` | 1 级农场、没有牲口和库存时，客人只会点三道做得出来的菜，三桌互不重样，耐心比现做时间多留余地；等级到顶、牲口齐全后所有菜都会出现。 | → [`newGame`](#u-8f103d1aa7) [`nextGuests`](#u-c43f6ae5ee) |
| <a id="u-5967c472d2"></a>L134–170 | 回调 | ↳ `test('客人只点做得出来的菜，耐心够现做一份，邻座不重样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c43f6ae5ee"></a>L140–149 | 函数 | 　↳ `nextGuests()` | 婉拒所有在等的客人并推进时间，返回新来的三位，同时断言菜不重样。 | → [`run`](#u-a70083bfc2) [`pass`](#u-f6fa5df592)<br>← [`test('客人只点做得出来的菜，耐心够现做一份，邻座不重样')`](#u-4c9d47c5c9) |
| <a id="u-bfd6845745"></a>L141 | 回调 | 　　↳ `game.farm.orders.forEach(fn) callback(order, index)` | （内联小回调） |  |
| <a id="u-e88c60722e"></a>L143 | 回调 | 　　↳ `game.farm.orders.map(fn) callback(order)` | （内联小回调） |  |
| <a id="u-a313985943"></a>L144–148 | 回调 | 　　↳ `game.farm.orders.map(fn) callback(order)` | 确认客人在等菜，并记下出现过的菜。 |  |
| <a id="u-b8c3c58eda"></a>L154 | 回调 | 　↳ `catalog.DISHES.find(fn) callback(dish)` | （内联小回调） |  |
| <a id="u-0f1701e545"></a>L155 | 回调 | 　↳ `catalog.CROPS.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-dc48fd92bf"></a>L172–181 | 语句 | `test('婉拒客人：不扣东西，吃饭中的不能婉拒')` | 婉拒不扣缘元和食材；重复婉拒、吃饭中的客人和不存在的客位都会报错。 | → [`newGame`](#u-8f103d1aa7) [`run`](#u-a70083bfc2) |
| <a id="u-3fd3691d96"></a>L172–181 | 回调 | ↳ `test('婉拒客人：不扣东西，吃饭中的不能婉拒') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a0bf9cf848"></a>L177 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-9fa464f367"></a>L179 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-fb2c0c2be9"></a>L180 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-db83261cf2"></a>L183–198 | 语句 | `test('卖货没有每日上限，庄务奖励每天领一次')` | 验证卖货没有每日上限，庄务奖励当天只能领一次、第二天能再领。 | → [`newGame`](#u-8f103d1aa7) [`run`](#u-a70083bfc2) [`pass`](#u-f6fa5df592) |
| <a id="u-170200f660"></a>L183–198 | 回调 | ↳ `test('卖货没有每日上限，庄务奖励每天领一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d5ce7922f3"></a>L194 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-596530b7ba"></a>L201–215 | 函数 | `mash(game, steps, check)` | 随机挑动作和参数乱点 `steps` 次，只允许抛 `HttpError`，每步检查缘元是非负整数、库存不为负，再调用 `check`。 | → [`any`](#u-b952646698) [`run`](#u-a70083bfc2)<br>← [`test('随便怎么操作一整天，缘元和库存都不会变成负数或小数')`](#u-39643341e6) [`test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加')`](#u-b41ce53db4) |
| <a id="u-b952646698"></a>L203 | 函数 | ↳ `any(list)` | 用种子随机源从列表中任取一项。 | ← [`mash`](#u-596530b7ba) |
| <a id="u-a707736168"></a>L212 | 回调 | ↳ `Object.values(game.farm.inventory).every(fn) callback(count)` | （内联小回调） |  |
| <a id="u-39643341e6"></a>L217–223 | 语句 | `test('随便怎么操作一整天，缘元和库存都不会变成负数或小数')` | 随机操作一整天，确认缘元和库存始终合法，农场经验确实涨了。 | → [`newGame`](#u-8f103d1aa7) [`mash`](#u-596530b7ba) [`pass`](#u-f6fa5df592) |
| <a id="u-e0c5e3db29"></a>L217–223 | 回调 | ↳ `test('随便怎么操作一整天，缘元和库存都不会变成负数或小数') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-08a2e44e6e"></a>L219–221 | 回调 | 　↳ `mash(game) callback(step)` | 每三步把时钟推进 1 秒。 |  |
| <a id="u-b41ce53db4"></a>L225–237 | 语句 | `test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加')` | 防刷钱：满级、缘元充足、时钟不动，先把手头的东西处理完，之后再怎么操作缘元都不能增加；用五个种子各跑一遍。 | → [`newGame`](#u-8f103d1aa7) [`mash`](#u-596530b7ba) |
| <a id="u-8104ed7235"></a>L225–237 | 回调 | ↳ `test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8148859814"></a>L232–235 | 回调 | 　↳ `mash(game) callback()` | 断言缘元不比上一步多，并记下当前值。 |  |
| <a id="u-67c4685b0a"></a>L239–248 | 语句 | `test('旧存档补齐字段，去掉重复记账的 yuan')` | 验证 `normalizeFarm` 删掉 `yuan`、补齐田块与字段并保留经验，种子存档里的占位农庄会换成新农庄。 |  |
| <a id="u-c942bb1a4d"></a>L239–248 | 回调 | ↳ `test('旧存档补齐字段，去掉重复记账的 yuan') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b264c9b4bb"></a>L250–263 | 语句 | `test('存取：钱包与主站共用，主站状态不带农庄')` | 验证农庄与主站共用余额、`publicState` 不带农庄，非法动作名和序号被拒绝。 | → [`addPlayer`](#u-22915a65f3) [`session`](#u-4f4c88c1e3) [`stateOf`](#u-4ae33f2a11) |
| <a id="u-fa547ec19b"></a>L250–263 | 回调 | ↳ `async test('存取：钱包与主站共用，主站状态不带农庄') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5daaf7e6b7"></a>L265–291 | 语句 | `test('串门：互关才能摘，每人每茬一次，对方收到来信和祈福')` | 验证串门流程：互关才能访问和摘取、未熟与重复摘被拒、来信未读与已读、主人收获后得到同比例祈福、取关后失去权限。 | → [`addPlayer`](#u-22915a65f3) [`session`](#u-4f4c88c1e3) |
| <a id="u-71cca280dd"></a>L265–291 | 回调 | ↳ `async test('串门：互关才能摘，每人每茬一次，对方收到来信和祈福') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/market-engine.test.mjs` <a id="f-ee7c61ab26"></a>

> 行情引擎的性质测试，不用数据库：单跳上限、涨跌对称、不穿仓、强平价一致、盯盘等级单调、汇率系数有界、散户一边倒时仍无正期望、囤股估值和财报夜日程。

- 类型 js · 156 行 · 6,852 字节 · blob `d3199290b3` · 解析：acorn (module) · 索引单元 35
- 引用：[`app/market-engine.js`](02-backend.md#f-f47d7fe5fa)、[`app/market-macro.js`](02-backend.md#f-eb4b31f808)、[`app/market-story.js`](02-backend.md#f-d7244098bc)、[`test/seeded.mjs`](#f-c3eaed9d23)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-870f2af643"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-9aab1d8de6"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-ca5c4c5466"></a>L4 | `../app/market-engine.js` | `engine` | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) |
| <a id="u-e6ca80a7c1"></a>L5 | `../app/market-macro.js` | `summarizeRates` | [`app/market-macro.js`](02-backend.md#f-eb4b31f808) |
| <a id="u-3cd7a49db5"></a>L6 | `../app/market-story.js` | `earningsAt, earningsLeads` | [`app/market-story.js`](02-backend.md#f-d7244098bc) |
| <a id="u-06ca9e7e21"></a>L7 | `./seeded.mjs` | `seeded` | [`test/seeded.mjs`](#f-c3eaed9d23) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1ab5640f31"></a>L9–11 | 函数 | `newMarket(rand)` | 用给定随机源创建全部标的的初始行情状态。 | ← [`test('单跳不超过上限，加最高手续费仍小于维持保证金率')`](#u-0612311aff) |
| <a id="u-8aacac23f6"></a>L10 | 回调 | ↳ `engine.SYMBOLS.map(fn) callback(def)` | （内联小回调） |  |
| <a id="u-0612311aff"></a>L13–26 | 语句 | `test('单跳不超过上限，加最高手续费仍小于维持保证金率')` | 检查上限加最高档手续费小于维持保证金率，并在财报夜最大波动、散户一边倒的条件下推进 4 万跳确认没有超限。 | → [`seeded`](#u-b145cf7dfa) [`newMarket`](#u-1ab5640f31) |
| <a id="u-8ddebc4531"></a>L13–26 | 回调 | ↳ `test('单跳不超过上限，加最高手续费仍小于维持保证金率') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-79ea98810c"></a>L21 | 回调 | 　↳ `[...states.values()].map(fn) callback(state)` | （内联小回调） |  |
| <a id="u-99b8586eb0"></a>L22 | 函数 | 　↳ `crowdOf()` | 测试用的散户多空比，固定返回做多 90%。 |  |
| <a id="u-b65c95434d"></a>L23 | 回调 | 　↳ `[...states.values()].forEach(fn) callback(state, at)` | （内联小回调） |  |
| <a id="u-a9f855ed02"></a>L28–46 | 语句 | `test('同样的历史下，涨和跌严格对称（期望为 0）')` | 在 2 万个不同状态上用互补随机数各推进一次（散户偏多），断言两次涨跌互为相反数。 | → [`seeded`](#u-b145cf7dfa) [`run`](#u-716674617e) |
| <a id="u-520ca0300e"></a>L28–46 | 回调 | ↳ `test('同样的历史下，涨和跌严格对称（期望为 0）') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-716674617e"></a>L36–40 | 函数 | 　↳ `run(values, common)` | 用固定随机数推进状态副本一跳，返回涨跌幅，不影响原状态。 | ← [`test('同样的历史下，涨和跌严格对称（期望为 0）')`](#u-a9f855ed02) |
| <a id="u-87e25727c9"></a>L39 | 回调 | 　　↳ `engine.stepSymbol(copy) callback()` | （内联小回调） |  |
| <a id="u-9579495e61"></a>L42 | 回调 | 　↳ `draws.map(fn) callback(value)` | （内联小回调） |  |
| <a id="u-4aa30a2cf7"></a>L48–67 | 语句 | `test('死扛到强平也不会穿仓')` | 各杠杆在财报夜主角的最大波动和最高费率下各跑 60 笔，持有到强平或封顶，断言扣费后不为负，且赔付不超过锁定额。 | → [`seeded`](#u-b145cf7dfa) |
| <a id="u-6816d1ff50"></a>L48–67 | 回调 | ↳ `test('死扛到强平也不会穿仓') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-aeb9915b82"></a>L69–78 | 语句 | `test('强平价与强平判定一致')` | 检查 `liquidationPrice` 两侧极小偏移时，`valuePosition` 的强平判定正好相反。 |  |
| <a id="u-c752b05339"></a>L69–78 | 回调 | ↳ `test('强平价与强平判定一致') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ddaf5a4d32"></a>L80–87 | 语句 | `test('盯盘等级随净赚升高，费用只增不减')` | 检查等级门槛，以及手续费倍数和抽成逐级递增。 |  |
| <a id="u-df75119f36"></a>L80–87 | 回调 | ↳ `test('盯盘等级随净赚升高，费用只增不减') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a37131c20b"></a>L89–96 | 语句 | `test('汇率只换算成有界的波动系数')` | 异常大波动的系数封顶在 1.35，空数据和错误响应返回 `null`。 | → [`summarizeRates`](02-backend.md#u-0fa7eac8e3) |
| <a id="u-ec63ea21e1"></a>L89–96 | 回调 | ↳ `test('汇率只换算成有界的波动系数') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2fc8ca0b43"></a>L90–92 | 回调 | 　↳ `Array.from({ length: 30 }) callback(_, i)` | 生成 30 天的日元汇率样本，最后一天放大 20%。 |  |
| <a id="u-ca3fff55f9"></a>L98–130 | 语句 | `test('散户一边倒时诱多诱空的比例会偏，但跟着买和反着买都没有正期望')` | 检查散户偏多时诱多明显多于诱空、偏空时相反，再模拟 6000 次一边倒行情，断言收场平均收益与 0 无显著差异。 | → [`seeded`](#u-b145cf7dfa) [`count`](#u-a08db72dbe) |
| <a id="u-3857c52980"></a>L98–130 | 回调 | ↳ `test('散户一边倒时诱多诱空的比例会偏，但跟着买和反着买都没有正期望') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a08db72dbe"></a>L101–109 | 函数 | 　↳ `count(crowd)` | 在指定散户占比下抽 2 万次剧本，返回各剧本出现的次数。 | ← [`test('散户一边倒时诱多诱空的比例会偏，但跟着买和反着买都没有正期望')`](#u-ca3fff55f9) |
| <a id="u-a18ae5c87d"></a>L132–141 | 语句 | `test('囤股估值：手续费和抽成从收益里扣，最多到成本的封顶倍数')` | 检查囤股估值：平价卖出只扣手续费，暴涨时市值封顶为成本的 3 倍且到手更少。 |  |
| <a id="u-53a80d80c8"></a>L132–141 | 回调 | ↳ `test('囤股估值：手续费和抽成从收益里扣，最多到成本的封顶倍数') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0a0ea21423"></a>L143–156 | 语句 | `test('财报夜每天两场，按北京时间 12:30 和 20:30 开始')` | 检查财报夜的开始、结束和跨日后的下一场时间，并确认主角是 3 个不重复的非指数标的。 | → [`at`](#u-5e5e3bdce3) [`earningsLeads`](02-backend.md#u-ecc17717bd) [`seeded`](#u-b145cf7dfa) |
| <a id="u-666c291b5c"></a>L143–156 | 回调 | ↳ `test('财报夜每天两场，按北京时间 12:30 和 20:30 开始') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5e5e3bdce3"></a>L145 | 函数 | 　↳ `at(hour, minute)` | 返回测试日指定时刻的财报夜状态。 | → [`earningsAt`](02-backend.md#u-1361580a8f)<br>← [`test('财报夜每天两场，按北京时间 12:30 和 20:30 开始')`](#u-0a0ea21423) |

### `test/market.test.mjs` <a id="f-0e40c5d9ad"></a>

> 股市流程测试：在系统临时目录建库，跑初始化与当日走势、下单、撤单、容量限制、随机交易守恒、囤股买卖、自动卖出、匿名、注销、拆股、每周结算、签到与低保，结束后删除临时目录。

- 类型 js · 320 行 · 16,761 字节 · blob `a675317644` · 解析：acorn (module) · 索引单元 59
- 引用：[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/market-engine.js`](02-backend.md#f-f47d7fe5fa)、[`app/market.js`](02-backend.md#f-e2b32bc91f)、[`app/welfare.js`](02-backend.md#f-3d3e3342a2)、[`test/seeded.mjs`](#f-c3eaed9d23)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-12030cf838"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-0fd314a964"></a>L5 | `node:fs` | `fs` | 外部模块 |
| <a id="u-20f884b2ef"></a>L6 | `node:os` | `os` | 外部模块 |
| <a id="u-8fb0dbdd40"></a>L7 | `node:path` | `path` | 外部模块 |
| <a id="u-6b08e895bc"></a>L8 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7c9d19f47b"></a>L10 | const | `dir` | 本次测试专用的系统临时目录。 |  |
| <a id="u-fa7d75599d"></a>L11 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-46e027b970"></a>L12 | 语句 | `process.env.ARK_FX_ENABLED =` | 测试时关闭汇率请求，不访问外网。 |  |
| <a id="u-7e6479deed"></a>L13 | 语句 | `process.env.ARK_MARKET_POOL =` | 把资金池初始资金固定为 50000。 |  |
| <a id="u-f6f2722f41"></a>L15 | const | `engine` | 动态导入的行情引擎模块，须在设置环境变量之后。 |  |
| <a id="u-2c6a82a658"></a>L16 | const | `market` | 动态导入的股市运行时模块。 |  |
| <a id="u-4848f57517"></a>L17 | const | `{ closeDb, one, query, withTransaction }` | 动态导入的数据库工具，用于准备数据和核对账目。 |  |
| <a id="u-d418a7ee87"></a>L18 | const | `{ seeded }` | 动态导入的可复现随机源。 |  |
| <a id="u-ca580594e7"></a>L19 | const | `{ deleteGuestAccount }` | 动态导入的游客注销函数，用于验证保证金没收。 |  |
| <a id="u-ae5e58686b"></a>L20 | const | `welfare` | 动态导入的签到与低保模块，需在设置数据库环境变量之后加载。 |  |
| <a id="u-a05562ce80"></a>L22–26 | 语句 | `after(fn)` | 测试结束后停止股市、关闭数据库并删除临时目录。 |  |
| <a id="u-eb8ff0abda"></a>L22–26 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-93bdad25ba"></a>L28 | const | `players` | 三个测试玩家的编号。 |  |
| <a id="u-80edac265f"></a>L29 | let | `clock` | 测试用的模拟时间（秒），每跳加 2。 |  |
| <a id="u-bf5f191634"></a>L30 | 函数 | `session(id)` | 由玩家编号构造最小会话对象。 | ← [`test('初始化：补历史 K 线，重复启动不重置行情')`](#u-0e7d4af94c) [`test('下单校验、幂等与下一跳成交')`](#u-a4d60c92c7) [`test('未成交就撤单，全额退款且不计战绩')`](#u-7a00c7cd34) [`test('资金池容量限制：单人占用和总赔付都有上限')`](#u-4f92fb6395) [`test('囤股：校验、幂等、合并成本、部分卖出和清仓')`](#u-f37ffcde47) [`test('囤股涨到成本 3 倍自动卖出，赔付不超过锁定额')`](#u-19d8584e16) …+5 |
| <a id="u-2f8c2ddf87"></a>L31 | 函数 | `async balanceOf(id)` | 从存档 JSON 读取玩家余额。 | ← [`test('下单校验、幂等与下一跳成交')`](#u-a4d60c92c7) [`test('未成交就撤单，全额退款且不计战绩')`](#u-7a00c7cd34) [`test('囤股：校验、幂等、合并成本、部分卖出和清仓')`](#u-f37ffcde47) [`test('注销游客时没收未了结保证金，账目不破')`](#u-fd057bb413) [`test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人')`](#u-067bb233e1) |
| <a id="u-340cbf5221"></a>L33–38 | 函数 | `async totalMilli()` | 汇总资金池、押金、已销毁、返还基金、零头和全部玩家余额（厘），用于检验守恒。 | ← [`test('下单校验、幂等与下一跳成交')`](#u-a4d60c92c7) [`test('囤股：校验、幂等、合并成本、部分卖出和清仓')`](#u-f37ffcde47) [`test('囤股涨到成本 3 倍自动卖出，赔付不超过锁定额')`](#u-19d8584e16) [`test('随机交易 6000 跳，账目始终守恒且池子付得起')`](#u-9d5ff0fb40) [`test('注销游客时没收未了结保证金，账目不破')`](#u-fd057bb413) [`test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金')`](#u-32754a1abb) …+1 |
| <a id="u-e1632810fb"></a>L41–50 | 函数 | `async assertLedger()` | 核对资金池的押金和锁定额与杠杆持仓、囤股、待成交买单的明细之和一致，且余额不低于锁定额。 | ← [`test('囤股：校验、幂等、合并成本、部分卖出和清仓')`](#u-f37ffcde47) [`test('随机交易 6000 跳，账目始终守恒且池子付得起')`](#u-9d5ff0fb40) [`test('注销游客时没收未了结保证金，账目不破')`](#u-fd057bb413) |
| <a id="u-37531c74b7"></a>L53–61 | 函数 | `async movePrice(code, factor)` | 测试助手：直接改库把某标的价格乘以系数，再重新载入内存行情。 | ← [`test('囤股涨到成本 3 倍自动卖出，赔付不超过锁定额')`](#u-19d8584e16) |
| <a id="u-cebfc3cb82"></a>L54–59 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `movePrice` 的事务体：读出标的状态，整体缩放价格后写回。 |  |
| <a id="u-c7f5e6c648"></a>L63–65 | 函数 | `async rejects(promise, status)` | 断言 Promise 以指定 HTTP 状态码失败。 | ← [`test('下单校验、幂等与下一跳成交')`](#u-a4d60c92c7) [`test('资金池容量限制：单人占用和总赔付都有上限')`](#u-4f92fb6395) [`test('囤股：校验、幂等、合并成本、部分卖出和清仓')`](#u-f37ffcde47) [`test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人')`](#u-067bb233e1) |
| <a id="u-7045ce4bf6"></a>L64 | 回调 | ↳ `assert.rejects(promise) callback(error)` | （内联小回调） |  |
| <a id="u-0e7d4af94c"></a>L67–87 | 语句 | `test('初始化：补历史 K 线，重复启动不重置行情')` | 创建测试玩家，检查标的数量、K 线高低价合法、当日走势只在请求时返回且首尾是开盘价与现价，并确认再次初始化后价格不变。 | → [`session`](#u-bf5f191634) |
| <a id="u-449a579af5"></a>L67–87 | 回调 | ↳ `async test('初始化：补历史 K 线，重复启动不重置行情') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a4d60c92c7"></a>L89–118 | 语句 | `test('下单校验、幂等与下一跳成交')` | 覆盖非法参数、重复请求编号、下一跳成交价、越权平仓、重复平仓和账目守恒。 | → [`session`](#u-bf5f191634) [`rejects`](#u-c7f5e6c648) [`totalMilli`](#u-340cbf5221) [`balanceOf`](#u-2f8c2ddf87) |
| <a id="u-6e6ef2c8e0"></a>L89–118 | 回调 | ↳ `async test('下单校验、幂等与下一跳成交') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7a00c7cd34"></a>L120–127 | 语句 | `test('未成交就撤单，全额退款且不计战绩')` | 挂单未成交时撤单，余额复原且交易数为 0。 | → [`session`](#u-bf5f191634) [`balanceOf`](#u-2f8c2ddf87) |
| <a id="u-ae376bf8e7"></a>L120–127 | 回调 | ↳ `async test('未成交就撤单，全额退款且不计战绩') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4f92fb6395"></a>L129–134 | 语句 | `test('资金池容量限制：单人占用和总赔付都有上限')` | 检查单笔过大和累计占用超限都会被拒绝。 | → [`session`](#u-bf5f191634) [`rejects`](#u-c7f5e6c648) |
| <a id="u-1de5cebc43"></a>L129–134 | 回调 | ↳ `async test('资金池容量限制：单人占用和总赔付都有上限') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f37ffcde47"></a>L136–172 | 语句 | `test('囤股：校验、幂等、合并成本、部分卖出和清仓')` | 检查囤股的参数校验、重复请求、未成交时拒绝新单、分批买入合并成本、按比例卖出和清仓，全程账目守恒。 | → [`session`](#u-bf5f191634) [`rejects`](#u-c7f5e6c648) [`totalMilli`](#u-340cbf5221) [`balanceOf`](#u-2f8c2ddf87) [`assertLedger`](#u-e1632810fb) |
| <a id="u-2220080066"></a>L136–172 | 回调 | ↳ `async test('囤股：校验、幂等、合并成本、部分卖出和清仓') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6ba562d0c1"></a>L168 | 回调 | 　↳ `view.history.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-19d8584e16"></a>L174–187 | 语句 | `test('囤股涨到成本 3 倍自动卖出，赔付不超过锁定额')` | 把价格拉到 3 倍以上，断言持股自动卖出、净赚不超过成本的 2 倍且总额不变。 | → [`session`](#u-bf5f191634) [`totalMilli`](#u-340cbf5221) [`movePrice`](#u-37531c74b7) |
| <a id="u-585edb9d4f"></a>L174–187 | 回调 | ↳ `async test('囤股涨到成本 3 倍自动卖出，赔付不超过锁定额') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9d5ff0fb40"></a>L189–226 | 语句 | `test('随机交易 6000 跳，账目始终守恒且池子付得起')` | 两名玩家随机开平杠杆仓并买卖囤股 6000 跳，定期断言总额不变、押金与锁定和明细一致，并确认存档其他字段未被破坏。 | → [`totalMilli`](#u-340cbf5221) [`session`](#u-bf5f191634) [`assertLedger`](#u-e1632810fb) |
| <a id="u-49676dd2be"></a>L189–226 | 回调 | ↳ `async test('随机交易 6000 跳，账目始终守恒且池子付得起') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9e93b56b78"></a>L201 | 回调 | 　↳ `market.openPosition(session(id), { symbol: engine.SYMBOLS[M…(error)` | （内联小回调） |  |
| <a id="u-aa878b26a0"></a>L212 | 回调 | 　↳ `market.tradeSpot(session(id), { symbol, ...order, request_i…(error)` | （内联小回调） |  |
| <a id="u-851c492498"></a>L222 | 回调 | 　↳ `stats.every(fn) callback(row)` | （内联小回调） |  |
| <a id="u-59ea22bf2c"></a>L228–234 | 语句 | `test('榜单匿名，接口不泄露剧本')` | 检查榜单不含玩家编号，快照不含剧本相关字段。 | → [`session`](#u-bf5f191634) |
| <a id="u-19251c6a23"></a>L228–234 | 回调 | ↳ `async test('榜单匿名，接口不泄露剧本') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fd057bb413"></a>L236–249 | 语句 | `test('注销游客时没收未了结保证金，账目不破')` | 让游客同时持有杠杆仓、囤股和待成交买单后注销，核对总额、押金和锁定与剩余明细一致。 | → [`session`](#u-bf5f191634) [`totalMilli`](#u-340cbf5221) [`balanceOf`](#u-2f8c2ddf87) [`assertLedger`](#u-e1632810fb) |
| <a id="u-5849fd80bf"></a>L236–249 | 回调 | ↳ `async test('注销游客时没收未了结保证金，账目不破') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c5aa7e29a2"></a>L251–275 | 语句 | `test('拆股后价格、持仓和 K 线同比例调整')` | 把价格改到基准价 5 倍以上，推进一跳后检查价格回落，杠杆开仓价和囤股价值同步调整。 | → [`session`](#u-bf5f191634) |
| <a id="u-2b4c1fb9b7"></a>L251–275 | 回调 | ↳ `async test('拆股后价格、持仓和 K 线同比例调整') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bc1f7b4b55"></a>L259–266 | 回调 | 　↳ `async withTransaction(fn) callback(conn)` | 直接改库，把喀兰贸易的价格放大到基准价 5.2 倍，并同步测试持仓的开仓价和囤股股数。 |  |
| <a id="u-3574586ed4"></a>L271 | 回调 | 　↳ `view.positions.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-04e6046fe2"></a>L273 | 回调 | 　↳ `view.holdings.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-32754a1abb"></a>L277–291 | 语句 | `test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金')` | 把资金池抬高后跨周推进一跳，断言总额不变、超额部分 80% 销毁，且同一周不会重复结算。 | → [`totalMilli`](#u-340cbf5221) |
| <a id="u-ef0e8b4817"></a>L277–291 | 回调 | ↳ `async test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-aff53bde69"></a>L278–280 | 回调 | 　↳ `async withTransaction(fn) callback(conn)` | 测试用的事务：把资金池余额改到比初始资金多 1 万缘元，并用已销毁金额抵平总账。 |  |
| <a id="u-067bb233e1"></a>L293–320 | 语句 | `test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人')` | 检查签到每天一次且加成出自返还基金，低保每周一次，并确认把钱换成囤股后不能冒领低保。 | → [`session`](#u-bf5f191634) [`totalMilli`](#u-340cbf5221) [`rejects`](#u-c7f5e6c648) [`balanceOf`](#u-2f8c2ddf87) |
| <a id="u-5812995092"></a>L293–320 | 回调 | ↳ `async test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/release.test.mjs` <a id="f-bf40e70210"></a>

> `app/release.js` 的测试：未发布、缺文件、正常发布、下载、越界路径和损坏的发布信息。

- 类型 js · 59 行 · 2,389 字节 · blob `c61db00052` · 解析：acorn (module) · 索引单元 30
- 引用：[`app/release.js`](02-backend.md#f-39429b437c)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-7378c00ba7"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-ab3e1ebc3f"></a>L5 | `node:fs` | `fs` | 外部模块 |
| <a id="u-491a1a3dfb"></a>L6 | `node:os` | `os` | 外部模块 |
| <a id="u-9d96dcfb8a"></a>L7 | `node:path` | `path` | 外部模块 |
| <a id="u-41b591b923"></a>L8 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d31a326822"></a>L10 | const | `root` | 测试用的临时目录。 |  |
| <a id="u-4978f1523f"></a>L11 | const | `dir` | 临时目录里的发布目录。 |  |
| <a id="u-7841015923"></a>L12 | 语句 | `fs.mkdirSync(dir)` | 建好发布目录。 |  |
| <a id="u-a4dec1c2e1"></a>L13 | 语句 | `process.env.ARK_RELEASE_DIR =` | 导入模块之前指定发布目录，避免读到真实数据。 |  |
| <a id="u-f10593bb74"></a>L15 | const | `{ currentRelease, releaseInfo, sendApk }` | 被测的三个函数，在设好环境变量后导入。 |  |
| <a id="u-2db5c6863f"></a>L17 | 语句 | `after(fn)` | 测试结束后删除临时目录。 |  |
| <a id="u-3585283c65"></a>L17 | 回调 | ↳ `after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-67fab9e49f"></a>L19 | 函数 | `publish(info)` | 写入一份发布信息。 | ← [`test('只有发布信息、没有安装包时按未发布处理')`](#u-b996adef65) [`test('发布信息不能指向目录以外的文件')`](#u-2ec6873427) |
| <a id="u-550f953a7d"></a>L20 | const | `info` 键：`version_code` `version_name` `file` `notes` | 测试用的发布信息。 |  |
| <a id="u-d262d501ae"></a>L22–25 | 语句 | `test('没有发布时返回空，下载报 404')` | 验证没发布时版本信息为空、下载报 404。 |  |
| <a id="u-e2426b6dfb"></a>L22–25 | 回调 | ↳ `async test('没有发布时返回空，下载报 404') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-190522e718"></a>L24 | 回调 | 　↳ `assert.rejects(sendApk({})) callback(error)` | （内联小回调） |  |
| <a id="u-b996adef65"></a>L27–30 | 语句 | `test('只有发布信息、没有安装包时按未发布处理')` | 验证安装包文件缺失时按未发布处理。 | → [`publish`](#u-67fab9e49f) |
| <a id="u-31586d8bb3"></a>L27–30 | 回调 | ↳ `async test('只有发布信息、没有安装包时按未发布处理') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-245e7e9162"></a>L32–35 | 语句 | `test('发布后返回版本信息，大小取自文件，不带服务器路径')` | 验证返回的版本信息正确，大小取自实际文件，且不含服务器路径。 |  |
| <a id="u-a4c329771e"></a>L32–35 | 回调 | ↳ `async test('发布后返回版本信息，大小取自文件，不带服务器路径') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b3e71a63bb"></a>L37–48 | 语句 | `test('下载返回安装包内容和文件名')` | 用假的响应对象验证下载的类型、文件名和内容。 |  |
| <a id="u-00fd85ec40"></a>L37–48 | 回调 | ↳ `async test('下载返回安装包内容和文件名') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a9e626e007"></a>L40 | 函数 | 　↳ `reply.type(value)` | 假响应：记录内容类型。 |  |
| <a id="u-532b01a99b"></a>L41 | 函数 | 　↳ `reply.header(name, value)` | 假响应：记录响应头。 |  |
| <a id="u-ac14997fb8"></a>L42 | 函数 | 　↳ `reply.send(body)` | 假响应：记录响应内容。 |  |
| <a id="u-2ec6873427"></a>L50–54 | 语句 | `test('发布信息不能指向目录以外的文件')` | 验证文件名里带 `../` 也读不到发布目录以外的文件。 | → [`publish`](#u-67fab9e49f) |
| <a id="u-a22315bac0"></a>L50–54 | 回调 | ↳ `async test('发布信息不能指向目录以外的文件') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-772aae1f88"></a>L56–59 | 语句 | `test('发布信息损坏时报错，不当成未发布')` | 验证 `release.json` 损坏时抛错，而不是当成没发布。 |  |
| <a id="u-e6d3d900e3"></a>L56–59 | 回调 | ↳ `async test('发布信息损坏时报错，不当成未发布') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/seeded.mjs` <a id="f-c3eaed9d23"></a>

> 测试共用的可复现随机源，不用于线上行情。

- 类型 js · 10 行 · 305 字节 · blob `ed9e33bf8d` · 解析：acorn (module) · 索引单元 2
- 被引用：[`test/account.test.mjs`](#f-1c8d3be68c)、[`test/farm.test.mjs`](#f-2992658507)、[`test/market-engine.test.mjs`](#f-ee7c61ab26)、[`test/market.test.mjs`](#f-0e40c5d9ad)

**导出**：[`seeded`](#u-b145cf7dfa)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b145cf7dfa"></a>L2–10 | 函数 | `seeded(seed)` | 按整数种子创建 mulberry32 伪随机数函数，结果可复现。 | ← [`test('单跳不超过上限，加最高手续费仍小于维持保证金率')`](#u-0612311aff) [`test('同样的历史下，涨和跌严格对称（期望为 0）')`](#u-a9f855ed02) [`test('死扛到强平也不会穿仓')`](#u-4aa30a2cf7) [`test('散户一边倒时诱多诱空的比例会偏，但跟着买和反着买都没有正期望')`](#u-ca3fff55f9) [`test('财报夜每天两场，按北京时间 12:30 和 20:30 开始')`](#u-0a0ea21423) |
| <a id="u-b125b4b76e"></a>L4–9 | 回调 | ↳ `(returned fn)()` | 推进内部状态并返回下一个 [0, 1) 伪随机数。 |  |

