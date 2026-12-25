import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Respiration and Energy Transfer (Balbharati Std XI Biology, chapter 13): flowcharts of the
 * pathways, schematics, tables and bar charts, with the book's terms. Steps match the points of the slide each
 * figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, tone?: Tone, step?: number, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...(tone && { tone }), ...st(step) });
const arrow = (from: Pt, to: Pt, tone?: Tone, step?: number): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...st(step) });
const line = (from: Pt, to: Pt, tone: Tone = "muted", step?: number, dashed?: boolean): FigureElement => ({ kind: "segment", from, to, tone, ...st(step), ...(dashed && { dashed }) });
const text = (at: Pt, label: string, labelAt: At = "n", tone: Tone = "muted", step?: number): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });
const rect = (x0: number, y0: number, x1: number, y1: number, tone?: Tone, step?: number): FigureElement => ({
  kind: "area",
  points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]],
  ...(tone && { tone }),
  ...st(step),
});

/** Worked examples of the kind "n molecules, each gives k": n boxes, each with its yield, then the total. */
const timesFigure = (alt: string, n: number, unit: string, each: string, total: string): Figure => {
  const xs = n === 2 ? [2.5, 7.5] : [1.7, 5.0, 8.3];
  const w = n === 2 ? 3.4 : 2.6;
  return {
    alt,
    axes: "none",
    view: { x: [0, 10], y: [-0.3, 3.0] },
    elements: [
      ...xs.flatMap((x): FigureElement[] => [box([x, 2.5], w, unit), arrow([x, 2.2], [x, 1.55], "muted", 1), box([x, 1.25], w, each, "good", 1)]),
      box([5, 0.05], 5.6, total, "accent", 2),
    ],
  };
};

// ---- C01 Respiration and ATP --------------------------------------------------------------------------------

/** Idea slide: glucose and O₂ go into a living cell; CO₂, water and ATP come out. */
export const respirationCell: Figure = {
  alt: "A living cell in which respiration takes place: glucose and oxygen go in; carbon dioxide and water come out, and the energy released leaves as ATP; inside, complex substances become simple ones",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 4.9] },
  elements: [
    { kind: "ellipse", centre: [5, 2.5], rx: 2.2, ry: 1.8, tone: "muted" },
    text([5, 4.35], "living cell"),
    box([5, 2.9], 3.0, "Respiration", "accent"),
    text([5, 1.6], "complex → simple", "n", "accent", 3),
    arrow([0.9, 3.4], [2.95, 3.05]),
    text([0.9, 3.45], "Glucose", "n", "accent"),
    arrow([0.9, 1.6], [2.95, 1.95]),
    text([0.9, 1.55], "O₂", "s", "accent"),
    arrow([7.05, 3.05], [8.9, 3.5], "muted"),
    text([8.95, 3.5], "CO₂", "e"),
    arrow([7.2, 2.5], [8.9, 2.5], "muted"),
    text([8.95, 2.5], "H₂O", "e"),
    arrow([7.05, 1.95], [8.9, 1.5], "good", 2),
    text([8.95, 1.5], "ATP", "e", "good", 2),
  ],
};

/** Formal "Respiratory substrates": carbohydrates, fats and proteins oxidised in respiration; glucose most common. */
export const substrates: Figure = {
  alt: "Carbohydrates, fats and proteins each lead into respiration, which releases energy; under carbohydrates, glucose is marked as the most common substrate",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 4.1] },
  elements: [
    box([1.8, 3.6], 3.2, "Carbohydrates", "muted", 2),
    box([5.0, 3.6], 1.6, "Fats", "muted", 2),
    box([8.1, 3.6], 2.4, "Proteins", "muted", 2),
    arrow([2.4, 3.3], [3.5, 2.45], "muted", 2),
    arrow([5.0, 3.3], [5.0, 2.55], "muted", 2),
    arrow([7.6, 3.3], [6.5, 2.45], "muted", 2),
    box([5.0, 2.2], 3.0, "Respiration", "accent"),
    arrow([5.0, 1.9], [5.0, 1.3], "good"),
    box([5.0, 1.0], 2.8, "Energy (ATP)", "good"),
    line([1.2, 3.3], [1.2, 2.5], "good", 3),
    box([1.4, 2.2], 1.9, "Glucose", "good", 3),
    text([1.4, 1.85], "most common", "s", "good", 3),
  ],
};

/** Formal "Respiration and photosynthesis": the two as reverse processes, with how respiration makes ATP. */
export const respirationVsPhotosynthesis: Figure = {
  alt: "CO₂ + H₂O on the left and glucose + O₂ on the right; the top arrow, photosynthesis, reduces CO₂ to glucose; the bottom arrow, respiration, oxidises glucose, taking in O₂ and giving out CO₂; below, respiration's ATP forms by substrate-level and oxidative phosphorylation",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.9] },
  elements: [
    box([1.5, 2.6], 2.6, "CO₂ + H₂O", "muted"),
    box([8.4, 2.6], 2.8, "Glucose + O₂", "muted"),
    arrow([2.9, 3.2], [6.9, 3.2], "muted"),
    text([4.9, 3.25], "Photosynthesis: reduces CO₂", "n"),
    arrow([6.9, 2.0], [2.9, 2.0], "accent"),
    text([4.9, 1.95], "Respiration: oxidises glucose", "s", "accent"),
    text([4.9, 1.45], "takes in O₂, gives out CO₂", "s", "accent", 2),
    box([5.0, 0.45], 7.6, "ATP: substrate-level + oxidative", "good", 3),
  ],
};

/** Worked: the gas used and the gas given out in aerobic respiration. */
export const gasesWorked: Figure = {
  alt: "A cell in which respiration takes place: glucose goes in; oxygen goes in and is used; carbon dioxide is given out",
  axes: "none",
  view: { x: [0, 10], y: [0.5, 4.0] },
  elements: [
    { kind: "ellipse", centre: [5, 1.9], rx: 1.8, ry: 1.2, tone: "muted" },
    box([5, 1.9], 3.0, "Respiration", "accent"),
    arrow([2.6, 3.5], [3.7, 2.8]),
    text([2.55, 3.5], "Glucose", "w", "accent"),
    arrow([1.0, 1.9], [3.15, 1.9], "accent", 1),
    text([2.05, 2.0], "O₂ used", "n", "accent", 1),
    arrow([6.85, 1.9], [9.4, 1.9], "muted", 2),
    text([8.15, 2.0], "CO₂ given out", "n", "muted", 2),
  ],
};

// ---- C02 Glycolysis -----------------------------------------------------------------------------------------

/** Idea slide: glucose (6C) to two pyruvic acid (3C), 2 ATP spent, 4 ATP earned. */
export const glycolysisOverview: Figure = {
  alt: "Glucose (6C) at the top; one arrow down, where 2 ATP are used, then it splits into two halves, each ending as pyruvic acid (3C), and each half forms 2 ATP; the label says no oxygen is needed",
  axes: "none",
  view: { x: [0, 10], y: [0.7, 5.0] },
  elements: [
    box([5, 4.5], 3.2, "Glucose (6C)", "accent"),
    arrow([5, 4.2], [5, 3.35]),
    text([5.25, 3.75], "2 ATP used", "e", "bad", 3),
    arrow([5, 3.3], [3.0, 2.05]),
    arrow([5, 3.3], [7.0, 2.05]),
    box([2.6, 1.75], 4.0, "Pyruvic acid (3C)", "accent"),
    box([7.4, 1.75], 4.0, "Pyruvic acid (3C)", "accent"),
    text([2.6, 1.4], "2 ATP formed", "s", "good", 3),
    text([7.4, 1.4], "2 ATP formed", "s", "good", 3),
    text([0.3, 4.5], "no O₂ needed", "e", "accent", 2),
  ],
};

/** Formal "Two phases": the preparatory phase, steps 1 to 5, as in the book's chart. */
export const preparatoryPhase: Figure = {
  alt: "The preparatory phase of glycolysis, steps 1 to 5 in the cytoplasm: glucose (6C) becomes glucose-6-phosphate (ATP to ADP), then fructose-6-phosphate, then fructose 1,6-bisphosphate (ATP to ADP), which splits into glyceraldehyde-3-phosphate and dihydroxyacetone phosphate; an arrow shows dihydroxyacetone phosphate isomerised to glyceraldehyde-3-phosphate",
  axes: "none",
  view: { x: [0, 10], y: [0, 7.6] },
  elements: [
    text([5, 7.1], "Preparatory phase: steps 1–5, cytoplasm", "n"),
    box([5, 6.5], 3.0, "Glucose (6C)", "accent"),
    arrow([5, 6.2], [5, 5.6], "muted", 2),
    text([5.25, 5.9], "ATP → ADP", "e", "bad", 2),
    box([5, 5.3], 4.6, "Glucose-6-phosphate", "muted", 2),
    arrow([5, 5.0], [5, 4.4], "muted", 2),
    box([5, 4.1], 4.8, "Fructose-6-phosphate", "muted", 2),
    arrow([5, 3.8], [5, 3.2], "muted", 2),
    text([5.25, 3.5], "ATP → ADP", "e", "bad", 2),
    box([5, 2.9], 5.8, "Fructose 1,6-bisphosphate", "accent", 2),
    arrow([4.6, 2.6], [3.4, 1.8], "muted", 3),
    arrow([5.4, 2.6], [6.9, 0.8], "muted", 3),
    box([3.0, 1.5], 5.8, "Glyceraldehyde-3-phosphate", "good", 3),
    box([7.05, 0.5], 5.8, "Dihydroxyacetone phosphate", "good", 3),
    arrow([4.05, 0.5], [2.6, 1.15], "muted", 3),
    text([2.45, 0.6], "isomerised", "w", "muted", 3),
  ],
};

/** Formal "Pay-off phase": steps 6 to 10, each run twice per glucose, as in the book's chart. */
export const payoffPhase: Figure = {
  alt: "The pay-off phase of glycolysis, steps 6 to 10, each running twice per glucose: glyceraldehyde-3-phosphate takes inorganic phosphate and NAD⁺ becomes NADH+H⁺, giving 1,3-bisphosphoglycerate; ADP to ATP gives 3-phosphoglycerate; then 2-phosphoglycerate; water leaves to give 2-phosphoenolpyruvate; ADP to ATP gives pyruvic acid; the net per glucose is 2 ATP, 2 NADH+H⁺ and 2 pyruvic acid",
  axes: "none",
  view: { x: [0, 10], y: [-0.15, 8.1] },
  elements: [
    text([5, 7.6], "Steps 6–10: each runs twice", "n"),
    box([3.6, 7.2], 5.8, "Glyceraldehyde-3-phosphate", "accent"),
    arrow([3.6, 6.9], [3.6, 6.3]),
    text([3.35, 6.6], "+ Pi", "w", "accent", 2),
    text([3.85, 6.6], "NAD⁺ → NADH+H⁺", "e", "good", 1),
    box([3.6, 6.0], 5.2, "1,3-Bisphosphoglycerate", "muted"),
    arrow([3.6, 5.7], [3.6, 5.1]),
    text([3.85, 5.4], "ADP → ATP", "e", "good", 2),
    box([3.6, 4.8], 4.4, "3-Phosphoglycerate", "muted"),
    arrow([3.6, 4.5], [3.6, 3.9]),
    box([3.6, 3.6], 4.4, "2-Phosphoglycerate", "muted"),
    arrow([3.6, 3.3], [3.6, 2.7]),
    text([3.85, 3.0], "− H₂O", "e"),
    box([3.6, 2.4], 5.0, "2-Phosphoenolpyruvate", "muted"),
    arrow([3.6, 2.1], [3.6, 1.5]),
    text([3.85, 1.8], "ADP → ATP", "e", "good", 2),
    box([3.6, 1.2], 3.0, "Pyruvic acid", "accent"),
    box([5, 0.2], 8.6, "Net: 2 ATP, 2 NADH+H⁺, 2 pyruvic acid", "good", 3),
  ],
};

/** Worked: two glucose through glycolysis. */
export const twoGlucose: Figure = timesFigure(
  "Two glucose molecules, each giving 2 pyruvic acid; 2 × 2 = 4 pyruvic acid",
  2,
  "Glucose",
  "2 pyruvic acid",
  "2 × 2 = 4 pyruvic acid",
);

// ---- C03 Link reaction and Krebs cycle ----------------------------------------------------------------------

/** Formal "Link reaction": the book's scheme, pyruvic acid to acetyl CoA by pyruvate dehydrogenase complex. */
export const linkReaction: Figure = {
  alt: "Pyruvic acid (3C) at the top, an arrow down to acetyl CoA (2C); beside the arrow, the pyruvate dehydrogenase complex; CoA-SH comes in; CO₂ leaves; NAD⁺ comes in and leaves as NADH+H⁺",
  axes: "none",
  view: { x: [0, 10], y: [0.5, 4.3] },
  elements: [
    box([5, 3.8], 4.0, "Pyruvic acid (3C)", "accent"),
    arrow([5, 3.5], [5, 1.3], "accent", 1),
    text([4.85, 3.05], "Pyruvate dehydrogenase", "w", "muted", 1),
    text([4.85, 2.6], "complex", "w", "muted", 1),
    arrow([3.45, 1.85], [4.9, 1.7], "muted", 2),
    text([3.4, 1.85], "CoA-SH", "w", "muted", 2),
    box([5, 1.0], 3.6, "Acetyl CoA (2C)", "good", 2),
    arrow([6.3, 3.2], [5.1, 2.95], "muted", 3),
    text([6.35, 3.2], "NAD⁺", "e", "muted", 3),
    arrow([5.1, 2.7], [6.3, 2.45], "good", 3),
    text([6.35, 2.45], "NADH+H⁺", "e", "good", 3),
    arrow([5.1, 2.1], [6.3, 1.85], "bad", 1),
    text([6.35, 1.85], "CO₂", "e", "bad", 1),
  ],
};

const L = 2.5, R = 7.4;
const RY = [6.0, 4.8, 3.6, 2.4, 1.2];

/** Formal "Krebs cycle": the ring of the book's Fig. 13.1, citrate round to oxaloacetate, with what leaves it. */
export const krebsCycle: Figure = {
  alt: "The Krebs cycle as a ring: acetyl CoA (2C) joins oxaloacetate (4C) to give citrate (6C), then cis-aconitate (6C), isocitrate (6C), oxalosuccinic acid (6C), α-ketoglutarate (5C), succinyl CoA (4C), succinate (4C), fumarate (4C), malate (4C) and back to oxaloacetate; NADH+H⁺ forms at isocitrate, at α-ketoglutarate and at malate, FADH₂ at succinate, CO₂ leaves at oxalosuccinic acid and at α-ketoglutarate, and GTP forms at succinyl CoA",
  axes: "none",
  view: { x: [0, 10], y: [-0.1, 7.4] },
  elements: [
    box([5.2, 7.0], 3.6, "Acetyl CoA (2C)", "accent", 1),
    arrow([5.2, 6.7], [5.2, 6.08], "accent", 1),
    box([L, RY[0]], 3.9, "Oxaloacetate (4C)", "accent"),
    arrow([4.5, RY[0]], [5.95, RY[0]]),
    box([R, RY[0]], 2.9, "Citrate (6C)", "accent"),
    box([R, RY[1]], 4.2, "cis-Aconitate (6C)", "muted"),
    box([R, RY[2]], 3.6, "Isocitrate (6C)", "muted"),
    box([R, RY[3]], 5.1, "Oxalosuccinic acid (6C)", "muted"),
    box([R, RY[4]], 4.5, "α-Ketoglutarate (5C)", "muted"),
    ...[0, 1, 2, 3].map((i) => arrow([R, RY[i] - 0.3], [R, RY[i + 1] + 0.3])),
    line([R - 0.7, RY[4] - 0.3], [R - 0.7, 0.2], "accent"),
    line([R - 0.7, 0.2], [3.2, 0.2], "accent"),
    arrow([3.2, 0.2], [3.2, RY[4] - 0.3]),
    box([L, RY[4]], 3.9, "Succinyl CoA (4C)", "muted"),
    box([L, RY[3]], 3.2, "Succinate (4C)", "muted"),
    box([L, RY[2]], 3.2, "Fumarate (4C)", "muted"),
    box([L, RY[1]], 2.7, "Malate (4C)", "muted"),
    ...[4, 3, 2, 1].map((i) => arrow([L, RY[i] + 0.3], [L, RY[i - 1] - 0.3])),
    text([R - 0.2, 3.0], "NADH+H⁺", "w", "good", 2),
    text([R - 0.2, 1.8], "CO₂", "w", "bad", 2),
    text([5.0, 0.3], "CO₂, NADH+H⁺", "n", "good", 2),
    text([L + 0.2, 1.8], "GTP", "e", "accent", 3),
    text([L + 0.2, 3.0], "FADH₂", "e", "good", 2),
    text([L + 0.2, 5.4], "NADH+H⁺", "e", "good", 2),
  ],
};

/** Worked: fatty acids reach acetyl CoA by β-oxidation and skip glycolysis. */
export const betaOxidationEntry: Figure = {
  alt: "Glucose goes through glycolysis to pyruvic acid and then to acetyl CoA; fatty acids go by β-oxidation straight to acetyl CoA; acetyl CoA enters the Krebs cycle",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 5.0] },
  elements: [
    box([2.2, 4.6], 2.2, "Glucose", "muted"),
    arrow([2.2, 4.3], [2.2, 3.5], "muted"),
    text([2.45, 3.9], "Glycolysis", "e", "accent", 1),
    box([2.2, 3.2], 3.0, "Pyruvic acid", "muted"),
    arrow([2.7, 2.9], [4.3, 2.15], "muted"),
    box([7.8, 4.6], 2.8, "Fatty acids", "good"),
    arrow([7.4, 4.3], [5.9, 2.15], "good"),
    text([6.95, 3.3], "β-oxidation", "e", "good"),
    box([5.0, 1.85], 2.8, "Acetyl CoA", "accent"),
    arrow([5.0, 1.55], [5.0, 1.0], "accent", 2),
    box([5.0, 0.7], 2.8, "Krebs cycle", "accent", 2),
  ],
};

// ---- C04 Electron transport system --------------------------------------------------------------------------

/** Idea slide: electrons from NADH and FADH₂ fall down the chain to oxygen; ATP forms at the drops. */
export const etsStaircase: Figure = {
  alt: "A staircase of carriers falling in energy: NADH+H⁺ at the top and FADH₂ a step lower pass electrons to ubiquinone (UQ), then cytochrome c, then oxygen, which becomes water; ATP forms at each drop",
  axes: "none",
  view: { x: [0, 10], y: [0.4, 4.8] },
  elements: [
    box([1.6, 4.3], 2.6, "NADH+H⁺", "accent", 1),
    box([1.6, 3.2], 2.6, "FADH₂", "accent", 1),
    arrow([2.9, 4.1], [3.55, 3.35], "muted", 2),
    arrow([2.9, 3.15], [3.45, 3.1], "muted", 2),
    box([4.0, 3.1], 1.1, "UQ", "muted", 2),
    arrow([4.55, 2.85], [5.3, 2.3], "muted", 2),
    box([6.0, 2.1], 1.4, "Cyt c", "muted", 2),
    arrow([6.7, 1.85], [7.25, 1.25], "muted", 2),
    box([8.4, 1.0], 2.6, "O₂ → H₂O", "good", 2),
    text([4.9, 3.45], "electrons (e⁻)", "e", "muted", 2),
    text([3.45, 3.8], "ATP", "e", "good", 3),
    text([5.15, 2.7], "ATP", "e", "good", 3),
    text([7.2, 1.7], "ATP", "e", "good", 3),
  ],
};

/** Formal "Making ATP": protons return through F₀ of complex V; F₁ makes ATP. */
export const chemiosmosis: Figure = {
  alt: "The inner mitochondrial membrane with complexes I, III and IV pushing protons (H⁺) into the outer chamber above; protons flow back through F₀ of complex V; its F₁ head on the inner side makes ATP from ADP and Pi; below, each NADH+H⁺ gives 3 ATP and each FADH₂ 2 ATP",
  axes: "none",
  view: { x: [0, 10], y: [0.4, 5.7] },
  elements: [
    rect(0.3, 2.95, 9.7, 3.85, "muted"),
    text([9.75, 3.4], "inner membrane", "w"),
    text([9.7, 5.2], "Outer chamber", "w"),
    ...[1.2, 2.5, 3.8].flatMap((x, i): FigureElement[] => [
      box([x, 3.4], 1.0, ["I", "III", "IV"][i], "accent", undefined, 1.0),
      arrow([x, 3.95], [x, 4.6], "accent"),
    ]),
    text([2.5, 4.65], "H⁺", "n", "accent"),
    box([6.0, 3.4], 1.0, "F₀", "good", 1, 1.0),
    arrow([6.0, 5.0], [6.0, 3.95], "good", 1),
    text([6.0, 5.05], "H⁺", "n", "good", 1),
    text([6.0, 1.5], "Complex V", "s", "good", 1),
    line([6.0, 2.9], [6.0, 2.45], "good"),
    box([6.0, 2.05], 1.2, "F₁", "good", undefined, 0.8),
    arrow([6.75, 2.05], [7.9, 2.05], "good", 2),
    text([7.95, 2.05], "ATP", "e", "good", 2),
    text([7.6, 2.15], "ADP + Pi", "n", "muted", 2),
    box([2.2, 2.0], 3.8, "NADH+H⁺ → 3 ATP", "accent", 3),
    box([2.2, 1.0], 3.8, "FADH₂ → 2 ATP", "accent", 3),
  ],
};

/** Worked: three NADH+H⁺ oxidised. */
export const threeNadh: Figure = timesFigure("Three NADH+H⁺, each giving 3 ATP; 3 × 3 = 9 ATP", 3, "NADH+H⁺", "3 ATP", "3 × 3 = 9 ATP");

// ---- C05 ATP balance sheet and RQ ---------------------------------------------------------------------------

const S = 6.0 / 38;
const X0 = 3.1;

/** Idea slide: net ATP from each stage as bars, and the stacked total of 38. */
export const atpBars: Figure = {
  alt: "Bars of net ATP per glucose: glycolysis 8, link reaction 6, Krebs cycle 24; a stacked bar of all three makes 38; a note takes 3 ATP per NADH and 2 per FADH₂",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 4.7] },
  elements: [
    text([0.15, 4.35], "taking NADH = 3 ATP, FADH₂ = 2 ATP", "e", "muted", 2),
    text([0.1, 3.6], "Glycolysis", "e"),
    rect(X0, 3.35, X0 + 8 * S, 3.85, "accent"),
    text([X0 + 8 * S + 0.1, 3.6], "8", "e", "accent"),
    text([0.1, 2.8], "Link reaction", "e"),
    rect(X0, 2.55, X0 + 6 * S, 3.05, "muted"),
    text([X0 + 6 * S + 0.1, 2.8], "6", "e"),
    text([0.1, 2.0], "Krebs cycle", "e"),
    rect(X0, 1.75, X0 + 24 * S, 2.25, "good"),
    text([X0 + 24 * S + 0.1, 2.0], "24", "e", "good"),
    text([0.1, 0.8], "Net total", "e", "accent"),
    rect(X0, 0.55, X0 + 8 * S, 1.05, "accent"),
    rect(X0 + 8 * S, 0.55, X0 + 14 * S, 1.05, "muted"),
    rect(X0 + 14 * S, 0.55, X0 + 38 * S, 1.05, "good"),
    text([X0 + 38 * S + 0.05, 0.8], "38", "e", "accent"),
  ],
};

const COLS: [number, number][] = [[1.65, 3.2], [4.1, 1.6], [5.83, 1.75], [7.63, 1.75], [9.25, 1.4]];
const row = (y: number, cells: string[], tone: Tone, step?: number): FigureElement[] =>
  cells.map((c, i) => box([COLS[i][0], y], COLS[i][1], c, i === 4 && tone !== "muted" ? "good" : tone, step));

/** Formal "Balance sheet": the book's Table 13.3, ATP per stage. */
export const balanceSheet: Figure = {
  alt: "A table of ATP per glucose with columns stage, ATP made directly, NADH, FADH₂ and net: glycolysis 4 minus 2 used, 2 × 3, none, net 8; link reaction none, 2 × 3, none, net 6; Krebs cycle 2 GTP, 6 × 3, 2 × 2, net 24; total 40 formed minus 2 used gives 38; the actual number can vary",
  axes: "none",
  view: { x: [0, 10], y: [-0.35, 4.3] },
  elements: [
    ...row(3.9, ["Stage", "ATP", "NADH", "FADH₂", "Net"], "muted"),
    ...row(3.15, ["Glycolysis", "4 − 2", "2 × 3", "–", "8"], "accent", 2),
    ...row(2.4, ["Link reaction", "–", "2 × 3", "–", "6"], "accent", 2),
    ...row(1.65, ["Krebs cycle", "2 GTP", "6 × 3", "2 × 2", "24"], "accent", 2),
    box([COLS[0][0], 0.75], COLS[0][1], "Total", "good"),
    box([6.6, 0.75], 6.7, "40 formed − 2 used = 38", "good"),
    text([5, 0.3], "the actual number can vary", "s", "muted", 3),
  ],
};

/** Formal "Respiratory quotient": RQ = CO₂ ÷ O₂, with its value for each substrate (book: 1, 0.9, 0.7). */
export const rqBars: Figure = {
  alt: "RQ equals the volume of CO₂ released divided by the volume of O₂ consumed; bars show RQ 1 for carbohydrates, about 0.9 for proteins and about 0.7 for fats",
  axes: "none",
  view: { x: [0, 10], y: [0.4, 3.9] },
  elements: [
    box([5, 3.4], 7.4, "RQ = CO₂ released ÷ O₂ consumed", "accent"),
    text([0.1, 2.4], "Carbohydrates", "e", "muted", 2),
    rect(3.2, 2.15, 3.2 + 5.5, 2.65, "muted", 2),
    text([8.8, 2.4], "1", "e", "muted", 2),
    text([0.1, 1.6], "Proteins", "e", "muted", 2),
    rect(3.2, 1.35, 3.2 + 5.5 * 0.9, 1.85, "muted", 2),
    text([3.2 + 5.5 * 0.9 + 0.1, 1.6], "≈ 0.9", "e", "muted", 2),
    text([0.1, 0.8], "Fats", "e", "good", 3),
    rect(3.2, 0.55, 3.2 + 5.5 * 0.7, 1.05, "good", 3),
    text([3.2 + 5.5 * 0.7 + 0.1, 0.8], "≈ 0.7", "e", "good", 3),
  ],
};

/** Worked: RQ from 14 mL CO₂ released and 20 mL O₂ consumed. */
export const rqWorked: Figure = {
  alt: "Two bars of gas volume: 14 mL of CO₂ released and 20 mL of O₂ consumed; below, RQ = 14 ÷ 20, then = 0.7",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 3.3] },
  elements: [
    text([0.1, 2.7], "CO₂ released", "e"),
    rect(3.4, 2.45, 3.4 + 14 * 0.25, 2.95, "muted"),
    text([3.4 + 14 * 0.25 + 0.1, 2.7], "14 mL", "e"),
    text([0.1, 1.9], "O₂ consumed", "e"),
    rect(3.4, 1.65, 3.4 + 20 * 0.25, 2.15, "accent"),
    text([3.4 + 20 * 0.25 + 0.1, 1.9], "20 mL", "e", "accent"),
    box([3.2, 0.8], 4.4, "RQ = 14 ÷ 20", "accent", 1),
    box([7.2, 0.8], 2.6, "= 0.7", "good", 2),
  ],
};

// ---- C06 Anaerobic respiration and fermentation -------------------------------------------------------------

/** Idea slide: without enough O₂, glycolysis then lactic acid or ethanol, freeing NAD⁺ for glycolysis. */
export const fermentationOverview: Figure = {
  alt: "With not enough oxygen, glucose goes through glycolysis to pyruvic acid, which becomes lactic acid or ethanol + CO₂; NAD⁺ freed in both of these steps loops back to glycolysis",
  axes: "none",
  view: { x: [0, 10], y: [-0.2, 4.5] },
  elements: [
    box([2.0, 4.0], 2.2, "Glucose", "accent"),
    arrow([2.0, 3.7], [2.0, 2.65]),
    text([2.25, 3.15], "Glycolysis", "e", "accent"),
    box([2.0, 2.3], 2.9, "Pyruvic acid", "accent"),
    text([4.45, 2.3], "not enough O₂", "e", "muted"),
    arrow([3.5, 2.5], [5.85, 3.2], "muted", 2),
    box([7.2, 3.3], 2.6, "Lactic acid", "good", 2),
    arrow([3.5, 2.1], [5.55, 1.4], "muted", 2),
    box([7.2, 1.3], 3.2, "Ethanol + CO₂", "good", 2),
    line([8.5, 3.3], [9.6, 3.3], "bad", 3),
    line([8.8, 1.3], [9.6, 1.3], "bad", 3),
    line([9.6, 3.3], [9.6, 0.5], "bad", 3),
    line([9.6, 0.5], [0.3, 0.5], "bad", 3),
    line([0.3, 0.5], [0.3, 3.15], "bad", 3),
    arrow([0.3, 3.15], [1.9, 3.15], "bad", 3),
    text([5.0, 0.45], "NAD⁺ back to glycolysis", "s", "bad", 3),
  ],
};

/** Formal "In man and yeast": the two fermentations from pyruvic acid. */
export const twoFermentations: Figure = {
  alt: "Pyruvic acid at the top; in muscle it becomes lactic acid, which causes fatigue; in yeast it becomes acetaldehyde + CO₂ and then ethanol; ethanol build-up kills the yeast, and fermentation is used in bakeries and distilleries",
  axes: "none",
  view: { x: [0, 10], y: [-0.4, 4.4] },
  elements: [
    box([5, 4.0], 2.9, "Pyruvic acid", "accent"),
    arrow([4.2, 3.7], [2.6, 2.75], "muted", 1),
    text([3.2, 3.3], "in muscle", "w", "muted", 1),
    box([2.2, 2.4], 2.6, "Lactic acid", "good", 1),
    text([2.2, 2.05], "causes fatigue", "s", "bad", 1),
    arrow([5.8, 3.7], [7.2, 2.75], "muted", 2),
    text([6.85, 3.3], "in yeast", "e", "muted", 2),
    box([7.6, 2.4], 4.4, "Acetaldehyde + CO₂", "good", 2),
    arrow([7.6, 2.1], [7.6, 1.3], "muted", 2),
    box([7.6, 1.0], 2.2, "Ethanol", "good", 2),
    text([7.6, 0.65], "build-up kills yeast", "s", "bad", 3),
    text([7.6, 0.15], "bakeries, distilleries", "s", "muted", 3),
  ],
};

/** Formal "Less energy": aerobic against anaerobic respiration. */
export const aerobicVsAnaerobic: Figure = {
  alt: "A table comparing aerobic and anaerobic respiration: glucose ends as CO₂ + H₂O against lactic acid or ethanol; NADH goes to the ETS against reducing pyruvic acid; 38 ATP against 2 ATP per glucose",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 3.7] },
  elements: [
    box([2.35, 3.3], 4.5, "Aerobic", "muted"),
    box([7.3, 3.3], 5.3, "Anaerobic", "muted"),
    box([2.35, 2.45], 4.5, "CO₂ + H₂O", "accent", 1),
    box([7.3, 2.45], 5.3, "lactic acid or ethanol", "bad", 1),
    box([2.35, 1.6], 4.5, "NADH → ETS", "accent", 2),
    box([7.3, 1.6], 5.3, "NADH → pyruvic acid", "bad", 2),
    box([2.35, 0.75], 4.5, "38 ATP", "good", 3),
    box([7.3, 0.75], 5.3, "2 ATP", "bad", 3),
  ],
};

/** Worked: yeast ferments three glucose. */
export const threeGlucose: Figure = timesFigure("Three glucose molecules, each giving a net 2 ATP by fermentation; 3 × 2 = 6 ATP", 3, "Glucose", "2 ATP", "3 × 2 = 6 ATP");

// ---- C07 Stepwise oxidation and the amphibolic pathway ------------------------------------------------------

const STAIR = [4.6, 3.6, 2.6, 1.6, 0.6];

/** Idea slide: burning drops the energy at once; respiration lets it down in small steps, each making ATP. */
export const stepwiseEnergy: Figure = {
  alt: "Energy falling from glucose down to CO₂ + H₂O: on the left, burning releases it in one big drop as heat and light; on the right, respiration lets it down a staircase of small enzyme steps, ATP forming at each; one step's intermediate is drawn off as building blocks",
  axes: "none",
  view: { x: [0, 10], y: [-0.1, 5.95] },
  elements: [
    line([0.6, 4.6], [2.6, 4.6], "accent"),
    line([2.6, 4.6], [5.0, 4.6], "muted", undefined, true),
    text([3.8, 4.6], "Glucose", "n", "accent"),
    line([0.6, 0.6], [2.6, 0.6], "accent"),
    line([2.6, 0.6], [8.6, 0.6], "muted", undefined, true),
    text([3.8, 0.6], "CO₂ + H₂O", "s", "accent"),
    text([1.6, 5.3], "Burning", "n", "bad", 1),
    arrow([1.6, 4.5], [1.6, 0.75], "bad", 1),
    text([1.75, 3.0], "heat and light", "e", "bad", 1),
    text([7.25, 5.3], "Respiration: enzymes", "n", "good", 2),
    ...STAIR.slice(0, 4).flatMap((y, i): FigureElement[] => {
      const x = 5.0 + 0.9 * i;
      return [line([x, y], [x + 0.9, y], "good", 2), arrow([x + 0.9, y], [x + 0.9, STAIR[i + 1]], "good", 2), text([x + 1.0, y - 0.5], "ATP", "e", "good", 2)];
    }),
    line([8.6, 0.6], [9.5, 0.6], "good", 2),
    arrow([6.2, 3.5], [5.4, 2.45], "accent", 3),
    text([5.4, 2.35], "building blocks", "s", "accent", 3),
  ],
};

const WS = [4.4, 3.5, 2.6, 1.7, 0.8];

/** Formal "Why steps help": small drops each making ATP, an enzyme step that can be tuned, the ETS's gentle release. */
export const whyStepsHelp: Figure = {
  alt: "A staircase of small energy drops from glucose down to CO₂ + H₂O; ATP forms at each drop, so more of the energy is kept as ATP; an arrow marks one enzyme step that can be enhanced or inhibited, so the rate fits the cell's need; the last drops, in the ETS, release energy stepwise with no damage to cells",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 5.0] },
  elements: [
    text([1.25, 4.45], "Glucose", "n", "accent"),
    ...WS.slice(0, 4).flatMap((y, i): FigureElement[] => {
      const x = 0.6 + 1.3 * i;
      return [line([x, y], [x + 1.3, y], "good"), arrow([x + 1.3, y], [x + 1.3, WS[i + 1]], "good"), text([x + 1.2, (y + WS[i + 1]) / 2], "ATP", "w", "good", 1)];
    }),
    line([5.8, 0.8], [7.0, 0.8], "good"),
    text([6.4, 0.75], "CO₂ + H₂O", "s", "accent"),
    text([9.8, 4.5], "more of the energy → ATP", "w", "good", 1),
    box([7.4, 3.4], 4.8, "enhanced or inhibited", "accent", 2),
    arrow([5.0, 3.25], [3.35, 3.05], "accent", 2),
    text([7.3, 3.05], "rate fits the cell's need", "s", "accent", 2),
    text([6.1, 1.9], "ETS: stepwise,", "e", "muted", 3),
    text([6.1, 1.45], "no damage to cells", "e", "muted", 3),
  ],
};

/** Formal "Amphibolic pathway": carbohydrates, fats and proteins in through acetyl CoA; Krebs intermediates out. */
export const amphibolic: Figure = {
  alt: "Carbohydrates, fats and proteins are broken down (catabolism) and enter through acetyl CoA into the Krebs cycle; building up (anabolism), acetyl CoA makes fatty acids, α-ketoglutarate makes glutamic acid and oxaloacetate makes aspartic acid",
  axes: "none",
  view: { x: [0, 10], y: [-0.5, 5.4] },
  elements: [
    box([1.8, 5.0], 3.2, "Carbohydrates", "muted", 2),
    box([5.0, 5.0], 1.6, "Fats", "muted", 2),
    box([8.1, 5.0], 2.4, "Proteins", "muted", 2),
    arrow([2.4, 4.7], [3.9, 3.9], "accent", 2),
    arrow([5.0, 4.7], [5.0, 3.95], "accent", 2),
    arrow([7.6, 4.7], [6.1, 3.9], "accent", 2),
    text([2.9, 4.0], "catabolism", "w", "accent", 1),
    box([5.0, 3.6], 2.6, "Acetyl CoA", "accent"),
    arrow([6.35, 3.6], [7.0, 3.6], "good", 3),
    box([8.3, 3.6], 2.6, "Fatty acids", "good", 3),
    arrow([5.0, 3.3], [5.0, 2.45], "accent"),
    { kind: "circle", centre: [5.0, 1.55], r: 0.9, tone: "accent" },
    text([5.0, 1.55], "Krebs", "n", "accent"),
    text([4.05, 1.6], "Oxaloacetate", "nw", "accent"),
    text([5.95, 1.6], "α-Ketoglutarate", "ne", "accent"),
    arrow([4.15, 1.3], [3.0, 0.75], "good", 3),
    box([2.2, 0.45], 3.0, "Aspartic acid", "good", 3),
    arrow([5.85, 1.3], [7.0, 0.75], "good", 3),
    box([7.8, 0.45], 3.0, "Glutamic acid", "good", 3),
    text([5.0, -0.45], "anabolism", "n", "good", 1),
  ],
};

/** Worked: oxaloacetate drawn off from the Krebs cycle makes aspartic acid. */
export const oxaloacetateWorked: Figure = {
  alt: "The Krebs cycle as a circle with oxaloacetate on it; an arrow draws oxaloacetate off to aspartic acid; the label says the cycle also builds",
  axes: "none",
  view: { x: [0, 10], y: [0.4, 3.7] },
  elements: [
    { kind: "circle", centre: [2.6, 1.8], r: 1.2, tone: "accent" },
    text([2.6, 1.6], "Krebs", "n", "accent"),
    { kind: "point", at: [2.6, 3.0], tone: "accent" },
    text([2.6, 3.05], "Oxaloacetate", "n", "accent"),
    arrow([3.6, 2.6], [5.75, 2.6], "good", 1),
    text([4.7, 2.65], "drawn off", "n", "good", 1),
    box([7.4, 2.6], 3.2, "Aspartic acid", "good", 1),
    text([7.4, 2.2], "the cycle also builds", "s", "good", 2),
  ],
};
