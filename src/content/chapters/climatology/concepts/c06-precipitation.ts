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

/** Sleet: a layer above freezing over a layer below freezing near the ground; y is height, not to scale. */
const sleetFigure: Figure = {
  alt: "A column of air above the ground in two layers. The upper layer is above 0 °C and raindrops fall through it. The lower layer, next to the ground, is below 0 °C; the raindrops freeze in it and reach the ground as small ice pellets.",
  axes: "none",
  view: { x: [0, 10], y: [-0.7, 6.2] },
  elements: [
    { kind: "segment", from: [0, 0.4], to: [10, 0.4], tone: "muted", step: 1 },
    { kind: "label", at: [5, 0.4], label: "Ground", labelAt: "s", step: 1 },
    { kind: "area", points: [[0.3, 3.2], [9.7, 3.2], [9.7, 6], [0.3, 6]], tone: "bad", step: 2 },
    { kind: "label", at: [7.2, 4.4], label: "Above 0 °C", labelAt: "e", tone: "bad", step: 2 },
    { kind: "area", points: [[0.3, 0.45], [9.7, 0.45], [9.7, 3.15], [0.3, 3.15]], tone: "accent", step: 2 },
    { kind: "label", at: [7.2, 1.6], label: "Below 0 °C", labelAt: "e", tone: "accent", step: 2 },
    { kind: "vector", from: [2.2, 5.6], to: [2.2, 0.8], tone: "muted", step: 3 },
    { kind: "point", at: [2.2, 5.0], tone: "bad", step: 3 },
    { kind: "point", at: [2.2, 4.0], tone: "bad", step: 3 },
    { kind: "label", at: [2.6, 4.5], label: "Raindrops", labelAt: "e", step: 3 },
    { kind: "point", at: [2.2, 2.4], hollow: true, tone: "accent", step: 4 },
    { kind: "point", at: [2.2, 1.4], hollow: true, tone: "accent", step: 4 },
    { kind: "label", at: [2.6, 1.9], label: "Ice pellets", labelAt: "e", step: 4 },
  ],
};

/** Convectional rain: heated ground, rising air, a cumulonimbus (C05's cloud shape) and a short, heavy shower. */
const convectionFigure: Figure = {
  alt: "Heated ground warms the air above it, which rises in currents from both sides into a towering cumulonimbus cloud with a spreading top. Heavy rain falls from the cloud's base.",
  axes: "none",
  view: { x: [-1.5, 11.5], y: [-1, 7.4] },
  elements: [
    { kind: "area", points: [[-1.2, -0.4], [11.2, -0.4], [11.2, 0], [-1.2, 0]], tone: "bad", step: 1 },
    { kind: "label", at: [8.8, -0.4], label: "Heated ground", labelAt: "s", tone: "bad", step: 1 },
    { kind: "vector", from: [2.2, 0.2], to: [3.6, 2.7], tone: "bad", step: 1 },
    { kind: "vector", from: [7.8, 0.2], to: [6.4, 2.7], tone: "bad", step: 1 },
    { kind: "label", at: [7.6, 1.3], label: "Rising air", labelAt: "e", step: 1 },
    { kind: "area", points: [[3.4, 3.0], [6.6, 3.0], [6.9, 3.4], [6.8, 3.9], [7.0, 4.4], [6.7, 4.9], [6.8, 5.4], [6.5, 5.7], [8.0, 6.1], [8.2, 6.6], [1.8, 6.6], [2.0, 6.1], [3.5, 5.7], [3.2, 5.4], [3.3, 4.9], [3.0, 4.4], [3.2, 3.9], [3.1, 3.4]], tone: "bad", step: 2 },
    { kind: "label", at: [5, 6.6], label: "Cumulonimbus", labelAt: "n", step: 2 },
    { kind: "segment", from: [4.4, 2.8], to: [4.2, 1.0], dashed: true, tone: "accent", step: 3 },
    { kind: "segment", from: [5.0, 2.8], to: [4.8, 1.0], dashed: true, tone: "accent", step: 3 },
    { kind: "segment", from: [5.6, 2.8], to: [5.4, 1.0], dashed: true, tone: "accent", step: 3 },
    { kind: "label", at: [4.8, 0.9], label: "Heavy rain", labelAt: "s", tone: "accent", step: 3 },
  ],
};

/** Orographic rain: a moist wind from the left climbs a range, rains on the windward slope; rain shadow beyond. */
const reliefFigure: Figure = {
  alt: "A mountain range in cross-section. A moist wind from the left climbs the windward slope; a cloud forms over the upper slope and rain falls on it. The air then sinks down the leeward slope on the right and warms. Beyond the leeward foot lies the dry rain-shadow area.",
  axes: "none",
  view: { x: [-1, 11.6], y: [-0.9, 6.2] },
  elements: [
    { kind: "segment", from: [-1, 0.4], to: [11.6, 0.4], tone: "muted", step: 1 },
    { kind: "area", points: [[2.2, 0.4], [5.2, 4.6], [8.2, 0.4]], tone: "muted", step: 1 },
    { kind: "vector", from: [-0.8, 1], to: [1.5, 1], step: 1 },
    { kind: "label", at: [0.35, 1], label: "Moist wind", labelAt: "n", step: 1 },
    { kind: "vector", from: [1.6, 0.85], to: [2.6, 2.25], step: 1 },
    { kind: "label", at: [3.4, 0.4], label: "Windward", labelAt: "s", step: 1 },
    { kind: "area", points: [[2.9, 3.5], [4.4, 3.5], [4.7, 3.9], [4.4, 4.4], [3.8, 4.7], [3.1, 4.6], [2.7, 4.3], [2.6, 3.9]], tone: "bad", step: 2 },
    { kind: "segment", from: [3.2, 3.4], to: [3.2, 1.8], dashed: true, tone: "accent", step: 2 },
    { kind: "segment", from: [3.7, 3.4], to: [3.7, 2.5], dashed: true, tone: "accent", step: 2 },
    { kind: "label", at: [3.0, 3.0], label: "Rain", labelAt: "w", tone: "accent", step: 2 },
    { kind: "vector", from: [6.0, 4.1], to: [7.9, 1.5], tone: "bad", step: 3 },
    { kind: "label", at: [6.6, 0.4], label: "Leeward", labelAt: "s", step: 3 },
    { kind: "label", at: [7.2, 3.0], label: "Sinks, warms", labelAt: "e", step: 3 },
    { kind: "area", points: [[8.4, 0.4], [11.4, 0.4], [11.4, 0.6], [8.4, 0.6]], tone: "bad", step: 5 },
    { kind: "label", at: [9.9, 0.6], label: "Rain shadow", labelAt: "n", tone: "bad", step: 5 },
  ],
};

// Coordinates (decimal degrees, looked up): the Western Ghats' crest as drawn in india-physical C03 (near the Tapi
// 73.85E 21.0N, Kalsubai 73.711E 19.601N, Mahabaleshwar 73.656E 17.924N, Amboli 74.0E 15.96N, Kudremukh 75.27E
// 13.13N); Mumbai 72.877E 19.076N, Pune 73.857E 18.520N.
const GHATS_NORTH: [number, number][] = [[73.85, 21.0], [73.711, 19.601], [73.656, 17.924], [74.0, 15.96], [75.27, 13.13]];

/** The rain shadow of the Western Ghats in the south-west monsoon. */
const ghatsMap: Figure = indiaFigure(
  "A map of western India. Arrows show the south-west monsoon blowing from the Arabian Sea towards the coast. Mumbai is on the coast and Mahabaleshwar on the crest of the Western Ghats. Pune lies just east of the crest, on the leeward side, with the rain-shadow area of the plateau marked to its north-east.",
  [
    { kind: "curve", points: GHATS_NORTH.map(([lon, lat]) => geo(lon, lat)), tone: "good", step: 1 },
    note(74.2, 15.9, "Western Ghats", "e", 1, "good"),
    { kind: "vector", from: geo(68.8, 16.6), to: geo(72.2, 17.8), step: 1 },
    { kind: "vector", from: geo(69.0, 14.8), to: geo(72.6, 16.0), step: 1 },
    note(69.8, 17.7, "SW monsoon", "n", 1),
    place(72.877, 19.076, "Mumbai", "w", 2),
    place(73.656, 17.924, "Mahabaleshwar", "e", 3),
    place(73.857, 18.52, "Pune", "e", 4),
    note(76.4, 19.3, "Rain shadow", "n", 4, "bad"),
  ],
  { lon: [68, 80], lat: [14, 22] },
);

/** Frontal rain: warm air from the left glides up over a wedge of cold air; cloud and rain along the front. */
const frontFigure: Figure = {
  alt: "A cross-section of a front. A wedge of cold air lies on the right, its sloping upper surface the front. Warm air from the left glides up over the wedge, and a long sheet of cloud forms above the front, with rain falling from it through the cold air to the ground.",
  axes: "none",
  view: { x: [-0.5, 11], y: [-0.9, 6.2] },
  elements: [
    { kind: "segment", from: [-0.5, 0.4], to: [11, 0.4], tone: "muted", step: 1 },
    { kind: "area", points: [[3, 0.4], [10.8, 0.4], [10.8, 3.7]], tone: "accent", step: 1 },
    { kind: "label", at: [9.4, 0.5], label: "Cold air", labelAt: "n", tone: "accent", step: 1 },
    { kind: "label", at: [1.2, 2.2], label: "Warm air", labelAt: "n", tone: "bad", step: 1 },
    { kind: "label", at: [3, 0.4], label: "Front", labelAt: "s", step: 1 },
    { kind: "vector", from: [2.2, 0.95], to: [5.0, 2.15], tone: "bad", step: 2 },
    { kind: "area", points: [[5.4, 2.6], [9.8, 4.45], [10.1, 4.9], [9.6, 5.25], [5.6, 3.55], [5.1, 3.1]], tone: "bad", step: 3 },
    { kind: "label", at: [9.6, 5.25], label: "Cloud", labelAt: "n", step: 3 },
    { kind: "segment", from: [6.2, 2.9], to: [6.0, 0.5], dashed: true, tone: "accent", step: 3 },
    { kind: "segment", from: [6.8, 3.15], to: [6.6, 0.5], dashed: true, tone: "accent", step: 3 },
    { kind: "segment", from: [7.4, 3.4], to: [7.2, 0.5], dashed: true, tone: "accent", step: 3 },
  ],
};

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`Hail can fall on a hot April afternoon, when the air at the ground is far above freezing. How can lumps of ice fall on a hot day?`,
    reveal: t`Hail comes from tall cumulonimbus clouds, whose tops reach air far below 0 °C. Strong rising air holds the hailstones up there while they grow, until they are too heavy to hold; large ones fall too fast to melt away on the way down.`,
  },
  explanation: {
    intuition: [
      t`Cloud droplets grow until the air can no longer hold them up; then they fall: **precipitation**.`,
      t`It falls as rain, or, where the air is cold enough, as snow, sleet or hail.`,
      t`For rain, moist air must rise and cool; three things can lift it.`,
      t`Heated ground makes the air rise by itself: **convectional** rain.`,
      t`A mountain forces moist wind up its slope: **orographic** or relief rain.`,
      t`Warm air is pushed up over cold air where the two meet: **cyclonic** or frontal rain.`,
    ],
    formal: [
      {
        title: "What precipitation is",
        points: [
          t`In a cloud, vapour keeps condensing on the droplets, and they grow.`,
          t`When the air can no longer hold them up against gravity, they fall to the Earth's surface.`,
          t`This release of moisture after condensation is **precipitation**; it falls as liquid or as solid.`,
          t`Which form reaches the ground depends chiefly on the temperature in the cloud and in the air below it.`,
          t`By what lifts the moist air, rainfall is of three main types: convectional, orographic or relief, and cyclonic or frontal.`,
        ],
      },
      {
        title: "Rain, drizzle and snow",
        points: [
          t`Precipitation as water is **rainfall**, the commonest form.`,
          t`**Drizzle** is rain of very fine drops from low clouds.`,
          t`Below 0 °C, vapour is released as tiny hexagonal ice crystals, which join into flakes: **snowfall**.`,
          t`Sleet and hail are less common, and sporadic: they come now and then, here and there.`,
        ],
      },
      {
        title: "Sleet",
        points: [
          t`**Sleet** is frozen raindrops and refrozen melted snow-water.`,
          t`It forms when a layer of air above freezing lies over a layer below freezing near the ground.`,
          t`Raindrops leaving the warmer air fall into the colder air below.`,
          t`They freeze there, and land as small pellets of ice no bigger than the drops.`,
        ],
        figure: sleetFigure,
      },
      {
        title: "Hail",
        points: [
          t`**Hailstones** are rounded lumps of ice, formed as rainwater passes through colder layers of air.`,
          t`They fall from tall cumulonimbus clouds, whose tops reach air far below 0 °C.`,
          t`Strong rising air in the cloud carries a growing hailstone up and down, and each trip adds a coat of ice.`,
          t`So a hailstone cut open shows several concentric layers of ice, one over the other.`,
          t`Hail comes with thunderstorms, which grow from strong convection on hot, moist days.`,
        ],
      },
      {
        title: "Convectional rain",
        points: [
          t`Air heated by the hot ground becomes light and rises in **convection currents**, upward streams of warm air.`,
          t`As it rises, it expands and cools, and its vapour condenses into tall cumulus and cumulonimbus clouds.`,
          t`Heavy rain falls with thunder and lightning, but it does not last long.`,
          t`It is common in summer and in the hotter part of the day, often in the afternoon.`,
          t`It is very common in the equatorial belt, where it rains almost daily.`,
          t`It is also common in summer in the interiors of the continents, mostly in the northern hemisphere.`,
        ],
        figure: convectionFigure,
      },
      {
        title: "Orographic or relief rain",
        points: [
          t`Moist air meeting a mountain is forced up the slope facing the wind, the **windward** slope.`,
          t`Rising, it expands and cools, its moisture condenses, and the windward slope gets heavy rain.`,
          t`The air then comes down the far slope, the **leeward** slope, and its temperature rises.`,
          t`Warmer air can hold more moisture, so the leeward slope stays dry.`,
          t`This drier area on the leeward side is the **rain-shadow area**.`,
          t`The sinking air can reach the foot as a warm, dry wind, like the Chinook and the Foehn.`,
        ],
        figure: reliefFigure,
      },
      {
        title: "Relief rain in India",
        points: [
          t`In the **south-west monsoon**, moist summer winds blow from the Arabian Sea onto the Western Ghats.`,
          t`Mumbai, on the coast, gets heavy rain as the wind starts to rise.`,
          t`Mahabaleshwar, on the crest of the Ghats, gets well over 5,000 mm in a year.`,
          t`Pune, less than 100 km away on the leeward side, lies in the rain shadow and gets under 1,000 mm.`,
          t`Mawsynram and Cherrapunji, on the southern slopes of the Khasi hills in Meghalaya, are among the wettest places on Earth.`,
          t`Leh, beyond the Great Himalaya, lies in the mountains' deep rain shadow and is a cold desert.`,
        ],
        figure: ghatsMap,
      },
      {
        title: "Cyclonic or frontal rain",
        points: [
          t`An **air mass** is a large body of air with much the same temperature and moisture; a **front** is where two meet.`,
          t`Warm air is lighter, so it glides up over the wedge of cold air along the front.`,
          t`Rising, it cools, and cloud forms along the front, giving rain over a wide area.`,
          t`Fronts form in the middle latitudes, and temperate cyclones grow along them: hence the name cyclonic rain.`,
          t`Ahead of a warm front, rain is usually steady and long, from thick layer clouds such as nimbostratus.`,
          t`At a cold front, cold air pushes the warm air up sharply, and cumulus clouds give showers.`,
        ],
        figure: frontFigure,
      },
      {
        title: "World distribution of rainfall",
        points: [
          t`Rainfall generally decreases from the equator towards the poles.`,
          t`Coastal areas generally get more rain than the interiors of the continents, and the oceans more than the land.`,
          t`Between 35° and 40° N and S, rain is heavier on the eastern coasts and decreases towards the west.`,
          t`Between 45° and 65° N and S, the **westerlies**, winds from the west, bring rain first to the western margins; it decreases eastwards.`,
          t`Where mountains run parallel to a coast, rain is heavier on the windward coastal plain and less on the leeward side.`,
          t`Hot deserts lie usually between 15° and 30° N and S, and reach the western coasts of the continents.`,
        ],
      },
      {
        title: "Rainfall zones",
        points: [
          t`Over 200 cm a year: the equatorial belt, the monsoon coasts, and windward west-coast mountains of the cool temperate zone.`,
          t`Moderate, 100 to 200 cm: many interior and coastal areas of the continents.`,
          t`50 to 100 cm: the central parts of tropical lands, and the eastern and interior parts of temperate lands.`,
          t`Under 50 cm: rain-shadow areas in the interiors of the continents, and the high latitudes.`,
          t`In the equatorial belt and the west of the cool temperate lands, rain is spread through the year.`,
          t`Deserts form under the dry high-pressure belts near 30°, in rain shadows such as Patagonia's, and beside cold currents, as the Atacama does.`,
        ],
      },
    ],
    worked: {
      prompt: t`Name the type of rainfall in each case. (a) In the Congo basin, towering clouds build on a hot afternoon and a short thunderstorm follows. (b) The monsoon wind from the Bay of Bengal climbs the Khasi hills and drenches Mawsynram. (c) Over Britain in winter, warm air glides up over colder air and rain falls steadily all day.`,
      steps: [
        t`Ask what lifted the moist air: heat from the ground, a mountain, or another air mass.`,
        t`(a) The hot ground heated the air, which rose in convection currents: **convectional** rain.`,
        t`(b) The Khasi hills forced the moist wind up their slopes: **orographic** or relief rain.`,
        t`(c) The warm air rose over the cold air along a front: **cyclonic** or frontal rain.`,
      ],
      answer: t`(a) Convectional, (b) orographic or relief, (c) cyclonic or frontal.`,
    },
    visualSpec: t`Drag a moist wind towards a mountain, over heated ground, or into a wedge of cold air, and watch where the air rises, where cloud and rain form, and where the rain shadow falls.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Gets sleet's layers backwards: thinks sleet forms when a layer of air below freezing lies above warmer air near the ground.",
      remediation: "Sleet needs the reverse: air above 0 °C higher up, over a layer below 0 °C near the ground. Raindrops from the warm layer freeze in the cold one and land as small ice pellets.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Takes sleet for snow that partly melts as it falls into warmer air near the ground, so denies that sleet is frozen raindrops and puts the freezing air on top.",
      remediation: "Sleet is frozen raindrops and refrozen melted snow-water. Rain falling from warmer air above freezes in a layer below 0 °C near the ground.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Mixes up the solid forms of precipitation: takes sleet or hail for snow, ice crystals formed where all the air is below 0 °C, and sees no part for a warmer layer or for layers of ice.",
      remediation: "Snow forms as hexagonal ice crystals below 0 °C. Sleet is raindrops frozen in a cold layer near the ground; hailstones are lumps of ice with several concentric layers.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C06-M4",
      mistake: "Thinks sinking air gives rain: that air coming down a mountain's leeward slope, or along a front, cools and drops its moisture, so the leeward side is the wet one.",
      remediation: "Rising air expands and cools, and its vapour condenses. Sinking air warms, so it can hold more vapour: the leeward side stays dry, in the rain shadow.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C06-M5",
      mistake: "Mixes up what lifts the air in each type: gives a mountain's windward rain and rain shadow to convectional or cyclonic rain.",
      remediation: "Each type is named for what lifts the moist air. Heated ground gives convectional rain; a mountain gives relief rain and the rain shadow beyond it; a front gives cyclonic rain.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M6",
      mistake: "Swaps convectional and frontal rain: gives convectional rain the steady, long rain of a wide sheet of layer cloud, and frontal rain the short, heavy showers of air heated by the ground.",
      remediation: "Convectional rain comes from air heated by the ground: short, heavy showers with thunder. Frontal rain comes from warm air gliding over cold air along a front: often steady rain over a wide area.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M7",
      mistake: "Gets the lifting at a front backwards: thinks the cold air is lifted over the warm air, which stays near the ground.",
      remediation: "Warm air is lighter than cold air. At a front the warm air glides up over the wedge of cold air, cools, and gives cloud and rain.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Does not tie convectional rain to strong heating: puts it, with its thunderstorms and hail, in winter or on cold nights, or takes the equatorial belt's daily rain for relief rain.",
      remediation: "Convectional rain needs strongly heated ground: it is common in summer, in the hotter part of the day, and in the equatorial belt, where it rains almost daily.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C06-M9",
      mistake: "Gets the broad pattern of rainfall wrong: thinks rain increases towards the poles or inland, or that the land east of a coastal range is dry only for being far from the sea.",
      remediation: "Rainfall generally decreases from the equator towards the poles and from the coasts inland. Where mountains run along a coast, the leeward side is drier still because it lies in their rain shadow.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M10",
      mistake: "Mixes up the words windward and leeward: takes the leeward side for the side facing the wind.",
      remediation: "The windward side faces the wind and gets the rain; the leeward side is away from the wind. For the south-west monsoon, the east of the Western Ghats is the leeward side.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2025 Apr dc198d96" },
      stem: t`Consider the following statements about sleet: (1) Sleet is frozen raindrops and refrozen melted snow-water; (2) It occurs when a layer of air with a temperature below freezing point lies over a warm layer near the ground. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sleet" } },
      options: [
        { key: "A", text: t`1 only`, correct: true, value: "one_only" },
        { key: "B", text: t`2 only`, correct: false, misconceptionId: "C06-M2", value: "two_only" },
        { key: "C", text: t`Both 1 and 2`, correct: false, misconceptionId: "C06-M1", value: "both" },
        { key: "D", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C06-M3", value: "neither" },
      ],
      solution: {
        steps: [
          t`Statement 1 is NCERT's definition of sleet: it is correct.`,
          t`Sleet needs the layers the other way round: air above freezing higher up, over a layer below freezing near the ground.`,
          t`Raindrops from the warm layer freeze in the cold one, so statement 2 is wrong: only statement 1 is correct.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about sleet and hail is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "hail" } },
      options: [
        { key: "A", text: t`Sleet forms where freezing air lies above warmer air near the ground`, correct: false, misconceptionId: "C06-M1", value: "sleet_cold_above" },
        { key: "B", text: t`Hail falls mostly on cold, calm winter nights`, correct: false, misconceptionId: "C06-M8", value: "hail_winter_nights" },
        { key: "C", text: t`Hailstones have several concentric layers of ice, one over the other`, correct: true, value: "hail_layers" },
        { key: "D", text: t`Hail is made of six-sided crystals joined into flakes, like snow`, correct: false, misconceptionId: "C06-M3", value: "hail_snow_crystals" },
      ],
      solution: {
        steps: [
          t`Hailstones grow as they are carried up and down in a tall cumulonimbus cloud, gaining a coat of ice each time.`,
          t`So they have several concentric layers of ice; flakes of six-sided crystals are snow.`,
          t`Hail comes with thunderstorms on hot, moist days, and sleet needs warm air above a freezing layer near the ground.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 1d1dda3c" },
      stem: t`Assertion (A): Rainfall is scanty to the east of the Western Ghats in the south-west monsoon. Reason (R): The east of the Western Ghats is on the leeward side.`,
      verify: { kind: "value", inputs: {  }, params: { q: "ghats" } },
      options: [
        { key: "A", text: t`Both A and R are true, and R is the correct explanation of A`, correct: true, value: "both_true_explains" },
        { key: "B", text: t`Both A and R are true, but R is not the correct explanation of A`, correct: false, misconceptionId: "C06-M9", value: "both_true_not_explains" },
        { key: "C", text: t`A is true, but R is false`, correct: false, misconceptionId: "C06-M10", value: "a_true_r_false" },
        { key: "D", text: t`A is false, but R is true`, correct: false, misconceptionId: "C06-M4", value: "a_false_r_true" },
      ],
      solution: {
        steps: [
          t`The moist monsoon wind from the Arabian Sea rises up the western, windward slopes of the Ghats and sheds its rain there.`,
          t`The east of the Ghats is the leeward side: the air sinks there and warms, so it gives little rain.`,
          t`So A and R are both true, and R explains A: the land east of the Ghats lies in the rain shadow.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice d34d117c" },
      stem: t`Which one of the following statements about convectional rain is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "convection" } },
      options: [
        { key: "A", text: t`It falls on a mountain's windward slope, leaving a rain shadow beyond`, correct: false, misconceptionId: "C06-M5", value: "windward_shadow" },
        { key: "B", text: t`Heated air rises, and heavy rain falls that does not last long`, correct: true, value: "heated_rises_short" },
        { key: "C", text: t`It falls gently and steadily for hours from a wide sheet of layer cloud`, correct: false, misconceptionId: "C06-M6", value: "steady_layer" },
        { key: "D", text: t`It is commonest in winter, when the ground is at its coolest`, correct: false, misconceptionId: "C06-M8", value: "winter_cool" },
      ],
      solution: {
        steps: [
          t`In convectional rain, air heated by the ground rises, cools, and builds cumulus and cumulonimbus clouds.`,
          t`Heavy rain falls with thunder and lightning, but does not last long; it is common in summer afternoons.`,
          t`The rain shadow belongs to relief rain; long, steady rain from a sheet of layer cloud is frontal rain.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice e3f261cd" },
      stem: t`Which one of the following statements about cyclonic or frontal rain is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "frontal" } },
      options: [
        { key: "A", text: t`At a front the cold air is lifted over the warm air, which stays near the ground`, correct: false, misconceptionId: "C06-M7", value: "cold_lifted" },
        { key: "B", text: t`It comes as short afternoon showers from air heated by the hot ground`, correct: false, misconceptionId: "C06-M6", value: "afternoon_heated" },
        { key: "C", text: t`Its rain falls where air sinks along the front and cools`, correct: false, misconceptionId: "C06-M4", value: "sinks_cools" },
        { key: "D", text: t`It is common in the middle latitudes, where fronts form between air masses`, correct: true, value: "middle_latitudes" },
      ],
      solution: {
        steps: [
          t`Fronts form in the middle latitudes, where warm and cold air masses meet.`,
          t`The lighter warm air glides up over the cold air, cools, and gives cloud and rain over a wide area.`,
          t`Rain comes from rising air, not sinking air; short showers from heated ground are convectional rain.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 189be072" },
      stem: t`Which one of the following statements about the world distribution of rainfall is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "distribution" } },
      options: [
        { key: "A", text: t`Rainfall generally increases from the equator towards the poles`, correct: false, misconceptionId: "C06-M9", value: "rises_polewards" },
        { key: "B", text: t`Where mountains run along a coast, their leeward side gets more rain than the coastal plain`, correct: false, misconceptionId: "C06-M4", value: "leeward_wetter" },
        { key: "C", text: t`Between 45° and 65° N, rain is heavier on continents' western margins than farther east`, correct: true, value: "westerlies_west" },
        { key: "D", text: t`The heavy rain of the equatorial belt is mostly relief rain, from its mountains`, correct: false, misconceptionId: "C06-M8", value: "equator_relief" },
      ],
      solution: {
        steps: [
          t`Between 45° and 65° N and S, the westerlies bring rain first to the western margins, and it decreases eastwards.`,
          t`Rainfall generally decreases towards the poles, and the windward coastal plain is wetter than the leeward side.`,
          t`The equatorial belt's heavy, almost daily rain is convectional.`,
        ],
      },
    },
  ],
};
