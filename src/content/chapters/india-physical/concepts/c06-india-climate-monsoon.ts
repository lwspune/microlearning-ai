import { geo, indiaFigure } from "../../../../figures/maps/india.ts";
import type { Concept, Figure, FigureElement } from "../../../types.ts";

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
const wind = (from: [number, number], to: [number, number], step?: number, tone?: Tone): FigureElement => ({
  kind: "vector",
  from: geo(...from),
  to: geo(...to),
  ...(tone && { tone }),
  ...(step && { step }),
});

// Coordinates (decimal degrees, looked up): Thiruvananthapuram 76.94E 8.52N, Kozhikode 75.78E 11.26N, Mumbai 72.877E
// 19.076N, Pune 73.857E 18.52N, Nagpur 79.09E 21.15N, Kolkata 88.36E 22.57N, Delhi 77.21E 28.61N, Patna 85.14E 25.59N,
// Jaisalmer 70.91E 26.91N, Leh 77.577E 34.153N, Mawsynram 91.58E 25.30N, Chennai 80.27E 13.08N. Western Ghats crest
// as in C03 and C05. Wind arrows stop in the sea short of the coast they blow towards.
// Normal onset dates: IMD's "New Normal Dates of Onset/Progress and Withdrawal of Southwest Monsoon over India"
// (press release, April 2020; onset normals from 1961-2019, withdrawal from 1971-2019), Table 1: Thiruvananthapuram
// 1 Jun, Mumbai 11 Jun, Kolkata 11 Jun, Nagpur 15 Jun, New Delhi 27 Jun, Jaisalmer 8 Jul (extreme north-west India
// 8 Jul, formerly 15 Jul); withdrawal from Jaisalmer and Bikaner 17 Sep, final withdrawal over south India 15 Oct.
// Only these city dates are drawn: IMD's isochrone lines themselves are not reproduced.
const WESTERN_GHATS: [number, number][] = [
  [73.85, 21.0], [73.711, 19.601], [73.656, 17.924], [74.0, 15.96], [75.27, 13.13], [76.736, 11.401], [77.064, 10.17], [77.25, 8.62],
];
const ghats = (step?: number): FigureElement => ({
  kind: "curve",
  points: WESTERN_GHATS.map(([lon, lat]) => geo(lon, lat)),
  tone: "good",
  ...(step && { step }),
});

/** NCERT Class 11 "India: Physical Environment" ch. 4: the hot weather season's local storms and the loo. */
const stormsMap: Figure = indiaFigure(
  "A map of India in the hot weather season. Arrows show the loo blowing east across the northern plains from Rajasthan past Delhi towards Patna. A point on the Kerala coast marks the mango showers, and a point at Kolkata marks the Kalbaisakhi storms of West Bengal.",
  [
    wind([72.6, 28.2], [75.8, 28.6], 2, "bad"),
    wind([78.2, 27.5], [81.8, 26.8], 2, "bad"),
    wind([82.6, 26.8], [85.4, 26.6], 2, "bad"),
    note(80.0, 27.15, "Loo", "n", 2, "bad"),
    place(77.21, 28.61, "Delhi", "n", 2),
    place(85.14, 25.59, "Patna", "s", 2),
    place(75.78, 11.26, "Mango showers", "w", 3, "good"),
    place(88.36, 22.57, "Kalbaisakhi", "w", 5, "good"),
  ],
  { lon: [64, 97], lat: [7, 36.5] },
);

/** IMD's normal onset dates (2020) at six cities, from Kerala to western Rajasthan. */
const onsetMap: Figure = indiaFigure(
  "A map of India with six cities marked with the normal date the south-west monsoon reaches them: Thiruvananthapuram in Kerala 1 June, Mumbai 11 June, Kolkata 11 June, Nagpur 15 June, Delhi 27 June and Jaisalmer in western Rajasthan 8 July.",
  [
    place(76.94, 8.52, "Kerala 1 Jun", "s", 1, "good"),
    place(72.877, 19.076, "Mumbai 11 Jun", "w", 3),
    place(88.36, 22.57, "Kolkata 11 Jun", "w", 3),
    place(79.09, 21.15, "Nagpur 15 Jun", "s", 3),
    place(77.21, 28.61, "Delhi 27 Jun", "e", 4),
    place(70.91, 26.91, "Jaisalmer 8 Jul", "s", 4, "bad"),
  ],
  { lon: [62, 97], lat: [5, 36.5] },
);

/** NCERT Class 11 ch. 4: the Arabian Sea and Bay of Bengal branches of the south-west monsoon. */
const branchesMap: Figure = indiaFigure(
  "A map of India and the seas around it. Arrows of the Arabian Sea branch blow north-east onto the west coast and the Western Ghats, onto Gujarat, up the Narmada and Tapi valleys into central India, and across Rajasthan to Punjab. Arrows of the Bay of Bengal branch blow north across the Bay towards Myanmar, then north onto Meghalaya, up the Brahmaputra valley, and west up the Ganga plain to Punjab and Haryana.",
  [
    note(64.6, 13.2, "Arabian Sea", "n", 1),
    note(64.6, 13.2, "branch", "s", 1),
    note(85.8, 14.0, "Bay of Bengal", "n", 1),
    note(85.8, 14.0, "branch", "s", 1),
    ghats(2),
    wind([65.5, 9.6], [73.4, 12.4], 2),
    wind([64.5, 15.6], [72.0, 18.0], 2),
    wind([64.0, 19.2], [68.0, 21.8], 3),
    wind([73.6, 21.7], [78.8, 23.0], 3),
    wind([70.6, 24.6], [74.6, 29.4], 3),
    wind([89.4, 8.5], [92.0, 19.6], 5),
    wind([92.4, 20.6], [90.8, 22.3], 5),
    wind([90.2, 22.8], [91.4, 24.8], 5),
    wind([92.0, 26.3], [94.8, 27.3], 5),
    wind([88.2, 24.4], [82.0, 26.4], 6),
    wind([81.0, 26.9], [76.4, 29.8], 6),
  ],
  { lon: [60, 98], lat: [5, 36.5] },
);

/** NCERT Class 9 ch. 4 and Class 11 ch. 4: where India's rain is heaviest and lightest. */
const rainMap: Figure = indiaFigure(
  "A map of India. The Western Ghats are drawn near the west coast, with Mumbai on the coast and the rain-shadow area of the plateau marked east of the Ghats. Mawsynram is marked in Meghalaya, Kolkata and Delhi on the northern plains, Jaisalmer in western Rajasthan and Leh in Ladakh.",
  [
    ghats(1),
    place(91.58, 25.3, "Mawsynram", "s", 2, "good"),
    place(72.877, 19.076, "Mumbai", "w", 3, "good"),
    note(74.6, 17.4, "Rain shadow", "e", 3, "bad"),
    place(88.36, 22.57, "Kolkata", "s", 4),
    place(77.21, 28.61, "Delhi", "e", 4),
    place(70.91, 26.91, "Jaisalmer", "s", 5, "bad"),
    place(77.577, 34.153, "Leh", "e", 6, "bad"),
  ],
  { lon: [64, 97], lat: [7, 36.5] },
);

/** NCERT Class 9 ch. 4: winter's north-east winds, dry over the land, moist after crossing the Bay of Bengal. */
const northEastMap: Figure = indiaFigure(
  "A map of peninsular and eastern India. Two muted arrows show dry north-east winds blowing south-west over the land, across central India towards the Arabian Sea. Two arrows over the Bay of Bengal blow south-west onto the Tamil Nadu coast near Chennai.",
  [
    wind([84.5, 25.6], [80.0, 22.0], 3, "muted"),
    wind([78.0, 20.0], [72.2, 15.6], 3, "muted"),
    note(78.6, 23.6, "Dry", "n", 3, "muted"),
    wind([90.6, 17.6], [81.4, 13.4], 4),
    wind([89.6, 13.6], [80.6, 10.9], 4),
    note(89.2, 18.0, "NE monsoon", "n", 4),
    place(80.27, 13.08, "Chennai", "w", 4, "good"),
    note(85.6, 8.2, "Bay of Bengal", "n", 4, "muted"),
  ],
  { lon: [70, 94], lat: [7, 27] },
);

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`In July, Delhi gets monsoon rain while Chennai gets fairly little. In November, Chennai is drenched and Delhi is dry. How can one country have its rainy season at two different times?`,
    reveal: t`From June to September the south-west monsoon rains on most of India, but the Tamil Nadu coast lies in a rain shadow and gets little. From October the winds blow from the north-east; crossing the Bay of Bengal they pick up moisture and rain on that coast, while the north stays dry.`,
  },
  explanation: {
    intuition: [
      t`India's year turns on its **monsoon**: winds that blow in from the sea in summer and out from the land in winter.`,
      t`The south-west monsoon reaches Kerala in early June and spreads over the whole country by early July.`,
      t`From June to September it brings India most of its yearly rain.`,
      t`Rain is heaviest where the winds meet hills, as on the Western Ghats, and lightest in the Thar and Ladakh.`,
      t`From September the monsoon withdraws, starting in the north-west.`,
      t`Then north-east winds, crossing the Bay of Bengal, bring the Tamil Nadu coast its main rains.`,
    ],
    formal: [
      {
        title: "A monsoon climate",
        points: [
          t`A **monsoon** climate is one whose winds reverse with the seasons, and its weather with them.`,
          t`Climatology's lesson on seasonal winds shows how land and sea heating unequally drive such winds.`,
          t`In summer, low pressure forms over the hot north-west of India and draws in moist winds from the sea.`,
          t`In winter, high pressure builds over the cold land, and dry winds blow out from the land to the sea.`,
          t`The Himalayas shield India from the coldest winds of Central Asia.`,
          t`Rain varies greatly from place to place, from season to season and from year to year.`,
        ],
      },
      {
        title: "Four seasons",
        points: [
          t`Meteorologists divide India's year into four seasons.`,
          t`The **cold weather season** runs from mid-November to February; December and January are the coldest months in the north.`,
          t`The **hot weather season** runs from March to May, as the Sun's overhead rays move north.`,
          t`The **south-west monsoon season**, the rainy season, runs from June to September.`,
          t`The **retreating monsoon season** covers October and November, as the monsoon withdraws.`,
          t`The Peninsula has no well-defined cold season: the sea around it keeps its winters mild.`,
        ],
      },
      {
        title: "The cold weather season",
        points: [
          t`In winter, dry winds blow from the land out to sea, mostly from the north-east, over most of India.`,
          t`**Western disturbances** are shallow low-pressure systems (cyclonic depressions) that form over the Mediterranean Sea and western Asia.`,
          t`In winter the westerly jet stream carries them east into north-west India.`,
          t`They bring rain to the plains of Punjab and Haryana, and snow to the western Himalayas, as in Kashmir.`,
          t`This small winter rain, locally called **mahawat**, is a boon for rabi (winter) crops such as wheat.`,
          t`Where the north-east winds cross the Bay of Bengal, they pick up moisture and rain on the Tamil Nadu coast.`,
        ],
      },
      {
        title: "The hot weather season",
        points: [
          t`From March temperatures rise; in May, 45 °C is common in the north-west.`,
          t`The **loo**, a hot, dry wind, blows by day across the northern plains (Climatology's local winds lesson).`,
          t`**Mango showers** are pre-monsoon showers on the coasts of Kerala and Karnataka; they help mangoes ripen early.`,
          t`**Blossom showers**, in Kerala and nearby areas, make coffee plants flower.`,
          t`**Nor'westers** are violent evening thunderstorms in West Bengal and Assam; Bengal calls them **Kalbaisakhi**, the calamity of Baisakh.`,
          t`Their rain helps tea, jute and rice; in Assam these storms are called **Bardoisila** (older books: Bardoli Chheerha).`,
        ],
        figure: stormsMap,
      },
      {
        title: "The monsoon sets in",
        points: [
          t`The south-west monsoon normally sets in over Kerala about **1 June**.`,
          t`It often arrives suddenly, with violent thunder and lightning: the **burst** of the monsoon.`,
          t`It normally reaches Mumbai and Kolkata about 11 June, and Nagpur about 15 June.`,
          t`It reaches Delhi about 27 June and the whole country by about 8 July, western Rajasthan last.`,
          t`These are the India Meteorological Department's normal dates since 2020; older books give mid-July for the whole country.`,
          t`From early June to mid-September the monsoon lasts about 100 to 120 days; places it reaches late get less, about ten weeks at Jaisalmer.`,
        ],
        figure: onsetMap,
      },
      {
        title: "Two branches",
        points: [
          t`The monsoon reaches India in two branches: the **Arabian Sea branch** and the **Bay of Bengal branch**.`,
          t`The Arabian Sea branch strikes the Western Ghats and drenches the west coast.`,
          t`Part of it flows up the Narmada and Tapi valleys into central India; another part crosses Gujarat and Rajasthan.`,
          t`In Rajasthan it blows along the Aravalli, not across it, so it is not lifted and brings little rain.`,
          t`The Arakan hills of Myanmar turn much of the Bay of Bengal branch towards India, onto Bengal, the north-east and Meghalaya's Khasi hills.`,
          t`The Himalayas turn it west up the Ganga plain; in Punjab and Haryana it meets the Arabian Sea branch.`,
        ],
        figure: branchesMap,
      },
      {
        title: "Where the rain falls",
        points: [
          t`Rain is heaviest where moist winds are forced up hills: on the west coast and in the north-east.`,
          t`**Mawsynram** and **Cherrapunji**, in Meghalaya's Khasi hills, are among the wettest places on Earth.`,
          t`East of the Western Ghats lies a **rain shadow**, a dry area away from the wind: Pune gets far less rain than Mumbai.`,
          t`On the northern plains, rain decreases from Kolkata west to Delhi, as the Bay of Bengal branch dries out.`,
          t`Western Rajasthan, in the Thar Desert, gets very little rain, and its rain varies greatly from year to year.`,
          t`Leh, in Ladakh, lies beyond the Great Himalaya, in its rain shadow: it is a cold desert.`,
        ],
        figure: rainMap,
      },
      {
        title: "Breaks in the monsoon",
        points: [
          t`Monsoon rain comes in wet spells of a few days, with dry spells between them.`,
          t`A **break** in the monsoon is a spell of a week or more without rain during the rainy season.`,
          t`In the north, breaks come when few rain-bearing storms form along the monsoon trough of low pressure.`,
          t`On the west coast, dry spells come on days when the winds blow parallel to the coast.`,
          t`The onset, the breaks and the withdrawal vary from year to year, bringing floods to one region and drought to another.`,
          t`**El Niño**, a warming of the eastern Pacific Ocean, often comes with a weak monsoon in India, though not every time.`,
        ],
      },
      {
        title: "Retreat and the north-east monsoon",
        points: [
          t`The monsoon starts to withdraw from western Rajasthan in September and leaves the south and the north-east by about mid-October.`,
          t`In October and November skies clear, but heat and the moist land make the weather sticky: the **October heat**.`,
          t`Winds now blow from the north-east, off the land, so most of India stays dry.`,
          t`Crossing the Bay of Bengal, they pick up moisture and bring rain to the Coromandel coast of Tamil Nadu.`,
          t`Cyclones from the Bay of Bengal add heavy rain on the east coast in these months.`,
          t`From June to September this coast stays fairly dry: it lies parallel to the Bay branch and in the Arabian Sea branch's rain shadow.`,
        ],
        figure: northEastMap,
      },
    ],
    worked: {
      prompt: t`The south-west monsoon sets in over Kerala at the start of June. About when does it normally reach Mumbai, Delhi and Jaisalmer, and why does Jaisalmer get so little rain?`,
      steps: [
        t`The Arabian Sea branch moves north up the west coast, rising over the Western Ghats; it normally reaches Mumbai about 11 June.`,
        t`The Bay of Bengal branch, turned west by the Himalayas, moves up the Ganga plain; the monsoon normally reaches Delhi about 27 June.`,
        t`Western Rajasthan is reached last, about 8 July, so its rainy season is the shortest.`,
        t`There the Arabian Sea branch blows along the Aravalli, not across it: nothing lifts the air, so little rain falls.`,
      ],
      answer: t`Mumbai about 11 June, Delhi about 27 June and Jaisalmer about 8 July. Jaisalmer gets little rain because the monsoon reaches it last and no range lifts the winds there.`,
    },
    visualSpec: t`A month slider over a map of India: as the student drags it from June to December, the monsoon front advances from Kerala to western Rajasthan, the two branches' arrows grow, the rain at each city fills a gauge, and from October the winds swing round to the north-east and the gauge on the Tamil Nadu coast starts to fill.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Gets the order of the monsoon's arrival wrong: thinks it reaches the north or north-west (Punjab, Delhi) before the west coast and Kerala.",
      remediation: "The monsoon sets in over Kerala about 1 June, reaches Mumbai and Kolkata about 11 June, Delhi about 27 June and western Rajasthan, last, about 8 July.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Swaps the two branches' paths: gives Meghalaya and the north-east the Arabian Sea branch, or the Konkan coast the Bay of Bengal branch.",
      remediation: "The Arabian Sea branch strikes the Western Ghats and the west coast. The Bay of Bengal branch rains on the north-east and Meghalaya, then turns west up the Ganga plain.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Thinks the leeward side of the Western Ghats, such as Pune and the interior Deccan, gets more rain than the windward coast.",
      remediation: "The winds drop their rain as they rise up the windward, western slopes. The air sinking down the eastern side is dry, so Pune and the interior Deccan lie in a rain shadow.",
      fallback: { kind: "ext", topic: "orographic rain and the rain shadow (Climatology)" },
    },
    {
      id: "C06-M4",
      mistake: "Thinks the Tamil Nadu coast gets its main rain from the south-west monsoon, from June to September, like most of India.",
      remediation: "From June to September that coast lies parallel to the Bay of Bengal branch and in the Arabian Sea branch's rain shadow. Its main rain comes from October to December, from the north-east monsoon and Bay of Bengal cyclones.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Thinks the north-east monsoon's winds are moist everywhere, so they bring rain to north India or the whole country.",
      remediation: "The north-east monsoon winds blow off the land, so they are dry over most of India. They pick up moisture only over the Bay of Bengal, and rain on the Tamil Nadu coast.",
      fallback: { kind: "ext", topic: "seasonal winds and the monsoons (Climatology)" },
    },
    {
      id: "C06-M6",
      mistake: "Misplaces the western disturbances: takes their winter rain in the north-west for monsoon rain, or thinks they rain on the south too.",
      remediation: "Western disturbances are shallow cyclonic depressions from the Mediterranean, carried east by the westerly jet in winter. They bring rain and snow to the north and north-west, not the south.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M7",
      mistake: "Mixes up the hot-season storms: puts the mango showers or the Kalbaisakhi (Nor'westers) in the wrong region or season, or takes them for a region's main rain.",
      remediation: "Mango showers fall on the Kerala and Karnataka coasts in the hot season, March to May; the Kalbaisakhi are evening storms of West Bengal and Assam then. Neither is a region's main rain.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Thinks the monsoon is regular: it arrives on the same date every year and rains every day until it leaves.",
      remediation: "1 June is only the normal (average) date for Kerala; the onset varies by days or weeks. Monsoon rain comes in wet spells, with breaks of dry weather between them.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M9",
      mistake: "Thinks the whole Himalayan region is wet: puts Ladakh in the path of the monsoon's heavy rain.",
      remediation: "Leh and Ladakh lie beyond the Great Himalaya, in its rain shadow. The monsoon winds drop their rain on the southern slopes, so Ladakh is a cold desert.",
      fallback: { kind: "ext", topic: "orographic rain and the rain shadow (Climatology)" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2017 Sep 8c0cc51b" },
      stem: t`Which one of the following statements about the south-west monsoon is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "southwest" } },
      options: [
        { key: "A", text: t`It sets in first over Punjab and then moves south to Kerala.`, correct: false, misconceptionId: "C06-M1", value: "punjab_first" },
        { key: "B", text: t`Its Arabian Sea branch brings Meghalaya its heavy rain.`, correct: false, misconceptionId: "C06-M2", value: "arabian_meghalaya" },
        { key: "C", text: t`It brings India most of its rain, from June to September.`, correct: true, value: "most_rain" },
        { key: "D", text: t`It sets in over Kerala on exactly 1 June every year.`, correct: false, misconceptionId: "C06-M8", value: "exact_onset" },
      ],
      solution: {
        steps: [
          t`The south-west monsoon, from June to September, brings India most of its yearly rain.`,
          t`It sets in over Kerala first and reaches the north-west last, by about 8 July.`,
          t`1 June is only Kerala's normal date: the onset varies from year to year. Meghalaya's heavy rain comes from the Bay of Bengal branch.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2017 Sep 360e4440" },
      stem: t`In winter, Jammu and Kashmir and the Punjab plains get some rain, and snow falls on the western Himalayas. What mainly brings it?`,
      verify: { kind: "value", inputs: {}, params: { q: "winter_north" } },
      options: [
        { key: "A", text: t`Western disturbances, coming east from the Mediterranean Sea`, correct: true, value: "western_disturbances" },
        { key: "B", text: t`Moist north-east monsoon winds, blowing over north India`, correct: false, misconceptionId: "C06-M5", value: "ne_winds_north" },
        { key: "C", text: t`Late spells of the south-west monsoon's Arabian Sea branch`, correct: false, misconceptionId: "C06-M6", value: "late_arabian" },
        { key: "D", text: t`Nor'westers (Kalbaisakhi), sweeping in from Bengal`, correct: false, misconceptionId: "C06-M7", value: "norwesters_kashmir" },
      ],
      solution: {
        steps: [
          t`Western disturbances are shallow cyclonic depressions that form over the Mediterranean Sea and western Asia.`,
          t`In winter the westerly jet carries them east, bringing rain to the north-western plains and snow to the western Himalayas.`,
          t`The north-east winds of winter are dry over the land, the south-west monsoon has long withdrawn, and Nor'westers strike Bengal and Assam in the hot season.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "authored" },
      stem: t`The Coromandel coast of Tamil Nadu gets most of its yearly rain in which months, and from what?`,
      verify: { kind: "value", inputs: {}, params: { q: "tamil_nadu" } },
      options: [
        { key: "A", text: t`June to September, from the south-west monsoon`, correct: false, misconceptionId: "C06-M4", value: "jun_sep_sw" },
        { key: "B", text: t`January and February, from western disturbances`, correct: false, misconceptionId: "C06-M6", value: "jan_feb_wd" },
        { key: "C", text: t`March to May, from mango showers`, correct: false, misconceptionId: "C06-M7", value: "mar_may_mango" },
        { key: "D", text: t`October to December, from the north-east monsoon`, correct: true, value: "oct_dec_ne" },
      ],
      solution: {
        steps: [
          t`From June to September this coast lies parallel to the Bay of Bengal branch and in the Arabian Sea branch's rain shadow, so it stays fairly dry.`,
          t`From October, north-east winds cross the Bay of Bengal, pick up moisture and rain on this coast; Bay of Bengal cyclones add more.`,
          t`Western disturbances rain on the north-west, and mango showers on the Kerala and Karnataka coasts.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 1d1dda3c" },
      stem: t`Which one of the following statements about rainfall in India is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "distribution" } },
      options: [
        { key: "A", text: t`Pune, east of the Western Ghats, gets more rain than Mumbai on the coast.`, correct: false, misconceptionId: "C06-M3", value: "pune_wetter" },
        { key: "B", text: t`Mawsynram, in Meghalaya, is among the wettest places on Earth.`, correct: true, value: "mawsynram_wettest" },
        { key: "C", text: t`The Coromandel coast of Tamil Nadu gets its heaviest rain in July.`, correct: false, misconceptionId: "C06-M4", value: "tn_july" },
        { key: "D", text: t`The Bay of Bengal branch brings the Konkan coast its heaviest rain.`, correct: false, misconceptionId: "C06-M2", value: "bay_konkan" },
      ],
      solution: {
        steps: [
          t`The Bay of Bengal branch is forced up the Khasi hills, so Mawsynram and Cherrapunji are among the wettest places on Earth.`,
          t`The Arabian Sea branch rains on the Konkan coast and the Western Ghats; Pune, east of the Ghats, lies in their rain shadow and gets far less rain than Mumbai.`,
          t`The Coromandel coast gets its heaviest rain from October to December.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs of a weather event and the region it mainly affects is correctly matched?`,
      verify: { kind: "value", inputs: {}, params: { q: "events" } },
      options: [
        { key: "A", text: t`Mango showers : the Punjab plains`, correct: false, misconceptionId: "C06-M7", value: "mango_punjab" },
        { key: "B", text: t`Western disturbances : the Kerala coast`, correct: false, misconceptionId: "C06-M6", value: "wd_kerala" },
        { key: "C", text: t`Kalbaisakhi : West Bengal`, correct: true, value: "kalbaisakhi_bengal" },
        { key: "D", text: t`Heavy monsoon rain : Ladakh`, correct: false, misconceptionId: "C06-M9", value: "ladakh_heavy" },
      ],
      solution: {
        steps: [
          t`The Kalbaisakhi, or Nor'westers, are violent evening storms of the hot season in West Bengal and Assam.`,
          t`Mango showers fall on the Kerala and Karnataka coasts; western disturbances reach the north-west, not Kerala.`,
          t`Ladakh lies in the rain shadow of the Great Himalaya and gets very little rain.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2017 Apr 00059538" },
      stem: t`Which one of the following statements about the south-west monsoon, from its onset to its withdrawal, is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "withdrawal" } },
      options: [
        { key: "A", text: t`It withdraws first from north-west India, the last region it reaches.`, correct: true, value: "northwest_first" },
        { key: "B", text: t`On its way in, it normally reaches Delhi before Mumbai.`, correct: false, misconceptionId: "C06-M1", value: "delhi_before_mumbai" },
        { key: "C", text: t`Once it sets in, it rains every day until it withdraws.`, correct: false, misconceptionId: "C06-M8", value: "no_break" },
        { key: "D", text: t`As it withdraws, the north-east winds bring rain to all of India.`, correct: false, misconceptionId: "C06-M5", value: "ne_rain_all" },
      ],
      solution: {
        steps: [
          t`The monsoon reaches western Rajasthan last, about 8 July, and starts to withdraw from there first, in September.`,
          t`On its way in it reaches Mumbai, about 11 June, well before Delhi, about 27 June.`,
          t`Its rain comes in spells with breaks, and the north-east winds that follow are dry over most of India.`,
        ],
      },
    },
  ],
};
