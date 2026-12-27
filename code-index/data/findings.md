## 整理发现

首次建索引时（提交 `1b934ce`）由程序比对出来的事实，都没有改动项目文件，是否处理由你决定。处理掉一条，就从 `data/findings.md` 里删掉对应的行。

| 发现 | 依据 |
|---|---|
| `data/seed-state.json` 内嵌了 43 个其他玩家的编号（`RI-…`）和昵称：`farm.shareholders[].top[]` 33 个、`polish.leaderboard[]` 15 个，其中 5 个两处都有。`newGuestState()` 会把整份模板深拷贝进每个新游客存档，再经 `POST /api/state` 原样下发 | [运行时数据](08-data.md)、`app/state.js` 的 `newGuestState()` |
| 种子存档 57 个顶层字段里，有 36 个的字段名在后端和前端代码里一次都没出现（`farm`、`hideout`、`polish` 等遗留内容） | [运行时数据 · seed-state.json](08-data.md) 的「字段名在代码中出现」一列 |
| `media/cards/` 与 `media/thumbs/` 有 249 组字节级相同的图片；`design/card3d-all/viewer.css` 与 `design/card3d/viewer.css`、`design/card3d-all/card-assets.json` 与 `data/card-assets.json` 也完全相同 | [图片素材 · 内容完全相同的图片](11-assets.md)、[交叉引用](13-xref.md) |
| `design/card3d-all/render-local.html` 引用的 `./cards-render-local.js` 不在仓库里 | [交叉引用 · 引用了但仓库里不存在的文件](13-xref.md) |
| 设计数据里写死了域名 `ark.rainfall.asia`（7 个数据文件，每个 784 或 1568 处），而 README 要求不要写死服务器地址 | [交叉引用 · 出现的外部域名](13-xref.md) |
| 代码读取、但 `.env.example` 没列出的环境变量：`ARK_DATA_DIR`、`ARK_COOKIE_NAME`、`ARK_TRUST_PROXY`、`ARK_BODY_LIMIT`、`ARK_LOGIN_RATE_LIMIT`、`ARK_LOGIN_RATE_WINDOW_SEC`、`ARK_RECOVERY_TTL_HOURS`（后端）；`ARK_PASS_API_BASE`、`ARK_PASS_PUBLIC_BASE`、`START_ISSUE`、`WORKERS`、`RENDER_HTML`（设计脚本） | [交叉引用 · 环境变量](13-xref.md#环境变量) |
| 后端有 6 条 `POST` 路由当前前端没有调用：`/api/quotes`、`/api/broadcasts`、`/api/system_stock`、`/api/app_portfolio_pulse`、`/api/serial_lookup`、`/api/lungmen` | [交叉引用 · HTTP 路由](13-xref.md#http-路由) |
| `schema_migrations` 表有建表语句，但代码里没有任何 SQL 用到它 | [交叉引用 · 数据库](13-xref.md#数据库) |
| 12 个文件在仓库里本身是 CRLF 或混合换行（含 `app.js`、`index.html`、`card-viewer.js`、`data/catalog.json`），其余文本文件是 LF；本机 `core.autocrlf=true`，编辑这些文件时容易产生整文件的换行符差异 | `git ls-files --eol`；各文件小节的「仓库内换行」 |
| 语义复核另外标出了一批「有定义、无调用」的代码，例如 `getSession`、`sleep`、`allIssueNumbers`、`getCards`、`emptyOverview`、`closeCardViewer`（仓库内无人导入）、`maybeReloadAfterError`，以及 `style.css` 里已没有对应 DOM 的遗留样式（`.hero*`、`.tray-grid`、`.top-nav` 等） | 对应条目的说明文字 |
