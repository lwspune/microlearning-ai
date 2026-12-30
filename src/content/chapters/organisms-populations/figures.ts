import * as D from "../../../figures/draw.ts";
import { BALBHARATI_XII_BIO, bookFigure, mark } from "../../../figures/book.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Organisms and Populations. Pictures (biomes chart, lichen section, photographs) are cropped off the
 * textbook; flowcharts, sign tables, growth curves and age pyramids are our own drawings with the book's terms.
 * Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type Side = FigureElement["labelAt"];
const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, tone?: Tone, step?: number, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...(tone && { tone }), ...st(step) });
const bar = (at: Pt, w: number, h: number, tone?: Tone, step?: number): FigureElement => ({ kind: "box", at, w, h, ...(tone && { tone }), ...st(step) });
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...st(step) });
const line = (from: Pt, to: Pt, step?: number, dashed?: boolean, tone?: Tone): FigureElement => ({ kind: "segment", from, to, ...(dashed && { dashed }), ...(tone && { tone }), ...st(step) });
const text = (at: Pt, label: string, labelAt: Side = "n", step?: number, tone?: Tone): FigureElement => ({ kind: "label", at, label, labelAt, ...(tone && { tone }), ...st(step) });

const BOOK = BALBHARATI_XII_BIO;
const SRC = "/figures/organisms-populations";

// ---- C01 Organisms and their environment ----------------------------------------------------------------------

/** Idea slide: the book's ecological hierarchy, and the two kinds of factor around an organism. */
export const ecologyLevels: Figure = {
  alt: "Top: the ecological hierarchy as four boxes joined by arrows, Organism, Population, Community, Biome. Below: two boxes, Biotic (living) with plants, animals, microbes, and Abiotic (non-living) with temperature, water, light, soil",
  axes: "none",
  view: { x: [0, 10], y: [0.6, 5.3] },
  elements: [
    text([5, 4.65], "Ecological hierarchy", "n", 1, "muted"),
    box([1.1, 4.2], 2.0, "Organism", "accent", 1),
    arrow([2.1, 4.2], [2.55, 4.2], 1),
    box([3.75, 4.2], 2.4, "Population", "accent", 1),
    arrow([4.95, 4.2], [5.3, 4.2], 3),
    box([6.45, 4.2], 2.3, "Community", "good", 3),
    arrow([7.6, 4.2], [8.1, 4.2], 3),
    box([9.0, 4.2], 1.8, "Biome", "muted", 3),
    box([2.3, 2.6], 3.6, "Biotic (living)", "good", 2),
    text([2.3, 2.2], "plants, animals, microbes", "s", 2),
    box([7.4, 2.6], 4.6, "Abiotic (non-living)", "muted", 2),
    text([7.4, 2.2], "temperature, water,", "s", 2),
    text([7.4, 1.65], "light, soil", "s", 2),
  ],
};

/** Factors slide: the book's biomes on a temperature-rainfall chart (each biome holds a range of both). */
export const biomes = bookFigure({
  src: `${SRC}/biomes.webp`,
  ratio: 1.48,
  book: BOOK,
  fig: "Fig. 13.1",
  alt: "The textbook's chart of major biomes by mean annual temperature (-15 to 30 °C) and mean annual precipitation (50 to 450 cm): desert, grassland, tropical forest, temperate forest, coniferous forest, and arctic and alpine tundra, each a patch covering a range of both",
  marks: [mark([2.02, 6.18], 1.27, 0.44, 3), mark([5.14, 1.49], 4.36, 0.44, 3)],
});

/** Salinity slide: a ppt scale with fresh and sea water, and the ranges of a stenohaline and a euryhaline fish. */
const ppt = (v: number) => 1 + v * 0.2;
export const salinity: Figure = {
  alt: "A salinity scale in parts per thousand from 0 to 40: fresh water below 5 ppt, sea water 30 to 35 ppt. Above it, a short bar over sea water only, stenohaline (narrow range), and a long bar from fresh to sea water, euryhaline (wide range)",
  axes: "none",
  view: { x: [0, 10], y: [1.6, 6.9] },
  elements: [
    arrow([ppt(0), 3], [ppt(41), 3]),
    ...[0, 5, 30, 35].map((v) => text([ppt(v), 2.95], String(v), "s", undefined, "muted")),
    text([ppt(20), 2.2], "Salinity (ppt)", "s", undefined, "muted"),
    { kind: "area", points: [[ppt(0), 3], [ppt(5), 3], [ppt(5), 3.5], [ppt(0), 3.5]], tone: "good", step: 1 },
    text([ppt(2.5), 3.6], "Fresh water", "n", 1),
    { kind: "area", points: [[ppt(30), 3], [ppt(35), 3], [ppt(35), 3.5], [ppt(30), 3.5]], tone: "accent", step: 1 },
    text([ppt(32.5), 3.6], "Sea water", "n", 1),
    bar([ppt(32.5), 4.75], 1.0, 0.35, "bad", 2),
    text([ppt(32.5) - 0.7, 4.75], "Stenohaline (narrow)", "w", 2),
    bar([ppt(17.5), 5.75], 7.0, 0.35, "good", 3),
    text([ppt(17.5), 6.0], "Euryhaline (wide)", "n", 3),
  ],
};

// ---- C02 Responses to stress and adaptations --------------------------------------------------------------

/** Idea slide: four responses to stress, then adaptations over generations. */
export const fourResponses: Figure = {
  alt: "A box Stress with arrows to four boxes: Regulate, Conform, Migrate, Suspend. Below, an arrow over generations to a box Adaptations",
  axes: "none",
  view: { x: [0, 10], y: [0.4, 4.6] },
  elements: [
    box([5, 4.0], 2.4, "Stress", "bad", 1),
    ...([
      [1.25, "Regulate"],
      [3.75, "Conform"],
      [6.25, "Migrate"],
      [8.75, "Suspend"],
    ] as const).flatMap(([x, l]) => [arrow([5 + (x - 5) * 0.25, 3.65], [x, 2.95], 2), box([x, 2.6], 2.2, l, "accent", 2)]),
    arrow([5, 2.2], [5, 1.4], 3, "muted"),
    text([5.15, 1.8], "over generations", "e", 3, "muted"),
    box([5, 1.0], 3.0, "Adaptations", "good", 3),
  ],
};

/** Responses slide: body temperature of a regulator stays level; a conformer's follows the surroundings. */
export const regulateConform: Figure = {
  alt: "Body temperature against ambient temperature: a regulator's line stays flat, a conformer's line rises with the ambient temperature",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.8] },
  elements: [
    arrow([1.2, 0.8], [9.6, 0.8]),
    arrow([1.2, 0.8], [1.2, 6.3]),
    text([5.4, 0.7], "Ambient temperature", "s", undefined, "muted"),
    text([1.35, 6.4], "Body temperature", "e", undefined, "muted"),
    line([1.6, 4.0], [9.2, 4.0], 1, false, "accent"),
    text([9.2, 3.85], "Regulator", "sw", 1, "accent"),
    line([1.6, 1.3], [8.6, 5.9], 2, false, "good"),
    text([6.4, 4.9], "Conformer", "nw", 2, "good"),
  ],
};

/** Suspending slide: hibernation in winter, aestivation in summer, dormancy of seeds. */
export const suspendActivity: Figure = {
  alt: "Three columns: Winter, hibernation, e.g. polar bear; Summer, aestivation, e.g. snails, some fish; Plants, dormancy, seeds",
  axes: "none",
  view: { x: [0, 10], y: [1.4, 4.5] },
  elements: [
    text([1.7, 3.7], "Winter", "n", 1, "muted"),
    box([1.7, 3.2], 2.9, "Hibernation", "accent", 1),
    text([1.7, 2.8], "e.g. polar bear", "s", 1),
    text([5.0, 3.7], "Summer", "n", 2, "muted"),
    box([5.0, 3.2], 2.9, "Aestivation", "bad", 2),
    text([5.0, 2.8], "snails, some fish", "s", 2),
    text([8.3, 3.7], "Plants", "n", 3, "muted"),
    box([8.3, 3.2], 2.6, "Dormancy", "good", 3),
    text([8.3, 2.8], "seeds", "s", 3),
  ],
};

/** Worked: the lizard basks in the morning and hides at noon, which is behavioural regulation. */
export const lizardDay: Figure = {
  alt: "Two boxes: Morning, basks in sun (warms up); Noon, moves to shade (cools down). Arrows from both lead to a box Behavioural regulation",
  axes: "none",
  view: { x: [0, 10], y: [0.5, 4.1] },
  elements: [
    text([2.5, 3.4], "warms up", "n", 1, "muted"),
    box([2.5, 3.0], 4.7, "Morning: basks in sun", "bad", 1),
    text([7.5, 3.4], "cools down", "n", 1, "muted"),
    box([7.5, 3.0], 4.7, "Noon: moves to shade", "accent", 1),
    arrow([2.5, 2.65], [4.0, 1.5], 2),
    arrow([7.5, 2.65], [6.0, 1.5], 2),
    box([5, 1.15], 5.2, "Behavioural regulation", "good", 2),
  ],
};

// ---- C03 Population attributes -------------------------------------------------------------------------------

const DOTS: Pt[] = [[2.0, 3.2], [3.0, 3.6], [4.2, 3.3], [1.7, 2.3], [2.8, 2.6], [3.9, 2.4], [4.9, 2.7], [2.4, 1.6], [3.6, 1.5], [4.5, 1.8]];

/** Idea slide: one species in a defined area, the attributes of the group, and the four processes. */
export const populationIdea: Figure = {
  alt: "A dashed outline holding ten dots of one species, one area. Arrows in, births and immigration, and out, deaths and emigration. Beside it, the attributes: size, density, natality, mortality, age structure",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.0] },
  elements: [
    { kind: "ellipse", centre: [3.2, 2.6], rx: 2.4, ry: 1.6, dashed: true, tone: "muted", step: 1 },
    ...DOTS.map((at): FigureElement => ({ kind: "point", at, step: 1 })),
    text([3.2, 0.85], "One species, one area", "s", 1),
    text([7.9, 5.05], "Attributes", "n", 2, "muted"),
    ...["Size", "Density", "Natality", "Mortality", "Age structure"].map((l, i) => box([7.9, 4.55 - i * 0.78], 3.2, l, "accent", 2, 0.55)),
    arrow([0.9, 5.0], [1.9, 3.9], 3, "good"),
    text([0.9, 5.1], "B + I in", "n", 3, "good"),
    arrow([4.5, 3.9], [5.5, 5.0], 3, "bad"),
    text([5.5, 5.1], "D + E out", "n", 3, "bad"),
  ],
};

/** One age pyramid: tiers from the base up (half-widths), the bottom 2 pre-reproductive, then 3 reproductive. */
function pyramid(cx: number, base: number, half: number[]): FigureElement[] {
  const th = 0.3;
  return half.map((hw, i) => bar([cx, base + th * (i + 0.5)], hw * 2, th, i < 2 ? "accent" : i < 5 ? "good" : "bad"));
}

/** Attributes slide: age pyramids for rapid, slow, zero and negative growth, after the book's Fig. 13.3. */
export const agePyramids: Figure = {
  alt: "Four age pyramids, left half male, right half female, tiers coloured by age 0-14, 15-44 and 45-85+ years: Rapid growth (wide base, e.g. Kenya, Nigeria), Slow growth (bell, e.g. USA, Australia), Zero growth (straight sides, e.g. Denmark, Italy), Negative growth (narrow base, e.g. Germany, Hungary)",
  axes: "none",
  view: { x: [0, 10], y: [0, 8.6] },
  elements: [
    ...pyramid(2.5, 5.7, [2.0, 1.7, 1.4, 1.1, 0.8, 0.5, 0.25]),
    ...pyramid(7.5, 5.7, [1.4, 1.4, 1.35, 1.25, 1.1, 0.8, 0.45]),
    ...pyramid(2.5, 1.9, [1.2, 1.25, 1.3, 1.3, 1.2, 1.0, 0.6]),
    ...pyramid(7.5, 1.9, [0.8, 0.95, 1.15, 1.3, 1.35, 1.25, 0.8]),
    ...[2.5, 7.5].flatMap((x) => [line([x, 5.7], [x, 7.8]), line([x, 1.9], [x, 4.0])]),
    text([1.9, 7.85], "Male", "nw", undefined, "muted"),
    text([3.1, 7.85], "Female", "ne", undefined, "muted"),
    text([2.5, 5.65], "Rapid growth", "s"),
    text([2.5, 5.2], "e.g. Kenya, Nigeria", "s", undefined, "muted"),
    text([7.5, 5.65], "Slow growth", "s"),
    text([7.5, 5.2], "e.g. USA, Australia", "s", undefined, "muted"),
    text([2.5, 1.85], "Zero growth", "s"),
    text([2.5, 1.4], "e.g. Denmark, Italy", "s", undefined, "muted"),
    text([7.5, 1.85], "Negative growth", "s"),
    text([7.5, 1.4], "e.g. Germany, Hungary", "s", undefined, "muted"),
    bar([0.45, 0.35], 0.35, 0.3, "accent"),
    text([0.7, 0.35], "Ages 0-14", "e"),
    bar([3.65, 0.35], 0.35, 0.3, "good"),
    text([3.9, 0.35], "Ages 15-44", "e"),
    bar([6.85, 0.35], 0.35, 0.3, "bad"),
    text([7.1, 0.35], "Ages 45-85+", "e"),
  ],
};

/** Change slide: births and immigration add to N; deaths and emigration remove from it. */
export const populationChange: Figure = {
  alt: "A box Population (N) in the middle. Arrows into it from Births (B) and Immigration (I); arrows out of it to Deaths (D) and Emigration (E). Below: N(t+1) = N(t) + B + I - D - E",
  axes: "none",
  view: { x: [0, 10], y: [-0.6, 4.7] },
  elements: [
    box([5, 2.5], 3.3, "Population (N)", "accent"),
    box([1.8, 4.1], 2.5, "Births (B)", "good", 1),
    box([1.8, 0.9], 3.4, "Immigration (I)", "good", 1),
    arrow([2.4, 3.75], [4.0, 2.85], 1, "good"),
    arrow([2.4, 1.25], [4.0, 2.15], 1, "good"),
    box([8.2, 4.1], 2.5, "Deaths (D)", "bad", 2),
    box([8.2, 0.9], 3.3, "Emigration (E)", "bad", 2),
    arrow([6.0, 2.85], [7.6, 3.75], 2, "bad"),
    arrow([6.0, 2.15], [7.6, 1.25], 2, "bad"),
    text([5, 0.05], "N(t+1) = N(t) + B + I − D − E", "s", 3),
  ],
};

/** Worked: 200 + 30 births - 50 deaths = 180, with no migration. */
export const colonyCount: Figure = {
  alt: "A row of boxes joined by arrows: 200, plus 30 births, minus 50 deaths, 180. Below: no migration, I = E = 0",
  axes: "none",
  view: { x: [0, 10], y: [0.9, 3.0] },
  elements: [
    box([0.9, 2.3], 1.4, "200", "accent"),
    arrow([1.65, 2.3], [2.2, 2.3], 1),
    box([3.5, 2.3], 2.5, "+30 births", "good", 1),
    arrow([4.8, 2.3], [5.35, 2.3], 1),
    box([6.65, 2.3], 2.5, "−50 deaths", "bad", 1),
    arrow([7.95, 2.3], [8.5, 2.3], 2),
    box([9.25, 2.3], 1.4, "180", "accent", 2),
    text([5, 1.75], "No migration: I = E = 0", "s", 2, "muted"),
  ],
};

// ---- C04 Population growth -----------------------------------------------------------------------------------

const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const r2 = (v: number) => Math.round(v * 100) / 100;
/** A J curve from the origin corner that leaves the top of the plot by x = 5.04. */
const J: Pt[] = range(1, 5.04, 40).map((x) => [r2(x), r2(0.9 + 0.05 * Math.exp(1.15 * (x - 1)))]);
/** An S curve levelling at y = 4.6 (K). */
const S: Pt[] = range(1, 9.6, 50).map((x) => [r2(x), r2(0.8 + 3.8 / (1 + Math.exp(-1.3 * (x - 4.5))))]);
const growthAxes = (yTitle: string): FigureElement[] => [
  arrow([1.0, 0.8], [9.7, 0.8]),
  arrow([1.0, 0.8], [1.0, 6.4]),
  text([5.3, 0.7], "Time", "s", undefined, "muted"),
  text([1.15, 6.55], yTitle, "e", undefined, "muted"),
];

/** Idea slide: J-shaped exponential and S-shaped logistic growth, the S levelling at K. */
export const growthCurves: Figure = {
  alt: "Population size against time: a J-shaped exponential curve rising ever faster, and an S-shaped logistic curve levelling off at a dashed line K, the carrying capacity",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.9] },
  elements: [
    ...growthAxes("Population size (N)"),
    { kind: "curve", points: J, tone: "bad", step: 1 },
    text([5.25, 6.1], "J-shaped (exponential)", "e", 1, "bad"),
    { kind: "curve", points: S, tone: "good", step: 2 },
    text([5.9, 3.4], "S-shaped (logistic)", "e", 2, "good"),
    line([1.0, 4.6], [9.7, 4.6], 3, true, "muted"),
    text([9.8, 4.72], "Carrying capacity (K)", "nw", 3, "muted"),
  ],
};

/** Exponential slide: the book's Fig. 13.4 drawn again, a J curve. */
export const exponentialCurve: Figure = {
  alt: "Population size against time: a J-shaped curve, nearly flat at first, then rising ever faster",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.9] },
  elements: [
    ...growthAxes("Population size"),
    { kind: "curve", points: J, tone: "bad", step: 1 },
    text([5.25, 5.6], "J-shaped curve", "e", 2, "bad"),
  ],
};

/** Logistic slide: the book's Fig. 13.5 drawn again, with its four phase labels and K. */
export const logisticCurve: Figure = {
  alt: "Growth against time: an S-shaped curve through a lag phase, a log or exponential phase, a diminishing growth phase, and a stationary phase levelling at the dashed line K",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.9] },
  elements: [
    ...growthAxes("Growth (population size)"),
    { kind: "curve", points: S, tone: "good" },
    line([1.0, 4.6], [9.7, 4.6], 1, true, "muted"),
    text([0.95, 4.6], "K", "w", 1, "muted"),
    line([3.65, 1.3], [4.5, 1.3], 2, false, "muted"),
    text([4.6, 1.3], "Lag phase", "e", 2),
    line([4.8, 2.9], [5.5, 2.9], 2, false, "muted"),
    text([5.6, 2.95], "Log or exponential", "e", 2),
    text([5.6, 2.5], "phase", "e", 2),
    line([5.5, 5.45], [6.1, 4.18], 2, false, "muted"),
    text([1.4, 5.75], "Diminishing growth phase", "e", 2),
    line([8.6, 4.95], [8.6, 4.65], 2, false, "muted"),
    text([9.75, 5.15], "Stationary phase", "w", 2),
  ],
};

/** Worked: 50 doubling each day for 4 days, as bars. */
const DAYS = [50, 100, 200, 400, 800];
export const doubling: Figure = {
  alt: "Five bars for days 0 to 4, each twice the last: 50, 100, 200, 400 and 800",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.5] },
  elements: [
    line([0.6, 0.8], [9.4, 0.8]),
    ...DAYS.flatMap((v, i): FigureElement[] => {
      const x = 1.5 + i * 1.75;
      const h = (v / 800) * 5;
      const step = i === 4 ? 2 : 1;
      return [
        bar([x, 0.8 + h / 2], 1.2, h, i === 4 ? "good" : "accent", step),
        text([x, 0.85 + h], String(v), "n", step),
        text([x, 0.75], `Day ${i}`, "s", undefined, "muted"),
      ];
    }),
  ],
};

// ---- C05 / C06 Interactions --------------------------------------------------------------------------------

/** A table of interactions and the sign for each partner (book's Table 13.6): rows [name, A, B, step]. */
function signTable(alt: string, rows: [string, string, string, number?][], legend: string, legendStep?: number, note?: [string, number]): Figure {
  const sign = (s: string): Tone => (s === "+" ? "good" : s === "0" ? "muted" : "bad");
  const low = note ? 0.5 : 0;
  const top = rows.length * 0.8 + 1.0 + low;
  return {
    alt,
    axes: "none",
    view: { x: [0, 10], y: [0, top + 0.5] },
    elements: [
      box([2.2, top], 3.8, "Interaction", "muted"),
      box([5.6, top], 2.6, "Species A", "muted"),
      box([8.4, top], 2.6, "Species B", "muted"),
      ...rows.flatMap(([name, a, b, step], i): FigureElement[] => {
        const y = top - 0.8 * (i + 1);
        return [box([2.2, y], 3.8, name, "accent", step), box([5.6, y], 2.6, a, sign(a), step), box([8.4, y], 2.6, b, sign(b), step)];
      }),
      text([5, 0.6 + low], legend, "s", legendStep, "muted"),
      ...(note ? [text([5, 0.6], note[0], "s", note[1], "bad")] : []),
    ],
  };
}

export const positiveSigns = signTable(
  "A table: interaction, species A, species B. Mutualism: plus, plus. Commensalism: plus, zero. Key: plus = benefited, 0 = not affected",
  [
    ["Mutualism", "+", "+", 3],
    ["Commensalism", "+", "0", 3],
  ],
  "+ = benefited, 0 = not affected",
  2,
);

export const negativeSigns = signTable(
  "A table: interaction, species A, species B. Parasitism: plus, minus. Predation: plus, minus. Competition: minus, minus. Key: plus = benefited, minus = inhibited. Below: prey and hosts evolve defences",
  [
    ["Parasitism", "+", "−", 2],
    ["Predation", "+", "−", 2],
    ["Competition", "−", "−", 2],
  ],
  "+ = benefited, − = inhibited",
  1,
  ["Prey and hosts evolve defences", 3],
);

/** Mutualism slide: the book's lichen section, alga and fungus marked. */
export const lichen = bookFigure({
  src: `${SRC}/lichen.webp`,
  ratio: 0.941,
  book: BOOK,
  fig: "Fig. 13.7",
  alt: "The textbook's vertical section of a lichen thallus: a tangle of fungal threads with rounded algal cells in a layer near the top, labelled alga, fungus and lichen",
  marks: [mark([8.54, 8.05], 1.25, 0.56, 2), mark([9.03, 2.1], 1.78, 0.56, 2)],
});

/** Commensalism slide: the book's photograph of clown fish among sea anemone tentacles. */
export const clownfish = bookFigure({
  src: `${SRC}/clownfish.webp`,
  ratio: 1.403,
  book: BOOK,
  fig: "Fig. 13.12",
  alt: "The textbook's photograph of orange-and-white clown fish swimming among the tentacles of a sea anemone",
});

/** Worked: barnacles gain, the whale is unaffected. */
export const barnacleWhale: Figure = {
  alt: "Two boxes, Barnacles marked plus (gain) and Whale marked 0 (unaffected), with an arrow ride on from barnacles to whale; below, Commensalism (+, 0)",
  axes: "none",
  view: { x: [0, 10], y: [0.5, 3.9] },
  elements: [
    box([2.3, 2.6], 2.8, "Barnacles", "good", 1),
    text([2.3, 3.0], "+ (gain)", "n", 1, "good"),
    arrow([3.8, 2.6], [5.9, 2.6], undefined, "muted"),
    text([4.85, 2.7], "ride on", "n", undefined, "muted"),
    box([7.4, 2.6], 2.6, "Whale", "muted"),
    text([7.4, 3.0], "0 (unaffected)", "n", 2, "muted"),
    box([5, 1.1], 4.6, "Commensalism (+, 0)", "accent", 2),
  ],
};

/** Parasitism slide: the book's photograph of a crow feeding a koel chick (brood parasitism). */
export const koel = bookFigure({
  src: `${SRC}/koel.webp`,
  ratio: 1.812,
  book: BOOK,
  fig: "Fig. 13.10",
  alt: "The textbook's photograph of a crow feeding a speckled Asian koel chick that hatched in the crow's own nest",
});

/** Defences slide: the book's photograph of a Monarch butterfly with its warning colour pattern. */
export const monarch = bookFigure({
  src: `${SRC}/monarch.webp`,
  ratio: 1.129,
  book: BOOK,
  fig: "Fig. 13.11",
  alt: "The textbook's photograph of an adult Monarch butterfly on white flowers, its orange wings veined black with white spots: a warning colour pattern",
});

/** Worked: frogs removed, no predator on the locusts, locusts multiply and swarm. */
export const frogsLocusts: Figure = {
  alt: "Three boxes down the page joined by arrows: Frogs removed, No predator on locusts, Locusts multiply and swarm",
  axes: "none",
  view: { x: [0, 10], y: [0.5, 4.3] },
  elements: [
    box([5, 3.7], 3.4, "Frogs removed", "bad"),
    arrow([5, 3.35], [5, 2.75], 1),
    box([5, 2.4], 4.9, "No predator on locusts", "muted", 1),
    arrow([5, 2.05], [5, 1.45], 2),
    box([5, 1.1], 5.4, "Locusts multiply, swarm", "good", 2),
  ],
};

/** C02 additions: plants of dry places and of water (UP Board's papers, 2026-12-30). */
export const xerophytes = D.fig("Opuntia: leaves are spines and the flat green stem makes food. A thick cuticle covers the surface, stomata sit in pits and open at night, and roots go deep", 6.6,
  { kind: "ellipse", centre: [2.3, 4.2], rx: 1, ry: 1.5, tone: "good", step: 1 }, ...[[1.6, 4.9], [2.3, 5.2], [3, 4.9], [1.7, 4], [2.4, 4.2], [2.9, 3.8], [2.2, 3.3]].map(([x, y]) => D.line([x, y], [x + 0.22, y + 0.3], { step: 1, tone: "bad" })),
  D.text([4, 5.6], "leaves are spines", { left: true, step: 1, tone: "bad" }), D.text([4, 4.8], "the stem makes food", { left: true, step: 1, tone: "good" }),
  D.text([4, 3.9], "thick cuticle, sunk stomata", { left: true, step: 2 }), D.text([4, 3], "stomata open at night", { left: true, step: 3 }),
  D.line([0.4, 2.7], [3.8, 2.7], { step: 4, tone: "muted" }), D.line([2.3, 2.7], [2.3, 0.6], { step: 4 }), D.line([2.3, 2], [1.4, 1.1], { step: 4 }), D.line([2.3, 2], [3.2, 1.1], { step: 4 }), D.text([4, 1.5], "deep or wide roots", { left: true, step: 4 }));
export const hydrophytes = D.fig("Water plants: large air spaces keep them up. A floating lotus leaf has its stomata on the upper side; an underwater leaf is thin and has none. Roots are small", 6.6,
  D.line([0.3, 4.8], [9.7, 4.8], { tone: "accent" }), D.text([9, 5.2], "water", { tone: "accent" }),
  ...[1.2, 1.7, 2.2].map((x) => D.circle([x, 3.7], 0.2, { step: 1 })), D.text([1.7, 3], "air spaces", { step: 1 }),
  { kind: "ellipse", centre: [5, 4.85], rx: 1.4, ry: 0.16, tone: "good", step: 2 }, D.line([5, 4.7], [5, 1.4], { step: 2, tone: "good" }), D.text([5, 5.6], "stomata on top", { step: 2, tone: "good" }),
  D.line([8, 1.4], [8, 4], { step: 3, tone: "good" }), ...[1.8, 2.4, 3, 3.6].flatMap((y) => [-1, 1].map((d) => D.line([8, y], [8 + d * 0.5, y + 0.3], { step: 3, tone: "good" }))), D.text([8, 0.9], "thin, no stomata", { step: 3 }),
  D.line([5, 1.4], [4.6, 1], { step: 4 }), D.line([5, 1.4], [5.3, 1], { step: 4 }), D.text([4.2, 0.5], "small roots", { step: 4 }));
