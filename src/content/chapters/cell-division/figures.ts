import { BALBHARATI_XI_BIO, mark } from "../../../figures/book.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Cell Division (Balbharati Std XI Biology, chapter 7): own drawings (the cell cycle wheel, stage
 * orders, schematics) with the book's terms, and the book's stage pictures put together where one slide needs
 * several. Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, tone?: Tone, step?: number, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...(tone && { tone }), ...st(step) });
const arrow = (from: Pt, to: Pt, tone?: Tone, step?: number): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...st(step) });
const line = (from: Pt, to: Pt, tone: Tone = "muted", step?: number): FigureElement => ({ kind: "segment", from, to, tone, ...st(step) });
const text = (at: Pt, label: string, labelAt: At = "n", tone: Tone = "muted", step?: number): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });
const r2 = (v: number) => Math.round(v * 100) / 100;
/** Points on a circle from angle a0 to a1 (degrees). */
const arcPts = (c: Pt, r: number, a0: number, a1: number, n = 6): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [r2(c[0] + r * Math.cos(a)), r2(c[1] + r * Math.sin(a))] as Pt;
  });
const polar = (c: Pt, r: number, a: number): Pt => arcPts(c, r, a, a, 1)[0];
/** A round cell, its label (chromosome number) in the middle. */
const cell = (c: Pt, r: number, label: string, tone?: Tone, step?: number): FigureElement => ({
  kind: "area",
  points: arcPts(c, r, 0, 345, 23),
  ...(label && { label }),
  ...(tone && { tone }),
  ...st(step),
});
/** A ring segment from angle a0 to a1 (degrees, either direction), its label in the middle. */
const sector = (c: Pt, rIn: number, rOut: number, a0: number, a1: number, tone: Tone): FigureElement => ({
  kind: "area",
  points: [...arcPts(c, rOut, a0, a1, 12), ...arcPts(c, rIn, a1, a0, 12)],
  tone,
});

// ---- C01 The cell cycle -----------------------------------------------------------------------------------

const CC: Pt = [4.2, 3.4];
const R_IN = 1.3, R_OUT = 2.1;
/** Clockwise from the top, as in the book's Fig. 7.1: G1, S, G2, then M back to the top. */
const PHASES = [
  { name: "G₁", a0: 90, a1: -40, time: "8 h or more", at: "e" as At, tone: "good" as Tone },
  { name: "S", a0: -40, a1: -150, time: "6–8 h", at: "s" as At, tone: "good" as Tone },
  { name: "G₂", a0: -150, a1: -220, time: "2–5 h", at: "w" as At, tone: "good" as Tone },
  { name: "M", a0: 140, a1: 90, time: "1–3 h", at: "nw" as At, tone: "bad" as Tone },
];

/** Idea slide: the cell cycle as a wheel (after the book's Fig. 7.1). */
export const cellCycleWheel: Figure = {
  alt: "A wheel of four segments read clockwise from the top: G1, S, G2 and M, with an arrow showing the direction. A key marks G1, S and G2 as interphase and M as the M phase, with times: G1 8 hours or more, S 6 to 8 hours, G2 2 to 5 hours, M 1 to 3 hours. A mark late in G1 is labelled control point",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 6.6] },
  elements: [
    ...PHASES.map((p) => sector(CC, R_IN, R_OUT, p.a0, p.a1, p.tone)),
    ...PHASES.map((p) => {
      const [x, y] = polar(CC, (R_IN + R_OUT) / 2, (p.a0 + p.a1) / 2);
      return text([x, r2(y + 0.22)], p.name, "s", p.tone);
    }),
    arrow([3.7, 5.85], [4.8, 5.85], "accent"),
    ...PHASES.map((p) => text(polar(CC, 2.3, (p.a0 + p.a1) / 2), p.time, p.at, "muted", 2)),
    box([8.4, 6.15], 2.6, "Interphase", "good", 2, 0.55),
    box([8.4, 5.45], 2.6, "M phase", "bad", 2, 0.55),
    line(polar(CC, R_IN - 0.1, -25), polar(CC, 2.55, -25), "bad", 3),
    text(polar(CC, 2.6, -25), "control point", "e", "bad", 3),
  ],
};

/** Formal "Phases": one row per phase with its time and what happens. */
export const phaseTable: Figure = {
  alt: "A table of the four phases: G1, 8 hours or more, growth and the main control point; S, 6 to 8 hours, DNA copied and histones made; G2, 2 to 5 hours, preparation; M, 1 to 3 hours, mitosis and cytokinesis",
  axes: "none",
  view: { x: [0, 10], y: [0.5, 4.2] },
  elements: ([
    ["G₁", "8 h or more", "growth, control point", "good", 1],
    ["S", "6–8 h", "DNA copied, histones", "good", 2],
    ["G₂", "2–5 h", "preparation", "good", 3],
    ["M", "1–3 h", "mitosis, cytokinesis", "bad", 3],
  ] as const).flatMap(([ph, time, what, tone, step], i) => {
    const y = 3.7 - i * 0.9;
    return [box([1.0, y], 1.6, ph, tone, step, 0.7), box([3.3, y], 2.6, time, "muted", step, 0.7), box([7.3, y], 5.0, what, tone, step, 0.7)];
  }),
};

/** Formal "Control and amitosis": lost control leads to cancer; amitosis drawn as a nucleus that splits. */
export const amitosis: Figure = {
  alt: "Top: G1 control lost leads to endless division, which is cancer. Below, amitosis (direct division) in three cells: the nucleus elongates, then constricts in the middle, then splits so that two daughter cells form. Last, a note: no spindle, nuclear membrane stays",
  axes: "none",
  view: { x: [0, 10], y: [-0.15, 4.9] },
  elements: [
    box([1.8, 4.4], 3.4, "G₁ control lost", "bad", 1),
    arrow([3.55, 4.4], [4.05, 4.4], "bad", 1),
    box([5.9, 4.4], 3.6, "endless division", "bad", 1),
    arrow([7.75, 4.4], [8.25, 4.4], "bad", 1),
    box([9.1, 4.4], 1.6, "cancer", "bad", 1),
    text([5.0, 3.35], "Amitosis (direct division)", "n", "accent", 2),
    { kind: "ellipse", centre: [1.5, 2.3], rx: 1.3, ry: 0.85, tone: "muted", step: 2 },
    { kind: "ellipse", centre: [1.5, 2.3], rx: 0.65, ry: 0.32, tone: "accent", step: 2 },
    arrow([2.95, 2.3], [3.55, 2.3], "muted", 2),
    { kind: "ellipse", centre: [5.0, 2.3], rx: 1.3, ry: 0.85, tone: "muted", step: 2 },
    { kind: "circle", centre: [4.72, 2.3], r: 0.33, tone: "accent", step: 2 },
    { kind: "circle", centre: [5.28, 2.3], r: 0.33, tone: "accent", step: 2 },
    arrow([6.45, 2.3], [7.05, 2.3], "muted", 2),
    { kind: "circle", centre: [7.8, 2.3], r: 0.68, tone: "muted", step: 2 },
    { kind: "circle", centre: [9.16, 2.3], r: 0.68, tone: "muted", step: 2 },
    { kind: "circle", centre: [7.8, 2.3], r: 0.3, tone: "accent", step: 2 },
    { kind: "circle", centre: [9.16, 2.3], r: 0.24, tone: "accent", step: 2 },
    text([1.5, 1.4], "elongates", "s", "accent", 2),
    text([5.0, 1.4], "constricts", "s", "accent", 2),
    text([8.48, 1.4], "splits in two", "s", "accent", 2),
    text([5.0, 0.55], "no spindle; nuclear membrane stays", "s", "bad", 3),
  ],
};

/** Worked example: G1, S, G2, M in a row; S (DNA copied) lights up, then G2. */
export const whichPhase: Figure = {
  alt: "Four boxes in a row joined by arrows: G1, S, G2, M. S is marked DNA copied; then G2 is marked as the phase after copying and before M",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 2.0] },
  elements: [
    ...([[1.2, "G₁"], [3.75, "S"], [6.3, "G₂"], [8.85, "M"]] as const).map(([x, l]) => box([x, 1.5], 1.6, l, "muted", undefined, 0.7)),
    arrow([2.05, 1.5], [2.9, 1.5]),
    arrow([4.6, 1.5], [5.45, 1.5]),
    arrow([7.15, 1.5], [8.0, 1.5]),
    box([3.75, 1.5], 1.6, "S", "good", 1, 0.7),
    text([3.75, 1.05], "DNA copied", "s", "good", 1),
    box([6.3, 1.5], 1.6, "G₂", "accent", 2, 0.7),
    text([6.3, 1.05], "before M", "s", "accent", 2),
  ],
};

// ---- C02 Mitosis --------------------------------------------------------------------------------------------

/** Idea slide: one 2n cell gives two 2n cells; the four stages, then cytokinesis. */
export const mitosisIdea: Figure = {
  alt: "A parent cell marked 2n with arrows to two daughter cells, each marked 2n; homotypic: number unchanged. Below, the stages in order: prophase, metaphase, anaphase, telophase, then cytokinesis",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 5.6] },
  elements: [
    cell([1.4, 4.0], 0.8, "2n", "muted"),
    arrow([2.3, 4.2], [3.6, 4.65]),
    arrow([2.3, 3.8], [3.6, 3.35]),
    cell([4.35, 4.75], 0.62, "2n", "good"),
    cell([4.35, 3.25], 0.62, "2n", "good"),
    text([5.4, 4.3], "homotypic:", "e", "accent", 3),
    text([5.4, 3.7], "number unchanged", "e", "accent", 3),
    box([1.6, 2.0], 2.6, "Prophase", "accent", 2),
    arrow([2.95, 2.0], [3.65, 2.0], "muted", 2),
    box([5.0, 2.0], 2.6, "Metaphase", "accent", 2),
    arrow([6.35, 2.0], [7.05, 2.0], "muted", 2),
    box([8.4, 2.0], 2.6, "Anaphase", "accent", 2),
    arrow([8.4, 1.65], [8.4, 1.15], "muted", 2),
    box([8.4, 0.8], 2.6, "Telophase", "accent", 2),
    arrow([7.05, 0.8], [6.35, 0.8], "muted", 2),
    box([5.0, 0.8], 2.6, "Cytokinesis", "good", 2),
  ],
};

/**
 * Formal "Stages": the book's late prophase, metaphase, anaphase and telophase pictures (Figs. 7.2 to 7.5, the
 * drawings without the book's small labels) in a 2 x 2 grid. Each stage has its name, and the parts its point
 * names are labelled at full size with leader lines: a half-width crop would shrink the book's own labels to
 * about 6 px on a phone.
 */
const STAGE_H = 3.2; // picture height in each grid cell
/** A stage picture of wPx x hPx pixels, h tall, centred on x = cx, its top at y = top; `at` maps a pixel to the view. */
const stagePic = (name: string, wPx: number, hPx: number, cx: number, top: number, h = STAGE_H) => {
  const w = r2((h * wPx) / hPx), x0 = r2(cx - w / 2);
  return {
    image: { kind: "image", src: `/figures/cell-division/stage-${name}.webp`, at: [x0, top], w, h: r2(h) } as FigureElement,
    at: (px: number, py: number): Pt => [r2(x0 + (px / wPx) * w), r2(top - (py / hPx) * h)],
  };
};
const ROW1 = 10, ROW2 = 4.85; // top of each grid row
const PRO = stagePic("prophase", 398, 400, 2.5, ROW1 - 1.2);
const META = stagePic("metaphase", 432, 420, 7.5, ROW1 - 1.2);
const ANA = stagePic("anaphase", 414, 426, 2.5, ROW2 - 1.2);
const TELO_H = r2((4.8 * 424) / 700);
const TELO = stagePic("telophase", 700, 424, 7.5, r2(ROW2 - 1.2 - (STAGE_H - TELO_H) / 2), TELO_H);
/** A part's label above (y = row top - 1.1) or below (row top - 4.45) its picture, with its leader lines. */
const partLabel = (cx: number, rowTop: number, above: boolean, label: string, step: number, to: Pt[]): FigureElement[] => {
  const y = r2(above ? rowTop - 1.1 : rowTop - 4.45), y0 = r2(above ? rowTop - 1.0 : rowTop - 4.55);
  const xs = to.length === 1 ? [to[0][0]] : [cx - 0.2, cx + 0.2];
  return [text([cx, y], label, above ? "n" : "s", "bad", step), ...to.map((p, i) => line([r2(xs[i]), y0], p, "bad", step))];
};
export const mitosisStages: Figure = {
  alt: "The textbook's four stages of mitosis in a grid. Prophase: condensed chromosomes inside a fading, dashed nuclear membrane. Metaphase: chromosomes in a line across the middle, the metaphase plate, with spindle fibres from the two poles. Anaphase: two groups of chromatids near the two poles, arrows showing them moving to opposite poles. Telophase: two daughter nuclei in two daughter cells",
  axes: "none",
  view: { x: [0, 10], y: [-0.2, 10] },
  credit: { text: `${BALBHARATI_XI_BIO}, Figs. 7.2 to 7.5`, from: "textbook" },
  elements: [
    PRO.image, META.image, ANA.image, TELO.image,
    text([0, ROW1 - 0.25], "Prophase", "e", "accent"),
    text([5, ROW1 - 0.25], "Metaphase", "e", "accent"),
    text([0, ROW2 - 0.25], "Anaphase", "e", "accent"),
    text([5, ROW2 - 0.25], "Telophase", "e", "accent"),
    ...partLabel(2.5, ROW1, true, "condensed chromosomes", 1, [PRO.at(160, 138)]),
    ...partLabel(2.5, ROW1, false, "nuclear membrane fades", 1, [PRO.at(276, 284)]),
    ...partLabel(7.5, ROW1, true, "spindle fibres", 2, [META.at(122, 105)]),
    ...partLabel(7.5, ROW1, false, "metaphase plate", 2, [META.at(220, 385)]),
    ...partLabel(2.5, ROW2, true, "chromatids separate", 3, [ANA.at(250, 132)]),
    arrow([4.45, 2.35], [4.45, 3.3], "bad", 3),
    arrow([4.45, 1.75], [4.45, 0.8], "bad", 3),
    text([2.5, r2(ROW2 - 4.45)], "move to opposite poles", "s", "bad", 3),
    ...partLabel(7.5, ROW2, true, "daughter nuclei", 3, [TELO.at(200, 150), TELO.at(485, 150)]),
    ...partLabel(7.5, ROW2, false, "daughter cells", 3, [TELO.at(126, 360), TELO.at(576, 360)]),
  ],
};

/** Formal "Significance": growth, equal sharing, asexual reproduction, each beside a small picture. */
export const mitosisUses: Figure = {
  alt: "Three rows. One cell becomes two, then four: growth and repair. A 2n cell gives two 2n cells: equal chromosomes and cytoplasm. One cell gives two separate cells: asexual reproduction",
  axes: "none",
  view: { x: [0, 10], y: [0.1, 4.3] },
  elements: [
    cell([0.6, 3.6], 0.3, "", "good", 1),
    arrow([1.0, 3.6], [1.55, 3.6], "muted", 1),
    cell([1.95, 3.6], 0.3, "", "good", 1),
    cell([2.6, 3.6], 0.3, "", "good", 1),
    arrow([3.0, 3.6], [3.55, 3.6], "muted", 1),
    ...([[3.95, 3.92], [4.6, 3.92], [3.95, 3.28], [4.6, 3.28]] as const).map(([x, y]) => cell([x, y], 0.3, "", "good", 1)),
    text([5.4, 3.6], "growth and repair", "e", "good", 1),
    cell([0.8, 2.15], 0.5, "2n", "accent", 2),
    arrow([1.4, 2.15], [2.05, 2.15], "muted", 2),
    cell([2.6, 2.15], 0.5, "2n", "accent", 2),
    cell([3.6, 2.15], 0.5, "2n", "accent", 2),
    text([5.4, 2.4], "equal chromosomes", "e", "accent", 2),
    text([5.4, 1.9], "and cytoplasm", "e", "accent", 2),
    cell([0.8, 0.7], 0.45, "", "muted", 3),
    arrow([1.35, 0.7], [2.0, 0.7], "muted", 3),
    cell([2.5, 0.7], 0.45, "", "muted", 3),
    cell([3.95, 0.7], 0.45, "", "muted", 3),
    text([5.4, 0.7], "asexual reproduction", "e", "muted", 3),
  ],
};

// ---- C03 Meiosis I ------------------------------------------------------------------------------------------

/** Idea slide: 2n gives four n cells in two divisions; meiosis I halves the number; prophase I's five sub-stages. */
export const meiosisIdea: Figure = {
  alt: "A 2n cell: meiosis I gives two n cells, meiosis II gives four n cells, the gametes or spores. Meiosis I is marked reduction, 2n to n. Below, prophase I's five sub-stages in order: leptotene, zygotene, pachytene, diplotene, diakinesis",
  axes: "none",
  view: { x: [0, 10], y: [0.4, 6.1] },
  elements: [
    cell([1.0, 4.2], 0.6, "2n", "muted"),
    arrow([1.7, 4.4], [3.7, 4.8]),
    arrow([1.7, 4.0], [3.7, 3.6]),
    text([2.7, 5.0], "Meiosis I", "n", "accent"),
    cell([4.3, 4.85], 0.5, "n", "good"),
    cell([4.3, 3.55], 0.5, "n", "good"),
    arrow([4.9, 4.95], [7.0, 5.2], "muted"),
    arrow([4.9, 4.75], [7.0, 4.55], "muted"),
    arrow([4.9, 3.65], [7.0, 3.85], "muted"),
    arrow([4.9, 3.45], [7.0, 3.2], "muted"),
    text([5.95, 5.35], "Meiosis II", "n", "muted"),
    ...[5.2, 4.55, 3.85, 3.2].map((y) => cell([7.35, y], 0.3, "n", "good")),
    text([7.85, 4.4], "gametes", "e", "good"),
    text([7.85, 3.95], "or spores", "e", "good"),
    text([2.1, 3.3], "reduction: 2n → n", "s", "accent", 2),
    box([1.6, 2.3], 2.5, "Leptotene", "accent", 3, 0.55),
    arrow([2.9, 2.3], [3.7, 2.3], "muted", 3),
    box([5.0, 2.3], 2.5, "Zygotene", "accent", 3, 0.55),
    arrow([6.3, 2.3], [7.1, 2.3], "muted", 3),
    box([8.4, 2.3], 2.5, "Pachytene", "accent", 3, 0.55),
    arrow([8.4, 1.98], [8.4, 1.32], "muted", 3),
    box([8.4, 1.0], 2.5, "Diplotene", "accent", 3, 0.55),
    arrow([7.1, 1.0], [6.3, 1.0], "muted", 3),
    box([5.0, 1.0], 2.5, "Diakinesis", "accent", 3, 0.55),
    text([0.2, 1.0], "Prophase I", "e", "accent", 3),
  ],
};

/** Formal "Later stages": the book's metaphase I (Fig. 7.8) above its anaphase I (Fig. 7.9). */
const M1_H = 10 / 1.991, A1_H = 10 / 1.594;
const LS_H = Math.round((0.6 + M1_H + 0.6 + A1_H) * 1000) / 1000;
const M1_Y = LS_H - 0.6 - M1_H; // bottom of the metaphase I picture
export const meiosisOneLater: Figure = {
  alt: "The textbook's metaphase I: tetrads of recombined chromosomes lined up at the equator between two poles. Below it the textbook's anaphase I: chromosomes, each still with its sister chromatids, pulled to opposite poles by the spindle apparatus, with astral rays, interpolar and chromosomal fibres",
  axes: "none",
  view: { x: [0, 10], y: [0, LS_H] },
  credit: { text: `${BALBHARATI_XI_BIO}, Figs. 7.8 and 7.9`, from: "textbook" },
  elements: [
    { kind: "image", src: "/figures/cell-division/metaphase-one.webp", at: [0, M1_Y + M1_H], w: 10, h: M1_H },
    { kind: "image", src: "/figures/cell-division/anaphase-one.webp", at: [0, A1_H], w: 10, h: A1_H },
    text([0.1, r2(LS_H - 0.3)], "Metaphase I", "e", "accent"),
    text([0.1, r2(A1_H + 0.3)], "Anaphase I", "e", "accent"),
    mark([9.34, r2(M1_Y + 1.87)], 1.23, 0.48, 1),
    mark([8.3, 2.62], 2.71, 1.58, 2),
  ],
};

/** Worked example: 2n = 12 in anaphase I, six chromosomes going to each pole, each of two chromatids. */
const chromosome = (cen: Pt, dir: 1 | -1): FigureElement[] => [
  line(cen, [r2(cen[0] + dir * 0.6), r2(cen[1] + 0.1)], "accent"),
  line(cen, [r2(cen[0] + dir * 0.6), r2(cen[1] - 0.1)], "accent"),
  { kind: "point", at: cen, tone: "accent" },
];
export const anaphaseOneCount: Figure = {
  alt: "A cell in anaphase I: six chromosomes moving to the left pole and six to the right, each drawn as two chromatids joined at the centromere. Labels: 12 chromosomes (6 at each pole), each with 2 chromatids; then 12 × 2 = 24",
  axes: "none",
  view: { x: [0, 10], y: [0.5, 4.9] },
  elements: [
    { kind: "ellipse", centre: [3.0, 2.7], rx: 2.8, ry: 2.0, tone: "muted" },
    ...[4.0, 3.5, 3.0, 2.5, 2.0, 1.5].flatMap((y) => [...chromosome([1.4, y], 1), ...chromosome([4.6, y], -1)]),
    text([6.0, 4.1], "12 chromosomes", "e", "accent", 1),
    text([6.0, 3.6], "(6 at each pole),", "e", "muted", 1),
    text([6.0, 2.9], "each with", "e", "accent", 1),
    text([6.0, 2.4], "2 chromatids", "e", "accent", 1),
    box([8.3, 1.4], 2.7, "12 × 2 = 24", "good", 2),
  ],
};

// ---- C04 Meiosis II and its significance -------------------------------------------------------------------

/** Idea slide: meiosis I, a rest (interkinesis), meiosis II, four haploid cells. */
export const meiosisTwoIdea: Figure = {
  alt: "A 2n cell: meiosis I gives two n cells, which rest in interkinesis; meiosis II splits each into two, giving four haploid cells marked n",
  axes: "none",
  view: { x: [0, 10], y: [0.1, 4.6] },
  elements: [
    cell([1.0, 2.2], 0.65, "2n", "muted"),
    arrow([1.75, 2.4], [3.2, 2.95]),
    arrow([1.75, 2.0], [3.2, 1.45]),
    text([2.4, 3.05], "Meiosis I", "n", "muted"),
    cell([3.8, 3.1], 0.5, "n", "muted"),
    cell([3.8, 1.3], 0.5, "n", "muted"),
    text([2.7, 2.2], "interkinesis", "e", "accent", 1),
    arrow([4.35, 3.25], [6.85, 3.75], "accent", 2),
    arrow([4.35, 2.95], [6.85, 2.75], "accent", 2),
    arrow([4.35, 1.45], [6.85, 1.65], "accent", 2),
    arrow([4.35, 1.15], [6.85, 0.65], "accent", 2),
    text([5.6, 3.7], "Meiosis II", "n", "accent", 2),
    ...[3.75, 2.75, 1.65, 0.65].map((y) => cell([7.3, y], 0.4, "n", "good", 2)),
    text([8.0, 2.6], "four", "e", "good", 3),
    text([8.0, 2.2], "haploid", "e", "good", 3),
    text([8.0, 1.8], "cells", "e", "good", 3),
  ],
};

/**
 * Formal "Meiosis II": the book's Fig. 7.11 picture (without its small labels, which come out about 6 px on a
 * phone) with the stage names at full size, alternating above and below the columns so that they fit.
 */
const M2_H = r2(10 / (782 / 263));
const M2_TOP = r2(0.55 + M2_H);
/** A label's box (text about 0.2125 wide a character), shown from `step`. */
const labelBox = (cx: number, cy: number, chars: number, step: number) => mark([r2(cx), cy], r2(chars * 0.2125), 0.25, step);
export const meiosisTwoStages: Figure = {
  alt: "The textbook's meiosis II: at the left, the two cells of telophase I; each goes through prophase II, metaphase II, anaphase II, where the chromatids move to opposite poles, and telophase II, which gives two cells, so four in all. Stage names label the columns; telophase I, then anaphase II, then telophase II are boxed in turn",
  axes: "none",
  view: { x: [0, 10], y: [-0.15, 4.65] },
  credit: { text: `${BALBHARATI_XI_BIO}, Fig. 7.11`, from: "textbook" },
  elements: [
    { kind: "image", src: "/figures/cell-division/meiosis-two.webp", at: [0, M2_TOP], w: 10, h: M2_H },
    text([3.0, r2(M2_TOP + 0.04)], "Prophase II", "n", "muted"),
    text([6.84, r2(M2_TOP + 0.04)], "Anaphase II", "n", "muted"),
    text([0, 0.175], "Telophase I", "e", "muted"),
    text([4.92, 0.5], "Metaphase II", "s", "muted"),
    text([10, 0.175], "Telophase II", "w", "muted"),
    labelBox(1.39, 0.17, 11, 1),
    labelBox(6.84, r2(M2_TOP + 0.41), 11, 2),
    labelBox(8.5, 0.17, 12, 3),
  ],
};

/** Formal "Significance": meiosis and fertilization keep 2n; crossing over and random assortment give variation. */
export const meiosisUses: Figure = {
  alt: "Top, a loop: parent 2n, meiosis, gametes n, fertilization, zygote 2n, which grows into the next generation. Below, crossing over and random assortment lead to variation, the raw material for evolution",
  axes: "none",
  view: { x: [0, 10], y: [0.7, 5.3] },
  elements: [
    box([1.3, 4.5], 2.4, "Parent 2n", "good", 1),
    arrow([2.55, 4.5], [3.75, 4.5], "muted", 1),
    text([3.15, 4.75], "meiosis", "n", "muted", 1),
    box([5.0, 4.5], 2.4, "Gametes n", "accent", 1),
    arrow([6.25, 4.5], [7.45, 4.5], "muted", 1),
    text([6.85, 4.75], "fertilization", "n", "muted", 1),
    box([8.7, 4.5], 2.4, "Zygote 2n", "good", 1),
    line([8.7, 4.2], [8.7, 3.6], "muted", 1),
    line([8.7, 3.6], [1.3, 3.6], "muted", 1),
    arrow([1.3, 3.6], [1.3, 4.18], "muted", 1),
    text([5.0, 3.5], "grows into next generation", "s", "muted", 1),
    box([2.05, 2.1], 3.9, "Crossing over", "accent", 2),
    box([2.05, 1.2], 3.9, "Random assortment", "accent", 2),
    arrow([4.05, 2.0], [4.45, 1.75], "muted", 2),
    arrow([4.05, 1.3], [4.45, 1.55], "muted", 2),
    box([5.6, 1.65], 2.2, "Variation", "good", 2),
    arrow([6.75, 1.65], [7.4, 1.65], "muted", 3),
    text([7.1, 2.0], "raw material", "n", "muted", 3),
    box([8.6, 1.65], 2.3, "Evolution", "good", 3),
  ],
};

/** Worked example: a body cell with 46 chromosomes; meiosis halves it; a sperm with 23. */
export const halveNumber: Figure = {
  alt: "A body cell marked 46; an arrow labelled meiosis halves leads to a sperm marked 23; 46 ÷ 2 = 23",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 2.9] },
  elements: [
    cell([1.5, 1.3], 0.85, "46", "muted"),
    text([1.5, 2.2], "body cell", "n", "muted"),
    arrow([2.6, 1.3], [4.9, 1.3], "accent", 1),
    text([3.75, 1.5], "meiosis halves", "n", "accent", 1),
    cell([5.7, 1.3], 0.6, "23", "good", 2),
    { kind: "curve", points: Array.from({ length: 25 }, (_, i): Pt => [r2(6.3 + i * 0.1), r2(1.3 + 0.22 * Math.sin((i * Math.PI) / 6))]), tone: "good", step: 2 },
    text([5.7, 2.0], "sperm", "n", "good", 2),
    text([3.75, 1.1], "46 ÷ 2 = 23", "s", "good", 2),
  ],
};
