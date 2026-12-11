"""Generate the site icon: a lowercase "ic" monogram in the site's own theme.

- Gloock (the hero's display serif), in --ink, on --paper, square corners
  like the rest of the site.
- The i's round dot is swapped for a square in --blue: the same small blue mark
  that sits beside the hero kicker ("Product · Design · Engineering").
The letters are converted to outlines, so the icon looks the same in browsers
that don't have the font.

Writes public/favicon.svg, plus PNG fallbacks if rsvg-convert is installed:
public/favicon-32.png and public/apple-touch-icon.png (180 px).

    npm install            # provides the Gloock font file
    pip install fonttools
    python3 tools/favicon.py
"""
import shutil
import subprocess
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "node_modules/@fontsource/gloock/files/gloock-latin-400-normal.woff"
PAPER, INK, BLUE = "#f3ecd8", "#231815", "#2f4f73"   # --paper, --ink, --blue in src/styles.css
SIZE = 32
CAP, TRACK, BASELINE = 19, -0.3, 25                   # cap height and baseline in icon px


def main():
    font = TTFont(FONT)
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    k = CAP / font["OS/2"].sCapHeight
    names = [cmap[ord("i")], cmap[ord("c")]]

    # centre the pair on its ink, not its advance widths
    x, lo, hi = 0.0, float("inf"), float("-inf")
    for n in names:
        bp = BoundsPen(gs)
        gs[n].draw(bp)
        lo, hi = min(lo, x + bp.bounds[0] * k), max(hi, x + bp.bounds[2] * k)
        x += gs[n].width * k + TRACK
    x0 = x = SIZE / 2 - (lo + hi) / 2

    pen = SVGPathPen(gs)
    for n in names:
        gs[n].draw(TransformPen(pen, (k, 0, 0, -k, x, BASELINE)))
        x += gs[n].width * k + TRACK

    # the i's dot: every outline point above the x-height
    rec = DecomposingRecordingPen(gs)
    gs[names[0]].draw(rec)
    xh = font["OS/2"].sxHeight
    dot = [p for _, args in rec.value for p in args if isinstance(p, tuple) and p[1] > xh + 40]
    dx0, dx1 = min(p[0] for p in dot), max(p[0] for p in dot)
    dy0, dy1 = min(p[1] for p in dot), max(p[1] for p in dot)
    side = (dx1 - dx0) * k * 0.95
    cx, cy = x0 + (dx0 + dx1) / 2 * k, BASELINE - (dy0 + dy1) / 2 * k
    cut = BASELINE - (xh + 40) * k   # hide everything of the i above this line (the round dot)

    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SIZE} {SIZE}">'
        f'<mask id="m"><rect width="{SIZE}" height="{SIZE}" fill="#fff"/>'
        f'<rect width="{SIZE}" height="{cut:.2f}" fill="#000"/></mask>'
        f'<rect width="{SIZE}" height="{SIZE}" fill="{PAPER}"/>'
        f'<path d="{pen.getCommands()}" fill="{INK}" mask="url(#m)"/>'
        f'<rect x="{cx - side / 2:.2f}" y="{cy - side / 2:.2f}" width="{side:.2f}" height="{side:.2f}" fill="{BLUE}"/>'
        "</svg>\n"
    )
    out = ROOT / "public/favicon.svg"
    out.write_text(svg)
    print(f"public/favicon.svg: {len(svg)} bytes")

    if shutil.which("rsvg-convert"):
        for name, px in (("favicon-32.png", 32), ("apple-touch-icon.png", 180)):
            subprocess.run(["rsvg-convert", "-w", str(px), "-h", str(px), str(out), "-o", str(ROOT / "public" / name)], check=True)
            print(f"public/{name}")
    else:
        print("rsvg-convert not found: PNG fallbacks not regenerated")


if __name__ == "__main__":
    main()
