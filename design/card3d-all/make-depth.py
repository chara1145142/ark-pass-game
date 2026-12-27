"""给有特效的卡面（稀有及以上）生成深度图，3D 检视按它决定画面各处浮起多高。

深度由 Depth Anything V2 Small（Apache-2.0）离线估算，运行时不需要模型：
  pip install onnxruntime numpy pillow
  模型：https://huggingface.co/onnx-community/depth-anything-v2-small 的 onnx/model.onnx
  在仓库根目录运行：python design/card3d-all/make-depth.py model.onnx [第几份/共几份]

输出 media/card-depth/，文件名与 media/card-art/ 里的立绘相同；越亮越靠前。已经有的会跳过，要重做先删掉。
"""
import json
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageFilter

ROOT = Path('public/_v024/minigames/pass')
OUT = ROOT / 'media/card-depth'
SIZE = (196, 392)


def sources():
    """立绘文件名 -> 用来估深度的图。立绘不是 1:2 的，网页改用成品卡面，这里也一样。"""
    assets = json.loads(Path('data/card-assets.json').read_text('utf8'))
    for issue in json.loads(Path('data/catalog.json').read_text('utf8')):
        for one in issue['operators']:
            for stage in range(1, min(2, max(1, one['editions'])) + 1):
                if one['core'] or stage == 2:
                    asset = assets[f"{one['id']}:{stage}"]
                    yield Path(asset['art']).name, ROOT / asset['art'], ROOT / asset['face']


def flatten(art, face):
    """返回铺在深色底上的图，和画面看得见的范围。"""
    image = Image.open(art).convert('RGBA')
    if abs(image.width / image.height - 0.5) > 0.01:
        image = Image.open(face).convert('RGBA')
    ground = Image.new('RGBA', image.size, (20, 38, 66, 255))
    ground.alpha_composite(image)
    return ground.convert('RGB'), np.asarray(image.getchannel('A').resize(SIZE, Image.BOX)) > 100


def depth_of(session, image, seen):
    pixels = np.asarray(image.resize((392, 784), Image.BICUBIC), np.float32) / 255
    pixels = (pixels - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]
    near = session.run(None, {'pixel_values': pixels.transpose(2, 0, 1)[None].astype(np.float32)})[0][0]
    near = np.asarray(Image.fromarray(near).resize(SIZE, Image.BOX))
    # 底部两成被文字栏盖住，透明处看不见，都不参与定远近。
    body = seen.copy()
    body[int(SIZE[1] * 0.8):] = False
    low, high = np.percentile(near[body], [2, 98])
    level = np.where(seen, np.clip((near - low) / max(high - low, 1e-6), 0, 1), 0)
    # 前景往外扩一点再柔化：人物轮廓整块移动，被拉伸的是旁边的背景。
    return Image.fromarray((level * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(2))


def main():
    part, total = map(int, (sys.argv[2] if len(sys.argv) > 2 else '1/1').split('/'))
    options = ort.SessionOptions()
    options.intra_op_num_threads = 4
    session = ort.InferenceSession(sys.argv[1], options)
    OUT.mkdir(parents=True, exist_ok=True)
    todo = sorted({name: (art, face) for name, art, face in sources()}.items())[part - 1::total]
    for name, (art, face) in todo:
        if not (OUT / name).exists():
            depth_of(session, *flatten(art, face)).save(OUT / name, quality=82, method=6)
    print(f'第 {part}/{total} 份：{len(todo)} 张')


main()
