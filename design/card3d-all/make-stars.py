"""把成品卡面上的品质标换成星星，并从 5 星卡做出两种 6 星卡。

  pip install numpy pillow opencv-python-headless onnxruntime
  模型和 make-cutout.py 用的一样：https://huggingface.co/skytnt/anime-seg 的 isnetis.onnx
  在仓库根目录运行：python design/card3d-all/make-stars.py isnetis.onnx 临时目录 [--only-ultimate]，加上最后一项就只做 6 星卡

1. 品质标：框和底色不动，抹掉里面的字，按品质画 2–5 颗星，直接改写 media/card-faces/ 和 media/thumbs/。重复运行结果一样。
2. 6 星卡：data/catalog.json 里带 "ultimate": true 的干员，用精二的画面，人物不变，各做两张：
   _3 背景换成红色调；_4 是棱彩版，人物抠出来放在白底的炫彩鳞片上，文字栏也是白的。
   每张输出 card-faces、card-art、card-depth、thumbs 四张图，并写进两份 card-assets.json。已经有的不重做，要重做先删掉卡面。
外来的整套新卡面要先跑 make-cutout.py 和 make-depth.py，再跑这个。跑完把 app/catalog.js 的 ART_VERSION 加 1。
"""
import importlib
import json
import shutil
import sys
from concurrent.futures import ThreadPoolExecutor
from functools import cache
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw

cut = importlib.import_module('make-cutout')
MEDIA, WIDE, TALL, PANEL = cut.MEDIA, cut.WIDE, cut.TALL, cut.PANEL
# 品质标里写字的地方 (左, 上, 右, 下)，框在它外面。
LABEL = (581, 78, 661, 110)
# 蓝色的火焰和斗篷被一起认成人物的干员，蓝的部分也算背景。
COLD = {'char_172_svrash'}
SCALE = 64  # 棱彩版的鳞片有多宽，和 pass-model.js 的 pearl() 一致
SERIAL = (1335, 1366)  # 编号所在的行
# 2–6 星的颜色，前四个取自原来的字。
INK = [(200, 204, 208), (150, 197, 255), (207, 175, 253), (250, 225, 150), (255, 104, 98)]


def star(draw, x, y, size, color):
    turn = np.pi / 5 * np.arange(10) - np.pi / 2
    reach = size * np.where(np.arange(10) % 2, 0.46, 1)
    draw.polygon([(x + r * np.cos(a), y + r * np.sin(a)) for r, a in zip(reach, turn)], fill=color)


def label(tier):
    """一档的星星，透明底，和 LABEL 一样大。"""
    left, top, right, bottom = LABEL
    width, height, count, zoom = right - left, bottom - top, tier + 2, 8
    pitch = min(15.5, 78 / count)
    layer = Image.new('RGBA', (width * zoom, height * zoom), (*INK[tier], 0))
    draw = ImageDraw.Draw(layer)
    for n in range(count):
        star(draw, (width / 2 + (n - (count - 1) / 2) * pitch) * zoom, (height / 2 + 0.6) * zoom, pitch * 0.5 * zoom, (*INK[tier], 255))
    return layer.resize((width, height), Image.LANCZOS)


def strokes(paths):
    """同一档的字都在同一个位置：很多张平均之后画面糊成一片，字就露出来了。"""
    with ThreadPoolExecutor(8) as pool:
        mean = np.mean(list(pool.map(lambda path: np.asarray(Image.open(path).convert('RGB').crop(LABEL), np.float32), paths)), 0)
    around = cv2.GaussianBlur(cv2.medianBlur(mean.clip(0, 255).astype(np.uint8), 31), (0, 0), 4).astype(np.float32)
    mask = (np.abs(mean - around).max(2) > 14).astype(np.uint8)
    mask[:3] = mask[-3:] = 0
    return cv2.dilate(mask, np.ones((3, 3), np.uint8))


def relabel(image, mask, stars):
    """抹掉旧字，画上星星。直接改 image，存的时候才能沿用原来的压缩参数。"""
    patch = np.asarray(image.crop(LABEL).convert('RGB'))
    patch = Image.fromarray(cv2.inpaint(patch, mask, 3, cv2.INPAINT_TELEA))
    patch.paste(stars, (0, 0), stars)
    image.paste(patch, LABEL[:2])


def thumb(image, target):
    image.convert('RGB').resize((180, 360), Image.LANCZOS).save(target, quality=88)


def crimson(image):
    """按明暗换成黑、红、橙白的色调。"""
    light = image.astype(np.float32) @ np.array([0.3, 0.59, 0.11], np.float32) / 255
    stops = [0, 0.3, 0.65, 1]
    red = np.dstack([np.interp(light, stops, tone) for tone in ([14, 118, 222, 255], [3, 8, 42, 190], [8, 16, 38, 160])])
    return red * 0.86 + image * 0.14


def bleed(image, person):
    """背景换成红色，人物不动，只在轮廓上带一点红光。image 是 RGB，person 是 0–1 的人物。"""
    weight = person[..., None]
    edge = np.clip(cv2.GaussianBlur(1 - person, (0, 0), 9) - 0.1, 0, 1)[..., None] * weight
    body = 255 - (255 - image) * (1 - edge * np.array([0.42, 0.05, 0.05]))
    return crimson(image) * (1 - weight) + body * weight


def recolor(image):
    """文字栏和边框：金色换成红色，黑底带一点红。"""
    red, blue = image[..., 0], image[..., 2]
    gold = np.clip((red - blue) / np.maximum(red, 1) * 1.8 - 0.25, 0, 1)[..., None]
    peak = image.max(2, keepdims=True)
    fall = np.clip((np.arange(len(image)) - PANEL[1]) / (TALL - PANEL[1]), 0, 1)[:, None, None]
    return image * (1 - gold) + peak * np.array([1, 0.27, 0.25]) * gold + np.array([34, 2, 5]) * (1 - image / 255) * fall


def numerals(assets):
    """从现有卡面的编号里剪出 0–9。"""
    found = {}
    for asset in assets.values():
        serial = asset['previewSerial']
        if set(serial) <= found.keys():
            continue
        strip = cut.read(MEDIA / 'card-faces' / Path(asset['face']).name)[SERIAL[0]:SERIAL[1], 28:94].astype(np.float32)
        inked = np.r_[0, strip.max((0, 2)) > 60, 0]
        starts, ends = np.flatnonzero(np.diff(inked) == 1), np.flatnonzero(np.diff(inked) == -1)
        if len(starts) == 4:
            for digit, start, end in zip(serial, starts, ends):
                found.setdefault(digit, strip[:, start:end])
    return found


def record(name, stage, serial, source):
    stem = f'{serial:04d}_{source.stem.split("_", 1)[1][:-1]}{stage}'
    return {'face': f'./media/card-faces/{stem}.jpg', 'art': f'./media/card-art/{name}_{stage}.webp', 'artKind': 'print', 'previewSerial': f'{serial:04d}'}


def number(face, serial, digits):
    """抹掉原来的编号，换上新的。字用现成的，剪下来的底是纯黑，取亮的一方就看不出接缝。"""
    face[SERIAL[0]:SERIAL[1], 28:94] = face[SERIAL[0]:SERIAL[1], 95:96]
    x = 32
    for digit in f'{serial:04d}':
        glyph = digits[digit]
        spot = face[SERIAL[0]:SERIAL[1], x:x + glyph.shape[1]]
        np.maximum(spot, glyph, out=spot)
        x += glyph.shape[1] + 3


def ultimate(name, source, serial, digits, people, mask):
    page = Image.open(source).convert('RGB')
    left, top, right, bottom = LABEL
    face = np.asarray(page).copy()
    face[top:bottom, left:right] = cv2.inpaint(face[top:bottom, left:right].copy(), mask, 3, cv2.INPAINT_TELEA)
    face = face.astype(np.float32)
    person = cv2.GaussianBlur(cut.person(people, source), (0, 0), 1.2)
    if name in COLD:
        blue = (face[..., 2] - face[..., 0]) / np.maximum(face[..., 2], 40)
        person *= 1 - np.clip(cv2.GaussianBlur(blue, (0, 0), 2) * 3 - 0.45, 0, 1)
    fade = np.clip((np.arange(TALL) - PANEL[0]) / (PANEL[1] - PANEL[0]), 0, 1)[:, None, None]
    number(face, serial, digits)
    result = bleed(face, person) * (1 - fade) + recolor(face) * fade
    page = Image.fromarray(result.clip(0, 255).astype(np.uint8))
    # 四周的细线和品质标的框也换成红色。
    ImageDraw.Draw(page).rounded_rectangle((14, 14, WIDE - 15, TALL - 15), 11, outline=(222, 66, 58), width=2)
    ImageDraw.Draw(page).rounded_rectangle((575, 72, 665, 115), 7, outline=(214, 66, 60), width=2)
    stars = label(4)
    page.paste(stars, LABEL[:2], stars)
    page.save(MEDIA / 'card-faces' / Path(record(name, 3, serial, source)['face']).name, quality=93, subsampling=0)
    thumb(page, MEDIA / f'thumbs/{name}_3.jpg')

    art = Image.open(MEDIA / f'card-art/{name}_2.webp').convert('RGBA').resize((WIDE, TALL), Image.LANCZOS)
    art = np.asarray(art).astype(np.float32)
    colored = bleed(art[..., :3], person)
    Image.fromarray(np.dstack([colored, art[..., 3]]).clip(0, 255).astype(np.uint8), 'RGBA').save(MEDIA / f'card-art/{name}_3.webp', quality=90, method=4)
    shutil.copyfile(MEDIA / f'card-depth/{name}_2.webp', MEDIA / f'card-depth/{name}_3.webp')


def rainbow(turn):
    return 0.5 + 0.5 * np.cos(2 * np.pi * (turn[..., None] + np.array([0.1, 0.39, 0.67])))


@cache
def pearl():
    """棱彩版的底：珠光白的鳞片，一片压一片，颜色顺着卡面慢慢转。算法和 pass-model.js 的 pearl() 一致，网页里才能让它跟着角度变色。"""
    # 放大一倍算再缩回来，鳞片边上才没有锯齿。
    y, x = (np.mgrid[0:TALL * 2, 0:WIDE * 2] + 0.5) / 2
    qx, qy = x / SCALE, y / SCALE
    row = np.floor(qy * 2)
    def nearest(row):
        shift = np.mod(row, 2) * 0.5
        cx = np.floor(qx - shift) + 0.5 + shift
        return cx, row * 0.5, np.hypot(qx - cx, qy - row * 0.5)
    cx, cy, far = nearest(row)
    under = nearest(row + 1)
    out = far > 0.5
    cx, cy, far = np.where(out, under[0], cx), np.where(out, under[1], cy), np.where(out, under[2], far)
    seed = np.mod(np.sin(cx * 41.3 + cy * 71.7) * 437.5, 1)
    # 大半片是白的，越靠边越有颜色；每片的颜色和浓淡都不一样，挨着的也能看出差别。
    turn = cx * 0.05 + cy * 0.07 + seed * 0.5 + far * 0.5
    strong = 0.05 + 0.17 * seed * seed + (0.2 + 0.16 * seed) * np.clip((far - 0.12) / 0.38, 0, 1) ** 2
    color = 1 - strong[..., None] * (1 - rainbow(turn))
    line = np.clip((far - 0.462) / 0.02, 0, 1)
    color = np.clip(color * (1 - line[..., None] * np.array([0.13, 0.13, 0.07])) + 0.02, 0, 1) * 255
    return cv2.resize(color, (WIDE, TALL), interpolation=cv2.INTER_AREA)


def gleam(turn):
    """边框和星星的颜色：粉、紫、蓝、青循环，不经过黄绿，在白底上看得清。"""
    ring = np.array([(247, 84, 160), (150, 92, 246), (66, 126, 250), (24, 178, 208), (247, 84, 160)], np.float32)
    at = np.mod(turn, 1) * 4
    low = np.floor(at).astype(int)
    part = (at - low)[..., None]
    return Image.fromarray((ring[low] * (1 - part) + ring[low + 1] * part).astype(np.uint8))


def lettering(faces):
    """顶上和左侧小字的浓淡。同一期的精一卡面字都一样、底是同一张深蓝，取中位数就只剩字。"""
    layers = []
    for path in faces:
        light = cut.read(path).astype(np.float32).mean(2)
        around = cv2.medianBlur(light.clip(0, 255).astype(np.uint8), 25).astype(np.float32)
        layers.append(np.clip((light - around) / np.maximum(215 - around, 1), 0, 1))
    alpha = np.median(layers, 0)
    keep = np.zeros_like(alpha)
    for left, top, right, bottom in cut.TYPE[:3]:
        keep[top:bottom, left:right] = 1
    return np.where(alpha > 0.06, alpha, 0) * keep


def prism(name, source, serial, digits, people, siblings):
    face = cut.read(source).astype(np.float32)
    art = Image.open(MEDIA / f'card-art/{name}_2.webp').convert('RGBA').resize((WIDE, TALL), Image.LANCZOS)
    art = np.asarray(art).astype(np.float32)
    mask = cut.person(people, source) * art[..., 3] / 255
    # 只留实打实的人物和紧挨着的发丝，离得远的半透明碎片是原来背景里的东西。
    core = cv2.morphologyEx((mask > 0.88).astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    _, parts, stats, _ = cv2.connectedComponentsWithStats(core)
    big = np.isin(parts, [n for n in range(1, len(stats)) if stats[n, cv2.CC_STAT_AREA] > 1500]).astype(np.uint8)
    reach = cv2.GaussianBlur(cv2.dilate(big, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25))).astype(np.float32), (0, 0), 4)
    alpha = np.clip(mask * 1.45 - 0.35, 0, 1) * np.clip(reach * 1.6 - 0.3, 0, 1)
    # 轮廓上混着原来的深色背景，换成里侧的颜色，不然放到白底上会有一圈黑边。
    inner = (cv2.erode(mask, np.ones((5, 5), np.uint8)) > 0.9).astype(np.float32)
    near = cv2.GaussianBlur(inner, (0, 0), 3)
    spread = cv2.GaussianBlur(art[..., :3] * inner[..., None], (0, 0), 3) / np.maximum(near, 1e-3)[..., None]
    trade = (np.clip((1 - alpha) * 1.6, 0, 1) * np.clip(near * 6, 0, 1))[..., None]
    figure = art[..., :3] * (1 - trade) + spread * trade

    fade = np.clip((np.arange(TALL) - PANEL[0]) / (PANEL[1] - PANEL[0]), 0, 1)[:, None]
    paper = np.array([249, 249, 253], np.float32)
    ground = pearl() * (1 - fade[..., None]) + paper * fade[..., None]
    # 人物往鳞片上落一点淡影，不然像贴上去的。
    shade = cv2.GaussianBlur(np.roll(alpha, (10, 6), (0, 1)), (0, 0), 14)[..., None] * (1 - fade[..., None])
    ground *= 1 - shade * np.array([0.26, 0.24, 0.16])
    solid = (alpha * (1 - fade))[..., None]
    result = ground * (1 - solid) + figure * solid

    number(face, serial, digits)
    peak, gold = face.max(2), np.clip((face[..., 0] - face[..., 2]) / np.maximum(face[..., 0], 1) * 1.8 - 0.25, 0, 1)[..., None]
    # 文字栏上沿有些卡还透着一点原画，减掉周围的亮度再取字；最底下一行小字本来就淡，单独放低门槛。
    around = cv2.medianBlur(peak.clip(0, 255).astype(np.uint8), 61).astype(np.float32)
    ink = np.clip((peak - 62) / 120, 0, 1)
    ink[:1190] = np.clip((peak - around - 50) / 100, 0, 1)[:1190]
    ink[1372:] = np.clip((peak - 34) / 50, 0, 1)[1372:] * 0.75
    ink[:1128] = 0
    ink = ink[..., None]
    color = np.array([34, 36, 54]) * (1 - gold) + np.array([122, 88, 224]) * gold
    result = result * (1 - ink) + color * ink
    small = np.clip(lettering(siblings) * 1.4, 0, 1)[..., None] * (1 - solid)
    result = result * (1 - small) + np.array([58, 52, 104]) * small
    page = Image.fromarray(result.clip(0, 255).astype(np.uint8))

    # 边框和品质标：一圈彩虹渐变的细线，星星一颗一个颜色。
    lines = Image.new('L', (WIDE, TALL))
    draw = ImageDraw.Draw(lines)
    draw.rounded_rectangle((14, 14, WIDE - 15, TALL - 15), 11, outline=255, width=2)
    draw.rounded_rectangle((575, 72, 665, 115), 7, outline=255, width=2)
    y, x = np.mgrid[0:TALL, 0:WIDE]
    page.paste(Image.new('RGB', page.size, 'white'), (0, 0), Image.fromarray(np.pad(np.full((40, 87), 215, np.uint8), ((74, TALL - 114), (577, WIDE - 664)))))
    page.paste(gleam(x / WIDE * 0.8 + y / TALL * 1.6), (0, 0), lines)
    page.paste(gleam((x - LABEL[0]) / (LABEL[2] - LABEL[0]) * 0.75), (0, 0), Image.fromarray(np.pad(np.asarray(label(4))[..., 3], ((LABEL[1], TALL - LABEL[3]), (LABEL[0], WIDE - LABEL[2])))))
    page.save(MEDIA / 'card-faces' / Path(record(name, 4, serial, source)['face']).name, quality=93, subsampling=0)
    thumb(page, MEDIA / f'thumbs/{name}_4.jpg')
    Image.fromarray(np.dstack([figure, alpha * 255]).clip(0, 255).astype(np.uint8), 'RGBA').save(MEDIA / f'card-art/{name}_4.webp', quality=90, method=4)
    shutil.copyfile(MEDIA / f'card-depth/{name}_2.webp', MEDIA / f'card-depth/{name}_4.webp')


def main():
    model, folder = sys.argv[1], Path(sys.argv[2])
    catalog = json.loads(Path('data/catalog.json').read_text('utf8'))
    operators = [one for issue in catalog for one in issue['operators']]
    assets = {key: one for key, one in json.loads(Path('data/card-assets.json').read_text('utf8')).items() if key[-1] in '12'}
    core = {one['id'] for one in operators if one['core']}
    tiers = [[], [], [], []]
    for key, asset in assets.items():
        name, stage = key.split(':')
        tiers[(2 if name in core else 0) + int(stage) - 1].append((name, stage, MEDIA / 'card-faces' / Path(asset['face']).name))
    masks = [strokes([path for *_, path in tier]) for tier in tiers]

    chosen = [one['id'] for one in operators if one.get('ultimate')]
    sources = [MEDIA / 'card-faces' / Path(assets[f'{name}:2']['face']).name for name in chosen]
    cut.find_people(model, sources, folder)
    digits = numerals(assets)
    issues = {one['id']: issue['operators'] for issue in catalog for one in issue['operators']}
    made = {}
    jobs = []
    for stage in (3, 4):
        for name, source in zip(chosen, sources):
            serial = len(assets) + 1 + len(made)
            made[f'{name}:{stage}'] = entry = record(name, stage, serial, source)
            if (MEDIA / 'card-faces' / Path(entry['face']).name).exists():
                continue
            if stage == 3:
                jobs.append((ultimate, name, source, serial, digits, folder, masks[3]))
            else:
                siblings = [MEDIA / 'card-faces' / Path(assets[f"{one['id']}:1"]['face']).name for one in issues[name]]
                jobs.append((prism, name, source, serial, digits, folder, siblings))
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(lambda job: job[0](*job[1:]), jobs))

    if '--only-ultimate' not in sys.argv:
        for tier, group in enumerate(tiers):
            stars, mask = label(tier), masks[tier]

            def make(card):
                name, stage, path = card
                image = Image.open(path)
                relabel(image, mask, stars)
                thumb(image, MEDIA / f'thumbs/{name}_{stage}.jpg')
                image.save(path, quality='keep')

            with ThreadPoolExecutor(8) as pool:
                list(pool.map(make, group))

    text = json.dumps(assets | made, ensure_ascii=False, indent=2) + '\n'
    for path in ('data/card-assets.json', 'design/card3d-all/card-assets.json'):
        Path(path).write_text(text, 'utf8', newline='\n')
    print(f'{sum(map(len, tiers))} 张 2–5 星，6 星 {len(made)} 张')


if __name__ == '__main__':
    main()
