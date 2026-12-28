# 图片素材（按目录）

共 4,506 张图片，分布在 14 个目录。每张图片的逐条清单见 [素材清单](12-assets-list.md)。

[← 返回索引首页](README.md)

| 目录 | 数量 | 总字节 | 格式 | 已被引用 | 未被引用 |
|---|---|---|---|---|---|
| [`design/card3d-all`](#g-eddf8d8231) | 4 | 1,319,449 | jpg×3 png×1 | 0 | 4 |
| [`design/card3d/assets`](#g-77aa487ae1) | 10 | 4,631,811 | jpg×2 webp×6 png×2 | 3 | 7 |
| [`design/card3d`](#g-59ef245e54) | 30 | 63,693,098 | png×30 | 0 | 30 |
| [`public/_v024/minigames/pass/farm/assets/art/creatures`](#g-7b46522147) | 7 | 108,437 | png×7 | 0 | 7 |
| [`public/_v024/minigames/pass/farm/assets/art/dishes`](#g-46cdee277a) | 12 | 745,060 | png×12 | 0 | 12 |
| [`public/_v024/minigames/pass/farm/assets/art/ingredients`](#g-ba78f6fb01) | 15 | 681,089 | png×15 | 0 | 15 |
| [`public/_v024/minigames/pass/farm/assets/customers`](#g-6329da2559) | 3 | 1,737,930 | png×3 | 0 | 3 |
| [`public/_v024/minigames/pass`](#g-e6f970a1ef) | 2 | 152,323 | png×2 | 2 | 0 |
| [`public/_v024/minigames/pass/media/card-art`](#g-e13e9665c7) | 1062 | 210,012,226 | webp×1062 | 1062 | 0 |
| [`public/_v024/minigames/pass/media/card-depth`](#g-c3dc03e02e) | 794 | 10,879,456 | webp×794 | 0 | 794 |
| [`public/_v024/minigames/pass/media/card-faces`](#g-3e819efeb5) | 1062 | 324,138,713 | jpg×1062 | 1062 | 0 |
| [`public/_v024/minigames/pass/media/cards`](#g-ed7c37d9c0) | 407 | 15,797,832 | jpg×407 | 407 | 0 |
| [`public/_v024/minigames/pass/media/showcase`](#g-a7128e5d40) | 36 | 7,074,380 | webp×36 | 0 | 36 |
| [`public/_v024/minigames/pass/media/thumbs`](#g-3b47fcdf48) | 1062 | 24,871,125 | jpg×1062 | 1062 | 0 |

## `design/card3d-all` <a id="g-eddf8d8231"></a>

> 4 张图，都不在 `public/` 下、不会被线上提供。`e1-ground.png`（700×1400，带透明通道）是精一卡面共用的底图，由 `make-cutout.py` 推算并在 `--only-new` 时读取，透明的地方表示推算不可信。另外 3 张是 v6.1 全卡面导出流程留下的人工核对图，没有任何代码或数据引用。两张 `_verify-{serial}_issue-{期}_{slug}_e{stage}.jpg`（700×1400）是单张卡面的抽检渲染（W 精一 `0003`、Eyjafjalla 精二 `0036`），命名沿用 `media/card-faces` 的规则但加了 `_verify-` 前缀，内容与正式卡面同款但字节不同；`print-final-check.jpg`（840×1332）是 4×3 共 12 张卡面的拼版对照图，用来确认「人物居中/全身」修复以及精一回退使用精二立绘（如 W E1 与 W E2 同图）的效果。

- 数量 4 · 总字节 1,319,449 · 格式 jpg×3 png×1
- 尺寸分布：700x1400×3、840x1332×1
- 命名形态（数字记作 #）：`_verify-#_issue-#_w_e#.jpg`×1、`_verify-#_issue-#_eyjafjalla_e#.jpg`×1、`e#-ground.png`×1、`print-final-check.jpg`×1
- 首尾文件名：`_verify-0003_issue-01_w_e1.jpg` `_verify-0036_issue-03_eyjafjalla_e2.jpg` `e1-ground.png` … `e1-ground.png` `print-final-check.jpg`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（4）：`_verify-0003_issue-01_w_e1.jpg` `_verify-0036_issue-03_eyjafjalla_e2.jpg` `e1-ground.png` `print-final-check.jpg`

## `design/card3d/assets` <a id="g-77aa487ae1"></a>

> 3D 检视视觉稿 `design/card3d/index.html` 的素材目录，共 10 张，只有 3 张被该页 `<img>` 引用：`backdrop-desktop.png`（1600×1000）与 `backdrop-mobile.png`（390×844）是抽卡页的桌面/手机截图，作为检视层背后被虚化的底图；`amiya_hd.webp`（900×900 透明底精二立绘，与 `media/showcase/char_002_amiya_2.webp` 字节相同）是卡面 `.front-hero` 的主图。其余 7 张未被引用，是设计时对比素材来源的样本：`amiya_card.jpg`（187×375，与 `media/cards/char_002_amiya.jpg` 相同的低清原始卡面）、`amiya_front_2x.jpg`（748×1500 的放大模糊版）、`sample-amiya1/2.webp`、`sample-f12.webp`、`sample-mlynar2.webp`（1340~2048 的方形全身立绘）和 `sample-mlynar1.webp`（180×360 半身 portrait）。

- 数量 10 · 总字节 4,631,811 · 格式 jpg×2 webp×6 png×2
- 尺寸分布：2048x2048×2、187x375×1、748x1500×1、900x900×1、1600x1000×1、390x844×1、1340x1340×1、1460x1460×1、180x360×1
- 命名形态（数字记作 #）：`sample-amiya#.webp`×2、`sample-mlynar#.webp`×2、`amiya_card.jpg`×1、`amiya_front_#x.jpg`×1、`amiya_hd.webp`×1、`backdrop-desktop.png`×1
- 首尾文件名：`amiya_card.jpg` `amiya_front_2x.jpg` `amiya_hd.webp` … `sample-mlynar1.webp` `sample-mlynar2.webp`
- 引用来源：`design/card3d/index.html :: html:img[src]`（3 张）
- 未被引用的文件（7）：`amiya_card.jpg` `amiya_front_2x.jpg` `sample-amiya1.webp` `sample-amiya2.webp` `sample-f12.webp` `sample-mlynar1.webp` `sample-mlynar2.webp`

## `design/card3d` <a id="g-59ef245e54"></a>

> 「通行证 3D 检视」视觉提案的 30 张 PNG 效果截图（约 63.7 MB），只在 `design/card3d/README.md` 的「预览文件」一节被列出，没有代码引用、不随线上发布；按 6 个迭代版本各 5 张组织（无版本后缀为第一版，`v2`~`v6` 为后续修订，`v6` 是当前方案），每版含 `desktop-front`/`desktop-back`/`desktop-holo`（3200×2000，即 1600×1000 的 2x：正面、翻面、对光检视）和 `mobile-front`/`mobile-back`（780×1688，即 390×844 的 2x）。画面是挂绳悬吊的 1:2 通行证卡、右侧（手机为下方）的「CARD FILE / 通行证档案」信息面板（品质、阶段、钢印号、磨损值）和底部「翻转 / 对光检视 / 分享」控制条。背面截图在 `v2`~`v5` 之间没有变化：`card3d-v2`~`v5-desktop-back.png` 四张字节完全相同，`card3d-v2`~`v5-mobile-back.png` 四张也字节完全相同，30 个文件实际只有 24 份不同内容。

- 数量 30 · 总字节 63,693,098 · 格式 png×30
- 尺寸分布：3200x2000×18、780x1688×12
- 命名形态（数字记作 #）：`card#d-v#-desktop-back.png`×5、`card#d-v#-desktop-front.png`×5、`card#d-v#-desktop-holo.png`×5、`card#d-v#-mobile-back.png`×5、`card#d-v#-mobile-front.png`×5、`card#d-desktop-back.png`×1
- 首尾文件名：`card3d-desktop-back.png` `card3d-desktop-front.png` `card3d-desktop-holo.png` … `card3d-v6-mobile-back.png` `card3d-v6-mobile-front.png`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（30）：`card3d-desktop-back.png` `card3d-desktop-front.png` `card3d-desktop-holo.png` `card3d-mobile-back.png` `card3d-mobile-front.png` `card3d-v2-desktop-back.png` `card3d-v2-desktop-front.png` `card3d-v2-desktop-holo.png` `card3d-v2-mobile-back.png` `card3d-v2-mobile-front.png` `card3d-v3-desktop-back.png` `card3d-v3-desktop-front.png` `card3d-v3-desktop-holo.png` `card3d-v3-mobile-back.png` `card3d-v3-mobile-front.png` `card3d-v4-desktop-back.png` `card3d-v4-desktop-front.png` `card3d-v4-desktop-holo.png` `card3d-v4-mobile-back.png` `card3d-v4-mobile-front.png` `card3d-v5-desktop-back.png` `card3d-v5-desktop-front.png` `card3d-v5-desktop-holo.png` `card3d-v5-mobile-back.png` `card3d-v5-mobile-front.png` `card3d-v6-desktop-back.png` `card3d-v6-desktop-front.png` `card3d-v6-desktop-holo.png` `card3d-v6-mobile-back.png` `card3d-v6-mobile-front.png`

## `public/_v024/minigames/pass/farm/assets/art/creatures` <a id="g-7b46522147"></a>

> 养殖生物素材目录（farm/assets/art/creatures/）：存放 7 张 PNG 格式的牧场牲畜与鱼塘游鱼形象素材（鸡、牛、羊、蜂、鲤鱼、鲈鱼、锦鲤），供素材映射层 art-assets.js 在养殖卡片与列表里渲染真实生物图标。

- 数量 7 · 总字节 108,437 · 格式 png×7
- 尺寸分布：256x256×7
- 命名形态（数字记作 #）：`bee.png`×1、`carp.png`×1、`cow.png`×1、`hen.png`×1、`koi.png`×1、`perch.png`×1
- 首尾文件名：`bee.png` `carp.png` `cow.png` … `perch.png` `sheep.png`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（7）：`bee.png` `carp.png` `cow.png` `hen.png` `koi.png` `perch.png` `sheep.png`

## `public/_v024/minigames/pass/farm/assets/art/dishes` <a id="g-46cdee277a"></a>

> 菜品图片素材目录（farm/assets/art/dishes/）：存放 12 张 PNG 格式的客栈菜品与饮品图片（如白菜丸子、番茄炒蛋、手擀面、珍珠凉糕及果汁类饮品），供菜品图标函数 A.dish 在菜单与点单界面展示。

- 数量 12 · 总字节 745,060 · 格式 png×12
- 尺寸分布：256x256×12
- 命名形态（数字记作 #）：`baiguawanzi.png`×1、`canejuice.png`×1、`cornjuice.png`×1、`fanqiechaodan.png`×1、`hongjiaotudou.png`×1、`linroushuijiao.png`×1
- 首尾文件名：`baiguawanzi.png` `canejuice.png` `cornjuice.png` … `xiangjianlinrou.png` `zhenzhulianggao.png`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（12）：`baiguawanzi.png` `canejuice.png` `cornjuice.png` `fanqiechaodan.png` `hongjiaotudou.png` `linroushuijiao.png` `nuomilianggao.png` `shouganmian.png` `shouzhuafan.png` `suanlatang.png` `xiangjianlinrou.png` `zhenzhulianggao.png`

## `public/_v024/minigames/pass/farm/assets/art/ingredients` <a id="g-ba78f6fb01"></a>

> 食材原料图片素材目录（farm/assets/art/ingredients/）：存放 15 张 PNG 格式的农作物与加工/副产原料图片（糯米、玉米、辣椒、土豆、蛋奶羊毛及鳞肉珍珠等），供原料物品徽章 A.token 映射渲染。

- 数量 15 · 总字节 681,089 · 格式 png×15
- 尺寸分布：256x256×15
- 命名形态（数字记作 #）：`cane.png`×1、`chili.png`×1、`corn.png`×1、`egg.png`×1、`ginseng.png`×1、`gourd.png`×1
- 首尾文件名：`cane.png` `chili.png` `corn.png` … `tomato.png` `wool.png`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（15）：`cane.png` `chili.png` `corn.png` `egg.png` `ginseng.png` `gourd.png` `honey.png` `milk.png` `nuomi.png` `pearl.png` `potato.png` `rice.png` `scale.png` `tomato.png` `wool.png`

## `public/_v024/minigames/pass/farm/assets/customers` <a id="g-6329da2559"></a>

> 顾客形象素材目录（farm/assets/customers/）：存放 3 张 PNG 格式的客栈到访顾客立绘图片（laiwanting、peilika、yifeng），供客栈座位卡 slotHtml 按订单顾客 img 路径显示人物立绘。

- 数量 3 · 总字节 1,737,930 · 格式 png×3
- 尺寸分布：568x853×1、504x836×1、732x878×1
- 命名形态（数字记作 #）：`laiwanting.png`×1、`peilika.png`×1、`yifeng.png`×1
- 首尾文件名：`laiwanting.png` `peilika.png` `yifeng.png` … `peilika.png` `yifeng.png`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（3）：`laiwanting.png` `peilika.png` `yifeng.png`

## `public/_v024/minigames/pass` <a id="g-e6f970a1ef"></a>

> 应用图标的两张 PNG，图案与 `favicon.svg` 相同：`icon-180.png` 供苹果设备添加到主屏幕（`apple-touch-icon`），`icon-512.png` 供 manifest 使用，可被系统裁切形状。

- 数量 2 · 总字节 152,323 · 格式 png×2
- 尺寸分布：180x180×1、512x512×1
- 命名形态（数字记作 #）：`icon-#.png`×2
- 首尾文件名：`icon-180.png` `icon-512.png` … `icon-180.png` `icon-512.png`
- 引用来源：`public/_v024/minigames/pass/manifest.webmanifest :: $.icons[].src`（2 张）；`public/_v024/minigames/pass/index.html :: html:link[href]`（1 张）

## `public/_v024/minigames/pass/media/card-art` <a id="g-e13e9665c7"></a>

> 没有边框和文字的干员立绘目录，1062 张 WebP，命名 `{干员id}_{stage}.webp`，每张卡一张。407 张精一是 `design/card3d-all/make-cutout.py` 从成品卡面抠出来的，700×1400，带透明，底部文字栏处渐隐；377 张精二是源站的 1:2 印刷版式图 768×1536，唯一例外 `char_4037_demetr_2.webp` 是 2048×2048 的方形立绘；另有 278 张是 `make-stars.py` 做的 6 星立绘，700×1400：`_3.webp` 背景为红色，`_4.webp` 是棱彩版，场景提亮、人物不变，没画东西的地方透明。由 `data/card-assets.json` 的 `art` 字段引用，前端把它作为 `cutout` 交给 `box-art.js` 的 `passLayers`，让人物和底分开错动；检视器和公开展示页缺卡面时也用它垫底。

- 数量 1062 · 总字节 210,012,226 · 格式 webp×1062
- 尺寸分布：700x1400×685、768x1536×376、2048x2048×1
- 命名形态（数字记作 #）：`char_#_chen#_#.webp`×8、`char_#_amiya_#.webp`×4、`char_#_kalts_#.webp`×4、`char_#_chen_#.webp`×4、`char_#_huang_#.webp`×4、`char_#_skadi#_#.webp`×4
- 首尾文件名：`char_002_amiya_1.webp` `char_002_amiya_2.webp` `char_002_amiya_3.webp` … `char_502_nblade_1.webp` `char_503_rang_1.webp`
- 引用来源：`data/card-assets.json :: $.*.art`（1062 张）；`design/card3d-all/card-assets.json :: $.*.art`（1062 张）

## `public/_v024/minigames/pass/media/card-depth` <a id="g-c3dc03e02e"></a>

> 稀有及以上卡面的深度图，灰度无损 WebP，人物轮廓外是有上限的缓坡，196×392，共 794 张（精二 377 张、精一史诗 139 张、6 星 278 张，6 星的取自精二，其中棱彩版 `_4.webp` 的绿色通道另存人物蒙版），文件名与 `media/card-art/` 里的立绘相同，越亮越靠前；由 `design/card3d-all/make-depth.py` 生成，`box-art.js` 的 `passLayers` 读取。

- 数量 794 · 总字节 10,879,456 · 格式 webp×794
- 尺寸分布：196x392×794
- 命名形态（数字记作 #）：`char_#_chen#_#.webp`×8、`char_#_amiya_#.webp`×4、`char_#_kalts_#.webp`×4、`char_#_chen_#.webp`×4、`char_#_huang_#.webp`×4、`char_#_skadi#_#.webp`×4
- 首尾文件名：`char_002_amiya_1.webp` `char_002_amiya_2.webp` `char_002_amiya_3.webp` … `char_498_inside_2.webp` `char_499_kaitou_2.webp`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（794）：`char_002_amiya_1.webp` `char_002_amiya_2.webp` `char_002_amiya_3.webp` `char_002_amiya_4.webp` `char_003_kalts_1.webp` `char_003_kalts_2.webp` `char_003_kalts_3.webp` `char_003_kalts_4.webp` `char_010_chen_1.webp` `char_010_chen_2.webp` `char_010_chen_3.webp` `char_010_chen_4.webp` `char_017_huang_1.webp` `char_017_huang_2.webp` `char_017_huang_3.webp` `char_017_huang_4.webp` `char_1011_lava2_2.webp` `char_1012_skadi2_1.webp` `char_1012_skadi2_2.webp` `char_1012_skadi2_3.webp` `char_1012_skadi2_4.webp` `char_1013_chen2_1.webp` `char_1013_chen2_2.webp` `char_1013_chen2_3.webp` `char_1013_chen2_4.webp` `char_1014_nearl2_1.webp` `char_1014_nearl2_2.webp` `char_1014_nearl2_3.webp` `char_1014_nearl2_4.webp` `char_1015_aglna2_1.webp` `char_1015_aglna2_2.webp` `char_1015_aglna2_3.webp` `char_1015_aglna2_4.webp` `char_1016_agoat2_1.webp` `char_1016_agoat2_2.webp` `char_1016_agoat2_3.webp` `char_1016_agoat2_4.webp` `char_1019_siege2_1.webp` `char_1019_siege2_2.webp` `char_1019_siege2_3.webp` …

## `public/_v024/minigames/pass/media/card-faces` <a id="g-3e819efeb5"></a>

> 成品卡面图片目录（media/card-faces/）：共 1062 张 700×1400 竖版 JPG 成品卡面（784 张官方精一/精二活跃卡对应卡面加上 278 张软退役六星材质卡面），全部在卡片目录与卡面资源映射中被引用，用于卡格、图鉴和分享展示。

- 数量 1062 · 总字节 324,138,713 · 格式 jpg×1062
- 尺寸分布：700x1400×1062
- 命名形态（数字记作 #）：`#_issue-#__e#.jpg`×38、`#_issue-#_amiya_e#.jpg`×4、`#_issue-#_w_e#.jpg`×4、`#_issue-#_weedy_e#.jpg`×4、`#_issue-#_phantom_e#.jpg`×4、`#_issue-#_eyjafjalla_e#.jpg`×4
- 首尾文件名：`0001_issue-01_amiya_e1.jpg` `0002_issue-01_amiya_e2.jpg` `0003_issue-01_w_e1.jpg` … `1061_issue-56__e4.jpg` `1062_issue-56_mechanist_e4.jpg`
- 引用来源：`data/card-assets.json :: $.*.face`（1062 张）；`design/card3d-all/card-assets.json :: $.*.face`（1062 张）

## `public/_v024/minigames/pass/media/cards` <a id="g-ed7c37d9c0"></a>

> 按干员（不分阶段）存放的原始低清卡面，407 张 JPEG、命名 `{干员id}.jpg`，与 `data/catalog.json` 的 407 个干员一一对应：400 张是 187×375 的源站通行证小图（带 `RHODES ISLAND` 侧标和彩色姓名牌的模糊扫描），另 7 张最新干员（`char_4169_caledo`、`char_4170_hdbell`、`char_4230_mcnist`、`char_4244_tocka`、`char_4245_alga`、`char_4246_dminon`、`char_4247_oxi`）只有 137×136 的头像占位图。在线上只作最后一级兜底：`app.js` 的 `cardImageFallback(card)` 返回 `./media/cards/${card.id}.jpg`，被 `cardFaceHtml` 写进 `<img>` 的 `onerror`，卡面加载失败时才换成它，抽卡结果也把它作为备用图；`design/card3d-all/resolve-art.mjs` 也把它当作素材解析失败时的回退地址。

- 数量 407 · 总字节 15,797,832 · 格式 jpg×407
- 尺寸分布：187x375×400、137x136×7
- 命名形态（数字记作 #）：`char_#_chen#.jpg`×2、`char_#_amiya.jpg`×1、`char_#_kalts.jpg`×1、`char_#_#fce.jpg`×1、`char_#_chen.jpg`×1、`char_#_huang.jpg`×1
- 首尾文件名：`char_002_amiya.jpg` `char_003_kalts.jpg` `char_009_12fce.jpg` … `char_502_nblade.jpg` `char_503_rang.jpg`
- 引用来源：`public/_v024/minigames/pass/app.js :: 模板 ./media/cards/${card.id}.jpg (L525)`（407 张）；`public/_v024/minigames/pass/card-viewer.js :: 模板 ./media/cards/${card.id}.jpg (L137)`（407 张）；`public/_v024/minigames/pass/card-viewer.js :: 模板 ./media/cards/${card.id}.jpg (L229)`（407 张）

## `public/_v024/minigames/pass/media/showcase` <a id="g-a7128e5d40"></a>

> 旧版抽卡页横幅用的高清立绘：36 张 WebP，全部是精二（`{干员id}_2.webp`），透明底全身立绘、长边 900px。抽卡页重做后改用 `media/card-faces` 的成品卡面，当前代码里已经没有任何地方引用这个目录，文件保留未删。

- 数量 36 · 总字节 7,074,380 · 格式 webp×36
- 尺寸分布：900x900×28、843x900×1、900x693×1、874x900×1、746x900×1、900x851×1、900x706×1、818x900×1、876x900×1
- 命名形态（数字记作 #）：`char_#_amiya_#.webp`×1、`char_#_kalts_#.webp`×1、`char_#_chen_#.webp`×1、`char_#_slent#_#.webp`×1、`char_#_svash#_#.webp`×1、`char_#_sbell#_#.webp`×1
- 首尾文件名：`char_002_amiya_2.webp` `char_003_kalts_2.webp` `char_010_chen_2.webp` … `char_4247_oxi_2.webp` `char_433_windft_2.webp`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（36）：`char_002_amiya_2.webp` `char_003_kalts_2.webp` `char_010_chen_2.webp` `char_1031_slent2_2.webp` `char_1045_svash2_2.webp` `char_1046_sbell2_2.webp` `char_1047_halo2_2.webp` `char_113_cqbw_2.webp` `char_115_headbr_2.webp` `char_158_milu_2.webp` `char_180_amgoat_2.webp` `char_181_flower_2.webp` `char_195_glassb_2.webp` `char_196_sunbr_2.webp` `char_197_poca_2.webp` `char_204_platnm_2.webp` `char_249_mlyss_2.webp` `char_290_vigna_2.webp` `char_294_ayer_2.webp` `char_344_beewax_2.webp` `char_346_aosta_2.webp` `char_349_chiave_2.webp` `char_356_broca_2.webp` `char_373_lionhd_2.webp` `char_379_sesa_2.webp` `char_4006_melnte_2.webp` `char_4009_irene_2.webp` `char_400_weedy_2.webp` `char_4027_heyak_2.webp` `char_4041_chnut_2.webp` `char_4042_lumen_2.webp` `char_4211_snhunt_2.webp` `char_4212_nasti_2.webp` `char_4214_cairn_2.webp` `char_4247_oxi_2.webp` `char_433_windft_2.webp`

## `public/_v024/minigames/pass/media/thumbs` <a id="g-3b47fcdf48"></a>

> 卡片缩略图目录（media/thumbs/）：共 1062 张 180×360 小尺寸 JPG 缩略图，按 {干员id}_{stage}.jpg 命名与完整目录卡 key 一一对应（含软退役材质卡），在卡片对象 thumb 字段中引用供列表、登录页扇形展示和轻量卡片快速加载。

- 数量 1062 · 总字节 24,871,125 · 格式 jpg×1062
- 尺寸分布：180x360×1062
- 命名形态（数字记作 #）：`char_#_chen#_#.jpg`×8、`char_#_amiya_#.jpg`×4、`char_#_kalts_#.jpg`×4、`char_#_chen_#.jpg`×4、`char_#_huang_#.jpg`×4、`char_#_skadi#_#.jpg`×4
- 首尾文件名：`char_002_amiya_1.jpg` `char_002_amiya_2.jpg` `char_002_amiya_3.jpg` … `char_502_nblade_1.jpg` `char_503_rang_1.jpg`
- 引用来源：`app/catalog.js :: 模板 ./media/thumbs/${operator.id}_${stage}.jpg (L86)`（1062 张）；`app/catalog.js :: 模板 ./media/thumbs/${id}_${stage}.jpg (L121)`（1062 张）；`public/_v024/minigames/pass/index.html :: html:img[src]`（5 张）

## 内容完全相同的图片

共 143 组（按 git blob 判定，字节级相同）。按所在目录归类：

| 目录组合 | 组数 | 示例 |
|---|---|---|
| `design/card3d/assets ＝ public/_v024/minigames/pass/media/cards` | 1 | `amiya_card.jpg` ＝ `char_002_amiya.jpg` |
| `design/card3d/assets ＝ public/_v024/minigames/pass/media/showcase` | 1 | `amiya_hd.webp` ＝ `char_002_amiya_2.webp` |
| `design/card3d` | 2 | `card3d-v2-desktop-back.png` ＝ `card3d-v3-desktop-back.png` ＝ `card3d-v4-desktop-back.png` ＝ `card3d-v5-desktop-back.png` |
| `public/_v024/minigames/pass/media/card-depth` | 139 | `char_002_amiya_2.webp` ＝ `char_002_amiya_3.webp` |

