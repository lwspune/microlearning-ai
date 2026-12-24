import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Photosynthesis figures, drawn by us with the labels of the Balbharati Std XI figures they stand for
 * (owner, 2026-12-24: our own drawing first). Steps match the points of the slide each figure sits on.
 * Plane units: the frame is 10 wide (40 px a unit); a label is about 0.21 units a character and 0.3 tall.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const box = (at: Pt, w: number, label?: string, step?: number, tone?: Tone, h = 0.6): FigureElement => ({
  kind: "box", at, w, h, ...(label && { label }), ...(step && { step }), ...(tone && { tone }),
});
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...(step && { step }), ...(tone && { tone }) });
const line = (from: Pt, to: Pt, step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "segment", from, to, tone, ...(step && { step }) });
const text = (at: Pt, label: string, labelAt: At = "n", step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label", at, label, labelAt, tone, ...(step && { step }),
});
/** A label centred on its point (an "n" label sits 10 px above its anchor, so the anchor goes 0.4 units lower). */
const node = (at: Pt, label: string, step?: number, tone: Tone = "accent"): FigureElement => text([at[0], at[1] - 0.4], label, "n", step, tone);
const plain = (alt: string, w: number, h: number, elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, w], y: [0, h] }, elements });

// ---- C01 ----------------------------------------------------------------------------------------------------

/** Idea slide (Fig. 12.9): light and dark reactions in the chloroplast, with what goes in and what comes out. */
export const lightAndDark = plain(
  "A chloroplast with the light reactions in the grana and the dark reactions in the stroma: light and water go into the light reactions, which give out oxygen and pass ATP and NADPH2 to the dark reactions; carbon dioxide goes into the dark reactions, which give out glucose and return ADP and NADP+",
  10, 7,
  [
    text([5, 6.2], "CO₂ + H₂O + light energy → O₂ + glucose", "n", 1, "accent"),
    { kind: "ellipse", centre: [5, 3.1], rx: 4.7, ry: 2.3, tone: "good" },
    node([5, 1.3], "chloroplast", undefined, "good"),
    box([2.4, 3.3], 3.4, "Light reactions", undefined, undefined, 1.0),
    box([7.6, 3.3], 3.2, "Dark reactions", undefined, undefined, 1.0),
    arrow([2.4, 5.6], [2.4, 3.85], 2),
    text([2.4, 5.6], "light + water", "n", 2, "accent"),
    arrow([7.6, 5.6], [7.6, 3.85], 2),
    text([7.6, 5.6], "carbon dioxide", "n", 2, "accent"),
    arrow([1.0, 2.75], [1.0, 0.75], 2, "good"),
    text([1.0, 0.75], "oxygen", "s", 2, "good"),
    arrow([9.0, 2.75], [9.0, 0.75], 2, "good"),
    text([9.0, 0.75], "glucose", "s", 2, "good"),
    text([2.4, 2.75], "in the grana", "s", 3),
    text([7.6, 2.75], "in the stroma", "s", 3),
    arrow([4.15, 3.6], [5.95, 3.6], 3),
    text([5, 3.6], "ATP, NADPH₂", "n", 3, "accent"),
    line([6.4, 3.8], [6.4, 4.4], 3),
    line([6.4, 4.4], [3.6, 4.4], 3),
    arrow([3.6, 4.4], [3.6, 3.85], 3, "muted"),
    text([5, 4.4], "ADP, NADP⁺", "n", 3),
  ],
);

/** "Inside the chloroplast" (Fig. 12.1): membranes, grana of thylakoids joined by lamellae, and the stroma with its DNA and ribosomes. */
const granum = (x: number, y: number, step: number): FigureElement[] =>
  [0, 1, 2, 3, 4].map((k): FigureElement => ({ kind: "box", at: [x, y - 0.6 + k * 0.3], w: 1.0, h: 0.24, tone: "good", step }));
export const chloroplastInside = plain(
  "A chloroplast cut open: an outer and an inner membrane with the intermembrane space between them; inside, the stroma holds stacks of thylakoids called grana, joined by lamellae, each thylakoid enclosing a lumen; the stroma also holds the chloroplast's DNA, ribosomes and plastoglobules",
  10, 7.2,
  [
    { kind: "ellipse", centre: [5, 3.6], rx: 4.3, ry: 1.7, tone: "muted" },
    { kind: "ellipse", centre: [5, 3.6], rx: 4.05, ry: 1.45, tone: "muted" },
    line([1.6, 6.25], [1.7, 4.72]),
    text([1.6, 6.35], "outer membrane"),
    line([3.2, 5.75], [3.0, 4.9]),
    text([3.2, 5.75], "inner membrane"),
    line([8.4, 0.95], [8.4, 2.66]),
    text([7.6, 0.75], "intermembrane space", "s"),
    ...granum(2.4, 3.9, 1),
    ...granum(4.0, 3.2, 1),
    ...granum(5.8, 3.9, 1),
    ...granum(7.4, 3.2, 1),
    line([2.9, 3.6], [3.5, 3.2], 1, "good"),
    line([4.5, 3.2], [5.3, 3.6], 1, "good"),
    line([6.3, 3.6], [6.9, 3.2], 1, "good"),
    line([5.0, 6.25], [5.6, 4.66], 1),
    text([5.0, 6.35], "granum", "n", 1, "accent"),
    line([2.8, 1.2], [3.6, 2.6], 1),
    text([2.6, 1.3], "thylakoid", "s", 1, "accent"),
    line([1.1, 0.7], [2.2, 3.3], 1),
    text([1.0, 0.75], "lumen", "s", 1, "accent"),
    line([5.1, 1.2], [4.9, 3.38], 1),
    text([5.2, 1.3], "lamella", "s", 1, "accent"),
    text([3.4, 4.45], "stroma", "e", 2, "accent"),
    { kind: "point", at: [6.6, 2.6], step: 2 },
    line([7.6, 1.2], [6.7, 2.5], 2),
    text([7.9, 1.3], "plastoglobule", "s", 2),
    { kind: "curve", points: [[6.6, 4.4], [6.75, 4.65], [6.9, 4.4], [7.05, 4.65], [7.2, 4.4]], tone: "accent", step: 2 },
    line([6.9, 5.95], [6.9, 4.7], 2),
    text([6.9, 5.75], "DNA", "n", 2),
    ...([[8.0, 4.1], [8.4, 3.6], [2.6, 2.8]] as Pt[]).map((c): FigureElement => ({ kind: "circle", centre: c, r: 0.06, tone: "bad", step: 2 })),
    line([8.0, 6.25], [8.0, 4.18], 2),
    text([8.0, 6.35], "ribosome", "n", 2),
  ],
);

// ---- C02 ----------------------------------------------------------------------------------------------------

const BANDS: [string, number, number][] = [["V", 400, 450], ["B", 450, 495], ["G", 495, 570], ["Y", 570, 590], ["O", 590, 620], ["R", 620, 700]];
const nmX = (nm: number) => 0.4 + ((nm - 400) * 9.2) / 300;
const EM: [string, number, number][] = [["γ rays", 0.4, 1.5], ["X-rays", 1.9, 1.6], ["UV", 3.5, 1.0], ["", 4.5, 0.5], ["infrared", 5.0, 2.0], ["radio waves", 7.0, 2.6]];

/** Idea slide (Fig. 12.2): the electromagnetic spectrum, with visible light opened out; chlorophyll takes blue and red, passes green. */
export const visibleLight = plain(
  "The electromagnetic spectrum from gamma rays to radio waves, with the narrow band of visible light opened out from 400 to 700 nm, violet to red: chlorophyll a and b absorb violet, blue and red, and green passes, so leaves look green; accessory pigments absorb more of the blue-green",
  10, 6.6,
  [
    arrow([0.4, 6.0], [9.6, 6.0]),
    text([5, 6.0], "longer wavelength, less energy", "n"),
    ...EM.map(([name, x, w]): FigureElement => box([x + w / 2, 5.0], w, name || undefined, undefined, name ? "muted" : "accent", 0.7)),
    line([4.5, 4.65], [0.4, 3.25]),
    line([5.0, 4.65], [9.6, 3.25]),
    text([4.75, 4.65], "visible", "s", undefined, "accent"),
    ...BANDS.map(([c, a, b]): FigureElement => box([(nmX(a) + nmX(b)) / 2, 2.75], nmX(b) - nmX(a), c, undefined, c === "G" ? "good" : "muted", 1.0)),
    ...[400, 500, 600, 700].map((nm): FigureElement => text([nmX(nm), 2.25], `${nm} nm`, "s")),
    text([nmX(450), 1.2], "absorbed", "n", 2, "bad"),
    text([nmX(532), 1.2], "green passes", "n", 2, "good"),
    text([nmX(660), 1.2], "absorbed", "n", 2, "bad"),
    text([3.4, 0.6], "accessory pigments add blue-green", "n", 3, "accent"),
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

/** "Two spectra" (Fig. 12.4): absorption by chlorophyll and the rate of photosynthesis follow each other. */
export const twoSpectra = spectrumChart(
  "Two curves against wavelength from 400 to 700 nm: light absorbed by chlorophyll and the rate of photosynthesis; both are high in the blue and the red and low in the green",
  [
    curve((nm) => Math.min(96, 0.62 * (chlA(nm) + chlB(nm)) + 4), "bad", 1),
    text([470, 92], "absorption", "e", 1, "bad"),
    curve((nm) => 70 * g(nm, 440, 32) + 66 * g(nm, 668, 24) + 26 * g(nm, 560, 55) + 6, "accent", 2),
    text([580, 50], "rate of photosynthesis", "n", 2, "accent"),
  ],
);

/** "Antenna pigments" (Fig. 12.3): chlorophyll a, chlorophyll b and the carotenoids each absorb their own wavelengths. */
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

const chl = (x: number, name: string): FigureElement[] => [
  { kind: "circle", centre: [x, 3.4], r: 0.7, tone: "good", dashed: true },
  node([x, 3.4], name, undefined, "good"),
];

/** Idea slide (Fig. 12.5): photoexcitation of chlorophyll a: ground state, excited state, ionised; water refills it. */
export const photoexcitation = plain(
  "Photoexcitation of chlorophyll a in three stages: in the ground state a photon strikes it; in the excited state an electron is lifted to a larger orbit; the electron then leaves, and the ionised chlorophyll CHL+ is refilled by electrons from water, which gives oxygen; the electron's energy ends up in ATP and NADPH2",
  10, 6.6,
  [
    ...chl(1.4, "CHL"),
    { kind: "point", at: [1.4, 4.1] },
    text([1.4, 4.1], "e⁻", "n"),
    arrow([1.4, 1.65], [1.4, 2.6], 1, "good"),
    text([1.4, 1.65], "photon", "s", 1, "good"),
    node([1.4, 0.75], "ground state", undefined, "muted"),
    arrow([2.3, 3.4], [3.4, 3.4], 1),
    { kind: "circle", centre: [5, 3.4], r: 1.45, tone: "bad", step: 1 },
    ...chl(5, "CHL"),
    { kind: "point", at: [5, 4.85], step: 1 },
    text([5, 4.85], "e⁻", "n", 1),
    line([5, 1.75], [5, 2.68], 1),
    node([5, 1.55], "original orbit", 1, "muted"),
    node([5, 0.75], "excited state", 1, "muted"),
    arrow([6.6, 3.4], [7.7, 3.4], 1),
    ...chl(8.6, "CHL⁺"),
    arrow([8.6, 4.2], [8.6, 5.95], 1),
    text([8.6, 5.95], "e⁻", "e", 1),
    node([8.6, 0.75], "ionised", 1, "muted"),
    box([8.6, 1.75], 1.2, "H₂O", 2, "muted", 0.55),
    arrow([8.6, 2.05], [8.6, 2.65], 2),
    text([7.95, 1.75], "O₂ + H⁺", "w", 2),
    text([8.3, 5.95], "energy to ATP, NADPH₂", "w", 3, "good"),
  ],
);

/** "Photolysis and products" (Fig. 12.6): the thylakoid membrane, from water at PS-II to NADPH2 at PS-I and ATP at ATP synthase. */
export const thylakoidMembrane = plain(
  "The thylakoid membrane between the stroma (pH high) above and the lumen (pH low) below: at PS-II water is split into oxygen, protons and electrons; electrons pass through PQ, the cytochrome b6f complex, which pumps protons into the lumen, and plastocyanin to PS-I, which reduces NADP+ to NADPH2; protons flow back through ATP synthase (F0 in the membrane, F1 in the stroma), making ATP from ADP",
  10, 6.6,
  [
    { kind: "area", points: [[0.1, 2.8], [9.9, 2.8], [9.9, 3.6], [0.1, 3.6]], tone: "good" },
    text([0.2, 6.2], "stroma (pH high)", "e"),
    text([0.2, 0.4], "lumen (pH low)", "e"),
    box([1.3, 3.2], 1.3, "PS-II", undefined, undefined, 1.2),
    box([2.6, 3.2], 0.8, "PQ", undefined, undefined, 0.55),
    box([4.0, 3.2], 1.75, "Cyt b₆f", undefined, undefined, 1.2),
    box([5.0, 2.2], 0.8, "PC", undefined, undefined, 0.5),
    box([6.6, 3.2], 1.3, "PS-I", undefined, undefined, 1.2),
    box([8.6, 3.2], 0.9, "F₀", undefined, "muted", 1.0),
    box([8.6, 4.2], 1.1, "F₁", undefined, "muted", 0.75),
    text([8.4, 2.0], "ATP synthase", "w"),
    arrow([1.0, 1.5], [1.1, 2.55], 1),
    text([1.0, 1.5], "H₂O", "s", 1, "accent"),
    text([1.7, 1.9], "O₂ + H⁺", "e", 1),
    arrow([1.95, 3.2], [2.2, 3.2], 1),
    arrow([3.0, 3.2], [3.12, 3.2], 1),
    arrow([4.5, 2.6], [4.65, 2.45], 1),
    arrow([5.4, 2.3], [6.0, 2.6], 1),
    arrow([3.6, 4.6], [3.6, 2.15], 1, "bad"),
    text([3.6, 4.6], "H⁺", "n", 1, "bad"),
    arrow([6.6, 3.8], [6.6, 4.9], 2),
    text([6.6, 4.9], "NADP⁺ → NADPH₂", "n", 2, "accent"),
    arrow([8.6, 1.0], [8.6, 2.65], 3, "bad"),
    text([8.6, 1.0], "H⁺", "s", 3, "bad"),
    arrow([8.6, 4.6], [8.6, 5.85], 3, "good"),
    text([8.6, 5.9], "ADP + Pi → ATP", "n", 3, "good"),
  ],
);

// ---- C04 ----------------------------------------------------------------------------------------------------

/** "Cyclic flow" (Fig. 12.7): an electron leaves PS-I and comes back through FRS, ferredoxin, the cytochromes and plastocyanin. */
export const cyclicFlow = plain(
  "Cyclic photophosphorylation: light energy lifts an electron from PS-I to FRS; it passes to ferredoxin, cytochrome b6, cytochrome f and plastocyanin and back to PS-I; ATP is made from ADP and Pi at two points on the way; no water is split and no oxygen is given out",
  10, 6.6,
  [
    box([6.5, 0.9], 1.3, "PS-I"),
    arrow([8.5, 0.9], [7.25, 0.9], undefined, "good"),
    text([8.5, 0.9], "light", "e", undefined, "good"),
    arrow([6.5, 1.25], [6.5, 5.6]),
    text([6.5, 3.4], "e⁻", "e"),
    box([6.5, 5.9], 1.1, "FRS", undefined, undefined, 0.55),
    arrow([5.95, 5.9], [4.85, 5.9]),
    box([3.6, 5.9], 2.45, "ferredoxin", undefined, undefined, 0.55),
    arrow([3.2, 5.6], [2.4, 4.8]),
    box([2.0, 4.5], 3.0, "cytochrome b₆", undefined, undefined, 0.55),
    arrow([2.0, 4.2], [2.0, 3.4]),
    box([2.0, 3.1], 2.9, "cytochrome f", undefined, undefined, 0.55),
    arrow([2.2, 2.8], [2.4, 2.0]),
    box([2.6, 1.7], 2.85, "plastocyanin", undefined, undefined, 0.55),
    arrow([4.05, 1.6], [5.85, 1.0]),
    arrow([3.0, 5.25], [3.9, 5.25], 3, "good"),
    text([3.9, 5.25], "ATP", "e", 3, "good"),
    arrow([2.1, 3.8], [3.9, 3.8], 3, "good"),
    text([3.9, 3.8], "ATP", "e", 3, "good"),
    text([9.9, 4.2], "no H₂O split", "w", 2, "bad"),
    text([9.9, 3.6], "no O₂", "w", 2, "bad"),
  ],
);

// ---- C05 ----------------------------------------------------------------------------------------------------

/** "Three phases" (Fig. 12.10): the Calvin cycle with its molecule counts for 6 CO2. */
export const calvinCycle = plain(
  "The Calvin cycle for 6 CO2: RuBisCO joins 6 CO2 to 6 RuBP, giving 6 unstable 6-carbon compounds that split into 12 3-PGA (carboxylation); 12 ATP and 12 NADPH2 reduce them through 12 1,3-diPGA to 12 3-PGAL (reduction), of which 2 go to glucose; the other 10 pass through 5-, 4- and 7-carbon sugar phosphates to 6 RuMP, and 6 ATP turn these into 6 RuBP (regeneration)",
  10, 8,
  [
    node([1.4, 6.5], "6 RuBP"),
    arrow([2.2, 6.5], [6.5, 6.5], 1),
    arrow([4.3, 7.45], [4.3, 6.6], 1),
    text([4.3, 7.45], "6 CO₂", "e", 1, "accent"),
    text([4.3, 6.9], "RuBisCO", "e", 1),
    node([8.0, 6.5], "6 unstable 6C", 1),
    arrow([8.4, 6.25], [8.4, 5.3], 1),
    node([8.3, 5.0], "12 3-PGA", 1),
    box([5.0, 5.1], 3.1, "carboxylation", 1, "accent"),
    arrow([8.4, 4.7], [8.4, 3.6], 2),
    text([8.2, 4.15], "12 ATP → 12 ADP", "w", 2),
    node([8.2, 3.3], "12 1,3-diPGA", 2),
    arrow([8.2, 3.0], [7.6, 1.9], 2),
    text([7.75, 2.45], "12 NADPH₂ → 12 NADP⁺", "w", 2),
    node([7.4, 1.6], "12 3-PGAL", 2),
    arrow([7.4, 1.3], [7.4, 0.5], 2, "good"),
    text([7.4, 0.5], "2 → glucose", "e", 2, "good"),
    box([5.4, 3.3], 2.3, "reduction", 2, "accent"),
    arrow([6.4, 1.6], [3.6, 1.6], 3),
    node([2.6, 1.6], "10 3-PGAL", 3),
    arrow([2.4, 1.9], [1.9, 3.0], 3),
    node([1.9, 3.3], "sugar phosphates", 3),
    arrow([1.4, 3.6], [1.4, 4.7], 3),
    node([1.4, 5.0], "6 RuMP", 3),
    arrow([1.4, 5.3], [1.4, 6.2], 3),
    text([1.6, 5.75], "6 ATP → 6 ADP", "e", 3),
    box([3.2, 4.3], 3.0, "regeneration", 3, "accent"),
  ],
);

// ---- C06 ----------------------------------------------------------------------------------------------------

const organelle = (y0: number, y1: number, name: string, step?: number): FigureElement[] => [
  { kind: "area", points: [[0.1, y0], [9.9, y0], [9.9, y1], [0.1, y1]], tone: "muted", ...(step && { step }) },
  text([9.8, y1 - 0.3], name, "w", step, "accent"),
];

/** "What happens" (Fig. 12.11): photorespiration through the chloroplast, the peroxisome and the mitochondrion. */
export const photorespiration = plain(
  "Photorespiration in three organelles: in the chloroplast RuBP takes up oxygen, giving PGA, which goes to the Calvin cycle, and phosphoglycolate, which becomes glycolate; in the peroxisome glycolate and oxygen give glyoxylate and hydrogen peroxide, then glycine; in the mitochondrion two glycines give serine, carbon dioxide and ammonia; serine returns to the peroxisome as glycerate, and glycerate to the chloroplast as PGA",
  10, 8.4,
  [
    ...organelle(5.7, 8.3, "Chloroplast"),
    ...organelle(3.0, 5.5, "Peroxisome", 2),
    ...organelle(0.1, 2.8, "Mitochondrion", 2),
    node([5.6, 7.95], "RuBP + O₂", 1),
    arrow([5.6, 7.7], [5.6, 7.25], 1),
    text([5.7, 7.5], "oxygenation", "e", 1),
    node([5.6, 6.95], "PGA (3C) + phosphoglycolate (2C)", 1),
    arrow([2.5, 7.15], [2.1, 7.7], 1),
    node([1.6, 7.95], "Calvin cycle", 1),
    arrow([6.4, 6.7], [6.4, 6.25], 1),
    node([6.4, 6.0], "glycolate (2C)", 1),
    arrow([6.4, 5.75], [6.4, 5.15], 2),
    node([6.4, 4.9], "glycolate + O₂", 2),
    arrow([6.4, 4.65], [6.4, 4.35], 2),
    node([6.4, 4.1], "glyoxylate + H₂O₂", 2),
    arrow([6.4, 3.85], [6.4, 3.55], 2),
    node([6.4, 3.3], "glycine (2C)", 2),
    arrow([6.4, 3.05], [6.0, 2.15], 2),
    node([5.2, 1.9], "glycine + glycine", 2),
    arrow([3.35, 1.9], [2.65, 1.9], 2),
    node([1.9, 1.9], "serine (3C)", 2),
    arrow([1.9, 2.15], [1.9, 3.15], 2),
    node([1.9, 3.4], "serine (3C)", 2),
    arrow([1.9, 3.65], [1.9, 4.55], 2),
    node([1.9, 4.8], "glycerate (3C)", 2),
    arrow([1.9, 5.05], [1.9, 5.75], 2),
    node([1.9, 6.0], "glycerate → PGA", 2),
    arrow([1.4, 6.25], [1.4, 7.7], 2),
    arrow([5.2, 1.65], [5.2, 1.05], 3, "bad"),
    node([5.2, 0.8], "CO₂ + NH₃ released", 3, "bad"),
  ],
);

// ---- C07 ----------------------------------------------------------------------------------------------------

/** "Hatch-Slack pathway" (Fig. 12.13): fixation in the mesophyll, release of CO2 in the bundle sheath, PEP regenerated. */
export const c4Pathway = plain(
  "The C4 pathway in two cells: in the mesophyll cell PEP carboxylase joins carbon dioxide to PEP, giving oxaloacetic acid, which malate dehydrogenase reduces with NADPH2 to malic acid; malic acid moves to the bundle sheath cell, where malic enzyme gives carbon dioxide for the Calvin cycle and pyruvic acid; pyruvic acid returns, and pyruvate phosphate dikinase regenerates PEP using ATP, which becomes AMP",
  10, 7.6,
  [
    { kind: "area", points: [[0.1, 3.6], [9.9, 3.6], [9.9, 7.5], [0.1, 7.5]], tone: "muted" },
    text([9.8, 7.1], "Mesophyll cell", "w", undefined, "accent"),
    { kind: "area", points: [[0.1, 0.1], [9.9, 0.1], [9.9, 3.3], [0.1, 3.3]], tone: "good" },
    text([9.8, 0.4], "Bundle sheath cell", "w", undefined, "accent"),
    box([1.6, 5.6], 1.3, "PEP"),
    box([4.6, 5.6], 1.3, "OAA"),
    box([8.1, 5.6], 2.4, "malic acid"),
    arrow([3.1, 6.9], [3.1, 5.75], 1),
    text([3.1, 6.9], "CO₂", "n", 1, "accent"),
    arrow([2.3, 5.6], [3.9, 5.6], 1),
    text([3.1, 5.3], "PEPCO", "s", 1),
    arrow([5.3, 5.6], [6.85, 5.6], 1),
    text([6.1, 5.75], "NADPH₂ → NADP⁺", "n", 1),
    text([6.0, 5.3], "malate dehydrogenase", "s", 1),
    arrow([8.1, 5.25], [8.1, 2.75], 2),
    box([8.1, 2.4], 2.4, "malic acid", 2),
    arrow([6.85, 2.4], [5.45, 2.4], 2),
    text([6.0, 2.55], "NADP⁺ → NADPH₂", "n", 2),
    text([6.0, 2.1], "malic enzyme", "s", 2),
    box([3.9, 2.4], 3.0, "pyruvic acid", 2),
    arrow([8.1, 2.05], [8.1, 1.3], 2, "good"),
    text([8.2, 1.7], "CO₂", "e", 2, "good"),
    box([8.1, 0.95], 2.8, "Calvin cycle", 2, "good"),
    arrow([2.6, 2.75], [1.7, 5.25], 3),
    text([2.0, 4.4], "ATP → AMP", "e", 3, "good"),
    text([2.2, 3.85], "pyruvate phosphate dikinase", "e", 3),
  ],
);

/** "Kranz anatomy and cost" (Fig. 12.12): part of a C4 leaf in cross section. */
const ring = (cx: number, cy: number, n: number, r: number, cr: number, tone: Tone): FigureElement[] =>
  Array.from({ length: n }, (_, k): FigureElement => {
    const a = (2 * Math.PI * k) / n;
    return { kind: "circle", centre: [Math.round((cx + r * Math.cos(a)) * 100) / 100, Math.round((cy + r * Math.sin(a)) * 100) / 100], r: cr, tone };
  });
const bundle = (cx: number, cy: number): FigureElement[] => [
  { kind: "circle", centre: [cx, cy], r: 0.55, tone: "muted" },
  ...ring(cx, cy, 8, 0.95, 0.32, "good"),
  ...ring(cx, cy, 12, 1.6, 0.27, "accent"),
];
const cells = (y: number, skip?: number): FigureElement[] =>
  Array.from({ length: 12 }, (_, k) => k).filter((k) => k !== skip).map((k): FigureElement => box([0.6 + 0.8 * k, y], 0.78, undefined, undefined, "muted", 0.5));
export const kranzAnatomy = plain(
  "Part of a cross section of a C4 leaf: upper and lower epidermis; two vascular bundles, each ringed by large bundle sheath cells, with a ring of mesophyll cells around them; an air space above a stoma in the lower epidermis",
  10, 7,
  [
    ...cells(5.6),
    ...cells(1.2, 6),
    { kind: "circle", centre: [5.15, 1.2], r: 0.15, tone: "good" },
    { kind: "circle", centre: [5.65, 1.2], r: 0.15, tone: "good" },
    ...bundle(3.0, 3.45),
    ...bundle(7.4, 3.45),
    line([1.2, 6.25], [1.2, 5.85]),
    text([1.2, 6.25], "epidermis"),
    line([4.3, 6.25], [3.73, 4.06], 1),
    text([4.3, 6.25], "bundle sheath", "n", 1, "good"),
    line([7.9, 6.25], [8.2, 4.84], 1),
    text([7.9, 6.25], "mesophyll", "n", 1, "accent"),
    line([3.0, 0.75], [3.0, 2.9]),
    text([3.0, 0.15], "vascular bundle"),
    line([6.0, 0.75], [5.4, 2.2]),
    text([7.4, 0.15], "air space under stoma"),
  ],
);
