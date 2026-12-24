import { geo, indiaFigure } from "../../../../figures/maps/india.ts";
import type { Concept, Figure, FigureElement } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const name = (lon: number, lat: number, label: string, step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label",
  at: geo(lon, lat),
  label,
  labelAt: "n",
  tone,
  ...(step && { step }),
});
const place = (lon: number, lat: number, label: string, labelAt: At, step?: number, tone?: Tone): FigureElement => ({
  kind: "point",
  at: geo(lon, lat),
  label,
  labelAt,
  ...(tone && { tone }),
  ...(step && { step }),
});
const dot = (lon: number, lat: number, step?: number): FigureElement => ({
  kind: "point",
  at: geo(lon, lat),
  tone: "muted",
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
/** A channel: a dashed east–west segment along its parallel. */
const channel = (lat: number, lon: [number, number], step?: number): FigureElement => ({
  kind: "segment",
  from: geo(lon[0], lat),
  to: geo(lon[1], lat),
  dashed: true,
  tone: "accent",
  ...(step && { step }),
});

/** A sea map with no coastline: the Natural Earth outline is too coarse for single islands, so places are points. */
const seaFigure = (alt: string, elements: FigureElement[], around: { lon: [number, number]; lat: [number, number] }): Figure => ({
  alt,
  axes: "none",
  view: { x: [geo(around.lon[0], 0)[0], geo(around.lon[1], 0)[0]], y: around.lat },
  elements,
});

// Counts as of 2020: 28 states and 8 union territories (Jammu and Kashmir and Ladakh became UTs on 31 October 2019;
// Dadra and Nagar Haveli and Daman and Diu merged on 26 January 2020). Port Blair was renamed Sri Vijaya Puram in 2024.
// Coordinates (degrees): Lakshadweep: Kavaratti 72.637E 10.566N, Agatti 72.19E 10.86N, Amini 72.73E 11.12N,
// Kadmat 72.78E 11.22N, Chetlat 72.71E 11.69N, Bitra 72.18E 11.60N, Kiltan 73.0E 11.48N, Androth 73.68E 10.81N,
// Kalpeni 73.65E 10.08N, Minicoy 73.05E 8.28N; Thuraakunu (northernmost Maldives) 72.90E 7.10N.
// Andaman and Nicobar: Saddle Peak 93.0E 13.15N, Port Blair 92.726E 11.623N, Barren Island 93.858E 12.278N,
// Narcondam 94.27E 13.43N, Little Andaman 92.5E 10.7N, Car Nicobar 92.77E 9.17N, Great Nicobar 93.85E 7.0N,
// Indira Point 93.827E 6.753N, Great Coco Island (Myanmar) 93.37E 14.1N, Banda Aceh (Sumatra) 95.32E 5.55N.
const LAKSHADWEEP: [number, number][] = [
  [72.637, 10.566], [72.19, 10.86], [72.73, 11.12], [72.78, 11.22], [72.71, 11.69], [72.18, 11.6], [73.0, 11.48],
  [73.68, 10.81], [73.65, 10.08], [73.05, 8.28],
];

const LAKSHADWEEP_FEW: [number, number][] = [[72.637, 10.566], [72.73, 11.12], [72.71, 11.69], [73.68, 10.81], [73.65, 10.08], [73.05, 8.28]];

/** The idea slide: the two island groups on either side of the peninsula. */
const groupsMap: Figure = indiaFigure(
  "A map of southern India with the Lakshadweep Islands as a scatter of dots in the Arabian Sea off Kerala, and the Andaman and Nicobar Islands as a long chain in the Bay of Bengal",
  [
    ...LAKSHADWEEP_FEW.map(([lon, lat]) => dot(lon, lat, 5)),
    note(72.6, 11.9, "Lakshadweep", "n", 5),
    note(71.5, 15.0, "Arabian Sea", "e", 5, "muted"),
    note(83.5, 14.6, "Bay of Bengal", "e", 5, "muted"),
    note(92.3, 12.4, "Andaman Is.", "w", 5),
    note(93.4, 7.0, "Nicobar Is.", "w", 5),
  ],
  { lon: [70.5, 95.5], lat: [5.5, 16.5] },
);

/** States on the land frontier: Pakistan and China, one group per point. */
const frontierMap: Figure = indiaFigure(
  "A map of northern India naming the states on two frontiers: Gujarat, Rajasthan and Punjab on the Pakistan border, and Himachal Pradesh, Uttarakhand, Sikkim and Arunachal Pradesh on the China border; Uttar Pradesh is named in the middle",
  [
    name(71.0, 22.6, "Gujarat", 1, "accent"),
    name(72.8, 26.2, "Rajasthan", 1, "accent"),
    name(75.2, 30.0, "Punjab", 1, "accent"),
    place(77.3, 31.9, "Himachal Pradesh", "e", 2, "good"),
    place(79.2, 30.2, "Uttarakhand", "s", 2, "good"),
    place(88.5, 27.5, "Sikkim", "w", 2, "good"),
    place(93.2, 28.0, "Arunachal Pradesh", "n", 2, "good"),
    name(80.0, 26.2, "Uttar Pradesh", 6),
  ],
  { lon: [67, 97.5], lat: [20.5, 37] },
);

/** The nine coastal states, west coast then east coast, and landlocked Madhya Pradesh. */
const coastMap: Figure = indiaFigure(
  "A map of peninsular India naming the nine coastal states: Gujarat, Maharashtra, Goa, Karnataka and Kerala on the Arabian Sea, and Tamil Nadu, Andhra Pradesh, Odisha and West Bengal on the Bay of Bengal, with Madhya Pradesh inland",
  [
    name(71.2, 22.3, "Gujarat", 2, "accent"),
    name(75.6, 19.3, "Maharashtra", 2, "accent"),
    place(74.0, 15.35, "Goa", "w", 2, "accent"),
    name(76.3, 13.4, "Karnataka", 2, "accent"),
    place(76.3, 10.2, "Kerala", "w", 2, "accent"),
    name(78.4, 10.8, "Tamil Nadu", 3, "good"),
    name(79.5, 15.3, "Andhra Pradesh", 3, "good"),
    name(84.0, 19.9, "Odisha", 3, "good"),
    place(88.2, 22.6, "West Bengal", "s", 3, "good"),
    name(78.0, 23.0, "Madhya Pradesh", 6),
  ],
  { lon: [67, 92], lat: [7.5, 25] },
);

/** The Andaman Islands: the volcanoes to their east, the highest peak and the capital (points only). */
const andamanMap: Figure = seaFigure(
  "A sea map of the Andaman Islands drawn as points: Saddle Peak on North Andaman and Port Blair on South Andaman, with the Bay of Bengal to the west, and two volcanic islands in the Andaman Sea to the east: Barren Island and, farther north-east, Narcondam",
  [
    note(91.0, 11.0, "Bay of Bengal", "e", 1, "muted"),
    note(92.6, 12.4, "Andaman Is.", "w", 1),
    note(94.9, 11.3, "Andaman Sea", "n", 1, "muted"),
    place(93.858, 12.278, "Barren Island", "e", 3, "bad"),
    place(94.27, 13.43, "Narcondam", "e", 4, "accent"),
    place(93.0, 13.15, "Saddle Peak", "w", 5, "good"),
    place(92.726, 11.623, "Port Blair", "w", 6),
  ],
  { lon: [89.9, 96.4], lat: [10.8, 14.0] },
);

/** The channels of the Bay of Bengal, north to south, and India's southernmost point (points only). */
const channelMap: Figure = seaFigure(
  "A sea map of the Andaman and Nicobar chain drawn as points, with its channels as dashed lines: the Duncan Passage between South Andaman and Little Andaman, the Ten Degree Channel between Little Andaman and Car Nicobar, the Six Degree Channel between Great Nicobar and Sumatra, Indira Point at Great Nicobar's southern tip, and the Coco Islands of Myanmar north of North Andaman",
  [
    place(92.7, 11.75, "South Andaman", "w", 2),
    channel(11.2, [92.1, 93.2], 2),
    note(93.2, 11.2, "Duncan Passage", "e", 2),
    place(92.53, 10.7, "Little Andaman", "w", 2),
    channel(10.0, [91.9, 93.5], 3),
    note(93.5, 10.0, "Ten Degree Channel", "e", 3),
    place(92.77, 9.17, "Car Nicobar", "w", 3),
    channel(6.15, [93.0, 95.6], 4),
    note(92.8, 6.15, "Six Degree Channel", "w", 4),
    place(95.32, 5.55, "Sumatra", "e", 4),
    place(93.827, 6.753, "Indira Point", "w", 5, "good"),
    place(92.95, 13.0, "North Andaman", "w", 6),
    place(93.37, 14.1, "Coco Is. (Myanmar)", "e", 6),
  ],
  { lon: [89.2, 97.6], lat: [5.0, 14.5] },
);

/** Lakshadweep's channels, north to south, from Kavaratti to the Maldives. */
const lakshadweepMap: Figure = indiaFigure(
  "A map of the Lakshadweep Islands as dots off the Kerala coast: the capital Kavaratti in the main group, the Nine Degree Channel between the main group and Minicoy, and the Eight Degree Channel between Minicoy and the Maldives",
  [
    ...LAKSHADWEEP.map(([lon, lat]) => dot(lon, lat, 1)),
    place(72.637, 10.566, "Kavaratti", "w", 3, "good"),
    channel(9.0, [72.0, 74.2], 5),
    note(71.75, 9.0, "Nine Degree Channel", "w", 5),
    place(73.05, 8.28, "Minicoy", "e", 5),
    channel(7.75, [72.3, 74.0], 6),
    note(72.05, 7.75, "Eight Degree Channel", "w", 6),
    place(72.9, 7.1, "Maldives", "e", 6),
  ],
  { lon: [69.0, 76.8], lat: [6.6, 12.3] },
);

export const c09: Concept = {
  id: "C09",
  status: "approved",
  hook: {
    prompt: t`India's only active volcano is not in the Himalayas or on the Deccan lava plateau. Where is it, and why there?`,
    reveal: t`It is Barren Island, in the Andaman Sea east of the Andaman Islands. The islands lie where one plate of the Earth's crust slides under another, and rock melting below feeds the volcano.`,
  },
  explanation: {
    intuition: [
      t`A **state** has its own elected government; a **union territory** (UT) is run more directly by the Union government.`,
      t`Since January 2020, India has had 28 states and 8 union territories.`,
      t`Some states touch other countries, and nine states touch the sea.`,
      t`India also has two groups of islands, far from the mainland.`,
      t`The **Andaman and Nicobar Islands** lie in the Bay of Bengal; the **Lakshadweep Islands** lie in the Arabian Sea.`,
      t`The Andamans are the tops of a drowned mountain range; Lakshadweep is built of coral.`,
    ],
    figure: groupsMap,
    formal: [
      {
        title: "States and union territories",
        points: [
          t`A UT is governed through an **administrator** appointed by the President; in some UTs this is a Lieutenant Governor.`,
          t`Delhi, Puducherry and Jammu and Kashmir are UTs that also have elected legislative assemblies.`,
          t`On 31 October 2019 the state of Jammu and Kashmir became two UTs: Jammu and Kashmir, and Ladakh.`,
          t`In January 2020, Dadra and Nagar Haveli and Daman and Diu merged into one UT.`,
          t`By area, Rajasthan is the largest state, Madhya Pradesh the second and Goa the smallest.`,
          t`Lakshadweep, only about 32 sq km of land, is the smallest UT.`,
        ],
      },
      {
        title: "States on the land frontier",
        points: [
          t`Gujarat, Rajasthan and Punjab border **Pakistan**; so do the UTs of Jammu and Kashmir and Ladakh.`,
          t`Himachal Pradesh, Uttarakhand, Sikkim and Arunachal Pradesh border **China**, as does the UT of Ladakh.`,
          t`West Bengal, Assam, Meghalaya, Tripura and Mizoram border **Bangladesh**, which wraps Tripura on three sides: north, west and south.`,
          t`Uttarakhand, Uttar Pradesh, Bihar, West Bengal and Sikkim border **Nepal**.`,
          t`Uttar Pradesh borders eight states, more than any other state, and Delhi as well.`,
          t`Sikkim, West Bengal, Assam and Arunachal Pradesh border **Bhutan**; Arunachal Pradesh, Nagaland, Manipur and Mizoram border **Myanmar**.`,
        ],
        figure: frontierMap,
      },
      {
        title: "Coastal and landlocked states",
        points: [
          t`Nine states have a sea coast; a **landlocked** state has none.`,
          t`On the Arabian Sea: Gujarat, Maharashtra, Goa, Karnataka and Kerala.`,
          t`On the Bay of Bengal: Tamil Nadu, Andhra Pradesh, Odisha and West Bengal.`,
          t`Gujarat has the longest coastline of any state.`,
          t`Puducherry, Dadra and Nagar Haveli and Daman and Diu, and the island groups are coastal UTs, not states.`,
          t`Madhya Pradesh is landlocked; of its five neighbours, only Gujarat and Maharashtra reach the sea.`,
        ],
        figure: coastMap,
      },
      {
        title: "Andaman and Nicobar Islands",
        points: [
          t`The group runs north to south between about 6°N and 14°N, between the Bay of Bengal and the Andaman Sea.`,
          t`Most islands are the raised tops of a drowned mountain range that continues the Arakan Yoma of Myanmar.`,
          t`Some smaller islands are volcanic: **Barren Island**, east of the Andamans, is India's only active volcano.`,
          t`**Narcondam Island**, farther north-east, is a volcano with no recorded eruption: it is classed as dormant.`,
          t`**Saddle Peak**, on North Andaman, is the highest point of the islands.`,
          t`The capital, Port Blair on South Andaman, was renamed Sri Vijaya Puram in 2024.`,
        ],
        figure: andamanMap,
      },
      {
        title: "Channels of the Bay",
        points: [
          t`Here a **channel** is a wide stretch of sea between islands; most are named for the parallel they lie on.`,
          t`The **Duncan Passage** separates South Andaman from Little Andaman.`,
          t`The **Ten Degree Channel** separates the Andaman group from the Nicobar group: Little Andaman from Car Nicobar.`,
          t`The **Six Degree Channel** (the Great Channel) separates Great Nicobar from Sumatra, in Indonesia.`,
          t`**Indira Point**, on Great Nicobar, is India's southernmost point.`,
          t`To the north, the Coco Islands of Myanmar lie just beyond North Andaman: Myanmar is the Andamans' nearest foreign country.`,
        ],
        figure: channelMap,
      },
      {
        title: "Lakshadweep Islands",
        points: [
          t`Lakshadweep, about 36 islands, lies in the Arabian Sea off the Kerala coast.`,
          t`It is built entirely of coral: atolls, reefs and banks (the oceanography lesson shows how atolls grow).`,
          t`Its capital is **Kavaratti**.`,
          t`NCERT's Eleven Degree Channel divides the Amindivi Islands in the north from the Cannanore Islands to the south.`,
          t`The **Nine Degree Channel** separates **Minicoy**, the southernmost island, from the main group.`,
          t`The **Eight Degree Channel** separates Minicoy from the Maldives.`,
        ],
        figure: lakshadweepMap,
      },
    ],
    worked: {
      prompt: t`A ship sails south from Kavaratti, past Minicoy, to the Maldives. Which channels does it cross, in order?`,
      steps: [
        t`Kavaratti lies in the main Lakshadweep group, at about 10°34′N.`,
        t`Sailing south, the ship leaves the main group and crosses the Nine Degree Channel to reach Minicoy.`,
        t`South of Minicoy it crosses the Eight Degree Channel, between India's islands and the Maldives.`,
        t`The Ten Degree and Six Degree Channels are among the Andaman and Nicobar Islands, east of India, so the ship meets neither.`,
      ],
      answer: t`The Nine Degree Channel, then the Eight Degree Channel.`,
    },
    visualSpec: t`A map of India's two island groups on which the student drags a ship along a route and names each channel as the ship crosses it.`,
  },
  misconceptions: [
    {
      id: "C09-M1",
      mistake: "Swaps the two groups' origins: takes the Andaman and Nicobar Islands for coral islands, and Lakshadweep for the raised tops of a drowned mountain range with India's volcano among them.",
      remediation: "Lakshadweep is built of coral. The Andaman and Nicobar Islands are the raised tops of a drowned mountain range, and India's active volcano, Barren Island, lies among them.",
      fallback: { kind: "ext", topic: "coral reefs and atolls" },
    },
    {
      id: "C09-M2",
      mistake: "Thinks the Andaman and Nicobar Islands are coral islands because coral reefs fringe their coasts.",
      remediation: "Coral reefs fringe the Andamans' coasts, but the islands are the raised tops of a drowned mountain range. Of the two groups, Lakshadweep alone is built of coral.",
      fallback: { kind: "ext", topic: "coral reefs and atolls" },
    },
    {
      id: "C09-M3",
      mistake: "Generalises from Barren Island: thinks both island groups are volcanic, and takes the Andamans' highest point, Saddle Peak, for a volcano.",
      remediation: "Barren Island is one small volcanic island. Most Andaman islands are raised mountain tops, Saddle Peak is their highest point, not a volcano, and Lakshadweep is coral.",
      fallback: { kind: "ext", topic: "volcanoes" },
    },
    {
      id: "C09-M4",
      mistake: "Takes Narcondam Island, a volcano with no recorded eruption, for an active volcano.",
      remediation: "Barren Island is India's only active volcano. Narcondam, to its north-east, has no recorded eruption and is classed as dormant.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M5",
      mistake: "Mixes up the two seas' channels: puts the Ten Degree Channel among the Lakshadweep Islands, or the Nine Degree Channel in the Bay of Bengal.",
      remediation: "The Ten Degree Channel is in the Bay of Bengal, between the Andaman and Nicobar groups. The Nine and Eight Degree Channels are in the Arabian Sea, on either side of Minicoy.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M6",
      mistake: "Mixes up a channel inside a group with the one that parts it from the next country: the Ten Degree with the Six Degree (to Sumatra), the Nine Degree with the Eight Degree (to the Maldives).",
      remediation: "Inside the groups lie the Ten Degree Channel (Andaman–Nicobar) and the Nine Degree Channel (Minicoy–main group). The Six Degree Channel leads to Sumatra; the Eight Degree Channel to the Maldives.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M7",
      mistake: "Takes the Duncan Passage, between South Andaman and Little Andaman, for the divide between the Andaman and Nicobar groups.",
      remediation: "The Duncan Passage lies inside the Andaman group. The Ten Degree Channel, farther south, divides Little Andaman from Car Nicobar.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M8",
      mistake: "Thinks Himachal Pradesh borders Pakistan as well as China, because it lies next to Punjab and Jammu and Kashmir.",
      remediation: "Himachal Pradesh borders China (Tibet) to its east, but not Pakistan. The states on the Pakistan border are Gujarat, Rajasthan and Punjab.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M9",
      mistake: "Swaps the northern frontiers: puts Himachal Pradesh on the Pakistan border instead of the China border.",
      remediation: "Himachal Pradesh borders China, like Uttarakhand, Sikkim and Arunachal Pradesh. Punjab, Rajasthan and Gujarat are the states on the Pakistan border.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M10",
      mistake: "Thinks only the eastern Himalayan states, Sikkim and Arunachal Pradesh, touch China, so no western Himalayan state does.",
      remediation: "China borders Himachal Pradesh and Uttarakhand in the west as well as Sikkim and Arunachal Pradesh in the east, and the UT of Ladakh.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C09-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 9fe25cb4" },
      stem: t`Consider the following statements: (1) The Lakshadweep Islands are of coral origin. (2) The Andaman and Nicobar Islands are of coral origin. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "origin" } },
      options: [
        { key: "A", text: t`Both 1 and 2`, correct: false, misconceptionId: "C09-M2", value: "both_true" },
        { key: "B", text: t`1 only`, correct: true, value: "one_only" },
        { key: "C", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C09-M3", value: "neither_true" },
        { key: "D", text: t`2 only`, correct: false, misconceptionId: "C09-M1", value: "two_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Lakshadweep is built of coral atolls, reefs and banks.`,
          t`Statement 2 is wrong: the Andaman and Nicobar Islands are the raised tops of a drowned mountain range.`,
          t`Coral reefs fringe their coasts, and a few small islands are volcanic, but the group is not coral.`,
        ],
      },
    },
    {
      id: "C09-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 7dc8d211" },
      stem: t`Which one of the following separates the Andaman Islands from the Nicobar Islands?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ten" } },
      options: [
        { key: "A", text: t`The Six Degree Channel`, correct: false, misconceptionId: "C09-M6", value: "six_degree" },
        { key: "B", text: t`The Duncan Passage`, correct: false, misconceptionId: "C09-M7", value: "duncan_passage" },
        { key: "C", text: t`The Nine Degree Channel`, correct: false, misconceptionId: "C09-M5", value: "nine_degree" },
        { key: "D", text: t`The Ten Degree Channel`, correct: true, value: "ten_degree" },
      ],
      solution: {
        steps: [
          t`The Ten Degree Channel, along about 10°N, lies between Little Andaman and Car Nicobar.`,
          t`The Duncan Passage lies inside the Andaman group; the Six Degree Channel lies between Great Nicobar and Sumatra.`,
          t`The Nine Degree Channel is in the Arabian Sea, north of Minicoy.`,
        ],
      },
    },
    {
      id: "C09-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice e7964a8b" },
      stem: t`Which one of the following statements about Lakshadweep is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "laksh" } },
      options: [
        { key: "A", text: t`Its capital, Kavaratti, lies in the main group.`, correct: true, value: "kavaratti_capital" },
        { key: "B", text: t`It is the raised top of a drowned mountain range.`, correct: false, misconceptionId: "C09-M1", value: "laksh_mountain" },
        { key: "C", text: t`The Nine Degree Channel parts it from the Maldives.`, correct: false, misconceptionId: "C09-M6", value: "nine_to_maldives" },
        { key: "D", text: t`The Ten Degree Channel runs through the group.`, correct: false, misconceptionId: "C09-M5", value: "ten_in_laksh" },
      ],
      solution: {
        steps: [
          t`Kavaratti, in the main group, is the capital of Lakshadweep.`,
          t`Lakshadweep is built of coral; the drowned mountain range is the Andaman and Nicobar chain.`,
          t`The Nine Degree Channel lies between the main group and Minicoy; the Eight Degree Channel parts Minicoy from the Maldives. The Ten Degree Channel is in the Bay of Bengal.`,
        ],
      },
    },
    {
      id: "C09-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 271645f7" },
      stem: t`Which one of the following is India's only active volcano?`,
      verify: { kind: "value", inputs: {  }, params: { q: "volcano" } },
      options: [
        { key: "A", text: t`Saddle Peak`, correct: false, misconceptionId: "C09-M3", value: "saddle_peak" },
        { key: "B", text: t`Narcondam Island`, correct: false, misconceptionId: "C09-M4", value: "narcondam" },
        { key: "C", text: t`Barren Island`, correct: true, value: "barren" },
        { key: "D", text: t`Minicoy Island`, correct: false, misconceptionId: "C09-M1", value: "minicoy" },
      ],
      solution: {
        steps: [
          t`Barren Island, in the Andaman Sea east of the Andamans, is India's only active volcano.`,
          t`Narcondam, farther north-east, has no recorded eruption and is classed as dormant.`,
          t`Saddle Peak is the Andamans' highest point, not a volcano, and Minicoy is a coral island of Lakshadweep.`,
        ],
      },
    },
    {
      id: "C09-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 55364d61" },
      stem: t`Consider the following statements: (1) Himachal Pradesh shares a border with Pakistan. (2) Himachal Pradesh shares a border with China. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "hp" } },
      options: [
        { key: "A", text: t`1 only`, correct: false, misconceptionId: "C09-M9", value: "one_only" },
        { key: "B", text: t`Both 1 and 2`, correct: false, misconceptionId: "C09-M8", value: "both_true" },
        { key: "C", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C09-M10", value: "neither_true" },
        { key: "D", text: t`2 only`, correct: true, value: "two_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is wrong: Punjab and Jammu and Kashmir lie between Himachal Pradesh and Pakistan.`,
          t`Statement 2 is correct: Himachal Pradesh borders China (Tibet) to its east.`,
          t`The states on the Pakistan border are Gujarat, Rajasthan and Punjab.`,
        ],
      },
    },
    {
      id: "C09-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2024 Sep f32cb7f7" },
      stem: t`Which one of the following statements about the Andaman and Nicobar Islands is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "andaman" } },
      options: [
        { key: "A", text: t`They are coral islands, like the Lakshadweep group.`, correct: false, misconceptionId: "C09-M2", value: "an_coral" },
        { key: "B", text: t`Saddle Peak, on North Andaman, is their highest point.`, correct: true, value: "saddle_highest" },
        { key: "C", text: t`Narcondam Island, among them, is an active volcano.`, correct: false, misconceptionId: "C09-M4", value: "narcondam_active" },
        { key: "D", text: t`The Ten Degree Channel parts them from Sumatra.`, correct: false, misconceptionId: "C09-M6", value: "ten_to_sumatra" },
      ],
      solution: {
        steps: [
          t`Saddle Peak, on North Andaman, is the highest point of the islands.`,
          t`The islands are raised mountain tops fringed by coral, and Narcondam is classed as dormant.`,
          t`The Ten Degree Channel lies between the Andaman and Nicobar groups; the Six Degree Channel parts Great Nicobar from Sumatra.`,
        ],
      },
    },
  ],
};
