"""
Turn the Stage 4 cut-outs into the web images the site loads.

    python3 tools/optimise-art.py <stage4 art folder> <repo img folder>

The art folder is the project's stage4/art (it holds cut/ and src/). Every image
is resized to about 2x the largest size the page shows it at and saved as WebP,
so the whole set stays small. Re-run it whenever a cut-out changes.
"""
import os
import sys
from PIL import Image

SRC, OUT = sys.argv[1], sys.argv[2]

# code -> (repo path without extension, longest side in px)
JOBS = {
    "H1": ("machine/machine-body", 1140),
    "H2": ("machine/lever", 700),
    "H3": ("odswell/odswell-toast", 1000),
    "H4": ("cando/cando-point", 520),
    "H5": ("cando/cando-shocked", 520),
    "H6": ("cando/cando-salute", 520),
    "H7": ("cando/cando-peek", 420),
    "S1-crate": ("story/crate", 1400),
    "S2-crate-lid": ("story/crate-lid", 1400),
    "S3-odswell-photo": ("story/odswell-photo", 640),
    "S4-shipping-label": ("story/shipping-label", 1000),
    "S5-clipboard": ("story/clipboard", 800),
    "S6-inspection-tag": ("story/inspection-tag", 560),
    "X2-stamp": ("brand/stamp", 400),
}
for n in range(1, 22):
    JOBS["C%02d" % n] = ("cans/can-%02d" % n, 440)


def save(im, rel, longest):
    im = im.copy()
    im.thumbnail((longest, longest), Image.LANCZOS)
    path = os.path.join(OUT, rel + ".webp")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, "WEBP", quality=84, method=6)
    print("%-32s %4dx%-4d %6.1f KB" % (rel, im.size[0], im.size[1], os.path.getsize(path) / 1024))


for code, (rel, longest) in JOBS.items():
    save(Image.open(os.path.join(SRC, "cut", code + ".png")).convert("RGBA"), rel, longest)

# H8 holds the three hero step icons side by side: split them on the gaps.
h8 = Image.open(os.path.join(SRC, "cut", "H8.png")).convert("RGBA")
alpha = h8.split()[3]
cols = [x for x in range(h8.width) if alpha.crop((x, 0, x + 1, h8.height)).getbbox()]
runs, start = [], cols[0]
for a, b in zip(cols, cols[1:]):
    if b != a + 1:
        runs.append((start, a)); start = b
runs.append((start, cols[-1]))
for i, (x0, x1) in enumerate(runs[:3], 1):
    save(h8.crop((x0, 0, x1 + 1, h8.height)), "icons/step-%d" % i, 200)

# X3 paper grain: an opaque tile for the page background.
paper = Image.open(os.path.join(SRC, "src", "X3-paper.jpg")).convert("RGB")
paper.thumbnail((640, 640), Image.LANCZOS)
os.makedirs(os.path.join(OUT, "texture"), exist_ok=True)
paper.save(os.path.join(OUT, "texture", "paper.webp"), "WEBP", quality=70, method=6)
print("texture/paper", paper.size)
