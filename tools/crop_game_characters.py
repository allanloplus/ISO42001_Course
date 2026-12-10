"""稽核模擬遊戲角色去背：把人物從米色底、周圍小插圖與下方名牌中分離出來。

用法：python3 tools/crop_game_characters.py
來源：tools/audit-game-src/*.jpg　輸出：docs/audit-game/img/<名稱>.webp（全身）與 <名稱>_face.webp（頭像）
作法：從四邊 flood fill 去掉背景色，再只保留畫面上半部最大的連通區塊（人物本體）。
"""
from collections import deque
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tools" / "audit-game-src"
OUT = ROOT / "docs" / "audit-game" / "img"
# 名稱: (來源檔, 頭像高度佔人物圖的比例, 頭部中心的水平位置比例)
CHARS = {
    "aud_good": ("auditor_good.jpg", 0.56, 0.50),
    "aud_devil": ("auditor_devil.jpg", 0.56, 0.42),
    "aud_fair": ("auditor_fair.jpg", 0.54, 0.52),
    "me_m": ("auditee_m.jpg", 0.30, 0.40),
    "me_f": ("auditee_f.jpg", 0.30, 0.60),
}
W = 600  # 處理寬度


def cut(path):
    im = Image.open(path).convert("RGB")
    im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
    w, h = im.size
    px = im.load()
    bg = px[4, 4]
    near = lambda p, tol: abs(p[0] - bg[0]) + abs(p[1] - bg[1]) + abs(p[2] - bg[2]) <= tol
    # 1) 背景：與邊緣相連、顏色接近底色
    isbg = bytearray(w * h)
    dq = deque([(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)])
    while dq:
        x, y = dq.popleft()
        if x < 0 or y < 0 or x >= w or y >= h or isbg[y * w + x] or not near(px[x, y], 46):
            continue
        isbg[y * w + x] = 1
        dq.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
    # 2) 連通區塊，取最大者（人物）
    label = [0] * (w * h)
    best, best_n, cur = 0, 0, 0
    for sy in range(h):
        for sx in range(w):
            i = sy * w + sx
            if isbg[i] or label[i]:
                continue
            cur += 1
            n, dq = 0, deque([(sx, sy)])
            label[i] = cur
            while dq:
                x, y = dq.popleft()
                n += 1
                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= nx < w and 0 <= ny < h:
                        j = ny * w + nx
                        if not isbg[j] and not label[j]:
                            label[j] = cur
                            dq.append((nx, ny))
            if n > best_n:
                best, best_n = cur, n
    out = im.convert("RGBA")
    op = out.load()
    for y in range(h):
        for x in range(w):
            if label[y * w + x] != best:
                op[x, y] = (255, 255, 255, 0)
    return out.crop(out.getbbox())


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (src, head, cx) in CHARS.items():
        body = cut(SRC / src)
        body.save(OUT / f"{name}.webp", quality=86, method=6)
        hh = int(body.height * head)
        side = min(body.width, hh)
        left = max(0, min(body.width - side, int(body.width * cx - side / 2)))
        face = body.crop((left, 0, left + side, side)).resize((200, 200), Image.LANCZOS)
        face.save(OUT / f"{name}_face.webp", quality=86, method=6)
        print(name, body.size)


if __name__ == "__main__":
    main()
