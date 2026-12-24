import { describe, expect, it } from "vitest";
import { validateFigure } from "@/content/validate";
import { BALBHARATI_XI_BIO, bookFigure, mark } from "./book";

describe("bookFigure", () => {
  const f = bookFigure({
    src: "/figures/photosynthesis/chloroplast.webp",
    ratio: 1.054,
    book: BALBHARATI_XI_BIO,
    fig: "Fig. 12.1",
    alt: "The textbook's chloroplast, cut open to show grana in the stroma",
    marks: [mark([1.49, 7.37], 1.53, 0.48, 1)],
  });

  it("fills a 10-wide view of the picture's shape, picture first, with the book's credit", () => {
    expect(f.view).toEqual({ x: [0, 10], y: [0, 9.488] });
    expect(f.elements[0]).toEqual({ kind: "image", src: "/figures/photosynthesis/chloroplast.webp", at: [0, 9.488], w: 10, h: 9.488 });
    expect(f.credit).toEqual({ text: "Balbharati Std XI Biology, Fig. 12.1", from: "textbook" });
    expect(validateFigure(f, "book")).toEqual([]);
  });

  it("marks a book label with a box a little larger than it, appearing at its step", () => {
    expect(f.elements[1]).toEqual({ kind: "box", at: [1.49, 7.37], w: 1.83, h: 0.78, tone: "bad", step: 1 });
  });

  it("keeps a mark inside the picture's width, so a label at the edge is not cut off", () => {
    expect(mark([8.94, 3.66], 1.93, 0.95)).toMatchObject({ at: [8.885, 3.66], w: 2.23 });
    expect(mark([0.2, 1], 1, 0.3)).toMatchObject({ at: [0.65, 1] });
  });
});
