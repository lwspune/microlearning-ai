import * as D from "../../../figures/draw.ts";
import { BALBHARATI_XII_BIO, bookFigure, mark } from "../../../figures/book.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Inheritance and Variation: crosses, Punnett squares, a pedigree and simple schematics, drawn
 * with the textbook's (Balbharati Std XII Biology, chapter 3) symbols. Steps match the points of the slide each
 * figure sits on.
 */

type Tone = FigureElement["tone"];
type O = { tone?: Tone; step?: number };

const opt = (o?: O) => ({ ...(o?.tone && { tone: o.tone }), ...(o?.step !== undefined && { step: o.step }) });
const box = (at: Pt, w: number, label: string, o?: O & { h?: number }): FigureElement => ({ kind: "box", at, w, h: o?.h ?? 0.75, label, ...opt(o) });
const bar = (at: Pt, w: number, h: number, o?: O): FigureElement => ({ kind: "box", at, w, h, ...opt(o) });
const arrow = (from: Pt, to: Pt, o?: O): FigureElement => ({ kind: "vector", from, to, ...opt(o) });
const line = (from: Pt, to: Pt, o?: O): FigureElement => ({ kind: "segment", from, to, ...opt(o) });
const ring = (centre: Pt, r: number, o?: O): FigureElement => ({ kind: "circle", centre, r, ...opt(o) });
/** Text centred on `at` (a label sits 10 px above its anchor, so the anchor goes below the centre). */
const text = (at: Pt, label: string, o?: O): FigureElement => ({ kind: "label", at: [at[0], at[1] - 0.37], label, labelAt: "n", tone: o?.tone ?? "muted", ...(o?.step !== undefined && { step: o.step }) });
/** Text beside a point, vertically centred on it. */
const side = (at: Pt, label: string, labelAt: "e" | "w", o?: O): FigureElement => ({ kind: "label", at, label, labelAt, tone: o?.tone ?? "muted", ...(o?.step !== undefined && { step: o.step }) });
const fig = (alt: string, h: number, elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y: [0, h] }, elements });

/** A Punnett square: gamete boxes along the top and down the left, offspring boxes in the grid. */
function punnett(o: {
  top: string[];
  left: string[];
  cells: [string, Tone?][][];
  x: number[];
  y: number[];
  headX: number;
  headY: number;
  cw: number;
  ch?: number;
  hw?: number;
  headStep?: number;
  cellStep?: number;
}): FigureElement[] {
  const hw = o.hw ?? 1;
  const ch = o.ch ?? 0.8;
  return [
    ...o.top.map((g, j) => box([o.x[j], o.headY], hw, g, { h: 0.7, tone: "muted", step: o.headStep })),
    ...o.left.map((g, i) => box([o.headX, o.y[i]], hw, g, { h: 0.7, tone: "muted", step: o.headStep })),
    ...o.cells.flatMap((row, i) => row.map(([label, tone], j) => box([o.x[j], o.y[i]], o.cw, label, { h: ch, tone, step: o.cellStep }))),
  ];
}

// ---- C01 Mendel's terms ------------------------------------------------------------------------------------

const pair = (x: number, a: string, b: string): FigureElement[] =>
  [a, b].map((g, i) => box([x - 0.4 + 0.8 * i, 4.9], 0.55, g, { h: 2.2, tone: g === "T" ? "accent" : "muted", step: 1 }));

export const geneticTerms = fig(
  "Three pairs of homologous chromosomes, each carrying one allele per chromosome: T and T, T and t, t and t. Under them the genotypes TT, Tt and tt; the phenotypes Tall, Tall and Dwarf; the words Homozygous, Heterozygous and Homozygous; and under Tt the note: T shows, t is hidden",
  6.4,
  [
    ...pair(1.9, "T", "T"),
    ...pair(5.0, "T", "t"),
    ...pair(8.1, "t", "t"),
    text([1.9, 3.15], "TT", { tone: "accent", step: 1 }),
    text([5.0, 3.15], "Tt", { tone: "accent", step: 1 }),
    text([8.1, 3.15], "tt", { tone: "accent", step: 1 }),
    text([1.9, 2.4], "Tall", { step: 2 }),
    text([5.0, 2.4], "Tall", { step: 2 }),
    text([8.1, 2.4], "Dwarf", { step: 2 }),
    text([1.9, 1.65], "Homozygous", { step: 3 }),
    text([5.0, 1.65], "Heterozygous", { step: 3 }),
    text([8.1, 1.65], "Homozygous", { step: 3 }),
    text([5.0, 0.75], "T shows, t is hidden", { tone: "good", step: 4 }),
  ],
);

// ---- C02 Monohybrid cross ----------------------------------------------------------------------------------

export const monohybridCross = fig(
  "A monohybrid cross. P: Tall TT crossed with Dwarf tt. Arrows lead to F1: Tt, all tall. Selfing Tt × Tt leads to F2: 3 tall and 1 dwarf, with the note: tt, hidden, not lost",
  7.0,
  [
    text([0.7, 6.2], "P", { tone: "accent", step: 1 }),
    box([3.0, 6.2], 2.4, "Tall TT", { tone: "good", step: 1 }),
    text([5.0, 6.2], "×", { step: 1 }),
    box([7.0, 6.2], 2.4, "Dwarf tt", { tone: "bad", step: 1 }),
    arrow([3.4, 5.8], [4.5, 4.85], { step: 2 }),
    arrow([6.6, 5.8], [5.5, 4.85], { step: 2 }),
    text([0.7, 4.45], "F₁", { tone: "accent", step: 2 }),
    box([5.0, 4.45], 3.2, "Tt: all tall", { tone: "good", step: 2 }),
    arrow([5.0, 4.05], [5.0, 2.75], { step: 3 }),
    side([5.0, 3.4], "selfing Tt × Tt", "e", { step: 3 }),
    text([0.7, 2.3], "F₂", { tone: "accent", step: 3 }),
    box([3.6, 2.3], 2.2, "3 tall", { tone: "good", step: 3 }),
    box([6.6, 2.3], 2.2, "1 dwarf", { tone: "bad", step: 3 }),
    text([6.6, 1.2], "tt: hidden, not lost", { tone: "bad", step: 4 }),
  ],
);

export const monohybridPunnett = fig(
  "A Punnett square for Tt × Tt. Gametes T and t along the top and down the left. The four boxes: TT, Tt, Tt and tt; TT and Tt are tall, tt dwarf. Below: TT : Tt : tt = 1 : 2 : 1 and 3 tall : 1 dwarf. Beside the TT box: TT = 1/4",
  6.4,
  [
    text([5.5, 5.95], "Gametes of Tt × Tt"),
    ...punnett({
      top: ["T", "t"],
      left: ["T", "t"],
      cells: [
        [["TT", "good"], ["Tt", "good"]],
        [["Tt", "good"], ["tt", "bad"]],
      ],
      x: [4.6, 6.4],
      y: [3.95, 2.75],
      headX: 2.9,
      headY: 5.1,
      cw: 1.7,
      ch: 1.1,
      headStep: 1,
      cellStep: 2,
    }),
    text([5.5, 1.55], "TT : Tt : tt = 1 : 2 : 1", { tone: "accent", step: 2 }),
    text([5.5, 0.8], "3 tall : 1 dwarf", { tone: "good", step: 3 }),
    side([7.5, 3.95], "TT = 1/4", "e", { tone: "accent", step: 4 }),
  ],
);

export const segregation = fig(
  "Mendel's laws in one picture. A Tt plant, tall, with the note: T shows, t is hidden. Two arrows lead from it to two gametes, one carrying T and one carrying t, labelled segregation. Below: each gamete is pure, one allele",
  6.4,
  [
    box([5.0, 5.4], 3.4, "Tt plant: tall", { tone: "good", step: 1 }),
    text([5.0, 4.5], "T shows, t is hidden", { step: 1 }),
    arrow([4.0, 3.95], [3.0, 2.85], { step: 2 }),
    arrow([6.0, 3.95], [7.0, 2.85], { step: 2 }),
    text([5.0, 3.1], "segregation", { tone: "accent", step: 2 }),
    box([2.6, 2.4], 2.6, "gamete: T", { tone: "accent", step: 2 }),
    box([7.4, 2.4], 2.6, "gamete: t", { tone: "accent", step: 2 }),
    text([5.0, 1.0], "Each gamete is pure: one allele", { tone: "good", step: 3 }),
  ],
);

// ---- C03 Dihybrid cross ------------------------------------------------------------------------------------

export const dihybridCross = fig(
  "A dihybrid cross. P: Round yellow RRYY crossed with Wrinkled green rryy. Arrows lead to F1: RrYy, round yellow. Four arrows lead from F1 to its four gametes RY, Ry, rY and ry. Below: 4 × 4 = 16 combinations in F2",
  7.0,
  [
    box([2.45, 6.2], 4.3, "Round yellow RRYY", { tone: "good", step: 1 }),
    text([5.0, 6.2], "×", { step: 1 }),
    box([7.55, 6.2], 4.3, "Wrinkled green rryy", { tone: "muted", step: 1 }),
    arrow([2.8, 5.8], [4.3, 4.85], { step: 2 }),
    arrow([7.2, 5.8], [5.7, 4.85], { step: 2 }),
    box([5.0, 4.45], 4.9, "F₁ RrYy: round yellow", { tone: "good", step: 2 }),
    ...[2.0, 4.0, 6.0, 8.0].map((x, i) => arrow([5.0 + (i - 1.5) * 0.6, 4.05], [x, 3.05], { step: 3 })),
    ...["RY", "Ry", "rY", "ry"].map((g, i) => box([2.0 + 2 * i, 2.65], 1.3, g, { tone: "accent", step: 3 })),
    text([5.0, 1.2], "4 × 4 = 16 combinations in F₂", { tone: "accent", step: 4 }),
  ],
);

const G = ["RY", "Ry", "rY", "ry"];
const genotype = (a: string, b: string) => {
  const r = [a[0], b[0]].sort().join("");
  const y = [a[1], b[1]].sort().join("");
  return r + y;
};
const phenotypeTone = (g: string): Tone => {
  const round = g.includes("R");
  const yellow = g.includes("Y");
  return round && yellow ? "accent" : round ? "good" : yellow ? "muted" : "bad";
};

export const dihybridPunnett = fig(
  "A 4 by 4 Punnett square for RrYy × RrYy, with gametes RY, Ry, rY and ry along the top and down the left. Its 16 boxes are shaded by phenotype. Below, four keys: Round yellow 9, Round green 3, Wrinkled yellow 3, Wrinkled green 1; and the line: genotypes 3 × 3 = 9 kinds",
  8.6,
  [
    ...punnett({
      top: G,
      left: G,
      cells: G.map((a) => G.map((b): [string, Tone] => [genotype(a, b), phenotypeTone(genotype(a, b))])),
      x: [2.85, 4.6, 6.35, 8.1],
      y: [7.0, 6.1, 5.2, 4.3],
      headX: 1.2,
      headY: 7.95,
      cw: 1.65,
      ch: 0.8,
      hw: 1.2,
      cellStep: 1,
    }),
    box([2.95, 3.0], 4.0, "Round yellow 9", { tone: "accent", step: 2 }),
    box([7.25, 3.0], 4.0, "Round green 3", { tone: "good", step: 2 }),
    box([2.95, 2.0], 4.0, "Wrinkled yellow 3", { tone: "muted", step: 2 }),
    box([7.25, 2.0], 4.0, "Wrinkled green 1", { tone: "bad", step: 2 }),
    text([5.1, 0.85], "Genotypes: 3 × 3 = 9 kinds", { tone: "accent", step: 3 }),
  ],
);

export const independentAssortment = fig(
  "A cell with two pairs of chromosomes: one pair carrying R and r, the other Y and y. Arrows lead to four equally likely gametes RY, Ry, rY and ry, each one quarter. Above: R and r, Y and y on different chromosomes. Below: linked genes do not assort freely",
  7.6,
  [
    text([5.0, 7.15], "R/r and Y/y on different chromosomes", { tone: "accent", step: 2 }),
    { kind: "ellipse", centre: [5.0, 5.2], rx: 2.4, ry: 1.25, tone: "muted" },
    box([3.9, 5.2], 0.5, "R", { h: 1.6, step: 1 }),
    box([4.5, 5.2], 0.5, "r", { h: 1.6, step: 1 }),
    box([5.5, 5.2], 0.5, "Y", { h: 1.6, tone: "good", step: 1 }),
    box([6.1, 5.2], 0.5, "y", { h: 1.6, tone: "good", step: 1 }),
    ...[1.6, 3.9, 6.1, 8.4].map((x, i) => arrow([4.1 + 0.6 * i, 4.05], [x, 3.0], { step: 1 })),
    ...["RY", "Ry", "rY", "ry"].map((g, i) => box([[1.6, 3.9, 6.1, 8.4][i], 2.6], 1.3, g, { tone: "accent", step: 1 })),
    ...[1.6, 3.9, 6.1, 8.4].map((x) => text([x, 1.75], "1/4", { step: 1 })),
    text([5.0, 0.6], "Linked genes do not assort freely", { tone: "bad", step: 3 }),
  ],
);

// ---- C04 Test cross ----------------------------------------------------------------------------------------

export const testCrosses = fig(
  "Two test crosses. At the top: Tall, TT or Tt? Arrows lead to TT × tt and Tt × tt. TT × tt gives all tall: the parent is TT. Tt × tt gives 1 tall : 1 dwarf: the parent is Tt. Below: back cross, F1 × either parent",
  7.2,
  [
    box([5.0, 6.5], 3.8, "Tall: TT or Tt?", { tone: "good", step: 1 }),
    arrow([4.2, 6.1], [2.9, 5.35], { step: 2 }),
    arrow([5.8, 6.1], [7.1, 5.35], { step: 2 }),
    box([2.6, 4.95], 2.6, "TT × tt", { step: 2 }),
    box([7.4, 4.95], 2.6, "Tt × tt", { step: 2 }),
    arrow([2.6, 4.55], [2.6, 3.7], { step: 3 }),
    arrow([7.4, 4.55], [7.4, 3.7], { step: 3 }),
    box([2.6, 3.3], 2.6, "all tall", { tone: "good", step: 3 }),
    box([7.4, 3.3], 3.6, "1 tall : 1 dwarf", { tone: "bad", step: 3 }),
    text([2.6, 2.35], "parent TT", { tone: "accent", step: 3 }),
    text([7.4, 2.35], "parent Tt", { tone: "accent", step: 3 }),
    text([5.0, 1.0], "Back cross: F₁ × either parent", { step: 4 }),
  ],
);

export const dihybridTestCross = fig(
  "A Punnett square for the test cross RrYy × rryy: gametes RY, Ry, rY and ry of RrYy down the left, the single gamete ry of rryy at the top. The offspring RrYy round yellow, Rryy round green, rrYy wrinkled yellow and rryy wrinkled green. Below: 1 : 1 : 1 : 1",
  7.4,
  [
    text([1.8, 6.85], "RrYy gametes"),
    text([5.0, 6.85], "rryy gamete"),
    ...punnett({
      top: ["ry"],
      left: G,
      cells: G.map((g): [string, Tone][] => [[genotype(g, "ry"), phenotypeTone(genotype(g, "ry"))]]),
      x: [5.0],
      y: [5.2, 4.3, 3.4, 2.5],
      headX: 1.8,
      headY: 6.1,
      cw: 1.8,
      hw: 1.2,
      cellStep: 3,
    }),
    side([6.05, 5.2], "Round yellow", "e", { step: 3 }),
    side([6.05, 4.3], "Round green", "e", { step: 3 }),
    side([6.05, 3.4], "Wrinkled yellow", "e", { step: 3 }),
    side([6.05, 2.5], "Wrinkled green", "e", { step: 3 }),
    text([5.0, 1.15], "1 : 1 : 1 : 1", { tone: "accent", step: 3 }),
  ],
);

export const backCrossSets = fig(
  "Two nested ovals. The outer oval, Back crosses, holds F1 × TT, with the dominant parent. Inside it a smaller oval, Test cross: F1 × tt, with the recessive parent. Below: every test cross is a back cross",
  6.6,
  [
    { kind: "ellipse", centre: [5.0, 3.7], rx: 4.8, ry: 2.6, tone: "muted", step: 1 },
    text([5.0, 5.75], "Back crosses", { tone: "accent", step: 1 }),
    text([2.3, 3.95], "F₁ × TT", { step: 1 }),
    text([2.3, 3.25], "dominant parent", { step: 1 }),
    { kind: "ellipse", centre: [6.75, 3.4], rx: 2.35, ry: 1.35, tone: "good", step: 2 },
    text([6.75, 3.75], "Test cross", { tone: "good", step: 2 }),
    text([6.75, 3.0], "F₁ × tt", { tone: "good", step: 2 }),
    text([5.0, 0.55], "Every test cross is a back cross", { tone: "accent", step: 3 }),
  ],
);

// ---- C05 Incomplete dominance and codominance --------------------------------------------------------------

const row = (y: number, title: string, g: string, result: string, tone: Tone, step: number): FigureElement[] => [
  text([5.0, y + 0.9], title, { tone: "accent", step }),
  box([2.2, y], 1.4, g, { step }),
  arrow([3.0, y], [4.45, y], { step }),
  box([6.95, y], 4.8, result, { tone, step }),
];

export const dominanceKinds = fig(
  "Three rows. Complete dominance (Mendel): Tt gives tall, like TT. Incomplete dominance: Rr gives pink, in between. Codominance: RW gives red and white hairs",
  6.6,
  [
    ...row(5.0, "Complete dominance (Mendel)", "Tt", "Tall, like TT", "muted", 1),
    ...row(3.0, "Incomplete dominance", "Rr", "Pink, in between", "bad", 2),
    ...row(1.0, "Codominance", "RW", "Red and white hairs", "good", 3),
  ],
);

export const mirabilisCross = fig(
  "Incomplete dominance in Mirabilis jalapa. P: Red RR crossed with White rr gives F1 Pink Rr. Selfing gives F2: 1 red RR, 2 pink Rr, 1 white rr. Below: phenotype ratio = genotype ratio",
  6.8,
  [
    box([2.7, 6.0], 2.8, "Red RR", { tone: "bad", step: 1 }),
    text([5.0, 6.0], "×", { step: 1 }),
    box([7.3, 6.0], 2.8, "White rr", { tone: "muted", step: 1 }),
    arrow([3.2, 5.6], [4.4, 4.75], { step: 1 }),
    arrow([6.8, 5.6], [5.6, 4.75], { step: 1 }),
    box([5.0, 4.35], 2.8, "F₁ Pink Rr", { tone: "accent", step: 1 }),
    arrow([5.0, 3.95], [5.0, 3.05], { step: 2 }),
    side([5.0, 3.5], "selfing", "e", { step: 2 }),
    box([1.85, 2.6], 2.8, "1 red RR", { tone: "bad", step: 2 }),
    box([5.0, 2.6], 2.8, "2 pink Rr", { tone: "accent", step: 2 }),
    box([8.15, 2.6], 2.8, "1 white rr", { tone: "muted", step: 2 }),
    text([5.0, 1.2], "Phenotype ratio = genotype ratio", { tone: "accent", step: 3 }),
  ],
);

export const codominance = fig(
  "Codominance. Red cattle RR crossed with white cattle WW give roan RW: red and white hairs side by side. Below: blood group IA IB shows both antigens, A and B",
  6.8,
  [
    box([2.7, 6.0], 2.8, "Red RR", { tone: "bad", step: 1 }),
    text([5.0, 6.0], "×", { step: 1 }),
    box([7.3, 6.0], 2.8, "White WW", { tone: "muted", step: 1 }),
    arrow([3.2, 5.6], [4.4, 4.75], { step: 1 }),
    arrow([6.8, 5.6], [5.6, 4.75], { step: 1 }),
    box([5.0, 4.35], 2.8, "Roan RW", { tone: "good", step: 1 }),
    text([5.0, 3.35], "red and white hairs side by side", { tone: "good", step: 1 }),
    box([1.9, 1.5], 1.8, "IᴬIᴮ", { step: 2 }),
    arrow([2.85, 1.5], [3.75, 1.5], { step: 2 }),
    box([6.7, 1.5], 5.8, "Group AB: antigens A and B", { tone: "accent", step: 2 }),
  ],
);

export const pinkByWhite = fig(
  "A Punnett square for pink Rr × white rr: gametes R and r of Rr along the top, gamete r of rr on the left. The boxes: Rr pink and rr white. Below: 1/2 pink",
  4.6,
  [
    text([6.1, 4.15], "Rr (pink)"),
    side([2.2, 2.0], "rr", "w"),
    ...punnett({
      top: ["R", "r"],
      left: ["r"],
      cells: [[["Rr pink", "accent"], ["rr white", "muted"]]],
      x: [5.0, 7.2],
      y: [2.0],
      headX: 2.8,
      headY: 3.2,
      cw: 2.1,
      ch: 1.0,
      cellStep: 1,
    }),
    text([6.1, 0.75], "1/2 pink", { tone: "accent", step: 2 }),
  ],
);

// ---- C06 Multiple alleles and pleiotropy -------------------------------------------------------------------

export const allelesAndPleiotropy = fig(
  "Left, multiple alleles: a population circle holding the alleles IA, IB and i; an arrow to one person, who carries just two, IA and i. Right, pleiotropy: one gene, HbS, with arrows to three effects: haemoglobin, red cells and health",
  6.8,
  [
    text([2.4, 6.3], "Multiple alleles", { tone: "accent", step: 1 }),
    ring([2.4, 4.4], 1.4, { tone: "muted", step: 1 }),
    text([1.8, 5.0], "Iᴬ", { tone: "accent", step: 1 }),
    text([3.0, 5.0], "Iᴮ", { tone: "accent", step: 1 }),
    text([2.4, 4.4], "i", { tone: "accent", step: 1 }),
    text([1.7, 3.7], "Iᴬ", { tone: "accent", step: 1 }),
    text([3.1, 3.7], "i", { tone: "accent", step: 1 }),
    text([2.4, 2.55], "population", { step: 1 }),
    arrow([2.4, 2.1], [2.4, 1.45], { step: 2 }),
    box([2.4, 1.0], 3.6, "a person: Iᴬ i", { tone: "good", step: 2 }),
    text([7.4, 6.3], "Pleiotropy", { tone: "accent", step: 3 }),
    box([5.3, 3.4], 1.9, "Hbˢ gene", { tone: "bad", step: 3 }),
    ...[4.8, 3.4, 2.0].map((y) => arrow([6.3, 3.4], [7.15, y], { step: 3 })),
    box([8.5, 4.8], 2.6, "Haemoglobin", { step: 3 }),
    box([8.5, 3.4], 2.6, "Red cells", { step: 3 }),
    box([8.5, 2.0], 2.6, "Health", { step: 3 }),
  ],
);

const GT = ["IᴬIᴬ", "Iᴬi", "IᴮIᴮ", "Iᴮi", "IᴬIᴮ", "ii"];
const GX = [0.9, 2.55, 4.2, 5.85, 7.5, 9.15];
const GROUP: [string, number][] = [["A", 1.7], ["B", 5.0], ["AB", 7.5], ["O", 9.15]];
const toGroup = [0, 0, 1, 1, 2, 3];

export const aboGroups = fig(
  "The ABO system. Top: IA = IB > i. Six genotype boxes, IA IA, IA i, IB IB, IB i, IA IB and ii, with arrows to four blood groups: the first two to A, the next two to B, IA IB to AB and ii to O. Under O: only ii",
  6.4,
  [
    text([5.0, 5.95], "Iᴬ = Iᴮ > i", { tone: "accent", step: 1 }),
    ...GT.map((g, i) => box([GX[i], 4.6], 1.45, g, { step: 2 })),
    ...GT.map((_, i) => arrow([GX[i], 4.2], [GROUP[toGroup[i]][1], 2.35], { step: 3 })),
    ...GROUP.map(([g, x]) => box([x, 1.95], 1.3, g, { tone: g === "O" ? "bad" : "good", step: 3 })),
    text([4.5, 0.95], "blood groups", { step: 3 }),
    text([9.15, 0.95], "only ii", { tone: "bad", step: 4 }),
  ],
);

export const sickleCell = fig(
  "A Punnett square for carrier × carrier, HbA HbS × HbA HbS: gametes HbA and HbS along the top and down the left. The boxes: HbA HbA normal, HbA HbS carrier twice, HbS HbS dies. Below: 1 normal : 2 carriers (1 dies)",
  6.0,
  [
    text([5.85, 5.55], "Carrier × carrier"),
    ...punnett({
      top: ["Hbᴬ", "Hbˢ"],
      left: ["Hbᴬ", "Hbˢ"],
      cells: [
        [["HbᴬHbᴬ normal", "good"], ["HbᴬHbˢ carrier", "accent"]],
        [["HbᴬHbˢ carrier", "accent"], ["HbˢHbˢ dies", "bad"]],
      ],
      x: [4.2, 7.5],
      y: [3.4, 2.4],
      headX: 1.8,
      headY: 4.5,
      cw: 3.2,
      ch: 0.85,
      hw: 1.2,
      cellStep: 2,
    }),
    text([5.85, 1.0], "1 normal : 2 carriers (1 dies)", { tone: "accent", step: 2 }),
  ],
);

export const abByO = fig(
  "A Punnett square for AB × O: gametes IA and IB of IA IB along the top, gamete i of ii on the left. The boxes: IA i, group A, and IB i, group B. Below: no ii, so never O",
  4.6,
  [
    text([6.2, 4.15], "IᴬIᴮ (group AB)"),
    side([2.0, 2.0], "ii", "w"),
    ...punnett({
      top: ["Iᴬ", "Iᴮ"],
      left: ["i"],
      cells: [[["Iᴬi: group A", "good"], ["Iᴮi: group B", "good"]]],
      x: [4.75, 7.65],
      y: [2.0],
      headX: 2.6,
      headY: 3.2,
      cw: 2.8,
      ch: 1.0,
      cellStep: 1,
    }),
    text([6.2, 0.75], "No ii, so never O", { tone: "bad", step: 2 }),
  ],
);

// ---- C07 Chromosomes ---------------------------------------------------------------------------------------

const chromosome = (y: number, c: number, name: string, step: number): FigureElement[] => [
  side([4.4, y], name, "w", { tone: "accent", step }),
  ...(c > 5.05 ? [bar([(5.0 + c - 0.17) / 2, y], c - 0.17 - 5.0, 0.5, { step })] : []),
  bar([(c + 0.17 + 9.5) / 2, y], 9.5 - c - 0.17, 0.5, { step }),
  ring([c, y], 0.2, { tone: "bad", step }),
];

export const chromosomeTypes = fig(
  "Four chromosomes drawn side on, each with its centromere marked: Metacentric (V) with the centromere in the middle, Submetacentric (L) slightly off centre, Acrocentric (J) near one end, Telocentric (I) at the very end",
  5.6,
  [
    ...chromosome(4.8, 7.25, "Metacentric (V)", 1),
    ...chromosome(3.5, 6.3, "Submetacentric (L)", 2),
    ...chromosome(2.2, 5.55, "Acrocentric (J)", 3),
    ...chromosome(0.9, 5.0, "Telocentric (I)", 4),
  ],
);

// ---- C08 Linkage and crossing over -------------------------------------------------------------------------

export const linkage = fig(
  "A chromosome carrying genes A, B and C, labelled linked: inherited together, and one linkage group, humans have 23. Below it, its homologue carrying a, b and c; two crossed lines between them mark crossing over between B and C",
  5.6,
  [
    text([5.0, 5.05], "One linkage group; humans have 23", { step: 3 }),
    text([5.0, 4.25], "Linked: inherited together", { tone: "accent", step: 2 }),
    bar([5.0, 3.2], 8.4, 0.6, { tone: "muted", step: 1 }),
    box([2.5, 3.2], 0.6, "A", { h: 0.6, step: 1 }),
    box([5.0, 3.2], 0.6, "B", { h: 0.6, step: 1 }),
    box([7.5, 3.2], 0.6, "C", { h: 0.6, step: 1 }),
    bar([5.0, 1.0], 8.4, 0.6, { tone: "muted", step: 4 }),
    box([2.5, 1.0], 0.6, "a", { h: 0.6, tone: "good", step: 4 }),
    box([5.0, 1.0], 0.6, "b", { h: 0.6, tone: "good", step: 4 }),
    box([7.5, 1.0], 0.6, "c", { h: 0.6, tone: "good", step: 4 }),
    line([5.9, 2.8], [6.6, 1.4], { tone: "bad", step: 4 }),
    line([5.9, 1.4], [6.6, 2.8], { tone: "bad", step: 4 }),
    side([6.75, 2.1], "crossing over", "e", { tone: "bad", step: 4 }),
  ],
);

const chromatid = (x: number, y: number, a: [string, Tone], b: [string, Tone], step?: number): FigureElement[] => [
  box([x, y], 1.9, a[0], { h: 0.42, tone: a[1], step }),
  box([x + 2.0, y], 1.9, b[0], { h: 0.42, tone: b[1], step }),
];
const A: [string, Tone] = ["A", "accent"];
const B: [string, Tone] = ["B", "accent"];
const a: [string, Tone] = ["a", "good"];
const b: [string, Tone] = ["b", "good"];

export const crossingOver = fig(
  "Crossing over. Left, Pachytene: a pair of homologous chromosomes as four chromatids, two carrying A and B, two carrying a and b. Crossed lines between the two middle, non-sister chromatids mark the exchange. Right, After: the middle chromatids now carry A with b and a with B, the recombinants",
  5.6,
  [
    text([2.4, 5.1], "Pachytene", { tone: "accent", step: 1 }),
    ...chromatid(1.4, 4.4, A, B, 1),
    ...chromatid(1.4, 3.85, A, B, 1),
    ...chromatid(1.4, 2.75, a, b, 1),
    ...chromatid(1.4, 2.2, a, b, 1),
    line([2.1, 3.65], [2.8, 2.95], { tone: "bad", step: 2 }),
    line([2.1, 2.95], [2.8, 3.65], { tone: "bad", step: 2 }),
    arrow([4.55, 3.3], [5.05, 3.3], { step: 3 }),
    text([7.1, 5.1], "After", { tone: "accent", step: 3 }),
    ...chromatid(6.1, 4.4, A, B, 3),
    ...chromatid(6.1, 3.85, A, b, 3),
    ...chromatid(6.1, 2.75, a, B, 3),
    ...chromatid(6.1, 2.2, a, b, 3),
    text([5.0, 1.35], "Non-sister chromatids exchange segments", { step: 2 }),
    text([5.0, 0.6], "New combinations Ab and aB: recombinants", { tone: "bad", step: 3 }),
  ],
);

export const linkageDistance = fig(
  "Genes y, w and m on one Drosophila chromosome: y and w close together, m far from w. A short bracket from y to w reads 1.3% recombinants; a long bracket from w to m reads 37.2% recombinants. Below: Drosophila males, no crossing over",
  5.0,
  [
    text([5.0, 4.5], "Genes on one chromosome (Drosophila)", { step: 1 }),
    bar([5.0, 3.6], 8.4, 0.6, { tone: "muted", step: 1 }),
    box([1.6, 3.6], 0.6, "y", { h: 0.6, step: 1 }),
    box([2.6, 3.6], 0.6, "w", { h: 0.6, step: 1 }),
    box([8.0, 3.6], 0.6, "m", { h: 0.6, step: 1 }),
    line([1.6, 2.85], [2.6, 2.85], { tone: "good", step: 2 }),
    side([2.6, 2.85], "1.3% recombinants: close", "e", { tone: "good", step: 2 }),
    line([2.6, 1.95], [8.0, 1.95], { tone: "bad", step: 2 }),
    text([5.3, 1.55], "37.2% recombinants: far", { tone: "bad", step: 2 }),
    text([5.0, 0.55], "Drosophila males: no crossing over", { tone: "accent", step: 3 }),
  ],
);

export const geneOrder = fig(
  "A chromosome carrying genes A, B and C in that order. Short brackets, labelled A–B and B–C, join A to B and B to C; a long bracket joins A to C, the farthest apart, labelled most crossing over",
  4.2,
  [
    bar([5.0, 3.4], 8.4, 0.6, { tone: "muted" }),
    box([1.8, 3.4], 0.6, "A", { h: 0.6 }),
    box([4.4, 3.4], 0.6, "B", { h: 0.6 }),
    box([8.2, 3.4], 0.6, "C", { h: 0.6 }),
    line([1.8, 2.65], [4.25, 2.65], { tone: "muted", step: 1 }),
    line([4.55, 2.65], [8.2, 2.65], { tone: "muted", step: 1 }),
    text([3.05, 2.2], "A–B", { step: 1 }),
    text([6.4, 2.2], "B–C", { step: 1 }),
    line([1.8, 1.75], [8.2, 1.75], { tone: "bad", step: 2 }),
    text([5.0, 1.3], "A–C: farthest apart, most crossing over", { tone: "bad", step: 2 }),
  ],
);

// ---- C09 Sex determination ---------------------------------------------------------------------------------

export const humanSex = fig(
  "Sex determination in humans. Male XY crossed with female XX. A Punnett square: sperms X and Y along the top, eggs X and X down the left; the boxes XX female, XY male, XX female, XY male. Below: half the sperms X, half Y, so 1 female : 1 male",
  6.6,
  [
    box([2.6, 5.9], 2.4, "Male XY", { tone: "accent" }),
    text([5.0, 5.9], "×"),
    box([7.4, 5.9], 2.6, "Female XX", { tone: "good" }),
    ...punnett({
      top: ["X", "Y"],
      left: ["X", "X"],
      cells: [
        [["XX female", "good"], ["XY male", "accent"]],
        [["XX female", "good"], ["XY male", "accent"]],
      ],
      x: [5.0, 7.3],
      y: [3.1, 2.1],
      headX: 3.3,
      headY: 4.2,
      cw: 2.2,
      ch: 0.85,
      hw: 0.9,
      headStep: 2,
      cellStep: 2,
    }),
    text([6.15, 4.95], "sperms", { step: 2 }),
    side([2.75, 2.6], "eggs", "w", { step: 2 }),
    text([5.0, 0.9], "Sperms half X, half Y: 1 female : 1 male", { tone: "accent", step: 3 }),
  ],
);

const SX = [1.65, 4.25, 6.15, 8.45];
const SW = [3.0, 1.8, 1.8, 2.6];
const sysRow = (y: number, cells: string[], steps: number[], tones: Tone[] = ["accent", "good", "muted", "muted"]): FigureElement[] =>
  cells.map((c, i) => box([SX[i], y], SW[i], c, { tone: tones[i], step: steps[i] }));

export const sexSystems = fig(
  "A table of sex-determining systems, with columns System, Female, Male and Example. XX–XO: female XX, male XO, grasshopper. ZW–ZZ: female ZW, male ZZ, birds. Haplo-diploid: female 2n = 32, male n = 16, honey bee",
  4.6,
  [
    ...["System", "Female", "Male", "Example"].map((h, i) => text([SX[i], 4.1], h)),
    ...sysRow(3.2, ["XX–XO", "XX", "XO", "grasshopper"], [1, 1, 1, 1]),
    ...sysRow(2.1, ["ZW–ZZ", "ZW", "ZZ", "birds"], [2, 2, 2, 2]),
    ...sysRow(1.0, ["Haplo-diploid", "2n = 32", "n = 16", "honey bee"], [3, 5, 4, 3]),
  ],
);

export const birdSex = fig(
  "Sex determination in birds. A Punnett square: the male's sperm Z at the top, the female's eggs Z and W down the left; the boxes ZZ male and ZW female. Below: the egg decides, Z or W",
  4.8,
  [
    text([6.0, 4.35], "sperm (male ZZ)"),
    side([3.15, 2.05], "eggs (ZW)", "w"),
    ...punnett({
      top: ["Z"],
      left: ["Z", "W"],
      cells: [[["ZZ male", "accent"]], [["ZW female", "good"]]],
      x: [6.0],
      y: [2.55, 1.55],
      headX: 3.8,
      headY: 3.55,
      cw: 2.6,
      ch: 0.85,
      hw: 0.9,
      cellStep: 1,
    }),
    text([6.0, 0.45], "The egg decides: Z or W", { tone: "accent", step: 2 }),
  ],
);

// ---- C10 Sex-linked inheritance ----------------------------------------------------------------------------

const TX = [3.9, 6.1, 8.3];

export const haemophiliaTable = fig(
  "A table for haemophilia, an X-linked recessive disorder, with columns Normal, Affected and Carrier. Male: XH Y normal, Xh Y affected, no carrier. Female: XH XH normal, Xh Xh affected, XH Xh carrier. Below: no male carrier, he has one X only",
  5.8,
  [
    text([5.0, 5.35], "Haemophilia: Xʰ = affected allele", { tone: "accent", step: 1 }),
    ...["Normal", "Affected", "Carrier"].map((h, i) => text([TX[i], 4.5], h)),
    side([2.6, 3.5], "Male", "w", { step: 2 }),
    box([TX[0], 3.5], 2.0, "XᴴY", { h: 0.85, tone: "good", step: 2 }),
    box([TX[1], 3.5], 2.0, "XʰY", { h: 0.85, tone: "bad", step: 2 }),
    side([2.6, 2.35], "Female", "w", { step: 3 }),
    box([TX[0], 2.35], 2.0, "XᴴXᴴ", { h: 0.85, tone: "good", step: 3 }),
    box([TX[1], 2.35], 2.0, "XʰXʰ", { h: 0.85, tone: "bad", step: 3 }),
    box([TX[2], 2.35], 2.0, "XᴴXʰ", { h: 0.85, tone: "accent", step: 3 }),
    box([TX[2], 3.5], 2.0, "—", { h: 0.85, tone: "muted", step: 4 }),
    text([5.0, 1.0], "No male carrier: he has one X only", { tone: "accent", step: 4 }),
  ],
);

export const crissCross = fig(
  "A pedigree of colour blindness over three generations. I: an affected father, Xc Y, square, and a normal mother, XX, circle. II: their daughter, a carrier, Xc X, married to a normal man, XY. III: two sons, one affected, Xc Y, one normal, XY. Below: father, carrier daughter, grandson",
  6.8,
  [
    side([0.9, 6.0], "I", "e", { step: 1 }),
    bar([3.5, 6.0], 0.9, 0.9, { tone: "bad", step: 1 }),
    side([3.0, 6.0], "XᶜY", "w", { tone: "bad", step: 1 }),
    ring([6.5, 6.0], 0.45, { tone: "muted", step: 1 }),
    side([7.0, 6.0], "XX", "e", { step: 1 }),
    line([3.95, 6.0], [6.05, 6.0], { tone: "muted", step: 1 }),
    line([5.0, 6.0], [5.0, 4.9], { tone: "muted", step: 1 }),
    side([0.9, 4.45], "II", "e", { step: 1 }),
    ring([5.0, 4.45], 0.45, { tone: "accent", step: 1 }),
    side([4.5, 4.45], "XᶜX carrier", "w", { tone: "accent", step: 1 }),
    bar([8.0, 4.45], 0.9, 0.9, { tone: "muted", step: 2 }),
    side([8.5, 4.45], "XY", "e", { step: 2 }),
    line([5.45, 4.45], [7.55, 4.45], { tone: "muted", step: 2 }),
    line([6.5, 4.45], [6.5, 3.5], { tone: "muted", step: 2 }),
    line([4.5, 3.5], [8.5, 3.5], { tone: "muted", step: 2 }),
    line([4.5, 3.5], [4.5, 2.95], { tone: "muted", step: 2 }),
    line([8.5, 3.5], [8.5, 2.95], { tone: "muted", step: 2 }),
    side([0.9, 2.5], "III", "e", { step: 2 }),
    bar([4.5, 2.5], 0.9, 0.9, { tone: "bad", step: 2 }),
    side([4.0, 2.5], "XᶜY", "w", { tone: "bad", step: 2 }),
    bar([8.5, 2.5], 0.9, 0.9, { tone: "muted", step: 2 }),
    side([9.05, 2.5], "XY", "e", { step: 2 }),
    text([5.0, 1.1], "Father → carrier daughter → grandson", { tone: "accent", step: 3 }),
  ],
);

export const colourBlindFather = fig(
  "A Punnett square for a colour-blind father, Xc Y, and a normal mother, XX: the father's gametes Xc and Y along the top, the mother's X on the left. The boxes: Xc X carrier daughter and XY normal son. Above: the daughter gets her father's Xc",
  4.6,
  [
    text([6.1, 4.15], "Father XᶜY"),
    side([2.2, 2.0], "Mother XX", "w"),
    ...punnett({
      top: ["Xᶜ", "Y"],
      left: ["X"],
      cells: [[["XᶜX carrier", "accent"], ["XY son", "good"]]],
      x: [4.85, 7.55],
      y: [2.0],
      headX: 2.8,
      headY: 3.2,
      cw: 2.6,
      ch: 1.0,
      cellStep: 2,
    }),
    text([6.1, 0.75], "The daughter gets her father's Xᶜ", { tone: "accent", step: 1 }),
  ],
);

// ---- C11 Genetic disorders ---------------------------------------------------------------------------------

export const nonDisjunction = fig(
  "Non-disjunction in meiosis. A cell with one homologous pair. Both chromosomes of the pair go to one gamete, n + 1, and none to the other, n − 1. Below: gene disorder, one faulty allele, PKU",
  6.8,
  [
    text([5.0, 6.35], "Non-disjunction in meiosis", { tone: "accent", step: 2 }),
    { kind: "ellipse", centre: [5.0, 4.9], rx: 1.5, ry: 0.95, tone: "muted", step: 1 },
    bar([4.7, 4.9], 0.3, 1.2, { step: 1 }),
    bar([5.3, 4.9], 0.3, 1.2, { step: 1 }),
    arrow([4.0, 4.05], [3.0, 3.2], { step: 2 }),
    arrow([6.0, 4.05], [7.0, 3.2], { step: 2 }),
    ring([2.5, 2.5], 0.75, { tone: "muted", step: 2 }),
    bar([2.3, 2.5], 0.25, 0.85, { tone: "bad", step: 2 }),
    bar([2.7, 2.5], 0.25, 0.85, { tone: "bad", step: 2 }),
    ring([7.5, 2.5], 0.75, { tone: "muted", step: 2 }),
    side([3.35, 2.5], "n + 1", "e", { tone: "bad", step: 2 }),
    side([6.65, 2.5], "n − 1", "w", { tone: "bad", step: 2 }),
    text([5.0, 0.7], "Gene disorder: one faulty allele (PKU)", { tone: "accent", step: 3 }),
  ],
);

export const pku = fig(
  "Phenylketonuria. Phenylalanine with an arrow to tyrosine, labelled phenylalanine hydroxylase; the arrow is crossed out, absent in PKU. Below: also autosomal recessive, sickle-cell anaemia, thalassemia and cystic fibrosis",
  5.2,
  [
    box([2.2, 3.6], 3.2, "Phenylalanine", { tone: "accent", step: 1 }),
    box([8.0, 3.6], 2.2, "Tyrosine", { tone: "good", step: 1 }),
    arrow([3.85, 3.6], [6.85, 3.6], { step: 1 }),
    text([5.35, 4.65], "phenylalanine", { step: 1 }),
    text([5.35, 4.15], "hydroxylase", { step: 1 }),
    line([5.05, 3.3], [5.65, 3.9], { tone: "bad", step: 1 }),
    line([5.05, 3.9], [5.65, 3.3], { tone: "bad", step: 1 }),
    text([5.35, 2.85], "absent in PKU", { tone: "bad", step: 1 }),
    text([5.0, 1.6], "Also: sickle-cell anaemia,", { step: 2 }),
    text([5.0, 1.0], "thalassemia, cystic fibrosis", { step: 2 }),
  ],
);

// ---- Textbook pictures (Balbharati Std XII Biology, chapter 3) ---------------------------------------------

const src = (name: string) => `/figures/inheritance-and-variation/${name}.webp`;

export const peaTraits = bookFigure({
  src: src("pea-traits"),
  ratio: 2.338,
  book: BALBHARATI_XII_BIO,
  fig: "Pea Plant Traits, p. 49",
  alt: "The textbook's table of the seven pairs of contrasting traits in the pea, dominant above recessive: seed shape round or wrinkled, seed colour yellow or green, pod shape inflated or constricted, pod colour green or yellow, flower colour purple or white, flower location axial or terminal, plant height tall or short (dwarf)",
  marks: [mark([9.59, 3.43], 0.41, 0.22, 2), mark([9.31, 1.44], 0.72, 0.48, 2)],
});

const chromosomeAlt =
  "The textbook's structure of a chromosome. A: an X-shaped chromosome of two chromatids, labelled chromonemata, centromere and matrix. B: one chromatid in detail, labelled telomere, chromomeres, secondary constriction (ii), primary constriction (centromere), chromonemata, nucleolus, satellite and secondary constriction (i) or nucleolar organizer";

export const chromosomeBook = bookFigure({
  src: src("chromosome-structure"),
  ratio: 1.394,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 3.6",
  alt: chromosomeAlt,
  marks: [mark([1.69, 5.96], 2.84, 0.43, 1), mark([1.21, 3.94], 2.16, 0.43, 2)],
});

export const chromosomeParts = bookFigure({
  src: src("chromosome-structure"),
  ratio: 1.394,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 3.6",
  alt: chromosomeAlt,
  marks: [mark([8.31, 3.42], 2.35, 1.47, 1), mark([8.47, 6.71], 1.74, 0.43, 2), mark([8.16, 0.85], 3.52, 1.47, 3), mark([4.74, 1.09], 1.45, 0.43, 3)],
});

export const xyChromosomes = bookFigure({
  src: src("x-y-chromosomes"),
  ratio: 0.943,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 3.7",
  alt: "The textbook's human X and Y chromosomes: the long X and the short Y, each with a centromere; their lower ends are the homologous region, and their upper parts the non-homologous regions",
  marks: [mark([6.45, 10.07], 6.9, 0.65, 2)],
});

export const downKaryotype = bookFigure({
  src: src("down-karyotype"),
  ratio: 1.045,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 3.18",
  alt: "The textbook's karyotype of Down's syndrome: chromosome pairs 1 to 22 in order, with three copies of chromosome 21 ringed and labelled trisomy, and the sex chromosomes XX or XY in a box",
  marks: [mark([3.39, 2.61], 1.6, 0.48, 2), mark([5.6, 0.38], 0.6, 0.48, 2)],
});

// ---- C12 Mutation and chromosomal aberrations --------------------------------------------------------------

/** Genes along a chromosome, one small box each, from `x`; `tones` colours single genes by place. */
const genes = (x: number, y: number, letters: string, o: { step?: number; tones?: Record<number, Tone> } = {}): FigureElement[] =>
  [...letters].map((g, i) => D.box([x + i * 0.72, y], 0.66, 0.66, g, { step: o.step, tone: o.tones?.[i] }));
/** `n` copies of a chromosome of height `h`, side by side, centred on `x`. */
const copies = (x: number, y: number, n: number, h: number, tone: Tone, step: number): FigureElement[] =>
  Array.from({ length: n }, (_, i) => D.box([x + (i - (n - 1) / 2) * 0.32, y], 0.2, h, undefined, { step, tone }));

export const mutationLevels = D.fig("A mutation is a change in DNA. A gene mutation changes one or a few base pairs; a chromosomal aberration changes a chromosome's structure or number. Mutagens such as UV rays, X-rays and chemicals cause mutations. A change in a germ cell can pass to the child", 6.4,
  D.tag([5, 5.8], "mutation: DNA changes", { step: 1 }),
  D.arrow([3.9, 5.35], [2.6, 4.75], { step: 2 }), D.tag([2.3, 4.3], "gene mutation", { step: 2, tone: "accent" }), D.text([2.3, 3.6], "a few base pairs", { step: 2, tone: "muted" }),
  D.arrow([6.1, 5.35], [7.2, 4.75], { step: 3 }), D.tag([7.2, 4.3], "chromosomal aberration", { step: 3, tone: "good" }), D.text([7.2, 3.6], "structure or number", { step: 3, tone: "muted" }),
  D.text([5, 2.4], "mutagens: UV rays, X-rays, chemicals", { step: 4, tone: "bad" }),
  D.flow(1.2, ["germ cell changed", "child has it too"], { step: 5 }));

export const geneMutations = D.fig("Normal codon GAG gives glutamic acid; with one base replaced, GUG gives valine: sickle-cell anaemia. Below, AUG GCU ACU GAA loses its first C and is read AUG GUA CUG AA: every codon after the loss is different", 7.6,
  D.text([5, 7.1], "one base replaced", { step: 1, tone: "muted" }),
  D.box([2.2, 6.2], 1.6, 0.8, "GAG", { step: 1 }), D.text([5.6, 6.2], "glutamic acid: normal", { step: 1 }),
  D.box([2.2, 5.1], 1.6, 0.8, "GUG", { step: 2, tone: "bad" }), D.text([5.6, 5.1], "valine: sickle cells", { step: 2, tone: "bad" }),
  D.text([5, 3.8], "one base lost", { step: 3, tone: "muted" }),
  ["AUG", "GCU", "ACU", "GAA"].map((w, i) => D.box([2 + i * 2, 2.9], 1.6, 0.8, w, { step: 3, tone: i ? undefined : "good" })),
  ["AUG", "GUA", "CUG", "AA"].map((w, i) => D.box([2 + i * 2, 1.7], 1.6, 0.8, w, { step: 4, tone: i ? "bad" : "good" })),
  D.text([5, 0.7], "every later codon changes", { step: 4, tone: "bad" }));

export const structureChanges = D.fig("A chromosome with genes A B C D E F. Deletion: C is lost. Duplication: B C appears twice. Inversion: B C D is turned round. Translocation: a piece X Y from another pair joins it", 7,
  D.text([1.6, 6.4], "normal", { tone: "muted" }), genes(3.6, 6.4, "ABCDEF"),
  D.text([1.6, 5.2], "deletion", { step: 1 }), genes(3.6, 5.2, "ABDEF", { step: 1 }), D.text([8.3, 5.2], "C lost", { step: 1, tone: "bad" }),
  D.text([1.6, 4], "duplication", { step: 2 }), genes(3.6, 4, "ABCBCDEF", { step: 2, tones: { 3: "good", 4: "good" } }),
  D.text([1.6, 2.8], "inversion", { step: 3 }), genes(3.6, 2.8, "ADCBEF", { step: 3, tones: { 1: "good", 2: "good", 3: "good" } }),
  D.text([1.6, 1.6], "translocation", { step: 4 }), genes(3.6, 1.6, "ABCDXY", { step: 4, tones: { 4: "bad", 5: "bad" } }), D.text([5.5, 0.7], "X Y came from another pair", { step: 4, tone: "bad" }));

export const numberChanges = D.fig("A cell with two pairs of chromosomes, 2n. Trisomy has one chromosome extra, 2n + 1; monosomy has one missing, 2n − 1. Triploid cells have three whole sets, 3n; tetraploid cells four, 4n", 6.6,
  D.text([1.4, 6.1], "2n", { step: 1 }), copies(1, 4.9, 2, 1.5, "accent", 1), copies(1.9, 4.9, 2, 0.9, "good", 1), D.text([1.4, 3.7], "normal", { step: 1, tone: "muted" }),
  D.text([5, 6.1], "2n + 1", { step: 2 }), copies(4.4, 4.9, 3, 1.5, "bad", 2), copies(5.6, 4.9, 2, 0.9, "good", 2), D.text([5, 3.7], "trisomy", { step: 2, tone: "muted" }),
  D.text([8.4, 6.1], "2n − 1", { step: 2 }), copies(8, 4.9, 1, 1.5, "bad", 2), copies(8.8, 4.9, 2, 0.9, "good", 2), D.text([8.4, 3.7], "monosomy", { step: 2, tone: "muted" }),
  D.text([3, 2.8], "3n", { step: 3 }), copies(2.4, 1.7, 3, 1.5, "accent", 3), copies(3.6, 1.7, 3, 0.9, "good", 3), D.text([3, 0.5], "triploid", { step: 3, tone: "muted" }),
  D.text([7, 2.8], "4n", { step: 3 }), copies(6.2, 1.7, 4, 1.5, "accent", 3), copies(7.7, 1.7, 4, 0.9, "good", 3), D.text([7, 0.5], "tetraploid", { step: 3, tone: "muted" }));

export const syndromes = D.fig("Down's syndrome: 47 chromosomes, an extra 21. Klinefelter's: 47, sex chromosomes XXY. Turner's: 45, a single X", 4.4,
  D.table(["", "total", "what differs"], [["Down's", "47", "extra 21"], ["Klinefelter's", "47", "XXY"], ["Turner's", "45", "one X only"]], { top: 3.9, widths: [3.2, 1.8, 3.6], steps: true, tones: [undefined, "accent", "bad"] }));

export const inversionWorked = D.fig("Genes A B C D E F G; after the mutation A B E D C F G, with C D E turned round", 4.4,
  D.text([1.5, 3.7], "before", { tone: "muted" }), genes(3.4, 3.7, "ABCDEFG", { tones: { 2: "good", 3: "good", 4: "good" } }),
  D.text([1.5, 2.4], "after", { tone: "muted" }), genes(3.4, 2.4, "ABEDCFG", { tones: { 2: "bad", 3: "bad", 4: "bad" } }),
  D.text([5.5, 1.1], "same genes, C D E turned round", { step: 3, tone: "bad" }));
