import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Plant Water Relation (Balbharati Std XII Biology, chapter 6): schematics, flowcharts and
 * comparison tables, with the book's terms. Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, tone?: Tone, step?: number, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...(tone && { tone }), ...st(step) });
const frame = (at: Pt, w: number, h: number, tone: Tone = "muted", step?: number): FigureElement => ({ kind: "box", at, w, h, tone, ...st(step) });
const arrow = (from: Pt, to: Pt, tone?: Tone, step?: number): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...st(step) });
const line = (from: Pt, to: Pt, tone: Tone = "muted", step?: number, dashed?: boolean): FigureElement => ({ kind: "segment", from, to, tone, ...st(step), ...(dashed && { dashed }) });
const text = (at: Pt, label: string, labelAt: At = "n", tone: Tone = "muted", step?: number): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });
const dot = (at: Pt, label: string, labelAt: At, tone?: Tone, step?: number): FigureElement => ({ kind: "point", at, label, labelAt, ...(tone && { tone }), ...st(step) });
const rect = (x0: number, y0: number, x1: number, y1: number, tone?: Tone, step?: number): FigureElement => ({
  kind: "area",
  points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]],
  ...(tone && { tone }),
  ...st(step),
});
const r2 = (v: number) => Math.round(v * 100) / 100;
/** Points on a circle from angle a0 to a1 (degrees). */
const arcPts = (c: Pt, r: number, a0: number, a1: number, n = 6): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [r2(c[0] + r * Math.cos(a)), r2(c[1] + r * Math.sin(a))] as Pt;
  });

// ---- C01 Water in the soil ---------------------------------------------------------------------------------

const PA: Pt = [1.5, 4.6], PB: Pt = [4.0, 4.6], PC: Pt = [1.5, 2.1], PD: Pt = [4.0, 2.1];
const FILM = 1.15;

/** Idea slide: four soil particles with their water films, capillary water in the pore between them. */
export const soilWater: Figure = {
  alt: "Four round soil particles, each wrapped in a thin film of hygroscopic water; capillary water fills the pore between them and is available to roots; gravitational water drains down between the particles; combined water is bound inside a particle",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.2] },
  elements: [
    {
      kind: "area",
      points: [...arcPts(PA, FILM, 0, -90), ...arcPts(PC, FILM, 90, 0), ...arcPts(PD, FILM, 180, 90), ...arcPts(PB, FILM, -90, -180)],
      tone: "good",
      step: 2,
    },
    ...[PA, PB, PC, PD].flatMap((c): FigureElement[] => [
      { kind: "circle", centre: c, r: 1.0, tone: "muted" },
      { kind: "circle", centre: c, r: FILM, tone: "accent", step: 1 },
    ]),
    text(PA, "particle", "n", "muted"),
    arrow([2.75, 3.0], [2.75, 0.2], "accent", 1),
    line([5.15, 4.6], [5.4, 4.6], "accent", 1),
    text([5.45, 4.6], "hygroscopic film", "e", "accent", 1),
    line([2.75, 3.35], [5.4, 3.35], "good", 2),
    text([5.45, 3.35], "capillary water", "e", "good", 2),
    text([5.45, 2.85], "available to roots", "e", "good", 2),
    line([4.0, 2.1], [5.4, 2.1], "muted", 1),
    text([5.45, 2.1], "combined water, bound", "e", "muted", 1),
    text([2.95, 0.4], "gravitational water drains away", "e", "accent", 1),
  ],
};

/** Formal "Forms of soil water": the four forms, where each is held, and the one roots can use. */
export const soilWaterForms: Figure = {
  alt: "A table of the four forms of soil water: gravitational water drains below the roots; capillary water sits in the pores and is available; hygroscopic water is a film on the particles; combined water is held in silicon and aluminium oxides",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    box([2.5, 3.7], 4.6, "Gravitational water", "muted", 1),
    box([7.4, 3.7], 4.4, "drains below roots", "muted", 1),
    box([2.5, 2.7], 4.6, "Capillary water", "good", 2),
    box([7.4, 2.7], 4.4, "in pores: available", "good", 2),
    box([2.5, 1.7], 4.6, "Hygroscopic water", "muted", 3),
    box([7.4, 1.7], 4.4, "film on particles", "muted", 3),
    box([2.5, 0.7], 4.6, "Combined water", "muted", 3),
    box([7.4, 0.7], 4.4, "in Si, Al oxides", "muted", 3),
  ],
};

const MOL: Pt[] = [[4.5, 1.0], [5.5, 1.6], [4.5, 2.2], [5.5, 2.8], [4.5, 3.4], [5.5, 4.0], [4.5, 4.6]];

/** Formal "Properties of water": water molecules in a xylem tube, linked to each other and to the walls. */
export const cohesionAdhesion: Figure = {
  alt: "A xylem tube filled with a column of water; water molecules are linked to each other (cohesion) and to the xylem walls (adhesion), keeping the column unbroken",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.2] },
  elements: [
    rect(3.6, 0.3, 6.4, 4.95, "accent"),
    line([3.6, 0.3], [3.6, 5.3]),
    line([6.4, 0.3], [6.4, 5.3]),
    text([6.4, 4.4], "xylem wall", "e"),
    ...MOL.slice(1).map((m, i) => line(MOL[i], m, "good", 1)),
    ...MOL.map((m): FigureElement => line(m[0] < 5 ? [4.25, m[1]] : [5.75, m[1]], m[0] < 5 ? [3.6, m[1]] : [6.4, m[1]], "bad", 2)),
    ...MOL.map((m): FigureElement => ({ kind: "circle", centre: m, r: 0.25 })),
    text([3.4, 3.1], "cohesion", "w", "good", 1),
    text([3.4, 2.6], "water–water", "w", "good", 1),
    text([6.6, 3.1], "adhesion", "e", "bad", 2),
    text([6.6, 2.6], "water–wall", "e", "bad", 2),
    text([5.0, 5.4], "unbroken water column", "n", "accent", 3),
  ],
};

// ---- C02 Diffusion and osmosis -----------------------------------------------------------------------------

const beaker = (x: number): FigureElement[] => [line([x - 1.5, 3.9], [x - 1.5, 1.0]), line([x - 1.5, 1.0], [x + 1.5, 1.0]), line([x + 1.5, 1.0], [x + 1.5, 3.9])];

/** Formal "Kinds of solution": a cell in hypotonic, isotonic and hypertonic solution. */
export const solutions: Figure = {
  alt: "Three beakers: in the hypotonic one a swollen cell with arrows of water entering; in the isotonic one a cell with water going in and out equally; in the hypertonic one a shrunken cell with arrows of water leaving",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.8] },
  elements: [
    ...beaker(1.67),
    ...beaker(5.0),
    ...beaker(8.33),
    { kind: "ellipse", centre: [1.67, 2.4], rx: 0.8, ry: 1.0, tone: "good", step: 1 },
    arrow([0.27, 2.4], [0.82, 2.4], "good", 1),
    arrow([3.07, 2.4], [2.52, 2.4], "good", 1),
    text([1.67, 0.95], "Hypotonic", "s", "accent", 1),
    text([1.67, 4.0], "water enters", "n", "good", 1),
    { kind: "ellipse", centre: [8.33, 2.4], rx: 0.45, ry: 0.6, tone: "bad", step: 2 },
    arrow([8.83, 2.4], [9.73, 2.4], "bad", 2),
    arrow([7.83, 2.4], [6.93, 2.4], "bad", 2),
    text([8.33, 0.95], "Hypertonic", "s", "accent", 2),
    text([8.33, 4.0], "water leaves", "n", "bad", 2),
    { kind: "ellipse", centre: [5.0, 2.4], rx: 0.65, ry: 0.85, step: 3 },
    arrow([3.7, 2.7], [4.3, 2.7], "muted", 3),
    arrow([5.7, 2.1], [6.3, 2.1], "muted", 3),
    text([5.0, 0.95], "Isotonic", "s", "accent", 3),
    text([5.0, 4.0], "no net flow", "n", "muted", 3),
  ],
};

/** Formal "Plasmolysis": a turgid cell, the same cell plasmolysed, and deplasmolysed again. */
export const plasmolysis: Figure = {
  alt: "Three plant cells: a turgid cell whose protoplast fills its wall; in hypertonic solution the protoplast shrinks away from the wall (plasmolysis); back in hypotonic solution it swells to fill the wall again (deplasmolysis)",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    frame([1.3, 2.2], 2.2, 2.8),
    frame([1.3, 2.2], 1.9, 2.5, "good"),
    text([1.3, 0.75], "turgid", "s", "accent"),
    arrow([2.6, 2.2], [3.7, 2.2], "bad", 1),
    text([3.15, 3.9], "hypertonic", "n", "bad", 1),
    frame([5.0, 2.2], 2.2, 2.8, "muted", 1),
    { kind: "ellipse", centre: [5.0, 2.2], rx: 0.6, ry: 0.85, tone: "bad", step: 1 },
    text([5.0, 0.75], "plasmolysis", "s", "bad", 1),
    arrow([6.3, 2.2], [7.4, 2.2], "good", 2),
    text([6.85, 3.9], "hypotonic", "n", "good", 2),
    frame([8.7, 2.2], 2.2, 2.8, "muted", 2),
    frame([8.7, 2.2], 1.9, 2.5, "good", 2),
    text([8.7, 0.75], "deplasmolysis", "s", "good", 2),
  ],
};

// ---- C03 Osmotic pressure, turgor and DPD ------------------------------------------------------------------

/** Idea slide: the pressures on a plant cell. */
export const cellPressures: Figure = {
  alt: "A plant cell: water is drawn in by the osmotic pressure (O.P.) of the cell sap; turgor pressure (T.P.) presses outward on the wall and wall pressure (W.P.) presses back inward; DPD = O.P. − T.P.",
  axes: "none",
  view: { x: [0, 10], y: [0, 5] },
  elements: [
    frame([5.2, 2.7], 4.4, 3.2),
    box([5.2, 2.7], 4.0, "cell sap", "good", undefined, 2.8),
    text([5.2, 4.35], "cell wall", "n"),
    arrow([0.7, 2.7], [2.9, 2.7], "accent", 1),
    text([1.8, 2.85], "water in", "n", "accent", 1),
    text([1.8, 2.55], "O.P. pulls", "s", "accent", 1),
    arrow([6.4, 3.6], [7.35, 3.6], "good", 2),
    text([7.55, 3.6], "T.P. (out)", "e", "good", 2),
    arrow([7.35, 1.8], [6.4, 1.8], "bad", 2),
    text([7.55, 1.8], "W.P. (in)", "e", "bad", 2),
    box([5.2, 0.5], 4.2, "DPD = O.P. − T.P.", "accent", 3),
  ],
};

const tp = (x: number): Pt => [x, r2(0.8 + 0.5 * (x - 1.2))];
const dpd = (x: number): Pt => [x, r2(4.2 - 0.5 * (x - 1.2))];

/** Formal "DPD": as a flaccid cell fills, T.P. rises from 0 to O.P. and DPD falls from O.P. to 0. */
export const dpdTurgor: Figure = {
  alt: "A diagram from a flaccid cell to a fully turgid cell: O.P. stays level, T.P. rises from 0 to equal O.P., and DPD falls from equal to O.P. in the flaccid cell to 0 in the fully turgid cell",
  axes: "none",
  view: { x: [0, 10], y: [0, 5] },
  elements: [
    line([1.2, 0.8], [8.0, 0.8]),
    line([1.2, 0.8], [1.2, 4.2]),
    text([1.2, 0.8], "flaccid", "s"),
    text([8.0, 0.8], "fully turgid", "s"),
    line([1.2, 4.2], [8.0, 4.2], "accent"),
    text([4.6, 4.2], "O.P.", "n", "accent"),
    line(tp(1.2), tp(8.0), "good"),
    text(tp(3.2), "T.P.", "nw", "good"),
    line(dpd(1.2), dpd(8.0), "bad"),
    text(dpd(6.2), "DPD", "ne", "bad"),
    dot([8.0, 0.8], "DPD = 0", "ne", "bad", 2),
    { kind: "point", at: [1.2, 4.2], tone: "bad", step: 3 },
    text([1.2, 4.35], "DPD = O.P.", "n", "bad", 3),
  ],
};

/** Formal "Water potential": a scale of ψw with pure water at 0; water moves down the scale. */
export const waterPotential: Figure = {
  alt: "A vertical scale of water potential: pure water at 0, a dilute solution below 0, cell sap lower still; an arrow shows water moving from higher to lower water potential; pure water under pressure sits above 0",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.2] },
  elements: [
    line([3.0, 0.5], [3.0, 5.6]),
    text([3.0, 5.6], "ψw", "n", "accent"),
    dot([3.0, 4.2], "pure water: ψw = 0", "e", "accent", 1),
    dot([3.0, 2.6], "dilute solution: ψw < 0", "e", "muted", 1),
    dot([3.0, 1.0], "cell sap: ψw lower still", "e", "muted", 1),
    arrow([2.2, 4.0], [2.2, 1.2], "good", 2),
    text([2.0, 2.85], "water", "w", "good", 2),
    text([2.0, 2.35], "moves", "w", "good", 2),
    arrow([2.7, 4.35], [2.7, 4.95], "bad", 3),
    dot([3.0, 5.1], "pressurised: ψw > 0", "e", "bad", 3),
  ],
};

/** Worked example: cells A and B with their DPD; water moves from B to A. */
export const dpdCells: Figure = {
  alt: "Cell A with O.P. 10 and T.P. 4 has DPD 6 atm; cell B with O.P. 8 and T.P. 5 has DPD 3 atm; an arrow shows water moving from B to A",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    box([2.2, 2.6], 3.6, "Cell A", "accent", undefined, 2.0),
    text([2.2, 3.75], "O.P. 10, T.P. 4", "n"),
    text([2.2, 1.45], "DPD = 6 atm", "s", "bad", 1),
    box([7.8, 2.6], 3.6, "Cell B", "accent", undefined, 2.0),
    text([7.8, 3.75], "O.P. 8, T.P. 5", "n"),
    text([7.8, 1.45], "DPD = 3 atm", "s", "bad", 1),
    arrow([5.85, 2.6], [4.15, 2.6], "good", 2),
    text([5.0, 2.75], "water", "n", "good", 2),
  ],
};

// ---- C04 Absorption of water by roots ----------------------------------------------------------------------

/** Formal "Mechanism": passive and active absorption side by side. */
export const absorptionModes: Figure = {
  alt: "Passive absorption: driven by transpiration pull, about 98% of uptake, by day with no ATP. Active absorption: the root's own work, at night using ATP, builds root pressure",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.4] },
  elements: [
    box([2.5, 2.9], 4.6, "Passive absorption", "accent", 1),
    box([2.5, 2.1], 4.6, "transpiration pull", "muted", 1),
    box([2.5, 1.3], 4.6, "about 98% of uptake", "good", 1),
    box([2.5, 0.5], 4.6, "by day, no ATP", "muted", 1),
    box([7.5, 2.9], 4.6, "Active absorption", "accent", 2),
    box([7.5, 2.1], 4.6, "root's own work", "muted", 2),
    box([7.5, 1.3], 4.6, "builds root pressure", "good", 3),
    box([7.5, 0.5], 4.6, "at night, uses ATP", "muted", 2),
  ],
};

// ---- C05 Transpiration -------------------------------------------------------------------------------------

/** Formal "Why necessary": what transpiration does for the plant. */
export const transpirationUses: Figure = {
  alt: "Transpiration leads to three boxes: the open stoma allows gas exchange; the pull lifts water and minerals; evaporation cools the leaf",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    box([1.9, 2.2], 3.2, "Transpiration", "accent"),
    arrow([3.5, 2.4], [4.15, 3.5], "muted", 1),
    box([7.0, 3.7], 5.6, "open stoma: gas exchange", "good", 1),
    arrow([3.5, 2.2], [4.15, 2.2], "muted", 2),
    box([7.0, 2.2], 5.6, "pull: water + minerals up", "good", 2),
    arrow([3.5, 2.0], [4.15, 0.9], "muted", 3),
    box([7.0, 0.7], 5.6, "evaporation cools leaf", "good", 3),
  ],
};

/** Formal "Factors": each factor and which way it moves the rate of transpiration. */
export const transpirationFactors: Figure = {
  alt: "A table: low atmospheric pressure, rate rises; high humidity, rate falls; light, temperature and wind, rate rises",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.2] },
  elements: [
    box([3.0, 2.6], 5.6, "Low atmospheric pressure", "muted", 1),
    box([7.9, 2.6], 3.0, "rate rises", "good", 1),
    box([3.0, 1.6], 5.6, "High humidity", "muted", 2),
    box([7.9, 1.6], 3.0, "rate falls", "bad", 2),
    box([3.0, 0.6], 5.6, "Light, temperature, wind", "muted", 3),
    box([7.9, 0.6], 3.0, "rate rises", "good", 3),
  ],
};

/** Worked example: the vapour gap from leaf to air, large on a dry day, small on a humid day. */
export const humidityGradient: Figure = {
  alt: "Bars of water vapour: on a dry day the leaf's air spaces hold far more vapour than the air, a large gap; on a humid day the air holds nearly as much as the leaf, a small gap",
  axes: "none",
  view: { x: [0, 10], y: [0, 5] },
  elements: [
    line([0.4, 0.6], [9.6, 0.6]),
    text([2.3, 4.4], "dry day", "n", "accent"),
    rect(0.8, 0.6, 2.0, 4.0, "accent"),
    text([1.4, 0.6], "leaf", "s"),
    rect(2.6, 0.6, 3.8, 1.6, "muted"),
    text([3.2, 0.6], "air", "s"),
    line([2.0, 4.0], [4.3, 4.0], "muted", undefined, true),
    text([7.0, 4.4], "humid day", "n", "accent"),
    rect(5.4, 0.6, 6.6, 4.0, "accent"),
    text([6.0, 0.6], "leaf", "s"),
    rect(7.2, 0.6, 8.4, 3.3, "muted", 1),
    text([7.8, 0.6], "air", "s"),
    line([6.6, 4.0], [8.7, 4.0], "muted", undefined, true),
    arrow([4.3, 4.0], [4.3, 1.6], "good", 2),
    text([4.5, 2.8], "large", "e", "good", 2),
    arrow([8.7, 4.0], [8.7, 3.3], "bad", 2),
    text([8.85, 3.65], "small", "e", "bad", 2),
  ],
};

// ---- C06 Stomata -------------------------------------------------------------------------------------------

/** Formal "Starch–sugar theory": the book's scheme, starch to sugar by day, back at night. */
export const starchSugar: Figure = {
  alt: "Starch turns to sugar by day through phosphorylase: the guard cells' O.P. rises, water enters and the stoma opens. At night sugar turns back to starch: O.P. falls, water leaves and the stoma closes",
  axes: "none",
  view: { x: [0, 10], y: [1.8, 4.4] },
  elements: [
    box([2.3, 3.4], 2.4, "Starch", "accent"),
    box([7.7, 3.4], 2.4, "Sugar", "good", 1),
    arrow([3.6, 3.65], [6.4, 3.65], "good", 1),
    text([5.0, 3.85], "phosphorylase (day)", "n", "good", 1),
    text([7.7, 2.95], "O.P. up, water in", "s", "good", 2),
    text([7.7, 2.4], "stoma opens", "s", "good", 2),
    arrow([6.4, 3.15], [3.6, 3.15], "bad", 3),
    text([5.0, 3.0], "night", "s", "bad", 3),
    text([2.3, 2.95], "O.P. down, water out", "s", "bad", 3),
    text([2.3, 2.4], "stoma closes", "s", "bad", 3),
  ],
};

/** Formal "Proton transport theory": ions between a subsidiary cell and a guard cell. */
export const protonTransport: Figure = {
  alt: "A subsidiary cell beside a guard cell: in light H⁺ ions move out of the guard cell into the subsidiary cell, K⁺ and Cl⁻ ions move in, water follows and the guard cell becomes turgid, opening the stoma; in the dark K⁺ moves back out into the subsidiary cell and the stoma closes",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    box([2.0, 2.6], 3.5, "Subsidiary cell", "muted", undefined, 3.4),
    box([7.8, 2.6], 3.5, "Guard cell", "accent", undefined, 3.4),
    arrow([5.95, 3.95], [3.85, 3.95], "accent", 1),
    text([4.9, 4.0], "H⁺", "n", "accent", 1),
    arrow([3.85, 3.2], [5.95, 3.2], "good", 2),
    text([4.9, 3.25], "K⁺", "n", "good", 2),
    arrow([3.85, 2.45], [5.95, 2.45], "good", 2),
    text([4.9, 2.5], "Cl⁻", "n", "good", 2),
    arrow([3.85, 1.7], [5.95, 1.7], "good", 2),
    text([4.9, 1.75], "water", "n", "good", 2),
    text([7.8, 0.8], "turgid: stoma opens", "s", "good", 2),
    arrow([5.95, 0.95], [3.85, 0.95], "bad", 3),
    text([4.9, 1.0], "K⁺ (dark)", "n", "bad", 3),
    text([2.0, 0.8], "dark: stoma closes", "s", "bad", 3),
  ],
};

// ---- C07 Ascent of sap -------------------------------------------------------------------------------------

/** Formal "Cohesion–tension theory": transpiration at the top pulls an unbroken column up the xylem. */
export const cohesionTension: Figure = {
  alt: "A xylem column from root to leaf: water vapour is lost from the leaf by transpiration, creating tension that pulls the water column up; cohesion between water molecules and adhesion to the xylem wall keep it unbroken; water enters from the soil at the root",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.4] },
  elements: [
    rect(2.2, 0.9, 3.0, 4.95, "accent"),
    line([2.2, 0.9], [2.2, 4.95]),
    line([3.0, 0.9], [3.0, 4.95]),
    text([2.1, 2.9], "xylem", "w"),
    box([2.6, 5.25], 1.6, "leaf", "good"),
    arrow([2.6, 5.55], [2.6, 6.2], "muted", 2),
    text([3.5, 5.25], "transpiration: vapour lost", "e", "muted", 2),
    box([2.6, 0.55], 1.6, "root", "muted"),
    text([3.5, 0.55], "water in from soil", "e"),
    arrow([2.6, 1.2], [2.6, 2.6], "good", 2),
    arrow([2.6, 3.0], [2.6, 4.6], "good", 2),
    text([3.2, 4.1], "tension pulls water up", "e", "good", 2),
    text([3.2, 2.9], "cohesion: water–water", "e", "accent", 3),
    text([3.2, 2.3], "adhesion: water–xylem wall", "e", "accent", 3),
  ],
};

/** Formal "Limits": an unbroken column is pulled up; a gas bubble breaks the column and the pull stops. */
export const brokenColumn: Figure = {
  alt: "Two xylem tubes: one with an unbroken water column and an upward arrow, where the pull works; one whose column is broken by a gas bubble, where the pull stops",
  axes: "none",
  view: { x: [0, 10], y: [0, 6] },
  elements: [
    rect(2.1, 1.0, 2.9, 5.2, "accent"),
    line([2.1, 1.0], [2.1, 5.4]),
    line([2.9, 1.0], [2.9, 5.4]),
    arrow([2.5, 1.5], [2.5, 4.8], "good"),
    text([2.5, 0.85], "unbroken: pull works", "s", "good"),
    rect(6.6, 1.0, 7.4, 2.5, "accent", 1),
    rect(6.6, 3.3, 7.4, 5.2, "accent", 1),
    line([6.6, 1.0], [6.6, 5.4], "muted", 1),
    line([7.4, 1.0], [7.4, 5.4], "muted", 1),
    { kind: "circle", centre: [7.0, 2.9], r: 0.38, tone: "bad", step: 1 },
    text([7.55, 2.9], "gas bubble", "e", "bad", 1),
    text([7.0, 0.85], "broken: pull stops", "s", "bad", 1),
  ],
};

const M = (m: number) => r2(0.8 + 0.048 * m);

/** Worked example: how high each force can lift water, against a 100 m tree. */
export const liftHeights: Figure = {
  alt: "Bars to scale: capillarity lifts water a few centimetres, root pressure 10 to 20 metres, against a tree 100 metres tall; a dashed line shows root pressure reaches only the bottom fifth of the tree",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.2] },
  elements: [
    line([0.4, 0.8], [9.6, 0.8]),
    rect(1.3, 0.8, 2.5, 0.86, "muted"),
    text([1.9, 0.9], "few cm", "n"),
    text([1.9, 0.8], "capillarity", "s"),
    rect(4.4, 0.8, 5.6, M(20), "accent", 1),
    text([5.0, M(20)], "10–20 m", "n", "accent", 1),
    text([5.0, 0.8], "root pressure", "s"),
    line([5.6, M(20)], [9.4, M(20)], "accent", 1, true),
    rect(7.5, 0.8, 8.7, M(100), "good", 2),
    text([8.1, M(100)], "100 m", "n", "good", 2),
    text([8.1, 0.8], "tall tree", "s"),
  ],
};

// ---- C08 Transport of minerals and food --------------------------------------------------------------------

/** Idea slide: ions rise with water in xylem; sucrose travels in phloem. */
export const xylemPhloem: Figure = {
  alt: "Mineral ions in soil water enter the roots and rise with water in the xylem to the leaves; food made in the leaves moves through the phloem as sucrose",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.6] },
  elements: [
    box([5.0, 5.0], 7.6, "Leaves", "good"),
    box([5.0, 1.2], 7.6, "Roots", "muted"),
    text([5.0, 0.85], "soil water with mineral ions", "s", "accent", 1),
    arrow([3.0, 1.6], [3.0, 4.6], "accent", 1),
    text([2.8, 3.4], "xylem", "w", "accent", 1),
    text([2.8, 2.9], "water + ions", "w", "accent", 1),
    arrow([7.0, 4.6], [7.0, 1.6], "good", 3),
    text([7.2, 3.4], "phloem", "e", "good", 3),
    text([7.2, 2.9], "sucrose", "e", "good", 3),
  ],
};

/** Formal "Minerals": the path of an ion from the soil to young leaves. */
export const mineralPath: Figure = {
  alt: "A flow upward: soil water with ions, taken into root cells actively using ATP, then into the xylem, rising with the water to young leaves; uptake is not tied to water uptake",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.4] },
  elements: [
    box([2.4, 0.6], 3.8, "soil water: ions", "muted"),
    arrow([2.4, 0.95], [2.4, 1.65], "accent", 1),
    text([4.5, 1.3], "taken in actively (ATP)", "e", "accent", 1),
    box([2.4, 2.0], 3.6, "root cells", "accent", 1),
    arrow([2.4, 2.35], [2.4, 3.05], "good", 2),
    box([2.4, 3.4], 3.6, "xylem", "good", 2),
    arrow([2.4, 3.75], [2.4, 4.45], "good", 2),
    text([4.5, 4.1], "rise with the water", "e", "good", 2),
    box([2.4, 4.8], 3.6, "young leaves", "muted", 2),
    text([4.5, 2.0], "not tied to water uptake", "e", "bad", 3),
  ],
};

const SC: Pt = [2.9, 3.0];

/** Formal "Food": a stem cross-section with radial (to pith) and tangential (to cortex) translocation. */
export const lateralTranslocation: Figure = {
  alt: "A stem cross-section: cortex outside, a ring of phloem, a ring of xylem, and pith in the centre; one arrow runs from the phloem inward to the pith (radial translocation) and one from the phloem outward to the cortex (tangential translocation)",
  axes: "none",
  view: { x: [0, 10], y: [0, 6] },
  elements: [
    { kind: "circle", centre: SC, r: 2.8, tone: "muted" },
    { kind: "circle", centre: SC, r: 2.0, tone: "good" },
    { kind: "circle", centre: SC, r: 1.75, tone: "good" },
    { kind: "circle", centre: SC, r: 1.3, tone: "accent" },
    text(SC, "pith", "n", "muted"),
    line([4.23, 5.0], [5.9, 5.0]),
    text([6.0, 5.0], "cortex", "e"),
    line([4.41, 4.1], [5.9, 4.1], "good"),
    text([6.0, 4.1], "phloem", "e", "good"),
    line([4.41, 3.2], [5.9, 3.2], "accent"),
    text([6.0, 3.2], "xylem", "e", "accent"),
    arrow([1.05, 3.0], [2.3, 3.0], "good", 2),
    text([6.0, 2.0], "radial: to pith", "e", "good", 2),
    arrow([2.9, 1.1], [2.9, 0.35], "bad", 3),
    text([6.0, 1.3], "tangential:", "e", "bad", 3),
    text([6.0, 0.8], "to cortex", "e", "bad", 3),
  ],
};
