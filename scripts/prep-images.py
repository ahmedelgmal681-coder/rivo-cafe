"""Prepare RIVO web assets from the Instagram source images.

Run from the repo root:  python3 scripts/prep-images.py
Requirements: Pillow, numpy
"""
from __future__ import annotations

import math
import os

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SRC = "assets/source"
OUT = "public/img"
BRAND = "public/brand"

# source file -> (output name, target width, crop focus (0..1, 0..1) or None)
PHOTOS = {
    "imgi_20_861637487_18097159850652986_7795218360391685395_n.jpg": ("summer-drops", 1400, None),
    "imgi_13_927929588_1185279814019370_2526819098402879819_n.jpg": ("cups-stack", 1400, None),
    "imgi_17_899358220_18100354364652986_5737146624283890104_n.jpg": ("rivofied", 1300, None),
    "imgi_14_926529348_18102454871652986_1556726933794125306_n.jpg": ("streetside", 1300, None),
    "imgi_58_701216848_18074094668652986_39556030837549682_n.jpg": ("community", 1300, None),
    "imgi_52_744820089_18082418546652986_4170790105899612319_n.jpg": ("glass-pour", 1300, None),
    "imgi_39_847570153_2537581746739431_3118868453002072846_n.jpg": ("chemex", 1000, None),
    "imgi_28_831542960_18094246625652986_71048849173434800_n.jpg": ("coffee-day", 1100, None),
    "imgi_12_925326063_1188798097000875_7375750516575915065_n.jpg": ("future", 1600, None),
    "imgi_2_901698147_18100422950652986_4622051479570702229_n.jpg": ("logo-source", 150, None),
}

os.makedirs(OUT, exist_ok=True)
os.makedirs(BRAND, exist_ok=True)


def resize_photo(src: str, out: str, width: int) -> None:
    im = Image.open(os.path.join(SRC, src)).convert("RGB")
    if im.width > width:
        h = round(im.height * width / im.width)
        im = im.resize((width, h), Image.LANCZOS)
    im.save(os.path.join(OUT, out + ".webp"), "WEBP", quality=76, method=6)
    # A tiny blurred placeholder keeps big posters from flashing in.
    small = im.copy()
    small.thumbnail((40, 40))
    small = small.resize((im.width // 40 or 1, max(1, im.height // 40)), Image.BILINEAR)
    small.save(os.path.join(OUT, out + "-blur.webp"), "WEBP", quality=40)


for src, (name, width, _focus) in PHOTOS.items():
    if name == "logo-source":
        continue
    resize_photo(src, name, width)
    print("photo", name)

# --- logo mark: the brand's cream "YR" monogram on a navy disc ---------------
# Rebuilt clean from the flat source so it stays crisp at any size and has no
# JPEG noise behind the charm's chrome rim.
src_logo = os.path.join(SRC, "imgi_2_901698147_18100422950652986_4622051479570702229_n.jpg")
NAVY = (6, 24, 74)
CREAM = (240, 237, 226)

raw = Image.open(src_logo).convert("RGB").resize((900, 900), Image.LANCZOS)
arr = np.asarray(raw).astype(np.float32)
ink = (255 - arr.min(axis=2)) / 255.0
ys, xs = np.where(ink > 0.08)
cy = (ys.min() + ys.max()) / 2
cx = (xs.min() + xs.max()) / 2
r = min(xs.max() - xs.min(), ys.max() - ys.min()) / 2

yy, xx = np.mgrid[0:900, 0:900]
dist = np.hypot(xx - cx, yy - cy)
disc_mask = np.clip((r - dist) / 1.6 + 0.5, 0, 1)

lum = arr.mean(axis=2)
glyph = np.clip((lum - 118) / 46, 0, 1) * disc_mask
glyph = np.asarray(
    Image.fromarray((glyph * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
).astype(np.float32) / 255.0

logo = Image.new("RGBA", (900, 900), (0, 0, 0, 0))
layer = Image.new("RGBA", (900, 900), NAVY + (255,))
logo.paste(layer, (0, 0), Image.fromarray((disc_mask * 255).astype(np.uint8)))
cream = Image.new("RGBA", (900, 900), CREAM + (255,))
logo.paste(cream, (0, 0), Image.fromarray((glyph * 255).astype(np.uint8)))
box = (int(cx - r), int(cy - r), int(cx + r), int(cy + r))
logo = logo.crop(box).resize((640, 640), Image.LANCZOS)
logo.save(os.path.join(BRAND, "logo-mark.png"), optimize=True)
print("logo", logo.size)

# favicon / app icon
icon = Image.new("RGB", (512, 512), NAVY)
mark = logo.copy()
mark.thumbnail((512, 512), Image.LANCZOS)
icon.paste(mark, ((512 - mark.width) // 2, (512 - mark.height) // 2), mark)
icon.save(os.path.join(BRAND, "app-icon.png"), optimize=True)


# --- the charm: a chrome bail + the brand medallion -------------------------
def vertical_gradient(size: tuple[int, int], stops: list[tuple[float, tuple[int, int, int]]]) -> Image.Image:
    w, h = size
    grad = Image.new("RGB", (1, h))
    px = grad.load()
    for y in range(h):
        t = y / max(1, h - 1)
        for i in range(len(stops) - 1):
            t0, c0 = stops[i]
            t1, c1 = stops[i + 1]
            if t0 <= t <= t1:
                u = (t - t0) / max(1e-6, t1 - t0)
                px[0, y] = tuple(round(c0[k] + (c1[k] - c0[k]) * u) for k in range(3))
                break
        else:
            px[0, y] = stops[-1][1]
    return grad.resize((w, h), Image.BICUBIC)


W, H = 480, 584  # 240 x 292 ratio, as the hero expects
SS = 4  # supersample factor for smooth edges
big = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0))

steel = vertical_gradient((W * SS, H * SS), [
    (0.00, (246, 248, 250)),
    (0.18, (196, 202, 210)),
    (0.34, (255, 255, 255)),
    (0.55, (140, 147, 158)),
    (0.72, (232, 236, 241)),
    (0.88, (120, 127, 138)),
    (1.00, (206, 212, 219)),
])

# bail (the ring the cord runs through)
ring_c = (W * SS // 2, 66 * SS)
ring_out = 58 * SS
ring_in = 37 * SS
ring_layer = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0))
ring_mask = Image.new("L", (W * SS, H * SS), 0)
d = ImageDraw.Draw(ring_mask)
d.ellipse([ring_c[0] - ring_out, ring_c[1] - ring_out, ring_c[0] + ring_out, ring_c[1] + ring_out], fill=255)
d.ellipse([ring_c[0] - ring_in, ring_c[1] - ring_in, ring_c[0] + ring_in, ring_c[1] + ring_in], fill=0)
ring_layer.paste(steel, (0, 0), ring_mask)
big.alpha_composite(ring_layer)

# a small strap so the bail reads as attached to the coin
strap = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0))
sd = ImageDraw.Draw(strap)
sd.rounded_rectangle(
    [W * SS // 2 - 15 * SS, 96 * SS, W * SS // 2 + 15 * SS, 156 * SS],
    radius=7 * SS, fill=(168, 175, 186, 255),
)
big.alpha_composite(strap)

# medallion
med_c = (W * SS // 2, 348 * SS)
med_r = 208 * SS
med_mask = Image.new("L", (W * SS, H * SS), 0)
ImageDraw.Draw(med_mask).ellipse(
    [med_c[0] - med_r, med_c[1] - med_r, med_c[0] + med_r, med_c[1] + med_r], fill=255
)
face_px = int(2 * med_r) - 20 * SS
inner = logo.resize((face_px, face_px), Image.LANCZOS)
med_layer = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0))
# metal rim
rim = vertical_gradient((W * SS, H * SS), [
    (0.0, (250, 251, 253)),
    (0.25, (176, 182, 192)),
    (0.5, (238, 241, 245)),
    (0.75, (128, 135, 147)),
    (1.0, (216, 221, 228)),
])
med_layer.paste(rim, (0, 0), med_mask)
med_layer.paste(inner, (int(med_c[0] - face_px / 2), int(med_c[1] - face_px / 2)), inner)
# enamel gloss: a soft diagonal sheen across the upper-left of the coin
gloss = Image.new("L", (W * SS, H * SS), 0)
gd = ImageDraw.Draw(gloss)
gd.ellipse([med_c[0] - med_r, med_c[1] - med_r * 1.35, med_c[0] + med_r * 0.55, med_c[1] + med_r * 0.15], fill=90)
gloss = gloss.filter(ImageFilter.GaussianBlur(46 * SS))
gloss = Image.composite(gloss, Image.new("L", gloss.size, 0), med_mask)
sheen = Image.new("RGBA", (W * SS, H * SS), (255, 255, 255, 255))
sheen.putalpha(gloss)
med_layer.alpha_composite(sheen)
big.alpha_composite(med_layer)

charm = big.resize((W, H), Image.LANCZOS)

# a wide, soft contact shadow so the charm sits in the scene
shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
sm = Image.new("L", (W, H), 0)
ImageDraw.Draw(sm).ellipse([92, 156, W - 92, H - 8], fill=120)
sm = sm.filter(ImageFilter.GaussianBlur(16))
shadow.putalpha(sm)
out = Image.new("RGBA", (W, H), (0, 0, 0, 0))
out.alpha_composite(shadow)
out.alpha_composite(charm)
out.save(os.path.join(BRAND, "charm.png"), optimize=True)
print("charm", out.size)

# --- social card -------------------------------------------------------------
og = Image.open(os.path.join(OUT, "future.webp")).convert("RGB")
og = og.resize((1200, round(og.height * 1200 / og.width)), Image.LANCZOS)
top = max(0, (og.height - 630) // 2)
og.crop((0, top, 1200, top + 630)).save(os.path.join(BRAND, "og.jpg"), "JPEG", quality=86)
print("done")
