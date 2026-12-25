import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Biomolecules (Balbharati Std XI Biology, chapter 6): flowcharts, comparison tables, simple
 * schematics and graphs, with the book's terms. Structural formulas and the book's pictures are cropped off the
 * textbook in the concept files. Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, tone?: Tone, step?: number, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...(tone && { tone }), ...st(step) });
const frame = (at: Pt, w: number, h: number, tone: Tone = "muted", step?: number): FigureElement => ({ kind: "box", at, w, h, tone, ...st(step) });
const arrow = (from: Pt, to: Pt, tone?: Tone, step?: number): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...st(step) });
const line = (from: Pt, to: Pt, tone: Tone = "muted", step?: number, dashed?: boolean): FigureElement => ({ kind: "segment", from, to, tone, ...st(step), ...(dashed && { dashed }) });
const text = (at: Pt, label: string, labelAt: At = "n", tone: Tone = "muted", step?: number): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });
const ring = (centre: Pt, r: number, tone: Tone = "muted", step?: number): FigureElement => ({ kind: "circle", centre, r, tone, ...st(step) });
const r2 = (v: number) => Math.round(v * 100) / 100;
/** A regular polygon (n corners, radius r) as a filled area: a sugar ring. */
const poly = (c: Pt, r: number, n: number, tone: Tone = "accent", step?: number, turn = 90): FigureElement => ({
  kind: "area",
  points: Array.from({ length: n }, (_, i) => {
    const a = ((turn + (360 * i) / n) * Math.PI) / 180;
    return [r2(c[0] + r * Math.cos(a)), r2(c[1] + r * Math.sin(a))] as Pt;
  }),
  tone,
  ...st(step),
});
const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const curve = (points: Pt[], tone: Tone = "accent", step?: number, dashed?: boolean): FigureElement => ({ kind: "curve", points, tone, ...st(step), ...(dashed && { dashed }) });

// ---- C01 Biomolecules and metabolism -----------------------------------------------------------------------

const MONO_X = [0.9, 1.7, 2.5, 3.3];
const CHAIN_X = [5.9, 6.6, 7.3, 8.0, 8.7, 9.4];

/** Idea slide: separate monomers join into a macromolecule chain; metabolism builds up and breaks down. */
export const monomersToPolymer: Figure = {
  alt: "Title: biomolecules of living protoplasm. Four separate small circles, the monomers; an arrow labelled join pointing to a chain of six linked circles, a macromolecule; a return arrow labelled break down; below, metabolism: building up and breaking down",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.2] },
  elements: [
    text([5, 3.55], "Biomolecules of living protoplasm", "n", "accent"),
    ...MONO_X.map((x) => ring([x, 2.6], 0.3, "accent")),
    text([2.1, 2.05], "monomers", "s", "muted"),
    ...CHAIN_X.map((x) => ring([x, 2.6], 0.3, "accent", 2)),
    ...CHAIN_X.slice(1).map((x) => line([r2(x - 0.4), 2.6], [r2(x - 0.3), 2.6], "accent", 2)),
    text([7.65, 2.05], "macromolecule", "s", "muted", 2),
    arrow([3.85, 2.8], [5.4, 2.8], "good", 2),
    text([4.62, 2.85], "join", "n", "good", 2),
    arrow([5.4, 2.4], [3.85, 2.4], "bad", 3),
    text([4.62, 2.35], "break down", "s", "bad", 3),
    text([5, 0.55], "Metabolism: building up and breaking down", "n", "accent", 3),
  ],
};

/** Building blocks: each monomer and the macromolecule it builds, one row per point. */
export const buildingBlocks: Figure = {
  alt: "A table in three rows. Monosaccharides arrow to polysaccharides (carbohydrates); amino acids arrow to polypeptides (proteins); nucleotides arrow to polynucleotides (nucleic acids)",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    text([2.1, 4.1], "monomer", "n"),
    text([7.6, 4.1], "macromolecule", "n"),
    box([2.1, 3.7], 3.8, "Monosaccharides", "muted", 1),
    arrow([4.1, 3.7], [5.2, 3.7], "accent", 1),
    box([7.6, 3.7], 4.4, "Polysaccharides", "accent", 1),
    text([7.6, 3.35], "carbohydrates", "s", "muted", 1),
    box([2.1, 2.4], 3.8, "Amino acids", "muted", 2),
    arrow([4.1, 2.4], [5.2, 2.4], "accent", 2),
    box([7.6, 2.4], 4.4, "Polypeptides", "accent", 2),
    text([7.6, 2.05], "proteins", "s", "muted", 2),
    box([2.1, 1.1], 3.8, "Nucleotides", "muted", 3),
    arrow([4.1, 1.1], [5.2, 1.1], "accent", 3),
    box([7.6, 1.1], 4.4, "Polynucleotides", "accent", 3),
    text([7.6, 0.75], "nucleic acids", "s", "muted", 3),
  ],
};

/** Metabolism slide: after the book's Fig. 6.22, catabolism down to the pool and CO2, anabolism back up. */
export const metabolismFlow: Figure = {
  alt: "Carbohydrates, lipids, proteins at the top. Catabolism arrow down to the metabolic pool of glucose, glycerol, fatty acids and amino acids, and on down to CO2, H2O and energy (ATP); an anabolism arrow from the pool back up. Secondary metabolites in a separate box",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.8] },
  elements: [
    box([5, 5.3], 7.0, "Carbohydrates, lipids, proteins", "accent"),
    arrow([3.0, 5.0], [3.0, 3.75], "bad", 1),
    text([2.85, 4.4], "catabolism", "w", "bad", 1),
    arrow([7.0, 3.75], [7.0, 5.0], "good", 1),
    text([7.15, 4.4], "anabolism", "e", "good", 1),
    text([5, 3.15], "glucose, glycerol,", "n", "accent", 1),
    text([5, 2.7], "fatty acids, amino acids", "n", "accent", 1),
    frame([5, 3.1], 9.0, 1.3, "good", 2),
    text([5, 3.9], "Metabolic pool", "n", "good", 2),
    arrow([3.0, 2.45], [3.0, 1.55], "bad", 1),
    box([2.4, 1.2], 4.2, "CO₂ + H₂O + energy", "bad", 1),
    box([7.3, 1.2], 4.8, "Secondary metabolites", "muted", 3),
    text([7.3, 0.85], "e.g. medicines", "s", "muted", 3),
  ],
};

/** Worked example: the Krebs cycle breaks molecules down for ATP and also feeds the metabolic pool. */
export const krebsWorked: Figure = {
  alt: "The Krebs cycle at the top; one arrow down to energy (ATP), another down to the metabolic pool",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.5] },
  elements: [
    box([5, 2.9], 3.0, "Krebs cycle", "accent"),
    arrow([4.2, 2.55], [2.7, 1.15], "bad", 1),
    box([2.3, 0.8], 3.2, "Energy (ATP)", "bad", 1),
    arrow([5.8, 2.55], [7.3, 1.15], "good", 2),
    box([7.7, 0.8], 3.4, "Metabolic pool", "good", 2),
  ],
};

// ---- C02 Carbohydrates --------------------------------------------------------------------------------------

const HEX = (c: Pt, r: number, step?: number) => poly(c, r, 6, "accent", step, 30);
const POLY_X = [6.55, 7.45, 8.35, 9.25];

/** Idea slide: one, two and many sugar rings; the bond between rings is the glycosidic bond. */
export const sugarClasses: Figure = {
  alt: "Title: carbohydrates contain C, H and O, H to O as 2 to 1. One ring, a monosaccharide such as glucose; two rings joined, a disaccharide such as maltose; a chain of rings, a polysaccharide such as starch. The bond between two rings is labelled glycosidic bond",
  axes: "none",
  view: { x: [0, 10], y: [0.4, 4.3] },
  elements: [
    text([5, 3.75], "Carbohydrates: C, H, O (H : O = 2 : 1)", "n", "accent"),
    HEX([1.6, 2.3], 0.5, 2),
    text([1.6, 1.6], "monosaccharide", "s", "muted", 2),
    text([1.6, 1.05], "glucose", "s", "muted", 2),
    HEX([3.95, 2.3], 0.45, 2),
    HEX([5.25, 2.3], 0.45, 2),
    line([4.35, 2.3], [4.85, 2.3], "bad", 2),
    text([4.6, 1.6], "disaccharide", "s", "muted", 2),
    text([4.6, 1.05], "maltose", "s", "muted", 2),
    ...POLY_X.map((x) => HEX([x, 2.3], 0.38, 2)),
    ...POLY_X.slice(1).map((x) => line([r2(x - 0.57), 2.3], [r2(x - 0.33), 2.3], "bad", 2)),
    text([7.9, 1.6], "polysaccharide", "s", "muted", 2),
    text([7.9, 1.05], "starch", "s", "muted", 2),
    line([4.6, 2.35], [4.6, 3.0], "bad", 3),
    text([4.6, 3.0], "glycosidic bond", "n", "bad", 3),
  ],
};

/** An open test tube: down the right side, round the bottom, up the left side. */
const TUBE = (x: number): Pt[] => [
  [x + 0.45, 3.3],
  ...range(0, 180, 6).map((a): Pt => [r2(x + 0.45 * Math.cos((a * Math.PI) / 180)), r2(1.6 - 0.45 * Math.sin((a * Math.PI) / 180))]),
  [x - 0.45, 3.3],
];
const LIQUID = (x: number): Pt[] => [
  [x - 0.45, 2.3],
  [x + 0.45, 2.3],
  [x + 0.45, 1.6],
  ...range(0, 180, 6).map((a): Pt => [r2(x + 0.45 * Math.cos((a * Math.PI) / 180)), r2(1.6 - 0.45 * Math.sin((a * Math.PI) / 180))]),
  [x - 0.45, 1.6],
];

/** Worked example: Benedict's test, blue reagent turning brick-red with a reducing sugar. */
export const benedictTest: Figure = {
  alt: "Benedict's test: a test tube of blue Benedict's reagent (Cu2+) with the solution, an arrow labelled heat, and a test tube turned brick-red (Cu+), showing a reducing sugar",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.2] },
  elements: [
    text([5, 3.6], "Benedict's reagent + solution", "n", "accent"),
    { kind: "curve", points: TUBE(2.5), tone: "muted" },
    { kind: "area", points: LIQUID(2.5), tone: "accent" },
    text([2.5, 0.95], "blue (Cu²⁺)", "s", "accent"),
    arrow([3.5, 2.2], [6.5, 2.2], "muted", 1),
    text([5, 2.25], "heat", "n", "muted", 1),
    text([5, 2.15], "sugar reduces it", "s", "muted", 1),
    { kind: "curve", points: TUBE(7.5), tone: "muted", step: 2 },
    { kind: "area", points: LIQUID(7.5), tone: "bad", step: 2 },
    text([7.5, 0.95], "brick-red (Cu⁺)", "s", "bad", 2),
  ],
};

// ---- C03 Proteins -------------------------------------------------------------------------------------------

const BEADS = range(1.0, 9.0, 8);

/** Idea slide: a chain of amino acids, and two amino acids joining by a peptide bond with water removed. */
export const peptideBond: Figure = {
  alt: "A chain of nine beads labelled polypeptide, 100 to 3000 amino acids. Below, amino acid with its COOH group plus H2N with the next amino acid, an arrow down to amino acid, CO, NH, amino acid, the peptide bond, plus H2O removed",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    ...BEADS.map((x) => ring([r2(x), 3.7], 0.25, "accent", 1)),
    ...BEADS.slice(1).map((x) => line([r2(x - 0.75), 3.7], [r2(x - 0.25), 3.7], "accent", 1)),
    text([5, 4.0], "polypeptide: 100 to 3000 amino acids", "n", "accent", 1),
    box([2.4, 2.6], 3.6, "amino acid–COOH", "muted", 2),
    text([4.6, 2.25], "+", "n", "muted", 2),
    box([6.8, 2.6], 3.6, "H₂N–amino acid", "muted", 2),
    arrow([4.6, 2.15], [4.6, 1.4], "accent", 2),
    box([4.6, 1.05], 6.4, "amino acid–CO–NH–amino acid", "accent", 2),
    text([7.95, 1.05], "+ H₂O", "e", "bad", 2),
    text([4.6, 0.7], "peptide bond", "s", "accent", 2),
  ],
};

const helix: Pt[] = range(2.85, 4.65, 48).map((x) => [r2(x), r2(2.4 + 0.45 * Math.sin((2 * Math.PI * (x - 2.85)) / 0.6))]);
/** One chain folded as three helices side by side, joined by loops: down, round the bottom, up, round the top, down. */
const bundle = (cx: number, gap: number, amp: number): Pt[] => {
  const top = 2.85, bot = 1.95, period = 0.3;
  const xs = [cx - gap, cx, cx + gap];
  const coil = (x: number, ys: number[]): Pt[] => ys.map((y) => [r2(x + amp * Math.sin((2 * Math.PI * (y - top)) / period)), r2(y)] as Pt);
  const loop = (x0: number, a0: number, a1: number, y: number): Pt[] =>
    range(a0, a1, 10).slice(1, -1).map((a) => [r2(x0 + gap / 2 + (gap / 2) * Math.cos((a * Math.PI) / 180)), r2(y + (gap / 2) * Math.sin((a * Math.PI) / 180))] as Pt);
  return [
    ...coil(xs[0], range(top, bot, 36)),
    ...loop(xs[0], 180, 360, bot),
    ...coil(xs[1], range(bot, top, 36)),
    ...loop(xs[1], 180, 0, top),
    ...coil(xs[2], range(top, bot, 36)),
  ];
};
const ZIG: Pt[] = [[0.5, 2.0], [0.95, 2.8], [1.4, 2.0], [1.85, 2.8], [2.3, 2.0]];

/** Structure slide: primary chain, secondary helix, tertiary fold, quaternary subunits. */
export const proteinLevels: Figure = {
  alt: "Four panels. Primary: a chain of five beads, the sequence. Secondary: a helix held by hydrogen bonds. Tertiary: one chain folded into three helices side by side, joined by loops, with a dashed S–S disulphide bond between two of them. Quaternary: two such folded subunits together",
  axes: "none",
  view: { x: [0, 10], y: [0.9, 3.8] },
  elements: [
    text([1.4, 3.3], "Primary", "n", "accent", 1),
    ...ZIG.slice(1).map((p, i) => line(ZIG[i], p, "accent", 1)),
    ...ZIG.map((p) => ring(p, 0.17, "accent", 1)),
    text([1.4, 1.5], "sequence", "s", "muted", 1),
    text([3.75, 3.3], "Secondary", "n", "accent", 2),
    curve(helix, "accent", 2),
    text([3.75, 1.5], "H bonds", "s", "muted", 2),
    text([6.25, 3.3], "Tertiary", "n", "accent", 3),
    curve(bundle(6.25, 0.5, 0.11), "accent", 3),
    line([6.27, 2.1], [6.73, 2.1], "bad", 3, true),
    text([6.25, 1.5], "S–S bonds", "s", "bad", 3),
    text([8.7, 3.3], "Quaternary", "n", "accent", 3),
    curve(bundle(8.2, 0.34, 0.08), "accent", 3),
    curve(bundle(9.25, 0.34, 0.08), "good", 3),
    text([8.7, 1.5], "subunits", "s", "muted", 3),
  ],
};

/** Types and roles slide: simple, conjugated and derived proteins, then three proteins and their jobs. */
export const proteinTypes: Figure = {
  alt: "A table. Simple: only amino acids, e.g. histones. Conjugated: with a prosthetic group, e.g. haemoglobin. Derived: from hydrolysis, e.g. peptones. Then collagen: strength of connective tissue; myosin: muscle contraction; IgG: antibody",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.4] },
  elements: [
    box([1.5, 4.9], 2.5, "Simple", "muted", 1),
    box([6.35, 4.9], 6.9, "only amino acids: histones", "accent", 1),
    box([1.5, 4.05], 2.5, "Conjugated", "muted", 1),
    box([6.35, 4.05], 6.9, "+ prosthetic group: haemoglobin", "accent", 1),
    box([1.5, 3.2], 2.5, "Derived", "muted", 1),
    box([6.35, 3.2], 6.9, "from hydrolysis: peptones", "accent", 1),
    box([1.5, 2.1], 2.5, "Collagen", "muted", 2),
    box([6.35, 2.1], 6.9, "strength of connective tissue", "good", 2),
    box([1.5, 1.25], 2.5, "Myosin", "muted", 3),
    box([6.35, 1.25], 6.9, "muscle contraction", "good", 3),
    box([1.5, 0.4], 2.5, "IgG", "muted", 3),
    box([6.35, 0.4], 6.9, "antibody", "good", 3),
  ],
};

/** Worked example: haemoglobin = globin (protein) + haem (prosthetic group). */
export const haemoglobinParts: Figure = {
  alt: "Haemoglobin splits into globin, the protein part, and haem, the prosthetic group, which contains iron",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.2] },
  elements: [
    box([5, 2.6], 3.2, "Haemoglobin", "accent"),
    arrow([4.4, 2.3], [2.8, 1.35], "accent", 1),
    box([2.4, 1.0], 3.6, "Globin: protein", "muted", 1),
    arrow([5.6, 2.3], [7.0, 1.35], "bad", 2),
    box([7.3, 1.0], 5.0, "Haem: prosthetic group", "bad", 2),
    text([7.3, 0.65], "contains iron", "s", "bad", 2),
  ],
};

// ---- C04 Lipids ---------------------------------------------------------------------------------------------

/** Idea slide: lipids, greasy; fatty acids and their derivatives; simple, compound and derived lipids. */
export const lipidTypes: Figure = {
  alt: "Lipids: greasy, soluble in organic solvents. Fatty acids and their derivatives, branching into simple lipids (fats, waxes), compound lipids (phospholipids) and derived lipids (sterols)",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.8] },
  elements: [
    box([5, 4.4], 2.0, "Lipids", "accent"),
    text([5, 3.95], "greasy, soluble in organic solvents", "s", "muted", 1),
    box([5, 2.8], 5.6, "Fatty acids + derivatives", "accent", 2),
    arrow([4.0, 2.5], [2.0, 1.75], "muted", 3),
    arrow([5, 2.5], [5, 1.75], "muted", 3),
    arrow([6.0, 2.5], [8.0, 1.75], "muted", 3),
    box([1.8, 1.4], 2.6, "Simple", "good", 3),
    text([1.8, 1.05], "fats, waxes", "s", "muted", 3),
    box([5, 1.4], 2.6, "Compound", "good", 3),
    text([5, 1.05], "phospholipids", "s", "muted", 3),
    box([8.2, 1.4], 2.6, "Derived", "good", 3),
    text([8.2, 1.05], "sterols", "s", "muted", 3),
  ],
};

const HEADS = range(0.6, 5.4, 6);

/** Worked example: a bilayer, polar heads facing the water, non-polar tails hidden inside. */
export const bilayerWorked: Figure = {
  alt: "Water above and below a bilayer: two rows of round polar heads facing the water, their pairs of non-polar tails pointing inwards and meeting in the middle",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.0] },
  elements: [
    text([3.0, 3.35], "water", "n", "accent"),
    text([3.0, 0.55], "water", "s", "accent"),
    ...HEADS.flatMap((x): FigureElement[] => [
      ring([r2(x), 3.0], 0.22, "accent"),
      line([r2(x - 0.08), 2.78], [r2(x - 0.08), 2.05]),
      line([r2(x + 0.08), 2.78], [r2(x + 0.08), 2.05]),
      ring([r2(x), 0.9], 0.22, "accent"),
      line([r2(x - 0.08), 1.12], [r2(x - 0.08), 1.85]),
      line([r2(x + 0.08), 1.12], [r2(x + 0.08), 1.85]),
    ]),
    text([6.0, 3.0], "polar heads", "e", "accent", 1),
    text([6.0, 0.9], "polar heads", "e", "accent", 1),
    frame([3.0, 1.95], 5.4, 0.95, "bad", 2),
    text([6.0, 1.95], "non-polar tails", "e", "bad", 2),
  ],
};

// ---- C05 Enzymes --------------------------------------------------------------------------------------------

const plotAxes = (x0: number, xTitle: string): FigureElement[] => [
  arrow([x0, 0.8], [x0 + 2.6, 0.8], "muted"),
  arrow([x0, 0.8], [x0, 3.1], "muted"),
  text([x0, 3.1], "rate", "e", "muted"),
  text([x0 + 1.3, 0.75], xTitle, "s", "muted"),
];
const subsCurve: Pt[] = range(0, 2.4, 30).map((u) => [r2(0.4 + u), r2(0.8 + (2.0 * u) / (u + 0.5))]);
const tempCurve: Pt[] = range(0, 2.4, 40).map((u) => {
  const t = u / 2.4;
  const y = t <= 0.62 ? Math.pow(t / 0.62, 1.4) : Math.max(0, Math.cos(((t - 0.62) / 0.3) * (Math.PI / 2)));
  return [r2(3.7 + u), r2(0.8 + 1.5 * y)];
});
const phCurve: Pt[] = range(0, 2.4, 40).map((u) => [r2(7.0 + u), r2(0.8 + 1.5 * Math.exp(-Math.pow((u - 1.2) / 0.42, 2)))]);

/** Factors slide: rate against substrate concentration, temperature and pH (the book's Graphs 6.19, 6.21, 6.22). */
export const enzymeFactors: Figure = {
  alt: "Three small graphs of enzyme rate. Against substrate concentration: rises, then levels off. Against temperature: rises to an optimum, then falls steeply. Against pH: a bell-shaped curve peaking at the optimum pH",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.6] },
  elements: [
    ...plotAxes(0.4, "substrate"),
    curve(subsCurve, "accent", 1),
    ...plotAxes(3.7, "temperature"),
    curve(tempCurve, "bad", 1),
    text([5.19, 2.3], "optimum", "n", "bad", 1),
    ...plotAxes(7.0, "pH"),
    curve(phCurve, "good", 1),
    text([8.2, 2.3], "optimum", "n", "good", 1),
  ],
};

const KX = (s: number) => r2(1.8 + s * 0.26);
const KY = (v: number) => r2(0.8 + v * 3.6);
const mm = (km: number): Pt[] => range(0, 30, 60).map((s) => [KX(s), KY(s / (km + s))]);

/** Worked example: rate against substrate for Km 2 mM (A) and 10 mM (B); A reaches half Vmax sooner. */
export const kmWorked: Figure = {
  alt: "Rate against substrate concentration in mM for two enzymes, both levelling at Vmax. A dashed line marks half Vmax; enzyme A reaches it at 2 mM, enzyme B at 10 mM. A has the lower Km: the higher affinity",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.4] },
  elements: [
    arrow([1.8, 0.8], [9.7, 0.8], "muted"),
    arrow([1.8, 0.8], [1.8, 5.0], "muted"),
    text([1.8, 5.0], "rate", "e", "muted"),
    text([6.9, 0.75], "substrate (mM)", "s", "muted"),
    line([1.8, KY(1)], [9.6, KY(1)], "muted", undefined, true),
    text([1.75, KY(1)], "Vmax", "w", "muted"),
    line([1.8, KY(0.5)], [9.6, KY(0.5)], "muted", undefined, true),
    text([1.75, KY(0.5)], "½Vmax", "w", "muted"),
    curve(mm(2), "good"),
    { kind: "label", at: [KX(4), KY(4 / 6)], label: "A", labelAt: "nw", tone: "good" },
    curve(mm(10), "bad"),
    { kind: "label", at: [KX(20), KY(20 / 30)], label: "B", labelAt: "se", tone: "bad" },
    line([KX(2), KY(0.5)], [KX(2), 0.8], "good", 1, true),
    text([KX(2), 0.75], "2", "s", "good", 1),
    line([KX(10), KY(0.5)], [KX(10), 0.8], "bad", 1, true),
    text([KX(10), 0.75], "10", "s", "bad", 1),
    text([7.0, 1.45], "A: higher affinity", "n", "good", 2),
  ],
};

// ---- C06 Nucleic acids --------------------------------------------------------------------------------------

const CHAIN_Y = [3.6, 2.25, 0.9];
const CHAIN_P = [2.925, 1.575];
const CHAIN_BASES = ["A", "G", "C"];

/** Idea slide: a polynucleotide chain; one nucleotide = phosphate + pentose sugar + nitrogen base; DNA vs RNA. */
export const nucleotideParts: Figure = {
  alt: "Right: a polynucleotide, a chain of sugars linked through phosphates, each sugar carrying a base (A, G, C). Left: one nucleotide, a phosphate joined to a pentose sugar joined to a nitrogen base. Below: DNA has deoxyribose and thymine; RNA has ribose and uracil",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 4.65] },
  elements: [
    text([8.2, 4.1], "polynucleotide", "n", "accent", 1),
    ...CHAIN_Y.flatMap((y, i): FigureElement[] => [
      poly([7.4, y], 0.4, 5, "accent", 1),
      line([7.78, y], [8.3, y], "muted", 1),
      box([8.9, y], 1.2, CHAIN_BASES[i], "good", 1, 0.55),
    ]),
    ...CHAIN_P.flatMap((y, i): FigureElement[] => [
      line([7.4, r2(CHAIN_Y[i] - 0.32)], [7.4, r2(y + 0.2)], "muted", 1),
      ring([7.4, y], 0.2, "bad", 1),
      line([7.4, r2(y - 0.2)], [7.4, r2(CHAIN_Y[i + 1] + 0.4)], "muted", 1),
    ]),
    box([1.0, 3.0], 1.0, "P", "bad", 2, 0.8),
    line([1.5, 3.0], [2.35, 3.0], "muted", 2),
    poly([3.0, 3.0], 0.7, 5, "accent", 2),
    line([3.67, 3.0], [4.2, 3.0], "muted", 2),
    box([5.1, 3.0], 1.8, "base", "good", 2, 0.8),
    text([1.0, 2.55], "phosphate", "s", "bad", 2),
    text([3.0, 3.75], "pentose sugar", "n", "accent", 2),
    text([5.1, 2.55], "nitrogen base", "s", "good", 2),
    text([3.1, 1.05], "DNA: deoxyribose + thymine", "n", "accent", 3),
    text([3.1, 0.4], "RNA: ribose + uracil", "n", "accent", 3),
  ],
};

/** Worked example: the four bases as one bar of 100%, A = T = 20%, so G = C = 30%. */
export const chargaffBars: Figure = {
  alt: "A bar of all four bases of the DNA: adenine 20% and thymine 20% make A + T = 40%; guanine 30% and cytosine 30% make G + C = 60%",
  axes: "none",
  view: { x: [0, 10], y: [0.65, 3.15] },
  elements: [
    text([5, 2.65], "All four bases of the DNA", "n", "accent"),
    box([1.4, 2.0], 1.8, "A 20%", "accent", undefined, 0.8),
    box([3.2, 2.0], 1.8, "T 20%", "accent", 1, 0.8),
    line([0.5, 1.4], [4.1, 1.4], "accent", 1),
    text([2.3, 1.35], "A + T = 40%", "s", "accent", 1),
    box([5.45, 2.0], 2.7, "G 30%", "good", 2, 0.8),
    box([8.15, 2.0], 2.7, "C 30%", "good", 2, 0.8),
    line([4.1, 1.4], [9.5, 1.4], "good", 2),
    text([6.8, 1.35], "G + C = 60%", "s", "good", 2),
  ],
};
