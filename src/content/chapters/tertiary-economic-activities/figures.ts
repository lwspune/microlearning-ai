import type { FigureElement, Pt } from "../../types.ts";
import { BALBHARATI_XII_GEO, bookFigure } from "../../../figures/book.ts";
import { area, arrow, bars, box, circle, fig, line, table, tag, text } from "../../../figures/draw.ts";
import { card, curve, houses, note, pin, whole } from "../../../figures/geography.ts";
import { world, worldFigure } from "../../../figures/maps/world.ts";

/** Tertiary Economic Activities drawings, after Balbharati Std XII Geography, Ch. 6; percentages are the book's (World Bank, 2018). */
type Tone = FigureElement["tone"];

/** A route on a world map through places given as [longitude, latitude], drawn as straight legs. */
const route = (places: Pt[], o: { step?: number; tone?: Tone; dashed?: boolean } = {}): FigureElement[] => {
  const p = places.map(([a, b]) => world(a, b));
  return p.slice(1).map((to, i) => ({ kind: "segment" as const, from: p[i], to, ...o }));
};

// ---------------------------------------------------------------- C01 The service sector

export const link = fig(
  "A farm on the left, a factory in the middle and a home on the right. Lorries link them, and below runs a band of services: transport, banking, trade, communication",
  4.8,
  tag([1.3, 3.7], "farm", { step: 1, tone: "good" }), tag([5, 3.7], "factory", { step: 1, tone: "accent" }), tag([8.7, 3.7], "home", { step: 1, tone: "bad" }), arrow([2.2, 3.7], [3.8, 3.7], { step: 2 }), arrow([6.2, 3.7], [7.7, 3.7], { step: 2 }), text([3, 4.2], "lorry", { step: 2 }), text([6.9, 4.2], "shop", { step: 2 }),
  box([5, 1.5], 9.2, 1.1, "transport, banks, trade, phones", { step: 3, tone: "accent" }), text([5, 0.5], "services: the tertiary sector", { step: 3 }),
);
export const serviceKinds = fig(
  "Four cards of services. Trade: wholesale, retail. Transport: rail, road, water, air, pipeline. Communication: post, phone, internet, TV. Others: banking, insurance, tourism",
  5.2,
  card(1.35, 4.6, 2.3, "trade", ["wholesale", "retail"], { step: 1, tone: "good" }), card(3.8, 4.6, 2.4, "transport", ["rail, road", "water, air", "pipeline"], { step: 2, tone: "accent" }), card(6.25, 4.6, 2.3, "message", ["post", "phone, TV", "internet"], { step: 3, tone: "bad" }), card(8.7, 4.6, 2.3, "others", ["banking", "insurance", "tourism"], { step: 4, tone: "good" }),
);
export const grapeCotton = fig(
  "Two exports. Grapes spoil quickly and go by aeroplane; cotton keeps well and goes by ship",
  4.4,
  tag([1.5, 3.3], "grapes", { step: 1, tone: "good" }), arrow([2.6, 3.3], [6.6, 3.3], { step: 1 }), text([4.6, 3.8], "spoil soon", { step: 1 }), tag([8, 3.3], "by air", { step: 1, tone: "bad" }),
  tag([1.5, 1.2], "cotton", { step: 2, tone: "good" }), arrow([2.6, 1.2], [6.6, 1.2], { step: 2 }), text([4.6, 1.7], "heavy, keeps", { step: 2 }), tag([8, 1.2], "by sea", { step: 2, tone: "accent" }),
);
const share = (name: string, p: number, s: number, y: number, step: number): FigureElement[] => {
  const L = 7.2, x0 = 2.4, a = (p / 100) * L, b = (s / 100) * L, c = L - a - b;
  return [text([1.2, y], name, { step }), box([x0 + a / 2, y], Math.max(a, 0.08), 0.8, p > 10 ? String(p) : undefined, { step, tone: "good" }), box([x0 + a + b / 2, y], b, 0.8, String(s), { step, tone: "accent" }), box([x0 + a + b + c / 2, y], c, 0.8, String(Math.round((100 - p - s) * 10) / 10), { step, tone: "bad" })];
};
export const nationalIncome = fig(
  "Three bars each split into primary, secondary and tertiary shares of national income in 2018. Tanzania 29, 33, 38; India 14, 30, 56; USA 1, 22, 77 per cent",
  5.6,
  text([3.5, 5.1], "primary", { tone: "good" }), text([5.6, 5.1], "secondary"), text([8.1, 5.1], "tertiary", { tone: "bad" }), ...share("Tanzania", 29, 33, 4, 1), ...share("India", 14, 30, 2.7, 2), ...share("USA", 1, 22, 1.4, 3), text([6, 0.5], "% of income, 2018", { tone: "muted" }),
);
export const sortWorked = fig(
  "Four rows. A doctor treats patients: tertiary. A potter makes pots: secondary. A lorry driver carries onions: tertiary. A farmer grows onions: primary",
  5.2,
  table(["work", "sector"], [["treats patients", "tertiary"], ["makes pots", "secondary"], ["carries onions", "tertiary"], ["grows onions", "primary"]], { top: 4.8, widths: [4.2, 3.2], steps: true, tones: [undefined, "good"] }),
);

// ---------------------------------------------------------------- C02 Transportation

export const transportMap = bookFigure({ src: "/figures/tertiary-economic-activities/transport-map.webp", ratio: 1.654, book: BALBHARATI_XII_GEO, fig: "Fig. 6.2", alt: "The book's world map of main transport routes. Blue lines are waterways, thickest from Europe through Suez to India, Singapore and Japan; pink curves are airways, thickest between North America and Europe; dotted lines are railways across Canada, Russia and Australia" });
export const modes = fig(
  "A table of transport. Land: roads and rail, needs level ground. Water: cheapest, for heavy goods. Air: fastest, for people and light costly goods. Pipe: oil and gas",
  5.4,
  table(["way", "good at", "limit"], [["road, rail", "door to door", "steep land"], ["water", "heavy, cheap", "slow"], ["air", "fastest", "costly, fog"], ["pipeline", "oil and gas", "one use"]], { top: 5, widths: [2.8, 3.4, 3.1], steps: true, tones: ["accent", "good", "bad"] }),
);
export const reliefFig = fig(
  "A cross-section of land. On the plain at the left a road and railway run straight. At the right the land rises to steep hills, where the road winds and a tunnel is needed",
  4.8,
  area([[0, 0.6], [0, 1.6], [5, 1.6], [6.2, 2.7], [7, 2.3], [8.2, 4.1], [9.2, 2.6], [10, 3], [10, 0.6]], { tone: "muted" }), line([0.3, 1.75], [4.9, 1.75], { step: 1, tone: "good" }), text([2.5, 2.4], "plain: straight, cheap", { step: 1, tone: "good" }), line([6.3, 1.6], [10, 1.6], { step: 2, tone: "bad", dashed: true }), text([8.1, 1.1], "tunnel", { step: 2, tone: "bad" }), text([5.4, 4.3], "hills: hard, costly", { step: 2, tone: "bad" }),
);
export const suezMap = worldFigure(
  "A map from Europe to India. The old sea route from London runs right round Africa by the Cape of Good Hope to Mumbai; the short route cuts through the Mediterranean, the Suez Canal and the Red Sea",
  [
    ...route([[-3, 49.6], [-11, 43], [-18, 28], [-20, 12], [-8, 0], [8, -20], [17, -36], [28, -36], [46, -31], [56, -18], [60, 0], [71, 18]], { step: 1, tone: "bad" }), note(-16, -18, "old route", { step: 1, tone: "bad" }),
    ...route([[-3, 49.6], [-11, 43], [-10, 36.4], [-5.5, 36], [10, 38], [20, 35], [32.4, 31.4], [33.5, 28], [38, 20], [43.3, 12.4], [52, 13.5], [71, 18]], { step: 2, tone: "good" }), pin(32.5, 30, "Suez Canal", "s", { step: 2, tone: "good" }), pin(72.8, 19, "Mumbai", "n", {}), pin(0, 51.5, "London", "n", {}), pin(18.5, -34, "Cape", "n", { step: 1 }),
  ],
  { lon: [-35, 95], lat: [-45, 62] },
);
export const panamaMap = worldFigure(
  "A map of the Americas. The old sea route from New York to San Francisco goes right round South America; the short one cuts through the Panama Canal between the two oceans",
  [
    ...route([[-73, 40], [-60, 30], [-34, -5], [-38, -22], [-60, -50], [-67, -57], [-77, -50], [-76, -20], [-90, 0], [-112, 20], [-124, 37]], { step: 1, tone: "bad" }), note(-52, -52, "old route", { step: 1, tone: "bad" }),
    ...route([[-73, 40], [-73, 24], [-74, 19], [-79.8, 9.3], [-80, 6], [-90, 9], [-112, 20], [-124, 37]], { step: 2, tone: "good" }), pin(-79.7, 9, "Panama Canal", "w", { step: 2, tone: "good" }), pin(-74, 40.7, "New York", "n", {}), pin(-122.4, 37.8, "San Francisco", "n", {}),
  ],
  { lon: [-170, 0], lat: [-60, 62] },
);
export const railMap = worldFigure(
  "A world map of three long railways: the Trans-Siberian from Moscow to Vladivostok, the Trans-Australian from Perth to Sydney, and the Canadian line from Vancouver to Halifax",
  [
    ...route([[37.6, 55.7], [60, 57], [83, 55], [104, 52], [131, 48], [132, 43]], { step: 1, tone: "bad" }), pin(37.6, 55.7, "Moscow", "s", { step: 1, tone: "bad" }), pin(132, 43, "Vladivostok", "s", { step: 1, tone: "bad" }),
    ...route([[116, -32], [131, -31], [138, -33], [151, -34]], { step: 2, tone: "good" }), pin(116, -32, "Perth", "w", { step: 2, tone: "good" }), pin(151, -34, "Sydney", "s", { step: 2, tone: "good" }),
    ...route([[-123, 49], [-97, 50], [-79, 46], [-64, 45]], { step: 3 }), pin(-123, 49, "Vancouver", "s", { step: 3 }), pin(-64, 45, "Halifax", "s", { step: 3 }),
  ],
);
export const goodsWorked = fig(
  "Three rows. Iron ore to Japan: ship. Cut flowers to Dubai: aeroplane. Crude oil from a coast to a refinery: pipeline",
  4.4,
  table(["goods", "way", "because"], [["iron ore", "ship", "heavy"], ["cut flowers", "aeroplane", "spoil soon"], ["crude oil", "pipeline", "liquid, steady"]], { top: 3.9, widths: [2.9, 2.7, 3.7], steps: true, tones: [undefined, "good", "accent"] }),
);

// ---------------------------------------------------------------- C03 Trade

export const exchange = fig(
  "Two countries, one growing tea and the other coffee. An arrow of tea goes one way and an arrow of coffee comes back",
  4.6,
  box([1.9, 2.4], 3, 1.6, "tea land", { step: 1, tone: "good" }), box([8.1, 2.4], 3, 1.6, "coffee land", { step: 1, tone: "bad" }), arrow([3.6, 2.9], [6.4, 2.9], { step: 2, tone: "good" }), text([5, 3.4], "tea", { step: 2, tone: "good" }), arrow([6.4, 1.9], [3.6, 1.9], { step: 2, tone: "bad" }), text([5, 1.3], "coffee", { step: 2, tone: "bad" }), text([5, 0.4], "both gain", { step: 3 }), text([5, 4.3], "exchange by choice", { step: 3 }),
);
export const tradeKinds = fig(
  "Left, two countries joined by one line: bilateral. Right, four countries joined to one another: multilateral",
  4.8,
  ...([[1.2, 2.8], [3.6, 2.8]] as Pt[]).map((p) => circle(p, 0.5, { step: 1, tone: "good" })), line([1.8, 2.8], [3, 2.8], { step: 1 }), text([2.4, 0.6], "bilateral: two", { step: 1, tone: "good" }),
  ...([[6.2, 3.8], [9, 3.8], [6.2, 1.8], [9, 1.8]] as Pt[]).map((p) => circle(p, 0.45, { step: 2, tone: "accent" })), line([6.7, 3.8], [8.5, 3.8], { step: 2 }), line([6.7, 1.8], [8.5, 1.8], { step: 2 }), line([6.2, 3.3], [6.2, 2.3], { step: 2 }), line([9, 3.3], [9, 2.3], { step: 2 }), line([6.6, 3.5], [8.6, 2.1], { step: 2 }), line([8.6, 3.5], [6.6, 2.1], { step: 2 }), text([7.5, 0.6], "multilateral: many", { step: 2 }),
);
export const resourceTrade = worldFigure(
  "A world map. An arrow of oil leaves the Gulf for East Asia; an arrow of grain leaves North America for the Gulf",
  [pin(50, 26, "Gulf", "s", {}), { kind: "vector", from: world(55, 24), to: world(110, 20), tone: "bad", step: 1 }, note(60, 37, "oil out", { step: 1, tone: "bad" }), { kind: "vector", from: world(-75, 40), to: world(45, 29), tone: "good", step: 2 }, note(-50, 45, "grain in", { step: 2, tone: "good" })],
);
export const climateTrade = worldFigure(
  "A world map. Tropical lands, Brazil, Ghana and Sri Lanka, are marked coffee, cocoa and tea; cold and cool lands, Norway, New Zealand and Canada, are marked fish, wool and wheat",
  [pin(-47, -20, "coffee", "w", { step: 1, tone: "bad" }), pin(-1.5, 7, "cocoa", "w", { step: 1, tone: "bad" }), pin(80.7, 7, "tea", "s", { step: 1, tone: "bad" }), pin(9, 62, "fish", "w", { step: 2 }), pin(172, -43, "wool", "w", { step: 2 }), pin(-106, 52, "wheat", "s", { step: 2 })],
);
export const cultureTrade = worldFigure(
  "A map of Asia with four famous crafts: carpets from Iran, shawls from Kashmir, porcelain from China and batik cloth from Indonesia",
  [pin(53, 33, "carpets", "s", { step: 1 }), pin(75, 34, "shawls", "n", { step: 1, tone: "bad" }), pin(116, 29, "porcelain", "n", { step: 1, tone: "good" }), pin(110, -7.5, "batik", "s", { step: 1, tone: "bad" })],
  { lon: [40, 150], lat: [-15, 55] },
);
export const tradeFactors = fig(
  "Two cards of factors in trade. Nature: resources, climate. People: population, skill and culture, cost, government policy",
  4.8,
  card(2.6, 4.2, 4.2, "population", ["many: more demand", "few: fewer goods made", "skills: IT services"], { step: 1, tone: "good" }), card(7.4, 4.2, 4.4, "cost and policy", ["import if cheaper", "free trade helps", "a ban stops trade"], { step: 2, tone: "accent" }),
);
export const seaTrade = worldFigure(
  "A map from Sri Lanka to Britain. Tea leaves Colombo by ship, passes the Suez Canal and reaches London",
  [...route([[79.8, 6.9], [60, 11], [45, 12], [38, 20], [32.5, 30], [20, 35], [0, 37.5], [-6, 36], [-10, 42], [-2, 50]], { step: 2, tone: "good" }), pin(79.8, 6.9, "tea", "s", { step: 1, tone: "good" }), pin(0, 51.5, "UK: no tea grown", "n", { step: 1, tone: "bad" })],
  { lon: [-40, 100], lat: [-12, 66] },
);
export const tradeWorked = fig(
  "Two rows. Country A: hot, much tea, no engines. Country B: cold, no tea, many engines. Arrows show tea to B and engines to A",
  5,
  table(["", "A: hot, wet", "B: cold"], [["tea", "plenty", "none"], ["engines", "none", "plenty"]], { top: 4.6, widths: [2.2, 3.4, 3.2], steps: true, tones: [undefined, "good", "bad"] }), arrow([3.3, 1.3], [7, 1.3], { step: 3, tone: "good" }), text([2.3, 1.3], "tea", { step: 3, tone: "good" }), arrow([7, 0.6], [3.3, 0.6], { step: 3, tone: "bad" }), text([8.2, 0.6], "engines", { step: 3, tone: "bad" }),
);

// ---------------------------------------------------------------- C04 Tourism and communication

export const tourismBars = fig(
  "Bars of tourism's direct share of GDP in 2018. Maldives 39 per cent, Macao 28, Seychelles 26, Papua New Guinea and DR Congo under 1",
  5.6,
  text([5, 5.2], "% of GDP from tourism, 2018"), bars([["Maldives", 38.9, { step: 1, tone: "good" }, "38.9"], ["Macao", 28, { step: 1, tone: "good" }, "28.0"], ["Seychelles", 25.7, { step: 1, tone: "good" }, "25.7"], ["P. N. Guinea", 0.66, { step: 2, tone: "bad" }, "0.7"], ["DR Congo", 0.66, { step: 2, tone: "bad" }, "0.7"]], { top: 4.4, row: 0.9, left: 3, length: 5.4 }),
);
export const tourismMap = worldFigure(
  "A world map marking places that live by tourism: the Maldives, Seychelles, Aruba, the Bahamas and St Lucia, all of them islands in warm seas",
  [pin(73, 4, "Maldives", "e", { step: 1, tone: "good" }), pin(55.5, -4.7, "Seychelles", "s", { step: 1, tone: "good" }), pin(-70, 12.5, "Aruba", "w", { step: 1, tone: "good" }), pin(-77, 25, "Bahamas", "n", { step: 1, tone: "good" }), pin(-61, 14, "St Lucia", "e", { step: 1, tone: "good" })],
);
export const tourismFactors = fig(
  "Two cards of what draws tourists. Nature: climate, hills and beaches, wildlife. People: transport, hotels, culture, safety",
  5,
  card(2.6, 4.4, 4.2, "nature", ["climate, relief", "beaches, wildlife", "water supply"], { step: 1, tone: "good" }), card(7.4, 4.4, 4.2, "people", ["transport", "hotels and culture", "peace, good policy"], { step: 2, tone: "accent" }),
);
export const timeline = fig(
  "A line of time with means of communication: smoke, horseman, telegram, telephone, radio, television, mobile, internet and satellite",
  5,
  arrow([0.3, 2.5], [9.8, 2.5]), ...([["smoke", 0.9, 1], ["horseman", 2.2, 1], ["telegram", 3.7, 2], ["telephone", 4.9, 2], ["radio, TV", 6.4, 2], ["mobile", 7.7, 3], ["satellite", 8.75, 3]] as [string, number, number][]).flatMap(([t, x, step], i) => [line([x, 2.3], [x, 2.7], { step }), tag([x, i % 2 ? 1.3 : 3.7], t, { step, tone: step === 1 ? "muted" : step === 2 ? "accent" : "good" })]),
);
export const satellite = fig(
  "A satellite above the curve of the earth. Lines go down from it to a phone, a television, a weather map and a ship finding its position",
  5.6,
  box([5, 4.7], 1, 0.6, undefined, { tone: "accent" }), box([3.7, 4.7], 1.3, 0.35, undefined, { tone: "good" }), box([6.3, 4.7], 1.3, 0.35, undefined, { tone: "good" }), curve([[0.2, 0.3], [5, 1.3], [9.8, 0.3]], { tone: "muted" }), ...([["TV, phone", 1.4, 1.6, 1], ["cyclones", 3.8, 2, 2], ["minerals", 6.2, 2, 2], ["position", 8.6, 1.6, 3]] as [string, number, number, number][]).flatMap(([t, x, y, step]) => [line([5 + (x - 5) * 0.15, 4.3], [x, y + 0.5], { step, dashed: true }), tag([x, y], t, { step })]),
);
export const messageWorked = fig(
  "Two rows. Hill station: cool climate and views, tourism. Fishing fleet warned of a storm: satellite, communication",
  4.6,
  box([2.6, 3.5], 4.7, 0.9, "Matheran, a hill town", { step: 1, tone: "good" }), arrow([5.1, 3.5], [6.2, 3.5], { step: 1 }), tag([7.8, 3.5], "tourism", { step: 1 }), box([2.6, 1.3], 4.7, 0.9, "storm seen from space", { step: 2, tone: "bad" }), arrow([5.1, 1.3], [5.9, 1.3], { step: 2 }), box([7.9, 1.3], 3.6, 0.9, "communication", { step: 2 }),
);

// ---------------------------------------------------------------- C05 Quaternary and quinary

export const ladder = fig(
  "A stepped pyramid of five layers from the bottom: primary, secondary, tertiary, quaternary, quinary",
  6,
  ...([["primary: take", 8.4, 1, "good"], ["secondary: make", 7.2, 1, "accent"], ["tertiary: serve", 6, 1, "accent"], ["quaternary: think", 4.9, 2, "bad"], ["quinary: decide", 3.9, 3, "bad"]] as [string, number, number, Tone][]).map(([t, w, step, tone], i) => box([5, 0.8 + i * 1.05], w, 0.95, t, { step, tone })),
);
export const quaternary = fig(
  "The word ideas in the centre with arrows to: teacher, software developer, researcher, accountant",
  5,
  circle([5, 2.5], 0.95, { tone: "good", step: 1 }), text([5, 2.5], "ideas", { step: 1 }), ...([["teacher", 1.6, 4.2], ["software", 8.4, 4.2], ["research", 1.6, 0.8], ["accounts", 8.4, 0.8]] as [string, number, number][]).flatMap(([t, x, y]) => [arrow([5 + (x - 5) * 0.32, 2.5 + (y - 2.5) * 0.45], [5 + (x - 5) * 0.7, 2.5 + (y - 2.5) * 0.8], { step: 2 }), tag([x, y], t, { step: 2 })]),
);
export const quinary = fig(
  "A decision at the top with arrows down to many: minister, judge and chief executive stand above lines leading to people",
  5,
  ...["minister", "judge", "chief executive"].flatMap((t, i) => [tag([[1.5, 4.2, 7.8][i], 4.2], t, { step: 1, tone: "bad" }), arrow([[1.5, 4.2, 7.8][i], 3.7], [[2.8, 4.6, 7][i], 2.8], { step: 2 })]), box([5, 2.3], 6, 0.9, "a rule or policy", { step: 2, tone: "accent" }), ...houses(Array.from({ length: 7 }, (_, i): Pt => [2 + i, 0.6]), { size: 0.45, step: 3 }), arrow([5, 1.8], [5, 1.3], { step: 3 }), text([9.2, 0.8], "many", { step: 3 }),
);
export const compare45 = fig(
  "A table. Quaternary: knowledge, research and teaching, software developer. Quinary: top decisions, policy, judge",
  4.6,
  table(["", "quaternary", "quinary"], [["work", "research, teach", "decide, rule"], ["needs", "special training", "highest power"], ["who", "teacher, coder", "judge, minister"]], { top: 4.1, widths: [1.9, 3.9, 3.7], steps: true, tones: [undefined, "good", "bad"] }),
);
export const hospitalWorked = fig(
  "Four rows for a hospital and health work. Ambulance driver: tertiary. Researcher of a vaccine: quaternary. Health secretary who sets the policy: quinary",
  4.4,
  table(["person", "level"], [["ambulance driver", "tertiary"], ["vaccine researcher", "quaternary"], ["health minister", "quinary"]], { top: 3.9, widths: [4.6, 3.4], steps: true, tones: [undefined, "good"] }),
);
export const grapeWhole = whole(grapeCotton);
export const modesIdea = fig(
  "Three layers. An aeroplane route in the air, a road and railway on the land, a ship's route on the water, and a pipeline under the ground",
  5.4,
  text([1.3, 4.7], "air", { step: 2 }), curve([[2.4, 4.3], [6, 5], [9.6, 4.3]], { step: 2, tone: "bad" }), line([0.3, 2.7], [6.2, 2.7], { step: 1, tone: "good" }), text([1.3, 3.2], "land", { step: 1 }), box([4, 3], 1.6, 0.5, undefined, { step: 1, tone: "good" }), area([[6.2, 2.7], [10, 2.7], [10, 1.4], [6.8, 1.4]], { step: 2, tone: "accent" }), text([8.4, 2], "water", { step: 2 }), box([8.3, 2.95], 1.6, 0.4, undefined, { step: 2, tone: "bad" }), line([0.3, 1.2], [6, 1.2], { step: 2, tone: "muted" }), text([2.4, 0.7], "pipeline", { step: 2 }), tag([7.8, 0.65], "trade and work", { step: 3, tone: "good" }),
);
export const messageIdea = fig(
  "Two services. Tourism: people go to a place. Communication: a message goes to people. Under both: services, tertiary",
  4.8,
  tag([2.6, 4.2], "tourism", { step: 1, tone: "good" }), text([1.2, 2.8], "people", { step: 1 }), arrow([2, 2.8], [3.4, 2.8], { step: 1, tone: "good" }), text([4.1, 2.8], "place", { step: 1 }), tag([7.4, 4.2], "communication", { step: 2, tone: "bad" }), text([6.1, 2.8], "message", { step: 2 }), arrow([7, 2.8], [8.2, 2.8], { step: 2, tone: "bad" }), text([9, 2.8], "people", { step: 2 }), box([5, 1], 7, 0.95, "services: tertiary", { step: 3, tone: "accent" }),
);
