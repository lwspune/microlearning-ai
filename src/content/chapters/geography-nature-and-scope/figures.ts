import type { Figure, FigureElement, Pt } from "../../types.ts";
import { BALBHARATI_XII_GEO, bookFigure } from "../../../figures/book.ts";
import { area, arrow, box, circle, fig, flow, line, table, tag, text } from "../../../figures/draw.ts";
import { curve, houses, whole } from "../../../figures/geography.ts";

/**
 * Geography: Nature and Scope drawings, after Balbharati Std XII Geography, Ch. 8. The book prints the captions of
 * Figs. 8.2 and 8.3 the wrong way round: the round map is the usual reconstruction of Hecataeus's, the other is Strabo's.
 */
type Tone = FigureElement["tone"];
const book = (name: string, ratio: number, figNo: string, alt: string): Figure =>
  bookFigure({ src: `/figures/geography-nature-and-scope/${name}.webp`, ratio, book: BALBHARATI_XII_GEO, fig: figNo, alt });

// ---------------------------------------------------------------- C01 Branches of geography

export const twoBranches = fig(
  "Geography at the top with two branches: physical geography, the natural earth, and human geography, people and their work; a line between the two shows that they act on each other",
  5.4,
  tag([5, 4.7], "geography", { tone: "accent" }), arrow([4.2, 4.2], [2.8, 3.3], { step: 1 }), box([2.5, 2.8], 3.8, 0.9, "physical", { step: 1, tone: "good" }), text([2.5, 2], "land, air, water, life", { step: 1 }), arrow([5.8, 4.2], [7.2, 3.3], { step: 2 }), box([7.5, 2.8], 3.8, 0.9, "human", { step: 2, tone: "bad" }), text([7.5, 2], "people, their work", { step: 2 }), arrow([3.6, 1.2], [6.4, 1.2], { step: 3 }), arrow([6.4, 1.2], [3.6, 1.2], { step: 3 }), text([5, 0.6], "each acts on the other", { step: 3 }),
);
export const spheres = fig(
  "A slice of the earth's surface. Rock below is the lithosphere, the sea is the hydrosphere, the air above is the atmosphere, and trees and animals are the biosphere",
  5.6,
  area([[0.2, 0.3], [9.8, 0.3], [9.8, 1.2], [6.6, 1.2], [5.6, 2.4], [3.9, 2.6], [2.6, 4], [1.6, 2.9], [0.2, 2.5]], { step: 1, tone: "muted" }), text([2.4, 1.4], "lithosphere: rock", { step: 1 }), area([[5.75, 2.2], [9.8, 2.2], [9.8, 1.2], [6.6, 1.2]], { step: 3, tone: "accent" }), text([8.2, 1.7], "hydrosphere", { step: 3 }), curve([[5.6, 4.4], [6.4, 4.8], [7.2, 4.4]], { step: 2, tone: "accent" }), curve([[7, 4.5], [7.8, 4.9], [8.6, 4.5]], { step: 2, tone: "accent" }), text([7.2, 5.2], "atmosphere: air", { step: 2 }), ...[4.1, 4.6, 5.1].flatMap((x) => [line([x, 2.5], [x, 2.8], { step: 4, tone: "good" }), circle([x, 3], 0.24, { step: 4, tone: "good" })]), text([5.4, 3.6], "biosphere: life", { step: 4, tone: "good" }),
);
export const humanBranches = fig(
  "Human geography in the middle with branches round it: population, economic, political, social, historical and settlement geography",
  5.8,
  tag([5, 2.9], "human geography", { tone: "bad" }), ...([["population", 1.5, 4.8], ["economic", 5, 5.2], ["political", 8.6, 4.8], ["social", 1.4, 1], ["historical", 5, 0.5], ["settlements", 8.4, 1]] as [string, number, number][]).flatMap(([t, x, y]) => [tag([x, y], t, { step: 1 }), arrow([5 + (x - 5) * 0.4, 2.9 + (y - 2.9) * 0.28], [5 + (x - 5) * 0.72, 2.9 + (y - 2.9) * 0.74], { step: 1 })]),
);
export const sortTopics = fig(
  "Four rows. Soil types: physical. Migration: human. Ocean currents: physical. Trade: human",
  5.2,
  table(["topic", "branch"], [["soil types", "physical"], ["migration", "human"], ["ocean currents", "physical"], ["trade between lands", "human"]], { top: 4.8, widths: [4.8, 3], steps: true, tones: [undefined, "good"] }),
);
export const bothSides = fig(
  "A flood plain: the river, a physical feature, brings soil; farms and villages, human features, grow beside it; a dam built by people changes the river",
  4.8,
  box([2.2, 3.6], 4.1, 0.9, "river brings soil", { step: 1, tone: "good" }), arrow([4.35, 3.6], [5.65, 3.6], { step: 1 }), box([7.8, 3.6], 4.1, 0.9, "farms, villages", { step: 1, tone: "bad" }), box([7.8, 1.4], 4.1, 0.9, "people build a dam", { step: 2, tone: "bad" }), arrow([5.65, 1.4], [4.35, 1.4], { step: 2 }), box([2.2, 1.4], 4.1, 0.9, "river changes", { step: 2, tone: "good" }), arrow([7.8, 3.1], [7.8, 1.9], { step: 2 }),
);

// ---------------------------------------------------------------- C02 The nature of geography

export const questions = fig(
  "Four questions of a geographer round a map pin: where, what, when and why",
  5,
  circle([5, 2.5], 0.8, { tone: "accent" }), text([5, 2.5], "place"), ...([["where?", 2, 4.1, 1], ["what?", 8, 4.1, 1], ["when?", 2, 0.9, 2], ["why?", 8, 0.9, 3]] as [string, number, number, number][]).flatMap(([t, x, y, step]) => [tag([x, y], t, { step, tone: step === 1 ? "good" : step === 2 ? "accent" : "bad" }), line([5 + (x - 5) * 0.28, 2.5 + (y - 2.5) * 0.35], [5 + (x - 5) * 0.68, 2.5 + (y - 2.5) * 0.72], { step })]),
);
export const spaceTime = fig(
  "Three sketch maps of one town in 1950, 1990 and 2020. The cluster of houses grows from map to map",
  4.6,
  ...([["1950", 1], ["1990", 2], ["2020", 3]] as [string, number][]).flatMap(([t], i) => {
    const pts: Pt[] = [[0, 0], [0.5, 0.35], [-0.5, 0.3], [0.45, -0.45], [-0.45, -0.5], [0, 0.75], [0.95, 0], [-0.95, -0.1], [0, -0.95], [0.95, 0.75], [-0.9, 0.8], [0.9, -0.9]];
    return [box([1.7 + i * 3.3, 2.7], 2.8, 2.8, undefined, { step: i < 1 ? 1 : 2, tone: "muted" }), ...houses(pts.slice(0, [2, 6, 12][i]).map(([x, y]): Pt => [1.7 + i * 3.3 + x, 2.6 + y]), { size: 0.3, step: i < 1 ? 1 : 2 }), text([1.7 + i * 3.3, 0.8], t, { step: i < 1 ? 1 : 2 })];
  }),
);
export const causeEffect = fig(
  "A chain of cause and effect: heavy rain and clay soil, then rice fields, then a rice market town",
  4.2,
  flow(3, ["rain, clay soil", "rice", "rice mills"], { steps: [1, 2, 2], tones: ["good", "accent", "bad"] }), text([5, 1.6], "what causes what?", { step: 2 }),
);
export const hecataeus = book("hecataeus", 1.006, "Fig. 8.3", "An old map of the world as a circle. Europe is at the top, Libya, the old name for Africa, below, and Asia to the right, all round the Mediterranean Sea, with a ring of ocean outside");
export const strabo = book("strabo", 2.064, "Fig. 8.2", "An old map of the known world as one long island in a shaded ocean. Britain and Italy lie to the west, Libya to the south-west, Asia, the Indus and India to the east");
export const dualism = fig(
  "Two scales. Determinism: a large box of nature over a small box of man. Possibilism: a large box of man with choices, over a small box of nature",
  5.2,
  text([2.5, 4.8], "determinism", { step: 1, tone: "good" }), box([2.5, 3.3], 4, 1.7, "nature decides", { step: 1, tone: "good" }), arrow([2.5, 2.4], [2.5, 1.7], { step: 1 }), box([2.5, 1.2], 1.6, 0.8, "man", { step: 1, tone: "bad" }), text([7.5, 4.8], "possibilism", { step: 2, tone: "bad" }), box([7.5, 3.3], 4, 1.7, "man chooses", { step: 2, tone: "bad" }), arrow([7.5, 2.4], [7.5, 1.7], { step: 2 }), box([7.5, 1.2], 1.9, 0.8, "nature", { step: 2, tone: "good" }), text([5, 0.4], "two views: dualism", { step: 3 }),
);
export const desertWorked = fig(
  "Two views of a desert farm. View one: no rain, so no farming: determinism. View two: a canal is dug and wheat grows: possibilism",
  4.6,
  box([2.4, 3.5], 4.2, 0.9, "no rain, no farms", { step: 1, tone: "good" }), arrow([4.6, 3.5], [5.9, 3.5], { step: 1 }), tag([7.9, 3.5], "determinism", { step: 1, tone: "good" }), box([2.4, 1.3], 4.2, 0.9, "canal, then wheat", { step: 2, tone: "bad" }), arrow([4.6, 1.3], [5.9, 1.3], { step: 2 }), tag([7.9, 1.3], "possibilism", { step: 2, tone: "bad" }),
);

// ---------------------------------------------------------------- C03 Skills of a geographer

export const skillChain = fig(
  "Six skills in order, three to a row: observe, collect data, organise; then draw maps and graphs, analyse, write the report",
  4.8,
  ...([["observe", 1.7, 3.6, 1], ["collect data", 5, 3.6, 1], ["organise it", 8.3, 3.6, 2], ["map, graph", 8.3, 1.2, 2], ["analyse", 5, 1.2, 3], ["report", 1.7, 1.2, 3]] as [string, number, number, number][]).map(([t, x, y, step]) => box([x, y], 2.85, 0.95, t, { step, tone: step === 1 ? "good" : step === 2 ? "accent" : "bad" })), arrow([3.15, 3.6], [3.55, 3.6], { step: 1 }), arrow([6.4, 3.6], [6.9, 3.6], { step: 2 }), arrow([8.3, 3], [8.3, 1.8], { step: 2 }), arrow([6.9, 1.2], [6.4, 1.2], { step: 3 }), arrow([3.6, 1.2], [3.1, 1.2], { step: 3 }),
);
export const dataSources = fig(
  "Three ways to collect data, each with a picture word: a field survey with instruments, photographs from the air, images from a satellite",
  5.2,
  ...(["satellite image", "air photograph", "field survey"] as string[]).flatMap((t, i) => [box([2.6, 4.4 - i * 1.5], 4.2, 0.9, t, { step: 1, tone: (["bad", "accent", "good"] as Tone[])[i] }), arrow([4.9, 4.4 - i * 1.5], [7, 3.4 - i * 0.55], { step: 1 })]), tag([8.3, 2.85], "data", { step: 2, tone: "good" }),
);
const months: [string, number][] = [["J", 2], ["F", 1], ["M", 3], ["A", 12], ["M", 34], ["J", 116], ["J", 188], ["A", 122], ["S", 121], ["O", 78], ["N", 30], ["D", 5]];
export const tableToGraph = fig(
  "Twelve bars of monthly rain in an example town: almost nothing from January to April, a steep rise in June, the highest in July and a fall after September",
  5.2,
  line([0.6, 1], [9.6, 1]), ...months.flatMap(([m, v], i) => [box([1.05 + i * 0.75, 1 + v / 110 + 0.01], 0.5, Math.max(v / 55, 0.05), undefined, { step: 1, tone: v > 100 ? "accent" : "muted" }), text([1.05 + i * 0.75, 0.55], m, { step: 1 })]), text([2.6, 4], "rain, mm a month", { step: 1 }), text([8.4, 4], "monsoon", { step: 2, tone: "bad" }), arrow([7.6, 3.8], [6.4, 3.4], { step: 2, tone: "bad" }),
);
export const stats = fig(
  "A scatter of points rising from left to right with a straight line through them: distance from the sea against the yearly range of temperature, an example",
  5.4,
  arrow([1, 0.9], [9.4, 0.9]), arrow([1, 0.9], [1, 5]), ...([[1.6, 1.5], [2.4, 1.6], [3.1, 2.3], [4, 2.3], [4.7, 3], [5.6, 3], [6.4, 3.7], [7.3, 3.8], [8.1, 4.4]] as Pt[]).map((at) => ({ kind: "point" as const, at, small: true, step: 1, tone: "accent" as Tone })), line([1.3, 1.25], [8.6, 4.6], { step: 2, tone: "bad" }), text([5.4, 0.4], "distance from the sea", { step: 1 }), text([3.3, 4.8], "range of temperature", { step: 1 }), text([7.4, 2.2], "they rise together", { step: 2, tone: "bad" }),
);
export const wellWorked = fig(
  "A study of falling wells in four boxes: measure water in 30 wells, put it in a table and on a map, compare with rainfall, report to the village",
  5.8,
  ...["measure 30 wells", "table and map", "compare with rainfall", "report to the village"].flatMap((t, i) => [box([5, 5.2 - i * 1.45], 6, 0.9, t, { step: i + 1, tone: (["good", "accent", "accent", "bad"] as Tone[])[i] }), ...(i ? [arrow([5, 6.15 - i * 1.45], [5, 5.7 - i * 1.45], { step: i + 1 })] : [])]),
);

// ---------------------------------------------------------------- C04 Links with other subjects

export const linksBook = book("links", 0.986, "Fig. 8.4", "The book's wheel of geography. Yellow third, physical geography: geology with geomorphology, meteorology with climatology, biology with biogeography, pedology with geography of soils. Pink third, human geography: demography, sociology, psychology, economics, political science and history, each with its branch. Blue third, techniques: engineering with remote sensing, statistics, geodesy with cartography, computer science with geographic information systems");
export const overlap = fig(
  "Two overlapping circles, geography and economics; the part they share is economic geography",
  5,
  circle([3.6, 2.7], 2.1, { step: 1, tone: "good" }), circle([6.4, 2.7], 2.1, { step: 1, tone: "bad" }), text([2.7, 2.7], "geography", { step: 1, tone: "good" }), text([7.4, 2.7], "economics", { step: 1, tone: "bad" }), text([5, 0.3], "shared: economic geography", { step: 2 }), arrow([5, 0.7], [5, 1.7], { step: 2 }),
);
export const physicalPairs = fig(
  "A table pairing subjects with branches. Geology, geomorphology. Meteorology, climatology. Hydrology, oceanography. Pedology, geography of soils",
  5.4,
  table(["subject", "branch"], [["geology", "geomorphology"], ["meteorology", "climatology"], ["hydrology", "oceanography"], ["pedology", "geography of soils"]], { top: 5, widths: [3.2, 4.6], steps: true, tones: ["accent", "good"] }),
);
export const humanPairs = fig(
  "A table pairing subjects with branches. Demography, population geography. Economics, economic. Political science, political. History, historical. Sociology, social",
  6.2,
  table(["subject", "branch"], [["demography", "population"], ["economics", "economic"], ["political science", "political"], ["history", "historical"], ["sociology", "social"]], { top: 5.8, widths: [4.1, 3.4], steps: true, tones: ["accent", "bad"] }),
);
export const toolPairs = fig(
  "A table of tools borrowed. Mathematics gives map projections, statistics gives data analysis, computer science gives GIS",
  4.4,
  table(["subject", "gives geography"], [["mathematics", "map projections"], ["statistics", "data analysis"], ["computing", "GIS"]], { top: 3.9, widths: [3.3, 4.4], steps: true, tones: ["accent", "good"] }),
);
export const dengueWorked = fig(
  "A study of a disease in the centre fed by four subjects: medicine, weather, population, maps",
  5,
  tag([5, 2.5], "where dengue spreads", { tone: "good" }), ...([["biology", 1.7, 4.2, 1], ["meteorology", 8.2, 4.2, 2], ["demography", 1.9, 0.8, 3], ["computing: map", 7.9, 0.8, 4]] as [string, number, number, number][]).flatMap(([t, x, y, step]) => [tag([x, y], t, { step }), arrow([x + (5 - x) * 0.2, y + (2.5 - y) * 0.33], [x + (5 - x) * 0.45, y + (2.5 - y) * 0.7], { step })]),
);

// ---------------------------------------------------------------- C05 Trends and careers

const layer = (y: number, label: string, step: number, tone: Tone): FigureElement[] => [area([[1, y], [5.4, y], [6.6, y + 0.9], [2.2, y + 0.9]], { step, tone }), text([8.4, y + 0.45], label, { step, tone })];
export const gisLayers = fig(
  "Four sheets one above another over the same place: relief, rivers, roads, people; together they make one map",
  5.6,
  ...layer(0.5, "relief", 1, "muted"), ...layer(1.7, "rivers", 1, "accent"), ...layer(2.9, "roads", 1, "bad"), ...layer(4.1, "people", 1, "good"), line([3.8, 0.95], [3.8, 4.55], { step: 2, dashed: true }), text([3.8, 5.3], "one place, many layers", { step: 2 }),
);
export const gps = fig(
  "Four satellites above; dashed lines run down from each to one phone on the ground",
  5,
  ...([[1.2, 4], [3.8, 4.5], [6.2, 4.5], [8.8, 4]] as Pt[]).flatMap((p) => [box(p, 0.8, 0.45, undefined, { step: 1, tone: "accent" }), line([p[0], p[1] - 0.25], [5, 1.4], { step: 1, dashed: true })]), box([5, 1], 0.5, 0.8, undefined, { step: 2, tone: "good" }), text([7.4, 1], "18.5° N, 73.9° E", { step: 2, tone: "good" }), text([2.8, 1], "your phone", { step: 2 }),
);
export const models = fig(
  "A chain: data of past years, computer model, forecast. Below it, examples: weather, sea level, city growth",
  4.4,
  flow(3.2, ["past data", "computer model", "forecast"], { steps: [1, 1, 2], tones: ["good", "accent", "bad"] }), text([5, 1.9], "weather, sea level, soil erosion,", { step: 2 }), text([5, 1.2], "population, city growth", { step: 2 }),
);
export const careers = fig(
  "A table of careers and the branch each needs. Cartographer, map making and GIS. Climatologist, climatology. Urban planner, urban geography. Tour operator, tourism. Census officer, population geography",
  6.2,
  table(["career", "branch"], [["cartographer", "cartography, GIS"], ["climatologist", "climatology"], ["urban planner", "urban geography"], ["census officer", "population"], ["tour operator", "tourism"]], { top: 5.8, widths: [3.7, 4.2], steps: true, tones: ["accent", "good"] }),
);
export const sustainable = fig(
  "Balance: use of resources on one side and care of nature on the other, resting on the point geography",
  4.8,
  line([1.6, 2.6], [8.4, 2.6], { tone: "accent" }), area([[5, 2.5], [4.4, 1.3], [5.6, 1.3]], { tone: "muted" }), box([2.4, 3.3], 3.5, 0.9, "use resources", { step: 1, tone: "bad" }), box([7.6, 3.3], 3.5, 0.9, "care for nature", { step: 2, tone: "good" }), text([5, 0.8], "sustainable development", { step: 2 }),
);
export const busWorked = fig(
  "Planning a new bus stop in four layers: homes, roads, schools, and the best spot where they meet",
  5,
  ...["layer 1: homes", "layer 2: roads", "layer 3: schools"].flatMap((t, i) => [box([2.4, 4.2 - i * 1.5], 4, 0.9, t, { step: i + 1 }), arrow([4.5, 4.2 - i * 1.5], [6.1, 3.2 - i * 0.5], { step: i + 1 })]), box([7.9, 2.7], 3.4, 0.95, "best bus stop", { step: 4, tone: "good" }),
);
export const trendsIdea = fig(
  "Left, a paper map and a pencil; right, a phone with a pin; an arrow from past to present",
  4.4,
  box([2, 2.8], 3, 1.8, "paper map", { step: 1, tone: "muted" }), arrow([3.7, 2.8], [5.6, 2.8], { step: 2 }), box([7.4, 2.8], 3.2, 1.8, "GIS and GPS", { step: 2, tone: "good" }), text([2, 1.3], "then", { step: 1 }), text([7.4, 1.3], "now: on computers", { step: 2 }), text([5, 0.5], "skills lead to careers", { step: 3, tone: "good" }),
);
export const spheresWhole = whole(spheres);
export const wellWhole: Figure = { ...wellWorked, elements: wellWorked.elements.map((e) => (e.step === 4 ? { ...e, step: 3 } : e)) };
/** The rain graph without the word "monsoon": the item asks for the season. */
export const tableStem: Figure = { ...tableToGraph, alt: "Twelve bars of monthly rain in millimetres: J 2, F 1, M 3, A 12, M 34, J 116, J 188, A 122, S 121, O 78, N 30, D 5", elements: whole(tableToGraph).elements.slice(0, -2) };
