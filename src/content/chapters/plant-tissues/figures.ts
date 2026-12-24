import type { Figure, FigureElement, Pt } from "../../types.ts";

/** Own drawings for Plant Tissues and Anatomy (Balbharati Std XI Biology, chapter 8): tables, flows, schematics. */

type Tone = FigureElement["tone"];

const box = (at: Pt, w: number, label: string, tone?: Tone, step?: number, h = 0.75): FigureElement => ({
  kind: "box",
  at,
  w,
  h,
  label,
  ...(tone && { tone }),
  ...(step && { step }),
});
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"], step?: number): FigureElement => ({
  kind: "label",
  at,
  label,
  labelAt,
  tone: "muted",
  ...(step && { step }),
});
const arrow = (from: Pt, to: Pt, step?: number): FigureElement => ({ kind: "vector", from, to, ...(step && { step }) });
const seg = (from: Pt, to: Pt, step?: number): FigureElement => ({ kind: "segment", from, to, ...(step && { step }) });

/** C01 root tip: the shoot's apical meristem is terminal, the root's sits behind the root cap. */
export const shootRootTips: Figure = {
  alt: "Two columns. Shoot tip: apical meristem at the top, mature region below it. Root tip: mature region at the top, apical meristem below it, and the root cap at the very tip",
  axes: "none",
  view: { x: [0, 10], y: [2.4, 6.6] },
  elements: [
    text([2.7, 5.9], "Shoot tip", "n", 1),
    box([2.7, 5.2], 3.8, "Apical meristem", "accent", 1),
    box([2.7, 4.1], 3.8, "Mature region", "muted", 3),
    text([7.3, 5.9], "Root tip", "n", 2),
    box([7.3, 5.2], 3.8, "Mature region", "muted", 3),
    box([7.3, 4.1], 3.8, "Apical meristem", "accent", 2),
    box([7.3, 3.0], 3.8, "Root cap", "good", 2),
  ],
};

/** C02 idea: the three simple permanent tissues and their walls. */
export const simpleTissues: Figure = {
  alt: "A table: Simple tissue, one type of cell. Columns parenchyma, collenchyma and sclerenchyma; cells living, living, dead; walls thin, thick corners, even lignin",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    text([5, 3.4], "Simple tissue: one type of cell", "n", 1),
    box([1.75, 2.6], 3.1, "Parenchyma", "accent", 2),
    box([5.0, 2.6], 3.1, "Collenchyma", "accent", 2),
    box([8.25, 2.6], 3.1, "Sclerenchyma", "accent", 2),
    box([1.75, 1.6], 3.1, "Living", "muted", 3),
    box([5.0, 1.6], 3.1, "Living", "muted", 3),
    box([8.25, 1.6], 3.1, "Dead", "muted", 3),
    box([1.75, 0.6], 3.1, "Thin walls", "good", 3),
    box([5.0, 0.6], 3.1, "Thick corners", "good", 3),
    box([8.25, 0.6], 3.1, "Even lignin", "good", 3),
  ],
};

/** C03 idea: the cell types of xylem and phloem, row by row. */
export const complexTissues: Figure = {
  alt: "A table: Complex tissue, several cell types. Two columns. Xylem: tracheids, vessels, xylem parenchyma, xylem fibres. Phloem: sieve tubes, companion cells, phloem parenchyma, phloem fibres",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.7] },
  elements: [
    text([5, 4.95], "Complex tissue: several cell types", "n", 1),
    box([2.55, 4.4], 4.7, "Xylem", "accent", 2),
    box([7.45, 4.4], 4.7, "Phloem", "accent", 2),
    box([2.55, 3.4], 4.7, "Tracheids", "good", 3),
    box([7.45, 3.4], 4.7, "Sieve tubes", "good", 3),
    box([2.55, 2.5], 4.7, "Vessels", "good", 3),
    box([7.45, 2.5], 4.7, "Companion cells", "good", 3),
    box([2.55, 1.6], 4.7, "Xylem parenchyma", "muted", 3),
    box([7.45, 1.6], 4.7, "Phloem parenchyma", "muted", 3),
    box([2.55, 0.7], 4.7, "Xylem fibres", "muted", 3),
    box([7.45, 0.7], 4.7, "Phloem fibres", "muted", 3),
  ],
};

/** C05 worked: dicot and monocot leaves compared. */
export const leafTypes: Figure = {
  alt: "A table comparing a dicot leaf and a monocot leaf. Mesophyll: palisade and spongy, or not divided. Stomata: mostly lower, or both surfaces. Type: dorsiventral, or isobilateral",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.7] },
  elements: [
    box([4.25, 3.2], 3.7, "Dicot leaf", "accent"),
    box([8.05, 3.2], 3.7, "Monocot leaf", "accent"),
    box([1.2, 2.3], 2.2, "Mesophyll", "muted", 1),
    box([4.25, 2.3], 3.7, "Palisade, spongy", "good", 1),
    box([8.05, 2.3], 3.7, "Not divided", undefined, 1),
    box([1.2, 1.4], 2.2, "Stomata", "muted"),
    box([4.25, 1.4], 3.7, "Mostly lower", "good"),
    box([8.05, 1.4], 3.7, "Both surfaces"),
    box([1.2, 0.5], 2.2, "Type", "muted", 2),
    box([4.25, 0.5], 3.7, "Dorsiventral", "good", 2),
    box([8.05, 0.5], 3.7, "Isobilateral", undefined, 2),
  ],
};

/** C06 cambial ring: two cambia join into a ring, which cuts off secondary xylem inside and phloem outside. */
export const cambialRing: Figure = {
  alt: "A flow: intrafascicular cambium in the bundles and interfascicular cambium from medullary rays join into the cambial ring, which forms secondary xylem inside (more) and secondary phloem outside",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 6.4] },
  elements: [
    box([2.4, 5.8], 3.8, "Intrafascicular", "accent", 1),
    text([2.4, 5.35], "in the bundles", "s", 1),
    box([7.6, 5.8], 3.8, "Interfascicular", "accent", 2),
    text([7.6, 5.35], "from medullary rays", "s", 2),
    arrow([2.8, 4.7], [4.3, 3.95], 2),
    arrow([7.2, 4.7], [5.7, 3.95], 2),
    box([5, 3.6], 3.4, "Cambial ring", "accent", 2),
    arrow([4.3, 3.25], [2.8, 1.75], 3),
    arrow([5.7, 3.25], [7.2, 1.75], 3),
    box([2.4, 1.4], 3.8, "Secondary xylem", "good", 3),
    text([2.4, 0.95], "inside (more)", "s", 3),
    box([7.6, 1.4], 3.8, "Secondary phloem", "muted", 3),
    text([7.6, 0.95], "outside", "s", 3),
  ],
};

const C: Pt = [3.4, 3.2];
const ring = (r: number, n = 40): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * i) / n;
    return [Math.round((C[0] + r * Math.cos(a)) * 1000) / 1000, Math.round((C[1] + r * Math.sin(a)) * 1000) / 1000];
  });
const at = (r: number, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return [Math.round((C[0] + r * Math.cos(a)) * 1000) / 1000, Math.round((C[1] + r * Math.sin(a)) * 1000) / 1000];
};

/** C07 idea: a log in cross-section. */
export const logSection: Figure = {
  alt: "A log in cross-section: dark heartwood in the centre, sapwood around it crossed by annual rings, and the bark with cork outside",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.4] },
  elements: [
    { kind: "area", points: ring(1.25), tone: "muted", step: 1 },
    { kind: "circle", centre: C, r: 1.25, step: 1 },
    { kind: "circle", centre: C, r: 1.65, step: 2 },
    { kind: "circle", centre: C, r: 2.05, step: 2 },
    { kind: "circle", centre: C, r: 2.45, step: 2 },
    { kind: "circle", centre: C, r: 2.75, tone: "muted" },
    { kind: "circle", centre: C, r: 3.0, tone: "muted" },
    seg([6.95, 5.6], at(2.88, 45), 3),
    text([7.0, 5.6], "Cork (bark)", "e", 3),
    seg([6.95, 4.3], at(2.05, 20), 2),
    text([7.0, 4.3], "Annual ring", "e", 2),
    seg([6.95, 2.9], at(1.85, -10), 1),
    text([7.0, 2.9], "Sapwood", "e", 1),
    seg([6.95, 1.6], at(0.9, -45), 1),
    text([7.0, 1.6], "Heartwood", "e", 1),
  ],
};

/** C07 wood: spring wood and autumn wood compared. */
export const springAutumnWood: Figure = {
  alt: "A table comparing spring wood and autumn wood. Season: favourable, unfavourable. Band: broad and light, narrow and dark. Walls: thin, thick. Density: low, high",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    box([4.6, 4.1], 3.5, "Spring wood", "good", 1),
    box([8.2, 4.1], 3.5, "Autumn wood", "accent", 2),
    box([1.4, 3.2], 2.6, "Season", "muted"),
    box([4.6, 3.2], 3.5, "Favourable", "good", 1),
    box([8.2, 3.2], 3.5, "Unfavourable", "accent", 2),
    box([1.4, 2.3], 2.6, "Band", "muted"),
    box([4.6, 2.3], 3.5, "Broad, light", "good", 1),
    box([8.2, 2.3], 3.5, "Narrow, dark", "accent", 2),
    box([1.4, 1.4], 2.6, "Walls", "muted"),
    box([4.6, 1.4], 3.5, "Thin", "good", 1),
    box([8.2, 1.4], 3.5, "Thick", "accent", 2),
    box([1.4, 0.5], 2.6, "Density", "muted"),
    box([4.6, 0.5], 3.5, "Low", "good", 1),
    box([8.2, 0.5], 3.5, "High", "accent", 2),
  ],
};

/** C07 cork cambium: the layers of the periderm, outside at the top. */
export const periderm: Figure = {
  alt: "Layers from outside to inside: cork (phellem), cork cambium (phellogen), phelloderm, then cortex; a bracket groups the first three as the periderm",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.7] },
  elements: [
    text([3.4, 4.1], "outside", "n"),
    box([3.4, 3.7], 5.8, "Cork (phellem)", "muted", 2, 0.7),
    box([3.4, 2.8], 5.8, "Cork cambium (phellogen)", "accent", 1, 0.7),
    box([3.4, 1.9], 5.8, "Phelloderm", "good", 2, 0.7),
    box([3.4, 1.0], 5.8, "Cortex", "muted", undefined, 0.7),
    text([3.4, 0.6], "inside", "s"),
    seg([6.6, 1.55], [6.6, 4.05], 2),
    seg([6.45, 4.05], [6.6, 4.05], 2),
    seg([6.45, 1.55], [6.6, 1.55], 2),
    text([6.75, 2.8], "Periderm", "e", 2),
  ],
};
