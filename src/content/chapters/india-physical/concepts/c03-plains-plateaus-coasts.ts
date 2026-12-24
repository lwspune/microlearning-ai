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
const range = (pts: [number, number][], step?: number, tone: Tone = "bad"): FigureElement => ({
  kind: "curve",
  points: pts.map(([lon, lat]) => geo(lon, lat)),
  tone,
  ...(step && { step }),
});

// Coordinates (decimal degrees, looked up). Ranges are drawn through real hills and peaks on their crest:
// Western Ghats: near the Tapi 73.85E 21.0N, Kalsubai 73.711E 19.601N, Mahabaleshwar 73.656E 17.924N, Amboli 74.0E 15.96N,
// Kudremukh 75.27E 13.13N, Doda Betta 76.736E 11.401N, Anai Mudi 77.064E 10.17N, Agasthyamalai 77.25E 8.62N.
// Eastern Ghats (broken): Mahendragiri 84.368E 18.974N, Deomali 82.98E 18.67N, Papikonda 81.55E 17.45N; Nallamala hills
// 79.05E 16.45N to 78.75E 15.3N; Velikonda 79.35E 14.9N to 79.45E 14.2N; Javadi hills 78.83E 12.58N, Shevaroy 78.21E 11.78N,
// Biligirirangan 77.15E 11.95N. Aravalli: Palanpur 72.43E 24.17N, Mount Abu 72.71E 24.59N, Kumbhalgarh 73.58E 25.15N,
// Ajmer 74.64E 26.45N, Alwar 76.6E 27.55N, Delhi ridge 77.15E 28.6N; Guru Shikhar 72.78E 24.65N.
// Towns: Aligarh 78.08E 27.88N, Patna 85.14E 25.61N, Guwahati 91.75E 26.14N, Kalabagh 71.55E 32.96N, Shillong 91.89E 25.58N,
// Jabalpur 79.95E 23.18N, Ujjain 75.78E 23.18N, Pachmarhi 78.43E 22.47N, Jhansi 78.57E 25.45N, Rewa 81.3E 24.53N,
// Ranchi 85.31E 23.34N, Kota 75.83E 25.18N, Jaisalmer 70.91E 26.91N, Delhi 77.21E 28.61N, Mumbai 72.877E 19.076N,
// Ratnagiri 73.3E 16.99N, Panaji 73.83E 15.49N, Udupi 74.75E 13.34N, Kozhikode 75.78E 11.25N, Alappuzha 76.34E 9.5N,
// Visakhapatnam 83.22E 17.69N, Puducherry 79.83E 11.93N, Chilika 85.32E 19.72N, Pulicat 80.18E 13.55N, Cuttack 85.88E 20.46N,
// Rajahmundry 81.78E 17.0N, Vijayawada 80.65E 16.51N, Tiruchirappalli 78.69E 10.8N, Nashik 73.79E 20.0N.
const WESTERN_GHATS: [number, number][] = [
  [73.85, 21.0], [73.711, 19.601], [73.656, 17.924], [74.0, 15.96], [75.27, 13.13], [76.736, 11.401], [77.064, 10.17], [77.25, 8.62],
];
const EASTERN_GHATS: [number, number][][] = [
  [[84.368, 18.974], [82.98, 18.67], [81.55, 17.45]],
  [[79.05, 16.45], [78.75, 15.3]],
  [[79.35, 14.9], [79.45, 14.2]],
  [[78.83, 12.58], [78.21, 11.78], [77.15, 11.95], [76.736, 11.401]],
];
const ARAVALLI: [number, number][] = [[72.43, 24.17], [72.71, 24.59], [73.58, 25.15], [74.64, 26.45], [76.6, 27.55], [77.15, 28.6]];

/** A river's stretch inside a box of longitudes and latitudes, redrawn in another tone: the Brahmaputra in Assam. */
const stretch = (name: Parameters<typeof river>[0], lon: [number, number], lat: [number, number], step: number, tone: Tone): FigureElement[] =>
  river(name, step).flatMap((el) => {
    if (el.kind !== "curve") return [];
    const [x0, x1] = [geo(lon[0], 0)[0], geo(lon[1], 0)[0]];
    const points = el.points.filter(([x, y]) => x >= x0 && x <= x1 && y >= lat[0] && y <= lat[1]);
    return points.length > 1 ? [{ ...el, points, tone }] : [];
  });

/** The idea slide: India's physical divisions south of the Himalayas, one per point; long names on two lines. */
const divisionsMap: Figure = indiaFigure(
  "A map of India: the Northern Plains across the north, the Peninsular Plateau to the south of them, edged by the Western Ghats along the west coast and the broken Eastern Ghats along the east, the narrow western and wider eastern coastal plains, and the Thar Desert west of the Aravalli hills",
  [
    note(80.0, 27.3, "Northern", "n", 1),
    note(80.0, 26.1, "Plains", "n", 1),
    note(77.8, 19.6, "Peninsular", "n", 2),
    note(77.8, 18.4, "Plateau", "n", 2),
    range(WESTERN_GHATS, 3, "good"),
    ...EASTERN_GHATS.map((seg) => range(seg, 3)),
    note(73.1, 17.6, "coastal", "w", 4, "muted"),
    note(73.1, 16.4, "plain", "w", 4, "muted"),
    note(80.5, 15.6, "coastal", "e", 4, "muted"),
    note(80.4, 14.4, "plain", "e", 4, "muted"),
    range(ARAVALLI, 5, "muted"),
    note(72.71, 24.59, "Aravalli", "se", 5, "muted"),
    note(72.3, 27.2, "Thar", "n", 5),
    note(72.3, 26.0, "Desert", "n", 5),
  ],
);

/** NCERT Class 9 ch. 2: the three river systems that built the Northern Plains, and the plain's parts. */
const plainsMap: Figure = indiaFigure(
  "A map of northern India: the Indus, the Ganga and the Brahmaputra; the Punjab plain in the west, the Ganga plain across the north, and the Brahmaputra plain along the river in Assam, highlighted",
  [
    ...river("Indus", 1),
    ...river("Ganga", 1),
    ...river("Brahmaputra", 1),
    note(71.55, 32.96, "Indus", "e", 1, "muted"),
    note(83.0, 25.32, "Ganga", "s", 1, "muted"),
    note(89.0, 29.6, "Brahmaputra", "n", 1, "muted"),
    note(75.0, 30.55, "Punjab", "n", 4),
    note(75.0, 29.5, "plain", "n", 4),
    note(82.9, 26.5, "Ganga", "n", 5),
    note(82.9, 25.5, "plain", "n", 5),
    ...stretch("Brahmaputra", [89.9, 95.9], [25.8, 28.0], 6, "good"),
  ],
  { lon: [70.5, 96], lat: [23.5, 33.5] },
);

/**
 * NCERT Class 9 ch. 2: the belts of the Northern Plains from the Shiwaliks (top, north) south, drawn as a plan: a river
 * comes out of the hills, sinks into the bhabar (dashed), comes up in the terai, and flows on through the plain with
 * khadar along it and bhangar on either side.
 */
const BAND_X = 4.7;
const BAND_W = 9.0;
const RIVER_X = 7.6;
const beltLabel = (y: number, label: string, step?: number, tone: Tone = "accent"): FigureElement => ({
  kind: "label", at: [0.5, y], label, labelAt: "e", tone, ...(step && { step }),
});
const beltsFigure: Figure = {
  alt: "A plan of the Northern Plains with north at the top: the Shiwalik hills; the bhabar, a pebbly belt where a river coming out of the hills sinks out of sight; the terai, a wet, swampy belt where it comes up again; then the plain, where khadar lines the river and bhangar lies on either side",
  axes: "none",
  view: { x: [0, 10.1], y: [0.2, 7.3] },
  elements: [
    { kind: "vector", from: [9.75, 0.9], to: [9.75, 2.3], tone: "muted" },
    { kind: "label", at: [9.75, 2.3] as Pt, label: "N", labelAt: "n", tone: "muted" },
    { kind: "box", at: [BAND_X, 6.6], w: BAND_W, h: 0.9, tone: "muted" },
    beltLabel(6.6, "Shiwaliks", undefined, "muted"),
    { kind: "segment", from: [RIVER_X, 7.05], to: [RIVER_X, 6.15], tone: "accent" },
    { kind: "box", at: [BAND_X, 5.6], w: BAND_W, h: 0.9, tone: "bad", step: 1 },
    beltLabel(5.6, "bhabar: pebbles", 1, "bad"),
    { kind: "segment", from: [RIVER_X, 6.15], to: [RIVER_X, 5.15], dashed: true, tone: "accent", step: 2 },
    { kind: "box", at: [BAND_X, 4.6], w: BAND_W, h: 0.9, tone: "good", step: 3 },
    beltLabel(4.6, "terai: swampy", 3, "good"),
    { kind: "segment", from: [RIVER_X, 5.15], to: [RIVER_X, 4.15], tone: "accent", step: 3 },
    { kind: "box", at: [3.525, 2.65], w: 6.65, h: 2.7, step: 4 },
    { kind: "box", at: [8.775, 2.65], w: 0.85, h: 2.7, step: 4 },
    beltLabel(3.3, "bhangar: older", 4),
    beltLabel(2.65, "alluvium, kankar", 4),
    { kind: "box", at: [RIVER_X, 2.65], w: 1.5, h: 2.7, tone: "good", step: 5 },
    { kind: "label", at: [RIVER_X, 1.05], label: "khadar", labelAt: "s", tone: "good", step: 5 },
    { kind: "segment", from: [RIVER_X, 4.15], to: [RIVER_X, 1.3], tone: "accent", step: 3 },
  ],
};

/** NCERT Class 9 ch. 2: the Narmada splits the plateau into the Central Highlands and the Deccan; the Meghalaya plateau lies apart. */
const plateauMap: Figure = indiaFigure(
  "A map of India: the Narmada flowing west across the middle, the Central Highlands north of it, the Deccan Plateau south of it, and the Meghalaya plateau far to the north-east",
  [
    ...river("Narmada", 4),
    note(79.0, 24.0, "Central", "n", 4),
    note(79.0, 22.9, "Highlands", "n", 4),
    note(77.5, 17.4, "Deccan", "n", 4),
    note(77.5, 16.2, "Plateau", "n", 4),
    place(91.89, 25.58, "Meghalaya", "s", 5),
    note(91.89, 24.0, "plateau", "s", 5),
  ],
);

/** NCERT Class 9 ch. 2: the Central Highlands, their rivers flowing north-east, and their eastward parts. */
const highlandsMap: Figure = indiaFigure(
  "A map of central India: the Narmada with the Vindhya range north of it and the Satpura range south of it; the Malwa plateau in the west, crossed by the Chambal and the Betwa flowing north-east to the Yamuna; Bundelkhand and Baghelkhand to the east, and the Chotanagpur plateau farther east",
  [
    ...river("Narmada", 1),
    note(75.6, 22.08, "Narmada", "s", 1, "muted"),
    note(76.7, 23.68, "Malwa", "n", 1),
    note(79.2, 23.15, "Vindhya", "n", 2, "muted"),
    note(78.4, 22.28, "Satpura", "s", 2, "muted"),
    ...river("Chambal", 3),
    ...river("Betwa", 3),
    ...river("Yamuna", 3),
    note(75.55, 25.0, "Chambal", "w", 3, "muted"),
    note(80.9, 25.6, "Yamuna", "s", 3, "muted"),
    note(78.64, 25.35, "Betwa", "w", 3, "muted"),
    note(80.2, 24.23, "Bundelkhand", "n", 5),
    note(82.2, 23.48, "Baghelkhand", "n", 5),
    note(85.2, 22.93, "Chotanagpur", "n", 6),
  ],
  { lon: [73, 87.5], lat: [21, 27.5] },
);

/** NCERT Class 9 ch. 2: the Deccan slopes east, so its big rivers rise in the west and flow to the Bay of Bengal. */
const deccanMap: Figure = indiaFigure(
  "A map of the Deccan Plateau south of the Narmada: the Satpura range on its northern side, an arrow showing the land sloping down from west to east, the Godavari, Krishna and Kaveri flowing east to the Bay of Bengal, and the Deccan Trap in its north-west",
  [
    ...river("Narmada", 1),
    note(78.4, 22.3, "Satpura", "s", 1, "muted"),
    { kind: "vector", from: geo(75.3, 14.3), to: geo(79.0, 14.3), tone: "bad", step: 2 },
    note(77.1, 14.3, "slopes east", "n", 2, "bad"),
    ...river("Godavari", 3),
    ...river("Krishna", 3),
    ...river("Kaveri", 3),
    note(80.3, 18.9, "Godavari", "n", 3, "muted"),
    note(77.8, 16.3, "Krishna", "n", 3, "muted"),
    note(78.2, 11.0, "Kaveri", "s", 3, "muted"),
    note(75.6, 17.95, "Deccan Trap", "n", 4, "good"),
  ],
  { lon: [72, 86], lat: [8, 23.5] },
);

/** NCERT Class 9 ch. 2: the Western Ghats, unbroken and rising south; the Eastern Ghats, low and broken; where they meet. */
const ghatsMap: Figure = indiaFigure(
  "A map of peninsular India: the Western Ghats as an unbroken line along the west coast, with Kalsubai in the north and Anai Mudi in the south; the Eastern Ghats as broken stretches along the east, with Mahendragiri in Odisha; the two meeting in the Nilgiri hills",
  [
    range(WESTERN_GHATS, 1, "good"),
    note(73.85, 17.0, "Western Ghats", "e", 1, "good"),
    place(73.711, 19.601, "Kalsubai", "e", 2),
    place(77.064, 10.17, "Anai Mudi", "e", 3),
    ...EASTERN_GHATS.map((seg) => range(seg, 4)),
    note(78.45, 15.35, "Eastern", "w", 4, "bad"),
    note(78.45, 14.7, "Ghats", "w", 4, "bad"),
    place(84.368, 18.974, "Mahendragiri", "nw", 5),
    place(76.736, 11.401, "Nilgiris", "sw", 6),
  ],
  { lon: [70.5, 87.5], lat: [8, 22] },
);

/** NCERT Class 9 ch. 2: the Aravalli on the plateau's north-western edge, and the Thar Desert west of them. */
const tharMap: Figure = indiaFigure(
  "A map of north-western India: the Aravalli hills running from Gujarat north-east to near Delhi, Guru Shikhar on Mount Abu at their south-western end, the Thar Desert to their west, and Pakistan beyond the border",
  [
    range(ARAVALLI, 1, "bad"),
    note(74.64, 26.45, "Aravalli", "se", 1, "bad"),
    place(77.21, 28.61, "Delhi", "e", 1, "muted"),
    place(72.78, 24.65, "Guru Shikhar", "se", 2),
    note(71.4, 26.9, "Thar Desert", "n", 3),
    note(70.3, 29.15, "Pakistan", "n", 6, "muted"),
  ],
  { lon: [68, 80], lat: [22, 30.5] },
);

/** NCERT Class 9 ch. 2: the western coastal plain's three parts, north to south, and the kayals of the Malabar coast. */
const westCoastMap: Figure = indiaFigure(
  "A map of India's west coast: the Western Ghats inland; the Konkan coast from Mumbai to Goa, the Kannad plain in Karnataka, and the Malabar coast in Kerala, with the kayals near Alappuzha",
  [
    range(WESTERN_GHATS, 1, "good"),
    note(75.0, 14.5, "Western Ghats", "e", 1, "good"),
    note(69.5, 14.0, "Arabian Sea", "n", 1, "muted"),
    place(72.877, 19.076, "Mumbai", "w", 2, "muted"),
    place(73.3, 16.99, "Konkan", "w", 2),
    place(73.83, 15.49, "Goa", "w", 2, "muted"),
    place(74.75, 13.34, "Kannad", "w", 2),
    place(75.78, 11.25, "Malabar", "w", 2),
    place(76.34, 9.5, "kayals", "w", 6, "good"),
  ],
  { lon: [67, 80], lat: [8, 21] },
);

/** NCERT Class 9 ch. 2: the eastern coastal plain's two parts, its deltas, and the lagoons of Chilika and Pulicat. */
const eastCoastMap: Figure = indiaFigure(
  "A map of India's east coast: the Northern Circars in the north and the Coromandel Coast in the south; the Mahanadi, Godavari, Krishna and Kaveri reaching the Bay of Bengal in deltas; Chilika lake in Odisha and Pulicat lake just north of Chennai",
  [
    note(86.5, 14.5, "Bay of Bengal", "n", 1, "muted"),
    place(83.22, 17.69, "Northern Circars", "e", 2),
    place(79.83, 11.93, "Coromandel Coast", "e", 2),
    ...river("Mahanadi", 4),
    ...river("Godavari", 4),
    ...river("Krishna", 4),
    ...river("Kaveri", 4),
    place(85.32, 19.72, "Chilika", "se", 5, "good"),
    place(80.18, 13.55, "Pulicat", "e", 6, "good"),
    place(80.27, 13.08, "Chennai", "w", 6, "muted"),
  ],
  { lon: [76, 90], lat: [8, 22.5] },
);

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`In much of the Ganga plain, a well can be drilled hundreds of metres down through sand, silt and clay without striking solid rock. Why is there so much loose material?`,
    reveal: t`The plain was built by rivers. Over millions of years, the Indus, the Ganga and the Brahmaputra and their tributaries filled a vast basin at the foot of the Himalayas with alluvium, in places 1,000 to 2,000 m deep.`,
  },
  explanation: {
    intuition: [
      t`South of the Himalayas lie the **Northern Plains**, built of **alluvium**: silt, sand and clay laid down by rivers.`,
      t`South of the plains rises the **Peninsular Plateau**, a block of old, hard rock: the oldest part of India.`,
      t`The **Western Ghats** and the **Eastern Ghats** form the plateau's western and eastern edges.`,
      t`Between the Ghats and the sea lie the **coastal plains**: narrow in the west, wider in the east.`,
      t`West of the Aravalli hills lies the **Thar Desert**, a dry, sandy plain.`,
      t`The plains are young land, still being built by rivers; the plateau's rocks are far older.`,
    ],
    formal: [
      {
        title: "The Northern Plains",
        points: [
          t`The **Northern Plains** were built by three river systems, the Indus, the Ganga and the Brahmaputra, with their tributaries.`,
          t`Over millions of years, the rivers filled a vast basin at the foot of the Himalayas with alluvium, in places 1,000 to 2,000 m deep.`,
          t`A **doab** (do, two; ab, water) is the land between two rivers, such as the Ganga and the Yamuna.`,
          t`The western part, the **Punjab plain**, built by the Indus and its tributaries, is mostly doabs; its larger part lies in Pakistan.`,
          t`The **Ganga plain** stretches between the Ghaggar and the Teesta rivers, across north India to West Bengal.`,
          t`Farther east, in Assam, lies the **Brahmaputra plain**.`,
        ],
        figure: plainsMap,
      },
      {
        title: "Bhabar to khadar",
        points: [
          t`Rivers leaving the Shiwaliks drop pebbles and boulders in the **bhabar**, a belt about 8 to 16 km wide along the foothills.`,
          t`The bhabar is so porous that the streams sink into it and vanish from sight.`,
          t`South of it they come up again in the **terai**, a wet, swampy belt that was once thick forest.`,
          t`Most of the plain is **bhangar**: older alluvium lying above the floodplains like terraces, with lime-rich lumps called **kankar**.`,
          t`Along the rivers lies **khadar**: new alluvium of the floodplains, renewed by floods almost every year, and very fertile.`,
          t`So, going south from the Shiwaliks: the bhabar, then the terai, then the bhangar plain with khadar along its rivers.`,
        ],
        figure: beltsFigure,
      },
      {
        title: "The Peninsular Plateau",
        points: [
          t`The **Peninsular Plateau** is a **tableland**, a raised and fairly flat land, of old crystalline, igneous and metamorphic rocks.`,
          t`It formed as the ancient landmass of **Gondwana land** broke up and drifted, so it is part of the oldest landmass.`,
          t`It is rigid and stable; ages of wear have left it broad, shallow valleys and rounded hills.`,
          t`The **Narmada** divides it: the **Central Highlands** lie north of the river, the **Deccan Plateau** south of it.`,
          t`An extension lies in the north-east: the **Meghalaya plateau**, with the Garo, Khasi and Jaintia hills.`,
          t`A **fault**, a break in the rocks, separates the Meghalaya plateau from the main plateau to its west.`,
        ],
        figure: plateauMap,
      },
      {
        title: "Central Highlands",
        points: [
          t`North of the Narmada lie the **Central Highlands**; much of their western part is the **Malwa plateau**.`,
          t`The **Vindhya** range runs north of the Narmada; the **Satpura** range lies south of it.`,
          t`Their rivers, such as the Chambal and the Betwa, flow north-east to the Yamuna, showing that the land slopes that way.`,
          t`The highlands are wider in the west and narrower in the east.`,
          t`Their eastern parts are called **Bundelkhand** and **Baghelkhand**.`,
          t`Farther east lies the **Chotanagpur plateau**, drained by the Damodar river.`,
        ],
        figure: highlandsMap,
      },
      {
        title: "The Deccan Plateau",
        points: [
          t`The **Deccan Plateau** is a triangular land south of the Narmada; the Satpura range edges its broad northern side.`,
          t`It is higher in the west and slopes gently down to the east.`,
          t`So large rivers such as the Godavari, Krishna and Kaveri rise in the Western Ghats and flow east to the Bay of Bengal.`,
          t`In its north-west lies the **Deccan Trap**, built of lava from ancient volcanic eruptions, so its rocks are igneous.`,
          t`Over time these lava rocks have weathered into fertile **black soil**.`,
        ],
        figure: deccanMap,
      },
      {
        title: "Western and Eastern Ghats",
        points: [
          t`The **Western Ghats** form an almost unbroken wall; roads and railways cross them through passes such as the Thal, Bhor and Pal ghats.`,
          t`They rise from north to south: from the Sahyadri of Maharashtra, with Kalsubai, to the Nilgiri, Anaimalai and Cardamom hills.`,
          t`Their average height is about 900 to 1,600 m; **Anai Mudi** (about 2,695 m), in Kerala, is the plateau's highest peak.`,
          t`The **Eastern Ghats**, about 600 m high on average, run from the Mahanadi valley to the Nilgiris, broken by rivers flowing east.`,
          t`NCERT names **Mahendragiri** (about 1,501 m), in Odisha, as the highest peak of the Eastern Ghats.`,
          t`The two Ghats meet in the **Nilgiri hills**, whose highest peak is **Doda Betta** (about 2,637 m).`,
        ],
        figure: ghatsMap,
      },
      {
        title: "Aravalli and the Thar",
        points: [
          t`The **Aravalli** hills edge the plateau's north-west, running south-west to north-east from Gujarat to near Delhi.`,
          t`Among the world's oldest fold mountains, they are worn into broken hills; Guru Shikhar, on Mount Abu, is their highest peak.`,
          t`West of them lies the **Thar Desert**, also called **Marusthali**: an undulating sandy plain covered with dunes.`,
          t`It gets very little rain, under about 150 mm a year, so it is arid, with little vegetation.`,
          t`Streams flow in the rains, then vanish into the sand; NCERT calls the **Luni** the region's only large river.`,
          t`**Barchans**, crescent-shaped dunes, cover large areas; long ridges of dunes are more common near the Pakistan border.`,
        ],
        figure: tharMap,
      },
      {
        title: "Western coastal plain",
        points: [
          t`The western coastal plain lies between the Western Ghats and the Arabian Sea, and it is narrow.`,
          t`South of the Gujarat coast, from north to south: the **Konkan** coast (Mumbai to Goa), the **Kannad** plain and the **Malabar** coast.`,
          t`NCERT calls it a **submerged** coast, partly sunk under the sea; the old city of Dwaraka is believed to lie under water.`,
          t`Being submerged, it offers natural sites for ports and harbours.`,
          t`The rivers that cross it form no deltas.`,
          t`The Malabar coast has **kayals** (backwaters): **lagoons**, shallow coastal waters behind sand bars, used for fishing and boat travel.`,
        ],
        figure: westCoastMap,
      },
      {
        title: "Eastern coastal plain",
        points: [
          t`The eastern coastal plain lies between the Eastern Ghats and the Bay of Bengal; it is wide and level.`,
          t`Its northern part is the **Northern Circars**; its southern part, mostly in Tamil Nadu, is the **Coromandel Coast**.`,
          t`NCERT calls it an **emergent** coast; its shallow sea floor stretches far out, so it has fewer good natural harbours.`,
          t`The Mahanadi, Godavari, Krishna and Kaveri build large **deltas** on it.`,
          t`**Chilika**, in Odisha south of the Mahanadi delta, is India's largest salt-water lake: a lagoon.`,
          t`**Pulicat**, a lagoon on the Andhra Pradesh–Tamil Nadu border, lies just north of Chennai.`,
        ],
        figure: eastCoastMap,
      },
    ],
    worked: {
      prompt: t`A traveller crosses the south of India from Mangaluru, on the west coast, to Chennai, on the east coast. Which landforms does she cross, in order?`,
      steps: [
        t`Mangaluru lies on the Kannad plain, the narrow western coastal plain of Karnataka.`,
        t`Going east, she climbs the steep, almost unbroken Western Ghats through a pass.`,
        t`Then she crosses the Deccan Plateau, which slopes gently down to the east.`,
        t`She passes the low, broken hills of the Eastern Ghats and comes down to the wide Coromandel plain, where Chennai lies.`,
      ],
      answer: t`The Kannad coastal plain, the Western Ghats, the Deccan Plateau, the Eastern Ghats, then the Coromandel Coast.`,
    },
    figure: divisionsMap,
    visualSpec: t`A map of India on which the student taps a region (the Northern Plains, the Central Highlands, the Deccan, a Ghat, the Thar or a coast) to light it up with its rocks and features, and drags a slider south from the Shiwaliks through the bhabar, terai, bhangar and khadar.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Swaps the bhabar and the terai: thinks the terai is the pebbly belt where streams sink, and the bhabar the swampy belt south of it.",
      remediation: "The bhabar, at the foot of the Shiwaliks, is the pebbly belt where streams sink. South of it the terai is wet and swampy: there they come up again.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Swaps the bhangar and the khadar: takes the khadar for the older alluvium with kankar and the bhangar for the new floodplain alluvium.",
      remediation: "Bhangar is the older alluvium, lying above the floodplains, with kankar. Khadar is the new alluvium of the floodplains, renewed by floods almost every year.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Has both pairs of names the wrong way round: swaps the bhabar with the terai and the bhangar with the khadar.",
      remediation: "Tie each name to its land: the bhabar is pebbly, the terai swampy; the bhangar is older alluvium above the floods, the khadar new alluvium in the floodplains.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Takes parts of the old Peninsular block for young Himalayan land: thinks the Aravalli are young fold mountains still rising, or the Meghalaya plateau part of the young Himalayan fold mountains.",
      remediation: "The Aravalli are among the world's oldest fold mountains, worn into broken hills. The Meghalaya plateau, with the Garo, Khasi and Jaintia hills, is an outlying part of the old Peninsular Plateau.",
      fallback: { kind: "ext", topic: "fold mountains and plate tectonics" },
    },
    {
      id: "C03-M5",
      mistake: "Swaps the Deccan's two edges: thinks the eastern side is the higher and more continuous, so the Eastern Ghats (and their peak Mahendragiri) outrank the Western Ghats, and the plateau slopes west.",
      remediation: "The Western Ghats (about 900 to 1,600 m) are higher and almost unbroken; the Eastern Ghats (about 600 m) are broken by rivers. So the Deccan slopes east, and the highest peak, Anai Mudi, is in the Western Ghats.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Thinks the Western Ghats are highest at their northern end, the Sahyadri of Maharashtra, with Kalsubai.",
      remediation: "The Western Ghats rise from north to south. Kalsubai, in the Sahyadri of Maharashtra, is far lower than Anai Mudi (about 2,695 m) in the south.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Mixes up the southern hill groups: thinks the two Ghats meet at the Cardamom Hills, or that Doda Betta in the Nilgiris is the highest peak of the south.",
      remediation: "The Ghats meet in the Nilgiris, whose highest peak is Doda Betta (about 2,637 m). Farther south, Anai Mudi (about 2,695 m) in the Anaimalai hills is higher; the Cardamom Hills continue the Western Ghats beyond it.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Puts the Central Highlands' parts (Malwa, Bundelkhand, Baghelkhand) south of the Narmada, in the Deccan Plateau.",
      remediation: "The Narmada divides the plateau: the Central Highlands, with Malwa, Bundelkhand and Baghelkhand, lie north of it, and the Deccan Plateau lies south of it.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Gives the western coastal plain the eastern one's features: thinks it is wide and built up by rivers, with large deltas.",
      remediation: "The western plain is narrow, a submerged coast, and its rivers form no deltas. The wide eastern plain holds the deltas of the Mahanadi, Godavari, Krishna and Kaveri.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Mixes up the parts of a coast: takes the Northern Circars for the southern part of the east coast, and the Coromandel Coast for the northern.",
      remediation: "The east coast's northern part is the Northern Circars; its southern part, mostly in Tamil Nadu, is the Coromandel Coast. On the west, south of Gujarat: Konkan, Kannad, Malabar.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2023 Sep e518d3c8" },
      stem: t`Match each part of the Northern Plains with its description. Parts: (i) bhabar, (ii) terai, (iii) bhangar, (iv) khadar. Descriptions: (a) a wet, swampy belt where the streams come up again; (b) new floodplain alluvium, renewed by floods; (c) a pebbly belt along the Shiwalik foothills where streams sink; (d) older alluvium above the floodplains, with kankar.`,
      verify: { kind: "value", inputs: {  }, params: { q: "plains" } },
      options: [
        { key: "A", text: t`(i) a, (ii) c, (iii) d, (iv) b`, correct: false, misconceptionId: "C03-M1", value: "m_acdb" },
        { key: "B", text: t`(i) a, (ii) c, (iii) b, (iv) d`, correct: false, misconceptionId: "C03-M3", value: "m_acbd" },
        { key: "C", text: t`(i) c, (ii) a, (iii) d, (iv) b`, correct: true, value: "m_cadb" },
        { key: "D", text: t`(i) c, (ii) a, (iii) b, (iv) d`, correct: false, misconceptionId: "C03-M2", value: "m_cabd" },
      ],
      solution: {
        steps: [
          t`The bhabar is the pebbly belt along the Shiwalik foothills, where streams sink; the terai, south of it, is the swampy belt where they come up again.`,
          t`The bhangar is older alluvium above the floodplains, with kankar; the khadar is new floodplain alluvium, renewed by floods.`,
          t`So (i) c, (ii) a, (iii) d, (iv) b.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2022 Apr 5e17c55c" },
      stem: t`Which one of the following statements about the Peninsular Plateau is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "plateau" } },
      options: [
        { key: "A", text: t`It is built of old crystalline rock, a part of the ancient Gondwana land.`, correct: true, value: "gondwana_block" },
        { key: "B", text: t`Its Aravalli hills are young fold mountains, still rising.`, correct: false, misconceptionId: "C03-M4", value: "aravalli_young" },
        { key: "C", text: t`Its Central Highlands, with the Malwa plateau, lie south of the Narmada.`, correct: false, misconceptionId: "C03-M8", value: "malwa_south" },
        { key: "D", text: t`Its Deccan Plateau is higher in the east and slopes down to the west.`, correct: false, misconceptionId: "C03-M5", value: "deccan_east_high" },
      ],
      solution: {
        steps: [
          t`The Peninsular Plateau is a block of old crystalline rock, formed as Gondwana land broke up: the oldest part of India.`,
          t`The Aravalli are among the world's oldest fold mountains, and the Malwa plateau lies north of the Narmada, in the Central Highlands.`,
          t`The Deccan is higher in the west and slopes east.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice fab140b6" },
      stem: t`Which one of the following statements about the Western and Eastern Ghats is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ghats" } },
      options: [
        { key: "A", text: t`The Western Ghats are highest at their northern end.`, correct: false, misconceptionId: "C03-M6", value: "western_high_north" },
        { key: "B", text: t`The Eastern Ghats are higher, on average, than the Western Ghats.`, correct: false, misconceptionId: "C03-M5", value: "eastern_higher" },
        { key: "C", text: t`The Eastern and Western Ghats meet at the Cardamom Hills.`, correct: false, misconceptionId: "C03-M7", value: "meet_cardamom" },
        { key: "D", text: t`The Eastern Ghats are broken into separate hills by rivers.`, correct: true, value: "eastern_broken" },
      ],
      solution: {
        steps: [
          t`The Eastern Ghats are broken into separate hills by rivers flowing to the Bay of Bengal.`,
          t`The Western Ghats are higher (about 900 to 1,600 m, against about 600 m) and rise from north to south.`,
          t`The two Ghats meet in the Nilgiri hills; the Cardamom Hills lie farther south, in the Western Ghats.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice f41cfe5b" },
      stem: t`Which one of the following is the highest peak of the Peninsular Plateau?`,
      verify: { kind: "value", inputs: {  }, params: { q: "peak" } },
      options: [
        { key: "A", text: t`Doda Betta`, correct: false, misconceptionId: "C03-M7", value: "doda_betta" },
        { key: "B", text: t`Anai Mudi`, correct: true, value: "anai_mudi" },
        { key: "C", text: t`Mahendragiri`, correct: false, misconceptionId: "C03-M5", value: "mahendragiri" },
        { key: "D", text: t`Kalsubai`, correct: false, misconceptionId: "C03-M6", value: "kalsubai" },
      ],
      solution: {
        steps: [
          t`Anai Mudi, about 2,695 m, in the Anaimalai hills of Kerala, is the plateau's highest peak.`,
          t`Doda Betta (about 2,637 m), in the Nilgiris, comes next; Mahendragiri (about 1,501 m) tops the lower Eastern Ghats.`,
          t`Kalsubai, in the Sahyadri of Maharashtra, is far lower than Anai Mudi: the Western Ghats rise from north to south.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 29397c02" },
      stem: t`Which one of the following pairs is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "parts" } },
      options: [
        { key: "A", text: t`Bundelkhand : south of the Narmada`, correct: false, misconceptionId: "C03-M8", value: "bundelkhand_south" },
        { key: "B", text: t`Meghalaya plateau : part of the Himalayan fold mountains`, correct: false, misconceptionId: "C03-M4", value: "meghalaya_purvanchal" },
        { key: "C", text: t`Chotanagpur : drained by the Damodar`, correct: true, value: "chotanagpur_damodar" },
        { key: "D", text: t`Sahyadri : the highest stretch of the Western Ghats`, correct: false, misconceptionId: "C03-M6", value: "sahyadri_highest" },
      ],
      solution: {
        steps: [
          t`The Chotanagpur plateau, east of Baghelkhand, is drained by the Damodar.`,
          t`Bundelkhand lies north of the Narmada, in the Central Highlands; the Meghalaya plateau is part of the old Peninsular Plateau.`,
          t`The Sahyadri, the Western Ghats of Maharashtra, is their lower, northern stretch.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice ad7acc0c" },
      stem: t`Which one of the following statements about India's coastal plains is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "coast" } },
      options: [
        { key: "A", text: t`The western plain is wide, with the deltas of large rivers.`, correct: false, misconceptionId: "C03-M9", value: "west_wide_deltas" },
        { key: "B", text: t`The Northern Circars form the southern part of the east coast.`, correct: false, misconceptionId: "C03-M10", value: "circars_south" },
        { key: "C", text: t`The east coast is walled in by the Eastern Ghats, a continuous range.`, correct: false, misconceptionId: "C03-M5", value: "eastern_wall" },
        { key: "D", text: t`The Malabar coast, in Kerala, has lagoons called kayals.`, correct: true, value: "malabar_kayals" },
      ],
      solution: {
        steps: [
          t`The Malabar coast, in Kerala, has kayals: backwater lagoons.`,
          t`The western plain is narrow and has no deltas; the wide eastern plain holds them.`,
          t`The Northern Circars are the east coast's northern part, and the Eastern Ghats behind it are low, broken hills.`,
        ],
      },
    },
  ],
};
