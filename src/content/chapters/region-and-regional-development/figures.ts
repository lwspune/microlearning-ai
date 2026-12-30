import type { FigureElement, Pt } from "../../types.ts";
import { BALBHARATI_XII_GEO, bookFigure } from "../../../figures/book.ts";
import { area, arrow, box, circle, fig, flow, line, table, tag, text } from "../../../figures/draw.ts";
import { card, crowd, houses, note, patch, pin } from "../../../figures/geography.ts";
import { worldFigure } from "../../../figures/maps/world.ts";

/** Region and Regional Development drawings, after Balbharati Std XII Geography, Ch. 7; regions A to E are the book's own unnamed examples. */
type Tone = FigureElement["tone"];
/** A closed uneven outline round a centre: a region on a sketch map. */
const blob = ([x, y]: Pt, rx: number, ry: number): Pt[] => Array.from({ length: 24 }, (_, i): Pt => { const a = (i * Math.PI) / 12, k = 1 + 0.09 * Math.sin(3 * a + 1) + 0.06 * Math.cos(5 * a); return [Math.round((x + rx * k * Math.cos(a)) * 1000) / 1000, Math.round((y + ry * k * Math.sin(a)) * 1000) / 1000]; });

// ---------------------------------------------------------------- C01 What is a region?

export const commonFeature = fig(
  "A sketch map divided in two by a boundary. On the left every spot is hilly, with small peaks; on the right every spot is flat with fields. Each side is a region",
  5.2,
  area(blob([2.6, 2.8], 2.1, 1.7), { step: 1, tone: "good" }), ...([[1.7, 3.4], [2.9, 3.6], [2.1, 2.2], [3.3, 2.3]] as Pt[]).map(([x, y]) => area([[x - 0.4, y - 0.3], [x + 0.4, y - 0.3], [x, y + 0.4]], { step: 1, tone: "good" })), text([2.6, 0.5], "all hills: one region", { step: 1, tone: "good" }),
  area(blob([7.4, 2.8], 2.1, 1.7), { step: 2, tone: "accent" }), ...([[6.6, 3.4], [7.9, 3.5], [6.9, 2.2], [8.2, 2.3]] as Pt[]).map((p) => box(p, 0.8, 0.45, undefined, { step: 2, tone: "accent" })), text([7.4, 0.5], "all plain: another", { step: 2 }),
);
export const basisCards = fig(
  "Two cards. Natural bases of a region: relief, climate, soil, vegetation. Human bases: government, language, economy",
  5,
  card(2.6, 4.5, 4.2, "natural", ["relief", "climate", "soil", "plants"], { step: 1, tone: "good" }), card(7.4, 4.5, 4.2, "human", ["government", "language", "economy"], { step: 2, tone: "accent" }),
);
export const deserts = worldFigure(
  "A world map marking four deserts on different continents: the Sahara, the Arabian, the Thar and the Gobi",
  [patch(8, 23, 20, 6, { step: 1, tone: "bad" }), note(0, 11, "Sahara", { step: 1, tone: "bad" }), patch(47, 21, 6, 6, { step: 1, tone: "bad" }), note(44, -3, "Arabian", { step: 1, tone: "bad" }), pin(71.5, 27, "Thar", "n", { step: 1, tone: "bad" }), patch(104, 43, 11, 3.5, { step: 1, tone: "bad" }), note(95, 53, "Gobi", { step: 1, tone: "bad" })],
);
export const rangesMap = worldFigure(
  "A world map marking four mountain ranges: the Rockies in North America, the Alps in Europe, the Himalaya in Asia, and the Western Ghats in India",
  [pin(-112, 46, "Rockies", "w", { step: 1, tone: "good" }), pin(10, 46.5, "Alps", "n", { step: 1, tone: "good" }), pin(85, 28.5, "Himalaya", "n", { step: 1, tone: "good" }), pin(75, 14, "Western Ghats", "s", { step: 1, tone: "good" })],
);
export const attributes = fig(
  "A sketched region with its four marks labelled: location by latitude and longitude lines, extent across it, a boundary line round it, and a smaller region inside it",
  5.6,
  line([0.4, 3], [6.6, 3], { step: 1, tone: "muted", dashed: true }), line([3.4, 0.4], [3.4, 5.4], { step: 1, tone: "muted", dashed: true }), text([8.2, 4.6], "location", { step: 1 }), area(blob([3.4, 2.9], 2.4, 1.9), { step: 2, tone: "good" }), text([8.2, 3.6], "extent", { step: 2, tone: "good" }), line([5.9, 2.4], [7.2, 2.6], { step: 3, tone: "bad" }), text([8.3, 2.6], "boundary", { step: 3, tone: "bad" }), area(blob([2.7, 2.4], 0.9, 0.7), { step: 4, tone: "accent" }), text([8.2, 1.6], "sub-region", { step: 4 }), line([3.6, 2.1], [7, 1.6], { step: 4 }),
);
export const nested = fig(
  "Four boxes one inside another: State, district, taluka, village",
  6,
  box([5, 3], 9.2, 5.6, undefined, { step: 1, tone: "muted" }), text([5, 5.3], "State: Maharashtra", { step: 1 }), box([5, 2.6], 7.2, 4.2, undefined, { step: 1, tone: "accent" }), text([5, 4.2], "district: Pune", { step: 1 }), box([5, 2.1], 5.2, 2.8, undefined, { step: 2, tone: "good" }), text([5, 3], "taluka: Haveli", { step: 2, tone: "good" }), box([5, 1.6], 3.2, 1.3, "a village", { step: 2, tone: "bad" }),
);
export const oddOne = fig(
  "Three rows with the common feature of each group. Thar, Sahara, Gobi: desert. Alps, Rockies, Satpuda: mountain. Konkan, Vidarbha, Khandesh: part of Maharashtra",
  4.4,
  table(["places", "in common"], [["Thar, Sahara, Gobi", "desert"], ["Alps, Rockies", "mountains"], ["Konkan, Vidarbha", "in Maharashtra"]], { top: 3.9, widths: [4.7, 4], steps: true, tones: [undefined, "good"] }),
);

// ---------------------------------------------------------------- C02 Formal and functional regions

export const formalBook = bookFigure({ src: "/figures/region-and-regional-development/formal-functional.webp", ratio: 2.022, book: BALBHARATI_XII_GEO, fig: "Fig. 7.1", alt: "The book's sketch of formal regions, inside black boundaries, overlapped by the red dashed circles of functional regions. Arrows spread out from a TV tower, a Wi-Fi point, a milk collection centre and a pizza outlet, and the circles cross the black boundaries" });
export const twoKinds = fig(
  "Left, a formal region: an outlined area filled evenly with rice fields. Right, a functional region: a centre with arrows running out to a dashed circle",
  5.4,
  area(blob([2.5, 3], 2, 1.7), { step: 1, tone: "good" }), ...([[1.5, 3.6], [2.7, 3.9], [3.5, 3.2], [1.5, 2.6], [2.5, 2.9], [3, 2]] as Pt[]).map((p) => box(p, 0.55, 0.3, undefined, { step: 1, tone: "good" })), text([2.5, 0.6], "alike all through", { step: 1, tone: "good" }),
  circle([7.5, 3], 1.9, { step: 2, tone: "bad", dashed: true }), ...Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3 + 0.3; return arrow([7.5 + 0.4 * Math.cos(a), 3 + 0.4 * Math.sin(a)], [7.5 + 1.7 * Math.cos(a), 3 + 1.7 * Math.sin(a)], { step: 2, tone: "bad" }); }), circle([7.5, 3], 0.25, { step: 2, tone: "bad" }), text([7.5, 0.6], "tied to a centre", { step: 2, tone: "bad" }),
);
export const pmr = fig(
  "The Pune Metropolitan Region: the city as core, villages round it. Vegetables, milk and flowers go in; money and jobs come out",
  5.8,
  circle([5, 3], 1.1, { step: 1, tone: "bad" }), text([5, 3], "Pune city", { step: 1 }), circle([5, 3], 2.6, { step: 1, tone: "good", dashed: true }), ...houses([[3, 4], [7, 4.1], [3.1, 1.7], [6.9, 1.7]], { size: 0.45, step: 1, tone: "good" }), arrow([3.3, 3.3], [3.9, 3.15], { step: 2, tone: "good" }), arrow([6.1, 2.8], [6.9, 2.7], { step: 3, tone: "bad" }), text([1.3, 3.4], "milk, flowers", { step: 2, tone: "good" }), text([1.3, 2.8], "go in", { step: 2, tone: "good" }), text([8.8, 3], "money, jobs", { step: 3, tone: "bad" }), text([8.8, 2.4], "go out", { step: 3, tone: "bad" }),
);
export const compareRegions = fig(
  "A table. Basis: formal, a common feature; functional, a service or link. Boundary: formal, mostly clear; functional, may change. Example: district, TV signal area",
  4.6,
  table(["", "formal", "functional"], [["based on", "one feature", "a service, a link"], ["edge", "mostly clear", "where it ends"], ["example", "a district", "TV signal area"]], { top: 4.1, widths: [2.1, 3.3, 4.1], steps: true, tones: [undefined, "good", "bad"] }),
);
export const functionalExamples = fig(
  "Four centres each with the area it serves: health centre, patients; bus depot, routes; dairy, milk villages; pizza shop, deliveries",
  5,
  ...([["health centre", "its patients"], ["bus depot", "its routes"], ["dairy", "its villages"], ["pizza shop", "its deliveries"]] as [string, string][]).flatMap(([a, b], i) => [box([2.4, 4.3 - i * 1.15], 3.6, 0.85, a, { step: 1, tone: "bad" }), arrow([4.4, 4.3 - i * 1.15], [5.6, 4.3 - i * 1.15], { step: 1 }), box([7.6, 4.3 - i * 1.15], 3.8, 0.85, b, { step: 1, tone: "good" })]),
);
export const sortRegions = fig(
  "Four rows. Kolhapur district: formal. Black soil region: formal. Area served by Mumbai local trains: functional. Citi Cable area: functional",
  5.2,
  table(["area", "kind"], [["Kolhapur district", "formal"], ["black soil region", "formal"], ["local train area", "functional"], ["Wi-Fi hotspot", "functional"]], { top: 4.8, widths: [4.6, 3.3], steps: true, tones: [undefined, "good"] }),
);

// ---------------------------------------------------------------- C03 Indicators of development

export const manySigns = fig(
  "The word development at the centre with six signs round it: income, literacy, health, electricity, equality, clean air and water",
  5.8,
  tag([5, 2.9], "development", { tone: "good" }), ...([["income", 1.4, 4.8, 1], ["literacy", 5, 5.2, 2], ["health", 8.6, 4.8, 2], ["electricity", 1.5, 1, 2], ["equality", 5, 0.5, 3], ["environment", 8.4, 1, 3]] as [string, number, number, number][]).flatMap(([t, x, y, step]) => [tag([x, y], t, { step }), arrow([x + (5 - x) * 0.24, y + (2.9 - y) * 0.27], [x + (5 - x) * 0.62, y + (2.9 - y) * 0.76], { step })]),
);
export const perCapita = fig(
  "Total income shared equally: one large box of income over ten small people, and an arrow to one person's equal share",
  4.8,
  box([3, 3.7], 4.4, 1, "total income", { step: 1, tone: "good" }), line([0.8, 2.6], [5.2, 2.6]), ...crowd([1, 1.3], 4, 0.8, 14, { step: 2, tone: "accent" }), text([3, 0.7], "all the people", { step: 2 }), arrow([5.6, 2.6], [6.4, 2.6], { step: 3 }), box([8.1, 2.6], 3.1, 1, "per capita", { step: 3, tone: "bad" }),
);
const three = (title: string, v: [number, number, number], x: number, max: number, step: number): FigureElement[] => [text([x, 0.4], title, { step }), ...v.flatMap((n, i) => [box([x - 0.75 + i * 0.75, 1 + (n / max) * 1.3], 0.6, (n / max) * 2.6, undefined, { step, tone: (["good", "accent", "bad"] as Tone[])[i] }), text([x - 0.75 + i * 0.75, 1.3 + (n / max) * 2.6], String(n), { step })])];
export const abc = fig(
  "Three groups of bars for regions A, B and C. Income per head: 15, 10 and 5 thousand rupees. People below the poverty line: 14, 32 and 48 per cent. Living in towns: 45, 31 and 16 per cent",
  5.4,
  ...three("income (₹ 000)", [15, 10, 5], 1.7, 15, 1), ...three("poor (%)", [14, 32, 48], 5, 48, 2), ...three("in towns (%)", [45, 31, 16], 8.3, 45, 3), text([3.6, 4.9], "A", { tone: "good" }), text([5, 4.9], "B"), text([6.4, 4.9], "C", { tone: "bad" }),
);
export const averageHides = fig(
  "Two villages of five people with the same average of 20. In the first each has 20. In the second one has 80 and four have 5",
  5.4,
  ...Array.from({ length: 5 }, (_, i) => box([0.8 + i * 0.75, 1.35], 0.55, 0.7, undefined, { step: 1, tone: "good" })), text([2.3, 2.2], "20 each", { step: 1, tone: "good" }), text([2.3, 0.5], "average 20", { step: 1 }),
  box([6.2, 2.4], 0.55, 2.8, undefined, { step: 2, tone: "bad" }), ...[1, 2, 3, 4].map((i) => box([6.2 + i * 0.75, 1.09], 0.55, 0.18, undefined, { step: 2, tone: "bad" })), text([6.2, 4.2], "80", { step: 2, tone: "bad" }), text([8.1, 1.7], "5 each", { step: 2, tone: "bad" }), text([7.7, 0.5], "average 20", { step: 2 }),
);
export const hdiSectors = fig(
  "Two regions of the book. A: primary 1 per cent, services 65 per cent, HDI 0.93. E: primary 14 per cent, services 56 per cent, HDI 0.65",
  4.4,
  table(["", "A", "E"], [["primary", "1%", "14%"], ["services", "65%", "56%"], ["HDI", "0.93", "0.65"]], { top: 3.9, widths: [2.4, 2.6, 2.6], steps: [1, 1, 2], tones: [undefined, "good", "bad"] }),
);
export const perCapitaWorked = fig(
  "Region P: 600 crore rupees over 2 lakh people gives 30,000. Region Q: 900 crore over 6 lakh gives 15,000",
  4,
  table(["", "income", "people", "per head"], [["P", "₹600 crore", "2 lakh", "₹30,000"], ["Q", "₹900 crore", "6 lakh", "₹15,000"]], { top: 3.4, widths: [0.9, 3, 2.3, 2.6], steps: true, tones: [undefined, "accent", "accent", "good"] }),
);

// ---------------------------------------------------------------- C04 Factors of development

export const physicalFactors = fig(
  "Two cards. Helps: fertile soil, mild climate, long coast, level land. Hinders: little water, high mountains, no coast, disease",
  5,
  card(2.6, 4.5, 4.2, "helps", ["fertile soil", "mild climate", "good harbours", "level land"], { step: 1, tone: "good" }), card(7.4, 4.5, 4.2, "hinders", ["little water", "high mountains", "no coast", "disease"], { step: 2, tone: "bad" }),
);
export const placesMap = worldFigure(
  "A world map. Green: Mediterranean lands and Japan, helped by coast and climate. Red: the Congo rainforest, landlocked Mongolia and icy Antarctica's edge, held back by climate or position",
  [pin(12, 42, "Mediterranean", "s", { step: 1, tone: "good" }), pin(138, 36, "Japan", "s", { step: 1, tone: "good" }), pin(23, -1, "rainforest", "w", { step: 2, tone: "bad" }), pin(103, 47, "landlocked", "n", { step: 2, tone: "bad" })],
);
export const populationIdea = fig(
  "Three panels of dots in a square of land. Too few dots: resources unused. A balance of dots: good. Too many dots: resources run short",
  5.6,
  text([5, 5.2], "resources + people", { step: 1 }),
  ...([["too few", 4, "bad", "land unused"], ["balance", 16, "good", "well used"], ["too many", 60, "bad", "not enough"]] as [string, number, Tone, string][]).flatMap(([t, n, tone, b], i) => [box([1.7 + i * 3.3, 2.7], 2.7, 2.2, undefined, { step: i + 2, tone: "muted" }), ...crowd([0.6 + i * 3.3, 1.8], 2.2, 1.8, n, { step: i + 2, tone }), text([1.7 + i * 3.3, 4.4], t, { step: i + 2, tone }), text([1.7 + i * 3.3, 0.8], b, { step: i + 2 })]),
);
export const dependency = fig(
  "Two scales. Many workers and few dependents: income is saved and invested. Few workers and many dependents: income is spent on care",
  4.6,
  ...crowd([0.5, 2.8], 2.4, 1, 18, { step: 1, tone: "good" }), text([1.7, 4.2], "many workers", { step: 1, tone: "good" }), arrow([3.2, 3.3], [4.6, 3.3], { step: 1 }), box([7.2, 3.3], 4.6, 0.9, "savings, new works", { step: 1, tone: "good" }),
  ...crowd([0.5, 0.4], 2.4, 1, 6, { step: 2, tone: "bad" }), text([1.7, 1.8], "few workers", { step: 2, tone: "bad" }), arrow([3.2, 0.9], [4.6, 0.9], { step: 2 }), box([7.2, 0.9], 4.6, 0.9, "all goes on care", { step: 2, tone: "bad" }),
);
export const sectorShift = fig(
  "A row of three stages: farming region, factory region, service region, with an arrow marked more income",
  4,
  flow(2.4, ["mostly farms", "factories", "services"], { steps: [1, 1, 2], tones: ["good", "accent", "bad"] }), arrow([1.5, 1.2], [8.5, 1.2], { step: 2, tone: "good" }), text([5, 0.6], "income usually rises", { step: 2, tone: "good" }),
);
export const landUse = fig(
  "Two bars of land. Rural region: most of the bar is farms. Urban region: homes, shops and factories fill most of it. A sketch, not data",
  4.4,
  text([1, 3.3], "rural", { step: 1 }), box([4.8, 3.3], 5.6, 0.9, "farms", { step: 1, tone: "good" }), box([8.5, 3.3], 1.8, 0.9, "other", { step: 1, tone: "muted" }), text([1, 1.8], "urban", { step: 2 }), box([3.1, 1.8], 2.2, 0.9, "homes", { step: 2, tone: "accent" }), box([6.1, 1.8], 3.8, 0.9, "shops, factories", { step: 2, tone: "bad" }), box([8.7, 1.8], 1.4, 0.9, "farm", { step: 2, tone: "good" }), text([5, 0.6], "a sketch, not data", { tone: "muted" }),
);
export const japanWorked = fig(
  "Japan's account. Against: few minerals, little level land. For: broken coast with ports, skilled people, technology. Result: developed",
  5,
  card(2.5, 4.5, 4.2, "against", ["few minerals", "little flat land"], { step: 1, tone: "bad" }), card(7.5, 4.5, 4.2, "for", ["coast and ports", "skilled people", "technology"], { step: 2, tone: "good" }), box([5, 0.8], 7, 0.9, "highly developed", { step: 3, tone: "good" }),
);

// ---------------------------------------------------------------- C05 Regional imbalance

export const uneven = fig(
  "Two regions of one country. In the first, tall towers and roads; in the second, few houses among hills. An uneven line joins them",
  4.8,
  ...[1.2, 1.8, 2.4].map((h, i) => box([1 + i * 1, 1 + h / 2], 0.7, h, undefined, { step: 1, tone: "good" })), line([0.4, 1], [4.2, 1], { tone: "muted" }), text([2.2, 0.4], "ports, factories", { step: 1, tone: "good" }), text([2.2, 4.1], "ahead", { step: 1, tone: "good" }),
  area([[5.6, 1], [6.7, 2.6], [7.4, 1.6], [8.4, 3], [9.7, 1]], { step: 2, tone: "muted" }), ...houses([[6.1, 1], [8.9, 1]], { size: 0.35, step: 2, tone: "bad" }), text([7.6, 0.4], "hills, few roads", { step: 2, tone: "bad" }), text([7.6, 4.1], "behind", { step: 2, tone: "bad" }),
);
export const causes = fig(
  "Two cards of causes. Physical: difficult relief, few resources, floods and cyclones, poor access. Human: skill, transport, power, banks",
  5,
  card(2.6, 4.5, 4.4, "physical", ["hills and forest", "few minerals", "floods, cyclones", "far from ports"], { step: 1, tone: "accent" }), card(7.4, 4.5, 4.4, "human", ["fewer skills", "poor transport", "short of power", "few banks"], { step: 2, tone: "bad" }),
);
export const richGetRicher = fig(
  "A ring: good roads and power, private factories come, more jobs and tax, still better roads and power",
  5.6,
  box([5, 4.9], 5.2, 0.9, "good roads, power", { step: 1, tone: "good" }), arrow([7.7, 4.7], [8.3, 3.5], { step: 1 }), box([7.7, 2.9], 4, 0.9, "factories come", { step: 1 }), arrow([7.9, 2.4], [7, 1.3], { step: 2 }), box([5, 0.8], 4.6, 0.9, "more jobs and tax", { step: 2 }), arrow([2.6, 1.2], [1.9, 2.4], { step: 2 }), box([2, 2.9], 3.6, 0.9, "better roads", { step: 2, tone: "good" }), arrow([1.8, 3.4], [2.5, 4.6], { step: 2 }),
);
export const strategies = fig(
  "Four steps down: find the backward region, find the cause, give special funds, spread the industries",
  5.8,
  ...["find the backward region", "find the reason", "give funds and services", "spread the industries"].flatMap((t, i) => [box([5, 5.2 - i * 1.45], 6.8, 0.9, t, { step: i + 1, tone: i === 3 ? "good" : "accent" }), ...(i ? [arrow([5, 6.15 - i * 1.45], [5, 5.7 - i * 1.45], { step: i + 1 })] : [])]),
);
export const basics = fig(
  "Services every region needs: drinking water, electricity, all-weather roads, schools, hospitals, skill training",
  4.8,
  ...([["drinking water", 2.1, 4], ["electricity", 5.4, 4], ["roads", 8.4, 4], ["schools", 1.7, 2.4], ["hospitals", 4.9, 2.4], ["law and order", 8.2, 2.4], ["skill training", 2.2, 0.8], ["special funds", 5.8, 0.8]] as [string, number, number][]).map(([t, x, y], i) => tag([x, y], t, { step: i < 6 ? 1 : 2, tone: i < 6 ? "good" : "accent" })),
);
export const hillWorked = fig(
  "A hill region's problems matched to answers. Steep land: roads and tunnels. No factories: tourism and small industry. Few skills: training centres",
  4.4,
  table(["problem", "help"], [["steep land", "roads and tunnels"], ["no large factories", "tourism, fruit works"], ["few skills", "training centres"]], { top: 3.9, widths: [4.5, 4.8], steps: true, tones: ["bad", "good"] }),
);
