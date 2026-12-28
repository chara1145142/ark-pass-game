# 文件清单

全部 4,702 个文件（提交 `946013ddcc`（feat/yyz-updates-20261229））。

[← 返回索引首页](README.md)

## 按类别

| 类别 | 文件数 | 字节 | 文本行数 |
|---|---|---|---|
| 后端 app/ | 29 | 265,970 | 6,652 |
| 前端（不含素材） | 117 | 5,176,981 | 22,504 |
| 前端图片素材 | 4423 | 592,773,732 | 0 |
| 运行时数据 data/ | 4 | 390,550 | 7,647 |
| 数据库 sql/ | 5 | 15,214 | 397 |
| 部署 deploy/ | 3 | 4,252 | 156 |
| 设计脚本与数据 design/ | 45 | 178,848,776 | 90,284 |
| 设计用图片 | 44 | 69,644,358 | 0 |
| 仓库根元文件 | 32 | 213,843 | 4,376 |
| **合计** | **4702** | **847,333,676** | **132,016** |

## 非图片文件（逐个）

| 文件 | 类型 | 行数 | 字节 | 单元 | 小结 |
|---|---|---|---|---|---|
| [`.env.example`](10-deploy-meta.md#f-d4dae00d11) | env | 14 | 555 | 10 | 环境变量样例文件，对应服务器上的 `/etc/ark-game.env`（root 属主、权限 600，由 systemd 的 `EnvironmentFile` 加载）；共 10 个变量，前 7 个与 `deploy… |
| [`.gitignore`](10-deploy-meta.md#f-a5cc2925ca) | gitignore | 19 | 234 | 19 | Git 忽略规则，核心目的是不让线上数据和密钥进仓库：忽略 `node_modules/`、`*.log`、系统垃圾文件（`.DS_Store`、`Thumbs.db`）、`.env`、`*.pw`、所有 SQLite… |
| [`CLAUDE.md`](10-deploy-meta.md#f-2d5d10cfc5) | markdown | 34 | 2,522 | 3 | 给 Claude Code 的项目规则，每次会话自动加载。规定两件事：找代码、加功能之前先读 `code-index/` 索引再按位置核实源码，不凭印象；改了 `code-index/` 以外的任何文件，都要在同一次任… |
| [`NOTICE.md`](10-deploy-meta.md#f-392074a183) | markdown | 6 | 553 | 1 | 权利声明文件，共四条：本项目是非商业同人作品，与 Hypergryph / 鹰角网络及《明日方舟》官方无隶属关系；角色名称、形象与素材权利归原权利方，权利方要求时应下架或删除；代码不附带商业使用授权，二次分发或部署需遵… |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | markdown | 283 | 17,895 | 19 | 项目总说明（中文）：介绍「缘缘庄通行证」是非商业同人网页游戏及其功能清单（56 期 / 1062 张通行证、2–6 星和两个卡池的固定概率、278 张 6 星卡（139 名有五星卡的干员，红色和白色棱彩各一张）、仓库、… |
| [`VERSION.txt`](10-deploy-meta.md#f-9266624b88) | text | 5 | 307 | 1 | 仓库版本与内容说明文件 VERSION.txt：文本声明包名（缘缘庄通行证完整网站源码）、当前 UI 版本号 20261229-55 与归档日期 2026-12-26，并说明包内包含服务端、前端、数据库结构与素材及不包… |
| [`android/AndroidManifest.xml`](10-deploy-meta.md#f-b6e80bbb65) | other | 30 | 1,336 | 1 | 安卓 APP 的清单：包名、权限、主题、网络安全规则、唯一的界面 `MainActivity` 和分享图片用的 `ShareProvider`。 |
| [`android/assets/offline.html`](10-deploy-meta.md#f-80750b0a06) | html | 21 | 1,162 | 22 | APP 内置的断网页，明暗跟随系统：主页面加载失败或服务器返回 5xx 时显示，「重新连接」按钮调用 `ArkApp.retry()` 重新打开首页。 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | js | 81 | 5,554 | 47 | 安卓 APP 打包脚本，不依赖 Gradle：传入游戏网址和签名文件，依次编译资源、Java 和 dex，对齐并签名，输出 `android/build/ark-pass-<版本名>.apk` 和发布用的 `relea… |
| [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0) | other | 15 | 883 | 1 | 安卓自适应桌面图标的背景层：铺满整个画布的朱红渐变，前景是 `icon_card.xml` 的通行证。 |
| [`android/res/drawable/icon_card.xml`](10-deploy-meta.md#f-7310c85b4a) | other | 57 | 7,208 | 1 | 桌面图标的前景：挂着织带的「缘」字通行证和露出一角的镭射卡，启动底图也用它。 |
| [`android/res/drawable/icon_mono.xml`](10-deploy-meta.md#f-cc2f4c56a1) | other | 7 | 3,864 | 1 | 安卓 13 起主题图标用的单色剪影。 |
| [`android/res/drawable/splash.xml`](10-deploy-meta.md#f-0fd546d69a) | other | 5 | 290 | 1 | 安卓 11 及以下的启动底图，底色随系统明暗。 |
| [`android/res/mipmap-anydpi-v26/icon.xml`](10-deploy-meta.md#f-26bffa6725) | other | 6 | 305 | 1 | 自适应桌面图标，由朱红渐变底、通行证前景和单色剪影组成。 |
| [`android/res/values-night/app.xml`](10-deploy-meta.md#f-342f13911d) | other | 6 | 215 | 1 | 系统为深色时替换的底色、状态栏图标深浅和基础主题。 |
| [`android/res/values-v31/app.xml`](10-deploy-meta.md#f-6787c25368) | other | 11 | 526 | 1 | 安卓 12 及以上使用的主题，启动图交给系统显示。 |
| [`android/res/values/app.xml`](10-deploy-meta.md#f-4df54152c2) | other | 17 | 910 | 1 | APP 的文字、浅色配色和默认主题。 |
| [`android/src/app/arkpass/MainActivity.java`](10-deploy-meta.md#f-ce7a1418fa) | other | 265 | 10,256 | 1 | 安卓外壳的唯一界面：用 WebView 打开打包时写入的游戏网址，处理系统栏留空与明暗、返回键、外部链接、断网页、登录 Cookie 保存、网页选图、图片分享与存相册，并把在线更新交给 `Updater`。 |
| [`android/src/app/arkpass/ShareProvider.java`](10-deploy-meta.md#f-ab6fbcb9a8) | other | 98 | 3,878 | 1 | 把网页传来的分享图交给系统分享面板，或存进相册。 |
| [`android/src/app/arkpass/Updater.java`](10-deploy-meta.md#f-bf98112844) | other | 152 | 5,888 | 1 | APP 的在线更新：引导授权、下载安装包、调起系统安装并回报结果。 |
| [`app/admin.js`](02-backend.md#f-fefad14ecf) | js | 100 | 4,018 | 10 | 运维命令行脚本（node app/admin.js &lt;子命令>），直接连接同一 SQLite 数据库，提供签发/作废密码恢复码、踢掉全部会话、列出最近账号、清空玩家昵称头像、手动发卡 give-pass（支持指定钢印号… |
| [`app/auth.js`](02-backend.md#f-e8a50a699f) | js | 416 | 15,618 | 31 | 服务端账号与会话模块：处理会话 Cookie 读写、游客入场与设备绑定、邮箱注册登录、游客注销、登出和密码恢复码签发/重置，事务读写 sessions、players、accounts、guest_devices、re… |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf) | js | 169 | 6,408 | 36 | 卡池目录模块：加载 data/catalog.json 与可选的 card-assets.json 构建以 &lt;干员id>:&lt;stage> 为键的卡片元数据，维护五档稀有度 TIERS、卡池权重、特殊款式与隐藏款比例常量… |
| [`app/config.js`](02-backend.md#f-ac5176d362) | js | 36 | 1,685 | 6 | 集中读取环境变量并导出唯一的 `config` 对象（监听地址、Cookie 名、会话时长、数据目录与各数据文件路径、请求体上限、日志级别、限流参数、恢复码有效期、每日刷新小时、安装包发布目录、模拟股市与汇率开关）。模… |
| [`app/db.js`](02-backend.md#f-c18ecdc614) | js | 91 | 2,815 | 28 | SQLite 数据访问层：模块加载时用 `better-sqlite3` 打开 `config.sqlitePath`，设置 WAL、外键、`busy_timeout`，并执行 `sql/sqlite-schema.s… |
| [`app/dev.js`](02-backend.md#f-533c6ec596) | js | 92 | 3,685 | 28 | 本地预览：`npm run dev` 运行，在一个进程里启动服务端，再起一个网页服务器提供 `public/` 并转发接口，路径规则和 `deploy/ark-game.nginx.conf` 一致，不用装 nginx… |
| [`app/draw.js`](02-backend.md#f-4d730287a9) | js | 480 | 20,504 | 43 | 抽卡与自动回收服务端模块：实现按系列/混盒建池与权重归一、普通特殊款式与隐藏款随机（rollFinish/rollStyle）、磨损 rollWear、随机钢印号 rollSerial/takeSerial、回收估价与… |
| [`app/errors.js`](02-backend.md#f-e9332ddcda) | js | 7 | 153 | 2 | 只定义并导出 `HttpError`：一个带 HTTP 状态码 `status` 的 `Error` 子类，是后端表达「可预期的业务错误」的唯一方式。`auth.js`、`draw.js`、`showcase.js`、… |
| [`app/farm-engine/engine-farm.js`](02-backend.md#f-47338bda5b) | js | 374 | 16,262 | 30 | 农场种植与加工规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现播种等级与费用校验、田间问题随机排期与处理恢复、施肥催熟、按天气季节和升级加成收获品质/变异作物、加工队列高级标签优先消耗与完工结算，以… |
| [`app/farm-engine/engine-inn.js`](02-backend.md#f-84177ca8d6) | js | 246 | 11,229 | 12 | 客栈经营与仓库产物处置规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现按口味偏好范围/饮品需求选菜上菜、每日庄务单项与全清奖励领取、非原料产物品质溢价出售，以及到访游商的报价生成、定时刷新状态与限量… |
| [`app/farm-engine/engine-pond.js`](02-backend.md#f-08cf591515) | js | 156 | 6,720 | 18 | 鱼塘与养殖综合照料规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现买苗放养等级与资金校验、撒食加速与水质维护、增氧、按水质/天气/升级加成的起网收获、一键起网，以及牧场畜栏与鱼塘联合的一键投喂清洁和… |
| [`app/farm-engine/engine-ranch.js`](02-backend.md#f-17c9d52cc8) | js | 139 | 5,885 | 14 | 牧场养殖规则模块（IIFE 挂载 window.YYZ_ENGINE）：实现按洁净度、天气季节与升级加成的畜产收获及变异结算、优先消耗普通玉米保持品质标签守恒的喂食、单栏/一键收取与清洁，以及幼崽购买入栏校验。 |
| [`app/farm-engine/engine-state.js`](02-backend.md#f-8630b70415) | js | 807 | 32,480 | 80 | 农庄共享引擎基础模块（IIFE 初始化 window.YYZ_ENGINE）：提供 04:00 日切日期键、按日确定性随机、库存与品质标签增减守恒、变异独立乘区、天气季节加成、每日任务池抽取与进度、作物问题冻结结算、客… |
| [`app/farm.js`](02-backend.md#f-91f4013c4d) | js | 1,020 | 37,559 | 96 | 农庄服务端接口模块（app/farm.js）：读写 players.state_json 中的 farm 存档与好友关系表，通过 vm 沙箱加载共享纯规则引擎（app/farm-engine 模块与 farm-cata… |
| [`app/limits.js`](02-backend.md#f-5a5c51a8c6) | js | 30 | 992 | 3 | 进程内的固定窗口限流器，导出 `checkRate`，按「桶名 + 客户端 IP」在内存 `Map` 里计数，超限抛 `HttpError(429)`。只被 `server.js` 的 `/api/login`、`/a… |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2) | js | 11 | 623 | 3 | 数据库轻量维护模块（app/maintenance.js）：导出异步函数 runMaintenance(now)，在线安全地清理过期会话、已用/过期恢复码、7 天前旧幂等记录以及不属于任何账号的游离玩家行；由 serv… |
| [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) | js | 250 | 10,731 | 33 | 模拟股市的纯计算模块，不碰数据库和网络：标的与剧本定义、每跳行情生成、K 线聚合、拆股换算、杠杆与囤股估值、强平价和量化盯盘等级。文件开头列出三条防印钞前提（涨跌期望为 0、单跳上限小于维持保证金率、盈利封顶并锁定赔付… |
| [`app/market-macro.js`](02-backend.md#f-eb4b31f808) | js | 49 | 2,401 | 11 | 每天从 Frankfurter 取美元兑日元、人民币、欧元的公开汇率，换算成全市场波动系数和一句宏观文案。汇率只影响波动大小，不影响方向。由 `app/market.js` 的 `refreshMacro` 调用。 |
| [`app/market-story.js`](02-backend.md#f-d7244098bc) | js | 159 | 7,016 | 32 | 模拟股市的氛围层：NPC 大户、快讯文案、剧本复盘、散户多空比和财报夜日程。只能依据已经发生的价格，不能读取未收场的剧本，否则会泄露方向。由 `app/market.js` 在行情循环和快照接口里调用。 |
| [`app/market.js`](02-backend.md#f-e2b32bc91f) | js | 983 | 42,778 | 122 | 模拟股市的运行时：首次启动补历史 K 线，每 2 秒推进行情并在一个事务里完成成交、强平、结算和落库，提供杠杆下单、平仓、止盈止损、囤股买卖、快照、周榜和账目查询。资金池先锁定最高赔付再接单，每周结算收割款，账目恒等式… |
| [`app/password.js`](02-backend.md#f-f02d9e2d0f) | js | 69 | 1,986 | 14 | 密码与恢复码的密码学工具，只依赖 Node 内置模块 `node:crypto` 和 `node:util`（仅用其 `promisify` 包装 `crypto.scrypt`），不碰数据库。导出 `hashPass… |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d) | js | 87 | 4,710 | 16 | 玩家资料：昵称和头像。昵称、头像编号存在存档的 `profile` 字段，图片存在 `avatars` 表。导出 `saveProfile`、`sendAvatar`、`clearProfile`，以及全站统一的显示名… |
| [`app/release.js`](02-backend.md#f-39429b437c) | js | 38 | 1,547 | 7 | 安卓安装包的发布信息与下载。读取 `releaseDir` 里的 `release.json` 和安装包，每次请求现读，换文件就算发布，不用重启。由 `server.js` 的两条 GET 路由使用。 |
| [`app/server.js`](02-backend.md#f-75230ab44c) | js | 415 | 13,227 | 129 | 后端进程入口（app/server.js）：创建 Fastify 服务并注册全部 HTTP 路由（卡池/抽卡/自动售卖、账号登录注册与资料头像、公开展示、股市操作、新版农庄与好友社交/偷菜/收件箱、签到低保与安装包更新… |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c) | js | 123 | 4,627 | 17 | 展示卡功能模块（app/showcase.js）：从玩家持有藏品中挑选展示实例（优先手动指定 state.showcase.instance_id，否则自动选磨损最低、稀有度高者）并拼出含归属玩家信息、款式与隐藏材质卡… |
| [`app/state.js`](02-backend.md#f-607e749407) | js | 46 | 1,550 | 9 | 玩家存档（`players.state_json`）的辅助模块：加载 `data/seed-state.json` 作为新存档模板，导出 `newGuestState`、`applyDynamicState`（补上服务… |
| [`app/stubs.js`](02-backend.md#f-1b08db705e) | js | 72 | 1,609 | 7 | 未实现只读接口的占位模块（app/stubs.js）：为客户端旧版启动可能请求但本站尚未实现的广播、库存、编号查询等功能提供结构完整的空数据响应（统计里的总款数改用活跃卡总数 getActiveCards().leng… |
| [`app/util.js`](02-backend.md#f-232b5e880d) | js | 92 | 2,816 | 16 | 后端通用小工具集合，无状态、无数据库依赖：Unix 秒时间、随机玩家编号/令牌、SHA-256、Cookie 解析、邮箱与密码格式校验、邮箱打码，以及按 Asia/Shanghai（固定 UTC+8）计算日期串和下一次… |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2) | js | 95 | 4,336 | 17 | 福利模块：每日签到（50 缘元，加返还基金最多 20 的加成）和每周破产低保（100 缘元）。领取标记 `checkin_day`、`relief_week` 与入账在同一条语句写进玩家存档，同时记到设备表 `devi… |
| [`data/card-assets.json`](08-data.md#f-38644af639) | json | 6,374 | 212,645 | 7 | 卡面资源映射文件 data/card-assets.json：共 1062 个条目，以卡片 key（&lt;干员id>:&lt;stage>）为键给出成品卡面 face、立绘 art、立绘类型 artKind 和预览序号 prev… |
| [`data/catalog.json`](08-data.md#f-1ae6b22425) | json | 1 | 71,310 | 17 | 卡池目录静态源数据 data/catalog.json：单行 JSON 数组，共 56 期、合计 407 名干员定义（含 id、名称、editions、core、官方星级 stars 等属性）；服务端 catalog.… |
| [`data/farm-catalog.json`](08-data.md#f-06002241b1) | json | 1,271 | 23,779 | 257 | 农庄权威数值配置文件 data/farm-catalog.json：包含商品/作物/动物/鱼种/菜品/顾客/评级/等级门槛、每日任务池、品质与变异概率、天气季节、扩建与升级、客栈营业与游商参数及好友规则；由服务端 ap… |
| [`data/seed-state.json`](08-data.md#f-8b7f2f70cc) | json | 1 | 82,816 | 730 | 新游客存档的模板（单行 JSON，约 83 KB，57 个顶层字段）：`app/state.js` 启动时读入为 `seedState`，`newGuestState()` 用 `structuredClone` 深拷… |
| [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | nginx | 78 | 2,249 | 11 | Nginx 站点配置文件 deploy/ark-game.nginx.conf：由部署脚本安装到 /etc/nginx/conf.d/ 下，监听 80 端口并以 /opt/ark-game/public 为静态根目录，… |
| [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | ini | 20 | 382 | 3 | API 进程的 systemd 单元文件，由 `deploy/bootstrap.sh` 安装为 `/etc/systemd/system/ark-game.service` 并 `enable`。以 `arkgame… |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c) | shell | 58 | 1,621 | 11 | 一键部署脚本（可重复执行），在目标 Linux 服务器上以 root 运行 `sudo bash deploy/bootstrap.sh`，前提是完整仓库已放在 `/opt/ark-game`，且 Node.js、np… |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3) | text | 32 | 1,456 | 1 | 随预览 ZIP `ark-pass-card-v6.1-previews.zip` 一起分发的简版中文说明（32 行纯文本），面向拿到压缩包的人而不是开发者。说明包内有什么（`cards/` 784 张 700×140… |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589) | markdown | 66 | 3,775 | 7 | `design/card3d-all/` 目录的开发者说明，标题为「v6.1 全卡面导出源文件（居中/全身修复）」，开头声明只是预览导出、未改动线上 `server/ui`、未部署。内容包括导出范围（784 张 = 5… |
| [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) | binary | — | 94,371,840 | 1 | 预览合集 `ark-pass-card-v6.1-previews.zip` 按字节硬切出的第 1 分卷（94,371,840 字节 = 90 MiB），因为完整 ZIP 超过 GitHub 单文件 100 MB 限制… |
| [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37) | binary | — | 81,275,265 | 1 | 同一预览 ZIP 的第 2（最后）分卷，81,275,265 字节，包含后半部分卡面 JPEG 以及 ZIP 的中央目录和结尾记录，单独无法解压。与 `.part-00` 拼接后得到 175,647,105 字节的完整… |
| [`design/card3d-all/art-list.txt`](07-design-data.md#f-7ff3a37f97) | text | 535 | 12,242 | 1 | 立绘素材文件名参考清单（design/card3d-all/art-list.txt）：535 行不重复的 {id}_{stage}.webp 文件名，对应历史 784 张卡去重后实际引用的 535 个立绘文件集合，顺… |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e) | js | 22 | 931 | 15 | v6.1 全卡面导出流水线的第一步（一次性 Node ESM 脚本，顶层 await）。从运行中的通行证服务端 `${ARK_PASS_API_BASE}/api/catalog` 拉取图鉴，按 `issues` 的期… |
| [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) | json | 6,374 | 212,645 | 7 | 设计目录卡面映射副本（design/card3d-all/card-assets.json）：与 data/card-assets.json 内容相同的离线设计参考副本，共 1062 条以卡片 key 为键的成品卡面 … |
| [`design/card3d-all/cards-print.json`](07-design-data.md#f-95590cf659) | json | 16,466 | 457,394 | 22 | 印刷图解析的遗留中间数据：784 项，前 17 个字段与 `cards-resolved.json` 逐项相同（`art`/`artKind` 仍是 full/portrait 原值），另加 `printArt`/`p… |
| [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | js（数据） | 1 | 368,133 | 22 | v6.1 当前使用的数据型 JS：单行把 784 张卡的数组赋给全局 `window.CARDS`，内容与 `cards-resolved-print.json` 相同，结构比 `cards-resolved.js` … |
| [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | json | 16,466 | 462,197 | 22 | 当前（v6.1）实际使用的卡面数据：在 `cards-resolved.json` 基础上把 `art`/`artKind` 换成源站 1:2 印刷图（`print` 534、`print-e2-fallback` 2… |
| [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) | js（数据） | 1 | 274,960 | 20 | v6 历史素材方案的数据型 JS：单行把 784 张卡（56 期 × 14 张）的数组赋给全局 `window.CARDS`，内容与 `cards-resolved.json` 完全相同，由 `resolve-art.… |
| [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | json | 14,898 | 359,616 | 20 | 管线第二步产物：`resolve-art.mjs` 读 `cards.json`，对源站 `https://ark.rainfall.asia` 做 HEAD 探测，为每张卡补上 `serial`（数组下标 + 1）、… |
| [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) | json | 12,546 | 257,341 | 17 | 卡面导出管线的第一步产物：`build-cards.mjs` 请求服务端 `GET /api/catalog`（基址取 `ARK_PASS_API_BASE`，默认 `http://127.0.0.1:3010`），按… |
| [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2) | python | 22 | 1,087 | 9 | Python（Pillow）后处理脚本：把 `render-print-sheets.mjs` 截出的整期长图 `sheets/issue-NN.png` 按同名 `issue-NN.json` 里记录的卡片矩形（CS… |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639) | js | 32 | 1,899 | 23 | 把 `cards-resolved-print.json` 里引用的远程立绘批量下载到本地 `art-print/` 的一次性脚本：按 `art` URL 去重后用 32 个并发 worker 下载（120 秒超时、小… |
| [`design/card3d-all/e1-ref-mapping.json`](07-design-data.md#f-584967cbb6) | json | 3,665 | 71,662 | 10 | 精一参考图映射清单（design/card3d-all/e1-ref-mapping.json）：共 407 条记录的 JSON 数组，每条记录含干员 id、中英文名、stage 1、精一参考图片文件名 file、备选… |
| [`design/card3d-all/e2-ref-mapping.json`](07-design-data.md#f-a2c07442fa) | json | 3,398 | 66,477 | 11 | 精二参考图映射清单（design/card3d-all/e2-ref-mapping.json）：共 377 条记录的 JSON 数组（仅含拥有精二阶段的干员），每条含干员 id、名称、stage 2、主精二参考图片 … |
| [`design/card3d-all/gallery.css`](06-design-code.md#f-f86a247b9a) | css | 70 | 2,398 | 27 | 预览画廊页 `gallery.html` 的全部样式：深色主题变量、页头与筛选控件、自适应列数的卡面缩略图网格（1:2 比例图、hover 上浮描金边）、空状态，以及 `max-width: 700px` 的移动端断点… |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534) | html | 37 | 1,302 | 20 | 「通行证 v6 · 全卡面预览」页面骨架：页头（标题、计数行 `#countLabel`、搜索框 `#search` 与 `#issue`/`#stage`/`#rarity` 三个筛选下拉）加一个空的 `main#g… |
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e) | js | 64 | 2,715 | 24 | 本地全卡面预览页 `gallery.html` 的脚本（普通 `<script>`，无导出）。从 `window.CARDS` 读取 784 张卡的数据，动态填充期数下拉，按搜索词/期数/阶段/品质筛选后把缩略图链接整… |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | python | 229 | 11,088 | 34 | 做卡的总入口：自动下载模型并按顺序调用 `make-cutout.py`、`make-depth.py`、`make-people.py`、`make-stars.py`。默认只补缺的素材，`--add` 登记新干员，… |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | python | 179 | 9,943 | 26 | 离线脚本：精一只有成品卡面，用它求出共用底图（存成 `e1-ground.png`），把人物抠成透明立绘写到 `media/card-art/`，并给精一、精二的卡面做缩略图写到 `media/thumbs/`。人物识… |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | python | 96 | 4,856 | 19 | 离线脚本：用 Depth Anything V2 Small 给稀有及以上的卡面生成 196×392 的深度图，写到 `media/card-depth/`，文件名与立绘相同，可分几份同时跑；人物保持高度、旁边的背景缓… |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | python | 121 | 8,599 | 18 | 离线脚本：用 SAM 2.1 按手工指定的点，重新抠 23 名 `make-stars.py` 自动认不准的干员，结果放进临时目录，要在 `make-stars.py` 之前运行。卡面位置和尺寸复用 `make-cut… |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | python | 333 | 17,901 | 40 | 离线脚本：把 2–5 星成品卡面上的品质标换成 2–5 颗星，重做缩略图；再给每名有传说卡的干员从精二卡面做出红色背景和白色棱彩两种六颗星的 6 星卡，并更新两份 `card-assets.json`。人物识别复用 `… |
| [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | csv | 785 | 169,413 | 13 | `manifest.json` 的 CSV 版本，由 `render-cards.mjs` 同时写出：带 UTF-8 BOM，1 行表头加 784 行数据，12 列（`serial,issue,key,id,title… |
| [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | json | 10,978 | 318,284 | 15 | 导出卡面渲染清单（design/card3d-all/manifest.json）：2 空格缩进 JSON 数组，共 784 条导出卡面记录，每条包含预览编号 serial、期号、卡片 key、干员 id 与外文名、阶… |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653) | js | 73 | 2,896 | 32 | `render-cards.mjs` 的并发「快速」变体：同样用 Playwright 逐期打开 `render.html?issue=N` 并把 `.render-card` 截成 JPEG 写入 `cards/`，… |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca) | js | 46 | 2,665 | 31 | v6.1 印刷版（1:2 print 素材、人物居中修复）卡面的并发导出脚本：读取 `cards-resolved-print.json`，按期打开 `render-print.html?issue=N`，把每期 14… |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f) | js | 49 | 2,870 | 34 | v6 卡面批量导出的「断点续跑」版：读取 `cards-resolved.json`（784 张，full/portrait 素材），按 `fileName` 逐张检查 `cards/` 下对应 JPEG 是否存在且大… |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54) | js | 93 | 3,990 | 37 | 「标准」全量卡面导出脚本（README 里的 `node render-cards.mjs`）：用 Playwright 无头 Chromium 按期顺序串行打开 `file://…/render.html?issue… |
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315) | html | 15 | 515 | 15 | 「本地缓存渲染」变体导出页，结构与 `render.html` 相同，唯一区别是数据脚本换成 `./cards-render-local.js`。该数据文件在仓库中不存在，直接打开时 `window.CARDS` 未定… |
| [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459) | html | 18 | 577 | 18 | v6.1「单行批量渲染」导出页：在 `render-print.html` 的基础上多一段内联样式把 `.render-grid` 改为 `flex-wrap: nowrap`，让一期 14 张卡排成一条横向长图。由 … |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6) | js | 26 | 1,486 | 20 | 印刷版卡面的「整期拼版」导出脚本：对 `cards-resolved-print.json` 中的每一期打开 `render-print-sheet.html?issue=N`（14 张卡单行不换行），整页截图为 `s… |
| [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935) | html | 15 | 510 | 15 | v6.1「居中修复」卡面导出页，结构与 `render.html` 相同，但数据脚本改为 `cards-resolved-print.js`：主图用源站 1:2 print 卡面图，`artKind` 为 `print… |
| [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) | css | 66 | 1,440 | 14 | 叠加在 `viewer.css`（v6 3D 查看器卡面样式）之上的平面导出覆盖样式，被四个 `render*.html` 页面引用。它解除查看器的全屏与溢出隐藏，把每张卡固定为 350×700px 的无 3D 变换卡… |
| [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) | html | 15 | 487 | 15 | 基础卡面导出页（标题「通行证 v6 · 全部卡面」）：`body.card-render` 内只有一个空的 `main#grid.render-grid`，加载 `viewer.css` + `render.css` … |
| [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) | js | 83 | 3,464 | 18 | 卡面导出渲染页的共享脚本，被 `render.html`、`render-local.html`、`render-print.html`、`render-print-sheet.html` 四个页面引用（普通 `<sc… |
| [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | text | 4 | 48 | 1 | 做卡脚本的 Python 依赖清单，用 `pip install -r` 安装；网站运行时用不到。 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990) | js | 56 | 1,966 | 19 | 流水线第二步（README 称为“历史数据”）：读 `cards.json`，对每张卡用 HEAD 请求探测源站 `https://ark.rainfall.asia` 上的 full 立绘 / 精一 portrait… |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480) | js | 44 | 1,720 | 18 | 流水线第三步、v6.1“居中/全身修复”的核心：读 `cards-resolved.json`，把每张卡的主图换成源站 1:2 卡面印刷图 `print/<id>_<stage>.webp`；精一缺图时回退到同干员精二… |
| [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) | css | 1,021 | 33,463 | 268 | 3D 检视原型的全部样式（与 `design/card3d/viewer.css` 内容完全相同，是从那里复制来的 v6 卡面 CSS 源）：定义配色变量、虚化背景、顶栏、3D 舞台装饰、卡体 `.rig`/`.pas… |
| [`design/card3d/README.md`](07-design-data.md#f-dad68a20dc) | markdown | 54 | 3,897 | 6 | 3D 检视视觉提案的说明文档，开头声明状态为「仅设计稿 / mockup，未修改线上前端、未部署」。内容包括 v6 修订要点（主名改官方英文 `AMIYA`、卡面删除 `.front-wear`、纯黑 `#03070c… |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84) | html | 169 | 7,900 | 29 | 3D 通行证视觉提案静态原型页（design/card3d/index.html）：独立的视觉设计稿页面，引用同目录 viewer.css 与示例图片展示写死的卡面、磨损和编号文案；页尾脚本只根据 URL 参数 mod… |
| [`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb) | css | 1,021 | 33,463 | 268 | （与 `design/card3d-all/viewer.css` 内容完全相同的副本。）3D 检视原型的全部样式（与 `design/card3d/viewer.css` 内容完全相同，是从那里复制来的 v6 卡面 … |
| [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | json | 1,080 | 38,891 | 120 | npm 自动生成的依赖锁文件（`lockfileVersion` 3，1080 行），把 `package.json` 的两个直接依赖连同全部传递依赖锁定到确定版本和完整性哈希，共 85 个包条目，全部来自 `regi… |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7) | json | 19 | 380 | 16 | 服务端的 npm 清单：包名 `ark-game-server`、版本 `0.1.0`、`private`、ES Module（`type` 为 `module`）、要求 Node `>=20 <24`。有四个脚本 `… |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | js | 2,419 | 96,993 | 297 | 抽卡小游戏前端主脚本（public/_v024/minigames/pass/app.js）：ES module 主入口，统筹会话与游客入场、首页/抽卡/股市/攻略/我的/仓库/图鉴视图切换与渲染，支持官方星级显示、隐… |
| [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) | js | 25 | 868 | 4 | 头像组件：有上传就用图片，否则显示一个字。导出 `avatarElement` 和 `avatarHtml`，被 `app.js`、`profile-edit.js`、`farm.js`、`market.js`、`sh… |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | js | 790 | 33,226 | 90 | 盒子、挂带、布标和通行证两面的印刷面，全部用 canvas 现画（通行证正面用卡面图）。导出盒子尺寸 `PACK`/`CASE`/`TEAR`、盒色 `coatOf`、各盒面与盒墙图、`strapArt`/`label… |
| [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) | css | 123 | 9,308 | 98 | 通行证 3D 检视器样式表（card-viewer.css）：以 .cv 前缀定义全屏深色品质色展台、圆形顶部按钮、触控舞台与背景大字、工具栏胶囊、下方信息面板与磨损刻度、分享弹层和无 WebGL 时的平面翻面卡片，并… |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) | js | 262 | 12,584 | 44 | 通行证检视器共用模块（card-viewer.js）：供仓库、图鉴、抽卡结果与公开展示页共用的 3D/平面检视入口，导出 openCardViewer、closeCardViewer、isCardViewerOpen … |
| [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) | js | 28 | 912 | 1 | 复制文字的公用函数 `copyText`，http 网页和安卓外壳里没有剪贴板接口时用老办法。`app.js`、`farm.js`、`share-card.js`、`showcase.js` 都用它。 |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558) | js | 56 | 1,821 | 5 | 抽卡页待机盒子控制模块（draw-stage.js）：导出 createDrawStage 控制器——先用 box-art.js 生成的平面盒面垫图，按需加载 unbox.js 的 3D 盒子换成可拖动旋转的真盒子；当… |
| [`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e) | css | 172 | 10,188 | 119 | 抽卡页的样式，由 `index.html` 在 `ui.css` 之后、`reveal.css` 之前加载：卡池按钮、待机盒子与说明、本池卡面、次要入口、抽卡按钮、结果面板和抽卡确认框，以及平板、手机、矮屏和横屏的布局… |
| [`public/_v024/minigames/pass/farm-art.js`](03-frontend-js.md#f-c5d71731a4) | js | 67 | 7,557 | 20 | 农庄画面素材模块：导出图标路径 `artUrl`/`art`、内联图标 `icon`、秧苗 `SPROUTS`、远景 `SCENE`、牧场场景 `yard` 和鱼塘场景 `pool`；由 `farm.js` 引用。 |
| [`public/_v024/minigames/pass/farm.css`](05-frontend-css.md#f-64792203d4) | css | 301 | 21,151 | 258 | 农庄页样式表，由 `index.html` 引入：场景配色（亮暗两套）、三列菜畦、牧场/鱼塘/客栈卡片、仓房与好友、今日庄务，以及手机端布局和动画。 |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6) | js | 686 | 35,623 | 124 | 旧整合版农庄页前端模块（public/_v024/minigames/pass/farm.js）：导出 createFarmView 的旧版内嵌农庄标签页实现（田地/牧场/鱼塘/客栈/仓房/好友六页签与本地倒计时）；当… |
| [`public/_v024/minigames/pass/farm/css/base.css`](05-frontend-css.md#f-54cda42fda) | css | 611 | 21,474 | 182 | 农庄基础与主题样式文件（farm/css/base.css）：定义墨绿+金色的农庄色彩与字体 CSS 变量、顶栏与左侧固定导航栏、主工作区内滚布局、页面标题印章头、通用面板、按钮、字形/图片图标徽章、弹层抽屉和无障碍隐… |
| [`public/_v024/minigames/pass/farm/css/farm-compact.css`](05-frontend-css.md#f-8787db2a5a) | css | 48 | 1,803 | 30 | 农庄手机紧凑适配样式（farm/css/farm-compact.css）：针对宽度不超过 820px 的手机屏幕把种子行囊改为横向吸附滑动的紧凑卡片、田块网格改为两列并收紧间距（文件顶部默认隐藏滚动条的规则会被最后加… |
| [`public/_v024/minigames/pass/farm/css/farm.css`](05-frontend-css.md#f-95ce087537) | css | 221 | 7,931 | 64 | 农场页样式表（farm/css/farm.css）：定义农场页左右网格布局、三列田块网格与各状态（空地/生长/出问题/可收获）田块卡片的视觉样式，以及种子卡片、扩建与升级面板的排版细节。 |
| [`public/_v024/minigames/pass/farm/css/friends.css`](05-frontend-css.md#f-9344542fe9) | css | 269 | 8,112 | 96 | 好友社交与收件箱样式表（farm/css/friends.css）：定义好友页顶部三栏摘要面板、好友与申请行（头像/按钮排布）、拜访好友农庄视图网格和右侧收件箱抽屉消息条目的样式。 |
| [`public/_v024/minigames/pass/farm/css/inn.css`](05-frontend-css.md#f-8123613e2f) | css | 307 | 12,707 | 115 | 客栈页样式表（farm/css/inn.css）：定义客栈双栏布局、三栏出餐舞台与背景场景、顾客座位卡（立绘、口味气泡、老饕标签与耐心条）、今日菜单列表、批次营业进度面板和升级卡片的样式。 |
| [`public/_v024/minigames/pass/farm/css/overlays.css`](05-frontend-css.md#f-0c27bd146c) | css | 138 | 6,209 | 63 | 弹窗覆盖层样式表（farm/css/overlays.css）：定义仓库抽屉弹窗的汇总统计条与分类标签、物品行与品质标签、原料加工面板以及游商收购面板的样式规则。 |
| [`public/_v024/minigames/pass/farm/css/overview.css`](05-frontend-css.md#f-69fe19e06c) | css | 328 | 11,530 | 106 | 总览页样式表（farm/css/overview.css）：定义总览页左右主视觉网格、四时农庄图卡片与地图图钉、天时气候加成卡、右侧今日庄务任务列表（含难度徽章与领赏按钮）及底部四张系统入口卡和循环流程带样式。 |
| [`public/_v024/minigames/pass/farm/css/pond.css`](05-frontend-css.md#f-5a470d4c2c) | css | 182 | 6,804 | 64 | 鱼塘页样式表（farm/css/pond.css）：定义鱼塘页三列水塘卡片、水波视觉区、鱼类图标与产量倒计时、水质进度条、撒食/增氧/起网按钮以及右侧鱼苗行和塘口升级面板样式。 |
| [`public/_v024/minigames/pass/farm/css/process.css`](05-frontend-css.md#f-907c28e674) | css | 74 | 5,084 | 53 | 加工台独立页样式表（farm/css/process.css）：定义加工台双栏网格、顶部规则说明条、正在批量生产卡片与进度流、排队工单列表及高级优先/普通标签胶囊、右侧原料排产卡片行的黑金墨绿视觉。 |
| [`public/_v024/minigames/pass/farm/css/ranch.css`](05-frontend-css.md#f-61f80bc776) | css | 286 | 12,047 | 128 | 牧场与合并养殖样式表（farm/css/ranch.css）：定义旧牧场畜栏卡片网格与幼崽商店列表样式，以及合并养殖页（lv- 前缀）陆养与水产混合卡片网格、品种选择行和紧凑高度规则。 |
| [`public/_v024/minigames/pass/farm/css/responsive.css`](05-frontend-css.md#f-ea88775ab2) | css | 235 | 10,674 | 188 | 农庄响应式断点样式表（farm/css/responsive.css）：包含 1260/1100/960/720/420px 等多档媒体查询——在平板与手机上把左侧栏移到底部横向导航、压缩顶栏与网格列数、调整菜单内滚和… |
| [`public/_v024/minigames/pass/farm/css/ui-refresh.css`](05-frontend-css.md#f-b549fb529d) | css | 419 | 14,600 | 114 | 界面收口重构覆盖样式表（farm/css/ui-refresh.css）：最后加载的最高优先级覆盖层，统一实现任务/菜单面板头尾固定与清单独立内滚、恢复细金滚动条与滑动提示胶囊、客栈出餐舞台桌面三栏对齐不越底线（102… |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149) | html | 126 | 5,286 | 48 | 独立农庄页 HTML 骨架（farm/index.html）：独立农庄小记页面的入口文档，包含顶栏（品牌、日期天气、缘元与全屏按钮）、左侧六页导航栏、空的主工作区容器 #workspace、弹窗根 #modalRoot… |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd) | js | 789 | 30,046 | 98 | 独立农庄页前端装配主脚本（farm/js/app.js）：客户端状态协调核心——管理当前视图/hash 路由、弹窗与品种选择 UI 状态、带设备 Cookie 标识的后端接口请求与服务器时钟校准、全局动作分发与好友社交… |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f) | js | 102 | 4,040 | 10 | 农庄素材图片映射层（farm/js/art-assets.js）：把货品原料、菜品和动物/游鱼的真实 PNG 素材文件映射为界面图标 HTML（路径按脚本位置解析到 assets/art/），覆盖原美术模块的 toke… |
| [`public/_v024/minigames/pass/farm/js/art-creatures.js`](03-frontend-js.md#f-d89bc04ea5) | js | 35 | 1,387 | 4 | 字形占位生灵图标模块（farm/js/art-creatures.js）：定义鸡/牛/羊/蜂与鲤/鲈/锦鲤的字形与主题色映射，提供基于文字印章的动物与鱼类徽标 HTML 生成函数并挂到美术对象 YYZ_ART 上作为图… |
| [`public/_v024/minigames/pass/farm/js/art-hero.js`](03-frontend-js.md#f-e5b5065e44) | js | 171 | 9,250 | 3 | 总览四时农庄矢量插画模块（farm/js/art-hero.js）：内置一幅 820×360 的夜间农庄全景内联 SVG 字符串（含渐变夜空月光、层叠远山、田地、牧场、鱼塘水面与客栈建筑），通过 YYZ_ART.her… |
| [`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90) | js | 54 | 4,465 | 4 | 农庄内联矢量图标库模块（farm/js/art-icons.js）：定义 24×24 线性 SVG 图标路径字典 ICONS（覆盖导航、各玩法、关闭/箭头、锁、加减、浇水/除虫/收割等工具图标）以及基础图标与物品字形徽… |
| [`public/_v024/minigames/pass/farm/js/art-inn.js`](03-frontend-js.md#f-a4d88b093b) | js | 176 | 9,486 | 3 | 客栈出餐口背景矢量模块（farm/js/art-inn.js）：内置一幅 900×500 的夜间客栈出餐口背景 SVG 字符串 SCENE（含窗景夜空渐变、远山、木质窗框与暖色柜台光影），通过 YYZ_ART.innS… |
| [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92) | js | 1,288 | 24,925 | 6 | 浏览器端农庄数值数据脚本（farm/js/data.js）：由 tools/sync-farm.mjs 根据 data/farm-catalog.json 自动生成的数据模块——把完整数值 JSON 赋值给常量 DAT… |
| [`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9) | js | 374 | 16,262 | 30 | 前端侧农场种植与加工规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-farm.js 原样同步）：在浏览器 window.YYZ_ENGINE 上提供播种、照料、收… |
| [`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4) | js | 246 | 11,229 | 12 | 前端侧客栈经营与游商规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-inn.js 原样同步）：在浏览器端提供上菜、庄务领奖、产物出售与游商到访/收购逻辑，与服务端… |
| [`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873) | js | 156 | 6,720 | 18 | 前端侧鱼塘与养殖照料规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-pond.js 原样同步）：在浏览器端提供投苗、撒食、增氧、起网及养殖区一键照料/收获计算。 |
| [`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd) | js | 139 | 5,885 | 14 | 前端侧牧场养殖规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-ranch.js 原样同步）：在浏览器端提供喂玉米、收取畜产、清扫栏舍与购买幼崽入栏规则。 |
| [`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b) | js | 807 | 32,480 | 80 | 前端侧农庄公共基础引擎副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-state.js 原样同步）：在浏览器端提供日期/随机种子、品质与变异、每日任务、天气季节、订单… |
| [`public/_v024/minigames/pass/farm/js/ui-farm.js`](03-frontend-js.md#f-bdf962131f) | js | 169 | 11,038 | 11 | 农场页 HTML 视图模块（farm/js/ui-farm.js）：在 window.YYZ_UI 上挂载农场子页面渲染函数 U.farm——生成种子行囊选择栏、3×2 田垄各状态地块卡片（含倒计时进度条与问题照料/收… |
| [`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14) | js | 195 | 12,026 | 17 | 好友与收件箱 HTML 视图模块（farm/js/ui-friends.js）：在共享 UI 对象上提供好友列表/收发申请分组面板、好友农庄探访视图（含偷菜按钮与来客祈福提示）以及右侧收件箱抽屉消息的 HTML 渲染函… |
| [`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172) | js | 252 | 15,201 | 27 | 客栈页 HTML 视图模块（farm/js/ui-inn.js）：实现客栈主界面 HTML 渲染（左侧三栏顾客座位舞台、口味偏好与选菜上菜按钮组、老饕标签、右侧今日菜单内滚面板、批次营业开关与进度、客栈升级面板），导出… |
| [`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316) | js | 174 | 11,049 | 17 | 仓库与手册弹窗视图模块（farm/js/ui-modals.js）：在共享 UI 对象上挂载右侧仓库抽屉渲染 U.warehouse（分类筛选、品质/变异标签、加工面板、游商报价出售与常规出售）和庄园新手手册弹窗 U.… |
| [`public/_v024/minigames/pass/farm/js/ui-overview.js`](03-frontend-js.md#f-f1fca7abfe) | js | 252 | 12,765 | 21 | 总览页 HTML 视图模块（farm/js/ui-overview.js）：生成独立农庄总览页 HTML——组合各业务等级标题头、四时农庄图与四个业务图钉、天气季节加成卡、今日庄务任务列表与领奖按钮、四张玩法入口卡和底… |
| [`public/_v024/minigames/pass/farm/js/ui-pond.js`](03-frontend-js.md#f-6d5e1e36c6) | js | 157 | 10,137 | 13 | 旧鱼塘页 HTML 视图模块（farm/js/ui-pond.js）：提供独立鱼塘页的 HTML 渲染函数 U.pond（三口塘卡片、撒食/增氧/起网按钮、鱼苗品种选择行与右侧塘口升级面板）；当前前端主路由已将养殖与鱼… |
| [`public/_v024/minigames/pass/farm/js/ui-process.js`](03-frontend-js.md#f-e39a12c103) | js | 142 | 8,223 | 11 | 加工台独立页 HTML 视图模块（farm/js/ui-process.js）：实现加工台页面 HTML 渲染——显示当前生产中主工单卡与进度、后续排队队列（带高级优先标签和品质标签分布）以及右侧有库存原料排产列表，导… |
| [`public/_v024/minigames/pass/farm/js/ui-ranch.js`](03-frontend-js.md#f-c6698cbf1d) | js | 307 | 20,879 | 24 | 养殖/牧场 HTML 视图模块（farm/js/ui-ranch.js）：包含旧版独立牧场页渲染 U.ranch 以及当前合并养殖页主函数 U.livestock（把畜栏与鱼塘统一成三列 lv-card 网格、右侧陆养… |
| [`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31) | js | 67 | 2,078 | 11 | 农庄页面共享 UI 工具模块（farm/js/ui-shared.js）：初始化 window.YYZ_UI 命名空间并提供各子视图公用的辅助函数——HTML 转义 esc、分秒格式化 fmtTime、图标代理 ico… |
| [`public/_v024/minigames/pass/farm/styles.css`](05-frontend-css.md#f-43be2680e5) | css | 12 | 550 | 13 | 独立农庄页样式总入口（farm/styles.css）：仅由 12 条带 ?v=20261229-55 版本参数的 @import 组成，按顺序引入基础、各子页面、响应式、紧凑布局和最后覆盖的 ui-refresh 样… |
| [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) | svg | 17 | 5,854 | 1 | 站点图标：挂着织带的「缘」字通行证，朱红渐变底。被 `index.html`、`showcase.html` 的 `<link rel="icon">`、页面里的品牌图标和 `manifest.webmanifest`… |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) | js | 257 | 9,552 | 28 | 开盒音效（ES module）：用 WebAudio 现场合成全部声音，没有音频文件，导出 `foley`。包括拿起、撕条、弹开、滑出、翻面等动作音和五档星级的揭晓音。静音设置存在 `localStorage`，由 `… |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | text | 100 | 4,819 | 1 | 本目录四个字体（Outfit、Bebas Neue、Noto Sans SC、Noto Serif SC）的版权声明与 SIL Open Font License 1.1 授权文本。 |
| [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) | other | 51 | 14,456 | 1 | 盒面与界面数字用的拉丁印刷体：Outfit 的可变字重子集，在 `ui.css` 里叫 `Pass Print`。 |
| [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) | other | 22 | 4,100 | 1 | 盒面与挂绳用的窄体英文：Bebas Neue 的子集，在 `ui.css` 里叫 `Pass Narrow`。 |
| [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) | other | 125 | 28,044 | 1 | 盒面汉字用的黑体：Noto Sans SC 的可变字重子集，在 `ui.css` 里叫 `Pass Print SC`。 |
| [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) | other | 5 | 2,552 | 1 | 品牌名、登录标题和印章用的宋体：思源宋体粗体的子集，在 `ui.css` 里叫 `YYZ Serif`。 |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a) | js | 177 | 7,400 | 35 | 首页卡片脚本（ES module），由 `app.js` 导入 `createHomeView` 并注入接口与跳转能力。负责黄历、签到与低保、图鉴进度、行情摘要（每 15 秒刷新）和最近抽到的卡；轮播、公告和活动仍由 … |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) | html | 506 | 30,390 | 206 | 主游戏单页骨架 HTML（游戏目录下的 index.html）：单页应用顶层结构，静态声明启动屏、登录/注册入口、游戏主界面外壳（顶栏、标签导航与各主视图容器）、通用弹窗与轻提示节点，并内联明暗主题预初始化脚本与 SV… |
| [`public/_v024/minigames/pass/manifest.webmanifest`](04-frontend-html.md#f-496277817a) | json | 13 | 438 | 14 | Web App Manifest（PWA 清单），由 `index.html` 的 `<link rel="manifest" href="./manifest.webmanifest?v=<版本>">` 引用，让浏览… |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) | js | 700 | 26,448 | 84 | 看盘图表模块（ES module），由 `market.js` 导入 `createChart` 和几个格式化函数。用一张 canvas 画分时或 K 线主图、均线或布林带、成交量，以及 MACD、RSI、KDJ 之一… |
| [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) | css | 475 | 23,270 | 274 | 模拟股市页面的样式，由 `index.html` 在 `style.css` 之后加载，桌面、中屏和手机三种布局都在这里。类名以 `mk-` 开头，沿用 `style.css` 的主题变量，另在 `.market-vi… |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d) | js | 914 | 41,906 | 162 | 模拟股市前端页面模块（market.js）：导出 createMarketView 实现股市界面（每 2 秒轮询快照、行情列表筛选排序、个股 K 线周期与均线/MACD 等副图切换、囤股与杠杆下单、持仓管理与资讯榜单）… |
| [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) | js | 82 | 2,764 | 16 | 页面切换过渡 `glide`、导航滑块 `createTabGlide`，以及系统栏颜色 `setSystemBars`、`coverSystemBars`。 |
| [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) | js | 155 | 8,261 | 10 | 通行证背景光晕着色器与工厂模块（pass-glow.js）：定义背景柔光片元着色器 AURA_FRAGMENT（按款式模板生成星轨/镜湖等光效以及隐藏/棱彩主题光、开盒闪光），并导出 makeGlow 创建带光点粒子的… |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c) | js | 193 | 6,766 | 24 | 通行证 3D 检视舞台模块（pass-inspect.js）：基于共享模型模块中的 Stage 基类实现 Inspect 类（挂载立体通行证模型与背景光晕，处理拖动旋转、点击翻面、滚轮/双指缩放平移、对光看磨损以及拍照… |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | js | 666 | 35,180 | 42 | 通行证立体模型与 3D 舞台基础模块（pass-model.js）：three.js 实现的立体通行证网格、正反印刷自定义着色器（含深度图分层错开、光栅翻图、棱彩流光与磨损质感）、挂带与贴图释放工具，以及通用画布舞台基… |
| [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | js | 179 | 9,229 | 38 | 品质与款式纯数据工具模块（pass-traits.js）：不依赖 three.js 的纯函数与常量库——五档品质类名与颜色、官方星级转换（officialStars/starsText/starClass）、阶段文案、… |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91) | js | 162 | 6,481 | 23 | 编辑资料弹窗模块（profile-edit.js）：导出 openProfileEditor——在「我的」页弹出修改昵称与头像对话框，头像图片完全在浏览器本地用 canvas 裁剪缩放成 256 像素正方形 JPEG（… |
| [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea) | css | 180 | 12,141 | 128 | 开盒动画的样式，由 `index.html` 在 `draw.css` 之后加载：全屏外壳、连抽进度、3D 画布的光晕与撕条提示、摊开全部结果的卡墙、放大亮相和关键帧，并为横屏手机压缩上下两条。类名以 `rv-`、`h… |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | js | 443 | 17,597 | 78 | 开盒演出主控模块（reveal.js）：导出 playReveal 与 preloadReveal——管理全屏开盒外壳与品质统计，单抽拆一盒出卡、连抽撕整盒后按品质节奏逐张翻开，全部看完或跳过后在卡墙摊开结果；按需加载… |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b) | js | 109 | 4,939 | 16 | 分享卡片绘制与分发模块（share-card.js）：导出 openShare——把当前展示的通行证通过 3D 舞台快照合成一张带品质色光晕背景、标题和星级/钢印/磨损文字的分享海报（棱彩星标用渐变绘制），优先调用安卓… |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a) | css | 61 | 4,037 | 42 | 公开展示页样式表（showcase.css）：为独立公开分享页面定义深色背景与金色主题变量、最大宽 980px 居中容器与品牌页眉页脚、左右双列展示卡片网格（卡面大图区与右侧信息/操作列）以及移动端单列响应式布局和加载… |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) | html | 38 | 1,042 | 19 | 公开展示页 HTML 入口（showcase.html）：轻量静态页面骨架（标题「缘缘庄通行证 · 展示」），引入 card-viewer.css 与 showcase.css，主体为品牌栏和展示内容挂载容器 #sho… |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84) | js | 118 | 4,968 | 17 | 公开展示页脚本（showcase.js）：读取地址栏查询参数 u 中的玩家编号，请求公开分享接口获取数据并渲染卡面与玩家归属/星级款式/磨损钢印信息；支持复制分享链接、回退复制方案以及点击或自动打开 card-view… |
| [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) | css | 1,081 | 38,021 | 399 | 主界面基础样式表（style.css）：游戏主应用最先加载的核心样式——定义深色与浅色主题变量和镭射渐变 --foil、表单按钮/卡片格子/图鉴网格/弹窗提示的基础样式，以及整屏锁定外壳布局、顶栏、个人展示面板和新增的… |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) | css | 474 | 28,159 | 333 | 界面层样式，在 `style.css` 和 `market.css` 之后加载并覆盖它们。包含四个本地字体、品牌图标与铜钱、登录页、导航栏与滑块、页面切换过渡、盒面风格的首页轮播与首页各卡片、「我的」页、头像与编辑资料… |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | js | 776 | 31,508 | 83 | 3D 盒子开盒与待机模型模块（unbox.js）：基于 three.js 与 box-art 纹理构建单包与整箱 3D 盒子（撕条交互、盒盖回弹开启、单抽出卡与整箱逐张发牌翻面）以及抽卡页可旋转待机盒子 Showcas… |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c) | js | 155 | 6,094 | 22 | 在线更新脚本（ES module），由 `app.js` 导入 `createUpdater`。负责安卓安装包的下载入口与新版提示、旧页面的刷新提示，以及和安卓外壳（`window.ArkApp`、`window.ar… |
| [`public/_v024/minigames/pass/vendor/three.LICENSE.txt`](04-frontend-html.md#f-fceed44257) | text | 21 | 1,081 | 1 | three.js 的 MIT 许可证，分发库文件时需要保留。 |
| [`public/_v024/minigames/pass/vendor/three.core.min.js`](04-frontend-html.md#f-35a5a5bf60) | other | 6 | 381,124 | 1 | three.js 0.180.0 的核心压缩文件，供 `three.module.min.js` 导入，由 `unbox.js` 间接使用。 |
| [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) | other | 6 | 338,908 | 1 | three.js 0.180.0 的主模块压缩文件，由 `unbox.js` 按需导入，用于单抽的 3D 开盒。 |
| [`sql/001_init.sql`](09-sql.md#f-1bf4e21b16) | sql | 78 | 3,468 | 61 | 历史 MySQL/MariaDB 迁移脚本的第 0 阶段（文件头注明 `ark-game, phase 0 (accounts + save storage)`，原用法 `mysql -uarkgame -p ark_… |
| [`sql/002_draw.sql`](09-sql.md#f-8398799e54) | sql | 16 | 668 | 10 | 历史 MySQL/MariaDB 迁移脚本第 2 步：为抽卡层增加两张全局计数表 `pass_serials`（按卡面 key 的序号）和 `pass_counters`（命名计数器），预置 `instance` 计数… |
| [`sql/003_device_guest.sql`](09-sql.md#f-e04b197218) | sql | 19 | 999 | 11 | 历史 MariaDB 迁移脚本第 3 步：实现「每个浏览器设备只有一份游客存档」——给 `sessions` 加 `device_hash` 列、新建 `guest_devices` 映射表，并登记版本 `003_de… |
| [`sql/README.md`](09-sql.md#f-fca6a46d45) | markdown | 8 | 344 | 1 | `sql/` 目录的简短英文说明（8 行）：声明当前生效的数据库是 SQLite，由 `sqlite-schema.sql` 在 `ARK_DB_PATH`（默认 `data/ark-game.sqlite`）初始化；… |
| [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | sql | 276 | 9,735 | 204 | SQLite 数据库结构文件（sql/sqlite-schema.sql）：单文件库的完整建表与索引定义（IF NOT EXISTS 幂等执行）——包含账号/玩家/会话/设备/恢复码/头像/幂等、钢印与实例号计数、股市… |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c) | js | 273 | 16,122 | 99 | 账号与抽卡单元测试文件（test/account.test.mjs）：使用系统临时 SQLite 库和固定种子随机源运行 node:test——覆盖游客绑定/福利防刷、昵称头像校验、新版官方卡池与权重规则、离线抽卡合并… |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70) | js | 79 | 3,510 | 28 | 本地预览 `app/dev.js` 的测试：用临时数据库和空闲端口真正启动一次，核对页面、图片、接口转发、登录状态和越界路径；`npm test` 运行。 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507) | js | 114 | 5,351 | 26 | 农庄接口集成测试文件（test/farm.test.mjs）：连接临时 SQLite 数据库调用真实服务端 farm.js 模块（新版模块化农庄接口）——验证读档自动初始化与钱包同步、publicState 剥离 fa… |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26) | js | 156 | 6,852 | 35 | 行情引擎的性质测试，不用数据库：单跳上限、涨跌对称、不穿仓、强平价一致、盯盘等级单调、汇率系数有界、散户一边倒时仍无正期望、囤股估值和财报夜日程。 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad) | js | 320 | 16,761 | 59 | 股市流程测试：在系统临时目录建库，跑初始化与当日走势、下单、撤单、容量限制、随机交易守恒、囤股买卖、自动卖出、匿名、注销、拆股、每周结算、签到与低保，结束后删除临时目录。 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210) | js | 59 | 2,389 | 30 | `app/release.js` 的测试：未发布、缺文件、正常发布、下载、越界路径和损坏的发布信息。 |
| [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) | js | 10 | 305 | 2 | 测试共用的可复现随机源，不用于线上行情。 |
| [`tests/test-draw-merge-offline.mjs`](10-deploy-meta.md#f-b4bb348da0) | js | 572 | 30,216 | 84 | 抽卡合并离线回归脚本（tests/test-draw-merge-offline.mjs）：零第三方依赖、不连网不碰真实数据库的独立测试——把真实业务模块复制到系统临时目录并配合同快照回滚的内存版 mock 数据库执行… |
| [`tests/test-farm-v41-engine.mjs`](10-deploy-meta.md#f-11d35240b9) | js | 451 | 23,563 | 148 | 模块化农庄引擎离线测试脚本（tests/test-farm-v41-engine.mjs）：零依赖离线测试——在 Node vm 沙箱内直接加载 app/farm-engine 下 5 个真实引擎文件（数值表与服务端一… |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | js | 111 | 5,162 | 32 | 农庄同步与缓存版本升级脚本（tools/sync-farm.mjs）：本地构建维护工具——以 data/farm-catalog.json 为准重写前端 farm/js/data.js 的 DATA 数据段（保留辅助函… |

## 图片目录

| 目录 | 数量 | 字节 | 说明 |
|---|---|---|---|
| [`design/card3d-all`](11-assets.md#g-eddf8d8231) | 4 | 1,319,449 | 4 张图，都不在 `public/` 下、不会被线上提供。`e1-ground.png`（700×1400，带透明通道）是精一卡面共用的底图，由 `make-cutout.py` 推算并在 `--only-new` 时… |
| [`design/card3d/assets`](11-assets.md#g-77aa487ae1) | 10 | 4,631,811 | 3D 检视视觉稿 `design/card3d/index.html` 的素材目录，共 10 张，只有 3 张被该页 `<img>` 引用：`backdrop-desktop.png`（1600×1000）与 `bac… |
| [`design/card3d`](11-assets.md#g-59ef245e54) | 30 | 63,693,098 | 「通行证 3D 检视」视觉提案的 30 张 PNG 效果截图（约 63.7 MB），只在 `design/card3d/README.md` 的「预览文件」一节被列出，没有代码引用、不随线上发布；按 6 个迭代版本各 … |
| [`public/_v024/minigames/pass/farm/assets/art/creatures`](11-assets.md#g-7b46522147) | 7 | 108,437 | 养殖生物素材目录（farm/assets/art/creatures/）：存放 7 张 PNG 格式的牧场牲畜与鱼塘游鱼形象素材（鸡、牛、羊、蜂、鲤鱼、鲈鱼、锦鲤），供素材映射层 art-assets.js 在养殖卡片… |
| [`public/_v024/minigames/pass/farm/assets/art/dishes`](11-assets.md#g-46cdee277a) | 12 | 745,060 | 菜品图片素材目录（farm/assets/art/dishes/）：存放 12 张 PNG 格式的客栈菜品与饮品图片（如白菜丸子、番茄炒蛋、手擀面、珍珠凉糕及果汁类饮品），供菜品图标函数 A.dish 在菜单与点单界面… |
| [`public/_v024/minigames/pass/farm/assets/art/ingredients`](11-assets.md#g-ba78f6fb01) | 15 | 681,089 | 食材原料图片素材目录（farm/assets/art/ingredients/）：存放 15 张 PNG 格式的农作物与加工/副产原料图片（糯米、玉米、辣椒、土豆、蛋奶羊毛及鳞肉珍珠等），供原料物品徽章 A.token… |
| [`public/_v024/minigames/pass/farm/assets/customers`](11-assets.md#g-6329da2559) | 3 | 1,737,930 | 顾客形象素材目录（farm/assets/customers/）：存放 3 张 PNG 格式的客栈到访顾客立绘图片（laiwanting、peilika、yifeng），供客栈座位卡 slotHtml 按订单顾客 im… |
| [`public/_v024/minigames/pass`](11-assets.md#g-e6f970a1ef) | 2 | 152,323 | 应用图标的两张 PNG，图案与 `favicon.svg` 相同：`icon-180.png` 供苹果设备添加到主屏幕（`apple-touch-icon`），`icon-512.png` 供 manifest 使用，… |
| [`public/_v024/minigames/pass/media/card-art`](11-assets.md#g-e13e9665c7) | 1062 | 210,012,226 | 没有边框和文字的干员立绘目录，1062 张 WebP，命名 `{干员id}_{stage}.webp`，每张卡一张。407 张精一是 `design/card3d-all/make-cutout.py` 从成品卡面抠出… |
| [`public/_v024/minigames/pass/media/card-depth`](11-assets.md#g-c3dc03e02e) | 794 | 10,879,456 | 稀有及以上卡面的深度图，灰度无损 WebP，人物轮廓外是有上限的缓坡，196×392，共 794 张（精二 377 张、精一史诗 139 张、6 星 278 张，6 星的取自精二，其中棱彩版 `_4.webp` 的绿色… |
| [`public/_v024/minigames/pass/media/card-faces`](11-assets.md#g-3e819efeb5) | 1062 | 324,138,713 | 成品卡面图片目录（media/card-faces/）：共 1062 张 700×1400 竖版 JPG 成品卡面（784 张官方精一/精二活跃卡对应卡面加上 278 张软退役六星材质卡面），全部在卡片目录与卡面资源映… |
| [`public/_v024/minigames/pass/media/cards`](11-assets.md#g-ed7c37d9c0) | 407 | 15,797,832 | 按干员（不分阶段）存放的原始低清卡面，407 张 JPEG、命名 `{干员id}.jpg`，与 `data/catalog.json` 的 407 个干员一一对应：400 张是 187×375 的源站通行证小图（带 `… |
| [`public/_v024/minigames/pass/media/showcase`](11-assets.md#g-a7128e5d40) | 36 | 7,074,380 | 旧版抽卡页横幅用的高清立绘：36 张 WebP，全部是精二（`{干员id}_2.webp`），透明底全身立绘、长边 900px。抽卡页重做后改用 `media/card-faces` 的成品卡面，当前代码里已经没有任何… |
| [`public/_v024/minigames/pass/media/thumbs`](11-assets.md#g-3b47fcdf48) | 1062 | 24,871,125 | 卡片缩略图目录（media/thumbs/）：共 1062 张 180×360 小尺寸 JPG 缩略图，按 {干员id}_{stage}.jpg 命名与完整目录卡 key 一一对应（含软退役材质卡），在卡片对象 thu… |

逐张图片见 [素材清单](12-assets-list.md)。

