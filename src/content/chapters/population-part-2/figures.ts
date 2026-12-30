import type { FigureElement } from "../../types.ts";
import { columns } from "../../../figures/data.ts";
import { arrow, bars, box, fig, line, table, tag, text } from "../../../figures/draw.ts";
import { card, crowd, houses } from "../../../figures/geography.ts";
import { geo, indiaFigure } from "../../../figures/maps/india.ts";

/**
 * Population: Part 2 drawings, after Balbharati Std XII Geography, Ch. 2. Tables 2.1 and 2.3 and Fig. 2.3 are the
 * book's own figures. Pyramids are outlines of the book's three types, not data.
 */

// ---------------------------------------------------------------- C01 Population pyramids

/** Bars from a middle line, youngest at the base: `ws` are half-widths in units, males left, females right. */
const pyramid = (cx: number, y0: number, ws: number[], h: number, o: { step?: number; from?: number; to?: number; tones?: FigureElement["tone"][] } = {}): FigureElement[] =>
  ws.flatMap((w, i) => {
    const y = y0 + (i + 0.5) * h, look = { step: o.step, tone: o.tones?.[i] };
    return [box([cx - w / 2 - 0.03, y], w, h * 0.86, undefined, { ...look, tone: look.tone ?? "accent" }), box([cx + w / 2 + 0.03, y], w, h * 0.86, undefined, { ...look, tone: look.tone ?? "good" })];
  });
const EXPANSIVE = [2, 1.6, 1.25, 0.95, 0.65, 0.4, 0.18];
const CONSTRICTIVE = [0.75, 0.9, 1.1, 1.35, 1.4, 1.1, 0.7];
const STATIONARY = [1.15, 1.15, 1.15, 1.12, 1.1, 0.95, 0.6];
export const pyramidParts = fig(
  "A population pyramid of seven bars either side of a middle line, wide at the base and narrow at the top. Males are on the left and females on the right; the base is marked children and the top old people",
  6.2,
  pyramid(5, 0.9, EXPANSIVE.map((w) => w * 1.4), 0.62, { step: 1 }),
  text([2.6, 5.3], "males", { step: 2, tone: "accent" }), text([7.4, 5.3], "females", { step: 2, tone: "good" }),
  text([1.1, 1.2], "children", { step: 3 }), text([5, 5.6], "old people", { step: 3 }), text([5, 0.4], "length of a bar = number of people", { step: 4, tone: "muted" }),
);
export const threePyramids = fig(
  "Three pyramids side by side. Expansive: a wide base and a narrow top. Constrictive: a narrow base, wider in the middle and upper bars. Stationary: bars of nearly equal length up to old age",
  5.4,
  pyramid(1.9, 1, EXPANSIVE.map((w) => w * 0.75), 0.55, { step: 1 }), text([1.75, 0.45], "expansive", { step: 1 }),
  pyramid(5.2, 1, CONSTRICTIVE, 0.55, { step: 3 }), text([5.2, 0.45], "constrictive", { step: 3 }),
  pyramid(8.5, 1, STATIONARY, 0.55, { step: 5 }), text([8.5, 0.45], "stationary", { step: 5 }),
);
export const ageBands = fig(
  "A pyramid with its bars in three colours: the lowest two, ages 0 to 14, and the top one, 60 and above, are dependent; the four between, ages 15 to 59, are the working ages",
  6,
  pyramid(3.6, 0.8, [2.4, 2.1, 1.9, 1.6, 1.3, 1, 0.8], 0.65, { tones: ["bad", "bad", "good", "good", "good", "good", "bad"] }),
  text([6.5, 1.5], "0 to 14: children", { step: 1, tone: "bad", left: true }), text([6.5, 3.3], "15 to 59: workers", { step: 2, tone: "good", left: true }), text([6.5, 5], "60 and above", { step: 3, tone: "bad", left: true }),
);
export const pyramidWorked = fig(
  "One pyramid, narrow at the base and wide in its upper bars, with the base marked few births and the top marked many old people",
  5.6,
  pyramid(4, 0.8, CONSTRICTIVE.map((w) => w * 1.5), 0.62), text([6.6, 1.1], "few births", { step: 1, left: true, tone: "bad" }), text([6.6, 4.7], "many old people", { step: 2, left: true, tone: "bad" }),
);
export const quizPyramid = fig("A pyramid with a very wide base, each higher bar shorter than the one below, and a pointed top", 4.6, pyramid(5, 0.3, EXPANSIVE.map((w) => w * 1.4), 0.58));

// ---------------------------------------------------------------- C02 Sex ratio and literacy

export const sexRatioIdea = fig(
  "Two rows of squares. The upper row stands for 1,000 males; the lower row, a little shorter, for 943 females, India's figure in Census 2011",
  4,
  bars([["males", 1000, { tone: "accent", step: 1 }, "1,000"], ["females", 943, { tone: "good", step: 2 }, "943"]], { top: 2.9, row: 1.1, length: 6 }),
  text([5, 0.7], "India, Census 2011", { step: 3 }),
);
export const ratioLine = fig(
  "Bars of females per 1,000 males: Latvia and Estonia about 1,162, world average 990, Saudi Arabia 667. A dashed line marks 1,000, where males and females are equal",
  5.4,
  bars([["Latvia", 1162, { tone: "good", step: 3 }, "1,162"], ["World", 990, { tone: "accent", step: 2 }, "990"], ["S. Arabia", 667, { tone: "bad", step: 4 }, "667"]], { top: 4.4, row: 1.1, left: 2.1, length: 6 }),
  line([2.1 + (6 * 1000) / 1162, 1.5], [2.1 + (6 * 1000) / 1162, 5], { step: 1, dashed: true, tone: "muted" }), text([6.9, 1], "1,000: equal numbers", { step: 1 }),
);
export const literacyTest = fig(
  "A row of three boxes, read, write, calculate, joined to a box marked literate; above them the rule, over seven years of age, with understanding",
  4.2,
  text([5, 3.7], "age above 7, with understanding", { step: 1 }), ...["read", "write", "calculate"].flatMap((t, i) => [box([1.8 + i * 3.2, 2.6], 2.5, 0.85, t, { step: 2 }), arrow([1.8 + i * 3.2, 2.1], [4.2 + i * 0.8, 1.4], { step: 2 })]), box([5, 0.9], 2.6, 0.9, "literate", { step: 2, tone: "good" }),
);
const LIT: [string, number, number][] = [["Central Asia", 100, 100], ["E, SE Asia", 97, 94], ["World", 90, 83], ["S. Asia", 80, 63], ["Sub-Sah. Africa", 72, 57]];
export const literacyBars = fig(
  "Paired bars of adult literacy in 2016, males then females, in per cent: Central Asia 100 and 100, Eastern and South-Eastern Asia 97 and 94, world 90 and 83, Southern Asia 80 and 63, Sub-Saharan Africa 72 and 57",
  7,
  box([4.4, 6.6], 0.4, 0.34, undefined, { tone: "accent" }), text([4.75, 6.6], "men", { left: true }), box([6.8, 6.6], 0.4, 0.34, undefined, { tone: "good" }), text([7.15, 6.6], "women", { left: true }),
  LIT.flatMap(([n, m, f], i) => {
    const y = 5.6 - i * 1.15, step = i < 1 ? 2 : i < 3 ? 1 : 3;
    return [text([1.65, y], n, { step }), box([3.5 + m / 40, y + 0.2], m / 20, 0.34, undefined, { step, tone: "accent" }), text([3.6 + m / 20, y + 0.2], String(m), { step, left: true }), box([3.5 + f / 40, y - 0.2], f / 20, 0.34, undefined, { step, tone: "good" }), text([3.6 + f / 20, y - 0.2], String(f), { step, left: true })];
  }),
);
export const keralaMumbai = fig(
  "The working for a town of 60,000 males and 54,000 females: 54,000 divided by 60,000 is 0.9, times 1,000 is 900 females per 1,000 males, shown as two bars",
  3.8,
  bars([["males", 1000, { tone: "accent", step: 1 }, "60,000"], ["females", 900, { tone: "good", step: 1 }, "54,000"]], { top: 2.9, row: 1, length: 5.6 }), text([5, 0.8], "900 females per 1,000 males", { step: 2, tone: "good" }),
);

// ---------------------------------------------------------------- C03 Demographic dividend

export const dependency = fig(
  "Two rows of small people. Above, two workers support four dependants. Below, four workers support two dependants, with the surplus marked savings",
  4.8,
  text([1.3, 3.6], "before", { step: 1 }), ...[0, 1].map((i) => box([2.8 + i * 0.8, 3.6], 0.6, 0.9, undefined, { step: 1, tone: "good" })), ...[0, 1, 2, 3].map((i) => box([5.6 + i * 0.8, 3.5], 0.6, 0.6, undefined, { step: 1, tone: "bad" })),
  text([1.3, 1.6], "later", { step: 2 }), ...[0, 1, 2, 3].map((i) => box([2.8 + i * 0.8, 1.6], 0.6, 0.9, undefined, { step: 2, tone: "good" })), ...[0, 1].map((i) => box([7.2 + i * 0.8, 1.5], 0.6, 0.6, undefined, { step: 2, tone: "bad" })),
  text([4, 4.5], "workers", { tone: "good" }), text([7.4, 4.5], "dependants", { tone: "bad" }), text([5, 0.5], "fewer to feed: money left to invest", { step: 3 }),
);
export const dividendChain = fig(
  "A chain of four boxes from top to bottom: fewer births, fewer children to support, more workers for each dependant, savings and growth",
  6,
  ["fewer births", "fewer children to support", "more workers per dependant", "savings, growth in income"].flatMap((t, i) => [
    box([5, 5.4 - i * 1.5], 6.6, 0.9, t, { step: i + 1, tone: i === 3 ? "good" : undefined }), ...(i ? [arrow([5, 6.4 - i * 1.5], [5, 5.9 - i * 1.5], { step: i + 1 })] : []),
  ]),
);
export const indiaDividend = fig(
  "Columns of the share of India's people of working age, by decade: 2001 to 2010 57.1 per cent, 2011 to 2020 60.5, 2021 to 2030 64.4 projected, 2031 to 2040 63.2 projected. The third column is the tallest",
  5.6,
  columns([57.1, 60.5, 64.4, 63.2], { at: [1, 1], w: 8, h: 3.3, max: 66, gap: 0.5, names: ["2001-10", "2011-20", "2021-30", "2031-40"], values: true, step: [1, 1, 2, 3], tone: ["muted", "muted", "good", "accent"] }),
  text([5, 5.2], "working-age share of the people, %"),
);
export const dividendUses = fig(
  "Four boxes round the word dividend: savings, schooling, women at work, income per head",
  5,
  box([5, 2.5], 3, 0.95, "dividend", { tone: "good" }),
  ...([["savings grow", 2.2, 4.2], ["better schooling", 7.6, 4.2], ["women at work", 2.2, 0.8], ["income per head", 7.6, 0.8]] as [string, number, number][]).flatMap(([t, x, y], i) => [tag([x, y], t, { step: i + 1 }), arrow([x < 5 ? 4.2 : 5.8, y > 2.5 ? 3.05 : 1.95], [x < 5 ? 3 : 7, y > 2.5 ? 3.7 : 1.3], { step: i + 1 })]),
);
export const dividendWorked = fig(
  "Two rows of 10 boxes for country A and country B. A has 6 green working boxes and 4 red dependent ones; B has 5 of each. Ratios: A 1.5 to 1, B 1 to 1",
  4,
  ...[["A", 6, 2.9, 1], ["B", 5, 1.5, 2]].flatMap(([n, w, y, s]) => [text([0.7, y as number], n as string, { step: s as number }), ...Array.from({ length: 10 }, (_, i) => box([1.6 + i * 0.6, y as number], 0.5, 0.8, undefined, { step: s as number, tone: i < (w as number) ? "good" : "bad" })), text([7.7, y as number], n === "A" ? "1.5 : 1" : "1 : 1", { left: true, step: s as number })]),
  text([5, 0.4], "green: working, red: dependent"),
);

// ---------------------------------------------------------------- C04 Occupations and rural-urban composition

export const ladder = fig(
  "Four steps rising to the right: primary, secondary, tertiary, quaternary, with an arrow along them marked development",
  4.8,
  ...["primary", "secondary", "tertiary", "quaternary"].flatMap((t, i) => [box([1.4 + i * 2.4, 0.6 + (0.5 + i * 0.75) / 2], 2.3, 0.5 + i * 0.75, undefined, { step: i + 1, tone: i === 0 ? "muted" : i === 3 ? "good" : "accent" }), text([1.4 + i * 2.4, 1.55 + i * 0.75], t, { step: i + 1 })]),
  arrow([0.6, 3], [5.6, 4.5], { step: 4 }), text([2, 4.2], "development", { step: 4 }),
);
const JOBS: [string, number, number, number][] = [["1901", 71.9, 12.5, 15.6], ["1951", 72.7, 10, 17.3], ["1991", 67.4, 12.1, 20.5], ["2011", 48.96, 23.52, 27.52]];
export const indiaJobs = fig(
  "Stacked columns of India's workers by sector. Primary, secondary and tertiary in per cent: 1901 71.9, 12.5, 15.6; 1951 72.7, 10, 17.3; 1991 67.4, 12.1, 20.5; 2011 49, 23.5, 27.5",
  6.4,
  JOBS.flatMap(([y, p, s, t], i) => {
    const x = 1.5 + i * 1.75, h = (v: number) => v / 22, step = i < 2 ? 1 : i === 2 ? 2 : 3;
    return [box([x, 0.9 + h(p) / 2], 1.3, h(p), String(Math.round(p)), { step, tone: "good" }), box([x, 0.9 + h(p) + h(s) / 2], 1.3, h(s), String(Math.round(s)), { step, tone: "muted" }), box([x, 0.9 + h(p + s) + h(t) / 2], 1.3, h(t), String(Math.round(t)), { step, tone: "accent" }), text([x, 0.45], y, { step })];
  }),
  text([7.8, 1.8], "primary", { left: true, tone: "good" }), text([7.8, 3.6], "secondary", { left: true, tone: "muted" }), text([7.8, 4.9], "tertiary", { left: true, tone: "accent" }), text([4.2, 6], "India's workers, %"),
);
export const ruralUrban = fig(
  "Two halves. Left, a few houses among fields, marked rural, mostly primary work. Right, rows of close-set houses and tall buildings, marked urban, mostly other work",
  5,
  box([2.5, 2.8], 4.4, 2.6, undefined, { tone: "good", step: 1 }), houses([[1.2, 2], [2.6, 3], [3.7, 2.1]], { size: 0.45, step: 1 }), text([2.5, 4.6], "rural", { step: 1 }), text([2.5, 1], "farming, fishing", { step: 1 }),
  box([7.5, 2.8], 4.4, 2.6, undefined, { tone: "muted", step: 2 }), ...[5.8, 6.5, 7.2, 7.9, 8.6, 9.25].map((x, i) => box([x, 1.7 + [1, 1.6, 0.9, 1.9, 1.2, 0.8][i] / 2], 0.5, [1, 1.6, 0.9, 1.9, 1.2, 0.8][i], undefined, { step: 2, tone: "accent" })), text([7.5, 4.6], "urban", { step: 2 }), text([7.5, 1], "factories, services", { step: 2 }),
);
export const jobsWorked = fig(
  "Two stacked rows. Region X: primary 60, secondary 15, tertiary 25 per cent. Region Y: primary 4, secondary 28, tertiary 68 per cent",
  4.2,
  ...([["X", [60, 15, 25], 2.9, 1], ["Y", [4, 28, 68], 1.5, 2]] as [string, number[], number, number][]).flatMap(([n, vs, y, step]) => {
    let x = 1.3;
    return [text([0.7, y], n, { step }), ...vs.map((v, i) => { const w = v / 12; x += w; return box([x - w / 2, y], w, 0.9, v > 10 ? String(v) : undefined, { step, tone: (["good", "muted", "accent"] as const)[i] }); })];
  }),
  text([5, 3.9], "primary, secondary, tertiary (%)"), text([5, 0.6], "Y is the more developed", { step: 3 }),
);

// ---------------------------------------------------------------- C05 Migration

export const pushPull = fig(
  "Two regions joined by an arrow. The donor region on the left lists push factors: drought, few jobs, war. The recipient region on the right lists pull factors: jobs, colleges, safety",
  5,
  card(2, 4.4, 3.4, "donor region", ["drought", "few jobs", "war"], { step: 1, tone: "bad" }), card(8, 4.4, 3.6, "recipient region", ["jobs", "colleges", "safety"], { step: 2, tone: "good" }),
  arrow([3.9, 2.6], [6, 2.6], { step: 3, tone: "accent" }), text([5, 3.1], "migrants", { step: 3 }), text([2, 0.7], "push", { step: 1, tone: "bad" }), text([8, 0.7], "pull", { step: 2, tone: "good" }),
);
export const internalExternal = fig(
  "A large rectangle marked India with two points inside it joined by an arrow, marked internal; a second arrow leaves the rectangle for a box marked USA, marked external",
  4.8,
  box([3, 2.6], 5.4, 3.6, undefined, { tone: "muted" }), text([1.2, 4], "India"),
  tag([1.7, 1.6], "village", { step: 1 }), arrow([2.7, 1.8], [3.7, 2.5], { step: 1, tone: "good" }), tag([4.4, 2.8], "Mumbai", { step: 1 }), text([3.6, 1.6], "internal", { step: 1, left: true, tone: "good" }),
  arrow([5.3, 3], [7.8, 3], { step: 2, tone: "bad" }), tag([8.6, 3], "USA", { step: 2 }), text([7.2, 3.6], "external", { step: 2, tone: "bad" }),
);
export const durations = fig(
  "Three rows against time. Seasonal: short arrows out and back each year. Long-term: one long stretch away, then a return many years later. Permanent: an arrow away with no return",
  5.2,
  ...([["seasonal", 4.2, 1], ["long-term", 2.7, 3], ["permanent", 1.2, 4]] as [string, number, number][]).flatMap(([t, y, step]) => [text([1.2, y], t, { step }), line([2.5, y - 0.35], [9.7, y - 0.35], { step, tone: "muted" })]),
  ...[2.8, 4.5, 6.2, 7.9].map((x) => box([x + 0.4, 4.1], 0.9, 0.5, undefined, { step: 1, tone: "good" })), box([5.6, 2.6], 5.4, 0.5, "away for years", { step: 3, tone: "accent" }), box([6.3, 1.1], 6.8, 0.5, "away for good", { step: 4, tone: "bad" }),
);
export const reasons = fig(
  "A table of reasons for migration with an example of each. Physical: drought, flood. Economic: jobs, business. Social: marriage, education. Political: war, unrest",
  5.2,
  table(["reason", "examples"], [["physical", "drought, flood"], ["economic", "jobs, business"], ["social", "marriage, education"], ["political", "war, unrest"]], { top: 4.8, widths: [3, 5.6], steps: true }),
);
export const babanrao = fig(
  "Babanrao's move: a box marked village, drought, with an arrow to a box marked nearby city, work. Below, three labels: internal, push by drought, pull by work",
  4,
  tag([2, 3], "village: drought", { step: 2, tone: "bad" }), arrow([4, 3], [6, 3], { step: 1 }), tag([7.9, 3], "nearby city: work", { step: 3, tone: "good" }), text([5, 1.7], "same country: internal", { step: 1 }), text([5, 0.8], "physical push, economic pull", { step: 3 }),
);

// ---------------------------------------------------------------- C06 Impact of migration

export const twoTanks = fig(
  "Two tanks of dots joined by an arrow. The donor region on the left has few dots left; the recipient region on the right is crowded",
  4.6,
  box([2.4, 2.4], 3.6, 2.8, undefined, { step: 1, tone: "muted" }), crowd([0.9, 1.2], 3, 2.4, 14, { step: 1 }), text([2.4, 0.5], "donor: fewer", { step: 1 }), arrow([4.4, 2.4], [5.6, 2.4], { step: 1 }),
  box([7.6, 2.4], 3.6, 2.8, undefined, { step: 2, tone: "muted" }), crowd([6.1, 1.2], 3, 2.4, 60, { step: 2 }), text([7.6, 0.5], "recipient: more", { step: 2 }), text([5, 4.3], "after migration"),
);
export const ratioMap = indiaFigure(
  "A map of India's west coast and south marking females per 1,000 males in Census 2011: Kerala 1,084, Mumbai 832 and Pune 948",
  [
    { kind: "point", at: geo(76.3, 10.3), label: "Kerala 1,084", labelAt: "w", tone: "good", step: 1 },
    { kind: "point", at: geo(72.88, 19.08), label: "Mumbai 832", labelAt: "w", tone: "bad", step: 3 },
    { kind: "point", at: geo(73.86, 18.52), label: "Pune 948", labelAt: "e", tone: "bad", step: 3 },
  ],
  { lon: [62, 88], lat: [7, 24] },
);
export const donorRecipient = fig(
  "A table comparing the two regions. People: donor falls, recipient rises. Workers: donor few left, recipient many. Sex ratio: donor high, recipient low. Services: donor unused, recipient strained",
  5.2,
  table(["", "donor", "recipient"], [["people", "fall", "rise"], ["workers", "few left", "many"], ["sex ratio", "high", "low"], ["services", "unused", "strained"]], { top: 4.8, widths: [2.4, 3.2, 3.2], steps: true, tones: [undefined, "accent", "bad"] }),
);
export const cityEffects = fig(
  "Two cards about a recipient city. Strains: housing and slums, water and transport, farmland lost. Gains: new ideas, research, new technology",
  4.6,
  card(2.6, 4, 4.2, "strains", ["housing short, slums", "water, transport", "farmland built over"], { tone: "bad", steps: [1, 2, 3] }), card(7.4, 4, 4.2, "gains", ["workers", "new ideas, research", "economic growth"], { tone: "good", steps: [4, 5, 5] }),
);
export const twoPyramids = fig(
  "Two pyramids. The donor's has a gap among young working men, on its left side. The recipient's bulges among working ages, more on the male side",
  5.2,
  ...[1.3, 1.25, 0.6, 0.55, 0.9, 0.7].map((w, i) => box([2.5 - w / 2 - 0.03, 1.2 + i * 0.6], w, 0.5, undefined, { tone: i === 2 || i === 3 ? "bad" : "accent", step: 1 })), ...[1.3, 1.25, 1.2, 1.15, 0.95, 0.8].map((w, i) => box([2.5 + w / 2 + 0.03, 1.2 + i * 0.6], w, 0.5, undefined, { tone: "good", step: 1 })), text([2.5, 0.45], "donor", { step: 1 }),
  ...[0.9, 0.95, 2, 1.9, 1, 0.5].map((w, i) => box([7.6 - w / 2 - 0.03, 1.2 + i * 0.6], w, 0.5, undefined, { tone: i === 2 || i === 3 ? "bad" : "accent", step: 2 })), ...[0.9, 0.9, 1.4, 1.3, 0.9, 0.55].map((w, i) => box([7.6 + w / 2 + 0.03, 1.2 + i * 0.6], w, 0.5, undefined, { tone: "good", step: 2 })), text([7.6, 0.45], "recipient", { step: 2 }),
  text([5, 4.9], "men left, women right"),
);
