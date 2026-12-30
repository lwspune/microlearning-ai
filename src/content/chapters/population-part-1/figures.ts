import type { Figure, FigureElement, Pt } from "../../types.ts";
import { BALBHARATI_XII_GEO, bookFigure } from "../../../figures/book.ts";
import { area, arrow, bars, box, circle, fig, flow, line, table, tag, text } from "../../../figures/draw.ts";
import { columns } from "../../../figures/data.ts";
import { crowd, house, houses, note, patch, pin, smooth } from "../../../figures/geography.ts";
import { worldFigure } from "../../../figures/maps/world.ts";

/**
 * Population: Part 1 drawings, after Balbharati Std XII Geography, Ch. 1. Shares, table 1.1 and table 1.4 are the
 * book's own figures (2017 to 2019). Map points use real coordinates.
 */
const book = (name: string, ratio: number, figNo: string, alt: string, marks: FigureElement[] = []): Figure =>
  bookFigure({ src: `/figures/population-part-1/${name}.webp`, ratio, book: BALBHARATI_XII_GEO, fig: figNo, alt, marks });

// ---------------------------------------------------------------- C01 Where people live

/** Land share and people share, one pair of bars a continent. */
const SHARES: [string, number, number][] = [
  ["Asia", 29.2, 59.65],
  ["Africa", 20.4, 16.96],
  ["N. America", 16.5, 9.69],
  ["S. America", 12, 8.4],
  ["Europe", 6.8, 4.75],
  ["Australia", 5.9, 0.55],
];
const pairs = (rows: [string, number, number][], top: number, step?: (i: number) => number): FigureElement[] =>
  rows.flatMap(([name, land, people], i) => {
    const y = top - i * 1.15;
    const s = step ? { step: step(i) } : {};
    const w = (v: number) => Math.max(0.05, v / 11.5);
    return [
      text([2.3, y - 0.05], name, s),
      box([3.6 + w(land) / 2, y + 0.2], w(land), 0.34, undefined, { ...s, tone: "muted" }),
      text([3.7 + w(land), y + 0.2], String(land), { ...s, left: true, tone: "muted" }),
      box([3.6 + w(people) / 2, y - 0.2], w(people), 0.34, undefined, { ...s, tone: "good" }),
      text([3.7 + w(people), y - 0.2], String(people), { ...s, left: true, tone: "good" }),
    ].map((e, k) => (k === 0 ? { ...e, at: [1.7, y] as Pt } : e)) as FigureElement[];
  });
const key = (y: number): FigureElement[] => [
  box([3.8, y], 0.4, 0.34, undefined, { tone: "muted" }), text([4.15, y], "% of land", { left: true }),
  box([6.7, y], 0.4, 0.34, undefined, { tone: "good" }), text([7.05, y], "% of people", { left: true }),
];
export const continentShares = fig(
  "Paired bars for six continents, share of the world's land above and share of its people below, in per cent. Asia 29.2 and 59.65, Africa 20.4 and 16.96, North America 16.5 and 9.69, South America 12 and 8.4, Europe 6.8 and 4.75, Australia 5.9 and 0.55",
  8.2,
  key(7.75),
  pairs(SHARES, 6.8, (i) => (i === 0 ? 2 : i === 5 ? 3 : 1)),
);
export const populationMap = book("population-map", 1.613, "Fig. 1.2", "The book's world map of population. Each pink dot is a settlement with more than 200 people per square kilometre. Dots crowd together in South and East Asia, Europe, the eastern United States and along many coasts, and are few in northern Canada, Siberia, the Sahara, the Amazon basin and central Australia");
export const densityIdea = fig(
  "Two squares of the same size, one square kilometre each. The left has 8 dots, one for each person, and is marked low density; the right has 60 dots and is marked high density",
  5.4,
  box([2.6, 3], 3.6, 3.6, undefined, { step: 1, tone: "muted" }), crowd([1, 1.4], 3.2, 3.2, 8, { step: 1 }), text([2.6, 0.7], "8 people per sq km", { step: 1 }),
  box([7.4, 3], 3.6, 3.6, undefined, { step: 2, tone: "muted" }), crowd([5.8, 1.4], 3.2, 3.2, 60, { step: 2 }), text([7.4, 0.7], "60 people per sq km", { step: 2 }),
  text([5, 5.1], "the same area, 1 sq km each"),
);
export const densityWorked = fig(
  "Bars comparing China and India in 2018. Population: China 142.8 crore, India 135.3 crore, nearly equal. People per square kilometre: China about 149, India about 411, nearly three times as long",
  5.4,
  text([5, 5], "Population (crore)"),
  bars([["China", 142.8, { tone: "muted" }], ["India", 135.3, { tone: "accent" }]], { top: 4.3, row: 0.8, length: 6 }),
  text([5, 2.5], "People per sq km", { step: 2 }),
  bars([["China", 149, { tone: "muted", step: 2 }], ["India", 411, { tone: "bad", step: 3 }]], { top: 1.8, row: 0.8, length: 6 }),
);
export const denseAndSparse = worldFigure(
  "A world map. Green ovals mark crowded areas: the Ganga plain, eastern China, western Europe and the north-eastern United States. Red ovals mark areas with few people: northern Canada, Siberia, the Sahara, the Amazon basin and the Australian desert",
  [
    patch(83, 26, 9, 5, { tone: "good", step: 1 }), patch(116, 31, 8, 10, { tone: "good", step: 1 }), patch(6, 50, 10, 6, { tone: "good", step: 1 }), patch(-77, 40, 8, 5, { tone: "good", step: 1 }),
    patch(-100, 64, 22, 7, { tone: "bad", step: 2 }), patch(105, 65, 38, 7, { tone: "bad", step: 2 }), patch(12, 23, 24, 7, { tone: "bad", step: 3 }), patch(133, -25, 14, 7, { tone: "bad", step: 3 }), patch(-63, -5, 10, 7, { tone: "bad", step: 4 }),
  ],
);

// ---------------------------------------------------------------- C02 Physical factors

const ground = (points: Pt[]): FigureElement => area([[0, 0.4], ...points, [10, 0.4]], { tone: "muted" });
export const reliefProfile = fig(
  "A cross-section of land. On the flat plain at the left stand many houses beside a river; on the gentle slope a few; on the steep mountain at the right only one, in a small valley",
  5.2,
  ground(smooth([[0, 1.4], [4, 1.4], [6.4, 2.4], [7.6, 4.3], [8.3, 3.5], [9.2, 4.7], [10, 3.8]])),
  houses([[0.5, 1.4], [1, 1.4], [1.5, 1.4], [2, 1.4], [2.5, 1.4], [3, 1.4], [3.5, 1.4], [0.75, 1.85], [1.75, 1.85], [2.75, 1.85]], { size: 0.42, step: 1 }),
  text([2, 2.75], "plain: crowded", { step: 1, tone: "good" }),
  houses([[4.9, 1.65], [5.7, 2]], { size: 0.42, step: 2 }), text([4.9, 3], "gentle slope", { step: 2 }),
  house([8.3, 3.5], { size: 0.42, step: 3, tone: "bad" }), text([7.4, 4.95], "mountain: few people", { step: 3, tone: "bad" }),
);
export const fourPhysical = fig(
  "Four boxes round a central box marked where people settle: relief, climate, fresh water and soil, each with an arrow to the centre",
  5.2,
  box([5, 2.6], 3.4, 0.95, "people settle", { tone: "good" }),
  ...([["relief", 1.8, 4.4], ["climate", 8.2, 4.4], ["fresh water", 1.8, 0.8], ["soil", 8.2, 0.8]] as [string, number, number][]).flatMap(([t, x, y], i) => [
    tag([x, y], t, { step: i + 1 }), arrow([x < 5 ? x + 0.8 : x - 0.8, y > 2.6 ? y - 0.5 : y + 0.5], [x < 5 ? 4 : 6, y > 2.6 ? 3.15 : 2.05], { step: i + 1 }),
  ]),
);
export const harshClimates = worldFigure(
  "A world map marking places where climate keeps people few: Greenland and the Arctic, too cold; the Sahara, too hot and dry; the Amazon lowland and the Congo basin, hot, wet and forested. The Mediterranean coast is marked in green as pleasant",
  [
    patch(-41, 72, 11, 7, { tone: "bad", step: 1 }), note(-34, 58, "too cold", { step: 1, tone: "bad" }),
    patch(8, 23, 22, 6, { tone: "bad", step: 2 }), note(34, 14, "too dry", { step: 2, tone: "bad" }),
    patch(-62, -5, 10, 7, { tone: "bad", step: 3 }), patch(22, -1, 8, 5, { tone: "bad", step: 3 }), note(-52, -34, "too wet", { step: 3, tone: "bad" }),
    patch(14, 40, 14, 3.5, { tone: "good", step: 4 }), note(28, 47, "pleasant", { step: 4, tone: "good" }),
  ],
);
export const riverPlains = worldFigure(
  "A world map marking crowded river lands: the Nile valley, the Ganga plain, the Irrawaddy valley, the Yangtze plain and the Mississippi flood plain, with the island of Java",
  [
    pin(31, 27, "Nile", "w", { step: 1, tone: "good" }), pin(82, 26, "Ganga", "w", { step: 2, tone: "good" }), pin(95.5, 20, "Irrawaddy", "s", { step: 2, tone: "good" }),
    pin(114, 30.5, "Yangtze", "n", { step: 2, tone: "good" }), pin(-91, 35, "Mississippi", "n", { step: 2, tone: "good" }), pin(110, -7.5, "Java", "s", { step: 3, tone: "bad" }),
  ],
);
export const evacuation = book("evacuation", 1.731, "Fig. 1.3", "A photograph of villagers walking with bundles on their heads as they leave their homes after Mount Agung in Bali erupted; the volcano stands in cloud behind them");
export const oasis = fig(
  "Left: a desert with a small lake at its middle and houses gathered round the water; nothing lives on the sand around. Right: the names of two oasis towns, Phalodi in the Thar and Al-Ahsa in Saudi Arabia",
  4.4,
  area([[0.3, 0.5], [6, 0.5], [6, 3.9], [0.3, 3.9]], { tone: "bad" }),
  circle([3.1, 2.2], 0.6, { tone: "accent" }), text([3.1, 2.2], "water"),
  houses([[2.1, 2], [2.4, 1.3], [3.1, 1], [3.8, 1.3], [4.1, 2], [3.8, 2.8], [3.1, 3.05], [2.4, 2.8]], { size: 0.4, step: 1 }),
  text([1.1, 0.8], "sand"),
  tag([8, 2.8], "Phalodi", { step: 2 }), tag([8, 1.5], "Al-Ahsa", { step: 2 }),
);

// ---------------------------------------------------------------- C03 Human factors

export const ambegaon = book("ambegaon", 1.019, "Fig. 1.5", "Two satellite pictures of Ambegaon Budruk, Pune. In 2005 the highway crosses mostly open fields. In 2019 the same highway is lined on both sides by closely packed buildings");
export const riceMap = book("rice-map", 1.604, "Fig. 1.4", "The book's world map of the main rice-growing regions, shaded pink: eastern and coastal India, Bangladesh, South East Asia, southern and eastern China, and Japan");
export const humanFactors = fig(
  "Five labelled boxes in a column with an arrow from each to a crowd of dots: farming, mining, transport, cities, government policy",
  5.8,
  ["farming", "mining", "transport", "cities", "government"].flatMap((t, i) => {
    const y = 5.2 - i * 1.1;
    return [box([2, y], 3, 0.85, t, { step: i + 2 }), arrow([3.6, y], [5.6, 3 + (y - 3) * 0.6], { step: i + 2 }), ...crowd([6, 1.4], 3.3, 3.4, 60, {}).filter((_, k) => k % 5 === i).map((d) => ({ ...d, step: i + 2 }))];
  }),
  text([7.6, 0.7], "more people"),
);
export const miningMap = worldFigure(
  "A world map marking mining areas that drew people: the Appalachians, the coal and iron fields of western Europe, the Katanga copper belt, the Chota Nagpur Plateau, Manchuria and the gold fields of the Australian desert",
  [
    pin(-80, 38, "Appalachians", "n", { step: 1 }), pin(7, 51.5, "W. Europe", "n", { step: 1 }), pin(26.5, -11, "Katanga", "s", { step: 1 }), pin(85, 23.3, "Chota Nagpur", "n", { step: 1, tone: "good" }), pin(125, 44, "Manchuria", "n", { step: 1 }),
    pin(121.5, -30.7, "gold", "s", { step: 2, tone: "bad" }), pin(50, 24, "oil", "w", { step: 2, tone: "bad" }),
  ],
);
export const policyArrows = fig(
  "Two rows. Russia: an arrow points towards Siberia, where the government offered jobs and incentives to draw people in. Japan: an arrow points away from Tokyo, where the government pays people to move out",
  4.6,
  tag([1.8, 3.6], "people", { step: 1 }), arrow([2.9, 3.6], [6.4, 3.6], { step: 1, tone: "good" }), tag([8, 3.6], "Siberia", { step: 1, tone: "good" }), text([4.7, 4.1], "incentives to settle", { step: 1 }),
  tag([1.8, 1.4], "Tokyo", { step: 2, tone: "bad" }), arrow([2.8, 1.4], [6.4, 1.4], { step: 2, tone: "good" }), tag([8, 1.4], "elsewhere", { step: 2 }), text([4.7, 1.9], "incentives to leave", { step: 2 }),
);
export const cityChain = fig(
  "A chain of boxes: industries, jobs, more people, more services, with an arrow bending back from services to jobs",
  3.6,
  flow(2.5, ["industry", "jobs", "people", "services"], { steps: true }),
  arrow([8.6, 2], [8.6, 1], { step: 4 }), line([8.6, 1], [3.9, 1], { step: 4, tone: "muted" }), arrow([3.9, 1], [3.9, 2], { step: 4 }), text([6.2, 0.55], "services give jobs too", { step: 4 }),
);
export const highwayWorked = fig(
  "A road running across a rectangle of farmland. Before the road, three houses. After it, many houses in lines along both sides of the road",
  5,
  text([2.5, 4.6], "before"), box([2.5, 2.4], 4, 3.6, undefined, { tone: "muted" }), houses([[1.3, 1.5], [3.4, 3.2], [2.5, 2.2]], { size: 0.4 }),
  text([7.5, 4.6], "after the highway", { step: 1 }), box([7.5, 2.4], 4, 3.6, undefined, { tone: "muted", step: 1 }),
  line([5.5, 2.4], [9.5, 2.4], { tone: "bad", step: 1 }),
  houses([5.9, 6.5, 7.1, 7.7, 8.3, 8.9].flatMap((x): Pt[] => [[x, 2.6], [x, 1.75], [x, 3.3]]), { size: 0.4, step: 2 }),
);

// ---------------------------------------------------------------- C04 Birth rate, death rate and growth

export const populationTank = fig(
  "A tank marked population. Two arrows pour in at the top, births and people moving in; two arrows drain out at the bottom, deaths and people moving out",
  6,
  area([[2.6, 1.5], [7.4, 1.5], [7.4, 4.3], [2.6, 4.3]], { tone: "accent" }), text([5, 2.9], "population"),
  arrow([3.6, 5.5], [3.6, 4.4], { step: 1, tone: "good" }), text([2, 5.1], "births", { step: 1, tone: "good" }),
  arrow([3.6, 1.4], [3.6, 0.3], { step: 2, tone: "bad" }), text([2, 0.8], "deaths", { step: 2, tone: "bad" }),
  arrow([6.4, 5.5], [6.4, 4.4], { step: 3, tone: "good" }), text([8.2, 5.1], "people move in", { step: 3, tone: "good" }),
  arrow([6.4, 1.4], [6.4, 0.3], { step: 3, tone: "bad" }), text([8.3, 0.8], "people move out", { step: 3, tone: "bad" }),
);
export const perThousand = fig(
  "A block of 1,000 people drawn as a rectangle of dots. A small green box beside it stands for the babies born alive in one year and a small red box for the deaths in the same year",
  4.6,
  box([2.8, 2.4], 4.4, 3.4, undefined, { tone: "muted", step: 1 }), crowd([0.9, 0.9], 3.8, 3, 90, { step: 1 }), text([2.8, 4.4], "1,000 people", { step: 1 }),
  arrow([5.2, 3.2], [6.2, 3.2], { step: 2 }), box([8, 3.2], 3.4, 0.85, "births: CBR", { step: 2, tone: "good" }),
  arrow([5.2, 1.6], [6.2, 1.6], { step: 3 }), box([8, 1.6], 3.4, 0.85, "deaths: CDR", { step: 3, tone: "bad" }),
  text([8, 0.7], "in one year", { step: 4 }),
);
export const ratesByCountry = fig(
  "Paired bars of crude birth rate and crude death rate per 1,000 people in 2017. Niger 46.5 and 8.5, India 18.1 and 7.2, Sweden 11.5 and 9.1, Greece 8.2 and 11.6",
  6.4,
  box([3.2, 6], 0.4, 0.34, undefined, { tone: "good" }), text([3.55, 6], "birth rate", { left: true }), box([6.6, 6], 0.4, 0.34, undefined, { tone: "bad" }), text([6.95, 6], "death rate", { left: true }),
  ...([["Niger", 46.5, 8.5, 1], ["India", 18.1, 7.2, 2], ["Sweden", 11.5, 9.1, 2], ["Greece", 8.2, 11.6, 3]] as [string, number, number, number][]).flatMap(([n, b, d, step], i) => {
    const y = 4.9 - i * 1.3;
    return [text([1.2, y], n, { step }), box([2.4 + b / 16, y + 0.22], b / 8, 0.38, undefined, { step, tone: "good" }), text([2.5 + b / 8, y + 0.22], String(b), { step, left: true }), box([2.4 + d / 16, y - 0.22], d / 8, 0.38, undefined, { step, tone: "bad" }), text([2.5 + d / 8, y - 0.22], String(d), { step, left: true })];
  }),
);
export const growthBars = fig(
  "Two columns: an earlier population of 2,00,000 and a present population of 2,10,000. The extra piece on top of the second column is marked 10,000, growth of 5 per cent",
  5.6,
  box([3, 2.4], 1.8, 3, undefined, { tone: "muted", step: 1 }), text([3, 0.5], "earlier", { step: 1 }), text([3, 4.3], "2,00,000", { step: 1 }),
  box([6.4, 2.4], 1.8, 3, undefined, { tone: "muted", step: 2 }), box([6.4, 4.15], 1.8, 0.5, undefined, { tone: "good", step: 2 }), text([6.4, 0.5], "present", { step: 2 }), text([6.4, 4.8], "2,10,000", { step: 2 }),
  text([7.5, 4.15], "+10,000", { step: 3, left: true, tone: "good" }), text([7.5, 2.6], "+5%", { step: 4, left: true, tone: "good" }),
);
export const cbrWorked = fig(
  "The working for the city: births 3,250 and deaths 2,986 in a population of 2,23,000 give 14.57 births and 13.39 deaths per 1,000, shown as two bars, the birth bar a little longer",
  4,
  bars([["births", 14.57, { tone: "good", step: 2 }, "14.57"], ["deaths", 13.39, { tone: "bad", step: 3 }, "13.39"]], { top: 2.9, row: 1.1, length: 6 }),
  text([5, 3.7], "per 1,000 people in 2019"), text([5, 0.8], "births ahead: natural growth", { step: 4 }),
);

// ---------------------------------------------------------------- C05 Demographic transition

const BIRTH: Pt[] = [[0.6, 5.1], [1.1, 5.3], [1.7, 5], [2.4, 5.2], [4.2, 5.1], [6, 2.5], [6.9, 2.1], [7.8, 2.2], [9.6, 1.5]];
const DEATH: Pt[] = [[0.6, 4.9], [1.1, 4.7], [1.7, 5.1], [2.4, 4.8], [4.2, 2.6], [6, 2], [6.9, 2], [7.8, 1.95], [9.6, 2.1]];
const PEOPLE: Pt[] = [[0.6, 1.1], [2.4, 1.2], [4.2, 3], [6, 4.6], [7.8, 5.2], [9.6, 4.9]];
const EDGES = [0.6, 2.4, 4.2, 6, 7.8, 9.6];
const between = (a: Pt[], b: Pt[], x0: number, x1: number): Pt[] => [...a.filter(([x]) => x >= x0 && x <= x1), ...b.filter(([x]) => x >= x0 && x <= x1).reverse()];
const curves = (steps: { stage?: boolean } = {}): FigureElement[] => {
  const s = (i: number) => (steps.stage ? { step: i } : {});
  const B = smooth(BIRTH), D = smooth(DEATH), P = smooth(PEOPLE);
  const part = (pts: Pt[], i: number) => pts.filter(([x]) => x >= EDGES[i] - 0.001 && x <= EDGES[i + 1] + 0.001);
  return [
    line([0.5, 0.8], [9.8, 0.8], { tone: "muted" }), arrow([0.5, 0.8], [0.5, 6.2]),
    area(between(B, D, 2.4, 6.9), { tone: "good", ...(steps.stage ? { step: 2 } : {}) }),
    ...[0, 1, 2, 3, 4].flatMap((i): FigureElement[] => [
      { kind: "curve", points: part(B, i), tone: "accent", ...s(i + 1) },
      { kind: "curve", points: part(D, i), tone: "bad", ...s(i + 1) },
      { kind: "curve", points: part(P, i), tone: "good", dashed: true, ...s(i + 1) },
      text([(EDGES[i] + EDGES[i + 1]) / 2, 0.35], String(i + 1), s(i + 1)),
      ...(i ? [line([EDGES[i], 0.8], [EDGES[i], 6], { tone: "muted", dashed: true })] : []),
    ]),
  ];
};
export const transitionGraph = fig(
  "The demographic transition graph, rates against time in five stages. Birth and death rates start high together; in stage 2 the death rate falls while the birth rate stays high; in stage 3 the birth rate falls; in stage 4 both are low; in stage 5 the birth rate dips below the death rate. A dashed line, total population, rises fastest in stage 2 and bends down in stage 5. The gap between the rates is shaded as natural increase",
  7,
  curves({ stage: true }), text([3.4, 5.6], "birth rate", { step: 2, tone: "accent" }), text([2.6, 3.1], "death rate", { step: 2, tone: "bad" }), text([6.6, 5.5], "population", { step: 3, tone: "good" }), text([5, 6.6], "stages of growth"),
);
export const stagesOneTwo = fig(
  "Two pairs of columns. Stage 1: birth rate and death rate both tall. Stage 2: the birth rate still tall, the death rate much shorter, with the gap between them marked fast growth",
  5.4,
  columns([4, 3.9], { at: [1, 1], w: 2.4, h: 3.2, max: 4, gap: 0.2, tone: ["accent", "bad"], step: 1, names: ["births", "deaths"] }), text([2.2, 0.1], "stage 1", { step: 1 }),
  columns([4, 1.6], { at: [6, 1], w: 2.4, h: 3.2, max: 4, gap: 0.2, tone: ["accent", "bad"], step: 3, names: ["births", "deaths"] }), text([7.2, 0.1], "stage 2", { step: 3 }),
  text([7.2, 4.9], "gap: population explosion", { step: 5, tone: "bad" }),
);
export const stagesThreeFive = fig(
  "Three pairs of columns. Stage 3: births above deaths but falling. Stage 4: births and deaths both low and almost equal. Stage 5: births slightly below deaths",
  5,
  ...([["stage 3", 2.6, 1.4, 1], ["stage 4", 1.4, 1.3, 3], ["stage 5", 0.9, 1.25, 5]] as [string, number, number, number][]).flatMap(([t, b, d, step], i) => [
    ...columns([b, d], { at: [0.6 + i * 3.3, 1], w: 2.2, h: 3.2, max: 3, gap: 0.2, tone: ["accent", "bad"], step }), text([1.7 + i * 3.3, 0.5], t, { step }),
  ]),
  text([5, 4.6], "births, then deaths, in each pair"),
);
export const stageCountries = worldFigure(
  "A world map marking the book's examples. Stage 2: Niger, Congo and Uganda in Africa. Stage 3: China and India. Stage 4: the United States. Stage 5: Sweden and Finland",
  [
    pin(8, 17, "Niger 2", "n", { step: 1, tone: "bad" }), pin(23, -3, "Congo 2", "s", { step: 1, tone: "bad" }),
    pin(104, 35, "China 3", "n", { step: 2 }), pin(79, 22, "India 3", "s", { step: 2 }),
    pin(-98, 39, "USA 4", "n", { step: 3, tone: "good" }), pin(15, 62, "Sweden 5", "w", { step: 4, tone: "good" }),
  ],
);
export const stageTest = fig(
  "A decision chart. First question: is the birth rate below the death rate? Yes leads to stage 5. No leads to: are both high? Yes leads to stage 1. No leads to: are both low and nearly equal? Yes leads to stage 4. No leads to a last box: birth rate still high, stage 2, or falling, stage 3",
  6.4,
  box([3.6, 5.7], 5.6, 0.85, "births below deaths?", { step: 1 }), arrow([6.5, 5.7], [7.6, 5.7], { step: 1 }), tag([8.6, 5.7], "stage 5", { step: 1, tone: "good" }), arrow([3.6, 5.2], [3.6, 4.55], { step: 2 }),
  box([3.6, 4.1], 5.6, 0.85, "both high?", { step: 2 }), arrow([6.5, 4.1], [7.6, 4.1], { step: 2 }), tag([8.6, 4.1], "stage 1", { step: 2, tone: "good" }), arrow([3.6, 3.6], [3.6, 2.95], { step: 3 }),
  box([3.6, 2.5], 5.6, 0.85, "both low, nearly equal?", { step: 3 }), arrow([6.5, 2.5], [7.6, 2.5], { step: 3 }), tag([8.6, 2.5], "stage 4", { step: 3, tone: "good" }), arrow([3.6, 2], [3.6, 1.35], { step: 4 }),
  box([3.6, 0.9], 6.4, 0.85, "births high: 2; falling: 3", { step: 4 }),
);
export const transitionPlain = fig("The demographic transition graph in five numbered stages: birth rate and death rate both high, then the death rate falls, then the birth rate, then both low, then the birth rate below the death rate", 6.6, curves(), text([3.4, 5.6], "births", { tone: "accent" }), text([2.9, 3], "deaths", { tone: "bad" }));
export const factorTable = fig(
  "A table of factors that draw people and factors that keep them away. Relief: plains, mountains. Climate: equable, extreme. Water: river valleys, dry desert. Soil: loam and black soil, thin soil",
  5,
  table(["", "draws people", "keeps them few"], [["relief", "plain", "steep slopes"], ["climate", "equable", "extreme"], ["water", "river valley", "dry desert"], ["soil", "loam, black", "thin, stony"]], { top: 4.6, widths: [2, 3.6, 3.9], steps: true, tones: [undefined, "good", "bad"] }),
);
