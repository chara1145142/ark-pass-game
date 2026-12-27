# 缘缘庄通行证 · Ark Pass Game

非商业同人网页游戏：通行证抽盒、持有仓库、按源文件分类的图鉴、双形态 3D 卡面检视、个人展示与公开分享。

本仓库是**可自行搭建的完整源码包**：服务端代码、前端 UI、SQLite schema、初始数据、全部运行时素材（卡面、卡面原图、缩略图等）都在仓库里。

## 功能

- 56 期 / 1062 张通行证的抽卡与图鉴
- 每次抽取独立按固定绝对概率结算：从 2 星到 5 星，混盒池 73.3/21/4.5/1.2，每日池 70/27/2.75/0.25；同星级内等概率
- 6 星卡 278 张，139 位有 5 星卡的干员各有红色背景和白色棱彩两种：混盒池 0.2%，每日池 0.05%，从 2 星里扣
- 无 8 盒托盘、无换盘机制；单抽/十连/百连直接按抽数结算
- 通行证仓库、抽卡页仓库入口
- 同一角色 E1/E2 两形态并排打包，逐个打开 3D 检视
- 抽卡页立绘按原图比例自适应（桌面 6 张自适应方格、手机 2 张）
- 3D 检视与开盒共用同一套通行证模型：拖动旋转、点一下翻面、双指缩放、对光、看磨损近景；磨损会变成卡面上的磨边、掉漆和划痕
- 卡面款式：多数是默认款式（素面；6 星红卡叫猩红，棱彩卡叫殿堂），每抽有 10% 的概率出特殊款式，每个星级各四种（2 星是简单的光效）；特殊款式磨损最高 50%，不会被自动售卖。特效垫在人物后面，不挡画面；立体卡按每张立绘的深度图整幅分出前后，光栅卡倾斜时会翻到同一位干员的另一张立绘
- 可以把通行证生成图片，分享、保存或复制文字
- 十连、百连一张张翻开，点跳过直接看全部
- 图鉴顶部“我的展示”：默认展示仓库中成色最佳的通行证，支持自定义展示与公开展示链接
- 公开展示页无需登录
- 设备绑定游客：同设备一个游客存档，游客会话仅限原设备；新手缘元每台设备只发一次
- 自定义昵称和头像，显示在好友、榜单和公开展示页
- 每张通行证有钢印号：同一款从 0001 到 9999 随机，不重复，号码越小越难出，0520、1314 这类有特殊含义的号也更难出，小于 0100 的只出现在特殊款式上；0000 抽不到，只能手动发
- 默认款式单抽容易出磨损高的旧卡，十连以上成色更好
- 正式账号支持多页面、多设备同时在线
- 登录闸门、注册、恢复码找回密码、游客账号自助注销
- 抽卡页每日卡池轮换倒计时，默认北京时间 04:00 刷新
- 手机端适配：底部五个入口（首页、抽卡、农庄、股市、我的），深色与浅色两套配色
- 首页黄历、开卡动画
- 安卓 APP，支持在线更新（见「安卓 APP」一节）
- 农庄：种田、牧场、鱼塘、客栈和好友串门（见「农庄」一节）
- 模拟股市：15 个标的、囤股与 2–50 倍杠杆、分时与 K 线、常用技术指标、诱多诱空、财报夜、NPC 大户和周榜（见「模拟股市」一节）
- 每日签到与每周低保

## 技术栈

- Node.js 20（ESM）+ Fastify 5
- SQLite（better-sqlite3，WAL 模式），启动时自动建表
- 原生 JavaScript / CSS / HTML，无前端打包步骤
- systemd + nginx
- Playwright 仅用于设计稿/卡面生成脚本，不影响运行

## 仓库结构

```text
app/                         Fastify 服务端
  db.js / auth.js / draw.js  SQLite 数据层、账号与游客设备、抽盒
  state.js / showcase.js     存档、展示
  profile.js                 昵称与头像
  market*.js                 模拟股市：引擎、运行时、NPC 与快讯、每日汇率
  farm*.js                   农庄：规则引擎与接口
  welfare.js                 每日签到与每周低保
  release.js                 安卓安装包的版本信息与下载
data/                        初始种子、卡池、卡面资源映射；不包含线上 SQLite 数据库
sql/                         SQLite schema；MySQL 文件仅作历史参考
public/
  _v024/minigames/pass/      前端 UI + 全部运行时素材
    media/                   卡面、卡面原图、深度图、缩略图、展示图等
    fonts/                   标题用的思源宋体子集，附 OFL 许可
android/                     安卓 APP 外壳与打包脚本
deploy/                      systemd、nginx、一键 bootstrap
test/                        账号、模拟股市、农庄与安装包发布的测试，npm test 运行
design/                      3D 卡面视觉原型、卡面生成/渲染脚本与数据
  card3d/                    3D 检视原型
  card3d-all/                卡面生成脚本与卡面数据
```

## 快速搭建

要求：Linux（Debian/Ubuntu 为例）、Node.js 20+、nginx、npm、git、systemd。

```bash
# 1. 取仓库到 /opt/ark-game（bootstrap 默认使用此路径）
sudo git clone https://github.com/zerogzy/ark-pass-game.git /opt/ark-game
cd /opt/ark-game

# 2. 如有已有网站的默认 nginx 站点，可先关闭；否则会与你自己的域名绑定冲突
[ -e /etc/nginx/sites-enabled/default ] && sudo rm -f /etc/nginx/sites-enabled/default

# 3. 可选：换成自己的域名；不设则按 Host/默认站点匹配
sudo sed -i 's/server_name _;/server_name your-domain.example;/' deploy/ark-game.nginx.conf

# 4. 安装依赖、创建 /etc/ark-game.env、建 systemd 服务、安装 nginx 配置并启动
sudo bash deploy/bootstrap.sh
```

启动后访问：

```text
http://your-domain.example/_v024/minigames/pass/
```

本地访问可将 `your-domain.example` 换成你设置的域名；若保留 `server_name _;`，则确保没有其他 nginx 默认站点抢占 80 端口。

### 首次运行行为

- `deploy/bootstrap.sh` 会：
  - 创建 `arkgame` 系统用户
  - 创建权限为 600 的 `/etc/ark-game.env`（由 root 管理）
  - 在 `/opt/ark-game` 执行 `npm ci --omit=dev`
  - 安装 `/etc/systemd/system/ark-game.service`
  - 安装 `/etc/nginx/conf.d/ark-game.conf`
  - 启动 `ark-game.service`
- SQLite 数据库位于 `/opt/ark-game/data/ark-game.sqlite`，首次启动时按 `sql/sqlite-schema.sql` 自动初始化，不预置任何正式账号。
- 种子存档来自 `data/seed-state.json`；卡池和卡面资源映射来自 `data/catalog.json`、`data/card-assets.json`。
- 每日卡池轮换倒计时默认按北京时间每天 04:00 刷新；如需改时间，在 `/etc/ark-game.env` 设置 `ARK_DAILY_RESET_HOUR`（0–23）。
- 线上 SQLite 数据库、真实账号、会话、设备映射、备份、服务器密钥、GitHub 凭据均**不在仓库中**。

## 手动运行（开发）

```bash
npm ci
ARK_HOST=127.0.0.1 ARK_PORT=3010 ARK_DB_PATH=./data/dev.sqlite node app/server.js
```

API 前缀为 `/api`；生产环境 nginx 将 `/_v024/minigames/pass/api/` 反向代理到 `127.0.0.1:3010`。前端是由 nginx 静态提供的 `public/_v024/minigames/pass/`。

## 模拟股市

服务启动后每 2 秒推进一次行情，首次启动会补 7 天历史 K 线（约 5 秒）。玩法说明在页面的「规则」里。

两种玩法：

- **囤股**：低买高卖，没有杠杆，不会爆仓；涨到成本 3 倍自动卖出。
- **杠杆**：2–50 倍做多或做空，可设止盈止损，会爆仓。

财报夜每天北京时间 12:30 和 20:30 各 20 分钟，全场波动放大。

改数值前先看 `app/market-engine.js` 开头的说明，改完运行 `npm test`。

| 环境变量 | 默认值 | 说明 |
|---|---|---|
| `ARK_MARKET_ENABLED` | `true` | 设为 `false` 关闭股市；已有持仓会冻结到重新开启 |
| `ARK_MARKET_POOL` | `50000` | 资金池初始缘元，只在首次建库时生效 |
| `ARK_FX_ENABLED` | `true` | 每天从 [Frankfurter](https://frankfurter.dev/) 取一次汇率，换算成当天的波动系数；取不到就沿用旧值 |
| `ARK_FX_BASE_URL` | `https://api.frankfurter.dev` | 自建 Frankfurter 时改成自己的地址 |

## 农庄

种地、养殖、捕鱼、做菜都用缘元，与抽卡、股市共用一个钱包。作物不会枯死，进度在离线时照常推进。

- 收入没有每日上限，只受生长、产出和用餐的时间限制；施肥让剩下的时间减半，每茬一次。每天（北京时间）做完当日庄务另领 80 缘元。
- 客栈的客人只点当前等级和牲口做得出来的菜，不想做可以婉拒换人。
- 互相关注后可以串门，摘走对方少量成熟作物，对方下一茬按同样比例增产。
- 作物、动物、鱼、菜谱和各项数值都在 `data/farm-catalog.json`。改完运行 `npm test`。

## 签到与低保

- 每日签到 50 缘元，另有最多 20 的加成，从股市返还基金里出，基金空了就没有加成。
- 余额低于 20 且没有持仓、囤股时，每周可领一次 100 缘元低保。
- 领取记录同时记在设备上，同一台设备换新存档不能重复领。
- 基础签到和低保是新发的缘元，数额在 `app/welfare.js` 开头调整。

## 安卓 APP

`android/` 是一个网页外壳：打开游戏网址，另外处理返回键、状态栏和断网页。网页更新后 APP 里直接生效，不用重新安装。支持安卓 8.0 及以上。

打包需要 JDK 17 以上，以及安卓 SDK 的 `platforms/android-35` 和 `build-tools/35.0.0`，不需要 Gradle：

```bash
ARK_KEYSTORE_PASSWORD=至少六位 node android/build.mjs https://your-domain.example/_v024/minigames/pass/ /path/to/ark-pass.keystore "这一版更新了什么"
```

`android/build/` 里会生成安装包和 `release.json`，更新说明会显示给玩家。

### 发布与在线更新

把这两个文件放进服务器的 `data/app/` 就算发布，不用重启服务；先放安装包，再放 `release.json`。目录可用环境变量 `ARK_RELEASE_DIR` 改到别处。

| 接口 | 说明 |
|---|---|
| `GET /api/app_release` | 当前版本：`version_code`、`version_name`、`notes`、`size`；还没发布时 `release` 为 `null` |
| `GET /api/app_download` | 下载安装包，浏览器打开即可下载；还没发布时返回 404 |

两个接口都不用登录，外网地址是 `/_v024/minigames/pass/api/app_release` 和 `/_v024/minigames/pass/api/app_download`。发布后，登录页和「我的」页会出现下载入口（苹果设备不显示）。

APP 在启动和回到前台时检查更新，最多每 30 分钟一次；点「稍后」后 24 小时内不再弹出，在「我的」页可以手动检查。玩家确认后，APP 自己下载并调起系统安装；第一次更新时，系统会要求允许「安装未知应用」。签名不同或版本更低的包，系统会拒绝安装。

页面自身也会检查更新：`index.html` 里 `app.js` 的版本戳变了，还开着旧页面的玩家会收到刷新提示。所以改前端时要更新版本戳。

### 注意

- 签名文件不存在时会自动新建。之后每次更新都要用同一个签名文件和密码，请放在仓库外并备份；丢了的话，玩家只能卸载重装。
- 网址在打包时写进 APP。换网址要重新打包，玩家也要重新安装，所以正式分发前先定好域名。
- 正式分发请用 `https://`；`http://` 会明文传输密码，只适合测试。
- 发新版前，把 `android/build.mjs` 里的 `VERSION_CODE` 加 1，并修改 `VERSION_NAME`，否则 APP 不会认为有更新。

## 管理命令

```bash
cd /opt/ark-game
set -a; . /etc/ark-game.env; set +a

node app/admin.js issue-recovery-code user@example.com
node app/admin.js revoke-sessions user@example.com
node app/admin.js revoke-recovery-codes user@example.com
node app/admin.js list-accounts
node app/admin.js clear-profile RI-XXXXXXXXXX   # 清空违规的昵称和头像
node app/admin.js give-pass RI-XXXXXXXXXX char_002_amiya:3 0 2   # 发一张卡：卡号、钢印号、款式 1–4
node app/admin.js market-status
```

## 设计/卡面脚本

- `design/card3d/`：3D 检视原型（HTML/CSS、样例素材、截图）。
- `design/card3d-all/`：卡面数据解析、下载、渲染脚本，运行需要 Node.js + Playwright + Python/Pillow。
- `design/card3d-all/make-cutout.py`：精一卡面共用一张底图，用它把人物从成品卡面里抠成透明立绘，并给所有卡面做缩略图；换了卡面先跑它，再跑下面的深度图，最后把 `app/catalog.js` 的 `ART_VERSION` 加 1。
- `design/card3d-all/make-stars.py`：把卡面上的品质标画成星星，并从 5 星卡做出红色和白色棱彩两种 6 星卡；整套换卡面时在 `make-cutout.py` 和 `make-depth.py` 之后跑，新增有 5 星卡的干员后也要跑。
- `design/card3d-all/make-people.py`：`make-stars.py` 自动认人物，个别画面会认错，用它按指定的位置重新抠出人物；要在 `make-stars.py` 之前跑。
- `design/card3d-all/make-depth.py`：给 3 星及以上的卡面生成深度图（`media/card-depth/`），换了立绘要重新生成；模型和用法写在脚本开头。
- 原始 784 张卡面素材已经随 `public/.../media/` 提供，通常不需要重新生成。
- 预览合集 `ark-pass-card-v6.1-previews.zip` 超过 GitHub 单文件限制，已拆成两个均小于 100 MB 的分卷，放在 `design/card3d-all/`：
  - `ark-pass-card-v6.1-previews.zip.part-00`（94,371,840 bytes）
  - `ark-pass-card-v6.1-previews.zip.part-01`（81,275,265 bytes）
  - 合并后原 ZIP 的 SHA-256：`205413556660495ffbc3ab6ca1cf33ec3095a4b29979fbcc2c4721239120975b`
  - Linux/macOS 合并：
    ```bash
    cd design/card3d-all
    cat ark-pass-card-v6.1-previews.zip.part-00 ark-pass-card-v6.1-previews.zip.part-01 > ark-pass-card-v6.1-previews.zip
    ```
  - Windows 命令提示符合并：
    ```bat
    cd design\card3d-all
    copy /b ark-pass-card-v6.1-previews.zip.part-00+ark-pass-card-v6.1-previews.zip.part-01 ark-pass-card-v6.1-previews.zip
    ```
    合并后校验：
    ```powershell
    Get-FileHash .\ark-pass-card-v6.1-previews.zip -Algorithm SHA256
    ```
  - 解压前必须先合并；`design/card3d-all/README.md` 也保留了生成脚本。
- 设计脚本通过环境变量指定地址：`ARK_PASS_API_BASE`（默认 `http://127.0.0.1:3010`）和 `ARK_PASS_PUBLIC_BASE`（默认 `http://127.0.0.1/_v024/minigames/pass`），不要在脚本中写死服务器地址或 IP。

## 数据与隐私

- 本仓库不包含线上 SQLite 数据库、会话 Cookie、账号密码、服务器 IP、服务器域名、运维备份或第三方 API 密钥。
- 生产环境请自行生成 `/etc/ark-game.env`，不要把生成的 env、数据库或密钥提交到 Git。
- 账号密码使用 scrypt 哈希；会话 Cookie 为 HttpOnly + SameSite；游客设备映射存服务端数据库。
- 部署配置中的 `your-domain.example` 是占位符，请按自己的服务器/域名修改后再执行 bootstrap。

## 权利声明

本项目是非商业同人游戏，与《明日方舟》/鹰角网络无隶属关系；相关角色、名称与素材权利归原权利方所有。若权利方要求，请下架或删除相关内容。代码与素材仅用于非商业同人交流。
