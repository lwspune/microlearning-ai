import type { Figure, FigureElement, Pt } from "../../types.ts";
import { BALBHARATI_XII_GEO, bookFigure } from "../../../figures/book.ts";
import { arrow, bars, box, circle, fig, flow, line, table, tag, text } from "../../../figures/draw.ts";
import { card, crowd, curve, houses, note, patch, pin, whole } from "../../../figures/geography.ts";
import { worldFigure, zone } from "../../../figures/maps/world.ts";

/** Secondary Economic Activities drawings, after Balbharati Std XII Geography, Ch. 5. Weights in the sketches are made up. */
const book = (name: string, ratio: number, figNo: string, alt: string): Figure =>
  bookFigure({ src: `/figures/secondary-economic-activities/${name}.webp`, ratio, book: BALBHARATI_XII_GEO, fig: figNo, alt });

/** A named thing (box) with a plain reason written beside it, one row each. */
const reasons = (alt: string, rows: [string, string][], o: { box?: number; tone?: FigureElement["tone"]; steps?: number[] } = {}): Figure =>
  fig(alt, rows.length * 1.15 + 0.3, ...rows.flatMap(([a, b], i) => {
    const y = (rows.length - i) * 1.15 - 0.4;
    const step = o.steps?.[i] ?? i + 1;
    return [box([(o.box ?? 3) / 2 + 0.2, y], o.box ?? 3, 0.85, a, { step, tone: o.tone }), text([(o.box ?? 3) + 0.5, y], b, { step, left: true })];
  }));

// ---------------------------------------------------------------- C01 Raw material to product

export const activities = book("activities", 1.645, "Fig. 5.1", "Four photographs: jars of jam; a craftsperson's hands shaping a gold ring; a power station with cooling towers; a large ship in a dockyard under cranes");
export const chain = fig(
  "A chain: sugarcane from the field, sugar mill, bag of sugar; below it the kinds of work: primary, secondary, then sold",
  3.6,
  flow(2.4, ["sugarcane", "sugar mill", "sugar"], { steps: true, tones: ["good", "accent", "bad"] }), text([2, 1.4], "raw material", { step: 1, tone: "good" }), text([5.2, 1.4], "factory", { step: 2 }), text([8.2, 1.4], "finished", { step: 3, tone: "bad" }),
);
export const valueAdded = fig(
  "Rising bars showing worth: raw cotton lowest, yarn higher, cloth higher, shirt highest. A sketch, not data",
  5.2,
  ...(["cotton", "yarn", "cloth", "shirt"] as string[]).flatMap((t, i) => [box([1.6 + i * 2.2, 0.9 + (0.8 + i * 0.85) / 2], 1.4, 0.8 + i * 0.85, undefined, { step: i < 1 ? 1 : 2, tone: i === 3 ? "good" : i ? "accent" : "muted" }), text([1.6 + i * 2.2, 0.5], t, { step: i < 1 ? 1 : 2 })]), text([2.6, 4.5], "worth rises", { step: 2, tone: "good" }), arrow([1.4, 2.3], [7.2, 4.6], { step: 2, tone: "good" }),
);
export const secondaryKinds = reasons("Three kinds of secondary activity with an example each: manufacturing, cars; processing, milk to cheese; construction, a bridge", [["manufacturing", "steel into a car"], ["processing", "milk into cheese"], ["construction", "cement into a bridge"]], { box: 3.6, tone: "accent" });
export const breadWorked = fig(
  "Bread's path in three boxes. Wheat grown: primary. Flour milled and bread baked: secondary. Bread sold: tertiary",
  4.4,
  table(["step", "kind"], [["growing wheat", "primary"], ["milling, baking", "secondary"], ["selling bread", "tertiary"]], { top: 3.9, widths: [4.2, 3.4], steps: true, tones: [undefined, "good"] }),
);

// ---------------------------------------------------------------- C02 Physical location factors

const mill = ([x, y]: Pt, step?: number, tone: FigureElement["tone"] = "accent"): FigureElement[] => [box([x, y + 0.35], 1.3, 0.7, undefined, { step, tone }), box([x + 0.4, y + 1], 0.22, 0.6, undefined, { step, tone })];
export const nearRaw = fig(
  "Two lines from raw material to market. A sugar mill stands beside the cane field; a bakery stands beside the city",
  5.4,
  text([1.1, 5], "raw material"), text([8.7, 5], "market"),
  line([0.6, 2.9], [9.4, 2.9], { tone: "muted" }), ...mill([2, 2.9], 1, "good"), text([4.1, 3.6], "sugar mill", { step: 1, tone: "good" }), text([5, 2.4], "10 t of cane gives about 1 t of sugar", { step: 1 }),
  line([0.6, 0.7], [9.4, 0.7], { tone: "muted" }), ...mill([8, 0.7], 2, "bad"), text([6.2, 1.4], "bakery", { step: 2, tone: "bad" }), text([4.8, 0.25], "a cake is heavier than its flour", { step: 2 }),
);
export const scales = fig(
  "Two pairs of blocks. Weight-losing: a large raw block becomes a small product. Weight-gaining: a small raw block becomes a large product",
  5,
  text([2.5, 4.6], "weight-losing", { step: 1, tone: "good" }), box([1.3, 2.4], 2, 2.6, "raw", { step: 1, tone: "good" }), arrow([2.4, 2.4], [3.3, 2.4], { step: 1 }), box([4, 1.5], 1.1, 0.8, undefined, { step: 1, tone: "accent" }), text([4, 0.7], "product", { step: 1 }),
  text([7.6, 4.6], "weight-gaining", { step: 2, tone: "bad" }), box([6, 1.5], 1, 0.8, "raw", { step: 2, tone: "good" }), arrow([6.6, 1.9], [7.4, 1.9], { step: 2 }), box([8.6, 2.4], 2.1, 2.6, "product", { step: 2, tone: "accent" }),
);
export const climateSite = reasons("Three needs of a factory with a reason each: climate, mild, or humid for cotton thread; water, to cool, wash and smelt; land, flat, large and low in price", [["climate", "mild; humid for cotton thread"], ["water", "to cool, wash and smelt"], ["land", "flat, large and low in price"]], { box: 2.2, tone: "good" });
export const powerFig = fig(
  "Two power sources. Coal: a factory beside the mine because coal is heavy. Electricity: a factory far away, joined by wires",
  4.6,
  box([1.25, 3.4], 2.3, 0.9, "coal mine", { step: 1, tone: "muted" }), arrow([2.4, 3.4], [3.1, 3.4], { step: 1 }), ...mill([4, 2.9], 1, "good"), text([7.3, 3.4], "heavy: stay near", { step: 1, tone: "good" }),
  box([1.6, 1], 2.6, 0.9, "power plant", { step: 2, tone: "muted" }), curve([[2.9, 1.2], [4.3, 0.95], [5.7, 1.2], [7, 0.95], [8, 1.15]], { step: 2, tone: "accent" }), ...mill([8.7, 0.5], 2, "accent"), text([5.4, 0.45], "wires: go anywhere", { step: 2 }),
);
export const transportCost = fig(
  "Bars for the cost of carrying goods: heavy coal by road is long; light goods by road shorter; goods by water shortest. A sketch, not data",
  4.4,
  bars([["coal, road", 9, { step: 1, tone: "bad" }, "most"], ["light, road", 5, { step: 1, tone: "accent" }, "less"], ["by water", 2, { step: 2, tone: "good" }, "least"]], { top: 3.7, row: 1, left: 2.8, length: 5.5 }), text([5.5, 0.5], "a sketch, not data", { tone: "muted" }),
);
export const sugarWorked = fig(
  "A cane field at the left and a city 60 kilometres to the right. The mill is drawn beside the field; a dashed cross marks the city site. Ten tonnes of cane arrive, one tonne of sugar leaves",
  4.4,
  box([1.5, 2.2], 2.2, 1.6, "cane", { tone: "good" }), line([2.7, 1.4], [8.2, 1.4], { tone: "muted" }), text([5.7, 0.9], "60 km"), ...houses([[8.7, 1.45], [9.3, 1.45]], { size: 0.5 }), text([8.8, 0.9], "city"), ...mill([3.7, 1.4], 2, "accent"), text([4.4, 3.4], "10 t travel 1 km", { step: 1, tone: "good" }), arrow([4.6, 2], [7.6, 2], { step: 3, tone: "bad" }), text([6.6, 2.6], "1 t of sugar", { step: 3, tone: "bad" }),
);

// ---------------------------------------------------------------- C03 Economic location factors

export const economicWheel = fig(
  "A factory at the centre with six arrows coming in from: market, capital, labour, government, transport and other factories",
  5.8,
  tag([5, 2.9], "factory site", { tone: "good" }), ...([["market", 1.6, 4.9, 1], ["capital", 5, 5.3, 2], ["labour", 8.4, 4.9, 2], ["government", 1.7, 0.9, 3], ["SEZ", 5, 0.5, 3], ["other factories", 8.2, 0.9, 4]] as [string, number, number, number][]).flatMap(([t, x, y, step]) => [tag([x, y], t, { step }), arrow([x + (5 - x) * 0.25, y + (2.9 - y) * 0.27], [x + (5 - x) * 0.62, y + (2.9 - y) * 0.76], { step })]),
);
export const government = reasons("What a government can do: attract, with land, water, loans and lower tax; mark out a zone, an SEZ for exports; forbid, near a fragile coast", [["attract", "cheap land, loans, less tax"], ["special zone", "an SEZ, made for exports"], ["forbid", "near fragile coasts"]], { box: 3, tone: "accent" });
export const agglomeration = fig(
  "A steel plant in the centre ringed by smaller works that use its steel: utensils, car parts, rail engines and packaging",
  5.4,
  circle([5, 2.7], 1.1, { step: 1, tone: "bad" }), text([5, 2.7], "steel plant", { step: 1 }), ...([["utensils", 1.7, 4.4], ["car parts", 8.3, 4.4], ["rail engines", 1.9, 1], ["packaging", 8.2, 1]] as [string, number, number][]).flatMap(([t, x, y]) => [arrow([5 + (x - 5) * 0.34, 2.7 + (y - 2.7) * 0.45], [5 + (x - 5) * 0.62, 2.7 + (y - 2.7) * 0.72], { step: 2 }), tag([x, y], t, { step: 2 })]),
);
export const splitFig = fig(
  "Three plants in different towns making engines, glass and tyres; arrows bring all three to one assembly plant which turns out a car",
  4.8,
  ...["engines", "glass", "tyres"].flatMap((t, i) => [box([1.7, 4 - i * 1.5], 2.6, 0.9, t, { step: 1 }), arrow([3.1, 4 - i * 1.5], [4.6, 3 - i * 0.5], { step: 2 })]), box([6, 2.5], 2.4, 1.4, "assembly", { step: 2, tone: "accent" }), arrow([7.3, 2.5], [8.1, 2.5], { step: 2 }), tag([8.9, 2.5], "car", { step: 2, tone: "good" }),
);
export const footloose = fig(
  "Honey, watches and cut diamonds: three small light blocks with arrows pointing to village, town and city alike",
  4.6,
  tag([1.7, 3.7], "watches", { step: 1, tone: "good" }), tag([1.7, 2.4], "diamonds", { step: 1, tone: "good" }), tag([1.7, 1.1], "honey", { step: 1, tone: "good" }), ...["village", "town", "city"].flatMap((t, i) => [arrow([3, 2.4], [6.6, 3.7 - i * 1.3], { step: 2 }), tag([7.9, 3.7 - i * 1.3], t, { step: 2 })]),
);
export const factorWorked = fig(
  "Three rows naming the ruling factor. Cement: raw material. Bread: market. Diamond cutting: free to move",
  4.4,
  table(["industry", "ruled by"], [["cement", "raw material"], ["bread", "market"], ["cut diamonds", "nothing: footloose"]], { top: 3.9, widths: [3.6, 4.8], steps: true, tones: [undefined, "good"] }),
);

// ---------------------------------------------------------------- C04 Industrial regions

export const regionsBook = book("industrial-regions", 1.667, "Fig. 5.3", "The book's world map of industrial regions, with most of the marked areas in eastern North America, western Europe, Russia, eastern China, Japan and India, and only a few near the coasts of the southern continents");
export const regionsMap = worldFigure(
  "A world map marking industrial regions: the Great Lakes of North America, the Ruhr in Germany, the Moscow region, the Yangtze in China, Japan, Chhota Nagpur in India, and the Witwatersrand in South Africa",
  [pin(-83, 42, "Great Lakes", "s", { step: 1 }), pin(7, 51, "Ruhr", "w", { step: 1, tone: "bad" }), pin(38, 55.7, "Moscow", "n", { step: 1 }), pin(120, 31, "Yangtze", "w", { step: 2 }), pin(85, 23.3, "Chhota Nagpur", "s", { step: 2, tone: "bad" }), pin(137, 35, "Japan", "e", { step: 2 }), pin(27.5, -26, "Witwatersrand", "s", { step: 3 })],
);
export const northBand = worldFigure(
  "A world map with a band shaded from 30 to 60 degrees north, where most factories are, and a few marks on the coasts of the southern continents",
  [zone([-170, 180], [30, 60], { step: 1, tone: "good" }), note(-30, 66, "most industry", { step: 1, tone: "good" }), patch(-46, -23, 4, 3, { step: 2, tone: "bad" }), patch(28, -27, 4, 3, { step: 2, tone: "bad" }), patch(149, -34, 4, 4, { step: 2, tone: "bad" }), note(-5, -42, "less, near coasts", { step: 2, tone: "bad" })],
);
export const regionSigns = fig(
  "Signs of an industrial region in two cards: people, dense population and many jobs; services, banks, transport and communication",
  4.6,
  card(2.6, 4, 4.4, "people", ["many factories", "dense population", "many jobs"], { step: 1, tone: "good" }), card(7.4, 4, 4.4, "services", ["banks and credit", "roads, rail, ports", "communication"], { step: 2, tone: "accent" }),
);
export const greatLakes = fig(
  "How the Great Lakes helped: iron ore comes down the lakes by ship from the west, coal comes by rail from the Appalachians, and they meet at steel towns; the product goes to the Atlantic",
  5.4,
  tag([1.8, 4.6], "iron ore", { step: 1 }), curve([[3, 4.5], [4.2, 4.2], [5, 3.5]], { step: 1, tone: "accent" }), arrow([4.7, 3.8], [5.1, 3.4], { step: 1 }), text([5.6, 4.7], "by lake ship", { step: 1, left: true }), tag([1.8, 1], "coal", { step: 2, tone: "muted" }), arrow([2.8, 1.2], [4.6, 2.4], { step: 2 }), text([4.6, 1.2], "by rail", { step: 2, left: true }), box([5.4, 2.9], 2.2, 0.9, "steel", { step: 3, tone: "bad" }), arrow([6.6, 2.9], [7.6, 2.9], { step: 3 }), tag([8.8, 2.9], "market", { step: 3, tone: "good" }),
);
export const nagpurWorked = fig(
  "Four reasons with arrows to Chhota Nagpur steel: iron ore, coal, rivers for water, labour and rail to Kolkata port",
  5,
  ...["iron ore nearby", "coal nearby", "water from rivers", "workers, railways, port"].flatMap((t, i) => [box([3, 4.4 - i * 1.15], 5.4, 0.85, t, { step: i + 1 }), arrow([5.8, 4.4 - i * 1.15], [6.5, 3.1 - i * 0.33], { step: i + 1 })]), box([8.1, 2.65], 3, 1, "steel plants", { tone: "good" }),
);

// ---------------------------------------------------------------- C05 By raw material and output

export const byMaterial = fig(
  "A table of five kinds by raw material. Agro: sugar. Forest: paper. Marine: fish oil. Mineral: steel. Pastoral: cheese, leather",
  6.4,
  table(["based on", "product"], [["farm", "sugar, cloth"], ["sea", "fish oil"], ["forest", "paper"], ["mine", "steel"], ["animals", "leather, cheese"]], { top: 5.9, widths: [3.2, 4.6], steps: true, tones: ["good", undefined] }),
);
export const byOutput = fig(
  "Three chains. Basic: iron ore to steel, which other industries use. Ancillary: tyres and nails, parts for a lorry. Consumer: a watch, straight to a buyer",
  5.4,
  ...([["basic", "steel", "other factories", 4.5], ["ancillary", "tyres", "lorry factory", 2.8], ["consumer", "watch", "you", 1.1]] as [string, string, string, number][]).flatMap(([a, b, c, y], i) => [text([1.3, y], a, { step: i + 1, tone: "good" }), box([4, y], 1.8, 0.9, b, { step: i + 1 }), arrow([5, y], [6, y], { step: i + 1 }), box([7.9, y], 3.6, 0.9, c, { step: i + 1, tone: i === 2 ? "good" : "accent" })]),
);
export const heavyLight = fig(
  "A lorry's making in steps: basic industry makes steel, ancillary industries make tyres and glass, the lorry factory joins them, and the finished lorry goes to work",
  5,
  box([1.9, 3.8], 2.9, 0.9, "basic: steel", { step: 1, tone: "bad" }), box([2.2, 1.4], 3.6, 0.9, "ancillary: tyres", { step: 2, tone: "accent" }), arrow([3.4, 3.6], [5, 2.9], { step: 3 }), arrow([4.1, 1.7], [5, 2.3], { step: 3 }), box([6.4, 2.6], 2.6, 0.9, "assembly", { step: 3 }), arrow([7.8, 2.6], [8.3, 2.6], { step: 3 }), tag([9.1, 2.6], "lorry", { step: 3, tone: "good" }),
);
export const classifyWorked = fig(
  "Three rows with both labels. Steel plant: mineral-based, basic. Shoe factory: pastoral-based, consumer. Tyre factory: forest-based rubber, ancillary",
  4.4,
  table(["works", "material", "output"], [["steel plant", "mineral", "basic"], ["shoe factory", "pastoral", "consumer"], ["tyre factory", "forest: rubber", "ancillary"]], { top: 3.9, widths: [3.1, 3.5, 2.9], steps: true, tones: [undefined, "good", "accent"] }),
);
export const outputIdea = fig(
  "One question with two answers: a cloth mill is agro-based by its raw material and a consumer industry by its output",
  4.4,
  box([5, 2.2], 2.8, 1, "cloth mill", { tone: "accent" }), arrow([1.9, 3.3], [3.5, 2.5], { step: 1 }), tag([1.8, 3.8], "cotton in", { step: 1, tone: "good" }), text([1.8, 2.1], "agro-based", { step: 1, tone: "good" }), arrow([6.5, 2.5], [8.1, 3.3], { step: 2 }), tag([8.2, 3.8], "cloth out", { step: 2, tone: "bad" }), text([8.3, 2.1], "consumer", { step: 2, tone: "bad" }),
);

// ---------------------------------------------------------------- C06 By capital and ownership

export const large = book("large-scale", 1.836, "Fig. 5.4", "A photograph of huge coils of steel sheet lined up on rails inside a long steel mill");
export const small = book("small-scale", 1.921, "Fig. 5.5", "A photograph of a man stitching cloth at a sewing machine in a workshop with many others at work behind");
export const cottage = book("cottage", 1.744, "Fig. 5.6", "A photograph of women sitting on the ground in a village; one in front is weaving a mat from strips of cane");
export const capitalLadder = fig(
  "Four steps rising: cottage, micro, small, medium and large, with the money needed growing from very little to over 10 crore rupees",
  6,
  ...([["cottage", "very little"], ["micro", "to 25 lakh"], ["small", "to 5 crore"], ["medium", "to 10 crore"], ["large", "over 10 crore"]] as [string, string][]).flatMap(([a, b], i) => [box([2.3 + i * 0.75, 0.9 + i * 1.05], 2.6, 0.85, a, { step: i < 1 ? 1 : i < 4 ? 2 : 3, tone: i === 4 ? "bad" : i ? "accent" : "good" }), text([4 + i * 0.75, 0.9 + i * 1.05], b, { step: i < 1 ? 1 : i < 4 ? 2 : 3, left: true })]),
);
export const owners = fig(
  "A table of ownership. Public: the State, BHEL. Private: persons, TISCO. Joint: both, MNGL. Cooperative: members, AMUL",
  5.4,
  table(["sector", "owner", "example"], [["public", "the State", "BHEL"], ["private", "persons", "TISCO"], ["joint", "both", "MNGL"], ["cooperative", "members", "AMUL"]], { top: 5, widths: [3.2, 3, 2.6], steps: true, tones: [undefined, "good", "accent"] }),
);
export const coop = fig(
  "Many small dots, milk producers, with arrows to one dairy; arrows return the profit to all the producers",
  4.6,
  ...crowd([0.6, 0.9], 2.4, 2.8, 24, { step: 1, tone: "good" }), text([1.8, 4.2], "members", { step: 1, tone: "good" }), arrow([3.3, 2.9], [6, 2.9], { step: 1 }), text([4.6, 3.4], "milk, money", { step: 1 }), box([7.6, 2.4], 2.8, 1.6, "dairy", { step: 1, tone: "accent" }), arrow([6, 1.9], [3.3, 1.9], { step: 2, tone: "good" }), text([4.6, 1.3], "shared profit", { step: 2, tone: "good" }),
);
export const mnc = worldFigure(
  "A world map with a headquarters in London and lines to factories in India, Brazil and South Africa",
  [pin(-0.1, 51.5, "head office", "n", { step: 1, tone: "bad" }), pin(73, 19, "factory", "e", { step: 2 }), pin(-47, -23, "factory", "w", { step: 2 }), pin(28, -26, "factory", "s", { step: 2 })],
);
export const sectorWorked = fig(
  "Three rows. Government alone: public. Two brothers: private. Four hundred farmers sharing profit: cooperative",
  4.4,
  table(["who owns it", "sector"], [["government", "public"], ["two brothers", "private"], ["400 farmers", "cooperative"]], { top: 3.9, widths: [4, 3.6], steps: true, tones: [undefined, "good"] }),
);
export const nearRawWhole = whole(nearRaw);
export const regionSignsIdea = fig(
  "Under the words an industrial region has stand two cards. People: many factories, dense population, many jobs. Services: banks and credit, roads, rail and ports, communication",
  5.6,
  text([5, 5.2], "an industrial region has", { step: 1 }), ...regionSigns.elements.map((e) => (e.step ? { ...e, step: e.step + 1 } : e)),
);
