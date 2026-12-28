# 交叉引用

按主题汇总的机械提取结果：每一行都带源码位置。

[← 返回索引首页](README.md)

## HTTP 路由

| 方法 | 路径 | 定义位置 | 处理中调用 | 前端调用点 |
|---|---|---|---|---|
| GET | `/healthz` | [`app/server.js`](02-backend.md#f-75230ab44c):81 | — | — |
| POST | `/api/state` | [`app/server.js`](02-backend.md#f-75230ab44c):86 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`stateForSession`](02-backend.md#u-c6c4c0ad9d) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1364（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1587（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1814（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1830（api()） |
| POST | `/api/guest` | [`app/server.js`](02-backend.md#f-75230ab44c):91 | [`checkRate`](02-backend.md#u-53478323f0) [`createGuest`](02-backend.md#u-ac08392931) [`setSessionCookie`](02-backend.md#u-2212628467) [`parseState`](02-backend.md#u-dd31a95096) [`publicState`](02-backend.md#u-081bed2479) [`applyDynamicState`](02-backend.md#u-7b55c6c3a8) [`nowSec`](02-backend.md#u-7ef54d3d0b) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1467（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1490（api()） |
| POST | `/api/profile` | [`app/server.js`](02-backend.md#f-75230ab44c):104 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`saveProfile`](02-backend.md#u-065404bd39) | [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):154（api()） |
| GET | `/api/avatar/:token` | [`app/server.js`](02-backend.md#f-75230ab44c):109 | [`sendAvatar`](02-backend.md#u-9b393dffc5) | — |
| POST | `/api/quotes` | [`app/server.js`](02-backend.md#f-75230ab44c):114 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`HttpError`](02-backend.md#u-3d8d4af116) [`quoteKeysForSeries`](02-backend.md#u-af83f7f1be) [`nowSec`](02-backend.md#u-7ef54d3d0b) | — |
| GET | `/api/catalog` | [`app/server.js`](02-backend.md#f-75230ab44c):127 | [`getCatalogPayload`](02-backend.md#u-d017d94f8e) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):446（fetch()） |
| GET | `/api/app_release` | [`app/server.js`](02-backend.md#f-75230ab44c):130 | [`releaseInfo`](02-backend.md#u-7ba1f01cee) | [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):51（fetch()） |
| GET | `/api/app_download` | [`app/server.js`](02-backend.md#f-75230ab44c):131 | [`sendApk`](02-backend.md#u-94f33186a7) | — |
| POST | `/api/draw` | [`app/server.js`](02-backend.md#f-75230ab44c):133 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`draw`](02-backend.md#u-7ba9afb799) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1608（api()） |
| POST | `/api/set_auto_sell` | [`app/server.js`](02-backend.md#f-75230ab44c):138 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`setAutoSell`](02-backend.md#u-80d1b27cfd) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1723（api()） |
| POST | `/api/showcase` | [`app/server.js`](02-backend.md#f-75230ab44c):143 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`setShowcase`](02-backend.md#u-d146acc65d) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1016（api()） |
| GET | `/api/public_showcase/:player` | [`app/server.js`](02-backend.md#f-75230ab44c):148 | [`getPublicShowcase`](02-backend.md#u-23e8fcd965) | [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):43（fetch()） |
| POST | `/api/market_snapshot` | [`app/server.js`](02-backend.md#f-75230ab44c):151 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`marketSnapshot`](02-backend.md#u-ec307bbbea) | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):110（api()）<br>[`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):539（api()） |
| POST | `/api/market_open` | [`app/server.js`](02-backend.md#f-75230ab44c):156 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`openPosition`](02-backend.md#u-d351da34b9) | — |
| POST | `/api/market_spot` | [`app/server.js`](02-backend.md#f-75230ab44c):163 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`tradeSpot`](02-backend.md#u-fcb62c32c2) | — |
| POST | `/api/market_close` | [`app/server.js`](02-backend.md#f-75230ab44c):169 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`closePosition`](02-backend.md#u-f2f544da16) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):696（api()） |
| POST | `/api/market_protect` | [`app/server.js`](02-backend.md#f-75230ab44c):174 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`protectPosition`](02-backend.md#u-96cafb58a8) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):718（api()） |
| POST | `/api/market_rank` | [`app/server.js`](02-backend.md#f-75230ab44c):180 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`marketRank`](02-backend.md#u-68c256220a) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):567（api()） |
| POST | `/api/farm/state` | [`app/server.js`](02-backend.md#f-75230ab44c):191 | [`farmCall`](02-backend.md#u-796b89f59e) | [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):405（api()） |
| POST | `/api/farm/action` | [`app/server.js`](02-backend.md#f-75230ab44c):192 | [`farmCall`](02-backend.md#u-796b89f59e) | — |
| POST | `/api/farm/social` | [`app/server.js`](02-backend.md#f-75230ab44c):193 | [`farmCall`](02-backend.md#u-796b89f59e) [`farmSocial`](02-backend.md#u-2a1758f20c) | — |
| POST | `/api/farm/follow` | [`app/server.js`](02-backend.md#f-75230ab44c):194 | [`farmCall`](02-backend.md#u-796b89f59e) | — |
| POST | `/api/farm/visit` | [`app/server.js`](02-backend.md#f-75230ab44c):195 | [`farmCall`](02-backend.md#u-796b89f59e) | — |
| POST | `/api/farm/steal` | [`app/server.js`](02-backend.md#f-75230ab44c):196 | [`farmCall`](02-backend.md#u-796b89f59e) | — |
| POST | `/api/farm/inbox_read` | [`app/server.js`](02-backend.md#f-75230ab44c):197 | [`farmCall`](02-backend.md#u-796b89f59e) [`readInbox`](02-backend.md#u-60c83c0335) | — |
| POST | `/api/welfare` | [`app/server.js`](02-backend.md#f-75230ab44c):200 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`welfareStatus`](02-backend.md#u-1a04e2d46b) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1159（api()）<br>[`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):99（api()） |
| POST | `/api/welfare_checkin` | [`app/server.js`](02-backend.md#f-75230ab44c):205 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`claimCheckin`](02-backend.md#u-57bf8f416d) | — |
| POST | `/api/welfare_relief` | [`app/server.js`](02-backend.md#f-75230ab44c):210 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`claimRelief`](02-backend.md#u-4ee4f4afe7) | — |
| POST | `/api/session` | [`app/server.js`](02-backend.md#f-75230ab44c):218 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) [`checkPlayerHeader`](02-backend.md#u-16cbbbcbb3) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2301（api()） |
| POST | `/api/login` | [`app/server.js`](02-backend.md#f-75230ab44c):236 | [`checkRate`](02-backend.md#u-53478323f0) [`login`](02-backend.md#u-f53ca726ec) [`setSessionCookie`](02-backend.md#u-2212628467) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1464（api()） |
| POST | `/api/register` | [`app/server.js`](02-backend.md#f-75230ab44c):244 | [`checkRate`](02-backend.md#u-53478323f0) [`requireSession`](02-backend.md#u-c8483a0a2f) [`registerAccount`](02-backend.md#u-effdcde5fb) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1469（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1813（api()） |
| POST | `/api/delete_guest` | [`app/server.js`](02-backend.md#f-75230ab44c):251 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`deleteGuestAccount`](02-backend.md#u-e75bc83637) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1532（api()） |
| POST | `/api/logout` | [`app/server.js`](02-backend.md#f-75230ab44c):258 | [`logout`](02-backend.md#u-431889965b) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1555（api()） |
| POST | `/api/reset_password` | [`app/server.js`](02-backend.md#f-75230ab44c):264 | [`checkRate`](02-backend.md#u-53478323f0) [`resetPassword`](02-backend.md#u-a4d1f9b498) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1424（api()） |
| POST | `/api/broadcasts` | [`app/server.js`](02-backend.md#f-75230ab44c):272 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`broadcastsResponse`](02-backend.md#u-b79418cefd) | — |
| POST | `/api/system_stock` | [`app/server.js`](02-backend.md#f-75230ab44c):277 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`systemStockResponse`](02-backend.md#u-343a7e7631) | — |
| POST | `/api/app_portfolio_pulse` | [`app/server.js`](02-backend.md#f-75230ab44c):282 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`portfolioPulseResponse`](02-backend.md#u-323449d142) | — |
| POST | `/api/serial_lookup` | [`app/server.js`](02-backend.md#f-75230ab44c):287 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`serialLookupResponse`](02-backend.md#u-15c6cc2fa5) | — |
| POST | `/api/lungmen` | [`app/server.js`](02-backend.md#f-75230ab44c):294 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`HttpError`](02-backend.md#u-3d8d4af116) | — |
| POST | `/api/:action` | [`app/server.js`](02-backend.md#f-75230ab44c):304 | [`HttpError`](02-backend.md#u-3d8d4af116) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1141（api()）<br>[`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):131（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):414（fetch()） |

> 运行时实际注册的路由表与上表逐条一致（见 [完整性证据](EVIDENCE.md) 的 C3）。GET 路由另由 Fastify 自动补出同路径的 HEAD。

## 前端发起的请求

| 位置 | 所在函数 | 方式 | 请求 | 命中的路由 |
|---|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1016 | [`saveShowcase`](03-frontend-js.md#u-8de2899d7a) | api() | `showcase` | `POST /api/showcase` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1141 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-08fe55338a) | api() | `welfare_${button.dataset.welfare}` | `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1159 | [`openWelfare`](03-frontend-js.md#u-adfe1a8988) | api() | `welfare` | `POST /api/welfare` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1364 | [`loadSession`](03-frontend-js.md#u-723c146576) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1424 | [`form.addEventListener('submit') callback`](03-frontend-js.md#u-4db507fdec) | api() | `reset_password` | `POST /api/reset_password` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1464 | [`submitAuth`](03-frontend-js.md#u-01bcbb867f) | api() | `login` | `POST /api/login` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1467 | [`submitAuth`](03-frontend-js.md#u-01bcbb867f) | api() | `guest` | `POST /api/guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1469 | [`submitAuth`](03-frontend-js.md#u-01bcbb867f) | api() | `register` | `POST /api/register` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1490 | [`enterGuest`](03-frontend-js.md#u-fe517e4993) | api() | `guest` | `POST /api/guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1532 | [`confirm.addEventListener('click') callb…`](03-frontend-js.md#u-d64fc5849e) | api() | `delete_guest` | `POST /api/delete_guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1555 | [`logout`](03-frontend-js.md#u-bf63295a82) | api() | `logout` | `POST /api/logout` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1587 | [`refreshState`](03-frontend-js.md#u-f36f7f6781) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1608 | [`performDraw`](03-frontend-js.md#u-ef948df574) | api() | `draw` | `POST /api/draw` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1723 | [`body.querySelector('#asSave').addEventL…`](03-frontend-js.md#u-b741480149) | api() | `set_auto_sell` | `POST /api/set_auto_sell` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1813 | [`body.querySelector('#bindForm').addEven…`](03-frontend-js.md#u-af0c8c5fc4) | api() | `register` | `POST /api/register` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1814 | [`body.querySelector('#bindForm').addEven…`](03-frontend-js.md#u-af0c8c5fc4) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1830 | [`maybeReloadAfterError`](03-frontend-js.md#u-eff18a47b8) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2301 | [`boot`](03-frontend-js.md#u-f4d63666b2) | api() | `session` | `POST /api/session` `POST /api/:action` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):405 | [`sync`](03-frontend-js.md#u-20324896c6) | api() | `farm/state` | `POST /api/farm/state` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):427 | [`queue.then(fn) callback`](03-frontend-js.md#u-a7ff002b1c) | api() | `path` | （动态路径） |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):99 | [`loadWelfare`](03-frontend-js.md#u-eb32b50d00) | api() | `welfare` | `POST /api/welfare` `POST /api/:action` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):110 | [`loadMarket`](03-frontend-js.md#u-1977e85fb6) | api() | `market_snapshot` | `POST /api/market_snapshot` `POST /api/:action` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):131 | [`claim`](03-frontend-js.md#u-82b940600d) | api() | `welfare_${button.dataset.claim}` | `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):539 | [`load`](03-frontend-js.md#u-f1d664cf7d) | api() | `market_snapshot` | `POST /api/market_snapshot` `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):567 | [`loadRank`](03-frontend-js.md#u-3e6580471f) | api() | `market_rank` | `POST /api/market_rank` `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):656 | [`placeOrder`](03-frontend-js.md#u-b4ce2edc72) | api() | `path` | （动态路径） |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):696 | [`closeOrder`](03-frontend-js.md#u-536fdbc3af) | api() | `market_close` | `POST /api/market_close` `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):718 | [`$('#marketProtect').addEventListener('s…`](03-frontend-js.md#u-a9d5821526) | api() | `market_protect` | `POST /api/market_protect` `POST /api/:action` |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):154 | [`$('form').addEventListener('submit') ca…`](03-frontend-js.md#u-6ce49aa640) | api() | `profile` | `POST /api/profile` `POST /api/:action` |
| [`app/market-macro.js`](02-backend.md#f-eb4b31f808):46 | [`fetchMacro`](02-backend.md#u-68c5fdf878) | fetch() | `url` | （动态路径） |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):7 | [`response`](06-design-code.md#u-9397e82dd6) | fetch() | `${apiBase}/api/catalog` | （动态路径） |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):17 | [`worker`](06-design-code.md#u-0809bf5097) | fetch() | `url` | （动态路径） |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):12 | [`ok`](06-design-code.md#u-f23298283a) | fetch() | `url` | （动态路径） |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):13 | [`ok`](06-design-code.md#u-1cc7f3ada3) | fetch() | `url` | （动态路径） |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):414 | [`api`](03-frontend-js.md#u-ae78fde3ef) | fetch() | `./api/${path}` | `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):446 | [`loadCatalog`](03-frontend-js.md#u-c0ce6b96d2) | fetch() | `./api/catalog` | `GET /api/catalog` |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):665 | [`readBitmap`](03-frontend-js.md#u-10bf0f5d85) | fetch() | `url` | （动态路径） |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):43 | [`load`](03-frontend-js.md#u-b5f37e92d0) | fetch() | `./api/public_showcase/${encodeURIComponent(player)}` | `GET /api/public_showcase/:player` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):51 | [`loadRelease`](03-frontend-js.md#u-65b914411e) | fetch() | `./api/app_release` | `GET /api/app_release` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):60 | [`pageOutdated`](03-frontend-js.md#u-ff9833e4b0) | fetch() | `./` | （动态路径） |

## 服务端钩子与进程事件

| 位置 | 调用 | 参数 |
|---|---|---|
| [`app/server.js`](02-backend.md#f-75230ab44c):52 | `app.removeAllContentTypeParsers` |  |
| [`app/server.js`](02-backend.md#f-75230ab44c):53 | `app.addContentTypeParser` | `'application/json'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):66 | `app.addHook` | `'onSend'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):309 | `app.setNotFoundHandler` | `fn` |
| [`app/server.js`](02-backend.md#f-75230ab44c):313 | `app.setErrorHandler` | `fn` |
| [`app/server.js`](02-backend.md#f-75230ab44c):337 | `app.close` |  |
| [`app/server.js`](02-backend.md#f-75230ab44c):354 | `app.listen` | `{ host: config.host, port: config.port }` |
| [`app/server.js`](02-backend.md#f-75230ab44c):348 | `process.on` | `'SIGINT'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):349 | `process.on` | `'SIGTERM'` |

## 环境变量

| 变量 | .env.example | 代码读取位置 | 其它文件提及 |
|---|---|---|---|
| `ANDROID_HOME` | **未列出** | build.mjs:28 |  |
| `ARK_BODY_LIMIT` | **未列出** | config.js:25 |  |
| `ARK_COOKIE_NAME` | **未列出** | config.js:16 |  |
| `ARK_DAILY_RESET_HOUR` | `4`（L7） | config.js:31 | `README.md` `deploy/bootstrap.sh` |
| `ARK_DATA_DIR` | **未列出** | config.js:5 |  |
| `ARK_DB_PATH` | `/opt/ark-game/data/ark-game.sqlite`（L5） | config.js:22 dev.js:30 dev.js:70 account.test.mjs:12 farm.test.mjs:11 market.test.mjs:11 | `deploy/bootstrap.sh` `sql/README.md` |
| `ARK_DEV_HOST` | **未列出** | dev.js:90 | `README.md` |
| `ARK_DEV_PORT` | **未列出** | dev.js:90 | `README.md` |
| `ARK_FX_BASE_URL` | **未列出** | config.js:35 | `README.md` |
| `ARK_FX_ENABLED` | `true`（L13） | config.js:34 account.test.mjs:13 market.test.mjs:12 | `README.md` |
| `ARK_GUEST_RATE_LIMIT` | **未列出** | config.js:29 |  |
| `ARK_HOST` | `127.0.0.1`（L3） | config.js:14 dev.js:32 | `deploy/bootstrap.sh` |
| `ARK_KEYSTORE_PASSWORD` | **未列出** | build.mjs:20 | `README.md` |
| `ARK_LOG_LEVEL` | `info`（L8） | config.js:26 dev.js:31 | `deploy/bootstrap.sh` |
| `ARK_LOGIN_RATE_LIMIT` | **未列出** | config.js:27 |  |
| `ARK_LOGIN_RATE_WINDOW_SEC` | **未列出** | config.js:28 |  |
| `ARK_MARKET_ENABLED` | `true`（L10） | config.js:32 | `README.md` |
| `ARK_MARKET_POOL` | `50000`（L11） | market.test.mjs:13 config.js:33 | `README.md` |
| `ARK_PASS_API_BASE` | **未列出** | build-cards.mjs:6 | `README.md` |
| `ARK_PASS_PUBLIC_BASE` | **未列出** | resolve-art.mjs:8 | `README.md` |
| `ARK_PORT` | `3010`（L4） | config.js:15 | `README.md` `deploy/bootstrap.sh` |
| `ARK_RECOVERY_TTL_HOURS` | **未列出** | config.js:30 |  |
| `ARK_RELEASE_DIR` | **未列出** | config.js:23 release.test.mjs:13 | `README.md` |
| `ARK_SESSION_DAYS` | `30`（L6） | config.js:17 config.js:18 | `deploy/bootstrap.sh` |
| `ARK_TRUST_PROXY` | **未列出** | config.js:24 |  |
| `NODE_ENV` | `production`（L14） | config.js:13 | `deploy/bootstrap.sh` |
| `RENDER_HTML` | **未列出** | render-cards-fast.mjs:11 render-cards-print.mjs:11 render-cards-skip.mjs:11 render-cards.mjs:10 |  |
| `START_ISSUE` | **未列出** | render-cards-fast.mjs:9 render-cards-print.mjs:9 render-cards-skip.mjs:9 render-cards.mjs:9 |  |
| `WORKERS` | **未列出** | render-cards-fast.mjs:10 render-cards-print.mjs:10 render-cards-skip.mjs:10 |  |

## 数据库

### 表 ↔ 定义 ↔ 使用

| 表 | 定义于 | SQL 使用点（动词@位置） |
|---|---|---|
| `accounts` | 001_init.sql:5（5 列） sqlite-schema.sql:4（5 列） | SELECT@admin.js:23 SELECT@admin.js:78 SELECT@auth.js:73 SELECT@auth.js:246 SELECT@auth.js:297 INSERT@auth.js:303 SELECT@auth.js:368 UPDATE@auth.js:381 SELECT@auth.js:394 |
| `avatars` | sqlite-schema.sql:54（3 列） | DELETE@profile.js:68 INSERT@profile.js:70 SELECT@profile.js:84 |
| `device_perks` | sqlite-schema.sql:44（4 列） | SELECT@auth.js:215 INSERT@auth.js:218 INSERT@welfare.js:61 |
| `follows` | sqlite-schema.sql:114（3 列） | SELECT@farm.js:84 SELECT@farm.js:92 SELECT@farm.js:97 SELECT@farm.js:122 INSERT@farm.js:124 DELETE@farm.js:126 |
| `guest_devices` | 003_device_guest.sql:9（4 列） sqlite-schema.sql:36（4 列） | SELECT@auth.js:101 INSERT@auth.js:110 SELECT@auth.js:116 SELECT@auth.js:188 UPDATE@auth.js:200 DELETE@auth.js:211 INSERT@auth.js:225 DELETE@auth.js:321 DELETE@auth.js:345 |
| `idempotency` | 001_init.sql:60（7 列） sqlite-schema.sql:73（7 列） | DELETE@auth.js:344 SELECT@draw.js:216 INSERT@draw.js:239 |
| `market_candles` | sqlite-schema.sql:132（8 列） | INSERT@market.js:157 DELETE@market.js:236 UPDATE@market.js:473 DELETE@market.js:487 SELECT@market.js:837 SELECT@market.js:851 |
| `market_feed` | sqlite-schema.sql:227（7 列） | INSERT@market.js:173 UPDATE@market.js:479 DELETE@market.js:489 SELECT@market.js:881 SELECT@market.js:882 |
| `market_holdings` | sqlite-schema.sql:184（5 列） | SELECT@market.js:118 DELETE@market.js:406 UPDATE@market.js:409 INSERT@market.js:427 SELECT@market.js:434 SELECT@market.js:440 SELECT@market.js:454 UPDATE@market.js:478 SELECT@market.js:722 SELECT@market.js:738 SELECT@market.js:877 SELECT@market.js:969 SELECT@welfare.js:25 SELECT@market.test.mjs:44 UPDATE@market.test.mjs:265 |
| `market_meta` | sqlite-schema.sql:237（2 列） | INSERT@market.js:152 SELECT@market.js:242 |
| `market_pool` | sqlite-schema.sql:144（8 列） | SELECT@market.js:88 UPDATE@market.js:94 INSERT@market.js:228 SELECT@market.js:884 SELECT@market.js:967 SELECT@welfare.js:19 UPDATE@welfare.js:78 SELECT@market.test.mjs:34 SELECT@market.test.mjs:42 UPDATE@market.test.mjs:279 SELECT@market.test.mjs:282 SELECT@market.test.mjs:284 SELECT@market.test.mjs:290 SELECT@market.test.mjs:298 |
| `market_positions` | sqlite-schema.sql:155（22 列） | SELECT@market.js:117 UPDATE@market.js:342 SELECT@market.js:357 UPDATE@market.js:368 SELECT@market.js:454 UPDATE@market.js:475 DELETE@market.js:490 SELECT@market.js:599 SELECT@market.js:610 INSERT@market.js:633 SELECT@market.js:643 UPDATE@market.js:654 UPDATE@market.js:669 SELECT@market.js:737 SELECT@market.js:875 SELECT@market.js:876 SELECT@market.js:968 SELECT@welfare.js:25 SELECT@market.test.mjs:43 SELECT@market.test.mjs:202 UPDATE@market.test.mjs:264 |
| `market_spot_orders` | sqlite-schema.sql:193（14 列） | SELECT@market.js:119 SELECT@market.js:418 UPDATE@market.js:420 INSERT@market.js:446 DELETE@market.js:491 SELECT@market.js:692 SELECT@market.js:700 INSERT@market.js:726 SELECT@market.js:739 SELECT@market.js:878 SELECT@market.js:879 SELECT@welfare.js:25 SELECT@market.test.mjs:45 |
| `market_symbols` | sqlite-schema.sql:125（4 列） | INSERT@market.js:164 SELECT@market.js:231 SELECT@market.test.mjs:55 UPDATE@market.test.mjs:58 SELECT@market.test.mjs:260 UPDATE@market.test.mjs:263 |
| `market_traders` | sqlite-schema.sql:214（10 列） | INSERT@market.js:146 SELECT@market.js:147 UPDATE@market.js:313 SELECT@market.js:880 SELECT@market.js:949 SELECT@market.test.mjs:35 SELECT@market.test.mjs:220 SELECT@market.test.mjs:243 |
| `n` | **无建表语句** | WITH@account.test.mjs:197 |
| `pass_counters` | 002_draw.sql:9（2 列） sqlite-schema.sql:96（2 列） | INSERT@draw.js:179 SELECT@draw.js:180 UPDATE@draw.js:182 |
| `pass_serials` | 002_draw.sql:3（2 列） sqlite-schema.sql:84（2 列） | CREATE@account.test.mjs:240 INSERT@account.test.mjs:241 UPDATE@account.test.mjs:245 |
| `pass_stamps` | sqlite-schema.sql:90（2 列） | INSERT@draw.js:188 WITH@account.test.mjs:197 SELECT@account.test.mjs:199 SELECT@account.test.mjs:206 SELECT@account.test.mjs:243 |
| `players` | 001_init.sql:15（6 列） sqlite-schema.sql:12（6 列） | DELETE@admin.js:59 SELECT@admin.js:78 SELECT@auth.js:73 SELECT@auth.js:188 INSERT@auth.js:221 SELECT@auth.js:260 SELECT@auth.js:290 UPDATE@auth.js:313 SELECT@auth.js:332 DELETE@auth.js:347 DELETE@auth.js:384 SELECT@draw.js:209 UPDATE@draw.js:235 SELECT@draw.js:366 UPDATE@draw.js:386 SELECT@farm.js:18 UPDATE@farm.js:31 SELECT@farm.js:92 SELECT@farm.js:97 UPDATE@market.js:127 SELECT@market.js:138 SELECT@market.js:393 SELECT@market.js:885 SELECT@market.js:949 SELECT@profile.js:63 UPDATE@profile.js:73 SELECT@showcase.js:81 UPDATE@showcase.js:98 SELECT@showcase.js:109 SELECT@welfare.js:25 UPDATE@welfare.js:51 SELECT@account.test.mjs:36 UPDATE@account.test.mjs:37 UPDATE@account.test.mjs:153 UPDATE@account.test.mjs:193 SELECT@account.test.mjs:194 SELECT@account.test.mjs:221 SELECT@account.test.mjs:229 INSERT@farm.test.mjs:34 SELECT@farm.test.mjs:36 UPDATE@farm.test.mjs:270 SELECT@market.test.mjs:31 SELECT@market.test.mjs:36 INSERT@market.test.mjs:69 SELECT@market.test.mjs:223 INSERT@market.test.mjs:295 |
| `recovery_codes` | 001_init.sql:44（7 列） sqlite-schema.sql:60（7 列） | UPDATE@admin.js:70 SELECT@auth.js:372 UPDATE@auth.js:382 UPDATE@auth.js:403 INSERT@auth.js:407 |
| `schema_migrations` | 001_init.sql:72（2 列） sqlite-schema.sql:101（2 列） | **代码中未使用** |
| `sessions` | 001_init.sql:28（8 列） sqlite-schema.sql:21（9 列） | DELETE@admin.js:59 SELECT@auth.js:73 UPDATE@auth.js:125 INSERT@auth.js:155 DELETE@auth.js:268 UPDATE@auth.js:317 DELETE@auth.js:346 DELETE@auth.js:355 DELETE@auth.js:384 |

### 代码中的全部 SQL 语句

| 位置 | 所在函数 | 动词 | 表 | 语句 |
|---|---|---|---|---|
| [`app/admin.js`](02-backend.md#f-fefad14ecf):23 | [`findAccount`](02-backend.md#u-89fcf03381) | SELECT | `accounts` | `SELECT id, email FROM accounts WHERE email = ? LIMIT 1` |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):59 | [`try`](02-backend.md#u-64e9367b24) | DELETE | `sessions` `players` | `DELETE FROM sessions WHERE player_id IN (SELECT player_id FROM players WHERE account_id = ?)` |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):70 | [`try`](02-backend.md#u-64e9367b24) | UPDATE | `recovery_codes` | `UPDATE recovery_codes SET used_at = ? WHERE account_id = ? AND used_at IS NULL` |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):78 | [`try`](02-backend.md#u-64e9367b24) | SELECT | `accounts` `players` | `SELECT a.id AS account_id, a.email, a.created_at, p.player_id, p.version, p.updated_at FROM accounts a LEFT JOIN players p ON p.account_id = a.id ORDER BY a.id DESC LIMIT 100` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):73 | [`sessionByToken`](02-backend.md#u-f9bdcb70cb) | SELECT | `sessions` `players` `accounts` | `SELECT s.token_hash, s.player_id, s.expires_at, s.device_hash, p.state_json, p.version, p.account_id, a.email FROM sessions s JOIN players p ON p.player_id = s.player_id LEFT JOIN accounts a ON a.id …` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):101 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) | SELECT | `guest_devices` | `SELECT player_id FROM guest_devices WHERE device_hash = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):110 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) | INSERT | `guest_devices` | `INSERT INTO guest_devices (device_hash, player_id) VALUES (?, ?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):116 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) | SELECT | `guest_devices` | `SELECT player_id FROM guest_devices WHERE device_hash = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):125 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) | UPDATE | `sessions` | `UPDATE sessions SET device_hash = ? WHERE token_hash = ? AND device_hash IS NULL` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):155 | [`createSession`](02-backend.md#u-c28c16e364) | INSERT | `sessions` | `INSERT INTO sessions (token_hash, player_id, account_id, device_hash, expires_at, last_seen, ip, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?, ?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):188 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | SELECT | `guest_devices` `players` | `SELECT g.player_id, p.account_id, p.state_json FROM guest_devices g JOIN players p ON p.player_id = g.player_id WHERE g.device_hash = ? FOR UPDATE` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):200 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | UPDATE | `guest_devices` | `UPDATE guest_devices SET last_seen_at = NOW() WHERE device_hash = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):211 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | DELETE | `guest_devices` | `DELETE FROM guest_devices WHERE device_hash = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):215 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | SELECT | `device_perks` | `SELECT checkin_day, relief_week FROM device_perks WHERE device_hash = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):218 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | INSERT | `device_perks` | `INSERT INTO device_perks (device_hash) VALUES (?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):221 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | INSERT | `players` | `INSERT INTO players (player_id, state_json, version) VALUES (?, ?, 1)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):225 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | INSERT | `guest_devices` | `INSERT INTO guest_devices (device_hash, player_id) VALUES (?, ?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):246 | [`login`](02-backend.md#u-f53ca726ec) | SELECT | `accounts` | `SELECT id, email, password_hash FROM accounts WHERE email = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):260 | [`login`](02-backend.md#u-f53ca726ec) | SELECT | `players` | `SELECT player_id FROM players WHERE account_id = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):268 | [`withTransaction(fn) callback`](02-backend.md#u-862d836b5e) | DELETE | `sessions` | `DELETE FROM sessions WHERE token_hash = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):290 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | SELECT | `players` | `SELECT player_id, account_id FROM players WHERE player_id = ? FOR UPDATE` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):297 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | SELECT | `accounts` | `SELECT id FROM accounts WHERE email = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):303 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | INSERT | `accounts` | `INSERT INTO accounts (email, password_hash) VALUES (?, ?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):313 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | UPDATE | `players` | `UPDATE players SET account_id = ? WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):317 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | UPDATE | `sessions` | `UPDATE sessions SET account_id = ? WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):321 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | DELETE | `guest_devices` | `DELETE FROM guest_devices WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):332 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | SELECT | `players` | `SELECT account_id FROM players WHERE player_id = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):344 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | DELETE | `idempotency` | `DELETE FROM idempotency WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):345 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | DELETE | `guest_devices` | `DELETE FROM guest_devices WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):346 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | DELETE | `sessions` | `DELETE FROM sessions WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):347 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | DELETE | `players` | `DELETE FROM players WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):355 | [`logout`](02-backend.md#u-431889965b) | DELETE | `sessions` | `DELETE FROM sessions WHERE token_hash = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):368 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | SELECT | `accounts` | `SELECT id, email FROM accounts WHERE email = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):372 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | SELECT | `recovery_codes` | `SELECT id FROM recovery_codes WHERE account_id = ? AND code_hash = ? AND used_at IS NULL AND expires_at > ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):381 | [`withTransaction(fn) callback`](02-backend.md#u-59be6fc09d) | UPDATE | `accounts` | `UPDATE accounts SET password_hash = ? WHERE id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):382 | [`withTransaction(fn) callback`](02-backend.md#u-59be6fc09d) | UPDATE | `recovery_codes` | `UPDATE recovery_codes SET used_at = ? WHERE id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):384 | [`withTransaction(fn) callback`](02-backend.md#u-59be6fc09d) | DELETE | `sessions` `players` | `DELETE FROM sessions WHERE player_id IN (SELECT player_id FROM players WHERE account_id = ?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):394 | [`issueRecoveryCode`](02-backend.md#u-c4b14c6ac0) | SELECT | `accounts` | `SELECT id, email FROM accounts WHERE email = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):403 | [`withTransaction(fn) callback`](02-backend.md#u-d428d20b53) | UPDATE | `recovery_codes` | `UPDATE recovery_codes SET used_at = ? WHERE account_id = ? AND used_at IS NULL` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):407 | [`withTransaction(fn) callback`](02-backend.md#u-d428d20b53) | INSERT | `recovery_codes` | `INSERT INTO recovery_codes (account_id, code_hash, expires_at, used_at, created_at, created_by) VALUES (?, ?, ?, NULL, NOW(), ?)` |
| [`app/db.js`](02-backend.md#f-c18ecdc614):37 | [`adaptSql`](02-backend.md#u-452ee5ee12) | INSERT |  | `INSERT OR IGNORE INTO` |
| [`app/db.js`](02-backend.md#f-c18ecdc614):74 | [`enqueue(fn) callback`](02-backend.md#u-bcd7e7a9d6) | BEGIN |  | `BEGIN IMMEDIATE` |
| [`app/db.js`](02-backend.md#f-c18ecdc614):80 | [`enqueue(fn) callback`](02-backend.md#u-bcd7e7a9d6) | COMMIT |  | `COMMIT` |
| [`app/db.js`](02-backend.md#f-c18ecdc614):83 | [`enqueue(fn) callback`](02-backend.md#u-bcd7e7a9d6) | ROLLBACK |  | `ROLLBACK` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):179 | [`allocateInstanceIds`](02-backend.md#u-78058d3bf6) | INSERT | `pass_counters` | `INSERT IGNORE INTO pass_counters (name, value) VALUES ('instance', 0)` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):180 | [`allocateInstanceIds`](02-backend.md#u-78058d3bf6) | SELECT | `pass_counters` | `SELECT value FROM pass_counters WHERE name = 'instance' FOR UPDATE` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):182 | [`allocateInstanceIds`](02-backend.md#u-78058d3bf6) | UPDATE | `pass_counters` | `UPDATE pass_counters SET value = value + ? WHERE name = 'instance'` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):188 | [`claimSerial`](02-backend.md#u-f2ab783971) | INSERT | `pass_stamps` | `INSERT IGNORE INTO pass_stamps (card_key, serial) VALUES (?, ?)` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):209 | [`withTransaction(fn) callback`](02-backend.md#u-4ab48a7e0f) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? FOR UPDATE` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):216 | [`withTransaction(fn) callback`](02-backend.md#u-4ab48a7e0f) | SELECT | `idempotency` | `SELECT request_hash, response_json FROM idempotency WHERE player_id = ? AND request_id = ? LIMIT 1` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):235 | [`withTransaction(fn) callback`](02-backend.md#u-4ab48a7e0f) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):239 | [`withTransaction(fn) callback`](02-backend.md#u-4ab48a7e0f) | INSERT | `idempotency` | `INSERT INTO idempotency (player_id, request_id, action, request_hash, status, response_json) VALUES (?, ?, ?, ?, 'done', ?)` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):366 | [`withTransaction(fn) callback`](02-backend.md#u-dd19f221d9) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? FOR UPDATE` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):386 | [`withTransaction(fn) callback`](02-backend.md#u-dd19f221d9) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):18 | [`load`](02-backend.md#u-2b416e7a57) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):31 | [`save`](02-backend.md#u-1e6d6a13da) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1, updated_at = CURRENT_TIMESTAMP WHERE player_id = ?` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):84 | [`requireMutual`](02-backend.md#u-797adfc13d) | SELECT | `follows` | `SELECT 1 FROM follows WHERE (follower_id = ? AND followee_id = ?) OR (follower_id = ? AND followee_id = ?)` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):92 | [`socialOf`](02-backend.md#u-9269ff3cc5) | SELECT | `follows` `players` | `SELECT f.followee_id AS id, ${profileColumns('p')}, EXISTS (SELECT 1 FROM follows b WHERE b.follower_id = f.followee_id AND b.followee_id = f.follower_id) AS mutual FROM follows f JOIN players p ON p…` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):97 | [`socialOf`](02-backend.md#u-9269ff3cc5) | SELECT | `follows` `players` | `SELECT f.follower_id AS id, ${profileColumns('p')} FROM follows f JOIN players p ON p.player_id = f.follower_id WHERE f.followee_id = ? AND NOT EXISTS (SELECT 1 FROM follows b WHERE b.follower_id = f…` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):122 | [`withTransaction(fn) callback`](02-backend.md#u-e94e3c8d1e) | SELECT | `follows` | `SELECT COUNT(*) AS total FROM follows WHERE follower_id = ? AND followee_id <> ?` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):124 | [`withTransaction(fn) callback`](02-backend.md#u-e94e3c8d1e) | INSERT | `follows` | `INSERT OR IGNORE INTO follows (follower_id, followee_id) VALUES (?, ?)` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):126 | [`withTransaction(fn) callback`](02-backend.md#u-e94e3c8d1e) | DELETE | `follows` | `DELETE FROM follows WHERE follower_id = ? AND followee_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):88 | [`loadPool`](02-backend.md#u-3d0b3a6019) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):94 | [`savePool`](02-backend.md#u-538f1777b4) | UPDATE | `market_pool` | `UPDATE market_pool SET balance = ?, escrow = ?, reserved = ?, burned = ?, welfare = ? WHERE id = 1` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):117 | [`lockedReserve`](02-backend.md#u-b12cf41790) | SELECT | `market_positions` | `SELECT COALESCE(SUM(reserve), 0) AS total FROM market_positions WHERE status IN ('pending', 'open') ${own}` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):118 | [`lockedReserve`](02-backend.md#u-b12cf41790) | SELECT | `market_holdings` | `SELECT COALESCE(SUM(cost), 0) AS total FROM market_holdings WHERE 1 = 1 ${own}` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):119 | [`lockedReserve`](02-backend.md#u-b12cf41790) | SELECT | `market_spot_orders` | `SELECT COALESCE(SUM(amount), 0) AS total FROM market_spot_orders WHERE status = 'pending' AND action = 'buy' ${own}` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):127 | [`addBalance`](02-backend.md#u-1686b14def) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.balance', COALESCE(json_extract(state_json, '$.balance'), 0) + CAST(? AS INTEGER)), version = version + 1 WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):138 | [`readBalance`](02-backend.md#u-8e3ec56312) | SELECT | `players` | `SELECT json_extract(state_json, '$.balance') AS balance FROM players WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):146 | [`loadTrader`](02-backend.md#u-55f5523c34) | INSERT | `market_traders` | `INSERT OR IGNORE INTO market_traders (player_id) VALUES (?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):147 | [`loadTrader`](02-backend.md#u-55f5523c34) | SELECT | `market_traders` | `SELECT * FROM market_traders WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):152 | [`saveMeta`](02-backend.md#u-0dffee392a) | INSERT | `market_meta` | `INSERT OR REPLACE INTO market_meta (name, value) VALUES (?, ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):157 | [`saveCandle`](02-backend.md#u-5d33b688c0) | INSERT | `market_candles` | `INSERT OR REPLACE INTO market_candles (code, tf, t, o, h, l, c, v) VALUES (?, ?, ?, ?, ?, ?, ?, ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):164 | [`saveSymbol`](02-backend.md#u-a7cdb13f08) | INSERT | `market_symbols` | `INSERT OR REPLACE INTO market_symbols (code, price, state_json, updated_at) VALUES (?, ?, ?, ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):173 | [`addFeed`](02-backend.md#u-9994312a85) | INSERT | `market_feed` | `INSERT INTO market_feed (t, kind, code, tone, text, price) VALUES (?, ?, ?, ?, ?, ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):228 | [`withTransaction(fn) callback`](02-backend.md#u-a83e1d3fea) | INSERT | `market_pool` | `INSERT OR IGNORE INTO market_pool (id, seed, balance, escrow, reserved, burned) VALUES (1, ?, ?, 0, 0, 0)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):231 | [`withTransaction(fn) callback`](02-backend.md#u-a83e1d3fea) | SELECT | `market_symbols` | `SELECT code, state_json FROM market_symbols` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):236 | [`withTransaction(fn) callback`](02-backend.md#u-a83e1d3fea) | DELETE | `market_candles` | `DELETE FROM market_candles` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):242 | [`withTransaction(fn) callback`](02-backend.md#u-a83e1d3fea) | SELECT | `market_meta` | `SELECT name, value FROM market_meta` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):313 | [`payOut`](02-backend.md#u-e899dd5b05) | UPDATE | `market_traders` | `UPDATE market_traders SET realized = ?, dust = ?, peak = ?, trades = ?, wins = ?, liquidations = ?, week = ?, week_pnl = ?, week_trades = ? WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):342 | [`settle`](02-backend.md#u-756b2647ac) | UPDATE | `market_positions` | `UPDATE market_positions SET status = 'closed', exit_price = ?, reason = ?, payout = ?, closed_at = ? WHERE id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):357 | [`processPositions`](02-backend.md#u-f0e7e42518) | SELECT | `market_positions` | `SELECT * FROM market_positions WHERE status IN ('pending', 'open') ORDER BY id` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):368 | [`processPositions`](02-backend.md#u-f0e7e42518) | UPDATE | `market_positions` | `UPDATE market_positions SET status = 'open', entry = ?, open_tick = ?, opened_at = ? WHERE id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):393 | [`nameOf`](02-backend.md#u-4a6c293a87) | SELECT | `players` | `SELECT ${profileColumns('p')} FROM players p WHERE p.player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):406 | [`sellHolding`](02-backend.md#u-795068ec94) | DELETE | `market_holdings` | `DELETE FROM market_holdings WHERE player_id = ? AND code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):409 | [`sellHolding`](02-backend.md#u-795068ec94) | UPDATE | `market_holdings` | `UPDATE market_holdings SET shares = ?, cost = ? WHERE player_id = ? AND code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):418 | [`processSpot`](02-backend.md#u-b1a13bb030) | SELECT | `market_spot_orders` | `SELECT * FROM market_spot_orders WHERE status = 'pending' ORDER BY id` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):420 | [`finish`](02-backend.md#u-6aa00386bd) | UPDATE | `market_spot_orders` | `UPDATE market_spot_orders SET status = 'done', price = ?, cost = ?, payout = ?, reason = ?, done_at = ? WHERE id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):427 | [`processSpot`](02-backend.md#u-b1a13bb030) | INSERT | `market_holdings` | `INSERT INTO market_holdings (player_id, code, shares, cost, opened_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (player_id, code) DO UPDATE SET shares = shares + excluded.shares, cost = cost + excluded.cost` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):434 | [`processSpot`](02-backend.md#u-b1a13bb030) | SELECT | `market_holdings` | `SELECT * FROM market_holdings WHERE player_id = ? AND code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):440 | [`processSpot`](02-backend.md#u-b1a13bb030) | SELECT | `market_holdings` | `SELECT * FROM market_holdings` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):446 | [`processSpot`](02-backend.md#u-b1a13bb030) | INSERT | `market_spot_orders` | `INSERT INTO market_spot_orders (player_id, request_id, code, action, amount, fee_rate, status, created_at, price, cost, payout, reason, done_at) VALUES (?, ?, ?, 'sell', 100, 0, 'done', ?, ?, ?, ?, '…` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):454 | [`CROWD_SQL`](02-backend.md#u-57d684e2db) | SELECT | `market_positions` `market_holdings` | `SELECT code, SUM(long) AS long, SUM(short) AS short FROM ( SELECT code, CASE WHEN side > 0 THEN margin ELSE 0 END AS long, CASE WHEN side < 0 THEN margin ELSE 0 END AS short FROM market_positions WHE…` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):473 | [`splitIfNeeded`](02-backend.md#u-628de5f66d) | UPDATE | `market_candles` | `UPDATE market_candles SET o = o * ?, h = h * ?, l = l * ?, c = c * ? WHERE code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):475 | [`splitIfNeeded`](02-backend.md#u-628de5f66d) | UPDATE | `market_positions` | `UPDATE market_positions SET entry = entry * ?, tp = tp * ?, sl = sl * ? WHERE code = ? AND status IN ('pending', 'open')` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):478 | [`splitIfNeeded`](02-backend.md#u-628de5f66d) | UPDATE | `market_holdings` | `UPDATE market_holdings SET shares = shares / ? WHERE code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):479 | [`splitIfNeeded`](02-backend.md#u-628de5f66d) | UPDATE | `market_feed` | `UPDATE market_feed SET price = price * ? WHERE code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):487 | [`prune`](02-backend.md#u-01ccb23d2b) | DELETE | `market_candles` | `DELETE FROM market_candles WHERE tf = ? AND t < ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):489 | [`prune`](02-backend.md#u-01ccb23d2b) | DELETE | `market_feed` | `DELETE FROM market_feed WHERE id <= (SELECT MAX(id) FROM market_feed) - 400` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):490 | [`prune`](02-backend.md#u-01ccb23d2b) | DELETE | `market_positions` | `DELETE FROM market_positions WHERE status = 'closed' AND closed_at < ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):491 | [`prune`](02-backend.md#u-01ccb23d2b) | DELETE | `market_spot_orders` | `DELETE FROM market_spot_orders WHERE status = 'done' AND done_at < ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):599 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | SELECT | `market_positions` | `SELECT * FROM market_positions WHERE player_id = ? AND request_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):610 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | SELECT | `market_positions` | `SELECT COUNT(*) AS count FROM market_positions WHERE player_id = ? AND status IN ('pending', 'open')` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):633 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | INSERT | `market_positions` | `INSERT INTO market_positions (player_id, request_id, code, side, margin, leverage, reserve, fee_rate, cut_rate, status, tp, sl, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):643 | [`ownActivePosition`](02-backend.md#u-222f671abb) | SELECT | `market_positions` | `SELECT * FROM market_positions WHERE id = ? AND player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):654 | [`withTransaction(fn) callback`](02-backend.md#u-75818426f6) | UPDATE | `market_positions` | `UPDATE market_positions SET close_req = 1 WHERE id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):669 | [`withTransaction(fn) callback`](02-backend.md#u-222002b26c) | UPDATE | `market_positions` | `UPDATE market_positions SET tp = ?, sl = ? WHERE id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):692 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | SELECT | `market_spot_orders` | `SELECT * FROM market_spot_orders WHERE player_id = ? AND request_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):700 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | SELECT | `market_spot_orders` | `SELECT id FROM market_spot_orders WHERE player_id = ? AND code = ? AND status = 'pending'` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):722 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | SELECT | `market_holdings` | `SELECT code FROM market_holdings WHERE player_id = ? AND code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):726 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | INSERT | `market_spot_orders` | `INSERT INTO market_spot_orders (player_id, request_id, code, action, amount, fee_rate, status, created_at) VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):737 | [`forfeitPositions`](02-backend.md#u-9fd9d277f7) | SELECT | `market_positions` | `SELECT COALESCE(SUM(margin), 0) AS total FROM market_positions WHERE player_id = ? AND status IN ('pending', 'open')` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):738 | [`forfeitPositions`](02-backend.md#u-9fd9d277f7) | SELECT | `market_holdings` | `SELECT COALESCE(SUM(cost), 0) AS total FROM market_holdings WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):739 | [`forfeitPositions`](02-backend.md#u-9fd9d277f7) | SELECT | `market_spot_orders` | `SELECT COALESCE(SUM(amount), 0) AS total FROM market_spot_orders WHERE player_id = ? AND status = 'pending' AND action = 'buy'` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):837 | [`marketBars`](02-backend.md#u-0a050d4552) | SELECT | `market_candles` | `SELECT t, o, h, l, c, v FROM market_candles WHERE code = ? AND tf = ? AND t >= ? ORDER BY t DESC LIMIT ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):851 | [`marketTrends`](02-backend.md#u-e1e2c18d3a) | SELECT | `market_candles` | `SELECT code, c FROM market_candles WHERE code IN (${codes.map(() => '?').join(',')}) AND tf = 300 AND t >= ? ORDER BY code, t` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):875 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_positions` | `SELECT * FROM market_positions WHERE player_id = ? AND status IN ('pending', 'open') ORDER BY id DESC` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):876 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_positions` | `SELECT * FROM market_positions WHERE player_id = ? AND status = 'closed' ORDER BY closed_at DESC, id DESC LIMIT 20` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):877 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_holdings` | `SELECT * FROM market_holdings WHERE player_id = ? ORDER BY opened_at DESC` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):878 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_spot_orders` | `SELECT * FROM market_spot_orders WHERE player_id = ? AND status = 'pending' ORDER BY id DESC` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):879 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_spot_orders` | `SELECT * FROM market_spot_orders WHERE player_id = ? AND status = 'done' AND payout IS NOT NULL ORDER BY id DESC LIMIT 20` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):880 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_traders` | `SELECT * FROM market_traders WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):881 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_feed` | `SELECT id, t, kind, code AS symbol, tone, text FROM market_feed ORDER BY id DESC LIMIT 80` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):882 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_feed` | `SELECT t, tone, text, price FROM market_feed WHERE code = ? AND kind = 'review' ORDER BY id DESC LIMIT 30` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):884 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):885 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `players` | `SELECT json_extract(state_json, '$.balance') AS balance FROM players WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):949 | [`marketRank`](02-backend.md#u-68c256220a) | SELECT | `market_traders` `players` | `SELECT t.player_id, t.week_pnl, t.week_trades, ${profileColumns('p')} FROM market_traders t JOIN players p ON p.player_id = t.player_id` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):967 | [`marketStatus`](02-backend.md#u-875c363df1) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):968 | [`marketStatus`](02-backend.md#u-875c363df1) | SELECT | `market_positions` | `SELECT COUNT(*) AS count FROM market_positions WHERE status IN ('pending', 'open')` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):969 | [`marketStatus`](02-backend.md#u-875c363df1) | SELECT | `market_holdings` | `SELECT COUNT(*) AS count FROM market_holdings` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):63 | [`withTransaction(fn) callback`](02-backend.md#u-35dd47f767) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):68 | [`withTransaction(fn) callback`](02-backend.md#u-35dd47f767) | DELETE | `avatars` | `DELETE FROM avatars WHERE player_id = ?` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):70 | [`withTransaction(fn) callback`](02-backend.md#u-35dd47f767) | INSERT | `avatars` | `INSERT INTO avatars (player_id, token, data) VALUES (?, ?, ?)` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):73 | [`withTransaction(fn) callback`](02-backend.md#u-35dd47f767) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.profile', json(?)), version = version + 1, updated_at = CURRENT_TIMESTAMP WHERE player_id = ?` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):84 | [`sendAvatar`](02-backend.md#u-9b393dffc5) | SELECT | `avatars` | `SELECT data FROM avatars WHERE token = ?` |
| [`app/server.js`](02-backend.md#f-75230ab44c):352 | [`try`](02-backend.md#u-369998b0d5) | SELECT |  | `SELECT 1` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):81 | [`withTransaction(fn) callback`](02-backend.md#u-f308bee711) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? LIMIT 1 FOR UPDATE` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):98 | [`withTransaction(fn) callback`](02-backend.md#u-f308bee711) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):109 | [`getPublicShowcase`](02-backend.md#u-23e8fcd965) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? LIMIT 1` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):19 | [`readBonus`](02-backend.md#u-223513a468) | SELECT | `market_pool` | `SELECT welfare FROM market_pool WHERE id = 1` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):25 | [`readStatus`](02-backend.md#u-5c1d544ef5) | SELECT | `market_positions` `market_holdings` `market_spot_orders` `players` | `SELECT json_extract(state_json, '$.balance') AS balance, json_extract(state_json, '$.checkin_day') AS checkin_day, json_extract(state_json, '$.relief_week') AS relief_week, EXISTS (SELECT 1 FROM mark…` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):51 | [`grant`](02-backend.md#u-1c82b5e86b) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.balance', COALESCE(json_extract(state_json, '$.balance'), 0) + CAST(? AS INTEGER), '$.${field}', ?), version = version + 1 WHERE player_id = ?` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):61 | [`grant`](02-backend.md#u-1c82b5e86b) | INSERT | `device_perks` | `INSERT INTO device_perks (device_hash, ${field}) VALUES (?, ?) ON CONFLICT (device_hash) DO UPDATE SET ${field} = excluded.${field}` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):78 | [`withTransaction(fn) callback`](02-backend.md#u-1d10eadd36) | UPDATE | `market_pool` | `UPDATE market_pool SET welfare = welfare - ?, welfare_paid = welfare_paid + ? WHERE id = 1` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):36 | [`stateOf`](10-deploy-meta.md#u-5e081a4dd1) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):37 | [`setBalance`](10-deploy-meta.md#u-9361e6517b) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.balance', ?) WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):153 | [`test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖…`](10-deploy-meta.md#u-04ddea740b) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.mixed_max_draws', 0) WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):193 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c75af3f481) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.mixed_max_draws', 0) WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):194 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c75af3f481) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):197 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c75af3f481) | WITH | `n` `pass_stamps` | `WITH RECURSIVE n(v) AS (SELECT 100 UNION ALL SELECT v + 1 FROM n WHERE v < 8999) INSERT OR IGNORE INTO pass_stamps SELECT json_each.value, v FROM n, json_each(?)` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):199 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c75af3f481) | SELECT | `pass_stamps` | `SELECT COUNT(*) AS n FROM pass_stamps` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):206 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c75af3f481) | SELECT | `pass_stamps` | `SELECT COUNT(*) AS n FROM pass_stamps` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):221 | [`test('手动发卡：可以发 0000，同一款的同一个号只能发一次') cal…`](10-deploy-meta.md#u-e06dd8f8e9) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):229 | [`test('手动发卡：可以发 0000，同一款的同一个号只能发一次') cal…`](10-deploy-meta.md#u-e06dd8f8e9) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):240 | [`test('钢印号：改成随机之前按顺序发的号只搬一次') callback`](10-deploy-meta.md#u-ccf19d907d) | CREATE | `pass_serials` | `CREATE TABLE pass_serials (card_key TEXT NOT NULL PRIMARY KEY, last_serial INTEGER NOT NULL)` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):241 | [`test('钢印号：改成随机之前按顺序发的号只搬一次') callback`](10-deploy-meta.md#u-ccf19d907d) | INSERT | `pass_serials` | `INSERT INTO pass_serials VALUES ('a:1', 3), ('b:1', 1), ('c:1', 0)` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):243 | [`stamps`](10-deploy-meta.md#u-338f4ec1a6) | SELECT | `pass_stamps` | `SELECT card_key \|\| '#' \|\| serial AS s FROM pass_stamps ORDER BY 1` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):245 | [`test('钢印号：改成随机之前按顺序发的号只搬一次') callback`](10-deploy-meta.md#u-ccf19d907d) | UPDATE | `pass_serials` | `UPDATE pass_serials SET last_serial = 9 WHERE card_key = 'b:1'` |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):34 | [`addPlayer`](10-deploy-meta.md#u-22915a65f3) | INSERT | `players` | `INSERT INTO players (player_id, state_json) VALUES (?, ?)` |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):36 | [`stateOf`](10-deploy-meta.md#u-4ae33f2a11) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):270 | [`test('串门：互关才能摘，每人每茬一次，对方收到来信和祈福') callb…`](10-deploy-meta.md#u-71cca280dd) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.farm.plots[0].pending', NULL) WHERE player_id = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):31 | [`balanceOf`](10-deploy-meta.md#u-2f8c2ddf87) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):34 | [`totalMilli`](10-deploy-meta.md#u-340cbf5221) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):35 | [`totalMilli`](10-deploy-meta.md#u-340cbf5221) | SELECT | `market_traders` | `SELECT COALESCE(SUM(dust), 0) AS dust FROM market_traders` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):36 | [`totalMilli`](10-deploy-meta.md#u-340cbf5221) | SELECT | `players` | `SELECT SUM(json_extract(state_json, '$.balance')) AS total FROM players` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):42 | [`assertLedger`](10-deploy-meta.md#u-e1632810fb) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):43 | [`assertLedger`](10-deploy-meta.md#u-e1632810fb) | SELECT | `market_positions` | `SELECT COALESCE(SUM(margin), 0) * 1000 AS cost, COALESCE(SUM(reserve), 0) AS reserve FROM market_positions WHERE status IN ('pending', 'open')` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):44 | [`assertLedger`](10-deploy-meta.md#u-e1632810fb) | SELECT | `market_holdings` | `SELECT COALESCE(SUM(cost), 0) AS cost FROM market_holdings` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):45 | [`assertLedger`](10-deploy-meta.md#u-e1632810fb) | SELECT | `market_spot_orders` | `SELECT COALESCE(SUM(amount), 0) * 1000 AS cost FROM market_spot_orders WHERE status = 'pending' AND action = 'buy'` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):55 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-cebfc3cb82) | SELECT | `market_symbols` | `SELECT state_json FROM market_symbols WHERE code = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):58 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-cebfc3cb82) | UPDATE | `market_symbols` | `UPDATE market_symbols SET state_json = ? WHERE code = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):69 | [`test('初始化：补历史 K 线，重复启动不重置行情') callback`](10-deploy-meta.md#u-449a579af5) | INSERT | `players` | `INSERT INTO players (player_id, state_json) VALUES (?, ?)` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):202 | [`test('随机交易 6000 跳，账目始终守恒且池子付得起') callba…`](10-deploy-meta.md#u-49676dd2be) | SELECT | `market_positions` | `SELECT id, player_id FROM market_positions WHERE status = 'open' AND player_id <> ? ORDER BY id LIMIT 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):220 | [`test('随机交易 6000 跳，账目始终守恒且池子付得起') callba…`](10-deploy-meta.md#u-49676dd2be) | SELECT | `market_traders` | `SELECT * FROM market_traders WHERE trades > 5` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):223 | [`test('随机交易 6000 跳，账目始终守恒且池子付得起') callba…`](10-deploy-meta.md#u-49676dd2be) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):243 | [`test('注销游客时没收未了结保证金，账目不破') callback`](10-deploy-meta.md#u-5849fd80bf) | SELECT | `market_traders` | `SELECT dust FROM market_traders WHERE player_id = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):260 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-bc1f7b4b55) | SELECT | `market_symbols` | `SELECT state_json FROM market_symbols WHERE code = 'KARLAN'` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):263 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-bc1f7b4b55) | UPDATE | `market_symbols` | `UPDATE market_symbols SET state_json = ? WHERE code = 'KARLAN'` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):264 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-bc1f7b4b55) | UPDATE | `market_positions` | `UPDATE market_positions SET entry = ? WHERE id = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):265 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-bc1f7b4b55) | UPDATE | `market_holdings` | `UPDATE market_holdings SET shares = cost / 1000.0 / ? WHERE code = 'KARLAN' AND player_id = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):279 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-aff53bde69) | UPDATE | `market_pool` | `UPDATE market_pool SET balance = seed + 10000000, burned = burned - 10000000 WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):282 | [`test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金') c…`](10-deploy-meta.md#u-ef0e8b4817) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):284 | [`test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金') c…`](10-deploy-meta.md#u-ef0e8b4817) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):290 | [`test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金') c…`](10-deploy-meta.md#u-ef0e8b4817) | SELECT | `market_pool` | `SELECT burned FROM market_pool WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):295 | [`test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人') c…`](10-deploy-meta.md#u-5812995092) | INSERT | `players` | `INSERT INTO players (player_id, state_json) VALUES (?, ?)` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):298 | [`test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人') c…`](10-deploy-meta.md#u-5812995092) | SELECT | `market_pool` | `SELECT welfare FROM market_pool WHERE id = 1` |

## 抛出的错误

| 位置 | 所在函数 | 构造器 | 参数 |
|---|---|---|---|
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):26 | [`if (!['http:', 'https:'].includes(url.p…`](10-deploy-meta.md#u-3e94ccd8bf) | `Error` | `游戏网址要以 http:// 或 https:// 开头` |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):57 | [`try`](02-backend.md#u-64e9367b24) | `Error` | `account not found` |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):68 | [`try`](02-backend.md#u-64e9367b24) | `Error` | `account not found` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):57 | [`checkPlayerHeader`](02-backend.md#u-16cbbbcbb3) | `HttpError` | `412` `当前存档已切换。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):145 | [`requireSession`](02-backend.md#u-c8483a0a2f) | `HttpError` | `401` `message` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):181 | [`createGuest`](02-backend.md#u-ac08392931) | `HttpError` | `400` `无法识别当前设备，请刷新页面后重试。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):236 | [`createGuest`](02-backend.md#u-ac08392931) | `Error` | `无法生成唯一的玩家编号` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):242 | [`login`](02-backend.md#u-f53ca726ec) | `HttpError` | `400` `请填写邮箱和密码。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):253 | [`login`](02-backend.md#u-f53ca726ec) | `HttpError` | `401` `邮箱或密码错误。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):256 | [`login`](02-backend.md#u-f53ca726ec) | `HttpError` | `401` `邮箱或密码错误。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):263 | [`login`](02-backend.md#u-f53ca726ec) | `HttpError` | `500` `账号没有绑定存档。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):281 | [`registerAccount`](02-backend.md#u-effdcde5fb) | `HttpError` | `400` `请填写有效的邮箱地址。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):282 | [`registerAccount`](02-backend.md#u-effdcde5fb) | `HttpError` | `400` `密码需要 8 至 128 个字符。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):283 | [`registerAccount`](02-backend.md#u-effdcde5fb) | `HttpError` | `412` `当前存档已切换。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):284 | [`registerAccount`](02-backend.md#u-effdcde5fb) | `HttpError` | `409` `当前存档已经绑定账号。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):294 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | `HttpError` | `401` `存档不存在。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):295 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | `HttpError` | `409` `当前存档已经绑定账号。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):298 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | `HttpError` | `409` `该邮箱已注册。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):308 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | `HttpError` | `409` `该邮箱已注册。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):329 | [`deleteGuestAccount`](02-backend.md#u-e75bc83637) | `HttpError` | `409` `正式账号不支持自助注销。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):336 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | `HttpError` | `404` `游客存档不存在或已注销。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):338 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | `HttpError` | `409` `正式账号不支持自助注销。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):364 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | `HttpError` | `400` `请填写有效的邮箱地址。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):365 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | `HttpError` | `400` `请填写完整的恢复码。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):366 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | `HttpError` | `400` `密码需要 8 至 128 个字符。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):369 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | `HttpError` | `400` `邮箱或恢复码无效。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):377 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | `HttpError` | `400` `恢复码无效或已过期。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):393 | [`issueRecoveryCode`](02-backend.md#u-c4b14c6ac0) | `HttpError` | `400` `请填写有效的邮箱地址。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):395 | [`issueRecoveryCode`](02-backend.md#u-c4b14c6ac0) | `HttpError` | `404` `账号不存在。` |
| [`app/db.js`](02-backend.md#f-c18ecdc614):54 | [`executeNow`](02-backend.md#u-e5459c38d3) | `Error` | `error.message` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):73 | [`buildPool`](02-backend.md#u-915a3777a0) | `HttpError` | `400` `这个卡池不存在。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):87 | [`buildPool`](02-backend.md#u-915a3777a0) | `HttpError` | `500` `卡池概率数据不完整。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):105 | [`pickFromPool`](02-backend.md#u-b603a7901c) | `HttpError` | `500` `卡池没有可用通行证。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):204 | [`runIdempotent`](02-backend.md#u-446bdaa08a) | `HttpError` | `400` `缺少请求编号。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):212 | [`withTransaction(fn) callback`](02-backend.md#u-4ab48a7e0f) | `HttpError` | `404` `玩家不存在。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):221 | [`withTransaction(fn) callback`](02-backend.md#u-4ab48a7e0f) | `HttpError` | `409` `请求编号与内容不一致，请刷新后重试。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):223 | [`withTransaction(fn) callback`](02-backend.md#u-4ab48a7e0f) | `HttpError` | `409` `请求正在处理，请稍后重试。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):249 | [`drawCore`](02-backend.md#u-95a85336bf) | `HttpError` | `400` `卡池参数错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):252 | [`drawCore`](02-backend.md#u-95a85336bf) | `HttpError` | `400` `这个卡池暂未开放。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):256 | [`drawCore`](02-backend.md#u-95a85336bf) | `HttpError` | `400` `抽卡方式错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):263 | [`drawCore`](02-backend.md#u-95a85336bf) | `HttpError` | `400` `连抽数量错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):269 | [`drawCore`](02-backend.md#u-95a85336bf) | `HttpError` | `500` `卡池价格配置错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):272 | [`drawCore`](02-backend.md#u-95a85336bf) | `HttpError` | `400` `缘元不足，需要 ${totalCost}，当前 ${balance}。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):278 | [`drawCore`](02-backend.md#u-95a85336bf) | `HttpError` | `400` `混盒池本次最多还能抽 ${Math.max(0, max - done)} 抽。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):362 | [`givePass`](02-backend.md#u-f345c067bd) | `HttpError` | `400` `没有这款卡。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):363 | [`givePass`](02-backend.md#u-f345c067bd) | `HttpError` | `400` `钢印号错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):364 | [`givePass`](02-backend.md#u-f345c067bd) | `HttpError` | `400` `款式只能是 1 到 ${FINISH_KINDS}。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):367 | [`withTransaction(fn) callback`](02-backend.md#u-dd19f221d9) | `HttpError` | `404` `玩家不存在。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):368 | [`withTransaction(fn) callback`](02-backend.md#u-dd19f221d9) | `HttpError` | `409` `这款卡的这个钢印号已经发过了。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):395 | [`runIdempotent(session) callback`](02-backend.md#u-e490022892) | `HttpError` | `400` `至少要启用一个自动回收品质。` |
| [`app/farm-engine.js`](02-backend.md#f-59335ec287):19 | [`fail`](02-backend.md#u-95f2a04207) | `HttpError` | `status` `message` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):19 | [`load`](02-backend.md#u-2b416e7a57) | `HttpError` | `404` `没有找到这个农庄号。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):64 | [`farmAction`](02-backend.md#u-7e13889b5c) | `HttpError` | `400` `未知的农庄操作。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):77 | [`targetOf`](02-backend.md#u-c8b279339f) | `HttpError` | `400` `请填写农庄号。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):78 | [`targetOf`](02-backend.md#u-c8b279339f) | `HttpError` | `400` `这是你自己的农庄。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):87 | [`requireMutual`](02-backend.md#u-797adfc13d) | `HttpError` | `403` `互相关注后才能串门。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):123 | [`withTransaction(fn) callback`](02-backend.md#u-e94e3c8d1e) | `HttpError` | `400` `最多关注 ${LIST_MAX} 座农庄。` |
| [`app/limits.js`](02-backend.md#f-5a5c51a8c6):26 | [`checkRate`](02-backend.md#u-53478323f0) | `HttpError` | `429` `操作太频繁，请稍后重试。` |
| [`app/market-macro.js`](02-backend.md#f-eb4b31f808):47 | [`fetchMacro`](02-backend.md#u-68c5fdf878) | `Error` | `汇率接口返回 ${response.status}` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):141 | [`readBalance`](02-backend.md#u-8e3ec56312) | `HttpError` | `404` `玩家不存在。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):553 | [`requireMarket`](02-backend.md#u-0d7d1a6f53) | `HttpError` | `503` `股市暂时休市，请稍后再试。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):559 | [`optionalPrice`](02-backend.md#u-13ca09dc65) | `HttpError` | `400` `止盈止损价格无效。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):564 | [`checkProtection`](02-backend.md#u-aade3d4dfc) | `HttpError` | `400` `side > 0 ? '做多的止盈价要高于现价。' : '做空的止盈价要低于现价。'` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):565 | [`checkProtection`](02-backend.md#u-aade3d4dfc) | `HttpError` | `400` `side > 0 ? '做多的止损价要低于现价。' : '做空的止损价要高于现价。'` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):570 | [`requireRequestId`](02-backend.md#u-2f35ab6fd5) | `HttpError` | `400` `缺少请求编号。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):587 | [`openPosition`](02-backend.md#u-d351da34b9) | `HttpError` | `400` `标的不存在。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):589 | [`openPosition`](02-backend.md#u-d351da34b9) | `HttpError` | `400` `请选择做多或做空。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):591 | [`openPosition`](02-backend.md#u-d351da34b9) | `HttpError` | `400` `杠杆倍数无效。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):593 | [`openPosition`](02-backend.md#u-d351da34b9) | `HttpError` | `400` `保证金至少 ${MIN_MARGIN} 缘元，且必须是整数。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):603 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | `HttpError` | `409` `请求编号与内容不一致，请刷新后重试。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):613 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | `HttpError` | `400` `最多同时持有 ${MAX_POSITIONS} 笔。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):615 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | `HttpError` | `400` `缘元不足，需要 ${margin}，当前 ${balance}。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):623 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | `HttpError` | `400` `` limit >= MIN_MARGIN ? `市场容量有限，这笔保证金最多 ${limit} 缘元。` : '市场容量已满，请等其他持仓了结后再试。' `` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):644 | [`ownActivePosition`](02-backend.md#u-222f671abb) | `HttpError` | `404` `持仓不存在。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):667 | [`withTransaction(fn) callback`](02-backend.md#u-222002b26c) | `HttpError` | `409` `这笔持仓已经了结。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):682 | [`tradeSpot`](02-backend.md#u-fcb62c32c2) | `HttpError` | `400` `标的不存在。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):686 | [`tradeSpot`](02-backend.md#u-fcb62c32c2) | `HttpError` | `400` `买入金额至少 ${MIN_MARGIN} 缘元，且必须是整数。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):687 | [`tradeSpot`](02-backend.md#u-fcb62c32c2) | `HttpError` | `400` `请选择买入或卖出。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):688 | [`tradeSpot`](02-backend.md#u-fcb62c32c2) | `HttpError` | `400` `卖出比例无效。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):695 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | `HttpError` | `409` `请求编号与内容不一致，请刷新后重试。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):703 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | `HttpError` | `409` `上一笔还没成交，请稍等两秒。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):708 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | `HttpError` | `400` `缘元不足，需要 ${amount}，当前 ${balance}。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):714 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | `HttpError` | `400` `` limit >= MIN_MARGIN ? `市场容量有限，这次最多买入 ${limit} 缘元。` : '市场容量已满，请卖出一些或等其他人了结后再试。' `` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):723 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | `HttpError` | `400` `你没有囤 ${def.name}。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):29 | [`cleanNickname`](02-backend.md#u-9eac466d46) | `HttpError` | `400` `昵称格式不对。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):31 | [`cleanNickname`](02-backend.md#u-9eac466d46) | `HttpError` | `400` `昵称最多 ${NICKNAME_MAX} 个字。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):32 | [`cleanNickname`](02-backend.md#u-9eac466d46) | `HttpError` | `400` `昵称不能只有空白。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):33 | [`cleanNickname`](02-backend.md#u-9eac466d46) | `HttpError` | `400` `昵称里的符号太多了。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):51 | [`readAvatar`](02-backend.md#u-8a3c5b047d) | `HttpError` | `400` `头像图片太大了。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):54 | [`readAvatar`](02-backend.md#u-8a3c5b047d) | `HttpError` | `400` `头像图片格式不对，请换一张。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):64 | [`withTransaction(fn) callback`](02-backend.md#u-35dd47f767) | `HttpError` | `404` `玩家不存在。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):85 | [`sendAvatar`](02-backend.md#u-9b393dffc5) | `HttpError` | `404` `头像不存在。` |
| [`app/release.js`](02-backend.md#f-39429b437c):33 | [`sendApk`](02-backend.md#u-94f33186a7) | `HttpError` | `404` `安装包还没有发布。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):117 | [`app.post('/api/quotes') callback`](02-backend.md#u-577f7997a2) | `HttpError` | `400` `参数错误。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):119 | [`app.post('/api/quotes') callback`](02-backend.md#u-577f7997a2) | `HttpError` | `400` `期数不存在。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):299 | [`app.post('/api/lungmen') callback`](02-backend.md#u-6d8caa7a38) | `HttpError` | `501` `街市功能尚未开放。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):306 | [`app.post('/api/:action') callback`](02-backend.md#u-48b3e6342d) | `HttpError` | `501` `该功能尚未开放。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):84 | [`withTransaction(fn) callback`](02-backend.md#u-f308bee711) | `HttpError` | `404` `玩家存档不存在。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):92 | [`withTransaction(fn) callback`](02-backend.md#u-f308bee711) | `HttpError` | `400` `展示通行证参数错误。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):94 | [`withTransaction(fn) callback`](02-backend.md#u-f308bee711) | `HttpError` | `404` `没有找到这张通行证，请刷新仓库后重试。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):107 | [`getPublicShowcase`](02-backend.md#u-23e8fcd965) | `HttpError` | `404` `没有找到这个展示。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):110 | [`getPublicShowcase`](02-backend.md#u-23e8fcd965) | `HttpError` | `404` `没有找到这个展示。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):34 | [`readStatus`](02-backend.md#u-5c1d544ef5) | `HttpError` | `404` `玩家不存在。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):74 | [`withTransaction(fn) callback`](02-backend.md#u-1d10eadd36) | `HttpError` | `409` `今天已经签到过了。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):90 | [`withTransaction(fn) callback`](02-backend.md#u-f1051b530f) | `HttpError` | `409` `本周低保已经领过了。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):91 | [`withTransaction(fn) callback`](02-backend.md#u-f1051b530f) | `HttpError` | `400` `余额低于 ${RELIEF_LINE} 缘元，且没有持仓和囤股时才能领取。` |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):8 | [`if (!response.ok)`](06-design-code.md#u-b99ba370a2) | `Error` | `catalog ${response.status}` |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):18 | [`worker`](06-design-code.md#u-0809bf5097) | `Error` | `String(r.status)` |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):20 | [`worker`](06-design-code.md#u-0809bf5097) | `Error` | `empty` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):422 | [`api`](03-frontend-js.md#u-ae78fde3ef) | `Error` | `网络连接失败，请稍后再试。` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):436 | [`api`](03-frontend-js.md#u-ae78fde3ef) | `Error` | `` data && data.error ? data.error : `请求失败（${response.status}）` `` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):448 | [`loadCatalog`](03-frontend-js.md#u-c0ce6b96d2) | `Error` | `卡池资料加载失败。` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):450 | [`loadCatalog`](03-frontend-js.md#u-c0ce6b96d2) | `Error` | `卡池资料加载失败。` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):543 | [`Stage.constructor`](03-frontend-js.md#u-954a4cbac7) | `Error` | `WebGL2 不可用` |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):77 | [`readPicture`](03-frontend-js.md#u-884dac983a) | `Error` | `empty` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):253 | [`lost`](03-frontend-js.md#u-c6c231d28a) | `Error` | `画面丢失` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):260 | [`setTimeout(fn) callback`](03-frontend-js.md#u-e4506ce287) | `Error` | `加载超时` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):52 | [`loadRelease`](03-frontend-js.md#u-65b914411e) | `Error` | `暂时查不到新版本，请稍后再试。` |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):35 | [`once(child, 'exit').then(fn) callback`](10-deploy-meta.md#u-bfeaad09b5) | `Error` | `没启动起来` |

## 事件绑定

| 位置 | 所在函数 | 操作 | 目标 | 事件 | 处理函数 |
|---|---|---|---|---|---|
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):60 | [`search.addEventListener('input')`](06-design-code.md#u-265ee783c2) | 监听 | `search` | `input` | `render` |
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):61 | [`issueSelect.addEventListener('change')`](06-design-code.md#u-dc0281ba01) | 监听 | `issueSelect` | `change` | `render` |
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):62 | [`stageSelect.addEventListener('change')`](06-design-code.md#u-8110d1d148) | 监听 | `stageSelect` | `change` | `render` |
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):63 | [`raritySelect.addEventListener('change')`](06-design-code.md#u-7ce4bc3c4d) | 监听 | `raritySelect` | `change` | `render` |
| [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee):75 | [`Promise(fn) callback`](06-design-code.md#u-c3cf73b7f7) | 监听 | `img` | `load` | `resolve` |
| [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee):76 | [`Promise(fn) callback`](06-design-code.md#u-c3cf73b7f7) | 监听 | `img` | `error` | `resolve` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1008 | [`openShowcasePicker`](03-frontend-js.md#u-0984ef0dcc) | 监听 | `refs.modalBody.querySelector('#showcaseAutoBtn')` | `click` | [`内联回调`](03-frontend-js.md#u-f28e21f83f) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1010 | [`refs.modalBody.querySelectorAll('[data-…`](03-frontend-js.md#u-d3a9ff88f2) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-219b6fa50c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1118 | [`openGuideInfo`](03-frontend-js.md#u-f78a65495b) | 监听 | `refs.modalBody.querySelector('#guideInfoClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1138 | [`render`](03-frontend-js.md#u-ef892d04df) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-08fe55338a) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1167 | [`openGuideMore`](03-frontend-js.md#u-e4265b9505) | 监听 | `refs.modalBody.querySelector('#guideMoreClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1402 | [`openRecoverModal`](03-frontend-js.md#u-dc90e4c709) | 监听 | `body.querySelector('#recoverCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1403 | [`openRecoverModal`](03-frontend-js.md#u-dc90e4c709) | 监听 | `form` | `submit` | [`内联回调`](03-frontend-js.md#u-4db507fdec) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1524 | [`openDeleteGuestModal`](03-frontend-js.md#u-06eb8ead81) | 监听 | `cancel` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1525 | [`openDeleteGuestModal`](03-frontend-js.md#u-06eb8ead81) | 监听 | `confirm` | `click` | [`内联回调`](03-frontend-js.md#u-d64fc5849e) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1697 | [`openAutoSellModal`](03-frontend-js.md#u-f5ecec3a03) | 监听 | `body.querySelector('#asCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1698 | [`openAutoSellModal`](03-frontend-js.md#u-f5ecec3a03) | 监听 | `body.querySelector('#asSave')` | `click` | [`内联回调`](03-frontend-js.md#u-b741480149) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1768 | [`openOddsModal`](03-frontend-js.md#u-99dca6047c) | 监听 | `refs.modalBody.querySelector('#oddsClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1790 | [`openBindModal`](03-frontend-js.md#u-841fffe31e) | 监听 | `body.querySelector('#bindCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1791 | [`openBindModal`](03-frontend-js.md#u-841fffe31e) | 监听 | `body.querySelector('#bindForm')` | `submit` | [`内联回调`](03-frontend-js.md#u-af0c8c5fc4) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1947 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.authLoginTab` | `click` | [`内联回调`](03-frontend-js.md#u-d8d66ebeec) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1948 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.authRegisterTab` | `click` | [`内联回调`](03-frontend-js.md#u-42aaa15172) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1949 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.authForm` | `submit` | `submitAuth` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1950 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.guestButton` | `click` | `enterGuest` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1951 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.recoverLink` | `click` | `openRecoverModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1953 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.fullscreenButton` | `click` | `toggleFullscreen` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1954 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `document` | `fullscreenchange` | `syncFullscreenUi` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1955 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `document` | `webkitfullscreenchange` | `syncFullscreenUi` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1956 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `document` | `webkitfullscreenerror` | [`内联回调`](03-frontend-js.md#u-91610a0e54) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1975 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.drawWarehouseBtn` | `click` | [`内联回调`](03-frontend-js.md#u-11388809f9) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1976 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.results` | `click` | [`内联回调`](03-frontend-js.md#u-7a80284618) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1980 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.results` | `keydown` | [`内联回调`](03-frontend-js.md#u-adddb11ba2) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1987 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.inventoryList` | `click` | [`内联回调`](03-frontend-js.md#u-2189525834) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1991 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.inventoryList` | `keydown` | [`内联回调`](03-frontend-js.md#u-a05815c495) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1998 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.collectionGrid` | `click` | [`内联回调`](03-frontend-js.md#u-da4b540466) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2002 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.collectionShowcase` | `click` | [`内联回调`](03-frontend-js.md#u-5469175000) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2013 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-18cf01b740) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2014 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.drawConfirmClose` | `click` | `closeDrawConfirm` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2015 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.drawConfirmCancel` | `click` | `closeDrawConfirm` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2016 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.drawConfirmOk` | `click` | `confirmPendingDraw` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2017 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.drawConfirm` | `click` | [`内联回调`](03-frontend-js.md#u-e8b3cc62e1) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2021 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.balanceButton` | `click` | [`内联回调`](03-frontend-js.md#u-60f36560f9) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2022 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.themeToggle` | `click` | `toggleTheme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2023 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.entryTheme` | `click` | `toggleTheme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2024 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `systemDark` | `change` | [`内联回调`](03-frontend-js.md#u-8c49343a86) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2027 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-5066e39f01) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2032 | [`refs.navLinks.forEach(fn) callback`](03-frontend-js.md#u-def8b5bd79) | 监听 | `link` | `click` | [`内联回调`](03-frontend-js.md#u-f559e7198c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2034 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.viewMe` | `click` | [`内联回调`](03-frontend-js.md#u-273d349201) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2057 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.guideViewport` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-7e3820ce3c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2070 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `window` | `pointermove` | [`内联回调`](03-frontend-js.md#u-c00264af28) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2088 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `window` | `pointerup` | [`内联回调`](03-frontend-js.md#u-ce11c04a9a) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2094 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `window` | `pointercancel` | [`内联回调`](03-frontend-js.md#u-5d79d1d897) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2097 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `window` | `blur` | [`内联回调`](03-frontend-js.md#u-b8c939c7ef) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2100 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.guideTrack` | `click` | [`内联回调`](03-frontend-js.md#u-feeed827fa) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2108 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.noticeList` | `click` | [`内联回调`](03-frontend-js.md#u-89919fc002) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2114 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.eventList` | `click` | [`内联回调`](03-frontend-js.md#u-7f1a794cca) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2121 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.noticeMore` | `click` | `openNoticeMore` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2122 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.eventMore` | `click` | `openEventMore` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2132 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.poolList` | `click` | [`内联回调`](03-frontend-js.md#u-07376cf1b8) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2138 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.singleBtn` | `click` | [`内联回调`](03-frontend-js.md#u-93e147cea4) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2139 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.tenBtn` | `click` | [`内联回调`](03-frontend-js.md#u-b4ddb8b815) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2140 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.manyBtn` | `click` | [`内联回调`](03-frontend-js.md#u-c070d000e5) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2141 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.autoSellBtn` | `click` | `openAutoSellModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2142 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.oddsBtn` | `click` | `openOddsModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2143 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.drawResultsClose` | `click` | `closeDrawResults` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2144 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.drawCodexBtn` | `click` | [`内联回调`](03-frontend-js.md#u-136b091c8a) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2150 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.bindButton` | `click` | [`内联回调`](03-frontend-js.md#u-87043ba2d4) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2153 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.deleteGuestButton` | `click` | [`内联回调`](03-frontend-js.md#u-fd258723df) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2156 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.logoutButton` | `click` | `logout` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2158 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.collectionIssue` | `change` | [`内联回调`](03-frontend-js.md#u-7d7a35c07f) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2163 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.modalClose` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2164 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `refs.modal` | `click` | [`内联回调`](03-frontend-js.md#u-7195caedf9) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2167 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | 监听 | `document` | `keydown` | [`内联回调`](03-frontend-js.md#u-6936c2b854) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2213 | [`catchBrowserBack`](03-frontend-js.md#u-6dd6b9f6d0) | 监听 | `window` | `popstate` | [`内联回调`](03-frontend-js.md#u-7fee11b101) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2218 | [`catchBrowserBack`](03-frontend-js.md#u-6dd6b9f6d0) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-2853b49fa8) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):41 | [`flatStage`](03-frontend-js.md#u-1044598766) | 赋值 on* | `stage` | `click` | `flip` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):131 | [`openCardViewer`](03-frontend-js.md#u-948ae8fe66) | 监听 | `poster` | `error` | [`内联回调`](03-frontend-js.md#u-8149c53f5c) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):151 | [`close`](03-frontend-js.md#u-864199f92a) | 移除 | `document` | `keydown` | `onKey` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):193 | [`openCardViewer`](03-frontend-js.md#u-948ae8fe66) | 监听 | `document` | `keydown` | `onKey` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):194 | [`openCardViewer`](03-frontend-js.md#u-948ae8fe66) | 监听 | `root` | `click` | [`内联回调`](03-frontend-js.md#u-fc3862ac75) |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):453 | [`float`](03-frontend-js.md#u-04f6867672) | 监听 | `label` | `animationend` | [`内联回调`](03-frontend-js.md#u-4c17997194) |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):532 | [`choose`](03-frontend-js.md#u-e547843062) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-aa6cc0db3c) |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):543 | [`ask`](03-frontend-js.md#u-b5db4908cf) | 监听 | `document.querySelector('#modalBody [data-no]')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):544 | [`ask`](03-frontend-js.md#u-b5db4908cf) | 监听 | `document.querySelector('#modalBody [data-yes]')` | `click` | [`内联回调`](03-frontend-js.md#u-f106d78c13) |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):591 | [`createFarmView`](03-frontend-js.md#u-17d65e6a7a) | 监听 | `root` | `click` | [`内联回调`](03-frontend-js.md#u-935aee11e2) |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):620 | [`createFarmView`](03-frontend-js.md#u-17d65e6a7a) | 监听 | `root` | `submit` | [`内联回调`](03-frontend-js.md#u-c7d80516d7) |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):624 | [`createFarmView`](03-frontend-js.md#u-17d65e6a7a) | 监听 | `document` | `visibilitychange` | [`内联回调`](03-frontend-js.md#u-8881d6feac) |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):644 | [`createFarmView`](03-frontend-js.md#u-17d65e6a7a) | 监听 | `root` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-cb92fd3008) |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):647 | [`createFarmView`](03-frontend-js.md#u-17d65e6a7a) | 监听 | `window` | `type` | [`内联回调`](03-frontend-js.md#u-9e3515dccd) |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8):241 | [`foley.play`](03-frontend-js.md#u-b180e54cc8) | 赋值 on* | `source` | `ended` | `(inline)` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):146 | [`createHomeView`](03-frontend-js.md#u-c3534b4ef9) | 监听 | `refs.root` | `click` | [`内联回调`](03-frontend-js.md#u-15056e5262) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):577 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `wheel` | [`内联回调`](03-frontend-js.md#u-9553e7e1dc) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):582 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-8a3160255f) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):602 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `pointermove` | [`内联回调`](03-frontend-js.md#u-c8a351e6d2) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):636 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `pointerup` | [`内联回调`](03-frontend-js.md#u-3f5f282514) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):637 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `pointercancel` | [`内联回调`](03-frontend-js.md#u-75060fec5a) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):638 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `pointerleave` | [`内联回调`](03-frontend-js.md#u-48293ff741) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):644 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `touchmove` | [`内联回调`](03-frontend-js.md#u-00556641f7) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):646 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `keydown` | [`内联回调`](03-frontend-js.md#u-e82ce7db5b) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):666 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `blur` | [`内联回调`](03-frontend-js.md#u-aea9623903) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):715 | [`openProtect`](03-frontend-js.md#u-3c86d2d6d9) | 监听 | `$('#marketProtect')` | `submit` | [`内联回调`](03-frontend-js.md#u-a9d5821526) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):753 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.root` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-2f993a904c) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):755 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `window` | `name` | [`内联回调`](03-frontend-js.md#u-30cf1ca9f7) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):850 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.root` | `click` | [`内联回调`](03-frontend-js.md#u-ef0ac34142) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):860 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.star` | `click` | [`内联回调`](03-frontend-js.md#u-f49bb25963) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):869 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.margin` | `input` | `renderEstimate` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):870 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.amount` | `input` | `renderEstimate` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):871 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.form` | `submit` | `submitOrder` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):872 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.spotForm` | `submit` | `submitSpot` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):873 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.rules` | `click` | `openRules` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):874 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `phone` | `change` | [`内联回调`](03-frontend-js.md#u-9ac6cce094) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):875 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `document` | `visibilitychange` | [`内联回调`](03-frontend-js.md#u-f4a06a82da) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):28 | [`Inspect.constructor`](03-frontend-js.md#u-c88b340288) | 赋值 on* | `stage` | `wheel` | `(inline)` |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):166 | [`Inspect.dispose`](03-frontend-js.md#u-083af2d770) | 赋值 on* | `this.stage` | `wheel` | `null` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):546 | [`Stage.constructor`](03-frontend-js.md#u-954a4cbac7) | 监听 | `canvas` | `webglcontextlost` | [`内联回调`](03-frontend-js.md#u-ed5caf9582) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):561 | [`Stage.constructor`](03-frontend-js.md#u-954a4cbac7) | 赋值 on* | `stage` | `pointerdown` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):562 | [`Stage.constructor`](03-frontend-js.md#u-954a4cbac7) | 赋值 on* | `stage` | `pointermove` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):563 | [`Stage.constructor`](03-frontend-js.md#u-954a4cbac7) | 赋值 on* | `stage` | `pointerup` | `stage.onpointercancel = stage.onlostpointercaptur…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):563 | [`Stage.constructor`](03-frontend-js.md#u-954a4cbac7) | 赋值 on* | `stage` | `pointercancel` | `stage.onlostpointercapture = (event) => this.up(e…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):563 | [`Stage.constructor`](03-frontend-js.md#u-954a4cbac7) | 赋值 on* | `stage` | `lostpointercapture` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):626 | [`Stage.dispose`](03-frontend-js.md#u-6e4d732989) | 赋值 on* | `this.stage` | `pointerdown` | `this.stage.onpointermove = this.stage.onpointerup…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):626 | [`Stage.dispose`](03-frontend-js.md#u-6e4d732989) | 赋值 on* | `this.stage` | `pointermove` | `this.stage.onpointerup = this.stage.onpointercanc…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):626 | [`Stage.dispose`](03-frontend-js.md#u-6e4d732989) | 赋值 on* | `this.stage` | `pointerup` | `this.stage.onpointercancel = this.stage.onlostpoi…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):626 | [`Stage.dispose`](03-frontend-js.md#u-6e4d732989) | 赋值 on* | `this.stage` | `pointercancel` | `this.stage.onlostpointercapture = null` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):626 | [`Stage.dispose`](03-frontend-js.md#u-6e4d732989) | 赋值 on* | `this.stage` | `lostpointercapture` | `null` |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):47 | [`mountCropper`](03-frontend-js.md#u-d019423b23) | 监听 | `canvas` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-2bb7d537e2) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):51 | [`mountCropper`](03-frontend-js.md#u-d019423b23) | 监听 | `canvas` | `pointermove` | [`内联回调`](03-frontend-js.md#u-5dd01328c3) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):62 | [`mountCropper`](03-frontend-js.md#u-d019423b23) | 监听 | `canvas` | `type` | [`内联回调`](03-frontend-js.md#u-94d692578b) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):63 | [`mountCropper`](03-frontend-js.md#u-d019423b23) | 监听 | `canvas` | `wheel` | [`内联回调`](03-frontend-js.md#u-f7c8123011) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):110 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `face` | `zoom` | [`内联回调`](03-frontend-js.md#u-d972c95832) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):113 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `range` | `input` | [`内联回调`](03-frontend-js.md#u-9fd60a97cd) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):114 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `$('.pf-file')` | `click` | [`内联回调`](03-frontend-js.md#u-82f98f86ae) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):121 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `$('.pf-file')` | `change` | [`内联回调`](03-frontend-js.md#u-dce75decde) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):136 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `$('.pf-clear')` | `click` | [`内联回调`](03-frontend-js.md#u-f3bf3d800e) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):143 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `$('.pf-cancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):144 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `$('form')` | `submit` | [`内联回调`](03-frontend-js.md#u-6ce49aa640) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):71 | [`createShell`](03-frontend-js.md#u-68afc30a35) | 监听 | `sound` | `click` | [`内联回调`](03-frontend-js.md#u-198253f752) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):75 | [`createShell`](03-frontend-js.md#u-68afc30a35) | 监听 | `root` | `keydown` | [`内联回调`](03-frontend-js.md#u-6e21a9abef) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):224 | [`playBox`](03-frontend-js.md#u-380dc45078) | 赋值 on* | `ui.next` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):231 | [`playBox`](03-frontend-js.md#u-380dc45078) | 监听 | `view` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-dbd7dbb810) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):234 | [`playBox`](03-frontend-js.md#u-380dc45078) | 监听 | `view` | `pointerup` | [`内联回调`](03-frontend-js.md#u-78815b23db) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):238 | [`playBox`](03-frontend-js.md#u-380dc45078) | 赋值 on* | `ui.skip` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):307 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `image` | `error` | [`内联回调`](03-frontend-js.md#u-2f28f33ce6) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):332 | [`show`](03-frontend-js.md#u-191fe33e7d) | 监听 | `spot.querySelector('img')` | `error` | [`内联回调`](03-frontend-js.md#u-809e2c237d) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):379 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `grid` | `click` | [`内联回调`](03-frontend-js.md#u-e6fc89ff0d) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):385 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `grid` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-ba1666dcc9) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):388 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `grid` | `pointermove` | [`内联回调`](03-frontend-js.md#u-35a70d5662) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):394 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `grid` | `pointerup` | [`内联回调`](03-frontend-js.md#u-b8fa4b8a11) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):397 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `spot` | `click` | [`内联回调`](03-frontend-js.md#u-efc3c517b3) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):401 | [`Promise(fn) callback`](03-frontend-js.md#u-88c6fe0419) | 赋值 on* | `ui.next` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):407 | [`Promise(fn) callback`](03-frontend-js.md#u-88c6fe0419) | 赋值 on* | `ui.skip` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):88 | [`openShare`](03-frontend-js.md#u-a90ba77157) | 监听 | `sheet` | `click` | [`内联回调`](03-frontend-js.md#u-adea358d52) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):73 | [`load`](03-frontend-js.md#u-b5f37e92d0) | 监听 | `content.querySelector('[data-open]')` | `click` | [`内联回调`](03-frontend-js.md#u-4aaec4bab1) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):74 | [`load`](03-frontend-js.md#u-b5f37e92d0) | 监听 | `content.querySelector('#showcaseOpen3d')` | `click` | [`内联回调`](03-frontend-js.md#u-3c47e0417a) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):75 | [`load`](03-frontend-js.md#u-b5f37e92d0) | 监听 | `content.querySelector('#showcaseCopyLink')` | `click` | [`内联回调`](03-frontend-js.md#u-6a76b2b142) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):73 | [`prompt`](03-frontend-js.md#u-a60279e048) | 监听 | `root.querySelector('[data-update="later"]')` | `click` | [`内联回调`](03-frontend-js.md#u-29f77f29fc) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):77 | [`prompt`](03-frontend-js.md#u-a60279e048) | 监听 | `root.querySelector('[data-update="now"]')` | `click` | [`内联回调`](03-frontend-js.md#u-e228301b26) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):133 | [`createUpdater`](03-frontend-js.md#u-63f95a6d4d) | 监听 | `document` | `visibilitychange` | [`内联回调`](03-frontend-js.md#u-b6d52697ff) |

## 存储（localStorage / cookie）

| 位置 | 所在函数 | 对象 | 操作 | 键 |
|---|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):367 | [`readCookieValue`](03-frontend-js.md#u-bde9d91a57) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):381 | [`ensureDeviceId`](03-frontend-js.md#u-8b7b84cd82) | `localStorage` | `getItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):386 | [`ensureDeviceId`](03-frontend-js.md#u-8b7b84cd82) | `localStorage` | `setItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):390 | [`ensureDeviceId`](03-frontend-js.md#u-8b7b84cd82) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):600 | [`chosenTheme`](03-frontend-js.md#u-01f0f9d6c4) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):622 | [`applyTheme`](03-frontend-js.md#u-29c9c9725a) | `localStorage` | `setItem` | `ark-theme` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):46 | [`createFarmView`](03-frontend-js.md#u-17d65e6a7a) | `localStorage` | `getItem` | `SEED_KEY` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):577 | [`pickSeed`](03-frontend-js.md#u-230bd1dadc) | `localStorage` | `setItem` | `SEED_KEY` |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8):195 | [`try`](03-frontend-js.md#u-2508c41465) | `localStorage` | `getItem` | `MUTED_KEY` |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8):220 | [`foley.toggle`](03-frontend-js.md#u-d3ca6a4f0b) | `localStorage` | `setItem` | `MUTED_KEY` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):25 | [`(IIFE)`](04-frontend-html.md#u-88ae6bd8e3) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):35 | [`window.arkLoaded`](04-frontend-html.md#u-fb1f2eb29a) | `sessionStorage` | `removeItem` | `mark` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):40 | [`window.arkLoadFailed`](04-frontend-html.md#u-35682a94ae) | `sessionStorage` | `getItem` | `mark` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):41 | [`window.arkLoadFailed`](04-frontend-html.md#u-35682a94ae) | `sessionStorage` | `setItem` | `mark` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):44 | [`readPrefs`](03-frontend-js.md#u-aff7d959fa) | `localStorage` | `getItem` | `PREFS_KEY` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):150 | [`savePrefs`](03-frontend-js.md#u-d0033c5299) | `localStorage` | `setItem` | `PREFS_KEY` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):18 | [`snoozed`](03-frontend-js.md#u-4fcb35e800) | `localStorage` | `getItem` | `LATER_KEY` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):26 | [`snooze`](03-frontend-js.md#u-bf6513cd69) | `localStorage` | `setItem` | `LATER_KEY` |

## 定时器

| 位置 | 所在函数 | 调用 | 延时 |
|---|---|---|---|
| [`app/market.js`](02-backend.md#f-e2b32bc91f):267 | [`loop`](02-backend.md#u-80354e39d9) | `setTimeout` | `Math.max(50, TICK_SEC * 1000 - (Date.no…` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):269 | [`startMarket`](02-backend.md#u-c2a22caf3c) | `setTimeout` | `TICK_SEC * 1000` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):274 | [`stopMarket`](02-backend.md#u-8d21b29e0a) | `clearTimeout` |  |
| [`app/util.js`](02-backend.md#f-232b5e880d):87 | [`Promise(fn) callback`](02-backend.md#u-3470a69b08) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):399 | [`showToast`](03-frontend-js.md#u-75521c433c) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):402 | [`showToast`](03-frontend-js.md#u-75521c433c) | `setTimeout` | `2600` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):635 | [`animateThemeWash`](03-frontend-js.md#u-c73ea4d09e) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):636 | [`animateThemeWash`](03-frontend-js.md#u-c73ea4d09e) | `setTimeout` | `980` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2124 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | `setInterval` | `5500` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2130 | [`initEvents`](03-frontend-js.md#u-b0bca151d1) | `setInterval` | `1000` |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):71 | [`Promise(fn) callback`](03-frontend-js.md#u-56d7f5423c) | `setTimeout` | `1500` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):139 | [`toast`](03-frontend-js.md#u-8326ced32a) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):141 | [`toast`](03-frontend-js.md#u-8326ced32a) | `setTimeout` | `1800` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):150 | [`close`](03-frontend-js.md#u-864199f92a) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):647 | [`window.addEventListener(type) callback`](03-frontend-js.md#u-9e3515dccd) | `setTimeout` |  |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):663 | [`show`](03-frontend-js.md#u-cb07f5c2af) | `setInterval` | `500` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):667 | [`hide`](03-frontend-js.md#u-0519fd6afa) | `clearInterval` |  |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):118 | [`schedule`](03-frontend-js.md#u-84396700f8) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):120 | [`schedule`](03-frontend-js.md#u-84396700f8) | `setTimeout` | `POLL_MS` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):170 | [`hide`](03-frontend-js.md#u-a6981dab1e) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):44 | [`window.arkLoadFailed`](04-frontend-html.md#u-35682a94ae) | `setTimeout` | `1200 * (tries + 1)` |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):534 | [`glide`](03-frontend-js.md#u-812f2d3148) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):545 | [`move`](03-frontend-js.md#u-521dee82d6) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):547 | [`glide`](03-frontend-js.md#u-812f2d3148) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):586 | [`canvas.addEventListener('pointerdown') …`](03-frontend-js.md#u-8a3160255f) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):594 | [`canvas.addEventListener('pointerdown') …`](03-frontend-js.md#u-8a3160255f) | `setTimeout` | `260` |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):616 | [`canvas.addEventListener('pointermove') …`](03-frontend-js.md#u-c8a351e6d2) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):628 | [`release`](03-frontend-js.md#u-8d0649e7e4) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):693 | [`reset`](03-frontend-js.md#u-7381308589) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):575 | [`schedule`](03-frontend-js.md#u-0a4ba00620) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):577 | [`schedule`](03-frontend-js.md#u-0a4ba00620) | `setTimeout` | `POLL_MS` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):755 | [`window.addEventListener(name) callback`](03-frontend-js.md#u-30cf1ca9f7) | `setTimeout` | `0` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):901 | [`hide`](03-frontend-js.md#u-74e7dd28cb) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e):27 | [`glide`](03-frontend-js.md#u-e6cf71f419) | `setTimeout` | `340` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):582 | [`Stage.request`](03-frontend-js.md#u-8b4f85318b) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):624 | [`Stage.dispose`](03-frontend-js.md#u-6e4d732989) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):138 | [`tick`](03-frontend-js.md#u-187a75affb) | `setTimeout` | `700` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):142 | [`advance`](03-frontend-js.md#u-fff1258f06) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):146 | [`Promise(fn) callback`](03-frontend-js.md#u-42627874d6) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):258 | [`Promise(fn) callback`](03-frontend-js.md#u-15930c6dda) | `setTimeout` | `BOX_TIMEOUT` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):317 | [`later`](03-frontend-js.md#u-a0f8c95f91) | `setTimeout` | `wait` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):321 | [`halt`](03-frontend-js.md#u-1cb2d6f318) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):337 | [`show`](03-frontend-js.md#u-191fe33e7d) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):338 | [`show`](03-frontend-js.md#u-191fe33e7d) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):102 | [`sheet.addEventListener('click') callback`](03-frontend-js.md#u-adea358d52) | `setTimeout` | `4000` |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):79 | [`load`](03-frontend-js.md#u-b5f37e92d0) | `setTimeout` | `120` |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):721 | [`Showcase.pause`](03-frontend-js.md#u-03109e0303) | `cancelAnimationFrame` |  |

## 挂到全局对象上的名字

| 位置 | 名字 |
|---|---|
| [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84):1 | `window.CARDS` |
| [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62):1 | `window.CARDS` |
| [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee):80 | `window.__cardsReady` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2250 | `window.arkBack` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):34 | `window.arkLoaded` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):37 | `window.arkLoadFailed` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):125 | `window.arkUpdate` |

## DOM 选择器使用

同一文件内按选择器归并。

| 文件 | 选择器 | 调用方式 | 行 |
|---|---|---|---|
| `gallery.js` | `#grid` | `querySelector` | 21 |
| `gallery.js` | `#search` | `querySelector` | 22 |
| `gallery.js` | `#issue` | `querySelector` | 23 |
| `gallery.js` | `#stage` | `querySelector` | 24 |
| `gallery.js` | `#rarity` | `querySelector` | 25 |
| `gallery.js` | `#countLabel` | `querySelector` | 26 |
| `render.js` | `.render-card [data-name]` | `querySelectorAll` | 47 |
| `render.js` | `#grid` | `querySelector` | 69 |
| `render.js` | `.render-card img` | `querySelectorAll` | 72 |
| `index.html` | `#modeLabel` | `querySelector` | 161 |
| `index.html` | `#stateChip` | `querySelector` | 162 |
| `index.html` | `.dock-btn` | `querySelectorAll` | 163 |
| `app.js` | `selector`（非字面量） | `querySelector` | 15 |
| `app.js` | `#boot` | `$` | 162 |
| `app.js` | `#entry` | `$` | 163 |
| `app.js` | `#game` | `$` | 164 |
| `app.js` | `.content` | `$` | 165 |
| `app.js` | `#authLoginTab` | `$` | 166 |
| `app.js` | `#authRegisterTab` | `$` | 167 |
| `app.js` | `#authForm` | `$` | 168 |
| `app.js` | `#authEmail` | `$` | 169 |
| `app.js` | `#authPassword` | `$` | 170 |
| `app.js` | `#authConfirmWrap` | `$` | 171 |
| `app.js` | `#authConfirm` | `$` | 172 |
| `app.js` | `#authError` | `$` | 173 |
| `app.js` | `#authSubmit` | `$` | 174 |
| `app.js` | `#guestButton` | `$` | 175 |
| `app.js` | `#recoverLink` | `$` | 176 |
| `app.js` | `#balanceWrap` | `$` | 177 |
| `app.js` | `#balanceButton` | `$` | 178 |
| `app.js` | `#balance` | `$` | 179 |
| `app.js` | `#balancePopover` | `$` | 180 |
| `app.js` | `#balanceExact` | `$` | 181 |
| `app.js` | `#playerLine` | `$` | 182 |
| `app.js` | `#bindButton` | `$` | 183 |
| `app.js` | `#deleteGuestButton` | `$` | 184 |
| `app.js` | `#logoutButton` | `$` | 185 |
| `app.js` | `#meAvatar` | `$` | 186 |
| `app.js` | `#meName` | `$` | 187 |
| `app.js` | `#meStats` | `$` | 188 |
| `app.js` | `#meInventory` | `$` | 189 |
| `app.js` | `#meCollection` | `$` | 190 |
| `app.js` | `#meAutoSell` | `$` | 191 |
| `app.js` | `#fullscreenButton` | `$` | 192 |
| `app.js` | `#themeToggle` | `$` | 193 |
| `app.js` | `#entryTheme` | `$` | 194 |
| `app.js` | `#themeWash` | `$` | 195 |
| `app.js` | `.tab-link` | `querySelectorAll` | 196 |
| `app.js` | `#view-guide` | `$` | 197 |
| `app.js` | `#guideTrack` | `$` | 198 |
| `app.js` | `.guide-carousel` | `$` | 199 |
| `app.js` | `.guide-carousel-viewport` | `$` | 200 |
| `app.js` | `#guideDots` | `$` | 201 |
| `app.js` | `#guideCounter` | `$` | 202 |
| `app.js` | `#noticeList` | `$` | 203 |
| `app.js` | `#noticeMore` | `$` | 204 |
| `app.js` | `#eventList` | `$` | 205 |
| `app.js` | `#eventMore` | `$` | 206 |
| `app.js` | `#view-draw` | `$` | 207 |
| `app.js` | `#view-market` | `$` | 208 |
| `app.js` | `#view-farm` | `$` | 209 |
| `app.js` | `#view-inventory` | `$` | 210 |
| `app.js` | `#view-collection` | `$` | 211 |
| `app.js` | `#view-me` | `$` | 212 |
| `app.js` | `#poolList` | `$` | 213 |
| `app.js` | `#drawPoolNote` | `$` | 214 |
| `app.js` | `#drawTitle` | `$` | 215 |
| `app.js` | `#drawLede` | `$` | 216 |
| `app.js` | `#drawBox` | `$` | 217 |
| `app.js` | `#drawShowcase` | `$` | 218 |
| `app.js` | `#drawRoster` | `$` | 219 |
| `app.js` | `#drawRosterLit` | `$` | 220 |
| `app.js` | `#drawCodexBtn` | `$` | 221 |
| `app.js` | `#singleBtn` | `$` | 222 |
| `app.js` | `#tenBtn` | `$` | 223 |
| `app.js` | `#manyBtn` | `$` | 224 |
| `app.js` | `#drawWarehouseBtn` | `$` | 225 |
| `app.js` | `#autoSellBtn` | `$` | 226 |
| `app.js` | `#oddsBtn` | `$` | 227 |
| `app.js` | `#drawResultsPanel` | `$` | 228 |
| `app.js` | `#drawResultsClose` | `$` | 229 |
| `app.js` | `#resultSummary` | `$` | 230 |
| `app.js` | `#results` | `$` | 231 |
| `app.js` | `#inventorySummary` | `$` | 232 |
| `app.js` | `#inventoryList` | `$` | 233 |
| `app.js` | `#collectionSummary` | `$` | 234 |
| `app.js` | `#collectionIssue` | `$` | 235 |
| `app.js` | `#collectionGrid` | `$` | 236 |
| `app.js` | `#collectionShowcase` | `$` | 237 |
| `app.js` | `#drawConfirm` | `$` | 238 |
| `app.js` | `#drawConfirmTitle` | `$` | 239 |
| `app.js` | `#drawConfirmPool` | `$` | 240 |
| `app.js` | `#drawConfirmCost` | `$` | 241 |
| `app.js` | `#drawConfirmLeft` | `$` | 242 |
| `app.js` | `#drawConfirmClose` | `$` | 243 |
| `app.js` | `#drawConfirmCancel` | `$` | 244 |
| `app.js` | `#drawConfirmOk` | `$` | 245 |
| `app.js` | `#modal` | `$` | 246 |
| `app.js` | `#modalTitle` | `$` | 247 |
| `app.js` | `#modalBody` | `$` | 248 |
| `app.js` | `#modalClose` | `$` | 249 |
| `app.js` | `#toast` | `$` | 250 |
| `app.js` | `[aria-selected="true"]` | `querySelector` | 754 |
| `app.js` | `b` | `querySelector` | 839 |
| `app.js` | `span` | `querySelector` | 843 |
| `app.js` | `#showcaseAutoBtn` | `querySelector` | 1008 |
| `app.js` | `[data-showcase-instance]` | `querySelectorAll` | 1009 |
| `app.js` | `#guideInfoClose` | `querySelector` | 1118 |
| `app.js` | `[data-welfare]` | `querySelectorAll` | 1137 |
| `app.js` | `#guideMoreClose` | `querySelector` | 1167 |
| `app.js` | `.guide-dot` | `querySelectorAll` | 1205 |
| `app.js` | `#recoverForm` | `querySelector` | 1399 |
| `app.js` | `#recoverError` | `querySelector` | 1400 |
| `app.js` | `#recoverSubmit` | `querySelector` | 1401 |
| `app.js` | `#recoverCancel` | `querySelector` | 1402 |
| `app.js` | `#recoverEmail` | `querySelector` | 1406 |
| `app.js` | `#recoverCode` | `querySelector` | 1407 |
| `app.js` | `#recoverPassword` | `querySelector` | 1408 |
| `app.js` | `#recoverRepeat` | `querySelector` | 1409 |
| `app.js` | `#deleteGuestCancel` | `querySelector` | 1521 |
| `app.js` | `#deleteGuestConfirm` | `querySelector` | 1522 |
| `app.js` | `#deleteGuestError` | `querySelector` | 1523 |
| `app.js` | `#asCancel` | `querySelector` | 1697 |
| `app.js` | `#asSave` | `querySelector` | 1698 1720 |
| `app.js` | `#autoSellError` | `querySelector` | 1699 |
| `app.js` | `#asEnabled` | `querySelector` | 1702 |
| `app.js` | `#asSerial` | `querySelector` | 1704 |
| `app.js` | `#asHeavy` | `querySelector` | 1705 |
| `app.js` | `#asKeepLast` | `querySelector` | 1706 |
| `app.js` | `[data-as-enabled="${tier}"]` | `querySelector` | 1709 |
| `app.js` | `[data-as-keep="${tier}"]` | `querySelector` | 1710 |
| `app.js` | `#oddsClose` | `querySelector` | 1768 |
| `app.js` | `#bindCancel` | `querySelector` | 1790 |
| `app.js` | `#bindForm` | `querySelector` | 1791 |
| `app.js` | `#bindEmail` | `querySelector` | 1793 |
| `app.js` | `#bindPassword` | `querySelector` | 1794 |
| `app.js` | `#bindConfirm` | `querySelector` | 1795 |
| `app.js` | `#bindError` | `querySelector` | 1796 |
| `app.js` | `#bindSubmit` | `querySelector` | 1810 |
| `app.js` | `.pass-tile` | `closest` | 1977 1982 1988 1993 |
| `app.js` | `.dex-form` | `closest` | 1999 |
| `app.js` | `[data-showcase-action]` | `closest` | 2003 |
| `app.js` | `[data-sub-back]` | `querySelectorAll` | 2013 |
| `app.js` | `button` | `closest` | 2035 |
| `app.js` | `button, a` | `closest` | 2060 |
| `app.js` | `[data-slide-index]` | `closest` | 2101 |
| `app.js` | `[data-notice-index]` | `closest` | 2109 |
| `app.js` | `[data-event-index]` | `closest` | 2115 |
| `app.js` | `button[data-series]` | `closest` | 2133 |
| `app.js` | `.rv` | `querySelector` | 2190 2295 |
| `app.js` | `.rv-skip` | `querySelector` | 2193 |
| `app.js` | `.tab-bar` | `querySelector` | 2253 |
| `card-viewer.js` | `selector`（非字面量） | `querySelector` | 128 |
| `card-viewer.js` | `button:not(:disabled, [hidden])` | `querySelectorAll` | 185 |
| `card-viewer.js` | `.cv-share` | `querySelector` | 185 |
| `card-viewer.js` | `button` | `closest` | 195 |
| `card-viewer.js` | `.cv-share` | `closest` | 196 |
| `card-viewer.js` | `[data-tool]` | `querySelectorAll` | 242 |
| `farm.js` | `selector`（非字面量） | `querySelector` | 11 |
| `farm.js` | `#view-farm` | `$` | 26 |
| `farm.js` | `#farmTabs` | `$` | 27 |
| `farm.js` | `#farmStatus` | `$` | 27 |
| `farm.js` | `#farmStage` | `$` | 27 |
| `farm.js` | `#farmTools` | `$` | 27 |
| `farm.js` | `#farmToday` | `$` | 27 |
| `farm.js` | `button` | `matches` | 85 |
| `farm.js` | `button:not(:disabled)` | `querySelector` | 85 |
| `farm.js` | `[data-until]` | `querySelectorAll` | 94 |
| `farm.js` | `[data-left]` | `querySelector` | 98 |
| `farm.js` | `.fm-field` | `querySelector` | 151 295 |
| `farm.js` | `.fm-land` | `querySelector` | 442 |
| `farm.js` | `[data-key="plot${index}"]` | `querySelector` | 443 |
| `farm.js` | `[data-pick-one]` | `querySelectorAll` | 531 |
| `farm.js` | `#modalBody [data-no]` | `querySelector` | 543 |
| `farm.js` | `#modalBody [data-yes]` | `querySelector` | 544 |
| `farm.js` | `button` | `closest` | 592 |
| `home.js` | `selector`（非字面量） | `querySelector` | 2 |
| `home.js` | `#view-guide` | `$` | 33 |
| `home.js` | `#almanacDay` | `$` | 34 |
| `home.js` | `#almanacMonth` | `$` | 35 |
| `home.js` | `#almanacLines` | `$` | 36 |
| `home.js` | `#homeWelfare` | `$` | 37 |
| `home.js` | `#homeMarket` | `$` | 38 |
| `home.js` | `#homeRecent` | `$` | 39 |
| `home.js` | `#homeCodex` | `$` | 40 |
| `home.js` | `#homeCodexBar` | `$` | 41 |
| `home.js` | `button` | `closest` | 147 |
| `index.html` | `.boot-note` | `querySelector` | 48 |
| `index.html` | `#bootRetry` | `querySelector` | 49 |
| `market.js` | `selector`（非字面量） | `querySelector` | 36 |
| `market.js` | `#view-market` | `$` | 65 |
| `market.js` | `#view-market .mk-main` | `$` | 66 |
| `market.js` | `#marketSheetTitle` | `$` | 67 |
| `market.js` | `#marketBrief` | `$` | 68 |
| `market.js` | `#marketFilters` | `$` | 69 |
| `market.js` | `#marketSort` | `$` | 70 |
| `market.js` | `#marketSymbols` | `$` | 71 |
| `market.js` | `#marketName` | `$` | 72 |
| `market.js` | `#marketCode` | `$` | 73 |
| `market.js` | `#marketStar` | `$` | 74 |
| `market.js` | `#marketPrice` | `$` | 75 |
| `market.js` | `#marketChange` | `$` | 76 |
| `market.js` | `#marketStats` | `$` | 77 |
| `market.js` | `#marketTicker` | `$` | 78 |
| `market.js` | `#marketFrames` | `$` | 79 |
| `market.js` | `#marketIndicators` | `$` | 80 |
| `market.js` | `#marketChart` | `$` | 81 |
| `market.js` | `#marketReadout` | `$` | 82 |
| `market.js` | `#marketLong` | `$` | 83 |
| `market.js` | `#marketShort` | `$` | 84 |
| `market.js` | `#marketCrowdBar` | `$` | 85 |
| `market.js` | `#marketMine` | `$` | 86 |
| `market.js` | `#marketModes` | `$` | 87 |
| `market.js` | `#marketSpotForm` | `$` | 88 |
| `market.js` | `#marketActions` | `$` | 89 |
| `market.js` | `#marketBuyBox` | `$` | 90 |
| `market.js` | `#marketSellBox` | `$` | 91 |
| `market.js` | `#marketAmount` | `$` | 92 |
| `market.js` | `#marketSpotEstimate` | `$` | 93 |
| `market.js` | `#marketBuy` | `$` | 94 |
| `market.js` | `#marketForm` | `$` | 95 |
| `market.js` | `#marketSides` | `$` | 96 |
| `market.js` | `#marketMargin` | `$` | 97 |
| `market.js` | `#marketLeverages` | `$` | 98 |
| `market.js` | `#marketTp` | `$` | 99 |
| `market.js` | `#marketSl` | `$` | 100 |
| `market.js` | `#marketEstimate` | `$` | 101 |
| `market.js` | `#marketSubmit` | `$` | 102 |
| `market.js` | `#marketTabs` | `$` | 103 |
| `market.js` | `#marketAccount` | `$` | 104 |
| `market.js` | `#marketSubs` | `$` | 105 |
| `market.js` | `#marketPanel` | `$` | 106 |
| `market.js` | `#marketRules` | `$` | 107 |
| `market.js` | `#marketFlash` | `$` | 108 |
| `market.js` | `#marketLegend` | `$` | 141 |
| `market.js` | `#marketTip` | `$` | 141 |
| `market.js` | `[data-${key}]` | `querySelectorAll` | 146 |
| `market.js` | `.mk-symbol` | `querySelectorAll` | 192 |
| `market.js` | `svg` | `querySelector` | 193 |
| `market.js` | `button` | `querySelectorAll` | 195 482 |
| `market.js` | `[data-available]` | `querySelectorAll` | 344 |
| `market.js` | `[data-overlay]` | `querySelectorAll` | 587 |
| `market.js` | `.content` | `closest` | 610 |
| `market.js` | `[data-max]` | `querySelector` | 629 |
| `market.js` | `#marketProtect` | `$` | 715 |
| `market.js` | `#protectTp` | `$` | 718 |
| `market.js` | `#protectSl` | `$` | 718 |
| `market.js` | `[data-sheet-close]` | `closest` | 851 |
| `market.js` | `button` | `closest` | 855 |
| `motion.js` | `meta[name="theme-color"]:not([media])` | `querySelector` | 68 |
| `profile-edit.js` | `selector`（非字面量） | `querySelector` | 103 |
| `profile-edit.js` | `.pf-face` | `$` | 104 |
| `profile-edit.js` | `.pf-zoom input` | `$` | 105 |
| `profile-edit.js` | `.form-error` | `$` | 106 |
| `profile-edit.js` | `.pf-file` | `$` | 114 121 |
| `profile-edit.js` | `.pf-zoom` | `$` | 130 140 |
| `profile-edit.js` | `.pf-clear` | `$` | 131 136 141 |
| `profile-edit.js` | `.pf-cancel` | `$` | 143 |
| `profile-edit.js` | `form` | `$` | 144 |
| `profile-edit.js` | `[name=nickname]` | `$` | 146 |
| `profile-edit.js` | `[type=submit]` | `$` | 151 |
| `reveal.js` | `selector`（非字面量） | `querySelector` | 44 |
| `reveal.js` | `.rv-view` | `querySelector` | 105 |
| `reveal.js` | `.rv-aura` | `querySelector` | 106 |
| `reveal.js` | `.rv-hint` | `querySelector` | 107 |
| `reveal.js` | `.hb-face img` | `querySelectorAll` | 306 |
| `reveal.js` | `.rv-wall` | `querySelector` | 311 |
| `reveal.js` | `.rv-spot` | `querySelector` | 312 |
| `reveal.js` | `img` | `querySelector` | 332 |
| `reveal.js` | `.hb` | `closest` | 380 |
| `share-card.js` | `selector`（非字面量） | `querySelector` | 67 |
| `share-card.js` | `button` | `closest` | 90 |
| `showcase.js` | `#showcaseContent` | `querySelector` | 6 |
| `showcase.js` | `[data-open]` | `querySelector` | 73 |
| `showcase.js` | `#showcaseOpen3d` | `querySelector` | 74 |
| `showcase.js` | `#showcaseCopyLink` | `querySelector` | 75 77 |
| `update.js` | `#meApp` | `querySelector` | 33 |
| `update.js` | `#entryApp` | `querySelector` | 34 |
| `update.js` | `span` | `querySelector` | 46 |
| `update.js` | `.me-value` | `querySelector` | 47 |
| `update.js` | `script[src*="app.js"]` | `querySelector` | 59 |
| `update.js` | `#modalBody` | `querySelector` | 72 |
| `update.js` | `[data-update="later"]` | `querySelector` | 73 |
| `update.js` | `[data-update="now"]` | `querySelector` | 77 127 |

## HTML id 索引

| 作用域 | id | HTML 中定义 | JS 模板中创建 | CSS 引用 | JS 引用 |
|---|---|---|---|---|---|
| `pass` | `almanacDay` | index.html:165 |  |  | home.js:34 |
| `pass` | `almanacLines` | index.html:166 |  |  | home.js:36 |
| `pass` | `almanacMonth` | index.html:165 |  |  | home.js:35 |
| `pass` | `asCancel` |  | app.js:1675 |  |  |
| `pass` | `asEnabled` |  | app.js:1675 |  |  |
| `pass` | `asHeavy` |  | app.js:1675 |  |  |
| `pass` | `asKeepLast` |  | app.js:1675 |  |  |
| `pass` | `asSave` |  | app.js:1675 |  |  |
| `pass` | `asSerial` |  | app.js:1675 |  |  |
| `pass` | `authConfirm` | index.html:97 |  |  | app.js:172 |
| `pass` | `authConfirmWrap` | index.html:97 |  |  | app.js:171 |
| `pass` | `authEmail` | index.html:95 |  |  | app.js:169 |
| `pass` | `authError` | index.html:98 |  |  | app.js:173 |
| `pass` | `authForm` | index.html:94 |  | ui.css:123 ui.css:124 ui.css:125 ui.css:126 | app.js:168 |
| `pass` | `authLoginTab` | index.html:90 |  |  | app.js:166 |
| `pass` | `authPassword` | index.html:96 |  |  | app.js:170 |
| `pass` | `authRegisterTab` | index.html:91 |  | ui.css:115 | app.js:167 |
| `pass` | `authSubmit` | index.html:99 |  |  | app.js:174 |
| `pass` | `autoSellBtn` | index.html:230 |  |  | app.js:226 |
| `pass` | `autoSellError` |  | app.js:1675 |  |  |
| `pass` | `balance` | index.html:127 |  | style.css:235 style.css:576 style.css:590 style.css:779 style.css:789 ui.css:36 | app.js:179 |
| `pass` | `balanceButton` | index.html:125 |  |  | app.js:178 |
| `pass` | `balanceExact` | index.html:131 |  |  | app.js:181 |
| `pass` | `balancePopover` | index.html:129 |  |  | app.js:180 |
| `pass` | `balanceWrap` | index.html:124 |  |  | app.js:177 |
| `pass` | `bindButton` | index.html:434 |  |  | app.js:183 |
| `pass` | `bindCancel` |  | app.js:1773 |  |  |
| `pass` | `bindConfirm` |  | app.js:1773 |  |  |
| `pass` | `bindEmail` |  | app.js:1773 |  |  |
| `pass` | `bindError` |  | app.js:1773 |  |  |
| `pass` | `bindForm` |  | app.js:1773 |  |  |
| `pass` | `bindPassword` |  | app.js:1773 |  |  |
| `pass` | `bindSubmit` |  | app.js:1773 |  |  |
| `pass` | `boot` | index.html:73 |  |  | app.js:162 |
| `pass` | `bootRetry` | index.html:77 |  |  | index.html:49 |
| `pass` | `collectionGrid` | index.html:421 |  | style.css:982 style.css:985 | app.js:236 |
| `pass` | `collectionIssue` | index.html:417 |  |  | app.js:235 |
| `pass` | `collectionShowcase` | index.html:420 |  |  | app.js:237 |
| `pass` | `collectionSummary` | index.html:414 |  |  | app.js:234 |
| `pass` | `deleteGuestButton` | index.html:454 |  |  | app.js:184 |
| `pass` | `deleteGuestCancel` |  | app.js:1507 |  |  |
| `pass` | `deleteGuestConfirm` |  | app.js:1507 |  |  |
| `pass` | `deleteGuestError` |  | app.js:1507 |  |  |
| `pass` | `drawBox` | index.html:221 |  |  | app.js:217 |
| `pass` | `drawCodexBtn` | index.html:222 |  |  | app.js:221 |
| `pass` | `drawConfirm` | index.html:470 |  |  | app.js:238 |
| `pass` | `drawConfirmCancel` | index.html:482 |  |  | app.js:244 |
| `pass` | `drawConfirmClose` | index.html:474 |  |  | app.js:243 |
| `pass` | `drawConfirmCost` | index.html:478 |  |  | app.js:241 |
| `pass` | `drawConfirmLeft` | index.html:479 |  |  | app.js:242 |
| `pass` | `drawConfirmOk` | index.html:483 |  |  | app.js:245 |
| `pass` | `drawConfirmPool` | index.html:477 |  |  | app.js:240 |
| `pass` | `drawConfirmTitle` | index.html:473 |  |  | app.js:239 |
| `pass` | `drawLede` | index.html:218 |  | draw.css:120 | app.js:216 |
| `pass` | `drawPoolNote` | index.html:219 |  |  | app.js:214 |
| `pass` | `drawResultsClose` | index.html:245 |  |  | app.js:229 |
| `pass` | `drawResultsPanel` | index.html:239 |  |  | app.js:228 |
| `pass` | `drawRoster` | index.html:224 |  |  | app.js:219 |
| `pass` | `drawRosterLit` | index.html:224 |  |  | app.js:220 |
| `pass` | `drawShowcase` | index.html:223 |  |  | app.js:218 |
| `pass` | `drawTitle` | index.html:217 |  |  | app.js:215 |
| `pass` | `drawWarehouseBtn` | index.html:231 |  |  | app.js:225 |
| `pass` | `entry` | index.html:80 |  |  | app.js:163 |
| `pass` | `entryApp` | index.html:105 |  |  | update.js:34 |
| `pass` | `entryTheme` | index.html:81 |  |  | app.js:194 |
| `pass` | `entryTitle` | index.html:86 |  |  |  |
| `pass` | `eventList` | index.html:208 |  |  | app.js:205 |
| `pass` | `eventMore` | index.html:206 |  |  | app.js:206 |
| `pass` | `farmStage` | index.html:255 |  |  | farm.js:27 |
| `pass` | `farmStatus` | index.html:254 |  |  | farm.js:27 |
| `pass` | `farmTabs` | index.html:253 |  |  | farm.js:27 |
| `pass` | `farmToday` | index.html:258 |  |  | farm.js:27 |
| `pass` | `farmTools` | index.html:256 |  |  | farm.js:27 |
| `pass` | `fullscreenButton` | index.html:134 |  |  | app.js:192 |
| `pass` | `game` | index.html:111 |  |  | app.js:164 |
| `pass` | `guestButton` | index.html:102 |  |  | app.js:175 |
| `pass` | `guideCounter` | index.html:159 |  |  | app.js:202 |
| `pass` | `guideDots` | index.html:158 |  |  | app.js:201 |
| `pass` | `guideInfoClose` |  | app.js:1117 |  |  |
| `pass` | `guideMoreClose` |  | app.js:1166 |  |  |
| `pass` | `guideTrack` | index.html:155 |  |  | app.js:198 |
| `pass` | `hero` | index.html:215 |  |  |  |
| `pass` | `homeCodex` | index.html:169 |  |  | home.js:40 |
| `pass` | `homeCodexBar` | index.html:170 |  |  | home.js:41 |
| `pass` | `homeMarket` | index.html:180 |  |  | home.js:38 |
| `pass` | `homeRecent` | index.html:188 |  |  | home.js:39 |
| `pass` | `homeWelfare` | index.html:172 |  |  | home.js:37 |
| `pass` | `i-book` | index.html:60 |  |  |  |
| `pass` | `i-box` | index.html:59 |  |  |  |
| `pass` | `i-chevron` | index.html:71 |  |  |  |
| `pass` | `i-download` | index.html:70 |  |  |  |
| `pass` | `i-draw` | index.html:55 |  |  |  |
| `pass` | `i-edit` | index.html:62 |  |  |  |
| `pass` | `i-exit` | index.html:69 |  |  |  |
| `pass` | `i-farm` | index.html:56 |  |  |  |
| `pass` | `i-gift` | index.html:61 |  |  |  |
| `pass` | `i-home` | index.html:54 |  |  |  |
| `pass` | `i-lock` | index.html:68 |  |  |  |
| `pass` | `i-mail` | index.html:67 |  |  |  |
| `pass` | `i-market` | index.html:57 |  |  |  |
| `pass` | `i-me` | index.html:58 |  |  |  |
| `pass` | `i-moon` | index.html:65 |  |  |  |
| `pass` | `i-odds` | index.html:64 |  |  |  |
| `pass` | `i-sell` | index.html:63 |  |  |  |
| `pass` | `i-sun` | index.html:66 |  |  |  |
| `pass` | `inventoryList` | index.html:402 |  |  | app.js:233 |
| `pass` | `inventorySummary` | index.html:399 |  |  | app.js:232 |
| `pass` | `logoutButton` | index.html:453 |  |  | app.js:185 |
| `pass` | `manyBtn` | index.html:236 |  |  | app.js:224 |
| `pass` | `marketAccount` | index.html:383 |  |  | market.js:104 |
| `pass` | `marketActions` | index.html:326 |  |  | market.js:89 |
| `pass` | `marketAmount` | index.html:332 |  |  | market.js:92 |
| `pass` | `marketBrief` | index.html:264 |  |  | market.js:68 |
| `pass` | `marketBuy` | index.html:342 |  |  | market.js:94 |
| `pass` | `marketBuyBox` | index.html:330 |  |  | market.js:90 |
| `pass` | `marketChange` | index.html:291 |  |  | market.js:76 |
| `pass` | `marketChart` | index.html:301 |  |  | market.js:81 |
| `pass` | `marketCode` | index.html:287 |  |  | market.js:73 |
| `pass` | `marketCrowdBar` | index.html:305 |  |  | market.js:85 |
| `pass` | `marketEstimate` | index.html:366 |  |  | market.js:101 |
| `pass` | `marketFilters` | index.html:266 |  |  | market.js:69 |
| `pass` | `marketFlash` | index.html:388 |  |  | market.js:108 |
| `pass` | `marketForm` | index.html:344 |  |  | market.js:95 |
| `pass` | `marketFrames` | index.html:296 |  |  | market.js:79 |
| `pass` | `marketIndicators` | index.html:297 |  |  | market.js:80 |
| `pass` | `marketLegend` | index.html:300 |  |  | market.js:141 |
| `pass` | `marketLeverages` | index.html:358 |  |  | market.js:98 |
| `pass` | `marketLong` | index.html:305 |  |  | market.js:83 |
| `pass` | `marketMargin` | index.html:350 |  |  | market.js:97 |
| `pass` | `marketMine` | index.html:306 |  |  | market.js:86 |
| `pass` | `marketModes` | index.html:321 |  |  | market.js:87 |
| `pass` | `marketName` | index.html:286 |  |  | market.js:72 |
| `pass` | `marketPanel` | index.html:385 |  |  | market.js:106 |
| `pass` | `marketPrice` | index.html:291 |  |  | market.js:75 |
| `pass` | `marketProtect` |  | market.js:707 |  |  |
| `pass` | `marketReadout` | index.html:303 |  |  | market.js:82 |
| `pass` | `marketRules` | index.html:380 |  |  | market.js:107 |
| `pass` | `marketSellBox` | index.html:340 |  |  | market.js:91 |
| `pass` | `marketSheetTitle` | index.html:318 |  |  | market.js:67 |
| `pass` | `marketShort` | index.html:305 |  |  | market.js:84 |
| `pass` | `marketSides` | index.html:345 |  |  | market.js:96 |
| `pass` | `marketSl` | index.html:363 |  |  | market.js:100 |
| `pass` | `marketSort` | index.html:273 |  |  | market.js:70 |
| `pass` | `marketSpotEstimate` | index.html:341 |  |  | market.js:93 |
| `pass` | `marketSpotForm` | index.html:325 |  |  | market.js:88 |
| `pass` | `marketStar` | index.html:288 |  |  | market.js:74 |
| `pass` | `marketStats` | index.html:292 |  |  | market.js:77 |
| `pass` | `marketSubmit` | index.html:367 |  |  | market.js:102 |
| `pass` | `marketSubs` | index.html:384 |  |  | market.js:105 |
| `pass` | `marketSymbols` | index.html:279 |  |  | market.js:71 |
| `pass` | `marketTabs` | index.html:374 |  |  | market.js:103 |
| `pass` | `marketTicker` | index.html:294 |  |  | market.js:78 |
| `pass` | `marketTip` | index.html:302 |  |  | market.js:141 |
| `pass` | `marketTp` | index.html:362 |  |  | market.js:99 |
| `pass` | `meApp` | index.html:450 |  |  | update.js:33 |
| `pass` | `meAutoSell` | index.html:441 |  |  | app.js:191 |
| `pass` | `meAvatar` | index.html:428 |  |  | app.js:186 |
| `pass` | `meCollection` | index.html:439 |  |  | app.js:190 |
| `pass` | `meInventory` | index.html:438 |  |  | app.js:189 |
| `pass` | `meName` | index.html:430 |  |  | app.js:187 |
| `pass` | `meStats` | index.html:435 |  |  | app.js:188 |
| `pass` | `modal` | index.html:460 |  |  | app.js:246 |
| `pass` | `modalBody` | index.html:466 |  |  | app.js:248 farm.js:543 farm.js:544 update.js:72 |
| `pass` | `modalClose` | index.html:464 |  |  | app.js:249 |
| `pass` | `modalTitle` | index.html:463 |  |  | app.js:247 |
| `pass` | `noticeList` | index.html:198 |  |  | app.js:203 |
| `pass` | `noticeMore` | index.html:196 |  |  | app.js:204 |
| `pass` | `oddsBtn` | index.html:229 |  |  | app.js:227 |
| `pass` | `oddsClose` |  | app.js:1756 |  |  |
| `pass` | `playerLine` | index.html:431 |  |  | app.js:182 |
| `pass` | `poolList` | index.html:213 |  |  | app.js:213 |
| `pass` | `protectSl` |  | market.js:707 |  |  |
| `pass` | `protectTp` |  | market.js:707 |  |  |
| `pass` | `recoverCancel` |  | app.js:1382 |  |  |
| `pass` | `recoverCode` |  | app.js:1382 |  |  |
| `pass` | `recoverEmail` |  | app.js:1382 |  |  |
| `pass` | `recoverError` |  | app.js:1382 |  |  |
| `pass` | `recoverForm` |  | app.js:1382 |  |  |
| `pass` | `recoverLink` | index.html:104 |  |  | app.js:176 |
| `pass` | `recoverPassword` |  | app.js:1382 |  |  |
| `pass` | `recoverRepeat` |  | app.js:1382 |  |  |
| `pass` | `recoverSubmit` |  | app.js:1382 |  |  |
| `pass` | `results` | index.html:247 |  |  | app.js:231 |
| `pass` | `resultSummary` | index.html:243 |  |  | app.js:230 |
| `pass` | `showcaseAutoBtn` |  | app.js:1001 |  |  |
| `pass` | `showcaseContent` | showcase.html:19 |  |  | showcase.js:6 |
| `pass` | `showcaseCopyLink` |  | showcase.js:63 |  |  |
| `pass` | `showcaseOpen3d` |  | showcase.js:63 |  |  |
| `pass` | `singleBtn` | index.html:234 |  |  | app.js:222 |
| `pass` | `tenBtn` | index.html:235 |  |  | app.js:223 |
| `pass` | `themeToggle` | index.html:446 |  |  | app.js:193 |
| `pass` | `themeWash` | index.html:490 |  |  | app.js:195 |
| `pass` | `toast` | index.html:488 |  |  | app.js:250 |
| `pass` | `view-collection` | index.html:406 |  |  | app.js:211 |
| `pass` | `view-draw` | index.html:212 |  |  | app.js:207 |
| `pass` | `view-farm` | index.html:251 |  |  | app.js:209 farm.js:26 |
| `pass` | `view-guide` | index.html:152 |  |  | app.js:197 home.js:33 |
| `pass` | `view-inventory` | index.html:391 |  |  | app.js:210 |
| `pass` | `view-market` | index.html:261 |  |  | app.js:208 market.js:65 market.js:66 |
| `pass` | `view-me` | index.html:425 |  |  | app.js:212 |
| `card3d-all` | `countLabel` | gallery.html:14 |  |  | gallery.js:26 |
| `card3d-all` | `grid` | gallery.html:33 render-local.html:11 render-print-sheet.html:14 render-print.html:11 render.html:11 |  |  | gallery.js:21 render.js:69 |
| `card3d-all` | `issue` | gallery.html:18 |  |  | gallery.js:23 |
| `card3d-all` | `rarity` | gallery.html:24 |  |  | gallery.js:25 |
| `card3d-all` | `search` | gallery.html:17 |  |  | gallery.js:22 |
| `card3d-all` | `stage` | gallery.html:19 |  |  | gallery.js:24 |
| `card3d` | `modeLabel` | index.html:21 |  |  | index.html:161 |
| `card3d` | `stateChip` | index.html:97 |  |  | index.html:162 |

## HTML 中的 data-* 属性

| 位置 | 元素 | 属性 | 值 |
|---|---|---|---|
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):9 | `body` | `data-mode` | `front` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):135 | `button` | `data-action` | `flip` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):139 | `button` | `data-action` | `holo` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):143 | `button` | `data-action` | `share` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):144 | `button` | `data-view` | `guide` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):145 | `button` | `data-view` | `draw` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):146 | `button` | `data-view` | `farm` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):147 | `button` | `data-view` | `market` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):148 | `button` | `data-view` | `me` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):168 | `button` | `data-home-view` | `collection` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):178 | `button` | `data-home-symbol` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):186 | `button` | `data-home-view` | `inventory` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):267 | `button` | `data-filter` | `all` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):268 | `button` | `data-filter` | `star` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):269 | `button` | `data-filter` | `futures` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):270 | `button` | `data-filter` | `equity` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):274 | `button` | `data-sort` | `name` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):276 | `button` | `data-sort` | `price` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):277 | `button` | `data-sort` | `change` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):285 | `button` | `data-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):294 | `button#marketTicker` | `data-open-feed` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):310 | `button` | `data-sheet` | `spot` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):311 | `button` | `data-sheet` | `lever` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):313 | `div` | `data-sheet-close` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):319 | `button` | `data-sheet-close` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):322 | `button` | `data-mode` | `spot` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):323 | `button` | `data-mode` | `lever` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):327 | `button` | `data-action` | `buy` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):328 | `button` | `data-action` | `sell` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):331 | `span` | `data-available` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):334 | `button` | `data-share` | `0.1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):335 | `button` | `data-share` | `0.25` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):336 | `button` | `data-share` | `0.5` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):337 | `button` | `data-share` | `1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):346 | `button` | `data-side` | `long` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):347 | `button` | `data-side` | `short` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):349 | `span` | `data-available` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):352 | `button` | `data-share` | `0.1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):353 | `button` | `data-share` | `0.25` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):354 | `button` | `data-share` | `0.5` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):355 | `button` | `data-share` | `1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):375 | `button` | `data-tab` | `quotes` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):376 | `button` | `data-tab` | `positions` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):377 | `button` | `data-tab` | `feed` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):378 | `button` | `data-tab` | `rank` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):393 | `button` | `data-sub-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):408 | `button` | `data-sub-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):427 | `button` | `data-action` | `profile` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):438 | `button` | `data-view` | `inventory` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):439 | `button` | `data-view` | `collection` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):440 | `button` | `data-action` | `welfare` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):441 | `button` | `data-action` | `autosell` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):442 | `button` | `data-action` | `odds` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):450 | `button#meApp` | `data-action` | `app` |

## JS 字符串 / 模板里的 data-* 属性

| 文件 | 属性 | 出现的值 | 行 |
|---|---|---|---|
| `render.js` | `data-key` | `${esc(card.key)}` | 16 |
| `render.js` | `data-serial` | `${esc(card.serial)}` | 16 |
| `render.js` | `data-name` |  | 16 |
| `app.js` | `data-series` | `${number}` | 752 |
| `app.js` | `data-result-index` | `${index}` | 885 |
| `app.js` | `data-instance-id` | `${esc(item.instance_id)}` | 914 |
| `app.js` | `data-showcase-action` | `draw` `view` `pick` `share` `reset` | 944 956 965 |
| `app.js` | `data-showcase-instance` | `${esc(item.instance_id)}` | 977 |
| `app.js` | `data-card-key` | `${esc(card.key)}` | 1086 |
| `app.js` | `data-source` | `${issue.number}` | 1097 |
| `app.js` | `data-welfare` | `checkin` `relief` | 1128 |
| `app.js` | `data-slide-index` | `${index}` | 1216 |
| `app.js` | `data-guide-dot` | `${index}` | 1229 |
| `app.js` | `data-notice-index` | `${index}` | 1232 |
| `app.js` | `data-event-index` | `${index}` | 1240 |
| `app.js` | `data-as-enabled` | `${tier}` | 1670 1709 |
| `app.js` | `data-as-keep` | `${tier}` | 1670 1710 |
| `card-viewer.js` | `data-close` |  | 100 |
| `card-viewer.js` | `data-share` |  | 100 |
| `card-viewer.js` | `data-tool` | `flip` `light` `close` `${tool}` | 100 145 230 |
| `farm.js` | `data-until` | `${until}` | 103 |
| `farm.js` | `data-span` | `${span}` | 103 |
| `farm.js` | `data-left` |  | 123 160 194 236 259 |
| `farm.js` | `data-plot` | `${index}` | 127 |
| `farm.js` | `data-expand` |  | 139 |
| `farm.js` | `data-act` | `fertilize` `harvest_all` `care_all` `plant_all` `collect_pen` `feed_pen` `clean_pen` `collect_all_pens` | 160 165 190 193 195 209 230 235 236 244 259 263 264 280 357 |
| `farm.js` | `data-index` | `${picked}` `${index}` | 160 186 190 193 195 220 230 235 236 259 263 264 |
| `farm.js` | `data-seed` | `${seed}` | 165 |
| `farm.js` | `data-seed-pick` | `${item.id}` | 174 |
| `farm.js` | `data-choose` | `animal` `species` | 186 220 |
| `farm.js` | `data-sow-corn` |  | 192 |
| `farm.js` | `data-release` | `${index}` | 196 |
| `farm.js` | `data-product` | `${id}` | 280 |
| `farm.js` | `data-all` | `1` | 280 |
| `farm.js` | `data-visit-back` |  | 296 |
| `farm.js` | `data-copy-id` |  | 308 |
| `farm.js` | `data-visit` | `${esc(friend.id)}` | 312 |
| `farm.js` | `data-follow` | `${esc(friend.id)}` | 312 313 314 |
| `farm.js` | `data-on` | `1` | 313 |
| `farm.js` | `data-farm-tab` | `${key}` | 333 |
| `farm.js` | `data-key` | `plot${index}` | 443 |
| `farm.js` | `data-pick-one` | `${item.id}` | 528 |
| `farm.js` | `data-no` |  | 542 |
| `farm.js` | `data-yes` |  | 542 |
| `home.js` | `data-claim` | `checkin` `relief` | 59 61 |
| `home.js` | `data-instance-id` | `${esc(card.id)}` | 73 |
| `home.js` | `data-home-view` | `draw` | 74 |
| `home.js` | `data-home-symbol` | `${esc(index.code)}` `${esc(item.code)}` | 83 90 |
| `market.js` | `data-symbol` | `${esc(item.code)}` `${esc(item.symbol)}` | 185 383 440 |
| `market.js` | `data-percent` | `${percent}` | 317 |
| `market.js` | `data-leverage` | `${value}` | 370 |
| `market.js` | `data-sell` | `100` | 390 |
| `market.js` | `data-sell-symbol` | `${esc(item.symbol)}` | 390 |
| `market.js` | `data-close` | `${item.id}` | 401 |
| `market.js` | `data-protect` | `${item.id}` | 405 |
| `market.js` | `data-sub` | `${key}` | 489 |
| `market.js` | `data-frame` | `${key}` | 747 |
| `market.js` | `data-max` |  | 748 |
| `market.js` | `data-overlay` | `${key}` | 748 |
| `market.js` | `data-study` | `${key}` | 748 |
| `market.js` | `data-zoom` | `${key}` | 749 |
| `reveal.js` | `data-index` | `${index}` | 299 |
| `reveal.js` | `data-fallback` | `${esc(card.fallback)}` | 299 |
| `share-card.js` | `data-send` |  | 58 |
| `share-card.js` | `data-save` |  | 58 |
| `share-card.js` | `data-copy` |  | 58 |
| `share-card.js` | `data-leave` |  | 58 |
| `showcase.js` | `data-open` |  | 63 |
| `update.js` | `data-update` | `later` `now` | 67 73 77 127 |

## JS 中读写的 dataset 键

| 位置 | 所在函数 | 对象 | 键 |
|---|---|---|---|
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):154 | [`document.body.dataset.mode =`](06-design-code.md#u-76a872ecc8) | `document.body` | `mode` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):164 | [`document.querySelectorAll('.dock-btn').…`](06-design-code.md#u-76f4a825f0) | `button` | `action` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):164 | [`document.querySelectorAll('.dock-btn').…`](06-design-code.md#u-76f4a825f0) | `button` | `action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1010 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-219b6fa50c) | `button` | `showcaseInstance` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1141 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-08fe55338a) | `button` | `welfare` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1268 | [`refs.navLinks.findIndex(fn) callback`](03-frontend-js.md#u-72fc185434) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1272 | [`setView`](03-frontend-js.md#u-f98eaaa20d) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1978 | [`refs.results.addEventListener('click') …`](03-frontend-js.md#u-7a80284618) | `card` | `resultIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1985 | [`refs.results.addEventListener('keydown'…`](03-frontend-js.md#u-adddb11ba2) | `card` | `resultIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1989 | [`refs.inventoryList.addEventListener('cl…`](03-frontend-js.md#u-2189525834) | `card` | `instanceId` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1996 | [`refs.inventoryList.addEventListener('ke…`](03-frontend-js.md#u-a05815c495) | `card` | `instanceId` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2000 | [`refs.collectionGrid.addEventListener('c…`](03-frontend-js.md#u-da4b540466) | `form` | `cardKey` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2005 | [`refs.collectionShowcase.addEventListene…`](03-frontend-js.md#u-5469175000) | `button` | `showcaseAction` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2032 | [`link.addEventListener('click') callback`](03-frontend-js.md#u-f559e7198c) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2103 | [`refs.guideTrack.addEventListener('click…`](03-frontend-js.md#u-feeed827fa) | `button` | `slideIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2111 | [`refs.noticeList.addEventListener('click…`](03-frontend-js.md#u-89919fc002) | `button` | `noticeIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2117 | [`refs.eventList.addEventListener('click'…`](03-frontend-js.md#u-7f1a794cca) | `button` | `eventIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2135 | [`refs.poolList.addEventListener('click')…`](03-frontend-js.md#u-07376cf1b8) | `button` | `series` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):72 | [`[...box.children].map(fn) callback`](03-frontend-js.md#u-1372a4417c) | `element` | `key` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):80 | [`items.forEach(fn) callback`](03-frontend-js.md#u-ea243109de) | `next` | `key` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):95 | [`paintTimers`](03-frontend-js.md#u-cf924607c9) | `element` | `until` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):96 | [`paintTimers`](03-frontend-js.md#u-cf924607c9) | `element` | `span` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):369 | [`render`](03-frontend-js.md#u-eb2468806b) | `root` | `tab` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):534 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-aa6cc0db3c) | `button` | `pickOne` |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):535 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-aa6cc0db3c) | `button` | `pickOne` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):131 | [`claim`](03-frontend-js.md#u-82b940600d) | `button` | `claim` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):165 | [`renderBrief`](03-frontend-js.md#u-c7ff9d6733) | `refs.brief` | `symbol` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):193 | [`buildSymbols`](03-frontend-js.md#u-5c325da676) | `row` | `symbol` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):196 | [`buildSymbols`](03-frontend-js.md#u-5c325da676) | `button` | `sort` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):197 | [`buildSymbols`](03-frontend-js.md#u-5c325da676) | `button` | `dir` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):210 | [`patchSymbols`](03-frontend-js.md#u-f5ff22e6c4) | `parts.row` | `tone` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):483 | [`renderPanel`](03-frontend-js.md#u-43ea30d4a6) | `button` | `tab` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):484 | [`renderPanel`](03-frontend-js.md#u-43ea30d4a6) | `button` | `tab` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):762 | [`actions.sell`](03-frontend-js.md#u-8beb96e644) | `button` | `sellSymbol` |
| [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e):13 | [`glide`](03-frontend-js.md#u-e6cf71f419) | `root` | `go` |
| [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e):17 | [`done`](03-frontend-js.md#u-d1cdb149bd) | `root` | `go` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):60 | [`ui.phase`](03-frontend-js.md#u-75df314db9) | `root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):97 | [`playBox`](03-frontend-js.md#u-380dc45078) | `ui.root` | `kind` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):203 | [`open`](03-frontend-js.md#u-7ede349384) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):240 | [`ui.skip.onclick`](03-frontend-js.md#u-ee879dca17) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):296 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | `ui.root` | `kind` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):308 | [`image.addEventListener('error') callback`](03-frontend-js.md#u-2f28f33ce6) | `image` | `fallback` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):381 | [`grid.addEventListener('click') callback`](03-frontend-js.md#u-e6fc89ff0d) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):381 | [`grid.addEventListener('click') callback`](03-frontend-js.md#u-e6fc89ff0d) | `box` | `index` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):390 | [`grid.addEventListener('pointermove') ca…`](03-frontend-js.md#u-35a70d5662) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):408 | [`ui.skip.onclick`](03-frontend-js.md#u-8de217e561) | `ui.root` | `phase` |

## 表单控件与按钮

| 位置 | 标签 | type | name | id | 文字 |
|---|---|---|---|---|---|
| [`android/assets/offline.html`](10-deploy-meta.md#f-80750b0a06):19 | button | `button` |  |  | 重新连接 |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):17 | input | `search` |  | `search` |  |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):18 | select |  |  | `issue` |  |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):19 | select |  |  | `stage` |  |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):24 | select |  |  | `rarity` |  |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):17 | button | `button` |  |  |  |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):26 | button | `button` |  |  | × |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):135 | button | `button` |  |  |  |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):139 | button | `button` |  |  |  |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):143 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):77 | button | `button` |  | `bootRetry` | 重新加载 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):81 | button | `button` |  | `entryTheme` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):90 | button | `button` |  | `authLoginTab` | 登录 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):91 | button | `button` |  | `authRegisterTab` | 注册 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):95 | input | `email` |  | `authEmail` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):96 | input | `password` |  | `authPassword` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):97 | input | `password` |  | `authConfirm` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):99 | button | `submit` |  | `authSubmit` | 登录 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):102 | button | `button` |  | `guestButton` | 先逛逛，游客进入 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):104 | button | `button` |  | `recoverLink` | 找回密码 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):125 | button | `button` |  | `balanceButton` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):134 | button | `button` |  | `fullscreenButton` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):144 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):145 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):146 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):147 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):148 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):168 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):178 | button | `button` |  |  | 去股市 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):186 | button | `button` |  |  | 仓库 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):196 | button | `button` |  | `noticeMore` | 更多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):206 | button | `button` |  | `eventMore` | 更多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):222 | button | `button` |  | `drawCodexBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):229 | button | `button` |  | `oddsBtn` | 概率 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):230 | button | `button` |  | `autoSellBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):231 | button | `button` |  | `drawWarehouseBtn` | 仓库 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):234 | button | `button` |  | `singleBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):235 | button | `button` |  | `tenBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):236 | button | `button` |  | `manyBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):245 | button | `button` |  | `drawResultsClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):264 | button | `button` |  | `marketBrief` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):267 | button | `button` |  |  | 全部 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):268 | button | `button` |  |  | 自选 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):269 | button | `button` |  |  | 期货 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):270 | button | `button` |  |  | 股票 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):274 | button | `button` |  |  | 名称 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):276 | button | `button` |  |  | 最新价 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):277 | button | `button` |  |  | 涨跌幅 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):285 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):288 | button | `button` |  | `marketStar` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):294 | button | `button` |  | `marketTicker` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):310 | button | `button` |  |  | 囤股 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):311 | button | `button` |  |  | 杠杆 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):319 | button | `button` |  |  | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):322 | button | `button` |  |  | 囤股 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):323 | button | `button` |  |  | 杠杆 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):327 | button | `button` |  |  | 买入 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):328 | button | `button` |  |  | 卖出 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):332 | input | `number` |  | `marketAmount` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):334 | button | `button` |  |  | 10% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):335 | button | `button` |  |  | 25% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):336 | button | `button` |  |  | 50% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):337 | button | `button` |  |  | 全部 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):342 | button | `submit` |  | `marketBuy` | 买入 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):346 | button | `button` |  |  | 做多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):347 | button | `button` |  |  | 做空 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):350 | input | `number` |  | `marketMargin` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):352 | button | `button` |  |  | 10% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):353 | button | `button` |  |  | 25% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):354 | button | `button` |  |  | 50% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):355 | button | `button` |  |  | 梭哈 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):362 | input | `number` |  | `marketTp` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):363 | input | `number` |  | `marketSl` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):367 | button | `submit` |  | `marketSubmit` | 做多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):375 | button | `button` |  |  | 行情 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):376 | button | `button` |  |  | 持仓 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):377 | button | `button` |  |  | 资讯 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):378 | button | `button` |  |  | 榜单 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):380 | button | `button` |  | `marketRules` | 规则 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):393 | button | `button` |  |  | 返回 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):408 | button | `button` |  |  | 返回 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):417 | select |  |  | `collectionIssue` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):427 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):434 | button | `button` |  | `bindButton` | 绑定账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):438 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):439 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):440 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):441 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):442 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):446 | button | `button` |  | `themeToggle` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):450 | button | `button` |  | `meApp` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):453 | button | `button` |  | `logoutButton` | 退出账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):454 | button | `button` |  | `deleteGuestButton` | 注销游客账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):464 | button | `button` |  | `modalClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):474 | button | `button` |  | `drawConfirmClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):482 | button | `button` |  | `drawConfirmCancel` | 取消 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):483 | button | `button` |  | `drawConfirmOk` | 确认抽卡 |

## 文件依赖

### 模块导入

| 文件 | 导入 | 解析到 |
|---|---|---|
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):7 | `node:child_process` | 外部模块 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):8 | `node:fs` | 外部模块 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):9 | `node:os` | 外部模块 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):10 | `node:path` | 外部模块 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):11 | `node:url` | 外部模块 |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):2 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):3 | `./auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):4 | `./draw.js` | [`app/draw.js`](02-backend.md#f-4d730287a9) |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):5 | `./market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):6 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):7 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):1 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):2 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):3 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):4 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):14 | `./password.js` | [`app/password.js`](02-backend.md#f-f02d9e2d0f) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):21 | `./market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):22 | `./state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):1 | `node:fs` | 外部模块 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):2 | `node:path` | 外部模块 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):3 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/config.js`](02-backend.md#f-ac5176d362):1 | `node:path` | 外部模块 |
| [`app/config.js`](02-backend.md#f-ac5176d362):2 | `node:url` | 外部模块 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):1 | `node:fs` | 外部模块 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):2 | `node:path` | 外部模块 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):3 | `node:url` | 外部模块 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):4 | `better-sqlite3` | 外部模块 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):5 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/dev.js`](02-backend.md#f-533c6ec596):9 | `node:fs` | 外部模块 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):10 | `node:http` | 外部模块 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):11 | `node:path` | 外部模块 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):12 | `node:url` | 外部模块 |
| [`app/draw.js`](02-backend.md#f-4d730287a9):1 | `node:crypto` | 外部模块 |
| [`app/draw.js`](02-backend.md#f-4d730287a9):2 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/draw.js`](02-backend.md#f-4d730287a9):3 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/draw.js`](02-backend.md#f-4d730287a9):4 | `./catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/draw.js`](02-backend.md#f-4d730287a9):8 | `./state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`app/draw.js`](02-backend.md#f-4d730287a9):9 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/farm-engine.js`](02-backend.md#f-59335ec287):10 | `node:fs` | 外部模块 |
| [`app/farm-engine.js`](02-backend.md#f-59335ec287):11 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/farm-engine.js`](02-backend.md#f-59335ec287):12 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):7 | `node:crypto` | 外部模块 |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):8 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):9 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):10 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):11 | `./farm-engine.js` | [`app/farm-engine.js`](02-backend.md#f-59335ec287) |
| [`app/limits.js`](02-backend.md#f-5a5c51a8c6):1 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa):10 | `node:crypto` | 外部模块 |
| [`app/market-macro.js`](02-backend.md#f-eb4b31f808):6 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/market-story.js`](02-backend.md#f-d7244098bc):7 | `./market-engine.js` | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):10 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):11 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):12 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):13 | `./market-engine.js` | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):35 | `./market-macro.js` | [`app/market-macro.js`](02-backend.md#f-eb4b31f808) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):36 | `./market-story.js` | [`app/market-story.js`](02-backend.md#f-d7244098bc) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):48 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):49 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/password.js`](02-backend.md#f-f02d9e2d0f):1 | `node:crypto` | 外部模块 |
| [`app/password.js`](02-backend.md#f-f02d9e2d0f):2 | `node:util` | 外部模块 |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):7 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):8 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):9 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/release.js`](02-backend.md#f-39429b437c):5 | `node:fs/promises` | 外部模块 |
| [`app/release.js`](02-backend.md#f-39429b437c):6 | `node:path` | 外部模块 |
| [`app/release.js`](02-backend.md#f-39429b437c):7 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/release.js`](02-backend.md#f-39429b437c):8 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/server.js`](02-backend.md#f-75230ab44c):1 | `fastify` | 外部模块 |
| [`app/server.js`](02-backend.md#f-75230ab44c):2 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/server.js`](02-backend.md#f-75230ab44c):3 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/server.js`](02-backend.md#f-75230ab44c):4 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/server.js`](02-backend.md#f-75230ab44c):5 | `./limits.js` | [`app/limits.js`](02-backend.md#f-5a5c51a8c6) |
| [`app/server.js`](02-backend.md#f-75230ab44c):6 | `./catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/server.js`](02-backend.md#f-75230ab44c):7 | `./draw.js` | [`app/draw.js`](02-backend.md#f-4d730287a9) |
| [`app/server.js`](02-backend.md#f-75230ab44c):8 | `./farm.js` | [`app/farm.js`](02-backend.md#f-91f4013c4d) |
| [`app/server.js`](02-backend.md#f-75230ab44c):9 | `./market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/server.js`](02-backend.md#f-75230ab44c):19 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/server.js`](02-backend.md#f-75230ab44c):20 | `./release.js` | [`app/release.js`](02-backend.md#f-39429b437c) |
| [`app/server.js`](02-backend.md#f-75230ab44c):21 | `./showcase.js` | [`app/showcase.js`](02-backend.md#f-0bc54b6e4c) |
| [`app/server.js`](02-backend.md#f-75230ab44c):22 | `./auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`app/server.js`](02-backend.md#f-75230ab44c):35 | `./state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`app/server.js`](02-backend.md#f-75230ab44c):36 | `./stubs.js` | [`app/stubs.js`](02-backend.md#f-1b08db705e) |
| [`app/server.js`](02-backend.md#f-75230ab44c):42 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/server.js`](02-backend.md#f-75230ab44c):43 | `./welfare.js` | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):1 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):2 | `./catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):3 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):4 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):5 | `./state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`app/state.js`](02-backend.md#f-607e749407):1 | `node:fs` | 外部模块 |
| [`app/state.js`](02-backend.md#f-607e749407):2 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/state.js`](02-backend.md#f-607e749407):3 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/stubs.js`](02-backend.md#f-1b08db705e):7 | `./catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/util.js`](02-backend.md#f-232b5e880d):1 | `node:crypto` | 外部模块 |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):7 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):8 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):9 | `./market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):10 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):1 | `node:fs` | 外部模块 |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):2 | `node:path` | 外部模块 |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):3 | `node:url` | 外部模块 |
| [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2):1 | `import json, os` | 外部模块 |
| [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2):2 | `from PIL import Image` | 外部模块 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):1 | `node:fs` | 外部模块 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):2 | `node:path` | 外部模块 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):3 | `node:url` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):11 | `import argparse` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):12 | `import hashlib` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):13 | `import importlib` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):14 | `import json` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):15 | `import os` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):16 | `import re` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):17 | `import shutil` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):18 | `import subprocess` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):19 | `import sys` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):20 | `import urllib.error` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):21 | `import urllib.request` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):22 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):100 | `from PIL import Image` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):123 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):15 | `import json` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):16 | `import sys` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):17 | `from concurrent.futures import ThreadPoolExecutor` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):18 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):20 | `import cv2` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):21 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):22 | `import onnxruntime as ort` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):23 | `from PIL import Image` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):11 | `import json` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):12 | `import sys` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):13 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):15 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):16 | `import onnxruntime as ort` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):17 | `from PIL import Image, ImageFilter` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):11 | `import importlib` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):12 | `import json` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):13 | `import sys` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):14 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):16 | `import cv2` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):17 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):18 | `import onnxruntime as ort` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):19 | `from PIL import Image, ImageDraw` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):14 | `import importlib` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):15 | `import json` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):16 | `import shutil` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):17 | `import sys` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):18 | `from concurrent.futures import ThreadPoolExecutor` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):19 | `from functools import cache` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):20 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):22 | `import cv2` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):23 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):24 | `from PIL import Image, ImageDraw` | 外部模块 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):1 | `playwright` | 外部模块 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):2 | `node:fs` | 外部模块 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):3 | `node:path` | 外部模块 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):4 | `node:url` | 外部模块 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):1 | `playwright` | 外部模块 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):2 | `node:fs` | 外部模块 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):3 | `node:path` | 外部模块 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):4 | `node:url` | 外部模块 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):1 | `playwright` | 外部模块 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):2 | `node:fs` | 外部模块 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):3 | `node:path` | 外部模块 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):4 | `node:url` | 外部模块 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):1 | `playwright` | 外部模块 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):2 | `node:fs` | 外部模块 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):3 | `node:path` | 外部模块 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):4 | `node:url` | 外部模块 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):1 | `playwright` | 外部模块 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):2 | `node:fs` | 外部模块 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):3 | `node:path` | 外部模块 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):1 | `node:fs` | 外部模块 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):2 | `node:path` | 外部模块 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):3 | `node:url` | 外部模块 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):1 | `node:fs` | 外部模块 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):2 | `node:path` | 外部模块 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):3 | `node:url` | 外部模块 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1 | `./card-viewer.js?v=20261228-63` | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2 | `./market.js?v=20261228-63` | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):3 | `./farm.js?v=20261228-63` | [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):4 | `./home.js?v=20261228-63` | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):5 | `./box-art.js?v=20261228-63` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):6 | `./draw-stage.js?v=20261228-63` | [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):7 | `./reveal.js?v=20261228-63` | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):8 | `./update.js?v=20261228-63` | [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):9 | `./avatar.js?v=20261228-63` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):10 | `./profile-edit.js?v=20261228-63` | [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):11 | `./copy.js?v=20261228-63` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):12 | `./motion.js?v=20261228-63` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):13 | `./pass-traits.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):7 | `./pass-traits.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):8 | `./motion.js?v=20261228-63` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):9 | `./share-card.js?v=20261228-63` | [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b) |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):3 | `./box-art.js?v=20261228-63` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):7 | `./avatar.js?v=20261228-63` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):8 | `./copy.js?v=20261228-63` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):9 | `./farm-art.js?v=20261228-63` | [`public/_v024/minigames/pass/farm-art.js`](03-frontend-js.md#f-c5d71731a4) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):8 | `./avatar.js?v=20261228-63` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):9 | `./market-chart.js?v=20261228-63` | [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) |
| [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):2 | `./pass-model.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):3 | `./pass-glow.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):4 | `./foley.js?v=20261228-63` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):4 | `./box-art.js?v=20261228-63` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):5 | `./pass-traits.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):6 | `./avatar.js?v=20261228-63` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):3 | `./box-art.js?v=20261228-63` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):4 | `./motion.js?v=20261228-63` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):5 | `./foley.js?v=20261228-63` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):6 | `./pass-traits.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):3 | `./copy.js?v=20261228-63` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):1 | `./card-viewer.js?v=20261228-63` | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):2 | `./pass-traits.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):3 | `./avatar.js?v=20261228-63` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):4 | `./copy.js?v=20261228-63` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):4 | `./box-art.js?v=20261228-63` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):5 | `./pass-model.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):6 | `./pass-glow.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):7 | `./pass-traits.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):8 | `./foley.js?v=20261228-63` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):4 | `node:assert/strict` | 外部模块 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):5 | `node:fs` | 外部模块 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):6 | `node:os` | 外部模块 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):7 | `node:path` | 外部模块 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):8 | `node:test` | 外部模块 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):9 | `better-sqlite3` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):4 | `node:assert/strict` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):5 | `node:child_process` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):6 | `node:events` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):7 | `node:fs` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):8 | `node:http` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):9 | `node:net` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):10 | `node:os` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):11 | `node:path` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):12 | `node:test` | 外部模块 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):4 | `node:assert/strict` | 外部模块 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):5 | `node:fs` | 外部模块 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):6 | `node:os` | 外部模块 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):7 | `node:path` | 外部模块 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):8 | `node:test` | 外部模块 |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):2 | `node:assert/strict` | 外部模块 |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):3 | `node:test` | 外部模块 |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):4 | `../app/market-engine.js` | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):5 | `../app/market-macro.js` | [`app/market-macro.js`](02-backend.md#f-eb4b31f808) |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):6 | `../app/market-story.js` | [`app/market-story.js`](02-backend.md#f-d7244098bc) |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):7 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):4 | `node:assert/strict` | 外部模块 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):5 | `node:fs` | 外部模块 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):6 | `node:os` | 外部模块 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):7 | `node:path` | 外部模块 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):8 | `node:test` | 外部模块 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):4 | `node:assert/strict` | 外部模块 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):5 | `node:fs` | 外部模块 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):6 | `node:os` | 外部模块 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):7 | `node:path` | 外部模块 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):8 | `node:test` | 外部模块 |

### 外部模块

| 模块 | 使用它的文件 |
|---|---|
| `better-sqlite3` | `app/db.js` `test/account.test.mjs` |
| `fastify` | `app/server.js` |
| `from PIL import Image, ImageDraw` | `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `from PIL import Image, ImageFilter` | `design/card3d-all/make-depth.py` |
| `from PIL import Image` | `design/card3d-all/crop-print-sheets.py` `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` |
| `from concurrent.futures import ThreadPoolExecutor` | `design/card3d-all/make-cutout.py` `design/card3d-all/make-stars.py` |
| `from functools import cache` | `design/card3d-all/make-stars.py` |
| `from pathlib import Path` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import argparse` | `design/card3d-all/make-cards.py` |
| `import cv2` | `design/card3d-all/make-cutout.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import hashlib` | `design/card3d-all/make-cards.py` |
| `import importlib` | `design/card3d-all/make-cards.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import json, os` | `design/card3d-all/crop-print-sheets.py` |
| `import json` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import numpy as np` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import onnxruntime as ort` | `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-people.py` |
| `import os` | `design/card3d-all/make-cards.py` |
| `import re` | `design/card3d-all/make-cards.py` |
| `import shutil` | `design/card3d-all/make-cards.py` `design/card3d-all/make-stars.py` |
| `import subprocess` | `design/card3d-all/make-cards.py` |
| `import sys` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import urllib.error` | `design/card3d-all/make-cards.py` |
| `import urllib.request` | `design/card3d-all/make-cards.py` |
| `node:assert/strict` | `test/account.test.mjs` `test/dev.test.mjs` `test/farm.test.mjs` `test/market-engine.test.mjs` `test/market.test.mjs` `test/release.test.mjs` |
| `node:child_process` | `android/build.mjs` `test/dev.test.mjs` |
| `node:crypto` | `app/draw.js` `app/farm.js` `app/market-engine.js` `app/password.js` `app/util.js` |
| `node:events` | `test/dev.test.mjs` |
| `node:fs` | `android/build.mjs` `app/catalog.js` `app/db.js` `app/dev.js` `app/farm-engine.js` `app/state.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/render-print-sheets.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/release.test.mjs` |
| `node:fs/promises` | `app/release.js` |
| `node:http` | `app/dev.js` `test/dev.test.mjs` |
| `node:net` | `test/dev.test.mjs` |
| `node:os` | `android/build.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/release.test.mjs` |
| `node:path` | `android/build.mjs` `app/catalog.js` `app/config.js` `app/db.js` `app/dev.js` `app/release.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/render-print-sheets.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/release.test.mjs` |
| `node:test` | `test/account.test.mjs` `test/dev.test.mjs` `test/farm.test.mjs` `test/market-engine.test.mjs` `test/market.test.mjs` `test/release.test.mjs` |
| `node:url` | `android/build.mjs` `app/config.js` `app/db.js` `app/dev.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` |
| `node:util` | `app/password.js` |
| `playwright` | `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/render-print-sheets.mjs` |

### HTML / CSS 引用的资源

| 位置 | 方式 | 地址 | 解析到 |
|---|---|---|---|
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):7 | `<link href>` | `./gallery.css` | [`design/card3d-all/gallery.css`](06-design-code.md#f-f86a247b9a) |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):34 | `<script src>` | `./cards-resolved-print.js` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):35 | `<script src>` | `./gallery.js` | [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e) |
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315):7 | `<link href>` | `./viewer.css` | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) |
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315):8 | `<link href>` | `./render.css` | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) |
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315):12 | `<script src>` | `./cards-render-local.js` | **仓库内不存在** |
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315):13 | `<script src>` | `./render.js` | [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) |
| [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459):7 | `<link href>` | `./viewer.css` | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) |
| [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459):8 | `<link href>` | `./render.css` | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) |
| [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459):15 | `<script src>` | `./cards-resolved-print.js` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) |
| [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459):16 | `<script src>` | `./render.js` | [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) |
| [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935):7 | `<link href>` | `./viewer.css` | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) |
| [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935):8 | `<link href>` | `./render.css` | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) |
| [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935):12 | `<script src>` | `./cards-resolved-print.js` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) |
| [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935):13 | `<script src>` | `./render.js` | [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) |
| [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18):7 | `<link href>` | `./viewer.css` | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) |
| [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18):8 | `<link href>` | `./render.css` | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) |
| [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18):12 | `<script src>` | `./cards-resolved.js` | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) |
| [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18):13 | `<script src>` | `./render.js` | [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):7 | `<link href>` | `./viewer.css` | [`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb) |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):11 | `<img src>` | `./assets/backdrop-desktop.png` | [`design/card3d/assets/backdrop-desktop.png`](12-assets-list.md#f-88031396d5) |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):12 | `<img src>` | `./assets/backdrop-mobile.png` | [`design/card3d/assets/backdrop-mobile.png`](12-assets-list.md#f-d43f78fe5d) |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):53 | `<img src>` | `./assets/amiya_hd.webp` | [`design/card3d/assets/amiya_hd.webp`](12-assets-list.md#f-c983bb9f8d) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):9 | `<link href>` | `./favicon.svg?v=20261228-63` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):10 | `<link href>` | `./icon-180.png?v=20261228-63` | [`public/_v024/minigames/pass/icon-180.png`](12-assets-list.md#f-3a7188fc90) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):11 | `<link href>` | `./manifest.webmanifest?v=20261228-63` | [`public/_v024/minigames/pass/manifest.webmanifest`](04-frontend-html.md#f-496277817a) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):12 | `<link href>` | `./style.css?v=20261228-63` | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):13 | `<link href>` | `./market.css?v=20261228-63` | [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):14 | `<link href>` | `./ui.css?v=20261228-63` | [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):15 | `<link href>` | `./farm.css?v=20261228-63` | [`public/_v024/minigames/pass/farm.css`](05-frontend-css.md#f-64792203d4) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):16 | `<link href>` | `./draw.css?v=20261228-63` | [`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):17 | `<link href>` | `./reveal.css?v=20261228-63` | [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):18 | `<link href>` | `./card-viewer.css?v=20261228-63` | [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):74 | `<img src>` | `./favicon.svg?v=20261228-63` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):81 | `<use href>` | `#i-moon` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):81 | `<use href>` | `#i-sun` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):82 | `<img src>` | `./media/thumbs/char_010_chen_2.jpg` | [`public/_v024/minigames/pass/media/thumbs/char_010_chen_2.jpg`](12-assets-list.md#f-bf170d4056) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):82 | `<img src>` | `./media/thumbs/char_4247_oxi_2.jpg` | [`public/_v024/minigames/pass/media/thumbs/char_4247_oxi_2.jpg`](12-assets-list.md#f-67d90690fa) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):82 | `<img src>` | `./media/thumbs/char_113_cqbw_2.jpg` | [`public/_v024/minigames/pass/media/thumbs/char_113_cqbw_2.jpg`](12-assets-list.md#f-a57b065712) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):82 | `<img src>` | `./media/thumbs/char_400_weedy_2.jpg` | [`public/_v024/minigames/pass/media/thumbs/char_400_weedy_2.jpg`](12-assets-list.md#f-67a9f0b4ad) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):82 | `<img src>` | `./media/thumbs/char_002_amiya_2.jpg` | [`public/_v024/minigames/pass/media/thumbs/char_002_amiya_2.jpg`](12-assets-list.md#f-fcd27b87c6) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):85 | `<img src>` | `./favicon.svg?v=20261228-63` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):95 | `<use href>` | `#i-mail` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):96 | `<use href>` | `#i-lock` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):97 | `<use href>` | `#i-lock` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):105 | `<a href>` | `./api/app_download` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):115 | `<img src>` | `./favicon.svg?v=20261228-63` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):144 | `<use href>` | `#i-home` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):145 | `<use href>` | `#i-draw` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):146 | `<use href>` | `#i-farm` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):147 | `<use href>` | `#i-market` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):148 | `<use href>` | `#i-me` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):229 | `<use href>` | `#i-odds` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):230 | `<use href>` | `#i-sell` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):231 | `<use href>` | `#i-box` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):430 | `<use href>` | `#i-edit` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):438 | `<use href>` | `#i-box` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):438 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):439 | `<use href>` | `#i-book` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):439 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):440 | `<use href>` | `#i-gift` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):440 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):441 | `<use href>` | `#i-sell` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):441 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):442 | `<use href>` | `#i-odds` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):442 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):445 | `<use href>` | `#i-moon` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):450 | `<use href>` | `#i-download` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):450 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):453 | `<use href>` | `#i-exit` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):492 | `<script src>` | `./app.js?v=20261228-63` | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):9 | `<link href>` | `./favicon.svg?v=20261228-63` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):10 | `<link href>` | `./showcase.css?v=20261228-63` | [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):11 | `<link href>` | `./card-viewer.css?v=20261228-63` | [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):16 | `<a href>` | `./` | **仓库内不存在** |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):16 | `<img src>` | `./favicon.svg?v=20261228-63` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):17 | `<a href>` | `./` | **仓库内不存在** |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):23 | `<script src>` | `./showcase.js?v=20261228-63` | [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):2 | `url() in src` | `./fonts/yyz-serif.woff2?v=20261228-63` | [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):3 | `url() in src` | `./fonts/print-latin.woff2?v=20261228-63` | [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):4 | `url() in src` | `./fonts/print-sc.woff2?v=20261228-63` | [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):5 | `url() in src` | `./fonts/print-narrow.woff2?v=20261228-63` | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):7 | `url() in src` | `./fonts/yyz-serif.woff2?v=20261228-63` | [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):13 | `url() in src` | `./fonts/print-latin.woff2?v=20261228-63` | [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):19 | `url() in src` | `./fonts/print-sc.woff2?v=20261228-63` | [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):25 | `url() in src` | `./fonts/print-narrow.woff2?v=20261228-63` | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) |

### JS 字符串中出现的文件路径

| 位置 | 字符串 | 解析到 |
|---|---|---|
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):56 | `res.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):57 | `gen.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):60 | `res.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):60 | `gen.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):79 | `release.json` | 运行时路径 / 仓库内不存在 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):8 | `card-assets.json` | 运行时路径 / 仓库内不存在 |
| [`app/config.js`](02-backend.md#f-ac5176d362):20 | `seed-state.json` | 运行时路径 / 仓库内不存在 |
| [`app/config.js`](02-backend.md#f-ac5176d362):21 | `catalog.json` | 运行时路径 / 仓库内不存在 |
| [`app/config.js`](02-backend.md#f-ac5176d362):22 | `ark-game.sqlite` | 运行时路径 / 仓库内不存在 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):8 | `sqlite-schema.sql` | 运行时路径 / 仓库内不存在 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):30 | `dev.sqlite` | 运行时路径 / 仓库内不存在 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):54 | `index.html` | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) |
| [`app/dev.js`](02-backend.md#f-533c6ec596):71 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/dev.js`](02-backend.md#f-533c6ec596):73 | `./server.js` | [`app/server.js`](02-backend.md#f-75230ab44c) |
| [`app/farm-engine.js`](02-backend.md#f-59335ec287):14 | `../data/farm-catalog.json` | [`data/farm-catalog.json`](08-data.md#f-06002241b1) |
| [`app/release.js`](02-backend.md#f-39429b437c):13 | `release.json` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):21 | `cards.json` | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):5 | `cards-resolved-print.json` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):31 | `cards-resolved-print.json` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):32 | `cards-resolved-print.js` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):8 | `cards-resolved.json` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):11 | `render.html` | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):72 | `.jpg` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):8 | `cards-resolved-print.json` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):11 | `render-print.html` | [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935) |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):45 | `.jpg` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):8 | `cards-resolved.json` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):11 | `render.html` | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):48 | `.jpg` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):8 | `cards-resolved.json` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):10 | `render.html` | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):28 | `.jpg` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):90 | `manifest.csv` | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):91 | `manifest.json` | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):92 | `.jpg` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):5 | `cards-resolved-print.json` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):6 | `cards.json` | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):54 | `cards-resolved.json` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):55 | `cards-resolved.js` | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):8 | `cards-resolved.json` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):42 | `cards-resolved-print.json` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):43 | `cards-resolved-print.js` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1027 | `./showcase.html` | [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):12 | `./pass-inspect.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):12 | `./pass-model.js?v=20261228-63` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):35 | `./unbox.js?v=20261228-63` | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):15 | `./unbox.js?v=20261228-63` | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):63 | `app.js` | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):12 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):15 | `../app/auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):16 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):17 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):18 | `../app/draw.js` | [`app/draw.js`](02-backend.md#f-4d730287a9) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):19 | `../app/market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):20 | `../app/profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):21 | `../app/welfare.js` | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):22 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):237 | `old.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):238 | `../sql/sqlite-schema.sql` | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):24 | `app/dev.js` | [`app/dev.js`](02-backend.md#f-533c6ec596) |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):25 | `dev.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):74 | `/../package.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):74 | `/%2e%2e/package.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):74 | `/..%5cpackage.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):74 | `/_v024/../../package.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):74 | `//package.json` | 外部地址 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):11 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):13 | `../app/farm-engine.js` | [`app/farm-engine.js`](02-backend.md#f-59335ec287) |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):14 | `../app/farm.js` | [`app/farm.js`](02-backend.md#f-91f4013c4d) |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):15 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):16 | `../app/state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):17 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):246 | `../data/seed-state.json` | [`data/seed-state.json`](08-data.md#f-8b7f2f70cc) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):11 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):15 | `../app/market-engine.js` | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):16 | `../app/market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):17 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):18 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):19 | `../app/auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):20 | `../app/welfare.js` | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):15 | `../app/release.js` | [`app/release.js`](02-backend.md#f-39429b437c) |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):19 | `release.json` | 运行时路径 / 仓库内不存在 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):57 | `release.json` | 运行时路径 / 仓库内不存在 |

### JS 中拼接的路径模板

| 位置 | 模板 | 命中的仓库文件数 |
|---|---|---|
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):62 | `src/app/arkpass/${name}` | — |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):63 | `classes/app/arkpass/${name}` | — |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):81 | `./media/thumbs/${operator.id}_${stage}.jpg` | 1062 |
| [`app/market-macro.js`](02-backend.md#f-eb4b31f808):45 | `${config.fxBaseUrl}/v2/rates?base=usd&quotes=${quotes}&from=${from}` | — |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):7 | `${apiBase}/api/catalog` | — |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):51 | `file://${root}/${RENDER_HTML}?issue=${issue}` | — |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):30 | `file://${root}/${RENDER_HTML}?issue=${issue}` | — |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):34 | `file://${root}/${RENDER_HTML}?issue=${issue}` | — |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):52 | `file://${root}/${RENDER_HTML}?issue=${issue}` | — |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):14 | `file://${root}/render-print-sheet.html?issue=${issue}` | — |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):19 | `issue-${suffix}.png` | 0 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):20 | `issue-${suffix}.json` | 0 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):20 | `${source}/_v024/minigames/pass/full/${card.id}_${card.stage}.webp` | 0 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):26 | `${source}/_v024/minigames/pass/full/${card.id}_1.webp` | 0 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):27 | `${source}/_v024/minigames/pass/full/${card.id}_1.webp` | 0 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):30 | `${source}/assets/char/portrait/${card.id}_1.webp` | 0 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):35 | `${publicBase}/media/cards/${card.id}.jpg` | 0 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):25 | `${source}/_v024/minigames/pass/print/${card.id}_${card.stage}.webp` | 0 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):27 | `${source}/_v024/minigames/pass/print/${card.id}_2.webp` | 0 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):28 | `${source}/_v024/minigames/pass/print/${card.id}_2.webp` | 0 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):414 | `./api/${path}` | — |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):494 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047):16 | `./api/avatar/${avatar}` | — |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):788 | `url("${ctx.canvas.toDataURL('image/png')}")` | — |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):132 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):221 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):43 | `./api/public_showcase/${encodeURIComponent(player)}` | — |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):56 | `${HOME}media/thumbs/char_002_amiya_1.jpg?v=7` | 0 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):62 | `${HOME}api/catalog` | — |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):65 | `${HOME}api/${name}` | — |

### 文本中提到的其它文件

| 位置 | 提到 | 匹配方式 |
|---|---|---|
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):48 | [`app/auth.js`](02-backend.md#f-e8a50a699f) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):48 | [`app/db.js`](02-backend.md#f-c18ecdc614) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):48 | [`app/draw.js`](02-backend.md#f-4d730287a9) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):49 | [`app/state.js`](02-backend.md#f-607e749407) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):50 | [`app/profile.js`](02-backend.md#f-cac0d9f37d) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):53 | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):54 | [`app/release.js`](02-backend.md#f-39429b437c) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):82 | [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):85 | [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):98 | [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):104 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):105 | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):106 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):106 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):106 | [`data/seed-state.json`](08-data.md#f-8b7f2f70cc) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):137 | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):153 | [`data/farm-catalog.json`](08-data.md#f-06002241b1) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):160 | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):169 | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):187 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):194 | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):202 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):203 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):204 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):205 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):206 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):207 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):208 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):214 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):215 | [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):218 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):219 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):224 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):224 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):229 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):229 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):235 | [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):243 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):244 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):252 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):253 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):255 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):257 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):257 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):257 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):257 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):261 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):268 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):270 | [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c) | 完整路径 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):36 | [`android/AndroidManifest.xml`](10-deploy-meta.md#f-b6e80bbb65) | 文件名 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):58 | [`android/AndroidManifest.xml`](10-deploy-meta.md#f-b6e80bbb65) | 文件名 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):19 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):26 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 文件名 |
| [`app/config.js`](02-backend.md#f-ac5176d362):20 | [`data/seed-state.json`](08-data.md#f-8b7f2f70cc) | 文件名 |
| [`app/config.js`](02-backend.md#f-ac5176d362):21 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 文件名 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):8 | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | 文件名 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):3 | [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | 完整路径 |
| [`app/draw.js`](02-backend.md#f-4d730287a9):45 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 文件名 |
| [`app/farm-engine.js`](02-backend.md#f-59335ec287):5 | [`data/farm-catalog.json`](08-data.md#f-06002241b1) | 完整路径 |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):2 | [`app/farm-engine.js`](02-backend.md#f-59335ec287) | 文件名 |
| [`app/release.js`](02-backend.md#f-39429b437c):2 | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 完整路径 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):36 | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) | 完整路径 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):53 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):54 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):58 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3):9 | [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534) | 文件名 |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3):10 | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | 文件名 |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3):10 | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 文件名 |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3):11 | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 文件名 |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3):32 | [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):19 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):19 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):19 | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):29 | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):29 | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):29 | [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):30 | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):31 | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):32 | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):32 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):33 | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):33 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):34 | [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):35 | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):35 | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):35 | [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):36 | [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):36 | [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):36 | [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):36 | [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):37 | [`design/card3d-all/gallery.css`](06-design-code.md#f-f86a247b9a) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):37 | [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):37 | [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):45 | [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):46 | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):46 | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):47 | [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):52 | [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):53 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):53 | [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):54 | [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54) | 文件名 |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):21 | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) | 文件名 |
| [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2):4 | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 文件名 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):5 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):31 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):32 | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):1 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):1 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):1 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):1 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):3 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):27 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):27 | [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):86 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):104 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):170 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):173 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):179 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):181 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):197 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):199 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):200 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):201 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):202 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):203 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):204 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):204 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):222 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):3 | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | 文件名 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):5 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 文件名 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):6 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):13 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):13 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):35 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):36 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):4 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):9 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):22 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):31 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):32 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):1 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):4 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):6 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):8 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):99 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):3 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):4 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):5 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):5 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):11 | [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):12 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):12 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):12 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):33 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):196 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):279 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):281 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):327 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):327 | [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) | 完整路径 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):8 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):11 | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) | 文件名 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):8 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):11 | [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935) | 文件名 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):8 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):11 | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) | 文件名 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):8 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):10 | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) | 文件名 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):90 | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | 文件名 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):91 | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 文件名 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):5 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):6 | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) | 文件名 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):54 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):55 | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) | 文件名 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):8 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):42 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):43 | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 文件名 |
| [`design/card3d/README.md`](07-design-data.md#f-dad68a20dc):30 | [`design/card3d/index.html`](06-design-code.md#f-2820f42f84) | 文件名 |
| [`design/card3d/README.md`](07-design-data.md#f-dad68a20dc):46 | [`design/card3d/index.html`](06-design-code.md#f-2820f42f84) | 文件名 |
| [`design/card3d/README.md`](07-design-data.md#f-dad68a20dc):46 | [`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb) | 文件名 |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):10 | [`app/server.js`](02-backend.md#f-75230ab44c) | 完整路径 |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):11 | [`app/dev.js`](02-backend.md#f-533c6ec596) | 完整路径 |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):12 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):473 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 文件名 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):576 | [`app/draw.js`](02-backend.md#f-4d730287a9) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):686 | [`app/profile.js`](02-backend.md#f-cac0d9f37d) | 完整路径 |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):3 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 文件名 |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):4 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):18 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 文件名 |
| [`public/_v024/minigames/pass/farm.css`](05-frontend-css.md#f-64792203d4):1 | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) | 文件名 |
| [`public/_v024/minigames/pass/farm.js`](03-frontend-js.md#f-0a49d755a6):4 | [`app/farm-engine.js`](02-backend.md#f-59335ec287) | 完整路径 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):2 | [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):3 | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):4 | [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):5 | [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) | 文件名 |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):1 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):22 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):2 | [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) | 文件名 |
| [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954):1 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):1 | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):2 | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):2 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):71 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):75 | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):201 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):291 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea):97 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 文件名 |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):2 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 文件名 |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):1 | [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):2 | [`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):2 | [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):2 | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):175 | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):225 | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) | 文件名 |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):19 | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):57 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):59 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):63 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):3 | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):6 | [`sql/001_init.sql`](09-sql.md#f-1bf4e21b16) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):6 | [`sql/002_draw.sql`](09-sql.md#f-8398799e54) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):6 | [`sql/003_device_guest.sql`](09-sql.md#f-e04b197218) | 文件名 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):2 | [`app/dev.js`](02-backend.md#f-533c6ec596) | 完整路径 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):24 | [`app/dev.js`](02-backend.md#f-533c6ec596) | 完整路径 |

## 数据文件里的路径型字段

| 数据文件 | 字段 | 总数 | 指向仓库内文件 | 不同目标 | 仓库内有同名文件 | 外部地址 | 仓库内找不到 |
|---|---|---|---|---|---|---|---|
| `data/card-assets.json` | `$.*.face` | 1062 | 1062 | 1062 | 0 | 0 | 0 |
| `data/card-assets.json` | `$.*.art` | 1062 | 1062 | 1062 | 0 | 0 | 0 |
| `design/card3d-all/card-assets.json` | `$.*.face` | 1062 | 1062 | 1062 | 0 | 0 | 0 |
| `design/card3d-all/card-assets.json` | `$.*.art` | 1062 | 1062 | 1062 | 0 | 0 | 0 |
| `design/card3d-all/cards-print.json` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-print.json` | `$[].printArt` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved-print.js` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved-print.js` | `$[].printArt` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved-print.json` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved-print.json` | `$[].printArt` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved.js` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved.json` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/manifest.json` | `$[].filename` | 784 | 0 | 0 | 784（在 `public/_v024/minigames/pass/media/card-faces`） | 0 | 0 |
| `design/card3d-all/manifest.json` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `public/_v024/minigames/pass/manifest.webmanifest` | `$.icons[].src` | 3 | 3 | 3 | 0 | 0 | 0 |
| `design/card3d-all/manifest.csv` | `列 filename` | 784 | 0 | 0 | 784（在 `public/_v024/minigames/pass/media/card-faces`） | 0 | 0 |
| `design/card3d-all/manifest.csv` | `列 art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |

## 出现的外部域名

| 域名 | 文件 | 次数 | 首次出现 | 示例 |
|---|---|---|---|---|
| `127.0.0.1` | [`app/dev.js`](02-backend.md#f-533c6ec596) | 1 | L91 | `http://127.0.0.1:${web.address(` |
| `127.0.0.1` | [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | 2 | L25 | `http://127.0.0.1:3010/api/;` |
| `127.0.0.1` | [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e) | 1 | L6 | `http://127.0.0.1:3010` |
| `127.0.0.1` | [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990) | 1 | L8 | `http://127.0.0.1/_v024/minigames/pass` |
| `127.0.0.1` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 3 | L119 | `` http://127.0.0.1:8080/`，点游客进入就能玩。第一次启动要先生成一周的行情，约十几秒。存档在 `` |
| `api.frankfurter.dev` | [`app/config.js`](02-backend.md#f-ac5176d362) | 1 | L35 | `https://api.frankfurter.dev` |
| `api.frankfurter.dev` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 1 | L144 | `` https://api.frankfurter.dev` `` |
| `ark.rainfall.asia` | [`design/card3d-all/cards-print.json`](07-design-data.md#f-95590cf659) | 1568 | L18 | `https://ark.rainfall.asia/_v024/minigames/pass/full/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 1568 | L1 | `https://ark.rainfall.asia/_v024/minigames/pass/print/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 1568 | L18 | `https://ark.rainfall.asia/_v024/minigames/pass/print/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) | 784 | L1 | `https://ark.rainfall.asia/_v024/minigames/pass/full/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 784 | L18 | `https://ark.rainfall.asia/_v024/minigames/pass/full/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | 784 | L2 | `https://ark.rainfall.asia/_v024/minigames/pass/print/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 784 | L13 | `https://ark.rainfall.asia/_v024/minigames/pass/print/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589) | 3 | L58 | `` https://ark.rainfall.asia/_v024/minigames/pass/print/` `` |
| `ark.rainfall.asia` | [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990) | 1 | L7 | `https://ark.rainfall.asia` |
| `ark.rainfall.asia` | [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480) | 1 | L9 | `https://ark.rainfall.asia` |
| `example.com` | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 1 | L3 | `https://example.com/_v024/minigames/pass/` |
| `feross.org` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 6 | L250 | `https://feross.org/support` |
| `frankfurter.dev` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 1 | L143 | `https://frankfurter.dev/` |
| `github.com` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 27 | L25 | `https://github.com/sponsors/fastify` |
| `github.com` | [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | 1 | L2 | `https://github.com/Outfitio/Outfit-Fonts` |
| `github.com` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 1 | L75 | `https://github.com/zerogzy/ark-pass-game.git` |
| `huggingface.co` | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 1 | L49 | `https://huggingface.co` |
| `huggingface.co` | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 1 | L7 | `https://huggingface.co/skytnt/anime-seg` |
| `huggingface.co` | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 1 | L5 | `https://huggingface.co/onnx-community/depth-anything-v2-small` |
| `huggingface.co` | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 1 | L5 | `https://huggingface.co/onnx-community/sam2.1-hiera-large-ONNX` |
| `huggingface.co` | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 1 | L5 | `https://huggingface.co/skytnt/anime-seg` |
| `opencollective.com` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 18 | L29 | `https://opencollective.com/fastify` |
| `registry.npmjs.org` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 85 | L20 | `https://registry.npmjs.org/@fastify/ajv-compiler/-/ajv-compiler-4.0.9.tgz` |
| `schemas.android.com` | [`android/AndroidManifest.xml`](10-deploy-meta.md#f-b6e80bbb65) | 1 | L2 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0) | 2 | L3 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/icon_card.xml`](10-deploy-meta.md#f-7310c85b4a) | 2 | L3 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/icon_mono.xml`](10-deploy-meta.md#f-cc2f4c56a1) | 2 | L3 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/splash.xml`](10-deploy-meta.md#f-0fd546d69a) | 1 | L2 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/mipmap-anydpi-v26/icon.xml`](10-deploy-meta.md#f-26bffa6725) | 1 | L2 | `http://schemas.android.com/apk/res/android` |
| `scripts.sil.org` | [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | 1 | L13 | `http://scripts.sil.org/OFL` |
| `www.adobe.com` | [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | 1 | L4 | `http://www.adobe.com/` |
| `www.patreon.com` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 6 | L246 | `https://www.patreon.com/feross` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/bee.svg`](04-frontend-html.md#f-c52e45fae2) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/carp.svg`](04-frontend-html.md#f-703c0c0de7) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/corn.svg`](04-frontend-html.md#f-a12c4377e3) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/cow.svg`](04-frontend-html.md#f-011a1d0a11) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/hen.svg`](04-frontend-html.md#f-5e47a61ebc) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/koi.svg`](04-frontend-html.md#f-90988dfe44) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/nuomi.svg`](04-frontend-html.md#f-06b6f870e8) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/nuomituanzi.svg`](04-frontend-html.md#f-ace97e9139) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/pearl.svg`](04-frontend-html.md#f-29d15a5fb5) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/perch.svg`](04-frontend-html.md#f-e42396219e) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/sheep.svg`](04-frontend-html.md#f-021c63edad) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/tangzifanqie.svg`](04-frontend-html.md#f-528adfb6f1) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/wool.svg`](04-frontend-html.md#f-b098b6ae7c) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/farm/zhenzhulianggao.svg`](04-frontend-html.md#f-cf577b93f2) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/vendor/three.core.min.js`](04-frontend-html.md#f-35a5a5bf60) | 1 | L6 | `http://www.w3.org/1999/xhtml` |
| `your-domain.example` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 2 | L91 | `http://your-domain.example/_v024/minigames/pass/` |

## 内容完全相同的非图片文件

| 字节 | 文件 |
|---|---|
| 212,645 | [`data/card-assets.json`](08-data.md#f-38644af639) ＝ [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) |
| 33,463 | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) ＝ [`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb) |

## 引用了但仓库里不存在的文件

| 位置 | 方式 | 地址 |
|---|---|---|
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315):12 | `html:script[src]` | `./cards-render-local.js` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):105 | `html:a[href]` | `./api/app_download` |

## 没有被其它文件引用的非图片文件

指仓库内没有任何 import / 资源引用 / 文本提及指向它。入口文件、说明文档、手动运行的脚本出现在这里是正常的。

- [`.env.example`](10-deploy-meta.md#f-d4dae00d11)
- [`.gitignore`](10-deploy-meta.md#f-a5cc2925ca)
- [`CLAUDE.md`](10-deploy-meta.md#f-2d5d10cfc5)
- [`NOTICE.md`](10-deploy-meta.md#f-392074a183)
- [`README.md`](10-deploy-meta.md#f-8ec9a00bfd)
- [`android/assets/offline.html`](10-deploy-meta.md#f-80750b0a06)
- [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0)
- [`android/res/drawable/icon_card.xml`](10-deploy-meta.md#f-7310c85b4a)
- [`android/res/drawable/icon_mono.xml`](10-deploy-meta.md#f-cc2f4c56a1)
- [`android/res/drawable/splash.xml`](10-deploy-meta.md#f-0fd546d69a)
- [`android/res/mipmap-anydpi-v26/icon.xml`](10-deploy-meta.md#f-26bffa6725)
- [`android/res/values-night/app.xml`](10-deploy-meta.md#f-342f13911d)
- [`android/res/values-v31/app.xml`](10-deploy-meta.md#f-6787c25368)
- [`android/res/values/app.xml`](10-deploy-meta.md#f-4df54152c2)
- [`android/src/app/arkpass/MainActivity.java`](10-deploy-meta.md#f-ce7a1418fa)
- [`android/src/app/arkpass/ShareProvider.java`](10-deploy-meta.md#f-ab6fbcb9a8)
- [`android/src/app/arkpass/Updater.java`](10-deploy-meta.md#f-bf98112844)
- [`design/card3d-all/art-list.txt`](07-design-data.md#f-7ff3a37f97)
- [`design/card3d-all/cards-print.json`](07-design-data.md#f-95590cf659)
- [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639)
- [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653)
- [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f)
- [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315)
- [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6)
- [`design/card3d/README.md`](07-design-data.md#f-dad68a20dc)
- [`package-lock.json`](10-deploy-meta.md#f-fa288d1472)
- [`package.json`](10-deploy-meta.md#f-7030d0b2f7)
- [`public/_v024/minigames/pass/farm/bee.svg`](04-frontend-html.md#f-c52e45fae2)
- [`public/_v024/minigames/pass/farm/carp.svg`](04-frontend-html.md#f-703c0c0de7)
- [`public/_v024/minigames/pass/farm/corn.svg`](04-frontend-html.md#f-a12c4377e3)
- [`public/_v024/minigames/pass/farm/cow.svg`](04-frontend-html.md#f-011a1d0a11)
- [`public/_v024/minigames/pass/farm/hen.svg`](04-frontend-html.md#f-5e47a61ebc)
- [`public/_v024/minigames/pass/farm/koi.svg`](04-frontend-html.md#f-90988dfe44)
- [`public/_v024/minigames/pass/farm/nuomi.svg`](04-frontend-html.md#f-06b6f870e8)
- [`public/_v024/minigames/pass/farm/nuomituanzi.svg`](04-frontend-html.md#f-ace97e9139)
- [`public/_v024/minigames/pass/farm/pearl.svg`](04-frontend-html.md#f-29d15a5fb5)
- [`public/_v024/minigames/pass/farm/perch.svg`](04-frontend-html.md#f-e42396219e)
- [`public/_v024/minigames/pass/farm/sheep.svg`](04-frontend-html.md#f-021c63edad)
- [`public/_v024/minigames/pass/farm/tangzifanqie.svg`](04-frontend-html.md#f-528adfb6f1)
- [`public/_v024/minigames/pass/farm/wool.svg`](04-frontend-html.md#f-b098b6ae7c)
- [`public/_v024/minigames/pass/farm/zhenzhulianggao.svg`](04-frontend-html.md#f-cf577b93f2)
- [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82)
- [`public/_v024/minigames/pass/vendor/three.LICENSE.txt`](04-frontend-html.md#f-fceed44257)
- [`public/_v024/minigames/pass/vendor/three.core.min.js`](04-frontend-html.md#f-35a5a5bf60)
- [`sql/README.md`](09-sql.md#f-fca6a46d45)
- [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70)
- [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)
- [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26)
- [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)
- [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210)

## 预览压缩包分卷

- 分卷：[`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) + [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37)
- 合并后 175,647,105 字节，SHA-256 `205413556660495ffbc3ab6ca1cf33ec3095a4b29979fbcc2c4721239120975b`
- 压缩包内 791 个文件（中央目录声明 791 条），解压后共 175,487,603 字节
- 按扩展名：html×1、css×1、js×2、csv×1、json×1、txt×1、jpg×784
- 按目录：`ark-pass-card-v6.1-previews`×7、`ark-pass-card-v6.1-previews/cards`×784
- 首尾条目：`ark-pass-card-v6.1-previews/gallery.html` `ark-pass-card-v6.1-previews/gallery.css` `ark-pass-card-v6.1-previews/gallery.js` `ark-pass-card-v6.1-previews/cards-resolved-print.js` `ark-pass-card-v6.1-previews/cards/0783_issue-56_herdbells_e1.jpg` `ark-pass-card-v6.1-previews/cards/0784_issue-56_herdbells_e2.jpg`
- 完整条目列表：`code-index/data/zip-entries.json`

