import { geo, indiaFigure, river } from "../../../../figures/maps/india.ts";
import type { Concept, Figure, FigureElement, Pt } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const place = (lon: number, lat: number, label: string, labelAt: At, step?: number, tone?: Tone): FigureElement => ({
  kind: "point",
  at: geo(lon, lat),
  label,
  labelAt,
  ...(tone && { tone }),
  ...(step && { step }),
});
const note = (lon: number, lat: number, label: string, labelAt: At, step?: number, tone: Tone = "accent"): FigureElement => ({
  kind: "label",
  at: geo(lon, lat),
  label,
  labelAt,
  tone,
  ...(step && { step }),
});
/** A schematic soil region on the India map, drawn through looked-up places on its edge. */
const zone = (pts: [number, number][], tone: Tone, step?: number): FigureElement => ({
  kind: "area",
  points: pts.map(([lon, lat]) => geo(lon, lat)),
  tone,
  ...(step && { step }),
});
/** Text alone on a schematic (plane units, not a map). */
const tag = (at: Pt, label: string, labelAt?: At, step?: number, tone: Tone = "accent"): FigureElement => ({
  kind: "label",
  at,
  label,
  ...(labelAt && { labelAt }),
  tone,
  ...(step && { step }),
});

// Soil regions are schematic (NCERT Class 11 "India: Physical Environment" ch. 6 and Class 10 "Contemporary India II"
// ch. 1 give no coordinates), drawn through looked-up places (decimal degrees):
// Alluvial, Northern Plains: foothills at Pathankot 75.65E 32.27N, Chandigarh 76.78E 30.73N, Haridwar 78.16E 29.95N,
// Haldwani 79.51E 29.22N, along the Nepal border to Raxaul 84.85E 27.0N, Jogbani 87.25E 26.4N, Siliguri 88.43E 26.7N;
// the West Bengal–Bangladesh border by Malda 88.14E 25.0N to the Sundarbans 88.9E 22.0N; back west by Bardhaman
// 87.86E 23.23N, the Rajmahal hills 87.8E 25.0N, Gaya 85.0E 24.8N (the plain's southern edge), Mirzapur 82.57E 25.15N,
// Banda 80.33E 25.48N, south of Agra 78.0E 27.18N (leaving out the Chambal and Bundelkhand), Rewari 76.6E 28.2N,
// Fazilka 74.03E 30.4N, Amritsar 74.87E 31.63N.
// Black, the Deccan lava plateau: Dahod 74.25E 22.84N, Mandsaur 75.07E 24.07N, Guna 77.31E 24.65N, Sagar 78.73E 23.84N,
// Jabalpur 79.95E 23.18N, Mandla 80.37E 22.6N, Nagpur 79.09E 21.15N, Yavatmal 78.12E 20.39N, Bidar 77.52E 17.91N,
// Kalaburagi 76.83E 17.33N, Vijayapura 75.71E 16.83N, Kolhapur 74.24E 16.7N, then the Western Ghats crest north
// (Mahabaleshwar 73.656E 17.924N, Kalsubai 73.711E 19.601N, near the Tapi 73.85E 21.0N) and Surat district 73.4E 21.4N.
// Saurashtra's interior: Rajkot 70.8E 22.3N, Morbi 70.84E 22.82N, Botad 71.67E 22.17N, Amreli 71.22E 21.6N,
// Junagadh 70.46E 21.52N.
// Laterite, the west coast and the Western Ghats from Ratnagiri to Kerala: coast at Ratnagiri 73.3E 17.0N, Vengurla
// 73.63E 15.86N, Panaji 73.83E 15.49N, Karwar 74.13E 14.81N, Udupi 74.75E 13.34N, Mangaluru 74.86E 12.87N, Kannur
// 75.37E 11.87N, Kozhikode 75.78E 11.25N, Kochi 76.27E 9.93N, Kollam 76.6E 8.88N, Thiruvananthapuram 76.95E 8.5N
// (each pulled about 0.1° inland); crest at Agasthyamalai 77.25E 8.62N, Anai Mudi 77.064E 10.17N, Doda Betta 76.736E
// 11.401N, Kodagu 75.7E 12.2N, Kudremukh 75.27E 13.13N, Amboli 74.0E 15.96N, Koyna 73.7E 17.3N.
// Arid, western Rajasthan: Anupgarh 73.24E 29.19N, Bikaner 73.3E 28.0N, Tanot 70.28E 27.8N, Jaisalmer 70.91E 26.91N,
// Munabao 70.27E 25.75N, Barmer 71.4E 25.75N, Jodhpur 73.0E 26.3N, Nagaur 73.73E 27.2N, Churu 74.97E 28.3N.
// Red soil, as points: Bengaluru 77.59E 12.97N (Karnataka plateau), Ranchi 85.31E 23.34N (Chota Nagpur plateau).
// Worked example: Patna 85.14E 25.61N, Akola 77.0E 20.71N, Mangaluru 74.86E 12.87N.
const ALLUVIAL: [number, number][] = [
  [75.65, 32.27], [76.78, 30.73], [78.16, 29.95], [79.51, 29.22], [80.4, 28.6], [81.6, 28.0], [83.37, 27.3], [84.85, 27.0],
  [87.25, 26.4], [88.43, 26.6], [88.6, 25.0], [88.2, 24.2], [88.8, 23.0], [88.9, 22.0], [88.0, 21.8], [87.86, 23.23],
  [87.8, 25.0], [87.0, 25.1], [85.0, 24.7], [83.5, 25.0], [82.6, 25.1], [81.8, 25.3], [80.4, 25.6], [79.0, 26.0],
  [78.0, 26.4], [77.5, 27.0], [77.0, 27.8], [76.3, 28.3], [75.5, 28.8], [74.5, 29.4], [73.9, 30.2], [74.6, 31.0],
  [74.9, 31.6], [75.4, 32.2],
];
// Brahmaputra valley, Assam: Dhubri 89.98E 26.02N, Guwahati 91.74E 26.14N, Tezpur 92.80E 26.63N, Jorhat 94.20E 26.75N,
// Dibrugarh 94.91E 27.48N, Tinsukia 95.36E 27.49N; the valley runs about 40 km either side of the river.
const ASSAM: [number, number][] = [
  [90.0, 26.4], [91.5, 26.55], [92.8, 26.9], [94.0, 27.15], [95.0, 27.7], [95.6, 27.75],
  [95.6, 27.3], [94.6, 27.05], [94.1, 26.55], [92.8, 26.35], [91.7, 26.05], [90.0, 25.95],
];
const SAURASHTRA: [number, number][] = [[70.2, 22.3], [70.9, 22.6], [71.6, 22.2], [71.6, 21.5], [70.9, 21.2], [70.1, 21.6]];
const DECCAN: [number, number][] = [
  [74.3, 22.9], [75.0, 24.1], [76.6, 24.3], [78.7, 23.8], [80.0, 23.1], [80.4, 22.4], [79.1, 21.1], [78.1, 20.3],
  [77.4, 18.6], [77.5, 17.9], [76.8, 17.3], [75.7, 16.6], [74.5, 16.2], [74.1, 16.6], [73.7, 17.9], [73.75, 19.6],
  [73.4, 20.6], [73.5, 21.6], [74.0, 22.4],
];
const LATERITE: [number, number][] = [
  [73.45, 17.0], [73.75, 15.86], [73.95, 15.49], [74.25, 14.81], [74.85, 13.34], [74.95, 12.87], [75.45, 11.87],
  [75.85, 11.25], [76.35, 9.93], [76.45, 9.5], [76.7, 8.88], [77.0, 8.55], [77.25, 8.62], [77.064, 10.17], [76.736, 11.401],
  [75.7, 12.2], [75.27, 13.13], [74.0, 15.96], [73.7, 17.3],
];
const ARID: [number, number][] = [
  [73.0, 29.0], [72.0, 28.2], [70.6, 27.6], [70.0, 26.8], [70.5, 25.6], [71.3, 24.9], [72.4, 25.3], [73.3, 26.0],
  [74.0, 27.0], [74.6, 28.2], [74.0, 28.9],
];

/** The idea slide: India's main soil regions, one per point, drawn as schematic areas (red soil as two places). */
const soilMap: Figure = indiaFigure(
  "A schematic map of India's main soils: alluvial soil across the Northern Plains, the Brahmaputra valley included; black soil on the Deccan lava plateau and in Saurashtra; red soil marked on the Karnataka plateau near Bengaluru and the Chota Nagpur plateau near Ranchi; laterite in a strip along the Western Ghats and the coast from Ratnagiri to Kerala; arid soil in western Rajasthan",
  [
    zone(ALLUVIAL, "good", 1),
    zone(ASSAM, "good", 1),
    note(80.5, 25.9, "alluvial", "n", 1, "good"),
    zone(DECCAN, "accent", 2),
    zone(SAURASHTRA, "accent", 2),
    note(76.6, 20.0, "black", "n", 2),
    place(77.59, 12.97, "red", "e", 3, "bad"),
    place(85.31, 23.34, "red", "s", 3, "bad"),
    zone(LATERITE, "bad", 4),
    place(76.95, 8.75, "laterite", "sw", 4, "bad"),
    zone(ARID, "muted", 5),
    note(72.1, 25.9, "arid", "n", 5, "muted"),
  ],
);

/**
 * NCERT Class 10 ch. 1: a cross-section of the Ganga plain. The river runs in a valley cut into the older alluvium
 * (bhangar, with kankar nodules) and filled with new alluvium (khadar) up to the floodplain; floods reach the khadar.
 */
const alluviumSection: Figure = {
  alt: "A cross-section of the Ganga plain: a river in its channel, the khadar floodplain of new alluvium on either side of it below the flood level, and the higher terraces of bhangar, older alluvium with kankar nodules, beyond",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    { kind: "area", points: [[0, 0.4], [10, 0.4], [10, 3], [8.1, 3], [7.8, 1], [2.2, 1], [1.9, 3], [0, 3]], tone: "muted", step: 4 },
    tag([0.95, 3], "bhangar", "n", 4, "muted"),
    tag([9.05, 3], "bhangar", "n", 4, "muted"),
    { kind: "point", at: [0.5, 2.3], tone: "muted", step: 4 },
    { kind: "point", at: [1.3, 1.1], tone: "muted", step: 4 },
    { kind: "point", at: [8.6, 2.2], tone: "muted", step: 4 },
    { kind: "point", at: [9, 1], label: "kankar", labelAt: "n", tone: "muted", step: 4 },
    { kind: "area", points: [[2.2, 1], [7.8, 1], [7.95, 2], [5.73, 2], [5.55, 1.45], [4.45, 1.45], [4.27, 2], [2.05, 2]], tone: "good", step: 5 },
    tag([3.15, 1.4], "khadar", undefined, 5, "good"),
    tag([6.85, 1.4], "khadar", undefined, 5, "good"),
    { kind: "segment", from: [1.98, 2.6], to: [8.02, 2.6], dashed: true, tone: "accent", step: 5 },
    tag([5, 2.6], "flood level", "n", 5),
    { kind: "area", points: [[4.31, 1.88], [4.45, 1.45], [5.55, 1.45], [5.69, 1.88]], tone: "accent", step: 1 },
    tag([5, 1.88], "river", "n", 1),
  ],
};

/** NCERT Class 11 ch. 6: black soil's clay swells and turns sticky when wet, and shrinks into wide cracks when dry. */
const crackFigure: Figure = {
  alt: "Two blocks of black clay soil: the left one under rain, labelled as holding water and swelling, sticky; the right one in the dry season, split by deep cracks and labelled as shrinking and cracking",
  axes: "none",
  view: { x: [0, 10], y: [-0.4, 4.4] },
  elements: [
    { kind: "box", at: [2.6, 1.8], w: 4, h: 1.6, tone: "muted" },
    { kind: "box", at: [7.4, 1.8], w: 4, h: 1.6, tone: "muted" },
    { kind: "vector", from: [1.6, 3.9], to: [1.6, 2.8], tone: "accent", step: 3 },
    { kind: "vector", from: [2.6, 3.9], to: [2.6, 2.8], tone: "accent", step: 3 },
    { kind: "vector", from: [3.6, 3.9], to: [3.6, 2.8], tone: "accent", step: 3 },
    tag([2.6, 3.9], "rain", "n", 3),
    tag([2.6, 0.9], "wet: holds water", "s", 3),
    tag([2.6, 0.35], "swells, sticky", "s", 4),
    { kind: "segment", from: [6.2, 2.6], to: [6.45, 1.3], tone: "bad", step: 4 },
    { kind: "segment", from: [6.7, 2.6], to: [6.45, 1.3], tone: "bad", step: 4 },
    { kind: "segment", from: [8.1, 2.6], to: [8.35, 1.15], tone: "bad", step: 4 },
    { kind: "segment", from: [8.6, 2.6], to: [8.35, 1.15], tone: "bad", step: 4 },
    tag([7.4, 3.0], "dry season", "n", 4, "bad"),
    tag([7.4, 0.9], "dry: shrinks, cracks", "s", 4, "bad"),
  ],
};

/** NCERT Class 11 ch. 6: heavy rain leaches lime and silica out of laterite; iron and aluminium oxides stay. */
const leachFigure: Figure = {
  alt: "A column of laterite soil over its parent rock: heavy rain falls on it, an arrow shows lime and silica washed down through it, and a red top layer of iron oxides stays behind",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.2] },
  elements: [
    { kind: "box", at: [3, 2.3], w: 3.6, h: 3, tone: "muted" },
    { kind: "box", at: [3, 0.5], w: 3.6, h: 0.6, label: "rock", tone: "muted" },
    { kind: "vector", from: [2, 4.9], to: [2, 4.0], tone: "accent", step: 1 },
    { kind: "vector", from: [3, 4.9], to: [3, 4.0], tone: "accent", step: 1 },
    { kind: "vector", from: [4, 4.9], to: [4, 4.0], tone: "accent", step: 1 },
    tag([5.3, 4.45], "heavy rain, heat", "e", 1),
    { kind: "vector", from: [3, 2.9], to: [3, 1.1], tone: "accent", step: 2 },
    tag([5.3, 2.2], "lime, silica", "e", 2),
    tag([5.3, 1.65], "washed down", "e", 2),
    { kind: "box", at: [3, 3.4], w: 3.6, h: 0.8, label: "iron oxides", tone: "bad", step: 3 },
    tag([5.3, 3.4], "stay: red", "e", 3, "bad"),
  ],
};

/** NCERT Class 11 ch. 6: arid soil with kankar below; saline soil where water drawn up through it evaporates. */
const saltFigure: Figure = {
  alt: "Two soil columns. Left, arid soil: water soaking down stops at a kankar layer near the bottom. Right, saline soil: water rises from the wet subsoil, evaporates at the top and leaves a layer of salt",
  axes: "none",
  view: { x: [0, 10], y: [-0.3, 5.2] },
  elements: [
    { kind: "box", at: [2.5, 2.2], w: 3, h: 3.4, tone: "muted", step: 1 },
    tag([2.5, 0.5], "arid soil", "s", 1, "muted"),
    { kind: "box", at: [2.5, 1.0], w: 3, h: 0.8, label: "kankar", tone: "bad", step: 3 },
    { kind: "vector", from: [2.5, 4.6], to: [2.5, 1.5], tone: "accent", step: 3 },
    tag([2.5, 4.6], "water", "n", 3),
    { kind: "box", at: [7.5, 2.2], w: 3, h: 3.4, tone: "muted", step: 4 },
    tag([7.5, 0.5], "saline soil", "s", 4, "muted"),
    { kind: "box", at: [7.5, 0.9], w: 3, h: 0.8, label: "wet subsoil", tone: "accent", step: 5 },
    { kind: "vector", from: [7.5, 1.4], to: [7.5, 3.25], tone: "accent", step: 5 },
    { kind: "box", at: [7.5, 3.65], w: 3, h: 0.5, label: "salt", tone: "bad", step: 5 },
    { kind: "vector", from: [6.8, 4.0], to: [6.8, 4.7], tone: "muted", step: 5 },
    { kind: "vector", from: [8.2, 4.0], to: [8.2, 4.7], tone: "muted", step: 5 },
    tag([7.5, 4.6], "evaporates", "n", 5, "muted"),
  ],
};

/** The worked example: three farms and the soils under them. */
const farmsMap: Figure = indiaFigure(
  "A map of India with the Ganga, marking three farms: near Patna on the Ganga, near Akola in Maharashtra, and near Mangaluru on the west coast",
  [
    ...river("Ganga", 1),
    place(85.14, 25.61, "Patna", "n", 1, "good"),
    place(77.0, 20.71, "Akola", "e", 2),
    place(74.86, 12.87, "Mangaluru", "e", 3, "bad"),
  ],
);

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`In the dry months, fields on the plateau of Maharashtra open into wide, deep cracks. Farmers say this soil "ploughs itself". Which soil is it, and why does it crack?`,
    reveal: t`It is black soil, or regur, formed from the Deccan basalt. Its fine clay swells when wet and shrinks when it dries, opening wide cracks that let air into the soil: a kind of self-ploughing.`,
  },
  explanation: {
    intuition: [
      t`**Alluvial** soil, laid down by rivers, covers the Northern Plains.`,
      t`**Black** soil covers the Deccan lava plateau and Saurashtra; it holds water and suits cotton.`,
      t`**Red** soil forms on the old crystalline rocks of the south and east, where rainfall is low.`,
      t`**Laterite** forms where heat and heavy rain wash a soil out, as on the Western Ghats and in Kerala.`,
      t`**Arid** soil, sandy and often salty, covers the dry west of Rajasthan.`,
      t`A soil's rock and climate decide its colour, what it holds and what it lacks.`,
    ],
    formal: [
      {
        title: "Eight groups of soil",
        points: [
          t`Weathering breaks rock down; climate, plants and time turn the broken rock into soil.`,
          t`A soil takes its character mainly from its **parent rock**, the rock it forms from, and from the climate.`,
          t`The Indian Council of Agricultural Research (**ICAR**) groups India's soils by origin, colour, make-up and location.`,
          t`Its eight groups are alluvial, black, red and yellow, laterite, arid, saline, peaty and forest soils.`,
          t`A **residual** soil forms in place from the rock beneath it; a **transported** soil is carried and laid down elsewhere.`,
          t`Alluvial soil is transported by rivers; black, red and laterite soils are mostly residual.`,
        ],
      },
      {
        title: "Alluvial soils",
        points: [
          t`**Alluvial** soil is silt, sand and clay laid down by rivers; it is a transported soil.`,
          t`It covers the Northern Plains and the river valleys, and the deltas of the east coast.`,
          t`It ranges from sandy loam to clay, and from light grey to ash grey in colour.`,
          t`**Bhangar** is older alluvium on higher ground, away from the floodplains, with more **kankar** (lumps of lime) than the newer khadar.`,
          t`**Khadar** is new alluvium on the floodplains, renewed by floods; it is finer and more fertile.`,
          t`Fertile and easy to work, alluvium is farmed intensively for rice, wheat, sugarcane and pulses.`,
        ],
        figure: alluviumSection,
      },
      {
        title: "Black soil (regur)",
        points: [
          t`**Black soil**, or **regur**, covers most of the Deccan lava plateau: Maharashtra, Malwa in Madhya Pradesh, and Saurashtra.`,
          t`It formed in place from the weathered basalt of the **Deccan Traps**, old lava flows of the north-western Deccan.`,
          t`Its fine clay holds moisture for a long time, so rain-fed crops last into the dry season.`,
          t`Wet, the clay swells and turns sticky; dry, it shrinks into wide cracks that let air in: **self-ploughing**.`,
          t`It is rich in lime, iron, magnesia and alumina, but poor in phosphorus, nitrogen and organic matter.`,
          t`It is called **black cotton soil** because cotton grows so well in it.`,
        ],
        figure: crackFigure,
      },
      {
        title: "Red and yellow soils",
        points: [
          t`**Red soil** develops on old crystalline **igneous** rocks (cooled from molten rock) and **metamorphic** rocks (changed by heat and pressure).`,
          t`It forms where rainfall is low, in the eastern and southern Deccan: much of Karnataka and Tamil Nadu, for example.`,
          t`Red and yellow soils also cover parts of Odisha, Chhattisgarh and the Chota Nagpur plateau, and the foot of the Western Ghats.`,
          t`Iron spread through the crystalline rock makes it red; where that iron is hydrated (combined with water), it looks yellow.`,
          t`Fine-grained red soils are usually fertile; coarse-grained ones on dry uplands are poor.`,
          t`They are generally poor in nitrogen, phosphorus and humus; millets such as ragi grow well in them.`,
        ],
      },
      {
        title: "Laterite soils",
        points: [
          t`**Laterite**, from the Latin *later* (brick), forms where both temperature and rainfall are high.`,
          t`Heavy rain **leaches** it: water soaking down washes its lime and silica out.`,
          t`Oxides of iron and aluminium stay behind; the iron oxide makes laterite red.`,
          t`Bacteria thriving in the heat destroy most of its humus: it is usually poor in organic matter, nitrogen, phosphate and calcium.`,
          t`It is found mainly on the plateau's higher parts and in hills: the Western Ghats, Kerala, Karnataka and the hills of Odisha and Assam.`,
          t`With manure it grows tree crops such as cashew; it is also cut into bricks to build houses.`,
        ],
        figure: leachFigure,
      },
      {
        title: "Arid and saline soils",
        points: [
          t`**Arid** soils, typical of western Rajasthan, are sandy, often saline, and red to brown in colour.`,
          t`In the dry heat water evaporates fast, so they lack moisture and humus.`,
          t`Calcium increases with depth, so a layer of **kankar** forms below and restricts water soaking further down.`,
          t`**Saline** soils, called **usar**, hold so much sodium, potassium and magnesium that little will grow in them.`,
          t`Too much irrigation in a dry climate draws water up through the soil; it evaporates and leaves its salt on top.`,
          t`They occur in western Gujarat, the eastern deltas and the Sundarbans; farmers in Punjab and Haryana add gypsum to treat them.`,
        ],
        figure: saltFigure,
      },
      {
        title: "Peaty and forest soils",
        points: [
          t`**Peaty** soils form where heavy rain and high humidity grow thick vegetation, and dead plant matter piles up.`,
          t`So they are rich in humus and organic matter, and heavy and black in colour.`,
          t`They occur in north Bihar, southern Uttarakhand and on the coasts of West Bengal, Odisha and Tamil Nadu.`,
          t`**Forest** soils form in forested hills and mountains with enough rain.`,
          t`They are loamy and silty on valley sides, and coarse-grained on the upper slopes.`,
          t`In the snowy Himalaya they are acidic, with little humus; in the lower valleys they are fertile.`,
        ],
      },
    ],
    worked: {
      prompt: t`Three farms: one on the Ganga floodplain near Patna, one on the lava plateau near Akola in Vidarbha, and one on the hot, very rainy uplands near Mangaluru. Name the soil of each, and one thing it is known for.`,
      steps: [
        t`Near Patna, the Ganga lays down silt in its floods: the soil is alluvial, the fertile new alluvium called khadar.`,
        t`Near Akola, the basalt of the Deccan Traps has weathered in place: the soil is black soil (regur), which holds moisture and suits cotton.`,
        t`Near Mangaluru, heat and heavy rain leach the soil, leaving iron oxides: the soil is laterite, red and poor in nitrogen.`,
        t`So rivers make alluvium, basalt makes black soil, and heat with heavy rain makes laterite.`,
      ],
      answer: t`Patna: alluvial soil (khadar), renewed by floods. Akola: black soil (regur), which holds moisture for cotton. Mangaluru: laterite, leached, red with iron oxide and poor in nitrogen.`,
      figure: farmsMap,
    },
    figure: soilMap,
    visualSpec: t`A map of India on which the student taps a region to light up its soil, then picks a parent rock and a rainfall on two sliders and watches the matching soil (alluvial, black, red, laterite or arid) build up in a soil column.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Swaps the parent rocks of black and red soils: thinks black soil formed from the old crystalline rocks (granite, gneiss) and red soil from the Deccan basalt lava.",
      remediation: "Black soil (regur) formed from the basalt of the Deccan Traps. Red soil formed from old crystalline igneous and metamorphic rocks in the drier east and south of the Deccan.",
      fallback: { kind: "ext", topic: "igneous and metamorphic rocks, basalt and granite (Rocks, Minerals and Geological Time)" },
    },
    {
      id: "C07-M2",
      mistake: "Thinks black soil is light and sandy and drains fast, so it cannot hold water.",
      remediation: "Black soil is a fine clay. It holds moisture for a long time, swelling when wet and cracking when dry, which is why rain-fed cotton does well in it.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M3",
      mistake: "Thinks leaching leaves laterite rich in humus, nitrogen, lime or phosphate.",
      remediation: "Heavy rain leaches laterite, and bacteria in the heat destroy most of its humus, so it is usually poor in organic matter, nitrogen, phosphate and calcium. It needs manure to be farmed.",
      fallback: { kind: "ext", topic: "leaching and chemical weathering (Weathering and Mass Movements)" },
    },
    {
      id: "C07-M4",
      mistake: "Reverses leaching: thinks heavy rain washes the iron and aluminium out of laterite and leaves the lime and silica behind.",
      remediation: "Rain washes lime and silica down and out of laterite. The oxides of iron and aluminium stay, and the iron oxide colours it red.",
      fallback: { kind: "ext", topic: "leaching and chemical weathering (Weathering and Mass Movements)" },
    },
    {
      id: "C07-M5",
      mistake: "Thinks black soil's dark colour comes from humus, so it is rich in organic matter, nitrogen and phosphorus.",
      remediation: "Black soil is dark, but it is poor in organic matter, nitrogen and phosphorus. It is rich in lime, iron, magnesia and alumina.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Confuses transported and residual soils: thinks black or red soil was laid down by rivers, or that alluvium formed in place from the rock beneath it.",
      remediation: "Alluvium is transported: rivers carry it and lay it down. Black, red and laterite soils are mostly residual: they formed in place from the rock below.",
      fallback: { kind: "ext", topic: "how soils form (Soils)" },
    },
    {
      id: "C07-M7",
      mistake: "Swaps khadar and bhangar: thinks khadar is the older alluvium on raised ground and bhangar the new floodplain silt.",
      remediation: "Khadar is new alluvium on the floodplains, renewed by floods. Bhangar is older alluvium on higher ground, away from the floods, with more kankar.",
      fallback: { kind: "ext", topic: "the Northern Plains: bhabar, terai, bhangar and khadar (Plains, Plateaus, Desert and Coasts)" },
    },
    {
      id: "C07-M8",
      mistake: "Confuses leaching with salt build-up: thinks heavy rain leaves salts at the surface, as evaporation does in a dry climate.",
      remediation: "Heavy rain washes minerals down and out of a soil: that is leaching. Salts build up at the surface where water rises and evaporates, in a dry climate.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Overlooks rainfall as a soil-former: puts laterite in dry lands, or red soil under the heaviest rain.",
      remediation: "Laterite forms where heat and heavy rain leach the soil, on wet uplands such as the Western Ghats. Red soil forms where rainfall is low, and arid soil in the dry west.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Mixes up the plains and the plateau: puts black soil on the Ganga plain, or alluvium (khadar and bhangar) across the Deccan lava plateau.",
      remediation: "Rivers laid alluvium, khadar and bhangar, over the Northern Plains. Black soil formed on the basalt of the Deccan lava plateau.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2024 Sep 6fb646da" },
      stem: t`Which one of the following statements about black soil (regur) is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "black" } },
      options: [
        { key: "A", text: t`It is light and sandy, so rain drains through it quickly.`, correct: false, misconceptionId: "C07-M2", value: "regur_sandy" },
        { key: "B", text: t`Its dark colour comes from humus, which supplies plenty of nitrogen.`, correct: false, misconceptionId: "C07-M5", value: "regur_humus" },
        { key: "C", text: t`It is rich in lime and iron but poor in phosphorus.`, correct: true, value: "lime_iron_poor_p" },
        { key: "D", text: t`It formed from the old granites and gneisses of the south.`, correct: false, misconceptionId: "C07-M1", value: "regur_granite" },
      ],
      solution: {
        steps: [
          t`Black soil formed from the basalt of the Deccan Traps, not from granite or gneiss.`,
          t`It is a fine clay that holds moisture well, not a light, sandy soil.`,
          t`It is rich in lime, iron, magnesia and alumina, but poor in phosphorus, nitrogen and organic matter, dark as it is.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2024 Sep 840f174f" },
      stem: t`Where temperatures are high, heavy rain leaches a laterite soil. What does the leaching leave behind in it?`,
      verify: { kind: "value", inputs: {}, params: { q: "laterite" } },
      options: [
        { key: "A", text: t`Oxides of iron and aluminium`, correct: true, value: "iron_aluminium_oxides" },
        { key: "B", text: t`Lime and silica`, correct: false, misconceptionId: "C07-M4", value: "lime_silica" },
        { key: "C", text: t`Humus and nitrogen`, correct: false, misconceptionId: "C07-M3", value: "humus_nitrogen" },
        { key: "D", text: t`Salts drawn up to the surface`, correct: false, misconceptionId: "C07-M8", value: "surface_salts" },
      ],
      solution: {
        steps: [
          t`Leaching is rain soaking down through a soil and washing minerals out of it: in laterite, the lime and silica go.`,
          t`Oxides of iron and aluminium stay behind; the iron oxide makes laterite red.`,
          t`Bacteria in the heat destroy most of its humus, so it is poor in nitrogen; salts build up at the surface where water rises and evaporates, as in dry climates.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 799c70e9" },
      stem: t`Which one of the following statements about red and yellow soils is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "red" } },
      options: [
        { key: "A", text: t`They formed from the basalt lava of the north-western Deccan.`, correct: false, misconceptionId: "C07-M1", value: "red_basalt" },
        { key: "B", text: t`They form under the heaviest rainfall, which leaches them.`, correct: false, misconceptionId: "C07-M9", value: "red_heavy_rain" },
        { key: "C", text: t`Rivers laid them down in the deltas of the east coast.`, correct: false, misconceptionId: "C07-M6", value: "red_river_laid" },
        { key: "D", text: t`Iron gives them their red colour; hydrated, they look yellow.`, correct: true, value: "iron_diffused" },
      ],
      solution: {
        steps: [
          t`Red soil formed in place on old crystalline igneous and metamorphic rocks, in areas of low rainfall.`,
          t`Iron spread through those rocks makes it red; where the iron is hydrated, the soil looks yellow.`,
          t`The basalt of the Deccan Traps gave black soil; the deltas hold alluvium, and the heaviest rain gives laterite.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice c6b9cdee" },
      stem: t`Which one of the following statements about India's alluvial soils is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "alluvial" } },
      options: [
        { key: "A", text: t`Khadar and bhangar both formed in place from the rock below.`, correct: false, misconceptionId: "C07-M6", value: "alluvium_in_place" },
        { key: "B", text: t`Bhangar has more kankar nodules than khadar.`, correct: true, value: "bhangar_kankar" },
        { key: "C", text: t`Khadar is older alluvium, on terraces above the floods.`, correct: false, misconceptionId: "C07-M7", value: "khadar_old" },
        { key: "D", text: t`Khadar and bhangar cover most of the Deccan lava plateau.`, correct: false, misconceptionId: "C07-M10", value: "alluvium_deccan" },
      ],
      solution: {
        steps: [
          t`Alluvium is transported: rivers carry silt and lay it down over the Northern Plains, the valleys and the deltas.`,
          t`Bhangar is the older alluvium on higher ground, with more kankar nodules; khadar is the new alluvium of the floodplains, renewed by floods.`,
          t`The Deccan lava plateau is covered by black soil, formed in place from its basalt.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice d3936cb8" },
      stem: t`Which one of the following statements about where India's soils are found is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "regions" } },
      options: [
        { key: "A", text: t`Laterite is typical of the dry plains of Punjab and Haryana.`, correct: false, misconceptionId: "C07-M9", value: "laterite_punjab" },
        { key: "B", text: t`Arid soil is typical of western Rajasthan.`, correct: true, value: "arid_rajasthan" },
        { key: "C", text: t`Black soil is typical of the Ganga plain.`, correct: false, misconceptionId: "C07-M10", value: "black_ganga_plain" },
        { key: "D", text: t`Red soil is typical of the Deccan lava plateau.`, correct: false, misconceptionId: "C07-M1", value: "red_lava_plateau" },
      ],
      solution: {
        steps: [
          t`Arid soil, sandy and often saline, is typical of the dry west of Rajasthan.`,
          t`Laterite needs heat and heavy rain, so it lies on wet uplands such as the Western Ghats, not on dry plains.`,
          t`The Ganga plain is alluvial; the Deccan lava plateau has black soil, and red soil lies on the crystalline rocks of the south and east.`,
        ],
      },
    },
    {
      id: "C07-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2023 Sep 7f9f8529" },
      stem: t`Black soil is also called black cotton soil. Why does cotton grown on rain alone do well in it?`,
      verify: { kind: "value", inputs: {}, params: { q: "cotton" } },
      options: [
        { key: "A", text: t`Floods renew it with fresh silt every year.`, correct: false, misconceptionId: "C07-M6", value: "floods_renew" },
        { key: "B", text: t`Its light, sandy texture lets cotton roots spread easily.`, correct: false, misconceptionId: "C07-M2", value: "sandy_roots" },
        { key: "C", text: t`Its humus feeds the crop plenty of nitrogen.`, correct: false, misconceptionId: "C07-M5", value: "humus_feeds" },
        { key: "D", text: t`Its clay holds moisture long into the dry season.`, correct: true, value: "holds_moisture" },
      ],
      solution: {
        steps: [
          t`Black soil is a fine clay that holds moisture for a long time, so rain-fed crops such as cotton last into the dry season.`,
          t`It is not sandy, and it is poor in humus and nitrogen.`,
          t`It formed in place from the Deccan basalt; floods renew khadar, not black soil.`,
        ],
      },
    },
  ],
};
