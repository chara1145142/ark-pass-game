# 前端脚本

`public/_v024/minigames/pass/` 下的 JavaScript。表格说明：「位置」是源文件中的行范围；名称前的 `↳` 表示嵌套在上一级条目内部；「调用 → / 被调用 ←」按名字解析，仅供导航。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](#f-c21d574608) | 2,419 | 297 | 抽卡小游戏前端主脚本（public/_v024/minigames/pass/app.js）：ES module 主入口，统筹会话与游客入场、首页/抽卡/股市/攻略/我的/仓库/… |
| [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) | 25 | 4 | 头像组件：有上传就用图片，否则显示一个字。导出 `avatarElement` 和 `avatarHtml`，被 `app.js`、`profile-edit.js`、`farm… |
| [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) | 790 | 90 | 盒子、挂带、布标和通行证两面的印刷面，全部用 canvas 现画（通行证正面用卡面图）。导出盒子尺寸 `PACK`/`CASE`/`TEAR`、盒色 `coatOf`、各盒面与盒… |
| [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) | 262 | 44 | 通行证检视器共用模块（card-viewer.js）：供仓库、图鉴、抽卡结果与公开展示页共用的 3D/平面检视入口，导出 openCardViewer、closeCardView… |
| [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) | 28 | 1 | 复制文字的公用函数 `copyText`，http 网页和安卓外壳里没有剪贴板接口时用老办法。`app.js`、`farm.js`、`share-card.js`、`showca… |
| [`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558) | 56 | 5 | 抽卡页待机盒子控制模块（draw-stage.js）：导出 createDrawStage 控制器——先用 box-art.js 生成的平面盒面垫图，按需加载 unbox.js … |
| [`public/_v024/minigames/pass/farm-art.js`](#f-c5d71731a4) | 67 | 20 | 农庄画面素材模块：导出图标路径 `artUrl`/`art`、内联图标 `icon`、秧苗 `SPROUTS`、远景 `SCENE`、牧场场景 `yard` 和鱼塘场景 `poo… |
| [`public/_v024/minigames/pass/farm.js`](#f-0a49d755a6) | 686 | 124 | 旧整合版农庄页前端模块（public/_v024/minigames/pass/farm.js）：导出 createFarmView 的旧版内嵌农庄标签页实现（田地/牧场/鱼塘/… |
| [`public/_v024/minigames/pass/farm/js/app.js`](#f-265954f7fd) | 789 | 98 | 独立农庄页前端装配主脚本（farm/js/app.js）：客户端状态协调核心——管理当前视图/hash 路由、弹窗与品种选择 UI 状态、带设备 Cookie 标识的后端接口请求… |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](#f-940375dd4f) | 102 | 10 | 农庄素材图片映射层（farm/js/art-assets.js）：把货品原料、菜品和动物/游鱼的真实 PNG 素材文件映射为界面图标 HTML（路径按脚本位置解析到 assets… |
| [`public/_v024/minigames/pass/farm/js/art-creatures.js`](#f-d89bc04ea5) | 35 | 4 | 字形占位生灵图标模块（farm/js/art-creatures.js）：定义鸡/牛/羊/蜂与鲤/鲈/锦鲤的字形与主题色映射，提供基于文字印章的动物与鱼类徽标 HTML 生成函数… |
| [`public/_v024/minigames/pass/farm/js/art-hero.js`](#f-e5b5065e44) | 171 | 3 | 总览四时农庄矢量插画模块（farm/js/art-hero.js）：内置一幅 820×360 的夜间农庄全景内联 SVG 字符串（含渐变夜空月光、层叠远山、田地、牧场、鱼塘水面与… |
| [`public/_v024/minigames/pass/farm/js/art-icons.js`](#f-1b5b007c90) | 54 | 4 | 农庄内联矢量图标库模块（farm/js/art-icons.js）：定义 24×24 线性 SVG 图标路径字典 ICONS（覆盖导航、各玩法、关闭/箭头、锁、加减、浇水/除虫/… |
| [`public/_v024/minigames/pass/farm/js/art-inn.js`](#f-a4d88b093b) | 176 | 3 | 客栈出餐口背景矢量模块（farm/js/art-inn.js）：内置一幅 900×500 的夜间客栈出餐口背景 SVG 字符串 SCENE（含窗景夜空渐变、远山、木质窗框与暖色柜… |
| [`public/_v024/minigames/pass/farm/js/data.js`](#f-3e5e698b92) | 1,288 | 6 | 浏览器端农庄数值数据脚本（farm/js/data.js）：由 tools/sync-farm.mjs 根据 data/farm-catalog.json 自动生成的数据模块——… |
| [`public/_v024/minigames/pass/farm/js/engine-farm.js`](#f-1f5f7807f9) | 374 | 30 | 前端侧农场种植与加工规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-farm.js 原样同步）：在浏览器 window.Y… |
| [`public/_v024/minigames/pass/farm/js/engine-inn.js`](#f-81ee7900c4) | 246 | 12 | 前端侧客栈经营与游商规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-inn.js 原样同步）：在浏览器端提供上菜、庄务领奖… |
| [`public/_v024/minigames/pass/farm/js/engine-pond.js`](#f-8c94478873) | 156 | 18 | 前端侧鱼塘与养殖照料规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-pond.js 原样同步）：在浏览器端提供投苗、撒食、… |
| [`public/_v024/minigames/pass/farm/js/engine-ranch.js`](#f-ebb9d9d8fd) | 139 | 14 | 前端侧牧场养殖规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-ranch.js 原样同步）：在浏览器端提供喂玉米、收取畜产… |
| [`public/_v024/minigames/pass/farm/js/engine-state.js`](#f-ecb0ed234b) | 807 | 80 | 前端侧农庄公共基础引擎副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-state.js 原样同步）：在浏览器端提供日期/随机种… |
| [`public/_v024/minigames/pass/farm/js/ui-farm.js`](#f-bdf962131f) | 169 | 11 | 农场页 HTML 视图模块（farm/js/ui-farm.js）：在 window.YYZ_UI 上挂载农场子页面渲染函数 U.farm——生成种子行囊选择栏、3×2 田垄各状… |
| [`public/_v024/minigames/pass/farm/js/ui-friends.js`](#f-3c971efc14) | 195 | 17 | 好友与收件箱 HTML 视图模块（farm/js/ui-friends.js）：在共享 UI 对象上提供好友列表/收发申请分组面板、好友农庄探访视图（含偷菜按钮与来客祈福提示）以… |
| [`public/_v024/minigames/pass/farm/js/ui-inn.js`](#f-a36b20c172) | 252 | 27 | 客栈页 HTML 视图模块（farm/js/ui-inn.js）：实现客栈主界面 HTML 渲染（左侧三栏顾客座位舞台、口味偏好与选菜上菜按钮组、老饕标签、右侧今日菜单内滚面板、… |
| [`public/_v024/minigames/pass/farm/js/ui-modals.js`](#f-e86196e316) | 174 | 17 | 仓库与手册弹窗视图模块（farm/js/ui-modals.js）：在共享 UI 对象上挂载右侧仓库抽屉渲染 U.warehouse（分类筛选、品质/变异标签、加工面板、游商报价… |
| [`public/_v024/minigames/pass/farm/js/ui-overview.js`](#f-f1fca7abfe) | 252 | 21 | 总览页 HTML 视图模块（farm/js/ui-overview.js）：生成独立农庄总览页 HTML——组合各业务等级标题头、四时农庄图与四个业务图钉、天气季节加成卡、今日庄… |
| [`public/_v024/minigames/pass/farm/js/ui-pond.js`](#f-6d5e1e36c6) | 157 | 13 | 旧鱼塘页 HTML 视图模块（farm/js/ui-pond.js）：提供独立鱼塘页的 HTML 渲染函数 U.pond（三口塘卡片、撒食/增氧/起网按钮、鱼苗品种选择行与右侧塘… |
| [`public/_v024/minigames/pass/farm/js/ui-process.js`](#f-e39a12c103) | 142 | 11 | 加工台独立页 HTML 视图模块（farm/js/ui-process.js）：实现加工台页面 HTML 渲染——显示当前生产中主工单卡与进度、后续排队队列（带高级优先标签和品质… |
| [`public/_v024/minigames/pass/farm/js/ui-ranch.js`](#f-c6698cbf1d) | 307 | 24 | 养殖/牧场 HTML 视图模块（farm/js/ui-ranch.js）：包含旧版独立牧场页渲染 U.ranch 以及当前合并养殖页主函数 U.livestock（把畜栏与鱼塘统… |
| [`public/_v024/minigames/pass/farm/js/ui-shared.js`](#f-3de28b8e31) | 67 | 11 | 农庄页面共享 UI 工具模块（farm/js/ui-shared.js）：初始化 window.YYZ_UI 命名空间并提供各子视图公用的辅助函数——HTML 转义 esc、分秒… |
| [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) | 257 | 28 | 开盒音效（ES module）：用 WebAudio 现场合成全部声音，没有音频文件，导出 `foley`。包括拿起、撕条、弹开、滑出、翻面等动作音和五档星级的揭晓音。静音设置存… |
| [`public/_v024/minigames/pass/home.js`](#f-bb7b01695a) | 177 | 35 | 首页卡片脚本（ES module），由 `app.js` 导入 `createHomeView` 并注入接口与跳转能力。负责黄历、签到与低保、图鉴进度、行情摘要（每 15 秒刷新… |
| [`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d) | 700 | 84 | 看盘图表模块（ES module），由 `market.js` 导入 `createChart` 和几个格式化函数。用一张 canvas 画分时或 K 线主图、均线或布林带、成交… |
| [`public/_v024/minigames/pass/market.js`](#f-010ff28e7d) | 914 | 162 | 模拟股市前端页面模块（market.js）：导出 createMarketView 实现股市界面（每 2 秒轮询快照、行情列表筛选排序、个股 K 线周期与均线/MACD 等副图切… |
| [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) | 82 | 16 | 页面切换过渡 `glide`、导航滑块 `createTabGlide`，以及系统栏颜色 `setSystemBars`、`coverSystemBars`。 |
| [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) | 155 | 10 | 通行证背景光晕着色器与工厂模块（pass-glow.js）：定义背景柔光片元着色器 AURA_FRAGMENT（按款式模板生成星轨/镜湖等光效以及隐藏/棱彩主题光、开盒闪光），并… |
| [`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c) | 193 | 24 | 通行证 3D 检视舞台模块（pass-inspect.js）：基于共享模型模块中的 Stage 基类实现 Inspect 类（挂载立体通行证模型与背景光晕，处理拖动旋转、点击翻面… |
| [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) | 666 | 42 | 通行证立体模型与 3D 舞台基础模块（pass-model.js）：three.js 实现的立体通行证网格、正反印刷自定义着色器（含深度图分层错开、光栅翻图、棱彩流光与磨损质感）… |
| [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) | 179 | 38 | 品质与款式纯数据工具模块（pass-traits.js）：不依赖 three.js 的纯函数与常量库——五档品质类名与颜色、官方星级转换（officialStars/starsT… |
| [`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91) | 162 | 23 | 编辑资料弹窗模块（profile-edit.js）：导出 openProfileEditor——在「我的」页弹出修改昵称与头像对话框，头像图片完全在浏览器本地用 canvas 裁… |
| [`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7) | 443 | 78 | 开盒演出主控模块（reveal.js）：导出 playReveal 与 preloadReveal——管理全屏开盒外壳与品质统计，单抽拆一盒出卡、连抽撕整盒后按品质节奏逐张翻开，… |
| [`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b) | 109 | 16 | 分享卡片绘制与分发模块（share-card.js）：导出 openShare——把当前展示的通行证通过 3D 舞台快照合成一张带品质色光晕背景、标题和星级/钢印/磨损文字的分享… |
| [`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84) | 118 | 17 | 公开展示页脚本（showcase.js）：读取地址栏查询参数 u 中的玩家编号，请求公开分享接口获取数据并渲染卡面与玩家归属/星级款式/磨损钢印信息；支持复制分享链接、回退复制方… |
| [`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd) | 776 | 83 | 3D 盒子开盒与待机模型模块（unbox.js）：基于 three.js 与 box-art 纹理构建单包与整箱 3D 盒子（撕条交互、盒盖回弹开启、单抽出卡与整箱逐张发牌翻面）… |
| [`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c) | 155 | 22 | 在线更新脚本（ES module），由 `app.js` 导入 `createUpdater`。负责安卓安装包的下载入口与新版提示、旧页面的刷新提示，以及和安卓外壳（`windo… |

## 逐文件索引

### `public/_v024/minigames/pass/app.js` <a id="f-c21d574608"></a>

> 抽卡小游戏前端主脚本（public/_v024/minigames/pass/app.js）：ES module 主入口，统筹会话与游客入场、首页/抽卡/股市/攻略/我的/仓库/图鉴视图切换与渲染，支持官方星级显示、隐藏款材质图替换（materialCardFor）与猩红/殿堂图鉴徽标、隐藏解锁历史、自动售卖规则弹窗和概率表，通过 api 模块与后端接口同步状态。

- 类型 js · 2,419 行 · 96,993 字节 · blob `427da59791` · 解析：acorn (module) · 索引单元 297
- 被引用：[`public/_v024/minigames/pass/home.js`](#f-bb7b01695a)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c)、[`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802)
- 引用：[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/farm.js`](#f-0a49d755a6)、[`public/_v024/minigames/pass/home.js`](#f-bb7b01695a)、[`public/_v024/minigames/pass/market.js`](#f-010ff28e7d)、[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)、[`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-11419d6141"></a>L1 | `./card-viewer.js?v=20261229-55` | `closeCardViewer, isCardViewerOpen, openCardViewer, passSeed` | [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) |
| <a id="u-076e09533f"></a>L2 | `./market.js?v=20261229-55` | `createMarketView` | [`public/_v024/minigames/pass/market.js`](#f-010ff28e7d) |
| <a id="u-1918d46277"></a>L3 | `./farm.js?v=20261229-55` | `createFarmView` | [`public/_v024/minigames/pass/farm.js`](#f-0a49d755a6) |
| <a id="u-998fae7bac"></a>L4 | `./home.js?v=20261229-55` | `createHomeView` | [`public/_v024/minigames/pass/home.js`](#f-bb7b01695a) |
| <a id="u-a5d761bcc2"></a>L5 | `./box-art.js?v=20261229-55` | `coatOf` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-8bde1ea8b5"></a>L6 | `./draw-stage.js?v=20261229-55` | `createDrawStage` | [`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558) |
| <a id="u-1e573e67e6"></a>L7 | `./reveal.js?v=20261229-55` | `playReveal, preloadReveal` | [`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7) |
| <a id="u-526771d070"></a>L8 | `./update.js?v=20261229-55` | `createUpdater` | [`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c) |
| <a id="u-9af3c6891e"></a>L9 | `./avatar.js?v=20261229-55` | `avatarElement` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-56eb2944cb"></a>L10 | `./profile-edit.js?v=20261229-55` | `openProfileEditor` | [`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91) |
| <a id="u-58ceedceca"></a>L11 | `./copy.js?v=20261229-55` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |
| <a id="u-89b05da914"></a>L12 | `./motion.js?v=20261229-55` | `createTabGlide, glide, setSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-a01d9dd382"></a>L13 | `./pass-traits.js?v=20261229-55` | `TIERS, finishNameOf, finishOf, officialStars, rankOf, stageShortText, stageStatusText, starClass, starsText, tierClass, wearGrade, TIER_BUCKET_LABEL` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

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
| <a id="u-f9bf37d13e"></a>L288–292 | 函数 | `esc(value)` | HTML 转义工具：把值转成字符串（`null`/`undefined` 变空串）并转义 `&`、`<`、`>`、`"`、`'` 五个字符。拼进 `innerHTML` 模板的文本和属性值（卡名、公告、`cardFaceHtml` 的图片地址等）大多先经过它，但并非全部：`renderDrawShowcase` 里由 `card.id`、`card.stage` 拼出的展示图地址及其 `onerror` 兜底地址，以及期号 `issue.number`、下标等数值是不转义直接插入的。 | ← [`cardFaceHtml`](#u-8a307acff6) [`renderPoolBar`](#u-976d799c60) [`renderDrawShowcase`](#u-1e958aa375) [`passTile`](#u-ba34136b40) [`renderInventoryView`](#u-2ee920a86e) [`renderCodexShowcase`](#u-ae26dea3a1) …+8 |
| <a id="u-054a53be5d"></a>L289–291 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | `esc` 里 `replace` 的替换回调：用对象字面量查表，把匹配到的单个字符 `ch` 换成对应实体（`&amp;`、`&lt;`、`&gt;`、`&quot;`、`&#39;`）。 |  |
| <a id="u-32606e0b13"></a>L294–300 | 函数 | `applyServerState(next)` | 把服务端返回的玩家状态写入 `S.state`（空值写成 `null`），并在 `next.server_time`（Unix 秒）为正有限数时更新 `S.serverClockOffset = server_time - Date.now() / 1000`，供轮换倒计时校正本地时钟。`loadSession`、`refreshState`、`performDraw`、保存自动售卖规则、绑定账号、`maybeReloadAfterError` 等每次拿到新状态后都调用它；它本身不触发渲染。 | ← [`loadSession`](#u-4430d9005b) [`submitAuth`](#u-555fb9a919) [`refreshState`](#u-8f2aada71d) [`performDraw`](#u-c2bf3c6dcf) [`openAutoSellModal`](#u-1b8f66b865) [`openBindModal`](#u-20ba61aee4) …+1 |
| <a id="u-8424afb996"></a>L302–307 | 函数 | `nextDailyResetFallback()` | 状态里没有有效 `reset_at` 时的兜底：用本地时钟按 UTC+8 计算下一个每日 04:00 的卡池轮换时刻，返回 Unix 秒。只被 `updateRotationCountdown` 调用。 | ← [`updateRotationCountdown`](#u-4434e4905f) |
| <a id="u-4434e4905f"></a>L309–328 | 函数 | `updateRotationCountdown()` | 把 `#drawPoolNote`（`refs.drawPoolNote`）更新为距卡池轮换的剩余时间 `HH:MM:SS`，未登录时清空文本。目标时刻取 `S.state.reset_at`，无效则用 `nextDailyResetFallback()`，当前时间用 `S.serverClockOffset` 校正；倒计时归零且 `reset_at` 有效时调用一次 `refreshState()` 拉取新状态，并用 `S.rotationRefreshFor` 防止对同一 `reset_at` 重复刷新。由 `initEvents` 里每 1000ms 的 `setInterval` 以及 `renderPoolBar`、`renderDrawView` 调用。 | → [`nextDailyResetFallback`](#u-8424afb996) [`refreshState`](#u-8f2aada71d)<br>← [`renderPoolBar`](#u-976d799c60) |
| <a id="u-cbd708b96e"></a>L326 | 回调 | ↳ `refreshState().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-d142bc2398"></a>L330–332 | 函数 | `pad(value, width)` | 把 `value` 转成字符串后在左侧补 `0` 到 `width` 位。用于显示钢印编号（4 位，如 `#0001`）和图鉴里的源文件编号（2 位）。 | ← [`passTile`](#u-ba34136b40) [`buildCollectionSelect`](#u-fcfb47edf5) [`renderCodexShowcase`](#u-ae26dea3a1) [`showcaseOptionMarkup`](#u-31d97361c4) [`renderCollectionView`](#u-00bed4ec3b) [`performDraw`](#u-c2bf3c6dcf) …+1 |
| <a id="u-286854ac52"></a>L334–349 | 函数 | `requestId()` | 函数 requestId：生成写操作的幂等请求编号——优先调用浏览器 crypto.randomUUID()（异常时回退），否则生成 16 个随机字节（优先 getRandomValues 加密随机源）拼成 32 位小写十六进制字符串。 | ← [`performDraw`](#u-c2bf3c6dcf) [`openAutoSellModal`](#u-1b8f66b865) |
| <a id="u-3ef421e911"></a>L348 | 回调 | ↳ `[...bytes].map(fn) callback(b)` | （内联小回调） |  |
| <a id="u-d6b53f7600"></a>L351 | const | `DEVICE_STORAGE_KEY` | 设备 ID 在 `localStorage` 中的键名 `ark-device-id`，由 `ensureDeviceId` 读写。 |  |
| <a id="u-2551c44c0b"></a>L352 | const | `DEVICE_COOKIE_NAME` | 设备 ID 的第一方 Cookie 名 `ark_device_id`，在 `localStorage` 不可用或被清空时作为备份来源，由 `ensureDeviceId` 读写。 |  |
| <a id="u-9d02b38004"></a>L353 | let | `deviceIdCache` | 设备 ID 的模块内存缓存，初始为空串。`ensureDeviceId` 首次算出后写入，之后直接返回它，避免每次请求都读 storage 和 cookie。 |  |
| <a id="u-9c5813bffe"></a>L355–363 | 函数 | `randomHex(bytes = 32)` | 函数 randomHex：生成指定字节数（默认 32 字节）的随机数据并编码为小写十六进制字符串，优先使用 crypto.getRandomValues 加密随机源，不可用时才退回普通随机数生成，供新建设备 ID 调用。 | ← [`ensureDeviceId`](#u-8b7b84cd82) |
| <a id="u-cf65d110fe"></a>L362 | 回调 | ↳ `[...data].map(fn) callback(b)` | （内联小回调） |  |
| <a id="u-bde9d91a57"></a>L365–376 | 函数 | `readCookieValue(name)` | 从 `document.cookie` 中解析名为 `name` 的 Cookie，返回 `decodeURIComponent` 后的值；找不到或读取、解码抛错时返回空串。仅被 `ensureDeviceId` 用来读取 `ark_device_id`。 | ← [`ensureDeviceId`](#u-8b7b84cd82) |
| <a id="u-8b7b84cd82"></a>L378–396 | 函数 | `ensureDeviceId()` | 返回本浏览器的设备 ID（32–128 位小写十六进制）：依次取 `localStorage['ark-device-id']`、Cookie `ark_device_id` 中格式合法的值，都没有则用 `randomHex(32)` 新建。副作用是把结果同步回 `localStorage` 和 Cookie（`Path=/; Max-Age=31536000; SameSite=Lax`，https 下加 `Secure`）并缓存到 `deviceIdCache`，storage/cookie 异常一律忽略。`boot()` 启动时调用一次，`api()` 每次请求用它填 `X-RI-Device` 头；后端 `app/auth.js` 的 `requestDeviceHash` 以同一正则校验后取 SHA-256，用于识别设备（例如游客存档仅限原设备）。 | → [`readCookieValue`](#u-bde9d91a57) [`valid`](#u-627e76fd63) [`randomHex`](#u-9c5813bffe)<br>← [`api`](#u-ae78fde3ef) [`boot`](#u-0925bce023) |
| <a id="u-627e76fd63"></a>L383 | 函数 | ↳ `valid(value)` | `ensureDeviceId` 内的局部校验函数：判断字符串是否匹配 `/^[0-9a-f]{32,128}$/`，用来筛掉 `localStorage` 和 Cookie 里格式不合法的旧设备 ID。 | ← [`ensureDeviceId`](#u-8b7b84cd82) |
| <a id="u-75521c433c"></a>L398–406 | 函数 | `showToast(message, tone = '')` | 在 `#toast` 显示一条提示：写入 `message`，把 `className` 重置为 `toast` 加可选的 `tone`（代码中用到 `success`、`error` 或留空），这一步同时去掉了 `hidden`；并重置 2600ms 后自动隐藏的定时器 `toastTimer`。全局性的成功/失败提示（余额不足、规则已保存、全屏降级、启动时连不上服务器、`handleApiError` 的通用报错等）走它。 | ← [`onSaved`](#u-2e134fc979) [`openShowcasePicker`](#u-513be8b08d) [`saveShowcase`](#u-031e485d82) [`copyShowcaseLink`](#u-1d19f6874e) [`render`](#u-6a24674470) [`openRecoverModal`](#u-9975681198) …+11 |
| <a id="u-5de779b3e1"></a>L402–405 | 回调 | ↳ `setTimeout(fn) callback()` | `showToast` 的定时回调：2600ms 后给 `#toast` 加上 `hidden` 类，并把 `toastTimer` 置回 `null`。 |  |
| <a id="u-ae78fde3ef"></a>L408–441 | 函数 | `async api(path, body = {})` | 统一的后端调用封装：以 POST、JSON 请求体、`credentials: 'same-origin'` 请求 `./api/${path}`，附带 `X-RI-Device`（`ensureDeviceId()`）和已登录时的 `X-RI-Player`（`S.state.player`；后端 `checkPlayerHeader` 发现与会话不符会返回 412）。成功时返回解析后的 JSON（空响应为 `{}`）；单次请求最多等 25 秒，网络异常或超时抛 `Error('网络连接失败，请稍后再试。')` 且 `error.status = 0`；非 2xx 抛带 `error.status` 的 `Error`，消息取响应体的 `error` 字段或「请求失败（状态码）」，响应体不是合法 JSON 时消息为「服务器返回了异常数据。」。`session`、`state`、`draw`、`set_auto_sell`、`register` 等所有动作都经它发出。 | → [`ensureDeviceId`](#u-8b7b84cd82)<br>← [`saveShowcase`](#u-031e485d82) [`openWelfare`](#u-d0dc8276ce) [`render`](#u-6a24674470) [`loadSession`](#u-4430d9005b) [`openRecoverModal`](#u-9975681198) [`submitAuth`](#u-555fb9a919) …+9 |
| <a id="u-c0ce6b96d2"></a>L443–455 | 函数 | `async loadCatalog()` | 以 GET（`credentials: 'same-origin'`、`cache: 'no-store'`）拉取 `./api/catalog`，把结果存入 `S.catalog`，并建立 `S.cardMap`（`card.key` → 卡）和 `S.issueMap`（`Number(issue.number)` → 期）两个索引。网络失败或非 2xx 抛 `Error('卡池资料加载失败。')`；仅在 `loadSession` 中 `S.catalog` 为空时调用一次。 | ← [`loadSession`](#u-4430d9005b) |
| <a id="u-26202c6adc"></a>L453 | 回调 | ↳ `(payload.cards \|\| []).map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-ff12cfde3d"></a>L454 | 回调 | ↳ `(payload.issues \|\| []).map(fn) callback(issue)` | （内联小回调） |  |
| <a id="u-953a0dd033"></a>L457–460 | 函数 | `costFor(series = S.selectedSeries)` | 返回指定卡池的单抽价格（缘元）：`series === 0`（混盒池）取 `S.state.costs.mixed`，缺省 10；其它期取 `S.state.costs.series`，缺省 25；`series` 默认 `S.selectedSeries`。`renderActions`、`openDrawConfirm`、`openOddsModal` 用它计算按钮文案、总价和余额校验。 | ← [`renderActions`](#u-0e6e742d2f) [`openOddsModal`](#u-ba98a30f90) [`openDrawConfirm`](#u-192aa6a1de) |
| <a id="u-dad14befc5"></a>L462–467 | 函数 | `mixedLeft()` | 返回混盒池剩余可抽次数：`S.state.mixed_max_draws - S.state.mixed_draws`（不小于 0）；`mixed_max_draws` 为 0 或缺失表示不限次，返回 `Infinity`；未登录返回 0。`renderActions` 据此禁用单抽/十连/百连按钮，`openDrawConfirm` 据此拦截次数不足的抽卡。 | ← [`renderActions`](#u-0e6e742d2f) [`openDrawConfirm`](#u-192aa6a1de) |
| <a id="u-e35b29381c"></a>L469–471 | 函数 | `poolName(series = S.selectedSeries)` | 卡池显示名：`series` 为 0 返回「混盒池」，否则返回「第 N 期」；默认取 `S.selectedSeries`。用于 `poolInfo`（进而是抽卡页标题 `#drawTitle` 和开盒界面标题）、卡池按钮的 `aria-label`、确认框 `#drawConfirmPool` 和概率表弹窗。 | ← [`poolInfo`](#u-64030ecb99) [`renderPoolBar`](#u-976d799c60) [`openOddsModal`](#u-ba98a30f90) [`openDrawConfirm`](#u-192aa6a1de) |
| <a id="u-64030ecb99"></a>L474–487 | 函数 | `poolInfo(series = S.selectedSeries)` | 汇总一个卡池的资料，给盒面和开盒动画用：`name`、`number`（0 为混盒池）、`tint`（该期 `issueMap` 里的期色，混盒池为空串）、`issues`（总期数）、`cards`（本池款数）、`operators`（本期干员名及其款数 `editions`，混盒池为空数组）。默认取 `S.selectedSeries`；由 `renderPoolBar`、`renderDrawShowcase`、`performDraw` 调用。 | → [`getPoolCards`](#u-ecc7cd48f3) [`poolName`](#u-e35b29381c)<br>← [`renderPoolBar`](#u-976d799c60) [`renderDrawShowcase`](#u-1e958aa375) [`performDraw`](#u-c2bf3c6dcf) |
| <a id="u-ffb19c9c9d"></a>L485 | 回调 | ↳ `[...editions].map(fn) callback([name, count])` | （内联小回调） |  |
| <a id="u-aa1d2ada61"></a>L490 | 函数 | `hiddenOf(item)` | 常量箭头函数 hiddenOf：从藏品实例对象上读取隐藏款标记 hidden 并规范化到整数 0、1、2 三者之一（非法或缺失值返回 0）。 | ← [`materialCardFor`](#u-a4445d99e7) [`passTile`](#u-ba34136b40) [`renderCollectionView`](#u-00bed4ec3b) [`performDraw`](#u-c2bf3c6dcf) |
| <a id="u-89911d40be"></a>L491 | const | `TIER_RANK` 键：`common` `rare` `epic` `legendary` `ultimate` | 常量 TIER_RANK：五档稀有度到排序数值的映射表（common 0、rare 1、epic 2、legendary 3、ultimate 4），供展示实例排序或前端视图按稀有度高低排列使用。 |  |
| <a id="u-a4445d99e7"></a>L494–501 | 函数 | `materialCardFor(card, item)` | 函数 materialCardFor：为带隐藏标记的藏品实例挑选展示材质卡——hidden 为 0 时返回原卡；为 1 或 2 时从卡表取同干员 :3（猩红）或 :4（棱彩）材质卡的面图、立绘与缩略图覆盖原卡展示，但保留原卡自身星级与属性并附上 hidden 字段。 | → [`hiddenOf`](#u-aa1d2ada61)<br>← [`openItemViewer`](#u-8119546c17) [`recentCards`](#u-9a3b3af2b2) [`passTile`](#u-ba34136b40) [`renderCodexShowcase`](#u-ae26dea3a1) [`showcaseOptionMarkup`](#u-31d97361c4) [`performDraw`](#u-c2bf3c6dcf) |
| <a id="u-44ba91c563"></a>L503–505 | 函数 | `activeKeySet()` | 函数 activeKeySet：从当前加载的卡池目录 issues 里把所有期次的卡片 key 收集成一个 Set 集合，作为前端判断「是否为活跃卡」的依据。 | ← [`activeCardCount`](#u-de11e87442) [`unlockedActiveCount`](#u-a2a6ac7c0e) [`renderCollectionView`](#u-00bed4ec3b) |
| <a id="u-bb76b657ca"></a>L504 | 回调 | ↳ `(S.catalog?.issues \|\| []).flatMap(fn) callback(issue)` | （内联小回调） |  |
| <a id="u-de11e87442"></a>L507–509 | 函数 | `activeCardCount()` | 函数 activeCardCount：返回当前活跃卡池的卡片总款数（activeKeySet 集合的大小）。 | → [`activeKeySet`](#u-44ba91c563)<br>← [`codexProgress`](#u-4c78239261) [`renderInventoryView`](#u-2ee920a86e) [`renderCollectionView`](#u-00bed4ec3b) |
| <a id="u-a2a6ac7c0e"></a>L511–514 | 函数 | `unlockedActiveCount()` | 函数 unlockedActiveCount：统计玩家已解锁 key 集合里属于活跃卡池（activeKeySet）的卡片数量，忽略已退役旧六星卡以按活跃图鉴口径计算进度。 | → [`activeKeySet`](#u-44ba91c563)<br>← [`codexProgress`](#u-4c78239261) [`renderInventoryView`](#u-2ee920a86e) |
| <a id="u-34703ac5af"></a>L513 | 回调 | ↳ `(Array.isArray(S.state?.unlocked) ? S.state.unlocked : []).…(key)` | （内联小回调） |  |
| <a id="u-2c434ad62f"></a>L516–518 | 函数 | `stageFormLabel(card)` | 函数 stageFormLabel：返回卡片的形态名称文案（调用 stageStatusText，如精一/精二等），查不到时回退为「通行证」。 | → [`stageStatusText`](#u-9ca0c7ec8e)<br>← [`stageLabel`](#u-330175194e) [`passTile`](#u-ba34136b40) [`renderCodexShowcase`](#u-ae26dea3a1) [`showcaseOptionMarkup`](#u-31d97361c4) [`renderCollectionView`](#u-00bed4ec3b) |
| <a id="u-24865ad801"></a>L520–522 | 函数 | `cardFaceSrc(card)` | 返回卡面（通行证正面）图片地址：优先用 `card.face`，没有则用缩略图 `card.thumb`；`card` 为空返回空串。供 `cardFaceHtml` 使用，`performDraw` 也用它给开盒动画传大图。 | ← [`cardFaceHtml`](#u-8a307acff6) [`performDraw`](#u-c2bf3c6dcf) |
| <a id="u-78442fc94d"></a>L524–526 | 函数 | `cardImageFallback(card)` | 图片加载失败时的兜底地址 `./media/cards/${card.id}.jpg`（不区分 `stage`），`card` 为空返回空串。被 `cardFaceHtml` 写进 `<img>` 的 `onerror`，`performDraw` 也把它作为备用图传给开盒动画。 | ← [`cardFaceHtml`](#u-8a307acff6) [`performDraw`](#u-c2bf3c6dcf) |
| <a id="u-8a307acff6"></a>L528–531 | 函数 | `cardFaceHtml(card, lazy = true)` | 生成卡面图的 `<img>` HTML 字符串：`src` 取 `cardFaceSrc`，加载失败换 `cardImageFallback`，`lazy` 决定是否懒加载，`alt` 用 `displayName` 的中文名；`card` 为空返回空串。用于小卡片 `passTile`、图鉴的 `.dex-face`、展示位面板的 `.showcase-card` 和自定义展示选择列表 `.showcase-option-art`。 | → [`esc`](#u-f9bf37d13e) [`cardFaceSrc`](#u-24865ad801) [`displayName`](#u-69b5124b58) [`cardImageFallback`](#u-78442fc94d)<br>← [`recentCards`](#u-9a3b3af2b2) [`renderDrawShowcase`](#u-1e958aa375) [`passTile`](#u-ba34136b40) [`renderCodexShowcase`](#u-ae26dea3a1) [`showcaseOptionMarkup`](#u-31d97361c4) [`renderCollectionView`](#u-00bed4ec3b) |
| <a id="u-467756d11b"></a>L533–537 | 函数 | `wearParts(wearFloat)` | 把服务端 0–1 的 `wear_float` 换算成界面用的 0–5 磨损值：先夹到 [0, 1]，乘 5 后再夹到 [0.000001, 5]。返回 `{ raw, percent, rawNumber }`：`raw` 是 6 位小数的字符串，`percent` 是占满磨损 5 的百分比（两位小数加 `%`），`rawNumber` 是数值；`performDraw`、`renderCodexShowcase`、`showcaseOptionMarkup` 使用。 | ← [`renderCodexShowcase`](#u-ae26dea3a1) [`showcaseOptionMarkup`](#u-31d97361c4) [`performDraw`](#u-c2bf3c6dcf) |
| <a id="u-69b5124b58"></a>L540–542 | 函数 | `displayName(card, fallback = '')` | 取卡片显示名：干员的中文名 `card.name`，没有或 `card` 为空时返回 `fallback`（调用方通常传卡的 `key` 或干员 ID）。抽卡结果、仓库、图鉴、展示位和首页的名称文案都用它；英文名 `card.title` 只印在卡面和卡背上。 | ← [`cardFaceHtml`](#u-8a307acff6) [`recentCards`](#u-9a3b3af2b2) [`passTile`](#u-ba34136b40) [`renderCodexShowcase`](#u-ae26dea3a1) [`showcaseOptionMarkup`](#u-31d97361c4) [`renderCollectionView`](#u-00bed4ec3b) …+1 |
| <a id="u-70328265fe"></a>L544–546 | 函数 | `ownedInstances()` | 返回 `S.state.instances`（玩家当前持有的通行证实例数组）；`S.state` 为空或该字段不是数组时返回 `[]`。是 `bestInstanceFor`、`latestShowcaseSlot`、`openShowcasePicker`、`openInventoryViewer` 取仓库数据的统一入口。 | ← [`bestInstanceFor`](#u-5040dfb020) [`latestShowcaseSlot`](#u-80c14c7b56) [`openInventoryViewer`](#u-436932c2cc) [`renderMeView`](#u-c3dbe1635a) [`recentCards`](#u-9a3b3af2b2) [`openShowcasePicker`](#u-513be8b08d) …+1 |
| <a id="u-5040dfb020"></a>L548–563 | 函数 | `bestInstanceFor(cards = null)` | 在持有实例中挑出「成色最好」的一张：可选入参 `cards`（卡片 key 的数组）用来限定范围，按 `wear_float` 升序 → 星级（`rankOf`）降序 → `instance_id` 降序排序后取第一项，没有匹配实例返回 `null`。`selectedShowcase` 用它做默认展示，`openCodexFormViewer` 传 `[card.key]` 找该形态的最佳持有实例。 | → [`ownedInstances`](#u-70328265fe) [`rankOf`](#u-51b91523a2)<br>← [`selectedShowcase`](#u-2f560ab8b1) [`openCodexFormViewer`](#u-082ea2f8cc) |
| <a id="u-fe103c2d96"></a>L550 | 回调 | ↳ `ownedInstances().filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-18a6b18210"></a>L552–562 | 回调 | ↳ `[...items].sort(fn) callback(a, b)` | `bestInstanceFor` 的比较器：先比 `wear_float`（磨损小者在前），相同再用 `S.cardMap` 查卡片稀有度按 `rankOf` 高者在前（查不到按最低档算），最后 `instance_id` 大（较新获得）者在前。 |  |
| <a id="u-80c14c7b56"></a>L565–571 | 函数 | `latestShowcaseSlot()` | 读取 `S.state.showcase.instance_id`（玩家自定义的公开展示实例），在 `ownedInstances()` 中找到对应实例并返回。未设置、不是有限数、或该实例已不在仓库（例如被售出）时返回 `null`，调用方据此回退到自动展示。 | → [`ownedInstances`](#u-70328265fe)<br>← [`selectedShowcase`](#u-2f560ab8b1) |
| <a id="u-c423950b83"></a>L570 | 回调 | ↳ `ownedInstances().find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-8119546c17"></a>L573–576 | 函数 | `openItemViewer(card, item, context = {})` | 函数 openItemViewer：打开通行证 3D 检视器的薄封装——card 为空时忽略，否则用 materialCardFor 把隐藏款材质卡面合入后调用 openCardViewer 并透传上下文与关闭回调。 | → [`openCardViewer`](#u-948ae8fe66) [`materialCardFor`](#u-a4445d99e7)<br>← [`openInventoryViewer`](#u-436932c2cc) [`openShowcaseViewer`](#u-c9db74a9c7) [`openCodexFormViewer`](#u-082ea2f8cc) [`openResultViewer`](#u-faaeb1dbad) |
| <a id="u-436932c2cc"></a>L578–583 | 函数 | `openInventoryViewer(instanceId)` | `initEvents` 内的局部函数：在 `ownedInstances()`（即 `S.state.instances`）中按 `instance_id` 数值相等查找持有实例，再用 `item.key` 从 `S.cardMap` 取卡牌，调用 `openItemViewer(card, item, { owned: true, boxLabel: '仓库持有' })`；实例或卡牌找不到则不动作。 | → [`ownedInstances`](#u-70328265fe) [`openItemViewer`](#u-8119546c17)<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-f238afa626"></a>L579 | 回调 | ↳ `ownedInstances().find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-330175194e"></a>L585–587 | 函数 | `stageLabel(card)` | 函数 stageLabel：获取卡片形态标签文案，直接委托给 stageFormLabel（空卡由底层回退处理）。 | → [`stageFormLabel`](#u-2c434ad62f) |
| <a id="u-2a5e6e591c"></a>L589–595 | 函数 | `rarityBadge(cardOrRarity)` | 函数 rarityBadge：生成星级徽章 HTML 字符串——传入卡片对象时按官方星级与星标样式输出 span 徽章；传入稀有度字符串时映射为对应星数的 ★ 文本徽章（ultimate 6 星、legendary 5 星、epic 4 星，其余 3 星）。 | → [`starClass`](#u-75385c426e) [`starsText`](#u-efd1aa59ae) |
| <a id="u-92b4182aab"></a>L597–607 | 函数 | `absoluteOdds(series)` | 返回指定卡池四档稀有度（顺序同 `TIERS`）的归一化概率数组（和为 1）。优先取服务端下发的 `S.state.base_odds.mixed`（`series === 0`）或 `.series` 的 4 元权重，缺失时用内置默认 `[73.3, 21, 4.5, 1.2]`（混盒池）/ `[70, 27, 2.75, 0.25]`（期数池）；非数或非正权重按 0 处理，总和不大于 0 时返回硬编码小数。仅被 `openOddsModal` 使用。 | ← [`poolOdds`](#u-adda8fa2d4) |
| <a id="u-7242b036a6"></a>L603 | 回调 | ↳ `source.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-73de62432c"></a>L604 | 回调 | ↳ `cleaned.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-4c19c2a637"></a>L606 | 回调 | ↳ `cleaned.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-adda8fa2d4"></a>L610–616 | 函数 | `poolOdds(series, cards)` | 函数 poolOdds：计算前端展示用的卡池五档权重概率——基于绝对概率扣除/加上池内是否有 ultimate 卡对应的概率，将池内不存在的稀有度档位权重置 0 后按总和归一化到 1。 | → [`absoluteOdds`](#u-92b4182aab)<br>← [`openOddsModal`](#u-ba98a30f90) |
| <a id="u-9c7b05f013"></a>L612 | 回调 | ↳ `cards.some(fn) callback(card)` | （内联小回调） |  |
| <a id="u-c82f8b5e6f"></a>L613 | 回调 | ↳ `[odds[0] - ultimate, ...odds.slice(1), ultimate].map(fn) ca…(w, index)` | （内联小回调） |  |
| <a id="u-49df9b7fa2"></a>L613 | 回调 | 　↳ `cards.some(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2575d8ac62"></a>L614 | 回调 | ↳ `weights.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-49d238c2f3"></a>L615 | 回调 | ↳ `weights.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-ecc7cd48f3"></a>L618–624 | 函数 | `getPoolCards(series)` | 函数 getPoolCards：返回指定卡池的卡片对象数组——混池（series 为 0）过滤掉 retired 退役卡只返回活跃卡，精选期号从 issueMap 取该期 key 列表经 cardMap 解析，目录未加载或期号不存在时返回空数组。 | ← [`poolInfo`](#u-64030ecb99) [`showcaseCards`](#u-7a72b1bc38) [`renderDrawShowcase`](#u-1e958aa375) [`renderCollectionView`](#u-00bed4ec3b) [`openOddsModal`](#u-ba98a30f90) |
| <a id="u-74c3f27bd9"></a>L620 | 回调 | ↳ `(S.catalog.cards \|\| []).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-3ef9b35961"></a>L623 | 回调 | ↳ `(issue.cards \|\| []).map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-383a0d1d72"></a>L626–630 | 函数 | `formatPercent(value)` | 把 0~1 的概率格式化为百分比字符串：不小于 1% 时保留 2 位小数，小于 1% 时保留 4 位小数。概率表里用来显示品质概率和单款概率。 | ← [`openOddsModal`](#u-ba98a30f90) |
| <a id="u-1d5349e206"></a>L633–640 | 函数 | `chosenTheme()` | 玩家自己选过的主题：读 `localStorage` 的 `ark-theme`，只认 `light` 和 `dark`，没选过或读取抛错返回 `null`。 | ← [`readStoredTheme`](#u-a66e2f758e) [`initEvents`](#u-b7895d766f) |
| <a id="u-f822d034d7"></a>L642 | const | `systemDark` | 系统深色模式的媒体查询，没选过主题时用它，系统切换时也监听它。 |  |
| <a id="u-a66e2f758e"></a>L643–646 | 函数 | `readStoredTheme()` | 启动时该用的主题：玩家选过（`chosenTheme`）就用选的，否则跟随系统；安卓 APP 里的网页读不到系统明暗，改问外壳的 `ArkApp.isNight`。 | → [`chosenTheme`](#u-1d5349e206)<br>← [`initEvents`](#u-b7895d766f) [`boot`](#u-0925bce023) |
| <a id="u-2d2e5ade55"></a>L648–659 | 函数 | `applyTheme(theme, persist = true)` | 应用主题：把 `S.theme` 规整为 `light`/`dark`，切换 `document.body` 的 `theme-dark` / `theme-light` 类，同步 `#themeToggle` 的 `aria-checked`（深色为 `true`），并用 `setSystemBars` 同步系统栏颜色。股市视图已创建时调 `marketView.redraw()` 让 K 线换色。`persist` 为真（默认）时写入 `localStorage` 的 `ark-theme`，写失败被忽略；`showGame` 以 `persist=false` 调用。 | → [`setSystemBars`](#u-ec9fb715c5)<br>← [`toggleTheme`](#u-1bd88cb7cf) [`showGame`](#u-7fe91a5563) [`initEvents`](#u-b7895d766f) [`boot`](#u-0925bce023) |
| <a id="u-754d89e697"></a>L661–672 | 函数 | `animateThemeWash(targetTheme)` | 主题切换时的全屏过渡遮罩动画：给 `#themeWash` 设置目标主题对应的 135° 渐变背景，移除再加回 `active` 类（中间读 `offsetWidth` 强制重排以重启 CSS 动画），并用模块级 `themeWashTimer` 在 980ms 后移除 `active`。`refs.themeWash` 不存在时直接返回。 | ← [`toggleTheme`](#u-1bd88cb7cf) |
| <a id="u-423822b74d"></a>L671 | 回调 | ↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-1bd88cb7cf"></a>L674–678 | 函数 | `toggleTheme()` | `#themeToggle` 的点击处理函数：把 `S.theme` 在 `dark` 与 `light` 之间取反，先 `animateThemeWash(next)` 播过渡动画，再 `applyTheme(next)`（会持久化到 `ark-theme`）。 | → [`animateThemeWash`](#u-754d89e697) [`applyTheme`](#u-2d2e5ade55) |
| <a id="u-b4b34e2e55"></a>L680–687 | 函数 | `formatCompactAmount(value)` | 余额的紧凑显示：绝对值不小于 1 亿显示为 `x亿`，不小于 1 万显示为 `x万`（最多 2 位小数并去掉尾零），其余用 `Math.trunc` 截断成整数字符串；非有限数返回 `'0'`。`renderHeader` 用它写顶栏的 `#balance`。 | → [`trim`](#u-754b044727)<br>← [`renderHeader`](#u-07792b45e7) [`renderMeView`](#u-c3dbe1635a) |
| <a id="u-754b044727"></a>L683 | 函数 | ↳ `trim(n)` | `formatCompactAmount` 的内部小工具：`n.toFixed(2)` 后用正则 `/\.?0+$/` 去掉末尾的零及多余的小数点（如 `1.50` → `1.5`，`10.00` → `10`）。 | ← [`formatCompactAmount`](#u-b4b34e2e55) |
| <a id="u-71b17bf4a5"></a>L689–692 | 函数 | `formatExactAmount(value)` | 余额的精确显示：有限数则 `Math.trunc` 后转字符串，否则返回 `'0'`。`renderHeader` 用它写余额浮层里的 `#balanceExact`。 | ← [`renderHeader`](#u-07792b45e7) |
| <a id="u-3ae07cf7b1"></a>L694–702 | 函数 | `toggleBalancePopover(forceOpen)` | 打开或关闭余额详情浮层 `#balancePopover`：`forceOpen` 为布尔值时按其值，否则按浮层当前是否带 `hidden` 类取反；同时切换 `#balanceButton` 的 `open` 类和 `aria-expanded`。`#balanceButton` 的点击监听不带参数调用它。 | ← [`closeBalancePopover`](#u-2b3c9a129c) [`initEvents`](#u-b7895d766f) |
| <a id="u-2b3c9a129c"></a>L704–706 | 函数 | `closeBalancePopover()` | 等价于 `toggleBalancePopover(false)`。在点击 `#balanceWrap` 之外、按 Esc、`showGame`、`showEntry`、`openDrawConfirm` 时被调用以收起余额浮层。 | → [`toggleBalancePopover`](#u-3ae07cf7b1)<br>← [`showGame`](#u-7fe91a5563) [`showEntry`](#u-fe5257774f) [`openDrawConfirm`](#u-192aa6a1de) [`initEvents`](#u-b7895d766f) [`closeTopLayer`](#u-3a4dfa46ef) |
| <a id="u-07792b45e7"></a>L708–719 | 函数 | `renderHeader()` | 用 `S.state` 刷新余额和「我的」页的账户信息：`#balance`（紧凑）与 `#balanceExact`（精确）余额，`#meName` 显示名，`#meAvatar` 头像，`#playerLine` 写玩家编号和绑定状态。已注册时隐藏 `#bindButton` 和 `#deleteGuestButton`。`S.state` 为空时不做事；各处状态更新后都会调用。 | → [`formatCompactAmount`](#u-b4b34e2e55) [`formatExactAmount`](#u-71b17bf4a5) [`ownerLabel`](#u-3d95c1d738) [`avatarElement`](#u-03d8ab0c66) [`avatarGlyph`](#u-0445e4dd48)<br>← [`onSaved`](#u-2e134fc979) [`setBalance`](#u-a29f330cb4) [`render`](#u-6a24674470) [`showGame`](#u-7fe91a5563) [`refreshState`](#u-8f2aada71d) [`performDraw`](#u-c2bf3c6dcf) …+3 |
| <a id="u-3d95c1d738"></a>L722–725 | 函数 | `ownerLabel()` | 自己对外显示的名字：昵称，没有则是 `PASS-` 加编号末 4 位，与服务器的 `ownerLabel` 一致。 | ← [`renderHeader`](#u-07792b45e7) [`renderCodexShowcase`](#u-ae26dea3a1) |
| <a id="u-0445e4dd48"></a>L726 | 函数 | `avatarGlyph()` | 没上传头像时显示的字：昵称的第一个字，没有昵称用「缘」。 | ← [`renderHeader`](#u-07792b45e7) [`openProfileModal`](#u-dde50fffc8) |
| <a id="u-dde50fffc8"></a>L728–739 | 函数 | `openProfileModal()` | 打开「编辑资料」弹窗（`openProfileEditor`），由「我的」页的头像一行触发；没有存档时不做事。 | → [`openProfileEditor`](#u-1b1f7e4b0e) [`avatarGlyph`](#u-0445e4dd48)<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-2e134fc979"></a>L732–737 | 函数 | ↳ `onSaved(profile)` | 资料保存成功后把新资料写回 `S.state.profile`，重绘头部和当前视图并提示。 | → [`renderHeader`](#u-07792b45e7) [`renderActiveView`](#u-6086d07164) [`showToast`](#u-75521c433c) |
| <a id="u-a29f330cb4"></a>L741–745 | 函数 | `setBalance(balance)` | 只更新余额的入口：写入 `S.state.balance` 并重绘头部；股市和首页卡片在余额变化时调用，未登录时忽略。 | → [`renderHeader`](#u-07792b45e7) |
| <a id="u-4c78239261"></a>L747–752 | 函数 | `codexProgress()` | 函数 codexProgress：返回图鉴点亮进度对象 { unlocked, total }——已解锁数只计活跃卡，总款数取活跃卡总数（目录未就绪时兜底 1062）。 | → [`unlockedActiveCount`](#u-a2a6ac7c0e) [`activeCardCount`](#u-de11e87442)<br>← [`renderMeView`](#u-c3dbe1635a) |
| <a id="u-c3dbe1635a"></a>L754–766 | 函数 | `renderMeView()` | 渲染「我的」页的数字：缘元、累计抽取、图鉴进度百分比，以及仓库张数、图鉴点亮数和自动售卖开关状态。未登录时不渲染；账号信息由 `renderHeader` 负责。 | → [`codexProgress`](#u-4c78239261) [`formatCompactAmount`](#u-b4b34e2e55) [`ownedInstances`](#u-70328265fe)<br>← [`render`](#u-6a24674470) [`renderActiveView`](#u-6086d07164) |
| <a id="u-ff51f846dc"></a>L762 | 回调 | ↳ `[ ['缘元', formatCompactAmount(S.state.balance)], ['累计抽取', Nu…([label, value])` | （内联小回调） |  |
| <a id="u-9a3b3af2b2"></a>L769–777 | 函数 | `recentCards(limit)` | 函数 recentCards：取仓库最近获得的若干张藏品（按 instance_id 降序截取前 limit 张），转换为首页「最近抽到」所需的编号、名称、品质样式类与带隐藏材质的卡面 HTML。 | → [`ownedInstances`](#u-70328265fe) [`displayName`](#u-69b5124b58) [`tierClass`](#u-4ea3ec30db) [`cardFaceHtml`](#u-8a307acff6) [`materialCardFor`](#u-a4445d99e7) |
| <a id="u-33942396f9"></a>L771 | 回调 | ↳ `[...ownedInstances()] .sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-70bad3b108"></a>L773–776 | 回调 | ↳ `[...ownedInstances()] .sort((a, b) => Number(b.instance_id …(item)` | recentCards 内的藏品映射回调：为单件藏品构造首页小卡对象，品质类名优先采用藏品自身稀有度，卡面 HTML 通过 materialCardFor 支持隐藏款材质图。 |  |
| <a id="u-976d799c60"></a>L779–791 | 函数 | `renderPoolBar()` | 渲染卡池切换按钮到 `#poolList`：固定的混盒池（`data-series="0"`，文字 `MIX`，带 `mix` 类）加 `S.state.featured` 中每期一个 `button.draw-pool`（文字 `#N`，底色 `--coat` 取自 `coatOf`），当前 `S.selectedSeries` 的按钮带 `aria-selected="true"` 并滚动到可见处。若已选的期号不再出现在 `featured`（每日轮换后）则先把 `S.selectedSeries` 重置为 0；末尾调用 `updateRotationCountdown()`。 | → [`esc`](#u-f9bf37d13e) [`coatOf`](#u-d8d126a0b1) [`poolInfo`](#u-64030ecb99) [`poolName`](#u-e35b29381c) [`updateRotationCountdown`](#u-4434e4905f)<br>← [`renderDrawView`](#u-2d61e3a42d) |
| <a id="u-e3e392b7b7"></a>L784–788 | 回调 | ↳ `[0, ...featured].map(fn) callback(number)` | 生成一个卡池按钮 `button.draw-pool`：混盒池加 `mix` 类、显示 `MIX`，期数池显示 `#N` 并把盒子颜色写进 `--coat`；用 `aria-selected` 标出当前池，`aria-label` 用 `poolName`，点击由 `#poolList` 的委托按 `data-series` 处理。 |  |
| <a id="u-7fb6e48141"></a>L793–798 | 函数 | `poolNumbers()` | 返回当前可选的卡池编号数组 `[0, ...featured]`：0 代表混盒池，其后是 `S.state.featured` 里转成整数的期号。`selectPool` 用它校验入参是否合法。 | ← [`selectPool`](#u-072c8bf7c6) |
| <a id="u-1d5e16c13e"></a>L795 | 回调 | ↳ `S.state.featured.map(Number).filter(fn) callback(n)` | （内联小回调） |  |
| <a id="u-072c8bf7c6"></a>L800–809 | 函数 | `selectPool(series)` | 切换当前卡池：`S.busy` 为真、`S.state` 为空或编号不在 `poolNumbers()` 中时忽略；否则写 `S.selectedSeries`，清空 `S.lastResults`、`S.lastCost` 并把 `S.resultsOpen` 置假（收起上一次结果），然后 `renderDrawView()`。由 `#poolList` 上对 `button[data-series]` 的点击委托调用。 | → [`poolNumbers`](#u-7fb6e48141) [`renderDrawView`](#u-2d61e3a42d)<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-7a72b1bc38"></a>L811–846 | 函数 | `showcaseCards()` | 挑出抽卡页主视觉要展示的最多 6 张卡：先把 `S.catalog.cards` 按 `card.id` 去重并保留 `stage` 最高的形态；当前选的是期数池时优先放该池的卡（`getPoolCards`），再按常量 `SHOWCASE_CARD_IDS` 的顺序补齐，仍不足 6 张则用目录里剩余的卡补满。 | → [`getPoolCards`](#u-ecc7cd48f3)<br>← [`renderDrawShowcase`](#u-1e958aa375) |
| <a id="u-1e958aa375"></a>L848–862 | 函数 | `renderDrawShowcase()` | 渲染抽卡页主视觉区：`#drawTitle` 写卡池名，`#drawLede` 写本期干员名单（混盒池写总期数与「每盒随机 1 款」），`#drawRoster` / `#drawRosterLit` 写本池款数和已点亮数（按 `S.state.unlocked` 统计），并同步 `#drawCodexBtn` 的 `aria-label`；把 `showcaseCards()` 的最多 6 张卡面（外层类名来自 `tierClass`）写入 `#drawShowcase`。当前视图是抽卡页时再调 `drawStage.show(pool)` 切换待机盒子。 | → [`poolInfo`](#u-64030ecb99) [`getPoolCards`](#u-ecc7cd48f3) [`showcaseCards`](#u-7a72b1bc38) [`esc`](#u-f9bf37d13e) [`tierClass`](#u-4ea3ec30db) [`cardFaceHtml`](#u-8a307acff6)<br>← [`renderDrawView`](#u-2d61e3a42d) |
| <a id="u-c85307e0c9"></a>L852 | 回调 | ↳ `getPoolCards(S.selectedSeries).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-0161f047ab"></a>L855 | 回调 | ↳ `pool.operators.map(fn) callback(operator)` | （内联小回调） |  |
| <a id="u-562d1c5e20"></a>L860 | 回调 | ↳ `showcaseCards().map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-0e6e742d2f"></a>L864–882 | 函数 | `renderActions()` | 按余额 `S.state.balance`、单价 `costFor()`、混盒池剩余次数 `mixedLeft()`（期数池视为无限）和 `S.busy` 刷新抽卡操作区：`#singleBtn` / `#tenBtn` / `#manyBtn`（1 / 10 / 100 抽）里 `b` 的总价，钱或次数不够时加 `lack` 类把价格标红，但按钮仍可点（点了由 `openDrawConfirm` 说明差多少），只有 `S.busy` 时禁用；另外更新 `#autoSellBtn` 的文案「自动售卖 开/关」、`aria-pressed`（取 `S.state.auto_sell_cfg.enabled`）和禁用态，以及 `#oddsBtn` 的禁用态。除 `renderDrawView` 外，`performDraw` 在置忙和结束时也单独调用它。 | → [`costFor`](#u-953a0dd033) [`mixedLeft`](#u-dad14befc5)<br>← [`renderDrawView`](#u-2d61e3a42d) [`performDraw`](#u-c2bf3c6dcf) |
| <a id="u-ba34136b40"></a>L885–902 | 函数 | `passTile(card, item, { key, attrs, fresh = false, sold = 0, lazy = true })` | 函数 passTile：生成通行证卡片格子的 HTML 模板（抽卡结果与仓库共用）——隐藏款实例加 crimson/prism 专属样式类并用对应材质图，普通隐藏时普通款式归 0；包含卡面、阶段标签、新品标/回收标、名称、官方星级与磨损等级和四位钢印号。 | → [`displayName`](#u-69b5124b58) [`hiddenOf`](#u-aa1d2ada61) [`materialCardFor`](#u-a4445d99e7) [`finishOf`](#u-f4cc33d493) [`passSeed`](#u-5224422c24) [`finishNameOf`](#u-080b206de9) …+9<br>← [`renderResults`](#u-d6b750b179) [`renderInventoryView`](#u-2ee920a86e) |
| <a id="u-d6b750b179"></a>L904–929 | 函数 | `renderResults()` | 渲染抽卡结果面板 `#drawResultsPanel`：`S.lastResults` 为空或 `S.resultsOpen` 为假时加 `hidden`（结果为空时还清空 `#resultSummary` 和 `#results`）并返回；否则显示面板，在 `#resultSummary` 写汇总（`抽取 N 次 · 消耗 {S.lastCost} 缘元`，有则追加 `新点亮 X 款`、`自动售卖 Y 张 +金额`），并把每条结果用 `passTile` 画成格子写入 `#results`（前 12 张立即加载图片，其余懒加载）。 | → [`passTile`](#u-ba34136b40)<br>← [`renderDrawView`](#u-2d61e3a42d) |
| <a id="u-00f7957e02"></a>L915 | 回调 | ↳ `results.filter(fn) callback(r)` | （内联小回调） |  |
| <a id="u-91599792bc"></a>L916 | 回调 | ↳ `sold.reduce(fn) callback(sum, r)` | （内联小回调） |  |
| <a id="u-1b0cebd2c8"></a>L917 | 回调 | ↳ `results.filter(fn) callback(r)` | （内联小回调） |  |
| <a id="u-5276245acb"></a>L926–928 | 回调 | ↳ `results.map(fn) callback(result, index)` | 把单条抽卡结果交给 `passTile` 画成格子，带 `data-result-index` 供点击委托用；新点亮的有「新」标，自动卖掉的显示回收金额，前 12 张立即加载图片，其余懒加载。 |  |
| <a id="u-2d61e3a42d"></a>L931–936 | 函数 | `renderDrawView()` | 抽卡视图的总渲染入口：依次调用 `renderPoolBar`（末尾会更新轮换倒计时）、`renderDrawShowcase`、`renderActions`、`renderResults`。被 `renderActiveView`（默认分支）、`selectPool` 和 `performDraw` 的失败分支调用。 | → [`renderPoolBar`](#u-976d799c60) [`renderDrawShowcase`](#u-1e958aa375) [`renderActions`](#u-0e6e742d2f) [`renderResults`](#u-d6b750b179)<br>← [`selectPool`](#u-072c8bf7c6) [`renderActiveView`](#u-6086d07164) [`performDraw`](#u-c2bf3c6dcf) |
| <a id="u-2ee920a86e"></a>L938–957 | 函数 | `renderInventoryView()` | 函数 renderInventoryView：渲染仓库页——顶部汇总显示活跃图鉴已点亮数/总数与持有总张数；仓库为空时显示引导提示，否则按稀有度降序再按获得顺序排序后用 passTile 渲染所有卡片格。 | → [`unlockedActiveCount`](#u-a2a6ac7c0e) [`activeCardCount`](#u-de11e87442) [`rankOf`](#u-51b91523a2) [`passTile`](#u-ba34136b40) [`esc`](#u-f9bf37d13e)<br>← [`renderActiveView`](#u-6086d07164) |
| <a id="u-174881ac98"></a>L948–955 | 回调 | ↳ `[...instances].sort(fn) callback(a, b)` | 仓库列表的排序比较器：星级（`rankOf`）高者在前（`S.cardMap` 查不到的卡按最低档算），同稀有度时 `instance_id` 大（较新获得）者在前。与展示位排序不同，这里不看磨损。 |  |
| <a id="u-5460d4de14"></a>L956 | 回调 | ↳ `sorted.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-fcfb47edf5"></a>L959–968 | 函数 | `buildCollectionSelect()` | 一次性构建图鉴的来源下拉框 `#collectionIssue`：`全部来源`（值 `0`）加按期号升序排列的各期选项；若 `S.collectionIssue` 不在选项中则重置为 `'0'`，并把下拉框的值同步为它。完成后置 `S.collectionSelectBuilt = true`，之后再调用直接返回；目录未加载时也返回。由 `renderCollectionView` 调用。 | → [`pad`](#u-d142bc2398)<br>← [`renderCollectionView`](#u-00bed4ec3b) |
| <a id="u-f7cc27f955"></a>L961 | 回调 | ↳ `[...(S.catalog.issues \|\| [])].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-f2f77a036c"></a>L962–964 | 回调 | ↳ `issues.map(fn) callback(issue)` | 为每一期生成一个 `<option value="{issue.number}">`，文案为 `源文件 {两位补零期号} · 第 N 期`。 |  |
| <a id="u-27816183da"></a>L965 | 回调 | ↳ `[...refs.collectionIssue.options].some(fn) callback(option)` | （内联小回调） |  |
| <a id="u-2f560ab8b1"></a>L970–974 | 函数 | `selectedShowcase()` | 返回当前生效的展示位 `{ item, custom }`：有自定义展示实例（`latestShowcaseSlot()`）时 `custom: true`；否则 `item` 取 `bestInstanceFor()`（仓库为空时为 `null`），`custom: false`。被 `renderCodexShowcase`、`openShowcasePicker`、`openShowcaseViewer` 使用。 | → [`latestShowcaseSlot`](#u-80c14c7b56) [`bestInstanceFor`](#u-5040dfb020)<br>← [`renderCodexShowcase`](#u-ae26dea3a1) [`openShowcasePicker`](#u-513be8b08d) [`openShowcaseViewer`](#u-c9db74a9c7) |
| <a id="u-b689518f42"></a>L976–978 | 函数 | `showcaseCardFor(item)` | 用实例的 `item.key` 在 `S.cardMap` 查出对应的卡片定义；`item` 为空或目录里没有这张卡时返回 `null`。 | ← [`renderCodexShowcase`](#u-ae26dea3a1) [`openShowcaseViewer`](#u-c9db74a9c7) |
| <a id="u-ae26dea3a1"></a>L980–1013 | 函数 | `renderCodexShowcase()` | 函数 renderCodexShowcase：渲染图鉴页顶部的「我的展示」面板——未选到可展示藏品时输出空态与「去抽通行证」按钮，有藏品时左侧展示可点开的卡面、右侧展示来源、名称星级款式、磨损与钢印号及换一张/复制链接/恢复自动按钮。 | → [`selectedShowcase`](#u-2f560ab8b1) [`showcaseCardFor`](#u-b689518f42) [`displayName`](#u-69b5124b58) [`materialCardFor`](#u-a4445d99e7) [`finishNameOf`](#u-080b206de9) [`esc`](#u-f9bf37d13e) …+9<br>← [`renderCollectionView`](#u-00bed4ec3b) |
| <a id="u-31d97361c4"></a>L1015–1029 | 函数 | `showcaseOptionMarkup(item, currentId)` | 函数 showcaseOptionMarkup：生成展示位选择列表中的单张候选按钮 HTML——包含卡面图、展示名、星级与阶段文案、钢印号及磨损值，与当前选中实例 id 相同时标记 active 和「当前展示」，否则显示「选择」，卡片元数据缺失返回空串。 | → [`wearParts`](#u-467756d11b) [`materialCardFor`](#u-a4445d99e7) [`esc`](#u-f9bf37d13e) [`cardFaceHtml`](#u-8a307acff6) [`displayName`](#u-69b5124b58) [`starsText`](#u-efd1aa59ae) …+2<br>← [`openShowcasePicker`](#u-513be8b08d) |
| <a id="u-513be8b08d"></a>L1031–1056 | 函数 | `openShowcasePicker()` | 打开「自定义展示」模态框（`openModal`）：把持有实例按磨损升序、稀有度降序排好，用 `showcaseOptionMarkup` 列出；仓库为空时只弹 `showToast('仓库里还没有可以展示的通行证。', 'error')`。渲染后给 `#showcaseAutoBtn`（恢复自动）绑定 `saveShowcase(null)`，给每个 `[data-showcase-instance]` 按钮绑定 `saveShowcase(实例id)`。由展示面板的 `pick` 按钮触发。 | → [`ownedInstances`](#u-70328265fe) [`rankOf`](#u-51b91523a2) [`showToast`](#u-75521c433c) [`selectedShowcase`](#u-2f560ab8b1) [`openModal`](#u-89aec4e8f4) [`showcaseOptionMarkup`](#u-31d97361c4) …+1<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-67a3ad7ebe"></a>L1032–1039 | 回调 | ↳ `[...ownedInstances()].sort(fn) callback(a, b)` | 展示选择器的排序比较器：`wear_float` 小者在前，相同再按卡片星级（`rankOf`）降序（`S.cardMap` 查不到的卡按最低档算）。比 `bestInstanceFor` 的比较器少了 `instance_id` 这一级，磨损与稀有度都相同时保持 `ownedInstances()` 的原有顺序，所以并列时列表首项不一定是 `bestInstanceFor()` 选出的那一张。 |  |
| <a id="u-f9de3b832a"></a>L1050 | 回调 | ↳ `items.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-900a592fce"></a>L1052 | 回调 | ↳ `refs.modalBody.querySelector('#showcaseAutoBtn')?.addEventL…()` | （内联小回调） |  |
| <a id="u-295c0840a9"></a>L1053–1055 | 回调 | ↳ `refs.modalBody.querySelectorAll('[data-showcase-instance]')…(button)` | 给模态框里每个选项按钮绑定点击：把 `button.dataset.showcaseInstance` 转成数字后调用 `saveShowcase`。 |  |
| <a id="u-bbe0e017d0"></a>L1054 | 回调 | 　↳ `button.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-031e485d82"></a>L1058–1067 | 函数 | `async saveShowcase(instanceId)` | 保存展示位：通过 `api('showcase', { instance_id })` 调 `POST ./api/showcase`，`instanceId` 为 `null` 表示恢复自动（成色最佳）。成功后 `closeModal()`、`await refreshState()` 重拉状态并重绘，再 toast `展示已自定义。` 或 `已恢复自动展示成色最好的通行证。`；失败交给 `handleApiError`（401 回到登录入口，服务端另有 400 参数错误、404 实例不存在等，以错误 toast 显示）。 | → [`api`](#u-ae78fde3ef) [`closeModal`](#u-95348e2ec8) [`refreshState`](#u-8f2aada71d) [`showToast`](#u-75521c433c) [`handleApiError`](#u-cb445562a8)<br>← [`openShowcasePicker`](#u-513be8b08d) [`initEvents`](#u-b7895d766f) |
| <a id="u-1d19f6874e"></a>L1069–1076 | 函数 | `async copyShowcaseLink()` | 复制公开展示链接：以当前页面地址为基准解析 `./showcase.html`，清空原有查询串后加 `u={S.state.player}`，用 `copyText` 复制，成功或失败都用 toast 告知；没有 `S.state.player` 时直接返回。 | → [`copyText`](#u-7a8eabff69) [`showToast`](#u-75521c433c)<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-c9db74a9c7"></a>L1078–1087 | 函数 | `openShowcaseViewer()` | 打开「我的公开展示」那张通行证的 3D 查看器：用 `selectedShowcase()` 取当前展示实例（自定义展示位，否则仓库里成色最好的一张），`showcaseCardFor` 取卡牌后调用 `openItemViewer(card, item, { owned: true, boxLabel: '公开展示位', … })`；没有实例或卡牌时直接返回。由图鉴页 `#collectionShowcase` 上 `data-showcase-action` 为 `view` 的点击委托触发。 | → [`selectedShowcase`](#u-2f560ab8b1) [`showcaseCardFor`](#u-b689518f42) [`openItemViewer`](#u-8119546c17)<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-082ea2f8cc"></a>L1089–1097 | 函数 | `openCodexFormViewer(cardKey)` | 图鉴里点某个形态时打开 3D 查看器：按 `cardKey` 从 `S.cardMap` 取卡，用 `bestInstanceFor([card.key])` 找仓库中该款磨损最低的实例；有实例则以 `owned: true`、`boxLabel: '仓库持有'` 打开，没有则 `item` 为 `null`、以 `'图鉴预览'` 预览。由 `#collectionGrid` 上 `.dex-form` 的点击委托（`initEvents`）调用。 | → [`bestInstanceFor`](#u-5040dfb020) [`openItemViewer`](#u-8119546c17)<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-00bed4ec3b"></a>L1099–1181 | 函数 | `renderCollectionView()` | 函数 renderCollectionView：渲染图鉴页主体——刷新筛选下拉与顶部展示位后，按已解锁集合与活跃卡集合计算「已点亮」数量，并从存档 hidden_unlocked 收集各干员已解锁过的猩红/棱彩隐藏标记，按期生成可折叠图鉴分组 HTML 并更新汇总文案。 | → [`buildCollectionSelect`](#u-fcfb47edf5) [`renderCodexShowcase`](#u-ae26dea3a1) [`activeKeySet`](#u-44ba91c563) [`activeCardCount`](#u-de11e87442) [`addHiddenMark`](#u-57f2d4e069) [`ownedInstances`](#u-70328265fe) …+10<br>← [`renderActiveView`](#u-6086d07164) [`initEvents`](#u-b7895d766f) |
| <a id="u-71a75112a9"></a>L1105 | 回调 | ↳ `[...unlocked].filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-57f2d4e069"></a>L1108–1113 | 函数 | ↳ `addHiddenMark(id, kind)` | 箭头函数 addHiddenMark：往图鉴隐藏款徽标映射表 hiddenMarks 中按干员 id 记录某类隐藏（kind，如猩红或棱彩）已解锁，供精二形态卡片旁显示对应隐藏角标。 | ← [`renderCollectionView`](#u-00bed4ec3b) |
| <a id="u-0632b8934a"></a>L1128 | 回调 | ↳ `[...(S.catalog.issues \|\| [])].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-91285baaae"></a>L1132–1178 | 回调 | ↳ `issueList.map(fn) callback(issue)` | 图鉴期次分组回调：取某期可抽卡牌并按干员 id 分组成 groups（保持首次出现顺序），累加外层干员组数与卡数统计，无卡时返回空串，有卡则生成包含「源文件期号、干员数与张数」摘要的 details 折叠区块。 |  |
| <a id="u-8d60a6f16d"></a>L1148–1170 | 回调 | 　↳ `groups.map(fn) callback(group)` | 图鉴干员组渲染回调：把一个干员名下的各形态卡渲染为一张卡片组卡片（标题显示干员名与形态数量，下方按每行两个排列形态按钮，精二按钮处附带已解锁猩红/棱彩隐藏徽标）。 |  |
| <a id="u-6368b43bd5"></a>L1149–1163 | 回调 | 　　↳ `group.cards.map(fn) callback(card)` | 图鉴单形态按钮生成回调：为一张卡生成带 data-card-key 的按钮，key 不在已解锁集合时加 locked 样式显示「未点亮」，已拥有则显示「已点亮」，内部包含阶段标签、懒加载卡面、星级以及精二隐藏款角标。 |  |
| <a id="u-d5c6bb5218"></a>L1183–1187 | 函数 | `noticeKindClass(kind)` | 把公告类型文字映射成 CSS 类后缀：`'更新'` → `update`，`'活动'` → `activity`，其余（含 `'公告'`）→ `announce`；用于拼出 `notice-tag kind-*` 类名。 | ← [`openNoticeMore`](#u-0a3528176d) [`renderGuideView`](#u-4a1f2a9a07) |
| <a id="u-1b6d617467"></a>L1189–1193 | 函数 | `openGuideInfo(title, detail)` | 用 `openModal` 弹出一条引导页说明：`detail` 先经 `esc` 转义再把 `\n` 换成 `<br>` 放进 `.modal-note`，并给 `#guideInfoClose`（「知道了」）绑定 `closeModal`。被轮播 CTA、公告行、活动卡三处点击委托调用。 | → [`esc`](#u-f9bf37d13e) [`openModal`](#u-89aec4e8f4)<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-d0dc8276ce"></a>L1196–1237 | 函数 | `async openWelfare()` | 打开签到与低保弹窗：先请求 `welfare` 取状态，再渲染两行领取按钮，领取成功后刷新首页的签到按钮，在「我的」页时一并更新数字；请求失败交给 `handleApiError`。 | → [`render`](#u-6a24674470) [`api`](#u-ae78fde3ef) [`handleApiError`](#u-cb445562a8)<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-6a24674470"></a>L1197–1231 | 函数 | ↳ `render(status)` | `openWelfare` 内的渲染函数：按服务器状态生成弹窗内容和按钮可用性，有签到加成时显示「额外加送」的数额，并绑定领取点击；领取成功后用新状态重新渲染。 | → [`openModal`](#u-89aec4e8f4) [`api`](#u-ae78fde3ef) [`renderHeader`](#u-07792b45e7) [`showToast`](#u-75521c433c) [`renderMeView`](#u-c3dbe1635a) [`handleApiError`](#u-cb445562a8)<br>← [`openWelfare`](#u-d0dc8276ce) |
| <a id="u-8fc1caf7e7"></a>L1212–1229 | 回调 | 　↳ `async button.addEventListener('click') callback()` | 领取按钮的点击回调：请求 `welfare_checkin` 或 `welfare_relief`，成功后更新余额、提示并重绘弹窗，再同步首页签到按钮和「我的」页数字；401 交给 `handleApiError`，其他错误提示后恢复按钮。 |  |
| <a id="u-b99f6ece0a"></a>L1239–1242 | 函数 | `openGuideMore(title, rowsHtml)` | 通用的「更多」列表弹窗：把调用方已拼好并转义的 `rowsHtml` 包进 `.guide-more-list`，加上 `#guideMoreClose` 关闭按钮后 `openModal(title, …)`。只被 `openNoticeMore` 和 `openEventMore` 使用。 | → [`openModal`](#u-89aec4e8f4)<br>← [`openNoticeMore`](#u-0a3528176d) [`openEventMore`](#u-529b9c42dd) |
| <a id="u-0a3528176d"></a>L1244–1256 | 函数 | `openNoticeMore()` | 把常量 `GUIDE_NOTICES` 的全部公告渲染成 `.guide-more-item` 列表，以标题「系统公告」调用 `openGuideMore`；绑定在首页 `#noticeMore` 按钮的点击上。 | → [`noticeKindClass`](#u-d5c6bb5218) [`esc`](#u-f9bf37d13e) [`openGuideMore`](#u-b99f6ece0a) |
| <a id="u-b47419e5f1"></a>L1245–1254 | 回调 | ↳ `GUIDE_NOTICES.map(fn) callback(notice)` | 生成单条公告的完整条目 HTML：类型标签（`notice-tag kind-${noticeKindClass(notice.kind)}`）、标题、日期以及 `notice.detail` 正文，所有字段都经 `esc` 转义。 |  |
| <a id="u-529b9c42dd"></a>L1258–1270 | 函数 | `openEventMore()` | 把常量 `GUIDE_EVENTS` 的全部活动渲染成列表，以标题「活动」调用 `openGuideMore`；绑定在首页 `#eventMore` 按钮的点击上。 | → [`esc`](#u-f9bf37d13e) [`openGuideMore`](#u-b99f6ece0a) |
| <a id="u-57a4248ab8"></a>L1259–1268 | 回调 | ↳ `GUIDE_EVENTS.map(fn) callback(event)` | 生成单个活动的条目 HTML：`event.badge` 徽标、标题，以及 `event.period`、`event.detail` 两段文字，均经 `esc` 转义。 |  |
| <a id="u-140d4c6bc0"></a>L1272–1285 | 函数 | `showGuideSlide(index)` | 把首页轮播切到第 `index` 张：对 `GUIDE_SLIDES.length` 做正取模（负数和越界都循环）后写入 `S.guideSlide`，设置 `refs.guideTrack` 的 `translateX(-N*100%)`、`refs.guideCounter` 文本「n / 总数」，并同步圆点状态。被 `renderGuideView`、拖拽结束的 `endGuideDrag` 以及 5500ms 自动轮播定时器调用。 | ← [`renderGuideView`](#u-4a1f2a9a07) [`initEvents`](#u-b7895d766f) [`endGuideDrag`](#u-292023339e) |
| <a id="u-68c2984fa8"></a>L1279–1283 | 回调 | ↳ `[...refs.guideDots.querySelectorAll('.guide-dot')].forEach(…(dot, dotIndex)` | 遍历 `.guide-dot`：下标等于 `S.guideSlide` 的那个加 `active` 类并把 `aria-current` 设为 `true`，其余移除并设为 `false`。 |  |
| <a id="u-4a1f2a9a07"></a>L1287–1323 | 函数 | `renderGuideView()` | 渲染引导（首页）视图：用前端静态常量 `GUIDE_SLIDES`/`GUIDE_NOTICES`/`GUIDE_EVENTS` 重写 `refs.guideTrack`、`refs.guideDots`、`refs.noticeList`、`refs.eventList` 的 `innerHTML`，最后 `showGuideSlide(S.guideSlide)` 恢复当前张。不请求任何接口；`S.state` 为空直接返回。 | → [`esc`](#u-f9bf37d13e) [`noticeKindClass`](#u-d5c6bb5218) [`showGuideSlide`](#u-140d4c6bc0)<br>← [`renderActiveView`](#u-6086d07164) |
| <a id="u-efe0e5c969"></a>L1290–1300 | 回调 | ↳ `GUIDE_SLIDES.map(fn) callback(slide, index)` | 生成一张轮播 `<article class="guide-slide">`：徽标、标题、描述、带 `data-slide-index` 的 CTA 按钮（`.guide-slide-btn`）和右侧的装饰印刷图案 `.guide-slide-print`（内联 SVG）。按钮点击由 `refs.guideTrack` 的委托处理：`slide.action` 为 `'draw'` 或 `'market'` 时跳到对应视图，否则 `openGuideInfo`。 |  |
| <a id="u-5c11e51c42"></a>L1302–1304 | 回调 | ↳ `GUIDE_SLIDES.map(fn) callback(_, index)` | 为每张轮播生成一个 `<span class="guide-dot" data-guide-dot>` 指示点；带 `aria-hidden`，只做展示，不可点击。 |  |
| <a id="u-69b1b0ac8f"></a>L1306–1312 | 回调 | ↳ `GUIDE_NOTICES.map(fn) callback(notice, index)` | 生成公告列表的一行 `<button class="notice-row" data-notice-index>`：类型标签、标题、日期。点击由 `refs.noticeList` 的委托按下标取 `GUIDE_NOTICES` 并打开 `openGuideInfo`。 |  |
| <a id="u-67f5816824"></a>L1314–1320 | 回调 | ↳ `GUIDE_EVENTS.map(fn) callback(event, index)` | 生成一张活动卡 `<button class="event-card" data-event-index>`：徽标、标题、活动期 `event.period`。点击由 `refs.eventList` 的委托按下标取 `GUIDE_EVENTS` 并打开 `openGuideInfo`。 |  |
| <a id="u-6086d07164"></a>L1325–1336 | 函数 | `renderActiveView()` | 函数 renderActiveView：按当前 S.view 渲染主视图——市场调 marketView.show()，农庄直接跳转到独立子目录页面 ./farm/，攻略渲染并显示首页视图，我的/仓库/图鉴分别调用对应渲染函数，其余默认渲染抽卡页；无存档时不执行。 | → [`renderGuideView`](#u-4a1f2a9a07) [`renderMeView`](#u-c3dbe1635a) [`renderInventoryView`](#u-2ee920a86e) [`renderCollectionView`](#u-00bed4ec3b) [`renderDrawView`](#u-2d61e3a42d)<br>← [`onSaved`](#u-2e134fc979) [`paintView`](#u-3d169abdf8) [`refreshState`](#u-8f2aada71d) [`performDraw`](#u-c2bf3c6dcf) [`openAutoSellModal`](#u-1b8f66b865) [`openBindModal`](#u-20ba61aee4) …+1 |
| <a id="u-5752f12191"></a>L1339–1363 | 函数 | `setView(view, { after, quiet = false } = {})` | 函数 setView：切换主视图——若切到农庄则直接跳转独立农庄子页面；否则更新当前视图与顶部/底部导航高亮和滑块位置、记录二级页来源返回路径，并通过过渡动画执行视图重绘（quiet 或原地切换时不播过渡）。 | → [`tabOf`](#u-18e999a398) [`swap`](#u-e88f948bdd) [`glide`](#u-e6cf71f419) [`orderOf`](#u-0fe1c36a7f)<br>← [`showGame`](#u-7fe91a5563) [`initEvents`](#u-b7895d766f) [`handleBack`](#u-a256038914) [`openMarket`](#u-2c6bf2f1e7) [`openView`](#u-cd4ba446a7) |
| <a id="u-18e999a398"></a>L1345 | 函数 | ↳ `tabOf(name)` | 页面属于导航栏的哪一项：仓库和图鉴归「我的」，其余就是自己。 | ← [`setView`](#u-5752f12191) [`orderOf`](#u-0fe1c36a7f) |
| <a id="u-0fe1c36a7f"></a>L1346 | 函数 | ↳ `orderOf(name)` | 页面在导航栏里的次序，用来判断过渡往哪边滑。 | → [`tabOf`](#u-18e999a398)<br>← [`setView`](#u-5752f12191) |
| <a id="u-c1de0819fe"></a>L1346 | 回调 | 　↳ `refs.navLinks.findIndex(fn) callback(link)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e88f948bdd"></a>L1355–1360 | 函数 | ↳ `swap()` | 过渡里真正换内容的一步：画出新页面并执行 `after`。过渡会晚一帧，所以先确认目标页没再变、也没退出登录。 | → [`paintView`](#u-3d169abdf8) [`after`](#u-bb35fe7a75)<br>← [`setView`](#u-5752f12191) |
| <a id="u-3d169abdf8"></a>L1365–1380 | 函数 | `paintView(view)` | 真正换页面内容：离开抽卡页时关掉抽卡确认框、停下待机盒子并收起结果面板；切换各 `#view-*` 容器的 `hidden`，停掉离开的股市、农庄和首页的轮询，切换 `body` 的 `view-draw` 类，然后 `renderActiveView()` 并把 `.content` 滚回顶部。 | → [`closeDrawConfirm`](#u-739973f48f) [`renderActiveView`](#u-6086d07164)<br>← [`swap`](#u-e88f948bdd) |
| <a id="u-7fe91a5563"></a>L1382–1394 | 函数 | `showGame()` | 从启动/登录界面切到游戏主界面：隐藏 `#boot`、`#entry`，显示 `#game`，给 `body` 加 `game-open`、给 `<html>` 加 `game-locked`，`applyTheme(S.theme, false)`（不写 `localStorage`），关闭余额浮层和弹窗，`S.busy = false`，再 `renderHeader()` 与 `setView(S.view \|\| 'draw', { quiet: true })`。只被 `loadSession` 调用。 | → [`applyTheme`](#u-2d2e5ade55) [`closeBalancePopover`](#u-2b3c9a129c) [`closeModal`](#u-95348e2ec8) [`renderHeader`](#u-07792b45e7) [`setView`](#u-5752f12191)<br>← [`loadSession`](#u-4430d9005b) |
| <a id="u-fe5257774f"></a>L1396–1426 | 函数 | `showEntry(error = '')` | 回到登录入口页并清空会话态：`S.state = null`、调 `marketView.reset()` 停止轮询并清空股市数据、调 `farmView.reset()` 清空农庄、调 `homeView.hide()` 停止首页轮询、调 `drawStage.hide()` 停下抽卡页的待机盒子、`S.busy = false`，清 `S.lastResults`/`S.lastCost`/`S.resultsOpen`/`S.pendingDraw`，`S.subReturnView` 复位为 `'me'`，关闭抽卡确认框、退出全屏（`leaveFullscreenForEntry`），关闭余额浮层与弹窗，显示 `#entry`、隐藏 `#boot`/`#game`，移除 `game-open`/`view-draw`/`game-locked` 类；明暗沿用当前主题。认证模式重置为登录、清空密码与确认密码框并恢复提交/游客按钮；`error` 非空时显示在 `#authError`，为空且用的是鼠标时才聚焦邮箱输入框（手机上会弹键盘）。被 `handleApiError` 的 401 分支、`performDraw` 的 401 分支、`logout`、注销游客成功后和 `boot` 调用。 | → [`closeDrawConfirm`](#u-739973f48f) [`leaveFullscreenForEntry`](#u-5d0ef4f79b) [`closeBalancePopover`](#u-2b3c9a129c) [`closeModal`](#u-95348e2ec8) [`setAuthMode`](#u-5e9b838228)<br>← [`openDeleteGuestModal`](#u-baa425d83f) [`logout`](#u-3fee276431) [`handleApiError`](#u-cb445562a8) [`performDraw`](#u-c2bf3c6dcf) [`boot`](#u-0925bce023) |
| <a id="u-5e9b838228"></a>L1428–1439 | 函数 | `setAuthMode(mode)` | 切换登录/注册页签：只有传入 `'register'` 才进入注册态，其余一律归为 `'login'` 并写入 `S.authMode`。同步两个 tab 的 `active`/`aria-selected`、确认密码行 `#authConfirmWrap` 的显隐、提交按钮文字（「注册」/「登录」）、密码框的 `autocomplete`（`new-password`/`current-password`），并清空 `#authError`。 | ← [`showEntry`](#u-fe5257774f) [`initEvents`](#u-b7895d766f) |
| <a id="u-4430d9005b"></a>L1441–1457 | 函数 | `async loadSession()` | 登录或游客进入成功后的会话装载：`api('state', {})` 拉取存档并 `applyServerState`，`S.catalog` 为空时再 `loadCatalog()`；随后复位卡池选择、上次抽卡结果、待确认抽卡、图鉴筛选（`S.collectionIssue = '0'`、`S.collectionSelectBuilt = false`）等 UI 状态，把 `S.view` 设为 `'guide'`、`S.guideSlide` 设为 0，最后 `showGame()`。接口或卡表加载失败会把异常抛给调用方（`submitAuth`、`enterGuest`、`boot`）。 | → [`api`](#u-ae78fde3ef) [`applyServerState`](#u-32606e0b13) [`loadCatalog`](#u-c0ce6b96d2) [`showGame`](#u-7fe91a5563)<br>← [`submitAuth`](#u-555fb9a919) [`enterGuest`](#u-f1f92b45b3) [`boot`](#u-0925bce023) |
| <a id="u-9975681198"></a>L1459–1515 | 函数 | `openRecoverModal()` | 打开「找回密码」弹窗：表单 `#recoverForm` 含原注册邮箱、一次性恢复码（`RIPR` 开头，文案说明由站主核实后私发、2 小时内有效、重设后所有设备退出登录）、新密码与确认密码；取消按钮绑 `closeModal`，并注册 `submit` 回调。绑定在登录页 `#recoverLink` 的点击上。 | → [`openModal`](#u-89aec4e8f4) [`api`](#u-ae78fde3ef) [`closeModal`](#u-95348e2ec8) [`showToast`](#u-75521c433c) |
| <a id="u-6bfacb391d"></a>L1481–1514 | 回调 | ↳ `async form.addEventListener('submit') callback(event)` | 找回密码表单提交：恢复码去掉空白和 `-` 后转大写，必须匹配 `/^RIPR[A-Z0-9]{28}$/`；新密码按码点计至少 8 个字符且两次一致，否则在 `#recoverError` 提示并返回。通过后调用 `api('reset_password', { email, code, password })`，成功则关弹窗、把邮箱回填到 `#authEmail`、toast「密码已重置，请使用新密码登录。」并聚焦密码框；失败显示 `error.message` 并重新启用提交按钮。 |  |
| <a id="u-555fb9a919"></a>L1517–1559 | 函数 | `async submitAuth(event)` | 登录/注册表单 `#authForm` 的 `submit` 处理：校验邮箱和密码非空，注册态还要求两次密码一致且不少于 8 个字符。登录走 `api('login', { email, password })` 后 `loadSession()`；注册则先 `api('guest', {})` 取得本机游客存档（服务端对该设备已有的未绑定游客存档直接复用，没有才新建）并 `applyServerState`，再 `api('register', { email, password, player: guest.player })` 把这份存档绑定为账号，然后 `loadSession()`，并提示绑定的是本机已有的游客存档，或这台设备已领过新手缘元。期间 `S.busy = true` 并禁用提交按钮，失败信息写入 `#authError`（登录失败还会把 `S.state` 清空，注册失败则 `S.state` 仍是已取得的游客状态），`finally` 复位 `S.busy` 与按钮。 | → [`api`](#u-ae78fde3ef) [`loadSession`](#u-4430d9005b) [`applyServerState`](#u-32606e0b13) [`showToast`](#u-75521c433c) |
| <a id="u-f8ed355de4"></a>L1561 | const | `NO_STARTER` | 同一台设备再开新存档时的提示文案：新手缘元只发一次，新存档从 0 开始。 |  |
| <a id="u-f1f92b45b3"></a>L1563–1576 | 函数 | `async enterGuest()` | 「游客进入」按钮 `#guestButton` 的处理：用 `S.busy` 防重入并禁用按钮，`api('guest', {})` 取得本机游客存档后 `loadSession()`；这台设备已领过新手缘元时提示 `NO_STARTER`。失败时复位 `S.busy`、恢复按钮，把 `error.message`（缺省「游客进入失败。」）写入 `#authError`；成功路径的 `S.busy` 由 `loadSession`/`showGame` 复位。 | → [`api`](#u-ae78fde3ef) [`loadSession`](#u-4430d9005b) [`showToast`](#u-75521c433c) |
| <a id="u-baa425d83f"></a>L1578–1627 | 函数 | `openDeleteGuestModal()` | 打开「注销游客账号」二次确认弹窗，展示将被永久删除的 `玩家 ${S.state.player}` 及存档不可恢复、新存档从 0 缘元开始的说明，并绑定取消与确认按钮。若 `S.state.account.registered` 为真则只 toast「正式账号不支持自助注销。」不弹窗；由菜单里的 `#deleteGuestButton` 触发。 | → [`showToast`](#u-75521c433c) [`openModal`](#u-89aec4e8f4) [`esc`](#u-f9bf37d13e) [`api`](#u-ae78fde3ef) [`closeModal`](#u-95348e2ec8) [`showEntry`](#u-fe5257774f) …+1<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-67fe315d28"></a>L1603–1626 | 回调 | ↳ `async confirm.addEventListener('click') callback()` | 确认注销游客：`S.busy` 防重入并禁用两个按钮，调用 `api('delete_guest', {})`；成功后关弹窗、`showEntry()` 回登录页并 toast「游客账号已注销…」。失败时恢复按钮，`error.status === 401` 则关弹窗交给 `handleApiError`（回登录页），其他错误显示在 `#deleteGuestError`。 |  |
| <a id="u-3fee276431"></a>L1629–1640 | 函数 | `async logout()` | 退出登录（菜单 `#logoutButton`）：`S.busy` 防重入，`api('logout')` 的失败被 `.catch` 吞掉；`finally` 中无论结果都清空 `S.state`、`showEntry()` 回登录页并 toast「已退出账号。」。 | → [`api`](#u-ae78fde3ef) [`showEntry`](#u-fe5257774f) [`showToast`](#u-75521c433c) |
| <a id="u-0179a8baf1"></a>L1633 | 回调 | ↳ `api('logout').catch(fn) callback()` | （内联小回调） |  |
| <a id="u-89aec4e8f4"></a>L1642–1646 | 函数 | `openModal(title, html)` | 通用弹窗打开：`title` 以 `textContent` 写入 `#modalTitle`，`html` 原样写入 `#modalBody` 的 `innerHTML`（调用方负责转义），再移除 `#modal` 的 `hidden`。概率表、自动售卖、绑定、找回密码、注销游客、展示选择、引导说明等弹窗共用这一个容器，后打开的会覆盖前一个。 | ← [`openShowcasePicker`](#u-513be8b08d) [`openGuideInfo`](#u-1b6d617467) [`render`](#u-6a24674470) [`openGuideMore`](#u-b99f6ece0a) [`openRecoverModal`](#u-9975681198) [`openDeleteGuestModal`](#u-baa425d83f) …+3 |
| <a id="u-95348e2ec8"></a>L1648–1652 | 函数 | `closeModal()` | 隐藏 `#modal` 并清空 `#modalBody` 的 `innerHTML`（其中临时绑定的监听随节点一并丢弃）；`refs.modal` 不存在时安全返回。被弹窗关闭按钮、遮罩点击、Esc、各弹窗的取消/完成路径以及 `showGame`/`showEntry` 调用。 | ← [`saveShowcase`](#u-031e485d82) [`showGame`](#u-7fe91a5563) [`showEntry`](#u-fe5257774f) [`openRecoverModal`](#u-9975681198) [`openDeleteGuestModal`](#u-baa425d83f) [`openAutoSellModal`](#u-1b8f66b865) …+3 |
| <a id="u-cb445562a8"></a>L1654–1660 | 函数 | `handleApiError(error, { showEntryOn401 = true } = {})` | 统一的接口错误出口：`error.status === 401` 且 `showEntryOn401` 为真（默认）时调用 `showEntry(error.message \|\| '登录已过期，请重新登录。')` 回登录页；否则用 `showToast(…, 'error')` 显示 `error.message`，缺省文案「操作失败，请稍后再试。」。`performDraw` 以 `showEntryOn401: false` 调用，因为它已自行处理 401。 | → [`showEntry`](#u-fe5257774f) [`showToast`](#u-75521c433c)<br>← [`saveShowcase`](#u-031e485d82) [`openWelfare`](#u-d0dc8276ce) [`render`](#u-6a24674470) [`openDeleteGuestModal`](#u-baa425d83f) [`refreshState`](#u-8f2aada71d) [`performDraw`](#u-c2bf3c6dcf) …+3 |
| <a id="u-8f2aada71d"></a>L1662–1671 | 函数 | `async refreshState()` | 重新调用 `api('state', {})` 拉取存档，`applyServerState` 后 `renderHeader()` 并 `renderActiveView()`；失败交给 `handleApiError`（401 会回登录页）。`S.state` 为空时不执行；被每日卡池轮换倒计时归零（`updateRotationCountdown`）、`saveShowcase` 成功后以及抽卡遇到 409 时调用。 | → [`applyServerState`](#u-32606e0b13) [`api`](#u-ae78fde3ef) [`renderHeader`](#u-07792b45e7) [`renderActiveView`](#u-6086d07164) [`handleApiError`](#u-cb445562a8)<br>← [`updateRotationCountdown`](#u-4434e4905f) [`saveShowcase`](#u-031e485d82) [`performDraw`](#u-c2bf3c6dcf) |
| <a id="u-c2bf3c6dcf"></a>L1673–1740 | 函数 | `async performDraw(mode, extra = {})` | 异步函数 performDraw：执行一次抽卡请求——用 S.busy 防重复点击，向 draw 接口发送期号、模式与幂等请求编号（many 模式默认连抽 100 或指定数量），成功后更新本地存档与最近结果/花费并触发开盒动画或结果卡墙展示。 | → [`renderActions`](#u-0e6e742d2f) [`poolInfo`](#u-64030ecb99) [`requestId`](#u-286854ac52) [`api`](#u-ae78fde3ef) [`applyServerState`](#u-32606e0b13) [`renderHeader`](#u-07792b45e7) …+19<br>← [`confirmPendingDraw`](#u-6ee67c16d7) |
| <a id="u-af8a52dc90"></a>L1694–1725 | 回调 | ↳ `S.lastResults.map(fn) callback(result)` | 开盒动画数据映射回调：把每条抽卡结果整理为开盒舞台参数——若藏品带隐藏标记（hidden 1 或 2）则借用对应 :3/:4 材质卡面并以棱彩渲染（隐藏时普通 finish 置 0），附带稀有度、官方星级、名称、款式名、图片与立绘、钢印号和磨损种子。 |  |
| <a id="u-1b8f66b865"></a>L1742–1824 | 函数 | `openAutoSellModal()` | 函数 openAutoSellModal：打开自动售卖规则设置弹窗——从存档配置或默认值读取总开关、五档稀有度启用状态与保留磨损阈值（界面按 0–5 刻度显示即内部阈值乘 5）以及钢印号保护/重磨损保护/保留首件选项，渲染表单并绑定取消与保存事件。 | → [`openModal`](#u-89aec4e8f4) [`api`](#u-ae78fde3ef) [`requestId`](#u-286854ac52) [`applyServerState`](#u-32606e0b13) [`closeModal`](#u-95348e2ec8) [`renderHeader`](#u-07792b45e7) …+2<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-e48d3896e0"></a>L1754–1760 | 回调 | ↳ `TIERS.map(fn) callback(tier)` | 自动售卖规则行渲染回调：为每个稀有度档位生成一行表单控件——启用勾选框（data-as-enabled）与「保留磨损 &lt;」数值输入框（范围 0–5，步长 0.000001，显示值为内部阈值乘 5，0 时留空）。 |  |
| <a id="u-e83561ce52"></a>L1784–1823 | 回调 | ↳ `async body.querySelector('#asSave').addEventListener('click') cal…()` | 保存自动售卖按钮点击回调：收集总开关、钢印保护与各稀有度勾选状态，把界面 0–5 的磨损阈值除以 5 并钳制在 0–1 组成配置对象；开启总开关却未勾选任何档位时在弹窗报错拦截，否则调用 set_auto_sell 接口保存并刷新存档。 |  |
| <a id="u-58348a065e"></a>L1802 | 回调 | 　↳ `TIERS.some(fn) callback(tier)` | （内联小回调） |  |
| <a id="u-ba98a30f90"></a>L1826–1868 | 函数 | `openOddsModal()` | 函数 openOddsModal：打开当前选中卡池的概率表弹窗——用池内权重与各稀有度款数计算每张卡单抽概率并按官方 1–6 星汇总，展示卡池名称、每抽价格、特殊款式与隐藏款概率说明、各档默认款式名及钢印号分布规则。 | → [`getPoolCards`](#u-ecc7cd48f3) [`poolOdds`](#u-adda8fa2d4) [`officialStars`](#u-beedc66c82) [`cardProb`](#u-3e970cd706) [`formatPercent`](#u-383a0d1d72) [`starClass`](#u-75385c426e) …+5<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-5af79fe92c"></a>L1831 | 回调 | ↳ `TIERS.map(fn) callback(tier)` | （内联小回调） |  |
| <a id="u-862eb6f6ae"></a>L1831 | 回调 | 　↳ `poolCards.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3e970cd706"></a>L1832–1836 | 函数 | ↳ `cardProb(card)` | 箭头函数 cardProb：计算单款卡在当前卡池里的单抽出货概率——取该卡稀有度档位的总权重除以该稀有度在池内的款数（该款数大于 0 时），款数为 0 则返回 0。 | ← [`openOddsModal`](#u-ba98a30f90) |
| <a id="u-55fa5f9cca"></a>L1839 | 回调 | ↳ `poolCards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-73d36cbca8"></a>L1841 | 回调 | ↳ `group.reduce(fn) callback(sum, card)` | （内联小回调） |  |
| <a id="u-20ba61aee4"></a>L1870–1924 | 函数 | `openBindModal()` | 打开「绑定账号」弹窗：表单 `#bindForm` 含邮箱、密码、确认密码，用于把当前游客存档绑定为可用邮箱密码登录的账号；`S.state` 为空时不弹。由「我的」页 `#bindButton` 触发，该按钮只对未注册的游客显示。 | → [`openModal`](#u-89aec4e8f4) [`api`](#u-ae78fde3ef) [`applyServerState`](#u-32606e0b13) [`closeModal`](#u-95348e2ec8) [`renderHeader`](#u-07792b45e7) [`renderActiveView`](#u-6086d07164) …+1<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-d075b9c988"></a>L1890–1923 | 回调 | ↳ `async body.querySelector('#bindForm').addEventListener('submit') …(event)` | 绑定表单提交：校验邮箱和密码非空、两次密码一致、密码不少于 8 个字符，错误显示在 `#bindError`。通过后调用 `api('register', { email, password, player: S.state.player })`，再 `api('state', {})` 刷新存档，关弹窗、重绘头部与当前视图并 toast「账号已绑定。」；失败显示 `error.message`，`finally` 重新启用 `#bindSubmit`。 |  |
| <a id="u-2d43467fd8"></a>L1926–1935 | 函数 | `async maybeReloadAfterError()` | 异步的「出错后重新拉状态」辅助：`S.state` 为空直接返回，否则 POST `./api/state`，用 `applyServerState` 更新后调用 `renderHeader()` 和 `renderActiveView()`；请求失败被静默吞掉（保留原错误提示，不走 `handleApiError`）。目前仓库内没有任何调用点，属于遗留的未使用函数，功能与 `refreshState` 基本重复。 | → [`applyServerState`](#u-32606e0b13) [`api`](#u-ae78fde3ef) [`renderHeader`](#u-07792b45e7) [`renderActiveView`](#u-6086d07164) |
| <a id="u-192aa6a1de"></a>L1937–1958 | 函数 | `openDrawConfirm(mode, count = 1)` | 打开抽卡二次确认弹层 `#drawConfirm`：`S.state` 为空或 `S.busy` 时不动作；`mode === 'single'` 固定 1 抽，否则取 `count`（至少 1）。余额不足总价（`costFor()` × 抽数）时 toast「缘元不足，还差 N」，混盒池且 `mixedLeft()` 小于抽数时 toast「混盒池剩余次数不足。」并返回。校验通过后把 `{ mode, count }` 写入 `S.pendingDraw`，填写标题「抽 N 盒」、卡池名、消耗和抽完剩余，关闭余额气泡，显示弹层并聚焦 `#drawConfirmOk`，同时调 `preloadReveal()` 预取 3D 开盒的代码；由 `#singleBtn`、`#tenBtn`、`#manyBtn` 点击触发。 | → [`costFor`](#u-953a0dd033) [`showToast`](#u-75521c433c) [`mixedLeft`](#u-dad14befc5) [`poolName`](#u-e35b29381c) [`closeBalancePopover`](#u-2b3c9a129c) [`preloadReveal`](#u-d8757ed9a2)<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-739973f48f"></a>L1960–1963 | 函数 | `closeDrawConfirm()` | 关闭抽卡确认弹层：把 `S.pendingDraw` 置为 `null` 并给 `#drawConfirm` 加 `hidden` 类。被关闭/取消按钮、点击遮罩、Esc、`confirmPendingDraw`、`setView`（切到非 `draw` 视图时）和 `showEntry` 调用。 | ← [`paintView`](#u-3d169abdf8) [`showEntry`](#u-fe5257774f) [`confirmPendingDraw`](#u-6ee67c16d7) [`initEvents`](#u-b7895d766f) [`closeTopLayer`](#u-3a4dfa46ef) |
| <a id="u-6ee67c16d7"></a>L1965–1971 | 函数 | `confirmPendingDraw()` | `#drawConfirmOk` 的点击处理：取出 `S.pendingDraw`，为空或 `S.busy` 时返回；先 `closeDrawConfirm()`，再调用 `performDraw`——`mode === 'many'` 时传 `{ count: pending.count }`（十连/百连），否则 `performDraw(pending.mode)`（单抽），由后者 POST `./api/draw`。 | → [`closeDrawConfirm`](#u-739973f48f) [`performDraw`](#u-c2bf3c6dcf) |
| <a id="u-229af9fd8d"></a>L1973–1975 | 函数 | `nativeFullscreenElement()` | 返回当前浏览器原生全屏元素：`document.fullscreenElement \|\| document.webkitFullscreenElement \|\| null`，兼容 WebKit 前缀；全屏相关函数用它判断是否处于原生全屏。 | ← [`syncFullscreenUi`](#u-17347f1034) [`enterImmersive`](#u-cd2562e87a) [`leaveFullscreenForEntry`](#u-5d0ef4f79b) [`toggleFullscreen`](#u-61c8d880d6) |
| <a id="u-17347f1034"></a>L1977–1989 | 函数 | `syncFullscreenUi()` | 把全屏状态同步到界面：处于原生全屏时移除 `<html>` 的 `immersive` 类；原生全屏或沉浸模式任一生效就给 `<html>` 切上 `expanded-view` 类（供 CSS 调整顶栏等布局）；并更新 `#fullscreenButton` 的 `aria-pressed`、`aria-label`、`title`（「进入全屏」/「退出全屏」/「退出沉浸模式」）。在 `fullscreenchange`、`webkitfullscreenchange` 事件、`initEvents` 初始化以及各全屏切换函数末尾调用。 | → [`nativeFullscreenElement`](#u-229af9fd8d)<br>← [`enterImmersive`](#u-cd2562e87a) [`exitImmersive`](#u-b39d4b3033) [`leaveFullscreenForEntry`](#u-5d0ef4f79b) [`toggleFullscreen`](#u-61c8d880d6) [`initEvents`](#u-b7895d766f) |
| <a id="u-cd2562e87a"></a>L1991–1996 | 函数 | `enterImmersive()` | 原生全屏不可用或请求失败时的降级方案：若已处于原生全屏或 `<html>` 已有 `immersive` 类则不动作；否则给 `<html>` 加 `immersive` 类（纯 CSS 的伪全屏布局），调用 `syncFullscreenUi()` 并 toast「浏览器未开启全屏，已切换到沉浸模式。再点一次可退出。」。 | → [`nativeFullscreenElement`](#u-229af9fd8d) [`syncFullscreenUi`](#u-17347f1034) [`showToast`](#u-75521c433c)<br>← [`toggleFullscreen`](#u-61c8d880d6) [`initEvents`](#u-b7895d766f) |
| <a id="u-b39d4b3033"></a>L1998–2001 | 函数 | `exitImmersive()` | 退出沉浸模式：移除 `<html>` 的 `immersive` 类并调用 `syncFullscreenUi()`。由 `toggleFullscreen`（沉浸模式下再次点击全屏按钮）和全局 Esc 处理调用。 | → [`syncFullscreenUi`](#u-17347f1034)<br>← [`toggleFullscreen`](#u-61c8d880d6) [`initEvents`](#u-b7895d766f) |
| <a id="u-5d0ef4f79b"></a>L2003–2015 | 函数 | `leaveFullscreenForEntry()` | 回到登录入口页时强制收起全屏：移除 `<html>` 的 `immersive` 类，若处于原生全屏则尽力调用 `document.exitFullscreen` / `webkitExitFullscreen`（同步异常和 Promise 拒绝都被吞掉），最后 `syncFullscreenUi()`。只被 `showEntry` 调用。 | → [`nativeFullscreenElement`](#u-229af9fd8d) [`syncFullscreenUi`](#u-17347f1034)<br>← [`showEntry`](#u-fe5257774f) |
| <a id="u-e37cd5d94c"></a>L2009 | 回调 | ↳ `result.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-61c8d880d6"></a>L2017–2043 | 函数 | `async toggleFullscreen()` | `#fullscreenButton` 的点击处理（async），用模块级标志 `fullscreenPending` 防止重入。已在沉浸模式则 `exitImmersive()`；要进入全屏但缺少 `requestFullscreen`/`exitFullscreen`（含 `webkit` 前缀）或 `document.fullscreenEnabled === false` 时降级为 `enterImmersive()`；否则对 `document.documentElement` 进入或退出原生全屏。进入失败时降级到沉浸模式，退出失败且仍在全屏时 toast「请用系统返回键或 Esc 退出全屏。」，`finally` 中复位标志并 `syncFullscreenUi()`。 | → [`exitImmersive`](#u-b39d4b3033) [`nativeFullscreenElement`](#u-229af9fd8d) [`enterImmersive`](#u-cd2562e87a) [`showToast`](#u-75521c433c) [`syncFullscreenUi`](#u-17347f1034) |
| <a id="u-b7895d766f"></a>L2045–2274 | 函数 | `initEvents()` | 一次性绑定整个页面的事件，只在 `boot()` 中调用一次。覆盖：登录/注册页签与表单提交、游客进入、找回密码；全屏按钮与 `fullscreenchange` 系列事件；抽卡结果 `#results`、仓库 `#inventoryList`、图鉴 `#collectionGrid`、展示位 `#collectionShowcase` 的事件委托；抽卡确认弹层；余额气泡、主题切换（「我的」页与登录页各一个，没自己选过时还跟随系统明暗变化）、导航栏、「我的」页各行与二级页返回按钮；首页轮播的指针拖拽翻页；公告/活动列表；卡池按钮、单抽/十连/百连、自动售卖、概率、本池图鉴入口 `#drawCodexBtn`（把图鉴切到当前卡池再打开）、绑定账号、删除游客、退出登录；通用模态框与全局 Esc。同时启动两个永不清除的 `setInterval`（每 5500ms 轮播自动翻页、每 1000ms 调 `updateRotationCountdown` 刷新卡池轮换倒计时）；函数体内还定义了局部函数 `openResultViewer`（打开某条抽卡结果的 3D 检视器）和 `endGuideDrag`（结束轮播拖拽并决定翻到哪张）。 | → [`setAuthMode`](#u-5e9b838228) [`enterImmersive`](#u-cd2562e87a) [`syncFullscreenUi`](#u-17347f1034) [`setView`](#u-5752f12191) [`openResultViewer`](#u-faaeb1dbad) [`openInventoryViewer`](#u-436932c2cc) …+26<br>← [`boot`](#u-0925bce023) |
| <a id="u-18561e2f21"></a>L2046 | 回调 | ↳ `refs.authLoginTab.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-094bb93437"></a>L2047 | 回调 | ↳ `refs.authRegisterTab.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-e4beae0068"></a>L2055–2057 | 回调 | ↳ `document.addEventListener('webkitfullscreenerror') callback(event)` | `document` 的 `webkitfullscreenerror` 回调：出错目标是 `document.documentElement` 或 `document` 时调用 `enterImmersive()`，即 WebKit 拒绝全屏请求后自动降级到沉浸模式。 |  |
| <a id="u-faaeb1dbad"></a>L2060–2072 | 函数 | ↳ `openResultViewer(index)` | `initEvents` 内的局部函数：按下标取 `S.lastResults[index]`，用 `result.key` 在 `S.cardMap` 查卡牌，然后 `openItemViewer(card, result.drawn, …)` 打开 3D 通行证查看器。`result.auto_sold > 0` 时传 `owned: false` 且备注「本张开出后已自动售卖」，否则不带备注；`boxLabel` 为「第 N 抽」（取 `draw_number`，缺省 1）。结果或卡牌不存在时静默返回。 | → [`openItemViewer`](#u-8119546c17)<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-10ea522caf"></a>L2074 | 回调 | ↳ `refs.drawWarehouseBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-a56d0a7018"></a>L2075–2078 | 回调 | ↳ `refs.results.addEventListener('click') callback(event)` | `#results`（抽卡结果列表）的点击委托：点中 `.pass-tile` 时用其 `data-result-index` 调 `openResultViewer` 打开该结果的 3D 查看器。 |  |
| <a id="u-d35203faee"></a>L2079–2085 | 回调 | ↳ `refs.results.addEventListener('keydown') callback(event)` | `#results` 的 `keydown` 委托（键盘可达性）：焦点在 `.pass-tile` 上按 `Enter` 或空格时 `preventDefault()` 并调用 `openResultViewer(Number(card.dataset.resultIndex))`，其他按键忽略。 |  |
| <a id="u-2486555845"></a>L2086–2089 | 回调 | ↳ `refs.inventoryList.addEventListener('click') callback(event)` | `#inventoryList`（仓库列表）的点击委托：点中 `.pass-tile` 时用其 `data-instance-id` 调 `openInventoryViewer`。 |  |
| <a id="u-0c4f7e3192"></a>L2090–2096 | 回调 | ↳ `refs.inventoryList.addEventListener('keydown') callback(event)` | `#inventoryList` 的 `keydown` 委托：焦点在 `.pass-tile` 上按 `Enter` 或空格时 `preventDefault()` 并调用 `openInventoryViewer(card.dataset.instanceId)`。 |  |
| <a id="u-78d9ee7bcd"></a>L2097–2100 | 回调 | ↳ `refs.collectionGrid.addEventListener('click') callback(event)` | `#collectionGrid`（图鉴网格）的点击委托：点中形态按钮 `.dex-form` 时以其 `data-card-key` 调 `openCodexFormViewer`（有持有实例则展示成色最好的一张，否则以「图鉴预览」方式打开）。 |  |
| <a id="u-6d379f6a5d"></a>L2101–2110 | 回调 | ↳ `refs.collectionShowcase.addEventListener('click') callback(event)` | `#collectionShowcase`（图鉴页展示位面板）的点击委托，按最近的 `[data-showcase-action]` 分发：`view`→`openShowcaseViewer()`，`pick`→`openShowcasePicker()`，`share`→`copyShowcaseLink()`，`reset`→`saveShowcase(null)`（POST `./api/showcase` 恢复自动展示），`draw`→`setView('draw')`。 |  |
| <a id="u-c1368d7ee1"></a>L2112 | 回调 | ↳ `button.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-8cd8108c8b"></a>L2116–2118 | 回调 | ↳ `refs.drawConfirm.addEventListener('click') callback(event)` | `#drawConfirm` 的点击回调：仅当 `event.target` 就是遮罩层本身时调用 `closeDrawConfirm()`，点击弹层内部内容不会关闭。 |  |
| <a id="u-b8263509a9"></a>L2120 | 回调 | ↳ `refs.balanceButton.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-18b013e35f"></a>L2123–2125 | 回调 | ↳ `systemDark.addEventListener('change') callback()` | 系统明暗变了：玩家没自己选过主题就跟着换，不写进存储。 |  |
| <a id="u-3d3da06369"></a>L2126–2128 | 回调 | ↳ `document.addEventListener('click') callback(event)` | `document` 级点击回调：点击位置不在 `#balanceWrap` 内时调用 `closeBalancePopover()`，实现余额气泡「点外部即关闭」。 |  |
| <a id="u-a0379b6076"></a>L2130–2132 | 回调 | ↳ `refs.navLinks.forEach(fn) callback(link)` | 遍历导航栏的 `.tab-link`，点击时切换到对应视图。 |  |
| <a id="u-67c5952e6d"></a>L2131 | 回调 | 　↳ `link.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-2da7adc7bc"></a>L2133–2141 | 回调 | ↳ `refs.viewMe.addEventListener('click') callback(event)` | 「我的」页点击委托：带 `data-view` 的行切换视图，带 `data-action` 的行分别打开编辑资料、签到与低保、自动售卖、概率表弹窗，`app` 一行交给 `updater.open()` 下载安装包或检查更新。 |  |
| <a id="u-292023339e"></a>L2143–2155 | 函数 | ↳ `endGuideDrag(cancelled, event)` | 首页轮播拖拽的收尾函数（`initEvents` 内的局部箭头函数）。没有进行中的 `guideDrag` 或传入事件的 `pointerId` 不匹配时忽略；否则清空 `guideDrag`、移除 `.guide-carousel` 的 `dragging` 类。未取消且拖拽已激活时：位移 `\|dx\|` 达到 `Math.max(42, 视口宽度 × 0.14)` 就向左拖翻下一张、向右拖翻上一张，并把 `guideAutoHoldUntil` 设为当前时间 +6500ms 以暂停自动轮播；最后 `showGuideSlide(target)` 翻页或回弹归位。 | → [`showGuideSlide`](#u-140d4c6bc0)<br>← [`initEvents`](#u-b7895d766f) |
| <a id="u-437f171e09"></a>L2156–2168 | 回调 | ↳ `refs.guideViewport.addEventListener('pointerdown') callback(event)` | `.guide-carousel-viewport` 的 `pointerdown` 回调：仅在已登录（`S.state`）、`S.view === 'guide'` 且没有进行中拖拽时开始记录；忽略鼠标非左键以及落在 `button, a` 上的按下（保留按钮点击）。初始化模块级 `guideDrag = { id, startX, startY, dx: 0, width, active: false }`，其中 `width` 取视口的 `getBoundingClientRect().width`。 |  |
| <a id="u-15649c2ca4"></a>L2169–2186 | 回调 | ↳ `window.addEventListener('pointermove') callback(event)` | `window` 的 `pointermove` 回调（以 `{ passive: false }` 注册）：只处理与 `guideDrag.id` 匹配的指针。拖拽未激活时，纵向位移大于横向且超过 10px 判定为页面滚动并 `endGuideDrag(true, event)` 取消；横向不足 6px 不处理，达到后置 `drag.active = true` 并给 `.guide-carousel` 加 `dragging` 类。激活后更新 `drag.dx`，把 `#guideTrack` 的 `transform` 设为 `translateX(calc(-当前页×100% + dx px))` 实现跟手，并在事件可取消时 `preventDefault()`。 |  |
| <a id="u-3a7373100a"></a>L2187–2192 | 回调 | ↳ `window.addEventListener('pointerup') callback(event)` | `window` 的 `pointerup` 回调：对匹配 `guideDrag.id` 的指针用抬起位置更新最终 `drag.dx`，再调用 `endGuideDrag(false, event)` 结算是否翻页。 |  |
| <a id="u-7ab986fb23"></a>L2193–2195 | 回调 | ↳ `window.addEventListener('pointercancel') callback(event)` | `window` 的 `pointercancel` 回调：指针与当前 `guideDrag` 匹配时调用 `endGuideDrag(true, event)` 取消拖拽并让轮播回到当前页。 |  |
| <a id="u-484dec6874"></a>L2196–2198 | 回调 | ↳ `window.addEventListener('blur') callback()` | `window` 的 `blur` 回调：窗口失焦时若有进行中的轮播拖拽，就 `endGuideDrag(true)` 取消，避免拖拽状态卡住。 |  |
| <a id="u-565059bae1"></a>L2199–2206 | 回调 | ↳ `refs.guideTrack.addEventListener('click') callback(event)` | `#guideTrack` 的点击委托：点中带 `data-slide-index` 的轮播按钮后取 `GUIDE_SLIDES[index]`；`slide.action` 有值时 `setView(slide.action)` 跳到对应视图，否则 `openGuideInfo(slide.title, slide.detail \|\| slide.desc)` 弹出说明模态框。 |  |
| <a id="u-fa6a674a52"></a>L2207–2212 | 回调 | ↳ `refs.noticeList.addEventListener('click') callback(event)` | `#noticeList` 的点击委托：按 `data-notice-index` 取 `GUIDE_NOTICES` 中的公告，调用 `openGuideInfo` 弹出标题为「`kind` · `title`」、正文为 `notice.detail` 的详情。 |  |
| <a id="u-e8b95627c9"></a>L2213–2219 | 回调 | ↳ `refs.eventList.addEventListener('click') callback(event)` | `#eventList` 的点击委托：按 `data-event-index` 取 `GUIDE_EVENTS` 中的活动，`action` 为 `welfare` 时调用 `openWelfare`，其余调用 `openGuideInfo` 展示 `period` 与 `detail`。 |  |
| <a id="u-1271b267cc"></a>L2223–2228 | 回调 | ↳ `window.setInterval(fn) callback()` | 每 5500ms 触发一次的首页轮播自动翻页回调：仅当已登录且 `S.view === 'guide'`、没有进行中的拖拽、当前时间已过 `guideAutoHoldUntil`、且 `#modal` 未打开时，调用 `showGuideSlide(S.guideSlide + 1)`（内部取模循环）。定时器从不清除。 |  |
| <a id="u-73c4661f47"></a>L2231–2235 | 回调 | ↳ `refs.poolList.addEventListener('click') callback(event)` | `#poolList` 的点击委托：点中 `button[data-series]` 卡池页签时调用 `selectPool(Number(button.dataset.series))`（`0` 为混盒池，其余为每日精选的期号）。 |  |
| <a id="u-68c5ff7975"></a>L2237 | 回调 | ↳ `refs.singleBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-a766fe2225"></a>L2238 | 回调 | ↳ `refs.tenBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-c538c4329a"></a>L2239 | 回调 | ↳ `refs.manyBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-977af7595e"></a>L2243–2247 | 回调 | ↳ `refs.drawCodexBtn.addEventListener('click') callback()` | `#drawCodexBtn`（抽卡页的图鉴入口）点击回调：把 `S.collectionIssue` 设为当前卡池期号 `String(S.selectedSeries)`，置 `S.collectionSelectBuilt = false` 让期号下拉重建并选中该期，然后 `setView('collection')`。 |  |
| <a id="u-769b6f2ab1"></a>L2249–2251 | 回调 | ↳ `refs.bindButton.addEventListener('click') callback()` | `#bindButton` 点击回调：用 `openBindModal()` 打开游客绑定邮箱账号的弹窗。 |  |
| <a id="u-7db65a9aca"></a>L2252–2254 | 回调 | ↳ `refs.deleteGuestButton.addEventListener('click') callback()` | `#deleteGuestButton` 点击回调：用 `openDeleteGuestModal()` 打开删除游客存档的确认弹窗。 |  |
| <a id="u-f70b3b9f36"></a>L2257–2260 | 回调 | ↳ `refs.collectionIssue.addEventListener('change') callback()` | `#collectionIssue` 下拉框的 `change` 回调：把选中值写入 `S.collectionIssue`（`'0'` 表示全部来源）并调用 `renderCollectionView()` 按期号重新渲染图鉴。 |  |
| <a id="u-02473703a1"></a>L2263–2265 | 回调 | ↳ `refs.modal.addEventListener('click') callback(event)` | `#modal` 的点击回调：仅当 `event.target` 是遮罩层本身时调用 `closeModal()`（隐藏并清空 `#modalBody`），点击弹窗内容不关闭。 |  |
| <a id="u-97355c0265"></a>L2266–2273 | 回调 | ↳ `document.addEventListener('keydown') callback(event)` | `document` 级 `keydown` 回调，只处理 `Escape`：先用 `closeTopLayer` 关掉最上面的一层；没有可关的且处于沉浸模式时，`preventDefault()` 后 `exitImmersive()`。 |  |
| <a id="u-3a4dfa46ef"></a>L2277–2285 | 函数 | `closeTopLayer()` | 关掉最上面的一层并返回是否关了：依次检查抽卡确认框、通用弹窗、余额浮层、股市（下单抽屉、全屏图表、手机上的个股详情）、农庄串门、抽卡结果面板。Esc 和返回键共用。 | → [`closeDrawConfirm`](#u-739973f48f) [`closeModal`](#u-95348e2ec8) [`closeBalancePopover`](#u-2b3c9a129c) [`closeDrawResults`](#u-e2c9018542)<br>← [`initEvents`](#u-b7895d766f) [`handleBack`](#u-a256038914) |
| <a id="u-a256038914"></a>L2288–2299 | 函数 | `handleBack()` | 返回的统一处理，安卓 APP 的返回键（挂在 `window.arkBack` 上）和浏览器后退（`catchBrowserBack`）都走这里：依次关闭 3D 检视器、点开盒动画的 `.rv-skip`（第一次跳过，第二次关闭）、关掉最上面的一层，再从二级页回到来源页、从其他页回到首页。返回 `false` 表示已在首页或未登录，由 APP 或浏览器自己处理。 | → [`closeCardViewer`](#u-cc7927289b) [`closeTopLayer`](#u-3a4dfa46ef) [`setView`](#u-5752f12191)<br>← [`catchBrowserBack`](#u-7d7ea56497) |
| <a id="u-7d7ea56497"></a>L2305–2318 | 函数 | `catchBrowserBack()` | 让手机浏览器的后退手势先走 `handleBack`：登录后第一次点击时往历史里压一条记录，后退时拦下来处理，处理了就再压一条，没处理就让下一次后退真正离开。APP 里由外壳处理返回，不启用。 | → [`handleBack`](#u-a256038914) [`arm`](#u-abc4c30384)<br>← [`boot`](#u-0925bce023) |
| <a id="u-abc4c30384"></a>L2307–2311 | 函数 | ↳ `arm()` | 往浏览器历史里压一条记录，已经压过就跳过。 | ← [`catchBrowserBack`](#u-7d7ea56497) |
| <a id="u-d2a8136a9d"></a>L2312–2315 | 回调 | ↳ `window.addEventListener('popstate') callback()` | 浏览器后退时触发：交给 `handleBack`，处理了就重新压一条记录。 |  |
| <a id="u-361a6f9555"></a>L2317 | 回调 | ↳ `document.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-e2c9018542"></a>L2320–2323 | 函数 | `closeDrawResults()` | 关闭抽卡结果面板：置 `S.resultsOpen = false` 并给 `#drawResultsPanel` 加 `hidden` 类，不清空 `S.lastResults`。由 `#drawResultsClose` 点击和全局 Esc 调用。 | ← [`closeTopLayer`](#u-3a4dfa46ef) |
| <a id="u-67fb7e90a3"></a>L2325–2346 | 函数 | `async cleanupLegacyWorkers()` | 函数 cleanupLegacyWorkers：尽力清理旧版离线缓存——注销作用域属于本游戏子路径的 Service Worker 注册，并删除缓存名匹配旧项目标识的 Cache Storage 缓存项；两段各自 try/catch 忽略失败，在启动时不阻塞地调用。 | ← [`boot`](#u-0925bce023) |
| <a id="u-3beac6c98c"></a>L2330 | 回调 | ↳ `registrations .filter(fn) callback(registration)` | （内联小回调） |  |
| <a id="u-807a2f24d0"></a>L2331 | 回调 | ↳ `registrations .filter((registration) => registration.scope.…(registration)` | （内联小回调） |  |
| <a id="u-141fbc6ef0"></a>L2340 | 回调 | ↳ `keys .filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-74eddf74b5"></a>L2341 | 回调 | ↳ `keys .filter((key) => /pelican\|ri-pass/i.test(key)) .map(fn…(key)` | （内联小回调） |  |
| <a id="u-0925bce023"></a>L2348–2417 | 函数 | `async boot()` | 页面启动入口（async）：把 `handleBack` 挂到 `window.arkBack`，在安卓 APP 里给 `<html>` 加 `in-app` 类；用 `applyTheme(readStoredTheme(), false)` 定主题（玩家选过的优先，否则跟随系统），用 `createTabGlide` 建导航滑块 `moveTab`，`ensureDeviceId()` 生成/同步设备 ID（localStorage `ark-device-id` 与 cookie `ark_device_id`），再依次创建股市 `marketView`、农庄 `farmView`、抽卡页待机盒子 `drawStage`、首页 `homeView` 和更新 `updater` 五个控制器，然后 `initEvents()`、浏览器里 `catchBrowserBack()`、`cleanupLegacyWorkers()`。随后 POST `./api/session` 探测会话：`probe.authenticated` 为真则 `loadSession()` 进入游戏；否则按 `probe.reason`（`guest_device`、`device_missing`、`expired`）选提示文案并 `showEntry(message)` 显示登录页。请求抛错时也显示登录页，且状态码不是 401 时再 toast 错误信息（缺省「无法连接服务器。」）。最后调用 `updater.check()` 检查更新。 | → [`applyTheme`](#u-2d2e5ade55) [`readStoredTheme`](#u-a66e2f758e) [`createTabGlide`](#u-b23458d59f) [`ensureDeviceId`](#u-8b7b84cd82) [`createMarketView`](#u-94ef03f7dd) [`createFarmView`](#u-17d65e6a7a) …+10<br>← [`boot()`](#u-aae2f648a8) |
| <a id="u-00a74a1c2f"></a>L2362 | 函数 | ↳ `onAuthError(error)` | `createMarketView` 的回调：把 401 等错误交给 `handleApiError`，回到登录页。 | → [`handleApiError`](#u-cb445562a8) |
| <a id="u-692a1dc3ae"></a>L2371 | 函数 | ↳ `onAuthError(error)` | `createHomeView` 的回调：把 401 等错误交给 `handleApiError`，回到登录页。 | → [`handleApiError`](#u-cb445562a8) |
| <a id="u-f25691aa94"></a>L2379 | 函数 | ↳ `onAuthError(error)` | `createFarmView` 的回调：把 401 等错误交给 `handleApiError`，回到登录页。 | → [`handleApiError`](#u-cb445562a8) |
| <a id="u-2c6bf2f1e7"></a>L2380–2382 | 函数 | ↳ `openMarket(symbol)` | `createHomeView` 的回调：切到股市视图，传了标的代码时等页面画好再选中它。 | → [`setView`](#u-5752f12191) |
| <a id="u-bb35fe7a75"></a>L2381 | 函数 | 　↳ `after()` | 切到股市页之后选中传入的标的，没传就不动。 | ← [`swap`](#u-e88f948bdd) |
| <a id="u-cd4ba446a7"></a>L2383 | 函数 | ↳ `openView(view)` | `createHomeView` 的回调：按名字切换视图。 | → [`setView`](#u-5752f12191) |
| <a id="u-f89fbe747f"></a>L2394 | 函数 | ↳ `canPrompt()` | 给 `createUpdater` 的判断：请求进行中，或有弹窗、抽卡确认框、开卡动画、3D 检视器打开时，不弹更新提示。 | → [`isCardViewerOpen`](#u-cf98a6c6b8) |
| <a id="u-aae2f648a8"></a>L2419 | 语句 | `boot()` | 模块顶层语句：脚本加载后立即调用 `boot()` 启动整个前端，未 `await` 也没有 `.catch`。`boot` 内只有会话探测 `api('session')` / `loadSession()` 包在 try/catch 里；`readStoredTheme()`、`ensureDeviceId()`、`initEvents()`、`cleanupLegacyWorkers()` 在 try 之外，其中 `initEvents()` 若同步抛错（例如某个 `refs` 元素缺失）会成为未处理的 Promise 拒绝，页面停在启动画面。 | → [`boot`](#u-0925bce023) |

### `public/_v024/minigames/pass/avatar.js` <a id="f-b0f5c85047"></a>

> 头像组件：有上传就用图片，否则显示一个字。导出 `avatarElement` 和 `avatarHtml`，被 `app.js`、`profile-edit.js`、`farm.js`、`market.js`、`showcase.js` 使用。

- 类型 js · 25 行 · 868 字节 · blob `84aea885bb` · 解析：acorn (module) · 索引单元 4
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/farm.js`](#f-0a49d755a6)、[`public/_v024/minigames/pass/market.js`](#f-010ff28e7d)、[`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91)

**导出**：[`avatarElement`](#u-03d8ab0c66)、[`avatarHtml`](#u-a09ab1c6cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-00c901fb9d"></a>L2 | const | `TOKEN` | 头像编号的合法格式，不符合就不拼图片地址。 |  |
| <a id="u-1f9703d756"></a>L4–7 | 函数 | `glyphOf(label)` | 没有头像图片时显示的字：显示名去掉 `PASS-` 后的第一个字符，空的用「缘」。 | ← [`avatarElement`](#u-03d8ab0c66) |
| <a id="u-03d8ab0c66"></a>L9–23 | 函数 | `avatarElement({ label, avatar } = {}, glyph = glyphOf(label))` | 创建头像元素 `.avatar`：底下是一个字，有合法编号时上面盖 `./api/avatar/<编号>` 的图片，图片加载失败会自己移除露出字。`glyph` 可以指定显示的字。 | → [`glyphOf`](#u-1f9703d756)<br>← [`renderHeader`](#u-07792b45e7) [`avatarHtml`](#u-a09ab1c6cc) [`showFace`](#u-cc8ebc5e38) |
| <a id="u-a09ab1c6cc"></a>L25 | 函数 | `avatarHtml(owner, glyph)` | `avatarElement` 的 HTML 字符串版，供拼接模板的地方使用；文字已由 DOM 转义。 | → [`avatarElement`](#u-03d8ab0c66)<br>← [`friendRow`](#u-e9d6dafff1) [`renderSocial`](#u-2aa7a99956) [`list`](#u-a07f05bc5e) |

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
| <a id="u-d8d126a0b1"></a>L47–62 | 函数 | `coatOf(pool, slot = 1)` | 决定一盒的镭射纸色和横条色，返回 `{ base, stripe }`。混盒池（`pool.number` 为 0）按 `slot`（从 1 起）在 `MIX` 八色里轮换；`KNOWN` 有的期数直接用实物色；其余按 `pool.tint` 的色相推算，黄色和灰白期色另有固定盒色。本文件各盒面函数和 `unbox.js` 用它上色，`app.js`、`draw-stage.js` 取 `base` 写进 CSS 变量 `--coat`。 | → [`pick`](#u-351739b519) [`hueOf`](#u-027392d403) [`fromHsl`](#u-b910ca4d98)<br>← [`renderPoolBar`](#u-976d799c60) [`packFront`](#u-b59c662c74) [`packRear`](#u-09ba85b917) [`packSide`](#u-7258fc6c51) [`packTop`](#u-a31b66b479) [`caseTop`](#u-4679867d5c) …+7 |
| <a id="u-351739b519"></a>L48–55 | 函数 | ↳ `pick(base, seed)` | `coatOf` 的内部函数：给定盒色 `base`，从 `STRIPES` 里筛出色相拉得开的颜色，按 `seed` 取模选一种，返回 `{ base, stripe }`。 | → [`hueOf`](#u-027392d403)<br>← [`coatOf`](#u-d8d126a0b1) |
| <a id="u-818c8ad5f3"></a>L50–53 | 回调 | 　↳ `STRIPES.filter(fn) callback(color)` | `pick` 的筛选条件：横条色与盒色在色环上相差超过 60 度才保留；盒色是灰色（色相 -1）时全部保留。 |  |
| <a id="u-d33f14a4ca"></a>L65–72 | 函数 | `artFonts()` | 等 `Pass Print`、`Pass Narrow`、`Pass Print SC` 三种印刷字体加载好，最多等 1.5 秒；超时或加载失败也照常完成，画布改用后备字体。`reveal.js` 搭 3D 盒子时和 `draw-stage.js` 画待机盒面前会等它。 | ← [`passFront`](#u-4a542f33a8) [`show`](#u-68c3fdfb96) [`build`](#u-d4eb8d0477) |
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
| <a id="u-be31cbeb71"></a>L575–580 | 函数 | `wallPackUrls(pool, width)` | 生成盒墙用的小盒面：按八个盒号各画一张单盒正面，反光位置各不相同，缩到 `width` 宽，返回 8 个 CSS `url()` 的数组。`reveal.js` 的 `playWall` 把它们写进 `--pack0` 到 `--pack7`。 | → [`urlOf`](#u-6346dbb96b) [`foilFlat`](#u-a8c72b837d) [`packFront`](#u-b59c662c74) [`coatOf`](#u-d8d126a0b1)<br>← [`playWall`](#u-9c45a1b2fe) |
| <a id="u-a94833a3c1"></a>L576–579 | 回调 | ↳ `MIX.map(fn) callback(_, index)` | `wallPackUrls` 里生成一张盒面：盒号为序号加 1，画正面、垫镭射底，再缩小转成 `url()`；只借用 `MIX` 的序号，不用颜色值。 |  |
| <a id="u-f907049fda"></a>L583 | 函数 | `packUrl(pool, width)` | 生成一张 1 号盒的平面盒面，缩到 `width` 宽，返回 CSS `url()`。`draw-stage.js` 把它写进 `--pack`，在抽卡页 3D 盒子就绪前垫着，3D 不可用时就一直显示它。 | → [`urlOf`](#u-6346dbb96b) [`foilFlat`](#u-a8c72b837d) [`packFront`](#u-b59c662c74) [`coatOf`](#u-d8d126a0b1)<br>← [`show`](#u-68c3fdfb96) |
| <a id="u-a7d799feb9"></a>L585 | 注释 | `---------- 通行证 ----------` |  |  |
| <a id="u-c081ef2494"></a>L588–607 | 函数 | `strapArt()` | 画黑色挂带并返回 400×1000 的画布：点状平纹、两侧缝线、中间偏左一块米白斜纹和竖排的 `RHODES ISLAND`。由 `unbox.js` 贴在通行证挂带的正反两面。 | → [`surface`](#u-63fec7964b) [`hatch`](#u-34a2166f66) [`type`](#u-d2ba553007)<br>← [`makeStrap`](#u-a9610e688b) |
| <a id="u-9da28f4ee8"></a>L610–620 | 函数 | `labelArt()` | 画缝在挂带侧面的米白布标并返回 640×180 的画布：横向织纹、罗德岛塔徽、系列名、`ARKNIGHTS AUTHORIZATION` 和官网地址。由 `unbox.js` 贴到挂带上。 | → [`surface`](#u-63fec7964b) [`tower`](#u-8766038843) [`type`](#u-d2ba553007)<br>← [`makeStrap`](#u-a9610e688b) |
| <a id="u-e694bf2d35"></a>L623–649 | 函数 | `passRear(card, color)` | 画通行证背面并返回 700×1400 的画布：左侧留浅灰边，印竖排 `RHODES ISLAND` 和条纹；右侧铺品质色 `color`，叠半透明白斜纹、塔徽、大写的英文名 `card.title`（没有时用 `card.name`；在 THE 前面折行，再按最长一行缩到放得下）和副标题 `card.sub`。由 `pass-model.js` 的 `passArt` 调用，卡面图读不到时也拿它当正面。 | → [`surface`](#u-63fec7964b) [`hatch`](#u-34a2166f66) [`type`](#u-d2ba553007) [`tower`](#u-8766038843)<br>← [`passArt`](#u-00a3c603af) |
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
| <a id="u-3556819121"></a>L680–683 | 函数 | `async passPair({ pair })` | 读取光栅卡倾斜时露出的另一张卡面（`card.pair`），返回画布；没有或读不到返回 `null`。 | → [`readImage`](#u-4f6810fca9) [`spread`](#u-1e429c6891)<br>← [`passArt`](#u-00a3c603af) |
| <a id="u-47f6551d70"></a>L686–692 | 函数 | `typeStrips(face)` | 从卡面上取出顶部一行小字和左侧竖字所在的两条，拼成 700×56 的画布，竖的那条转成横的；着色器拿它和没印字的立绘相减描出小字。 | → [`surface`](#u-63fec7964b)<br>← [`passLayers`](#u-742163c821) |
| <a id="u-742163c821"></a>L699–749 | 函数 | `async passLayers(face, cutout, raised, open = false)` | 把卡面拆成可以错开的几层，返回 `{ figure, back, cover, strips, relief }`：没印字的立绘、补好洞的底、盖在最前面不动的边框、品质标和文字栏、描小字用的两条、深度图。深度图地址由立绘地址换目录得来，共用同一个版本号；`raised` 为假（普通卡）时不读深度图；`open` 为真（棱彩版）时底是白纸，不做 `back`，返回里没有这一层。立绘读不到或不是 1:2 时 `figure` 用整张卡面；没有深度图时用一块均匀的灰，整幅一起浮起来。 | → [`readBitmap`](#u-10bf0f5d85) [`spread`](#u-1e429c6891) [`surface`](#u-63fec7964b) [`typeStrips`](#u-47f6551d70)<br>← [`passArt`](#u-00a3c603af) |
| <a id="u-4a542f33a8"></a>L752–762 | 函数 | `async passFront(card)` | 先等印刷字体就绪，再依次尝试 `card.image`、`card.fallback`，读到后按铺满方式画到 700×1400 画布并返回；给了 `card.serial`（0 也算）且用的是主图时经 `stampSerial` 印钢印号，棱彩版用深色字（备用图不印）。两张都读不到返回 `null`。 | → [`artFonts`](#u-d33f14a4ca) [`readImage`](#u-4f6810fca9) [`spread`](#u-1e429c6891) [`stampSerial`](#u-97e7c16b31)<br>← [`passArt`](#u-00a3c603af) |
| <a id="u-345d587a5c"></a>L765 | let | `rays` | 金色光芒图的 `url(...)` 缓存，只画一次。 |  |
| <a id="u-5e2d082e7b"></a>L766–790 | 函数 | `raysUrl()` | 画一张 22 道放射光的静态图并返回可用于 CSS 的 `url(...)`；旋转静态图比实时渐变加遮罩省。结果有缓存。 | → [`surface`](#u-63fec7964b)<br>← [`createShell`](#u-68afc30a35) |

### `public/_v024/minigames/pass/card-viewer.js` <a id="f-c95f212e72"></a>

> 通行证检视器共用模块（card-viewer.js）：供仓库、图鉴、抽卡结果与公开展示页共用的 3D/平面检视入口，导出 openCardViewer、closeCardViewer、isCardViewerOpen 和 passSeed；支持隐藏款材质与专属猩红/棱彩配色、缩放平移看磨损、对光翻面与分享拍照，按需加载 pass-inspect.js 与 pass-model.js，失败回退平面版。

- 类型 js · 262 行 · 12,584 字节 · blob `2b40a8a0c1` · 解析：acorn (module) · 索引单元 44
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)
- 引用：[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8861f5032e"></a>L7 | `./pass-traits.js?v=20261229-55` | `PRISM_TINTS, TIER_COLOR, WEAR_GRADES, finishNameOf, finishOf, flatMarks, officialStars, seedOf, stageStatusText, starClass, starsText, toneOf, wearGrade, OFFICIAL_STAR_HEX, HIDDEN_STAR_HEX` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-63cda6982c"></a>L8 | `./motion.js?v=20261229-55` | `coverSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-15e0449692"></a>L9 | `./share-card.js?v=20261229-55` | `openShare` | [`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b) |

**导出**：[`passSeed`](#u-5224422c24)、[`openCardViewer`](#u-948ae8fe66)、[`isCardViewerOpen`](#u-cf98a6c6b8)、[`closeCardViewer`](#u-cc7927289b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5e83810587"></a>L11 | const | `STAGE_NAME` 键：`1` `2` `3` `4` | 常量 STAGE_NAME：卡片阶段编号到中文名的映射表（1=精一、2=精二、3=精二·猩红、4=精二·棱彩），用于检视信息面板的阶段名称展示。 |  |
| <a id="u-f2b7e5d09a"></a>L12 | 函数 | `loadStage()` | 常量箭头函数 loadStage：按需并行动态 import 检视舞台模块 pass-inspect.js 与立体模型模块 pass-model.js（带当前版本号），仅在打开检视器时才加载相关 three.js 代码。 | ← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-85e4202962"></a>L13 | 函数 | `esc(value)` | HTML 转义：`null`/`undefined` 视为空串，把 `& < > " '` 换成实体。`openCardViewer` 拼模板时用于卡图地址、卡名、信息项和备注。 | ← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-71b636526a"></a>L13 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3f5f636fbb"></a>L14 | 函数 | `svg(path)` | 用一段路径生成 24×24 的线条图标。 | ← [`ICON`](#u-ff14665642) |
| <a id="u-ff14665642"></a>L15–21 | const | `ICON` 键：`back` `share` `flip` `light` `close` | 检视器用到的图标：返回、分享、翻面、对光、看磨损。 | → [`svg`](#u-3f5f636fbb) |
| <a id="u-1e86c9215d"></a>L22 | 函数 | `pad(value, width)` | 把值转成字符串并用 `0` 左补到 `width` 位（无默认值），`null`/`undefined` 按空串处理；用于钢印号（4 位）和期号（2 位）。 | ← [`factsOf`](#u-b3ad742021) [`openCardViewer`](#u-948ae8fe66) [`share`](#u-5c45997d22) |
| <a id="u-5224422c24"></a>L24 | 函数 | `passSeed(key, serial)` | 导出：用「卡片 `key`#钢印号」经 `seedOf` 算磨损伤痕的种子，使开盒、仓库和展示页看到的划痕一致。 | → [`seedOf`](#u-b2a8c0f3b5)<br>← [`passTile`](#u-ba34136b40) [`performDraw`](#u-c2bf3c6dcf) [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-a024272b55"></a>L26 | let | `active` | 当前打开的检视器句柄 `{ close }`，没开时为 `null`；保证同时只有一个。 |  |
| <a id="u-1044598766"></a>L29–52 | 函数 | `flatStage(stage, art)` | 没有 WebGL2 时的平面版：正反两张画布各叠一层 `flatMarks` 划痕（背面种子 +977，原画读不到、两面是同一块画布时正面留空底），按磨损加褐化和降饱和滤镜，点击翻面。返回 `{ flat, flip, snapshot, dispose }`。 | → [`flatMarks`](#u-17e7f366c1)<br>← [`flat`](#u-d41908d52e) |
| <a id="u-fbc3c41949"></a>L40 | 函数 | ↳ `flip()` | 切换平面版的 `back` 类实现翻面。 |  |
| <a id="u-7cc5dbad5c"></a>L44–49 | 函数 | ↳ `snapshot(width, height)` | 平面版的分享用画面：把卡面正面画到指定大小的透明画布中间。 |  |
| <a id="u-549ce0ba30"></a>L50 | 函数 | ↳ `dispose()` | 清空舞台内容，释放平面版。 |  |
| <a id="u-0c89370fef"></a>L55 | 函数 | `spanOf(text)` | 估算文字宽度：一个英文字母算 1，汉字等宽字符算 1.6；检视器用它给背后的大字和标题定字号。 | ← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-d41a8a92ec"></a>L55 | 回调 | ↳ `[...text].reduce(fn) callback(sum, char)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b3ad742021"></a>L57–64 | 函数 | `factsOf({ card, context, owned })` | 组装信息面板的三项 [标签, 值]：期数（无期号记为「混盒」）、阶段、来自（`context.boxLabel`，否则按是否拥有写「仓库」或「图鉴」）。 | → [`pad`](#u-1e86c9215d)<br>← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-05632446c9"></a>L66–75 | 函数 | `wearBlock(item)` | 生成磨损区 HTML：等级名、磨损值（0–5 制，六位小数）、百分比，以及按 `WEAR_GRADES` 分段的刻度条和指针。没有藏品时只返回「看到的是全新的样子」提示。 | → [`wearGrade`](#u-7c287ddea7)<br>← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-b657ee9eb8"></a>L70 | 回调 | ↳ `WEAR_GRADES.slice(1).map(fn) callback({ low })` | （内联小回调） |  |
| <a id="u-948ae8fe66"></a>L78–253 | 函数 | `openCardViewer({ card, item = null, context = {}, onClose = null } = {})` | 导出的 openCardViewer 主入口：打开全屏通行证检视器——card 为空返回 null，否则关闭旧检视器并在 body 上创建带垫图的全屏对话框；识别真实藏品（含 instance_id 或钢印号）与隐藏标记，隐藏时普通款式归 0、主题色切换为猩红或棱彩色，随后异步加载并挂载 3D 舞台。 | → [`starsText`](#u-efd1aa59ae) [`stageStatusText`](#u-9ca0c7ec8e) [`passSeed`](#u-5224422c24) [`finishOf`](#u-f4cc33d493) [`toneOf`](#u-540abeec03) [`finishNameOf`](#u-080b206de9) …+12<br>← [`openItemViewer`](#u-8119546c17) [`openShowcase`](#u-c2df0ad6cf) |
| <a id="u-1212c83130"></a>L126 | 回调 | ↳ `factsOf({ card, context, owned }).map(fn) callback([label, value])` | （内联小回调） |  |
| <a id="u-aabb0e84ef"></a>L133 | 函数 | ↳ `find(selector)` | 在外壳内按选择器取节点。 | ← [`openCardViewer`](#u-948ae8fe66) [`toast`](#u-121a551e19) [`press`](#u-70fd9d2eb7) [`onClose`](#u-9351af774c) [`flat`](#u-d41908d52e) |
| <a id="u-918563f391"></a>L136–138 | 回调 | ↳ `poster.addEventListener('error') callback()` | 原画读不到时改用 `./media/cards/<id>.jpg`，只换一次。 |  |
| <a id="u-121a551e19"></a>L143–149 | 函数 | ↳ `toast(text)` | 在 `.cv-toast` 显示提示文字，1.8 秒后清空；重复调用会重新计时。 | → [`find`](#u-aabb0e84ef) |
| <a id="u-788ffc4217"></a>L146–148 | 回调 | 　↳ `setTimeout(fn) callback()` | 1.8 秒到点后清空 `.cv-toast`，靠 `:empty` 样式隐藏。 |  |
| <a id="u-70fd9d2eb7"></a>L150 | 函数 | ↳ `press(tool, on)` | 设置某个工具按钮（`data-tool`）的 `aria-pressed` 状态。 | → [`find`](#u-aabb0e84ef)<br>← [`tools.light`](#u-055c5cc0a0) [`tools.close`](#u-afc0d003f7) [`onZoom`](#u-52b08a6990) |
| <a id="u-9f4c0106b9"></a>L152–163 | 函数 | ↳ `close(notify = true)` | 关闭本检视器：只在自己仍是 `active` 时生效；清定时器、移除键盘监听、释放舞台和节点，还原系统栏颜色，把焦点还给打开前的元素。`notify` 为真时回调 `onClose`，被新检视器顶替时传 `false`。 | → [`coverSystemBars`](#u-77334cd7ea) [`onClose`](#u-9351af774c)<br>← [`openCardViewer`](#u-948ae8fe66) [`handle.back`](#u-d7033192d5) |
| <a id="u-5c45997d22"></a>L166–178 | 函数 | ↳ `share()` | 检视器内部的 share 函数：打开分享卡片面板——若分享面板已打开或 3D 舞台尚未就绪则忽略，否则调用 openShare 传入标题、星级阶段与款式说明、隐藏/棱彩主题色，并以舞台实时快照生成分享图片，关闭后焦点回到分享按钮。 | → [`pad`](#u-1e86c9215d) [`wearGrade`](#u-7c287ddea7) [`openShare`](#u-a90ba77157) [`officialStars`](#u-beedc66c82)<br>← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-32d7ebd075"></a>L171 | 回调 | 　↳ `openShare(root) callback(width, height)` | （内联小回调） |  |
| <a id="u-9351af774c"></a>L173–176 | 函数 | 　↳ `onClose()` | 分享面板关掉后清掉记录，焦点还给分享按钮。 | → [`find`](#u-aabb0e84ef)<br>← [`close`](#u-9f4c0106b9) |
| <a id="u-84d07493a0"></a>L181 | 函数 | ↳ `tools.flip()` | 「翻面」：调用当前舞台的 `flip`，模型未就绪时无动作。 | ← [`onKey`](#u-9b6051d188) |
| <a id="u-055c5cc0a0"></a>L182 | 函数 | ↳ `tools.light()` | 「对光」：舞台支持 `light` 时开关左右摆动，并同步按钮按下状态；平面版没有。 | → [`press`](#u-70fd9d2eb7) |
| <a id="u-afc0d003f7"></a>L183 | 函数 | ↳ `tools.close()` | 「看磨损」：舞台支持 `closeUp` 时放大或还原，并同步按钮按下状态。 | → [`press`](#u-70fd9d2eb7) |
| <a id="u-9b6051d188"></a>L185–197 | 函数 | ↳ `onKey(event)` | 捕获阶段的键盘处理：`Escape` 走 `handle.back`，`F` 翻面，`Tab` 在首尾可用按钮间循环（分享面板打开时只在面板内）；面板打开时其他按键不处理，处理过的按键会阻止默认行为和继续传播。 | → [`handle.back`](#u-d7033192d5) [`tools.flip`](#u-84d07493a0) |
| <a id="u-925c5bd4ee"></a>L199–205 | 回调 | ↳ `root.addEventListener('click') callback(event)` | 检视器里的按钮点击分发：返回、分享，其余按 `data-tool` 调用 `tools` 里的翻面、对光、看磨损；分享面板里的按钮由面板自己处理。 |  |
| <a id="u-d7033192d5"></a>L210 | 函数 | ↳ `handle.back()` | 返回一步：分享面板开着就先收起面板，否则关掉检视器。 | → [`close`](#u-9f4c0106b9)<br>← [`onKey`](#u-9b6051d188) |
| <a id="u-3fd51f2d11"></a>L215–247 | 回调 | ↳ `async (IIFE)()` | openCardViewer 内的异步 3D 舞台装配 IIFE：并行加载检视舞台与模型模块并准备双面贴图（含隐藏材质参数），若期间弹窗已关闭则放弃挂载；成功后创建 3D 舞台替换垫图，画面丢失或模型创建失败时回退为平面版并停用对光等不可用按钮。 |  |
| <a id="u-d41908d52e"></a>L236–239 | 函数 | 　↳ `flat()` | 切到平面版 `flatStage` 并禁用「对光」「看磨损」按钮；建 3D 舞台失败或画面丢失时调用。 | → [`flatStage`](#u-1044598766) [`find`](#u-aabb0e84ef)<br>← [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-52b08a6990"></a>L241 | 函数 | 　↳ `onZoom(on)` | openCardViewer 内的模型放大回调/配置：创建检视舞台时通过 onZoom 回调在舞台放大或还原时同步更新「看磨损」工具按钮的激活状态。 | → [`press`](#u-70fd9d2eb7) |
| <a id="u-77d3cbb50c"></a>L247–251 | 回调 | ↳ `(async () => { const [{ createInspect }, { passArt }] = awa…(error)` | 检视器异步加载流程的主体：备好贴图、建 3D 舞台并移除垫图；其间已关闭则放弃，建不起来就改平面版并停用对光和看磨损。 |  |
| <a id="u-cf98a6c6b8"></a>L255 | 函数 | `isCardViewerOpen()` | 导出：当前是否有检视器打开；`app.js` 据此决定此时能否弹更新提示。 | ← [`canPrompt`](#u-f89fbe747f) |
| <a id="u-cc7927289b"></a>L258–262 | 函数 | `closeCardViewer()` | 导出的返回入口：检视器打开时走它的 `back`（先收分享面板，再关检视器）并返回 `true`，否则返回 `false`。`app.js` 的 `handleBack` 用它让返回键先处理检视器。 | ← [`handleBack`](#u-a256038914) |

### `public/_v024/minigames/pass/copy.js` <a id="f-38d015bce4"></a>

> 复制文字的公用函数 `copyText`，http 网页和安卓外壳里没有剪贴板接口时用老办法。`app.js`、`farm.js`、`share-card.js`、`showcase.js` 都用它。

- 类型 js · 28 行 · 912 字节 · blob `98709dbe77` · 解析：acorn (module) · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/farm.js`](#f-0a49d755a6)、[`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b)

**导出**：[`copyText`](#u-7a8eabff69)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7a8eabff69"></a>L2–28 | 函数 | `async copyText(text)` | 复制文字，返回是否成功：安全上下文里用剪贴板接口，不可用或没权限时临时放一个看不见的文本框，选中后用 `execCommand` 复制，再把焦点还回去。 | ← [`copyShowcaseLink`](#u-1d19f6874e) [`createFarmView`](#u-17d65e6a7a) [`openShare`](#u-a90ba77157) |

### `public/_v024/minigames/pass/draw-stage.js` <a id="f-ee77c81558"></a>

> 抽卡页待机盒子控制模块（draw-stage.js）：导出 createDrawStage 控制器——先用 box-art.js 生成的平面盒面垫图，按需加载 unbox.js 的 3D 盒子换成可拖动旋转的真盒子；当系统要求减少动态效果、WebGL 不支持或模型加载失败时保持平面盒面显示。

- 类型 js · 56 行 · 1,821 字节 · blob `1c3e1754c2` · 解析：acorn (module) · 索引单元 5
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d995484963"></a>L3 | `./box-art.js?v=20261229-55` | `artFonts, coatOf, packUrl` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |

**导出**：[`createDrawStage`](#u-bcef969d5c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-bcef969d5c"></a>L5–56 | 函数 | `createDrawStage(host)` | 函数 createDrawStage：创建抽卡页待机盒子控制器（接收宿主元素 host），维护 3D 舞台实例、加载失败标记与切换票据，返回包含 show 与 hide 的控制对象；初始在系统开启减少动态效果时直接使用平面盒面。 | ← [`boot`](#u-0925bce023) |
| <a id="u-97fb25e332"></a>L12–16 | 函数 | ↳ `drop()` | 放弃 3D、退回平面盒面：标记 `failed`（之后不再尝试 3D），清掉 `viewer`，去掉宿主的 `live` 类。画面丢失时由 `createShowcase` 回调，`show` 出错时也会调用。 | ← [`show`](#u-68c3fdfb96) |
| <a id="u-68c3fdfb96"></a>L19–47 | 函数 | ↳ `async show(pool)` | 待机盒子控制器的 show 函数：切换到指定卡池期数的盒子——同期限重复调用仅恢复动画播放，换期时更新光晕色 --coat 与无障碍标签、等待字体就绪后写入平面盒面图 --pack，再按需加载 3D 开盒模块并创建/复用可旋转 3D 盒子舞台，加载途中过期票据会被丢弃。 | → [`coatOf`](#u-d8d126a0b1) [`artFonts`](#u-d33f14a4ca) [`packUrl`](#u-f907049fda) [`drop`](#u-97fb25e332) |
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

> 旧整合版农庄页前端模块（public/_v024/minigames/pass/farm.js）：导出 createFarmView 的旧版内嵌农庄标签页实现（田地/牧场/鱼塘/客栈/仓房/好友六页签与本地倒计时）；当前主脚本在切换到农庄视图时跳转至独立模块化的 farm/ 子页面，本文件保留作旧入口兼容。

- 类型 js · 686 行 · 35,623 字节 · blob `1c2ab5b183` · 解析：acorn (module) · 索引单元 124
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)、[`public/_v024/minigames/pass/farm-art.js`](#f-c5d71731a4)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-dd3aa26e52"></a>L7 | `./avatar.js?v=20261229-55` | `avatarHtml` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-eb89742961"></a>L8 | `./copy.js?v=20261229-55` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |
| <a id="u-2713542c45"></a>L9 | `./farm-art.js?v=20261229-55` | `SCENE, SPROUTS, art, icon, pool, yard` | [`public/_v024/minigames/pass/farm-art.js`](#f-c5d71731a4) |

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
| <a id="u-17d65e6a7a"></a>L25–686 | 函数 | `createFarmView({ api, esc, showToast, openModal, closeModal, onBalance, onAuthError })` | 创建农庄页控制器：持有页面状态（数值表、农庄数据、服务器时间差、当前页签、选中田块、串门对象）并绑定 `#view-farm` 的事件；`api`、弹窗、提示、余额与登录失效回调由 `app.js` 注入。返回 `show`、`hide`、`reset`、`back`。 | → [`$`](#u-588e2e9263) [`render`](#u-eb2468806b) [`loadSocial`](#u-1ccb4a2a7f) [`tapPlot`](#u-06142f3203) [`askExpand`](#u-1ec4dde8d0) [`askRelease`](#u-d4f588918f) …+9<br>← [`boot`](#u-0925bce023) |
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

### `public/_v024/minigames/pass/farm/js/app.js` <a id="f-265954f7fd"></a>

> 独立农庄页前端装配主脚本（farm/js/app.js）：客户端状态协调核心——管理当前视图/hash 路由、弹窗与品种选择 UI 状态、带设备 Cookie 标识的后端接口请求与服务器时钟校准、全局动作分发与好友社交/探访/收件箱操作，并通过轮询和原地进度条刷新同步服务端权威快照。

- 类型 js · 789 行 · 30,046 字节 · blob `55e0da1ce9` · 解析：acorn (module) · 索引单元 98
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a4baba1225"></a>L5–789 | 语句 | `(IIFE)()` | 独立农庄页前端装配 IIFE 主体（farm/js/app.js 核心）：负责账号会话态与设备 ID 获取、从服务端拉取并缓存权威农场快照、校准服务器时钟、按 hash 路由切换总览/农场/养殖/加工台/客栈/好友六个视图，代理所有按钮动作到服务端接口，并通过定时轮询与局部实时刷新同步画面。 | → [`init`](#u-82ab06439b) |
| <a id="u-8bbc44c340"></a>L5–789 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ebbb355185"></a>L29–31 | 函数 | 　↳ `nowMs()` | 函数 nowMs：返回经服务器时钟偏移校正后的当前毫秒时间（本地 Date.now() 加上 clockOffset）。 | ← [`updateLive`](#u-30659a168f) |
| <a id="u-cf749f5e35"></a>L38–42 | 函数 | 　↳ `hashView()` | 函数 hashView：从当前 URL 的 location.hash 解析子页面名称（兼容旧鱼塘锚点归到养殖页），不在合法视图列表内时回退为总览页 overview。 | ← [`go`](#u-8d8e04fe66) [`bindEvents`](#u-231903cc99) [`init`](#u-82ab06439b) |
| <a id="u-c93f46108c"></a>L44–55 | 函数 | 　↳ `toast(message)` | 函数 toast：在右上角轻提示区显示一条消息——创建提示节点追加到 toastRoot（最多保留 4 条超出移除最早一条），约 2.6 秒后加淡出样式并在过渡后移除 DOM。 | ← [`applyActionPayload`](#u-4904c27c67) [`refreshState`](#u-624dde6d32) [`loadSocial`](#u-9152a993c5) [`openInbox`](#u-828be43154) [`runServerAction`](#u-514a495c2e) [`handleAction`](#u-06e4976875) …+4 |
| <a id="u-e2b673cadd"></a>L51–54 | 回调 | 　　↳ `window.setTimeout(fn) callback()` | toast 淡出移除定时器回调：在提示显示 2.6 秒后给提示节点添加淡出类 is-out，再过 280 毫秒过渡结束后把该节点从父容器移除。 |  |
| <a id="u-157d8b4e87"></a>L53 | 回调 | 　　　↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-2def93e22b"></a>L61–70 | 函数 | 　↳ `readCookieValue(name)` | 函数 readCookieValue：在 document.cookie 中按名称查找指定 Cookie 并返回解码后的值，未找到或解析异常时返回空字符串。 | ← [`ensureDeviceId`](#u-7cc77079ce) |
| <a id="u-7cc77079ce"></a>L72–94 | 函数 | 　↳ `ensureDeviceId()` | 函数 ensureDeviceId：获取或生成持久化的设备标识——优先复用内存缓存或 localStorage 中合法的 32–128 位十六进制 ID，其次取合法 Cookie 值，都没有则生成 32 字节随机十六进制串并写回 localStorage 与 Cookie 供后端绑定游客设备。 | → [`readCookieValue`](#u-2def93e22b) [`valid`](#u-4d2ffb267d)<br>← [`api`](#u-11482b7a7c) |
| <a id="u-4d2ffb267d"></a>L77 | 函数 | 　　↳ `valid(value)` | 局部校验箭头函数 valid：用正则检查输入字符串是否为 32–128 位小写十六进制字符，用于筛除 localStorage 与 Cookie 中格式不合法的设备 ID。 | ← [`ensureDeviceId`](#u-7cc77079ce) |
| <a id="u-9c1279cee7"></a>L84 | 回调 | 　　↳ `[...bytes].map(fn) callback(b)` | （内联小回调） |  |
| <a id="u-11482b7a7c"></a>L96–126 | 函数 | 　↳ `async api(path, body)` | 前端接口请求函数 api：向游戏 API 子路径发送带 JSON 请求体与设备头 X-RI-Device（以及已知玩家头 X-RI-Player）的同源 POST 请求（不缓存），网络层失败抛出中文网络异常提示并继续解析服务端响应与错误。 | → [`ensureDeviceId`](#u-7cc77079ce)<br>← [`refreshState`](#u-624dde6d32) [`loadSocial`](#u-9152a993c5) [`openInbox`](#u-828be43154) [`runServerAction`](#u-514a495c2e) [`handleAction`](#u-06e4976875) [`poll`](#u-a16fe52e03) …+1 |
| <a id="u-aa6050f2df"></a>L128–145 | 函数 | 　↳ `applyPayload(payload)` | 前端装配函数 applyPayload：把服务端返回的负载应用到本地状态——用 serverNow 计算并平滑平均服务器与本地时钟偏移 clockOffset，更新本地农场存档、把主钱包 balance 同步为引擎余额、记录玩家编号/昵称及未读收件箱计数。 | ← [`applyActionPayload`](#u-4904c27c67) [`refreshState`](#u-624dde6d32) [`handleAction`](#u-06e4976875) [`poll`](#u-a16fe52e03) [`init`](#u-82ab06439b) |
| <a id="u-bcc0f9d7cb"></a>L143 | 回调 | 　　↳ `payload.farm.inbox.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-1459541c4b"></a>L147–151 | 函数 | 　↳ `hydrateIcons(root)` | 函数 hydrateIcons：扫描给定根元素下所有带 data-icon 属性的节点，调用美术模块 A.icon 把对应的矢量图标 SVG 注入到元素 innerHTML。 | ← [`renderModal`](#u-6edaae10ab) [`init`](#u-82ab06439b) |
| <a id="u-6d5ae044eb"></a>L148–150 | 回调 | 　　↳ `root.querySelectorAll('[data-icon]').forEach(fn) callback(el)` | 图标注入回调：对 hydrateIcons 遍历到的每个图标占位元素，用其 dataset.icon 名称调用 A.icon 生成并写入 SVG 图标内容。 |  |
| <a id="u-c5746ea948"></a>L153–183 | 函数 | 　↳ `syncHeader()` | 函数 syncHeader：同步顶栏显示数据——刷新顶栏缘元数值、根据当前每日季节与天气拼接天气文字，并统计库存数量大于 0 的物品种类数显示在顶栏背包角标上。 | ← [`render`](#u-406419952a) [`handleActionPayload`](#u-3b22b02578) [`refreshState`](#u-624dde6d32) [`openInbox`](#u-828be43154) [`poll`](#u-a16fe52e03) |
| <a id="u-060aaa6eba"></a>L165–167 | 回调 | 　　↳ `Object.keys(state.inventory).filter(fn) callback(id)` | 背包角标计数过滤回调：统计仓库库存时只保留库存数量大于 0 且在数值表 PRODUCTS 中存在的物品 id。 |  |
| <a id="u-fb58f49cbf"></a>L185–192 | 函数 | 　↳ `updateNav()` | 函数 updateNav：更新左侧主导航的选中高亮状态——按 ui.view 给匹配的按钮加 is-active 类与 aria-current=page 属性，其余按钮移除高亮。 | ← [`render`](#u-406419952a) |
| <a id="u-3ef37af07a"></a>L186–191 | 回调 | 　　↳ `document.querySelectorAll('.rail-item').forEach(fn) callback(btn)` | 导航按钮遍历回调：对每个左侧导航按钮判断其 data-nav 是否等于当前 ui.view，同步切换 is-active 样式类与 aria-current 属性。 |  |
| <a id="u-669219a52d"></a>L194–201 | 函数 | 　↳ `renderView()` | 函数 renderView：根据当前子页面标识返回对应视图函数生成的 HTML 字符串——农场调 U.farm，养殖合并页（含鱼塘）调 U.livestock，加工台调 U.processDesk，客栈调 U.inn，好友调 U.friends，默认总览调 U.overview。 | ← [`render`](#u-406419952a) |
| <a id="u-406419952a"></a>L203–209 | 函数 | 　↳ `render()` | 函数 render：渲染当前农庄主界面——无本地状态时忽略，否则先刷新顶栏数据，把 renderView 的输出写入工作区容器，再更新导航选中态与实时进度显示。 | → [`syncHeader`](#u-c5746ea948) [`renderView`](#u-669219a52d) [`updateNav`](#u-fb58f49cbf) [`updateLive`](#u-30659a168f)<br>← [`go`](#u-8d8e04fe66) [`applyActionPayload`](#u-4904c27c67) [`refreshState`](#u-624dde6d32) [`loadSocial`](#u-9152a993c5) [`openInbox`](#u-828be43154) [`handleAction`](#u-06e4976875) …+3 |
| <a id="u-6edaae10ab"></a>L211–220 | 函数 | 　↳ `renderModal()` | 函数 renderModal：根据 ui.modal 渲染当前弹窗——无弹窗时清空弹窗根节点，warehouse 显示仓库弹窗、inbox 显示收件箱弹窗、其余显示庄园手册，并注入弹窗内图标。 | → [`hydrateIcons`](#u-1459541c4b)<br>← [`openModal`](#u-4b482bd03f) [`closeModal`](#u-94caa3d352) [`applyActionPayload`](#u-4904c27c67) [`handleAction`](#u-06e4976875) |
| <a id="u-4b482bd03f"></a>L222–225 | 函数 | 　↳ `openModal(name)` | 函数 openModal：打开指定名称的弹窗——把名称写入 ui.modal 状态后立即调用 renderModal 更新弹窗 DOM。 | → [`renderModal`](#u-6edaae10ab)<br>← [`openInbox`](#u-828be43154) [`handleAction`](#u-06e4976875) |
| <a id="u-94caa3d352"></a>L227–231 | 函数 | 　↳ `closeModal()` | 函数 closeModal：关闭当前弹窗——若当前有打开弹窗则把 ui.modal 清空并重新渲染弹窗根节点为空。 | → [`renderModal`](#u-6edaae10ab)<br>← [`go`](#u-8d8e04fe66) [`handleAction`](#u-06e4976875) [`bindEvents`](#u-231903cc99) |
| <a id="u-8d8e04fe66"></a>L233–245 | 函数 | 　↳ `go(view)` | 函数 go：切换农庄子页面导航——把旧鱼塘标识归并到养殖页并校验合法性后关闭弹窗，若与当前 hash 对应页相同则直接渲染并回到顶部，否则修改 location.hash 触发页面路由。 | → [`closeModal`](#u-94caa3d352) [`hashView`](#u-cf749f5e35) [`loadSocial`](#u-9152a993c5) [`render`](#u-406419952a)<br>← [`bindEvents`](#u-231903cc99) |
| <a id="u-0b0bed2c24"></a>L247–253 | 函数 | 　↳ `resetScroll()` | 函数 resetScroll：瞬间把工作区滚动条复位到顶部（临时关闭平滑滚动行为再立即恢复原设置，避免带动画延迟）。 | ← [`handleAction`](#u-06e4976875) [`bindEvents`](#u-231903cc99) [`init`](#u-82ab06439b) |
| <a id="u-4904c27c67"></a>L255–263 | 函数 | 　↳ `applyActionPayload(payload, keepModal)` | 函数 applyActionPayload：处理动作请求返回的统一收尾——弹出操作提示消息和最多前 3 条系统事件 toast，应用最新服务端存档负载并重绘主界面，必要时保持并重绘当前弹窗。 | → [`toast`](#u-c93f46108c) [`applyPayload`](#u-aa6050f2df) [`render`](#u-406419952a) [`renderModal`](#u-6edaae10ab)<br>← [`handleActionPayload`](#u-3b22b02578) |
| <a id="u-240f1ca3e6"></a>L258 | 回调 | 　　↳ `payload.events.slice(0, 3).forEach(fn) callback(event)` | （内联小回调） |  |
| <a id="u-3b22b02578"></a>L265–274 | 函数 | 　↳ `handleActionPayload(payload, keepModal)` | 函数 handleActionPayload：在 applyActionPayload 基础上跟踪未读收件箱计数变化——对比处理前后的未读数并更新顶栏显示，返回未读数是否发生变化的布尔值。 | → [`applyActionPayload`](#u-4904c27c67) [`syncHeader`](#u-c5746ea948)<br>← [`runServerAction`](#u-514a495c2e) |
| <a id="u-e788583fa7"></a>L269 | 回调 | 　　↳ `payload.farm.inbox.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-1efa65d5da"></a>L276–279 | 函数 | 　↳ `readIndex(el)` | 函数 readIndex：从触发元素 dataset.index 中读取数字下标，若解析结果不是有限数值则安全返回 -1。 | ← [`handleAction`](#u-06e4976875) |
| <a id="u-624dde6d32"></a>L281–288 | 函数 | 　↳ `refreshState()` | 函数 refreshState：向后端拉取最新农庄状态（farm/state 接口）并应用到本地——弹出前几条时间推进事件提示，非好友页时重绘主视图、好友页时只刷新顶栏避免打断交互。 | → [`api`](#u-11482b7a7c) [`applyPayload`](#u-aa6050f2df) [`toast`](#u-c93f46108c) [`render`](#u-406419952a) [`syncHeader`](#u-c5746ea948)<br>← [`runServerAction`](#u-514a495c2e) |
| <a id="u-0a57ace4c6"></a>L282–287 | 回调 | 　　↳ `api('farm/state').then(fn) callback(payload)` | refreshState 的 Promise 回调：处理拉取到的最新农场快照，更新本地状态与提示事件，并根据当前是否在好友页选择整页重绘或仅刷新顶栏。 |  |
| <a id="u-8bb213076a"></a>L284 | 回调 | 　　　↳ `payload.events.slice(0, 3).forEach(fn) callback(event)` | （内联小回调） |  |
| <a id="u-9152a993c5"></a>L290–301 | 函数 | 　↳ `async loadSocial()` | 异步函数 loadSocial：拉取好友社交数据——用 ui.socialLoading 防止并发重复请求，调用 farm/social 接口成功后写入 ui.friendData，失败弹提示，结束后若仍在好友页则重绘界面。 | → [`api`](#u-11482b7a7c) [`toast`](#u-c93f46108c) [`render`](#u-406419952a)<br>← [`go`](#u-8d8e04fe66) [`bindEvents`](#u-231903cc99) [`init`](#u-82ab06439b) |
| <a id="u-828be43154"></a>L303–320 | 函数 | 　↳ `async openInbox()` | 异步函数 openInbox：打开收件箱——先调用接口把收件箱标为全部已读，更新本地收件箱数组并把未读角标清零，再弹出收件箱弹窗、同步顶栏并在好友页打开时同步刷新好友快照里的收件箱。 | → [`api`](#u-11482b7a7c) [`openModal`](#u-4b482bd03f) [`syncHeader`](#u-c5746ea948) [`render`](#u-406419952a) [`toast`](#u-c93f46108c)<br>← [`handleAction`](#u-06e4976875) |
| <a id="u-514a495c2e"></a>L322–336 | 函数 | 　↳ `async runServerAction(action, payload, el, keepModal)` | 异步函数 runServerAction：带防重入锁的农场动作请求封装——设置 busy 与按钮禁用后向 farm/action 发送指定动作，成功走统一结果处理，失败弹提示并尝试刷新存档兜底，最后恢复按钮可用状态。 | → [`api`](#u-11482b7a7c) [`handleActionPayload`](#u-3b22b02578) [`toast`](#u-c93f46108c) [`refreshState`](#u-624dde6d32)<br>← [`handleAction`](#u-06e4976875) |
| <a id="u-61abb381c0"></a>L331 | 回调 | 　　↳ `refreshState().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-06e4976875"></a>L338–489 | 函数 | 　↳ `async handleAction(action, el)` | 前端统一动作分发函数 handleAction：处理界面上 data-action 点击行为——打开仓库/手册/收件箱/关闭弹窗等纯界面动作直接本地处理，其余经营动作映射为后端动作名与参数后调用 runServerAction 或社交接口提交。 | → [`openModal`](#u-4b482bd03f) [`openInbox`](#u-828be43154) [`closeModal`](#u-94caa3d352) [`renderModal`](#u-6edaae10ab) [`render`](#u-406419952a) [`resetScroll`](#u-0b0bed2c24) …+5<br>← [`bindEvents`](#u-231903cc99) |
| <a id="u-dd3fc59f86"></a>L453 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-948e41f08a"></a>L454 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-fdb7897176"></a>L455 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-4d1942c519"></a>L456 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-57ee9a78f2"></a>L457 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-404ac75e92"></a>L458 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-f4040aa940"></a>L459 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-7d502c91d3"></a>L460 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-3c3685840a"></a>L461 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-00550962ff"></a>L462 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-fe169d13e5"></a>L463 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-215cf3dadb"></a>L464 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-66a97031ab"></a>L465 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-e575338f91"></a>L466 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-39b26958d5"></a>L467 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-09daa7a004"></a>L468 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-7b495ad1d9"></a>L469 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-2a5f8b6c98"></a>L470 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-d2be5d6504"></a>L471 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-1f46fb2fcd"></a>L472 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-328de34dcd"></a>L473 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-745b599c0e"></a>L474 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-c0a19c2857"></a>L475 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-94beb92c47"></a>L476 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-c1bbe20336"></a>L477 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-28eedc8d8a"></a>L478 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-caf39c2fb3"></a>L479 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-434d6865ad"></a>L480 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-a6aa8cee65"></a>L481 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-c7f32c8095"></a>L482 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-28ea0f0e0e"></a>L483 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-7d3af2fc1e"></a>L484 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-30659a168f"></a>L491–583 | 函数 | 　↳ `updateLive()` | 函数 updateLive：不重绘整个页面的原地实时刷新——按校正后的时间逐张更新农田进度条与成熟倒计时、畜牧与鱼塘进度条/水质条、客栈顾客耐心与用餐倒计时，到点临界状态时标记需要向服务端同步。 | → [`nowMs`](#u-ebbb355185) [`poll`](#u-a16fe52e03)<br>← [`render`](#u-406419952a) [`poll`](#u-a16fe52e03) |
| <a id="u-8659d1a26f"></a>L497–508 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p, index)` | updateLive 内的农田实时刷新回调：根据每块田当前状态更新其进度条宽度，并把时间文本更新为「已成熟」、「已暂停」或剩余倒计时。 |  |
| <a id="u-19ac8ab91a"></a>L512–523 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, index)` | updateLive 内的畜牧生产进度回调：对正在生产（producing）的畜栏计算生产完成百分比与剩余时间，原地更新该栏卡片上的进度条宽度与倒计时文字。 |  |
| <a id="u-15b9a8b183"></a>L527–540 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, index)` | updateLive 内的鱼塘进度与水质刷新回调：更新每个养鱼池的生长进度条与「可起网/倒计时」文字，并同步刷新该卡片的水质条宽度百分比。 |  |
| <a id="u-ad006d6184"></a>L544–562 | 回调 | 　　↳ `state.orders.forEach(fn) callback(order, index)` | updateLive 内的客栈订单进度刷新：按座位遍历当前订单，等餐时更新耐心条与剩余耐心时间，用餐时更新用餐进度条与剩余时间并在即将吃完（小于 150ms）时标记立即同步服务端。 |  |
| <a id="u-40d862bbb6"></a>L581 | 回调 | 　　↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-e0c8621ff0"></a>L581 | 回调 | 　　　↳ `poll().catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-878e27a837"></a>L585–593 | 函数 | 　↳ `innLayoutSig(farm)` | 函数 innLayoutSig：生成客栈布局与客人结构的指纹字符串（由客栈升级等级、各座位订单阶段/顾客/份数/饮品等关键字段及批次状态拼接），用于判断无需重建 DOM 还是必须重绘座位区。 | ← [`poll`](#u-a16fe52e03) |
| <a id="u-e36aad8c74"></a>L590–592 | 回调 | 　　↳ `orders.map(fn) callback(o)` | innLayoutSig 内的订单特征拼接回调：把一个座位上的订单关键属性（或空位占位符）拼接成紧凑字符串片段以参与客栈结构签名计算。 |  |
| <a id="u-a16fe52e03"></a>L595–636 | 函数 | 　↳ `async poll()` | 异步函数 poll：定时轮询服务端农庄状态——页面不可见、已销毁或正在同步时跳过，拉取最新快照后对比事件与客栈结构签名：有新事件则弹提示并重绘，结构变化但无事件则静默重绘客栈区，同时处理好友探访中的快照更新与未读计数。 | → [`innLayoutSig`](#u-878e27a837) [`api`](#u-11482b7a7c) [`applyPayload`](#u-aa6050f2df) [`toast`](#u-c93f46108c) [`render`](#u-406419952a) [`syncHeader`](#u-c5746ea948) …+1<br>← [`updateLive`](#u-30659a168f) [`bindEvents`](#u-231903cc99) |
| <a id="u-5340ae1006"></a>L606 | 回调 | 　　↳ `events.slice(0, 3).forEach(fn) callback(event)` | （内联小回调） |  |
| <a id="u-d586fe2475"></a>L617–622 | 回调 | 　　↳ `api('farm/visit', { player: ui.visit.owner.id }).then(fn) c…(visit)` | 探访中的好友视图轮询回调：当用户正在好友页面查看某位好友庄园时调用 farm/visit 重新拉取对方快照并在成功返回后更新本地 visit 数据、刷新好友探访界面。 |  |
| <a id="u-9d6cf55a66"></a>L622 | 回调 | 　　↳ `api('farm/visit', { player: ui.visit.owner.id }).then(funct…()` | （内联小回调） |  |
| <a id="u-bf740cb5f7"></a>L641–643 | 函数 | 　↳ `nativeFullscreenElement()` | 函数 nativeFullscreenElement：返回当前浏览器原生全屏的元素节点（兼容标准 fullscreenElement 与 WebKit 前缀属性），无原生全屏时返回 null。 | ← [`syncFullscreenUi`](#u-f88721cf8e) [`enterImmersive`](#u-3855d22480) [`toggleFullscreen`](#u-b11212619a) |
| <a id="u-f88721cf8e"></a>L645–658 | 函数 | 　↳ `syncFullscreenUi()` | 函数 syncFullscreenUi：同步全屏与沉浸模式的界面状态——根据是否处于原生全屏或 CSS 沉浸模式给根元素切换 expanded-view 类，更新全屏按钮的 aria-pressed、aria-label 与提示文案。 | → [`nativeFullscreenElement`](#u-bf740cb5f7)<br>← [`enterImmersive`](#u-3855d22480) [`exitImmersive`](#u-09ce2d930f) [`toggleFullscreen`](#u-b11212619a) [`bindEvents`](#u-231903cc99) |
| <a id="u-3855d22480"></a>L660–665 | 函数 | 　↳ `enterImmersive()` | 函数 enterImmersive：在浏览器原生全屏不可用或被拒绝时启用 CSS 模拟的沉浸模式——给文档根元素加上 immersive 类、同步按钮状态并弹出提示告知玩家当前为沉浸模式。 | → [`nativeFullscreenElement`](#u-bf740cb5f7) [`syncFullscreenUi`](#u-f88721cf8e) [`toast`](#u-c93f46108c)<br>← [`toggleFullscreen`](#u-b11212619a) [`bindEvents`](#u-231903cc99) |
| <a id="u-09ce2d930f"></a>L667–670 | 函数 | 　↳ `exitImmersive()` | 函数 exitImmersive：退出 CSS 模拟的沉浸模式——移除文档根元素上的 immersive 类并调用 syncFullscreenUi 恢复全屏按钮显示。 | → [`syncFullscreenUi`](#u-f88721cf8e)<br>← [`toggleFullscreen`](#u-b11212619a) |
| <a id="u-b11212619a"></a>L672–698 | 函数 | 　↳ `async toggleFullscreen()` | 异步函数 toggleFullscreen：切换全屏显示——若处于 CSS 沉浸模式则直接退出；优先调用浏览器原生 requestFullscreen/exitFullscreen（兼容 webkit 前缀），若环境不支持或被禁用则回退进入沉浸模式，并用 fullscreenPending 防止并发重复调用。 | → [`exitImmersive`](#u-09ce2d930f) [`nativeFullscreenElement`](#u-bf740cb5f7) [`enterImmersive`](#u-3855d22480) [`toast`](#u-c93f46108c) [`syncFullscreenUi`](#u-f88721cf8e) |
| <a id="u-231903cc99"></a>L700–748 | 函数 | 　↳ `bindEvents()` | 函数 bindEvents：绑定独立农庄页的全局事件监听——在 document 上代理点击事件（遮罩点击关弹窗、左侧导航跳转、data-action 动作分发），并监听 hash 变化、全屏切换、Esc 键关弹窗等事件。 | → [`closeModal`](#u-94caa3d352) [`go`](#u-8d8e04fe66) [`handleAction`](#u-06e4976875) [`enterImmersive`](#u-3855d22480) [`syncFullscreenUi`](#u-f88721cf8e) [`hashView`](#u-cf749f5e35) …+4<br>← [`init`](#u-82ab06439b) |
| <a id="u-97ece6989e"></a>L701–716 | 回调 | 　　↳ `document.addEventListener('click') callback(event)` | 全局点击代理回调：处理文档点击——点击遮罩自身时关闭弹窗，点击带 data-nav 元素时阻止默认跳转并切换页面，点击可用的 data-action 按钮时调用 handleAction 执行对应动作。 |  |
| <a id="u-a2a99bb79e"></a>L722–724 | 回调 | 　　↳ `document.addEventListener('webkitfullscreenerror') callback(event)` | WebKit 全屏失败事件监听回调：当 webkitfullscreenerror 由文档根元素或文档触发时调用 enterImmersive 切换到 CSS 沉浸模式兜底。 |  |
| <a id="u-26efc28fed"></a>L727–729 | 回调 | 　　↳ `document.addEventListener('keydown') callback(event)` | 键盘 Esc 监听回调：当按下 Escape 键且当前有弹窗（ui.modal）打开时调用 closeModal 关闭弹窗。 |  |
| <a id="u-082ee8c8df"></a>L731–740 | 回调 | 　　↳ `window.addEventListener('hashchange') callback()` | hashchange 路由监听回调：当 URL 哈希变化时解析新子页面标识、关闭弹窗并更新当前视图状态，离开好友页时清空探访快照，首次进入好友页拉取社交列表，随后重绘界面并把滚动位置复位到顶部。 |  |
| <a id="u-0530771a98"></a>L742–744 | 回调 | 　　↳ `document.addEventListener('visibilitychange') callback()` | 页面可见性变化监听回调：当页面切回可见（document.visibilityState 为 visible）时立即触发一次服务端状态轮询 poll。 |  |
| <a id="u-fb628abf08"></a>L745–747 | 回调 | 　　↳ `window.addEventListener('pageshow') callback(event)` | pageshow 事件监听回调：当页面从浏览器往返缓存（BFCache，event.persisted 为真）恢复显示时触发一次服务端状态轮询，避免显示过期经营数据。 |  |
| <a id="u-82ab06439b"></a>L750–786 | 函数 | 　↳ `async init()` | 前端初始化函数 init：校正当前 hash 路由地址、注入静态图标并绑定全局事件后显示加载占位，拉取初始农场状态写入本地并渲染首屏；若初始为好友页则加载好友列表，若 URL 带 visit 参数则尝试自动打开对应好友的探访视图。 | → [`hashView`](#u-cf749f5e35) [`hydrateIcons`](#u-1459541c4b) [`bindEvents`](#u-231903cc99) [`api`](#u-11482b7a7c) [`applyPayload`](#u-aa6050f2df) [`render`](#u-406419952a) …+3<br>← [`(IIFE)()`](#u-a4baba1225) |

### `public/_v024/minigames/pass/farm/js/art-assets.js` <a id="f-940375dd4f"></a>

> 农庄素材图片映射层（farm/js/art-assets.js）：把货品原料、菜品和动物/游鱼的真实 PNG 素材文件映射为界面图标 HTML（路径按脚本位置解析到 assets/art/），覆盖原美术模块的 token、dish、animalBadge 和 fishBadge 方法，无对应图片时回退字形占位。

- 类型 js · 102 行 · 4,040 字节 · blob `da4355aaa3` · 解析：acorn (module) · 索引单元 10
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3540e998d3"></a>L6–102 | 语句 | `(IIFE)()` | 素材映射层 IIFE（art-assets.js 主体）：在既有美术工具 A 上覆盖食材图标 A.token、菜品图标 A.dish、牲畜与游鱼徽标接口，把映射表 INGREDIENTS、DISHES、CREATURES 中的 PNG 素材图片按当前脚本位置拼成 URL 渲染进圆形图片令牌，无映射时回退到原线描/字形占位函数。 |  |
| <a id="u-fe274268b9"></a>L6–102 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fba0d05a87"></a>L61 | 函数 | 　↳ `url(file)` | 内部辅助函数 url：把素材相对文件名拼接上按当前脚本位置解析出的素材根目录绝对前缀 BASE，返回完整图片 URL。 | ← [`artToken`](#u-c8184ac71b) [`creature`](#u-df655947bf) |
| <a id="u-c8184ac71b"></a>L63–67 | 函数 | 　↳ `artToken(file, placeholder, alt, cls, color)` | 函数 artToken：生成带真实素材图片的圆形徽章 HTML——区分占位图与正式美术图样式类、设置主题背景色并把 img 标签包裹在禁用拖拽的徽章 span 内。 | → [`url`](#u-fba0d05a87)<br>← [`A.token`](#u-ab43a7e705) [`A.dish`](#u-79f021c0da) |
| <a id="u-ab43a7e705"></a>L69–74 | 函数 | 　↳ `A.token(id, cls)` | 覆盖后的美术图标函数 A.token：为产品 id 查找食材图片映射，若存在对应素材则返回真实图片徽章，否则回退调用原字形占位图标函数 oldToken。 | → [`artToken`](#u-c8184ac71b) |
| <a id="u-79f021c0da"></a>L76–84 | 函数 | 　↳ `A.dish(id, cls)` | 菜品图标函数 A.dish：在菜品表与图片映射表中查找指定菜品——若已有菜品专属图片则返回菜品图片徽章，找不到映射时回退借用该菜第一种原料的字形图标。 | → [`artToken`](#u-c8184ac71b) |
| <a id="u-85cfdab39f"></a>L77 | 回调 | 　　↳ `D.DISHES.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-df655947bf"></a>L86–95 | 函数 | 　↳ `creature(kind, cls, fallback)` | 内部函数 creature：为牲畜或鱼种 id 生成动物/鱼类图片徽章 HTML——根据是牲畜还是鱼种附加对应样式类与名称标签，找不到图片映射时回退到原占位徽标生成函数 fallback。 | → [`url`](#u-fba0d05a87)<br>← [`A.animalBadge`](#u-0f02d46847) [`A.fishBadge`](#u-b8b52d2191) |
| <a id="u-0f02d46847"></a>L97 | 函数 | 　↳ `A.animalBadge(kind, cls)` | 牲畜徽标函数覆盖：把 A.animalBadge 指向 creature 包装调用，优先使用动物图片素材，没有素材时回退到旧字形牲畜徽标 oldAnimal。 | → [`creature`](#u-df655947bf) |
| <a id="u-b8b52d2191"></a>L98 | 函数 | 　↳ `A.fishBadge(kind, cls)` | 鱼类徽标函数覆盖：把 A.fishBadge 指向 creature 包装调用，优先使用鱼类图片素材，没有素材时回退到旧字形游鱼徽标 oldFish。 | → [`creature`](#u-df655947bf) |

### `public/_v024/minigames/pass/farm/js/art-creatures.js` <a id="f-d89bc04ea5"></a>

> 字形占位生灵图标模块（farm/js/art-creatures.js）：定义鸡/牛/羊/蜂与鲤/鲈/锦鲤的字形与主题色映射，提供基于文字印章的动物与鱼类徽标 HTML 生成函数并挂到美术对象 YYZ_ART 上作为图片素材回退方案。

- 类型 js · 35 行 · 1,387 字节 · blob `c6b678f44b` · 解析：acorn (module) · 索引单元 4
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-568f307d0a"></a>L5–35 | 语句 | `(IIFE)()` | 字形生灵映射 IIFE 主体（art-creatures.js）：定义牧场动物（鸡/牛/羊/蜂）和鱼类（鲤/鲈/锦）的字形与配色映射表，把 animalBadge 与 fishBadge 函数挂到 window.YYZ_ART 作为无图片素材时的占位方案。 |  |
| <a id="u-863c567b74"></a>L5–35 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-094c30c333"></a>L21–24 | 函数 | 　↳ `animalBadge(kind, cls)` | 字形占位牲畜徽标函数 animalBadge：从内置 ANIMALS 表（默认母鸡）取代表汉字与背景/墨色，返回带主题色变量的牲畜字形徽章 HTML。 |  |
| <a id="u-65057e88fd"></a>L26–29 | 函数 | 　↳ `fishBadge(kind, cls)` | 字形占位鱼类徽标函数 fishBadge：从内置 FISH 表（默认鲤鱼）取代表汉字与配色变量，返回对应种类的鱼类字形徽章 HTML。 |  |

### `public/_v024/minigames/pass/farm/js/art-hero.js` <a id="f-e5b5065e44"></a>

> 总览四时农庄矢量插画模块（farm/js/art-hero.js）：内置一幅 820×360 的夜间农庄全景内联 SVG 字符串（含渐变夜空月光、层叠远山、田地、牧场、鱼塘水面与客栈建筑），通过 YYZ_ART.heroMap 暴露给总览页渲染。

- 类型 js · 171 行 · 9,250 字节 · blob `33a273f405` · 解析：acorn (module) · 索引单元 3
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0a4fb36260"></a>L4–171 | 语句 | `(IIFE)()` | 总览主视觉 SVG 模块 IIFE（art-hero.js）：预构建一幅 820×360 的四时农庄夜景矢量插画字符串 HERO（含夜空月色渐变、田野、畜舍、鱼塘与客栈等元素）并注册到 window.YYZ_ART。 |  |
| <a id="u-b7aa48dc28"></a>L4–171 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c77cca2ba0"></a>L170 | 函数 | 　↳ `window.YYZ_ART.heroMap()` | 挂载函数 window.YYZ_ART.heroMap：向外暴露总览页四时农庄全景 SVG 场景字符串的获取函数，调用时直接返回预定义的 HERO 模板。 |  |

### `public/_v024/minigames/pass/farm/js/art-icons.js` <a id="f-1b5b007c90"></a>

> 农庄内联矢量图标库模块（farm/js/art-icons.js）：定义 24×24 线性 SVG 图标路径字典 ICONS（覆盖导航、各玩法、关闭/箭头、锁、加减、浇水/除虫/收割等工具图标）以及基础图标与物品字形徽章生成函数，挂到 window.YYZ_ART。

- 类型 js · 54 行 · 4,465 字节 · blob `ddd354cee5` · 解析：acorn (module) · 索引单元 4
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d0f10ca70f"></a>L1–54 | 语句 | `(IIFE)()` | 内联矢量图标库模块 IIFE（art-icons.js）：定义覆盖导航、农场、加工、仓库、关闭箭头等农庄 UI 图标的 SVG path 字典 ICONS，并挂载 icon 与基础 token 生成函数到 window.YYZ_ART。 |  |
| <a id="u-a22830c480"></a>L1–54 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5e51d326ae"></a>L42–45 | 函数 | 　↳ `icon(name, cls)` | 图标函数 icon：按图标名从 ICONS 字典取 SVG path（未知名字回退到 overview 图标），包裹成 24×24 视图框、继承 currentColor 线条样式的内联 SVG 字符串。 |  |
| <a id="u-35bfddb0b1"></a>L47–51 | 函数 | 　↳ `token(productId, cls)` | 基础字形图标函数 token：按产品 id 读取数值表中的汉字与主题色生成一个带颜色变量的字形圆章 HTML，找不到产品时返回空字符串（后续会被素材映射层覆盖为真实图片版）。 |  |

### `public/_v024/minigames/pass/farm/js/art-inn.js` <a id="f-a4d88b093b"></a>

> 客栈出餐口背景矢量模块（farm/js/art-inn.js）：内置一幅 900×500 的夜间客栈出餐口背景 SVG 字符串 SCENE（含窗景夜空渐变、远山、木质窗框与暖色柜台光影），通过 YYZ_ART.innScene 返回给客栈舞台做背景层。

- 类型 js · 176 行 · 9,486 字节 · blob `60c366bfa0` · 解析：acorn (module) · 索引单元 3
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-04dcd85948"></a>L4–176 | 语句 | `(IIFE)()` | 客栈舞台场景 SVG 模块 IIFE（art-inn.js）：预构建一幅 900×500 的夜间客栈出餐口矢量场景字符串 SCENE（含窗景、山影、木质柜台与暖灯光晕渐变）并挂到 window.YYZ_ART.innScene。 |  |
| <a id="u-3ee5476215"></a>L4–176 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f3d2b94944"></a>L175 | 函数 | 　↳ `window.YYZ_ART.innScene()` | 挂载函数 window.YYZ_ART.innScene：向外暴露客栈出餐舞台夜景背景 SVG 字符串的获取函数，返回预定义的 SCENE 模板。 |  |

### `public/_v024/minigames/pass/farm/js/data.js` <a id="f-3e5e698b92"></a>

> 浏览器端农庄数值数据脚本（farm/js/data.js）：由 tools/sync-farm.mjs 根据 data/farm-catalog.json 自动生成的数据模块——把完整数值 JSON 赋值给常量 DATA 并挂到 window.YYZ_DATA，文件尾部附带 byId/getLevel/getRating/productName 四个查询辅助函数，勿手改数据段。

- 类型 js · 1,288 行 · 24,925 字节 · blob `365783c404` · 解析：acorn (module) · 索引单元 6
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c8f6a0c5e5"></a>L1–1288 | 语句 | `(IIFE)()` | 前端数值数据模块 IIFE（farm/js/data.js）：由同步脚本根据 data/farm-catalog.json 生成的浏览器侧数值对象 DATA（含商品、作物、畜种、鱼种、菜品、顾客、评级与配置等）并挂载到 window.YYZ_DATA，同时提供 byId、getLevel、getRating、productName 查询辅助函数。 |  |
| <a id="u-863d60f5ca"></a>L1–1288 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-54215a7276"></a>L1274 | 函数 | 　↳ `byId(list, id)` | 数值表内的辅助函数 byId：在数组中循环查找 id 字段等于目标值的元素并返回，找不到返回 null。 |  |
| <a id="u-ddae0abe80"></a>L1275 | 函数 | 　↳ `getLevel(xp, thresholds)` | 数值表内的等级函数 getLevel：按经验值 xp 对照门槛数组 thresholds 计算对应的业务等级（初始为 1 级，满足第 i 档门槛则至少为 i+1 级）。 |  |
| <a id="u-c2e137c9b5"></a>L1276–1285 | 函数 | 　↳ `getRating(rep)` | 数值表内的评级函数 getRating：按客栈声望值 rep 对照 DATA.RATINGS 评级表计算当前评级下标与名称、下一档名称及 0–1 与带正负号两种进度比例。 |  |
| <a id="u-1640b4847f"></a>L1286 | 函数 | 　↳ `productName(id)` | 数值表内的商品名函数 productName：根据物品 id 返回 DATA.PRODUCTS 中对应的中文名称，没有该商品时返回 id 本身。 |  |

### `public/_v024/minigames/pass/farm/js/engine-farm.js` <a id="f-1f5f7807f9"></a>

> 前端侧农场种植与加工规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-farm.js 原样同步）：在浏览器 window.YYZ_ENGINE 上提供播种、照料、收获、加工队列、扩建和升级计算，与后端 vm 引擎保持一致。

- 类型 js · 374 行 · 16,262 字节 · blob `e5d3f33cbb` · 解析：acorn (module) · 索引单元 30
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 内容完全相同的副本：[`app/farm-engine/engine-farm.js`](02-backend.md#f-47338bda5b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-af4a3cde90"></a>L5–374 | 语句 | `(IIFE)()` | 农场种植与加工模块的整体 IIFE（engine-farm.js 文件主体）：挂载到 window.YYZ_ENGINE，实现播种等级与花费校验、随机排期田间问题、处理问题恢复生长、施肥催熟、按天气季节与升级加成收获品质/变异作物，以及加工队列排产、高级标签优先消耗与完工结算、扩建施工和地块/栏舍/鱼塘升级入口。 |  |
| <a id="u-6977361747"></a>L5–374 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3e1e8b1c4b"></a>L12–14 | 函数 | 　↳ `farmLevel(state)` | 内部函数 farmLevel：从引擎等级接口 E.levels(state) 中读取当前农场的等级数值，用于种子解锁校验。 | ← [`E.plant`](#u-4ba8b7a0a9) |
| <a id="u-e2acd44cc8"></a>L16–26 | 函数 | 　↳ `scheduleIssue(p, crop, now)` | 内部函数 scheduleIssue：按 CONFIG.issueChance 概率为刚播种的地块随机排期杂草、害虫或缺水问题，触发时间取生长周期的 35%–75%，且只排严格早于成熟时刻（预留至少 1 秒）的问题以避免卡在 0 秒。 | ← [`E.plant`](#u-4ba8b7a0a9) |
| <a id="u-4ba8b7a0a9"></a>L28–46 | 函数 | 　↳ `E.plant(state, index, seedId, now)` | 引擎方法 E.plant：在指定地块播种——校验地块空闲、种子存在、农场等级达标与缘元足够，扣除种子成本、增加 2 点农场经验，初始化地块成熟时间并调用 scheduleIssue 排期潜在问题。 | → [`farmLevel`](#u-3e1e8b1c4b) [`scheduleIssue`](#u-e2acd44cc8) |
| <a id="u-f66a14a2cd"></a>L48–60 | 函数 | 　↳ `finishIssue(state, p, now)` | 内部函数 finishIssue：处理问题地块后按 stoppedAt 记录的剩余生长时长恢复 readyAt（防止离线段被重复叠加），清空问题与排期字段，奖励 2 点农场经验和 1 缘元并推进 care 庄务进度。 | ← [`E.fixPlot`](#u-5c1590b152) [`E.careAll`](#u-24162ae3fe) |
| <a id="u-5c1590b152"></a>L62–68 | 函数 | 　↳ `E.fixPlot(state, index, now)` | 引擎方法 E.fixPlot：手动照料单块出问题的地块，确认地块存在 p.issue 后调用 finishIssue 恢复生长并返回对应问题处理完成与经验/缘元奖励的提示文案。 | → [`finishIssue`](#u-f66a14a2cd) |
| <a id="u-500ee57f6d"></a>L70–84 | 函数 | 　↳ `E.fertilize(state, index, now)` | 引擎方法 E.fertilize：给生长中的无问题地块施肥——扣除 CONFIG.fertilizerCost 缘元后把 readyAt 直接拉到当前时间立即成熟，清理未触发问题并排程任务 fertilize 进度。 |  |
| <a id="u-802e434233"></a>L86–103 | 函数 | 　↳ `harvestPlot(state, index, now)` | 内部函数 harvestPlot：收获单块已成熟且无问题的地块——结合田地升级 yieldPct 与天气季节 cropPct 计算总产量，经 E.addGain 拆分品质与变异产出，发放作物经验、推进 harvest 任务并把地块重置为空地。 | ← [`E.harvest`](#u-9fd01b77ad) [`E.harvestAll`](#u-e12cf024c0) |
| <a id="u-80146c79ca"></a>L105–113 | 函数 | 　↳ `gainText(r)` | 内部函数 gainText：把单块收获的结算对象格式化为中文提示文本，包含总数量、精良/优质品质标签数量以及额外获得的变异材料数量。 | ← [`E.harvest`](#u-9fd01b77ad) |
| <a id="u-9fd01b77ad"></a>L115–130 | 函数 | 　↳ `E.harvest(state, index, now)` | 引擎方法 E.harvest：收获指定地块的对外接口，依次校验有作物、无未处理问题且已到成熟时间，调用 harvestPlot 结算后返回 ok、收获说明及普通/精良/优质/变异各项数量字段。 | → [`harvestPlot`](#u-802e434233) [`gainText`](#u-80146c79ca) |
| <a id="u-24162ae3fe"></a>L132–142 | 函数 | 　↳ `E.careAll(state, now)` | 引擎方法 E.careAll：一键照料全部农场地块——遍历所有种了作物且当前有问题的地块调用 finishIssue 处理并计数，无可照料地块时返回 ok:false 提示，否则返回处理地块总数。 | → [`finishIssue`](#u-f66a14a2cd) |
| <a id="u-8a4159c65b"></a>L134–139 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p)` | E.careAll 内的地块遍历回调：检查每块地同时有 crop 和 issue 时调用 finishIssue 立即处理问题并给计数器 count 加 1。 |  |
| <a id="u-e12cf024c0"></a>L144–153 | 函数 | 　↳ `E.harvestAll(state, now)` | 引擎方法 E.harvestAll：一键收获全部已成熟、无问题且有作物的地块，收集每块的收获名称与数量（含变异提示）拼成汇总文案，没有可收作物时返回失败提示。 | → [`harvestPlot`](#u-802e434233) |
| <a id="u-2554331e2c"></a>L146–150 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p, index)` | E.harvestAll 内的地块遍历回调：跳过空地、有问题或未成熟地块，对其余地块调用 harvestPlot 并把名称与产量（及变异数）追加到收获汇总数组。 |  |
| <a id="u-95f55ddea1"></a>L156–159 | 函数 | 　↳ `E.processQueueList(state)` | 引擎方法 E.processQueueList：确保 state.processQueue 是数组（缺失时初始化为空数组）并返回当前加工队列引用。 | ← [`rescheduleEstimates`](#u-4717e3a4d4) [`E.processItem`](#u-49c0ef835e) [`E.tickProcessQueue`](#u-4ad0502e0b) |
| <a id="u-4717e3a4d4"></a>L161–167 | 函数 | 　↳ `rescheduleEstimates(state)` | 内部函数 rescheduleEstimates：按加工队列顺序重排第 2 单起的预计 startAt 与 doneAt，使后一单的开工时间等于前一单的完成时间。 | → [`E.processQueueList`](#u-95f55ddea1)<br>← [`E.processItem`](#u-49c0ef835e) |
| <a id="u-49c0ef835e"></a>L170–223 | 函数 | 　↳ `E.processItem(state, productId, count, now)` | 引擎方法 E.processItem：把指定数量的原料排入加工队列——校验产品可加工、队列未满（上限 maxJobs，默认 12）与库存充足后扣减库存，并按优质优先、精良其次的顺序消耗品质标签，把高级标签数量记录进工单。 | → [`E.processQueueList`](#u-95f55ddea1) [`rescheduleEstimates`](#u-4717e3a4d4)<br>← [`E.processAllQueued`](#u-6f78314f91) |
| <a id="u-6f78314f91"></a>L226–246 | 函数 | 　↳ `E.processAllQueued(state, now)` | 引擎方法 E.processAllQueued：一键把仓库中所有可加工且有库存的原料送入加工队列，先按各原料高级品质标签占比从高到低排序再依次调用 E.processItem 批量入队。 | → [`rank`](#u-f17b6bd03f) [`E.processItem`](#u-49c0ef835e) |
| <a id="u-0bd5524190"></a>L228–231 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).filter(fn) callback(id)` | E.processAllQueued 内的候选筛选回调：从 PRODUCTS 中挑出具有 processTo 加工产物且当前库存大于 0 的原料 id 列表。 |  |
| <a id="u-f17b6bd03f"></a>L233–237 | 函数 | 　　↳ `rank(id)` | E.processAllQueued 内的 rank 排序权重函数：计算某原料库存中优质与精良标签的加权占比（(优质*2+精良)/库存总数），占比越高的原料越优先入队加工。 | ← [`E.processAllQueued`](#u-6f78314f91) |
| <a id="u-93d7bb7021"></a>L238 | 回调 | 　　↳ `ids.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-4ad0502e0b"></a>L249–274 | 函数 | 　↳ `E.tickProcessQueue(state, now, events)` | 引擎方法 E.tickProcessQueue：结算到点的加工工单——把队首已完成工单的产物入库并累加对应精良/优质品质标签、推进 process 庄务，出队后把下一单的开工时间顺接到刚完成时刻，循环直到队首未完工。 | → [`E.processQueueList`](#u-95f55ddea1) |
| <a id="u-6676476a52"></a>L276–291 | 函数 | 　↳ `E.clearPlot(state, index)` | 引擎方法 E.clearPlot：强制清空指定地块（不返还种子与缘元），重置作物、时间、问题、排期、停工与祝福层等全部字段为空地状态。 |  |
| <a id="u-2fbc31fb48"></a>L293–302 | 函数 | 　↳ `E.clearPen(state, index)` | 引擎方法 E.clearPen：强制清空指定畜栏（不返还幼崽资金），清空 animalId、把状态置回 empty、出产时间归零并把洁净度恢复 100。 |  |
| <a id="u-fbff534d27"></a>L304–316 | 函数 | 　↳ `E.clearPond(state, index)` | 引擎方法 E.clearPond：强制清空指定鱼塘（不返还鱼苗资金），清空鱼种、把状态置回 empty、重置放养/成熟时间与投喂标记并把水质恢复为 90。 |  |
| <a id="u-534495923d"></a>L319–330 | 函数 | 　↳ `startBuild(state, kind, index, now)` | 内部函数 startBuild：发起田地/畜栏/鱼塘扩建施工——按 D.EXPAND 读取第 index 档价格与所需等级，校验对应业务等级和缘元后扣款并把 { kind, doneAt } 施工单推入 state.builds。 | ← [`E.expand`](#u-2a3486d2df) |
| <a id="u-2a3486d2df"></a>L332–340 | 函数 | 　↳ `E.expand(state, kind, now)` | 引擎方法 E.expand：扩建下一块田/栏/塘的入口，计算已拥有数量与施工中同类扩建单数得到下标，校验未达 CONFIG 最大上限后调用 startBuild 扣费开工。 | → [`startBuild`](#u-534495923d) |
| <a id="u-2eec7d3373"></a>L336 | 回调 | 　　↳ `state.builds.filter(fn) callback(b)` | （内联小回调） |  |
| <a id="u-42d327d297"></a>L343–371 | 函数 | 　↳ `E.startUpgrade(state, kind, now)` | 引擎方法 E.startUpgrade：发起田地、牧场、鱼塘或客栈升级——校验项目存在且不在施工中、还有更高等级定义，客栈额外校验客栈评级门槛（其余校验业务等级），满足后进入施工流程。 |  |

### `public/_v024/minigames/pass/farm/js/engine-inn.js` <a id="f-81ee7900c4"></a>

> 前端侧客栈经营与游商规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-inn.js 原样同步）：在浏览器端提供上菜、庄务领奖、产物出售与游商到访/收购逻辑，与服务端共享同一套规则。

- 类型 js · 246 行 · 11,229 字节 · blob `d90bae9812` · 解析：acorn (module) · 索引单元 12
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 内容完全相同的副本：[`app/farm-engine/engine-inn.js`](02-backend.md#f-84177ca8d6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-cc4cc991a8"></a>L6–246 | 语句 | `(IIFE)()` | 客栈与仓库经营模块的整体 IIFE（engine-inn.js 文件主体）：在 window.YYZ_ENGINE 上实现按口味范围/饮品需求选菜上菜（serveOrder）、批次接待与评级小费结算、每日庄务任务与总奖励领取、非原料类产物品质溢价出售，以及到访游商的报价生成、定时刷新与限量收购。 |  |
| <a id="u-7166536e5c"></a>L6–246 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fbbd9ca759"></a>L15–108 | 函数 | 　↳ `E.serveOrder(state, index, now, dishId)` | 引擎方法 E.serveOrder：给指定座位客人上菜——校验订单处于 waiting 阶段后，判断所选菜是饮品还是食物，匹配客人剩余饮品/菜品需求或口味偏好范围（pref）决定上菜模式并消耗库存结算。 |  |
| <a id="u-8384c2d340"></a>L110–116 | 函数 | 　↳ `E.claimDaily(state)` | 引擎方法 E.claimDaily：领取每日庄务全清大奖，校验当天未领过且 E.allTasksDone 全部任务已完成，发放 TASK_BONUS 缘元并标记 daily.claimed。 |  |
| <a id="u-c26588a10f"></a>L119–128 | 函数 | 　↳ `E.claimTask(state, taskKey)` | 引擎方法 E.claimTask：领取单项已完成庄务奖励——按 taskKey 找到当天任务，校验未领取且进度达标后标记 claimed 并把 t.reward 缘元加入余额。 |  |
| <a id="u-fcbc59c319"></a>L121 | 回调 | 　　↳ `tasks.find(fn) callback(x)` | （内联小回调） |  |
| <a id="u-e4fa62d62d"></a>L130–153 | 函数 | 　↳ `E.sellProduct(state, productId, count)` | 引擎方法 E.sellProduct：出售仓库产物——原材料（kind==='crop'）拒绝常价直售并引导交给游商或加工做菜，其余产物按库存与精良/优质标签占比计算溢价比例（精良 +15%、优质 +35%）后扣货结款。 |  |
| <a id="u-11e9e16b29"></a>L156–178 | 函数 | 　↳ `E.rollMerchantOffers(state)` | 引擎方法 E.rollMerchantOffers：随机生成到访游商的收购报价列表——从作物、畜产、鱼获三类有售价的物品池中抽取 minOffers 到 maxOffers 种不重复商品并计算各自的收购价与额度。 | ← [`E.ensureMerchant`](#u-bf8d310a55) |
| <a id="u-dfc008f2de"></a>L158–161 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).filter(fn) callback(id)` | E.rollMerchantOffers 内的候选商品池筛选：从 D.PRODUCTS 中选出类别为 crop、ranch 或 fish 且基础售价 sell 大于 0 的原料类商品 id。 |  |
| <a id="u-bf8d310a55"></a>L180–209 | 函数 | 　↳ `E.ensureMerchant(state, now)` | 引擎方法 E.ensureMerchant：维护游商到访状态机——首次调用时初始化游商结构并把首次到访排在 1 分钟后；已在到访期且超过 until 时间则结束本次到访、清空报价并排定下次到访时间（返回是否改动存档）。 | → [`E.rollMerchantOffers`](#u-11e9e16b29)<br>← [`E.sellToMerchant`](#u-5b5e8970e3) |
| <a id="u-db920e9ff9"></a>L211–213 | 函数 | 　↳ `E.merchantActive(state, now)` | 引擎方法 E.merchantActive：判断游商当前是否在庄内营业，返回 state.merchant.active 为真且当前时间 now 小于到访截止时间 until 的布尔值。 | ← [`E.sellToMerchant`](#u-5b5e8970e3) |
| <a id="u-5b5e8970e3"></a>L215–243 | 函数 | 　↳ `E.sellToMerchant(state, productId, count, now)` | 引擎方法 E.sellToMerchant：把仓库物品卖给当前到访的游商——先刷新游商状态并确认正在营业，再匹配报价商品与剩余收购额度，按库存、剩余额度和玩家出售数量三者的最小值成交结算。 | → [`E.ensureMerchant`](#u-bf8d310a55) [`E.merchantActive`](#u-db920e9ff9) |

### `public/_v024/minigames/pass/farm/js/engine-pond.js` <a id="f-8c94478873"></a>

> 前端侧鱼塘与养殖照料规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-pond.js 原样同步）：在浏览器端提供投苗、撒食、增氧、起网及养殖区一键照料/收获计算。

- 类型 js · 156 行 · 6,720 字节 · blob `33d1f606df` · 解析：acorn (module) · 索引单元 18
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 内容完全相同的副本：[`app/farm-engine/engine-pond.js`](02-backend.md#f-08cf591515)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-80616faefb"></a>L6–156 | 语句 | `(IIFE)()` | 鱼塘养殖模块的整体 IIFE（engine-pond.js 文件主体）：挂载鱼塘相关引擎方法，覆盖买苗放养等级/花费校验、撒食缩短生长并改善水质、增氧提升水质、结合天气与升级加成起网收获（水质影响鳞肉产量）、多塘一键起网，以及牧场+鱼塘联合的一键投喂清洁与收获汇总。 |  |
| <a id="u-52a3d201b3"></a>L6–156 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e5111073e2"></a>L13–15 | 函数 | 　↳ `getPond(state, index)` | 内部函数 getPond：按数组下标安全读取 state.ponds 中的一口鱼塘对象，不存在时返回 null。 | ← [`E.stockPond`](#u-ab70734c31) [`E.feedPond`](#u-51f475fbc1) [`E.oxygenatePond`](#u-0d9b3ba074) [`harvestPond`](#u-adf38379de) [`E.harvestPond`](#u-d08665e3c5) |
| <a id="u-c733b644d4"></a>L17–19 | 函数 | 　↳ `pondLevel(state)` | 内部函数 pondLevel：读取当前玩家鱼塘业务的等级（E.levels(state).pond.level），用于鱼苗品种解锁判断。 | ← [`E.stockPond`](#u-ab70734c31) |
| <a id="u-ab70734c31"></a>L21–41 | 函数 | 　↳ `E.stockPond(state, index, speciesId, now)` | 引擎方法 E.stockPond：向空鱼塘投苗放养——校验鱼塘存在且为空、鱼种存在、鱼塘等级达标且缘元足够，扣鱼苗费后把该塘重置为 growing 状态并设置生长周期与初始水质 90。 | → [`getPond`](#u-e5111073e2) [`pondLevel`](#u-c733b644d4) |
| <a id="u-51f475fbc1"></a>L43–56 | 函数 | 　↳ `E.feedPond(state, index, now)` | 引擎方法 E.feedPond：给生长中的鱼塘撒食——每轮限撒一次、扣除 CONFIG.feedPondCost，把剩余生长时间缩短约 28%（乘 0.72），同时把水质提升 12 点（上限 100）并推进 feedpond 任务。 | → [`getPond`](#u-e5111073e2)<br>← [`E.livestockCareAll`](#u-13bf691470) |
| <a id="u-0d9b3ba074"></a>L58–67 | 函数 | 　↳ `E.oxygenatePond(state, index)` | 引擎方法 E.oxygenatePond：给水质未达 96 的鱼塘增氧，扣除 CONFIG.oxygenCost 缘元后把水质提升 25（上限 100）并推进 feedpond 任务进度。 | → [`getPond`](#u-e5111073e2) |
| <a id="u-adf38379de"></a>L69–98 | 函数 | 　↳ `harvestPond(state, index, now)` | 内部函数 harvestPond：结算一口已达 ready 状态鱼塘的内部收获逻辑——结合鱼塘升级与气候加成计算各产出物数量，按水质规则调整（低于 60 减产、高于 90 鳞肉多收）后经 E.addGain 入库品质与变异，累计农场经验与任务后把鱼塘重置为空塘并返回各产出明细文本。 | → [`getPond`](#u-e5111073e2)<br>← [`E.harvestPond`](#u-d08665e3c5) [`E.harvestAllPonds`](#u-2629b0160b) |
| <a id="u-eba22cade6"></a>L77–93 | 回调 | 　　↳ `Object.keys(species.yield).forEach(fn) callback(id)` | 鱼塘起网收获的内部循环：遍历该鱼种各项产出物，按升级与气候加成计算数量并应用水质规则（低于 60 减产、高于 90 鳞肉多收一份），经 E.addGain 入仓品质与变异后拼接中文收获明细。 |  |
| <a id="u-d08665e3c5"></a>L100–106 | 函数 | 　↳ `E.harvestPond(state, index, now)` | 引擎方法 E.harvestPond：给单口已达 ready 状态的鱼塘起网收获，调用内部收获结算函数后返回 ok 与拼接好的鱼获清单文案。 | → [`getPond`](#u-e5111073e2) [`harvestPond`](#u-adf38379de)<br>← [`E.livestockHarvestAll`](#u-ba30915a62) |
| <a id="u-2629b0160b"></a>L108–118 | 函数 | 　↳ `E.harvestAllPonds(state, now)` | 引擎方法 E.harvestAllPonds：一键起网所有鱼群已成熟（state==='ready'）的鱼塘，汇总各塘收获清单文本，没有可收鱼塘时返回失败提示。 | → [`harvestPond`](#u-adf38379de) |
| <a id="u-fd1f9c4639"></a>L110–115 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, index)` | E.harvestAllPonds 内的遍历回调：对每个放有鱼种且状态为 ready 的鱼塘调用内部 harvestPond 结算并把产出文本追加到汇总数组。 |  |
| <a id="u-13bf691470"></a>L121–133 | 函数 | 　↳ `E.livestockCareAll(state, now)` | 引擎方法 E.livestockCareAll：养殖区一键照料——自动给饥饿畜栏喂食、给洁净度低于 70 的畜栏清扫、给未撒食的生长鱼塘投喂，汇总各类完成的次数并返回中文提示。 | → [`E.feedPond`](#u-51f475fbc1) |
| <a id="u-188e6ac3e7"></a>L123–126 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, i)` | E.livestockCareAll 内的畜栏遍历回调：对处于 hungry 状态的畜栏调用 E.feedPen 喂食并计数，对洁净度低于 70 的栏舍调用 E.cleanPen 清洁并计数。 |  |
| <a id="u-549f86747d"></a>L127–129 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, i)` | E.livestockCareAll 内的鱼塘遍历回调：挑出已放鱼、处于 growing 阶段且本轮未撒食的鱼塘调用 E.feedPond 投喂并累加完成塘数。 |  |
| <a id="u-ba30915a62"></a>L135–153 | 函数 | 　↳ `E.livestockHarvestAll(state, now)` | 引擎方法 E.livestockHarvestAll：一键收取所有已达 ready 状态的畜栏和鱼塘产出，分别调用 E.collectPen 与 E.harvestPond 并统计成功收取总数。 | → [`E.harvestPond`](#u-d08665e3c5) |
| <a id="u-d5b8a9b81f"></a>L137–142 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, i)` | E.livestockHarvestAll 内的畜栏遍历回调：对放有牲畜且状态为 ready 的栏位调用 E.collectPen，成功收取则把提示文案追加到汇总列表。 |  |
| <a id="u-9ccb83faa7"></a>L144–149 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, i)` | E.livestockHarvestAll 内的鱼塘遍历回调：对放有鱼且状态为 ready 的鱼塘调用 E.harvestPond，成功起网则给 pondCount 计数加 1。 |  |

### `public/_v024/minigames/pass/farm/js/engine-ranch.js` <a id="f-ebb9d9d8fd"></a>

> 前端侧牧场养殖规则副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-ranch.js 原样同步）：在浏览器端提供喂玉米、收取畜产、清扫栏舍与购买幼崽入栏规则。

- 类型 js · 139 行 · 5,885 字节 · blob `267d1bf5d5` · 解析：acorn (module) · 索引单元 14
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 内容完全相同的副本：[`app/farm-engine/engine-ranch.js`](02-backend.md#f-17c9d52cc8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-22d8f29898"></a>L5–139 | 语句 | `(IIFE)()` | 牧场养殖模块的整体 IIFE（engine-ranch.js 文件主体）：挂载牲畜养殖规则到 window.YYZ_ENGINE，包含按洁净度与升级/气候加成结算畜产与品质变异、优先消耗普通玉米再动高级标签的喂食逻辑、单栏/全部收取与清洁、幼崽购买入栏的等级/栏位/资金校验。 |  |
| <a id="u-e81b7a9235"></a>L5–139 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-413bf8b7a9"></a>L11–13 | 函数 | 　↳ `getPen(state, index)` | 内部函数 getPen：按下标读取 state.pens 中的畜栏对象，越界或不存在时返回 null。 | ← [`collectPen`](#u-b119c0d89c) [`E.feedPen`](#u-8aab75034a) [`E.collectPen`](#u-7c976b32a3) [`E.cleanPen`](#u-15b3a8f324) |
| <a id="u-b119c0d89c"></a>L15–35 | 函数 | 　↳ `collectPen(state, index)` | 内部函数 collectPen：结算一个已达 ready 状态畜栏的内部收取逻辑——按牧场升级与季节天气加成计算产量，栏舍洁净度低于 60 时减产 1 份并标记 dirty，经 E.addGain 分配品质与变异、增加牧场经验后重置栏位并返回数量明细。 | → [`getPen`](#u-413bf8b7a9)<br>← [`E.collectPen`](#u-7c976b32a3) [`E.collectAllPens`](#u-abdf3a0f2d) |
| <a id="u-20dfa66508"></a>L37–46 | 函数 | 　↳ `gainText(r)` | 内部函数 gainText（牧场）：把畜产收取结果格式化为中文说明，列出总数量、精良/优质标签数量、额外变异产出，并在因栏舍脏污少收时附上提示。 | ← [`E.collectPen`](#u-7c976b32a3) |
| <a id="u-8aab75034a"></a>L48–75 | 函数 | 　↳ `E.feedPen(state, index, now)` | 引擎方法 E.feedPen：给饥饿畜栏喂玉米——校验牲畜处于 hungry 且库存玉米满足饲料需求后，按普通无标签玉米优先、精良其次、优质最后的顺序扣减并同步扣减品质标签保持库存守恒。 | → [`getPen`](#u-413bf8b7a9) |
| <a id="u-7c976b32a3"></a>L77–83 | 函数 | 　↳ `E.collectPen(state, index)` | 引擎方法 E.collectPen：收取单个已达 ready 状态畜栏的畜产，校验栏内牲畜与产出状态后调用内部 collectPen 计算产量与变异并返回格式化提示。 | → [`getPen`](#u-413bf8b7a9) [`collectPen`](#u-b119c0d89c) [`gainText`](#u-20dfa66508) |
| <a id="u-15b3a8f324"></a>L85–92 | 函数 | 　↳ `E.cleanPen(state, index)` | 引擎方法 E.cleanPen：清洁单个洁净度未满 100 的畜栏，把 clean 直接恢复为 100 并推进 clean 庄务进度。 | → [`getPen`](#u-413bf8b7a9) |
| <a id="u-abdf3a0f2d"></a>L94–104 | 函数 | 　↳ `E.collectAllPens(state)` | 引擎方法 E.collectAllPens：一键收取全部已达 ready 状态的畜栏产出，汇总各栏收取的名称、数量与变异提示，没有可收栏位时返回失败提示。 | → [`collectPen`](#u-b119c0d89c) |
| <a id="u-acb1fa6848"></a>L96–101 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, index)` | E.collectAllPens 内的畜栏遍历回调：跳过空栏与未成熟栏，对 ready 栏位调用内部 collectPen 收获并把名称、产量及变异提示加入汇总数组。 |  |
| <a id="u-c1718efd1a"></a>L106–117 | 函数 | 　↳ `E.cleanAllPens(state)` | 引擎方法 E.cleanAllPens：一键清洁所有洁净度不足 100 的畜栏，将每栏 clean 置为 100、统计清洁栏数并按数量推进 clean 任务。 |  |
| <a id="u-dbdc44ceda"></a>L108–113 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen)` | E.cleanAllPens 内的遍历回调：把 clean 小于 100 的栏舍洁净度重置为 100 并把已清洁栏数计数加 1。 |  |
| <a id="u-8d4fef422b"></a>L119–136 | 函数 | 　↳ `E.buyAnimal(state, animalId)` | 引擎方法 E.buyAnimal：购买幼崽放入首个空畜栏——校验动物品种存在、牧场等级达标、存在空栏位且缘元足够，扣除幼崽价格后把该栏置为 hungry 状态且洁净度 100。 |  |
| <a id="u-6a82351f97"></a>L124 | 回调 | 　　↳ `state.pens.findIndex(fn) callback(pen)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/engine-state.js` <a id="f-ecb0ed234b"></a>

> 前端侧农庄公共基础引擎副本（由 tools/sync-farm.mjs 从 app/farm-engine/engine-state.js 原样同步）：在浏览器端提供日期/随机种子、品质与变异、每日任务、天气季节、订单批次与 tick 推进基础函数。

- 类型 js · 807 行 · 32,480 字节 · blob `9520d4cd36` · 解析：acorn (module) · 索引单元 80
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 内容完全相同的副本：[`app/farm-engine/engine-state.js`](02-backend.md#f-8630b70415)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ccaf15cf95"></a>L6–807 | 语句 | `(IIFE)()` | 农庄引擎公共基础模块的整体 IIFE（engine-state.js 主体）：初始化 window.YYZ_ENGINE 与 04:00 日切常量，提供按日确定性随机（dayKey/dayRandom/mulberry）、库存与品质标签拆分/扣料、变异独立乘区产出、天气季节加成、每日任务与气候轮换、地块/订单进度与问题结算、客栈批次排单与开局、等级/读档补水、批次流失惩罚和全局 tick 推进。 |  |
| <a id="u-6eacd9ab0d"></a>L6–807 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ed1dfb689c"></a>L17–20 | 函数 | 　↳ `E.dayKey(ts)` | 引擎方法 E.dayKey：把传入时间戳（秒或毫秒）按配置的每日重置小时（默认凌晨 4 点）回推偏移后，格式化为本地 YYYY-M-D 业务日期字符串。 | ← [`E.ensureDaily`](#u-b7c2cc465f) |
| <a id="u-577af6e722"></a>L23–30 | 函数 | 　↳ `seedOf(str)` | 内部函数 seedOf：用 FNV-1a 哈希算法把字符串映射为 32 位无符号整数随机种子，供按天确定性随机使用。 | ← [`E.dayRandom`](#u-171b983ff1) [`E.rollDailyClimate`](#u-ff06e11708) |
| <a id="u-8a48682d53"></a>L31–39 | 函数 | 　↳ `mulberry(seed)` | 内部函数 mulberry：实现 mulberry32 伪随机数生成器工厂，根据初始种子返回一个每次调用产出 [0,1) 均匀分布浮点数的闭包函数。 | ← [`E.dayRandom`](#u-171b983ff1) |
| <a id="u-e634d832d5"></a>L33–38 | 回调 | 　　↳ `(returned fn)()` | mulberry32 生成器返回的内部采样闭包：推进内部状态 a 并通过位运算与乘法混淆输出 [0,1) 区间的确定性伪随机小数。 |  |
| <a id="u-171b983ff1"></a>L40–42 | 函数 | 　↳ `E.dayRandom(key, salt)` | 引擎方法 E.dayRandom：以「日期 key + 盐值 salt」拼字符串经 seedOf 取种子后创建 mulberry 随机源，保证同一天同一盐值的随机序列可复现。 | → [`mulberry`](#u-8a48682d53) [`seedOf`](#u-577af6e722)<br>← [`E.rollDailyTasks`](#u-f5d64c1feb) [`E.rollDailyClimate`](#u-ff06e11708) |
| <a id="u-f15f880f1a"></a>L44–46 | 函数 | 　↳ `E.addItem(state, id, count)` | 引擎方法 E.addItem：向仓库增加指定物品 id 的数量（无库存记录时从 0 起累加）。 | ← [`E.addGain`](#u-a8325f36c1) |
| <a id="u-6e4aae2308"></a>L48–53 | 函数 | 　↳ `E.hasItems(state, need)` | 引擎方法 E.hasItems：检查仓库库存是否满足 need 字典中列出的每一种物品及其所需数量，全部满足才返回 true。 | ← [`E.hasNeed`](#u-8e042544ee) |
| <a id="u-1ced6a83c0"></a>L56–58 | 函数 | 　↳ `E.mutantCount(state, id)` | 引擎方法 E.mutantCount：读取仓库中指定物品的独立变异库存数量（state.mutant[id]），没有记录时返回 0。 | ← [`E.hasNeed`](#u-8e042544ee) |
| <a id="u-8e042544ee"></a>L60–68 | 函数 | 　↳ `E.hasNeed(state, dish)` | 引擎方法 E.hasNeed：判断当前库存能否做出指定菜品——普通原料（need）与变异原料需求（needMutant）都足够才返回 true。 | → [`E.hasItems`](#u-6e4aae2308) [`E.mutantCount`](#u-1ced6a83c0)<br>← [`E.makeableDishes`](#u-175f34c4c3) [`E.makeableFoods`](#u-d2b4ffa13e) [`E.makeableDrinks`](#u-43ee4a3b19) |
| <a id="u-8f37a91b42"></a>L70–91 | 函数 | 　↳ `E.takeNeed(state, dish)` | 引擎方法 E.takeNeed：按菜品需求扣减仓库原料并统计实际消耗的高级品质——每种原料按优质优先、精良其次的顺序扣品质标签并记录用量，供后续计算菜品品质加成（后段处理变异原料扣减）。 |  |
| <a id="u-61b6410796"></a>L94–104 | 函数 | 　↳ `E.qualitySplit(total, rand)` | 引擎方法 E.qualitySplit：把总产量按概率拆分为普通、精良（22% 区间）、优质（8% 概率）三档标签数量，可选传入自定义随机函数 rand。 | ← [`E.addGain`](#u-a8325f36c1) |
| <a id="u-a8325f36c1"></a>L107–125 | 函数 | 　↳ `E.addGain(state, id, total, rareBonusPct)` | 引擎方法 E.addGain：收获物入库统一入口——把数量取整后加入 inventory 并按 qualitySplit 累加精良/优质标签，再独立判定变异概率（基础 mutationChance + rareBonusPct）额外产出变异材料并累计到 state.mutant。 | → [`E.qualitySplit`](#u-61b6410796) [`E.addItem`](#u-f15f880f1a) |
| <a id="u-3c9c3ba39e"></a>L128–136 | 函数 | 　↳ `E.climate(state)` | 引擎方法 E.climate：汇总当日天气与当前季节对作物产量（cropPct）、畜产产量（animalPct）与稀有/变异加成（rarePct）的三项百分比加成。 |  |
| <a id="u-04540e1206"></a>L139–149 | 函数 | 　↳ `E.upgradeBonus(state, kind)` | 引擎方法 E.upgradeBonus：根据指定升级线（field/ranch/pond/inn）当前等级，累加 D.UPGRADES 配置中从 1 级到当前级的产量百分比 yieldPct 与稀有加成 rarePct。 |  |
| <a id="u-7f2b9dcd6f"></a>L151–153 | 函数 | 　↳ `E.emptyPlot()` | 引擎方法 E.emptyPlot：构造并返回一个未种植的标准空地块对象（作物、时间与问题字段全空）。 | ← [`E.createInitialState`](#u-13ca149b13) [`E.tick`](#u-189f9d13c8) |
| <a id="u-50d64849e1"></a>L155–157 | 函数 | 　↳ `E.emptyPen(id)` | 引擎方法 E.emptyPen：按栏位 id 构造一个未放养的标准空畜栏对象（状态 empty、洁净度 100）。 | ← [`E.createInitialState`](#u-13ca149b13) [`E.tick`](#u-189f9d13c8) |
| <a id="u-d01ff1feb4"></a>L159–161 | 函数 | 　↳ `E.emptyPond(id)` | 引擎方法 E.emptyPond：按塘位 id 构造一个未放鱼的标准空鱼塘对象（状态 empty、水质 90、未投喂）。 | ← [`E.tick`](#u-189f9d13c8) |
| <a id="u-f5d64c1feb"></a>L167–188 | 函数 | 　↳ `E.rollDailyTasks(key)` | 引擎方法 E.rollDailyTasks：用日期种子确定性随机抽取每日庄务——从 TASK_POOL 按难度 1/2/3 分组不放回抽 4 个简单 + 2 个中等任务，另有 10% 概率加入困难任务。 | → [`E.dayRandom`](#u-171b983ff1) [`pick`](#u-9682e6a595)<br>← [`E.ensureDaily`](#u-b7c2cc465f) |
| <a id="u-484f9350fd"></a>L170 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-d0e6b9251b"></a>L171 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-21f58b84ea"></a>L172 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-9682e6a595"></a>L173–180 | 函数 | 　　↳ `pick(arr, n)` | 内部辅助函数 pick：从数组 arr 中用传入的日种子随机函数 rand 不放回地随机抽取 n 个元素，返回新数组且不改动原列表。 | ← [`E.rollDailyTasks`](#u-f5d64c1feb) |
| <a id="u-4112168edf"></a>L185–187 | 回调 | 　　↳ `chosen.map(fn) callback(t)` | E.rollDailyTasks 内的任务映射：把抽中的任务模板转成运行期任务实例，附带初始进度 0、难度对应的目标奖励（E.TASK_REWARD）及未领取标记。 |  |
| <a id="u-ff06e11708"></a>L190–206 | 函数 | 　↳ `E.rollDailyClimate(key)` | 引擎方法 E.rollDailyClimate：按日期 key 确定当日季节与天气——季节按 epochDays/seasonDays 周期在 SEASONS 列表中轮转，天气用日种子在 WEATHERS 中随机抽取，返回两者的产出加成字段。 | → [`E.dayRandom`](#u-171b983ff1) [`seedOf`](#u-577af6e722)<br>← [`E.ensureDaily`](#u-b7c2cc465f) |
| <a id="u-e5933b2046"></a>L208–218 | 函数 | 　↳ `E.tasks(state)` | 引擎方法 E.tasks：把存档里的每日任务进度列表映射成前端视图结构（id、文案、封顶后的进度 count、目标 target、完成 done 与已领 claimed 状态）。 | ← [`E.allTasksDone`](#u-5a0531201d) |
| <a id="u-d57f9750b6"></a>L210–217 | 回调 | 　　↳ `(daily.tasks \|\| []).map(fn) callback(t)` | E.tasks 内的任务映射回调：把单条任务记录格式化为展示对象，进度封顶在目标值以内并计算是否已完成与是否已领奖。 |  |
| <a id="u-5a0531201d"></a>L220–223 | 函数 | 　↳ `E.allTasksDone(state)` | 引擎方法 E.allTasksDone：判断今日是否存在庄务任务且 E.tasks 返回的每一项任务进度均已达标（done 全部为真）。 | → [`E.tasks`](#u-e5933b2046) |
| <a id="u-149934dfde"></a>L222 | 回调 | 　　↳ `list.every(fn) callback(t)` | （内联小回调） |  |
| <a id="u-e3719a3922"></a>L225–236 | 函数 | 　↳ `E.progressTask(state, key, n)` | 引擎方法 E.progressTask：给指定 key 的当日未完成任务推进 n（默认 1）点进度（封顶在 target），返回 1 表示本次有推进、0 表示无匹配任务或已完成。 | ← [`E.tick`](#u-189f9d13c8) |
| <a id="u-2df0a49aeb"></a>L238–243 | 函数 | 　↳ `E.plotStatus(p, now)` | 引擎方法 E.plotStatus：返回地块当前状态标签——空地 empty、有问题待处理 issue、已到成熟期 ready 或生长中 growing。 |  |
| <a id="u-c3d094012a"></a>L245–249 | 函数 | 　↳ `E.plotRemaining(p, now)` | 引擎方法 E.plotRemaining：计算地块距离成熟的剩余毫秒数，若因问题处于停工状态则返回冻结在 stoppedAt 时的剩余时长。 | ← [`E.plotProgress`](#u-aab91bc687) |
| <a id="u-9b3ce940bd"></a>L252–284 | 函数 | 　↳ `E.settlePlotIssueState(p, now, events, index)` | 引擎方法 E.settlePlotIssueState：结算单块作物地块的问题触发状态——清理已经过期或无效的排期问题（pending），或到达 issueAt 时把 pending 转为正式问题 issue、记录停工时刻 stoppedAt 并暂停成熟提示。 | ← [`E.hydrate`](#u-b420d0cc1a) [`E.tick`](#u-189f9d13c8) |
| <a id="u-aab91bc687"></a>L286–291 | 函数 | 　↳ `E.plotProgress(p, now)` | 引擎方法 E.plotProgress：计算作物生长进度比例（0 到 1），用 1 减去剩余时间占该作物总生长周期 growMs 的比值。 | → [`E.plotRemaining`](#u-c3d094012a) |
| <a id="u-015f111fed"></a>L293–297 | 函数 | 　↳ `E.orderRemaining(order, now)` | 引擎方法 E.orderRemaining：按订单所处阶段返回剩余毫秒数——等餐阶段取耐心截止剩余时间，用餐阶段取用餐结束剩余时间，离店阶段返回 0。 | ← [`E.orderProgress`](#u-0b74c94e27) |
| <a id="u-0b74c94e27"></a>L299–303 | 函数 | 　↳ `E.orderProgress(order, now)` | 引擎方法 E.orderProgress：返回订单当前阶段的进度比例（0 到 1），等餐按 patienceMs、用餐按 CONFIG.eatMs 归一化。 | → [`E.orderRemaining`](#u-015f111fed) |
| <a id="u-cbceb8108d"></a>L305–318 | 函数 | 　↳ `E.feedBatch(state, now)` | 引擎方法 E.feedBatch（水质自然衰减）：按 waterTickMs 周期步长结算各已放鱼鱼塘的水质自然下降，每步扣 1 点且最低不低于 35，推进 lastWaterAt 计时并返回水质是否有变化。 | ← [`E.hydrate`](#u-b420d0cc1a) [`E.tick`](#u-189f9d13c8) |
| <a id="u-280f4b61d1"></a>L307–316 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p)` | E.feedBatch 内的鱼塘水质衰减循环：对距离上次结算累计了整周期步数的鱼塘扣减对应水质点数（下限 35）并把 lastWaterAt 向前推进相应毫秒。 |  |
| <a id="u-78228d849d"></a>L321–340 | 函数 | 　↳ `E.makeOrder(slot, spec, now)` | 引擎方法 E.makeOrder：按槽位号、客人点单规格 spec 与当前时间构造一个客栈订单对象，初始化等待阶段、偏好范围、饮品/菜品份数、老饕事件和耐心截止时间。 | ← [`E.fillSlot`](#u-1f3fa225c4) |
| <a id="u-f50a6a7a45"></a>L343–345 | 函数 | 　↳ `E.isDrink(dish)` | 引擎方法 E.isDrink：判断一道菜品是否属于饮品（dish.drink 为真或分类 cat 为「饮品」）。 | ← [`E.makeableFoods`](#u-d2b4ffa13e) [`E.makeableDrinks`](#u-43ee4a3b19) |
| <a id="u-175f34c4c3"></a>L348–350 | 函数 | 　↳ `E.makeableDishes(state)` | 引擎方法 E.makeableDishes：筛选出当前仓库原料（含变异需求）足够制作的全部菜品列表（含饮品与食物）。 | → [`E.hasNeed`](#u-8e042544ee)<br>← [`E.rollOrderSpec`](#u-759b08682d) |
| <a id="u-7ee6eb3300"></a>L349 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-d2b4ffa13e"></a>L352–354 | 函数 | 　↳ `E.makeableFoods(state)` | 引擎方法 E.makeableFoods：筛选出当前库存能制作且不属于饮品的食物菜品列表。 | → [`E.isDrink`](#u-f50a6a7a45) [`E.hasNeed`](#u-8e042544ee)<br>← [`E.rollOrderSpec`](#u-759b08682d) [`E.startBatch`](#u-2f842406ee) |
| <a id="u-741159de50"></a>L353 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-43ee4a3b19"></a>L356–358 | 函数 | 　↳ `E.makeableDrinks(state)` | 引擎方法 E.makeableDrinks：筛选出当前库存能制作且属于饮品分类的菜品列表。 | → [`E.isDrink`](#u-f50a6a7a45) [`E.hasNeed`](#u-8e042544ee)<br>← [`E.rollOrderSpec`](#u-759b08682d) |
| <a id="u-2cb85c509d"></a>L357 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-ab136d229d"></a>L361–376 | 函数 | 　↳ `E.pickWeightedDish(list, r, counts)` | 引擎方法 E.pickWeightedDish：按菜品 weight 加权随机挑一道菜，内部权重函数会对本轮已出现过的锚点菜按出现次数降权（除以 1+2*已选次数）以减少重复点同一道菜。 | → [`w`](#u-f31cf659a5)<br>← [`E.rollOrderSpec`](#u-759b08682d) |
| <a id="u-f31cf659a5"></a>L362–367 | 函数 | 　　↳ `w(d)` | E.pickWeightedDish 内的菜品权重函数：基础权重取 d.weight（默认 100）除以 1 + 本轮已出现次数的两倍，实现重复锚点菜降权。 | ← [`E.pickWeightedDish`](#u-ab136d229d) |
| <a id="u-759b08682d"></a>L378–433 | 函数 | 　↳ `E.rollOrderSpec(state, rand, counts)` | 引擎方法 E.rollOrderSpec：随机生成一份客人点单规格——优先从当前可做的食物（不足时退到可做菜品）中抽取，按 prefChance 概率产生口味偏好范围（品类或具体材料）、按 gourmetChance 概率产生老饕事件及对应需求份数。 | → [`E.makeableFoods`](#u-d2b4ffa13e) [`E.makeableDishes`](#u-175f34c4c3) [`E.pickWeightedDish`](#u-ab136d229d) [`E.innBonus`](#u-6e7a6b3bc7) [`E.makeableDrinks`](#u-43ee4a3b19)<br>← [`E.startBatch`](#u-2f842406ee) |
| <a id="u-b6d636154f"></a>L436–440 | 函数 | 　↳ `E.dishMatchesPref(dish, pref)` | 引擎方法 E.dishMatchesPref：判断菜品是否符合客人点单的口味偏好范围——无偏好时恒真，type 为 cat 时比对菜品分类，否则检查菜品配方 need 是否包含指定材料。 |  |
| <a id="u-11068fac1a"></a>L442–444 | 函数 | 　↳ `E.initialOrders(now)` | 引擎方法 E.initialOrders：返回初始空订单座位数组（开局尚未接待客人时为空列表 []）。 |  |
| <a id="u-0beab4432c"></a>L446–448 | 函数 | 　↳ `E.minDishesToOpen()` | 引擎方法 E.minDishesToOpen：读取开始客栈营业所需的最少可做菜品种类数（取配置 I.minDishesToOpen，默认 5 道）。 | ← [`E.startBatch`](#u-2f842406ee) |
| <a id="u-4deef83378"></a>L450–456 | 函数 | 　↳ `E.batchDishCap(state)` | 引擎方法 E.batchDishCap：计算营业批次内同一道菜最多可点份数上限，按批次总人数乘 sameDishCapRatio（默认 0.35）向上取整并不低于最小上限 minCap（默认 3）。 |  |
| <a id="u-2f842406ee"></a>L458–482 | 函数 | 　↳ `E.startBatch(state, now)` | 引擎方法 E.startBatch：开启一轮客栈营业批次——校验当前无进行中批次且可做食物不少于最低门槛后，随机决定本批接待总人数并初始化批次计数，生成整批客人的点单队列。 | → [`E.makeableFoods`](#u-d2b4ffa13e) [`E.minDishesToOpen`](#u-0beab4432c) [`E.rollOrderSpec`](#u-759b08682d) [`E.innSlots`](#u-8339c57aba) [`E.fillSlot`](#u-1f3fa225c4) |
| <a id="u-8339c57aba"></a>L484–489 | 函数 | 　↳ `E.innSlots(state)` | 引擎方法 E.innSlots：获取客栈当前可用接待座位数——客栈升级后取对应升级等级定义的 slots，未升级时取配置默认 I.slots。 | ← [`E.startBatch`](#u-2f842406ee) |
| <a id="u-6e7a6b3bc7"></a>L491–502 | 函数 | 　↳ `E.innBonus(state)` | 引擎方法 E.innBonus：累加客栈当前升级等级带来的耐心时长加成 patiencePct、小费加成 tipPct 和老饕出现率加成 gourmetPct。 | ← [`E.rollOrderSpec`](#u-759b08682d) [`E.fillSlot`](#u-1f3fa225c4) |
| <a id="u-1f3fa225c4"></a>L504–521 | 函数 | 　↳ `E.fillSlot(state, slot, now)` | 引擎方法 E.fillSlot：从点单队列取一份规格填充指定空座位——避开其他在座客人已选中的角色随机分配顾客形象，套用客栈耐心加成后创建订单对象放入 state.orders。 | → [`E.innBonus`](#u-6e7a6b3bc7) [`E.makeOrder`](#u-78228d849d)<br>← [`E.startBatch`](#u-2f842406ee) [`E.tick`](#u-189f9d13c8) |
| <a id="u-bb34cbecab"></a>L511–513 | 回调 | 　　↳ `state.orders.forEach(fn) callback(o, i)` | E.fillSlot 内的在座顾客去重遍历：把其他非本槽位且非离店状态的顾客 customerId 记录进已占用集合，避免同一客人同时坐两位。 |  |
| <a id="u-4773d0147d"></a>L514 | 回调 | 　　↳ `D.CUSTOMERS.filter(fn) callback(c)` | （内联小回调） |  |
| <a id="u-2a19d2a13f"></a>L523–526 | 函数 | 　↳ `E.batchFinished(state)` | 引擎方法 E.batchFinished：判断当前营业批次是否已完成——批次对象存在且处于 active 状态并且标记了 done。 |  |
| <a id="u-8da0986793"></a>L529–532 | 函数 | 　↳ `E.upgradeDef(kind, level)` | 引擎方法 E.upgradeDef：在指定升级线配置表（D.UPGRADES[kind]）中查找等级等于 level 的升级定义项，找不到时返回 null。 |  |
| <a id="u-e95db81d5b"></a>L531 | 回调 | 　　↳ `list.find(fn) callback(u)` | （内联小回调） |  |
| <a id="u-13ca149b13"></a>L534–579 | 函数 | 　↳ `E.createInitialState(now)` | 引擎方法 E.createInitialState：创建一份全新的 v1 农庄初始存档（初始缘元、农场/牧场/鱼塘经验与客栈声望初值、预置几块不同进度含杂草问题的示范田以及后续空栏/空塘、默认升级与库存结构）。 | → [`E.emptyPlot`](#u-7f2b9dcd6f) [`E.emptyPen`](#u-50d64849e1) [`E.ensureDaily`](#u-b7c2cc465f)<br>← [`E.hydrate`](#u-b420d0cc1a) |
| <a id="u-b7c2cc465f"></a>L581–614 | 函数 | 　↳ `E.ensureDaily(state, now)` | 引擎方法 E.ensureDaily：确保存档的每日数据与当前业务日期 key 对齐——跨日时重置 daily 并重新掷当天庄务、天气季节与批次状态；同日缺失字段（任务、天气或批次）时补全默认值。 | → [`E.dayKey`](#u-ed1dfb689c) [`E.rollDailyClimate`](#u-ff06e11708) [`E.rollDailyTasks`](#u-f5d64c1feb)<br>← [`E.createInitialState`](#u-13ca149b13) [`E.hydrate`](#u-b420d0cc1a) |
| <a id="u-fd2a96466d"></a>L616–635 | 函数 | 　↳ `E.levels(state)` | 引擎方法 E.levels：根据农场、牧场、鱼塘各自经验值对照 D.LEVELS 阈值表计算当前等级、本级起点、下一级门槛与升级进度比例。 |  |
| <a id="u-b508620e32"></a>L619–632 | 回调 | 　　↳ `['farm', 'ranch', 'pond'].forEach(fn) callback(key)` | E.levels 内的业务线遍历回调：为 farm、ranch、pond 三条线分别用对应经验字段算出等级与到下一级的进度比例并写入返回对象。 |  |
| <a id="u-b420d0cc1a"></a>L637–663 | 函数 | 　↳ `E.hydrate(raw, now)` | 引擎方法 E.hydrate：把存档里的原始农庄 JSON 补水为可用运行态——版本或核心数组不符时重建初始存档；有效存档则刷新每日数据并结算离线期间的作物问题、牲畜与鱼塘成熟状态。 | → [`E.createInitialState`](#u-13ca149b13) [`E.ensureDaily`](#u-b7c2cc465f) [`E.settlePlotIssueState`](#u-9b3ce940bd) [`E.feedBatch`](#u-cbceb8108d) |
| <a id="u-dbaf8fe40a"></a>L644–646 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p)` | E.hydrate 内的作物地块补水遍历：逐块调用 E.settlePlotIssueState 结算离线期间的排期问题触发与状态推进。 |  |
| <a id="u-e48770f529"></a>L648–650 | 回调 | 　　↳ `state.pens.forEach(fn) callback(p)` | E.hydrate 内的畜栏补水遍历：把离线期间已到成熟时刻 readyAt 的 producing 畜栏状态推进为可收取的 ready。 |  |
| <a id="u-4684acf1fb"></a>L652–654 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p)` | E.hydrate 内的鱼塘补水遍历：把离线期间已过 readyAt 的 growing 鱼塘状态推进为可起网的 ready。 |  |
| <a id="u-53ea2afd27"></a>L666–688 | 函数 | 　↳ `E.settleBatchPenalty(state, b)` | 引擎方法 E.settleBatchPenalty：结算客栈营业批次的客人流失惩罚（只结算一次）——按流失客人数占批次总人数的比例扣减部分营业收入（保底余额不为负）并按比例扣减客栈声望进度。 | ← [`E.tick`](#u-189f9d13c8) |
| <a id="u-189f9d13c8"></a>L690–804 | 函数 | 　↳ `E.tick(state, now)` | 引擎方法 E.tick：农庄主时间推进函数——依次结算农田问题触发与成熟事件、畜栏与鱼塘产出成熟、升级施工完工，以及后续加工队列与客栈订单超时/用餐/散场推进，返回状态变更标记与提示事件数组。 | → [`E.settlePlotIssueState`](#u-9b3ce940bd) [`E.emptyPlot`](#u-7f2b9dcd6f) [`E.emptyPen`](#u-50d64849e1) [`E.emptyPond`](#u-d01ff1feb4) [`E.feedBatch`](#u-cbceb8108d) [`E.fillSlot`](#u-1f3fa225c4) …+2 |
| <a id="u-03be00a722"></a>L694–701 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p, index)` | E.tick 内的农田遍历：对种有作物的地块调用 E.settlePlotIssueState 结算问题状态，若首次进入无问题的可收获状态则推送「作物成熟了」事件。 |  |
| <a id="u-801205381b"></a>L703–709 | 回调 | 　　↳ `state.pens.forEach(fn) callback(p, index)` | E.tick 内的畜栏遍历：把已到 readyAt 的 producing 畜栏转为 ready 并推送「第 X 栏的某牲畜可以收取了」提示事件。 |  |
| <a id="u-98608e6526"></a>L711–717 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p, index)` | E.tick 内的鱼塘遍历：把已到 readyAt 的 growing 鱼塘转为 ready 并推送「第 X 号塘的某鱼可以起网了」提示事件。 |  |
| <a id="u-748a8e9dd7"></a>L738–750 | 回调 | 　　↳ `['field', 'ranch', 'pond', 'inn'].forEach(fn) callback(kind)` | E.tick 内的升级施工结算循环：遍历田地/牧场/鱼塘/客栈四条升级线，施工截止时间一到就提升等级并清零 busyUntil，遇到非有限数值的异常计时器则清零兜底。 |  |
| <a id="u-c7bfa7d600"></a>L762–800 | 回调 | 　　↳ `state.orders.forEach(fn) callback(order, slot)` | E.tick 内的客栈订单状态推进：处理等待超时离开（累计本批流失人数 left）、用餐完毕转离店，以及离店倒计时结束后按营业批次规则腾位/散场（不再无限自动补客）。 |  |
| <a id="u-26e0aec82b"></a>L782 | 回调 | 　　　↳ `state.orders.some(fn) callback(o)` | （内联小回调） |  |
| <a id="u-c95a0a634c"></a>L783 | 回调 | 　　　↳ `state.orders.some(fn) callback(o)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/ui-farm.js` <a id="f-bdf962131f"></a>

> 农场页 HTML 视图模块（farm/js/ui-farm.js）：在 window.YYZ_UI 上挂载农场子页面渲染函数 U.farm——生成种子行囊选择栏、3×2 田垄各状态地块卡片（含倒计时进度条与问题照料/收获/播种按钮）以及一键照料收获和扩建升级面板。

- 类型 js · 169 行 · 11,038 字节 · blob `544c2c2f49` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-854c0947ac"></a>L4–169 | 语句 | `(IIFE)()` | 农场页视图模块 IIFE（ui-farm.js）：在共享视图命名空间 U 上实现农场页 HTML 渲染（包括种子行囊选择列表、田块状态卡片与一键照料/收获、扩建升级面板），只根据服务端快照和当前选中种子生成界面。 |  |
| <a id="u-4628c105d8"></a>L4–169 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fe7a025523"></a>L12 | 函数 | 　↳ `nowSynced()` | 校准时间箭头函数 nowSynced：优先调用页面全局挂载的服务器时间校准函数 window.YYZ_NOW() 获取当前毫秒时间，未挂载时回退使用本地 Date.now()（多个 UI 模块共用此定义）。 | ← [`U.farm`](#u-9159d3a01b) |
| <a id="u-1795624091"></a>L13–19 | 函数 | 　↳ `growText(ms)` | 生长时长格式化函数 growText：把毫秒时长转成中文简短说明——满 1 分钟时按分钟显示（整数分钟直接取整、非整数保留一位小数），不足 1 分钟则显示四舍五入后的秒数。 | ← [`U.farm`](#u-9159d3a01b) |
| <a id="u-3eee2f9444"></a>L21–25 | 函数 | 　↳ `issueAction(issue)` | 问题动作文案函数 issueAction：根据地块问题类型返回对应的照料动作名（杂草对应除草、害虫对应杀虫，其余缺水类默认浇水）。 | ← [`plotCard`](#u-2113cb7c4e) |
| <a id="u-2113cb7c4e"></a>L27–70 | 函数 | 　↳ `plotCard(state, p, index, now)` | 田地单块卡片 HTML 生成函数 plotCard：根据地块当前状态（空地、生长中、出问题或可收获）输出带地块编号、作物图标/图片、进度条、剩余倒计时与对应操作按钮的卡片 HTML。 | → [`issueAction`](#u-3eee2f9444)<br>← [`U.farm`](#u-9159d3a01b) |
| <a id="u-c05c70d0cd"></a>L44 | 回调 | 　　↳ `visitors.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-9159d3a01b"></a>L72–168 | 函数 | 　↳ `U.farm(state, ui)` | 农场页视图主函数 U.farm：渲染整个农场子页面——校验当前选中种子是否已解锁（未解锁则回退首个种子），生成种子卡片列表、田块卡片网格以及扩建与田地升级面板 HTML 并拼装成完整页面。 | → [`nowSynced`](#u-fe7a025523) [`growText`](#u-1795624091) [`plotCard`](#u-2113cb7c4e) |
| <a id="u-23388f9633"></a>L83–90 | 回调 | 　　↳ `D.CROPS.forEach(fn) callback(c)` | 种子卡片生成遍历回调：为每个作物品种生成一张种子选择按钮，标出是否当前选中或等级未解锁，并显示对应图标、名称或解锁等级/种子价格与生长时长。 |  |
| <a id="u-bf3807954d"></a>L93–95 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p, index)` | 田块网格拼接遍历回调：遍历存档中的所有地块，逐块调用 plotCard 生成地块卡片 HTML 并累加到页面田块网格字符串中。 |  |
| <a id="u-0f5249c231"></a>L97 | 回调 | 　　↳ `(state.builds \|\| []).filter(fn) callback(b)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/ui-friends.js` <a id="f-3c971efc14"></a>

> 好友与收件箱 HTML 视图模块（farm/js/ui-friends.js）：在共享 UI 对象上提供好友列表/收发申请分组面板、好友农庄探访视图（含偷菜按钮与来客祈福提示）以及右侧收件箱抽屉消息的 HTML 渲染函数，全部基于服务端快照只读展示。

- 类型 js · 195 行 · 12,026 字节 · blob `4581efc174` · 解析：acorn (module) · 索引单元 17
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d8f8c21182"></a>L5–195 | 语句 | `(IIFE)()` | 好友与串门视图模块 IIFE（ui-friends.js）：提供好友头像、时间格式化、好友田块状态与访客记录文本、三种好友列表行、好友探访视图（含每田偷菜按钮状态）以及收件箱抽屉的 HTML 渲染函数。 |  |
| <a id="u-7318e952d0"></a>L5–195 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9a3d91b725"></a>L12–15 | 函数 | 　↳ `avatar(name)` | 头像占位函数 avatar：从玩家展示名中去掉默认编号前缀并取最后一个字符作为文字头像，返回圆形头像徽章 HTML（使用 U.esc 转义防注入）。 | ← [`friendRow`](#u-2352774e0a) [`U.inbox`](#u-d07c8a5fe5) |
| <a id="u-e3182c8b1e"></a>L17–26 | 函数 | 　↳ `formatTime(ms)` | 时间格式化函数 formatTime：把时间戳毫秒格式化为中文「月/日 时:分」形式的本地化短字符串，空值或格式化失败时返回空字符串。 | ← [`U.inbox`](#u-d07c8a5fe5) |
| <a id="u-7f9c7f49fc"></a>L28–33 | 函数 | 　↳ `plotStatus(plot, now)` | 探访视图的地块状态函数 plotStatus：根据好友田块快照返回该田块的状态键和中文标签（空田、含具体问题名的照料中、已成熟或带倒计时的生长中）。 | ← [`visitView`](#u-526d6966cb) |
| <a id="u-ef65296292"></a>L35–41 | 函数 | 　↳ `visitorText(plot)` | 来访记录文案函数 visitorText：把地块当前的访客列表汇总成中文文本（如「好友甲 +8% · 好友乙 +6%」），没有访客时返回「还没有朋友来访」。 | ← [`visitView`](#u-526d6966cb) |
| <a id="u-06538699d7"></a>L38–40 | 回调 | 　　↳ `visitors.map(fn) callback(item)` | 访客标签映射回调：把单条访客记录格式化为经过 HTML 转义的「显示名 +比例%」短标签供拼接展示。 |  |
| <a id="u-2352774e0a"></a>L43–57 | 函数 | 　↳ `friendRow(row, mode)` | 好友/申请人行渲染函数 friendRow：按列表模式生成一行社交条目——好友模式显示「去串门」和「删除好友」按钮，收到申请模式显示「同意/拒绝」按钮，发出申请模式显示「等待对方同意」提示。 | → [`avatar`](#u-9a3d91b725)<br>← [`U.friends`](#u-59625d914a) [`listBlock`](#u-0c854e118c) |
| <a id="u-526d6966cb"></a>L59–112 | 函数 | 　↳ `visitView(visit, ui)` | 探访视图函数 visitView：为来访者渲染好友农庄的公开只读视图——顶部展示好友农场/牧场/鱼塘等级与客栈等级，下方逐块展示作物状态、已偷比例和「摘一点」偷菜按钮（或已满员、已偷过、未成熟等提示），不包含对方库存与钱包隐私数据。 | → [`plotStatus`](#u-7f9c7f49fc) [`visitorText`](#u-ef65296292)<br>← [`U.friends`](#u-59625d914a) |
| <a id="u-df8388aa4b"></a>L68–93 | 回调 | 　　↳ `visit.plots.forEach(fn) callback(plot)` | 探访地块遍历回调：为好友农场中的每块地生成展示卡片——依次根据空地、有问题、未成熟、偷菜名额已满、本轮已偷过等状态决定提示文案或可用的偷菜按钮。 |  |
| <a id="u-d89dae8468"></a>L71 | 回调 | 　　　↳ `visitors.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-59625d914a"></a>L114–168 | 函数 | 　↳ `U.friends(state, ui)` | 好友页视图主函数 U.friends：渲染好友与串门页面——若正处于好友探访视图则委托 visitView 渲染对方农庄，否则在尚未加载好友快照时显示加载提示，已加载则分别渲染好友列表、收到的好友申请和发出的申请分组。 | → [`visitView`](#u-526d6966cb) [`friendRow`](#u-2352774e0a) [`listBlock`](#u-0c854e118c) |
| <a id="u-0c854e118c"></a>L126–130 | 函数 | 　　↳ `listBlock(title, rows, mode, empty)` | 好友分组面板函数 listBlock：把某组好友/申请标题与对应行数据列表组装成一个带标题头的面板 section，行非空时渲染 friendRow 列表，为空时显示对应空态提示文案。 | → [`friendRow`](#u-2352774e0a)<br>← [`U.friends`](#u-59625d914a) |
| <a id="u-a553e76560"></a>L128 | 回调 | 　　　↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-dcea55e2bd"></a>L162 | 回调 | 　　↳ `incoming.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-d07c8a5fe5"></a>L170–194 | 函数 | 　↳ `U.inbox(state, ui)` | 收件箱弹窗渲染函数 U.inbox：把未读/已读消息渲染成右侧抽屉式收件箱弹窗 HTML——每条消息显示发件人首字头像、偷菜田号与作物说明及偷取份数，空收件箱时显示带图标的空态提示。 | → [`avatar`](#u-9a3d91b725) [`formatTime`](#u-e3182c8b1e) |
| <a id="u-29bd91e31b"></a>L173–179 | 回调 | 　　↳ `items.forEach(fn) callback(item)` | 收件箱消息遍历回调：把单条好友偷菜来信渲染成列表项 HTML（未读加 is-unread 类），包含来访头像、作物与田号描述及保留有效小数的偷取数量。 |  |

### `public/_v024/minigames/pass/farm/js/ui-inn.js` <a id="f-a36b20c172"></a>

> 客栈页 HTML 视图模块（farm/js/ui-inn.js）：实现客栈主界面 HTML 渲染（左侧三栏顾客座位舞台、口味偏好与选菜上菜按钮组、老饕标签、右侧今日菜单内滚面板、批次营业开关与进度、客栈升级面板），导出主函数 U.inn。

- 类型 js · 252 行 · 15,201 字节 · blob `833b0b1e06` · 解析：acorn (module) · 索引单元 27
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-035f18685c"></a>L6–252 | 语句 | `(IIFE)()` | 客栈视图模块 IIFE（ui-inn.js）：实现客栈页全部 HTML 渲染子函数（配方标签、老饕与偏好文案、食物/饮品候选筛选、今日菜单、选菜上菜器、单座位客人卡片、批次营业与升级面板），并导出主渲染函数 U.inn。 |  |
| <a id="u-98322e19c0"></a>L6–252 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2b4eccd2d2"></a>L15 | 函数 | 　↳ `nowSynced()` | 校准时间箭头函数 nowSynced：优先调用页面全局挂载的服务器时间校准函数 window.YYZ_NOW() 获取当前毫秒时间，未挂载时回退使用本地 Date.now()（多个 UI 模块共用此定义）。 | ← [`innUpgradePanel`](#u-ed210e25ae) [`U.inn`](#u-e76d1de92e) |
| <a id="u-5fe4daf052"></a>L17–19 | 函数 | 　↳ `needLabel(dish)` | 菜品配方文字函数 needLabel：调用共享 U.needRows 把菜品原料需求列表格式化成「名称+数量」以间隔点连接的短文本。 | ← [`menuHtml`](#u-5aa42cf3e3) |
| <a id="u-87b3a6d9ae"></a>L18 | 回调 | 　　↳ `U.needRows(dish).map(fn) callback(n)` | （内联小回调） |  |
| <a id="u-7375feda81"></a>L21–29 | 函数 | 　↳ `eventBadge(order)` | 老饕徽标函数 eventBadge：当订单客人属于老饕时返回带火花图标和对应事件标签（多点几道/讲究品质/性子急）的 HTML 小徽标，普通客人返回空串。 | ← [`slotHtml`](#u-16a5c78ed4) |
| <a id="u-75354765db"></a>L31–33 | 函数 | 　↳ `prefLabel(order)` | 点单偏好文案函数 prefLabel：若订单带有口味偏好范围对象则返回经过转义的偏好说明文字，无偏好时返回默认提示「随便来点」。 | ← [`slotHtml`](#u-16a5c78ed4) |
| <a id="u-196dc4800d"></a>L36–45 | 函数 | 　↳ `makeableRows(state, order)` | 可做食物筛选函数 makeableRows：从菜品表中筛出符合当前客人口味偏好（dishMatchesPref）、不是饮品且仓库原料足够制作的食物列表，供上菜选择器使用。 | ← [`dishPicker`](#u-89b49a5cda) |
| <a id="u-9a7d56e6f1"></a>L38–43 | 回调 | 　　↳ `D.DISHES.forEach(fn) callback(dish)` | 食物筛选遍历回调：跳过饮品、不符合客人点单范围或当前仓库缺料的菜品，把符合条件的菜品对象追加到候选列表中。 |  |
| <a id="u-277744b1eb"></a>L48–50 | 函数 | 　↳ `makeableDrinkRows(state, order)` | 可上饮品筛选函数 makeableDrinkRows：在当前能做出的饮品中，按客人指定饮品需求（若有 drinkId 则限定该饮品）筛出可点的饮品列表。 | ← [`dishPicker`](#u-89b49a5cda) |
| <a id="u-cbdd248511"></a>L49 | 回调 | 　　↳ `E.makeableDrinks(state).filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-5aa42cf3e3"></a>L52–70 | 函数 | 　↳ `menuHtml(state)` | 今日菜单面板函数 menuHtml：把全部菜品渲染成菜单列表（标记能否制作、是否变异菜品、是否饮品及变异原料需求提示），并包裹进固定头部与内部可滚动的菜单面板容器中。 | → [`needLabel`](#u-5fe4daf052)<br>← [`U.inn`](#u-e76d1de92e) |
| <a id="u-bf165605ff"></a>L54–64 | 回调 | 　　↳ `D.DISHES.forEach(fn) callback(dish)` | 菜单条目生成回调：为每道菜品计算是否可制作和附加的变异原料需求说明，拼出带菜品图片徽章、名称及特殊/饮品角标的菜单项 HTML 并加入菜单列表。 |  |
| <a id="u-0064819fc6"></a>L56–58 | 回调 | 　　　↳ `Object.keys(dish.needMutant).map(fn) callback(id)` | 变异原料需求拼接回调：当菜品配方含变异材料需求时，把各项变异材料的中文名与数量拼成顿号分隔的说明文本，没有变异需求则返回空串。 |  |
| <a id="u-c31516b6da"></a>L66 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-a5fb2b9723"></a>L66 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-89b49a5cda"></a>L72–97 | 函数 | 　↳ `dishPicker(state, order, index)` | 选菜器函数 dishPicker：为某位等餐客人生成可点上菜按钮列表——按食物与饮品分组，显示每道菜的名称、价格以及当前营业批次内该菜已点次数/单菜上限（批次未开时只显示份数），无可选菜时给出提示。 | → [`makeableRows`](#u-196dc4800d) [`chipHtml`](#u-80f1268bb8) [`makeableDrinkRows`](#u-277744b1eb)<br>← [`slotHtml`](#u-16a5c78ed4) |
| <a id="u-80f1268bb8"></a>L76–81 | 函数 | 　　↳ `chipHtml(dish, extraCls)` | 上菜按钮生成器 chipHtml：生成单个「上这道菜」按钮 HTML（携带座位下标与菜品 id），显示菜品名称和价格，批次营业期间额外附上本菜已点份数与上限的计数。 | ← [`dishPicker`](#u-89b49a5cda) |
| <a id="u-2ffcd66a84"></a>L85 | 回调 | 　　↳ `foods.map(fn) callback(d)` | （内联小回调） |  |
| <a id="u-04a9727603"></a>L92 | 回调 | 　　↳ `drinks.map(fn) callback(d)` | （内联小回调） |  |
| <a id="u-16a5c78ed4"></a>L99–131 | 函数 | 　↳ `slotHtml(state, order, index, now)` | 座位卡片渲染函数 slotHtml：根据订单状态生成客栈单个座位格的 HTML——空位/离店显示等待入座占位，等餐显示顾客立绘、口味偏好与剩余份数、选菜器及耐心进度条，用餐阶段显示满意气泡与用餐进度条。 | → [`eventBadge`](#u-7375feda81) [`prefLabel`](#u-75354765db) [`dishPicker`](#u-89b49a5cda)<br>← [`U.inn`](#u-e76d1de92e) |
| <a id="u-61d9acabcd"></a>L133–166 | 函数 | 　↳ `batchPanel(state)` | 营业批次面板函数 batchPanel：渲染客栈批次营业控制卡片——根据当前是否有可做菜库存达到最低门槛决定是否启用「开始营业」按钮，并在批次进行中显示接待进度条、已接待与流失人数和批次说明。 | → [`openBtn`](#u-1a55a9cc3d)<br>← [`U.inn`](#u-e76d1de92e) |
| <a id="u-1a55a9cc3d"></a>L140 | 函数 | 　　↳ `openBtn(label)` | 开始营业按钮生成箭头函数 openBtn：按传入文字生成触发 start-batch 动作的按钮 HTML，若当前可做菜品库存未达到最低门槛则加上 disabled 禁用属性。 | ← [`batchPanel`](#u-61d9acabcd) |
| <a id="u-ed210e25ae"></a>L168–195 | 函数 | 　↳ `innUpgradePanel(state)` | 客栈升级面板函数 innUpgradePanel：渲染客栈升级卡片——根据施工状态、是否满级或下一级所需的客栈评级与缘元费用显示施工倒计时、满级提示或升级按钮（附当前等级收益加成说明）。 | → [`nowSynced`](#u-2b4eccd2d2)<br>← [`U.inn`](#u-e76d1de92e) |
| <a id="u-e76d1de92e"></a>L197–251 | 函数 | 　↳ `U.inn(state)` | 客栈主视图函数 U.inn：渲染客栈完整页面——计算当前可做菜库存与等餐人数，按客栈座位数循环生成顾客座位卡 slotHtml，再组合营业批次面板、客栈升级面板、右侧菜单列表和庄务领取入口形成整页 HTML。 | → [`nowSynced`](#u-2b4eccd2d2) [`slotHtml`](#u-16a5c78ed4) [`batchPanel`](#u-61d9acabcd) [`innUpgradePanel`](#u-ed210e25ae) [`menuHtml`](#u-5aa42cf3e3) |
| <a id="u-a5230d6aa9"></a>L201 | 回调 | 　　↳ `state.orders.filter(fn) callback(o)` | （内联小回调） |  |
| <a id="u-e8662638f6"></a>L202 | 回调 | 　　↳ `D.RATINGS.find(fn) callback(r)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/ui-modals.js` <a id="f-e86196e316"></a>

> 仓库与手册弹窗视图模块（farm/js/ui-modals.js）：在共享 UI 对象上挂载右侧仓库抽屉渲染 U.warehouse（分类筛选、品质/变异标签、加工面板、游商报价出售与常规出售）和庄园新手手册弹窗 U.guide 的 HTML 生成函数。

- 类型 js · 174 行 · 11,049 字节 · blob `cc336cec09` · 解析：acorn (module) · 索引单元 17
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-76b9425299"></a>L5–174 | 语句 | `(IIFE)()` | 仓库与手册弹窗模块 IIFE（ui-modals.js）：在共享 UI 对象 U 上挂载仓库侧栏弹窗（含品质标签、分类筛选、原料加工面板、游商报价出售和物品售卖）与庄园新手手册弹窗，所有操作通过 data-action 交给主装配层代理。 |  |
| <a id="u-bf541d55ca"></a>L5–174 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9f6a81752c"></a>L11–19 | 函数 | 　↳ `qualityLine(state, id)` | 品质标签汇总函数 qualityLine：读取某物品当前的精良、优质标签数与变异库存数，拼成「精良×n · 优质×m · 变异×k」形式的文本（全部为零时返回「全部普通」）。 | ← [`bagRow`](#u-fa9c2ec6cb) |
| <a id="u-fa9c2ec6cb"></a>L21–37 | 函数 | 　↳ `bagRow(state, id)` | 仓库单行条目函数 bagRow：为一个有库存的物品生成仓库行 HTML——显示图标、名称类别、品质标签摘要、当前数量；原料类提示交给游商高价收购而不显示直售按钮，其他类提供「卖 1」和「全卖」按钮。 | → [`qualityLine`](#u-9f6a81752c)<br>← [`U.warehouse`](#u-484c0caa55) |
| <a id="u-01bbfb9958"></a>L39–62 | 函数 | 　↳ `merchantPanel(state)` | 游商面板函数 merchantPanel：渲染仓库弹窗内的游商收购区域——游商在庄内营业时列出剩余收购额度大于 0 的商品报价、玩家当前持有数及「卖 1 / 全卖」按钮（无库存禁用），未到访时显示下次到访倒计时提示。 | ← [`U.warehouse`](#u-484c0caa55) |
| <a id="u-7acc6bb966"></a>L46–55 | 回调 | 　　↳ `(m.offers \|\| []).forEach(fn) callback(o)` | 游商报价行遍历回调：跳过剩余收购额度为 0 的报价项，把有货可卖的商品拼成带物品徽章、单价/剩余额度/持有量和出售按钮的报价行 HTML。 |  |
| <a id="u-1a0557cbff"></a>L64–82 | 函数 | 　↳ `processPanel(state)` | 仓库内加工面板函数 processPanel：列出当前库存大于 0 且可加工（有 processTo 产物）的原料，每行显示 1:1 转化目标与品质随料转移说明以及「加工 1」「全加工」按钮，没有可加工原料时显示空态提示。 |  |
| <a id="u-12e45b9909"></a>L66–78 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).forEach(fn) callback(id)` | 加工面板遍历回调：从全部货品中挑出具有加工产物且当前持有量大于等于 1 的原料，生成带图标、产物转换说明和单份/全部加工按钮的行 HTML。 |  |
| <a id="u-484c0caa55"></a>L84–127 | 函数 | 　↳ `U.warehouse(state, ui)` | 仓库弹窗主函数 U.warehouse：组装右侧仓库抽屉 HTML——统计物品堆叠种类、按基础售价估算总货值与变异材料总数，生成五个分类筛选标签，并把游商面板、加工面板与按筛选条件过滤的物品行组合进抽屉。 | → [`bagRow`](#u-fa9c2ec6cb) [`merchantPanel`](#u-01bbfb9958) |
| <a id="u-213ea76c47"></a>L86 | 回调 | 　　↳ `Object.keys(state.inventory).filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-114b2f68d9"></a>L87–90 | 回调 | 　　↳ `Object.keys(state.inventory).reduce(fn) callback(sum, id)` | 仓库总估值累加回调：把每件物品的单价 sell 乘以当前库存数量累加到总货值 sum 中（未识别的物品 id 按 0 计）。 |  |
| <a id="u-9d2929d684"></a>L91 | 回调 | 　　↳ `Object.keys(state.mutant \|\| {}).reduce(fn) callback(sum, id)` | （内联小回调） |  |
| <a id="u-77bcb97566"></a>L100–102 | 回调 | 　　↳ `tabs.forEach(fn) callback(t)` | 仓库分类标签渲染回调：为仓库弹窗的每个分类标签（全部/原料/牧产等）生成切换按钮 HTML，当前选中分类加 is-active 高亮类。 |  |
| <a id="u-50c6258e52"></a>L104–108 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).forEach(fn) callback(id)` | 仓库物品行生成遍历回调：遍历所有货品 id，跳过库存为 0 或不符合当前分类筛选条件的物品，对保留的物品调用 bagRow 生成一行仓库条目 HTML。 |  |
| <a id="u-ce38b98f05"></a>L129–173 | 函数 | 　↳ `U.guide()` | 庄园手册弹窗函数 U.guide：生成玩法说明弹窗 HTML——用五张主题卡片介绍农场、牧场、鱼塘、客栈与好友的玩法规则和注意事项，并在底部拼出从种植到缘元再投入的六步经营循环流程图。 |  |
| <a id="u-68ea8bb556"></a>L146–149 | 回调 | 　　↳ `loop.forEach(fn) callback(step, idx)` | 经营循环节点遍历回调：为六步循环中的每一步生成带序号和步骤名的节点 HTML，并在非最后一步时补上向右箭头图标表示流向。 |  |
| <a id="u-14e93edd0b"></a>L151–157 | 回调 | 　　↳ `cards.forEach(fn) callback(c)` | 手册卡片遍历回调：把每张玩法卡片数据渲染为包含图标、标题字标、正文说明与提示小字的说明卡 HTML 并累加到弹窗内容中。 |  |

### `public/_v024/minigames/pass/farm/js/ui-overview.js` <a id="f-f1fca7abfe"></a>

> 总览页 HTML 视图模块（farm/js/ui-overview.js）：生成独立农庄总览页 HTML——组合各业务等级标题头、四时农庄图与四个业务图钉、天气季节加成卡、今日庄务任务列表与领奖按钮、四张玩法入口卡和底部循环流程说明。

- 类型 js · 252 行 · 12,765 字节 · blob `1681c64b25` · 解析：acorn (module) · 索引单元 21
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-08421a46e0"></a>L4–252 | 语句 | `(IIFE)()` | 总览视图模块 IIFE（ui-overview.js）：包含农场/牧场/鱼塘/客栈四个业务块的统计摘要函数、今日庄务任务列表与领赏按钮渲染、气候加成卡与地图图钉/系统入口卡组件，对外提供农庄总览页渲染函数 U.overview。 |  |
| <a id="u-0a3e255f9a"></a>L4–252 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4d89046d7d"></a>L13–34 | 函数 | 　↳ `farmSummary(state, now)` | 农田概览统计函数 farmSummary：统计农场中可收、需照料、生长中和空地四种地块的数量，拼成中文概览短语以及用于小空间展示的精简摘要文本。 | ← [`U.overview`](#u-6224614226) |
| <a id="u-67889a882f"></a>L15–21 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p)` | 农田概览统计循环：遍历所有田块并按引擎地块状态函数分类累加可收（ready）、需照料（issue）、空地（empty）与生长中（growing）的计数器。 |  |
| <a id="u-f73acabc2a"></a>L36–54 | 函数 | 　↳ `ranchSummary(state)` | 牧场概览统计函数 ranchSummary：统计畜栏中可收取、生产中、待喂食与空闲栏位的数量，生成一段完整的牧场状况描述及精简摘要文本。 | ← [`U.overview`](#u-6224614226) |
| <a id="u-02cbab2fee"></a>L38–43 | 回调 | 　　↳ `state.pens.forEach(fn) callback(p)` | 牧场概览统计循环：遍历全部畜栏，根据是否放养以及 ready、producing、hungry 状态分别累加可收、生产中、待喂与空栏计数。 |  |
| <a id="u-01dd5554a6"></a>L56–71 | 函数 | 　↳ `pondSummary(state)` | 鱼塘概览统计函数 pondSummary：统计可起网、生长中与空闲鱼塘数量，拼出中文状态说明和卡片精简短文本（无事可报时回退为「塘面平静」）。 | ← [`U.overview`](#u-6224614226) |
| <a id="u-b5fa500d5d"></a>L58–62 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p)` | 鱼塘概览统计循环：遍历全部鱼塘按是否放鱼以及 ready、growing 状态累加可起网、生长中与空塘计数器。 |  |
| <a id="u-cd582df39e"></a>L73–84 | 函数 | 　↳ `innSummary(state)` | 客栈概览统计函数 innSummary：统计当前订单中正在等餐与用餐的顾客人数，据此拼出等餐或用餐摘要文案（无客时显示「灶火温着，等客上门」）。 | ← [`U.overview`](#u-6224614226) |
| <a id="u-8d46a2aa45"></a>L75–79 | 回调 | 　　↳ `state.orders.forEach(fn) callback(o)` | 客栈概览统计循环：遍历所有座位订单，分别累加 phase 为 waiting（等餐）与 eating（用餐）的顾客数量。 |  |
| <a id="u-e4fc251b7c"></a>L86–136 | 函数 | 　↳ `taskPanel(state)` | 今日庄务面板函数 taskPanel：渲染右侧每日庄务任务面板——逐条生成带难度标签、进度计数和状态按钮（已领/可领赏按钮/奖励数）的任务列表，并在底部提供全完成后的额外大奖领取入口。 | ← [`U.overview`](#u-6224614226) |
| <a id="u-2d88373526"></a>L93–110 | 回调 | 　　↳ `tasks.forEach(fn) callback(t)` | 任务条目渲染回调：为单条任务生成一行 HTML——按难度数值 1/2/3 显示易/中/难标签、完成勾选图标、进度分数以及已领提示、可领取奖励按钮或纯奖励数值标签。 |  |
| <a id="u-8ffe8dd578"></a>L138–143 | 函数 | 　↳ `pin(key, title, line, icon)` | 地图图钉按钮函数 pin：在四时农庄主视觉图上生成一个定位到某子系统的地图按钮 HTML（带图标圆点、标题和当前状态一行简介），点击触发对应 data-nav 跳转。 | ← [`U.overview`](#u-6224614226) |
| <a id="u-cb02f2419b"></a>L145–154 | 函数 | 　↳ `systemCard(o)` | 系统入口卡函数 systemCard：生成总览页底部某玩法系统的入口卡片按钮 HTML，包含背景水印大字、图标、序号、中英文标题、功能简介、当前数值摘要与状态行。 | ← [`U.overview`](#u-6224614226) |
| <a id="u-d440e66fea"></a>L156–175 | 函数 | 　↳ `climateCard(state)` | 天时气候卡片函数 climateCard：生成总览页左侧气候与升级加成卡片 HTML，展示当前季节与天气名称/描述及刷新规则、天气和季节各自对作物/牧产/稀有产出的百分比修正以及田地升级的额外加成。 | → [`pct`](#u-636af336ec)<br>← [`U.overview`](#u-6224614226) |
| <a id="u-636af336ec"></a>L160 | 函数 | 　　↳ `pct(n)` | 百分比格式化箭头函数 pct：把加成数值格式化为带正负号的百分比字符串（正数补加号、零显示 0%）。 | ← [`climateCard`](#u-d440e66fea) |
| <a id="u-6224614226"></a>L177–251 | 函数 | 　↳ `U.overview(state)` | 总览页主渲染函数 U.overview：拼装农庄总览完整页面——计算农场、养殖、鱼塘和客栈四个业务摘要及已解锁种子数，渲染带各业务等级的标题头、四时农庄图与功能图钉、右侧今日庄务面板、气候卡、四张系统入口卡和底部玩法循环带。 | → [`farmSummary`](#u-4d89046d7d) [`ranchSummary`](#u-f73acabc2a) [`pondSummary`](#u-01dd5554a6) [`innSummary`](#u-cd582df39e) [`pin`](#u-8ffe8dd578) [`systemCard`](#u-cb02f2419b) …+2 |
| <a id="u-9b0cac4a02"></a>L184 | 回调 | 　　↳ `D.CROPS.filter(fn) callback(c)` | （内联小回调） |  |
| <a id="u-eb3dc0d8f4"></a>L218 | 回调 | 　　↳ `state.pens.filter(fn) callback(p)` | （内联小回调） |  |
| <a id="u-35467e6375"></a>L218 | 回调 | 　　↳ `state.ponds.filter(fn) callback(p)` | （内联小回调） |  |
| <a id="u-e6d66a3eed"></a>L237–240 | 回调 | 　　↳ `loop.forEach(fn) callback(step, index)` | 玩法循环流程遍历回调：把循环步骤渲染成带编号圆点、步骤名和动作的节点 HTML，非末尾步骤后追加连接箭头形成流程链。 |  |

### `public/_v024/minigames/pass/farm/js/ui-pond.js` <a id="f-6d5e1e36c6"></a>

> 旧鱼塘页 HTML 视图模块（farm/js/ui-pond.js）：提供独立鱼塘页的 HTML 渲染函数 U.pond（三口塘卡片、撒食/增氧/起网按钮、鱼苗品种选择行与右侧塘口升级面板）；当前前端主路由已将养殖与鱼塘合并到 livestock 视图，本模块保留供兼容调用。

- 类型 js · 157 行 · 10,137 字节 · blob `a8e39403ee` · 解析：acorn (module) · 索引单元 13
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6c120dbe66"></a>L4–157 | 语句 | `(IIFE)()` | 鱼塘视图模块 IIFE（ui-pond.js）：定义鱼种产出文案、右侧塘口升级与鱼苗侧栏、各状态鱼塘卡片（空塘投苗、生长撒食/增氧、成熟起网）的 HTML 渲染，并导出鱼塘主视图 U.pond。 |  |
| <a id="u-774a7c0e4e"></a>L4–157 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-476f3043f1"></a>L13–17 | 函数 | 　↳ `yieldText(species)` | 鱼种产出文案函数 yieldText：把某鱼种产出表 yield 中的各项产物格式化为「产物名×数量」并用加号连接成一行说明。 | ← [`U.pond`](#u-bf406457e6) |
| <a id="u-a52471cb79"></a>L14–16 | 回调 | 　　↳ `Object.keys(species.yield).map(fn) callback(id)` | 鱼种产出映射回调：把产出字典中的一项产物 id 转成经过翻译的「产物名×基础数量」短字符串供拼接。 |  |
| <a id="u-6cf4e12230"></a>L19–56 | 函数 | 　↳ `sidePanel(state, level, used, avgQuality, fryRows)` | 鱼塘侧栏面板函数 sidePanel：生成鱼塘页右侧边栏 HTML——包含当前鳞肉与珍珠库存展示块、塘口升级卡片（当前产量/稀有加成、施工状态或升级价格按钮）以及鱼苗选择与均价信息。 | ← [`U.pond`](#u-bf406457e6) |
| <a id="u-35674483e1"></a>L20–22 | 回调 | 　　↳ `['scale', 'pearl'].map(fn) callback(id)` | 收获展示小卡生成回调：为鳞肉或珍珠生成一枚带图标、当前库存数量和产品名称的小标签 HTML。 |  |
| <a id="u-bf406457e6"></a>L58–156 | 函数 | 　↳ `U.pond(state, ui)` | 鱼塘主视图函数 U.pond：渲染鱼塘页面——确保当前选中鱼苗品种已解锁（否则回退第一个品种），生成各鱼塘状态卡片、鱼苗选择列表和右侧升级面板并组合为整页 HTML。 | → [`yieldText`](#u-476f3043f1) [`sidePanel`](#u-6cf4e12230) |
| <a id="u-ec72f5b8c6"></a>L69–107 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, index)` | 鱼塘卡片生成遍历：为每口鱼塘生成状态卡片——空塘显示投苗引导与按钮，放鱼后展示鱼种图、名称、生长百分比进度条、倒计时或「可起网」状态以及撒食/增氧/起网操作按钮。 |  |
| <a id="u-20d54d89d5"></a>L110–117 | 回调 | 　　↳ `D.SPECIES.forEach(fn) callback(sp)` | 鱼苗行生成回调：为每个鱼种生成一个鱼苗选择按钮，显示鱼类徽标、鱼名、标签或解锁等级与生长秒数以及鱼苗价格，未达解锁等级时标记锁定状态。 |  |
| <a id="u-c6e0fb14f4"></a>L119 | 回调 | 　　↳ `state.ponds.filter(fn) callback(p)` | （内联小回调） |  |
| <a id="u-146c2c631f"></a>L120 | 回调 | 　　↳ `state.ponds.filter(fn) callback(p)` | （内联小回调） |  |
| <a id="u-9493e53da3"></a>L121 | 回调 | 　　↳ `filled.reduce(fn) callback(a, p)` | （内联小回调） |  |
| <a id="u-c192cd0d00"></a>L123 | 回调 | 　　↳ `(state.builds \|\| []).filter(fn) callback(b)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/ui-process.js` <a id="f-e39a12c103"></a>

> 加工台独立页 HTML 视图模块（farm/js/ui-process.js）：实现加工台页面 HTML 渲染——显示当前生产中主工单卡与进度、后续排队队列（带高级优先标签和品质标签分布）以及右侧有库存原料排产列表，导出 U.processDesk。

- 类型 js · 142 行 · 8,223 字节 · blob `d6f3749cbb` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-60fdaa7b6f"></a>L4–142 | 语句 | `(IIFE)()` | 加工台视图模块 IIFE（ui-process.js）：实现独立加工台页面的 HTML 渲染——品质标签文本与胶囊、正在生产主卡与倒计时、后续排队工单列表和右侧可加工原料排产列表，对外挂载 U.processDesk。 |  |
| <a id="u-c93e0ad6d3"></a>L4–142 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0f8ea96a60"></a>L9 | 函数 | 　↳ `nowSynced()` | 校准时间箭头函数 nowSynced：优先调用页面全局挂载的服务器时间校准函数 window.YYZ_NOW() 获取当前毫秒时间，未挂载时回退使用本地 Date.now()（多个 UI 模块共用此定义）。 | ← [`U.processDesk`](#u-0da7cad183) |
| <a id="u-7ab2e2c6b8"></a>L11–20 | 函数 | 　↳ `tagText(fine, premium, total)` | 品质标签文本函数 tagText：把一批工单中的优质、精良和普通件数格式化为「优质×n · 精良×m · 普通×k」文字（只显示非零项）。 | ← [`runningCard`](#u-46e1121171) [`queueRows`](#u-5cf7013883) |
| <a id="u-2a4a437c66"></a>L22–30 | 函数 | 　↳ `tagPills(fine, premium, total)` | 品质胶囊标签函数 tagPills：把工单的数量标签生成为彩色小胶囊 HTML（优质用 p 类、精良用 f 类、普通数量用 n 类），直观展示一批料的品质构成。 | ← [`recipeRows`](#u-8da82773b0) |
| <a id="u-46e1121171"></a>L32–54 | 函数 | 　↳ `runningCard(head, now)` | 加工台当前生产卡片函数 runningCard：当加工队列队首存在时渲染「正在批量生产」进度卡（投入原料到产出成品的流程、数量、预计产出品质标签与完成进度条），队列为空时返回加工台空闲的提示卡片。 | → [`tagText`](#u-7ab2e2c6b8)<br>← [`U.processDesk`](#u-0da7cad183) |
| <a id="u-5cf7013883"></a>L56–69 | 函数 | 　↳ `queueRows(queue)` | 排队工单列表函数 queueRows：跳过队首正在生产的工单（queue.slice(1)），把其余排队工单渲染为带排队序号、原料到产物的数量、产出品质标签、高级优先徽标与所需秒数的列表；无排队单时显示提示。 | → [`tagText`](#u-7ab2e2c6b8)<br>← [`U.processDesk`](#u-0da7cad183) |
| <a id="u-eb06e543f7"></a>L59–68 | 回调 | 　　↳ `rest.map(fn) callback(j, idx)` | 排队工单映射回调：为单条等待中的加工工单生成一行 HTML，展示序号、输入/输出物品名称与数量、预计产出的品质标签分布、优先级徽标及该单耗时秒数。 |  |
| <a id="u-8da82773b0"></a>L71–98 | 函数 | 　↳ `recipeRows(state)` | 可加工配方行函数 recipeRows：列出当前有库存且可加工的所有原料——计算普通/精良/优质库存构成并标出「优先用高级料」提示，展示目标产物、单份耗时与整批预计总耗时以及「排 1 份」「排全部」等排产按钮。 | → [`tagPills`](#u-2a4a437c66)<br>← [`U.processDesk`](#u-0da7cad183) |
| <a id="u-9be6334189"></a>L75–95 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).forEach(fn) callback(id)` | 配方行遍历回调：为每种有库存可加工的原料生成一个配方条目——统计普通标签余量、拼接品质胶囊标签并附上原料编号和价格/耗时信息的按钮行 HTML。 |  |
| <a id="u-0da7cad183"></a>L100–141 | 函数 | 　↳ `U.processDesk(state)` | 加工台独立页主函数 U.processDesk：渲染加工台完整页面——根据当前加工队列计算生产中批次与排队工单数、队列上限，组合正在生产主卡 runningCard、右侧原料排产列表 recipeRows 与后续工单队列列表生成页面 HTML。 | → [`nowSynced`](#u-0f8ea96a60) [`runningCard`](#u-46e1121171) [`queueRows`](#u-5cf7013883) [`recipeRows`](#u-8da82773b0) |

### `public/_v024/minigames/pass/farm/js/ui-ranch.js` <a id="f-c6698cbf1d"></a>

> 养殖/牧场 HTML 视图模块（farm/js/ui-ranch.js）：包含旧版独立牧场页渲染 U.ranch 以及当前合并养殖页主函数 U.livestock（把畜栏与鱼塘统一成三列 lv-card 网格、右侧陆养幼崽与水产鱼苗双选择栏及一键照料/收获入口）。

- 类型 js · 307 行 · 20,879 字节 · blob `b128c326f2` · 解析：acorn (module) · 索引单元 24
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6f760ac66f"></a>L4–307 | 语句 | `(IIFE)()` | 养殖视图模块 IIFE（ui-ranch.js）：同时包含旧版独立牧场卡片/购买列表视图和合并后的 livestock 综合养殖视图（陆养与水产混合槽位、双业务等级与品种选择侧栏），统一挂载到 window.YYZ_UI。 |  |
| <a id="u-4f8aaeeb09"></a>L4–307 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e8f7684923"></a>L13–18 | 函数 | 　↳ `statusLabel(p)` | 畜栏状态文字函数 statusLabel：把栏位当前状态转为中文短语——空栏返回「空栏」、ready 返回「可收取」、producing 返回「产出中」，其余（hungry）返回「待喂食」。 | ← [`penCard`](#u-1b0b3be8c5) |
| <a id="u-1b0b3be8c5"></a>L20–77 | 函数 | 　↳ `penCard(state, pen, index, now)` | 旧牧场单栏卡片函数 penCard：为旧版独立牧场页生成畜栏卡片 HTML——空栏显示加号占位和入栏提示，放养后显示牲畜名称简介、洁净度条、产出倒计时进度及喂食/清洁/收取操作按钮。 | → [`statusLabel`](#u-e8f7684923)<br>← [`U.ranch`](#u-d15852f80a) |
| <a id="u-d15852f80a"></a>L79–180 | 函数 | 　↳ `U.ranch(state)` | 旧牧场页主函数 U.ranch：渲染旧版独立牧场页面——统计已用栏数、空闲栏、可收栏数、平均洁净度与玉米库存，生成畜栏网格卡片、右侧幼崽购买列表、清洁与玉米补给说明面板后组装成整页。 | → [`penCard`](#u-1b0b3be8c5) |
| <a id="u-56144d538c"></a>L82 | 回调 | 　　↳ `state.pens.filter(fn) callback(p)` | （内联小回调） |  |
| <a id="u-55e8825978"></a>L83 | 回调 | 　　↳ `state.pens.findIndex(fn) callback(p)` | （内联小回调） |  |
| <a id="u-ce3aa78a88"></a>L85 | 回调 | 　　↳ `state.pens.filter(fn) callback(p)` | （内联小回调） |  |
| <a id="u-9d498e7af8"></a>L86 | 回调 | 　　↳ `state.pens.reduce(fn) callback(a, p)` | （内联小回调） |  |
| <a id="u-ad5a2662e4"></a>L90–92 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, index)` | 畜栏网格拼接遍历回调：遍历所有畜栏数据并逐栏调用 penCard 生成卡片 HTML 追加到牧场主栏网格字符串中。 |  |
| <a id="u-89fd253928"></a>L95–106 | 回调 | 　　↳ `D.ANIMALS.forEach(fn) callback(animal)` | 幼崽商店行生成回调：为每种牲畜生成商店购买行按钮——显示牲畜徽标、名称、标签与价格，等级不足时按钮提示所需等级，无空栏时提示满栏并禁用购买。 |  |
| <a id="u-381699c317"></a>L108 | 回调 | 　　↳ `(state.builds \|\| []).filter(fn) callback(b)` | （内联小回调） |  |
| <a id="u-7a1248b630"></a>L168 | 回调 | 　　↳ `state.pens.filter(fn) callback(p)` | （内联小回调） |  |
| <a id="u-f7b26560f2"></a>L182–304 | 函数 | 　↳ `U.livestock(state, ui)` | 合并养殖页主函数 U.livestock：渲染牧场与鱼塘合并后的「养殖」页——分别定义陆养卡与水产卡的生成闭包，把所有畜栏和鱼塘槽位组合到三列混合养殖网格中，并在右侧拼上幼崽/鱼苗选择面板与一键照料/收获操作面板。 | → [`landCard`](#u-833fb30dda) [`fishCard`](#u-f08fcadf14) |
| <a id="u-833fb30dda"></a>L191–217 | 函数 | 　　↳ `landCard(pen, index)` | 合并养殖页陆养卡函数 landCard：为单个畜栏槽位生成合并页卡片——空栏时显示当前选中幼崽品种与一键入栏按钮，有牲畜时展示动物图与状态进度条（可收/产出/待喂）及收取、喂食或清洁按钮。 | ← [`U.livestock`](#u-f7b26560f2) |
| <a id="u-f08fcadf14"></a>L219–242 | 函数 | 　　↳ `fishCard(pond, index)` | 合并养殖页水产卡函数 fishCard：为合并养殖页中的一个鱼塘槽位生成卡片——空塘显示当前选中鱼苗与投苗按钮，有鱼时显示鱼种图、生长进度与水质提示以及起网或撒食操作按钮。 | ← [`U.livestock`](#u-f7b26560f2) |
| <a id="u-4757b76bb2"></a>L245 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, i)` | （内联小回调） |  |
| <a id="u-d54e5318c4"></a>L246 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, i)` | （内联小回调） |  |
| <a id="u-be8d1a549d"></a>L248 | 回调 | 　　↳ `state.pens.filter(fn) callback(p)` | （内联小回调） |  |
| <a id="u-cca9316c4d"></a>L248 | 回调 | 　　↳ `state.ponds.filter(fn) callback(p)` | （内联小回调） |  |
| <a id="u-56fc800c86"></a>L249 | 回调 | 　　↳ `state.pens.filter(fn) callback(p)` | （内联小回调） |  |
| <a id="u-47e2db60f2"></a>L249 | 回调 | 　　↳ `state.ponds.filter(fn) callback(p)` | （内联小回调） |  |
| <a id="u-1c570909ca"></a>L252–257 | 回调 | 　　↳ `D2.ANIMALS.forEach(fn) callback(a)` | 幼崽购买选项回调：为每种牲畜生成右侧选择按钮——显示牲畜徽标、简称、饲料玉米量或等级解锁条件，当前选中加 is-selected 且等级不足时禁用。 |  |
| <a id="u-a7c6545c9d"></a>L259–264 | 回调 | 　　↳ `D2.SPECIES.forEach(fn) callback(sp)` | 鱼苗选择选项回调：为每种鱼苗生成右侧选择按钮——显示鱼徽标、名称、标签或解锁等级说明，未达鱼塘解锁等级时禁用按钮。 |  |

### `public/_v024/minigames/pass/farm/js/ui-shared.js` <a id="f-3de28b8e31"></a>

> 农庄页面共享 UI 工具模块（farm/js/ui-shared.js）：初始化 window.YYZ_UI 命名空间并提供各子视图公用的辅助函数——HTML 转义 esc、分秒格式化 fmtTime、图标代理 icon/token、统一标题头模板 viewHead、配方需求行展开 needRows 和主料查询 mainNeed。

- 类型 js · 67 行 · 2,078 字节 · blob `3b1896b7c7` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8f4f16ea32"></a>L4–67 | 语句 | `(IIFE)()` | 共享 UI 基础模块 IIFE（ui-shared.js）：初始化 window.YYZ_UI 对象并挂载通用工具函数（HTML 转义 esc、倒计时格式化 fmtTime、图标与物品图标代理 icon/token、统一标题头 viewHead、配方需求行 needRows 和主料选择 mainNeed）。 |  |
| <a id="u-932101edf3"></a>L4–67 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6949899e43"></a>L11–17 | 函数 | 　↳ `U.esc(value)` | HTML 转义函数 U.esc：把任意值转成字符串并把 &、&lt;、>、双引号替换为对应 HTML 实体，防止拼接界面模板时发生标签注入。 | ← [`U.viewHead`](#u-2fd8524af1) |
| <a id="u-69af3970e2"></a>L19–25 | 函数 | 　↳ `U.fmtTime(ms)` | 倒计时格式化函数 U.fmtTime：把剩余毫秒数向上取整到秒后格式化为两位「分:秒」（如 03:05）字符串，零或负数返回 00:00。 |  |
| <a id="u-51216bb11c"></a>L27–29 | 函数 | 　↳ `U.icon(name, cls)` | 图标包装函数 U.icon：委托调用美术映射层的 A.icon 生成指定名称的内联 SVG 图标 HTML，供所有 UI 视图模块统一调用。 |  |
| <a id="u-aebc820ad3"></a>L31–33 | 函数 | 　↳ `U.token(id, cls)` | 物品图标包装函数 U.token：委托调用美术映射层 A.token（已被素材层增强为真实图片徽章）按产品 id 返回物品圆形图标 HTML。 |  |
| <a id="u-2fd8524af1"></a>L35–51 | 函数 | 　↳ `U.viewHead(options)` | 页面标题头生成函数 U.viewHead：根据选项生成统一页面标题区块 HTML——左侧眉标、大标题和印章角标（默认用玩家昵称拼接「掌柜 · 名字」）、副标题，右侧排列各统计数值小胶囊。 | → [`U.esc`](#u-6949899e43) |
| <a id="u-b6a0ec3a25"></a>L37–39 | 回调 | 　　↳ `(options.stats \|\| []).forEach(fn) callback(stat)` | 标题统计胶囊生成回调：把标题选项中的每个统计项渲染成带标签与数值的小胶囊 span（标记 accent 时附加金色高亮类）。 |  |
| <a id="u-9395c4fb41"></a>L53–59 | 函数 | 　↳ `U.needRows(dish)` | 配方需求行函数 U.needRows：把菜品 need 原料字典展开为对象数组 [{ id, name, count }]，每项包含物品 id、中文名称和所需数量，供界面逐行列出配方。 |  |
| <a id="u-c9d0f15e63"></a>L55–57 | 回调 | 　　↳ `Object.keys(dish.need).forEach(fn) callback(id)` | 配方展开遍历回调：对菜品配方中的每个物品 id 往 rows 数组追加一项包含物品 id、中文名称与需求数量的记录。 |  |
| <a id="u-2d6faa3dec"></a>L61–64 | 函数 | 　↳ `U.mainNeed(dish)` | 主原料查询函数 U.mainNeed：返回菜品配方字典中的第一个原料物品 id 作为主料代表（配方为空时兜底返回糯米 id nuomi）。 |  |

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
| <a id="u-c3534b4ef9"></a>L31–177 | 函数 | `createHomeView({ api, esc, showToast, onBalance, onAuthError, openMarket, openView, openCard, recentCards, codexPr…)` | 创建首页卡片控制器：黄历、签到与低保、图鉴进度、行情摘要和最近抽到。所需能力由 `app.js` 注入，返回 `show`、`hide`、`refreshWelfare`。用 `token` 作废离开页面后才返回的请求。 | → [`$`](#u-ee7cc4fb4b) [`claim`](#u-82b940600d)<br>← [`boot`](#u-0925bce023) |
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

> 模拟股市前端页面模块（market.js）：导出 createMarketView 实现股市界面（每 2 秒轮询快照、行情列表筛选排序、个股 K 线周期与均线/MACD 等副图切换、囤股与杠杆下单、持仓管理与资讯榜单），价格与盈亏以服务端返回为准，图表绘制交给 market-chart.js。

- 类型 js · 914 行 · 41,906 字节 · blob `570db31172` · 解析：acorn (module) · 索引单元 162
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1ac6c48166"></a>L8 | `./avatar.js?v=20261229-55` | `avatarHtml` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-321be9a9b4"></a>L9 | `./market-chart.js?v=20261229-55` | `createChart, formatPercent, formatPrice, formatTime, formatVolume, pad2, toneOf` | [`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d) |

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
| <a id="u-94ef03f7dd"></a>L63–914 | 函数 | `createMarketView({ api, esc, requestId, showToast, openModal, closeModal, onBalance, onAuthError })` | 创建股市页面控制器：缓存节点、读取看盘偏好、维护状态 `V`、绑定全部事件，返回供 `app.js` 使用的 `show`、`select`、`back`、`hide`、`reset`、`redraw`。 | → [`$`](#u-9e6aaeb034) [`readPrefs`](#u-aff7d959fa) [`createChart`](#u-1902a66651) [`renderTools`](#u-ada15cc6e4) [`toggleSheet`](#u-90a9c52319) [`savePrefs`](#u-d0033c5299) …+4<br>← [`boot`](#u-0925bce023) |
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
| <a id="u-e6cf71f419"></a>L8–28 | 函数 | `glide(update, go = 'fade')` | 带过渡地换页面内容。`update` 负责换内容，`go` 是方向（`next`、`prev`、`in`、`out`、`fade`）；支持 View Transitions 的浏览器先截下旧画面，新旧两张一起动，内容换得慢也不卡；不支持时只让新页面滑入。页面在后台或系统要求减少动态效果时直接换。 | ← [`setView`](#u-5752f12191) |
| <a id="u-d1cdb149bd"></a>L16–18 | 函数 | ↳ `done()` | 过渡结束后去掉方向标记，被新的过渡顶替时不动。 |  |
| <a id="u-0517d872cb"></a>L22 | 回调 | ↳ `run.ready.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-b23458d59f"></a>L31–59 | 函数 | `createTabGlide(bar)` | 给导航栏加一个跟着当前页滑动的底块 `.tab-glide`，返回一个函数，把当前页的按钮传给它就滑过去；导航栏尺寸变化时重新对位。 | → [`place`](#u-0f80f8e532)<br>← [`boot`](#u-0925bce023) |
| <a id="u-0f80f8e532"></a>L38–43 | 函数 | ↳ `place()` | 把底块放到当前按钮的位置和宽度，按钮还没有宽度时跳过。 | ← [`createTabGlide`](#u-b23458d59f) |
| <a id="u-2e864e9184"></a>L45–58 | 回调 | ↳ `(returned fn)(next)` | 把底块滑到新的按钮下面：先直接就位，再从旧位置播一段动画，中途按距离拉长一点；第一次定位、位置没变或减少动态效果时不播。 |  |
| <a id="u-2a4649239a"></a>L52 | 回调 | 　↳ `glider.getAnimations().forEach(fn) callback(animation)` | （内联小回调） |  |
| <a id="u-b5e5f43f17"></a>L61 | 注释 | `---------- 系统栏 ----------` |  |  |
| <a id="u-be391b83a4"></a>L63 | let | `themeDark` | 当前主题是不是深色，由 `setSystemBars` 写入。 |  |
| <a id="u-88e924e47c"></a>L64 | let | `covered` | 是否有全屏深色画面盖着，由 `coverSystemBars` 写入。 |  |
| <a id="u-be4973176a"></a>L66–70 | 函数 | `paintBars()` | 按主题和是否被深色画面盖住，设置浏览器地址栏颜色（`theme-color`，跳过按系统明暗写死的那种）和安卓 APP 的系统栏。 | ← [`setSystemBars`](#u-ec9fb715c5) [`coverSystemBars`](#u-77334cd7ea) |
| <a id="u-ec9fb715c5"></a>L73–76 | 函数 | `setSystemBars(dark)` | 系统栏跟随主题，由 `app.js` 的 `applyTheme` 调用。 | → [`paintBars`](#u-be4973176a)<br>← [`applyTheme`](#u-2d2e5ade55) |
| <a id="u-77334cd7ea"></a>L79–82 | 函数 | `coverSystemBars(on)` | 检视、开盒这类全屏深色画面打开时让系统栏也变深，关掉时传假换回来。 | → [`paintBars`](#u-be4973176a)<br>← [`openCardViewer`](#u-948ae8fe66) [`close`](#u-9f4c0106b9) [`playReveal`](#u-a922ef59e9) |

### `public/_v024/minigames/pass/pass-glow.js` <a id="f-cbf964e954"></a>

> 通行证背景光晕着色器与工厂模块（pass-glow.js）：定义背景柔光片元着色器 AURA_FRAGMENT（按款式模板生成星轨/镜湖等光效以及隐藏/棱彩主题光、开盒闪光），并导出 makeGlow 创建带光点粒子的光晕对象，供 3D 开盒与检视舞台共用。

- 类型 js · 155 行 · 8,261 字节 · blob `387309cffc` · 解析：acorn (module) · 索引单元 10
- 被引用：[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)
- 引用：[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a65fc03401"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |

**导出**：[`makeGlow`](#u-a69ea4f2b6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-bd1f53d3e9"></a>L5 | const | `FLAT_VERTEX` | 背景光平面的顶点着色器，只传出 `uv`。 |  |
| <a id="u-157387b67d"></a>L6–78 | const | `AURA_FRAGMENT` | 背景光片元着色器常量 AURA_FRAGMENT：GLSL 源码字符串，根据品质 tier、款式 finish、棱彩标记 prism 与时间参数绘制中心柔光与品质特效光环（高阶稀有度有专属放射/旋涡光效，棱彩版混白彩虹色），并在 burst 小于 1 时叠加开盒亮相闪光与外扩光环。 |  |
| <a id="u-abab8d2669"></a>L80–99 | const | `MOTE_VERTEX` | 光点顶点着色器：每个点按 `born` 里的起点、相位和速度循环运动，`flow` 决定往上飘、往下落、绕着卡转还是像火星往上窜；亮相时（`burst`）从中心往外散开并放大，点大小随距离缩放；把相位经 `own` 传给片元着色器。 |  |
| <a id="u-2ee84604fd"></a>L100–107 | const | `MOTE_FRAGMENT` | 光点片元着色器：在点精灵里画带十字星芒的亮点，棱彩版的每个点按 `own` 各有颜色。 |  |
| <a id="u-5c2c9c6197"></a>L108 | const | `FLOW` 键：`2` `3` `4` | 史诗（2）、传说（3）和 6 星（4）的各款式（首位是素面）各自用哪种光点动法，数字含义见 `MOTE_VERTEX` 的 `flow`。 |  |
| <a id="u-a69ea4f2b6"></a>L111–155 | 函数 | `makeGlow({ tier, finish, prism }, color)` | 按品质、款式和是否棱彩版建一组背景光，普通的素面卡返回 `null`。含一块光晕平面，史诗以上的特殊款式再加一群光点（史诗 52 个，传说和 6 星 120 个）；返回 `group`、`tick`、`dispose`。由 `pass-inspect.js` 和 `unbox.js` 使用。 | → [`glowing`](#u-27415cdfd6)<br>← [`Inspect.constructor`](#u-c88b340288) [`Unbox.hang`](#u-0fe6bd4f3c) [`Unbox.warm`](#u-f992f50245) |
| <a id="u-27415cdfd6"></a>L118–120 | 函数 | ↳ `glowing(vertexShader, fragmentShader, extra)` | 用给定着色器和 uniforms 造一个叠加混合、透明、不写深度的发光材质，颜色、时间、亮度、亮相进度共用同一份 uniforms，另带是否棱彩版的 `prism`。 | ← [`makeGlow`](#u-a69ea4f2b6) |
| <a id="u-2d4b43d083"></a>L142–146 | 函数 | ↳ `tick(now, level = 1, flash = 1)` | 每帧更新时间、亮度和亮相闪光的进度（1 表示放完）。 |  |
| <a id="u-36768914b0"></a>L147–153 | 函数 | ↳ `dispose()` | 从场景移除并释放几何和材质。 |  |

### `public/_v024/minigames/pass/pass-inspect.js` <a id="f-796b92f88c"></a>

> 通行证 3D 检视舞台模块（pass-inspect.js）：基于共享模型模块中的 Stage 基类实现 Inspect 类（挂载立体通行证模型与背景光晕，处理拖动旋转、点击翻面、滚轮/双指缩放平移、对光看磨损以及拍照快照 snapshot 并限制渲染帧率），导出 createInspect 供 card-viewer.js 调用。

- 类型 js · 193 行 · 6,766 字节 · blob `c55c3cf087` · 解析：acorn (module) · 索引单元 24
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)
- 引用：[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-9a05d56a89"></a>L2 | `./pass-model.js?v=20261229-55` | `Stage, clamp, ease, makePass` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |
| <a id="u-fbb342eb99"></a>L3 | `./pass-glow.js?v=20261229-55` | `makeGlow` | [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) |
| <a id="u-b0257a8bdb"></a>L4 | `./foley.js?v=20261229-55` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |

**导出**：[`createInspect`](#u-c65650eb86)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-299e00d8ca"></a>L7 | const | `ZOOM_MAX` | 检视时放大倍数的上限。 |  |
| <a id="u-b986ff0663"></a>L8 | const | `FRAME` | 检视器待机时的最小帧间隔（约 31 帧每秒），用于省电。 |  |
| <a id="u-8215ca45ea"></a>L9 | const | `still` | 系统「减少动态效果」的媒体查询；命中时不做待机摆动，静止后停止重绘。 |  |
| <a id="u-ef5bddc54b"></a>L11–190 | 类 | `class Inspect extends Stage` | 检视舞台，继承 `Stage`：拖动旋转、点按翻面、双指或滚轮放大后平移，可对光摆动和凑近看磨损，背后的光由 `makeGlow` 提供，还能拍正面照给分享用。由 `createInspect` 创建。 | ← [`createInspect`](#u-c65650eb86) |
| <a id="u-c88b340288"></a>L12–37 | 方法 | ↳ `Inspect.constructor(stage, art, { color, onZoom, lost })` | 初始化视角与缩放状态，用 `makePass` 摆出通行证，用 `makeGlow` 加上品质背景光（普通卡没有），绑定滚轮缩放，播放音效并做 900ms 入场动画。`color` 是品质色，`onZoom` 在放大/还原切换时回调。 | → [`makePass`](#u-91ba5afe53) [`makeGlow`](#u-a69ea4f2b6) [`ease`](#u-74ce89c60e) |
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

> 通行证立体模型与 3D 舞台基础模块（pass-model.js）：three.js 实现的立体通行证网格、正反印刷自定义着色器（含深度图分层错开、光栅翻图、棱彩流光与磨损质感）、挂带与贴图释放工具，以及通用画布舞台基类 Stage；导出 passArt、makePass、Stage 等供开盒与检视共用。

- 类型 js · 666 行 · 35,180 字节 · blob `91111fd5c8` · 解析：acorn (module) · 索引单元 42
- 被引用：[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)
- 引用：[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5c77d70ff3"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-32ab013013"></a>L4 | `./box-art.js?v=20261229-55` | `labelArt, passFront, passLayers, passPair, passRear, strapArt` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-7b9e057d30"></a>L5 | `./pass-traits.js?v=20261229-55` | `TIER_COLOR, marksOf, rankOf, toneOf` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

**导出**：[`clamp`](#u-a9075cb7f2)、[`ease`](#u-74ce89c60e)、[`textureOf`](#u-4a20680ae4)、[`add`](#u-df5c3d5fdd)、[`pivot`](#u-5260d88a1c)、[`block`](#u-ab10ca9670)、[`passArt`](#u-00a3c603af)、[`makePass`](#u-91ba5afe53)、[`release`](#u-c03a639564)、[`Stage`](#u-7821c4c9d0)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a9075cb7f2"></a>L7 | 函数 | `clamp(value, low = 0, high = 1)` | 导出：把数值限制在 `low` 到 `high` 之间，默认 0 到 1；动画进度、手势、缩放和像素比都用它。 | ← [`Inspect.setZoom`](#u-9eeddf58c2) [`Inspect.pan`](#u-3c62ca4dae) [`Inspect.move`](#u-1d2db373c9) [`Inspect.up`](#u-8bd3d86664) [`Inspect.snapshot`](#u-6038a69e4b) [`ease`](#u-74ce89c60e) …+10 |
| <a id="u-74ce89c60e"></a>L8–11 | 函数 | `ease(value)` | 导出的平滑缓动：先限制在 0 到 1，再按两端平缓的曲线映射。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Inspect.constructor`](#u-c88b340288) [`Unbox.enter`](#u-5834f15184) [`Unbox.unseal`](#u-0c8b087ab2) [`Unbox.suspense`](#u-f6764587ec) [`Unbox.present`](#u-9308463012) [`Unbox.deal`](#u-763ca932a6) …+4 |
| <a id="u-4a20680ae4"></a>L13–17 | 函数 | `textureOf(canvas)` | 导出：把画布变成贴图，并开 8 倍各向异性过滤让斜看时更清楚。 | ← [`print`](#u-7a7cfb2d96) [`extra`](#u-bcd88a3106) [`textile`](#u-a7e3a3ea00) [`foilMaterial`](#u-9d7b604103) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-df5c3d5fdd"></a>L19–24 | 函数 | `add(parent, geometry, material, z = 0)` | 导出：建一个网格，设好前后位置 `z` 并加到父节点，返回网格。 | ← [`block`](#u-ab10ca9670) [`print`](#u-7a7cfb2d96) [`makeStrap`](#u-a9610e688b) [`makePass`](#u-91ba5afe53) [`makeBox`](#u-a67b7a8adc) [`lid`](#u-ac6007b54d) |
| <a id="u-5260d88a1c"></a>L26–31 | 函数 | `pivot(parent, x, y, z)` | 导出：在 `parent` 下建一个位于 (x, y, z) 的空组并返回，当作转轴或挂点。 | ← [`makeStrap`](#u-a9610e688b) [`makePass`](#u-91ba5afe53) [`makeBox`](#u-a67b7a8adc) [`lid`](#u-ac6007b54d) |
| <a id="u-ab10ca9670"></a>L33–35 | 函数 | `block(group, w, h, d, material)` | 导出：往组里加一个 w × h × d 的长方体网格并返回。 | → [`add`](#u-df5c3d5fdd)<br>← [`makeStrap`](#u-a9610e688b) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-a9a03c8c8f"></a>L37 | 注释 | `---------- 通行证 ----------` |  |  |
| <a id="u-63a909e3ea"></a>L39–53 | 函数 | `roundedRect(width, height, radius)` | 生成圆角长方形的 three.js 外形。 | ← [`passShape`](#u-2857c396ca) |
| <a id="u-2857c396ca"></a>L55–65 | 函数 | `passShape()` | 生成通行证外形：圆角长方形，顶部开一条穿挂带的长孔。 | → [`roundedRect`](#u-63a909e3ea)<br>← [`makePass`](#u-91ba5afe53) |
| <a id="u-74dd4fc22a"></a>L67–69 | const | `PRINT_VERTEX` | 印刷面的顶点着色器：传出贴图坐标和法线。 |  |
| <a id="u-fdb30c86ec"></a>L79–434 | const | `PRINT_FRAGMENT` | 通行证正面印刷片元着色器常量 PRINT_FRAGMENT：大段 GLSL 源码——实现多纹理图层（底图、立绘、前景、深度图 relief 等）合成、基于深度图固定步数对半查找的立绘视差错开与坡向明暗阴影、小字描边、品质款式滤色特效以及光栅卡倾斜翻配对图效果。 |  |
| <a id="u-46024d0fa2"></a>L437 | 函数 | `isLens(tier, finish)` | 常量箭头函数 isLens：判断是否为光栅卡——内部品质档位 tier 为 1（稀有对应的光栅工艺档）且款式编号 finish 为 4 时返回 true。 | ← [`print`](#u-7a7cfb2d96) [`passArt`](#u-00a3c603af) |
| <a id="u-35a5f7ffa6"></a>L439 | 函数 | `depthOf(tier, finish)` | 常量箭头函数 depthOf：计算通行证正反画面之间的高低立体深度差——素面返回 0，稀有光栅等款式与不同高阶稀有度按各自数组映射返回对应的深度值。 | ← [`print`](#u-7a7cfb2d96) |
| <a id="u-7a7cfb2d96"></a>L442–488 | 函数 | `print(parent, shape, art, rear = false)` | 把一面印刷贴到通行证外形上，`rear` 为真时左右翻转、调换绕向并朝背面。按 `art` 的品质、款式、磨损、种子配置着色器、`passLayers` 的各层贴图、光栅的另一张图和伤痕图（背面光效弱一档、种子错开，6 星的背面不降档；棱彩版定义 `PRISM` 宏和白底亮度 `PAPER`、关掉金属感 `foil`）；立绘和深度图在边上镜像延伸。返回材质供更新 `time`。 | → [`isLens`](#u-46024d0fa2) [`extra`](#u-bcd88a3106) [`textureOf`](#u-4a20680ae4) [`depthOf`](#u-35a5f7ffa6) [`marksOf`](#u-7b59dcfaea) [`add`](#u-df5c3d5fdd)<br>← [`makePass`](#u-91ba5afe53) |
| <a id="u-bcd88a3106"></a>L454 | 函数 | ↳ `extra(canvas)` | 把画布转成贴图，没有画布时返回 `null`。 | → [`textureOf`](#u-4a20680ae4)<br>← [`print`](#u-7a7cfb2d96) |
| <a id="u-a9610e688b"></a>L491–516 | 函数 | `makeStrap(parent, wear)` | 搭出扣环、扣针、黑色挂带（正反贴 `strapArt`）、侧面布标（`labelArt`）和上下两道圆柱折边，加到 `parent`；`wear` 越高织带和布标越发灰黄。由 `makePass` 调用。 | → [`pivot`](#u-5260d88a1c) [`add`](#u-df5c3d5fdd) [`point`](#u-daf5e6c7f0) [`block`](#u-ab10ca9670) [`textile`](#u-a7e3a3ea00) [`strapArt`](#u-c081ef2494) …+1<br>← [`makePass`](#u-91ba5afe53) |
| <a id="u-daf5e6c7f0"></a>L494 | 函数 | ↳ `point([x, y])` | 把二维坐标变成曲线用的三维点。 | ← [`makeStrap`](#u-a9610e688b) |
| <a id="u-a7e3a3ea00"></a>L500–504 | 函数 | ↳ `textile(canvas)` | 把画布做成双面布料材质（sRGB），按磨损程度向灰黄色调色；用于挂带和布标。 | → [`textureOf`](#u-4a20680ae4)<br>← [`makeStrap`](#u-a9610e688b) |
| <a id="u-dc1c288c9e"></a>L519–524 | 函数 | `tierOf(card)` | 函数 tierOf：把卡片对象映射到渲染材质内部使用的品质档位数值（0–4）——隐藏款或阶段大于 2 的材质卡直接返回 4，有官方星级 stars 时按 4/5/6 星映射到 1/2/3，否则回退到稀有度排序值。 | → [`rankOf`](#u-51b91523a2)<br>← [`passArt`](#u-00a3c603af) |
| <a id="u-00a3c603af"></a>L527–538 | 函数 | `async passArt(card)` | 导出函数 passArt：为 3D 通行证准备正背两面贴图与分层素材——计算隐藏款材质棱彩标记与内部品质档位、用猩红或棱彩专用背色生成卡背，按需调用 passLayers 拆出人物层或用 passPair 取光栅配对图，返回含卡图、层、档位、隐藏标记、磨损与随机种子的材质数据对象。 | → [`tierOf`](#u-dc1c288c9e) [`passFront`](#u-4a542f33a8) [`toneOf`](#u-540abeec03) [`passRear`](#u-e694bf2d35) [`isLens`](#u-46024d0fa2) [`passLayers`](#u-742163c821) …+2<br>← [`Unbox.prepare`](#u-fecda3f77a) [`createUnbox`](#u-6931ded579) |
| <a id="u-91ba5afe53"></a>L541–552 | 函数 | `makePass(art)` | 导出：按 `passArt()` 的结果搭出带厚度倒角的通行证（机身随磨损发黄变糙）、正反印刷面和挂带；`userData` 存 `art`、挂带转轴 `fitting` 和两面材质 `faces`。 | → [`passShape`](#u-2857c396ca) [`add`](#u-df5c3d5fdd) [`print`](#u-7a7cfb2d96) [`pivot`](#u-5260d88a1c) [`makeStrap`](#u-a9610e688b)<br>← [`Inspect.constructor`](#u-c88b340288) [`Unbox.hang`](#u-0fe6bd4f3c) [`Unbox.warm`](#u-f992f50245) |
| <a id="u-c03a639564"></a>L555–564 | 函数 | `release(group)` | 导出：把一个组从场景移除，并释放其中网格的几何体、普通贴图、着色器里的贴图和材质；传空值时什么也不做。 | ← [`Stage.dispose`](#u-f4e48fb617) [`Unbox.clearOld`](#u-beb9f4b875) [`Unbox.present`](#u-9308463012) [`Unbox.show`](#u-796bdcb7cb) [`Unbox.dispose`](#u-d9b80e9752) [`swap`](#u-53f77fc10b) |
| <a id="u-eb8b6678dd"></a>L557–563 | 回调 | ↳ `group?.traverse(fn) callback(object)` | 释放单个网格的几何体、`map` 贴图、uniforms 里的所有贴图和材质；非网格对象跳过。 |  |
| <a id="u-f33434a202"></a>L566 | 注释 | `---------- 舞台 ----------` |  |  |
| <a id="u-7821c4c9d0"></a>L569–666 | 类 | `class Stage` | 导出的 3D 舞台基类：管理画布、WebGL2 渲染器、镜头、灯光、单个补间、尺寸监听、按需绘制和指针事件，`Unbox`、`Showcase`、`Inspect` 都继承它。子类实现 `draw(now, damping)`（返回真表示继续画）和 `down`/`move`/`up`；不支持 WebGL2 时抛错。 |  |
| <a id="u-b9303ebee0"></a>L570–598 | 方法 | ↳ `Stage.constructor(stage, lost)` | 在 `stage` 元素里建好场景、镜头、灯光和透明画布，像素比限制在 1.5 到 2，绑定尺寸监听和指针事件；不支持 WebGL2 时抛错。画面丢失时先销毁自己再调 `lost()`。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-98dfcbce65"></a>L580–585 | 回调 | 　↳ `canvas.addEventListener('webglcontextlost') callback(event)` | WebGL 画面丢失时释放舞台并通知调用方；主动释放引起的不处理。 |  |
| <a id="u-135b4e2ae3"></a>L592 | 回调 | 　↳ `ResizeObserver(fn) callback()` | （内联小回调） |  |
| <a id="u-f612d710a5"></a>L595 | 函数 | 　↳ `stage.onpointerdown(event)` | 把按下事件交给 `down`。 |  |
| <a id="u-ff673f29cd"></a>L596 | 函数 | 　↳ `stage.onpointermove(event)` | 把移动事件交给 `move`。 |  |
| <a id="u-5d46da8c75"></a>L597 | 函数 | 　↳ `stage.onlostpointercapture(event)` | 抬起、取消和失去捕获都交给 `up`。 |  |
| <a id="u-dc45321123"></a>L600–607 | 方法 | ↳ `Stage.resize()` | 按舞台元素当前大小更新画布尺寸和镜头宽高比，并请求重画；构造时调一次，之后由 ResizeObserver 触发。 |  |
| <a id="u-19f8d95303"></a>L610–613 | 方法 | ↳ `Stage.fit(width, height)` | 返回镜头要退到多远，才能在当前宽高比下完整看到 `width` × `height` 的范围；子类的 `draw` 用它定镜头距离。 |  |
| <a id="u-c71e2056e8"></a>L615–617 | 方法 | ↳ `Stage.request()` | 请求下一帧绘制；已经排了一帧、已销毁或已暂停时不重复请求。 |  |
| <a id="u-837d060c00"></a>L619–626 | 方法 | ↳ `Stage.animate(ms, update)` | 开始一段 `ms` 毫秒的补间，每帧用 0 到 1 的进度调用 `update`，播完或被打断都会兑现返回的 Promise。同时只有一段，新的会先停掉旧的；已销毁时直接兑现，不播放。 |  |
| <a id="u-ca1da4c93e"></a>L622–625 | 回调 | 　↳ `Promise(fn) callback(resolve)` | 记录补间参数并请求绘制，结束时由 `render` 或 `stop` 完成它。 |  |
| <a id="u-597c374b90"></a>L628–632 | 方法 | ↳ `Stage.stop()` | 中止当前补间并兑现它的 Promise，不会补调最后一次 `update`；没有补间时什么也不做。 |  |
| <a id="u-024c7ca059"></a>L634–652 | 方法 | ↳ `Stage.render(now)` | 每帧的绘制入口：推进补间，按帧间隔算出与帧率无关的阻尼系数，调用子类 `draw` 后渲染；还有补间或 `draw` 返回真就继续请求下一帧，否则停下来。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-f4e48fb617"></a>L654–665 | 方法 | ↳ `Stage.dispose()` | 销毁舞台：停掉补间、动画帧和尺寸监听，解绑指针事件，释放盒子和通行证，销毁渲染器并移除画布；重复调用无效。画面丢失和 `reveal.js`、`draw-stage.js` 收尾时调用。 | → [`release`](#u-c03a639564) |

### `public/_v024/minigames/pass/pass-traits.js` <a id="f-ecaf34567e"></a>

> 品质与款式纯数据工具模块（pass-traits.js）：不依赖 three.js 的纯函数与常量库——五档品质类名与颜色、官方星级转换（officialStars/starsText/starClass）、阶段文案、款式分组 FINISHES（按官方星级分 low/star4/star5/star6 及隐藏款猩红/殿堂）、finishOf 与 finishNameOf 以及磨损等级和种子划痕生成。

- 类型 js · 179 行 · 9,229 字节 · blob `22dfbe8518` · 解析：acorn (module) · 索引单元 38
- 被引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`tests/test-draw-merge-offline.mjs`](10-deploy-meta.md#f-b4bb348da0)

**导出**：[`TIERS`](#u-03f9937ea3)、[`TIER_NAME`](#u-b4ea5d3d19)、[`TIER_COLOR`](#u-38d2fe4af7)、[`PRISM_TINTS`](#u-adc321c78f)、[`toneOf`](#u-540abeec03)、[`tierClass`](#u-4ea3ec30db)、[`rankOf`](#u-51b91523a2)、[`FINISHES`](#u-d4d49f181f)、[`hiddenLabel`](#u-af9b10e667)、[`finishGroupOf`](#u-a6f7331c56)、[`finishOf`](#u-f4cc33d493)、[`finishNameOf`](#u-080b206de9)、[`WEAR_GRADES`](#u-3c443848af)、[`wearGrade`](#u-7c287ddea7)、[`seedOf`](#u-b2a8c0f3b5)、[`marksOf`](#u-7b59dcfaea)、[`flatMarks`](#u-17e7f366c1)、[`OFFICIAL_STAR_HEX`](#u-fe957d9a64)、[`HIDDEN_STAR_HEX`](#u-cec186a8aa)、[`officialStars`](#u-beedc66c82)、[`starsText`](#u-efd1aa59ae)、[`starClass`](#u-75385c426e)、[`stageStatusText`](#u-9ca0c7ec8e)、[`stageShortText`](#u-357d74fa83)、[`TIER_BUCKET_LABEL`](#u-770202bde3)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-03f9937ea3"></a>L3 | const | `TIERS` | 导出：五档品质键的有序数组，由低到高，对应 2–6 星；下标即品质序号。 |  |
| <a id="u-b4ea5d3d19"></a>L4 | const | `TIER_NAME` 键：`common` `rare` `epic` `legendary` `ultimate` | 导出：品质键到界面文字的映射，是 2–6 颗星；界面上不写品质名，读屏文字用它的长度报几星。 |  |
| <a id="u-38d2fe4af7"></a>L5 | const | `TIER_COLOR` 键：`common` `rare` `epic` `legendary` `ultimate` `prism` | 导出：各品质的十六进制颜色，另有棱彩版 6 星的 `prism`（近白）；按 `toneOf` 的结果查，用于盒子漏出的光、通行证背面和检视器的 `--tier`。 |  |
| <a id="u-adc321c78f"></a>L7 | const | `PRISM_TINTS` | 棱彩版从粉到紫的六个颜色，检视器的星级标签（`--badge`）和分享图上的星级文字用它做渐变。 |  |
| <a id="u-540abeec03"></a>L9 | 函数 | `toneOf(card)` | 导出：查 `FINISHES`、`TIER_COLOR` 用的键，棱彩版 6 星返回 `prism`，其余返回品质，没有卡时返回 `common`。 | ← [`openCardViewer`](#u-948ae8fe66) [`passArt`](#u-00a3c603af) [`build`](#u-d4eb8d0477) |
| <a id="u-4ea3ec30db"></a>L10 | 函数 | `tierClass(card, rarity = card?.rarity \|\| 'common')` | 导出：品质对应的 CSS 类名 `r-<品质>`，棱彩版后面再加 `prism`；`rarity` 可以另给，缺省取卡的品质。 | ← [`recentCards`](#u-9a3b3af2b2) [`renderDrawShowcase`](#u-1e958aa375) [`passTile`](#u-ba34136b40) [`renderCodexShowcase`](#u-ae26dea3a1) [`captionOf`](#u-0e6b37567e) [`reveal`](#u-d6aafc0512) …+5 |
| <a id="u-51b91523a2"></a>L11 | 函数 | `rankOf(rarity)` | 导出：返回品质序号，0 为普通、3 为传说，未知品质按 0。 | ← [`bestInstanceFor`](#u-5040dfb020) [`renderInventoryView`](#u-2ee920a86e) [`openShowcasePicker`](#u-513be8b08d) [`tierOf`](#u-dc1c288c9e) [`buzz`](#u-c3c647dc43) [`dealAll`](#u-490f4ffdd4) …+2 |
| <a id="u-d4d49f181f"></a>L14–21 | const | `FINISHES` 键：`low` `star4` `star5` `star6` `crimson` `prism` | 导出的款式名表 FINISHES：按款式分组键（low、star4、star5、star6、crimson、prism）列出各组款式名称数组（前四个基础组为素面加 4 个特殊款式名，crimson 组为猩红、prism 组为殿堂），供按官方星级与 finish 序号查名。 |  |
| <a id="u-af9b10e667"></a>L24 | 函数 | `hiddenLabel(hidden)` | 导出箭头函数 hiddenLabel：把隐藏款编号转成中文款式名——hidden 为 1 返回「猩红」、为 2 返回「殿堂」，其余返回空字符串。 | ← [`finishNameOf`](#u-080b206de9) |
| <a id="u-a6f7331c56"></a>L27–30 | 函数 | `finishGroupOf(card)` | 导出箭头函数 finishGroupOf：按卡片官方星级决定其普通特殊款式表所属分组——6 星及以上归 star6、5 星归 star5、4 星归 star4，其余低星归 low。 | ← [`finishNameOf`](#u-080b206de9) |
| <a id="u-f4cc33d493"></a>L37–42 | 函数 | `finishOf(rarity, item, seed)` | 导出函数 finishOf：取一张藏品实例的普通特殊款式序号——未传藏品对象时返回 0（素面），有 item.finish 值时在 0–4 范围内直接采用，越界回退为 0（隐藏款与旧数据兼容由 finishNameOf 处理）。 | ← [`passTile`](#u-ba34136b40) [`performDraw`](#u-c2bf3c6dcf) [`openCardViewer`](#u-948ae8fe66) [`finishNameOf`](#u-080b206de9) |
| <a id="u-080b206de9"></a>L45–50 | 函数 | `finishNameOf(card, item)` | 导出函数 finishNameOf：获取藏品的展示款式名称——若藏品 hidden 字段大于 0（隐藏款）优先返回猩红或殿堂，否则按 finishOf 取出普通款式编号并到该卡官方星级对应的 FINISHES 分组里查中文名。 | → [`hiddenLabel`](#u-af9b10e667) [`finishOf`](#u-f4cc33d493) [`finishGroupOf`](#u-a6f7331c56)<br>← [`passTile`](#u-ba34136b40) [`renderCodexShowcase`](#u-ae26dea3a1) [`performDraw`](#u-c2bf3c6dcf) [`openCardViewer`](#u-948ae8fe66) [`load`](#u-6f8ff67ecd) |
| <a id="u-aa00c78f5b"></a>L52 | 注释 | `---------- 磨损 ----------` |  |  |
| <a id="u-3c443848af"></a>L55–62 | const | `WEAR_GRADES` | 导出：磨损等级表，`low` 为该级下限（磨损值 0–1，越小越新），从「崭新」到「战痕累累」共六级。 |  |
| <a id="u-7c287ddea7"></a>L63 | 函数 | `wearGrade(wear)` | 导出：按磨损值返回等级名，取下限不超过它的最高一级。 | ← [`passTile`](#u-ba34136b40) [`renderCodexShowcase`](#u-ae26dea3a1) [`wearBlock`](#u-05632446c9) [`share`](#u-5c45997d22) [`load`](#u-6f8ff67ecd) |
| <a id="u-4575233314"></a>L63 | 回调 | ↳ `WEAR_GRADES.filter(fn) callback(grade)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b2a8c0f3b5"></a>L66–70 | 函数 | `seedOf(text)` | 导出：对字符串做 FNV-1a 式散列并对 1000003 取模，得到固定的伤痕种子。 | ← [`passSeed`](#u-5224422c24) |
| <a id="u-a6b8d6091f"></a>L72–80 | 函数 | `randomOf(seed)` | 按种子造一个确定性伪随机数生成器，返回的函数每次给出 [0, 1) 的数。 | ← [`drawMarks`](#u-55810cded0) |
| <a id="u-40b93be224"></a>L74–79 | 回调 | ↳ `(returned fn)()` | 生成下一个伪随机数并推进内部状态。 |  |
| <a id="u-55810cded0"></a>L86–125 | 函数 | `drawMarks(seed, wear, line)` | 按种子和磨损值生成划痕笔画，经 `line(kind, alpha, width, points)` 落笔：细划痕随磨损增多，再依次出现蹭花（`wear`>0.1）、露底深划痕（>0.22）和角部折痕（>0.65）。坐标以 700×1400 卡面为准。 | → [`randomOf`](#u-a6b8d6091f) [`between`](#u-8794d3d1d4) [`jagged`](#u-86c010c247)<br>← [`marksOf`](#u-7b59dcfaea) [`flatMarks`](#u-17e7f366c1) |
| <a id="u-8794d3d1d4"></a>L88 | 函数 | ↳ `between(low, high)` | 在 `low` 与 `high` 之间取一个种子随机数。 | ← [`drawMarks`](#u-55810cded0) [`jagged`](#u-86c010c247) |
| <a id="u-86c010c247"></a>L106–110 | 函数 | ↳ `jagged(from, to, steps, shake)` | 在两点间生成 `steps` 段的抖动折线，两端点不抖，中间点偏移不超过 `shake`；用于深划痕和折痕。 | → [`between`](#u-8794d3d1d4)<br>← [`drawMarks`](#u-55810cded0) |
| <a id="u-b72e45b2c8"></a>L106–110 | 回调 | 　↳ `Array.from({ length: steps + 1 }) callback(_, n)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ee8fd315ca"></a>L127–131 | 函数 | `stroke(ctx, points)` | 按点列描一条折线。 | ← [`marksOf`](#u-7b59dcfaea) [`flatMarks`](#u-17e7f366c1) |
| <a id="u-5192554416"></a>L129 | 回调 | ↳ `points.forEach(fn) callback([x, y], index)` | （内联小回调） |  |
| <a id="u-9705beca3d"></a>L133–137 | 函数 | `blank(width, height)` | 建一个指定尺寸的离屏画布，返回圆头圆角的 2D 上下文。 | ← [`marksOf`](#u-7b59dcfaea) [`flatMarks`](#u-17e7f366c1) |
| <a id="u-7b59dcfaea"></a>L140–151 | 函数 | `marksOf(seed, wear)` | 导出：生成给着色器用的 700×1400 黑底伤痕图，红、绿、蓝通道分别是细划痕、深划痕、蹭花。 | → [`blank`](#u-9705beca3d) [`drawMarks`](#u-55810cded0) [`stroke`](#u-ee8fd315ca)<br>← [`print`](#u-7a7cfb2d96) |
| <a id="u-83ed819239"></a>L145–149 | 回调 | ↳ `drawMarks(seed) callback(kind, alpha, width, points)` | 把一笔划痕按种类写进对应颜色通道（叠加混合）。 |  |
| <a id="u-17e7f366c1"></a>L154–162 | 函数 | `flatMarks(seed, wear)` | 导出：生成透明底的浅色划痕画布，供没有 WebGL 时盖在平面卡面上。 | → [`blank`](#u-9705beca3d) [`drawMarks`](#u-55810cded0) [`stroke`](#u-ee8fd315ca)<br>← [`flatStage`](#u-1044598766) |
| <a id="u-8a1409c58b"></a>L156–160 | 回调 | ↳ `drawMarks(seed) callback(kind, alpha, width, points)` | 用米白色画一笔划痕，不透明度按种类打折（深划痕最明显）。 |  |
| <a id="u-fe957d9a64"></a>L165 | const | `OFFICIAL_STAR_HEX` 键：`1` `2` `3` `4` `5` `6` | 导出的常量 OFFICIAL_STAR_HEX：官方 1 至 6 星各自对应的主题色十六进制色值映射表（从银灰、蓝紫到 5/6 星金色）。 |  |
| <a id="u-cec186a8aa"></a>L166 | const | `HIDDEN_STAR_HEX` | 导出的常量 HIDDEN_STAR_HEX：隐藏款标记星标专用的高亮黄色十六进制色值（ffe14d）。 |  |
| <a id="u-beedc66c82"></a>L167–170 | 函数 | `officialStars(card, fallback = 3)` | 导出箭头函数 officialStars：读取卡片对象上的官方星级 stars，若在 1–6 之间则四舍五入返回该星数，否则返回调用方给的默认星数（默认 3 星）。 | ← [`performDraw`](#u-c2bf3c6dcf) [`openOddsModal`](#u-ba98a30f90) [`openCardViewer`](#u-948ae8fe66) [`share`](#u-5c45997d22) [`starsText`](#u-efd1aa59ae) [`starClass`](#u-75385c426e) |
| <a id="u-efd1aa59ae"></a>L171 | 函数 | `starsText(card, fallback = 3)` | 导出箭头函数 starsText：把卡片对应的官方星级数量用星号字符 ★ 重复拼接成星级文本字符串。 | → [`officialStars`](#u-beedc66c82)<br>← [`rarityBadge`](#u-2a5e6e591c) [`passTile`](#u-ba34136b40) [`renderCodexShowcase`](#u-ae26dea3a1) [`showcaseOptionMarkup`](#u-31d97361c4) [`renderCollectionView`](#u-00bed4ec3b) [`performDraw`](#u-c2bf3c6dcf) …+2 |
| <a id="u-75385c426e"></a>L172 | 函数 | `starClass(card, fallback = 3)` | 导出箭头函数 starClass：返回星级徽章的 CSS 样式类名——藏品带隐藏标记（hidden 大于 0）时返回隐藏专用类 ostars-hidden，否则返回按官方星级编号的类名 ostars-N。 | → [`officialStars`](#u-beedc66c82)<br>← [`rarityBadge`](#u-2a5e6e591c) [`passTile`](#u-ba34136b40) [`renderCodexShowcase`](#u-ae26dea3a1) [`renderCollectionView`](#u-00bed4ec3b) [`openOddsModal`](#u-ba98a30f90) [`captionOf`](#u-0e6b37567e) …+1 |
| <a id="u-9ca0c7ec8e"></a>L175 | 函数 | `stageStatusText(card)` | 导出箭头函数 stageStatusText：根据卡片阶段编号返回完整阶段名称（1 精一、2 精二、3 精二·猩红、4 精二·棱彩），未匹配返回空字符串。 | ← [`stageFormLabel`](#u-2c434ad62f) [`performDraw`](#u-c2bf3c6dcf) [`openCardViewer`](#u-948ae8fe66) |
| <a id="u-357d74fa83"></a>L176 | 函数 | `stageShortText(card)` | 导出箭头函数 stageShortText：根据卡片阶段编号返回简短阶段标签（1 精一、2 精二、3 猩红、4 棱彩），未匹配返回空字符串。 | ← [`passTile`](#u-ba34136b40) [`renderCollectionView`](#u-00bed4ec3b) |
| <a id="u-770202bde3"></a>L179 | const | `TIER_BUCKET_LABEL` 键：`common` `rare` `epic` `legendary` `ultimate` | 导出的常量 TIER_BUCKET_LABEL：内部五档稀有度代码（common 到 ultimate）到概率表中文档位名（普通档、稀有档、史诗档、传说档、六星特别档）的映射对象。 |  |

### `public/_v024/minigames/pass/profile-edit.js` <a id="f-8dabb4dc91"></a>

> 编辑资料弹窗模块（profile-edit.js）：导出 openProfileEditor——在「我的」页弹出修改昵称与头像对话框，头像图片完全在浏览器本地用 canvas 裁剪缩放成 256 像素正方形 JPEG（Base64）再提交上传，原图不离开设备；昵称长度前端限制配合后端校验。

- 类型 js · 162 行 · 6,481 字节 · blob `a4b6f30b9e` · 解析：acorn (module) · 索引单元 23
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-ebaf419a2d"></a>L6 | `./avatar.js?v=20261229-55` | `avatarElement` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |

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
| <a id="u-1b1f7e4b0e"></a>L84–162 | 函数 | `openProfileEditor({ api, esc, openModal, closeModal, modalBody, state, glyph, onSaved })` | 打开「编辑资料」弹窗：选图裁剪、恢复默认、改昵称，保存时只提交改过的头像。接口、弹窗和提示由 `app.js` 注入，成功后调用 `onSaved`。 | → [`$`](#u-88300779d5) [`showFace`](#u-cc8ebc5e38) [`mountCropper`](#u-d019423b23) [`readPicture`](#u-884dac983a)<br>← [`openProfileModal`](#u-dde50fffc8) |
| <a id="u-88300779d5"></a>L103 | 函数 | ↳ `$(selector)` | 在弹窗内容里按选择器取元素。 | ← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-cc8ebc5e38"></a>L107 | 函数 | ↳ `showFace(avatar)` | 把头像框换回当前头像或默认的字。 | → [`avatarElement`](#u-03d8ab0c66)<br>← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-d972c95832"></a>L110–112 | 回调 | ↳ `face.addEventListener('zoom') callback(event)` | 画布上缩放后同步滑块的值。 |  |
| <a id="u-9fd60a97cd"></a>L113 | 回调 | ↳ `range.addEventListener('input') callback()` | （内联小回调） |  |
| <a id="u-82f98f86ae"></a>L114–120 | 回调 | ↳ `$('.pf-file').addEventListener('click') callback(event)` | 旧版安卓 APP（版本号低于 7）打不开选图界面，拦下点击并提示先更新；其他环境不拦。 |  |
| <a id="u-dce75decde"></a>L121–135 | 回调 | ↳ `async $('.pf-file').addEventListener('change') callback({ target })` | 选好图片后读入并换成裁剪画布，显示缩放滑块；打不开时提示换一张。 |  |
| <a id="u-f3bf3d800e"></a>L136–142 | 回调 | ↳ `$('.pf-clear').addEventListener('click') callback()` | 恢复默认头像：丢掉裁剪结果并记下要清除，保存时才生效。 |  |
| <a id="u-6ce49aa640"></a>L144–161 | 回调 | ↳ `async $('form').addEventListener('submit') callback(event)` | 保存资料：先查昵称字数，再调 `profile` 接口；换了图才传图，点过恢复默认传 `null`。成功关弹窗，失败把原因写在表单里并恢复按钮。 |  |

### `public/_v024/minigames/pass/reveal.js` <a id="f-64eba894c7"></a>

> 开盒演出主控模块（reveal.js）：导出 playReveal 与 preloadReveal——管理全屏开盒外壳与品质统计，单抽拆一盒出卡、连抽撕整盒后按品质节奏逐张翻开，全部看完或跳过后在卡墙摊开结果；按需加载 unbox.js 的 3D 盒子，3D 不可用或超时时回退平面开盒流程。

- 类型 js · 443 行 · 17,597 字节 · blob `53aa97bcd5` · 解析：acorn (module) · 索引单元 78
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-cc86e0845f"></a>L3 | `./box-art.js?v=20261229-55` | `artFonts, raysUrl, wallPackUrls` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-c90ac011fc"></a>L4 | `./motion.js?v=20261229-55` | `coverSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-1585c68b96"></a>L5 | `./foley.js?v=20261229-55` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |
| <a id="u-0347924b3a"></a>L6 | `./pass-traits.js?v=20261229-55` | `TIERS, TIER_COLOR, TIER_NAME, rankOf, starClass, tierClass, toneOf` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

**导出**：[`preloadReveal`](#u-d8757ed9a2)、[`playReveal`](#u-a922ef59e9)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a20151fd50"></a>L8 | const | `BOX_TIMEOUT` | 3D 开盒最多加载 8 秒，超时改用盒墙。 |  |
| <a id="u-78b3bc7d7e"></a>L10–13 | const | `PACE` 键：`few` `many` | 连抽逐张翻开的节奏，按 2 星到 6 星排列：`speed` 是翻卡时长倍率，`charge` 是翻开前抖多久，`hold` 是亮相后停多久（毫秒）。十张以内用 `few`，更多用 `many`。 |  |
| <a id="u-1a8f2f865c"></a>L15 | 函数 | `loadBox()` | 常量箭头函数 loadBox：按需动态导入开盒 3D 舞台模块 unbox.js（连带体积较大的 three.js 库，带当前版本参数）。 | ← [`preloadReveal`](#u-d8757ed9a2) [`build`](#u-d4eb8d0477) |
| <a id="u-d8757ed9a2"></a>L18–20 | 函数 | `preloadReveal()` | 提前取回 3D 开盒的代码，由 `app.js` 在单抽确认框弹出时调用；失败不提示，正式播放时会再试。 | → [`loadBox`](#u-1a8f2f865c)<br>← [`openDrawConfirm`](#u-192aa6a1de) |
| <a id="u-8e528e1709"></a>L19 | 回调 | ↳ `loadBox().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-c3c647dc43"></a>L22–24 | 函数 | `buzz(card)` | 4 星以上出现时让手机振动，5 星、6 星振两下且更久。 | → [`rankOf`](#u-51b91523a2)<br>← [`reveal`](#u-d6aafc0512) [`openAll`](#u-aa01426763) |
| <a id="u-68afc30a35"></a>L27–82 | 函数 | `createShell(pool, count, esc)` | 函数 createShell：搭建开盒全屏界面的 DOM 骨架并返回各功能子节点（顶栏标题/盒数、音效开关、跳过按钮、品质统计条、3D/卡墙舞台、进度轨道与底部主按钮），绑定 Esc 跳过与音效切换，提供品质计数和进度文字更新方法。 | → [`raysUrl`](#u-5e2d082e7b) [`find`](#u-45eb654c21) [`showSound`](#u-65d8e14520)<br>← [`playReveal`](#u-a922ef59e9) |
| <a id="u-45eb654c21"></a>L44 | 函数 | ↳ `find(selector)` | 在外壳内按选择器取节点。 | ← [`createShell`](#u-68afc30a35) [`ui.tally`](#u-b9680b37b1) [`ui.count`](#u-30056331fb) [`ui.phase`](#u-bff91b91b0) |
| <a id="u-b9680b37b1"></a>L53–56 | 函数 | ↳ `ui.tally(cards)` | 统计刷新函数 tally：在开盒顶部的品质统计条中按 6 星到 1 星从高到低排列展示各星数图标及当前已翻开卡牌中对应星级的数量。 | → [`find`](#u-45eb654c21)<br>← [`dealAll`](#u-490f4ffdd4) [`shown`](#u-8564315114) [`playWall`](#u-9c45a1b2fe) [`finish`](#u-6c892d9b9b) [`openAll`](#u-aa01426763) |
| <a id="u-d655fb7062"></a>L55 | 回调 | 　↳ `[6, 5, 4, 3, 2, 1].map(fn) callback(s)` | （内联小回调） |  |
| <a id="u-b09655a665"></a>L55 | 回调 | 　　↳ `cards.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-30056331fb"></a>L57–59 | 函数 | ↳ `ui.count(text)` | 改写标题旁的小字，如「第 3 / 10 张」。 | → [`find`](#u-45eb654c21)<br>← [`dealAll`](#u-490f4ffdd4) [`playWall`](#u-9c45a1b2fe) |
| <a id="u-bff91b91b0"></a>L60–64 | 函数 | ↳ `ui.phase(value, label, tip)` | 切换阶段（写到 `data-phase`），可同时更新主按钮文字和底部提示。 | → [`find`](#u-45eb654c21)<br>← [`playBox`](#u-e39e2f6c9a) [`finish`](#u-a6ef85facb) [`dealAll`](#u-490f4ffdd4) [`shown`](#u-8564315114) [`open`](#u-a1599752f1) [`playWall`](#u-9c45a1b2fe) …+2 |
| <a id="u-65d8e14520"></a>L67–70 | 函数 | ↳ `showSound()` | 按当前静音状态更新声音按钮的文字和 `aria-pressed`。 | ← [`createShell`](#u-68afc30a35) |
| <a id="u-dc9ac65957"></a>L72–75 | 回调 | ↳ `sound.addEventListener('click') callback()` | 切换静音并刷新按钮。 |  |
| <a id="u-8a917662bd"></a>L76–80 | 回调 | ↳ `root.addEventListener('keydown') callback(event)` | Esc 等同于点「跳过」，并阻止事件传到页面，避免顺带关掉别的层。 |  |
| <a id="u-0e6b37567e"></a>L84 | 函数 | `captionOf(card, esc)` | 常量箭头函数 captionOf：生成单张开盒结果卡下方的一行说明 HTML（星级或品质标签、卡名、新点亮标记、四位钢印号与磨损数值，均由传入的 esc 函数转义）。 | → [`starClass`](#u-75385c426e) [`tierClass`](#u-4ea3ec30db)<br>← [`finish`](#u-a6ef85facb) [`shown`](#u-8564315114) [`show`](#u-0ba363ae10) |
| <a id="u-ce1cb1da30"></a>L86 | 注释 | `---------- 撕盒子 ----------` |  |  |
| <a id="u-e39e2f6c9a"></a>L92–286 | 函数 | `async playBox(ui, cards)` | 撕盒子的 3D 流程：一张时拆一盒并亮出通行证，多张时拆整盒再由 `dealAll` 一张张翻开。返回 `'done'`（单抽看完）、`'dealt'`（连抽翻完或点了跳过，该摊开卡墙）或 `'none'`（加载失败、超时或画面丢失，改用平面版；已经开始翻卡时改为 `'dealt'`）；结束时释放舞台。 | → [`ui.phase`](#u-bff91b91b0) [`next`](#u-59edeafae9) [`build`](#u-d4eb8d0477) [`prepare`](#u-512ebe7c17)<br>← [`playReveal`](#u-a922ef59e9) |
| <a id="u-607097d935"></a>L104 | 回调 | ↳ `cards.map(fn) callback()` | （内联小回调） |  |
| <a id="u-7e3ce842f5"></a>L112–115 | 回调 | ↳ `Promise(fn) callback(resolve, reject)` | 建立关闭动画的 Promise，把完成和失败两个出口交给外层使用。 |  |
| <a id="u-1394a87576"></a>L116 | 回调 | ↳ `closed.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-a6ef85facb"></a>L123–128 | 函数 | ↳ `finish()` | 进入完成阶段：显示卡片说明，主按钮变成「查看结果」，跳过按钮变成「关闭」。 | → [`ui.phase`](#u-bff91b91b0) [`captionOf`](#u-0e6b37567e)<br>← [`open`](#u-a1599752f1) [`ui.skip.onclick`](#u-3868c8226b) [`ui.next.onclick`](#u-09b827d90d) [`ui.skip.onclick`](#u-5db40762ef) |
| <a id="u-d6aafc0512"></a>L129–133 | 函数 | ↳ `reveal(shown)` | 出卡瞬间：光晕减弱为微光，播放品质音效和振动。 | → [`tierClass`](#u-4ea3ec30db) [`buzz`](#u-c3c647dc43)<br>← [`shown`](#u-8564315114) [`open`](#u-a1599752f1) [`ui.skip.onclick`](#u-3868c8226b) |
| <a id="u-99550249ee"></a>L136–148 | 函数 | ↳ `hold(ms)` | 亮相后停留一段时间再继续；`advance` 可以提前结束，手还按在卡上时等松手。 | ← [`dealAll`](#u-490f4ffdd4) |
| <a id="u-1de39bf107"></a>L136–148 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-780f0325fe"></a>L138–141 | 函数 | 　　↳ `tick()` | 到时间后检查手是否还按着，按着就再等 700ms，否则继续。 | → [`advance`](#u-b132630a84) |
| <a id="u-b132630a84"></a>L142–146 | 函数 | 　　↳ `advance()` | 结束当前停留，进入下一张。 | ← [`tick`](#u-780f0325fe) [`next`](#u-59edeafae9) |
| <a id="u-59edeafae9"></a>L150–157 | 函数 | ↳ `next()` | 看下一张：正在停留就立刻继续，动画正在播就加快播完并缩短停留。 | → [`advance`](#u-b132630a84)<br>← [`playBox`](#u-e39e2f6c9a) [`ui.next.onclick`](#u-425da41c7f) |
| <a id="u-512ebe7c17"></a>L159–163 | 函数 | ↳ `prepare(index)` | 提前备好第几张卡的贴图，已经备过或超出范围就跳过。 | ← [`playBox`](#u-e39e2f6c9a) [`dealAll`](#u-490f4ffdd4) |
| <a id="u-fee258376b"></a>L162 | 回调 | 　↳ `arts[index].catch(fn) callback()` | （内联小回调） |  |
| <a id="u-490f4ffdd4"></a>L165–201 | 函数 | ↳ `async dealAll()` | 连抽的主循环：第一张从盒里升出，其余一张张落下来翻开；翻开前只透出史诗以上的光，不写星级和名字，翻开时才更新统计、名字和进度。每次提前备好后两张；全部翻完以 `'dealt'` 结束。 | → [`ui.tally`](#u-b9680b37b1) [`rankOf`](#u-51b91523a2) [`ui.phase`](#u-bff91b91b0) [`ui.count`](#u-30056331fb) [`prepare`](#u-512ebe7c17) [`tierClass`](#u-4ea3ec30db) …+1<br>← [`open`](#u-a1599752f1) |
| <a id="u-8564315114"></a>L180–189 | 函数 | 　↳ `shown()` | 一张卡翻到正面时调用：播放音效，更新品质统计和名字，并点亮它的小卡槽或推进进度条。 | → [`reveal`](#u-d6aafc0512) [`ui.tally`](#u-b9680b37b1) [`ui.phase`](#u-bff91b91b0) [`captionOf`](#u-0e6b37567e) [`tierClass`](#u-4ea3ec30db) |
| <a id="u-a1599752f1"></a>L203–218 | 函数 | ↳ `async open()` | 撕开后的自动流程，仅在 `sealed` 阶段生效：`unseal()` 开盖；连抽交给 `dealAll()`；单抽亮品质光晕、`suspense()` 蓄势、`present()` 出卡（翻面时触发 `reveal`），最后 `finish()`。每步检查是否已跳过或舞台已释放。 | → [`ui.phase`](#u-bff91b91b0) [`dealAll`](#u-490f4ffdd4) [`tierClass`](#u-4ea3ec30db) [`rankOf`](#u-51b91523a2) [`reveal`](#u-d6aafc0512) [`finish`](#u-a6ef85facb)<br>← [`ui.next.onclick`](#u-425da41c7f) |
| <a id="u-0fb543d6b9"></a>L216 | 回调 | 　↳ `viewer.present(viewer.art) callback()` | （内联小回调） |  |
| <a id="u-919f7c6725"></a>L220–224 | 函数 | ↳ `seam({ left, right })` | 舞台在等待撕封条时回调的函数，参数是易撕条左右两端的像素坐标；把它们写进提示 `.rv-hint` 的 `--x`、`--y` 和滑动距离 `--run`（条长的 72%，向左），让提示跟着撕条走。 |  |
| <a id="u-425da41c7f"></a>L225–230 | 函数 | ↳ `ui.next.onclick()` | 撕盒子阶段的主按钮：`sealed` 时自动拆开（调 `open`），`done` 时关闭并返回 `'done'`，连抽翻卡时看下一张。 | → [`open`](#u-a1599752f1) [`next`](#u-59edeafae9) |
| <a id="u-5b0da010ce"></a>L232–234 | 回调 | ↳ `view.addEventListener('pointerdown') callback(event)` | 记下手指按下的位置。 |  |
| <a id="u-15a6175c1e"></a>L235–238 | 回调 | ↳ `view.addEventListener('pointerup') callback(event)` | 松手时若几乎没移动，就当作点了一下，看下一张。 |  |
| <a id="u-3868c8226b"></a>L239–248 | 函数 | ↳ `ui.skip.onclick()` | 撕盒子阶段的跳过按钮：连抽直接以 `'dealt'` 结束，由卡墙摊开全部结果；单抽在舞台没建好或已完成时关闭，否则置 `skipped`，立刻展示通行证。 | → [`reveal`](#u-d6aafc0512) [`finish`](#u-a6ef85facb) |
| <a id="u-d4eb8d0477"></a>L251–255 | 函数 | ↳ `async build()` | 并行加载 3D 代码和盒面字体，再用 `createUnbox` 建立舞台，传入撕开（`open`）、撕条位置（`seam`）和画面丢失（`lost`）三个回调。单抽用品质色（棱彩版用自己的颜色）和卡片资料，整盒用暖白光、不带卡片。 | → [`loadBox`](#u-1a8f2f865c) [`artFonts`](#u-d33f14a4ca) [`toneOf`](#u-540abeec03)<br>← [`playBox`](#u-e39e2f6c9a) |
| <a id="u-6bafdc2aad"></a>L254 | 函数 | 　↳ `lost()` | WebGL 画面丢失时让流程失败，改用盒墙。 |  |
| <a id="u-cec383c0c4"></a>L258 | 回调 | ↳ `building.then(fn) callback #0(built)` | （内联小回调） |  |
| <a id="u-b7e035fa97"></a>L258 | 回调 | ↳ `building.then(fn) callback #1()` | （内联小回调） |  |
| <a id="u-3f3a57ec87"></a>L259–262 | 回调 | ↳ `Promise(fn) callback(_, reject)` | 加载计时器：到 `BOX_TIMEOUT` 还没好就判定超时，并标记晚到的舞台要释放。 |  |
| <a id="u-99641c6a68"></a>L259–262 | 回调 | 　↳ `setTimeout(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e9cfae6ef7"></a>L271 | 回调 | ↳ `Promise.resolve(viewer.art \|\| arts[0]).then(fn) callback(art)` | （内联小回调） |  |
| <a id="u-f9c339cb1a"></a>L271 | 回调 | ↳ `Promise.resolve(viewer.art \|\| arts[0]).then((art) => viewer…(error)` | （内联小回调） |  |
| <a id="u-9c1f3ad470"></a>L288 | 注释 | `---------- 十连 / 百连 ----------` |  |  |
| <a id="u-9c45a1b2fe"></a>L294–422 | 函数 | `async playWall(ui, cards, waiting)` | 异步函数 playWall：卡墙式开盒流程——在舞台渲染出排列的盒子卡片（单盒、十连以内与大批量采用不同布局和图片尺寸），支持横划/点击逐盒或分批拆开（此时才显示品质色与新标/款式标记），点主按钮或跳过可直接全部摊开，全部拆完后可点卡面调起 3D 放大查看。 | → [`wallPackUrls`](#u-be31cbeb71) [`ui.tally`](#u-b9680b37b1) [`ui.count`](#u-30056331fb) [`show`](#u-0ba363ae10) [`openAll`](#u-aa01426763) [`finish`](#u-6c892d9b9b) …+2<br>← [`playReveal`](#u-a922ef59e9) |
| <a id="u-3f6196cdfb"></a>L299 | 回调 | ↳ `wallPackUrls(ui.pool, few ? 400 : 150).forEach(fn) callback(url, index)` | （内联小回调） |  |
| <a id="u-d36aa5062e"></a>L300–306 | 回调 | ↳ `cards.map(fn) callback(card, index)` | 卡墙盒子模板字符串：为每张抽卡结果生成一个未拆盒子按钮 HTML（含光晕、默认卡面/缩略图、盒身贴图层以及十连以内显示的名称），拆之前不加稀有度品质类以避免提前剧透结果。 |  |
| <a id="u-c59f1caaaa"></a>L308–310 | 回调 | ↳ `image.addEventListener('error') callback()` | 卡面图加载失败时换成备用图，只换一次。 |  |
| <a id="u-1367bb0a93"></a>L318 | 函数 | ↳ `later(job, wait)` | 登记一个定时任务，便于跳过时统一取消。 | ← [`openAll`](#u-aa01426763) |
| <a id="u-8b9d6f74aa"></a>L319–324 | 函数 | ↳ `halt()` | 取消全部定时任务，收起放大的卡片。 | ← [`playWall`](#u-9c45a1b2fe) [`finish`](#u-6c892d9b9b) |
| <a id="u-0ba363ae10"></a>L330–340 | 函数 | ↳ `show(index, ms)` | 把一张卡放大到中间；给了时长就自动收起，否则停留到再点一下。 | → [`tierClass`](#u-4ea3ec30db) [`captionOf`](#u-0e6b37567e)<br>← [`playWall`](#u-9c45a1b2fe) [`openAll`](#u-aa01426763) |
| <a id="u-cf190b165c"></a>L333–335 | 回调 | 　↳ `spot.querySelector('img').addEventListener('error') callback(event)` | 放大图加载失败时换成备用图。 |  |
| <a id="u-45c62284ac"></a>L339 | 回调 | 　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-038a39af29"></a>L342–348 | 函数 | ↳ `open(index)` | 卡墙内部函数 open：把指定下标的盒子标记为拆开状态——已拆过返回 false，否则加上 opened 和对应卡片的品质样式类，并更新按钮的读屏无障碍标签为「名称、官方星级与点击查看」后返回 true。 | → [`tierClass`](#u-4ea3ec30db)<br>← [`finish`](#u-6c892d9b9b) [`openAll`](#u-aa01426763) |
| <a id="u-6c892d9b9b"></a>L350–358 | 函数 | ↳ `finish()` | 结束盒墙动画：取消剩余任务，拆开全部盒子，进入 `done` 阶段并显示总盒数和新点亮数量；主按钮变成「查看结果」，跳过按钮变成「关闭」。 | → [`halt`](#u-8b9d6f74aa) [`open`](#u-038a39af29) [`ui.tally`](#u-b9680b37b1) [`ui.phase`](#u-bff91b91b0)<br>← [`playWall`](#u-9c45a1b2fe) |
| <a id="u-8ec6b48c41"></a>L352 | 回调 | 　↳ `boxes.forEach(fn) callback(_, index)` | （内联小回调） |  |
| <a id="u-6e50905e4a"></a>L354 | 回调 | 　↳ `cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-aa01426763"></a>L361–378 | 函数 | ↳ `openAll()` | 平面版按顺序一盒盒拆，品质越高停得越久；十盒以内每张都放大亮相，更多时只放大 4 星以上；全部排完后调用 `finish`。 | → [`ui.phase`](#u-bff91b91b0) [`rankOf`](#u-51b91523a2) [`later`](#u-1367bb0a93) [`open`](#u-038a39af29) [`ui.tally`](#u-b9680b37b1) [`buzz`](#u-c3c647dc43) …+1<br>← [`playWall`](#u-9c45a1b2fe) [`ui.next.onclick`](#u-09b827d90d) |
| <a id="u-449312710b"></a>L365–376 | 回调 | 　↳ `cards.forEach(fn) callback(card, index)` | 给一个盒子排上拆开的时间，并把下一盒往后推。 |  |
| <a id="u-9f32753bd1"></a>L368–374 | 回调 | 　　↳ `later(fn) callback()` | 到时间拆开一个盒子，更新品质统计，播放音效和振动，需要时放大亮相。 |  |
| <a id="u-59199893a5"></a>L380–383 | 回调 | ↳ `grid.addEventListener('click') callback(event)` | 盒墙的点击委托：全部拆开后（`done` 阶段）点某个盒子，用 `show` 把那张卡放大到中间；其他阶段点击不起作用。 |  |
| <a id="u-d7a2e08876"></a>L386–388 | 回调 | ↳ `grid.addEventListener('pointerdown') callback(event)` | 平面版撕封条手势的起点：记下按下时的横坐标 `from`。 |  |
| <a id="u-962805e3ed"></a>L389–394 | 回调 | ↳ `grid.addEventListener('pointermove') callback(event)` | 平面版撕封条手势：鼠标没按着时先清掉起点，避免在盒墙外松手后移回来误触发；在 `sealed` 阶段从按下处横向划过 60 像素以上，就清掉起点并调用 `openAll()` 开始拆盒。 |  |
| <a id="u-7621ce6deb"></a>L395–397 | 回调 | ↳ `grid.addEventListener('pointerup') callback()` | 松开手指时清掉手势起点 `from`，本次划动作废。 |  |
| <a id="u-051c34fafc"></a>L398 | 回调 | ↳ `spot.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-c3e718f903"></a>L401–418 | 回调 | ↳ `Promise(fn) callback(resolve)` | 绑定卡墙的主按钮和跳过按钮，直到玩家关闭才完成。`waiting` 为假直接 `finish()`，否则进入 `sealed` 阶段等玩家撕开。主按钮在 `sealed` 时开始拆、`opening` 时直接摊开、`done` 时关闭；跳过按钮在完成前摊开、完成后关闭。 |  |
| <a id="u-09b827d90d"></a>L402–407 | 函数 | 　↳ `ui.next.onclick()` | 盒墙主按钮：依阶段全部拆开、跳过动画或关闭。 | → [`openAll`](#u-aa01426763) [`finish`](#u-a6ef85facb) |
| <a id="u-5db40762ef"></a>L408–411 | 函数 | 　↳ `ui.skip.onclick()` | 盒墙的跳过按钮：已完成时关闭，否则直接拆完。 | → [`finish`](#u-a6ef85facb) |
| <a id="u-a922ef59e9"></a>L429–443 | 函数 | `async playReveal(cards, { esc, pool })` | 导出：播放开盒动画，看完或跳过后返回。先用 `playBox` 撕盒子出卡，连抽结束或 3D 不可用时再交给 `playWall`。无卡或开启减少动态效果时直接返回；期间系统栏变深，结束时移除外壳并还原。由 `app.js` 调用。 | → [`createShell`](#u-68afc30a35) [`coverSystemBars`](#u-77334cd7ea) [`playBox`](#u-e39e2f6c9a) [`playWall`](#u-9c45a1b2fe)<br>← [`performDraw`](#u-c2bf3c6dcf) |

### `public/_v024/minigames/pass/share-card.js` <a id="f-584053fb2b"></a>

> 分享卡片绘制与分发模块（share-card.js）：导出 openShare——把当前展示的通行证通过 3D 舞台快照合成一张带品质色光晕背景、标题和星级/钢印/磨损文字的分享海报（棱彩星标用渐变绘制），优先调用安卓壳 ArkApp 或 Web Share 系统分享，否则提供保存图片/复制文字兜底。

- 类型 js · 109 行 · 4,939 字节 · blob `9c3aa79576` · 解析：acorn (module) · 索引单元 16
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)
- 引用：[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-502f8efc4c"></a>L3 | `./copy.js?v=20261229-55` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |

**导出**：[`openShare`](#u-a90ba77157)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-951bd1f483"></a>L5 | const | `WIDTH` | 分享图的宽度（像素）。 |  |
| <a id="u-20b99c2490"></a>L6 | const | `HEIGHT` | 分享图的高度（像素）。 |  |
| <a id="u-9787a070d5"></a>L7 | const | `NUMERALS` | 分享图上文字用的字体。 |  |
| <a id="u-ce36e91202"></a>L10–47 | 函数 | `paint({ title, tier, color, tints, lines }, picture)` | 画分享图：深色底加品质色光晕，上方是 `picture` 给的卡片画面，下方渐暗后写品质与工艺（有 `tints` 时印成渐变色）、名字（太长会缩小）和一行左右两端的小字，返回画布。 | ← [`openShare`](#u-a90ba77157) |
| <a id="u-4deb1be88f"></a>L32 | 回调 | ↳ `tints.forEach(fn) callback(tint, index)` | （内联小回调） |  |
| <a id="u-a90ba77157"></a>L53–109 | 函数 | `openShare(root, card, text, picture, { toast, onClose })` | 在 `root` 里弹出分享面板，返回关闭函数。先画预览，再按环境决定有哪些按钮：安卓 APP 走外壳的 `shareImage`、`saveImage`，浏览器支持分享文件时有「分享图片」，都能「保存图片」「复制文字」；旧版外壳或画图失败时只留复制。 | → [`paint`](#u-ce36e91202) [`find`](#u-2b76863a37) [`file`](#u-31bb2f9493) [`close`](#u-30abaf7d3c) [`copyText`](#u-7a8eabff69)<br>← [`share`](#u-5c45997d22) |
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

> 公开展示页脚本（showcase.js）：读取地址栏查询参数 u 中的玩家编号，请求公开分享接口获取数据并渲染卡面与玩家归属/星级款式/磨损钢印信息；支持复制分享链接、回退复制方案以及点击或自动打开 card-viewer.js 的 3D 检视器。

- 类型 js · 118 行 · 4,968 字节 · blob `ccfb8a04bf` · 解析：acorn (module) · 索引单元 17
- 被引用：[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)、[`tests/test-draw-merge-offline.mjs`](10-deploy-meta.md#f-b4bb348da0)
- 引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1eba6a5f97"></a>L1 | `./card-viewer.js?v=20261229-55` | `openCardViewer, passSeed` | [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) |
| <a id="u-6e02f7fbfa"></a>L2 | `./pass-traits.js?v=20261229-55` | `finishNameOf, starClass, starsText, wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-95ab49648e"></a>L4 | const | `content` | 展示页主体容器，即 `showcase.html` 里的 `<section id="showcaseContent">`（初始内容是「正在读取展示…」）。`renderError` 和 `load` 通过改写它的 `innerHTML` 渲染错误提示或展示卡，两个按钮也从它内部查询。 |  |
| <a id="u-be8c265b2b"></a>L5 | const | `STAGE_LABEL` 键：`1` `2` `3` `4` | 常量 STAGE_LABEL：卡片阶段编号到详细中文阶段名称的映射（1 精一（精英一阶段）、2 精二（精英二阶段）、3 精二·猩红卡面、4 精二·棱彩卡面），用于公开展示详情标签。 |  |
| <a id="u-b61c723c61"></a>L7–11 | 函数 | `esc(value)` | HTML 转义函数，与 `card-viewer.js` 的 `esc` 实现完全相同：把值转字符串（`null`/`undefined` 为空串）并转义 `& < > " '`。`renderError` 和 `load` 拼接 `innerHTML` 时对标题、钢印号、磨损、展示号、图片地址等都用它。 | ← [`renderError`](#u-adec978131) [`load`](#u-6f8ff67ecd) |
| <a id="u-68c73379e2"></a>L8–10 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | `esc` 内 `replace` 的替换回调：把命中的字符 `ch` 查表换成对应的 HTML 实体（`&amp;`、`&lt;`、`&gt;`、`&quot;`、`&#39;`）。 |  |
| <a id="u-9ce57c29e2"></a>L13–15 | 函数 | `pad(value, width = 4)` | 左补零工具：`String(value ?? '').padStart(width, '0')`，默认 4 位。展示页用 4 位显示 `item.serial_number`（`NO. 0042`），用 2 位显示期号 `card.issue \|\| card.number`。 | ← [`load`](#u-6f8ff67ecd) |
| <a id="u-972217a843"></a>L17–21 | 函数 | `wearParts(wearFloat)` | 把 `item.wear_float`（0~1）换算成展示文本：钳到 `[0,1]` 后乘 5，再钳到 `[0.000001, 5]`，返回 `{ raw: 六位小数字符串, percent: 'xx.xx%' }`。与 `card-viewer.js` 的同名函数算法一致，只是不返回 `rawNumber`。 | ← [`load`](#u-6f8ff67ecd) |
| <a id="u-4e9cbfaa29"></a>L23–34 | 函数 | `fallbackCopy(text)` | 剪贴板降级方案：创建一个移出屏幕（`position:fixed;left:-9999px`、`opacity:0`）的只读 `textarea` 挂到 `document.body`，填入 `text`、选中后执行 `document.execCommand('copy')`，随后移除该节点，返回是否复制成功的布尔值（抛异常视为 `false`）。只被「复制展示链接」按钮的回调调用：只要 Clipboard 路径没成功——`navigator.clipboard` 不存在、非安全上下文，或 `writeText` 抛错/被拒——都会走到这里。 | ← [`load`](#u-6f8ff67ecd) |
| <a id="u-adec978131"></a>L36–38 | 函数 | `renderError(title, message)` | 把 `#showcaseContent` 的内容整体替换为错误提示块 `<div class="showcase-error"><strong>标题</strong>说明</div>`，`title` 与 `message` 均经 `esc` 转义。`load` 在缺少参数、网络失败、接口非 2xx、展示为空四种情况下调用。 | → [`esc`](#u-b61c723c61)<br>← [`load`](#u-6f8ff67ecd) |
| <a id="u-c2df0ad6cf"></a>L40–51 | 函数 | `openShowcase(data)` | 用接口返回的 `data` 打开 3D 检视器：`data.card` 缺失时不做事，否则调用 `openCardViewer({ card, item, context })`，其中 `context` 固定为 `owned: true`、`boxLabel: '公开展示位'`、`note: '来自 <owner.label> 的公开分享'`（无 `owner.label` 时用 `PASS-OWNER`），不传 `onClose`。被「打开 3D 展示」按钮和 `load` 末尾的自动打开定时器调用。 | → [`openCardViewer`](#u-948ae8fe66)<br>← [`load`](#u-6f8ff67ecd) |
| <a id="u-6f8ff67ecd"></a>L53–116 | 函数 | `async load()` | 展示页主加载函数 load：读取 URL 查询参数 u 作为玩家编号请求公开分享接口，缺参、网络异常或查无展示时渲染对应错误提示；成功后渲染展示卡信息并绑定卡面点击和「复制链接」事件，延时自动打开 3D 检视器。 | → [`renderError`](#u-adec978131) [`wearParts`](#u-972217a843) [`finishNameOf`](#u-080b206de9) [`wearGrade`](#u-7c287ddea7) [`esc`](#u-b61c723c61) [`starClass`](#u-75385c426e) …+4<br>← [`load()`](#u-1f87bfb89d) |
| <a id="u-0fa473d8ab"></a>L67 | 回调 | ↳ `response.json().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-131703ec1c"></a>L103 | 回调 | ↳ `content.querySelector('#showcaseOpen3d').addEventListener('…()` | （内联小回调） |  |
| <a id="u-b0691e0bdd"></a>L104–114 | 回调 | ↳ `async content.querySelector('#showcaseCopyLink').addEventListener…()` | 展示页复制链接点击回调：优先使用 navigator.clipboard 写入当前页面地址，非安全上下文或异常时回退到 fallbackCopy 兜底复制，然后把按钮文字改为「已复制链接」或「复制失败」。 |  |
| <a id="u-088336a764"></a>L115 | 回调 | ↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-1f87bfb89d"></a>L118 | 语句 | `load()` | 模块顶层的启动语句：脚本加载后立即调用一次 `load()`（未 `await`、未挂 `catch`），触发展示数据的拉取与渲染。由于 `showcase.html` 以 `type="module"` 引入，执行时 `#showcaseContent` 已在 DOM 中。 | → [`load`](#u-6f8ff67ecd) |

### `public/_v024/minigames/pass/unbox.js` <a id="f-6db4a31dcd"></a>

> 3D 盒子开盒与待机模型模块（unbox.js）：基于 three.js 与 box-art 纹理构建单包与整箱 3D 盒子（撕条交互、盒盖回弹开启、单抽出卡与整箱逐张发牌翻面）以及抽卡页可旋转待机盒子 Showcase 类；导出 createUnbox 和 createShowcase，需要 WebGL2 由调用方兜底。

- 类型 js · 776 行 · 31,508 字节 · blob `a120364a4a` · 解析：acorn (module) · 索引单元 83
- 被引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-04acc3d34e"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-ea7d09c2ee"></a>L4 | `./box-art.js?v=20261229-55` | `CASE, PACK, TEAR, caseFront, caseInside, caseSide, caseTop, coatOf, innerFlap, packFront, packRear, packSide, packTop, toothAt` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-b6b9cce13a"></a>L5 | `./pass-model.js?v=20261229-55` | `Stage, add, block, clamp, ease, makePass, passArt, pivot, release, textureOf` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |
| <a id="u-909ceb57c1"></a>L6 | `./pass-glow.js?v=20261229-55` | `makeGlow` | [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) |
| <a id="u-a4bbf0a89c"></a>L7 | `./pass-traits.js?v=20261229-55` | `TIERS, TIER_COLOR, toneOf` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-b7e68afe46"></a>L8 | `./foley.js?v=20261229-55` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |

**导出**：[`createUnbox`](#u-6931ded579)、[`createShowcase`](#u-2e550484b0)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-917611799e"></a>L10 | 函数 | `settle(value)` | 先快后慢的三次缓出曲线，输入会先限制在 0 到 1；盒子入场升起、待机盒子换期时用。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Unbox.enter`](#u-5834f15184) [`Unbox.placePass`](#u-4c354fad86) [`Showcase.setPool`](#u-c3affe6041) |
| <a id="u-d709a45620"></a>L12–15 | 函数 | `spring(value)` | 带一点回弹的缓动：从 0 升到略超过 1 再落回 1，输入先限制在 0 到 1。盒盖和防尘翼弹开、通行证翻到正面时用。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Unbox.present`](#u-9308463012) [`Unbox.deal`](#u-763ca932a6) [`Unbox.placeBox`](#u-288ec74974) |
| <a id="u-adb19af6d4"></a>L17 | 函数 | `part(t, from, to)` | 取整段进度 `t` 中 `from` 到 `to` 这一截，换算成 0 到 1 的分段进度，超出部分截断；用来把一段补间拆成先后错开的几个动作。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Unbox.enter`](#u-5834f15184) [`Unbox.unseal`](#u-0c8b087ab2) [`Unbox.suspense`](#u-f6764587ec) [`Unbox.present`](#u-9308463012) [`Unbox.deal`](#u-763ca932a6) [`Unbox.draw`](#u-79cff5ef38) …+2 |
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
| <a id="u-a67b7a8adc"></a>L151–230 | 函数 | `makeBox(kind, pool, slot)` | 照实物搭纸盒并返回组：四面镭射印刷加内衬、盒底、分成后片 / 易撕条 / 前片的盒顶、前片下的内层糊口、两片防尘翼，以及盒口漏光、盒内光和光柱；`kind` 为 `case` 时盒内再铺一张 `caseInside` 图。`pool`、`slot` 决定印刷和底色；可动部件与外形参数存进 `userData`，供 `Unbox`、`curlStrip` 使用。 | → [`coatOf`](#u-d8d126a0b1) [`packSide`](#u-7258fc6c51) [`caseSide`](#u-da8e6d00fb) [`packFront`](#u-b59c662c74) [`caseFront`](#u-93c1a12423) [`packRear`](#u-09ba85b917) …+12<br>← [`Unbox.enter`](#u-5834f15184) [`swap`](#u-53f77fc10b) |
| <a id="u-b31eae825d"></a>L179 | 函数 | ↳ `backLine(x)` | 盒顶后片与易撕条之间的齿形切线：给横向位置 x（0 到 1），返回前后方向的位置（0 到 1），齿尖朝前。 | → [`toothAt`](#u-af2035f520) |
| <a id="u-e95af107c9"></a>L180 | 函数 | ↳ `frontLine(x)` | 易撕条与盒顶前片之间的齿形切线：给横向位置 x（0 到 1），返回前后方向的位置，齿尖朝后，与 `backLine` 相对。 | → [`toothAt`](#u-af2035f520) |
| <a id="u-ac6007b54d"></a>L181–188 | 函数 | ↳ `lid(geometry, z)` | 把一片盒顶几何体挂到盒子顶边、前后位置为 `z` 的转轴上，正面贴盒顶镭射纸，下方叠一层双面纸板，返回转轴；前后两片盒盖绕它翻开。 | → [`pivot`](#u-5260d88a1c) [`add`](#u-df5c3d5fdd)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-36908498dc"></a>L189 | 回调 | ↳ `slab(w) callback()` | （内联小回调） |  |
| <a id="u-8cbee0e21c"></a>L190 | 回调 | ↳ `slab(w) callback()` | （内联小回调） |  |
| <a id="u-6cb8de3068"></a>L192 | 回调 | ↳ `slab(w - 0.03) callback #3()` | （内联小回调） |  |
| <a id="u-c6598c788f"></a>L192 | 回调 | ↳ `slab(w - 0.03) callback #4()` | （内联小回调） |  |
| <a id="u-f9e924f9e4"></a>L198–202 | 回调 | ↳ `[-1, 1].map(fn) callback(sign)` | 建一侧的防尘翼：转轴放在左（-1）或右（1）侧壁顶端，翼片朝盒内平伸，返回转轴；两侧左右对称。 |  |
| <a id="u-eeb4c5bfe7"></a>L233–251 | 函数 | `curlStrip(box, peel, dir)` | 把易撕条从一端卷起来：`peel` 是撕开的比例，`dir` 为 -1 从右往左撕、1 从左往右。按 `userData` 里存的原始顶点重算每个点，撕开的部分绕圆弧翘起再拖成尾巴并带轻微波纹，直接改写几何体顶点和法线。由 `Unbox.placeBox` 在比例变化时调用。 | ← [`Unbox.placeBox`](#u-288ec74974) |
| <a id="u-3ac139173c"></a>L253 | 注释 | `---------- 拆盒 ----------` |  |  |
| <a id="u-906f7f371d"></a>L256 | const | `FLASH` | 翻到正面时背景光闪光的时长（毫秒），按品质从低到高。 |  |
| <a id="u-a1875213f4"></a>L258–663 | 类 | `class Unbox extends Stage` | 拆盒舞台类 Unbox（继承 Stage）：管理 3D 纸盒进入、密封拖动撕条、自动撕开与展示通行证各阶段（内部模式字符串依次为 enter、sealed、auto 及展示态）的动画状态与指针交互，撕够进度触发 on.open 回调、持续报告撕条位置并在 WebGL 丢失时回调 on.lost，由开盒主控脚本驱动。 | ← [`createUnbox`](#u-6931ded579) |
| <a id="u-0911cbf4b9"></a>L260–274 | 方法 | ↳ `Unbox.constructor(stage, kind, color, on)` | 调基类建舞台，记下盒子种类 `kind`（`pack` 单盒 / `case` 整盒）、光色 `color` 和回调 `on`，把撕开、开盖、出卡、发光、转角等动画状态清零；模式从 `enter` 开始，默认从右往左撕。 |  |
| <a id="u-0fe6bd4f3c"></a>L277–288 | 方法 | ↳ `Unbox.hang(art)` | Unbox 的方法 hang：把一张新的通行证模型挂入当前 3D 场景——优先复用预热好的模型实例（否则调用 makePass 现建），按隐藏标记或品质颜色生成背景光晕 halo 加入场景并重置光泽进度。 | → [`makePass`](#u-91ba5afe53) [`makeGlow`](#u-a69ea4f2b6) |
| <a id="u-ac5406bfee"></a>L291–294 | 方法 | ↳ `Unbox.blaze()` | 翻到正面时让背景光亮起并开始闪光。 |  |
| <a id="u-d5eb22011f"></a>L297–301 | 方法 | ↳ `Unbox.rest()` | Unbox 的方法 rest：当入场/自动播放动画结束后若当前处于 auto 模式则切换到展示态模式字符串 pass 并请求继续渲染帧，让卡面光效保持持续流动。 |  |
| <a id="u-f992f50245"></a>L304–309 | 方法 | ↳ `Unbox.warm(art)` | 趁玩家还没撕开，先搭好第一张通行证和一组最复杂的背景光，编译好着色器，出卡时不会卡一下。 | → [`makePass`](#u-91ba5afe53) [`makeGlow`](#u-a69ea4f2b6) |
| <a id="u-beb9f4b875"></a>L312–316 | 方法 | ↳ `Unbox.clearOld()` | 释放上一张通行证和它的背景光。 | → [`release`](#u-c03a639564) |
| <a id="u-5834f15184"></a>L321–335 | 方法 | ↳ `async Unbox.enter(pool)` | 放入纸盒（盒号随机取 1 到 8）并给三处光上色，播放从下方旋转升起、先给正面再俯身露出盒顶的入场动画；播完把模式改为 `sealed` 等玩家撕，中途被跳过则不改。 | → [`makeBox`](#u-a67b7a8adc) [`settle`](#u-917611799e) [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-ddd755a631"></a>L327–330 | 回调 | 　↳ `this.animate(1500) callback(t)` | 入场动画的一帧：前半段盒子从下方升到位，后半段逐渐俯身，把盒顶转到眼前。 |  |
| <a id="u-0c8b087ab2"></a>L338–362 | 方法 | ↳ `async Unbox.unseal()` | 拆封：转回正面，把剩下的易撕条撕完，再播放条子飞走、盒盖和防尘翼弹开、盒内光亮起，沿途配音效。模式改为 `auto` 不再响应手势；撕完时若已被跳过就停止。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-6aed71d6c9"></a>L344–347 | 回调 | 　↳ `this.animate(120 + 420 * (1 - from)) callback(t)` | 自动撕完剩余部分的一帧：从松手时的比例推进到 1，并按进度播放撕纸声；剩得越多播得越久。 |  |
| <a id="u-89949bd166"></a>L353–361 | 回调 | 　↳ `this.animate(860) callback(t)` | 开盖动画的一帧：易撕条先飞走，稍后响一次弹开声，盒盖打开、光逐渐变亮。 |  |
| <a id="u-f6764587ec"></a>L365–373 | 方法 | ↳ `async Unbox.suspense(rank)` | 出卡前的悬念：按品质等级 `rank`（0 到 4）让盒子抖动并加强光，2 级 460 毫秒、3 级 820 毫秒、4 级 1200 毫秒，0 和 1 级不播；不在 `auto` 模式时也直接返回，结束后抖动归零。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-0b1a67e2c9"></a>L368–371 | 回调 | 　↳ `this.animate(ms) callback(t)` | 悬念动画的一帧：抖动逐渐加强、临近结束时收住，光强从 1 升到 1.55。 |  |
| <a id="u-9308463012"></a>L376–402 | 方法 | ↳ `async Unbox.present(art, onReveal)` | 出卡：用 `hang` 挂上通行证，让它背面朝外从盒里升出，盒子退场并释放，再凑近翻到正面，翻面途中调一次 `onReveal`，最后 `rest()`。`art` 是 `passArt` 备好的贴图；每段之前都检查模式，被跳过就停止。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) [`release`](#u-c03a639564) [`spring`](#u-d709a45620) |
| <a id="u-18ca44a448"></a>L382–386 | 回调 | 　↳ `this.animate(1050) callback(t)` | 升出动画的一帧：盒子从俯身转回直立，通行证抽出、盒子下沉，后半段光渐暗。 |  |
| <a id="u-a21dddbb8d"></a>L391–400 | 回调 | 　↳ `this.animate(700) callback(t)` | 翻面动画的一帧：通行证凑近并带回弹地从背面转到正面，进度过 0.42 时亮起背景光、播放翻面声并调用一次 `onReveal`。 |  |
| <a id="u-fecda3f77a"></a>L405–407 | 方法 | ↳ `Unbox.prepare(card)` | 提前备好一张卡的贴图，交给 `present` 或 `deal`；卡背不印名字和编号，翻开前看不出是谁。 | → [`passArt`](#u-00a3c603af) |
| <a id="u-763ca932a6"></a>L413–444 | 方法 | ↳ `async Unbox.deal(art, { speed, charge }, onReveal)` | 连抽的下一张：上一张往下收走，新的背面朝外落下来，抖 `charge` 毫秒再翻开。`speed` 是时长倍率，翻面途中调一次 `onReveal`，最后 `rest()`。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) [`spring`](#u-d709a45620) |
| <a id="u-104d80d60d"></a>L422–424 | 回调 | 　↳ `this.animate(320 * speed) callback(t)` | 落下动画的一帧，新旧两张的位置都由 `drop` 决定。 |  |
| <a id="u-80599d96eb"></a>L427–429 | 回调 | 　↳ `this.animate(charge) callback(t)` | 翻开前的抖动，越来越强，最后一小段停住。 |  |
| <a id="u-1c3b4310e7"></a>L434–442 | 回调 | 　↳ `this.animate(460 * speed) callback(t)` | 翻面动画的一帧：带回弹地转到正面，进度过 0.24 时亮起背景光、播放翻面声并调用一次 `onReveal`。 |  |
| <a id="u-175635a6a8"></a>L447–452 | 方法 | ↳ `Unbox.hasten()` | 把正在播的这一段动画剩下的时间缩到约三分之一。 |  |
| <a id="u-796bdcb7cb"></a>L455–469 | 方法 | ↳ `Unbox.show(art)` | Unbox 的方法 show：跳过动画时立即把舞台切到通行证展示状态——停止当前补间动画、释放并移除 3D 盒子（若还没挂卡则用 art 调 hang 挂载），点亮背景光并用 360 毫秒把镜头位置平滑推近到位。 | → [`release`](#u-c03a639564) [`ease`](#u-74ce89c60e) |
| <a id="u-91668926c3"></a>L466–468 | 回调 | 　↳ `this.animate(360) callback(t)` | 跳过后凑近通行证的一帧：从当前的靠近程度缓动到 1。 |  |
| <a id="u-d833c0c1bf"></a>L474–486 | 方法 | ↳ `Unbox.seam()` | 把易撕条左右两端投影成舞台里的像素坐标，返回 `{ left, right, reach }`，其中 `left`、`right` 各为 `{ x, y }`，`reach` 是上下可触发的距离（至少 46 像素）。`near` 用它判定手势，`draw` 等待时把它交给 `on.seam` 摆提示。 | → [`at`](#u-afd01b9096) |
| <a id="u-afd01b9096"></a>L480–483 | 函数 | 　↳ `at(x, depth)` | 把盒顶上一点（横向 -1 到 1、前后位置 `depth`）经盒子变换和镜头投影，换成舞台内的像素坐标 `{ x, y }`。 | ← [`Unbox.seam`](#u-d833c0c1bf) |
| <a id="u-fa62b93a31"></a>L489–499 | 方法 | ↳ `Unbox.near(event)` | 判断指针是否落在易撕条附近，左右可越界 60 像素，上下按 `seam` 的 `reach` 放宽；命中返回撕条的像素宽度 `{ width }`，否则或不在 `sealed` 模式时返回 `null`。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-86e962d2b6"></a>L501–509 | 方法 | ↳ `Unbox.down(event)` | 按下时决定手势：落在易撕条附近是撕（`tear`），其余是转动（`rotate`），记下起点并捕获指针，顺便解锁音效。补间播放中、入场和自动阶段、已有指针、非主指针或非左键都不响应。 |  |
| <a id="u-0de3ac3e9a"></a>L511–539 | 方法 | ↳ `Unbox.move(event)` | 处理拖动，移动超过 5 像素才算。撕：按横向距离增加撕开比例，只增不减，未撕开时由划动方向决定从哪头撕，到 0.97 就调 `on.open`；转动：改目标转角和俯仰，未拆封时左右限制在 0.7 弧度。没按下时只切换鼠标光标。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-9d13271518"></a>L541–559 | 方法 | ↳ `Unbox.up(event)` | 松手时结算：撕到 0.42 以上就调 `on.open` 自动拆完，不够则盒子转回正面、已撕部分保留；未拆封时的转动也回正；看通行证时吸附到最近一面，单抽轻点则翻面，连抽的轻点由 `reveal.js` 处理。 |  |
| <a id="u-23a33539a7"></a>L561–565 | 方法 | ↳ `Unbox.flip()` | 把目标角度转到另一面并播放翻面声。 |  |
| <a id="u-79cff5ef38"></a>L569–597 | 方法 | ↳ `Unbox.draw(now, damping)` | 每帧让转角和俯仰趋近目标，等待撕条时让拉舌隔一会儿翘一下，摆好盒子和通行证、按阶段算镜头距离并回报撕条位置，更新卡面和背景光的时间。返回是否继续画：等待中、转动未停，或亮出的是稀有以上（有流动的光）。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) [`clamp`](#u-a9075cb7f2) |
| <a id="u-288ec74974"></a>L599–625 | 方法 | ↳ `Unbox.placeBox(now)` | 按当前动画状态摆放盒子：整体位置、转角和抖动，易撕条的卷起与飞走，前后盒盖和防尘翼的开合，以及漏光、盒内光、光柱的强度；强度接近 0 的光会隐藏。 | → [`curlStrip`](#u-eeb4c5bfe7) [`spring`](#u-d709a45620) [`part`](#u-adb19af6d4) |
| <a id="u-4c354fad86"></a>L628–653 | 方法 | ↳ `Unbox.placePass(now)` | 按当前动画状态摆放通行证：还有盒子时先跟着盒子走，抽出的后半程逐渐摆正，随 `close` 放大凑近，最后叠加翻面角度 `turn`；挂带在抽出时跟着升起并轻微摆动。连抽时新的一张按 `drop` 从上方落下，上一张缩小往下退场、光一起暗下去。 | → [`settle`](#u-917611799e) [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-d9b80e9752"></a>L655–662 | 方法 | ↳ `Unbox.dispose()` | 释放整个舞台：先释放上一张、背景光和 `warm` 提前搭好的东西，再走 `Stage.dispose`。重复调用无效果。 | → [`release`](#u-c03a639564) |
| <a id="u-6931ded579"></a>L666–671 | 函数 | `async createUnbox(stage, kind, color, on, card)` | 导出：建拆盒舞台并返回 `Unbox`。给了 `card`（单盒）时先用 `passArt` 备好两面贴图存进 `viewer.art`；`stage` 需已在页面上，不支持 WebGL2 时抛错。由 `reveal.js` 的 `playBox` 调用。 | → [`passArt`](#u-00a3c603af) [`Unbox`](#u-a1875213f4) |
| <a id="u-be11188aed"></a>L673 | 注释 | `---------- 抽卡页的待机盒子 ----------` |  |  |
| <a id="u-3760712364"></a>L675 | const | `IDLE_FRAME` | 待机盒子的最短帧间隔（毫秒），约合每秒 30 帧；`Showcase.render` 用它限帧省电。 |  |
| <a id="u-da345c018d"></a>L677–773 | 类 | `class Showcase extends Stage` | 抽卡页的待机盒子，继承 `Stage`：单盒慢慢左右摆，可拖着转，换期时转一圈换新盒，可暂停。由 `createShowcase` 创建，`draw-stage.js` 使用。 | ← [`createShowcase`](#u-2e550484b0) |
| <a id="u-56f6a8e4cd"></a>L678–686 | 方法 | ↳ `Showcase.constructor(stage, lost)` | 调基类建舞台，并把转角、换期旋转、俯仰、升起和限帧时间等状态清零；盒子要等 `setPool` 才放进来。 |  |
| <a id="u-c3affe6041"></a>L689–716 | 方法 | ↳ `async Showcase.setPool(pool)` | 换成 `pool` 这一期的单盒：首次显示时盒子从下方旋转升起，之后转一圈并在途中换上新盒，暂停时直接换。用 `ticket` 标记最近一次调用，过期的调用不会再换盒；动画被打断也会补换。 | → [`swap`](#u-53f77fc10b) [`settle`](#u-917611799e) [`ease`](#u-74ce89c60e) |
| <a id="u-53f77fc10b"></a>L691–696 | 函数 | 　↳ `swap()` | 释放旧盒子并放入这一期的新盒子（盒号固定为 1）；调用已过期或舞台已销毁时不做。 | → [`release`](#u-c03a639564) [`makeBox`](#u-a67b7a8adc)<br>← [`Showcase.setPool`](#u-c3affe6041) |
| <a id="u-f584a0faad"></a>L699–702 | 回调 | 　↳ `this.animate(this.paused ? 0 : 620) callback(t)` | 首次显示的一帧：盒子从下方升起并转到位；暂停时时长为 0。 |  |
| <a id="u-f7d3c42e58"></a>L706–712 | 回调 | 　↳ `this.animate(560) callback(t)` | 换期动画的一帧：盒子转满一圈，进度过 0.42 时换上新盒，只换一次。 |  |
| <a id="u-797da2cb9b"></a>L718–730 | 方法 | ↳ `Showcase.pause(value)` | 暂停或恢复待机盒子：暂停时取消动画帧、中止补间并复位换期旋转和升起，恢复时重新请求绘制；状态没变则不处理。`draw-stage.js` 在离开或回到抽卡页时调用。 |  |
| <a id="u-dba68d8c9a"></a>L732–736 | 方法 | ↳ `Showcase.down(event)` | 按下时记录起点、当时的转角和是否触屏，并捕获指针；已有指针、非主指针或非左键不响应。 |  |
| <a id="u-6eea454dbd"></a>L738–744 | 方法 | ↳ `Showcase.move(event)` | 拖动时按横向距离转动盒子；鼠标还能上下拖改俯仰，触屏不改。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-b8ea374845"></a>L746–751 | 方法 | ↳ `Showcase.up(event)` | 松手时让俯仰回零，并把目标转角设为离当前最近的正面或背面，由 `draw` 平滑转过去。 |  |
| <a id="u-1ecdf7a4d4"></a>L754–762 | 方法 | ↳ `Showcase.render(now)` | 覆盖基类的绘制入口：没有补间也没在拖动时限制在约 30 帧，间隔不够就跳过这一帧，否则交给 `Stage.render`。 |  |
| <a id="u-d14a0370d2"></a>L764–772 | 方法 | ↳ `Showcase.draw(now, damping)` | 每帧给盒子叠加缓慢的左右摆动、点头和上下浮动，再加上拖动转角、换期旋转和升起偏移，并调好镜头距离；还没有盒子时返回假停止绘制，否则一直返回真。 |  |
| <a id="u-2e550484b0"></a>L776 | 函数 | `createShowcase(stage, lost)` | 创建抽卡页的待机盒子并返回 `Showcase` 实例，`draw-stage.js` 用它的 `setPool`、`pause`、`dispose`；画面丢失时调 `lost()`，不支持 WebGL2 时抛错。 | → [`Showcase`](#u-da345c018d) |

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
| <a id="u-63f95a6d4d"></a>L29–155 | 函数 | `createUpdater({ esc, showToast, openModal, closeModal, canPrompt })` | 创建更新控制器：控制登录页和「我的」页的下载入口，检查安装包和页面是否有新版并弹提示，处理 APP 回传的安装结果。返回 `check` 和 `open`。没有版本接口的 1.0.0 外壳按版本 1 处理。 | → [`check`](#u-9b092b0115)<br>← [`boot`](#u-0925bce023) |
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

