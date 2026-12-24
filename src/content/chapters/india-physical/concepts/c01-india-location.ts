import { geo, indiaFigure } from "../../../../figures/maps/india.ts";
import type { Concept, Figure, FigureElement } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];
const name = (lon: number, lat: number, label: string, step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label",
  at: geo(lon, lat),
  label,
  labelAt: "n",
  tone,
  ...(step && { step }),
});
const place = (lon: number, lat: number, label: string, labelAt: FigureElement["labelAt"], step?: number): FigureElement => ({
  kind: "point",
  at: geo(lon, lat),
  label,
  labelAt,
  ...(step && { step }),
});
const parallel = (lat: number, step?: number, tone: Tone = "muted", dashed = true): FigureElement => ({
  kind: "line",
  through: [geo(60, lat), geo(100, lat)],
  dashed,
  tone,
  ...(step && { step }),
});
const meridian = (lon: number, step?: number, tone: Tone = "muted", dashed = true): FigureElement => ({
  kind: "line",
  through: [geo(lon, 0), geo(lon, 40)],
  dashed,
  tone,
  ...(step && { step }),
});
const note = (lon: number, lat: number, label: string, labelAt: FigureElement["labelAt"], step?: number, tone: Tone = "accent"): FigureElement => ({
  kind: "label",
  at: geo(lon, lat),
  label,
  labelAt,
  tone,
  ...(step && { step }),
});

// Coordinates: the book's extent (8°4′N–37°6′N, 68°7′E–97°25′E), the Tropic of Cancer at about 23°26′N,
// Kanyakumari 8.088°N 77.539°E, Indira Point 6.753°N 93.827°E, Mirzapur 25.146°N 82.569°E.
const TROPIC = 23.433;

/** NCERT Class 9 Fig. 1.2: the mainland's extent, the Tropic of Cancer and the two southern tips, one step per point. */
const extentMap: Figure = indiaFigure(
  "A map of India with dashed lines at latitudes 8°4′N and 37°6′N and longitudes 68°7′E and 97°25′E boxing in the mainland, the Tropic of Cancer across its middle, Kanyakumari at the mainland's southern tip and Indira Point on Great Nicobar further south",
  [
    parallel(8.067, 1),
    parallel(37.1, 1),
    note(86, 8.067, "8°4′N", "n", 1),
    note(86, 37.1, "37°6′N", "s", 1),
    meridian(68.117, 2),
    meridian(97.417, 2),
    note(68.117, 12, "68°7′E", "e", 2),
    note(97.417, 12, "97°25′E", "w", 2),
    parallel(TROPIC, 4, "good", false),
    note(76, TROPIC, "Tropic of Cancer", "n", 4, "good"),
    place(77.539, 8.088, "Kanyakumari", "w", 6),
    place(93.827, 6.753, "Indira Point", "w", 6),
  ],
  { lon: [66.5, 99], lat: [5.5, 38.5] },
);

/** The eight states on the Tropic of Cancer, west to east, and the two that lie north of it. */
const tropicMap: Figure = indiaFigure(
  "A map of central India with the Tropic of Cancer running west to east through Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand and West Bengal, then through Bangladesh to Tripura and Mizoram; Uttar Pradesh and Bihar lie north of the line",
  [
    parallel(TROPIC, 1, "good", false),
    name(71.0, 21.5, "Gujarat", 1),
    name(73.0, 25.8, "Rajasthan", 1),
    name(78.0, 24.3, "Madhya Pradesh", 1),
    name(80.9, 21.6, "Chhattisgarh", 1),
    name(85.3, 24.2, "Jharkhand", 2),
    place(87.3, 22.8, "West Bengal", "s", 2),
    place(91.75, 23.95, "Tripura", "n", 3),
    place(92.8, 22.4, "Mizoram", "s", 3),
    name(79.5, 27.0, "Uttar Pradesh", 4, "bad"),
    name(85.8, 26.0, "Bihar", 4, "bad"),
  ],
  { lon: [67, 95.5], lat: [19.8, 28.5] },
);

/** Sunrise sweeps west across 30° of longitude; IST is set at 82°30′E, through Mirzapur. */
const timeMap: Figure = indiaFigure(
  "A map of India with an arrow running from east to west to show sunrise moving west, dashed lines at India's extreme longitudes 68°7′E and 97°25′E, and the standard meridian 82°30′E passing through Mirzapur in Uttar Pradesh",
  [
    { kind: "vector", from: geo(96, 16), to: geo(70, 16), tone: "good", step: 1 },
    note(88.5, 16, "sunrise moves west", "n", 1, "good"),
    meridian(68.117, 3),
    meridian(97.417, 3),
    note(68.117, 12, "68°7′E", "e", 3, "muted"),
    note(97.417, 12, "97°25′E", "w", 3, "muted"),
    meridian(82.5, 4, "accent", false),
    note(82.5, 34.5, "82°30′E", "e", 4),
    place(82.569, 25.146, "Mirzapur", "e", 4),
  ],
  { lon: [66.5, 99], lat: [5.5, 38.5] },
);

/** NCERT Class 9 Fig. 1.1/1.2: India's neighbours, by land and across the sea, one group per point. */
const neighboursMap: Figure = indiaFigure(
  "A map of India and its neighbours: Pakistan and Afghanistan to the north-west, China, Nepal and Bhutan to the north, Bangladesh and Myanmar to the east, and the island countries Sri Lanka and the Maldives to the south",
  [
    name(68.6, 27.0, "Pakistan", 1, "accent"),
    name(68.9, 34.2, "Afghanistan", 1, "accent"),
    name(85.0, 32.0, "China", 2, "accent"),
    name(84.0, 27.9, "Nepal", 2, "accent"),
    name(90.4, 27.4, "Bhutan", 2, "accent"),
    name(90.2, 23.5, "Bangladesh", 3, "accent"),
    name(95.8, 21.1, "Myanmar", 3, "accent"),
    name(80.7, 7.2, "Sri Lanka", 4, "accent"),
    name(73.2, 5.9, "Maldives", 4, "accent"),
  ],
  { lon: [66, 99], lat: [5.5, 38] },
);

/** The waters between India and Sri Lanka, north to south. */
/** The worked example: Kolkata lies east of the standard meridian. */
const kolkataMap: Figure = indiaFigure(
  "A map of India with the standard meridian 82°30′E and Kolkata at about 88°22′E, east of it",
  [
    meridian(82.5, 1, "accent", false),
    note(82.5, 34.5, "82°30′E", "e", 1),
    place(88.364, 22.573, "Kolkata", "e", 2),
  ],
  { lon: [66.5, 99], lat: [5.5, 38.5] },
);

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Mainland India measures about 3,214 km from north to south, but only about 2,933 km from east to west. Yet its spans in degrees, north–south and east–west, are almost equal. Why?`,
    reveal: t`A degree of latitude is about 111 km everywhere. A degree of longitude shrinks away from the Equator: at India's latitudes it is about 100 km. So the same number of degrees covers fewer km east to west.`,
  },
  explanation: {
    intuition: [
      t`A place's **latitude** is its distance in degrees north or south of the Equator; its **longitude**, east or west of Greenwich.`,
      t`India lies wholly in the Northern Hemisphere, north of the Equator.`,
      t`Its mainland stretches from Kashmir in the north to Kanyakumari in the south.`,
      t`It stretches from Gujarat in the west to Arunachal Pradesh in the east.`,
      t`The Tropic of Cancer crosses its middle, so its south lies in the tropics and its north lies outside them.`,
      t`It has land neighbours to the north-west, north and east, and island neighbours across the sea to the south.`,
    ],
    formal: [
      {
        title: "Latitudes and longitudes",
        points: [
          t`Mainland India lies between latitudes 8°4′N and 37°6′N.`,
          t`It lies between longitudes 68°7′E and 97°25′E.`,
          t`So the mainland spans about 30° of latitude and about 30° of longitude.`,
          t`The **Tropic of Cancer**, at about 23°26′N (books round it to 23°30′N), runs through its middle.`,
          t`So India's south lies within the tropics and its north lies outside them.`,
          t`The mainland ends at **Kanyakumari**; India's southernmost point, **Indira Point** (about 6°45′N), is on Great Nicobar Island.`,
        ],
        figure: extentMap,
      },
      {
        title: "Size and frontiers",
        points: [
          t`India's area is about 3.28 million sq km, about 2.4% of the world's geographical area.`,
          t`By area it is the world's **seventh largest** country.`,
          t`The mainland measures about 3,214 km north to south and about 2,933 km east to west.`,
          t`A degree of longitude shrinks away from the Equator, so the east–west span is the shorter in km.`,
          t`India's **land frontier** (its land border with other countries) is about 15,200 km long.`,
          t`Its coastline, mainland and islands, is about 7,517 km by the textbook; a 2024 re-measurement on finer maps gives about 11,099 km.`,
        ],
      },
      {
        title: "States on the Tropic",
        points: [
          t`From west to east, the Tropic of Cancer crosses Gujarat, Rajasthan, Madhya Pradesh and Chhattisgarh.`,
          t`It then crosses Jharkhand and West Bengal, and passes into Bangladesh.`,
          t`It enters India again through Tripura and Mizoram: eight states in all.`,
          t`Uttar Pradesh and Bihar lie wholly north of it.`,
          t`The Tropic is a line of latitude: it runs east–west, at about 23°26′N.`,
          t`Don't confuse it with the standard meridian, 82°30′E, a line of longitude that crosses Uttar Pradesh.`,
        ],
        figure: tropicMap,
      },
      {
        title: "Standard meridian and time",
        points: [
          t`The Earth spins from west to east, so the sun rises first in the east.`,
          t`It turns 360° in 24 hours, so each degree of longitude is 4 minutes of time.`,
          t`India's mainland spans nearly 30° of longitude, so sunrise in Arunachal Pradesh comes about 2 hours before western Gujarat.`,
          t`India keeps one time, set at the **standard meridian**, 82°30′E, which passes through Mirzapur in Uttar Pradesh.`,
          t`**Indian Standard Time** (IST) is the local time at 82°30′E: 5 hours 30 minutes ahead of Greenwich.`,
          t`So clocks agree across India, but the sun still rises at different clock times in the east and the west.`,
        ],
        figure: timeMap,
      },
      {
        title: "Neighbours",
        points: [
          t`In the north-west, India shares land borders with **Pakistan** and **Afghanistan**.`,
          t`In the north it borders **China**, **Nepal** and **Bhutan**.`,
          t`In the east it borders **Bangladesh** and **Myanmar**.`,
          t`Across the sea to the south lie two island countries: **Sri Lanka** and the **Maldives**.`,
          t`The Maldives lie south of the Lakshadweep Islands; the Andaman and Nicobar Islands lie in the Bay of Bengal.`,
          t`Four states touch Myanmar: Arunachal Pradesh, Nagaland, Manipur and Mizoram.`,
        ],
        figure: neighboursMap,
      },
      {
        title: "Waters and boundary lines",
        points: [
          t`A **strait** is a narrow strip of sea between two land masses, joining two larger bodies of water.`,
          t`The **Palk Strait** lies between Tamil Nadu and the Jaffna peninsula of Sri Lanka.`,
          t`South of it lies the **Palk Bay**, closed by **Adam's Bridge**, a chain of shoals from Rameswaram island to Mannar Island.`,
          t`South of Adam's Bridge lies the **Gulf of Mannar**, off Tamil Nadu's south-east coast.`,
          t`The **Radcliffe Line** (1947), drawn at Partition through Punjab and Bengal, is part of India's border with Pakistan and with Bangladesh.`,
          t`The **McMahon Line** (1914) is the border India holds with China in the east; China does not accept it.`,
        ],
      },
    ],
    worked: {
      prompt: t`Kolkata lies at about 88°22′E. When it is 12 noon IST, about what is the local time by the sun at Kolkata?`,
      steps: [
        t`IST is the local time at the standard meridian, 82°30′E.`,
        t`Kolkata lies east of it by $88^\circ 22' - 82^\circ 30'$ $= 5^\circ 52'$, about $5.9^\circ$.`,
        t`Each degree is 4 minutes of time, so the gap is $5.9 \times 4$, about 23 to 24 minutes.`,
        t`Places to the east are ahead by the sun, so Kolkata's local time is a little over 23 minutes past noon.`,
      ],
      answer: t`About 12:23 pm.`,
      figure: kolkataMap,
    },
    visualSpec: t`A map of India on which the student drags a vertical line east and west to read the longitude and the sun-time gap from 82°30′E, and drags a horizontal line to find where the Tropic of Cancer crosses the states.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Takes Indira Point (about 6°45′N), India's southernmost point, as the mainland's southern tip, though it is on Great Nicobar Island.",
      remediation: "Indira Point is on Great Nicobar Island. The mainland ends at Kanyakumari, at about 8°4′N.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Thinks all of India lies north of the Tropic of Cancer, so the Tropic crosses no Indian state.",
      remediation: "The Tropic of Cancer, at about 23°26′N, runs through India's middle and crosses eight states; the mainland reaches south to 8°4′N.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Mixes up latitude and longitude: gives India's longitudes as its latitudes, takes the standard meridian (82°30′E, which crosses Uttar Pradesh) for the Tropic of Cancer, or orders sunrise by latitude.",
      remediation: "Latitude is north–south position, longitude east–west. The Tropic is a latitude (about 23°26′N); 82°30′E is a longitude, and sunrise order follows longitude.",
      fallback: { kind: "ext", topic: "latitude and longitude" },
    },
    {
      id: "C01-M4",
      mistake: "Places the Tropic of Cancer too far north, along the Ganga plain: across Uttar Pradesh, and missing Tripura and Mizoram.",
      remediation: "The Tropic runs at about 23°26′N, south of the Ganga plain. Uttar Pradesh and Bihar lie wholly north of it, and it crosses Tripura and Mizoram.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Counts 2 minutes of time for each degree of longitude instead of 4, so halves the time gap.",
      remediation: "The Earth turns 360° in 24 hours, so each degree takes 4 minutes. India's 29° or so of longitude make about 2 hours.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks one standard time means the sun rises at the same clock time all over India.",
      remediation: "IST makes the clocks agree, not the sun. By the clock, sunrise comes about 2 hours earlier in the far east than in the far west.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks the sun rises first in the west, so places farther west see sunrise earlier.",
      remediation: "The Earth spins from west to east, so the sun rises first in the east. Places farther east see sunrise earlier.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Thinks Itanagar is the most easterly north-eastern capital because Arunachal Pradesh is India's easternmost state.",
      remediation: "Arunachal Pradesh stretches far east, but Itanagar lies well west of its eastern end, at about 93°37′E. Imphal, at about 93°56′E, lies farther east.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks the Maldives lie south of the Andaman and Nicobar Islands.",
      remediation: "The Maldives lie south of the Lakshadweep Islands, off India's south-west. The Andaman and Nicobar Islands lie in the Bay of Bengal.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Mixes up the boundary lines: takes the McMahon Line for the India–Pakistan border.",
      remediation: "The McMahon Line (1914) is the border India holds with China in the east. The Radcliffe Line (1947), drawn through Punjab and Bengal, is part of India's border with Pakistan and with Bangladesh.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 62e23238" },
      stem: t`Mainland India lies between which two latitudes?`,
      verify: { kind: "value", inputs: {  }, params: { q: "lat" } },
      options: [
        { key: "A", text: t`6°45′N and 37°6′N`, correct: false, misconceptionId: "C01-M1", value: "lat_indira_37" },
        { key: "B", text: t`8°4′N and 37°6′N`, correct: true, value: "lat_8_37" },
        { key: "C", text: t`23°26′N and 37°6′N`, correct: false, misconceptionId: "C01-M2", value: "lat_tropic_37" },
        { key: "D", text: t`68°7′E and 97°25′E`, correct: false, misconceptionId: "C01-M3", value: "lon_68_97" },
      ],
      solution: {
        steps: [
          t`The mainland runs from Kanyakumari, at about 8°4′N, to 37°6′N in the north.`,
          t`Indira Point, at about 6°45′N, is on Great Nicobar Island, not the mainland.`,
          t`The Tropic of Cancer, about 23°26′N, crosses the middle; 68°7′E and 97°25′E are the longitudes.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 277bcb2d" },
      stem: t`Consider the following statements: (1) The Tropic of Cancer passes through Tripura. (2) The Tropic of Cancer passes through Uttar Pradesh. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "tropic" } },
      options: [
        { key: "A", text: t`Both 1 and 2`, correct: false, misconceptionId: "C01-M3", value: "both_true" },
        { key: "B", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C01-M2", value: "neither_true" },
        { key: "C", text: t`2 only`, correct: false, misconceptionId: "C01-M4", value: "two_only" },
        { key: "D", text: t`1 only`, correct: true, value: "one_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: after Bangladesh, the Tropic enters India again through Tripura and Mizoram.`,
          t`Statement 2 is wrong: Uttar Pradesh lies wholly north of the Tropic.`,
          t`The line that crosses Uttar Pradesh is the standard meridian, 82°30′E, a longitude.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2017 Sep f09eb31e" },
      stem: t`Sunrise in eastern Arunachal Pradesh comes about how long before sunrise in western Gujarat?`,
      verify: { kind: "value", inputs: {  }, params: { q: "gap" } },
      options: [
        { key: "A", text: t`About two hours`, correct: true, value: "two_hours" },
        { key: "B", text: t`About one hour`, correct: false, misconceptionId: "C01-M5", value: "one_hour" },
        { key: "C", text: t`None, as all of India keeps one standard time`, correct: false, misconceptionId: "C01-M6", value: "no_gap_ist" },
        { key: "D", text: t`None, as the sun rises in Gujarat first`, correct: false, misconceptionId: "C01-M7", value: "gujarat_first" },
      ],
      solution: {
        steps: [
          t`The mainland spans from 68°7′E to 97°25′E: about 29° of longitude.`,
          t`Each degree is 4 minutes of time, so the gap is about 117 minutes: about two hours.`,
          t`The sun rises first in the east; one standard time makes the clocks agree, not the sunrise.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2018 Sep 9a0a10a4" },
      stem: t`On an equinox day, when sunrise depends on longitude alone, in what order does the sun rise at these places? 1. Itanagar 2. Imphal 3. Agartala 4. Aizawl`,
      verify: { kind: "value", inputs: {  }, params: { q: "sunrise" } },
      options: [
        { key: "A", text: t`3, 4, 1, 2`, correct: false, misconceptionId: "C01-M7", value: "o3412" },
        { key: "B", text: t`2, 1, 4, 3`, correct: true, value: "o2143" },
        { key: "C", text: t`1, 2, 3, 4`, correct: false, misconceptionId: "C01-M3", value: "o1234" },
        { key: "D", text: t`1, 2, 4, 3`, correct: false, misconceptionId: "C01-M8", value: "o1243" },
      ],
      solution: {
        steps: [
          t`The sun rises first at the place farthest east.`,
          t`Longitudes: Imphal about 93°56′E, Itanagar about 93°37′E, Aizawl about 92°43′E, Agartala about 91°17′E.`,
          t`So the order is Imphal, Itanagar, Aizawl, Agartala: 2, 1, 4, 3.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about India's extent is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "extent" } },
      options: [
        { key: "A", text: t`Its mainland ends in the south at Indira Point.`, correct: false, misconceptionId: "C01-M1", value: "indira_mainland" },
        { key: "B", text: t`The Tropic of Cancer crosses it along the Ganga plain.`, correct: false, misconceptionId: "C01-M4", value: "tropic_ganga" },
        { key: "C", text: t`Its mainland spans about 30° in both latitude and longitude.`, correct: true, value: "thirty_both" },
        { key: "D", text: t`Its east and west see sunrise at one clock time.`, correct: false, misconceptionId: "C01-M6", value: "same_sunrise" },
      ],
      solution: {
        steps: [
          t`The mainland spans 8°4′N to 37°6′N and 68°7′E to 97°25′E: about 30° each way.`,
          t`It ends at Kanyakumari; Indira Point is on Great Nicobar Island.`,
          t`The Tropic runs south of the Ganga plain, and sunrise comes about 2 hours earlier by the clock in the east.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 669a1ba2" },
      stem: t`Which one of the following statements about India's neighbours is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "neigh" } },
      options: [
        { key: "A", text: t`The Palk Strait and the Gulf of Mannar lie between India and Sri Lanka.`, correct: true, value: "palk_mannar" },
        { key: "B", text: t`The Maldives lie south of the Andaman and Nicobar Islands.`, correct: false, misconceptionId: "C01-M9", value: "maldives_andaman" },
        { key: "C", text: t`The McMahon Line is India's border with Pakistan.`, correct: false, misconceptionId: "C01-M10", value: "mcmahon_pakistan" },
        { key: "D", text: t`India's southernmost point, Indira Point, is on the mainland.`, correct: false, misconceptionId: "C01-M1", value: "indira_tip_mainland" },
      ],
      solution: {
        steps: [
          t`Sri Lanka is cut off from India by the Palk Strait and the Gulf of Mannar.`,
          t`The Maldives lie south of the Lakshadweep Islands, and Indira Point is on Great Nicobar Island.`,
          t`The McMahon Line is the border India holds with China; the Radcliffe Line, drawn through Punjab in 1947, is part of India's border with Pakistan.`,
        ],
      },
    },
  ],
};
