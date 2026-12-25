import { BALBHARATI_XII_BIO, bookFigure, mark } from "../../../figures/book.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Plant Growth and Mineral Nutrition: crops of the textbook's figures (Balbharati Std XII Biology,
 * chapter 7) and our own flowcharts, tables and schematics drawn with the book's terms. Steps match the points
 * of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];

const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.7): FigureElement => ({
  kind: "box",
  at,
  w,
  h,
  label,
  ...(tone && { tone }),
  ...st(step),
});
const blank = (at: Pt, w: number, h: number, step?: number, tone?: Tone): FigureElement => ({ kind: "box", at, w, h, ...(tone && { tone }), ...st(step) });
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...st(step) });
const text = (at: Pt, label: string, labelAt: At = "n", step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });
const line = (from: Pt, to: Pt, step?: number, tone?: Tone, dashed?: boolean): FigureElement => ({
  kind: "segment",
  from,
  to,
  ...(dashed && { dashed }),
  ...(tone && { tone }),
  ...st(step),
});
const curve = (points: Pt[], step?: number, tone?: Tone): FigureElement => ({ kind: "curve", points, ...(tone && { tone }), ...st(step) });
const fig = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });
const r2 = (v: number) => Math.round(v * 100) / 100;

const SRC = "/figures/plant-growth-mineral-nutrition";

// ---- Textbook figures ----------------------------------------------------------------------------------------

/** Fig. 7.1: a seedling's radicle at the start (A) and the end (B), with its four zones. */
export function rootZones(steps: { formation?: number; growing?: number } = {}): Figure {
  return bookFigure({
    src: `${SRC}/root-zones.webp`,
    ratio: 1.147,
    book: BALBHARATI_XII_BIO,
    fig: "Fig. 7.1",
    alt: "The textbook's seedling radicle at the start (A) and at the end (B), with lines joining the same marks: from the tip up, the zone of cell formation, zone of cell elongation, zone of cell differentiation and zone of mature cells; the plumule at the top",
    marks: [
      ...(steps.formation ? [mark([8.18, 0.64], 2.55, 1.1, steps.formation)] : []),
      ...(steps.growing ? [mark([8.16, 2.41], 2.55, 1.1, steps.growing), mark([8.25, 4.81], 3.01, 1.1, steps.growing)] : []),
    ],
  });
}

/** Fig. 7.3 a and b: arithmetic and geometric growth as rows of dividing cells. */
export const arithmeticGeometricBook = bookFigure({
  src: `${SRC}/arithmetic-geometric.webp`,
  ratio: 2.283,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 7.3",
  alt: "The textbook's rows of cells: a. Arithmetic, where one new cell of each row divides and the rest stop; b. Geometric, where every cell divides, giving 1, 2, 4, 8 and then 16 cells",
  marks: [mark([1.39, 4.01], 2.48, 0.45, 2), mark([6.68, 4.01], 2.45, 0.45, 2)],
});

/** Fig. 7.4: leaf A grows from 5 to 10 cm², leaf B from 50 to 55 cm². */
export const leafGrowthBook = bookFigure({
  src: `${SRC}/leaf-growth-rate.webp`,
  ratio: 1.79,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 7.4",
  alt: "The textbook's two leaves: leaf A of 5 cm² grows to A1 of 10 cm²; leaf B of 50 cm² grows to B1 of 55 cm²",
  marks: [mark([3.31, 3.5], 1.74, 0.59, 1), mark([9.09, 3.6], 1.74, 0.59, 1), mark([3.93, 1.16], 1.45, 0.59, 2), mark([8.2, 0.77], 1.6, 0.59, 2)],
});

/** Fig. 7.8: heterophylly, leaves of one plant at different stages and in different habitats. */
export const heterophyllyBook = bookFigure({
  src: `${SRC}/heterophylly.webp`,
  ratio: 1.021,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 7.8",
  alt: "The textbook's heterophylly: 1 a juvenile leaf, 2 an adult leaf, 3 a broad leaf from a terrestrial habitat and 4 a finely cut leaf from a water habitat",
  marks: [mark([0.96, 5.26], 1.58, 0.44, 2), mark([4.57, 5.23], 1.11, 0.44, 2), mark([4.87, 0.31], 2.42, 0.44, 3), mark([8.27, 5.13], 3.3, 0.44, 3)],
});

/** The experiments that discovered auxin (Know the Scientist box, p. 139: no figure number). */
export const auxinDiscoveryBook = bookFigure({
  src: `${SRC}/auxin-discovery.webp`,
  ratio: 0.997,
  book: BALBHARATI_XII_BIO,
  fig: "p. 139",
  alt: "The textbook's coleoptile experiments in four columns. Darwin: the coleoptile bends to light, does not bend with its top removed or with a light-proof cap on the tip. Boysen-Jensen: tip removed, gelatine inserted, still bends towards light. Paal: tip removed and placed on one side, bending in the absence of light. Went: coleoptile tips on agar, agar cut into blocks, an agar block placed on one side and bending occurs",
  marks: [mark([8.47, 1.31], 2.75, 1.32, 3)],
});

/** Fig. 7.9: photoperiodism, day and night bars for short day (a) and long day (b) plants. */
export const photoperiodismBook = bookFigure({
  src: `${SRC}/photoperiodism.webp`,
  ratio: 0.914,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 7.9",
  alt: "The textbook's photoperiodism: bars of light and darkness with a dashed line for the critical dark period. a. Requires a relatively long uninterrupted darkness: it flowers on a long night, not on a short night or when a flash of light breaks the night. b. Requires a relatively small duration of darkness or no darkness at all: it flowers on a short night and when a flash of light breaks a long night",
  marks: [mark([0.93, 6.53], 1.12, 0.46, 1), mark([5.43, 6.46], 1.86, 0.46, 1), mark([1.18, 5.46], 2.26, 1.02, 2)],
});

/** Fig. 7.11: the nitrogen cycle. */
export const nitrogenCycleBook = bookFigure({
  src: `${SRC}/nitrogen-cycle.webp`,
  ratio: 0.887,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 7.11",
  alt: "The textbook's nitrogen cycle: atmospheric N2 goes by biological and non-biological nitrogen fixation to nitrates in the soil and NH3 in plants, then amino acids and plant proteins; animals, excreta and death give nitrogenous organic matter in soil; ammonifying bacteria make NH3 in soil, nitrifying bacteria make nitrates and nitrites, and denitrifying bacteria return N2 to the air; commercial fertilisers and combustion also take part",
  marks: [
    mark([7.71, 6.8], 2.29, 0.5, 1),
    mark([1.87, 5.865], 2.71, 0.85, 1),
    mark([2.12, 7.92], 2.3, 0.6, 2),
    mark([1.88, 4.305], 3.12, 0.85, 2),
    mark([2.45, 1.915], 3.1, 0.85, 2),
    mark([4.3, 8.72], 3.24, 0.65, 3),
  ],
});

// ---- C01: phases and the growth curve ------------------------------------------------------------------------

/** The three phases of a cell, each with its part of the growth curve. */
export const phasesFlow = fig(
  "Three rows: cell division gives the lag phase, slow; cell enlargement gives the log phase, fastest; cell maturation gives the stationary phase, where growth stops. Arrows lead down from one phase of the cell to the next",
  [0.4, 5.5],
  [
    text([2.2, 4.85], "phase of the cell"),
    text([7.8, 4.85], "growth"),
    box([2.2, 4.2], 3.9, "Cell division", 1),
    arrow([4.25, 4.2], [5.75, 4.2], 1),
    box([7.8, 4.2], 3.2, "Lag: slow", 1, "muted"),
    arrow([2.2, 3.82], [2.2, 2.98], 2),
    box([2.2, 2.6], 3.9, "Cell enlargement", 2),
    arrow([4.25, 2.6], [5.75, 2.6], 2),
    box([7.8, 2.6], 3.2, "Log: fastest", 2, "good"),
    arrow([2.2, 2.22], [2.2, 1.38], 3),
    box([2.2, 1.0], 3.9, "Cell maturation", 3),
    arrow([4.25, 1.0], [5.75, 1.0], 3),
    box([7.8, 1.0], 3.9, "Stationary: stops", 3, "muted"),
  ],
);

const logistic = (x: number, x0: number, k: number, lo: number, hi: number) => lo + (hi - lo) / (1 + Math.exp(-(x - x0) * k));
const sigmoidPts = (from: number, to: number): Pt[] => {
  const pts: Pt[] = [];
  for (let x = from; x <= to + 1e-9; x += 0.4) pts.push([r2(x), r2(logistic(x, 5, 1.3, 1, 5))]);
  return pts;
};
const growthAxes: FigureElement[] = [arrow([1, 0.8], [1, 5.9]), arrow([1, 0.8], [9.7, 0.8]), text([9.7, 0.8], "time", "sw"), text([1, 5.9], "size", "e")];

/** The S-shaped growth curve, with lag, log and stationary parts and the grand period. */
export function sigmoidCurve(alt: string, steps: { curve?: number; parts?: number; period?: number; tangent?: number; log?: number }): Figure {
  return fig(alt, steps.period ? [-0.7, 6.3] : [0.1, 6.3], [
    ...growthAxes,
    curve(sigmoidPts(1.2, 9.2), steps.curve),
    ...(steps.parts
      ? [text([2.4, 1.35], "lag", "n", steps.parts, "accent"), text([4.4, 3.3], "log", "w", steps.parts, "accent"), text([7.8, 5.3], "stationary", "n", steps.parts, "accent")]
      : []),
    ...(steps.period ? [line([1.2, 0.2], [9.2, 0.2], steps.period, "good"), text([5.2, 0.2], "grand period of growth", "s", steps.period, "good")] : []),
    ...(steps.tangent ? [line([4.3, 2.09], [5.7, 3.91], steps.tangent, "bad"), text([5.5, 2.6], "steepest", "e", steps.tangent, "bad")] : []),
    ...(steps.log ? [text([4.4, 3.3], "log phase", "w", steps.log, "bad"), text([2.4, 1.35], "lag", "n"), text([7.8, 5.3], "stationary", "n")] : []),
  ]);
}

// ---- C02: growth rate ----------------------------------------------------------------------------------------

/** Arithmetic growth (a straight line) against geometric growth (a curve that rises fast, then levels off). */
export const arithmeticGeometricCurves = fig(
  "Size against time: arithmetic growth is a straight line; geometric growth starts slowly and rises faster and faster, then levels off when nutrients run short",
  [0.1, 6.3],
  [
    ...growthAxes,
    line([1.2, 1.2], [9.2, 3.6], 1),
    text([8.4, 2.9], "arithmetic", "s", 1),
    curve(sigmoidPts(1.2, 5.6), 2, "good"),
    text([4.4, 3.3], "geometric", "w", 2, "good"),
    curve(sigmoidPts(5.6, 9.2), 3, "good"),
    text([7.6, 5.3], "slows later", "n", 3, "good"),
  ],
);

/** Leaf A (5 to 10 cm²) and leaf B (50 to 55 cm²) as bars: the same gain, very different RGR. */
export const leafBars = fig(
  "Two bars: leaf A, 5 cm² that gains 5 cm², and leaf B, 50 cm² that gains 5 cm². The gain is the same; RGR is 5/5 = 100% for A and 5/50 = 10% for B",
  [-0.3, 6.0],
  [
    blank([3, 0.8], 1.6, 0.4, undefined, "muted"),
    text([2.2, 0.8], "5 cm²", "w"),
    blank([3, 1.2], 1.6, 0.4, undefined, "good"),
    text([3.8, 1.2], "+5", "e", 1, "good"),
    text([3, 1.7], "RGR = 5/5 = 100%", "n", 2, "bad"),
    box([7, 2.6], 1.6, "50 cm²", undefined, "muted", 4),
    blank([7, 4.8], 1.6, 0.4, undefined, "good"),
    text([7.8, 4.8], "+5", "e", 1, "good"),
    text([7, 5.2], "RGR = 5/50 = 10%", "n", 2, "bad"),
    text([3, 0.55], "leaf A", "s"),
    text([7, 0.55], "leaf B", "s"),
  ],
);

// ---- C03: differentiation ------------------------------------------------------------------------------------

/** Meristem cell → mature cell → dividing again → mature again, the three steps as arrows. */
export function cellSteps(alt: string, steps: { diff?: number; dediff?: number; rediff?: number; examples?: boolean; focus?: "dediff" }): Figure {
  const de: Tone = steps.focus === "dediff" ? "bad" : undefined;
  return fig(alt, [-0.4, 5.8], [
    box([1.8, 4.6], 3.2, "Meristem cell", undefined, "good"),
    arrow([3.5, 4.6], [6.5, 4.6], steps.diff),
    text([5, 4.95], "differentiation", "n", steps.diff),
    box([8.2, 4.6], 3.0, "Mature cell", steps.diff, "muted"),
    arrow([8.2, 4.2], [8.2, 1.4], steps.dediff, de),
    text([8.0, 2.9], "dedifferentiation", "w", steps.dediff, de ?? "muted"),
    ...(steps.examples ? [text([8.0, 2.4], "cork cambium", "w", steps.dediff, "accent")] : []),
    box([8.2, 1.0], 3.2, "Divides again", steps.dediff, "good"),
    arrow([6.55, 1.0], [3.45, 1.0], steps.rediff),
    text([5, 1.4], "redifferentiation", "n", steps.rediff),
    ...(steps.examples ? [text([5, 0.5], "cork, secondary xylem", "s", steps.rediff, "accent")] : []),
    box([1.8, 1.0], 3.2, "Mature again", steps.rediff, "muted"),
  ]);
}

// ---- C04: auxins and gibberellins ----------------------------------------------------------------------------

/** IAA from tryptophan, its effects, and synthetic auxins on cuttings. */
export const auxinFlow = fig(
  "Tryptophan gives IAA, the natural auxin. IAA causes cell elongation and apical dominance. Synthetic auxins IBA and NAA make cuttings form roots",
  [0.2, 5.0],
  [
    box([2.0, 4.4], 2.8, "Tryptophan", 1, "muted"),
    arrow([3.45, 4.4], [5.0, 4.4], 1),
    box([6.2, 4.4], 2.2, "IAA", 1, "good"),
    arrow([5.9, 4.05], [4.2, 2.97], 2),
    box([3.5, 2.6], 3.6, "Cell elongation", 2),
    arrow([6.5, 4.05], [7.3, 2.97], 2),
    box([7.6, 2.6], 3.9, "Apical dominance", 2),
    text([2.2, 1.2], "synthetic auxins", "n", 3),
    box([2.2, 0.8], 2.6, "IBA, NAA", 3, "good"),
    arrow([3.55, 0.8], [5.25, 0.8], 3),
    box([7.3, 0.8], 3.9, "Roots on cuttings", 3),
  ],
);

/** Gibberellins and their effects, one box per effect. */
export const gibberellinEffects = fig(
  "Gibberellins lead to four effects: stem elongation and bolting; breaking seed dormancy; replacing the cold treatment for flowering; larger grapes",
  [0.2, 5.1],
  [
    box([1.7, 2.65], 3.0, "Gibberellins", undefined, "good"),
    arrow([3.25, 2.85], [3.65, 4.5], 1),
    box([6.7, 4.5], 6.0, "Stem elongation, bolting", 1),
    arrow([3.25, 2.75], [3.65, 3.3], 2),
    box([6.7, 3.3], 6.0, "Breaks seed dormancy", 2),
    arrow([3.25, 2.55], [3.65, 2.1], 2),
    box([6.7, 2.1], 6.0, "Replaces cold treatment", 2),
    arrow([3.25, 2.45], [3.65, 0.9], 3),
    box([6.7, 0.9], 6.0, "Larger grapes", 3),
  ],
);

/** Apical dominance: an intact shoot with dormant side buds, and a cut shoot with side branches. */
export const apicalDominance = fig(
  "Two shoots. Left, tip intact: auxin flows down from the tip and the side buds stay dormant. Right, tip cut: no auxin from the tip, and the side buds grow into branches",
  [-0.2, 5.6],
  [
    line([0.6, 0.6], [9.4, 0.6], undefined, "muted"),
    line([2.5, 0.6], [2.5, 4.7], undefined, "good"),
    { kind: "circle", centre: [2.5, 4.85], r: 0.18, tone: "good" },
    { kind: "circle", centre: [2.25, 2.2], r: 0.13, tone: "muted" },
    { kind: "circle", centre: [2.75, 3.2], r: 0.13, tone: "muted" },
    text([2.1, 2.2], "dormant", "w"),
    arrow([3.0, 4.6], [3.0, 2.0], 1, "bad"),
    text([3.1, 3.4], "auxin", "e", 1, "bad"),
    text([2.5, 5.05], "tip", "n"),
    text([2.5, 0.6], "tip intact", "s"),
    line([7.2, 0.6], [7.2, 3.7], 2, "good"),
    line([6.9, 3.85], [7.5, 3.65], 2, "bad"),
    text([7.2, 3.9], "tip cut", "n", 2, "bad"),
    line([7.2, 2.2], [6.1, 3.3], 2, "good"),
    line([7.2, 3.0], [8.3, 4.1], 2, "good"),
    text([6.1, 3.3], "branch", "w", 2),
    text([8.3, 4.1], "branch", "e", 2),
    text([7.2, 0.6], "no auxin from tip", "s", 2),
  ],
);

// ---- C05: cytokinin, ethylene, ABA ---------------------------------------------------------------------------

/** The three hormones of the concept and what each mainly does. */
export const threeHormones = fig(
  "Three rows: cytokinins lead to cell division; ethylene, a gas, ripens fruit; abscisic acid is a growth inhibitor",
  [0.2, 4.2],
  [
    box([2.0, 3.6], 3.4, "Cytokinins", 1, "good"),
    arrow([3.75, 3.6], [5.05, 3.6], 1),
    box([7.2, 3.6], 4.2, "cell division", 1),
    box([2.0, 2.2], 3.4, "Ethylene", 2, "good"),
    arrow([3.75, 2.2], [5.05, 2.2], 2),
    box([7.2, 2.2], 4.2, "gas: ripens fruit", 2),
    box([2.0, 0.8], 3.4, "Abscisic acid", 3, "bad"),
    arrow([3.75, 0.8], [5.05, 0.8], 3),
    box([7.2, 0.8], 4.2, "growth inhibitor", 3),
  ],
);

/** Tissue culture: a callus forms shoots at a high cytokinin : auxin ratio and roots at a low one; ethephon ripens fruit. */
export const callusRatio = fig(
  "A callus of dividing cells. At a high cytokinin to auxin ratio it forms shoots; at a low ratio it forms roots. Below, ethephon releases ethylene, which ripens fruit",
  [-0.9, 4.1],
  [
    box([5, 3.4], 2.4, "Callus", 1, "muted"),
    arrow([4.2, 3.05], [3.0, 1.97], 2),
    box([2.5, 1.6], 2.4, "Shoots", 2, "good"),
    text([2.5, 1.15], "high cytokinin : auxin", "s", 2),
    arrow([5.8, 3.05], [7.0, 1.97], 2),
    box([7.5, 1.6], 2.4, "Roots", 2, "good"),
    text([7.5, 1.15], "low cytokinin : auxin", "s", 2),
    box([1.8, -0.3], 2.6, "Ethephon", 3, "muted"),
    arrow([3.15, -0.3], [3.85, -0.3], 3),
    box([5.1, -0.3], 2.3, "Ethylene", 3),
    arrow([6.3, -0.3], [7.0, -0.3], 3),
    box([8.3, -0.3], 2.4, "Ripe fruit", 3, "good"),
  ],
);

/** ABA in drought closes stomata, and also causes dormancy and abscission. */
export const abaEffects = fig(
  "A column: drought, ABA rises, K+ moves out of guard cells, stomata close. From ABA, two more arrows: dormancy of buds and seeds, and abscission, the fall of leaves and fruits",
  [0.1, 5.1],
  [
    box([2.8, 4.6], 3.0, "Drought", 1, "muted"),
    arrow([2.8, 4.22], [2.8, 3.78], 1),
    box([2.8, 3.4], 2.4, "ABA rises", 1, "bad"),
    arrow([2.8, 3.02], [2.8, 2.58], 1),
    box([2.8, 2.2], 5.0, "K⁺ out of guard cells", 1),
    arrow([2.8, 1.82], [2.8, 1.38], 1),
    box([2.8, 1.0], 3.4, "Stomata close", 1, "good"),
    arrow([4.05, 3.45], [6.45, 3.65], 2),
    box([8.0, 3.7], 3.0, "Dormancy", 2),
    text([8.0, 3.32], "buds, seeds", "s", 2),
    arrow([4.0, 3.15], [6.45, 2.3], 3),
    box([8.0, 2.2], 3.0, "Abscission", 3),
    text([8.0, 1.82], "leaves, fruits fall", "s", 3),
  ],
);

/** Drought → ABA → stomata close. */
export const droughtAba = fig(
  "Drought, a stress, raises ABA; ABA closes the stomata, saving water",
  [0.1, 2.0],
  [
    box([1.4, 1.3], 2.2, "Drought", undefined, "muted"),
    text([1.4, 0.92], "a stress", "s"),
    arrow([2.6, 1.3], [3.6, 1.3], 1),
    box([4.4, 1.3], 1.6, "ABA", 1, "bad"),
    arrow([5.3, 1.3], [6.25, 1.3], 2),
    box([7.9, 1.3], 3.2, "Stomata close", 2, "good"),
    text([7.9, 0.92], "water saved", "s", 2),
  ],
);

// ---- C06: photoperiodism and vernalization -------------------------------------------------------------------

const HOUR = 6.6 / 24;
/** A 24-hour bar starting at x 3.0: day then night. */
const dayBar = (y: number, dayH: number, dayLabel: string, nightLabel: string, step?: number): FigureElement[] => [
  box([r2(3 + (dayH * HOUR) / 2), y], r2(dayH * HOUR), dayLabel, step, "good"),
  box([r2(3 + dayH * HOUR + ((24 - dayH) * HOUR) / 2), y], r2((24 - dayH) * HOUR), nightLabel, step, "muted"),
];

/** Short day, long day and day neutral plants as 24-hour bars against a critical day length. */
export const dayLengthBars = fig(
  "Three 24-hour bars against a dashed line marked critical. Short day: a short day and a long night. Long day: a long day and a short night. Day neutral: a bar for any day length",
  [0.4, 4.5],
  [
    line([6.3, 1.75], [6.3, 3.85], undefined, "bad", true),
    text([6.3, 3.85], "critical", "n", undefined, "bad"),
    text([2.8, 3.4], "Short day", "w", 1, "accent"),
    ...dayBar(3.4, 10, "day", "long night", 1),
    text([2.8, 2.2], "Long day", "w", 2, "accent"),
    ...dayBar(2.2, 16, "long day", "night", 2),
    text([2.8, 1.0], "Day neutral", "w", 3, "accent"),
    box([6.3, 1.0], 6.6, "any day length", 3),
  ],
);

/** Vernalization: chilling seeds or seedlings hastens flowering; gibberellins can do it without cold. */
export const vernalizationFlow = fig(
  "Seeds or seedlings chilled at 1 to 6 °C flower early; cereals and crucifers need this. Gibberellins lead to early flowering without the cold",
  [0.5, 4.3],
  [
    box([2.1, 3.6], 3.8, "Seeds, seedlings", 1, "muted"),
    arrow([4.05, 3.6], [5.75, 3.6], 1),
    text([4.9, 3.75], "1–6 °C", "n", 1, "accent"),
    box([7.6, 3.6], 3.6, "Early flowering", 1, "good"),
    text([2.1, 3.2], "cereals, crucifers", "s", 2),
    box([2.1, 1.2], 3.0, "Gibberellins", 3, "good"),
    arrow([3.65, 1.35], [7.4, 3.2], 3),
    text([6.4, 2.2], "no cold needed", "e", 3),
  ],
);

/** A short day plant's 24 hours, with a flash of light breaking its long night. */
export const nightBreak = fig(
  "A 24-hour bar for a short day plant: a day, then a long night, which it needs; a flash of light in the middle of the night breaks it: no flowering",
  [0.0, 2.9],
  [
    box([2.375, 1.5], 3.75, "day", undefined, "good"),
    blank([6.875, 1.5], 5.25, 0.7, undefined, "muted"),
    text([6.875, 2.0], "long night needed", "n", 1, "accent"),
    blank([6.875, 1.5], 0.25, 0.7, 2, "bad"),
    text([6.875, 1.0], "flash: no flowering", "s", 2, "bad"),
  ],
);

// ---- C07: mineral nutrition ----------------------------------------------------------------------------------

/** Ions from soil, grouped by amount; a missing one shows as a deficiency symptom. */
export const mineralOverview = fig(
  "The plant takes elements from the soil as ions. They are grouped into macronutrients, needed in large amounts, and micronutrients, needed in traces. One missing element leads to a deficiency symptom",
  [0.2, 5.0],
  [
    box([1.6, 4.4], 1.8, "Soil", 1, "muted"),
    arrow([2.6, 4.4], [7.1, 4.4], 1),
    text([4.85, 4.55], "as ions", "n", 1, "accent"),
    box([8.2, 4.4], 2.0, "Plant", 1, "good"),
    box([2.8, 2.8], 3.6, "Macronutrients", 2),
    text([2.8, 2.42], "large amounts", "s", 2),
    box([7.2, 2.8], 3.6, "Micronutrients", 2),
    text([7.2, 2.42], "traces", "s", 2),
    box([2.0, 0.8], 2.8, "One missing", 3, "muted"),
    arrow([3.45, 0.8], [5.25, 0.8], 3),
    box([7.4, 0.8], 4.2, "Deficiency symptom", 3, "bad"),
  ],
);

const MACRO = ["C", "H", "O", "N", "P", "K", "Ca", "Mg", "S", "Fe"];
const MICRO = ["Zn", "Cu", "Mn", "B", "Mo", "Cl", "Al", "Si"];
/** The book's macro and micro elements as rows of tiles; Zn and Mo marked with their roles. */
export const macroMicro = fig(
  "Two rows of element tiles. Macronutrients: C, H, O, N, P, K, Ca, Mg, S and Fe. Micronutrients: Zn, Cu, Mn, B, Mo, Cl, and the book's Al and Si. Zinc is marked for auxin and molybdenum for nitrogen metabolism",
  [0.2, 5.0],
  [
    box([5, 4.5], 3.6, "Macronutrients", 1, "good"),
    ...MACRO.map((e, i) => box([r2(0.95 + i * 0.9), 3.7], 0.8, e, 1)),
    box([5, 2.6], 3.6, "Micronutrients", 2, "good"),
    ...MICRO.map((e, i) => box([r2(1.85 + i * 0.9), 1.8], 0.8, e, 2, i >= 6 ? "muted" : undefined)),
    blank([1.85, 1.8], 1.0, 0.9, 3, "bad"),
    text([1.85, 1.3], "Zn: auxin", "s", 3, "bad"),
    blank([5.45, 1.8], 1.0, 0.9, 3, "bad"),
    text([5.45, 1.3], "Mo: nitrogen", "s", 3, "bad"),
  ],
);

/** A leaf outline from base to tip, `wid` across at its widest. */
const leafPts = (cx: number, base: number, len: number, wid: number): Pt[] => {
  const right: Pt[] = [];
  const left: Pt[] = [];
  for (let i = 0; i <= 12; i++) {
    const s = i / 12;
    const half = (wid / 2) * Math.sin(Math.PI * Math.pow(s, 0.8));
    right.push([r2(cx + half), r2(base + len * s)]);
    left.unshift([r2(cx - half), r2(base + len * s)]);
  }
  return [...right, ...left.slice(1)];
};
const leaf = (cx: number, base: number, len: number, wid: number, tone: Tone, step?: number): FigureElement => ({ kind: "area", points: leafPts(cx, base, len, wid), tone, ...st(step) });

/** Three deficiency symptoms: a yellowed leaf, a leaf with dead patches, and a stunted plant beside a normal one. */
export const deficiencySymptoms = fig(
  "Three panels. Chlorosis: a pale leaf without green. Necrosis: a green leaf with dead patches. Stunting: a short plant, labelled stunted, beside a tall one labelled normal",
  [-0.1, 5.0],
  [
    leaf(1.7, 1.3, 3.4, 2.0, "muted", 1),
    line([1.7, 1.0], [1.7, 4.5], 1, "muted"),
    text([1.7, 0.9], "chlorosis", "s", 1, "accent"),
    leaf(5.0, 1.3, 3.4, 2.0, "good", 2),
    line([5.0, 1.0], [5.0, 4.5], 2, "good"),
    { kind: "circle", centre: [4.6, 2.4], r: 0.22, tone: "bad", step: 2 },
    { kind: "circle", centre: [5.4, 3.2], r: 0.25, tone: "bad", step: 2 },
    { kind: "circle", centre: [4.7, 3.6], r: 0.16, tone: "bad", step: 2 },
    text([5.0, 0.9], "necrosis", "s", 2, "accent"),
    line([7.1, 1.3], [9.6, 1.3], 3, "muted"),
    line([7.8, 1.3], [7.8, 4.6], 3, "good"),
    leaf(7.8, 3.3, 0.9, 0.5, "good", 3),
    leaf(7.8, 4.3, 0.7, 0.4, "good", 3),
    line([9.0, 1.3], [9.0, 2.2], 3, "good"),
    leaf(9.0, 2.0, 0.5, 0.4, "good", 3),
    text([7.5, 4.0], "normal", "w", 3),
    text([9.0, 2.6], "stunted", "n", 3),
    text([8.4, 0.9], "stunting", "s", 3, "accent"),
  ],
);

/** A leaf yellow between green veins: chlorosis. */
export const interveinalChlorosis = fig(
  "A leaf whose tissue between the veins is pale yellow while the veins stay green; the yellowing is loss of chlorophyll, called chlorosis",
  [0.1, 5.2],
  [
    leaf(2.8, 0.5, 4.4, 2.8, "muted"),
    line([2.8, 0.3], [2.8, 4.8], undefined, "good"),
    ...([[1.5, 1.0], [2.5, 0.95], [3.4, 0.55]] as const).flatMap(([y, dx]): FigureElement[] => [line([2.8, y], [2.8 - dx, y + 0.7], undefined, "good"), line([2.8, y], [2.8 + dx, y + 0.7], undefined, "good")]),
    text([4.6, 1.3], "green veins", "e", undefined, "good"),
    text([4.6, 3.4], "yellow: chlorophyll lost", "e", 1),
    box([7.0, 2.5], 2.6, "Chlorosis", 2, "bad"),
  ],
);

// ---- C08: nitrogen ------------------------------------------------------------------------------------------

/** Biological nitrogen fixation: N₂ to ammonia, its cost, and the cyanobacteria. */
export const fixationFlow = fig(
  "N2 becomes 2 NH3 and H2 in Rhizobium of root nodules, using 8 H+, 8 electrons and 16 ATP, that is 8 ATP per ammonia. Cyanobacteria fix N2 in heterocysts",
  [0.6, 4.3],
  [
    box([1.2, 3.4], 1.4, "N₂", 1, "muted"),
    arrow([1.95, 3.4], [7.15, 3.4], 1),
    text([4.55, 3.55], "Rhizobium, root nodules", "n", 1, "accent"),
    box([8.5, 3.4], 2.6, "2 NH₃ + H₂", 1, "good"),
    text([4.55, 3.25], "16 ATP + 8H⁺ + 8e⁻", "s", 2, "bad"),
    text([4.55, 2.65], "= 8 ATP per NH₃", "s", 3, "bad"),
    box([2.4, 1.2], 3.2, "Cyanobacteria", 3),
    arrow([4.05, 1.2], [4.95, 1.2], 3),
    box([7.4, 1.2], 4.8, "fix N₂ in heterocysts", 3, "good"),
  ],
);

/** The soil part of the cycle as a column: ammonification, nitrification (two steps), denitrification. */
export const soilNitrogenSteps = fig(
  "A column: dead matter becomes ammonia by ammonification; ammonia becomes nitrite by Nitrosomonas and nitrite becomes nitrate by Nitrobacter, together nitrification; nitrate returns to N2 in the air by denitrification, Pseudomonas",
  [-0.6, 6.1],
  [
    box([1.7, 5.6], 2.8, "Dead matter", 1, "muted"),
    arrow([1.7, 5.22], [1.7, 4.58], 1),
    text([2.0, 4.9], "ammonification", "e", 1, "accent"),
    box([1.7, 4.2], 2.8, "Ammonia NH₃", 1),
    arrow([1.7, 3.82], [1.7, 3.18], 2),
    text([2.0, 3.5], "Nitrosomonas", "e", 2, "accent"),
    box([1.7, 2.8], 2.8, "Nitrite NO₂⁻", 2),
    arrow([1.7, 2.42], [1.7, 1.78], 2),
    text([2.0, 2.1], "Nitrobacter", "e", 2, "accent"),
    box([1.7, 1.4], 2.8, "Nitrate NO₃⁻", 2, "good"),
    line([5.6, 3.9], [5.6, 1.7], 2, "good"),
    text([5.8, 2.8], "nitrification", "e", 2, "good"),
    arrow([1.7, 1.02], [1.7, 0.38], 3),
    text([2.0, 0.7], "denitrification (Pseudomonas)", "e", 3, "accent"),
    box([1.7, 0.0], 2.8, "N₂ (air)", 3, "muted"),
  ],
);

/** 16 ATP per N₂ → 8 per ammonia → 80 for ten. */
export const atpCount = fig(
  "Three boxes: one N2 gives 2 NH3 for 16 ATP; divided by 2, one NH3 costs 8 ATP; times 10, ten NH3 cost 80 ATP",
  [0.1, 4.0],
  [
    box([4.5, 3.4], 5.2, "1 N₂ → 2 NH₃: 16 ATP", 1),
    arrow([4.5, 3.02], [4.5, 2.38], 2),
    text([4.8, 2.7], "÷ 2", "e", 2, "accent"),
    box([4.5, 2.0], 3.6, "1 NH₃: 8 ATP", 2),
    arrow([4.5, 1.62], [4.5, 0.98], 2),
    text([4.8, 1.3], "× 10", "e", 2, "accent"),
    box([4.5, 0.6], 4.0, "10 NH₃: 80 ATP", 2, "good"),
  ],
);

// ---- C09: tropisms and movements -----------------------------------------------------------------------------

/** A seedling: its shoot bends towards a lamp (positive), its root grows away (negative). */
export const seedlingLight = fig(
  "A seedling at the soil line. A lamp on the right is the stimulus; its light comes from one direction. The shoot bends towards it: positive. The root grows away from it: negative",
  [-1.3, 5.3],
  [
    line([0.5, 0.8], [9.5, 0.8], undefined, "muted"),
    curve([[4, 0.8], [4.05, 1.8], [4.3, 2.8], [4.9, 3.6], [5.6, 4.1]], 1, "good"),
    curve([[4, 0.8], [3.95, 0.2], [3.7, -0.4], [3.3, -0.9]], 1, "good"),
    { kind: "circle", centre: [8.6, 4.2], r: 0.4, tone: "accent", step: 2 },
    text([8.3, 4.65], "stimulus: light", "n", 2, "accent"),
    arrow([8.05, 4.15], [6.1, 4.1], 3, "accent"),
    text([7.1, 4.0], "one direction", "s", 3),
    text([3.9, 3.0], "shoot: positive", "w", 4, "good"),
    text([4.2, -0.4], "root: negative", "e", 4, "bad"),
  ],
);

/** The five tropisms: stimulus and example. */
export const tropismTable = fig(
  "A table of tropisms with their stimulus and an example: phototropism, light, shoot to light; geotropism, gravity, roots down; hydrotropism, water, root to water; chemotropism, chemical, pollen tube; thigmotropism, touch, tendril coils",
  [0.1, 6.4],
  [
    text([1.85, 5.6], "tropism"),
    text([4.6, 5.6], "stimulus"),
    text([7.8, 5.6], "example"),
    ...(
      [
        ["Phototropism", "light", "shoot to light", 1],
        ["Geotropism", "gravity", "roots down", 2],
        ["Hydrotropism", "water", "root to water", 4],
        ["Chemotropism", "chemical", "pollen tube", 5],
        ["Thigmotropism", "touch", "tendril coils", 6],
      ] as const
    ).flatMap(([t, s, e, step], i): FigureElement[] => {
      const y = r2(5.0 - i * 1.1);
      return [box([1.85, y], 3.3, t, step, "good"), box([4.6, y], 2.0, s, step, "muted"), box([7.8, y], 4.2, e, step)];
    }),
  ],
);

/** Why a lit shoot bends: auxin moves to the shaded side, whose cells grow longer. */
export const shootBending = fig(
  "A shoot tip of two columns of cells, with a lamp on the left. The tip makes auxin. Light from the left sends auxin to the shaded right side, whose cells are longer than the short cells on the lit side, so the shoot bends towards the light",
  [0.2, 6.5],
  [
    ...[0.9, 1.5, 2.1, 2.7, 3.3, 3.9].map((y) => blank([4.6, y], 0.7, 0.6, undefined, "muted")),
    ...[1.05, 1.95, 2.85, 3.75].map((y) => blank([5.3, y], 0.7, 0.9, undefined, "muted")),
    box([4.95, 4.5], 1.4, "tip", 1, "good", 0.6),
    text([5.9, 4.5], "tip makes auxin", "e", 1),
    { kind: "circle", centre: [1.0, 2.6], r: 0.4, tone: "accent", step: 2 },
    text([1.0, 3.05], "light", "n", 2, "accent"),
    arrow([1.55, 2.6], [4.1, 2.6], 2, "accent"),
    ...[1.05, 1.95, 2.85, 3.75].map((y): FigureElement => ({ kind: "point", at: [5.3, y], tone: "good", step: 2 })),
    text([5.9, 3.3], "auxin: shaded side", "e", 2, "good"),
    text([5.9, 1.6], "longer cells here", "e", 3),
    curve([[4.95, 4.85], [4.85, 5.4], [4.4, 5.8], [3.7, 5.95]], 4, "bad"),
    arrow([3.75, 5.95], [3.3, 5.95], 4, "bad"),
    text([3.2, 5.95], "bends to light", "w", 4, "bad"),
  ],
);

/** Mimosa: a touch folds the leaflets as base cells lose water; water back, they open. */
export const mimosaFold = fig(
  "A touch makes the leaflets of Mimosa fold: cells at the leaflet base lose water. When the cells take water back the leaflets open; no growth is involved",
  [0.4, 4.3],
  [
    box([1.4, 3.6], 1.9, "Touch", 1, "muted"),
    arrow([2.4, 3.6], [5.65, 3.6], 1),
    text([4.0, 3.25], "lose water", "s", 2, "bad"),
    box([7.4, 3.6], 3.4, "Leaflets fold", 1),
    arrow([7.4, 3.22], [7.4, 1.38], 3),
    text([7.6, 2.3], "water back", "e", 3, "good"),
    box([7.4, 1.0], 3.4, "Leaflets open", 3, "good"),
    text([5.4, 1.0], "no growth", "w", 3),
  ],
);

/** Growth movements against turgor movements. */
export const growthVsTurgor = fig(
  "A two-column table. Growth movement: tropisms, slow over hours or days, permanent, direction set by the stimulus's side. Turgor movement: Mimosa, fast within seconds, reversible; a nastic response is the same from any side",
  [0.3, 5.3],
  [
    box([2.5, 4.8], 4.6, "Growth movement", 1, "good"),
    box([7.5, 4.8], 4.6, "Turgor movement", 2, "good"),
    box([2.5, 3.8], 4.6, "e.g. tropisms", 1, "muted"),
    box([7.5, 3.8], 4.6, "e.g. Mimosa", 2, "muted"),
    box([2.5, 2.8], 4.6, "slow: hours, days", 1, "muted"),
    box([7.5, 2.8], 4.6, "fast: seconds", 3, "muted"),
    box([2.5, 1.8], 4.6, "permanent", 1, "muted"),
    box([7.5, 1.8], 4.6, "reversible", 3, "muted"),
    box([2.5, 0.8], 4.6, "tropism: by side", 4),
    box([7.5, 0.8], 4.6, "nastic: same", 5),
  ],
);

/** A seedling laid on its side in the dark: root curves down, shoot curves up. */
export const seedlingOnSide = fig(
  "A seedling laid on its side in the dark. Gravity acts downwards. The root curves down, positively geotropic; the shoot curves up, negatively geotropic",
  [0.3, 5.0],
  [
    arrow([9.2, 4.1], [9.2, 1.9], 1, "accent"),
    text([9.2, 1.8], "gravity", "s", 1, "accent"),
    { kind: "circle", centre: [3.3, 2.5], r: 0.3, tone: "muted" },
    line([3.6, 2.5], [6, 2.5], undefined, "good"),
    text([4.6, 2.3], "laid on its side", "s"),
    curve([[3.0, 2.5], [2.4, 2.4], [2.0, 1.9], [1.9, 1.2]], 2, "good"),
    text([1.9, 1.1], "root curves down", "s", 2, "bad"),
    curve([[6, 2.5], [6.6, 2.6], [7.0, 3.1], [7.1, 3.8]], 3, "good"),
    text([7.1, 3.95], "shoot curves up", "n", 3, "bad"),
  ],
);
