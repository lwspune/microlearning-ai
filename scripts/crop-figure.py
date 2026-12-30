"""Crop a figure off a textbook PDF page into public/figures/<chapter>/<name>.webp.

    python scripts/crop-figure.py <book.pdf> <page> <x0> <y0> <x1> <y1> public/figures/<chapter>/<name>.webp [blank=x0,y0,x1,y1 ...] [rotate]

<page> counts from 1 as the PDF viewer does; the box is in page FRACTIONS (0 to 1, origin top left), the way
PYQ Vault's figure briefs give them. The page is rendered at 3x, so the book's labels (text in the PDF) stay
sharp, then the white margin around the drawing is trimmed and the picture is saved at most 900 px wide.
Prints the size, which gives the image element's aspect ratio (w / h). A `blank=` box (page fractions too) is
painted white first: a line of the book's text that pokes into the figure's box.
Then it lists the book's labels inside the picture as figure coordinates (the view is x 0 to 10, y 0 to 10 / ratio,
y up), so a `box` element can be put exactly on the label a slide talks about.
`rotate` turns a map printed sideways (its top to the page's left) upright; its labels are then not listed.
Needs PyMuPDF (fitz) and Pillow.
"""
import io
import sys

import fitz
from PIL import Image, ImageChops

MAX_WIDTH = 900


def main(pdf, page, x0, y0, x1, y1, out, *blanks):
    rotate = "rotate" in blanks
    blanks = [b for b in blanks if b != "rotate"]
    doc = fitz.open(pdf)
    pg = doc[int(page) - 1]
    r = pg.rect
    for b in blanks:
        bx0, by0, bx1, by1 = map(float, b.removeprefix("blank=").split(","))
        pg.draw_rect(fitz.Rect(r.x0 + bx0 * r.width, r.y0 + by0 * r.height, r.x0 + bx1 * r.width, r.y0 + by1 * r.height),
                     color=(1, 1, 1), fill=(1, 1, 1), overlay=True)
    clip = fitz.Rect(r.x0 + float(x0) * r.width, r.y0 + float(y0) * r.height, r.x0 + float(x1) * r.width, r.y0 + float(y1) * r.height)
    pix = pg.get_pixmap(matrix=fitz.Matrix(3, 3), clip=clip, alpha=False)
    img = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
    bg = Image.new("RGB", img.size, (255, 255, 255))
    box = ImageChops.difference(img, bg).convert("L").point(lambda v: 255 if v > 18 else 0).getbbox()
    left, top = 0, 0
    if box:
        pad = 12
        left, top = max(box[0] - pad, 0), max(box[1] - pad, 0)
        img = img.crop((left, top, min(box[2] + pad, img.width), min(box[3] + pad, img.height)))
    if rotate:
        img = img.transpose(Image.Transpose.ROTATE_270)
    cw, ch = img.width, img.height  # cropped size at 3x, before any resize
    if img.width > MAX_WIDTH:
        img = img.resize((MAX_WIDTH, round(img.height * MAX_WIDTH / img.width)), Image.LANCZOS)
    img.save(out, "WEBP", quality=82, method=6)
    ratio = img.width / img.height
    print(f"{out}: {img.width} x {img.height} (w/h {ratio:.3f}; view x 0-10, y 0-{10 / ratio:.3f})")
    if rotate:
        return
    # Labels: each text line inside the clip, as a centre and size in view units.
    for b in pg.get_text("dict", clip=clip)["blocks"]:
        for line in b.get("lines", []):
            text = "".join(sp["text"] for sp in line["spans"]).strip()
            if not text:
                continue
            x0p, y0p, x1p, y1p = ((v - o) * 3 for v, o in zip(line["bbox"], (clip.x0, clip.y0, clip.x0, clip.y0)))
            x0p, x1p, y0p, y1p = x0p - left, x1p - left, y0p - top, y1p - top
            if x1p < 0 or y1p < 0 or x0p > cw or y0p > ch:
                continue
            u = 10 / cw
            cx, cy = (x0p + x1p) / 2 * u, 10 / ratio - (y0p + y1p) / 2 * u
            print(f"  label {text[:30]!r}: at [{cx:.2f}, {cy:.2f}] w {(x1p - x0p) * u:.2f} h {(y1p - y0p) * u:.2f}")


if __name__ == "__main__":
    if len(sys.argv) < 8:
        sys.exit(__doc__)
    main(*sys.argv[1:])
