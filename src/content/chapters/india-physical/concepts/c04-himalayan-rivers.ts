import { geo, indiaFigure, river } from "../../../../figures/maps/india.ts";
import type { Concept, Figure, FigureElement } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
type River = Parameters<typeof river>[0];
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
/** A river in another tone (muted for context). */
const toned = (name: River, tone: Tone, step?: number): FigureElement[] => river(name, step).map((el) => ({ ...el, tone }));
/** A river's stretch inside a box of longitudes and latitudes, in its own tone: the Alaknanda above Devprayag. */
const stretch = (name: River, lon: [number, number], lat: [number, number], tone: Tone, step?: number): FigureElement[] =>
  river(name, step).flatMap((el) => {
    if (el.kind !== "curve") return [];
    const [x0, x1] = [geo(lon[0], 0)[0], geo(lon[1], 0)[0]];
    const points = el.points.filter(([x, y]) => x >= x0 && x <= x1 && y >= lat[0] && y <= lat[1]);
    return points.length > 1 ? [{ ...el, points, tone }] : [];
  });

// Coordinates (decimal degrees, looked up): Ambala 30.38N 76.78E, Leh 34.153N 77.577E, Attock Khurd (the Indus bridge) 33.89N 72.24E, Mithankot
// 28.95N 70.37E, Karachi 24.86N 67.01E, Harike 31.165N 74.957E, Gaumukh 30.926N 79.081E, Vishnuprayag 30.563N 79.577E,
// Nandprayag 30.333N 79.316E, Karnaprayag 30.262N 79.215E, Rudraprayag 30.284N 78.981E, Devprayag 30.146N 78.598E,
// Haridwar 29.945N 78.164E, Prayagraj (the Sangam) 25.4225N 81.885E, Farakka Barrage 24.804N 87.926E, Kolkata 22.57N
// 88.36E, Namcha Barwa 29.631N 95.055E, Sadiya 27.83N 95.67E, Majuli 26.95N 94.17E. River labels sit on a vertex of
// the river's own course (Natural Earth): the Satluj near Ludhiana, the Yamuna near Sonipat, the Jhelum at Baramulla,
// the Chenab at Kishtwar, the Ravi at Chamba, the Beas at Kullu, the Satluj at Rampur.

/** NCERT: Ambala stands on the water divide between the Indus and the Ganga systems. */
const divideMap: Figure = indiaFigure(
  "A map of Punjab, Haryana and western Uttar Pradesh: the Satluj flows west to the Indus system and the Yamuna and the Ganga flow south-east; Ambala stands on the higher ground between them, the water divide between the Indus basin and the Ganga basin",
  [
    ...river("Sutlej", 1),
    ...river("Yamuna", 1),
    ...river("Ganga", 1),
    note(75.922, 31.023, "Satluj", "n", 1),
    note(77.13, 29.12, "Yamuna", "w", 1),
    note(78.155, 29.925, "Ganga", "e", 1),
    note(75.0, 29.9, "Indus basin", "s", 3, "muted"),
    note(79.3, 28.6, "Ganga basin", "s", 3, "muted"),
    place(76.78, 30.38, "Ambala", "w", 5, "bad"),
  ],
  { lon: [73.8, 80.6], lat: [28.0, 32.2] },
);

/** The Indus from Ladakh to the sea, with Mithankot, near where its Punjab tributaries join it (they are on the next map). */
const indusMap: Figure = indiaFigure(
  "A map of the Indus flowing north-west through Ladakh past Leh, turning south through the mountains to Attock, passing Mithankot, where its five Punjab tributaries join it, and reaching the Arabian Sea near Karachi",
  [
    ...river("Indus", 1),
    note(68.35, 27.62, "Indus", "w", 1),
    place(77.577, 34.153, "Leh", "sw", 2),
    place(72.24, 33.89, "Attock", "w", 3),
    place(70.37, 28.95, "Mithankot", "w", 4),
    place(67.01, 24.86, "Karachi", "w", 5),
  ],
  { lon: [63.5, 81.5], lat: [22.5, 36.5] },
);

/** The five Punjab rivers, labelled west to east on their Indian stretches; the Beas meets the Satluj at Harike. */
const punjabMap: Figure = indiaFigure(
  "A map of the five Punjab rivers, west to east: the Jhelum through the Kashmir valley, the Chenab, the Ravi through Chamba, the Beas through Mandi meeting the Satluj at Harike, and the Satluj past Rampur",
  [
    ...river("Jhelum", 1),
    ...river("Chenab", 1),
    ...river("Ravi", 1),
    ...river("Beas", 1),
    ...river("Sutlej", 1),
    note(74.63, 34.25, "Jhelum", "ne", 2),
    note(76.1, 33.31, "Chenab", "ne", 3),
    note(76.06, 32.62, "Ravi", "n", 4),
    note(77.12, 31.94, "Beas", "e", 5),
    place(74.957, 31.165, "Harike", "nw", 5, "bad"),
    note(77.538, 31.354, "Satluj", "s", 6),
  ],
  { lon: [73.2, 78.8], lat: [30.6, 34.6] },
);

/** The Alaknanda's five confluences (panch prayag) down to Devprayag, where the Bhagirathi joins and the Ganga begins. */
const prayagMap: Figure = indiaFigure(
  "A close-up map of Garhwal in Uttarakhand: the Bhagirathi flowing from Gaumukh, at the Gangotri glacier, past Uttarkashi to Devprayag; the Alaknanda flowing south-west past Vishnuprayag, Nandprayag, Karnaprayag and Rudraprayag to Devprayag, where the Bhagirathi joins it; below Devprayag the Ganga flows to Haridwar",
  [
    place(79.081, 30.926, "Gaumukh", "e", 1),
    // The Bhagirathi (not in RIVERS) through its towns: Gangotri 30.994N 78.941E, Harsil 31.04N 78.74E,
    // Uttarkashi 30.73N 78.44E, Tehri 30.38N 78.43E, to Devprayag.
    {
      kind: "curve", tone: "accent", step: 1,
      points: [geo(79.081, 30.926), geo(78.941, 30.994), geo(78.74, 31.04), geo(78.44, 30.73), geo(78.43, 30.38), geo(78.598, 30.146)],
    },
    note(78.46, 30.73, "Bhagirathi", "e", 1),
    ...stretch("Ganga", [78.59, 79.56], [30.1, 30.6], "accent", 2),
    note(79.545, 30.573, "Alaknanda", "n", 2),
    place(79.577, 30.563, "Vishnuprayag", "se", 4),
    place(79.316, 30.333, "Nandprayag", "e", 4),
    place(79.215, 30.262, "Karnaprayag", "s", 4),
    place(78.981, 30.284, "Rudraprayag", "n", 5),
    place(78.598, 30.146, "Devprayag", "se", 5, "bad"),
    ...stretch("Ganga", [77.9, 78.6], [29.7, 30.15], "good", 6),
    note(78.32, 30.141, "Ganga", "n", 6, "good"),
    place(78.164, 29.945, "Haridwar", "s", 6),
  ],
  { lon: [77.9, 80.35], lat: [29.7, 31.1] },
);

/** The Ganga and its main tributaries; Devprayag and Prayagraj (the Yamuna's confluence) marked. */
const gangaMap: Figure = indiaFigure(
  "A map of the Ganga from the hills to Bengal: the Yamuna joins it at Prayagraj after receiving the Chambal and the Betwa from the south; the Ghaghara, the Gandak and the Kosi join from the Himalayas to the north; the Son joins from the south",
  [
    ...river("Ganga"),
    note(86.89, 25.35, "Ganga", "s"),
    ...river("Yamuna", 1),
    note(77.22, 28.69, "Yamuna", "w", 1),
    place(81.885, 25.4225, "Prayagraj", "s", 1, "bad"),
    ...river("Chambal", 2),
    ...river("Betwa", 2),
    note(76.91, 26.1, "Chambal", "nw", 2),
    note(78.261, 24.693, "Betwa", "w", 2),
    ...river("Ghaghara", 3),
    ...river("Gandak", 3),
    ...river("Kosi", 3),
    note(81.86, 29.81, "Ghaghara", "e", 3),
    note(83.96, 29.2, "Gandak", "e", 3),
    note(87.14, 27.46, "Kosi", "w", 4, "bad"),
    ...river("Son", 5),
    note(83.438, 24.521, "Son", "s", 5),
  ],
  { lon: [74.5, 89.5], lat: [22.0, 31.3] },
);

/** The Brahmaputra from Tibet round Namcha Barwa into Assam and Bangladesh. */
const brahmaputraMap: Figure = indiaFigure(
  "A map of the Brahmaputra: it flows east across Tibet as the Tsangpo, turns south round Namcha Barwa, enters Arunachal Pradesh as the Dihang, flows west through Assam past Majuli, and turns south into Bangladesh as the Jamuna",
  [
    ...river("Brahmaputra", 1),
    note(89.662, 29.371, "Tsangpo", "n", 1),
    place(95.055, 29.631, "Namcha Barwa", "nw", 2),
    note(95.03, 28.17, "Dihang", "w", 2),
    place(94.17, 26.95, "Majuli", "nw", 5, "good"),
    note(89.768, 24.55, "Jamuna", "e", 6),
  ],
  { lon: [86.5, 97.6], lat: [23.6, 31.0] },
);

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`The Indus and the Brahmaputra both rise in Tibet, near Lake Mansarovar. Yet one reaches the Arabian Sea and the other the Bay of Bengal, over 2,000 km apart. How?`,
    reveal: t`The Himalayas stand between Tibet and India. The Indus flows west behind them and cuts south through the mountains at their western end; the Brahmaputra flows east and cuts south round Namcha Barwa at their eastern end. Both are older than the mountains they cross.`,
  },
  explanation: {
    intuition: [
      t`A river and the streams that feed it make a **river system**; the land it drains is its **drainage basin**.`,
      t`India's three great **Himalayan rivers** are the Indus, the Ganga and the Brahmaputra, each with many tributaries.`,
      t`They are fed by melting snow and glaciers as well as by rain, so most of them flow all year.`,
      t`The Indus and the Brahmaputra rise in Tibet, near Lake Mansarovar, beyond the Himalayas.`,
      t`The Ganga rises within the Himalayas, in India; it takes its name at Devprayag, where two headstreams meet.`,
      t`The Ganga and the Brahmaputra meet in Bangladesh and build the Sundarban delta on the Bay of Bengal.`,
    ],
    formal: [
      {
        title: "Basins and water divides",
        points: [
          t`**Drainage** means the river system of an area: a main river and the rivers that feed it.`,
          t`A **tributary** joins a larger river; a **distributary** branches off from it, usually in a delta.`,
          t`A **drainage basin** is all the land drained by one river and its tributaries.`,
          t`A **water divide** is the higher ground that separates two drainage basins.`,
          t`Ambala stands on the water divide between the Indus system and the Ganga system.`,
          t`The Ganga basin is the largest drainage basin in India.`,
        ],
        figure: divideMap,
      },
      {
        title: "Himalayan and Peninsular rivers",
        points: [
          t`Most Himalayan rivers are **perennial**: fed by snow, glaciers and rain, they flow all year.`,
          t`Most Peninsular rivers are **seasonal**: fed by rain, their flow falls sharply in the dry season.`,
          t`Himalayan rivers have long courses and very large basins; Peninsular rivers are shorter, with smaller basins.`,
          t`In the mountains Himalayan rivers cut deep gorges; in the plains they **meander** (wind in loops) and shift their courses.`,
          t`Near the sea they build large deltas, such as the Ganga–Brahmaputra delta.`,
          t`The Indus, the Satluj and the Brahmaputra are **antecedent**: they flowed before the Himalayas rose, and cut down as the land rose.`,
        ],
      },
      {
        title: "The Indus",
        points: [
          t`The **Indus** rises in Tibet, near Lake Mansarovar, north of the Himalayas.`,
          t`It enters India in Ladakh and flows north-west between the Ladakh and Zaskar ranges, past Leh.`,
          t`It cuts deep gorges through the mountains, flows into Pakistan, and leaves the mountains at Attock.`,
          t`The united waters of its five Punjab tributaries join it near Mithankot, in Pakistan.`,
          t`It reaches the Arabian Sea near Karachi, after a course of about 2,900 km.`,
        ],
        figure: indusMap,
      },
      {
        title: "The five Punjab rivers",
        points: [
          t`From west to east, the five are the Jhelum, the Chenab, the Ravi, the Beas and the Satluj.`,
          t`The **Jhelum** rises at Verinag and flows through the Kashmir valley, past Srinagar and the Wular lake.`,
          t`The **Chenab**, the largest tributary of the Indus, forms where the Chandra and the Bhaga meet at Tandi.`,
          t`The **Ravi** rises near the Rohtang pass and flows west through the Chamba valley.`,
          t`The **Beas** rises near the Rohtang pass, flows through the Kullu valley and joins the Satluj at Harike.`,
          t`The **Satluj** rises near Mansarovar in Tibet, enters India by Shipki La and leaves the hills at Rupnagar (Ropar).`,
        ],
        figure: punjabMap,
      },
      {
        title: "The Indus Waters Treaty",
        points: [
          t`India and Pakistan signed the **Indus Waters Treaty** in 1960, with the help of the World Bank.`,
          t`It gave the three **eastern rivers**, the Ravi, the Beas and the Satluj, to India.`,
          t`It gave the three **western rivers**, the Indus, the Jhelum and the Chenab, mainly to Pakistan.`,
          t`India may use the western rivers in limited ways, such as run-of-the-river hydropower projects.`,
          t`So, under the treaty, India can use only about 20% of the water the Indus system carries, to irrigate Punjab, Haryana and Rajasthan.`,
          t`In April 2025, after the terror attack at Pahalgam, India put the treaty in abeyance (on hold).`,
        ],
      },
      {
        title: "Where the Ganga begins",
        points: [
          t`The **Bhagirathi** rises from the Gangotri glacier, at Gaumukh in Uttarakhand.`,
          t`The **Alaknanda** rises in the Satopanth glacier, above Badrinath.`,
          t`A **prayag** is a confluence, where two rivers meet; the five on the Alaknanda are the **panch prayag**.`,
          t`The Dhauliganga joins it at Vishnuprayag, the Nandakini at Nandprayag and the Pindar at Karnaprayag.`,
          t`The Mandakini joins it at Rudraprayag, and the Bhagirathi at **Devprayag**, the last of the five.`,
          t`Below Devprayag the river is called the **Ganga**; it leaves the hills at Haridwar.`,
        ],
        figure: prayagMap,
      },
      {
        title: "Tributaries of the Ganga",
        points: [
          t`The **Yamuna**, its westernmost and longest tributary, rises at the Yamunotri glacier and joins it at **Prayagraj**.`,
          t`The **Chambal** and the **Betwa** flow north-east from the plateaus of central India and join the Yamuna.`,
          t`From the north, the **Ghaghara**, the **Gandak** and the **Kosi** come down from the Himalayas through Nepal.`,
          t`The Kosi floods often and shifts its course, so it is called the "sorrow of Bihar".`,
          t`The **Son**, from the Amarkantak plateau, joins the Ganga directly, west of Patna.`,
        ],
        figure: gangaMap,
      },
      {
        title: "Farakka and the delta",
        points: [
          t`At **Farakka**, in West Bengal, the Ganga divides in two.`,
          t`Its distributary, the **Bhagirathi–Hooghly**, flows south past Kolkata to the Bay of Bengal.`,
          t`The Farakka Barrage sends water into the Hooghly to flush out silt and keep the port of Kolkata open.`,
          t`The main stream flows into Bangladesh as the **Padma**, and the Brahmaputra joins it.`,
          t`Farther down it is joined by the Meghna and flows into the Bay of Bengal under that name.`,
          t`Their delta, the world's largest, is the **Sundarban** delta, named after the sundari tree of its mangrove forests.`,
        ],
      },
      {
        title: "The Brahmaputra",
        points: [
          t`The **Brahmaputra** rises in Tibet, near Lake Mansarovar, and flows east across Tibet as the **Tsangpo**.`,
          t`Near Namcha Barwa it turns sharply south, cuts a deep gorge and enters Arunachal Pradesh as the **Dihang** (Siang).`,
          t`Near Sadiya, in Assam, the Dibang and the Lohit join it; from here it is called the Brahmaputra.`,
          t`In Assam its Himalayan tributaries, the Subansiri, the Kameng and the Manas, join it from the north.`,
          t`**Majuli**, in the Brahmaputra in Assam, is the largest inhabited river island in the world.`,
          t`It enters Bangladesh as the **Jamuna** and joins the Padma, which later meets the Meghna.`,
        ],
        figure: brahmaputraMap,
      },
    ],
    worked: {
      prompt: t`Snowmelt from the glaciers above Kedarnath runs into the Mandakini. Through which rivers and confluences does it reach the sea by the Hooghly?`,
      steps: [
        t`The Mandakini joins the Alaknanda at Rudraprayag.`,
        t`At Devprayag the Bhagirathi joins the Alaknanda, and from there the river is the Ganga.`,
        t`The Ganga leaves the hills at Haridwar; the Yamuna joins it at Prayagraj.`,
        t`At Farakka the Ganga divides; the water takes the Bhagirathi–Hooghly branch south past Kolkata to the Bay of Bengal.`,
      ],
      answer: t`Mandakini, Alaknanda (Rudraprayag), Ganga (from Devprayag, past Haridwar and Prayagraj), then the Hooghly from Farakka to the Bay of Bengal.`,
    },
    visualSpec: t`A map of the three Himalayan river systems on which the student taps a tributary to see where it rises and where it joins its main river, and drags a drop of snowmelt from a glacier to the sea, naming each confluence on the way.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Gives the Himalayan rivers the Peninsular rivers' traits: thinks they are fed mainly by monsoon rain and run nearly dry in the hot season.",
      remediation: "Himalayan rivers are fed by melting snow and glaciers as well as by rain, so most flow all year. It is the Peninsular rivers that depend on rain.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Mixes up which rivers rise beyond the Himalayas: puts the Ganga's source in Tibet, or the source of the Indus, the Satluj or the Brahmaputra inside India.",
      remediation: "The Indus, the Satluj and the Brahmaputra rise in Tibet, near Lake Mansarovar, and cross the Himalayas. The Ganga's headstreams rise within the Himalayas, in Uttarakhand.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks rivers like the Indus took their courses after the Himalayas rose, following the new slopes, instead of being antecedent.",
      remediation: "An antecedent river flowed before the mountains rose and kept cutting down as the land rose. That is how the Indus, the Satluj and the Brahmaputra cross the Himalayas in deep gorges.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C04-M4",
      mistake: "Swaps the Ravi and the Beas, the two rivers that rise near the Rohtang pass: gives the Ravi the Beas's Kullu valley and its meeting with the Satluj at Harike.",
      remediation: "The Beas flows through the Kullu valley and joins the Satluj at Harike. The Ravi flows west through the Chamba valley and joins the Chenab in Pakistan.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Swaps the rivers of the Indus Waters Treaty: thinks India got the western rivers, the Indus, the Jhelum and the Chenab.",
      remediation: "The treaty of 1960 gave India the three eastern rivers, the Ravi, the Beas and the Satluj. The western rivers went mainly to Pakistan, so India uses only about 20% of the system's water.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Mixes up the panch prayag: takes Rudraprayag, where the Mandakini joins the Alaknanda, for the place where the Bhagirathi joins it.",
      remediation: "The Mandakini joins the Alaknanda at Rudraprayag. The Bhagirathi joins it at Devprayag, the last of the five prayags, and the river is the Ganga below it.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Thinks the river is called the Ganga from its source at Gangotri (Gaumukh, the glacier's snout).",
      remediation: "At Gaumukh the headstream is the Bhagirathi. It takes the name Ganga only at Devprayag, where it meets the Alaknanda.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Mixes up the Yamuna's part in the Ganga system: takes Prayagraj, where the Yamuna joins, for the Ganga's beginning, or thinks the Yamuna's tributaries, the Chambal and the Betwa, join the Ganga directly.",
      remediation: "The Chambal and the Betwa join the Yamuna, and the Yamuna joins the Ganga at Prayagraj. The Ganga itself begins far upstream, at Devprayag.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Mixes up the Himalayan tributaries of the Ganga and of the Brahmaputra: puts the Subansiri or the Manas in the Ganga system, or the Kosi and the Gandak in the Brahmaputra's.",
      remediation: "The Ghaghara, the Gandak and the Kosi come through Nepal to the Ganga. The Subansiri, the Kameng and the Manas join the Brahmaputra in Assam.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Mixes up the rivers and places of the Bengal delta: calls the Brahmaputra the Padma in Bangladesh, or puts Majuli in the Ganga.",
      remediation: "In Bangladesh the Brahmaputra is the Jamuna and the Ganga is the Padma; they meet, then join the Meghna. Majuli is a river island in the Brahmaputra, in Assam.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 8702930c" },
      stem: t`Which one of the following statements about the Himalayan rivers is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "traits" } },
      options: [
        { key: "A", text: t`All of them, the Indus included, took their courses after the Himalayas rose.`, correct: false, misconceptionId: "C04-M3", value: "after_uplift" },
        { key: "B", text: t`Fed by snow and glaciers as well as by rain, most of them flow all year.`, correct: true, value: "perennial" },
        { key: "C", text: t`Fed mainly by monsoon rain, most of them run nearly dry in the hot season.`, correct: false, misconceptionId: "C04-M1", value: "seasonal" },
        { key: "D", text: t`All of them, the Ganga included, rise in Tibet, beyond the Himalayas.`, correct: false, misconceptionId: "C04-M2", value: "all_tibet" },
      ],
      solution: {
        steps: [
          t`Himalayan rivers are fed by melting snow and glaciers as well as by rain, so most of them are perennial.`,
          t`The Ganga rises within the Himalayas, in Uttarakhand; the Indus and the Brahmaputra rise in Tibet.`,
          t`The Indus is antecedent: it flowed before the Himalayas rose and cut down as they rose.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2021 Apr 0974097f" },
      stem: t`Which one of the following statements about the rivers of the Indus system is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "indus" } },
      options: [
        { key: "A", text: t`The Ravi flows through the Kullu valley.`, correct: false, misconceptionId: "C04-M4", value: "ravi_kullu" },
        { key: "B", text: t`The Indus rises in Ladakh, inside India.`, correct: false, misconceptionId: "C04-M2", value: "indus_ladakh" },
        { key: "C", text: t`The treaty of 1960 gave the Jhelum and the Chenab to India.`, correct: false, misconceptionId: "C04-M5", value: "treaty_west" },
        { key: "D", text: t`The Beas joins the Satluj at Harike, in Punjab.`, correct: true, value: "beas_satluj" },
      ],
      solution: {
        steps: [
          t`The Beas flows through the Kullu valley and joins the Satluj at Harike; the Ravi flows through the Chamba valley.`,
          t`The Indus rises in Tibet, near Lake Mansarovar, and enters India in Ladakh.`,
          t`The Indus Waters Treaty (1960) gave India the eastern rivers, the Ravi, the Beas and the Satluj.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`Below which place is the river first called the Ganga?`,
      verify: { kind: "value", inputs: {}, params: { q: "ganga_name" } },
      options: [
        { key: "A", text: t`Devprayag`, correct: true, value: "devprayag" },
        { key: "B", text: t`Rudraprayag`, correct: false, misconceptionId: "C04-M6", value: "rudraprayag" },
        { key: "C", text: t`Gangotri`, correct: false, misconceptionId: "C04-M7", value: "gangotri" },
        { key: "D", text: t`Prayagraj`, correct: false, misconceptionId: "C04-M8", value: "prayagraj" },
      ],
      solution: {
        steps: [
          t`At Gangotri the headstream is the Bhagirathi; at Rudraprayag the Mandakini joins the Alaknanda.`,
          t`At Devprayag the Bhagirathi meets the Alaknanda, and below it the river is the Ganga.`,
          t`Prayagraj, far downstream, is where the Yamuna joins the Ganga.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2024 Apr 963e9b17" },
      stem: t`Which one of the following statements is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "ganga_trib" } },
      options: [
        { key: "A", text: t`Majuli, the river island, lies in the Ganga in West Bengal.`, correct: false, misconceptionId: "C04-M10", value: "majuli_ganga" },
        { key: "B", text: t`The Chambal and the Betwa join the Ganga directly.`, correct: false, misconceptionId: "C04-M8", value: "chambal_ganga" },
        { key: "C", text: t`The Kosi, a tributary of the Ganga, is known as the sorrow of Bihar.`, correct: true, value: "kosi_sorrow" },
        { key: "D", text: t`The Subansiri and the Manas are tributaries of the Ganga.`, correct: false, misconceptionId: "C04-M9", value: "subansiri_ganga" },
      ],
      solution: {
        steps: [
          t`The Kosi, which floods often and shifts its course, joins the Ganga in Bihar: it is the "sorrow of Bihar".`,
          t`The Chambal and the Betwa join the Yamuna, which then joins the Ganga at Prayagraj.`,
          t`The Subansiri and the Manas are tributaries of the Brahmaputra, and Majuli is an island in the Brahmaputra in Assam.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2024 Sep bbe91112" },
      stem: t`Which one of the following statements about the Brahmaputra is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "brahmaputra" } },
      options: [
        { key: "A", text: t`It rises in Tibet, near Lake Mansarovar, as the Tsangpo.`, correct: true, value: "tsangpo_tibet" },
        { key: "B", text: t`Its source lies in Arunachal Pradesh, inside India.`, correct: false, misconceptionId: "C04-M2", value: "source_arunachal" },
        { key: "C", text: t`In Bangladesh it is called the Padma.`, correct: false, misconceptionId: "C04-M10", value: "padma_bangladesh" },
        { key: "D", text: t`The Kosi and the Gandak are among its tributaries.`, correct: false, misconceptionId: "C04-M9", value: "kosi_gandak" },
      ],
      solution: {
        steps: [
          t`The Brahmaputra rises in Tibet, near Lake Mansarovar, and flows east as the Tsangpo; it enters Arunachal Pradesh as the Dihang.`,
          t`In Bangladesh it is the Jamuna; the Padma is the Ganga's main stream there.`,
          t`The Kosi and the Gandak are tributaries of the Ganga, not of the Brahmaputra.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs of a place and what happens there is correctly matched?`,
      verify: { kind: "value", inputs: {}, params: { q: "places" } },
      options: [
        { key: "A", text: t`Rudraprayag : the Bhagirathi joins the Alaknanda`, correct: false, misconceptionId: "C04-M6", value: "rudraprayag_bhagirathi" },
        { key: "B", text: t`Harike : the Ravi joins the Satluj`, correct: false, misconceptionId: "C04-M4", value: "harike_ravi" },
        { key: "C", text: t`Gaumukh : the river takes the name Ganga`, correct: false, misconceptionId: "C04-M7", value: "gaumukh_ganga" },
        { key: "D", text: t`Farakka : the Hooghly branches off`, correct: true, value: "farakka_hooghly" },
      ],
      solution: {
        steps: [
          t`At Farakka the Ganga divides, and its distributary, the Bhagirathi–Hooghly, flows south past Kolkata.`,
          t`The Bhagirathi joins the Alaknanda at Devprayag, not at Rudraprayag; at Gaumukh the stream is still the Bhagirathi.`,
          t`At Harike it is the Beas that joins the Satluj; the Ravi joins the Chenab.`,
        ],
      },
    },
  ],
};
