import type { Figure, FigureElement, Pt } from "../../types.ts";
import { BALBHARATI_XII_GEO, bookFigure } from "../../../figures/book.ts";
import { area, arrow, box, circle, fig, line, table, tag, text } from "../../../figures/draw.ts";
import { card, house, houses, smooth } from "../../../figures/geography.ts";
import { geo, indiaFigure } from "../../../figures/maps/india.ts";

/**
 * Human Settlements and Land Use drawings, after Balbharati Std XII Geography, Ch. 3. The satellite pictures of the six
 * patterns are the book's Fig. 3.2 (A patternless, B linear, C triangular, D circular, E radial, F rectangular).
 */
const book = (name: string, ratio: number, figNo: string, alt: string): Figure =>
  bookFigure({ src: `/figures/human-settlements-and-land-use/${name}.webp`, ratio, book: BALBHARATI_XII_GEO, fig: figNo, alt });

// ---------------------------------------------------------------- C01 Settlements and types

export const site = fig(
  "A cross-section of land with a river in a plain. Many houses stand on the level ground beside the river, a few on the lower slope, and none on the steep hilltop. A well is marked on the plain",
  5,
  area([[0, 0.4], ...smooth([[0, 1.5], [2, 1.5], [2.5, 1], [3, 1], [3.5, 1.5], [6, 1.6], [8.2, 4], [10, 4.3]]), [10, 0.4]], { tone: "muted" }),
  area([[2.25, 1.25], [3.25, 1.25], [3, 1], [2.5, 1]], { tone: "accent" }), text([2.75, 0.7], "river", { step: 1 }),
  houses([[0.5, 1.5], [1, 1.5], [1.5, 1.5], [4, 1.52], [4.5, 1.54], [5, 1.56]], { size: 0.45, step: 1 }), houses([[6.6, 2.05]], { size: 0.45, step: 2 }),
  text([2.6, 2.6], "water, level land", { step: 2, tone: "good" }), text([8, 4.75], "steep, dry: empty", { step: 3, tone: "bad" }),
);
const CLUSTER: Pt[] = [[0, 0], [0.42, 0.05], [0.84, 0], [0.2, 0.45], [0.62, 0.48], [1.04, 0.44], [0, 0.88], [0.42, 0.9], [0.84, 0.9]];
const shift = (pts: Pt[], dx: number, dy: number): Pt[] => pts.map(([x, y]) => [x + dx, y + dy]);
export const fourTypes = fig(
  "Four panels of houses. Compact: nine houses close together. Semi-clustered: a close group with smaller groups a little apart. Dispersed: single houses spread over the fields. Isolated: one house alone",
  8.4,
  ...([["compact", 2.5, 6.5, 1], ["semi-clustered", 7.5, 6.5, 2], ["dispersed", 2.5, 2.4, 3], ["isolated", 7.5, 2.4, 4]] as [string, number, number, number][]).flatMap(([t, x, y, step]) => [box([x, y], 4.5, 3, undefined, { step, tone: "muted" }), text([x, y - 1.85], t, { step })]),
  houses(shift(CLUSTER, 2, 5.9), { size: 0.4, step: 1 }),
  houses([...shift(CLUSTER.slice(0, 6), 5.9, 6), [8.4, 7.3], [8.85, 7.3], [8.6, 5.5], [9.05, 5.5]], { size: 0.4, step: 2 }),
  houses([[0.7, 3.2], [2, 2.4], [3.4, 3.3], [4.2, 1.8], [0.9, 1.3], [2.8, 1.2]], { size: 0.4, step: 3 }), house([7.5, 2.2], { size: 0.45, step: 4 }),
);
export const sizeLadder = fig(
  "Five circles growing in size from left to right: hamlet, village, town, city, metropolis, each larger than the last",
  4.4,
  ...([["hamlet", 0.8, 0.22], ["village", 2.3, 0.4], ["town", 4, 0.62], ["city", 6, 0.88], ["metropolis", 8.5, 1.25]] as [string, number, number][]).flatMap(([t, x, r], i) => [circle([x, 0.9 + r], r, { step: i < 2 ? 1 : 2, tone: i < 2 ? "good" : "accent" }), text([x, 0.45], t, { step: i < 2 ? 1 : 2 })]),
  arrow([0.6, 3.9], [9.4, 3.9], { step: 3 }), text([5, 4.2], "more people, more services", { step: 3 }),
);
export const typesWorked = fig(
  "Two panels. A: houses pressed together inside a wall. B: single houses far apart, each beside its own field",
  4.4,
  box([2.5, 2.5], 4.4, 3, undefined, { step: 1, tone: "muted" }), circle([2.5, 2.5], 1.25, { step: 1, tone: "bad" }), houses(shift(CLUSTER, 2, 2), { size: 0.4, step: 1 }), text([2.5, 0.6], "A: compact", { step: 1 }),
  box([7.5, 2.5], 4.4, 3, undefined, { step: 2, tone: "muted" }), ...([[6.1, 3.2], [8.6, 3.3], [7.3, 2.1], [6, 1.5], [8.9, 1.6]] as Pt[]).flatMap((p) => [box([p[0] + 0.5, p[1] + 0.2], 0.5, 0.5, undefined, { step: 2, tone: "good" }), house(p, { size: 0.4, step: 2 })]), text([7.5, 0.6], "B: dispersed", { step: 2 }),
);

// ---------------------------------------------------------------- C02 Patterns

const panel = (x: number, y: number, t: string, step?: number): FigureElement[] => [box([x, y], 3, 2.6, undefined, { step, tone: "muted" }), text([x, y - 1.65], t, { step })];
const ring = (c: Pt, r: number, n: number): Pt[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((2 * Math.PI * i) / n), c[1] - 0.15 + r * Math.sin((2 * Math.PI * i) / n)]);
export const sixPatterns = fig(
  "Six small plans of houses. Linear: along both sides of a road. Rectangular: in parallel rows. Circular: in a ring round a lake. Radial: along five roads that meet at a centre. Triangular: in the angle where two rivers join. Patternless: scattered without order",
  7.6,
  panel(1.75, 6.1, "linear", 1), line([0.3, 6.1], [3.2, 6.1], { step: 1, tone: "bad" }), houses([0.6, 1.1, 1.6, 2.1, 2.6, 3].flatMap((x): Pt[] => [[x, 6.25], [x, 5.6]]), { size: 0.32, step: 1 }),
  panel(5, 6.1, "rectangular", 2), houses([3.9, 4.45, 5, 5.55, 6.1].flatMap((x): Pt[] => [[x, 6.75], [x, 5.95], [x, 5.15]]), { size: 0.32, step: 2 }),
  panel(8.25, 6.1, "circular", 3), circle([8.25, 6.1], 0.45, { step: 3, tone: "accent" }), houses(ring([8.25, 6.1], 0.95, 10), { size: 0.32, step: 3 }),
  panel(1.75, 2.3, "radial", 4), ...[90, 162, 234, 306, 18].map((d) => line([1.75, 2.3], [1.75 + 1.15 * Math.cos((d * Math.PI) / 180), 2.3 + 1.15 * Math.sin((d * Math.PI) / 180)], { step: 4, tone: "bad" })), houses([90, 162, 234, 306, 18].flatMap((d): Pt[] => [0.5, 0.95].map((r): Pt => [1.95 + r * Math.cos((d * Math.PI) / 180), 2.1 + r * Math.sin((d * Math.PI) / 180)])), { size: 0.3, step: 4 }),
  panel(5, 2.3, "triangular", 5), line([3.7, 3.4], [5, 1.3], { step: 5, tone: "accent" }), line([6.3, 3.4], [5, 1.3], { step: 5, tone: "accent" }), houses([[4.2, 3.2], [4.7, 3.2], [5.2, 3.2], [5.7, 3.2], [4.5, 2.7], [5, 2.7], [5.5, 2.7], [4.75, 2.2], [5.25, 2.2]], { size: 0.32, step: 5 }),
  panel(8.25, 2.3, "patternless", 6), houses([[7.1, 3], [7.6, 2.6], [8, 3.1], [8.5, 2.7], [9.1, 3], [7.3, 1.9], [7.9, 1.5], [8.4, 2], [8.8, 1.4], [9.3, 2.2]], { size: 0.32, step: 6 }),
);
export const linear = book("linear", 1.742, "Fig. 3.2 B", "A satellite picture of a village strung along a straight road that runs from corner to corner, with fields on both sides");
export const circular = book("circular", 1.774, "Fig. 3.2 D", "A satellite picture of a village packed in a ring round a small green lake");
export const radial = book("radial", 1.852, "Fig. 3.2 E", "A satellite picture of a town with a round centre from which roads run out in every direction, with buildings filling the wedges between");
export const triangular = book("triangular", 1.73, "Fig. 3.2 C", "A satellite picture of a densely built point of land that narrows to a corner between two stretches of sea");
export const rectangular = book("rectangular", 1.764, "Fig. 3.2 F", "A satellite picture of a planned city whose streets cross at right angles, so the blocks form straight parallel rows");
export const patternless = book("patternless", 1.715, "Fig. 3.2 A", "A satellite picture of buildings of many sizes packed together at all angles, with crooked lanes between them");
export const typeOrPattern = fig(
  "A table of two questions. How far apart are the houses? That is the type, such as compact. What shape do they make? That is the pattern, such as linear",
  3.6,
  table(["ask", "it gives", "example"], [["how far apart?", "type", "compact"], ["what shape?", "pattern", "linear"]], { top: 3.1, widths: [3.8, 2.6, 2.8], steps: true, tones: [undefined, "good", "accent"] }),
);

// ---------------------------------------------------------------- C03 Urban functions

export const multiFunction = fig(
  "A town box in the middle with arrows from it to four functions: port, trade, factories, colleges",
  5,
  box([5, 2.5], 2.4, 1, "town", { tone: "good", step: 1 }),
  ...([["port", 1.8, 4.2], ["trade", 8.2, 4.2], ["factories", 1.8, 0.8], ["colleges", 8.2, 0.8]] as [string, number, number][]).flatMap(([t, x, y], i) => [tag([x, y], t, { step: i === 0 ? 1 : 2 }), arrow([x < 5 ? 4 : 6, y > 2.5 ? 3.05 : 1.95], [x < 5 ? 2.7 : 7.3, y > 2.5 ? 3.7 : 1.3], { step: i === 0 ? 1 : 2 })]),
);
const town = (lon: number, lat: number, label: string, labelAt: FigureElement["labelAt"], step: number, tone?: FigureElement["tone"]): FigureElement => ({ kind: "point", at: geo(lon, lat), label, labelAt, step, ...(tone && { tone }) });
export const functionMap = indiaFigure(
  "A map of India marking towns by their main function: Delhi administrative, Varanasi religious, Kota educational, Jamshedpur industrial, Dhanbad mining, Mumbai commercial, Kandla transport and Ooty tourism",
  [
    town(77.21, 28.61, "Delhi", "n", 1, "bad"), town(86.2, 22.8, "Jamshedpur", "s", 2), town(72.88, 19.08, "Mumbai", "w", 3, "good"), town(70.22, 23.03, "Kandla", "n", 3, "good"),
    town(86.43, 23.8, "Dhanbad", "n", 4), town(75.86, 25.18, "Kota", "s", 5), town(82.97, 25.32, "Varanasi", "n", 6, "bad"), town(76.7, 11.41, "Ooty", "w", 6, "good"),
  ],
);
export const sizeClasses = fig(
  "Bars of the Census limits. Class VI below 5,000; Class IV from 10,000; Class II from 50,000; Class I one lakh and above; metropolitan city ten lakh and above; mega city one crore and above. The bars grow but are not to scale",
  5.8,
  ...([["Class VI", "below 5,000", 0.8, 1], ["Class II", "from 50,000", 1.8, 1], ["Class I", "from 1 lakh", 2.8, 2], ["metro", "from 10 lakh", 4, 3], ["mega city", "from 1 crore", 4.6, 4]] as [string, string, number, number][]).flatMap(([t, w, len, step], i) => [text([1.2, 5.2 - i], t, { step }), box([2.5 + len / 2, 5.2 - i], len, 0.55, undefined, { step, tone: i > 2 ? "bad" : "accent" }), text([2.65 + len, 5.2 - i], w, { step, left: true })]),
  text([5, 0.4], "not to scale", { tone: "muted" }),
);
export const nashikWorked = fig(
  "A box marked Nashik with an arrow to its main function, religious, and thinner arrows to industrial, educational and trade",
  4.6,
  box([1.8, 2.4], 2.6, 1, "Nashik", { step: 1, tone: "good" }), arrow([3.2, 2.4], [5.4, 3.9], { step: 1, tone: "bad" }), tag([7.3, 3.9], "religious: main", { step: 1, tone: "bad" }),
  ...["industrial", "educational", "trade"].flatMap((t, i) => [arrow([3.2, 2.3 - i * 0.1], [5.4, 2.8 - i * 1], { step: 2 }), tag([7.3, 2.8 - i * 1], t, { step: 2 })]),
);

// ---------------------------------------------------------------- C04 Rural land use

export const villageLand = fig(
  "A plan of a village's land divided into patches: forest, barren hill, pasture, orchard, crops, fallow, and houses with roads",
  6,
  ...([["forest", 1.7, 4.8, 3, 1.8, 1, "good"], ["barren hill", 4.9, 4.8, 3, 1.8, 2, "bad"], ["pasture", 8.2, 4.8, 3.2, 1.8, 3, "good"], ["crops", 2.7, 2.3, 5, 2.8, 4, "accent"], ["fallow", 6.8, 3, 2.8, 1.4, 5, "muted"], ["orchard", 6.8, 1.5, 2.8, 1.2, 4, "good"], ["houses", 9.1, 2.2, 1.6, 2.6, 6, "bad"]] as [string, number, number, number, number, number, FigureElement["tone"]][]).map(([t, x, y, w, h, step, tone]) => box([x, y], w, h, t, { step, tone })),
);
export const fallowLine = fig(
  "A line of time since the land was last sown. Up to 1 year: current fallow. From 1 to 5 years: other fallow. More than 5 years: culturable waste",
  3.8,
  line([0.5, 1.6], [9.6, 1.6], { tone: "muted" }), ...([[0.5, "sown"], [2.4, "1 year"], [6, "5 years"]] as [number, string][]).flatMap(([x, t]) => [line([x, 1.4], [x, 1.8], { tone: "muted" }), text([x + (x < 1 ? 0.2 : 0), 1], t)]),
  box([1.45, 2.5], 1.85, 0.85, "current", { step: 1, tone: "good" }), box([4.2, 2.5], 3.5, 0.85, "other fallow", { step: 2, tone: "accent" }), box([7.9, 2.5], 3.7, 0.85, "culturable waste", { step: 3, tone: "bad" }), text([5, 3.4], "time since the last crop"),
);
export const canItGrow = fig(
  "A decision chart. Can it be ploughed with today's methods? No leads to barren land. Yes: is there a crop this year? Yes leads to net sown area. No leads to fallow or culturable waste",
  5.4,
  box([3.4, 4.7], 5.6, 0.9, "can it be ploughed?", { step: 1 }), arrow([6.3, 4.7], [7.2, 4.7], { step: 1 }), text([6.75, 5.1], "no", { step: 1 }), tag([8.4, 4.7], "barren", { step: 1, tone: "bad" }), arrow([3.4, 4.2], [3.4, 3.25], { step: 2 }), text([3.8, 3.7], "yes", { step: 2 }),
  box([3.4, 2.75], 5.6, 0.9, "is a crop sown now?", { step: 2 }), arrow([6.3, 2.75], [7.2, 2.75], { step: 2 }), text([6.75, 3.15], "yes", { step: 2 }), tag([8.4, 2.75], "net sown", { step: 2, tone: "good" }), arrow([3.4, 2.25], [3.4, 1.3], { step: 3 }), text([3.8, 1.75], "no", { step: 3 }),
  box([3.4, 0.8], 6.2, 0.9, "fallow or culturable waste", { step: 3, tone: "accent" }),
);
export const fallowWorked = fig(
  "A field's record as a row of seven yearly boxes: the first green, sown; the next three grey, unsown. The three grey boxes are marked 3 years",
  3.4,
  ...Array.from({ length: 4 }, (_, i) => box([2 + i * 1.9, 2.2], 1.7, 0.9, i ? "unsown" : "crop", { step: i ? 2 : 1, tone: i ? "muted" : "good" })), line([3.1, 1.4], [8.6, 1.4], { step: 2, tone: "bad" }), text([5.8, 0.9], "3 years: between 1 and 5", { step: 3, tone: "bad" }),
);

// ---------------------------------------------------------------- C05 Urban land use and land cover

export const coverUse = fig(
  "Two rows. What covers the ground, land cover: grass, water, buildings. What people do there, land use: a park for recreation, a lake for boating, buildings as homes or offices",
  4.8,
  table(["land cover", "land use"], [["grass, trees", "recreation (a park)"], ["water", "transport (a canal)"], ["buildings", "homes or offices"]], { top: 4.3, widths: [4, 5], steps: true, tones: ["good", "accent"] }),
);
export const townPlan = fig(
  "A simple town plan. The business district is at the centre with homes around it; a factory zone lies beside the railway; a park, a college and empty housing plots lie further out",
  7,
  box([5, 3.7], 9.4, 6, undefined, { tone: "muted" }), box([5, 3.8], 2.4, 1.3, "CBD", { step: 1, tone: "bad" }), ...([[2.2, 5.4], [5, 5.4], [2.2, 3.8]] as Pt[]).map((p) => box(p, 2.5, 1.2, "homes", { step: 2, tone: "accent" })),
  line([0.4, 2.7], [9.6, 2.7], { step: 3, tone: "bad" }), text([1.4, 2.4], "railway", { step: 3 }), box([7.9, 1.7], 2.9, 1.4, "factories", { step: 3, tone: "muted" }), box([7.9, 5.4], 2.5, 1.2, "park", { step: 4, tone: "good" }), box([7.9, 3.8], 2.5, 1.2, "college", { step: 5, tone: "good" }), box([3, 1.4], 3.4, 0.9, "empty plots", { step: 6 }),
);
export const ichalkaranji07 = book("ichalkaranji-2007", 1.67, "Ch. 3 (map of 2007)", "The book's land use map of Ichalkaranji in 2007. Pink homes spread from the centre, pale pink patches of sparse building lie round them, and purple patches of scrub wasteland lie to the north and east");
export const ichalkaranji17 = book("ichalkaranji-2017", 1.648, "Ch. 3 (map of 2017)", "The same map in 2017. The pink built-up area is larger and denser, the pale sparse patches are fewer, and dark blue industrial areas have grown where there was scrub");
export const skyline = book("skyline", 1.741, "Ch. 3 (skylines)", "Three views of one city's waterfront in 1932, 1988 and 2013. In each the towers are more and taller");
export const mixedWorked = fig(
  "A building of three floors: a shop at street level, an office above it, homes on top. An arrow marks one plot, three uses",
  4.8,
  box([3.6, 1.2], 4, 1, "shop", { step: 1, tone: "good" }), box([3.6, 2.3], 4, 1, "office", { step: 1, tone: "accent" }), box([3.6, 3.4], 4, 1, "homes", { step: 1, tone: "bad" }), text([7.9, 2.9], "one building", { step: 1 }), text([7.9, 2.2], "three uses", { step: 2 }), text([3.6, 0.35], "cover: built-up", { step: 1 }),
);

// ---------------------------------------------------------------- C06 Fringe and suburbs

export const transect = fig(
  "A side view from city to village. Tall buildings at the left, lower ones next, then a mixed strip of flats, factories and fields marked rural-urban fringe, then fields and a few houses",
  4.8,
  line([0.2, 1.4], [9.8, 1.4], { tone: "muted" }), ...[[0.7, 2.6], [1.3, 2.1], [1.9, 2.8], [2.5, 1.8], [3.1, 1.3]].map(([x, h]) => box([x, 1.4 + h / 2], 0.5, h, undefined, { step: 1, tone: "accent" })), text([1.9, 0.8], "city", { step: 1 }),
  box([4.2, 1.9], 0.5, 1, undefined, { step: 3, tone: "accent" }), box([5, 1.6], 0.8, 0.4, undefined, { step: 3, tone: "good" }), box([5.8, 1.85], 0.7, 0.9, undefined, { step: 3, tone: "bad" }), box([6.5, 1.6], 0.5, 0.4, undefined, { step: 3, tone: "good" }), text([5.3, 0.8], "fringe", { step: 3, tone: "bad" }),
  box([8.5, 1.6], 2.5, 0.4, undefined, { step: 2, tone: "good" }), houses([[7.8, 1.8], [9.1, 1.8]], { size: 0.45, step: 2 }), text([8.5, 0.8], "village", { step: 2 }), text([5.3, 3.4], "a mixture of both", { step: 3 }),
);
export const sprawl = fig(
  "Three rings round a city centre: the city of long ago, the city of today spread over a wider circle, and a dashed ring, the fringe, with an arrow outward marked sprawl",
  5.6,
  circle([4, 2.8], 0.9, { step: 1, tone: "accent" }), text([4, 2.8], "city", { step: 1 }), circle([4, 2.8], 1.7, { step: 2, tone: "bad" }), circle([4, 2.8], 2.5, { step: 2, dashed: true }), arrow([4.95, 2.8], [6.4, 2.8], { step: 2, tone: "bad" }),
  text([6.8, 3.4], "urban sprawl", { step: 2, left: true, tone: "bad" }), text([6.6, 1.4], "fringe moves out", { step: 3, left: true }), text([4, 0.7], "fields", { step: 3 }),
);
const mum = (lon: number, lat: number): Pt => [Math.round((lon - 72.45) * 0.945 * 11 * 100) / 100, Math.round((lat - 18.85) * 11 * 100) / 100];
export const suburbMap = fig(
  "A map drawn to scale without the coast: Mumbai at the bottom, Bhandup about 25 kilometres north-east of its old centre, Kalyan further north-east and Virar about 58 kilometres north, each joined to Mumbai by a line",
  7.6,
  ...([[72.94, 19.15], [73.13, 19.24], [72.81, 19.46]] as Pt[]).map(([a, b], i) => line(mum(72.835, 18.94), mum(a, b), { step: i ? 2 : 1, tone: "muted" })),
  { kind: "point", at: mum(72.835, 18.94), label: "Mumbai (old centre)", labelAt: "e", tone: "bad" }, { kind: "point", at: mum(72.94, 19.15), label: "Bhandup", labelAt: "w", step: 1 }, { kind: "point", at: mum(73.13, 19.24), label: "Kalyan", labelAt: "n", step: 2 }, { kind: "point", at: mum(72.81, 19.46), label: "Virar", labelAt: "e", step: 2 },
);
export const fringeProblems = fig(
  "Two cards. City side: municipal council, good services. Village side: gram panchayat, weaker services",
  3.8,
  card(2.6, 3.2, 4.2, "near the city", ["Municipal Council", "good services"], { step: 1, tone: "good" }), card(7.4, 3.2, 4.2, "far from it", ["Gram Panchayat", "weaker services"], { step: 2, tone: "bad" }),
);
export const fringeWorked = fig(
  "A plan of a village beside a highway near a city: some fields remain, some are now flats and a factory, and an arrow of daily travellers runs to the city",
  4,
  box([1.6, 2.2], 2.4, 2.4, "city", { tone: "accent" }), ...([["field", 5, 3.1, "good"], ["flats", 7.1, 3.1, "accent"], ["factory", 9, 3.1, "bad"], ["field", 5, 1.7, "good"], ["village", 7.4, 1.7, "muted"]] as [string, number, number, FigureElement["tone"]][]).map(([t, x, y, tone]) => box([x, y], 1.8, 1, t, { step: 1, tone })), arrow([4, 0.7], [2, 0.7], { step: 2, tone: "bad" }), text([4.3, 0.7], "daily travel to work", { step: 2, left: true }),
);
