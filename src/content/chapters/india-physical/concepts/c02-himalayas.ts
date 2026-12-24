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

/**
 * The Himalayan belts from the plains (bottom) north to the Trans-Himalaya (top), after NCERT Class 9
 * "Contemporary India" ch. 2: each band at its step (0 = shown from the start); bands not listed are left out.
 * Heights are the book's: Himadri about 6,000 m on average, Himachal 3,700–4,500 m, Shiwaliks 900–1,100 m.
 */
type Band = "north" | "plains" | "shiwalik" | "dun" | "himachal" | "himadri" | "trans";
const band = (y: number, label: string, tone?: Tone, h = 0.7): FigureElement => ({ kind: "box", at: [3.7, y], w: 5.8, h, label, ...(tone && { tone }) });
const side = (y: number, label: string): FigureElement => ({ kind: "label", at: [6.8, y], label, labelAt: "e", tone: "muted" });
const BANDS: Record<Band, FigureElement[]> = {
  north: [{ kind: "vector", from: [0.4, 1.6], to: [0.4, 6.5], tone: "muted" }, { kind: "label", at: [0.4, 6.55] as Pt, label: "N", labelAt: "n", tone: "muted" }],
  plains: [band(1.9, "Northern Plains", "muted")],
  shiwalik: [band(2.8, "Shiwaliks", "good"), side(2.8, "900–1,100 m")],
  dun: [band(3.6, "duns (Dehra Dun)", "muted", 0.5)],
  himachal: [band(4.4, "Himachal (Lesser Himalaya)", "accent"), side(4.4, "3,700–4,500 m")],
  himadri: [band(5.3, "Himadri (Great Himalaya)", "bad"), side(5.3, "about 6,000 m")],
  trans: [band(6.2, "Trans-Himalaya"), side(6.2, "e.g. Karakoram")],
};
function belts(alt: string, steps: Partial<Record<Band, number>>): Figure {
  const elements = (Object.keys(steps) as Band[]).flatMap((b) => BANDS[b].map((el) => (steps[b] ? { ...el, step: steps[b] } : el)));
  return { alt, axes: "none", view: { x: [0, 10], y: [1.3, 7.1] }, elements };
}

const ideaBelts = belts(
  "A banded diagram of the Himalayas from south to north: the Northern Plains, the Shiwaliks, the duns, the Himachal or Lesser Himalaya, the Himadri or Great Himalaya, and the Trans-Himalaya beyond it",
  { north: 0, plains: 0, shiwalik: 3, dun: 3, himachal: 3, himadri: 3, trans: 4 },
);
const lowBelts = belts(
  "The Himalayan belts from the plains north: the Northern Plains, the Shiwaliks at 900 to 1,100 m, a narrow band of duns such as Dehra Dun, the Himachal and the Himadri",
  { himadri: 0, himachal: 0, shiwalik: 1, dun: 3, plains: 5, north: 5 },
);

// Coordinates (decimal degrees, looked up): Nanga Parbat 35.238N 74.589E, Nanda Devi 30.376N 79.971E, Everest 27.988N
// 86.925E, Kanchenjunga 27.703N 88.147E, Namcha Barwa 29.631N 95.055E, K2 35.883N 76.513E, Siachen Glacier 35.42N 77.10E,
// Leh 34.153N 77.577E, Dibrugarh 27.47N 94.91E, Rampur (on the Satluj) 31.45N 77.63E, Jhulaghat (on the Kali) 29.567N 80.35E,
// Rangpo (on the Tista) 27.17N 88.53E, Tsetang (on the Tsangpo, the Brahmaputra in Tibet) 29.25N 91.77E, Pasighat (on the Dihang) 28.07N 95.33E, Kohima 25.675N 94.109E, Imphal 24.817N
// 93.938E, Aizawl 23.727N 92.718E, Shillong 25.579N 91.893E, the Patkai range 27.0N 96.0E. Passes: Banihal 33.507N 75.211E,
// Zoji La 34.279N 75.472E, Khardung La 34.278N 77.604E, Shipki La 31.832N 78.734E, Lipu Lekh 30.233N 81.029E, Nathu La
// 27.387N 88.831E, Bomdi La at Bomdila town 27.265N 92.42E.
// Himadri crest: Nun 33.98N 76.02E, Leo Pargial 31.89N 78.74E, Dhaulagiri 28.70N 83.49E, Manaslu 28.55N 84.56E,
// Chomolhari 27.83N 89.27E, Gangkhar Puensum 28.05N 90.46E, Kangto 27.86N 92.53E. River banks: Kalabagh (Indus) 32.96N
// 71.55E, Rupnagar (Satluj) 30.97N 76.53E, Tanakpur (Kali) 29.05N 80.12E, Jalpaiguri (Tista) 26.52N 88.72E.
const HIMALAYA_AROUND = { lon: [70, 98] as [number, number], lat: [24, 37.5] as [number, number] };

/** The Himalayan arc along the crest of the Himadri, from the Indus to the Brahmaputra. */
const arcMap: Figure = indiaFigure(
  "A map of northern India with a curve along the crest of the Himalayas from Nanga Parbat in the west, past Nanda Devi, Everest and Kanchenjunga, to Namcha Barwa in the east, with the Indus at its western end and the Brahmaputra at its eastern end; the arc is about 2,400 km long",
  [
    {
      kind: "curve",
      points: [
        geo(74.589, 35.238), geo(76.02, 33.98), geo(78.74, 31.89), geo(79.971, 30.376), geo(83.49, 28.7), geo(84.56, 28.55),
        geo(86.925, 27.988), geo(88.147, 27.703), geo(89.27, 27.83), geo(90.46, 28.05), geo(92.53, 27.86), geo(95.055, 29.631),
      ],
      tone: "bad",
      step: 5,
    },
    ...river("Indus", 5),
    ...river("Brahmaputra", 5),
    note(71.55, 32.96, "Indus", "w", 5, "muted"),
    note(91.77, 29.25, "Brahmaputra", "n", 5, "muted"),
    note(86.0, 33.5, "about 2,400 km", "n", 5, "bad"),
  ],
  { lon: [62, 99], lat: [24, 38] },
);

/** The Trans-Himalaya's Karakoram with K2 and the Siachen Glacier, and the great peaks of the Himadri. */
const peaksMap: Figure = indiaFigure(
  "A map of the Himalayas marking the Karakoram in the far north with K2 and the Siachen Glacier, Kanchenjunga on the Sikkim–Nepal border, Nanda Devi in Uttarakhand, and Mount Everest in Nepal",
  [
    note(75.5, 36.1, "Karakoram", "n", 1),
    place(76.513, 35.883, "K2", "s", 3, "bad"),
    place(77.1, 35.42, "Siachen Glacier", "e", 4),
    place(88.147, 27.703, "Kanchenjunga", "e", 5, "good"),
    place(79.971, 30.376, "Nanda Devi", "e", 6),
    place(86.925, 27.988, "Everest", "n", 6),
  ],
  HIMALAYA_AROUND,
);

/** NCERT Class 9 ch. 2: the four divisions of the Himalayas between the rivers, west to east. */
const divisionsMap: Figure = indiaFigure(
  "A map of the Himalayas cut by rivers into four divisions, labelled Punjab, Kumaon, Nepal and Assam, west to east: the Punjab Himalaya between the Indus and the Satluj, the Kumaon Himalaya between the Satluj and the Kali, the Nepal Himalaya between the Kali and the Tista, and the Assam Himalaya between the Tista and the Dihang",
  [
    ...river("Indus", 2),
    ...river("Sutlej", 2),
    note(71.55, 32.96, "Indus", "w", 2, "muted"),
    note(77.63, 31.45, "Satluj", "w", 2, "muted"),
    note(75.5, 33.8, "Punjab", "n", 2),
    place(80.117, 29.05, "Kali", "s", 3, "muted"),
    note(80.6, 30.0, "Kumaon", "w", 3),
    ...river("Teesta", 4),
    note(88.72, 26.52, "Tista", "s", 4, "muted"),
    note(84.3, 28.1, "Nepal", "n", 4),
    ...river("Brahmaputra", 5),
    note(95.33, 28.07, "Dihang", "e", 5, "muted"),
    note(94.3, 28.0, "Assam", "w", 5),
  ],
  { lon: [64, 99], lat: [24, 39] },
);

/** NCERT Class 9 ch. 2: the Purvanchal hills along India's eastern border; the Meghalaya plateau is not one of them. */
const purvanchalMap: Figure = indiaFigure(
  "A map of north-east India: the Brahmaputra and its Dihang gorge, and south of it along the eastern border the Purvanchal hills, the Patkai, Naga, Manipur and Mizo hills; west of them the Meghalaya plateau",
  [
    ...river("Brahmaputra", 1),
    note(95.33, 28.07, "Dihang", "e", 2, "muted"),
    note(96.0, 27.0, "Patkai", "s", 3),
    note(94.109, 25.675, "Naga", "w", 3),
    note(93.5, 25.0, "Manipur", "nw", 3),
    note(92.718, 23.727, "Mizo", "s", 3),
    note(91.6, 25.95, "Meghalaya", "s", 5, "muted"),
  ],
  { lon: [89, 98], lat: [22, 29.5] },
);

/** The passes of the Himalayas, west to east, one or two per point. */
const passesMap: Figure = indiaFigure(
  "A map of the Himalayas marking the passes from west to east: Banihal and Zoji La in Jammu and Kashmir, Khardung La north of Leh, Shipki La in Himachal Pradesh, Lipu Lekh in Uttarakhand, Nathu La in Sikkim and Bomdi La in Arunachal Pradesh",
  [
    place(75.211, 33.507, "Banihal", "se", 1),
    place(75.472, 34.279, "Zoji La", "n", 2),
    place(77.604, 34.278, "Khardung La", "ne", 3),
    place(78.734, 31.832, "Shipki La", "e", 4),
    place(81.029, 30.233, "Lipu Lekh", "e", 5),
    place(88.831, 27.387, "Nathu La", "w", 6),
    place(92.42, 27.265, "Bomdi La", "s", 6),
  ],
  { lon: [72, 95], lat: [25.5, 36.5] },
);

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`Rocks high in the Himalayas, hundreds of kilometres from any sea, hold fossils of sea animals. How did they get up there?`,
    reveal: t`Those rocks were laid down as layers of mud and sand on the floor of an old sea, the Tethys. As the Indian plate pushed into the Eurasian plate, the layers were squeezed, folded and lifted into mountains, fossils and all.`,
  },
  explanation: {
    intuition: [
      t`The Himalayas are **young fold mountains**: layers of rock squeezed and bent into folds, and still rising.`,
      t`They curve along India's northern border in an arc of about 2,400 km, from the Indus to the Brahmaputra.`,
      t`Going north from the plains, they rise in three parallel ranges: the Shiwaliks, the Himachal and the Himadri.`,
      t`Beyond the Himadri, to the north, lie the Trans-Himalayan ranges, such as the Karakoram.`,
      t`Rivers cut the arc into regional divisions; beyond the Brahmaputra the mountains bend south as the Purvanchal.`,
      t`A **pass** is a low gap across a range: passes carry roads and trade routes to Ladakh and Tibet.`,
    ],
    formal: [
      {
        title: "Young fold mountains",
        points: [
          t`A **fold mountain** forms when layers of rock are squeezed from the sides and bent into folds.`,
          t`The Himalayas rose as the Indian plate pushed into the Eurasian plate (plate tectonics explains how plates move).`,
          t`Their rocks were laid down on the floor of an old sea, the **Tethys**, so they hold sea fossils.`,
          t`They are geologically young and still rising, unlike the old, worn-down Aravalli.`,
          t`They run in an arc of about 2,400 km, from the Indus in the west to the Brahmaputra in the east.`,
          t`They are about 400 km wide in Kashmir but only about 150 km wide in Arunachal Pradesh.`,
        ],
        figure: arcMap,
      },
      {
        title: "Himadri and Himachal",
        points: [
          t`The **Himadri** (Great or Inner Himalaya) is the northern, most continuous range, about 6,000 m high on average.`,
          t`It holds the loftiest peaks, is under snow all year and feeds many glaciers; its core is granite.`,
          t`The **Himachal** (Lesser Himalaya) lies south of it, about 3,700 to 4,500 m high and about 50 km wide.`,
          t`Its ranges include the Pir Panjal, the longest, the Dhaula Dhar, and the Mahabharat in Nepal.`,
          t`It holds the Kashmir valley and the Kangra and Kullu valleys of Himachal Pradesh.`,
          t`It is known for its hill stations, such as Shimla, Mussoorie and Nainital.`,
        ],
      },
      {
        title: "Shiwaliks and duns",
        points: [
          t`The **Shiwaliks**, the outermost range, are about 900 to 1,100 m high and 10 to 50 km wide.`,
          t`They are made of loose sediment, gravel and alluvium brought down by rivers from the ranges to the north.`,
          t`A **dun** is a long, flat valley between the Himachal and the Shiwaliks.`,
          t`Dehra Dun, Kotli Dun and Patli Dun are duns.`,
          t`So from south to north: the plains, the Shiwaliks, the duns, the Himachal, then the Himadri.`,
        ],
        figure: lowBelts,
      },
      {
        title: "Trans-Himalaya and peaks",
        points: [
          t`North of the Himadri lie the **Trans-Himalayan** ranges, the Karakoram and the Ladakh; the Zaskar is often counted with them.`,
          t`**Trans** means across or beyond: seen from India's plains, they lie beyond the Himadri.`,
          t`**K2** (Godwin Austen), the world's second-highest peak, stands in the Karakoram, not in the Himadri.`,
          t`The Siachen Glacier lies in the eastern Karakoram, north of the Nubra valley.`,
          t`**Kanchenjunga**, the world's third highest, on the Sikkim–Nepal border, is the highest peak India administers.`,
          t`Nanda Devi, in Uttarakhand, stands in the Himadri; Mount Everest, the highest of all, is in Nepal.`,
        ],
        figure: peaksMap,
      },
      {
        title: "Divisions between rivers",
        points: [
          t`Rivers divide the Himalayas from west to east into regional divisions.`,
          t`The **Punjab Himalaya** lies between the Indus and the Satluj; its parts are the Kashmir and Himachal Himalaya.`,
          t`The **Kumaon Himalaya** lies between the Satluj and the Kali.`,
          t`The **Nepal Himalaya** lies between the Kali and the Tista.`,
          t`The **Assam Himalaya** lies between the Tista and the Dihang, as the Brahmaputra is called there.`,
        ],
        figure: divisionsMap,
      },
      {
        title: "The Purvanchal",
        points: [
          t`The Brahmaputra marks the eastern end of the main Himalayan ranges.`,
          t`Beyond the Dihang gorge, the mountains bend sharply south along India's eastern border.`,
          t`These eastern hills are the **Purvanchal**: the Patkai, Naga, Manipur and Mizo (Lushai) hills.`,
          t`They are mostly of strong sandstone, a sedimentary rock, and covered with dense forest.`,
          t`NCERT puts the Garo, Khasi and Jaintia hills in the Meghalaya plateau, part of the old Peninsular Plateau.`,
        ],
        figure: purvanchalMap,
      },
      {
        title: "Passes",
        points: [
          t`**Banihal** crosses the Pir Panjal, on the road from Jammu to Srinagar.`,
          t`**Zoji La** crosses the Great Himalaya, between the Kashmir valley and Ladakh.`,
          t`**Khardung La**, north of Leh, crosses the Ladakh Range.`,
          t`**Shipki La**, in Himachal Pradesh, is where the Satluj enters India from Tibet.`,
          t`**Lipu Lekh**, in Uttarakhand, is on the route to Kailash–Mansarovar.`,
          t`**Nathu La**, in Sikkim, leads to Tibet's Chumbi valley; **Bomdi La** is in Arunachal Pradesh.`,
        ],
        figure: passesMap,
      },
    ],
    worked: {
      prompt: t`A trekker walks north from Haridwar, through Dehra Dun and Mussoorie, to the Gangotri glacier. Which parts of the Himalayas does she pass, in order?`,
      steps: [
        t`Haridwar lies at the foot of the Shiwaliks, where the Ganga leaves the hills: first she crosses the Shiwaliks.`,
        t`Dehra Dun lies in a dun, the flat valley between the Shiwaliks and the Himachal.`,
        t`Mussoorie, a hill station, sits on a ridge of the Himachal.`,
        t`The Gangotri glacier lies in the snow-bound Himadri, home of the glaciers.`,
      ],
      answer: t`The Shiwaliks, a dun, the Himachal, then the Himadri.`,
    },
    figure: ideaBelts,
    visualSpec: t`A map of the Himalayan arc on which the student drags a slider north from the plains to light up the Shiwaliks, a dun, the Himachal, the Himadri and the Trans-Himalaya in turn, and taps a pass to see its state and the range it crosses.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Reads the Himalayan belts the wrong way round: takes the Shiwaliks for the innermost, northern range and the Himadri side for the south.",
      remediation: "The Shiwaliks are the outermost range, next to the plains. Going north come the duns, the Himachal, the Himadri, then the Trans-Himalaya.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Mixes up the Himadri and the Himachal: thinks the Himachal is the northern range with the loftiest peaks, or puts the Himachal's ranges and passes (the Pir Panjal, Banihal) in the Great Himalaya.",
      remediation: "The Himadri (Great Himalaya) is the northern range, about 6,000 m, with the loftiest peaks. The Himachal (Lesser Himalaya), south of it, holds the Pir Panjal and the Dhaula Dhar.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Does not see the Trans-Himalaya as a separate belt north of the Himadri: lumps its ranges and peaks (the Karakoram, K2, the Ladakh Range) into the Great Himalaya, or places them on the plains' side.",
      remediation: "The Karakoram and Ladakh ranges lie north of the Himadri, beyond it as seen from India. K2 stands in the Karakoram.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks the Himalayas are old mountains, older than the Aravalli, or a block of old Peninsular rock.",
      remediation: "The Himalayas are young fold mountains, raised from sea-floor rock as the Indian plate pushed into the Eurasian plate. The Aravalli and the Peninsular Plateau are far older.",
      fallback: { kind: "ext", topic: "fold mountains and plate tectonics" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks the Purvanchal hills are of granite, like the Himadri's core.",
      remediation: "The Purvanchal hills are mostly of strong sandstone, a sedimentary rock. Granite is the core of the Himadri.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Mixes up the two eastern passes: puts Nathu La in Arunachal Pradesh and Bomdi La in Sikkim.",
      remediation: "Nathu La, leading to Tibet's Chumbi valley, is in Sikkim. Bomdi La is in Arunachal Pradesh.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Mixes up the two western passes: puts Shipki La in Uttarakhand and Lipu Lekh in Himachal Pradesh.",
      remediation: "Shipki La, where the Satluj enters India, is in Himachal Pradesh. Lipu Lekh, on the Kailash–Mansarovar route, is in Uttarakhand.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Knows which end of the Himalayas each pass is on but not its state, so swaps both pairs: Shipki La with Lipu Lekh, and Nathu La with Bomdi La.",
      remediation: "Tie each pass to its river or route: Shipki La (the Satluj) is in Himachal Pradesh, Lipu Lekh (Kailash–Mansarovar) in Uttarakhand, Nathu La (the Chumbi valley) in Sikkim, Bomdi La in Arunachal Pradesh.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Takes Khardung La, on the road from Leh towards the Karakoram, for a pass across the Karakoram Range.",
      remediation: "Khardung La, just north of Leh, crosses the Ladakh Range into the Nubra valley. The Karakoram lies farther north.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Mixes up the regional divisions and their rivers: gives the Nepal Himalaya the Tista-to-Dihang stretch, or takes that stretch for the Purvanchal.",
      remediation: "West to east: Punjab (Indus to Satluj), Kumaon (Satluj to Kali), Nepal (Kali to Tista), Assam (Tista to Dihang). The Purvanchal lies beyond the Dihang, where the mountains bend south.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 3c7e618a" },
      stem: t`In the western Himalaya, which order runs from south to north? 1. the Shiwaliks 2. the Himadri 3. the Himachal 4. the Karakoram`,
      verify: { kind: "value", inputs: {  }, params: { q: "order" } },
      options: [
        { key: "A", text: t`1, 3, 2, 4`, correct: true, value: "o1324" },
        { key: "B", text: t`4, 2, 3, 1`, correct: false, misconceptionId: "C02-M1", value: "o4231" },
        { key: "C", text: t`1, 2, 3, 4`, correct: false, misconceptionId: "C02-M2", value: "o1234" },
        { key: "D", text: t`4, 1, 3, 2`, correct: false, misconceptionId: "C02-M3", value: "o4132" },
      ],
      solution: {
        steps: [
          t`From the plains going north, the first range is the outermost, the Shiwaliks.`,
          t`Next comes the Himachal (Lesser Himalaya), then the Himadri (Great Himalaya).`,
          t`The Karakoram, a Trans-Himalayan range, lies beyond the Himadri: so 1, 3, 2, 4.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the ranges of the Himalayas is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ranges" } },
      options: [
        { key: "A", text: t`The loftiest peaks, such as Nanda Devi, stand in the Himachal.`, correct: false, misconceptionId: "C02-M2", value: "peaks_himachal" },
        { key: "B", text: t`The Himadri is an older range than the Aravalli.`, correct: false, misconceptionId: "C02-M4", value: "himadri_older" },
        { key: "C", text: t`The Shiwaliks are the innermost range, next to the Himadri.`, correct: false, misconceptionId: "C02-M1", value: "shiwalik_inner" },
        { key: "D", text: t`The Pir Panjal and the Dhaula Dhar are ranges of the Himachal.`, correct: true, value: "pirpanjal_himachal" },
      ],
      solution: {
        steps: [
          t`The Pir Panjal and the Dhaula Dhar are ranges of the Himachal (Lesser Himalaya).`,
          t`The loftiest peaks, Nanda Devi among them, stand in the Himadri, and the Shiwaliks are the outermost range.`,
          t`The Himalayas are young fold mountains; the Aravalli are far older.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2024 Sep 3e1970b4" },
      stem: t`Which one of the following pairs of a pass and the range it crosses is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pass_range" } },
      options: [
        { key: "A", text: t`Khardung La : Great Himalaya`, correct: false, misconceptionId: "C02-M3", value: "khardung_great" },
        { key: "B", text: t`Khardung La : Karakoram Range`, correct: false, misconceptionId: "C02-M9", value: "khardung_karakoram" },
        { key: "C", text: t`Zoji La : Great Himalaya`, correct: true, value: "zoji_great" },
        { key: "D", text: t`Banihal : Great Himalaya`, correct: false, misconceptionId: "C02-M2", value: "banihal_great" },
      ],
      solution: {
        steps: [
          t`Zoji La, between the Kashmir valley and Ladakh, crosses the Great Himalaya.`,
          t`Banihal crosses the Pir Panjal, a range of the Lesser Himalaya.`,
          t`Khardung La crosses the Ladakh Range, a Trans-Himalayan range, not the Karakoram.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 4f53a92c" },
      stem: t`Match each pass with the state it lies in: (i) Shipki La, (ii) Lipu Lekh, (iii) Nathu La, (iv) Bomdi La.`,
      verify: { kind: "value", inputs: {  }, params: { q: "pass_state" } },
      options: [
        { key: "A", text: t`(i) Uttarakhand, (ii) Himachal Pradesh, (iii) Arunachal Pradesh, (iv) Sikkim`, correct: false, misconceptionId: "C02-M8", value: "uk_hp_ar_sk" },
        { key: "B", text: t`(i) Himachal Pradesh, (ii) Uttarakhand, (iii) Sikkim, (iv) Arunachal Pradesh`, correct: true, value: "hp_uk_sk_ar" },
        { key: "C", text: t`(i) Himachal Pradesh, (ii) Uttarakhand, (iii) Arunachal Pradesh, (iv) Sikkim`, correct: false, misconceptionId: "C02-M6", value: "hp_uk_ar_sk" },
        { key: "D", text: t`(i) Uttarakhand, (ii) Himachal Pradesh, (iii) Sikkim, (iv) Arunachal Pradesh`, correct: false, misconceptionId: "C02-M7", value: "uk_hp_sk_ar" },
      ],
      solution: {
        steps: [
          t`Shipki La, where the Satluj enters India, is in Himachal Pradesh; Lipu Lekh, on the Kailash–Mansarovar route, is in Uttarakhand.`,
          t`Nathu La, leading to the Chumbi valley, is in Sikkim; Bomdi La is in Arunachal Pradesh.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 5ec3f458" },
      stem: t`Which one of the following pairs is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "division" } },
      options: [
        { key: "A", text: t`Nanda Devi : the Lesser Himalaya`, correct: false, misconceptionId: "C02-M2", value: "nandadevi_lesser" },
        { key: "B", text: t`K2 : the Great Himalaya`, correct: false, misconceptionId: "C02-M3", value: "k2_great" },
        { key: "C", text: t`Nepal Himalaya : between the Tista and the Dihang`, correct: false, misconceptionId: "C02-M10", value: "nepal_tista_dihang" },
        { key: "D", text: t`Kumaon Himalaya : between the Satluj and the Kali`, correct: true, value: "kumaon_satluj_kali" },
      ],
      solution: {
        steps: [
          t`The Kumaon Himalaya lies between the Satluj and the Kali; the Nepal Himalaya lies between the Kali and the Tista.`,
          t`K2 stands in the Karakoram, a Trans-Himalayan range.`,
          t`Nanda Devi stands in the Great Himalaya (Himadri), not the Lesser.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Purvanchal is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "purvanchal" } },
      options: [
        { key: "A", text: t`It is the main range's stretch between the Tista and the Dihang.`, correct: false, misconceptionId: "C02-M10", value: "tista_dihang" },
        { key: "B", text: t`It is a block of old, hard rock of the Peninsular Plateau.`, correct: false, misconceptionId: "C02-M4", value: "peninsular_block" },
        { key: "C", text: t`It is where the Himalayas bend south, beyond the Dihang gorge.`, correct: true, value: "bends_south" },
        { key: "D", text: t`Its hills are mostly of granite, like the core of the Himadri.`, correct: false, misconceptionId: "C02-M5", value: "granite" },
      ],
      solution: {
        steps: [
          t`Beyond the Dihang gorge, the Himalayas bend south along India's eastern border as the Purvanchal.`,
          t`Its hills are young folds, mostly of strong sandstone; granite is the core of the Himadri.`,
          t`The Tista-to-Dihang stretch of the main range is the Assam Himalaya.`,
        ],
      },
    },
  ],
};
