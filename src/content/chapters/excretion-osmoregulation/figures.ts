import type { Figure, FigureElement, Pt } from "../../types.ts";
import { BALBHARATI_XI_BIO } from "../../../figures/book.ts";

/**
 * Own drawings for Excretion and Osmoregulation (Balbharati Std XI Biology, chapter 15): flowcharts, feedback loops,
 * schematics and tables, with the book's terms. Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, tone?: Tone, step?: number, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...(tone && { tone }), ...st(step) });
const frame = (at: Pt, w: number, h: number, tone: Tone = "muted", step?: number): FigureElement => ({ kind: "box", at, w, h, tone, ...st(step) });
const arrow = (from: Pt, to: Pt, tone?: Tone, step?: number): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...st(step) });
const line = (from: Pt, to: Pt, tone: Tone = "muted", step?: number, dashed?: boolean): FigureElement => ({ kind: "segment", from, to, tone, ...st(step), ...(dashed && { dashed }) });
const text = (at: Pt, label: string, labelAt: At = "n", tone: Tone = "muted", step?: number): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });
const dot = (at: Pt, tone?: Tone, step?: number, label?: string, labelAt?: At): FigureElement => ({ kind: "point", at, ...(label && { label, labelAt }), ...(tone && { tone }), ...st(step) });
const rect = (x0: number, y0: number, x1: number, y1: number, tone?: Tone, step?: number): FigureElement => ({
  kind: "area",
  points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]],
  ...(tone && { tone }),
  ...st(step),
});
const ell = (centre: Pt, rx: number, ry: number, tone?: Tone, step?: number, dashed?: boolean): FigureElement => ({ kind: "ellipse", centre, rx, ry, ...(tone && { tone }), ...st(step), ...(dashed && { dashed }) });
const r2 = (v: number) => Math.round(v * 100) / 100;
/** Width of a one-line label (8.5 px a character in a 400 px frame) plus the label's 9 px gap from its anchor. */
const textW = (s: string) => r2(s.length * 0.2125);
/** A red box around a label written with `text(at, s, "e")` or `"w"`, shown from `step`. */
const ring = (at: Pt, s: string, side: "e" | "w", step: number): FigureElement => {
  const w = textW(s);
  const cx = side === "e" ? at[0] + 0.225 + w / 2 : at[0] - 0.225 - w / 2;
  return frame([r2(cx), at[1]], r2(w + 0.2), 0.6, "bad", step);
};

// ---- C01 Nitrogenous wastes --------------------------------------------------------------------------------

/** Idea slide: deamination gives ammonia; the wastes in order of falling toxicity and water, rising energy cost. */
export const nitrogenScale: Figure = {
  alt: "Deamination of extra amino acids gives toxic ammonia. Below, the nitrogenous wastes in a row: ammonia, urea and uric acid, with guanine set apart. Under the first three, one arrow says they get less toxic and need less water from ammonia to uric acid, and a second says they cost more energy to make",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.8] },
  elements: [
    box([3.1, 4.3], 5.8, "Deamination of amino acids", "muted", 1),
    arrow([6.05, 4.3], [6.95, 4.3], "bad", 1),
    box([8.45, 4.3], 2.9, "Ammonia", "bad", 1),
    box([1.4, 2.9], 2.3, "Ammonia", "bad", 2),
    box([4.0, 2.9], 2.3, "Urea", "accent", 2),
    box([6.6, 2.9], 2.3, "Uric acid", "good", 2),
    box([9.0, 2.9], 1.8, "Guanine", "muted", 2),
    arrow([0.25, 1.8], [7.75, 1.8], "good", 3),
    text([4.0, 1.8], "less toxic, less water", "n", "good", 3),
    arrow([0.25, 0.5], [7.75, 0.5], "bad", 3),
    text([4.0, 0.5], "more energy to make", "n", "bad", 3),
  ],
};

/** Formal "Excretory modes": a table of the three modes, the water each needs per gram, and the animals. */
export const excretoryModes: Figure = {
  alt: "A table of excretory modes. Ammonotelic: 300 to 500 ml of water per gram, tadpoles through skin and gills. Ureotelic: 50 ml, mammals, sharks and adult frogs. Uricotelic: 5 to 10 ml, birds and desert snakes. Uric acid costs the most energy",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    box([1.305, 3.95], 2.55, "Mode", "muted"),
    box([3.805, 3.95], 2.35, "Water/g", "muted"),
    box([7.505, 3.95], 4.95, "Animals", "muted"),
    box([1.305, 3.15], 2.55, "Ammonotelic", "bad", 1),
    box([3.805, 3.15], 2.35, "300–500 ml", "bad", 1),
    box([7.505, 3.15], 4.95, "tadpoles: skin, gills", "bad", 1),
    box([1.305, 2.2], 2.55, "Ureotelic", "accent", 2, 0.95),
    box([3.805, 2.2], 2.35, "50 ml", "accent", 2, 0.95),
    frame([7.505, 2.2], 4.95, 0.95, "accent", 2),
    text([7.505, 2.08], "mammals, sharks,", "n", "accent", 2),
    text([7.505, 1.63], "adult frogs", "n", "accent", 2),
    box([1.305, 1.25], 2.55, "Uricotelic", "good", 3),
    box([3.805, 1.25], 2.35, "5–10 ml", "good", 3),
    box([7.505, 1.25], 4.95, "birds, desert snakes", "good", 3),
    text([5.0, 0.15], "uric acid costs the most energy", "n", "good", 3),
  ],
};

/** Formal "Urea, guanine and organs": the ornithine cycle in the liver, guanine in spiders, excretory organs. */
export const ureaOrgans: Figure = {
  alt: "Ammonia goes to the liver's ornithine cycle and comes out as urea, using 3 ATP per urea. A spider excretes guanine: it is guanotelic. Excretory organs: earthworm, metanephridia; flatworm, protonephridia with flame cells; cockroach, Malpighian tubules; crab, green glands",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 6.15] },
  elements: [
    box([1.2, 5.7], 2.2, "Ammonia", "bad", 1),
    arrow([2.35, 5.7], [2.85, 5.7], "muted", 1),
    box([5.4, 5.7], 5.0, "Liver: ornithine cycle", "accent", 1),
    arrow([7.95, 5.7], [8.45, 5.7], "muted", 1),
    box([9.2, 5.7], 1.4, "Urea", "accent", 1),
    text([5.4, 4.7], "uses 3 ATP per urea", "n", "accent", 1),
    box([5.0, 4.0], 9.8, "Spider: guanine (guanotelic)", "muted", 2),
    box([5.0, 3.0], 9.8, "Earthworm: metanephridia", "good", 3),
    box([5.0, 2.25], 9.8, "Flatworm: protonephridia (flame cells)", "good", 3),
    box([5.0, 1.5], 9.8, "Cockroach: Malpighian tubules", "good", 3),
    box([5.0, 0.75], 9.8, "Crab: green glands", "good", 3),
  ],
};

/** Worked: water needed to remove 1 g of each waste, as bars; uric acid's sliver singled out. */
export const waterPerGram: Figure = {
  alt: "Bars of the water needed to remove 1 gram of nitrogen waste: ammonia 300 to 500 ml, a long bar; urea about 50 ml, a short bar; uric acid 5 to 10 ml, a sliver. The uric acid row is boxed: the desert snake excretes uric acid",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 3.6] },
  elements: [
    text([5.0, 3.05], "water to remove 1 g", "n", "muted"),
    text([2.35, 2.4], "Ammonia", "w", "bad"),
    rect(2.5, 2.18, 6.9, 2.62, "bad"),
    text([6.9, 2.4], "300–500 ml", "e", "bad"),
    text([2.35, 1.6], "Urea", "w", "accent"),
    rect(2.5, 1.38, 3.15, 1.82, "accent"),
    text([3.15, 1.6], "50 ml", "e", "accent"),
    text([2.35, 0.8], "Uric acid", "w", "good"),
    rect(2.5, 0.58, 2.6, 1.02, "good"),
    text([2.6, 0.8], "5–10 ml", "e", "good"),
    frame([5.0, 0.8], 9.8, 0.66, "good", 2),
    text([5.4, 0.8], "desert snake", "e", "good", 2),
  ],
};

// ---- C02 Human excretory system ----------------------------------------------------------------------------

// Fig. 15.4 is an unlabelled "label the diagram" exercise: the crop keeps its leader lines and we write the labels.
const US = 4.6 / 531; // units per pixel of urinary-system.webp (531 x 724), drawn 4.6 wide from x = 2.8
const usAt = (px: number, py: number): Pt => [r2(2.8 + px * US), r2(6.4 - py * US)];
const usLabels: [Pt, string, "e" | "w" | "se", number?][] = [
  [usAt(72, 65), "Vena cava", "w"],
  [usAt(0, 197), "Renal pelvis", "w"],
  [usAt(18, 300), "Medulla", "w", 2],
  [usAt(55, 366), "Cortex", "w", 2],
  [usAt(407, 41), "Adrenal gland", "e"],
  [usAt(473, 92), "Renal artery", "e"],
  [usAt(526, 207), "Renal vein", "e"],
  [usAt(484, 308), "Kidney", "e", 1],
  [usAt(431, 353), "Dorsal aorta", "se"],
  [usAt(436, 454), "Ureter", "e", 1],
  [usAt(424, 594), "Urinary bladder", "e", 1],
  [usAt(432, 702), "Urethra", "e", 1],
];

/** Idea slide: the book's urinary system (Fig. 15.4), its leader lines labelled; system parts, then cortex and medulla. */
export const urinarySystem: Figure = {
  alt: "The textbook's human excretory system, labelled here: two kidneys with an adrenal gland on top, the left one cut open to show cortex, medulla and renal pelvis; renal artery from the dorsal aorta and renal vein to the vena cava; a ureter from each kidney to the urinary bladder, and the urethra below it",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.5] },
  credit: { text: `${BALBHARATI_XI_BIO}, Fig. 15.4`, from: "textbook" },
  elements: [
    { kind: "image", src: "/figures/excretion-osmoregulation/urinary-system.webp", at: [2.8, 6.4], w: 4.6, h: r2(724 * US) },
    ...usLabels.map(([at, s, side]) => text(at, s, side, "muted")),
    ...usLabels.flatMap(([at, s, side, step]) => (step && side !== "se" ? [ring(at, s, side, step)] : [])),
  ],
};

const peritoneum: Pt[] = [[1.6, 2.2], [1.5, 3.0], [2.2, 4.0], [4.0, 4.45], [5.8, 4.0], [6.5, 3.0], [6.4, 2.2], [5.5, 2.05], [4.0, 2.3], [2.5, 2.05], [1.6, 2.2]];

/** Worked: a cross-section of the abdomen; the kidneys sit behind the peritoneum, in their renal fascia. */
export const retroperitoneal: Figure = {
  alt: "A cross-section of the abdomen, front at the top and back at the bottom. The peritoneum lines the abdominal cavity. Behind it, on either side of a vertebra near the back, lie the two kidneys, each wrapped in renal fascia",
  axes: "none",
  view: { x: [0, 10], y: [-0.7, 5.5] },
  elements: [
    ell([4.0, 2.6], 3.0, 2.2, "muted"),
    { kind: "circle", centre: [4.0, 1.25], r: 0.5, tone: "muted" },
    text([4.0, 4.95], "front", "n", "muted", 1),
    text([4.0, -0.1], "back", "s", "muted", 1),
    { kind: "curve", points: peritoneum, tone: "good" },
    text([4.0, 3.0], "abdominal cavity", "n", "good"),
    ell([2.6, 1.45], 0.6, 0.42, "accent", 2),
    ell([5.4, 1.45], 0.6, 0.42, "accent", 2),
    ell([2.6, 1.45], 0.8, 0.58, "muted", 2, true),
    ell([5.4, 1.45], 0.8, 0.58, "muted", 2, true),
    line([5.8, 4.0], [6.95, 4.3], "good", 2),
    text([7.0, 4.3], "peritoneum", "e", "good", 2),
    line([6.0, 1.45], [6.95, 1.9], "accent", 2),
    text([7.0, 1.9], "kidney", "e", "accent", 2),
    line([5.9, 1.05], [6.95, 0.9], "muted", 2),
    text([7.0, 0.9], "renal fascia", "e", "muted", 2),
    line([4.3, 0.85], [6.95, -0.1], "muted"),
    text([7.0, -0.1], "vertebra", "e", "muted"),
  ],
};

// ---- C03 Urine formation -----------------------------------------------------------------------------------

/** Idea slide: blood above, tubular fluid below; filtration, reabsorption and secretion as arrows between them. */
export const urineSteps: Figure = {
  alt: "Two bands: blood in the glomerulus and capillaries above, tubular fluid below. Filtration moves fluid down from blood into the tubule at the capsule; reabsorption moves it up from the tubule into blood at the PCT; secretion moves wastes down from blood into the tubule at the DCT. Urine leaves at the end",
  axes: "none",
  view: { x: [0, 10], y: [0.1, 4.6] },
  elements: [
    { ...rect(0.3, 3.7, 9.4, 4.3, "bad"), label: "blood (glomerulus, capillaries)" },
    { ...rect(0.3, 1.5, 9.4, 2.1, "accent"), label: "tubular fluid" },
    arrow([1.3, 3.65], [1.3, 2.15], "accent", 1),
    text([1.35, 2.9], "filtration", "e", "accent", 1),
    arrow([4.2, 2.15], [4.2, 3.65], "good", 2),
    text([4.25, 2.9], "reabsorption", "e", "good", 2),
    arrow([7.6, 3.65], [7.6, 2.15], "bad", 3),
    text([7.65, 2.9], "secretion", "e", "bad", 3),
    text([1.3, 1.5], "capsule", "s", "muted"),
    text([4.2, 1.5], "PCT", "s", "muted"),
    text([5.9, 1.5], "loop", "s", "muted"),
    text([7.6, 1.5], "DCT", "s", "muted"),
    arrow([9.15, 1.45], [9.15, 0.4], "accent"),
    text([9.05, 0.6], "urine", "w", "accent"),
  ],
};

/** Formal "Reabsorption and secretion": what each part of the tubule moves to or from the blood. */
export const reabsorptionSites: Figure = {
  alt: "Tubule parts beside a blood capillary. The PCT sends glucose, amino acids, vitamin C and ions into the blood; the loop of Henle sends water and NaCl; the DCT and collecting duct take creatinine, K+ and H+ from the blood into the tubule",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.75] },
  elements: [
    text([1.9, 4.15], "tubule", "n", "muted"),
    text([4.8, 4.15], "blood", "n", "bad"),
    rect(4.6, 0.25, 5.0, 4.0, "bad"),
    box([1.9, 3.5], 3.6, "PCT", "good", 1),
    arrow([3.75, 3.5], [4.55, 3.5], "good", 1),
    text([5.1, 3.72], "glucose, amino acids,", "e", "good", 1),
    text([5.1, 3.28], "vitamin C, ions", "e", "good", 1),
    box([1.9, 2.5], 3.6, "Loop of Henle", "good", 2),
    arrow([3.75, 2.5], [4.55, 2.5], "good", 2),
    text([5.1, 2.5], "water, NaCl", "e", "good", 2),
    box([1.9, 1.5], 3.6, "DCT", "bad", 3),
    box([1.9, 0.7], 3.6, "Collecting duct", "bad", 3),
    arrow([4.55, 1.5], [3.75, 1.5], "bad", 3),
    arrow([4.55, 0.7], [3.75, 0.7], "bad", 3),
    text([5.1, 1.1], "creatinine, K⁺, H⁺", "e", "bad", 3),
  ],
};

/** Worked: the pressures at the glomerulus; GHP 55 out, 30 and 15 back, net 10 mm Hg. */
export const efpBalance: Figure = {
  alt: "The glomerulus on the left and the capsular space on the right. Glomerular hydrostatic pressure, 55 mm Hg, pushes fluid out into the capsule; colloidal osmotic pressure, 30, and capsular pressure, 15, push back. The effective filtration pressure is 55 minus 45, 10 mm Hg",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.8] },
  elements: [
    box([1.6, 2.2], 2.8, "Glomerulus", "bad", undefined, 2.8),
    box([8.25, 2.2], 3.3, "Capsular space", "accent", undefined, 2.8),
    arrow([3.1, 3.3], [6.5, 3.3], "bad"),
    text([4.8, 3.3], "GHP 55", "n", "bad"),
    arrow([6.5, 2.2], [3.1, 2.2], "accent", 1),
    text([4.8, 2.2], "osmotic 30", "n", "accent", 1),
    arrow([6.5, 1.1], [3.1, 1.1], "accent", 1),
    text([4.8, 1.1], "capsular 15", "n", "accent", 1),
    text([5.0, 0.05], "EFP = 55 − (30 + 15) = 10 mm Hg", "n", "good", 2),
  ],
};

// ---- C04 Concentration and composition of urine -----------------------------------------------------------

/** Idea slide: the salty medulla built by the loop of Henle; ADH lets water leave the collecting duct. */
export const medullaADH: Figure = {
  alt: "The kidney medulla gets saltier with depth: 300 mOsmol per litre at the cortex, then 600, 900 and 1200 deep in the medulla, a gradient the loop of Henle builds. A collecting duct runs down through it; with ADH, water leaves the duct into the salty medulla, so a small volume of concentrated urine comes out",
  axes: "none",
  view: { x: [0, 10], y: [-0.4, 5.5] },
  elements: [
    rect(0.2, 0.4, 6.0, 4.0, "accent", 1),
    rect(0.2, 0.4, 6.0, 2.8, "accent", 1),
    rect(0.2, 0.4, 6.0, 1.6, "accent", 1),
    text([0.2, 4.4], "300 mOsmol/L", "e", "muted", 1),
    text([0.2, 3.4], "600", "e", "accent", 1),
    text([0.2, 2.2], "900", "e", "accent", 1),
    text([0.2, 1.0], "1200", "e", "accent", 1),
    text([6.2, 2.8], "loop of Henle", "e", "accent", 1),
    text([6.2, 2.35], "makes it salty", "e", "accent", 1),
    line([3.7, 4.8], [3.7, 0.6], "muted", 2),
    line([4.3, 4.8], [4.3, 0.6], "muted", 2),
    text([4.0, 4.85], "collecting duct", "n", "muted", 2),
    text([4.4, 4.45], "ADH: water leaves", "e", "good", 2),
    ...[3.4, 2.2, 1.0].flatMap((y): FigureElement[] => [arrow([3.65, y], [2.9, y], "good", 2), arrow([4.35, y], [5.1, y], "good", 2)]),
    text([2.85, 3.4], "H₂O", "w", "good", 2),
    arrow([4.0, 0.7], [4.0, -0.2], "good", 3),
    text([4.35, -0.1], "less urine, concentrated", "e", "good", 3),
  ],
};

/** Formal "Loop of Henle and ADH": water out of the descending limb, Na⁺ Cl⁻ out of the ascending, ADH at the duct. */
export const countercurrent: Figure = {
  alt: "A loop of Henle and a collecting duct, tissue fluid 300 at the top and 1200 deep in the medulla. Water leaves the thin descending limb; Na+ and Cl- are pumped out of the thick ascending limb, which lets no water out, so the fluid at its top is hypotonic. With ADH, water leaves the collecting duct and concentrated urine flows out",
  axes: "none",
  view: { x: [0, 10], y: [-0.7, 5.4] },
  elements: [
    text([0.1, 4.6], "300 mOsmol/L", "e", "muted"),
    text([0.1, 0.4], "1200", "e", "muted"),
    line([2.6, 4.2], [2.6, 1.0], "accent"),
    line([3.0, 4.2], [3.0, 1.0], "accent"),
    { kind: "arc", centre: [3.6, 1.0], r: 1.0, from: 180, to: 360, tone: "accent" },
    { kind: "arc", centre: [3.5, 1.0], r: 0.5, from: 180, to: 360, tone: "accent" },
    rect(4.0, 1.0, 4.12, 4.2, "accent"),
    rect(4.48, 1.0, 4.6, 4.2, "accent"),
    arrow([2.8, 3.9], [2.8, 1.3], "muted"),
    arrow([4.3, 1.3], [4.3, 3.9], "muted"),
    text([2.5, 4.0], "descending", "w", "accent"),
    text([4.7, 4.0], "ascending", "e", "accent"),
    arrow([2.55, 3.0], [1.7, 3.0], "good", 1),
    arrow([2.55, 2.0], [1.7, 2.0], "good", 1),
    text([1.65, 2.5], "H₂O", "w", "good", 1),
    arrow([4.65, 3.0], [5.5, 3.0], "bad", 2),
    arrow([4.65, 2.0], [5.5, 2.0], "bad", 2),
    text([4.7, 3.45], "Na⁺, Cl⁻", "e", "bad", 2),
    text([4.7, 1.5], "no water out", "e", "bad", 2),
    text([4.3, 4.25], "hypotonic", "n", "bad", 2),
    line([7.4, 4.6], [7.4, 0.0], "muted"),
    line([7.9, 4.6], [7.9, 0.0], "muted"),
    arrow([7.65, 4.3], [7.65, 0.4], "muted"),
    text([7.65, 4.7], "collecting duct", "n", "muted"),
    text([7.95, 3.6], "ADH", "e", "good", 3),
    arrow([7.95, 2.6], [8.8, 2.6], "good", 3),
    arrow([7.95, 1.4], [8.8, 1.4], "good", 3),
    text([8.85, 2.0], "H₂O", "e", "good", 3),
    text([7.65, 0.0], "concentrated urine", "s", "good", 3),
  ],
};

const cylinder = (x: number, step?: number): FigureElement[] => [line([x - 0.6, 4.0], [x - 0.6, 2.0], "muted", step), line([x - 0.6, 2.0], [x + 0.6, 2.0], "muted", step), line([x + 0.6, 2.0], [x + 0.6, 4.0], "muted", step)];

/** Formal "Urine and its colour": with ADH a little concentrated urine, without it a lot of dilute urine. */
export const adhUrine: Figure = {
  alt: "Two measuring cylinders. With ADH: a small volume of deeply coloured, concentrated urine with a high specific gravity. Without ADH: a large volume of pale, dilute urine, as in diabetes insipidus. Below: urine is pale yellow from urochrome, from haemoglobin breakdown; urea and uric acid are colourless",
  axes: "none",
  view: { x: [0, 10], y: [-0.7, 5.0] },
  elements: [
    box([2.5, 4.6], 4.6, "With ADH", "accent", 1),
    ...cylinder(2.5),
    rect(1.95, 2.0, 3.05, 2.5, "accent", 1),
    rect(1.95, 2.0, 3.05, 2.5, "accent", 1),
    text([2.5, 1.35], "small, concentrated", "n", "accent", 1),
    text([2.5, 0.9], "high sp. gravity", "n", "accent", 1),
    box([7.5, 4.6], 4.6, "Without ADH", "muted", 2),
    ...cylinder(7.5, 2),
    rect(6.95, 2.0, 8.05, 3.8, "accent", 2),
    text([7.5, 1.35], "large, dilute", "n", "muted", 2),
    text([7.5, 0.9], "diabetes insipidus", "n", "bad", 2),
    box([5.0, 0.35], 9.6, "pale yellow: urochrome, from haemoglobin", "accent", 3, 0.55),
    text([5.0, -0.65], "urea and uric acid are colourless", "n", "muted", 3),
  ],
};

const SOLUTE_DILUTE: Pt[] = [[1.1, 2.6], [2.1, 2.8], [3.1, 2.5], [1.5, 1.7], [2.6, 1.9], [1.0, 0.9], [2.1, 1.0], [3.1, 1.1]];
const SOLUTE_DENSE: Pt[] = [[6.9, 0.7], [7.5, 0.7], [8.1, 0.7], [8.6, 0.7], [6.9, 1.2], [7.5, 1.2], [8.1, 1.2], [8.6, 1.2]];

/** Worked: ADH takes water back; the same solutes end up in less water. */
export const specificGravity: Figure = {
  alt: "Left: a tall column of dilute tubular fluid with eight solute dots spread through it. An arrow labelled ADH, water out, leads to the right: a short column holding the same eight solute dots packed together, concentrated: the same solutes in less water",
  axes: "none",
  view: { x: [0, 10], y: [-0.5, 4.6] },
  elements: [
    line([0.6, 3.8], [0.6, 0.4]),
    line([0.6, 0.4], [3.6, 0.4]),
    line([3.6, 0.4], [3.6, 3.8]),
    rect(0.65, 0.4, 3.55, 3.2, "accent"),
    ...SOLUTE_DILUTE.map((p) => dot(p, "bad")),
    text([2.1, 3.9], "dilute", "n", "muted"),
    arrow([3.9, 2.0], [6.1, 2.0], "good", 1),
    text([5.0, 2.0], "ADH", "n", "good", 1),
    text([5.0, 2.0], "water out", "s", "good", 1),
    line([6.4, 3.8], [6.4, 0.4]),
    line([6.4, 0.4], [9.0, 0.4]),
    line([9.0, 0.4], [9.0, 3.8]),
    rect(6.45, 0.4, 8.95, 1.5, "accent", 1),
    rect(6.45, 0.4, 8.95, 1.5, "accent", 1),
    ...SOLUTE_DENSE.map((p) => dot(p, "bad", 1)),
    text([7.7, 3.9], "concentrated", "n", "accent", 2),
    text([5.0, -0.35], "same solutes, less water", "n", "good", 2),
  ],
};

// ---- C05 Osmoregulation ------------------------------------------------------------------------------------

/** Idea slide: osmoregulation by two systems, ADH for water and the RAAS for salt; both cut urine. */
export const osmoOverview: Figure = {
  alt: "Osmoregulation keeps the water and salt of the blood steady. It branches into ADH, which handles water, and the RAAS, which handles salt and blood pressure. Both lead to less urine when the body is short of water",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.1] },
  elements: [
    box([5.0, 3.6], 9.0, "Osmoregulation: steady water and salt", "accent", 1),
    arrow([3.4, 3.3], [2.2, 2.5], "muted", 2),
    arrow([6.2, 3.3], [6.9, 2.5], "muted", 2),
    box([2.0, 2.2], 3.6, "ADH: water", "accent", 2),
    box([6.9, 2.2], 5.8, "RAAS: salt, blood pressure", "accent", 2),
    arrow([2.2, 1.9], [3.4, 0.9], "good", 3),
    arrow([6.9, 1.9], [6.2, 0.9], "good", 3),
    box([5.0, 0.6], 7.0, "less urine when short of water", "good", 3),
  ],
};

/** Formal "ADH": the feedback loop from the osmoreceptors to facultative water reabsorption and back. */
export const adhLoop: Figure = {
  alt: "A feedback loop. Osmoreceptors in the hypothalamus detect low blood water; the posterior pituitary releases ADH; facultative water reabsorption in the last part of the DCT and the collecting duct; blood water returns to normal, and an arrow back to the pituitary shows ADH secretion is inhibited: negative feedback",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 5.4] },
  elements: [
    box([4.4, 5.0], 8.0, "Osmoreceptors detect low blood water", "bad", 1),
    arrow([4.4, 4.7], [4.4, 4.1], "muted", 2),
    box([4.4, 3.8], 8.0, "Posterior pituitary releases ADH", "accent", 2),
    arrow([4.4, 3.5], [4.4, 2.9], "muted", 2),
    box([4.4, 2.6], 6.8, "Facultative water reabsorption", "accent", 2),
    arrow([4.4, 2.3], [4.4, 1.7], "muted", 3),
    box([4.4, 1.4], 8.0, "Blood water back to normal", "good", 3),
    line([8.4, 1.4], [9.2, 1.4], "bad", 3),
    line([9.2, 1.4], [9.2, 3.8], "bad", 3),
    arrow([9.2, 3.8], [8.45, 3.8], "bad", 3),
    text([4.4, 0.35], "negative feedback: less ADH", "n", "bad", 3),
  ],
};

/** Formal "Renin-angiotensin-aldosterone": from low blood supply to more Na⁺ and water reabsorbed. */
export const raasChain: Figure = {
  alt: "A chain: low blood supply to the afferent arteriole; the JGA releases renin; renin turns angiotensinogen from the liver into angiotensin I; ACE makes angiotensin II. Angiotensin II constricts the renal arterioles and releases aldosterone from the adrenal cortex, so more Na+ and water are reabsorbed",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 6.6] },
  elements: [
    box([5.0, 6.2], 8.8, "Low blood supply to afferent arteriole", "bad", 1),
    arrow([5.0, 5.9], [5.0, 5.4], "muted", 1),
    box([5.0, 5.1], 8.8, "JGA releases renin", "accent", 1),
    arrow([5.0, 4.8], [5.0, 4.3], "muted", 2),
    box([5.0, 4.0], 8.8, "Angiotensinogen (liver) → angiotensin I", "accent", 2),
    arrow([5.0, 3.7], [5.0, 3.2], "muted", 2),
    box([5.0, 2.9], 8.8, "ACE: angiotensin I → angiotensin II", "accent", 2),
    arrow([4.0, 2.6], [2.6, 2.1], "muted", 3),
    arrow([6.0, 2.6], [7.2, 2.1], "muted", 3),
    box([2.4, 1.8], 4.6, "Arterioles constrict", "muted", 3),
    box([7.4, 1.8], 5.0, "Aldosterone released", "accent", 3),
    arrow([7.4, 1.5], [7.4, 1.0], "muted", 3),
    box([6.5, 0.7], 6.6, "More Na⁺ and water reabsorbed", "good", 3),
  ],
};

/** Worked: the RAAS chain traced as the answer: renin, angiotensin I and II, aldosterone. */
export const raasTrace: Figure = {
  alt: "Renin from the JGA leads to angiotensin I, then angiotensin II; angiotensin II leads down to aldosterone, which leads to Na+ and water being reabsorbed",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 2.5] },
  elements: [
    box([1.3, 2.0], 2.4, "JGA: renin", "accent", 1),
    arrow([2.55, 2.0], [2.95, 2.0], "muted", 1),
    box([4.6, 2.0], 3.2, "Angiotensin I", "accent", 1),
    arrow([6.25, 2.0], [6.6, 2.0], "muted", 1),
    box([8.25, 2.0], 3.2, "Angiotensin II", "accent", 1),
    arrow([8.4, 1.7], [8.4, 1.0], "muted", 2),
    box([8.5, 0.7], 2.7, "Aldosterone", "accent", 2),
    arrow([7.1, 0.7], [6.4, 0.7], "muted", 2),
    box([3.65, 0.7], 5.4, "Na⁺ and water reabsorbed", "good", 2),
  ],
};

// ---- C06 Excretory disorders -------------------------------------------------------------------------------

/** Idea slide: urea builds up when the kidneys fail; stones anywhere in the tract; lungs breathe out wastes. */
export const disorderSummary: Figure = {
  alt: "A simple outline of the lungs above the urinary system: two kidneys, ureters, bladder and urethra. Beside the kidneys: failure lets urea build up in the blood. Stones are dotted in a kidney, a ureter and the bladder. An arrow up from the lungs: CO2, water vapour and volatile substances are breathed out",
  axes: "none",
  view: { x: [0, 10], y: [-0.4, 6.8] },
  elements: [
    ell([3.0, 4.9], 0.9, 0.75, "muted"),
    ell([5.8, 4.9], 0.9, 0.75, "muted"),
    text([2.0, 4.9], "lungs", "w", "muted"),
    ell([2.8, 3.0], 0.55, 0.85, "accent"),
    ell([6.0, 3.0], 0.55, 0.85, "accent"),
    text([2.15, 3.0], "kidney", "w", "accent"),
    line([3.0, 2.25], [4.0, 0.95], "accent"),
    line([5.8, 2.25], [4.8, 0.95], "accent"),
    ell([4.4, 0.75], 0.75, 0.5, "accent"),
    line([4.4, 0.25], [4.4, -0.2], "accent"),
    text([5.2, 0.75], "bladder", "e", "accent"),
    text([6.7, 3.45], "failure:", "e", "bad", 1),
    text([6.7, 3.0], "urea builds up", "e", "bad", 1),
    text([6.7, 2.55], "in the blood", "e", "bad", 1),
    dot([2.85, 2.75], "bad", 2),
    dot([3.5, 1.6], "bad", 2),
    dot([4.4, 0.7], "bad", 2),
    text([3.3, 1.6], "stones", "w", "bad", 2),
    arrow([4.4, 5.3], [4.4, 6.0], "good", 3),
    text([4.4, 6.15], "CO₂, water vapour, volatiles", "n", "good", 3),
  ],
};

/** Formal "Disorders": blood urea, normal against uremia, and the kinds of kidney stone with their causes. */
export const stonesUremia: Figure = {
  alt: "A blood urea scale: normal 0.01 to 0.03 percent, uremia above 0.05 percent. Below, a table of kidney stones: calcium stones of oxalate or phosphate; struvite stones after urea-splitting bacteria; uric acid stones from too little water or a high-protein diet; cystine stones, genetic",
  axes: "none",
  view: { x: [0, 10], y: [0.1, 4.8] },
  elements: [
    text([5.0, 4.15], "blood urea", "n", "muted", 1),
    line([0.8, 4.0], [9.2, 4.0], "muted", 1),
    rect(2.0, 3.85, 4.4, 4.15, "good", 1),
    rect(6.8, 3.85, 9.2, 4.15, "bad", 1),
    text([3.2, 3.85], "normal 0.01–0.03%", "s", "good", 1),
    text([8.0, 3.85], "uremia > 0.05%", "s", "bad", 1),
    box([1.7, 2.6], 3.2, "Calcium", "accent", 2, 0.55),
    box([6.7, 2.6], 6.4, "oxalate or phosphate", "muted", 2, 0.55),
    box([1.7, 1.9], 3.2, "Struvite", "accent", 2, 0.55),
    box([6.7, 1.9], 6.4, "urea-splitting bacteria", "muted", 3, 0.55),
    box([1.7, 1.2], 3.2, "Uric acid", "accent", 2, 0.55),
    box([6.7, 1.2], 6.4, "little water, high protein", "muted", 3, 0.55),
    box([1.7, 0.5], 3.2, "Cystine", "accent", 2, 0.55),
    box([6.7, 0.5], 6.4, "genetic", "muted", 2, 0.55),
  ],
};

const SALT_L: Pt[] = [[1.2, 2.9], [3.0, 1.5], [2.0, 0.8]];
const SALT_R: Pt[] = [[6.4, 2.9], [8.2, 1.5], [7.2, 0.8]];
const UREA: Pt[] = [[1.6, 2.0], [2.8, 2.7], [3.8, 1.0], [1.0, 1.3]];

/** Worked: blood and dialysate on either side of the cellophane; salts balanced, urea moves out. */
export const dialysisMembrane: Figure = {
  alt: "A cellophane membrane between blood on the left and dialysate on the right. Salt particles are equal on both sides, since the dialysate is isosmotic to normal plasma. Urea particles are only in the blood, and an arrow carries urea across the membrane into the dialysate",
  axes: "none",
  view: { x: [0, 10], y: [-0.7, 4.6] },
  elements: [
    line([5.0, 3.8], [5.0, 0.4], "muted", undefined, true),
    text([5.0, 3.85], "cellophane", "n", "muted"),
    text([2.5, 3.85], "blood", "n", "bad"),
    text([7.5, 3.85], "dialysate", "n", "accent"),
    ...[...SALT_L, ...SALT_R].map((p) => dot(p, "good", 1)),
    ...UREA.map((p) => dot(p, "bad", 2)),
    arrow([4.3, 2.2], [5.8, 2.2], "bad", 2),
    text([5.85, 2.2], "urea out", "e", "bad", 2),
    dot([0.6, -0.3], "good", 1, "salts: equal on both sides", "e"),
    dot([6.8, -0.3], "bad", 2, "urea", "e"),
  ],
};
