import type { Concept, Figure, FigureElement } from "../../../types.ts";

const t = String.raw;

/** A rectangle from x0 to x1 and y0 to y1, as an area (a chart's box must scale its two axes separately). */
const rect = (x0: number, x1: number, y0: number, y1: number, extra: Omit<FigureElement, "kind" | "points">): FigureElement =>
  ({ kind: "area", points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], ...extra }) as FigureElement;

/**
 * Where NCERT places each Koeppen group, northern hemisphere, as latitude bars (NCERT Class 11 FPG ch. 11):
 * A between the tropics (0 to 23.5 degrees), B 15 to 60, C 30 to 50 (continental margins), D 40 to 70 (large northern
 * continents), E beyond 70. The bars overlap: a group is set by temperature and rain, not by latitude alone.
 */
const groupsFigure: Figure = {
  alt: "A bar chart of latitude, from 0° at the equator to 90° N at the pole, with one bar for each Köppen group. A, tropical, runs from 0° to about 23.5°. B, dry, from about 15° to 60°. C, warm temperate, from about 30° to 50°. D, cold snow forest, from about 40° to 70°. E, polar, from about 70° to 90°. The bars overlap.",
  axes: "none",
  chart: { x: 10, y: 100, xTitle: "Latitude (°N)" },
  view: { x: [0, 90], y: [0, 10] },
  elements: [
    rect(0, 23.5, 8.2, 9.4, { label: "A Tropical", tone: "bad", step: 2 }),
    rect(15, 60, 6.4, 7.6, { label: "B Dry", tone: "muted", step: 3 }),
    rect(30, 50, 4.6, 5.8, { label: "C", tone: "good", step: 4 }),
    { kind: "label", at: [51, 5.2], label: "Warm temperate", labelAt: "e", tone: "good", step: 4 },
    rect(40, 70, 2.8, 4.0, { label: "D", step: 5 }),
    { kind: "label", at: [39, 3.4], label: "Cold snow forest", labelAt: "w", step: 5 },
    rect(70, 90, 1.0, 2.2, { label: "E Polar", tone: "muted", step: 6 }),
  ],
};

/**
 * Koeppen's temperature limits (NCERT Table 11.1) on one temperature scale. Left column, the coldest month's mean:
 * A at 18 degrees C or higher, C above -3 but below 18, D at -3 or below. Right column, the warmest month's mean:
 * E when it is below 10 degrees C.
 */
const limitsFigure: Figure = {
  alt: "A temperature scale in °C from −20 to 30, with two columns. The left column is for the coldest month's average: A, tropical, from 18 °C up; C, warm temperate, from −3 °C to 18 °C; D, cold snow forest, below −3 °C. The right column is for the warmest month's average: below 10 °C the climate is E, polar; above 10 °C it is not E.",
  axes: "none",
  chart: { x: 100, y: 15, yTitle: "°C" },
  view: { x: [0.5, 11.2], y: [-20, 36] },
  elements: [
    { kind: "label", at: [3.0, 31.5], label: "Coldest month", labelAt: "n", step: 1 },
    rect(0.8, 5.2, 18, 30, { label: "A Tropical", tone: "bad", step: 1 }),
    { kind: "label", at: [5.3, 18], label: "18 °C", labelAt: "e", step: 1 },
    rect(0.8, 5.2, -3, 18, { label: "C Warm temperate", tone: "good", step: 2 }),
    rect(0.8, 5.2, -20, -3, { label: "D Cold snow forest", step: 3 }),
    { kind: "label", at: [5.3, -3], label: "−3 °C", labelAt: "e", step: 3 },
    { kind: "label", at: [9.1, 31.5], label: "Warmest month", labelAt: "n", step: 4 },
    rect(7.4, 10.8, 10, 30, { label: "not E", tone: "muted", step: 4 }),
    rect(7.4, 10.8, -20, 10, { label: "E Polar", tone: "muted", step: 4 }),
    { kind: "label", at: [7.3, 10], label: "10 °C", labelAt: "w", step: 4 },
  ],
};

// Climographs: a typical pattern for each climate in the northern hemisphere, not one station's data. Rain bars are
// on each panel's own scale; the temperature line uses one scale in both panels (0.13 units a degree), so the dashed
// 18 °C line (Koeppen's A limit) sits at the same height above each baseline. Shapes follow NCERT's text: the
// Mediterranean's summer months average about 25 °C with rain in winter; the monsoon lands are hot all year with
// heavy summer rain and a dry winter.
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const PER_DEGREE = 0.13;
const q = (v: number) => Math.round(v * 1000) / 1000;

function panel(base: number, rain: number[], temps: number[], step: number): FigureElement[] {
  const bars: FigureElement[] = rain
    .map((h, i) => ({ h, i }))
    .filter(({ h }) => h > 0)
    .map(({ h, i }) => ({ kind: "box", at: [i + 0.5, q(base + h / 2)], w: 0.7, h, tone: "accent", step }) as FigureElement);
  const line: FigureElement = {
    kind: "curve",
    points: temps.map((c, i) => [i + 0.5, q(base + c * PER_DEGREE)]),
    tone: "bad",
    step,
  };
  return [...bars, line];
}

function frame(base: number): FigureElement[] {
  return [
    { kind: "segment", from: [0, base], to: [12, base], tone: "muted", step: 1 },
    ...MONTHS.map((m, i): FigureElement => ({ kind: "label", at: [i + 0.5, base], label: m, labelAt: "s", tone: "muted", step: 1 })),
  ];
}

function line18(base: number): FigureElement[] {
  const y = q(base + 18 * PER_DEGREE);
  return [
    { kind: "segment", from: [0, y], to: [12, y], dashed: true, tone: "bad", step: 4 },
    { kind: "label", at: [12.15, y], label: "18 °C", labelAt: "e", tone: "bad", step: 4 },
  ];
}

const TOP = 7.4;
const BOTTOM = 1.0;
const climographFigure: Figure = {
  alt: "Two climographs, typical patterns for the northern hemisphere, not one station's data. Each has a bar for each month's rain, January to December, and a red line for the monthly mean temperature. Top, the Mediterranean (Cs): tall bars from October to March, very short bars in June, July and August, marked dry summer; the tall bars of November to January are marked wet winter. Its temperature line rises from a cool winter to a summer peak. Bottom, the monsoon (Am): no bars from January to April, marked dry winter, then very tall bars from June to September, marked wet summer. Its temperature line stays high all year, peaking in May. A dashed line at 18 °C runs across both: the monsoon's temperature line stays above it all year; the Mediterranean's falls below it in winter.",
  axes: "none",
  view: { x: [-0.3, 14], y: [-0.8, 12.3] },
  elements: [
    ...frame(TOP),
    ...frame(BOTTOM),
    { kind: "label", at: [6, -0.1], label: "Typical patterns, northern hemisphere", labelAt: "s", tone: "muted", step: 1 },
    ...panel(TOP, [2.3, 2.0, 1.6, 1.2, 0.8, 0.4, 0.15, 0.3, 0.7, 1.5, 2.2, 2.5], [8, 9, 11, 14, 18, 22, 25, 25, 22, 17, 12, 9], 2),
    { kind: "label", at: [6, 11.0], label: "Mediterranean (Cs): winter rain", labelAt: "n", step: 2 },
    { kind: "label", at: [6.9, 7.9], label: "Dry summer", labelAt: "n", tone: "bad", step: 2 },
    { kind: "label", at: [10.9, 9.95], label: "Wet winter", labelAt: "n", tone: "accent", step: 2 },
    ...panel(BOTTOM, [0, 0, 0, 0, 0.1, 2.0, 3.3, 2.2, 1.4, 0.35, 0.05, 0], [24, 25, 27, 29, 30, 29, 27, 27, 27, 28, 27, 25], 3),
    { kind: "label", at: [6, 5.5], label: "Monsoon (Am): summer rain", labelAt: "n", step: 3 },
    { kind: "label", at: [2.0, 1.6], label: "Dry winter", labelAt: "n", tone: "bad", step: 3 },
    { kind: "label", at: [10.3, 2.2], label: "Wet summer", labelAt: "n", tone: "accent", step: 3 },
    { kind: "label", at: [1.8, 4.5], label: "Temperature", labelAt: "n", tone: "bad", step: 3 },
    ...line18(TOP),
    ...line18(BOTTOM),
  ],
};

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`Perth, in Australia, gets its heaviest rain in June and July. Rome, in Italy, gets its heaviest from October to December. Yet geographers give the two cities the same climate. How can that be?`,
    reveal: t`Perth is in the southern hemisphere, where June and July are winter. So both cities get their rain in the cool half of the year and have hot, dry summers: both have the **Mediterranean climate (Cs)**.`,
  },
  explanation: {
    intuition: [
      t`**Weather** is the state of the air at one time; **climate** is a place's weather averaged over a long period.`,
      t`Climates can be classified from observed data, by their causes, or for a set purpose.`,
      t`Köppen's scheme uses observed monthly temperature and precipitation, which he linked to vegetation.`,
      t`Capital letters name five groups: A tropical, B dry, C warm temperate, D cold snow forest, E polar.`,
      t`Small letters add when the dry season falls, making types such as Af or Cs.`,
      t`Each type has its own pattern of seasons: the Mediterranean is dry in summer, the monsoon lands in winter.`,
    ],
    formal: [
      {
        title: "Köppen's scheme",
        points: [
          t`The most widely used classification of climate is V. Köppen's, which NCERT spells Koeppen.`,
          t`Developed in 1918 and modified since, it is still popular and in use.`,
          t`Köppen saw a close link between the distribution of vegetation and climate.`,
          t`He chose values of temperature and precipitation and related them to the distribution of vegetation.`,
          t`So his scheme is **empirical**: based on observed mean annual and monthly temperature and precipitation.`,
          t`A **genetic** scheme sorts climates by their causes instead; an **applied** scheme serves one specific purpose.`,
        ],
      },
      {
        title: "Five groups and a sixth",
        points: [
          t`Köppen recognised five major groups: four are set by temperature, and one, B, by precipitation.`,
          t`**A, tropical:** between the Tropics of Cancer and Capricorn, hot and humid.`,
          t`**B, dry:** rain too low for plants to grow well, from about 15° to 60° north and south.`,
          t`**C, warm temperate:** about 30° to 50°, mainly on the eastern and western margins of continents.`,
          t`**D, cold snow forest:** the large continents of the northern hemisphere, about 40° to 70° N.`,
          t`**E, polar:** poleward of about 70°. A sixth letter, **H**, marks highlands, cold because of their height.`,
        ],
        figure: groupsFigure,
      },
      {
        title: "The limits of each group",
        points: [
          t`**A:** the coldest month averages 18 °C or higher.`,
          t`**C:** the coldest month averages above −3 °C but below 18 °C.`,
          t`**D:** the coldest month averages −3 °C or below.`,
          t`**E:** every month averages below 10 °C, so even the warmest month stays below 10 °C.`,
          t`**B:** potential evaporation exceeds precipitation, whatever the temperature.`,
          t`So test a place for B by its rain and for E by its warmest month; then its coldest month gives A, C or D.`,
        ],
        figure: limitsFigure,
      },
      {
        title: "Small letters: the types",
        points: [
          t`Small letters show the season of dryness: **f**, no dry season; **m**, monsoon, with a short dry season.`,
          t`**w** means a dry winter; **s** means a dry summer.`,
          t`So w and s name the dry season, not the rainy one: Cs is wet in winter.`,
          t`Further small letters, **a**, **b**, **c** and **d**, show how severe the temperature is.`,
          t`Dry climates take capitals: **S** for steppe, or semi-arid, and **W** for desert, as in BS and BW.`,
          t`NCERT's table pairs BSh and BWh with low latitudes, and BSk and BWk with the middle latitudes.`,
        ],
      },
      {
        title: "Tropical climates (A)",
        points: [
          t`A high noon sun all year and the Inter Tropical Convergence Zone (ITCZ) make the tropics hot and humid.`,
          t`**Tropical wet (Af):** near the equator, in the Amazon Basin, western equatorial Africa and the East Indies.`,
          t`Af has rain in every month, as afternoon thundershowers; days reach about 30 °C and nights about 20 °C.`,
          t`**Tropical monsoon (Am):** the Indian subcontinent, north-eastern South America and northern Australia.`,
          t`Am has heavy rain, mostly in summer, and a dry winter.`,
          t`**Tropical wet and dry (Aw):** north and south of Af; its winter dry season is longer than Am's, and it carries **savanna** grassland.`,
        ],
      },
      {
        title: "Monsoon lands: reversing winds",
        points: [
          t`In monsoon lands the winds reverse with the seasons.`,
          t`In summer, onshore winds from the sea bring heavy rain.`,
          t`In winter, offshore winds from the land bring mostly dry weather.`,
          t`The change goes with the ITCZ, which shifts north and south with the sun's apparent movement.`,
          t`Equatorial (Af) lands have no dry season: rain falls in every month.`,
          t`India's own monsoon has its own lesson: India's Climate and the Monsoon.`,
        ],
      },
      {
        title: "Dry climates (B)",
        points: [
          t`Dry climates cover a very large area, from about 15° to 60° north and south of the equator.`,
          t`From about 15° to 30°, they lie under the subtropical high, where sinking air and an inversion give no rain.`,
          t`Beside cold currents, as on South America's west coast, they reach the coast and extend nearer the equator.`,
          t`From about 35° to 60°, they lie inside continents, where moist sea winds do not reach, often ringed by mountains.`,
          t`**Steppe (BS)** gets a little more rain than **desert (BW)**: enough for sparse grassland.`,
          t`Rain in both is highly variable; in deserts it falls in short, intense thundershowers.`,
        ],
      },
      {
        title: "Warm temperate climates (C)",
        points: [
          t`C climates lie about 30° to 50°, mainly on continents' margins, with warm summers and mild winters.`,
          t`NCERT names four types: Cwa, Cs, Cfa and Cfb.`,
          t`**Humid subtropical with a dry winter (Cwa):** poleward of the tropics, in the north Indian plains and south China's interior plains.`,
          t`**Mediterranean (Cs):** on the western margins, about 30° to 40°.`,
          t`**Humid subtropical (Cfa), the China type:** on the eastern margins, in subtropical latitudes.`,
          t`**Marine west coast (Cfb), the British or West European type:** on west coasts, poleward of the Mediterranean.`,
        ],
      },
      {
        title: "The Mediterranean climate (Cs)",
        points: [
          t`It lies around the Mediterranean Sea and on west coasts at about 30° to 40°.`,
          t`Other examples are central California, central Chile and south-western Australia.`,
          t`In summer the subtropical high sits over it: summers are hot, dry and sunny.`,
          t`In winter the westerlies reach it and bring rain: winters are mild and rainy.`,
          t`Summer months average about 25 °C, and the year's rain is about 35 to 90 cm.`,
          t`Its sunny summers suit olives, grapes and citrus fruits.`,
        ],
      },
      {
        title: "Reading a climograph",
        points: [
          t`A **climograph** shows a place's year: a bar for each month's rain, a line for its mean temperature.`,
          t`Mediterranean lands get most rain in winter and little in their hot summer.`,
          t`Monsoon lands get heavy rain in summer and little or none in winter.`,
          t`The dashed line marks 18 °C: the monsoon land stays above it all year, so it is tropical (A).`,
          t`The Mediterranean's winter months fall below 18 °C but stay above −3 °C, so it is warm temperate (C).`,
          t`These are typical northern patterns; in the southern hemisphere the seasons fall six months apart.`,
        ],
        figure: climographFigure,
      },
      {
        title: "The China and British types",
        points: [
          t`The **humid subtropical (Cfa)** or China type lies on the eastern parts of continents in subtropical latitudes.`,
          t`In eastern Asia the monsoon modifies it, so many books call the China type monsoonal, with drier winters.`,
          t`Unstable air brings rain all year: thunderstorms in summer and frontal rain in winter, about 75 to 150 cm.`,
          t`It covers the eastern USA, southern and eastern China, southern Japan, north-eastern Argentina, coastal South Africa and eastern Australia.`,
          t`The **marine west coast (Cfb)** type lies on west coasts, poleward of the Mediterranean, as in north-western Europe.`,
          t`The sea keeps it moderate: winters warmer than its latitude suggests, small ranges, and precipitation all year.`,
        ],
      },
      {
        title: "Cold snow forest climates (D)",
        points: [
          t`D climates cover large continental areas of the northern hemisphere, about 40° to 70° N, in Europe, Asia and North America.`,
          t`The southern hemisphere has hardly any: it has little land at those latitudes.`,
          t`**Df**, cold with a humid winter: cold, snowy winters, a short frost-free season and a large annual range.`,
          t`**Dw**, cold with a dry winter: north-eastern Asia, where a strong winter high gives a monsoon-like reversal of winds.`,
          t`Winters grow more severe poleward.`,
          t`Its poleward belt of coniferous forest is the **taiga**; that part is called the taiga or sub-arctic climate.`,
        ],
      },
      {
        title: "Polar and highland climates",
        points: [
          t`Polar (E) climates lie poleward of about 70°, where every month averages below 10 °C.`,
          t`**Tundra (ET)** has no true summer, and its subsoil is permanently frozen: **permafrost**.`,
          t`Its short growing season supports only low-growing plants: mosses, lichens and small flowering plants.`,
          t`In summer the tundra has very long hours of daylight, yet it stays cool.`,
          t`**Ice cap (EF)**, over interior Greenland and Antarctica, stays below freezing even in summer, with very little precipitation.`,
          t`**Highland (H)** climates are set by height: climate types change in layers up a mountain.`,
        ],
      },
    ],
    worked: {
      prompt: t`A station on a west coast at about 35° N is not a dry climate. Its coldest month averages 9 °C and its warmest 24 °C. Its summers are dry, and its rain falls in winter. Give its Köppen group, type and code.`,
      steps: [
        t`It is not dry, so not B. Its warmest month, 24 °C, is above 10 °C, so not E.`,
        t`Its coldest month, 9 °C, is below 18 °C, so not A; it is above −3 °C, so not D. The group is **C**, warm temperate.`,
        t`Its dry season is summer, so the small letter is **s**.`,
        t`Cs is the **Mediterranean** climate, which fits a west coast at 30° to 40°.`,
      ],
      answer: t`Group C, warm temperate; the Mediterranean type, code Cs.`,
    },
    visualSpec: t`Slide a station's coldest and warmest monthly temperatures and its dry season, and watch its Köppen letters build up (C, then Cs), while its climograph's bars and line reshape and its place lights up on a latitude strip.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Reads Köppen's capital letters as English initials, C for cold and D for dry, instead of learning what each group's letter stands for.",
      remediation: "The capitals are labels, not initials: A tropical, B dry, C warm temperate, D cold snow forest, E polar. Dry climates are B, and C climates are warm, not cold.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M2",
      mistake: "Takes the small letters w and s for the rainy season (w, winter rain; s, summer rain), when they mark the dry season.",
      remediation: "Köppen's f means no dry season, m monsoon, w a dry winter and s a dry summer. So Cs, the Mediterranean, has a dry summer and its rain in winter.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Mixes up the temperature limits of Köppen's groups: gives a group another group's limit (18 °C belongs to A, −3 °C to D), or tests E by its coldest month.",
      remediation: "A: coldest month 18 °C or higher. C: coldest month above −3 °C but below 18 °C. D: coldest month −3 °C or below. E: every month below 10 °C. B is set by rain, not temperature.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Swaps the Mediterranean (Cs) and the humid subtropical China type (Cfa): puts Cs on the eastern margins with rain in every month, and Cfa on the western margins.",
      remediation: "The Mediterranean (Cs) lies on the western margins, about 30° to 40°, with a dry summer. The China type (Cfa) lies on the eastern margins, with rain all year.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Thinks Mediterranean lands get their rain in summer, on onshore winds that reverse with the seasons, as monsoon lands do.",
      remediation: "Mediterranean lands are dry in summer, under the subtropical high, and get rain in winter from the westerlies. A seasonal reversal of winds, with summer rain, marks the monsoon lands.",
      fallback: { kind: "ext", topic: "the subtropical high and the westerlies (C03 Pressure Belts and Planetary Winds)" },
    },
    {
      id: "C08-M6",
      mistake: "Puts the low-latitude hot deserts' dryness down to their distance from the sea, missing the sinking air of the subtropical high.",
      remediation: "Between about 15° and 30°, the subtropical high's sinking air gives no rain, and such deserts reach the west coasts. It is the mid-latitude deserts that lie inside continents, away from moist sea winds.",
      fallback: { kind: "ext", topic: "the subtropical high-pressure belt (C03 Pressure Belts and Planetary Winds)" },
    },
    {
      id: "C08-M7",
      mistake: "Thinks the cold snow forest (D) climates, the taiga belt, stretch across both hemispheres.",
      remediation: "D climates need large continents at about 40° to 70°. Only the northern hemisphere has broad land there; the southern has little, so it has hardly any D climates.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Mixes up the tropical types: gives the tropical wet (Af) climate the monsoon's reversing winds and dry season.",
      remediation: "Af, near the equator, has rain in every month and no dry season. Reversing winds, heavy summer rain and a dry winter mark the tropical monsoon (Am).",
      fallback: { kind: "ext", topic: "the monsoons (C04 Seasonal and Local Winds and Jet Streams)" },
    },
    {
      id: "C08-M9",
      mistake: "Thinks the marine west coast (British type) climate gets its rain on onshore winds that reverse with the seasons, as monsoon lands do.",
      remediation: "The British type (Cfb) gets rain in every month from the westerlies, which blow onshore all year. A reversal of winds, with summer rain and a dry winter, marks the monsoon lands.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Swaps the two polar types: gives the ice cap (EF) the tundra's short summer with mosses and lichens, and the tundra the ice cap's perennial ice.",
      remediation: "The tundra (ET) has a short growing season with mosses, lichens and low flowering plants over permafrost. The ice cap (EF), over interior Greenland and Antarctica, stays below freezing even in summer.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2023 Sep cc676c90" },
      stem: t`Which one of the following climatic regions of the world has a seasonal reversal of winds as a typical feature?`,
      verify: { kind: "value", inputs: {  }, params: { q: "reversal" } },
      options: [
        { key: "A", text: t`Mediterranean climate`, correct: false, misconceptionId: "C08-M5", value: "mediterranean" },
        { key: "B", text: t`Tropical wet (equatorial) climate`, correct: false, misconceptionId: "C08-M8", value: "tropical_wet" },
        { key: "C", text: t`Monsoon climate`, correct: true, value: "monsoon" },
        { key: "D", text: t`Marine west coast (British type) climate`, correct: false, misconceptionId: "C08-M9", value: "british_type" },
      ],
      solution: {
        steps: [
          t`In monsoon lands, onshore winds bring heavy rain in summer and offshore winds bring dry weather in winter.`,
          t`Mediterranean lands get winter rain from the westerlies, and the British type gets rain from the westerlies all year.`,
          t`The tropical wet (Af) climate has rain in every month, with no such reversal.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "authored" },
      stem: t`In Köppen's scheme of climates, which one of the following does the code Cs denote?`,
      verify: { kind: "value", inputs: {  }, params: { q: "code_cs" } },
      options: [
        { key: "A", text: t`The Mediterranean climate, with a dry, hot summer`, correct: true, value: "mediterranean_dry_summer" },
        { key: "B", text: t`A cold climate whose summer is dry`, correct: false, misconceptionId: "C08-M1", value: "cold_dry_summer" },
        { key: "C", text: t`A warm temperate climate with summer rain and a dry winter`, correct: false, misconceptionId: "C08-M2", value: "summer_rain" },
        { key: "D", text: t`The humid subtropical climate of eastern margins, wet all year`, correct: false, misconceptionId: "C08-M4", value: "humid_subtropical_east" },
      ],
      solution: {
        steps: [
          t`C is the warm temperate group, and the small s marks a dry summer.`,
          t`Cs is the Mediterranean climate: hot, dry summers and mild, rainy winters.`,
          t`A dry winter would be w, as in Cwa; the humid subtropical type of eastern margins, wet all year, is Cfa.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 48650fb2" },
      stem: t`Which one of the following statements about Köppen's dry (B) climates is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "dry" } },
      options: [
        { key: "A", text: t`They are lettered D in Köppen's scheme, for dry`, correct: false, misconceptionId: "C08-M1", value: "lettered_d" },
        { key: "B", text: t`Their coldest month averages −3 °C or below`, correct: false, misconceptionId: "C08-M3", value: "coldest_minus3" },
        { key: "C", text: t`Hot deserts are dry chiefly because they lie far inland`, correct: false, misconceptionId: "C08-M6", value: "far_inland" },
        { key: "D", text: t`At low latitudes they lie under the subtropical high's sinking air`, correct: true, value: "subtropical_high" },
      ],
      solution: {
        steps: [
          t`From about 15° to 30°, dry climates lie under the subtropical high, where sinking air and an inversion give no rain.`,
          t`So the hot deserts reach the west coasts; only mid-latitude deserts lie mainly inside continents.`,
          t`Dry climates are lettered B and set by rain; a coldest month of −3 °C or below marks D.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 840e37ac" },
      stem: t`Which one of the following statements about the Mediterranean climate is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mediterranean" } },
      options: [
        { key: "A", text: t`Its winter rain gives it the code Cw in Köppen's scheme`, correct: false, misconceptionId: "C08-M2", value: "code_cw" },
        { key: "B", text: t`The subtropical high dries its summers; westerlies bring rain`, correct: true, value: "high_then_westerlies" },
        { key: "C", text: t`It lies on eastern margins, where rain falls in every month`, correct: false, misconceptionId: "C08-M4", value: "eastern_margin_wet" },
        { key: "D", text: t`Its coldest month averages 18 °C or more, as in the tropics`, correct: false, misconceptionId: "C08-M3", value: "coldest_18" },
      ],
      solution: {
        steps: [
          t`In summer the subtropical high sits over Mediterranean lands, so summers are hot and dry.`,
          t`In winter the westerlies reach them and bring rain; the dry summer gives the code Cs, since w would mean a dry winter.`,
          t`It lies on western margins, and its winter months fall below 18 °C, so it is warm temperate (C), not tropical.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 189be072" },
      stem: t`Which one of the following statements about the China type (humid subtropical) climate is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "china" } },
      options: [
        { key: "A", text: t`Its capital letter C stands for "cold", for its severe winters`, correct: false, misconceptionId: "C08-M1", value: "c_for_cold" },
        { key: "B", text: t`It is Köppen's Cs type, found around the Mediterranean Sea`, correct: false, misconceptionId: "C08-M4", value: "is_cs" },
        { key: "C", text: t`It lies on the eastern margins of continents, in the subtropics`, correct: true, value: "eastern_margins" },
        { key: "D", text: t`Its coldest month averages −3 °C or below`, correct: false, misconceptionId: "C08-M3", value: "coldest_below_minus3" },
      ],
      solution: {
        steps: [
          t`The China type (Cfa) lies on the eastern margins of continents in subtropical latitudes, as in southern and eastern China.`,
          t`It has rain in every month: thunderstorms in summer and frontal rain in winter.`,
          t`Its winters are mild, above −3 °C: C means warm temperate, not cold; Cs is the Mediterranean climate of the western margins.`,
        ],
      },
    },
    {
      id: "C08-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the cold climates of high latitudes is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "polar" } },
      options: [
        { key: "A", text: t`In the tundra (ET), no month averages 10 °C or more`, correct: true, value: "tundra_below_10" },
        { key: "B", text: t`The cold snow forest (D) climates stretch across both hemispheres`, correct: false, misconceptionId: "C08-M7", value: "both_hemispheres" },
        { key: "C", text: t`The ice cap (EF) has a short summer when mosses and lichens grow`, correct: false, misconceptionId: "C08-M10", value: "icecap_mosses" },
        { key: "D", text: t`The cold snow forest (D) climates have a coldest month above −3 °C`, correct: false, misconceptionId: "C08-M3", value: "d_above_minus3" },
      ],
      solution: {
        steps: [
          t`Polar (E) climates, the tundra among them, have every month below 10 °C.`,
          t`The ice cap stays below freezing even in summer; mosses and lichens grow in the tundra.`,
          t`D climates have a coldest month of −3 °C or below, and lie on the northern hemisphere's large continents.`,
        ],
      },
    },
  ],
};
