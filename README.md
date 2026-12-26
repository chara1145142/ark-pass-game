# 缘缘庄通行证 · Ark Pass Game

非商业同人网页游戏：通行证抽盒、持有仓库、按源文件分类的图鉴、双形态 3D 卡面检视、个人展示与公开分享。

本仓库是**可自行搭建的完整源码包**：服务端代码、前端 UI、SQLite schema、初始数据、全部运行时素材（卡面、卡面原图、缩略图等）都在仓库里。

## 功能

- 56 期 / 784 张通行证的抽卡与图鉴
- 每次抽取独立按固定绝对概率结算：混盒池 73.3/21/4.5/1.2，每日池 70/27/2.75/0.25（品质概率；同品质内等概率）
- 无 8 盒托盘、无换盘机制；单抽/十连/百连直接按抽数结算
- 通行证仓库、抽卡页仓库入口
- 同一角色 E1/E2 两形态并排打包，逐个打开 3D 检视
- 抽卡页立绘按原图比例自适应（桌面 6 张自适应方格、手机 2 张）
- 3D 卡面：真实卡芯厚度、翻转、对光、拖拽旋转、双击翻面、分享
- 图鉴顶部“我的展示”：默认展示仓库中成色最佳的通行证，支持自定义展示与公开展示链接
- 公开展示页无需登录
- 设备绑定游客：同设备一个游客存档，游客会话仅限原设备
- 正式账号支持多页面、多设备同时在线
- 登录闸门、注册、恢复码找回密码、游客账号自助注销
- 抽卡页每日卡池轮换倒计时，默认北京时间 04:00 刷新
- 手机端适配
- 模拟股市：15 个标的、囤股与 2–50 倍杠杆、K 线、诱多诱空、财报夜、NPC 大户、量化盯盘和周榜（见「模拟股市」一节）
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
  market*.js                 模拟股市：引擎、运行时、NPC 与快讯、每日汇率
  welfare.js                 每日签到与每周低保
data/                        初始种子、卡池、卡面资源映射；不包含线上 SQLite 数据库
sql/                         SQLite schema；MySQL 文件仅作历史参考
public/
  _v024/minigames/pass/      前端 UI + 全部运行时素材
    media/                   卡面、卡面原图、缩略图、展示图等
deploy/                      systemd、nginx、一键 bootstrap
test/                        模拟股市的测试，npm test 运行
design/                      3D 卡面视觉原型、卡面生成/渲染脚本与数据
  card3d/                    3D 检视原型
  card3d-all/                784 张卡面生成脚本与卡面数据
```

## 快速搭建

要求：Linux（Debian/Ubuntu 为例）、Node.js 20+、nginx、npm、git、systemd。

```bash
# 1. 取仓库到 /opt/ark-game（bootstrap 默认使用此路径）
sudo git clone https://github.com/chara1145142/ark-pass-game.git /opt/ark-game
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

服务启动后每 2 秒推进一次行情，首次启动会补 7 天历史 K 线（约 5 秒）。玩法规则在页面的「规则」里对玩家公开。

两种玩法：

- **囤股**：低买高卖，没有杠杆，不会爆仓；涨到成本 3 倍自动卖出。
- **杠杆**：2–50 倍做多或做空，可设止盈止损，会爆仓。

防止印钞靠四条规则，改数值前先看 `app/market-engine.js` 开头的说明，改完运行 `npm test`：

- 每一跳的涨跌期望为 0。剧本、散户多空比、财报夜、爆仓和汇率只改变波动大小，不改变方向。
- 单跳最多 0.5%，加上最高手续费仍小于维持保证金率 0.7%，所以不会穿仓。
- 杠杆单笔最多赚保证金的 5 倍，囤股最多到成本的 3 倍，下单时就向资金池锁定这笔赔付，池子付不起就不接单。股市净发出的缘元不会超过 `ARK_MARKET_POOL`。
- 玩家的买卖不推动价格，快讯和 NPC 只依据已经发生的行情，避免小号对敲和内幕套利。

累计净赚越多，「量化盯盘」等级越高，手续费和盈利抽成也越高（抽成最高 20%）；亏回去会降级。

- 散户越是一边倒做多，越容易抽到诱多剧本，做空则容易抽到诱空，幅度也更大。
- 财报夜每天北京时间 12:30 和 20:30 各 20 分钟，全场波动放大，随机 3 个主角再放大。
- 每周一结算收割款：资金池超出初始资金的部分 80% 销毁，20% 进返还基金。

| 环境变量 | 默认值 | 说明 |
|---|---|---|
| `ARK_MARKET_ENABLED` | `true` | 设为 `false` 关闭股市；已有持仓会冻结到重新开启 |
| `ARK_MARKET_POOL` | `50000` | 资金池初始缘元，只在首次建库时生效 |
| `ARK_FX_ENABLED` | `true` | 每天从 [Frankfurter](https://frankfurter.dev/) 取一次汇率，换算成当天的波动系数；取不到就沿用旧值 |
| `ARK_FX_BASE_URL` | `https://api.frankfurter.dev` | 自建 Frankfurter 时改成自己的地址 |

## 签到与低保

- 每日签到 50 缘元，另有最多 20 的加成，从股市返还基金里出，基金空了就没有加成。
- 余额低于 20 且没有持仓、囤股时，每周可领一次 100 缘元低保。
- 基础签到和低保是新发的缘元，数额在 `app/welfare.js` 开头调整。

## 管理命令

```bash
cd /opt/ark-game
set -a; . /etc/ark-game.env; set +a

node app/admin.js issue-recovery-code user@example.com
node app/admin.js revoke-sessions user@example.com
node app/admin.js revoke-recovery-codes user@example.com
node app/admin.js list-accounts
node app/admin.js market-status
```

## 设计/卡面脚本

- `design/card3d/`：3D 检视原型（HTML/CSS、样例素材、截图）。
- `design/card3d-all/`：卡面数据解析、下载、渲染脚本，运行需要 Node.js + Playwright + Python/Pillow。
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
