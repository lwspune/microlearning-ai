import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Respiration and Circulation: flowcharts, schematics and charts, checked against Balbharati
 * Std XII Biology, chapter 8. Anatomy (the tract, the heart, vessels, blood cells) is cropped off the book in the
 * concept files instead. Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.7): FigureElement => ({
  kind: "box",
  at,
  w,
  h,
  label,
  ...(step && { step }),
  ...(tone && { tone }),
});
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...(step && { step }), ...(tone && { tone }) });
const line = (from: Pt, to: Pt, step?: number, tone?: Tone, dashed?: boolean): FigureElement => ({
  kind: "segment",
  from,
  to,
  ...(dashed && { dashed }),
  ...(step && { step }),
  ...(tone && { tone }),
});
const path = (points: Pt[], step?: number, tone?: Tone): FigureElement => ({ kind: "curve", points, ...(step && { step }), ...(tone && { tone }) });
const text = (at: Pt, label: string, labelAt: At = "n", step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label",
  at,
  label,
  labelAt,
  tone,
  ...(step && { step }),
});
const fig = (alt: string, h: number, elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y: [0, h] }, elements });
const r2 = (v: number) => Math.round(v * 100) / 100;
const wave = (x0: number, x1: number, f: (x: number) => number, n = 16): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n;
    return [r2(x), r2(f(x))] as Pt;
  });

// ---- C01 Respiratory surfaces -------------------------------------------------------------------------------

export const surfacesIdea = fig(
  "A single cell, Amoeba, with oxygen diffusing in and carbon dioxide diffusing out across its surface, labelled body surface; beside it, large animals need special organs: gills in water, lungs in air",
  5.2,
  [
    { kind: "circle", centre: [2.2, 3.0], r: 0.95, step: 1 },
    text([2.2, 2.75], "Amoeba", "n", 1, "accent"),
    arrow([0.3, 3.9], [1.35, 3.45], 1, "good"),
    text([0.3, 3.9], "O₂", "n", 1),
    arrow([1.35, 2.55], [0.3, 2.1], 1),
    text([0.3, 2.1], "CO₂", "s", 1),
    box([2.2, 0.9], 3.4, "Body surface", 2, "good"),
    box([7.25, 4.2], 4.8, "Large: special organs", 2),
    arrow([6.25, 3.8], [5.9, 2.9], 3),
    arrow([8.25, 3.8], [8.6, 2.9], 3),
    box([5.85, 2.5], 2.7, "Water: gills", 3, "good"),
    box([8.6, 2.5], 2.3, "Air: lungs", 3, "good"),
  ],
);

const organRow = (y: number, animal: string, organ: string, step: number): FigureElement[] => [
  box([2.9, y], 5.4, animal, step, undefined, 0.65),
  box([7.9, y], 3.6, organ, step, "good", 0.65),
];
export const surfacesTable = fig(
  "A table of animals and their respiratory organs: protists, plasma membrane; insects, tracheal tubes; scorpions, book lungs; Limulus, book gills; tadpoles and salamanders, external gills; fishes, internal gills; reptiles, birds and mammals, lungs",
  6.6,
  [
    ...organRow(6.1, "Protists (Amoeba)", "Plasma membrane", 1),
    ...organRow(5.25, "Insects", "Tracheal tubes", 1),
    ...organRow(4.4, "Scorpions", "Book lungs", 2),
    ...organRow(3.55, "Limulus", "Book gills", 2),
    ...organRow(2.4, "Tadpoles, salamanders", "External gills", 3),
    ...organRow(1.55, "Fishes", "Internal gills", 3),
    ...organRow(0.7, "Reptiles, birds, mammals", "Lungs", 3),
  ],
);

export const insectTracheae = fig(
  "A flowchart: air enters the spiracles, runs along the tracheal tubes and reaches the body cells; a grey box says blood is not needed",
  3.3,
  [
    box([1.1, 2.6], 1.6, "Air"),
    arrow([1.95, 2.6], [2.75, 2.6], 1),
    box([4.0, 2.6], 2.4, "Spiracles", 1),
    arrow([5.25, 2.6], [5.95, 2.6], 1),
    box([7.7, 2.6], 3.3, "Tracheal tubes", 1),
    arrow([7.7, 2.2], [7.7, 1.5], 1),
    box([7.7, 1.1], 2.6, "Body cells", 1, "good"),
    box([2.8, 1.1], 3.9, "Blood: not needed", 2, "muted"),
  ],
);

// ---- C02 Respiratory tract ----------------------------------------------------------------------------------

export const noseConditions = fig(
  "A flowchart: air in, then hair and mucus in the nose filter it, then blood vessels warm and moisten it, then it goes to the lungs",
  3.3,
  [
    box([1.4, 2.6], 2.2, "Air in"),
    arrow([2.55, 2.6], [3.45, 2.6], 1),
    box([6.2, 2.6], 5.2, "Hair + mucus: filter", 1),
    arrow([6.2, 2.2], [6.2, 1.5], 2),
    box([6.2, 1.1], 6.3, "Blood vessels: warm, moisten", 2),
    arrow([3.0, 1.1], [2.55, 1.1], 2),
    box([1.4, 1.1], 2.2, "To lungs", 2, "good"),
  ],
);

// ---- C03 Breathing and lung volumes -------------------------------------------------------------------------

const ribs = (cx: number): FigureElement[] => [
  path([[cx - 1.55, 1.8], [cx - 1.65, 3.0], [cx - 1.35, 4.2], [cx - 0.5, 4.8]], undefined, "muted"),
  path([[cx + 1.55, 1.8], [cx + 1.65, 3.0], [cx + 1.35, 4.2], [cx + 0.5, 4.8]], undefined, "muted"),
  line([cx, 5.4], [cx, 4.5], undefined, "muted"),
];
export const breathingMechanics = fig(
  "Two chests side by side. Inspiration: the diaphragm is flat and pulled down, the lungs are large, air flows in as lung pressure falls. Expiration: the diaphragm domes up, the lungs are smaller, air flows out as the muscles relax",
  7.2,
  [
    ...ribs(2.5),
    ...ribs(7.5),
    text([2.5, 6.6], "Inspiration", "n", 1, "accent"),
    { kind: "ellipse", centre: [1.75, 3.25], rx: 0.6, ry: 1.2, step: 1 },
    { kind: "ellipse", centre: [3.25, 3.25], rx: 0.6, ry: 1.2, step: 1 },
    path(wave(0.95, 4.05, (x) => 1.8 - 0.25 * (1 - ((x - 2.5) / 1.55) ** 2)), 1),
    arrow([2.5, 2.6], [2.5, 1.75], 1),
    text([2.5, 1.0], "Diaphragm contracts", "n", 1),
    arrow([2.5, 6.4], [2.5, 5.5], 2, "good"),
    text([2.6, 6.0], "air in", "e", 2, "good"),
    text([2.5, 0.35], "Lung pressure falls", "n", 2),
    text([7.5, 6.6], "Expiration", "n", 3, "accent"),
    { kind: "ellipse", centre: [6.85, 3.55], rx: 0.5, ry: 0.9, step: 3 },
    { kind: "ellipse", centre: [8.15, 3.55], rx: 0.5, ry: 0.9, step: 3 },
    path(wave(5.95, 9.05, (x) => 1.8 + 0.8 * (1 - ((x - 7.5) / 1.55) ** 2)), 3),
    arrow([7.5, 1.9], [7.5, 2.45], 3),
    arrow([7.5, 5.5], [7.5, 6.4], 3),
    text([7.6, 6.0], "air out", "e", 3),
    text([7.5, 1.0], "Diaphragm domes up", "n", 3),
    text([7.5, 0.35], "Muscles relax", "n", 3),
  ],
);

// Spirometer trace: y = 0.6 + 1.1 × litres. RV 1.2 L, ERV 1.0 L, TV 0.5 L, IRV 2.5 L.
const L = (litres: number) => r2(0.6 + 1.1 * litres);
const tidal = (x0: number, x1: number) => wave(x0, x1, (x) => (L(2.2) + L(2.7)) / 2 - ((L(2.7) - L(2.2)) / 2) * Math.cos(2 * Math.PI * (x - x0)), 20);
export const lungVolumes = fig(
  "A spirometer trace: quiet breaths rise and fall by the tidal volume, then one deepest breath in and deepest breath out. Brackets on the right mark the tidal volume, the inspiratory reserve volume above it, the expiratory reserve volume below it and the residual volume at the bottom; a green bracket marks the vital capacity from the deepest out to the deepest in",
  7.0,
  [
    line([0.3, L(0)], [8.4, L(0)], undefined, "muted"),
    text([0.3, L(0)], "0", "s"),
    path([...tidal(0.4, 2.4), [3.2, L(5.2)], [4.1, L(1.2)], ...tidal(4.9, 6.9)], 1),
    line([3.2, L(5.2)], [9.3, L(5.2)], 1, "muted", true),
    line([4.1, L(1.2)], [9.3, L(1.2)], 1, "muted", true),
    line([6.9, L(2.7)], [7.7, L(2.7)], 1, "muted", true),
    line([6.9, L(2.2)], [7.7, L(2.2)], 1, "muted", true),
    line([7.7, L(2.2)], [7.7, L(2.7)], 1, "accent"),
    text([7.75, (L(2.2) + L(2.7)) / 2], "T.V.", "e", 1, "accent"),
    line([7.7, L(2.7)], [7.7, L(5.2)], 1, "accent"),
    text([7.75, (L(2.7) + L(5.2)) / 2], "I.R.V.", "e", 1, "accent"),
    line([7.7, L(1.2)], [7.7, L(2.2)], 1, "accent"),
    text([7.75, (L(1.2) + L(2.2)) / 2], "E.R.V.", "e", 1, "accent"),
    line([7.7, L(0)], [7.7, L(1.2)], 1, "muted"),
    text([7.75, (L(0) + L(1.2)) / 2], "R.V.", "e", 1),
    line([9.3, L(1.2)], [9.3, L(5.2)], 2, "good"),
    text([9.3, L(5.2)], "V.C.", "n", 2, "good"),
  ],
);

export const vitalCapacityStack = fig(
  "A stacked bar: expiratory reserve volume 1000 ml, tidal volume 500 ml and inspiratory reserve volume 2500 ml together make the vital capacity, 4000 ml; the residual volume, 1200 ml, sits under them in grey, outside the vital capacity",
  7.2,
  [
    box([3.0, 2.54], 2.6, "E.R.V. 1000", 1, undefined, 1.2),
    box([3.0, 3.44], 2.6, "T.V. 500", 1, undefined, 0.6),
    box([3.0, 5.24], 2.6, "I.R.V. 2500", 1, undefined, 3.0),
    line([4.7, 1.94], [4.7, 6.74], 1, "good"),
    text([4.8, 4.34], "V.C. = 4000 ml", "e", 1, "good"),
    box([3.0, 1.22], 2.6, "R.V. 1200", 2, "muted", 1.44),
    text([4.8, 1.22], "not in V.C.", "e", 2, "bad"),
  ],
);

// ---- C04 Gas transport and disorders ------------------------------------------------------------------------

export const gasTransportIdea = fig(
  "The lungs and the tissues joined by blood: oxygen goes from the lungs to the tissues, carbon dioxide comes back; haemoglobin in red blood cells carries most of it; asthma and emphysema in the lungs cut the exchange",
  3.4,
  [
    box([1.6, 2.0], 2.4, "Lungs", undefined, undefined, 1.2),
    box([8.4, 2.0], 2.4, "Tissues", undefined, undefined, 1.2),
    arrow([2.9, 2.55], [7.1, 2.55], 1, "good"),
    text([5.0, 2.6], "O₂", "n", 1, "good"),
    arrow([7.1, 1.45], [2.9, 1.45], 1),
    text([5.0, 1.4], "CO₂", "s", 1),
    box([5.0, 2.0], 3.0, "Hb in RBCs", 2, "accent", 0.55),
    box([2.1, 0.45], 3.9, "Asthma, emphysema", 3, "bad", 0.6),
  ],
);

const BAR0 = 1.2; // 0% at x 1.2, 100% at x 9.8
const pct = (p: number) => (p * 8.6) / 100;
const seg = (from: number, p: number, y: number, label: string, step: number, tone?: Tone): FigureElement =>
  box([r2(BAR0 + pct(from) + pct(p) / 2), y], r2(pct(p)), label, step, tone, 0.75);
const plain = (from: number, p: number, y: number, step: number): FigureElement => {
  const x0 = r2(BAR0 + pct(from)), x1 = r2(BAR0 + pct(from + p));
  return { kind: "area", points: [[x0, y - 0.375], [x1, y - 0.375], [x1, y + 0.375], [x0, y + 0.375]], tone: "muted", step };
};
export const gasTransportShares = fig(
  "Two bars. Oxygen: 97% as oxyhaemoglobin, 3% in plasma. Carbon dioxide: 70% as bicarbonate, 23% in red blood cells, 7% in plasma. Between them, carbon monoxide binds haemoglobin 250 times more strongly than oxygen",
  5.6,
  [
    text([1.1, 4.6], "O₂", "w", 1, "accent"),
    seg(0, 97, 4.6, "Oxyhaemoglobin 97%", 1, "good"),
    plain(97, 3, 4.6, 1),
    text([9.8, 4.15], "3% plasma", "sw", 1),
    box([5.5, 2.9], 7.0, "CO binds Hb 250× more strongly", 2, "bad"),
    text([1.1, 1.2], "CO₂", "w", 3, "accent"),
    seg(0, 70, 1.2, "Bicarbonate 70%", 3),
    seg(70, 23, 1.2, "RBC 23%", 3, "good"),
    plain(93, 7, 1.2, 3),
    text([9.8, 0.75], "7% plasma", "sw", 3),
  ],
);

const disorderRow = (y: number, part: string, disorder: string, step: number): FigureElement[] => [
  box([1.7, y], 3.0, part, step, "muted"),
  arrow([3.25, y], [4.3, y], step, "bad"),
  box([7.15, y], 5.6, disorder, step, "bad"),
];
export const respiratoryDisorders = fig(
  "Where each disorder strikes: the sinuses, sinusitis, inflamed; the larynx, laryngitis, hoarse voice; the bronchioles, asthma, wheezing; the alveoli, emphysema, alveoli break down",
  5.4,
  [
    ...disorderRow(4.6, "Sinuses", "Sinusitis: inflamed", 3),
    ...disorderRow(3.4, "Larynx", "Laryngitis: hoarse voice", 3),
    ...disorderRow(2.2, "Bronchioles", "Asthma: wheezing", 1),
    ...disorderRow(1.0, "Alveoli", "Emphysema: break down", 2),
  ],
);

export const coTreatment = fig(
  "A flowchart: carboxyhaemoglobin, then fresh air, then pure oxygen, which gives back oxyhaemoglobin",
  3.4,
  [
    box([2.35, 2.6], 4.3, "Carboxyhaemoglobin", undefined, "bad"),
    arrow([4.55, 2.6], [5.45, 2.6], 1),
    box([6.8, 2.6], 2.6, "Fresh air", 1),
    arrow([6.8, 2.2], [6.8, 1.5], 2),
    box([6.8, 1.1], 2.6, "Pure O₂", 2),
    arrow([5.45, 1.1], [4.15, 1.1], 2),
    box([2.35, 1.1], 3.5, "Oxyhaemoglobin", 2, "good"),
  ],
);

// ---- C05 Circulation types ----------------------------------------------------------------------------------

export const circulationIdea = fig(
  "A single cell with its cytoplasm streaming round, labelled cyclosis; beside it a large animal needs a circulatory system, which is either open or closed",
  5.0,
  [
    box([2.6, 4.2], 4.8, "Single cell: cyclosis", 1),
    { kind: "circle", centre: [2.4, 1.9], r: 1.1, step: 1 },
    { kind: "arc", centre: [2.4, 1.9], r: 0.6, from: 20, to: 320, step: 1 },
    arrow([2.85, 1.52], [3.0, 1.68], 1),
    box([7.55, 4.2], 4.6, "Large animal: system", 2),
    arrow([6.6, 3.8], [6.0, 2.9], 3),
    arrow([8.5, 3.8], [9.0, 2.9], 3),
    box([5.9, 2.5], 2.0, "Open", 3),
    box([9.0, 2.5], 1.6, "Closed", 3),
  ],
);

export const openClosed = fig(
  "Left, open circulation: the heart pumps blood into a body cavity, the haemocoel, and it seeps back; low pressure. Right, closed circulation: the heart pumps blood round a loop of vessels through capillaries and back; high pressure, with haemoglobin",
  6.0,
  [
    text([2.5, 5.3], "Open", "n", 1, "accent"),
    box([2.5, 4.4], 1.6, "Heart", 1),
    arrow([2.0, 4.05], [1.4, 3.35], 1),
    arrow([3.6, 3.35], [3.0, 4.05], 1),
    { kind: "area", points: [[0.4, 1.9], [4.6, 1.9], [4.6, 3.3], [0.4, 3.3]], label: "Haemocoel", tone: "muted", step: 1 },
    text([2.5, 0.8], "Low pressure", "n", 3),
    text([7.5, 5.3], "Closed", "n", 2, "accent"),
    box([7.5, 4.4], 1.6, "Heart", 2),
    path([[8.3, 4.4], [9.5, 4.4], [9.5, 2.0], [5.5, 2.0], [5.5, 4.4], [6.7, 4.4]], 2),
    arrow([9.5, 3.6], [9.5, 2.7], 2),
    arrow([5.5, 2.8], [5.5, 3.7], 2),
    text([7.5, 2.0], "capillaries", "s", 2),
    text([7.5, 0.8], "High pressure", "n", 3, "good"),
    text([7.5, 0.15], "Haemoglobin", "n", 3, "good"),
  ],
);

export const singleDouble = fig(
  "Left, single circulation in fishes: heart to gills to body and back to the heart, once per round. Right, double circulation in birds and mammals: heart to lungs and back (pulmonary), then heart to body and back (systemic)",
  6.4,
  [
    text([2.5, 5.7], "Single: fishes", "n", 1, "accent"),
    box([1.2, 3.0], 1.8, "Heart", 1),
    box([3.6, 4.6], 1.8, "Gills", 1),
    box([3.6, 1.4], 1.8, "Body", 1),
    arrow([1.6, 3.35], [2.85, 4.3], 1),
    arrow([3.6, 4.25], [3.6, 1.75], 1),
    arrow([2.85, 1.7], [1.6, 2.65], 1),
    text([7.5, 5.7], "Double: birds, mammals", "n", 2, "accent"),
    box([7.5, 4.8], 1.8, "Lungs", 2),
    box([7.5, 3.0], 1.8, "Heart", 2),
    box([7.5, 1.2], 1.8, "Body", 2),
    arrow([7.1, 3.35], [7.1, 4.45], 2),
    arrow([7.9, 4.45], [7.9, 3.35], 2),
    arrow([7.9, 2.65], [7.9, 1.55], 2),
    arrow([7.1, 1.55], [7.1, 2.65], 2),
    text([6.9, 3.9], "Pulmonary", "w", 3),
    text([6.9, 2.1], "Systemic", "w", 3),
  ],
);

// ---- C06 Blood: plasma, RBCs, platelets ---------------------------------------------------------------------

export const centrifugedBlood = fig(
  "A centrifuged tube of blood: straw-coloured plasma, 55%, on top (90% water, 7 to 8% proteins), a thin band, and red blood cells, 44%, at the bottom. Beside it a plain circle for a red blood cell, labelled no nucleus. Haematocrit is the RBC volume divided by the total volume",
  6.0,
  [
    box([2.4, 4.275], 2.4, "Plasma 55%", 1, undefined, 2.75),
    text([3.7, 4.6], "90% water", "e", 1),
    text([3.7, 3.95], "7–8% proteins", "e", 1),
    { kind: "area", points: [[1.2, 2.8], [3.6, 2.8], [3.6, 2.9], [1.2, 2.9]], tone: "muted", step: 2 },
    box([2.4, 1.7], 2.4, "RBCs 44%", 2, "bad", 2.2),
    { kind: "circle", centre: [8.4, 4.4], r: 0.8, tone: "bad", step: 2 },
    text([8.4, 3.4], "RBC: no nucleus", "s", 2),
    line([0.9, 0.6], [0.9, 2.8], 3, "bad"),
    line([0.5, 0.6], [0.5, 5.65], 3, "accent"),
    text([3.7, 1.7], "Haematocrit = RBC ÷ total", "e", 3, "accent"),
  ],
);

export const clotting = fig(
  "A flowchart of clotting: megakaryocytes give platelets; damage releases thromboplastin, which turns prothrombin into thrombin; thrombin turns fibrinogen into fibrin, which makes the clot",
  5.9,
  [
    box([2.3, 5.2], 3.4, "Megakaryocyte", 1),
    arrow([4.05, 5.2], [5.25, 5.2], 1),
    box([6.5, 5.2], 2.4, "Platelets", 1),
    box([1.3, 3.7], 2.0, "Damage", 2, "bad"),
    arrow([2.35, 3.7], [3.05, 3.7], 2),
    box([4.8, 3.7], 3.4, "Thromboplastin", 2),
    box([1.9, 2.2], 2.9, "Prothrombin", 2, "muted"),
    arrow([3.4, 2.2], [6.1, 2.2], 2),
    arrow([4.8, 3.35], [4.8, 2.3], 2),
    box([7.3, 2.2], 2.3, "Thrombin", 2),
    box([1.9, 0.7], 2.7, "Fibrinogen", 3, "muted"),
    arrow([3.3, 0.7], [5.2, 0.7], 3),
    arrow([6.6, 1.85], [4.6, 0.85], 3),
    box([6.0, 0.7], 1.6, "Fibrin", 3),
    arrow([6.85, 0.7], [7.65, 0.7], 3),
    box([8.5, 0.7], 1.6, "Clot", 3, "bad"),
  ],
);

// ---- C07 WBCs and lymph -------------------------------------------------------------------------------------

const wbcX = (n: number) => r2(0.5 + (n / 12000) * 9); // 0 to 12000 per mm³ along x 0.5 to 9.5
export const wbcCount = fig(
  "A number line of WBC counts from 0 to 12000 per cubic millimetre: a green band marks normal, 5000 to 11000; a red point at 3000 sits below it, labelled leucopenia",
  3.0,
  [
    line([wbcX(0), 1.5], [wbcX(12000), 1.5], undefined, "muted"),
    text([wbcX(0), 1.3], "0", "s"),
    { kind: "area", points: [[wbcX(5000), 1.3], [wbcX(11000), 1.3], [wbcX(11000), 1.7], [wbcX(5000), 1.7]], tone: "good", step: 1 },
    text([wbcX(8000), 1.8], "Normal", "n", 1, "good"),
    text([wbcX(5000), 1.25], "5000", "s", 1),
    text([wbcX(11000), 1.25], "11000", "s", 1),
    { kind: "point", at: [wbcX(3000), 1.5], label: "3000", labelAt: "n", tone: "bad", step: 2 },
    text([wbcX(3000), 2.15], "Leucopenia", "n", 2, "bad"),
  ],
);

// ---- C08 Heart structure ------------------------------------------------------------------------------------

// The book's Figs. 8.19 to 8.21 are too wide to read on a phone (labels about 9 px), so these slides get schematics.
export const heartIdea = fig(
  "A schematic heart: a double-layered pericardium round four chambers; the right atrium above the right ventricle on the left of the picture, the left atrium above the left ventricle on the right; the tricuspid valve between the right chambers and the bicuspid valve between the left ones, with arrows showing blood passing down from atrium to ventricle",
  7.3,
  [
    { kind: "ellipse", centre: [5.0, 3.45], rx: 4.8, ry: 3.3, step: 1 },
    { kind: "ellipse", centre: [5.0, 3.45], rx: 4.55, ry: 3.1, step: 1 },
    text([5.0, 6.8], "Pericardium", "n", 1, "accent"),
    box([3.25, 4.9], 3.1, "Right atrium", 2, "muted", 1.2),
    box([6.75, 4.9], 3.1, "Left atrium", 2, "bad", 1.2),
    box([3.25, 2.35], 3.1, "Right ventricle", 2, "muted", 1.9),
    box([6.75, 2.35], 3.1, "Left ventricle", 2, "bad", 1.9),
    box([2.95, 3.8], 2.1, "Tricuspid", 3, "accent", 0.5),
    box([7.05, 3.8], 2.1, "Bicuspid", 3, "accent", 0.5),
    arrow([4.35, 4.25], [4.35, 3.35], 3),
    arrow([5.65, 4.25], [5.65, 3.35], 3),
  ],
);

const valveRow = (y: number, place: string, valve: string, step: number): FigureElement[] => [
  box([3.1, y], 5.8, place, step, "muted", 0.65),
  box([8.0, y], 3.6, valve, step, "accent", 0.65),
];
export const heartValves = fig(
  "A table of the heart's valves: between the right atrium and ventricle, tricuspid; between the left atrium and ventricle, bicuspid (mitral); at the openings into the aorta and pulmonary trunk, semilunar; at the opening of the inferior vena cava, Eustachian; at the opening of the coronary sinus, Thebesian",
  5.7,
  [
    ...valveRow(5.0, "Right atrium → ventricle", "Tricuspid", 1),
    ...valveRow(4.15, "Left atrium → ventricle", "Bicuspid (mitral)", 1),
    ...valveRow(3.0, "Aorta, pulmonary trunk", "Semilunar", 2),
    ...valveRow(1.85, "Inferior vena cava opening", "Eustachian", 3),
    ...valveRow(1.0, "Coronary sinus opening", "Thebesian", 3),
  ],
);

export const heartChambers = fig(
  "The heart's four chambers as boxes: the right atrium passes blood to the right ventricle, which sends it by the pulmonary artery to the lungs; the pulmonary veins bring it back to the left atrium, which passes it to the left ventricle, which sends it by the aorta to the body; the vena cava returns it to the right atrium",
  6.6,
  [
    box([5.0, 5.9], 2.0, "Lungs"),
    box([5.0, 1.0], 2.0, "Body"),
    box([2.6, 4.2], 3.0, "Right atrium", 1, "muted"),
    arrow([2.6, 3.85], [2.6, 3.15], 1),
    box([2.6, 2.8], 3.6, "Right ventricle", 1, "muted"),
    path([[0.8, 2.8], [0.5, 2.8], [0.5, 5.9]], 1),
    arrow([0.5, 5.9], [3.95, 5.9], 1),
    text([2.2, 5.95], "Pulmonary artery", "n", 1),
    path([[4.0, 1.0], [4.5, 1.0], [4.5, 4.2]], 1),
    arrow([4.5, 4.2], [4.15, 4.2], 1),
    text([4.4, 1.8], "Vena cava", "w", 1),
    box([7.4, 4.2], 3.0, "Left atrium", 2, "bad"),
    arrow([7.4, 3.85], [7.4, 3.15], 2),
    box([7.4, 2.8], 3.6, "Left ventricle", 2, "bad"),
    arrow([7.4, 2.45], [6.05, 1.15], 2),
    text([7.0, 1.6], "Aorta", "e", 2),
    path([[6.05, 5.9], [9.5, 5.9], [9.5, 4.2]], 3, "good"),
    arrow([9.5, 4.2], [8.95, 4.2], 3, "good"),
    text([7.8, 5.95], "Pulmonary veins", "n", 3, "good"),
  ],
);

export const cuspidValve = fig(
  "A cuspid valve closed between atrium and ventricle: blood pushes up from the contracting ventricle; the valve cusps are tied by chordae tendinae to papillary muscles on the ventricle wall, so they cannot flip into the atrium",
  5.4,
  [
    text([5.0, 4.9], "Atrium", "n"),
    line([1.0, 4.4], [3.0, 4.4], undefined, "muted"),
    line([7.0, 4.4], [9.0, 4.4], undefined, "muted"),
    line([3.0, 4.4], [4.9, 3.7]),
    line([7.0, 4.4], [5.1, 3.7]),
    text([7.3, 3.9], "Valve cusps", "e"),
    arrow([5.0, 2.0], [5.0, 3.2], undefined, "bad"),
    line([4.6, 3.85], [4.0, 2.0], 1, "accent"),
    line([3.8, 4.1], [3.6, 2.0], 1, "accent"),
    line([5.4, 3.85], [6.0, 2.0], 1, "accent"),
    line([6.2, 4.1], [6.4, 2.0], 1, "accent"),
    text([3.4, 3.0], "Chordae tendinae", "w", 1, "accent"),
    { kind: "area", points: [[3.2, 1.0], [4.4, 1.0], [4.1, 2.0], [3.5, 2.0]], tone: "bad", step: 2 },
    { kind: "area", points: [[5.6, 1.0], [6.8, 1.0], [6.5, 2.0], [5.9, 2.0]], tone: "bad", step: 2 },
    line([1.0, 1.0], [9.0, 1.0], undefined, "muted"),
    text([5.0, 0.8], "Papillary muscles", "s", 2, "bad"),
    text([8.2, 1.2], "Ventricle", "n"),
  ],
);

// ---- C09 Cardiac cycle and ECG ------------------------------------------------------------------------------

const nodeY = [6.3, 5.2, 4.1, 3.0, 1.9, 0.8];
export const conductingSystem = fig(
  "A flowchart of the heart's conducting system: the SA node, the pacemaker in the right atrium, passes the impulse to the AV node, then the bundle of His down the septum, the right and left bundle branches and the Purkinje fibres in the ventricle walls; then the ventricles contract, one cardiac cycle",
  7.0,
  [
    box([3.0, nodeY[0]], 4.6, "SA node: pacemaker", 1, "bad", 0.6),
    text([5.6, nodeY[0]], "in right atrium", "e", 1),
    box([3.0, nodeY[1]], 4.6, "AV node", 2, undefined, 0.6),
    box([3.0, nodeY[2]], 4.6, "Bundle of His", 2, undefined, 0.6),
    text([5.6, nodeY[2]], "down the septum", "e", 2),
    box([3.0, nodeY[3]], 4.6, "Right + left branches", 2, undefined, 0.6),
    box([3.0, nodeY[4]], 4.6, "Purkinje fibres", 2, undefined, 0.6),
    text([5.6, nodeY[4]], "in ventricle walls", "e", 2),
    ...[0, 1, 2, 3].map((i) => arrow([3.0, nodeY[i] - 0.3], [3.0, nodeY[i + 1] + 0.3], 2)),
    arrow([3.0, nodeY[4] - 0.3], [3.0, nodeY[5] + 0.3], 3),
    box([3.0, nodeY[5]], 4.6, "Ventricles contract", 3, "good", 0.6),
    text([5.6, nodeY[5]], "one cardiac cycle", "e", 3, "good"),
  ],
);

const tX = (t: number) => r2(2.4 + t * 9); // 0 to 0.8 s along x 2.4 to 9.6
export const cardiacCycle = fig(
  "The 0.8 second cardiac cycle as two bars, after the textbook's Fig. 8.22. Atria: systole (AS) 0 to 0.1 s, then diastole (AD) to 0.8 s. Ventricles: systole (VS) 0.1 to 0.4 s, then diastole (VD) to 0.8 s. Joint diastole runs 0.4 to 0.8 s",
  4.4,
  [
    text([2.3, 3.6], "Atria", "w", 1),
    box([(tX(0) + tX(0.1)) / 2, 3.6], tX(0.1) - tX(0), "AS", 1, "bad"),
    box([(tX(0.1) + tX(0.8)) / 2, 3.6], tX(0.8) - tX(0.1), "AD", 1, "muted"),
    text([2.3, 2.4], "Ventricles", "w", 2),
    box([(tX(0) + tX(0.1)) / 2, 2.4], tX(0.1) - tX(0), "VD", 2, "muted"),
    box([(tX(0.1) + tX(0.4)) / 2, 2.4], tX(0.4) - tX(0.1), "VS", 2, "bad"),
    box([(tX(0.4) + tX(0.8)) / 2, 2.4], tX(0.8) - tX(0.4), "VD", 2, "muted"),
    box([(tX(0.4) + tX(0.8)) / 2, 1.3], tX(0.8) - tX(0.4), "Joint diastole", 3, "good"),
    line([tX(0), 0.6], [tX(0.8), 0.6], undefined, "muted"),
    line([tX(0.1), 0.6], [tX(0.1), 4.0], undefined, "muted", true),
    line([tX(0.4), 0.6], [tX(0.4), 4.0], undefined, "muted", true),
    text([tX(0), 0.55], "0", "s"),
    text([tX(0.1), 0.55], "0.1", "s"),
    text([tX(0.4), 0.55], "0.4", "s"),
    text([tX(0.8), 0.55], "0.8 s", "sw"),
  ],
);

const ecgBase = 2.0;
export const ecgTrace = fig(
  "One heartbeat on an ECG: a small upward P wave, then the QRS complex (a dip Q, a tall spike R, a dip S), then a broad upward T wave",
  5.6,
  [
    path([[0.3, ecgBase], [1.2, ecgBase]], undefined, "muted"),
    path(wave(1.2, 2.6, (x) => ecgBase + 0.6 * Math.sin((Math.PI * (x - 1.2)) / 1.4), 12), 1),
    text([1.9, 2.65], "P", "n", 1, "accent"),
    path([[2.6, ecgBase], [3.4, ecgBase]], undefined, "muted"),
    path([[3.4, ecgBase], [3.6, 1.7], [4.0, 5.0], [4.4, 1.4], [4.7, ecgBase]], 2),
    text([3.55, 1.7], "Q", "sw", 2, "accent"),
    text([4.0, 5.0], "R", "n", 2, "accent"),
    text([4.45, 1.4], "S", "se", 2, "accent"),
    path([[4.7, ecgBase], [5.8, ecgBase]], undefined, "muted"),
    path(wave(5.8, 7.6, (x) => ecgBase + 0.9 * Math.sin((Math.PI * (x - 5.8)) / 1.8), 12), 3),
    text([6.7, 2.95], "T", "n", 3, "accent"),
    path([[7.6, ecgBase], [9.7, ecgBase]], undefined, "muted"),
  ],
);

export const cardiacOutput = fig(
  "Stroke volume, 70 ml, times heart rate, 72 a minute, gives cardiac output, 5040 ml a minute",
  3.3,
  [
    box([2.4, 2.6], 4.4, "Stroke volume 70 ml", 1),
    text([5.0, 2.4], "×", "n", 1, "accent"),
    box([7.6, 2.6], 4.4, "Heart rate 72/min", 1),
    arrow([5.0, 2.15], [5.0, 1.45], 2),
    box([5.0, 1.05], 6.0, "Cardiac output 5040 ml/min", 2, "good"),
  ],
);

// ---- C10 Vessels and blood pressure -------------------------------------------------------------------------

export const vesselLoop = fig(
  "Blood leaves the heart in arteries, passes through capillaries, and returns in veins to the heart; blood pushes on the vessel walls, and blood pressure is taken in an artery",
  4.2,
  [
    box([1.0, 2.6], 1.5, "Heart"),
    arrow([1.8, 2.6], [2.2, 2.6], 1),
    box([3.25, 2.6], 2.0, "Arteries", 1, "bad"),
    arrow([4.3, 2.6], [4.75, 2.6], 1),
    box([6.1, 2.6], 2.6, "Capillaries", 1),
    arrow([7.45, 2.6], [7.95, 2.6], 1),
    box([8.75, 2.6], 1.5, "Veins", 1, "muted"),
    path([[8.75, 2.25], [8.75, 1.4], [1.0, 1.4]], 1, "muted"),
    arrow([1.0, 1.4], [1.0, 2.25], 1, "muted"),
    text([5.0, 3.2], "Blood pushes on the walls", "n", 2),
    path([[2.05, 2.05], [4.45, 2.05], [4.45, 3.15], [2.05, 3.15], [2.05, 2.05]], 3, "bad"),
    text([3.25, 1.3], "BP taken here", "s", 3, "bad"),
  ],
);

// Pressure in an artery: y = 1.8 + (p − 80) × 0.06; three beats.
const P = (mmHg: number) => r2(1.8 + (mmHg - 80) * 0.06);
const beat = (t: number) => (t < 0.5 ? 80 + 40 * Math.sin((Math.PI / 2) * (t / 0.5)) : 80 + 40 * Math.exp(-(t - 0.5) * 1.6) - 40 * Math.exp(-2.3 * 1.6) * ((t - 0.5) / 2.3));
export const bpWave = fig(
  "Pressure in an artery over three heartbeats, rising to 120 mmHg (systolic) and falling to 80 mmHg (diastolic); above, cardiac output up plus resistance up gives blood pressure up",
  6.2,
  [
    line([1.0, P(120)], [9.6, P(120)], 1, "muted", true),
    line([1.0, P(80)], [9.6, P(80)], 1, "muted", true),
    text([0.9, P(120)], "120", "w", 1),
    text([0.9, P(80)], "80", "w", 1),
    path(
      [0, 1, 2].flatMap((k) => wave(1.0 + 2.8 * k, 1.0 + 2.8 * (k + 1), (x) => P(beat(x - 1.0 - 2.8 * k)), 28)),
      1,
    ),
    text([9.6, P(120) + 0.1], "Systolic", "nw", 1),
    text([9.6, P(80) - 0.1], "Diastolic", "sw", 1),
    box([2.1, 5.6], 3.7, "Cardiac output ↑", 2),
    text([4.22, 5.4], "+", "n", 2, "accent"),
    box([5.95, 5.6], 2.9, "Resistance ↑", 2),
    arrow([7.45, 5.6], [8.25, 5.6], 2),
    box([9.0, 5.6], 1.4, "BP ↑", 2, "bad"),
  ],
);

const B0 = 0.8; // 0 mmHg at y 0.8; 0.03 a mmHg
const bar = (x: number, mmHg: number, step: number, tone?: Tone): FigureElement => box([x, r2(B0 + mmHg * 0.015)], 1.2, String(mmHg), step, tone, r2(mmHg * 0.03));
export const bpReading = fig(
  "Bars of blood pressure: normal 120 over 80, and the reading 150 over 95; dashed lines at 140 and 90 mark where high blood pressure begins, and both bars of the reading pass them",
  6.0,
  [
    line([1.0, B0], [9.2, B0], undefined, "muted"),
    bar(1.8, 120, 1, "good"),
    bar(3.2, 80, 1, "good"),
    text([2.5, 0.7], "Normal", "s", 1),
    line([1.0, B0 + 140 * 0.03], [9.2, B0 + 140 * 0.03], 2, "bad", true),
    line([1.0, B0 + 90 * 0.03], [9.2, B0 + 90 * 0.03], 2, "bad", true),
    text([0.9, B0 + 140 * 0.03], "140", "w", 2, "bad"),
    text([0.9, B0 + 90 * 0.03], "90", "w", 2, "bad"),
    text([9.5, B0 + 140 * 0.03 - 0.25], "140/90: high", "sw", 2, "bad"),
    bar(5.6, 150, 2, "bad"),
    bar(7.0, 95, 2, "bad"),
    text([6.3, 0.7], "Reading", "s", 2),
  ],
);
