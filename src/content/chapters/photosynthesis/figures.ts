import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Photosynthesis figures, drawn by us with the book's terms (owner, 2026-12-24: our own drawing first).
 * Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const box = (at: Pt, w: number, label?: string, step?: number, tone?: Tone, h = 0.7): FigureElement => ({
  kind: "box", at, w, h, ...(label && { label }), ...(step && { step }), ...(tone && { tone }),
});
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...(step && { step }), ...(tone && { tone }) });
const text = (at: Pt, label: string, labelAt: At = "n", step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label", at, label, labelAt, tone, ...(step && { step }),
});
const plain = (alt: string, w: number, h: number, elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, w], y: [0, h] }, elements });

// ---- C01 ----------------------------------------------------------------------------------------------------

/** Idea slide: light and dark reactions in the chloroplast, with what goes in and comes out. */
export const lightAndDark = plain(
  "A chloroplast with the light reaction in the thylakoids and the dark reaction in the stroma: light and water go into the light reaction, which gives out oxygen and passes ATP and NADPH2 to the dark reaction; carbon dioxide goes in there and glucose comes out",
  10, 6.6,
  [
    { kind: "ellipse", centre: [5, 3.2], rx: 4.85, ry: 2.25, tone: "good" },
    text([5, 5.3], "Chloroplast", "s"),
    box([2.45, 3.2], 3.3, "Light reaction", undefined, undefined, 1.1),
    text([2.45, 2.55], "thylakoids", "s"),
    box([7.55, 3.2], 3.1, "Dark reaction", undefined, undefined, 1.1),
    text([7.55, 2.55], "stroma", "s"),
    arrow([0.6, 6.3], [1.6, 3.85], 1, "good"),
    text([0.6, 6.3], "light", "e", 1),
    arrow([1.0, 0.25], [1.0, 2.6], 2),
    text([1.0, 0.25], "H₂O", "e", 2, "accent"),
    arrow([3.9, 2.6], [4.4, 0.45], 2, "good"),
    text([4.4, 0.45], "O₂", "e", 2, "good"),
    arrow([7.2, 6.4], [7.2, 3.85], 2),
    text([7.2, 6.4], "CO₂", "e", 2, "accent"),
    arrow([8.9, 2.6], [9.2, 0.75], 2, "good"),
    text([9.2, 0.45], "glucose", "w", 2, "good"),
    arrow([4.2, 3.45], [5.9, 3.45], 3),
    text([5.05, 3.55], "ATP, NADPH₂", "n", 3, "accent"),
    arrow([5.9, 2.95], [4.2, 2.95], 3, "muted"),
  ],
);

/** "Inside the chloroplast": grana of stacked thylakoids joined by lamellae, in the stroma. */
const granum = (x: number, y: number, step: number): FigureElement[] =>
  [0, 1, 2, 3, 4].map((k): FigureElement => ({ kind: "box", at: [x, y - 0.6 + k * 0.3], w: 1.05, h: 0.24, tone: "good", step }));
export const chloroplastInside = plain(
  "A chloroplast cut open: an outer and an inner membrane around the stroma, with stacks of thylakoids called grana joined by stroma lamellae",
  10, 6.4,
  [
    { kind: "ellipse", centre: [5, 2.9], rx: 4.6, ry: 2.2, tone: "muted" },
    { kind: "ellipse", centre: [5, 2.9], rx: 4.35, ry: 1.95, tone: "muted" },
    ...granum(2.7, 3.2, 1),
    ...granum(4.5, 2.4, 1),
    ...granum(6.3, 3.3, 1),
    ...granum(7.8, 2.5, 1),
    { kind: "segment", from: [3.25, 2.9], to: [3.95, 2.4], tone: "good", step: 1 },
    { kind: "segment", from: [5.05, 2.4], to: [5.75, 3.0], tone: "good", step: 1 },
    { kind: "segment", from: [6.85, 3.0], to: [7.25, 2.5], tone: "good", step: 1 },
    { kind: "segment", from: [1.6, 5.75], to: [2.5, 3.95], tone: "muted", step: 1 },
    text([0.3, 6.0], "granum: a stack of thylakoids", "e", 1, "accent"),
    { kind: "segment", from: [8.6, 5.3], to: [7.1, 2.85], tone: "muted", step: 1 },
    text([8.2, 5.5], "lamella", "e", 1),
    text([5.3, 1.6], "stroma", "e", 2, "accent"),
    { kind: "segment", from: [1.0, 0.55], to: [1.25, 1.6], tone: "muted" },
    text([0.3, 0.3], "double membrane", "e"),
  ],
);

// ---- C02 ----------------------------------------------------------------------------------------------------

const BANDS: [string, number, number][] = [["V", 400, 450], ["B", 450, 495], ["G", 495, 570], ["Y", 570, 590], ["O", 590, 620], ["R", 620, 700]];

/** Idea slide: visible light from violet to red; chlorophyll takes blue and red, passes green. */
export const visibleLight = plain(
  "Visible light from 400 to 700 nm in bands from violet to red: chlorophyll a and b absorb violet, blue and red, and green passes, so leaves look green; accessory pigments absorb more of the blue-green",
  10, 4.4,
  [
    ...BANDS.map(([c, a, b]): FigureElement => ({ kind: "box", at: [((a + b) / 2 - 385) / 33, 2.2], w: (b - a) / 33, h: 1.0, label: c, tone: c === "G" ? "good" : "muted" })),
    ...[400, 500, 600, 700].map((nm): FigureElement => text([(nm - 385) / 33, 1.55], `${nm} nm`, "s")),
    text([(472 - 385) / 33, 2.95], "absorbed", "n", 2, "bad"),
    text([(660 - 385) / 33, 2.95], "absorbed", "n", 2, "bad"),
    text([(532 - 385) / 33, 3.75], "passes: looks green", "n", 2, "good"),
    text([(490 - 385) / 33, 0.75], "accessory pigments add blue-green", "s", 3, "accent"),
  ],
);

const g = (x: number, m: number, s: number) => Math.exp(-(((x - m) / s) ** 2) / 2);
const curve = (f: (nm: number) => number, tone?: Tone, step?: number): FigureElement => ({
  kind: "curve",
  points: Array.from({ length: 61 }, (_, i): Pt => { const nm = 400 + i * 5; return [nm, Math.round(f(nm) * 10) / 10]; }),
  ...(tone && { tone }),
  ...(step && { step }),
});
const chlA = (nm: number) => 92 * g(nm, 430, 15) + 78 * g(nm, 662, 11) + 12 * g(nm, 615, 14);
const chlB = (nm: number) => 92 * g(nm, 455, 13) + 52 * g(nm, 642, 10) + 8 * g(nm, 595, 14);
const carotenoids = (nm: number) => 55 * g(nm, 425, 12) + 72 * g(nm, 450, 13) + 66 * g(nm, 478, 12);
const spectrumChart = (alt: string, elements: FigureElement[]): Figure => ({
  alt, axes: "xy", view: { x: [400, 700], y: [0, 100] }, chart: { x: 50, y: 25, xTitle: "Wavelength (nm)", yTitle: "relative amount" }, elements,
});

/** "Two spectra": absorption by chlorophyll and the rate of photosynthesis follow each other. */
export const twoSpectra = spectrumChart(
  "Two curves against wavelength from 400 to 700 nm: light absorbed by chlorophyll and the rate of photosynthesis; both are high in the blue and the red and low in the green",
  [
    curve((nm) => Math.min(96, 0.62 * (chlA(nm) + chlB(nm)) + 4), "bad", 1),
    text([470, 92], "absorption", "e", 1, "bad"),
    curve((nm) => 70 * g(nm, 440, 32) + 66 * g(nm, 668, 24) + 26 * g(nm, 560, 55) + 6, "accent", 2),
    text([580, 50], "rate of photosynthesis", "n", 2, "accent"),
  ],
);

/** "Antenna pigments": chlorophyll a, chlorophyll b and the carotenoids each absorb their own wavelengths. */
export const pigmentSpectra = spectrumChart(
  "Absorption against wavelength for three pigments: chlorophyll a peaks near 430 and 662 nm, chlorophyll b near 455 and 642 nm, and carotenoids only in the blue between about 420 and 500 nm",
  [
    curve(chlA, "accent", 1),
    text([662, 80], "chlorophyll a", "w", 1, "accent"),
    curve(chlB, "good", 1),
    text([600, 30], "chlorophyll b", "n", 1, "good"),
    curve(carotenoids, "bad", 2),
    text([500, 60], "carotenoids", "e", 2, "bad"),
  ],
);

// ---- C03 ----------------------------------------------------------------------------------------------------

/** Idea slide: light excites an electron; water refills; the energy ends in ATP and NADPH2. */
export const photoexcitation = plain(
  "A chlorophyll molecule at the reaction centre: a photon lifts one of its electrons to a higher orbit and it leaves; water is split to replace it, giving oxygen; the electron's energy is stored in ATP and NADPH2",
  10, 6,
  [
    { kind: "circle", centre: [3.2, 3.2], r: 0.75, tone: "good" },
    text([3.2, 3.0], "CHL", "n", undefined, "good"),
    { kind: "circle", centre: [3.2, 3.2], r: 1.4, dashed: true, tone: "muted", step: 1 },
    arrow([0.4, 5.6], [2.4, 3.9], 1, "good"),
    text([0.4, 5.6], "photon", "e", 1, "good"),
    { kind: "point", at: [4.2, 4.2], step: 1 },
    arrow([4.35, 4.35], [6.4, 4.9], 1),
    text([4.6, 4.8], "e⁻", "n", 1, "accent"),
    box([1.4, 0.65], 1.3, "H₂O", 2, "muted"),
    arrow([2.0, 1.0], [2.7, 2.5], 2),
    text([2.2, 0.15], "O₂ + H⁺", "e", 2),
    box([8.0, 4.9], 3.0, "ATP, NADPH₂", 3, "good"),
  ],
);

/** "Photolysis and products": the thylakoid membrane with PS-II, cytochromes, PS-I and ATP synthase. */
export const thylakoidMembrane = plain(
  "A thylakoid membrane between the stroma above and the lumen below: at PS-II water is split into oxygen, protons and electrons; electrons pass through cytochrome b6f to PS-I, which reduces NADP+ to NADPH2; protons flow back through ATP synthase into the stroma, making ATP",
  10, 6,
  [
    { kind: "area", points: [[0.1, 2.6], [9.9, 2.6], [9.9, 3.4], [0.1, 3.4]], tone: "good" },
    text([0.2, 5.4], "stroma", "e"),
    text([5.4, 0.55], "lumen", "e"),
    box([1.7, 3], 1.5, "PS-II", undefined, undefined, 1.2),
    box([4.0, 3], 1.7, "Cyt b₆f", undefined, undefined, 1.2),
    box([6.3, 3], 1.5, "PS-I", undefined, undefined, 1.2),
    box([8.6, 3], 1.6, "ATPase", undefined, "muted", 1.2),
    arrow([1.3, 1.0], [1.5, 2.3], 1),
    text([1.0, 0.55], "H₂O", "n", 1, "accent"),
    text([2.3, 1.35], "O₂ + H⁺", "e", 1),
    arrow([2.5, 3.2], [3.1, 3.2], 1),
    arrow([4.9, 3.2], [5.5, 3.2], 1),
    arrow([6.3, 3.65], [6.3, 4.6], 2),
    text([6.3, 4.9], "NADP⁺ → NADPH₂", "n", 2, "accent"),
    arrow([8.6, 1.0], [8.6, 4.6], 3, "good"),
    text([8.6, 0.55], "H⁺", "n", 3),
    text([8.6, 4.9], "ATP", "n", 3, "good"),
  ],
);

// ---- C04 ----------------------------------------------------------------------------------------------------

/** "Cyclic flow": an electron leaves PS-I and comes back to it, making ATP on the way. */
export const cyclicFlow = plain(
  "Cyclic flow: light lifts an electron from PS-I to ferredoxin; it returns through cytochrome b6f and plastocyanin to PS-I, and ATP is made on the way; no water is split and no oxygen is given out",
  10, 6.2,
  [
    box([3.4, 1.1], 1.6, "PS-I", 1),
    arrow([3.4, 1.5], [3.4, 4.8], 1, "good"),
    text([3.4, 3.2], "light", "w", 1, "good"),
    box([3.4, 5.2], 1.6, "P700*", 1),
    arrow([4.25, 5.2], [6.0, 5.0], 1),
    box([6.9, 4.8], 1.4, "Fd", 1),
    arrow([6.9, 4.4], [6.9, 3.6], 1),
    box([6.9, 3.2], 2.0, "Cyt b₆f", 1),
    arrow([6.9, 2.8], [6.4, 1.9], 1),
    text([6.3, 1.6], "PC", "s", 1),
    arrow([5.9, 1.4], [4.25, 1.15], 1),
    text([1.3, 0.35], "no H₂O split, no O₂", "e", 2, "bad"),
    arrow([7.95, 3.2], [8.7, 3.2], 3, "good"),
    text([8.75, 3.2], "ATP", "e", 3, "good"),
  ],
);

// ---- C05 ----------------------------------------------------------------------------------------------------

/** "Three phases": carboxylation, glycolytic reversal (reduction) and regeneration around the cycle. */
export const calvinCycle = plain(
  "The Calvin cycle as three phases round a loop: carboxylation, where RuBisCO joins carbon dioxide to RuBP giving 3-PGA; glycolytic reversal, where ATP and NADPH2 reduce 3-PGA to 3-PGAL, some of which makes glucose; and regeneration of RuBP, using ATP",
  10, 7,
  [
    box([5, 5.6], 3.4, "Carboxylation", 1, "accent", 0.8),
    arrow([5, 6.95], [5, 6.05], 1),
    text([5.1, 6.6], "CO₂ + RuBP (RuBisCO)", "e", 1, "accent"),
    arrow([6.5, 5.15], [7.7, 3.5], 1),
    text([7.2, 4.5], "3-PGA", "e", 1),
    box([7.8, 3.0], 3.2, "Reduction", 2, "accent", 0.8),
    text([7.8, 2.45], "ATP, NADPH₂ in", "s", 2),
    arrow([6.2, 2.6], [3.8, 2.6], 2),
    text([5, 2.65], "3-PGAL", "n", 2),
    arrow([7.8, 1.2], [8.8, 0.25], 2, "good"),
    text([8.4, 0.9], "glucose", "e", 2, "good"),
    box([2.2, 3.0], 3.4, "Regeneration", 3, "accent", 0.8),
    text([2.2, 2.45], "ATP in", "s", 3),
    arrow([2.3, 3.45], [3.5, 5.15], 3),
    text([2.5, 4.5], "RuBP", "w", 3),
  ],
);

// ---- C06 ----------------------------------------------------------------------------------------------------

const organelle = (y: number, name: string, step?: number): FigureElement[] => [
  { kind: "area", points: [[0.1, y - 1], [9.9, y - 1], [9.9, y + 1], [0.1, y + 1]], tone: "muted", ...(step && { step }) },
  text([0.2, y + 0.75], name, "e", step, "accent"),
];

/** "What happens": photorespiration through the chloroplast, the peroxisome and the mitochondrion. */
export const photorespiration = plain(
  "Photorespiration in three organelles: in the chloroplast RuBP and oxygen give PGA and phosphoglycolate; glycolate goes to the peroxisome and becomes glycine; in the mitochondrion two glycines give serine and carbon dioxide; serine returns through the peroxisome as glycerate to the chloroplast",
  10, 6.8,
  [
    ...organelle(5.65, "Chloroplast"),
    ...organelle(3.4, "Peroxisome", 2),
    ...organelle(1.15, "Mitochondrion", 2),
    box([4.0, 6.05], 3.0, "RuBP + O₂", 1, undefined, 0.55),
    arrow([4.0, 5.75], [4.0, 5.45], 1),
    box([4.0, 5.15], 4.0, "PGA + P-glycolate", 1, undefined, 0.55),
    arrow([4.0, 4.85], [4.0, 3.7], 2),
    box([4.0, 3.4], 2.4, "glycolate", 2, undefined, 0.55),
    arrow([4.0, 3.1], [4.0, 1.5], 2),
    box([4.0, 1.2], 2.6, "2 glycine", 2, undefined, 0.55),
    arrow([5.35, 1.2], [6.55, 1.2], 2),
    box([7.6, 1.2], 2.0, "serine", 2, undefined, 0.55),
    text([5.6, 0.55], "CO₂ lost", "e", 3, "bad"),
    arrow([7.6, 1.5], [7.6, 3.1], 2),
    box([7.6, 3.4], 2.4, "glycerate", 2, undefined, 0.55),
    arrow([7.6, 3.7], [7.6, 5.25], 2),
    box([7.6, 5.55], 1.6, "PGA", 2, undefined, 0.55),
  ],
);

// ---- C07 ----------------------------------------------------------------------------------------------------

/** "Hatch-Slack pathway": fixation in the mesophyll, release of CO2 in the bundle sheath, PEP regenerated. */
export const c4Pathway = plain(
  "The C4 pathway in two cells: in the mesophyll cell PEP accepts carbon dioxide, giving oxaloacetic acid and then malic acid; malic acid moves to the bundle sheath cell and gives carbon dioxide for the Calvin cycle and pyruvic acid; pyruvic acid returns and regenerates PEP using ATP",
  10, 6.6,
  [
    { kind: "area", points: [[0.1, 3.5], [9.9, 3.5], [9.9, 6.5], [0.1, 6.5]], tone: "muted" },
    text([0.2, 6.25], "Mesophyll cell", "e", undefined, "accent"),
    { kind: "area", points: [[0.1, 0.1], [9.9, 0.1], [9.9, 3.2], [0.1, 3.2]], tone: "good" },
    text([0.2, 0.45], "Bundle sheath cell", "e", undefined, "accent"),
    arrow([1.0, 5.45], [2.05, 4.95], 1),
    text([1.0, 5.45], "CO₂", "w", 1, "accent"),
    box([2.7, 4.7], 1.4, "PEP", 1),
    arrow([3.45, 4.7], [4.35, 4.7], 1),
    box([5.0, 4.7], 1.3, "OAA", 1),
    arrow([5.7, 4.7], [6.6, 4.7], 1),
    box([7.8, 4.7], 2.4, "malic acid", 1),
    arrow([7.8, 4.3], [7.8, 2.65], 2),
    box([7.8, 2.3], 2.4, "malic acid", 2),
    arrow([6.55, 2.3], [5.55, 2.3], 2),
    box([4.0, 2.3], 3.0, "pyruvic acid", 2),
    arrow([7.8, 1.9], [7.8, 1.2], 2),
    box([7.8, 0.85], 3.0, "CO₂ → Calvin", 2, "good"),
    arrow([2.9, 2.65], [2.7, 4.3], 3),
    text([2.8, 3.35], "ATP", "w", 3, "good"),
  ],
);

/** "Kranz anatomy and cost": a ring of bundle sheath cells round the vein, mesophyll outside. */
const ring = (n: number, r: number, cr: number, tone: Tone, step?: number): FigureElement[] =>
  Array.from({ length: n }, (_, k): FigureElement => {
    const a = (2 * Math.PI * k) / n;
    return { kind: "circle", centre: [Math.round((5 + r * Math.cos(a)) * 100) / 100, Math.round((3.2 + r * Math.sin(a)) * 100) / 100], r: cr, tone, ...(step && { step }) };
  });
export const kranzAnatomy = plain(
  "Kranz anatomy in a C4 leaf, in cross section: a vein at the centre, ringed by large bundle sheath cells, with smaller mesophyll cells around them",
  10, 6.4,
  [
    { kind: "circle", centre: [5, 3.2], r: 0.8, tone: "muted" },
    text([5, 3.0], "vein", "n"),
    ...ring(10, 1.35, 0.45, "good"),
    ...ring(16, 2.3, 0.36, "accent"),
    text([5, 0.05], "mesophyll: small chloroplasts", "n", 1, "accent"),
    text([5, 5.85], "bundle sheath: large chloroplasts", "n", 1, "good"),
  ],
);
