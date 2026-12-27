# 图片素材（按目录）

共 2,994 张图片，分布在 11 个目录。每张图片的逐条清单见 [素材清单](12-assets-list.md)。

[← 返回索引首页](README.md)

| 目录 | 数量 | 总字节 | 格式 | 已被引用 | 未被引用 |
|---|---|---|---|---|---|
| [`design/card3d-all`](#g-eddf8d8231) | 3 | 799,030 | jpg×3 | 0 | 3 |
| [`design/card3d/assets`](#g-77aa487ae1) | 10 | 4,631,811 | jpg×2 webp×6 png×2 | 3 | 7 |
| [`design/card3d`](#g-59ef245e54) | 30 | 63,693,098 | png×30 | 0 | 30 |
| [`public/_v024/minigames/pass/farm`](#g-f7fb94183c) | 25 | 312,780 | webp×25 | 0 | 25 |
| [`public/_v024/minigames/pass`](#g-e6f970a1ef) | 2 | 152,323 | png×2 | 2 | 0 |
| [`public/_v024/minigames/pass/media/card-art`](#g-e13e9665c7) | 535 | 123,326,412 | webp×535 | 535 | 0 |
| [`public/_v024/minigames/pass/media/card-depth`](#g-c3dc03e02e) | 378 | 4,343,190 | webp×378 | 0 | 378 |
| [`public/_v024/minigames/pass/media/card-faces`](#g-3e819efeb5) | 784 | 174,623,902 | jpg×784 | 784 | 0 |
| [`public/_v024/minigames/pass/media/cards`](#g-ed7c37d9c0) | 407 | 15,797,832 | jpg×407 | 407 | 0 |
| [`public/_v024/minigames/pass/media/showcase`](#g-a7128e5d40) | 36 | 7,074,380 | webp×36 | 0 | 36 |
| [`public/_v024/minigames/pass/media/thumbs`](#g-3b47fcdf48) | 784 | 23,455,891 | jpg×784 | 784 | 0 |

## `design/card3d-all` <a id="g-eddf8d8231"></a>

> v6.1 全卡面导出流程留下的 3 张人工核对图，没有任何代码或数据引用，也不在 `public/` 下、不会被线上提供。两张 `_verify-{serial}_issue-{期}_{slug}_e{stage}.jpg`（700×1400）是单张卡面的抽检渲染（W 精一 `0003`、Eyjafjalla 精二 `0036`），命名沿用 `media/card-faces` 的规则但加了 `_verify-` 前缀，内容与正式卡面同款但字节不同；`print-final-check.jpg`（840×1332）是 4×3 共 12 张卡面的拼版对照图，用来确认「人物居中/全身」修复以及精一回退使用精二立绘（如 W E1 与 W E2 同图）的效果。

- 数量 3 · 总字节 799,030 · 格式 jpg×3
- 尺寸分布：700x1400×2、840x1332×1
- 命名形态（数字记作 #）：`_verify-#_issue-#_w_e#.jpg`×1、`_verify-#_issue-#_eyjafjalla_e#.jpg`×1、`print-final-check.jpg`×1
- 首尾文件名：`_verify-0003_issue-01_w_e1.jpg` `_verify-0036_issue-03_eyjafjalla_e2.jpg` `print-final-check.jpg` … `_verify-0036_issue-03_eyjafjalla_e2.jpg` `print-final-check.jpg`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（3）：`_verify-0003_issue-01_w_e1.jpg` `_verify-0036_issue-03_eyjafjalla_e2.jpg` `print-final-check.jpg`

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

## `public/_v024/minigames/pass/farm` <a id="g-f7fb94183c"></a>

> 农庄图标素材：12 个手绘 SVG（牲畜、鱼、玉米、糯米、羊毛、珍珠、珍珠糯米糕）和 25 张 webp（其余作物与产物、其余菜品、三位客人的半身像），文件名即数值表里的 id，由 `farm-art.js` 的 `artUrl` 取用。

- 数量 25 · 总字节 312,780 · 格式 webp×25
- 尺寸分布：200x200×22、320x320×3
- 命名形态（数字记作 #）：`baiguawanzi.webp`×1、`cane.webp`×1、`canejuice.webp`×1、`chili.webp`×1、`cornjuice.webp`×1、`egg.webp`×1
- 首尾文件名：`baiguawanzi.webp` `cane.webp` `canejuice.webp` … `xiangjianlinrou.webp` `yifeng.webp`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（25）：`baiguawanzi.webp` `cane.webp` `canejuice.webp` `chili.webp` `cornjuice.webp` `egg.webp` `fanqiechaodan.webp` `ginseng.webp` `gourd.webp` `honey.webp` `hongjiaotudou.webp` `laiwanting.webp` `linroushuijiao.webp` `milk.webp` `nuomilianggao.webp` `peilika.webp` `potato.webp` `rice.webp` `scale.webp` `shouganmian.webp` `shouzhuafan.webp` `suanlatang.webp` `tomato.webp` `xiangjianlinrou.webp` `yifeng.webp`

## `public/_v024/minigames/pass` <a id="g-e6f970a1ef"></a>

> 应用图标的两张 PNG，图案与 `favicon.svg` 相同：`icon-180.png` 供苹果设备添加到主屏幕（`apple-touch-icon`），`icon-512.png` 供 manifest 使用，可被系统裁切形状。

- 数量 2 · 总字节 152,323 · 格式 png×2
- 尺寸分布：180x180×1、512x512×1
- 命名形态（数字记作 #）：`icon-#.png`×2
- 首尾文件名：`icon-180.png` `icon-512.png` … `icon-180.png` `icon-512.png`
- 引用来源：`public/_v024/minigames/pass/manifest.webmanifest :: $.icons[].src`（2 张）；`public/_v024/minigames/pass/index.html :: html:link[href]`（1 张）

## `public/_v024/minigames/pass/media/card-art` <a id="g-e13e9665c7"></a>

> 卡面主图（不带任何边框文字的干员立绘）目录，535 张 WebP 约 123 MB，命名 `{干员id}_{stage}.webp`（158 张精一 + 377 张精二）：534 张是源站 1:2 印刷取景图 768×1536，唯一例外 `char_4037_demetr_2.webp` 是 2048×2048 的 full 立绘兜底（对应 `artKind: "full"`）。由 `data/card-assets.json` 的 `art` 字段引用，784 个卡牌 key 只映射到 535 个文件，因为 249 张缺精一印刷图的卡把 `art` 指向同干员的 `_2.webp`（`artKind: "print-e2-fallback"`）。`app/catalog.js` 把该字段并入卡牌元数据后，前端 `cardArtSrc()`/`cardArtHtml()` 用它渲染抽卡结果和仓库的小卡片 `.pass-tile .art`，`card-viewer.js` 在没有带框卡面时拿它垫底和贴 3D 卡正面，`showcase.js` 用作公开展示页大图。

- 数量 535 · 总字节 123,326,412 · 格式 webp×535
- 尺寸分布：768x1536×534、2048x2048×1
- 命名形态（数字记作 #）：`char_#_amiya_#.webp`×2、`char_#_lava#_#.webp`×2、`char_#_chen#_#.webp`×2、`char_#_sora_#.webp`×2、`char_#_flwr#_#.webp`×2、`char_#_hbisc#_#.webp`×2
- 首尾文件名：`char_002_amiya_1.webp` `char_002_amiya_2.webp` `char_003_kalts_2.webp` … `char_502_nblade_1.webp` `char_503_rang_1.webp`
- 引用来源：`data/card-assets.json :: $.*.art`（535 张）；`design/card3d-all/card-assets.json :: $.*.art`（535 张）

## `public/_v024/minigames/pass/media/card-depth` <a id="g-c3dc03e02e"></a>

> 稀有及以上卡面的深度图，灰度无损 WebP，人物轮廓外是有上限的缓坡，196×392，文件名与 `media/card-art/` 里的立绘相同，越亮越靠前；由 `design/card3d-all/make-depth.py` 生成，`box-art.js` 的 `passLayers` 读取。

- 数量 378 · 总字节 4,343,190 · 格式 webp×378
- 尺寸分布：196x392×378
- 命名形态（数字记作 #）：`char_#_amiya_#.webp`×2、`char_#_chen#_#.webp`×2、`char_#_kalts_#.webp`×1、`char_#_chen_#.webp`×1、`char_#_huang_#.webp`×1、`char_#_lava#_#.webp`×1
- 首尾文件名：`char_002_amiya_1.webp` `char_002_amiya_2.webp` `char_003_kalts_2.webp` … `char_498_inside_2.webp` `char_499_kaitou_2.webp`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（378）：`char_002_amiya_1.webp` `char_002_amiya_2.webp` `char_003_kalts_2.webp` `char_010_chen_2.webp` `char_017_huang_2.webp` `char_1011_lava2_2.webp` `char_1012_skadi2_2.webp` `char_1013_chen2_2.webp` `char_1014_nearl2_2.webp` `char_1015_aglna2_2.webp` `char_1016_agoat2_2.webp` `char_1019_siege2_2.webp` `char_101_sora_2.webp` `char_1020_reed2_2.webp` `char_1021_kroos2_2.webp` `char_1022_flwr2_2.webp` `char_1023_ghost2_2.webp` `char_1024_hbisc2_2.webp` `char_1026_gvial2_2.webp` `char_1027_greyy2_2.webp` `char_1028_texas2_2.webp` `char_102_texas_2.webp` `char_1031_slent2_2.webp` `char_1032_excu2_2.webp` `char_1033_swire2_2.webp` `char_1034_jesca2_2.webp` `char_1035_wisdel_2.webp` `char_1036_fang2_2.webp` `char_1038_whitw2_2.webp` `char_1039_thorn2_2.webp` `char_103_angel_2.webp` `char_1040_blaze2_2.webp` `char_1041_angel2_2.webp` `char_1042_phatm2_2.webp` `char_1043_leizi2_2.webp` `char_1044_hsgma2_2.webp` `char_1045_svash2_2.webp` `char_1046_sbell2_2.webp` `char_1047_halo2_2.webp` `char_1050_chen3_2.webp` …

## `public/_v024/minigames/pass/media/card-faces` <a id="g-3e819efeb5"></a>

> 预渲染好的成品卡面目录：784 张 700×1400 JPEG（350×700 CSS 的 2x，约 174.6 MB），每个卡牌 key 一张（56 期 × 14 张），画面是 v6.1 版式——立绘加 `RHODES ISLAND` / `PASS ARCHIVE / 期号` 顶栏、品质角标、「精英一/二阶段 E1/E2」、大写英文干员名、`NO. 0001`~`0784` 预览编号与条码。文件名 `{previewSerial 4 位}_issue-{期号 2 位}_{title 的 ASCII slug}_e{stage}.jpg`，由 `design/card3d-all/render-cards*.mjs` 用 Playwright 截图生成；slug 只保留字母数字，所以 14 个 `title` 为西里尔字母的干员（如 `Роса`）共 28 个文件的 slug 为空（形如 `0029_issue-03__e1.jpg`）。由 `data/card-assets.json` 的 `face` 字段引用，前端 `cardFaceSrc()`/`cardFaceHtml()` 用它显示抽卡页的本池卡面、首页最近抽到、图鉴格 `.dex-face`、个人展示卡 `.showcase-card` 和自定义展示选项 `.showcase-option-art`，`card-viewer.js` 在缺 `art` 时也回退到它；图上的编号是导出时的预览序号而非玩家抽到的真实钢印号，且 nginx 对整个 `media/` 设了 `Cache-Control: public, max-age=604800`，同名替换文件要等 7 天缓存过期。

- 数量 784 · 总字节 174,623,902 · 格式 jpg×784
- 尺寸分布：700x1400×784
- 命名形态（数字记作 #）：`#_issue-#__e#.jpg`×28、`#_issue-#_amiya_e#.jpg`×2、`#_issue-#_w_e#.jpg`×2、`#_issue-#_weedy_e#.jpg`×2、`#_issue-#_shamare_e#.jpg`×2、`#_issue-#_sideroca_e#.jpg`×2
- 首尾文件名：`0001_issue-01_amiya_e1.jpg` `0002_issue-01_amiya_e2.jpg` `0003_issue-01_w_e1.jpg` … `0783_issue-56_herdbells_e1.jpg` `0784_issue-56_herdbells_e2.jpg`
- 引用来源：`data/card-assets.json :: $.*.face`（784 张）；`design/card3d-all/card-assets.json :: $.*.face`（784 张）

## `public/_v024/minigames/pass/media/cards` <a id="g-ed7c37d9c0"></a>

> 按干员（不分阶段）存放的原始低清卡面，407 张 JPEG、命名 `{干员id}.jpg`，与 `data/catalog.json` 的 407 个干员一一对应：400 张是 187×375 的源站通行证小图（带 `RHODES ISLAND` 侧标和彩色姓名牌的模糊扫描），另 7 张最新干员（`char_4169_caledo`、`char_4170_hdbell`、`char_4230_mcnist`、`char_4244_tocka`、`char_4245_alga`、`char_4246_dminon`、`char_4247_oxi`）只有 137×136 的头像占位图。在线上只作最后一级兜底：`app.js` 的 `cardImageFallback(card)` 返回 `./media/cards/${card.id}.jpg`，被 `cardArtHtml`/`cardFaceHtml` 写进 `<img>` 的 `onerror`，主图加载失败时才换成它；`design/card3d-all/resolve-art.mjs` 也把它当作素材解析失败时的回退地址，`media/thumbs` 里 249 张精一缩略图是它的逐字节拷贝。

- 数量 407 · 总字节 15,797,832 · 格式 jpg×407
- 尺寸分布：187x375×400、137x136×7
- 命名形态（数字记作 #）：`char_#_chen#.jpg`×2、`char_#_amiya.jpg`×1、`char_#_kalts.jpg`×1、`char_#_#fce.jpg`×1、`char_#_chen.jpg`×1、`char_#_huang.jpg`×1
- 首尾文件名：`char_002_amiya.jpg` `char_003_kalts.jpg` `char_009_12fce.jpg` … `char_502_nblade.jpg` `char_503_rang.jpg`
- 引用来源：`public/_v024/minigames/pass/app.js :: 模板 ./media/cards/${card.id}.jpg (L482)`（407 张）；`public/_v024/minigames/pass/card-viewer.js :: 模板 ./media/cards/${card.id}.jpg (L126)`（407 张）；`public/_v024/minigames/pass/card-viewer.js :: 模板 ./media/cards/${card.id}.jpg (L212)`（407 张）

## `public/_v024/minigames/pass/media/showcase` <a id="g-a7128e5d40"></a>

> 旧版抽卡页横幅用的高清立绘：36 张 WebP，全部是精二（`{干员id}_2.webp`），透明底全身立绘、长边 900px。抽卡页重做后改用 `media/card-faces` 的成品卡面，当前代码里已经没有任何地方引用这个目录，文件保留未删。

- 数量 36 · 总字节 7,074,380 · 格式 webp×36
- 尺寸分布：900x900×28、843x900×1、900x693×1、874x900×1、746x900×1、900x851×1、900x706×1、818x900×1、876x900×1
- 命名形态（数字记作 #）：`char_#_amiya_#.webp`×1、`char_#_kalts_#.webp`×1、`char_#_chen_#.webp`×1、`char_#_slent#_#.webp`×1、`char_#_svash#_#.webp`×1、`char_#_sbell#_#.webp`×1
- 首尾文件名：`char_002_amiya_2.webp` `char_003_kalts_2.webp` `char_010_chen_2.webp` … `char_4247_oxi_2.webp` `char_433_windft_2.webp`
- 引用来源：仓库内没有找到对它们的引用
- 未被引用的文件（36）：`char_002_amiya_2.webp` `char_003_kalts_2.webp` `char_010_chen_2.webp` `char_1031_slent2_2.webp` `char_1045_svash2_2.webp` `char_1046_sbell2_2.webp` `char_1047_halo2_2.webp` `char_113_cqbw_2.webp` `char_115_headbr_2.webp` `char_158_milu_2.webp` `char_180_amgoat_2.webp` `char_181_flower_2.webp` `char_195_glassb_2.webp` `char_196_sunbr_2.webp` `char_197_poca_2.webp` `char_204_platnm_2.webp` `char_249_mlyss_2.webp` `char_290_vigna_2.webp` `char_294_ayer_2.webp` `char_344_beewax_2.webp` `char_346_aosta_2.webp` `char_349_chiave_2.webp` `char_356_broca_2.webp` `char_373_lionhd_2.webp` `char_379_sesa_2.webp` `char_4006_melnte_2.webp` `char_4009_irene_2.webp` `char_400_weedy_2.webp` `char_4027_heyak_2.webp` `char_4041_chnut_2.webp` `char_4042_lumen_2.webp` `char_4211_snhunt_2.webp` `char_4212_nasti_2.webp` `char_4214_cairn_2.webp` `char_4247_oxi_2.webp` `char_433_windft_2.webp`

## `public/_v024/minigames/pass/media/thumbs` <a id="g-3b47fcdf48"></a>

> 每个卡牌 key 一张的小缩略图，784 张 JPEG、命名 `{干员id}_{stage}.jpg`（407 张精一 + 377 张精二，约 23.5 MB）：535 张是 180×360 的源站带边框通行证小卡（`RHODES ISLAND` 侧标、姓名牌、条码，id/阶段集合与 `media/card-art` 完全一致），其余 249 张精一图是 `media/cards/{id}.jpg` 的逐字节拷贝（244 张 187×375，5 张 137×136 头像）。在 `app.js` 里是旧版主图、现为回退路径：`cardArtSrc()`/`cardFaceSrc()` 仅在卡牌没有 `art`/`face` 字段时使用（即服务端缺少可选的 `data/card-assets.json` 时），另外，`performDraw()` 把它作为 `thumb` 传给 `reveal.js`，十连以上张数多时盒墙用小图代替成品卡面。

- 数量 784 · 总字节 23,455,891 · 格式 jpg×784
- 尺寸分布：180x360×535、187x375×244、137x136×5
- 命名形态（数字记作 #）：`char_#_chen#_#.jpg`×4、`char_#_amiya_#.jpg`×2、`char_#_kalts_#.jpg`×2、`char_#_chen_#.jpg`×2、`char_#_huang_#.jpg`×2、`char_#_lava#_#.jpg`×2
- 首尾文件名：`char_002_amiya_1.jpg` `char_002_amiya_2.jpg` `char_003_kalts_1.jpg` … `char_502_nblade_1.jpg` `char_503_rang_1.jpg`
- 引用来源：`public/_v024/minigames/pass/app.js :: 模板 ./media/thumbs/${card.id}_${card.stage}.jpg (L474)`（784 张）；`public/_v024/minigames/pass/app.js :: 模板 ./media/thumbs/${card.id}_${card.stage}.jpg (L478)`（784 张）；`public/_v024/minigames/pass/app.js :: 模板 ./media/thumbs/${card.id}_${card.stage}.jpg (L1615)`（784 张）；`public/_v024/minigames/pass/index.html :: html:img[src]`（5 张）

## 内容完全相同的图片

共 253 组（按 git blob 判定，字节级相同）。按所在目录归类：

| 目录组合 | 组数 | 示例 |
|---|---|---|
| `design/card3d/assets ＝ public/_v024/minigames/pass/media/cards` | 1 | `amiya_card.jpg` ＝ `char_002_amiya.jpg` |
| `design/card3d/assets ＝ public/_v024/minigames/pass/media/showcase` | 1 | `amiya_hd.webp` ＝ `char_002_amiya_2.webp` |
| `design/card3d` | 2 | `card3d-v2-desktop-back.png` ＝ `card3d-v3-desktop-back.png` ＝ `card3d-v4-desktop-back.png` ＝ `card3d-v5-desktop-back.png` |
| `public/_v024/minigames/pass/media/cards ＝ public/_v024/minigames/pass/media/thumbs` | 249 | `char_003_kalts.jpg` ＝ `char_003_kalts_1.jpg` |

