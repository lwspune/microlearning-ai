"""Crop a figure off a textbook PDF page into public/figures/<chapter>/<name>.webp.

    python scripts/crop-figure.py <book.pdf> <page> <x0> <y0> <x1> <y1> public/figures/<chapter>/<name>.webp

<page> counts from 1 as the PDF viewer does; the box is in page FRACTIONS (0 to 1, origin top left), the way
PYQ Vault's figure briefs give them. The page is rendered at 3x, so the book's labels (text in the PDF) stay
sharp, then the white margin around the drawing is trimmed and the picture is saved at most 900 px wide.
Prints the size, which gives the image element's aspect ratio (w / h).
Needs PyMuPDF (fitz) and Pillow.
"""
import io
import sys

import fitz
from PIL import Image, ImageChops

MAX_WIDTH = 900


def main(pdf, page, x0, y0, x1, y1, out):
    doc = fitz.open(pdf)
    pg = doc[int(page) - 1]
    r = pg.rect
    clip = fitz.Rect(r.x0 + float(x0) * r.width, r.y0 + float(y0) * r.height, r.x0 + float(x1) * r.width, r.y0 + float(y1) * r.height)
    pix = pg.get_pixmap(matrix=fitz.Matrix(3, 3), clip=clip, alpha=False)
    img = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
    bg = Image.new("RGB", img.size, (255, 255, 255))
    box = ImageChops.difference(img, bg).convert("L").point(lambda v: 255 if v > 18 else 0).getbbox()
    if box:
        pad = 12
        img = img.crop((max(box[0] - pad, 0), max(box[1] - pad, 0), min(box[2] + pad, img.width), min(box[3] + pad, img.height)))
    if img.width > MAX_WIDTH:
        img = img.resize((MAX_WIDTH, round(img.height * MAX_WIDTH / img.width)), Image.LANCZOS)
    img.save(out, "WEBP", quality=82, method=6)
    print(f"{out}: {img.width} x {img.height} (w/h {img.width / img.height:.3f})")


if __name__ == "__main__":
    if len(sys.argv) != 8:
        sys.exit(__doc__)
    main(*sys.argv[1:])
