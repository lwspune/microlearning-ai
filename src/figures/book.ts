import type { Figure, FigureElement, Pt } from "@/content/types";

/** Book names for credits: "<book>, Fig. 12.1". */
export const BALBHARATI_XI_BIO = "Balbharati Std XI Biology";
export const BALBHARATI_XII_BIO = "Balbharati Std XII Biology";
export const BALBHARATI_XI_GEO = "Balbharati Std XI Geography";
export const BALBHARATI_XII_GEO = "Balbharati Std XII Geography";

const r = (v: number) => Math.round(v * 1000) / 1000;

/**
 * A figure cropped off the textbook (scripts/crop-figure.py prints `ratio` = width / height and the labels'
 * positions). The picture fills a view 10 wide; `marks` go on top of it.
 */
export function bookFigure(o: { src: string; ratio: number; book: string; fig: string; alt: string; marks?: FigureElement[] }): Figure {
  const h = r(10 / o.ratio);
  return {
    alt: o.alt,
    axes: "none",
    view: { x: [0, 10], y: [0, h] },
    credit: { text: `${o.book}, ${o.fig}`, from: "textbook" },
    elements: [{ kind: "image", src: o.src, at: [0, h], w: 10, h }, ...(o.marks ?? [])],
  };
}

/**
 * A box around one of the book's labels (its centre and size from crop-figure.py), shown from `step`.
 * It is moved in from the picture's left or right edge, if need be, so it is not cut off.
 */
export function mark(at: Pt, w: number, h: number, step?: number): FigureElement {
  const bw = r(w + 0.3);
  const x = r(Math.min(Math.max(at[0], bw / 2), 10 - bw / 2));
  return { kind: "box", at: [x, at[1]], w: bw, h: r(h + 0.3), tone: "bad", ...(step !== undefined && { step }) };
}
