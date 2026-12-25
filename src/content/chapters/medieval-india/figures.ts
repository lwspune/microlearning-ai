import { geo, indiaFigure } from "../../../figures/maps/india.ts";
import { timeline } from "../../../figures/timeline.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Medieval India: timelines drawn to scale, and maps with every place at its real longitude and
 * latitude (geo). Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
const place = (lon: number, lat: number, label: string, labelAt: FigureElement["labelAt"] = "ne", step?: number, tone?: Tone): FigureElement => ({
  kind: "point",
  at: geo(lon, lat),
  label,
  labelAt,
  ...(step && { step }),
  ...(tone && { tone }),
});
const region = (lon: number, lat: number, label: string, step?: number): FigureElement => ({ kind: "label", at: geo(lon, lat), label, labelAt: "n", tone: "muted", ...(step && { step }) });
const move = (from: [number, number], to: [number, number], step?: number, tone: Tone = "bad"): FigureElement => ({ kind: "vector", from: geo(...from), to: geo(...to), tone, ...(step && { step }) });

const DELHI = [77.21, 28.61] as const;

// ---- Timelines ---------------------------------------------------------------------------------------------

/** The five dynasties of the Delhi Sultanate, one per point of "Five dynasties in order". */
export const sultanateDynasties = timeline(
  "The five dynasties of the Delhi Sultanate as bars from 1206 to 1526: Early Turkish to 1290, Khaljis to 1320, Tughluqs to 1414, Sayyids to 1451, Lodis to 1526",
  [
    { name: "Early Turkish", from: 1206, to: 1290, step: 1 },
    { name: "Khaljis", from: 1290, to: 1320, step: 2, tone: "good" },
    { name: "Tughluqs", from: 1320, to: 1414, step: 3 },
    { name: "Sayyids", from: 1414, to: 1451, step: 4, tone: "good" },
    { name: "Lodis", from: 1451, to: 1526, step: 5 },
  ],
  { ticks: [1206, 1290, 1414, 1526] },
);

/** The Mughal emperors to Aurangzeb, with the Sur years between Humayun's two reigns. */
export const mughalEmperors = timeline(
  "Mughal reigns as bars from 1526 to 1707: Babur, Humayun, the Sur dynasty from 1540 to 1555, Humayun again, Akbar from 1556 to 1605, Jahangir, Shah Jahan and Aurangzeb from 1658 to 1707",
  [
    { name: "Babur", from: 1526, to: 1530 },
    { name: "Humayun", from: 1530, to: 1540 },
    { name: "Sur dynasty", from: 1540, to: 1555, tone: "muted" },
    { name: "Humayun", from: 1555, to: 1556 },
    { name: "Akbar", from: 1556, to: 1605, tone: "good" },
    { name: "Jahangir", from: 1605, to: 1627 },
    { name: "Shah Jahan", from: 1628, to: 1658, tone: "good" },
    { name: "Aurangzeb", from: 1658, to: 1707 },
  ],
  { ticks: [1526, 1556, 1605, 1658, 1707] },
);

/** Vijayanagara's four lines of rulers, one per point 3 to 6 of "Founding and four dynasties". */
export const vijayanagaraDynasties = timeline(
  "Vijayanagara's four dynasties as bars: Sangama from 1336 to 1485, Saluva to 1503, Tuluva to 1542, and Aravidu from 1542 to the end of the seventeenth century",
  [
    { name: "Sangama", from: 1336, to: 1485, step: 3 },
    { name: "Saluva", from: 1485, to: 1503, step: 4, tone: "good" },
    { name: "Tuluva", from: 1503, to: 1542, step: 5 },
    { name: "Aravidu", from: 1542, to: 1700, step: 6, tone: "good" },
  ],
  { ticks: [1336, 1485, 1542] },
);

// ---- Maps --------------------------------------------------------------------------------------------------

const NORTH = { lon: [66, 92] as [number, number], lat: [18, 37.5] as [number, number] };
const DECCAN = { lon: [71.5, 82] as [number, number], lat: [12.5, 21] as [number, number] };
const SOUTH = { lon: [73, 85] as [number, number], lat: [7.5, 16] as [number, number] };

/** The tripartite struggle: three powers around Kanauj. */
export const tripartiteStruggle: Figure = indiaFigure(
  "A map of India: Kanauj in the Ganga valley, with the Gurjara-Pratiharas to its west, the Palas in Bengal and Bihar, and the Rashtrakutas in the Deccan, all pressing towards it",
  [
    place(79.92, 27.05, "Kanauj", "n", 1, "bad"),
    region(72.5, 24.6, "Gurjara-Pratiharas", 2),
    region(87.2, 23.6, "Palas", 2),
    region(77, 17.6, "Rashtrakutas", 2),
    move([74.8, 25.6], [79.3, 26.9], 2, "muted"),
    move([86.2, 24.4], [80.6, 26.9], 2, "muted"),
    move([77.6, 18.9], [79.6, 26.4], 2, "muted"),
  ],
  { lon: [67, 92], lat: [14, 32] },
);

/** The Chola heartland: the two temple capitals in the Kaveri delta. */
export const cholaHeartland: Figure = indiaFigure(
  "A map of south India with the Chola temple cities Thanjavur and Gangaikondacholapuram in the Kaveri delta",
  [place(79.14, 10.79, "Thanjavur", "sw", 3), place(79.45, 11.21, "Gangaikondacholapuram", "nw", 3)],
  SOUTH,
);

/** Rajendra I's raids, one per point of his slide. */
export const rajendraRaids: Figure = indiaFigure(
  "A map of India with the Chola kingdom in the south and Rajendra I's raids: north to the Ganga valley, south to Sri Lanka and east across the sea to Srivijaya in Sumatra",
  [
    place(79.14, 10.79, "Thanjavur", "sw"),
    move([79.8, 12.2], [87.6, 22.4], 2),
    region(87.6, 22.7, "Ganga valley", 2),
    place(79.45, 11.21, "Gangaikondacholapuram", "w", 3),
    move([79.6, 10.2], [80.6, 8.2], 4),
    region(80.4, 6.6, "Sri Lanka", 4),
    move([80.6, 11.4], [96.8, 8.0], 5),
    region(95.5, 8.6, "to Srivijaya", 5),
  ],
  { lon: [72, 98.5], lat: [5.5, 25] },
);

/** The Delhi Sultanate: ruled from Delhi, raided by the Mongols, ended at Panipat. */
export const sultanateMap: Figure = indiaFigure(
  "A map of north India with Delhi, the Sultanate's capital, Mongol raids coming from the north-west, and Panipat, where it ended in 1526",
  [place(...DELHI, "Delhi", "se", 1), move([67, 35.6], [72.8, 31.6], 5), region(68.6, 35.9, "Mongols", 5), place(76.97, 29.39, "Panipat, 1526", "nw", 6, "bad")],
  NORTH,
);

/** Muhammad Tughluq moves people from Delhi to Daulatabad. */
export const tughluqCapital: Figure = indiaFigure(
  "A map of India with an arrow from Delhi south to Daulatabad in the Deccan, Muhammad Tughluq's new capital",
  [place(...DELHI, "Delhi", "ne"), move([77, 28], [75.4, 20.5], 2), place(75.21, 19.94, "Daulatabad", "w", 2, "bad")],
  { lon: [68, 88], lat: [15, 33] },
);

/** Babur's road into India, one place per point of his slide. */
export const baburCampaigns: Figure = indiaFigure(
  "A map of north-west India: Kabul, which Babur seized in 1504, Panipat, where he defeated Ibrahim Lodi in 1526, Delhi and Agra, and Khanua, where he defeated Rana Sanga in 1527",
  [
    place(69.17, 34.53, "Kabul, 1504", "n", 1),
    place(76.97, 29.39, "Panipat, 1526", "nw", 2, "bad"),
    place(...DELHI, "Delhi", "e", 2),
    place(78.01, 27.18, "Agra", "e", 2),
    place(77.55, 27.03, "Khanua, 1527", "sw", 3, "bad"),
  ],
  { lon: [66, 84], lat: [23, 37.5] },
);

/** Talikota, 1565: the Deccan Sultanates against Vijayanagara. */
export const talikota: Figure = indiaFigure(
  "A map of the Deccan: Bijapur, Ahmadnagar and Golconda join against Vijayanagara and meet it at Talikota in 1565; the empire then moves east to Penukonda and Chandragiri",
  [
    place(76.46, 15.33, "Vijayanagara", "e"),
    place(76.32, 16.47, "Talikota, 1565", "e", 3, "bad"),
    place(75.71, 16.83, "Bijapur", "w", 4),
    place(74.75, 19.09, "Ahmadnagar", "n", 4),
    place(78.4, 17.38, "Golconda", "e", 4),
    place(77.59, 14.08, "Penukonda", "e", 6, "good"),
    place(79.31, 13.58, "Chandragiri", "s", 6, "good"),
  ],
  DECCAN,
);

/** New regional powers: the Marathas, the Sikhs and the Ahoms, one per point of the idea slide. */
export const regionalPowers: Figure = indiaFigure(
  "A map of India with three new powers: the Marathas at Pune in the Deccan, the Sikhs at Lahore in the Punjab, and the Ahoms at Garhgaon in Assam",
  [
    place(73.86, 18.52, "Marathas: Pune", "e", 2),
    place(74.35, 31.55, "Sikhs: Lahore", "e", 5),
    place(94.73, 26.93, "Ahoms: Garhgaon", "sw", 6),
  ],
);

/** Shivaji's wars, one place per point. */
export const shivajiWars: Figure = indiaFigure(
  "A map of the western Deccan: Bijapur, whose general Afzal Khan Shivaji killed in 1659; Pune, where he attacked Shaista Khan in 1663; and Purandar, where he signed a treaty in 1665",
  [
    place(75.71, 16.83, "Bijapur, 1659", "e", 3),
    place(73.86, 18.52, "Pune, 1663", "n", 4, "bad"),
    place(73.98, 18.28, "Purandar, 1665", "se", 5),
  ],
  { lon: [71.5, 79], lat: [15, 21] },
);

/** Bhakti and Sufi centres across India, one group per point of the idea slide. */
export const bhaktiMap: Figure = indiaFigure(
  "A map of India: the Alvars and Nayanars in the Tamil land; later saints in Karnataka, at Pandharpur in Maharashtra, at Varanasi and in Bengal; Guru Nanak at Kartarpur; Chishti dargahs at Ajmer and Delhi",
  [
    region(78.6, 10.3, "Tamil land", 2),
    region(75.9, 14.4, "Karnataka", 3),
    place(75.33, 17.68, "Pandharpur", "w", 3),
    place(82.97, 25.32, "Varanasi", "nw", 3),
    region(88.4, 22.2, "Bengal", 3),
    place(75.02, 32.09, "Kartarpur", "e", 4),
    place(74.64, 26.45, "Ajmer", "w", 6, "good"),
    place(...DELHI, "Delhi", "e", 6, "good"),
  ],
);

// ---- Diagrams ----------------------------------------------------------------------------------------------

const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone): FigureElement => ({ kind: "box", at, w, h: 0.75, label, ...(step && { step }), ...(tone && { tone }) });
const note = (at: Pt, label: string, step?: number): FigureElement => ({ kind: "label", at, label, labelAt: "s", tone: "muted", ...(step && { step }) });

/** A province's officers, one row per point of "Provinces and their officers". */
export const provinceOfficers: Figure = {
  alt: "A diagram of a Mughal province, the suba, and its officers: the subadar who governed it, the diwan for finance, the bakhshi for military pay, the sadr for religious grants, the faujdar for military command and the kotwal for the town police",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.4] },
  elements: [
    box([5, 5.7], 3.9, "Suba (province)", 1, "muted"),
    box([1.8, 3.9], 2.6, "Subadar", 1),
    note([1.8, 3.45], "governs", 1),
    box([5, 3.9], 2.6, "Diwan", 3),
    note([5, 3.45], "finance", 3),
    box([8.2, 3.9], 2.6, "Bakhshi", 4),
    note([8.2, 3.45], "military pay", 4),
    box([1.8, 1.6], 2.6, "Sadr", 4),
    note([1.8, 1.15], "religious grants", 4),
    box([5, 1.6], 2.6, "Faujdar", 5),
    note([5, 1.15], "army commander", 5),
    box([8.2, 1.6], 2.6, "Kotwal", 5),
    note([8.2, 1.15], "town police", 5),
  ],
};

// ---- Sources (C09) -----------------------------------------------------------------------------------------

const arrow = (from: Pt, to: Pt, step?: number): FigureElement => ({ kind: "vector", from, to, tone: "muted", ...(step && { step }) });
const above = (at: Pt, label: string, step?: number): FigureElement => ({ kind: "label", at, label, labelAt: "n", tone: "muted", ...(step && { step }) });
/** A row of boxes: a writer, an arrow, and the work he wrote. */
const wrote = (y: number, who: string, work: string, step: number, xs = { who: 2.2, whoW: 3.8, work: 7.4, workW: 4.6 }): FigureElement[] => [
  box([xs.who, y], xs.whoW, who, step),
  arrow([xs.who + xs.whoW / 2 + 0.1, y], [xs.work - xs.workW / 2 - 0.1, y], step),
  box([xs.work, y], xs.workW, work, step, "good"),
];

/** The idea slide: two kinds of written source, one point at a time. */
export const sourcesIdea: Figure = {
  alt: "A diagram: written sources split into travellers' accounts (al-Biruni, Ibn Battuta, François Bernier) and court histories (a reign in order, usually by a courtier, mostly in Persian); both were manuscripts copied by hand; historians compare sources",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.7] },
  elements: [
    box([5, 6.1], 4.0, "Written sources", 1, "muted"),
    arrow([4.0, 5.72], [2.9, 5.1], 1),
    arrow([6.0, 5.72], [7.1, 5.1], 1),
    box([2.5, 4.7], 4.6, "Travellers' accounts", 1),
    box([7.5, 4.7], 4.6, "Court histories", 1),
    note([2.5, 4.25], "al-Biruni", 2),
    note([2.5, 3.75], "Ibn Battuta", 2),
    note([2.5, 3.25], "François Bernier", 2),
    note([7.5, 4.25], "a reign, in order", 3),
    note([7.5, 3.75], "usually by a courtier", 3),
    note([7.5, 3.25], "mostly in Persian", 4),
    arrow([2.5, 2.55], [3.5, 2.12], 5),
    arrow([7.5, 2.55], [6.5, 2.12], 5),
    box([5, 1.7], 6.4, "Manuscripts: copied by hand", 5),
    box([5, 0.5], 6.4, "Historians compare sources", 6, "good"),
  ],
};

/** Why historians read travellers: what the comparison with home gives and costs, one box per point. */
export const travellersEye: Figure = {
  alt: "A flowchart: a traveller notices food, dress, customs and markets; he compares them with his own land; this shows everyday life left out by chronicles, but can also make him misunderstand or judge by home; so historians check each account against other sources",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 6.4] },
  elements: [
    box([5, 5.8], 8.4, "Notices food, dress, customs, markets", 1),
    arrow([5, 5.4], [5, 4.87], 2),
    box([5, 4.45], 6.4, "Compares with his own land", 2),
    arrow([3.8, 4.05], [2.8, 3.27], 3),
    arrow([6.2, 4.05], [7.2, 3.27], 4),
    box([2.5, 2.85], 4.6, "Sees everyday life", 3, "good"),
    note([2.5, 2.42], "left out by chronicles", 3),
    box([7.5, 2.85], 4.6, "Misunderstands", 4, "bad"),
    note([7.5, 2.42], "or judges by home", 4),
    arrow([2.5, 1.72], [3.9, 1.22], 5),
    arrow([7.5, 1.72], [6.1, 1.22], 5),
    box([5, 0.8], 6.4, "Check against other sources", 5),
  ],
};

/** Al-Biruni's life and book, one box per point. */
export const alBiruniLife: Figure = {
  alt: "A flowchart of al-Biruni's life: born in 973 in Khwarizm, in present-day Uzbekistan; taken to Ghazni in 1017 after Mahmud of Ghazni took Khwarizm; learns Sanskrit with Brahmanas; writes the Kitab-ul-Hind in Arabic in 80 chapters, on religion, festivals, astronomy and laws; translates Sanskrit into Arabic",
  axes: "none",
  view: { x: [0, 10], y: [1.6, 9.5] },
  elements: [
    box([5, 9.0], 5.6, "973: born in Khwarizm", 1),
    note([5, 8.55], "present-day Uzbekistan", 1),
    arrow([5, 7.88], [5, 7.42], 2),
    box([5, 7.0], 5.6, "1017: taken to Ghazni", 2),
    note([5, 6.55], "Mahmud of Ghazni took Khwarizm", 2),
    arrow([5, 5.88], [5, 5.42], 3),
    box([5, 5.0], 7.4, "Learns Sanskrit with Brahmanas", 3),
    arrow([5, 4.6], [5, 4.22], 4),
    box([5, 3.8], 8.0, "Kitab-ul-Hind: Arabic, 80 chapters", 4, "good"),
    note([5, 3.35], "religion, festivals, astronomy, laws", 5),
    box([5, 2.2], 7.4, "Translates Sanskrit into Arabic", 6, "muted"),
  ],
};

/** Al-Biruni's three barriers stand between him and India; then the texts he leaned on. */
export const biruniBarriers: Figure = {
  alt: "A diagram: three barriers stand between al-Biruni and India: language (Sanskrit), religious beliefs and insularity; below, he relied on the Brahmanas' Sanskrit texts (the Vedas, the Puranas, the Manusmriti), so his account of caste follows the texts",
  axes: "none",
  view: { x: [0, 10], y: [0, 7.0] },
  elements: [
    box([1.4, 4.8], 2.4, "Al-Biruni", 1),
    box([8.6, 4.8], 2.4, "India", 1),
    above([5, 6.3], "Barriers", 1),
    box([5, 5.75], 4.2, "Language: Sanskrit", 2, "bad"),
    box([5, 4.8], 4.2, "Religious beliefs", 3, "bad"),
    box([5, 3.85], 4.2, "Insularity", 4, "bad"),
    box([5, 2.4], 8.2, "Relied on Brahmanas' Sanskrit texts", 5),
    note([5, 1.95], "Vedas, Puranas, Manusmriti", 5),
    arrow([5, 1.4], [5, 0.92], 6),
    box([5, 0.5], 7.6, "His caste account follows texts", 6),
  ],
};

/** Ibn Battuta's life, one box per point. */
export const ibnBattutaLife: Figure = {
  alt: "A flowchart of Ibn Battuta's life: born in Tangier, Morocco; reaches Sind in 1333; qazi, or judge, of Delhi; envoy to China in 1342; back to Morocco in 1354, where his Rihla is in Arabic",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 7.0] },
  elements: [
    box([5, 6.4], 5.8, "Born in Tangier, Morocco", 1),
    arrow([5, 6.0], [5, 5.57], 2),
    box([5, 5.15], 5.8, "1333: reaches Sind", 2),
    arrow([5, 4.75], [5, 4.32], 3),
    box([5, 3.9], 5.8, "Qazi (judge) of Delhi", 3, "good"),
    arrow([5, 3.5], [5, 3.07], 4),
    box([5, 2.65], 5.8, "1342: envoy to China", 4),
    arrow([5, 2.25], [5, 1.82], 5),
    box([5, 1.4], 5.8, "1354: back to Morocco", 5),
    note([5, 0.95], "the Rihla, in Arabic", 5),
  ],
};

/** The two posts along four miles of road: the uluq's horses every four miles, the dawa's three stations a mile. */
const MILE = 1.6;
const ROAD = 3.2;
export const postSystem: Figure = {
  alt: "Four miles of road drawn to scale: the uluq, the horse-post, has a station at each end, four miles apart; the dawa, the foot-post, has three stations to every mile",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 3.3] },
  elements: [
    { kind: "segment", from: [ROAD, 0.9], to: [ROAD + 4 * MILE, 0.9], tone: "muted" },
    ...[0, 1, 4].map((m): FigureElement => ({ kind: "segment", from: [ROAD + m * MILE, 0.8], to: [ROAD + m * MILE, 1.0], tone: "muted" })),
    { kind: "label", at: [ROAD + MILE, 0.9], label: "1 mile", labelAt: "s", tone: "muted" },
    { kind: "label", at: [ROAD + 4 * MILE, 0.9], label: "4 miles", labelAt: "s", tone: "muted" },
    { kind: "label", at: [ROAD - 0.3, 2.7], label: "Uluq: horses", labelAt: "w" },
    { kind: "segment", from: [ROAD, 2.7], to: [ROAD + 4 * MILE, 2.7], tone: "muted" },
    ...[0, 4].map((m): FigureElement => ({ kind: "point", at: [ROAD + m * MILE, 2.7] })),
    { kind: "label", at: [ROAD - 0.3, 1.8], label: "Dawa: on foot", labelAt: "w" },
    { kind: "segment", from: [ROAD, 1.8], to: [ROAD + 4 * MILE, 1.8], tone: "muted" },
    ...Array.from({ length: 13 }, (_, k): FigureElement => ({ kind: "point", at: [Math.round((ROAD + (k * MILE) / 3) * 1000) / 1000, 1.8], tone: "good" })),
  ],
};

/** François Bernier, one row per point. */
export const bernierLife: Figure = {
  alt: "A diagram of François Bernier, a French doctor: twelve years in the Mughal empire from 1656 to 1668; physician to Prince Dara Shukoh, later serving Danishmand Khan; his book Travels in the Mogul Empire; Mughal India compared with Europe, usually to Europe's advantage",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 7.1] },
  elements: [
    box([5, 6.6], 7.4, "François Bernier: French doctor", 1),
    { kind: "label", at: [1.6, 5.4], label: "1656", labelAt: "w", step: 2 },
    box([5, 5.4], 6.6, "12 years in the Mughal empire", 2),
    { kind: "label", at: [8.4, 5.4], label: "1668", labelAt: "e", step: 2 },
    box([2.6, 4.1], 4.2, "Dara Shukoh", 3),
    note([2.6, 3.65], "physician to the prince", 3),
    arrow([4.8, 4.1], [5.6, 4.1], 3),
    box([7.6, 4.1], 3.8, "Danishmand Khan", 3),
    note([7.6, 3.65], "later served", 3),
    box([5, 2.5], 6.6, "Travels in the Mogul Empire", 4, "good"),
    box([2.6, 1.2], 3.4, "Mughal India", 5, "muted"),
    box([7.4, 1.2], 3.4, "Europe", 5, "good"),
    note([5, 0.75], "usually to Europe's advantage", 5),
  ],
};

/** Bernier's argument about land, what later thinkers took from it, and the historians' reply. */
export const bernierLand: Figure = {
  alt: "A flowchart of Bernier's argument: the emperor owns all land, so there is no private property in land; holders who cannot pass land to their children do not invest; decline, in Bernier's view; Montesquieu drew oriental despotism and Karl Marx the Asiatic mode of production from such accounts; but this is not shown in Mughal documents",
  axes: "none",
  view: { x: [0, 10], y: [1.1, 9.5] },
  elements: [
    box([5, 9.0], 5.4, "Emperor owns all land", 1),
    note([5, 8.55], "no private property in land", 1),
    arrow([5, 7.88], [5, 7.42], 2),
    box([5, 7.0], 5.4, "Holders do not invest", 2),
    note([5, 6.55], "cannot pass land to children", 2),
    arrow([5, 5.88], [5, 5.42], 3),
    box([5, 5.0], 5.8, "Decline (Bernier's view)", 3, "bad"),
    arrow([3.6, 4.6], [2.7, 3.92], 4),
    arrow([6.4, 4.6], [7.3, 3.92], 5),
    box([2.4, 3.5], 3.6, "Montesquieu", 4),
    note([2.4, 3.05], "oriental despotism", 4),
    box([7.6, 3.5], 3.6, "Karl Marx", 5),
    note([7.6, 3.05], "Asiatic mode", 5),
    note([7.6, 2.6], "of production", 5),
    box([5, 1.5], 6.8, "Not shown in Mughal documents", 6, "good"),
  ],
};

/** Other travellers by century and homeland, one or two rows per point. */
const century = (y: number, when: string, who: string, step: number): FigureElement[] => [box([1.75, y], 3.1, when, step, "muted"), box([6.6, y], 6.0, who, step)];
export const otherTravellers: Figure = {
  alt: "A table of travellers by century: thirteenth, Marco Polo of Venice; fifteenth, Afanasii Nikitin of Russia; sixteenth, Seydi Ali Reis of Turkey; seventeenth, Tavernier of France and Manucci of Venice",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 5.3] },
  elements: [
    ...century(4.8, "13th century", "Marco Polo, Venice", 1),
    ...century(3.8, "15th century", "Afanasii Nikitin, Russia", 3),
    ...century(2.8, "16th century", "Seydi Ali Reis, Turkey", 3),
    ...century(1.8, "17th century", "Tavernier, France", 4),
    ...century(0.8, "17th century", "Manucci, Venice", 4),
  ],
};

/** The Sultanate's chroniclers and their works, one row per point. */
export const sultanateChroniclers: Figure = {
  alt: "A table of writers and works: Minhaj-i Siraj, the Tabaqat-i Nasiri; Ziauddin Barani, the Tarikh-i Firuz Shahi; Amir Khusrau, called Tuti-e-Hind, the Nuh Sipihr and the Tarikh-i Alai; chroniclers wrote for the Sultans",
  axes: "none",
  view: { x: [0, 10], y: [0.7, 6.9] },
  elements: [
    above([2.2, 6.3], "Writer"),
    above([7.4, 6.3], "Work"),
    ...wrote(5.6, "Minhaj-i Siraj", "Tabaqat-i Nasiri", 1),
    ...wrote(4.5, "Ziauddin Barani", "Tarikh-i Firuz Shahi", 2),
    box([2.2, 2.95], 3.8, "Amir Khusrau", 3),
    note([2.2, 2.5], "Tuti-e-Hind", 5),
    arrow([4.2, 3.1], [5.0, 3.4], 4),
    box([7.4, 3.45], 4.6, "Nuh Sipihr", 4, "good"),
    arrow([4.2, 2.8], [5.0, 2.5], 4),
    box([7.4, 2.45], 4.6, "Tarikh-i Alai", 4, "good"),
    note([5, 1.45], "Chroniclers wrote for the Sultans", 6),
  ],
};

/** Mughal memoirs and chronicles, one row per point. */
const MUGHAL_COLS = { who: 2.35, whoW: 4.3, work: 7.4, workW: 4.4 };
export const mughalChronicles: Figure = {
  alt: "A table of writers and works: Babur, the Babur Nama, in Turki; Gulbadan Begum, the Humayun Nama; Abul Fazl, the Akbar Nama, whose third volume is the Ain-i Akbari; Abdul Hamid Lahori, the Badshah Nama; the official histories were by courtiers",
  axes: "none",
  view: { x: [0, 10], y: [0.75, 7.35] },
  elements: [
    above([2.35, 6.8], "Writer"),
    above([7.4, 6.8], "Work"),
    ...wrote(6.1, "Babur", "Babur Nama", 1, MUGHAL_COLS),
    note([7.4, 5.65], "in Turki", 1),
    ...wrote(4.6, "Gulbadan Begum", "Humayun Nama", 2, MUGHAL_COLS),
    ...wrote(3.4, "Abul Fazl", "Akbar Nama", 3, MUGHAL_COLS),
    note([7.4, 2.95], "third volume: Ain-i Akbari", 3),
    ...wrote(1.9, "Abdul Hamid Lahori", "Badshah Nama", 4, MUGHAL_COLS),
    note([5, 1.4], "Official histories: by courtiers", 5),
  ],
};

/** Persian at court: where it came from, what it mixed into, what was put into it. */
export const persianCourt: Figure = {
  alt: "A diagram: Persian, the language of court and history; the Mughals' mother tongue Turki gives way to it; Persian mixes with Hindavi, the speech of north India, into Urdu; into Persian go the Mahabharata, as the Razmnama, and about fifty Upanishads, as the Sirr-i Akbar",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 6.25] },
  elements: [
    box([5, 5.1], 2.8, "Persian", 1, "good"),
    above([5, 5.6], "court, history", 1),
    box([1.6, 5.1], 2.4, "Turki", 2, "muted"),
    above([1.6, 5.6], "mother tongue", 2),
    arrow([2.85, 5.1], [3.55, 5.1], 2),
    box([8.4, 5.1], 2.4, "Hindavi", 3),
    above([8.4, 5.6], "north India", 3),
    arrow([5, 4.7], [5, 4.12], 3),
    arrow([7.9, 4.7], [6.3, 3.9], 3),
    box([5, 3.7], 2.4, "Urdu", 3, "good"),
    { kind: "segment", from: [0.3, 3.1], to: [9.7, 3.1], dashed: true, tone: "muted", step: 4 },
    above([2.7, 2.45], "Translated into Persian", 4),
    box([2.7, 1.9], 5.0, "Mahabharata", 4),
    arrow([5.25, 1.9], [6.35, 1.9], 4),
    box([8.0, 1.9], 3.2, "Razmnama", 4, "good"),
    box([2.7, 0.7], 5.0, "About fifty Upanishads", 6),
    arrow([5.25, 0.7], [6.35, 0.7], 6),
    box([8.0, 0.7], 3.2, "Sirr-i Akbar", 6, "good"),
  ],
};

/** The imperial kitabkhana: the crafts that made a manuscript, and why copies differ. */
export const kitabkhana: Figure = {
  alt: "A diagram of the imperial kitabkhana: paper makers, scribes (in the nastaliq style), gilders, painters and bookbinders all work on a manuscript; below it, one copy and another copy, which historians compare",
  axes: "none",
  view: { x: [0, 10], y: [0.4, 7.4] },
  elements: [
    { kind: "curve", points: [[0.2, 2.2], [9.8, 2.2], [9.8, 7.2], [0.2, 7.2], [0.2, 2.2]], dashed: true, tone: "muted", step: 1 },
    note([5, 7.05], "Imperial kitabkhana", 1),
    box([5, 4.6], 2.8, "Manuscript", 1, "good"),
    box([1.85, 5.7], 2.9, "Paper makers", 2),
    box([8.15, 5.7], 2.9, "Scribes", 2),
    box([1.85, 3.5], 2.9, "Gilders", 2),
    box([8.15, 3.5], 2.9, "Painters", 2),
    box([5, 2.9], 2.9, "Bookbinders", 2),
    arrow([3.35, 5.45], [3.95, 5.02], 2),
    arrow([6.65, 5.45], [6.05, 5.02], 2),
    arrow([3.35, 3.75], [3.95, 4.18], 2),
    arrow([6.65, 3.75], [6.05, 4.18], 2),
    arrow([5, 3.3], [5, 4.18], 2),
    note([8.15, 5.25], "nastaliq style", 3),
    box([1.6, 1.0], 2.6, "One copy", 6),
    above([5, 0.7], "compare copies", 6),
    box([8.4, 1.0], 3.0, "Another copy", 6),
  ],
};

/** The worked example: Barani and Ibn Battuta side by side, one cell per step. */
export const twoSources: Figure = {
  alt: "A two-column table: Barani, a courtier writing a Persian chronicle with the court's view, who wrote for rulers; Ibn Battuta, qazi of Delhi, an outsider and eyewitness who noticed the uluq and dawa but judged by home; below, most weight where they agree",
  axes: "none",
  view: { x: [0, 10], y: [0.4, 6.85] },
  elements: [
    box([2.5, 6.35], 4.7, "Barani", 1),
    box([2.5, 5.35], 4.7, "Courtier", 1, "muted"),
    box([2.5, 4.4], 4.7, "Persian chronicle", 1, "muted"),
    box([2.5, 3.45], 4.7, "Court's view", 1, "muted"),
    box([2.5, 2.5], 4.7, "Writes for rulers", 2, "bad"),
    box([7.5, 6.35], 4.7, "Ibn Battuta", 3),
    box([7.5, 5.35], 4.7, "Qazi of Delhi", 3, "muted"),
    box([7.5, 4.4], 4.7, "Outsider, eyewitness", 3, "muted"),
    box([7.5, 3.45], 4.7, "Notices uluq, dawa", 4, "good"),
    box([7.5, 2.5], 4.7, "Judges by home", 4, "bad"),
    arrow([2.5, 2.05], [3.7, 1.37], 5),
    arrow([7.5, 2.05], [6.3, 1.37], 5),
    box([5, 0.95], 6.6, "Most weight where they agree", 5, "good"),
  ],
};
