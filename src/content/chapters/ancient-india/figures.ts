import { geo, indiaFigure, river } from "../../../figures/maps/india.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Ancient India: maps with every place at its real longitude and latitude (geo), flowcharts, tables
 * and simple schematics, all drawn from the lesson's own text. Steps match the points of the slide each figure
 * sits on (idea slide: intuition points; worked example: its steps).
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const opt = (step?: number, tone?: Tone) => ({ ...(step && { step }), ...(tone && { tone }) });

// ---- Map helpers -------------------------------------------------------------------------------------------

const place = (lon: number, lat: number, label: string, labelAt: At = "ne", step?: number, tone?: Tone): FigureElement => ({
  kind: "point",
  at: geo(lon, lat),
  label,
  labelAt,
  ...opt(step, tone),
});
/** A name for a land, written just above the point given (inside the land it names). */
const region = (lon: number, lat: number, label: string, step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label",
  at: geo(lon, lat),
  label,
  labelAt: "n",
  ...opt(step, tone),
});
const move = (from: [number, number], to: [number, number], step?: number, tone: Tone = "bad"): FigureElement => ({
  kind: "vector",
  from: geo(...from),
  to: geo(...to),
  ...opt(step, tone),
});
type Box = { lon: [number, number]; lat: [number, number] };

// ---- Diagram helpers ---------------------------------------------------------------------------------------

const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.75): FigureElement => ({ kind: "box", at, w, h, label, ...opt(step, tone) });
const frame = (at: Pt, w: number, h: number, step?: number, tone?: Tone): FigureElement => ({ kind: "box", at, w, h, ...opt(step, tone) });
const text = (at: Pt, label: string, labelAt: At = "s", step?: number, tone?: Tone): FigureElement => ({ kind: "label", at, label, labelAt, ...opt(step, tone) });
const note = (at: Pt, label: string, step?: number, labelAt: At = "s"): FigureElement => text(at, label, labelAt, step, "muted");
const arrow = (from: Pt, to: Pt, step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "vector", from, to, ...opt(step, tone) });
const line = (from: Pt, to: Pt, step?: number, tone: Tone = "muted", dashed?: boolean): FigureElement => ({
  kind: "segment",
  from,
  to,
  ...(dashed && { dashed }),
  ...opt(step, tone),
});
const area = (points: Pt[], step?: number, tone?: Tone, label?: string): FigureElement => ({ kind: "area", points, ...(label && { label }), ...opt(step, tone) });
const circle = (centre: Pt, r: number, step?: number, tone?: Tone, dashed?: boolean): FigureElement => ({ kind: "circle", centre, r, ...(dashed && { dashed }), ...opt(step, tone) });
const diagram = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });
const r2 = (v: number) => Math.round(v * 1000) / 1000;
/** Points on a circular arc, angles in degrees anticlockwise. */
const arcPts = (cx: number, cy: number, r: number, from: number, to: number, n = 18): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return [r2(cx + r * Math.cos(a)), r2(cy + r * Math.sin(a))] as Pt;
  });
/** Boxes joined top to bottom by arrows: one per row, all `w` wide, centred at x = 5. */
const chain = (rows: { label: string; step?: number; tone?: Tone }[], w: number, top: number, gap = 1.1): FigureElement[] => {
  const els: FigureElement[] = [];
  rows.forEach((row, i) => {
    const y = r2(top - i * gap);
    els.push(box([5, y], w, row.label, row.step, row.tone));
    if (i > 0) els.push(arrow([5, r2(y + gap - 0.4)], [5, r2(y + 0.4)], row.step));
  });
  return els;
};

// =====================================================================================================
// C01 The Harappan civilisation
// =====================================================================================================

const HARAPPAN: Box = { lon: [63.5, 80.5], lat: [20.5, 38.2] };

/** Idea slide: Harappa and Mohenjodaro from the start; sites far beyond the Indus with point 5. */
export const harappanSites: Figure = indiaFigure(
  "A map of the north-west of the subcontinent with the Indus and the Ravi: Harappa by the Ravi and Mohenjodaro by the Indus; then Kalibangan in Rajasthan, Rakhigarhi in Haryana, Lothal and Dholavira in Gujarat, and Shortughai in Afghanistan",
  [
    ...river("Indus"),
    ...river("Ravi"),
    place(72.86, 30.63, "Harappa", "s"),
    place(68.14, 27.33, "Mohenjodaro", "w"),
    place(74.13, 29.47, "Kalibangan", "s", 5),
    place(76.12, 29.29, "Rakhigarhi", "se", 5),
    place(72.25, 22.52, "Lothal", "e", 5),
    place(70.21, 23.89, "Dholavira", "ne", 5),
    place(69.5, 37.33, "Shortughai", "e", 5),
  ],
  HARAPPAN,
);

/** "Where and when": the sites of point 3, then Shortughai (point 4). */
export const harappanWhereWhen: Figure = indiaFigure(
  "A map with Harappa by the Ravi and Mohenjodaro by the Indus; then Kalibangan in Rajasthan, Lothal and Dholavira in Gujarat, Rakhigarhi and Banawali in Haryana; then Shortughai in Afghanistan",
  [
    ...river("Indus"),
    ...river("Ravi"),
    place(72.86, 30.63, "Harappa", "s"),
    place(68.14, 27.33, "Mohenjodaro", "w"),
    place(74.13, 29.47, "Kalibangan", "s", 3),
    place(75.39, 29.6, "Banawali", "ne", 3),
    place(76.12, 29.29, "Rakhigarhi", "se", 3),
    place(72.25, 22.52, "Lothal", "e", 3),
    place(70.21, 23.89, "Dholavira", "ne", 3),
    place(69.5, 37.33, "Shortughai", "e", 4),
  ],
  HARAPPAN,
);

/** Worked example: one site per step. */
export const harappanWorked: Figure = indiaFigure(
  "A map with the Indus: Mohenjodaro in Sindh, Kalibangan in Rajasthan, Lothal in Gujarat and Shortughai in Afghanistan, one per step",
  [
    ...river("Indus"),
    place(68.14, 27.33, "Mohenjodaro", "w", 1),
    place(74.13, 29.47, "Kalibangan", "e", 2),
    place(72.25, 22.52, "Lothal", "e", 3),
    place(69.5, 37.33, "Shortughai", "e", 4),
  ],
  HARAPPAN,
);

/** "How it was discovered": the finds in order. */
export const harappanDiscovery: Figure = diagram(
  "A flowchart: 1875, Cunningham reports a Harappan seal; 1920s, Sahni finds old seals at Harappa; 1920s, Banerji finds them at Mohenjodaro; 1924, Marshall announces a civilisation",
  [0.1, 5.1],
  chain(
    [
      { label: "1875: Cunningham reports a seal", step: 1 },
      { label: "1920s: Sahni finds old seals at Harappa", step: 3 },
      { label: "1920s: Banerji finds them at Mohenjodaro", step: 4 },
      { label: "1924: Marshall announces a civilisation", step: 5, tone: "good" },
    ],
    9.4,
    4.6,
    1.3,
  ),
);

/** "Town planning": Mohenjodaro's two parts, its street grid, and the brick ratio. */
export const mohenjodaroPlan: Figure = diagram(
  "A plan of Mohenjodaro: a smaller Citadel, walled and on platforms, beside a much larger walled Lower Town whose streets cross at right angles; below, a brick whose length is four times and breadth twice its height",
  [0, 7.1],
  [
    box([1.8, 5.2], 2.6, "Citadel", 1, undefined, 2.2),
    note([1.8, 4.1], "walled, on", 2),
    note([1.8, 3.55], "platforms", 2),
    frame([6.6, 4.5], 6, 3.6, 1),
    text([6.6, 6.3], "Lower Town (larger)", "n", 1),
    ...[5.1, 6.6, 8.1].map((x) => line([x, 2.7], [x, 6.3], 3, "accent")),
    ...[3.9, 5.1].map((y) => line([3.6, y], [9.6, y], 3, "accent")),
    note([6.6, 2.7], "streets in a grid", 3),
    // A brick drawn in oblique view: length 4, breadth 2, height 1.
    area([[2.4, 0.5], [4.8, 0.5], [4.8, 1.1], [2.4, 1.1]], 5, "good"),
    area([[2.4, 1.1], [4.8, 1.1], [5.22, 1.52], [2.82, 1.52]], 5, "good"),
    area([[4.8, 0.5], [5.22, 0.92], [5.22, 1.52], [4.8, 1.1]], 5, "good"),
    note([3.6, 0.5], "length 4", 5),
    note([2.4, 0.8], "height 1", 5, "w"),
    note([5.22, 1.25], "breadth 2", 5, "e"),
    text([5.4, 0.55], "brick ratio 4 : 2 : 1", "e", 5),
  ],
);

/** "Special structures": a plan of the Great Bath. */
export const greatBath: Figure = diagram(
  "A plan of the Great Bath: a rectangular tank with a corridor on all four sides; steps lead down into it at each end; rooms stand on three sides, one of them with a large well",
  [1.3, 6.0],
  [
    frame([5, 3.2], 5.4, 3.4, 1, "muted"),
    box([5, 3.2], 3.4, "tank", 1, undefined, 1.6),
    text([5, 4.2], "corridor", "n", 1, "muted"),
    ...[3.55, 3.8, 4.05, 5.95, 6.2, 6.45].map((x) => line([x, 2.4], [x, 4.0], 2, "accent")),
    note([3.8, 2.2], "steps", 2),
    ...[3.1, 5.0, 6.9].map((x) => frame([x, 5.45], 1.6, 0.7, 3, "good")),
    ...[4.3, 3.2, 2.1].map((y) => frame([1.6, y], 1.0, 1.0, 3, "good")),
    frame([8.4, 4.3], 1.0, 1.0, 3, "good"),
    frame([8.4, 2.6], 1.0, 2.0, 3, "good"),
    circle([8.4, 2.6], 0.3, 3, "good"),
    note([8.4, 2.25], "well", 3),
    text([2.2, 5.45], "rooms", "w", 3, "good"),
  ],
);

/** "Farming and food": the Early Harappan field at Kalibangan. */
export const kalibanganField: Figure = diagram(
  "A square field at Kalibangan from Early Harappan levels with two sets of furrows: one set running one way, closely spaced, and a second set at right angles to it",
  [-0.3, 5.4],
  [
    area([[2.8, 1.0], [7.2, 1.0], [7.2, 4.8], [2.8, 4.8]], undefined, "muted"),
    ...[1.4, 1.8, 2.2, 2.6, 3.0, 3.4, 3.8, 4.2].map((y) => line([2.8, y], [7.2, y], undefined, "accent")),
    ...[3.6, 4.6, 5.6, 6.6].map((x) => line([x, 1.0], [x, 4.8], undefined, "good")),
    text([5, 4.8], "Early Harappan field, Kalibangan", "n"),
    text([7.25, 4.2], "one set", "e"),
    text([5, 1.0], "second set, at right angles", "s", undefined, "good"),
  ],
);

const weightSides = [0.7, 0.88, 1.11, 1.4, 1.76];
const weightX = weightSides.map((s, i) => r2(0.375 + weightSides.slice(0, i).reduce((a, b) => a + b + 0.85, 0) + s / 2));

/** "Crafts, seals and weights": cubic weights that double. */
export const harappanWeights: Figure = diagram(
  "Five cube weights of chert, unmarked, growing from left to right: 1, 2, 4, 8 and 16, each double the last; larger weights went up in tens",
  [0.4, 3.8],
  [
    ...weightSides.map((s, i) => box([weightX[i], r2(1.2 + s / 2)], s, String(2 ** i), undefined, "accent", s)),
    ...weightX.slice(1).map((x, i) => text([r2((x - weightSides[i + 1] / 2 + weightX[i] + weightSides[i] / 2) / 2), 1.45], "×2", "n", undefined, "muted")),
    text([5, 3.1], "cubes of chert, no markings", "n"),
    note([5, 1.2], "smaller ones double; larger go up in tens"),
  ],
);

/** "Trade": names in Mesopotamian texts, and where copper came from. */
export const harappanTrade: Figure = diagram(
  "A table of regions named in Mesopotamian texts: Dilmun, probably Bahrain; Magan, perhaps Oman; Meluhha, possibly the Harappan region. Below: copper came from Khetri in Rajasthan and probably Oman",
  [0, 4.1],
  [
    box([2.0, 3.6], 3.8, "Name in texts", undefined, "muted"),
    box([7.0, 3.6], 5.8, "Perhaps today's", undefined, "muted"),
    box([2.0, 2.8], 3.8, "Dilmun", 2),
    box([7.0, 2.8], 5.8, "Bahrain (probably)", 2),
    box([2.0, 2.0], 3.8, "Magan", 3),
    box([7.0, 2.0], 5.8, "Oman (perhaps)", 3),
    box([2.0, 1.2], 3.8, "Meluhha", 3, "good"),
    box([7.0, 1.2], 5.8, "Harappan region (possibly)", 3, "good"),
    note([5, 0.75], "copper: Khetri (Rajasthan), probably Oman", 1),
  ],
);

/** "The script": wide spacing on the right, cramped signs on the left. */
export const harappanScript: Figure = diagram(
  "A seal with a line of signs: widely spaced on the right, cramped on the left, and an arrow from right to left: the script was written right to left",
  [0, 3.9],
  [
    area([[0.8, 1.4], [9.2, 1.4], [9.2, 3.2], [0.8, 3.2]], undefined, "muted"),
    ...[8.4, 7.3, 6.2, 5.2, 4.6, 4.0, 3.4, 2.8, 2.2, 1.6].map((x) => frame([x, 2.3], 0.42, 0.8, undefined, "accent")),
    text([7.3, 3.2], "wide spacing", "n"),
    text([3.4, 3.2], "cramped", "n"),
    arrow([8.6, 0.9], [1.4, 0.9], undefined, "accent"),
    text([5, 0.9], "written right to left", "s"),
  ],
);

/** "The decline": suggested causes, none of which explains everything. */
export const harappanDecline: Figure = diagram(
  "By c. 1800 BCE most Mature Harappan sites were abandoned; suggested causes: climate change, deforestation, floods, rivers shifting or drying up, and overused land; each fits some sites, none explains all",
  [1.2, 5.6],
  [
    box([5, 5.1], 9.4, "c. 1800 BCE: most Mature sites abandoned", 1, "bad"),
    note([5, 4.05], "suggested causes", 4, "n"),
    box([1.9, 3.6], 3.4, "climate change", 4),
    box([5.4, 3.6], 3.2, "deforestation", 4),
    box([8.5, 3.6], 1.9, "floods", 4),
    box([2.8, 2.6], 5.0, "rivers shift or dry up", 4),
    box([7.4, 2.6], 3.4, "land overused", 4),
    note([5, 2.0], "each fits some sites; none explains all", 5),
  ],
);

// =====================================================================================================
// C02 The Vedic age
// =====================================================================================================

const VEDIC: Box = { lon: [66, 89], lat: [22, 37] };
const PUNJAB_RIVERS = ["Indus", "Jhelum", "Chenab", "Ravi", "Beas", "Sutlej"] as const;
const vedicRivers = (alt: string, rig: number, later: number): Figure =>
  indiaFigure(
    alt,
    [
      ...PUNJAB_RIVERS.flatMap((name) => river(name, rig)),
      { kind: "label", at: geo(68.86, 27.7), label: "Indus", labelAt: "nw", step: rig, tone: "muted" },
      ...river("Ganga", later),
      ...river("Yamuna", later),
      { kind: "label", at: geo(80.33, 26.45), label: "Ganga", labelAt: "ne", step: later, tone: "muted" },
      { kind: "label", at: geo(77.21, 28.61), label: "Yamuna", labelAt: "w", step: later, tone: "muted" },
    ],
    VEDIC,
  );

/** Idea slide: the Rig Vedic land of the Indus and its tributaries (point 3), then the Ganga valley (point 5). */
export const vedicLands = vedicRivers(
  "A map of north India: first the Indus and its tributaries, the Jhelum, Chenab, Ravi, Beas and Sutlej, the land of the Rig Veda; then the Ganga and the Yamuna, where farming spread in the later Vedic age",
  3,
  5,
);

/** "Rig Vedic people": the Indus and its tributaries; the Ganga, named only rarely. */
export const rigVedicRivers = vedicRivers(
  "A map of north India: the Indus and its tributaries, the Jhelum, Chenab, Ravi, Beas and Sutlej, which the Rig Veda names most; then the Ganga and the Yamuna, named only rarely",
  1,
  2,
);

/** "The later Vedic age": the Ganga-Yamuna doab. */
export const laterVedicDoab: Figure = indiaFigure(
  "A map of the Ganga and the Yamuna, with the doab, the land between the two rivers, marked between them",
  [
    ...river("Ganga"),
    ...river("Yamuna"),
    { kind: "label", at: geo(80.33, 26.45), label: "Ganga", labelAt: "ne", tone: "muted" },
    { kind: "label", at: geo(78.01, 27.18), label: "Yamuna", labelAt: "sw", tone: "muted" },
    { kind: "label", at: geo(79.05, 27.1), label: "doab", labelAt: "n", step: 1 },
  ],
  { lon: [76, 83.5], lat: [24.5, 30.5] },
);

/** "The four Vedas": each Veda and what its Samhita holds. */
export const fourVedas: Figure = diagram(
  "A table of the four Vedas: Rig Veda, hymns (suktas) to the gods; Sama Veda, verses set to melody; Yajur Veda, sacrificial formulae; Atharva Veda, spells and charms. The other three came after the Rig Veda",
  [0.3, 5.6],
  [
    text([5, 4.85], "Core of each Veda: a Samhita (verses)", "n", 1),
    box([1.65, 4.2], 3.0, "Rig Veda", 2, "good"),
    box([6.6, 4.2], 6.4, "hymns (suktas) to the gods", 2),
    box([1.65, 3.3], 3.0, "Sama Veda", 3),
    box([6.6, 3.3], 6.4, "verses set to melody", 3),
    box([1.65, 2.4], 3.0, "Yajur Veda", 4),
    box([6.6, 2.4], 6.4, "sacrificial formulae", 4),
    box([1.65, 1.5], 3.0, "Atharva Veda", 5),
    box([6.6, 1.5], 6.4, "spells and charms", 5),
    note([5, 1.1], "the other three came after the Rig Veda", 6),
  ],
);

/** "Later layers of texts": Samhitas, Brahmanas, Aranyakas, Upanishads. */
export const vedicLayers: Figure = diagram(
  "The layers of Vedic texts in order: the Samhitas; the Brahmanas, prose explaining the rituals; the Aranyakas, forest books; the Upanishads, questions on life and death, holding atman and brahman to be one",
  [0.3, 5.4],
  [
    box([1.8, 4.8], 3.2, "Samhitas", undefined, "muted"),
    box([1.8, 3.6], 3.2, "Brahmanas", 1),
    arrow([1.8, 4.4], [1.8, 4.0], 1),
    note([3.6, 3.6], "prose explaining the rituals", 1, "e"),
    box([1.8, 2.4], 3.2, "Aranyakas", 2),
    arrow([1.8, 3.2], [1.8, 2.8], 2),
    note([3.6, 2.4], "'forest books'", 2, "e"),
    box([1.8, 1.2], 3.2, "Upanishads", 3, "good"),
    arrow([1.8, 2.0], [1.8, 1.6], 3),
    note([3.6, 1.45], "questions on life and death", 3, "e"),
    text([3.6, 0.85], "atman and brahman: one", "e", 4, "good"),
  ],
);

/** "How the Rig Veda survived": composed, memorised, recited, written down late. */
export const rigVedaOral: Figure = diagram(
  "A flowchart: rishis compose hymns in Vedic Sanskrit; priests teach students to memorise every syllable; the hymns are recited and heard, not read; they are written down centuries later",
  [-0.2, 4.5],
  chain(
    [
      { label: "Rishis compose hymns in Vedic Sanskrit", step: 1 },
      { label: "Priests teach students to memorise", step: 3 },
      { label: "Recited and heard, not read", step: 4 },
      { label: "Written down centuries later", step: 4, tone: "good" },
    ],
    8.8,
    4.0,
    1.2,
  ),
);

/** "Gods of the Rig Veda": Agni, Indra and Soma. */
export const rigVedicGods: Figure = diagram(
  "Three important Rig Vedic gods: Agni, god of fire, who carries offerings; Indra, a warrior god praised in the most hymns; Soma, a plant and its drink. People prayed for cattle, horses and children",
  [0.2, 4.4],
  [
    text([5, 3.65], "Three important gods", "n", 1),
    box([1.7, 3.0], 2.8, "Agni", 2),
    note([1.7, 2.62], "god of fire", 2),
    note([1.7, 2.07], "carries offerings", 2),
    box([5.0, 3.0], 2.8, "Indra", 3),
    note([5.0, 2.62], "warrior god", 3),
    note([5.0, 2.07], "the most hymns", 3),
    box([8.3, 3.0], 2.8, "Soma", 4),
    note([8.3, 2.62], "a plant", 4),
    note([8.3, 2.07], "and its drink", 4),
    text([5, 1.1], "prayers: cattle, horses, children", "s", 5),
  ],
);

/** "Varnas and ashramas": the Purusha Sukta's four varnas and the work priests laid down. */
export const purushaSukta: Figure = diagram(
  "The Purusha Sukta's four varnas from top to bottom: brahmana from the mouth, to study, teach and sacrifice; kshatriya from the arms, to fight and protect; vaishya from the thighs, to farm, herd cattle and trade; shudra from the feet, to serve the other three. Later, varna was fixed by birth",
  [1.2, 7.0],
  [
    text([5, 6.25], "Purusha Sukta (Rig Veda, Book X)", "n", 1),
    box([2.1, 5.6], 3.8, "brahmana: mouth", 2),
    box([2.1, 4.6], 3.8, "kshatriya: arms", 2),
    box([2.1, 3.6], 3.8, "vaishya: thighs", 2),
    box([2.1, 2.6], 3.8, "shudra: feet", 2),
    note([4.2, 5.6], "study, teach, sacrifice", 3, "e"),
    note([4.2, 4.6], "fight and protect", 3, "e"),
    note([4.2, 3.6], "farm, herd cattle, trade", 4, "e"),
    note([4.2, 2.6], "serve the other three", 4, "e"),
    text([5, 2.05], "later: varna fixed by birth", "s", 5, "bad"),
  ],
);

/** "Other sources of the age": where megaliths are found. */
export const megalithsMap: Figure = indiaFigure(
  "A map of India with the regions where megaliths are found: the Deccan, the south, the north-east and Kashmir",
  [region(74.8, 33.9, "Kashmir", undefined, "accent"), region(76.5, 17.6, "Deccan", undefined, "accent"), region(78.2, 10.6, "south", undefined, "accent"), region(93.2, 25.85, "north-east", undefined, "accent")],
);

// =====================================================================================================
// C03 Mahajanapadas and Magadha
// =====================================================================================================

const JANAPADA: Box = { lon: [69, 89], lat: [21, 36] };
const janapadaMap = (alt: string, list: number, magadha: number, anga?: number): Figure =>
  indiaFigure(
    alt,
    [
      region(72.2, 33.6, "Gandhara", list),
      region(76.3, 29.4, "Kuru", list),
      region(79.0, 27.2, "Panchala", list),
      region(82.0, 26.2, "Kosala", list),
      region(85.3, 25.7, "Vajji", list),
      region(75.8, 23.0, "Avanti", list),
      region(84.3, 24.5, "Magadha", magadha, "accent"),
      ...(anga ? [region(87.0, 24.6, "Anga", anga)] : []),
    ],
    JANAPADA,
  );

/** Idea slide: mahajanapadas often listed (point 3), then Magadha (point 6). */
export const janapadasIdea = janapadaMap(
  "A map of north India with mahajanapadas the texts often name: Gandhara in the north-west, Kuru, Panchala, Kosala, Vajji and Avanti; then Magadha, in present-day Bihar",
  3,
  6,
);

/** "Sixteen mahajanapadas": the ones that appear often (point 4), Anga in the east (point 5). */
export const janapadasList = janapadaMap(
  "A map of north India with the mahajanapadas that appear often in the lists: Gandhara, Kuru, Panchala, Kosala, Vajji, Magadha and Avanti around Ujjain; then Anga, in the east",
  4,
  4,
  5,
);

/** "Some capitals to know": one capital per point. */
export const janapadaCapitals: Figure = indiaFigure(
  "A map of north India with six capitals, one per point: Rajagriha, Shravasti, Kaushambi, Ujjayini, Taxila and Vaishali",
  [
    place(85.42, 25.03, "Rajagriha", "s", 1, "bad"),
    place(82.05, 27.52, "Shravasti", "w", 2),
    place(81.39, 25.34, "Kaushambi", "s", 3),
    place(75.78, 23.18, "Ujjayini", "e", 4),
    place(72.83, 33.75, "Taxila", "e", 5),
    place(85.13, 25.99, "Vaishali", "e", 6),
  ],
  { lon: [70, 89], lat: [21, 35] },
);

/** "A turning point": what changed around the sixth century BCE. */
export const turningPoint: Figure = diagram(
  "The sixth century BCE as a turning point, with four changes around it: early states, towns on routes of communication, iron ploughshares that gave more crops, and punch-marked coins",
  [-0.2, 4.8],
  [
    box([5, 2.6], 4.2, "c. 6th century BCE", 1, "accent"),
    box([2.0, 4.2], 3.4, "early states", 2),
    box([8.0, 4.2], 3.6, "towns on routes", 5),
    box([2.1, 1.0], 4.0, "iron ploughshares", 2),
    note([2.1, 0.62], "more crops", 3),
    box([7.8, 1.0], 4.2, "punch-marked coins", 4),
    arrow([3.6, 2.98], [2.6, 3.8], 2),
    arrow([6.4, 2.98], [7.4, 3.8], 5),
    arrow([3.6, 2.22], [2.6, 1.4], 2),
    arrow([6.4, 2.22], [7.4, 1.4], 4),
  ],
);

/** "Kingdoms and ganas": the two forms of rule side by side. */
export const kingdomGana: Figure = diagram(
  "Two columns: a kingdom, ruled by one raja; a gana or sangha, ruled by many rajas, even thousands, who met in assemblies and decided by discussion; women, dasas and kammakaras were kept out; the Vajji, with the Lichchhavis, was a gana",
  [1.4, 4.9],
  [
    box([2.5, 4.4], 4.4, "Kingdom", 1),
    note([2.5, 4.0], "one raja", 1),
    box([7.4, 4.4], 4.6, "Gana (sangha)", 2, "good"),
    note([7.4, 4.0], "many rajas, even thousands", 3),
    note([7.4, 3.4], "assembly: discussion, debate", 4),
    note([7.4, 2.8], "not women, dasas, kammakaras", 5),
    note([7.4, 2.2], "e.g. Vajji (Lichchhavis)", 6),
  ],
);

/** "How the rajas ruled": a paid army needed regular taxes. */
export const rajasRule: Figure = diagram(
  "Rajas kept fortified capitals and armies paid all year round, so they collected regular taxes: on crops, a sixth called bhaga; from crafts persons, herders and traders, in labour, animals or produce, and on goods traded",
  [0.6, 5.7],
  [
    box([2.6, 5.2], 4.0, "Fortified capital", 1),
    box([7.4, 5.2], 4.4, "Army paid all year", 2),
    arrow([7.0, 4.8], [5.8, 3.85], 3),
    box([5, 3.45], 3.4, "Regular taxes", 3, "good"),
    arrow([4.2, 3.05], [3.0, 2.2], 4),
    arrow([5.8, 3.05], [7.0, 2.2], 5),
    box([2.5, 1.8], 4.8, "Crops: bhaga, a sixth", 4),
    box([7.5, 1.8], 4.6, "Crafts, herds, trade", 5),
    note([7.5, 1.42], "in labour, animals, produce", 5),
  ],
);

/** "Why Magadha grew strongest": five reasons. */
export const magadhaStrength: Figure = diagram(
  "Five reasons pointing to Magadha: fertile land, iron mines in reach, elephants for the army, the Ganga for cheap transport, and able kings and ministers",
  [0.1, 5.1],
  [
    box([3.0, 4.6], 5.6, "fertile land", 1),
    box([3.0, 3.6], 5.6, "iron mines in reach", 2),
    box([3.0, 2.6], 5.6, "elephants for the army", 3),
    box([3.0, 1.6], 5.6, "Ganga: cheap transport", 4),
    box([3.0, 0.6], 5.6, "able kings and ministers", 5),
    box([8.4, 2.6], 2.8, "Magadha", undefined, "good"),
    note([8.4, 2.2], "the strongest"),
    ...[4.6, 3.6, 2.6, 1.6, 0.6].map((y, i) => arrow([5.85, y], [6.95, r2(2.6 + (y - 2.6) * 0.15)], i + 1)),
  ],
);

/** "Rajagriha to Pataliputra": the capital moves; the dynasties follow one another. */
export const magadhaDynasties: Figure = diagram(
  "Magadha's capital moves from Rajagriha, among hills, to Pataliputra, on the Ganga. Below, its dynasties in order: Haryanka (Bimbisara, Ajatashatru), Shishunaga, the Nandas (Mahapadma), then the Mauryas (Chandragupta)",
  [0.9, 5.1],
  [
    box([3.0, 4.6], 2.6, "Rajagriha", 1),
    note([3.0, 4.2], "among hills", 1),
    arrow([4.35, 4.6], [5.75, 4.6], 2),
    box([7.2, 4.6], 2.8, "Pataliputra", 2, "good"),
    note([7.2, 4.2], "on the Ganga", 2),
    box([1.25, 2.6], 2.2, "Haryanka", 3),
    note([1.25, 2.2], "Bimbisara", 3),
    note([1.25, 1.65], "Ajatashatru", 3),
    arrow([2.38, 2.6], [2.83, 2.6], 4),
    box([4.05, 2.6], 2.4, "Shishunaga", 4),
    arrow([5.28, 2.6], [5.73, 2.6], 4),
    box([6.6, 2.6], 1.7, "Nandas", 4),
    note([6.6, 2.2], "Mahapadma", 4),
    arrow([7.48, 2.6], [7.93, 2.6], 6),
    box([8.9, 2.6], 1.9, "Mauryas", 6, "good"),
    note([8.65, 1.65], "Chandragupta", 6),
  ],
);

// =====================================================================================================
// C04 Buddhism and Jainism
// =====================================================================================================

const GANGA_PLAIN: Box = { lon: [80, 89], lat: [23, 29] };

/** Idea slide: both teachers came from ganas (point 4). */
export const teachersGanas: Figure = indiaFigure(
  "A map of the Ganga plain with the Ganga: Lumbini, of the Sakya gana, the Buddha's birthplace; and Vaishali, of the Vajji gana, Mahavira's people",
  [...river("Ganga"), place(83.28, 27.48, "Lumbini (Sakya gana)", "n", 4), place(85.13, 25.99, "Vaishali (Vajji gana)", "n", 4)],
  GANGA_PLAIN,
);

/** "The Buddha's life": one place per point. */
export const buddhaLife: Figure = indiaFigure(
  "A map of the Ganga plain with the Ganga and four places of the Buddha's life, in order: Lumbini, his birth; Bodh Gaya, his enlightenment; Sarnath, near Varanasi, his first sermon; Kusinagara, his death",
  [
    ...river("Ganga"),
    place(83.28, 27.48, "Lumbini", "n", 1),
    place(84.99, 24.7, "Bodh Gaya", "e", 4, "good"),
    place(83.02, 25.38, "Sarnath", "se", 5),
    place(83.89, 26.74, "Kusinagara", "w", 6, "bad"),
  ],
  GANGA_PLAIN,
);

/** "The Four Noble Truths", one per point. */
export const fourTruths: Figure = diagram(
  "The Four Noble Truths in order: dukkha, life is full of suffering; tanha, craving causes it; nirvana, suffering can end; and the Eightfold Path is the way to end it",
  [-0.2, 4.4],
  chain(
    [
      { label: "1. Dukkha: life is full of suffering", step: 1, tone: "bad" },
      { label: "2. Tanha: craving causes suffering", step: 2 },
      { label: "3. Nirvana: suffering can end", step: 3 },
      { label: "4. The Eightfold Path ends it", step: 4, tone: "good" },
    ],
    8.4,
    3.9,
    1.2,
  ),
);

/** "The Eightfold Path": eight steps, and the middle way. */
export const eightfoldPath: Figure = diagram(
  "The Eightfold Path as eight boxes: right view, resolve, speech and action; right livelihood, effort, mindfulness and concentration. Below, a line from luxury to severe penance with the middle way at its centre",
  [0.2, 5.0],
  [
    ...["right view", "right resolve", "right speech", "right action"].map((l, i) => box([2.45, r2(4.6 - i * 0.8)], 4.6, l, 1, undefined, 0.65)),
    ...["right livelihood", "right effort", "right mindfulness", "right concentration"].map((l, i) => box([7.55, r2(4.6 - i * 0.8)], 4.6, l, 2, undefined, 0.65)),
    line([1.0, 0.9], [9.0, 0.9], 3),
    note([1.0, 0.9], "luxury", 3),
    note([9.0, 0.9], "severe penance", 3),
    { kind: "point", at: [5, 0.9], label: "middle way", labelAt: "n", step: 3, tone: "good" },
  ],
);

/** "The sangha": monks, nuns, lay followers and the rules. */
export const sanghaFigure: Figure = diagram(
  "The sangha: monks (bhikkhus) and nuns (bhikkhunis), the first nun Mahapajapati Gotami; lay followers give them food; their rules are in the Vinaya Pitaka",
  [0.8, 5.6],
  [
    box([5, 3.0], 2.4, "Sangha", 1, "good"),
    box([2.6, 4.6], 3.8, "bhikkhus (monks)", 1),
    box([7.4, 4.6], 4.2, "bhikkhunis (nuns)", 1),
    note([7.4, 4.98], "first: Mahapajapati Gotami", 4, "n"),
    line([3.2, 4.22], [4.4, 3.38], 1),
    line([6.8, 4.22], [5.6, 3.38], 1),
    box([2.6, 1.4], 3.4, "lay followers", 2),
    arrow([3.4, 1.78], [4.4, 2.6], 2),
    note([3.45, 2.1], "food", 2, "nw"),
    box([7.4, 1.4], 4.8, "rules: Vinaya Pitaka", 3),
    line([5.6, 2.62], [6.6, 1.78], 3),
  ],
);

/** "The Tipitaka and later schools": the three baskets. */
export const tipitaka: Figure = diagram(
  "The Tipitaka, three baskets in Pali: the Vinaya Pitaka, rules for the sangha; the Sutta Pitaka, the Buddha's teachings, with the Jatakas inside it; the Abhidhamma Pitaka, philosophy",
  [0.6, 4.9],
  [
    box([5, 4.4], 7.4, "Tipitaka: three baskets, in Pali", 1),
    box([1.8, 2.8], 3.0, "Vinaya", 2),
    box([5.0, 2.8], 3.0, "Sutta", 2),
    box([8.2, 2.8], 3.0, "Abhidhamma", 3),
    line([3.0, 4.02], [1.8, 3.18], 2),
    line([5.0, 4.02], [5.0, 3.18], 2),
    line([7.0, 4.02], [8.2, 3.18], 3),
    note([1.8, 2.42], "rules for", 2),
    note([1.8, 1.87], "the sangha", 2),
    note([5.0, 2.42], "the Buddha's", 2),
    note([5.0, 1.87], "teachings", 2),
    text([5.0, 1.32], "Jatakas inside", "s", 3, "good"),
    note([8.2, 2.42], "philosophy", 3),
  ],
);

/** "Mahavira and the tirthankaras": 24, with the first, the 23rd and the 24th named. */
export const tirthankaras: Figure = diagram(
  "Twenty-four tirthankaras as a row of dots: the first, Rishabhanatha; the 23rd, Parshvanatha; the 24th, Mahavira",
  [0, 2.5],
  [
    text([5, 1.75], "24 tirthankaras ('ford-makers')", "n"),
    line([0.6, 1.0], [9.4, 1.0]),
    ...Array.from({ length: 24 }, (_, i): FigureElement => {
      const x = r2(0.6 + (i * 8.8) / 23);
      if (i === 0) return { kind: "point", at: [x, 1.0], label: "1st: Rishabhanatha", labelAt: "s", tone: "good" };
      if (i === 22) return { kind: "point", at: [x, 1.0], label: "23rd: Parshvanatha", labelAt: "nw" };
      if (i === 23) return { kind: "point", at: [x, 1.0], label: "24th: Mahavira", labelAt: "se", tone: "bad" };
      return { kind: "point", at: [x, 1.0], tone: "muted" };
    }),
  ],
);

/** "What the Jainas taught": the five vows, and the two sects. */
export const jainaVows: Figure = diagram(
  "The five vows of Jaina monks and nuns: not to kill, not to steal, not to lie, to own no property, which Parshvanatha taught, and to stay celibate, which Mahavira added. Below, the two sects: Digambaras, sky-clad, and Shvetambaras, white-clad",
  [-0.3, 5.5],
  [
    text([5, 4.85], "Five vows of Jaina monks and nuns", "n"),
    ...["not to kill", "not to steal", "not to lie", "to own no property"].map((l, i) => box([2.4, r2(4.2 - i * 0.7)], 4.4, l, 3, undefined, 0.6)),
    box([2.4, 1.4], 4.4, "to stay celibate", 3, "good", 0.6),
    line([4.75, 4.5], [4.75, 1.8], 4),
    note([4.85, 3.15], "Parshvanatha's four", 4, "e"),
    text([4.85, 1.4], "added by Mahavira", "e", 4, "good"),
    box([2.35, 0.3], 4.5, "Digambaras: sky-clad", 6),
    box([7.3, 0.3], 5.3, "Shvetambaras: white-clad", 6),
  ],
);

/** "What the two shared". */
export const buddhismJainism: Figure = diagram(
  "Three columns: Buddhism, the Buddha, the Tipitaka; Jainism, Mahavira, the Agamas; and what both shared: rejecting Vedic sacrifice, welcoming men and women of any varna, and teaching in Prakrit",
  [1.6, 5.1],
  [
    box([1.35, 4.6], 2.5, "Buddhism"),
    box([5.0, 4.6], 4.4, "Both", undefined, "good"),
    box([8.65, 4.6], 2.5, "Jainism"),
    note([1.35, 4.15], "the Buddha"),
    note([8.65, 4.15], "Mahavira"),
    text([5.0, 4.15], "reject Vedic sacrifice", "s", 1),
    text([5.0, 3.55], "men, women, any varna", "s", 2),
    text([5.0, 2.95], "taught in Prakrit", "s", 3),
    note([1.35, 2.35], "Tipitaka", 5),
    note([8.65, 2.35], "Agamas", 5),
  ],
);

// =====================================================================================================
// C05 The Mauryan empire
// =====================================================================================================

/** Idea slide: Pataliputra (point 2) and Kalinga (point 5). */
export const mauryanIdea: Figure = indiaFigure(
  "A map of eastern India: Pataliputra, the Mauryan capital, and an arrow south to Kalinga, present-day coastal Odisha, which Ashoka conquered",
  [place(85.14, 25.61, "Pataliputra", "w", 2), move([85.1, 25.3], [85.0, 21.1], 5), region(85.1, 20.0, "Kalinga", 5, "bad")],
  { lon: [74, 92], lat: [17, 29.5] },
);

const mauryanCentres = (alt: string, s: [number?, number?, number?, number?]): Figure =>
  indiaFigure(
    alt,
    [
      place(85.14, 25.61, "Pataliputra", "s", undefined, "bad"),
      place(72.83, 33.75, "Taxila", "e", s[0]),
      place(75.78, 23.18, "Ujjayini", "w", s[1]),
      place(85.84, 20.19, "Tosali", "w", s[2]),
      // Suvarnagiri's site is uncertain (possibly near Karnataka's gold mines): a name with a question mark, no point.
      region(77.0, 15.35, "Suvarnagiri?", s[3]),
    ],
    { lon: [68, 92], lat: [13.5, 36] },
  );

/** "Running the empire": the capital and the provincial centres (Suvarnagiri, site uncertain, only as a name with "?"). */
export const mauryanCentresMap = mauryanCentres(
  "A map of the Mauryan centres: Pataliputra, the capital, and the provincial centres Taxila in the north-west, Ujjayini in central India and Tosali in Kalinga; then the name Suvarnagiri with a question mark, without a point, in Karnataka, where its uncertain site possibly lay",
  [2, 2, 2, 3],
);

/** Worked example: one centre per step. */
export const mauryanCentresWorked = mauryanCentres(
  "A map with Pataliputra, then one provincial centre per step: Taxila, Ujjayini and Tosali; then the name Suvarnagiri with a question mark, without a point, in Karnataka, where its uncertain site possibly lay",
  [1, 2, 3, 4],
);

/** "Founding the empire": three generations, the minister, and the other Chandragupta. */
export const mauryaLine: Figure = diagram(
  "Chandragupta Maurya, c. 321 BCE, then his son Bindusara and his grandson Ashoka; below Chandragupta, his minister Chanakya (Kautilya), linked with the Arthashastra; not to be confused with Chandragupta I, a Gupta king of the fourth century CE",
  [0.5, 4.8],
  [
    box([2.4, 3.8], 4.4, "Chandragupta Maurya", 1),
    note([2.4, 4.18], "c. 321 BCE", 1, "n"),
    arrow([4.62, 3.8], [5.18, 3.8], 5),
    box([6.45, 3.8], 2.5, "Bindusara", 5),
    note([6.45, 4.18], "son", 5, "n"),
    arrow([7.72, 3.8], [8.18, 3.8], 5),
    box([9.05, 3.8], 1.7, "Ashoka", 5, "good"),
    note([9.05, 4.18], "grandson", 5, "n"),
    line([2.4, 3.42], [2.4, 2.08], 3),
    note([2.5, 2.75], "minister", 3, "e"),
    box([2.4, 1.7], 4.4, "Chanakya (Kautilya)", 3),
    note([2.4, 1.32], "Arthashastra, in part", 4),
    text([7.4, 2.4], "not Chandragupta I,", "s", 6, "bad"),
    text([7.4, 1.8], "a Gupta king, 4th c. CE", "s", 6, "bad"),
  ],
);

/** "Megasthenes and the Indica". */
export const megasthenesFlow: Figure = diagram(
  "Seleucus Nicator sends Megasthenes to Chandragupta's court; Megasthenes writes the Indica, now lost and known from later writers' quotations; he describes Pataliputra with a wall, 570 towers and 64 gates",
  [0.6, 4.9],
  [
    box([2.3, 4.2], 3.9, "Seleucus Nicator", 1),
    arrow([4.28, 4.2], [5.68, 4.2], 1),
    note([4.98, 4.2], "sends", 1, "n"),
    box([7.4, 4.2], 3.4, "Megasthenes", 1, "good"),
    arrow([7.4, 3.82], [7.4, 3.18], 1),
    box([7.4, 2.8], 4.8, "Chandragupta's court", 1),
    arrow([5.9, 3.85], [3.4, 3.18], 3),
    box([2.3, 2.8], 3.9, "Indica (lost)", 3),
    note([2.3, 2.42], "survives in later quotations", 4),
    text([5, 1.4], "Pataliputra: a wall, 570 towers, 64 gates", "s", 5),
  ],
);

/** "The Kalinga war": the march to Kalinga, c. 261 BCE. */
export const kalingaWar: Figure = indiaFigure(
  "A map of eastern India: Kalinga, present-day coastal Odisha, and an arrow from Pataliputra to it, c. 261 BCE",
  [place(85.14, 25.61, "Pataliputra", "n"), region(85.4, 20.1, "Kalinga", 1, "bad"), move([85.12, 25.35], [85.35, 20.9], 2), note(geo(85.1, 23.1), "c. 261 BCE", 2, "e")],
  { lon: [80, 90], lat: [18.5, 27] },
);

/** "Spreading the message": four ways Ashoka spread dhamma. */
export const spreadingDhamma: Figure = diagram(
  "Ashoka's dhamma spreads four ways: dhamma mahamattas travel to teach it; rock and pillar edicts carry it; messengers take it to Syria, Egypt, Greece and Sri Lanka; and, Sri Lankan tradition says, Mahinda takes the Buddha's teaching to Sri Lanka",
  [0.3, 5.0],
  [
    box([5, 3.0], 3.8, "Ashoka's dhamma", 1, "good"),
    box([2.3, 4.5], 4.2, "dhamma mahamattas", 1),
    box([7.3, 4.5], 5.2, "rock and pillar edicts", 2),
    box([2.3, 1.5], 4.2, "messengers abroad", 3),
    note([2.3, 1.12], "Syria, Egypt, Greece, Sri Lanka", 3),
    box([7.4, 1.5], 4.8, "Mahinda to Sri Lanka", 4),
    arrow([3.8, 3.38], [3.0, 4.1], 1),
    arrow([6.2, 3.38], [7.0, 4.1], 2),
    arrow([3.8, 2.62], [3.0, 1.9], 3),
    arrow([6.2, 2.62], [7.0, 1.9], 4),
  ],
);

/** "Language, script and titles": which language and script, where. */
export const ashokaScripts: Figure = diagram(
  "A table of Ashoka's inscriptions: Prakrit in the Brahmi script in most regions; Prakrit in Kharosthi in the north-west; Greek and Aramaic in the far north-west, including Afghanistan",
  [0.7, 4.1],
  [
    box([1.75, 3.6], 3.3, "language", undefined, "muted"),
    box([4.75, 3.6], 2.5, "script", undefined, "muted"),
    box([8.0, 3.6], 3.8, "where", undefined, "muted"),
    box([1.75, 2.8], 3.3, "Prakrit", 1, "good"),
    box([4.75, 2.8], 2.5, "Brahmi", 2),
    box([8.0, 2.8], 3.8, "most regions", 2),
    box([1.75, 2.0], 3.3, "Prakrit", 2, "good"),
    box([4.75, 2.0], 2.5, "Kharosthi", 2),
    box([8.0, 2.0], 3.8, "north-west", 2),
    box([1.75, 1.2], 3.3, "Greek, Aramaic", 3),
    box([8.0, 1.2], 3.8, "Afghanistan", 3),
  ],
);

const bce = (year: number) => r2(0.6 + ((330 - year) * 8.8) / 150);

/** "The emblem and the end": the Mauryan years, ending c. 185 BCE. */
export const mauryanDates: Figure = diagram(
  "A line of years: the Mauryas begin c. 321 BCE; the Kalinga war c. 261 BCE; Pushyamitra Shunga ends the empire c. 185 BCE",
  [0.2, 2.4],
  [
    line([0.4, 1.0], [9.6, 1.0]),
    { kind: "point", at: [bce(321), 1.0], label: "Mauryas begin", labelAt: "n" },
    note([bce(321), 1.0], "c. 321 BCE"),
    { kind: "point", at: [bce(261), 1.0], label: "Kalinga war", labelAt: "n" },
    note([bce(261), 1.0], "c. 261 BCE"),
    { kind: "point", at: [bce(185), 1.0], label: "empire ends", labelAt: "n", step: 3, tone: "bad" },
    note([bce(185), 1.0], "c. 185 BCE", 3),
    text([bce(185), 1.6], "Pushyamitra Shunga", "n", 3, "bad"),
  ],
);

// =====================================================================================================
// C06 After the Mauryas
// =====================================================================================================

/** Idea slide: rulers of the north-west (point 2), the west (point 3) and the Deccan (point 4). */
export const postMauryanMap: Figure = indiaFigure(
  "A map of north and central India: the Indo-Greeks and then the Kushanas in the north-west; the Shakas in Gujarat, in western India; the Satavahanas in the Deccan",
  [region(69.5, 34.0, "Indo-Greeks", 2, "accent"), region(72.0, 31.0, "Kushanas", 2, "accent"), region(72.6, 22.7, "Shakas", 3, "accent"), region(77.0, 18.6, "Satavahanas", 4, "accent")],
  { lon: [62, 90], lat: [15, 37] },
);

/** "After the Mauryas": who ruled Magadha, and the Indo-Greeks. */
export const afterMauryas: Figure = diagram(
  "In Magadha the Mauryas were followed by the Shungas and then the Kanvas. In the north-west ruled the Indo-Greeks; their king Menander, called Milinda, put questions to the monk Nagasena in the Milindapanho; they issued the first coins with rulers' names and images",
  [0.4, 5.0],
  [
    note([5, 4.6], "rulers of Magadha", 1, "n"),
    box([1.6, 4.2], 2.4, "Mauryas", 1, "muted"),
    arrow([2.85, 4.2], [3.75, 4.2], 1),
    box([5.0, 4.2], 2.4, "Shungas", 1),
    arrow([6.25, 4.2], [7.25, 4.2], 1),
    box([8.4, 4.2], 2.2, "Kanvas", 1),
    box([5, 2.7], 5.4, "Indo-Greeks, north-west", 2, "good"),
    note([5, 2.3], "Menander, called Milinda", 3),
    note([5, 1.7], "Milindapanho: his questions to Nagasena", 4),
    text([5, 1.1], "first coins with rulers' names and images", "s", 5),
  ],
);

const coins = (alt: string, s: { punch: number; punchNote: number; ig: number; kushana: number; kushanaNote: number; gupta: number }): Figure =>
  diagram(alt, [0.4, 4.5], [
    note([5, 3.98], "coins, earliest first", undefined, "n"),
    box([2.3, 3.6], 4.2, "Punch-marked", s.punch, undefined, 0.6),
    note([4.6, 3.6], "symbols, no ruler's name", s.punchNote, "e"),
    arrow([2.3, 3.28], [2.3, 3.02], s.ig),
    box([2.3, 2.7], 4.2, "Indo-Greek", s.ig, undefined, 0.6),
    text([4.6, 2.7], "first names and images", "e", s.ig),
    arrow([2.3, 2.38], [2.3, 2.12], s.kushana),
    box([2.3, 1.8], 4.2, "Kushana", s.kushana, "good", 0.6),
    text([4.6, 1.8], "first gold, Roman weight", "e", s.kushanaNote, "good"),
    arrow([2.3, 1.48], [2.3, 1.22], s.gupta),
    box([2.3, 0.9], 4.2, "Gupta", s.gupta, "good", 0.6),
    text([4.6, 0.9], "fine gold coins", "e", s.gupta, "good"),
  ]);

/** "Coins and kings". */
export const coinsPostMaurya = coins(
  "Coins in order: punch-marked, with symbols and no ruler's name; Indo-Greek, the first with rulers' names and images; Kushana, the first gold coins, of Roman weight; Gupta, fine gold coins",
  { punch: 1, punchNote: 2, ig: 2, kushana: 3, kushanaNote: 4, gupta: 5 },
);

/** "The Shakas and Rudradaman": the Sudarshana lake's story on the Junagadh rock. */
export const sudarshanaLake: Figure = diagram(
  "The Sudarshana lake's story, recorded on one rock at Junagadh: a Mauryan governor builds the lake; a storm breaks its embankments; Rudradaman repairs it in the second century CE; a Gupta ruler repairs it again",
  [0.1, 5.0],
  [
    text([5, 4.4], "Recorded on one rock at Junagadh", "n"),
    ...chain(
      [
        { label: "Mauryan governor builds the lake", step: 4 },
        { label: "A storm breaks its embankments", step: 5, tone: "bad" },
        { label: "Rudradaman repairs it, 2nd c. CE", step: 5, tone: "good" },
        { label: "A Gupta ruler repairs it again", step: 6 },
      ],
      7.8,
      3.9,
    ),
  ],
);

/** "The Kushanas": their centres. */
export const kushanaMap: Figure = indiaFigure(
  "A map of north-west India with the Kushanas' two major centres, Peshawar and Mathura, and Taxila, also in their kingdom",
  [place(71.58, 34.01, "Peshawar", "w", 2), place(72.83, 33.75, "Taxila", "se", 2), place(77.67, 27.49, "Mathura", "e", 2)],
  { lon: [68, 82], lat: [25.5, 36] },
);

/** "The Satavahanas": Pratishthana (Paithan) and Nashik, both on the Godavari. */
export const satavahanaMap: Figure = indiaFigure(
  "A map of the western Deccan with the Godavari: Paithan, the Satavahana capital Pratishthana, and Nashik, where Gautami Balashri's inscription is",
  [...river("Godavari"), place(75.38, 19.48, "Paithan", "sw", 2), place(73.79, 20.0, "Nashik", "nw", 5)],
  { lon: [72, 80], lat: [16.5, 22] },
);

/** "Names from mothers": Gautami-putra. */
export const metronymic: Figure = diagram(
  "A metronymic, a name from one's mother's name: Gautami plus putra gives Gautamiputra, son of Gautami",
  [0.4, 4.3],
  [
    text([5, 3.75], "a name from one's mother", "n", 1),
    box([2.8, 3.0], 2.8, "Gautami", 2),
    note([2.8, 2.62], "mother's name", 2),
    text([4.75, 3.0], "+", "e", 2),
    box([6.6, 3.0], 2.2, "putra", 2),
    note([6.6, 2.62], "son", 2),
    arrow([4.7, 1.95], [4.7, 1.42], 2),
    box([4.7, 1.0], 4.6, "son of Gautami", 2, "good"),
  ],
);

/** "The Sangam poems": the three chiefs and two of their centres. */
export const sangamSouth: Figure = indiaFigure(
  "A map of the far south: Madurai, the Pandya capital; the lands of the Cheras, the Cholas and the Pandyas; and Puhar, the Chola port",
  [
    place(78.12, 9.93, "Madurai", "e", 2, "bad"),
    region(76.7, 10.4, "Cheras", 3, "accent"),
    region(79.1, 10.7, "Cholas", 3, "accent"),
    region(77.9, 9.3, "Pandyas", 3, "accent"),
    place(79.86, 11.15, "Puhar", "e", 5),
  ],
  { lon: [74.5, 81.5], lat: [8, 13] },
);

/** "Trade with the Romans": what went each way. */
export const romanTrade: Figure = diagram(
  "Trade between south India and the Roman Empire: pepper, called black gold, and precious stones went west; Roman gold coins, amphorae and red pottery came to south India, landed at places like Arikamedu, near Pondicherry",
  [0.3, 4.3],
  [
    box([2.0, 2.6], 3.0, "South India"),
    box([8.0, 2.6], 3.2, "Roman Empire"),
    arrow([3.55, 2.82], [6.35, 2.82], 1, "good"),
    text([4.95, 2.95], "pepper, precious stones", "n", 1, "good"),
    text([4.95, 3.55], "pepper: 'black gold'", "n", 2, "good"),
    arrow([6.35, 2.38], [3.55, 2.38], 3, "bad"),
    text([4.95, 2.25], "Roman gold coins", "s", 3, "bad"),
    text([4.95, 1.65], "amphorae, red pottery", "s", 5, "bad"),
    note([4.95, 1.05], "landed at Arikamedu, near Pondicherry", 4),
  ],
);

/** "The silk routes": silk westward, overland and by sea from the Indus mouth. */
export const silkRoutes: Figure = diagram(
  "The silk routes: Chinese silk travels west through Kushana lands to Rome; a branch runs down to ports at the mouth of the Indus, and from there silk is shipped west to the Roman Empire",
  [1.0, 4.4],
  [
    box([1.0, 3.4], 1.6, "Rome"),
    box([5.0, 3.4], 3.0, "Kushana lands", 1),
    box([9.0, 3.4], 1.6, "China", 1),
    arrow([8.15, 3.4], [6.55, 3.4], 1, "accent"),
    text([7.35, 3.6], "silk", "n", 1),
    arrow([3.45, 3.4], [1.85, 3.4], 1, "accent"),
    text([2.65, 3.6], "westward", "n", 1),
    arrow([5.0, 3.0], [5.0, 2.0], 4),
    box([5.0, 1.6], 5.4, "ports at the Indus mouth", 4, "good"),
    arrow([2.25, 1.6], [1.0, 3.0], 5, "good"),
    text([1.55, 2.2], "by sea", "w", 5, "good"),
  ],
);

// =====================================================================================================
// C07 The Gupta age
// =====================================================================================================

/** Idea slide: the Gupta lands, the Allahabad pillar, the Shakas, the Hunas. */
export const guptaIdea: Figure = indiaFigure(
  "A map of north India: the Gupta lands in the Ganga valley; Allahabad, where Samudragupta's praise was carved on a pillar; an arrow west against the Shakas of Gujarat; and the Hunas coming in from Central Asia",
  [
    region(81.4, 26.3, "Guptas", 1, "accent"),
    place(81.88, 25.44, "Allahabad", "e", 3),
    move([79.8, 25.0], [74.3, 23.0], 4),
    region(71.3, 21.6, "Shakas", 4, "bad"),
    move([69.5, 34.8], [73.2, 31.8], 6),
    region(68.6, 35.0, "Hunas", 6, "bad"),
  ],
  { lon: [67, 92], lat: [17, 37] },
);

/** "The rise of the Guptas": the family to Samudragupta. */
export const guptaRise: Figure = diagram(
  "The early Gupta family from top to bottom: Sri Gupta, a maharaja and the founder; his son Ghatotkacha, a maharaja; Chandragupta I, from c. 319–320 CE, who married Kumaradevi, a Lichchhavi princess, and took the title maharajadhiraja; their son Samudragupta",
  [0.9, 6.1],
  [
    box([2.6, 5.6], 3.6, "Sri Gupta"),
    note([4.6, 5.6], "maharaja; the founder", 2, "e"),
    line([2.6, 5.22], [2.6, 4.98]),
    box([2.6, 4.6], 3.6, "Ghatotkacha"),
    note([4.6, 4.6], "maharaja", undefined, "e"),
    line([2.6, 4.22], [2.6, 3.78], 3),
    box([2.6, 3.4], 3.6, "Chandragupta I", 3, "good"),
    text([4.6, 3.75], "from c. 319–320 CE", "e", 3),
    text([4.6, 3.25], "maharajadhiraja", "e", 6, "good"),
    note([4.6, 2.75], "married Kumaradevi,", 5, "e"),
    note([4.6, 2.3], "a Lichchhavi princess", 5, "e"),
    line([2.6, 3.02], [2.6, 1.78], 3),
    box([2.6, 1.4], 3.6, "Samudragupta"),
  ],
);

/** Worked example: the four kings in order, with Samudragupta between. */
export const guptaOrder: Figure = diagram(
  "The Gupta kings in order: Chandragupta I, who married Kumaradevi; Samudragupta; Chandragupta II, Vikramaditya; Kumaragupta I, Nalanda; Skandagupta, who held back the Hunas",
  [0.1, 5.1],
  [
    box([2.6, 4.6], 4.0, "Chandragupta I", 1),
    note([4.8, 4.6], "married Kumaradevi", 1, "e"),
    box([2.6, 3.6], 4.0, "Samudragupta", 2, "muted"),
    box([2.6, 2.6], 4.0, "Chandragupta II", 2),
    note([4.8, 2.6], "Vikramaditya", 2, "e"),
    box([2.6, 1.6], 4.0, "Kumaragupta I", 3),
    note([4.8, 1.6], "Nalanda", 3, "e"),
    box([2.6, 0.6], 4.0, "Skandagupta", 4),
    note([4.8, 0.6], "held back the Hunas", 4, "e"),
    line([2.6, 4.22], [2.6, 3.98], 2),
    line([2.6, 3.22], [2.6, 2.98], 2),
    line([2.6, 2.22], [2.6, 1.98], 3),
    line([2.6, 1.22], [2.6, 0.98], 4),
  ],
);

/** "Samudragupta and his prashasti": one pillar, two inscriptions. */
export const prashastiPillar: Figure = diagram(
  "The pillar at Allahabad (Prayaga) with two inscriptions: Ashoka's edict and Harishena's prashasti for Samudragupta, in Sanskrit, about six centuries apart",
  [0, 5.4],
  [
    text([3.0, 4.8], "Allahabad (Prayaga) pillar", "n"),
    frame([3.0, 2.6], 0.9, 4.4, undefined, "muted"),
    line([1.6, 0.4], [4.4, 0.4]),
    frame([3.0, 3.6], 0.9, 0.5, 3),
    text([3.75, 3.6], "Ashoka's edict", "e", 3),
    note([3.75, 2.8], "about six centuries apart", 4, "e"),
    frame([3.0, 2.0], 0.9, 0.5, 2, "good"),
    text([3.75, 2.0], "Harishena's prashasti", "e", 2, "good"),
    note([3.75, 1.5], "Samudragupta, in Sanskrit", 2, "e"),
  ],
);

/** "Four ways with other rulers". */
export const samudraguptaRulers: Figure = diagram(
  "How Samudragupta treated four kinds of rulers: nine rulers of Aryavarta uprooted and their lands annexed; twelve of Dakshinapatha surrendered and restored; neighbouring states brought tribute, obeyed orders and attended court; distant rulers submitted but were not annexed",
  [0.5, 4.6],
  [
    note([2.5, 4.2], "rulers", undefined, "n"),
    note([7.3, 4.2], "how he treated them", undefined, "n"),
    box([2.5, 3.4], 4.8, "9 rulers of Aryavarta", 2, "bad"),
    text([5.0, 3.4], "uprooted; lands annexed", "e", 2, "bad"),
    box([2.5, 2.6], 4.8, "12 of Dakshinapatha", 3),
    text([5.0, 2.6], "surrendered, restored", "e", 3),
    box([2.5, 1.8], 4.8, "neighbouring states", 4),
    text([5.0, 1.8], "tribute, orders, court", "e", 4),
    box([2.5, 1.0], 4.8, "distant rulers", 5, "good"),
    text([5.0, 1.0], "submitted, not annexed", "e", 5, "good"),
  ],
);

/** "Chandragupta II": the Shakas, the Vakatakas and the Iron Pillar. */
export const chandraguptaIIMap: Figure = indiaFigure(
  "A map of north and central India: from the Gupta lands an arrow west against the last Shakas in Gujarat; the Vakatakas in the Deccan, into whose family Chandragupta II married his daughter; and the Iron Pillar at Mehrauli",
  [
    region(81.8, 25.9, "Gupta lands", undefined, "accent"),
    move([79.6, 25.3], [74.2, 23.0], 2),
    region(71.3, 21.6, "Shakas", 2, "bad"),
    region(78.6, 20.3, "Vakatakas", 3, "accent"),
    place(77.18, 28.52, "Mehrauli", "w", 5),
  ],
  { lon: [68, 86], lat: [17, 31] },
);

const yearsAgo = (y: number) => r2(0.6 + ((1650 - y) * 8.8) / 300);

/** "Pilgrims from China": Faxian and Xuanzang, two centuries apart. */
export const chinesePilgrims: Figure = diagram(
  "A line of years ago: Faxian came about 1,600 years ago, in Chandragupta II's time; Xuanzang about 1,400 years ago, to Harshavardhana's court",
  [0.4, 2.5],
  [
    line([0.4, 1.2], [9.6, 1.2]),
    { kind: "point", at: [yearsAgo(1600), 1.2], label: "Faxian", labelAt: "n", step: 1 },
    note([yearsAgo(1600), 1.2], "about 1,600 years ago", 1),
    note([yearsAgo(1600), 1.75], "Chandragupta II's time", 1, "n"),
    { kind: "point", at: [yearsAgo(1400), 1.2], label: "Xuanzang", labelAt: "n", step: 4, tone: "good" },
    note([yearsAgo(1400), 1.2], "about 1,400 years ago", 4),
    note([yearsAgo(1400), 1.75], "court of Harshavardhana", 4, "n"),
  ],
);

/** "Mathematics and astronomy": day and night from the earth's rotation; zero and place value. */
export const aryabhataFigure: Figure = diagram(
  "The earth beside the sun, with its axis and an arrow showing it rotates: the side facing the sun has day, the other side night. Below, place value with a symbol for zero: 2 hundreds, 0 tens, 5 ones",
  [-0.1, 5.5],
  [
    circle([9.0, 3.2], 0.6, undefined, "good"),
    note([9.0, 2.6], "Sun"),
    circle([4.5, 3.2], 1.3),
    area([[4.5, 4.5], ...arcPts(4.5, 3.2, 1.3, 90, 270, 18).slice(1, -1), [4.5, 1.9]], 2, "muted"),
    line([4.5, 1.5], [4.5, 4.9], 2, "accent", true),
    arrow([3.9, 4.6], [5.1, 4.6], 2, "accent"),
    text([4.5, 4.9], "rotates on its axis", "n", 2),
    note([3.2, 3.2], "night side", 2, "w"),
    text([5.8, 3.2], "day side", "e", 2, "good"),
    text([0.1, 0.9], "place value:", "e", 4),
    box([3.8, 0.9], 1.0, "2", 4, undefined, 0.6),
    box([5.6, 0.9], 1.0, "0", 4, "good", 0.6),
    box([7.4, 0.9], 1.0, "5", 4, undefined, 0.6),
    note([3.8, 0.6], "hundreds", 4),
    note([5.6, 0.6], "tens", 4),
    note([7.4, 0.6], "ones", 4),
  ],
);

/** "Literature of the age": Shakuntalam's two languages, and the Puranas. */
export const shakuntalamLanguages: Figure = diagram(
  "Kalidasa's play Abhijnana Shakuntalam: the king and most Brahmins speak Sanskrit, women and other men speak Prakrit. Below: the Puranas, in simple Sanskrit verse, for all to hear",
  [0.2, 4.6],
  [
    note([5, 3.98], "Kalidasa's play", 1, "n"),
    box([5, 3.6], 5.0, "Abhijnana Shakuntalam", 1),
    line([4.0, 3.22], [2.8, 2.38], 2),
    line([6.0, 3.22], [7.2, 2.38], 2),
    box([2.6, 2.0], 3.0, "Sanskrit", 2, "good"),
    note([2.6, 1.62], "the king, most Brahmins", 2),
    box([7.4, 2.0], 3.0, "Prakrit", 2),
    note([7.4, 1.62], "women and other men", 2),
    text([5, 0.9], "Puranas: simple Sanskrit, for all to hear", "s", 3),
  ],
);

/** "The later Guptas": to the decline. */
export const laterGuptas: Figure = diagram(
  "A flowchart: Kumaragupta I, credited with founding Nalanda; his son Skandagupta holds back the Hunas; later Huna attacks weaken the empire; it declines in the sixth century",
  [-0.2, 4.1],
  chain(
    [
      { label: "Kumaragupta I: Nalanda", step: 1 },
      { label: "Skandagupta holds back the Hunas", step: 2, tone: "good" },
      { label: "More Huna attacks weaken the empire", step: 3, tone: "bad" },
      { label: "Decline in the sixth century", step: 3, tone: "bad" },
    ],
    8.0,
    3.6,
  ),
);

// =====================================================================================================
// C08 Stupas, caves and temples
// =====================================================================================================

/** Idea slide: famous monuments, one group per point. */
export const monumentsMap: Figure = indiaFigure(
  "A map of north and central India: Sarnath, where the lion pillar stood; Sanchi, with its great stupa; Ajanta and Ellora, with their caves; and Deogarh, with an early temple",
  [
    place(83.02, 25.38, "Sarnath", "e", 2),
    place(77.74, 23.48, "Sanchi", "w", 3),
    place(75.7, 20.55, "Ajanta", "ne", 5),
    place(75.18, 20.03, "Ellora", "sw", 5),
    place(78.24, 24.53, "Deogarh", "e", 6),
  ],
  { lon: [70, 88], lat: [17, 29] },
);

/** "Mauryan pillars and capitals": a pillar's shaft and capital. */
export const ashokanPillar: Figure = diagram(
  "An Ashokan pillar: a tall shaft of polished Chunar sandstone, one single stone, with a capital, the top part, fixed on it: a bell-shaped base, a slab, and carved animals on top",
  [0, 6.2],
  [
    line([1.8, 0.2], [4.2, 0.2]),
    frame([3.0, 2.2], 0.6, 4.0, undefined, "muted"),
    area([[2.4, 4.2], [3.6, 4.2], [3.35, 4.75], [2.65, 4.75]], 2),
    frame([3.0, 4.95], 1.4, 0.4, 2),
    frame([3.0, 5.5], 1.0, 0.7, 2, "good"),
    line([3.55, 5.5], [4.25, 5.5], 2),
    text([4.3, 5.5], "carved animals", "e", 2, "good"),
    line([3.75, 4.75], [4.25, 4.75], 2),
    text([4.3, 4.75], "capital: the top part", "e", 2),
    line([3.35, 2.5], [4.25, 2.5]),
    text([4.3, 2.5], "shaft: a single stone", "e", 2),
    note([4.3, 1.8], "Chunar sandstone, polished", 1, "e"),
  ],
);

type StupaSteps = { relic?: number; anda?: number; top?: number; vedika?: number; torana?: number; path?: number };
const stupa = (alt: string, s: StupaSteps): Figure =>
  diagram(alt, [-0.3, 4.75], [
    // Elevation, left.
    line([0.3, 1.0], [5.0, 1.0]),
    area(arcPts(2.6, 1.0, 1.5, 0, 180, 18), s.anda),
    text([3.88, 1.85], "anda", "e", s.anda),
    frame([2.6, 1.7], 0.5, 0.26, s.relic, "good"),
    text([2.6, 1.83], "relics", "n", s.relic, "good"),
    frame([2.6, 2.75], 0.7, 0.5, s.top),
    text([2.95, 2.75], "harmika", "e", s.top),
    line([2.6, 3.0], [2.6, 3.75], s.top, "accent"),
    area([[2.15, 3.6], [3.05, 3.6], [2.85, 3.8], [2.35, 3.8]], s.top),
    text([3.1, 3.7], "chhatri", "e", s.top),
    line([1.2, 1.2], [4.4, 1.2], s.vedika, "good"),
    line([1.2, 1.4], [4.4, 1.4], s.vedika, "good"),
    ...Array.from({ length: 9 }, (_, i) => line([r2(1.2 + i * 0.4), 1.0], [r2(1.2 + i * 0.4), 1.45], s.vedika, "good")),
    text([2.8, 1.0], "vedika", "s", s.vedika, "good"),
    line([0.45, 1.0], [0.45, 2.0], s.torana, "bad"),
    line([0.9, 1.0], [0.9, 2.0], s.torana, "bad"),
    ...[1.55, 1.75, 1.95].map((y) => line([0.25, y], [1.1, y], s.torana, "bad")),
    text([0.68, 2.0], "torana", "n", s.torana, "bad"),
    // Plan, right.
    circle([7.7, 2.2], 0.95, s.anda),
    frame([7.7, 2.2], 0.3, 0.3, s.top),
    circle([7.7, 2.2], 1.3, s.path, "muted", true),
    circle([7.7, 2.2], 1.6, s.vedika, "good"),
    ...([[7.7, 3.8], [7.7, 0.6], [9.3, 2.2], [6.1, 2.2]] as Pt[]).map((p) => frame(p, 0.36, 0.36, s.torana, "bad")),
    arrow([7.35, 3.45], [8.05, 3.45], s.path, "accent"),
    text([7.7, 4.0], "pradakshina path", "n", s.path),
    note([7.7, 0.42], "seen from above"),
  ]);

/** "The parts of a stupa": one part per point, in elevation and seen from above. */
export const stupaParts = stupa(
  "A stupa drawn from the side and from above: relics in a small box at its centre; the solid dome, the anda; on top the harmika, with a mast carrying the chhatri; a railing, the vedika, round it; carved gateways, the toranas, at the four directions; and the pradakshina path between railing and dome, walked clockwise",
  { relic: 1, anda: 2, top: 3, vedika: 4, torana: 5, path: 6 },
);

/** Worked example: the parts in the order she meets them. */
export const stupaWorked = stupa(
  "A stupa drawn from the side and from above, its parts in the order of the steps: the torana gateways; the vedika railing; the pradakshina path, walked clockwise; then the anda over the relics, with the harmika and the chhatri on top",
  { torana: 1, vedika: 2, path: 3, anda: 4, relic: 4, top: 4 },
);

/** "Sanchi, Bharhut and Amaravati". */
export const stupaSites: Figure = indiaFigure(
  "A map of central India: Sanchi, near Bhopal, and Bharhut in Madhya Pradesh; Amaravati in Andhra Pradesh",
  [place(77.74, 23.48, "Sanchi", "w", 1), place(80.92, 24.45, "Bharhut", "e", 5), place(80.36, 16.57, "Amaravati", "e", 6)],
  { lon: [72, 86], lat: [14, 27] },
);

/** "Showing the Buddha": the symbols that stood for him. */
export const buddhaSymbols: Figure = diagram(
  "Symbols that stood for the Buddha: an empty seat for his meditation, a tree for his enlightenment, a wheel for his first sermon at Sarnath, and a stupa for his mahaparinibbana",
  [0, 4.8],
  [
    text([5, 4.3], "No human figure: symbols instead", "n"),
    frame([1.5, 3.8], 1.0, 0.45, 3),
    text([2.6, 3.8], "empty seat: his meditation", "e", 3),
    circle([1.5, 2.95], 0.32, 3, "good"),
    line([1.5, 2.63], [1.5, 2.4], 3, "good"),
    text([2.6, 2.8], "tree: his enlightenment", "e", 3),
    circle([1.5, 1.8], 0.38, 4),
    line([1.12, 1.8], [1.88, 1.8], 4, "accent"),
    line([1.5, 1.42], [1.5, 2.18], 4, "accent"),
    line([1.23, 1.53], [1.77, 2.07], 4, "accent"),
    line([1.23, 2.07], [1.77, 1.53], 4, "accent"),
    text([2.6, 1.8], "wheel: first sermon at Sarnath", "e", 4),
    area(arcPts(1.5, 0.55, 0.45, 0, 180, 12), 4),
    frame([1.5, 1.08], 0.2, 0.16, 4),
    text([2.6, 0.8], "stupa: his mahaparinibbana", "e", 4),
  ],
);

/** "Schools of sculpture": three schools and their stones. */
export const sculptureSchools: Figure = indiaFigure(
  "A map of India with three schools of sculpture: Gandhara in the north-west, in grey schist; Mathura, in spotted red sandstone; Amaravati in the Krishna valley, in pale limestone",
  [
    place(71.58, 34.01, "Gandhara", "w", 2),
    note(geo(71.0, 32.9), "grey schist", 3, "w"),
    place(77.67, 27.49, "Mathura", "e", 4),
    note(geo(77.67, 26.4), "red sandstone", 4, "e"),
    place(80.36, 16.57, "Amaravati", "e", 6),
    note(geo(80.36, 15.5), "pale limestone", 6, "e"),
  ],
  { lon: [64, 88], lat: [14, 37] },
);

/** "Rock-cut caves": a chaitya and a vihara, in plan. */
export const cavePlans: Figure = diagram(
  "Plans of two rock-cut caves: a chaitya, a long prayer hall with rows of pillars and a small stupa at its rounded far end; and a vihara, a central hall ringed by small cells where monks lived",
  [0.1, 5.2],
  [
    area([[1.2, 0.9], [3.2, 0.9], ...arcPts(2.2, 3.4, 1.0, 0, 180, 16), [1.2, 0.9]], undefined, "muted"),
    ...[1.3, 1.8, 2.3, 2.8, 3.3].flatMap((y): FigureElement[] => [
      { kind: "point", at: [1.55, y], tone: "accent" },
      { kind: "point", at: [2.85, y], tone: "accent" },
    ]),
    circle([2.2, 3.55], 0.38, undefined, "good"),
    text([2.2, 4.4], "stupa at the far end", "n", undefined, "good"),
    text([2.2, 0.9], "chaitya: prayer hall", "s"),
    box([7.3, 2.5], 2.6, "hall", undefined, "muted", 2.6),
    ...[1.6, 2.5, 3.4].flatMap((y) => [frame([5.55, y], 0.6, 0.6, undefined, "good"), frame([9.05, y], 0.6, 0.6, undefined, "good")]),
    ...[6.4, 7.3, 8.2].map((x) => frame([x, 4.25], 0.6, 0.6, undefined, "good")),
    text([7.3, 4.6], "cells for monks", "n", undefined, "good"),
    text([7.3, 1.2], "vihara: monastery", "s"),
  ],
);

/** "Ajanta, Ellora and Elephanta". */
export const maharashtraCaves: Figure = indiaFigure(
  "A map of Maharashtra: Ajanta, Buddhist caves with paintings; Ellora, with Buddhist, Hindu and Jain caves and the Kailasa temple; Elephanta, an island near Mumbai",
  [place(75.7, 20.55, "Ajanta", "e", 1), place(75.18, 20.03, "Ellora", "w", 3), place(72.93, 18.96, "Elephanta", "w", 6)],
  { lon: [71.3, 77.5], lat: [18.2, 21.3] },
);

/** "The first Hindu temples": garbhagriha, shikhara, mandapa. */
export const templeParts: Figure = diagram(
  "A temple from the side: the garbhagriha, a small room for the main image; the shikhara, a tower rising above it; and the mandapa, a hall in front where people gathered",
  [0.2, 5.0],
  [
    line([1.2, 0.6], [8.6, 0.6]),
    box([6.8, 1.5], 2.6, "garbhagriha", 1, "good", 1.8),
    area([[5.5, 2.4], [5.6, 3.2], [5.9, 3.9], [6.4, 4.4], [6.8, 4.55], [7.2, 4.4], [7.7, 3.9], [8.0, 3.2], [8.1, 2.4]], 2, undefined, "shikhara"),
    box([3.65, 1.2], 3.7, "mandapa (hall)", 2, undefined, 1.2),
  ],
);

/** "Nagara and Dravida": the two towers. */
export const templeStyles: Figure = diagram(
  "Two temple styles: Nagara, in the north, with a curved shikhara tapering to the top; Dravida, in the south, with a tower rising in stepped storeys like a pyramid",
  [0.0, 4.4],
  [
    frame([2.6, 1.0], 2.4, 0.8),
    area([[1.6, 1.4], [1.7, 2.3], [1.95, 3.1], [2.3, 3.6], [2.6, 3.75], [2.9, 3.6], [3.25, 3.1], [3.5, 2.3], [3.6, 1.4]]),
    text([2.6, 3.8], "curved shikhara", "n", 3),
    text([2.6, 0.6], "Nagara: north", "s", 2),
    frame([7.4, 1.0], 2.4, 0.8),
    frame([7.4, 1.65], 2.0, 0.5, undefined, "good"),
    frame([7.4, 2.15], 1.6, 0.5, undefined, "good"),
    frame([7.4, 2.65], 1.2, 0.5, undefined, "good"),
    frame([7.4, 3.15], 0.8, 0.5, undefined, "good"),
    text([7.4, 3.45], "stepped storeys", "n", 4, "good"),
    text([7.4, 0.6], "Dravida: south", "s", 4, "good"),
  ],
);

// =====================================================================================================
// C09 Sources of ancient Indian history
// =====================================================================================================

/** Idea slide: three kinds of sources. */
export const sourcesTree: Figure = diagram(
  "Sources branch into three kinds: texts, copied by hand; inscriptions, cut in stone or metal; and coins, which show rulers, metals and trade",
  [0.1, 4.1],
  [
    box([5, 3.6], 2.6, "Sources", 1),
    box([1.5, 1.9], 2.6, "Texts", 2),
    box([5.0, 1.9], 3.0, "Inscriptions", 3),
    box([8.3, 1.9], 2.6, "Coins", 4),
    line([4.0, 3.22], [2.0, 2.28], 2),
    line([5.0, 3.22], [5.0, 2.28], 3),
    line([6.0, 3.22], [7.8, 2.28], 4),
    note([1.5, 1.52], "copied by hand", 2),
    note([5.0, 1.52], "cut in stone", 3),
    note([5.0, 0.95], "or metal", 3),
    note([8.3, 1.52], "rulers, metals", 4),
    note([8.3, 0.95], "and trade", 4),
  ],
);

/** "Manuscripts and inscriptions". */
export const manuscriptInscription: Figure = diagram(
  "Two columns: a manuscript, written by hand on palm leaf or birch bark, whose copies differ; an inscription, on stone, rock or metal, with land grants on copper plates, read by epigraphists",
  [1.6, 4.5],
  [
    box([2.5, 4.0], 3.6, "Manuscript", 1),
    note([2.5, 3.55], "written by hand", 1),
    note([2.5, 2.95], "palm leaf, birch bark", 2),
    note([2.5, 2.35], "copies differ", 3),
    box([7.5, 4.0], 3.6, "Inscription", 4, "good"),
    note([7.5, 3.55], "stone, rock or metal", 4),
    note([7.5, 2.95], "land grants on copper", 5),
    note([7.5, 2.35], "read by epigraphists", 6),
  ],
);

/** "Reading the old scripts": Brahmi left to right, Kharosthi right to left. */
export const scriptDirections: Figure = diagram(
  "The earliest inscriptions are mostly in Prakrit. Brahmi, used across most of India, is written left to right; Kharosthi, in the north-west, right to left. James Prinsep deciphered both in the 1830s",
  [0.0, 4.8],
  [
    text([5, 4.2], "Earliest inscriptions: mostly Prakrit", "n", 1),
    box([1.6, 3.4], 2.6, "Brahmi", 2),
    arrow([3.4, 3.4], [8.6, 3.4], 3, "accent"),
    text([6.0, 3.5], "left to right", "n", 3),
    note([6.0, 3.3], "most of India", 2),
    box([1.6, 1.8], 2.6, "Kharosthi", 2, "good"),
    arrow([8.6, 1.8], [3.4, 1.8], 3, "good"),
    text([6.0, 1.9], "right to left", "n", 3, "good"),
    note([6.0, 1.7], "the north-west", 2),
    text([5, 0.75], "1830s: James Prinsep deciphers both", "s", 4),
  ],
);

/** "Coins and numismatics". */
export const coinsSources = coins(
  "Coins in order: punch-marked, with symbols and no ruler's name; Indo-Greek, the first with rulers' names and images; Kushana, the first gold coins, close to Roman weight; Gupta, fine gold coins",
  { punch: 2, punchNote: 3, ig: 4, kushana: 5, kushanaNote: 5, gupta: 6 },
);

/** "Sacred texts and epics". */
export const sacredTexts: Figure = diagram(
  "A table of sacred texts: the Vedas, passed on orally for centuries; the Ramayana, by tradition Valmiki's; the Mahabharata, by tradition Vyasa's, over 100,000 verses; the Puranas, eighteen major ones; the Tripitakas and Jatakas, Buddhist; the Agamas, Jain",
  [0.2, 4.8],
  [
    box([2.4, 4.4], 4.4, "Vedas", 1, undefined, 0.6),
    note([4.8, 4.4], "oral for centuries", 1, "e"),
    box([2.4, 3.65], 4.4, "Ramayana", 2, undefined, 0.6),
    note([4.8, 3.65], "Valmiki, by tradition", 2, "e"),
    box([2.4, 2.9], 4.4, "Mahabharata", 2, undefined, 0.6),
    note([4.8, 2.9], "Vyasa; 100,000+ verses", 3, "e"),
    box([2.4, 2.15], 4.4, "Puranas", 4, undefined, 0.6),
    note([4.8, 2.15], "eighteen major ones", 4, "e"),
    box([2.4, 1.4], 4.4, "Tripitakas, Jatakas", 5, "good", 0.6),
    note([4.8, 1.4], "Buddhist", 5, "e"),
    box([2.4, 0.65], 4.4, "Agamas", 5, "good", 0.6),
    note([4.8, 0.65], "Jain", 5, "e"),
  ],
);

/** "Law books and the critical edition": how the critical edition was made. */
export const criticalEdition: Figure = diagram(
  "How the critical edition of the Mahabharata was made: begun in 1919 by V. S. Sukthankar; many manuscripts compared; the verses common to most kept; finished in 1966 at the Bhandarkar Oriental Research Institute, Pune",
  [0.1, 4.4],
  chain(
    [
      { label: "1919: V. S. Sukthankar begins" },
      { label: "compare many manuscripts" },
      { label: "keep verses common to most" },
      { label: "critical edition, 1966 (Pune)", tone: "good" },
    ],
    8.0,
    3.9,
  ),
);

/** "Treatises on grammar, yoga, statecraft". */
export const treatisesTable: Figure = diagram(
  "A table of treatises: the Ashtadhyayi, by Panini, on grammar; the Yoga Sutras, credited to Patanjali, on yoga; the Arthashastra, credited to Kautilya, on statecraft, found by R. Shamasastry in 1905",
  [0.1, 4.3],
  [
    note([2.0, 3.6], "treatise", undefined, "n"),
    note([5.4, 3.6], "by", undefined, "n"),
    note([8.3, 3.6], "on", undefined, "n"),
    box([2.0, 3.0], 3.6, "Ashtadhyayi", 2),
    box([5.4, 3.0], 2.8, "Panini", 2),
    box([8.3, 3.0], 2.6, "grammar", 2),
    box([2.0, 2.1], 3.6, "Yoga Sutras", 3),
    box([5.4, 2.1], 2.8, "Patanjali", 3),
    box([8.3, 2.1], 2.6, "yoga", 3),
    box([2.0, 1.2], 3.6, "Arthashastra", 4, "good"),
    box([5.4, 1.2], 2.8, "Kautilya", 5, "good"),
    box([8.3, 1.2], 2.6, "statecraft", 4, "good"),
    note([5, 0.75], "manuscript found by R. Shamasastry, 1905", 6),
  ],
);

/** "Plays, poems and biographies": authors and works. */
export const playsTable: Figure = diagram(
  "Authors and works: Kalidasa, Shakuntalam and Meghaduta; Shudraka, the Mricchakatika; Vishakhadatta, the Mudrarakshasa; Banabhatta, the Harshacharita; Ashvaghosha, the Buddhacharita",
  [0.3, 4.4],
  [
    ...(
      [
        ["Kalidasa", "Shakuntalam, Meghaduta"],
        ["Shudraka", "Mricchakatika"],
        ["Vishakhadatta", "Mudrarakshasa"],
        ["Banabhatta", "Harshacharita"],
        ["Ashvaghosha", "Buddhacharita"],
      ] as const
    ).flatMap(([who, what], i): FigureElement[] => [
      box([1.9, r2(4.0 - i * 0.8)], 3.4, who, i + 1, undefined, 0.6),
      text([3.8, r2(4.0 - i * 0.8)], what, "e", i + 1),
    ]),
  ],
);

/** "Accounts by foreigners". */
export const foreignAccounts: Figure = diagram(
  "Foreign accounts: Megasthenes, a Greek, the Indica; Pliny the Elder, a Roman, the Natural History; an unknown Greek sailor, the Periplus, which names Barygaza, today's Bharuch; the Chinese pilgrims Faxian and Xuanzang, their travels",
  [0.4, 4.3],
  [
    box([3.1, 3.8], 5.8, "Megasthenes (Greek)", 1, undefined, 0.6),
    text([6.2, 3.8], "Indica", "e", 1),
    box([3.1, 3.0], 5.8, "Pliny the Elder (Roman)", 2, undefined, 0.6),
    text([6.2, 3.0], "Natural History", "e", 2),
    box([3.1, 2.2], 5.8, "an unknown Greek sailor", 3, undefined, 0.6),
    text([6.2, 2.2], "Periplus", "e", 3),
    note([6.2, 1.7], "Barygaza = Bharuch", 4, "e"),
    box([3.1, 1.0], 5.8, "Faxian, Xuanzang (Chinese)", 5, "good", 0.6),
    text([6.2, 1.0], "their travels", "e", 5),
  ],
);

/** Worked example: four sources sorted into three kinds. */
export const sourcesSort: Figure = diagram(
  "Three columns: texts by Indians, the Harshacharita and the Mudrarakshasa; inscriptions, Rudradaman's at Junagadh; foreign accounts, the Periplus",
  [0.9, 3.3],
  [
    box([1.5, 2.8], 2.6, "Texts"),
    box([4.6, 2.8], 3.0, "Inscriptions"),
    box([8.1, 2.8], 3.7, "Foreign accounts"),
    text([1.5, 2.4], "Harshacharita", "s", 1),
    text([1.5, 1.8], "Mudrarakshasa", "s", 2),
    text([4.6, 2.4], "Junagadh rock", "s", 3),
    text([8.1, 2.4], "Periplus", "s", 4),
  ],
);
