import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Indian Economy: flowcharts, comparison tables and to-scale plan timelines, every fact from the
 * lesson's own text. Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
const opt = (step?: number, tone?: Tone) => ({ ...(step && { step }), ...(tone && { tone }) });
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.75): FigureElement => ({ kind: "box", at, w, h, label, ...opt(step, tone) });
const note = (at: Pt, label: string, step?: number, labelAt: FigureElement["labelAt"] = "s"): FigureElement => ({ kind: "label", at, label, labelAt, ...opt(step, "muted") });
const title = (at: Pt, label: string, step?: number, labelAt: FigureElement["labelAt"] = "s"): FigureElement => ({ kind: "label", at, label, labelAt, ...opt(step) });
const arrow = (from: Pt, to: Pt, step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "vector", from, to, ...opt(step, tone) });
const line = (from: Pt, to: Pt, step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "segment", from, to, ...opt(step, tone) });
const fig = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });

/** A dated row on a vertical line: the year to the left of a dot, the event in a box to the right. */
const SPINE_X = 1.95;
const spineRow = (y: number, year: string, label: string, step?: number, tone?: Tone): FigureElement[] => [
  { kind: "point", at: [SPINE_X, y], label: year, labelAt: "w", ...opt(step) },
  box([6.05, y], 7.5, label, step, tone),
];

/** A to-scale bar from x0 to x1 (a plan's years), with a small gap at each end. */
const bar = (x0: number, x1: number, y: number, label: string | undefined, step?: number, tone?: Tone): FigureElement => ({
  kind: "box",
  at: [Math.round(((x0 + x1) / 2) * 1000) / 1000, y],
  w: Math.round((x1 - x0 - 0.06) * 1000) / 1000,
  h: 0.7,
  ...(label && { label }),
  ...opt(step, tone),
});
const tick = (x: number, y: number, year: number): FigureElement => note([x, y], String(year));

// ---- C01 Planning Commission and NITI Aayog ---------------------------------------------------------------

/** Idea slide: from the idea of a plan to NITI Aayog, one row per point 2 to 6. */
export const planningPath = fig(
  "A box saying a plan sets goals and how to reach them, then a vertical line of dated events: 1928 Soviet five-year plans, 1944 Bombay Plan, 1950 Planning Commission, 1951 First Five-Year Plan, 2015 NITI Aayog replaces it",
  [0.55, 7.65],
  [
    box([5, 7.0], 8.4, "A plan: goals, and how to reach them", 1, "muted"),
    line([SPINE_X, 6.1], [SPINE_X, 0.9]),
    ...spineRow(5.6, "1928", "Soviet five-year plans", 2, "muted"),
    ...spineRow(4.5, "1944", "Bombay Plan", 3),
    ...spineRow(3.4, "1950", "Planning Commission", 4),
    ...spineRow(2.3, "1951", "First Five-Year Plan", 5),
    ...spineRow(1.2, "2015", "NITI Aayog replaces it", 6, "good"),
  ],
);

/** Early plans, 1934 to 1950: one row per point. */
export const earlyPlans = fig(
  "A vertical line of dated plans: 1934 Visvesvaraya's book, 1938 National Planning Committee, 1944 Bombay Plan by industrialists with the State to invest in heavy industry, 1944 Gandhian Plan of villages, 1945 People's Plan putting farming first, 1950 Sarvodaya Plan",
  [0.15, 7.4],
  [
    line([SPINE_X, 7.2], [SPINE_X, 0.4]),
    ...spineRow(6.8, "1934", "Visvesvaraya's book", 1),
    ...spineRow(5.7, "1938", "National Planning Committee", 2),
    ...spineRow(4.6, "1944", "Bombay Plan: industrialists", 3),
    note([6.05, 4.2], "State to invest in heavy industry", 4),
    ...spineRow(2.9, "1944", "Gandhian Plan: villages", 5, "muted"),
    ...spineRow(1.8, "1945", "People's Plan: farming first", 6, "muted"),
    ...spineRow(0.7, "1950", "Sarvodaya Plan", 6, "muted"),
  ],
);

/** Why India planned: a mixed economy between two models, then the four goals. */
export const whyPlan = fig(
  "A flowchart: India at independence, poor with little industry, leads to a mixed economy of public and private sectors, between Soviet planning and a free market, neither copied; below, the four goals: growth (more output), modernisation (new technology), self-reliance (fewer imports) and equity (gains reach the poor)",
  [3.2, 9.85],
  [
    box([5, 9.4], 7.8, "Independence: poor, little industry", 1, "muted"),
    arrow([5, 9.0], [5, 8.2], 2),
    box([1.3, 7.8], 2.2, "Soviet", 3, "muted"),
    box([5, 7.8], 3.6, "Mixed economy", 2),
    box([8.6, 7.8], 2.6, "Free market", 3, "muted"),
    note([1.3, 7.4], "not copied", 3),
    note([5, 7.4], "public + private", 2),
    note([8.6, 7.4], "not copied", 3),
    arrow([5, 6.75], [5, 6.15], 4),
    box([2.6, 5.7], 4.4, "Growth", 4, "good"),
    box([7.4, 5.7], 4.4, "Modernisation", 4, "good"),
    note([2.6, 5.3], "more output", 5),
    note([7.4, 5.3], "new technology", 6),
    box([2.6, 4.2], 4.4, "Self-reliance", 4, "good"),
    box([7.4, 4.2], 4.4, "Equity", 4, "good"),
    note([2.6, 3.8], "fewer imports", 6),
    note([7.4, 3.8], "gains reach the poor", 6),
  ],
);

/** The Planning Commission: how it was set up, who led it, what it did. */
export const planningCommission = fig(
  "A flowchart: a Cabinet resolution of 15 March 1950, so extra-constitutional and non-statutory, sets up the Planning Commission; the Prime Minister is its chair and a deputy chairman runs it; it draws up the Five-Year Plans, the first in 1951, and allocates plan funds to the states by a formula the NDC approved",
  [4.6, 10.5],
  [
    box([5, 10.0], 7.6, "Cabinet resolution, 15 March 1950", 1),
    arrow([2.35, 9.6], [2.35, 8.0], 1),
    note([2.5, 9.25], "extra-constitutional", 2, "e"),
    note([2.5, 8.75], "non-statutory", 2, "e"),
    box([2.35, 7.6], 4.3, "Planning Commission", 1),
    line([4.5, 7.6], [5.05, 8.05], 3),
    box([7.45, 8.05], 4.8, "Chair: Prime Minister", 3, "muted"),
    line([4.5, 7.6], [5.05, 7.15], 4),
    box([7.45, 7.15], 4.8, "Deputy chairman", 4, "muted"),
    arrow([2.35, 7.2], [2.35, 6.0], 5),
    box([2.35, 5.6], 3.8, "Five-Year Plans", 5, "good"),
    note([2.35, 5.2], "first in 1951", 5),
    arrow([3.6, 7.2], [6.0, 6.0], 6),
    box([7.4, 5.6], 4.8, "Plan funds to states", 6, "good"),
    note([7.4, 5.2], "formula the NDC approved", 6),
  ],
);

/** The National Development Council: its members, its part in a plan, and planning in the Concurrent List. */
export const ndc = fig(
  "A flowchart: the Planning Commission draws up a plan, the NDC of 1952 approves it and it becomes a Five-Year Plan; the NDC's members are the Prime Minister as chair, the Union Cabinet ministers and all chief ministers; below, Entry 20 of the Concurrent List: the Centre and the states may both plan, but no article sets up a planning body",
  [0.7, 9.5],
  [
    box([2.45, 9.0], 4.3, "Planning Commission", 3, "muted"),
    arrow([2.45, 8.6], [2.45, 6.3], 3),
    note([2.6, 7.45], "draws up plan", 3, "e"),
    box([2.45, 5.9], 3.5, "NDC, 1952", 1),
    line([4.2, 5.9], [4.7, 6.8], 2),
    line([4.2, 5.9], [4.7, 5.9], 2),
    line([4.2, 5.9], [4.7, 5.0], 2),
    box([7.3, 6.8], 5.2, "Prime Minister (chair)", 2, "muted"),
    box([7.3, 5.9], 5.2, "Union Cabinet ministers", 2, "muted"),
    box([7.3, 5.0], 5.2, "All chief ministers", 2, "muted"),
    arrow([2.45, 5.5], [2.45, 4.0], 3),
    note([2.6, 4.75], "approves", 3, "e"),
    box([2.45, 3.6], 3.5, "Five-Year Plan", 3, "good"),
    box([5, 2.2], 6.0, "Concurrent List, Entry 20", 4),
    note([5, 1.8], "Centre and states may both plan", 4),
    note([5, 1.25], "no article sets up a planning body", 5),
  ],
);

/** NITI Aayog: what it replaced, who runs it, and planning with the states as partners. */
export const niti = fig(
  "A diagram: an arrow marked 2015 from the Planning Commission, which allocated funds, to NITI Aayog, a think tank; the Prime Minister chairs NITI Aayog, with a vice-chairperson and a CEO; its Governing Council holds the chief ministers of all states; the Centre and the states work as partners, cooperative federalism, bottom-up",
  [1.25, 9.8],
  [
    box([2.4, 9.0], 4.4, "Planning Commission", 1, "muted"),
    arrow([4.7, 9.0], [6.2, 9.0], 1),
    title([5.45, 9.05], "2015", 1, "n"),
    box([8.05, 9.0], 3.5, "NITI Aayog", 1, "good"),
    note([2.4, 8.6], "allocated funds", 3),
    note([8.05, 8.6], "think tank", 3),
    box([5, 7.2], 5.0, "Chair: Prime Minister", 4),
    line([4.0, 6.825], [2.6, 6.375], 4),
    line([6.0, 6.825], [7.4, 6.375], 4),
    box([2.6, 6.0], 3.9, "Vice-chairperson", 4, "muted"),
    box([7.4, 6.0], 2.0, "CEO", 4, "muted"),
    box([5, 4.6], 4.2, "Governing Council", 5),
    note([5, 4.2], "chief ministers of all states", 5),
    box([2.3, 2.4], 2.4, "Centre", 6, "muted"),
    box([7.7, 2.4], 2.4, "States", 6, "muted"),
    arrow([3.6, 2.55], [6.4, 2.55], 6, "good"),
    arrow([6.4, 2.25], [3.6, 2.25], 6, "good"),
    title([5, 2.65], "partners", 6, "n"),
    note([5, 1.95], "cooperative federalism, bottom-up", 6),
  ],
);

/** Worked example: one task per body, one row per step. */
export const c01Worked = fig(
  "Three rows: drawing up a plan points to the Planning Commission, approving it to the NDC, and a think tank since 2015 to NITI Aayog",
  [0.4, 4.0],
  [
    box([2.45, 3.4], 4.5, "(a) draws up a plan", 1, "muted"),
    arrow([4.75, 3.4], [5.35, 3.4], 1),
    box([7.65, 3.4], 4.5, "Planning Commission", 1, "good"),
    box([2.45, 2.2], 4.5, "(b) approves it", 2, "muted"),
    arrow([4.75, 2.2], [5.35, 2.2], 2),
    box([7.65, 2.2], 4.5, "NDC", 2, "good"),
    box([2.45, 1.0], 4.5, "(c) think tank, 2015", 3, "muted"),
    arrow([4.75, 1.0], [5.35, 1.0], 3),
    box([7.65, 1.0], 4.5, "NITI Aayog", 3, "good"),
  ],
);

// ---- C02 The Five-Year Plans ------------------------------------------------------------------------------

/** x for a year on a row that starts at `start`: 0.38 units a year. */
const px = (start: number) => (yr: number) => Math.round((0.45 + (yr - start) * 0.38) * 1000) / 1000;
const r1 = px(1951);
const r2 = px(1974);
const r3 = px(1997);

/** Idea slide: the twelve plans and the three breaks, to scale, in three rows. */
export const planTimeline = fig(
  "A to-scale timeline in three rows. 1951 to 1974: Plans I, II and III, Annual Plans from 1966 to 1969, Plan IV. 1974 to 1997: Plan V to 1978, the Rolling Plan to 1980, Plans VI and VII, Annual Plans from 1990 to 1992, Plan VIII. 1997 to 2017: Plans IX, X, XI and XII",
  [0.45, 7.1],
  [
    bar(r1(1951), r1(1956), 6.0, "I", 1),
    bar(r1(1956), r1(1961), 6.0, "II", 2),
    bar(r1(1961), r1(1966), 6.0, "III", 2),
    bar(r1(1966), r1(1969), 6.0, undefined, 5, "muted"),
    title([(r1(1966) + r1(1969)) / 2, 6.35], "Annual Plans", 5, "n"),
    bar(r1(1969), r1(1974), 6.0, "IV", 2),
    ...[1951, 1956, 1961, 1966, 1969, 1974].map((y) => tick(r1(y), 5.6, y)),
    bar(r2(1974), r2(1978), 3.7, "V", 2),
    bar(r2(1978), r2(1980), 3.7, undefined, 5, "muted"),
    title([(r2(1978) + r2(1980)) / 2, 4.05], "Rolling Plan", 5, "n"),
    bar(r2(1980), r2(1985), 3.7, "VI", 2),
    bar(r2(1985), r2(1990), 3.7, "VII", 2),
    bar(r2(1990), r2(1992), 3.7, undefined, 5, "muted"),
    title([(r2(1990) + r2(1992)) / 2, 4.05], "Annual Plans", 5, "n"),
    bar(r2(1992), r2(1997), 3.7, "VIII", 2),
    ...[1974, 1978, 1985, 1990, 1997].map((y) => tick(r2(y), 3.3, y)),
    ...[1980, 1992].map((y) => tick(r2(y), 2.95, y)),
    bar(r3(1997), r3(2002), 1.4, "IX", 2),
    bar(r3(2002), r3(2007), 1.4, "X", 2),
    bar(r3(2007), r3(2012), 1.4, "XI", 2),
    bar(r3(2012), r3(2017), 1.4, "XII", 2),
    ...[1997, 2002, 2007, 2012, 2017].map((y) => tick(r3(y), 1.0, y)),
  ],
);

/** The First Plan: why farming came first, the Harrod–Domar model, the result. */
export const firstPlan = fig(
  "A flowchart: repairing the damage of war and Partition, and a shortage of food, lead to agriculture first, with irrigation and power projects such as dams; the Harrod–Domar model as saving, then investment, then faster growth; the plan beat its growth target",
  [2.9, 9.4],
  [
    box([5, 8.8], 7.2, "Repair war and Partition damage", 1, "muted"),
    arrow([7.0, 8.4], [7.0, 7.7], 2),
    box([2.0, 7.3], 3.4, "Food was short", 4, "bad"),
    arrow([3.75, 7.3], [4.75, 7.3], 4),
    box([7.0, 7.3], 4.4, "Agriculture first", 2, "good"),
    note([7.0, 6.9], "irrigation and power: dams", 2),
    title([5, 5.35], "Harrod–Domar model", 3, "n"),
    box([1.3, 4.9], 2.0, "Saving", 3),
    arrow([2.35, 4.9], [3.05, 4.9], 3),
    box([4.4, 4.9], 2.6, "Investment", 3),
    arrow([5.75, 4.9], [6.6, 4.9], 3),
    box([8.2, 4.9], 3.1, "Faster growth", 3),
    box([5, 3.5], 5.4, "Beat its growth target", 5, "good"),
  ],
);

/** The Second Plan: from the Mahalanobis model to the steel plants. */
export const secondPlan = fig(
  "A flowchart: the Mahalanobis model puts heavy and basic industries first (steel, machines, chemicals): capital goods first, consumer goods second; the Industrial Policy Resolution of 1956 gives the state new units in key industries; public sector steel plants at Bhilai, Durgapur and Rourkela; the goal, a socialistic pattern of society",
  [1.15, 10.15],
  [
    box([5, 9.6], 4.4, "Mahalanobis model", 1),
    arrow([5, 9.2], [5, 8.4], 2),
    box([5, 8.0], 7.4, "Heavy and basic industries first", 2, "good"),
    note([5, 7.6], "steel, machines, chemicals", 2),
    box([2.6, 6.3], 4.6, "Capital goods first", 3, "good"),
    box([7.45, 6.3], 4.8, "Consumer goods second", 3, "muted"),
    box([5, 4.8], 7.8, "Industrial Policy Resolution, 1956", 4),
    note([5, 4.4], "state: new units in key industries", 4),
    box([1.7, 3.2], 2.6, "Bhilai", 5),
    box([5, 3.2], 2.6, "Durgapur", 5),
    box([8.3, 3.2], 2.6, "Rourkela", 5),
    note([5, 2.8], "public sector steel plants", 5),
    box([5, 1.7], 8.4, "Goal: socialistic pattern of society", 6, "muted"),
  ],
);

const t3 = (yr: number) => Math.round((0.6 + (yr - 1961) * 1.1) * 1000) / 1000;

/** The Third Plan and the plan holiday, to scale, 1961 to 1969. */
export const thirdPlan = fig(
  "A to-scale timeline from 1961 to 1969: the Third Plan from 1961 to 1966, aiming at a self-generating economy, with a war with China in 1962, a war with Pakistan in 1965 and a severe drought; then Annual Plans from 1966 to 1969, the plan holiday, when the Green Revolution began",
  [0.9, 5.45],
  [
    bar(t3(1961), t3(1966), 3.0, "Third Plan", 1),
    bar(t3(1966), t3(1969), 3.0, "Annual Plans", 5, "muted"),
    ...[1961, 1962, 1965, 1966, 1969].map((y) => tick(t3(y), 2.6, y)),
    line([t3(1962), 3.4], [t3(1962), 3.95], 4, "bad"),
    title([t3(1962), 4.0], "war: China", 4, "n"),
    line([t3(1965), 3.4], [t3(1965), 3.95], 4, "bad"),
    title([t3(1965), 4.0], "war: Pakistan", 4, "n"),
    title([6.0, 4.7], "severe drought", 4, "n"),
    note([3.35, 2.05], "self-generating economy", 1),
    note([t3(1967.5), 2.05], "plan holiday", 5),
    note([7.75, 1.5], "Green Revolution begins", 6),
  ],
);

const t4 = (yr: number) => Math.round((0.6 + (yr - 1969) * 0.8) * 1000) / 1000;

/** The Fourth and Fifth Plans and the Rolling Plan, to scale, 1969 to 1980. */
export const fourthFifth = fig(
  "A to-scale timeline from 1969 to 1980: the Fourth Plan from 1969, aiming at growth with stability, with 14 banks nationalised in 1969; the Fifth Plan from 1974, Garibi Hatao, ended in 1978, a year early; the Rolling Plan from 1978 to 1980",
  [0.8, 4.6],
  [
    bar(t4(1969), t4(1974), 3.0, "Fourth Plan", 1),
    bar(t4(1974), t4(1978), 3.0, "Fifth Plan", 3),
    bar(t4(1978), t4(1980), 3.0, undefined, 5, "muted"),
    title([t4(1979), 3.4], "Rolling Plan", 5, "n"),
    ...[1969, 1974, 1978, 1980].map((y) => tick(t4(y), 2.6, y)),
    line([0.75, 3.4], [0.75, 3.95], 2, "bad"),
    title([0.75, 3.95], "14 banks nationalised", 2, "ne"),
    note([2.6, 2.05], "growth with stability", 1),
    note([6.4, 2.05], "Garibi Hatao", 3),
    note([7.4, 1.5], "ended a year early", 4),
  ],
);

/** The Sixth and Seventh Plans, the break and the 1991 crisis: one dated row per point. */
export const sixthSeventh = fig(
  "A vertical line of dated events: 1980 Sixth Plan, removing poverty, with the IRDP giving loans to poor rural families; 1985 Seventh Plan, food, work and productivity; 1990 two Annual Plans; 1991 balance of payments crisis; 1992 the Eighth Plan begins, two years late",
  [1.25, 7.1],
  [
    line([SPINE_X, 7.0], [SPINE_X, 1.4]),
    ...spineRow(6.6, "1980", "Sixth Plan: removing poverty", 1),
    note([6.05, 6.2], "IRDP: loans for poor rural families", 2),
    ...spineRow(5.1, "1985", "Seventh: food, work, productivity", 3),
    ...spineRow(4.0, "1990", "Two Annual Plans", 4, "muted"),
    ...spineRow(2.9, "1991", "Balance of payments crisis", 5, "bad"),
    ...spineRow(1.8, "1992", "Eighth Plan begins, two years late", 6, "good"),
  ],
);

/** Plans after the 1991 reforms: LPG, then the Eighth, Ninth and Tenth Plans' aims. */
export const reforms1991 = fig(
  "A flowchart: the 1991 reforms branch into liberalisation (fewer controls), privatisation (private firms) and globalisation (world trade), together LPG; below, the Eighth Plan (human resources), the Ninth (social justice) and the Tenth (8% growth target)",
  [2.45, 9.1],
  [
    box([5, 8.6], 3.4, "1991 reforms", 1),
    arrow([4.2, 8.2], [1.9, 7.25], 1),
    arrow([5, 8.2], [5, 7.25], 1),
    arrow([5.8, 8.2], [8.1, 7.25], 2),
    box([1.75, 6.8], 3.2, "Liberalisation", 1),
    box([5, 6.8], 3.1, "Privatisation", 1),
    box([8.25, 6.8], 3.1, "Globalisation", 2),
    note([1.75, 6.4], "fewer controls", 1),
    note([5, 6.4], "private firms", 1),
    note([8.25, 6.4], "world trade", 2),
    title([5, 5.65], "together: LPG", 2),
    arrow([4.1, 5.2], [2.4, 4.45], 3),
    box([1.75, 4.0], 3.0, "Eighth", 3, "good"),
    box([5, 4.0], 3.0, "Ninth", 5, "good"),
    box([8.25, 4.0], 3.0, "Tenth", 6, "good"),
    note([1.75, 3.6], "human resources", 3),
    note([5, 3.6], "social justice", 5),
    note([8.25, 3.6], "8% growth target", 6),
  ],
);

/** The last two plans' titles side by side. */
export const lastPlans = fig(
  "The Eleventh Plan's title, Towards Faster and More Inclusive Growth, above the Twelfth Plan's, Faster, More Inclusive and Sustainable Growth: the Twelfth drops Towards and adds Sustainable; then NITI Aayog's vision documents",
  [0.65, 7.1],
  [
    title([5, 6.5], "Eleventh Plan (2007–12)", 1, "n"),
    box([5, 6.0], 9.0, "Towards Faster and More Inclusive Growth", 1),
    note([5, 5.6], "inclusive: gains reach the poor", 2),
    title([5, 4.1], "Twelfth Plan (2012–17)", 3, "n"),
    box([5, 3.6], 9.8, "Faster, More Inclusive and Sustainable Growth", 3, "good"),
    note([5, 3.2], "sustainable: saves resources for the future", 4),
    title([5, 2.55], "drops 'Towards', adds 'Sustainable'", 5),
    box([5, 1.2], 6.4, "NITI Aayog vision documents", 6, "muted"),
  ],
);

/** Worked example: counting forward to the plan that began in 1969. */
export const c02Worked = fig(
  "A to-scale timeline from 1951 to 1974: Plans I, II and III to 1966, Annual Plans from 1966 to 1969, then Plan IV from 1969 to 1974, aiming at growth with stability",
  [0.45, 3.1],
  [
    bar(r1(1951), r1(1956), 2.0, "I", 1),
    bar(r1(1956), r1(1961), 2.0, "II", 1),
    bar(r1(1961), r1(1966), 2.0, "III", 1),
    bar(r1(1966), r1(1969), 2.0, undefined, 2, "muted"),
    title([(r1(1966) + r1(1969)) / 2, 2.35], "Annual Plans", 2, "n"),
    bar(r1(1969), r1(1974), 2.0, "IV", 3, "good"),
    ...[1951, 1956, 1961, 1966, 1969, 1974].map((y) => tick(r1(y), 1.6, y)),
    note([r1(1974), 1.0], "growth with stability", 4, "sw"),
  ],
);

// ---- C03 IMF, World Bank and WTO ---------------------------------------------------------------------------

/** Idea slide: from the 1930s to three world bodies. */
export const worldBodies = fig(
  "A flowchart: the trade wars and currency fights of the 1930s lead to three bodies: the IMF (foreign money, exchange rates), the World Bank (long-term loans, development) and the WTO (trade rules, trade disputes); India a founding member of all three",
  [4.05, 9.15],
  [
    box([5, 8.6], 7.8, "1930s: trade wars, currency fights", 1, "muted"),
    arrow([4.0, 8.2], [2.0, 7.25], 2),
    arrow([5, 8.2], [5, 7.25], 2),
    arrow([6.0, 8.2], [8.0, 7.25], 2),
    box([1.7, 6.85], 3.0, "IMF", 2),
    box([5, 6.85], 3.0, "World Bank", 2),
    box([8.3, 6.85], 3.0, "WTO", 2),
    note([1.7, 6.45], "foreign money", 3),
    note([1.7, 5.9], "exchange rates", 3),
    note([5, 6.45], "long-term loans", 4),
    note([5, 5.9], "development", 4),
    note([8.3, 6.45], "trade rules", 5),
    note([8.3, 5.9], "trade disputes", 5),
    box([5, 4.6], 8.0, "India: founding member of all three", 6, "good"),
  ],
);

/** The Bretton Woods Conference: the twins, and the trade bodies that came later. */
export const brettonWoods = fig(
  "A flowchart: Bretton Woods, New Hampshire, USA, July 1944, sets up the IMF and the IBRD (World Bank), the Bretton Woods twins, India a founding member of both; below, GATT in 1947 leads to the WTO in 1995: no trade body at the conference",
  [2.6, 9.55],
  [
    box([5, 9.0], 5.8, "Bretton Woods, July 1944", 1),
    note([5, 8.6], "New Hampshire, USA", 1),
    arrow([2.6, 8.6], [2.6, 7.4], 2),
    arrow([7.4, 8.6], [7.4, 7.4], 3),
    box([2.6, 7.0], 3.6, "IMF", 2),
    box([7.4, 7.0], 3.9, "IBRD: World Bank", 3),
    line([2.6, 6.625], [2.6, 6.45], 4),
    line([2.6, 6.45], [7.4, 6.45], 4),
    line([7.4, 6.625], [7.4, 6.45], 4),
    title([5, 6.4], "Bretton Woods twins", 4),
    box([5, 5.2], 7.0, "India: founding member of both", 5, "good"),
    box([2.8, 3.6], 3.0, "GATT, 1947", 6, "muted"),
    arrow([4.35, 3.6], [5.65, 3.6], 6),
    box([7.2, 3.6], 3.0, "WTO, 1995", 6, "muted"),
    note([5, 3.2], "no trade body at the conference", 6),
  ],
);

/** What the IMF does: loans and advice one way, reforms and quota the other. */
export const imfJobs = fig(
  "A diagram: an exchange rate is rupees per dollar; the IMF aims at stable exchange rates; an arrow from the IMF down to a member country in balance-of-payments trouble carries short-term loans, surveillance and advice; an arrow back up carries reforms and the member's quota, which sets its votes",
  [2.6, 9.95],
  [
    note([5, 9.75], "exchange rate: rupees per dollar", 1),
    note([5, 9.0], "goal: stable exchange rates", 3),
    box([5, 8.0], 3.0, "IMF"),
    box([5, 3.6], 4.0, "Member country"),
    note([5, 3.2], "balance-of-payments trouble", 2),
    arrow([4.0, 7.6], [4.0, 4.0], 4),
    note([3.85, 6.6], "short-term loans", 4, "w"),
    note([3.85, 5.2], "surveillance", 5, "w"),
    note([3.85, 4.75], "and advice", 5, "w"),
    arrow([6.0, 4.0], [6.0, 7.6], 4),
    note([6.15, 6.6], "reforms", 4, "e"),
    note([6.15, 5.2], "pays quota", 6, "e"),
    note([6.15, 4.75], "sets its votes", 6, "e"),
  ],
);

/** Special Drawing Rights: a reserve asset valued by a basket, held by official bodies, swapped for currency. */
export const sdr = fig(
  "A diagram: reserve assets of a central bank: gold, US dollars and the SDR of 1969; a basket of the US dollar, the euro and others sets the SDR's value; SDRs are held by governments, the IMF and official bodies, not as notes or coins; member A gives member B SDRs for the currency it needs",
  [1.75, 9.95],
  [
    title([5, 9.6], "reserve assets of a central bank", 1),
    box([1.6, 8.6], 2.4, "Gold", 1, "muted"),
    box([4.8, 8.6], 2.8, "US dollars", 1, "muted"),
    box([8.2, 8.6], 2.8, "SDR, 1969", 2),
    box([5.6, 6.6], 6.6, "basket: US dollar, euro, ...", 3, "muted"),
    arrow([8.2, 6.975], [8.2, 8.2], 3),
    note([8.05, 7.6], "sets its value", 3, "w"),
    title([5, 5.45], "held by", 4, "n"),
    box([1.6, 5.0], 2.8, "Governments", 4, "muted"),
    box([4.3, 5.0], 2.0, "IMF", 4, "muted"),
    box([7.6, 5.0], 3.8, "Official bodies", 4, "muted"),
    note([5, 4.6], "not notes or coins", 4),
    box([1.8, 2.7], 2.6, "Member A", 5),
    box([8.2, 2.7], 2.6, "Member B", 5),
    arrow([3.2, 2.85], [6.8, 2.85], 5),
    title([5, 2.95], "SDRs", 5, "n"),
    arrow([6.8, 2.6], [3.2, 2.6], 5, "good"),
    note([5, 2.4], "currency it needs", 5),
  ],
);

/** India's 1991 crisis: from empty reserves to the New Economic Policy. */
export const crisis1991 = fig(
  "A flowchart: reserves for about two weeks of imports, then near default with prices rising fast, then loans of about 7 billion dollars from the IMF and the World Bank, in return for reforms: the New Economic Policy of 1991, with liberalisation, privatisation and globalisation, LPG",
  [1.6, 9.55],
  [
    box([5, 9.0], 8.2, "Reserves: about two weeks of imports", 1, "bad"),
    arrow([5, 8.6], [5, 8.0], 2),
    box([5, 7.6], 7.4, "Near default; prices rising fast", 2, "bad"),
    arrow([5, 7.2], [5, 6.6], 3),
    box([5, 6.2], 5.8, "IMF and World Bank loans", 3),
    note([5, 5.8], "about 7 billion dollars", 3),
    arrow([5, 5.3], [5, 4.6], 4),
    note([5.15, 4.95], "in return: reforms", 4, "e"),
    box([5, 4.2], 6.0, "New Economic Policy, 1991", 4, "good"),
    arrow([4.2, 3.8], [1.9, 3.0], 5),
    arrow([5, 3.8], [5, 3.0], 5),
    arrow([5.8, 3.8], [8.1, 3.0], 5),
    box([1.75, 2.6], 3.2, "Liberalisation", 5),
    box([5, 2.6], 3.1, "Privatisation", 5),
    box([8.25, 2.6], 3.1, "Globalisation", 5),
    title([5, 2.2], "LPG", 5),
  ],
);

/** The World Bank Group: five bodies, the first two making up the World Bank. */
export const worldBankGroup = fig(
  "A chart of the World Bank Group's five bodies: the IBRD (1944, long-term loans) and the IDA (1960, soft loans and grants), together the World Bank; the IFC (1956, private firms), MIGA (insures investors) and ICSID (investor disputes)",
  [2.75, 9.35],
  [
    box([5, 8.8], 6.8, "World Bank Group: five bodies", 6),
    box([1.3, 7.0], 2.4, "World Bank", 3, "muted", 1.75),
    box([3.5, 7.5], 1.8, "IBRD", 1),
    note([4.5, 7.5], "1944: long-term loans", 1, "e"),
    box([3.5, 6.5], 1.8, "IDA", 2),
    note([4.5, 6.5], "1960: soft loans, grants", 2, "e"),
    box([3.5, 5.3], 1.8, "IFC", 4),
    note([4.5, 5.3], "1956: private firms", 4, "e"),
    box([3.5, 4.3], 1.8, "MIGA", 5),
    note([4.5, 4.3], "insures investors", 5, "e"),
    box([3.5, 3.3], 1.8, "ICSID", 5),
    note([4.5, 3.3], "investor disputes", 5, "e"),
  ],
);

/** Twins with different jobs: a comparison table. */
export const twins = fig(
  "A table comparing the IMF and the World Bank: short-term against long-term, stability against development, both seated in Washington, D.C.; the WTO is in Geneva; newer lenders, the NDB in Shanghai and the AIIB in Beijing",
  [3.2, 8.55],
  [
    box([4.15, 8.0], 3.7, "IMF"),
    box([8.05, 8.0], 3.7, "World Bank"),
    box([1.2, 7.0], 2.0, "Term", 1, "muted"),
    box([4.15, 7.0], 3.7, "short-term", 1, "good"),
    box([8.05, 7.0], 3.7, "long-term", 2, "good"),
    box([1.2, 6.0], 2.0, "Aim", 1, "muted"),
    box([4.15, 6.0], 3.7, "stability", 1, "good"),
    box([8.05, 6.0], 3.7, "development", 2, "good"),
    box([1.2, 5.0], 2.0, "Seat", 3, "muted"),
    box([4.15, 5.0], 3.7, "Washington, D.C.", 3, "good"),
    box([8.05, 5.0], 3.7, "Washington, D.C.", 3, "good"),
    note([5, 4.4], "WTO: Geneva", 3),
    note([5, 3.8], "new: NDB (Shanghai), AIIB (Beijing)", 4),
  ],
);

const tg = (yr: number) => Math.round((0.5 + (yr - 1947) * 0.15) * 1000) / 1000;

/** From GATT to the WTO, to scale, 1947 to 1995. */
export const gattWto = fig(
  "A tariff is a tax on imports. A to-scale timeline: GATT from 1947, cutting tariffs in rounds, India a founding member; the Uruguay Round from 1986 to 1994, ending in the Marrakesh Agreement of 1994; the WTO from 1995, India a founding member, not a UN body",
  [1.4, 7.95],
  [
    box([5, 7.4], 5.8, "Tariff: a tax on imports", 1, "muted"),
    bar(tg(1947), tg(1995), 4.0, "GATT: rounds of tariff cuts", 2),
    bar(tg(1995), 9.6, 4.0, "WTO", 5, "good"),
    bar(tg(1986), tg(1994), 4.75, undefined, 4, "muted"),
    title([(tg(1986) + tg(1994)) / 2, 5.15], "Uruguay Round", 4, "n"),
    title([tg(1994), 5.8], "Marrakesh, 1994", 4, "n"),
    ...[1947, 1986, 1995].map((y) => tick(tg(y), 3.6, y)),
    note([2.9, 3.05], "India: founding member", 3),
    note([7.0, 2.5], "WTO: India a founding member", 6),
    note([8.0, 1.95], "not a UN body", 6),
  ],
);

/** WTO principles: most-favoured-nation, national treatment, dispute settlement. */
export const wtoPrinciples = fig(
  "Three panels. Most-favoured-nation: member A's tariff cut for B goes to C and D too, the same best terms to all. National treatment: an imported good and a home-made good, with a sales tax no higher on imports. Dispute settlement: a member takes its case to a WTO panel",
  [1.85, 9.95],
  [
    title([5, 9.75], "Most-favoured-nation", 1),
    box([1.7, 8.1], 2.6, "Member A", 1),
    arrow([3.05, 8.25], [8.25, 8.85], 1),
    box([9.0, 8.9], 1.4, "B", 1),
    arrow([3.05, 8.1], [8.25, 8.1], 2),
    box([9.0, 8.1], 1.4, "C", 2),
    arrow([3.05, 7.95], [8.25, 7.35], 2),
    box([9.0, 7.3], 1.4, "D", 2),
    note([5.6, 7.0], "same best terms to all", 2),
    title([5, 6.1], "National treatment", 3),
    box([2.6, 5.0], 3.6, "Imported good", 3),
    box([7.4, 5.0], 3.6, "Home-made good", 3),
    note([5, 4.5], "sales tax no higher on imports", 4),
    title([5, 3.85], "Dispute settlement", 5),
    box([2.0, 2.4], 2.6, "Member", 5),
    arrow([3.4, 2.4], [6.5, 2.4], 5),
    note([4.95, 2.5], "takes its case", 5, "n"),
    box([8.0, 2.4], 2.8, "WTO panel", 5, "good"),
  ],
);

/** WTO agreements: four branches. */
export const wtoAgreements = fig(
  "A tree of WTO agreements: TRIPS (intellectual property), TRIMS (investment rules), GATS (services such as banking) and the Agreement on Agriculture (farm subsidies)",
  [3.0, 9.0],
  [
    box([2.1, 8.4], 3.4, "WTO agreements"),
    line([1.0, 8.025], [1.0, 3.6]),
    line([1.0, 7.2], [1.6, 7.2], 2),
    box([3.0, 7.2], 2.8, "TRIPS", 2),
    note([4.55, 7.2], "intellectual property", 2, "e"),
    line([1.0, 6.0], [1.6, 6.0], 3),
    box([3.0, 6.0], 2.8, "TRIMS", 3),
    note([4.55, 6.0], "investment rules", 3, "e"),
    line([1.0, 4.8], [1.6, 4.8], 4),
    box([3.0, 4.8], 2.8, "GATS", 4),
    note([4.55, 4.8], "services such as banking", 4, "e"),
    line([1.0, 3.6], [1.6, 3.6], 5),
    box([3.0, 3.6], 2.8, "Agriculture", 5),
    note([4.55, 3.6], "farm subsidies", 5, "e"),
  ],
);

/** The farm subsidy boxes. */
export const subsidyBoxes = fig(
  "The Agreement on Agriculture's farm subsidy boxes: the amber box distorts trade and is capped, such as price support; the blue box is tied to production limits, with no cap; the green box hardly distorts trade, with no limit, such as research",
  [2.4, 8.1],
  [
    title([5, 7.75], "Agreement on Agriculture: farm subsidies", 1),
    box([1.7, 6.4], 2.8, "Amber box", 2, "bad", 1.1),
    note([3.3, 6.67], "distorts trade: capped", 2, "e"),
    note([3.3, 6.13], "e.g. price support", 2, "e"),
    box([1.7, 4.8], 2.8, "Blue box", 3, "accent", 1.1),
    note([3.3, 5.07], "tied to production limits", 3, "e"),
    note([3.3, 4.53], "no cap", 3, "e"),
    box([1.7, 3.2], 2.8, "Green box", 4, "good", 1.1),
    note([3.3, 3.47], "hardly distorts trade", 4, "e"),
    note([3.3, 2.93], "no limit, e.g. research", 4, "e"),
  ],
);

/** Worked example: each of country X's problems to the body that handles it. */
export const c03Worked = fig(
  "Three rows: country X cannot pay for imports, to the IMF; a 25-year loan, to the World Bank; a higher tax on X's goods, to a WTO panel",
  [0.4, 4.0],
  [
    box([2.7, 3.4], 5.0, "(a) cannot pay imports", 1, "muted"),
    arrow([5.3, 3.4], [6.3, 3.4], 1),
    box([8.1, 3.4], 3.4, "IMF", 1, "good"),
    box([2.7, 2.2], 5.0, "(b) 25-year loan", 2, "muted"),
    arrow([5.3, 2.2], [6.3, 2.2], 2),
    box([8.1, 2.2], 3.4, "World Bank", 2, "good"),
    box([2.7, 1.0], 5.0, "(c) higher tax on X", 3, "muted"),
    arrow([5.3, 1.0], [6.3, 1.0], 3),
    box([8.1, 1.0], 3.4, "WTO panel", 3, "good"),
  ],
);
