"""Turn a photo into the 2,977 lights used by the opening scene.

Needs Pillow: python -m pip install pillow
Usage: python tools/make_portrait.py photo.jpg [--crop LEFT TOP RIGHT BOTTOM] [--out FILE]
Use a tight crop of the face, slightly taller than it is wide (about 0.94 to 1).
"""
import argparse
from pathlib import Path

from PIL import Image, ImageFilter, ImageOps

LIGHTS = 2977
WIDTH, HEIGHT = 57, 60  # Must hold at least 2,977 cells.
DEFAULT = Path(__file__).resolve().parent.parent / "site/assets/js/portrait.js"

parser = argparse.ArgumentParser(description="Make portrait.js from a photo.")
parser.add_argument("photo")
parser.add_argument("--crop", type=int, nargs=4)
parser.add_argument("--out", type=Path, default=DEFAULT)
args = parser.parse_args()

image = Image.open(args.photo).convert("RGB")
if args.crop:
    image = image.crop(args.crop)
grey = ImageOps.autocontrast(image.convert("L"), cutoff=1)
small = grey.resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS).filter(ImageFilter.UnsharpMask(1, 90, 0))
cells = [(small.getpixel((x, y)) / 255, x, y) for y in range(HEIGHT) for x in range(WIDTH)]
brightest = sorted(cells, reverse=True)[:LIGHTS]
points = ",".join(f"{x},{y},{round(v * 99)}" for v, x, y in brightest)
args.out.write_text(
    "// 2,977 points: column, row, brightness 0-99. One per person killed on 9/11.\n"
    f"const GRID=[{WIDTH},{HEIGHT}];const PTS=[{points}];\n", "utf-8")
print(f"Wrote {LIGHTS} lights to {args.out}")
