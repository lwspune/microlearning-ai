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
/** A river in another tone (muted for context, bad for the west-flowing pair). */
const toned = (name: River, tone: Tone, step?: number): FigureElement[] => river(name, step).map((el) => ({ ...el, tone }));
const range = (pts: [number, number][], step?: number, tone: Tone = "good"): FigureElement => ({
  kind: "curve",
  points: pts.map(([lon, lat]) => geo(lon, lat)),
  tone,
  ...(step && { step }),
});

// Coordinates (decimal degrees, looked up). Western Ghats crest as in C03: near the Tapi 73.85E 21.0N, Kalsubai
// 73.711E 19.601N, Mahabaleshwar 73.656E 17.924N, Amboli 74.0E 15.96N, Kudremukh 75.27E 13.13N, Doda Betta 76.736E
// 11.401N, Anai Mudi 77.064E 10.17N, Agasthyamalai 77.25E 8.62N.
// Towns and features: Amarkantak 81.75E 22.67N, Jabalpur 79.95E 23.18N, Bhopal (on the Vindhya) 77.41E 23.26N,
// Pachmarhi (on the Satpura) 78.43E 22.47N, Sardar Sarovar dam 73.75E 21.83N, Bharuch 72.98E 21.70N, Multai 78.25E
// 21.77N, Surat 72.83E 21.17N, Ajanta 75.70E 20.55N, Trimbakeshwar 73.53E 19.93N, Rajahmundry 81.78E 17.0N, Sihawa
// (the Mahanadi's source) 81.91E 20.11N, Hirakud dam 83.87E 21.52N, Mahabaleshwar 73.66E 17.92N, Vijayawada 80.65E
// 16.51N, Talakaveri 75.488E 12.385N, Krishna Raja Sagara dam 76.574E 12.424N, Sivasamudram falls 77.17E 12.30N,
// Mettur dam 77.81E 11.80N. Lakes: Wular 74.60E 34.36N, Sambhar 75.10E 26.95N, Loktak 93.82E
// 24.55N, Chilika 85.32E 19.72N, Kolleru 81.20E 16.62N, Pulicat 80.18E 13.55N, Vembanad 76.40E 9.60N.
// River labels sit on a vertex of the river's own course (Natural Earth): the Narmada at Narmadapuram, the Tapi at
// Bhusawal or Burhanpur, the Godavari at Nanded, the Mahanadi at Sambalpur, the Krishna near Srisailam, the Bhima at
// Pandharpur, the Tungabhadra at Harihar, the Wainganga at Bhandara, the Indravati at Jagdalpur, the Kaveri at
// Tiruchirappalli, the Mahi near its source in Madhya Pradesh. Natural Earth's Mahanadi starts west of Sihawa, so Sihawa is not marked.
const WESTERN_GHATS: [number, number][] = [
  [73.85, 21.0], [73.711, 19.601], [73.656, 17.924], [74.0, 15.96], [75.27, 13.13], [76.736, 11.401], [77.064, 10.17], [77.25, 8.62],
];
const TROPIC = 23.433;

/** NCERT Class 9 ch. 3: the Western Ghats divide the east-flowing rivers from the west-flowing ones. */
const divideMap: Figure = indiaFigure(
  "A map of peninsular India: the Western Ghats run close to the west coast; east of them the Mahanadi, Godavari, Krishna and Kaveri flow east to the Bay of Bengal; the Narmada and the Tapi flow west to the Arabian Sea",
  [
    range(WESTERN_GHATS, 1),
    note(74.85, 13.9, "Western Ghats", "w", 1, "good"),
    ...river("Mahanadi", 2),
    ...river("Godavari", 2),
    ...river("Krishna", 2),
    ...river("Kaveri", 2),
    note(83.98, 21.432, "Mahanadi", "n", 2),
    note(77.38, 19.156, "Godavari", "s", 2),
    note(78.898, 16.143, "Krishna", "s", 2),
    note(78.677, 10.869, "Kaveri", "s", 2),
    note(86.3, 15.5, "Bay of Bengal", "n", 2, "muted"),
    note(70.6, 15.5, "Arabian Sea", "n", 4, "muted"),
    ...toned("Narmada", "bad", 5),
    ...toned("Tapi", "bad", 5),
    note(77.762, 22.775, "Narmada", "n", 5, "bad"),
    note(75.868, 21.061, "Tapi", "s", 5, "bad"),
  ],
  { lon: [68.5, 89], lat: [8, 24.5] },
);

/** NCERT Class 9 and 11: the Narmada between the Vindhya and the Satpura, the Tapi south of the Satpura. */
const narmadaMap: Figure = indiaFigure(
  "A map of central India: the Narmada rises at Amarkantak and flows west between the Vindhya range to the north and the Satpura range to the south, past Jabalpur and the Sardar Sarovar dam, to its estuary at Bharuch; the Tapi rises at Multai and flows west, south of the Satpura and north of the Ajanta hills, to the sea at Surat",
  [
    ...river("Narmada", 1),
    place(81.75, 22.67, "Amarkantak", "s", 1),
    note(77.762, 22.775, "Narmada", "s", 1),
    note(77.41, 23.4, "Vindhya", "n", 2, "muted"),
    note(76.5, 21.55, "Satpura", "n", 2, "muted"),
    place(79.95, 23.18, "Jabalpur", "n", 3, "good"),
    place(73.75, 21.83, "Sardar Sarovar", "nw", 4),
    place(72.98, 21.70, "Bharuch", "w", 4),
    ...river("Tapi", 5),
    place(78.25, 21.77, "Multai", "e", 5),
    note(76.344, 21.4, "Tapi", "s", 5),
    note(75.7, 20.55, "Ajanta", "s", 6, "muted"),
    place(72.83, 21.17, "Surat", "w", 6),
  ],
  { lon: [70.3, 82.6], lat: [19.9, 24.2] },
);

/** The Godavari with two of its big tributaries, and the Mahanadi with the Hirakud dam. */
const godavariMap: Figure = indiaFigure(
  "A map of the Godavari rising at Trimbakeshwar and flowing south-east, joined by the Wainganga and the Indravati, to its delta below Rajahmundry; to the north-east, the Mahanadi flows past the Hirakud dam to its delta on the Bay of Bengal",
  [
    ...river("Godavari", 1),
    place(73.53, 19.93, "Trimbakeshwar", "n", 1),
    note(77.38, 19.156, "Godavari", "s", 1),
    ...river("Wainganga", 3),
    ...river("Indravati", 3),
    note(79.599, 21.105, "Wainganga", "w", 3),
    note(82.048, 19.104, "Indravati", "n", 3),
    place(81.78, 17.0, "Rajahmundry", "w", 4),
    note(85.5, 17.4, "Bay of Bengal", "n", 4, "muted"),
    ...river("Mahanadi", 6),
    place(83.87, 21.52, "Hirakud", "n", 6, "good"),
    note(85.865, 20.446, "Mahanadi", "s", 6),
  ],
  { lon: [72.8, 87.6], lat: [15.9, 23.0] },
);

/** The Krishna from Mahabaleshwar to its delta, with the Bhima and the Tungabhadra. */
const krishnaMap: Figure = indiaFigure(
  "A map of the Krishna rising near Mahabaleshwar in the Western Ghats and flowing east, joined by the Bhima and the Tungabhadra, to its delta below Vijayawada on the Bay of Bengal",
  [
    ...river("Krishna", 1),
    place(73.66, 17.92, "Mahabaleshwar", "w", 1),
    note(78.898, 16.143, "Krishna", "n", 1),
    ...river("Bhima", 3),
    ...river("Tungabhadra", 3),
    note(75.362, 17.68, "Bhima", "ne", 3),
    note(75.807, 14.513, "Tungabhadra", "e", 3),
    place(80.65, 16.51, "Vijayawada", "n", 5),
    note(81.3, 14.6, "Bay of Bengal", "n", 5, "muted"),
  ],
  { lon: [70.0, 82.6], lat: [13.0, 19.6] },
);

/** The Kaveri from Talakaveri to its delta, with its dams and falls. */
const kaveriMap: Figure = indiaFigure(
  "A map of the Kaveri rising at Talakaveri, flowing east past the Krishna Raja Sagara dam and the Sivasamudram falls, south-east past the Mettur dam, and on to its delta on the Bay of Bengal",
  [
    ...river("Kaveri", 1),
    place(75.488, 12.385, "Talakaveri", "n", 1),
    place(76.574, 12.424, "KRS dam", "ne", 3),
    place(77.81, 11.80, "Mettur", "e", 3),
    place(77.17, 12.30, "Sivasamudram", "sw", 4, "good"),
    note(78.677, 10.869, "Kaveri", "s", 1),
    note(80.6, 11.6, "Bay of Bengal", "n", 6, "muted"),
  ],
  { lon: [74.6, 81.2], lat: [9.6, 13.2] },
);

/** The Mahi's loop north across the Tropic of Cancer and back. */
const mahiMap: Figure = indiaFigure(
  "A map of Gujarat and southern Rajasthan: the Mahi flows north into Rajasthan, loops west and south across the Tropic of Cancer a second time, and reaches the Gulf of Khambhat",
  [
    { kind: "segment", from: geo(71.0, TROPIC), to: geo(76.2, TROPIC), dashed: true, tone: "muted", step: 2 },
    note(72.3, TROPIC, "Tropic of Cancer", "n", 2, "muted"),
    ...river("Mahi", 1),
    note(74.97, 22.73, "Mahi", "e", 1),
    note(72.35, 21.75, "Gulf of Khambhat", "n", 1, "muted"),
    note(72.6, 22.9, "Gujarat", "n", 1, "muted"),
    note(74.2, 24.2, "Rajasthan", "n", 2, "muted"),
  ],
  { lon: [71.0, 76.2], lat: [21.2, 24.6] },
);

/** NCERT Class 9 ch. 3: India's main lakes. */
const lakesMap: Figure = indiaFigure(
  "A map of India marking its main lakes: Wular in Kashmir, Sambhar in Rajasthan, Loktak in Manipur, Chilika in Odisha, Pulicat on the Andhra Pradesh–Tamil Nadu border, Kolleru on the Andhra Pradesh coast, and Vembanad in Kerala",
  [
    place(74.6, 34.36, "Wular", "e", 1),
    place(75.1, 26.95, "Sambhar", "w", 2, "bad"),
    place(93.82, 24.55, "Loktak", "s", 3),
    place(85.32, 19.72, "Chilika", "e", 4, "bad"),
    place(80.18, 13.55, "Pulicat", "e", 4, "bad"),
    place(81.2, 16.62, "Kolleru", "e", 5),
    place(76.4, 9.6, "Vembanad", "w", 5, "bad"),
  ],
);

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`On the Amarkantak plateau in Madhya Pradesh, two rivers rise only a few kilometres apart. One reaches the Arabian Sea; the other's water ends up in the Bay of Bengal. How?`,
    reveal: t`The Narmada flows west, along a rift valley between the Vindhya and the Satpura, to the Arabian Sea. The Son flows north to the Ganga, which carries its water east to the Bay of Bengal.`,
  },
  explanation: {
    intuition: [
      t`Most large Peninsular rivers rise in the Western Ghats and cross the plateau east to the Bay of Bengal.`,
      t`Near the sea they slow down, drop their silt and build **deltas**.`,
      t`Two big rivers, the Narmada and the Tapi, flow the other way: west, to the Arabian Sea.`,
      t`They follow long troughs in the rock, and their mouths are **estuaries**, not deltas.`,
      t`Fed mostly by monsoon rain, most Peninsular rivers shrink in the dry season; the Kaveri, fed by both monsoons, shrinks less.`,
      t`India's lakes range from freshwater Wular in Kashmir to salty Sambhar in Rajasthan and the lagoon of Chilika on the coast.`,
    ],
    formal: [
      {
        title: "The water divide",
        points: [
          t`The **Western Ghats**, running close to the west coast, form the main **water divide** of the Peninsula.`,
          t`Most large Peninsular rivers, the Mahanadi, Godavari, Krishna and Kaveri, flow east to the Bay of Bengal.`,
          t`They flow east because the plateau is higher in the west and slopes gently down to the east.`,
          t`West of the Ghats, many short, swift streams rush down to the Arabian Sea.`,
          t`The Narmada and the Tapi are the largest rivers flowing west; both end in **estuaries**, not deltas.`,
          t`Peninsular basins are smaller than the Himalayan ones, and most of their water comes from monsoon rain.`,
        ],
        figure: divideMap,
      },
      {
        title: "Deltas, estuaries and rift valleys",
        points: [
          t`A **delta** is a low, fan-shaped plain of silt that a river builds at its mouth, splitting into many branches.`,
          t`The Mahanadi, Godavari, Krishna and Kaveri build large deltas on the gently sloping east coast.`,
          t`An **estuary** is a wide, funnel-shaped river mouth where fresh water meets the sea and the tides carry silt away.`,
          t`A **fault** is a crack in the Earth's crust along which blocks of rock have moved.`,
          t`A **rift valley** is a long trough where a block of land has sunk between two faults.`,
          t`The Narmada and the Tapi follow rift valleys that slope west, against the plateau's general slope to the east.`,
        ],
      },
      {
        title: "The Narmada and the Tapi",
        points: [
          t`The **Narmada**, the longest west-flowing river of the Peninsula, rises on the Amarkantak plateau in Madhya Pradesh.`,
          t`It flows west in a rift valley, with the **Vindhya** range to its north and the **Satpura** range to its south.`,
          t`Near Jabalpur it cuts a deep gorge through the **Marble Rocks** and plunges over the **Dhuandhar Falls**.`,
          t`The **Sardar Sarovar** dam, in Gujarat, is built on it; it meets the sea west of Bharuch in a wide estuary.`,
          t`The **Tapi** rises at Multai, in the Betul district of Madhya Pradesh, and flows west in a rift valley parallel to the Narmada.`,
          t`Much shorter than the Narmada, it runs between the Satpura range and the Ajanta hills and meets the sea near Surat.`,
        ],
        figure: narmadaMap,
      },
      {
        title: "Other west-flowing rivers",
        points: [
          t`The **Sabarmati** and the **Mahi** flow through Gujarat to the Gulf of Khambhat.`,
          t`The Mahi loops north into Rajasthan and back, so it crosses the Tropic of Cancer twice.`,
          t`The **Luni**, west of the Aravalli, is seasonal and ends in the marshes of the Rann of Kachchh, not the open sea.`,
          t`From the Western Ghats, short, swift rivers run west to the Arabian Sea; they build no deltas.`,
          t`The **Sharavati**, in Karnataka, plunges over the **Jog Falls** (Gersoppa Falls) on its way to the sea.`,
          t`In Kerala, short rivers such as the **Periyar** and the **Bharathapuzha** flow west to the Arabian Sea.`,
        ],
        figure: mahiMap,
      },
      {
        title: "The Godavari and the Mahanadi",
        points: [
          t`The **Godavari** rises at Trimbakeshwar, near Nashik, on the slopes of the Western Ghats in Maharashtra.`,
          t`It is the largest Peninsular river: about 1,500 km long, with the largest basin of any Peninsular river.`,
          t`Its tributaries include the Purna, Manjra, Penganga, Wardha, **Wainganga** and **Indravati**.`,
          t`It builds a large delta on the Bay of Bengal below Rajahmundry.`,
          t`For its length and the area it drains, it is called the **Dakshin Ganga** (the Ganga of the south).`,
          t`The **Mahanadi** rises near Sihawa in Chhattisgarh, flows through Odisha past the **Hirakud** dam, and builds a delta.`,
        ],
        figure: godavariMap,
      },
      {
        title: "The Krishna",
        points: [
          t`The **Krishna** rises from a spring near Mahabaleshwar, in the Western Ghats of Maharashtra.`,
          t`About 1,400 km long, it is the second largest east-flowing Peninsular river.`,
          t`Its main tributaries are the **Bhima**, from Maharashtra, and the **Tungabhadra**, from Karnataka.`,
          t`The Koyna and the Ghataprabha join it from the Western Ghats; the Musi flows past Hyderabad to join it.`,
          t`It builds a delta on the Bay of Bengal below Vijayawada.`,
        ],
        figure: krishnaMap,
      },
      {
        title: "The Kaveri",
        points: [
          t`The **Kaveri** rises at Talakaveri, in the Brahmagiri hills of Kodagu district, Karnataka.`,
          t`Its main tributaries are the Hemavati, Kabini, Bhavani and Amaravati.`,
          t`Its dams include the **Krishna Raja Sagara** (KRS), near Mysuru in Karnataka, and **Mettur**, in Tamil Nadu.`,
          t`At **Sivasamudram**, in Karnataka, it drops over waterfalls whose water makes hydroelectricity.`,
          t`Its upper basin gets south-west monsoon rain in summer; its lower basin gets north-east monsoon rain in winter.`,
          t`So it flows all year, with less change in flow than other Peninsular rivers, and builds a delta in Tamil Nadu.`,
        ],
        figure: kaveriMap,
      },
      {
        title: "Kinds of lakes",
        points: [
          t`A **lake** is a large body of water in a hollow of the land; most hold water all year, some only after the rains.`,
          t`Water flows out of most **freshwater** lakes; where it has no outlet and evaporates, it leaves a **salt lake**.`,
          t`**Natural** lakes are made by glaciers, earth movements, rivers, the sea or a meteorite; **artificial** lakes form behind dams.`,
          t`A meandering river can cut through the neck of a loop; the loop left behind is an **oxbow lake**.`,
          t`Spits and bars of sand cut off stretches of coast as **lagoons**: shallow lakes beside the sea.`,
          t`**Lonar**, in Maharashtra, fills a crater left by a meteorite.`,
        ],
      },
      {
        title: "India's main lakes",
        points: [
          t`**Wular**, in Kashmir, is India's largest freshwater lake; it was formed by tectonic activity, and the Jhelum flows through it.`,
          t`**Sambhar**, in Rajasthan, is a salt lake in a region of inland drainage; salt is made from its water.`,
          t`**Loktak**, in Manipur, has floating islands of plants and soil called **phumdis**; on them lies the Keibul Lamjao National Park.`,
          t`**Chilika** (Odisha) and **Pulicat** (on the Andhra Pradesh–Tamil Nadu border) are lagoons; the barrier island of Sriharikota lies between Pulicat and the sea.`,
          t`**Kolleru**, a freshwater lake between the Godavari and Krishna deltas, is listed with the lagoons by NCERT; **Vembanad**, in Kerala, is a long lagoon.`,
          t`Most of India's freshwater lakes, such as the Dal at Srinagar, lie in the Himalayan region; most of these were formed by glaciers.`,
        ],
        figure: lakesMap,
      },
    ],
    worked: {
      prompt: t`Rain falls on the Western Ghats at Mahabaleshwar. Some runs down the western slope, some down the eastern. Where does each part reach the sea, and what does each river build at its mouth?`,
      steps: [
        t`The Western Ghats are the water divide: rain on either side goes to a different sea.`,
        t`On the western slope, short, swift streams carry it quickly down to the Arabian Sea; they build no deltas.`,
        t`On the eastern slope it joins the Krishna, which rises near Mahabaleshwar and flows east, the way the plateau slopes.`,
        t`The Krishna gathers the Bhima and the Tungabhadra, crosses the plateau and builds a delta below Vijayawada.`,
      ],
      answer: t`Western-slope water reaches the Arabian Sea by short streams that build no delta; eastern-slope water goes down the Krishna to the Bay of Bengal, where the Krishna builds a delta.`,
    },
    visualSpec: t`A tilted block of the Peninsula on which the student pours water along the Western Ghats and watches it run east to the deltas, while two sunken troughs carry the Narmada and the Tapi west to their estuaries; a lakes layer then marks each lake as fresh, salt or lagoon.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Thinks the Peninsular plateau slopes down to the west, so westward flow is the plateau's normal pattern: most of its rivers, the Narmada among them, run to the Arabian Sea.",
      remediation: "The plateau is higher in the west and slopes east, so most big rivers flow to the Bay of Bengal. The Narmada and the Tapi flow west only because they follow west-sloping rift valleys.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C05-M2",
      mistake: "Mixes up deltas and estuaries: thinks the Narmada and the Tapi build deltas, or that east-flowing rivers such as the Mahanadi end in estuaries.",
      remediation: "The Mahanadi, Godavari, Krishna and Kaveri build deltas on the gently sloping east coast. The Narmada and the Tapi end in estuaries, wide mouths where the tides carry the silt away.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Swaps the Narmada and the Tapi: gives the Narmada the Tapi's source at Multai, or the Tapi the Narmada's Dhuandhar Falls near Jabalpur.",
      remediation: "The Narmada rises at Amarkantak and flows between the Vindhya and the Satpura, past the Marble Rocks and the Dhuandhar Falls near Jabalpur. The Tapi rises at Multai, in Betul district, and flows south of the Satpura.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Mixes up where the east-flowing rivers rise: swaps the Godavari's source (Trimbakeshwar, near Nashik) with the Krishna's (Mahabaleshwar), puts the Kaveri's near Nashik, or puts their sources in the Eastern Ghats.",
      remediation: "The Godavari rises at Trimbakeshwar near Nashik, the Krishna near Mahabaleshwar and the Kaveri at Talakaveri in Kodagu, all in the Western Ghats.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Puts a tributary in the wrong Peninsular river system: the Bhima or the Tungabhadra in the Godavari's, or the Indravati or the Wainganga in the Kaveri's.",
      remediation: "The Bhima and the Tungabhadra join the Krishna; the Wainganga, the Indravati and the Manjra join the Godavari; the Kabini, Hemavati, Bhavani and Amaravati join the Kaveri.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Mixes up which river a dam or waterfall is on: puts the Krishna Raja Sagara dam on the Krishna because of its name, the Hirakud dam on the Godavari, or the Jog Falls on the Kaveri.",
      remediation: "The Krishna Raja Sagara dam, named after a Maharaja of Mysore, is on the Kaveri. The Hirakud dam is on the Mahanadi, and the Jog Falls are on the Sharavati.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Gives the Peninsular rivers the Himalayan rivers' traits: thinks they are fed by snow and so flow all year.",
      remediation: "Peninsular rivers are fed by rain, not by snow, so most of them shrink in the dry season. The Kaveri flows all year because it gets rain from both monsoons.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Mixes up freshwater and salt lakes: thinks Sambhar is a freshwater lake.",
      remediation: "Sambhar lies in a region of inland drainage in Rajasthan; its water has no outlet and evaporates, so it is a salt lake, and salt is made from it. Wular and Loktak are freshwater lakes.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Mixes up how lakes formed: thinks the Wular was carved out by a glacier, like many Himalayan lakes.",
      remediation: "Most Himalayan freshwater lakes were formed by glaciers, but the Wular was formed by tectonic activity (earth movements). Lonar fills a meteorite crater; Chilika and Pulicat are lagoons.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Puts a lake in the wrong state or on the wrong coast: Vembanad in Tamil Nadu, Kolleru in Kerala, or Loktak outside Manipur.",
      remediation: "Vembanad is a lagoon in Kerala, on the west coast. Kolleru lies in Andhra Pradesh, between the Godavari and Krishna deltas, and Loktak is in Manipur.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice efdaac72" },
      stem: t`Which one of the following statements about the Narmada is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "narmada" } },
      options: [
        { key: "A", text: t`It builds a large delta where it meets the Arabian Sea.`, correct: false, misconceptionId: "C05-M2", value: "narmada_delta" },
        { key: "B", text: t`It flows in a rift valley between the Vindhya and the Satpura.`, correct: true, value: "rift_vindhya_satpura" },
        { key: "C", text: t`It rises at Multai, in the Betul district of Madhya Pradesh.`, correct: false, misconceptionId: "C05-M3", value: "narmada_multai" },
        { key: "D", text: t`The plateau's westward slope carries it to the Arabian Sea.`, correct: false, misconceptionId: "C05-M1", value: "plateau_west" },
      ],
      solution: {
        steps: [
          t`The Narmada rises at Amarkantak and flows west in a rift valley, with the Vindhya to its north and the Satpura to its south.`,
          t`The plateau as a whole slopes east; the Narmada flows west only because its rift valley slopes west.`,
          t`It ends in an estuary west of Bharuch, not a delta; Multai is the Tapi's source.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 62700e56" },
      stem: t`Which one of the following statements about the Peninsular rivers is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "divide" } },
      options: [
        { key: "A", text: t`The Godavari, the Krishna and the Kaveri rise in the Eastern Ghats.`, correct: false, misconceptionId: "C05-M4", value: "rise_eastern_ghats" },
        { key: "B", text: t`The plateau slopes west, so most of its rivers reach the Arabian Sea.`, correct: false, misconceptionId: "C05-M1", value: "most_flow_west" },
        { key: "C", text: t`Fed by snow on the Western Ghats, most of them flow all year.`, correct: false, misconceptionId: "C05-M7", value: "snow_fed" },
        { key: "D", text: t`The Western Ghats form the main water divide of the Peninsula.`, correct: true, value: "western_ghats_divide" },
      ],
      solution: {
        steps: [
          t`The Western Ghats are the Peninsula's main water divide; the Godavari, Krishna and Kaveri rise on them.`,
          t`The plateau slopes east, so these rivers flow to the Bay of Bengal.`,
          t`Peninsular rivers are fed by rain, not snow, so most of them shrink in the dry season.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 22cf3f4e" },
      stem: t`Which one of the following statements about the Godavari is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "godavari" } },
      options: [
        { key: "A", text: t`Called the Dakshin Ganga, it is the largest Peninsular river.`, correct: true, value: "dakshin_ganga" },
        { key: "B", text: t`It rises near Mahabaleshwar, in the Western Ghats.`, correct: false, misconceptionId: "C05-M4", value: "godavari_mahabaleshwar" },
        { key: "C", text: t`The Bhima and the Tungabhadra are among its tributaries.`, correct: false, misconceptionId: "C05-M5", value: "bhima_godavari" },
        { key: "D", text: t`The Hirakud dam is built across it, in Odisha.`, correct: false, misconceptionId: "C05-M6", value: "hirakud_godavari" },
      ],
      solution: {
        steps: [
          t`The Godavari, the largest Peninsular river, is called the Dakshin Ganga; it rises at Trimbakeshwar, near Nashik.`,
          t`Mahabaleshwar is the Krishna's source, and the Bhima and the Tungabhadra are the Krishna's tributaries.`,
          t`The Hirakud dam is on the Mahanadi, in Odisha.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2018 Apr 3e1d53e7" },
      stem: t`Which one of the following statements about the Kaveri is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "kaveri" } },
      options: [
        { key: "A", text: t`It drops over the Jog Falls, in the Western Ghats.`, correct: false, misconceptionId: "C05-M6", value: "jog_kaveri" },
        { key: "B", text: t`The Indravati and the Wainganga are among its tributaries.`, correct: false, misconceptionId: "C05-M5", value: "indravati_kaveri" },
        { key: "C", text: t`Both monsoons bring it rain, so it flows all year.`, correct: true, value: "both_monsoons" },
        { key: "D", text: t`It rises at Trimbakeshwar, near Nashik in Maharashtra.`, correct: false, misconceptionId: "C05-M4", value: "kaveri_trimbak" },
      ],
      solution: {
        steps: [
          t`The Kaveri's upper basin gets south-west monsoon rain and its lower basin north-east monsoon rain, so it flows all year.`,
          t`It rises at Talakaveri, in Kodagu; Trimbakeshwar is the Godavari's source, and the Indravati and the Wainganga join the Godavari.`,
          t`The Jog Falls are on the Sharavati, a west-flowing river of Karnataka.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2020 Apr 047cbf0f" },
      stem: t`Which one of the following pairs of a river and a feature on it is correctly matched?`,
      verify: { kind: "value", inputs: {}, params: { q: "features" } },
      options: [
        { key: "A", text: t`Krishna : the Krishna Raja Sagara dam`, correct: false, misconceptionId: "C05-M6", value: "krishna_krs" },
        { key: "B", text: t`Narmada : the Marble Rocks gorge`, correct: true, value: "narmada_marble" },
        { key: "C", text: t`Tapi : the Dhuandhar Falls`, correct: false, misconceptionId: "C05-M3", value: "tapi_dhuandhar" },
        { key: "D", text: t`Mahanadi : a wide estuary at its mouth`, correct: false, misconceptionId: "C05-M2", value: "mahanadi_estuary" },
      ],
      solution: {
        steps: [
          t`Near Jabalpur the Narmada cuts a gorge through the Marble Rocks and drops over the Dhuandhar Falls.`,
          t`The Krishna Raja Sagara dam, near Mysuru, is on the Kaveri, not the Krishna.`,
          t`The Mahanadi builds a delta in Odisha; it is the Narmada and the Tapi that end in estuaries.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2019 Sep 5500fa49" },
      stem: t`Which one of the following statements about India's lakes is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "lakes" } },
      options: [
        { key: "A", text: t`Sambhar, in Rajasthan, is a freshwater lake.`, correct: false, misconceptionId: "C05-M8", value: "sambhar_fresh" },
        { key: "B", text: t`Vembanad, a long lagoon, lies in Tamil Nadu.`, correct: false, misconceptionId: "C05-M10", value: "vembanad_tn" },
        { key: "C", text: t`Wular, in Kashmir, was carved out by a glacier.`, correct: false, misconceptionId: "C05-M9", value: "wular_glacier" },
        { key: "D", text: t`Loktak, in Manipur, has floating islands called phumdis.`, correct: true, value: "loktak_phumdis" },
      ],
      solution: {
        steps: [
          t`Loktak, in Manipur, has floating mats of plants and soil called phumdis.`,
          t`Sambhar is a salt lake, and the Wular was formed by tectonic activity, not by a glacier.`,
          t`Vembanad is a lagoon in Kerala, on the west coast.`,
        ],
      },
    },
  ],
};
