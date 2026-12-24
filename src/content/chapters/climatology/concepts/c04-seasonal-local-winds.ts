import { geo, indiaFigure } from "../../../../figures/maps/india.ts";
import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** Land and sea breezes: a coast in cross-section by day (top) and by night (bottom), sea on the left and land on the right (after NCERT Fig. 9.7). */
const breezeFigure: Figure = {
  alt: "Two cross-sections of a coast, sea on the left and land on the right. Day: the land is warmer, air rises over it and pressure there is low; the sea breeze blows at the surface from the sea to the land, and high up the air flows back out to sea and sinks over it. Night: the land is cooler, air sinks over it and pressure there is high; the land breeze blows at the surface from the land to the sea, and high up the air flows back towards the land.",
  axes: "none",
  view: { x: [0, 10], y: [-0.2, 10.5] },
  elements: [
    { kind: "area", points: [[0.2, 5.4], [5, 5.4], [5, 6.2], [0.2, 6.2]], label: "Sea", tone: "accent", step: 2 },
    { kind: "area", points: [[5, 5.4], [9.8, 5.4], [9.8, 6.6], [5, 6.6]], label: "Land", tone: "good", step: 2 },
    { kind: "label", at: [0.3, 10], label: "Day", labelAt: "e", step: 2 },
    { kind: "vector", from: [7.4, 7.1], to: [7.4, 8.9], step: 2 },
    { kind: "label", at: [8.7, 6.6], label: "Low", labelAt: "n", step: 2 },
    { kind: "vector", from: [2.8, 6.95], to: [6.8, 6.95], tone: "good", step: 3 },
    { kind: "label", at: [4.8, 6.95], label: "Sea breeze", labelAt: "n", step: 3 },
    { kind: "vector", from: [6.8, 9.3], to: [2.8, 9.3], tone: "muted", step: 3 },
    { kind: "vector", from: [2.2, 8.9], to: [2.2, 6.9], tone: "muted", step: 3 },
    { kind: "area", points: [[0.2, 0.1], [5, 0.1], [5, 0.9], [0.2, 0.9]], label: "Sea", tone: "accent", step: 4 },
    { kind: "area", points: [[5, 0.1], [9.8, 0.1], [9.8, 1.3], [5, 1.3]], label: "Land", tone: "good", step: 4 },
    { kind: "label", at: [0.3, 4.7], label: "Night", labelAt: "e", step: 4 },
    { kind: "vector", from: [7.4, 3.6], to: [7.4, 1.8], step: 4 },
    { kind: "label", at: [8.7, 1.3], label: "High", labelAt: "n", step: 4 },
    { kind: "vector", from: [6.8, 1.65], to: [2.8, 1.65], tone: "good", step: 5 },
    { kind: "label", at: [4.8, 1.65], label: "Land breeze", labelAt: "n", step: 5 },
    { kind: "vector", from: [2.8, 4], to: [6.8, 4], tone: "muted", step: 5 },
    { kind: "vector", from: [2.2, 1.6], to: [2.2, 3.6], tone: "muted", step: 5 },
  ],
};

/** Mountain and valley winds: a valley in cross-section by day (top) and by night (bottom). */
const valleyFigure: Figure = {
  alt: "Two cross-sections of a mountain valley. Day: air flows up both sunlit slopes, the valley breeze, an anabatic wind. Night: cold, dense air flows down both slopes into the valley, the mountain breeze, a katabatic wind.",
  axes: "none",
  view: { x: [0, 10], y: [-0.2, 10.8] },
  elements: [
    { kind: "area", points: [[0.3, 9.7], [4, 6], [6, 6], [9.7, 9.7], [9.7, 5.4], [0.3, 5.4]], tone: "muted", step: 1 },
    { kind: "label", at: [0.3, 10.2], label: "Day", labelAt: "e", step: 1 },
    { kind: "vector", from: [3.62, 7.02], to: [1.82, 8.82], tone: "good", step: 1 },
    { kind: "vector", from: [6.38, 7.02], to: [8.18, 8.82], tone: "good", step: 1 },
    { kind: "label", at: [5, 8.6], label: "Valley breeze", labelAt: "n", step: 2 },
    { kind: "label", at: [5, 7], label: "Anabatic", labelAt: "n", step: 4 },
    { kind: "area", points: [[0.3, 4.3], [4, 0.6], [6, 0.6], [9.7, 4.3], [9.7, 0], [0.3, 0]], tone: "muted", step: 3 },
    { kind: "label", at: [0.3, 4.8], label: "Night", labelAt: "e", step: 3 },
    { kind: "vector", from: [1.82, 3.42], to: [3.62, 1.62], tone: "good", step: 3 },
    { kind: "vector", from: [8.18, 3.42], to: [6.38, 1.62], tone: "good", step: 3 },
    { kind: "label", at: [5, 3.2], label: "Mountain breeze", labelAt: "n", step: 3 },
    { kind: "label", at: [5, 1.6], label: "Katabatic", labelAt: "n", step: 4 },
  ],
};

/** A warm, dry wind down a range's leeward side (the Foehn, the Chinook): wind from the left; not to scale. */
const foehnFigure: Figure = {
  alt: "A mountain range in cross-section. A moist wind comes from the left and is forced up the windward slope; rain and snow fall on that side. The now dry air comes down the leeward slope on the right, warming as it sinks, and reaches the foot of the range as a warm, dry wind.",
  axes: "none",
  view: { x: [-1, 10.6], y: [-0.8, 6.2] },
  elements: [
    { kind: "segment", from: [-1, 0.4], to: [10.6, 0.4], tone: "muted", step: 1 },
    { kind: "area", points: [[2, 0.4], [5, 5], [8, 0.4]], tone: "muted", step: 1 },
    { kind: "vector", from: [-0.6, 1], to: [1.6, 1], step: 1 },
    { kind: "label", at: [0.5, 1], label: "Moist air", labelAt: "n", step: 1 },
    { kind: "vector", from: [2.07, 1.34], to: [4.02, 4.33], step: 1 },
    { kind: "label", at: [3.4, 0.4], label: "Windward", labelAt: "s", step: 1 },
    { kind: "label", at: [2.9, 3.3], label: "Rain, snow", labelAt: "w", step: 2 },
    { kind: "vector", from: [5.98, 4.33], to: [7.93, 1.34], tone: "bad", step: 3 },
    { kind: "label", at: [6.6, 0.4], label: "Leeward", labelAt: "s", step: 3 },
    { kind: "label", at: [6.6, 4.4], label: "Sinks, warms", labelAt: "e", step: 4 },
    { kind: "vector", from: [8.3, 1], to: [10.4, 1], tone: "bad", step: 6 },
    { kind: "label", at: [9.4, 1], label: "Warm, dry", labelAt: "n", step: 6 },
  ],
};

/**
 * The Loo on a map of north India: hot, dry winds blowing by day, mostly from the west, off the Thar Desert across
 * the northern plains from Punjab and Delhi to Bihar. Delhi 77.21° E 28.61° N, Patna 85.14° E 25.59° N.
 */
const looFigure: Figure = indiaFigure(
  "A map of north India. Arrows from the west show the Loo blowing off the Thar Desert in Rajasthan, east across the northern plains past Delhi towards Patna in Bihar.",
  [
    { kind: "vector", from: geo(72.6, 28.2), to: geo(75.8, 28.6), tone: "bad", step: 1 },
    { kind: "vector", from: geo(78.2, 27.5), to: geo(81.8, 26.8), tone: "bad", step: 1 },
    { kind: "vector", from: geo(82.6, 26.8), to: geo(85.4, 26.6), tone: "bad", step: 1 },
    { kind: "label", at: geo(80.0, 27.15), label: "Loo", labelAt: "n", tone: "bad", step: 1 },
    { kind: "label", at: geo(73.0, 26.4), label: "Thar Desert", labelAt: "s", tone: "accent", step: 3 },
    { kind: "point", at: geo(77.21, 28.61), label: "Delhi", labelAt: "n", step: 4 },
    { kind: "point", at: geo(85.14, 25.59), label: "Patna", labelAt: "s", step: 4 },
  ],
  { lon: [68, 89], lat: [21, 33] },
);

/** Jet streams in a cross-section of the northern hemisphere, equator on the left and the North Pole on the right; x is latitude / 10 and y is height in km / 3, not to scale. */
const jetFigure: Figure = {
  alt: "A cross-section of the northern hemisphere's troposphere from the equator to the North Pole, not to scale. The tropopause is highest over the tropics, lower over the middle latitudes and lowest over the pole. The subtropical jet blows just below the tropopause near 30° N, and the polar-front jet near 55° N, above the polar front, the sloping boundary between cold polar air and warmer air.",
  axes: "none",
  view: { x: [-0.8, 10.3], y: [-0.9, 6.2] },
  elements: [
    { kind: "segment", from: [0, 0], to: [9, 0], tone: "muted", step: 1 },
    { kind: "label", at: [0, 0], label: "0°", labelAt: "s", step: 1 },
    { kind: "label", at: [3, 0], label: "30° N", labelAt: "s", step: 1 },
    { kind: "label", at: [6, 0], label: "60° N", labelAt: "s", step: 1 },
    { kind: "label", at: [9, 0], label: "90° N", labelAt: "s", step: 1 },
    { kind: "segment", from: [0, 5.33], to: [2.7, 5.33], tone: "muted", step: 1 },
    { kind: "segment", from: [3.3, 4], to: [5.1, 4], tone: "muted", step: 1 },
    { kind: "segment", from: [5.9, 2.83], to: [9, 2.83], tone: "muted", step: 1 },
    { kind: "label", at: [1.3, 5.33], label: "Tropopause", labelAt: "n", step: 1 },
    { kind: "ellipse", centre: [3, 4.3], rx: 0.25, ry: 0.25, tone: "accent", step: 3 },
    { kind: "label", at: [3, 3.95], label: "Subtropical jet", labelAt: "s", step: 3 },
    { kind: "ellipse", centre: [5.5, 3.45], rx: 0.25, ry: 0.25, tone: "accent", step: 4 },
    { kind: "label", at: [5.85, 3.45], label: "Polar-front jet", labelAt: "e", step: 4 },
    { kind: "segment", from: [4.3, 0], to: [5.4, 3.15], dashed: true, tone: "muted", step: 4 },
    { kind: "label", at: [7.4, 1], label: "Cold polar air", labelAt: "n", step: 5 },
    { kind: "label", at: [2, 1], label: "Warmer air", labelAt: "n", step: 5 },
  ],
};

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`Fishermen with sailing boats on many coasts have long set out at night or before dawn, and come home in the afternoon. Why does that timing suit a boat with a sail?`,
    reveal: t`Through the night and early morning the land breeze blows from the cooled land out to sea and carries the boats out. By afternoon the sea breeze blows from the sea onto the warm land and brings them home.`,
  },
  explanation: {
    intuition: [
      t`Land heats up and cools down faster than water.`,
      t`So by day air rises over the warm land, and cooler air blows in from the sea: the **sea breeze**.`,
      t`At night the land is the cooler one, and the **land breeze** blows out to sea.`,
      t`Mountain slopes do the same: by day air flows up them, at night it drains down.`,
      t`Over a year, the same contrast reverses the **monsoon** winds between summer and winter.`,
      t`**Local winds** such as the Chinook and the Mistral have names of their own; **jet streams** race high above.`,
    ],
    formal: [
      {
        title: "Three kinds of winds",
        points: [
          t`**Permanent winds**, the planetary winds such as the trade winds, blow in much the same direction all year.`,
          t`**Seasonal winds** change direction from one season to the next: the monsoons are the best known.`,
          t`**Local winds** blow over a small area, at a certain time of day or of year.`,
          t`The pressure and wind belts shift north and south with the overhead Sun, which helps make seasonal winds.`,
          t`Many local winds come from differences in how the Earth's surfaces heat and cool, day by day or season by season.`,
        ],
      },
      {
        title: "Land and sea breezes",
        points: [
          t`Land heats up faster than the sea by day, and cools down faster at night.`,
          t`By day the land grows warmer than the sea; the air over it rises, and pressure over the land falls.`,
          t`Air from the cooler sea, where pressure is higher, blows in to the land: the **sea breeze**. High up, air flows back out to sea.`,
          t`At night the land cools faster and grows cooler than the sea, so pressure over the land is higher.`,
          t`Air then blows from the land out to the sea: the **land breeze**.`,
          t`A breeze is named from where it comes: the sea breeze comes from the sea.`,
        ],
        figure: breezeFigure,
      },
      {
        title: "Mountain and valley winds",
        points: [
          t`By day the Sun heats the mountain slopes; the air on them warms and moves up the slopes.`,
          t`Air from the valley flows up to take its place: the **valley breeze**, named from where it comes.`,
          t`At night the slopes cool, and the cold, dense air on them sinks into the valley: the **mountain breeze**.`,
          t`A wind blowing up a slope is **anabatic**; a wind blowing down a slope is **katabatic**.`,
          t`Cool air from high plateaus and ice fields that drains down into the valleys is a **katabatic wind**.`,
        ],
        figure: valleyFigure,
      },
      {
        title: "The monsoons, in outline",
        points: [
          t`**Monsoon** comes from the Arabic *mausim*, season: monsoon winds reverse their direction with the seasons.`,
          t`In summer the land grows much hotter than the sea, and low pressure forms over it.`,
          t`Moist winds then blow from the sea to the land, bringing the rainy season.`,
          t`In winter the land grows colder than the sea, so pressure over it is higher and dry winds blow out to sea.`,
          t`It works like a sea and land breeze, but over a year, helped by the shift of the wind belts.`,
          t`The monsoons are strongest over south and south-east Asia; India's monsoon has a concept of its own.`,
        ],
      },
      {
        title: "Warm winds down a mountain",
        points: [
          t`A moist wind meeting a mountain range is forced up its **windward** side, the side facing the wind.`,
          t`Rising air cools; its water vapour condenses, and rain or snow falls on the windward slopes.`,
          t`The air, now dry, comes down the **leeward** side, the side away from the wind.`,
          t`Sinking air is squeezed by the higher pressure below and warms: **adiabatic** warming, with no heat added.`,
          t`Dry air warms by about 10 °C per 1,000 m it sinks, faster than the moist air cooled while rising.`,
          t`So it reaches the leeward foot warmer and drier than it started, and can melt snow fast.`,
        ],
        figure: foehnFigure,
      },
      {
        title: "Warm and hot local winds",
        points: [
          t`The **Chinook** comes down the eastern slopes of the Rocky Mountains onto the plains of the USA and Canada.`,
          t`In winter it can raise the temperature sharply and melt the snow in a short time: the **snow eater**.`,
          t`The **Foehn** is the same kind of warm, dry wind, coming down into the valleys of the Alps, as in Switzerland.`,
          t`The **Sirocco** is a hot, dusty wind from the Sahara that blows north across the Mediterranean to southern Italy.`,
          t`The **Harmattan** is a dry, dusty wind from the north-east that blows out of the Sahara over West Africa in winter.`,
          t`Its dry air brings relief from the hot, humid weather of the West African coast: **the doctor**.`,
        ],
      },
      {
        title: "The Loo of north India",
        points: [
          t`The **Loo** is a strong, gusty, hot and dry wind of north and north-west India.`,
          t`It blows by day in May and June, the hottest months before the monsoon.`,
          t`It blows mostly from the west, off the hot, dry lands of Rajasthan and the Thar Desert.`,
          t`It sweeps across the northern plains, from Punjab and Delhi east to Bihar.`,
          t`Afternoon temperatures in its path can pass 45 °C, and it can cause heatstroke.`,
        ],
        figure: looFigure,
      },
      {
        title: "Cold local winds",
        points: [
          t`The **Mistral** is a cold, dry wind that blows from the north down the Rhône valley in France to the Mediterranean.`,
          t`The narrow valley funnels it, so it can blow very hard.`,
          t`The **Bora** is a cold, dry, gusty wind that blows down from the mountains onto the Adriatic coast.`,
          t`Both carry cold air from high land down to a warmer sea, much like a katabatic wind.`,
          t`The **Purga** is a bitterly cold wind, often full of snow, that blows across Siberia.`,
        ],
      },
      {
        title: "Jet streams",
        points: [
          t`**Jet streams** are narrow bands of very fast winds high in the troposphere, just below the tropopause.`,
          t`They blow about 9 to 14 km up, mostly from west to east, in great waves; their cores usually reach 150 km/h or more.`,
          t`The **subtropical jet** blows near 30° latitude, in each hemisphere.`,
          t`The **polar-front jet** blows over the middle latitudes, above the polar front.`,
          t`The **polar front** is the boundary where cold polar air meets warmer air from lower latitudes.`,
        ],
        figure: jetFigure,
      },
      {
        title: "Jets, flights and the monsoon",
        points: [
          t`Jet streams shift towards the poles in summer and towards the equator in winter, with the wind belts.`,
          t`They are strongest in winter, when cold polar air and warm tropical air differ most.`,
          t`Airliners cruise near jet-stream heights: flights heading east ride a jet to save time and fuel.`,
          t`Over India, the subtropical jet blows south of the Himalayas in winter; its move north in early summer is linked to the monsoon's onset.`,
          t`From June a **tropical easterly jet** also blows high over the peninsula, at about 14 km, linked to the monsoon.`,
        ],
      },
    ],
    worked: {
      prompt: t`Moist air from the Pacific Ocean crosses the Rocky Mountains in winter and comes down onto the plains east of them. Work out how the air changes on the way, and name the wind.`,
      steps: [
        t`On the western, windward slopes the air is forced up; it cools, its vapour condenses, and snow or rain falls there.`,
        t`Having lost most of its moisture, the air crosses the crest dry.`,
        t`It sinks down the eastern, leeward slopes and is compressed, so it warms, by about 10 °C for every 1,000 m.`,
        t`That is faster than it cooled on the way up, while its vapour was condensing: so it arrives warmer and drier than it started.`,
      ],
      answer: t`It reaches the plains as a warm, dry wind that can melt snow in a short time: the Chinook, the snow eater.`,
    },
    visualSpec: t`Slide the Sun across the sky over a coast and a mountain valley, and watch the winds turn: the sea and valley breezes by day, the land and mountain breezes by night.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Gets land and water backwards: thinks water heats up and cools down faster than land, so the sea is warmer by day and in summer, and cooler at night.",
      remediation: "Land heats up and cools down faster than water. So by day and in summer the land is the warmer, with lower pressure over it, and the wind blows in from the sea.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C04-M2",
      mistake: "Thinks warm air brings high pressure, so air flows out from heated land or sunlit slopes.",
      remediation: "Heated air rises, so pressure over a warm surface falls, and air flows in towards it: from the sea to warm land by day, and from the sea in the summer monsoon.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C04-M3",
      mistake: "Names a wind by where it blows to: calls the day's wind from the sea a land breeze, cold air draining into a valley a valley breeze, an upslope wind a mountain breeze, and a westerly a wind blowing west.",
      remediation: "Winds are named from where they come. The sea breeze blows from the sea, the valley breeze up from the valley, the mountain breeze down from the mountain, and a westerly from the west.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C04-M4",
      mistake: "Swaps anabatic and katabatic: thinks a katabatic wind blows up a slope and an anabatic wind down one.",
      remediation: "An anabatic wind blows up a slope, as the valley breeze does by day. A katabatic wind blows down one, as cold, dense air drains into the valleys.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Thinks a wind coming down from snowy mountains must be cold, so takes the Chinook and the Foehn for cold winds, like the night's mountain breeze.",
      remediation: "Sinking air is compressed and warms. The Chinook and the Foehn come down warm and dry and can melt snow; the cold drainage of the night is a katabatic wind.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C04-M6",
      mistake: "Mixes up the two warm mountain winds: puts the Chinook in the Alps and the Foehn on the Rocky Mountains.",
      remediation: "The Chinook comes down the eastern slopes of the Rockies, in North America. The Foehn comes down into the valleys of the Alps, in Europe.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Mixes up the Sahara's two winds: sends the Sirocco over West Africa and the Harmattan across the Mediterranean.",
      remediation: "The Sirocco blows from the Sahara north across the Mediterranean to southern Italy. The Harmattan blows from the north-east over West Africa.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Mixes up the cold winds of southern Europe: puts the Mistral on the Adriatic coast and the Bora in the Rhône valley.",
      remediation: "The Mistral blows down the Rhône valley of France to the Mediterranean. The Bora blows down from the mountains onto the Adriatic coast.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Thinks seasonal winds stay fixed: takes the monsoons for permanent winds that blow from the sea all year, and the jet streams for bands that never shift.",
      remediation: "Monsoon winds reverse with the seasons: from the sea in summer, from the land in winter. Jet streams shift too, towards the poles in summer and the equator in winter.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C04-M10",
      mistake: "Thinks jet streams blow above the weather, in the stratosphere or higher.",
      remediation: "Jet streams blow in the upper troposphere, just below the tropopause, about 9 to 14 km up: below the stratosphere and its ozone layer.",
      fallback: { kind: "concept", id: "C01" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice a982ef3f" },
      stem: t`Which one of the following statements about land and sea breezes is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "breezes" } },
      options: [
        { key: "A", text: t`By day the wind blows from the sea to the land, and it is called the land breeze`, correct: false, misconceptionId: "C04-M3", value: "called_land_breeze" },
        { key: "B", text: t`By day the land heats faster than the sea, so the wind blows from the sea to the land`, correct: true, value: "day_land_heats" },
        { key: "C", text: t`By day the warm land has the higher pressure, so the air flows out from it to the sea`, correct: false, misconceptionId: "C04-M2", value: "warm_land_high" },
        { key: "D", text: t`At night the sea cools more quickly than the land, so the wind blows from the sea to the land`, correct: false, misconceptionId: "C04-M1", value: "night_sea_cools" },
      ],
      solution: {
        steps: [
          t`Land heats up faster than water, so by day the land is warmer and pressure over it falls.`,
          t`Air from the cooler sea, where pressure is higher, blows in to the land.`,
          t`It comes from the sea, so it is the sea breeze. At night the land cools faster and the land breeze blows out to sea.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 2b6adf2f" },
      stem: t`Cool, dense air that drains at night from high plateaus and ice fields down into the valleys is called:`,
      verify: { kind: "value", inputs: {  }, params: { q: "drainage" } },
      options: [
        { key: "A", text: t`An anabatic wind`, correct: false, misconceptionId: "C04-M4", value: "anabatic" },
        { key: "B", text: t`A valley breeze`, correct: false, misconceptionId: "C04-M3", value: "valley_breeze" },
        { key: "C", text: t`The Foehn`, correct: false, misconceptionId: "C04-M5", value: "foehn" },
        { key: "D", text: t`A katabatic wind`, correct: true, value: "katabatic" },
      ],
      solution: {
        steps: [
          t`A wind blowing down a slope is katabatic; one blowing up a slope is anabatic.`,
          t`Cool, dense air draining down from plateaus and ice fields into the valleys is a katabatic wind.`,
          t`The Foehn is warm and dry, warmed as it sinks; the valley breeze blows up from the valley by day.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 3833f1f4" },
      stem: t`Which one of the following pairs of local wind and region is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pairs" } },
      options: [
        { key: "A", text: t`Loo: the northern plains of India`, correct: true, value: "loo_india" },
        { key: "B", text: t`Chinook: the valleys of the Alps`, correct: false, misconceptionId: "C04-M6", value: "chinook_alps" },
        { key: "C", text: t`Sirocco: the coast of West Africa`, correct: false, misconceptionId: "C04-M7", value: "sirocco_west_africa" },
        { key: "D", text: t`Bora: the Rhône valley of France`, correct: false, misconceptionId: "C04-M8", value: "bora_rhone" },
      ],
      solution: {
        steps: [
          t`The Loo is the hot, dry summer wind of the northern plains of India: this pair is right.`,
          t`The Chinook comes down the Rockies, not the Alps; the Sirocco blows north from the Sahara to southern Italy.`,
          t`The Bora blows onto the Adriatic coast; the Rhône valley's cold wind is the Mistral.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice f9ce862c" },
      stem: t`Which one of the following statements about the monsoon winds is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "monsoon" } },
      options: [
        { key: "A", text: t`In summer the hot land has the higher pressure, so the winds blow out from it to the sea`, correct: false, misconceptionId: "C04-M2", value: "summer_land_high" },
        { key: "B", text: t`They blow from the sea to the land in every season of the year, bringing rain`, correct: false, misconceptionId: "C04-M9", value: "sea_to_land_all_year" },
        { key: "C", text: t`In winter the land grows colder than the sea, so dry winds blow from the land to the sea`, correct: true, value: "winter_land_to_sea" },
        { key: "D", text: t`In summer the sea heats up faster than the land, so the winds blow from the land to the sea`, correct: false, misconceptionId: "C04-M1", value: "summer_sea_heats" },
      ],
      solution: {
        steps: [
          t`Land heats up and cools down faster than the sea, and heated air rises, lowering the pressure.`,
          t`In summer the hot land has low pressure, so moist winds blow in from the sea.`,
          t`In winter the land grows colder than the sea, pressure over it rises, and dry winds blow from the land to the sea.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 5c6af758" },
      stem: t`Which one of the following statements about jet streams is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "jets" } },
      options: [
        { key: "A", text: t`They are called westerly jets because they blow towards the west`, correct: false, misconceptionId: "C04-M3", value: "towards_west" },
        { key: "B", text: t`They usually blow in the stratosphere, high above the clouds`, correct: false, misconceptionId: "C04-M10", value: "stratosphere" },
        { key: "C", text: t`They stay over the same latitudes all year, not shifting with the seasons`, correct: false, misconceptionId: "C04-M9", value: "never_shift" },
        { key: "D", text: t`They mostly blow from west to east, near the tropopause`, correct: true, value: "west_to_east_tropopause" },
      ],
      solution: {
        steps: [
          t`Jet streams blow just below the tropopause, about 9 to 14 km up, in the upper troposphere.`,
          t`They blow mostly from west to east: winds are named from where they come, so they are westerly jets.`,
          t`They shift with the seasons, towards the poles in summer and the equator in winter.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2024 Sep fbee888c" },
      stem: t`Which one of the following statements about local winds is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "local" } },
      options: [
        { key: "A", text: t`The Chinook is a cold wind that drains down off the snowy Rocky Mountains`, correct: false, misconceptionId: "C04-M5", value: "chinook_cold" },
        { key: "B", text: t`The Harmattan, a dry wind from the Sahara, is called 'the doctor' in West Africa`, correct: true, value: "harmattan_doctor" },
        { key: "C", text: t`The Mistral is a cold wind that blows down onto the Adriatic coast`, correct: false, misconceptionId: "C04-M8", value: "mistral_adriatic" },
        { key: "D", text: t`The mountain breeze is the wind that blows up the slopes on sunny days`, correct: false, misconceptionId: "C04-M3", value: "mountain_breeze_up" },
      ],
      solution: {
        steps: [
          t`The Harmattan is a dry, dusty wind from the Sahara; its dry air relieves the humid heat of the West African coast, so it is called the doctor.`,
          t`The Chinook warms as it sinks down the Rockies and melts snow; the Mistral blows down the Rhône valley of France.`,
          t`The wind that blows up the slopes by day is the valley breeze, named from where it comes.`,
        ],
      },
    },
  ],
};
