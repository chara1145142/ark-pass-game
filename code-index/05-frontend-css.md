# 前端样式

`public/_v024/minigames/pass/` 下的样式表。每个样式表按源码中的注释划分为若干「段」并附说明，段内逐条列出全部规则与 @规则。按 class 名反查请用 [CSS 类索引](14-css-classes.md)。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/card-viewer.css`](#f-1199764fdd) | 116 | 92 | 通行证检视器样式表（`.cv` 前缀），由 `index.html` 和 `showcase.html` 用 `<link>` 引入。全屏深色展台、圆形按钮、工具条、信息面板和磨… |
| [`public/_v024/minigames/pass/draw.css`](#f-900fc6774e) | 172 | 119 | 抽卡页的样式，由 `index.html` 在 `ui.css` 之后、`reveal.css` 之前加载：卡池按钮、待机盒子与说明、本池卡面、次要入口、抽卡按钮、结果面板和抽卡… |
| [`public/_v024/minigames/pass/farm.css`](#f-64792203d4) | 301 | 258 | 农庄页样式表，由 `index.html` 引入：场景配色（亮暗两套）、三列菜畦、牧场/鱼塘/客栈卡片、仓房与好友、今日庄务，以及手机端布局和动画。 |
| [`public/_v024/minigames/pass/market.css`](#f-dfdbc2d1e1) | 475 | 274 | 模拟股市页面的样式，由 `index.html` 在 `style.css` 之后加载，桌面、中屏和手机三种布局都在这里。类名以 `mk-` 开头，沿用 `style.css` … |
| [`public/_v024/minigames/pass/reveal.css`](#f-b22b48b1ea) | 180 | 128 | 开盒动画的样式，由 `index.html` 在 `draw.css` 之后加载：全屏外壳、连抽进度、3D 画布的光晕与撕条提示、摊开全部结果的卡墙、放大亮相和关键帧，并为横屏手… |
| [`public/_v024/minigames/pass/showcase.css`](#f-3ebf5c792a) | 36 | 33 | 公开展示页 `showcase.html` 的样式表，含字体声明、跟随系统的明暗配色和居中的展示布局。检视器样式另在 `card-viewer.css`。 |
| [`public/_v024/minigames/pass/style.css`](#f-a56c69a095) | 1,006 | 342 | 「缘缘庄通行证」主界面的基础样式表，只被 `index.html` 引入，其后由 `market.css`、`ui.css`、`draw.css` 等补充或覆盖；公开展示页和 3… |
| [`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276) | 474 | 333 | 界面层样式，在 `style.css` 和 `market.css` 之后加载并覆盖它们。包含四个本地字体、品牌图标与铜钱、登录页、导航栏与滑块、页面切换过渡、盒面风格的首页轮播… |

## 逐文件索引

### `public/_v024/minigames/pass/card-viewer.css` <a id="f-1199764fdd"></a>

> 通行证检视器样式表（`.cv` 前缀），由 `index.html` 和 `showcase.html` 用 `<link>` 引入。全屏深色展台、圆形按钮、工具条、信息面板和磨损刻度、分享面板、无 WebGL 的平面翻面版，含宽屏、横屏手机、矮屏和减少动态效果适配。

- 类型 css · 116 行 · 8,732 字节 · blob `04cb492095` · 解析：postcss · 索引单元 92
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)

#### <a id="u-eddc4a69e4"></a>L1–67 · 通行证检视：深色展台，底色带一点品质色（--tier），信息收在下面的面板里。

检视器的主体样式：全屏深色展台 `.cv`（背景带一点品质色 `--tier`），左右上角的返回与分享圆钮 `.cv-head`，舞台 `.cv-stage` 和背后的品质色大字 `.cv-word`，5 秒后淡出的单行操作提示 `.cv-hint`，胶囊工具条 `.cv-tools`，以及信息面板 `.cv-info`：品质与工艺（星级标签底色是 `--tier`，棱彩版用 `--badge` 的彩虹渐变）、按最长单词缩字号的中文名标题、钢印号、磨损刻度 `.cv-scale`、三格资料 `.cv-facts` 和提示条 `.cv-toast`。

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

#### <a id="u-96fbe71f6c"></a>L93–116 · 横屏手机：信息放右边，少占高度

窄屏和矮屏的适配：横屏手机（窄于 900px 且高不超过 520px）把信息面板放到右侧 300px 并可滚动，隐藏提示和大字；矮屏（高不超过 700px）去掉提示、缩小卡名和间距；开启减少动态效果时关掉各种过渡。末尾是动画 `cv-in`、`cv-pop`、`cv-hint`。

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

> 公开展示页 `showcase.html` 的样式表，含字体声明、跟随系统的明暗配色和居中的展示布局。检视器样式另在 `card-viewer.css`。

- 类型 css · 36 行 · 3,868 字节 · blob `e319c874bf` · 解析：postcss · 索引单元 33
- 被引用：[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)
- 引用：[`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a)、[`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b)、[`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067)、[`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)

#### <a id="u-e6d64c2c6d"></a>L1–36 · 公开展示页（showcase.html），明暗跟随系统。Pass Print 等字体给立体卡背的印刷字用。

公开展示页的全部样式：四种印刷字体的声明；明暗两组颜色变量跟随系统；页眉、居中的展示卡（卡面带品质色光晕）、头像与说明文字和两个按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bd798c9e25"></a>L2 | `@font-face` |  | 4 条子规则 |
| <a id="u-965dd0aa91"></a>L3 | `@font-face` |  | 4 条子规则 |
| <a id="u-ece68c1ba2"></a>L4 | `@font-face` |  | 4 条子规则 |
| <a id="u-828a8d7f6b"></a>L5 | `@font-face` |  | 4 条子规则 |
| <a id="u-b9d1a0f9d8"></a>L6 | `:root` |  | 7 |
| <a id="u-44434ad612"></a>L7–9 | `@media (prefers-color-scheme: dark)` |  | 1 条子规则 |
| <a id="u-8670cb67fd"></a>L8 | `:root` | `@media (prefers-color-scheme: dark)` | 6 |
| <a id="u-969bec16ff"></a>L10 | `*` |  | 1 |
| <a id="u-3124fc06e1"></a>L11 | `body` |  | 7 |
| <a id="u-dcdf570e7d"></a>L12 | `.showcase-shell` |  | 3 |
| <a id="u-f93829c2c3"></a>L13 | `.showcase-brand` |  | 4 |
| <a id="u-995a38a4fa"></a>L14 | `.showcase-brand a` |  | 3 |
| <a id="u-312276e534"></a>L15 | `.showcase-mark` |  | 4 |
| <a id="u-47e8204ecc"></a>L16 | `.showcase-label` |  | 4 |
| <a id="u-ffb84fb50f"></a>L17 | `.showcase-content` |  | 4 |
| <a id="u-b3ea19108a"></a>L18–19 | `.showcase-loading, .showcase-error` |  | 3 |
| <a id="u-2918a6e464"></a>L20 | `.showcase-error strong` |  | 4 |
| <a id="u-1adea5141e"></a>L21 | `.showcase-card` |  | 5 |
| <a id="u-48c42d313a"></a>L22–23 | `.showcase-card p, .showcase-card h1` |  | 1 |
| <a id="u-0de6cba648"></a>L24 | `.showcase-art` |  | 11 |
| <a id="u-eba4bda97d"></a>L25 | `.showcase-art:hover` |  | 1 |
| <a id="u-f55efaa859"></a>L26 | `.showcase-art img` |  | 4 |
| <a id="u-ae7b96114e"></a>L27 | `.showcase-kicker` |  | 5 |
| <a id="u-54a1fe2b14"></a>L28 | `.avatar` |  | 11 |
| <a id="u-7fa96c6c77"></a>L29 | `.avatar img` |  | 5 |
| <a id="u-e4c1172800"></a>L30 | `.showcase-card h1` |  | 2 |
| <a id="u-c48ace8a06"></a>L31 | `.showcase-details` |  | 5 |
| <a id="u-0c65e153f2"></a>L32 | `.showcase-details b` |  | 1 |
| <a id="u-8ceb0f0800"></a>L33 | `.showcase-details > *` |  | 1 |
| <a id="u-066a7a47ce"></a>L34 | `.showcase-actions` |  | 3 |
| <a id="u-fc0aa2f979"></a>L35 | `.showcase-button` |  | 11 |
| <a id="u-cc32e031fb"></a>L36 | `.showcase-button.secondary` |  | 4 |

### `public/_v024/minigames/pass/style.css` <a id="f-a56c69a095"></a>

> 「缘缘庄通行证」主界面的基础样式表，只被 `index.html` 引入，其后由 `market.css`、`ui.css`、`draw.css` 等补充或覆盖；公开展示页和 3D 检视器各有自己的样式文件。前半部分定义明暗两套配色变量和镭射渐变 `--foil`，以及表单、按钮、顶栏、公告、小卡片 `.pass-tile`、图鉴、弹窗与提示的基础样式。后半部分是主界面锁定滚动的布局、全屏按钮、手机与横屏适配，以及图鉴和个人展示面板。抽卡页样式在 `draw.css`，不在这里。

- 类型 css · 1,006 行 · 32,520 字节 · blob `75aee13676` · 解析：postcss · 索引单元 342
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

