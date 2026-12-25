import { BALBHARATI_XI_BIO, mark } from "../../../figures/book.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/** Own drawings for Cell Structure and Organization (Balbharati Std XI Biology, chapter 5). */

type Tone = FigureElement["tone"];

const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.7): FigureElement => ({
  kind: "box", at, w, h, label, ...(step && { step }), ...(tone && { tone }),
});
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...(step && { step }), ...(tone && { tone }) });
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"], step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label", at, label, labelAt, tone, ...(step && { step }),
});
const ring = (centre: Pt, r: number, step?: number, tone?: Tone): FigureElement => ({ kind: "circle", centre, r, ...(step && { step }), ...(tone && { tone }) });
const rect = (x0: number, y0: number, x1: number, y1: number, tone: Tone = "muted", step?: number): FigureElement => ({
  kind: "curve", points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], tone, ...(step && { step }),
});

const r3 = (v: number) => Math.round(v * 1000) / 1000;
const polar = (c: Pt, r: number, deg: number): Pt => [r3(c[0] + r * Math.cos((deg * Math.PI) / 180)), r3(c[1] + r * Math.sin((deg * Math.PI) / 180))];

// ---- C01 -------------------------------------------------------------------------------------------------

/** Cells split into prokaryotic and eukaryotic, and eukaryotic into plant and animal: one level per intuition point. */
export const cellKinds: Figure = {
  alt: "A tree: Cells at the top branch into Prokaryotic (bacteria) and Eukaryotic; Eukaryotic branches into Plant and Animal",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    box([5, 4.0], 2.2, "Cells", 1),
    arrow([4.3, 3.6], [2.8, 2.8], 2),
    arrow([5.7, 3.6], [7.2, 2.8], 2),
    box([2.4, 2.4], 3.0, "Prokaryotic", 2),
    text([2.4, 1.95], "bacteria", "s", 2),
    box([7.6, 2.4], 3.0, "Eukaryotic", 2),
    arrow([7.1, 2.0], [6.6, 1.2], 3),
    arrow([8.1, 2.0], [8.6, 1.2], 3),
    box([6.3, 0.8], 1.9, "Plant", 3, "good"),
    box([8.85, 0.8], 1.9, "Animal", 3, "good"),
  ],
};

// ---- C02 -------------------------------------------------------------------------------------------------

/** The membrane as a gate: two molecules cross it, one is turned back. */
export const selectiveMembrane: Figure = {
  alt: "A band labelled plasma membrane separates outside from inside; one arrow crosses it inwards and one outwards, and a third arrow stops at the band, labelled blocked",
  axes: "none",
  view: { x: [0, 10], y: [0, 5] },
  elements: [
    { kind: "area", points: [[0.4, 2.2], [9.6, 2.2], [9.6, 2.8], [0.4, 2.8]], tone: "muted", step: 1 },
    text([7.4, 2.0], "plasma membrane", "s", 1),
    text([0.4, 4.4], "outside", "e", 1),
    text([0.4, 0.7], "inside", "e", 1),
    arrow([3.2, 4.4], [3.2, 0.8], 2, "good"),
    text([3.35, 3.9], "in", "e", 2),
    arrow([5.0, 0.8], [5.0, 4.4], 2, "good"),
    text([5.15, 3.9], "out", "e", 2),
    arrow([7.6, 4.6], [7.6, 3.0], 3, "bad"),
    text([7.75, 4.0], "blocked", "e", 3),
  ],
};

// ---- C03 -------------------------------------------------------------------------------------------------

/** Intussusception (wall grows longer), apposition (wall grows thicker) and plasmodesmata between two cells. */
export const wallGrowth: Figure = {
  alt: "Top left: a wall strip with new particles inserted and an arrow showing it grows longer, labelled intussusception, area grows. Top right: new layers laid on an old wall strip and an arrow showing it grows thicker, labelled apposition, thickness grows. Below: two neighbouring cells, cell 1 and cell 2, joined through the wall between them by three plasmodesmata",
  axes: "none",
  view: { x: [0, 10], y: [0, 7.2] },
  elements: [
    // intussusception
    { kind: "area", points: [[0.5, 6.0], [3.2, 6.0], [3.2, 6.4], [0.5, 6.4]], tone: "muted", step: 1 },
    { kind: "point", at: [1.2, 6.2], tone: "good", step: 1 },
    { kind: "point", at: [1.9, 6.2], tone: "good", step: 1 },
    { kind: "point", at: [2.6, 6.2], tone: "good", step: 1 },
    arrow([3.35, 6.2], [4.5, 6.2], 1),
    text([2.4, 5.65], "intussusception", "s", 1, "accent"),
    text([2.4, 5.1], "area grows", "s", 1),
    // apposition
    { kind: "area", points: [[5.6, 5.9], [8.9, 5.9], [8.9, 6.2], [5.6, 6.2]], tone: "muted", step: 2 },
    { kind: "area", points: [[5.6, 6.3], [8.9, 6.3], [8.9, 6.6], [5.6, 6.6]], tone: "good", step: 2 },
    arrow([9.3, 5.9], [9.3, 6.9], 2),
    text([7.3, 5.65], "apposition", "s", 2, "accent"),
    text([7.3, 5.1], "thickness grows", "s", 2),
    // two cells and plasmodesmata
    rect(0.6, 0.9, 4.6, 4.0),
    rect(5.4, 0.9, 9.4, 4.0),
    text([2.6, 2.45], "cell 1", "s", undefined),
    text([7.4, 2.45], "cell 2", "s", undefined),
    { kind: "segment", from: [4.6, 1.7], to: [5.4, 1.7], tone: "accent", step: 3 },
    { kind: "segment", from: [4.6, 2.45], to: [5.4, 2.45], tone: "accent", step: 3 },
    { kind: "segment", from: [4.6, 3.2], to: [5.4, 3.2], tone: "accent", step: 3 },
    text([5.0, 0.7], "plasmodesmata", "s", 3, "accent"),
  ],
};

// ---- C04 -------------------------------------------------------------------------------------------------

/** Rough ER to Golgi to lysosomes, with what each does. */
export const endomembraneFlow: Figure = {
  alt: "Three linked boxes: Rough ER, which makes, passes material to the Golgi, which modifies, which passes it on to Lysosomes, which digest; the arrows between them are labelled moves",
  axes: "none",
  view: { x: [0, 10], y: [1.05, 3.3] },
  elements: [
    box([1.5, 2.3], 2.5, "Rough ER", 1),
    arrow([2.8, 2.3], [4.0, 2.3], 1),
    box([5.0, 2.3], 1.9, "Golgi", 1),
    arrow([6.0, 2.3], [7.2, 2.3], 1),
    box([8.5, 2.3], 2.5, "Lysosomes", 1),
    text([3.4, 2.5], "moves", "n", 3),
    text([6.6, 2.5], "moves", "n", 3),
    text([1.5, 1.85], "makes", "s", 3),
    text([5.0, 1.85], "modifies", "s", 3),
    text([8.5, 1.85], "digests", "s", 3),
  ],
};

/** The book's ER (Fig. 5.8) above its Golgi complex (Fig. 5.9), each 10 wide: side by side their labels are too small. */
const ER_H = 6.519;
const GOLGI_H = 7.077;
export const erGolgi: Figure = {
  alt: "The textbook's endoplasmic reticulum: a network of tubules and sacs joined to the nuclear envelope, its rough part studded with ribosomes and its smooth part without; below it the textbook's Golgi complex, a stack of curved cisternae with a vesicle from the ER arriving at the receiving cis face and new vesicles forming at the trans face",
  axes: "none",
  view: { x: [0, 10], y: [0, ER_H + GOLGI_H] },
  credit: { text: `${BALBHARATI_XI_BIO}, Figs. 5.8 and 5.9`, from: "textbook" },
  elements: [
    { kind: "image", src: "/figures/cell-structure/er.webp", at: [0, ER_H + GOLGI_H], w: 10, h: ER_H },
    { kind: "image", src: "/figures/cell-structure/golgi.webp", at: [0, GOLGI_H], w: 10, h: GOLGI_H },
    mark([1.16, 6.11 + GOLGI_H], 1.98, 0.5, 1),
    mark([8.13, 1.315 + GOLGI_H], 3.47, 1.03, 1),
    mark([7.13, 0.44 + GOLGI_H], 5.38, 0.5, 2),
    mark([4.45, 6.49], 4.6, 1.0, 3),
    mark([5.48, 0.34], 1.75, 0.48, 3),
  ],
};

// ---- C05 -------------------------------------------------------------------------------------------------

/** Mitochondria and plastids compared, one row per intuition point. */
export const mitoPlastidTable: Figure = {
  alt: "A table comparing mitochondria and plastids: job, release energy against make and store food; membrane, double for both; own DNA, yes for both; ribosomes, 70S for both",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    box([4.25, 4.1], 3.6, "Mitochondria"),
    box([7.9, 4.1], 3.6, "Plastids"),
    box([1.25, 3.2], 2.3, "job", 1, "muted"),
    box([4.25, 3.2], 3.6, "release energy", 1, "good"),
    box([7.9, 3.2], 3.6, "make, store food", 1, "good"),
    box([1.25, 2.3], 2.3, "membrane", 2, "muted"),
    box([4.25, 2.3], 3.6, "double", 2),
    box([7.9, 2.3], 3.6, "double", 2),
    box([1.25, 1.4], 2.3, "own DNA", 3, "muted"),
    box([4.25, 1.4], 3.6, "yes", 3),
    box([7.9, 1.4], 3.6, "yes", 3),
    box([1.25, 0.5], 2.3, "ribosomes", 3, "muted"),
    box([4.25, 0.5], 3.6, "70S", 3),
    box([7.9, 0.5], 3.6, "70S", 3),
  ],
};

// ---- C06 -------------------------------------------------------------------------------------------------

/** Nucleolus makes ribosomes, ribosomes make proteins: one link per worked step. */
export const nucleolusChain: Figure = {
  alt: "Three boxes in a row: Nucleolus, an arrow labelled makes, Ribosomes, an arrow labelled make, Proteins",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 1.95] },
  elements: [
    box([1.5, 0.9], 2.6, "Nucleolus", 1),
    arrow([2.9, 0.9], [3.6, 0.9], 1),
    text([3.25, 1.3], "makes", "n", 1),
    box([5.0, 0.9], 2.6, "Ribosomes", 1),
    arrow([6.4, 0.9], [7.1, 0.9], 2),
    text([6.75, 1.3], "make", "n", 2),
    box([8.5, 0.9], 2.6, "Proteins", 2, "good"),
  ],
};

// ---- C07 -------------------------------------------------------------------------------------------------

/** The cytoskeleton's three kinds of filament, with the protein of each (the book's words). */
export const cytoskeletonParts: Figure = {
  alt: "Cytoskeleton branches into three boxes: microtubules (tubulin), microfilaments (actin) and intermediate filaments; under Cytoskeleton its jobs: support, motility, shape",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.0] },
  elements: [
    box([1.6, 2.1], 2.9, "Cytoskeleton", 1),
    arrow([3.1, 2.3], [4.0, 3.2], 2),
    arrow([3.1, 2.1], [4.0, 2.1], 2),
    arrow([3.1, 1.9], [4.0, 1.0], 2),
    box([6.9, 3.3], 5.6, "Microtubules (tubulin)", 2),
    box([6.9, 2.1], 5.6, "Microfilaments (actin)", 2),
    box([6.9, 0.9], 5.6, "Intermediate filaments", 2),
    text([1.6, 1.55], "support, motility,", "s", 3),
    text([1.6, 1.0], "shape", "s", 3),
  ],
};

/** Nine triplets round a hub and spokes, at `c`. */
function centrioleRing(c: Pt, step: number): FigureElement[] {
  const els: FigureElement[] = [ring(c, 0.35, step, "muted")];
  for (let i = 0; i < 9; i++) {
    const a = 90 + i * 40;
    els.push({ kind: "segment", from: polar(c, 0.35, a), to: polar(c, 1.45, a), tone: "muted", step });
    // three tubules in a row, tilted like the book's cartwheel
    for (let k = -1; k <= 1; k++) els.push(ring(polar(polar(c, 1.75, a), 0.33 * k, a + 60), 0.16, step));
  }
  return els;
}

/** Nine doublets round two central singlets (9 + 2) in a sheath, radial spokes between, at `c`. */
function axonemeRing(c: Pt, step: number): FigureElement[] {
  const els: FigureElement[] = [ring([c[0] - 0.24, c[1]], 0.18, step, "good"), ring([c[0] + 0.24, c[1]], 0.18, step, "good"), ring(c, 0.6, step, "muted")];
  for (let i = 0; i < 9; i++) {
    const a = 90 + i * 40;
    els.push({ kind: "segment", from: polar(c, 0.6, a), to: polar(c, 1.5, a), tone: "muted", step });
    for (const k of [-0.5, 0.5]) els.push(ring(polar(polar(c, 1.75, a), 0.33 * k, a + 90), 0.16, step));
  }
  return els;
}

/** A centriole and an axoneme in cross-section, one per worked step. */
export const centrioleVsAxoneme: Figure = {
  alt: "Two cross-sections. Left, labelled centriole, 9 triplets: nine groups of three tubules round a central hub joined to it by spokes, nothing in the middle. Right, labelled axoneme, 9 + 2: nine pairs of tubules round two central tubules in a sheath, a spoke from the sheath to each pair",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.4] },
  elements: [
    ...centrioleRing([2.5, 2.4], 1),
    text([2.5, 4.6], "centriole: 9 triplets", "n", 1, "accent"),
    ...axonemeRing([7.5, 2.4], 2),
    text([7.5, 4.6], "axoneme: 9 + 2", "n", 2, "accent"),
  ],
};

// ---- C08 -------------------------------------------------------------------------------------------------

type Find = { year: string; who: string; step?: number };

/** Discoveries as a vertical list of dates (not to scale: 1831 to 1839 would crowd). */
function discoveries(alt: string, finds: Find[]): Figure {
  const top = finds.length * 0.85 + 0.3;
  const els: FigureElement[] = [{ kind: "segment", from: [2.6, 0.3], to: [2.6, top - 0.2], tone: "muted" }];
  finds.forEach((f, i) => {
    const y = r3(top - 0.6 - i * 0.85);
    els.push(
      { kind: "point", at: [2.6, y], ...(f.step && { step: f.step }) },
      text([2.35, y], f.year, "w", f.step),
      text([2.85, y], f.who, "e", f.step, "accent"),
    );
  });
  return { alt, axes: "none", view: { x: [0, 10], y: [0, r3(top)] }, elements: els };
}

/** From the first cells seen to the cell theory, for the idea slide. */
export const cellTimeline: Figure = discoveries(
  "A list of dates down a line: 1665 Hooke, dead cork cells; late 1600s Leeuwenhoek, live cells; 1831 Brown, the nucleus (the MH Board book says 1881); 1838 Schleiden, plants are cells; 1839 Schwann, animals too; 1855 Virchow, cells from cells",
  [
    { year: "1665", who: "Hooke: dead cork cells" },
    { year: "late 1600s", who: "Leeuwenhoek: live cells" },
    { year: "1831", who: "Brown: nucleus (MH book: 1881)" },
    { year: "1838", who: "Schleiden: plants are cells", step: 4 },
    { year: "1839", who: "Schwann: animals too", step: 4 },
    { year: "1855", who: "Virchow: cells from cells", step: 4 },
  ],
);

/** Schleiden's plants and Schwann's animals join into the cell theory, which leaves one question open. */
export const schleidenSchwann: Figure = {
  alt: "Two boxes, Schleiden: plants and Schwann: animals, both point to a box Cell theory; below it the open question: how do new cells form?",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    box([2.6, 3.7], 4.4, "Schleiden: plants", 1),
    box([7.4, 3.7], 4.4, "Schwann: animals", 2),
    arrow([3.4, 3.3], [4.4, 2.3], 5),
    arrow([6.6, 3.3], [5.6, 2.3], 5),
    box([5.0, 1.9], 3.2, "Cell theory", 5, "good"),
    text([5.0, 1.1], "how do new cells form?", "s", 6, "bad"),
  ],
};

/** Virchow: a cell divides into two; new cells come only from cells. */
export const cellFromCell: Figure = {
  alt: "A cell with a nucleus, labelled pre-existing cell, with two arrows to two new cells; above, omnis cellula e cellula",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    ring([1.9, 2.0], 1.0, 1),
    ring([1.9, 2.0], 0.3, 1, "muted"),
    text([1.9, 0.85], "pre-existing cell", "s", 1),
    arrow([3.0, 2.3], [4.2, 2.8], 1),
    arrow([3.0, 1.7], [4.2, 1.2], 1),
    ring([5.1, 2.95], 0.75, 1, "good"),
    ring([5.1, 2.95], 0.22, 1, "muted"),
    ring([5.1, 1.05], 0.75, 1, "good"),
    ring([5.1, 1.05], 0.22, 1, "muted"),
    text([6.1, 2.0], "new cells", "e", 1),
    text([5.0, 4.0], "omnis cellula e cellula", "n", 2, "accent"),
  ],
};

/**
 * A compound microscope's two lenses as a light path: specimen, objective, enlarged image, eyepiece, eye.
 * `steps` says when each part appears (0: from the start).
 */
export function compoundLenses(alt: string, eyepiece: number, objective: number, steps: { lenses: number; objective: number; eyepiece: number; total: number }): Figure {
  const s = (n: number) => n || undefined;
  return {
    alt,
    axes: "none",
    view: { x: [0, 10], y: [0, 5.9] },
    elements: [
      box([6.2, 0.5], 3.2, "specimen", s(steps.lenses), "muted", 0.55),
      arrow([6.2, 0.85], [6.2, 1.5], s(steps.lenses)),
      box([6.2, 1.9], 3.2, `objective ${objective}×`, s(steps.lenses)),
      arrow([6.2, 2.3], [6.2, 3.55], s(steps.lenses)),
      box([6.2, 3.95], 3.2, `eyepiece ${eyepiece}×`, s(steps.lenses)),
      arrow([6.2, 4.35], [6.2, 5.0], s(steps.lenses)),
      text([6.2, 5.1], "eye", "n", s(steps.lenses)),
      text([4.4, 1.9], "enlarges first", "w", s(steps.objective)),
      text([6.4, 2.95], "enlarged image", "e", s(steps.objective)),
      text([4.4, 3.95], "enlarges again", "w", s(steps.eyepiece)),
      box([2.2, 0.5], 3.8, `${eyepiece} × ${objective} = ${eyepiece * objective}×`, s(steps.total), "good", 0.55),
    ],
  };
}

/** The other parts of a compound microscope, stacked along the light's path (a schematic, not to scale). */
export const microscopeParts: Figure = {
  alt: "A schematic column of microscope parts from the bottom up: mirror or lamp, diaphragm, condenser, stage with clips, objective, eyepiece, with arrows of light going up from the mirror to the eyepiece; beside it the coarse and fine adjustment knobs",
  axes: "none",
  view: { x: [0, 10], y: [0, 7.2] },
  elements: [
    arrow([4.5, 1.15], [4.5, 1.65], 2, "good"),
    arrow([4.5, 2.35], [4.5, 2.75], 2, "good"),
    arrow([4.5, 3.45], [4.5, 3.95], 2, "good"),
    arrow([4.5, 4.6], [4.5, 5.18], 2, "good"),
    arrow([4.5, 5.8], [4.5, 6.28], 2, "good"),
    box([4.5, 6.6], 2.6, "eyepiece", undefined, "muted", 0.6),
    box([4.5, 5.5], 2.6, "objective", undefined, "muted", 0.6),
    box([4.5, 4.3], 4.0, "stage + clips", 1, undefined, 0.6),
    box([4.5, 3.1], 2.6, "condenser", 3, undefined, 0.6),
    box([4.5, 2.0], 2.6, "diaphragm", 3, undefined, 0.6),
    box([4.5, 0.8], 4.0, "mirror or lamp", 2, undefined, 0.6),
    text([4.75, 1.4], "light", "e", 2),
    box([8.4, 5.5], 2.9, "coarse knob", 4, "muted", 0.6),
    box([8.4, 4.6], 2.9, "fine knob", 4, "muted", 0.6),
  ],
};

/** Light and electron microscopes compared, one row per point. */
export const microscopeTable: Figure = {
  alt: "A table comparing the light and electron microscope: source, light against electron beam; focused by, glass lenses against magnets; shows, 1000 times or more against far finer detail; specimen, living cells against dead, in a vacuum",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.8] },
  elements: [
    box([4.6, 4.3], 3.6, "Light"),
    box([8.1, 4.3], 3.4, "Electron"),
    box([1.4, 3.4], 2.6, "source", undefined, "muted"),
    box([4.6, 3.4], 3.6, "light", 1),
    box([8.1, 3.4], 3.4, "electron beam", 3),
    box([1.4, 2.5], 2.6, "focused by", undefined, "muted"),
    box([4.6, 2.5], 3.6, "glass lenses", 1),
    box([8.1, 2.5], 3.4, "magnets", 3),
    box([1.4, 1.6], 2.6, "shows", undefined, "muted"),
    box([4.6, 1.6], 3.6, "1000× or more", 1),
    box([8.1, 1.6], 3.4, "finer detail", 4),
    box([1.4, 0.7], 2.6, "specimen", undefined, "muted"),
    box([4.6, 0.7], 3.6, "living cells", 2, "good"),
    box([8.1, 0.7], 3.4, "dead, in vacuum", 5, "bad"),
  ],
};
