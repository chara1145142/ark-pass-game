# CSS 类索引、变量与断点

按 class 名反查：在哪条 CSS 规则里定义、哪些 HTML 元素用到、哪些 JS 字符串里出现。JS 一列是按「字符串中出现同名词」匹配的，拼接出来的 class 名匹配不到。

[← 返回索引首页](README.md)

## `public/_v024/minigames/pass`（993 个 class）

- 只在 CSS 中出现、HTML/JS 里没找到同名词的（76）：`amber` `dex-source-list` `gold` `green` `guide-slide-glyph` `hidden-crimson` `hidden-prism` `icon-sm` `inbox-dot` `inbox-mini` `inbox-mini-list` `is-bad` `is-ok` `kind-activity` `kind-announce` `kind-update` `mk-bg-down` `mk-kind-earnings` `mk-kind-liq` `mk-kind-macro` `mk-kind-review` `mk-kind-rumor` `mk-kind-split` `mk-side-long` `mk-side-short` `need-chip` `need-list` `num` `ostars-1` `ostars-2` `ostars-3` `ostars-4` `ostars-5` `ostars-6` `panel-foot` `pen-hungry` `pen-producing` `pen-ready` `pin-farm` `pin-inn` `pin-pond` `pin-ranch` `plot-issue` `plot-ready` `pond-ready` `r-common` `r-epic` `r-legendary` `r-rare` `r-ultimate` `s1` `s3` `s4` `sc-stage-1` `sc-stage-2` `sc-stage-3` `sc-stage-4` `sr-only` `task-diff-1` `task-diff-2` `task-diff-3` `td-common` `td-epic` `td-legendary` `td-rare` `td-ultimate` `tile-style-txt` `tiny` `token` `tone-farm` `tone-inn` `tone-issue` `tone-pond` `tone-process` `tone-ranch` `tone-ready`
- 在 HTML/JS 中出现但没有任何 CSS 规则的（3）：`fm-status` `me-id` `top-btn-help`

| class | CSS 规则 | HTML | JS |
|---|---|---|---|
| `account-status` | style.css:441 ui.css:377 ui.css:457 ui.css:458 ui.css:459 | index.html:430 |  |
| `active` | market.css:107 market.css:427 style.css:475 style.css:897 style.css:904 ui.css:115 …+6 | index.html:90 | app.js:667 app.js:669 app.js:671 app.js:787 app.js:1021 app.js:1281 …+5 |
| `almanac` | ui.css:303 | index.html:164 |  |
| `almanac-date` | ui.css:36 ui.css:304 ui.css:305 ui.css:306 | index.html:165 |  |
| `almanac-lines` | ui.css:307 ui.css:308 ui.css:309 ui.css:310 ui.css:311 | index.html:166 |  |
| `amber` | base.css:485 |  |  |
| `art` | style.css:379 style.css:385 style.css:412 style.css:413 style.css:816 style.css:1068 …+8 |  | app.js:896 card-viewer.js:32 farm.js:119 farm.js:174 farm.js:196 farm.js:197 …+11 |
| `art-creature` | base.css:442 base.css:446 base.css:456 base.css:461 base.css:465 |  | art-assets.js:92 |
| `art-token` | base.css:420 base.css:427 base.css:435 base.css:438 |  | art-assets.js:64 |
| `at-right` | market.css:196 |  | market-chart.js:181 |
| `auth-field` | ui.css:119 ui.css:120 ui.css:121 ui.css:122 | index.html:95 index.html:96 index.html:97 |  |
| `auth-form` | style.css:111 style.css:112 style.css:113 style.css:122 style.css:123 ui.css:118 …+1 | index.html:94 | app.js:1460 app.js:1872 market.js:707 |
| `auth-tab` | ui.css:116 ui.css:117 | index.html:90 index.html:91 |  |
| `auth-tabs` | ui.css:112 ui.css:113 ui.css:114 ui.css:115 | index.html:89 |  |
| `avatar` | farm.css:108 farm.css:245 farm.css:248 market.css:346 market.css:347 ui.css:453 …+3 |  | avatar.js:11 avatar.js:16 profile-edit.js:88 |
| `away` | farm.css:217 farm.css:218 |  | farm.js:252 |
| `back` | card-viewer.css:79 |  | card-viewer.js:40 card-viewer.js:105 |
| `badge` | style.css:386 style.css:1073 |  | app.js:591 app.js:594 app.js:1259 app.js:1290 app.js:1314 app.js:1847 …+4 |
| `bag-copy` | overlays.css:45 overlays.css:46 overlays.css:47 responsive.css:217 responsive.css:218 |  | ui-modals.js:32 |
| `bag-count` | overlays.css:48 overlays.css:49 overlays.css:50 |  | ui-modals.js:34 |
| `bag-empty` | overlays.css:53 overlays.css:54 overlays.css:55 overlays.css:56 |  | ui-friends.js:180 ui-modals.js:109 |
| `bag-list` | overlays.css:33 ui-refresh.css:10 ui-refresh.css:15 ui-refresh.css:25 ui-refresh.css:34 ui-refresh.css:359 |  | ui-modals.js:122 |
| `bag-merchant-tag` | overlays.css:138 |  | ui-modals.js:27 |
| `bag-note` | overlays.css:52 |  | ui-friends.js:190 ui-modals.js:123 |
| `bag-quality` | overlays.css:59 |  | ui-modals.js:33 |
| `bag-row` | overlays.css:34 overlays.css:51 responsive.css:216 |  | ui-modals.js:30 |
| `bag-summary` | overlays.css:1 overlays.css:6 overlays.css:16 overlays.css:17 |  | ui-friends.js:188 ui-modals.js:118 |
| `bag-token` | overlays.css:44 |  | ui-modals.js:31 ui-modals.js:50 ui-modals.js:73 ui-process.js:84 |
| `balance-pill` | style.css:210 style.css:222 style.css:223 style.css:489 style.css:575 style.css:588 …+3 | index.html:125 |  |
| `balance-popover` | style.css:236 | index.html:129 |  |
| `balance-popover-label` | style.css:250 | index.html:130 |  |
| `balance-popover-value` | style.css:257 ui.css:36 | index.html:131 |  |
| `balance-wrap` | style.css:209 | index.html:124 |  |
| `bar` | reveal.css:62 reveal.css:63 |  | farm.js:107 farm.js:341 farm.js:348 market-chart.js:174 reveal.js:105 |
| `barn` | farm.css:157 farm.css:158 |  | farm-art.js:37 |
| `batch-bar` | inn.css:224 inn.css:225 |  | ui-inn.js:145 |
| `batch-done` | inn.css:223 inn.css:228 inn.css:229 inn.css:230 inn.css:231 inn.css:277 …+1 |  | ui-inn.js:155 |
| `batch-idle` | inn.css:223 inn.css:228 inn.css:229 inn.css:230 inn.css:231 inn.css:277 …+1 |  | ui-inn.js:158 |
| `batch-line` | inn.css:226 inn.css:227 |  | ui-inn.js:146 |
| `batch-live` | inn.css:223 |  | ui-inn.js:144 |
| `batch-note` | inn.css:228 inn.css:277 inn.css:278 inn.css:279 inn.css:280 responsive.css:209 |  | ui-inn.js:141 ui-inn.js:147 ui-inn.js:154 |
| `batch-panel` | inn.css:223 |  | ui-inn.js:161 |
| `batch-penalty` | inn.css:281 |  | ui-inn.js:153 |
| `boot` | style.css:92 style.css:100 ui.css:60 ui.css:61 ui.css:62 | index.html:73 |  |
| `boot-note` | style.css:101 | index.html:76 | index.html:48 |
| `brand` | base.css:88 responsive.css:2 responsive.css:15 responsive.css:56 responsive.css:202 | index.html:14 |  |
| `brand-copy` | base.css:101 base.css:102 base.css:103 responsive.css:58 responsive.css:59 | index.html:16 |  |
| `brand-lockup` | style.css:181 style.css:785 | index.html:114 |  |
| `brand-logo` | style.css:187 style.css:572 style.css:587 style.css:762 style.css:773 style.css:786 …+5 | index.html:74 index.html:85 index.html:115 |  |
| `brand-mark` | base.css:89 responsive.css:57 style.css:100 style.css:103 style.css:573 style.css:586 …+3 | index.html:15 index.html:75 index.html:117 |  |
| `brand-sub` | style.css:201 style.css:574 style.css:774 ui.css:186 | index.html:118 |  |
| `brand-text` | style.css:200 | index.html:116 |  |
| `btn` | draw.css:113 farm.css:106 farm.css:110 farm.css:135 farm.css:144 farm.css:234 …+63 | index.html:77 index.html:99 index.html:102 index.html:310 index.html:311 index.html:434 …+2 | app.js:1191 app.js:1202 app.js:1240 app.js:1290 app.js:1460 app.js:1585 …+108 |
| `btn-drink` | inn.css:298 inn.css:299 |  | ui-inn.js:92 |
| `btn-ghost` | base.css:377 base.css:378 |  | ui-farm.js:55 ui-farm.js:68 ui-farm.js:103 ui-farm.js:119 ui-farm.js:139 ui-friends.js:47 …+19 |
| `btn-green` | base.css:373 base.css:374 |  | ui-farm.js:140 ui-pond.js:75 ui-pond.js:148 ui-ranch.js:149 ui-ranch.js:274 |
| `btn-primary` | base.css:371 base.css:372 |  | ui-farm.js:38 ui-farm.js:51 ui-farm.js:117 ui-friends.js:46 ui-friends.js:49 ui-friends.js:83 …+20 |
| `btn-sm` | base.css:379 |  | ui-farm.js:38 ui-farm.js:51 ui-farm.js:53 ui-farm.js:55 ui-farm.js:68 ui-farm.js:103 …+58 |
| `btn-warm` | base.css:375 base.css:376 |  | ui-farm.js:53 ui-pond.js:88 ui-ranch.js:52 ui-ranch.js:207 ui-ranch.js:234 |
| `btn-wide` | base.css:380 |  | ui-farm.js:38 ui-farm.js:51 ui-farm.js:53 ui-farm.js:55 ui-farm.js:117 ui-farm.js:119 …+9 |
| `build-note` | base.css:177 base.css:188 |  | ui-farm.js:105 ui-farm.js:115 ui-inn.js:175 ui-pond.js:31 ui-ranch.js:124 |
| `card-viewer-open` | style.css:814 |  | card-viewer.js:132 card-viewer.js:160 |
| `catch-chip` | pond.css:140 pond.css:153 pond.css:154 pond.css:155 |  | ui-pond.js:21 |
| `catch-row` | pond.css:139 |  | ui-pond.js:47 |
| `climate-card` | overview.css:13 responsive.css:63 |  | ui-overview.js:164 |
| `climate-desc` | overview.css:19 |  | ui-overview.js:168 |
| `climate-grid` | overview.css:20 overview.css:21 overview.css:22 overview.css:23 responsive.css:62 |  | ui-overview.js:169 |
| `climate-head` | overview.css:14 overview.css:15 |  | ui-overview.js:165 |
| `climate-pill` | overview.css:17 overview.css:18 |  | ui-overview.js:166 |
| `climate-tags` | overview.css:16 |  | ui-overview.js:165 |
| `codex-showcase` | style.css:819 | index.html:420 |  |
| `coin-mark` | draw.css:88 style.css:224 style.css:589 ui.css:51 | index.html:126 index.html:234 index.html:235 index.html:236 |  |
| `collection-back` | style.css:724 style.css:740 style.css:741 style.css:742 style.css:756 ui.css:211 …+1 | index.html:393 index.html:408 |  |
| `collection-grid` | style.css:426 style.css:580 style.css:818 style.css:982 style.css:985 | index.html:421 |  |
| `common` | style.css:395 style.css:623 |  | app.js:886 app.js:1697 card-viewer.js:84 foley.js:8 foley.js:126 pass-traits.js:3 …+2 |
| `compact` | base.css:341 |  | ui-farm.js:110 ui-farm.js:149 ui-farm.js:156 ui-inn.js:66 ui-inn.js:162 ui-inn.js:188 …+7 |
| `content` | draw.css:4 draw.css:131 draw.css:153 style.css:266 style.css:577 style.css:668 …+5 | index.html:151 | app.js:165 market.js:610 motion.js:68 |
| `creature-animal` | base.css:408 base.css:410 |  | art-assets.js:92 art-creatures.js:23 |
| `creature-badge` | base.css:396 base.css:409 base.css:442 base.css:446 base.css:456 base.css:461 …+4 |  | art-assets.js:92 art-creatures.js:23 art-creatures.js:28 |
| `crimson` | style.css:1062 style.css:1078 |  | app.js:895 app.js:1117 app.js:1124 app.js:1156 pass-model.js:79 |
| `cv` | card-viewer.css:2 card-viewer.css:16 card-viewer.css:17 card-viewer.css:18 card-viewer.css:19 card-viewer.css:20 …+4 |  | card-viewer.js:96 |
| `cv-facts` | card-viewer.css:60 card-viewer.css:61 card-viewer.css:62 card-viewer.css:63 card-viewer.css:64 card-viewer.css:106 …+1 |  | card-viewer.js:105 |
| `cv-flat` | card-viewer.css:78 card-viewer.css:79 card-viewer.css:80 card-viewer.css:81 card-viewer.css:82 card-viewer.css:109 |  | card-viewer.js:31 |
| `cv-head` | card-viewer.css:22 card-viewer.css:23 card-viewer.css:24 card-viewer.css:25 card-viewer.css:86 |  | card-viewer.js:105 |
| `cv-hint` | card-viewer.css:31 card-viewer.css:87 card-viewer.css:96 card-viewer.css:102 |  | card-viewer.js:105 |
| `cv-info` | card-viewer.css:39 card-viewer.css:40 card-viewer.css:48 card-viewer.css:89 card-viewer.css:90 card-viewer.css:99 …+2 |  | card-viewer.js:105 |
| `cv-note` | card-viewer.css:65 |  | card-viewer.js:67 card-viewer.js:105 card-viewer.js:127 |
| `cv-poster` | card-viewer.css:30 |  | card-viewer.js:105 card-viewer.js:135 |
| `cv-scale` | card-viewer.css:57 card-viewer.css:58 card-viewer.css:59 |  | card-viewer.js:71 |
| `cv-serial` | card-viewer.css:49 card-viewer.css:50 card-viewer.css:51 |  | card-viewer.js:105 card-viewer.js:123 |
| `cv-share` | card-viewer.css:70 card-viewer.css:71 card-viewer.css:109 |  | card-viewer.js:190 card-viewer.js:201 share-card.js:57 |
| `cv-share-acts` | card-viewer.css:74 card-viewer.css:75 card-viewer.css:76 |  | share-card.js:58 |
| `cv-share-view` | card-viewer.css:72 card-viewer.css:73 card-viewer.css:109 |  | share-card.js:58 share-card.js:79 |
| `cv-stage` | card-viewer.css:26 card-viewer.css:27 card-viewer.css:28 |  | card-viewer.js:105 card-viewer.js:134 |
| `cv-stage-pill` | card-viewer.css:117 card-viewer.css:118 card-viewer.css:119 card-viewer.css:120 card-viewer.css:121 |  | card-viewer.js:105 |
| `cv-tier` | card-viewer.css:46 card-viewer.css:47 card-viewer.css:117 card-viewer.css:118 card-viewer.css:119 card-viewer.css:120 …+1 |  | card-viewer.js:105 |
| `cv-title` | card-viewer.css:44 card-viewer.css:45 |  | card-viewer.js:105 |
| `cv-toast` | card-viewer.css:66 card-viewer.css:67 |  | card-viewer.js:105 card-viewer.js:145 card-viewer.js:147 |
| `cv-tools` | card-viewer.css:32 card-viewer.css:33 card-viewer.css:34 card-viewer.css:35 card-viewer.css:36 card-viewer.css:88 …+1 |  | card-viewer.js:105 |
| `cv-wear` | card-viewer.css:52 card-viewer.css:53 card-viewer.css:54 card-viewer.css:55 card-viewer.css:56 card-viewer.css:105 |  | card-viewer.js:71 |
| `cv-word` | card-viewer.css:29 card-viewer.css:91 card-viewer.css:96 |  | card-viewer.js:105 |
| `danger` | style.css:992 style.css:993 |  | market-chart.js:133 |
| `danger-solid` | style.css:994 style.css:995 |  | app.js:1585 |
| `delete-guest-target` | style.css:996 style.css:1004 style.css:1005 style.css:1006 |  | app.js:1585 |
| `dex-core-tag` | style.css:1064 style.css:1080 |  | app.js:1165 |
| `dex-face` | style.css:962 style.css:963 style.css:964 style.css:1074 style.css:1075 |  | app.js:1158 |
| `dex-form` | style.css:949 style.css:961 style.css:964 style.css:965 style.css:968 style.css:1023 |  | app.js:1158 app.js:2098 |
| `dex-form-meta` | style.css:966 ui.css:437 |  | app.js:1158 |
| `dex-forms` | style.css:948 style.css:1022 style.css:1023 |  | app.js:1166 |
| `dex-hidden-badge` | style.css:1061 style.css:1062 style.css:1063 style.css:1077 style.css:1078 style.css:1079 |  | app.js:1156 |
| `dex-hidden-badges` | style.css:1060 style.css:1076 |  | app.js:1156 |
| `dex-pair` | style.css:938 style.css:978 |  | app.js:1166 |
| `dex-pair-head` | style.css:945 style.css:946 style.css:947 style.css:979 ui.css:434 ui.css:437 |  | app.js:1166 |
| `dex-pairs` | style.css:932 style.css:972 |  | app.js:1171 |
| `dex-source` | style.css:907 style.css:927 style.css:983 |  | app.js:1171 |
| `dex-source-count` | style.css:931 ui.css:434 |  | app.js:1171 |
| `dex-source-head` | style.css:915 style.css:925 style.css:926 style.css:927 style.css:973 |  | app.js:1171 |
| `dex-source-list` | style.css:906 |  |  |
| `dex-source-title` | style.css:928 style.css:929 style.css:930 ui.css:433 ui.css:434 |  | app.js:1171 |
| `dex-stage-chip` | style.css:1038 style.css:1053 style.css:1075 |  | app.js:1158 |
| `dex-state` | style.css:967 style.css:968 ui.css:437 |  | app.js:1158 |
| `dialog` | base.css:531 responsive.css:172 |  | card-viewer.js:98 ui-friends.js:182 ui-modals.js:112 ui-modals.js:159 reveal.js:30 share-card.js:58 |
| `dialog-body` | base.css:547 responsive.css:175 |  | ui-modals.js:164 |
| `dialog-close` | base.css:518 base.css:529 base.css:548 responsive.css:176 |  | ui-modals.js:162 |
| `dialog-head` | base.css:544 responsive.css:173 |  | ui-modals.js:160 |
| `dialog-kicker` | base.css:545 |  | ui-modals.js:161 |
| `dialog-title` | base.css:546 responsive.css:174 |  | ui-modals.js:161 |
| `dialog-wrap` | base.css:530 responsive.css:171 |  | ui-modals.js:158 |
| `dirty` | farm.css:176 |  | farm.js:196 farm.js:197 |
| `dish-pick` | inn.css:252 inn.css:284 inn.css:285 responsive.css:212 ui-refresh.css:281 |  | ui-inn.js:79 |
| `dish-picker` | inn.css:249 inn.css:286 inn.css:294 ui-refresh.css:254 |  | ui-inn.js:96 |
| `dish-picker-empty` | inn.css:251 inn.css:288 ui-refresh.css:282 |  | ui-inn.js:87 ui-inn.js:94 |
| `dish-picker-label` | inn.css:250 inn.css:287 inn.css:297 ui-refresh.css:280 |  | ui-inn.js:86 ui-inn.js:93 |
| `dish-special` | inn.css:254 ui-refresh.css:193 |  | ui-inn.js:62 |
| `done` | farm.css:256 |  | farm.js:97 farm.js:108 farm.js:126 farm.js:127 farm.js:357 farm.js:358 …+9 |
| `dragging` | style.css:296 style.css:303 |  | app.js:2147 app.js:2181 |
| `draw-box` | draw.css:53 draw.css:54 draw.css:55 draw.css:63 draw.css:64 draw.css:65 …+1 | index.html:221 |  |
| `draw-confirm` | draw.css:102 | index.html:470 |  |
| `draw-confirm-actions` | draw.css:112 draw.css:113 | index.html:481 |  |
| `draw-confirm-card` | draw.css:103 draw.css:104 | index.html:471 |  |
| `draw-confirm-head` | draw.css:105 draw.css:106 draw.css:107 | index.html:472 |  |
| `draw-confirm-list` | draw.css:108 draw.css:109 draw.css:110 draw.css:111 | index.html:476 |  |
| `draw-cta` | draw.css:83 draw.css:84 draw.css:85 draw.css:86 draw.css:87 draw.css:88 …+9 | index.html:234 index.html:235 index.html:236 |  |
| `draw-cta-row` | draw.css:82 draw.css:135 draw.css:162 draw.css:166 | index.html:233 |  |
| `draw-faces` | draw.css:68 draw.css:69 draw.css:70 draw.css:124 draw.css:125 draw.css:143 …+2 | index.html:223 |  |
| `draw-info` | draw.css:49 draw.css:50 draw.css:51 draw.css:118 draw.css:119 draw.css:120 …+3 | index.html:216 |  |
| `draw-links` | draw.css:77 draw.css:78 draw.css:79 draw.css:80 draw.css:81 draw.css:133 …+3 | index.html:228 |  |
| `draw-main` | draw.css:42 draw.css:117 draw.css:156 draw.css:157 | index.html:215 |  |
| `draw-pool` | draw.css:21 draw.css:37 draw.css:38 draw.css:39 draw.css:138 draw.css:168 |  | app.js:787 |
| `draw-pools` | draw.css:19 draw.css:20 draw.css:155 draw.css:162 | index.html:213 |  |
| `draw-results-panel` | draw.css:97 draw.css:98 draw.css:99 draw.css:139 draw.css:140 | index.html:239 |  |
| `draw-roster` | draw.css:67 draw.css:123 draw.css:149 draw.css:161 draw.css:171 | index.html:222 |  |
| `draw-roster-text` | draw.css:71 draw.css:72 draw.css:73 draw.css:74 draw.css:126 draw.css:127 …+1 | index.html:224 |  |
| `draw-timer` | draw.css:51 draw.css:52 draw.css:121 draw.css:122 | index.html:219 |  |
| `draw-view` | draw.css:5 draw.css:16 draw.css:132 draw.css:154 | index.html:212 |  |
| `drink-group` | inn.css:296 inn.css:306 inn.css:307 ui-refresh.css:274 ui-refresh.css:275 |  | ui-inn.js:93 |
| `drink-tag` | inn.css:291 inn.css:304 ui-refresh.css:185 |  | ui-inn.js:62 |
| `eating` | farm.css:214 farm.css:215 |  | farm.js:253 farm.js:254 app.js:552 engine-inn.js:100 engine-state.js:295 engine-state.js:301 …+3 |
| `empty` | style.css:421 |  | app.js:945 app.js:1180 farm-art.js:56 farm.js:51 farm.js:165 farm.js:168 …+13 |
| `entry` | ui.css:31 ui.css:63 ui.css:76 ui.css:128 ui.css:134 ui.css:144 | index.html:80 | market.js:403 market.js:430 market.js:707 |
| `entry-brand` | ui.css:108 ui.css:109 ui.css:110 ui.css:111 ui.css:147 | index.html:84 |  |
| `entry-card` | ui.css:107 ui.css:129 ui.css:137 ui.css:140 ui.css:146 | index.html:83 |  |
| `entry-fan` | ui.css:88 ui.css:89 ui.css:103 ui.css:104 ui.css:136 | index.html:82 |  |
| `entry-hero` | ui.css:87 ui.css:135 ui.css:145 | index.html:82 |  |
| `entry-links` | ui.css:130 ui.css:131 | index.html:103 |  |
| `entry-note` | ui.css:132 | index.html:107 |  |
| `entry-theme` | ui.css:83 ui.css:84 | index.html:81 |  |
| `epic` | style.css:397 style.css:625 |  | app.js:593 foley.js:8 foley.js:139 pass-model.js:79 pass-traits.js:3 |
| `error` | style.css:566 |  | app.js:1041 app.js:1075 app.js:1225 app.js:1582 app.js:1659 app.js:1942 …+20 |
| `event-badge` | style.css:357 ui.css:354 |  | app.js:1259 app.js:1314 |
| `event-card` | style.css:344 style.css:356 style.css:367 style.css:368 style.css:489 ui.css:352 |  | app.js:1314 |
| `event-list` | style.css:343 | index.html:208 |  |
| `event-panel` | ui.css:259 | index.html:201 |  |
| `expanded-view` | style.css:695 |  | app.js:1984 app.js:652 |
| `eyebrow` | base.css:285 responsive.css:75 |  | ui-shared.js:45 |
| `f` | process.css:67 |  | box-art.js:19 box-art.js:24 card-viewer.js:188 farm.js:308 art-hero.js:7 art-inn.js:7 …+4 |
| `f1` | pond.css:107 |  | ui-pond.js:96 |
| `f2` | pond.css:108 |  | ui-pond.js:96 |
| `f3` | pond.css:109 |  | ui-pond.js:96 |
| `farm-board` | farm-compact.css:29 farm.css:7 responsive.css:116 |  | ui-farm.js:135 |
| `farm-board-foot` | farm-compact.css:41 farm.css:149 farm.css:160 farm.css:161 responsive.css:123 |  | ui-farm.js:144 |
| `farm-layout` | farm.css:1 responsive.css:42 responsive.css:112 |  | ui-farm.js:167 |
| `farm-loading` | friends.css:5 |  | app.js:757 app.js:783 |
| `farm-notes` | farm-compact.css:6 responsive.css:44 responsive.css:117 |  | ui-farm.js:155 |
| `farm-side` | farm.css:8 responsive.css:43 responsive.css:113 responsive.css:114 |  | ui-farm.js:147 |
| `farm-view` | farm.css:2 farm.css:13 farm.css:18 farm.css:19 farm.css:22 farm.css:260 …+1 | index.html:251 |  |
| `few` | reveal.css:126 reveal.css:130 |  | reveal.js:300 |
| `filter-tab` | overlays.css:20 overlays.css:21 overlays.css:31 overlays.css:32 |  | ui-modals.js:101 |
| `filter-tabs` | overlays.css:18 overlays.css:19 overlays.css:20 responsive.css:219 |  | ui-modals.js:119 |
| `fish` | ranch.css:246 |  | data.js:126 data.js:135 engine-inn.js:160 ui-modals.js:96 ui-ranch.js:223 ui-ranch.js:236 |
| `fish-school` | pond.css:89 |  | ui-pond.js:73 ui-pond.js:96 |
| `fish-school-empty` | pond.css:110 pond.css:111 |  | ui-pond.js:73 |
| `flow-arrow` | process.css:37 |  | ui-process.js:47 |
| `flow-node` | process.css:32 process.css:33 process.css:34 process.css:35 responsive.css:229 responsive.css:230 |  | ui-process.js:46 ui-process.js:48 |
| `flow-token` | process.css:36 |  | ui-process.js:46 ui-process.js:48 |
| `fm-actions` | farm.css:105 farm.css:106 farm.css:270 |  | farm.js:165 farm.js:209 farm.js:244 farm.js:296 |
| `fm-animal` | farm.css:177 farm.css:178 farm.css:273 |  | farm.js:196 farm.js:197 |
| `fm-badge` | farm.css:96 farm.css:98 farm.css:99 farm.css:100 |  | farm.js:122 farm.js:124 |
| `fm-bar` | farm.css:33 farm.css:34 farm.css:35 farm.css:36 farm.css:138 farm.css:141 …+2 |  | farm.js:108 farm.js:259 |
| `fm-body` | farm.css:128 farm.css:129 farm.css:130 farm.css:131 farm.css:133 farm.css:134 …+2 |  | farm.js:186 farm.js:196 farm.js:220 farm.js:231 farm.js:252 farm.js:254 …+1 |
| `fm-card` | farm.css:127 farm.css:279 |  | farm.js:186 farm.js:196 farm.js:220 farm.js:231 farm.js:252 farm.js:254 …+1 |
| `fm-cards` | farm.css:124 farm.css:125 farm.css:271 farm.css:277 |  | farm.js:204 farm.js:241 farm.js:268 |
| `fm-choose` | farm.css:250 |  | farm.js:525 |
| `fm-crop` | farm.css:87 |  | farm.js:127 |
| `fm-dish` | farm.css:212 farm.css:213 farm.css:214 farm.css:286 farm.css:287 |  | farm.js:254 farm.js:259 |
| `fm-drop` | farm.css:179 farm.css:180 farm.css:274 farm.css:275 |  | farm.js:196 farm.js:197 |
| `fm-field` | farm.css:57 farm.css:266 |  | farm.js:144 farm.js:151 farm.js:295 |
| `fm-fish` | farm.css:205 farm.css:206 farm.css:207 farm.css:283 farm.css:284 farm.css:300 |  | farm.js:231 farm.js:232 |
| `fm-float` | farm.css:102 |  | farm.js:447 |
| `fm-follow` | farm.css:240 farm.css:241 |  | farm.js:308 |
| `fm-gauge` | farm.css:137 farm.css:138 farm.css:139 farm.css:140 farm.css:141 |  | farm.js:107 |
| `fm-good` | farm.css:229 farm.css:230 farm.css:231 farm.css:232 farm.css:233 farm.css:234 |  | farm.js:280 |
| `fm-goods` | farm.css:228 farm.css:288 |  | farm.js:277 |
| `fm-guests` | farm.css:101 |  | farm.js:127 farm.js:130 |
| `fm-land` | farm.css:41 |  | farm.js:144 farm.js:442 |
| `fm-leaf` | farm.css:89 farm.css:90 farm.css:91 |  | farm-art.js:19 |
| `fm-list` | farm.css:242 farm.css:243 farm.css:244 farm.css:245 farm.css:247 farm.css:248 …+1 |  | farm.js:305 farm.js:525 |
| `fm-main` | farm.css:23 | index.html:252 |  |
| `fm-me` | farm.css:237 farm.css:238 farm.css:239 |  | farm.js:308 |
| `fm-need` | farm.css:219 farm.css:220 farm.css:221 farm.css:222 |  | farm.js:259 |
| `fm-note` | farm.css:107 farm.css:108 |  | farm.js:296 |
| `fm-patience` | farm.css:223 farm.css:224 farm.css:225 |  | farm.js:259 |
| `fm-picked` | farm.css:109 farm.css:110 farm.css:111 farm.css:112 |  | farm.js:160 |
| `fm-plot` | farm.css:59 farm.css:76 farm.css:77 farm.css:79 farm.css:80 farm.css:81 …+3 |  | farm.js:127 farm.js:139 |
| `fm-prog` | farm.css:135 farm.css:143 farm.css:145 farm.css:146 farm.css:147 farm.css:148 |  | farm.js:105 |
| `fm-rank` | farm.css:30 farm.css:31 farm.css:32 farm.css:33 farm.css:36 |  | farm.js:350 |
| `fm-ripe` | farm.css:92 farm.css:93 farm.css:94 farm.css:95 |  | farm.js:119 |
| `fm-row` | farm.css:142 farm.css:143 farm.css:144 |  | farm.js:236 |
| `fm-say` | farm.css:154 farm.css:276 |  | farm.js:196 farm.js:197 farm.js:231 farm.js:232 |
| `fm-scene` | farm.css:42 farm.css:265 |  | farm-art.js:24 |
| `fm-seat` | farm.css:150 farm.css:209 farm.css:210 farm.css:211 farm.css:215 farm.css:281 …+1 |  | farm.js:252 farm.js:254 farm.js:259 |
| `fm-seeds` | farm.css:113 farm.css:114 farm.css:115 farm.css:116 farm.css:117 farm.css:118 …+4 |  | farm.js:172 |
| `fm-sign` | farm.css:83 farm.css:85 |  | farm.js:139 |
| `fm-social` | farm.css:235 farm.css:236 |  | farm.js:308 |
| `fm-sow` | farm.css:83 farm.css:86 |  | farm.js:121 |
| `fm-sprouts` | farm.css:88 farm.css:90 |  | farm-art.js:19 |
| `fm-stage` | farm.css:37 | index.html:255 |  |
| `fm-status` |  | index.html:254 |  |
| `fm-tabs` | farm.css:25 farm.css:26 farm.css:27 farm.css:28 farm.css:263 farm.css:264 | index.html:253 |  |
| `fm-tasks` | farm.css:254 farm.css:255 farm.css:256 |  | farm.js:357 |
| `fm-time` | farm.css:96 |  | farm.js:123 |
| `fm-tip` | farm.css:38 | index.html:255 | farm.js:270 farm.js:283 farm.js:285 farm.js:300 farm.js:311 farm.js:412 |
| `fm-today` | farm.css:253 farm.css:257 | index.html:258 |  |
| `fm-tools` | farm.css:104 | index.html:256 |  |
| `fm-view` | farm.css:153 |  | farm-art.js:37 farm-art.js:56 |
| `fm-water` | farm.css:150 farm.css:182 farm.css:183 farm.css:184 farm.css:185 farm.css:281 |  | farm.js:220 farm.js:231 |
| `fm-who` | farm.css:246 |  | farm.js:290 |
| `fm-yard` | farm.css:150 farm.css:156 farm.css:176 farm.css:272 |  | farm.js:186 farm.js:196 |
| `form-error` | style.css:124 ui.css:125 ui.css:126 ui.css:474 | index.html:98 | app.js:1460 app.js:1585 app.js:1761 app.js:1872 profile-edit.js:88 profile-edit.js:106 |
| `friend-add-row` | friends.css:38 friends.css:58 friends.css:71 friends.css:72 |  | ui-friends.js:153 |
| `friend-avatar` | friends.css:117 |  | ui-friends.js:14 |
| `friend-copy` | friends.css:129 friends.css:130 friends.css:131 |  | ui-friends.js:55 |
| `friend-empty` | friends.css:73 friends.css:85 friends.css:87 |  | ui-friends.js:128 |
| `friend-list` | friends.css:102 |  | ui-friends.js:128 ui-friends.js:162 |
| `friend-row` | friends.css:109 friends.css:116 friends.css:253 |  | ui-friends.js:54 |
| `friend-row-actions` | friends.css:134 friends.css:254 friends.css:267 |  | ui-friends.js:56 |
| `friend-wait` | friends.css:135 friends.css:255 friends.css:263 |  | ui-friends.js:52 ui-friends.js:103 |
| `friends-add` | friends.css:22 friends.css:28 friends.css:31 friends.css:250 friends.css:256 |  | ui-friends.js:150 |
| `friends-columns` | friends.css:136 friends.css:141 friends.css:251 friends.css:252 |  | ui-friends.js:163 |
| `friends-inbox-card` | friends.css:22 friends.css:28 friends.css:244 friends.css:250 |  | ui-friends.js:156 |
| `friends-loading` | friends.css:73 friends.css:85 friends.css:87 |  | ui-friends.js:120 |
| `friends-me` | friends.css:22 friends.css:28 friends.css:31 friends.css:250 friends.css:256 |  | ui-friends.js:144 |
| `friends-page` | friends.css:15 friends.css:248 |  | ui-friends.js:94 ui-friends.js:118 ui-friends.js:131 |
| `friends-panel` | friends.css:22 |  | ui-friends.js:127 ui-friends.js:162 |
| `friends-rule-panel` | friends.css:205 friends.css:214 friends.css:215 friends.css:262 |  | ui-friends.js:105 |
| `friends-toolbar` | friends.css:132 friends.css:133 friends.css:158 friends.css:263 |  | ui-friends.js:102 |
| `friends-top` | friends.css:16 friends.css:243 friends.css:249 |  | ui-friends.js:143 |
| `fry-badge` | pond.css:173 |  | ui-pond.js:113 |
| `fry-copy` | pond.css:174 pond.css:175 pond.css:176 |  | ui-pond.js:114 |
| `fry-list` | pond.css:157 |  | ui-pond.js:51 |
| `fry-price` | pond.css:177 |  | ui-pond.js:115 |
| `fry-row` | pond.css:158 pond.css:170 pond.css:171 pond.css:172 |  | ui-pond.js:112 |
| `fs-bloom` | farm.css:165 farm.css:166 farm.css:167 |  | farm-art.js:37 |
| `fs-board` | farm.css:170 |  | farm-art.js:50 |
| `fs-bubble` | farm.css:202 farm.css:203 farm.css:204 |  | farm-art.js:65 |
| `fs-cloud` | farm.css:44 farm.css:45 |  | farm-art.js:24 farm-art.js:37 |
| `fs-corn` | farm.css:173 |  | farm-art.js:37 farm-art.js:49 |
| `fs-cross` | farm.css:159 farm.css:160 |  | farm-art.js:37 |
| `fs-deep` | farm.css:186 |  | farm-art.js:56 |
| `fs-dirt` | farm.css:163 farm.css:176 |  | farm-art.js:37 |
| `fs-door` | farm.css:53 |  | farm-art.js:24 farm-art.js:37 |
| `fs-enter` | style.css:719 | index.html:136 |  |
| `fs-exit` | style.css:719 | index.html:137 |  |
| `fs-far` | farm.css:46 |  | farm-art.js:24 farm-art.js:37 farm-art.js:56 |
| `fs-fence` | farm.css:56 |  | farm-art.js:24 farm-art.js:37 |
| `fs-glow` | farm.css:49 |  | farm-art.js:21 |
| `fs-grain` | farm.css:172 |  | farm-art.js:50 |
| `fs-head` | farm.css:201 |  | farm-art.js:56 |
| `fs-lawn` | farm.css:161 |  | farm-art.js:37 |
| `fs-line` | farm.css:194 farm.css:195 |  | farm-art.js:56 |
| `fs-lotus` | farm.css:198 farm.css:199 |  | farm-art.js:56 farm-art.js:65 |
| `fs-near` | farm.css:47 |  | farm-art.js:24 farm-art.js:37 farm-art.js:56 |
| `fs-pad` | farm.css:196 farm.css:197 |  | farm-art.js:54 |
| `fs-post` | farm.css:168 |  | farm-art.js:50 |
| `fs-ray` | farm.css:187 |  | farm-art.js:56 |
| `fs-reed` | farm.css:200 farm.css:201 |  | farm-art.js:56 |
| `fs-rim` | farm.css:170 |  | farm-art.js:37 |
| `fs-roof` | farm.css:52 |  | farm-art.js:24 farm-art.js:37 |
| `fs-sand` | farm.css:188 farm.css:189 |  | farm-art.js:56 |
| `fs-shade` | farm.css:162 |  | farm-art.js:37 |
| `fs-stone` | farm.css:190 farm.css:191 |  | farm-art.js:56 |
| `fs-sun` | farm.css:43 |  | farm-art.js:24 farm-art.js:37 |
| `fs-text` | farm.css:174 farm.css:175 |  | farm-art.js:50 |
| `fs-tree` | farm.css:48 |  | farm-art.js:21 |
| `fs-trough` | farm.css:168 |  | farm-art.js:37 |
| `fs-trunk` | farm.css:50 |  | farm-art.js:21 |
| `fs-tuft` | farm.css:164 |  | farm-art.js:34 |
| `fs-wall` | farm.css:51 farm.css:55 farm.css:157 farm.css:158 |  | farm-art.js:24 farm-art.js:37 |
| `fs-weed` | farm.css:192 farm.css:193 |  | farm-art.js:53 |
| `fs-window` | farm.css:54 |  | farm-art.js:24 farm-art.js:37 |
| `fullscreen-btn` | base.css:153 base.css:166 base.css:167 base.css:168 base.css:169 responsive.css:64 …+16 | index.html:49 index.html:134 |  |
| `game` | style.css:154 style.css:489 style.css:655 | index.html:111 |  |
| `game-locked` | style.css:632 style.css:637 |  | app.js:1387 app.js:1414 |
| `game-open` | draw.css:4 draw.css:131 draw.css:153 market.css:19 style.css:488 style.css:489 …+22 |  | app.js:1386 app.js:1413 |
| `ghost` | style.css:147 style.css:148 |  | farm.js:312 farm.js:314 |
| `glyph-token` | base.css:384 base.css:420 base.css:427 base.css:435 base.css:438 farm-compact.css:24 …+9 |  | art-assets.js:64 art-icons.js:50 |
| `gold` | base.css:483 |  |  |
| `gourmet-badge` | inn.css:233 inn.css:246 ui-refresh.css:389 ui-refresh.css:392 |  | ui-inn.js:28 |
| `green` | base.css:484 |  |  |
| `guest` | farm.css:214 farm.css:215 farm.css:216 farm.css:217 farm.css:218 farm.css:279 |  | app.js:1545 app.js:1568 farm.js:252 farm.js:254 farm.js:259 farm.js:269 …+2 |
| `guest-bubble` | inn.css:73 inn.css:85 responsive.css:157 responsive.css:158 ui-refresh.css:239 ui-refresh.css:338 …+1 |  | ui-inn.js:112 ui-inn.js:120 |
| `guest-dots` | inn.css:171 inn.css:172 inn.css:173 inn.css:174 |  | ui-inn.js:103 |
| `guest-drink-req` | inn.css:293 responsive.css:233 ui-refresh.css:253 |  | ui-inn.js:123 |
| `guest-empty` | inn.css:169 responsive.css:145 responsive.css:163 responsive.css:164 ui-refresh.css:323 ui-refresh.css:353 |  | ui-inn.js:102 |
| `guest-figure` | inn.css:126 responsive.css:51 responsive.css:160 ui-refresh.css:284 ui-refresh.css:350 |  | ui-inn.js:113 ui-inn.js:126 |
| `guest-foot` | inn.css:146 inn.css:166 responsive.css:162 responsive.css:165 responsive.css:213 responsive.css:214 …+3 |  | ui-inn.js:114 ui-inn.js:127 |
| `guest-img` | inn.css:136 responsive.css:161 ui-refresh.css:292 ui-refresh.css:351 |  | ui-inn.js:108 |
| `guest-name` | inn.css:97 inn.css:98 inn.css:99 ui-refresh.css:250 ui-refresh.css:251 ui-refresh.css:387 …+4 |  | ui-inn.js:112 ui-inn.js:121 |
| `guest-order` | inn.css:110 responsive.css:159 responsive.css:204 ui-refresh.css:252 |  | ui-inn.js:112 ui-inn.js:122 |
| `guest-placeholder` | inn.css:170 |  | ui-inn.js:103 |
| `guest-reward` | inn.css:167 |  | ui-inn.js:112 |
| `guest-slot` | inn.css:64 inn.css:247 responsive.css:145 responsive.css:164 ui-refresh.css:229 ui-refresh.css:323 …+1 |  | ui-inn.js:102 ui-inn.js:111 ui-inn.js:119 |
| `guests` | farm.css:125 farm.css:277 |  | farm.js:268 |
| `guide-actions` | overlays.css:133 responsive.css:179 |  | ui-modals.js:169 |
| `guide-card` | overlays.css:94 overlays.css:117 overlays.css:118 |  | ui-modals.js:152 |
| `guide-card-title` | overlays.css:114 overlays.css:115 overlays.css:116 |  | ui-modals.js:154 |
| `guide-carousel` | style.css:296 style.css:303 ui.css:254 ui.css:266 | index.html:153 | app.js:199 |
| `guide-carousel-footer` | ui.css:296 ui.css:370 | index.html:157 |  |
| `guide-carousel-track` | style.css:297 style.css:303 ui.css:267 | index.html:155 |  |
| `guide-carousel-viewport` | style.css:289 style.css:296 ui.css:267 | index.html:154 | app.js:200 |
| `guide-counter` | ui.css:300 | index.html:159 |  |
| `guide-dot` | ui.css:298 ui.css:299 |  | app.js:1279 app.js:1303 |
| `guide-dots` | ui.css:297 | index.html:158 |  |
| `guide-grid` | overlays.css:93 responsive.css:170 |  | ui-modals.js:167 |
| `guide-icon` | overlays.css:102 overlays.css:113 |  | ui-modals.js:153 |
| `guide-intro` | overlays.css:77 |  | ui-modals.js:165 |
| `guide-more-head` | style.css:371 style.css:372 style.css:373 |  | app.js:1245 app.js:1259 |
| `guide-more-item` | style.css:370 style.css:374 |  | app.js:1245 app.js:1259 |
| `guide-more-list` | style.css:369 |  | app.js:1240 |
| `guide-note` | overlays.css:119 overlays.css:129 overlays.css:130 overlays.css:131 overlays.css:132 |  | ui-modals.js:168 |
| `guide-slide` | ui.css:269 ui.css:283 ui.css:284 ui.css:285 ui.css:286 ui.css:289 …+6 |  | app.js:1290 |
| `guide-slide-badge` | ui.css:288 |  | app.js:1290 |
| `guide-slide-btn` | ui.css:291 ui.css:366 |  | app.js:1290 |
| `guide-slide-copy` | ui.css:287 ui.css:363 |  | app.js:1290 |
| `guide-slide-glyph` | style.css:1009 style.css:1021 |  |  |
| `guide-slide-print` | ui.css:293 ui.css:294 ui.css:295 ui.css:367 ui.css:368 ui.css:369 |  | app.js:1290 |
| `has-art` | base.css:435 base.css:465 |  | art-assets.js:64 art-assets.js:92 |
| `hb` | reveal.css:132 reveal.css:143 |  | reveal.js:300 reveal.js:381 |
| `hb-face` | reveal.css:133 reveal.css:145 reveal.css:146 reveal.css:150 |  | reveal.js:300 reveal.js:307 |
| `hb-halo` | reveal.css:138 reveal.css:139 reveal.css:140 reveal.css:141 |  | reveal.js:300 |
| `hb-name` | reveal.css:148 reveal.css:151 |  | reveal.js:300 reveal.js:305 |
| `hb-new` | reveal.css:147 |  | reveal.js:300 reveal.js:303 |
| `hb-pack` | reveal.css:133 reveal.css:135 reveal.css:136 reveal.css:137 reveal.css:143 reveal.css:152 …+1 |  | reveal.js:300 |
| `hb-style` | reveal.css:149 |  | reveal.js:303 |
| `head-main` | base.css:284 |  | ui-shared.js:44 |
| `head-stats` | base.css:304 responsive.css:76 |  | ui-shared.js:49 |
| `hero-grid` | overview.css:3 responsive.css:8 responsive.css:45 ui-refresh.css:400 |  | ui-overview.js:243 |
| `hero-left` | overview.css:9 overview.css:10 |  | ui-overview.js:243 |
| `hero-map` | overview.css:33 |  | art-hero.js:7 |
| `hidden` | farm.css:18 style.css:81 | index.html:80 index.html:97 index.html:105 index.html:111 index.html:129 index.html:212 …+14 | app.js:403 app.js:498 app.js:698 app.js:699 app.js:717 app.js:718 …+37 |
| `hidden-crimson` | style.css:1065 |  |  |
| `hidden-prism` | style.css:1066 |  |  |
| `hidden-style` | style.css:1065 style.css:1066 |  | app.js:895 |
| `hold` | reveal.css:158 |  | reveal.js:337 reveal.js:398 |
| `home-card` | ui.css:339 ui.css:340 ui.css:341 |  | home.js:73 |
| `home-codex` | ui.css:36 ui.css:315 ui.css:316 ui.css:317 | index.html:168 |  |
| `home-empty` | ui.css:342 ui.css:343 |  | home.js:74 |
| `home-index` | ui.css:36 ui.css:325 ui.css:326 ui.css:327 ui.css:328 |  | home.js:83 |
| `home-market` | ui.css:256 ui.css:321 ui.css:322 | index.html:175 |  |
| `home-market-body` | ui.css:319 ui.css:320 | index.html:180 |  |
| `home-mine` | ui.css:335 |  | home.js:83 |
| `home-movers` | ui.css:332 ui.css:333 ui.css:334 |  | home.js:83 |
| `home-recent` | ui.css:257 | index.html:183 |  |
| `home-recent-list` | ui.css:337 ui.css:338 | index.html:188 |  |
| `home-spark` | ui.css:329 ui.css:330 ui.css:331 |  | home.js:27 |
| `home-today` | ui.css:255 ui.css:302 | index.html:163 |  |
| `home-view` | ui.css:245 ui.css:253 ui.css:260 ui.css:261 ui.css:262 ui.css:263 …+3 | index.html:152 |  |
| `home-welfare` | ui.css:312 ui.css:313 ui.css:314 | index.html:172 |  |
| `hot` | draw.css:89 draw.css:90 draw.css:94 | index.html:235 |  |
| `hungry` | farm.css:178 |  | farm.js:191 farm.js:197 engine-pond.js:124 engine-ranch.js:31 engine-ranch.js:51 engine-ranch.js:131 …+3 |
| `icon` | draw.css:80 farm.css:100 farm.css:111 base.css:68 base.css:123 base.css:168 …+49 | index.html:81 index.html:95 index.html:96 index.html:97 index.html:144 index.html:145 …+17 | farm-art.js:14 farm.js:122 farm.js:160 art-icons.js:44 market.js:748 |
| `icon-btn` | draw.css:99 draw.css:107 market.css:396 style.css:431 style.css:440 | index.html:245 index.html:319 index.html:464 index.html:474 |  |
| `icon-sm` | base.css:69 |  |  |
| `icon-sprite` | ui.css:45 | index.html:53 |  |
| `immersive` | base.css:170 style.css:758 style.css:762 |  | app.js:1980 app.js:1981 app.js:1992 app.js:1993 app.js:1999 app.js:2004 …+8 |
| `in-app` | ui.css:159 |  | app.js:2350 |
| `inbox-amount` | friends.css:230 |  | ui-friends.js:177 |
| `inbox-copy` | friends.css:226 friends.css:227 friends.css:228 friends.css:229 |  | ui-friends.js:176 |
| `inbox-dot` | friends.css:154 friends.css:156 friends.css:157 |  |  |
| `inbox-list` | friends.css:102 friends.css:217 |  | ui-friends.js:189 |
| `inbox-mini` | friends.css:143 friends.css:152 friends.css:153 friends.css:154 friends.css:155 |  |  |
| `inbox-mini-list` | friends.css:102 friends.css:142 |  |  |
| `inbox-row` | friends.css:218 friends.css:225 |  | ui-friends.js:174 |
| `inn-layout` | inn.css:1 responsive.css:42 responsive.css:112 |  | ui-inn.js:236 |
| `inn-rating` | inn.css:176 |  | ui-inn.js:225 |
| `inn-scene-svg` | inn.css:34 responsive.css:141 ui-refresh.css:313 |  | art-inn.js:7 |
| `inn-side` | inn.css:7 responsive.css:43 responsive.css:113 |  | ui-inn.js:248 ui-ranch.js:266 |
| `inn-slots` | inn.css:55 responsive.css:50 responsive.css:144 ui-refresh.css:221 ui-refresh.css:315 |  | ui-inn.js:245 |
| `inn-stage` | inn.css:24 inn.css:35 responsive.css:140 responsive.css:141 ui-refresh.css:215 ui-refresh.css:221 …+18 |  | ui-inn.js:242 |
| `inn-stage-head` | inn.css:42 inn.css:52 inn.css:53 responsive.css:142 responsive.css:143 ui-refresh.css:314 |  | ui-inn.js:244 |
| `inn-stage-panel` | inn.css:8 responsive.css:133 |  | ui-inn.js:237 |
| `inventory-list` | style.css:377 ui.css:405 | index.html:402 |  |
| `is-active` | base.css:241 base.css:247 overlays.css:32 responsive.css:34 |  | app.js:188 ui-modals.js:101 |
| `is-bad` | inn.css:124 |  |  |
| `is-detail` | market.css:407 market.css:444 market.css:445 market.css:446 |  | market.js:478 market.js:616 market.js:623 market.js:909 |
| `is-disabled` | ranch.css:202 ranch.css:203 |  | ui-ranch.js:101 |
| `is-done` | overview.css:170 overview.css:171 |  | ui-overview.js:104 |
| `is-drink` | inn.css:292 inn.css:297 ui-refresh.css:161 |  | ui-inn.js:60 ui-inn.js:93 |
| `is-eating` | inn.css:164 |  | ui-inn.js:114 |
| `is-gold` | base.css:318 |  | ui-shared.js:38 |
| `is-gourmet` | inn.css:247 |  | ui-inn.js:119 |
| `is-hungry` | ranch.css:248 |  | ui-ranch.js:211 |
| `is-locked` | farm.css:190 farm.css:191 inn.css:264 inn.css:266 pond.css:172 |  | ui-farm.js:86 ui-inn.js:60 ui-pond.js:112 |
| `is-max` | market.css:211 market.css:219 market.css:222 market.css:223 market.css:468 |  | market.js:628 market.js:792 market.js:891 |
| `is-neg` | inn.css:283 |  | ui-inn.js:230 |
| `is-ok` | inn.css:123 |  |  |
| `is-out` | base.css:575 |  | app.js:52 |
| `is-placeholder-art` | base.css:438 base.css:456 base.css:461 |  | art-assets.js:64 art-assets.js:92 |
| `is-ready` | ranch.css:247 |  | ui-ranch.js:211 ui-ranch.js:236 |
| `is-selected` | base.css:381 farm.css:188 farm.css:189 pond.css:171 ranch.css:280 |  | ui-farm.js:86 ui-pond.js:112 ui-ranch.js:254 ui-ranch.js:261 |
| `is-unread` | friends.css:157 |  | ui-friends.js:174 |
| `is-warn` | friends.css:204 inn.css:279 inn.css:280 |  | ui-friends.js:80 ui-inn.js:141 |
| `is-weather` | overview.css:18 |  | ui-overview.js:166 |
| `issue` | farm.css:81 farm.css:91 farm.css:99 |  | app.js:963 app.js:1171 card-viewer.js:60 farm.js:51 farm.js:118 farm.js:122 …+16 |
| `kind-activity` | style.css:340 |  |  |
| `kind-announce` | style.css:338 |  |  |
| `kind-update` | style.css:339 |  |  |
| `lack` | draw.css:93 draw.css:94 farm.css:222 |  | app.js:875 farm.js:261 |
| `land` | ranch.css:245 |  | farm.js:150 farm.js:294 ui-ranch.js:195 ui-ranch.js:211 |
| `legendary` | style.css:398 style.css:626 |  | app.js:593 foley.js:8 foley.js:159 pass-traits.js:3 |
| `link-btn` | farm.css:131 farm.css:134 market.css:417 style.css:304 style.css:312 ui.css:131 …+3 | index.html:104 index.html:105 index.html:178 index.html:186 index.html:196 index.html:206 …+1 | farm.js:195 farm.js:196 farm.js:230 farm.js:259 |
| `live` | draw.css:64 |  | draw-stage.js:15 draw-stage.js:39 |
| `live-tag` | inn.css:10 inn.css:22 |  | ui-inn.js:240 ui-ranch.js:301 |
| `locked` | style.css:964 style.css:965 style.css:968 |  | app.js:1158 farm.js:174 farm.js:525 farm.js:528 |
| `loop-band` | overview.css:290 overview.css:322 |  | ui-overview.js:245 |
| `loop-band-title` | overview.css:303 overview.css:304 overview.css:305 |  | ui-overview.js:246 |
| `loop-flow` | overview.css:306 |  | ui-overview.js:247 |
| `loop-link` | overview.css:320 overview.css:321 |  | ui-overview.js:239 |
| `loop-node` | overlays.css:89 overlays.css:90 responsive.css:178 |  | ui-modals.js:147 |
| `loop-step` | overview.css:307 overview.css:317 overview.css:318 overview.css:319 |  | ui-overview.js:238 |
| `loop-strip` | overlays.css:78 overlays.css:91 overlays.css:92 responsive.css:177 |  | ui-modals.js:166 |
| `low` | farm.css:140 farm.css:141 |  | app.js:1854 card-viewer.js:70 farm.js:107 pass-traits.js:29 |
| `lv-actions` | ranch.css:257 ranch.css:258 ranch.css:277 |  | ui-ranch.js:197 ui-ranch.js:215 ui-ranch.js:225 ui-ranch.js:240 |
| `lv-art` | ranch.css:250 |  | ui-ranch.js:212 ui-ranch.js:237 |
| `lv-badge` | ranch.css:247 ranch.css:248 |  | ui-ranch.js:211 ui-ranch.js:236 |
| `lv-buy-group` | ranch.css:267 |  | ui-ranch.js:278 ui-ranch.js:279 |
| `lv-card` | ranch.css:240 ranch.css:241 ranch.css:242 ranch.css:276 ranch.css:277 responsive.css:224 |  | ui-ranch.js:194 ui-ranch.js:210 ui-ranch.js:222 ui-ranch.js:235 |
| `lv-empty` | ranch.css:242 ranch.css:276 |  | ui-ranch.js:194 ui-ranch.js:222 |
| `lv-empty-copy` | ranch.css:259 ranch.css:260 |  | ui-ranch.js:196 ui-ranch.js:224 |
| `lv-expand-row` | ranch.css:269 ranch.css:270 |  | ui-ranch.js:280 |
| `lv-grid` | ranch.css:239 ranch.css:271 ranch.css:275 ranch.css:276 responsive.css:223 responsive.css:235 |  | ui-ranch.js:302 |
| `lv-group-title` | ranch.css:268 |  | ui-ranch.js:278 ui-ranch.js:279 |
| `lv-hero` | ranch.css:249 |  | ui-ranch.js:212 ui-ranch.js:237 |
| `lv-kind` | ranch.css:244 ranch.css:245 ranch.css:246 |  | ui-ranch.js:195 ui-ranch.js:211 ui-ranch.js:223 ui-ranch.js:236 |
| `lv-layout` | ranch.css:238 ranch.css:272 |  | ui-ranch.js:299 |
| `lv-meter` | ranch.css:253 ranch.css:254 ranch.css:255 responsive.css:226 |  | ui-ranch.js:213 ui-ranch.js:238 |
| `lv-mt` | ranch.css:265 |  | ui-ranch.js:274 |
| `lv-opt` | ranch.css:278 ranch.css:279 ranch.css:280 ranch.css:281 |  | ui-ranch.js:254 ui-ranch.js:261 |
| `lv-opt-ico` | ranch.css:282 |  | ui-ranch.js:255 ui-ranch.js:262 |
| `lv-opt-price` | ranch.css:286 |  | ui-ranch.js:255 ui-ranch.js:262 |
| `lv-opt-txt` | ranch.css:283 ranch.css:284 ranch.css:285 |  | ui-ranch.js:255 ui-ranch.js:262 |
| `lv-simplify-note` | ranch.css:266 |  | ui-ranch.js:275 |
| `lv-stat` | ranch.css:262 ranch.css:263 ranch.css:264 |  | ui-ranch.js:269 ui-ranch.js:270 ui-ranch.js:271 |
| `lv-stats` | ranch.css:261 |  | ui-ranch.js:268 |
| `lv-sub` | ranch.css:256 responsive.css:226 |  | ui-ranch.js:214 ui-ranch.js:239 |
| `lv-title` | ranch.css:251 ranch.css:252 responsive.css:225 |  | ui-ranch.js:212 ui-ranch.js:237 |
| `lv-top` | ranch.css:243 |  | ui-ranch.js:195 ui-ranch.js:211 ui-ranch.js:223 ui-ranch.js:236 |
| `main` | card-viewer.css:76 |  | market.js:21 market.js:125 market.js:437 market.js:767 pass-glow.js:5 pass-glow.js:6 …+10 |
| `map-caption` | overview.css:118 responsive.css:95 |  | ui-overview.js:208 |
| `map-card` | overview.css:10 overview.css:25 responsive.css:82 |  | ui-overview.js:199 |
| `map-head` | overview.css:48 overview.css:63 overview.css:69 responsive.css:83 responsive.css:84 responsive.css:85 …+1 |  | ui-overview.js:202 |
| `map-kicker` | inn.css:52 overview.css:55 |  | ui-inn.js:244 ui-overview.js:202 |
| `map-pin` | overview.css:77 overview.css:93 responsive.css:86 |  | ui-overview.js:139 |
| `map-shade` | overview.css:40 |  | ui-overview.js:201 |
| `market-view` | market.css:4 market.css:19 market.css:26 market.css:27 market.css:358 market.css:376 …+10 | index.html:261 |  |
| `me` | market.css:348 |  | app.js:263 app.js:1221 app.js:1332 app.js:1345 app.js:1407 app.js:1450 …+3 |
| `me-card` | ui.css:375 ui.css:376 ui.css:379 ui.css:381 ui.css:382 | index.html:426 |  |
| `me-delete` | ui.css:400 ui.css:401 | index.html:454 |  |
| `me-exit` | ui.css:396 | index.html:452 |  |
| `me-face` | ui.css:455 ui.css:456 ui.css:457 ui.css:458 ui.css:459 | index.html:427 |  |
| `me-id` |  | index.html:429 |  |
| `me-list` | ui.css:387 | index.html:437 index.html:444 |  |
| `me-logout` | ui.css:397 ui.css:398 ui.css:399 | index.html:453 |  |
| `me-row` | ui.css:388 ui.css:389 ui.css:390 ui.css:391 ui.css:392 ui.css:393 …+2 | index.html:438 index.html:439 index.html:440 index.html:441 index.html:442 index.html:445 …+1 |  |
| `me-stats` | ui.css:36 ui.css:384 ui.css:385 ui.css:386 | index.html:435 |  |
| `me-value` | ui.css:393 | index.html:438 index.html:439 index.html:441 index.html:450 | update.js:47 |
| `me-view` | ui.css:374 | index.html:425 |  |
| `menu-copy` | inn.css:216 inn.css:217 inn.css:218 inn.css:219 inn.css:301 inn.css:305 …+9 |  | ui-inn.js:62 |
| `menu-glyph` | inn.css:215 ui-refresh.css:162 ui-refresh.css:163 |  | ui-inn.js:61 |
| `menu-grid` | inn.css:199 inn.css:276 responsive.css:166 responsive.css:205 ui-refresh.css:10 ui-refresh.css:15 …+5 |  | ui-inn.js:67 |
| `menu-item` | inn.css:205 inn.css:264 inn.css:266 inn.css:292 responsive.css:167 responsive.css:206 …+2 |  | ui-inn.js:60 |
| `menu-list-wrap` | ui-refresh.css:84 ui-refresh.css:130 ui-refresh.css:373 |  | ui-inn.js:67 |
| `menu-note` | inn.css:220 inn.css:275 responsive.css:209 ui-refresh.css:204 ui-refresh.css:397 ui-refresh.css:408 |  | ui-inn.js:68 |
| `menu-panel` | inn.css:275 ui-refresh.css:123 ui-refresh.css:129 ui-refresh.css:140 ui-refresh.css:150 ui-refresh.css:161 …+15 |  | ui-inn.js:65 |
| `menu-state` | inn.css:265 inn.css:266 responsive.css:208 ui-refresh.css:195 |  | ui-inn.js:62 |
| `merchant-panel` | overlays.css:136 overlays.css:137 |  | ui-modals.js:61 |
| `meter` | base.css:583 base.css:589 farm.css:90 farm.css:123 pond.css:119 ranch.css:146 …+2 |  | ui-farm.js:67 ui-pond.js:102 ui-pond.js:103 ui-ranch.js:66 ui-ranch.js:72 ui-ranch.js:213 …+1 |
| `mix` | draw.css:37 |  | app.js:787 pass-glow.js:6 pass-glow.js:80 pass-glow.js:100 pass-model.js:79 unbox.js:102 …+1 |
| `mk-account` | market.css:284 market.css:285 market.css:286 market.css:433 market.css:434 | index.html:383 |  |
| `mk-back` | market.css:121 market.css:123 market.css:219 market.css:448 | index.html:285 |  |
| `mk-bg-down` | market.css:276 |  |  |
| `mk-bg-up` | market.css:275 | index.html:342 index.html:367 |  |
| `mk-board` | market.css:53 market.css:407 | index.html:263 |  |
| `mk-board-bar` | market.css:77 market.css:420 | index.html:265 |  |
| `mk-box` | market.css:234 | index.html:330 index.html:340 |  |
| `mk-breadth` | market.css:72 market.css:73 market.css:74 market.css:75 |  | market.js:166 |
| `mk-brief` | market.css:54 market.css:70 market.css:418 market.css:419 | index.html:264 |  |
| `mk-brief-change` | market.css:71 |  | market.js:166 |
| `mk-brief-foot` | market.css:76 |  | market.js:166 |
| `mk-cells` | market.css:309 market.css:310 market.css:311 market.css:435 market.css:436 market.css:437 …+1 |  | market.js:384 |
| `mk-chart` | market.css:179 market.css:180 market.css:223 market.css:465 | index.html:301 |  |
| `mk-chips` | market.css:37 market.css:38 market.css:49 market.css:50 market.css:287 market.css:421 | index.html:266 index.html:384 |  |
| `mk-code` | market.css:120 | index.html:287 |  |
| `mk-cols` | market.css:78 market.css:79 market.css:80 market.css:81 market.css:82 market.css:83 …+5 | index.html:273 |  |
| `mk-crowd` | market.css:204 market.css:205 market.css:206 | index.html:305 |  |
| `mk-crowd-bar` | market.css:207 market.css:208 market.css:209 market.css:473 | index.html:305 |  |
| `mk-danger` | market.css:31 |  | market.js:403 market.js:426 market.js:428 |
| `mk-down` | market.css:29 ui.css:322 |  | market-chart.js:132 |
| `mk-empty` | market.css:33 |  | market.js:191 market.js:318 market.js:418 market.js:425 market.js:438 market.js:457 …+1 |
| `mk-estimate` | market.css:266 market.css:267 market.css:268 market.css:269 market.css:270 market.css:271 …+1 | index.html:341 index.html:366 |  |
| `mk-feed` | market.css:298 market.css:316 market.css:330 market.css:331 market.css:332 |  | market.js:439 |
| `mk-feed-tag` | market.css:332 market.css:334 |  | market.js:439 |
| `mk-flash` | market.css:352 market.css:353 market.css:472 | index.html:388 |  |
| `mk-flat` | market.css:30 |  | market.js:428 |
| `mk-form` | market.css:234 market.css:240 market.css:398 | index.html:325 index.html:344 |  |
| `mk-frames` | market.css:154 market.css:156 market.css:168 market.css:170 market.css:171 market.css:458 …+1 | index.html:296 |  |
| `mk-hot` | market.css:32 market.css:152 |  | market.js:166 market.js:171 market.js:260 |
| `mk-indicators` | market.css:154 market.css:156 market.css:168 market.css:172 market.css:173 market.css:174 …+7 | index.html:297 |  |
| `mk-input` | market.css:237 market.css:238 market.css:239 market.css:251 market.css:252 | index.html:332 index.html:350 |  |
| `mk-kind-earnings` | market.css:335 |  |  |
| `mk-kind-liq` | market.css:335 |  |  |
| `mk-kind-macro` | market.css:338 |  |  |
| `mk-kind-review` | market.css:338 |  |  |
| `mk-kind-rumor` | market.css:335 |  |  |
| `mk-kind-split` | market.css:338 |  |  |
| `mk-label` | market.css:236 | index.html:331 index.html:349 index.html:357 | market.js:315 |
| `mk-last` | market.css:130 market.css:452 | index.html:291 |  |
| `mk-legend` | market.css:181 market.css:182 | index.html:300 |  |
| `mk-link` | market.css:301 market.css:302 |  | market.js:383 |
| `mk-list` | market.css:288 market.css:432 | index.html:385 |  |
| `mk-main` | market.css:117 market.css:211 market.css:219 market.css:222 market.css:223 market.css:407 …+2 | index.html:283 | market.js:66 |
| `mk-max` | market.css:176 market.css:177 market.css:464 |  | market.js:748 |
| `mk-mine` | market.css:210 market.css:219 market.css:466 market.css:467 | index.html:306 |  |
| `mk-modes` | market.css:231 market.css:232 market.css:233 | index.html:321 |  |
| `mk-more` | market.css:262 market.css:263 | index.html:359 |  |
| `mk-note` | market.css:34 |  | market.js:426 market.js:437 market.js:460 |
| `mk-only-phone` | market.css:226 market.css:406 | index.html:375 |  |
| `mk-pair` | market.css:264 market.css:265 | index.html:361 |  |
| `mk-panel` | market.css:279 market.css:287 market.css:407 | index.html:372 |  |
| `mk-panel-body` | market.css:407 | index.html:382 |  |
| `mk-price` | market.css:131 market.css:453 | index.html:291 | market.js:236 |
| `mk-quote` | market.css:129 market.css:451 | index.html:290 |  |
| `mk-rank` | market.css:342 market.css:343 market.css:344 market.css:345 market.css:346 market.css:347 …+1 |  | market.js:458 |
| `mk-ranks` | market.css:341 market.css:441 |  | market.js:460 |
| `mk-readout` | market.css:203 | index.html:303 |  |
| `mk-row` | market.css:289 market.css:298 |  | market.js:390 market.js:401 market.js:413 market.js:426 market.js:447 |
| `mk-row-actions` | market.css:312 market.css:439 market.css:440 |  | market.js:390 market.js:401 |
| `mk-row-detail` | market.css:315 |  | market.js:426 market.js:447 |
| `mk-row-main` | market.css:300 |  | market.js:390 market.js:401 market.js:413 market.js:426 market.js:447 |
| `mk-row-net` | market.css:306 market.css:307 market.css:308 market.css:314 |  | market.js:385 market.js:401 market.js:402 market.js:413 market.js:426 market.js:447 |
| `mk-row-slim` | market.css:313 market.css:314 |  | market.js:426 market.js:447 |
| `mk-rules` | market.css:351 |  | market.js:731 |
| `mk-seg` | market.css:253 market.css:254 market.css:255 market.css:256 market.css:257 market.css:397 | index.html:326 index.html:333 index.html:345 index.html:351 index.html:358 | market.js:315 |
| `mk-sheet-backdrop` | market.css:226 market.css:375 market.css:376 | index.html:313 |  |
| `mk-sheet-head` | market.css:226 market.css:395 market.css:396 | index.html:317 |  |
| `mk-side` | market.css:303 |  | market.js:381 market.js:382 |
| `mk-side-long` | market.css:304 |  |  |
| `mk-side-short` | market.css:305 |  |  |
| `mk-sides` | market.css:258 market.css:259 market.css:260 market.css:261 | index.html:326 index.html:345 |  |
| `mk-spark` | market.css:110 market.css:111 market.css:112 |  | market.js:185 |
| `mk-stage` | market.css:178 market.css:222 | index.html:299 |  |
| `mk-star` | market.css:121 market.css:124 market.css:125 market.css:126 market.css:127 market.css:128 | index.html:288 |  |
| `mk-stats` | market.css:132 market.css:133 market.css:134 market.css:454 market.css:455 market.css:456 | index.html:292 |  |
| `mk-submit` | market.css:272 market.css:273 market.css:274 | index.html:342 index.html:367 | market.js:312 market.js:362 |
| `mk-symbol` | market.css:88 market.css:103 market.css:104 market.css:105 market.css:106 market.css:107 …+6 |  | market.js:185 market.js:192 |
| `mk-symbol-change` | market.css:114 market.css:428 market.css:429 market.css:430 market.css:431 |  | market.js:185 |
| `mk-symbol-name` | market.css:108 market.css:109 |  | market.js:185 |
| `mk-symbol-price` | market.css:113 |  | market.js:185 |
| `mk-symbols` | market.css:87 | index.html:279 |  |
| `mk-tabs` | market.css:280 market.css:281 market.css:282 market.css:283 market.css:415 market.css:416 …+1 | index.html:373 |  |
| `mk-ticker` | market.css:135 market.css:149 market.css:150 market.css:151 market.css:152 market.css:219 | index.html:294 |  |
| `mk-ticket` | market.css:230 market.css:377 market.css:394 market.css:405 market.css:473 | index.html:316 |  |
| `mk-tip` | market.css:183 market.css:196 market.css:197 market.css:198 market.css:199 market.css:200 …+2 | index.html:302 |  |
| `mk-title` | market.css:118 market.css:119 market.css:449 market.css:450 | index.html:284 |  |
| `mk-tools` | market.css:153 market.css:457 | index.html:295 |  |
| `mk-trade-bar` | market.css:226 market.css:363 market.css:374 market.css:407 market.css:446 market.css:447 | index.html:309 |  |
| `mk-up` | market.css:28 ui.css:321 |  | market-chart.js:132 |
| `mk-wait` | market.css:308 |  | market.js:402 market.js:413 |
| `mk-zoom` | market.css:175 market.css:462 |  | market.js:749 |
| `modal` | style.css:501 style.css:794 ui.css:449 | index.html:460 |  |
| `modal-actions` | style.css:524 style.css:804 style.css:989 |  | app.js:1191 app.js:1240 app.js:1460 app.js:1585 app.js:1761 app.js:1854 …+5 |
| `modal-card` | style.css:489 style.css:511 style.css:795 ui.css:441 | index.html:461 |  |
| `modal-head` | style.css:522 style.css:523 style.css:801 style.css:802 ui.css:33 | index.html:462 |  |
| `modal-note` | style.css:525 style.css:803 ui.css:444 ui.css:473 |  | app.js:1191 app.js:1460 app.js:1585 app.js:1761 app.js:1854 app.js:1872 …+7 |
| `murky` | farm.css:184 farm.css:185 |  | farm.js:231 farm.js:232 |
| `muted` | base.css:348 base.css:481 style.css:287 | index.html:180 index.html:243 index.html:399 index.html:414 | app.js:1202 home.js:103 home.js:113 market-chart.js:132 |
| `my-farm-id` | friends.css:38 friends.css:45 friends.css:268 |  | ui-friends.js:147 |
| `n` | process.css:68 |  | card-viewer.js:105 ui-process.js:28 pass-model.js:79 |
| `need-chip` | inn.css:112 inn.css:123 inn.css:124 |  |  |
| `need-list` | inn.css:111 |  |  |
| `new` | farm.css:248 |  | farm.js:315 |
| `note-list` | farm.css:205 farm.css:213 farm.css:220 farm.css:221 |  | ui-farm.js:157 |
| `notice-date` | style.css:342 style.css:373 ui.css:352 |  | app.js:1245 app.js:1306 |
| `notice-list` | style.css:313 | index.html:198 |  |
| `notice-panel` | ui.css:258 | index.html:191 |  |
| `notice-row` | style.css:314 style.css:328 style.css:329 style.css:489 ui.css:350 |  | app.js:1306 |
| `notice-tag` | style.css:330 style.css:338 style.css:339 style.css:340 |  | app.js:1245 app.js:1306 |
| `notice-title` | style.css:341 ui.css:351 |  | app.js:1306 |
| `num` | base.css:486 |  |  |
| `odds-note` | style.css:548 ui.css:446 |  | app.js:1854 |
| `odds-table` | style.css:544 style.css:545 style.css:546 style.css:547 |  | app.js:1854 |
| `on` | market.css:353 market.css:472 reveal.css:60 reveal.css:71 |  | foley.js:8 foley.js:122 foley.js:225 market.js:526 market.js:528 reveal.js:179 …+2 |
| `one` | reveal.css:127 |  | reveal.js:300 |
| `open` | style.css:223 |  | app.js:700 app.js:1171 market.js:20 market.js:125 market.js:237 market.js:267 …+1 |
| `opened` | reveal.css:139 reveal.css:140 reveal.css:141 reveal.css:143 reveal.css:150 reveal.css:151 …+2 |  | reveal.js:344 reveal.js:345 |
| `ostars-1` | showcase.css:59 style.css:1024 style.css:1031 style.css:1073 |  |  |
| `ostars-2` | showcase.css:59 style.css:1025 style.css:1032 style.css:1073 |  |  |
| `ostars-3` | showcase.css:59 style.css:1026 style.css:1033 style.css:1073 |  |  |
| `ostars-4` | showcase.css:60 style.css:1027 style.css:1034 style.css:1073 |  |  |
| `ostars-5` | showcase.css:60 style.css:1028 style.css:1035 style.css:1073 |  |  |
| `ostars-6` | showcase.css:60 style.css:1029 style.css:1036 style.css:1073 |  |  |
| `ostars-hidden` | style.css:1030 style.css:1037 |  | pass-traits.js:172 |
| `out` | process.css:35 |  | app.js:1362 ui-process.js:48 |
| `p` | process.css:66 |  | app.js:896 app.js:986 app.js:999 app.js:1045 app.js:1191 app.js:1245 …+110 |
| `page-sub` | base.css:303 responsive.css:74 |  | ui-shared.js:47 |
| `page-title` | base.css:287 responsive.css:73 |  | ui-shared.js:46 |
| `panel` | draw.css:97 draw.css:139 farm.css:253 base.css:321 base.css:329 friends.css:141 …+18 | index.html:163 index.html:175 index.html:183 index.html:191 index.html:201 index.html:239 …+10 | ui-farm.js:109 ui-farm.js:135 ui-farm.js:148 ui-farm.js:155 ui-friends.js:120 ui-friends.js:127 …+26 |
| `panel-actions` | base.css:346 responsive.css:109 responsive.css:110 |  | ui-farm.js:138 ui-inn.js:240 ui-pond.js:148 ui-process.js:127 ui-ranch.js:147 ui-ranch.js:301 |
| `panel-foot` | base.css:347 base.css:348 |  |  |
| `panel-head` | draw.css:98 draw.css:140 base.css:340 base.css:341 farm-compact.css:9 farm-compact.css:29 …+13 | index.html:176 index.html:184 index.html:192 index.html:202 index.html:240 index.html:396 …+1 | ui-farm.js:110 ui-farm.js:136 ui-farm.js:149 ui-farm.js:156 ui-friends.js:127 ui-friends.js:157 …+16 |
| `panel-kicker` | base.css:342 overview.css:15 overview.css:304 responsive.css:211 |  | ui-farm.js:110 ui-farm.js:137 ui-farm.js:149 ui-farm.js:156 ui-friends.js:127 ui-friends.js:145 …+26 |
| `panel-meta` | base.css:345 |  | ui-farm.js:110 ui-farm.js:137 ui-inn.js:66 ui-inn.js:163 ui-inn.js:188 ui-inn.js:239 …+10 |
| `panel-pad` | base.css:339 inn.css:176 |  | ui-inn.js:226 ui-process.js:129 ui-ranch.js:273 |
| `panel-title` | base.css:344 friends.css:96 overview.css:127 responsive.css:97 responsive.css:108 responsive.css:210 …+1 |  | ui-farm.js:110 ui-farm.js:137 ui-farm.js:149 ui-farm.js:156 ui-friends.js:127 ui-friends.js:146 …+20 |
| `panel-title-row` | base.css:343 |  | ui-farm.js:137 ui-inn.js:239 ui-pond.js:147 ui-process.js:126 ui-ranch.js:146 ui-ranch.js:300 |
| `pass-tile` | style.css:411 style.css:412 style.css:413 style.css:414 style.css:415 style.css:416 …+20 |  | app.js:896 app.js:2076 app.js:2081 app.js:2087 app.js:2092 |
| `patience` | inn.css:161 inn.css:164 inn.css:165 responsive.css:214 responsive.css:215 |  | farm.js:259 ui-inn.js:114 ui-inn.js:128 |
| `patience-meter` | inn.css:162 inn.css:163 inn.css:164 |  | ui-inn.js:114 ui-inn.js:128 |
| `pen` | farm.css:178 |  | farm.js:186 farm.js:196 farm.js:205 farm.js:209 engine-farm.js:323 engine-farm.js:325 …+6 |
| `pen-actions` | ranch.css:148 ranch.css:149 ranch.css:150 |  | ui-ranch.js:74 |
| `pen-art` | ranch.css:45 ranch.css:59 ranch.css:66 ranch.css:75 responsive.css:131 responsive.css:132 |  | ui-ranch.js:25 ui-ranch.js:57 |
| `pen-art-empty` | ranch.css:99 ranch.css:106 |  | ui-ranch.js:25 |
| `pen-badge` | ranch.css:33 ranch.css:155 ranch.css:157 ranch.css:159 |  | ui-ranch.js:23 ui-ranch.js:55 |
| `pen-card` | ranch.css:16 ranch.css:30 ranch.css:276 responsive.css:130 |  | ui-ranch.js:22 ui-ranch.js:54 ui-ranch.js:210 |
| `pen-clean` | ranch.css:132 ranch.css:143 ranch.css:144 ranch.css:145 ranch.css:146 ranch.css:147 |  | ui-ranch.js:71 |
| `pen-empty` | ranch.css:160 ranch.css:166 ranch.css:167 ranch.css:168 |  | ui-ranch.js:22 |
| `pen-empty-note` | ranch.css:169 ranch.css:170 |  | ui-ranch.js:28 |
| `pen-fence` | ranch.css:76 |  | ui-ranch.js:58 |
| `pen-foot` | ranch.css:123 ranch.css:168 |  | ui-ranch.js:28 ui-ranch.js:70 |
| `pen-grid` | ranch.css:10 responsive.css:129 |  | ui-ranch.js:152 |
| `pen-hay` | ranch.css:88 |  | ui-ranch.js:60 |
| `pen-head` | ranch.css:31 |  | ui-ranch.js:23 ui-ranch.js:55 |
| `pen-hungry` | ranch.css:158 ranch.css:159 |  |  |
| `pen-info` | ranch.css:108 ranch.css:109 ranch.css:110 ranch.css:167 |  | ui-ranch.js:26 ui-ranch.js:62 |
| `pen-line` | ranch.css:122 |  | ui-ranch.js:67 |
| `pen-main` | ranch.css:44 ranch.css:166 |  | ui-ranch.js:24 ui-ranch.js:56 |
| `pen-meter` | ranch.css:121 |  | ui-ranch.js:66 |
| `pen-no` | ranch.css:32 |  | ui-ranch.js:23 ui-ranch.js:55 |
| `pen-output` | ranch.css:111 |  | ui-ranch.js:26 ui-ranch.js:65 |
| `pen-producing` | ranch.css:157 |  |  |
| `pen-ready` | ranch.css:154 ranch.css:155 ranch.css:156 |  |  |
| `pen-time` | ranch.css:120 ranch.css:156 |  | ui-ranch.js:65 |
| `pen-wait` | ranch.css:151 ranch.css:152 |  | ui-ranch.js:50 |
| `pf-face` | ui.css:461 ui.css:462 ui.css:463 ui.css:464 |  | profile-edit.js:88 profile-edit.js:104 |
| `pf-file` | ui.css:470 |  | profile-edit.js:88 profile-edit.js:114 profile-edit.js:121 |
| `pf-form` | ui.css:460 ui.css:473 ui.css:474 |  | profile-edit.js:88 |
| `pf-name` | ui.css:471 ui.css:472 |  | profile-edit.js:88 |
| `pf-pick` | ui.css:467 ui.css:468 ui.css:469 |  | profile-edit.js:88 |
| `pf-zoom` | ui.css:465 ui.css:466 |  | profile-edit.js:88 profile-edit.js:105 profile-edit.js:130 profile-edit.js:140 |
| `picked` | farm.css:77 |  | farm.js:127 farm.js:160 |
| `picker-group` | inn.css:295 inn.css:296 inn.css:306 inn.css:307 ui-refresh.css:10 ui-refresh.css:15 …+5 |  | ui-inn.js:86 ui-inn.js:93 |
| `pin-copy` | overview.css:110 overview.css:111 overview.css:112 responsive.css:89 responsive.css:90 |  | ui-overview.js:141 |
| `pin-dot` | overview.css:98 overview.css:109 responsive.css:87 responsive.css:88 |  | ui-overview.js:140 |
| `pin-farm` | overview.css:113 responsive.css:91 |  |  |
| `pin-inn` | overview.css:116 responsive.css:94 |  |  |
| `pin-pond` | overview.css:115 responsive.css:93 |  |  |
| `pin-ranch` | overview.css:114 responsive.css:92 |  |  |
| `plain` | process.css:29 |  | data.js:256 ui-process.js:65 pass-model.js:79 |
| `player-line` | style.css:442 ui.css:378 | index.html:431 |  |
| `plot` | farm-compact.css:31 farm-compact.css:47 farm.css:16 farm.css:31 farm.css:43 responsive.css:119 |  | farm.js:118 farm.js:122 farm.js:126 farm.js:127 farm.js:128 farm.js:135 …+16 |
| `plot-actions` | farm-compact.css:38 farm-compact.css:39 farm.css:99 farm.css:100 farm.css:101 farm.css:146 |  | ui-farm.js:38 ui-farm.js:68 |
| `plot-art` | farm-compact.css:32 farm.css:58 farm.css:65 farm.css:76 farm.css:77 responsive.css:120 …+1 |  | ui-farm.js:36 ui-farm.js:65 |
| `plot-badge` | farm.css:46 farm.css:110 farm.css:121 |  | ui-farm.js:35 ui-farm.js:64 |
| `plot-bless` | farm-compact.css:40 friends.css:232 |  | ui-farm.js:48 |
| `plot-crop` | farm-compact.css:33 farm.css:78 farm.css:111 farm.css:122 responsive.css:122 |  | ui-farm.js:65 |
| `plot-empty` | farm.css:126 farm.css:133 farm.css:145 farm.css:146 farm.css:147 |  | ui-farm.js:34 |
| `plot-grid` | farm-compact.css:30 farm-compact.css:46 farm.css:10 responsive.css:118 |  | ui-farm.js:143 |
| `plot-info` | farm-compact.css:34 farm-compact.css:35 farm.css:86 farm.css:87 farm.css:88 farm.css:145 …+1 |  | ui-farm.js:37 ui-farm.js:66 |
| `plot-issue` | farm.css:114 farm.css:121 farm.css:122 farm.css:123 farm.css:124 |  |  |
| `plot-meter` | farm-compact.css:36 farm-compact.css:37 farm.css:89 farm.css:90 farm.css:91 farm.css:112 …+2 |  | ui-farm.js:67 |
| `plot-no` | farm.css:45 |  | ui-farm.js:35 ui-farm.js:64 |
| `plot-plus` | farm.css:134 farm.css:144 |  | ui-farm.js:36 |
| `plot-ready` | farm.css:103 farm.css:110 farm.css:111 farm.css:112 |  |  |
| `plot-top` | farm.css:44 |  | ui-farm.js:35 ui-farm.js:64 |
| `pond` | farm.css:131 farm.css:207 farm.css:279 |  | farm.js:12 farm.js:14 farm.js:220 farm.js:231 farm.js:236 farm.js:242 …+26 |
| `pond-actions` | pond.css:125 pond.css:126 pond.css:127 pond.css:135 pond.css:136 responsive.css:138 |  | ui-pond.js:75 ui-pond.js:105 |
| `pond-badge` | pond.css:31 pond.css:130 |  | ui-pond.js:72 ui-pond.js:93 |
| `pond-board` | pond.css:8 responsive.css:133 |  | ui-pond.js:145 |
| `pond-board-foot` | farm.css:149 farm.css:160 farm.css:161 responsive.css:123 |  | ui-pond.js:151 |
| `pond-card` | pond.css:16 pond.css:28 ranch.css:241 ranch.css:276 responsive.css:136 |  | ui-pond.js:71 ui-pond.js:92 ui-ranch.js:222 ui-ranch.js:235 |
| `pond-empty` | pond.css:131 pond.css:133 pond.css:134 pond.css:135 pond.css:136 |  | ui-pond.js:71 |
| `pond-grid` | pond.css:10 responsive.css:135 |  | ui-pond.js:150 |
| `pond-info` | pond.css:113 pond.css:114 pond.css:115 pond.css:116 pond.css:119 pond.css:133 …+1 |  | ui-pond.js:74 ui-pond.js:98 |
| `pond-layout` | pond.css:1 responsive.css:42 responsive.css:112 |  | ui-pond.js:144 |
| `pond-no` | pond.css:30 |  | ui-pond.js:72 ui-pond.js:93 |
| `pond-output` | pond.css:117 pond.css:118 |  | ui-pond.js:101 |
| `pond-ready` | pond.css:129 pond.css:130 |  |  |
| `pond-side` | pond.css:7 responsive.css:43 responsive.css:44 responsive.css:113 |  | ui-pond.js:38 |
| `pond-summary` | pond.css:138 |  | ui-pond.js:39 |
| `pond-top` | pond.css:29 |  | ui-pond.js:72 ui-pond.js:93 |
| `pond-water` | pond.css:42 pond.css:55 pond.css:66 responsive.css:137 |  | ui-pond.js:73 ui-pond.js:94 |
| `pond-water-empty` | pond.css:132 |  | ui-pond.js:73 |
| `ponds` | farm.css:125 farm.css:277 |  | farm.js:241 |
| `primary` | style.css:140 style.css:146 style.css:854 | index.html:77 index.html:99 index.html:311 index.html:434 index.html:483 | app.js:986 app.js:999 app.js:1202 app.js:1290 app.js:1460 app.js:1761 …+24 |
| `prio-badge` | process.css:24 process.css:28 process.css:29 |  | ui-process.js:44 ui-process.js:65 ui-process.js:82 |
| `prism` | reveal.css:23 reveal.css:46 reveal.css:94 style.css:1063 style.css:1079 ui.css:348 …+5 |  | app.js:895 app.js:1118 app.js:1124 app.js:1156 card-viewer.js:92 pass-glow.js:6 …+3 |
| `process-copy` | overlays.css:71 overlays.css:72 overlays.css:73 overlays.css:136 responsive.css:217 responsive.css:218 …+1 |  | ui-modals.js:51 ui-modals.js:74 |
| `process-empty` | overlays.css:75 |  | ui-modals.js:56 ui-modals.js:79 ui-process.js:58 ui-process.js:96 |
| `process-guarantee` | process.css:43 |  | ui-process.js:52 |
| `process-idle` | process.css:12 process.css:14 process.css:15 |  | ui-process.js:34 |
| `process-idle-ico` | process.css:13 |  | ui-process.js:35 |
| `process-layout` | process.css:2 process.css:73 |  | ui-process.js:140 |
| `process-line` | process.css:41 process.css:42 |  | ui-process.js:51 |
| `process-meter` | process.css:39 process.css:40 |  | ui-process.js:50 |
| `process-note` | overlays.css:68 |  | ui-modals.js:57 ui-modals.js:59 ui-modals.js:81 ui-modals.js:121 |
| `process-panel` | overlays.css:60 |  | ui-modals.js:61 ui-modals.js:80 ui-modals.js:121 |
| `process-rec-note` | process.css:55 |  | ui-process.js:136 |
| `process-row` | overlays.css:69 overlays.css:70 overlays.css:74 overlays.css:137 responsive.css:216 |  | ui-modals.js:49 ui-modals.js:72 |
| `process-rule-bar` | process.css:4 process.css:10 responsive.css:227 |  | ui-process.js:119 |
| `process-title` | overlays.css:67 |  | ui-modals.js:61 ui-modals.js:80 ui-modals.js:121 |
| `profile-copy` | base.css:202 base.css:203 base.css:204 responsive.css:48 | index.html:58 |  |
| `profile-seal` | base.css:191 | index.html:57 |  |
| `queue-head` | process.css:45 process.css:46 |  | ui-process.js:130 |
| `queue-item` | process.css:48 responsive.css:231 |  | ui-process.js:61 |
| `queue-list` | process.css:47 ui-refresh.css:10 ui-refresh.css:15 ui-refresh.css:25 ui-refresh.css:34 ui-refresh.css:357 |  | ui-process.js:131 |
| `queue-main` | process.css:50 process.css:51 process.css:52 |  | ui-process.js:63 |
| `queue-pos` | process.css:49 |  | ui-process.js:62 |
| `queue-time` | process.css:53 |  | ui-process.js:66 |
| `r-common` | reveal.css:18 reveal.css:73 reveal.css:74 |  |  |
| `r-epic` | reveal.css:20 reveal.css:76 reveal.css:140 ui.css:345 ui.css:409 ui.css:414 …+2 |  |  |
| `r-legendary` | reveal.css:21 reveal.css:77 reveal.css:79 reveal.css:89 reveal.css:141 reveal.css:162 …+6 |  |  |
| `r-rare` | reveal.css:19 reveal.css:75 reveal.css:139 ui.css:344 ui.css:408 ui.css:413 |  |  |
| `r-ultimate` | reveal.css:22 reveal.css:78 reveal.css:79 reveal.css:89 reveal.css:92 reveal.css:141 …+7 |  |  |
| `rail` | base.css:207 responsive.css:16 | index.html:63 |  |
| `rail-foot` | base.css:258 base.css:265 base.css:266 responsive.css:35 | index.html:90 |  |
| `rail-ico` | base.css:238 base.css:239 responsive.css:33 | index.html:66 index.html:70 index.html:74 index.html:78 index.html:82 index.html:86 |  |
| `rail-item` | base.css:222 base.css:240 base.css:241 base.css:247 responsive.css:32 responsive.css:34 …+1 | index.html:65 index.html:69 index.html:73 index.html:77 index.html:81 index.html:85 | app.js:186 |
| `rail-kicker` | base.css:267 | index.html:91 |  |
| `rail-nav` | base.css:221 responsive.css:31 responsive.css:195 responsive.css:196 | index.html:64 |  |
| `ranch-board` | ranch.css:8 responsive.css:133 |  | ui-ranch.js:144 |
| `ranch-board-foot` | farm.css:149 farm.css:160 farm.css:161 responsive.css:123 |  | ui-ranch.js:153 |
| `ranch-facts` | ranch.css:176 ranch.css:184 ranch.css:185 ranch.css:186 |  | ui-pond.js:42 ui-ranch.js:161 |
| `ranch-layout` | ranch.css:1 responsive.css:42 responsive.css:112 |  | ui-ranch.js:179 |
| `ranch-level` | ranch.css:173 ranch.css:174 ranch.css:175 |  | ui-pond.js:41 ui-ranch.js:159 |
| `ranch-shop-foot` | ranch.css:216 |  | ui-ranch.js:170 |
| `ranch-side` | ranch.css:7 responsive.css:43 responsive.css:44 responsive.css:113 |  | ui-ranch.js:156 |
| `ranch-summary` | ranch.css:172 |  | ui-ranch.js:157 |
| `rare` | style.css:396 style.css:624 |  | foley.js:8 foley.js:131 pass-model.js:79 pass-traits.js:3 |
| `rarity` | style.css:395 style.css:396 style.css:397 style.css:398 style.css:399 style.css:623 …+5 |  | app.js:591 app.js:594 app.js:896 app.js:1847 pass-traits.js:10 |
| `rating-badge` | inn.css:178 inn.css:191 |  | ui-inn.js:227 |
| `rating-bar` | inn.css:192 inn.css:193 |  | ui-inn.js:228 |
| `rating-facts` | inn.css:196 inn.css:197 responsive.css:209 |  | ui-inn.js:231 |
| `rating-line` | inn.css:194 inn.css:195 inn.css:282 inn.css:283 responsive.css:209 |  | ui-inn.js:229 ui-inn.js:230 |
| `rating-top` | inn.css:177 |  | ui-inn.js:227 |
| `ready` | farm.css:207 |  | farm.js:62 farm.js:63 farm.js:189 farm.js:196 farm.js:206 farm.js:209 …+42 |
| `rec-btns` | process.css:69 process.css:70 responsive.css:232 |  | ui-process.js:89 |
| `rec-copy` | process.css:60 process.css:61 process.css:62 process.css:63 ui-refresh.css:360 |  | ui-process.js:85 |
| `rec-list` | process.css:56 ui-refresh.css:10 ui-refresh.css:15 ui-refresh.css:25 ui-refresh.css:34 ui-refresh.css:358 |  | ui-process.js:137 |
| `rec-row` | process.css:57 process.css:58 |  | ui-process.js:83 |
| `rec-tags` | process.css:64 |  | ui-process.js:87 |
| `rec-top` | process.css:59 |  | ui-process.js:84 |
| `recover-form` | style.css:988 style.css:989 |  | app.js:1460 |
| `rest` | reveal.css:72 reveal.css:73 |  | reveal.js:130 |
| `result-grid` | style.css:377 ui.css:405 | index.html:247 |  |
| `ripe` | farm.css:80 farm.css:98 |  | farm.js:51 farm.js:119 farm.js:124 farm.js:165 farm.js:166 farm.js:326 …+1 |
| `rule-group` | style.css:527 style.css:805 |  | app.js:1202 app.js:1761 |
| `rule-group-title` | style.css:528 style.css:806 ui.css:446 |  | app.js:1761 |
| `rule-hint` | style.css:542 style.css:810 ui.css:446 |  | app.js:1761 |
| `rule-label` | style.css:530 style.css:808 |  | app.js:1756 app.js:1761 |
| `rule-row` | style.css:529 style.css:531 style.css:541 style.css:807 style.css:809 ui.css:444 |  | app.js:1202 app.js:1756 app.js:1761 |
| `run` | process.css:28 |  | ui-process.js:44 pass-model.js:79 reveal.js:223 |
| `running-card` | process.css:17 |  | ui-process.js:43 |
| `running-flow` | process.css:31 responsive.css:228 |  | ui-process.js:45 |
| `running-head` | process.css:21 |  | ui-process.js:44 |
| `running-total` | process.css:22 |  | ui-process.js:44 |
| `rv` | reveal.css:4 reveal.css:18 reveal.css:19 reveal.css:20 reveal.css:21 reveal.css:22 …+4 |  | app.js:2289 app.js:2394 reveal.js:29 |
| `rv-aura` | reveal.css:70 reveal.css:71 reveal.css:72 reveal.css:73 reveal.css:74 reveal.css:75 …+8 |  | reveal.js:101 reveal.js:107 reveal.js:130 reveal.js:179 reveal.js:213 |
| `rv-bar` | reveal.css:24 reveal.css:27 reveal.css:28 reveal.css:29 reveal.css:30 reveal.css:176 |  | reveal.js:34 reveal.js:58 |
| `rv-foot` | reveal.css:24 reveal.css:41 reveal.css:177 |  | reveal.js:34 |
| `rv-hint` | reveal.css:98 reveal.css:99 reveal.css:100 reveal.css:101 |  | reveal.js:101 reveal.js:108 |
| `rv-next` | reveal.css:50 reveal.css:52 reveal.css:178 |  | reveal.js:34 reveal.js:51 |
| `rv-skip` | reveal.css:32 |  | app.js:2292 reveal.js:34 reveal.js:50 |
| `rv-sound` | reveal.css:32 reveal.css:34 |  | reveal.js:34 reveal.js:66 |
| `rv-spot` | reveal.css:156 reveal.css:157 reveal.css:158 |  | reveal.js:300 reveal.js:313 |
| `rv-stage` | reveal.css:40 |  | reveal.js:34 reveal.js:48 reveal.js:84 |
| `rv-tally` | reveal.css:24 reveal.css:35 reveal.css:36 reveal.css:37 reveal.css:38 reveal.css:39 |  | reveal.js:34 reveal.js:55 |
| `rv-tip` | reveal.css:30 reveal.css:42 reveal.css:43 reveal.css:44 reveal.css:46 reveal.css:48 |  | reveal.js:34 reveal.js:63 |
| `rv-track` | reveal.css:56 reveal.css:57 reveal.css:58 reveal.css:59 reveal.css:60 reveal.css:61 …+3 |  | reveal.js:34 reveal.js:49 |
| `rv-view` | reveal.css:67 reveal.css:68 reveal.css:69 |  | reveal.js:101 reveal.js:106 |
| `rv-wall` | reveal.css:105 reveal.css:126 reveal.css:127 reveal.css:129 reveal.css:130 |  | reveal.js:300 reveal.js:312 |
| `s1` | card-viewer.css:118 |  |  |
| `s2` | card-viewer.css:119 |  | art-icons.js:8 |
| `s3` | card-viewer.css:120 |  |  |
| `s4` | card-viewer.css:121 |  |  |
| `sc-stage-1` | style.css:1043 |  |  |
| `sc-stage-2` | style.css:1044 |  |  |
| `sc-stage-3` | style.css:1045 |  |  |
| `sc-stage-4` | style.css:1046 |  |  |
| `school-fish` | pond.css:98 pond.css:107 pond.css:108 pond.css:109 |  | ui-pond.js:96 |
| `scrim` | base.css:489 |  | ui-friends.js:181 ui-modals.js:111 ui-modals.js:158 |
| `scrim-sheet` | base.css:498 |  | ui-friends.js:181 ui-modals.js:111 |
| `scroll-mini` | ui-refresh.css:365 |  | ui-overview.js:128 |
| `secondary` | showcase.css:47 |  | showcase.js:82 |
| `seed-card` | farm-compact.css:18 farm.css:170 farm.css:183 farm.css:188 farm.css:189 farm.css:190 …+2 |  | ui-farm.js:86 |
| `seed-copy` | farm-compact.css:25 farm-compact.css:26 farm.css:185 farm.css:186 farm.css:187 farm.css:189 …+1 |  | ui-farm.js:88 |
| `seed-grid` | farm-compact.css:10 farm.css:164 responsive.css:124 |  | ui-farm.js:150 |
| `seed-selected` | farm.css:163 |  | ui-farm.js:149 |
| `seed-token` | farm-compact.css:24 farm.css:184 |  | ui-farm.js:87 |
| `seeds-foot` | farm-compact.css:27 farm.css:192 farm.css:203 responsive.css:127 |  | ui-farm.js:151 |
| `seeds-panel` | farm-compact.css:8 farm-compact.css:9 responsive.css:115 |  | ui-farm.js:148 |
| `select-label` | style.css:113 style.css:424 style.css:425 style.css:581 style.css:582 | index.html:416 |  |
| `sending` | farm.css:79 |  | farm.js:127 |
| `sheet` | base.css:499 responsive.css:180 |  | ui-friends.js:182 ui-modals.js:112 |
| `sheet-body` | base.css:517 responsive.css:182 |  | ui-friends.js:187 ui-modals.js:117 |
| `sheet-close` | base.css:518 base.css:529 |  | ui-friends.js:185 ui-modals.js:115 |
| `sheet-head` | base.css:514 responsive.css:181 |  | ui-friends.js:183 ui-modals.js:113 |
| `sheet-open` | market.css:376 market.css:394 |  | market.js:367 market.js:890 |
| `sheet-sub` | base.css:516 |  | ui-friends.js:184 ui-modals.js:114 |
| `sheet-title` | base.css:515 |  | ui-friends.js:184 ui-modals.js:114 |
| `show` | reveal.css:157 reveal.css:158 |  | reveal.js:323 reveal.js:336 reveal.js:339 reveal.js:398 |
| `showcase-action` | style.css:841 style.css:853 style.css:854 |  | app.js:986 app.js:999 app.js:1008 |
| `showcase-actions` | showcase.css:45 style.css:840 |  | app.js:986 app.js:999 showcase.js:82 |
| `showcase-art` | showcase.css:48 showcase.css:56 |  | showcase.js:82 |
| `showcase-art-frame` | showcase.css:49 showcase.css:50 showcase.css:57 |  | showcase.js:82 |
| `showcase-auto-btn` | style.css:871 |  | app.js:1045 |
| `showcase-brand` | showcase.css:20 showcase.css:54 | showcase.html:14 |  |
| `showcase-button` | showcase.css:46 showcase.css:47 |  | showcase.js:82 |
| `showcase-card` | showcase.css:27 showcase.css:55 style.css:855 style.css:866 style.css:867 |  | app.js:999 showcase.js:82 |
| `showcase-content` | showcase.css:24 | showcase.html:18 |  |
| `showcase-copy` | showcase.css:37 showcase.css:39 showcase.css:40 style.css:833 style.css:836 |  | app.js:986 app.js:999 showcase.js:82 |
| `showcase-details` | showcase.css:41 showcase.css:42 showcase.css:61 |  | showcase.js:82 |
| `showcase-empty` | style.css:868 style.css:971 |  | app.js:986 |
| `showcase-error` | showcase.css:25 showcase.css:26 |  | showcase.js:37 |
| `showcase-footer` | showcase.css:51 | showcase.html:21 |  |
| `showcase-kicker` | showcase.css:38 style.css:834 |  | app.js:986 app.js:999 showcase.js:82 |
| `showcase-label` | showcase.css:23 | showcase.html:16 |  |
| `showcase-loading` | showcase.css:25 | showcase.html:19 |  |
| `showcase-mark` | showcase.css:21 showcase.css:22 | showcase.html:15 |  |
| `showcase-meta` | style.css:837 style.css:838 style.css:839 ui.css:419 |  | app.js:999 |
| `showcase-option` | style.css:883 style.css:897 style.css:904 |  | app.js:1021 |
| `showcase-option-art` | style.css:898 style.css:899 style.css:977 |  | app.js:1021 |
| `showcase-option-info` | style.css:900 style.css:901 style.css:902 |  | app.js:1021 |
| `showcase-option-mark` | style.css:903 style.css:904 |  | app.js:1021 |
| `showcase-owner` | showcase.css:43 showcase.css:44 style.css:834 |  | app.js:999 showcase.js:82 |
| `showcase-panel` | style.css:820 style.css:831 style.css:970 ui.css:419 |  | app.js:986 app.js:999 |
| `showcase-picker-head` | style.css:869 style.css:870 |  | app.js:1045 |
| `showcase-picker-list` | style.css:882 style.css:974 |  | app.js:1045 |
| `showcase-shell` | showcase.css:19 showcase.css:53 | showcase.html:13 |  |
| `small` | style.css:149 |  | app.js:1021 app.js:1202 app.js:1585 card-viewer.js:71 card-viewer.js:105 card-viewer.js:123 …+54 |
| `spot-card` | reveal.css:44 reveal.css:46 reveal.css:48 reveal.css:92 reveal.css:94 reveal.css:159 …+3 |  | reveal.js:332 |
| `spot-face` | reveal.css:160 reveal.css:161 |  | reveal.js:332 |
| `sr-only` | base.css:597 |  |  |
| `stage-chip` | style.css:1038 |  | app.js:896 |
| `stat-chip` | base.css:305 base.css:316 base.css:317 base.css:318 responsive.css:77 responsive.css:78 …+1 |  | ui-shared.js:38 |
| `stock-badge` | ranch.css:204 ranch.css:211 |  | ui-ranch.js:102 |
| `stock-copy` | ranch.css:212 ranch.css:213 ranch.css:214 |  | ui-ranch.js:103 |
| `stock-go` | ranch.css:215 |  | ui-ranch.js:104 |
| `stock-list` | ranch.css:188 |  | ui-ranch.js:169 |
| `stock-row` | ranch.css:189 ranch.css:201 ranch.css:202 ranch.css:203 |  | ui-ranch.js:101 |
| `success` | style.css:567 |  | app.js:736 app.js:1218 app.js:1508 app.js:1549 app.js:1614 app.js:1638 …+13 |
| `sys-arrow` | overview.css:270 overview.css:271 |  | ui-overview.js:148 |
| `sys-desc` | overview.css:275 responsive.css:101 |  | ui-overview.js:150 |
| `sys-icon` | overview.css:258 overview.css:268 ui-refresh.css:368 |  | ui-overview.js:148 |
| `sys-index` | overview.css:269 |  | ui-overview.js:148 |
| `sys-meta` | overview.css:276 responsive.css:102 |  | ui-overview.js:151 |
| `sys-status` | overview.css:277 overview.css:288 responsive.css:103 |  | ui-overview.js:152 |
| `sys-title` | overview.css:272 overview.css:273 overview.css:274 responsive.css:100 |  | ui-overview.js:149 |
| `sys-top` | overview.css:257 |  | ui-overview.js:148 |
| `sys-watermark` | overview.css:246 overview.css:256 responsive.css:104 responsive.css:189 |  | ui-overview.js:147 |
| `system-card` | overview.css:209 overview.css:227 overview.css:237 overview.css:256 responsive.css:9 responsive.css:99 …+3 |  | ui-overview.js:146 |
| `system-grid` | overview.css:203 responsive.css:47 responsive.css:98 responsive.css:187 |  | ui-overview.js:244 |
| `tab-bar` | ui.css:157 ui.css:180 ui.css:191 ui.css:195 | index.html:143 | app.js:2352 |
| `tab-glide` | ui.css:176 ui.css:177 ui.css:182 ui.css:206 ui.css:207 ui.css:217 |  | motion.js:33 |
| `tab-link` | ui.css:160 ui.css:169 ui.css:170 ui.css:171 ui.css:172 ui.css:173 …+10 | index.html:144 index.html:145 index.html:146 index.html:147 index.html:148 | app.js:196 |
| `tab-quotes` | market.css:407 |  | market.js:479 |
| `tag` | base.css:468 |  | market.js:261 |
| `tag-new` | style.css:400 style.css:1048 style.css:1070 ui.css:56 |  | app.js:896 app.js:897 |
| `tag-pill` | process.css:65 process.css:66 process.css:67 process.css:68 |  | ui-process.js:26 ui-process.js:27 ui-process.js:28 |
| `task-claim` | overview.css:198 |  | ui-overview.js:108 |
| `task-claimed` | overview.css:200 |  | ui-overview.js:98 |
| `task-copy` | overview.css:171 overview.css:172 overview.css:173 overview.css:174 overview.css:193 ui-refresh.css:100 …+1 |  | ui-overview.js:106 |
| `task-count` | overview.css:175 overview.css:176 overview.css:177 |  | ui-overview.js:107 |
| `task-diff` | overview.css:194 overview.css:195 overview.css:196 overview.css:197 ui-refresh.css:102 |  | ui-overview.js:106 |
| `task-diff-1` | overview.css:195 |  |  |
| `task-diff-2` | overview.css:196 |  |  |
| `task-diff-3` | overview.css:197 |  |  |
| `task-head` | overview.css:126 ui-refresh.css:57 |  | ui-overview.js:124 |
| `task-item` | overview.css:149 overview.css:170 overview.css:171 ui-refresh.css:94 |  | ui-overview.js:104 |
| `task-list` | overview.css:148 ui-refresh.css:10 ui-refresh.css:15 ui-refresh.css:25 ui-refresh.css:34 ui-refresh.css:43 …+1 |  | ui-overview.js:129 |
| `task-list-wrap` | ui-refresh.css:63 ui-refresh.css:84 ui-refresh.css:119 ui-refresh.css:379 ui-refresh.css:383 ui-refresh.css:402 …+1 |  | ui-overview.js:129 |
| `task-mark` | overview.css:159 overview.css:169 overview.css:170 |  | ui-overview.js:105 |
| `task-motto` | overview.css:141 ui-refresh.css:59 ui-refresh.css:363 ui-refresh.css:364 |  | ui-overview.js:128 |
| `task-note` | overview.css:201 ui-refresh.css:108 ui-refresh.css:408 |  | ui-overview.js:134 |
| `task-panel` | overview.css:120 overview.css:127 responsive.css:46 responsive.css:96 responsive.css:97 ui-refresh.css:49 …+18 |  | ui-overview.js:123 |
| `task-reward` | overview.css:178 overview.css:187 overview.css:188 overview.css:189 overview.css:190 ui-refresh.css:103 |  | ui-overview.js:130 |
| `task-reward-tag` | overview.css:199 |  | ui-overview.js:102 |
| `task-weather` | overview.css:128 overview.css:140 |  | ui-overview.js:126 |
| `td-common` | style.css:1055 |  |  |
| `td-epic` | style.css:1057 |  |  |
| `td-legendary` | style.css:1058 |  |  |
| `td-rare` | style.css:1056 |  |  |
| `td-ultimate` | style.css:1059 |  |  |
| `theme-dark` | farm.css:13 farm.css:45 farm.css:55 farm.css:158 farm.css:160 farm.css:167 …+28 |  | app.js:651 |
| `theme-light` | style.css:1031 style.css:1032 style.css:1033 style.css:1034 style.css:1035 style.css:1036 …+2 |  | app.js:652 |
| `theme-switch` | style.css:443 style.css:465 style.css:466 ui.css:57 | index.html:446 |  |
| `theme-switch-thumb` | style.css:454 style.css:466 ui.css:57 | index.html:447 |  |
| `theme-wash` | style.css:467 style.css:475 | index.html:490 |  |
| `tier-dot` | style.css:1054 |  | app.js:1756 |
| `tile-finish` | style.css:419 |  | app.js:897 |
| `tile-serial` | style.css:418 |  | app.js:896 |
| `tile-sold` | style.css:420 |  | app.js:896 app.js:897 |
| `tile-stage-txt` | style.css:1051 style.css:1072 |  | app.js:896 |
| `tile-stars` | style.css:1049 style.css:1050 style.css:1071 |  | app.js:896 |
| `tile-style-txt` | style.css:1052 |  |  |
| `tile-tags` | style.css:1047 style.css:1048 style.css:1069 style.css:1070 |  | app.js:896 |
| `tiny` | base.css:482 |  |  |
| `tip-card` | ranch.css:223 ranch.css:232 ranch.css:233 ranch.css:234 ranch.css:235 responsive.css:44 |  | ui-pond.js:54 ui-ranch.js:173 |
| `title-row` | base.css:286 |  | ui-shared.js:46 |
| `title-seal` | base.css:288 responsive.css:80 |  | ui-shared.js:46 |
| `toast` | base.css:564 base.css:575 style.css:550 style.css:566 style.css:567 ui.css:209 …+1 | index.html:488 | app.js:401 app.js:47 |
| `toast-root` | base.css:550 | index.html:100 |  |
| `token` | friends.css:181 |  |  |
| `tone-farm` | overview.css:242 |  |  |
| `tone-inn` | overview.css:245 |  |  |
| `tone-issue` | friends.css:178 |  |  |
| `tone-pond` | overview.css:244 |  |  |
| `tone-process` | ui-refresh.css:367 ui-refresh.css:368 |  |  |
| `tone-ranch` | overview.css:243 |  |  |
| `tone-ready` | friends.css:177 |  |  |
| `top-badge` | base.css:141 friends.css:4 responsive.css:70 | index.html:38 index.html:47 |  |
| `top-btn` | base.css:126 base.css:139 base.css:140 responsive.css:60 responsive.css:61 | index.html:35 index.html:40 index.html:44 index.html:52 |  |
| `top-btn-back` | friends.css:2 friends.css:3 | index.html:52 |  |
| `top-btn-help` |  | index.html:40 index.html:44 |  |
| `top-coin` | base.css:110 base.css:122 base.css:123 base.css:125 responsive.css:67 responsive.css:186 | index.html:30 |  |
| `top-coin-label` | base.css:124 responsive.css:68 | index.html:32 |  |
| `top-divider` | base.css:107 | index.html:24 |  |
| `top-icon` | base.css:122 | index.html:31 |  |
| `top-profile` | base.css:190 responsive.css:49 responsive.css:66 | index.html:56 |  |
| `top-status` | base.css:105 base.css:106 | index.html:23 |  |
| `top-weather` | base.css:108 | index.html:26 | app.js:157 |
| `topbar` | base.css:72 base.css:87 base.css:170 responsive.css:14 responsive.css:55 responsive.css:201 …+12 | index.html:13 index.html:112 |  |
| `topbar-actions` | base.css:109 responsive.css:69 responsive.css:203 | index.html:29 |  |
| `topbar-center` | base.css:104 responsive.css:3 responsive.css:7 | index.html:22 | app.js:157 |
| `topbar-left` | style.css:172 style.css:571 style.css:772 style.css:784 | index.html:113 |  |
| `topbar-right` | style.css:172 style.css:179 style.css:571 style.css:629 style.css:772 style.css:784 | index.html:123 |  |
| `two` | farm.css:206 farm.css:284 |  | box-art.js:285 box-art.js:387 farm.js:231 farm.js:232 |
| `ultimate` | style.css:399 style.css:627 |  | app.js:593 app.js:612 card-viewer.js:92 foley.js:8 foley.js:152 pass-traits.js:3 |
| `update-notes` | ui.css:442 |  | update.js:88 |
| `upgrade-body` | base.css:173 inn.css:223 |  | ui-farm.js:111 ui-inn.js:189 ui-pond.js:27 ui-ranch.js:120 |
| `upgrade-desc` | base.css:174 |  | ui-farm.js:112 ui-inn.js:190 ui-pond.js:28 ui-ranch.js:121 |
| `upgrade-now` | base.css:175 base.css:176 |  | ui-farm.js:113 ui-inn.js:191 ui-pond.js:29 ui-ranch.js:122 |
| `upgrade-req` | base.css:189 responsive.css:209 |  | ui-inn.js:185 |
| `view` | base.css:280 style.css:270 ui.css:241 | index.html:152 index.html:212 index.html:251 index.html:261 index.html:391 index.html:406 …+1 | app.js:999 app.js:2105 ui-farm.js:167 ui-inn.js:235 ui-overview.js:242 ui-pond.js:143 …+5 |
| `view-draw` | draw.css:4 draw.css:131 draw.css:153 |  | app.js:1377 app.js:1413 |
| `view-head` | base.css:283 overview.css:1 responsive.css:72 |  | ui-shared.js:43 |
| `view-inn` | ui-refresh.css:305 ui-refresh.css:313 ui-refresh.css:314 ui-refresh.css:315 ui-refresh.css:323 ui-refresh.css:338 …+7 |  | ui-inn.js:235 |
| `view-overview` | overview.css:1 |  | ui-overview.js:242 |
| `visit-action` | friends.css:202 |  | ui-friends.js:91 |
| `visit-card` | friends.css:170 friends.css:177 friends.css:178 friends.css:258 |  | ui-friends.js:85 |
| `visit-card-title` | friends.css:183 friends.css:184 friends.css:185 friends.css:260 |  | ui-friends.js:87 |
| `visit-card-top` | friends.css:179 |  | ui-friends.js:86 |
| `visit-grid` | farm-compact.css:43 friends.css:164 friends.css:245 friends.css:257 friends.css:266 |  | ui-friends.js:104 |
| `visit-meta` | friends.css:186 |  | ui-friends.js:89 |
| `visit-note` | friends.css:203 friends.css:204 |  | ui-friends.js:77 ui-friends.js:78 ui-friends.js:79 ui-friends.js:80 ui-friends.js:81 |
| `visit-token` | friends.css:180 friends.css:181 friends.css:259 |  | ui-friends.js:86 |
| `visit-visitors` | friends.css:194 friends.css:261 |  | ui-friends.js:90 |
| `water-glint` | pond.css:78 |  | ui-pond.js:73 ui-pond.js:95 |
| `water-label` | pond.css:121 |  | ui-pond.js:103 |
| `water-line` | pond.css:120 pond.css:124 |  | ui-pond.js:103 |
| `water-meter` | pond.css:122 pond.css:123 |  | ui-pond.js:103 |
| `wide` | market.css:438 style.css:150 ui.css:128 ui.css:129 | index.html:99 index.html:102 | farm.js:357 market.js:384 pass-glow.js:80 |
| `wild` | farm.css:82 |  | farm.js:139 |
| `workspace` | base.css:270 responsive.css:36 responsive.css:71 responsive.css:200 | index.html:97 | app.js:34 |

## `design/card3d-all`（108 个 class）

- 只在 CSS 中出现、HTML/JS 里没找到同名词的（73）：`active` `back` `back-barcode` `back-bottom` `back-brand` `back-chevron` `back-crest` `back-foil` `back-glare` `back-holo` `back-link` `back-pattern` `back-serial` `back-slot` `back-subline` `back-topline` `backdrop` `backdrop-desktop` `backdrop-mobile` `backdrop-tint` `card-edge` `close-button` `control-dock` `crest-inner` `crest-ring` `crest-star` `datum` `dock-actions` `dock-btn` `drag-hint` `facts` `floor-shadow` `front-mark` `grain` `head-center` `head-kicker` `head-right` `hint-dot` `info-badges` `info-foot` `info-note` `info-panel` `info-rule` `info-topline` `lanyard` `lanyard-clip` `lanyard-strap` `mouse-mark` `name-en` `pool-line` `rarity-badge` `rarity-common` `rarity-epic` `rarity-legendary` `rarity-rare` `result-count` `rig` `ring-one` `ring-two` `stage-badge` `stage-beam` `stage-halo` `stage-ring` `stage-serial` `state-chip` `unlock-chip` `viewer` `viewer-body` `viewer-head` `wear-block` `wear-head` `wear-range` `wear-track`
- 在 HTML/JS 中出现但没有任何 CSS 规则的（0）：无

| class | CSS 规则 | HTML | JS |
|---|---|---|---|
| `active` | viewer.css:891 viewer.css:892 |  |  |
| `art-portrait` | render.css:35 render.css:44 |  | render.js:15 |
| `art-print` | render.css:35 render.css:44 |  | download-print-art.mjs:9 download-print-art.mjs:30 render.js:15 |
| `back` | viewer.css:533 viewer.css:548 |  |  |
| `back-barcode` | viewer.css:670 viewer.css:950 |  |  |
| `back-bottom` | viewer.css:649 viewer.css:945 |  |  |
| `back-brand` | viewer.css:621 viewer.css:632 viewer.css:942 viewer.css:943 |  |  |
| `back-chevron` | viewer.css:97 viewer.css:900 |  |  |
| `back-crest` | viewer.css:593 viewer.css:939 |  |  |
| `back-foil` | viewer.css:446 viewer.css:469 viewer.css:679 |  |  |
| `back-glare` | viewer.css:458 viewer.css:470 viewer.css:680 |  |  |
| `back-holo` | viewer.css:661 viewer.css:669 viewer.css:948 viewer.css:949 |  |  |
| `back-link` | viewer.css:82 viewer.css:97 viewer.css:899 viewer.css:900 |  |  |
| `back-pattern` | viewer.css:539 |  |  |
| `back-serial` | viewer.css:659 viewer.css:660 viewer.css:946 viewer.css:947 |  |  |
| `back-slot` | viewer.css:558 viewer.css:571 viewer.css:937 |  |  |
| `back-subline` | viewer.css:639 viewer.css:944 |  |  |
| `back-topline` | viewer.css:582 viewer.css:592 viewer.css:938 |  |  |
| `backdrop` | viewer.css:25 |  |  |
| `backdrop-desktop` | viewer.css:895 |  |  |
| `backdrop-mobile` | viewer.css:35 viewer.css:896 |  |  |
| `backdrop-tint` | viewer.css:36 |  |  |
| `card-edge` | viewer.css:242 |  |  |
| `card-face` | render.css:29 viewer.css:258 viewer.css:930 |  | render.js:16 |
| `card-render` | render.css:10 | render-local.html:10 render-print-sheet.html:13 render-print.html:10 render.html:10 |  |
| `card-tile` | gallery.css:43 gallery.css:49 gallery.css:59 |  | gallery.js:49 |
| `close-button` | viewer.css:115 viewer.css:905 |  |  |
| `control-dock` | viewer.css:847 viewer.css:985 |  |  |
| `crest-inner` | viewer.css:609 viewer.css:940 |  |  |
| `crest-ring` | viewer.css:604 |  |  |
| `crest-star` | viewer.css:620 viewer.css:941 |  |  |
| `datum` | viewer.css:199 viewer.css:206 viewer.css:207 viewer.css:208 viewer.css:209 viewer.css:210 …+4 |  |  |
| `dock-actions` | viewer.css:856 viewer.css:990 |  |  |
| `dock-btn` | viewer.css:867 viewer.css:882 viewer.css:883 viewer.css:891 viewer.css:892 viewer.css:991 …+2 |  |  |
| `drag-hint` | viewer.css:694 viewer.css:952 |  |  |
| `empty` | gallery.css:63 |  | download-print-art.mjs:20 gallery.js:57 |
| `eyebrow` | gallery.css:22 | gallery.html:12 |  |
| `facts` | viewer.css:804 viewer.css:805 viewer.css:806 viewer.css:807 viewer.css:970 viewer.css:971 …+2 |  |  |
| `filters` | gallery.css:25 gallery.css:67 | gallery.html:16 |  |
| `floor-shadow` | viewer.css:214 viewer.css:923 |  |  |
| `foil` | viewer.css:446 viewer.css:469 |  | render.js:16 |
| `front` | viewer.css:268 viewer.css:471 |  | render.js:16 |
| `front-barcode` | viewer.css:427 viewer.css:1014 |  | render.js:16 |
| `front-bg` | viewer.css:269 |  | render.js:16 |
| `front-emblem` | viewer.css:287 viewer.css:1003 |  | render.js:16 |
| `front-footer` | viewer.css:413 viewer.css:1011 |  | render.js:16 |
| `front-grid` | viewer.css:276 |  | render.js:16 |
| `front-hero` | render.css:35 render.css:44 viewer.css:298 viewer.css:308 |  | render.js:16 |
| `front-limit` | viewer.css:434 viewer.css:435 viewer.css:1015 |  | render.js:16 |
| `front-mark` | viewer.css:445 viewer.css:932 |  |  |
| `front-name-en` | viewer.css:412 viewer.css:1010 |  | render.js:16 |
| `front-rarity` | render.css:49 render.css:54 render.css:59 render.css:64 viewer.css:356 viewer.css:374 …+2 |  | render.js:16 |
| `front-rim` | viewer.css:436 viewer.css:931 |  | render.js:16 |
| `front-serial` | viewer.css:425 viewer.css:426 viewer.css:1012 viewer.css:1013 |  | render.js:16 |
| `front-side-title` | viewer.css:344 viewer.css:1002 |  | render.js:16 |
| `front-stage` | viewer.css:387 viewer.css:395 viewer.css:1007 viewer.css:1008 |  | render.js:16 |
| `front-titleplate` | render.css:32 viewer.css:375 viewer.css:386 viewer.css:402 viewer.css:1006 viewer.css:1009 |  | render.js:16 |
| `front-topline` | viewer.css:329 viewer.css:343 viewer.css:1001 |  | render.js:16 |
| `front-veil` | viewer.css:315 |  | render.js:16 |
| `gallery-grid` | gallery.css:38 gallery.css:69 | gallery.html:33 |  |
| `gallery-head` | gallery.css:13 gallery.css:66 | gallery.html:10 |  |
| `glare` | viewer.css:458 viewer.css:470 viewer.css:471 |  | render.js:16 |
| `grain` | viewer.css:46 |  |  |
| `head-center` | viewer.css:98 viewer.css:111 viewer.css:901 viewer.css:903 |  |  |
| `head-kicker` | viewer.css:110 viewer.css:902 |  |  |
| `head-right` | viewer.css:112 |  |  |
| `hint-dot` | viewer.css:718 |  |  |
| `info-badges` | viewer.css:764 viewer.css:962 |  |  |
| `info-foot` | viewer.css:841 viewer.css:982 viewer.css:1019 |  |  |
| `info-note` | viewer.css:844 viewer.css:984 viewer.css:1020 |  |  |
| `info-panel` | viewer.css:721 viewer.css:734 viewer.css:743 viewer.css:782 viewer.css:953 viewer.css:959 …+2 |  |  |
| `info-rule` | viewer.css:803 viewer.css:969 viewer.css:1017 |  |  |
| `info-topline` | viewer.css:753 viewer.css:763 viewer.css:961 |  |  |
| `lanyard` | viewer.css:478 viewer.css:933 viewer.css:997 |  |  |
| `lanyard-clip` | viewer.css:508 viewer.css:520 viewer.css:935 viewer.css:936 viewer.css:999 viewer.css:1000 |  |  |
| `lanyard-strap` | viewer.css:488 viewer.css:501 viewer.css:934 viewer.css:998 |  |  |
| `meta` | gallery.css:60 gallery.css:61 gallery.css:62 |  | gallery.js:49 |
| `mouse-mark` | viewer.css:708 |  |  |
| `name-en` | viewer.css:792 viewer.css:966 |  |  |
| `pass-card` | render.css:23 viewer.css:240 viewer.css:251 |  | render.js:16 |
| `pool-line` | viewer.css:793 viewer.css:802 viewer.css:967 viewer.css:968 viewer.css:1016 |  |  |
| `rarity-badge` | viewer.css:765 viewer.css:779 viewer.css:780 viewer.css:963 viewer.css:964 |  |  |
| `rarity-common` | render.css:49 |  |  |
| `rarity-epic` | render.css:59 |  |  |
| `rarity-legendary` | render.css:64 |  |  |
| `rarity-rare` | render.css:54 |  |  |
| `render-card` | render.css:17 render.css:23 render.css:29 render.css:32 render.css:35 render.css:44 …+4 |  | render-cards-fast.mjs:55 render-cards-print.mjs:34 render-cards-skip.mjs:37 render-cards.mjs:56 render-print-sheets.mjs:17 render.js:16 …+2 |
| `render-grid` | render-print-sheet.html:10 render.css:11 | render-local.html:11 render-print-sheet.html:14 render-print.html:11 render.html:11 |  |
| `result-count` | viewer.css:113 viewer.css:114 viewer.css:904 |  |  |
| `rig` | viewer.css:229 viewer.css:239 viewer.css:241 viewer.css:924 viewer.css:928 viewer.css:929 |  |  |
| `ring-one` | viewer.css:186 viewer.css:919 |  |  |
| `ring-two` | viewer.css:187 viewer.css:920 |  |  |
| `stage` | viewer.css:139 viewer.css:912 |  | gallery.js:15 gallery.js:49 render-cards-fast.mjs:24 render-cards-print.mjs:16 render-cards-skip.mjs:16 render-cards.mjs:23 …+4 |
| `stage-badge` | viewer.css:765 viewer.css:780 viewer.css:781 viewer.css:963 viewer.css:964 |  |  |
| `stage-beam` | viewer.css:188 viewer.css:921 |  |  |
| `stage-halo` | viewer.css:160 viewer.css:475 viewer.css:918 |  |  |
| `stage-ring` | viewer.css:174 viewer.css:186 viewer.css:187 viewer.css:919 viewer.css:920 |  |  |
| `stage-serial` | viewer.css:148 viewer.css:917 |  |  |
| `state-chip` | viewer.css:683 viewer.css:951 |  |  |
| `sub` | gallery.css:24 | gallery.html:14 |  |
| `unlock-chip` | viewer.css:842 viewer.css:843 viewer.css:983 |  |  |
| `viewer` | viewer.css:22 |  |  |
| `viewer-body` | viewer.css:130 viewer.css:906 |  |  |
| `viewer-head` | viewer.css:61 viewer.css:74 viewer.css:897 viewer.css:898 |  |  |
| `wear-block` | viewer.css:808 viewer.css:973 |  |  |
| `wear-head` | viewer.css:809 viewer.css:810 viewer.css:811 viewer.css:812 viewer.css:974 viewer.css:975 …+2 |  |  |
| `wear-range` | viewer.css:839 viewer.css:840 viewer.css:980 viewer.css:981 |  |  |
| `wear-track` | viewer.css:813 viewer.css:821 viewer.css:830 viewer.css:978 viewer.css:979 |  |  |

## `design/card3d`（91 个 class）

- 只在 CSS 中出现、HTML/JS 里没找到同名词的（0）：无
- 在 HTML/JS 中出现但没有任何 CSS 规则的（0）：无

| class | CSS 规则 | HTML | JS |
|---|---|---|---|
| `active` | viewer.css:891 viewer.css:892 |  | index.html:165 |
| `back` | viewer.css:533 viewer.css:548 | index.html:75 | index.html:164 |
| `back-barcode` | viewer.css:670 viewer.css:950 | index.html:89 |  |
| `back-bottom` | viewer.css:649 viewer.css:945 | index.html:86 |  |
| `back-brand` | viewer.css:621 viewer.css:632 viewer.css:942 viewer.css:943 | index.html:84 |  |
| `back-chevron` | viewer.css:97 viewer.css:900 | index.html:18 |  |
| `back-crest` | viewer.css:593 viewer.css:939 | index.html:79 |  |
| `back-foil` | viewer.css:446 viewer.css:469 viewer.css:679 | index.html:91 |  |
| `back-glare` | viewer.css:458 viewer.css:470 viewer.css:680 | index.html:92 |  |
| `back-holo` | viewer.css:661 viewer.css:669 viewer.css:948 viewer.css:949 | index.html:88 |  |
| `back-link` | viewer.css:82 viewer.css:97 viewer.css:899 viewer.css:900 | index.html:17 |  |
| `back-pattern` | viewer.css:539 | index.html:76 |  |
| `back-serial` | viewer.css:659 viewer.css:660 viewer.css:946 viewer.css:947 | index.html:87 |  |
| `back-slot` | viewer.css:558 viewer.css:571 viewer.css:937 | index.html:77 |  |
| `back-subline` | viewer.css:639 viewer.css:944 | index.html:85 |  |
| `back-topline` | viewer.css:582 viewer.css:592 viewer.css:938 | index.html:78 |  |
| `backdrop` | viewer.css:25 | index.html:11 index.html:12 |  |
| `backdrop-desktop` | viewer.css:895 | index.html:11 |  |
| `backdrop-mobile` | viewer.css:35 viewer.css:896 | index.html:12 |  |
| `backdrop-tint` | viewer.css:36 | index.html:13 |  |
| `card-edge` | viewer.css:242 | index.html:46 |  |
| `card-face` | viewer.css:258 viewer.css:930 | index.html:48 index.html:75 |  |
| `close-button` | viewer.css:115 viewer.css:905 | index.html:26 |  |
| `control-dock` | viewer.css:847 viewer.css:985 | index.html:133 |  |
| `crest-inner` | viewer.css:609 viewer.css:940 | index.html:81 |  |
| `crest-ring` | viewer.css:604 | index.html:80 |  |
| `crest-star` | viewer.css:620 viewer.css:941 | index.html:82 |  |
| `datum` | viewer.css:199 viewer.css:206 viewer.css:207 viewer.css:208 viewer.css:209 viewer.css:210 …+4 | index.html:37 |  |
| `dock-actions` | viewer.css:856 viewer.css:990 | index.html:134 |  |
| `dock-btn` | viewer.css:867 viewer.css:882 viewer.css:883 viewer.css:891 viewer.css:892 viewer.css:991 …+2 | index.html:135 index.html:139 index.html:143 | index.html:163 |
| `drag-hint` | viewer.css:694 viewer.css:952 | index.html:98 |  |
| `facts` | viewer.css:804 viewer.css:805 viewer.css:806 viewer.css:807 viewer.css:970 viewer.css:971 …+2 | index.html:113 |  |
| `floor-shadow` | viewer.css:214 viewer.css:923 | index.html:38 |  |
| `foil` | viewer.css:446 viewer.css:469 | index.html:70 |  |
| `front` | viewer.css:268 viewer.css:471 | index.html:48 | index.html:153 |
| `front-barcode` | viewer.css:427 viewer.css:1014 | index.html:66 |  |
| `front-bg` | viewer.css:269 | index.html:49 |  |
| `front-emblem` | viewer.css:287 viewer.css:1003 | index.html:51 |  |
| `front-footer` | viewer.css:413 viewer.css:1011 | index.html:64 |  |
| `front-grid` | viewer.css:276 | index.html:50 |  |
| `front-hero` | viewer.css:298 viewer.css:308 | index.html:52 |  |
| `front-limit` | viewer.css:434 viewer.css:435 viewer.css:1015 | index.html:67 |  |
| `front-mark` | viewer.css:445 viewer.css:932 | index.html:72 |  |
| `front-name-en` | viewer.css:412 viewer.css:1010 | index.html:62 |  |
| `front-rarity` | viewer.css:356 viewer.css:374 viewer.css:1004 viewer.css:1005 | index.html:58 |  |
| `front-rim` | viewer.css:436 viewer.css:931 | index.html:69 |  |
| `front-serial` | viewer.css:425 viewer.css:426 viewer.css:1012 viewer.css:1013 | index.html:65 |  |
| `front-side-title` | viewer.css:344 viewer.css:1002 | index.html:57 |  |
| `front-stage` | viewer.css:387 viewer.css:395 viewer.css:1007 viewer.css:1008 | index.html:60 |  |
| `front-titleplate` | viewer.css:375 viewer.css:386 viewer.css:402 viewer.css:1006 viewer.css:1009 | index.html:59 |  |
| `front-topline` | viewer.css:329 viewer.css:343 viewer.css:1001 | index.html:56 |  |
| `front-veil` | viewer.css:315 | index.html:55 |  |
| `glare` | viewer.css:458 viewer.css:470 viewer.css:471 | index.html:71 |  |
| `grain` | viewer.css:46 | index.html:14 |  |
| `head-center` | viewer.css:98 viewer.css:111 viewer.css:901 viewer.css:903 | index.html:20 |  |
| `head-kicker` | viewer.css:110 viewer.css:902 | index.html:21 |  |
| `head-right` | viewer.css:112 | index.html:24 |  |
| `hint-dot` | viewer.css:718 | index.html:98 |  |
| `info-badges` | viewer.css:764 viewer.css:962 | index.html:103 |  |
| `info-foot` | viewer.css:841 viewer.css:982 viewer.css:1019 | index.html:126 |  |
| `info-note` | viewer.css:844 viewer.css:984 viewer.css:1020 | index.html:128 |  |
| `info-panel` | viewer.css:721 viewer.css:734 viewer.css:743 viewer.css:782 viewer.css:953 viewer.css:959 …+2 | index.html:101 |  |
| `info-rule` | viewer.css:803 viewer.css:969 viewer.css:1017 | index.html:111 |  |
| `info-topline` | viewer.css:753 viewer.css:763 viewer.css:961 | index.html:102 |  |
| `lanyard` | viewer.css:478 viewer.css:933 viewer.css:997 | index.html:41 |  |
| `lanyard-clip` | viewer.css:508 viewer.css:520 viewer.css:935 viewer.css:936 viewer.css:999 viewer.css:1000 | index.html:43 |  |
| `lanyard-strap` | viewer.css:488 viewer.css:501 viewer.css:934 viewer.css:998 | index.html:42 |  |
| `mouse-mark` | viewer.css:708 | index.html:98 |  |
| `name-en` | viewer.css:792 viewer.css:966 | index.html:108 |  |
| `pass-card` | viewer.css:240 viewer.css:251 | index.html:47 |  |
| `pool-line` | viewer.css:793 viewer.css:802 viewer.css:967 viewer.css:968 viewer.css:1016 | index.html:109 |  |
| `rarity-badge` | viewer.css:765 viewer.css:779 viewer.css:780 viewer.css:963 viewer.css:964 | index.html:104 |  |
| `result-count` | viewer.css:113 viewer.css:114 viewer.css:904 | index.html:25 |  |
| `rig` | viewer.css:229 viewer.css:239 viewer.css:241 viewer.css:924 viewer.css:928 viewer.css:929 | index.html:40 |  |
| `ring-one` | viewer.css:186 viewer.css:919 | index.html:34 |  |
| `ring-two` | viewer.css:187 viewer.css:920 | index.html:35 |  |
| `stage` | viewer.css:139 viewer.css:912 | index.html:31 |  |
| `stage-badge` | viewer.css:765 viewer.css:780 viewer.css:781 viewer.css:963 viewer.css:964 | index.html:105 |  |
| `stage-beam` | viewer.css:188 viewer.css:921 | index.html:36 |  |
| `stage-halo` | viewer.css:160 viewer.css:475 viewer.css:918 | index.html:33 |  |
| `stage-ring` | viewer.css:174 viewer.css:186 viewer.css:187 viewer.css:919 viewer.css:920 | index.html:34 index.html:35 |  |
| `stage-serial` | viewer.css:148 viewer.css:917 | index.html:32 |  |
| `state-chip` | viewer.css:683 viewer.css:951 | index.html:97 |  |
| `unlock-chip` | viewer.css:842 viewer.css:843 viewer.css:983 | index.html:127 |  |
| `viewer` | viewer.css:22 | index.html:10 |  |
| `viewer-body` | viewer.css:130 viewer.css:906 | index.html:30 |  |
| `viewer-head` | viewer.css:61 viewer.css:74 viewer.css:897 viewer.css:898 | index.html:16 |  |
| `wear-block` | viewer.css:808 viewer.css:973 | index.html:120 |  |
| `wear-head` | viewer.css:809 viewer.css:810 viewer.css:811 viewer.css:812 viewer.css:974 viewer.css:975 …+2 | index.html:121 |  |
| `wear-range` | viewer.css:839 viewer.css:840 viewer.css:980 viewer.css:981 | index.html:123 |  |
| `wear-track` | viewer.css:813 viewer.css:821 viewer.css:830 viewer.css:978 viewer.css:979 | index.html:122 |  |

## CSS 自定义属性（变量）

| 变量 | 定义（文件:行 @选择器） | 被 var() 使用次数 |
|---|---|---|
| `--accent` | style.css:11 @`:root`<br>style.css:46 @`body`<br>style.css:604 @`body.theme-dark` | 49 |
| `--accent-ink` | style.css:12 @`:root`<br>style.css:47 @`body`<br>style.css:605 @`body.theme-dark` | 7 |
| `--amber` | base.css:18 @`:root` | 2 |
| `--art` | **未定义** | 1 |
| `--back` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--backdrop` | style.css:20 @`:root`<br>style.css:55 @`body`<br>style.css:613 @`body.theme-dark` | 3 |
| `--badge` | **未定义** | 1 |
| `--bg` | gallery.css:2 @`:root`<br>base.css:2 @`:root`<br>style.css:3 @`:root`<br>style.css:38 @`body`<br>style.css:596 @`body.theme-dark` | 9 |
| `--bg-2` | base.css:3 @`:root` | 0 |
| `--bg-3` | base.css:4 @`:root` | 0 |
| `--blue` | viewer.css:15 @`:root`<br>viewer.css:15 @`:root` | 0 |
| `--btn-bg` | style.css:15 @`:root`<br>style.css:50 @`body`<br>style.css:608 @`body.theme-dark` | 5 |
| `--btn-border` | style.css:17 @`:root`<br>style.css:52 @`body`<br>style.css:610 @`body.theme-dark` | 9 |
| `--btn-hover` | style.css:16 @`:root`<br>style.css:51 @`body`<br>style.css:609 @`body.theme-dark` | 8 |
| `--btn-text` | style.css:18 @`:root`<br>style.css:53 @`body`<br>style.css:611 @`body.theme-dark` | 1 |
| `--coat` | draw.css:22 @`.draw-pool`<br>ui.css:270 @`.guide-slide`<br>ui.css:283 @`.guide-slide:nth-child(2)`<br>ui.css:284 @`.guide-slide:nth-child(3)`<br>ui.css:285 @`.guide-slide:nth-child(4)`<br>…共 6 处 | 3 |
| `--cols` | reveal.css:106 @`.rv-wall`<br>reveal.css:126 @`.rv-wall.few`<br>reveal.css:127 @`.rv-wall.one`<br>reveal.css:129 @`.rv-wall`<br>reveal.css:130 @`.rv-wall.few` | 4 |
| `--creature-bg` | **未定义** | 2 |
| `--creature-ink` | **未定义** | 1 |
| `--danger` | style.css:13 @`:root`<br>style.css:48 @`body`<br>style.css:606 @`body.theme-dark` | 19 |
| `--display` | style.css:30 @`:root` | 12 |
| `--done` | **未定义** | 6 |
| `--down` | **未定义** | 1 |
| `--faint` | viewer.css:7 @`:root`<br>viewer.css:7 @`:root`<br>showcase.css:7 @`:root`<br>style.css:10 @`:root`<br>style.css:45 @`body`<br>…共 6 处 | 23 |
| `--fall` | ui.css:323 @`body.game-open`<br>ui.css:324 @`body.game-open.theme-dark` | 1 |
| `--field-bg` | style.css:14 @`:root`<br>style.css:49 @`body`<br>style.css:607 @`body.theme-dark` | 28 |
| `--flat` | **未定义** | 1 |
| `--foil` | style.css:29 @`:root` | 5 |
| `--fs-far` | farm.css:3 @`.farm-view`<br>farm.css:14 @`.theme-dark .farm-view` | 1 |
| `--fs-grass` | farm.css:3 @`.farm-view`<br>farm.css:14 @`.theme-dark .farm-view` | 4 |
| `--fs-grass-2` | farm.css:3 @`.farm-view`<br>farm.css:14 @`.theme-dark .farm-view` | 3 |
| `--fs-leaf` | farm.css:4 @`.farm-view`<br>farm.css:15 @`.theme-dark .farm-view` | 4 |
| `--fs-near` | farm.css:3 @`.farm-view`<br>farm.css:14 @`.theme-dark .farm-view` | 1 |
| `--fs-pill` | farm.css:5 @`.farm-view`<br>farm.css:16 @`.theme-dark .farm-view` | 2 |
| `--fs-ridge` | farm.css:4 @`.farm-view`<br>farm.css:15 @`.theme-dark .farm-view` | 3 |
| `--fs-roof` | farm.css:4 @`.farm-view`<br>farm.css:15 @`.theme-dark .farm-view` | 1 |
| `--fs-side` | farm.css:4 @`.farm-view`<br>farm.css:15 @`.theme-dark .farm-view` | 8 |
| `--fs-side-2` | farm.css:4 @`.farm-view`<br>farm.css:15 @`.theme-dark .farm-view` | 0 |
| `--fs-sky-1` | farm.css:3 @`.farm-view`<br>farm.css:14 @`.theme-dark .farm-view` | 3 |
| `--fs-sky-2` | farm.css:3 @`.farm-view`<br>farm.css:14 @`.theme-dark .farm-view` | 3 |
| `--fs-soil` | farm.css:4 @`.farm-view`<br>farm.css:15 @`.theme-dark .farm-view` | 2 |
| `--fs-sun` | farm.css:5 @`.farm-view`<br>farm.css:16 @`.theme-dark .farm-view` | 1 |
| `--fs-wood` | farm.css:4 @`.farm-view`<br>farm.css:15 @`.theme-dark .farm-view` | 2 |
| `--g` | reveal.css:18 @`.rv .r-common`<br>reveal.css:19 @`.rv .r-rare`<br>reveal.css:20 @`.rv .r-epic`<br>reveal.css:21 @`.rv .r-legendary`<br>reveal.css:22 @`.rv .r-ultimate`<br>…共 6 处 | 14 |
| `--glow` | style.css:821 @`.showcase-panel` | 3 |
| `--go` | ui.css:226 @`html[data-go]`<br>ui.css:227 @`html[data-go="next"]`<br>ui.css:228 @`html[data-go="prev"]` | 2 |
| `--gold` | gallery.css:5 @`:root`<br>viewer.css:8 @`:root`<br>viewer.css:8 @`:root`<br>base.css:13 @`:root`<br>showcase.css:8 @`:root` | 51 |
| `--gold-2` | base.css:14 @`:root` | 2 |
| `--gold-ink` | viewer.css:10 @`:root`<br>viewer.css:10 @`:root` | 1 |
| `--gold-soft` | viewer.css:9 @`:root`<br>viewer.css:9 @`:root` | 4 |
| `--green` | base.css:15 @`:root` | 3 |
| `--green-2` | base.css:16 @`:root` | 0 |
| `--grow` | farm.css:205 @`.fm-fish`<br>farm.css:207 @`.pond.ready .fm-fish` | 1 |
| `--gx` | reveal.css:109 @`.rv-wall`<br>reveal.css:126 @`.rv-wall.few`<br>reveal.css:129 @`.rv-wall` | 3 |
| `--gy` | reveal.css:110 @`.rv-wall`<br>reveal.css:126 @`.rv-wall.few`<br>reveal.css:129 @`.rv-wall`<br>reveal.css:130 @`.rv-wall.few` | 2 |
| `--h` | ui.css:88 @`.entry-fan`<br>ui.css:136 @`.entry-fan` | 6 |
| `--hi` | reveal.css:82 @`.rv-aura::before` | 1 |
| `--holo` | viewer.css:13 @`:root`<br>viewer.css:13 @`:root` | 0 |
| `--holo-pink` | viewer.css:14 @`:root`<br>viewer.css:14 @`:root` | 0 |
| `--ink` | offline.html:8 @`:root`<br>offline.html:9 @`:root`<br>viewer.css:2 @`:root`<br>viewer.css:2 @`:root`<br>base.css:9 @`:root`<br>…共 6 处 | 7 |
| `--ink-2` | base.css:10 @`:root` | 4 |
| `--k` | reveal.css:74 @`.rv-aura.r-common`<br>reveal.css:75 @`.rv-aura.r-rare`<br>reveal.css:76 @`.rv-aura.r-epic`<br>reveal.css:77 @`.rv-aura.r-legendary`<br>reveal.css:78 @`.rv-aura.r-ultimate` | 2 |
| `--key` | **未定义** | 1 |
| `--line` | gallery.css:4 @`:root`<br>viewer.css:11 @`:root`<br>viewer.css:11 @`:root`<br>base.css:7 @`:root`<br>showcase.css:9 @`:root`<br>…共 8 处 | 49 |
| `--line-soft` | viewer.css:12 @`:root`<br>viewer.css:12 @`:root`<br>style.css:7 @`:root`<br>style.css:42 @`body`<br>style.css:600 @`body.theme-dark` | 31 |
| `--line-strong` | base.css:8 @`:root` | 1 |
| `--lo` | reveal.css:83 @`.rv-aura::before` | 1 |
| `--long` | **未定义** | 2 |
| `--main` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--mk-down` | market.css:6 @`.market-view`<br>market.css:21 @`body.game-open.theme-dark .ma…` | 6 |
| `--mk-line-1` | market.css:7 @`.market-view`<br>market.css:22 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-line-2` | market.css:8 @`.market-view`<br>market.css:23 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-line-3` | market.css:9 @`.market-view`<br>market.css:24 @`body.game-open.theme-dark .ma…` | 0 |
| `--mk-up` | market.css:5 @`.market-view`<br>market.css:20 @`body.game-open.theme-dark .ma…` | 6 |
| `--muted` | gallery.css:7 @`:root`<br>viewer.css:6 @`:root`<br>viewer.css:6 @`:root`<br>base.css:11 @`:root`<br>showcase.css:6 @`:root`<br>…共 8 处 | 102 |
| `--muted-2` | base.css:12 @`:root` | 7 |
| `--n` | **未定义** | 5 |
| `--name` | reveal.css:111 @`.rv-wall`<br>reveal.css:126 @`.rv-wall.few`<br>reveal.css:127 @`.rv-wall.one` | 2 |
| `--navy` | viewer.css:3 @`:root`<br>viewer.css:3 @`:root` | 0 |
| `--on` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--pack` | **未定义** | 1 |
| `--panel` | gallery.css:3 @`:root`<br>viewer.css:4 @`:root`<br>viewer.css:4 @`:root`<br>base.css:5 @`:root`<br>showcase.css:4 @`:root`<br>…共 8 处 | 32 |
| `--panel-2` | base.css:6 @`:root`<br>style.css:5 @`:root`<br>style.css:40 @`body`<br>style.css:598 @`body.theme-dark` | 3 |
| `--paper` | gallery.css:6 @`:root`<br>viewer.css:5 @`:root`<br>viewer.css:5 @`:root` | 4 |
| `--prism` | ui.css:412 @`.prism`<br>ui.css:417 @`.theme-dark .prism` | 1 |
| `--px` | reveal.css:108 @`.rv-wall`<br>reveal.css:129 @`.rv-wall` | 1 |
| `--radius` | base.css:25 @`:root` | 1 |
| `--radius-sm` | base.css:26 @`:root` | 2 |
| `--rail-w` | base.css:24 @`:root`<br>responsive.css:13 @`:root` | 2 |
| `--rarity-ink` | ui.css:408 @`.r-rare`<br>ui.css:409 @`.r-epic`<br>ui.css:410 @`.r-legendary`<br>ui.css:411 @`.r-ultimate`<br>ui.css:412 @`.prism`<br>…共 10 处 | 2 |
| `--rarity-line` | ui.css:344 @`.r-rare`<br>ui.css:345 @`.r-epic`<br>ui.css:346 @`.r-legendary`<br>ui.css:347 @`.r-ultimate`<br>ui.css:348 @`.prism` | 8 |
| `--rays` | **未定义** | 2 |
| `--red` | base.css:20 @`:root` | 0 |
| `--rise` | ui.css:323 @`body.game-open`<br>ui.css:324 @`body.game-open.theme-dark` | 1 |
| `--rows` | reveal.css:107 @`.rv-wall`<br>reveal.css:126 @`.rv-wall.few`<br>reveal.css:127 @`.rv-wall.one`<br>reveal.css:129 @`.rv-wall`<br>reveal.css:130 @`.rv-wall.few` | 2 |
| `--run` | **未定义** | 2 |
| `--rust` | base.css:19 @`:root` | 0 |
| `--sans` | base.css:21 @`:root` | 11 |
| `--seal` | style.css:32 @`:root` | 6 |
| `--seal-ink` | style.css:33 @`:root` | 5 |
| `--serif` | base.css:22 @`:root`<br>style.css:31 @`:root` | 30 |
| `--shadow` | base.css:27 @`:root`<br>style.css:19 @`:root`<br>style.css:54 @`body`<br>style.css:612 @`body.theme-dark` | 7 |
| `--soft` | offline.html:8 @`:root`<br>offline.html:9 @`:root` | 1 |
| `--t` | reveal.css:74 @`.rv-aura.r-common`<br>reveal.css:75 @`.rv-aura.r-rare`<br>reveal.css:76 @`.rv-aura.r-epic`<br>reveal.css:77 @`.rv-aura.r-legendary`<br>reveal.css:78 @`.rv-aura.r-ultimate` | 1 |
| `--tab-h` | ui.css:30 @`:root`<br>ui.css:194 @`:root`<br>ui.css:215 @`:root` | 3 |
| `--teal` | base.css:17 @`:root` | 0 |
| `--text` | showcase.css:5 @`:root`<br>style.css:8 @`:root`<br>style.css:43 @`body`<br>style.css:601 @`body.theme-dark` | 65 |
| `--tier` | **未定义** | 4 |
| `--toast-bg` | style.css:21 @`:root`<br>style.css:56 @`body`<br>style.css:614 @`body.theme-dark` | 1 |
| `--toast-border` | style.css:22 @`:root`<br>style.css:57 @`body`<br>style.css:615 @`body.theme-dark` | 1 |
| `--toast-error-border` | style.css:26 @`:root`<br>style.css:61 @`body`<br>style.css:619 @`body.theme-dark` | 1 |
| `--toast-error-text` | style.css:27 @`:root`<br>style.css:62 @`body`<br>style.css:620 @`body.theme-dark` | 1 |
| `--toast-success-border` | style.css:24 @`:root`<br>style.css:59 @`body`<br>style.css:617 @`body.theme-dark` | 1 |
| `--toast-success-text` | style.css:25 @`:root`<br>style.css:60 @`body`<br>style.css:618 @`body.theme-dark` | 1 |
| `--toast-text` | style.css:23 @`:root`<br>style.css:58 @`body`<br>style.css:616 @`body.theme-dark` | 1 |
| `--token-bg` | **未定义** | 2 |
| `--tone` | overview.css:242 @`.tone-farm`<br>overview.css:243 @`.tone-ranch`<br>overview.css:244 @`.tone-pond`<br>overview.css:245 @`.tone-inn`<br>market.css:103 @`.mk-symbol[data-tone="up"]`<br>…共 7 处 | 10 |
| `--tone-line` | overview.css:242 @`.tone-farm`<br>overview.css:243 @`.tone-ranch`<br>overview.css:244 @`.tone-pond`<br>overview.css:245 @`.tone-inn` | 2 |
| `--tone-soft` | overview.css:242 @`.tone-farm`<br>overview.css:243 @`.tone-ranch`<br>overview.css:244 @`.tone-pond`<br>overview.css:245 @`.tone-inn` | 2 |
| `--topbar-h` | base.css:23 @`:root`<br>responsive.css:13 @`:root` | 6 |
| `--up` | **未定义** | 1 |
| `--w` | reveal.css:113 @`.rv-wall` | 16 |
| `--water-1` | farm.css:182 @`.fm-water`<br>farm.css:183 @`.theme-dark .fm-water`<br>farm.css:184 @`.fm-water.murky`<br>farm.css:185 @`.theme-dark .fm-water.murky` | 1 |
| `--water-2` | farm.css:182 @`.fm-water`<br>farm.css:183 @`.theme-dark .fm-water`<br>farm.css:184 @`.fm-water.murky`<br>farm.css:185 @`.theme-dark .fm-water.murky` | 2 |
| `--x` | **未定义** | 1 |
| `--y` | **未定义** | 1 |
| `--zoom` | ui.css:226 @`html[data-go]`<br>ui.css:229 @`html[data-go="in"]`<br>ui.css:230 @`html[data-go="out"]` | 1 |

## 动画

| @keyframes | 定义 | 被使用（选择器@位置） |
|---|---|---|
| `cv-in` | card-viewer.css:114 | `.cv`@card-viewer.css:14<br>`.cv-share`@card-viewer.css:70 |
| `cv-pop` | card-viewer.css:115 | `.cv-share-view canvas`@card-viewer.css:73 |
| `cv-hint` | card-viewer.css:116 | `.cv-hint`@card-viewer.css:31 |
| `fm-sway` | farm.css:291 | `.fm-leaf`@farm.css:89 |
| `fm-ripe` | farm.css:292 | `.fm-ripe img`@farm.css:92 |
| `fm-bob` | farm.css:293 | `.fm-drop`@farm.css:179 |
| `fm-float` | farm.css:294 | `.fm-float`@farm.css:102 |
| `fm-graze` | farm.css:295 | `.fm-animal`@farm.css:177<br>`.guest.eating .fm-seat > img`@farm.css:215 |
| `fm-rise` | farm.css:296 | `.fs-bubble circle`@farm.css:202 |
| `fm-swim` | farm.css:297 | `.fm-fish`@farm.css:205 |
| `fadeIn` | base.css:577 | `.scrim`@base.css:496 |
| `sheetIn` | base.css:578 | `.sheet`@base.css:512 |
| `dialogIn` | base.css:579 | `.dialog`@base.css:542 |
| `toastIn` | base.css:580 | `.toast`@base.css:573 |
| `toastOut` | base.css:581 | `.toast.is-out`@base.css:575 |
| `dotPulse` | inn.css:268 | `.guest-dots i`@inn.css:172 |
| `fishFloat` | pond.css:179 | `.school-fish`@pond.css:105 |
| `mk-flash` | market.css:354 | `.mk-flash.on`@market.css:353 |
| `rv-in` | reveal.css:53 | `.rv`@reveal.css:16 |
| `rv-swipe` | reveal.css:102 | `.rv-hint i`@reveal.css:100 |
| `hb-pulse` | reveal.css:167 | `.rv-aura::before`@reveal.css:87 |
| `hb-spin` | reveal.css:168 | `:is(.rv-aura.r-legendary, .rv-aura.r-ul…`@reveal.css:89<br>`.spot-card:is(.r-legendary, .r-ultimate…`@reveal.css:162 |
| `hb-rise` | reveal.css:169 | `.opened .hb-face`@reveal.css:150 |
| `hb-pop` | reveal.css:170 | `.rv-track .on`@reveal.css:60<br>`.spot-card`@reveal.css:159 |
| `hb-strip` | reveal.css:171 | `.opened .hb-pack i:first-child`@reveal.css:153 |
| `hb-drop` | reveal.css:172 | `.opened .hb-pack`@reveal.css:152 |
| `theme-wash` | style.css:478 | `.theme-wash.active`@style.css:476 |
| `theme-pan` | style.css:483 | `.theme-wash.active`@style.css:476 |
| `confirmIn` | style.css:744 | `.draw-confirm-card`@draw.css:103 |
| `fan-out` | ui.css:105 | `.entry-fan i`@ui.css:101 |
| `fan-breathe` | ui.css:106 | `.entry-fan i`@ui.css:101 |
| `tab-pop` | ui.css:174 | `.tab-link.active .icon`@ui.css:173 |
| `toast-in` | ui.css:223 | `.toast`@ui.css:222 |
| `page-out` | ui.css:238 | `html[data-go]::view-transition-old(page)`@ui.css:236 |
| `page-in` | ui.css:239 | `html[data-go]::view-transition-new(page)`@ui.css:237<br>`html[data-go] .content > .view`@ui.css:241 |
| `tile-sweep` | ui.css:430 | `.pass-tile:is(.r-epic, .r-legendary, .r…`@ui.css:422 |

## 媒体查询断点

| 文件 | 条件 | 次数 | 行 |
|---|---|---|---|
| `offline.html` | `@media (prefers-color-scheme: dark)` | 1 | 9 |
| `gallery.css` | `@media (max-width: 700px)` | 1 | 64 |
| `viewer.css` | `@media (max-width: 700px)` | 2 | 894 996 |
| `viewer.css` | `@media (max-width: 700px)` | 2 | 894 996 |
| `card-viewer.css` | `@media (min-width: 900px)` | 1 | 84 |
| `card-viewer.css` | `@media (max-width: 899px) and (max-height: 520px)` | 1 | 94 |
| `card-viewer.css` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 | 101 |
| `card-viewer.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 108 |
| `draw.css` | `@media (max-width: 1000px)` | 1 | 116 |
| `draw.css` | `@media (max-width: 760px)` | 1 | 130 |
| `draw.css` | `@media (max-width: 370px)` | 1 | 142 |
| `draw.css` | `@media (max-width: 1000px) and (max-height: 700px)` | 1 | 147 |
| `draw.css` | `@media (max-height: 560px)` | 1 | 152 |
| `draw.css` | `@media (max-height: 420px)` | 1 | 170 |
| `farm.css` | `@media (max-width: 1000px)` | 1 | 259 |
| `farm.css` | `@media (max-width: 760px)` | 1 | 262 |
| `farm.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 298 |
| `base.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 609 |
| `farm-compact.css` | `@media (max-width: 820px)` | 1 | 5 |
| `farm-compact.css` | `@media (max-width: 480px)` | 1 | 45 |
| `friends.css` | `@media (max-width: 1100px)` | 1 | 242 |
| `friends.css` | `@media (max-width: 820px)` | 1 | 247 |
| `friends.css` | `@media (max-width: 480px)` | 1 | 265 |
| `process.css` | `@media (max-width: 960px)` | 1 | 72 |
| `ranch.css` | `@media (max-width: 1280px)` | 1 | 271 |
| `ranch.css` | `@media (max-width: 960px)` | 1 | 272 |
| `responsive.css` | `@media (max-width: 1260px)` | 1 | 1 |
| `responsive.css` | `@media (max-width: 1100px)` | 1 | 6 |
| `responsive.css` | `@media (max-width: 960px)` | 2 | 12 194 |
| `responsive.css` | `@media (max-width: 720px)` | 3 | 54 199 222 |
| `responsive.css` | `@media (max-width: 420px)` | 1 | 185 |
| `responsive.css` | `@media (max-width: 430px)` | 1 | 235 |
| `ui-refresh.css` | `@media (max-width: 960px)` | 3 | 117 381 403 |
| `ui-refresh.css` | `@media (max-width: 1024px)` | 2 | 304 390 |
| `ui-refresh.css` | `@media (min-width: 961px)` | 1 | 376 |
| `market.css` | `@media (max-width: 1100px)` | 1 | 357 |
| `market.css` | `@media (max-width: 760px)` | 1 | 403 |
| `market.css` | `@media (prefers-reduced-motion: reduce)` | 1 | 471 |
| `reveal.css` | `@container (max-aspect-ratio: 1/1)` | 1 | 128 |
| `reveal.css` | `@media (hover: hover)` | 1 | 142 |
| `reveal.css` | `@media (orientation: landscape) and (max-height: 520px)` | 1 | 175 |
| `showcase.css` | `@media (max-width: 680px)` | 1 | 52 |
| `style.css` | `@media (max-width: 760px)` | 3 | 569 693 749 |
| `style.css` | `@media (max-width: 520px)` | 4 | 585 697 753 793 |
| `style.css` | `@media (max-height: 560px)` | 1 | 765 |
| `style.css` | `@media (max-width: 340px)` | 1 | 783 |
| `style.css` | `@media (max-width: 720px)` | 1 | 969 |
| `style.css` | `@media (max-width: 430px)` | 1 | 976 |
| `ui.css` | `@media (min-width: 900px)` | 1 | 133 |
| `ui.css` | `@media (min-width: 560px) and (max-width: 899px)` | 1 | 139 |
| `ui.css` | `@media (max-height: 520px) and (max-width: 899px)` | 1 | 143 |
| `ui.css` | `@media (min-width: 761px)` | 1 | 179 |
| `ui.css` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 | 185 |
| `ui.css` | `@media (min-width: 761px) and (max-height: 560px)` | 1 | 190 |
| `ui.css` | `@media (max-width: 760px)` | 2 | 193 359 |
| `ui.css` | `@media (max-width: 760px) and (max-height: 560px)` | 1 | 214 |
| `ui.css` | `@supports not (view-transition-name: none)` | 1 | 240 |
| `ui.css` | `@media (max-width: 1000px)` | 1 | 356 |
| `ui.css` | `@media (max-width: 520px)` | 3 | 380 404 443 |

