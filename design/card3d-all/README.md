# 缘缘庄通行证 · v6.1 全卡面导出源文件（居中/全身修复）

状态：**预览导出源文件，未改动线上 `server/ui`，未部署。**

## 范围

- 当前图鉴共 **784 张卡面**：56 期 × 每期 14 张。
- 设计沿用 v6：
  - 主图改为源站 1:2 卡面印刷图，人物全身入画并居中；
  - 卡面从 80% 高度开始放标字，模糊层 76% 开始，纯黑只保留底部约 5%；
  - 英文干员名使用官方 `title` 字段（显示时为大写，自动缩字以适配长名）；
  - 卡面不标注磨损，磨损仍在信息面板（本导出只导出卡面，不含信息面板）。
  - 副标固定为 `RHODES ISLAND`。
  - 阶段、品质使用游戏内中文标签。
- 导出尺寸：**700 × 1400 JPEG**（350 × 700 CSS，2x 输出）。

## 素材与居中修复

- 数据来自线上 `catalog` 的 `issues` 顺序：`cards.json` → `cards-resolved.json` → `cards-resolved-print.json`。
- 为修复“人物不居中 / 精一不是全身”的问题，卡面主图统一改用源站的 **1:2 卡面印刷图** `print/{id}_{stage}.webp`（768×1536，已按卡面取景）。
  - 534 张使用同阶段 print 图。
  - 249 张精英一阶段的源站只提供 180×360 bust `portrait`；为保证“全身 + 人物居中”，回退使用同干员的 E2 print 图，`art_kind = print-e2-fallback`。这 249 张的 E1 卡面会与对应 E2 共用同一张全身立绘，特此标注。
  - 1 张 Bellone E2 源站缺 print，保留 full art 兜底。
- 不再使用 180×360 精一 bust 图；之前的 full 图不再作为所有卡面的主图。
- 官方英文名：线上 `catalog` 的 `title` 字段；不以中文名显示。

## 文件说明

- `render.html` / `render.css` / `render.js`：单卡面和按期批量生成页面。
- `viewer.css`：v6 卡面 CSS 源（从 `design/card3d` 复制）。
- `cards.json`：784 张卡的基础数据。
- `cards-resolved.json` / `cards-resolved.js`：full 素材解析数据。
- `cards-resolved-print.json` / `cards-resolved-print.js`：print 素材解析数据（当前使用）。
- `resolve-print.mjs`：print 素材解析脚本（1:2 卡面图优先，精一缺失时回退精二 print）。
- `render-cards.mjs`：Playwright 批量导出脚本；输出 `cards/*.jpg`、`manifest.csv`、`manifest.json`。
- `render-print.html` / `render-print-sheet.html` / `render-cards-print.mjs` / `crop-print-sheets.py`：print 卡面的单页或整期批量导出脚本。
- `gallery.html` / `gallery.js` / `gallery.css`：本地全卡面预览页，可按期数、阶段、品质、英文名搜索。
- 说明：`serial` 是本次预览用的 0001–0784 编号；正式实装时用抽到的实际序列号替换。

## 预览 ZIP 结构

`ark-pass-card-v6.1-previews.zip`：

- `cards/`：784 张 700×1400 JPEG。
- `gallery.html`：可搜索的本地预览页。
- `manifest.csv` / `manifest.json`：映射表（包含 title、stage、rarity、文件名、素材 URL）。
- `PREVIEW-README.txt`：给下载目录的简版说明。

## 复现（有 Playwright 的机器）

```bash
node resolve-art.mjs    # 解析 full/portrait 素材（历史数据）
node resolve-print.mjs  # 解析 1:2 print 素材，输出 cards-resolved-print.json
node render-cards.mjs   # 顺序导出 784 张卡面
```

运行时需要可访问：
- `https://ark.rainfall.asia/_v024/minigames/pass/print/`
- `https://ark.rainfall.asia/_v024/minigames/pass/full/`
- `https://ark.rainfall.asia/assets/char/portrait/`

## 设计来源

- 视觉与交互设计：`design/card3d/`（v6）。
- 原参考站：`ark-source/ark.rainfall.asia/_v024/minigames/pass/` 的 `#stage`、`.flat`、`.rear`、`#flip`、`#zoom` 等。
- 线上生产文件未改；线上版本仍为 `20261225-21`。
