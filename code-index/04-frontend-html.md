# 前端页面与清单

`public/_v024/minigames/pass/` 下的 HTML、图标与 PWA 清单。带 `id` 的元素、语义化区块都有条目；元素上的 class / data-* 见 [CSS 类索引](14-css-classes.md) 与 [交叉引用](13-xref.md)。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/farm/bee.svg`](#f-c52e45fae2) | 1 | 1 | 蜂箱的 SVG 图标，经 `farm-art.js` 的 `art('bee')` 用在牧场卡片和挑选弹窗。 |
| [`public/_v024/minigames/pass/farm/carp.svg`](#f-703c0c0de7) | 1 | 1 | 青鲤的 SVG 图标，经 `art('carp')` 用作鱼塘里的游鱼和投苗弹窗图标。 |
| [`public/_v024/minigames/pass/farm/corn.svg`](#f-a12c4377e3) | 1 | 1 | 玉米的 SVG 图标，用于种子栏、成熟田块、仓房、客栈食材清单和牧场的玉米库存。 |
| [`public/_v024/minigames/pass/farm/cow.svg`](#f-011a1d0a11) | 1 | 1 | 奶牛的 SVG 图标，用于牧场卡片和挑选弹窗。 |
| [`public/_v024/minigames/pass/farm/hen.svg`](#f-5e47a61ebc) | 1 | 1 | 芦花鸡的 SVG 图标，用于牧场卡片和挑选弹窗。 |
| [`public/_v024/minigames/pass/farm/koi.svg`](#f-90988dfe44) | 1 | 1 | 锦鲤的 SVG 图标，用作鱼塘游鱼和投苗弹窗图标。 |
| [`public/_v024/minigames/pass/farm/nuomi.svg`](#f-06b6f870e8) | 1 | 1 | 糯米的 SVG 图标，用于种子栏、成熟田块、仓房和客栈食材清单。 |
| [`public/_v024/minigames/pass/farm/nuomituanzi.svg`](#f-ace97e9139) | 1 | 1 | 菜品「糯米团子」的手绘图标，200×200 的 SVG，由 `farm-art.js` 按菜品 id 引用。 |
| [`public/_v024/minigames/pass/farm/pearl.svg`](#f-29d15a5fb5) | 1 | 1 | 珍珠的 SVG 图标，用于仓房和客栈食材清单。 |
| [`public/_v024/minigames/pass/farm/perch.svg`](#f-e42396219e) | 1 | 1 | 河鲈的 SVG 图标，用作鱼塘游鱼和投苗弹窗图标。 |
| [`public/_v024/minigames/pass/farm/sheep.svg`](#f-021c63edad) | 1 | 1 | 湖羊的 SVG 图标，用于牧场卡片和挑选弹窗。 |
| [`public/_v024/minigames/pass/farm/tangzifanqie.svg`](#f-528adfb6f1) | 1 | 1 | 菜品「糖渍番茄」的手绘图标，200×200 的 SVG，由 `farm-art.js` 按菜品 id 引用。 |
| [`public/_v024/minigames/pass/farm/wool.svg`](#f-b098b6ae7c) | 1 | 1 | 羊毛的 SVG 图标，用于牧场的可收取气泡和仓房。 |
| [`public/_v024/minigames/pass/farm/zhenzhulianggao.svg`](#f-cf577b93f2) | 1 | 1 | 菜品「珍珠糯米糕」的 SVG 图标，用在客栈客人点单卡片上。 |
| [`public/_v024/minigames/pass/favicon.svg`](#f-6aa6de3e21) | 17 | 1 | 站点图标：挂着织带的「缘」字通行证，朱红渐变底。被 `index.html`、`showcase.html` 的 `<link rel="icon">`、页面里的品牌图标和 `m… |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82) | 100 | 1 | 本目录四个字体（Outfit、Bebas Neue、Noto Sans SC、Noto Serif SC）的版权声明与 SIL Open Font License 1.1 授权文… |
| [`public/_v024/minigames/pass/fonts/print-latin.woff2`](#f-2b6f18994a) | 51 | 1 | 盒面与界面数字用的拉丁印刷体：Outfit 的可变字重子集，在 `ui.css` 里叫 `Pass Print`。 |
| [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](#f-4dd4c61e8b) | 22 | 1 | 盒面与挂绳用的窄体英文：Bebas Neue 的子集，在 `ui.css` 里叫 `Pass Narrow`。 |
| [`public/_v024/minigames/pass/fonts/print-sc.woff2`](#f-81ecbd5067) | 125 | 1 | 盒面汉字用的黑体：Noto Sans SC 的可变字重子集，在 `ui.css` 里叫 `Pass Print SC`。 |
| [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](#f-7398ebf86a) | 5 | 1 | 品牌名、登录标题和印章用的宋体：思源宋体粗体的子集，在 `ui.css` 里叫 `YYZ Serif`。 |
| [`public/_v024/minigames/pass/index.html`](#f-25dac52eed) | 506 | 206 | 主应用的单页骨架，线上由 nginx 在 `/_v024/minigames/pass/` 以 `Cache-Control: no-store` 提供。它静态声明了全部顶层区域… |
| [`public/_v024/minigames/pass/manifest.webmanifest`](#f-496277817a) | 13 | 14 | Web App Manifest（PWA 清单），由 `index.html` 的 `<link rel="manifest" href="./manifest.webmanif… |
| [`public/_v024/minigames/pass/showcase.html`](#f-10efc68906) | 25 | 19 | 公开展示页骨架：打开 `showcase.html?u=<玩家号>` 查看某玩家的展示通行证，链接由 `app.js` 的 `copyShowcaseLink` 生成。引入 `s… |
| [`public/_v024/minigames/pass/vendor/three.LICENSE.txt`](#f-fceed44257) | 21 | 1 | three.js 的 MIT 许可证，分发库文件时需要保留。 |
| [`public/_v024/minigames/pass/vendor/three.core.min.js`](#f-35a5a5bf60) | 6 | 1 | three.js 0.180.0 的核心压缩文件，供 `three.module.min.js` 导入，由 `unbox.js` 间接使用。 |
| [`public/_v024/minigames/pass/vendor/three.module.min.js`](#f-dca4886b94) | 6 | 1 | three.js 0.180.0 的主模块压缩文件，由 `unbox.js` 按需导入，用于单抽的 3D 开盒。 |

## 逐文件索引

### `public/_v024/minigames/pass/farm/bee.svg` <a id="f-c52e45fae2"></a>

> 蜂箱的 SVG 图标，经 `farm-art.js` 的 `art('bee')` 用在牧场卡片和挑选弹窗。

- 类型 svg · 1 行 · 1,992 字节 · blob `f5a00764e4` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-e56f97a668"></a>L1 | 文件 | `(整个文件)` | 手绘图标「蜂箱」：分层的草编蜂巢加两只蜜蜂。 |

### `public/_v024/minigames/pass/farm/carp.svg` <a id="f-703c0c0de7"></a>

> 青鲤的 SVG 图标，经 `art('carp')` 用作鱼塘里的游鱼和投苗弹窗图标。

- 类型 svg · 1 行 · 1,424 字节 · blob `7007649429` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-6d099b3293"></a>L1 | 文件 | `(整个文件)` | 手绘图标「青鲤」：青绿色带鳞纹的鱼，头朝左。 |

### `public/_v024/minigames/pass/farm/corn.svg` <a id="f-a12c4377e3"></a>

> 玉米的 SVG 图标，用于种子栏、成熟田块、仓房、客栈食材清单和牧场的玉米库存。

- 类型 svg · 1 行 · 3,861 字节 · blob `5283ab931e` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-29fe4590d5"></a>L1 | 文件 | `(整个文件)` | 手绘图标「玉米」：剥开绿叶露出玉米粒的玉米棒。 |

### `public/_v024/minigames/pass/farm/cow.svg` <a id="f-011a1d0a11"></a>

> 奶牛的 SVG 图标，用于牧场卡片和挑选弹窗。

- 类型 svg · 1 行 · 2,015 字节 · blob `dcefc1aa3a` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-d822e1ad2d"></a>L1 | 文件 | `(整个文件)` | 手绘图标「奶牛」：黑白花、粉鼻、颈挂铃铛的奶牛。 |

### `public/_v024/minigames/pass/farm/hen.svg` <a id="f-5e47a61ebc"></a>

> 芦花鸡的 SVG 图标，用于牧场卡片和挑选弹窗。

- 类型 svg · 1 行 · 1,583 字节 · blob `a8010a922f` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-047fdbb296"></a>L1 | 文件 | `(整个文件)` | 手绘图标「芦花鸡」：红冠、橙喙的米白色母鸡。 |

### `public/_v024/minigames/pass/farm/koi.svg` <a id="f-90988dfe44"></a>

> 锦鲤的 SVG 图标，用作鱼塘游鱼和投苗弹窗图标。

- 类型 svg · 1 行 · 1,641 字节 · blob `42a6ad066a` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-fe310002ea"></a>L1 | 文件 | `(整个文件)` | 手绘图标「锦鲤」：白底带橘红花斑和一块黑斑的鱼。 |

### `public/_v024/minigames/pass/farm/nuomi.svg` <a id="f-06b6f870e8"></a>

> 糯米的 SVG 图标，用于种子栏、成熟田块、仓房和客栈食材清单。

- 类型 svg · 1 行 · 2,302 字节 · blob `3bd2f09f06` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-34a8bb303e"></a>L1 | 文件 | `(整个文件)` | 手绘图标「糯米」：盛满米粒的麻布袋，脚边散落几粒。 |

### `public/_v024/minigames/pass/farm/nuomituanzi.svg` <a id="f-ace97e9139"></a>

> 菜品「糯米团子」的手绘图标，200×200 的 SVG，由 `farm-art.js` 按菜品 id 引用。

- 类型 svg · 1 行 · 2,010 字节 · blob `13e6aecfad` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-aae0a11549"></a>L1 | 文件 | `(整个文件)` | 菜品「糯米团子」的图标：木盘和绿叶上三个撒了芝麻的白团子。 |

### `public/_v024/minigames/pass/farm/pearl.svg` <a id="f-29d15a5fb5"></a>

> 珍珠的 SVG 图标，用于仓房和客栈食材清单。

- 类型 svg · 1 行 · 1,464 字节 · blob `ef8a3f6d4d` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-b778d82453"></a>L1 | 文件 | `(整个文件)` | 手绘图标「珍珠」：张开的贝壳里托着一颗珍珠。 |

### `public/_v024/minigames/pass/farm/perch.svg` <a id="f-e42396219e"></a>

> 河鲈的 SVG 图标，用作鱼塘游鱼和投苗弹窗图标。

- 类型 svg · 1 行 · 1,589 字节 · blob `e1168e77cc` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-bcdc46373b"></a>L1 | 文件 | `(整个文件)` | 手绘图标「河鲈」：橄榄绿、带深色竖纹的鱼。 |

### `public/_v024/minigames/pass/farm/sheep.svg` <a id="f-021c63edad"></a>

> 湖羊的 SVG 图标，用于牧场卡片和挑选弹窗。

- 类型 svg · 1 行 · 1,976 字节 · blob `d233fa6b30` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-49ca7e1682"></a>L1 | 文件 | `(整个文件)` | 手绘图标「湖羊」：一身蓬松白毛、深色脸的绵羊。 |

### `public/_v024/minigames/pass/farm/tangzifanqie.svg` <a id="f-528adfb6f1"></a>

> 菜品「糖渍番茄」的手绘图标，200×200 的 SVG，由 `farm-art.js` 按菜品 id 引用。

- 类型 svg · 1 行 · 1,873 字节 · blob `a4e1a8e49d` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-37a0df4c03"></a>L1 | 文件 | `(整个文件)` | 菜品「糖渍番茄」的图标：瓷碗里几片撒了糖的番茄和一片薄荷叶。 |

### `public/_v024/minigames/pass/farm/wool.svg` <a id="f-b098b6ae7c"></a>

> 羊毛的 SVG 图标，用于牧场的可收取气泡和仓房。

- 类型 svg · 1 行 · 1,010 字节 · blob `2f3d2c023b` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-a731c776b5"></a>L1 | 文件 | `(整个文件)` | 手绘图标「羊毛」：缠成团的米白色毛线球。 |

### `public/_v024/minigames/pass/farm/zhenzhulianggao.svg` <a id="f-cf577b93f2"></a>

> 菜品「珍珠糯米糕」的 SVG 图标，用在客栈客人点单卡片上。

- 类型 svg · 1 行 · 2,033 字节 · blob `4b11db43bc` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-73ef9b11d8"></a>L1 | 文件 | `(整个文件)` | 手绘图标「珍珠糯米糕」：青色盘子上四块各顶一颗珍珠的小糕，旁边一片叶子。 |

### `public/_v024/minigames/pass/favicon.svg` <a id="f-6aa6de3e21"></a>

> 站点图标：挂着织带的「缘」字通行证，朱红渐变底。被 `index.html`、`showcase.html` 的 `<link rel="icon">`、页面里的品牌图标和 `manifest.webmanifest` 的 `icons[].src` 引用，既是浏览器标签页图标，也是 PWA 安装后的应用图标；nginx 以 `Cache-Control: no-store` 提供。

- 类型 svg · 17 行 · 5,854 字节 · blob `089fa61dfe` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/index.html`](#f-25dac52eed)、[`public/_v024/minigames/pass/showcase.html`](#f-10efc68906)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-c6e34d3b50"></a>L1–17 | 文件 | `(整个文件)` | 站点图标，画布是 72×72 的 `viewBox`：圆角朱红渐变底，一张挂着黑色织带、写着朱红「缘」字的米白通行证微微左斜，后面露出一张镭射渐变卡；字已转成路径，不依赖字体。画面与安卓的 `icon_back`、`icon_card` 相同。 |

### `public/_v024/minigames/pass/fonts/OFL.txt` <a id="f-15f4e6ff82"></a>

> 本目录四个字体（Outfit、Bebas Neue、Noto Sans SC、Noto Serif SC）的版权声明与 SIL Open Font License 1.1 授权文本。

- 类型 text · 100 行 · 4,819 字节 · blob `8e6b56fbbb` · 解析：整文件 · 索引单元 1
- 引用：[`public/_v024/minigames/pass/fonts/print-latin.woff2`](#f-2b6f18994a)、[`public/_v024/minigames/pass/fonts/print-narrow.woff2`](#f-4dd4c61e8b)、[`public/_v024/minigames/pass/fonts/print-sc.woff2`](#f-81ecbd5067)、[`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](#f-7398ebf86a)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-5614f7aa82"></a>L1–100 | 文件 | `(整个文件)` | 本目录四个字体的版权与授权文本（SIL Open Font License 1.1）：开头逐个列出 Outfit、Bebas Neue、Noto Sans SC、Noto Serif SC 的版权声明，后面是许可证全文，随字体文件一起分发。 |

### `public/_v024/minigames/pass/fonts/print-latin.woff2` <a id="f-2b6f18994a"></a>

> 盒面与界面数字用的拉丁印刷体：Outfit 的可变字重子集，在 `ui.css` 里叫 `Pass Print`。

- 类型 other · 51 行 · 14,456 字节 · blob `9e35ad5376` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-cba399d184"></a>L1–51 | 文件 | `(整个文件)` | Outfit 可变字重的拉丁子集，`ui.css` 以 `Pass Print` 加载，字重 500–900。用来排盒面上的大号期号与英文（`box-art.js` 的 `PRINT`），也是界面数字字体 `--display` 的首选。 |

### `public/_v024/minigames/pass/fonts/print-narrow.woff2` <a id="f-4dd4c61e8b"></a>

> 盒面与挂绳用的窄体英文：Bebas Neue 的子集，在 `ui.css` 里叫 `Pass Narrow`。

- 类型 other · 22 行 · 4,100 字节 · blob `ab9532b81f` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-b7bf184f4a"></a>L1–22 | 文件 | `(整个文件)` | Bebas Neue 的拉丁子集，`ui.css` 以 `Pass Narrow` 加载，只有一个字重。`box-art.js` 的 `NARROW` 用它排盒面和挂绳上的窄体英文，如 `RHODES ISLAND`。 |

### `public/_v024/minigames/pass/fonts/print-sc.woff2` <a id="f-81ecbd5067"></a>

> 盒面汉字用的黑体：Noto Sans SC 的可变字重子集，在 `ui.css` 里叫 `Pass Print SC`。

- 类型 other · 125 行 · 28,044 字节 · blob `d11fc5eb3a` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-3c0115bba8"></a>L1–125 | 文件 | `(整个文件)` | Noto Sans SC 可变字重的子集，只含盒面要印的汉字，`ui.css` 以 `Pass Print SC` 加载，字重 400–800。由 `box-art.js` 使用；盒面文案用了新字就要重新生成子集，否则回退到系统黑体。 |

### `public/_v024/minigames/pass/fonts/yyz-serif.woff2` <a id="f-7398ebf86a"></a>

> 品牌名、登录标题和印章用的宋体：思源宋体粗体的子集，在 `ui.css` 里叫 `YYZ Serif`。

- 类型 other · 5 行 · 2,552 字节 · blob `9303d82713` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/fonts/OFL.txt`](#f-15f4e6ff82)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-c3f50ae5a6"></a>L1–5 | 文件 | `(整个文件)` | 品牌字用的思源宋体粗体子集，只含品牌名、登录标题和印章会用到的字，缺字时回退到系统宋体；由 `ui.css` 的 `@font-face`（`YYZ Serif`）加载。改这些文案时如果用了新字，需要重新生成子集。 |

### `public/_v024/minigames/pass/index.html` <a id="f-25dac52eed"></a>

> 主应用的单页骨架，线上由 nginx 在 `/_v024/minigames/pass/` 以 `Cache-Control: no-store` 提供。它静态声明了全部顶层区域：启动屏 `#boot`、登录入口 `#entry`、游戏主壳 `#game`（顶栏、导航栏、七个视图）、通用弹窗 `#modal`、抽卡确认框 `#drawConfirm`、`#toast` 和 `#themeWash`，不含内联样式；`body` 开头有一段内联脚本（先定明暗，并在主脚本下载失败时自动重载），随后内联了一份 SVG 图标库。所有动态内容由文件末尾的模块脚本 `./app.js` 通过 `refs` 表按 id 抓取节点后填充，股市视图由 `./market.js` 填充，首页卡片由 `./home.js` 填充，下载与更新入口由 `./update.js` 控制，样式依次来自 `./style.css`、`./market.css`、`./ui.css`、`./farm.css`、`./draw.css`、`./reveal.css` 和 `./card-viewer.css`；manifest、样式、脚本的 URL 都带版本戳 `?v=<版本>`，改前端时要更新，`./update.js` 靠 `app.js` 的版本戳判断页面是否有新版。

- 类型 html · 506 行 · 29,884 字节 · blob `14c692f4ab` · 解析：parse5 · 带 BOM · 索引单元 206
- 被引用：[`app/dev.js`](02-backend.md#f-533c6ec596)、[`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c)
- 引用：[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd)、[`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e)、[`public/_v024/minigames/pass/farm.css`](05-frontend-css.md#f-64792203d4)、[`public/_v024/minigames/pass/favicon.svg`](#f-6aa6de3e21)、[`public/_v024/minigames/pass/manifest.webmanifest`](#f-496277817a)、[`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1)、[`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea)、[`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-05c7622de6"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-eef543d630"></a>L2 | 结构 | `<html>` |  |
| <a id="u-f90d7abab2"></a>L3 | 结构 | `<head>` |  |
| <a id="u-b936553495"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-0ff334876d"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1, maximum-scale=1, user-…` |  |
| <a id="u-1a3ad7942b"></a>L6 | head | `meta color-scheme=light dark` |  |
| <a id="u-c68c381dea"></a>L7 | head | `meta theme-color=#16191e` |  |
| <a id="u-599aa668ec"></a>L8 | head | `title: 缘缘庄通行证` |  |
| <a id="u-dbe54b0f3e"></a>L9 | head | `link[rel=icon] ./favicon.svg?v=20261228-63` |  |
| <a id="u-5518a31510"></a>L10 | head | `link[rel=apple-touch-icon] ./icon-180.png?v=20261228-63` |  |
| <a id="u-88676efbcf"></a>L11 | head | `link[rel=manifest] ./manifest.webmanifest?v=20261228-63` |  |
| <a id="u-a98459b2d8"></a>L12 | head | `link[rel=stylesheet] ./style.css?v=20261228-63` |  |
| <a id="u-6c45d1a15c"></a>L13 | head | `link[rel=stylesheet] ./market.css?v=20261228-63` |  |
| <a id="u-43e90826db"></a>L14 | head | `link[rel=stylesheet] ./ui.css?v=20261228-63` |  |
| <a id="u-38b39f27e3"></a>L15 | head | `link[rel=stylesheet] ./farm.css?v=20261228-63` |  |
| <a id="u-514ad77415"></a>L16 | head | `link[rel=stylesheet] ./draw.css?v=20261228-63` |  |
| <a id="u-035afa2319"></a>L17 | head | `link[rel=stylesheet] ./reveal.css?v=20261228-63` |  |
| <a id="u-74cc69ebdb"></a>L18 | head | `link[rel=stylesheet] ./card-viewer.css?v=20261228-63` |  |
| <a id="u-46752f96b6"></a>L19 | 结构 | `</head>` |  |
| <a id="u-9c6ce106c2"></a>L20 | 结构 | `<body>` |  |
| <a id="u-838c86f70f"></a>L21–52 | script | `script (inline)` | 放在 `body` 最前面的内联脚本：样式出来之前按 `ark-theme` 或系统明暗给 `body` 加上主题类，免得闪一下；并提供 `window.arkLoaded` 与 `window.arkLoadFailed`，处理主脚本没下载完整的情况。 |
| <a id="u-8fb89fd3a4"></a>L53–72 | 区块 | `svg.icon-sprite` | 内联的 SVG 图标库：导航栏 5 个（首页、抽卡、农庄、股市、我的），其余给「我的」页、抽卡页和登录页用（盒子、图鉴、签到、编辑、售卖、概率、明暗、邮箱、密码、退出、下载等），页面里用 `<use href="#i-…">` 引用，颜色跟随文字。 |
| <a id="u-79502aad43"></a>L54 | 区块 | ↳ `symbol#i-home` |  |
| <a id="u-c70cb5c969"></a>L55 | 区块 | ↳ `symbol#i-draw` |  |
| <a id="u-e87bf8156e"></a>L56 | 区块 | ↳ `symbol#i-farm` |  |
| <a id="u-c859e3ed2b"></a>L57 | 区块 | ↳ `symbol#i-market` |  |
| <a id="u-718a3d39f7"></a>L58 | 区块 | ↳ `symbol#i-me` |  |
| <a id="u-244e735766"></a>L59 | 区块 | ↳ `symbol#i-box` |  |
| <a id="u-7f1c3ad896"></a>L60 | 区块 | ↳ `symbol#i-book` |  |
| <a id="u-c0b4465716"></a>L61 | 区块 | ↳ `symbol#i-gift` |  |
| <a id="u-3812a5dc77"></a>L62 | 区块 | ↳ `symbol#i-edit` |  |
| <a id="u-6010c97dad"></a>L63 | 区块 | ↳ `symbol#i-sell` |  |
| <a id="u-8397311419"></a>L64 | 区块 | ↳ `symbol#i-odds` |  |
| <a id="u-97bff8f781"></a>L65 | 区块 | ↳ `symbol#i-moon` |  |
| <a id="u-1c48553e09"></a>L66 | 区块 | ↳ `symbol#i-sun` |  |
| <a id="u-75b16755bd"></a>L67 | 区块 | ↳ `symbol#i-mail` |  |
| <a id="u-a74c703f4f"></a>L68 | 区块 | ↳ `symbol#i-lock` |  |
| <a id="u-3ae62d4f87"></a>L69 | 区块 | ↳ `symbol#i-exit` |  |
| <a id="u-cd5c19bd7a"></a>L70 | 区块 | ↳ `symbol#i-download` |  |
| <a id="u-79523dcf84"></a>L71 | 区块 | ↳ `symbol#i-chevron` |  |
| <a id="u-c735a5b443"></a>L73–78 | 区块 | `div#boot.boot` | 启动加载屏，是页面打开时唯一可见的顶层区域（`#entry` 和 `#game` 初始都带 `hidden`），居中显示图标、「缘缘庄通行证」和「正在载入」，`aria-live="polite"`。`boot()` 探测完登录态后由 `showGame()` 或 `showEntry()` 隐藏。主脚本反复下载失败时显示「重新加载」按钮 `#bootRetry`。 |
| <a id="u-a14baeb856"></a>L77 | 区块 | ↳ `button#bootRetry.btn.primary` | 文本「重新加载」 |
| <a id="u-11d9d72d3b"></a>L80–109 | 区块 | `section#entry.entry.hidden` | 登录/注册入口界面（`role="dialog"`），跟随明暗主题：上方 `.entry-hero` 是一把扇形摊开的通行证，下方 `.entry-card` 里有图标与站名、登录/注册切换标签 `#authLoginTab`、`#authRegisterTab`（调 `setAuthMode`）、表单 `#authForm`、游客进入按钮 `#guestButton`（`enterGuest`，请求 `./api/guest`）、找回密码按钮 `#recoverLink`（`openRecoverModal`）和安卓 APP 下载链接 `#entryApp`（由 `update.js` 控制显示）；右上角 `#entryTheme` 切换明暗。由 `showEntry(error)` 显示：会话探测未登录、接口返回 401、退出账号或注销游客后都会回到这里，同时重置为登录模式、清空密码框并退出全屏；`showGame()` 把它隐藏。 |
| <a id="u-882ed536d8"></a>L81 | 区块 | ↳ `button#entryTheme.entry-theme` |  |
| <a id="u-96a3565dc3"></a>L86 | 区块 | ↳ `h1#entryTitle` | 文本「缘缘庄通行证」 |
| <a id="u-34ac3e259c"></a>L90 | 区块 | ↳ `button#authLoginTab.auth-tab.active` | 文本「登录」 |
| <a id="u-f8fa7fe34c"></a>L91 | 区块 | ↳ `button#authRegisterTab.auth-tab` | 文本「注册」 |
| <a id="u-5872b66438"></a>L94–100 | 区块 | ↳ `form#authForm.auth-form` | 邮箱密码表单，带 `novalidate`，校验全部由 `app.js` 的 `submitAuth` 完成：邮箱（`#authEmail`，`maxlength="254"`）和密码（`#authPassword`，`maxlength="128"`）不能为空，注册模式下还要求两次密码一致且不少于 8 个字符。登录模式调 `./api/login` 后 `loadSession()`；注册模式先调 `./api/guest` 建游客存档，再用其 `player` 调 `./api/register`。错误文案写入 `#authError`（`role="alert"`），提交期间 `#authSubmit` 被禁用。 |
| <a id="u-e8be2db2a0"></a>L95 | 区块 | 　↳ `input#authEmail` |  |
| <a id="u-288ab55878"></a>L96 | 区块 | 　↳ `input#authPassword` |  |
| <a id="u-54b5b3947e"></a>L97 | 区块 | 　↳ `div#authConfirmWrap.auth-field.hidden` |  |
| <a id="u-52764f56c3"></a>L97 | 区块 | 　　↳ `input#authConfirm` |  |
| <a id="u-dee87d7963"></a>L98 | 区块 | 　↳ `div#authError.form-error` |  |
| <a id="u-3ffef56520"></a>L99 | 区块 | 　↳ `button#authSubmit.btn.primary.wide` | 文本「登录」 |
| <a id="u-9a96cf5b77"></a>L102 | 区块 | ↳ `button#guestButton.btn.wide` | 文本「先逛逛，游客进入」 |
| <a id="u-e57203af79"></a>L104 | 区块 | ↳ `button#recoverLink.link-btn` | 文本「找回密码」 |
| <a id="u-ba86c3b311"></a>L105 | 区块 | ↳ `a#entryApp.link-btn.hidden` | 文本「下载安卓 APP」 |
| <a id="u-4acd2e9316"></a>L111–458 | 区块 | `section#game.game.hidden` | 登录后的游戏主壳，初始 `hidden`，内含顶栏 `header.topbar`、导航栏 `nav.tab-bar` 和视图容器 `main.content`。`showGame()` 去掉它的 `hidden`，并给 `body` 加 `game-open`、给 `<html>` 加 `game-locked`（CSS 借此把页面变成固定 `100dvh`、禁止整页滚动的应用外壳）；`showEntry()` 再把它隐藏并移除这些类。 |
| <a id="u-db65218cfe"></a>L112–141 | 区块 | ↳ `header.topbar` | 游戏顶栏：左侧是品牌区（图标、「缘缘庄通行证」和 `YUANYUANZHUANG PASS`），右侧依次是余额胶囊 `#balanceWrap` 和全屏按钮 `#fullscreenButton`（安卓 APP 里隐藏）。余额由 `renderHeader()` 根据 `S.state` 更新；`body.game-open` 下顶栏的上内边距会加上 `env(safe-area-inset-top)`。 |
| <a id="u-28210e074b"></a>L124–133 | 区块 | 　↳ `div#balanceWrap.balance-wrap` | 余额按钮和余额浮层的定位容器（`position: relative`，浮层相对它绝对定位在右下方）。`initEvents()` 里的 `document` 级 `click` 监听用它判断点击是否落在外面：点到 `#balanceWrap` 之外就调 `closeBalancePopover()`。 |
| <a id="u-d5a49b0ec4"></a>L125–128 | 区块 | 　　↳ `button#balanceButton.balance-pill` | 顶栏的缘元余额胶囊按钮，左侧是用 CSS 画的铜钱 `.coin-mark`：`#balance` 显示 `S.state.balance` 的紧凑写法（`formatCompactAmount`，满 1 万显示为「万」、满 1 亿显示为「亿」，最多两位小数）。点击调 `toggleBalancePopover()` 开关下方浮层，同时切换自身的 `open` 类和 `aria-expanded`。 |
| <a id="u-3164514f87"></a>L127 | 区块 | 　　　↳ `strong#balance` | 文本「0」 |
| <a id="u-336c9b6eec"></a>L129–132 | 区块 | 　　↳ `div#balancePopover.balance-popover.hidden` | 余额浮层，初始 `hidden`，`#balanceExact` 显示未缩写的完整缘元整数（`formatExactAmount`，由 `renderHeader()` 写入）。由 `toggleBalancePopover()` 切换 `hidden`；点击 `#balanceWrap` 之外、按 Esc、打开主菜单、打开抽卡确认框以及 `showGame()`/`showEntry()` 都会把它关掉。 |
| <a id="u-cdb0bf5f89"></a>L131 | 区块 | 　　　↳ `div#balanceExact.balance-popover-value` | 文本「0」 |
| <a id="u-9f010e7998"></a>L134–139 | 区块 | 　↳ `button#fullscreenButton.fullscreen-btn` | 全屏切换按钮，点击调 `toggleFullscreen()`：优先用 Fullscreen API（含 `webkit` 前缀）让 `<html>` 全屏，浏览器不支持或请求失败时退化为给 `<html>` 加 `immersive` 类的「沉浸模式」并弹 toast 提示。内嵌 SVG 有 `.fs-enter` 和 `.fs-exit` 两条路径，CSS 按 `aria-pressed` 只显示其一；`syncFullscreenUi()` 负责更新 `aria-pressed`、`aria-label`、`title`（进入全屏 / 退出全屏 / 退出沉浸模式）并切换 `<html>` 的 `expanded-view` 类。 |
| <a id="u-c9f6d8973d"></a>L143–149 | 区块 | ↳ `nav.tab-bar` | 页面导航栏，五个 `.tab-link`：首页、抽卡、农庄、股市、我的，`data-view` 对应视图名，由 `setView` 切换 `active`。手机上固定在底部，宽屏时位于顶栏中间。 |
| <a id="u-829d861494"></a>L151–457 | 区块 | ↳ `main.content` | 七个页面视图（`#view-guide`、`#view-draw`、`#view-farm`、`#view-market`、`#view-inventory`、`#view-collection`、`#view-me`）的容器和滚动区，也是页面切换过渡作用的对象。`setView(view)` 通过切换各视图的 `hidden` 保证同一时刻只显示一个，并把 `refs.content.scrollTop` 归零；在 `body.game-open` 下它是纵向滚动的弹性区域，处于抽卡视图（`body.view-draw`）时 CSS 把它改成 `overflow: hidden`。 |
| <a id="u-35622a5373"></a>L152–210 | 区块 | 　↳ `section#view-guide.view.home-view` | 首页视图：轮播、今日（黄历、图鉴进度、签到）、行情、最近抽到、系统公告和活动六块。轮播、公告和活动由 `app.js` 的 `renderGuideView` 填充，其余由 `home.js` 填充。 |
| <a id="u-f5ae341345"></a>L153–161 | 区块 | 　　↳ `section.guide-carousel` | 首页推荐轮播：`#guideTrack` 里由 `renderGuideView()` 注入 `GUIDE_SLIDES` 的各张 `.guide-slide`，`showGuideSlide(index)` 用 `translateX(-N*100%)` 切换并更新圆点 `#guideDots` 和计数 `#guideCounter`（如 `1 / 4`）。`initEvents()` 给 `.guide-carousel-viewport` 绑了指针拖拽（位移达到 `max(42, 宽度*0.14)` 像素才翻页，拖动时加 `dragging` 类），并用 5500ms 的 `setInterval` 自动轮播；拖拽中、拖拽结束后 6500ms 内或 `#modal` 打开时暂停。点击幻灯片按钮（`data-slide-index`）时，`action` 为 `'draw'` 的跳到抽卡视图，其余用 `openGuideInfo` 弹出详情。 |
| <a id="u-167059ee16"></a>L155 | 区块 | 　　　↳ `div#guideTrack.guide-carousel-track` |  |
| <a id="u-77995c197a"></a>L158 | 区块 | 　　　↳ `div#guideDots.guide-dots` |  |
| <a id="u-3467bfecc3"></a>L159 | 区块 | 　　　↳ `span#guideCounter.guide-counter` |  |
| <a id="u-6888b006dc"></a>L163–173 | 区块 | 　　↳ `section.panel.home-today` | 首页「今日」卡片：北京时间日期与宜忌、可点进图鉴的进度条，以及签到和低保按钮 `#homeWelfare`，由 `home.js` 渲染。 |
| <a id="u-f9fd9e429c"></a>L165 | 区块 | 　　　↳ `strong#almanacDay` |  |
| <a id="u-5ae3ed81e6"></a>L165 | 区块 | 　　　↳ `span#almanacMonth` |  |
| <a id="u-c2bfbc2ba3"></a>L166 | 区块 | 　　　↳ `dl#almanacLines.almanac-lines` |  |
| <a id="u-6d21e7c0c9"></a>L169 | 区块 | 　　　↳ `b#homeCodex` |  |
| <a id="u-6fb6c2a947"></a>L170 | 区块 | 　　　↳ `i#homeCodexBar` |  |
| <a id="u-7c2f34bf5c"></a>L172 | 区块 | 　　　↳ `div#homeWelfare.home-welfare` |  |
| <a id="u-c54cacfb16"></a>L175–181 | 区块 | 　　↳ `section.panel.home-market` | 首页「行情」卡片：大盘走势和涨跌幅靠前的标的，点「去股市」进入股市视图；内容由 `home.js` 填进 `#homeMarket`。 |
| <a id="u-2b2676eb9e"></a>L180 | 区块 | 　　　↳ `div#homeMarket.home-market-body` |  |
| <a id="u-40c0adb418"></a>L183–189 | 区块 | 　　↳ `section.panel.home-recent` | 首页「最近抽到」卡片：横向滑动的最近 10 张卡，点「仓库」进入仓库；内容由 `home.js` 填进 `#homeRecent`。 |
| <a id="u-1d09e10331"></a>L188 | 区块 | 　　　↳ `div#homeRecent.home-recent-list` |  |
| <a id="u-7a985d9d66"></a>L191–199 | 区块 | 　　↳ `section.panel.notice-panel` | 首页的「系统公告」面板：`#noticeList` 由 `renderGuideView()` 按前端常量 `GUIDE_NOTICES`（当前 3 条）生成 `.notice-row` 按钮，点击某条用 `openGuideInfo` 在 `#modal` 里显示详情。右上角 `#noticeMore`（「更多」）调 `openNoticeMore()` 弹出全部公告列表。 |
| <a id="u-d2d4e8ab6c"></a>L196 | 区块 | 　　　↳ `button#noticeMore.link-btn` | 文本「更多」 |
| <a id="u-563584dbaa"></a>L198 | 区块 | 　　　↳ `div#noticeList.notice-list` |  |
| <a id="u-646cc6bc9e"></a>L201–209 | 区块 | 　　↳ `section.panel.event-panel` | 首页的「活动」面板：`#eventList` 由 `renderGuideView()` 按前端常量 `GUIDE_EVENTS`（当前 2 条）生成 `.event-card` 按钮，点击后用 `openGuideInfo` 显示活动时间和说明。右上角 `#eventMore`（「更多」）调 `openEventMore()` 弹出活动列表。 |
| <a id="u-b6042c2f6a"></a>L206 | 区块 | 　　　↳ `button#eventMore.link-btn` | 文本「更多」 |
| <a id="u-825dac5137"></a>L208 | 区块 | 　　　↳ `div#eventList.event-list` |  |
| <a id="u-c1bca349b3"></a>L212–249 | 区块 | 　↳ `section#view-draw.view.hidden.draw-view` | 抽通行证视图，初始 `hidden`，激活时 `setView` 会给 `body` 加 `view-draw`。从上到下是卡池按钮条 `#poolList`（按钮带 `data-series`，点击调 `selectPool`）、主区 `#hero`（说明、待机盒子、本池卡面）、次要入口 `.draw-links`、抽卡按钮 `.draw-cta-row`（`#singleBtn` / `#tenBtn` / `#manyBtn`，点击调 `openDrawConfirm`）；另有抽卡结果面板 `#drawResultsPanel`。整体由 `renderDrawView()` 渲染。 |
| <a id="u-197d429789"></a>L213 | 区块 | 　　↳ `div#poolList.draw-pools` |  |
| <a id="u-5c381e3f5c"></a>L215–226 | 区块 | 　　↳ `section#hero.draw-main` | 抽卡页主区：`.draw-info` 放卡池名 `#drawTitle`、说明 `#drawLede` 和轮换倒计时 `#drawPoolNote`（每秒刷新）；`#drawBox` 是待机盒子的容器，由 `createDrawStage` 填入平面盒面或 3D 画布；右侧是本池卡面入口 `#drawCodexBtn`。文字由 `renderDrawShowcase()` 填写。 |
| <a id="u-c707b79ce5"></a>L217 | 区块 | 　　　↳ `h1#drawTitle` |  |
| <a id="u-b033230852"></a>L218 | 区块 | 　　　↳ `p#drawLede` |  |
| <a id="u-37e4d3d182"></a>L219 | 区块 | 　　　↳ `b#drawPoolNote` |  |
| <a id="u-b64a62d9ed"></a>L221 | 区块 | 　　　↳ `div#drawBox.draw-box` |  |
| <a id="u-6161f62705"></a>L222–225 | 区块 | 　　　↳ `button#drawCodexBtn.draw-roster` | 本池卡面入口：`#drawShowcase` 放最多 6 张卡面，`#drawRoster` 写本池款数，`#drawRosterLit` 写已点亮数。点击后把图鉴的期数筛选切到当前卡池并打开图鉴视图。 |
| <a id="u-2cd608390e"></a>L223 | 区块 | 　　　　↳ `span#drawShowcase.draw-faces` |  |
| <a id="u-47402e0113"></a>L224 | 区块 | 　　　　↳ `b#drawRoster` |  |
| <a id="u-fd6d08a35a"></a>L224 | 区块 | 　　　　↳ `small#drawRosterLit` |  |
| <a id="u-45b1113f79"></a>L228–232 | 区块 | 　　↳ `nav.draw-links` | 抽卡页的次要入口：`#oddsBtn` 打开概率表，`#autoSellBtn` 打开自动售卖设置（文字和 `aria-pressed` 由 `renderActions` 写入开关状态），`#drawWarehouseBtn` 跳到仓库。 |
| <a id="u-a259d271d6"></a>L229 | 区块 | 　　　↳ `button#oddsBtn` | 文本「概率」 |
| <a id="u-fc00a8a2db"></a>L230 | 区块 | 　　　↳ `button#autoSellBtn` |  |
| <a id="u-9e2c257cb2"></a>L231 | 区块 | 　　　↳ `button#drawWarehouseBtn` | 文本「仓库」 |
| <a id="u-f7c465c453"></a>L234 | 区块 | 　　↳ `button#singleBtn.draw-cta` |  |
| <a id="u-c53cafff8e"></a>L235 | 区块 | 　　↳ `button#tenBtn.draw-cta.hot` |  |
| <a id="u-c855051f4f"></a>L236 | 区块 | 　　↳ `button#manyBtn.draw-cta` |  |
| <a id="u-fb5198a923"></a>L239–248 | 区块 | 　　↳ `section#drawResultsPanel.panel.draw-results-panel.hidden` | 抽卡结果浮层，初始 `hidden`，CSS 把它固定在屏幕底部居中（`position: fixed`，`z-index: 66`，内部可滚动）。`renderResults()` 在 `S.lastResults` 非空且 `S.resultsOpen` 为真时显示它：`#resultSummary` 写「抽取 N 次 · 消耗 X 缘元 · 新点亮 · 自动售卖」汇总，`#results` 里生成 `.pass-tile`，点击或按 Enter/空格打开 3D 检视器。`#drawResultsClose` 或 Esc 调 `closeDrawResults()` 关闭，切到其他视图或换卡池也会关掉。 |
| <a id="u-0ec943099c"></a>L243 | 区块 | 　　　↳ `p#resultSummary.muted` |  |
| <a id="u-884a2c5501"></a>L245 | 区块 | 　　　↳ `button#drawResultsClose.icon-btn` | 文本「×」 |
| <a id="u-21162008f4"></a>L247 | 区块 | 　　　↳ `div#results.result-grid` |  |
| <a id="u-f5f363526d"></a>L251–259 | 区块 | 　↳ `section#view-farm.view.hidden.farm-view` | 农庄视图，初始隐藏。含分区标签 `#farmTabs`、等级状态 `#farmStatus`、场景 `#farmStage`、工具栏 `#farmTools` 和今日庄务 `#farmToday`，内容由 `farm.js` 填充。 |
| <a id="u-0f438b4390"></a>L253 | 区块 | 　　↳ `div#farmTabs.fm-tabs` |  |
| <a id="u-5a27c3c889"></a>L254 | 区块 | 　　↳ `div#farmStatus.fm-status` |  |
| <a id="u-c6fb90f645"></a>L255 | 区块 | 　　↳ `div#farmStage.fm-stage` |  |
| <a id="u-30e31730dc"></a>L256 | 区块 | 　　↳ `div#farmTools.fm-tools` |  |
| <a id="u-944a49e6a5"></a>L258 | 区块 | 　　↳ `aside#farmToday.panel.fm-today` | 今日庄务侧栏：当日任务进度、奖励和当天还能净赚的额度，由 `farm.js` 渲染；手机上排在场景下方。 |
| <a id="u-be545f47c1"></a>L261–389 | 区块 | 　↳ `section#view-market.view.hidden.market-view` | 模拟股市视图，初始隐藏。依次是行情列表 `.mk-board`、报价与图表 `.mk-main`、手机和中屏底部的下单按钮、下单面板 `.mk-ticket`、持仓资讯榜单面板 `.mk-panel` 和爆仓闪光层，内容由 `market.js` 填充。宽屏三栏；中屏与手机的下单面板是抽屉；手机把列表和详情分成两级。 |
| <a id="u-93ec8d4113"></a>L264 | 区块 | 　　↳ `button#marketBrief.mk-brief` |  |
| <a id="u-a877ea3235"></a>L266–271 | 区块 | 　　↳ `div#marketFilters.mk-chips` | 行情列表的筛选按钮：全部、自选、期货、股票（`data-filter`）。 |
| <a id="u-f9ef4cf14b"></a>L273–278 | 区块 | 　　↳ `div#marketSort.mk-cols` | 行情列表的表头，名称、最新价、涨跌幅可点击排序（`data-sort`）。 |
| <a id="u-8a49230630"></a>L279 | 区块 | 　　↳ `div#marketSymbols.mk-symbols` |  |
| <a id="u-e914dfff3c"></a>L286 | 区块 | 　　↳ `h2#marketName` | 文本「模拟股市」 |
| <a id="u-e4a79c0f98"></a>L287 | 区块 | 　　↳ `span#marketCode.mk-code` |  |
| <a id="u-6ec8d9e5a7"></a>L288 | 区块 | 　　↳ `button#marketStar.mk-star` |  |
| <a id="u-dba48c2c19"></a>L291 | 区块 | 　　↳ `strong#marketPrice.mk-price` |  |
| <a id="u-adad5f5572"></a>L291 | 区块 | 　　↳ `span#marketChange` |  |
| <a id="u-1f7525bcd0"></a>L292 | 区块 | 　　↳ `dl#marketStats.mk-stats` |  |
| <a id="u-9bb789f5cd"></a>L294 | 区块 | 　　↳ `button#marketTicker.mk-ticker` |  |
| <a id="u-9738afaa9e"></a>L296 | 区块 | 　　↳ `div#marketFrames.mk-frames` |  |
| <a id="u-1732260000"></a>L297 | 区块 | 　　↳ `div#marketIndicators.mk-indicators` |  |
| <a id="u-a266c9fb5a"></a>L300 | 区块 | 　　↳ `div#marketLegend.mk-legend` |  |
| <a id="u-8f921138ef"></a>L301 | 区块 | 　　↳ `canvas#marketChart.mk-chart` |  |
| <a id="u-a6f4bba59b"></a>L302 | 区块 | 　　↳ `div#marketTip.mk-tip` |  |
| <a id="u-d574f85436"></a>L303 | 区块 | 　　↳ `p#marketReadout.mk-readout` | 文本「正在载入行情」 |
| <a id="u-f70dc732fe"></a>L305 | 区块 | 　　↳ `span#marketLong` |  |
| <a id="u-457dd05d61"></a>L305 | 区块 | 　　↳ `div#marketCrowdBar.mk-crowd-bar` |  |
| <a id="u-23f5e76be2"></a>L305 | 区块 | 　　↳ `span#marketShort` |  |
| <a id="u-ff4ef977bb"></a>L306 | 区块 | 　　↳ `div#marketMine.mk-mine` |  |
| <a id="u-f69a1c2985"></a>L318 | 区块 | 　　↳ `strong#marketSheetTitle` |  |
| <a id="u-b1ab85bbf3"></a>L321–324 | 区块 | 　　↳ `div#marketModes.mk-modes` | 下单面板顶部的囤股与杠杆切换（`data-mode`）。 |
| <a id="u-ca81ad5f04"></a>L325–343 | 区块 | 　　↳ `form#marketSpotForm.mk-form` | 囤股表单：买入与卖出切换、买入金额和按余额比例快填、卖出比例、预估和提交按钮。 |
| <a id="u-0c1de14562"></a>L326–329 | 区块 | 　　　↳ `div#marketActions.mk-seg.mk-sides` | 囤股的买入与卖出切换（`data-action`）。 |
| <a id="u-959cde8f9b"></a>L330–339 | 区块 | 　　　↳ `div#marketBuyBox.mk-box` | 囤股买入区：金额输入、可用余额和按余额比例快填；切到卖出时隐藏。 |
| <a id="u-5418e02237"></a>L332 | 区块 | 　　　　↳ `input#marketAmount` |  |
| <a id="u-46a8e78edf"></a>L340 | 区块 | 　　　↳ `div#marketSellBox.mk-box.hidden` |  |
| <a id="u-e6bb736073"></a>L341 | 区块 | 　　　↳ `dl#marketSpotEstimate.mk-estimate` |  |
| <a id="u-2c6ded9aae"></a>L342 | 区块 | 　　　↳ `button#marketBuy.mk-submit.mk-bg-up` | 文本「买入」 |
| <a id="u-6d4782f82e"></a>L344–368 | 区块 | 　　↳ `form#marketForm.mk-form.hidden` | 杠杆下单表单，默认隐藏：方向、保证金、杠杆倍数、可展开的止盈止损、预估和提交按钮。 |
| <a id="u-69ca461bf7"></a>L345–348 | 区块 | 　　　↳ `div#marketSides.mk-seg.mk-sides` | 做多、做空方向按钮，`data-side` 为 `long` 或 `short`。 |
| <a id="u-132add920a"></a>L350 | 区块 | 　　　↳ `input#marketMargin` |  |
| <a id="u-6bd02c20ba"></a>L358 | 区块 | 　　　↳ `div#marketLeverages.mk-seg` |  |
| <a id="u-64d482c2e5"></a>L362 | 区块 | 　　　↳ `input#marketTp` |  |
| <a id="u-60e78ac888"></a>L363 | 区块 | 　　　↳ `input#marketSl` |  |
| <a id="u-9925bc7099"></a>L366 | 区块 | 　　　↳ `dl#marketEstimate.mk-estimate` |  |
| <a id="u-8108913d2d"></a>L367 | 区块 | 　　　↳ `button#marketSubmit.mk-submit.mk-bg-up` | 文本「做多」 |
| <a id="u-14fb976c5a"></a>L374–379 | 区块 | 　　↳ `div#marketTabs` | 持仓、资讯、榜单标签（`data-tab`）；「行情」标签只在手机上显示，手机列表页用这组标签切换。 |
| <a id="u-6e0e806f0f"></a>L380 | 区块 | 　　↳ `button#marketRules.link-btn` | 文本「规则」 |
| <a id="u-0d01732f14"></a>L383 | 区块 | 　　↳ `div#marketAccount.mk-account` |  |
| <a id="u-abde24d1ff"></a>L384 | 区块 | 　　↳ `div#marketSubs.mk-chips` |  |
| <a id="u-78e968c092"></a>L385 | 区块 | 　　↳ `div#marketPanel.mk-list` |  |
| <a id="u-16fabe3e03"></a>L388 | 区块 | 　　↳ `div#marketFlash.mk-flash` |  |
| <a id="u-dd9da4b5c3"></a>L391–404 | 区块 | 　↳ `section#view-inventory.view.hidden` | 通行证仓库视图，初始 `hidden`，顶部的返回按钮（`data-sub-back`）回到进来之前的页面。`renderInventoryView()` 把 `#inventorySummary` 写成「已点亮 x / 总数 · 持有 n 张」，并把 `S.state.instances` 按稀有度从高到低、再按 `instance_id` 从新到旧排序后生成 `.pass-tile` 放进 `#inventoryList`（没有藏品时显示空状态文案）；点击卡片或按 Enter/空格调 `openInventoryViewer` 打开 3D 检视器。 |
| <a id="u-0ee6c99763"></a>L399 | 区块 | 　　↳ `p#inventorySummary.muted` |  |
| <a id="u-877a61486b"></a>L402 | 区块 | 　　↳ `div#inventoryList.inventory-list` |  |
| <a id="u-2bd1d35c12"></a>L406–423 | 区块 | 　↳ `section#view-collection.view.hidden` | 图鉴视图，初始 `hidden`，由 `renderCollectionView()` 渲染。包含返回按钮（`data-sub-back`）、汇总 `#collectionSummary`、按期筛选的下拉框 `#collectionIssue`（「全部来源」加各期，`change` 时重渲染）、「我的展示」面板 `#collectionShowcase`（按钮带 `data-showcase-action`：`view`、`pick`、`share`、`reset`、`draw`）和图鉴列表 `#collectionGrid`（每期一个 `details.dex-source`，其中的 `.dex-form` 按钮点击后调 `openCodexFormViewer`）。 |
| <a id="u-ba55c8fe90"></a>L414 | 区块 | 　　↳ `p#collectionSummary.muted` |  |
| <a id="u-bf22c458a3"></a>L417 | 区块 | 　　↳ `select#collectionIssue` |  |
| <a id="u-3665f58264"></a>L420 | 区块 | 　　↳ `div#collectionShowcase.codex-showcase` |  |
| <a id="u-9228e46d0a"></a>L421 | 区块 | 　　↳ `div#collectionGrid.collection-grid` |  |
| <a id="u-6c0aadbd1c"></a>L425–456 | 区块 | 　↳ `section#view-me.view.hidden.me-view` | 「我的」视图：账号卡（点头像和名字可编辑资料，编号与绑定状态、游客可见的绑定按钮、缘元与图鉴等三项数字）、仓库/图鉴/签到/自动售卖/概率入口、暗色模式开关、下载 APP 或检查更新一行 `#meApp`（由 `update.js` 控制），最下面的 `.me-exit` 里是退出账号按钮和游客才有的注销文字按钮。账号信息由 `renderHeader` 更新，数字由 `renderMeView` 更新。 |
| <a id="u-9a147f543a"></a>L428 | 区块 | 　　↳ `span#meAvatar` |  |
| <a id="u-c76611c7e3"></a>L430 | 区块 | 　　↳ `span#meName` |  |
| <a id="u-df30c9f8b2"></a>L431 | 区块 | 　　↳ `span#playerLine.player-line` |  |
| <a id="u-c7e8a7c9a5"></a>L434 | 区块 | 　　↳ `button#bindButton.btn.primary.hidden` | 文本「绑定账号」 |
| <a id="u-0e48d0eeb6"></a>L435 | 区块 | 　　↳ `dl#meStats.me-stats` |  |
| <a id="u-70f1e0b09b"></a>L437–443 | 区块 | 　　↳ `nav.panel.me-list` | 「我的」页的入口列表：带 `data-view` 的两行进入仓库和图鉴，带 `data-action` 的三行打开签到与低保、自动售卖、抽卡概率弹窗。 |
| <a id="u-511a8068ff"></a>L438 | 区块 | 　　　↳ `span#meInventory.me-value` |  |
| <a id="u-1a3019bc12"></a>L439 | 区块 | 　　　↳ `span#meCollection.me-value` |  |
| <a id="u-fa75bbb833"></a>L441 | 区块 | 　　　↳ `span#meAutoSell.me-value` |  |
| <a id="u-cbc2c75089"></a>L446–448 | 区块 | 　　↳ `button#themeToggle.theme-switch` | 抽屉底部的暗色模式开关（`role="switch"`），点击调 `toggleTheme()`：先用 `animateThemeWash` 播放过渡，再由 `applyTheme` 切换 `body` 的 `theme-dark`/`theme-light` 类。`applyTheme` 同时更新它的 `aria-checked`（CSS 据此移动滑块）、把 `meta[name="theme-color"]` 改成 `#000000` 或 `#f4f7f8`，并把选择写入 `localStorage` 的 `ark-theme`。 |
| <a id="u-8e18ada00e"></a>L450 | 区块 | 　　↳ `button#meApp.me-row.hidden` |  |
| <a id="u-826dc09384"></a>L453 | 区块 | 　　↳ `button#logoutButton.me-logout` | 文本「退出账号」 |
| <a id="u-1520c48bd3"></a>L454 | 区块 | 　　↳ `button#deleteGuestButton.me-delete.hidden` | 文本「注销游客账号」 |
| <a id="u-2df6e8e8d2"></a>L460–468 | 区块 | `div#modal.modal.hidden` | 全站通用弹窗，初始 `hidden`（固定全屏遮罩，`z-index: 60`），由标题 `#modalTitle`、内容区 `#modalBody` 和关闭按钮 `#modalClose` 组成。`openModal(title, html)` 写入标题和 HTML 后显示，`closeModal()` 隐藏并清空 `#modalBody`；点击遮罩空白处或按 Esc 也会关闭。找回密码、绑定账号、注销游客、自动售卖规则、概率表、公告/活动详情和自定义展示选择器都复用它。 |
| <a id="u-ef12e8becb"></a>L463 | 区块 | ↳ `h3#modalTitle` |  |
| <a id="u-d60091eef8"></a>L464 | 区块 | ↳ `button#modalClose.icon-btn` | 文本「×」 |
| <a id="u-79b7adbb72"></a>L466 | 区块 | ↳ `div#modalBody` |  |
| <a id="u-a868d2fc76"></a>L470–486 | 区块 | `div#drawConfirm.draw-confirm.hidden` | 抽卡二次确认框，初始 `hidden`（全屏遮罩，`z-index: 65`，高于 `#modal`、低于 toast）。`openDrawConfirm(mode, count)` 先检查余额和混盒池剩余次数，通过后把待执行的抽卡存进 `S.pendingDraw`，并填写 `#drawConfirmTitle`、`#drawConfirmPool`、`#drawConfirmCost`、`#drawConfirmLeft`。`#drawConfirmOk` 调 `confirmPendingDraw()` 进而 `performDraw` 请求 `./api/draw`；`#drawConfirmClose`、`#drawConfirmCancel`、点击遮罩、按 Esc、安卓返回键或离开抽卡视图都调 `closeDrawConfirm()` 取消。 |
| <a id="u-f25031652b"></a>L473 | 区块 | ↳ `h2#drawConfirmTitle` |  |
| <a id="u-34f81c4e91"></a>L474 | 区块 | ↳ `button#drawConfirmClose.icon-btn` | 文本「×」 |
| <a id="u-3df655d162"></a>L477 | 区块 | ↳ `dd#drawConfirmPool` |  |
| <a id="u-77820f1750"></a>L478 | 区块 | ↳ `dd#drawConfirmCost` |  |
| <a id="u-2270647046"></a>L479 | 区块 | ↳ `dd#drawConfirmLeft` |  |
| <a id="u-9fadf0f732"></a>L482 | 区块 | ↳ `button#drawConfirmCancel.btn` | 文本「取消」 |
| <a id="u-1777e9c3fb"></a>L483 | 区块 | ↳ `button#drawConfirmOk.btn.primary` | 文本「确认抽卡」 |
| <a id="u-142147d454"></a>L488 | 区块 | `div#toast.toast.hidden` | 全局轻提示条，初始 `hidden`，固定在屏幕底部居中（`z-index: 80`，`role="status"`）。`showToast(message, tone)` 写入文案并把 `className` 重设为 `toast` 加可选的 `error` 或 `success`，3800ms 后由 `toastTimer` 重新加上 `hidden`；连续调用会重置计时。 |
| <a id="u-8db4e8920e"></a>L490 | 区块 | `div#themeWash.theme-wash` | 切换明暗主题时的全屏过渡蒙层（`position: fixed`，`z-index: 70`，`pointer-events: none`，平时 `opacity: 0`）。`animateThemeWash(targetTheme)` 按目标主题给它设置一条渐变背景并加上 `active` 类，触发 `theme-wash` 和 `theme-pan` 两个 0.92s 的关键帧动画，980ms 后由 `themeWashTimer` 移除 `active`。 |
| <a id="u-cc9b283142"></a>L492 | script | `script ./app.js?v=20261228-63 [type=module]` |  |
| <a id="u-d097176820"></a>L493 | 结构 | `</body>` |  |
| <a id="u-8d25282120"></a>L494 | 结构 | `</html>` |  |

**内联脚本**

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1a7a74f14d"></a>L23–51 | 语句 | ↳ `(IIFE)()` | 启动前的内联脚本本体：先定明暗并写到 `body` 的类名上，再挂好 `window.arkLoaded` 和 `window.arkLoadFailed`。 |  |
| <a id="u-88ae6bd8e3"></a>L23–51 | 回调 | 　↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fb1f2eb29a"></a>L34–36 | 函数 | 　　↳ `window.arkLoaded()` | 主脚本加载完成时调用（`script` 的 `onload`）：清掉自动重来的次数。 | ← [`window.arkLoadFailed`](#u-35682a94ae) |
| <a id="u-35682a94ae"></a>L37–50 | 函数 | 　　↳ `window.arkLoadFailed()` | 主脚本或它依赖的任一模块下载失败时调用（`script` 的 `onerror`）：自动刷新页面，最多三次，间隔逐次加长，次数记在 `sessionStorage`；还不行就在启动屏提示并显示「重新加载」按钮。 | → [`window.arkLoaded`](#u-fb1f2eb29a) |
| <a id="u-6d706c0f7f"></a>L44 | 回调 | 　　　↳ `setTimeout(fn) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/manifest.webmanifest` <a id="f-496277817a"></a>

> Web App Manifest（PWA 清单），由 `index.html` 的 `<link rel="manifest" href="./manifest.webmanifest?v=<版本>">` 引用，让浏览器把主应用添加到主屏幕后以 `standalone` 方式运行。内容只有应用名称、`start_url`、显示模式、两个颜色和三个图标（一个 SVG、两个 PNG），是纯静态文件，仓库内没有任何代码读取它。项目没有配套的 service worker，`app.js` 的 `cleanupLegacyWorkers()` 反而会在启动时注销本路径下遗留的 SW。

- 类型 json · 13 行 · 438 字节 · blob `d849178ab0` · 解析：JSON.parse + 结构推断 · 索引单元 14
- 被引用：[`public/_v024/minigames/pass/index.html`](#f-25dac52eed)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-29688895da"></a>L1–13 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-11f76f430a"></a>`$` | object | 1 | 7 个键 | 清单根对象，共 7 个顶层字段：`name`、`short_name`、`start_url`、`display`、`background_color`、`theme_color`、`icons`。由浏览器在解析 `index.html` 的 `<link rel="manifest">` 时读取，仓库内的前后端代码都不读写它。 |
| <a id="u-9d6c179715"></a>`$.name` | string | 1 | `缘缘庄通行证`×1 | 应用全称，取值 `缘缘庄通行证`，与 `index.html` 的 `<title>` 一致。浏览器在安装提示、启动画面和任务切换器里显示它。 |
| <a id="u-3bff7bbe23"></a>`$.short_name` | string | 1 | `缘缘庄`×1 | 应用短名称，取值 `缘缘庄`，用于主屏幕图标下方等空间有限的位置。 |
| <a id="u-47cf2741b1"></a>`$.start_url` | string | 1 | `./`×1 | 从主屏幕启动时打开的地址，取值 `./`，相对清单自身的 URL 解析，即 `/_v024/minigames/pass/`。nginx 对这个路径直接返回 `index.html` 并带 `Cache-Control: no-store`。 |
| <a id="u-893abcd777"></a>`$.display` | string | 1 | `standalone`×1 | 显示模式，取值 `standalone`：安装后像独立应用一样打开，不显示浏览器地址栏和标签栏。页面内另有 `#fullscreenButton` 负责真正的全屏/沉浸模式，与此无关。 |
| <a id="u-208f77bf67"></a>`$.background_color` | string | 1 | `#0e1013`×1 | 启动画面的背景色，取值 `#0e1013`，与 `style.css` 中 `:root` 的 `--bg`（启动页、登录页的底色）一致，避免启动时闪色。 |
| <a id="u-a076a77a51"></a>`$.theme_color` | string | 1 | `#0e1013`×1 | 系统界面（状态栏、标题栏）的主题色，取值 `#0e1013`，即页面深色底。它只是清单里的初始值；页面内的状态栏颜色由 `index.html` 的 `<meta name="theme-color">` 决定，运行时 `setSystemBars()` 会按主题改成 `#16191e` 或 `#ffffff`。 |
| <a id="u-57b3860721"></a>`$.icons` | array | 1 | 长度 3 | 应用图标列表，共 3 项：矢量的 `favicon.svg`，以及 180 和 512 两个尺寸的 PNG。 |
| <a id="u-5d6441fc9a"></a>`$.icons[]` | object | 3 | 3–4 个键 | 单个图标条目，含 `src`、`sizes`、`type` 三个字段，描述 `favicon.svg` 这一个矢量图标。 |
| <a id="u-f4e735b66f"></a>`$.icons[].src` | string | 3 | `./favicon.svg`×1 `./icon-180.png`×1 `./icon-512.png`×1 | 图标文件地址，相对清单 URL，分别是 `./favicon.svg`、`./icon-180.png` 和 `./icon-512.png`。 |
| <a id="u-eb058a77e0"></a>`$.icons[].sizes` | string | 3 | `any`×1 `180x180`×1 `512x512`×1 | 图标尺寸声明：矢量图为 `any`，两张 PNG 为 `180x180` 和 `512x512`。 |
| <a id="u-c1a1264921"></a>`$.icons[].type` | string | 3 | `image/svg+xml`×1 `image/png`×2 | 图标的 MIME 类型：`image/svg+xml` 或 `image/png`，与 `src` 指向的文件对应。 |
| <a id="u-10dfc0c5df"></a>`$.icons[].purpose` | string | 1 | `any maskable`×1 | 图标用途，只有 512 的 PNG 写了 `any maskable`，表示系统可以按自己的形状裁切。 |

### `public/_v024/minigames/pass/showcase.html` <a id="f-10efc68906"></a>

> 公开展示页骨架：打开 `showcase.html?u=<玩家号>` 查看某玩家的展示通行证，链接由 `app.js` 的 `copyShowcaseLink` 生成。引入 `showcase.css`、`card-viewer.css` 和模块脚本 `showcase.js`。

- 类型 html · 25 行 · 1,115 字节 · blob `9c02320c52` · 解析：parse5 · 带 BOM · 索引单元 19
- 被引用：[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)
- 引用：[`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd)、[`public/_v024/minigames/pass/favicon.svg`](#f-6aa6de3e21)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-1433248ef8"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-9057bf8cd7"></a>L2 | 结构 | `<html>` |  |
| <a id="u-db85d157bb"></a>L3 | 结构 | `<head>` |  |
| <a id="u-5a96c8e41c"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-640114cab5"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1, viewport-fit=cover` |  |
| <a id="u-c34f33599c"></a>L6 | head | `meta theme-color=#eef0f3` |  |
| <a id="u-5b30ebf997"></a>L7 | head | `meta theme-color=#0e1013` |  |
| <a id="u-5af846fab7"></a>L8 | head | `title: 缘缘庄通行证 · 展示` |  |
| <a id="u-4385e7483a"></a>L9 | head | `link[rel=icon] ./favicon.svg?v=20261228-63` |  |
| <a id="u-3a5511d93f"></a>L10 | head | `link[rel=stylesheet] ./showcase.css?v=20261228-63` |  |
| <a id="u-e7fbba1fda"></a>L11 | head | `link[rel=stylesheet] ./card-viewer.css?v=20261228-63` |  |
| <a id="u-f351fa134f"></a>L12 | 结构 | `</head>` |  |
| <a id="u-aaaa4afbf4"></a>L13 | 结构 | `<body>` |  |
| <a id="u-6c7e40d560"></a>L14–22 | 区块 | `main.showcase-shell` | 公开展示页的整页容器，撑满一屏，含品牌页眉和内容区 `#showcaseContent`。 |
| <a id="u-fa153b6da2"></a>L15–18 | 区块 | ↳ `header.showcase-brand` | 展示页页眉：左侧图标加站名、右侧「我也要抽」，都链接回 `./`。 |
| <a id="u-daa5a87c29"></a>L19–21 | 区块 | ↳ `section#showcaseContent.showcase-content` | 展示页的内容容器（`aria-live="polite"`），初始只有一行「正在读取展示…」。`showcase.js` 的 `load()` 读取查询参数 `u`，请求 `./api/public_showcase/{玩家号}` 后把它的 `innerHTML` 整体替换为 `.showcase-card`（卡名、期数、钢印号、磨损、展示号，以及 `#showcaseOpen3d` 和 `#showcaseCopyLink` 两个按钮），并在 120ms 后自动打开 3D 检视器。缺少 `u`、网络失败、接口报错或展示为空时，由 `renderError()` 换成 `.showcase-error` 提示。 |
| <a id="u-0d7b302367"></a>L23 | script | `script ./showcase.js?v=20261228-63 [type=module]` |  |
| <a id="u-024faaccd6"></a>L24 | 结构 | `</body>` |  |
| <a id="u-21ed2828ab"></a>L25 | 结构 | `</html>` |  |

### `public/_v024/minigames/pass/vendor/three.LICENSE.txt` <a id="f-fceed44257"></a>

> three.js 的 MIT 许可证，分发库文件时需要保留。

- 类型 text · 21 行 · 1,081 字节 · blob `cf78143040` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-95e7967eaf"></a>L1–21 | 文件 | `(整个文件)` | three.js 的 MIT 许可证原文，随库文件一起分发。 |

### `public/_v024/minigames/pass/vendor/three.core.min.js` <a id="f-35a5a5bf60"></a>

> three.js 0.180.0 的核心压缩文件，供 `three.module.min.js` 导入，由 `unbox.js` 间接使用。

- 类型 other · 6 行 · 381,124 字节 · blob `70c40977da` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-bd340ef72e"></a>L1–6 | 文件 | `(整个文件)` | three.js 0.180.0 官方压缩版的核心部分，由 `three.module.min.js` 导入；取自 npm 包，未改动。 |

### `public/_v024/minigames/pass/vendor/three.module.min.js` <a id="f-dca4886b94"></a>

> three.js 0.180.0 的主模块压缩文件，由 `unbox.js` 按需导入，用于单抽的 3D 开盒。

- 类型 other · 6 行 · 338,908 字节 · blob `20d3c11276` · 解析：整文件 · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8)、[`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-785b21aee0"></a>L1–6 | 文件 | `(整个文件)` | three.js 0.180.0 官方压缩版的主模块，含 WebGL 渲染器，由 `unbox.js` 导入；取自 npm 包，未改动。 |

