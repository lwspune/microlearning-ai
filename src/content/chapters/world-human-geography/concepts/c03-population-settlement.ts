import type { Concept, Figure, FigureElement, Pt } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const text = (at: Pt, label: string, labelAt: At, step?: number, tone?: Tone): FigureElement => ({
  kind: "label",
  at,
  label,
  labelAt,
  ...(tone && { tone }),
  ...(step && { step }),
});
const dots = (pts: Pt[], step: number, tone?: Tone): FigureElement[] =>
  pts.map((at): FigureElement => ({ kind: "point", at, step, ...(tone && { tone }) }));
/** A rectangle from x0 to x1 and y0 to y1, as an area (a chart's box must scale its two axes separately). */
const rect = (x0: number, x1: number, y0: number, y1: number, extra: Omit<FigureElement, "kind" | "points">): FigureElement =>
  ({ kind: "area", points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], ...extra }) as FigureElement;

// Facts drawn (checked against NCERT Class 12 "Fundamentals of Human Geography" ch. 2, reprint 2026-27, and "India:
// People and Economy" chs. 1-2, reprint 2026-27): actual growth = births - deaths + in-migration - out-migration;
// NCERT's three-stage demographic transition (Fig. 2.2): stage I high fluctuating birth and death rates, stage II
// death rate falls first while the birth rate stays high and then declines (the widest gap), stage III both low
// and fluctuating; push factors (unemployment, poor living conditions, political turmoil, disasters, epidemics) and
// pull factors (better jobs and living conditions, peace and stability, security, pleasant climate). Pyramid
// shapes from the old NCERT ch. 3: expanding (triangle, wide base: Nigeria), constant (bell: Australia), declining
// (narrow base, tapered top: Japan). Rural types and shapes from India: People and Economy ch. 2 and the old NCERT
// ch. 10. India's urban share by census (Table 2.1): 1901 10.84, 1911 10.29, 1921 11.18, 1931 11.99, 1941 13.86,
// 1951 17.29, 1961 17.97, 1971 19.91, 1981 23.34, 1991 25.71, 2001 27.78, 2011 31.16 per cent.

/** Where a population's numbers come from and go to. */
const changeFigure: Figure = {
  alt: "A diagram of a box marked Population. Two arrows lead into it from the left, marked births and in-migrants; two arrows lead out of it to the right, marked deaths and out-migrants",
  axes: "none",
  view: { x: [0, 10], y: [0.9, 4.1] },
  elements: [
    { kind: "box", at: [5, 2.5], w: 3.0, h: 1.6, label: "Population", step: 1 },
    { kind: "vector", from: [0.5, 3.0], to: [3.4, 3.0], tone: "good", step: 2 },
    text([1.95, 3.0], "Births", "n", 2, "good"),
    { kind: "vector", from: [6.6, 3.0], to: [9.5, 3.0], tone: "bad", step: 2 },
    text([8.05, 3.0], "Deaths", "n", 2, "bad"),
    { kind: "vector", from: [0.5, 2.0], to: [3.4, 2.0], tone: "good", step: 4 },
    text([1.95, 2.0], "In-migrants", "s", 4, "good"),
    { kind: "vector", from: [6.6, 2.0], to: [9.5, 2.0], tone: "bad", step: 4 },
    text([8.05, 2.0], "Out-migrants", "s", 4, "bad"),
  ],
};

// Schematic curves after NCERT Fig. 2.2 (not one country's data). Heights in plot units, not rates.
const BR1: Pt[] = [[0.6, 4.5], [0.9, 4.8], [1.2, 4.4], [1.5, 4.75], [1.8, 4.5], [2.1, 4.8], [2.4, 4.45], [2.7, 4.7], [3.0, 4.5], [3.3, 4.7], [3.6, 4.6]];
const DR1: Pt[] = [[0.6, 4.1], [0.9, 4.45], [1.2, 3.9], [1.5, 4.35], [1.8, 3.85], [2.1, 4.4], [2.4, 4.0], [2.7, 4.3], [3.0, 3.9], [3.3, 4.2], [3.6, 4.1]];
const BR2: Pt[] = [[3.6, 4.6], [4.4, 4.6], [5.0, 4.4], [5.6, 3.7], [6.1, 2.8], [6.6, 2.2]];
const DR2: Pt[] = [[3.6, 4.1], [3.9, 3.3], [4.3, 2.4], [4.8, 1.8], [5.5, 1.55], [6.6, 1.5]];
const BR3: Pt[] = [[6.6, 2.2], [7.0, 2.0], [7.4, 2.25], [7.8, 1.95], [8.2, 2.2], [8.6, 1.9], [9.0, 2.15], [9.4, 1.95], [9.7, 2.1]];
const DR3: Pt[] = [[6.6, 1.5], [7.0, 1.6], [7.4, 1.4], [7.8, 1.65], [8.2, 1.45], [8.6, 1.6], [9.0, 1.4], [9.4, 1.55], [9.7, 1.5]];

/** NCERT's three-stage demographic transition, as a schematic. */
const transitionFigure: Figure = {
  alt: "A schematic graph, not real data, of birth and death rates against time in three stages. In stage I both rates are high and fluctuate close together. In stage II the death rate falls steeply while the birth rate stays high and then falls, leaving a wide shaded gap marked growth. In stage III both rates are low and fluctuate close together",
  axes: "none",
  view: { x: [0, 10], y: [-0.1, 6.4] },
  elements: [
    { kind: "vector", from: [0.6, 0.5], to: [0.6, 5.4], tone: "muted", step: 1 },
    { kind: "vector", from: [0.6, 0.5], to: [9.9, 0.5], tone: "muted", step: 1 },
    text([9.3, 0.5], "Time", "s", 1, "muted"),
    text([2.1, 1.2], "Schematic", "n", 1, "muted"),
    { kind: "segment", from: [3.6, 0.5], to: [3.6, 5.5], dashed: true, tone: "muted", step: 2 },
    { kind: "segment", from: [6.6, 0.5], to: [6.6, 5.5], dashed: true, tone: "muted", step: 2 },
    text([2.1, 5.7], "Stage I", "n", 2),
    text([5.1, 5.7], "Stage II", "n", 2),
    text([8.2, 5.7], "Stage III", "n", 2),
    { kind: "curve", points: BR1, tone: "accent", step: 3 },
    { kind: "curve", points: DR1, tone: "bad", step: 3 },
    text([2.1, 4.85], "Birth rate", "n", 3, "accent"),
    text([2.1, 3.7], "Death rate", "s", 3, "bad"),
    { kind: "curve", points: BR2, tone: "accent", step: 4 },
    { kind: "curve", points: DR2, tone: "bad", step: 4 },
    { kind: "curve", points: BR3, tone: "accent", step: 5 },
    { kind: "curve", points: DR3, tone: "bad", step: 5 },
    { kind: "area", points: [...BR2, ...[...DR2].reverse()], tone: "good", step: 6 },
    text([4.95, 2.8], "Growth", "n", 6, "good"),
  ],
};

/** Push factors at the place of origin, pull factors at the destination. */
const pushPullFigure: Figure = {
  alt: "A diagram of a migrant moving from a box marked origin to a box marked destination. Under the origin, push factors: unemployment, disasters and epidemics. Under the destination, pull factors: better jobs, peace and safety, and a pleasant climate",
  axes: "none",
  view: { x: [0, 10], y: [0.8, 4.8] },
  elements: [
    { kind: "box", at: [2, 4.2], w: 3.2, h: 0.7, label: "Origin", step: 1 },
    { kind: "box", at: [8, 4.2], w: 3.2, h: 0.7, label: "Destination", step: 1 },
    { kind: "vector", from: [3.7, 4.2], to: [6.3, 4.2], step: 1 },
    text([5, 4.2], "Migrant", "n", 1),
    text([2, 3.2], "Push", "n", 2, "bad"),
    text([2, 2.55], "Unemployment", "n", 2, "bad"),
    text([2, 1.9], "Disasters", "n", 2, "bad"),
    text([2, 1.25], "Epidemics", "n", 2, "bad"),
    text([8, 3.2], "Pull", "n", 3, "good"),
    text([8, 2.55], "Better jobs", "n", 3, "good"),
    text([8, 1.9], "Peace, safety", "n", 3, "good"),
    text([8, 1.25], "Pleasant climate", "n", 3, "good"),
  ],
};

/** The three shapes of age-sex pyramid (outlines only, not one country's data). */
const pyramidsFigure: Figure = {
  alt: "Three age-sex pyramid outlines, youngest at the base. Expanding, as in Nigeria: a triangle with a wide base, males on the left and females on the right. Constant, as in Australia: a bell, nearly as wide in the middle as at the base, tapering at the top. Declining, as in Japan: a narrow base, widest in the middle, tapering at the top",
  axes: "none",
  view: { x: [-0.8, 12], y: [-0.6, 5.3] },
  elements: [
    { kind: "area", points: [[0.2, 1], [3.8, 1], [2, 5]], step: 1 },
    { kind: "segment", from: [2, 1], to: [2, 5], tone: "muted", step: 1 },
    text([0.85, 2.6], "Male", "w", 2),
    text([3.15, 2.6], "Female", "e", 2),
    text([2, 0.8], "Expanding", "s", 3),
    text([2, 0.15], "Nigeria", "s", 3, "muted"),
    {
      kind: "area",
      points: [[5.2, 1], [7.6, 1], [7.55, 2.0], [7.4, 3.0], [7.1, 3.9], [6.7, 4.6], [6.4, 4.8], [6.1, 4.6], [5.7, 3.9], [5.4, 3.0], [5.25, 2.0]],
      tone: "good",
      step: 4,
    },
    { kind: "segment", from: [6.4, 1], to: [6.4, 4.8], tone: "muted", step: 4 },
    text([6.4, 0.8], "Constant", "s", 4, "good"),
    text([6.4, 0.15], "Australia", "s", 4, "muted"),
    {
      kind: "area",
      points: [[9.6, 1], [11.0, 1], [11.4, 1.8], [11.55, 2.6], [11.4, 3.5], [11.0, 4.3], [10.6, 4.75], [10.3, 4.85], [10.0, 4.75], [9.6, 4.3], [9.2, 3.5], [9.05, 2.6], [9.2, 1.8]],
      tone: "muted",
      step: 5,
    },
    { kind: "segment", from: [10.3, 1], to: [10.3, 4.85], tone: "muted", step: 5 },
    text([10.3, 0.8], "Declining", "s", 5),
    text([10.3, 0.15], "Japan", "s", 5, "muted"),
  ],
};

/** The four types of rural settlement by the spacing of houses: each dot is a house. */
const ruralTypesFigure: Figure = {
  alt: "Four panels of dots, each dot a house. Clustered: one compact group. Semi-clustered: a main group with a few houses a little apart. Hamleted: three small separate groups. Dispersed: single houses scattered far apart",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 6.9] },
  elements: [
    { kind: "segment", from: [5, 0.4], to: [5, 6.7], tone: "muted", step: 2 },
    { kind: "segment", from: [0.3, 3.55], to: [9.7, 3.55], tone: "muted", step: 2 },
    ...dots([
      [2.0, 5.0], [2.3, 5.05], [2.6, 4.95], [2.9, 5.05], [2.05, 5.3], [2.35, 5.35], [2.65, 5.3], [2.95, 5.35],
      [2.0, 5.6], [2.3, 5.65], [2.6, 5.6], [2.9, 5.65], [2.15, 5.9], [2.45, 5.95], [2.75, 5.9],
    ], 2),
    text([2.5, 3.85], "Clustered", "n", 2),
    ...dots([
      [6.4, 5.2], [6.7, 5.25], [7.0, 5.2], [6.45, 5.5], [6.75, 5.55], [7.05, 5.5], [6.5, 5.8], [6.8, 5.85], [7.1, 5.8],
      [8.3, 4.8], [8.6, 4.9], [8.45, 5.15],
    ], 3),
    text([7.5, 3.85], "Semi-clustered", "n", 3),
    ...dots([
      [1.1, 2.5], [1.4, 2.55], [1.15, 2.8], [1.45, 2.85],
      [3.5, 2.6], [3.8, 2.65], [3.55, 2.9], [3.85, 2.95],
      [2.3, 1.2], [2.6, 1.25], [2.35, 1.5], [2.65, 1.55],
    ], 4),
    text([2.5, 0.35], "Hamleted", "n", 4),
    ...dots([[5.6, 2.8], [6.9, 2.3], [8.4, 2.9], [9.3, 1.9], [6.1, 1.3], [7.6, 1.1], [9.0, 1.3], [7.3, 1.9]], 5),
    text([7.5, 0.35], "Dispersed", "n", 5),
  ],
};

/** Star-like village: houses along roads that meet at one point. */
const STAR_C: Pt = [7.5, 5.45];
const STAR_ANGLES = [90, 162, 234, 306, 18];
const at = (c: Pt, r: number, deg: number): Pt => [
  Math.round((c[0] + r * Math.cos((deg * Math.PI) / 180)) * 100) / 100,
  Math.round((c[1] + r * Math.sin((deg * Math.PI) / 180)) * 100) / 100,
];
const starRoads: FigureElement[] = STAR_ANGLES.map((d): FigureElement => ({ kind: "segment", from: STAR_C, to: at(STAR_C, 1.1, d), tone: "muted", step: 5 }));
/** A house beside a road: r along the road at angle d, then 0.18 to one side. */
const beside = (r: number, d: number, side: 1 | -1): Pt => at(at(STAR_C, r, d), 0.18, d + 90 * side);
const starHouses = dots(STAR_ANGLES.flatMap((d) => [beside(0.5, d, 1), beside(0.9, d, -1)]), 5);
const ringHouses = dots(Array.from({ length: 10 }, (_, i) => at([2.5, 2.0], 1.0, i * 36)), 4);

/** Four shapes of village: each dot is a house. */
const villageShapesFigure: Figure = {
  alt: "Four small plans of villages, each dot a house. Linear: houses in a line on both sides of a road. Star-like: houses along five roads that meet at one point. Circular: a ring of houses round a tank. T-shaped: houses along a road and along a second road that meets it",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 6.9] },
  elements: [
    { kind: "segment", from: [5, 0.4], to: [5, 6.7], tone: "muted", step: 2 },
    { kind: "segment", from: [0.3, 3.55], to: [9.7, 3.55], tone: "muted", step: 2 },
    { kind: "segment", from: [0.4, 5.45], to: [4.6, 5.45], tone: "muted", step: 2 },
    ...dots([0.8, 1.3, 1.8, 2.3, 2.8, 3.3, 3.8].flatMap((x): Pt[] => [[x, 5.75], [x + 0.25, 5.15]]), 2),
    text([2.5, 3.85], "Linear", "n", 2),
    { kind: "circle", centre: [2.5, 2.0], r: 0.6, tone: "muted", step: 4 },
    text([2.5, 1.75], "Tank", "n", 4, "muted"),
    ...ringHouses,
    text([2.5, 0.35], "Circular", "n", 4),
    ...starRoads,
    ...starHouses,
    text([7.5, 3.85], "Star-like", "n", 5),
    { kind: "segment", from: [5.8, 2.9], to: [9.2, 2.9], tone: "muted", step: 6 },
    { kind: "segment", from: [7.5, 2.9], to: [7.5, 1.0], tone: "muted", step: 6 },
    ...dots([6.0, 6.5, 7.0, 8.0, 8.5, 9.0].map((x): Pt => [x, 3.15]), 6),
    ...dots([1.3, 1.8, 2.3].flatMap((y): Pt[] => [[7.25, y], [7.75, y + 0.2]]), 6),
    text([7.5, 0.35], "T-shaped", "n", 6),
  ],
};

/** Classes of urban place, as a schematic: circles are built-up areas. */
const urbanFigure: Figure = {
  alt: "A schematic of built-up areas. Top: a small circle marked town and a larger circle marked city. Middle: three overlapping circles marked conurbation, towns that have grown into one. Bottom: a chain of six overlapping ovals marked megalopolis, running from Washington at one end to Boston at the other",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 5.7] },
  elements: [
    { kind: "circle", centre: [1.2, 5.0], r: 0.3, step: 1 },
    text([1.6, 5.0], "Town", "e", 1),
    { kind: "circle", centre: [4.6, 5.0], r: 0.55, step: 1 },
    text([5.25, 5.0], "City", "e", 1),
    { kind: "circle", centre: [1.9, 3.4], r: 0.55, tone: "good", step: 4 },
    { kind: "circle", centre: [2.8, 3.5], r: 0.55, tone: "good", step: 4 },
    { kind: "circle", centre: [3.6, 3.3], r: 0.55, tone: "good", step: 4 },
    text([4.35, 3.4], "Conurbation", "e", 4, "good"),
    ...[1.6, 3.0, 4.4, 5.8, 7.2, 8.6].map((x): FigureElement => ({ kind: "ellipse", centre: [x, 1.4], rx: 0.8, ry: 0.45, tone: "muted", step: 6 })),
    text([5.1, 2.0], "Megalopolis", "n", 6),
    text([1.6, 0.9], "Washington", "s", 6, "muted"),
    text([8.6, 0.9], "Boston", "s", 6, "muted"),
  ],
};

const URBAN_SHARE: [number, number][] = [
  [1901, 10.84], [1911, 10.29], [1921, 11.18], [1931, 11.99], [1941, 13.86], [1951, 17.29],
  [1961, 17.97], [1971, 19.91], [1981, 23.34], [1991, 25.71], [2001, 27.78], [2011, 31.16],
];

/** India's level of urbanisation at each census, 1901 to 2011 (NCERT Table 2.1). */
const urbanChart: Figure = {
  alt: "A bar chart of the percentage of India's people living in urban areas at each census from 1901 to 2011. The bars stay near 11 per cent from 1901 to 1931, then rise steadily: 17.29 in 1951, 23.34 in 1981 and 31.16 in 2011",
  axes: "none",
  chart: { x: 20, y: 10, xTitle: "Census year", yTitle: "Urban %" },
  view: { x: [1891, 2021], y: [0, 36] },
  elements: [
    ...URBAN_SHARE.map(([year, pct]) => rect(year - 3.5, year + 3.5, 0, pct, { tone: year === 2011 ? "good" : "accent", step: 2 })),
    text([1901, 10.84], "10.84", "n", 2),
    text([2011, 31.16], "31.16", "n", 2, "good"),
  ],
};

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`In 1950 the world had only one or two cities of more than 1 crore (10 million) people; today it has dozens. What are such cities called, and why has their number grown?`,
    reveal: t`They are **megacities**. Their own births and a steady stream of migrants from the countryside keep them growing, and most of them are in Asia.`,
  },
  explanation: {
    intuition: [
      t`People are spread very unevenly: about 90 per cent of them live on about 10 per cent of the land.`,
      t`**Density** is the number of people per unit of land, usually per sq km.`,
      t`A population grows by births and by people moving in; it shrinks by deaths and by people moving out.`,
      t`**Migration** is people moving from one place to live in another.`,
      t`A population's **composition** is its make-up: by sex, age, literacy, and village or town home.`,
      t`A **settlement** is any cluster of homes, from a hamlet to a megacity; more than half of humanity now lives in towns and cities.`,
    ],
    formal: [
      {
        title: "Where people live",
        points: [
          t`The 10 most populous countries together hold more than half of the world's people.`,
          t`**Geographical factors**: people favour fresh water, flat plains and gentle slopes, a comfortable climate and fertile soil.`,
          t`So river valleys such as the Ganga plains are crowded, while the high Himalaya and hot and cold deserts have few people.`,
          t`**Economic factors**: mines, industries and cities offer jobs, as in Africa's Katanga–Zambia copper belt and Japan's Kobe–Osaka region.`,
          t`**Social and cultural factors**: places of religious or cultural importance draw people; social and political unrest drives them away.`,
          t`Governments sometimes offer incentives to settle thinly peopled areas, or to move away from crowded ones.`,
        ],
      },
      {
        title: "Three measures of density",
        points: [
          t`**Arithmetic density** = total population ÷ total area; India's was 382 persons per sq km in 2011.`,
          t`**Net cultivated area** is the land actually sown with crops; a field sown twice in a year counts once.`,
          t`**Physiological density** = total population ÷ net cultivated area: the pressure of all the people on farmland.`,
          t`The **agricultural population** is the cultivators and agricultural labourers with their families.`,
          t`**Agricultural density** = agricultural population ÷ net cultivable area: the pressure of farm families on farmland.`,
        ],
      },
      {
        title: "How a population changes",
        points: [
          t`**Population growth** is the change in a place's population between two dates; it can be positive or negative.`,
          t`The **crude birth rate (CBR)** is live births in a year per 1,000 people; the **crude death rate (CDR)** counts deaths the same way.`,
          t`**Natural growth** = births − deaths.`,
          t`**Actual growth** = births − deaths + in-migrants − out-migrants.`,
          t`So a town can shrink even when its births outnumber its deaths, if enough people move away.`,
          t`India's population fell in only one census decade, 1911 to 1921; it has risen in every decade since.`,
        ],
        figure: changeFigure,
      },
      {
        title: "The demographic transition",
        points: [
          t`The **demographic transition** is the change from high birth and death rates to low ones as a society becomes urban, industrial and literate.`,
          t`NCERT's model has three stages; some books split it into four or five.`,
          t`**Stage I**: birth and death rates are both high and fluctuating, so growth is slow and life expectancy is low.`,
          t`**Stage II**: better health and sanitation cut the death rate while the birth rate stays high at first, so growth is fastest.`,
          t`**Stage III**: both rates are low; the population is stable or grows slowly.`,
          t`Growth depends on the gap between the two rates, not on the birth rate alone.`,
        ],
        figure: transitionFigure,
      },
      {
        title: "Why people migrate",
        points: [
          t`A migrant leaves a **place of origin**, which loses people, for a **place of destination**, which gains them.`,
          t`**Push factors** make the origin less attractive: unemployment, poor living conditions, political turmoil, natural disasters and epidemics.`,
          t`**Pull factors** make the destination more attractive: better jobs and living conditions, peace, security and a pleasant climate.`,
          t`**Immigrants** move into a place and **emigrants** move out of one, so one migrant is both.`,
          t`**Net migration** = in-migrants − out-migrants; it is negative where more people leave than arrive.`,
          t`Migration may be permanent, temporary or seasonal, and rural to rural, rural to urban, urban to urban or urban to rural.`,
        ],
        figure: pushPullFigure,
      },
      {
        title: "Population composition",
        points: [
          t`The **sex ratio** compares the numbers of females and males in a population.`,
          t`India works it out as females per 1,000 males; some countries use males per 1,000 females instead.`,
          t`Census 2011 gave India 943 females per 1,000 males; Kerala was the only state with more than 1,000.`,
          t`By age, people are **young** (below 15), of **working age** (15 to 59) or **aged** (60 and above).`,
          t`India's census counts as **literate** a person aged seven or more who can read and write with understanding.`,
          t`In 2011 about 69 per cent of Indians lived in villages and 31 per cent in towns and cities.`,
        ],
      },
      {
        title: "Age-sex pyramids",
        points: [
          t`An **age-sex pyramid** stacks bars for each age group, the youngest at the base and the oldest at the top.`,
          t`Males are drawn to the left of the centre line and females to the right.`,
          t`**Expanding**: a triangle with a wide base, from a high birth rate, as in Nigeria; it is typical of less developed countries.`,
          t`**Constant**: a bell tapering at the top, when birth and death rates are about equal, as in Australia.`,
          t`**Declining**: a narrow base and a tapered top, from low birth and death rates, as in Japan; growth is zero or negative.`,
        ],
        figure: pyramidsFigure,
      },
      {
        title: "Types of rural settlement",
        points: [
          t`A **rural settlement** lives mainly by **primary activities**, those that take from nature, such as farming; its **site** is the ground it stands on.`,
          t`**Clustered** villages are compact, closely built and set apart from their fields, as in the fertile northern plains.`,
          t`**Semi-clustered** villages have a main cluster with some groups living a little apart, as in the Gujarat plain.`,
          t`**Hamleted** villages are split into units sharing one name (a panna, para, palli, nagla or dhani), as in the middle and lower Ganga plain.`,
          t`**Dispersed** settlements are isolated huts or tiny hamlets, as in many areas of Meghalaya, Uttarakhand, Himachal Pradesh and Kerala.`,
          t`Herders and other people of deep forests, deserts and mountains often live in **temporary** settlements and move on.`,
        ],
        figure: ruralTypesFigure,
      },
      {
        title: "Shapes of villages",
        points: [
          t`A village's shape follows its site: its roads, rivers, lakes and the lie of the land.`,
          t`**Linear**: houses in a line along a road, railway, river, canal or the edge of a valley.`,
          t`**Rectangular**: on plains and wide valleys, with lanes that cross at right angles.`,
          t`**Circular**: round a lake or tank, or round an open centre where animals are kept safe.`,
          t`**Star-like**: where several roads meet, houses spread out along each road.`,
          t`**T-shaped** villages grow where one road meets another; a **double village** spreads along both banks of a river at a bridge or ferry.`,
        ],
        figure: villageShapesFigure,
      },
      {
        title: "Urban settlements",
        points: [
          t`An **urban settlement** lives mainly by secondary and tertiary work: making goods, trade and services.`,
          t`Countries define "urban" in their own ways, so their urban shares are hard to compare.`,
          t`India's census counts every place with a municipality, corporation, cantonment board or notified town area committee as urban.`,
          t`Another place is urban if it has at least 5,000 people, 400 persons per sq km and three-quarters of its male workers outside farming.`,
          t`By their main work, towns may be administrative (Chandigarh), industrial (Jamshedpur), mining (Jharia), ports (Kandla) or religious centres (Varanasi).`,
        ],
      },
      {
        title: "Classes of urban places",
        points: [
          t`A **town** is the smallest urban place; a **city** is larger, with more economic functions.`,
          t`A **million city** has more than 10 lakh (1 million) people.`,
          t`A **megacity** has more than 1 crore (10 million) people, counting its suburbs; NCERT names New York as the first, by 1950.`,
          t`A **conurbation** forms when separate towns or cities grow into one built-up area, as Greater London, Manchester, Chicago and Tokyo did.`,
          t`Patrick Geddes coined the word conurbation in 1915.`,
          t`A **megalopolis** ("great city"), a term made popular by Jean Gottmann in 1957, joins several conurbations, as from Boston to Washington.`,
        ],
        figure: urbanFigure,
      },
      {
        title: "Urbanisation",
        points: [
          t`**Urbanisation** is the rise in the share of a population living in urban areas.`,
          t`India's level of urbanisation rose from 10.84 per cent in 1901 to 31.16 per cent in 2011.`,
          t`Its urban population grew about eleven times over in the twentieth century, though the pace slowed after 1981.`,
          t`By each country's own definition of urban, more of the world's people have lived in towns and cities than in villages since about 2007.`,
          t`Cities draw rural migrants with jobs, schools, hospitals and transport, so the largest keep growing.`,
          t`The number of megacities has grown from a handful in 1950 to dozens today, most of them in Asia.`,
        ],
        figure: urbanChart,
      },
    ],
    worked: {
      prompt: t`A region covers 250 sq km, of which 100 sq km is cultivated (all of its cultivable land). It has 5,00,000 people, and 1,50,000 of them are cultivators, agricultural labourers and their families. Find its arithmetic, physiological and agricultural densities.`,
      steps: [
        t`Arithmetic density divides everyone by all the land: 5,00,000 ÷ 250 = 2,000 persons per sq km.`,
        t`Physiological density divides everyone by the farmland: 5,00,000 ÷ 100 = 5,000 persons per sq km.`,
        t`Agricultural density divides only the farm families by the farmland: 1,50,000 ÷ 100 = 1,500 persons per sq km.`,
        t`So each sq km of farmland carries 5,000 people, and 1,500 of them belong to farm families.`,
      ],
      answer: t`Arithmetic density 2,000, physiological density 5,000 and agricultural density 1,500 persons per sq km.`,
    },
    visualSpec: t`A slider moves a country through the three stages of the demographic transition, redrawing its birth and death rate curves and its age-sex pyramid together, beside a board where the student sorts villages and cities into their settlement types and urban classes.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Takes every density to be the plain (arithmetic) density, total population over total area, leaving out the farmland that physiological and agricultural density divide by.",
      remediation: "Arithmetic density divides the total population by the total area. Physiological density divides it by the net cultivated area; agricultural density divides the agricultural population by the net cultivable area.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Swaps physiological and agricultural density: divides the total population, not the agricultural population, by the farmland when agricultural density is asked, or the reverse.",
      remediation: "Both divide by farmland; they differ in who is counted. Physiological density counts everyone; agricultural density counts only cultivators, agricultural labourers and their families.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Keeps the right group but divides by the wrong whole: the total area instead of the farmland for agricultural density, all the people instead of the males for the sex ratio, or the land instead of the population for urbanisation.",
      remediation: "Check what each measure divides by. Agricultural density divides by the net cultivable area; India's sex ratio counts females per 1,000 males; the level of urbanisation is the urban share of the population.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Reads population growth from one component alone: takes growth to be fastest where the birth rate is highest or the death rate lowest, or forgets migration.",
      remediation: "Natural growth is births minus deaths, so it is fastest where the gap is widest: stage II of the demographic transition. Actual growth also adds in-migrants and takes away out-migrants.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Mixes up the order of the demographic transition: thinks birth and death rates rise as a society develops, or puts the low rates in the first stage.",
      remediation: "As a society becomes urban, industrial and literate, it moves from high birth and death rates (stage I) to low ones (stage III); the death rate falls first, in stage II.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Mixes up the words of migration: takes conditions at the destination, such as better jobs, for push factors, or calls people who move into a place emigrants instead of immigrants.",
      remediation: "Push factors drive people out of the place of origin; pull factors draw them to the destination. Immigrants move into a place; emigrants move out of it.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Takes India's sex ratio to be males per 1,000 females, the form some other countries use.",
      remediation: "India's census works out the sex ratio as females per 1,000 males: Census 2011 gave 943, so India had fewer females than males.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Misreads the age-sex pyramid: mixes up the expanding, constant and declining shapes, or takes a wide base to mean many old people and a narrow base many children.",
      remediation: "The base shows the youngest. A wide base (a triangle) means many births and an expanding population; a bell means near-equal rates; a narrow base means few births and a declining population.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Mixes up rural settlements: the clustered, semi-clustered, hamleted and dispersed types and where each is found, or what sets a village apart from a town.",
      remediation: "Clustered villages are typical of the fertile northern plains; dispersed huts, of broken land such as Meghalaya's hills. Villages live mainly by farming and other primary work; towns by making goods, trade and services.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Mixes up the classes of urban places: a million city (over 10 lakh people) with a megacity (over 1 crore), or a conurbation (towns grown into one) with a single large city.",
      remediation: "A million city has over 10 lakh people and a megacity over 1 crore (10 million). A conurbation is separate towns and cities grown into one built-up area; a megalopolis joins several conurbations.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/2026 Sep fdb46fb5" },
      stem: t`A district covers 400 sq km, of which 150 sq km is cultivated (its net cultivable area). Of its 6,00,000 people, 2,40,000 are cultivators, agricultural labourers and their families. What is its agricultural density?`,
      verify: { kind: "value", inputs: { area: "400", net: "150", pop: "600000", agri: "240000" }, params: { q: "agri_density" } },
      options: [
        { key: "A", text: t`600 persons per sq km`, correct: false, misconceptionId: "C03-M3", value: "600" },
        { key: "B", text: t`1,500 persons per sq km`, correct: false, misconceptionId: "C03-M1", value: "1500" },
        { key: "C", text: t`1,600 persons per sq km`, correct: true, value: "1600" },
        { key: "D", text: t`4,000 persons per sq km`, correct: false, misconceptionId: "C03-M2", value: "4000" },
      ],
      solution: {
        steps: [
          t`Agricultural density divides the agricultural population by the net cultivable area.`,
          t`2,40,000 ÷ 150 = 1,600 persons per sq km.`,
          t`All 6,00,000 people over the 150 sq km of farmland give the physiological density, 4,000; over all 400 sq km, the arithmetic density, 1,500.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about population composition is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "composition" } },
      options: [
        { key: "A", text: t`India's census works out the sex ratio as males per 1,000 females.`, correct: false, misconceptionId: "C03-M7", value: "males_per_females" },
        { key: "B", text: t`India's 2011 sex ratio of 943 meant 943 of every 1,000 people were female.`, correct: false, misconceptionId: "C03-M3", value: "share_of_people" },
        { key: "C", text: t`An age-sex pyramid with a wide base shows a population with many old people.`, correct: false, misconceptionId: "C03-M8", value: "wide_base_old" },
        { key: "D", text: t`India's census counts as literate anyone aged seven or more who can read and write with understanding.`, correct: true, value: "literate_seven" },
      ],
      solution: {
        steps: [
          t`The census counts as literate a person aged seven or more who can read and write with understanding.`,
          t`India's sex ratio is females per 1,000 males: 943 in 2011, so fewer than half of Indians were female.`,
          t`A pyramid's base shows the youngest, so a wide base means many children and a high birth rate.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/practice 553a7997" },
      stem: t`Which one of the following statements about population change is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "change" } },
      options: [
        { key: "A", text: t`Population grows fastest in the first stage of the demographic transition, when birth rates are highest.`, correct: false, misconceptionId: "C03-M4", value: "fastest_stage_one" },
        { key: "B", text: t`Better jobs in a city are a push factor for the villagers who move there.`, correct: false, misconceptionId: "C03-M6", value: "jobs_push" },
        { key: "C", text: t`A place's actual growth counts its in-migrants and out-migrants as well as its births and deaths.`, correct: true, value: "falls_despite_births" },
        { key: "D", text: t`As a society becomes urban and industrial, its birth and death rates rise.`, correct: false, misconceptionId: "C03-M5", value: "rates_rise" },
      ],
      solution: {
        steps: [
          t`Actual growth is births − deaths + in-migrants − out-migrants, so migration counts as well.`,
          t`In stage I deaths are high too, so growth is slow; it is fastest in stage II, when deaths fall first.`,
          t`As a society becomes urban and industrial, its rates fall from high to low.`,
          t`Better jobs at the destination are a pull factor.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`Japan's age-sex pyramid has a narrow base and a tapered top. What does this shape show?`,
      verify: { kind: "value", inputs: {}, params: { q: "japan" } },
      options: [
        { key: "A", text: t`Japan is still in the first stage of the demographic transition.`, correct: false, misconceptionId: "C03-M5", value: "first_stage" },
        { key: "B", text: t`Its birth and death rates are low, so it is barely growing or is shrinking.`, correct: true, value: "low_rates_shrinking" },
        { key: "C", text: t`Most of its people are children, so its population is expanding.`, correct: false, misconceptionId: "C03-M8", value: "mostly_children" },
        { key: "D", text: t`Its death rate is low, so its population must be growing fast.`, correct: false, misconceptionId: "C03-M4", value: "low_death_fast" },
      ],
      solution: {
        steps: [
          t`The base shows the youngest; a narrow base means few births.`,
          t`A tapered top with a narrow base is the declining shape: low birth and death rates, and zero or negative growth.`,
          t`Low birth and death rates belong to the last stage of the transition, not the first.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/practice 5af7759c" },
      stem: t`Which one of the following statements about settlements is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "settlements" } },
      options: [
        { key: "A", text: t`The actual piece of ground on which a settlement grows up is called its site.`, correct: true, value: "site" },
        { key: "B", text: t`Villages in India's fertile northern plains are mostly dispersed, with huts far apart.`, correct: false, misconceptionId: "C03-M9", value: "plains_dispersed" },
        { key: "C", text: t`A conurbation is a single city that has grown past 1 crore people.`, correct: false, misconceptionId: "C03-M10", value: "conurbation_one_city" },
        { key: "D", text: t`Villagers who move into a city to live are called that city's emigrants.`, correct: false, misconceptionId: "C03-M6", value: "city_emigrants" },
      ],
      solution: {
        steps: [
          t`A settlement's site is the ground it is built on.`,
          t`Compact, clustered villages are typical of the fertile northern plains.`,
          t`A conurbation is separate towns or cities grown into one built-up area.`,
          t`People who move into a city are its immigrants; they are emigrants of the place they left.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/2022 Apr cc6708e3" },
      stem: t`Which one of the following statements about cities is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "cities" } },
      options: [
        { key: "A", text: t`Any city of more than 10 lakh people is called a megacity.`, correct: false, misconceptionId: "C03-M10", value: "megacity_million" },
        { key: "B", text: t`India's 2011 level of urbanisation, 31.16 per cent, was the share of its land that was built up.`, correct: false, misconceptionId: "C03-M3", value: "built_up_land" },
        { key: "C", text: t`A town is usually a big village whose people mostly live by farming.`, correct: false, misconceptionId: "C03-M9", value: "town_farming" },
        { key: "D", text: t`New York was one of the first cities whose population passed 1 crore, by about 1950.`, correct: true, value: "new_york_first" },
      ],
      solution: {
        steps: [
          t`A megacity has more than 1 crore (10 million) people; NCERT names New York as the first, by 1950, and UN figures put Tokyo past 1 crore then too.`,
          t`A city of more than 10 lakh people is a million city.`,
          t`The level of urbanisation is the share of the population living in urban areas.`,
          t`Towns live mainly by making goods, trade and services, not by farming.`,
        ],
      },
    },
  ],
};
