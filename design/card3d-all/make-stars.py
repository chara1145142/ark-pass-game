"""把成品卡面上的品质标换成星星，并从传说卡做出究极卡。

  pip install numpy pillow opencv-python-headless onnxruntime
  模型和 make-cutout.py 用的一样：https://huggingface.co/skytnt/anime-seg 的 isnetis.onnx
  在仓库根目录运行：python design/card3d-all/make-stars.py isnetis.onnx 临时目录

1. 品质标：框和底色不动，抹掉里面的字，按品质画 2–5 颗星，直接改写 media/card-faces/ 和 media/thumbs/。重复运行结果一样。
2. 究极卡：data/catalog.json 里带 "ultimate": true 的干员，用精二的画面，人物不变，背景换成红色调，六颗红星；
   输出 card-faces、card-art、card-depth、thumbs 四张图，并写进两份 card-assets.json。
外来的整套新卡面要先跑 make-cutout.py 和 make-depth.py，再跑这个。跑完把 app/catalog.js 的 ART_VERSION 加 1。
"""
import importlib
import json
import shutil
import sys
from concurrent.futures import ThreadPoolExecutor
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


def ultimate(name, asset, serial, digits, people, mask):
    source = MEDIA / 'card-faces' / Path(asset['face']).name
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
    # 原来的编号抹掉，换上新的；字用现成的，剪下来的底是纯黑，取亮的一方就看不出接缝。
    face[SERIAL[0]:SERIAL[1], 28:94] = face[SERIAL[0]:SERIAL[1], 95:96]
    x = 32
    for digit in f'{serial:04d}':
        glyph = digits[digit]
        spot = face[SERIAL[0]:SERIAL[1], x:x + glyph.shape[1]]
        np.maximum(spot, glyph, out=spot)
        x += glyph.shape[1] + 3
    result = bleed(face, person) * (1 - fade) + recolor(face) * fade
    page = Image.fromarray(result.clip(0, 255).astype(np.uint8))
    # 四周的细线和品质标的框也换成红色。
    ImageDraw.Draw(page).rounded_rectangle((14, 14, WIDE - 15, TALL - 15), 11, outline=(222, 66, 58), width=2)
    ImageDraw.Draw(page).rounded_rectangle((575, 72, 665, 115), 7, outline=(214, 66, 60), width=2)
    stars = label(4)
    page.paste(stars, LABEL[:2], stars)
    stem = f'{serial:04d}_{source.stem.split("_", 1)[1][:-1]}3'
    page.save(MEDIA / f'card-faces/{stem}.jpg', quality=93, subsampling=0)
    thumb(page, MEDIA / f'thumbs/{name}_3.jpg')

    art = Image.open(MEDIA / f'card-art/{name}_2.webp').convert('RGBA').resize((WIDE, TALL), Image.LANCZOS)
    art = np.asarray(art).astype(np.float32)
    colored = bleed(art[..., :3], person)
    Image.fromarray(np.dstack([colored, art[..., 3]]).clip(0, 255).astype(np.uint8), 'RGBA').save(MEDIA / f'card-art/{name}_3.webp', quality=90, method=4)
    shutil.copyfile(MEDIA / f'card-depth/{name}_2.webp', MEDIA / f'card-depth/{name}_3.webp')
    return {'face': f'./media/card-faces/{stem}.jpg', 'art': f'./media/card-art/{name}_3.webp', 'artKind': 'print', 'previewSerial': f'{serial:04d}'}


def main():
    model, folder = sys.argv[1], Path(sys.argv[2])
    operators = [one for issue in json.loads(Path('data/catalog.json').read_text('utf8')) for one in issue['operators']]
    assets = {key: one for key, one in json.loads(Path('data/card-assets.json').read_text('utf8')).items() if not key.endswith(':3')}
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
    made = {f'{name}:3': ultimate(name, assets[f'{name}:2'], len(assets) + 1 + n, digits, folder, masks[3]) for n, name in enumerate(chosen)}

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
    print(f'{sum(map(len, tiers))} 张换了星星，究极 {len(made)} 张')


if __name__ == '__main__':
    main()
