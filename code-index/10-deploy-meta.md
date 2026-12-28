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
| [`VERSION.txt`](#f-9266624b88) | 5 | 1 | 仓库版本与内容说明文件 VERSION.txt：文本声明包名（缘缘庄通行证完整网站源码）、当前 UI 版本号 20261229-55 与归档日期 2026-12-26，并说明包内… |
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
| [`deploy/ark-game.nginx.conf`](#f-7899303cbe) | 78 | 11 | Nginx 站点配置文件 deploy/ark-game.nginx.conf：由部署脚本安装到 /etc/nginx/conf.d/ 下，监听 80 端口并以 /opt/ark… |
| [`deploy/ark-game.service`](#f-d0262d13f3) | 20 | 3 | API 进程的 systemd 单元文件，由 `deploy/bootstrap.sh` 安装为 `/etc/systemd/system/ark-game.service` 并… |
| [`deploy/bootstrap.sh`](#f-f6fa93b13c) | 58 | 11 | 一键部署脚本（可重复执行），在目标 Linux 服务器上以 root 运行 `sudo bash deploy/bootstrap.sh`，前提是完整仓库已放在 `/opt/ar… |
| [`package-lock.json`](#f-fa288d1472) | 1,080 | 120 | npm 自动生成的依赖锁文件（`lockfileVersion` 3，1080 行），把 `package.json` 的两个直接依赖连同全部传递依赖锁定到确定版本和完整性哈希，… |
| [`package.json`](#f-7030d0b2f7) | 19 | 16 | 服务端的 npm 清单：包名 `ark-game-server`、版本 `0.1.0`、`private`、ES Module（`type` 为 `module`）、要求 Nod… |
| [`test/account.test.mjs`](#f-1c8d3be68c) | 273 | 99 | 账号与抽卡单元测试文件（test/account.test.mjs）：使用系统临时 SQLite 库和固定种子随机源运行 node:test——覆盖游客绑定/福利防刷、昵称头像校… |
| [`test/dev.test.mjs`](#f-74e3acff70) | 79 | 28 | 本地预览 `app/dev.js` 的测试：用临时数据库和空闲端口真正启动一次，核对页面、图片、接口转发、登录状态和越界路径；`npm test` 运行。 |
| [`test/farm.test.mjs`](#f-2992658507) | 114 | 26 | 农庄接口集成测试文件（test/farm.test.mjs）：连接临时 SQLite 数据库调用真实服务端 farm.js 模块（新版模块化农庄接口）——验证读档自动初始化与钱包… |
| [`test/market-engine.test.mjs`](#f-ee7c61ab26) | 156 | 35 | 行情引擎的性质测试，不用数据库：单跳上限、涨跌对称、不穿仓、强平价一致、盯盘等级单调、汇率系数有界、散户一边倒时仍无正期望、囤股估值和财报夜日程。 |
| [`test/market.test.mjs`](#f-0e40c5d9ad) | 320 | 59 | 股市流程测试：在系统临时目录建库，跑初始化与当日走势、下单、撤单、容量限制、随机交易守恒、囤股买卖、自动卖出、匿名、注销、拆股、每周结算、签到与低保，结束后删除临时目录。 |
| [`test/release.test.mjs`](#f-bf40e70210) | 59 | 30 | `app/release.js` 的测试：未发布、缺文件、正常发布、下载、越界路径和损坏的发布信息。 |
| [`test/seeded.mjs`](#f-c3eaed9d23) | 10 | 2 | 测试共用的可复现随机源，不用于线上行情。 |
| [`tests/test-draw-merge-offline.mjs`](#f-b4bb348da0) | 572 | 84 | 抽卡合并离线回归脚本（tests/test-draw-merge-offline.mjs）：零第三方依赖、不连网不碰真实数据库的独立测试——把真实业务模块复制到系统临时目录并配合… |
| [`tests/test-farm-v41-engine.mjs`](#f-11d35240b9) | 451 | 148 | 模块化农庄引擎离线测试脚本（tests/test-farm-v41-engine.mjs）：零依赖离线测试——在 Node vm 沙箱内直接加载 app/farm-engine … |
| [`tools/sync-farm.mjs`](#f-d3c24d9802) | 111 | 32 | 农庄同步与缓存版本升级脚本（tools/sync-farm.mjs）：本地构建维护工具——以 data/farm-catalog.json 为准重写前端 farm/js/data… |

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
- 引用：[`android/build.mjs`](#f-d790f97635)、[`app/admin.js`](02-backend.md#f-fefad14ecf)、[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/market-engine.js`](02-backend.md#f-f47d7fe5fa)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`app/release.js`](02-backend.md#f-39429b437c)、[`app/state.js`](02-backend.md#f-607e749407)、[`app/welfare.js`](02-backend.md#f-3d3e3342a2)、[`data/card-assets.json`](08-data.md#f-38644af639)、[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`data/farm-catalog.json`](08-data.md#f-06002241b1)、[`data/seed-state.json`](08-data.md#f-8b7f2f70cc)、[`deploy/ark-game.nginx.conf`](#f-7899303cbe)、[`deploy/ark-game.service`](#f-d0262d13f3)、[`deploy/bootstrap.sh`](#f-f6fa93b13c)、[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54)、[`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37)、[`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e)、[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c)、[`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563)、[`test/account.test.mjs`](#f-1c8d3be68c)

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

### `VERSION.txt` <a id="f-9266624b88"></a>

> 仓库版本与内容说明文件 VERSION.txt：文本声明包名（缘缘庄通行证完整网站源码）、当前 UI 版本号 20261229-55 与归档日期 2026-12-26，并说明包内包含服务端、前端、数据库结构与素材及不包含线上数据库和凭据。

- 类型 text · 5 行 · 307 字节 · blob `7248428c39` · 解析：整文件 · 索引单元 1
- 被引用：[`tools/sync-farm.mjs`](#f-d3c24d9802)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-842e8c8113"></a>L1–5 | 文件 | `(整个文件)` | 仓库版本与归档说明文件 VERSION.txt：标明缘缘庄通行证完整源码包，UI/线上版本号为 20261229-55，归档日期 2026-12-26，并列出包含的服务端、前端、数据库结构与素材内容和排除的数据库/账号凭据等项。 |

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

> Nginx 站点配置文件 deploy/ark-game.nginx.conf：由部署脚本安装到 /etc/nginx/conf.d/ 下，监听 80 端口并以 /opt/ark-game/public 为静态根目录，将游戏子路径下的 api 请求反代到 127.0.0.1:3010（透传 Host 与 X-Forwarded-* 头）、配置 gzip 压缩及 HTML/脚本不缓存和媒体素材 7 天缓存策略。

- 类型 nginx · 78 行 · 2,249 字节 · blob `0017985568` · 解析：nginx 花括号/分号 · 索引单元 11
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`app/dev.js`](02-backend.md#f-533c6ec596)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-3b7e3ca2aa"></a>L1–78 | 区块 | `server` <br>`listen 80` `server_name _` `root /opt/ark-game/public` `index index.html` `charset utf-8` `client_max_body_size 2m` `access_log /var/log/nginx/ark-game.access.log` `error_log /var/log/nginx/ark-game.error.log` `gzip on` `gzip_min_length 512` `gzip_comp_level 5` `gzip_vary on` `gzip_proxied any` `gzip_types text/css application/javascript application/json application/manifest+json ima…` | 整个站点唯一的 `server` 块：`listen 80`（没有 TLS）、`server_name _`（占位，README 让替换成自己的域名）、`root /opt/ark-game/public`、`charset utf-8`、`client_max_body_size 2m`（与后端 `config.bodyLimit` 默认的 2 MiB 一致）、访问/错误日志写到 `/var/log/nginx/ark-game.access.log` 和 `ark-game.error.log`。开启 gzip（响应不小于 512 字节、压缩级别 5，覆盖 CSS、JS、JSON、manifest、SVG），内含 10 个 `location`：API 反代、健康检查、外壳文件（HTML、JS、CSS、manifest、SVG）禁缓存、`media/` 长缓存、其余静态文件、根路径跳转、兜底 404 和隐藏文件拒绝访问。 |
| <a id="u-f19090b782"></a>L24–34 | 区块 | ↳ `location /_v024/minigames/pass/api/` <br>`proxy_pass http://127.0.0.1:3010/api/` `proxy_http_version 1.1` `proxy_set_header Host $host` `proxy_set_header X-Real-IP $remote_addr` `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for` `proxy_set_header X-Forwarded-Proto $scheme` `proxy_connect_timeout 5s` `proxy_read_timeout 60s` `proxy_send_timeout 60s` | nginx 接口反代 location 块：匹配公开路径 /_v024/minigames/pass/api/ 并去掉前缀转发到本机 127.0.0.1:3010/api/，使用 HTTP/1.1 并透传 Host、X-Real-IP、X-Forwarded-For 和 X-Forwarded-Proto 供后端获取真实 IP 与 Secure Cookie 判断，超时分别 5 秒与 60 秒。 |
| <a id="u-6c866c4c4f"></a>L36–40 | 区块 | ↳ `location = /healthz` <br>`proxy_pass http://127.0.0.1:3010/healthz` `proxy_set_header Host $host` `proxy_set_header X-Forwarded-Proto $scheme` | 精确匹配 `/healthz`，反向代理到后端的 `GET /healthz`（`app/server.js` 返回 `{ ok: true }`），只转发 `Host` 和 `X-Forwarded-Proto`。供外部探活或监控确认 API 进程在线。 |
| <a id="u-420c03d21b"></a>L44–47 | 区块 | ↳ `location = /_v024/minigames/pass/` <br>`add_header Cache-Control "no-store"` `try_files /_v024/minigames/pass/index.html =404` | nginx 精确匹配游戏入口目录的 location 块：对游戏子路径入口直接返回目录下 index.html（缺失返回 404），并设置 Cache-Control 为 no-store 保证重新部署后浏览器立刻拿到新版外壳。 |
| <a id="u-0afd62271e"></a>L49–52 | 区块 | ↳ `location ~ ^/_v024/minigames/pass/[\w-]+\.(html\|js\|css\|webmanifest\|svg)$` <br>`add_header Cache-Control "no-store"` `try_files $uri =404` | 正则匹配外壳目录下一层的 HTML、JS、CSS、manifest 和 SVG 文件，返回 `Cache-Control: no-store`，重新部署后刷新就能看到新版；用文件类型匹配，新增同类文件不用再改配置。`media/`、`fonts/` 等子目录和 PNG 图标不走这条。 |
| <a id="u-11a3f11630"></a>L54–57 | 区块 | ↳ `location ~* ^/_v024/minigames/pass/media/` <br>`add_header Cache-Control "public, max-age=604800"` `try_files $uri =404` | nginx 静态媒体素材 location 块：匹配游戏 media 子路径下的图片文件，设置 7 天公共缓存（max-age=604800）并按原 URI 查找文件，找不到返回 404。 |
| <a id="u-00b284939e"></a>L59–61 | 区块 | ↳ `location /_v024/` <br>`try_files $uri $uri/ =404` | `/_v024/` 前缀下其余静态文件的通用规则：`try_files $uri $uri/ =404`，从 `/opt/ark-game/public` 直接读文件，不加任何缓存头。`card-viewer.js`、`card-viewer.css`、`showcase.html`、`showcase.js`、`showcase.css` 这些没被前面正则覆盖的前端文件都走这里。 |
| <a id="u-068866de96"></a>L63–65 | 区块 | ↳ `location /assets/` <br>`try_files $uri =404` | 把 `/assets/*` 作为 `public/assets/` 下的静态文件提供，找不到返回 404。当前仓库的 `public/` 下并没有 `assets/` 目录，`app/` 和 `public/` 的代码里也没有引用 `/assets/` 的地方，这条规则目前不会命中任何文件。 |
| <a id="u-2f86702552"></a>L67–69 | 区块 | ↳ `location = /` <br>`return 302 /_v024/minigames/pass/` | nginx 站点根路径跳转块：精确匹配 URL /，返回 302 重定向到游戏入口子路径 /_v024/minigames/pass/。 |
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
| <a id="u-bd62f2aa8a"></a>L34–38 | 步骤 | `if [ ! -f "$APP_DIR/public/_v024/minigames/pass/index.html" ]; then` | 部署脚本前置检查步骤：检查部署目录下前端入口 index.html 是否存在，缺失则向标准错误输出提示并以退出码 1 中止，防止只复制部分仓库就开始安装。 |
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

> 账号与抽卡单元测试文件（test/account.test.mjs）：使用系统临时 SQLite 库和固定种子随机源运行 node:test——覆盖游客绑定/福利防刷、昵称头像校验、新版官方卡池与权重规则、离线抽卡合并回归子进程集成、普通款式与磨损分布、自动售卖和钢印号分布/唯一/旧表迁移/手动发卡。

- 类型 js · 273 行 · 16,122 字节 · blob `b23897fe32` · 解析：acorn (module) · 索引单元 99
- 被引用：[`README.md`](#f-8ec9a00bfd)
- 引用：[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/market.js`](02-backend.md#f-e2b32bc91f)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`app/welfare.js`](02-backend.md#f-3d3e3342a2)、[`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563)、[`test/seeded.mjs`](#f-c3eaed9d23)、[`tests/test-draw-merge-offline.mjs`](#f-b4bb348da0)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b9379b3b26"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-40fe8ad700"></a>L5 | `node:child_process` | `execFile` | 外部模块 |
| <a id="u-178f0a4140"></a>L6 | `node:fs` | `fs` | 外部模块 |
| <a id="u-219737bab0"></a>L7 | `node:os` | `os` | 外部模块 |
| <a id="u-89a45bb995"></a>L8 | `node:path` | `path` | 外部模块 |
| <a id="u-504fc3b396"></a>L9 | `node:test` | `after, test` | 外部模块 |
| <a id="u-e5a51c277d"></a>L10 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-32261c69d2"></a>L11 | `node:util` | `promisify` | 外部模块 |
| <a id="u-89c1f10bd6"></a>L12 | `better-sqlite3` | `Database` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-977bc40930"></a>L14 | const | `runFile` | 常量 runFile：把 Node 子进程执行函数 execFile 用 promisify 包装成返回 Promise 的版本，供测试中异步运行离线测试脚本并收集标准输出。 |  |
| <a id="u-064a488c4a"></a>L16 | const | `dir` | 本次测试用的临时目录，结束时删除。 |  |
| <a id="u-cbcb78e594"></a>L17 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-73d30621e8"></a>L18 | 语句 | `process.env.ARK_FX_ENABLED =` | 测试时关闭汇率请求，不访问外网。 |  |
| <a id="u-f6ab2985d6"></a>L20 | const | `{ createGuest, deleteGuestAccount, registerAccount, requestDeviceHash }` | 动态导入的账号函数：游客进入、注销、绑定和设备哈希。 |  |
| <a id="u-950c5b2c6d"></a>L21 | const | `{ closeDb, one, query }` | 动态导入数据库的 `closeDb`、`one`、`query`。 |  |
| <a id="u-6da4812306"></a>L22 | const | `{ SERIAL_LOW, TIERS, getCard, getPoolKeys, lowSerialOdds }` | 从 `app/catalog.js` 动态导入星级列表、查卡、取卡池的函数，以及钢印小号的界线和概率。 |  |
| <a id="u-6ab688fde8"></a>L23 | const | `{ buildPool, draw, givePass, keepSerial, rollFinish, rollSerial, rollWear, setA…` | 从 `app/draw.js` 动态导入抽卡、手动发卡、自动售卖设置、卡池概率，以及款式、钢印号和磨损的随机函数。 |  |
| <a id="u-486e59f93e"></a>L24 | const | `{ stopMarket }` | 动态导入的股市停止函数，收尾时调用。 |  |
| <a id="u-4433bb87c9"></a>L25 | const | `{ clearProfile, ownerLabel, saveProfile, sendAvatar }` | 动态导入的昵称头像函数。 |  |
| <a id="u-ed73f9004a"></a>L26 | const | `{ claimCheckin, claimRelief, welfareStatus }` | 动态导入的签到、低保函数。 |  |
| <a id="u-bdc7a777b8"></a>L27 | const | `{ seeded }` | 动态导入的可复现随机源。 |  |
| <a id="u-c531266e09"></a>L29–33 | 语句 | `after(fn)` | 全部测试结束后停掉股市、关数据库并删除临时目录。 |  |
| <a id="u-8ee93c5eb3"></a>L29–33 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8e2dd78cc4"></a>L35 | 函数 | `request(device)` | 造一个带设备头的假请求，参数是重复 32 次的一个十六进制字符。 | ← [`enter`](#u-47bf393e37) |
| <a id="u-47bf393e37"></a>L36–40 | 函数 | `async enter(device)` | 用指定设备以游客身份进入，返回进入结果、请求和带设备号的会话。 | → [`request`](#u-8e2dd78cc4)<br>← [`test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')`](#u-d56e3b601d) [`test('新存档隔天照常签到')`](#u-e8c1b27312) [`test('昵称：清理隐藏字符，限制长度，清空后恢复编号')`](#u-21a016fde2) [`test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删')`](#u-56e927400a) [`test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖')`](#u-8d51ffa474) [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')`](#u-9438bc441a) …+1 |
| <a id="u-c5a7e38628"></a>L41 | 函数 | `async stateOf(id)` | 读出并解析某玩家存库的 `state_json`。 | ← [`test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')`](#u-d56e3b601d) [`test('昵称：清理隐藏字符，限制长度，清空后恢复编号')`](#u-21a016fde2) |
| <a id="u-d37a376004"></a>L42 | 函数 | `setBalance(id, balance)` | 直接改库里某玩家的余额。 | ← [`test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')`](#u-d56e3b601d) [`test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖')`](#u-8d51ffa474) [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')`](#u-9438bc441a) |
| <a id="u-96185d9764"></a>L45–51 | 函数 | `jpeg(width, height = width)` | 造一段只有尺寸信息的最小 JPEG，返回 Base64。 | ← [`test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删')`](#u-56e927400a) |
| <a id="u-d56e3b601d"></a>L53–74 | 语句 | `test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')` | 绑定后余额不变；之后同一台设备反复开新存档都是 0 缘元，也不能再签到和领低保；换一台设备照常发新手缘元。 | → [`enter`](#u-47bf393e37) [`stateOf`](#u-c5a7e38628) [`setBalance`](#u-d37a376004) |
| <a id="u-7ddd80a6ad"></a>L53–74 | 回调 | ↳ `async test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e8c1b27312"></a>L76–85 | 语句 | `test('新存档隔天照常签到')` | 注销后新开的存档当天算签过到，第二天可以照常签到。 | → [`enter`](#u-47bf393e37) |
| <a id="u-44aa3ed7ad"></a>L76–85 | 回调 | ↳ `async test('新存档隔天照常签到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-21a016fde2"></a>L87–97 | 语句 | `test('昵称：清理隐藏字符，限制长度，清空后恢复编号')` | 昵称会去掉隐藏字符和多余空白，过长、格式不对、组合符号过多会被拒绝，清空后恢复编号，且不影响余额。 | → [`enter`](#u-47bf393e37) [`stateOf`](#u-c5a7e38628) |
| <a id="u-f33a3c62a3"></a>L87–97 | 回调 | ↳ `async test('昵称：清理隐藏字符，限制长度，清空后恢复编号') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-56e927400a"></a>L99–115 | 语句 | `test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删')` | 非 JPEG、非正方形、过大和残缺的图片都被拒绝；换头像后旧编号失效；清除资料和删除存档后图片取不到。 | → [`enter`](#u-47bf393e37) [`jpeg`](#u-96185d9764) |
| <a id="u-6bf058f724"></a>L99–115 | 回调 | ↳ `async test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-25f5e5b264"></a>L101 | 函数 | 　↳ `reply.header()` | 假的响应对象方法，返回自身以便连写。 |  |
| <a id="u-7c00702a8f"></a>L101 | 函数 | 　↳ `reply.type()` | 假的响应对象方法，返回自身以便连写。 |  |
| <a id="u-54a1f6d1eb"></a>L101 | 函数 | 　↳ `reply.send(data)` | 假的响应对象方法，直接返回图片数据供断言。 |  |
| <a id="u-206f06006c"></a>L117–125 | 语句 | `test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围')` | 各抽两万次素面磨损，核对单抽平均约 0.645、十连约 0.435，并且两种都出得到极新和极旧的。 | → [`sample`](#u-3bf4b87691) [`mean`](#u-3231f0fdc8) |
| <a id="u-f913641b07"></a>L117–125 | 回调 | ↳ `test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3bf4b87691"></a>L119 | 函数 | 　↳ `sample(count)` | 按给定张数抽两万个素面磨损值。 | ← [`test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围')`](#u-206f06006c) |
| <a id="u-a1b0ba8b1d"></a>L119 | 回调 | 　　↳ `Array.from({ length: 20000 }) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3231f0fdc8"></a>L120 | 函数 | 　↳ `mean(list)` | 求一组数的平均值，用来核对磨损的分布。 | ← [`test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围')`](#u-206f06006c) |
| <a id="u-437a273fd8"></a>L120 | 回调 | 　　↳ `list.reduce(fn) callback(sum, value)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1a9a25c2eb"></a>L124 | 回调 | 　↳ `list.some(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-b2101c3fb8"></a>L124 | 回调 | 　↳ `list.some(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-c5a462a80e"></a>L124 | 回调 | 　↳ `list.every(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-56292d94dc"></a>L127–152 | 语句 | `test('卡池：活跃池为官方 :1/:2 形态、135 个五星、旧 :3/:4 软退役保留解析且不进池')` | 卡池结构测试用例：断言混池活跃 key 共 784 款且全部为 stage 1 或 2、135 个五星而 active 池内 ultimate 为 0，旧 :3/:4 卡带 retired 标记保留元数据可解析但不在活跃池内，并核对混池与各精选期卡池权重符合新规则。 |  |
| <a id="u-121ed1ec8b"></a>L127–152 | 回调 | ↳ `test('卡池：活跃池为官方 :1/:2 形态、135 个五星、旧 :3/:4 软退役保留解析且不进池') call…()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e5fc882226"></a>L129 | 回调 | 　↳ `all.filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-67062e8017"></a>L130 | 回调 | 　↳ `all.filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-8a9a441cea"></a>L134 | 回调 | 　↳ `all.every(fn) callback(key)` | （内联小回调） |  |
| <a id="u-2eed7d5e74"></a>L140 | 回调 | 　↳ `all.every(fn) callback(key)` | （内联小回调） |  |
| <a id="u-77b5820905"></a>L144 | 回调 | 　↳ `[0.733, 0.21, 0.045, 0.012, 0].forEach(fn) callback(expected, tier)` | （内联小回调） |  |
| <a id="u-e3715385da"></a>L146 | 回调 | 　↳ `all.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-fa16b5b8a5"></a>L147 | 回调 | 　↳ `getPoolKeys(series).map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-40c9e76c7c"></a>L148 | 回调 | 　↳ `base.map(fn) callback(weight, tier)` | （内联小回调） |  |
| <a id="u-2bef1690f1"></a>L150 | 回调 | 　↳ `expected.forEach(fn) callback(value, tier)` | （内联小回调） |  |
| <a id="u-977669a3b5"></a>L154–158 | 语句 | `test('抽卡合并离线回归：tests/test-draw-merge-offline.mjs 全部通过')` | 离线回归集成测试用例：通过子进程运行 tests/test-draw-merge-offline.mjs 离线抽卡合并测试脚本（超时 120 秒），断言脚本正常退出且输出 JSON 包含通过标记。 |  |
| <a id="u-81167bb4b6"></a>L154–158 | 回调 | ↳ `async test('抽卡合并离线回归：tests/test-draw-merge-offline.mjs 全部通过') cal…()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-43cc22b161"></a>L160–172 | 语句 | `test('特殊款式：约一成概率，四种均等，磨损偏低且不超过 50%')` | 用固定随机数抽四万次款式，核对素面约九成、四种特殊款式各约 2.5%，并检查分界处的取值；再核对单抽和百连的特殊款式磨损都不超过 0.5、平均约 0.2。 | → [`share`](#u-a404a65fd9) |
| <a id="u-8fdb0af2bc"></a>L160–172 | 回调 | ↳ `test('特殊款式：约一成概率，四种均等，磨损偏低且不超过 50%') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1de742dd9c"></a>L162 | 回调 | 　↳ `Array.from({ length: 40000 }) callback()` | （内联小回调） |  |
| <a id="u-a404a65fd9"></a>L163 | 函数 | 　↳ `share(finish)` | 某个款式在样本里占的比例。 | ← [`test('特殊款式：约一成概率，四种均等，磨损偏低且不超过 50%')`](#u-43cc22b161) |
| <a id="u-a38e94d266"></a>L163 | 回调 | 　　↳ `styles.filter(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-db7b5421d2"></a>L166 | 回调 | 　↳ `[0, 0.0999999, 0.1, 0.999999].every(fn) callback(unit, index)` | （内联小回调） |  |
| <a id="u-bd68ff249e"></a>L168 | 回调 | 　↳ `Array.from({ length: 20000 }) callback()` | （内联小回调） |  |
| <a id="u-0641922e58"></a>L169 | 回调 | 　↳ `wears.every(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-df7e322d1f"></a>L169 | 回调 | 　↳ `wears.some(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-336ca9381e"></a>L170 | 回调 | 　↳ `wears.reduce(fn) callback(sum, wear)` | （内联小回调） |  |
| <a id="u-8d51ffa474"></a>L174–189 | 语句 | `test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖')` | 真实抽 1000 张并打开全部品质的自动售卖：每张都记有 0–4 的款式，素面全部卖掉，特殊款式全部留下、受保护且磨损不超过 0.5，数量在合理范围内。 | → [`enter`](#u-47bf393e37) [`setBalance`](#u-d37a376004) |
| <a id="u-c811518dc6"></a>L174–189 | 回调 | ↳ `async test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2a53ea2c60"></a>L178 | 回调 | 　↳ `TIERS.map(fn) callback(tier)` | （内联小回调） |  |
| <a id="u-7327acfb34"></a>L181 | 回调 | 　↳ `results.filter(fn) callback({ drawn })` | （内联小回调） |  |
| <a id="u-ce7403424b"></a>L188 | 回调 | 　↳ `state.instances.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-147cb9ae6d"></a>L191–212 | 语句 | `test('钢印号：越小越难出，小号只给特殊款式，两端都抽得到')` | 核对 `rollSerial`：两端能取到 0 和 9999，素面从 100 起，小号份额的分界正确；再按一成特殊款式均匀取样二十万次，和 1.25 次方曲线误差在 2% 内，并且每一百个号的概率逐段变大。 | → [`below`](#u-fa853d2df8) |
| <a id="u-58d6e2c5a2"></a>L191–212 | 回调 | ↳ `test('钢印号：越小越难出，小号只给特殊款式，两端都抽得到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fa853d2df8"></a>L208 | 函数 | 　↳ `below(n)` | 小于 n 的钢印号的概率之和。 | ← [`test('钢印号：越小越难出，小号只给特殊款式，两端都抽得到')`](#u-147cb9ae6d) |
| <a id="u-8a875364cf"></a>L208 | 回调 | 　　↳ `chance.slice(0, n).reduce(fn) callback(sum, value)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-219a31a1de"></a>L210 | 回调 | 　↳ `Array.from({ length: 100 }) callback(_, index)` | （内联小回调） |  |
| <a id="u-66f140fa73"></a>L211 | 回调 | 　↳ `blocks.every(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-9438bc441a"></a>L214–235 | 语句 | `test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')` | 把某期每款卡的 100–8999 都标成已发，再抽 8000 张：同款没有重复，每张都记进 `pass_stamps`，标过的号和 0 都没出现，小号都是受保护的特殊款式，四位数快发完后出现五位数。 | → [`enter`](#u-47bf393e37) [`setBalance`](#u-d37a376004) |
| <a id="u-4a295db061"></a>L214–235 | 回调 | ↳ `async test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a195627a97"></a>L227 | 回调 | 　↳ `results.map(fn) callback(result)` | （内联小回调） |  |
| <a id="u-e54821a31f"></a>L229 | 回调 | 　↳ `drawn.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-8aba84237b"></a>L231 | 回调 | 　↳ `drawn.every(fn) callback({ serial_number: serial })` | （内联小回调） |  |
| <a id="u-5f1a2f41e9"></a>L232 | 回调 | 　↳ `drawn.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-b04f5c8be0"></a>L233 | 回调 | 　↳ `low.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3883ecf7c7"></a>L234 | 回调 | 　↳ `drawn.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f64b40c177"></a>L237–241 | 语句 | `test('钢印号：0 不会抽到，有特殊含义的号十次只留一次')` | 核对 `keepSerial`：0 一律不要，520、1314、叠号和顺子按 0.1 的界线留下，普通号和五位数都要。 |  |
| <a id="u-9e5eaf9865"></a>L237–241 | 回调 | ↳ `test('钢印号：0 不会抽到，有特殊含义的号十次只留一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a819e3b157"></a>L238 | 回调 | 　↳ `[0, 0.05, 0.99].some(fn) callback(unit)` | （内联小回调） |  |
| <a id="u-747d0cd181"></a>L243–258 | 语句 | `test('手动发卡：可以发 0000，同一款的同一个号只能发一次')` | 核对 `givePass`：能发 0000，不改缘元和抽数，图鉴和持有数跟着更新；同款同号再发、款式不对、卡号不对、玩家不存在都报错，失败的不占号。 | → [`enter`](#u-47bf393e37) |
| <a id="u-c7431908a6"></a>L243–258 | 回调 | ↳ `async test('手动发卡：可以发 0000，同一款的同一个号只能发一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0cdebe511c"></a>L260–273 | 语句 | `test('钢印号：改成随机之前按顺序发的号只搬一次')` | 用带旧 `pass_serials` 的临时库执行表结构脚本：旧号 1 到 `last_serial` 搬进 `pass_stamps`，再执行一次不会重复搬。 | → [`stamps`](#u-9705cb6e0b) |
| <a id="u-e1dac47885"></a>L260–273 | 回调 | ↳ `test('钢印号：改成随机之前按顺序发的号只搬一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9705cb6e0b"></a>L267 | 函数 | 　↳ `stamps()` | 列出临时库里 `pass_stamps` 的全部记录，写成「卡面键#号」。 | ← [`test('钢印号：改成随机之前按顺序发的号只搬一次')`](#u-0cdebe511c) |
| <a id="u-7f7f69ec12"></a>L267 | 回调 | 　　↳ `db.prepare("SELECT card_key \|\| '#' \|\| serial AS s FROM pass…(row)` | （与所在语句同范围，说明见其上级） |  |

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

> 农庄接口集成测试文件（test/farm.test.mjs）：连接临时 SQLite 数据库调用真实服务端 farm.js 模块（新版模块化农庄接口）——验证读档自动初始化与钱包同步、publicState 剥离 farm 隐私、好友申请审批与串门偷菜权限、以及加工/游商/合并养殖白名单与 5 道菜开业门槛，更深层引擎守恒测试由离线脚本覆盖。

- 类型 js · 114 行 · 5,351 字节 · blob `8a9ca66c44` · 解析：acorn (module) · 索引单元 26
- 引用：[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/farm.js`](02-backend.md#f-91f4013c4d)、[`app/state.js`](02-backend.md#f-607e749407)、[`data/farm-catalog.json`](08-data.md#f-06002241b1)、[`tests/test-farm-v41-engine.mjs`](#f-11d35240b9)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-cc5727c0b9"></a>L5 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-38596b7e0b"></a>L6 | `node:fs` | `fs` | 外部模块 |
| <a id="u-4cd0392356"></a>L7 | `node:os` | `os` | 外部模块 |
| <a id="u-330228e530"></a>L8 | `node:path` | `path` | 外部模块 |
| <a id="u-77f90e5b03"></a>L9 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-44deb4e4c6"></a>L11 | const | `dir` | 测试临时目录常量 dir：在系统临时目录下创建带 ark-farm-v54- 前缀的唯一文件夹路径，用于存放本次测试创建的隔离 SQLite 数据库文件。 |  |
| <a id="u-4402ea63c0"></a>L12 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-e5933dfabc"></a>L14 | const | `farm` | 动态导入农庄存取与好友模块 `app/farm.js`。 |  |
| <a id="u-ce759cb910"></a>L15 | const | `{ closeDb, one, query }` | 动态导入数据库的 `closeDb`、`one`、`query`。 |  |
| <a id="u-1eaba3c8dd"></a>L16 | const | `{ publicState }` | 动态导入 `publicState`，用来验证主站状态不含农庄。 |  |
| <a id="u-56cc77e269"></a>L18 | const | `catalog` | 测试数值表常量 catalog：同步读取并解析 data/farm-catalog.json 得到的农庄配置数据（用于测试中取作物 id、最大栏位上限等预期参数）。 |  |
| <a id="u-2b4a6ab37e"></a>L20–23 | 语句 | `after(fn)` | 全部测试结束后关闭数据库并删除临时目录。 |  |
| <a id="u-2a403d7f9c"></a>L20–23 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4625395ef3"></a>L25 | let | `seq` | 测试计数器变量 seq：递增编号计数器（初始 0），供测试辅助函数 makePlayer 为每次创建的测试玩家生成互不重复的编号。 |  |
| <a id="u-edc84207ff"></a>L26–34 | 函数 | `async makePlayer(balance = 100000)` | 测试辅助函数 makePlayer：创建一名测试用玩家——递增 seq 生成形如 RI-V54T 加序号的玩家编号，向临时 SQLite 库 players 表插入带初始 balance 的简化 JSON 存档并返回含 player_id 的对象。 | ← [`test('v54 读存档自动初始化农场且主站 publicState 不泄露 farm，种植落库并同步钱包')`](#u-4f27dcbac4) [`test('v54 好友申请审批、串门权限与偷菜熟成校验')`](#u-0dc3e4875d) [`test('v54 新合并动作在服务端白名单内且门槛生效（processing/merchant/livestock/5道菜门槛）')`](#u-1f97cf2565) |
| <a id="u-2c21bef4ef"></a>L35 | 函数 | `session(id)` | 测试辅助函数 session：把玩家编号包装成服务端函数要求的最小会话对象 { player_id: id }，供直接调用农庄接口函数测试。 |  |
| <a id="u-4f27dcbac4"></a>L37–60 | 语句 | `test('v54 读存档自动初始化农场且主站 publicState 不泄露 farm，种植落库并同步钱包')` | 测试用例：验证首次读取农庄时服务端自动初始化 v1（缩放版本 2）存档并落库到 state_json，公开状态 publicState 会剥除 farm 字段不泄露给普通接口，同时验证主钱包与农庄余额一致及播种动作真实扣费落库。 | → [`makePlayer`](#u-edc84207ff) |
| <a id="u-1a86f9638c"></a>L37–60 | 回调 | ↳ `async test('v54 读存档自动初始化农场且主站 publicState 不泄露 farm，种植落库并同步钱包') ca…()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0dc3e4875d"></a>L62–92 | 语句 | `test('v54 好友申请审批、串门权限与偷菜熟成校验')` | 测试用例：验证好友全流程与偷菜权限——非好友不能拜访或偷菜，发送申请后重复发送报错，对方同意后进入双方好友列表，随后验证拜访视图与偷菜需满足成熟条件等限制。 | → [`makePlayer`](#u-edc84207ff) |
| <a id="u-ab566fcdfa"></a>L62–92 | 回调 | ↳ `async test('v54 好友申请审批、串门权限与偷菜熟成校验') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b1840db352"></a>L75 | 回调 | 　↳ `acc.friends.some(fn) callback(row)` | （内联小回调） |  |
| <a id="u-cf041b7fe9"></a>L78 | 回调 | 　↳ `socialA.friends.some(fn) callback(row)` | （内联小回调） |  |
| <a id="u-1f97cf2565"></a>L94–114 | 语句 | `test('v54 新合并动作在服务端白名单内且门槛生效（processing/merchant/livestock/5道菜门槛）')` | 测试用例：验证 v54 合并动作白名单与业务门槛——非白名单旧动作返回「未知的农场操作。」，而加工、游商出售等白名单内动作进入各自参数/库存业务校验，以及客栈最低 5 道可做菜的开业门槛。 | → [`makePlayer`](#u-edc84207ff) |
| <a id="u-736a5f5b8e"></a>L94–114 | 回调 | ↳ `async test('v54 新合并动作在服务端白名单内且门槛生效（processing/merchant/livestock/…()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-19b4f7258b"></a>L100–104 | 回调 | 　↳ `assert.rejects(farm.farmAction(me, { action: 'process'…) ca…(err)` | 白名单测试内的断言回调：验证白名单内的 process 动作传入空参数时返回 HTTP 400 业务校验错误，但错误消息不是「未知的农场操作。」（证明已通过动作白名单进入业务校验）。 |  |
| <a id="u-cb35a55e77"></a>L105–109 | 回调 | 　↳ `assert.rejects(farm.farmAction(me, { action: 'merchant…) ca…(err)` | 白名单测试内的断言回调：验证白名单内的 merchant_sell 动作传入空商品参数时返回 HTTP 400 业务校验错误而非白名单拒绝消息。 |  |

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
- 被引用：[`test/account.test.mjs`](#f-1c8d3be68c)、[`test/market-engine.test.mjs`](#f-ee7c61ab26)、[`test/market.test.mjs`](#f-0e40c5d9ad)

**导出**：[`seeded`](#u-b145cf7dfa)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b145cf7dfa"></a>L2–10 | 函数 | `seeded(seed)` | 按整数种子创建 mulberry32 伪随机数函数，结果可复现。 | ← [`test('单跳不超过上限，加最高手续费仍小于维持保证金率')`](#u-0612311aff) [`test('同样的历史下，涨和跌严格对称（期望为 0）')`](#u-a9f855ed02) [`test('死扛到强平也不会穿仓')`](#u-4aa30a2cf7) [`test('散户一边倒时诱多诱空的比例会偏，但跟着买和反着买都没有正期望')`](#u-ca3fff55f9) [`test('财报夜每天两场，按北京时间 12:30 和 20:30 开始')`](#u-0a0ea21423) |
| <a id="u-b125b4b76e"></a>L4–9 | 回调 | ↳ `(returned fn)()` | 推进内部状态并返回下一个 [0, 1) 伪随机数。 |  |

### `tests/test-draw-merge-offline.mjs` <a id="f-b4bb348da0"></a>

> 抽卡合并离线回归脚本（tests/test-draw-merge-offline.mjs）：零第三方依赖、不连网不碰真实数据库的独立测试——把真实业务模块复制到系统临时目录并配合同快照回滚的内存版 mock 数据库执行 14 项断言（新版卡池、1062 素材、权重、三层款式漏斗、钢印与抽卡上限、自动售卖钱包同步、发卡与公开分享），结束清理临时目录并按结果退出 0/1。

- 类型 js · 572 行 · 30,216 字节 · blob `7ead58a82a` · 解析：acorn (module) · 索引单元 84
- 被引用：[`test/account.test.mjs`](#f-1c8d3be68c)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/config.js`](02-backend.md#f-ac5176d362)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/errors.js`](02-backend.md#f-e9332ddcda)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`app/state.js`](02-backend.md#f-607e749407)、[`app/util.js`](02-backend.md#f-232b5e880d)、[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`data/seed-state.json`](08-data.md#f-8b7f2f70cc)、[`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e)、[`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-eec2f0f27d"></a>L14 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-011f580d57"></a>L15 | `node:fs` | `fs` | 外部模块 |
| <a id="u-002e5ca5fd"></a>L16 | `node:os` | `os` | 外部模块 |
| <a id="u-f44fd843ae"></a>L17 | `node:path` | `path` | 外部模块 |
| <a id="u-11c165aa01"></a>L18 | `node:url` | `fileURLToPath, pathToFileURL` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-90eb345472"></a>L20 | const | `rootDir` | 常量 rootDir：通过 import.meta.url 定位脚本所在目录后向上一级解析得到的仓库根目录绝对路径，用于拼接 data 与 public 资源路径。 |  |
| <a id="u-bcc89ba158"></a>L21 | const | `dataDir` | 常量 dataDir：仓库根目录下 data 子目录的绝对路径，供离线测试读取卡池目录 catalog.json 数据。 |  |
| <a id="u-5577e3f1ca"></a>L22 | const | `passDir` | 常量 passDir：游戏前端静态目录的绝对路径（public 下的版本化游戏子目录），用于离线校验卡面与立绘素材文件是否存在。 |  |
| <a id="u-6d10cfe3fa"></a>L24 | let | `passed` | 测试通过计数器 passed：记录离线测试中成功通过的用例数量（初始 0），每次测试回调不抛错时递增（离线脚本与引擎测试共用同一计数写法）。 |  |
| <a id="u-701aa5a794"></a>L25 | const | `failures` | 失败记录数组 failures：收集测试或截图过程中失败条目名称与原因信息的数组（初始为空），测试结束时用于计算失败数和打印失败详情（离线测试与渲染脚本共用的声明写法）。 |  |
| <a id="u-ed0d1484a6"></a>L26–35 | 函数 | `async test(name, fn)` | 离线测试运行器函数 test：执行单个测试回调 fn——通过则递增 passed 并打印 PASS 与用例名，抛错则把错误信息收入 failures 数组并打印失败堆栈而不立即中断后续用例。 | ← [`try`](#u-8feab78afb) |
| <a id="u-8d342fdd5f"></a>L37–148 | const | `MOCK_DB_JS` | 内存 mock 数据库源码字符串常量 MOCK_DB_JS：一段嵌入的多行 JS 代码文本（定义内存 players/pass_counters/pass_stamps/idempotency 表、快照回滚机制与模拟 SQL 事务查询接口），在离线测试时被写入临时目录的 db.js 替代真实 better-sqlite3 连接。 |  |
| <a id="u-6c1bab7713"></a>L150 | const | `tmpRoot` | 离线抽卡测试的临时目录常量 tmpRoot：在系统临时目录创建带 yyz-draw-merge-test- 前缀的独立文件夹，用于复制真实业务模块和写入内存 mock 数据库，避免污染仓库目录。 |  |
| <a id="u-a9cab86c3d"></a>L151 | let | `exitCode` | 离线测试退出码变量 exitCode：记录测试结束后进程退出状态的变量（初始 0），保留在离线回归测试骨架中用于退出状态控制。 |  |
| <a id="u-8feab78afb"></a>L153–569 | 语句 | `try` | 离线抽卡回归测试主执行块（try...finally）：把真实的抽卡、目录、状态、展示与工具模块复制到系统临时目录，用内存版 mock 数据库替代 SQLite，动态导入后依次运行卡池结构、素材齐全性、权重、款式漏斗、钢印唯一、自动售卖与钱包同步、发卡与公开分享等 14 项断言，finally 中彻底删除临时目录。 | → [`test`](#u-ed0d1484a6) [`urlToPath`](#u-e0f778c4bb) [`countFiles`](#u-a424cfba1e) [`near`](#u-397e5209ed) [`mean`](#u-9f3ea065df) [`makePlayer`](#u-baea22f6b1) …+1 |
| <a id="u-baea22f6b1"></a>L183–192 | 函数 | ↳ `makePlayer(overrides = {}, farmExtra = {})` | 离线测试造人辅助函数 makePlayer：基于克隆的种子存档生成一个带唯一玩家编号和初始钱包/农场的测试玩家并写入内存表 __tables.players，返回该玩家的 session 会话与 playerId。 | ← [`try`](#u-8feab78afb) |
| <a id="u-fab02e051b"></a>L193–195 | 函数 | ↳ `getStored(playerId)` | 离线测试读档辅助函数 getStored：从内存数据库表 __tables.players 中取出指定玩家的 state_json 并 JSON.parse 返回解析后的存档对象。 | ← [`try`](#u-8feab78afb) |
| <a id="u-397e5209ed"></a>L196 | 函数 | ↳ `near(a, b, eps = 1e-9)` | 浮点近似断言函数 near：判断两个浮点数 a 和 b 的绝对差值是否不超过指定容差 eps（默认 1e-9），用于精确比较概率权重。 | ← [`try`](#u-8feab78afb) |
| <a id="u-ba6d22cfe7"></a>L198–247 | 回调 | ↳ `test('新版卡池：784 款活跃官方形态（:1/:2）、56 期、135 适格干员、旧 :3/:4 软退役') c…()` | 离线测试用例：验证新版卡池构成——活跃池为 784 款官方 :1/:2 形态、0 张 ultimate、56 期、core 干员 135 名且旧六星卡软退役保留元数据，并核对每期卡数、官方星级一致性与目录概率常量。 |  |
| <a id="u-20c0c03e36"></a>L204 | 回调 | 　↳ `active.every(fn) callback(k)` | （内联小回调） |  |
| <a id="u-4b205013c0"></a>L205 | 回调 | 　↳ `active.filter(fn) callback(k)` | （内联小回调） |  |
| <a id="u-2d55c6301e"></a>L216 | 回调 | 　↳ `[...rawOps.values()].filter(fn) callback(op)` | （内联小回调） |  |
| <a id="u-f99d3d8de0"></a>L227 | 回调 | 　↳ `rawCatalog.find(fn) callback(x)` | （内联小回调） |  |
| <a id="u-f83142bc81"></a>L228 | 回调 | 　↳ `raw.operators.reduce(fn) callback(sum, op)` | （内联小回调） |  |
| <a id="u-45557e4984"></a>L230 | 回调 | 　↳ `issue.cards.every(fn) callback(k)` | （内联小回调） |  |
| <a id="u-5284c36110"></a>L248–275 | 回调 | ↳ `test('784 活跃卡面 + 旧 278 材质位共 1062 卡面/缩略图/立绘与 794 深度图齐全、URL 带…()` | 素材齐全性测试回调：遍历全部 1062 张目录卡（784 活跃 + 278 旧材质位）断言卡面/立绘/缩略图 URL 均带 v=9 缓存参数且对应文件存在非空，并检查活跃卡深度图、光栅配对卡面以及四个媒体目录的文件数量。 |  |
| <a id="u-e0f778c4bb"></a>L250 | 函数 | 　↳ `urlToPath(u)` | 路径转换辅助函数 urlToPath：把前端相对的素材 URL 去掉 ?v= 版本查询串和开头 ./ 后拼接到游戏前端目录 passDir 上，转换为本地文件系统绝对路径用于 fs 存在性检查。 | ← [`try`](#u-8feab78afb) |
| <a id="u-a424cfba1e"></a>L268 | 函数 | 　↳ `countFiles(sub)` | 目录文件计数函数 countFiles：统计游戏 media 目录下指定子目录（如卡面、缩略图、立绘或深度图目录）中文件的数量。 | ← [`try`](#u-8feab78afb) |
| <a id="u-8ab2d5632e"></a>L274 | 回调 | 　↳ `fs.readdirSync(path.join(passDir, 'media', 'card-art')).fil…(n)` | （内联小回调） |  |
| <a id="u-cdadfd6d3a"></a>L276–290 | 回调 | ↳ `test('概率权重：新普通池无 ultimate，混盒 73.3/21/4.5/1.2/0%，系列 70/27/2.…()` | 概率权重测试用例：验证混盒卡池五档权重为 73.3/21/4.5/1.2/0% 且总和为 1，并逐期校验精选系列池的权重（基础 70/27/2.75/0.25%）在池内缺失的稀有度档位自动归零、其余档位保持基础值。 |  |
| <a id="u-a8a22f9dae"></a>L278 | 回调 | 　↳ `buildPool({}, 0).weights.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-9a20c6fc4b"></a>L279 | 回调 | 　↳ `buildPool({}, 0).weights.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-c26716639e"></a>L281 | 回调 | 　↳ `catalogMod.getPoolKeys(0).map(fn) callback(k)` | （内联小回调） |  |
| <a id="u-86918e3899"></a>L283 | 回调 | 　↳ `keys.map(fn) callback(k)` | （内联小回调） |  |
| <a id="u-eae5d04fa6"></a>L286 | 回调 | 　↳ `raw.map(fn) callback(w, i)` | （内联小回调） |  |
| <a id="u-b845ce7ba4"></a>L286 | 回调 | 　　↳ `cards.some(fn) callback(c)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-945418a2ef"></a>L288 | 回调 | 　↳ `w.every(fn) callback(x, i)` | （内联小回调） |  |
| <a id="u-be694c8020"></a>L291–306 | 回调 | ↳ `test('rollWear 与 rollFinish 分布区间符合仓库口径') callback()` | 磨损与款式分布测试回调：用 2 万/10 万规模的均匀随机样本验证单抽/十连素面磨损均值以及特殊款式磨损不超过 50% 且均值约 0.2，并核对普通特殊款式概率约 10%、四种款式各约 2.5% 的概率分布。 |  |
| <a id="u-d8ac0f3342"></a>L293 | 回调 | 　↳ `Array.from({ length: 20000 }) callback(_, i)` | （内联小回调） |  |
| <a id="u-16f83c8a10"></a>L294 | 回调 | 　↳ `Array.from({ length: 20000 }) callback(_, i)` | （内联小回调） |  |
| <a id="u-2572754feb"></a>L295 | 回调 | 　↳ `Array.from({ length: 20000 }) callback(_, i)` | （内联小回调） |  |
| <a id="u-9f3ea065df"></a>L296 | 函数 | 　↳ `mean(a)` | 均值计算函数 mean：求数值数组所有元素之和除以元素个数的算术平均值，用于对随机抽样结果计算均值。 | ← [`try`](#u-8feab78afb) |
| <a id="u-11e757e9aa"></a>L296 | 回调 | 　　↳ `a.reduce(fn) callback(s, x)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-90e223bf36"></a>L297 | 回调 | 　↳ `single.every(fn) callback(w)` | （内联小回调） |  |
| <a id="u-beae3a6263"></a>L298 | 回调 | 　↳ `many.every(fn) callback(w)` | （内联小回调） |  |
| <a id="u-fba6de5d00"></a>L301 | 回调 | 　↳ `spec.every(fn) callback(w)` | （内联小回调） |  |
| <a id="u-2660e27ca8"></a>L303 | 回调 | 　↳ `Array.from({ length: 100000 }) callback(_, i)` | （内联小回调） |  |
| <a id="u-492f47db18"></a>L304 | 回调 | 　↳ `fs.filter(fn) callback(x)` | （内联小回调） |  |
| <a id="u-696f83d400"></a>L305 | 回调 | 　↳ `fs.filter(fn) callback(x)` | （内联小回调） |  |
| <a id="u-2a6da253aa"></a>L308–346 | 回调 | ↳ `test('rollStyle 三层漏斗：仅六星精二/阿米娅精二隐藏，C 档 H=5%，猩红殿堂各半，其余 90% 素…()` | 隐藏款漏斗测试回调：验证 isHiddenEligible 只对六星精二和阿米娅精二为真，非特殊分支恒为素面，特殊分支内满足资格的卡按 5% 出隐藏（猩红与殿堂各半），其余分配给四档普通特殊款式。 |  |
| <a id="u-16cb46413d"></a>L348–359 | 回调 | ↳ `test('随机钢印 rollSerial / keepSerial：小号只给特殊款、0000 抽不到、吉利号低保留率…()` | 钢印号抽取测试用例：验证普通素面卡钢印号落在 100–9999 区间而特殊款可从 0 起，0000 保留函数 keepSerial 恒不保留以及 520/1314 等吉利号只在低概率档位被保留。 |  |
| <a id="u-ccbc8be362"></a>L361–376 | 回调 | ↳ `test('本地 finishOf / finishNameOf：默认素面、按官方星级模板查款式、大隐藏显示猩红/殿堂…()` | 款式名映射测试回调：验证前端纯函数 finishOf 读取实例 finish（缺失或无效为 0）以及 finishNameOf 按官方星级分组查表返回对应款式名（5 星星轨、6 星星轨/熔金、4 星光栅等）且隐藏款优先显示猩红或殿堂。 |  |
| <a id="u-64b183b8e0"></a>L378–404 | 回调 | ↳ `async test('draw() 全流程：钱包 balance/farm.yuan 同步、剔除 farm、扣费、finish …()` | 抽卡全流程测试回调：模拟 100 连抽验证返回 100 条结果、扣费 1000 且钱包 balance 与 farm.yuan 同步减少并落库、响应中剔除 farm 字段、每次抽卡结果都带合法 finish 与 hidden（隐藏款普通 finish 为 0），并测试相同 request_id 幂等回放与不同内容 409 冲突。 |  |
| <a id="u-12226585ea"></a>L406–453 | 回调 | ↳ `async test('自动售卖：特殊款式不被回收、普通素面按规则回收并回款同步 farm.yuan、六星默认不卖') callb…()` | 自动售卖规则测试回调：在压测关闭混盒上限并开启普通档自动回收后，验证普通素面被自动卖出回款同步到钱包、特殊款式不被回收且受保护、未启用档位与六星默认不被售卖，以及非法设置被拒绝。 |  |
| <a id="u-08700ae2c5"></a>L430 | 回调 | 　↳ `res.results.filter(fn) callback(r)` | （内联小回调） |  |
| <a id="u-ce00ee9c28"></a>L432 | 回调 | 　↳ `plainCommonSold.every(fn) callback(r)` | （内联小回调） |  |
| <a id="u-146fe455da"></a>L433 | 回调 | 　↳ `res.results.filter(fn) callback(r)` | （内联小回调） |  |
| <a id="u-98f35a7f30"></a>L435 | 回调 | 　↳ `specialInResults.every(fn) callback(r)` | （内联小回调） |  |
| <a id="u-40e4641ad5"></a>L436 | 回调 | 　↳ `specialInResults.every(fn) callback(r)` | （内联小回调） |  |
| <a id="u-83debc6a78"></a>L437 | 回调 | 　↳ `res.results.filter(fn) callback(r)` | （内联小回调） |  |
| <a id="u-d56f116664"></a>L438 | 回调 | 　↳ `hiddenInResults.every(fn) callback(r)` | （内联小回调） |  |
| <a id="u-93293e8154"></a>L439 | 回调 | 　↳ `hiddenInResults.every(fn) callback(r)` | （内联小回调） |  |
| <a id="u-3c1d7bf97a"></a>L441 | 回调 | 　↳ `stored.instances.filter(fn) callback(it)` | （内联小回调） |  |
| <a id="u-2b4eed2f61"></a>L444 | 回调 | 　↳ `res.results.reduce(fn) callback(s, r)` | （内联小回调） |  |
| <a id="u-ff9c271a48"></a>L455–469 | 回调 | ↳ `async test('混盒 180 抽上限：原站提示文案、抽满后精选池仍可抽、非 featured 期拒绝') callback()` | 混盒 180 抽上限测试用例：验证混盒抽数接近 180 上限时多抽请求按剩余额度报中文提示、抽满后再抽被拒绝，但精选池（如第 27 期）不受混盒上限影响可正常抽取，而非 featured 开放列表的期号会被拒绝。 |  |
| <a id="u-54254c36f1"></a>L458 | 回调 | 　↳ `assert.rejects(draw(session, { series: 0, mode: 'many'…) ca…(e)` | （内联小回调） |  |
| <a id="u-1e01656de4"></a>L462 | 回调 | 　↳ `assert.rejects(draw(session, { series: 0, mode: 'singl…) ca…(e)` | （内联小回调） |  |
| <a id="u-687935301c"></a>L466 | 回调 | 　↳ `s.results.every(fn) callback(r)` | （内联小回调） |  |
| <a id="u-4ec9fcc071"></a>L468 | 回调 | 　↳ `assert.rejects(draw(session, { series: 2, mode: 'singl…) ca…(e)` | （内联小回调） |  |
| <a id="u-adac4791d1"></a>L471–492 | 回调 | ↳ `async test('随机钢印唯一性：已发号不再发、快发完扩 range 出五位数、0000 不出') callback()` | 钢印号唯一性测试用例：预先在内存表占满某精选期 100–8999 的大量四位号后连续抽卡，断言发出的新钢印号与历史不重复且正常扩展到五位数区间、小号保底与 0000 规则生效。 |  |
| <a id="u-652a84374a"></a>L484 | 回调 | 　↳ `results.map(fn) callback(r)` | （内联小回调） |  |
| <a id="u-312de5219a"></a>L486 | 回调 | 　↳ `seen.map(fn) callback(it)` | （内联小回调） |  |
| <a id="u-49641c8f66"></a>L488 | 回调 | 　↳ `seen.every(fn) callback(it)` | （内联小回调） |  |
| <a id="u-54095853c5"></a>L489 | 回调 | 　↳ `seen.every(fn) callback(it)` | （内联小回调） |  |
| <a id="u-fbf1349714"></a>L490 | 回调 | 　↳ `seen.some(fn) callback(it)` | （内联小回调） |  |
| <a id="u-f0fa5f65ee"></a>L491 | 回调 | 　↳ `seen.filter(fn) callback(it)` | （内联小回调） |  |
| <a id="u-b20fb9aa8b"></a>L491 | 回调 | 　↳ `seen.filter((it) => it.serial_number < 100).every(fn) callb…(it)` | （内联小回调） |  |
| <a id="u-c0938f3cbd"></a>L494–518 | 回调 | ↳ `async test('givePass 手动发卡：可发 0000 特殊款全新、扣号原子唯一、失败回滚不占号不扣钱') callb…()` | givePass 手动发卡测试回调：验证手动发卡可指定钢印号 0 和特殊款式、不扣玩家余额，重复钢印号或非法款式抛 409/400 并整体回滚不占号，以及手动发隐藏款时正确记录 hidden_unlocked 历史解锁字段。 |  |
| <a id="u-b0f7e454e9"></a>L503 | 回调 | 　↳ `assert.rejects(givePass(playerId, 'char_002_amiya:3', …) ca…(e)` | （内联小回调） |  |
| <a id="u-5e1fae9cfa"></a>L504 | 回调 | 　↳ `assert.rejects(givePass(playerId, 'char_002_amiya:3', …) ca…(e)` | （内联小回调） |  |
| <a id="u-1b42b577f6"></a>L520–529 | 回调 | ↳ `async test('setNickname 保留可用并同步 farm.yuan') callback()` | 昵称兼容测试回调：验证 setNickname 修改昵称成功并同步到存档 nickname 字段、返回给前端的状态不含 farm 数据，同时玩家的农庄钱包 farm.yuan 与主钱包 balance 保持一致。 |  |
| <a id="u-48377aeab8"></a>L531–566 | 回调 | ↳ `async test('公开分享 showcase：5 档排序、返回 finish/prism/pair 且不泄露邮箱、免登录可读…()` | 公开展示测试回调：验证默认展示自动选择磨损最低的实例，手动设置展示后返回对应卡与 finish/prism/pair 字段、大隐藏实例借用棱彩材质图但星数仍是官方 5 星，返回内容不泄露邮箱等账号信息。 |  |
| <a id="u-f761175265"></a>L571 | 语句 | `console.log(JSON.stringify({ ok: failures.length ==…)` | 离线测试结束汇总输出：向标准输出打印 JSON 格式的测试总结（ok 是否全部通过、passed 通过数、failed 失败数及 failures 失败详情列表），供外部工具或集成测试解析。 |  |
| <a id="u-e6a86ee292"></a>L572 | 语句 | `process.exit(failures.length ? 1 : 0)` | 离线测试进程退出语句：当 failures 数组长度大于 0（有失败用例）时以退出码 1 结束当前 Node 进程，全部通过时以退出码 0 正常退出。 |  |

### `tests/test-farm-v41-engine.mjs` <a id="f-11d35240b9"></a>

> 模块化农庄引擎离线测试脚本（tests/test-farm-v41-engine.mjs）：零依赖离线测试——在 Node vm 沙箱内直接加载 app/farm-engine 下 5 个真实引擎文件（数值表与服务端一致），检查北京时间 04:00 日切与任务确定性、品质 70/22/8 分布与变异独立池、加工高级标签优先及守恒、养殖上限/升级计时、批次接待/用餐 5 秒/流失惩罚和游商与饮品配餐规则。

- 类型 js · 451 行 · 23,563 字节 · blob `b9ce615fc9` · 解析：acorn (module) · 索引单元 148
- 被引用：[`test/farm.test.mjs`](#f-2992658507)
- 引用：[`app/farm.js`](02-backend.md#f-91f4013c4d)、[`data/farm-catalog.json`](08-data.md#f-06002241b1)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-da3324b1a1"></a>L8 | `node:fs` | `fs` | 外部模块 |
| <a id="u-0a31ed9711"></a>L9 | `node:path` | `path` | 外部模块 |
| <a id="u-70a5e5d391"></a>L10 | `node:vm` | `vm` | 外部模块 |
| <a id="u-00af592273"></a>L11 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-488c1699c2"></a>L13 | const | `rootDir` | 常量 rootDir：通过 import.meta.url 定位脚本所在目录后向上一级解析得到的仓库根目录绝对路径，用于拼接 data 与 public 资源路径。 |  |
| <a id="u-cd6db07b2e"></a>L14 | const | `catalog` | 农庄测试数值表常量 catalog：读取 data/farm-catalog.json 解析得到的数值表对象，在离线引擎测试中读取加工单份耗时等配置。 |  |
| <a id="u-612aeda5b4"></a>L17–20 | 函数 | `byId(list, id)` | 测试内辅助函数 byId：在给定对象数组 list 中遍历查找 id 字段等于目标值的那一项，找到返回对象，找不到返回 null。 |  |
| <a id="u-cbd18887fe"></a>L21–23 | 函数 | `productName(id)` | 测试辅助函数 productName：从数值表 catalog.PRODUCTS 中查询物品 id 对应的中文名称，查不到时返回 id 本身。 |  |
| <a id="u-be088ce75b"></a>L24–28 | 函数 | `getLevel(xp, thresholds)` | 函数 getLevel：根据经验值 xp 在递增等级门槛数组 thresholds 中计算等级（从 1 级起，满足第 i 项门槛则至少为 i+1 级），测试文件中也有一份相同实现。 |  |
| <a id="u-365271b5eb"></a>L29–40 | 函数 | `getRating(rep)` | 测试内评级辅助函数 getRating：根据声望 rep 对照数值表 RATINGS 评级门槛计算当前评级下标与名称、下一档名称及 0–1 进度和带正负号的进度值。 |  |
| <a id="u-1cd44cbe8d"></a>L42 | const | `sandbox` 键：`window` `console` `Math` `Date` `JSON` | 测试沙箱常量 sandbox：构造 Node vm 沙箱的全局对象，向 window.YYZ_DATA 注入农庄数值表与 byId/getLevel/getRating/productName 辅助函数，并挂载 console、Math、Date、JSON 运行环境。 |  |
| <a id="u-17bb3c80bb"></a>L43 | 语句 | `sandbox.globalThis =` | 沙箱全局对象对齐语句：把沙箱对象的 globalThis 指向 sandbox 自身，使 vm 内运行的引擎代码中访问全局对象的行为与浏览器环境一致。 |  |
| <a id="u-aded382cea"></a>L44 | 语句 | `vm.createContext(sandbox)` | 沙箱上下文初始化语句：调用 vm.createContext(sandbox) 把配置好的普通对象转成可在其中运行脚本的独立 V8 沙箱上下文。 |  |
| <a id="u-89217f6088"></a>L45–47 | 语句 | `for (… of ['engine-state.js', 'engine-farm.js', '…)` | 引擎文件加载循环：依次读取 app/farm-engine 目录下 5 个引擎模块文件源码并用 vm.runInContext 加载进测试沙箱，拼出完整的共享农庄引擎。 |  |
| <a id="u-0918117ce6"></a>L48 | const | `E` | 引擎对象常量 E：取出测试沙箱 window 上挂载好的共享规则引擎对象 YYZ_ENGINE，供后续所有规则与不变量测试调用。 |  |
| <a id="u-2908609064"></a>L49 | const | `C` | 常量 C：引用农庄数值目录 catalog 中的全局数值配置节 CONFIG（初始资金、生长/照料参数、扩建上限与成本等）。 |  |
| <a id="u-9542bdc57e"></a>L50 | const | `I` | 客栈配置常量 I：引用农庄数值表 catalog 中的客栈配置节 INN，用于测试中读取批次人数上下限等参数。 |  |
| <a id="u-dd257a89a0"></a>L52–55 | 语句 | `E.dayKey =` | 测试用北京时间 dayKey 覆盖：把沙箱引擎的 E.dayKey 覆盖为固定按 UTC+8（北京时间）扣除每日重置小时（默认 4 点）计算日期键的函数，消除测试宿主机本地时区差异影响。 |  |
| <a id="u-1b39a43bb7"></a>L52–55 | 函数 | ↳ `E.dayKey(ms)` | 测试用北京时间 dayKey 覆盖：把沙箱引擎的 E.dayKey 覆盖为固定按 UTC+8（北京时间）扣除每日重置小时（默认 4 点）计算日期键的函数，消除测试宿主机本地时区差异影响。 | ← [`d359`](#u-3d99173459) [`d400`](#u-c99478004e) |
| <a id="u-c139cea27e"></a>L57 | let | `passed` | 测试通过计数器 passed：记录离线测试中成功通过的用例数量（初始 0），每次测试回调不抛错时递增（离线脚本与引擎测试共用同一计数写法）。 |  |
| <a id="u-7606902906"></a>L58 | const | `failures` | 失败记录数组 failures：收集测试或截图过程中失败条目名称与原因信息的数组（初始为空），测试结束时用于计算失败数和打印失败详情（离线测试与渲染脚本共用的声明写法）。 |  |
| <a id="u-aa3ceb1e06"></a>L59–62 | 函数 | `ok(cond, name)` | 断言辅助函数 ok：若条件 cond 为真则把成功计数器 passed 加 1，否则把测试名称 name 加入失败列表 failures。 | ← [`invariant`](#u-554f07f2b7) [`ok(d359 === '2026-12-27' && d400 === '2026…)`](#u-25f04250a1) [`ok(JSON.stringify(tA) === JSON.stringify(t…)`](#u-6b682a6916) [`ok(tA.length === 6 && tA.every(t => [15, 2…)`](#u-26acd77eae) [`ok(orphan.length === 0)`](#u-9570183d3c) [`ok(runs.slice(1, -1).every(r => r.n === C.…)`](#u-75d6b5a2d6) …+29 |
| <a id="u-554f07f2b7"></a>L63–78 | 函数 | `invariant(st, label)` | 品质守恒核心校验函数 invariant：全面检查存档中库存为非负整数、各物品精良加优质标签数不超过库存总数、变异库存为非负整数且主钱包缘元为非负整数，发现违反就通过 ok 记录失败详情。 | → [`ok`](#u-aa3ceb1e06)<br>← [`invariant(st)`](#u-3c9b0db47c) [`invariant(st)`](#u-1d9cdefb5f) [`invariant(st)`](#u-1aa6b87d90) [`{ block }`](#u-5b781d3139) [`{ block }`](#u-ef2d88d005) [`{ block }`](#u-173de40ccd) …+1 |
| <a id="u-3d99173459"></a>L81 | const | `d359` | 日切前时间常量 d359：计算北京时间 2026-12-28 凌晨 03:59:59 对应经引擎 dayKey 转换后的业务日期字符串。 | → [`E.dayKey`](#u-1b39a43bb7) |
| <a id="u-c99478004e"></a>L82 | const | `d400` | 日切后时间常量 d400：计算北京时间 2026-12-28 凌晨 04:00:00 对应经引擎 dayKey 转换后的业务日期字符串。 | → [`E.dayKey`](#u-1b39a43bb7) |
| <a id="u-25f04250a1"></a>L83 | 语句 | `ok(d359 === '2026-12-27' && d400 === '2026…)` | 04:00 日切断言：验证北京时间凌晨 3:59:59 的业务日期仍是前一天（2026-12-27），而到 4:00:00 整点已翻为当天（2026-12-28）。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-01fd2f2ff6"></a>L86 | const | `tA` | 同日任务抽取常量 tA：对固定日期键 2026-12-28 第一次调用 E.rollDailyTasks 得到的当日任务列表。 |  |
| <a id="u-b5d51efc76"></a>L87 | const | `tB` | 同日任务重抽常量 tB：对同一个日期键 2026-12-28 再次调用 E.rollDailyTasks 得到的任务列表，用于验证确定性。 |  |
| <a id="u-6b682a6916"></a>L88 | 语句 | `ok(JSON.stringify(tA) === JSON.stringify(t…)` | 日任务确定性断言：比较两次对同一日期调用 rollDailyTasks 的结果 JSON 序列化字符串完全相等，证明每日任务抽取按日种子可复现。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-26acd77eae"></a>L89 | 语句 | `ok(tA.length === 6 && tA.every(t => [15, 2…)` | 任务数量与奖励档位断言：验证每日任务列表恰好 6 条，且每条任务奖励金额属于按难度划分的 15、25、40 三档之一。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-b6c2b2ae50"></a>L89 | 回调 | ↳ `tA.every(fn) callback(t)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-56a58c1411"></a>L90 | const | `poolKeys` | 任务池 key 集合常量 poolKeys：把数值表 TASK_POOL 中所有任务定义的唯一 key 收集成 Set 集合。 |  |
| <a id="u-e274f08c33"></a>L90 | 回调 | ↳ `catalog.TASK_POOL.map(fn) callback(t)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-eb7ee423c6"></a>L91 | const | `triggered` | 已触发任务类型集合常量 triggered：记录扫描引擎源码找到的有实际进度触发点的任务 key 的 Set 集合（初始为空）。 |  |
| <a id="u-1311b33f06"></a>L92–95 | 语句 | `for (… of fs.readdirSync(path.join(rootDir, 'app'…)` | 进度触发点扫描循环：遍历 app/farm-engine 目录下所有引擎文件源码，用正则找出所有 progressTask(state, 'key') 调用中的任务 key 并加入 triggered 集合。 |  |
| <a id="u-81e1f1833e"></a>L96 | const | `orphan` | 孤儿任务过滤常量 orphan：筛选出配置在任务池 TASK_POOL 里、但所有引擎源码中都没有触发进度点（progressTask 未引用）的任务 key 列表。 |  |
| <a id="u-d0130cbd3d"></a>L96 | 回调 | ↳ `[...poolKeys].filter(fn) callback(k)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9570183d3c"></a>L97 | 语句 | `ok(orphan.length === 0)` | 任务触发完整性断言：验证孤儿任务列表为空（orphan.length 为 0），确保任务池里配置的每一个任务都有对应的引擎行为能够推进进度。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-699e155360"></a>L100 | const | `baseMs` | 测试基准时间常量 baseMs：固定解析 2027-01-04T00:00:00Z 的毫秒时间戳，作为季节轮换周期测试的起点日期。 |  |
| <a id="u-9e827d4067"></a>L101 | const | `sIds` | 季节 id 序列数组 sIds：收集连续多个日期经 rollDailyClimate 计算出的每日季节 id 的有序数组（初始为空）。 |  |
| <a id="u-665301d997"></a>L102–105 | 语句 | `for` | 季节序列采样循环：连续取四个季节周期加 2 天的日期字符串调用 rollDailyClimate 并把每天对应的季节 id 依次压入 sIds 数组。 |  |
| <a id="u-25d37e7c3b"></a>L106 | const | `runs` | 季节连续段统计数组 runs：用于把按日季节序列合并成连续相同季节段的数组（每项记录 { id, n }，初始为空）。 |  |
| <a id="u-f96c4f50b8"></a>L107–110 | 语句 | `for (… of sIds)` | 连续季节段合并循环：遍历每日季节 id 列表，若与上一段季节相同则该段天数 n 加 1，否则新开一个长度为 1 的季节段。 |  |
| <a id="u-75d6b5a2d6"></a>L111 | 语句 | `ok(runs.slice(1, -1).every(r => r.n === C.…)` | 季节周期断言：验证除去首尾可能不完整的首末段外，中间每个连续季节段的天数都恰好等于配置的 seasonDays（证明季节按固定周期定时轮换）。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-7fdf86f984"></a>L111 | 回调 | ↳ `runs.slice(1, -1).every(fn) callback(r)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2939de04d1"></a>L114 | const | `now` | 测试当前时间常量 now：记录测试运行时刻的本地时间戳 Date.now() 毫秒值，供初始化和模拟操作时间使用。 |  |
| <a id="u-c9894ab563"></a>L115 | const | `st` | 初始测试存档常量 st：调用引擎 E.createInitialState(now) 创建的一份基准农庄初始存档对象，后续多个规则测试在其基础上修改验证。 |  |
| <a id="u-cd79e572f7"></a>L116 | 语句 | `st.yuan =` | 测试资金设置语句：把测试存档的缘元余额 st.yuan 直接设为 200000，为后续反复播种、扩建与升级测试提供充足资金。 |  |
| <a id="u-3e27eb08a6"></a>L117 | 语句 | `ok(!!st.quality && !!st.mutant && !!st.upg…)` | 初始字段断言：验证新建存档包含品质标签 quality、变异池 mutant、升级状态 upgrades、施工 builds、队列 queue 以及每日 6 条庄务任务等 v41 新增结构。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-42ab62b75d"></a>L118 | let | `mutTotal` | 变异累计变量 mutTotal：记录连续多次收获测试中累计获得的变异材料总份数（初始 0），用于验证独立变异池累加。 |  |
| <a id="u-7702b0d919"></a>L119–127 | 语句 | `for` | 反复收获压测循环：连续执行 300 次强制成熟的糯米播种与 E.harvest 收获，检查每次均成功并累计变异产出到 mutTotal，检验品质与变异结算稳定性。 | → [`okNoSilent`](#u-79588fd25c) |
| <a id="u-79588fd25c"></a>L128 | 函数 | `okNoSilent(cond)` | 断言辅助函数 okNoSilent：当传入条件 cond 为假时向 failures 数组记录一条收获不应失败的问题信息，避免静默吞掉收获失败。 | ← [`for`](#u-7702b0d919) |
| <a id="u-3c9b0db47c"></a>L129 | 语句 | `invariant(st)` | 品质守恒断言调用：在 300 次收获后调用 invariant 检查存档 st 中普通库存减去品质标签库存不小于 0 且非负等品质守恒约束。 | → [`invariant`](#u-554f07f2b7) |
| <a id="u-734d7ccbda"></a>L130 | 语句 | `ok(mutTotal > 0 && st.mutant.nuomi === mut…)` | 变异池断言：验证累计获得的变异材料数量大于 0，且存档独立变异池中的糯米变异库存 st.mutant.nuomi 恰好等于累计变异总数。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-3aab8119eb"></a>L133 | const | `sp` | 品质拆分样本常量 sp：调用 E.qualitySplit 对 20000 件产出进行一次性品质随机拆分得到的 { plain, fine, premium } 结果对象。 |  |
| <a id="u-cd7dfde991"></a>L134 | 语句 | `ok(Math.abs(sp.plain / 20000 - 0.70) < 0.0…)` | 品质概率分布断言：用 20000 件大样本验证普通、精良、优质三档占比分别接近 70%、22%、8%（允许误差 ±3% / ±2%）。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-060cc20113"></a>L137 | 语句 | `st.inventory.corn =` | 测试库存设置语句：把测试存档中的玉米库存直接设为 20 件，准备验证加工队列的品质标签扣减。 |  |
| <a id="u-ee79c87a25"></a>L138 | 语句 | `st.quality.corn =` | 测试品质标签设置语句：把测试玉米的品质标签手动设为精良 5 件、优质 3 件（其余为普通无标签），用于验证高级料优先加工规则。 |  |
| <a id="u-3151f08f6d"></a>L139 | const | `pr` | 加工入队调用常量 pr：调用 E.processItem 把全部 20 件玉米投入加工队列并返回引擎返回的操作结果对象。 |  |
| <a id="u-66c0f731dc"></a>L140 | 语句 | `ok(pr.ok && st.inventory.corn === 0 && Arr…)` | 加工入队结果断言：验证玉米加工成功返回 ok、库存玉米扣减为 0 且加工队列 processQueue 中恰好新增 1 条工单。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-7d174f51a1"></a>L141 | 语句 | `ok(st.processQueue[0].premium === 3 && st.…)` | 高级标签优先消耗断言：验证入队工单上记录的优质标签为 3、精良标签为 5，证明所有高级品质标签被优先投入加工。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-f70b45482c"></a>L142 | const | `beforeCg` | 加工产物前置库存常量 beforeCg：记录加工完成前仓库中半成品玉米粉（corn_g）已有的库存数量，用于差值比对。 |  |
| <a id="u-d430c0c0ce"></a>L143 | 语句 | `E.tick(st)` | 加工中途推进语句：把引擎时间向前推进 1000ms 调用 E.tick，模拟加工尚未完成的中间时刻。 |  |
| <a id="u-a08e618665"></a>L144 | 语句 | `ok((st.inventory.corn_g \|\| 0) === beforeCg)` | 加工非即时完成断言：验证在工单耗时未完成前调用 tick 不会把半成品提前放入仓库（产物库存保持 beforeCg 不变）。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-11641655ed"></a>L145 | 语句 | `E.tick(st)` | 加工到期推进语句：把引擎时间推进到全部 20 份加工工单理论总耗时之后再调用 E.tick，触发队列全部完工结算。 |  |
| <a id="u-a6d31ca357"></a>L146 | const | `cq` | 产物品质记录常量 cq：读取完工后仓库中半成品 corn_g 对应的品质标签记录对象（缺省为 0）。 |  |
| <a id="u-a4efa3b3c8"></a>L147 | 语句 | `ok((st.inventory.corn_g \|\| 0) === beforeCg…)` | 批量加工完工断言：验证时间到点后 20 份产物按 1:1 全部入库且加工队列清空，同时产物的精良 5、优质 3 品质标签完整无损地随料转移。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-1d9cdefb5f"></a>L148 | 语句 | `invariant(st)` | 加工后守恒断言：再次调用 invariant 验证批量加工结算完成后仓库品质标签数量仍满足守恒约束。 | → [`invariant`](#u-554f07f2b7) |
| <a id="u-e7052f462b"></a>L151 | const | `mutantDish` | 变异特菜常量 mutantDish：从菜品表中按 id mutantnuomici 查找出需要消耗变异糯米原料的指定菜品配置对象。 |  |
| <a id="u-d896cf9f43"></a>L151 | 回调 | ↳ `catalog.DISHES.find(fn) callback(d)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-796cdb1fe2"></a>L152 | 语句 | `st.mutant.nuomi =` | 变异库存设置语句：把测试存档中糯米的独立变异库存设为 10 件。 |  |
| <a id="u-70685ec937"></a>L153 | 语句 | `st.inventory.nuomi_g =` | 普通原料库存设置语句：把测试存档中糯米粉的普通仓库库存设为 50 件以满足变异特菜的普通原料需求。 |  |
| <a id="u-7e01afbea2"></a>L154 | 语句 | `ok(E.hasNeed(st, mutantDish))` | 变异配方可制作断言：验证仓库拥有充足普通原料和变异材料时，引擎判断函数 E.hasNeed 对变异特菜返回可制作（true）。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-a834087207"></a>L155 | const | `usedM` | 变异配方扣料调用常量 usedM：调用 E.takeNeed 按变异特菜配方实际扣减一次库存，返回本次消耗的用量与品质加成统计对象。 |  |
| <a id="u-f5a8b72772"></a>L156 | 语句 | `ok(st.mutant.nuomi === 8 && usedM && Numbe…)` | 变异扣料守恒断言：验证制作一份变异特菜后独立变异池中的糯米从 10 扣减到 8（扣 2 件），并且返回了有限数值的品质加成百分比 bonusPct。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-fd8f86b922"></a>L159 | 语句 | `st.farmXp =` | 测试经验值批量设置语句：一次性把测试存档的农场、牧场、鱼塘经验设为 5000、客栈声望设为 2000，使后续扩建升级测试满足高等级门槛（多个相近测试语句共享代码行哈希）。 |  |
| <a id="u-059c9d9196"></a>L159 | 语句 | `st.ranchXp =` | 测试经验值批量设置语句：一次性把测试存档的农场、牧场、鱼塘经验设为 5000、客栈声望设为 2000，使后续扩建升级测试满足高等级门槛（多个相近测试语句共享代码行哈希）。 |  |
| <a id="u-c17630e7b0"></a>L159 | 语句 | `st.pondXp =` | 测试经验值批量设置语句：一次性把测试存档的农场、牧场、鱼塘经验设为 5000、客栈声望设为 2000，使后续扩建升级测试满足高等级门槛（多个相近测试语句共享代码行哈希）。 |  |
| <a id="u-dad585b5cf"></a>L159 | 语句 | `st.innRep =` | 测试经验值批量设置语句：一次性把测试存档的农场、牧场、鱼塘经验设为 5000、客栈声望设为 2000，使后续扩建升级测试满足高等级门槛（多个相近测试语句共享代码行哈希）。 |  |
| <a id="u-8638adae78"></a>L160 | 语句 | `for` | 批量扩建畜栏循环：连续调用 10 次 E.expand 尝试扩建畜栏，用于验证扩建数量不会超过配置的最大栏位上限。 |  |
| <a id="u-c79a9ea309"></a>L161 | 语句 | `for` | 批量扩建鱼塘循环：连续调用 10 次 E.expand 尝试扩建鱼塘，用于验证鱼塘数量上限限制生效。 |  |
| <a id="u-6fa60db400"></a>L162 | 语句 | `for` | 批量扩建田地循环：连续调用 10 次 E.expand 尝试扩建农场地块，用于验证地块数量上限限制生效。 |  |
| <a id="u-673a646cca"></a>L163 | 语句 | `E.tick(st)` | 扩建施工完工推进语句：调用 E.tick 并把时间推进到一块扩建施工时长加 5 秒之后，使已排期的扩建工程全部完工生效。 | → [`D_buildMs`](#u-992065dec4) |
| <a id="u-992065dec4"></a>L164 | 函数 | `D_buildMs()` | 测试辅助函数 D_buildMs：从数值表 catalog 中读取田块扩建配置项 EXPAND.plot 的施工时长 buildMs（毫秒）并返回。 | ← [`E.tick(st)`](#u-673a646cca) |
| <a id="u-f18f980879"></a>L165 | 语句 | `ok(st.pens.length === C.maxPens && st.pond…)` | 扩建上限断言：验证经过超量扩建和施工结算后，畜栏数、鱼塘数与地块数分别严格等于配置最大值 maxPens、maxPonds 和 maxPlots。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-6590b44e58"></a>L168 | const | `up1` | 客栈升级调用常量 up1：调用 E.startUpgrade 发起一次客栈升级并保存返回结果对象（含 ok 与提示信息）。 |  |
| <a id="u-37a3edf954"></a>L169 | 语句 | `ok(up1.ok && Number.isFinite(st.upgrades.i…)` | 升级计时有效性断言：验证客栈升级发起成功且升级状态中的完工时间戳 busyUntil 是大于当前时间 now 的有限数值（未发生计时异常）。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-e6e491edfc"></a>L170 | const | `up2` | 第二次升级调用常量 up2：在客栈已经处于升级施工中的状态下再次调用 E.startUpgrade 发起同项升级，返回被拒绝的操作结果对象。 |  |
| <a id="u-81e3ca57c0"></a>L171 | 语句 | `ok(!up2.ok)` | 重复升级拦截断言：验证客栈施工尚未完成时再次发起升级返回 ok:false（拒绝并发重复施工）。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-bbfafa2f63"></a>L172 | 语句 | `E.tick(st)` | 升级完工推进语句：把引擎时间推进到客栈当前施工的完工时间 busyUntil 之后 1 秒并调用 E.tick，使客栈升级完成。 |  |
| <a id="u-3f44e0cc6d"></a>L173 | 语句 | `ok(st.upgrades.inn.level === 1 && E.innSlo…)` | 客栈升级收益断言：验证施工结束后客栈等级升到 1 级、可用座位数变为配置表第一级的 slots 值，且小费加成比例 tipPct 大于 0。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-5a7b830c36"></a>L176–178 | 语句 | `for (… of catalog.DISHES)` | 备货材料循环：遍历全部菜品配方，把每道菜所需普通原料的数量按 30 份库存补进测试存档 inventory，确保营业批次测试食材充足。 |  |
| <a id="u-a08dd99c7c"></a>L179 | const | `bStart` | 开始营业调用常量 bStart：调用 E.startBatch 在充足备货下开启一轮客栈营业，保存返回的操作结果对象。 |  |
| <a id="u-20ccf238a2"></a>L180 | 语句 | `ok(bStart.ok && st.daily.batch.total >= I.…)` | 批次人数范围断言：验证开启营业成功，且本批次接待总人数落在数值表配置的 batchMin 到 batchMax（10–15 位）之间。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-0b066b35aa"></a>L182 | const | `firstWaiting` | 首个等餐座位下标常量 firstWaiting：在订单数组中找到第一个处于 waiting 状态的顾客座位下标（没有时为 -1）。 |  |
| <a id="u-2e57cacb70"></a>L182 | 回调 | ↳ `st.orders.findIndex(fn) callback(o)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d40d82ada9"></a>L183–187 | 语句 | `if (firstWaiting >= 0)` | 口味范围校验块：若找到等餐座位，则挑一道不符合该客人口味偏好（dishMatchesPref 为假）的菜去上菜，验证引擎拒绝不符合范围的上菜请求。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-8018f2828e"></a>L185 | 回调 | ↳ `catalog.DISHES.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-fdd7f06e6b"></a>L188 | let | `t` | 模拟接待时钟变量 t 与保护计数器 guard：初始化模拟接待当前时刻为 now 加 100 秒、循环步数计数为 0（多个紧凑测试段共用的声明写法）。 |  |
| <a id="u-b873bcf19c"></a>L188 | let | `guard` | 模拟接待时钟变量 t 与保护计数器 guard：初始化模拟接待当前时刻为 now 加 100 秒、循环步数计数为 0（多个紧凑测试段共用的声明写法）。 |  |
| <a id="u-2eae6707e6"></a>L189–193 | 函数 | `matches(d, pref)` | 测试内偏好匹配辅助函数 matches：判断菜品 d 是否满足客人的偏好范围 pref——无偏好恒真，type 为 cat 时比对菜品分类，否则检查配方是否含该材料。 | ← [`while (st.daily.batch.active && guard++ < 20000)`](#u-0de6f64bc8) |
| <a id="u-0de6f64bc8"></a>L194–206 | 语句 | `while (st.daily.batch.active && guard++ < 20000)` | 自动接待模拟循环：在营业批次仍处进行中且保护步数未超 2 万时不断把时钟推进 1 秒，自动给每位等餐客人挑选符合偏好且库存够做的菜和配饮上菜，再调用 E.tick 推进客人用餐与离店补位直到整轮结束。 | → [`matches`](#u-2eae6707e6) |
| <a id="u-3cffd76203"></a>L196–204 | 回调 | ↳ `st.orders.forEach(fn) callback(o, idx)` | 自动上菜座位遍历回调：对每位当前处于 waiting 阶段的客人，分别寻找符合口味且库存可做的食物和对应配饮并调用 E.serveOrder 上菜扣料。 |  |
| <a id="u-1ae1d45a19"></a>L198 | 回调 | 　↳ `catalog.DISHES.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-71a2e4490a"></a>L201 | 回调 | 　↳ `catalog.DISHES.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-f39013fe34"></a>L207 | 语句 | `ok(!st.daily.batch.active && st.daily.batc…)` | 批次自然完成断言：验证整轮营业模拟结束后批次不再处于 active 进行中状态，且批次完成标记 done 已为 true。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-2bf2b3c4da"></a>L208 | 语句 | `ok(st.daily.batch.served + st.daily.batch.…)` | 批次人数守恒断言：验证本批次已接待人数 served 与流失人数 left 之和恰好等于批次初始总人数 total。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-1aa6b87d90"></a>L209 | 语句 | `invariant(st)` | 营业后品质守恒断言：调用 invariant 检查整轮客栈营业结算后，测试存档所有原料库存与品质标签仍满足非负整数及品质数量守恒。 | → [`invariant`](#u-554f07f2b7) |
| <a id="u-0c89162cd4"></a>L212 | 语句 | `st.daily.tasks.forEach(fn)` | 任务进度拉满语句：遍历当天每日庄务任务列表，把每项任务的 progress 直接设为它的目标值 target，模拟所有任务已完成但未领奖的状态。 |  |
| <a id="u-e7d8fa6d14"></a>L212 | 回调 | ↳ `st.daily.tasks.forEach(fn) callback(t2)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dede588a97"></a>L213 | const | `y0` | 领奖前余额常量 y0：记录领取任务奖励前存档当前的缘元数量，用于核对领奖增量。 |  |
| <a id="u-a0a8ad2280"></a>L214 | const | `cFirst` | 首次领赏调用常量 cFirst：调用 E.claimTask 对第一项已完成任务领取奖励，保存返回的操作结果。 |  |
| <a id="u-1a33680442"></a>L215 | const | `cAgain` | 重复领赏调用常量 cAgain：紧接着对同一项任务再次调用 E.claimTask 尝试重复领取奖励，保存返回结果。 |  |
| <a id="u-f3056bba4e"></a>L216 | 语句 | `ok(cFirst.ok && !cAgain.ok && st.yuan === …)` | 防重复领赏断言：验证第一次领赏成功、第二次同任务领赏失败，且账户缘元只增加了这一项任务的奖励数额 reward（没有多发）。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-bb15537e6c"></a>L217 | 语句 | `st.daily.tasks.forEach(fn)` | 剩余任务领奖语句：遍历当天任务列表，对所有尚未标记 claimed 的任务逐一调用 E.claimTask 把剩余任务奖励领完。 |  |
| <a id="u-6a2cd916f6"></a>L217 | 回调 | ↳ `st.daily.tasks.forEach(fn) callback(t2)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-39a773ea37"></a>L218 | const | `y1` | 全清奖励前余额常量 y1：记录领完所有单项任务奖励之后、领取每日全清大奖之前的缘元数量。 |  |
| <a id="u-37b4a28682"></a>L219 | const | `dOk` | 每日全清奖励调用常量 dOk：在当日所有任务均已完成并领完单项奖励的状态下调用 E.claimDaily 领取每日全清额外大奖。 |  |
| <a id="u-7a0bcd55ac"></a>L220 | 语句 | `ok(dOk.ok && st.yuan === y1 + E.TASK_BONUS)` | 全清额外奖励断言：验证全清大奖领取成功，且账户缘元比领奖前恰好增加了常量 E.TASK_BONUS 对应的额外奖励金额。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-cc735f12bd"></a>L224–260 | 语句 | `{ block }` | 田间问题时机测试块：验证两种边界——作物已越过成熟时间后才到点的排期问题自动作废不再触发、可直接收获；而提前触发的田间问题在停工处理时按冻结剩余时间恢复生长而不会卡在 0 秒。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-ec16a34aaa"></a>L263–266 | 语句 | `{ block }` | 作物成熟周期断言块：读取所有作物品种的生长时长，断言每个品种生长时间不少于 120 秒且按列表顺序严格递增差异化。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-b721ff6a46"></a>L264 | 回调 | ↳ `catalog.CROPS.map(fn) callback(c)` | （内联小回调） |  |
| <a id="u-75f09dc17d"></a>L265 | 回调 | ↳ `gs.every(fn) callback(g)` | （内联小回调） |  |
| <a id="u-3413e9ca39"></a>L265 | 回调 | ↳ `gs.every(fn) callback(g, i)` | （内联小回调） |  |
| <a id="u-124737a54b"></a>L269–284 | 语句 | `{ block }` | 用餐 5 秒计时测试块：构造顾客点单并上好一道菜后，断言订单进入 eating 用餐阶段、用餐时长恰为配置 eatMs（5000ms），用餐 2.5 秒时进度条为 0.5，到 5.1 秒时准时离开用餐阶段进入离开流程。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-5c643447c3"></a>L275 | 回调 | ↳ `s6.orders.findIndex(fn) callback(o)` | （内联小回调） |  |
| <a id="u-7352604619"></a>L278 | 回调 | ↳ `catalog.DISHES.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-d7444e0627"></a>L287–313 | 语句 | `{ block }` | 最低开业门槛与单菜上限测试块：构造只有 1 道菜库存的场景验证不能开始营业（提示需满 5 道菜），补足 5 种以上非饮品库存后验证可开业，并继续检查批次内同一道菜点单数量上限 cap 限制。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-32c2f152a4"></a>L298 | 回调 | ↳ `catalog.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-c5c55a0be5"></a>L299 | 回调 | ↳ `normalDishes.forEach(fn) callback(d)` | （内联小回调） |  |
| <a id="u-5b533b6efa"></a>L316–335 | 语句 | `{ block }` | 怠工流失惩罚测试块：在 0 声望下开营业批次后完全不上菜直到全部客人超时流失，断言批次自然结束且 left 大于 0、产生收益罚款 penaltyYuan 和声望扣减 penaltyRep、客栈声望进度降为负数，并验证重复结算惩罚不会重复扣款。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-9cd0de9ee9"></a>L320 | 回调 | ↳ `catalog.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-b0bc8b1081"></a>L321 | 回调 | ↳ `normalDishes.forEach(fn) callback(d)` | （内联小回调） |  |
| <a id="u-5b781d3139"></a>L338–359 | 语句 | `{ block }` | 原料直售限制与游商收购测试块：验证原材料（糯米）不能按常价直接卖而半成品可出售，推进时间到游商首次到访后检查游商已激活且有至少 3 条报价，再把原料卖给游商验证成交与额度扣减。 | → [`ok`](#u-aa3ceb1e06) [`invariant`](#u-554f07f2b7) |
| <a id="u-9c0a3f3d8d"></a>L350 | 回调 | ↳ `m.offers.find(fn) callback(o)` | （内联小回调） |  |
| <a id="u-587b5076ca"></a>L363–390 | 语句 | `{ block }` | 饮品扩充与配饮点单测试块：断言菜品表中饮品数量不少于 6 种，统计 200 次随机点单中带配饮的比例较高且 drinkId 都是真饮品，并验证主菜与配饮分别上齐后客人才进入 5 秒用餐阶段。 | → [`ok`](#u-aa3ceb1e06) |
| <a id="u-6f2c388e70"></a>L364 | 回调 | ↳ `catalog.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-b0ea42edd9"></a>L373 | 回调 | ↳ `catalog.DISHES.find(fn) callback(x)` | （内联小回调） |  |
| <a id="u-bb0772f206"></a>L382 | 回调 | ↳ `drinks.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-d85963b3a6"></a>L386 | 回调 | ↳ `drinks.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-ef2d88d005"></a>L393–417 | 语句 | `{ block }` | 加工队列优先级测试块：准备普通糯米、全精良番茄和高占比优质玉米三批原料依次入队，断言队首首单不被打断、后两单按高级占比排序（高占比优质料排在全精良料之前）、预计开工完工时间首尾衔接，并模拟离线一次 tick 结算全部工单。 | → [`ok`](#u-aa3ceb1e06) [`invariant`](#u-554f07f2b7) |
| <a id="u-4290363c36"></a>L405 | 回调 | ↳ `pq.map(fn) callback(j)` | （内联小回调） |  |
| <a id="u-173de40ccd"></a>L420–432 | 语句 | `{ block }` | 喂养低级料优先测试块：构造饥饿母鸡栏和含普通/精良/优质的玉米库存，调用 E.feedPen 喂食后验证优先扣光了普通玉米而精良与优质标签原封不动，且喂食顺带提升了栏舍洁净度并保持品质守恒。 | → [`ok`](#u-aa3ceb1e06) [`penCleanRaised`](#u-c42655167d) [`invariant`](#u-554f07f2b7) |
| <a id="u-c42655167d"></a>L430 | 函数 | ↳ `penCleanRaised(s, i)` | 喂养洁净辅助函数 penCleanRaised：判断指定下标的畜栏在喂食后洁净度数值是否大于测试初始设定的 60。 | ← [`{ block }`](#u-173de40ccd) |
| <a id="u-107301e308"></a>L435–448 | 语句 | `{ block }` | 养殖一键照料与收获测试块：验证合并照料接口 E.livestockCareAll 能对空栏初始存档自动喂食/清洁并覆盖到鱼塘投喂，推进时间让部分塘出产后调用 E.livestockHarvestAll 成功执行收获且品质库存守恒。 | → [`ok`](#u-aa3ceb1e06) [`invariant`](#u-554f07f2b7) |
| <a id="u-2d4ada3c51"></a>L440 | 回调 | ↳ `sl.ponds.some(fn) callback(p)` | （内联小回调） |  |
| <a id="u-c901553563"></a>L450 | 语句 | `console.log(JSON.stringify({ ok: failures.length ==…)` | 离线测试结束汇总输出：向标准输出打印 JSON 格式的测试总结（ok 是否全部通过、passed 通过数、failed 失败数及 failures 失败详情列表），供外部工具或集成测试解析。 |  |
| <a id="u-4ac2b743bf"></a>L451 | 语句 | `process.exit(failures.length ? 1 : 0)` | 离线测试进程退出语句：当 failures 数组长度大于 0（有失败用例）时以退出码 1 结束当前 Node 进程，全部通过时以退出码 0 正常退出。 |  |

### `tools/sync-farm.mjs` <a id="f-d3c24d9802"></a>

> 农庄同步与缓存版本升级脚本（tools/sync-farm.mjs）：本地构建维护工具——以 data/farm-catalog.json 为准重写前端 farm/js/data.js 的 DATA 数据段（保留辅助函数并做结构防呆检查）、把服务端 5 个引擎文件同步到前端 farm/js 目录；传入 --bump=版本 时统一更新 VERSION.txt 及主站和农庄前端 HTML/JS/CSS 引用中的 ?v= 参数，不执行 git 或服务器操作。

- 类型 js · 111 行 · 5,162 字节 · blob `281467d6f4` · 解析：acorn (module) · 索引单元 32
- 引用：[`VERSION.txt`](#f-9266624b88)、[`data/farm-catalog.json`](08-data.md#f-06002241b1)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92)、[`public/_v024/minigames/pass/farm/styles.css`](05-frontend-css.md#f-43be2680e5)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1e3efcbd38"></a>L16 | `node:fs` | `fs` | 外部模块 |
| <a id="u-77ebcb0da3"></a>L17 | `node:path` | `path` | 外部模块 |
| <a id="u-0b92ba6eb9"></a>L18 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-94318301a4"></a>L20 | const | `pkgRoot` | 包根目录常量 pkgRoot：根据同步脚本自身位置（位于 tools 子目录）向上解析一级得到的仓库根目录绝对路径。 |  |
| <a id="u-b6458a9a3a"></a>L22 | const | `srcDir` | 源码根目录常量 srcDir：指定同步脚本读取源文件（数值表与后端引擎）的根目录，与包根目录 pkgRoot 相同。 |  |
| <a id="u-3f4a36f408"></a>L23 | const | `farmClientJs` | 前端农庄 JS 目录常量 farmClientJs：游戏前端 farm 页面下的 js 子目录完整路径，是引擎同步副本与 data.js 的写入目标。 |  |
| <a id="u-edbe34a0a5"></a>L24 | const | `farmClientDir` | 前端农庄目录常量 farmClientDir：farmClientJs 的上一级目录路径，即前端独立农庄页根目录（index.html 与 styles.css 所在处）。 |  |
| <a id="u-075aa936ab"></a>L25 | const | `passDir` | 游戏前端目录常量 passDir：游戏主应用静态根目录路径（public 下的版本化游戏目录），用于定位需要升级缓存版本号的文件。 |  |
| <a id="u-c309a603ca"></a>L27 | const | `bumpArg` | 版本参数原始值常量 bumpArg：从命令行参数 process.argv 中找出以 --bump= 开头的那一项（未传时返回 undefined）。 |  |
| <a id="u-b185ff4d30"></a>L27 | 回调 | ↳ `process.argv.find(fn) callback(a)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ac25938c5f"></a>L28 | const | `bumpVersion` | 目标版本号常量 bumpVersion：从 --bump= 参数中截出等号后的字符串并去首尾空白，未传参数时为 null（表示只做数据与引擎同步不升级版本号）。 |  |
| <a id="u-5af0fdc1d3"></a>L29–32 | 语句 | `if (bumpVersion !== null && !/^[A-Za-z0-9._-]+$/.test…)` | 版本号合法性校验块：如果用户传入了 --bump 参数但其值包含字母数字点短横下划线以外的字符，则打印错误提示并以退出码 1 中止脚本。 |  |
| <a id="u-11a9aa011d"></a>L34 | const | `report` 键：`dataJsSynced` `enginesSynced` `bumped` | 同步报告对象常量 report：初始化用于记录本次同步结果的对象（dataJsSynced 是否改写、enginesSynced 更新过的引擎文件名数组、bumped 各文件版本替换计数等）。 |  |
| <a id="u-a8303d184a"></a>L37 | const | `catalogPath` | 数值表路径常量 catalogPath：源端农庄数值配置文件的完整路径（data 目录下的 farm-catalog.json）。 |  |
| <a id="u-0c66c11294"></a>L38 | const | `dataJsPath` | 前端数据文件路径常量 dataJsPath：前端农庄页 js 目录下承载浏览器端数值对象的 data.js 完整文件路径。 |  |
| <a id="u-d1d2d82947"></a>L39 | const | `catalog` | 源数值表对象常量 catalog：同步读取并 JSON 解析 farm-catalog.json 得到的最新数值表对象，作为重写前端 DATA 的权威来源。 |  |
| <a id="u-ba212e9589"></a>L40 | const | `oldJs` | 原前端数据脚本内容常量 oldJs：读取现有前端 data.js 文件的完整文本，用于定位数据段起止边界并保留辅助函数部分。 |  |
| <a id="u-cfc39505f5"></a>L41 | const | `startMark` | 数据段起始标记常量 startMark：字符串常量 const DATA = （含末尾空格），用于在 data.js 中定位内嵌数值对象字面量的开始位置。 |  |
| <a id="u-435b58afc0"></a>L42 | const | `startIdx` | 起始位置下标常量 startIdx：起始标记 startMark 在 oldJs 文本中首次出现的字符索引（找不到时为 -1）。 |  |
| <a id="u-f4d3bb9478"></a>L43 | const | `tailMatch` | 数据段结尾匹配常量 tailMatch：在 startIdx 之后的文本中用正则查找分号换行后紧接 function byId( 的位置匹配对象，确定 DATA 字面量结束、辅助函数开始的边界。 |  |
| <a id="u-478a1d951a"></a>L44–46 | 语句 | `if (startIdx < 0 \|\| !tailMatch)` | 结构安全检查块：如果起始标记或结尾辅助函数边界任一未找到，抛出异常拒绝盲目覆盖文件（提示 data.js 布局已改变需人工核对）。 |  |
| <a id="u-bf1024fd58"></a>L47 | const | `tailStart` | 尾部起点索引常量 tailStart：计算 from 匹配点对应的绝对字符下标（startIdx 加上相对匹配位置 tailMatch.index），作为原文件尾部保留部分的切分点。 |  |
| <a id="u-015fc6b1bf"></a>L48 | const | `header` | 头部保留串常量 header：截取 oldJs 从开头到 startMark 末尾的前缀文本（含 IIFE 头部与 const DATA = 声明）。 |  |
| <a id="u-ff6ae9955f"></a>L49 | const | `tail` | 尾部保留串常量 tail：截取从 tailStart 开始的剩余文本（以数据结束分号开头，包含后续 byId 等全部辅助函数定义）保持原样不动。 |  |
| <a id="u-a20e7cae91"></a>L50 | const | `nextJs` | 新数据脚本拼接常量 nextJs：把保留头部 header、最新数值表格式化后的 JSON 字符串以及保留尾部 tail 三段拼成完整的新 data.js 文本。 |  |
| <a id="u-a3c24e8737"></a>L51–54 | 语句 | `if (nextJs !== oldJs)` | 差异写入判断块：仅当新拼出的 nextJs 与原文件 oldJs 内容不完全相同时才把新内容写入 data.js 并将报告中的 dataJsSynced 标记为 true。 |  |
| <a id="u-06d7911b61"></a>L57–66 | 语句 | `for (… of ['engine-farm.js', 'engine-inn.js', 'en…)` | 引擎文件同步循环：把服务端 app/farm-engine 目录下的 5 个共享引擎文件逐个以二进制方式读取，与前端 farm/js 目录下目标文件比较内容，不一致时覆盖复制并把文件名记入已同步列表。 |  |
| <a id="u-de998ac065"></a>L69–78 | 函数 | `replaceInFile(absPath, regex, replacement, label)` | 文件正则替换函数 replaceInFile：读取目标文件文本，用指定正则执行全局替换（支持函数型 replacement），统计替换处数并在内容变化时写回文件，最后把替换计数记录进 report.bumped 对应标签。 | ← [`if (bumpVersion)`](#u-83ac468c5e) |
| <a id="u-0b1da14143"></a>L72–75 | 回调 | ↳ `before.replace(regex) callback(...args)` | 正则替换计数包装回调：每次正则命中目标串时给计数器 count 加 1，并返回 replacement 函数的计算结果或固定替换字符串作为新匹配文本。 |  |
| <a id="u-83ac468c5e"></a>L80–109 | 语句 | `if (bumpVersion)` | 版本号统一升级执行块（传入 --bump 时执行）：更新 VERSION.txt 中的 UI 版本行，并调用 replaceInFile 把主站 index.html、app.js、showcase.html、农庄 index.html 及样式表等处的 ?v= 参数全部替换为新版本号。 | → [`replaceInFile`](#u-de998ac065) |
| <a id="u-125194bf66"></a>L103–106 | 回调 | ↳ `replaceInFile(path.join(farmClientDir, 'styles.css')) callb…(_m, _q, urlPath)` | CSS @import 版本号替换回调：去掉 @import 原 URL 末尾旧 ?v= 参数后重新拼上 bumpVersion 作为新的缓存版本查询串，返回规范的 @import url 语句。 |  |
| <a id="u-1948bce709"></a>L111 | 语句 | `console.log(JSON.stringify(report, null, 2))` | 同步脚本结果打印语句：把同步与版本号升级的报告对象 report 格式化为 2 空格缩进的 JSON 字符串输出到控制台。 |  |

