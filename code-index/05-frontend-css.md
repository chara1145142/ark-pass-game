# 前端样式

`public/_v024/minigames/pass/` 下的样式表。每个样式表按源码中的注释划分为若干「段」并附说明，段内逐条列出全部规则与 @规则。按 class 名反查请用 [CSS 类索引](14-css-classes.md)。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/card-viewer.css`](#f-1199764fdd) | 123 | 98 | 通行证 3D 检视器样式表（card-viewer.css）：以 .cv 前缀定义全屏深色品质色展台、圆形顶部按钮、触控舞台与背景大字、工具栏胶囊、下方信息面板与磨损刻度、分享弹… |
| [`public/_v024/minigames/pass/draw.css`](#f-900fc6774e) | 172 | 119 | 抽卡页的样式，由 `index.html` 在 `ui.css` 之后、`reveal.css` 之前加载：卡池按钮、待机盒子与说明、本池卡面、次要入口、抽卡按钮、结果面板和抽卡… |
| [`public/_v024/minigames/pass/farm.css`](#f-64792203d4) | 301 | 258 | 农庄页样式表，由 `index.html` 引入：场景配色（亮暗两套）、三列菜畦、牧场/鱼塘/客栈卡片、仓房与好友、今日庄务，以及手机端布局和动画。 |
| [`public/_v024/minigames/pass/farm/css/base.css`](#f-54cda42fda) | 611 | 182 | 农庄基础与主题样式文件（farm/css/base.css）：定义墨绿+金色的农庄色彩与字体 CSS 变量、顶栏与左侧固定导航栏、主工作区内滚布局、页面标题印章头、通用面板、按钮… |
| [`public/_v024/minigames/pass/farm/css/farm-compact.css`](#f-8787db2a5a) | 48 | 30 | 农庄手机紧凑适配样式（farm/css/farm-compact.css）：针对宽度不超过 820px 的手机屏幕把种子行囊改为横向吸附滑动的紧凑卡片、田块网格改为两列并收紧间距… |
| [`public/_v024/minigames/pass/farm/css/farm.css`](#f-95ce087537) | 221 | 64 | 农场页样式表（farm/css/farm.css）：定义农场页左右网格布局、三列田块网格与各状态（空地/生长/出问题/可收获）田块卡片的视觉样式，以及种子卡片、扩建与升级面板的排… |
| [`public/_v024/minigames/pass/farm/css/friends.css`](#f-9344542fe9) | 269 | 96 | 好友社交与收件箱样式表（farm/css/friends.css）：定义好友页顶部三栏摘要面板、好友与申请行（头像/按钮排布）、拜访好友农庄视图网格和右侧收件箱抽屉消息条目的样式。 |
| [`public/_v024/minigames/pass/farm/css/inn.css`](#f-8123613e2f) | 307 | 115 | 客栈页样式表（farm/css/inn.css）：定义客栈双栏布局、三栏出餐舞台与背景场景、顾客座位卡（立绘、口味气泡、老饕标签与耐心条）、今日菜单列表、批次营业进度面板和升级卡… |
| [`public/_v024/minigames/pass/farm/css/overlays.css`](#f-0c27bd146c) | 138 | 63 | 弹窗覆盖层样式表（farm/css/overlays.css）：定义仓库抽屉弹窗的汇总统计条与分类标签、物品行与品质标签、原料加工面板以及游商收购面板的样式规则。 |
| [`public/_v024/minigames/pass/farm/css/overview.css`](#f-69fe19e06c) | 328 | 106 | 总览页样式表（farm/css/overview.css）：定义总览页左右主视觉网格、四时农庄图卡片与地图图钉、天时气候加成卡、右侧今日庄务任务列表（含难度徽章与领赏按钮）及底部… |
| [`public/_v024/minigames/pass/farm/css/pond.css`](#f-5a470d4c2c) | 182 | 64 | 鱼塘页样式表（farm/css/pond.css）：定义鱼塘页三列水塘卡片、水波视觉区、鱼类图标与产量倒计时、水质进度条、撒食/增氧/起网按钮以及右侧鱼苗行和塘口升级面板样式。 |
| [`public/_v024/minigames/pass/farm/css/process.css`](#f-907c28e674) | 74 | 53 | 加工台独立页样式表（farm/css/process.css）：定义加工台双栏网格、顶部规则说明条、正在批量生产卡片与进度流、排队工单列表及高级优先/普通标签胶囊、右侧原料排产卡… |
| [`public/_v024/minigames/pass/farm/css/ranch.css`](#f-61f80bc776) | 286 | 128 | 牧场与合并养殖样式表（farm/css/ranch.css）：定义旧牧场畜栏卡片网格与幼崽商店列表样式，以及合并养殖页（lv- 前缀）陆养与水产混合卡片网格、品种选择行和紧凑高度… |
| [`public/_v024/minigames/pass/farm/css/responsive.css`](#f-ea88775ab2) | 235 | 188 | 农庄响应式断点样式表（farm/css/responsive.css）：包含 1260/1100/960/720/420px 等多档媒体查询——在平板与手机上把左侧栏移到底部横向… |
| [`public/_v024/minigames/pass/farm/css/ui-refresh.css`](#f-b549fb529d) | 419 | 114 | 界面收口重构覆盖样式表（farm/css/ui-refresh.css）：最后加载的最高优先级覆盖层，统一实现任务/菜单面板头尾固定与清单独立内滚、恢复细金滚动条与滑动提示胶囊、… |
| [`public/_v024/minigames/pass/farm/styles.css`](#f-43be2680e5) | 12 | 13 | 独立农庄页样式总入口（farm/styles.css）：仅由 12 条带 ?v=20261229-55 版本参数的 @import 组成，按顺序引入基础、各子页面、响应式、紧凑布… |
| [`public/_v024/minigames/pass/market.css`](#f-dfdbc2d1e1) | 475 | 274 | 模拟股市页面的样式，由 `index.html` 在 `style.css` 之后加载，桌面、中屏和手机三种布局都在这里。类名以 `mk-` 开头，沿用 `style.css` … |
| [`public/_v024/minigames/pass/reveal.css`](#f-b22b48b1ea) | 180 | 128 | 开盒动画的样式，由 `index.html` 在 `draw.css` 之后加载：全屏外壳、连抽进度、3D 画布的光晕与撕条提示、摊开全部结果的卡墙、放大亮相和关键帧，并为横屏手… |
| [`public/_v024/minigames/pass/showcase.css`](#f-3ebf5c792a) | 61 | 42 | 公开展示页样式表（showcase.css）：为独立公开分享页面定义深色背景与金色主题变量、最大宽 980px 居中容器与品牌页眉页脚、左右双列展示卡片网格（卡面大图区与右侧信息… |
| [`public/_v024/minigames/pass/style.css`](#f-a56c69a095) | 1,081 | 399 | 主界面基础样式表（style.css）：游戏主应用最先加载的核心样式——定义深色与浅色主题变量和镭射渐变 --foil、表单按钮/卡片格子/图鉴网格/弹窗提示的基础样式，以及整屏… |
| [`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276) | 474 | 333 | 界面层样式，在 `style.css` 和 `market.css` 之后加载并覆盖它们。包含四个本地字体、品牌图标与铜钱、登录页、导航栏与滑块、页面切换过渡、盒面风格的首页轮播… |

## 逐文件索引

### `public/_v024/minigames/pass/card-viewer.css` <a id="f-1199764fdd"></a>

> 通行证 3D 检视器样式表（card-viewer.css）：以 .cv 前缀定义全屏深色品质色展台、圆形顶部按钮、触控舞台与背景大字、工具栏胶囊、下方信息面板与磨损刻度、分享弹层和无 WebGL 时的平面翻面卡片，并包含横屏手机、矮屏与减少动态效果适配。

- 类型 css · 123 行 · 9,308 字节 · blob `90fd6a4e20` · 解析：postcss · 索引单元 98
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)

#### <a id="u-eddc4a69e4"></a>L1–67 · 通行证检视：深色展台，底色带一点品质色（--tier），信息收在下面的面板里。

检视器样式表首段布局与主面板规则：定义全屏深色舞台 .cv 网格布局、顶部圆形按钮、检视舞台与背景大字、自动淡出的操作提示、底部胶囊工具栏和信息面板内部各元素（星级徽标、卡名、磨损刻度与三格资料）的外观。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-946ca56256"></a>L2–15 | `.cv` |  | 12 |
| <a id="u-48af809286"></a>L16 | `.cv:focus` |  | 1 |
| <a id="u-08065669ba"></a>L17 | `.cv button` |  | 11 |
| <a id="u-6235b76463"></a>L18 | `.cv button[hidden]` |  | 1 |
| <a id="u-4d2da125ed"></a>L19 | `.cv button:focus-visible` |  | 2 |
| <a id="u-f660a0f78c"></a>L20 | `.cv button:disabled` |  | 2 |
| <a id="u-4f290b396d"></a>L21 | `.cv svg` |  | 8 |
| <a id="u-893f50339e"></a>L22 | `.cv-head` |  | 6 |
| <a id="u-73d166244e"></a>L23 | `.cv-head button` |  | 5 |
| <a id="u-3eb7319eb8"></a>L24 | `.cv-head button:hover` |  | 1 |
| <a id="u-f632710b36"></a>L25 | `.cv-head svg` |  | 2 |
| <a id="u-6b033b181b"></a>L26 | `.cv-stage` |  | 8 |
| <a id="u-652e1c53c6"></a>L27 | `.cv-stage:active` |  | 1 |
| <a id="u-5ca4beae82"></a>L28 | `.cv-stage > canvas` |  | 4 |
| <a id="u-4372a6ef2c"></a>L29 | `.cv-word` |  | 10 |
| <a id="u-442ad29750"></a>L30 | `.cv-poster` |  | 10 |
| <a id="u-d3386a6cc8"></a>L31 | `.cv-hint` |  | 8 |
| <a id="u-df7c688477"></a>L32 | `.cv-tools` |  | 8 |
| <a id="u-2f5cc8aae4"></a>L33 | `.cv-tools button` |  | 2 |
| <a id="u-829d6acf95"></a>L34 | `.cv-tools svg` |  | 2 |
| <a id="u-e2e24ee6aa"></a>L35 | `.cv-tools button:hover` |  | 1 |
| <a id="u-e0b5c5f2b5"></a>L36–37 | `.cv-tools [aria-pressed="true"], .cv-tools [aria-pressed="true"]:hover` |  | 2 |
| <a id="u-108344a276"></a>L39 | `.cv-info` |  | 4 |
| <a id="u-10f88782f6"></a>L40–43 | `.cv-info p, .cv-info h1, .cv-info dl, .cv-info dd` |  | 1 |
| <a id="u-2b8ec98541"></a>L44 | `.cv-title` |  | 4 |
| <a id="u-f5c6171c86"></a>L45 | `.cv-title > div` |  | 1 |
| <a id="u-80253e9f23"></a>L46 | `.cv-tier` |  | 6 |
| <a id="u-734625aaf9"></a>L47 | `.cv-tier b` |  | 4 |
| <a id="u-d318ef6108"></a>L48 | `.cv-info h1` |  | 3 |
| <a id="u-47779ca41a"></a>L49 | `.cv-serial` |  | 2 |
| <a id="u-c6d5bfec4b"></a>L50 | `.cv-serial small` |  | 3 |
| <a id="u-2f7b1e4af6"></a>L51 | `.cv-serial b` |  | 2 |
| <a id="u-f6f92b0bb4"></a>L52 | `.cv-wear` |  | 1 |
| <a id="u-42eebb5412"></a>L53 | `.cv-wear > p` |  | 5 |
| <a id="u-150ea914f5"></a>L54 | `.cv-wear b` |  | 1 |
| <a id="u-c08621c7e8"></a>L55 | `.cv-wear span` |  | 2 |
| <a id="u-5ad7981da7"></a>L56 | `.cv-wear small` |  | 2 |
| <a id="u-e1cb0a6343"></a>L57 | `.cv-scale` |  | 5 |
| <a id="u-72d8b0e6ce"></a>L58 | `.cv-scale u` |  | 5 |
| <a id="u-531652f331"></a>L59 | `.cv-scale i` |  | 8 |
| <a id="u-bbf9da78fb"></a>L60 | `.cv-facts` |  | 6 |
| <a id="u-359809d7a7"></a>L61 | `.cv-facts div` |  | 3 |
| <a id="u-44732f783f"></a>L62 | `.cv-facts div + div` |  | 1 |
| <a id="u-6c0820929c"></a>L63 | `.cv-facts dt` |  | 2 |
| <a id="u-fa59a35a99"></a>L64 | `.cv-facts dd` |  | 4 |
| <a id="u-16da6a2b47"></a>L65 | `.cv-note` |  | 4 |
| <a id="u-409b946737"></a>L66 | `.cv-toast` |  | 11 |
| <a id="u-b82160be02"></a>L67 | `.cv-toast:empty` |  | 1 |

#### <a id="u-c778246f9f"></a>L69–92 · 分享面板

分享面板 `.cv-share`（预览图按可用空间缩放，主按钮占一整行）和没有 WebGL 时能翻面的平面通行证 `.cv-flat`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-fd979e52de"></a>L70 | `.cv-share` |  | 8 |
| <a id="u-81f2bbab4f"></a>L71 | `.cv-share section` |  | 7 |
| <a id="u-06034a1620"></a>L72 | `.cv-share-view` |  | 6 |
| <a id="u-4b80728b1b"></a>L73 | `.cv-share-view canvas` |  | 4 |
| <a id="u-e47dcfb926"></a>L74 | `.cv-share-acts` |  | 4 |
| <a id="u-83feb75f49"></a>L75 | `.cv-share-acts button` |  | 5 |
| <a id="u-d40a8aed59"></a>L76 | `.cv-share-acts .main` |  | 4 |
| <a id="u-2dd2ae4add"></a>L78 | `.cv-flat` |  | 8 |
| <a id="u-e00bdc1ea2"></a>L79 | `.cv-flat.back` |  | 1 |
| <a id="u-ad9f747f4f"></a>L80 | `.cv-flat > div` |  | 6 |
| <a id="u-ec71ac051b"></a>L81 | `.cv-flat > div + div` |  | 1 |
| <a id="u-79a18e0b4d"></a>L82 | `.cv-flat canvas` |  | 4 |
| <a id="u-ef36d26a5a"></a>L84–92 | `@media (min-width: 900px)` |  | 7 条子规则 |
| <a id="u-ec9dc2ae80"></a>L85 | `.cv` | `@media (min-width: 900px)` | 2 |
| <a id="u-ac4224c587"></a>L86 | `.cv-head` | `@media (min-width: 900px)` | 1 |
| <a id="u-c12ef9ed2f"></a>L87 | `.cv-hint` | `@media (min-width: 900px)` | 1 |
| <a id="u-4c2395c90c"></a>L88 | `.cv-tools` | `@media (min-width: 900px)` | 2 |
| <a id="u-324ef2f669"></a>L89 | `.cv-info` | `@media (min-width: 900px)` | 5 |
| <a id="u-97f4b8e86c"></a>L90 | `.cv-info h1` | `@media (min-width: 900px)` | 1 |
| <a id="u-0d1fbe1508"></a>L91 | `.cv-word` | `@media (min-width: 900px)` | 1 |

#### <a id="u-96fbe71f6c"></a>L93–123 · 横屏手机：信息放右边，少占高度

检视器响应式适配段：为横屏手机（宽小于 900 且高不超过 520）把信息面板改到右侧 300px 并隐藏提示文字，为偏矮竖屏压缩信息面板字号与间距，并在用户开启减少动态效果时关闭过渡动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1b084234cf"></a>L94–100 | `@media (max-width: 899px) and (max-height: 520px)` |  | 4 条子规则 |
| <a id="u-e11cd20f2d"></a>L95 | `.cv` | `@media (max-width: 899px) and (max-height: 520px)` | 1 |
| <a id="u-276973078c"></a>L96–97 | `.cv-hint, .cv-word` | `@media (max-width: 899px) and (max-height: 520px)` | 1 |
| <a id="u-2d86bdb6a4"></a>L98 | `.cv-tools` | `@media (max-width: 899px) and (max-height: 520px)` | 2 |
| <a id="u-d69ddd118c"></a>L99 | `.cv-info` | `@media (max-width: 899px) and (max-height: 520px)` | 4 |
| <a id="u-eac9ba1992"></a>L101–107 | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` |  | 5 条子规则 |
| <a id="u-7983e06e39"></a>L102 | `.cv-hint` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-3958d2ba4c"></a>L103 | `.cv-info` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-b99db9d06a"></a>L104 | `.cv-info h1` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-f5b39975ea"></a>L105 | `.cv-wear` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-469e6908ad"></a>L106 | `.cv-facts` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 2 |
| <a id="u-ff056eae2d"></a>L108–113 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-282de2196d"></a>L109–112 | `.cv, .cv-share, .cv-share-view canvas, .cv-flat` | `@media (prefers-reduced-motion: reduce)` | 2 |
| <a id="u-eaa5d468ff"></a>L114 | `@keyframes cv-in` |  | 1 条子规则 |
| <a id="u-664a47d4c9"></a>L114 | `from` | `@keyframes cv-in` | 1 |
| <a id="u-4a306c869f"></a>L115 | `@keyframes cv-pop` |  | 1 条子规则 |
| <a id="u-ebe78e693f"></a>L115 | `from` | `@keyframes cv-pop` | 2 |
| <a id="u-84c8012d81"></a>L116 | `@keyframes cv-hint` |  | 3 条子规则 |
| <a id="u-e4e83b2f1b"></a>L116 | `0%` | `@keyframes cv-hint` | 1 |
| <a id="u-7f88115a8e"></a>L116 | `12%, 78%` | `@keyframes cv-hint` | 1 |
| <a id="u-daf1415318"></a>L116 | `100%` | `@keyframes cv-hint` | 1 |
| <a id="u-1180d8d9e8"></a>L117 | `.cv-tier .cv-stage-pill` |  | 6 |
| <a id="u-156335f461"></a>L118 | `.cv-tier .cv-stage-pill.s1` |  | 3 |
| <a id="u-d6f2bd2f0a"></a>L119 | `.cv-tier .cv-stage-pill.s2` |  | 2 |
| <a id="u-817785d262"></a>L120 | `.cv-tier .cv-stage-pill.s3` |  | 2 |
| <a id="u-dd42cbd959"></a>L121 | `.cv-tier .cv-stage-pill.s4` |  | 2 |
| <a id="u-9564bb1d45"></a>L123 | `.cv-facts dd` |  | 1 |

### `public/_v024/minigames/pass/draw.css` <a id="f-900fc6774e"></a>

> 抽卡页的样式，由 `index.html` 在 `ui.css` 之后、`reveal.css` 之前加载：卡池按钮、待机盒子与说明、本池卡面、次要入口、抽卡按钮、结果面板和抽卡确认框，以及平板、手机、矮屏和横屏的布局。类名大多以 `draw-` 开头。

- 类型 css · 172 行 · 10,188 字节 · blob `6d39098b8a` · 解析：postcss · 索引单元 119
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)

#### <a id="u-d821b4539f"></a>L1 · 抽卡页：卡池色块、待机盒子、本池卡面、抽卡按钮，以及确认框和抽卡结果。

文件头注释，说明本文件的范围：抽卡页的卡池色块、待机盒子、本池卡面、抽卡按钮，以及确认框和抽卡结果。

#### <a id="u-03ed53c1ed"></a>L3–16 · 抽卡页固定一屏，只有结果面板可以滚动。

抽卡视图的整体布局：`.content` 在 `body.view-draw` 下不滚动；`.draw-view` 是占满高度、最宽 1320px 的四行网格，依次是卡池、主区（占剩余高度）、次要入口、抽卡按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d0b5769f77"></a>L4 | `body.game-open.view-draw .content` |  | 2 |
| <a id="u-30aa6574df"></a>L5–15 | `.draw-view` |  | 9 |
| <a id="u-4207804969"></a>L16 | `.draw-view > *` |  | 1 |

#### <a id="u-36c86a279d"></a>L18–39 · 卡池

卡池按钮条 `.draw-pools`（可横向滚动、隐藏滚动条）和按钮 `.draw-pool`：用 `--coat` 调出镭射纸底色，混盒池 `.mix` 是多色渐变，选中项（`aria-selected="true"`）加强调色描边。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e30b7b9a5c"></a>L19 | `.draw-pools` |  | 5 |
| <a id="u-76dbdc1312"></a>L20 | `.draw-pools::-webkit-scrollbar` |  | 1 |
| <a id="u-edb626034b"></a>L21–36 | `.draw-pool` |  | 12 |
| <a id="u-7a81884c8e"></a>L37 | `.draw-pool.mix` |  | 1 |
| <a id="u-a94220cb60"></a>L38 | `.draw-pool:hover` |  | 1 |
| <a id="u-bf850f8dd5"></a>L39 | `.draw-pool[aria-selected="true"]` |  | 1 |

#### <a id="u-f42619ed7d"></a>L41–61 · 盒子与说明

主区 `.draw-main` 的三栏布局（说明、盒子、本池卡面），卡池标题与轮换倒计时 `.draw-timer` 的文字样式，以及盒子容器 `.draw-box`：可拖动的光标，`::before` 用 `--coat` 画背后的光晕。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-475628c200"></a>L42–48 | `.draw-main` |  | 5 |
| <a id="u-2696cd5f08"></a>L49 | `.draw-info h1` |  | 2 |
| <a id="u-42cf6ab605"></a>L50 | `.draw-info p` |  | 4 |
| <a id="u-b553e734a7"></a>L51 | `.draw-info .draw-timer` |  | 5 |
| <a id="u-7e09d646e8"></a>L52 | `.draw-timer b` |  | 3 |
| <a id="u-b2cfada9d5"></a>L53 | `.draw-box` |  | 5 |
| <a id="u-a826214b6c"></a>L54 | `.draw-box:active` |  | 1 |
| <a id="u-f5b444d9e1"></a>L55–61 | `.draw-box::before` |  | 5 |

#### <a id="u-2bd48c8639"></a>L62–74 · 3D 就绪前的平面盒面，比例和实物一致

`.draw-box::after` 用 `--pack` 显示平面盒面，3D 就绪（`.live`）后隐藏，画布铺满容器；本段还包含本池卡面入口 `.draw-roster` 的样式：三列卡面 `.draw-faces`（按品质描边）和款数、已点亮数文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-53d6d21b93"></a>L63 | `.draw-box::after` |  | 8 |
| <a id="u-029af50de3"></a>L64 | `.draw-box.live::after` |  | 1 |
| <a id="u-8fec70d4ef"></a>L65 | `.draw-box canvas` |  | 4 |
| <a id="u-b56e1a1964"></a>L67 | `.draw-roster` |  | 11 |
| <a id="u-2b132bd0f2"></a>L68 | `.draw-faces` |  | 3 |
| <a id="u-0305bdd535"></a>L69 | `.draw-faces span` |  | 3 |
| <a id="u-95f05e2dba"></a>L70 | `.draw-faces img` |  | 4 |
| <a id="u-743dfb1533"></a>L71 | `.draw-roster-text` |  | 4 |
| <a id="u-7b7ae88ebf"></a>L72 | `.draw-roster-text b` |  | 1 |
| <a id="u-da91d0ee9e"></a>L73 | `.draw-roster-text small` |  | 2 |
| <a id="u-6c23bd07e0"></a>L74 | `.draw-roster-text small::after` |  | 1 |

#### <a id="u-6d828cf907"></a>L76–94 · 次要入口与抽卡按钮

概率、自动售卖、仓库入口 `.draw-links`，三个抽卡按钮 `.draw-cta`（中间的十连更宽，用 `.hot` 镭射底色）及其缘元标记、按下和禁用态，钱或次数不够时 `.lack` 把价格标红。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1e4ae7c72c"></a>L77 | `.draw-links` |  | 3 |
| <a id="u-c07e640d9a"></a>L78 | `.draw-links button` |  | 13 |
| <a id="u-f5e1ed01c1"></a>L79 | `.draw-links button:hover` |  | 2 |
| <a id="u-f0f78e066e"></a>L80 | `.draw-links .icon` |  | 2 |
| <a id="u-053ab50b9c"></a>L81 | `.draw-links button[aria-pressed="true"]` |  | 2 |
| <a id="u-a17a6c8d3d"></a>L82 | `.draw-cta-row` |  | 5 |
| <a id="u-887a1f8053"></a>L83 | `.draw-cta` |  | 12 |
| <a id="u-340d8129a0"></a>L84 | `.draw-cta:hover` |  | 1 |
| <a id="u-d8baf0c2f0"></a>L85 | `.draw-cta span` |  | 3 |
| <a id="u-52ddab3225"></a>L86 | `.draw-cta small` |  | 4 |
| <a id="u-029a1e4473"></a>L87 | `.draw-cta small b` |  | 1 |
| <a id="u-c584a4bc5a"></a>L88 | `.draw-cta .coin-mark` |  | 4 |
| <a id="u-7318c53f57"></a>L89 | `.draw-cta.hot` |  | 3 |
| <a id="u-1d9ac47eab"></a>L90 | `.draw-cta.hot:hover` |  | 1 |
| <a id="u-8cae3bc051"></a>L91 | `.draw-cta:active` |  | 1 |
| <a id="u-2c0b17d899"></a>L92 | `.draw-cta:disabled` |  | 3 |
| <a id="u-da61f6c0e3"></a>L93 | `.draw-cta.lack small` |  | 1 |
| <a id="u-7ea8a82f4c"></a>L94 | `.draw-cta.hot.lack small` |  | 1 |

#### <a id="u-4d28aac10f"></a>L96–99 · 抽卡结果

抽卡结果面板 `.draw-results-panel`：盖住整个抽卡视图、自身可滚动，标题栏吸顶。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-42133d3f7a"></a>L97 | `.draw-results-panel.panel` |  | 6 |
| <a id="u-a7ebd8eecb"></a>L98 | `.draw-results-panel .panel-head` |  | 7 |
| <a id="u-2e826391a0"></a>L99 | `.draw-results-panel .icon-btn` |  | 2 |

#### <a id="u-ed87430bae"></a>L101–113 · 确认框

抽卡确认框 `.draw-confirm`：全屏遮罩（`z-index: 65`）居中一张卡片，顶部有镭射色条，下面是标题、卡池/消耗/剩余三行明细，以及取消和确认两个按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7460a55516"></a>L102 | `.draw-confirm` |  | 7 |
| <a id="u-e37f646937"></a>L103 | `.draw-confirm-card` |  | 10 |
| <a id="u-565ed75c9e"></a>L104 | `.draw-confirm-card::before` |  | 5 |
| <a id="u-767fb2e85b"></a>L105 | `.draw-confirm-head` |  | 3 |
| <a id="u-5e394cc605"></a>L106 | `.draw-confirm-head h2` |  | 2 |
| <a id="u-2de43973e1"></a>L107 | `.draw-confirm-head .icon-btn` |  | 3 |
| <a id="u-50a9dee59f"></a>L108 | `.draw-confirm-list` |  | 1 |
| <a id="u-fa5b612745"></a>L109 | `.draw-confirm-list div` |  | 6 |
| <a id="u-044fbc26ea"></a>L110 | `.draw-confirm-list dt` |  | 1 |
| <a id="u-7d68525d42"></a>L111 | `.draw-confirm-list dd` |  | 3 |
| <a id="u-5dabd2205e"></a>L112 | `.draw-confirm-actions` |  | 3 |
| <a id="u-2f67fa89ca"></a>L113 | `.draw-confirm-actions .btn` |  | 2 |

#### <a id="u-6043cf70cf"></a>L115–145 · 平板与手机：说明在上、盒子居中、卡面排成一行

宽度 1000px 以内主区改为单栏三行：说明在上、盒子居中、六张小卡面和点亮数排成底部一条；760px 以内再收紧间距、按钮和字号；370px 以内只显示五张卡面。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-cd7d117715"></a>L116–129 | `@media (max-width: 1000px)` |  | 12 条子规则 |
| <a id="u-2e6a52020a"></a>L117 | `.draw-main` | `@media (max-width: 1000px)` | 4 |
| <a id="u-c14b0eabde"></a>L118 | `.draw-info` | `@media (max-width: 1000px)` | 4 |
| <a id="u-adfb0ae577"></a>L119 | `.draw-info h1` | `@media (max-width: 1000px)` | 2 |
| <a id="u-de706f4c60"></a>L120 | `.draw-info #drawLede` | `@media (max-width: 1000px)` | 6 |
| <a id="u-dc8bf240b9"></a>L121 | `.draw-info .draw-timer` | `@media (max-width: 1000px)` | 3 |
| <a id="u-b0a9ae5dc9"></a>L122 | `.draw-timer b` | `@media (max-width: 1000px)` | 1 |
| <a id="u-5cbf3e2cc6"></a>L123 | `.draw-roster` | `@media (max-width: 1000px)` | 8 |
| <a id="u-2775b5e4ae"></a>L124 | `.draw-faces` | `@media (max-width: 1000px)` | 2 |
| <a id="u-bafd42197f"></a>L125 | `.draw-faces span` | `@media (max-width: 1000px)` | 1 |
| <a id="u-723357c8de"></a>L126 | `.draw-roster-text` | `@media (max-width: 1000px)` | 3 |
| <a id="u-d68449d00d"></a>L127 | `.draw-roster-text b` | `@media (max-width: 1000px)` | 2 |
| <a id="u-84d3d35d89"></a>L128 | `.draw-roster-text small` | `@media (max-width: 1000px)` | 2 |
| <a id="u-3683c4b545"></a>L130–141 | `@media (max-width: 760px)` |  | 10 条子规则 |
| <a id="u-3db9b9070d"></a>L131 | `body.game-open.view-draw .content` | `@media (max-width: 760px)` | 1 |
| <a id="u-b7593ca798"></a>L132 | `.draw-view` | `@media (max-width: 760px)` | 1 |
| <a id="u-0e44ea7e9c"></a>L133 | `.draw-links` | `@media (max-width: 760px)` | 2 |
| <a id="u-94aa4b9971"></a>L134 | `.draw-links button` | `@media (max-width: 760px)` | 2 |
| <a id="u-508af467ec"></a>L135 | `.draw-cta-row` | `@media (max-width: 760px)` | 1 |
| <a id="u-7c16e99e38"></a>L136 | `.draw-cta` | `@media (max-width: 760px)` | 1 |
| <a id="u-2c1fde0fb3"></a>L137 | `.draw-cta span` | `@media (max-width: 760px)` | 1 |
| <a id="u-a1fc9e0d05"></a>L138 | `.draw-pool` | `@media (max-width: 760px)` | 3 |
| <a id="u-086b88c981"></a>L139 | `.draw-results-panel.panel` | `@media (max-width: 760px)` | 2 |
| <a id="u-a92e9246ca"></a>L140 | `.draw-results-panel .panel-head` | `@media (max-width: 760px)` | 3 |
| <a id="u-76d9427de3"></a>L142–145 | `@media (max-width: 370px)` |  | 2 条子规则 |
| <a id="u-71762978df"></a>L143 | `.draw-faces` | `@media (max-width: 370px)` | 1 |
| <a id="u-c7721a8236"></a>L144 | `.draw-faces span:nth-child(6)` | `@media (max-width: 370px)` | 1 |

#### <a id="u-a5b1f2cd48"></a>L146–150 · 矮屏手机：卡面缩成一行小头像，把高度让给盒子

宽度 1000px 以内且高度 700px 以内时，把 `.draw-faces` 的卡面裁成方形小头像并减小内边距，给盒子留出高度。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9bfa5f0d84"></a>L147–150 | `@media (max-width: 1000px) and (max-height: 700px)` |  | 2 条子规则 |
| <a id="u-3473b1b9b2"></a>L148 | `.draw-faces img` | `@media (max-width: 1000px) and (max-height: 700px)` | 2 |
| <a id="u-135f2598a7"></a>L149 | `.draw-roster` | `@media (max-width: 1000px) and (max-height: 700px)` | 1 |

#### <a id="u-be35b45ee5"></a>L151–172 · 高度不够时（主要是横屏手机）：左边盒子，右边说明和按钮

高度不超过 560px 时（主要是横屏手机）抽卡页改为左右两栏：左边是待机盒子，右边依次是卡池按钮、说明、本池卡面、次要入口和抽卡按钮，并缩小标题与按钮高度；420px 以内再隐藏本池卡面 `.draw-roster`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-30294eaa8f"></a>L152–169 | `@media (max-height: 560px)` |  | 14 条子规则 |
| <a id="u-109e2642b5"></a>L153 | `body.game-open.view-draw .content` | `@media (max-height: 560px)` | 1 |
| <a id="u-51c2e531d5"></a>L154 | `.draw-view` | `@media (max-height: 560px)` | 3 |
| <a id="u-e31bbfa899"></a>L155 | `.draw-pools` | `@media (max-height: 560px)` | 2 |
| <a id="u-1525909cf1"></a>L156 | `.draw-main` | `@media (max-height: 560px)` | 7 |
| <a id="u-d9828f911e"></a>L157 | `.draw-main > *` | `@media (max-height: 560px)` | 1 |
| <a id="u-d69a0beba1"></a>L158 | `.draw-box` | `@media (max-height: 560px)` | 2 |
| <a id="u-9c38d955d9"></a>L159 | `.draw-info` | `@media (max-height: 560px)` | 2 |
| <a id="u-ffa8b78646"></a>L160 | `.draw-info h1` | `@media (max-height: 560px)` | 1 |
| <a id="u-fcc5d193a8"></a>L161 | `.draw-roster` | `@media (max-height: 560px)` | 2 |
| <a id="u-2ebd0663d5"></a>L162–164 | `.draw-pools, .draw-links, .draw-cta-row` | `@media (max-height: 560px)` | 2 |
| <a id="u-f9f3c8537c"></a>L165 | `.draw-links` | `@media (max-height: 560px)` | 1 |
| <a id="u-5f9ddd895e"></a>L166 | `.draw-cta-row` | `@media (max-height: 560px)` | 1 |
| <a id="u-1b56b1eb2d"></a>L167 | `.draw-cta` | `@media (max-height: 560px)` | 2 |
| <a id="u-a6fee6493a"></a>L168 | `.draw-pool` | `@media (max-height: 560px)` | 1 |
| <a id="u-0f751c2a4b"></a>L170–172 | `@media (max-height: 420px)` |  | 1 条子规则 |
| <a id="u-e763632674"></a>L171 | `.draw-roster` | `@media (max-height: 420px)` | 1 |

### `public/_v024/minigames/pass/farm.css` <a id="f-64792203d4"></a>

> 农庄页样式表，由 `index.html` 引入：场景配色（亮暗两套）、三列菜畦、牧场/鱼塘/客栈卡片、仓房与好友、今日庄务，以及手机端布局和动画。

- 类型 css · 301 行 · 21,151 字节 · blob `707bb7fb4d` · 解析：postcss · 索引单元 258
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)
- 引用：[`public/_v024/minigames/pass/style.css`](#f-a56c69a095)

#### <a id="u-221329c658"></a>L1–38 · 农庄：田地是三列菜畦，牧场、鱼塘、客栈是卡片。场景用自己的颜色（--fs-*），面板沿用 style.css 的变量。

农庄页的亮暗两套场景配色 `--fs-*`、两栏布局，以及页签、等级状态和 `.fm-tip` 等公用小件。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e279a993e1"></a>L2–12 | `.farm-view` |  | 21 |
| <a id="u-15f45609bc"></a>L13–17 | `.theme-dark .farm-view` |  | 15 |
| <a id="u-5d9035dd6a"></a>L18 | `.farm-view.hidden` |  | 1 |
| <a id="u-1b828b4c21"></a>L19–21 | `.farm-view h2, .farm-view h3, .farm-view p` |  | 1 |
| <a id="u-36f9ec6a13"></a>L22 | `.farm-view img` |  | 2 |
| <a id="u-89ebd43855"></a>L23 | `.fm-main` |  | 1 |
| <a id="u-18eec13f61"></a>L25 | `.fm-tabs` |  | 6 |
| <a id="u-f35ea22a1d"></a>L26 | `.fm-tabs button` |  | 12 |
| <a id="u-45cb22cb27"></a>L27 | `.fm-tabs button[aria-selected="true"]` |  | 3 |
| <a id="u-4bf516a655"></a>L28 | `.fm-tabs i` |  | 7 |
| <a id="u-0a587274e1"></a>L30 | `.fm-rank` |  | 5 |
| <a id="u-1395cd3c73"></a>L31 | `.fm-rank b` |  | 1 |
| <a id="u-23866047f6"></a>L32 | `.fm-rank small` |  | 4 |
| <a id="u-3f14dbde88"></a>L33 | `.fm-rank .fm-bar` |  | 1 |
| <a id="u-9c28fa3d59"></a>L34 | `.fm-bar` |  | 5 |
| <a id="u-9c31a888c4"></a>L35 | `.fm-bar::before` |  | 7 |
| <a id="u-c784e4d7d6"></a>L36 | `.fm-rank .fm-bar::before` |  | 1 |
| <a id="u-6c7d74e8a5"></a>L37 | `.fm-stage` |  | 1 |
| <a id="u-fc5be1054d"></a>L38 | `.fm-tip` |  | 4 |

#### <a id="u-4916f180b8"></a>L40–57 · 田地

田地外框 `.fm-land`（天空到草地的渐变）、远景 `.fm-scene` 里各图形的颜色，以及三列菜畦网格 `.fm-field`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e63dd31534"></a>L41 | `.fm-land` |  | 4 |
| <a id="u-c2dc386671"></a>L42 | `.fm-scene` |  | 4 |
| <a id="u-5158c00682"></a>L43 | `.fs-sun` |  | 1 |
| <a id="u-8686299cba"></a>L44 | `.fs-cloud` |  | 2 |
| <a id="u-6a43a7ea9c"></a>L45 | `.theme-dark .fs-cloud` |  | 1 |
| <a id="u-dabdd878dd"></a>L46 | `.fs-far` |  | 1 |
| <a id="u-47215d26f2"></a>L47 | `.fs-near` |  | 1 |
| <a id="u-1445400c8c"></a>L48 | `.fs-tree` |  | 1 |
| <a id="u-aecae1fff4"></a>L49 | `.fs-glow` |  | 2 |
| <a id="u-4f78126c4d"></a>L50 | `.fs-trunk` |  | 1 |
| <a id="u-eccad227c5"></a>L51 | `.fs-wall` |  | 1 |
| <a id="u-fcdc760bf7"></a>L52 | `.fs-roof` |  | 1 |
| <a id="u-626003c698"></a>L53 | `.fs-door` |  | 1 |
| <a id="u-4051a7fd3c"></a>L54 | `.fs-window` |  | 1 |
| <a id="u-efd1053d63"></a>L55 | `.theme-dark .fs-wall` |  | 1 |
| <a id="u-d91f71bc98"></a>L56 | `.fs-fence path` |  | 1 |
| <a id="u-13edd23906"></a>L57 | `.fm-field` |  | 7 |

#### <a id="u-9c705d88e8"></a>L58–120 · 菜畦：整格都能点，状态标签不会压到别的格子

菜畦 `.fm-plot` 的样式：整格可点，按成熟、出问题、选中、发送中、待开垦改变外观；秧苗、成熟作物、角标、倒计时、来访人数和飘字；还有下方的批量按钮、选中田块条和种子栏 `.fm-seeds`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7c4390c4ab"></a>L59–75 | `.fm-plot` |  | 12 |
| <a id="u-ca204f5823"></a>L76 | `.fm-plot:active` |  | 2 |
| <a id="u-d56f7f7d67"></a>L77–78 | `.fm-plot:focus-visible, .fm-plot.picked` |  | 2 |
| <a id="u-a613382f1d"></a>L79 | `.fm-plot.sending` |  | 2 |
| <a id="u-65c2f01887"></a>L80 | `.fm-plot.ripe` |  | 1 |
| <a id="u-742c56f75c"></a>L81 | `.fm-plot.issue` |  | 2 |
| <a id="u-f798ff5aa4"></a>L82 | `.fm-plot.wild` |  | 2 |
| <a id="u-dd84c2be1e"></a>L83–84 | `.fm-sign, .fm-sow` |  | 10 |
| <a id="u-78a3aefcba"></a>L85 | `.fm-sign b` |  | 1 |
| <a id="u-2945de1c1b"></a>L86 | `.fm-sow::before` |  | 4 |
| <a id="u-bdf86174f1"></a>L87 | `.fm-crop` |  | 2 |
| <a id="u-840170b1ed"></a>L88 | `.fm-sprouts` |  | 4 |
| <a id="u-56a203d2fc"></a>L89 | `.fm-leaf` |  | 4 |
| <a id="u-2b2ab452e4"></a>L90 | `.fm-sprouts g:nth-child(2n) .fm-leaf` |  | 1 |
| <a id="u-29828cbdf3"></a>L91 | `.fm-plot.issue .fm-leaf` |  | 2 |
| <a id="u-f858626706"></a>L92 | `.fm-ripe img` |  | 7 |
| <a id="u-da6cc06dd2"></a>L93 | `.fm-ripe img:nth-child(1)` |  | 2 |
| <a id="u-c08db01e32"></a>L94 | `.fm-ripe img:nth-child(2)` |  | 3 |
| <a id="u-1efa1eb812"></a>L95 | `.fm-ripe img:nth-child(3)` |  | 3 |
| <a id="u-fe462e0c78"></a>L96–97 | `.fm-badge, .fm-time` |  | 16 |
| <a id="u-63a9696dbc"></a>L98 | `.fm-badge.ripe` |  | 3 |
| <a id="u-1e8a0919ef"></a>L99 | `.fm-badge.issue` |  | 3 |
| <a id="u-e718c6898d"></a>L100 | `.fm-badge .icon` |  | 3 |
| <a id="u-0ae74e16e4"></a>L101 | `.fm-guests` |  | 9 |
| <a id="u-e7dc7f730f"></a>L102 | `.fm-float` |  | 11 |
| <a id="u-3c24bc480e"></a>L104 | `.fm-tools` |  | 3 |
| <a id="u-5d7b100796"></a>L105 | `.fm-actions` |  | 4 |
| <a id="u-d92d1219b1"></a>L106 | `.fm-actions .btn` |  | 3 |
| <a id="u-ace671023e"></a>L107 | `.fm-note` |  | 7 |
| <a id="u-ba1eb46d57"></a>L108 | `.fm-note .avatar` |  | 3 |
| <a id="u-859065ce46"></a>L109 | `.fm-picked` |  | 9 |
| <a id="u-a409a0c3c5"></a>L110 | `.fm-picked .btn` |  | 5 |
| <a id="u-5fb7ef83bb"></a>L111 | `.fm-picked .icon` |  | 2 |
| <a id="u-011f878b36"></a>L112 | `.fm-picked small` |  | 1 |
| <a id="u-b0061e5eb6"></a>L113 | `.fm-seeds` |  | 3 |
| <a id="u-2143c9b702"></a>L114 | `.fm-seeds button` |  | 11 |
| <a id="u-66dff14b1f"></a>L115 | `.fm-seeds button[aria-pressed="true"]` |  | 2 |
| <a id="u-f7eeb28da6"></a>L116 | `.fm-seeds button:disabled` |  | 1 |
| <a id="u-2705515b82"></a>L117 | `.fm-seeds button:disabled img` |  | 2 |
| <a id="u-63444d3cf1"></a>L118 | `.fm-seeds img` |  | 3 |
| <a id="u-8397fa14d0"></a>L119 | `.fm-seeds b` |  | 1 |
| <a id="u-6846b92fe7"></a>L120 | `.fm-seeds small` |  | 3 |

#### <a id="u-ce5f4c719f"></a>L122 · 牧场、鱼塘、客栈

牧场、鱼塘、客栈一节的开头注释；具体样式在紧接着的「卡片 = 场景 + 正文」一节。

#### <a id="u-ce27fd0498"></a>L123–225 · 卡片 = 场景 + 正文。正文每行等高、操作固定贴底，同一排卡片的按钮才能对齐。

三种卡片共用的样式：上方（手机上鱼塘、客栈在左侧）是场景，`.fm-body` 是正文，操作按钮用 `margin-top: auto` 贴底。含指标行 `.fm-gauge`、和按钮同尺寸的进度条 `.fm-prog`、牧场与鱼塘场景各部件的明暗配色（脏栏和浑水另有颜色）、游鱼、客座与菜品气泡、食材清单和耐心条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-dfd45c7656"></a>L124 | `.fm-cards` |  | 3 |
| <a id="u-b4d4fc72f0"></a>L125–126 | `.fm-cards.ponds, .fm-cards.guests` |  | 1 |
| <a id="u-c1901c1c0e"></a>L127 | `.fm-card` |  | 7 |
| <a id="u-161032f6a5"></a>L128 | `.fm-body` |  | 6 |
| <a id="u-d95582ad56"></a>L129 | `.fm-body h3` |  | 7 |
| <a id="u-173a8f63b7"></a>L130 | `.fm-body h3 small` |  | 6 |
| <a id="u-894788fb73"></a>L131–132 | `.fm-body h3 .link-btn, .pond h3 small` |  | 1 |
| <a id="u-7f57000850"></a>L133 | `.fm-body p` |  | 3 |
| <a id="u-177bd1b74e"></a>L134 | `.fm-body .link-btn` |  | 7 |
| <a id="u-98205b6cdf"></a>L135–136 | `.fm-body .btn, .fm-prog` |  | 6 |
| <a id="u-e15a1b56c2"></a>L137 | `.fm-gauge` |  | 9 |
| <a id="u-6785aa1b85"></a>L138 | `.fm-gauge .fm-bar` |  | 2 |
| <a id="u-26cccc140f"></a>L139 | `.fm-gauge b` |  | 2 |
| <a id="u-3ede4adc84"></a>L140 | `.fm-gauge.low b` |  | 1 |
| <a id="u-f84ff6bda7"></a>L141 | `.fm-gauge.low .fm-bar::before` |  | 1 |
| <a id="u-9beedfea3e"></a>L142 | `.fm-row` |  | 3 |
| <a id="u-91df8fcfac"></a>L143 | `.fm-row .fm-prog` |  | 1 |
| <a id="u-cb0322ec51"></a>L144 | `.fm-row .btn` |  | 2 |
| <a id="u-ab38112fda"></a>L145 | `.fm-prog` |  | 8 |
| <a id="u-5fa1961a30"></a>L146 | `.fm-prog::before` |  | 6 |
| <a id="u-4eda0b4d54"></a>L147 | `.fm-prog span` |  | 1 |
| <a id="u-0d9e9d74d0"></a>L148 | `.fm-prog b` |  | 1 |
| <a id="u-18cd567633"></a>L150–152 | `.fm-yard, .fm-water, .fm-seat` |  | 4 |
| <a id="u-453e3378a4"></a>L153 | `.fm-view` |  | 4 |
| <a id="u-5a65d592d8"></a>L154 | `.fm-say` |  | 10 |
| <a id="u-cfb4e32541"></a>L156 | `.fm-yard` |  | 1 |
| <a id="u-16e899b565"></a>L157 | `.fs-wall.barn` |  | 1 |
| <a id="u-739d761ffc"></a>L158 | `.theme-dark .fs-wall.barn` |  | 1 |
| <a id="u-b51f1770d5"></a>L159 | `.fs-cross` |  | 3 |
| <a id="u-94fb45d889"></a>L160 | `.theme-dark .fs-cross` |  | 1 |
| <a id="u-e913615fdc"></a>L161 | `.fs-lawn` |  | 1 |
| <a id="u-6738443b09"></a>L162 | `.fs-shade` |  | 2 |
| <a id="u-90c2ee62f2"></a>L163 | `.fs-dirt` |  | 2 |
| <a id="u-3894046677"></a>L164 | `.fs-tuft` |  | 1 |
| <a id="u-21681cacf8"></a>L165 | `.fs-bloom` |  | 1 |
| <a id="u-a55612181d"></a>L166 | `.fs-bloom :nth-child(2n)` |  | 1 |
| <a id="u-c54a3a0e1b"></a>L167 | `.theme-dark .fs-bloom` |  | 1 |
| <a id="u-ab57c8ce80"></a>L168–169 | `.fs-trough, .fs-post` |  | 1 |
| <a id="u-06f92201ca"></a>L170–171 | `.fs-rim, .fs-board` |  | 1 |
| <a id="u-ecd69944be"></a>L172 | `.fs-grain` |  | 4 |
| <a id="u-2d92e5465d"></a>L173 | `.fs-corn` |  | 1 |
| <a id="u-e0a14ea5dc"></a>L174 | `.fs-text` |  | 3 |
| <a id="u-74869cc840"></a>L175 | `.theme-dark .fs-text` |  | 1 |
| <a id="u-1673175a53"></a>L176 | `.fm-yard.dirty .fs-dirt` |  | 2 |
| <a id="u-084e43504b"></a>L177 | `.fm-animal` |  | 8 |
| <a id="u-f057f1e6a9"></a>L178 | `.pen.hungry .fm-animal` |  | 1 |
| <a id="u-7bfd940cc1"></a>L179 | `.fm-drop` |  | 11 |
| <a id="u-0f4e60524d"></a>L180 | `.fm-drop img` |  | 3 |
| <a id="u-2af0dc3c11"></a>L182 | `.fm-water` |  | 4 |
| <a id="u-ad478889ce"></a>L183 | `.theme-dark .fm-water` |  | 2 |
| <a id="u-2362004ac4"></a>L184 | `.fm-water.murky` |  | 2 |
| <a id="u-efe417240c"></a>L185 | `.theme-dark .fm-water.murky` |  | 2 |
| <a id="u-facc5f0a52"></a>L186 | `.fs-deep` |  | 2 |
| <a id="u-45d30de595"></a>L187 | `.fs-ray` |  | 2 |
| <a id="u-c970eb87a6"></a>L188 | `.fs-sand` |  | 2 |
| <a id="u-a1b1c13ace"></a>L189 | `.theme-dark .fs-sand` |  | 1 |
| <a id="u-0f933850a1"></a>L190 | `.fs-stone` |  | 2 |
| <a id="u-89eb102fbc"></a>L191 | `.theme-dark .fs-stone` |  | 1 |
| <a id="u-a3bd139b6a"></a>L192 | `.fs-weed` |  | 1 |
| <a id="u-31c1157fd2"></a>L193 | `.theme-dark .fs-weed` |  | 1 |
| <a id="u-ee5c0ab8fa"></a>L194 | `.fs-line` |  | 4 |
| <a id="u-0f6498903e"></a>L195 | `.theme-dark .fs-line` |  | 1 |
| <a id="u-0cf53d7210"></a>L196 | `.fs-pad` |  | 1 |
| <a id="u-c348c1c7d8"></a>L197 | `.theme-dark .fs-pad` |  | 1 |
| <a id="u-33b2006511"></a>L198 | `.fs-lotus` |  | 1 |
| <a id="u-e2cc75d60a"></a>L199 | `.theme-dark .fs-lotus` |  | 1 |
| <a id="u-bcd213b7d6"></a>L200 | `.fs-reed path` |  | 4 |
| <a id="u-e221840f27"></a>L201 | `.fs-reed .fs-head` |  | 2 |
| <a id="u-20977a584f"></a>L202 | `.fs-bubble circle` |  | 3 |
| <a id="u-147cd5026c"></a>L203 | `.fs-bubble :nth-child(2n)` |  | 1 |
| <a id="u-7b6c4b7482"></a>L204 | `.fs-bubble :nth-child(3)` |  | 1 |
| <a id="u-a9c5ef180d"></a>L205 | `.fm-fish` |  | 8 |
| <a id="u-06bbf37064"></a>L206 | `.fm-fish.two` |  | 6 |
| <a id="u-394b096869"></a>L207 | `.pond.ready .fm-fish` |  | 2 |
| <a id="u-4e496461d9"></a>L209 | `.fm-seat` |  | 1 |
| <a id="u-a95cade35e"></a>L210 | `.theme-dark .fm-seat` |  | 1 |
| <a id="u-7576eadc9b"></a>L211 | `.fm-seat > img` |  | 5 |
| <a id="u-4720942659"></a>L212 | `.fm-dish` |  | 10 |
| <a id="u-decbbc32e4"></a>L213 | `.fm-dish img` |  | 3 |
| <a id="u-97a63f6183"></a>L214 | `.guest.eating .fm-dish` |  | 7 |
| <a id="u-7c2e3aa1af"></a>L215 | `.guest.eating .fm-seat > img` |  | 2 |
| <a id="u-20e8f1b5ec"></a>L216 | `.guest .fm-body` |  | 1 |
| <a id="u-a392d20dae"></a>L217 | `.guest.away` |  | 1 |
| <a id="u-48114944a0"></a>L218 | `.guest.away p` |  | 1 |
| <a id="u-06afd647ca"></a>L219 | `.fm-need` |  | 6 |
| <a id="u-1c4d1ca354"></a>L220 | `.fm-need li` |  | 9 |
| <a id="u-3e9b208351"></a>L221 | `.fm-need img` |  | 3 |
| <a id="u-7fd28e26d8"></a>L222 | `.fm-need .lack` |  | 1 |
| <a id="u-631e386f04"></a>L223 | `.fm-patience` |  | 8 |
| <a id="u-0630b130b7"></a>L224 | `.fm-patience .fm-bar` |  | 1 |
| <a id="u-1a0f2012d7"></a>L225 | `.fm-patience .fm-bar::before` |  | 2 |

#### <a id="u-89d12ec498"></a>L227–250 · 仓房、好友

仓房货品行 `.fm-good` 和好友页 `.fm-social`（农庄号、关注表单、带头像的好友列表，名字过长时省略；来访列表未读项前加「新」）样式，含投苗/买幼崽弹窗 `.fm-choose` 的图标尺寸。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5dc4fe3f89"></a>L228 | `.fm-goods` |  | 3 |
| <a id="u-34972f1a1d"></a>L229 | `.fm-good` |  | 8 |
| <a id="u-9c509634a9"></a>L230 | `.fm-good img` |  | 3 |
| <a id="u-18cf35e602"></a>L231 | `.fm-good h3` |  | 1 |
| <a id="u-11c79857ce"></a>L232 | `.fm-good p` |  | 2 |
| <a id="u-7c833ce5ea"></a>L233 | `.fm-good > b` |  | 4 |
| <a id="u-872571e2bf"></a>L234 | `.fm-good .btn` |  | 1 |
| <a id="u-5927565342"></a>L235 | `.fm-social` |  | 6 |
| <a id="u-62dba4a0ef"></a>L236 | `.fm-social h3` |  | 2 |
| <a id="u-4029cf68a6"></a>L237 | `.fm-me` |  | 5 |
| <a id="u-e0831762ff"></a>L238 | `.fm-me span` |  | 1 |
| <a id="u-4964d5ab5d"></a>L239 | `.fm-me b` |  | 2 |
| <a id="u-23238c537d"></a>L240 | `.fm-follow` |  | 2 |
| <a id="u-66ac4d2ee6"></a>L241 | `.fm-follow input` |  | 9 |
| <a id="u-9a1201a14b"></a>L242 | `.fm-list` |  | 4 |
| <a id="u-7ab1436661"></a>L243 | `.fm-list li` |  | 7 |
| <a id="u-9623d77fb4"></a>L244 | `.fm-list li:first-child` |  | 1 |
| <a id="u-62e0f0ec59"></a>L245 | `.fm-list li > span:not(.avatar)` |  | 2 |
| <a id="u-3166dc27e9"></a>L246 | `.fm-who` |  | 3 |
| <a id="u-499fb1d225"></a>L247 | `.fm-list small` |  | 3 |
| <a id="u-d6e9dc0988"></a>L248 | `.fm-list .new > span:not(.avatar)::before` |  | 7 |
| <a id="u-b2d72f08ab"></a>L249 | `.fm-list .btn` |  | 2 |
| <a id="u-869d8520eb"></a>L250 | `.fm-choose img` |  | 2 |

#### <a id="u-a805d109a8"></a>L252–301 · 今日

「今日庄务」侧栏样式；本段还包含农庄页的响应式规则（1000px 以下改单列，760px 以下缩小场景、种子栏横向滚动、鱼塘和客栈卡片改横排）、各 `fm-*` 动画关键帧和减少动态效果的处理。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3903d60a16"></a>L253 | `.fm-today.panel` |  | 2 |
| <a id="u-83a3bceaf8"></a>L254 | `.fm-tasks` |  | 6 |
| <a id="u-a4ddfd5349"></a>L255 | `.fm-tasks li` |  | 3 |
| <a id="u-861ceedd4d"></a>L256 | `.fm-tasks .done` |  | 2 |
| <a id="u-93cc1344fe"></a>L257 | `.fm-today .btn` |  | 1 |
| <a id="u-c33a9f3245"></a>L259–261 | `@media (max-width: 1000px)` |  | 1 条子规则 |
| <a id="u-a81df0efb7"></a>L260 | `.farm-view` | `@media (max-width: 1000px)` | 2 |
| <a id="u-e8683e1354"></a>L262–289 | `@media (max-width: 760px)` |  | 23 条子规则 |
| <a id="u-33a5cad11e"></a>L263 | `.fm-tabs button` | `@media (max-width: 760px)` | 2 |
| <a id="u-4d0cd18f93"></a>L264 | `.fm-tabs i` | `@media (max-width: 760px)` | 2 |
| <a id="u-7ed2defb3d"></a>L265 | `.fm-scene` | `@media (max-width: 760px)` | 1 |
| <a id="u-b3c639cfa2"></a>L266 | `.fm-field` | `@media (max-width: 760px)` | 3 |
| <a id="u-959bdadc57"></a>L267 | `.fm-plot` | `@media (max-width: 760px)` | 2 |
| <a id="u-b247ed1f6b"></a>L268 | `.fm-seeds` | `@media (max-width: 760px)` | 7 |
| <a id="u-f48162fc53"></a>L269 | `.fm-seeds::-webkit-scrollbar` | `@media (max-width: 760px)` | 1 |
| <a id="u-32d0c9124b"></a>L270 | `.fm-actions .btn` | `@media (max-width: 760px)` | 1 |
| <a id="u-48481a772c"></a>L271 | `.fm-cards` | `@media (max-width: 760px)` | 1 |
| <a id="u-7d1d13427b"></a>L272 | `.fm-yard` | `@media (max-width: 760px)` | 1 |
| <a id="u-8a48397486"></a>L273 | `.fm-animal` | `@media (max-width: 760px)` | 2 |
| <a id="u-eb33dbcede"></a>L274 | `.fm-drop` | `@media (max-width: 760px)` | 4 |
| <a id="u-16bf86cf8a"></a>L275 | `.fm-drop img` | `@media (max-width: 760px)` | 2 |
| <a id="u-d9846f6f28"></a>L276 | `.fm-say` | `@media (max-width: 760px)` | 2 |
| <a id="u-54162b40a4"></a>L277–278 | `.fm-cards.ponds, .fm-cards.guests` | `@media (max-width: 760px)` | 1 |
| <a id="u-4fc39da409"></a>L279–280 | `.pond.fm-card, .guest.fm-card` | `@media (max-width: 760px)` | 2 |
| <a id="u-0c3049a644"></a>L281–282 | `.fm-water, .fm-seat` | `@media (max-width: 760px)` | 2 |
| <a id="u-dddd82d938"></a>L283 | `.fm-fish` | `@media (max-width: 760px)` | 3 |
| <a id="u-9993f47552"></a>L284 | `.fm-fish.two` | `@media (max-width: 760px)` | 3 |
| <a id="u-428ed34bef"></a>L285 | `.fm-seat > img` | `@media (max-width: 760px)` | 1 |
| <a id="u-171313a3de"></a>L286 | `.fm-dish` | `@media (max-width: 760px)` | 4 |
| <a id="u-48fc2c65ea"></a>L287 | `.fm-dish img` | `@media (max-width: 760px)` | 2 |
| <a id="u-818127f5fd"></a>L288 | `.fm-goods` | `@media (max-width: 760px)` | 1 |
| <a id="u-310c8080bb"></a>L291 | `@keyframes fm-sway` |  | 2 条子规则 |
| <a id="u-322056e2fc"></a>L291 | `0%, 100%` | `@keyframes fm-sway` | 1 |
| <a id="u-5aec083578"></a>L291 | `50%` | `@keyframes fm-sway` | 1 |
| <a id="u-4f4d163ce5"></a>L292 | `@keyframes fm-ripe` |  | 2 条子规则 |
| <a id="u-1ce8500e49"></a>L292 | `0%, 100%` | `@keyframes fm-ripe` | 1 |
| <a id="u-057b3de72e"></a>L292 | `50%` | `@keyframes fm-ripe` | 1 |
| <a id="u-5e519e1e38"></a>L293 | `@keyframes fm-bob` |  | 2 条子规则 |
| <a id="u-7e14fb6a1f"></a>L293 | `0%, 100%` | `@keyframes fm-bob` | 1 |
| <a id="u-a56c5a33c1"></a>L293 | `50%` | `@keyframes fm-bob` | 1 |
| <a id="u-20ecdc5228"></a>L294 | `@keyframes fm-float` |  | 3 条子规则 |
| <a id="u-fd27c788fe"></a>L294 | `0%` | `@keyframes fm-float` | 2 |
| <a id="u-4cdc5e5a30"></a>L294 | `15%, 70%` | `@keyframes fm-float` | 1 |
| <a id="u-4642827821"></a>L294 | `100%` | `@keyframes fm-float` | 2 |
| <a id="u-5ec5cea2dc"></a>L295 | `@keyframes fm-graze` |  | 2 条子规则 |
| <a id="u-e7c89e1144"></a>L295 | `0%, 100%` | `@keyframes fm-graze` | 1 |
| <a id="u-5bd7bbb0fb"></a>L295 | `50%` | `@keyframes fm-graze` | 1 |
| <a id="u-34c085ab25"></a>L296 | `@keyframes fm-rise` |  | 3 条子规则 |
| <a id="u-1812a1d3d6"></a>L296 | `0%` | `@keyframes fm-rise` | 2 |
| <a id="u-4a111325e4"></a>L296 | `30%` | `@keyframes fm-rise` | 1 |
| <a id="u-dca946c65d"></a>L296 | `100%` | `@keyframes fm-rise` | 2 |
| <a id="u-f89f00e0c2"></a>L297 | `@keyframes fm-swim` |  | 4 条子规则 |
| <a id="u-ee0e1b4500"></a>L297 | `0%, 100%` | `@keyframes fm-swim` | 1 |
| <a id="u-3996b30618"></a>L297 | `46%` | `@keyframes fm-swim` | 1 |
| <a id="u-d7d8671d51"></a>L297 | `50%` | `@keyframes fm-swim` | 1 |
| <a id="u-fc6837c2f2"></a>L297 | `96%` | `@keyframes fm-swim` | 1 |
| <a id="u-80aebe790a"></a>L298–301 | `@media (prefers-reduced-motion: reduce)` |  | 2 条子规则 |
| <a id="u-001a937694"></a>L299 | `.farm-view *` | `@media (prefers-reduced-motion: reduce)` | 2 |
| <a id="u-55e7e8d00a"></a>L300 | `.fm-fish` | `@media (prefers-reduced-motion: reduce)` | 1 |

### `public/_v024/minigames/pass/farm/css/base.css` <a id="f-54cda42fda"></a>

> 农庄基础与主题样式文件（farm/css/base.css）：定义墨绿+金色的农庄色彩与字体 CSS 变量、顶栏与左侧固定导航栏、主工作区内滚布局、页面标题印章头、通用面板、按钮、字形/图片图标徽章、弹层抽屉和无障碍隐藏样式。

- 类型 css · 611 行 · 21,474 字节 · blob `f244ed8273` · 解析：postcss · 索引单元 182

#### <a id="u-627184edea"></a>L1–69 · (文件开头)

农庄基础样式首段 :root 设计变量定义：声明墨绿深底背景色、面板半透明底色、金色描边、暖白正文与灰绿辅助文字、金色强调色与绿色品质色等整套色彩与尺寸主题变量。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4e8a43f769"></a>L1–28 | `:root` |  | 26 |
| <a id="u-284f10adc6"></a>L30 | `*` |  | 1 |
| <a id="u-ddb4f20147"></a>L31 | `html` |  | 1 |
| <a id="u-a8c18b83e0"></a>L32–44 | `body` |  | 8 |
| <a id="u-d009546b8d"></a>L45–55 | `body::before` |  | 9 |
| <a id="u-a0969fd832"></a>L56 | `button` |  | 6 |
| <a id="u-08c390f141"></a>L57 | `a` |  | 2 |
| <a id="u-6217d19f07"></a>L58 | `h1, h2, h3, h4, p` |  | 1 |
| <a id="u-de39e14e6d"></a>L59 | `em` |  | 1 |
| <a id="u-9f7b715178"></a>L60 | `::selection` |  | 2 |
| <a id="u-9772563a13"></a>L61 | `:focus-visible` |  | 2 |
| <a id="u-bb16444136"></a>L62 | `[hidden]` |  | 1 |
| <a id="u-4acf975232"></a>L64 | `::-webkit-scrollbar` |  | 2 |
| <a id="u-46acdf4797"></a>L65 | `::-webkit-scrollbar-thumb` |  | 2 |
| <a id="u-2b80fa6ced"></a>L66 | `::-webkit-scrollbar-track` |  | 1 |
| <a id="u-d7aa87f5aa"></a>L68 | `.icon` |  | 3 |
| <a id="u-ecb0ba6162"></a>L69 | `.icon-sm` |  | 2 |

#### <a id="u-82eb7efec7"></a>L71–170 · ── 顶栏 ──

顶栏样式段：定义农庄顶部固定导航条 .topbar（高度 var(--topbar-h)、横向弹性布局、深色半透明底与底部细金线、横向可滚动但隐藏滚动条）及其内部品牌、状态与按钮排布。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e5a433c3f5"></a>L72–86 | `.topbar` |  | 13 |
| <a id="u-1c3175a1a0"></a>L87 | `.topbar::-webkit-scrollbar` |  | 1 |
| <a id="u-2025c548c7"></a>L88 | `.brand` |  | 5 |
| <a id="u-e033248fe5"></a>L89–100 | `.brand-mark` |  | 10 |
| <a id="u-d9c71d62c8"></a>L101 | `.brand-copy` |  | 4 |
| <a id="u-8bf4bbf48f"></a>L102 | `.brand-copy b` |  | 4 |
| <a id="u-5f94abed01"></a>L103 | `.brand-copy small` |  | 4 |
| <a id="u-6dcc88b663"></a>L104 | `.topbar-center` |  | 7 |
| <a id="u-da7d591016"></a>L105 | `.top-status` |  | 4 |
| <a id="u-dd9f1f382d"></a>L106 | `.top-status i` |  | 5 |
| <a id="u-893aea71e7"></a>L107 | `.top-divider` |  | 3 |
| <a id="u-685bf1af91"></a>L108 | `.top-weather` |  | 1 |
| <a id="u-7cd5a662e5"></a>L109 | `.topbar-actions` |  | 5 |
| <a id="u-dbdedbf06c"></a>L110–121 | `.top-coin` |  | 10 |
| <a id="u-7c7563f220"></a>L122 | `.top-coin .top-icon` |  | 2 |
| <a id="u-af49aa551f"></a>L123 | `.top-coin .icon` |  | 2 |
| <a id="u-a50b449591"></a>L124 | `.top-coin-label` |  | 3 |
| <a id="u-627a08770d"></a>L125 | `.top-coin b` |  | 3 |
| <a id="u-632c3208ec"></a>L126–138 | `.top-btn` |  | 11 |
| <a id="u-65e4ef1aa9"></a>L139 | `.top-btn:hover` |  | 3 |
| <a id="u-2219972741"></a>L140 | `.top-btn em` |  | 1 |
| <a id="u-6a517c90a1"></a>L141–152 | `.top-badge` |  | 10 |
| <a id="u-ca00cfacc4"></a>L153–165 | `.fullscreen-btn` |  | 11 |
| <a id="u-801ba367bb"></a>L166 | `.fullscreen-btn:hover` |  | 2 |
| <a id="u-62da165c77"></a>L167 | `.fullscreen-btn:focus-visible` |  | 2 |
| <a id="u-2e59218185"></a>L168 | `.fullscreen-btn .icon` |  | 2 |
| <a id="u-84b4fa8cb3"></a>L169 | `.fullscreen-btn[aria-pressed="true"]` |  | 3 |
| <a id="u-a1fda9f35c"></a>L170 | `html.immersive .topbar` |  | 3 |

#### <a id="u-4d9bb22df4"></a>L172–204 · v41：升级面板 / 扩建施工提示（农场·牧场·鱼塘共用）

升级与扩建提示样式段：定义农场/牧场/鱼塘共用的升级面板 .upgrade-body 内边距与纵向布局、当前等级数值行、说明文字以及虚线边框的扩建施工提示条 .build-note 样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d01716b4e6"></a>L173 | `.upgrade-body` |  | 4 |
| <a id="u-6a17190126"></a>L174 | `.upgrade-desc` |  | 4 |
| <a id="u-f7fa107d54"></a>L175 | `.upgrade-now` |  | 6 |
| <a id="u-66cb3937c5"></a>L176 | `.upgrade-now b` |  | 4 |
| <a id="u-0ecf368843"></a>L177–187 | `.build-note` |  | 9 |
| <a id="u-6f22e7a9e0"></a>L188 | `.build-note .icon` |  | 4 |
| <a id="u-810e56903a"></a>L189 | `.upgrade-req` |  | 4 |
| <a id="u-0c49da7b6e"></a>L190 | `.top-profile` |  | 6 |
| <a id="u-f6f43019e7"></a>L191–201 | `.profile-seal` |  | 9 |
| <a id="u-94912b2c43"></a>L202 | `.profile-copy` |  | 4 |
| <a id="u-19db14d582"></a>L203 | `.profile-copy b` |  | 3 |
| <a id="u-719e67e411"></a>L204 | `.profile-copy small` |  | 3 |

#### <a id="u-b3c25e6d4f"></a>L206–267 · ── 左侧导航 ──

左侧固定导航栏样式段：定义农庄桌面左侧 .rail 固定侧栏（宽 var(--rail-w)、顶栏以下全高、深色渐变底与细金边框）及纵向导航按钮列表 .rail-nav 的布局。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3b207029a0"></a>L207–220 | `.rail` |  | 12 |
| <a id="u-b3ceb8677d"></a>L221 | `.rail-nav` |  | 5 |
| <a id="u-6fd1617b06"></a>L222–237 | `.rail-item` |  | 14 |
| <a id="u-b6175f727d"></a>L238 | `.rail-ico` |  | 1 |
| <a id="u-ce532eaace"></a>L239 | `.rail-ico .icon` |  | 2 |
| <a id="u-d395dc841d"></a>L240 | `.rail-item:hover` |  | 4 |
| <a id="u-c0e109cac0"></a>L241–246 | `.rail-item.is-active` |  | 4 |
| <a id="u-a80c9826f9"></a>L247–257 | `.rail-item.is-active::before` |  | 9 |
| <a id="u-d5ac367c74"></a>L258–264 | `.rail-foot` |  | 5 |
| <a id="u-7b017fc64d"></a>L265 | `.rail-foot b` |  | 5 |
| <a id="u-30e1580678"></a>L266 | `.rail-foot small` |  | 4 |
| <a id="u-2df6315c23"></a>L267 | `.rail-kicker` |  | 3 |

#### <a id="u-377ade7430"></a>L269–280 · ── 工作区 ──

主工作区布局样式段：定义 .workspace 主内容容器在左侧导航栏与顶栏之外的剩余空间、纵向独立滚动和内边距，以及内部 .view 容器最大宽度 1500px 居中的规则。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f2f99c9a42"></a>L270–279 | `.workspace` |  | 8 |
| <a id="u-3769a9a583"></a>L280 | `.view` |  | 3 |

#### <a id="u-20a3c394e8"></a>L282–318 · ── 标题头 ──

页面标题头样式段：定义各子页顶部 .view-head 标题与右侧操作区横向排列、眉标 .eyebrow 小字、主标题 .page-title 衬线大字和朱红印章角标 .title-seal 的外观。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c0862ae411"></a>L283 | `.view-head` |  | 5 |
| <a id="u-72fd115a1e"></a>L284 | `.head-main` |  | 1 |
| <a id="u-f1c8b0fc69"></a>L285 | `.eyebrow` |  | 6 |
| <a id="u-84da42d1bb"></a>L286 | `.title-row` |  | 4 |
| <a id="u-598672bc52"></a>L287 | `.page-title` |  | 4 |
| <a id="u-e34675bcf9"></a>L288–302 | `.title-seal` |  | 13 |
| <a id="u-2aa9d3caf7"></a>L303 | `.page-sub` |  | 4 |
| <a id="u-b14f423b8a"></a>L304 | `.head-stats` |  | 6 |
| <a id="u-e700ceb5ab"></a>L305–315 | `.stat-chip` |  | 9 |
| <a id="u-e3a5b48ca0"></a>L316 | `.stat-chip em` |  | 3 |
| <a id="u-2ed3facf1b"></a>L317 | `.stat-chip b` |  | 3 |
| <a id="u-dcf3733ba6"></a>L318 | `.stat-chip.is-gold b` |  | 1 |

#### <a id="u-ad352df252"></a>L320–348 · ── 面板 ──

通用面板容器样式段：定义农庄卡片面板 .panel 的圆角边框、深绿渐变背景、投影以及顶部 1px 高光亮线伪元素，构成农庄黑金面板的基础视觉。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-313e048535"></a>L321–328 | `.panel` |  | 6 |
| <a id="u-c79f52da92"></a>L329–338 | `.panel::after` |  | 8 |
| <a id="u-f34654c66c"></a>L339 | `.panel-pad` |  | 1 |
| <a id="u-c2deee5ebe"></a>L340 | `.panel-head` |  | 5 |
| <a id="u-08328ce0e9"></a>L341 | `.panel-head.compact` |  | 1 |
| <a id="u-699768a095"></a>L342 | `.panel-kicker` |  | 7 |
| <a id="u-5b1dd9cd00"></a>L343 | `.panel-title-row` |  | 4 |
| <a id="u-b0a4d1fb94"></a>L344 | `.panel-title` |  | 3 |
| <a id="u-e673b60842"></a>L345 | `.panel-meta` |  | 3 |
| <a id="u-14e2dbfb67"></a>L346 | `.panel-actions` |  | 5 |
| <a id="u-afc06586bb"></a>L347 | `.panel-foot` |  | 3 |
| <a id="u-5954948fbf"></a>L348 | `.panel-foot .muted` |  | 1 |

#### <a id="u-ee8e4298be"></a>L350–381 · ── 按钮 ──

通用按钮样式段：定义农庄基础按钮 .btn 的内联弹性居中布局、最小高度、金色细边框、半透明背景、字重与悬停/按压过渡效果。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-eeb6cb3100"></a>L351–366 | `.btn` |  | 14 |
| <a id="u-b9ff6665bd"></a>L367 | `.btn:hover` |  | 3 |
| <a id="u-74e79c52cf"></a>L368 | `.btn:active` |  | 1 |
| <a id="u-d3236ad852"></a>L369 | `.btn:disabled, .btn[aria-disabled="true"]` |  | 3 |
| <a id="u-b06ff34064"></a>L370 | `.btn .icon` |  | 2 |
| <a id="u-c6d6584db5"></a>L371 | `.btn-primary` |  | 5 |
| <a id="u-31437aab7e"></a>L372 | `.btn-primary:hover` |  | 2 |
| <a id="u-ad2431e3dc"></a>L373 | `.btn-green` |  | 3 |
| <a id="u-a07d1eb19f"></a>L374 | `.btn-green:hover` |  | 1 |
| <a id="u-83cb923653"></a>L375 | `.btn-warm` |  | 3 |
| <a id="u-c8e5959dd6"></a>L376 | `.btn-warm:hover` |  | 1 |
| <a id="u-875b5e41a4"></a>L377 | `.btn-ghost` |  | 3 |
| <a id="u-bae343a59b"></a>L378 | `.btn-ghost:hover` |  | 2 |
| <a id="u-9626da7768"></a>L379 | `.btn-sm` |  | 4 |
| <a id="u-b4c39cada7"></a>L380 | `.btn-wide` |  | 1 |
| <a id="u-4df8bb5632"></a>L381 | `.btn.is-selected` |  | 3 |

#### <a id="u-b3bdde0b1b"></a>L383–417 · ── 通用小件 ──

通用小件样式段：定义圆形/圆角字形徽章 .glyph-token 的衬线字底样式以及生灵角标 .creature-badge 的居中容器与尺寸规则。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-199016c290"></a>L384–395 | `.glyph-token` |  | 10 |
| <a id="u-f71902c525"></a>L396–407 | `.creature-badge` |  | 10 |
| <a id="u-4616803978"></a>L408 | `.creature-animal::after` |  | 2 |
| <a id="u-5cc125e9e7"></a>L409 | `.creature-badge` |  | 1 |
| <a id="u-3fb2a13a82"></a>L410–417 | `.creature-animal::before` |  | 6 |

#### <a id="u-6fc48ee97e"></a>L419–486 · ── imported / generated artwork ──

真实图片素材令牌样式段：把字形占位徽章切换为图片素材模式的 .art-token 规则——去除字号占位、隐藏溢出并让其内部 img 铺满容器且保持 object-fit 等比缩放。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4988d726b6"></a>L420–426 | `.glyph-token.art-token` |  | 5 |
| <a id="u-847b599645"></a>L427–434 | `.glyph-token.art-token > img` |  | 6 |
| <a id="u-c59b3a2c18"></a>L435–437 | `.glyph-token.art-token.has-art` |  | 1 |
| <a id="u-77518caa0f"></a>L438–441 | `.glyph-token.art-token.is-placeholder-art` |  | 2 |
| <a id="u-105b7f282b"></a>L442–445 | `.creature-badge.art-creature` |  | 2 |
| <a id="u-489e6a9e6c"></a>L446–455 | `.creature-badge.art-creature > img` |  | 8 |
| <a id="u-fe235cd75b"></a>L456–460 | `.creature-badge.art-creature.is-placeholder-art` |  | 3 |
| <a id="u-d9741f7c1c"></a>L461–464 | `.creature-badge.art-creature.is-placeholder-art::before` |  | 2 |
| <a id="u-511de60c90"></a>L465–467 | `.creature-badge.art-creature.has-art` |  | 1 |
| <a id="u-933e281aca"></a>L468–480 | `.tag` |  | 11 |
| <a id="u-dfe246c566"></a>L481 | `.muted` |  | 1 |
| <a id="u-517a3a7c81"></a>L482 | `.tiny` |  | 1 |
| <a id="u-3c1ce7c527"></a>L483 | `.gold` |  | 1 |
| <a id="u-795532c07f"></a>L484 | `.green` |  | 1 |
| <a id="u-d756fa796e"></a>L485 | `.amber` |  | 1 |
| <a id="u-6a3f227eee"></a>L486 | `.num` |  | 1 |

#### <a id="u-e3adbae081"></a>L488–595 · ── 弹层 ── · 第1部分

弹层遮罩与抽屉样式段：定义模态弹层背景 .scrim 的半透明黑底与毛玻璃模糊，以及右侧滑出抽屉面板 .sheet/.scrim-sheet 的定位与布局。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4bf4d87646"></a>L489–497 | `.scrim` |  | 7 |
| <a id="u-5af9e375bf"></a>L498 | `.scrim-sheet` |  | 1 |
| <a id="u-a175fd7344"></a>L499–513 | `.sheet` |  | 11 |
| <a id="u-d41cdbf9a4"></a>L514 | `.sheet-head` |  | 6 |
| <a id="u-31c17d8195"></a>L515 | `.sheet-title` |  | 3 |
| <a id="u-981991426c"></a>L516 | `.sheet-sub` |  | 3 |
| <a id="u-0f37414b16"></a>L517 | `.sheet-body` |  | 3 |
| <a id="u-cb5563f95b"></a>L518–528 | `.sheet-close, .dialog-close` |  | 9 |
| <a id="u-ffe755f144"></a>L529 | `.sheet-close:hover, .dialog-close:hover` |  | 2 |
| <a id="u-e83cbfc81c"></a>L530 | `.dialog-wrap` |  | 3 |
| <a id="u-2034609af9"></a>L531–543 | `.dialog` |  | 9 |
| <a id="u-8ff65676ed"></a>L544 | `.dialog-head` |  | 5 |
| <a id="u-1e9ebb25ee"></a>L545 | `.dialog-kicker` |  | 4 |
| <a id="u-bb9f1072e6"></a>L546 | `.dialog-title` |  | 4 |
| <a id="u-d87f938c4f"></a>L547 | `.dialog-body` |  | 1 |
| <a id="u-c879d9a73f"></a>L548 | `.dialog-close` |  | 3 |
| <a id="u-380c47a65e"></a>L550–563 | `.toast-root` |  | 12 |
| <a id="u-861de70314"></a>L564–574 | `.toast` |  | 9 |
| <a id="u-b53850ab65"></a>L575 | `.toast.is-out` |  | 1 |
| <a id="u-5a9b256751"></a>L577 | `@keyframes fadeIn` |  | 2 条子规则 |
| <a id="u-d816382160"></a>L577 | `from` | `@keyframes fadeIn` | 1 |
| <a id="u-4bc99a57ec"></a>L577 | `to` | `@keyframes fadeIn` | 1 |
| <a id="u-96634ca6fd"></a>L578 | `@keyframes sheetIn` |  | 2 条子规则 |
| <a id="u-8fd07448c6"></a>L578 | `from` | `@keyframes sheetIn` | 2 |
| <a id="u-b41335634a"></a>L578 | `to` | `@keyframes sheetIn` | 2 |
| <a id="u-b85e54fec7"></a>L579 | `@keyframes dialogIn` |  | 2 条子规则 |
| <a id="u-564d3eda01"></a>L579 | `from` | `@keyframes dialogIn` | 2 |
| <a id="u-88057d347a"></a>L579 | `to` | `@keyframes dialogIn` | 2 |
| <a id="u-83c1e46026"></a>L580 | `@keyframes toastIn` |  | 2 条子规则 |
| <a id="u-7dc9dd1116"></a>L580 | `from` | `@keyframes toastIn` | 2 |
| <a id="u-20b6acf2d1"></a>L580 | `to` | `@keyframes toastIn` | 2 |
| <a id="u-c5d2811adf"></a>L581 | `@keyframes toastOut` |  | 1 条子规则 |
| <a id="u-24aa13bce3"></a>L581 | `to` | `@keyframes toastOut` | 2 |
| <a id="u-993765a9a9"></a>L583–588 | `.meter` |  | 4 |
| <a id="u-3f804fc222"></a>L589–595 | `.meter > i, .meter > b` |  | 5 |

#### <a id="u-89442df17e"></a>L597–611 · ── 弹层 ── · 第2部分

无障碍隐藏与减少动态样式段：提供视觉隐藏但屏幕阅读器可读的 .sr-only 规则，并在系统开启减少动态效果时把全局动画与过渡时长压缩到极短。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4e5d021a3b"></a>L597–607 | `.sr-only` |  | 9 |
| <a id="u-4f62f6d06b"></a>L609–611 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-0060b8224a"></a>L610 | `*, *::before, *::after` | `@media (prefers-reduced-motion: reduce)` | 4 |

### `public/_v024/minigames/pass/farm/css/farm-compact.css` <a id="f-8787db2a5a"></a>

> 农庄手机紧凑适配样式（farm/css/farm-compact.css）：针对宽度不超过 820px 的手机屏幕把种子行囊改为横向吸附滑动的紧凑卡片、田块网格改为两列并收紧间距（文件顶部默认隐藏滚动条的规则会被最后加载的 ui-refresh.css 覆盖）。

- 类型 css · 48 行 · 1,803 字节 · blob `03445b64b2` · 解析：postcss · 索引单元 30
- 被引用：[`public/_v024/minigames/pass/farm/css/ui-refresh.css`](#f-b549fb529d)

#### <a id="u-1880944186"></a>L1–48 · Phone compaction for the playable farm page (keeps the desktop layout…

手机紧凑布局样式段（farm-compact.css 主体）：默认全局隐藏滚动条，并在宽度不超过 820px 的手机屏幕下把种子行囊改为横向滑动吸附排列、隐藏部分说明文字并压缩面板间距，不影响桌面布局。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c37aa51cf3"></a>L2 | `*` |  | 2 |
| <a id="u-b5d100a8fe"></a>L3 | `*::-webkit-scrollbar` |  | 3 |
| <a id="u-1d27bc3ab6"></a>L5–44 | `@media (max-width: 820px)` |  | 23 条子规则 |
| <a id="u-36117e12ce"></a>L6 | `.farm-notes` | `@media (max-width: 820px)` | 1 |
| <a id="u-2dce96cb10"></a>L8 | `.seeds-panel` | `@media (max-width: 820px)` | 1 |
| <a id="u-6b9a27a0eb"></a>L9 | `.seeds-panel .panel-head` | `@media (max-width: 820px)` | 2 |
| <a id="u-ac62cd8324"></a>L10–17 | `.seed-grid` | `@media (max-width: 820px)` | 6 |
| <a id="u-d5ace87c4f"></a>L18–23 | `.seed-card` | `@media (max-width: 820px)` | 4 |
| <a id="u-c28b9f782e"></a>L24 | `.seed-token .glyph-token` | `@media (max-width: 820px)` | 4 |
| <a id="u-c10ab36004"></a>L25 | `.seed-copy b` | `@media (max-width: 820px)` | 1 |
| <a id="u-d552ca6123"></a>L26 | `.seed-copy small` | `@media (max-width: 820px)` | 2 |
| <a id="u-26c7f7e303"></a>L27 | `.seeds-foot` | `@media (max-width: 820px)` | 1 |
| <a id="u-53d323c034"></a>L29 | `.farm-board .panel-head` | `@media (max-width: 820px)` | 1 |
| <a id="u-7e15e1b462"></a>L30 | `.plot-grid` | `@media (max-width: 820px)` | 3 |
| <a id="u-733f7fda6c"></a>L31 | `.plot` | `@media (max-width: 820px)` | 2 |
| <a id="u-e930e6f0db"></a>L32 | `.plot-art` | `@media (max-width: 820px)` | 1 |
| <a id="u-0bf336542a"></a>L33 | `.plot-crop .glyph-token` | `@media (max-width: 820px)` | 4 |
| <a id="u-d4fba5d6c8"></a>L34 | `.plot-info h3` | `@media (max-width: 820px)` | 1 |
| <a id="u-7e06ef05cf"></a>L35 | `.plot-info p` | `@media (max-width: 820px)` | 1 |
| <a id="u-f087c3bd51"></a>L36 | `.plot-meter` | `@media (max-width: 820px)` | 1 |
| <a id="u-d3947b10c9"></a>L37 | `.plot-meter > span` | `@media (max-width: 820px)` | 2 |
| <a id="u-72ab147846"></a>L38 | `.plot-actions` | `@media (max-width: 820px)` | 1 |
| <a id="u-61ff4a4ac5"></a>L39 | `.plot-actions .btn` | `@media (max-width: 820px)` | 2 |
| <a id="u-0897030a43"></a>L40 | `.plot-bless` | `@media (max-width: 820px)` | 4 |
| <a id="u-c922fbb448"></a>L41 | `.farm-board-foot` | `@media (max-width: 820px)` | 1 |
| <a id="u-dfe04645cf"></a>L43 | `.visit-grid` | `@media (max-width: 820px)` | 1 |
| <a id="u-43c356a918"></a>L45–48 | `@media (max-width: 480px)` |  | 2 条子规则 |
| <a id="u-ef47a5a81e"></a>L46 | `.plot-grid` | `@media (max-width: 480px)` | 1 |
| <a id="u-f34aa50803"></a>L47 | `.plot` | `@media (max-width: 480px)` | 1 |

### `public/_v024/minigames/pass/farm/css/farm.css` <a id="f-95ce087537"></a>

> 农场页样式表（farm/css/farm.css）：定义农场页左右网格布局、三列田块网格与各状态（空地/生长/出问题/可收获）田块卡片的视觉样式，以及种子卡片、扩建与升级面板的排版细节。

- 类型 css · 221 行 · 7,931 字节 · blob `2ac91f255a` · 解析：postcss · 索引单元 64

#### <a id="u-0cda6db6d5"></a>L1–110 · (文件开头) · 第1部分

田地页主样式首段：定义农场页左右网格布局 .farm-layout（主田区加右侧 328px 侧栏）与三列田块网格 .plot-grid、田块卡片 .plot 的基础外观。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-076473cb8f"></a>L1–6 | `.farm-layout` |  | 4 |
| <a id="u-f4478ec7bc"></a>L7 | `.farm-board .panel-head` |  | 1 |
| <a id="u-063fdee91a"></a>L8 | `.farm-side` |  | 3 |
| <a id="u-83659fced4"></a>L10–15 | `.plot-grid` |  | 4 |
| <a id="u-5fc75f389f"></a>L16–30 | `.plot` |  | 11 |
| <a id="u-574c6e5745"></a>L31–42 | `.plot::before` |  | 10 |
| <a id="u-13438685ce"></a>L43 | `.plot:hover` |  | 2 |
| <a id="u-c5933ffeb8"></a>L44 | `.plot-top` |  | 5 |
| <a id="u-04f9453ffe"></a>L45 | `.plot-no` |  | 4 |
| <a id="u-7a50639962"></a>L46–57 | `.plot-badge` |  | 10 |
| <a id="u-3f5913bcae"></a>L58–64 | `.plot-art` |  | 5 |
| <a id="u-71025502bc"></a>L65–75 | `.plot-art::before, .plot-art::after` |  | 8 |
| <a id="u-b37db9c8f3"></a>L76 | `.plot-art::before` |  | 3 |
| <a id="u-19c8ba5242"></a>L77 | `.plot-art::after` |  | 3 |
| <a id="u-1f4d074443"></a>L78–85 | `.plot-crop .glyph-token` |  | 6 |
| <a id="u-d28d81e558"></a>L86 | `.plot-info` |  | 3 |
| <a id="u-8cb0da3a2b"></a>L87 | `.plot-info h3` |  | 3 |
| <a id="u-094cd949be"></a>L88 | `.plot-info p` |  | 3 |
| <a id="u-5c15ad6590"></a>L89 | `.plot-meter` |  | 1 |
| <a id="u-3e85f3cb78"></a>L90 | `.plot-meter .meter` |  | 1 |
| <a id="u-98c217864f"></a>L91–98 | `.plot-meter > span` |  | 6 |
| <a id="u-c8ad3ade9b"></a>L99 | `.plot-actions` |  | 4 |
| <a id="u-114389648b"></a>L100 | `.plot-actions .btn` |  | 2 |
| <a id="u-c33f91f927"></a>L101 | `.plot-actions .btn .icon` |  | 2 |
| <a id="u-d836280a88"></a>L103–109 | `.plot-ready` |  | 3 |
| <a id="u-743db0f656"></a>L110 | `.plot-ready .plot-badge` |  | 3 |

#### <a id="u-ff2a4a1f66"></a>L111–220 · (文件开头) · 第2部分

田块状态变体样式段：分别为可收获地块（绿色光晕）和出问题地块（橙色虚线边框、暖色提示徽标与进度条配色）以及空地变体定义视觉区分样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2cb9b26293"></a>L111 | `.plot-ready .plot-crop .glyph-token` |  | 1 |
| <a id="u-9907f5ada1"></a>L112 | `.plot-ready .plot-meter > span` |  | 1 |
| <a id="u-2da7f056e3"></a>L114–120 | `.plot-issue` |  | 3 |
| <a id="u-c620d0a75c"></a>L121 | `.plot-issue .plot-badge` |  | 3 |
| <a id="u-bbc8736693"></a>L122 | `.plot-issue .plot-crop .glyph-token` |  | 2 |
| <a id="u-3e6d98039a"></a>L123 | `.plot-issue .plot-meter .meter i` |  | 1 |
| <a id="u-912e3a296b"></a>L124 | `.plot-issue .plot-meter > span` |  | 1 |
| <a id="u-dc5ee1265d"></a>L126–132 | `.plot-empty` |  | 3 |
| <a id="u-c722cd60f2"></a>L133 | `.plot-empty:hover` |  | 1 |
| <a id="u-8f65278757"></a>L134–143 | `.plot-plus` |  | 8 |
| <a id="u-7bfa820264"></a>L144 | `.plot-plus .icon` |  | 2 |
| <a id="u-3fc82931ca"></a>L145 | `.plot-empty .plot-info h3` |  | 2 |
| <a id="u-a394c8ab4f"></a>L146 | `.plot-empty .plot-actions` |  | 1 |
| <a id="u-5a40d0561a"></a>L147 | `.plot-empty .plot-info` |  | 1 |
| <a id="u-b993e094a8"></a>L149–159 | `.farm-board-foot, .pond-board-foot, .ranch-board-foot` |  | 9 |
| <a id="u-438f158f51"></a>L160 | `.farm-board-foot span, .pond-board-foot span, .ranch-board-foot span` |  | 3 |
| <a id="u-1e8ab8a1c7"></a>L161 | `.farm-board-foot .icon, .pond-board-foot .icon, .ranch-board-foot .icon` |  | 3 |
| <a id="u-95840a8033"></a>L163 | `.seed-selected` |  | 3 |
| <a id="u-251c4a8086"></a>L164–169 | `.seed-grid` |  | 4 |
| <a id="u-1acd5f780e"></a>L170–182 | `.seed-card` |  | 11 |
| <a id="u-e749f14723"></a>L183 | `.seed-card:hover` |  | 3 |
| <a id="u-1987859c46"></a>L184 | `.seed-token .glyph-token` |  | 5 |
| <a id="u-ae6d6eb2c0"></a>L185 | `.seed-copy` |  | 4 |
| <a id="u-e054e57c40"></a>L186 | `.seed-copy b` |  | 6 |
| <a id="u-0d4d82004a"></a>L187 | `.seed-copy small` |  | 3 |
| <a id="u-2177e538c6"></a>L188 | `.seed-card.is-selected` |  | 3 |
| <a id="u-921eb7db3b"></a>L189 | `.seed-card.is-selected .seed-copy b` |  | 1 |
| <a id="u-31e74038d6"></a>L190 | `.seed-card.is-locked` |  | 3 |
| <a id="u-410c88fc81"></a>L191 | `.seed-card.is-locked:hover` |  | 3 |
| <a id="u-74e491e5df"></a>L192–202 | `.seeds-foot` |  | 9 |
| <a id="u-546b099258"></a>L203 | `.seeds-foot .btn` |  | 1 |
| <a id="u-a4e86014bb"></a>L205–212 | `.note-list` |  | 6 |
| <a id="u-3fb8c5bb8d"></a>L213–219 | `.note-list li` |  | 5 |
| <a id="u-9a35937900"></a>L220 | `.note-list b` |  | 3 |

#### <a id="u-9bc89f5d0b"></a>L221 · (文件开头) · 第3部分

田块说明列表文字样式：定义田块面板底部说明列表 .note-list 内 span 小字的字号、行高与灰绿颜色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e34ca68c86"></a>L221 | `.note-list span` |  | 3 |

### `public/_v024/minigames/pass/farm/css/friends.css` <a id="f-9344542fe9"></a>

> 好友社交与收件箱样式表（farm/css/friends.css）：定义好友页顶部三栏摘要面板、好友与申请行（头像/按钮排布）、拜访好友农庄视图网格和右侧收件箱抽屉消息条目的样式。

- 类型 css · 269 行 · 8,112 字节 · blob `3f72d40380` · 解析：postcss · 索引单元 96

#### <a id="u-73b2ddb66a"></a>L1–108 · Friends, visits and the farm inbox. · 第1部分

好友页样式首段：定义好友/串门与收件箱页面基础样式，包括返回按钮图标方向、未读角标隐藏规则、加载中占位容器与好友页顶部区域布局。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-009e285522"></a>L2 | `.top-btn-back` |  | 1 |
| <a id="u-1a41549ca3"></a>L3 | `.top-btn-back .icon` |  | 1 |
| <a id="u-a9f5cbcce8"></a>L4 | `.top-badge[hidden]` |  | 1 |
| <a id="u-739576e910"></a>L5–13 | `.farm-loading` |  | 7 |
| <a id="u-e8e19375c2"></a>L15 | `.friends-page` |  | 1 |
| <a id="u-3aab3bb845"></a>L16–21 | `.friends-top` |  | 4 |
| <a id="u-100c616292"></a>L22–27 | `.friends-panel, .friends-me, .friends-add, .friends-inbox-card` |  | 1 |
| <a id="u-a4f44cbc80"></a>L28–30 | `.friends-me h2, .friends-add h2, .friends-inbox-card h2` |  | 1 |
| <a id="u-d66447c7ef"></a>L31–37 | `.friends-me p, .friends-add p` |  | 4 |
| <a id="u-2e6d9b5d1f"></a>L38–44 | `.my-farm-id, .friend-add-row` |  | 4 |
| <a id="u-5f81faebac"></a>L45–57 | `.my-farm-id code` |  | 11 |
| <a id="u-9a08c7a57f"></a>L58–70 | `.friend-add-row input` |  | 11 |
| <a id="u-995243800b"></a>L71 | `.friend-add-row input::placeholder` |  | 1 |
| <a id="u-a9e08f9f0e"></a>L72 | `.friend-add-row input:focus` |  | 2 |
| <a id="u-574cbb8520"></a>L73–84 | `.friends-loading, .friend-empty` |  | 9 |
| <a id="u-5d019fa386"></a>L85–86 | `.friends-loading .icon, .friend-empty .icon` |  | 1 |
| <a id="u-2299a08178"></a>L87–88 | `.friends-loading b, .friend-empty b` |  | 1 |
| <a id="u-af0e4643fe"></a>L90–95 | `.panel-head` |  | 4 |
| <a id="u-0412fdb687"></a>L96–101 | `.panel-title em` |  | 4 |
| <a id="u-416b8deea1"></a>L102–108 | `.friend-list, .inbox-mini-list, .inbox-list` |  | 3 |

#### <a id="u-26b5ae8085"></a>L109–217 · Friends, visits and the farm inbox. · 第2部分

好友列表条目样式段：定义好友行 .friend-row 的横向弹性排列与分隔线，以及圆角头像框 .friend-avatar 的尺寸、背景与居中布局。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bcc57ca5f3"></a>L109–115 | `.friend-row` |  | 5 |
| <a id="u-d37e439229"></a>L116 | `.friend-row:first-child` |  | 2 |
| <a id="u-98d2c67bf0"></a>L117–128 | `.friend-avatar` |  | 10 |
| <a id="u-87c033dce9"></a>L129 | `.friend-copy` |  | 2 |
| <a id="u-7d47314f0e"></a>L130 | `.friend-copy b` |  | 3 |
| <a id="u-82a76f22c0"></a>L131 | `.friend-copy small` |  | 4 |
| <a id="u-211c1a70b7"></a>L132 | `.friends-toolbar .btn .icon` |  | 2 |
| <a id="u-3824f7013e"></a>L133 | `.friends-toolbar .btn[data-action="friend-back"] .icon` |  | 1 |
| <a id="u-fe66f4137e"></a>L134 | `.friend-row-actions` |  | 5 |
| <a id="u-19fa903ac2"></a>L135 | `.friend-wait` |  | 3 |
| <a id="u-6b8320bc96"></a>L136–140 | `.friends-columns` |  | 3 |
| <a id="u-13f85a2359"></a>L141 | `.friends-columns .panel` |  | 1 |
| <a id="u-aead8e1521"></a>L142 | `.inbox-mini-list` |  | 1 |
| <a id="u-6760168531"></a>L143–151 | `.inbox-mini` |  | 7 |
| <a id="u-133bb24851"></a>L152 | `.inbox-mini:first-child` |  | 1 |
| <a id="u-9c4ca15a86"></a>L153 | `.inbox-mini b` |  | 1 |
| <a id="u-09178088cf"></a>L154 | `.inbox-mini span:not(.inbox-dot)` |  | 5 |
| <a id="u-917908c765"></a>L155 | `.inbox-mini time` |  | 3 |
| <a id="u-73fd423270"></a>L156 | `.inbox-dot` |  | 5 |
| <a id="u-f3c5311541"></a>L157 | `.inbox-dot.is-unread` |  | 2 |
| <a id="u-95c4bb524b"></a>L158–163 | `.friends-toolbar` |  | 4 |
| <a id="u-86b4e13ad6"></a>L164–169 | `.visit-grid` |  | 4 |
| <a id="u-3729b3fb38"></a>L170–176 | `.visit-card` |  | 5 |
| <a id="u-b141d0b561"></a>L177 | `.visit-card.tone-ready` |  | 1 |
| <a id="u-8d1c92e8f3"></a>L178 | `.visit-card.tone-issue` |  | 1 |
| <a id="u-04f33e6b3d"></a>L179 | `.visit-card-top` |  | 3 |
| <a id="u-436b8a1f80"></a>L180 | `.visit-token` |  | 5 |
| <a id="u-ceee648fa6"></a>L181–182 | `.visit-token .token, .visit-token img` |  | 2 |
| <a id="u-4c5315beae"></a>L183 | `.visit-card-title` |  | 1 |
| <a id="u-c7ac1c99af"></a>L184 | `.visit-card-title b` |  | 3 |
| <a id="u-05281f2482"></a>L185 | `.visit-card-title small` |  | 6 |
| <a id="u-3a90d8144d"></a>L186–193 | `.visit-meta` |  | 6 |
| <a id="u-22e7161f42"></a>L194–201 | `.visit-visitors` |  | 6 |
| <a id="u-0d5c7ab0c1"></a>L202 | `.visit-action` |  | 4 |
| <a id="u-3e1e07d833"></a>L203 | `.visit-note` |  | 3 |
| <a id="u-43a43d0e9c"></a>L204 | `.visit-note.is-warn` |  | 1 |
| <a id="u-c082ad5f16"></a>L205–213 | `.friends-rule-panel` |  | 7 |
| <a id="u-9659330c09"></a>L214 | `.friends-rule-panel b` |  | 1 |
| <a id="u-057bc661ca"></a>L215 | `.friends-rule-panel ul` |  | 2 |
| <a id="u-35dde935db"></a>L217 | `.inbox-list` |  | 1 |

#### <a id="u-f31b150e66"></a>L218–269 · Friends, visits and the farm inbox. · 第3部分

收件箱与祈福样式段：定义收件箱消息行 .inbox-row 的排列、正文与金额的字体配色，以及地块祈福标签 .plot-bless 的外观。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d25f24382a"></a>L218–224 | `.inbox-row` |  | 5 |
| <a id="u-e0a45063a2"></a>L225 | `.inbox-row:first-child` |  | 1 |
| <a id="u-d069a73e62"></a>L226 | `.inbox-copy` |  | 2 |
| <a id="u-ca3e0240dd"></a>L227 | `.inbox-copy b` |  | 2 |
| <a id="u-dc83849b85"></a>L228 | `.inbox-copy p` |  | 4 |
| <a id="u-2a53b28cdd"></a>L229 | `.inbox-copy small` |  | 2 |
| <a id="u-ac84f61578"></a>L230 | `.inbox-amount` |  | 3 |
| <a id="u-0351fff96c"></a>L232–240 | `.plot-bless` |  | 7 |
| <a id="u-416376edd9"></a>L242–246 | `@media (max-width: 1100px)` |  | 3 条子规则 |
| <a id="u-8404155a9d"></a>L243 | `.friends-top` | `@media (max-width: 1100px)` | 1 |
| <a id="u-797760131c"></a>L244 | `.friends-inbox-card` | `@media (max-width: 1100px)` | 1 |
| <a id="u-e6bcf5abf5"></a>L245 | `.visit-grid` | `@media (max-width: 1100px)` | 1 |
| <a id="u-cbce19615e"></a>L247–264 | `@media (max-width: 820px)` |  | 16 条子规则 |
| <a id="u-adedf89af5"></a>L248 | `.friends-page` | `@media (max-width: 820px)` | 1 |
| <a id="u-779087beed"></a>L249 | `.friends-top` | `@media (max-width: 820px)` | 3 |
| <a id="u-b23b0e37f3"></a>L250 | `.friends-me, .friends-add, .friends-inbox-card` | `@media (max-width: 820px)` | 1 |
| <a id="u-b187a66f15"></a>L251 | `.friends-columns` | `@media (max-width: 820px)` | 2 |
| <a id="u-553eea9d00"></a>L252 | `.friends-columns .panel` | `@media (max-width: 820px)` | 2 |
| <a id="u-4b30325f66"></a>L253 | `.friend-row` | `@media (max-width: 820px)` | 1 |
| <a id="u-b05a53205a"></a>L254 | `.friend-row-actions .btn` | `@media (max-width: 820px)` | 1 |
| <a id="u-e943fc7331"></a>L255 | `.friend-wait` | `@media (max-width: 820px)` | 1 |
| <a id="u-c6196c15c3"></a>L256 | `.friends-me p, .friends-add p` | `@media (max-width: 820px)` | 1 |
| <a id="u-a7055374f2"></a>L257 | `.visit-grid` | `@media (max-width: 820px)` | 2 |
| <a id="u-686c1961c4"></a>L258 | `.visit-card` | `@media (max-width: 820px)` | 1 |
| <a id="u-d11052247c"></a>L259 | `.visit-token` | `@media (max-width: 820px)` | 2 |
| <a id="u-e3701a4452"></a>L260 | `.visit-card-title b` | `@media (max-width: 820px)` | 1 |
| <a id="u-d16c11b592"></a>L261 | `.visit-visitors` | `@media (max-width: 820px)` | 1 |
| <a id="u-a30c6e1be6"></a>L262 | `.friends-rule-panel` | `@media (max-width: 820px)` | 2 |
| <a id="u-bea17fab00"></a>L263 | `.friends-toolbar .friend-wait` | `@media (max-width: 820px)` | 1 |
| <a id="u-56b6bb337d"></a>L265–269 | `@media (max-width: 480px)` |  | 3 条子规则 |
| <a id="u-4a7f072e9b"></a>L266 | `.visit-grid` | `@media (max-width: 480px)` | 1 |
| <a id="u-477e7df8dc"></a>L267 | `.friend-row-actions` | `@media (max-width: 480px)` | 3 |
| <a id="u-a58439821f"></a>L268 | `.my-farm-id code` | `@media (max-width: 480px)` | 1 |

### `public/_v024/minigames/pass/farm/css/inn.css` <a id="f-8123613e2f"></a>

> 客栈页样式表（farm/css/inn.css）：定义客栈双栏布局、三栏出餐舞台与背景场景、顾客座位卡（立绘、口味气泡、老饕标签与耐心条）、今日菜单列表、批次营业进度面板和升级卡片的样式。

- 类型 css · 307 行 · 12,707 字节 · blob `96102fe816` · 解析：postcss · 索引单元 115

#### <a id="u-8b5f43ff97"></a>L1–110 · (文件开头) · 第1部分

客栈页样式首段：定义客栈页左右网格布局 .inn-layout（主舞台加 328px 侧栏）、侧栏纵向堆叠与营业中状态标签 .live-tag 的外观。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-42ca428701"></a>L1–6 | `.inn-layout` |  | 4 |
| <a id="u-a76aaf8f9f"></a>L7 | `.inn-side` |  | 3 |
| <a id="u-3c243ac948"></a>L8 | `.inn-stage-panel .panel-head` |  | 1 |
| <a id="u-9310edc797"></a>L10–21 | `.live-tag` |  | 10 |
| <a id="u-8fdd05a972"></a>L22 | `.live-tag i` |  | 5 |
| <a id="u-40f1a04a54"></a>L24–33 | `.inn-stage` |  | 8 |
| <a id="u-42713b32c7"></a>L34 | `.inn-scene-svg` |  | 5 |
| <a id="u-14678f6124"></a>L35–41 | `.inn-stage::after` |  | 5 |
| <a id="u-b899150327"></a>L42–51 | `.inn-stage-head` |  | 8 |
| <a id="u-031b2aa727"></a>L52 | `.inn-stage-head .map-kicker` |  | 3 |
| <a id="u-d58b1b32ed"></a>L53 | `.inn-stage-head b` |  | 4 |
| <a id="u-d63ab945e4"></a>L55–63 | `.inn-slots` |  | 7 |
| <a id="u-43acda8fe4"></a>L64–72 | `.guest-slot` |  | 7 |
| <a id="u-ef4664659d"></a>L73–84 | `.guest-bubble` |  | 10 |
| <a id="u-bf6076fe6a"></a>L85–96 | `.guest-bubble::after` |  | 10 |
| <a id="u-fba9791b1a"></a>L97 | `.guest-name` |  | 4 |
| <a id="u-f10fc6d30f"></a>L98 | `.guest-name b` |  | 3 |
| <a id="u-1ff3fcb152"></a>L99–109 | `.guest-name span` |  | 9 |
| <a id="u-ffe3c29100"></a>L110 | `.guest-order` |  | 4 |

#### <a id="u-ca2d0fde3f"></a>L111–220 · (文件开头) · 第2部分

客栈需求标签与顾客造型样式段：定义上菜需求小胶囊 .need-chip 的基础样式（含满足 is-ok 绿色与不足 is-bad 红色两种状态）以及顾客立绘容器 .guest-figure 规则。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6f0157d469"></a>L111 | `.need-list` |  | 3 |
| <a id="u-8fea49760a"></a>L112–122 | `.need-chip` |  | 9 |
| <a id="u-bf92479415"></a>L123 | `.need-chip.is-ok` |  | 3 |
| <a id="u-c85b8e4a2c"></a>L124 | `.need-chip.is-bad` |  | 3 |
| <a id="u-1eefd4d1f9"></a>L126–135 | `.guest-figure` |  | 8 |
| <a id="u-5dc59d7f93"></a>L136–145 | `.guest-img` |  | 8 |
| <a id="u-e21059c09e"></a>L146–160 | `.guest-foot` |  | 13 |
| <a id="u-90680f57f9"></a>L161 | `.patience` |  | 7 |
| <a id="u-2e026dcd04"></a>L162 | `.patience-meter` |  | 6 |
| <a id="u-1ae88f32fd"></a>L163 | `.patience-meter i` |  | 6 |
| <a id="u-95658e614e"></a>L164 | `.patience.is-eating .patience-meter i` |  | 1 |
| <a id="u-2db8d9a079"></a>L165 | `.patience b` |  | 4 |
| <a id="u-0c05360bb4"></a>L166 | `.guest-foot .btn` |  | 4 |
| <a id="u-af443ad430"></a>L167 | `.guest-reward` |  | 9 |
| <a id="u-1ac265f8a8"></a>L169 | `.guest-empty` |  | 2 |
| <a id="u-ccbf410729"></a>L170 | `.guest-placeholder` |  | 6 |
| <a id="u-88a4530317"></a>L171 | `.guest-dots` |  | 4 |
| <a id="u-1bab0ee304"></a>L172 | `.guest-dots i` |  | 6 |
| <a id="u-3155ead54a"></a>L173 | `.guest-dots i:nth-child(2)` |  | 1 |
| <a id="u-b1714b9e39"></a>L174 | `.guest-dots i:nth-child(3)` |  | 1 |
| <a id="u-610ff2a4c2"></a>L176 | `.inn-rating .panel-pad` |  | 1 |
| <a id="u-c2fabaaf8e"></a>L177 | `.rating-top` |  | 4 |
| <a id="u-1c5a36441d"></a>L178–190 | `.rating-badge` |  | 11 |
| <a id="u-49e613ecd5"></a>L191 | `.rating-badge .icon` |  | 2 |
| <a id="u-0d23ffb85d"></a>L192 | `.rating-bar` |  | 5 |
| <a id="u-04856b646d"></a>L193 | `.rating-bar i` |  | 4 |
| <a id="u-09f91b7c24"></a>L194 | `.rating-line` |  | 7 |
| <a id="u-7c7086630f"></a>L195 | `.rating-line b` |  | 3 |
| <a id="u-71d302f3b9"></a>L196 | `.rating-facts` |  | 7 |
| <a id="u-2da4a0d9b5"></a>L197 | `.rating-facts b` |  | 3 |
| <a id="u-97abf53011"></a>L199–204 | `.menu-grid` |  | 4 |
| <a id="u-db889d5537"></a>L205–214 | `.menu-item` |  | 8 |
| <a id="u-f6ec66be47"></a>L215 | `.menu-glyph .glyph-token` |  | 4 |
| <a id="u-8052857a02"></a>L216 | `.menu-copy` |  | 6 |
| <a id="u-6e76b49396"></a>L217 | `.menu-copy b` |  | 6 |
| <a id="u-72faa17dbf"></a>L218 | `.menu-copy em` |  | 3 |
| <a id="u-dc0adf15bc"></a>L219 | `.menu-copy small` |  | 6 |
| <a id="u-9bb5e5dfef"></a>L220 | `.menu-note` |  | 5 |

#### <a id="u-9595b2ace9"></a>L222–271 · v41：营业批次 / 选菜器 / 老饕

营业批次与老饕徽标样式段：定义客栈营业批次面板（待机/进行中/已结束三种状态块）、进度条 .batch-bar、数据行与惩罚提示，以及老饕客人的徽标 .gourmet-badge 样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-88ef8deccf"></a>L223 | `.batch-panel .upgrade-body, .batch-live, .batch-idle, .batch-done` |  | 1 |
| <a id="u-9fa9691e41"></a>L224 | `.batch-bar` |  | 4 |
| <a id="u-8d7d4e1ce7"></a>L225 | `.batch-bar i` |  | 5 |
| <a id="u-b6b7493761"></a>L226 | `.batch-line` |  | 6 |
| <a id="u-876c202e13"></a>L227 | `.batch-line b` |  | 3 |
| <a id="u-a84d7f5ecb"></a>L228 | `.batch-note, .batch-idle p, .batch-done p` |  | 4 |
| <a id="u-9c9afec4f4"></a>L229 | `.batch-idle, .batch-done` |  | 1 |
| <a id="u-9d0a3118b7"></a>L230 | `.batch-idle p, .batch-done p` |  | 1 |
| <a id="u-ccae172c50"></a>L231 | `.batch-idle .btn, .batch-done .btn` |  | 1 |
| <a id="u-8102512b77"></a>L233–245 | `.gourmet-badge` |  | 11 |
| <a id="u-2586fe23ee"></a>L246 | `.gourmet-badge .icon` |  | 2 |
| <a id="u-0a797f9b71"></a>L247 | `.guest-slot.is-gourmet` |  | 1 |
| <a id="u-a7c7c90bec"></a>L249 | `.dish-picker` |  | 5 |
| <a id="u-48f25ba2ad"></a>L250 | `.dish-picker-label` |  | 3 |
| <a id="u-1dc8612a4f"></a>L251 | `.dish-picker-empty` |  | 4 |
| <a id="u-a00df2b7db"></a>L252 | `.dish-pick` |  | 4 |
| <a id="u-66dc9264fa"></a>L254–263 | `.dish-special` |  | 8 |
| <a id="u-8d902348d0"></a>L264 | `.menu-item.is-locked` |  | 1 |
| <a id="u-cd7d291d5b"></a>L265 | `.menu-state` |  | 8 |
| <a id="u-c8e09ea730"></a>L266 | `.menu-item.is-locked .menu-state` |  | 2 |
| <a id="u-0bec9aaedb"></a>L268–271 | `@keyframes dotPulse` |  | 2 条子规则 |
| <a id="u-60bb96f570"></a>L269 | `0%, 100%` | `@keyframes dotPulse` | 2 |
| <a id="u-85d02afcfd"></a>L270 | `50%` | `@keyframes dotPulse` | 2 |

#### <a id="u-8ecb9bf0c1"></a>L273–288 · 字号调大后压缩部分留白，让排版整齐紧凑

客栈面板紧凑排版调整：在放大字号后收紧面板标题与菜单说明的留白，限制菜单网格高度并允许内部滚动，为警告提示和扣罚数字提供红/金色高亮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-780a216251"></a>L274 | `.panel-head` |  | 1 |
| <a id="u-b8ac5b2dcf"></a>L275 | `.menu-panel .menu-note` |  | 2 |
| <a id="u-92aaf5a500"></a>L276 | `.menu-grid` |  | 3 |
| <a id="u-375f93a2e6"></a>L277 | `.batch-note, .batch-idle p, .batch-done p` |  | 2 |
| <a id="u-147cd53055"></a>L278 | `.batch-note b` |  | 1 |
| <a id="u-c561aa0a0b"></a>L279 | `.batch-note.is-warn` |  | 1 |
| <a id="u-bf51f9de7d"></a>L280 | `.batch-note.is-warn b` |  | 1 |
| <a id="u-09a74fc9fd"></a>L281 | `.batch-penalty` |  | 2 |
| <a id="u-9163f3d313"></a>L282 | `.rating-line b` |  | 1 |
| <a id="u-64b92c799b"></a>L283 | `.rating-line.is-neg b` |  | 1 |
| <a id="u-f6fbb0f077"></a>L284 | `.dish-pick small` |  | 3 |
| <a id="u-e2511a5f29"></a>L285 | `.dish-pick[disabled]` |  | 2 |
| <a id="u-7383089aa6"></a>L286 | `.dish-picker` |  | 6 |
| <a id="u-67c563f1d9"></a>L287 | `.dish-picker-label` |  | 1 |
| <a id="u-e11cd5e4b7"></a>L288 | `.dish-picker-empty` |  | 1 |

#### <a id="u-d94fdf65a2"></a>L290–301 · 饮品与随菜点单样式

饮品与随菜点单样式段：定义饮品角标 .drink-tag、饮品菜单行高亮背景、客人饮品需求提示文字以及上菜选择器按食物/饮品分组排列（含饮品专用按钮配色）的规则。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9aad1f74b3"></a>L291 | `.drink-tag` |  | 11 |
| <a id="u-3a05155b32"></a>L292 | `.menu-item.is-drink` |  | 1 |
| <a id="u-343678dd06"></a>L293 | `.guest-drink-req` |  | 4 |
| <a id="u-c5b53873e2"></a>L294 | `.dish-picker` |  | 5 |
| <a id="u-c2383966a9"></a>L295 | `.picker-group` |  | 4 |
| <a id="u-fd8e4fa3ea"></a>L296 | `.picker-group.drink-group` |  | 2 |
| <a id="u-41683381b9"></a>L297 | `.dish-picker-label.is-drink` |  | 1 |
| <a id="u-ef5311b0cc"></a>L298 | `.btn-drink` |  | 3 |
| <a id="u-af2a7e09a2"></a>L299 | `.btn-drink[disabled]` |  | 1 |
| <a id="u-cd6125bd70"></a>L301 | `.menu-copy b` |  | 5 |

#### <a id="u-e744be254c"></a>L303–307 · 客栈选菜栏限高可滑动 + 饮品徽标不折行（效果图精修）

客栈选菜栏限高精修规则：禁止饮品徽标换行、菜名取消强制断字，食物选菜分组限制最大高度 118px 并可纵向细条滚动，饮品组固定在上方。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-46a985b508"></a>L304 | `.drink-tag` |  | 2 |
| <a id="u-c35b6dd813"></a>L305 | `.menu-copy b` |  | 1 |
| <a id="u-56d68b7d69"></a>L306 | `.picker-group:not(.drink-group)` |  | 4 |
| <a id="u-fb4b5f4868"></a>L307 | `.picker-group.drink-group` |  | 1 |

### `public/_v024/minigames/pass/farm/css/overlays.css` <a id="f-0c27bd146c"></a>

> 弹窗覆盖层样式表（farm/css/overlays.css）：定义仓库抽屉弹窗的汇总统计条与分类标签、物品行与品质标签、原料加工面板以及游商收购面板的样式规则。

- 类型 css · 138 行 · 6,209 字节 · blob `dff1e797a3` · 解析：postcss · 索引单元 63

#### <a id="u-35197fbf18"></a>L1–56 · (文件开头)

仓库弹窗概览条样式段：定义仓库弹窗顶部汇总卡片 .bag-summary 的横向三栏排列及各汇总小卡片内文字、数值与标签的纵向排布。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6f4bf713e4"></a>L1–5 | `.bag-summary` |  | 3 |
| <a id="u-645b4885d8"></a>L6–15 | `.bag-summary span` |  | 8 |
| <a id="u-205dde51db"></a>L16 | `.bag-summary em` |  | 4 |
| <a id="u-3aad612f48"></a>L17 | `.bag-summary b` |  | 3 |
| <a id="u-16d7d89230"></a>L18 | `.filter-tabs` |  | 7 |
| <a id="u-891b35eab5"></a>L19 | `.filter-tabs::-webkit-scrollbar` |  | 1 |
| <a id="u-86fe4c0152"></a>L20 | `.filter-tabs .filter-tab` |  | 2 |
| <a id="u-a7ede3daba"></a>L21–30 | `.filter-tab` |  | 8 |
| <a id="u-5530cb9aa7"></a>L31 | `.filter-tab:hover` |  | 2 |
| <a id="u-ff31a0dd11"></a>L32 | `.filter-tab.is-active` |  | 3 |
| <a id="u-dc545c19a6"></a>L33 | `.bag-list` |  | 3 |
| <a id="u-10a945fd36"></a>L34–43 | `.bag-row` |  | 8 |
| <a id="u-a5dee9e1ea"></a>L44 | `.bag-token` |  | 4 |
| <a id="u-f02fc7c752"></a>L45 | `.bag-copy` |  | 5 |
| <a id="u-6488b96185"></a>L46 | `.bag-copy b` |  | 3 |
| <a id="u-345c62fdf3"></a>L47 | `.bag-copy small` |  | 2 |
| <a id="u-457835f781"></a>L48 | `.bag-count` |  | 6 |
| <a id="u-6de9a0d128"></a>L49 | `.bag-count b` |  | 4 |
| <a id="u-7503ad35e7"></a>L50 | `.bag-count small` |  | 2 |
| <a id="u-305d15d263"></a>L51 | `.bag-row .btn` |  | 4 |
| <a id="u-29dd38cfe2"></a>L52 | `.bag-note` |  | 4 |
| <a id="u-e6c044751a"></a>L53 | `.bag-empty` |  | 7 |
| <a id="u-cc71497cbf"></a>L54 | `.bag-empty .icon` |  | 3 |
| <a id="u-9013e83632"></a>L55 | `.bag-empty b` |  | 3 |
| <a id="u-aff5ab506a"></a>L56 | `.bag-empty span` |  | 1 |

#### <a id="u-61c2096c2c"></a>L58–133 · v41：品质标签 / 加工面板

品质标签与加工面板样式段：定义仓库内品质标签文字 .bag-quality 以及弹窗内加工面板 .process-panel 的边框背景、标题说明与加工条目行布局。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6bad6d359e"></a>L59 | `.bag-quality` |  | 4 |
| <a id="u-fabe043942"></a>L60–66 | `.process-panel` |  | 5 |
| <a id="u-d7b53e762f"></a>L67 | `.process-title` |  | 5 |
| <a id="u-59fec891a4"></a>L68 | `.process-note` |  | 4 |
| <a id="u-d929457a30"></a>L69 | `.process-row` |  | 5 |
| <a id="u-a46347934d"></a>L70 | `.process-row:first-of-type` |  | 1 |
| <a id="u-861e217eff"></a>L71 | `.process-copy` |  | 5 |
| <a id="u-ba2a4656c5"></a>L72 | `.process-copy b` |  | 3 |
| <a id="u-17c5922751"></a>L73 | `.process-copy small` |  | 2 |
| <a id="u-139817627e"></a>L74 | `.process-row .btn` |  | 4 |
| <a id="u-8e2d3975be"></a>L75 | `.process-empty` |  | 4 |
| <a id="u-458b53faa5"></a>L77 | `.guide-intro` |  | 4 |
| <a id="u-d999947988"></a>L78–88 | `.loop-strip` |  | 9 |
| <a id="u-2068e0e9f2"></a>L89 | `.loop-node` |  | 6 |
| <a id="u-6071015a47"></a>L90 | `.loop-node b` |  | 4 |
| <a id="u-6ef1a634b0"></a>L91 | `.loop-strip i` |  | 2 |
| <a id="u-e24fe30a87"></a>L92 | `.loop-strip i .icon` |  | 2 |
| <a id="u-7cad269e84"></a>L93 | `.guide-grid` |  | 3 |
| <a id="u-6224bc43dd"></a>L94–101 | `.guide-card` |  | 6 |
| <a id="u-f610b0eab4"></a>L102–112 | `.guide-icon` |  | 9 |
| <a id="u-654c2ac64c"></a>L113 | `.guide-icon .icon` |  | 2 |
| <a id="u-9876399eb7"></a>L114 | `.guide-card-title` |  | 3 |
| <a id="u-3801bd5ef1"></a>L115 | `.guide-card-title b` |  | 3 |
| <a id="u-e2d071908f"></a>L116 | `.guide-card-title span` |  | 8 |
| <a id="u-8f3a8e8092"></a>L117 | `.guide-card p` |  | 4 |
| <a id="u-7ede5204e1"></a>L118 | `.guide-card small` |  | 4 |
| <a id="u-850b1d6523"></a>L119–128 | `.guide-note` |  | 8 |
| <a id="u-5be78ee798"></a>L129 | `.guide-note > .icon` |  | 5 |
| <a id="u-558673e069"></a>L130 | `.guide-note div` |  | 3 |
| <a id="u-0061b26cb3"></a>L131 | `.guide-note b` |  | 3 |
| <a id="u-8a7607aaac"></a>L132 | `.guide-note span` |  | 3 |
| <a id="u-13ecb231c6"></a>L133 | `.guide-actions` |  | 5 |

#### <a id="u-55c8b04816"></a>L135–138 · 游商面板（沿用 process-panel 家族样式）

游商面板细节样式：在加工面板通用样式基础上覆盖游商面板的价格文字金色高亮、出售按钮尺寸和背包物品上的游商收购角标样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a7d3621d42"></a>L136 | `.merchant-panel .process-copy em` |  | 3 |
| <a id="u-4a9c745da8"></a>L137 | `.merchant-panel .process-row .btn` |  | 2 |
| <a id="u-b35b3223a3"></a>L138 | `.bag-merchant-tag` |  | 4 |

### `public/_v024/minigames/pass/farm/css/overview.css` <a id="f-69fe19e06c"></a>

> 总览页样式表（farm/css/overview.css）：定义总览页左右主视觉网格、四时农庄图卡片与地图图钉、天时气候加成卡、右侧今日庄务任务列表（含难度徽章与领赏按钮）及底部四张系统入口卡和循环流程带样式。

- 类型 css · 328 行 · 11,530 字节 · blob `4923d692bd` · 解析：postcss · 索引单元 106

#### <a id="u-3dc0dd0883"></a>L1–10 · (文件开头)

总览页顶部布局样式：定义总览视图标题间距与主视觉网格 .hero-grid（左侧农庄图主区 + 右侧 348px 任务栏）及左列纵向卡片排列。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-043cb3b228"></a>L1 | `.view-overview .view-head` |  | 1 |
| <a id="u-8dade1b9af"></a>L3–8 | `.hero-grid` |  | 4 |
| <a id="u-a05c06cfff"></a>L9 | `.hero-left` |  | 4 |
| <a id="u-6cc4b6ba9e"></a>L10 | `.hero-left .map-card` |  | 1 |

#### <a id="u-7da5ca5a95"></a>L12–118 · v41：天时与经营加成速览（填平 6 任务撑高后的左栏高度） · 第1部分

天时气候卡与农庄地图卡样式段：定义总览页展示天气/季节加成的 .climate-card 胶囊标签与三格加成数值网格，以及四时农庄图卡片 .map-card 的容器高度与定位。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5caef1004d"></a>L13 | `.climate-card` |  | 7 |
| <a id="u-0e67dbdd50"></a>L14 | `.climate-head` |  | 4 |
| <a id="u-9943b76075"></a>L15 | `.climate-head .panel-kicker` |  | 1 |
| <a id="u-2b21bc0766"></a>L16 | `.climate-tags` |  | 2 |
| <a id="u-281fb672a1"></a>L17 | `.climate-pill` |  | 6 |
| <a id="u-6d4246beda"></a>L18 | `.climate-pill.is-weather` |  | 2 |
| <a id="u-e0419fb5da"></a>L19 | `.climate-desc` |  | 4 |
| <a id="u-f2d47d1dc3"></a>L20 | `.climate-grid` |  | 3 |
| <a id="u-384fb5e305"></a>L21 | `.climate-grid span` |  | 7 |
| <a id="u-63f1a494d7"></a>L22 | `.climate-grid em` |  | 4 |
| <a id="u-b71d9dcbb7"></a>L23 | `.climate-grid b` |  | 4 |
| <a id="u-a6c6649cf7"></a>L25–32 | `.map-card` |  | 6 |
| <a id="u-4d3287344f"></a>L33–39 | `.hero-map` |  | 5 |
| <a id="u-026ca77328"></a>L40–47 | `.map-shade` |  | 4 |
| <a id="u-7f5f899314"></a>L48–54 | `.map-head` |  | 5 |
| <a id="u-8733c4e8cb"></a>L55–62 | `.map-kicker` |  | 6 |
| <a id="u-db6ff09ff6"></a>L63–68 | `.map-head h2` |  | 4 |
| <a id="u-d9de038b2c"></a>L69–75 | `.map-head p` |  | 5 |
| <a id="u-db6fe55360"></a>L77–92 | `.map-pin` |  | 14 |
| <a id="u-d620c8d9c2"></a>L93–97 | `.map-pin:hover` |  | 3 |
| <a id="u-55c2f010dc"></a>L98–108 | `.pin-dot` |  | 9 |
| <a id="u-873a0a4fab"></a>L109 | `.pin-dot .icon` |  | 2 |
| <a id="u-8302cc55ff"></a>L110 | `.pin-copy` |  | 3 |
| <a id="u-0016b53b46"></a>L111 | `.pin-copy b` |  | 4 |
| <a id="u-7caf9d5c45"></a>L112 | `.pin-copy em` |  | 3 |
| <a id="u-5c33536086"></a>L113 | `.pin-farm` |  | 2 |
| <a id="u-594876c570"></a>L114 | `.pin-ranch` |  | 2 |
| <a id="u-a800a998dc"></a>L115 | `.pin-pond` |  | 2 |
| <a id="u-7fd9842680"></a>L116 | `.pin-inn` |  | 2 |
| <a id="u-27b1f54dfe"></a>L118 | `.map-caption` |  | 1 |

#### <a id="u-b88384ea51"></a>L120–190 · v41：天时与经营加成速览（填平 6 任务撑高后的左栏高度） · 第2部分

今日庄务任务面板样式段：定义右侧任务面板 .task-panel 的最小高度与弹性纵向排布、面板标题字号以及右上角天气胶囊标签外观。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-04bd4a5f0c"></a>L120–125 | `.task-panel` |  | 4 |
| <a id="u-b6dfc63449"></a>L126 | `.task-head` |  | 4 |
| <a id="u-df9b0c2705"></a>L127 | `.task-panel .panel-title` |  | 1 |
| <a id="u-286df57f76"></a>L128–139 | `.task-weather` |  | 10 |
| <a id="u-75c16b8596"></a>L140 | `.task-weather .icon` |  | 3 |
| <a id="u-f99b15aaf0"></a>L141–147 | `.task-motto` |  | 5 |
| <a id="u-990bc1ebea"></a>L148 | `.task-list` |  | 7 |
| <a id="u-109ad7565d"></a>L149–158 | `.task-item` |  | 8 |
| <a id="u-2db0d66664"></a>L159–168 | `.task-mark` |  | 8 |
| <a id="u-8400bd3265"></a>L169 | `.task-mark .icon` |  | 2 |
| <a id="u-da674bf06c"></a>L170 | `.task-item.is-done .task-mark` |  | 2 |
| <a id="u-696b0ffdba"></a>L171 | `.task-item.is-done .task-copy b` |  | 1 |
| <a id="u-f26e34c734"></a>L172 | `.task-copy` |  | 5 |
| <a id="u-b7d7bdf9ea"></a>L173 | `.task-copy b` |  | 4 |
| <a id="u-bd71b313c6"></a>L174 | `.task-copy small` |  | 2 |
| <a id="u-5c71a22e92"></a>L175 | `.task-count` |  | 4 |
| <a id="u-56a120e6fd"></a>L176 | `.task-count b` |  | 3 |
| <a id="u-63bd48f550"></a>L177 | `.task-count em` |  | 2 |
| <a id="u-596a2fc236"></a>L178–186 | `.task-reward` |  | 7 |
| <a id="u-b89cf1c2cc"></a>L187 | `.task-reward div` |  | 3 |
| <a id="u-6bcb81b68c"></a>L188 | `.task-reward span` |  | 3 |
| <a id="u-8595609d13"></a>L189 | `.task-reward b` |  | 3 |
| <a id="u-e16b36f51c"></a>L190 | `.task-reward .btn` |  | 1 |

#### <a id="u-0b78963802"></a>L192–288 · v41：任务难度徽章 / 单项领赏 · 第1部分

任务难度徽章与系统入口网格样式：为简单/中等/困难三档任务提供不同颜色的难度小标签与领赏按钮布局，并定义底部四个玩法系统入口卡片网格 .system-grid。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7508e9ab47"></a>L193 | `.task-copy b` |  | 3 |
| <a id="u-25e78d3081"></a>L194 | `.task-diff` |  | 8 |
| <a id="u-6e3b6672d1"></a>L195 | `.task-diff-1 .task-diff` |  | 2 |
| <a id="u-52f8649b19"></a>L196 | `.task-diff-2 .task-diff` |  | 2 |
| <a id="u-9e02a2d776"></a>L197 | `.task-diff-3 .task-diff` |  | 2 |
| <a id="u-862a33afe2"></a>L198 | `.task-claim` |  | 4 |
| <a id="u-32f89dc5f3"></a>L199 | `.task-reward-tag` |  | 4 |
| <a id="u-9cab083a8b"></a>L200 | `.task-claimed` |  | 3 |
| <a id="u-6ce58df2e1"></a>L201 | `.task-note` |  | 4 |
| <a id="u-968058e64d"></a>L203–208 | `.system-grid` |  | 4 |
| <a id="u-d172ea9e9d"></a>L209–226 | `.system-card` |  | 14 |
| <a id="u-a446ad668c"></a>L227–236 | `.system-card::after` |  | 8 |
| <a id="u-6389aa42e5"></a>L237–241 | `.system-card:hover` |  | 3 |
| <a id="u-40c6f055b5"></a>L242 | `.tone-farm` |  | 3 |
| <a id="u-be986e769c"></a>L243 | `.tone-ranch` |  | 3 |
| <a id="u-f6d980304f"></a>L244 | `.tone-pond` |  | 3 |
| <a id="u-758e0e06c4"></a>L245 | `.tone-inn` |  | 3 |
| <a id="u-17f2fa4486"></a>L246–255 | `.sys-watermark` |  | 8 |
| <a id="u-5198f6443b"></a>L256 | `.system-card:hover .sys-watermark` |  | 2 |
| <a id="u-89940200c9"></a>L257 | `.sys-top` |  | 4 |
| <a id="u-77a089cdc5"></a>L258–267 | `.sys-icon` |  | 8 |
| <a id="u-12a83148a1"></a>L268 | `.sys-icon .icon` |  | 2 |
| <a id="u-71674cdec7"></a>L269 | `.sys-index` |  | 4 |
| <a id="u-9fe4a47d18"></a>L270 | `.sys-arrow` |  | 2 |
| <a id="u-b3cac3551d"></a>L271 | `.sys-arrow .icon` |  | 2 |
| <a id="u-6403070bbe"></a>L272 | `.sys-title` |  | 3 |
| <a id="u-f2cb45a827"></a>L273 | `.sys-title b` |  | 3 |
| <a id="u-a35787e37e"></a>L274 | `.sys-title small` |  | 3 |
| <a id="u-e26aa2787b"></a>L275 | `.sys-desc` |  | 4 |
| <a id="u-f5562bc149"></a>L276 | `.sys-meta` |  | 3 |
| <a id="u-de7213085d"></a>L277–287 | `.sys-status` |  | 9 |
| <a id="u-83bb41fd90"></a>L288 | `.sys-status i` |  | 6 |

#### <a id="u-a4c0087d31"></a>L290–328 · v41：任务难度徽章 / 单项领赏 · 第2部分

底部玩法循环提示横带样式：定义总览页底部的循环玩法说明条 .loop-band（三栏网格布局、圆角细金边框与柔和径向底光）和左侧标题区样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-550972368b"></a>L290–302 | `.loop-band` |  | 9 |
| <a id="u-7ac023576b"></a>L303 | `.loop-band-title` |  | 3 |
| <a id="u-47cae599e4"></a>L304 | `.loop-band-title .panel-kicker` |  | 1 |
| <a id="u-494e299d73"></a>L305 | `.loop-band-title b` |  | 3 |
| <a id="u-aa1209d644"></a>L306 | `.loop-flow` |  | 5 |
| <a id="u-728cb31d31"></a>L307–316 | `.loop-step` |  | 8 |
| <a id="u-375f279e46"></a>L317 | `.loop-step i` |  | 4 |
| <a id="u-e1272cb86f"></a>L318 | `.loop-step b` |  | 3 |
| <a id="u-275f7302e7"></a>L319 | `.loop-step em` |  | 3 |
| <a id="u-ab1969b82a"></a>L320 | `.loop-link` |  | 2 |
| <a id="u-f4014d7186"></a>L321 | `.loop-link .icon` |  | 2 |
| <a id="u-fda260ab9e"></a>L322–328 | `.loop-band p` |  | 5 |

### `public/_v024/minigames/pass/farm/css/pond.css` <a id="f-5a470d4c2c"></a>

> 鱼塘页样式表（farm/css/pond.css）：定义鱼塘页三列水塘卡片、水波视觉区、鱼类图标与产量倒计时、水质进度条、撒食/增氧/起网按钮以及右侧鱼苗行和塘口升级面板样式。

- 类型 css · 182 行 · 6,804 字节 · blob `8c221512d9` · 解析：postcss · 索引单元 64

#### <a id="u-8508c7011f"></a>L1–110 · (文件开头) · 第1部分

鱼塘页样式首段：定义鱼塘页左右布局 .pond-layout（主塘区 + 328px 侧栏）与三列鱼塘卡片网格 .pond-grid 的基础排布。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ffc3dec950"></a>L1–6 | `.pond-layout` |  | 4 |
| <a id="u-60490e5ca5"></a>L7 | `.pond-side` |  | 3 |
| <a id="u-4de16c52d2"></a>L8 | `.pond-board .panel-head` |  | 1 |
| <a id="u-20aa46622b"></a>L10–15 | `.pond-grid` |  | 4 |
| <a id="u-43458ac9f5"></a>L16–27 | `.pond-card` |  | 8 |
| <a id="u-0534572198"></a>L28 | `.pond-card:hover` |  | 2 |
| <a id="u-8369236ca9"></a>L29 | `.pond-top` |  | 6 |
| <a id="u-c28f7f2b66"></a>L30 | `.pond-no` |  | 3 |
| <a id="u-c0e65ded3d"></a>L31–41 | `.pond-badge` |  | 9 |
| <a id="u-6d8f432d57"></a>L42–54 | `.pond-water` |  | 8 |
| <a id="u-041c8dad8b"></a>L55–65 | `.pond-water::before` |  | 9 |
| <a id="u-ec883629de"></a>L66–77 | `.pond-water::after` |  | 10 |
| <a id="u-d607533eef"></a>L78–88 | `.water-glint` |  | 9 |
| <a id="u-cd9cb4708e"></a>L89–97 | `.fish-school` |  | 7 |
| <a id="u-1dff1ea7b2"></a>L98–106 | `.school-fish` |  | 7 |
| <a id="u-76bb4c583f"></a>L107 | `.school-fish.f1` |  | 1 |
| <a id="u-bd3688ae54"></a>L108 | `.school-fish.f2` |  | 2 |
| <a id="u-65b8148fbc"></a>L109 | `.school-fish.f3` |  | 2 |
| <a id="u-5a05159507"></a>L110 | `.fish-school-empty` |  | 1 |

#### <a id="u-4369764784"></a>L111–182 · (文件开头) · 第2部分

鱼塘信息卡与水质条样式段：定义鱼塘卡片内标题、产出倒计时文字、进度条以及水质数值条（青绿渐变水条 .water-meter）和底部操作按钮排列。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4147c66285"></a>L111 | `.fish-school-empty .icon` |  | 3 |
| <a id="u-7be97745d9"></a>L113 | `.pond-info` |  | 2 |
| <a id="u-eb5f5a6db8"></a>L114 | `.pond-info h3` |  | 6 |
| <a id="u-6b242712cc"></a>L115 | `.pond-info h3 small` |  | 3 |
| <a id="u-d2de32fe68"></a>L116 | `.pond-info p` |  | 5 |
| <a id="u-3f0596b6de"></a>L117 | `.pond-output` |  | 7 |
| <a id="u-8979451417"></a>L118 | `.pond-output [data-pond-time]` |  | 3 |
| <a id="u-82dac21e56"></a>L119 | `.pond-info > .meter` |  | 2 |
| <a id="u-a31a16ae5b"></a>L120 | `.water-line` |  | 6 |
| <a id="u-8cdf2c9c7b"></a>L121 | `.water-label` |  | 1 |
| <a id="u-7811a5788a"></a>L122 | `.water-meter` |  | 2 |
| <a id="u-1c2873edaa"></a>L123 | `.water-meter > i` |  | 1 |
| <a id="u-ea41e83e3f"></a>L124 | `.water-line b` |  | 4 |
| <a id="u-46b414c48d"></a>L125 | `.pond-actions` |  | 3 |
| <a id="u-8b0b4f953b"></a>L126 | `.pond-actions .btn` |  | 4 |
| <a id="u-39e32c13ac"></a>L127 | `.pond-actions .btn .icon` |  | 2 |
| <a id="u-4cc57de3a9"></a>L129 | `.pond-ready` |  | 2 |
| <a id="u-d7667ab64a"></a>L130 | `.pond-ready .pond-badge` |  | 3 |
| <a id="u-047742a7d6"></a>L131 | `.pond-empty` |  | 3 |
| <a id="u-2655f17df5"></a>L132 | `.pond-water-empty` |  | 1 |
| <a id="u-02a902dc2f"></a>L133 | `.pond-empty .pond-info` |  | 1 |
| <a id="u-632d6034fc"></a>L134 | `.pond-empty .pond-info h3` |  | 2 |
| <a id="u-c5b0f17f41"></a>L135 | `.pond-empty .pond-actions` |  | 1 |
| <a id="u-a99c131c63"></a>L136 | `.pond-empty .pond-actions .btn` |  | 1 |
| <a id="u-bdbde4f4d4"></a>L138 | `.pond-summary` |  | 1 |
| <a id="u-c43ee32fb7"></a>L139 | `.catch-row` |  | 3 |
| <a id="u-a18cdea5dc"></a>L140–152 | `.catch-chip` |  | 11 |
| <a id="u-875f327b51"></a>L153 | `.catch-chip .glyph-token` |  | 4 |
| <a id="u-46ffd18438"></a>L154 | `.catch-chip b` |  | 3 |
| <a id="u-1e883d4af4"></a>L155 | `.catch-chip em` |  | 5 |
| <a id="u-97c266c507"></a>L157 | `.fry-list` |  | 4 |
| <a id="u-fb5753ee44"></a>L158–169 | `.fry-row` |  | 10 |
| <a id="u-f7be254adc"></a>L170 | `.fry-row:hover` |  | 2 |
| <a id="u-3388303085"></a>L171 | `.fry-row.is-selected` |  | 2 |
| <a id="u-26c87d08bb"></a>L172 | `.fry-row.is-locked` |  | 2 |
| <a id="u-e10d796d47"></a>L173 | `.fry-badge` |  | 4 |
| <a id="u-11d37ab8d5"></a>L174 | `.fry-copy` |  | 5 |
| <a id="u-ddc4a2319f"></a>L175 | `.fry-copy b` |  | 3 |
| <a id="u-3fa03127a8"></a>L176 | `.fry-copy small` |  | 2 |
| <a id="u-03fed1f7ac"></a>L177 | `.fry-price` |  | 3 |
| <a id="u-d9e8fc81a4"></a>L179–182 | `@keyframes fishFloat` |  | 2 条子规则 |
| <a id="u-627178056b"></a>L180 | `0%, 100%` | `@keyframes fishFloat` | 1 |
| <a id="u-93f174810c"></a>L181 | `50%` | `@keyframes fishFloat` | 1 |

### `public/_v024/minigames/pass/farm/css/process.css` <a id="f-907c28e674"></a>

> 加工台独立页样式表（farm/css/process.css）：定义加工台双栏网格、顶部规则说明条、正在批量生产卡片与进度流、排队工单列表及高级优先/普通标签胶囊、右侧原料排产卡片行的黑金墨绿视觉。

- 类型 css · 74 行 · 5,084 字节 · blob `edf3c0638f` · 解析：postcss · 索引单元 53

#### <a id="u-2821bb9b43"></a>L1–74 · 加工台独立页面样式：黑金墨绿主题，信息层级清晰

加工台独立页样式首段：定义加工台双栏网格布局 .process-layout、顶部黑金规则说明条 .process-rule-bar 与空闲状态的图标提示块样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a77b1a201a"></a>L2 | `.process-layout` |  | 4 |
| <a id="u-39e661e4a1"></a>L4–9 | `.process-rule-bar` |  | 10 |
| <a id="u-1a67ef29fe"></a>L10 | `.process-rule-bar span::before` |  | 2 |
| <a id="u-7fe8ba2ad4"></a>L12 | `.process-idle` |  | 3 |
| <a id="u-be709c4525"></a>L13 | `.process-idle-ico` |  | 3 |
| <a id="u-a73b67d1a7"></a>L14 | `.process-idle b` |  | 4 |
| <a id="u-768206f849"></a>L15 | `.process-idle p` |  | 3 |
| <a id="u-3a765ab583"></a>L17–20 | `.running-card` |  | 4 |
| <a id="u-262208d184"></a>L21 | `.running-head` |  | 4 |
| <a id="u-cfb0e06480"></a>L22 | `.running-total` |  | 2 |
| <a id="u-c389260089"></a>L24–27 | `.prio-badge` |  | 9 |
| <a id="u-fb3d58cfbf"></a>L28 | `.prio-badge.run` |  | 2 |
| <a id="u-86fe6a6eba"></a>L29 | `.prio-badge.plain` |  | 2 |
| <a id="u-0ebac48f95"></a>L31 | `.running-flow` |  | 5 |
| <a id="u-8ed51ca352"></a>L32 | `.flow-node` |  | 9 |
| <a id="u-eadf97cf86"></a>L33 | `.flow-node b` |  | 2 |
| <a id="u-9948d60cd6"></a>L34 | `.flow-node small` |  | 2 |
| <a id="u-e6edc51619"></a>L35 | `.flow-node.out` |  | 1 |
| <a id="u-875c8f606c"></a>L36 | `.flow-token` |  | 2 |
| <a id="u-2d2d72c8a6"></a>L37 | `.flow-arrow` |  | 2 |
| <a id="u-30b79e9534"></a>L39 | `.process-meter` |  | 4 |
| <a id="u-db702da2b7"></a>L40 | `.process-meter i` |  | 5 |
| <a id="u-5e9777a210"></a>L41 | `.process-line` |  | 8 |
| <a id="u-0942db0b30"></a>L42 | `.process-line b` |  | 2 |
| <a id="u-c85348920e"></a>L43 | `.process-guarantee` |  | 3 |
| <a id="u-8b1995f92f"></a>L45 | `.queue-head` |  | 8 |
| <a id="u-465065351d"></a>L46 | `.queue-head span` |  | 2 |
| <a id="u-9d7ee9b94e"></a>L47 | `.queue-list` |  | 3 |
| <a id="u-b15dea13be"></a>L48 | `.queue-item` |  | 5 |
| <a id="u-4bf1340a35"></a>L49 | `.queue-pos` |  | 10 |
| <a id="u-02a21be95f"></a>L50 | `.queue-main` |  | 2 |
| <a id="u-f4fde4aceb"></a>L51 | `.queue-main b` |  | 3 |
| <a id="u-45a9fbe1d1"></a>L52 | `.queue-main small` |  | 2 |
| <a id="u-60adb1b095"></a>L53 | `.queue-time` |  | 4 |
| <a id="u-77493606a8"></a>L55 | `.process-rec-note` |  | 5 |
| <a id="u-ac16b5c1f1"></a>L56 | `.rec-list` |  | 3 |
| <a id="u-72329e9e5c"></a>L57 | `.rec-row` |  | 2 |
| <a id="u-6c00df3863"></a>L58 | `.rec-row:first-child` |  | 1 |
| <a id="u-9d3e91e850"></a>L59 | `.rec-top` |  | 3 |
| <a id="u-b54128d09a"></a>L60 | `.rec-copy` |  | 2 |
| <a id="u-14b16f2220"></a>L61 | `.rec-copy b` |  | 3 |
| <a id="u-94cc3505fb"></a>L62 | `.rec-copy b em` |  | 4 |
| <a id="u-c331933ef3"></a>L63 | `.rec-copy small` |  | 2 |
| <a id="u-e257027518"></a>L64 | `.rec-tags` |  | 4 |
| <a id="u-30879c6b3a"></a>L65 | `.tag-pill` |  | 5 |
| <a id="u-b8602faadd"></a>L66 | `.tag-pill.p` |  | 3 |
| <a id="u-9c019316c5"></a>L67 | `.tag-pill.f` |  | 3 |
| <a id="u-4a95b71873"></a>L68 | `.tag-pill.n` |  | 2 |
| <a id="u-e98454cfe1"></a>L69 | `.rec-btns` |  | 5 |
| <a id="u-506d517fd6"></a>L70 | `.rec-btns .btn` |  | 2 |
| <a id="u-bd827300a6"></a>L72–74 | `@media (max-width: 960px)` |  | 1 条子规则 |
| <a id="u-9d18450c56"></a>L73 | `.process-layout` | `@media (max-width: 960px)` | 1 |

### `public/_v024/minigames/pass/farm/css/ranch.css` <a id="f-61f80bc776"></a>

> 牧场与合并养殖样式表（farm/css/ranch.css）：定义旧牧场畜栏卡片网格与幼崽商店列表样式，以及合并养殖页（lv- 前缀）陆养与水产混合卡片网格、品种选择行和紧凑高度规则。

- 类型 css · 286 行 · 12,047 字节 · blob `9de91981e7` · 解析：postcss · 索引单元 128

#### <a id="u-522ce8b4dd"></a>L1–110 · (文件开头) · 第1部分

牧场页样式首段：定义牧场页左右网格布局 .ranch-layout（主栏舍区 + 328px 侧栏）与两列畜栏卡片网格 .pen-grid。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ede9f62fba"></a>L1–6 | `.ranch-layout` |  | 4 |
| <a id="u-d72ae43526"></a>L7 | `.ranch-side` |  | 3 |
| <a id="u-0f3f3e26b1"></a>L8 | `.ranch-board .panel-head` |  | 1 |
| <a id="u-71effe6bb2"></a>L10–15 | `.pen-grid` |  | 4 |
| <a id="u-56df72b4ae"></a>L16–29 | `.pen-card` |  | 10 |
| <a id="u-db9d8cc3b9"></a>L30 | `.pen-card:hover` |  | 2 |
| <a id="u-766cd39455"></a>L31 | `.pen-head` |  | 5 |
| <a id="u-ddf2f22d54"></a>L32 | `.pen-no` |  | 3 |
| <a id="u-a40adfcc16"></a>L33–43 | `.pen-badge` |  | 9 |
| <a id="u-54fdbc564d"></a>L44 | `.pen-main` |  | 4 |
| <a id="u-b145ede435"></a>L45–58 | `.pen-art` |  | 10 |
| <a id="u-7a87057c70"></a>L59–65 | `.pen-art::before` |  | 5 |
| <a id="u-379edd134f"></a>L66–74 | `.pen-art .creature-badge` |  | 7 |
| <a id="u-80497e6d12"></a>L75 | `.pen-art .creature-badge::before` |  | 2 |
| <a id="u-94cdafc25b"></a>L76–87 | `.pen-fence` |  | 10 |
| <a id="u-1e3be23afc"></a>L88–98 | `.pen-hay` |  | 9 |
| <a id="u-723c5c8185"></a>L99–105 | `.pen-art-empty` |  | 5 |
| <a id="u-344f0d3823"></a>L106 | `.pen-art-empty .icon` |  | 2 |
| <a id="u-dfe840da7c"></a>L108 | `.pen-info` |  | 2 |
| <a id="u-f89c21bb22"></a>L109 | `.pen-info h3` |  | 3 |
| <a id="u-4297b83d99"></a>L110 | `.pen-info p` |  | 4 |

#### <a id="u-056cf33d34"></a>L111–215 · (文件开头) · 第2部分

畜栏产出与底部操作样式段：定义畜栏卡片内产出数量/倒计时行 .pen-output、进度条以及栏位信息行与底部按钮区的排布。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-aa076b11d5"></a>L111–119 | `.pen-output` |  | 7 |
| <a id="u-9440504616"></a>L120 | `.pen-time` |  | 3 |
| <a id="u-cbbeb28c75"></a>L121 | `.pen-meter` |  | 2 |
| <a id="u-e5f826e341"></a>L122 | `.pen-line` |  | 4 |
| <a id="u-98a7b74d71"></a>L123–131 | `.pen-foot` |  | 7 |
| <a id="u-ae032c0d93"></a>L132–142 | `.pen-clean` |  | 9 |
| <a id="u-5aa104ff5b"></a>L143 | `.pen-clean:hover` |  | 1 |
| <a id="u-28ae0687f6"></a>L144 | `.pen-clean:disabled` |  | 2 |
| <a id="u-3d5f8d9205"></a>L145 | `.pen-clean .icon` |  | 3 |
| <a id="u-f0c21852d4"></a>L146 | `.pen-clean .meter` |  | 4 |
| <a id="u-41cd411ccc"></a>L147 | `.pen-clean .meter b` |  | 1 |
| <a id="u-4082bbe507"></a>L148 | `.pen-actions` |  | 5 |
| <a id="u-cd87ceb4e6"></a>L149 | `.pen-actions .btn` |  | 3 |
| <a id="u-ccb0841246"></a>L150 | `.pen-actions .btn .icon` |  | 2 |
| <a id="u-09c533013d"></a>L151 | `.pen-wait` |  | 5 |
| <a id="u-e2d6465066"></a>L152 | `.pen-wait .icon` |  | 2 |
| <a id="u-22fa162500"></a>L154 | `.pen-ready` |  | 2 |
| <a id="u-6c74871292"></a>L155 | `.pen-ready .pen-badge` |  | 3 |
| <a id="u-0d521f2555"></a>L156 | `.pen-ready .pen-time` |  | 1 |
| <a id="u-abca25e2f5"></a>L157 | `.pen-producing .pen-badge` |  | 3 |
| <a id="u-c92fbf1b4c"></a>L158 | `.pen-hungry` |  | 2 |
| <a id="u-1f216e480f"></a>L159 | `.pen-hungry .pen-badge` |  | 3 |
| <a id="u-23dbf735bb"></a>L160–165 | `.pen-empty` |  | 4 |
| <a id="u-e40f8d06fd"></a>L166 | `.pen-empty .pen-main` |  | 1 |
| <a id="u-864e4ba535"></a>L167 | `.pen-empty .pen-info h3` |  | 2 |
| <a id="u-42deeb2d0a"></a>L168 | `.pen-empty .pen-foot` |  | 1 |
| <a id="u-ce77d61abe"></a>L169 | `.pen-empty-note` |  | 5 |
| <a id="u-a665d69c23"></a>L170 | `.pen-empty-note .icon` |  | 3 |
| <a id="u-0c535956e1"></a>L172 | `.ranch-summary` |  | 1 |
| <a id="u-615614266e"></a>L173 | `.ranch-level` |  | 4 |
| <a id="u-2b8665e9bd"></a>L174 | `.ranch-level b` |  | 3 |
| <a id="u-632bba397c"></a>L175 | `.ranch-level span` |  | 2 |
| <a id="u-7cf855625a"></a>L176–183 | `.ranch-facts` |  | 6 |
| <a id="u-05b2a13ce8"></a>L184 | `.ranch-facts span` |  | 3 |
| <a id="u-bd194d336a"></a>L185 | `.ranch-facts em` |  | 3 |
| <a id="u-ca5247b68b"></a>L186 | `.ranch-facts b` |  | 3 |
| <a id="u-11f4392d2e"></a>L188 | `.stock-list` |  | 4 |
| <a id="u-17f5a03b36"></a>L189–200 | `.stock-row` |  | 10 |
| <a id="u-62cb363a69"></a>L201 | `.stock-row:hover` |  | 2 |
| <a id="u-a786a4ea52"></a>L202 | `.stock-row.is-disabled` |  | 2 |
| <a id="u-5826ce2467"></a>L203 | `.stock-row.is-disabled:hover` |  | 2 |
| <a id="u-5f9d78550f"></a>L204–210 | `.stock-badge` |  | 5 |
| <a id="u-01d09a5596"></a>L211 | `.stock-badge::before` |  | 2 |
| <a id="u-2912baa058"></a>L212 | `.stock-copy` |  | 5 |
| <a id="u-09102b3284"></a>L213 | `.stock-copy b` |  | 3 |
| <a id="u-62dd1c18d3"></a>L214 | `.stock-copy small` |  | 2 |
| <a id="u-e50725a2c4"></a>L215 | `.stock-go` |  | 3 |

#### <a id="u-77f6196f3b"></a>L216–235 · (文件开头) · 第3部分

牧场商店底部与提示卡样式：定义牧场幼崽商店底部说明条 .ranch-shop-foot 以及侧栏提示卡片 .tip-card 的圆角边框与横向图标排版。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-06b6a71d4b"></a>L216–221 | `.ranch-shop-foot` |  | 4 |
| <a id="u-449c06738f"></a>L223–231 | `.tip-card` |  | 7 |
| <a id="u-2980b8bd4a"></a>L232 | `.tip-card > .icon` |  | 4 |
| <a id="u-2828154fdb"></a>L233 | `.tip-card div` |  | 3 |
| <a id="u-9e15ba8724"></a>L234 | `.tip-card b` |  | 3 |
| <a id="u-ae5bae0ee1"></a>L235 | `.tip-card span` |  | 3 |

#### <a id="u-cd28a1fd94"></a>L237–272 · 合并养殖页：统一槽位网格与简洁卡片

合并养殖页卡片网格样式：定义合并后的养殖页布局 .lv-layout、三列槽位网格 .lv-grid、陆畜与鱼池两类卡片的配色区分以及饥饿/可收状态角标颜色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5de64a15a8"></a>L238 | `.lv-layout` |  | 4 |
| <a id="u-4f787b9f37"></a>L239 | `.lv-grid` |  | 4 |
| <a id="u-627b010120"></a>L240 | `.lv-card` |  | 8 |
| <a id="u-b5027f9362"></a>L241 | `.lv-card.pond-card` |  | 2 |
| <a id="u-455d7d90ee"></a>L242 | `.lv-card.lv-empty` |  | 2 |
| <a id="u-1085d93a56"></a>L243 | `.lv-top` |  | 5 |
| <a id="u-039a2b9ae3"></a>L244 | `.lv-kind` |  | 4 |
| <a id="u-f114876285"></a>L245 | `.lv-kind.land` |  | 2 |
| <a id="u-69cf5da492"></a>L246 | `.lv-kind.fish` |  | 2 |
| <a id="u-bf043696fa"></a>L247 | `.lv-badge.is-ready` |  | 2 |
| <a id="u-d0581d8e44"></a>L248 | `.lv-badge.is-hungry` |  | 2 |
| <a id="u-f554a8b7ed"></a>L249 | `.lv-hero` |  | 3 |
| <a id="u-a8e320fd82"></a>L250 | `.lv-art` |  | 3 |
| <a id="u-a8fd7f57f6"></a>L251 | `.lv-title h3` |  | 3 |
| <a id="u-d0cbb58e24"></a>L252 | `.lv-title p` |  | 3 |
| <a id="u-afaea9d5ec"></a>L253 | `.lv-meter` |  | 3 |
| <a id="u-c8016f9b42"></a>L254 | `.lv-meter .meter` |  | 1 |
| <a id="u-b9f393ba9d"></a>L255 | `.lv-meter span` |  | 5 |
| <a id="u-d0a807070b"></a>L256 | `.lv-sub` |  | 2 |
| <a id="u-2903fef3bb"></a>L257 | `.lv-actions` |  | 3 |
| <a id="u-75624e5cdd"></a>L258 | `.lv-actions .btn:first-child` |  | 1 |
| <a id="u-4f878d7518"></a>L259 | `.lv-empty-copy b` |  | 2 |
| <a id="u-70cb87914c"></a>L260 | `.lv-empty-copy p` |  | 3 |
| <a id="u-0d9762d607"></a>L261 | `.lv-stats` |  | 4 |
| <a id="u-03ad274d94"></a>L262 | `.lv-stat` |  | 4 |
| <a id="u-d99c869675"></a>L263 | `.lv-stat b` |  | 3 |
| <a id="u-2990cd9d6e"></a>L264 | `.lv-stat small` |  | 2 |
| <a id="u-55c4dd7032"></a>L265 | `.lv-mt` |  | 1 |
| <a id="u-3b7c68194b"></a>L266 | `.lv-simplify-note` |  | 5 |
| <a id="u-f13777a0d2"></a>L267 | `.lv-buy-group` |  | 1 |
| <a id="u-1e9211bd1c"></a>L268 | `.lv-group-title` |  | 4 |
| <a id="u-66a50a5e8a"></a>L269 | `.lv-expand-row` |  | 3 |
| <a id="u-3d87a3d455"></a>L270 | `.lv-expand-row .btn` |  | 1 |
| <a id="u-9ce9181409"></a>L271 | `@media (max-width: 1280px)` |  | 1 条子规则 |
| <a id="u-7842c12876"></a>L271 | `.lv-grid` | `@media (max-width: 1280px)` | 1 |
| <a id="u-a1cf868474"></a>L272 | `@media (max-width: 960px)` |  | 1 条子规则 |
| <a id="u-ad09ab7b16"></a>L272 | `.lv-layout` | `@media (max-width: 960px)` | 1 |

#### <a id="u-f669451c91"></a>L274–286 · 合并养殖页精修：卡片高度自然紧凑，不被旧牧场/鱼塘 min-height 撑高

合并养殖页精修样式：取消卡片旧最小高度限制使其自然紧凑包裹，并定义品种选择行 .lv-opt 的悬停、选中高亮与禁用半透明状态及价格文字样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-945da6dac2"></a>L275 | `.lv-grid` |  | 1 |
| <a id="u-dc24061814"></a>L276 | `.lv-grid .lv-card, .lv-grid .pen-card, .lv-grid .pond-card, .lv-card.lv-empty` |  | 5 |
| <a id="u-69c2e92c60"></a>L277 | `.lv-card .lv-actions` |  | 1 |
| <a id="u-a63894f3ec"></a>L278 | `.lv-opt` |  | 11 |
| <a id="u-c0b3601e93"></a>L279 | `.lv-opt:hover:not([disabled])` |  | 2 |
| <a id="u-1d9883c6e1"></a>L280 | `.lv-opt.is-selected` |  | 2 |
| <a id="u-5a416bfa33"></a>L281 | `.lv-opt[disabled]` |  | 2 |
| <a id="u-e988db4f67"></a>L282 | `.lv-opt-ico` |  | 3 |
| <a id="u-c94edc60cb"></a>L283 | `.lv-opt-txt` |  | 5 |
| <a id="u-570b3c3731"></a>L284 | `.lv-opt-txt b` |  | 3 |
| <a id="u-f4162d787e"></a>L285 | `.lv-opt-txt small` |  | 3 |
| <a id="u-00aa77a697"></a>L286 | `.lv-opt-price` |  | 4 |

### `public/_v024/minigames/pass/farm/css/responsive.css` <a id="f-ea88775ab2"></a>

> 农庄响应式断点样式表（farm/css/responsive.css）：包含 1260/1100/960/720/420px 等多档媒体查询——在平板与手机上把左侧栏移到底部横向导航、压缩顶栏与网格列数、调整菜单内滚和字号以保证小屏不溢出。

- 类型 css · 235 行 · 10,674 字节 · blob `e541a91d18` · 解析：postcss · 索引单元 188

#### <a id="u-2eaac47b46"></a>L1–52 · (文件开头) · 第1部分

响应式断点样式首段：针对 1260px、1100px、960px 三档屏幕宽度收窄顶栏与品牌宽度、隐藏中央状态条，并在平板宽度下把左侧导航改为底部横向栏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2daaabf8c1"></a>L1–4 | `@media (max-width: 1260px)` |  | 2 条子规则 |
| <a id="u-deb467eccd"></a>L2 | `.brand` | `@media (max-width: 1260px)` | 1 |
| <a id="u-47750c0ecd"></a>L3 | `.topbar-center` | `@media (max-width: 1260px)` | 1 |
| <a id="u-4e6f2889f0"></a>L6–10 | `@media (max-width: 1100px)` |  | 3 条子规则 |
| <a id="u-825e58aef9"></a>L7 | `.topbar-center` | `@media (max-width: 1100px)` | 1 |
| <a id="u-6a3b0733f9"></a>L8 | `.hero-grid` | `@media (max-width: 1100px)` | 1 |
| <a id="u-1706c0e6e9"></a>L9 | `.system-card` | `@media (max-width: 1100px)` | 1 |
| <a id="u-26097fb7ef"></a>L12–52 | `@media (max-width: 960px)` |  | 20 条子规则 |
| <a id="u-6b70bb00b3"></a>L13 | `:root` | `@media (max-width: 960px)` | 2 |
| <a id="u-bcb96406ed"></a>L14 | `.topbar` | `@media (max-width: 960px)` | 2 |
| <a id="u-edeca0965c"></a>L15 | `.brand` | `@media (max-width: 960px)` | 1 |
| <a id="u-9703e7471a"></a>L16–30 | `.rail` | `@media (max-width: 960px)` | 13 |
| <a id="u-4563014c1f"></a>L31 | `.rail-nav` | `@media (max-width: 960px)` | 4 |
| <a id="u-17368b9c1c"></a>L32 | `.rail-item` | `@media (max-width: 960px)` | 6 |
| <a id="u-894301803b"></a>L33 | `.rail-ico .icon` | `@media (max-width: 960px)` | 2 |
| <a id="u-0b600e9eff"></a>L34 | `.rail-item.is-active::before` | `@media (max-width: 960px)` | 6 |
| <a id="u-45291622e4"></a>L35 | `.rail-foot` | `@media (max-width: 960px)` | 1 |
| <a id="u-27104c0da3"></a>L36–41 | `.workspace` | `@media (max-width: 960px)` | 4 |
| <a id="u-891293f59a"></a>L42 | `.farm-layout, .ranch-layout, .pond-layout, .inn-layout` | `@media (max-width: 960px)` | 1 |
| <a id="u-8f985137e6"></a>L43 | `.farm-side, .ranch-side, .pond-side, .inn-side` | `@media (max-width: 960px)` | 3 |
| <a id="u-1864a81ba1"></a>L44 | `.farm-notes, .ranch-side .tip-card, .pond-side .tip-card` | `@media (max-width: 960px)` | 1 |
| <a id="u-d4a3ee0bfa"></a>L45 | `.hero-grid` | `@media (max-width: 960px)` | 1 |
| <a id="u-8f55f4e914"></a>L46 | `.task-panel` | `@media (max-width: 960px)` | 1 |
| <a id="u-99a596440f"></a>L47 | `.system-grid` | `@media (max-width: 960px)` | 1 |
| <a id="u-d04a3eec19"></a>L48 | `.profile-copy` | `@media (max-width: 960px)` | 1 |
| <a id="u-bcf75b10e5"></a>L49 | `.top-profile` | `@media (max-width: 960px)` | 1 |
| <a id="u-dd8f027a70"></a>L50 | `.inn-slots` | `@media (max-width: 960px)` | 1 |
| <a id="u-ec1faa86d2"></a>L51 | `.guest-figure` | `@media (max-width: 960px)` | 1 |

#### <a id="u-de55e81f8d"></a>L54–183 · (文件开头) · 第2部分

中小屏综合响应式规则：在不超过 720px 宽度下进一步压缩顶栏按钮与品牌尺寸、隐藏副标题与部分文字标签、单列显示气候信息并收紧操作区间距。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b086e68d78"></a>L54–183 | `@media (max-width: 720px)` |  | 110 条子规则 |
| <a id="u-242b8e2792"></a>L55 | `.topbar` | `@media (max-width: 720px)` | 2 |
| <a id="u-2cca6aeb04"></a>L56 | `.brand` | `@media (max-width: 720px)` | 1 |
| <a id="u-fc2c24d2d0"></a>L57 | `.brand-mark` | `@media (max-width: 720px)` | 4 |
| <a id="u-15698e71b7"></a>L58 | `.brand-copy b` | `@media (max-width: 720px)` | 1 |
| <a id="u-b4bbfe72b7"></a>L59 | `.brand-copy small` | `@media (max-width: 720px)` | 1 |
| <a id="u-c77e28091a"></a>L60 | `.top-btn` | `@media (max-width: 720px)` | 1 |
| <a id="u-a87f149800"></a>L61 | `.top-btn em` | `@media (max-width: 720px)` | 1 |
| <a id="u-b5db585de0"></a>L62 | `.climate-grid` | `@media (max-width: 720px)` | 1 |
| <a id="u-0063384a7d"></a>L63 | `.climate-card` | `@media (max-width: 720px)` | 1 |
| <a id="u-8ceda2993f"></a>L64 | `.fullscreen-btn` | `@media (max-width: 720px)` | 2 |
| <a id="u-ded7c3d452"></a>L65 | `.fullscreen-btn .icon` | `@media (max-width: 720px)` | 2 |
| <a id="u-121aefb8a1"></a>L66 | `.top-profile` | `@media (max-width: 720px)` | 1 |
| <a id="u-98137237e7"></a>L67 | `.top-coin` | `@media (max-width: 720px)` | 2 |
| <a id="u-f18b29a401"></a>L68 | `.top-coin-label` | `@media (max-width: 720px)` | 1 |
| <a id="u-b0f77a7dd6"></a>L69 | `.topbar-actions` | `@media (max-width: 720px)` | 1 |
| <a id="u-73ba25df74"></a>L70 | `.top-badge` | `@media (max-width: 720px)` | 2 |
| <a id="u-be5774606f"></a>L71 | `.workspace` | `@media (max-width: 720px)` | 1 |
| <a id="u-f99b5b98dd"></a>L72 | `.view-head` | `@media (max-width: 720px)` | 4 |
| <a id="u-70fb335b7d"></a>L73 | `.page-title` | `@media (max-width: 720px)` | 1 |
| <a id="u-64186a3a65"></a>L74 | `.page-sub` | `@media (max-width: 720px)` | 2 |
| <a id="u-4ad9edbb97"></a>L75 | `.eyebrow` | `@media (max-width: 720px)` | 3 |
| <a id="u-7a73165682"></a>L76 | `.head-stats` | `@media (max-width: 720px)` | 3 |
| <a id="u-2975dec642"></a>L77 | `.stat-chip` | `@media (max-width: 720px)` | 4 |
| <a id="u-eb465eea51"></a>L78 | `.stat-chip em` | `@media (max-width: 720px)` | 1 |
| <a id="u-8ae2b25a51"></a>L79 | `.stat-chip b` | `@media (max-width: 720px)` | 1 |
| <a id="u-7a1860fee0"></a>L80 | `.title-seal` | `@media (max-width: 720px)` | 2 |
| <a id="u-91b1c6d2cb"></a>L82 | `.map-card` | `@media (max-width: 720px)` | 3 |
| <a id="u-a4d848871e"></a>L83 | `.map-head` | `@media (max-width: 720px)` | 2 |
| <a id="u-52ae38a24c"></a>L84 | `.map-head h2` | `@media (max-width: 720px)` | 1 |
| <a id="u-8b78db7126"></a>L85 | `.map-head p` | `@media (max-width: 720px)` | 2 |
| <a id="u-5fd18b03fa"></a>L86 | `.map-pin` | `@media (max-width: 720px)` | 2 |
| <a id="u-7ef0dec2cc"></a>L87 | `.pin-dot` | `@media (max-width: 720px)` | 2 |
| <a id="u-b41002f524"></a>L88 | `.pin-dot .icon` | `@media (max-width: 720px)` | 2 |
| <a id="u-22256e4404"></a>L89 | `.pin-copy b` | `@media (max-width: 720px)` | 2 |
| <a id="u-55c70dcb90"></a>L90 | `.pin-copy em` | `@media (max-width: 720px)` | 1 |
| <a id="u-e1ab50e197"></a>L91 | `.pin-farm` | `@media (max-width: 720px)` | 2 |
| <a id="u-f9c3674e48"></a>L92 | `.pin-ranch` | `@media (max-width: 720px)` | 2 |
| <a id="u-019cb00ed5"></a>L93 | `.pin-pond` | `@media (max-width: 720px)` | 2 |
| <a id="u-ce58ca0dae"></a>L94 | `.pin-inn` | `@media (max-width: 720px)` | 2 |
| <a id="u-462d7a019e"></a>L95 | `.map-caption` | `@media (max-width: 720px)` | 1 |
| <a id="u-e8715b487d"></a>L96 | `.task-panel` | `@media (max-width: 720px)` | 2 |
| <a id="u-89db143e6d"></a>L97 | `.task-panel .panel-title` | `@media (max-width: 720px)` | 1 |
| <a id="u-d9f994f832"></a>L98 | `.system-grid` | `@media (max-width: 720px)` | 2 |
| <a id="u-739e99922f"></a>L99 | `.system-card` | `@media (max-width: 720px)` | 3 |
| <a id="u-214aa68cd2"></a>L100 | `.sys-title b` | `@media (max-width: 720px)` | 1 |
| <a id="u-94777e046a"></a>L101 | `.sys-desc` | `@media (max-width: 720px)` | 1 |
| <a id="u-2325513f17"></a>L102 | `.sys-meta` | `@media (max-width: 720px)` | 2 |
| <a id="u-8c5d66f12a"></a>L103 | `.sys-status` | `@media (max-width: 720px)` | 1 |
| <a id="u-47869dae40"></a>L104 | `.sys-watermark` | `@media (max-width: 720px)` | 2 |
| <a id="u-84930f88ed"></a>L106 | `.panel` | `@media (max-width: 720px)` | 1 |
| <a id="u-d8b735de89"></a>L107 | `.panel-head` | `@media (max-width: 720px)` | 3 |
| <a id="u-6da355f768"></a>L108 | `.panel-title` | `@media (max-width: 720px)` | 1 |
| <a id="u-cb7fb7cd7d"></a>L109 | `.panel-actions` | `@media (max-width: 720px)` | 1 |
| <a id="u-2839e3d56a"></a>L110 | `.panel-actions .btn` | `@media (max-width: 720px)` | 1 |
| <a id="u-6598d420ab"></a>L112 | `.farm-layout, .ranch-layout, .pond-layout, .inn-layout` | `@media (max-width: 720px)` | 3 |
| <a id="u-73f293f747"></a>L113 | `.farm-side, .ranch-side, .pond-side, .inn-side` | `@media (max-width: 720px)` | 4 |
| <a id="u-3814c6c3e1"></a>L114 | `.farm-side` | `@media (max-width: 720px)` | 1 |
| <a id="u-3ea4edb1d2"></a>L115 | `.seeds-panel` | `@media (max-width: 720px)` | 1 |
| <a id="u-7469f6b92a"></a>L116 | `.farm-board` | `@media (max-width: 720px)` | 1 |
| <a id="u-cc87b27460"></a>L117 | `.farm-notes` | `@media (max-width: 720px)` | 1 |
| <a id="u-d3400df0a9"></a>L118 | `.plot-grid` | `@media (max-width: 720px)` | 3 |
| <a id="u-3693c36f8e"></a>L119 | `.plot` | `@media (max-width: 720px)` | 2 |
| <a id="u-dfcb39d58f"></a>L120 | `.plot-art::before` | `@media (max-width: 720px)` | 1 |
| <a id="u-27189fdeb9"></a>L121 | `.plot-art::after` | `@media (max-width: 720px)` | 1 |
| <a id="u-f05ba4d371"></a>L122 | `.plot-crop .glyph-token` | `@media (max-width: 720px)` | 3 |
| <a id="u-4f0758b3e5"></a>L123 | `.farm-board-foot, .pond-board-foot, .ranch-board-foot` | `@media (max-width: 720px)` | 4 |
| <a id="u-06fd6cd9ae"></a>L124 | `.seed-grid` | `@media (max-width: 720px)` | 1 |
| <a id="u-89db2758e3"></a>L125 | `.seed-card` | `@media (max-width: 720px)` | 1 |
| <a id="u-165dadfada"></a>L126 | `.seed-copy small` | `@media (max-width: 720px)` | 1 |
| <a id="u-ffd6d9933b"></a>L127 | `.seeds-foot` | `@media (max-width: 720px)` | 1 |
| <a id="u-1d50f8b02f"></a>L129 | `.pen-grid` | `@media (max-width: 720px)` | 2 |
| <a id="u-c87fe57289"></a>L130 | `.pen-card` | `@media (max-width: 720px)` | 1 |
| <a id="u-65d9b4a0ef"></a>L131 | `.pen-art` | `@media (max-width: 720px)` | 2 |
| <a id="u-5c2e74c965"></a>L132 | `.pen-art .creature-badge` | `@media (max-width: 720px)` | 3 |
| <a id="u-8336ba7c6f"></a>L133 | `.ranch-board .panel-head, .pond-board .panel-head, .inn-stage-panel .panel-head` | `@media (max-width: 720px)` | 1 |
| <a id="u-dad7b2a45d"></a>L135 | `.pond-grid` | `@media (max-width: 720px)` | 3 |
| <a id="u-5e262e07e5"></a>L136 | `.pond-card` | `@media (max-width: 720px)` | 1 |
| <a id="u-d6de1aaef5"></a>L137 | `.pond-water` | `@media (max-width: 720px)` | 1 |
| <a id="u-8c3f801696"></a>L138 | `.pond-actions` | `@media (max-width: 720px)` | 1 |
| <a id="u-e1ef7fbbb1"></a>L140 | `.inn-stage` | `@media (max-width: 720px)` | 5 |
| <a id="u-1f6277e886"></a>L141 | `.inn-scene-svg, .inn-stage::after` | `@media (max-width: 720px)` | 1 |
| <a id="u-5713b59620"></a>L142 | `.inn-stage-head` | `@media (max-width: 720px)` | 2 |
| <a id="u-97d4c799e5"></a>L143 | `.inn-stage-head b` | `@media (max-width: 720px)` | 1 |
| <a id="u-c465941d62"></a>L144 | `.inn-slots` | `@media (max-width: 720px)` | 6 |
| <a id="u-151f37f61e"></a>L145–156 | `.guest-slot:not(.guest-empty)` | `@media (max-width: 720px)` | 10 |
| <a id="u-9182df637a"></a>L157 | `.guest-bubble` | `@media (max-width: 720px)` | 8 |
| <a id="u-a66a4089e2"></a>L158 | `.guest-bubble::after` | `@media (max-width: 720px)` | 1 |
| <a id="u-1b43164afe"></a>L159 | `.guest-order` | `@media (max-width: 720px)` | 2 |
| <a id="u-eae8d434c5"></a>L160 | `.guest-figure` | `@media (max-width: 720px)` | 4 |
| <a id="u-043f326a0e"></a>L161 | `.guest-img` | `@media (max-width: 720px)` | 2 |
| <a id="u-f5625df347"></a>L162 | `.guest-foot` | `@media (max-width: 720px)` | 5 |
| <a id="u-90361f6c98"></a>L163 | `.guest-empty` | `@media (max-width: 720px)` | 1 |
| <a id="u-c8d775f439"></a>L164 | `.guest-slot.guest-empty` | `@media (max-width: 720px)` | 3 |
| <a id="u-c24a2f2477"></a>L165 | `.guest-foot .btn` | `@media (max-width: 720px)` | 1 |
| <a id="u-ed8ebfb296"></a>L166 | `.menu-grid` | `@media (max-width: 720px)` | 2 |
| <a id="u-c040355586"></a>L167 | `.menu-item` | `@media (max-width: 720px)` | 1 |
| <a id="u-8819da1500"></a>L168 | `.menu-copy b` | `@media (max-width: 720px)` | 1 |
| <a id="u-071241871a"></a>L170 | `.guide-grid` | `@media (max-width: 720px)` | 1 |
| <a id="u-a63556bdc3"></a>L171 | `.dialog-wrap` | `@media (max-width: 720px)` | 2 |
| <a id="u-1d51659c9d"></a>L172 | `.dialog` | `@media (max-width: 720px)` | 3 |
| <a id="u-8ca0886bd7"></a>L173 | `.dialog-head` | `@media (max-width: 720px)` | 1 |
| <a id="u-4e0fa02b00"></a>L174 | `.dialog-title` | `@media (max-width: 720px)` | 1 |
| <a id="u-9db81cf77e"></a>L175 | `.dialog-body` | `@media (max-width: 720px)` | 1 |
| <a id="u-01f5268747"></a>L176 | `.dialog-close` | `@media (max-width: 720px)` | 2 |
| <a id="u-a9ae11c7f7"></a>L177 | `.loop-strip` | `@media (max-width: 720px)` | 2 |
| <a id="u-f513702aaa"></a>L178 | `.loop-node` | `@media (max-width: 720px)` | 1 |
| <a id="u-3661e18dda"></a>L179 | `.guide-actions` | `@media (max-width: 720px)` | 1 |
| <a id="u-41c3624462"></a>L180 | `.sheet` | `@media (max-width: 720px)` | 1 |
| <a id="u-89bcca021a"></a>L181 | `.sheet-head` | `@media (max-width: 720px)` | 1 |
| <a id="u-ce129f5fde"></a>L182 | `.sheet-body` | `@media (max-width: 720px)` | 1 |

#### <a id="u-ff31ec03ba"></a>L185–191 · (文件开头) · 第3部分

超窄手机适配规则（不超过 420px）：压缩顶栏金币字号、把系统入口网格改为单列并调小卡片最小高度与背景水印字号。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-cd3985dbd6"></a>L185–191 | `@media (max-width: 420px)` |  | 5 条子规则 |
| <a id="u-9da09e2276"></a>L186 | `.top-coin b` | `@media (max-width: 420px)` | 1 |
| <a id="u-a195bb61e2"></a>L187 | `.system-grid` | `@media (max-width: 420px)` | 1 |
| <a id="u-771508df0a"></a>L188 | `.system-card` | `@media (max-width: 420px)` | 1 |
| <a id="u-6b63ccf04a"></a>L189 | `.sys-watermark` | `@media (max-width: 420px)` | 2 |
| <a id="u-e21735c686"></a>L190 | `.map-head p` | `@media (max-width: 420px)` | 1 |

#### <a id="u-82a4bb3e90"></a>L193–235 · 手机端客栈适配：大字号、不挤压、长栏可横滑、UI 整齐

手机端导航横滑与客栈菜单适配：在窄屏下让左侧导航变为横向可滑按钮条，工作区禁止横向溢出，菜单网格改为单列内滚并放大菜品文字与行高。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0d4abedfd9"></a>L194–198 | `@media (max-width: 960px)` |  | 3 条子规则 |
| <a id="u-4dfee81efc"></a>L195 | `.rail-nav` | `@media (max-width: 960px)` | 3 |
| <a id="u-fc8be09c7c"></a>L196 | `.rail-nav::-webkit-scrollbar` | `@media (max-width: 960px)` | 1 |
| <a id="u-d0324bde1b"></a>L197 | `.rail-item` | `@media (max-width: 960px)` | 4 |
| <a id="u-616a69fb47"></a>L199–220 | `@media (max-width: 720px)` |  | 20 条子规则 |
| <a id="u-8be3bf1532"></a>L200 | `.workspace` | `@media (max-width: 720px)` | 1 |
| <a id="u-dedb1a7104"></a>L201 | `.topbar` | `@media (max-width: 720px)` | 3 |
| <a id="u-3e18f76a76"></a>L202 | `.topbar .brand` | `@media (max-width: 720px)` | 1 |
| <a id="u-529c3085e4"></a>L203 | `.topbar .topbar-actions` | `@media (max-width: 720px)` | 1 |
| <a id="u-9f5a5526c5"></a>L204 | `.guest-order` | `@media (max-width: 720px)` | 2 |
| <a id="u-32a1be8e73"></a>L205 | `.menu-grid` | `@media (max-width: 720px)` | 4 |
| <a id="u-bd434c3330"></a>L206 | `.menu-item` | `@media (max-width: 720px)` | 1 |
| <a id="u-f4cdedf727"></a>L207 | `.menu-copy b` | `@media (max-width: 720px)` | 1 |
| <a id="u-fd77f2fc8b"></a>L208 | `.menu-copy em, .menu-copy small, .menu-copy .menu-state` | `@media (max-width: 720px)` | 1 |
| <a id="u-cd95f9b9a3"></a>L209 | `.menu-note, .batch-note, .batch-idle p, .batch-done p, .rating-line, .rating-facts, .upgrade-req` | `@media (max-width: 720px)` | 1 |
| <a id="u-622138c3d8"></a>L210 | `.panel-title` | `@media (max-width: 720px)` | 1 |
| <a id="u-6c060d4751"></a>L211 | `.panel-kicker` | `@media (max-width: 720px)` | 1 |
| <a id="u-17acbf9e4e"></a>L212 | `.dish-pick` | `@media (max-width: 720px)` | 2 |
| <a id="u-ed0b00ca75"></a>L213 | `.guest-foot .btn` | `@media (max-width: 720px)` | 1 |
| <a id="u-9692f827e8"></a>L214 | `.guest-foot .patience` | `@media (max-width: 720px)` | 1 |
| <a id="u-e0f0b2bfa5"></a>L215 | `.guest-foot .patience b` | `@media (max-width: 720px)` | 1 |
| <a id="u-ccc636edf0"></a>L216 | `.bag-row .btn, .process-row .btn` | `@media (max-width: 720px)` | 2 |
| <a id="u-389b67fc59"></a>L217 | `.process-copy b, .bag-copy b` | `@media (max-width: 720px)` | 1 |
| <a id="u-0c204f2c7f"></a>L218 | `.process-copy small, .bag-copy small` | `@media (max-width: 720px)` | 1 |
| <a id="u-6b192e59ab"></a>L219 | `.filter-tabs` | `@media (max-width: 720px)` | 2 |
| <a id="u-048c9d30a6"></a>L222–234 | `@media (max-width: 720px)` |  | 11 条子规则 |
| <a id="u-21f5400069"></a>L223 | `.lv-grid` | `@media (max-width: 720px)` | 3 |
| <a id="u-099fda72a0"></a>L224 | `.lv-card` | `@media (max-width: 720px)` | 2 |
| <a id="u-90b2d71045"></a>L225 | `.lv-title h3` | `@media (max-width: 720px)` | 1 |
| <a id="u-2613f7e855"></a>L226 | `.lv-sub, .lv-meter span` | `@media (max-width: 720px)` | 1 |
| <a id="u-ec926f11a4"></a>L227 | `.process-rule-bar` | `@media (max-width: 720px)` | 2 |
| <a id="u-a233583b96"></a>L228 | `.running-flow` | `@media (max-width: 720px)` | 1 |
| <a id="u-834954518c"></a>L229 | `.flow-node` | `@media (max-width: 720px)` | 2 |
| <a id="u-a718d8d440"></a>L230 | `.flow-node b` | `@media (max-width: 720px)` | 1 |
| <a id="u-11892f9f06"></a>L231 | `.queue-item` | `@media (max-width: 720px)` | 1 |
| <a id="u-b576685ca9"></a>L232 | `.rec-btns .btn` | `@media (max-width: 720px)` | 2 |
| <a id="u-5a59b46e27"></a>L233 | `.guest-drink-req` | `@media (max-width: 720px)` | 1 |
| <a id="u-3f7d59bde6"></a>L235 | `@media (max-width: 430px)` |  | 1 条子规则 |
| <a id="u-5c1ee8f147"></a>L235 | `.lv-grid` | `@media (max-width: 430px)` | 1 |

### `public/_v024/minigames/pass/farm/css/ui-refresh.css` <a id="f-b549fb529d"></a>

> 界面收口重构覆盖样式表（farm/css/ui-refresh.css）：最后加载的最高优先级覆盖层，统一实现任务/菜单面板头尾固定与清单独立内滚、恢复细金滚动条与滑动提示胶囊、客栈出餐舞台桌面三栏对齐不越底线（1024px 以下改自然文档流）及底注文字完整显示。

- 类型 css · 419 行 · 14,600 字节 · blob `b1d2db6b42` · 解析：postcss · 索引单元 114
- 引用：[`public/_v024/minigames/pass/farm/css/farm-compact.css`](#f-8787db2a5a)

#### <a id="u-bc230761a3"></a>L1–7 · 界面收口与清单滑动重构（最后加载，统一覆盖旧面板规则）： * 1) 任务模块 / 今日菜单模块：头部固定 + 清单框内独立滚动 + 底部栏…

农庄界面收口重构样式表的头部注释说明：概述该文件作为最后加载层统一覆盖的三件事——任务与菜单面板头尾固定内部独立滚动、客栈三栏舞台对齐不越底线（1024px 以下改自然文档流）以及恢复细金滚动条并加滑动提示。

#### <a id="u-9b73531b4b"></a>L9–46 · ── 1. 细金滚动条（覆盖 farm-compact.css 的全局隐藏规则） ──

细金滚动条恢复规则：针对任务列表、菜单网格与选菜器等滚动容器重新启用细滚动条（覆盖手机紧凑样式里的全局隐藏），并在 WebKit 内核显示 5px 细金滚动条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1f4926ba57"></a>L10–14 | `.task-list, .menu-grid, .picker-group, .queue-list, .rec-list, .bag-list` |  | 3 |
| <a id="u-63a6955d38"></a>L15–24 | `.task-list::-webkit-scrollbar, .menu-grid::-webkit-scrollbar, .picker-group::-webkit-scrollbar, .queue-list::-webkit-scrollbar, .rec-list::-webkit-scrollbar, .bag-list::-webkit-scrollbar` |  | 3 |
| <a id="u-ff0880c26a"></a>L25–33 | `.task-list::-webkit-scrollbar-track, .menu-grid::-webkit-scrollbar-track, .picker-group::-webkit-scrollbar-track, .queue-list::-webkit-scrollbar-track, .rec-list::-webkit-scrollbar-track, .bag-list::-webkit-scrollbar-track` |  | 2 |
| <a id="u-2eb843f355"></a>L34–42 | `.task-list::-webkit-scrollbar-thumb, .menu-grid::-webkit-scrollbar-thumb, .picker-group::-webkit-scrollbar-thumb, .queue-list::-webkit-scrollbar-thumb, .rec-list::-webkit-scrollbar-thumb, .bag-list::-webkit-scrollbar-thumb` |  | 2 |
| <a id="u-feeb4ab3a6"></a>L43–46 | `.task-list::-webkit-scrollbar-thumb:hover, .menu-grid::-webkit-scrollbar-thumb:hover` |  | 1 |

#### <a id="u-aee01e9db2"></a>L48–120 · ── 2. 任务模块（今日庄务）：固定头尾 + 清单独立内滚 ──

任务面板头尾固定内滚规则：定义任务面板为带最大高度的弹性纵向列，固定顶部标题与底部说明，中间任务清单容器独立纵向滚动以吸收多余内容。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ca137cfe25"></a>L49–56 | `.task-panel` |  | 6 |
| <a id="u-c9ea144223"></a>L57 | `.task-panel .task-head` |  | 2 |
| <a id="u-d6b3d06c2a"></a>L58 | `.task-panel .panel-title` |  | 1 |
| <a id="u-117661eb1d"></a>L59–62 | `.task-panel .task-motto` |  | 7 |
| <a id="u-542fc9c0ca"></a>L63–74 | `.task-list-wrap` |  | 10 |
| <a id="u-6f291c41bf"></a>L75–83 | `.task-panel .task-list` |  | 7 |
| <a id="u-377b76dba3"></a>L84–93 | `.task-list-wrap::after, .menu-list-wrap::after` |  | 9 |
| <a id="u-aa0e10e443"></a>L94–99 | `.task-panel .task-item` |  | 4 |
| <a id="u-fe3c0940f1"></a>L100 | `.task-panel .task-copy b` |  | 1 |
| <a id="u-5bc21263be"></a>L101 | `.task-panel .task-copy small` |  | 1 |
| <a id="u-7ee0787a2a"></a>L102 | `.task-panel .task-diff` |  | 1 |
| <a id="u-707ad0cb90"></a>L103–107 | `.task-panel .task-reward` |  | 3 |
| <a id="u-c25b6020b3"></a>L108–116 | `.task-panel .task-note` |  | 7 |
| <a id="u-17f7a2b89d"></a>L117–120 | `@media (max-width: 960px)` |  | 2 条子规则 |
| <a id="u-0004607065"></a>L118 | `.task-panel` | `@media (max-width: 960px)` | 2 |
| <a id="u-a4bf7c1e4e"></a>L119 | `.task-list-wrap` | `@media (max-width: 960px)` | 1 |

#### <a id="u-529e3b9bc3"></a>L122–212 · ── 3. 今日菜单模块：单列清单行、独立内滚、底部说明栏固定在外 ──

菜单面板内滚收口规则：让菜单面板变为弹性纵向容器且自身不溢出，菜单列表外层 .menu-list-wrap 用细金圆角边框独立包裹并负责固定高度内的滚动。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9f365c08d9"></a>L123–128 | `.menu-panel` |  | 4 |
| <a id="u-b179465eeb"></a>L129 | `.menu-panel .panel-head` |  | 1 |
| <a id="u-10cd4a1ba8"></a>L130–139 | `.menu-list-wrap` |  | 8 |
| <a id="u-4628f396f1"></a>L140–149 | `.menu-panel .menu-grid` |  | 8 |
| <a id="u-dfcba7582b"></a>L150–160 | `.menu-panel .menu-item` |  | 9 |
| <a id="u-9d182726b9"></a>L161 | `.menu-panel .menu-item.is-drink` |  | 1 |
| <a id="u-22b7740291"></a>L162 | `.menu-panel .menu-glyph` |  | 3 |
| <a id="u-451e673e18"></a>L163–164 | `.menu-panel .menu-glyph .glyph-token, .menu-panel .menu-glyph.glyph-token` |  | 4 |
| <a id="u-9337a633d1"></a>L165–174 | `.menu-panel .menu-copy` |  | 8 |
| <a id="u-94d1d9dbbe"></a>L175–184 | `.menu-panel .menu-copy b` |  | 8 |
| <a id="u-475317d74d"></a>L185–192 | `.menu-panel .menu-copy .drink-tag` |  | 6 |
| <a id="u-ab8c7ddd89"></a>L193 | `.menu-panel .menu-copy .dish-special` |  | 2 |
| <a id="u-3f3981b83f"></a>L194 | `.menu-panel .menu-copy em` |  | 5 |
| <a id="u-2dc3addab4"></a>L195 | `.menu-panel .menu-state` |  | 4 |
| <a id="u-fa98a2ee53"></a>L196–203 | `.menu-panel .menu-copy small` |  | 6 |
| <a id="u-83b02a834a"></a>L204–212 | `.menu-panel .menu-note` |  | 7 |

#### <a id="u-6ebc051ff2"></a>L214–301 · ── 4. 客栈出餐舞台：三栏严格对齐，底部绝不越界（>1024px 桌面/宽屏） ──

宽屏客栈出餐舞台收口规则（大于 1024px）：固定舞台高度 556px 并隐藏溢出，座位容器按三列网格对齐铺满舞台内部区域，保证三栏角色卡片顶部对齐且底部不越过舞台底线。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-796f81e112"></a>L215–220 | `.inn-stage` |  | 4 |
| <a id="u-b18f3a049f"></a>L221–228 | `.inn-stage .inn-slots` |  | 6 |
| <a id="u-beaa5c411e"></a>L229–238 | `.inn-stage .guest-slot` |  | 8 |
| <a id="u-ae067d9bbe"></a>L239–249 | `.inn-stage .guest-bubble` |  | 9 |
| <a id="u-e7fe2b08fe"></a>L250 | `.inn-stage .guest-name` |  | 1 |
| <a id="u-06ba6517b4"></a>L251 | `.inn-stage .guest-name b` |  | 1 |
| <a id="u-34d4447c52"></a>L252 | `.inn-stage .guest-order` |  | 4 |
| <a id="u-25c7b7a3da"></a>L253 | `.inn-stage .guest-drink-req` |  | 7 |
| <a id="u-f23f998add"></a>L254–261 | `.inn-stage .dish-picker` |  | 6 |
| <a id="u-4ee275fcb0"></a>L262–273 | `.inn-stage .picker-group` |  | 10 |
| <a id="u-db1d1b3f07"></a>L274 | `.inn-stage .picker-group:not(.drink-group)` |  | 1 |
| <a id="u-cf06c95653"></a>L275–279 | `.inn-stage .picker-group.drink-group` |  | 3 |
| <a id="u-368dbb1a26"></a>L280 | `.inn-stage .dish-picker-label` |  | 4 |
| <a id="u-b3863641cb"></a>L281 | `.inn-stage .dish-pick` |  | 4 |
| <a id="u-2e2ea8be28"></a>L282 | `.inn-stage .dish-picker-empty` |  | 3 |
| <a id="u-b71f0bc245"></a>L284–291 | `.inn-stage .guest-figure` |  | 6 |
| <a id="u-d26099a61f"></a>L292 | `.inn-stage .guest-img` |  | 5 |
| <a id="u-6205a0612c"></a>L293–301 | `.inn-stage .guest-foot` |  | 7 |

#### <a id="u-a297b61d8a"></a>L303–354 · 1024px 及以下（平板/小桌面/手机）：普通文档流包裹卡片，舞台随内容自然增高，永不超底线

1024px 及以下客栈舞台自适应规则：取消固定舞台高度改用自然纵向文档流包裹卡片，背景场景图淡化为底层装饰，座位列表改为普通流式弹性布局使舞台随内容自然增高不超界。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-399f64fbf7"></a>L304–354 | `@media (max-width: 1024px)` |  | 11 条子规则 |
| <a id="u-5113f5808f"></a>L305–312 | `.view-inn .inn-stage` | `@media (max-width: 1024px)` | 6 |
| <a id="u-6f0c671d14"></a>L313 | `.view-inn .inn-stage .inn-scene-svg` | `@media (max-width: 1024px)` | 4 |
| <a id="u-376bea1b02"></a>L314 | `.view-inn .inn-stage-head` | `@media (max-width: 1024px)` | 4 |
| <a id="u-792ad5af5d"></a>L315–322 | `.view-inn .inn-slots` | `@media (max-width: 1024px)` | 6 |
| <a id="u-1da3f42b65"></a>L323–337 | `.view-inn .guest-slot:not(.guest-empty)` | `@media (max-width: 1024px)` | 13 |
| <a id="u-99f9e8f637"></a>L338–348 | `.view-inn .guest-bubble` | `@media (max-width: 1024px)` | 9 |
| <a id="u-269538bc00"></a>L349 | `.view-inn .guest-bubble::after` | `@media (max-width: 1024px)` | 1 |
| <a id="u-70e0744fa4"></a>L350 | `.view-inn .guest-figure` | `@media (max-width: 1024px)` | 6 |
| <a id="u-d3522418eb"></a>L351 | `.view-inn .guest-img` | `@media (max-width: 1024px)` | 2 |
| <a id="u-abcebb3608"></a>L352 | `.view-inn .guest-foot` | `@media (max-width: 1024px)` | 5 |
| <a id="u-21484ee7e0"></a>L353 | `.view-inn .guest-slot.guest-empty` | `@media (max-width: 1024px)` | 2 |

#### <a id="u-c0bb768472"></a>L356–360 · ── 5. 加工台与其他清单容器收口 ──

加工队列与仓库清单限高滚动规则：为加工队列列表、记录列表和背包列表设置最大高度并允许内部滚动，防止长清单撑破所在卡片面板。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-634864a002"></a>L357 | `.queue-list` |  | 3 |
| <a id="u-3f0b4eba24"></a>L358 | `.rec-list` |  | 3 |
| <a id="u-25aa3a5138"></a>L359 | `.bag-list` |  | 3 |
| <a id="u-6b824f3b20"></a>L360 | `.process-copy, .rec-copy` |  | 1 |

#### <a id="u-772ab91ebc"></a>L362–365 · 清单滑动明示胶囊

可滚动提示胶囊样式：定义任务面板底部说明栏中的可滑动提示小胶囊 .scroll-mini 的金色文字、圆角描边与不收缩定位。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-eb745decc6"></a>L363 | `.task-panel .task-motto` |  | 4 |
| <a id="u-8aa232d245"></a>L364 | `.task-panel .task-motto span` |  | 4 |
| <a id="u-668a9e0799"></a>L365 | `.scroll-mini` |  | 8 |

#### <a id="u-ee39f34e58"></a>L366–368 · 加工台系统卡色调

加工台系统入口卡色调：为总览页系统入口卡中 tone-process 变体指定暖棕金渐变背景与金色图标色，区分于其他玩法入口。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3d23d6ed6d"></a>L367 | `.system-card.tone-process` |  | 1 |
| <a id="u-d9178fcd86"></a>L368 | `.system-card.tone-process .sys-icon` |  | 1 |

#### <a id="u-dfac4e2c0f"></a>L370–384 · ── 终极收口修正：面板自身永不硬裁、永不被 flex 压缩；固定高度只给内部清单滚动框 ──

面板永不硬裁修正规则：取消任务与菜单面板自身的固定最大高度和硬裁剪（overflow 改 visible 且禁止 flex 压缩），把固定高度只交给内部清单滚动框并按桌面/窄屏分别设定最小或固定滚动高度。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9005677a20"></a>L371 | `.task-panel` |  | 2 |
| <a id="u-994bc1233c"></a>L372 | `.menu-panel` |  | 5 |
| <a id="u-09f2628ec5"></a>L373 | `.menu-list-wrap` |  | 2 |
| <a id="u-cd0f407657"></a>L374 | `.menu-panel .menu-grid` |  | 2 |
| <a id="u-854aa798fa"></a>L376–380 | `@media (min-width: 961px)` |  | 3 条子规则 |
| <a id="u-5dc635b6d5"></a>L378 | `.task-panel` | `@media (min-width: 961px)` | 3 |
| <a id="u-5ce7a500e9"></a>L379 | `.task-list-wrap` | `@media (min-width: 961px)` | 2 |
| <a id="u-a55e4d59a0"></a>L381–384 | `@media (max-width: 960px)` |  | 2 条子规则 |
| <a id="u-f2c99c0b01"></a>L382 | `.task-panel` | `@media (max-width: 960px)` | 2 |
| <a id="u-cd19e49de3"></a>L383 | `.task-list-wrap` | `@media (max-width: 960px)` | 2 |

#### <a id="u-73112b3752"></a>L386–393 · 客人姓名不被徽章挤成竖排；偏好与徽章整齐排列

客人姓名换行与徽章对齐规则：允许客人姓名区域在窄屏合理折行但名字本体保持单行不换，统一老饕徽章间距，并在 1024px 以下微调标签字号。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-030ff2741c"></a>L387 | `.guest-name` |  | 3 |
| <a id="u-8c3b37ac04"></a>L388 | `.guest-name b` |  | 3 |
| <a id="u-44677f07ce"></a>L389 | `.guest-name .gourmet-badge` |  | 1 |
| <a id="u-0a29df082f"></a>L390–393 | `@media (max-width: 1024px)` |  | 2 条子规则 |
| <a id="u-98f1e8cea8"></a>L391 | `.view-inn .guest-name span` | `@media (max-width: 1024px)` | 2 |
| <a id="u-76481c2995"></a>L392 | `.view-inn .guest-name .gourmet-badge` | `@media (max-width: 1024px)` | 2 |

#### <a id="u-bc4b1fe1c9"></a>L395–397 · 菜单底部说明栏与卡片底边留 10px 内边距，干净收口不贴边

菜单底部说明留白收口：给菜单面板底部加 10px 内边距并让菜单底部说明栏背景透明、自然流式排布，与卡片底边留出干净间距。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1be6eade6a"></a>L396 | `.menu-panel` |  | 1 |
| <a id="u-999f55af0f"></a>L397 | `.menu-panel .menu-note` |  | 3 |

#### <a id="u-32f0c5c048"></a>L399–405 · 任务模块清单框固定高度内滚（不依赖左栏拉伸、不裁底部）

任务清单独立固定内滚规则：取消任务面板固定高度限制、让主视觉网格顶部对齐，把任务清单框固定为 236px（手机 228px）独立滚动，不依赖左栏拉伸。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ce46a85653"></a>L400 | `.hero-grid` |  | 1 |
| <a id="u-1b7fec946e"></a>L401 | `.task-panel` |  | 3 |
| <a id="u-bbdf4b6435"></a>L402 | `.task-list-wrap` |  | 2 |
| <a id="u-3bfa676abe"></a>L403–405 | `@media (max-width: 960px)` |  | 1 条子规则 |
| <a id="u-1f982c3670"></a>L404 | `.task-list-wrap` | `@media (max-width: 960px)` | 1 |

#### <a id="u-e1eedda5cf"></a>L407–419 · 底注说明文本取消一切旧高度/行数截断，自然完整显示并由面板包裹

底部说明文字完整显示规则：取消菜单底部说明和任务底部说明的一切高度上限、行数截断与省略号，使其自然换行完整显示并由外层卡片包裹。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-26278fa8c0"></a>L408–419 | `.menu-panel .menu-note, .task-panel .task-note` |  | 10 |

### `public/_v024/minigames/pass/farm/styles.css` <a id="f-43be2680e5"></a>

> 独立农庄页样式总入口（farm/styles.css）：仅由 12 条带 ?v=20261229-55 版本参数的 @import 组成，按顺序引入基础、各子页面、响应式、紧凑布局和最后覆盖的 ui-refresh 样式文件。

- 类型 css · 12 行 · 550 字节 · blob `9e2182212e` · 解析：postcss · 索引单元 13
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802)

#### <a id="u-41b24a3cae"></a>L1–12 · (文件开头)

独立农庄页样式入口文件 styles.css：通过 @import 按顺序加载 base、overview、farm、ranch、pond、inn、overlays、friends、process、responsive、farm-compact 以及最后覆盖用的 ui-refresh 样式表（均带统一缓存版本参数）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-69048759cf"></a>L1 | `@import url('css/base.css?v=20261229-55')` |  |  |
| <a id="u-f6b33ff3de"></a>L2 | `@import url('css/overview.css?v=20261229-55')` |  |  |
| <a id="u-760425ed7d"></a>L3 | `@import url('css/farm.css?v=20261229-55')` |  |  |
| <a id="u-1dad208002"></a>L4 | `@import url('css/ranch.css?v=20261229-55')` |  |  |
| <a id="u-11f2f5fac9"></a>L5 | `@import url('css/pond.css?v=20261229-55')` |  |  |
| <a id="u-1b22cb0081"></a>L6 | `@import url('css/inn.css?v=20261229-55')` |  |  |
| <a id="u-1741c7b588"></a>L7 | `@import url('css/overlays.css?v=20261229-55')` |  |  |
| <a id="u-ba8126ca9b"></a>L8 | `@import url('css/friends.css?v=20261229-55')` |  |  |
| <a id="u-98ebb275f0"></a>L9 | `@import url('css/process.css?v=20261229-55')` |  |  |
| <a id="u-2c19edb656"></a>L10 | `@import url('css/responsive.css?v=20261229-55')` |  |  |
| <a id="u-8ebbb46ddd"></a>L11 | `@import url('css/farm-compact.css?v=20261229-55')` |  |  |
| <a id="u-931cef5475"></a>L12 | `@import url('css/ui-refresh.css?v=20261229-55')` |  |  |

### `public/_v024/minigames/pass/market.css` <a id="f-dfdbc2d1e1"></a>

> 模拟股市页面的样式，由 `index.html` 在 `style.css` 之后加载，桌面、中屏和手机三种布局都在这里。类名以 `mk-` 开头，沿用 `style.css` 的主题变量，另在 `.market-view` 上定义涨跌色与指标线颜色。

- 类型 css · 475 行 · 23,270 字节 · blob `e396dbd7f9` · 解析：postcss · 索引单元 274
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)

#### <a id="u-c7216eb88a"></a>L1–34 · 模拟股市。宽屏三栏：行情列表 / 图表 / 下单；1100px 以下下单收进底部抽屉； 760px 以下分「列表」和「详情」两级，由根元素…

文件说明与基础部分：涨跌色和三条指标线颜色的明暗两套取值、`.market-view` 的三栏网格，以及颜色类、空状态和说明文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b9282edf6a"></a>L4–18 | `.market-view` |  | 13 |
| <a id="u-947a76c2c5"></a>L19–25 | `body.game-open.theme-dark .market-view` |  | 5 |
| <a id="u-1bdad5af02"></a>L26 | `.market-view .panel` |  | 2 |
| <a id="u-4f92bf708a"></a>L27 | `.market-view button` |  | 1 |
| <a id="u-38d8d3f463"></a>L28 | `.mk-up` |  | 1 |
| <a id="u-5ffcc0babc"></a>L29 | `.mk-down` |  | 1 |
| <a id="u-b5324caa3e"></a>L30 | `.mk-flat` |  | 1 |
| <a id="u-5f48daf6c9"></a>L31 | `.mk-danger` |  | 1 |
| <a id="u-d32d14770a"></a>L32 | `.mk-hot` |  | 2 |
| <a id="u-6ac241ec2a"></a>L33 | `.mk-empty` |  | 5 |
| <a id="u-214240d5e9"></a>L34 | `.mk-note` |  | 5 |

#### <a id="u-ecd0e29c33"></a>L36–50 · 成组的小按钮：筛选、二级标签

筛选和二级标签共用的横向小按钮 `.mk-chips`，选中时反色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7de8a5bf44"></a>L37 | `.mk-chips` |  | 4 |
| <a id="u-bb9582e4f9"></a>L38–48 | `.mk-chips button` |  | 9 |
| <a id="u-e5693706f9"></a>L49 | `.mk-chips button:hover` |  | 1 |
| <a id="u-bcdb51fe33"></a>L50 | `.mk-chips button[aria-pressed="true"]` |  | 3 |

#### <a id="u-c6f3c59899"></a>L52–114 · 行情列表

行情列表：顶部指数卡与涨跌家数条、排序表头、每行的名称、迷你走势、价格与涨跌幅。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b4d741009c"></a>L53 | `.mk-board.panel` |  | 2 |
| <a id="u-6792009edd"></a>L54–69 | `.mk-brief` |  | 14 |
| <a id="u-a78700f9a1"></a>L70 | `.mk-brief strong` |  | 3 |
| <a id="u-4da7574fa6"></a>L71 | `.mk-brief-change` |  | 1 |
| <a id="u-ed423b009e"></a>L72 | `.mk-breadth` |  | 4 |
| <a id="u-13feb7c1a0"></a>L73 | `.mk-breadth i` |  | 3 |
| <a id="u-307e43de28"></a>L74 | `.mk-breadth i:nth-child(2)` |  | 2 |
| <a id="u-6b7e7e7379"></a>L75 | `.mk-breadth i:nth-child(3)` |  | 2 |
| <a id="u-a8d28f009e"></a>L76 | `.mk-brief-foot` |  | 5 |
| <a id="u-48798c98db"></a>L77 | `.mk-board-bar` |  | 1 |
| <a id="u-eb43c57ab5"></a>L78 | `.mk-cols` |  | 7 |
| <a id="u-cd2845b952"></a>L79 | `.mk-cols span` |  | 1 |
| <a id="u-bca6db4ff4"></a>L80 | `.mk-cols button` |  | 7 |
| <a id="u-92adfa751d"></a>L81 | `.mk-cols button:first-child` |  | 1 |
| <a id="u-d98c5dd3e8"></a>L82 | `.mk-cols button::after` |  | 3 |
| <a id="u-637dc26cf5"></a>L83 | `.mk-cols button[data-dir="asc"]::after` |  | 2 |
| <a id="u-6e11b6b4f0"></a>L84 | `.mk-cols button[data-dir="desc"]::after` |  | 2 |
| <a id="u-f8d5079cc8"></a>L85–86 | `.mk-cols button[data-dir="asc"], .mk-cols button[data-dir="desc"]` |  | 2 |
| <a id="u-ff11c66f1f"></a>L87 | `.mk-symbols` |  | 1 |
| <a id="u-83bfb46ff4"></a>L88–102 | `.mk-symbol` |  | 13 |
| <a id="u-0ff3e5994f"></a>L103 | `.mk-symbol[data-tone="up"]` |  | 1 |
| <a id="u-7bcd54add5"></a>L104 | `.mk-symbol[data-tone="down"]` |  | 1 |
| <a id="u-935de4d8d3"></a>L105 | `.mk-symbol[data-tone="flat"]` |  | 1 |
| <a id="u-965d37dcf6"></a>L106 | `.mk-symbol:hover` |  | 1 |
| <a id="u-2bc4b69b06"></a>L107 | `.mk-symbol.active` |  | 2 |
| <a id="u-e077da49d9"></a>L108 | `.mk-symbol-name` |  | 4 |
| <a id="u-572caf1d6b"></a>L109 | `.mk-symbol-name small` |  | 4 |
| <a id="u-b1759563dd"></a>L110 | `.mk-spark` |  | 3 |
| <a id="u-0a0b1dea82"></a>L111 | `.mk-spark polyline` |  | 5 |
| <a id="u-3fd912661d"></a>L112 | `.mk-spark line` |  | 3 |
| <a id="u-a4cc2070f3"></a>L113 | `.mk-symbol-price` |  | 3 |
| <a id="u-4ebe80f070"></a>L114 | `.mk-symbol-change` |  | 4 |

#### <a id="u-df1ec3aa52"></a>L116–223 · 报价与图表

报价与图表：标题与自选星标、现价与统计、单行消息、周期和指标按钮、画布与图例、十字线读数框、多空比，以及全屏看图 `is-max`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-66a47da92d"></a>L117 | `.mk-main` |  | 4 |
| <a id="u-bcadfdd2b2"></a>L118 | `.mk-title` |  | 3 |
| <a id="u-5bb3b0c797"></a>L119 | `.mk-title h2` |  | 2 |
| <a id="u-e940614fc3"></a>L120 | `.mk-code` |  | 2 |
| <a id="u-5ae3e9d8fa"></a>L121–122 | `.mk-back, .mk-star` |  | 10 |
| <a id="u-fc555c0e83"></a>L123 | `.mk-back` |  | 1 |
| <a id="u-594779c3a3"></a>L124 | `.mk-star` |  | 1 |
| <a id="u-df7325276c"></a>L125 | `.mk-star .icon` |  | 2 |
| <a id="u-935becba5c"></a>L126 | `.mk-star:hover` |  | 1 |
| <a id="u-7d36fbe33f"></a>L127 | `.mk-star[aria-pressed="true"]` |  | 1 |
| <a id="u-3abb390d6e"></a>L128 | `.mk-star[aria-pressed="true"] .icon` |  | 1 |
| <a id="u-17000dcbc1"></a>L129 | `.mk-quote` |  | 6 |
| <a id="u-fe376ac6e1"></a>L130 | `.mk-last` |  | 6 |
| <a id="u-452a5a2cff"></a>L131 | `.mk-price` |  | 4 |
| <a id="u-8344873b44"></a>L132 | `.mk-stats` |  | 4 |
| <a id="u-3485f40daa"></a>L133 | `.mk-stats dt` |  | 1 |
| <a id="u-01679ad689"></a>L134 | `.mk-stats dd` |  | 2 |
| <a id="u-c1ed4f11cf"></a>L135–148 | `.mk-ticker` |  | 12 |
| <a id="u-26f09f3fb9"></a>L149 | `.mk-ticker b` |  | 1 |
| <a id="u-9d622e48fa"></a>L150 | `.mk-ticker span` |  | 4 |
| <a id="u-528d13306f"></a>L151 | `.mk-ticker time` |  | 1 |
| <a id="u-bd9bea96b1"></a>L152 | `.mk-ticker.mk-hot` |  | 1 |
| <a id="u-0d5724b189"></a>L153 | `.mk-tools` |  | 6 |
| <a id="u-68d20b26e6"></a>L154–155 | `.mk-frames, .mk-indicators` |  | 2 |
| <a id="u-477a86d212"></a>L156–167 | `.mk-frames button, .mk-indicators button` |  | 9 |
| <a id="u-b263217fbe"></a>L168–169 | `.mk-frames button:hover, .mk-indicators button:hover` |  | 1 |
| <a id="u-275bd6105e"></a>L170 | `.mk-frames button[aria-pressed="true"]` |  | 2 |
| <a id="u-65b8e0b5f9"></a>L171 | `.mk-frames button[aria-pressed="true"]::after` |  | 6 |
| <a id="u-35af50ae81"></a>L172 | `.mk-indicators button[aria-pressed="true"]` |  | 2 |
| <a id="u-251618818f"></a>L173 | `.mk-indicators button:disabled` |  | 2 |
| <a id="u-43f32dc282"></a>L174 | `.mk-indicators > i` |  | 4 |
| <a id="u-63830c53b4"></a>L175 | `.mk-indicators .mk-zoom` |  | 2 |
| <a id="u-22dabd1912"></a>L176 | `.mk-indicators .mk-max` |  | 1 |
| <a id="u-f16f5ad9c5"></a>L177 | `.mk-max .icon` |  | 4 |
| <a id="u-18ea1cd478"></a>L178 | `.mk-stage` |  | 2 |
| <a id="u-c1bf485800"></a>L179 | `.mk-chart` |  | 5 |
| <a id="u-3dcb153f70"></a>L180 | `.mk-chart:focus-visible` |  | 1 |
| <a id="u-526269da18"></a>L181 | `.mk-legend` |  | 8 |
| <a id="u-9b43ff7851"></a>L182 | `.mk-legend i` |  | 6 |
| <a id="u-8782d36ea6"></a>L183–195 | `.mk-tip` |  | 11 |
| <a id="u-aeb9bf72ad"></a>L196 | `.mk-tip.at-right` |  | 2 |
| <a id="u-68f76ded6c"></a>L197 | `.mk-tip time` |  | 1 |
| <a id="u-d8318878ce"></a>L198 | `.mk-tip dl` |  | 1 |
| <a id="u-26607e492c"></a>L199 | `.mk-tip dl div` |  | 4 |
| <a id="u-a1285dfa18"></a>L200 | `.mk-tip dt` |  | 1 |
| <a id="u-39fd754339"></a>L201 | `.mk-tip dd` |  | 1 |
| <a id="u-664a40138b"></a>L202 | `.mk-tip p` |  | 3 |
| <a id="u-bbb2b89e6c"></a>L203 | `.mk-readout` |  | 6 |
| <a id="u-21b0bebe33"></a>L204 | `.mk-crowd` |  | 6 |
| <a id="u-809a845073"></a>L205 | `.mk-crowd span:first-child` |  | 1 |
| <a id="u-19c56292d4"></a>L206 | `.mk-crowd span:last-child` |  | 1 |
| <a id="u-6f8e2b59fe"></a>L207 | `.mk-crowd-bar` |  | 4 |
| <a id="u-f583f417e8"></a>L208 | `.mk-crowd-bar i` |  | 4 |
| <a id="u-5a8c863bd4"></a>L209 | `.mk-crowd-bar i:last-child` |  | 2 |
| <a id="u-5d41e03bfd"></a>L210 | `.mk-mine` |  | 1 |
| <a id="u-a36d217621"></a>L211–218 | `.mk-main.is-max` |  | 6 |
| <a id="u-af9c81cd2e"></a>L219–221 | `.mk-main.is-max .mk-ticker, .mk-main.is-max .mk-mine, .mk-main.is-max .mk-back` |  | 1 |
| <a id="u-ffb990879d"></a>L222 | `.mk-main.is-max .mk-stage` |  | 1 |
| <a id="u-2ecf1cbf65"></a>L223 | `.mk-main.is-max .mk-chart` |  | 3 |

#### <a id="u-847ccee3b0"></a>L225–276 · 下单

下单面板：玩法切换、方向、金额输入、比例按钮、止盈止损折叠、预估和提交按钮；宽屏随页面滚动停在顶部。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d0bb9e2bb8"></a>L226–229 | `.mk-trade-bar, .mk-sheet-head, .mk-sheet-backdrop, .mk-only-phone` |  | 1 |
| <a id="u-a422475d8c"></a>L230 | `.mk-ticket` |  | 5 |
| <a id="u-0bb3e6597d"></a>L231 | `.mk-modes` |  | 3 |
| <a id="u-7a9bab77c7"></a>L232 | `.mk-modes button` |  | 8 |
| <a id="u-6abe47e337"></a>L233 | `.mk-modes button[aria-pressed="true"]` |  | 3 |
| <a id="u-a7ce822c44"></a>L234–235 | `.mk-form, .mk-box` |  | 2 |
| <a id="u-e06d97d3cf"></a>L236 | `.mk-label` |  | 4 |
| <a id="u-70dc56b0c8"></a>L237 | `.mk-input` |  | 5 |
| <a id="u-447f4f7e95"></a>L238 | `.mk-input:focus-within` |  | 1 |
| <a id="u-4005fffbf2"></a>L239 | `.mk-input span` |  | 4 |
| <a id="u-a919f5711f"></a>L240–250 | `.mk-form input` |  | 9 |
| <a id="u-f9cf807815"></a>L251 | `.mk-input input` |  | 5 |
| <a id="u-4d610b07d3"></a>L252 | `.mk-input input::-webkit-inner-spin-button` |  | 1 |
| <a id="u-426eeae64b"></a>L253 | `.mk-seg` |  | 4 |
| <a id="u-7b8aa82c29"></a>L254 | `.mk-seg button` |  | 8 |
| <a id="u-b87670e642"></a>L255 | `.mk-seg button:hover` |  | 1 |
| <a id="u-ee5ec4cddf"></a>L256 | `.mk-seg button[aria-pressed="true"]` |  | 2 |
| <a id="u-2b0a57f574"></a>L257 | `.mk-seg button:disabled` |  | 2 |
| <a id="u-da2394df49"></a>L258 | `.mk-sides` |  | 4 |
| <a id="u-1e737dbf1a"></a>L259 | `.mk-sides button` |  | 4 |
| <a id="u-85ddfe8c0c"></a>L260 | `.mk-sides button[aria-pressed="true"]` |  | 3 |
| <a id="u-36f3c2cd2f"></a>L261 | `.mk-sides button:last-child[aria-pressed="true"]` |  | 1 |
| <a id="u-707115697f"></a>L262 | `.mk-more` |  | 1 |
| <a id="u-c94979a04f"></a>L263 | `.mk-more summary` |  | 3 |
| <a id="u-796ad0b516"></a>L264 | `.mk-pair` |  | 4 |
| <a id="u-48fbd6bf8c"></a>L265 | `.mk-pair label` |  | 3 |
| <a id="u-464071a9cb"></a>L266 | `.mk-estimate` |  | 4 |
| <a id="u-39a730ed1d"></a>L267 | `.mk-estimate:empty` |  | 1 |
| <a id="u-0d67a76be5"></a>L268 | `.mk-estimate div` |  | 3 |
| <a id="u-60258d2669"></a>L269 | `.mk-estimate dt` |  | 2 |
| <a id="u-6c148c0cc5"></a>L270 | `.mk-estimate dd` |  | 2 |
| <a id="u-545edea6c6"></a>L271 | `.mk-estimate p` |  | 2 |
| <a id="u-a4c44730ff"></a>L272 | `.mk-submit` |  | 8 |
| <a id="u-bc20b0b587"></a>L273 | `.mk-submit:hover` |  | 1 |
| <a id="u-ba31d2e900"></a>L274 | `.mk-submit:disabled` |  | 2 |
| <a id="u-3f40db7d7b"></a>L275 | `.mk-bg-up` |  | 1 |
| <a id="u-5a601863f3"></a>L276 | `.mk-bg-down` |  | 1 |

#### <a id="u-e41837875c"></a>L278–348 · 持仓、资讯与榜单

持仓、资讯与榜单面板：标签、资金概览、仓位卡片、消息行和带名次、头像的周榜。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-76a613b614"></a>L279 | `.mk-panel` |  | 2 |
| <a id="u-d2ce1523a5"></a>L280 | `.mk-tabs` |  | 4 |
| <a id="u-02245ab274"></a>L281 | `.mk-tabs [role="tablist"]` |  | 2 |
| <a id="u-c197574a34"></a>L282 | `.mk-tabs [role="tab"]` |  | 9 |
| <a id="u-6c36fef420"></a>L283 | `.mk-tabs [role="tab"][aria-selected="true"]` |  | 3 |
| <a id="u-08600b513e"></a>L284 | `.mk-account` |  | 5 |
| <a id="u-026c422e68"></a>L285 | `.mk-account span` |  | 2 |
| <a id="u-76d9d4fa74"></a>L286 | `.mk-account b` |  | 3 |
| <a id="u-d3fb59dd0c"></a>L287 | `.mk-panel .mk-chips` |  | 1 |
| <a id="u-814f0fc128"></a>L288 | `.mk-list` |  | 3 |
| <a id="u-d2f73d1bf4"></a>L289–297 | `.mk-row` |  | 7 |
| <a id="u-6697809923"></a>L298–299 | `.mk-row:last-child, .mk-feed:last-child` |  | 1 |
| <a id="u-011552b24b"></a>L300 | `.mk-row-main` |  | 5 |
| <a id="u-a962e8ca3c"></a>L301 | `.mk-link` |  | 7 |
| <a id="u-b648f79fe7"></a>L302 | `.mk-link:hover` |  | 1 |
| <a id="u-e0b940c9d8"></a>L303 | `.mk-side` |  | 6 |
| <a id="u-52346c4b16"></a>L304 | `.mk-side-long` |  | 2 |
| <a id="u-9b183f0734"></a>L305 | `.mk-side-short` |  | 2 |
| <a id="u-6b50a14f7f"></a>L306 | `.mk-row-net` |  | 2 |
| <a id="u-a78992f17f"></a>L307 | `.mk-row-net small` |  | 3 |
| <a id="u-7e26cfdb16"></a>L308 | `.mk-row-net.mk-wait` |  | 2 |
| <a id="u-764758ea48"></a>L309 | `.mk-cells` |  | 5 |
| <a id="u-fdb7d70c78"></a>L310 | `.mk-cells dt` |  | 1 |
| <a id="u-95e9c31ddb"></a>L311 | `.mk-cells dd` |  | 1 |
| <a id="u-2a37d8905f"></a>L312 | `.mk-row-actions` |  | 3 |
| <a id="u-d7eea18788"></a>L313 | `.mk-row-slim` |  | 2 |
| <a id="u-02ce3dbc29"></a>L314 | `.mk-row-slim .mk-row-net` |  | 1 |
| <a id="u-fc66a5d8db"></a>L315 | `.mk-row-detail` |  | 3 |
| <a id="u-9ca3c20b6e"></a>L316–329 | `.mk-feed` |  | 12 |
| <a id="u-f804588a51"></a>L330 | `button.mk-feed` |  | 1 |
| <a id="u-332090f6bb"></a>L331 | `button.mk-feed:hover` |  | 1 |
| <a id="u-fb1c649e88"></a>L332–333 | `.mk-feed time, .mk-feed-tag` |  | 3 |
| <a id="u-3e43aad5b0"></a>L334 | `.mk-feed-tag` |  | 1 |
| <a id="u-5ba450a3f5"></a>L335–337 | `.mk-kind-liq, .mk-kind-earnings, .mk-kind-rumor` |  | 1 |
| <a id="u-048aac650c"></a>L338–340 | `.mk-kind-review, .mk-kind-macro, .mk-kind-split` |  | 1 |
| <a id="u-5a921f6152"></a>L341 | `.mk-ranks` |  | 3 |
| <a id="u-560f2f7eef"></a>L342 | `.mk-rank h3` |  | 2 |
| <a id="u-c2728f865e"></a>L343 | `.mk-rank ol` |  | 4 |
| <a id="u-18c5cf149d"></a>L344 | `.mk-rank li` |  | 4 |
| <a id="u-37c81dbd96"></a>L345 | `.mk-rank li i` |  | 4 |
| <a id="u-289246294d"></a>L346 | `.mk-rank li .avatar` |  | 3 |
| <a id="u-f86b52c52f"></a>L347 | `.mk-rank li > span:not(.avatar)` |  | 5 |
| <a id="u-988f282ec8"></a>L348 | `.mk-rank li.me` |  | 1 |

#### <a id="u-659a831d51"></a>L350–354 · 规则弹窗与爆仓闪光

规则弹窗的列表，以及爆仓时全屏红光 `.mk-flash` 的动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3701fb2889"></a>L351 | `.mk-rules` |  | 4 |
| <a id="u-1b7bf151ea"></a>L352 | `.mk-flash` |  | 6 |
| <a id="u-d6cf64463d"></a>L353 | `.mk-flash.on` |  | 1 |
| <a id="u-8198714641"></a>L354 | `@keyframes mk-flash` |  | 3 条子规则 |
| <a id="u-2d1eff4c62"></a>L354 | `0%, 40%` | `@keyframes mk-flash` | 1 |
| <a id="u-c9e20238c1"></a>L354 | `20%` | `@keyframes mk-flash` | 1 |
| <a id="u-b8c0a2621b"></a>L354 | `100%` | `@keyframes mk-flash` | 1 |

#### <a id="u-af4b4a3d6c"></a>L356–400 · 中屏与手机：下单收进底部抽屉

1100px 以下：下单面板变成底部抽屉，由 `sheet-open` 控制，底部固定「囤股」「杠杆」按钮，网格改为两栏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9e0aa8d17e"></a>L357–400 | `@media (max-width: 1100px)` |  | 12 条子规则 |
| <a id="u-695c4ed9d5"></a>L358–362 | `.market-view` | `@media (max-width: 1100px)` | 3 |
| <a id="u-502a586e50"></a>L363–373 | `.mk-trade-bar` | `@media (max-width: 1100px)` | 9 |
| <a id="u-0929b80db0"></a>L374 | `.mk-trade-bar .btn` | `@media (max-width: 1100px)` | 5 |
| <a id="u-a3ae0db8fa"></a>L375 | `.mk-sheet-backdrop` | `@media (max-width: 1100px)` | 4 |
| <a id="u-f36b1933d5"></a>L376 | `.market-view.sheet-open .mk-sheet-backdrop` | `@media (max-width: 1100px)` | 1 |
| <a id="u-888c9525cd"></a>L377–393 | `.market-view .mk-ticket.panel` | `@media (max-width: 1100px)` | 15 |
| <a id="u-43f7bc304c"></a>L394 | `.market-view.sheet-open .mk-ticket.panel` | `@media (max-width: 1100px)` | 3 |
| <a id="u-c7419cf31e"></a>L395 | `.mk-sheet-head` | `@media (max-width: 1100px)` | 4 |
| <a id="u-28e7f07427"></a>L396 | `.mk-sheet-head .icon-btn` | `@media (max-width: 1100px)` | 2 |
| <a id="u-8f21930f45"></a>L397 | `.mk-seg button` | `@media (max-width: 1100px)` | 2 |
| <a id="u-cf4eddd040"></a>L398 | `.mk-form input` | `@media (max-width: 1100px)` | 1 |
| <a id="u-d0556734c0"></a>L399 | `.mk-estimate` | `@media (max-width: 1100px)` | 1 |

#### <a id="u-b938b07ff3"></a>L402–475 · 手机：列表与详情两级

760px 以下：去掉面板边框，按 `is-detail` 和 `tab-quotes` 分成列表与详情两级；列表行改为四列并给涨跌幅加底色，详情页图表高度随屏幕变化。末尾处理减少动态效果。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8403571779"></a>L403–469 | `@media (max-width: 760px)` |  | 57 条子规则 |
| <a id="u-46b6101448"></a>L404 | `.market-view` | `@media (max-width: 760px)` | 5 |
| <a id="u-5a7e250c0c"></a>L405 | `.market-view .panel:not(.mk-ticket)` | `@media (max-width: 760px)` | 5 |
| <a id="u-1e79cb902e"></a>L406 | `.mk-only-phone` | `@media (max-width: 760px)` | 1 |
| <a id="u-f1deacfd90"></a>L407–412 | `.mk-main.panel, .mk-trade-bar, .market-view:not(.tab-quotes) .mk-board, .market-view.tab-quotes .mk-panel-body, .market-view.is-detail .mk-board, .market-view.is-detail .mk-panel` | `@media (max-width: 760px)` | 1 |
| <a id="u-2f3e75166a"></a>L415 | `.mk-tabs` | `@media (max-width: 760px)` | 1 |
| <a id="u-d240ffecbd"></a>L416 | `.mk-tabs [role="tab"]` | `@media (max-width: 760px)` | 2 |
| <a id="u-139eeb746c"></a>L417 | `.mk-tabs .link-btn` | `@media (max-width: 760px)` | 1 |
| <a id="u-823739e096"></a>L418 | `.mk-brief` | `@media (max-width: 760px)` | 4 |
| <a id="u-104a3e7890"></a>L419 | `.mk-brief strong` | `@media (max-width: 760px)` | 1 |
| <a id="u-6624d3abe8"></a>L420 | `.mk-board-bar` | `@media (max-width: 760px)` | 1 |
| <a id="u-ccc85c160e"></a>L421 | `.mk-chips button` | `@media (max-width: 760px)` | 4 |
| <a id="u-fd9dea6436"></a>L422–423 | `.mk-cols, .mk-symbol` | `@media (max-width: 760px)` | 3 |
| <a id="u-807aa039fa"></a>L424 | `.mk-cols` | `@media (max-width: 760px)` | 1 |
| <a id="u-5afc7fb7f7"></a>L425 | `.mk-cols span` | `@media (max-width: 760px)` | 4 |
| <a id="u-29755595fa"></a>L426 | `.mk-symbol` | `@media (max-width: 760px)` | 5 |
| <a id="u-33dd9357ba"></a>L427 | `.mk-symbol.active` | `@media (max-width: 760px)` | 2 |
| <a id="u-7a980fe3ef"></a>L428 | `.mk-symbol-change` | `@media (max-width: 760px)` | 7 |
| <a id="u-0bf95e252a"></a>L429 | `.mk-symbol[data-tone="up"] .mk-symbol-change` | `@media (max-width: 760px)` | 1 |
| <a id="u-5877141d16"></a>L430 | `.mk-symbol[data-tone="down"] .mk-symbol-change` | `@media (max-width: 760px)` | 1 |
| <a id="u-af54fbeb90"></a>L431 | `.mk-symbol[data-tone="flat"] .mk-symbol-change` | `@media (max-width: 760px)` | 1 |
| <a id="u-beb2969683"></a>L432 | `.mk-list` | `@media (max-width: 760px)` | 1 |
| <a id="u-17dbc2d48a"></a>L433 | `.mk-account` | `@media (max-width: 760px)` | 6 |
| <a id="u-1a6d4a116b"></a>L434 | `.mk-account b` | `@media (max-width: 760px)` | 1 |
| <a id="u-a3af7227b5"></a>L435 | `.mk-cells` | `@media (max-width: 760px)` | 4 |
| <a id="u-3f18bfb842"></a>L436 | `.mk-cells div` | `@media (max-width: 760px)` | 3 |
| <a id="u-65f490cd4f"></a>L437 | `.mk-cells dd` | `@media (max-width: 760px)` | 1 |
| <a id="u-c1661d799f"></a>L438 | `.mk-cells .wide` | `@media (max-width: 760px)` | 1 |
| <a id="u-79cc670fff"></a>L439 | `.mk-row-actions` | `@media (max-width: 760px)` | 1 |
| <a id="u-46c8790e68"></a>L440 | `.mk-row-actions .btn` | `@media (max-width: 760px)` | 2 |
| <a id="u-653c0396ee"></a>L441 | `.mk-ranks` | `@media (max-width: 760px)` | 2 |
| <a id="u-acc37750ee"></a>L444 | `.market-view.is-detail` | `@media (max-width: 760px)` | 1 |
| <a id="u-216295f354"></a>L445 | `.market-view.is-detail .mk-main` | `@media (max-width: 760px)` | 1 |
| <a id="u-34e3947928"></a>L446 | `.market-view.is-detail .mk-trade-bar` | `@media (max-width: 760px)` | 1 |
| <a id="u-2d970f4634"></a>L447 | `.mk-trade-bar .btn` | `@media (max-width: 760px)` | 1 |
| <a id="u-82bb62c405"></a>L448 | `.mk-back` | `@media (max-width: 760px)` | 2 |
| <a id="u-5c095362db"></a>L449 | `.mk-title` | `@media (max-width: 760px)` | 1 |
| <a id="u-5c9be3a94a"></a>L450 | `.mk-title h2` | `@media (max-width: 760px)` | 1 |
| <a id="u-1c1dc051ff"></a>L451 | `.mk-quote` | `@media (max-width: 760px)` | 4 |
| <a id="u-9bcaa150bc"></a>L452 | `.mk-last` | `@media (max-width: 760px)` | 3 |
| <a id="u-9625ef6af8"></a>L453 | `.mk-price` | `@media (max-width: 760px)` | 1 |
| <a id="u-d37ed36f94"></a>L454 | `.mk-stats` | `@media (max-width: 760px)` | 3 |
| <a id="u-b2c972b6e2"></a>L455 | `.mk-stats div` | `@media (max-width: 760px)` | 4 |
| <a id="u-324f89b89b"></a>L456 | `.mk-stats dd` | `@media (max-width: 760px)` | 2 |
| <a id="u-4ab9c4af83"></a>L457 | `.mk-tools` | `@media (max-width: 760px)` | 1 |
| <a id="u-0e3256c8e2"></a>L458 | `.mk-frames` | `@media (max-width: 760px)` | 3 |
| <a id="u-4b5cbc62d4"></a>L459 | `.mk-frames button` | `@media (max-width: 760px)` | 4 |
| <a id="u-e3d3201ac7"></a>L460 | `.mk-indicators` | `@media (max-width: 760px)` | 1 |
| <a id="u-a1443d456e"></a>L461 | `.mk-indicators button` | `@media (max-width: 760px)` | 2 |
| <a id="u-8678b78c10"></a>L462 | `.mk-indicators .mk-zoom` | `@media (max-width: 760px)` | 1 |
| <a id="u-e47ecc1489"></a>L463 | `.mk-indicators > i:last-of-type` | `@media (max-width: 760px)` | 2 |
| <a id="u-a55eb8f2dd"></a>L464 | `.mk-indicators .mk-max` | `@media (max-width: 760px)` | 1 |
| <a id="u-e388dd1d69"></a>L465 | `.mk-chart` | `@media (max-width: 760px)` | 1 |
| <a id="u-52eee9291e"></a>L466 | `.mk-mine` | `@media (max-width: 760px)` | 1 |
| <a id="u-5636751043"></a>L467 | `.mk-mine h3` | `@media (max-width: 760px)` | 2 |
| <a id="u-95655e257b"></a>L468 | `.market-view .mk-main.is-max` | `@media (max-width: 760px)` | 2 |
| <a id="u-d7f7e3d1d5"></a>L471–475 | `@media (prefers-reduced-motion: reduce)` |  | 2 条子规则 |
| <a id="u-aec148a266"></a>L472 | `.mk-flash.on` | `@media (prefers-reduced-motion: reduce)` | 1 |
| <a id="u-29ef68591f"></a>L473–474 | `.market-view .mk-ticket.panel, .mk-crowd-bar i` | `@media (prefers-reduced-motion: reduce)` | 1 |

### `public/_v024/minigames/pass/reveal.css` <a id="f-b22b48b1ea"></a>

> 开盒动画的样式，由 `index.html` 在 `draw.css` 之后加载：全屏外壳、连抽进度、3D 画布的光晕与撕条提示、摊开全部结果的卡墙、放大亮相和关键帧，并为横屏手机压缩上下两条。类名以 `rv-`、`hb-`、`spot-` 开头。

- 类型 css · 180 行 · 12,141 字节 · blob `11bef15d75` · 解析：postcss · 索引单元 128
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)
- 引用：[`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7)

#### <a id="u-6ec112a39a"></a>L1 · 开盒动画：外壳、3D 盒子的光晕与撕条提示、十连 / 百连的盒墙。

文件开头的说明注释，没有样式。

#### <a id="u-6489a7f7eb"></a>L3–53 · 外壳

全屏外壳 `.rv` 的布局：顶部标题、声音和跳过按钮，一行星级统计，中间舞台，底部提示和主按钮，提示里的星级按品质着色、棱彩版是彩虹渐变字；还定义各品质和棱彩版的光色 `--g`；整个界面禁止选中文字，免得拖动时变成拖拽选区。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b99321fc50"></a>L4–17 | `.rv` |  | 12 |
| <a id="u-db3b90d777"></a>L18 | `.rv .r-common` |  | 1 |
| <a id="u-b314242023"></a>L19 | `.rv .r-rare` |  | 1 |
| <a id="u-662739b996"></a>L20 | `.rv .r-epic` |  | 1 |
| <a id="u-c952382483"></a>L21 | `.rv .r-legendary` |  | 1 |
| <a id="u-a6b7257d58"></a>L22 | `.rv .r-ultimate` |  | 1 |
| <a id="u-f0bf5af1e5"></a>L23 | `.rv .prism` |  | 1 |
| <a id="u-1ec66059c7"></a>L24–26 | `.rv-bar, .rv-tally, .rv-foot` |  | 3 |
| <a id="u-3facb06b47"></a>L27 | `.rv-bar` |  | 4 |
| <a id="u-912e374f42"></a>L28 | `.rv-bar p` |  | 5 |
| <a id="u-c34227bf9f"></a>L29 | `.rv-bar strong` |  | 3 |
| <a id="u-ef44de58fb"></a>L30–31 | `.rv-bar small, .rv-tip small` |  | 2 |
| <a id="u-6e3daec495"></a>L32–33 | `.rv-sound, .rv-skip` |  | 11 |
| <a id="u-852e8de9d0"></a>L34 | `.rv-sound` |  | 1 |
| <a id="u-d12de4560c"></a>L35 | `.rv-tally` |  | 5 |
| <a id="u-29d203d80c"></a>L36 | `.rv-tally:empty` |  | 1 |
| <a id="u-2564846b70"></a>L37 | `.rv-tally span` |  | 3 |
| <a id="u-d1615799cb"></a>L38 | `.rv-tally i` |  | 4 |
| <a id="u-47efb7a375"></a>L39 | `.rv-tally b` |  | 1 |
| <a id="u-455c76ec5b"></a>L40 | `.rv-stage` |  | 5 |
| <a id="u-a5734cf642"></a>L41 | `.rv-foot` |  | 6 |
| <a id="u-ee0a010d01"></a>L42 | `.rv-tip` |  | 8 |
| <a id="u-e31f7583ad"></a>L43 | `.rv-tip small` |  | 1 |
| <a id="u-5ee71006bb"></a>L44–45 | `.rv-tip b, .spot-card p b` |  | 2 |
| <a id="u-80953803af"></a>L46–47 | `.rv-tip b.prism, .spot-card p b.prism` |  | 4 |
| <a id="u-1020f2d0c9"></a>L48–49 | `.rv-tip em, .spot-card em` |  | 6 |
| <a id="u-6128f7c14d"></a>L50–51 | `.rv .rv-next, .rv .rv-next:hover` |  | 6 |
| <a id="u-b6f4ab4c50"></a>L52 | `.rv-next:disabled` |  | 1 |
| <a id="u-88c32f6535"></a>L53 | `@keyframes rv-in` |  | 1 条子规则 |
| <a id="u-476a641ab1"></a>L53 | `from` | `@keyframes rv-in` | 1 |

#### <a id="u-12529e46c5"></a>L55–63 · 连抽逐张翻开时的进度：十张以内是一排小卡槽，更多时是一条进度条。

连抽进度条 `.rv-track`，只在逐张翻开（`dealing`）阶段显示：十张以内是一排小卡槽，翻开的放上缩略图并用品质色描边；更多时是一条细进度条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-66288f109a"></a>L56 | `.rv-track` |  | 7 |
| <a id="u-2c9031e832"></a>L57 | `.rv-track:empty` |  | 1 |
| <a id="u-d7ea956515"></a>L58 | `.rv[data-phase="dealing"] .rv-track` |  | 1 |
| <a id="u-bab6752970"></a>L59 | `.rv-track i` |  | 6 |
| <a id="u-a5f0f4cddf"></a>L60 | `.rv-track .on` |  | 2 |
| <a id="u-918d2f37ce"></a>L61 | `.rv-track img` |  | 4 |
| <a id="u-44f3acee61"></a>L62 | `.rv-track.bar` |  | 5 |
| <a id="u-0427d25cac"></a>L63 | `.rv-track.bar b` |  | 5 |

#### <a id="u-9520048fe2"></a>L65 · 3D 画布与品质光晕

小节标题，样式在紧接着的下一段。

#### <a id="u-36236d0a77"></a>L66–89 · 上下边缘淡出，盒子滑出画面和挂带伸出画面时不会被切出一条直线。

3D 画布容器 `.rv-view`（上下边缘淡出）和品质光晕 `.rv-aura`：开盒蓄势时亮起并呼吸，出卡后收起（普通卡留一点微光），传说另有旋转金光，6 星是旋转红光。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a53118784f"></a>L67 | `.rv-view` |  | 6 |
| <a id="u-313f257cb9"></a>L68 | `.rv-view:active` |  | 1 |
| <a id="u-85819e68c6"></a>L69 | `.rv-view canvas` |  | 3 |
| <a id="u-b3da11b4d2"></a>L70 | `.rv-aura` |  | 5 |
| <a id="u-ef426ec724"></a>L71 | `.rv-aura.on` |  | 1 |
| <a id="u-cc5dafadca"></a>L72 | `.rv-aura.rest` |  | 2 |
| <a id="u-4b7d0484a2"></a>L73 | `.rv-aura.rest.r-common` |  | 1 |
| <a id="u-3ad22393af"></a>L74 | `.rv-aura.r-common` |  | 2 |
| <a id="u-76ed0b423d"></a>L75 | `.rv-aura.r-rare` |  | 2 |
| <a id="u-054108fdb9"></a>L76 | `.rv-aura.r-epic` |  | 2 |
| <a id="u-f591766da7"></a>L77 | `.rv-aura.r-legendary` |  | 2 |
| <a id="u-4106eee2c0"></a>L78 | `.rv-aura.r-ultimate` |  | 2 |
| <a id="u-d7298043be"></a>L79–80 | `.rv-aura::before, :is(.rv-aura.r-legendary, .rv-aura.r-ultimate)::after` |  | 5 |
| <a id="u-0191a36f0b"></a>L81–88 | `.rv-aura::before` |  | 6 |
| <a id="u-aacf75a303"></a>L89 | `:is(.rv-aura.r-legendary, .rv-aura.r-ultimate)::after` |  | 4 |

#### <a id="u-545dd11799"></a>L91–95 · 光芒图是金色的，6 星转成红色，棱彩版退成银白。

光芒图本来是金色的：6 星用滤镜转成红色，棱彩版退成银白；撕盒时的光晕 `.rv-aura` 和放大亮相 `.spot-card` 都用。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8c13385654"></a>L92–93 | `.rv-aura.r-ultimate::after, .spot-card.r-ultimate::before` |  | 1 |
| <a id="u-6c3bfc2195"></a>L94–95 | `.rv-aura.prism::after, .spot-card.prism::before` |  | 1 |

#### <a id="u-d4af6aa3f0"></a>L97–102 · 撕条提示：跟着盒顶易撕条的位置走，从右端往左滑过去。坐标由 reveal.js 每帧写入。

撕封条的手势提示 `.rv-hint`：只在 `data-phase="sealed"` 时显示，圆点从易撕条右端往左滑，旁边写「按住往左撕」。位置 `--x` / `--y` 和滑动距离 `--run` 由 `reveal.js` 的 `seam` 回调写入。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-dcfa3b6c40"></a>L98 | `.rv-hint` |  | 9 |
| <a id="u-97992bec8a"></a>L99 | `.rv[data-phase="sealed"] .rv-hint` |  | 1 |
| <a id="u-225654d54e"></a>L100 | `.rv-hint i` |  | 9 |
| <a id="u-bd65cec6a8"></a>L101 | `.rv-hint span` |  | 7 |
| <a id="u-bc7e6233f9"></a>L102 | `@keyframes rv-swipe` |  | 4 条子规则 |
| <a id="u-d1469b9ac6"></a>L102 | `0%, 8%` | `@keyframes rv-swipe` | 2 |
| <a id="u-18ea5245d0"></a>L102 | `20%` | `@keyframes rv-swipe` | 1 |
| <a id="u-e0dbf2b492"></a>L102 | `68%` | `@keyframes rv-swipe` | 2 |
| <a id="u-80a53a84c3"></a>L102 | `84%, 100%` | `@keyframes rv-swipe` | 2 |

#### <a id="u-1b0123f0ab"></a>L104–153 · 十连 / 百连：盒墙

盒墙 `.rv-wall`：按舞台宽高算出盒宽 `--w`，使整面墙放得下。百连横屏 20×5、竖屏 10×10；十连（`.few`）横屏 5×2、竖屏 4 列；单张（`.one`）只放一盒。`.hb` 是一个盒子，由光晕 `.hb-halo`、盒面 `.hb-pack`、卡面 `.hb-face` 组成；右上角的 `.hb-style` 是特殊款式的 ✦ 标记；`.opened` 时封条飞出、盒子落下、卡面升起，光晕强弱随品质变化。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ddc2260bef"></a>L105–125 | `.rv-wall` |  | 18 |
| <a id="u-de3c849a9f"></a>L126 | `.rv-wall.few` |  | 5 |
| <a id="u-55e96ad525"></a>L127 | `.rv-wall.one` |  | 3 |
| <a id="u-bb3331a057"></a>L128–131 | `@container (max-aspect-ratio: 1/1)` |  | 2 条子规则 |
| <a id="u-86fdbb33af"></a>L129 | `.rv-wall` | `@container (max-aspect-ratio: 1/1)` | 5 |
| <a id="u-0dc2bbff14"></a>L130 | `.rv-wall.few` | `@container (max-aspect-ratio: 1/1)` | 3 |
| <a id="u-1c8f3dcf2c"></a>L132 | `.hb` |  | 11 |
| <a id="u-dd8619c84c"></a>L133–134 | `.hb-pack, .hb-face` |  | 4 |
| <a id="u-191b3619be"></a>L135 | `.hb-pack i` |  | 3 |
| <a id="u-a8611a1104"></a>L136 | `.hb-pack i:first-child` |  | 2 |
| <a id="u-3d9a15777b"></a>L137 | `.hb-pack i:last-child` |  | 1 |
| <a id="u-b47f3653be"></a>L138 | `.hb-halo` |  | 8 |
| <a id="u-7a166a8113"></a>L139 | `.opened.r-rare .hb-halo` |  | 1 |
| <a id="u-011e2b5b25"></a>L140 | `.opened.r-epic .hb-halo` |  | 1 |
| <a id="u-087ab11ff4"></a>L141 | `.opened:is(.r-legendary, .r-ultimate) .hb-halo` |  | 2 |
| <a id="u-2caa1dc02d"></a>L142–144 | `@media (hover: hover)` |  | 1 条子规则 |
| <a id="u-455fe6d8f1"></a>L143 | `.hb:not(.opened):hover .hb-pack` | `@media (hover: hover)` | 1 |
| <a id="u-8fd1b99a79"></a>L145 | `.hb-face` |  | 4 |
| <a id="u-8e283fbcbc"></a>L146 | `.hb-face img` |  | 4 |
| <a id="u-5a1374dc75"></a>L147 | `.hb-new` |  | 9 |
| <a id="u-ca24a3e71a"></a>L148 | `.hb-name` |  | 11 |
| <a id="u-8e29f66865"></a>L149 | `.hb-style` |  | 7 |
| <a id="u-bc73f89810"></a>L150 | `.opened .hb-face` |  | 2 |
| <a id="u-8237d4aa88"></a>L151 | `.opened .hb-name` |  | 1 |
| <a id="u-7da1b0f9b5"></a>L152 | `.opened .hb-pack` |  | 2 |
| <a id="u-fa1dfc7ab2"></a>L153 | `.opened .hb-pack i:first-child` |  | 1 |

#### <a id="u-f39c8e03c8"></a>L155–164 · 放大亮相

把单张卡放大到舞台中间的 `.rv-spot` 与 `.spot-card`，传说背后有旋转金光，6 星是红光；带 `hold` 时可点击关闭。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8d0ada0590"></a>L156 | `.rv-spot` |  | 9 |
| <a id="u-7365c05304"></a>L157 | `.rv-spot.show` |  | 1 |
| <a id="u-db4d3c4e25"></a>L158 | `.rv-spot.show.hold` |  | 2 |
| <a id="u-50ae0f10ed"></a>L159 | `.spot-card` |  | 6 |
| <a id="u-86ba2cdbe8"></a>L160 | `.spot-face` |  | 5 |
| <a id="u-0e2195ee19"></a>L161 | `.spot-face img` |  | 5 |
| <a id="u-e55f737de7"></a>L162 | `.spot-card:is(.r-legendary, .r-ultimate)::before` |  | 10 |
| <a id="u-750471795c"></a>L163 | `.spot-card p` |  | 7 |
| <a id="u-da9a2a4792"></a>L164 | `.spot-card small` |  | 4 |

#### <a id="u-f08d812e25"></a>L166–172 · 关键帧

盒墙和光晕用到的关键帧，都以 `hb-` 开头：呼吸、旋转、卡面升起、放大、封条飞出和盒子落下。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-366f3af239"></a>L167 | `@keyframes hb-pulse` |  | 2 条子规则 |
| <a id="u-52fa2da9b4"></a>L167 | `from` | `@keyframes hb-pulse` | 1 |
| <a id="u-e1ae38c014"></a>L167 | `to` | `@keyframes hb-pulse` | 1 |
| <a id="u-e5c719778a"></a>L168 | `@keyframes hb-spin` |  | 1 条子规则 |
| <a id="u-cf4f28a6a4"></a>L168 | `to` | `@keyframes hb-spin` | 1 |
| <a id="u-e418718b51"></a>L169 | `@keyframes hb-rise` |  | 1 条子规则 |
| <a id="u-91206648f9"></a>L169 | `from` | `@keyframes hb-rise` | 2 |
| <a id="u-86fea8e8ea"></a>L170 | `@keyframes hb-pop` |  | 1 条子规则 |
| <a id="u-2e95285651"></a>L170 | `from` | `@keyframes hb-pop` | 2 |
| <a id="u-ec30d821a1"></a>L171 | `@keyframes hb-strip` |  | 1 条子规则 |
| <a id="u-94c638675e"></a>L171 | `to` | `@keyframes hb-strip` | 2 |
| <a id="u-2966cab1f6"></a>L172 | `@keyframes hb-drop` |  | 1 条子规则 |
| <a id="u-c430a8cb2a"></a>L172 | `to` | `@keyframes hb-drop` | 2 |

#### <a id="u-961ef747ba"></a>L174–180 · 横屏手机：压缩上下两条，把高度留给舞台。

横屏手机上压缩顶部和底部、缩小进度卡槽，把高度留给舞台。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e01c7207e7"></a>L175–180 | `@media (orientation: landscape) and (max-height: 520px)` |  | 4 条子规则 |
| <a id="u-f9ae59df81"></a>L176 | `.rv-bar` | `@media (orientation: landscape) and (max-height: 520px)` | 1 |
| <a id="u-7604228c5a"></a>L177 | `.rv-foot` | `@media (orientation: landscape) and (max-height: 520px)` | 2 |
| <a id="u-42701606ab"></a>L178 | `.rv-next` | `@media (orientation: landscape) and (max-height: 520px)` | 1 |
| <a id="u-35f6702a08"></a>L179 | `.rv-track i` | `@media (orientation: landscape) and (max-height: 520px)` | 1 |

### `public/_v024/minigames/pass/showcase.css` <a id="f-3ebf5c792a"></a>

> 公开展示页样式表（showcase.css）：为独立公开分享页面定义深色背景与金色主题变量、最大宽 980px 居中容器与品牌页眉页脚、左右双列展示卡片网格（卡面大图区与右侧信息/操作列）以及移动端单列响应式布局和加载/错误提示样式。

- 类型 css · 61 行 · 4,037 字节 · blob `4a4515cef1` · 解析：postcss · 索引单元 42
- 被引用：[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)

#### <a id="u-479d080198"></a>L1–61 · (文件开头)

公开分享展示页样式表 showcase.css：定义深色主题变量与背景、居中内容外壳（品牌页眉与页脚）、展示卡片的双列网格（左侧大卡面与右侧玩家头像/卡名/品质款式/钢印磨损详情及按钮组），并适配窄屏手机单列布局。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ab19bd7e3c"></a>L1–10 | `:root` |  | 8 |
| <a id="u-b8ba3685aa"></a>L11 | `*` |  | 1 |
| <a id="u-06f654d3d7"></a>L12 | `html, body` |  | 2 |
| <a id="u-0528ed2d8d"></a>L13–18 | `body` |  | 4 |
| <a id="u-0bc1f98ff7"></a>L19 | `.showcase-shell` |  | 3 |
| <a id="u-347001ae5e"></a>L20 | `.showcase-brand` |  | 6 |
| <a id="u-38233fdb9d"></a>L21 | `.showcase-mark` |  | 8 |
| <a id="u-799e931ec3"></a>L22 | `.showcase-mark span` |  | 8 |
| <a id="u-8243aecf8f"></a>L23 | `.showcase-label` |  | 4 |
| <a id="u-57f28dbd64"></a>L24 | `.showcase-content` |  | 1 |
| <a id="u-1a602c37bf"></a>L25 | `.showcase-loading, .showcase-error` |  | 2 |
| <a id="u-729614263e"></a>L26 | `.showcase-error strong` |  | 4 |
| <a id="u-43efca56df"></a>L27–36 | `.showcase-card` |  | 8 |
| <a id="u-5331d433fe"></a>L37 | `.showcase-copy` |  | 1 |
| <a id="u-cc0ea83cc4"></a>L38 | `.showcase-kicker` |  | 4 |
| <a id="u-af812a54d6"></a>L39 | `.showcase-copy h1` |  | 5 |
| <a id="u-2ed151b8d5"></a>L40 | `.showcase-copy p` |  | 5 |
| <a id="u-aae026eaa5"></a>L41 | `.showcase-details` |  | 6 |
| <a id="u-a9f0ad02b9"></a>L42 | `.showcase-details span` |  | 2 |
| <a id="u-42411f42ed"></a>L43 | `.showcase-owner` |  | 3 |
| <a id="u-df3b65976a"></a>L44 | `.showcase-owner b` |  | 2 |
| <a id="u-6911436b70"></a>L45 | `.showcase-actions` |  | 4 |
| <a id="u-dbc3115511"></a>L46 | `.showcase-button` |  | 9 |
| <a id="u-d5973d3764"></a>L47 | `.showcase-button.secondary` |  | 4 |
| <a id="u-90d15a59f2"></a>L48 | `.showcase-art` |  | 2 |
| <a id="u-5be57b6c90"></a>L49 | `.showcase-art-frame` |  | 7 |
| <a id="u-b07fd82556"></a>L50 | `.showcase-art-frame img` |  | 4 |
| <a id="u-d90b2f771e"></a>L51 | `.showcase-footer` |  | 6 |
| <a id="u-a2107bf704"></a>L52–58 | `@media (max-width: 680px)` |  | 5 条子规则 |
| <a id="u-ffc7bf0122"></a>L53 | `.showcase-shell` | `@media (max-width: 680px)` | 1 |
| <a id="u-db36391fb3"></a>L54 | `.showcase-brand` | `@media (max-width: 680px)` | 3 |
| <a id="u-20f259862e"></a>L55 | `.showcase-card` | `@media (max-width: 680px)` | 3 |
| <a id="u-ec98344f74"></a>L56 | `.showcase-art` | `@media (max-width: 680px)` | 1 |
| <a id="u-2645af4758"></a>L57 | `.showcase-art-frame` | `@media (max-width: 680px)` | 1 |
| <a id="u-9a8e2d9281"></a>L59 | `.ostars-1` |  | 1 |
| <a id="u-8f80ee6f9d"></a>L59 | `.ostars-2` |  | 1 |
| <a id="u-f71da1ec65"></a>L59 | `.ostars-3` |  | 1 |
| <a id="u-794facaeae"></a>L60 | `.ostars-4` |  | 1 |
| <a id="u-da2e486ef7"></a>L60 | `.ostars-5` |  | 1 |
| <a id="u-3ae109c6bf"></a>L60 | `.ostars-6` |  | 1 |
| <a id="u-2ca721ad72"></a>L61 | `.showcase-details b` |  | 3 |

### `public/_v024/minigames/pass/style.css` <a id="f-a56c69a095"></a>

> 主界面基础样式表（style.css）：游戏主应用最先加载的核心样式——定义深色与浅色主题变量和镭射渐变 --foil、表单按钮/卡片格子/图鉴网格/弹窗提示的基础样式，以及整屏锁定外壳布局、顶栏、个人展示面板和新增的官方星级与隐藏款角标样式规则。

- 类型 css · 1,081 行 · 38,021 字节 · blob `37e59508dc` · 解析：postcss · 索引单元 399
- 被引用：[`public/_v024/minigames/pass/farm.css`](#f-64792203d4)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)

#### <a id="u-003a1fb057"></a>L1–88 · (文件开头)

全局设计变量与基础重置。`:root` 是冷灰深色方案（`--bg`、`--panel`、`--line`、`--text`、`--accent`、`--btn-*`、`--toast-*` 等），以及不随主题变化的镭射渐变 `--foil`、数字字体 `--display`、品牌宋体 `--serif` 和印章色 `--seal`；浅色主题把同名变量换成浅灰底白面板的方案。`--accent` 是中性强调色：深色下近白，亮色下近黑。另含盒模型、中文字体栈、`.hidden` 和 2px `--accent` 焦点描边。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-81aceb6579"></a>L1–34 | `:root` |  | 31 |
| <a id="u-6f5e17a2e8"></a>L36–63 | `body` |  | 26 |
| <a id="u-af898941f1"></a>L65 | `*` |  | 2 |
| <a id="u-d781be7641"></a>L67–75 | `html, body` |  | 7 |
| <a id="u-658bda499b"></a>L77 | `body` |  | 2 |
| <a id="u-15ab9da614"></a>L79 | `button, input, select` |  | 1 |
| <a id="u-461d6252ba"></a>L80 | `button` |  | 1 |
| <a id="u-d2fa285913"></a>L81 | `.hidden` |  | 1 |
| <a id="u-8ac45e62e2"></a>L83–88 | `button:focus-visible, input:focus-visible, select:focus-visible` |  | 2 |

#### <a id="u-2da938d157"></a>L90–124 · 启动与登录

启动页 `.boot` 的整屏居中布局、品牌字 `.brand-mark`，以及表单 `.auth-form` 的标签、输入框和错误提示 `.form-error`。登录页的整体布局在 `ui.css` 的同名段落。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-670cb68f92"></a>L92–99 | `.boot` |  | 6 |
| <a id="u-2e4cf163a3"></a>L100 | `.boot .brand-mark` |  | 1 |
| <a id="u-9e1ac0bf23"></a>L101 | `.boot-note` |  | 3 |
| <a id="u-bfdd533c7a"></a>L103–109 | `.brand-mark` |  | 5 |
| <a id="u-f4155082a7"></a>L111 | `.auth-form` |  | 2 |
| <a id="u-13d29110d2"></a>L112 | `.auth-form label` |  | 3 |
| <a id="u-65fe436978"></a>L113–121 | `.auth-form input, .select-label select` |  | 6 |
| <a id="u-1204125f40"></a>L122 | `.auth-form input::placeholder` |  | 1 |
| <a id="u-d17b2fc290"></a>L123 | `.auth-form .btn` |  | 1 |
| <a id="u-0fe4128e08"></a>L124 | `.form-error` |  | 4 |

#### <a id="u-37175368b6"></a>L126–150 · buttons

通用按钮体系 `.btn`：边框/背景/文字全部取 `--btn-border`、`--btn-bg`、`--btn-text` 变量，圆角 10px，`:disabled` 时 `opacity: .36` 且 `cursor: not-allowed`。修饰类：`.primary`（`--accent` 实底 + `--accent-ink` 文字，hover 用 `filter: brightness(.96)`）、`.ghost`（透明底）、`.small`（紧凑尺寸、圆角 6px）、`.wide`（`width: 100%`）；登录表单、抽屉操作区和各弹窗的 `modal-actions` 都用它。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bed1847a73"></a>L128–137 | `.btn` |  | 8 |
| <a id="u-619836dc92"></a>L138 | `.btn:hover` |  | 2 |
| <a id="u-d7649b7250"></a>L139 | `.btn:disabled` |  | 2 |
| <a id="u-900cd4fc1c"></a>L140–145 | `.btn.primary` |  | 4 |
| <a id="u-4ad930d6c4"></a>L146 | `.btn.primary:hover` |  | 2 |
| <a id="u-b0d19dcf99"></a>L147 | `.btn.ghost` |  | 1 |
| <a id="u-753dd626f7"></a>L148 | `.btn.ghost:hover` |  | 1 |
| <a id="u-e302dbe18c"></a>L149 | `.btn.small` |  | 3 |
| <a id="u-2419e9d33b"></a>L150 | `.btn.wide` |  | 1 |

#### <a id="u-69d8a22dab"></a>L152–287 · 主界面外壳

主界面外壳：吸顶的 `.topbar`、品牌区 `.brand-lockup`、余额胶囊 `.balance-pill` 与点开后的 `.balance-popover`、内容区 `.content`、通用面板 `.panel` 和标题行 `.panel-head`、灰色小字 `.muted`。印章与缘元图标的最终外观在 `ui.css`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b59aa4d553"></a>L154–158 | `.game` |  | 3 |
| <a id="u-5c69c45076"></a>L160–171 | `.topbar` |  | 10 |
| <a id="u-7a1a60cbe1"></a>L172–178 | `.topbar-left, .topbar-right` |  | 4 |
| <a id="u-3fe490fff6"></a>L179 | `.topbar-right` |  | 1 |
| <a id="u-9693b0712d"></a>L181–186 | `.brand-lockup` |  | 4 |
| <a id="u-13cebee80a"></a>L187–199 | `.brand-logo` |  | 11 |
| <a id="u-6e38021207"></a>L200 | `.brand-text` |  | 1 |
| <a id="u-58a57809b3"></a>L201–207 | `.brand-sub` |  | 5 |
| <a id="u-8019040273"></a>L209 | `.balance-wrap` |  | 1 |
| <a id="u-76e4bb6cec"></a>L210–221 | `.balance-pill` |  | 10 |
| <a id="u-617104660a"></a>L222 | `.balance-pill:hover` |  | 1 |
| <a id="u-03a3381087"></a>L223 | `.balance-pill.open` |  | 1 |
| <a id="u-1e4f913d24"></a>L224–234 | `.coin-mark` |  | 9 |
| <a id="u-e69a9e0cc1"></a>L235 | `#balance` |  | 2 |
| <a id="u-809550279f"></a>L236–249 | `.balance-popover` |  | 12 |
| <a id="u-d382a06b3d"></a>L250–256 | `.balance-popover-label` |  | 5 |
| <a id="u-8d080dff56"></a>L257–264 | `.balance-popover-value` |  | 6 |
| <a id="u-0f2b00f662"></a>L266–268 | `.content` |  | 1 |
| <a id="u-b2571649b4"></a>L270 | `.view` |  | 1 |
| <a id="u-f85a952f7c"></a>L271–278 | `.panel` |  | 6 |
| <a id="u-eb25f25609"></a>L279–285 | `.panel-head` |  | 5 |
| <a id="u-3d586074bc"></a>L286 | `.panel h2` |  | 3 |
| <a id="u-5b942d1a9f"></a>L287 | `.muted` |  | 4 |

#### <a id="u-9b13b53357"></a>L288–373 · guide / home · 第1部分

首页基础样式：轮播 `.guide-carousel-viewport`/`.guide-carousel-track` 的拖动与翻页过渡（`app.js` 的 `showGuideSlide()` 写位移，拖动时加 `.dragging` 取消过渡），文字按钮 `.link-btn`，公告行 `.notice-row` 及标签 `.notice-tag`（三种 `kind-*` 类名来自 `noticeKindClass()`，现在配色相同），活动卡 `.event-card`，以及「更多」弹窗的 `.guide-more-item`。轮播每页的盒面样式在 `ui.css`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f03ba7e504"></a>L289–295 | `.guide-carousel-viewport` |  | 5 |
| <a id="u-4d4cac495f"></a>L296 | `.guide-carousel.dragging .guide-carousel-viewport` |  | 1 |
| <a id="u-001faae6b6"></a>L297–302 | `.guide-carousel-track` |  | 4 |
| <a id="u-45961a57f4"></a>L303 | `.guide-carousel.dragging .guide-carousel-track` |  | 1 |
| <a id="u-2f1b202273"></a>L304–311 | `.link-btn` |  | 6 |
| <a id="u-0134fd3521"></a>L312 | `.link-btn:hover` |  | 1 |
| <a id="u-6966ea432b"></a>L313 | `.notice-list` |  | 1 |
| <a id="u-9450df864f"></a>L314–327 | `.notice-row` |  | 12 |
| <a id="u-b33889261e"></a>L328 | `.notice-row:first-child` |  | 1 |
| <a id="u-d6feee4833"></a>L329 | `.notice-row:hover` |  | 1 |
| <a id="u-24e7601a64"></a>L330–337 | `.notice-tag` |  | 6 |
| <a id="u-fa109e45e7"></a>L338 | `.notice-tag.kind-announce` |  | 2 |
| <a id="u-1916bb06ed"></a>L339 | `.notice-tag.kind-update` |  | 2 |
| <a id="u-7441363630"></a>L340 | `.notice-tag.kind-activity` |  | 2 |
| <a id="u-9314e8551f"></a>L341 | `.notice-title` |  | 5 |
| <a id="u-0f9e577bbe"></a>L342 | `.notice-date` |  | 3 |
| <a id="u-1aaba4dedb"></a>L343 | `.event-list` |  | 2 |
| <a id="u-6747b0c4d0"></a>L344–355 | `.event-card` |  | 10 |
| <a id="u-76b4db57f9"></a>L356 | `.event-card:hover` |  | 2 |
| <a id="u-65eb985b16"></a>L357–366 | `.event-badge` |  | 8 |
| <a id="u-b46216bad7"></a>L367 | `.event-card strong` |  | 1 |
| <a id="u-8a0a57093d"></a>L368 | `.event-card > span:last-child` |  | 3 |
| <a id="u-fd00f4b8da"></a>L369 | `.guide-more-list` |  | 2 |
| <a id="u-1e26c82f1a"></a>L370 | `.guide-more-item` |  | 4 |
| <a id="u-0f722d0f15"></a>L371 | `.guide-more-head` |  | 5 |
| <a id="u-4fad66a8f1"></a>L372 | `.guide-more-head strong` |  | 1 |
| <a id="u-63f44847c6"></a>L373 | `.guide-more-head .notice-date` |  | 1 |

#### <a id="u-a90da21bde"></a>L374 · guide / home · 第2部分

「更多」弹窗里公告正文段落 `.guide-more-item p` 的灰色小字样式，内容由 `openGuideMore()` 渲染。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-edc5219f87"></a>L374 | `.guide-more-item p` |  | 4 |

#### <a id="u-4c95640ec4"></a>L376–421 · 抽卡结果与仓库：同一种小卡片，字直接排在卡面下面，不再套框

抽卡结果和仓库共用的网格与小卡片 `.pass-tile`：上面是卡面 `.art`（带「新」标、特殊款式名角标 `.tile-finish` 和回收金额），下面依次是单行名称、星级、磨损等级与钢印号，按下时卡面略缩；还有品质标签 `.rarity` 的颜色和空态 `.empty`。屏幕外的卡片延后渲染。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0629fff7ae"></a>L377–378 | `.result-grid, .inventory-list` |  | 3 |
| <a id="u-8db52720f2"></a>L379–384 | `.art` |  | 4 |
| <a id="u-b19de5c5f2"></a>L385 | `.art img` |  | 4 |
| <a id="u-d637af85d3"></a>L386–394 | `.badge` |  | 7 |
| <a id="u-d5eded4302"></a>L395 | `.rarity.common` |  | 1 |
| <a id="u-59af091dd6"></a>L396 | `.rarity.rare` |  | 1 |
| <a id="u-178ca76257"></a>L397 | `.rarity.epic` |  | 1 |
| <a id="u-f3b9e9f624"></a>L398 | `.rarity.legendary` |  | 1 |
| <a id="u-4ee9530e17"></a>L399 | `.rarity.ultimate` |  | 1 |
| <a id="u-32fb28fff8"></a>L400–410 | `.tag-new` |  | 9 |
| <a id="u-939b3cd315"></a>L411 | `.pass-tile` |  | 4 |
| <a id="u-215f856e1d"></a>L412 | `.pass-tile .art` |  | 3 |
| <a id="u-00d082d9ff"></a>L413 | `.pass-tile:active .art` |  | 1 |
| <a id="u-d87b4b7c87"></a>L414 | `.pass-tile:focus-visible` |  | 3 |
| <a id="u-f728b9f790"></a>L415 | `.pass-tile h3` |  | 8 |
| <a id="u-a09780b59f"></a>L416 | `.pass-tile p` |  | 8 |
| <a id="u-069cbdf879"></a>L417 | `.pass-tile p b` |  | 2 |
| <a id="u-258df58f7e"></a>L418 | `.pass-tile .tile-serial` |  | 3 |
| <a id="u-6560235415"></a>L419 | `.tile-finish` |  | 10 |
| <a id="u-b27e3bfa85"></a>L420 | `.tile-sold` |  | 9 |
| <a id="u-6d65a6e869"></a>L421 | `.empty` |  | 4 |

#### <a id="u-6433c64c66"></a>L423–497 · collection

图鉴的下拉 `.select-label` 与 `.collection-grid`（这里的多列栅格会被后面卡面段落改成单列），以及几个共用小件：弹窗关闭按钮 `.icon-btn`、「我的」页账号文字 `.account-status`/`.player-line`、深色模式开关 `.theme-switch`。另有切换主题时全屏闪过的 `.theme-wash` 及其关键帧（`app.js` 加 `.active` 触发），和主界面各块的颜色过渡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b6aae07d16"></a>L424 | `.select-label` |  | 5 |
| <a id="u-d8df92b4f9"></a>L425 | `.select-label select` |  | 1 |
| <a id="u-f055d41302"></a>L426–430 | `.collection-grid` |  | 3 |
| <a id="u-84ab5ce0fa"></a>L431–439 | `.icon-btn` |  | 7 |
| <a id="u-a9571f99fb"></a>L440 | `.icon-btn:hover` |  | 1 |
| <a id="u-09c9df6834"></a>L441 | `.account-status` |  | 3 |
| <a id="u-1abf2b1937"></a>L442 | `.player-line` |  | 5 |
| <a id="u-c56b72babb"></a>L443–453 | `.theme-switch` |  | 9 |
| <a id="u-af9d206abd"></a>L454–464 | `.theme-switch-thumb` |  | 9 |
| <a id="u-f4fb90b26f"></a>L465 | `.theme-switch[aria-checked="true"]` |  | 2 |
| <a id="u-edbf63ca70"></a>L466 | `.theme-switch[aria-checked="true"] .theme-switch-thumb` |  | 1 |
| <a id="u-1adcf63b20"></a>L467–474 | `.theme-wash` |  | 6 |
| <a id="u-534af37cef"></a>L475–477 | `.theme-wash.active` |  | 1 |
| <a id="u-b78f22282b"></a>L478–482 | `@keyframes theme-wash` |  | 3 条子规则 |
| <a id="u-73d30365c1"></a>L479 | `0%` | `@keyframes theme-wash` | 1 |
| <a id="u-d48c0f65b0"></a>L480 | `30%` | `@keyframes theme-wash` | 1 |
| <a id="u-4051332346"></a>L481 | `100%` | `@keyframes theme-wash` | 1 |
| <a id="u-734b721fa7"></a>L483–486 | `@keyframes theme-pan` |  | 2 条子规则 |
| <a id="u-3b2a7b8615"></a>L484 | `0%` | `@keyframes theme-pan` | 1 |
| <a id="u-f5faca7b01"></a>L485 | `100%` | `@keyframes theme-pan` | 1 |
| <a id="u-743900751b"></a>L488 | `body.game-open` |  | 1 |
| <a id="u-24730b6ee4"></a>L489–497 | `body.game-open .game, body.game-open .topbar, body.game-open .panel, body.game-open .modal-card, body.game-open .balance-pill, body.game-open .event-card, body.game-open .notice-row` |  | 1 |

#### <a id="u-a97d93daf1"></a>L499–567 · modal / toast · 第1部分

通用弹窗与提示：`.modal` 遮罩、最宽 560px 且内部滚动的 `.modal-card`、标题行 `.modal-head`、按钮区 `.modal-actions` 和说明 `.modal-note`；自动售卖表单的 `.rule-group`/`.rule-row`/`.rule-hint`；概率表 `.odds-table` 与 `.odds-note`；底部居中的 `.toast` 及 `.error`/`.success` 两种边框文字色（由 `showToast()` 切换）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-544e604031"></a>L501–510 | `.modal` |  | 8 |
| <a id="u-900daafc5d"></a>L511–521 | `.modal-card` |  | 9 |
| <a id="u-af5fb6511d"></a>L522 | `.modal-head` |  | 5 |
| <a id="u-ef8a9d713e"></a>L523 | `.modal-head h3` |  | 2 |
| <a id="u-e0e1514955"></a>L524 | `.modal-actions` |  | 5 |
| <a id="u-9dd6a5e617"></a>L525 | `.modal-note` |  | 4 |
| <a id="u-9d043ad602"></a>L527 | `.rule-group` |  | 5 |
| <a id="u-e096a0c957"></a>L528 | `.rule-group-title` |  | 3 |
| <a id="u-f3f74f9956"></a>L529 | `.rule-row` |  | 7 |
| <a id="u-9578263b8a"></a>L530 | `.rule-label` |  | 3 |
| <a id="u-fca4bd6f6a"></a>L531–540 | `.rule-row input[type="number"], .rule-row input[type="text"]` |  | 7 |
| <a id="u-9555744eaf"></a>L541 | `.rule-row input[type="checkbox"]` |  | 3 |
| <a id="u-c57ae7628e"></a>L542 | `.rule-hint` |  | 4 |
| <a id="u-3180fb6da6"></a>L544 | `.odds-table` |  | 3 |
| <a id="u-22bdac3578"></a>L545 | `.odds-table th, .odds-table td` |  | 4 |
| <a id="u-9d2691df6e"></a>L546 | `.odds-table th` |  | 2 |
| <a id="u-7e519de969"></a>L547 | `.odds-table td:last-child, .odds-table th:last-child` |  | 1 |
| <a id="u-4e5e8716fb"></a>L548 | `.odds-note` |  | 4 |
| <a id="u-7cc2089ec2"></a>L550–565 | `.toast` |  | 14 |
| <a id="u-b73917d3a0"></a>L566 | `.toast.error` |  | 2 |
| <a id="u-83c779617c"></a>L567 | `.toast.success` |  | 2 |

#### <a id="u-8defae0e89"></a>L569–591 · modal / toast · 第2部分

通用界面的两档小屏适配：760px 以内收紧顶栏、印章、余额和面板内边距，隐藏 `.brand-sub`，`.panel-head` 改为纵向，图鉴下拉占满整行；520px 以内再缩小品牌字、印章、余额胶囊和缘元图标。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b73dc230fa"></a>L569–583 | `@media (max-width: 760px)` |  | 13 条子规则 |
| <a id="u-a8e35a9248"></a>L570 | `.topbar` | `@media (max-width: 760px)` | 2 |
| <a id="u-d6d579cb98"></a>L571 | `.topbar-left, .topbar-right` | `@media (max-width: 760px)` | 1 |
| <a id="u-87e08cd7c7"></a>L572 | `.brand-logo` | `@media (max-width: 760px)` | 4 |
| <a id="u-c0a86ff5de"></a>L573 | `.brand-mark` | `@media (max-width: 760px)` | 1 |
| <a id="u-582b6567db"></a>L574 | `.brand-sub` | `@media (max-width: 760px)` | 1 |
| <a id="u-d07549890b"></a>L575 | `.balance-pill` | `@media (max-width: 760px)` | 1 |
| <a id="u-a3e588e9a0"></a>L576 | `#balance` | `@media (max-width: 760px)` | 1 |
| <a id="u-36cf66d011"></a>L577 | `.content` | `@media (max-width: 760px)` | 1 |
| <a id="u-0b3b20aee3"></a>L578 | `.panel` | `@media (max-width: 760px)` | 2 |
| <a id="u-81e6c00474"></a>L579 | `.panel-head` | `@media (max-width: 760px)` | 1 |
| <a id="u-1afddafe53"></a>L580 | `.collection-grid` | `@media (max-width: 760px)` | 1 |
| <a id="u-68eba6d456"></a>L581 | `.select-label` | `@media (max-width: 760px)` | 1 |
| <a id="u-c361fb9cda"></a>L582 | `.select-label select` | `@media (max-width: 760px)` | 1 |
| <a id="u-8516e830e6"></a>L585–591 | `@media (max-width: 520px)` |  | 5 条子规则 |
| <a id="u-ded93476a1"></a>L586 | `.brand-mark` | `@media (max-width: 520px)` | 1 |
| <a id="u-3e0dfbfbcb"></a>L587 | `.brand-logo` | `@media (max-width: 520px)` | 4 |
| <a id="u-11523d5629"></a>L588 | `.balance-pill` | `@media (max-width: 520px)` | 2 |
| <a id="u-36c9897742"></a>L589 | `.coin-mark` | `@media (max-width: 520px)` | 3 |
| <a id="u-5de67d2ff1"></a>L590 | `#balance` | `@media (max-width: 520px)` | 1 |

#### <a id="u-5793f89912"></a>L593–629 · dark theme (default)

深色主题：`body.theme-dark` 把配色变量换回与 `:root` 相同的冷灰深色值，登录页和游戏内都适用；游戏内再给五档星级标签换成更亮的颜色。`theme-dark` 由 `applyTheme()` 切换。段尾两条让顶栏左对齐、右侧按钮组靠右，不限主题。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bd8bc6d774"></a>L594–622 | `body.theme-dark` |  | 27 |
| <a id="u-40f836d6d7"></a>L623 | `body.game-open.theme-dark .rarity.common` |  | 1 |
| <a id="u-e7d4ff4301"></a>L624 | `body.game-open.theme-dark .rarity.rare` |  | 1 |
| <a id="u-b78406d09f"></a>L625 | `body.game-open.theme-dark .rarity.epic` |  | 1 |
| <a id="u-f44844b629"></a>L626 | `body.game-open.theme-dark .rarity.legendary` |  | 1 |
| <a id="u-f4ed9d4431"></a>L627 | `body.game-open.theme-dark .rarity.ultimate` |  | 1 |
| <a id="u-aff0b1bad4"></a>L628 | `.topbar` |  | 1 |
| <a id="u-bb49caff48"></a>L629 | `.topbar-right` |  | 1 |

#### <a id="u-2a69cbb355"></a>L631–699 · locked main interface

游戏主界面的“锁屏”布局：`html.game-locked` 与 `body.game-open`（由 `app.js` 的 `showGame()` 添加、`showEntry()` 移除）把页面固定为 `position: fixed; inset: 0; height: 100dvh`，禁止整页滚动/回弹、文本选择与长按菜单。`.game` 变为纵向 flex，`.topbar` 顶部留出 `16px + env(safe-area-inset-top)`，`.content` 成为唯一的纵向滚动容器（`overscroll-behavior: contain`，底部 `38px + env(safe-area-inset-bottom)`）。`input`/`textarea` 恢复可选中，`img` 禁止拖拽且 `pointer-events: none`，`button` 用 `touch-action: manipulation`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5368121350"></a>L632–636 | `html.game-locked` |  | 3 |
| <a id="u-879b649f30"></a>L637–642 | `html.game-locked body` |  | 4 |
| <a id="u-4afa5557a0"></a>L643–654 | `body.game-open` |  | 10 |
| <a id="u-5f492b8e44"></a>L655–661 | `body.game-open .game` |  | 5 |
| <a id="u-fd734c4ad3"></a>L662–667 | `body.game-open .topbar` |  | 4 |
| <a id="u-41cd74c67e"></a>L668–678 | `body.game-open .content` |  | 9 |
| <a id="u-8291dd3841"></a>L679–683 | `body.game-open input, body.game-open textarea` |  | 2 |
| <a id="u-68e9a4e149"></a>L684–690 | `body.game-open img` |  | 5 |
| <a id="u-8716f0c89b"></a>L691 | `body.game-open button` |  | 1 |
| <a id="u-21aa1c4653"></a>L693–696 | `@media (max-width: 760px)` |  | 2 条子规则 |
| <a id="u-0ebcb67fed"></a>L694 | `body.game-open .topbar` | `@media (max-width: 760px)` | 1 |
| <a id="u-0a47d39ac2"></a>L695 | `html.expanded-view body.game-open .topbar` | `@media (max-width: 760px)` | 1 |
| <a id="u-90918c0a87"></a>L697–699 | `@media (max-width: 520px)` |  | 1 条子规则 |
| <a id="u-5242f4bfd8"></a>L698 | `body.game-open .content` | `@media (max-width: 520px)` | 1 |

#### <a id="u-90c362bd57"></a>L701–721 · fullscreen toggle

顶栏全屏按钮 `.fullscreen-btn`（`#fullscreenButton`）：42px 圆形，进入和退出两个图标按 `aria-pressed` 切换显示，全屏时变为 `--accent` 实底。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3684ca1d0f"></a>L702–715 | `.fullscreen-btn` |  | 12 |
| <a id="u-13a5097315"></a>L716 | `.fullscreen-btn:hover` |  | 2 |
| <a id="u-5896f0968b"></a>L717 | `.fullscreen-btn:focus-visible` |  | 2 |
| <a id="u-81490d2cee"></a>L718 | `.fullscreen-btn svg` |  | 7 |
| <a id="u-d0013b1cc5"></a>L719–720 | `.fullscreen-btn[aria-pressed="false"] .fs-exit, .fullscreen-btn[aria-pressed="true"] .fs-enter` |  | 1 |
| <a id="u-ca065bc5c1"></a>L721 | `.fullscreen-btn[aria-pressed="true"]` |  | 3 |

#### <a id="u-7c0ded2823"></a>L723–747 · collection back button

仓库和图鉴顶部的返回按钮 `.collection-back`（带 `data-sub-back`）：小号描边按钮，文字用 `--accent`，含悬浮和焦点样式。段尾的关键帧 `confirmIn` 是抽卡确认框的淡入上移，由 `draw.css` 的 `.draw-confirm-card` 使用。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-20c3d4bd28"></a>L724–739 | `.collection-back` |  | 14 |
| <a id="u-8cb60d1cb5"></a>L740 | `.collection-back span` |  | 2 |
| <a id="u-93231fac66"></a>L741 | `.collection-back:hover` |  | 2 |
| <a id="u-2d2b9e30b3"></a>L742 | `.collection-back:focus-visible` |  | 2 |
| <a id="u-edfdfd78c8"></a>L744–747 | `@keyframes confirmIn` |  | 2 条子规则 |
| <a id="u-ef7db09aeb"></a>L745 | `from` | `@keyframes confirmIn` | 2 |
| <a id="u-19f8335565"></a>L746 | `to` | `@keyframes confirmIn` | 2 |

#### <a id="u-25c593dbb8"></a>L748–762 · mobile/fullscreen adaptation

全屏按钮与返回按钮的小屏尺寸：760px 以内全屏按钮 37px，520px 以内 34px 并收紧 `.collection-back`。段尾的 `html.immersive` 规则用于无法进入原生全屏时的沉浸模式（由 `enterImmersive()` 加类），压缩顶栏上下留白并把印章缩到 36px。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7a4f5a6b55"></a>L749–752 | `@media (max-width: 760px)` |  | 2 条子规则 |
| <a id="u-62e345a408"></a>L750 | `.fullscreen-btn` | `@media (max-width: 760px)` | 2 |
| <a id="u-711748319f"></a>L751 | `.fullscreen-btn svg` | `@media (max-width: 760px)` | 2 |
| <a id="u-3bf0f70d61"></a>L753–757 | `@media (max-width: 520px)` |  | 3 条子规则 |
| <a id="u-36c91742b9"></a>L754 | `.fullscreen-btn` | `@media (max-width: 520px)` | 2 |
| <a id="u-8861682889"></a>L755 | `.fullscreen-btn svg` | `@media (max-width: 520px)` | 2 |
| <a id="u-0314000634"></a>L756 | `.collection-back` | `@media (max-width: 520px)` | 3 |
| <a id="u-e73b19b3fc"></a>L758–761 | `html.immersive body.game-open .topbar` |  | 2 |
| <a id="u-ed0a4301d7"></a>L762 | `html.immersive body.game-open .brand-logo` |  | 3 |

#### <a id="u-d92e157aad"></a>L764–781 · 横屏手机：压缩顶栏

高度不超过 560px（横屏手机）时压缩顶栏：减小内边距、印章、品牌字、全屏按钮和余额胶囊，隐藏 `.brand-sub`，并收紧 `.content` 的内边距，把高度让给内容。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-341d18a246"></a>L765–781 | `@media (max-height: 560px)` |  | 10 条子规则 |
| <a id="u-f36134cf59"></a>L766–771 | `body.game-open .topbar` | `@media (max-height: 560px)` | 4 |
| <a id="u-2d4f78889a"></a>L772 | `.topbar-left, .topbar-right` | `@media (max-height: 560px)` | 1 |
| <a id="u-d3d87e6d51"></a>L773 | `.brand-logo` | `@media (max-height: 560px)` | 4 |
| <a id="u-fee36d4725"></a>L774 | `.brand-sub` | `@media (max-height: 560px)` | 1 |
| <a id="u-5f5425d5c2"></a>L775 | `.brand-mark` | `@media (max-height: 560px)` | 1 |
| <a id="u-cbaaee0c4e"></a>L776 | `.fullscreen-btn` | `@media (max-height: 560px)` | 2 |
| <a id="u-7e6038c8db"></a>L777 | `.fullscreen-btn svg` | `@media (max-height: 560px)` | 2 |
| <a id="u-7a8833a7ee"></a>L778 | `.balance-pill` | `@media (max-height: 560px)` | 1 |
| <a id="u-ea14219c5f"></a>L779 | `#balance` | `@media (max-height: 560px)` | 1 |
| <a id="u-1868d4cb68"></a>L780 | `.content` | `@media (max-height: 560px)` | 1 |

#### <a id="u-9008d7dab0"></a>L782–791 · 320px phones: keep the brand on one line and compress the entry card

320px 级窄屏适配：`max-width: 340px` 时缩小顶栏间距、`.brand-logo`、`.brand-mark`、`.balance-pill`、`#balance` 以及全屏按钮，让品牌名保持单行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-cfe38e15f1"></a>L783–791 | `@media (max-width: 340px)` |  | 7 条子规则 |
| <a id="u-2693352b19"></a>L784 | `.topbar-left, .topbar-right` | `@media (max-width: 340px)` | 1 |
| <a id="u-c77b31b070"></a>L785 | `.brand-lockup` | `@media (max-width: 340px)` | 1 |
| <a id="u-885dc5d16c"></a>L786 | `.brand-logo` | `@media (max-width: 340px)` | 4 |
| <a id="u-e7dc988d59"></a>L787 | `.brand-mark` | `@media (max-width: 340px)` | 1 |
| <a id="u-5745573ac1"></a>L788 | `.balance-pill` | `@media (max-width: 340px)` | 1 |
| <a id="u-9e004cf997"></a>L789 | `#balance` | `@media (max-width: 340px)` | 1 |
| <a id="u-80aeb570e4"></a>L790 | `.fullscreen-btn` | `@media (max-width: 340px)` | 2 |

#### <a id="u-0011f75ade"></a>L792–811 · all mobile views and generic dialogs: compact but usable

`max-width: 520px` 时通用弹窗的紧凑样式：`.modal` 内边距 8px，`.modal-card` 限高 `calc(100dvh - 16px)`、内边距 14px、圆角 14px、`overscroll-behavior: contain`，标题 16px、`.modal-note` 11px。同时压缩自动售卖规则弹窗（`app.js` 的 `openAutoSellModal()`）里的 `.rule-group`、`.rule-row`、`.rule-hint`，其中数字/文本输入框宽 64px。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7f9e6948de"></a>L793–811 | `@media (max-width: 520px)` |  | 12 条子规则 |
| <a id="u-0d877b3dd4"></a>L794 | `.modal` | `@media (max-width: 520px)` | 1 |
| <a id="u-8c1cd6d843"></a>L795–800 | `.modal-card` | `@media (max-width: 520px)` | 4 |
| <a id="u-3cbeb3e0e5"></a>L801 | `.modal-head` | `@media (max-width: 520px)` | 1 |
| <a id="u-2faa80ae73"></a>L802 | `.modal-head h3` | `@media (max-width: 520px)` | 1 |
| <a id="u-11eb139be5"></a>L803 | `.modal-note` | `@media (max-width: 520px)` | 3 |
| <a id="u-8d6e82fdd1"></a>L804 | `.modal-actions` | `@media (max-width: 520px)` | 1 |
| <a id="u-9778584728"></a>L805 | `.rule-group` | `@media (max-width: 520px)` | 3 |
| <a id="u-feb7d47dd4"></a>L806 | `.rule-group-title` | `@media (max-width: 520px)` | 2 |
| <a id="u-460bcdf27e"></a>L807 | `.rule-row` | `@media (max-width: 520px)` | 3 |
| <a id="u-1f8eb27124"></a>L808 | `.rule-label` | `@media (max-width: 520px)` | 1 |
| <a id="u-a25074d961"></a>L809 | `.rule-row input[type="number"], .rule-row input[type="text"]` | `@media (max-width: 520px)` | 2 |
| <a id="u-12418a3db0"></a>L810 | `.rule-hint` | `@media (max-width: 520px)` | 2 |

#### <a id="u-5c7f309cd6"></a>L813–882 · v6.1 card faces, codex and showcase · 第1部分

卡面与图鉴展示区样式（上半）：`body.card-viewer-open` 锁滚动（由 `card-viewer.js` 切换）；`.art` 统一为 `1 / 2` 竖版卡面比例。图鉴顶部“我的展示”面板 `.showcase-panel`（`app.js` 渲染进 `#collectionShowcase`）左边是卡面缩略图 `.showcase-card`，右边是来源、大字卡名、资料行 `.showcase-meta`、操作按钮 `.showcase-action`（`.primary` 为 `--accent` 实底）和展示号，背景带一圈品质色光晕；`.showcase-empty` 是无卡时的单列空态。另含自定义展示弹窗的 `.showcase-picker-head`、`.showcase-auto-btn` 和限高 `min(58vh, 620px)` 可滚动的 `.showcase-picker-list`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f3323c5e53"></a>L814 | `body.card-viewer-open` |  | 1 |
| <a id="u-9a06d96af5"></a>L816 | `.art` |  | 2 |
| <a id="u-0f67491779"></a>L818 | `.collection-grid` |  | 1 |
| <a id="u-cf6d72e32f"></a>L819 | `.codex-showcase` |  | 1 |
| <a id="u-a71ef7f381"></a>L820–830 | `.showcase-panel` |  | 9 |
| <a id="u-183b9a56f9"></a>L831–832 | `.showcase-panel p, .showcase-panel h3` |  | 1 |
| <a id="u-902b676f9d"></a>L833 | `.showcase-copy` |  | 1 |
| <a id="u-c1db003096"></a>L834–835 | `.showcase-kicker, .showcase-owner` |  | 2 |
| <a id="u-54dfe86fa3"></a>L836 | `.showcase-copy h3` |  | 4 |
| <a id="u-6d6eb36a78"></a>L837 | `.showcase-meta` |  | 5 |
| <a id="u-82c1b779f2"></a>L838 | `.showcase-meta > *` |  | 1 |
| <a id="u-f1e98a7b5f"></a>L839 | `.showcase-meta b` |  | 2 |
| <a id="u-0f2447c6ce"></a>L840 | `.showcase-actions` |  | 4 |
| <a id="u-7070faf010"></a>L841–852 | `.showcase-action` |  | 10 |
| <a id="u-9509344c94"></a>L853 | `.showcase-action:hover` |  | 1 |
| <a id="u-c4b7d24239"></a>L854 | `.showcase-action.primary` |  | 4 |
| <a id="u-46bf164f49"></a>L855–865 | `.showcase-card` |  | 9 |
| <a id="u-2cd9ad6669"></a>L866 | `.showcase-card:hover` |  | 1 |
| <a id="u-fdf1197a2b"></a>L867 | `.showcase-card img` |  | 4 |
| <a id="u-b9e3661fc1"></a>L868 | `.showcase-empty` |  | 1 |
| <a id="u-6838d6ba6c"></a>L869 | `.showcase-picker-head` |  | 5 |
| <a id="u-d38fed61ff"></a>L870 | `.showcase-picker-head p` |  | 5 |
| <a id="u-4da68665ed"></a>L871–881 | `.showcase-auto-btn` |  | 9 |
| <a id="u-777ad991bf"></a>L882 | `.showcase-picker-list` |  | 6 |

#### <a id="u-9ab63008d6"></a>L883–985 · v6.1 card faces, codex and showcase · 第2部分

v6.1 样式（下半）：自定义展示弹窗的选项行 `.showcase-option`（42px 缩略卡面 + 省略号截断的名称 + 右侧标记，`.active` 时边框与标记变为强调色），以及图鉴按源文件/期分组的列表——`.dex-source` 是 `<details>`，用 `content-visibility: auto; contain-intrinsic-size: 620px` 延迟屏外渲染，`.dex-source-head` 隐藏原生三角，改用 `::after` 的 `▾` 随 `[open]` 旋转。`.dex-pairs` 为 `repeat(auto-fill, minmax(210px, 1fr))` 网格，每个 `.dex-pair` 内 `.dex-forms` 两列放精一/精二的 `.dex-form` 按钮，有 6 星卡的干员四张排成两行（`.dex-face` 比例 `1 / 2`），未点亮的 `.dex-form.locked` 图片做灰度变暗。`≤720px` 时展示面板缩小缩略图、`.dex-pairs` 改单列，`≤430px` 再缩小选项缩略图和文字；末尾把 `#collectionGrid.collection-grid` 定为单列 grid（`gap: 12px`）。`.dex-source-list` 在当前 `app.js`/`index.html` 中没有对应元素。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-233edd939b"></a>L883–896 | `.showcase-option` |  | 12 |
| <a id="u-273cb75db9"></a>L897 | `.showcase-option:hover, .showcase-option.active` |  | 1 |
| <a id="u-bf5a747b29"></a>L898 | `.showcase-option-art` |  | 5 |
| <a id="u-4d04002c5f"></a>L899 | `.showcase-option-art img` |  | 4 |
| <a id="u-a691589464"></a>L900 | `.showcase-option-info` |  | 4 |
| <a id="u-f13eaa8b71"></a>L901 | `.showcase-option-info strong` |  | 5 |
| <a id="u-6a3c1e5266"></a>L902 | `.showcase-option-info small` |  | 3 |
| <a id="u-8a585e7e79"></a>L903 | `.showcase-option-mark` |  | 3 |
| <a id="u-5bb824bdbf"></a>L904 | `.showcase-option.active .showcase-option-mark` |  | 1 |
| <a id="u-233643d8e0"></a>L906 | `.dex-source-list` |  | 2 |
| <a id="u-7806e22459"></a>L907–914 | `.dex-source` |  | 6 |
| <a id="u-09e461a860"></a>L915–924 | `.dex-source-head` |  | 8 |
| <a id="u-6bd7f15e39"></a>L925 | `.dex-source-head::-webkit-details-marker` |  | 1 |
| <a id="u-8030c01704"></a>L926 | `.dex-source-head::after` |  | 5 |
| <a id="u-df665d67f1"></a>L927 | `.dex-source[open] > .dex-source-head::after` |  | 1 |
| <a id="u-e190add243"></a>L928 | `.dex-source-title` |  | 4 |
| <a id="u-d9a103ab1b"></a>L929 | `.dex-source-title b` |  | 3 |
| <a id="u-d09fd11880"></a>L930 | `.dex-source-title i` |  | 3 |
| <a id="u-5ce9450644"></a>L931 | `.dex-source-count` |  | 3 |
| <a id="u-009d0eb1ef"></a>L932–937 | `.dex-pairs` |  | 4 |
| <a id="u-61263fe4de"></a>L938–944 | `.dex-pair` |  | 5 |
| <a id="u-eb5b63ce5b"></a>L945 | `.dex-pair-head` |  | 5 |
| <a id="u-0bcc1254eb"></a>L946 | `.dex-pair-head strong` |  | 7 |
| <a id="u-201bd5fdf1"></a>L947 | `.dex-pair-head span` |  | 3 |
| <a id="u-8d2faa028a"></a>L948 | `.dex-forms` |  | 3 |
| <a id="u-ceb4627502"></a>L949–960 | `.dex-form` |  | 10 |
| <a id="u-475bdda83a"></a>L961 | `.dex-form:focus-visible` |  | 3 |
| <a id="u-3a8be70f80"></a>L962 | `.dex-face` |  | 6 |
| <a id="u-5d15fa758c"></a>L963 | `.dex-face img` |  | 4 |
| <a id="u-ef95eca3e3"></a>L964 | `.dex-form.locked .dex-face img` |  | 2 |
| <a id="u-32c60af9bc"></a>L965 | `.dex-form.locked` |  | 1 |
| <a id="u-1379128cd4"></a>L966 | `.dex-form-meta` |  | 3 |
| <a id="u-b5c2ceb94d"></a>L967 | `.dex-state` |  | 3 |
| <a id="u-d1810d8c84"></a>L968 | `.dex-form.locked .dex-state` |  | 1 |
| <a id="u-c794955236"></a>L969–975 | `@media (max-width: 720px)` |  | 5 条子规则 |
| <a id="u-4ef98db24e"></a>L970 | `.showcase-panel` | `@media (max-width: 720px)` | 3 |
| <a id="u-9416fa6613"></a>L971 | `.showcase-empty` | `@media (max-width: 720px)` | 1 |
| <a id="u-1f11dc7730"></a>L972 | `.dex-pairs` | `@media (max-width: 720px)` | 2 |
| <a id="u-f854306e65"></a>L973 | `.dex-source-head` | `@media (max-width: 720px)` | 1 |
| <a id="u-c20fe47f53"></a>L974 | `.showcase-picker-list` | `@media (max-width: 720px)` | 1 |
| <a id="u-e6adf4cfad"></a>L976–980 | `@media (max-width: 430px)` |  | 3 条子规则 |
| <a id="u-a7eb58d04b"></a>L977 | `.showcase-option-art` | `@media (max-width: 430px)` | 1 |
| <a id="u-2956e8fee9"></a>L978 | `.dex-pair` | `@media (max-width: 430px)` | 1 |
| <a id="u-0c3825baae"></a>L979 | `.dex-pair-head strong` | `@media (max-width: 430px)` | 1 |
| <a id="u-d84c2e113d"></a>L982 | `#collectionGrid.collection-grid` |  | 2 |
| <a id="u-4d5b465911"></a>L983 | `.dex-source` |  | 1 |
| <a id="u-e05f16dc9d"></a>L985 | `#collectionGrid.collection-grid` |  | 1 |

#### <a id="u-c0d0d3ab58"></a>L987–989 · account gate helpers

找回密码弹窗里的表单 `.recover-form` 收紧字段和按钮间距。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-32daf31516"></a>L988 | `.recover-form` |  | 1 |
| <a id="u-edb679a814"></a>L989 | `.recover-form .modal-actions` |  | 1 |

#### <a id="u-f5aa74faec"></a>L991–1006 · account deletion

游客账号注销相关样式：`.btn.danger` 是透明底的危险色描边按钮（边框用 `color-mix` 混合 `--danger` 与 `--btn-border`，用于菜单抽屉的 `#deleteGuestButton`），`.btn.danger-solid` 是 `--danger` 实底白字的确认按钮（`#deleteGuestConfirm`）。`.delete-guest-target` 是 `app.js` 的 `openDeleteGuestModal()` 弹窗里显示“即将注销 / 玩家名 / 游客存档”的信息卡，带淡红边框和 `--field-bg` 底色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-25edd0eb29"></a>L992 | `.btn.danger` |  | 3 |
| <a id="u-54dffe52f0"></a>L993 | `.btn.danger:hover` |  | 2 |
| <a id="u-3612ceae48"></a>L994 | `.btn.danger-solid` |  | 3 |
| <a id="u-a151406713"></a>L995 | `.btn.danger-solid:hover` |  | 1 |
| <a id="u-2110557e1b"></a>L996–1003 | `.delete-guest-target` |  | 6 |
| <a id="u-95f4d2f5dc"></a>L1004 | `.delete-guest-target span` |  | 2 |
| <a id="u-9d0536c121"></a>L1005 | `.delete-guest-target strong` |  | 3 |
| <a id="u-63ca0cff76"></a>L1006 | `.delete-guest-target small` |  | 2 |

#### <a id="u-b49c2ea22d"></a>L1008–1080 · v54 official stars / hidden card UI badges (scoped additive rules)

主样式表新增补丁段（v54 官方星级与隐藏款规则）：定义攻略页水印大字符样式、图鉴三形态网格的居中排版规则以及隐藏款专属徽章与卡片样式的补充 CSS。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bd462f4a05"></a>L1009–1020 | `.guide-slide-glyph` |  | 12 |
| <a id="u-a998b321c4"></a>L1021 | `body.game-open.theme-dark .guide-slide-glyph` |  | 1 |
| <a id="u-89f8a9c414"></a>L1022 | `.dex-forms[data-count="3"]` |  | 1 |
| <a id="u-3a3ce5c2fe"></a>L1023 | `.dex-forms[data-count="3"] > .dex-form:last-child:nth-child(odd)` |  | 4 |
| <a id="u-74ea3cfa42"></a>L1024 | `.ostars-1` |  | 1 |
| <a id="u-41b1bfefbf"></a>L1025 | `.ostars-2` |  | 1 |
| <a id="u-1f65ca1b2e"></a>L1026 | `.ostars-3` |  | 1 |
| <a id="u-2d1ca82e87"></a>L1027 | `.ostars-4` |  | 1 |
| <a id="u-4266383ad1"></a>L1028 | `.ostars-5` |  | 1 |
| <a id="u-20d78dce74"></a>L1029 | `.ostars-6` |  | 1 |
| <a id="u-bfa38c4bb3"></a>L1030 | `.ostars-hidden` |  | 1 |
| <a id="u-2f328941ac"></a>L1031 | `body.theme-light .ostars-1` |  | 1 |
| <a id="u-17fc96ffa9"></a>L1032 | `body.theme-light .ostars-2` |  | 1 |
| <a id="u-7a65809a34"></a>L1033 | `body.theme-light .ostars-3` |  | 1 |
| <a id="u-09c92cec72"></a>L1034 | `body.theme-light .ostars-4` |  | 1 |
| <a id="u-03b74abc72"></a>L1035 | `body.theme-light .ostars-5` |  | 1 |
| <a id="u-bd1e944d28"></a>L1036 | `body.theme-light .ostars-6` |  | 1 |
| <a id="u-bd8b5677ea"></a>L1037 | `body.theme-light .ostars-hidden` |  | 1 |
| <a id="u-2d2a3ee632"></a>L1038–1042 | `.stage-chip, .dex-stage-chip` |  | 12 |
| <a id="u-4e8a10a179"></a>L1043 | `.sc-stage-1` |  | 3 |
| <a id="u-3414d08517"></a>L1044 | `.sc-stage-2` |  | 4 |
| <a id="u-582f021f39"></a>L1045 | `.sc-stage-3` |  | 3 |
| <a id="u-859a5fb566"></a>L1046 | `.sc-stage-4` |  | 3 |
| <a id="u-63d71747a8"></a>L1047 | `.tile-tags` |  | 8 |
| <a id="u-f700df10bf"></a>L1048 | `.tile-tags .tag-new` |  | 4 |
| <a id="u-3600012c38"></a>L1049 | `.pass-tile .tile-stars` |  | 4 |
| <a id="u-c7f922dcf9"></a>L1050 | `.pass-tile .tile-stars b` |  | 3 |
| <a id="u-131ca6ab70"></a>L1051 | `.tile-stage-txt` |  | 3 |
| <a id="u-df99eed8be"></a>L1052 | `.tile-style-txt` |  | 5 |
| <a id="u-220b2bbde8"></a>L1053 | `.dex-stage-chip` |  | 6 |
| <a id="u-8cb5db02ca"></a>L1054 | `.tier-dot` |  | 6 |
| <a id="u-61b75f50c8"></a>L1055 | `.td-common` |  | 1 |
| <a id="u-5f436534a7"></a>L1056 | `.td-rare` |  | 1 |
| <a id="u-67cf354018"></a>L1057 | `.td-epic` |  | 1 |
| <a id="u-8752853f96"></a>L1058 | `.td-legendary` |  | 1 |
| <a id="u-46be09ba6e"></a>L1059 | `.td-ultimate` |  | 1 |
| <a id="u-56911644fc"></a>L1060 | `.dex-hidden-badges` |  | 4 |
| <a id="u-1b777d17ca"></a>L1061 | `.dex-hidden-badge` |  | 7 |
| <a id="u-c91dd95d4a"></a>L1062 | `.dex-hidden-badge.crimson` |  | 2 |
| <a id="u-bd11074ec5"></a>L1063 | `.dex-hidden-badge.prism` |  | 2 |
| <a id="u-6953875196"></a>L1064 | `.dex-core-tag` |  | 10 |
| <a id="u-ea29143c69"></a>L1065 | `.pass-tile.hidden-style.hidden-crimson` |  | 1 |
| <a id="u-97d40f722e"></a>L1066 | `.pass-tile.hidden-style.hidden-prism` |  | 1 |
| <a id="u-8d748606c5"></a>L1068 | `.pass-tile .art` |  | 1 |
| <a id="u-635139efb9"></a>L1069 | `.pass-tile .tile-tags` |  | 10 |
| <a id="u-1c71433d48"></a>L1070 | `.pass-tile .tile-tags .tag-new` |  | 2 |
| <a id="u-c93a910da9"></a>L1071 | `.pass-tile .tile-stars` |  | 4 |
| <a id="u-95be5992eb"></a>L1072 | `.pass-tile .tile-stage-txt` |  | 3 |
| <a id="u-2902706dbf"></a>L1073 | `.badge.rarity.ostars-1, .badge.rarity.ostars-2, .badge.rarity.ostars-3, .badge.rarity.ostars-4, .badge.rarity.ostars-5, .badge.rarity.ostars-6` |  | 1 |
| <a id="u-9420f0faa8"></a>L1074 | `.dex-face` |  | 2 |
| <a id="u-f3a1ca85c5"></a>L1075 | `.dex-face .dex-stage-chip` |  | 4 |
| <a id="u-9d98f96294"></a>L1076 | `.dex-hidden-badges` |  | 3 |
| <a id="u-fc1d94fe8d"></a>L1077 | `.dex-hidden-badge` |  | 4 |
| <a id="u-069610d640"></a>L1078 | `.dex-hidden-badge.crimson` |  | 2 |
| <a id="u-e91c1b1859"></a>L1079 | `.dex-hidden-badge.prism` |  | 2 |
| <a id="u-d9db161dd0"></a>L1080 | `.dex-core-tag` |  | 8 |

### `public/_v024/minigames/pass/ui.css` <a id="f-bcb1fd8276"></a>

> 界面层样式，在 `style.css` 和 `market.css` 之后加载并覆盖它们。包含四个本地字体、品牌图标与铜钱、登录页、导航栏与滑块、页面切换过渡、盒面风格的首页轮播与首页各卡片、「我的」页、头像与编辑资料弹窗、小卡片的品质光效。配色变量定义在 `style.css`，抽卡页在 `draw.css`，开盒动画在 `reveal.css`。

- 类型 css · 474 行 · 28,159 字节 · blob `0d89157c0d` · 解析：postcss · 索引单元 333
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)
- 引用：[`public/_v024/minigames/pass/draw.css`](#f-900fc6774e)、[`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a)、[`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b)、[`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067)、[`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a)、[`public/_v024/minigames/pass/market.css`](#f-dfdbc2d1e1)、[`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e)、[`public/_v024/minigames/pass/style.css`](#f-a56c69a095)

#### <a id="u-2be28387d3"></a>L1–46 · 界面层：字体、品牌印章与缘元、导航栏、首页、我的。 在 style.css 与 market.css 之后加载，配色变量定义在 style…

文件开头：说明加载顺序与配色原则，声明 `YYZ Serif`、`Pass Print`、`Pass Print SC`、`Pass Narrow` 四个本地字体，定义手机导航栏高度变量 `--tab-h`，并指定品牌字和数字用的字体。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e91c4df9cf"></a>L5–10 | `@font-face` |  | 4 条子规则 |
| <a id="u-c5692e0bc9"></a>L11–16 | `@font-face` |  | 4 条子规则 |
| <a id="u-8e63552b32"></a>L17–22 | `@font-face` |  | 4 条子规则 |
| <a id="u-8beebcd2a1"></a>L23–28 | `@font-face` |  | 4 条子规则 |
| <a id="u-9205a28b07"></a>L30 | `:root` |  | 1 |
| <a id="u-97e6395ced"></a>L31–32 | `.brand-mark, .entry h1` |  | 2 |
| <a id="u-d77fc6e7ee"></a>L33–34 | `.panel h2, .modal-head h3` |  | 2 |
| <a id="u-130fb9175f"></a>L35 | `.panel h2` |  | 1 |
| <a id="u-b8cf9515f5"></a>L36–41 | `#balance, .balance-popover-value, .me-stats dd, .almanac-date strong, .home-codex b, .home-index strong` |  | 1 |
| <a id="u-784440d7df"></a>L42 | `button` |  | 2 |
| <a id="u-3ddd6b0c2c"></a>L43 | `button:focus:not(:focus-visible)` |  | 1 |
| <a id="u-da34507b61"></a>L45 | `.icon-sprite` |  | 4 |
| <a id="u-b4a790b4a7"></a>L46 | `.icon` |  | 8 |

#### <a id="u-02ab066a7c"></a>L48–57 · 品牌印章与缘元

品牌图标 `.brand-logo`：用图片时去掉底色，用文字时（「我的」页头像）是朱砂底的方印；缘元图标 `.coin-mark` 画成带方孔的铜钱（方孔用 `--panel` 填色），「新」角标 `.tag-new` 用印章色，并让深色模式开关打开时的圆钮与底色分得开。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-45ae0c9957"></a>L49 | `.brand-logo` |  | 5 |
| <a id="u-5c7c23a70e"></a>L50 | `img.brand-logo` |  | 1 |
| <a id="u-bcd5225adf"></a>L51–55 | `.coin-mark` |  | 1 |
| <a id="u-3538374a21"></a>L56 | `.tag-new` |  | 2 |
| <a id="u-b29b1bd8f5"></a>L57 | `.theme-switch[aria-checked="true"] .theme-switch-thumb` |  | 1 |

#### <a id="u-e838abc13a"></a>L59–85 · 启动与登录

启动页的图标、站名和重试按钮，以及登录页 `.entry` 的上下两行布局和明暗两套彩色柔光背景；右上角的明暗切换按钮 `.entry-theme` 按主题显示太阳或月亮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-442461d059"></a>L60 | `.boot` |  | 1 |
| <a id="u-587c7b8361"></a>L61 | `.boot .brand-logo` |  | 4 |
| <a id="u-81594cfb46"></a>L62 | `.boot .btn` |  | 2 |
| <a id="u-b2ae39ae5b"></a>L63–75 | `.entry` |  | 7 |
| <a id="u-9e97b5b2ae"></a>L76–82 | `.theme-dark .entry` |  | 1 |
| <a id="u-cfc4e7f363"></a>L83 | `.entry-theme` |  | 14 |
| <a id="u-6f531de277"></a>L84–85 | `.theme-dark .entry-theme .icon:first-child, .theme-light .entry-theme .icon:last-child` |  | 1 |

#### <a id="u-32f87dc945"></a>L86–141 · 一把通行证，下半截藏在登录面板后面

登录页的一把扇形通行证 `.entry-fan`（进场展开后轻轻浮动）和登录面板 `.entry-card`：手机上是贴底的圆角面板，宽屏是右侧的卡片。面板里有图标与站名、带滑块的登录/注册页签、带图标的输入框 `.auth-field`、主按钮和底部链接 `.entry-links`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-433c0d01ad"></a>L87 | `.entry-hero` |  | 4 |
| <a id="u-5c25f6cbbf"></a>L88 | `.entry-fan` |  | 4 |
| <a id="u-d4a7021e54"></a>L89–102 | `.entry-fan i` |  | 12 |
| <a id="u-a86bbcb0aa"></a>L103 | `.theme-dark .entry-fan i` |  | 1 |
| <a id="u-8955c12376"></a>L104 | `.entry-fan img` |  | 4 |
| <a id="u-cda7359456"></a>L105 | `@keyframes fan-out` |  | 1 条子规则 |
| <a id="u-76f936c830"></a>L105 | `from` | `@keyframes fan-out` | 3 |
| <a id="u-072268658c"></a>L106 | `@keyframes fan-breathe` |  | 1 条子规则 |
| <a id="u-894fa43aa8"></a>L106 | `to` | `@keyframes fan-breathe` | 1 |
| <a id="u-7190ba265a"></a>L107 | `.entry-card` |  | 7 |
| <a id="u-5c33103318"></a>L108 | `.entry-brand` |  | 4 |
| <a id="u-80a8373354"></a>L109 | `.entry-brand .brand-logo` |  | 4 |
| <a id="u-ce9fd55ca2"></a>L110 | `.entry-brand h1` |  | 3 |
| <a id="u-01ccb58705"></a>L111 | `.entry-brand p` |  | 3 |
| <a id="u-3bf3190dbc"></a>L112 | `.auth-tabs` |  | 7 |
| <a id="u-d94f9bd092"></a>L113 | `.auth-tabs::before` |  | 7 |
| <a id="u-0d0bd0851e"></a>L114 | `.theme-dark .auth-tabs::before` |  | 1 |
| <a id="u-cdc3487bf7"></a>L115 | `.auth-tabs:has(#authRegisterTab.active)::before` |  | 1 |
| <a id="u-e328f735c6"></a>L116 | `.auth-tab` |  | 7 |
| <a id="u-ba25b52dec"></a>L117 | `.auth-tab.active` |  | 2 |
| <a id="u-f67da43deb"></a>L118 | `.auth-form input` |  | 2 |
| <a id="u-67b8199b7c"></a>L119 | `.auth-field` |  | 1 |
| <a id="u-a47f0676f2"></a>L120 | `.auth-field .icon` |  | 7 |
| <a id="u-093c79c2c9"></a>L121 | `.auth-field input` |  | 3 |
| <a id="u-494180353f"></a>L122 | `.auth-field input:focus` |  | 3 |
| <a id="u-b09e93f394"></a>L123 | `#authForm` |  | 1 |
| <a id="u-8cdccd5433"></a>L124 | `#authForm .btn` |  | 1 |
| <a id="u-718602bb54"></a>L125 | `#authForm .form-error` |  | 1 |
| <a id="u-0c600f67f4"></a>L126 | `#authForm .form-error:empty` |  | 1 |
| <a id="u-6cca699701"></a>L127 | `.auth-form label` |  | 1 |
| <a id="u-4088a892ff"></a>L128 | `.entry .btn.wide` |  | 3 |
| <a id="u-522ee2cb4f"></a>L129 | `.entry-card > .btn.wide` |  | 1 |
| <a id="u-a7cd4b899f"></a>L130 | `.entry-links` |  | 4 |
| <a id="u-c940f05118"></a>L131 | `.entry-links .link-btn` |  | 4 |
| <a id="u-6fc2248127"></a>L132 | `.entry-note` |  | 6 |
| <a id="u-10d89d117d"></a>L133–138 | `@media (min-width: 900px)` |  | 4 条子规则 |
| <a id="u-9297c64a4f"></a>L134 | `.entry` | `@media (min-width: 900px)` | 2 |
| <a id="u-76ae0c9910"></a>L135 | `.entry-hero` | `@media (min-width: 900px)` | 1 |
| <a id="u-b19374de32"></a>L136 | `.entry-fan` | `@media (min-width: 900px)` | 2 |
| <a id="u-e60fa85d28"></a>L137 | `.entry-card` | `@media (min-width: 900px)` | 5 |
| <a id="u-26405bb941"></a>L139–141 | `@media (min-width: 560px) and (max-width: 899px)` |  | 1 条子规则 |
| <a id="u-a420d583e6"></a>L140 | `.entry-card` | `@media (min-width: 560px) and (max-width: 899px)` | 2 |

#### <a id="u-53a919a82f"></a>L142–151 · 键盘弹出或横屏时把高度全让给表单

矮屏（键盘弹出或横屏）隐藏扇形通行证，把高度让给表单；另外给所有文字按钮 `.link-btn` 加上淡色下划线。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b4a4df3023"></a>L143–148 | `@media (max-height: 520px) and (max-width: 899px)` |  | 4 条子规则 |
| <a id="u-c8f326c87f"></a>L144 | `.entry` | `@media (max-height: 520px) and (max-width: 899px)` | 2 |
| <a id="u-eda960938e"></a>L145 | `.entry-hero` | `@media (max-height: 520px) and (max-width: 899px)` | 1 |
| <a id="u-bd62d4ef30"></a>L146 | `.entry-card` | `@media (max-height: 520px) and (max-width: 899px)` | 2 |
| <a id="u-2445346f5c"></a>L147 | `.entry-brand` | `@media (max-height: 520px) and (max-width: 899px)` | 1 |
| <a id="u-3c698746ed"></a>L150 | `.link-btn` |  | 3 |
| <a id="u-a3aa106b97"></a>L151 | `.link-btn:hover` |  | 1 |

#### <a id="u-1fe2e46020"></a>L153–157 · 顶栏与导航

顶栏描边、余额胶囊与全屏按钮的底色，以及导航栏 `.tab-bar` 的横向排列。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-df1aea431f"></a>L154 | `.topbar` |  | 1 |
| <a id="u-4f89d691ae"></a>L155–156 | `.balance-pill, .fullscreen-btn` |  | 1 |
| <a id="u-806e69b91a"></a>L157 | `.tab-bar` |  | 1 |

#### <a id="u-a2db8e29cb"></a>L158–174 · 安卓 APP 里本来就是全屏

APP 内隐藏全屏按钮（`.in-app`），以及导航按钮 `.tab-link` 的通用样式：当前页加粗、图标填色，并弹跳一下。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0b4f610881"></a>L159 | `.in-app .fullscreen-btn` |  | 1 |
| <a id="u-f4b904ec42"></a>L160–168 | `.tab-link` |  | 7 |
| <a id="u-e4fcb4fa2e"></a>L169 | `.tab-link:hover` |  | 1 |
| <a id="u-695165ad3f"></a>L170 | `.tab-link.active` |  | 2 |
| <a id="u-43271bf73e"></a>L171 | `.tab-link > *` |  | 1 |
| <a id="u-1c976b66db"></a>L172 | `.tab-link .icon` |  | 1 |
| <a id="u-a21dab7493"></a>L173 | `.tab-link.active .icon` |  | 2 |
| <a id="u-208e03f691"></a>L174 | `@keyframes tab-pop` |  | 2 条子规则 |
| <a id="u-1dd17263b9"></a>L174 | `35%` | `@keyframes tab-pop` | 1 |
| <a id="u-acd127a763"></a>L174 | `70%` | `@keyframes tab-pop` | 1 |

#### <a id="u-a909b222f7"></a>L175–212 · 跟着当前页滑动的底块，位置由 motion.js 写入

导航栏的滑动底块 `.tab-glide` 和各宽度的布局：761px 以上位于顶栏中间，761–1000px 只留文字；760px 及以下固定在页面底部，图标在上文字在下，底块是图标后面的镭射色胶囊，并给手势条留空。同一断点里还把提示 `.toast` 移到顶部，并隐藏二级页的返回按钮 `.collection-back`（手机用侧滑返回）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5d470abca1"></a>L176 | `.tab-glide` |  | 5 |
| <a id="u-cc81326924"></a>L177 | `.tab-glide::before` |  | 2 |
| <a id="u-4765479c2b"></a>L178 | `.tab-link:focus-visible` |  | 3 |
| <a id="u-350b200abe"></a>L179–184 | `@media (min-width: 761px)` |  | 4 条子规则 |
| <a id="u-bf99095ebb"></a>L180 | `.tab-bar` | `@media (min-width: 761px)` | 7 |
| <a id="u-e5413df899"></a>L181 | `.tab-link` | `@media (min-width: 761px)` | 4 |
| <a id="u-1c6ca1c678"></a>L182 | `.tab-glide::before` | `@media (min-width: 761px)` | 3 |
| <a id="u-24dc53358c"></a>L183 | `.tab-link .icon` | `@media (min-width: 761px)` | 2 |
| <a id="u-6ca6b5dddc"></a>L185–189 | `@media (min-width: 761px) and (max-width: 1000px)` |  | 2 条子规则 |
| <a id="u-06dc9000fb"></a>L186–187 | `.tab-link .icon, .brand-sub` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 |
| <a id="u-f3959fb979"></a>L188 | `.tab-link` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 |
| <a id="u-a875c936fa"></a>L190–192 | `@media (min-width: 761px) and (max-height: 560px)` |  | 1 条子规则 |
| <a id="u-6bd40bd7d8"></a>L191 | `.tab-bar` | `@media (min-width: 761px) and (max-height: 560px)` | 1 |
| <a id="u-5c7be96f21"></a>L193–212 | `@media (max-width: 760px)` |  | 10 条子规则 |
| <a id="u-f08d879899"></a>L194 | `:root` | `@media (max-width: 760px)` | 1 |
| <a id="u-baeb08f94f"></a>L195–203 | `.tab-bar` | `@media (max-width: 760px)` | 7 |
| <a id="u-7a2fcc6980"></a>L204 | `.tab-link` | `@media (max-width: 760px)` | 6 |
| <a id="u-d829b24538"></a>L205 | `.tab-link.active .icon` | `@media (max-width: 760px)` | 1 |
| <a id="u-ff6aa8fe9f"></a>L206 | `.tab-glide` | `@media (max-width: 760px)` | 1 |
| <a id="u-6daa9f688b"></a>L207 | `.tab-glide::before` | `@media (max-width: 760px)` | 7 |
| <a id="u-25701d0f0e"></a>L208 | `body.game-open .content` | `@media (max-width: 760px)` | 1 |
| <a id="u-a596ff97ad"></a>L209 | `.toast` | `@media (max-width: 760px)` | 5 |
| <a id="u-3ee35aa04a"></a>L211 | `.collection-back` | `@media (max-width: 760px)` | 1 |

#### <a id="u-2908accd26"></a>L213–223 · 横屏手机高度很紧，导航只留文字

宽度 760px 以内且高度 560px 以内的横屏手机：导航栏降到 34px 高，只显示文字，底块相应变矮。另含提示 `.toast` 的滑入动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-245c8da6f3"></a>L214–220 | `@media (max-width: 760px) and (max-height: 560px)` |  | 5 条子规则 |
| <a id="u-bfcbfea97c"></a>L215 | `:root` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-0c353faffa"></a>L216 | `.tab-link .icon` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-433f7acb67"></a>L217 | `.tab-glide::before` | `@media (max-width: 760px) and (max-height: 560px)` | 2 |
| <a id="u-647666a9f5"></a>L218 | `.tab-link` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-39a73fdbbb"></a>L219 | `.tab-link.active` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-f495b6166b"></a>L222 | `.toast` |  | 1 |
| <a id="u-cf844930cc"></a>L223 | `@keyframes toast-in` |  | 1 条子规则 |
| <a id="u-d0c0b0f405"></a>L223 | `from` | `@keyframes toast-in` | 2 |

#### <a id="u-231b734901"></a>L225–242 · 页面切换（motion.js）

页面切换过渡：`motion.js` 在 `<html>` 上写 `data-go`，这里据此决定旧页面淡出、新页面从左右滑入或缩放进入；只动 `.content`，导航栏不参与。不支持 View Transitions 时只让新页面滑入。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-127cce4383"></a>L226 | `html[data-go]` |  | 2 |
| <a id="u-fb0811ec33"></a>L227 | `html[data-go="next"]` |  | 1 |
| <a id="u-03bf5ee146"></a>L228 | `html[data-go="prev"]` |  | 1 |
| <a id="u-14d912b511"></a>L229 | `html[data-go="in"]` |  | 1 |
| <a id="u-2579affb26"></a>L230 | `html[data-go="out"]` |  | 1 |
| <a id="u-0dd69f2366"></a>L231 | `html[data-go] .content` |  | 1 |
| <a id="u-074759cf8d"></a>L232 | `::view-transition` |  | 1 |
| <a id="u-e2b76ce01a"></a>L233 | `html[data-go]::view-transition-old(root)` |  | 1 |
| <a id="u-b66583ae07"></a>L234 | `html[data-go]::view-transition-new(root)` |  | 1 |
| <a id="u-976dec5b07"></a>L235 | `html[data-go]::view-transition-group(page)` |  | 2 |
| <a id="u-6a8d596683"></a>L236 | `html[data-go]::view-transition-old(page)` |  | 2 |
| <a id="u-f238bbf317"></a>L237 | `html[data-go]::view-transition-new(page)` |  | 2 |
| <a id="u-b3f677c115"></a>L238 | `@keyframes page-out` |  | 1 条子规则 |
| <a id="u-94f2ddd66e"></a>L238 | `to` | `@keyframes page-out` | 2 |
| <a id="u-d4a3392a00"></a>L239 | `@keyframes page-in` |  | 1 条子规则 |
| <a id="u-9ed6fef09f"></a>L239 | `from` | `@keyframes page-in` | 2 |
| <a id="u-9b6c881586"></a>L240–242 | `@supports not (view-transition-name: none)` |  | 1 条子规则 |
| <a id="u-6f504c054f"></a>L241 | `html[data-go] .content > .view` | `@supports not (view-transition-name: none)` | 1 |

#### <a id="u-d1fe20735c"></a>L244–263 · 首页

首页布局 `.home-view`：宽屏为两列三行的网格（轮播与今日、最近抽到与行情、公告与活动），并定义各卡片的内边距、标题行和文字按钮大小。窄屏改单列的规则在轮播段落末尾。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b4977aa1eb"></a>L245–252 | `.home-view` |  | 6 |
| <a id="u-8118234663"></a>L253 | `.home-view > *` |  | 1 |
| <a id="u-71af6acc42"></a>L254 | `.guide-carousel` |  | 3 |
| <a id="u-fbe43c277f"></a>L255 | `.home-today` |  | 1 |
| <a id="u-4162aaf28e"></a>L256 | `.home-market` |  | 1 |
| <a id="u-b323ec2ec8"></a>L257 | `.home-recent` |  | 1 |
| <a id="u-201fbbcd87"></a>L258 | `.notice-panel` |  | 1 |
| <a id="u-d8ec86a70e"></a>L259 | `.event-panel` |  | 1 |
| <a id="u-caec6be907"></a>L260 | `.home-view .panel` |  | 2 |
| <a id="u-8b6bf2513b"></a>L261 | `.home-view .panel-head` |  | 3 |
| <a id="u-be38fcb0e3"></a>L262 | `.home-view .panel-head h2` |  | 1 |
| <a id="u-b9ff1e0281"></a>L263 | `.home-view .link-btn` |  | 3 |

#### <a id="u-1baed81ab1"></a>L265–371 · 轮播做成盒面的样子：镭射彩底、黑色印刷字、斜纹和四道短杠

首页各卡片的样式。轮播 `.guide-slide` 做成盒面：每页一种底色 `--coat` 叠镭射彩光，右侧 `.guide-slide-print` 是四道短杠和斜纹，下方圆点与页码。其后是今日日历 `.almanac`、签到低保按钮 `.home-welfare`、图鉴进度 `.home-codex`、行情 `.home-market`（红涨绿跌 `--rise`/`--fall`、折线 `.home-spark`、涨跌榜 `.home-movers`）、最近抽到 `.home-card`、各品质和棱彩版的描边色 `--rarity-line`，以及 1000px 和 760px 两档适配。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e5c7dc6008"></a>L266 | `.guide-carousel` |  | 2 |
| <a id="u-e756ce7119"></a>L267–268 | `.guide-carousel-viewport, .guide-carousel-track` |  | 1 |
| <a id="u-a332843a8a"></a>L269–282 | `.guide-slide` |  | 9 |
| <a id="u-b32203c5d4"></a>L283 | `.guide-slide:nth-child(2)` |  | 1 |
| <a id="u-035e9806ad"></a>L284 | `.guide-slide:nth-child(3)` |  | 1 |
| <a id="u-d0085f0a14"></a>L285 | `.guide-slide:nth-child(4)` |  | 1 |
| <a id="u-60048705ad"></a>L286 | `.guide-slide:nth-child(5)` |  | 1 |
| <a id="u-4a99d04408"></a>L287 | `.guide-slide-copy` |  | 3 |
| <a id="u-6aebd32937"></a>L288 | `.guide-slide-badge` |  | 6 |
| <a id="u-5c9012a24d"></a>L289 | `.guide-slide h2` |  | 4 |
| <a id="u-022b989d62"></a>L290 | `.guide-slide p` |  | 3 |
| <a id="u-5ed3488340"></a>L291–292 | `.guide-slide .guide-slide-btn, .guide-slide .guide-slide-btn:hover` |  | 8 |
| <a id="u-de63c95fb4"></a>L293 | `.guide-slide-print` |  | 4 |
| <a id="u-ed0010710a"></a>L294 | `.guide-slide-print svg` |  | 3 |
| <a id="u-868bd5d491"></a>L295 | `.guide-slide-print::after` |  | 4 |
| <a id="u-d7e064242c"></a>L296 | `.guide-carousel-footer` |  | 7 |
| <a id="u-748b26fa2e"></a>L297 | `.guide-dots` |  | 3 |
| <a id="u-e090f755ab"></a>L298 | `.guide-dot` |  | 5 |
| <a id="u-ddb0b98e2c"></a>L299 | `.guide-dot.active` |  | 3 |
| <a id="u-354f9eb17b"></a>L300 | `.guide-counter` |  | 1 |
| <a id="u-f560cda142"></a>L302 | `.home-today` |  | 4 |
| <a id="u-7508c75524"></a>L303 | `.almanac` |  | 4 |
| <a id="u-5580ef1d6d"></a>L304 | `.almanac-date` |  | 5 |
| <a id="u-374b8a3293"></a>L305 | `.almanac-date strong` |  | 4 |
| <a id="u-c76e4298db"></a>L306 | `.almanac-date span` |  | 3 |
| <a id="u-9b55d79733"></a>L307 | `.almanac-lines` |  | 4 |
| <a id="u-45c178a48c"></a>L308 | `.almanac-lines div` |  | 3 |
| <a id="u-6f41f6d838"></a>L309 | `.almanac-lines dt` |  | 10 |
| <a id="u-4bbef2a66d"></a>L310 | `.almanac-lines div:last-child dt` |  | 2 |
| <a id="u-00fe2c9700"></a>L311 | `.almanac-lines dd` |  | 1 |
| <a id="u-ab99e213d4"></a>L312 | `.home-welfare` |  | 3 |
| <a id="u-ca5ef52250"></a>L313 | `.home-welfare .btn` |  | 3 |
| <a id="u-a5435b3188"></a>L314 | `.home-welfare .btn:disabled` |  | 5 |
| <a id="u-763bf1a568"></a>L315 | `.home-codex` |  | 12 |
| <a id="u-e6f9cbfd21"></a>L316 | `.home-codex b` |  | 2 |
| <a id="u-ecea74d44e"></a>L317 | `.home-codex i` |  | 4 |
| <a id="u-cd4db1b886"></a>L319 | `.home-market-body` |  | 2 |
| <a id="u-ffc365d825"></a>L320 | `.home-market-body button` |  | 6 |
| <a id="u-19ac1d2eef"></a>L321 | `.home-market .mk-up` |  | 1 |
| <a id="u-fc214030e8"></a>L322 | `.home-market .mk-down` |  | 1 |
| <a id="u-c730a4864b"></a>L323 | `body.game-open` |  | 2 |
| <a id="u-a38699ea7b"></a>L324 | `body.game-open.theme-dark` |  | 2 |
| <a id="u-90809b7081"></a>L325 | `.home-index` |  | 6 |
| <a id="u-5c73903aa1"></a>L326 | `.home-index > span` |  | 3 |
| <a id="u-e85ebae9d0"></a>L327 | `.home-index strong` |  | 1 |
| <a id="u-ada8b70222"></a>L328 | `.home-index small` |  | 3 |
| <a id="u-a9a07c973e"></a>L329 | `.home-spark` |  | 4 |
| <a id="u-71d1c6579d"></a>L330 | `.home-spark polyline` |  | 4 |
| <a id="u-b66e5f04a8"></a>L331 | `.home-spark polygon` |  | 2 |
| <a id="u-6987b2073b"></a>L332 | `.home-movers` |  | 4 |
| <a id="u-d5277d2f51"></a>L333 | `.home-movers button` |  | 7 |
| <a id="u-ea84c03c22"></a>L334 | `.home-movers span` |  | 3 |
| <a id="u-0a39046295"></a>L335 | `.home-mine` |  | 3 |
| <a id="u-58c4849e30"></a>L337 | `.home-recent-list` |  | 5 |
| <a id="u-861847b37b"></a>L338 | `.home-recent-list::-webkit-scrollbar` |  | 1 |
| <a id="u-4c9ec282c1"></a>L339 | `.home-card` |  | 8 |
| <a id="u-e04de0183b"></a>L340 | `.home-card img` |  | 6 |
| <a id="u-012c72dbb2"></a>L341 | `.home-card span` |  | 5 |
| <a id="u-ebd4d42a23"></a>L342 | `.home-empty` |  | 8 |
| <a id="u-bef78ff1ce"></a>L343 | `.home-empty p` |  | 1 |
| <a id="u-42d710678c"></a>L344 | `.r-rare` |  | 1 |
| <a id="u-8cd6d5eb81"></a>L345 | `.r-epic` |  | 1 |
| <a id="u-f9f173051c"></a>L346 | `.r-legendary` |  | 1 |
| <a id="u-c4385d99db"></a>L347 | `.r-ultimate` |  | 1 |
| <a id="u-007b74fb2a"></a>L348 | `.prism` |  | 1 |
| <a id="u-09751dbdba"></a>L350 | `.notice-row` |  | 1 |
| <a id="u-6be7eca767"></a>L351 | `.notice-title` |  | 1 |
| <a id="u-e47e2068d9"></a>L352–353 | `.notice-date, .event-card > span:last-child` |  | 1 |
| <a id="u-c104a085f8"></a>L354 | `.event-badge` |  | 1 |
| <a id="u-181e676ae2"></a>L356–358 | `@media (max-width: 1000px)` |  | 1 条子规则 |
| <a id="u-af52a8d282"></a>L357 | `.home-view` | `@media (max-width: 1000px)` | 2 |
| <a id="u-a2a937f939"></a>L359–371 | `@media (max-width: 760px)` |  | 11 条子规则 |
| <a id="u-bd57f8fb87"></a>L360 | `.home-view` | `@media (max-width: 760px)` | 1 |
| <a id="u-cfd77fc28e"></a>L361 | `.home-view .panel` | `@media (max-width: 760px)` | 1 |
| <a id="u-225bd15ab7"></a>L362 | `.guide-slide` | `@media (max-width: 760px)` | 2 |
| <a id="u-b4a041fa81"></a>L363 | `.guide-slide-copy` | `@media (max-width: 760px)` | 1 |
| <a id="u-6adea2f9a2"></a>L364 | `.guide-slide h2` | `@media (max-width: 760px)` | 2 |
| <a id="u-4d46656383"></a>L365 | `.guide-slide p` | `@media (max-width: 760px)` | 1 |
| <a id="u-0d7f0a76c4"></a>L366 | `.guide-slide .guide-slide-btn` | `@media (max-width: 760px)` | 3 |
| <a id="u-82edadf357"></a>L367 | `.guide-slide-print` | `@media (max-width: 760px)` | 3 |
| <a id="u-5db77b27d4"></a>L368 | `.guide-slide-print svg` | `@media (max-width: 760px)` | 2 |
| <a id="u-aafd2f91f2"></a>L369 | `.guide-slide-print::after` | `@media (max-width: 760px)` | 2 |
| <a id="u-feb776d232"></a>L370 | `.guide-carousel-footer` | `@media (max-width: 760px)` | 1 |

#### <a id="u-52b2b5e17f"></a>L373–401 · 我的

「我的」页：最宽 640px 居中；账号卡含印章、账号文字和三格数字，下面是 54px 高的入口行；最下面 `.me-exit` 里是整行的退出按钮 `.me-logout` 和不显眼的注销文字按钮 `.me-delete`。宽度 520px 以内绑定按钮独占一行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2ac59987fc"></a>L374 | `.me-view` |  | 4 |
| <a id="u-81fb089179"></a>L375 | `.me-card` |  | 4 |
| <a id="u-4f24c42c8c"></a>L376 | `.me-card .brand-logo` |  | 3 |
| <a id="u-673bb29a9c"></a>L377 | `.account-status` |  | 2 |
| <a id="u-889663cb6c"></a>L378 | `.player-line` |  | 5 |
| <a id="u-94d44d21ad"></a>L379 | `.me-card .btn` |  | 1 |
| <a id="u-9d90ff07a6"></a>L380–383 | `@media (max-width: 520px)` |  | 2 条子规则 |
| <a id="u-b264cfc576"></a>L381 | `.me-card` | `@media (max-width: 520px)` | 1 |
| <a id="u-dd0dad7372"></a>L382 | `.me-card .btn` | `@media (max-width: 520px)` | 1 |
| <a id="u-b1982f2044"></a>L384 | `.me-stats` |  | 6 |
| <a id="u-9091cfefce"></a>L385 | `.me-stats dt` |  | 2 |
| <a id="u-0753ee3092"></a>L386 | `.me-stats dd` |  | 4 |
| <a id="u-4c7c32db3d"></a>L387 | `.me-list.panel` |  | 1 |
| <a id="u-3090be6abd"></a>L388 | `.me-row` |  | 13 |
| <a id="u-825336238b"></a>L389 | `.me-row:first-child` |  | 1 |
| <a id="u-aa484eb2f1"></a>L390 | `button.me-row` |  | 1 |
| <a id="u-08b120bcb7"></a>L391 | `button.me-row:hover` |  | 1 |
| <a id="u-787bd3c1c4"></a>L392 | `.me-row > span` |  | 1 |
| <a id="u-b05108eaf8"></a>L393 | `.me-row > .me-value` |  | 4 |
| <a id="u-206fcd37ba"></a>L394 | `.me-row .icon:first-child` |  | 1 |
| <a id="u-1f3cda0254"></a>L395 | `.me-row .icon:last-child` |  | 3 |
| <a id="u-b0c7cc131e"></a>L396 | `.me-exit` |  | 3 |
| <a id="u-de9d3aadc0"></a>L397 | `.me-logout` |  | 13 |
| <a id="u-af33d8e021"></a>L398 | `.me-logout .icon` |  | 3 |
| <a id="u-0f229cda99"></a>L399 | `.me-logout:hover` |  | 1 |
| <a id="u-895bde82a6"></a>L400 | `.me-delete` |  | 7 |
| <a id="u-a4ed09338f"></a>L401 | `.me-delete:hover` |  | 1 |

#### <a id="u-3057fc2ff2"></a>L403–417 · 仓库与抽卡结果的卡片

抽卡结果与仓库的小卡片：520px 以内每行三张；定义各品质和棱彩版的文字色 `--rarity-ink`，明暗各一套；棱彩版另有一段彩虹渐变 `--prism`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f9f1cc2361"></a>L404–407 | `@media (max-width: 520px)` |  | 1 条子规则 |
| <a id="u-79c414ac66"></a>L405–406 | `.result-grid, .inventory-list` | `@media (max-width: 520px)` | 2 |
| <a id="u-5ca4767016"></a>L408 | `.r-rare` |  | 1 |
| <a id="u-1e21760fe1"></a>L409 | `.r-epic` |  | 1 |
| <a id="u-baa3cea2a4"></a>L410 | `.r-legendary` |  | 1 |
| <a id="u-abb20fab63"></a>L411 | `.r-ultimate` |  | 1 |
| <a id="u-eb6ce582f6"></a>L412 | `.prism` |  | 2 |
| <a id="u-d2b9d9071d"></a>L413 | `.theme-dark .r-rare` |  | 1 |
| <a id="u-615243b128"></a>L414 | `.theme-dark .r-epic` |  | 1 |
| <a id="u-c7fc14ea41"></a>L415 | `.theme-dark .r-legendary` |  | 1 |
| <a id="u-93ed1273c8"></a>L416 | `.theme-dark .r-ultimate` |  | 1 |
| <a id="u-d9dfb96148"></a>L417 | `.theme-dark .prism` |  | 2 |

#### <a id="u-59471f402a"></a>L418–420 · 棱彩版的星星是一段彩虹渐变

棱彩版小卡片和图鉴展示位上的星星：用 `--prism` 渐变做背景再裁成文字形状，六颗星连成一道彩虹。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a77fbcd2c3"></a>L419–420 | `.prism:is(.pass-tile, .showcase-panel) p b, .prism .showcase-meta b` |  | 4 |

#### <a id="u-01a11af44c"></a>L421–430 · 4 星以上的缩略图隔几秒扫过一道光

4 星以上的小卡片隔几秒扫过一道光，5 星偏金、6 星偏红且更快，棱彩版是一道彩虹光；并给三档的卡面加上对应颜色的描边和光晕，棱彩版是银白描边，左粉、下黄、右蓝三色光晕。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-14e56a8a32"></a>L422 | `.pass-tile:is(.r-epic, .r-legendary, .r-ultimate) .art::after` |  | 7 |
| <a id="u-86fea677f2"></a>L423 | `.pass-tile.r-legendary .art::after` |  | 2 |
| <a id="u-8f945ab047"></a>L424 | `.pass-tile.r-ultimate .art::after` |  | 2 |
| <a id="u-a4be59f85e"></a>L425 | `.pass-tile.r-ultimate .art` |  | 1 |
| <a id="u-07d9ecf1d8"></a>L426 | `.pass-tile.prism .art::after` |  | 1 |
| <a id="u-680eca6af1"></a>L427 | `.pass-tile.prism .art` |  | 1 |
| <a id="u-e875cdc572"></a>L428 | `.pass-tile.r-legendary .art` |  | 1 |
| <a id="u-5e1636151b"></a>L429 | `.pass-tile.r-epic .art` |  | 1 |
| <a id="u-310c4fe10a"></a>L430 | `@keyframes tile-sweep` |  | 2 条子规则 |
| <a id="u-2c308551f0"></a>L430 | `0%, 55%` | `@keyframes tile-sweep` | 1 |
| <a id="u-203f09bd4d"></a>L430 | `100%` | `@keyframes tile-sweep` | 1 |

#### <a id="u-31515dfa38"></a>L432–450 · 图鉴与弹窗：手机上的小字放大到能看清

放大图鉴、展示位和弹窗里的小字，并把按钮高度调到便于点按；更新说明 `.update-notes` 保留换行；宽度 520px 以内再放大弹窗说明文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-06fe386ad3"></a>L433 | `.dex-source-title b` |  | 1 |
| <a id="u-3ac372faec"></a>L434–436 | `.dex-source-title i, .dex-source-count, .dex-pair-head strong` |  | 1 |
| <a id="u-2d10b6eb86"></a>L437–439 | `.dex-form-meta, .dex-state, .dex-pair-head span` |  | 1 |
| <a id="u-047794f2b9"></a>L440 | `.collection-back` |  | 1 |
| <a id="u-c8b87de069"></a>L441 | `.modal-card` |  | 1 |
| <a id="u-1e143c5ed7"></a>L442 | `.update-notes` |  | 2 |
| <a id="u-70aa8d937c"></a>L443–450 | `@media (max-width: 520px)` |  | 3 条子规则 |
| <a id="u-5883c1b4de"></a>L444–445 | `.modal-note, .rule-row` | `@media (max-width: 520px)` | 1 |
| <a id="u-af91e683d9"></a>L446–448 | `.rule-group-title, .rule-hint, .odds-note` | `@media (max-width: 520px)` | 1 |
| <a id="u-5526cd346d"></a>L449 | `.modal .btn` | `@media (max-width: 520px)` | 1 |

#### <a id="u-6e264c31dc"></a>L452–474 · 头像与资料

头像 `.avatar`（圆形、无图时显示字）、「我的」页的头像一行 `.me-face`，以及「编辑资料」弹窗 `.pf-*` 的裁剪圆框、缩放滑块、选图按钮和昵称输入框。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8527daa2db"></a>L453 | `.avatar` |  | 11 |
| <a id="u-afa8892848"></a>L454 | `.avatar img` |  | 5 |
| <a id="u-882e867f62"></a>L455 | `.me-face` |  | 12 |
| <a id="u-0909016af4"></a>L456 | `.me-face .avatar` |  | 3 |
| <a id="u-b5b6e03cb8"></a>L457 | `.me-face .account-status` |  | 4 |
| <a id="u-0da9c22bba"></a>L458 | `.me-face .account-status span` |  | 3 |
| <a id="u-8b65f4413a"></a>L459 | `.me-face .account-status .icon` |  | 4 |
| <a id="u-0e17562f2b"></a>L460 | `.pf-form` |  | 2 |
| <a id="u-3d39f25997"></a>L461 | `.pf-face` |  | 6 |
| <a id="u-1c912dccf9"></a>L462 | `.pf-face .avatar` |  | 3 |
| <a id="u-e03c9c69a9"></a>L463 | `.pf-face canvas` |  | 5 |
| <a id="u-64e8f074ef"></a>L464 | `.pf-face canvas:active` |  | 1 |
| <a id="u-9476126036"></a>L465 | `.pf-zoom` |  | 6 |
| <a id="u-a6cb046e76"></a>L466 | `.pf-zoom input` |  | 3 |
| <a id="u-399ac8f667"></a>L467 | `.pf-pick` |  | 3 |
| <a id="u-a0f5d22d0b"></a>L468 | `.pf-pick .btn` |  | 4 |
| <a id="u-06319a00c5"></a>L469 | `.pf-pick .btn:focus-within` |  | 2 |
| <a id="u-bd5824f3e8"></a>L470 | `.pf-file` |  | 4 |
| <a id="u-c9ce3322e8"></a>L471 | `.pf-name` |  | 3 |
| <a id="u-e695246b6f"></a>L472 | `.pf-name input` |  | 8 |
| <a id="u-1ccd3b809f"></a>L473 | `.pf-form .modal-note` |  | 1 |
| <a id="u-53e500b9d1"></a>L474 | `.pf-form .form-error:empty` |  | 1 |

