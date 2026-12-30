import type { Figure, FigureElement, Pt } from "../../types.ts";
import { BALBHARATI_XII_GEO, bookFigure } from "../../../figures/book.ts";
import { area, arrow, bars, box, circle, fig, flow, line, table, tag, text } from "../../../figures/draw.ts";
import { card, crowd, house, note, patch, pin, smooth, whole } from "../../../figures/geography.ts";
import { world, worldFigure, zone } from "../../../figures/maps/world.ts";

/**
 * Primary Economic Activities drawings, after Balbharati Std XII Geography, Ch. 4. The photographs of farming are the
 * book's Fig. 4.3. Map points use real coordinates; the ocean currents off Japan are drawn in outline only.
 */
const book = (name: string, ratio: number, figNo: string, alt: string): Figure =>
  bookFigure({ src: `/figures/primary-economic-activities/${name}.webp`, ratio, book: BALBHARATI_XII_GEO, fig: figNo, alt });

// ---------------------------------------------------------------- C01 Primary activities, hunting, gathering

export const activitiesMap = book("activities-map", 1.661, "Fig. 4.1", "The book's world map of primary activities. Green marks agriculture and cream marks animal husbandry; blue lines along coasts mark fishing, pink dots mining, and small trunks lumbering, most of them across Canada, northern Europe and Russia");
export const fromNature = fig(
  "Four boxes of nature, land, forest, sea and rock, each with an arrow to what people take from it: crops and animals, wood and honey, fish, minerals",
  6.2,
  text([2, 5.9], "nature", { step: 1, tone: "good" }), text([7.2, 5.9], "what we take", { step: 1 }),
  ...([["land", "crops, animals"], ["forest", "wood, honey"], ["sea", "fish"], ["rock", "minerals"]] as [string, string][]).flatMap(([a, b], i) => [box([2, 5 - i * 1.3], 2.4, 0.9, a, { step: i === 0 ? 2 : i === 1 ? 3 : 4, tone: "good" }), arrow([3.3, 5 - i * 1.3], [5, 5 - i * 1.3], { step: i === 0 ? 2 : i === 1 ? 3 : 4 }), box([7.2, 5 - i * 1.3], 4, 0.9, b, { step: i === 0 ? 2 : i === 1 ? 3 : 4 })]),
);
export const huntersMap = worldFigure(
  "A world map marking peoples who hunt for their own food: the Eskimos of the Arctic tundra, the Pygmies of the Congo forest, the Bushmen of the Kalahari and the Sentinelese and Jarawas of the Andaman Islands",
  [pin(-100, 67, "Eskimos", "s", { step: 1 }), pin(24, 1, "Pygmies", "w", { step: 2 }), pin(21, -23, "Bushmen", "s", { step: 3 }), pin(92.7, 12, "Sentinelese", "s", { step: 4, tone: "bad" })],
);
export const forestProducts = book("forest-products", 1.444, "Fig. 4.2", "Four photographs: a jar of honey, varnish made from lac being brushed on wood, a child blowing a bubble of chewing gum, and green leaves stitched together");
export const banHunting = fig(
  "A chain: large-scale hunting, fewer animals, food chain broken, with a last box below: hunting banned, animals protected",
  4.4,
  flow(3.4, ["hunting", "few animals"], { steps: true, tones: ["bad", "bad"] }), arrow([7, 2.9], [7, 2.2], { step: 2 }), box([6.4, 1.7], 6, 0.9, "food chain is disturbed", { step: 2, tone: "bad" }), box([5, 0.55], 8, 0.85, "commercial hunting is banned", { step: 3, tone: "good" }),
);
export const sortWorked = fig(
  "Three rows sorting a day's work. Catching fish: from nature, primary. Tinning fish: made into a product, secondary. Carrying tins to a shop: a service, tertiary",
  4.4,
  table(["work", "kind"], [["catching fish", "primary"], ["canning fish", "secondary"], ["carrying cans", "tertiary"]], { top: 3.9, widths: [4.4, 3.6], steps: true, tones: [undefined, "good"] }),
);

// ---------------------------------------------------------------- C02 Lumbering

const pine = ([x, y]: Pt, h: number, step?: number): FigureElement[] => [box([x, y + 0.12], 0.08, 0.24, undefined, { step, tone: "muted" }), area([[x - h * 0.24, y + 0.2], [x + h * 0.24, y + 0.2], [x, y + h]], { step, tone: "good" })];
const broad = ([x, y]: Pt, h: number, step: number | undefined, tone: FigureElement["tone"]): FigureElement[] => [box([x, y + h * 0.25], 0.1, h * 0.5, undefined, { step, tone: "muted" }), circle([x, y + h * 0.72], h * 0.28, { step, tone })];
export const twoForests = fig(
  "Two forests. Left, a coniferous forest: tall straight trees of one kind, evenly spaced. Right, an equatorial forest: trees of many kinds and heights crowded and tangled together",
  5,
  line([0.3, 0.9], [4.6, 0.9], { tone: "muted" }), ...[0.8, 1.7, 2.6, 3.5, 4.3].flatMap((x) => pine([x, 0.9], 2.8, 1)), text([2.4, 4.3], "one kind, tall", { step: 1, tone: "good" }), text([2.4, 0.4], "coniferous", { step: 1 }),
  line([5.3, 0.9], [9.7, 0.9], { tone: "muted" }), ...([[5.6, 2.2, "bad"], [6.1, 3.2, "good"], [6.6, 1.8, "accent"], [7.1, 2.9, "bad"], [7.6, 3.4, "accent"], [8.1, 2.1, "good"], [8.6, 3, "bad"], [9.2, 2.4, "accent"]] as [number, number, FigureElement["tone"]][]).flatMap(([x, h, t]) => broad([x, 0.9], h, 2, t)), text([7.5, 4.6], "many kinds, tangled", { step: 2, tone: "bad" }), text([7.5, 0.4], "equatorial", { step: 2 }),
);
export const forestMap = worldFigure(
  "A world map. A green belt marks the coniferous forests across Canada and from Scandinavia across Russia. Red patches on the equator mark the evergreen forests of the Amazon, the Congo and South East Asia",
  [
    zone([-128, -62], [50, 61], { step: 1, tone: "good" }), zone([12, 138], [55, 66], { step: 1, tone: "good" }), note(-20, 71, "coniferous", { step: 1, tone: "good" }),
    patch(-63, -4, 11, 7, { step: 2, tone: "bad" }), patch(22, 0, 8, 5, { step: 2, tone: "bad" }), patch(114, 0, 9, 4, { step: 2, tone: "bad" }), note(-46, 8, "equatorial", { step: 2, tone: "bad" }),
  ],
);
export const forestTable = fig(
  "A table comparing forests for lumbering. Wood: conifers soft, equatorial hard. Trees: conifers one kind together, equatorial mixed. Access: conifers easy, equatorial hard. Demand: conifers high, equatorial lower",
  5.4,
  table(["", "coniferous", "equatorial"], [["wood", "soft", "hard"], ["trees", "one kind", "mixed"], ["access", "easier", "very difficult"], ["demand", "high", "lower"]], { top: 5, widths: [2, 3.2, 3.8], steps: true, tones: [undefined, "good", "bad"] }),
);
export const monsoonForest = fig(
  "Three boxes joined by arrows: monsoon forest, cleared for fields, crowded farmland",
  2.6,
  flow(1.4, ["monsoon forest", "cleared", "farmland"], { steps: [1, 2, 2], tones: ["good", "bad", "accent"] }),
);
export const deforestation = fig(
  "A cut forest at the centre with arrows to three effects: soil washed away, animals lose homes, climate changes",
  4.4,
  tag([5, 3.6], "forest cut down", { step: 1, tone: "bad" }), ...["soil washed away", "animals lose homes", "air warms"].flatMap((t, i) => [arrow([5 + (i - 1) * 1.2, 3.1], [[2, 5, 8.4][i], i === 1 ? 1 : 2.2], { step: i + 1 }), tag([[2.1, 5, 8.4][i], i === 1 ? 0.5 : 1.7], t, { step: i + 1 })]),
);
export const canadaWorked = fig(
  "Four reasons in boxes with arrows to a box marked lumbering in Canada: coniferous forest, rivers carry logs, machines, paper mills need pulp",
  4.8,
  box([7.7, 2.4], 3.6, 1, "Canada's lumber", { tone: "good" }), ...["softwood conifers", "rivers float the logs", "machines", "paper mills buy"].flatMap((t, i) => [box([2.7, 4.2 - i * 1.15], 4.8, 0.85, t, { step: i + 1 }), arrow([5.2, 4.2 - i * 1.15], [5.8, 2.9 - i * 0.33], { step: i + 1 })]),
);

// ---------------------------------------------------------------- C03 Fishing

export const shelf = fig(
  "A section of the sea floor. Beside the land lies a wide shallow shelf under sunlit water with plankton and many fish; beyond it the floor drops to the deep ocean, where fish are few",
  5.2,
  area([[0, 4], [10, 4], [10, 0.4], [8, 0.7], [6.9, 2.7], [1.8, 3.2], [1.2, 4]], { tone: "accent" }), area([[0, 4.7], [0.8, 4.5], [1.2, 4], [1.8, 3.2], [6.9, 2.7], [8, 0.7], [10, 0.4], [10, 0], [0, 0]], { tone: "muted" }),
  text([4, 2.1], "continental shelf", { step: 1 }), text([4, 1.4], "less than 200 m deep", { step: 1 }), ...crowd([2, 3.4], 4.6, 0.5, 26, { step: 2, tone: "good" }), text([4.2, 4.5], "sunlight, plankton, fish", { step: 2, tone: "good" }), text([8.7, 4.5], "deep: few", { step: 3, tone: "bad" }),
);
export const shelfIdea: Figure = { ...shelf, elements: shelf.elements.map((e) => (e.step ? { ...e, step: e.step + 1 } : e)) };
export const twoSeas = fig(
  "Two seas in section. Sea P is shallow with many fish and a snowflake-cool sky; sea Q is very deep with a few fish and a hot sun",
  5.2,
  area([[0.4, 3.6], [4.6, 3.6], [4.6, 2.6], [0.4, 2.6]], { step: 1, tone: "accent" }), ...crowd([0.7, 2.8], 3.6, 0.6, 22, { step: 1, tone: "good" }), text([2.5, 4.4], "P: cool, 100 m", { step: 1 }), text([2.5, 2.1], "plankton, many fish", { step: 1, tone: "good" }),
  area([[5.4, 3.6], [9.6, 3.6], [9.6, 0.4], [5.4, 0.4]], { step: 2, tone: "accent" }), ...crowd([5.7, 3], 3.6, 0.4, 5, { step: 2, tone: "bad" }), text([7.5, 4.4], "Q: hot, 4,000 m", { step: 2 }), text([7.5, 1.6], "few fish", { step: 2, tone: "bad" }),
);
export const currents = worldFigure(
  "A map of Japan and the seas round it. A red arrow, the warm Kuroshio, comes from the south; a blue arrow, the cold Oyashio, comes from the north. They meet east of northern Japan",
  [
    { kind: "curve", points: smooth(([[124, 23], [128, 28], [133, 31.4], [138, 33.4], [142, 36], [145, 38.4]] as Pt[]).map(([a, b]) => world(a, b))), tone: "bad", step: 1 }, { kind: "vector", from: world(142.6, 36.4), to: world(145.4, 38.8), tone: "bad", step: 1 }, note(129, 26, "Kuroshio, warm", { step: 1, tone: "bad" }),
    { kind: "curve", points: ([[158, 51], [153, 47], [148, 43.6], [145.8, 41.6]] as Pt[]).map(([a, b]) => world(a, b)), tone: "accent", step: 1 }, { kind: "vector", from: world(148, 43.6), to: world(145.4, 41.3), tone: "accent", step: 1 }, note(147, 48.8, "Oyashio, cold", { step: 1, tone: "accent" }),
    patch(147.5, 40, 2.6, 1.6, { step: 2, tone: "good" }), note(151, 40, "plankton", { step: 2, tone: "good" }),
  ],
  { lon: [118, 172], lat: [21, 54] },
);
export const fishingMap = worldFigure(
  "A world map marking fishing grounds: the Grand Bank off Newfoundland, the Dogger Bank in the North Sea, the north-west Pacific near Japan and the coast of Peru",
  [pin(-51, 46, "Grand Bank", "s", { step: 1 }), pin(2.5, 54.8, "Dogger Bank", "w", { step: 2, tone: "good" }), pin(146, 42, "N.W. Pacific", "n", { step: 3, tone: "bad" }), pin(-81, -9, "Peru", "w", { step: 4 })],
);
export const coastHarbour = fig(
  "Two coastlines seen from above. A broken coast with deep inlets has boats sheltered inside; a straight coast is open to the waves",
  4.4,
  area([[0.3, 0.6], [0.3, 4], [2, 4], [2.6, 3.4], [1.4, 3], [2.8, 2.6], [1.3, 2.1], [2.8, 1.6], [1.5, 1.2], [2.6, 0.6]], { tone: "muted", step: 1 }), ...([[2, 3], [1.9, 2.1], [2.05, 1.2]] as Pt[]).map((p) => box(p, 0.4, 0.2, undefined, { step: 1, tone: "good" })), text([3.4, 4.1], "broken coast: harbours", { step: 1, left: true, tone: "good" }), 
  area([[5.6, 0.6], [5.6, 3.4], [7, 3.4], [7, 0.6]], { tone: "muted", step: 2 }), ...[1.2, 2, 2.8].map((y) => arrow([9.2, y], [7.2, y], { step: 2, tone: "bad" })), text([8.3, 0.4], "straight: open to waves", { step: 2, tone: "bad" }),
);
export const fishFactors = fig(
  "Two cards. Nature: shallow shelf, warm and cold currents, cold climate, broken coast. People: skill, demand for food, boats and machines",
  5,
  card(2.6, 4.4, 4.4, "nature", ["shallow shelf", "meeting currents", "cool climate", "broken coast"], { step: 1, tone: "good" }), card(7.4, 4.4, 4.4, "people", ["fishing skill", "fish as staple food", "modern boats", "cold storage"], { step: 2, tone: "accent" }),
);

// ---------------------------------------------------------------- C04 Animal husbandry and mining

export const grassAndRock = fig(
  "Left, cattle dots on grass with the words follows the grass; right, a mine shaft going down to a band of ore with the words follows the ore",
  4.8,
  box([2.5, 2.2], 4.4, 2.2, undefined, { step: 1, tone: "good" }), ...([[1.2, 2.6], [2.4, 1.8], [3.4, 2.7], [3.9, 1.7]] as Pt[]).map((p) => box(p, 0.6, 0.35, undefined, { step: 1, tone: "accent" })), text([2.5, 3.9], "follows the grass", { step: 1 }), text([2.5, 0.6], "animal husbandry", { step: 1 }),
  box([7.5, 2.2], 4.4, 2.2, undefined, { step: 2, tone: "muted" }), area([[5.5, 1.3], [9.5, 1.8], [9.5, 2.1], [5.5, 1.6]], { step: 2, tone: "bad" }), box([7.4, 2.45], 0.4, 1.7, undefined, { step: 2, tone: "accent" }), text([7.5, 3.9], "follows the ore", { step: 2 }), text([7.5, 0.6], "mining", { step: 2 }),
);
export const grasslands = worldFigure(
  "A world map marking the temperate grasslands: the Prairies of North America, the Pampas of South America, the Steppes of Eurasia, the Veld of South Africa and the Downs of Australia, with two bands of latitude, 30 to 60 degrees north and 30 to 55 degrees south",
  [
    zone([-170, 180], [30, 60], { step: 1, tone: "good" }), zone([-170, 180], [-55, -30], { step: 1, tone: "good" }),
    pin(-102, 46, "Prairies", "n", { step: 2 }), pin(-63, -35, "Pampas", "w", { step: 2, tone: "bad" }), pin(65, 49, "Steppes", "n", { step: 2 }), pin(27, -28, "Veld", "s", { step: 2 }), pin(147, -30, "Downs", "w", { step: 2 }),
  ],
);
export const ranchTable = fig(
  "A table of conditions for commercial animal farming. Grass: wide temperate grassland good, tall poor fodder of the equatorial lands bad. Climate: mild good, hot and wet bad. Land: large estates good, small plots bad",
  4.6,
  table(["", "helps", "hinders"], [["grass", "wide pasture", "poor fodder"], ["climate", "mild", "hot and wet"], ["land", "large estates", "dense forest"]], { top: 4.1, widths: [2, 3.4, 3.4], steps: true, tones: [undefined, "good", "bad"] }),
);
export const minesMap = worldFigure(
  "A world map marking mining areas at many latitudes: oil in the Persian Gulf, oil at Mumbai High, gold in South Africa, gold in Western Australia, coal in the Appalachians, copper in northern Chile and gas in Siberia",
  [pin(51, 27, "oil", "w", { step: 1 }), pin(71.3, 19.4, "Mumbai High", "e", { step: 1, tone: "bad" }), pin(27, -26, "gold", "s", { step: 1 }), pin(121.5, -30.7, "gold", "s", { step: 1 }), pin(-81, 38, "coal", "n", { step: 1 }), pin(-69, -23, "copper", "w", { step: 1 }), pin(76, 65, "gas", "n", { step: 1 })],
);
export const mineChain = fig(
  "A chain of boxes from top to bottom: minerals in the rock, mine with capital, machines and labour, industries near the mine, development",
  6,
  ["minerals in the rock", "capital, machines, labour", "roads, rail and industries", "economic development"].flatMap((t, i) => [box([5, 5.4 - i * 1.5], 6.6, 0.9, t, { step: i + 1, tone: i === 3 ? "good" : undefined }), ...(i ? [arrow([5, 6.4 - i * 1.5], [5, 5.9 - i * 1.5], { step: i + 1 })] : [])]),
);
export const latitudeWorked = fig(
  "A ladder of latitudes with two columns. Cattle ranches appear only between 30 and 60 degrees. Mines appear at the equator, at 25 degrees and at 65 degrees",
  5.4,
  ...([["65°", 4.6], ["45°", 3.4], ["25°", 2.2], ["0°", 1]] as [string, number][]).flatMap(([t, y]) => [text([0.9, y], t), line([1.5, y], [9.6, y], { tone: "muted", dashed: true })]),
  tag([3.8, 3.4], "cattle", { step: 1, tone: "good" }), ...[4.6, 2.2, 1].map((y) => tag([7.4, y], "mine", { step: 2, tone: "bad" })), tag([7.4, 3.4], "mine", { step: 2, tone: "bad" }),
);

// ---------------------------------------------------------------- C05 Subsistence farming

export const shifting = book("shifting", 1.469, "Fig. 4.3", "A photograph of palms and undergrowth on fire: a patch of tropical forest being burnt to make a field");
export const intensive = book("intensive", 1.178, "Fig. 4.3", "A photograph of farm workers bending to plant rice seedlings by hand in small flooded fields");
export const shiftCycle = fig(
  "A ring of four boxes joined by arrows: cut and burn forest, crop for 2 to 3 years, soil is worn out, move to a new patch",
  5.4,
  box([5, 4.8], 5, 0.9, "cut and burn forest", { step: 1, tone: "bad" }), arrow([7.6, 4.7], [8.3, 3.3], { step: 2 }), box([7.8, 2.8], 4.2, 0.9, "crop 2 to 3 years", { step: 2, tone: "good" }), arrow([8.2, 2.3], [7.4, 1.2], { step: 3 }), box([5, 0.8], 4.4, 0.9, "soil worn out", { step: 3, tone: "muted" }), arrow([2.7, 1.1], [2, 2.3], { step: 4 }), box([2.2, 2.8], 4.2, 0.9, "move to new patch", { step: 4 }), arrow([1.8, 3.3], [2.4, 4.6], { step: 4 }),
);
export const subsistenceMap = worldFigure(
  "A world map. Red patches mark shifting farming in the forests of the Amazon and Central America, the Congo and South East Asia. Green patches mark intensive subsistence farming in India, eastern China, Japan and South East Asia's plains",
  [patch(-63, -4, 11, 7, { step: 1, tone: "bad" }), patch(-88, 15, 5, 3, { step: 1, tone: "bad" }), patch(22, 0, 9, 6, { step: 1, tone: "bad" }), patch(114, 0, 9, 4, { step: 1, tone: "bad" }), note(-46, 8, "shifting", { step: 1, tone: "bad" }), patch(80, 23, 8, 7, { step: 2, tone: "good" }), patch(114, 29, 9, 8, { step: 2, tone: "good" }), patch(137, 36, 4, 3, { step: 2, tone: "good" }), patch(102, 15, 4, 5, { step: 2, tone: "good" }), note(80, 50, "intensive", { step: 2, tone: "good" })],
);
const plots = (x0: number, y0: number, nx: number, ny: number, w: number, h: number, step: number, tone: FigureElement["tone"]): FigureElement[] => Array.from({ length: nx * ny }, (_, i) => box([x0 + (i % nx) * w + w / 2, y0 + Math.floor(i / nx) * h + h / 2], w - 0.08, h - 0.08, undefined, { step, tone }));
export const smallPlots = fig(
  "Many small rice plots side by side with a farmhouse, workers and an ox plough; the yield from each plot is high",
  4.4,
  plots(0.5, 0.9, 8, 4, 0.75, 0.7, 1, "good"), house([7.3, 1], { size: 0.8, step: 1 }), text([7, 3.5], "small plots", { step: 1, left: true }), text([7, 2.9], "much labour", { step: 2, left: true }), text([7, 2.3], "high yield", { step: 3, left: true, tone: "good" }), text([3.5, 0.4], "rice: the main crop", { step: 4 }),
);
export const farmTable = fig(
  "A table comparing the two. Place: shifting moves every few years, intensive stays. Land: burnt forest, small plots. Yield: low, high. Crop: food, mainly rice",
  5.4,
  table(["", "shifting", "intensive"], [["field", "moves on", "stays"], ["land", "burnt forest", "small plots"], ["yield", "very low", "high"], ["for", "own food", "own food"]], { top: 5, widths: [2, 3.4, 3.4], steps: true, tones: [undefined, "bad", "good"] }),
);

export const farmTableWhole = whole(farmTable);

// ---------------------------------------------------------------- C06 Commercial farming

export const extensive = book("extensive", 1.254, "Fig. 4.3", "A photograph of a tractor spraying long straight crop rows on a very large field with nobody else in sight");
export const plantation = book("plantation", 1.35, "Fig. 4.3", "A photograph of workers picking tea leaves by hand on hillsides covered by rows of tea bushes");
export const marketGarden = book("market-gardening", 1.516, "Fig. 4.3", "A photograph of two growers picking lettuce into green crates inside a long tunnel covered with plastic");
export const horticulture = book("horticulture", 1.574, "Fig. 4.3", "A photograph of rows of red and yellow flowers growing in a large greenhouse");
export const forSale = fig(
  "A farm with an arrow to a family's plate, marked subsistence, and an arrow to a lorry and market, marked commercial",
  4.2,
  tag([1.6, 2.2], "farm", { tone: "good" }), arrow([2.4, 2.5], [5, 3.4], { step: 1 }), box([7.3, 3.4], 4.2, 0.9, "own family eats", { step: 1 }), arrow([2.4, 1.9], [5, 1], { step: 2 }), box([7.3, 1], 4.2, 0.9, "market buys", { step: 2, tone: "accent" }), text([3.3, 3.6], "subsistence", { step: 1 }), text([3.3, 0.8], "commercial", { step: 2 }),
);
export const forSaleIdea = whole(forSale);
export const yieldBars = fig(
  "Bars in two groups. Harvest per hectare: intensive farm long, extensive farm short. Harvest per person: intensive farm short, extensive farm long. The bars are a sketch, not data",
  5.6,
  text([5, 5.2], "per hectare", { step: 1 }), box([5.2, 4.5], 5.4, 0.6, undefined, { step: 1, tone: "good" }), text([1.2, 4.5], "small farm", { step: 1 }), box([3.6, 3.7], 2.2, 0.6, undefined, { step: 1, tone: "accent" }), text([1.2, 3.7], "grain farm", { step: 1 }),
  text([5, 2.6], "per person", { step: 2 }), box([3.2, 1.9], 1.4, 0.6, undefined, { step: 2, tone: "good" }), text([1.2, 1.9], "small farm", { step: 2 }), box([5.9, 1.1], 6.8, 0.6, undefined, { step: 2, tone: "accent" }), text([1.2, 1.1], "grain farm", { step: 2 }), text([5, 0.3], "a sketch, not data", { tone: "muted" }),
);
export const cityRing = fig(
  "A city circle with a ring round it marked vegetables, milk, flowers. Arrows from the ring to the city are marked one night by lorry",
  5.6,
  circle([4, 2.8], 0.9, { tone: "bad", step: 1 }), text([4, 2.8], "city", { step: 1 }), circle([4, 2.8], 2.5, { tone: "good", step: 1, dashed: true }), ...([[4, 4.7], [2.1, 2.2], [5.7, 1.8]] as Pt[]).map((p) => arrow(p, [4 + (p[0] - 4) * 0.5, 2.8 + (p[1] - 2.8) * 0.5], { step: 2, tone: "good" })), text([6.7, 4.4], "vegetables", { step: 1, left: true, tone: "good" }), text([6.7, 3.8], "milk, flowers", { step: 1, left: true, tone: "good" }), text([6.7, 0.6], "one night by lorry", { step: 2, left: true }),
);
export const pickFarm = fig(
  "A table of four farms. Extensive: wheat, machines. Plantation: tea, rubber, local labour. Market garden: vegetables, near a city. Horticulture: flowers, fruit",
  5.4,
  table(["farm", "crop", "sign"], [["extensive", "wheat, maize", "machines"], ["plantation", "tea, rubber", "local labour"], ["market garden", "vegetables", "near a city"], ["horticulture", "flowers, fruit", "greenhouse"]], { top: 5, widths: [3.2, 3.3, 3.2], steps: true, tones: [undefined, "good", "accent"] }),
);
export const plantationMap = worldFigure(
  "A world map of plantation lands in the tropics: Brazil, coffee; Sri Lanka and India, tea; Malaysia and Indonesia, rubber. The temperate Prairies and Steppes are marked wheat",
  [pin(-47, -21, "coffee", "w", { step: 1, tone: "good" }), pin(80.7, 7, "tea", "s", { step: 1, tone: "good" }), pin(102, 4, "rubber", "e", { step: 1, tone: "good" }), pin(-102, 46, "wheat", "n", { step: 2, tone: "bad" }), pin(65, 50, "wheat", "n", { step: 2, tone: "bad" })],
);
export const primaryShare = fig(
  "Bars of the share of people in primary work in 2018, from the book: Africa 47 per cent, Asia 24, North America 15, Europe 8",
  5,
  text([5, 4.6], "people in primary work, 2018", { step: 1 }),
  bars([["Africa", 47, { step: 2, tone: "bad" }, "47%"], ["Asia", 24, { step: 2, tone: "accent" }, "24%"], ["N. America", 15, { step: 3, tone: "good" }, "15%"], ["Europe", 8, { step: 3, tone: "good" }, "8%"]], { top: 3.8, row: 1, left: 2.4, length: 6 }),
);
