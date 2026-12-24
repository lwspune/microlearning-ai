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
