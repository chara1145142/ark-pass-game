# 前端脚本

`public/_v024/minigames/pass/` 下的 JavaScript。表格说明：「位置」是源文件中的行范围；名称前的 `↳` 表示嵌套在上一级条目内部；「调用 → / 被调用 ←」按名字解析，仅供导航。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](#f-c21d574608) | 2,320 | 279 | 「缘缘庄通行证」抽卡小游戏的前端主脚本（ES module），由 `public/_v024/minigames/pass/index.html` 末尾的 `<script ty… |
| [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) | 25 | 4 | 头像组件：有上传就用图片，否则显示一个字。导出 `avatarElement` 和 `avatarHtml`，被 `app.js`、`profile-edit.js`、`farm… |
| [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) | 790 | 90 | 盒子、挂带、布标和通行证两面的印刷面，全部用 canvas 现画（通行证正面用卡面图）。导出盒子尺寸 `PACK`/`CASE`/`TEAR`、盒色 `coatOf`、各盒面与盒… |
| [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) | 254 | 44 | 通行证检视器：仓库、图鉴、抽卡结果和公开展示页共用。检视舞台在 `pass-inspect.js`、立体模型在 `pass-model.js`（都按需加载），失败时用平面版；分享… |
| [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) | 28 | 1 | 复制文字的公用函数 `copyText`，http 网页和安卓外壳里没有剪贴板接口时用老办法。`app.js`、`farm.js`、`share-card.js`、`showca… |
| [`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558) | 56 | 5 | 抽卡页待机盒子的脚本（ES module），导出 `createDrawStage`，由 `app.js` 在 `boot()` 中用 `#drawBox` 创建。先垫一张 `b… |
| [`public/_v024/minigames/pass/farm-art.js`](#f-c5d71731a4) | 67 | 20 | 农庄画面素材模块：导出图标路径 `artUrl`/`art`、内联图标 `icon`、秧苗 `SPROUTS`、远景 `SCENE`、牧场场景 `yard` 和鱼塘场景 `poo… |
| [`public/_v024/minigames/pass/farm.js`](#f-0a49d755a6) | 686 | 124 | 农庄页前端模块：导出 `createFarmView`，渲染田地、牧场、鱼塘、客栈、仓房、好友六个页签，通过 `farm/*` 接口发动作并按服务器时间走倒计时，到点的状态由 `… |
| [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) | 257 | 28 | 开盒音效（ES module）：用 WebAudio 现场合成全部声音，没有音频文件，导出 `foley`。包括拿起、撕条、弹开、滑出、翻面等动作音和五档星级的揭晓音。静音设置存… |
| [`public/_v024/minigames/pass/home.js`](#f-bb7b01695a) | 177 | 35 | 首页卡片脚本（ES module），由 `app.js` 导入 `createHomeView` 并注入接口与跳转能力。负责黄历、签到与低保、图鉴进度、行情摘要（每 15 秒刷新… |
| [`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d) | 700 | 84 | 看盘图表模块（ES module），由 `market.js` 导入 `createChart` 和几个格式化函数。用一张 canvas 画分时或 K 线主图、均线或布林带、成交… |
| [`public/_v024/minigames/pass/market.js`](#f-010ff28e7d) | 914 | 162 | 模拟股市页面脚本（ES module），由 `app.js` 导入 `createMarketView` 并注入 `api`、提示和弹窗等能力。负责每 2 秒轮询行情、行情列表（… |
| [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) | 82 | 16 | 页面切换过渡 `glide`、导航滑块 `createTabGlide`，以及系统栏颜色 `setSystemBars`、`coverSystemBars`。 |
| [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) | 147 | 10 | 通行证背后的光晕和飘动的光点，以及亮相时的一闪；素面和稀有只有柔光，史诗、传说的特殊款式各有四种，6 星是传说那四种的红色版或掺白的彩虹色棱彩版。导出 `makeGlow`，检视… |
| [`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c) | 193 | 24 | 检视用的 3D 舞台：`Inspect` 在 `Stage` 上实现拖动旋转、翻面、缩放平移、对光和分享用的拍照，背景光来自 `pass-glow.js`。导出 `createI… |
| [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) | 632 | 41 | 通行证立体模型与公共 3D 工具：外形、正反印刷着色器（素面加每档品质四种特殊款式、按深度图分层的立体、光栅翻图、棱彩版随角度移动的彩光和磨损）、挂带、资源释放和画布舞台基类 `… |
| [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) | 144 | 27 | 通行证品质与磨损的纯数据和绘制，不依赖 three.js：品质的星星/颜色/序号、各品质的款式名和取款式的 `finishOf`、区分红色与棱彩 6 星的 `toneOf` 和 … |
| [`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91) | 162 | 23 | 「编辑资料」弹窗：在本机把图片裁成 256 像素的正方形再上传，并修改昵称。导出 `openProfileEditor`，由 `app.js` 在「我的」页调用；头像显示用 `a… |
| [`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7) | 442 | 78 | 开盒演出：撕一次封条后自动播放，单抽亮出一张，连抽一张张翻开，翻完或点跳过后在卡墙摊开全部结果；3D 部分按需加载 `unbox.js`，不可用时用平面版。只做展示。导出 `pl… |
| [`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b) | 109 | 16 | 分享通行证：把当前这张画成图片，再走系统分享、保存或复制文字。只由 `card-viewer.js` 使用。 |
| [`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84) | 82 | 17 | 展示页入口脚本：按地址参数 `u` 请求 `./api/public_showcase/<u>`，渲染展示卡片，支持复制链接，并调用 `card-viewer.js` 的 `op… |
| [`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd) | 775 | 83 | 3D 盒子：单盒撕易撕条、自动开盖出卡，整盒撕开后逐张发卡翻面，以及抽卡页的待机盒子（`Showcase`）；舞台基类和通行证模型来自 `pass-model.js`，背景光来自… |
| [`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c) | 155 | 22 | 在线更新脚本（ES module），由 `app.js` 导入 `createUpdater`。负责安卓安装包的下载入口与新版提示、旧页面的刷新提示，以及和安卓外壳（`windo… |

## 逐文件索引

### `public/_v024/minigames/pass/app.js` <a id="f-c21d574608"></a>

> 「缘缘庄通行证」抽卡小游戏的前端主脚本（ES module），由 `public/_v024/minigames/pass/index.html` 末尾的 `<script type="module" src="./app.js?v=…">` 加载，import `./card-viewer.js` 的 `openCardViewer`、`closeCardViewer` 与 `isCardViewerOpen`、`./home.js` 的 `createHomeView`、`./market.js` 的 `createMarketView`、`./farm.js` 的 `createFarmView`、`./box-art.js` 的 `coatOf`、`./draw-stage.js` 的 `createDrawStage`、`./reveal.js` 的 `playReveal` 与 `preloadReveal`、`./update.js` 的 `createUpdater`、`./copy.js` 的 `copyText`、`./motion.js` 的 `glide`、`createTabGlide` 与 `setSystemBars`、`./avatar.js` 的 `avatarElement`、`./profile-edit.js` 的 `openProfileEditor`，以及 `./pass-traits.js` 的星级、款式和磨损等级，自身没有导出。模块加载时把 DOM 节点缓存进 `refs`、建立全局状态 `S`，文件末尾调用 `boot()`：读取主题、生成设备 ID、绑定事件，再探测 `./api/session` 决定进入登录页还是游戏。它负责登录/注册/游客入口、首页（轮播、公告、活动，卡片部分交给 `home.js`）、「我的」页、签到与低保弹窗、抽卡（单抽/十连/百连）、仓库、图鉴与展示位、自动售卖和概率表弹窗、主题与全屏，以及安卓 APP 的返回键（`window.arkBack`）；所有后端交互经 `api()` 以 POST 发往 `./api/<action>`，卡池资料经 `loadCatalog()` 取自 `./api/catalog`。

- 类型 js · 2,320 行 · 91,140 字节 · blob `c6e728acda` · 解析：acorn (module) · 带 BOM · 索引单元 279
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`public/_v024/minigames/pass/home.js`](#f-bb7b01695a)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c)
- 引用：[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/farm.js`](#f-0a49d755a6)、[`public/_v024/minigames/pass/home.js`](#f-bb7b01695a)、[`public/_v024/minigames/pass/market.js`](#f-010ff28e7d)、[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)、[`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-61bbc73c2b"></a>L1 | `./card-viewer.js?v=20261228-63` | `closeCardViewer, isCardViewerOpen, openCardViewer, passSeed` | [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) |
| <a id="u-4d83089043"></a>L2 | `./market.js?v=20261228-63` | `createMarketView` | [`public/_v024/minigames/pass/market.js`](#f-010ff28e7d) |
| <a id="u-d231f48790"></a>L3 | `./farm.js?v=20261228-63` | `createFarmView` | [`public/_v024/minigames/pass/farm.js`](#f-0a49d755a6) |
| <a id="u-d2456deb50"></a>L4 | `./home.js?v=20261228-63` | `createHomeView` | [`public/_v024/minigames/pass/home.js`](#f-bb7b01695a) |
| <a id="u-9688435f64"></a>L5 | `./box-art.js?v=20261228-63` | `coatOf` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-d4536e68c3"></a>L6 | `./draw-stage.js?v=20261228-63` | `createDrawStage` | [`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558) |
| <a id="u-f05ffd528f"></a>L7 | `./reveal.js?v=20261228-63` | `playReveal, preloadReveal` | [`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7) |
| <a id="u-16b5ae270e"></a>L8 | `./update.js?v=20261228-63` | `createUpdater` | [`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c) |
| <a id="u-f0253017af"></a>L9 | `./avatar.js?v=20261228-63` | `avatarElement` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-569420080a"></a>L10 | `./profile-edit.js?v=20261228-63` | `openProfileEditor` | [`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91) |
| <a id="u-31cdb9f05f"></a>L11 | `./copy.js?v=20261228-63` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |
| <a id="u-498d170c4c"></a>L12 | `./motion.js?v=20261228-63` | `createTabGlide, glide, setSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-9c587376b7"></a>L13 | `./pass-traits.js?v=20261228-63` | `FINISHES, TIERS, TIER_NAME, finishOf, rankOf, tierClass, toneOf, wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0fc5244209"></a>L15 | 函数 | `$(selector, root = document)` | `querySelector` 的简写：返回 `root`（默认 `document`）下第一个匹配 `selector` 的元素，找不到为 `null`。主要用于构建 `refs` DOM 缓存。 | ← [`refs`](#u-7468fc1065) |
| <a id="u-8a71e81900"></a>L17–29 | const | `DEFAULT_AUTO_SELL` 键：`enabled` `tiers` `protect_serial_lte` `protect_heavy` `keep_last` | 自动售卖规则的前端默认配置，仅在 `S.state.auto_sell_cfg` 缺失或其中某档 `tiers[tier]` 缺失时被 `openAutoSellModal` 用来回填表单。`keep_wear_lt` 是 0–1 的归一化磨损阈值（界面乘 5 显示）：2 星 0、3 星和 4 星 0.9、5 星和 6 星 0.7 且5 星、6 星两档默认不勾选；另含 `protect_serial_lte: 10`、`protect_heavy: false`、`keep_last: false`，总开关 `enabled` 默认 `false`。 |  |
| <a id="u-9a4cb4eceb"></a>L31–74 | const | `GUIDE_SLIDES` | 引导首页轮播的 6 张静态幻灯片（农庄/赛事/股市/活动/公告/通行证），字段为 `badge`、`title`、`desc`、`cta`，另带 `detail`（点按钮后经 `openGuideInfo` 弹窗展示的说明）或 `action`（`'draw'`、`'market'`，直接 `setView` 到对应视图）。`renderGuideView` 把它渲染进 `#guideTrack` 和 `#guideDots`，点击在 `initEvents` 中按 `data-slide-index` 分发。内容写死在前端，不来自接口。 |  |
| <a id="u-3fecddeede"></a>L76–125 | const | `GUIDE_NOTICES` | 引导页「系统公告」的静态数据，字段 `kind`（公告/更新/活动，决定 `kind-*` 样式类）、`title`、`date`、`detail`。`renderGuideView` 渲染到 `#noticeList`，点击某行用 `openGuideInfo` 弹出详情，`openNoticeMore` 用它生成全量公告弹窗。 |  |
| <a id="u-03a492896e"></a>L127–147 | const | `GUIDE_EVENTS` | 引导页「活动」卡片的 3 条静态数据，字段 `badge`、`title`、`period`、`detail` 和可选的 `action`。第一条「每日签到与低保」的 `action` 为 `welfare`，点击打开 `openWelfare`；冬日签到和幸运轮盘仍写明入口筹备中，没有后端功能。`renderGuideView` 渲染到 `#eventList`，`openEventMore` 的「活动」弹窗也读它。 |  |
| <a id="u-ae9e2a53ee"></a>L149–156 | const | `SHOWCASE_CARD_IDS` | 抽卡页大图展示位的 6 个兜底干员 ID（`char_002_amiya`、`char_113_cqbw`、`char_400_weedy`、`char_010_chen`、`char_003_kalts`、`char_4247_oxi`）。`showcaseCards()` 先取当前精选期的卡，不足 6 张时按此列表补位（每个 ID 取 `stage` 最高的那张），仍不足再用图鉴中其余卡补齐。 |  |
| <a id="u-14f3f58d10"></a>L159 | const | `SUB_VIEWS` | 仓库和图鉴两个二级页：导航栏高亮「我的」，带返回按钮，`setView` 和 `handleBack` 据此判断返回到哪。 |  |
| <a id="u-7468fc1065"></a>L161–251 | const | `refs` 键：`boot` `entry` `game` `content` `authLoginTab` `authRegisterTab` `authForm` `authEmail` `authPassword` `authConfirmWrap` `authConfirm` `authError` … | 模块加载时一次性查询并缓存的 DOM 节点表，全文件的渲染和事件绑定都通过它访问页面元素。覆盖启动遮罩 `#boot`、登录区 `#entry`、`#auth*` 与登录页主题按钮 `#entryTheme`、顶栏余额、首页轮播/公告/活动、抽卡页（卡池标签 `#poolList`、标题与说明、待机盒子 `#drawBox`、本池卡面与点亮数、单抽/十连/百连按钮、概率/自动售卖/仓库入口、结果面板）、股市、农庄、仓库、图鉴和「我的」（`#meAvatar`、`#meName`、`#meStats`、`#bindButton`、`#themeToggle` 等）、抽卡确认框 `#drawConfirm*`、通用弹窗 `#modal*` 和 `#toast`。多数按 id 查找；`navLinks` 是导航栏全部 `.tab-link` 的数组，`content`、`guideCarousel`、`guideViewport` 按类名查找。 | → [`$`](#u-0fc5244209) |
| <a id="u-f055604db8"></a>L253–273 | const | `S` 键：`state` `catalog` `cardMap` `issueMap` `selectedSeries` `lastResults` `lastCost` `resultsOpen` `pendingDraw` `subReturnView` `busy` `view` … | 前端唯一的全局可变状态对象。`state` 是服务端下发的玩家状态快照（经 `applyServerState` 写入，`null` 表示未登录），`catalog`/`cardMap`/`issueMap` 是 `loadCatalog` 载入的卡池资料及其索引。其余为界面状态：`selectedSeries`（0 为混盒池）、`lastResults`/`lastCost`/`resultsOpen`（上次抽卡结果面板）、`pendingDraw`（待确认的 `{mode, count}`）、`busy`（请求进行中的锁）、`view`（`guide`/`draw`/`farm`/`market`/`me`/`inventory`/`collection`）、`subReturnView`（离开仓库或图鉴后回到的视图，默认 `me`）、`guideSlide`、`theme`（`dark`/`light`）、`authMode`（`login`/`register`）、`collectionIssue` 与 `collectionSelectBuilt`（图鉴来源筛选），以及 `serverClockOffset`（服务器与本地时钟差，秒）和 `rotationRefreshFor`（已触发过刷新的 `reset_at`）。 |  |
| <a id="u-2718157522"></a>L275 | let | `toastTimer` | `showToast` 自动隐藏定时器（3800ms）的句柄。再次弹提示时先 `clearTimeout` 它以重新计时，定时器触发后置回 `null`。 |  |
| <a id="u-fd7536fc72"></a>L276 | let | `drawStage` | 抽卡页待机盒子的控制器（`show` / `hide`），由 `boot()` 用 `createDrawStage(refs.drawBox)` 创建；`renderDrawShowcase` 让它显示当前卡池的盒子，`setView` 离开抽卡页和 `performDraw` 播开盒动画前让它停下。 |  |
| <a id="u-8dbd989f2f"></a>L277 | let | `themeWashTimer` | `animateThemeWash` 中主题切换扫光动画的定时器句柄：980ms 后移除 `#themeWash` 的 `active` 类；连续切换主题时先清掉旧定时器。 |  |
| <a id="u-ff7ae30397"></a>L278 | let | `fullscreenPending` | `toggleFullscreen` 的防重入标志：等待 `requestFullscreen`/`exitFullscreen` 的 Promise 期间为 `true`，此时再点全屏按钮直接忽略，在 `finally` 中复位为 `false`。 |  |
| <a id="u-3bcae638da"></a>L279 | let | `guideDrag` | 引导页轮播当前拖拽手势的状态，`null` 表示没有拖拽。在 `initEvents` 里 `refs.guideViewport`（`.guide-carousel-viewport`）的 `pointerdown` 处理器把它置为 `{id, startX, startY, dx, width, active}`，由 `pointermove`/`pointerup`/`pointercancel`/窗口 `blur` 处理器更新，并在 `endGuideDrag` 中清空；非空时 5500ms 的自动轮播会跳过本轮。 |  |
| <a id="u-515f46173c"></a>L280 | let | `guideAutoHoldUntil` | 轮播自动翻页的暂停截止时间（`Date.now()` 毫秒时间戳，初始 0）。用户完成一次有效拖拽后被设为当前时间加 6500ms，自动轮播的 `setInterval` 回调在此之前不翻页。 |  |
| <a id="u-f8932243c2"></a>L282 | let | `marketView` | 股市页面控制器，`boot()` 里由 `createMarketView` 创建，`setView`、`showEntry`、`applyTheme` 等通过它启停、重置或重画。 |  |
| <a id="u-96f4372dc1"></a>L283 | let | `homeView` | 首页卡片控制器，`boot` 里用 `createHomeView` 创建。 |  |
| <a id="u-0c704568a9"></a>L284 | let | `farmView` | 农庄页面控制器，由 `boot` 用 `createFarmView` 创建。 |  |
| <a id="u-89f4f4e2b8"></a>L285 | let | `updater` | 在线更新控制器，`boot` 里用 `createUpdater` 创建。 |  |
| <a id="u-2415ba171c"></a>L286 | let | `moveTab` | 底部导航的滑块控制函数，`boot` 里由 `createTabGlide` 创建，`setView` 每次切换时把当前页的按钮传给它。 |  |
| <a id="u-f9bf37d13e"></a>L288–292 | 函数 | `esc(value)` | HTML 转义工具：把值转成字符串（`null`/`undefined` 变空串）并转义 `&`、`<`、`>`、`"`、`'` 五个字符。拼进 `innerHTML` 模板的文本和属性值（卡名、公告、`cardFaceHtml` 的图片地址等）大多先经过它，但并非全部：`renderDrawShowcase` 里由 `card.id`、`card.stage` 拼出的展示图地址及其 `onerror` 兜底地址，以及期号 `issue.number`、下标等数值是不转义直接插入的。 | ← [`cardFaceHtml`](#u-572a529176) [`renderPoolBar`](#u-a0c4c0dd9b) [`renderDrawShowcase`](#u-a7cecee580) [`passTile`](#u-2e96995f24) [`renderInventoryView`](#u-df8e27ef2b) [`renderCodexShowcase`](#u-a9259abc26) …+8 |
| <a id="u-054a53be5d"></a>L289–291 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | `esc` 里 `replace` 的替换回调：用对象字面量查表，把匹配到的单个字符 `ch` 换成对应实体（`&amp;`、`&lt;`、`&gt;`、`&quot;`、`&#39;`）。 |  |
| <a id="u-32606e0b13"></a>L294–300 | 函数 | `applyServerState(next)` | 把服务端返回的玩家状态写入 `S.state`（空值写成 `null`），并在 `next.server_time`（Unix 秒）为正有限数时更新 `S.serverClockOffset = server_time - Date.now() / 1000`，供轮换倒计时校正本地时钟。`loadSession`、`refreshState`、`performDraw`、保存自动售卖规则、绑定账号、`maybeReloadAfterError` 等每次拿到新状态后都调用它；它本身不触发渲染。 | ← [`loadSession`](#u-723c146576) [`submitAuth`](#u-01bcbb867f) [`refreshState`](#u-f36f7f6781) [`performDraw`](#u-ef948df574) [`openAutoSellModal`](#u-f5ecec3a03) [`openBindModal`](#u-841fffe31e) …+1 |
| <a id="u-8424afb996"></a>L302–307 | 函数 | `nextDailyResetFallback()` | 状态里没有有效 `reset_at` 时的兜底：用本地时钟按 UTC+8 计算下一个每日 04:00 的卡池轮换时刻，返回 Unix 秒。只被 `updateRotationCountdown` 调用。 | ← [`updateRotationCountdown`](#u-4434e4905f) |
| <a id="u-4434e4905f"></a>L309–328 | 函数 | `updateRotationCountdown()` | 把 `#drawPoolNote`（`refs.drawPoolNote`）更新为距卡池轮换的剩余时间 `HH:MM:SS`，未登录时清空文本。目标时刻取 `S.state.reset_at`，无效则用 `nextDailyResetFallback()`，当前时间用 `S.serverClockOffset` 校正；倒计时归零且 `reset_at` 有效时调用一次 `refreshState()` 拉取新状态，并用 `S.rotationRefreshFor` 防止对同一 `reset_at` 重复刷新。由 `initEvents` 里每 1000ms 的 `setInterval` 以及 `renderPoolBar`、`renderDrawView` 调用。 | → [`nextDailyResetFallback`](#u-8424afb996) [`refreshState`](#u-f36f7f6781)<br>← [`renderPoolBar`](#u-a0c4c0dd9b) |
| <a id="u-cbd708b96e"></a>L326 | 回调 | ↳ `refreshState().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-d142bc2398"></a>L330–332 | 函数 | `pad(value, width)` | 把 `value` 转成字符串后在左侧补 `0` 到 `width` 位。用于显示钢印编号（4 位，如 `#0001`）和图鉴里的源文件编号（2 位）。 | ← [`passTile`](#u-2e96995f24) [`buildCollectionSelect`](#u-94f9affa74) [`renderCodexShowcase`](#u-a9259abc26) [`showcaseOptionMarkup`](#u-3437287834) [`renderCollectionView`](#u-12a566fc92) [`performDraw`](#u-ef948df574) …+1 |
| <a id="u-286854ac52"></a>L334–349 | 函数 | `requestId()` | 生成写操作用的幂等 `request_id`：优先 `crypto.randomUUID()`，不可用或抛错时取 16 个随机字节拼成 32 位十六进制串（没有 `getRandomValues` 则退回 `Math.random`）。目前随 `api('draw', …)` 和 `api('set_auto_sell', …)` 的请求体发送。 | ← [`performDraw`](#u-ef948df574) [`openAutoSellModal`](#u-f5ecec3a03) |
| <a id="u-3ef421e911"></a>L348 | 回调 | ↳ `[...bytes].map(fn) callback(b)` | （内联小回调） |  |
| <a id="u-d6b53f7600"></a>L351 | const | `DEVICE_STORAGE_KEY` | 设备 ID 在 `localStorage` 中的键名 `ark-device-id`，由 `ensureDeviceId` 读写。 |  |
| <a id="u-2551c44c0b"></a>L352 | const | `DEVICE_COOKIE_NAME` | 设备 ID 的第一方 Cookie 名 `ark_device_id`，在 `localStorage` 不可用或被清空时作为备份来源，由 `ensureDeviceId` 读写。 |  |
| <a id="u-9d02b38004"></a>L353 | let | `deviceIdCache` | 设备 ID 的模块内存缓存，初始为空串。`ensureDeviceId` 首次算出后写入，之后直接返回它，避免每次请求都读 storage 和 cookie。 |  |
| <a id="u-9c5813bffe"></a>L355–363 | 函数 | `randomHex(bytes = 32)` | 生成 `bytes` 个随机字节（默认 32）并返回小写十六进制串（默认 64 个字符）；优先 `crypto.getRandomValues`，否则退回 `Math.random`。仅被 `ensureDeviceId` 用来新建设备 ID。 | ← [`ensureDeviceId`](#u-8b7b84cd82) |
| <a id="u-cf65d110fe"></a>L362 | 回调 | ↳ `[...data].map(fn) callback(b)` | （内联小回调） |  |
| <a id="u-bde9d91a57"></a>L365–376 | 函数 | `readCookieValue(name)` | 从 `document.cookie` 中解析名为 `name` 的 Cookie，返回 `decodeURIComponent` 后的值；找不到或读取、解码抛错时返回空串。仅被 `ensureDeviceId` 用来读取 `ark_device_id`。 | ← [`ensureDeviceId`](#u-8b7b84cd82) |
| <a id="u-8b7b84cd82"></a>L378–396 | 函数 | `ensureDeviceId()` | 返回本浏览器的设备 ID（32–128 位小写十六进制）：依次取 `localStorage['ark-device-id']`、Cookie `ark_device_id` 中格式合法的值，都没有则用 `randomHex(32)` 新建。副作用是把结果同步回 `localStorage` 和 Cookie（`Path=/; Max-Age=31536000; SameSite=Lax`，https 下加 `Secure`）并缓存到 `deviceIdCache`，storage/cookie 异常一律忽略。`boot()` 启动时调用一次，`api()` 每次请求用它填 `X-RI-Device` 头；后端 `app/auth.js` 的 `requestDeviceHash` 以同一正则校验后取 SHA-256，用于识别设备（例如游客存档仅限原设备）。 | → [`readCookieValue`](#u-bde9d91a57) [`valid`](#u-627e76fd63) [`randomHex`](#u-9c5813bffe)<br>← [`api`](#u-ae78fde3ef) [`boot`](#u-f4d63666b2) |
| <a id="u-627e76fd63"></a>L383 | 函数 | ↳ `valid(value)` | `ensureDeviceId` 内的局部校验函数：判断字符串是否匹配 `/^[0-9a-f]{32,128}$/`，用来筛掉 `localStorage` 和 Cookie 里格式不合法的旧设备 ID。 | ← [`ensureDeviceId`](#u-8b7b84cd82) |
| <a id="u-75521c433c"></a>L398–406 | 函数 | `showToast(message, tone = '')` | 在 `#toast` 显示一条提示：写入 `message`，把 `className` 重置为 `toast` 加可选的 `tone`（代码中用到 `success`、`error` 或留空），这一步同时去掉了 `hidden`；并重置 2600ms 后自动隐藏的定时器 `toastTimer`。全局性的成功/失败提示（余额不足、规则已保存、全屏降级、启动时连不上服务器、`handleApiError` 的通用报错等）走它。 | ← [`onSaved`](#u-e5be0d1415) [`openShowcasePicker`](#u-0984ef0dcc) [`saveShowcase`](#u-8de2899d7a) [`copyShowcaseLink`](#u-e03dabd05e) [`render`](#u-ef892d04df) [`openRecoverModal`](#u-dc90e4c709) …+11 |
| <a id="u-5de779b3e1"></a>L402–405 | 回调 | ↳ `setTimeout(fn) callback()` | `showToast` 的定时回调：2600ms 后给 `#toast` 加上 `hidden` 类，并把 `toastTimer` 置回 `null`。 |  |
| <a id="u-ae78fde3ef"></a>L408–441 | 函数 | `async api(path, body = {})` | 统一的后端调用封装：以 POST、JSON 请求体、`credentials: 'same-origin'` 请求 `./api/${path}`，附带 `X-RI-Device`（`ensureDeviceId()`）和已登录时的 `X-RI-Player`（`S.state.player`；后端 `checkPlayerHeader` 发现与会话不符会返回 412）。成功时返回解析后的 JSON（空响应为 `{}`）；单次请求最多等 25 秒，网络异常或超时抛 `Error('网络连接失败，请稍后再试。')` 且 `error.status = 0`；非 2xx 抛带 `error.status` 的 `Error`，消息取响应体的 `error` 字段或「请求失败（状态码）」，响应体不是合法 JSON 时消息为「服务器返回了异常数据。」。`session`、`state`、`draw`、`set_auto_sell`、`register` 等所有动作都经它发出。 | → [`ensureDeviceId`](#u-8b7b84cd82)<br>← [`saveShowcase`](#u-8de2899d7a) [`openWelfare`](#u-adfe1a8988) [`render`](#u-ef892d04df) [`loadSession`](#u-723c146576) [`openRecoverModal`](#u-dc90e4c709) [`submitAuth`](#u-01bcbb867f) …+9 |
| <a id="u-c0ce6b96d2"></a>L443–455 | 函数 | `async loadCatalog()` | 以 GET（`credentials: 'same-origin'`、`cache: 'no-store'`）拉取 `./api/catalog`，把结果存入 `S.catalog`，并建立 `S.cardMap`（`card.key` → 卡）和 `S.issueMap`（`Number(issue.number)` → 期）两个索引。网络失败或非 2xx 抛 `Error('卡池资料加载失败。')`；仅在 `loadSession` 中 `S.catalog` 为空时调用一次。 | ← [`loadSession`](#u-723c146576) |
| <a id="u-26202c6adc"></a>L453 | 回调 | ↳ `(payload.cards \|\| []).map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-ff12cfde3d"></a>L454 | 回调 | ↳ `(payload.issues \|\| []).map(fn) callback(issue)` | （内联小回调） |  |
| <a id="u-953a0dd033"></a>L457–460 | 函数 | `costFor(series = S.selectedSeries)` | 返回指定卡池的单抽价格（缘元）：`series === 0`（混盒池）取 `S.state.costs.mixed`，缺省 10；其它期取 `S.state.costs.series`，缺省 25；`series` 默认 `S.selectedSeries`。`renderActions`、`openDrawConfirm`、`openOddsModal` 用它计算按钮文案、总价和余额校验。 | ← [`renderActions`](#u-5b40d49e3b) [`openOddsModal`](#u-99dca6047c) [`openDrawConfirm`](#u-0624015be4) |
| <a id="u-dad14befc5"></a>L462–467 | 函数 | `mixedLeft()` | 返回混盒池剩余可抽次数：`S.state.mixed_max_draws - S.state.mixed_draws`（不小于 0）；`mixed_max_draws` 为 0 或缺失表示不限次，返回 `Infinity`；未登录返回 0。`renderActions` 据此禁用单抽/十连/百连按钮，`openDrawConfirm` 据此拦截次数不足的抽卡。 | ← [`renderActions`](#u-5b40d49e3b) [`openDrawConfirm`](#u-0624015be4) |
| <a id="u-e35b29381c"></a>L469–471 | 函数 | `poolName(series = S.selectedSeries)` | 卡池显示名：`series` 为 0 返回「混盒池」，否则返回「第 N 期」；默认取 `S.selectedSeries`。用于 `poolInfo`（进而是抽卡页标题 `#drawTitle` 和开盒界面标题）、卡池按钮的 `aria-label`、确认框 `#drawConfirmPool` 和概率表弹窗。 | ← [`poolInfo`](#u-64030ecb99) [`renderPoolBar`](#u-a0c4c0dd9b) [`openOddsModal`](#u-99dca6047c) [`openDrawConfirm`](#u-0624015be4) |
| <a id="u-64030ecb99"></a>L474–487 | 函数 | `poolInfo(series = S.selectedSeries)` | 汇总一个卡池的资料，给盒面和开盒动画用：`name`、`number`（0 为混盒池）、`tint`（该期 `issueMap` 里的期色，混盒池为空串）、`issues`（总期数）、`cards`（本池款数）、`operators`（本期干员名及其款数 `editions`，混盒池为空数组）。默认取 `S.selectedSeries`；由 `renderPoolBar`、`renderDrawShowcase`、`performDraw` 调用。 | → [`getPoolCards`](#u-2e8e6d49e1) [`poolName`](#u-e35b29381c)<br>← [`renderPoolBar`](#u-a0c4c0dd9b) [`renderDrawShowcase`](#u-a7cecee580) [`performDraw`](#u-ef948df574) |
| <a id="u-ffb19c9c9d"></a>L485 | 回调 | ↳ `[...editions].map(fn) callback([name, count])` | （内联小回调） |  |
| <a id="u-ac3fe8e3c3"></a>L489–491 | 函数 | `cardFaceSrc(card)` | 返回卡面（通行证正面）图片地址：优先用 `card.face`，没有则用缩略图 `card.thumb`；`card` 为空返回空串。供 `cardFaceHtml` 使用，`performDraw` 也用它给开盒动画传大图。 | ← [`cardFaceHtml`](#u-572a529176) [`performDraw`](#u-ef948df574) |
| <a id="u-1748712553"></a>L493–495 | 函数 | `cardImageFallback(card)` | 图片加载失败时的兜底地址 `./media/cards/${card.id}.jpg`（不区分 `stage`），`card` 为空返回空串。被 `cardFaceHtml` 写进 `<img>` 的 `onerror`，`performDraw` 也把它作为备用图传给开盒动画。 | ← [`cardFaceHtml`](#u-572a529176) [`performDraw`](#u-ef948df574) |
| <a id="u-572a529176"></a>L497–500 | 函数 | `cardFaceHtml(card, lazy = true)` | 生成卡面图的 `<img>` HTML 字符串：`src` 取 `cardFaceSrc`，加载失败换 `cardImageFallback`，`lazy` 决定是否懒加载，`alt` 用 `displayName` 的中文名；`card` 为空返回空串。用于小卡片 `passTile`、图鉴的 `.dex-face`、展示位面板的 `.showcase-card` 和自定义展示选择列表 `.showcase-option-art`。 | → [`esc`](#u-f9bf37d13e) [`cardFaceSrc`](#u-ac3fe8e3c3) [`displayName`](#u-bc7d98d07a) [`cardImageFallback`](#u-1748712553)<br>← [`recentCards`](#u-7eafef08b8) [`renderDrawShowcase`](#u-a7cecee580) [`passTile`](#u-2e96995f24) [`renderCodexShowcase`](#u-a9259abc26) [`showcaseOptionMarkup`](#u-3437287834) [`renderCollectionView`](#u-12a566fc92) |
| <a id="u-14fed82ce2"></a>L502–506 | 函数 | `wearParts(wearFloat)` | 把服务端 0–1 的 `wear_float` 换算成界面用的 0–5 磨损值：先夹到 [0, 1]，乘 5 后再夹到 [0.000001, 5]。返回 `{ raw, percent, rawNumber }`：`raw` 是 6 位小数的字符串，`percent` 是占满磨损 5 的百分比（两位小数加 `%`），`rawNumber` 是数值；`performDraw`、`renderCodexShowcase`、`showcaseOptionMarkup` 使用。 | ← [`renderCodexShowcase`](#u-a9259abc26) [`showcaseOptionMarkup`](#u-3437287834) [`performDraw`](#u-ef948df574) |
| <a id="u-bc7d98d07a"></a>L509–511 | 函数 | `displayName(card, fallback = '')` | 取卡片显示名：干员的中文名 `card.name`，没有或 `card` 为空时返回 `fallback`（调用方通常传卡的 `key` 或干员 ID）。抽卡结果、仓库、图鉴、展示位和首页的名称文案都用它；英文名 `card.title` 只印在卡面和卡背上。 | ← [`cardFaceHtml`](#u-572a529176) [`recentCards`](#u-7eafef08b8) [`passTile`](#u-2e96995f24) [`renderCodexShowcase`](#u-a9259abc26) [`showcaseOptionMarkup`](#u-3437287834) [`renderCollectionView`](#u-12a566fc92) …+1 |
| <a id="u-953e898f31"></a>L513–515 | 函数 | `ownedInstances()` | 返回 `S.state.instances`（玩家当前持有的通行证实例数组）；`S.state` 为空或该字段不是数组时返回 `[]`。是 `bestInstanceFor`、`latestShowcaseSlot`、`openShowcasePicker`、`openInventoryViewer` 取仓库数据的统一入口。 | ← [`bestInstanceFor`](#u-9af495c580) [`latestShowcaseSlot`](#u-add5cb8478) [`openInventoryViewer`](#u-11d7d8b746) [`renderMeView`](#u-f80637a13e) [`recentCards`](#u-7eafef08b8) [`openShowcasePicker`](#u-0984ef0dcc) |
| <a id="u-9af495c580"></a>L517–532 | 函数 | `bestInstanceFor(cards = null)` | 在持有实例中挑出「成色最好」的一张：可选入参 `cards`（卡片 key 的数组）用来限定范围，按 `wear_float` 升序 → 星级（`rankOf`）降序 → `instance_id` 降序排序后取第一项，没有匹配实例返回 `null`。`selectedShowcase` 用它做默认展示，`openCodexFormViewer` 传 `[card.key]` 找该形态的最佳持有实例。 | → [`ownedInstances`](#u-953e898f31) [`rankOf`](#u-51b91523a2)<br>← [`selectedShowcase`](#u-3df4f408e8) [`openCodexFormViewer`](#u-f08d624829) |
| <a id="u-f602264b62"></a>L519 | 回调 | ↳ `ownedInstances().filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-9b76a2ad2d"></a>L521–531 | 回调 | ↳ `[...items].sort(fn) callback(a, b)` | `bestInstanceFor` 的比较器：先比 `wear_float`（磨损小者在前），相同再用 `S.cardMap` 查卡片稀有度按 `rankOf` 高者在前（查不到按最低档算），最后 `instance_id` 大（较新获得）者在前。 |  |
| <a id="u-add5cb8478"></a>L534–540 | 函数 | `latestShowcaseSlot()` | 读取 `S.state.showcase.instance_id`（玩家自定义的公开展示实例），在 `ownedInstances()` 中找到对应实例并返回。未设置、不是有限数、或该实例已不在仓库（例如被售出）时返回 `null`，调用方据此回退到自动展示。 | → [`ownedInstances`](#u-953e898f31)<br>← [`selectedShowcase`](#u-3df4f408e8) |
| <a id="u-12066dcbee"></a>L539 | 回调 | ↳ `ownedInstances().find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-24476dec06"></a>L542–545 | 函数 | `openItemViewer(card, item, context = {})` | 对 `card-viewer.js` 导出的 `openCardViewer` 的薄封装：`card` 为空直接返回，否则以 `{ card, item, context, onClose }` 打开 3D 通行证查看器，`onClose` 仅在 `context.onClose` 是函数时传入。被展示位、图鉴形态、抽卡结果、仓库几处查看入口共用。 | → [`openCardViewer`](#u-948ae8fe66)<br>← [`openInventoryViewer`](#u-11d7d8b746) [`openShowcaseViewer`](#u-8572684be4) [`openCodexFormViewer`](#u-f08d624829) [`openResultViewer`](#u-ddcef24c5d) |
| <a id="u-11d7d8b746"></a>L547–552 | 函数 | `openInventoryViewer(instanceId)` | `initEvents` 内的局部函数：在 `ownedInstances()`（即 `S.state.instances`）中按 `instance_id` 数值相等查找持有实例，再用 `item.key` 从 `S.cardMap` 取卡牌，调用 `openItemViewer(card, item, { owned: true, boxLabel: '仓库持有' })`；实例或卡牌找不到则不动作。 | → [`ownedInstances`](#u-953e898f31) [`openItemViewer`](#u-24476dec06)<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-c9bb514e80"></a>L548 | 回调 | ↳ `ownedInstances().find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-ccf3c55f93"></a>L554–557 | 函数 | `stageLabel(card)` | 把卡片形态转成文案：`card.stage === 2` 返回 `'阶段二'`，否则 `'阶段一'`，`card` 为空返回空串。 |  |
| <a id="u-ef8234987a"></a>L559–562 | 函数 | `rarityBadge(rarity)` | 生成星级徽章 HTML `<span class="badge rarity {key}">`，文字取自 `TIER_NAME`（2–6 颗星）；传入值不在 `TIERS` 中时降级为 `common`。概率表 `openOddsModal` 用它。 | ← [`openOddsModal`](#u-99dca6047c) |
| <a id="u-12e66a6541"></a>L564–574 | 函数 | `absoluteOdds(series)` | 返回指定卡池四档稀有度（顺序同 `TIERS`）的归一化概率数组（和为 1）。优先取服务端下发的 `S.state.base_odds.mixed`（`series === 0`）或 `.series` 的 4 元权重，缺失时用内置默认 `[73.3, 21, 4.5, 1.2]`（混盒池）/ `[70, 27, 2.75, 0.25]`（期数池）；非数或非正权重按 0 处理，总和不大于 0 时返回硬编码小数。仅被 `openOddsModal` 使用。 | ← [`poolOdds`](#u-149f2cc617) |
| <a id="u-bef1da007e"></a>L570 | 回调 | ↳ `source.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-c475ef15f7"></a>L571 | 回调 | ↳ `cleaned.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-3e3b0c7ba5"></a>L573 | 回调 | ↳ `cleaned.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-149f2cc617"></a>L577–581 | 函数 | `poolOdds(series, cards)` | 一个卡池五档的概率：在 `absoluteOdds` 的四档后面加上 6 星，6 星从 2 星里扣，数值取目录的 `ultimate_odds`；卡池里没有 6 星卡时为 0。和服务端 `buildPool` 的规则一致，给概率表用。 | → [`absoluteOdds`](#u-12e66a6541)<br>← [`openOddsModal`](#u-99dca6047c) |
| <a id="u-151105671a"></a>L579 | 回调 | ↳ `cards.some(fn) callback(card)` | （内联小回调） |  |
| <a id="u-2e8e6d49e1"></a>L583–589 | 函数 | `getPoolCards(series)` | 返回某卡池包含的卡片对象数组：`series === 0`（混盒池）返回 `S.catalog.cards` 全量，否则从 `S.issueMap` 取该期的 `issue.cards`（key 列表）经 `S.cardMap` 解析并滤掉查不到的项；目录未加载或期号不存在返回 `[]`。被 `showcaseCards`、`renderCollectionView`、`openOddsModal` 使用。 | ← [`poolInfo`](#u-64030ecb99) [`showcaseCards`](#u-980ec31b43) [`renderDrawShowcase`](#u-a7cecee580) [`renderCollectionView`](#u-12a566fc92) [`openOddsModal`](#u-99dca6047c) |
| <a id="u-863340633e"></a>L588 | 回调 | ↳ `(issue.cards \|\| []).map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-ea6d6153a1"></a>L591–595 | 函数 | `formatPercent(value)` | 把 0~1 的概率格式化为百分比字符串：不小于 1% 时保留 2 位小数，小于 1% 时保留 4 位小数。概率表里用来显示品质概率和单款概率。 | ← [`openOddsModal`](#u-99dca6047c) |
| <a id="u-01f0f9d6c4"></a>L598–605 | 函数 | `chosenTheme()` | 玩家自己选过的主题：读 `localStorage` 的 `ark-theme`，只认 `light` 和 `dark`，没选过或读取抛错返回 `null`。 | ← [`readStoredTheme`](#u-ba82adff8e) [`initEvents`](#u-b0bca151d1) |
| <a id="u-5a133f456d"></a>L607 | const | `systemDark` | 系统深色模式的媒体查询，没选过主题时用它，系统切换时也监听它。 |  |
| <a id="u-ba82adff8e"></a>L608–611 | 函数 | `readStoredTheme()` | 启动时该用的主题：玩家选过（`chosenTheme`）就用选的，否则跟随系统；安卓 APP 里的网页读不到系统明暗，改问外壳的 `ArkApp.isNight`。 | → [`chosenTheme`](#u-01f0f9d6c4)<br>← [`initEvents`](#u-b0bca151d1) [`boot`](#u-f4d63666b2) |
| <a id="u-29c9c9725a"></a>L613–624 | 函数 | `applyTheme(theme, persist = true)` | 应用主题：把 `S.theme` 规整为 `light`/`dark`，切换 `document.body` 的 `theme-dark` / `theme-light` 类，同步 `#themeToggle` 的 `aria-checked`（深色为 `true`），并用 `setSystemBars` 同步系统栏颜色。股市视图已创建时调 `marketView.redraw()` 让 K 线换色。`persist` 为真（默认）时写入 `localStorage` 的 `ark-theme`，写失败被忽略；`showGame` 以 `persist=false` 调用。 | → [`setSystemBars`](#u-ec9fb715c5)<br>← [`toggleTheme`](#u-4749f7b6b8) [`showGame`](#u-7645e3c7f0) [`initEvents`](#u-b0bca151d1) [`boot`](#u-f4d63666b2) |
| <a id="u-c73ea4d09e"></a>L626–637 | 函数 | `animateThemeWash(targetTheme)` | 主题切换时的全屏过渡遮罩动画：给 `#themeWash` 设置目标主题对应的 135° 渐变背景，移除再加回 `active` 类（中间读 `offsetWidth` 强制重排以重启 CSS 动画），并用模块级 `themeWashTimer` 在 980ms 后移除 `active`。`refs.themeWash` 不存在时直接返回。 | ← [`toggleTheme`](#u-4749f7b6b8) |
| <a id="u-c3a59f0e19"></a>L636 | 回调 | ↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-4749f7b6b8"></a>L639–643 | 函数 | `toggleTheme()` | `#themeToggle` 的点击处理函数：把 `S.theme` 在 `dark` 与 `light` 之间取反，先 `animateThemeWash(next)` 播过渡动画，再 `applyTheme(next)`（会持久化到 `ark-theme`）。 | → [`animateThemeWash`](#u-c73ea4d09e) [`applyTheme`](#u-29c9c9725a) |
| <a id="u-181ac0b9dc"></a>L645–652 | 函数 | `formatCompactAmount(value)` | 余额的紧凑显示：绝对值不小于 1 亿显示为 `x亿`，不小于 1 万显示为 `x万`（最多 2 位小数并去掉尾零），其余用 `Math.trunc` 截断成整数字符串；非有限数返回 `'0'`。`renderHeader` 用它写顶栏的 `#balance`。 | → [`trim`](#u-7402643631)<br>← [`renderHeader`](#u-e89c24d99a) [`renderMeView`](#u-f80637a13e) |
| <a id="u-7402643631"></a>L648 | 函数 | ↳ `trim(n)` | `formatCompactAmount` 的内部小工具：`n.toFixed(2)` 后用正则 `/\.?0+$/` 去掉末尾的零及多余的小数点（如 `1.50` → `1.5`，`10.00` → `10`）。 | ← [`formatCompactAmount`](#u-181ac0b9dc) |
| <a id="u-dc73250c4b"></a>L654–657 | 函数 | `formatExactAmount(value)` | 余额的精确显示：有限数则 `Math.trunc` 后转字符串，否则返回 `'0'`。`renderHeader` 用它写余额浮层里的 `#balanceExact`。 | ← [`renderHeader`](#u-e89c24d99a) |
| <a id="u-a01b5fabcd"></a>L659–667 | 函数 | `toggleBalancePopover(forceOpen)` | 打开或关闭余额详情浮层 `#balancePopover`：`forceOpen` 为布尔值时按其值，否则按浮层当前是否带 `hidden` 类取反；同时切换 `#balanceButton` 的 `open` 类和 `aria-expanded`。`#balanceButton` 的点击监听不带参数调用它。 | ← [`closeBalancePopover`](#u-6ed197b1e1) [`initEvents`](#u-b0bca151d1) |
| <a id="u-6ed197b1e1"></a>L669–671 | 函数 | `closeBalancePopover()` | 等价于 `toggleBalancePopover(false)`。在点击 `#balanceWrap` 之外、按 Esc、`showGame`、`showEntry`、`openDrawConfirm` 时被调用以收起余额浮层。 | → [`toggleBalancePopover`](#u-a01b5fabcd)<br>← [`showGame`](#u-7645e3c7f0) [`showEntry`](#u-bbbb1bc7ff) [`openDrawConfirm`](#u-0624015be4) [`initEvents`](#u-b0bca151d1) [`closeTopLayer`](#u-7ab0cf19a9) |
| <a id="u-e89c24d99a"></a>L673–684 | 函数 | `renderHeader()` | 用 `S.state` 刷新余额和「我的」页的账户信息：`#balance`（紧凑）与 `#balanceExact`（精确）余额，`#meName` 显示名，`#meAvatar` 头像，`#playerLine` 写玩家编号和绑定状态。已注册时隐藏 `#bindButton` 和 `#deleteGuestButton`。`S.state` 为空时不做事；各处状态更新后都会调用。 | → [`formatCompactAmount`](#u-181ac0b9dc) [`formatExactAmount`](#u-dc73250c4b) [`ownerLabel`](#u-5ca833e84b) [`avatarElement`](#u-03d8ab0c66) [`avatarGlyph`](#u-938e5b4b81)<br>← [`onSaved`](#u-e5be0d1415) [`setBalance`](#u-20deb7ce04) [`render`](#u-ef892d04df) [`showGame`](#u-7645e3c7f0) [`refreshState`](#u-f36f7f6781) [`performDraw`](#u-ef948df574) …+3 |
| <a id="u-5ca833e84b"></a>L687–690 | 函数 | `ownerLabel()` | 自己对外显示的名字：昵称，没有则是 `PASS-` 加编号末 4 位，与服务器的 `ownerLabel` 一致。 | ← [`renderHeader`](#u-e89c24d99a) [`renderCodexShowcase`](#u-a9259abc26) |
| <a id="u-938e5b4b81"></a>L691 | 函数 | `avatarGlyph()` | 没上传头像时显示的字：昵称的第一个字，没有昵称用「缘」。 | ← [`renderHeader`](#u-e89c24d99a) [`openProfileModal`](#u-29748deb93) |
| <a id="u-29748deb93"></a>L693–704 | 函数 | `openProfileModal()` | 打开「编辑资料」弹窗（`openProfileEditor`），由「我的」页的头像一行触发；没有存档时不做事。 | → [`openProfileEditor`](#u-1b1f7e4b0e) [`avatarGlyph`](#u-938e5b4b81)<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-e5be0d1415"></a>L697–702 | 函数 | ↳ `onSaved(profile)` | 资料保存成功后把新资料写回 `S.state.profile`，重绘头部和当前视图并提示。 | → [`renderHeader`](#u-e89c24d99a) [`renderActiveView`](#u-6d15a21ec7) [`showToast`](#u-75521c433c) |
| <a id="u-20deb7ce04"></a>L706–710 | 函数 | `setBalance(balance)` | 只更新余额的入口：写入 `S.state.balance` 并重绘头部；股市和首页卡片在余额变化时调用，未登录时忽略。 | → [`renderHeader`](#u-e89c24d99a) |
| <a id="u-9592da7cee"></a>L712–717 | 函数 | `codexProgress()` | 返回图鉴进度 `{ unlocked, total }`：已点亮款数和总款数，资料没加载时总数按 1062 算。首页和「我的」共用。 | ← [`renderMeView`](#u-f80637a13e) |
| <a id="u-f80637a13e"></a>L719–731 | 函数 | `renderMeView()` | 渲染「我的」页的数字：缘元、累计抽取、图鉴进度百分比，以及仓库张数、图鉴点亮数和自动售卖开关状态。未登录时不渲染；账号信息由 `renderHeader` 负责。 | → [`codexProgress`](#u-9592da7cee) [`formatCompactAmount`](#u-181ac0b9dc) [`ownedInstances`](#u-953e898f31)<br>← [`render`](#u-ef892d04df) [`renderActiveView`](#u-6d15a21ec7) |
| <a id="u-221735a3a2"></a>L727 | 回调 | ↳ `[ ['缘元', formatCompactAmount(S.state.balance)], ['累计抽取', Nu…([label, value])` | （内联小回调） |  |
| <a id="u-7eafef08b8"></a>L734–742 | 函数 | `recentCards(limit)` | 取仓库里最近得到的若干张通行证（按 `instance_id` 倒序），返回编号、名称、品质类名 `tier`（`tierClass`）和卡面 HTML，供首页「最近抽到」使用。 | → [`ownedInstances`](#u-953e898f31) [`displayName`](#u-bc7d98d07a) [`tierClass`](#u-4ea3ec30db) [`cardFaceHtml`](#u-572a529176) |
| <a id="u-754ff67b1c"></a>L736 | 回调 | ↳ `[...ownedInstances()] .sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-397d0271b3"></a>L738–741 | 回调 | ↳ `[...ownedInstances()] .sort((a, b) => Number(b.instance_id …(item)` | 把一件藏品转成首页卡片数据：编号、名称、品质类名（品质优先用藏品自身的，棱彩版另加 `prism`）和卡面 HTML。 |  |
| <a id="u-a0c4c0dd9b"></a>L744–756 | 函数 | `renderPoolBar()` | 渲染卡池切换按钮到 `#poolList`：固定的混盒池（`data-series="0"`，文字 `MIX`，带 `mix` 类）加 `S.state.featured` 中每期一个 `button.draw-pool`（文字 `#N`，底色 `--coat` 取自 `coatOf`），当前 `S.selectedSeries` 的按钮带 `aria-selected="true"` 并滚动到可见处。若已选的期号不再出现在 `featured`（每日轮换后）则先把 `S.selectedSeries` 重置为 0；末尾调用 `updateRotationCountdown()`。 | → [`esc`](#u-f9bf37d13e) [`coatOf`](#u-d8d126a0b1) [`poolInfo`](#u-64030ecb99) [`poolName`](#u-e35b29381c) [`updateRotationCountdown`](#u-4434e4905f)<br>← [`renderDrawView`](#u-1d8baf0d6c) |
| <a id="u-c7031a6f69"></a>L749–753 | 回调 | ↳ `[0, ...featured].map(fn) callback(number)` | 生成一个卡池按钮 `button.draw-pool`：混盒池加 `mix` 类、显示 `MIX`，期数池显示 `#N` 并把盒子颜色写进 `--coat`；用 `aria-selected` 标出当前池，`aria-label` 用 `poolName`，点击由 `#poolList` 的委托按 `data-series` 处理。 |  |
| <a id="u-ded7f44711"></a>L758–763 | 函数 | `poolNumbers()` | 返回当前可选的卡池编号数组 `[0, ...featured]`：0 代表混盒池，其后是 `S.state.featured` 里转成整数的期号。`selectPool` 用它校验入参是否合法。 | ← [`selectPool`](#u-b3bafe4721) |
| <a id="u-969701c44e"></a>L760 | 回调 | ↳ `S.state.featured.map(Number).filter(fn) callback(n)` | （内联小回调） |  |
| <a id="u-b3bafe4721"></a>L765–774 | 函数 | `selectPool(series)` | 切换当前卡池：`S.busy` 为真、`S.state` 为空或编号不在 `poolNumbers()` 中时忽略；否则写 `S.selectedSeries`，清空 `S.lastResults`、`S.lastCost` 并把 `S.resultsOpen` 置假（收起上一次结果），然后 `renderDrawView()`。由 `#poolList` 上对 `button[data-series]` 的点击委托调用。 | → [`poolNumbers`](#u-ded7f44711) [`renderDrawView`](#u-1d8baf0d6c)<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-980ec31b43"></a>L776–811 | 函数 | `showcaseCards()` | 挑出抽卡页主视觉要展示的最多 6 张卡：先把 `S.catalog.cards` 按 `card.id` 去重并保留 `stage` 最高的形态；当前选的是期数池时优先放该池的卡（`getPoolCards`），再按常量 `SHOWCASE_CARD_IDS` 的顺序补齐，仍不足 6 张则用目录里剩余的卡补满。 | → [`getPoolCards`](#u-2e8e6d49e1)<br>← [`renderDrawShowcase`](#u-a7cecee580) |
| <a id="u-a7cecee580"></a>L813–827 | 函数 | `renderDrawShowcase()` | 渲染抽卡页主视觉区：`#drawTitle` 写卡池名，`#drawLede` 写本期干员名单（混盒池写总期数与「每盒随机 1 款」），`#drawRoster` / `#drawRosterLit` 写本池款数和已点亮数（按 `S.state.unlocked` 统计），并同步 `#drawCodexBtn` 的 `aria-label`；把 `showcaseCards()` 的最多 6 张卡面（外层类名来自 `tierClass`）写入 `#drawShowcase`。当前视图是抽卡页时再调 `drawStage.show(pool)` 切换待机盒子。 | → [`poolInfo`](#u-64030ecb99) [`getPoolCards`](#u-2e8e6d49e1) [`showcaseCards`](#u-980ec31b43) [`esc`](#u-f9bf37d13e) [`tierClass`](#u-4ea3ec30db) [`cardFaceHtml`](#u-572a529176)<br>← [`renderDrawView`](#u-1d8baf0d6c) |
| <a id="u-d68cc696d8"></a>L817 | 回调 | ↳ `getPoolCards(S.selectedSeries).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-56e8b43f8a"></a>L820 | 回调 | ↳ `pool.operators.map(fn) callback(operator)` | （内联小回调） |  |
| <a id="u-7cff738d81"></a>L825 | 回调 | ↳ `showcaseCards().map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-5b40d49e3b"></a>L829–847 | 函数 | `renderActions()` | 按余额 `S.state.balance`、单价 `costFor()`、混盒池剩余次数 `mixedLeft()`（期数池视为无限）和 `S.busy` 刷新抽卡操作区：`#singleBtn` / `#tenBtn` / `#manyBtn`（1 / 10 / 100 抽）里 `b` 的总价，钱或次数不够时加 `lack` 类把价格标红，但按钮仍可点（点了由 `openDrawConfirm` 说明差多少），只有 `S.busy` 时禁用；另外更新 `#autoSellBtn` 的文案「自动售卖 开/关」、`aria-pressed`（取 `S.state.auto_sell_cfg.enabled`）和禁用态，以及 `#oddsBtn` 的禁用态。除 `renderDrawView` 外，`performDraw` 在置忙和结束时也单独调用它。 | → [`costFor`](#u-953a0dd033) [`mixedLeft`](#u-dad14befc5)<br>← [`renderDrawView`](#u-1d8baf0d6c) [`performDraw`](#u-ef948df574) |
| <a id="u-2e96995f24"></a>L850–860 | 函数 | `passTile(card, item, { key, attrs, fresh = false, sold = 0, lazy = true })` | 一张通行证格子的模板 `article.pass-tile`，抽卡结果和仓库共用：带 `tierClass` 给出的品质类 `r-*`（棱彩版另有 `prism`）、可聚焦的按钮语义和调用方给的 `attrs`（如 `data-result-index`、`data-instance-id`）。内容是完整卡面、`fresh` 时的「新」标、特殊款式的款式名角标 `.tile-finish`、`sold` 大于 0 时的「已回收 +金额」、名称、星级、磨损等级与四位钢印号；`lazy` 决定卡图是否懒加载。 | → [`displayName`](#u-bc7d98d07a) [`finishOf`](#u-32864b3f78) [`passSeed`](#u-5224422c24) [`esc`](#u-f9bf37d13e) [`tierClass`](#u-4ea3ec30db) [`cardFaceHtml`](#u-572a529176) …+3<br>← [`renderResults`](#u-58b8104ae7) [`renderInventoryView`](#u-df8e27ef2b) |
| <a id="u-58b8104ae7"></a>L862–887 | 函数 | `renderResults()` | 渲染抽卡结果面板 `#drawResultsPanel`：`S.lastResults` 为空或 `S.resultsOpen` 为假时加 `hidden`（结果为空时还清空 `#resultSummary` 和 `#results`）并返回；否则显示面板，在 `#resultSummary` 写汇总（`抽取 N 次 · 消耗 {S.lastCost} 缘元`，有则追加 `新点亮 X 款`、`自动售卖 Y 张 +金额`），并把每条结果用 `passTile` 画成格子写入 `#results`（前 12 张立即加载图片，其余懒加载）。 | → [`passTile`](#u-2e96995f24)<br>← [`renderDrawView`](#u-1d8baf0d6c) |
| <a id="u-3dd42f9140"></a>L873 | 回调 | ↳ `results.filter(fn) callback(r)` | （内联小回调） |  |
| <a id="u-c96eb39701"></a>L874 | 回调 | ↳ `sold.reduce(fn) callback(sum, r)` | （内联小回调） |  |
| <a id="u-2941f0c1be"></a>L875 | 回调 | ↳ `results.filter(fn) callback(r)` | （内联小回调） |  |
| <a id="u-c2d208531f"></a>L884–886 | 回调 | ↳ `results.map(fn) callback(result, index)` | 把单条抽卡结果交给 `passTile` 画成格子，带 `data-result-index` 供点击委托用；新点亮的有「新」标，自动卖掉的显示回收金额，前 12 张立即加载图片，其余懒加载。 |  |
| <a id="u-1d8baf0d6c"></a>L889–894 | 函数 | `renderDrawView()` | 抽卡视图的总渲染入口：依次调用 `renderPoolBar`（末尾会更新轮换倒计时）、`renderDrawShowcase`、`renderActions`、`renderResults`。被 `renderActiveView`（默认分支）、`selectPool` 和 `performDraw` 的失败分支调用。 | → [`renderPoolBar`](#u-a0c4c0dd9b) [`renderDrawShowcase`](#u-a7cecee580) [`renderActions`](#u-5b40d49e3b) [`renderResults`](#u-58b8104ae7)<br>← [`selectPool`](#u-b3bafe4721) [`renderActiveView`](#u-6d15a21ec7) [`performDraw`](#u-ef948df574) |
| <a id="u-df8e27ef2b"></a>L896–915 | 函数 | `renderInventoryView()` | 渲染仓库视图：`#inventorySummary` 写 `已点亮 {unlocked 数} / {目录总数，缺省 1062} · 持有 N 张`；`S.state.instances` 为空时 `#inventoryList` 显示空态提示，否则按稀有度降序、`instance_id` 降序排序后用 `passTile` 输出格子。`S.view === 'inventory'` 时由 `renderActiveView` 调用。 | → [`rankOf`](#u-51b91523a2) [`passTile`](#u-2e96995f24) [`esc`](#u-f9bf37d13e)<br>← [`renderActiveView`](#u-6d15a21ec7) |
| <a id="u-5c0548cf1c"></a>L906–913 | 回调 | ↳ `[...instances].sort(fn) callback(a, b)` | 仓库列表的排序比较器：星级（`rankOf`）高者在前（`S.cardMap` 查不到的卡按最低档算），同稀有度时 `instance_id` 大（较新获得）者在前。与展示位排序不同，这里不看磨损。 |  |
| <a id="u-00ce0772c8"></a>L914 | 回调 | ↳ `sorted.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-94f9affa74"></a>L917–926 | 函数 | `buildCollectionSelect()` | 一次性构建图鉴的来源下拉框 `#collectionIssue`：`全部来源`（值 `0`）加按期号升序排列的各期选项；若 `S.collectionIssue` 不在选项中则重置为 `'0'`，并把下拉框的值同步为它。完成后置 `S.collectionSelectBuilt = true`，之后再调用直接返回；目录未加载时也返回。由 `renderCollectionView` 调用。 | → [`pad`](#u-d142bc2398)<br>← [`renderCollectionView`](#u-12a566fc92) |
| <a id="u-e368cbeea4"></a>L919 | 回调 | ↳ `[...(S.catalog.issues \|\| [])].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-0439c2785e"></a>L920–922 | 回调 | ↳ `issues.map(fn) callback(issue)` | 为每一期生成一个 `<option value="{issue.number}">`，文案为 `源文件 {两位补零期号} · 第 N 期`。 |  |
| <a id="u-2c08c3e53b"></a>L923 | 回调 | ↳ `[...refs.collectionIssue.options].some(fn) callback(option)` | （内联小回调） |  |
| <a id="u-3df4f408e8"></a>L928–932 | 函数 | `selectedShowcase()` | 返回当前生效的展示位 `{ item, custom }`：有自定义展示实例（`latestShowcaseSlot()`）时 `custom: true`；否则 `item` 取 `bestInstanceFor()`（仓库为空时为 `null`），`custom: false`。被 `renderCodexShowcase`、`openShowcasePicker`、`openShowcaseViewer` 使用。 | → [`latestShowcaseSlot`](#u-add5cb8478) [`bestInstanceFor`](#u-9af495c580)<br>← [`renderCodexShowcase`](#u-a9259abc26) [`openShowcasePicker`](#u-0984ef0dcc) [`openShowcaseViewer`](#u-8572684be4) |
| <a id="u-254a4c58c1"></a>L934–936 | 函数 | `showcaseCardFor(item)` | 用实例的 `item.key` 在 `S.cardMap` 查出对应的卡片定义；`item` 为空或目录里没有这张卡时返回 `null`。 | ← [`renderCodexShowcase`](#u-a9259abc26) [`openShowcaseViewer`](#u-8572684be4) |
| <a id="u-a9259abc26"></a>L938–970 | 函数 | `renderCodexShowcase()` | 渲染图鉴页顶部的「我的展示」面板到 `#collectionShowcase`：没有可展示的实例或卡片时输出空态和 `去抽通行证` 按钮（`data-showcase-action="draw"`）；否则左边是卡面缩略图（点开 3D），右边是来源（自选或成色最好）、卡名、星级与款式、磨损等级与百分比、钢印号，按钮有「换一张」「复制链接」和自选时的「恢复自动」，最下面是展示名（`ownerLabel()`）。面板带 `tierClass` 给出的品质类，决定光晕颜色。 | → [`selectedShowcase`](#u-3df4f408e8) [`showcaseCardFor`](#u-254a4c58c1) [`displayName`](#u-bc7d98d07a) [`toneOf`](#u-540abeec03) [`finishOf`](#u-32864b3f78) [`passSeed`](#u-5224422c24) …+7<br>← [`renderCollectionView`](#u-12a566fc92) |
| <a id="u-3437287834"></a>L972–985 | 函数 | `showcaseOptionMarkup(item, currentId)` | 生成展示选择器中的一行 `button.showcase-option`（`data-showcase-instance` 为实例 id）：卡面图、名称、`星级 · #序列号 · 磨损 raw / percent`，与 `currentId` 相同的一项加 `active` 并标 `当前展示`，其余标 `选择`。卡片定义查不到时返回空串。 | → [`wearParts`](#u-14fed82ce2) [`esc`](#u-f9bf37d13e) [`cardFaceHtml`](#u-572a529176) [`displayName`](#u-bc7d98d07a) [`pad`](#u-d142bc2398)<br>← [`openShowcasePicker`](#u-0984ef0dcc) |
| <a id="u-0984ef0dcc"></a>L987–1012 | 函数 | `openShowcasePicker()` | 打开「自定义展示」模态框（`openModal`）：把持有实例按磨损升序、稀有度降序排好，用 `showcaseOptionMarkup` 列出；仓库为空时只弹 `showToast('仓库里还没有可以展示的通行证。', 'error')`。渲染后给 `#showcaseAutoBtn`（恢复自动）绑定 `saveShowcase(null)`，给每个 `[data-showcase-instance]` 按钮绑定 `saveShowcase(实例id)`。由展示面板的 `pick` 按钮触发。 | → [`ownedInstances`](#u-953e898f31) [`rankOf`](#u-51b91523a2) [`showToast`](#u-75521c433c) [`selectedShowcase`](#u-3df4f408e8) [`openModal`](#u-c15232ca4f) [`showcaseOptionMarkup`](#u-3437287834) …+1<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-a0a61cac5f"></a>L988–995 | 回调 | ↳ `[...ownedInstances()].sort(fn) callback(a, b)` | 展示选择器的排序比较器：`wear_float` 小者在前，相同再按卡片星级（`rankOf`）降序（`S.cardMap` 查不到的卡按最低档算）。比 `bestInstanceFor` 的比较器少了 `instance_id` 这一级，磨损与稀有度都相同时保持 `ownedInstances()` 的原有顺序，所以并列时列表首项不一定是 `bestInstanceFor()` 选出的那一张。 |  |
| <a id="u-706f38777d"></a>L1006 | 回调 | ↳ `items.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f28e21f83f"></a>L1008 | 回调 | ↳ `refs.modalBody.querySelector('#showcaseAutoBtn')?.addEventL…()` | （内联小回调） |  |
| <a id="u-d3a9ff88f2"></a>L1009–1011 | 回调 | ↳ `refs.modalBody.querySelectorAll('[data-showcase-instance]')…(button)` | 给模态框里每个选项按钮绑定点击：把 `button.dataset.showcaseInstance` 转成数字后调用 `saveShowcase`。 |  |
| <a id="u-219b6fa50c"></a>L1010 | 回调 | 　↳ `button.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-8de2899d7a"></a>L1014–1023 | 函数 | `async saveShowcase(instanceId)` | 保存展示位：通过 `api('showcase', { instance_id })` 调 `POST ./api/showcase`，`instanceId` 为 `null` 表示恢复自动（成色最佳）。成功后 `closeModal()`、`await refreshState()` 重拉状态并重绘，再 toast `展示已自定义。` 或 `已恢复自动展示成色最好的通行证。`；失败交给 `handleApiError`（401 回到登录入口，服务端另有 400 参数错误、404 实例不存在等，以错误 toast 显示）。 | → [`api`](#u-ae78fde3ef) [`closeModal`](#u-f354bf2434) [`refreshState`](#u-f36f7f6781) [`showToast`](#u-75521c433c) [`handleApiError`](#u-3bec46e394)<br>← [`openShowcasePicker`](#u-0984ef0dcc) [`initEvents`](#u-b0bca151d1) |
| <a id="u-e03dabd05e"></a>L1025–1032 | 函数 | `async copyShowcaseLink()` | 复制公开展示链接：以当前页面地址为基准解析 `./showcase.html`，清空原有查询串后加 `u={S.state.player}`，用 `copyText` 复制，成功或失败都用 toast 告知；没有 `S.state.player` 时直接返回。 | → [`copyText`](#u-7a8eabff69) [`showToast`](#u-75521c433c)<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-8572684be4"></a>L1034–1043 | 函数 | `openShowcaseViewer()` | 打开「我的公开展示」那张通行证的 3D 查看器：用 `selectedShowcase()` 取当前展示实例（自定义展示位，否则仓库里成色最好的一张），`showcaseCardFor` 取卡牌后调用 `openItemViewer(card, item, { owned: true, boxLabel: '公开展示位', … })`；没有实例或卡牌时直接返回。由图鉴页 `#collectionShowcase` 上 `data-showcase-action` 为 `view` 的点击委托触发。 | → [`selectedShowcase`](#u-3df4f408e8) [`showcaseCardFor`](#u-254a4c58c1) [`openItemViewer`](#u-24476dec06)<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-f08d624829"></a>L1045–1053 | 函数 | `openCodexFormViewer(cardKey)` | 图鉴里点某个形态时打开 3D 查看器：按 `cardKey` 从 `S.cardMap` 取卡，用 `bestInstanceFor([card.key])` 找仓库中该款磨损最低的实例；有实例则以 `owned: true`、`boxLabel: '仓库持有'` 打开，没有则 `item` 为 `null`、以 `'图鉴预览'` 预览。由 `#collectionGrid` 上 `.dex-form` 的点击委托（`initEvents`）调用。 | → [`bestInstanceFor`](#u-9af495c580) [`openItemViewer`](#u-24476dec06)<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-12a566fc92"></a>L1055–1107 | 函数 | `renderCollectionView()` | 渲染图鉴视图：先 `buildCollectionSelect()`、`renderCodexShowcase()`，再按 `S.collectionIssue`（`0` 表示全部期数并按 `number` 升序，否则只取 `S.issueMap` 中那一期）生成各期的 `<details class="dex-source">`，写入 `refs.collectionGrid.innerHTML`，并把「已点亮 x / total · 共 n 组 / m 张」写入 `refs.collectionSummary`。`S.state` 或 `S.catalog` 为空时不渲染，`total` 取不到卡表时回退为 1062，期数不存在时显示「没有找到这个源文件。」；被 `renderActiveView` 和 `#collectionIssue` 的 `change` 事件调用。 | → [`buildCollectionSelect`](#u-94f9affa74) [`renderCodexShowcase`](#u-a9259abc26) [`getPoolCards`](#u-2e8e6d49e1) [`displayName`](#u-bc7d98d07a) [`esc`](#u-f9bf37d13e) [`cardFaceHtml`](#u-572a529176) …+1<br>← [`renderActiveView`](#u-6d15a21ec7) [`initEvents`](#u-b0bca151d1) |
| <a id="u-d1b5c74833"></a>L1063 | 回调 | ↳ `[...(S.catalog.issues \|\| [])].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-96d909f2f6"></a>L1067–1104 | 回调 | ↳ `issueList.map(fn) callback(issue)` | 处理单期：`getPoolCards(Number(issue.number))` 取该期卡牌，按 `card.id`（同一干员）分组并保持出现顺序，同时累加外层的 `groupCount`/`cardCount`。返回一个默认展开的 `<details class="dex-source" open data-source>`，摘要为「源文件 NN · 第 N 期」和「x 位干员 · y 张」；该期没有卡时返回空串。 |  |
| <a id="u-909cbe8bbc"></a>L1083–1096 | 回调 | 　↳ `groups.map(fn) callback(group)` | 把一个干员分组渲染成 `<article class="dex-pair">`：头部是干员名 `group.title` 和「单/双/三/四形态」（按张数），下方 `.dex-forms` 放各形态按钮，每行两个。 |  |
| <a id="u-2aa22aba34"></a>L1084–1091 | 回调 | 　　↳ `group.cards.map(fn) callback(card)` | 为单张卡生成 `<button class="dex-form" data-card-key>`：卡的 `key` 不在 `unlocked` 集合时加 `locked` 类并显示「未点亮」，否则「已点亮」；内含 `cardFaceHtml(card, true)` 懒加载卡面和星级（`TIER_NAME`）。 |  |
| <a id="u-6f405ac323"></a>L1109–1113 | 函数 | `noticeKindClass(kind)` | 把公告类型文字映射成 CSS 类后缀：`'更新'` → `update`，`'活动'` → `activity`，其余（含 `'公告'`）→ `announce`；用于拼出 `notice-tag kind-*` 类名。 | ← [`openNoticeMore`](#u-a22c0671d0) [`renderGuideView`](#u-930ae2b001) |
| <a id="u-f78a65495b"></a>L1115–1119 | 函数 | `openGuideInfo(title, detail)` | 用 `openModal` 弹出一条引导页说明：`detail` 先经 `esc` 转义再把 `\n` 换成 `<br>` 放进 `.modal-note`，并给 `#guideInfoClose`（「知道了」）绑定 `closeModal`。被轮播 CTA、公告行、活动卡三处点击委托调用。 | → [`esc`](#u-f9bf37d13e) [`openModal`](#u-c15232ca4f)<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-adfe1a8988"></a>L1122–1163 | 函数 | `async openWelfare()` | 打开签到与低保弹窗：先请求 `welfare` 取状态，再渲染两行领取按钮，领取成功后刷新首页的签到按钮，在「我的」页时一并更新数字；请求失败交给 `handleApiError`。 | → [`render`](#u-ef892d04df) [`api`](#u-ae78fde3ef) [`handleApiError`](#u-3bec46e394)<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-ef892d04df"></a>L1123–1157 | 函数 | ↳ `render(status)` | `openWelfare` 内的渲染函数：按服务器状态生成弹窗内容和按钮可用性，有签到加成时显示「额外加送」的数额，并绑定领取点击；领取成功后用新状态重新渲染。 | → [`openModal`](#u-c15232ca4f) [`api`](#u-ae78fde3ef) [`renderHeader`](#u-e89c24d99a) [`showToast`](#u-75521c433c) [`renderMeView`](#u-f80637a13e) [`handleApiError`](#u-3bec46e394)<br>← [`openWelfare`](#u-adfe1a8988) |
| <a id="u-08fe55338a"></a>L1138–1155 | 回调 | 　↳ `async button.addEventListener('click') callback()` | 领取按钮的点击回调：请求 `welfare_checkin` 或 `welfare_relief`，成功后更新余额、提示并重绘弹窗，再同步首页签到按钮和「我的」页数字；401 交给 `handleApiError`，其他错误提示后恢复按钮。 |  |
| <a id="u-e4265b9505"></a>L1165–1168 | 函数 | `openGuideMore(title, rowsHtml)` | 通用的「更多」列表弹窗：把调用方已拼好并转义的 `rowsHtml` 包进 `.guide-more-list`，加上 `#guideMoreClose` 关闭按钮后 `openModal(title, …)`。只被 `openNoticeMore` 和 `openEventMore` 使用。 | → [`openModal`](#u-c15232ca4f)<br>← [`openNoticeMore`](#u-a22c0671d0) [`openEventMore`](#u-eddea975e5) |
| <a id="u-a22c0671d0"></a>L1170–1182 | 函数 | `openNoticeMore()` | 把常量 `GUIDE_NOTICES` 的全部公告渲染成 `.guide-more-item` 列表，以标题「系统公告」调用 `openGuideMore`；绑定在首页 `#noticeMore` 按钮的点击上。 | → [`noticeKindClass`](#u-6f405ac323) [`esc`](#u-f9bf37d13e) [`openGuideMore`](#u-e4265b9505) |
| <a id="u-035335e25d"></a>L1171–1180 | 回调 | ↳ `GUIDE_NOTICES.map(fn) callback(notice)` | 生成单条公告的完整条目 HTML：类型标签（`notice-tag kind-${noticeKindClass(notice.kind)}`）、标题、日期以及 `notice.detail` 正文，所有字段都经 `esc` 转义。 |  |
| <a id="u-eddea975e5"></a>L1184–1196 | 函数 | `openEventMore()` | 把常量 `GUIDE_EVENTS` 的全部活动渲染成列表，以标题「活动」调用 `openGuideMore`；绑定在首页 `#eventMore` 按钮的点击上。 | → [`esc`](#u-f9bf37d13e) [`openGuideMore`](#u-e4265b9505) |
| <a id="u-f16ab9c4cd"></a>L1185–1194 | 回调 | ↳ `GUIDE_EVENTS.map(fn) callback(event)` | 生成单个活动的条目 HTML：`event.badge` 徽标、标题，以及 `event.period`、`event.detail` 两段文字，均经 `esc` 转义。 |  |
| <a id="u-c07b7b76f4"></a>L1198–1211 | 函数 | `showGuideSlide(index)` | 把首页轮播切到第 `index` 张：对 `GUIDE_SLIDES.length` 做正取模（负数和越界都循环）后写入 `S.guideSlide`，设置 `refs.guideTrack` 的 `translateX(-N*100%)`、`refs.guideCounter` 文本「n / 总数」，并同步圆点状态。被 `renderGuideView`、拖拽结束的 `endGuideDrag` 以及 5500ms 自动轮播定时器调用。 | ← [`renderGuideView`](#u-930ae2b001) [`initEvents`](#u-b0bca151d1) [`endGuideDrag`](#u-f649820088) |
| <a id="u-3191d82d9a"></a>L1205–1209 | 回调 | ↳ `[...refs.guideDots.querySelectorAll('.guide-dot')].forEach(…(dot, dotIndex)` | 遍历 `.guide-dot`：下标等于 `S.guideSlide` 的那个加 `active` 类并把 `aria-current` 设为 `true`，其余移除并设为 `false`。 |  |
| <a id="u-930ae2b001"></a>L1213–1249 | 函数 | `renderGuideView()` | 渲染引导（首页）视图：用前端静态常量 `GUIDE_SLIDES`/`GUIDE_NOTICES`/`GUIDE_EVENTS` 重写 `refs.guideTrack`、`refs.guideDots`、`refs.noticeList`、`refs.eventList` 的 `innerHTML`，最后 `showGuideSlide(S.guideSlide)` 恢复当前张。不请求任何接口；`S.state` 为空直接返回。 | → [`esc`](#u-f9bf37d13e) [`noticeKindClass`](#u-6f405ac323) [`showGuideSlide`](#u-c07b7b76f4)<br>← [`renderActiveView`](#u-6d15a21ec7) |
| <a id="u-8da1e2f1f1"></a>L1216–1226 | 回调 | ↳ `GUIDE_SLIDES.map(fn) callback(slide, index)` | 生成一张轮播 `<article class="guide-slide">`：徽标、标题、描述、带 `data-slide-index` 的 CTA 按钮（`.guide-slide-btn`）和右侧的装饰印刷图案 `.guide-slide-print`（内联 SVG）。按钮点击由 `refs.guideTrack` 的委托处理：`slide.action` 为 `'draw'` 或 `'market'` 时跳到对应视图，否则 `openGuideInfo`。 |  |
| <a id="u-92762640bc"></a>L1228–1230 | 回调 | ↳ `GUIDE_SLIDES.map(fn) callback(_, index)` | 为每张轮播生成一个 `<span class="guide-dot" data-guide-dot>` 指示点；带 `aria-hidden`，只做展示，不可点击。 |  |
| <a id="u-e84af29978"></a>L1232–1238 | 回调 | ↳ `GUIDE_NOTICES.map(fn) callback(notice, index)` | 生成公告列表的一行 `<button class="notice-row" data-notice-index>`：类型标签、标题、日期。点击由 `refs.noticeList` 的委托按下标取 `GUIDE_NOTICES` 并打开 `openGuideInfo`。 |  |
| <a id="u-4bc3244145"></a>L1240–1246 | 回调 | ↳ `GUIDE_EVENTS.map(fn) callback(event, index)` | 生成一张活动卡 `<button class="event-card" data-event-index>`：徽标、标题、活动期 `event.period`。点击由 `refs.eventList` 的委托按下标取 `GUIDE_EVENTS` 并打开 `openGuideInfo`。 |  |
| <a id="u-6d15a21ec7"></a>L1251–1262 | 函数 | `renderActiveView()` | 按 `S.view` 分派到对应视图的渲染函数：`'market'` → `marketView.show()`，`'farm'` → `farmView.show()`，`'guide'` → `renderGuideView` 加 `homeView.show()`，`'me'` → `renderMeView`，`'inventory'` → `renderInventoryView`，`'collection'` → `renderCollectionView`，其余（即 `'draw'`）→ `renderDrawView`；`S.state` 为空不渲染。在 `setView`、`refreshState` 以及抽卡、保存自动售卖、绑定账号成功后被调用。 | → [`renderGuideView`](#u-930ae2b001) [`renderMeView`](#u-f80637a13e) [`renderInventoryView`](#u-df8e27ef2b) [`renderCollectionView`](#u-12a566fc92) [`renderDrawView`](#u-1d8baf0d6c)<br>← [`onSaved`](#u-e5be0d1415) [`paintView`](#u-100747231a) [`refreshState`](#u-f36f7f6781) [`performDraw`](#u-ef948df574) [`openAutoSellModal`](#u-f5ecec3a03) [`openBindModal`](#u-841fffe31e) …+1 |
| <a id="u-f98eaaa20d"></a>L1265–1285 | 函数 | `setView(view, { after, quiet = false } = {})` | 切换主视图（`guide`/`draw`/`farm`/`market`/`me`/`inventory`/`collection`）：写 `S.view`，更新 `.tab-link` 的 `active` 与 `aria-current`（仓库和图鉴算在「我的」下）并移动导航滑块，再交给 `glide` 带过渡地执行 `paintView`；往右、往左、进二级页、回上级的方向由导航顺序决定。从普通视图进入仓库或图鉴时，把来源记入 `S.subReturnView` 供返回。`after` 在新页面画好后执行；`quiet` 为真或还在同一页时不做过渡。 | → [`tabOf`](#u-d21bd14b0a) [`swap`](#u-aca98de728) [`glide`](#u-e6cf71f419) [`orderOf`](#u-3b587da07f)<br>← [`showGame`](#u-7645e3c7f0) [`initEvents`](#u-b0bca151d1) [`handleBack`](#u-2be7f1aa8e) [`openMarket`](#u-352171342e) [`openView`](#u-99b42169f8) |
| <a id="u-d21bd14b0a"></a>L1267 | 函数 | ↳ `tabOf(name)` | 页面属于导航栏的哪一项：仓库和图鉴归「我的」，其余就是自己。 | ← [`setView`](#u-f98eaaa20d) [`orderOf`](#u-3b587da07f) |
| <a id="u-3b587da07f"></a>L1268 | 函数 | ↳ `orderOf(name)` | 页面在导航栏里的次序，用来判断过渡往哪边滑。 | → [`tabOf`](#u-d21bd14b0a)<br>← [`setView`](#u-f98eaaa20d) |
| <a id="u-72fc185434"></a>L1268 | 回调 | 　↳ `refs.navLinks.findIndex(fn) callback(link)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-aca98de728"></a>L1277–1282 | 函数 | ↳ `swap()` | 过渡里真正换内容的一步：画出新页面并执行 `after`。过渡会晚一帧，所以先确认目标页没再变、也没退出登录。 | → [`paintView`](#u-100747231a) [`after`](#u-ed2ab2c659)<br>← [`setView`](#u-f98eaaa20d) |
| <a id="u-100747231a"></a>L1287–1302 | 函数 | `paintView(view)` | 真正换页面内容：离开抽卡页时关掉抽卡确认框、停下待机盒子并收起结果面板；切换各 `#view-*` 容器的 `hidden`，停掉离开的股市、农庄和首页的轮询，切换 `body` 的 `view-draw` 类，然后 `renderActiveView()` 并把 `.content` 滚回顶部。 | → [`closeDrawConfirm`](#u-5a62149e7d) [`renderActiveView`](#u-6d15a21ec7)<br>← [`swap`](#u-aca98de728) |
| <a id="u-7645e3c7f0"></a>L1304–1316 | 函数 | `showGame()` | 从启动/登录界面切到游戏主界面：隐藏 `#boot`、`#entry`，显示 `#game`，给 `body` 加 `game-open`、给 `<html>` 加 `game-locked`，`applyTheme(S.theme, false)`（不写 `localStorage`），关闭余额浮层和弹窗，`S.busy = false`，再 `renderHeader()` 与 `setView(S.view \|\| 'draw', { quiet: true })`。只被 `loadSession` 调用。 | → [`applyTheme`](#u-29c9c9725a) [`closeBalancePopover`](#u-6ed197b1e1) [`closeModal`](#u-f354bf2434) [`renderHeader`](#u-e89c24d99a) [`setView`](#u-f98eaaa20d)<br>← [`loadSession`](#u-723c146576) |
| <a id="u-bbbb1bc7ff"></a>L1318–1348 | 函数 | `showEntry(error = '')` | 回到登录入口页并清空会话态：`S.state = null`、调 `marketView.reset()` 停止轮询并清空股市数据、调 `farmView.reset()` 清空农庄、调 `homeView.hide()` 停止首页轮询、调 `drawStage.hide()` 停下抽卡页的待机盒子、`S.busy = false`，清 `S.lastResults`/`S.lastCost`/`S.resultsOpen`/`S.pendingDraw`，`S.subReturnView` 复位为 `'me'`，关闭抽卡确认框、退出全屏（`leaveFullscreenForEntry`），关闭余额浮层与弹窗，显示 `#entry`、隐藏 `#boot`/`#game`，移除 `game-open`/`view-draw`/`game-locked` 类；明暗沿用当前主题。认证模式重置为登录、清空密码与确认密码框并恢复提交/游客按钮；`error` 非空时显示在 `#authError`，为空且用的是鼠标时才聚焦邮箱输入框（手机上会弹键盘）。被 `handleApiError` 的 401 分支、`performDraw` 的 401 分支、`logout`、注销游客成功后和 `boot` 调用。 | → [`closeDrawConfirm`](#u-5a62149e7d) [`leaveFullscreenForEntry`](#u-e2990144b1) [`closeBalancePopover`](#u-6ed197b1e1) [`closeModal`](#u-f354bf2434) [`setAuthMode`](#u-4ff32dd4da)<br>← [`openDeleteGuestModal`](#u-06eb8ead81) [`logout`](#u-bf63295a82) [`handleApiError`](#u-3bec46e394) [`performDraw`](#u-ef948df574) [`boot`](#u-f4d63666b2) |
| <a id="u-4ff32dd4da"></a>L1350–1361 | 函数 | `setAuthMode(mode)` | 切换登录/注册页签：只有传入 `'register'` 才进入注册态，其余一律归为 `'login'` 并写入 `S.authMode`。同步两个 tab 的 `active`/`aria-selected`、确认密码行 `#authConfirmWrap` 的显隐、提交按钮文字（「注册」/「登录」）、密码框的 `autocomplete`（`new-password`/`current-password`），并清空 `#authError`。 | ← [`showEntry`](#u-bbbb1bc7ff) [`initEvents`](#u-b0bca151d1) |
| <a id="u-723c146576"></a>L1363–1379 | 函数 | `async loadSession()` | 登录或游客进入成功后的会话装载：`api('state', {})` 拉取存档并 `applyServerState`，`S.catalog` 为空时再 `loadCatalog()`；随后复位卡池选择、上次抽卡结果、待确认抽卡、图鉴筛选（`S.collectionIssue = '0'`、`S.collectionSelectBuilt = false`）等 UI 状态，把 `S.view` 设为 `'guide'`、`S.guideSlide` 设为 0，最后 `showGame()`。接口或卡表加载失败会把异常抛给调用方（`submitAuth`、`enterGuest`、`boot`）。 | → [`api`](#u-ae78fde3ef) [`applyServerState`](#u-32606e0b13) [`loadCatalog`](#u-c0ce6b96d2) [`showGame`](#u-7645e3c7f0)<br>← [`submitAuth`](#u-01bcbb867f) [`enterGuest`](#u-fe517e4993) [`boot`](#u-f4d63666b2) |
| <a id="u-dc90e4c709"></a>L1381–1437 | 函数 | `openRecoverModal()` | 打开「找回密码」弹窗：表单 `#recoverForm` 含原注册邮箱、一次性恢复码（`RIPR` 开头，文案说明由站主核实后私发、2 小时内有效、重设后所有设备退出登录）、新密码与确认密码；取消按钮绑 `closeModal`，并注册 `submit` 回调。绑定在登录页 `#recoverLink` 的点击上。 | → [`openModal`](#u-c15232ca4f) [`api`](#u-ae78fde3ef) [`closeModal`](#u-f354bf2434) [`showToast`](#u-75521c433c) |
| <a id="u-4db507fdec"></a>L1403–1436 | 回调 | ↳ `async form.addEventListener('submit') callback(event)` | 找回密码表单提交：恢复码去掉空白和 `-` 后转大写，必须匹配 `/^RIPR[A-Z0-9]{28}$/`；新密码按码点计至少 8 个字符且两次一致，否则在 `#recoverError` 提示并返回。通过后调用 `api('reset_password', { email, code, password })`，成功则关弹窗、把邮箱回填到 `#authEmail`、toast「密码已重置，请使用新密码登录。」并聚焦密码框；失败显示 `error.message` 并重新启用提交按钮。 |  |
| <a id="u-01bcbb867f"></a>L1439–1481 | 函数 | `async submitAuth(event)` | 登录/注册表单 `#authForm` 的 `submit` 处理：校验邮箱和密码非空，注册态还要求两次密码一致且不少于 8 个字符。登录走 `api('login', { email, password })` 后 `loadSession()`；注册则先 `api('guest', {})` 取得本机游客存档（服务端对该设备已有的未绑定游客存档直接复用，没有才新建）并 `applyServerState`，再 `api('register', { email, password, player: guest.player })` 把这份存档绑定为账号，然后 `loadSession()`，并提示绑定的是本机已有的游客存档，或这台设备已领过新手缘元。期间 `S.busy = true` 并禁用提交按钮，失败信息写入 `#authError`（登录失败还会把 `S.state` 清空，注册失败则 `S.state` 仍是已取得的游客状态），`finally` 复位 `S.busy` 与按钮。 | → [`api`](#u-ae78fde3ef) [`loadSession`](#u-723c146576) [`applyServerState`](#u-32606e0b13) [`showToast`](#u-75521c433c) |
| <a id="u-cc0164a562"></a>L1483 | const | `NO_STARTER` | 同一台设备再开新存档时的提示文案：新手缘元只发一次，新存档从 0 开始。 |  |
| <a id="u-fe517e4993"></a>L1485–1498 | 函数 | `async enterGuest()` | 「游客进入」按钮 `#guestButton` 的处理：用 `S.busy` 防重入并禁用按钮，`api('guest', {})` 取得本机游客存档后 `loadSession()`；这台设备已领过新手缘元时提示 `NO_STARTER`。失败时复位 `S.busy`、恢复按钮，把 `error.message`（缺省「游客进入失败。」）写入 `#authError`；成功路径的 `S.busy` 由 `loadSession`/`showGame` 复位。 | → [`api`](#u-ae78fde3ef) [`loadSession`](#u-723c146576) [`showToast`](#u-75521c433c) |
| <a id="u-06eb8ead81"></a>L1500–1549 | 函数 | `openDeleteGuestModal()` | 打开「注销游客账号」二次确认弹窗，展示将被永久删除的 `玩家 ${S.state.player}` 及存档不可恢复、新存档从 0 缘元开始的说明，并绑定取消与确认按钮。若 `S.state.account.registered` 为真则只 toast「正式账号不支持自助注销。」不弹窗；由菜单里的 `#deleteGuestButton` 触发。 | → [`showToast`](#u-75521c433c) [`openModal`](#u-c15232ca4f) [`esc`](#u-f9bf37d13e) [`api`](#u-ae78fde3ef) [`closeModal`](#u-f354bf2434) [`showEntry`](#u-bbbb1bc7ff) …+1<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-d64fc5849e"></a>L1525–1548 | 回调 | ↳ `async confirm.addEventListener('click') callback()` | 确认注销游客：`S.busy` 防重入并禁用两个按钮，调用 `api('delete_guest', {})`；成功后关弹窗、`showEntry()` 回登录页并 toast「游客账号已注销…」。失败时恢复按钮，`error.status === 401` 则关弹窗交给 `handleApiError`（回登录页），其他错误显示在 `#deleteGuestError`。 |  |
| <a id="u-bf63295a82"></a>L1551–1562 | 函数 | `async logout()` | 退出登录（菜单 `#logoutButton`）：`S.busy` 防重入，`api('logout')` 的失败被 `.catch` 吞掉；`finally` 中无论结果都清空 `S.state`、`showEntry()` 回登录页并 toast「已退出账号。」。 | → [`api`](#u-ae78fde3ef) [`showEntry`](#u-bbbb1bc7ff) [`showToast`](#u-75521c433c) |
| <a id="u-5149bf6ac9"></a>L1555 | 回调 | ↳ `api('logout').catch(fn) callback()` | （内联小回调） |  |
| <a id="u-c15232ca4f"></a>L1564–1568 | 函数 | `openModal(title, html)` | 通用弹窗打开：`title` 以 `textContent` 写入 `#modalTitle`，`html` 原样写入 `#modalBody` 的 `innerHTML`（调用方负责转义），再移除 `#modal` 的 `hidden`。概率表、自动售卖、绑定、找回密码、注销游客、展示选择、引导说明等弹窗共用这一个容器，后打开的会覆盖前一个。 | ← [`openShowcasePicker`](#u-0984ef0dcc) [`openGuideInfo`](#u-f78a65495b) [`render`](#u-ef892d04df) [`openGuideMore`](#u-e4265b9505) [`openRecoverModal`](#u-dc90e4c709) [`openDeleteGuestModal`](#u-06eb8ead81) …+3 |
| <a id="u-f354bf2434"></a>L1570–1574 | 函数 | `closeModal()` | 隐藏 `#modal` 并清空 `#modalBody` 的 `innerHTML`（其中临时绑定的监听随节点一并丢弃）；`refs.modal` 不存在时安全返回。被弹窗关闭按钮、遮罩点击、Esc、各弹窗的取消/完成路径以及 `showGame`/`showEntry` 调用。 | ← [`saveShowcase`](#u-8de2899d7a) [`showGame`](#u-7645e3c7f0) [`showEntry`](#u-bbbb1bc7ff) [`openRecoverModal`](#u-dc90e4c709) [`openDeleteGuestModal`](#u-06eb8ead81) [`openAutoSellModal`](#u-f5ecec3a03) …+3 |
| <a id="u-3bec46e394"></a>L1576–1582 | 函数 | `handleApiError(error, { showEntryOn401 = true } = {})` | 统一的接口错误出口：`error.status === 401` 且 `showEntryOn401` 为真（默认）时调用 `showEntry(error.message \|\| '登录已过期，请重新登录。')` 回登录页；否则用 `showToast(…, 'error')` 显示 `error.message`，缺省文案「操作失败，请稍后再试。」。`performDraw` 以 `showEntryOn401: false` 调用，因为它已自行处理 401。 | → [`showEntry`](#u-bbbb1bc7ff) [`showToast`](#u-75521c433c)<br>← [`saveShowcase`](#u-8de2899d7a) [`openWelfare`](#u-adfe1a8988) [`render`](#u-ef892d04df) [`openDeleteGuestModal`](#u-06eb8ead81) [`refreshState`](#u-f36f7f6781) [`performDraw`](#u-ef948df574) …+3 |
| <a id="u-f36f7f6781"></a>L1584–1593 | 函数 | `async refreshState()` | 重新调用 `api('state', {})` 拉取存档，`applyServerState` 后 `renderHeader()` 并 `renderActiveView()`；失败交给 `handleApiError`（401 会回登录页）。`S.state` 为空时不执行；被每日卡池轮换倒计时归零（`updateRotationCountdown`）、`saveShowcase` 成功后以及抽卡遇到 409 时调用。 | → [`applyServerState`](#u-32606e0b13) [`api`](#u-ae78fde3ef) [`renderHeader`](#u-e89c24d99a) [`renderActiveView`](#u-6d15a21ec7) [`handleApiError`](#u-3bec46e394)<br>← [`updateRotationCountdown`](#u-4434e4905f) [`saveShowcase`](#u-8de2899d7a) [`performDraw`](#u-ef948df574) |
| <a id="u-ef948df574"></a>L1595–1654 | 函数 | `async performDraw(mode, extra = {})` | 执行一次抽卡请求：`S.busy` 防重入，向 `api('draw', …)` 发送 `{ series: S.selectedSeries, mode, request_id: requestId(), ...extra }`，`mode === 'many'` 时 `count` 取 `extra.count`，缺省 100。成功后用 `response.state` 更新存档，把 `response.results`/`response.cost` 存入 `S.lastResults`/`S.lastCost`，有结果就置 `S.resultsOpen`、重绘头部，用 `drawStage.hide()` 停下待机盒子，再把结果和卡池信息（名称、期数、期色、总期数、款数和本期干员及其形态数，发请求前就取好，用来印盒面）交给 `playReveal`，等开盒动画结束后再重绘当前视图；动画开始前已放开 `S.busy`。出错时 401 直接 `showEntry('登录已过期，请重新登录。')`，其他错误 toast，409 再 `refreshState()`，否则重绘抽卡视图；`finally` 复位 `S.busy` 并 `renderActions()`。由 `confirmPendingDraw` 调用。 | → [`renderActions`](#u-5b40d49e3b) [`poolInfo`](#u-64030ecb99) [`requestId`](#u-286854ac52) [`api`](#u-ae78fde3ef) [`applyServerState`](#u-32606e0b13) [`renderHeader`](#u-e89c24d99a) …+14<br>← [`confirmPendingDraw`](#u-0400fd3fcb) |
| <a id="u-e2d2b9266b"></a>L1616–1639 | 回调 | ↳ `S.lastResults.map(fn) callback(result)` | 把一条抽卡结果转成开盒动画需要的数据：品质、是否棱彩版（`prism`）、款式（`finishOf`）、中文名 `name`、印在卡背上的英文名 `title`、款式名加编号与磨损百分比的说明、大图、缩略图、备用图、透明底立绘和另一阶段卡面、是否新点亮，以及钢印号（可以是 0，原样传，不补默认值）、磨损值和磨损花纹种子。 |  |
| <a id="u-f5ecec3a03"></a>L1656–1738 | 函数 | `openAutoSellModal()` | 打开「自动售卖规则」弹窗：从 `S.state.auto_sell_cfg`（不是对象时用 `DEFAULT_AUTO_SELL`）读出总开关、五个星级的启用与保留阈值、`protect_serial_lte`（钢印号 N 以内不回收）、`protect_heavy`（保护磨损 > 4.25）、`keep_last`（每款至少留一张）并填入表单。阈值在界面上按 0–5 的磨损刻度显示（`keep_wear_lt * 5`，为 0 时留空）；由抽卡页 `#autoSellBtn` 和「我的」页的自动售卖一行打开，并注册 `#asCancel`、`#asSave` 的回调。 | → [`openModal`](#u-c15232ca4f) [`api`](#u-ae78fde3ef) [`requestId`](#u-286854ac52) [`applyServerState`](#u-32606e0b13) [`closeModal`](#u-f354bf2434) [`renderHeader`](#u-e89c24d99a) …+2<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-87f895777b"></a>L1668–1674 | 回调 | ↳ `TIERS.map(fn) callback(tier)` | 为一个星级生成 `.rule-row`：启用复选框（`data-as-enabled` 为品质名，标签文字取 `TIER_NAME[tier]`）和「保留磨损 &lt;」数字框（`data-as-keep`，`min` 0、`max` 5、`step` 0.000001，值为 `keep * 5` 保留 6 位小数，阈值为 0 时为空）。 |  |
| <a id="u-b741480149"></a>L1698–1737 | 回调 | ↳ `async body.querySelector('#asSave').addEventListener('click') cal…()` | 保存自动售卖规则：从表单组装 `config`（`enabled`、`tiers[tier] = { enabled, keep_wear_lt }`、`protect_serial_lte`、`protect_heavy`、`keep_last`），界面上的 0–5 磨损值除以 5 并钳制到 0–1，非有限数记 0。总开关开启却没有勾选任何星级时在 `#autoSellError` 报「至少勾选一个星级」且不提交；否则调用 `api('set_auto_sell', { config, request_id: requestId() })`，成功后用 `response.state` 更新存档、关弹窗、重绘并 toast，失败把 `error.message` 显示在弹窗内，`finally` 恢复保存按钮。 |  |
| <a id="u-abe2e8ec10"></a>L1716 | 回调 | 　↳ `TIERS.some(fn) callback(tier)` | （内联小回调） |  |
| <a id="u-99dca6047c"></a>L1740–1769 | 函数 | `openOddsModal()` | 打开当前卡池（`S.selectedSeries`）的概率表弹窗：用 `poolOdds` 给出的五档概率和 `getPoolCards(series)` 中各星级的款数生成 `.odds-table`，标题为「概率表 · `poolName(series)`」，说明里带每抽价格 `costFor(series)` 和「每抽独立、单款概率 = 星级概率 ÷ 款数」，下方注明特殊款式的概率（取自目录的 `finish_odds`）、六星红卡和棱彩卡的默认款式名（猩红、殿堂，其他星级为素面）、默认款式单抽和十连以上的平均磨损，特殊款式的平均和最高磨损，以及钢印号的范围、特殊含义的号更难出、小号只给特殊款式、小号概率（取自目录的 `serial`）和 0000 不会抽到。纯前端计算不请求接口；由抽卡页 `#oddsBtn` 和「我的」页的概率一行打开。 | → [`getPoolCards`](#u-2e8e6d49e1) [`poolOdds`](#u-149f2cc617) [`rarityBadge`](#u-ef8234987a) [`formatPercent`](#u-ea6d6153a1) [`openModal`](#u-c15232ca4f) [`poolName`](#u-e35b29381c) …+3<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-c1babf306b"></a>L1745 | 回调 | ↳ `TIERS.map(fn) callback(tier)` | （内联小回调） |  |
| <a id="u-d7772e1d20"></a>L1745 | 回调 | 　↳ `cards.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bb7c509c3c"></a>L1746–1755 | 回调 | ↳ `TIERS.map(fn) callback(tier, index)` | 生成概率表的一行：品质徽标 `rarityBadge(tier)`、该品质款数、品质概率 `formatPercent(odds[index])` 和单款概率 `formatPercent(probability / count)`；该品质款数为 0 时两个概率列都显示「—」。 |  |
| <a id="u-841fffe31e"></a>L1771–1825 | 函数 | `openBindModal()` | 打开「绑定账号」弹窗：表单 `#bindForm` 含邮箱、密码、确认密码，用于把当前游客存档绑定为可用邮箱密码登录的账号；`S.state` 为空时不弹。由「我的」页 `#bindButton` 触发，该按钮只对未注册的游客显示。 | → [`openModal`](#u-c15232ca4f) [`api`](#u-ae78fde3ef) [`applyServerState`](#u-32606e0b13) [`closeModal`](#u-f354bf2434) [`renderHeader`](#u-e89c24d99a) [`renderActiveView`](#u-6d15a21ec7) …+1<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-af0c8c5fc4"></a>L1791–1824 | 回调 | ↳ `async body.querySelector('#bindForm').addEventListener('submit') …(event)` | 绑定表单提交：校验邮箱和密码非空、两次密码一致、密码不少于 8 个字符，错误显示在 `#bindError`。通过后调用 `api('register', { email, password, player: S.state.player })`，再 `api('state', {})` 刷新存档，关弹窗、重绘头部与当前视图并 toast「账号已绑定。」；失败显示 `error.message`，`finally` 重新启用 `#bindSubmit`。 |  |
| <a id="u-eff18a47b8"></a>L1827–1836 | 函数 | `async maybeReloadAfterError()` | 异步的「出错后重新拉状态」辅助：`S.state` 为空直接返回，否则 POST `./api/state`，用 `applyServerState` 更新后调用 `renderHeader()` 和 `renderActiveView()`；请求失败被静默吞掉（保留原错误提示，不走 `handleApiError`）。目前仓库内没有任何调用点，属于遗留的未使用函数，功能与 `refreshState` 基本重复。 | → [`applyServerState`](#u-32606e0b13) [`api`](#u-ae78fde3ef) [`renderHeader`](#u-e89c24d99a) [`renderActiveView`](#u-6d15a21ec7) |
| <a id="u-0624015be4"></a>L1838–1859 | 函数 | `openDrawConfirm(mode, count = 1)` | 打开抽卡二次确认弹层 `#drawConfirm`：`S.state` 为空或 `S.busy` 时不动作；`mode === 'single'` 固定 1 抽，否则取 `count`（至少 1）。余额不足总价（`costFor()` × 抽数）时 toast「缘元不足，还差 N」，混盒池且 `mixedLeft()` 小于抽数时 toast「混盒池剩余次数不足。」并返回。校验通过后把 `{ mode, count }` 写入 `S.pendingDraw`，填写标题「抽 N 盒」、卡池名、消耗和抽完剩余，关闭余额气泡，显示弹层并聚焦 `#drawConfirmOk`，同时调 `preloadReveal()` 预取 3D 开盒的代码；由 `#singleBtn`、`#tenBtn`、`#manyBtn` 点击触发。 | → [`costFor`](#u-953a0dd033) [`showToast`](#u-75521c433c) [`mixedLeft`](#u-dad14befc5) [`poolName`](#u-e35b29381c) [`closeBalancePopover`](#u-6ed197b1e1) [`preloadReveal`](#u-d8757ed9a2)<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-5a62149e7d"></a>L1861–1864 | 函数 | `closeDrawConfirm()` | 关闭抽卡确认弹层：把 `S.pendingDraw` 置为 `null` 并给 `#drawConfirm` 加 `hidden` 类。被关闭/取消按钮、点击遮罩、Esc、`confirmPendingDraw`、`setView`（切到非 `draw` 视图时）和 `showEntry` 调用。 | ← [`paintView`](#u-100747231a) [`showEntry`](#u-bbbb1bc7ff) [`confirmPendingDraw`](#u-0400fd3fcb) [`initEvents`](#u-b0bca151d1) [`closeTopLayer`](#u-7ab0cf19a9) |
| <a id="u-0400fd3fcb"></a>L1866–1872 | 函数 | `confirmPendingDraw()` | `#drawConfirmOk` 的点击处理：取出 `S.pendingDraw`，为空或 `S.busy` 时返回；先 `closeDrawConfirm()`，再调用 `performDraw`——`mode === 'many'` 时传 `{ count: pending.count }`（十连/百连），否则 `performDraw(pending.mode)`（单抽），由后者 POST `./api/draw`。 | → [`closeDrawConfirm`](#u-5a62149e7d) [`performDraw`](#u-ef948df574) |
| <a id="u-30ca1b20ec"></a>L1874–1876 | 函数 | `nativeFullscreenElement()` | 返回当前浏览器原生全屏元素：`document.fullscreenElement \|\| document.webkitFullscreenElement \|\| null`，兼容 WebKit 前缀；全屏相关函数用它判断是否处于原生全屏。 | ← [`syncFullscreenUi`](#u-19920f99f8) [`enterImmersive`](#u-233b90ea39) [`leaveFullscreenForEntry`](#u-e2990144b1) [`toggleFullscreen`](#u-518911dc1c) |
| <a id="u-19920f99f8"></a>L1878–1890 | 函数 | `syncFullscreenUi()` | 把全屏状态同步到界面：处于原生全屏时移除 `<html>` 的 `immersive` 类；原生全屏或沉浸模式任一生效就给 `<html>` 切上 `expanded-view` 类（供 CSS 调整顶栏等布局）；并更新 `#fullscreenButton` 的 `aria-pressed`、`aria-label`、`title`（「进入全屏」/「退出全屏」/「退出沉浸模式」）。在 `fullscreenchange`、`webkitfullscreenchange` 事件、`initEvents` 初始化以及各全屏切换函数末尾调用。 | → [`nativeFullscreenElement`](#u-30ca1b20ec)<br>← [`enterImmersive`](#u-233b90ea39) [`exitImmersive`](#u-2b970a85c2) [`leaveFullscreenForEntry`](#u-e2990144b1) [`toggleFullscreen`](#u-518911dc1c) [`initEvents`](#u-b0bca151d1) |
| <a id="u-233b90ea39"></a>L1892–1897 | 函数 | `enterImmersive()` | 原生全屏不可用或请求失败时的降级方案：若已处于原生全屏或 `<html>` 已有 `immersive` 类则不动作；否则给 `<html>` 加 `immersive` 类（纯 CSS 的伪全屏布局），调用 `syncFullscreenUi()` 并 toast「浏览器未开启全屏，已切换到沉浸模式。再点一次可退出。」。 | → [`nativeFullscreenElement`](#u-30ca1b20ec) [`syncFullscreenUi`](#u-19920f99f8) [`showToast`](#u-75521c433c)<br>← [`toggleFullscreen`](#u-518911dc1c) [`initEvents`](#u-b0bca151d1) |
| <a id="u-2b970a85c2"></a>L1899–1902 | 函数 | `exitImmersive()` | 退出沉浸模式：移除 `<html>` 的 `immersive` 类并调用 `syncFullscreenUi()`。由 `toggleFullscreen`（沉浸模式下再次点击全屏按钮）和全局 Esc 处理调用。 | → [`syncFullscreenUi`](#u-19920f99f8)<br>← [`toggleFullscreen`](#u-518911dc1c) [`initEvents`](#u-b0bca151d1) |
| <a id="u-e2990144b1"></a>L1904–1916 | 函数 | `leaveFullscreenForEntry()` | 回到登录入口页时强制收起全屏：移除 `<html>` 的 `immersive` 类，若处于原生全屏则尽力调用 `document.exitFullscreen` / `webkitExitFullscreen`（同步异常和 Promise 拒绝都被吞掉），最后 `syncFullscreenUi()`。只被 `showEntry` 调用。 | → [`nativeFullscreenElement`](#u-30ca1b20ec) [`syncFullscreenUi`](#u-19920f99f8)<br>← [`showEntry`](#u-bbbb1bc7ff) |
| <a id="u-fe93ad2069"></a>L1910 | 回调 | ↳ `result.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-518911dc1c"></a>L1918–1944 | 函数 | `async toggleFullscreen()` | `#fullscreenButton` 的点击处理（async），用模块级标志 `fullscreenPending` 防止重入。已在沉浸模式则 `exitImmersive()`；要进入全屏但缺少 `requestFullscreen`/`exitFullscreen`（含 `webkit` 前缀）或 `document.fullscreenEnabled === false` 时降级为 `enterImmersive()`；否则对 `document.documentElement` 进入或退出原生全屏。进入失败时降级到沉浸模式，退出失败且仍在全屏时 toast「请用系统返回键或 Esc 退出全屏。」，`finally` 中复位标志并 `syncFullscreenUi()`。 | → [`exitImmersive`](#u-2b970a85c2) [`nativeFullscreenElement`](#u-30ca1b20ec) [`enterImmersive`](#u-233b90ea39) [`showToast`](#u-75521c433c) [`syncFullscreenUi`](#u-19920f99f8) |
| <a id="u-b0bca151d1"></a>L1946–2175 | 函数 | `initEvents()` | 一次性绑定整个页面的事件，只在 `boot()` 中调用一次。覆盖：登录/注册页签与表单提交、游客进入、找回密码；全屏按钮与 `fullscreenchange` 系列事件；抽卡结果 `#results`、仓库 `#inventoryList`、图鉴 `#collectionGrid`、展示位 `#collectionShowcase` 的事件委托；抽卡确认弹层；余额气泡、主题切换（「我的」页与登录页各一个，没自己选过时还跟随系统明暗变化）、导航栏、「我的」页各行与二级页返回按钮；首页轮播的指针拖拽翻页；公告/活动列表；卡池按钮、单抽/十连/百连、自动售卖、概率、本池图鉴入口 `#drawCodexBtn`（把图鉴切到当前卡池再打开）、绑定账号、删除游客、退出登录；通用模态框与全局 Esc。同时启动两个永不清除的 `setInterval`（每 5500ms 轮播自动翻页、每 1000ms 调 `updateRotationCountdown` 刷新卡池轮换倒计时）；函数体内还定义了局部函数 `openResultViewer`（打开某条抽卡结果的 3D 检视器）和 `endGuideDrag`（结束轮播拖拽并决定翻到哪张）。 | → [`setAuthMode`](#u-4ff32dd4da) [`enterImmersive`](#u-233b90ea39) [`syncFullscreenUi`](#u-19920f99f8) [`setView`](#u-f98eaaa20d) [`openResultViewer`](#u-ddcef24c5d) [`openInventoryViewer`](#u-11d7d8b746) …+26<br>← [`boot`](#u-f4d63666b2) |
| <a id="u-d8d66ebeec"></a>L1947 | 回调 | ↳ `refs.authLoginTab.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-42aaa15172"></a>L1948 | 回调 | ↳ `refs.authRegisterTab.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-91610a0e54"></a>L1956–1958 | 回调 | ↳ `document.addEventListener('webkitfullscreenerror') callback(event)` | `document` 的 `webkitfullscreenerror` 回调：出错目标是 `document.documentElement` 或 `document` 时调用 `enterImmersive()`，即 WebKit 拒绝全屏请求后自动降级到沉浸模式。 |  |
| <a id="u-ddcef24c5d"></a>L1961–1973 | 函数 | ↳ `openResultViewer(index)` | `initEvents` 内的局部函数：按下标取 `S.lastResults[index]`，用 `result.key` 在 `S.cardMap` 查卡牌，然后 `openItemViewer(card, result.drawn, …)` 打开 3D 通行证查看器。`result.auto_sold > 0` 时传 `owned: false` 且备注「本张开出后已自动售卖」，否则不带备注；`boxLabel` 为「第 N 抽」（取 `draw_number`，缺省 1）。结果或卡牌不存在时静默返回。 | → [`openItemViewer`](#u-24476dec06)<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-11388809f9"></a>L1975 | 回调 | ↳ `refs.drawWarehouseBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-7a80284618"></a>L1976–1979 | 回调 | ↳ `refs.results.addEventListener('click') callback(event)` | `#results`（抽卡结果列表）的点击委托：点中 `.pass-tile` 时用其 `data-result-index` 调 `openResultViewer` 打开该结果的 3D 查看器。 |  |
| <a id="u-adddb11ba2"></a>L1980–1986 | 回调 | ↳ `refs.results.addEventListener('keydown') callback(event)` | `#results` 的 `keydown` 委托（键盘可达性）：焦点在 `.pass-tile` 上按 `Enter` 或空格时 `preventDefault()` 并调用 `openResultViewer(Number(card.dataset.resultIndex))`，其他按键忽略。 |  |
| <a id="u-2189525834"></a>L1987–1990 | 回调 | ↳ `refs.inventoryList.addEventListener('click') callback(event)` | `#inventoryList`（仓库列表）的点击委托：点中 `.pass-tile` 时用其 `data-instance-id` 调 `openInventoryViewer`。 |  |
| <a id="u-a05815c495"></a>L1991–1997 | 回调 | ↳ `refs.inventoryList.addEventListener('keydown') callback(event)` | `#inventoryList` 的 `keydown` 委托：焦点在 `.pass-tile` 上按 `Enter` 或空格时 `preventDefault()` 并调用 `openInventoryViewer(card.dataset.instanceId)`。 |  |
| <a id="u-da4b540466"></a>L1998–2001 | 回调 | ↳ `refs.collectionGrid.addEventListener('click') callback(event)` | `#collectionGrid`（图鉴网格）的点击委托：点中形态按钮 `.dex-form` 时以其 `data-card-key` 调 `openCodexFormViewer`（有持有实例则展示成色最好的一张，否则以「图鉴预览」方式打开）。 |  |
| <a id="u-5469175000"></a>L2002–2011 | 回调 | ↳ `refs.collectionShowcase.addEventListener('click') callback(event)` | `#collectionShowcase`（图鉴页展示位面板）的点击委托，按最近的 `[data-showcase-action]` 分发：`view`→`openShowcaseViewer()`，`pick`→`openShowcasePicker()`，`share`→`copyShowcaseLink()`，`reset`→`saveShowcase(null)`（POST `./api/showcase` 恢复自动展示），`draw`→`setView('draw')`。 |  |
| <a id="u-18cf01b740"></a>L2013 | 回调 | ↳ `button.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-e8b3cc62e1"></a>L2017–2019 | 回调 | ↳ `refs.drawConfirm.addEventListener('click') callback(event)` | `#drawConfirm` 的点击回调：仅当 `event.target` 就是遮罩层本身时调用 `closeDrawConfirm()`，点击弹层内部内容不会关闭。 |  |
| <a id="u-60f36560f9"></a>L2021 | 回调 | ↳ `refs.balanceButton.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-8c49343a86"></a>L2024–2026 | 回调 | ↳ `systemDark.addEventListener('change') callback()` | 系统明暗变了：玩家没自己选过主题就跟着换，不写进存储。 |  |
| <a id="u-5066e39f01"></a>L2027–2029 | 回调 | ↳ `document.addEventListener('click') callback(event)` | `document` 级点击回调：点击位置不在 `#balanceWrap` 内时调用 `closeBalancePopover()`，实现余额气泡「点外部即关闭」。 |  |
| <a id="u-def8b5bd79"></a>L2031–2033 | 回调 | ↳ `refs.navLinks.forEach(fn) callback(link)` | 遍历导航栏的 `.tab-link`，点击时切换到对应视图。 |  |
| <a id="u-f559e7198c"></a>L2032 | 回调 | 　↳ `link.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-273d349201"></a>L2034–2042 | 回调 | ↳ `refs.viewMe.addEventListener('click') callback(event)` | 「我的」页点击委托：带 `data-view` 的行切换视图，带 `data-action` 的行分别打开编辑资料、签到与低保、自动售卖、概率表弹窗，`app` 一行交给 `updater.open()` 下载安装包或检查更新。 |  |
| <a id="u-f649820088"></a>L2044–2056 | 函数 | ↳ `endGuideDrag(cancelled, event)` | 首页轮播拖拽的收尾函数（`initEvents` 内的局部箭头函数）。没有进行中的 `guideDrag` 或传入事件的 `pointerId` 不匹配时忽略；否则清空 `guideDrag`、移除 `.guide-carousel` 的 `dragging` 类。未取消且拖拽已激活时：位移 `\|dx\|` 达到 `Math.max(42, 视口宽度 × 0.14)` 就向左拖翻下一张、向右拖翻上一张，并把 `guideAutoHoldUntil` 设为当前时间 +6500ms 以暂停自动轮播；最后 `showGuideSlide(target)` 翻页或回弹归位。 | → [`showGuideSlide`](#u-c07b7b76f4)<br>← [`initEvents`](#u-b0bca151d1) |
| <a id="u-7e3820ce3c"></a>L2057–2069 | 回调 | ↳ `refs.guideViewport.addEventListener('pointerdown') callback(event)` | `.guide-carousel-viewport` 的 `pointerdown` 回调：仅在已登录（`S.state`）、`S.view === 'guide'` 且没有进行中拖拽时开始记录；忽略鼠标非左键以及落在 `button, a` 上的按下（保留按钮点击）。初始化模块级 `guideDrag = { id, startX, startY, dx: 0, width, active: false }`，其中 `width` 取视口的 `getBoundingClientRect().width`。 |  |
| <a id="u-c00264af28"></a>L2070–2087 | 回调 | ↳ `window.addEventListener('pointermove') callback(event)` | `window` 的 `pointermove` 回调（以 `{ passive: false }` 注册）：只处理与 `guideDrag.id` 匹配的指针。拖拽未激活时，纵向位移大于横向且超过 10px 判定为页面滚动并 `endGuideDrag(true, event)` 取消；横向不足 6px 不处理，达到后置 `drag.active = true` 并给 `.guide-carousel` 加 `dragging` 类。激活后更新 `drag.dx`，把 `#guideTrack` 的 `transform` 设为 `translateX(calc(-当前页×100% + dx px))` 实现跟手，并在事件可取消时 `preventDefault()`。 |  |
| <a id="u-ce11c04a9a"></a>L2088–2093 | 回调 | ↳ `window.addEventListener('pointerup') callback(event)` | `window` 的 `pointerup` 回调：对匹配 `guideDrag.id` 的指针用抬起位置更新最终 `drag.dx`，再调用 `endGuideDrag(false, event)` 结算是否翻页。 |  |
| <a id="u-5d79d1d897"></a>L2094–2096 | 回调 | ↳ `window.addEventListener('pointercancel') callback(event)` | `window` 的 `pointercancel` 回调：指针与当前 `guideDrag` 匹配时调用 `endGuideDrag(true, event)` 取消拖拽并让轮播回到当前页。 |  |
| <a id="u-b8c939c7ef"></a>L2097–2099 | 回调 | ↳ `window.addEventListener('blur') callback()` | `window` 的 `blur` 回调：窗口失焦时若有进行中的轮播拖拽，就 `endGuideDrag(true)` 取消，避免拖拽状态卡住。 |  |
| <a id="u-feeed827fa"></a>L2100–2107 | 回调 | ↳ `refs.guideTrack.addEventListener('click') callback(event)` | `#guideTrack` 的点击委托：点中带 `data-slide-index` 的轮播按钮后取 `GUIDE_SLIDES[index]`；`slide.action` 有值时 `setView(slide.action)` 跳到对应视图，否则 `openGuideInfo(slide.title, slide.detail \|\| slide.desc)` 弹出说明模态框。 |  |
| <a id="u-89919fc002"></a>L2108–2113 | 回调 | ↳ `refs.noticeList.addEventListener('click') callback(event)` | `#noticeList` 的点击委托：按 `data-notice-index` 取 `GUIDE_NOTICES` 中的公告，调用 `openGuideInfo` 弹出标题为「`kind` · `title`」、正文为 `notice.detail` 的详情。 |  |
| <a id="u-7f1a794cca"></a>L2114–2120 | 回调 | ↳ `refs.eventList.addEventListener('click') callback(event)` | `#eventList` 的点击委托：按 `data-event-index` 取 `GUIDE_EVENTS` 中的活动，`action` 为 `welfare` 时调用 `openWelfare`，其余调用 `openGuideInfo` 展示 `period` 与 `detail`。 |  |
| <a id="u-9e7fae69bf"></a>L2124–2129 | 回调 | ↳ `window.setInterval(fn) callback()` | 每 5500ms 触发一次的首页轮播自动翻页回调：仅当已登录且 `S.view === 'guide'`、没有进行中的拖拽、当前时间已过 `guideAutoHoldUntil`、且 `#modal` 未打开时，调用 `showGuideSlide(S.guideSlide + 1)`（内部取模循环）。定时器从不清除。 |  |
| <a id="u-07376cf1b8"></a>L2132–2136 | 回调 | ↳ `refs.poolList.addEventListener('click') callback(event)` | `#poolList` 的点击委托：点中 `button[data-series]` 卡池页签时调用 `selectPool(Number(button.dataset.series))`（`0` 为混盒池，其余为每日精选的期号）。 |  |
| <a id="u-93e147cea4"></a>L2138 | 回调 | ↳ `refs.singleBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-b4ddb8b815"></a>L2139 | 回调 | ↳ `refs.tenBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-c070d000e5"></a>L2140 | 回调 | ↳ `refs.manyBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-136b091c8a"></a>L2144–2148 | 回调 | ↳ `refs.drawCodexBtn.addEventListener('click') callback()` | `#drawCodexBtn`（抽卡页的图鉴入口）点击回调：把 `S.collectionIssue` 设为当前卡池期号 `String(S.selectedSeries)`，置 `S.collectionSelectBuilt = false` 让期号下拉重建并选中该期，然后 `setView('collection')`。 |  |
| <a id="u-87043ba2d4"></a>L2150–2152 | 回调 | ↳ `refs.bindButton.addEventListener('click') callback()` | `#bindButton` 点击回调：用 `openBindModal()` 打开游客绑定邮箱账号的弹窗。 |  |
| <a id="u-fd258723df"></a>L2153–2155 | 回调 | ↳ `refs.deleteGuestButton.addEventListener('click') callback()` | `#deleteGuestButton` 点击回调：用 `openDeleteGuestModal()` 打开删除游客存档的确认弹窗。 |  |
| <a id="u-7d7a35c07f"></a>L2158–2161 | 回调 | ↳ `refs.collectionIssue.addEventListener('change') callback()` | `#collectionIssue` 下拉框的 `change` 回调：把选中值写入 `S.collectionIssue`（`'0'` 表示全部来源）并调用 `renderCollectionView()` 按期号重新渲染图鉴。 |  |
| <a id="u-7195caedf9"></a>L2164–2166 | 回调 | ↳ `refs.modal.addEventListener('click') callback(event)` | `#modal` 的点击回调：仅当 `event.target` 是遮罩层本身时调用 `closeModal()`（隐藏并清空 `#modalBody`），点击弹窗内容不关闭。 |  |
| <a id="u-6936c2b854"></a>L2167–2174 | 回调 | ↳ `document.addEventListener('keydown') callback(event)` | `document` 级 `keydown` 回调，只处理 `Escape`：先用 `closeTopLayer` 关掉最上面的一层；没有可关的且处于沉浸模式时，`preventDefault()` 后 `exitImmersive()`。 |  |
| <a id="u-7ab0cf19a9"></a>L2178–2186 | 函数 | `closeTopLayer()` | 关掉最上面的一层并返回是否关了：依次检查抽卡确认框、通用弹窗、余额浮层、股市（下单抽屉、全屏图表、手机上的个股详情）、农庄串门、抽卡结果面板。Esc 和返回键共用。 | → [`closeDrawConfirm`](#u-5a62149e7d) [`closeModal`](#u-f354bf2434) [`closeBalancePopover`](#u-6ed197b1e1) [`closeDrawResults`](#u-ae39a88f6d)<br>← [`initEvents`](#u-b0bca151d1) [`handleBack`](#u-2be7f1aa8e) |
| <a id="u-2be7f1aa8e"></a>L2189–2200 | 函数 | `handleBack()` | 返回的统一处理，安卓 APP 的返回键（挂在 `window.arkBack` 上）和浏览器后退（`catchBrowserBack`）都走这里：依次关闭 3D 检视器、点开盒动画的 `.rv-skip`（第一次跳过，第二次关闭）、关掉最上面的一层，再从二级页回到来源页、从其他页回到首页。返回 `false` 表示已在首页或未登录，由 APP 或浏览器自己处理。 | → [`closeCardViewer`](#u-4f019740cb) [`closeTopLayer`](#u-7ab0cf19a9) [`setView`](#u-f98eaaa20d)<br>← [`catchBrowserBack`](#u-6dd6b9f6d0) |
| <a id="u-6dd6b9f6d0"></a>L2206–2219 | 函数 | `catchBrowserBack()` | 让手机浏览器的后退手势先走 `handleBack`：登录后第一次点击时往历史里压一条记录，后退时拦下来处理，处理了就再压一条，没处理就让下一次后退真正离开。APP 里由外壳处理返回，不启用。 | → [`handleBack`](#u-2be7f1aa8e) [`arm`](#u-64385e03c7)<br>← [`boot`](#u-f4d63666b2) |
| <a id="u-64385e03c7"></a>L2208–2212 | 函数 | ↳ `arm()` | 往浏览器历史里压一条记录，已经压过就跳过。 | ← [`catchBrowserBack`](#u-6dd6b9f6d0) |
| <a id="u-7fee11b101"></a>L2213–2216 | 回调 | ↳ `window.addEventListener('popstate') callback()` | 浏览器后退时触发：交给 `handleBack`，处理了就重新压一条记录。 |  |
| <a id="u-2853b49fa8"></a>L2218 | 回调 | ↳ `document.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-ae39a88f6d"></a>L2221–2224 | 函数 | `closeDrawResults()` | 关闭抽卡结果面板：置 `S.resultsOpen = false` 并给 `#drawResultsPanel` 加 `hidden` 类，不清空 `S.lastResults`。由 `#drawResultsClose` 点击和全局 Esc 调用。 | ← [`closeTopLayer`](#u-7ab0cf19a9) |
| <a id="u-6cbbbb5854"></a>L2226–2247 | 函数 | `async cleanupLegacyWorkers()` | 尽力清理旧版离线缓存残留：注销 scope 含 `/_v024/minigames/pass/` 的所有 Service Worker 注册，并删除名称匹配 `/pelican\|ri-pass/i` 的 Cache Storage 条目；两步各自 try/catch，失败静默。在 `boot()` 中不 `await` 地调用。 | ← [`boot`](#u-f4d63666b2) |
| <a id="u-f7655ee276"></a>L2231 | 回调 | ↳ `registrations .filter(fn) callback(registration)` | （内联小回调） |  |
| <a id="u-5f139c5a21"></a>L2232 | 回调 | ↳ `registrations .filter((registration) => registration.scope.…(registration)` | （内联小回调） |  |
| <a id="u-d3e36e5a16"></a>L2241 | 回调 | ↳ `keys .filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-69dca9f4a9"></a>L2242 | 回调 | ↳ `keys .filter((key) => /pelican\|ri-pass/i.test(key)) .map(fn…(key)` | （内联小回调） |  |
| <a id="u-f4d63666b2"></a>L2249–2318 | 函数 | `async boot()` | 页面启动入口（async）：把 `handleBack` 挂到 `window.arkBack`，在安卓 APP 里给 `<html>` 加 `in-app` 类；用 `applyTheme(readStoredTheme(), false)` 定主题（玩家选过的优先，否则跟随系统），用 `createTabGlide` 建导航滑块 `moveTab`，`ensureDeviceId()` 生成/同步设备 ID（localStorage `ark-device-id` 与 cookie `ark_device_id`），再依次创建股市 `marketView`、农庄 `farmView`、抽卡页待机盒子 `drawStage`、首页 `homeView` 和更新 `updater` 五个控制器，然后 `initEvents()`、浏览器里 `catchBrowserBack()`、`cleanupLegacyWorkers()`。随后 POST `./api/session` 探测会话：`probe.authenticated` 为真则 `loadSession()` 进入游戏；否则按 `probe.reason`（`guest_device`、`device_missing`、`expired`）选提示文案并 `showEntry(message)` 显示登录页。请求抛错时也显示登录页，且状态码不是 401 时再 toast 错误信息（缺省「无法连接服务器。」）。最后调用 `updater.check()` 检查更新。 | → [`applyTheme`](#u-29c9c9725a) [`readStoredTheme`](#u-ba82adff8e) [`createTabGlide`](#u-b23458d59f) [`ensureDeviceId`](#u-8b7b84cd82) [`createMarketView`](#u-94ef03f7dd) [`createFarmView`](#u-17d65e6a7a) …+10<br>← [`boot()`](#u-03ebca3e06) |
| <a id="u-49146643af"></a>L2263 | 函数 | ↳ `onAuthError(error)` | `createMarketView` 的回调：把 401 等错误交给 `handleApiError`，回到登录页。 | → [`handleApiError`](#u-3bec46e394) |
| <a id="u-0b0c212e2f"></a>L2272 | 函数 | ↳ `onAuthError(error)` | `createHomeView` 的回调：把 401 等错误交给 `handleApiError`，回到登录页。 | → [`handleApiError`](#u-3bec46e394) |
| <a id="u-dc0183fe75"></a>L2280 | 函数 | ↳ `onAuthError(error)` | `createFarmView` 的回调：把 401 等错误交给 `handleApiError`，回到登录页。 | → [`handleApiError`](#u-3bec46e394) |
| <a id="u-352171342e"></a>L2281–2283 | 函数 | ↳ `openMarket(symbol)` | `createHomeView` 的回调：切到股市视图，传了标的代码时等页面画好再选中它。 | → [`setView`](#u-f98eaaa20d) |
| <a id="u-ed2ab2c659"></a>L2282 | 函数 | 　↳ `after()` | 切到股市页之后选中传入的标的，没传就不动。 | ← [`swap`](#u-aca98de728) |
| <a id="u-99b42169f8"></a>L2284 | 函数 | ↳ `openView(view)` | `createHomeView` 的回调：按名字切换视图。 | → [`setView`](#u-f98eaaa20d) |
| <a id="u-76b8ea517c"></a>L2295 | 函数 | ↳ `canPrompt()` | 给 `createUpdater` 的判断：请求进行中，或有弹窗、抽卡确认框、开卡动画、3D 检视器打开时，不弹更新提示。 | → [`isCardViewerOpen`](#u-4dd1514a1e) |
| <a id="u-03ebca3e06"></a>L2320 | 语句 | `boot()` | 模块顶层语句：脚本加载后立即调用 `boot()` 启动整个前端，未 `await` 也没有 `.catch`。`boot` 内只有会话探测 `api('session')` / `loadSession()` 包在 try/catch 里；`readStoredTheme()`、`ensureDeviceId()`、`initEvents()`、`cleanupLegacyWorkers()` 在 try 之外，其中 `initEvents()` 若同步抛错（例如某个 `refs` 元素缺失）会成为未处理的 Promise 拒绝，页面停在启动画面。 | → [`boot`](#u-f4d63666b2) |

### `public/_v024/minigames/pass/avatar.js` <a id="f-b0f5c85047"></a>

> 头像组件：有上传就用图片，否则显示一个字。导出 `avatarElement` 和 `avatarHtml`，被 `app.js`、`profile-edit.js`、`farm.js`、`market.js`、`showcase.js` 使用。

- 类型 js · 25 行 · 868 字节 · blob `84aea885bb` · 解析：acorn (module) · 索引单元 4
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/farm.js`](#f-0a49d755a6)、[`public/_v024/minigames/pass/market.js`](#f-010ff28e7d)、[`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)

**导出**：[`avatarElement`](#u-03d8ab0c66)、[`avatarHtml`](#u-a09ab1c6cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-00c901fb9d"></a>L2 | const | `TOKEN` | 头像编号的合法格式，不符合就不拼图片地址。 |  |
| <a id="u-1f9703d756"></a>L4–7 | 函数 | `glyphOf(label)` | 没有头像图片时显示的字：显示名去掉 `PASS-` 后的第一个字符，空的用「缘」。 | ← [`avatarElement`](#u-03d8ab0c66) |
| <a id="u-03d8ab0c66"></a>L9–23 | 函数 | `avatarElement({ label, avatar } = {}, glyph = glyphOf(label))` | 创建头像元素 `.avatar`：底下是一个字，有合法编号时上面盖 `./api/avatar/<编号>` 的图片，图片加载失败会自己移除露出字。`glyph` 可以指定显示的字。 | → [`glyphOf`](#u-1f9703d756)<br>← [`renderHeader`](#u-e89c24d99a) [`avatarHtml`](#u-a09ab1c6cc) [`showFace`](#u-cc8ebc5e38) |
| <a id="u-a09ab1c6cc"></a>L25 | 函数 | `avatarHtml(owner, glyph)` | `avatarElement` 的 HTML 字符串版，供拼接模板的地方使用；文字已由 DOM 转义。 | → [`avatarElement`](#u-03d8ab0c66)<br>← [`friendRow`](#u-e9d6dafff1) [`renderSocial`](#u-2aa7a99956) [`list`](#u-a07f05bc5e) [`load`](#u-b5f37e92d0) |

### `public/_v024/minigames/pass/box-art.js` <a id="f-d0ed9ca401"></a>

> 盒子、挂带、布标和通行证两面的印刷面，全部用 canvas 现画（通行证正面用卡面图）。导出盒子尺寸 `PACK`/`CASE`/`TEAR`、盒色 `coatOf`、各盒面与盒墙图、`strapArt`/`labelArt`/`passRear`/`passFront`、把卡面拆成几层的 `passLayers`、光栅另一面的 `passPair`、`artFonts` 和 `raysUrl`；被 `unbox.js`、`pass-model.js`、`reveal.js`、`draw-stage.js`、`app.js` 导入。

- 类型 js · 790 行 · 33,226 字节 · blob `5c1fcdcc60` · 解析：acorn (module) · 索引单元 90
- 被引用：[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)
- 引用：[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导出**：[`PACK`](#u-7fd3617c5f)、[`CASE`](#u-fb5b0d9b8b)、[`TEAR`](#u-cd9dc7e44c)、[`coatOf`](#u-d8d126a0b1)、[`artFonts`](#u-d33f14a4ca)、[`packFront`](#u-b59c662c74)、[`packRear`](#u-09ba85b917)、[`packSide`](#u-7258fc6c51)、[`toothAt`](#u-af2035f520)、[`packTop`](#u-a31b66b479)、[`innerFlap`](#u-1f6d140d65)、[`caseTop`](#u-4679867d5c)、[`caseFront`](#u-93c1a12423)、[`caseSide`](#u-da8e6d00fb)、[`caseInside`](#u-1c16e894da)、[`foilFlat`](#u-a8c72b837d)、[`wallPackUrls`](#u-be31cbeb71)、[`packUrl`](#u-f907049fda)、[`strapArt`](#u-c081ef2494)、[`labelArt`](#u-9da28f4ee8)、[`passRear`](#u-e694bf2d35)、[`passPair`](#u-3556819121)、[`passLayers`](#u-742163c821)、[`passFront`](#u-4a542f33a8)、[`raysUrl`](#u-5e2d082e7b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3117d152dd"></a>L4 | const | `INK` | 印刷油墨的深黑色 `#17181b`。`surface` 把它设为新画布的默认填充和描边色，也是 `type`、`hatch` 的默认颜色。 |  |
| <a id="u-b40b16d6c7"></a>L5 | const | `PAPER` | 米白色 `#f3f3ef`，用作 `plate` 标签底、背面条码区底、塔徽里的留白，以及黑底和挂带上的反白文字、斜纹。 |  |
| <a id="u-b3974c697f"></a>L6 | const | `PRINT` | 盒面主印刷字体栈：自带的 `Pass Print` 优先，中文落到 `Pass Print SC`，再退到系统字体。`type` 的默认字体，`headline` 画期号也用它。 |  |
| <a id="u-7c6b29aba9"></a>L7 | const | `NARROW` | 窄体字体栈，以自带的 `Pass Narrow` 开头，用于 `RHODES ISLAND`、`CHOEARTH`、`ARKNIGHTS AUTHORIZATION` 等窄长英文字样。 |  |
| <a id="u-163e11c1a1"></a>L8 | const | `HAN` | 中文字体栈，以自带的 `Pass Print SC` 开头，用于标签上的「通行认证」「挂饰」和整盒正面的「亚克力挂饰」。 |  |
| <a id="u-7fd3617c5f"></a>L11 | const | `PACK` 键：`width` `height` `depth` | 单盒贴图的像素尺寸：宽 768、高 1396、厚 216，比例照实物。单盒各面都按它建画布，`unbox.js` 用 `depth` 换算齿的伸入量，`packUrl`、`wallPackUrls` 用它算缩略图高度。 |  |
| <a id="u-fb5b0d9b8b"></a>L13 | const | `CASE` 键：`width` `height` `depth` | 整盒（十连、百连用）贴图的像素尺寸：宽 1080、高 800、厚 790。`caseTop`、`caseFront`、`caseSide`、`caseInside` 按它建画布，`unbox.js` 用 `depth` 换算齿的伸入量。 |  |
| <a id="u-cd9dc7e44c"></a>L15 | const | `TEAR` 键：`pack` `case` | 易撕条在盒顶的起止位置，从后往前占进深的比例，`pack` 是单盒、`case` 是整盒。`packTop`、`caseTop` 按它画刀线，`unbox.js` 的 `SHAPES` 按它切分盒顶网格。 |  |
| <a id="u-a21266f94c"></a>L18–21 | const | `KNOWN` 键：`8` `28` `44` `47` `48` `49` `50` `52` | 照实物量出的盒色表：期号对应 `[盒身镭射纸色, 横条色]`，目前收 8、28、44、47–50、52 期。`coatOf` 优先查它，查不到再按期色推算。 |  |
| <a id="u-0db2ea8948"></a>L22 | const | `STRIPES` | 五种备选横条色。`coatOf` 里的 `pick` 从中挑与盒色色相拉得开的一种，只用于混盒池和 `KNOWN` 里没有的期数。 |  |
| <a id="u-1506a16af7"></a>L24 | const | `MIX` | 混盒池轮换用的八种盒身颜色，`coatOf` 按盒号循环取；`wallPackUrls` 也借它的长度决定生成八张盒面。 |  |
| <a id="u-5186af03a0"></a>L26 | 函数 | `channels(hex)` | 把 `#rrggbb` 拆成 `[r, g, b]` 三个 0–255 的整数，供 `hueOf` 使用；不支持三位简写。 | ← [`hueOf`](#u-027392d403) |
| <a id="u-a18854b6a8"></a>L26 | 回调 | ↳ `[1, 3, 5].map(fn) callback(at)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-027392d403"></a>L28–35 | 函数 | `hueOf(hex)` | 求 `#rrggbb` 颜色的色相（0–360 度）；三通道最大差小于 12 时当作灰色，返回 -1。`coatOf` 用它推算盒色、挑横条色。 | → [`channels`](#u-5186af03a0)<br>← [`coatOf`](#u-d8d126a0b1) [`pick`](#u-351739b519) |
| <a id="u-b910ca4d98"></a>L37–44 | 函数 | `fromHsl(hue, saturation, light)` | 把 HSL 转成 `#rrggbb`：`hue` 是角度，`saturation` 和 `light` 是 0–1。`coatOf` 用它按期色的色相生成饱和度、亮度固定的盒色。 | → [`part`](#u-8f5d55a1da)<br>← [`coatOf`](#u-d8d126a0b1) |
| <a id="u-8f5d55a1da"></a>L38–42 | 函数 | ↳ `part(n)` | `fromHsl` 的内部函数：按 HSL 公式算一个通道，返回两位十六进制；`n` 取 0、8、4 分别对应红、绿、蓝。 | ← [`fromHsl`](#u-b910ca4d98) |
| <a id="u-d8d126a0b1"></a>L47–62 | 函数 | `coatOf(pool, slot = 1)` | 决定一盒的镭射纸色和横条色，返回 `{ base, stripe }`。混盒池（`pool.number` 为 0）按 `slot`（从 1 起）在 `MIX` 八色里轮换；`KNOWN` 有的期数直接用实物色；其余按 `pool.tint` 的色相推算，黄色和灰白期色另有固定盒色。本文件各盒面函数和 `unbox.js` 用它上色，`app.js`、`draw-stage.js` 取 `base` 写进 CSS 变量 `--coat`。 | → [`pick`](#u-351739b519) [`hueOf`](#u-027392d403) [`fromHsl`](#u-b910ca4d98)<br>← [`renderPoolBar`](#u-a0c4c0dd9b) [`packFront`](#u-b59c662c74) [`packRear`](#u-09ba85b917) [`packSide`](#u-7258fc6c51) [`packTop`](#u-a31b66b479) [`caseTop`](#u-4679867d5c) …+7 |
| <a id="u-351739b519"></a>L48–55 | 函数 | ↳ `pick(base, seed)` | `coatOf` 的内部函数：给定盒色 `base`，从 `STRIPES` 里筛出色相拉得开的颜色，按 `seed` 取模选一种，返回 `{ base, stripe }`。 | → [`hueOf`](#u-027392d403)<br>← [`coatOf`](#u-d8d126a0b1) |
| <a id="u-818c8ad5f3"></a>L50–53 | 回调 | 　↳ `STRIPES.filter(fn) callback(color)` | `pick` 的筛选条件：横条色与盒色在色环上相差超过 60 度才保留；盒色是灰色（色相 -1）时全部保留。 |  |
| <a id="u-d33f14a4ca"></a>L65–72 | 函数 | `artFonts()` | 等 `Pass Print`、`Pass Narrow`、`Pass Print SC` 三种印刷字体加载好，最多等 1.5 秒；超时或加载失败也照常完成，画布改用后备字体。`reveal.js` 搭 3D 盒子时和 `draw-stage.js` 画待机盒面前会等它。 | ← [`passFront`](#u-4a542f33a8) [`show`](#u-68c3fdfb96) [`build`](#u-7cedb25832) |
| <a id="u-bf4e346fac"></a>L70 | 回调 | ↳ `` Promise.all([ document.fonts?.load(`900 100px "Pass Print"`…() `` | （内联小回调） |  |
| <a id="u-56d7f5423c"></a>L71 | 回调 | ↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-d7171e0006"></a>L74 | 注释 | `---------- 画笔 ----------` |  |  |
| <a id="u-63fec7964b"></a>L76–88 | 函数 | `surface(width, height, color)` | 新建指定尺寸的画布并返回 2D 上下文；给了 `color` 就先铺满底色，否则保持透明（透明处代表没有油墨的镭射纸）。填充和描边默认设为 `INK`。本文件所有贴图都从它开始。 | ← [`packFront`](#u-b59c662c74) [`packRear`](#u-09ba85b917) [`packSide`](#u-7258fc6c51) [`packTop`](#u-a31b66b479) [`innerFlap`](#u-1f6d140d65) [`caseTop`](#u-4679867d5c) …+12 |
| <a id="u-d2ba553007"></a>L91–107 | 函数 | `type(ctx, value, x, y, size, { font = PRINT, weight = 800, color = INK, align = 'left', width, slant = 0…)` | 写一行字的通用画笔，`x` 按 `align` 对齐，`y` 是基线，`size` 是字号。可选参数有字体、字重、颜色、字距 `spacing`、倾斜 `slant`、描边加粗线宽 `heavy`；给了 `width` 就把文字横向缩放到这个宽度。画完恢复上下文状态。 | ← [`choearth`](#u-e8cbd1115a) [`tower`](#u-8766038843) [`lockup`](#u-8c90f1ac3a) [`plate`](#u-c4e306ff30) [`barcode`](#u-7bd0b7b9e9) [`packFront`](#u-b59c662c74) …+8 |
| <a id="u-b7f7850c9f"></a>L110–120 | 函数 | `headline(ctx, value, x, y, width, height)` | 画大号期号：量出文字的实际左右边界和数字 0 的高度，再缩放到正好填满 `x, y, width, height` 给定的框。用于单盒正面、背面、盒顶和整盒正面。 | ← [`packFront`](#u-b59c662c74) [`packRear`](#u-09ba85b917) [`packTop`](#u-a31b66b479) [`caseFront`](#u-93c1a12423) |
| <a id="u-0b5876a7d0"></a>L122–126 | 函数 | `polygon(ctx, points)` | 往当前路径里加一个闭合多边形，`points` 是 `[x1, y1, x2, y2, …]` 平铺坐标；不负责 `beginPath` 和填充，由调用方处理。 | ← [`ticks`](#u-d0a060de7f) [`hatch`](#u-34a2166f66) [`wordmark`](#u-0222e02264) [`tower`](#u-8766038843) |
| <a id="u-d0a060de7f"></a>L129–143 | 函数 | `ticks(ctx, x, y, size)` | 在边长 `size` 的方框里画四道沿对角方向、朝向中心的短斜杠，两头削尖。用于单盒正面、侧面和整盒盒盖。 | → [`polygon`](#u-0b5876a7d0)<br>← [`packFront`](#u-b59c662c74) [`packSide`](#u-7258fc6c51) [`caseTop`](#u-4679867d5c) |
| <a id="u-34a2166f66"></a>L146–156 | 函数 | `hatch(ctx, x, y, width, height, pitch, color = INK)` | 在给定矩形里画一排 45° 斜杠并裁掉框外部分；`pitch` 是斜杠间距，每道宽为间距的 0.56，`color` 默认 `INK`。用于盒背、整盒各面、挂带和卡背。 | → [`polygon`](#u-0b5876a7d0)<br>← [`packRear`](#u-09ba85b917) [`caseTop`](#u-4679867d5c) [`caseFront`](#u-93c1a12423) [`caseSide`](#u-da8e6d00fb) [`strapArt`](#u-c081ef2494) [`passRear`](#u-e694bf2d35) |
| <a id="u-2ec3dcbdfb"></a>L159–167 | const | `WORDMARK` | 「明日方舟」标准字的粗笔画，每项是一个多边形的平铺坐标，坐标系宽 890、高 415；由 `wordmark` 填充。 |  |
| <a id="u-1a1fe9b625"></a>L168–171 | const | `HAIRLINES` | 「明日方舟」标准字的细笔画，每项是一条线段 `[x1, y1, x2, y2]`，与 `WORDMARK` 同一坐标系；由 `wordmark` 描线。 |  |
| <a id="u-0222e02264"></a>L174–197 | 函数 | `wordmark(ctx, x, y, width)` | 画「明日方舟」标准字：填充 `WORDMARK` 粗笔、描 `HAIRLINES` 细笔，再加左右两道斜线和底部横条。`x, y` 是左上角，`width` 是整体宽度，高度按比例缩放。用于单盒正面、整盒盒盖和正面。 | → [`polygon`](#u-0b5876a7d0)<br>← [`packFront`](#u-b59c662c74) [`caseTop`](#u-4679867d5c) [`caseFront`](#u-93c1a12423) |
| <a id="u-0774763fcc"></a>L179 | 回调 | ↳ `WORDMARK.forEach(fn) callback(points)` | （内联小回调） |  |
| <a id="u-e8cbd1115a"></a>L200–236 | 函数 | `choearth(ctx, x, y, width)` | 画朝陇山标志：左边是线描的兔耳小人，右边是圆角黑牌，`CHOEARTH` 用 `destination-out` 镂空，露出底下的镭射纸。`x, y` 定位，`width` 是整体宽度。用于单盒正面、整盒盒盖和正面；镂空会擦掉该处已有的像素。 | → [`type`](#u-d2ba553007)<br>← [`packFront`](#u-b59c662c74) [`caseTop`](#u-4679867d5c) [`caseFront`](#u-93c1a12423) |
| <a id="u-8766038843"></a>L239–269 | 函数 | `tower(ctx, x, y, width)` | 画罗德岛塔徽：塔身多边形、`PAPER` 色留白、两侧斜线和圆点，底部用衬线字写 `RHODES ISLAND`。`x, y` 是左上角，`width` 是整体宽度。用于盒背、布标和卡背。 | → [`polygon`](#u-0b5876a7d0) [`type`](#u-d2ba553007)<br>← [`packRear`](#u-09ba85b917) [`labelArt`](#u-9da28f4ee8) [`passRear`](#u-e694bf2d35) |
| <a id="u-8c90f1ac3a"></a>L272–281 | 函数 | `lockup(ctx, x, y, height)` | 画两行小字组合：左边加粗的 `RHODES` / `ISLAND`，中间竖线，右边 `ARKNIGHTS` / `AUTHORIZATION`。`height` 决定整体大小。用于单盒正面、单盒盒顶和整盒盒盖。 | → [`type`](#u-d2ba553007)<br>← [`packFront`](#u-b59c662c74) [`packTop`](#u-a31b66b479) [`caseTop`](#u-4679867d5c) |
| <a id="u-d619cc51ac"></a>L283 | 函数 | `two(number)` | 数字补零到两位。 | ← [`codeOf`](#u-7fd7411068) [`titleOf`](#u-f5aff4d4a2) [`packSide`](#u-7258fc6c51) |
| <a id="u-7fd7411068"></a>L284 | 函数 | `codeOf(pool)` | 返回期号的两位数字文本，混盒池返回 `MIX`；用于 `plate` 标签和 `barcode` 下方的编号。 | → [`two`](#u-d619cc51ac)<br>← [`plate`](#u-c4e306ff30) [`barcode`](#u-7bd0b7b9e9) |
| <a id="u-f5aff4d4a2"></a>L285 | 函数 | `titleOf(pool)` | 返回带井号的期号，如 `#08`，混盒池返回 `MIX`；作为 `headline` 大号期号的内容。 | → [`two`](#u-d619cc51ac)<br>← [`packFront`](#u-b59c662c74) [`packRear`](#u-09ba85b917) [`packTop`](#u-a31b66b479) [`caseFront`](#u-93c1a12423) |
| <a id="u-c4e306ff30"></a>L288–307 | 函数 | `plate(ctx, pool, x, y, width)` | 画白底黑框的标签：左格是期号，右格上行「通行认证 / 挂饰」、下行 `ARKNIGHTS`。按 475×131 的坐标绘制，再缩放到 `width`；混盒的 `MIX` 会用更小的字号。用于单盒正面和整盒盒盖。 | → [`codeOf`](#u-7fd7411068) [`type`](#u-d2ba553007)<br>← [`packFront`](#u-b59c662c74) [`caseTop`](#u-4679867d5c) |
| <a id="u-7bd0b7b9e9"></a>L310–319 | 函数 | `barcode(ctx, pool, x, y, width, height)` | 画装饰用条码：以期号为随机种子生成粗细、间隔不一的竖条，同一期每次结果相同，下方写 `YYZ-PASS-期号`。不是真实商品码，只用在 `packRear`。 | → [`next`](#u-abcfaaeb17) [`type`](#u-d2ba553007) [`codeOf`](#u-7fd7411068)<br>← [`packRear`](#u-09ba85b917) |
| <a id="u-abcfaaeb17"></a>L312 | 函数 | ↳ `next()` | `barcode` 的伪随机数：线性同余，每次更新 `seed` 并返回 0–1 的小数，保证同一期的条纹固定。 | ← [`barcode`](#u-7bd0b7b9e9) |
| <a id="u-0a9394078b"></a>L321 | 注释 | `---------- 单盒 ----------` |  |  |
| <a id="u-b59c662c74"></a>L324–340 | 函数 | `packFront(pool, slot)` | 画单盒正面并返回画布：短斜杠、大号期号、标准字、朝陇山标志、两行小字、横条、标签和版权字样。没有底色，透明处由 `unbox.js` 的着色器或 `foilFlat` 补镭射纸。`slot` 是盒号，只影响混盒池的横条色。 | → [`coatOf`](#u-d8d126a0b1) [`surface`](#u-63fec7964b) [`ticks`](#u-d0a060de7f) [`headline`](#u-b7f7850c9f) [`titleOf`](#u-f5aff4d4a2) [`wordmark`](#u-0222e02264) …+4<br>← [`wallPackUrls`](#u-be31cbeb71) [`packUrl`](#u-f907049fda) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-09ba85b917"></a>L343–378 | 函数 | `packRear(pool, slot)` | 画单盒背面并返回画布：左上圆形镭射贴、期号、款数说明、横条、斜纹、系列名、四行道具说明、条码和塔徽。文案是本游戏自己的信息，注明同人作品、非实体商品；单期与混盒池文字不同。由 `unbox.js` 的 `makeBox` 贴图。 | → [`coatOf`](#u-d8d126a0b1) [`surface`](#u-63fec7964b) [`headline`](#u-b7f7850c9f) [`titleOf`](#u-f5aff4d4a2) [`type`](#u-d2ba553007) [`hatch`](#u-34a2166f66) …+2<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-9f49e669d5"></a>L348 | 回调 | ↳ `['#e9edf1', '#c3ccd8', '#f4f1e2', '#b9c9d6', '#e5dbe8'].for…(color, index)` | （内联小回调） |  |
| <a id="u-09944fb544"></a>L366–370 | 回调 | ↳ `[['类别', '网页抽卡游戏道具，非实体商品'], ['价格', '每盒缘元 10 起，缘元仅限游戏内使用'], […([label, value], index)` | `packRear` 里逐行写出类别、价格、原型、说明四行信息，左列粗体标签、右列正文，行距 41 像素。 |  |
| <a id="u-7258fc6c51"></a>L381–394 | 函数 | `packSide(pool, slot)` | 画单盒侧面并返回画布：上下两组短斜杠、`RHODES ISLAND`、本期干员名单，以及与正面等高的横条。混盒池没有干员名单，改写 `ALL SERIES` 和期数范围；超过 7 个字符的名字压到固定宽度。左右两侧共用。 | → [`coatOf`](#u-d8d126a0b1) [`surface`](#u-63fec7964b) [`ticks`](#u-d0a060de7f) [`type`](#u-d2ba553007) [`two`](#u-d619cc51ac)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-24cb278778"></a>L387 | 回调 | ↳ `pool.operators.map(fn) callback(operator)` | （内联小回调） |  |
| <a id="u-bf8f6ab398"></a>L388 | 回调 | ↳ `names.forEach(fn) callback(name, index)` | （内联小回调） |  |
| <a id="u-af2035f520"></a>L397–400 | 函数 | `toothAt(x, teeth)` | 计算易撕条一侧的齿形：`x` 是 0–1 的横向位置，`teeth` 是齿数，返回 0–1 的伸入量。每个齿前 72% 平直，之后斜着升到 1。`unbox.js` 用它切出盒顶和易撕条网格的边缘。 | ← [`backLine`](#u-b31eae825d) [`frontLine`](#u-e95af107c9) |
| <a id="u-a2cf3c6df6"></a>L403–418 | 函数 | `scoreLine(ctx, width, y, reach, teeth)` | 画一条齿刀线：先画半透明暗缝，再叠一道偏白亮边，每个齿是一段平线加一段斜线，齿间留出断口。`y` 是平直段位置，`reach` 是斜进的距离，正负决定方向；画完把描边色还原为 `INK`。`packTop` 和 `caseTop` 用。 | ← [`packTop`](#u-a31b66b479) [`caseTop`](#u-4679867d5c) |
| <a id="u-a31b66b479"></a>L421–440 | 函数 | `packTop(pool, slot)` | 画单盒盒顶并返回画布，上边是后侧、下边是前侧：后片印倒置的两行小字，前片印款数、期号和细横条，中间按 `TEAR.pack` 画两道 11 齿的刀线。`unbox.js` 把它贴到盒顶三片上，`caseInside` 用它铺小盒。 | → [`coatOf`](#u-d8d126a0b1) [`surface`](#u-63fec7964b) [`lockup`](#u-8c90f1ac3a) [`type`](#u-d2ba553007) [`headline`](#u-b7f7850c9f) [`titleOf`](#u-f5aff4d4a2) …+1<br>← [`caseInside`](#u-1c16e894da) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-1d3351d0f9"></a>L431 | 回调 | ↳ `TEAR.pack.map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-1f6d140d65"></a>L443–455 | 函数 | `innerFlap()` | 画撕开后露出的内层糊口并返回画布：没有印刷，只有六道略斜的白色虚线刀点。由 `unbox.js` 的 `makeBox` 贴在前盖片下的内层上，单盒和整盒都用。 | → [`surface`](#u-63fec7964b)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-37c212ec07"></a>L457 | 注释 | `---------- 整盒 ----------` |  |  |
| <a id="u-4679867d5c"></a>L460–479 | 函数 | `caseTop(pool, slot)` | 画整盒盒盖并返回画布：斜纹、四道短斜杠、按 `TEAR.case` 画的两道 13 齿刀线、两行小字、横条、标准字、朝陇山标志和标签。由 `unbox.js` 的 `makeBox` 使用。 | → [`coatOf`](#u-d8d126a0b1) [`surface`](#u-63fec7964b) [`hatch`](#u-34a2166f66) [`ticks`](#u-d0a060de7f) [`scoreLine`](#u-a2cf3c6df6) [`lockup`](#u-8c90f1ac3a) …+3<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-75b1bd56fa"></a>L466 | 回调 | ↳ `TEAR.case.map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-93c1a12423"></a>L482–501 | 函数 | `caseFront(pool, slot)` | 画整盒正面并返回画布：斜纹、标准字、朝陇山标志、系列名黑牌、「亚克力挂饰」黑牌、大号期号、横条和版权字样。`unbox.js` 的 `makeBox` 把它同时用在整盒正面和背面。 | → [`coatOf`](#u-d8d126a0b1) [`surface`](#u-63fec7964b) [`hatch`](#u-34a2166f66) [`wordmark`](#u-0222e02264) [`choearth`](#u-e8cbd1115a) [`type`](#u-d2ba553007) …+2<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-da8e6d00fb"></a>L504–508 | 函数 | `caseSide(pool, slot)` | 画整盒侧面并返回画布：四周留白，中间是一整块横条色的粗斜纹。左右两侧共用。 | → [`surface`](#u-63fec7964b) [`hatch`](#u-34a2166f66) [`coatOf`](#u-d8d126a0b1)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-1c16e894da"></a>L511–524 | 函数 | `caseInside(pool, slot)` | 画掀开盒盖后看到的盒内：深灰底上铺两列、每列七个小盒盒顶，用 `foilFlat` 垫好镭射纸底，反光位置各不相同；混盒池每个小盒按序换盒色。返回不透明画布，由 `unbox.js` 贴在整盒内部。 | → [`surface`](#u-63fec7964b) [`foilFlat`](#u-a8c72b837d) [`packTop`](#u-a31b66b479) [`coatOf`](#u-d8d126a0b1)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-b509b4456a"></a>L526 | 注释 | `---------- 平面镭射（不经过 WebGL 的地方用） ----------` |  |  |
| <a id="u-d1e416ace7"></a>L528 | const | `RAINBOW` | 镭射反光用的七种彩虹色，`foilFlat` 按顺序排成横向渐变。 |  |
| <a id="u-a8c72b837d"></a>L531–564 | 函数 | `foilFlat(art, base, glow = 0.7)` | 给印刷画布垫上平面镭射纸底，返回同尺寸的不透明画布：先铺盒色 `base` 和明暗渐变，再用 `hard-light` 叠一片四周淡出的七色反光，最后画上 `art`。`glow`（0–1）是反光中心的横向位置。用于不经过 WebGL 的盒墙、平面盒面和 `caseInside`。 | → [`surface`](#u-63fec7964b)<br>← [`caseInside`](#u-1c16e894da) [`wallPackUrls`](#u-be31cbeb71) [`packUrl`](#u-f907049fda) |
| <a id="u-ef0222cabc"></a>L543 | 回调 | ↳ `RAINBOW.forEach(fn) callback(color, index)` | （内联小回调） |  |
| <a id="u-6346dbb96b"></a>L566–572 | 函数 | `urlOf(canvas, width, height)` | 把画布缩放到指定尺寸，用质量 0.9 的 jpeg 编码，返回 CSS `url("data:…")` 字符串；选 jpeg 是因为编码比 webp 快。供 `wallPackUrls` 和 `packUrl` 使用。 | → [`surface`](#u-63fec7964b)<br>← [`wallPackUrls`](#u-be31cbeb71) [`packUrl`](#u-f907049fda) |
| <a id="u-be31cbeb71"></a>L575–580 | 函数 | `wallPackUrls(pool, width)` | 生成盒墙用的小盒面：按八个盒号各画一张单盒正面，反光位置各不相同，缩到 `width` 宽，返回 8 个 CSS `url()` 的数组。`reveal.js` 的 `playWall` 把它们写进 `--pack0` 到 `--pack7`。 | → [`urlOf`](#u-6346dbb96b) [`foilFlat`](#u-a8c72b837d) [`packFront`](#u-b59c662c74) [`coatOf`](#u-d8d126a0b1)<br>← [`playWall`](#u-698bdf2a87) |
| <a id="u-a94833a3c1"></a>L576–579 | 回调 | ↳ `MIX.map(fn) callback(_, index)` | `wallPackUrls` 里生成一张盒面：盒号为序号加 1，画正面、垫镭射底，再缩小转成 `url()`；只借用 `MIX` 的序号，不用颜色值。 |  |
| <a id="u-f907049fda"></a>L583 | 函数 | `packUrl(pool, width)` | 生成一张 1 号盒的平面盒面，缩到 `width` 宽，返回 CSS `url()`。`draw-stage.js` 把它写进 `--pack`，在抽卡页 3D 盒子就绪前垫着，3D 不可用时就一直显示它。 | → [`urlOf`](#u-6346dbb96b) [`foilFlat`](#u-a8c72b837d) [`packFront`](#u-b59c662c74) [`coatOf`](#u-d8d126a0b1)<br>← [`show`](#u-68c3fdfb96) |
| <a id="u-a7d799feb9"></a>L585 | 注释 | `---------- 通行证 ----------` |  |  |
| <a id="u-c081ef2494"></a>L588–607 | 函数 | `strapArt()` | 画黑色挂带并返回 400×1000 的画布：点状平纹、两侧缝线、中间偏左一块米白斜纹和竖排的 `RHODES ISLAND`。由 `unbox.js` 贴在通行证挂带的正反两面。 | → [`surface`](#u-63fec7964b) [`hatch`](#u-34a2166f66) [`type`](#u-d2ba553007)<br>← [`makeStrap`](#u-49e0994dc8) |
| <a id="u-9da28f4ee8"></a>L610–620 | 函数 | `labelArt()` | 画缝在挂带侧面的米白布标并返回 640×180 的画布：横向织纹、罗德岛塔徽、系列名、`ARKNIGHTS AUTHORIZATION` 和官网地址。由 `unbox.js` 贴到挂带上。 | → [`surface`](#u-63fec7964b) [`tower`](#u-8766038843) [`type`](#u-d2ba553007)<br>← [`makeStrap`](#u-49e0994dc8) |
| <a id="u-e694bf2d35"></a>L623–649 | 函数 | `passRear(card, color)` | 画通行证背面并返回 700×1400 的画布：左侧留浅灰边，印竖排 `RHODES ISLAND` 和条纹；右侧铺品质色 `color`，叠半透明白斜纹、塔徽、大写的英文名 `card.title`（没有时用 `card.name`；在 THE 前面折行，再按最长一行缩到放得下）和副标题 `card.sub`。由 `pass-model.js` 的 `passArt` 调用，卡面图读不到时也拿它当正面。 | → [`surface`](#u-63fec7964b) [`hatch`](#u-34a2166f66) [`type`](#u-d2ba553007) [`tower`](#u-8766038843)<br>← [`passArt`](#u-d7edbcfde2) |
| <a id="u-7138f009a8"></a>L644 | 回调 | ↳ `lines.map(fn) callback(line)` | （内联小回调） |  |
| <a id="u-e793109996"></a>L645 | 回调 | ↳ `lines.reverse().forEach(fn) callback(line, index)` | （内联小回调） |  |
| <a id="u-97e7c16b31"></a>L652–655 | 函数 | `stampSerial(ctx, serial, dark)` | 给卡面图换钢印号：把号码上方 76×28 的空白底色复制下来盖住样卡编号，再用窄体字写上补零到 4 位的 `serial`；字是米白色，`dark` 为真（棱彩版的白底）时改用深色。由 `passFront` 调用，字体要先就绪。 | → [`type`](#u-d2ba553007)<br>← [`passFront`](#u-4a542f33a8) |
| <a id="u-4f6810fca9"></a>L657–662 | 函数 | `async readImage(url)` | 读取并解码一张图片；地址为空或读不到时返回 `null`，不抛错。 | ← [`passPair`](#u-3556819121) [`passFront`](#u-4a542f33a8) |
| <a id="u-2ee4146a38"></a>L661 | 回调 | ↳ `image.decode().then(fn) callback #0()` | （内联小回调） |  |
| <a id="u-5b0b5fafa6"></a>L661 | 回调 | ↳ `image.decode().then(fn) callback #1()` | （内联小回调） |  |
| <a id="u-10bf0f5d85"></a>L665 | 函数 | `readBitmap(url)` | 用 `fetch` 加 `createImageBitmap` 在后台线程解码图片，避免大图卡住动画；读不到时返回 `null`。 | ← [`passLayers`](#u-742163c821) |
| <a id="u-4a54c8ed1a"></a>L665 | 回调 | ↳ `fetch(url).then(fn) callback(reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2e73b5c003"></a>L665 | 回调 | ↳ `fetch(url).then((reply) => (reply.ok ? reply.blob() : Promi…(blob)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0178961906"></a>L665 | 回调 | ↳ `fetch(url).then((reply) => (reply.ok ? reply.blob() : Promi…()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1e429c6891"></a>L668–677 | 函数 | `spread(image)` | 把图片、位图或画布按铺满方式画到 700×1400 画布，返回绘图上下文。 | → [`surface`](#u-63fec7964b)<br>← [`passPair`](#u-3556819121) [`passLayers`](#u-742163c821) [`passFront`](#u-4a542f33a8) |
| <a id="u-3556819121"></a>L680–683 | 函数 | `async passPair({ pair })` | 读取光栅卡倾斜时露出的另一张卡面（`card.pair`），返回画布；没有或读不到返回 `null`。 | → [`readImage`](#u-4f6810fca9) [`spread`](#u-1e429c6891)<br>← [`passArt`](#u-d7edbcfde2) |
| <a id="u-47f6551d70"></a>L686–692 | 函数 | `typeStrips(face)` | 从卡面上取出顶部一行小字和左侧竖字所在的两条，拼成 700×56 的画布，竖的那条转成横的；着色器拿它和没印字的立绘相减描出小字。 | → [`surface`](#u-63fec7964b)<br>← [`passLayers`](#u-742163c821) |
| <a id="u-742163c821"></a>L699–749 | 函数 | `async passLayers(face, cutout, raised, open = false)` | 把卡面拆成可以错开的几层，返回 `{ figure, back, cover, strips, relief }`：没印字的立绘、补好洞的底、盖在最前面不动的边框、品质标和文字栏、描小字用的两条、深度图。深度图地址由立绘地址换目录得来，共用同一个版本号；`raised` 为假（普通卡）时不读深度图；`open` 为真（棱彩版）时底是白纸，不做 `back`，返回里没有这一层。立绘读不到或不是 1:2 时 `figure` 用整张卡面；没有深度图时用一块均匀的灰，整幅一起浮起来。 | → [`readBitmap`](#u-10bf0f5d85) [`spread`](#u-1e429c6891) [`surface`](#u-63fec7964b) [`typeStrips`](#u-47f6551d70)<br>← [`passArt`](#u-d7edbcfde2) |
| <a id="u-4a542f33a8"></a>L752–762 | 函数 | `async passFront(card)` | 先等印刷字体就绪，再依次尝试 `card.image`、`card.fallback`，读到后按铺满方式画到 700×1400 画布并返回；给了 `card.serial`（0 也算）且用的是主图时经 `stampSerial` 印钢印号，棱彩版用深色字（备用图不印）。两张都读不到返回 `null`。 | → [`artFonts`](#u-d33f14a4ca) [`readImage`](#u-4f6810fca9) [`spread`](#u-1e429c6891) [`stampSerial`](#u-97e7c16b31)<br>← [`passArt`](#u-d7edbcfde2) |
| <a id="u-345d587a5c"></a>L765 | let | `rays` | 金色光芒图的 `url(...)` 缓存，只画一次。 |  |
| <a id="u-5e2d082e7b"></a>L766–790 | 函数 | `raysUrl()` | 画一张 22 道放射光的静态图并返回可用于 CSS 的 `url(...)`；旋转静态图比实时渐变加遮罩省。结果有缓存。 | → [`surface`](#u-63fec7964b)<br>← [`createShell`](#u-68afc30a35) |

### `public/_v024/minigames/pass/card-viewer.js` <a id="f-c95f212e72"></a>

> 通行证检视器：仓库、图鉴、抽卡结果和公开展示页共用。检视舞台在 `pass-inspect.js`、立体模型在 `pass-model.js`（都按需加载），失败时用平面版；分享面板在 `share-card.js`。导出 `openCardViewer`、`closeCardViewer`、`isCardViewerOpen`、`passSeed`；被 `app.js` 和 `showcase.js` 导入。

- 类型 js · 254 行 · 11,465 字节 · blob `72f1ec22a6` · 解析：acorn (module) · 索引单元 44
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)
- 引用：[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-6fc4a678a7"></a>L7 | `./pass-traits.js?v=20261228-63` | `FINISHES, PRISM_TINTS, TIER_COLOR, TIER_NAME, WEAR_GRADES, finishOf, flatMarks, seedOf, toneOf, wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-3337a87016"></a>L8 | `./motion.js?v=20261228-63` | `coverSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-db1854a502"></a>L9 | `./share-card.js?v=20261228-63` | `openShare` | [`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b) |

**导出**：[`passSeed`](#u-5224422c24)、[`openCardViewer`](#u-948ae8fe66)、[`isCardViewerOpen`](#u-4dd1514a1e)、[`closeCardViewer`](#u-4f019740cb)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5e83810587"></a>L11 | const | `STAGE_NAME` 键：`1` `2` `3` `4` | 卡的阶段编号到中文名的映射（1 精英一，2 和 6 星卡的 3、4 都是精英二），`factsOf` 用它填「阶段」。 |  |
| <a id="u-f2b7e5d09a"></a>L12 | 函数 | `loadStage()` | 按需并行导入 `pass-inspect.js` 和 `pass-model.js`（连带 three.js），打开检视器时才加载，返回两个模块。 | ← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-85e4202962"></a>L13 | 函数 | `esc(value)` | HTML 转义：`null`/`undefined` 视为空串，把 `& < > " '` 换成实体。`openCardViewer` 拼模板时用于卡图地址、卡名、信息项和备注。 | ← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-71b636526a"></a>L13 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3f5f636fbb"></a>L14 | 函数 | `svg(path)` | 用一段路径生成 24×24 的线条图标。 | ← [`ICON`](#u-ff14665642) |
| <a id="u-ff14665642"></a>L15–21 | const | `ICON` 键：`back` `share` `flip` `light` `close` | 检视器用到的图标：返回、分享、翻面、对光、看磨损。 | → [`svg`](#u-3f5f636fbb) |
| <a id="u-1e86c9215d"></a>L22 | 函数 | `pad(value, width)` | 把值转成字符串并用 `0` 左补到 `width` 位（无默认值），`null`/`undefined` 按空串处理；用于钢印号（4 位）和期号（2 位）。 | ← [`factsOf`](#u-b3ad742021) [`openCardViewer`](#u-948ae8fe66) [`share`](#u-6954a9ddbd) |
| <a id="u-5224422c24"></a>L24 | 函数 | `passSeed(key, serial)` | 导出：用「卡片 `key`#钢印号」经 `seedOf` 算磨损伤痕的种子，使开盒、仓库和展示页看到的划痕一致。 | → [`seedOf`](#u-76b85625dc)<br>← [`passTile`](#u-2e96995f24) [`renderCodexShowcase`](#u-a9259abc26) [`performDraw`](#u-ef948df574) [`openCardViewer`](#u-948ae8fe66) [`load`](#u-b5f37e92d0) |
| <a id="u-a024272b55"></a>L26 | let | `active` | 当前打开的检视器句柄 `{ close }`，没开时为 `null`；保证同时只有一个。 |  |
| <a id="u-1044598766"></a>L29–52 | 函数 | `flatStage(stage, art)` | 没有 WebGL2 时的平面版：正反两张画布各叠一层 `flatMarks` 划痕（背面种子 +977，原画读不到、两面是同一块画布时正面留空底），按磨损加褐化和降饱和滤镜，点击翻面。返回 `{ flat, flip, snapshot, dispose }`。 | → [`flatMarks`](#u-fa4d6a8735)<br>← [`flat`](#u-b890e5ae58) |
| <a id="u-fbc3c41949"></a>L40 | 函数 | ↳ `flip()` | 切换平面版的 `back` 类实现翻面。 |  |
| <a id="u-7cc5dbad5c"></a>L44–49 | 函数 | ↳ `snapshot(width, height)` | 平面版的分享用画面：把卡面正面画到指定大小的透明画布中间。 |  |
| <a id="u-549ce0ba30"></a>L50 | 函数 | ↳ `dispose()` | 清空舞台内容，释放平面版。 |  |
| <a id="u-0c89370fef"></a>L55 | 函数 | `spanOf(text)` | 估算文字宽度：一个英文字母算 1，汉字等宽字符算 1.6；检视器用它给背后的大字和标题定字号。 | ← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-d41a8a92ec"></a>L55 | 回调 | ↳ `[...text].reduce(fn) callback(sum, char)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b3ad742021"></a>L57–64 | 函数 | `factsOf({ card, context, owned })` | 组装信息面板的三项 [标签, 值]：期数（无期号记为「混盒」）、阶段、来自（`context.boxLabel`，否则按是否拥有写「仓库」或「图鉴」）。 | → [`pad`](#u-1e86c9215d)<br>← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-05632446c9"></a>L66–75 | 函数 | `wearBlock(item)` | 生成磨损区 HTML：等级名、磨损值（0–5 制，六位小数）、百分比，以及按 `WEAR_GRADES` 分段的刻度条和指针。没有藏品时只返回「看到的是全新的样子」提示。 | → [`wearGrade`](#u-3c49528f13)<br>← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-b657ee9eb8"></a>L70 | 回调 | ↳ `WEAR_GRADES.slice(1).map(fn) callback({ low })` | （内联小回调） |  |
| <a id="u-948ae8fe66"></a>L78–245 | 函数 | `openCardViewer({ card, item = null, context = {}, onClose = null } = {})` | 导出的检视器入口：`card` 为空返回 `null`，否则静默关掉旧检视器，在 `body` 上建全屏对话框（先垫原画，系统栏变深），再异步加载 3D 模型摆出通行证，失败改平面版。`item` 带 `instance_id` 或 `serial_number` 才算真实藏品并显示钢印与磨损；款式由 `finishOf` 从藏品记录取得，没有藏品时是素面；款式名和 `--tier` 颜色按 `toneOf` 查，棱彩版另有一套，并用 `PRISM_TINTS` 写入星级标签的渐变底色 `--badge`。标题和背后的大字用中文名，英文名 `card.title` 只传给 `passArt` 印卡背。返回 `{ close, back }`。 | → [`passSeed`](#u-5224422c24) [`finishOf`](#u-32864b3f78) [`toneOf`](#u-540abeec03) [`spanOf`](#u-0c89370fef) [`esc`](#u-85e4202962) [`pad`](#u-1e86c9215d) …+8<br>← [`openItemViewer`](#u-24476dec06) [`openShowcase`](#u-83635c53b2) |
| <a id="u-80ccd84ffe"></a>L121 | 回调 | ↳ `factsOf({ card, context, owned }).map(fn) callback([label, value])` | （内联小回调） |  |
| <a id="u-58cddbbc4c"></a>L128 | 函数 | ↳ `find(selector)` | 在外壳内按选择器取节点。 | ← [`openCardViewer`](#u-948ae8fe66) [`toast`](#u-8326ced32a) [`press`](#u-f99f99cb18) [`onClose`](#u-de6787023e) [`flat`](#u-b890e5ae58) |
| <a id="u-8149c53f5c"></a>L131–133 | 回调 | ↳ `poster.addEventListener('error') callback()` | 原画读不到时改用 `./media/cards/<id>.jpg`，只换一次。 |  |
| <a id="u-8326ced32a"></a>L138–144 | 函数 | ↳ `toast(text)` | 在 `.cv-toast` 显示提示文字，1.8 秒后清空；重复调用会重新计时。 | → [`find`](#u-58cddbbc4c) |
| <a id="u-98242c037b"></a>L141–143 | 回调 | 　↳ `setTimeout(fn) callback()` | 1.8 秒到点后清空 `.cv-toast`，靠 `:empty` 样式隐藏。 |  |
| <a id="u-f99f99cb18"></a>L145 | 函数 | ↳ `press(tool, on)` | 设置某个工具按钮（`data-tool`）的 `aria-pressed` 状态。 | → [`find`](#u-58cddbbc4c)<br>← [`tools.light`](#u-afb3021214) [`tools.close`](#u-cb4b3625fd) [`onZoom`](#u-bf2f85934b) |
| <a id="u-864199f92a"></a>L147–158 | 函数 | ↳ `close(notify = true)` | 关闭本检视器：只在自己仍是 `active` 时生效；清定时器、移除键盘监听、释放舞台和节点，还原系统栏颜色，把焦点还给打开前的元素。`notify` 为真时回调 `onClose`，被新检视器顶替时传 `false`。 | → [`coverSystemBars`](#u-77334cd7ea) [`onClose`](#u-de6787023e)<br>← [`openCardViewer`](#u-948ae8fe66) [`handle.back`](#u-0d4e853c3c) |
| <a id="u-6954a9ddbd"></a>L161–173 | 函数 | ↳ `share()` | 打开分享面板：把卡名、品质与工艺及其颜色（棱彩版另给 `tints`）、钢印和磨损交给 `openShare`，画面用舞台的 `snapshot` 现拍。面板已打开或舞台还没建好时不动作。 | → [`pad`](#u-1e86c9215d) [`wearGrade`](#u-3c49528f13) [`openShare`](#u-a90ba77157)<br>← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-d0a5c92f49"></a>L166 | 回调 | 　↳ `openShare(root) callback(width, height)` | （内联小回调） |  |
| <a id="u-de6787023e"></a>L168–171 | 函数 | 　↳ `onClose()` | 分享面板关掉后清掉记录，焦点还给分享按钮。 | → [`find`](#u-58cddbbc4c)<br>← [`close`](#u-864199f92a) |
| <a id="u-937b3add03"></a>L176 | 函数 | ↳ `tools.flip()` | 「翻面」：调用当前舞台的 `flip`，模型未就绪时无动作。 | ← [`onKey`](#u-30f84fa220) |
| <a id="u-afb3021214"></a>L177 | 函数 | ↳ `tools.light()` | 「对光」：舞台支持 `light` 时开关左右摆动，并同步按钮按下状态；平面版没有。 | → [`press`](#u-f99f99cb18) |
| <a id="u-cb4b3625fd"></a>L178 | 函数 | ↳ `tools.close()` | 「看磨损」：舞台支持 `closeUp` 时放大或还原，并同步按钮按下状态。 | → [`press`](#u-f99f99cb18) |
| <a id="u-30f84fa220"></a>L180–192 | 函数 | ↳ `onKey(event)` | 捕获阶段的键盘处理：`Escape` 走 `handle.back`，`F` 翻面，`Tab` 在首尾可用按钮间循环（分享面板打开时只在面板内）；面板打开时其他按键不处理，处理过的按键会阻止默认行为和继续传播。 | → [`handle.back`](#u-0d4e853c3c) [`tools.flip`](#u-937b3add03) |
| <a id="u-fc3862ac75"></a>L194–200 | 回调 | ↳ `root.addEventListener('click') callback(event)` | 检视器里的按钮点击分发：返回、分享，其余按 `data-tool` 调用 `tools` 里的翻面、对光、看磨损；分享面板里的按钮由面板自己处理。 |  |
| <a id="u-0d4e853c3c"></a>L205 | 函数 | ↳ `handle.back()` | 返回一步：分享面板开着就先收起面板，否则关掉检视器。 | → [`close`](#u-864199f92a)<br>← [`onKey`](#u-30f84fa220) |
| <a id="u-6eac74e019"></a>L210–239 | 回调 | ↳ `async (IIFE)()` | 异步摆模型：用 `loadStage` 加载两个模块，用 `passArt` 备好两面贴图（含立体、光栅要用的立绘和另一张卡面）；期间若已关闭则放弃。成功后建 3D 舞台并移除垫图，建不起来或画面丢失改平面版，并停用对光和看磨损；模型代码没取回来就留着原画、停用全部工具按钮。 |  |
| <a id="u-b890e5ae58"></a>L228–231 | 函数 | 　↳ `flat()` | 切到平面版 `flatStage` 并禁用「对光」「看磨损」按钮；建 3D 舞台失败或画面丢失时调用。 | → [`flatStage`](#u-1044598766) [`find`](#u-58cddbbc4c)<br>← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-bf2f85934b"></a>L233 | 函数 | 　↳ `onZoom(on)` | 3D 舞台放大或还原时同步「看磨损」按钮的按下状态（作为 `onZoom` 传给 `createInspect`）。 | → [`press`](#u-f99f99cb18) |
| <a id="u-4152fc4c3c"></a>L239–243 | 回调 | ↳ `(async () => { const [{ createInspect }, { passArt }] = awa…(error)` | 检视器异步加载流程的主体：备好贴图、建 3D 舞台并移除垫图；其间已关闭则放弃，建不起来就改平面版并停用对光和看磨损。 |  |
| <a id="u-4dd1514a1e"></a>L247 | 函数 | `isCardViewerOpen()` | 导出：当前是否有检视器打开；`app.js` 据此决定此时能否弹更新提示。 | ← [`canPrompt`](#u-76b8ea517c) |
| <a id="u-4f019740cb"></a>L250–254 | 函数 | `closeCardViewer()` | 导出的返回入口：检视器打开时走它的 `back`（先收分享面板，再关检视器）并返回 `true`，否则返回 `false`。`app.js` 的 `handleBack` 用它让返回键先处理检视器。 | ← [`handleBack`](#u-2be7f1aa8e) |

### `public/_v024/minigames/pass/copy.js` <a id="f-38d015bce4"></a>

> 复制文字的公用函数 `copyText`，http 网页和安卓外壳里没有剪贴板接口时用老办法。`app.js`、`farm.js`、`share-card.js`、`showcase.js` 都用它。

- 类型 js · 28 行 · 912 字节 · blob `98709dbe77` · 解析：acorn (module) · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/farm.js`](#f-0a49d755a6)、[`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)

**导出**：[`copyText`](#u-7a8eabff69)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7a8eabff69"></a>L2–28 | 函数 | `async copyText(text)` | 复制文字，返回是否成功：安全上下文里用剪贴板接口，不可用或没权限时临时放一个看不见的文本框，选中后用 `execCommand` 复制，再把焦点还回去。 | ← [`copyShowcaseLink`](#u-e03dabd05e) [`createFarmView`](#u-17d65e6a7a) [`openShare`](#u-a90ba77157) [`load`](#u-b5f37e92d0) |

### `public/_v024/minigames/pass/draw-stage.js` <a id="f-ee77c81558"></a>

> 抽卡页待机盒子的脚本（ES module），导出 `createDrawStage`，由 `app.js` 在 `boot()` 中用 `#drawBox` 创建。先垫一张 `box-art.js` 画的平面盒面，再按需加载 `unbox.js` 换成能拖着转的 3D 盒子；不支持 WebGL、加载失败或系统要求减少动态效果时一直用平面盒面。样式在 `draw.css` 的 `.draw-box`。

- 类型 js · 56 行 · 1,821 字节 · blob `9a7dbd85bd` · 解析：acorn (module) · 索引单元 5
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-53bb6b2445"></a>L3 | `./box-art.js?v=20261228-63` | `artFonts, coatOf, packUrl` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |

**导出**：[`createDrawStage`](#u-bcef969d5c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-bcef969d5c"></a>L5–56 | 函数 | `createDrawStage(host)` | 创建抽卡页待机盒子的控制器，`host` 是 `#drawBox`，返回 `{ show, hide }`。先用 `packUrl` 垫平面盒面，再按需加载 `unbox.js` 换成可转动的 3D 盒子；系统要求减少动态效果、加载失败或 WebGL 画面丢失时一直用平面盒面。内部用 `ticket` 丢弃切换卡池时过期的加载。由 `app.js` 的 `boot()` 创建。 | ← [`boot`](#u-f4d63666b2) |
| <a id="u-97fb25e332"></a>L12–16 | 函数 | ↳ `drop()` | 放弃 3D、退回平面盒面：标记 `failed`（之后不再尝试 3D），清掉 `viewer`，去掉宿主的 `live` 类。画面丢失时由 `createShowcase` 回调，`show` 出错时也会调用。 | ← [`show`](#u-68c3fdfb96) |
| <a id="u-68c3fdfb96"></a>L19–47 | 函数 | ↳ `async show(pool)` | 切到 `pool` 这一期的盒子；与当前同一期时只恢复播放。写入光晕颜色 `--coat` 和 `aria-label`，等 `artFonts()` 后把平面盒面写进 `--pack`，再加载 `unbox.js`，用 `createShowcase` 建舞台（只建一次）、加 `live` 类并 `setPool(pool)`；期间已离开抽卡页则马上暂停，出错就释放舞台并 `drop()`。由 `renderDrawShowcase` 调用。 | → [`coatOf`](#u-d8d126a0b1) [`artFonts`](#u-d33f14a4ca) [`packUrl`](#u-f907049fda) [`drop`](#u-97fb25e332) |
| <a id="u-e9f0efc152"></a>L50–53 | 函数 | ↳ `hide()` | 标记盒子不可见并暂停 3D 绘制，不占显卡。`setView` 离开抽卡页时和 `performDraw` 播放开盒动画前调用，下次 `show` 时恢复。 |  |

### `public/_v024/minigames/pass/farm-art.js` <a id="f-c5d71731a4"></a>

> 农庄画面素材模块：导出图标路径 `artUrl`/`art`、内联图标 `icon`、秧苗 `SPROUTS`、远景 `SCENE`、牧场场景 `yard` 和鱼塘场景 `pool`；由 `farm.js` 引用。

- 类型 js · 67 行 · 7,557 字节 · blob `1b7e7c1799` · 解析：acorn (module) · 索引单元 20
- 被引用：[`public/_v024/minigames/pass/farm.js`](#f-0a49d755a6)

**导出**：[`artUrl`](#u-c0170715bb)、[`art`](#u-c0623856d3)、[`icon`](#u-841cb3ce7e)、[`SPROUTS`](#u-bf39db8db5)、[`SCENE`](#u-c7166d44b8)、[`yard`](#u-1a3f807879)、[`pool`](#u-d31f3f0c7b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d0c16c87d5"></a>L2 | const | `SVG_ART` | 列出 `farm/` 目录里用手绘 SVG 的图标 id（四种牲畜、三种鱼、`corn`、`nuomi`、`wool`、`pearl`、`zhenzhulianggao`、`nuomituanzi`、`tangzifanqie`）；不在集合里的按 webp 取图。 |  |
| <a id="u-c0170715bb"></a>L4 | 函数 | `artUrl(id)` | `artUrl(id)`：拼出 `./farm/<id>` 的图片相对路径，扩展名按 `SVG_ART` 决定用 `svg` 还是 `webp`。 | ← [`art`](#u-c0623856d3) |
| <a id="u-c0623856d3"></a>L5 | 函数 | `art(id, className = '')` | `art(id, className)`：返回农庄图标的 `<img>` 标签字符串（空 `alt`、不可拖动），`className` 默认空。 | → [`artUrl`](#u-c0170715bb)<br>← [`soil`](#u-a157462e0b) [`renderField`](#u-ba70f43472) [`penCard`](#u-ed0ff9c540) [`pondCard`](#u-73cac010e1) [`guestCard`](#u-cd4f256a95) [`renderStore`](#u-9219742817) …+1 |
| <a id="u-8bd5bd912a"></a>L7–13 | const | `ICONS` 键：`杂草` `害虫` `缺水` `fert` `lock` | 内联图标的 path 数据：田地的三种问题（杂草、害虫、缺水，键就是服务器给的 `plot.issue` 中文名）、施肥闪电 `fert` 和锁 `lock`。 |  |
| <a id="u-841cb3ce7e"></a>L14 | 函数 | `icon(name)` | `icon(name)`：用 `ICONS[name]` 拼出 24×24 的 `<svg class="icon">` 字符串；名字不存在时内容会是 `undefined`。 | ← [`soil`](#u-a157462e0b) [`renderField`](#u-ba70f43472) |
| <a id="u-2587a1e15c"></a>L16 | const | `LEAF` | 一丛秧苗的三片叶子 path，供 `SPROUTS` 重复摆放。 |  |
| <a id="u-c982aeed55"></a>L17 | const | `SPOTS` | 一块田里 6 棵秧苗的坐标，两排各三棵。 |  |
| <a id="u-bf39db8db5"></a>L19 | const | `SPROUTS` | 整块田的秧苗 SVG：按 `SPOTS` 摆 6 个 `.fm-leaf`；大小随外层 CSS 变量 `--done`（生长进度）缩放，摆动动画在 `farm.css`。 |  |
| <a id="u-4b83a36b66"></a>L19 | 回调 | ↳ `SPOTS.map(fn) callback([x, y])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-12745239cd"></a>L21 | 函数 | `tree(x, y, s)` | `tree(x, y, s)`：生成一棵树（树干、三团树冠和一处高光）的 SVG 片段，平移到 `(x, y)` 并缩放 `s`。 | ← [`SCENE`](#u-c7166d44b8) [`yard`](#u-1a3f807879) |
| <a id="u-217d18cab8"></a>L22 | const | `fence` | 背景篱笆的 22 根尖头木桩 path，按 40 单位等距排开。 |  |
| <a id="u-f624b382c8"></a>L22 | 回调 | ↳ `Array.from({ length: 22 }) callback(_, i)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c7166d44b8"></a>L24–32 | const | `SCENE` | 田地上方的远景 SVG `.fm-scene`：太阳、云、远山近坡、五棵树、农舍和篱笆；只给 class，颜色全部由 CSS 决定，以支持亮暗两套。 | → [`tree`](#u-12745239cd) |
| <a id="u-0d1c708008"></a>L34 | 函数 | `tuft(x, y, s = 1)` | 一丛草的 SVG，参数是位置和大小，牧场场景用。 | ← [`yard`](#u-1a3f807879) |
| <a id="u-ba3c8ee613"></a>L35 | const | `rails` | 牧场围栏的 12 根立柱。 |  |
| <a id="u-5d1be5c266"></a>L35 | 回调 | ↳ `Array.from({ length: 12 }) callback(_, i)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1a3f807879"></a>L37–51 | 函数 | `yard({ corn = false, vacant = false } = {})` | 一栏牧场的场景 SVG：远山、谷仓、树、围栏、草地和食槽。`corn` 为真时食槽里有玉米，`vacant` 为真时立一块「空栏」牌子；颜色来自 CSS。 | → [`tree`](#u-12745239cd) [`tuft`](#u-0d1c708008)<br>← [`penCard`](#u-ed0ff9c540) |
| <a id="u-3469f8a029"></a>L53 | 函数 | `weed(x, y, s, h = 1)` | 一丛水草的 SVG，参数是位置、大小和高度倍率。 | ← [`pool`](#u-d31f3f0c7b) |
| <a id="u-9161298014"></a>L54 | 函数 | `pad(x, y, s)` | 一片荷叶的 SVG，参数是位置和大小。 | ← [`pool`](#u-d31f3f0c7b) |
| <a id="u-d31f3f0c7b"></a>L56–67 | 函数 | `pool({ empty = false } = {})` | 一口鱼塘的剖面场景 SVG：岸边芦苇、水面荷叶、光柱、水草、卵石和沙底。`empty` 为真时多一朵荷花，否则有上升的气泡；颜色来自 CSS。 | → [`weed`](#u-3469f8a029) [`pad`](#u-9161298014)<br>← [`pondCard`](#u-73cac010e1) |

### `public/_v024/minigames/pass/farm.js` <a id="f-0a49d755a6"></a>

> 农庄页前端模块：导出 `createFarmView`，渲染田地、牧场、鱼塘、客栈、仓房、好友六个页签，通过 `farm/*` 接口发动作并按服务器时间走倒计时，到点的状态由 `settle` 先在本地推进；规则与数值都在服务端。由 `app.js` 创建和控制。

- 类型 js · 686 行 · 35,623 字节 · blob `ce417559b1` · 解析：acorn (module) · 索引单元 124
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`app/farm-engine.js`](02-backend.md#f-59335ec287)、[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)、[`public/_v024/minigames/pass/farm-art.js`](#f-c5d71731a4)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-0fa75c97c6"></a>L7 | `./avatar.js?v=20261228-63` | `avatarHtml` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-d911a6d8f5"></a>L8 | `./copy.js?v=20261228-63` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |
| <a id="u-f80f83117b"></a>L9 | `./farm-art.js?v=20261228-63` | `SCENE, SPROUTS, art, icon, pool, yard` | [`public/_v024/minigames/pass/farm-art.js`](#f-c5d71731a4) |

**导出**：[`createFarmView`](#u-17d65e6a7a)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-588e2e9263"></a>L11 | 函数 | `$(selector)` | `document.querySelector` 的简写。 | ← [`createFarmView`](#u-17d65e6a7a) |
| <a id="u-ac6aa420cf"></a>L12 | const | `TABS` | 农庄页的六个页签 `[key, 中文名]`：田地、牧场、鱼塘、客栈、仓房、好友，顺序即显示顺序。 |  |
| <a id="u-10e892642b"></a>L13 | const | `SEED_KEY` | localStorage 里记住当前所选种子的键名 `ark-farm-seed`（不区分账号）。 |  |
| <a id="u-28db74b9f2"></a>L14 | const | `FEATURE` 键：`field` `ranch` `pond` | 有等级的三个页签的映射：`[catalog.LEVELS 的分组名, data.farm 里的经验字段, 显示名]`。 |  |
| <a id="u-8235a7027a"></a>L15 | const | `KIND` 键：`crop` `ranch` `fish` | 仓房里货品类别 `crop`/`ranch`/`fish` 的中文名。 |  |
| <a id="u-e158c4544f"></a>L17 | 函数 | `find(list, id)` | `find(list, id)`：在数值表数组里按 `id` 找一项。 | ← [`soil`](#u-a157462e0b) [`renderField`](#u-ba70f43472) [`penCard`](#u-ed0ff9c540) [`pondCard`](#u-73cac010e1) [`guestCard`](#u-cd4f256a95) [`askRelease`](#u-d4f588918f) …+1 |
| <a id="u-c02cb0a08b"></a>L17 | 回调 | ↳ `list.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7c965cf1b7"></a>L18 | 函数 | `amountText(value)` | `amountText(value)`：数量最多保留两位小数再转成字符串。 | ← [`guestCard`](#u-cd4f256a95) [`renderStore`](#u-9219742817) [`renderSocial`](#u-2aa7a99956) [`renderFrame`](#u-1a58395c8a) |
| <a id="u-e078a9ba4b"></a>L19–22 | 函数 | `waitText(ms)` | `waitText(ms)`：倒计时文字，向上取整到秒且不小于 0；不足一分钟写「N 秒」，否则写 `分:秒`。 | ← [`paintTimers`](#u-cf924607c9) |
| <a id="u-cacbf2be79"></a>L23 | 函数 | `levelOf(xp, steps)` | `levelOf(xp, steps)`：经验达到了 `steps` 里几个门槛就是几级。 | ← [`level`](#u-2b67fa0fad) [`renderField`](#u-ba70f43472) [`renderSocial`](#u-2aa7a99956) [`renderFrame`](#u-1a58395c8a) |
| <a id="u-c239bd316f"></a>L23 | 回调 | ↳ `steps.filter(fn) callback(need)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-17d65e6a7a"></a>L25–686 | 函数 | `createFarmView({ api, esc, showToast, openModal, closeModal, onBalance, onAuthError })` | 创建农庄页控制器：持有页面状态（数值表、农庄数据、服务器时间差、当前页签、选中田块、串门对象）并绑定 `#view-farm` 的事件；`api`、弹窗、提示、余额与登录失效回调由 `app.js` 注入。返回 `show`、`hide`、`reset`、`back`。 | → [`$`](#u-588e2e9263) [`render`](#u-eb2468806b) [`loadSocial`](#u-1ccb4a2a7f) [`tapPlot`](#u-06142f3203) [`askExpand`](#u-1ec4dde8d0) [`askRelease`](#u-d4f588918f) …+9<br>← [`boot`](#u-f4d63666b2) |
| <a id="u-bd5bece0d5"></a>L48 | 函数 | ↳ `now()` | `now()`：按服务器时间估算的当前时刻（本地时间加 `lag`）。 | ← [`plotState`](#u-0645ee827e) [`settle`](#u-ec47323176) [`paintTimers`](#u-cf924607c9) [`sync`](#u-20324896c6) [`tick`](#u-a9f9b59dd8) |
| <a id="u-f9f1f24312"></a>L49 | 函数 | ↳ `name(id)` | `name(id)`：从 `catalog.PRODUCTS` 取产物中文名并做 HTML 转义。 | ← [`soil`](#u-a157462e0b) [`renderField`](#u-ba70f43472) [`penCard`](#u-ed0ff9c540) [`pondCard`](#u-73cac010e1) [`guestCard`](#u-cd4f256a95) [`renderStore`](#u-9219742817) …+3 |
| <a id="u-f926dd3e53"></a>L50 | 函数 | ↳ `stock(id)` | `stock(id)`：仓房里某产物的数量，没有则为 0。 | ← [`penCard`](#u-ed0ff9c540) [`guestCard`](#u-cd4f256a95) [`renderStore`](#u-9219742817) [`renderFrame`](#u-1a58395c8a) |
| <a id="u-0645ee827e"></a>L51 | 函数 | ↳ `plotState(plot)` | `plotState(plot)`：判断田块是 `empty`、`issue`（出了问题）、`ripe`（`now()` 已到 `readyAt`）还是 `growing`，问题优先于成熟。 | → [`now`](#u-bd5bece0d5)<br>← [`settle`](#u-ec47323176) [`soil`](#u-a157462e0b) [`renderField`](#u-ba70f43472) [`count`](#u-47c7e827d3) [`renderFrame`](#u-1a58395c8a) [`tapPlot`](#u-06142f3203) |
| <a id="u-ec47323176"></a>L56–65 | 函数 | ↳ `settle()` | 把到点的变化先在本地推进，与服务端的规则一致：害虫等问题发作、牧场产出、鱼塘长成；选中的田块不再是生长中时取消选中。每次重画前调用，所以各处看到的状态相同。 | → [`now`](#u-bd5bece0d5) [`plotState`](#u-0645ee827e)<br>← [`render`](#u-eb2468806b) |
| <a id="u-2b67fa0fad"></a>L66 | 函数 | ↳ `level(key)` | `level(key)`：按 `FEATURE` 映射算农场、牧场或鱼塘的当前等级。 | → [`levelOf`](#u-cacbf2be79)<br>← [`renderField`](#u-ba70f43472) [`renderFrame`](#u-1a58395c8a) [`choose`](#u-e547843062) [`sowCorn`](#u-fc61af7783) |
| <a id="u-e483e8d0e9"></a>L71–90 | 函数 | ↳ `patch(box, items)` | `patch(box, items)`：把 `[{key, html}]` 按 key 同步到容器，HTML 没变的元素原样保留（不打断动画），多余的删掉并按序排列；被替换元素里原有焦点时，挪到新元素或其中第一个可用按钮上。 | ← [`renderField`](#u-ba70f43472) [`renderRanch`](#u-e24005817d) [`renderPond`](#u-527ca23ff4) [`renderInn`](#u-a30fd25dc5) [`renderStore`](#u-9219742817) [`renderSocial`](#u-2aa7a99956) …+1 |
| <a id="u-1372a4417c"></a>L72 | 回调 | 　↳ `[...box.children].map(fn) callback(element)` | （内联小回调） |  |
| <a id="u-ea243109de"></a>L73–88 | 回调 | 　↳ `items.forEach(fn) callback({ key, html }, index)` | `patch` 里逐项对齐：HTML 与元素上记的 `source` 不同才重建节点，恢复焦点（不滚动页面），再把节点插到第 `index` 位。 |  |
| <a id="u-cf924607c9"></a>L93–102 | 函数 | ↳ `paintTimers()` | `paintTimers()`：遍历带 `data-until` 的元素，按 `data-span` 算进度写到 CSS 变量 `--done`，并更新其中 `[data-left]` 的倒计时文字（文字有变才写）。 | → [`now`](#u-bd5bece0d5) [`waitText`](#u-e078a9ba4b)<br>← [`render`](#u-eb2468806b) |
| <a id="u-d324913b0d"></a>L103 | 函数 | ↳ `timer(until, span)` | `timer(until, span)`：拼出 `data-until`、`data-span` 属性串，供 `paintTimers` 驱动。 | ← [`soil`](#u-a157462e0b) [`renderField`](#u-ba70f43472) [`penCard`](#u-ed0ff9c540) [`pondCard`](#u-73cac010e1) [`guestCard`](#u-cd4f256a95) |
| <a id="u-000c437b02"></a>L105 | 函数 | ↳ `progress(text)` | 和按钮一样大的进度条 HTML，文字居中；填充长度跟随外层卡片的 `--done`。 | ← [`penCard`](#u-ed0ff9c540) [`pondCard`](#u-73cac010e1) [`guestCard`](#u-cd4f256a95) |
| <a id="u-ae5a713ab9"></a>L107 | 函数 | ↳ `gauge(label, value, action = '')` | 一行指标的 HTML：名称、进度条、百分比和可选的小操作；低于 60 时加 `low` 类变红。 | → [`bar`](#u-b8a01fafd0)<br>← [`penCard`](#u-ed0ff9c540) [`pondCard`](#u-73cac010e1) |
| <a id="u-b8a01fafd0"></a>L108 | 函数 | ↳ `bar(part)` | `bar(part)`：进度条 `<i class="fm-bar">` 的 HTML，比例限制在 0–1。 | ← [`gauge`](#u-ae5a713ab9) [`renderFrame`](#u-1a58395c8a) |
| <a id="u-a157462e0b"></a>L112–132 | 函数 | ↳ `soil(plot, index, visiting)` | 一块田的按钮 HTML，含秧苗或成熟作物、问题/收获/倒计时角标和来访人数；动作还没回来时加 `sending` 类。自己家与串门时的提示语不同，出问题时秧苗大小按停长那一刻的进度固定。 | → [`plotState`](#u-0645ee827e) [`find`](#u-e158c4544f) [`art`](#u-c0623856d3) [`icon`](#u-841cb3ce7e) [`name`](#u-f9f1f24312) [`timer`](#u-d324913b0d)<br>← [`fieldItems`](#u-e032ded870) |
| <a id="u-e032ded870"></a>L134–142 | 函数 | ↳ `fieldItems(plots, visiting = false)` | 生成 `patch` 用的整片田地项：已开垦的走 `soil`，自己家没到 `maxPlots` 时末尾再加一格带价格的「开垦」。 | → [`soil`](#u-a157462e0b)<br>← [`renderField`](#u-ba70f43472) [`renderSocial`](#u-2aa7a99956) |
| <a id="u-be5e96f379"></a>L135 | 回调 | 　↳ `plots.map(fn) callback(plot, index)` | （内联小回调） |  |
| <a id="u-b619407874"></a>L144 | 函数 | ↳ `fieldBox()` | 田地容器 HTML：远景 `SCENE` 加 `.fm-field`。 | ← [`renderField`](#u-ba70f43472) [`renderSocial`](#u-2aa7a99956) |
| <a id="u-ba70f43472"></a>L146–179 | 函数 | ↳ `renderField()` | 渲染田地页：上次选的种子超出当前农场等级时换回糯米；更新田块；工具区在选中生长中的田时显示倒计时与「施肥加速」（每茬一次，施过后变灰），另有带数量的全部收获/照料/播种按钮和种子栏。 | → [`find`](#u-e158c4544f) [`levelOf`](#u-cacbf2be79) [`patch`](#u-e483e8d0e9) [`fieldBox`](#u-b619407874) [`fieldItems`](#u-e032ded870) [`plotState`](#u-0645ee827e) …+6 |
| <a id="u-47c7e827d3"></a>L153 | 函数 | 　↳ `count(state)` | `count(state)`：统计处于某状态的田块数，供批量按钮显示数量和禁用。 | → [`plotState`](#u-0645ee827e)<br>← [`renderField`](#u-ba70f43472) |
| <a id="u-e4d2f667ee"></a>L153 | 回调 | 　　↳ `plots.filter(fn) callback(plot)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-157c0e9b18"></a>L172–176 | 回调 | 　↳ `catalog.CROPS.map(fn) callback(item)` | 生成种子栏的一个按钮：作物图、名称、价格与生长秒数；农场等级不够时禁用并显示解锁等级，当前种子标 `aria-pressed`。 |  |
| <a id="u-ed0ff9c540"></a>L183–200 | 函数 | ↳ `penCard(pen, index)` | 一个畜栏卡片：空栏给「挑一只」，否则按状态显示收取、喂玉米（玉米不够时改成「缺玉米，去种」）或生产倒计时，标题旁有「放走」，另有洁净度一行与清扫；洁净度低于 60 时场景变脏并提示少收。 | → [`find`](#u-e158c4544f) [`yard`](#u-1a3f807879) [`name`](#u-f9f1f24312) [`stock`](#u-f926dd3e53) [`progress`](#u-000c437b02) [`timer`](#u-d324913b0d) …+2<br>← [`renderRanch`](#u-e24005817d) |
| <a id="u-e24005817d"></a>L202–213 | 函数 | ↳ `renderRanch()` | 渲染牧场页：畜栏卡片，工具区放等宽的「全部收取」「全部清扫」（玉米库存显示在顶部状态条）。 | → [`patch`](#u-e483e8d0e9) [`penCard`](#u-ed0ff9c540) |
| <a id="u-1c6b07b2ea"></a>L205 | 回调 | 　↳ `pens.map(fn) callback(pen, index)` | （内联小回调） |  |
| <a id="u-2e7d148081"></a>L206 | 回调 | 　↳ `pens.filter(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-6562ddd4ee"></a>L211 | 回调 | 　↳ `pens.some(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-73cac010e1"></a>L217–237 | 函数 | ↳ `pondCard(pond, index)` | 一个鱼塘卡片：空塘给「投鱼苗」；否则标题旁写这一网预计的收获，下面是水质一行、水质低于 96 时的「增氧」，以及到点后的「起网」或倒计时与本轮一次的「撒食」。水质低于 60 时水色变浑并提示。 | → [`find`](#u-e158c4544f) [`pool`](#u-d31f3f0c7b) [`name`](#u-f9f1f24312) [`timer`](#u-d324913b0d) [`art`](#u-c0623856d3) [`gauge`](#u-ae5a713ab9) …+1<br>← [`renderPond`](#u-527ca23ff4) |
| <a id="u-8e3c3a8f7f"></a>L226–229 | 回调 | 　↳ `Object.entries(species.yield).map(fn) callback([id, base])` | 算出一种产物预计能收几份：只有鳞肉受水质影响，与服务器起网的算法一致。 |  |
| <a id="u-527ca23ff4"></a>L239–245 | 函数 | ↳ `renderPond()` | 渲染鱼塘页：鱼塘卡片加「全部起网」按钮（数量只算服务器已标 `ready` 的塘）。 | → [`patch`](#u-e483e8d0e9) [`pondCard`](#u-73cac010e1) |
| <a id="u-4f59a9c50e"></a>L242 | 回调 | 　↳ `ponds.map(fn) callback(pond, index)` | （内联小回调） |  |
| <a id="u-857927ad74"></a>L243 | 回调 | 　↳ `ponds.filter(fn) callback(pond)` | （内联小回调） |  |
| <a id="u-cd4f256a95"></a>L249–265 | 函数 | ↳ `guestCard(order, index)` | `guestCard(order, index)`：客栈一个客位，分离店等下一位、用餐中、等菜三种；等菜时列出食材（缺的标红）、耐心倒计时和「婉拒」，食材不够时按钮改为花钱「临时采买」上菜。 | → [`find`](#u-e158c4544f) [`timer`](#u-d324913b0d) [`art`](#u-c0623856d3) [`progress`](#u-000c437b02) [`stock`](#u-f926dd3e53) [`name`](#u-f9f1f24312) …+1<br>← [`renderInn`](#u-a30fd25dc5) |
| <a id="u-1a6af8d7ae"></a>L258 | 回调 | 　↳ `need.some(fn) callback([id, count])` | （内联小回调） |  |
| <a id="u-422bdc8734"></a>L261 | 回调 | 　↳ `need.map(fn) callback([id, count])` | （内联小回调） |  |
| <a id="u-a30fd25dc5"></a>L267–271 | 函数 | ↳ `renderInn()` | 渲染客栈页：各客位卡片和一句玩法提示。 | → [`patch`](#u-e483e8d0e9) [`guestCard`](#u-cd4f256a95) |
| <a id="u-c2e24b16d5"></a>L269 | 回调 | 　↳ `data.farm.orders.map(fn) callback(order, index)` | （内联小回调） |  |
| <a id="u-9219742817"></a>L275–286 | 函数 | ↳ `renderStore()` | 渲染仓房页：列出数量大于 0 的产物及「卖 1」「全卖」按钮（不足 1 份时禁用），空仓给提示；工具区按整数份估算全部卖掉的总价。 | → [`stock`](#u-f926dd3e53) [`patch`](#u-e483e8d0e9) [`art`](#u-c0623856d3) [`name`](#u-f9f1f24312) [`amountText`](#u-7c965cf1b7) |
| <a id="u-aba921e595"></a>L276 | 回调 | 　↳ `Object.entries(catalog.PRODUCTS).filter(fn) callback([id])` | （内联小回调） |  |
| <a id="u-bf6dec60f4"></a>L278–283 | 回调 | 　↳ `goods.map(fn) callback([id, product])` | 生成仓房的一行货品：图标、名称、类别与单价、数量和两个出售按钮（`data-act="sell_product"`，全卖带 `data-all`）。 |  |
| <a id="u-cfb9936b81"></a>L284 | 回调 | 　↳ `goods.reduce(fn) callback(sum, [id, product])` | （内联小回调） |  |
| <a id="u-e9d6dafff1"></a>L290 | 函数 | ↳ `friendRow(friend, action)` | `friendRow(friend, action)`：好友列表一行，显示头像、转义后的昵称与农庄号，右侧放传入的按钮 HTML。 | → [`avatarHtml`](#u-a09ab1c6cc)<br>← [`renderSocial`](#u-2aa7a99956) |
| <a id="u-2aa7a99956"></a>L292–319 | 函数 | ↳ `renderSocial()` | 渲染好友页：串门中则显示对方田地、头像和返回按钮；否则在载入占位之后显示我的农庄号、关注表单、好友/关注了我/等对方回关三个列表和最近 20 条来访记录。 | → [`patch`](#u-e483e8d0e9) [`fieldBox`](#u-b619407874) [`fieldItems`](#u-e032ded870) [`avatarHtml`](#u-a09ab1c6cc) [`levelOf`](#u-cacbf2be79) [`section`](#u-cf5cbae3eb) …+3 |
| <a id="u-cf5cbae3eb"></a>L305 | 函数 | 　↳ `section(title, rows)` | `section(title, rows)`：好友页的一个带标题列表，没有条目时返回空串。 | ← [`renderSocial`](#u-2aa7a99956) |
| <a id="u-a370a6e3f2"></a>L312 | 回调 | 　↳ `friends.map(fn) callback(friend)` | （内联小回调） |  |
| <a id="u-2ebb3a6089"></a>L313 | 回调 | 　↳ `followers.map(fn) callback(friend)` | （内联小回调） |  |
| <a id="u-5d39179185"></a>L314 | 回调 | 　↳ `waiting.map(fn) callback(friend)` | （内联小回调） |  |
| <a id="u-fd84c860bb"></a>L315 | 回调 | 　↳ `inbox.slice(0, 20).map(fn) callback(mail)` | （内联小回调） |  |
| <a id="u-1a58395c8a"></a>L323–361 | 函数 | ↳ `renderFrame()` | `renderFrame()`：渲染页签（有可做的事时加小红点）、顶部状态条（客栈页显示口碑评级，其余显示对应等级与经验，牧场另显示玉米库存，仓房和好友页按农场算）和「今日庄务」侧栏（任务和领奖按钮）。 | → [`plotState`](#u-0645ee827e) [`patch`](#u-e483e8d0e9) [`levelOf`](#u-cacbf2be79) [`bar`](#u-b8a01fafd0) [`level`](#u-2b67fa0fad) [`amountText`](#u-7c965cf1b7) …+1<br>← [`render`](#u-eb2468806b) [`loadSocial`](#u-1ccb4a2a7f) |
| <a id="u-05542a94bc"></a>L326 | 回调 | 　↳ `farm.plots.some(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-7b1800f1c1"></a>L327 | 回调 | 　↳ `farm.pens.some(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-2f5f00f795"></a>L328 | 回调 | 　↳ `farm.ponds.some(fn) callback(pond)` | （内联小回调） |  |
| <a id="u-c860e2170d"></a>L331–334 | 回调 | 　↳ `TABS.map(fn) callback([key, label])` | 生成一个页签按钮：带 `data-farm-tab`、`aria-selected`，有待办时附加提示点。 |  |
| <a id="u-f5b3e432d3"></a>L338 | 回调 | 　↳ `catalog.RATINGS.map(fn) callback(rating)` | （内联小回调） |  |
| <a id="u-7a32e95649"></a>L353 | 回调 | 　↳ `catalog.TASKS.map(fn) callback(task)` | （内联小回调） |  |
| <a id="u-ab899d6503"></a>L354 | 回调 | 　↳ `tasks.every(fn) callback(task)` | （内联小回调） |  |
| <a id="u-4fe6d1f90a"></a>L358 | 回调 | 　↳ `tasks.map(fn) callback(task)` | （内联小回调） |  |
| <a id="u-eb2468806b"></a>L364–371 | 函数 | ↳ `render()` | 页面激活且已有数据时，先用 `settle` 推进到点的状态，再重画框架和当前页签，记下 `data-tab` 并立即刷新倒计时。 | → [`settle`](#u-ec47323176) [`renderFrame`](#u-1a58395c8a) [`paintTimers`](#u-cf924607c9)<br>← [`createFarmView`](#u-17d65e6a7a) [`sync`](#u-20324896c6) [`act`](#u-677a937139) [`over`](#u-8be429f753) [`loadSocial`](#u-1ccb4a2a7f) [`tapPlot`](#u-06142f3203) …+7 |
| <a id="u-7804714f41"></a>L375–391 | 函数 | ↳ `apply(next)` | 接收服务器返回的农庄：更新数值表、数据和版本号 `revision`；时间差取最快一次的，相差 5 秒以上才重算，免得倒计时往回跳；从问题发作、产出、成熟、客人各时刻里取最早者定下次同步时间（至少 1 秒后），并回报余额。 | ← [`sync`](#u-20324896c6) [`act`](#u-677a937139) [`tapPlot`](#u-06142f3203) |
| <a id="u-773ab8e0ce"></a>L384 | 回调 | 　↳ `plots.filter(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-d42dbea357"></a>L384 | 回调 | 　↳ `plots.filter((plot) => plot.pending).map(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-7167d726fc"></a>L385 | 回调 | 　↳ `pens.filter(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-6e52c30259"></a>L385 | 回调 | 　↳ `pens.filter((pen) => pen.state === 'producing').map(fn) cal…(pen)` | （内联小回调） |  |
| <a id="u-e16048f2ad"></a>L386 | 回调 | 　↳ `ponds.filter(fn) callback(pond)` | （内联小回调） |  |
| <a id="u-80205fade9"></a>L386 | 回调 | 　↳ `ponds.filter((pond) => pond.state === 'growing').map(fn) ca…(pond)` | （内联小回调） |  |
| <a id="u-825876bd3f"></a>L387 | 回调 | 　↳ `orders.map(fn) callback(order)` | （内联小回调） |  |
| <a id="u-1b2db6db04"></a>L393–397 | 函数 | ↳ `fail(error, mark)` | `fail(error, mark)`：请求出错处理；账号已切换（`mark` 过期）则忽略，401 交给 `onAuthError`，其余弹错误提示。 | ← [`sync`](#u-20324896c6) [`send`](#u-53666ff617) |
| <a id="u-20324896c6"></a>L399–417 | 函数 | ↳ `async sync()` | 拉取 `farm/state`（首次带数值表）并重画，同时只跑一个，有动作排队时不拉；等待期间做过动作或换了账号则丢弃结果；失败时把下次同步推后 8 秒，首次加载失败则把错误写在舞台区。 | → [`apply`](#u-7804714f41) [`render`](#u-eb2468806b) [`now`](#u-bd5bece0d5) [`fail`](#u-1b2db6db04)<br>← [`createFarmView`](#u-17d65e6a7a) [`tick`](#u-a9f9b59dd8) [`show`](#u-cb07f5c2af) |
| <a id="u-53666ff617"></a>L420–439 | 函数 | ↳ `send(path, body, done, lost)` | 把动作请求串成队列依次发送，积压 24 个以上直接丢弃；账号切换后的请求和回应作废；出错后把 `syncAt` 置 0 以尽快重新同步，并调用 `lost` 让调用方收尾。 | → [`fail`](#u-1b2db6db04)<br>← [`act`](#u-677a937139) [`loadSocial`](#u-1ccb4a2a7f) [`tapPlot`](#u-06142f3203) [`openVisit`](#u-78eaf4e0ea) [`follow`](#u-03a21b293d) |
| <a id="u-a7ff002b1c"></a>L424–438 | 回调 | 　↳ `async queue.then(fn) callback()` | 队列里的单个请求：发送前后都核对 `token`，成功调 `done`，失败走 `fail` 并调用 `lost`，最后递减 `queued`。 |  |
| <a id="u-04f6867672"></a>L441–454 | 函数 | ↳ `float(index, text)` | 在指定田块上方飘一行结果文字，左右不超出田地，动画结束后移除；找不到该田块时改用普通提示。 | ← [`act`](#u-677a937139) |
| <a id="u-1fca23908e"></a>L445 | 回调 | 　↳ `[land, plot].map(fn) callback(element)` | （内联小回调） |  |
| <a id="u-4c17997194"></a>L453 | 回调 | 　↳ `label.addEventListener('animationend') callback()` | （内联小回调） |  |
| <a id="u-677a937139"></a>L457–476 | 函数 | ↳ `act(action, body = {})` | 向 `farm/action` 发一个农庄动作。同一格或同一对象的动作没回来之前不重复发（卖货除外），田地动作会先把那格标成发送中。 | → [`send`](#u-53666ff617) [`apply`](#u-7804714f41) [`over`](#u-8be429f753) [`float`](#u-04f6867672) [`render`](#u-eb2468806b)<br>← [`createFarmView`](#u-17d65e6a7a) [`tapPlot`](#u-06142f3203) [`choose`](#u-e547843062) [`ask`](#u-b5db4908cf) |
| <a id="u-8be429f753"></a>L464–468 | 函数 | 　↳ `over()` | 动作结束后的收尾：去掉进行中的标记，记下结束时间（`tapPlot` 用它挡住误点）并重画。 | → [`render`](#u-eb2468806b)<br>← [`act`](#u-677a937139) |
| <a id="u-6d4b5095af"></a>L469–474 | 回调 | 　↳ `send('farm/action') callback(next)` | 动作成功后应用新数据并收尾；田地页的单格操作用飘字显示结果，其余用提示条。 |  |
| <a id="u-1ccb4a2a7f"></a>L478–489 | 函数 | ↳ `loadSocial()` | `loadSocial()`：拉取好友与来访数据，有未读时随后标记已读。 | → [`send`](#u-53666ff617) [`render`](#u-eb2468806b) [`renderFrame`](#u-1a58395c8a)<br>← [`createFarmView`](#u-17d65e6a7a) |
| <a id="u-4019ab2de6"></a>L479–488 | 回调 | 　↳ `send('farm/social') callback(next)` | 保存好友数据并重画；有未读来访就再发一次标记已读的请求，并清掉页签红点。 |  |
| <a id="u-44b2dd7415"></a>L483–486 | 回调 | 　　↳ `send('farm/inbox_read') callback()` | 标记已读后清掉 `data.unread`，重画框架以去掉页签红点。 |  |
| <a id="u-06142f3203"></a>L491–519 | 函数 | ↳ `tapPlot(index)` | 点田块：动作还没回来或刚结束不到 350ms 的那格不处理。串门时尝试摘取，自己家则按状态播种、处理问题、收获，生长中的切换选中。 | → [`send`](#u-53666ff617) [`apply`](#u-7804714f41) [`render`](#u-eb2468806b) [`openVisit`](#u-78eaf4e0ea) [`plotState`](#u-0645ee827e) [`act`](#u-677a937139)<br>← [`createFarmView`](#u-17d65e6a7a) |
| <a id="u-7b7464c504"></a>L498–504 | 回调 | 　↳ `send('farm/steal') callback #2(next)` | 摘取成功：应用新数据并重画，提示结果。 |  |
| <a id="u-4aef8bf19b"></a>L504–507 | 回调 | 　↳ `send('farm/steal') callback #3()` | 摘取失败：去掉标记，还在串门就重新拉一次对方的田地。 |  |
| <a id="u-e547843062"></a>L521–538 | 函数 | ↳ `choose(kind, index)` | 弹窗挑选要养的动物或要投的鱼苗，列出说明、周期产出和价格，等级不够的禁用；选中后关弹窗并发 `buy_animal` 或 `stock_pond`，动物会放进点的那一栏。 | → [`level`](#u-2b67fa0fad) [`name`](#u-f9f1f24312) [`art`](#u-c0623856d3) [`act`](#u-677a937139)<br>← [`createFarmView`](#u-17d65e6a7a) |
| <a id="u-9fb60b29a3"></a>L525–530 | 回调 | 　↳ `list.map(fn) callback(item)` | 生成弹窗里的一个动物或鱼种条目：图标、名称、简介、产出秒数与数量、喂食量和购买按钮。 |  |
| <a id="u-96d10390be"></a>L527 | 回调 | 　　↳ `Object.entries(item.yield).map(fn) callback([id, count])` | （内联小回调） |  |
| <a id="u-aa6cc0db3c"></a>L532–536 | 回调 | 　↳ `button.addEventListener('click') callback()` | 点选条目：关闭弹窗，把动物买进 `index` 号栏，或向 `index` 号塘投苗。 |  |
| <a id="u-b5db4908cf"></a>L541–548 | 函数 | ↳ `ask(title, text, label, action, body)` | 弹出「取消 / 确定」的确认框，确定后发出指定动作。 | → [`act`](#u-677a937139)<br>← [`askRelease`](#u-d4f588918f) [`askExpand`](#u-1ec4dde8d0) |
| <a id="u-f106d78c13"></a>L544–547 | 回调 | 　↳ `document.querySelector('#modalBody [data-yes]').addEventLis…()` | 确认后关闭弹窗并发出动作。 |  |
| <a id="u-d4f588918f"></a>L550–556 | 函数 | ↳ `askRelease(index)` | 放走动物前的确认：说明花掉的缘元不退，正在生产或有产物没收时提醒会一起放弃，确定后发 `release_pen`。 | → [`find`](#u-e158c4544f) [`name`](#u-f9f1f24312) [`ask`](#u-b5db4908cf)<br>← [`createFarmView`](#u-17d65e6a7a) |
| <a id="u-1ec4dde8d0"></a>L558–562 | 函数 | ↳ `askExpand()` | 开垦新田前的确认，写明价格和是第几块田。 | → [`ask`](#u-b5db4908cf)<br>← [`createFarmView`](#u-17d65e6a7a) |
| <a id="u-fc61af7783"></a>L565–573 | 函数 | ↳ `sowCorn()` | 从牧场的「缺玉米，去种」跳到田地并选好玉米种子；等级不够时提示要几级。 | → [`find`](#u-e158c4544f) [`level`](#u-2b67fa0fad) [`pickSeed`](#u-230bd1dadc) [`render`](#u-eb2468806b)<br>← [`createFarmView`](#u-17d65e6a7a) |
| <a id="u-230bd1dadc"></a>L575–579 | 函数 | ↳ `pickSeed(id)` | 选中一种种子，存到本机并重画。 | → [`render`](#u-eb2468806b)<br>← [`createFarmView`](#u-17d65e6a7a) [`sowCorn`](#u-fc61af7783) |
| <a id="u-78eaf4e0ea"></a>L581–587 | 函数 | ↳ `openVisit(player)` | 去某位好友的农庄，拉取田地后显示。 | → [`send`](#u-53666ff617) [`render`](#u-eb2468806b)<br>← [`createFarmView`](#u-17d65e6a7a) [`tapPlot`](#u-06142f3203) |
| <a id="u-51e523ef1e"></a>L583–586 | 回调 | 　↳ `send('farm/visit') callback(next)` | 拿到好友田地后记为 `visit` 并重画。 |  |
| <a id="u-935aee11e2"></a>L591–619 | 回调 | ↳ `root.addEventListener('click') callback(event)` | 农庄页统一的点击分发：切页签（离开串门）、点田块、开垦、放走动物、去种玉米、选种子、`data-act` 动作、打开挑选弹窗、串门与返回、关注/取关、复制农庄号（复制不了时提示长按）。 |  |
| <a id="u-743cecd4d5"></a>L617 | 回调 | 　↳ `copyText(social.player).then(fn) callback(done)` | （内联小回调） |  |
| <a id="u-c7d80516d7"></a>L620–623 | 回调 | ↳ `root.addEventListener('submit') callback(event)` | 关注表单提交：阻止默认跳转，按输入的农庄号关注。 |  |
| <a id="u-8881d6feac"></a>L624–626 | 回调 | ↳ `document.addEventListener('visibilitychange') callback()` | 页面从后台切回且农庄页激活时立即同步一次。 |  |
| <a id="u-03a21b293d"></a>L628–634 | 函数 | ↳ `follow(player, on)` | `follow(player, on)`：发 `farm/follow` 关注或取消关注。 | → [`send`](#u-53666ff617) [`render`](#u-eb2468806b)<br>← [`createFarmView`](#u-17d65e6a7a) |
| <a id="u-ac2a2aeece"></a>L629–633 | 回调 | 　↳ `send('farm/follow') callback(next)` | 用返回的好友数据重画并显示结果提示。 |  |
| <a id="u-1b9b976135"></a>L636–641 | 函数 | ↳ `leaveVisit()` | `leaveVisit()`：退出串门回到自己的农庄；本来没在串门返回 `false`。 | → [`render`](#u-eb2468806b)<br>← [`createFarmView`](#u-17d65e6a7a) [`back`](#u-1b8c58abce) |
| <a id="u-cb92fd3008"></a>L644–646 | 回调 | ↳ `root.addEventListener('pointerdown') callback()` | 记下按下的时刻，按住期间 `tick` 不重画。 |  |
| <a id="u-9e3515dccd"></a>L647–649 | 回调 | ↳ `window.addEventListener(type) callback()` | 松手后稍等再清掉按下标记，让这次点击先落在原来的元素上。 |  |
| <a id="u-e1c58b8787"></a>L647–649 | 回调 | 　↳ `setTimeout(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a9f9b59dd8"></a>L651–655 | 函数 | ↳ `tick()` | 每 500 毫秒一次：页面可见且没有按住时重画（刷新倒计时与状态），到了 `syncAt` 就同步；首次加载失败也靠它重试。 | → [`render`](#u-eb2468806b) [`now`](#u-bd5bece0d5) [`sync`](#u-20324896c6) |
| <a id="u-cb07f5c2af"></a>L658–664 | 函数 | ↳ `show()` | `show()`：激活农庄页，先画已有数据、同步一次并启动 500 毫秒定时器；已激活时什么都不做。 | → [`render`](#u-eb2468806b) [`sync`](#u-20324896c6) |
| <a id="u-0519fd6afa"></a>L665–670 | 函数 | ↳ `hide()` | `hide()`：停用并清定时器，同时退出串门、取消选中田块。 |  |
| <a id="u-cc9cf3b095"></a>L672–682 | 函数 | ↳ `reset()` | 切换账号时停用页面、让在途请求作废并允许马上重新同步、清空农庄与好友数据和各种进行中的标记、回到田地页签并清空各容器。 |  |
| <a id="u-1b8c58abce"></a>L684 | 函数 | ↳ `back()` | `back()`：给返回键用，仅在农庄页激活且正在串门时退回自己家并返回 `true`。 | → [`leaveVisit`](#u-1b9b976135) |

### `public/_v024/minigames/pass/foley.js` <a id="f-dd3658b1c8"></a>

> 开盒音效（ES module）：用 WebAudio 现场合成全部声音，没有音频文件，导出 `foley`。包括拿起、撕条、弹开、滑出、翻面等动作音和五档星级的揭晓音。静音设置存在 `localStorage`，由 `reveal.js` 的声音按钮切换；播放由 `reveal.js` 和 `unbox.js` 触发。

- 类型 js · 257 行 · 9,552 字节 · blob `e6f9c02f02` · 解析：acorn (module) · 索引单元 28
- 被引用：[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导出**：[`foley`](#u-cc9e8cc7c7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d31b5c8350"></a>L2 | const | `RATE` | 合成音效用的采样率 44100 Hz。 |  |
| <a id="u-9a4df294b5"></a>L3 | const | `MUTED_KEY` | 声音开关在 `localStorage` 里的键名，值为 `1` 表示静音。 |  |
| <a id="u-d56cfb3185"></a>L4–7 | const | `LENGTHS` 键：`lift` `grip` `fiber` `rip` `pop` `slide` `flip` `on` `common` `rare` `epic` `legendary` … | 各个音效的时长（毫秒），也用来判断音效名是否存在。 |  |
| <a id="u-62d92c10d1"></a>L8 | const | `TUNED` | 有音高的音效名集合，播放时不做随机变速，避免跑调。 |  |
| <a id="u-a1a10af878"></a>L9 | 函数 | `frames(ms)` | 把毫秒换算成采样数。 | ← [`render`](#u-b4bb460d08) [`band`](#u-59741f72e4) |
| <a id="u-31164ddab0"></a>L10 | 函数 | `jitter(amount)` | 返回正负 `amount` 之间的随机数，让每次声音略有不同。 | ← [`render`](#u-b4bb460d08) [`rub`](#u-b85489172d) [`foley.play`](#u-b180e54cc8) |
| <a id="u-b4bb460d08"></a>L13–186 | 函数 | `render(context, name, position)` | 合成一个双声道音效缓冲：按名称叠加几种发声单元，再加短回声、压限和收尾淡出。`position` 是 0–1 的左右位置，只有撕封条的 `fiber` 用到。6 星的揭晓音是在 5 星的上面再叠低音和三个高音。 | → [`frames`](#u-a1a10af878) [`rub`](#u-b85489172d) [`tap`](#u-0e7c7fce86) [`band`](#u-59741f72e4) [`jitter`](#u-31164ddab0) [`metal`](#u-e3f2b35961) …+1<br>← [`foley.play`](#u-b180e54cc8) |
| <a id="u-59741f72e4"></a>L20–51 | 函数 | ↳ `band(at, length, hz, level, pan, q = 0, attack = 0.7)` | 基本发声单元：`q` 为 0 时生成衰减正弦，大于 0 时生成带通噪声，按左右位置混入两个声道。 | → [`frames`](#u-a1a10af878)<br>← [`render`](#u-b4bb460d08) [`tap`](#u-0e7c7fce86) [`rub`](#u-b85489172d) [`metal`](#u-e3f2b35961) [`glass`](#u-d4929f5f0a) |
| <a id="u-0e7c7fce86"></a>L52–57 | 函数 | ↳ `tap(at, pitch, level, pan = 0)` | 敲击声：两层低频加两下短噪声。 | → [`band`](#u-59741f72e4)<br>← [`render`](#u-b4bb460d08) |
| <a id="u-b85489172d"></a>L58–65 | 函数 | ↳ `rub(at, ms, level, from, to, pitch = 1)` | 摩擦声：两层带通噪声加一串随机细碎声，声像从 `from` 移到 `to`。 | → [`band`](#u-59741f72e4) [`jitter`](#u-31164ddab0)<br>← [`render`](#u-b4bb460d08) |
| <a id="u-e3f2b35961"></a>L66–71 | 函数 | ↳ `metal(at, pitch, level, pan, ms)` | 金属碰撞声：一下起音加三层泛音。 | → [`band`](#u-59741f72e4)<br>← [`render`](#u-b4bb460d08) |
| <a id="u-d4929f5f0a"></a>L72–78 | 函数 | ↳ `glass(at, pitch, level, pan, ms)` | 玻璃质感的和声音符，由基音、轻微失谐的副本和两个泛音组成；品质音效用它搭和弦。 | → [`band`](#u-59741f72e4)<br>← [`render`](#u-b4bb460d08) |
| <a id="u-a134ce3093"></a>L188 | const | `cache` | 已合成音效的缓存，撕封条和摇盒子除外。 |  |
| <a id="u-853a82c75e"></a>L189 | const | `sources` | 正在播放的声源集合，最多同时 10 个，静音时全部停掉。 |  |
| <a id="u-edcf96e2d8"></a>L190 | let | `context` | 共用的 `AudioContext`，首次 `unlock` 时创建。 |  |
| <a id="u-172b8831a3"></a>L191 | let | `muted` | 是否静音，启动时从 `localStorage` 读取。 |  |
| <a id="u-b1868fda2e"></a>L192 | let | `tooth` | 撕封条已经响到第几格，防止同一格重复出声。 |  |
| <a id="u-7d3f7efc80"></a>L193 | let | `lastFiber` | 上一次纤维声的播放时间，用来限制间隔。 |  |
| <a id="u-2508c41465"></a>L194–196 | 语句 | `try` | 模块加载时读取静音设置；读不到就默认开声音。 |  |
| <a id="u-9024bf507f"></a>L198–203 | 函数 | `stop(source)` | 停止并移除一个声源，已经停了也不报错。 | ← [`foley.toggle`](#u-d3ca6a4f0b) [`foley.play`](#u-b180e54cc8) |
| <a id="u-cc9e8cc7c7"></a>L205–257 | const | `foley` 键：`muted` `unlock` `toggle` `play` `tear` | 开盒音效的对外接口：`muted`、`unlock`、`toggle`、`play` 和 `tear`，由 `reveal.js` 与 `unbox.js` 共用。 |  |
| <a id="u-6d060e4cae"></a>L206–208 | 函数 | ↳ `foley.muted()` | 返回当前是否静音。 |  |
| <a id="u-09825a829d"></a>L210–216 | 函数 | ↳ `foley.unlock()` | 在用户操作之后创建或恢复 `AudioContext`；静音或浏览器不支持时不动作。 |  |
| <a id="u-5725108c9b"></a>L215 | 回调 | 　↳ `context.resume().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-d3ca6a4f0b"></a>L217–228 | 函数 | ↳ `foley.toggle()` | 切换静音并保存设置：关掉时停止所有声音，打开时播一声提示音；返回切换后的状态。 | → [`stop`](#u-9024bf507f) |
| <a id="u-b180e54cc8"></a>L229–245 | 函数 | ↳ `foley.play(name, position = 0.5)` | 播放一个音效；静音、没调过 `unlock` 或音效名不存在时什么都不做。除 `fiber` 每次按 `position`（0–1 的左右位置）重新合成外，其余合成一次后缓存。开关提示音和四档品质音保持原调，其他音效带一点随机变速；同时发声满 10 个时先停掉最早的。 | → [`render`](#u-b4bb460d08) [`jitter`](#u-31164ddab0) [`stop`](#u-9024bf507f) |
| <a id="u-f1571707ad"></a>L241 | 函数 | 　↳ `source.onended()` | 声源播完后从集合里移除。 |  |
| <a id="u-2fab396b21"></a>L247–256 | 函数 | ↳ `foley.tear(progress)` | 撕封条时按进度出声：进度分 32 格，每进一格播一次纤维断裂声，两声间隔不小于 31 毫秒；进度回退后重新计数。 |  |

### `public/_v024/minigames/pass/home.js` <a id="f-bb7b01695a"></a>

> 首页卡片脚本（ES module），由 `app.js` 导入 `createHomeView` 并注入接口与跳转能力。负责黄历、签到与低保、图鉴进度、行情摘要（每 15 秒刷新）和最近抽到的卡；轮播、公告和活动仍由 `app.js` 渲染。

- 类型 js · 177 行 · 7,400 字节 · blob `6f0ba90f41` · 解析：acorn (module) · 索引单元 35
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)

**导出**：[`createHomeView`](#u-c3534b4ef9)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ee7cc4fb4b"></a>L2 | 函数 | `$(selector)` | `document.querySelector` 的简写。 | ← [`createHomeView`](#u-c3534b4ef9) |
| <a id="u-b550edf3c3"></a>L3 | const | `POLL_MS` | 首页行情摘要的刷新间隔，15 秒。 |  |
| <a id="u-e540b211e0"></a>L4 | const | `DAY` | 一天的秒数。 |  |
| <a id="u-20131a6c8e"></a>L5 | const | `INDEX_CODE` | 首页展示的大盘指数代码 `TERRA-ETF`。 |  |
| <a id="u-75ed8955a7"></a>L6 | const | `WEEKDAYS` | 周几的中文字。 |  |
| <a id="u-ccc8c9efd7"></a>L8 | const | `GOOD` | 黄历「宜」的候选词。 |  |
| <a id="u-10aa6953c9"></a>L9 | const | `BAD` | 黄历「忌」的候选词。 |  |
| <a id="u-c4559f2b83"></a>L11 | 函数 | `formatPercent(value)` | 把比例转成带正号、两位小数的百分比文字。 | ← [`renderMarket`](#u-42eb12ea7d) |
| <a id="u-dc49dcab31"></a>L12 | 函数 | `toneOf(value)` | 按正负返回 `up`、`down` 或 `flat`，用于拼接 `mk-*` 颜色类。 | ← [`renderMarket`](#u-42eb12ea7d) |
| <a id="u-2eab274b64"></a>L15–19 | 函数 | `pickTwo(list, seed)` | 按种子从列表里取两个不重复的词；同一天种子相同，所以所有人看到的黄历一样。 | ← [`renderAlmanac`](#u-e3cd071250) |
| <a id="u-41aed313fa"></a>L21–29 | 函数 | `sparkline(bars, tone)` | 把 K 线收盘价画成一条带底色的 SVG 走势线，少于两根时返回空串。 | ← [`renderMarket`](#u-42eb12ea7d) |
| <a id="u-f74fbdb85c"></a>L23 | 回调 | ↳ `bars.map(fn) callback(bar)` | （内联小回调） |  |
| <a id="u-08743241fc"></a>L26 | 回调 | ↳ `closes.map(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-c3534b4ef9"></a>L31–177 | 函数 | `createHomeView({ api, esc, showToast, onBalance, onAuthError, openMarket, openView, openCard, recentCards, codexPr…)` | 创建首页卡片控制器：黄历、签到与低保、图鉴进度、行情摘要和最近抽到。所需能力由 `app.js` 注入，返回 `show`、`hide`、`refreshWelfare`。用 `token` 作废离开页面后才返回的请求。 | → [`$`](#u-ee7cc4fb4b) [`claim`](#u-82b940600d)<br>← [`boot`](#u-f4d63666b2) |
| <a id="u-e3cd071250"></a>L48–55 | 函数 | ↳ `renderAlmanac()` | 按北京时间显示日期、周几和当天的宜忌。 | → [`pickTwo`](#u-2eab274b64)<br>← [`show`](#u-2aae6af703) |
| <a id="u-a94e447c43"></a>L54 | 回调 | 　↳ `[['宜', GOOD, seed * 31], ['忌', BAD, seed * 17]] .map(fn) ca…([label, list, key])` | （内联小回调） |  |
| <a id="u-f997562619"></a>L57–62 | 函数 | ↳ `renderWelfare({ checkin, relief })` | 渲染签到按钮（写明能领多少，已签到则禁用）；符合条件时才出现领低保按钮。 | ← [`loadWelfare`](#u-eb32b50d00) [`claim`](#u-82b940600d) |
| <a id="u-d90cab23e6"></a>L64–68 | 函数 | ↳ `renderCodex()` | 更新图鉴进度文字和进度条。 | ← [`show`](#u-2aae6af703) |
| <a id="u-2fa803a3c0"></a>L70–75 | 函数 | ↳ `renderRecent()` | 渲染最近抽到的 10 张卡（中文名，类名用传入的 `tier`）；一张都没有时显示去抽卡的引导。 | ← [`show`](#u-2aae6af703) |
| <a id="u-bc899a19b0"></a>L73 | 回调 | 　↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-42eb12ea7d"></a>L77–94 | 函数 | ↳ `renderMarket(data)` | 渲染行情摘要：大盘指数价格与走势线、当日涨跌幅最大的 3 个标的，以及自己的持仓笔数和浮动盈亏。 | → [`toneOf`](#u-dc49dcab31) [`formatPercent`](#u-c4559f2b83) [`sparkline`](#u-41aed313fa)<br>← [`loadMarket`](#u-1977e85fb6) |
| <a id="u-6cefe8e43f"></a>L78 | 回调 | 　↳ `data.symbols.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3c40d352fb"></a>L79 | 回调 | 　↳ `data.symbols.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-516e9858ad"></a>L80 | 回调 | 　↳ `data.symbols.filter((item) => item !== index) .sort(fn) cal…(a, b)` | （内联小回调） |  |
| <a id="u-70a5c9f900"></a>L82 | 回调 | 　↳ `mine.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-2ae237859d"></a>L90–91 | 回调 | 　↳ `movers.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-eb32b50d00"></a>L96–105 | 函数 | ↳ `async loadWelfare()` | 请求 `welfare` 并渲染签到区；401 回登录页，其他错误直接显示在卡片里。 | → [`renderWelfare`](#u-f997562619)<br>← [`claim`](#u-82b940600d) [`show`](#u-2aae6af703) [`refreshWelfare`](#u-bd13ae3a27) |
| <a id="u-1977e85fb6"></a>L107–115 | 函数 | ↳ `async loadMarket()` | 请求 `market_snapshot` 取大盘指数最近一天的 15 分钟 K 线并渲染摘要；请求失败时在卡片里显示原因，401 不处理。 | → [`renderMarket`](#u-42eb12ea7d)<br>← [`schedule`](#u-84396700f8) [`show`](#u-2aae6af703) |
| <a id="u-84396700f8"></a>L117–124 | 函数 | ↳ `schedule()` | 每 15 秒安排一次行情刷新，离开首页后停止。 | → [`loadMarket`](#u-1977e85fb6)<br>← [`show`](#u-2aae6af703) |
| <a id="u-7af9111bd7"></a>L120–123 | 回调 | 　↳ `async setTimeout(fn) callback()` | 定时回调：页面可见时刷新行情，再安排下一次。 |  |
| <a id="u-82b940600d"></a>L126–144 | 函数 | ↳ `async claim(button)` | 领取签到或低保：防重复点击，成功后更新余额、提示并重绘按钮；失败时提示并重新拉取状态，401 回登录页。 | → [`renderWelfare`](#u-f997562619) [`loadWelfare`](#u-eb32b50d00)<br>← [`createHomeView`](#u-c3534b4ef9) |
| <a id="u-15056e5262"></a>L146–154 | 回调 | ↳ `refs.root.addEventListener('click') callback(event)` | 首页点击委托：按 `data-*` 分发领取、打开某个标的、切换视图和查看卡片。 |  |
| <a id="u-2aae6af703"></a>L157–166 | 函数 | ↳ `show()` | 进入首页：渲染黄历、最近抽到和图鉴进度，拉取签到状态与行情，并开始定时刷新。 | → [`renderAlmanac`](#u-e3cd071250) [`renderRecent`](#u-2fa803a3c0) [`renderCodex`](#u-d90cab23e6) [`loadWelfare`](#u-eb32b50d00) [`loadMarket`](#u-1977e85fb6) [`schedule`](#u-84396700f8) |
| <a id="u-a6981dab1e"></a>L167–171 | 函数 | ↳ `hide()` | 离开首页：作废未返回的请求并停止定时刷新。 |  |
| <a id="u-bd13ae3a27"></a>L173–175 | 函数 | ↳ `refreshWelfare()` | 在弹窗里签到或领低保后，重新拉取首页的签到状态。 | → [`loadWelfare`](#u-eb32b50d00) |

### `public/_v024/minigames/pass/market-chart.js` <a id="f-c4e3dc4c2d"></a>

> 看盘图表模块（ES module），由 `market.js` 导入 `createChart` 和几个格式化函数。用一张 canvas 画分时或 K 线主图、均线或布林带、成交量，以及 MACD、RSI、KDJ 之一的副图，指标都在前端由 K 线算出；支持鼠标、触摸和键盘操作，涨跌同时用颜色和空心实心区分。

- 类型 js · 700 行 · 26,448 字节 · blob `b671dcb6ae` · 解析：acorn (module) · 索引单元 84
- 被引用：[`public/_v024/minigames/pass/market.js`](#f-010ff28e7d)

**导出**：[`pad2`](#u-2e9343ada0)、[`formatPrice`](#u-e8b869b23e)、[`formatPercent`](#u-2d68ffbd59)、[`toneOf`](#u-2f8f034ff1)、[`formatVolume`](#u-9e8c21bae5)、[`formatTime`](#u-35be9a2355)、[`createChart`](#u-1902a66651)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7f742a402a"></a>L6 | const | `AXIS_W` | 图表右侧价格轴的宽度（CSS 像素）。 |  |
| <a id="u-07c24170a9"></a>L7 | const | `AXIS_H` | 图表底部时间轴的高度（CSS 像素）。 |  |
| <a id="u-dbbbc87d5f"></a>L8 | const | `MIN_COUNT` | 缩放时最少显示的 K 线根数。 |  |
| <a id="u-a5603e78a1"></a>L9 | const | `MAX_COUNT` | 缩放时最多显示的 K 线根数；分时图可放宽到当天全部数据。 |  |
| <a id="u-464e17c2fb"></a>L10 | const | `EASE_MS` | 最新价滑动过渡的时长（毫秒），`glide` 使用。 |  |
| <a id="u-2e9343ada0"></a>L12 | 函数 | `pad2(value)` | 把数字补足两位；导出给 `market.js` 显示倒计时用。 | ← [`formatTime`](#u-35be9a2355) [`renderBrief`](#u-c7ff9d6733) [`renderTicker`](#u-74a5f39bdf) |
| <a id="u-e8b869b23e"></a>L13 | 函数 | `formatPrice(value)` | 价格保留两位小数，非有限数显示破折号；导出给 `market.js`。 | ← [`writeLegend`](#u-fb6e5e0239) [`writeTip`](#u-1633623693) [`draw`](#u-10d83b0f0f) [`tag`](#u-75ea1338de) [`renderBrief`](#u-c7ff9d6733) [`patchSymbols`](#u-f5ff22e6c4) …+7 |
| <a id="u-2d68ffbd59"></a>L14 | 函数 | `formatPercent(value, digits = 2)` | 比例转带正号的百分数，默认两位小数；导出给 `market.js`。 | ← [`writeTip`](#u-1633623693) [`draw`](#u-10d83b0f0f) [`renderBrief`](#u-c7ff9d6733) [`patchSymbols`](#u-f5ff22e6c4) [`renderQuote`](#u-86a4d8cbf5) [`renderSpot`](#u-d4d627b2d8) …+2 |
| <a id="u-2f8f034ff1"></a>L15 | 函数 | `toneOf(value)` | 按正负返回 `up`、`down` 或 `flat`，用于拼接 `mk-*` 颜色类；导出给 `market.js`。 | ← [`writeTip`](#u-1633623693) [`renderBrief`](#u-c7ff9d6733) [`patchSymbols`](#u-f5ff22e6c4) [`renderQuote`](#u-86a4d8cbf5) [`renderSpot`](#u-d4d627b2d8) [`netOf`](#u-6e9fd83a6b) …+4 |
| <a id="u-9e8c21bae5"></a>L18–23 | 函数 | `formatVolume(value)` | 成交量缩写：过亿显示「亿」，过万显示「万」，其余取整，非有限数显示破折号。 | ← [`writeTip`](#u-1633623693) [`draw`](#u-10d83b0f0f) [`renderQuote`](#u-86a4d8cbf5) |
| <a id="u-35be9a2355"></a>L26–32 | 函数 | `formatTime(seconds, mode = 'time')` | 把秒级时间戳按北京时间格式化成时分、月日（`day`）或月日时分（`full`）；导出给 `market.js`。 | → [`pad2`](#u-2e9343ada0)<br>← [`writeTip`](#u-1633623693) [`draw`](#u-10d83b0f0f) [`renderBrief`](#u-c7ff9d6733) [`renderTicker`](#u-74a5f39bdf) [`closedHtml`](#u-b2bb169841) [`feedHtml`](#u-1db7b2e9df) |
| <a id="u-085be5c278"></a>L34 | 注释 | `---------- 指标 ----------` |  |  |
| <a id="u-e3f69cdc6d"></a>L37–44 | 函数 | `sma(values, size)` | 简单移动平均，返回与输入等长的数组，前 `size - 1` 个位置为 `null`。 | ← [`boll`](#u-c01f7dca6f) [`compute`](#u-e317be7e10) |
| <a id="u-5046979624"></a>L39–43 | 回调 | ↳ `values.map(fn) callback(value, index)` | 滑动窗口求和：加入新值、减去移出窗口的旧值，攒够 `size` 个才返回均值。 |  |
| <a id="u-2a8412ad44"></a>L46–50 | 函数 | `ema(values, size)` | 指数移动平均，以首个值为初值，返回等长数组。 | ← [`macd`](#u-e280af1abb) |
| <a id="u-4cc1fabe60"></a>L49 | 回调 | ↳ `values.map(fn) callback(value)` | （内联小回调） |  |
| <a id="u-c01f7dca6f"></a>L52–61 | 函数 | `boll(closes, size = 20)` | 布林带：以 20 周期均线为中轨，上下各两倍标准差，返回 `[上轨, 中轨, 下轨]`，数据不足的位置为 `null`。 | → [`sma`](#u-e3f69cdc6d)<br>← [`compute`](#u-e317be7e10) |
| <a id="u-c73a901dc9"></a>L54–59 | 回调 | ↳ `mid.map(fn) callback(value, index)` | 算某个位置的带宽，即窗口内收盘价标准差的两倍；均线为 `null` 时也返回 `null`。 |  |
| <a id="u-0518ede3d8"></a>L60 | 回调 | ↳ `mid.map(fn) callback(value, i)` | （内联小回调） |  |
| <a id="u-4778166be9"></a>L60 | 回调 | ↳ `mid.map(fn) callback(value, i)` | （内联小回调） |  |
| <a id="u-e280af1abb"></a>L63–68 | 函数 | `macd(closes)` | MACD：12 与 26 周期 `ema` 之差为 `dif`，其 9 周期 `ema` 为 `dea`，柱值 `hist` 是两者之差的两倍。 | → [`ema`](#u-2a8412ad44) |
| <a id="u-9c70f9a274"></a>L65 | 回调 | ↳ `ema(closes, 12).map(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-8b79eded19"></a>L67 | 回调 | ↳ `dif.map(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-10bdaa1b78"></a>L70–82 | 函数 | `rsi(closes, size = 14)` | 14 周期 RSI，用平滑后的平均涨跌幅计算，前 14 个位置为 `null`，没有波动时返回 50。 |  |
| <a id="u-224cc93f56"></a>L73–81 | 回调 | ↳ `closes.map(fn) callback(value, index)` | 逐根更新平滑涨幅与跌幅并算出当前 RSI；头几根按已有根数加权。 |  |
| <a id="u-9296162a2b"></a>L84–103 | 函数 | `kdj(bars, size = 9)` | KDJ：9 周期 RSV 经两次三分之一平滑得到 K、D，J 为 `3K - 2D`，返回三条等长数组。 |  |
| <a id="u-0c73123c14"></a>L88–101 | 回调 | ↳ `bars.forEach(fn) callback(bar, index)` | 取窗口内最高最低价算 RSV，更新 K、D 并写入三条结果线；窗口内无波动时 RSV 取 50。 |  |
| <a id="u-b9170a865f"></a>L106–114 | 函数 | `averagePrice(bars)` | 分时图的均价线：按成交量加权的累计平均价。 | ← [`compute`](#u-e317be7e10) |
| <a id="u-b87a5e5bfd"></a>L109–113 | 回调 | ↳ `bars.map(fn) callback(bar)` | 累加成交额和成交量后返回当前均价；还没有成交量时用收盘价代替。 |  |
| <a id="u-49022d3d34"></a>L116 | 注释 | `---------- 图表 ----------` |  |  |
| <a id="u-1902a66651"></a>L119–700 | 函数 | `createChart({ canvas, legend, tip })` | 创建看盘图表控制器：接收画布、图例和十字线读数三个节点，持有视图状态与指标结果，绑定鼠标、触摸和键盘事件，返回 `zoom`、`redraw`、`update`、`reset`。 | → [`zoom`](#u-4d3cbb717b) [`locate`](#u-4462b3a59d) [`spread`](#u-a2b26db02e) [`draw`](#u-10d83b0f0f) [`clampOffset`](#u-bc8e230ba0) [`release`](#u-8d0649e7e4)<br>← [`createMarketView`](#u-94ef03f7dd) |
| <a id="u-39ec4790f9"></a>L128–136 | 函数 | ↳ `colors()` | 从画布的计算样式读取涨跌色、三条指标线颜色和主题色，使画布跟随明暗主题；结果缓存在 `palette`，换主题时由 `redraw` 清掉。 | → [`read`](#u-3d5fb4c5c6)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-3d5fb4c5c6"></a>L130 | 函数 | 　↳ `read(name)` | 读取单个 CSS 变量并去掉空白。 | ← [`colors`](#u-39ec4790f9) |
| <a id="u-e317be7e10"></a>L138–149 | 函数 | ↳ `compute()` | 按当前周期类型和选中的指标重算主图线（均价、均线或布林带）与副图数据，存入 `series`；只在数据或指标变化时调用。 | → [`averagePrice`](#u-b9170a865f) [`sma`](#u-e3f69cdc6d) [`boll`](#u-c01f7dca6f)<br>← [`update`](#u-c5e8056054) [`reset`](#u-7381308589) |
| <a id="u-52041f8210"></a>L140 | 回调 | 　↳ `bars.map(fn) callback(bar)` | （内联小回调） |  |
| <a id="u-768b954c10"></a>L144 | 回调 | 　↳ `[5, 10, 20].map(fn) callback(size)` | （内联小回调） |  |
| <a id="u-12e3d9c5db"></a>L145 | 回调 | 　↳ `boll(closes).map(fn) callback(values, index)` | （内联小回调） |  |
| <a id="u-ba0d912824"></a>L147 | 函数 | 　↳ `macd()` | 选中 MACD 副图时的计算入口。 |  |
| <a id="u-d093776471"></a>L147 | 函数 | 　↳ `rsi()` | 选中 RSI 副图时的计算入口。 |  |
| <a id="u-b1bd8b8f08"></a>L147 | 函数 | 　↳ `kdj()` | 选中 KDJ 副图时的计算入口。 |  |
| <a id="u-bc8e230ba0"></a>L151–153 | 函数 | ↳ `clampOffset()` | 限制向左拖动的偏移量，至少保留 10 根 K 线可见。 | ← [`createChart`](#u-1902a66651) [`zoom`](#u-4d3cbb717b) [`update`](#u-c5e8056054) |
| <a id="u-84682637c7"></a>L155–158 | 函数 | ↳ `range()` | 按显示根数和回看偏移算出当前可见 K 线的起止下标。 | ← [`draw`](#u-10d83b0f0f) |
| <a id="u-fb6e5e0239"></a>L161–163 | 函数 | ↳ `writeLegend(index)` | 把主图各指标在指定位置的数值写进图例，色条颜色取 `--mk-line-1` 到 `--mk-line-3`。 | → [`formatPrice`](#u-e8b869b23e)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-11bdfa8ab5"></a>L162 | 回调 | 　↳ `series.main.map(fn) callback([name, values], at)` | （内联小回调） |  |
| <a id="u-1633623693"></a>L165–182 | 函数 | ↳ `writeTip(index, mark, x, width)` | 更新十字线读数框：时间、开高低收（分时图为价格与均价）、涨跌和成交量，有复盘标记时附上原文；读数框放在十字线的另一侧。涨跌在 K 线图里相对前一根收盘，在分时图里相对开盘。 | → [`formatPrice`](#u-e8b869b23e) [`formatTime`](#u-35be9a2355) [`toneOf`](#u-2f8f034ff1) [`formatPercent`](#u-2d68ffbd59) [`formatVolume`](#u-9e8c21bae5)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-a48a54b8e1"></a>L174 | 回调 | 　↳ `rows.map(fn) callback([label, value])` | （内联小回调） |  |
| <a id="u-10d83b0f0f"></a>L184–530 | 函数 | ↳ `draw()` | 重画整张图：网格与刻度、分时面积线或蜡烛（涨空心、跌实心）、主图指标、可见区间最高最低价、成交量、副图、复盘标记、最新价、持仓线与价签、十字线，并同步图例和读数框。没有数据时只清空。 | → [`colors`](#u-39ec4790f9) [`range`](#u-84682637c7) [`closeAt`](#u-b8130bdef2) [`y`](#u-0482b47c78) [`hline`](#u-872c9af3e0) [`formatPrice`](#u-e8b869b23e) …+11<br>← [`createChart`](#u-1902a66651) [`glide`](#u-812f2d3148) [`move`](#u-521dee82d6) [`zoom`](#u-4d3cbb717b) [`release`](#u-8d0649e7e4) [`redraw`](#u-0937a8c24f) …+1 |
| <a id="u-b8130bdef2"></a>L206 | 函数 | 　↳ `closeAt(index)` | 取某根 K 线的收盘价；最后一根在过渡动画期间用 `shown` 代替。 | ← [`draw`](#u-10d83b0f0f) [`rising`](#u-d551311a66) |
| <a id="u-05ba3e9b8d"></a>L209 | 函数 | 　↳ `x(index)` | 把 K 线序号换算成画布横坐标。 | ← [`draw`](#u-10d83b0f0f) [`curve`](#u-bfaa1f555e) |
| <a id="u-0482b47c78"></a>L250 | 函数 | 　↳ `y(price)` | 把价格换算成主图区的画布纵坐标。 | ← [`draw`](#u-10d83b0f0f) [`tag`](#u-75ea1338de) |
| <a id="u-872c9af3e0"></a>L253–258 | 函数 | 　↳ `hline(at, from = 0, to = plot)` | 在指定高度画一条水平线，默认横贯绘图区。 | ← [`draw`](#u-10d83b0f0f) |
| <a id="u-bfaa1f555e"></a>L259–273 | 函数 | 　↳ `curve(values, scale, stroke, size = 1.5)` | 把一组数值连成折线，跳过 `null`；纵坐标换算函数由调用方传入，主图和副图共用。 | → [`x`](#u-05ba3e9b8d)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-04f1a77adf"></a>L285 | 回调 | 　↳ `view.lines.map(fn) callback(line)` | （内联小回调） |  |
| <a id="u-0f3f29e191"></a>L285 | 回调 | 　↳ `[closeAt(last), ...view.lines.map((line) => line.price)].ev…(value)` | （内联小回调） |  |
| <a id="u-d551311a66"></a>L305 | 函数 | 　↳ `rising(index)` | 判断某根是涨是跌：K 线图比较收盘与开盘，分时图比较前一分钟。 | → [`closeAt`](#u-b8130bdef2)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-311299b95e"></a>L324 | 回调 | 　↳ `bars.map(fn) callback(bar, index)` | （内联小回调） |  |
| <a id="u-1a480885df"></a>L348 | 回调 | 　↳ `series.main.forEach(fn) callback([, values], index)` | （内联小回调） |  |
| <a id="u-d118523286"></a>L386 | 函数 | 　↳ `sy(value)` | 把副图数值换算成画布纵坐标。 | ← [`draw`](#u-10d83b0f0f) |
| <a id="u-075bfe3e18"></a>L406 | 回调 | 　↳ `lines.forEach(fn) callback(values, index)` | （内联小回调） |  |
| <a id="u-b34f44a63e"></a>L409–417 | 回调 | 　↳ `names.forEach(fn) callback(name, index)` | 画副图标题里一项指标的色条、名称和当前值，并累加横向位置。 |  |
| <a id="u-75ea1338de"></a>L445–452 | 函数 | 　↳ `tag(price, fill, ink = '#ffffff')` | 在右侧价格轴上画一个圆角价签，用于最新价、持仓线和十字线。 | → [`y`](#u-0482b47c78) [`formatPrice`](#u-e8b869b23e)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-231473aa02"></a>L477 | 回调 | 　↳ `view.lines.filter(fn) callback(line)` | （内联小回调） |  |
| <a id="u-ff5aaab96c"></a>L478 | 函数 | 　↳ `lineInk(line)` | 持仓线的颜色：强平线用警示色，开仓和成本线用正文色。 | ← [`draw`](#u-10d83b0f0f) |
| <a id="u-9b71223c67"></a>L490 | 回调 | 　↳ `used.some(fn) callback(box)` | （内联小回调） |  |
| <a id="u-812f2d3148"></a>L533–548 | 函数 | ↳ `glide(from, to)` | 新报价到达时启动最新价的滑动过渡；没有旧值、价格没变、页面不可见或系统要求减少动态效果时直接重画。 | → [`draw`](#u-10d83b0f0f)<br>← [`update`](#u-c5e8056054) |
| <a id="u-521dee82d6"></a>L541–546 | 函数 | 　↳ `move(now)` | 过渡动画的单帧：按缓出曲线更新 `shown` 并重画，结束时清空 `shown`。 | → [`draw`](#u-10d83b0f0f) |
| <a id="u-4d3cbb717b"></a>L551–558 | 函数 | ↳ `zoom(factor, anchor = 1)` | 以 `anchor`（0 为最左，1 为最右）为中心按倍数调整可见根数，限制在 `MIN_COUNT` 与 `MAX_COUNT` 之间（分时图上限为当天根数），然后重画。 | → [`clampOffset`](#u-bc8e230ba0) [`draw`](#u-10d83b0f0f)<br>← [`createChart`](#u-1902a66651) |
| <a id="u-4462b3a59d"></a>L568–571 | 函数 | ↳ `locate(event)` | 把指针事件的坐标换算成画布内坐标。 | ← [`createChart`](#u-1902a66651) [`release`](#u-8d0649e7e4) |
| <a id="u-a2b26db02e"></a>L572–575 | 函数 | ↳ `spread()` | 两根手指之间的距离，用于双指缩放。 | ← [`createChart`](#u-1902a66651) |
| <a id="u-9553e7e1dc"></a>L577–580 | 回调 | ↳ `canvas.addEventListener('wheel') callback(event)` | 滚轮以指针所在位置为中心缩放，并阻止页面滚动。 |  |
| <a id="u-8a3160255f"></a>L582–600 | 回调 | ↳ `canvas.addEventListener('pointerdown') callback(event)` | 记录按下的指针并捕获；两根手指时进入缩放，单指时记录拖动起点，触摸还会启动长按计时。 |  |
| <a id="u-e4ce737049"></a>L594–598 | 回调 | 　↳ `setTimeout(fn) callback()` | 长按 260 毫秒后进入读数状态，十字线跟着手指走。 |  |
| <a id="u-c8a351e6d2"></a>L602–625 | 回调 | ↳ `canvas.addEventListener('pointermove') callback(event)` | 处理移动：双指按间距变化缩放；鼠标或长按后更新十字线；单指或鼠标拖动超过 6 像素后平移 K 线。 |  |
| <a id="u-8d0649e7e4"></a>L627–635 | 函数 | ↳ `release(event, tapped)` | 结束手势，`pointerup` 与 `pointercancel` 共用；触摸轻点会显示或收起十字线。 | → [`locate`](#u-4462b3a59d) [`draw`](#u-10d83b0f0f)<br>← [`createChart`](#u-1902a66651) |
| <a id="u-3f5f282514"></a>L636 | 回调 | ↳ `canvas.addEventListener('pointerup') callback(event)` | （内联小回调） |  |
| <a id="u-75060fec5a"></a>L637 | 回调 | ↳ `canvas.addEventListener('pointercancel') callback(event)` | （内联小回调） |  |
| <a id="u-48293ff741"></a>L638–642 | 回调 | ↳ `canvas.addEventListener('pointerleave') callback(event)` | 鼠标离开画布时隐藏十字线并重画，触摸不处理。 |  |
| <a id="u-00556641f7"></a>L644 | 回调 | ↳ `canvas.addEventListener('touchmove') callback(event)` | （内联小回调） |  |
| <a id="u-e82ce7db5b"></a>L646–665 | 回调 | ↳ `canvas.addEventListener('keydown') callback(event)` | 键盘操作：左右键逐根移动十字线并在到边时翻页，加减号缩放，Esc 收起十字线且不再向上冒泡。 |  |
| <a id="u-aea9623903"></a>L666–669 | 回调 | ↳ `canvas.addEventListener('blur') callback()` | 画布失去焦点时收起十字线。 |  |
| <a id="u-0937a8c24f"></a>L675–678 | 函数 | ↳ `redraw()` | 丢弃缓存的颜色并重画，主题切换后调用。 | → [`draw`](#u-10d83b0f0f) |
| <a id="u-c5e8056054"></a>L679–691 | 函数 | ↳ `update(patch)` | 合并新数据并重算指标；正在回看历史时按新增根数后移，保持画面不动；最后一根仍是同一根时用 `glide` 过渡，否则直接重画。 | → [`clampOffset`](#u-bc8e230ba0) [`compute`](#u-e317be7e10) [`glide`](#u-812f2d3148) |
| <a id="u-3804488d7f"></a>L682 | 回调 | 　↳ `patch.bars.filter(fn) callback(bar)` | （内联小回调） |  |
| <a id="u-7381308589"></a>L692–698 | 函数 | ↳ `reset(patch)` | 换标的或周期时停掉过渡动画，清空数据、偏移和十字线，并套用传入的新设置。 | → [`compute`](#u-e317be7e10) [`draw`](#u-10d83b0f0f) |

### `public/_v024/minigames/pass/market.js` <a id="f-010ff28e7d"></a>

> 模拟股市页面脚本（ES module），由 `app.js` 导入 `createMarketView` 并注入 `api`、提示和弹窗等能力。负责每 2 秒轮询行情、行情列表（筛选、排序、自选、当日走势）、个股报价与消息、囤股和杠杆下单、持仓与历史、资讯和榜单；图表交给 `market-chart.js`。宽屏三栏，1100px 以下下单收进抽屉，760px 以下分列表和详情两级。周期、指标和自选存在本机。

- 类型 js · 914 行 · 41,906 字节 · blob `4a1ab505bc` · 解析：acorn (module) · 索引单元 162
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-7010f2dfed"></a>L8 | `./avatar.js?v=20261228-63` | `avatarHtml` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-dd1baf319d"></a>L9 | `./market-chart.js?v=20261228-63` | `createChart, formatPercent, formatPrice, formatTime, formatVolume, pad2, toneOf` | [`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d) |

**导出**：[`createMarketView`](#u-94ef03f7dd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e20bacbcd2"></a>L12 | const | `FRAMES` | 图表周期列表；`line` 是分时图，其余为 K 线秒数。 |  |
| <a id="u-40b771b793"></a>L13 | const | `OVERLAYS` | 主图可叠加的指标：均线、布林带。 |  |
| <a id="u-5402eec4f1"></a>L14 | const | `SUBS` | 可选的副图指标：MACD、RSI、KDJ。 |  |
| <a id="u-a648e144a5"></a>L15 | const | `CAT_LABEL` 键：`futures` `equity` `index` | 标的分类到中文的映射：期货、股票、指数。 |  |
| <a id="u-8d75f5baf2"></a>L16 | const | `FEED_LABEL` 键：`news` `review` `whale` `liq` `rumor` `macro` `split` `earnings` | 快讯类型到标签文字的映射，含财报夜。 |  |
| <a id="u-0d4b19b174"></a>L17 | const | `REASON_LABEL` 键：`liq` `cap` `tp` `sl` `manual` `cancel` | 持仓了结原因到中文的映射：强平、封顶止盈、止盈、止损、平仓、撤单。 |  |
| <a id="u-105d743a69"></a>L19–23 | const | `SUB_TABS` 键：`positions` `feed` `rank` | 持仓、资讯、榜单三个标签各自的二级分类及显示名称。 |  |
| <a id="u-ac8f5004d3"></a>L24–29 | const | `FEED_FILTER` 键：`main` `whale` `review` `mine` | 资讯二级分类的筛选函数表，`feedHtml` 与 `renderTicker` 使用。 |  |
| <a id="u-51094af0ea"></a>L25 | 函数 | ↳ `FEED_FILTER.main(item)` | 要闻：排除大户动作、爆仓和复盘后的消息。 | ← [`renderTicker`](#u-74a5f39bdf) |
| <a id="u-975ca648bb"></a>L26 | 函数 | ↳ `FEED_FILTER.whale(item)` | 大户动作：大户开平仓与爆仓消息。 |  |
| <a id="u-4de0de9598"></a>L27 | 函数 | ↳ `FEED_FILTER.review(item)` | 只保留庄家行情结束后的复盘。 |  |
| <a id="u-7194532f0b"></a>L28 | 函数 | ↳ `FEED_FILTER.mine(item, symbol)` | 只保留当前标的的消息。 |  |
| <a id="u-fd835a80f9"></a>L30 | const | `POLL_MS` | 轮询间隔，2000 毫秒，与服务器一跳相同。 |  |
| <a id="u-e1a2d9e1d9"></a>L31 | const | `TREND_MS` | 行情列表当日走势的刷新间隔（毫秒）。 |  |
| <a id="u-ab738e544d"></a>L32 | const | `RESORT_MS` | 按价格或涨跌幅排序时，重新排列名次的最短间隔（毫秒），避免列表每 2 秒乱跳。 |  |
| <a id="u-a8623939d3"></a>L33 | const | `MAX_BARS` | 前端最多保留的 K 线数量，1500。 |  |
| <a id="u-ce353b4421"></a>L34 | const | `PREFS_KEY` | 保存看盘偏好的 localStorage 键名。 |  |
| <a id="u-9e6aaeb034"></a>L36 | 函数 | `$(selector)` | `document.querySelector` 的简写。 | ← [`createMarketView`](#u-94ef03f7dd) [`openProtect`](#u-3c86d2d6d9) |
| <a id="u-0be14589c0"></a>L37 | 函数 | `formatNet(value)` | 盈亏金额保留两位小数，正数带加号。 | ← [`renderQuote`](#u-86a4d8cbf5) [`renderSpot`](#u-d4d627b2d8) [`netOf`](#u-6e9fd83a6b) [`closedHtml`](#u-b2bb169841) [`whalesHtml`](#u-f0ad3e660c) [`rankHtml`](#u-2d1a4e4269) …+3 |
| <a id="u-03ee60f7e2"></a>L38 | 函数 | `dayStart(seconds)` | 取某一时刻所在北京日零点的秒级时间戳，分时图据此截取当天数据。 | ← [`renderChart`](#u-58f4b5ecf1) [`load`](#u-f1d664cf7d) |
| <a id="u-aff7d959fa"></a>L41–51 | 函数 | `readPrefs()` | 读取本机保存的周期、指标和自选；内容损坏或周期无效时用默认值（分时图、均线、无副图、空自选）。 | ← [`createMarketView`](#u-94ef03f7dd) |
| <a id="u-574fb6f076"></a>L45 | 回调 | ↳ `FRAMES.some(fn) callback([key])` | （内联小回调） |  |
| <a id="u-4cae3364ce"></a>L54–61 | 函数 | `sparkline(points)` | 把当日走势点画成列表里的迷你折线 SVG 片段，虚线为开盘价；少于两个点返回空串。 | → [`y`](#u-837c415e1c)<br>← [`patchSymbols`](#u-f5ff22e6c4) |
| <a id="u-837c415e1c"></a>L58 | 函数 | ↳ `y(value)` | 把走势值换算成迷你图的纵坐标。 | ← [`sparkline`](#u-4cae3364ce) |
| <a id="u-736108751a"></a>L59 | 回调 | ↳ `points.map(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-94ef03f7dd"></a>L63–914 | 函数 | `createMarketView({ api, esc, requestId, showToast, openModal, closeModal, onBalance, onAuthError })` | 创建股市页面控制器：缓存节点、读取看盘偏好、维护状态 `V`、绑定全部事件，返回供 `app.js` 使用的 `show`、`select`、`back`、`hide`、`reset`、`redraw`。 | → [`$`](#u-9e6aaeb034) [`readPrefs`](#u-aff7d959fa) [`createChart`](#u-1902a66651) [`renderTools`](#u-ada15cc6e4) [`toggleSheet`](#u-90a9c52319) [`savePrefs`](#u-d0033c5299) …+4<br>← [`boot`](#u-f4d63666b2) |
| <a id="u-054eac9173"></a>L142 | 函数 | ↳ `isLine()` | 当前是否为分时图。 | ← [`tf`](#u-7e5957dfc8) [`renderChart`](#u-58f4b5ecf1) [`load`](#u-f1d664cf7d) [`renderTools`](#u-ada15cc6e4) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-7e5957dfc8"></a>L143 | 函数 | ↳ `tf()` | 当前周期对应的 K 线秒数，分时图取 60。 | → [`isLine`](#u-054eac9173)<br>← [`renderChart`](#u-58f4b5ecf1) [`load`](#u-f1d664cf7d) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-b88c9cd28f"></a>L144 | 函数 | ↳ `quote()` | 返回当前选中标的的报价。 | ← [`renderQuote`](#u-86a4d8cbf5) [`renderChart`](#u-58f4b5ecf1) [`renderSpot`](#u-d4d627b2d8) [`renderEstimate`](#u-5ef4b38feb) [`renderPanel`](#u-43ea30d4a6) |
| <a id="u-05daff1e51"></a>L144 | 回调 | 　↳ `V.data?.symbols.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2161e866ef"></a>L145–147 | 函数 | ↳ `pressed(box, key, value)` | 把一组按钮里 `data-*` 等于指定值的那个标为 `aria-pressed`，其余取消。 | ← [`renderSpot`](#u-d4d627b2d8) [`renderTicket`](#u-c9b862fdc5) [`renderTools`](#u-ada15cc6e4) [`actions.filter`](#u-4cea9018ce) |
| <a id="u-d0033c5299"></a>L148–154 | 函数 | ↳ `savePrefs()` | 把看盘偏好写回 localStorage；存储不可用时忽略。 | ← [`createMarketView`](#u-94ef03f7dd) [`actions.frame`](#u-260d10ae5a) [`actions.overlay`](#u-42a69ccc4e) [`actions.study`](#u-304e70d0c3) |
| <a id="u-c7ff9d6733"></a>L158–172 | 函数 | ↳ `renderBrief()` | 渲染列表顶部的指数卡：泰拉指数价格与涨跌、上涨和下跌家数的比例条、下一场财报夜时间或进行中的倒计时。整张卡是按钮，点击打开指数。 | → [`toneOf`](#u-2f8f034ff1) [`formatPrice`](#u-e8b869b23e) [`formatPercent`](#u-2d68ffbd59) [`pad2`](#u-2e9343ada0) [`formatTime`](#u-35be9a2355)<br>← [`render`](#u-dba35684db) |
| <a id="u-885bcb55c1"></a>L160 | 回调 | 　↳ `symbols.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-8ae1bf0045"></a>L161 | 回调 | 　↳ `symbols.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-13a675d2ae"></a>L162 | 回调 | 　↳ `others.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0807dafa84"></a>L163 | 回调 | 　↳ `others.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-46e01c2568"></a>L174–179 | 函数 | ↳ `listed()` | 按当前筛选（全部、自选、期货、股票）和排序返回要显示的标的；未指定排序时用服务器顺序。 | ← [`buildSymbols`](#u-5c325da676) |
| <a id="u-2ee49235a9"></a>L176 | 回调 | 　↳ `V.data.symbols.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3873156484"></a>L178 | 回调 | 　↳ `[...list].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-5c325da676"></a>L181–200 | 函数 | ↳ `buildSymbols()` | 按筛选和排序重建行情列表，登记每行的可变节点到 `V.rows`，更新表头的排序箭头；自选为空时显示提示。 | → [`listed`](#u-46e01c2568) [`patchSymbols`](#u-f5ff22e6c4)<br>← [`createMarketView`](#u-94ef03f7dd) [`renderSymbols`](#u-ae28c072de) [`actions.filter`](#u-4cea9018ce) [`actions.sort`](#u-5cdc456fc8) |
| <a id="u-eb9afddf7a"></a>L185–191 | 回调 | 　↳ `list.map(fn) callback(item)` | 生成一行标的按钮的骨架 HTML，数字和走势由 `patchSymbols` 填入。 |  |
| <a id="u-f5ff22e6c4"></a>L203–215 | 函数 | ↳ `patchSymbols()` | 只更新已有行的价格、涨跌、迷你走势和选中状态，不重建按钮，避免打断点击与滚动。 | → [`toneOf`](#u-2f8f034ff1) [`formatPrice`](#u-e8b869b23e) [`formatPercent`](#u-2d68ffbd59) [`sparkline`](#u-4cae3364ce)<br>← [`buildSymbols`](#u-5c325da676) [`renderSymbols`](#u-ae28c072de) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-ae28c072de"></a>L217–221 | 函数 | ↳ `renderSymbols()` | 决定行情列表重建还是局部更新：有排序且超过 `RESORT_MS`、又没有按住屏幕时重排，其余只更新数字。 | → [`buildSymbols`](#u-5c325da676) [`patchSymbols`](#u-f5ff22e6c4)<br>← [`render`](#u-dba35684db) |
| <a id="u-86a4d8cbf5"></a>L225–249 | 函数 | ↳ `renderQuote()` | 刷新报价区和下单抽屉标题：名称、代码、自选星标、现价、涨跌额与涨跌幅、最高最低、开盘、振幅、成交量和散户多空比。 | → [`quote`](#u-b88c9cd28f) [`toneOf`](#u-2f8f034ff1) [`formatPrice`](#u-e8b869b23e) [`formatNet`](#u-0be14589c0) [`formatPercent`](#u-2d68ffbd59) [`formatVolume`](#u-9e8c21bae5)<br>← [`createMarketView`](#u-94ef03f7dd) [`render`](#u-dba35684db) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-814cfff32c"></a>L245 | 回调 | 　↳ `[ ['最高', formatPrice(item.high), toneOf(item.high - item.op…([label, value, color])` | （内联小回调） |  |
| <a id="u-74a5f39bdf"></a>L252–262 | 函数 | ↳ `renderTicker()` | 渲染图表上方的单行消息：财报夜进行中优先，其次是当前标的半小时内的非大户消息，再次是全市场最新要闻；整行点击打开资讯。 | → [`FEED_FILTER.main`](#u-51094af0ea) [`pad2`](#u-2e9343ada0) [`formatTime`](#u-35be9a2355)<br>← [`render`](#u-dba35684db) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-23fa22374f"></a>L254 | 回调 | 　↳ `feed.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-980939f9c9"></a>L255 | 回调 | 　↳ `feed.find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-58f4b5ecf1"></a>L264–283 | 函数 | ↳ `renderChart()` | 把 K 线（分时图只取当天）、复盘标记、杠杆持仓的开仓线与强平线、囤股成本线和指标选择交给图表；换标的或周期后首次有数据时按画布宽度设定可见根数。 | → [`isLine`](#u-054eac9173) [`dayStart`](#u-03ee60f7e2) [`tf`](#u-7e5957dfc8) [`quote`](#u-b88c9cd28f)<br>← [`render`](#u-dba35684db) [`actions.overlay`](#u-42a69ccc4e) [`actions.study`](#u-304e70d0c3) |
| <a id="u-e4cea1246c"></a>L272 | 回调 | 　↳ `V.data.holdings.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-974575e0e1"></a>L275 | 回调 | 　↳ `V.bars.filter(fn) callback(bar)` | （内联小回调） |  |
| <a id="u-bef33337b1"></a>L286–290 | 函数 | ↳ `renderMine()` | 渲染手机详情页图表下方当前标的的仓位卡片，没有仓位时清空；宽屏由样式隐藏。 | ← [`render`](#u-dba35684db) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-a20a889070"></a>L287 | 函数 | 　↳ `own(item)` | 判断一笔仓位是否属于当前标的。 |  |
| <a id="u-5d71532695"></a>L295 | 函数 | ↳ `spotFee()` | 当前的囤股单边手续费率，取自接口的 `trader.spot_fee_rate`。 | ← [`renderSpot`](#u-d4d627b2d8) |
| <a id="u-3ce69ad187"></a>L297–299 | 函数 | ↳ `fillEstimate(box, rows, note)` | 把标签与数值的二元组列表渲染进预估框，可附一行说明，两个表单共用。 | ← [`renderSpot`](#u-d4d627b2d8) [`renderEstimate`](#u-5ef4b38feb) |
| <a id="u-c652722244"></a>L298 | 回调 | 　↳ `rows.map(fn) callback([label, value])` | （内联小回调） |  |
| <a id="u-d4d627b2d8"></a>L301–339 | 函数 | ↳ `renderSpot()` | 渲染囤股表单。买入时预估股数、手续费和回本价；卖出时显示可卖股数、比例按钮、到手金额与盈亏，没有持股或已有待成交订单时禁用提交。按住期间不重建比例按钮。 | → [`quote`](#u-b88c9cd28f) [`pressed`](#u-2161e866ef) [`fillEstimate`](#u-3ce69ad187) [`toneOf`](#u-2f8f034ff1) [`formatNet`](#u-0be14589c0) [`formatPrice`](#u-e8b869b23e) …+2<br>← [`renderEstimate`](#u-5ef4b38feb) [`actions.action`](#u-2953d46265) [`actions.percent`](#u-382d75e385) |
| <a id="u-24dd3bde68"></a>L305 | 回调 | 　↳ `V.data.holdings.find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-81bdda6424"></a>L306 | 回调 | 　↳ `V.data.spot_orders.some(fn) callback(order)` | （内联小回调） |  |
| <a id="u-9c1ad0609b"></a>L317 | 回调 | 　↳ `rules.sell_percents.map(fn) callback(percent)` | （内联小回调） |  |
| <a id="u-5ef4b38feb"></a>L341–364 | 函数 | ↳ `renderEstimate()` | 先刷新囤股表单和可用余额，再按杠杆表单内容预估仓位价值、强平价、最大盈亏、手续费和抽成，并更新提交按钮。强平价公式与后端 `liquidationPrice` 一致，维持保证金率取自接口的 `rules`。 | → [`renderSpot`](#u-d4d627b2d8) [`quote`](#u-b88c9cd28f) [`fillEstimate`](#u-3ce69ad187) [`formatPrice`](#u-e8b869b23e) [`formatPercent`](#u-2d68ffbd59)<br>← [`renderTicket`](#u-c9b862fdc5) [`render`](#u-dba35684db) [`reloadSeries`](#u-6bbb825795) [`placeOrder`](#u-b4ce2edc72) [`actions.share`](#u-7462a22060) |
| <a id="u-90a9c52319"></a>L367 | 函数 | ↳ `toggleSheet(open)` | 打开或收起下单抽屉，即切换 `#view-market` 的 `sheet-open` 类；1100px 以上下单区常驻，这个类不起作用。 | ← [`createMarketView`](#u-94ef03f7dd) [`closeDetail`](#u-69d0c4dc12) [`placeOrder`](#u-b4ce2edc72) [`actions.sheet`](#u-625336bba0) [`back`](#u-1832a45a5b) [`hide`](#u-74e7dd28cb) |
| <a id="u-c9b862fdc5"></a>L369–377 | 函数 | ↳ `renderTicket()` | 渲染杠杆倍数按钮、多空方向和玩法切换的选中状态，按玩法显示对应表单，然后刷新预估。 | → [`pressed`](#u-2161e866ef) [`renderEstimate`](#u-5ef4b38feb)<br>← [`load`](#u-f1d664cf7d) [`actions.sheet`](#u-625336bba0) [`actions.mode`](#u-eeb0590195) [`actions.side`](#u-65301b9fe3) [`actions.leverage`](#u-af9c48c856) |
| <a id="u-b0061e0673"></a>L370 | 回调 | 　↳ `V.data.rules.leverages.map(fn) callback(value)` | （内联小回调） |  |
| <a id="u-cf042bac3f"></a>L381 | 函数 | ↳ `sideTag(item)` | 生成「多 / 空 + 杠杆」标签的 HTML，颜色由 `mk-side-long`、`mk-side-short` 决定。 | ← [`positionCard`](#u-25dc69f8cc) [`closedHtml`](#u-b2bb169841) [`whalesHtml`](#u-f0ad3e660c) |
| <a id="u-d2e3f9e5df"></a>L383 | 函数 | ↳ `symbolLink(item)` | 生成可点击的标的名称按钮，点击后打开该标的。 | ← [`holdingCard`](#u-aca4214e1e) [`positionCard`](#u-25dc69f8cc) [`openHtml`](#u-bcc38f9f39) |
| <a id="u-1e5e20c3fa"></a>L384 | 函数 | ↳ `cells(list)` | 把「标签、数值、颜色类」列表渲染成仓位卡片里的数据格；数值较长的加 `wide` 类，在手机上占整行。 | ← [`holdingCard`](#u-aca4214e1e) [`positionCard`](#u-25dc69f8cc) [`openHtml`](#u-bcc38f9f39) |
| <a id="u-da0c560005"></a>L384 | 回调 | 　↳ `list.map(fn) callback([label, value, tone])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6e9fd83a6b"></a>L385 | 函数 | ↳ `netOf(net, base)` | 生成盈亏金额加收益率的 HTML，按正负着色。 | → [`toneOf`](#u-2f8f034ff1) [`formatNet`](#u-0be14589c0) [`formatPercent`](#u-2d68ffbd59)<br>← [`holdingCard`](#u-aca4214e1e) [`positionCard`](#u-25dc69f8cc) |
| <a id="u-fbf458373b"></a>L386 | 函数 | ↳ `priceOf(code)` | 从最新快照里取某个标的的现价。 | ← [`holdingCard`](#u-aca4214e1e) [`positionCard`](#u-25dc69f8cc) |
| <a id="u-1424e047e3"></a>L386 | 回调 | 　↳ `V.data.symbols.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-aca4214e1e"></a>L388–395 | 函数 | ↳ `holdingCard(item)` | 生成一笔囤股的卡片 HTML：盈亏、股数、成本、均价、现价和「全部卖出」按钮；有待成交订单时禁用按钮。 | → [`symbolLink`](#u-d2e3f9e5df) [`netOf`](#u-6e9fd83a6b) [`cells`](#u-1e5e20c3fa) [`formatPrice`](#u-e8b869b23e) [`priceOf`](#u-fbf458373b) |
| <a id="u-1c9ab3c634"></a>L389 | 回调 | 　↳ `V.data.spot_orders.some(fn) callback(order)` | （内联小回调） |  |
| <a id="u-25dc69f8cc"></a>L397–409 | 函数 | ↳ `positionCard(item)` | 生成一笔杠杆仓位的卡片 HTML：盈亏、保证金、开仓与现价、强平价及距离、止盈止损，以及「止盈止损」「平仓」按钮；待成交时只显示保证金和「撤单」。 | → [`priceOf`](#u-fbf458373b) [`formatPrice`](#u-e8b869b23e) [`symbolLink`](#u-d2e3f9e5df) [`sideTag`](#u-cf042bac3f) [`netOf`](#u-6e9fd83a6b) [`cells`](#u-1e5e20c3fa) |
| <a id="u-bcc38f9f39"></a>L411–419 | 函数 | ↳ `openHtml()` | 「持有中」列表：依次列出待成交的囤股订单、囤股和杠杆仓位，全空时显示引导。 | → [`symbolLink`](#u-d2e3f9e5df) [`cells`](#u-1e5e20c3fa) |
| <a id="u-64b8f71f42"></a>L413–416 | 回调 | 　↳ `orders.map(fn) callback(order)` | 生成单笔待成交囤股订单的 HTML，说明买入金额或卖出比例。 |  |
| <a id="u-5b527048a2"></a>L421 | 函数 | ↳ `reasonOf(item)` | 返回历史记录的了结原因文字；囤股手动卖出显示为「卖出」。 | ← [`closedHtml`](#u-b2bb169841) [`announceClosed`](#u-9374d3db85) |
| <a id="u-b2bb169841"></a>L423–432 | 函数 | ↳ `closedHtml()` | 「已结束」列表：先给出总笔数、赚钱笔数和累计最高曾赚，再逐笔列出了结的交易。 | → [`sideTag`](#u-cf042bac3f) [`reasonOf`](#u-5b527048a2) [`toneOf`](#u-2f8f034ff1) [`formatNet`](#u-0be14589c0) [`formatTime`](#u-35be9a2355) [`formatPrice`](#u-e8b869b23e) |
| <a id="u-e8a9bd13d5"></a>L426–431 | 回调 | 　↳ `history.map(fn) callback(item)` | 生成单笔已了结交易的 HTML：名称、玩法、了结原因、净盈亏、时间与价格。 |  |
| <a id="u-1db7b2e9df"></a>L434–441 | 函数 | ↳ `feedHtml()` | 按二级分类筛出最多 30 条消息生成 HTML；要闻顶部附当天宏观文案，带标的的消息可点击打开该标的。 | → [`formatTime`](#u-35be9a2355)<br>← [`renderPanel`](#u-43ea30d4a6) |
| <a id="u-aa629a3570"></a>L436 | 回调 | 　↳ `V.data.feed.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-ade331bec8"></a>L439–440 | 回调 | 　↳ `items.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f0ad3e660c"></a>L443–454 | 函数 | ↳ `whalesHtml()` | 生成大户列表 HTML，每行一个 NPC 席位。 | → [`sideTag`](#u-cf042bac3f) [`toneOf`](#u-2f8f034ff1) [`formatNet`](#u-0be14589c0) |
| <a id="u-8f691cb112"></a>L444–453 | 回调 | 　↳ `V.data.npcs.map(fn) callback(npc)` | 生成单个 NPC 席位的 HTML：名称、当前仓位方向与杠杆、累计盈亏、风格说明和浮动盈亏。 |  |
| <a id="u-a51905dbd1"></a>L446 | 回调 | 　　↳ `V.data.symbols.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-2d1a4e4269"></a>L456–461 | 函数 | ↳ `rankHtml()` | 生成周榜 HTML，榜单未载入时显示提示；同时显示自己本周的笔数和盈亏。 | → [`formatNet`](#u-0be14589c0) [`list`](#u-a07f05bc5e) |
| <a id="u-a07f05bc5e"></a>L458 | 函数 | 　↳ `list(title, rows)` | `rankHtml` 里生成单个榜单（标题加名次列表，每行有名次、头像、显示名和盈亏）的 HTML。 | → [`avatarHtml`](#u-a09ab1c6cc) [`toneOf`](#u-2f8f034ff1) [`formatNet`](#u-0be14589c0)<br>← [`rankHtml`](#u-2d1a4e4269) |
| <a id="u-9d077f1746"></a>L458 | 回调 | 　　↳ `rows.map(fn) callback(row, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ff18f2f949"></a>L463–473 | 函数 | ↳ `renderAccount()` | 渲染持仓标签顶部的资金概览：可用缘元、持仓价值、浮动盈亏、累计净盈亏。 | → [`formatNet`](#u-0be14589c0) [`toneOf`](#u-2f8f034ff1)<br>← [`renderPanel`](#u-43ea30d4a6) |
| <a id="u-266165555c"></a>L465 | 回调 | 　↳ `holdings.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-5a10c83fb5"></a>L465 | 回调 | 　↳ `positions.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-301e02b239"></a>L466 | 回调 | 　↳ `[...holdings, ...positions].reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-8c896bbf88"></a>L472 | 回调 | 　↳ `[ ['可用缘元', balance], ['持仓价值', value.toFixed(2)], ['浮动盈亏', f…([label, text, tone])` | （内联小回调） |  |
| <a id="u-543f9a8501"></a>L475 | 函数 | ↳ `showsQuotes()` | 手机列表页当前是否停在「行情」标签；宽屏始终为否。 | ← [`renderPanel`](#u-43ea30d4a6) |
| <a id="u-43ea30d4a6"></a>L477–492 | 函数 | ↳ `renderPanel()` | 按当前标签渲染下方面板：同步根元素的 `is-detail`、`tab-quotes` 类、标签选中状态与持仓数量、资金概览和二级分类，再填入列表。 | → [`showsQuotes`](#u-543f9a8501) [`renderAccount`](#u-ff18f2f949) [`quote`](#u-b88c9cd28f) [`feedHtml`](#u-1db7b2e9df)<br>← [`createMarketView`](#u-94ef03f7dd) [`render`](#u-dba35684db) [`loadRank`](#u-3e6580471f) [`reloadSeries`](#u-6bbb825795) [`showTab`](#u-4829330a6a) [`actions.sub`](#u-29bc21c41f) |
| <a id="u-8b189560a8"></a>L489 | 回调 | 　↳ `SUB_TABS[V.tab].map(fn) callback([key, label])` | （内联小回调） |  |
| <a id="u-dba35684db"></a>L494–505 | 函数 | ↳ `render()` | 每次收到数据后刷新页面；手指或鼠标按住期间不重建仓位卡片和下方面板，避免点击落空。 | → [`renderQuote`](#u-86a4d8cbf5) [`renderTicker`](#u-74a5f39bdf) [`renderChart`](#u-58f4b5ecf1) [`renderEstimate`](#u-5ef4b38feb) [`renderBrief`](#u-c7ff9d6733) [`renderSymbols`](#u-ae28c072de) …+2<br>← [`load`](#u-f1d664cf7d) |
| <a id="u-657f01c8aa"></a>L509–516 | 函数 | ↳ `mergeBars(snapshot)` | 合并增量 K 线：用新数据替换重叠部分并限制总数；全量请求则直接覆盖。 | ← [`load`](#u-f1d664cf7d) |
| <a id="u-272f4ff986"></a>L515 | 回调 | 　↳ `V.bars.filter(fn) callback(bar)` | （内联小回调） |  |
| <a id="u-9374d3db85"></a>L519–531 | 函数 | ↳ `announceClosed(history)` | 按 `key` 对比已见过的历史，对新了结的交易弹提示，爆仓时加红色闪光；首次载入只记录。 | → [`reasonOf`](#u-5b527048a2) [`formatNet`](#u-0be14589c0)<br>← [`load`](#u-f1d664cf7d) |
| <a id="u-ef3bf21217"></a>L520 | 回调 | 　↳ `history.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3625b510d4"></a>L521 | 回调 | 　↳ `history.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f1d664cf7d"></a>L533–563 | 函数 | ↳ `async load(full = false)` | 请求 `market_snapshot` 并刷新页面，用令牌丢弃过期响应；分时图全量载入时只取当天，当日走势每 `TREND_MS` 附带请求一次；遇到拆合股会重新全量载入，401 交给登录处理。 | → [`isLine`](#u-054eac9173) [`dayStart`](#u-03ee60f7e2) [`tf`](#u-7e5957dfc8) [`mergeBars`](#u-657f01c8aa) [`announceClosed`](#u-9374d3db85) [`renderTicket`](#u-c9b862fdc5) …+1<br>← [`createMarketView`](#u-94ef03f7dd) [`schedule`](#u-0a4ba00620) [`reloadSeries`](#u-6bbb825795) [`placeOrder`](#u-b4ce2edc72) [`closeOrder`](#u-536fdbc3af) [`openProtect`](#u-3c86d2d6d9) …+1 |
| <a id="u-8219627625"></a>L542 | 回调 | 　↳ `snapshot.feed.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3e6580471f"></a>L565–572 | 函数 | ↳ `async loadRank()` | 请求 `market_rank` 并刷新周榜。 | → [`renderPanel`](#u-43ea30d4a6)<br>← [`showTab`](#u-4829330a6a) |
| <a id="u-0a4ba00620"></a>L574–581 | 函数 | ↳ `schedule()` | 安排下一次轮询；页面不可见时跳过请求，离开视图后停止。 | → [`load`](#u-f1d664cf7d)<br>← [`show`](#u-16304ffc6f) |
| <a id="u-9899bb4892"></a>L577–580 | 回调 | 　↳ `async setTimeout(fn) callback()` | 到时执行一次轮询，完成后再安排下一次。 |  |
| <a id="u-ada15cc6e4"></a>L583–588 | 函数 | ↳ `renderTools()` | 同步周期和指标按钮的选中状态；分时图下禁用均线和布林带按钮。 | → [`pressed`](#u-2161e866ef) [`isLine`](#u-054eac9173)<br>← [`createMarketView`](#u-94ef03f7dd) [`actions.frame`](#u-260d10ae5a) [`actions.overlay`](#u-42a69ccc4e) [`actions.study`](#u-304e70d0c3) |
| <a id="u-6bbb825795"></a>L591–606 | 函数 | ↳ `reloadSeries()` | 换标的或换周期时清空图表与旧 K 线，先用已有快照刷新文字部分，再全量载入。 | → [`tf`](#u-7e5957dfc8) [`isLine`](#u-054eac9173) [`patchSymbols`](#u-f5ff22e6c4) [`renderQuote`](#u-86a4d8cbf5) [`renderTicker`](#u-74a5f39bdf) [`renderEstimate`](#u-5ef4b38feb) …+3<br>← [`pickSymbol`](#u-897c15fd40) [`actions.frame`](#u-260d10ae5a) |
| <a id="u-9126a2dde0"></a>L610 | 函数 | ↳ `scroller()` | 返回页面的滚动容器 `.content`，找不到时用文档滚动元素。 | ← [`openDetail`](#u-18ae315c8a) [`closeDetail`](#u-69d0c4dc12) |
| <a id="u-18ae315c8a"></a>L612–618 | 函数 | ↳ `openDetail()` | 手机上从列表进入个股详情：记住列表滚动位置、加 `is-detail` 类并回到顶部；宽屏或已在详情时不处理。 | → [`scroller`](#u-9126a2dde0)<br>← [`pickSymbol`](#u-897c15fd40) |
| <a id="u-69d0c4dc12"></a>L620–625 | 函数 | ↳ `closeDetail()` | 从个股详情返回列表：收起下单抽屉、去掉 `is-detail` 类并恢复列表滚动位置。 | → [`toggleSheet`](#u-90a9c52319) [`scroller`](#u-9126a2dde0)<br>← [`actions.openFeed`](#u-4954aae03d) [`back`](#u-1832a45a5b) |
| <a id="u-b9ab4ff406"></a>L627–630 | 函数 | ↳ `toggleMax(open)` | 开关全屏看图，即切换 `.mk-main` 的 `is-max` 类并同步按钮状态。 | ← [`actions.max`](#u-718b4a610e) [`back`](#u-1832a45a5b) [`hide`](#u-74e7dd28cb) |
| <a id="u-897c15fd40"></a>L632–639 | 函数 | ↳ `pickSymbol(symbol)` | 打开一只标的：与当前不同时切换并重新载入 K 线，手机上同时进入详情页。 | → [`reloadSeries`](#u-6bbb825795) [`openDetail`](#u-18ae315c8a) |
| <a id="u-4829330a6a"></a>L641–646 | 函数 | ↳ `showTab(tab)` | 切换标签；`quotes` 只在手机上出现，其余记入 `V.tab`；切到榜单时请求周榜。 | → [`renderPanel`](#u-43ea30d4a6) [`loadRank`](#u-3e6580471f)<br>← [`actions.openFeed`](#u-4954aae03d) |
| <a id="u-b4ce2edc72"></a>L651–672 | 函数 | ↳ `async placeOrder(path, body)` | 下单共用流程：防重复点击、带请求编号调用接口、更新余额、切到「持有中」并收起下单抽屉；失败时弹提示并返回 `false`。 | → [`renderEstimate`](#u-5ef4b38feb) [`toggleSheet`](#u-90a9c52319) [`load`](#u-f1d664cf7d)<br>← [`submitSpot`](#u-a626554415) [`submitOrder`](#u-9b65e49854) [`actions.sell`](#u-8beb96e644) |
| <a id="u-a626554415"></a>L674–678 | 函数 | ↳ `submitSpot(event)` | 囤股表单提交处理：按当前方向调用 `placeOrder`，买入传金额，卖出传比例。 | → [`placeOrder`](#u-b4ce2edc72) |
| <a id="u-9b65e49854"></a>L680–692 | 函数 | ↳ `async submitOrder(event)` | 杠杆表单提交处理：收集方向、保证金、杠杆和止盈止损交给 `placeOrder`，成功后清空止盈止损。 | → [`placeOrder`](#u-b4ce2edc72) |
| <a id="u-536fdbc3af"></a>L694–702 | 函数 | ↳ `async closeOrder(id)` | 提交平仓或撤单请求并立即刷新。 | → [`load`](#u-f1d664cf7d)<br>← [`actions.close`](#u-7afffd5a39) |
| <a id="u-3c86d2d6d9"></a>L704–726 | 函数 | ↳ `openProtect(id)` | 打开某笔持仓的止盈止损弹窗。 | → [`formatPrice`](#u-e8b869b23e) [`$`](#u-9e6aaeb034) [`load`](#u-f1d664cf7d)<br>← [`actions.protect`](#u-6867334ac6) |
| <a id="u-afa92b17a3"></a>L705 | 回调 | 　↳ `V.data.positions.find(fn) callback(position)` | （内联小回调） |  |
| <a id="u-a9d5821526"></a>L715–725 | 回调 | 　↳ `async $('#marketProtect').addEventListener('submit') callback(event)` | 保存止盈止损，成功后关闭弹窗并刷新，失败则提示原因。 |  |
| <a id="u-29f73fadad"></a>L728–742 | 函数 | ↳ `openRules()` | 打开规则弹窗，说明成交方式、两种玩法、费用以下单显示为准、诱多诱空和财报夜，数值取自接口的 `rules`。不写平衡设计相关的内容。 |  |
| <a id="u-237c030a12"></a>L747 | 回调 | ↳ `FRAMES.map(fn) callback([key, label])` | （内联小回调） |  |
| <a id="u-8a5ab43881"></a>L748 | 回调 | ↳ `OVERLAYS.map(fn) callback([key, label])` | （内联小回调） |  |
| <a id="u-4f67475d99"></a>L748 | 回调 | ↳ `SUBS.map(fn) callback([key, label])` | （内联小回调） |  |
| <a id="u-b4fac005ea"></a>L749 | 回调 | ↳ `Object.entries(TOOL_ICON).map(fn) callback([key, label])` | （内联小回调） |  |
| <a id="u-2f993a904c"></a>L753 | 回调 | ↳ `refs.root.addEventListener('pointerdown') callback()` | （内联小回调） |  |
| <a id="u-30cf1ca9f7"></a>L755 | 回调 | ↳ `window.addEventListener(name) callback()` | （内联小回调） |  |
| <a id="u-92993b14aa"></a>L755 | 回调 | 　↳ `setTimeout(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8beb96e644"></a>L760–763 | 函数 | ↳ `actions.sell(value, button)` | 仓位卡片上的「全部卖出」：禁用按钮后按比例提交该标的的卖单。 | → [`placeOrder`](#u-b4ce2edc72) |
| <a id="u-4954aae03d"></a>L766–771 | 函数 | ↳ `actions.openFeed()` | 点击图表上方的消息：手机先退出详情，再切到资讯的要闻分类；宽屏把标签栏滚进视野。 | → [`closeDetail`](#u-69d0c4dc12) [`showTab`](#u-4829330a6a) |
| <a id="u-260d10ae5a"></a>L772–778 | 函数 | ↳ `actions.frame(value)` | 切换图表周期，记住选择并重新载入；点当前周期不处理。 | → [`savePrefs`](#u-d0033c5299) [`renderTools`](#u-ada15cc6e4) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-42a69ccc4e"></a>L779–784 | 函数 | ↳ `actions.overlay(value)` | 切换主图指标，再点一次关闭，记住选择并重画。 | → [`savePrefs`](#u-d0033c5299) [`renderTools`](#u-ada15cc6e4) [`renderChart`](#u-58f4b5ecf1) |
| <a id="u-304e70d0c3"></a>L785–790 | 函数 | ↳ `actions.study(value)` | 切换副图指标，再点一次关闭，记住选择并重画。 | → [`savePrefs`](#u-d0033c5299) [`renderTools`](#u-ada15cc6e4) [`renderChart`](#u-58f4b5ecf1) |
| <a id="u-dc1d28af49"></a>L791 | 函数 | ↳ `actions.zoom(value)` | 加减按钮缩放图表。 |  |
| <a id="u-718b4a610e"></a>L792 | 函数 | ↳ `actions.max()` | 切换全屏看图。 | → [`toggleMax`](#u-b9ab4ff406) |
| <a id="u-4cea9018ce"></a>L793–797 | 函数 | ↳ `actions.filter(value)` | 切换行情列表的筛选并重建列表。 | → [`pressed`](#u-2161e866ef) [`buildSymbols`](#u-5c325da676) |
| <a id="u-5cdc456fc8"></a>L798–803 | 函数 | ↳ `actions.sort(value)` | 点击表头排序：依次为降序、升序、恢复默认顺序。 | → [`buildSymbols`](#u-5c325da676) |
| <a id="u-625336bba0"></a>L804–808 | 函数 | ↳ `actions.sheet(value)` | 手机底部的「囤股」「杠杆」按钮：切到对应玩法并打开下单抽屉。 | → [`renderTicket`](#u-c9b862fdc5) [`toggleSheet`](#u-90a9c52319) |
| <a id="u-eeb0590195"></a>L809–812 | 函数 | ↳ `actions.mode(value)` | 在下单区内切换囤股与杠杆。 | → [`renderTicket`](#u-c9b862fdc5) |
| <a id="u-2953d46265"></a>L813–817 | 函数 | ↳ `actions.action(value)` | 切换囤股的买入与卖出；先清除按住状态，保证表单立即重建。 | → [`renderSpot`](#u-d4d627b2d8) |
| <a id="u-382d75e385"></a>L818–822 | 函数 | ↳ `actions.percent(value)` | 选择卖出比例；先清除按住状态，保证按钮立即刷新。 | → [`renderSpot`](#u-d4d627b2d8) |
| <a id="u-65301b9fe3"></a>L823–826 | 函数 | ↳ `actions.side(value)` | 切换杠杆的做多与做空。 | → [`renderTicket`](#u-c9b862fdc5) |
| <a id="u-af9c48c856"></a>L827–830 | 函数 | ↳ `actions.leverage(value)` | 选择杠杆倍数。 | → [`renderTicket`](#u-c9b862fdc5) |
| <a id="u-7462a22060"></a>L831–838 | 函数 | ↳ `actions.share(value)` | 按余额比例填写买入金额或保证金，并受接口给出的剩余额度限制（做多做空的最大赔付不同，额度也不同）。 | → [`renderEstimate`](#u-5ef4b38feb) |
| <a id="u-29bc21c41f"></a>L840–843 | 函数 | ↳ `actions.sub(value)` | 切换当前标签的二级分类。 | → [`renderPanel`](#u-43ea30d4a6) |
| <a id="u-7afffd5a39"></a>L844–847 | 函数 | ↳ `actions.close(value, button)` | 平仓或撤单：禁用按钮后调用 `closeOrder`。 | → [`closeOrder`](#u-536fdbc3af) |
| <a id="u-6867334ac6"></a>L848 | 函数 | ↳ `actions.protect(value)` | 打开某笔仓位的止盈止损弹窗。 | → [`openProtect`](#u-3c86d2d6d9) |
| <a id="u-ef0ac34142"></a>L850–859 | 回调 | ↳ `refs.root.addEventListener('click') callback(event)` | 页面点击委托：点遮罩或关闭按钮收起下单抽屉，其余按钮按 `data-*` 名称到 `actions` 里找对应动作执行；还没有数据时忽略。 |  |
| <a id="u-83d58fc2b6"></a>L857 | 回调 | 　↳ `Object.keys(actions).find(fn) callback(name)` | （内联小回调） |  |
| <a id="u-f49bb25963"></a>L860–868 | 回调 | ↳ `refs.star.addEventListener('click') callback()` | 星标按钮：把当前标的加入或移出自选，保存到本机并提示；正在看自选列表时重建列表。 |  |
| <a id="u-635db4e16c"></a>L863 | 回调 | 　↳ `prefs.stars.filter(fn) callback(code)` | （内联小回调） |  |
| <a id="u-9ac6cce094"></a>L874 | 回调 | ↳ `phone.addEventListener('change') callback()` | （内联小回调） |  |
| <a id="u-f4a06a82da"></a>L875–877 | 回调 | ↳ `document.addEventListener('visibilitychange') callback()` | 页面重新可见时立即刷新一次行情。 |  |
| <a id="u-16304ffc6f"></a>L880–885 | 函数 | ↳ `show()` | 进入股市视图时启动载入和轮询，重复调用无副作用。 | → [`load`](#u-f1d664cf7d) [`schedule`](#u-0a4ba00620) |
| <a id="u-1832a45a5b"></a>L889–895 | 函数 | ↳ `back()` | 供安卓返回键和 Esc 使用，依次收起下单抽屉、全屏图表、手机上的个股详情；没有可收的返回 `false`。 | → [`toggleSheet`](#u-90a9c52319) [`toggleMax`](#u-b9ab4ff406) [`closeDetail`](#u-69d0c4dc12) |
| <a id="u-74e7dd28cb"></a>L896–902 | 函数 | ↳ `hide()` | 离开股市视图时收起下单抽屉和全屏图表、停止轮询并作废未返回的请求。 | → [`toggleSheet`](#u-90a9c52319) [`toggleMax`](#u-b9ab4ff406) |
| <a id="u-d0bace6408"></a>L904–910 | 函数 | ↳ `reset()` | 换账号时停掉页面并清空快照、K 线、榜单、走势和列表，手机回到行情列表。 |  |

### `public/_v024/minigames/pass/motion.js` <a id="f-eb085def8e"></a>

> 页面切换过渡 `glide`、导航滑块 `createTabGlide`，以及系统栏颜色 `setSystemBars`、`coverSystemBars`。

- 类型 js · 82 行 · 2,764 字节 · blob `e1b69449b9` · 解析：acorn (module) · 索引单元 16
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

**导出**：[`glide`](#u-e6cf71f419)、[`createTabGlide`](#u-b23458d59f)、[`setSystemBars`](#u-ec9fb715c5)、[`coverSystemBars`](#u-77334cd7ea)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-702368cae3"></a>L3 | const | `root` | `<html>` 元素，过渡方向写在它的 `data-go` 上，由 `ui.css` 决定动画。 |  |
| <a id="u-c20e65275f"></a>L4 | const | `still` | 系统「减少动态效果」的媒体查询；命中时页面直接切换、导航滑块不动画。 |  |
| <a id="u-9ca50dce44"></a>L5 | let | `current` | 正在进行的那次过渡的标记，用来判断收尾时有没有被新的过渡顶替。 |  |
| <a id="u-e6cf71f419"></a>L8–28 | 函数 | `glide(update, go = 'fade')` | 带过渡地换页面内容。`update` 负责换内容，`go` 是方向（`next`、`prev`、`in`、`out`、`fade`）；支持 View Transitions 的浏览器先截下旧画面，新旧两张一起动，内容换得慢也不卡；不支持时只让新页面滑入。页面在后台或系统要求减少动态效果时直接换。 | ← [`setView`](#u-f98eaaa20d) |
| <a id="u-d1cdb149bd"></a>L16–18 | 函数 | ↳ `done()` | 过渡结束后去掉方向标记，被新的过渡顶替时不动。 |  |
| <a id="u-0517d872cb"></a>L22 | 回调 | ↳ `run.ready.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-b23458d59f"></a>L31–59 | 函数 | `createTabGlide(bar)` | 给导航栏加一个跟着当前页滑动的底块 `.tab-glide`，返回一个函数，把当前页的按钮传给它就滑过去；导航栏尺寸变化时重新对位。 | → [`place`](#u-0f80f8e532)<br>← [`boot`](#u-f4d63666b2) |
| <a id="u-0f80f8e532"></a>L38–43 | 函数 | ↳ `place()` | 把底块放到当前按钮的位置和宽度，按钮还没有宽度时跳过。 | ← [`createTabGlide`](#u-b23458d59f) |
| <a id="u-2e864e9184"></a>L45–58 | 回调 | ↳ `(returned fn)(next)` | 把底块滑到新的按钮下面：先直接就位，再从旧位置播一段动画，中途按距离拉长一点；第一次定位、位置没变或减少动态效果时不播。 |  |
| <a id="u-2a4649239a"></a>L52 | 回调 | 　↳ `glider.getAnimations().forEach(fn) callback(animation)` | （内联小回调） |  |
| <a id="u-b5e5f43f17"></a>L61 | 注释 | `---------- 系统栏 ----------` |  |  |
| <a id="u-be391b83a4"></a>L63 | let | `themeDark` | 当前主题是不是深色，由 `setSystemBars` 写入。 |  |
| <a id="u-88e924e47c"></a>L64 | let | `covered` | 是否有全屏深色画面盖着，由 `coverSystemBars` 写入。 |  |
| <a id="u-be4973176a"></a>L66–70 | 函数 | `paintBars()` | 按主题和是否被深色画面盖住，设置浏览器地址栏颜色（`theme-color`，跳过按系统明暗写死的那种）和安卓 APP 的系统栏。 | ← [`setSystemBars`](#u-ec9fb715c5) [`coverSystemBars`](#u-77334cd7ea) |
| <a id="u-ec9fb715c5"></a>L73–76 | 函数 | `setSystemBars(dark)` | 系统栏跟随主题，由 `app.js` 的 `applyTheme` 调用。 | → [`paintBars`](#u-be4973176a)<br>← [`applyTheme`](#u-29c9c9725a) |
| <a id="u-77334cd7ea"></a>L79–82 | 函数 | `coverSystemBars(on)` | 检视、开盒这类全屏深色画面打开时让系统栏也变深，关掉时传假换回来。 | → [`paintBars`](#u-be4973176a)<br>← [`openCardViewer`](#u-948ae8fe66) [`close`](#u-864199f92a) [`playReveal`](#u-22f3b6a6f3) |

### `public/_v024/minigames/pass/pass-glow.js` <a id="f-cbf964e954"></a>

> 通行证背后的光晕和飘动的光点，以及亮相时的一闪；素面和稀有只有柔光，史诗、传说的特殊款式各有四种，6 星是传说那四种的红色版或掺白的彩虹色棱彩版。导出 `makeGlow`，检视（`pass-inspect.js`）和开盒（`unbox.js`）共用。

- 类型 js · 147 行 · 8,012 字节 · blob `b67c0f785d` · 解析：acorn (module) · 索引单元 10
- 被引用：[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)
- 引用：[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a65fc03401"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |

**导出**：[`makeGlow`](#u-390514de36)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-bd1f53d3e9"></a>L5 | const | `FLAT_VERTEX` | 背景光平面的顶点着色器，只传出 `uv`。 |  |
| <a id="u-157387b67d"></a>L6–70 | const | `AURA_FRAGMENT` | 背景光片元着色器：中心向外的柔光，素面、普通和稀有只有这一层；史诗的特殊款式按 `finish` 分为光芒、极光、星河旋臂、六道分色光，传说分为双层放射光、金环、火舌、旋转彩环，6 星沿用传说的四种，红色版把颜色换成红色，棱彩版（`prism`）换成绕圈流动的彩虹色，掺了不少白，素面时接近银白。`burst` 小于 1 时再叠加亮相的一闪：中心闪光、往外荡的光环，史诗和传说多一圈光芒。 |  |
| <a id="u-495ee9165a"></a>L72–91 | const | `MOTE_VERTEX` | 光点顶点着色器：每个点按 `born` 里的起点、相位和速度循环运动，`flow` 决定往上飘、往下落、绕着卡转还是像火星往上窜；亮相时（`burst`）从中心往外散开并放大，点大小随距离缩放；把相位经 `own` 传给片元着色器。 |  |
| <a id="u-9201fb8f52"></a>L92–99 | const | `MOTE_FRAGMENT` | 光点片元着色器：在点精灵里画带十字星芒的亮点，棱彩版的每个点按 `own` 各有颜色。 |  |
| <a id="u-0d356c12c5"></a>L100 | const | `FLOW` 键：`2` `3` `4` | 史诗（2）、传说（3）和 6 星（4）的各款式（首位是素面）各自用哪种光点动法，数字含义见 `MOTE_VERTEX` 的 `flow`。 |  |
| <a id="u-390514de36"></a>L103–147 | 函数 | `makeGlow({ tier, finish, prism }, color)` | 按品质、款式和是否棱彩版建一组背景光，普通的素面卡返回 `null`。含一块光晕平面，史诗以上的特殊款式再加一群光点（史诗 52 个，传说和 6 星 120 个）；返回 `group`、`tick`、`dispose`。由 `pass-inspect.js` 和 `unbox.js` 使用。 | → [`glowing`](#u-51305be3e5)<br>← [`Inspect.constructor`](#u-c88b340288) [`Unbox.hang`](#u-0fe6bd4f3c) [`Unbox.warm`](#u-b594c89c13) |
| <a id="u-51305be3e5"></a>L110–112 | 函数 | ↳ `glowing(vertexShader, fragmentShader, extra)` | 用给定着色器和 uniforms 造一个叠加混合、透明、不写深度的发光材质，颜色、时间、亮度、亮相进度共用同一份 uniforms，另带是否棱彩版的 `prism`。 | ← [`makeGlow`](#u-390514de36) |
| <a id="u-e2b76d4563"></a>L134–138 | 函数 | ↳ `tick(now, level = 1, flash = 1)` | 每帧更新时间、亮度和亮相闪光的进度（1 表示放完）。 |  |
| <a id="u-3d4691bafe"></a>L139–145 | 函数 | ↳ `dispose()` | 从场景移除并释放几何和材质。 |  |

### `public/_v024/minigames/pass/pass-inspect.js` <a id="f-796b92f88c"></a>

> 检视用的 3D 舞台：`Inspect` 在 `Stage` 上实现拖动旋转、翻面、缩放平移、对光和分享用的拍照，背景光来自 `pass-glow.js`。导出 `createInspect`，只由 `card-viewer.js` 按需导入。

- 类型 js · 193 行 · 6,766 字节 · blob `e7ea735226` · 解析：acorn (module) · 索引单元 24
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)
- 引用：[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bdb615c206"></a>L2 | `./pass-model.js?v=20261228-63` | `Stage, clamp, ease, makePass` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |
| <a id="u-c8fb938f06"></a>L3 | `./pass-glow.js?v=20261228-63` | `makeGlow` | [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) |
| <a id="u-415e4f058c"></a>L4 | `./foley.js?v=20261228-63` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |

**导出**：[`createInspect`](#u-c65650eb86)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-299e00d8ca"></a>L7 | const | `ZOOM_MAX` | 检视时放大倍数的上限。 |  |
| <a id="u-b986ff0663"></a>L8 | const | `FRAME` | 检视器待机时的最小帧间隔（约 31 帧每秒），用于省电。 |  |
| <a id="u-8215ca45ea"></a>L9 | const | `still` | 系统「减少动态效果」的媒体查询；命中时不做待机摆动，静止后停止重绘。 |  |
| <a id="u-ef5bddc54b"></a>L11–190 | 类 | `class Inspect extends Stage` | 检视舞台，继承 `Stage`：拖动旋转、点按翻面、双指或滚轮放大后平移，可对光摆动和凑近看磨损，背后的光由 `makeGlow` 提供，还能拍正面照给分享用。由 `createInspect` 创建。 | ← [`createInspect`](#u-c65650eb86) |
| <a id="u-c88b340288"></a>L12–37 | 方法 | ↳ `Inspect.constructor(stage, art, { color, onZoom, lost })` | 初始化视角与缩放状态，用 `makePass` 摆出通行证，用 `makeGlow` 加上品质背景光（普通卡没有），绑定滚轮缩放，播放音效并做 900ms 入场动画。`color` 是品质色，`onZoom` 在放大/还原切换时回调。 | → [`makePass`](#u-a17fd2ed61) [`makeGlow`](#u-390514de36) [`ease`](#u-74ce89c60e) |
| <a id="u-03b060a1bb"></a>L28–31 | 函数 | 　↳ `stage.onwheel(event)` | 滚轮缩放：按 `deltaY` 指数调整目标倍数，并阻止页面滚动。 |  |
| <a id="u-d87e52962a"></a>L33–36 | 回调 | 　↳ `this.animate(900) callback(t)` | 入场动画：通行证从下方升起，同时从侧后方转到正面。 |  |
| <a id="u-5ad2089b73"></a>L41–45 | 方法 | ↳ `Inspect.flip()` | 翻面：播放音效，目标角度对齐到整面后再转半圈。 |  |
| <a id="u-bfc79f3a85"></a>L48–53 | 方法 | ↳ `Inspect.light()` | 开关「对光」左右摆动，记录起始时间，返回现在是否开着。 |  |
| <a id="u-8f923b9e43"></a>L56–61 | 方法 | ↳ `Inspect.closeUp()` | 未放大时放到 2.5 倍并对准右上角看磨损，已放大则退回；返回是否进入了近看。 |  |
| <a id="u-9eeddf58c2"></a>L63–70 | 方法 | ↳ `Inspect.setZoom(value)` | 设置目标倍数（限制在 1 到 `ZOOM_MAX`，低于 1.05 归 1）并按新倍数收紧平移范围；跨过 1.2 倍阈值时调用 `onZoom`。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-3c62ca4dae"></a>L72–76 | 方法 | ↳ `Inspect.pan(dx, dy)` | 按增量移动平移目标，可移范围随放大倍数增大，未放大时为零。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-117212f73c"></a>L80–88 | 方法 | ↳ `Inspect.down(event)` | 记录按下的指针（只认主键，最多两指），解锁音频并重置拖动状态。 |  |
| <a id="u-1d2db373c9"></a>L90–114 | 方法 | ↳ `Inspect.move(event)` | 指针移动（超过 6px 才算拖动）：双指按间距缩放；放大超过 1.2 倍时单指平移；否则横向旋转、纵向俯仰。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-8bd3d86664"></a>L116–127 | 方法 | ↳ `Inspect.up(event)` | 所有指针松开后：没拖动则翻面；未放大时顺着甩动方向停到最近的一面并回正俯仰。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-8e22976000"></a>L132–140 | 方法 | ↳ `Inspect.render(now)` | 覆盖 `Stage.render` 做限帧：没有补间也没有指针按着时约 30 帧，拖动和入场时全速。 |  |
| <a id="u-de525afdf2"></a>L142–162 | 方法 | ↳ `Inspect.draw(now, damping)` | 每帧让角度、俯仰、缩放、平移和摆幅平滑趋近目标，摆好通行证、更新光效时间和镜头距离；仍在运动或未开启减少动态效果时返回真。 | → [`glide`](#u-6297d5319d) |
| <a id="u-6297d5319d"></a>L143–147 | 函数 | 　↳ `glide(key, goal)` | 把实例上的某个数值按阻尼趋近目标，差距小于 0.0005 时直接对齐；返回是否还没到。 | ← [`Inspect.draw`](#u-de525afdf2) |
| <a id="u-083af2d770"></a>L164–169 | 方法 | ↳ `Inspect.dispose()` | 解除滚轮监听、释放光效的几何和材质，再走 `Stage.dispose`。 |  |
| <a id="u-6038a69e4b"></a>L172–189 | 方法 | ↳ `Inspect.snapshot(width, height)` | 拍一张给分享图用的正面照：把通行证摆正、临时改成指定大小渲染一帧，复制到透明底的画布返回，再恢复原来的尺寸。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-c65650eb86"></a>L193 | 函数 | `createInspect(stage, art, on)` | 导出：建一个检视舞台 `Inspect`。第三个参数是 `{ color, onZoom, lost }`，由 `card-viewer.js` 调用。 | → [`Inspect`](#u-ef5bddc54b) |

### `public/_v024/minigames/pass/pass-model.js` <a id="f-176f0e65b8"></a>

> 通行证立体模型与公共 3D 工具：外形、正反印刷着色器（素面加每档品质四种特殊款式、按深度图分层的立体、光栅翻图、棱彩版随角度移动的彩光和磨损）、挂带、资源释放和画布舞台基类 `Stage`。导出 `passArt`、`makePass`、`release`、`Stage` 及 `clamp` 等小工具，由 `unbox.js` 和 `pass-inspect.js` 共用。

- 类型 js · 632 行 · 33,819 字节 · blob `f8a69b78df` · 解析：acorn (module) · 索引单元 41
- 被引用：[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)
- 引用：[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5c77d70ff3"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-a4df2d067c"></a>L4 | `./box-art.js?v=20261228-63` | `labelArt, passFront, passLayers, passPair, passRear, strapArt` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-0b7558c622"></a>L5 | `./pass-traits.js?v=20261228-63` | `TIER_COLOR, marksOf, rankOf, toneOf` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

**导出**：[`clamp`](#u-a9075cb7f2)、[`ease`](#u-74ce89c60e)、[`textureOf`](#u-4a20680ae4)、[`add`](#u-df5c3d5fdd)、[`pivot`](#u-5260d88a1c)、[`block`](#u-ab10ca9670)、[`passArt`](#u-d7edbcfde2)、[`makePass`](#u-a17fd2ed61)、[`release`](#u-eaa0846bd2)、[`Stage`](#u-3537a8a7bd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a9075cb7f2"></a>L7 | 函数 | `clamp(value, low = 0, high = 1)` | 导出：把数值限制在 `low` 到 `high` 之间，默认 0 到 1；动画进度、手势、缩放和像素比都用它。 | ← [`Inspect.setZoom`](#u-9eeddf58c2) [`Inspect.pan`](#u-3c62ca4dae) [`Inspect.move`](#u-1d2db373c9) [`Inspect.up`](#u-8bd3d86664) [`Inspect.snapshot`](#u-6038a69e4b) [`ease`](#u-74ce89c60e) …+10 |
| <a id="u-74ce89c60e"></a>L8–11 | 函数 | `ease(value)` | 导出的平滑缓动：先限制在 0 到 1，再按两端平缓的曲线映射。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Inspect.constructor`](#u-c88b340288) [`Unbox.enter`](#u-1b8bd8e97a) [`Unbox.unseal`](#u-b618227a2a) [`Unbox.suspense`](#u-98820c9385) [`Unbox.present`](#u-652e22e1a6) [`Unbox.deal`](#u-ba8a089c93) …+4 |
| <a id="u-4a20680ae4"></a>L13–17 | 函数 | `textureOf(canvas)` | 导出：把画布变成贴图，并开 8 倍各向异性过滤让斜看时更清楚。 | ← [`print`](#u-44f4bac1d7) [`extra`](#u-eacea4054c) [`textile`](#u-08555689ab) [`foilMaterial`](#u-9d7b604103) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-df5c3d5fdd"></a>L19–24 | 函数 | `add(parent, geometry, material, z = 0)` | 导出：建一个网格，设好前后位置 `z` 并加到父节点，返回网格。 | ← [`block`](#u-ab10ca9670) [`print`](#u-44f4bac1d7) [`makeStrap`](#u-49e0994dc8) [`makePass`](#u-a17fd2ed61) [`makeBox`](#u-a67b7a8adc) [`lid`](#u-ac6007b54d) |
| <a id="u-5260d88a1c"></a>L26–31 | 函数 | `pivot(parent, x, y, z)` | 导出：在 `parent` 下建一个位于 (x, y, z) 的空组并返回，当作转轴或挂点。 | ← [`makeStrap`](#u-49e0994dc8) [`makePass`](#u-a17fd2ed61) [`makeBox`](#u-a67b7a8adc) [`lid`](#u-ac6007b54d) |
| <a id="u-ab10ca9670"></a>L33–35 | 函数 | `block(group, w, h, d, material)` | 导出：往组里加一个 w × h × d 的长方体网格并返回。 | → [`add`](#u-df5c3d5fdd)<br>← [`makeStrap`](#u-49e0994dc8) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-a9a03c8c8f"></a>L37 | 注释 | `---------- 通行证 ----------` |  |  |
| <a id="u-63a909e3ea"></a>L39–53 | 函数 | `roundedRect(width, height, radius)` | 生成圆角长方形的 three.js 外形。 | ← [`passShape`](#u-2857c396ca) |
| <a id="u-2857c396ca"></a>L55–65 | 函数 | `passShape()` | 生成通行证外形：圆角长方形，顶部开一条穿挂带的长孔。 | → [`roundedRect`](#u-63a909e3ea)<br>← [`makePass`](#u-a17fd2ed61) |
| <a id="u-74dd4fc22a"></a>L67–69 | const | `PRINT_VERTEX` | 印刷面的顶点着色器：传出贴图坐标和法线。 |  |
| <a id="u-fdb30c86ec"></a>L79–411 | const | `PRINT_FRAGMENT` | 通行证印刷面片元着色器，从下往上是底图、立绘、不动的前景、品质特效、磨损。分层时（`split`）用固定步数的对半查找在深度图 `relief` 上找出错开到当前像素的画面，整幅立绘各处按自己的深度错开，一直伸到文字栏后面，稍微一歪就错开不少；再按深度的坡向加明暗和影子，远处略暗。取图都写明层级或密度，否则部分手机显卡会画出虚线，轮廓会有锯齿；`cover` 盖在最前面不动，小字由 `smallType` 描出来。特效避开画面里靠前的部分，用滤色叠加，正看时人物身上几乎不加光。光栅卡（`lens`）向两侧转过一定角度后竖条纹翻到 `pair` 那张，没有就翻成银蓝单色，品质标不翻。`finish` 为 0 是素面，只有反光，稀有以上加一圈品质色边框；1–4 是特殊款式，由 `simple`（普通卡的流光、珠光、星点、柔晕）、`rare`、`epic`、`legend` 各画自己的光效，传说另有流动的金边，其中熔金是一片片柔和的金光，没有细线；6 星用传说的画法，经 `crimson` 换成红色，边框也是红的。棱彩版用宏 `PRISM` 单独编译一份，两份各自不带对方的代码，免得编译变慢：分层时从白纸开始放立绘，再乘上 `beams` 的彩光，倾斜时两组光带往相反方向移动，文字栏只补上移动后的差别，背面的色块上也照一层；人物蒙版取自深度图的绿色通道，彩光和款式都避开人物；素面另有白色细闪。四种特殊款式由 `prismatic` 给出颜色和浓淡（星尘的白色亮片在 `main` 里撒），空白处先退成白色再上色，画了东西的地方减半，不盖住星星；边框是彩虹渐变。最后按 `wear` 和 `seed` 画磨损。 |  |
| <a id="u-9aca41c2be"></a>L414 | 函数 | `isLens(tier, finish)` | 判断是不是光栅卡：稀有品质、`finish` 为 3。 | ← [`print`](#u-44f4bac1d7) [`passArt`](#u-d7edbcfde2) |
| <a id="u-01ab94cafa"></a>L416 | 函数 | `depthOf(tier, finish)` | 画面最前和最后之间的高低差：立体卡最高，6 星、传说、史诗次之，镭射和水纹再低一些，光栅、普通和所有素面为 0。 | ← [`print`](#u-44f4bac1d7) |
| <a id="u-44f4bac1d7"></a>L419–465 | 函数 | `print(parent, shape, art, rear = false)` | 把一面印刷贴到通行证外形上，`rear` 为真时左右翻转、调换绕向并朝背面。按 `art` 的品质、款式、磨损、种子配置着色器、`passLayers` 的各层贴图、光栅的另一张图和伤痕图（背面光效弱一档、种子错开，6 星的背面不降档；棱彩版定义 `PRISM` 宏和白底亮度 `PAPER`、关掉金属感 `foil`）；立绘和深度图在边上镜像延伸。返回材质供更新 `time`。 | → [`isLens`](#u-9aca41c2be) [`extra`](#u-eacea4054c) [`textureOf`](#u-4a20680ae4) [`depthOf`](#u-01ab94cafa) [`marksOf`](#u-1b52230c93) [`add`](#u-df5c3d5fdd)<br>← [`makePass`](#u-a17fd2ed61) |
| <a id="u-eacea4054c"></a>L431 | 函数 | ↳ `extra(canvas)` | 把画布转成贴图，没有画布时返回 `null`。 | → [`textureOf`](#u-4a20680ae4)<br>← [`print`](#u-44f4bac1d7) |
| <a id="u-49e0994dc8"></a>L468–493 | 函数 | `makeStrap(parent, wear)` | 搭出扣环、扣针、黑色挂带（正反贴 `strapArt`）、侧面布标（`labelArt`）和上下两道圆柱折边，加到 `parent`；`wear` 越高织带和布标越发灰黄。由 `makePass` 调用。 | → [`pivot`](#u-5260d88a1c) [`add`](#u-df5c3d5fdd) [`point`](#u-161d6f97ee) [`block`](#u-ab10ca9670) [`textile`](#u-08555689ab) [`strapArt`](#u-c081ef2494) …+1<br>← [`makePass`](#u-a17fd2ed61) |
| <a id="u-161d6f97ee"></a>L471 | 函数 | ↳ `point([x, y])` | 把二维坐标变成曲线用的三维点。 | ← [`makeStrap`](#u-49e0994dc8) |
| <a id="u-08555689ab"></a>L477–481 | 函数 | ↳ `textile(canvas)` | 把画布做成双面布料材质（sRGB），按磨损程度向灰黄色调色；用于挂带和布标。 | → [`textureOf`](#u-4a20680ae4)<br>← [`makeStrap`](#u-49e0994dc8) |
| <a id="u-d7edbcfde2"></a>L496–504 | 函数 | `async passArt(card)` | 导出：备好通行证两面画布，`card.title` 是印在卡背上的英文名；返回 `{ front, rear, layers, pair, tier, prism, finish, wear, seed }`。等字体和卡面图就绪，卡面读不到时正面用卡背代替；款式取 `card.finish`，不给就是素面。特殊款式（光栅除外）和棱彩版的所有款式都用 `passLayers` 拆出人物层，普通卡不读深度图；光栅卡用 `passPair` 取另一张卡面；`wear` 限制在 0–1，缺省为全新。 | → [`passFront`](#u-4a542f33a8) [`passRear`](#u-e694bf2d35) [`toneOf`](#u-540abeec03) [`rankOf`](#u-51b91523a2) [`isLens`](#u-9aca41c2be) [`passLayers`](#u-742163c821) …+2<br>← [`Unbox.prepare`](#u-3c2bbbe4b6) [`createUnbox`](#u-4b23db5451) |
| <a id="u-a17fd2ed61"></a>L507–518 | 函数 | `makePass(art)` | 导出：按 `passArt()` 的结果搭出带厚度倒角的通行证（机身随磨损发黄变糙）、正反印刷面和挂带；`userData` 存 `art`、挂带转轴 `fitting` 和两面材质 `faces`。 | → [`passShape`](#u-2857c396ca) [`add`](#u-df5c3d5fdd) [`print`](#u-44f4bac1d7) [`pivot`](#u-5260d88a1c) [`makeStrap`](#u-49e0994dc8)<br>← [`Inspect.constructor`](#u-c88b340288) [`Unbox.hang`](#u-0fe6bd4f3c) [`Unbox.warm`](#u-b594c89c13) |
| <a id="u-eaa0846bd2"></a>L521–530 | 函数 | `release(group)` | 导出：把一个组从场景移除，并释放其中网格的几何体、普通贴图、着色器里的贴图和材质；传空值时什么也不做。 | ← [`Stage.dispose`](#u-6e4d732989) [`Unbox.clearOld`](#u-6ae8778b46) [`Unbox.present`](#u-652e22e1a6) [`Unbox.show`](#u-acb34f8d9c) [`Unbox.dispose`](#u-55cfd4c735) [`swap`](#u-55e85559ad) |
| <a id="u-be5b68bd5a"></a>L523–529 | 回调 | ↳ `group?.traverse(fn) callback(object)` | 释放单个网格的几何体、`map` 贴图、uniforms 里的所有贴图和材质；非网格对象跳过。 |  |
| <a id="u-eac92faa41"></a>L532 | 注释 | `---------- 舞台 ----------` |  |  |
| <a id="u-3537a8a7bd"></a>L535–632 | 类 | `class Stage` | 导出的 3D 舞台基类：管理画布、WebGL2 渲染器、镜头、灯光、单个补间、尺寸监听、按需绘制和指针事件，`Unbox`、`Showcase`、`Inspect` 都继承它。子类实现 `draw(now, damping)`（返回真表示继续画）和 `down`/`move`/`up`；不支持 WebGL2 时抛错。 |  |
| <a id="u-954a4cbac7"></a>L536–564 | 方法 | ↳ `Stage.constructor(stage, lost)` | 在 `stage` 元素里建好场景、镜头、灯光和透明画布，像素比限制在 1.5 到 2，绑定尺寸监听和指针事件；不支持 WebGL2 时抛错。画面丢失时先销毁自己再调 `lost()`。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-ed5caf9582"></a>L546–551 | 回调 | 　↳ `canvas.addEventListener('webglcontextlost') callback(event)` | WebGL 画面丢失时释放舞台并通知调用方；主动释放引起的不处理。 |  |
| <a id="u-3e0f0ccf7f"></a>L558 | 回调 | 　↳ `ResizeObserver(fn) callback()` | （内联小回调） |  |
| <a id="u-31cdf035bb"></a>L561 | 函数 | 　↳ `stage.onpointerdown(event)` | 把按下事件交给 `down`。 |  |
| <a id="u-6068b71d3d"></a>L562 | 函数 | 　↳ `stage.onpointermove(event)` | 把移动事件交给 `move`。 |  |
| <a id="u-b9d6b2653d"></a>L563 | 函数 | 　↳ `stage.onlostpointercapture(event)` | 抬起、取消和失去捕获都交给 `up`。 |  |
| <a id="u-5aaf01e839"></a>L566–573 | 方法 | ↳ `Stage.resize()` | 按舞台元素当前大小更新画布尺寸和镜头宽高比，并请求重画；构造时调一次，之后由 ResizeObserver 触发。 |  |
| <a id="u-ee9a32cb80"></a>L576–579 | 方法 | ↳ `Stage.fit(width, height)` | 返回镜头要退到多远，才能在当前宽高比下完整看到 `width` × `height` 的范围；子类的 `draw` 用它定镜头距离。 |  |
| <a id="u-8b4f85318b"></a>L581–583 | 方法 | ↳ `Stage.request()` | 请求下一帧绘制；已经排了一帧、已销毁或已暂停时不重复请求。 |  |
| <a id="u-d17c233b09"></a>L585–592 | 方法 | ↳ `Stage.animate(ms, update)` | 开始一段 `ms` 毫秒的补间，每帧用 0 到 1 的进度调用 `update`，播完或被打断都会兑现返回的 Promise。同时只有一段，新的会先停掉旧的；已销毁时直接兑现，不播放。 |  |
| <a id="u-72d81c92b5"></a>L588–591 | 回调 | 　↳ `Promise(fn) callback(resolve)` | 记录补间参数并请求绘制，结束时由 `render` 或 `stop` 完成它。 |  |
| <a id="u-9009a59ce6"></a>L594–598 | 方法 | ↳ `Stage.stop()` | 中止当前补间并兑现它的 Promise，不会补调最后一次 `update`；没有补间时什么也不做。 |  |
| <a id="u-eb725aeceb"></a>L600–618 | 方法 | ↳ `Stage.render(now)` | 每帧的绘制入口：推进补间，按帧间隔算出与帧率无关的阻尼系数，调用子类 `draw` 后渲染；还有补间或 `draw` 返回真就继续请求下一帧，否则停下来。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-6e4d732989"></a>L620–631 | 方法 | ↳ `Stage.dispose()` | 销毁舞台：停掉补间、动画帧和尺寸监听，解绑指针事件，释放盒子和通行证，销毁渲染器并移除画布；重复调用无效。画面丢失和 `reveal.js`、`draw-stage.js` 收尾时调用。 | → [`release`](#u-eaa0846bd2) |

### `public/_v024/minigames/pass/pass-traits.js` <a id="f-ecaf34567e"></a>

> 通行证品质与磨损的纯数据和绘制，不依赖 three.js：品质的星星/颜色/序号、各品质的款式名和取款式的 `finishOf`、区分红色与棱彩 6 星的 `toneOf` 和 `tierClass`、棱彩渐变色 `PRISM_TINTS`、磨损等级、固定种子和划痕图。由 `app.js`、`card-viewer.js`、`pass-model.js`、`reveal.js`、`showcase.js` 等使用。

- 类型 js · 144 行 · 7,130 字节 · blob `3232ee943b` · 解析：acorn (module) · 索引单元 27
- 被引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导出**：[`TIERS`](#u-03f9937ea3)、[`TIER_NAME`](#u-b4ea5d3d19)、[`TIER_COLOR`](#u-38d2fe4af7)、[`PRISM_TINTS`](#u-adc321c78f)、[`toneOf`](#u-540abeec03)、[`tierClass`](#u-4ea3ec30db)、[`rankOf`](#u-51b91523a2)、[`FINISHES`](#u-d4d49f181f)、[`finishOf`](#u-32864b3f78)、[`WEAR_GRADES`](#u-8883aae4f9)、[`wearGrade`](#u-3c49528f13)、[`seedOf`](#u-76b85625dc)、[`marksOf`](#u-1b52230c93)、[`flatMarks`](#u-fa4d6a8735)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-03f9937ea3"></a>L3 | const | `TIERS` | 导出：五档品质键的有序数组，由低到高，对应 2–6 星；下标即品质序号。 |  |
| <a id="u-b4ea5d3d19"></a>L4 | const | `TIER_NAME` 键：`common` `rare` `epic` `legendary` `ultimate` | 导出：品质键到界面文字的映射，是 2–6 颗星；界面上不写品质名，读屏文字用它的长度报几星。 |  |
| <a id="u-38d2fe4af7"></a>L5 | const | `TIER_COLOR` 键：`common` `rare` `epic` `legendary` `ultimate` `prism` | 导出：各品质的十六进制颜色，另有棱彩版 6 星的 `prism`（近白）；按 `toneOf` 的结果查，用于盒子漏出的光、通行证背面和检视器的 `--tier`。 |  |
| <a id="u-adc321c78f"></a>L7 | const | `PRISM_TINTS` | 棱彩版从粉到紫的六个颜色，检视器的星级标签（`--badge`）和分享图上的星级文字用它做渐变。 |  |
| <a id="u-540abeec03"></a>L9 | 函数 | `toneOf(card)` | 导出：查 `FINISHES`、`TIER_COLOR` 用的键，棱彩版 6 星返回 `prism`，其余返回品质，没有卡时返回 `common`。 | ← [`passTile`](#u-2e96995f24) [`renderCodexShowcase`](#u-a9259abc26) [`performDraw`](#u-ef948df574) [`openCardViewer`](#u-948ae8fe66) [`passArt`](#u-d7edbcfde2) [`build`](#u-7cedb25832) …+2 |
| <a id="u-4ea3ec30db"></a>L10 | 函数 | `tierClass(card, rarity = card?.rarity \|\| 'common')` | 导出：品质对应的 CSS 类名 `r-<品质>`，棱彩版后面再加 `prism`；`rarity` 可以另给，缺省取卡的品质。 | ← [`recentCards`](#u-7eafef08b8) [`renderDrawShowcase`](#u-a7cecee580) [`passTile`](#u-2e96995f24) [`renderCodexShowcase`](#u-a9259abc26) [`captionOf`](#u-42984584d9) [`reveal`](#u-091c546b03) …+5 |
| <a id="u-51b91523a2"></a>L11 | 函数 | `rankOf(rarity)` | 导出：返回品质序号，0 为普通、3 为传说，未知品质按 0。 | ← [`bestInstanceFor`](#u-9af495c580) [`renderInventoryView`](#u-df8e27ef2b) [`openShowcasePicker`](#u-0984ef0dcc) [`passArt`](#u-d7edbcfde2) [`buzz`](#u-c3c647dc43) [`dealAll`](#u-3ec6290f0b) …+2 |
| <a id="u-d4d49f181f"></a>L14–21 | const | `FINISHES` 键：`common` `rare` `epic` `legendary` `ultimate` `prism` | 各品质的款式名，每档五个：第一个是默认款式（6 星红色版叫猩红，棱彩版叫殿堂，其余叫素面），后面四个是特殊款式（普通：流光、珠光、星点、柔晕；稀有：镭射、立体、光栅、水纹；史诗：碎冰、极光、星河、棱镜；传说：日冕、熔金、流火、虹彩；6 星红色版：赤冕、熔岩、业火、红莲；6 星棱彩版 `prism`：虹光、星尘、流彩、幻晶）。顺序与 `pass-model.js`、`pass-glow.js` 着色器里 `finish` 的取值一致。 |  |
| <a id="u-32864b3f78"></a>L27–32 | 函数 | `finishOf(rarity, item, seed)` | 取一张通行证的款式序号：没有 `item`（图鉴预览）是素面；有 `item.finish` 就用它，超出范围当素面；早先抽到、没记款式的卡，普通是素面，稀有以上按种子算，和当时看到的一样。 | ← [`passTile`](#u-2e96995f24) [`renderCodexShowcase`](#u-a9259abc26) [`performDraw`](#u-ef948df574) [`openCardViewer`](#u-948ae8fe66) [`load`](#u-b5f37e92d0) |
| <a id="u-9d66f8f0a3"></a>L34 | 注释 | `---------- 磨损 ----------` |  |  |
| <a id="u-8883aae4f9"></a>L37–44 | const | `WEAR_GRADES` | 导出：磨损等级表，`low` 为该级下限（磨损值 0–1，越小越新），从「崭新」到「战痕累累」共六级。 |  |
| <a id="u-3c49528f13"></a>L45 | 函数 | `wearGrade(wear)` | 导出：按磨损值返回等级名，取下限不超过它的最高一级。 | ← [`passTile`](#u-2e96995f24) [`renderCodexShowcase`](#u-a9259abc26) [`wearBlock`](#u-05632446c9) [`share`](#u-6954a9ddbd) [`load`](#u-b5f37e92d0) |
| <a id="u-71d57bba85"></a>L45 | 回调 | ↳ `WEAR_GRADES.filter(fn) callback(grade)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-76b85625dc"></a>L48–52 | 函数 | `seedOf(text)` | 导出：对字符串做 FNV-1a 式散列并对 1000003 取模，得到固定的伤痕种子。 | ← [`passSeed`](#u-5224422c24) |
| <a id="u-0ba59621b4"></a>L54–62 | 函数 | `randomOf(seed)` | 按种子造一个确定性伪随机数生成器，返回的函数每次给出 [0, 1) 的数。 | ← [`drawMarks`](#u-5abf0acf5a) |
| <a id="u-aefda894c7"></a>L56–61 | 回调 | ↳ `(returned fn)()` | 生成下一个伪随机数并推进内部状态。 |  |
| <a id="u-5abf0acf5a"></a>L68–107 | 函数 | `drawMarks(seed, wear, line)` | 按种子和磨损值生成划痕笔画，经 `line(kind, alpha, width, points)` 落笔：细划痕随磨损增多，再依次出现蹭花（`wear`>0.1）、露底深划痕（>0.22）和角部折痕（>0.65）。坐标以 700×1400 卡面为准。 | → [`randomOf`](#u-0ba59621b4) [`between`](#u-d1a96f3c8e) [`jagged`](#u-1e145dd4cf)<br>← [`marksOf`](#u-1b52230c93) [`flatMarks`](#u-fa4d6a8735) |
| <a id="u-d1a96f3c8e"></a>L70 | 函数 | ↳ `between(low, high)` | 在 `low` 与 `high` 之间取一个种子随机数。 | ← [`drawMarks`](#u-5abf0acf5a) [`jagged`](#u-1e145dd4cf) |
| <a id="u-1e145dd4cf"></a>L88–92 | 函数 | ↳ `jagged(from, to, steps, shake)` | 在两点间生成 `steps` 段的抖动折线，两端点不抖，中间点偏移不超过 `shake`；用于深划痕和折痕。 | → [`between`](#u-d1a96f3c8e)<br>← [`drawMarks`](#u-5abf0acf5a) |
| <a id="u-67c90ddcbb"></a>L88–92 | 回调 | 　↳ `Array.from({ length: steps + 1 }) callback(_, n)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-877f4a25eb"></a>L109–113 | 函数 | `stroke(ctx, points)` | 按点列描一条折线。 | ← [`marksOf`](#u-1b52230c93) [`flatMarks`](#u-fa4d6a8735) |
| <a id="u-6d9aa393e9"></a>L111 | 回调 | ↳ `points.forEach(fn) callback([x, y], index)` | （内联小回调） |  |
| <a id="u-68bdb5e679"></a>L115–119 | 函数 | `blank(width, height)` | 建一个指定尺寸的离屏画布，返回圆头圆角的 2D 上下文。 | ← [`marksOf`](#u-1b52230c93) [`flatMarks`](#u-fa4d6a8735) |
| <a id="u-1b52230c93"></a>L122–133 | 函数 | `marksOf(seed, wear)` | 导出：生成给着色器用的 700×1400 黑底伤痕图，红、绿、蓝通道分别是细划痕、深划痕、蹭花。 | → [`blank`](#u-68bdb5e679) [`drawMarks`](#u-5abf0acf5a) [`stroke`](#u-877f4a25eb)<br>← [`print`](#u-44f4bac1d7) |
| <a id="u-9b7ebf0ed3"></a>L127–131 | 回调 | ↳ `drawMarks(seed) callback(kind, alpha, width, points)` | 把一笔划痕按种类写进对应颜色通道（叠加混合）。 |  |
| <a id="u-fa4d6a8735"></a>L136–144 | 函数 | `flatMarks(seed, wear)` | 导出：生成透明底的浅色划痕画布，供没有 WebGL 时盖在平面卡面上。 | → [`blank`](#u-68bdb5e679) [`drawMarks`](#u-5abf0acf5a) [`stroke`](#u-877f4a25eb)<br>← [`flatStage`](#u-1044598766) |
| <a id="u-4a948c414f"></a>L138–142 | 回调 | ↳ `drawMarks(seed) callback(kind, alpha, width, points)` | 用米白色画一笔划痕，不透明度按种类打折（深划痕最明显）。 |  |

### `public/_v024/minigames/pass/profile-edit.js` <a id="f-8dabb4dc91"></a>

> 「编辑资料」弹窗：在本机把图片裁成 256 像素的正方形再上传，并修改昵称。导出 `openProfileEditor`，由 `app.js` 在「我的」页调用；头像显示用 `avatar.js`，样式在 `ui.css` 的 `.pf-*`。

- 类型 js · 162 行 · 6,481 字节 · blob `998a2f9bf7` · 解析：acorn (module) · 索引单元 23
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-e05543b367"></a>L6 | `./avatar.js?v=20261228-63` | `avatarElement` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |

**导出**：[`openProfileEditor`](#u-1b1f7e4b0e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7b10b7b1a6"></a>L8 | const | `SIDE` | 裁剪画布和上传头像的边长，256 像素。 |  |
| <a id="u-b9197fb88b"></a>L9 | const | `ZOOM_MAX` | 裁剪时最多放大到 4 倍。 |  |
| <a id="u-db8ab3845c"></a>L10 | const | `NAME_MAX` | 昵称的字数上限，与服务器的 `NICKNAME_MAX` 一致。 |  |
| <a id="u-d019423b23"></a>L13–69 | 函数 | `mountCropper(box, picture)` | 在 `box` 里放一块正方形裁剪画布：拖动移位，双指或滚轮缩放（会派发 `zoom` 事件让滑块跟着动）。返回 `{ setZoom, export }`。 | → [`spread`](#u-d885b5935d) [`setZoom`](#u-2f49cb3031) [`draw`](#u-dbf465d591)<br>← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-dbf465d591"></a>L24–33 | 函数 | ↳ `draw()` | 按当前位移和缩放重画裁剪画布；位移限制在图片始终盖满画布，透明处垫白底。 | ← [`mountCropper`](#u-d019423b23) [`setZoom`](#u-2f49cb3031) |
| <a id="u-2f49cb3031"></a>L34–40 | 函数 | ↳ `setZoom(next)` | 把缩放限制在 1 到 `ZOOM_MAX`，位移按比例跟着变，重画后返回实际缩放值。 | → [`draw`](#u-dbf465d591)<br>← [`mountCropper`](#u-d019423b23) |
| <a id="u-d885b5935d"></a>L43–46 | 函数 | ↳ `spread()` | 两根手指之间的距离，双指缩放用。 | ← [`mountCropper`](#u-d019423b23) |
| <a id="u-2bb7d537e2"></a>L47–50 | 回调 | ↳ `canvas.addEventListener('pointerdown') callback(event)` | 记下按下的手指位置并捕获指针，拖出画布也能继续。 |  |
| <a id="u-5dd01328c3"></a>L51–61 | 回调 | ↳ `canvas.addEventListener('pointermove') callback(event)` | 拖动时按画布显示比例移动图片；有两根手指时再按间距变化缩放，并通知滑块。 |  |
| <a id="u-94d692578b"></a>L62 | 回调 | ↳ `canvas.addEventListener(type) callback(event)` | （内联小回调） |  |
| <a id="u-f7c8123011"></a>L63–66 | 回调 | ↳ `canvas.addEventListener('wheel') callback(event)` | 滚轮缩放裁剪图，阻止弹窗跟着滚动。 |  |
| <a id="u-044cbc98d1"></a>L68 | 函数 | ↳ `export()` | 导出裁好的头像：JPEG 的 Base64，不带 `data:` 前缀。 |  |
| <a id="u-884dac983a"></a>L71–82 | 函数 | `async readPicture(file)` | 把选中的文件读成图片并等解码完成；打不开或尺寸为空时抛错，临时地址总会释放。 | ← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-1b1f7e4b0e"></a>L84–162 | 函数 | `openProfileEditor({ api, esc, openModal, closeModal, modalBody, state, glyph, onSaved })` | 打开「编辑资料」弹窗：选图裁剪、恢复默认、改昵称，保存时只提交改过的头像。接口、弹窗和提示由 `app.js` 注入，成功后调用 `onSaved`。 | → [`$`](#u-88300779d5) [`showFace`](#u-cc8ebc5e38) [`mountCropper`](#u-d019423b23) [`readPicture`](#u-884dac983a)<br>← [`openProfileModal`](#u-29748deb93) |
| <a id="u-88300779d5"></a>L103 | 函数 | ↳ `$(selector)` | 在弹窗内容里按选择器取元素。 | ← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-cc8ebc5e38"></a>L107 | 函数 | ↳ `showFace(avatar)` | 把头像框换回当前头像或默认的字。 | → [`avatarElement`](#u-03d8ab0c66)<br>← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-d972c95832"></a>L110–112 | 回调 | ↳ `face.addEventListener('zoom') callback(event)` | 画布上缩放后同步滑块的值。 |  |
| <a id="u-9fd60a97cd"></a>L113 | 回调 | ↳ `range.addEventListener('input') callback()` | （内联小回调） |  |
| <a id="u-82f98f86ae"></a>L114–120 | 回调 | ↳ `$('.pf-file').addEventListener('click') callback(event)` | 旧版安卓 APP（版本号低于 7）打不开选图界面，拦下点击并提示先更新；其他环境不拦。 |  |
| <a id="u-dce75decde"></a>L121–135 | 回调 | ↳ `async $('.pf-file').addEventListener('change') callback({ target })` | 选好图片后读入并换成裁剪画布，显示缩放滑块；打不开时提示换一张。 |  |
| <a id="u-f3bf3d800e"></a>L136–142 | 回调 | ↳ `$('.pf-clear').addEventListener('click') callback()` | 恢复默认头像：丢掉裁剪结果并记下要清除，保存时才生效。 |  |
| <a id="u-6ce49aa640"></a>L144–161 | 回调 | ↳ `async $('form').addEventListener('submit') callback(event)` | 保存资料：先查昵称字数，再调 `profile` 接口；换了图才传图，点过恢复默认传 `null`。成功关弹窗，失败把原因写在表单里并恢复按钮。 |  |

### `public/_v024/minigames/pass/reveal.js` <a id="f-64eba894c7"></a>

> 开盒演出：撕一次封条后自动播放，单抽亮出一张，连抽一张张翻开，翻完或点跳过后在卡墙摊开全部结果；3D 部分按需加载 `unbox.js`，不可用时用平面版。只做展示。导出 `playReveal`、`preloadReveal`，由 `app.js` 调用。

- 类型 js · 442 行 · 17,237 字节 · blob `acd12ffc22` · 解析：acorn (module) · 索引单元 78
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-badb480a53"></a>L3 | `./box-art.js?v=20261228-63` | `artFonts, raysUrl, wallPackUrls` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-1ab0ee9d5b"></a>L4 | `./motion.js?v=20261228-63` | `coverSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-156e40f803"></a>L5 | `./foley.js?v=20261228-63` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |
| <a id="u-e765482051"></a>L6 | `./pass-traits.js?v=20261228-63` | `TIERS, TIER_COLOR, TIER_NAME, rankOf, tierClass, toneOf` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

**导出**：[`preloadReveal`](#u-d8757ed9a2)、[`playReveal`](#u-22f3b6a6f3)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a20151fd50"></a>L8 | const | `BOX_TIMEOUT` | 3D 开盒最多加载 8 秒，超时改用盒墙。 |  |
| <a id="u-78b3bc7d7e"></a>L10–13 | const | `PACE` 键：`few` `many` | 连抽逐张翻开的节奏，按 2 星到 6 星排列：`speed` 是翻卡时长倍率，`charge` 是翻开前抖多久，`hold` 是亮相后停多久（毫秒）。十张以内用 `few`，更多用 `many`。 |  |
| <a id="u-1a8f2f865c"></a>L15 | 函数 | `loadBox()` | 按需导入 `unbox.js`，它会连带体积较大的 three.js。 | ← [`preloadReveal`](#u-d8757ed9a2) [`build`](#u-7cedb25832) |
| <a id="u-d8757ed9a2"></a>L18–20 | 函数 | `preloadReveal()` | 提前取回 3D 开盒的代码，由 `app.js` 在单抽确认框弹出时调用；失败不提示，正式播放时会再试。 | → [`loadBox`](#u-1a8f2f865c)<br>← [`openDrawConfirm`](#u-0624015be4) |
| <a id="u-8e528e1709"></a>L19 | 回调 | ↳ `loadBox().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-c3c647dc43"></a>L22–24 | 函数 | `buzz(card)` | 4 星以上出现时让手机振动，5 星、6 星振两下且更久。 | → [`rankOf`](#u-51b91523a2)<br>← [`reveal`](#u-091c546b03) [`openAll`](#u-aa970b523e) |
| <a id="u-68afc30a35"></a>L27–81 | 函数 | `createShell(pool, count, esc)` | 搭好全屏外壳并返回各区域的节点，以及更新品质统计、进度文字和切换阶段的方法；绑定声音开关和 Esc（等于点跳过）。跳过和主按钮的行为由 `playBox` 或 `playWall` 设置。 | → [`raysUrl`](#u-5e2d082e7b) [`find`](#u-45eb654c21) [`showSound`](#u-0f734f4734)<br>← [`playReveal`](#u-22f3b6a6f3) |
| <a id="u-45eb654c21"></a>L44 | 函数 | ↳ `find(selector)` | 在外壳内按选择器取节点。 | ← [`createShell`](#u-68afc30a35) [`ui.tally`](#u-b9680b37b1) [`ui.count`](#u-5ebc8c7122) [`ui.phase`](#u-75df314db9) |
| <a id="u-b9680b37b1"></a>L53–55 | 函数 | ↳ `ui.tally(cards)` | 顶上按星级从高到低统计数量，只数传进来的、已经翻开的卡。 | → [`find`](#u-45eb654c21)<br>← [`dealAll`](#u-3ec6290f0b) [`shown`](#u-8572479c4e) [`playWall`](#u-698bdf2a87) [`finish`](#u-51a8ffb687) [`openAll`](#u-aa970b523e) |
| <a id="u-84c998f65a"></a>L54 | 回调 | 　↳ `[...TIERS].reverse().map(fn) callback(tier)` | （内联小回调） |  |
| <a id="u-f23d4c0560"></a>L54 | 回调 | 　　↳ `cards.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5ebc8c7122"></a>L56–58 | 函数 | ↳ `ui.count(text)` | 改写标题旁的小字，如「第 3 / 10 张」。 | → [`find`](#u-45eb654c21)<br>← [`dealAll`](#u-3ec6290f0b) [`playWall`](#u-698bdf2a87) |
| <a id="u-75df314db9"></a>L59–63 | 函数 | ↳ `ui.phase(value, label, tip)` | 切换阶段（写到 `data-phase`），可同时更新主按钮文字和底部提示。 | → [`find`](#u-45eb654c21)<br>← [`playBox`](#u-380dc45078) [`finish`](#u-d6323f242f) [`dealAll`](#u-3ec6290f0b) [`shown`](#u-8572479c4e) [`open`](#u-7ede349384) [`playWall`](#u-698bdf2a87) …+2 |
| <a id="u-0f734f4734"></a>L66–69 | 函数 | ↳ `showSound()` | 按当前静音状态更新声音按钮的文字和 `aria-pressed`。 | ← [`createShell`](#u-68afc30a35) |
| <a id="u-198253f752"></a>L71–74 | 回调 | ↳ `sound.addEventListener('click') callback()` | 切换静音并刷新按钮。 |  |
| <a id="u-6e21a9abef"></a>L75–79 | 回调 | ↳ `root.addEventListener('keydown') callback(event)` | Esc 等同于点「跳过」，并阻止事件传到页面，避免顺带关掉别的层。 |  |
| <a id="u-42984584d9"></a>L83 | 函数 | `captionOf(card, esc)` | 生成一张卡的说明 HTML：品质、名称、新点亮标记、编号与磨损。 | → [`tierClass`](#u-4ea3ec30db)<br>← [`finish`](#u-d6323f242f) [`shown`](#u-8572479c4e) [`show`](#u-191fe33e7d) |
| <a id="u-04aebc52dd"></a>L85 | 注释 | `---------- 撕盒子 ----------` |  |  |
| <a id="u-380dc45078"></a>L91–285 | 函数 | `async playBox(ui, cards)` | 撕盒子的 3D 流程：一张时拆一盒并亮出通行证，多张时拆整盒再由 `dealAll` 一张张翻开。返回 `'done'`（单抽看完）、`'dealt'`（连抽翻完或点了跳过，该摊开卡墙）或 `'none'`（加载失败、超时或画面丢失，改用平面版；已经开始翻卡时改为 `'dealt'`）；结束时释放舞台。 | → [`ui.phase`](#u-75df314db9) [`next`](#u-376cf7adf8) [`build`](#u-7cedb25832) [`prepare`](#u-bbcf85894e)<br>← [`playReveal`](#u-22f3b6a6f3) |
| <a id="u-2206ba561b"></a>L103 | 回调 | ↳ `cards.map(fn) callback()` | （内联小回调） |  |
| <a id="u-38ec23a1e6"></a>L111–114 | 回调 | ↳ `Promise(fn) callback(resolve, reject)` | 建立关闭动画的 Promise，把完成和失败两个出口交给外层使用。 |  |
| <a id="u-7f434c1cfe"></a>L115 | 回调 | ↳ `closed.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-d6323f242f"></a>L122–127 | 函数 | ↳ `finish()` | 进入完成阶段：显示卡片说明，主按钮变成「查看结果」，跳过按钮变成「关闭」。 | → [`ui.phase`](#u-75df314db9) [`captionOf`](#u-42984584d9)<br>← [`open`](#u-7ede349384) [`ui.skip.onclick`](#u-ee879dca17) [`ui.next.onclick`](#u-12412eec54) [`ui.skip.onclick`](#u-8de217e561) |
| <a id="u-091c546b03"></a>L128–132 | 函数 | ↳ `reveal(shown)` | 出卡瞬间：光晕减弱为微光，播放品质音效和振动。 | → [`tierClass`](#u-4ea3ec30db) [`buzz`](#u-c3c647dc43)<br>← [`shown`](#u-8572479c4e) [`open`](#u-7ede349384) [`ui.skip.onclick`](#u-ee879dca17) |
| <a id="u-78ef52e134"></a>L135–147 | 函数 | ↳ `hold(ms)` | 亮相后停留一段时间再继续；`advance` 可以提前结束，手还按在卡上时等松手。 | ← [`dealAll`](#u-3ec6290f0b) |
| <a id="u-42627874d6"></a>L135–147 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-187a75affb"></a>L137–140 | 函数 | 　　↳ `tick()` | 到时间后检查手是否还按着，按着就再等 700ms，否则继续。 | → [`advance`](#u-fff1258f06) |
| <a id="u-fff1258f06"></a>L141–145 | 函数 | 　　↳ `advance()` | 结束当前停留，进入下一张。 | ← [`tick`](#u-187a75affb) [`next`](#u-376cf7adf8) |
| <a id="u-376cf7adf8"></a>L149–156 | 函数 | ↳ `next()` | 看下一张：正在停留就立刻继续，动画正在播就加快播完并缩短停留。 | → [`advance`](#u-fff1258f06)<br>← [`playBox`](#u-380dc45078) [`ui.next.onclick`](#u-8e6b9dd277) |
| <a id="u-bbcf85894e"></a>L158–162 | 函数 | ↳ `prepare(index)` | 提前备好第几张卡的贴图，已经备过或超出范围就跳过。 | ← [`playBox`](#u-380dc45078) [`dealAll`](#u-3ec6290f0b) |
| <a id="u-7e63c202c1"></a>L161 | 回调 | 　↳ `arts[index].catch(fn) callback()` | （内联小回调） |  |
| <a id="u-3ec6290f0b"></a>L164–200 | 函数 | ↳ `async dealAll()` | 连抽的主循环：第一张从盒里升出，其余一张张落下来翻开；翻开前只透出史诗以上的光，不写星级和名字，翻开时才更新统计、名字和进度。每次提前备好后两张；全部翻完以 `'dealt'` 结束。 | → [`ui.tally`](#u-b9680b37b1) [`rankOf`](#u-51b91523a2) [`ui.phase`](#u-75df314db9) [`ui.count`](#u-5ebc8c7122) [`prepare`](#u-bbcf85894e) [`tierClass`](#u-4ea3ec30db) …+1<br>← [`open`](#u-7ede349384) |
| <a id="u-8572479c4e"></a>L179–188 | 函数 | 　↳ `shown()` | 一张卡翻到正面时调用：播放音效，更新品质统计和名字，并点亮它的小卡槽或推进进度条。 | → [`reveal`](#u-091c546b03) [`ui.tally`](#u-b9680b37b1) [`ui.phase`](#u-75df314db9) [`captionOf`](#u-42984584d9) [`tierClass`](#u-4ea3ec30db) |
| <a id="u-7ede349384"></a>L202–217 | 函数 | ↳ `async open()` | 撕开后的自动流程，仅在 `sealed` 阶段生效：`unseal()` 开盖；连抽交给 `dealAll()`；单抽亮品质光晕、`suspense()` 蓄势、`present()` 出卡（翻面时触发 `reveal`），最后 `finish()`。每步检查是否已跳过或舞台已释放。 | → [`ui.phase`](#u-75df314db9) [`dealAll`](#u-3ec6290f0b) [`tierClass`](#u-4ea3ec30db) [`rankOf`](#u-51b91523a2) [`reveal`](#u-091c546b03) [`finish`](#u-d6323f242f)<br>← [`ui.next.onclick`](#u-8e6b9dd277) |
| <a id="u-40a876ee0d"></a>L215 | 回调 | 　↳ `viewer.present(viewer.art) callback()` | （内联小回调） |  |
| <a id="u-51e1037683"></a>L219–223 | 函数 | ↳ `seam({ left, right })` | 舞台在等待撕封条时回调的函数，参数是易撕条左右两端的像素坐标；把它们写进提示 `.rv-hint` 的 `--x`、`--y` 和滑动距离 `--run`（条长的 72%，向左），让提示跟着撕条走。 |  |
| <a id="u-8e6b9dd277"></a>L224–229 | 函数 | ↳ `ui.next.onclick()` | 撕盒子阶段的主按钮：`sealed` 时自动拆开（调 `open`），`done` 时关闭并返回 `'done'`，连抽翻卡时看下一张。 | → [`open`](#u-7ede349384) [`next`](#u-376cf7adf8) |
| <a id="u-dbd7dbb810"></a>L231–233 | 回调 | ↳ `view.addEventListener('pointerdown') callback(event)` | 记下手指按下的位置。 |  |
| <a id="u-78815b23db"></a>L234–237 | 回调 | ↳ `view.addEventListener('pointerup') callback(event)` | 松手时若几乎没移动，就当作点了一下，看下一张。 |  |
| <a id="u-ee879dca17"></a>L238–247 | 函数 | ↳ `ui.skip.onclick()` | 撕盒子阶段的跳过按钮：连抽直接以 `'dealt'` 结束，由卡墙摊开全部结果；单抽在舞台没建好或已完成时关闭，否则置 `skipped`，立刻展示通行证。 | → [`reveal`](#u-091c546b03) [`finish`](#u-d6323f242f) |
| <a id="u-7cedb25832"></a>L250–254 | 函数 | ↳ `async build()` | 并行加载 3D 代码和盒面字体，再用 `createUnbox` 建立舞台，传入撕开（`open`）、撕条位置（`seam`）和画面丢失（`lost`）三个回调。单抽用品质色（棱彩版用自己的颜色）和卡片资料，整盒用暖白光、不带卡片。 | → [`loadBox`](#u-1a8f2f865c) [`artFonts`](#u-d33f14a4ca) [`toneOf`](#u-540abeec03)<br>← [`playBox`](#u-380dc45078) |
| <a id="u-c6c231d28a"></a>L253 | 函数 | 　↳ `lost()` | WebGL 画面丢失时让流程失败，改用盒墙。 |  |
| <a id="u-f10d500d69"></a>L257 | 回调 | ↳ `building.then(fn) callback #0(built)` | （内联小回调） |  |
| <a id="u-d27e0bae3d"></a>L257 | 回调 | ↳ `building.then(fn) callback #1()` | （内联小回调） |  |
| <a id="u-15930c6dda"></a>L258–261 | 回调 | ↳ `Promise(fn) callback(_, reject)` | 加载计时器：到 `BOX_TIMEOUT` 还没好就判定超时，并标记晚到的舞台要释放。 |  |
| <a id="u-e4506ce287"></a>L258–261 | 回调 | 　↳ `setTimeout(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8188a77a44"></a>L270 | 回调 | ↳ `Promise.resolve(viewer.art \|\| arts[0]).then(fn) callback(art)` | （内联小回调） |  |
| <a id="u-527db30378"></a>L270 | 回调 | ↳ `Promise.resolve(viewer.art \|\| arts[0]).then((art) => viewer…(error)` | （内联小回调） |  |
| <a id="u-2dfe778097"></a>L287 | 注释 | `---------- 十连 / 百连 ----------` |  |  |
| <a id="u-698bdf2a87"></a>L293–421 | 函数 | `async playWall(ui, cards, waiting)` | 卡墙流程：生成盒子和品质统计。`waiting` 为假时直接摊开全部结果；为真是没有 3D 时的平面版，等玩家横划或点按钮，再按顺序一盒盒拆。拆的过程中主按钮和跳过都会直接摊开全部；拆完可点卡面放大，关闭后返回并清定时器。 | → [`wallPackUrls`](#u-be31cbeb71) [`ui.tally`](#u-b9680b37b1) [`ui.count`](#u-5ebc8c7122) [`show`](#u-191fe33e7d) [`openAll`](#u-aa970b523e) [`finish`](#u-51a8ffb687) …+2<br>← [`playReveal`](#u-22f3b6a6f3) |
| <a id="u-2c7125fb19"></a>L298 | 回调 | ↳ `wallPackUrls(ui.pool, few ? 400 : 150).forEach(fn) callback(url, index)` | （内联小回调） |  |
| <a id="u-a4f79f6e34"></a>L299–305 | 回调 | ↳ `cards.map(fn) callback(card, index)` | 生成一个盒子的 HTML：光晕、卡面、盒身，盒面按序号在八张贴图里轮换；十连以内用大图并显示名称，更多时用缩略图；新点亮的带「新」标，特殊款式带 ✦。这时还不加品质类，免得提前看出结果。 |  |
| <a id="u-2f28f33ce6"></a>L307–309 | 回调 | ↳ `image.addEventListener('error') callback()` | 卡面图加载失败时换成备用图，只换一次。 |  |
| <a id="u-a0f8c95f91"></a>L317 | 函数 | ↳ `later(job, wait)` | 登记一个定时任务，便于跳过时统一取消。 | ← [`openAll`](#u-aa970b523e) |
| <a id="u-1cb2d6f318"></a>L318–323 | 函数 | ↳ `halt()` | 取消全部定时任务，收起放大的卡片。 | ← [`playWall`](#u-698bdf2a87) [`finish`](#u-51a8ffb687) |
| <a id="u-191fe33e7d"></a>L329–339 | 函数 | ↳ `show(index, ms)` | 把一张卡放大到中间；给了时长就自动收起，否则停留到再点一下。 | → [`tierClass`](#u-4ea3ec30db) [`captionOf`](#u-42984584d9)<br>← [`playWall`](#u-698bdf2a87) [`openAll`](#u-aa970b523e) |
| <a id="u-809e2c237d"></a>L332–334 | 回调 | 　↳ `spot.querySelector('img').addEventListener('error') callback(event)` | 放大图加载失败时换成备用图。 |  |
| <a id="u-44249354b0"></a>L338 | 回调 | 　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-e6db480ca5"></a>L341–347 | 函数 | ↳ `open(index)` | 把一个盒子标记为拆开，这时才加上品质类（棱彩版两个类名）并更新读屏文字；已经拆开的返回 `false`。 | → [`tierClass`](#u-4ea3ec30db)<br>← [`finish`](#u-51a8ffb687) [`openAll`](#u-aa970b523e) |
| <a id="u-51a8ffb687"></a>L349–357 | 函数 | ↳ `finish()` | 结束盒墙动画：取消剩余任务，拆开全部盒子，进入 `done` 阶段并显示总盒数和新点亮数量；主按钮变成「查看结果」，跳过按钮变成「关闭」。 | → [`halt`](#u-1cb2d6f318) [`open`](#u-e6db480ca5) [`ui.tally`](#u-b9680b37b1) [`ui.phase`](#u-75df314db9)<br>← [`playWall`](#u-698bdf2a87) |
| <a id="u-4a968598e4"></a>L351 | 回调 | 　↳ `boxes.forEach(fn) callback(_, index)` | （内联小回调） |  |
| <a id="u-0e74e5e3c6"></a>L353 | 回调 | 　↳ `cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-aa970b523e"></a>L360–377 | 函数 | ↳ `openAll()` | 平面版按顺序一盒盒拆，品质越高停得越久；十盒以内每张都放大亮相，更多时只放大 4 星以上；全部排完后调用 `finish`。 | → [`ui.phase`](#u-75df314db9) [`rankOf`](#u-51b91523a2) [`later`](#u-a0f8c95f91) [`open`](#u-e6db480ca5) [`ui.tally`](#u-b9680b37b1) [`buzz`](#u-c3c647dc43) …+1<br>← [`playWall`](#u-698bdf2a87) [`ui.next.onclick`](#u-12412eec54) |
| <a id="u-327bbc998a"></a>L364–375 | 回调 | 　↳ `cards.forEach(fn) callback(card, index)` | 给一个盒子排上拆开的时间，并把下一盒往后推。 |  |
| <a id="u-f212a3fa77"></a>L367–373 | 回调 | 　　↳ `later(fn) callback()` | 到时间拆开一个盒子，更新品质统计，播放音效和振动，需要时放大亮相。 |  |
| <a id="u-e6fc89ff0d"></a>L379–382 | 回调 | ↳ `grid.addEventListener('click') callback(event)` | 盒墙的点击委托：全部拆开后（`done` 阶段）点某个盒子，用 `show` 把那张卡放大到中间；其他阶段点击不起作用。 |  |
| <a id="u-ba1666dcc9"></a>L385–387 | 回调 | ↳ `grid.addEventListener('pointerdown') callback(event)` | 平面版撕封条手势的起点：记下按下时的横坐标 `from`。 |  |
| <a id="u-35a70d5662"></a>L388–393 | 回调 | ↳ `grid.addEventListener('pointermove') callback(event)` | 平面版撕封条手势：鼠标没按着时先清掉起点，避免在盒墙外松手后移回来误触发；在 `sealed` 阶段从按下处横向划过 60 像素以上，就清掉起点并调用 `openAll()` 开始拆盒。 |  |
| <a id="u-b8fa4b8a11"></a>L394–396 | 回调 | ↳ `grid.addEventListener('pointerup') callback()` | 松开手指时清掉手势起点 `from`，本次划动作废。 |  |
| <a id="u-efc3c517b3"></a>L397 | 回调 | ↳ `spot.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-88c6fe0419"></a>L400–417 | 回调 | ↳ `Promise(fn) callback(resolve)` | 绑定卡墙的主按钮和跳过按钮，直到玩家关闭才完成。`waiting` 为假直接 `finish()`，否则进入 `sealed` 阶段等玩家撕开。主按钮在 `sealed` 时开始拆、`opening` 时直接摊开、`done` 时关闭；跳过按钮在完成前摊开、完成后关闭。 |  |
| <a id="u-12412eec54"></a>L401–406 | 函数 | 　↳ `ui.next.onclick()` | 盒墙主按钮：依阶段全部拆开、跳过动画或关闭。 | → [`openAll`](#u-aa970b523e) [`finish`](#u-d6323f242f) |
| <a id="u-8de217e561"></a>L407–410 | 函数 | 　↳ `ui.skip.onclick()` | 盒墙的跳过按钮：已完成时关闭，否则直接拆完。 | → [`finish`](#u-d6323f242f) |
| <a id="u-22f3b6a6f3"></a>L428–442 | 函数 | `async playReveal(cards, { esc, pool })` | 导出：播放开盒动画，看完或跳过后返回。先用 `playBox` 撕盒子出卡，连抽结束或 3D 不可用时再交给 `playWall`。无卡或开启减少动态效果时直接返回；期间系统栏变深，结束时移除外壳并还原。由 `app.js` 调用。 | → [`createShell`](#u-68afc30a35) [`coverSystemBars`](#u-77334cd7ea) [`playBox`](#u-380dc45078) [`playWall`](#u-698bdf2a87)<br>← [`performDraw`](#u-ef948df574) |

### `public/_v024/minigames/pass/share-card.js` <a id="f-584053fb2b"></a>

> 分享通行证：把当前这张画成图片，再走系统分享、保存或复制文字。只由 `card-viewer.js` 使用。

- 类型 js · 109 行 · 4,939 字节 · blob `34c8f62493` · 解析：acorn (module) · 索引单元 16
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)
- 引用：[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1e861648da"></a>L3 | `./copy.js?v=20261228-63` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |

**导出**：[`openShare`](#u-a90ba77157)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-951bd1f483"></a>L5 | const | `WIDTH` | 分享图的宽度（像素）。 |  |
| <a id="u-20b99c2490"></a>L6 | const | `HEIGHT` | 分享图的高度（像素）。 |  |
| <a id="u-9787a070d5"></a>L7 | const | `NUMERALS` | 分享图上文字用的字体。 |  |
| <a id="u-ce36e91202"></a>L10–47 | 函数 | `paint({ title, tier, color, tints, lines }, picture)` | 画分享图：深色底加品质色光晕，上方是 `picture` 给的卡片画面，下方渐暗后写品质与工艺（有 `tints` 时印成渐变色）、名字（太长会缩小）和一行左右两端的小字，返回画布。 | ← [`openShare`](#u-a90ba77157) |
| <a id="u-4deb1be88f"></a>L32 | 回调 | ↳ `tints.forEach(fn) callback(tint, index)` | （内联小回调） |  |
| <a id="u-a90ba77157"></a>L53–109 | 函数 | `openShare(root, card, text, picture, { toast, onClose })` | 在 `root` 里弹出分享面板，返回关闭函数。先画预览，再按环境决定有哪些按钮：安卓 APP 走外壳的 `shareImage`、`saveImage`，浏览器支持分享文件时有「分享图片」，都能「保存图片」「复制文字」；旧版外壳或画图失败时只留复制。 | → [`paint`](#u-ce36e91202) [`find`](#u-2b76863a37) [`file`](#u-31bb2f9493) [`close`](#u-30abaf7d3c) [`copyText`](#u-7a8eabff69)<br>← [`share`](#u-6954a9ddbd) |
| <a id="u-2b76863a37"></a>L67 | 函数 | ↳ `find(selector)` | 在面板里按选择器找元素。 | ← [`openShare`](#u-a90ba77157) |
| <a id="u-31bb2f9493"></a>L68 | 函数 | ↳ `file()` | 把分享图包成 JPEG 文件，文件名用卡名，去掉不能用的字符。 | ← [`openShare`](#u-a90ba77157) |
| <a id="u-30abaf7d3c"></a>L70–73 | 函数 | ↳ `close()` | 关掉面板并通知调用方。 | ← [`openShare`](#u-a90ba77157) |
| <a id="u-7eb8ecfb97"></a>L75–86 | 回调 | ↳ `async (IIFE)()` | 画出预览并备好图片数据：APP 要 Base64，浏览器要 `Blob`；备好后才显示保存和分享按钮。 |  |
| <a id="u-9c96df63ea"></a>L82 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-c154836a05"></a>L86 | 回调 | ↳ `(async () => { const canvas = paint(card, picture); canvas.…(error)` | （内联小回调） |  |
| <a id="u-adea358d52"></a>L88–106 | 回调 | ↳ `async sheet.addEventListener('click') callback(event)` | 面板的点击处理：点空白处或「关闭」就关；复制文字、分享图片、保存图片各自执行并用 toast 告知结果。用户主动取消系统分享时不提示。 |  |
| <a id="u-317aad3151"></a>L96 | 回调 | 　↳ `navigator.share({ files: [file()], text }).catch(fn) callba…(error)` | （内联小回调） |  |
| <a id="u-843c445411"></a>L102 | 回调 | 　↳ `setTimeout(fn) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/showcase.js` <a id="f-eebb43dc84"></a>

> 展示页入口脚本：按地址参数 `u` 请求 `./api/public_showcase/<u>`，渲染展示卡片，支持复制链接，并调用 `card-viewer.js` 的 `openCardViewer` 打开 3D 检视（渲染后自动弹一次）；无导出。

- 类型 js · 82 行 · 3,733 字节 · blob `198d6caf57` · 解析：acorn (module) · 带 BOM · 索引单元 17
- 被引用：[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-64d30bbed6"></a>L1 | `./card-viewer.js?v=20261228-63` | `openCardViewer, passSeed` | [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) |
| <a id="u-5a1d8e5cd4"></a>L2 | `./pass-traits.js?v=20261228-63` | `FINISHES, TIER_COLOR, TIER_NAME, finishOf, toneOf, wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-7dd24784cd"></a>L3 | `./avatar.js?v=20261228-63` | `avatarHtml` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-c9e828e0e1"></a>L4 | `./copy.js?v=20261228-63` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d07bb733ae"></a>L6 | const | `content` | 展示页主体容器，即 `showcase.html` 里的 `<section id="showcaseContent">`（初始内容是「正在读取展示…」）。`renderError` 和 `load` 通过改写它的 `innerHTML` 渲染错误提示或展示卡，两个按钮也从它内部查询。 |  |
| <a id="u-28c843804e"></a>L8–12 | 函数 | `esc(value)` | HTML 转义函数，与 `card-viewer.js` 的 `esc` 实现完全相同：把值转字符串（`null`/`undefined` 为空串）并转义 `& < > " '`。`renderError` 和 `load` 拼接 `innerHTML` 时对标题、钢印号、磨损、展示号、图片地址等都用它。 | ← [`renderError`](#u-9c4ba0c3a0) [`load`](#u-b5f37e92d0) |
| <a id="u-c8c807e3a6"></a>L9–11 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | `esc` 内 `replace` 的替换回调：把命中的字符 `ch` 查表换成对应的 HTML 实体（`&amp;`、`&lt;`、`&gt;`、`&quot;`、`&#39;`）。 |  |
| <a id="u-168f07deae"></a>L14–16 | 函数 | `pad(value, width = 4)` | 左补零工具：`String(value ?? '').padStart(width, '0')`，默认 4 位。展示页用 4 位显示 `item.serial_number`（`NO. 0042`），用 2 位显示期号 `card.issue \|\| card.number`。 | ← [`load`](#u-b5f37e92d0) |
| <a id="u-9c4ba0c3a0"></a>L18–20 | 函数 | `renderError(title, message)` | 把 `#showcaseContent` 的内容整体替换为错误提示块 `<div class="showcase-error"><strong>标题</strong>说明</div>`，`title` 与 `message` 均经 `esc` 转义。`load` 在缺少参数、网络失败、接口非 2xx、展示为空四种情况下调用。 | → [`esc`](#u-28c843804e)<br>← [`load`](#u-b5f37e92d0) |
| <a id="u-83635c53b2"></a>L22–33 | 函数 | `openShowcase(data)` | 用接口返回的 `data` 打开 3D 检视器：`data.card` 缺失时不做事，否则调用 `openCardViewer({ card, item, context })`，其中 `context` 固定为 `owned: true`、`boxLabel: '公开展示位'`、`note: '来自 <owner.label> 的公开分享'`（无 `owner.label` 时用 `PASS-OWNER`），不传 `onClose`。被「打开 3D 展示」按钮和 `load` 末尾的自动打开定时器调用。 | → [`openCardViewer`](#u-948ae8fe66)<br>← [`load`](#u-b5f37e92d0) |
| <a id="u-b5f37e92d0"></a>L35–80 | 函数 | `async load()` | 展示页主流程：从地址参数 `u` 请求 `./api/public_showcase/<u>`，缺参、网络错误、非 2xx、空展示分别显示错误提示；成功则渲染展示卡（卡面、玩家头像与来源、中文名、品质与款式、磨损、钢印号、期数），点卡面或「查看 3D」打开检视器，「复制链接」复制当前地址，120ms 后自动打开检视器。 | → [`renderError`](#u-9c4ba0c3a0) [`toneOf`](#u-540abeec03) [`finishOf`](#u-32864b3f78) [`passSeed`](#u-5224422c24) [`esc`](#u-28c843804e) [`avatarHtml`](#u-a09ab1c6cc) …+4<br>← [`load()`](#u-75b3040436) |
| <a id="u-ebe85d80dc"></a>L49 | 回调 | ↳ `response.json().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-4aaec4bab1"></a>L73 | 回调 | ↳ `content.querySelector('[data-open]').addEventListener('clic…()` | （内联小回调） |  |
| <a id="u-3c47e0417a"></a>L74 | 回调 | ↳ `content.querySelector('#showcaseOpen3d').addEventListener('…()` | （内联小回调） |  |
| <a id="u-6a76b2b142"></a>L75–78 | 回调 | ↳ `async content.querySelector('#showcaseCopyLink').addEventListener…()` | 「复制链接」按钮的点击回调：用 `copyText` 复制当前页地址，再把按钮文字改成 `已复制链接` 或 `复制失败`，之后不会恢复原文案。 |  |
| <a id="u-f0b81bd652"></a>L79 | 回调 | ↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-75b3040436"></a>L82 | 语句 | `load()` | 模块顶层的启动语句：脚本加载后立即调用一次 `load()`（未 `await`、未挂 `catch`），触发展示数据的拉取与渲染。由于 `showcase.html` 以 `type="module"` 引入，执行时 `#showcaseContent` 已在 DOM 中。 | → [`load`](#u-b5f37e92d0) |

### `public/_v024/minigames/pass/unbox.js` <a id="f-6db4a31dcd"></a>

> 3D 盒子：单盒撕易撕条、自动开盖出卡，整盒撕开后逐张发卡翻面，以及抽卡页的待机盒子（`Showcase`）；舞台基类和通行证模型来自 `pass-model.js`，背景光来自 `pass-glow.js`。导出 `createUnbox`（`reveal.js` 按需导入）和 `createShowcase`（`draw-stage.js` 按需导入）。

- 类型 js · 775 行 · 31,380 字节 · blob `7b4e82e05b` · 解析：acorn (module) · 索引单元 83
- 被引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-04acc3d34e"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-aed283fe12"></a>L4 | `./box-art.js?v=20261228-63` | `CASE, PACK, TEAR, caseFront, caseInside, caseSide, caseTop, coatOf, innerFlap, packFront, packRear, packSide, packTop, toothAt` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-2786cb0f51"></a>L5 | `./pass-model.js?v=20261228-63` | `Stage, add, block, clamp, ease, makePass, passArt, pivot, release, textureOf` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |
| <a id="u-f695d4448a"></a>L6 | `./pass-glow.js?v=20261228-63` | `makeGlow` | [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) |
| <a id="u-6995e47f46"></a>L7 | `./pass-traits.js?v=20261228-63` | `TIERS, TIER_COLOR, toneOf` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-dee954552c"></a>L8 | `./foley.js?v=20261228-63` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |

**导出**：[`createUnbox`](#u-4b23db5451)、[`createShowcase`](#u-d581e9b803)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-917611799e"></a>L10 | 函数 | `settle(value)` | 先快后慢的三次缓出曲线，输入会先限制在 0 到 1；盒子入场升起、待机盒子换期时用。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Unbox.enter`](#u-1b8bd8e97a) [`Unbox.placePass`](#u-34a8b3496a) [`Showcase.setPool`](#u-63081d8fc3) |
| <a id="u-d709a45620"></a>L12–15 | 函数 | `spring(value)` | 带一点回弹的缓动：从 0 升到略超过 1 再落回 1，输入先限制在 0 到 1。盒盖和防尘翼弹开、通行证翻到正面时用。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Unbox.present`](#u-652e22e1a6) [`Unbox.deal`](#u-ba8a089c93) [`Unbox.placeBox`](#u-abe6cb58aa) |
| <a id="u-adb19af6d4"></a>L17 | 函数 | `part(t, from, to)` | 取整段进度 `t` 中 `from` 到 `to` 这一截，换算成 0 到 1 的分段进度，超出部分截断；用来把一段补间拆成先后错开的几个动作。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Unbox.enter`](#u-1b8bd8e97a) [`Unbox.unseal`](#u-b618227a2a) [`Unbox.suspense`](#u-98820c9385) [`Unbox.present`](#u-652e22e1a6) [`Unbox.deal`](#u-ba8a089c93) [`Unbox.draw`](#u-39e264b977) …+2 |
| <a id="u-e2df1959cd"></a>L20–23 | const | `SHAPES` 键：`pack` `case` | 单盒 `pack` 和整盒 `case` 的外形参数：场景单位的宽高深、易撕条前后边位置 `tear`、齿数 `teeth` 和齿深 `reach`（与 `box-art.js` 的刀线一致）、防尘翼长 `flap`、俯身角 `lean`、初始偏转 `yaw`。`makeBox` 读取并存进 `userData`。 |  |
| <a id="u-e3cfbfd63b"></a>L25 | 注释 | `---------- 镭射纸 ----------` |  |  |
| <a id="u-1304df2277"></a>L27–36 | const | `FOIL_VERTEX` | 镭射纸的顶点着色器：把贴图坐标、视图空间里的法线、纸面横向和顶点位置传给 `FOIL_FRAGMENT` 算反光。 |  |
| <a id="u-99333913f7"></a>L39–79 | const | `FOIL_FRAGMENT` | 镭射纸的片元着色器：用三盏写死的灯和视线的半向量，沿纸面分量算出光栅虹彩、高光和细颗粒；画布透明处露出底色为 `base` 的镭射纸，有油墨处只留一点光泽，四边加亮成折痕。 |  |
| <a id="u-9d7b604103"></a>L81–94 | 函数 | `foilMaterial(canvas, base, width, height)` | 用盒面画布建镭射纸着色器材质：`base` 是 `#rrggbb` 底色，`width` / `height` 是这一面的场景尺寸，用来算颗粒和折痕的大小。贴图设为预乘透明度，避免缩小时标签四周出黑边。`makeBox` 的各印刷面都用它。 | → [`textureOf`](#u-4a20680ae4)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-77cb450ab3"></a>L88 | 回调 | ↳ `[1, 3, 5].map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-6b4f7ee3d1"></a>L96 | const | `GLOW_VERTEX` | 发光面的顶点着色器：只传贴图坐标并做常规投影，供 `glowMaterial` 的两种光共用。 |  |
| <a id="u-eb44f9b6cf"></a>L98–122 | 函数 | `glowMaterial(beam)` | 建发光面材质：`beam` 为真是从盒口往上散开、带光束纹理的光柱，否则是铺在盒口、边缘渐隐的一片光。加色混合、双面、不写深度；颜色由 `tint`、强度由 `power`（初始 0）控制，`Unbox` 逐帧改强度。 | ← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-6cd2fd4e07"></a>L124 | 注释 | `---------- 盒子 ----------` |  |  |
| <a id="u-8d0f644db8"></a>L127–148 | 函数 | `slab(width, depth, columns, from, to, rows = 1)` | 生成一片平躺盒顶的几何体：宽 `width`、盒深 `depth`，横向分 `columns` 格、前后分 `rows` 格，后边和前边由函数 `from(x)`、`to(x)`（0 到 1）给出，所以能切成齿形。坐标以盒顶中心为原点，贴图坐标按整张盒顶算，几片可共用一张图。 | ← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-a67b7a8adc"></a>L151–230 | 函数 | `makeBox(kind, pool, slot)` | 照实物搭纸盒并返回组：四面镭射印刷加内衬、盒底、分成后片 / 易撕条 / 前片的盒顶、前片下的内层糊口、两片防尘翼，以及盒口漏光、盒内光和光柱；`kind` 为 `case` 时盒内再铺一张 `caseInside` 图。`pool`、`slot` 决定印刷和底色；可动部件与外形参数存进 `userData`，供 `Unbox`、`curlStrip` 使用。 | → [`coatOf`](#u-d8d126a0b1) [`packSide`](#u-7258fc6c51) [`caseSide`](#u-da8e6d00fb) [`packFront`](#u-b59c662c74) [`caseFront`](#u-93c1a12423) [`packRear`](#u-09ba85b917) …+12<br>← [`Unbox.enter`](#u-1b8bd8e97a) [`swap`](#u-55e85559ad) |
| <a id="u-b31eae825d"></a>L179 | 函数 | ↳ `backLine(x)` | 盒顶后片与易撕条之间的齿形切线：给横向位置 x（0 到 1），返回前后方向的位置（0 到 1），齿尖朝前。 | → [`toothAt`](#u-af2035f520) |
| <a id="u-e95af107c9"></a>L180 | 函数 | ↳ `frontLine(x)` | 易撕条与盒顶前片之间的齿形切线：给横向位置 x（0 到 1），返回前后方向的位置，齿尖朝后，与 `backLine` 相对。 | → [`toothAt`](#u-af2035f520) |
| <a id="u-ac6007b54d"></a>L181–188 | 函数 | ↳ `lid(geometry, z)` | 把一片盒顶几何体挂到盒子顶边、前后位置为 `z` 的转轴上，正面贴盒顶镭射纸，下方叠一层双面纸板，返回转轴；前后两片盒盖绕它翻开。 | → [`pivot`](#u-5260d88a1c) [`add`](#u-df5c3d5fdd)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-36908498dc"></a>L189 | 回调 | ↳ `slab(w) callback()` | （内联小回调） |  |
| <a id="u-8cbee0e21c"></a>L190 | 回调 | ↳ `slab(w) callback()` | （内联小回调） |  |
| <a id="u-6cb8de3068"></a>L192 | 回调 | ↳ `slab(w - 0.03) callback #3()` | （内联小回调） |  |
| <a id="u-c6598c788f"></a>L192 | 回调 | ↳ `slab(w - 0.03) callback #4()` | （内联小回调） |  |
| <a id="u-f9e924f9e4"></a>L198–202 | 回调 | ↳ `[-1, 1].map(fn) callback(sign)` | 建一侧的防尘翼：转轴放在左（-1）或右（1）侧壁顶端，翼片朝盒内平伸，返回转轴；两侧左右对称。 |  |
| <a id="u-eeb4c5bfe7"></a>L233–251 | 函数 | `curlStrip(box, peel, dir)` | 把易撕条从一端卷起来：`peel` 是撕开的比例，`dir` 为 -1 从右往左撕、1 从左往右。按 `userData` 里存的原始顶点重算每个点，撕开的部分绕圆弧翘起再拖成尾巴并带轻微波纹，直接改写几何体顶点和法线。由 `Unbox.placeBox` 在比例变化时调用。 | ← [`Unbox.placeBox`](#u-abe6cb58aa) |
| <a id="u-3ac139173c"></a>L253 | 注释 | `---------- 拆盒 ----------` |  |  |
| <a id="u-906f7f371d"></a>L256 | const | `FLASH` | 翻到正面时背景光闪光的时长（毫秒），按品质从低到高。 |  |
| <a id="u-a1875213f4"></a>L258–662 | 类 | `class Unbox extends Stage` | 拆盒舞台，继承 `Stage`：单盒撕开后出一张通行证，整盒撕开后可以用 `deal` 接着一张张翻。`mode` 依次为 `enter`、`sealed`、`auto`、`pass`。撕够了调 `on.open`，等待时用 `on.seam` 报告撕条位置，画面丢失调 `on.lost`；流程由 `reveal.js` 的 `playBox` 驱动。 | ← [`createUnbox`](#u-4b23db5451) |
| <a id="u-0911cbf4b9"></a>L260–274 | 方法 | ↳ `Unbox.constructor(stage, kind, color, on)` | 调基类建舞台，记下盒子种类 `kind`（`pack` 单盒 / `case` 整盒）、光色 `color` 和回调 `on`，把撕开、开盖、出卡、发光、转角等动画状态清零；模式从 `enter` 开始，默认从右往左撕。 |  |
| <a id="u-0fe6bd4f3c"></a>L277–287 | 方法 | ↳ `Unbox.hang(art)` | 换上一张通行证和它的背景光（颜色按 `toneOf` 查）（有 `warm` 提前搭好的就直接用），光先压暗，翻到正面再亮。 | → [`makePass`](#u-a17fd2ed61) [`makeGlow`](#u-390514de36) [`toneOf`](#u-540abeec03) |
| <a id="u-a0690957bb"></a>L290–293 | 方法 | ↳ `Unbox.blaze()` | 翻到正面时让背景光亮起并开始闪光。 |  |
| <a id="u-225884b43b"></a>L296–300 | 方法 | ↳ `Unbox.rest()` | 动画放完停在正面，转入 `pass` 模式并继续绘制，光效才会一直流动。 |  |
| <a id="u-b594c89c13"></a>L303–308 | 方法 | ↳ `Unbox.warm(art)` | 趁玩家还没撕开，先搭好第一张通行证和一组最复杂的背景光，编译好着色器，出卡时不会卡一下。 | → [`makePass`](#u-a17fd2ed61) [`makeGlow`](#u-390514de36) |
| <a id="u-6ae8778b46"></a>L311–315 | 方法 | ↳ `Unbox.clearOld()` | 释放上一张通行证和它的背景光。 | → [`release`](#u-eaa0846bd2) |
| <a id="u-1b8bd8e97a"></a>L320–334 | 方法 | ↳ `async Unbox.enter(pool)` | 放入纸盒（盒号随机取 1 到 8）并给三处光上色，播放从下方旋转升起、先给正面再俯身露出盒顶的入场动画；播完把模式改为 `sealed` 等玩家撕，中途被跳过则不改。 | → [`makeBox`](#u-a67b7a8adc) [`settle`](#u-917611799e) [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-c704c7d5fa"></a>L326–329 | 回调 | 　↳ `this.animate(1500) callback(t)` | 入场动画的一帧：前半段盒子从下方升到位，后半段逐渐俯身，把盒顶转到眼前。 |  |
| <a id="u-b618227a2a"></a>L337–361 | 方法 | ↳ `async Unbox.unseal()` | 拆封：转回正面，把剩下的易撕条撕完，再播放条子飞走、盒盖和防尘翼弹开、盒内光亮起，沿途配音效。模式改为 `auto` 不再响应手势；撕完时若已被跳过就停止。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-b2a0920b53"></a>L343–346 | 回调 | 　↳ `this.animate(120 + 420 * (1 - from)) callback(t)` | 自动撕完剩余部分的一帧：从松手时的比例推进到 1，并按进度播放撕纸声；剩得越多播得越久。 |  |
| <a id="u-65bcbb8234"></a>L352–360 | 回调 | 　↳ `this.animate(860) callback(t)` | 开盖动画的一帧：易撕条先飞走，稍后响一次弹开声，盒盖打开、光逐渐变亮。 |  |
| <a id="u-98820c9385"></a>L364–372 | 方法 | ↳ `async Unbox.suspense(rank)` | 出卡前的悬念：按品质等级 `rank`（0 到 4）让盒子抖动并加强光，2 级 460 毫秒、3 级 820 毫秒、4 级 1200 毫秒，0 和 1 级不播；不在 `auto` 模式时也直接返回，结束后抖动归零。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-4eb4c5f805"></a>L367–370 | 回调 | 　↳ `this.animate(ms) callback(t)` | 悬念动画的一帧：抖动逐渐加强、临近结束时收住，光强从 1 升到 1.55。 |  |
| <a id="u-652e22e1a6"></a>L375–401 | 方法 | ↳ `async Unbox.present(art, onReveal)` | 出卡：用 `hang` 挂上通行证，让它背面朝外从盒里升出，盒子退场并释放，再凑近翻到正面，翻面途中调一次 `onReveal`，最后 `rest()`。`art` 是 `passArt` 备好的贴图；每段之前都检查模式，被跳过就停止。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) [`release`](#u-eaa0846bd2) [`spring`](#u-d709a45620) |
| <a id="u-dfb77d39cc"></a>L381–385 | 回调 | 　↳ `this.animate(1050) callback(t)` | 升出动画的一帧：盒子从俯身转回直立，通行证抽出、盒子下沉，后半段光渐暗。 |  |
| <a id="u-ceb5a18219"></a>L390–399 | 回调 | 　↳ `this.animate(700) callback(t)` | 翻面动画的一帧：通行证凑近并带回弹地从背面转到正面，进度过 0.42 时亮起背景光、播放翻面声并调用一次 `onReveal`。 |  |
| <a id="u-3c2bbbe4b6"></a>L404–406 | 方法 | ↳ `Unbox.prepare(card)` | 提前备好一张卡的贴图，交给 `present` 或 `deal`；卡背不印名字和编号，翻开前看不出是谁。 | → [`passArt`](#u-d7edbcfde2) |
| <a id="u-ba8a089c93"></a>L412–443 | 方法 | ↳ `async Unbox.deal(art, { speed, charge }, onReveal)` | 连抽的下一张：上一张往下收走，新的背面朝外落下来，抖 `charge` 毫秒再翻开。`speed` 是时长倍率，翻面途中调一次 `onReveal`，最后 `rest()`。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) [`spring`](#u-d709a45620) |
| <a id="u-48b53788ce"></a>L421–423 | 回调 | 　↳ `this.animate(320 * speed) callback(t)` | 落下动画的一帧，新旧两张的位置都由 `drop` 决定。 |  |
| <a id="u-8af63f2f35"></a>L426–428 | 回调 | 　↳ `this.animate(charge) callback(t)` | 翻开前的抖动，越来越强，最后一小段停住。 |  |
| <a id="u-48ea6e7e21"></a>L433–441 | 回调 | 　↳ `this.animate(460 * speed) callback(t)` | 翻面动画的一帧：带回弹地转到正面，进度过 0.24 时亮起背景光、播放翻面声并调用一次 `onReveal`。 |  |
| <a id="u-b311ebb765"></a>L446–451 | 方法 | ↳ `Unbox.hasten()` | 把正在播的这一段动画剩下的时间缩到约三分之一。 |  |
| <a id="u-acb34f8d9c"></a>L454–468 | 方法 | ↳ `Unbox.show(art)` | 跳过时用：停掉当前动画、移除盒子，直接展示正面朝前的通行证（没有就用 `art` 现建）并亮起背景光，再用 360 毫秒凑近到位，模式改为 `pass`。 | → [`release`](#u-eaa0846bd2) [`ease`](#u-74ce89c60e) |
| <a id="u-06a24b6d77"></a>L465–467 | 回调 | 　↳ `this.animate(360) callback(t)` | 跳过后凑近通行证的一帧：从当前的靠近程度缓动到 1。 |  |
| <a id="u-c19dc67dde"></a>L473–485 | 方法 | ↳ `Unbox.seam()` | 把易撕条左右两端投影成舞台里的像素坐标，返回 `{ left, right, reach }`，其中 `left`、`right` 各为 `{ x, y }`，`reach` 是上下可触发的距离（至少 46 像素）。`near` 用它判定手势，`draw` 等待时把它交给 `on.seam` 摆提示。 | → [`at`](#u-18a27ede1a) |
| <a id="u-18a27ede1a"></a>L479–482 | 函数 | 　↳ `at(x, depth)` | 把盒顶上一点（横向 -1 到 1、前后位置 `depth`）经盒子变换和镜头投影，换成舞台内的像素坐标 `{ x, y }`。 | ← [`Unbox.seam`](#u-c19dc67dde) |
| <a id="u-798710ba2e"></a>L488–498 | 方法 | ↳ `Unbox.near(event)` | 判断指针是否落在易撕条附近，左右可越界 60 像素，上下按 `seam` 的 `reach` 放宽；命中返回撕条的像素宽度 `{ width }`，否则或不在 `sealed` 模式时返回 `null`。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-0093d36ffe"></a>L500–508 | 方法 | ↳ `Unbox.down(event)` | 按下时决定手势：落在易撕条附近是撕（`tear`），其余是转动（`rotate`），记下起点并捕获指针，顺便解锁音效。补间播放中、入场和自动阶段、已有指针、非主指针或非左键都不响应。 |  |
| <a id="u-5bd4f59d0c"></a>L510–538 | 方法 | ↳ `Unbox.move(event)` | 处理拖动，移动超过 5 像素才算。撕：按横向距离增加撕开比例，只增不减，未撕开时由划动方向决定从哪头撕，到 0.97 就调 `on.open`；转动：改目标转角和俯仰，未拆封时左右限制在 0.7 弧度。没按下时只切换鼠标光标。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-70acc553be"></a>L540–558 | 方法 | ↳ `Unbox.up(event)` | 松手时结算：撕到 0.42 以上就调 `on.open` 自动拆完，不够则盒子转回正面、已撕部分保留；未拆封时的转动也回正；看通行证时吸附到最近一面，单抽轻点则翻面，连抽的轻点由 `reveal.js` 处理。 |  |
| <a id="u-8d21200915"></a>L560–564 | 方法 | ↳ `Unbox.flip()` | 把目标角度转到另一面并播放翻面声。 |  |
| <a id="u-39e264b977"></a>L568–596 | 方法 | ↳ `Unbox.draw(now, damping)` | 每帧让转角和俯仰趋近目标，等待撕条时让拉舌隔一会儿翘一下，摆好盒子和通行证、按阶段算镜头距离并回报撕条位置，更新卡面和背景光的时间。返回是否继续画：等待中、转动未停，或亮出的是稀有以上（有流动的光）。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) [`clamp`](#u-a9075cb7f2) |
| <a id="u-abe6cb58aa"></a>L598–624 | 方法 | ↳ `Unbox.placeBox(now)` | 按当前动画状态摆放盒子：整体位置、转角和抖动，易撕条的卷起与飞走，前后盒盖和防尘翼的开合，以及漏光、盒内光、光柱的强度；强度接近 0 的光会隐藏。 | → [`curlStrip`](#u-eeb4c5bfe7) [`spring`](#u-d709a45620) [`part`](#u-adb19af6d4) |
| <a id="u-34a8b3496a"></a>L627–652 | 方法 | ↳ `Unbox.placePass(now)` | 按当前动画状态摆放通行证：还有盒子时先跟着盒子走，抽出的后半程逐渐摆正，随 `close` 放大凑近，最后叠加翻面角度 `turn`；挂带在抽出时跟着升起并轻微摆动。连抽时新的一张按 `drop` 从上方落下，上一张缩小往下退场、光一起暗下去。 | → [`settle`](#u-917611799e) [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-55cfd4c735"></a>L654–661 | 方法 | ↳ `Unbox.dispose()` | 释放整个舞台：先释放上一张、背景光和 `warm` 提前搭好的东西，再走 `Stage.dispose`。重复调用无效果。 | → [`release`](#u-eaa0846bd2) |
| <a id="u-4b23db5451"></a>L665–670 | 函数 | `async createUnbox(stage, kind, color, on, card)` | 导出：建拆盒舞台并返回 `Unbox`。给了 `card`（单盒）时先用 `passArt` 备好两面贴图存进 `viewer.art`；`stage` 需已在页面上，不支持 WebGL2 时抛错。由 `reveal.js` 的 `playBox` 调用。 | → [`passArt`](#u-d7edbcfde2) [`Unbox`](#u-a1875213f4) |
| <a id="u-2f7322f037"></a>L672 | 注释 | `---------- 抽卡页的待机盒子 ----------` |  |  |
| <a id="u-a11e279e30"></a>L674 | const | `IDLE_FRAME` | 待机盒子的最短帧间隔（毫秒），约合每秒 30 帧；`Showcase.render` 用它限帧省电。 |  |
| <a id="u-748b8c3fdd"></a>L676–772 | 类 | `class Showcase extends Stage` | 抽卡页的待机盒子，继承 `Stage`：单盒慢慢左右摆，可拖着转，换期时转一圈换新盒，可暂停。由 `createShowcase` 创建，`draw-stage.js` 使用。 | ← [`createShowcase`](#u-d581e9b803) |
| <a id="u-ea22718763"></a>L677–685 | 方法 | ↳ `Showcase.constructor(stage, lost)` | 调基类建舞台，并把转角、换期旋转、俯仰、升起和限帧时间等状态清零；盒子要等 `setPool` 才放进来。 |  |
| <a id="u-63081d8fc3"></a>L688–715 | 方法 | ↳ `async Showcase.setPool(pool)` | 换成 `pool` 这一期的单盒：首次显示时盒子从下方旋转升起，之后转一圈并在途中换上新盒，暂停时直接换。用 `ticket` 标记最近一次调用，过期的调用不会再换盒；动画被打断也会补换。 | → [`swap`](#u-55e85559ad) [`settle`](#u-917611799e) [`ease`](#u-74ce89c60e) |
| <a id="u-55e85559ad"></a>L690–695 | 函数 | 　↳ `swap()` | 释放旧盒子并放入这一期的新盒子（盒号固定为 1）；调用已过期或舞台已销毁时不做。 | → [`release`](#u-eaa0846bd2) [`makeBox`](#u-a67b7a8adc)<br>← [`Showcase.setPool`](#u-63081d8fc3) |
| <a id="u-4a687a1ac5"></a>L698–701 | 回调 | 　↳ `this.animate(this.paused ? 0 : 620) callback(t)` | 首次显示的一帧：盒子从下方升起并转到位；暂停时时长为 0。 |  |
| <a id="u-775b1751fe"></a>L705–711 | 回调 | 　↳ `this.animate(560) callback(t)` | 换期动画的一帧：盒子转满一圈，进度过 0.42 时换上新盒，只换一次。 |  |
| <a id="u-03109e0303"></a>L717–729 | 方法 | ↳ `Showcase.pause(value)` | 暂停或恢复待机盒子：暂停时取消动画帧、中止补间并复位换期旋转和升起，恢复时重新请求绘制；状态没变则不处理。`draw-stage.js` 在离开或回到抽卡页时调用。 |  |
| <a id="u-70e09042c8"></a>L731–735 | 方法 | ↳ `Showcase.down(event)` | 按下时记录起点、当时的转角和是否触屏，并捕获指针；已有指针、非主指针或非左键不响应。 |  |
| <a id="u-2b53da8075"></a>L737–743 | 方法 | ↳ `Showcase.move(event)` | 拖动时按横向距离转动盒子；鼠标还能上下拖改俯仰，触屏不改。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-60e3b08775"></a>L745–750 | 方法 | ↳ `Showcase.up(event)` | 松手时让俯仰回零，并把目标转角设为离当前最近的正面或背面，由 `draw` 平滑转过去。 |  |
| <a id="u-e83e75489a"></a>L753–761 | 方法 | ↳ `Showcase.render(now)` | 覆盖基类的绘制入口：没有补间也没在拖动时限制在约 30 帧，间隔不够就跳过这一帧，否则交给 `Stage.render`。 |  |
| <a id="u-4dd48e1657"></a>L763–771 | 方法 | ↳ `Showcase.draw(now, damping)` | 每帧给盒子叠加缓慢的左右摆动、点头和上下浮动，再加上拖动转角、换期旋转和升起偏移，并调好镜头距离；还没有盒子时返回假停止绘制，否则一直返回真。 |  |
| <a id="u-d581e9b803"></a>L775 | 函数 | `createShowcase(stage, lost)` | 创建抽卡页的待机盒子并返回 `Showcase` 实例，`draw-stage.js` 用它的 `setPool`、`pause`、`dispose`；画面丢失时调 `lost()`，不支持 WebGL2 时抛错。 | → [`Showcase`](#u-748b8c3fdd) |

### `public/_v024/minigames/pass/update.js` <a id="f-3998f3fd8c"></a>

> 在线更新脚本（ES module），由 `app.js` 导入 `createUpdater`。负责安卓安装包的下载入口与新版提示、旧页面的刷新提示，以及和安卓外壳（`window.ArkApp`、`window.arkUpdate`）的配合。真正的下载安装由外壳的 `Updater` 完成。

- 类型 js · 155 行 · 6,094 字节 · blob `fc3461dfca` · 解析：acorn (module) · 索引单元 22
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)

**导出**：[`createUpdater`](#u-63f95a6d4d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-21b312f4e0"></a>L2 | const | `CHECK_GAP` | 两次自动检查的最短间隔，5 分钟。 |  |
| <a id="u-1219cfa614"></a>L3 | const | `LATER_MS` | 点「稍后」后不再弹出的时长，24 小时。 |  |
| <a id="u-cc8311e4c8"></a>L4 | const | `LATER_KEY` | `localStorage` 里记录「稍后」的键名，值是内容标识和时间。 |  |
| <a id="u-475ef38e11"></a>L6–13 | const | `FAILURES` 键：`network` `blocked` `cancelled` `storage` `conflict` `install` | APP 回报的失败原因对应的提示文字：网络、未授权、取消、空间不足、签名冲突、安装失败。 |  |
| <a id="u-4fcb35e800"></a>L16–23 | 函数 | `snoozed(id)` | 判断某个更新在 24 小时内是否点过「稍后」。 | ← [`check`](#u-9b092b0115) |
| <a id="u-bf6513cd69"></a>L25–27 | 函数 | `snooze(id)` | 记下某个更新点了「稍后」以及时间。 | ← [`prompt`](#u-a60279e048) |
| <a id="u-63f95a6d4d"></a>L29–155 | 函数 | `createUpdater({ esc, showToast, openModal, closeModal, canPrompt })` | 创建更新控制器：控制登录页和「我的」页的下载入口，检查安装包和页面是否有新版并弹提示，处理 APP 回传的安装结果。返回 `check` 和 `open`。没有版本接口的 1.0.0 外壳按版本 1 处理。 | → [`check`](#u-9b092b0115)<br>← [`boot`](#u-f4d63666b2) |
| <a id="u-2782a398cf"></a>L39 | 函数 | ↳ `outdated()` | 在 APP 里且服务器版本号更高时返回真。 | ← [`render`](#u-6da89ee05d) [`check`](#u-9b092b0115) [`open`](#u-f18125e10f) |
| <a id="u-6da89ee05d"></a>L41–48 | 函数 | ↳ `render()` | 按发布情况显示下载入口：没发布或苹果设备时隐藏；在 APP 里隐藏登录页链接，「我的」页改为「检查更新」并标出新版本。 | → [`outdated`](#u-2782a398cf)<br>← [`loadRelease`](#u-65b914411e) |
| <a id="u-65b914411e"></a>L50–55 | 函数 | ↳ `async loadRelease()` | 请求 `./api/app_release` 并刷新下载入口。 | → [`render`](#u-6da89ee05d)<br>← [`check`](#u-9b092b0115) [`open`](#u-f18125e10f) |
| <a id="u-ff9833e4b0"></a>L58–64 | 函数 | ↳ `async pageOutdated()` | 重新取一次首页，看它引用的 `app.js` 地址是否和当前页面不同，不同说明页面已经旧了。 | ← [`check`](#u-9b092b0115) [`open`](#u-f18125e10f) |
| <a id="u-a60279e048"></a>L66–78 | 函数 | ↳ `prompt({ id, title, body, action, onConfirm })` | 通用的更新弹窗：「稍后」记下时间并关闭，另一个按钮执行 `onConfirm`。 | → [`snooze`](#u-bf6513cd69) [`onConfirm`](#u-905d8804bf)<br>← [`promptApp`](#u-513bc68e25) [`promptPage`](#u-8c098b2127) |
| <a id="u-29f77f29fc"></a>L73–76 | 回调 | 　↳ `root.querySelector('[data-update="later"]').addEventListene…()` | 点「稍后」：记下时间并关闭弹窗。 |  |
| <a id="u-e228301b26"></a>L77 | 回调 | 　↳ `root.querySelector('[data-update="now"]').addEventListener(…(event)` | （内联小回调） |  |
| <a id="u-513bc68e25"></a>L80–97 | 函数 | ↳ `promptApp()` | 提示 APP 有新版，显示更新说明和大小；外壳不支持在线更新时，改为提示用浏览器重新下载。 | → [`prompt`](#u-a60279e048)<br>← [`check`](#u-9b092b0115) [`open`](#u-f18125e10f) |
| <a id="u-905d8804bf"></a>L91–95 | 函数 | 　↳ `onConfirm(button)` | 点「立即更新」：禁用按钮并调用外壳的 `update()` 开始下载。 | ← [`prompt`](#u-a60279e048) |
| <a id="u-8c098b2127"></a>L99–107 | 函数 | ↳ `promptPage()` | 提示页面有新版，确认后刷新。 | → [`prompt`](#u-a60279e048)<br>← [`check`](#u-9b092b0115) [`open`](#u-f18125e10f) |
| <a id="u-2110a994bc"></a>L105 | 函数 | 　↳ `onConfirm()` | 点「刷新」：重新加载页面。 |  |
| <a id="u-9b092b0115"></a>L110–122 | 函数 | ↳ `async check()` | 自动检查：先查安装包，再查页面，每次最多弹一个提示。有别的弹窗开着或请求失败时不打扰，下次回到前台再试。 | → [`loadRelease`](#u-65b914411e) [`pageOutdated`](#u-ff9833e4b0) [`outdated`](#u-2782a398cf) [`snoozed`](#u-4fcb35e800) [`promptApp`](#u-513bc68e25) [`promptPage`](#u-8c098b2127)<br>← [`createUpdater`](#u-63f95a6d4d) |
| <a id="u-48d4d24492"></a>L125–131 | 函数 | ↳ `window.arkUpdate(status)` | APP 回传更新结果的入口：失败时提示原因并把按钮改成「重新下载」，系统安装界面打开后按钮显示「等待安装」。 |  |
| <a id="u-b6d52697ff"></a>L133–135 | 回调 | ↳ `document.addEventListener('visibilitychange') callback()` | 页面回到前台时触发一次自动检查。 |  |
| <a id="u-f18125e10f"></a>L140–153 | 函数 | ↳ `async open()` | 「我的」页那一行的点击处理：浏览器里直接下载安装包；APP 里先查安装包有没有新版，没有再查页面是不是旧的，都是最新才提示「已经是最新版本」。 | → [`loadRelease`](#u-65b914411e) [`outdated`](#u-2782a398cf) [`promptApp`](#u-513bc68e25) [`pageOutdated`](#u-ff9833e4b0) [`promptPage`](#u-8c098b2127) |

