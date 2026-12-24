import { geo, indiaFigure } from "../../../../figures/maps/india.ts";
import type { Concept, Figure, FigureElement, Pt } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const note = (lon: number, lat: number, label: string, labelAt: At, step?: number, tone: Tone = "accent"): FigureElement => ({
  kind: "label",
  at: geo(lon, lat),
  label,
  labelAt,
  tone,
  ...(step && { step }),
});

/**
 * Cold and warm fronts in cross-section, not to scale (C06's front look). Top: a cold front, the cold wedge pushing
 * in from the left under warm air, steep, with a tall cumulonimbus. Bottom: a warm front, warm air from the left
 * gliding up the gentle slope of the cold wedge, with a long sheet of cloud.
 */
const frontsFigure: Figure = {
  alt: "Two cross-sections, not to scale. Top, a cold front: a wedge of cold air on the left pushes in under the warm air on the right. Its front is steep, the warm air is lifted sharply into a tall cumulonimbus cloud, and heavy rain falls near the front. Bottom, a warm front: warm air on the left glides up the gentle slope of a wedge of cold air on the right. A long, thin sheet of cloud spreads over the slope, nimbostratus low down near the front and cirrus high up far ahead, and steady rain falls from it near the front.",
  axes: "none",
  view: { x: [-0.5, 10.5], y: [-0.9, 12.6] },
  elements: [
    // Cold front (top panel).
    { kind: "segment", from: [-0.5, 6.6], to: [10.5, 6.6], tone: "muted", step: 1 },
    { kind: "area", points: [[-0.4, 6.6], [5.0, 6.6], [4.8, 7.2], [4.1, 8.0], [2.6, 8.8], [-0.4, 9.2]], tone: "accent", step: 1 },
    { kind: "label", at: [1.2, 7.5], label: "Cold air", labelAt: "n", tone: "accent", step: 1 },
    { kind: "vector", from: [0.3, 7.1], to: [3.4, 7.1], tone: "accent", step: 1 },
    { kind: "label", at: [8.6, 7.4], label: "Warm air", labelAt: "n", tone: "bad", step: 1 },
    { kind: "label", at: [5.0, 6.6], label: "Cold front", labelAt: "s", step: 1 },
    { kind: "vector", from: [7.5, 6.9], to: [6.3, 9.0], tone: "bad", step: 2 },
    { kind: "area", points: [[4.1, 9.2], [6.9, 9.2], [7.2, 9.6], [7.0, 10.1], [7.2, 10.6], [6.9, 11.0], [8.2, 11.3], [8.3, 11.7], [2.9, 11.7], [3.0, 11.3], [4.2, 11.0], [3.9, 10.6], [4.1, 10.1], [3.8, 9.6]], tone: "bad", step: 2 },
    { kind: "label", at: [5.6, 11.7], label: "Cumulonimbus", labelAt: "n", step: 2 },
    { kind: "segment", from: [4.3, 9.1], to: [4.2, 6.7], dashed: true, tone: "accent", step: 3 },
    { kind: "segment", from: [4.9, 9.1], to: [4.8, 6.7], dashed: true, tone: "accent", step: 3 },
    { kind: "segment", from: [5.5, 9.1], to: [5.4, 6.7], dashed: true, tone: "accent", step: 3 },
    // Warm front (bottom panel).
    { kind: "segment", from: [-0.5, 0.4], to: [10.5, 0.4], tone: "muted", step: 4 },
    { kind: "area", points: [[2.6, 0.4], [10.4, 0.4], [10.4, 3.1]], tone: "accent", step: 4 },
    { kind: "label", at: [8.6, 0.5], label: "Cold air", labelAt: "n", tone: "accent", step: 4 },
    { kind: "label", at: [0.9, 1.7], label: "Warm air", labelAt: "n", tone: "bad", step: 4 },
    { kind: "vector", from: [0.6, 1.0], to: [3.8, 1.9], tone: "bad", step: 4 },
    { kind: "label", at: [2.6, 0.4], label: "Warm front", labelAt: "s", step: 4 },
    { kind: "area", points: [[4.4, 1.6], [10.2, 3.6], [10.3, 3.95], [9.6, 3.95], [4.6, 2.9], [4.2, 2.3]], tone: "bad", step: 5 },
    { kind: "label", at: [4.4, 2.8], label: "Nimbostratus", labelAt: "nw", step: 5 },
    { kind: "label", at: [9.9, 3.95], label: "Cirrus", labelAt: "n", step: 5 },
    { kind: "segment", from: [5.0, 1.8], to: [4.9, 0.5], dashed: true, tone: "accent", step: 6 },
    { kind: "segment", from: [5.6, 2.0], to: [5.5, 0.5], dashed: true, tone: "accent", step: 6 },
    { kind: "segment", from: [6.2, 2.2], to: [6.1, 0.5], dashed: true, tone: "accent", step: 6 },
  ],
};

/**
 * A temperate cyclone in plan, northern hemisphere, north up, not to scale (after NCERT Fig. 9.9): a low with a warm
 * front running east and a cold front running south-west, the warm sector between them, winds turning anticlockwise.
 */
const temperateFigure: Figure = {
  alt: "A plan of a temperate cyclone in the northern hemisphere, north at the top. Cold air lies to the north. At the centre is a low. A warm front runs from the low to the east and south-east, and a cold front from the low to the south-west; between them, to the south, lies the warm sector of warm air. Arrows show the winds turning anticlockwise round the low, and a large arrow shows the whole cyclone moving east.",
  axes: "none",
  view: { x: [-0.2, 10.2], y: [-0.2, 8.4] },
  elements: [
    { kind: "label", at: [1.6, 6.9], label: "Cold air", labelAt: "n", tone: "accent", step: 3 },
    { kind: "point", at: [4.6, 4.8], label: "Low", labelAt: "nw", step: 4 },
    { kind: "vector", from: [5.4, 6.3], to: [4.0, 6.3], tone: "accent", step: 4 },
    { kind: "vector", from: [2.8, 5.6], to: [2.8, 4.2], tone: "accent", step: 4 },
    { kind: "vector", from: [3.9, 3.0], to: [5.3, 3.0], tone: "bad", step: 4 },
    { kind: "vector", from: [7.0, 2.4], to: [7.0, 3.8], tone: "bad", step: 4 },
    { kind: "area", points: [[4.6, 4.8], [6.0, 4.6], [7.5, 4.1], [9.0, 3.2], [9.0, 0.6], [1.6, 0.6], [2.6, 1.8], [3.6, 3.1]], tone: "bad", step: 5 },
    { kind: "curve", points: [[4.6, 4.8], [6.0, 4.6], [7.5, 4.1], [9.0, 3.2]], tone: "bad", step: 5 },
    { kind: "curve", points: [[4.6, 4.8], [3.6, 3.1], [2.6, 1.8], [1.6, 0.6]], tone: "accent", step: 5 },
    { kind: "label", at: [8.0, 3.9], label: "Warm front", labelAt: "ne", step: 5 },
    { kind: "label", at: [1.9, 1.4], label: "Cold front", labelAt: "w", step: 5 },
    { kind: "label", at: [5.6, 1.4], label: "Warm sector", labelAt: "e", tone: "bad", step: 5 },
    { kind: "vector", from: [6.8, 7.4], to: [9.4, 7.4], step: 6 },
    { kind: "label", at: [8.1, 7.4], label: "Moves east", labelAt: "n", step: 6 },
  ],
};

/** A rain band of a northern-hemisphere tropical cyclone: it trails clockwise as it runs outward (radius r0 to r1). */
function band(theta0: number, r0: number, r1: number, turn: number): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i <= 16; i++) {
    const r = r0 + ((r1 - r0) * i) / 16;
    const th = ((theta0 - (turn * Math.log(r / r0)) / Math.log(r1 / r0)) * Math.PI) / 180;
    pts.push([Math.round(r * Math.cos(th) * 1000) / 1000, Math.round(r * Math.sin(th) * 1000) / 1000]);
  }
  return pts;
}

/** A wind arrow at radius r and angle phi (degrees), turning anticlockwise and a little inwards. */
function wind(phi: number, r: number, len: number): FigureElement {
  const p = (phi * Math.PI) / 180;
  const [x, y] = [r * Math.cos(p), r * Math.sin(p)];
  const [dx, dy] = [-Math.sin(p) - 0.3 * Math.cos(p), Math.cos(p) - 0.3 * Math.sin(p)];
  const k = len / Math.hypot(dx, dy);
  const q = (v: number) => Math.round(v * 1000) / 1000;
  return { kind: "vector", from: [q(x), q(y)], to: [q(x + k * dx), q(y + k * dy)], tone: "accent", step: 5 };
}

/** A mature tropical cyclone in plan, northern hemisphere, not to scale (the eye, the eye wall, spiral rain bands). */
const tropicalFigure: Figure = {
  alt: "A plan of a mature tropical cyclone in the northern hemisphere, not to scale. At the centre is the small, calm eye. A ring round it is the eye wall. Three rain bands spiral outwards from the eye wall. Arrows show the winds circling the centre anticlockwise and drawing in towards it.",
  axes: "none",
  view: { x: [-5, 5], y: [-4.8, 4.8] },
  elements: [
    { kind: "circle", centre: [0, 0], r: 0.6, tone: "muted", step: 1 },
    { kind: "label", at: [0, -0.15], label: "Eye", labelAt: "n", step: 1 },
    { kind: "circle", centre: [0, 0], r: 1.45, tone: "bad", step: 2 },
    { kind: "label", at: [0, -0.5], label: "Eye wall", labelAt: "s", tone: "bad", step: 2 },
    { kind: "curve", points: band(90, 1.55, 4.4, 160), tone: "bad", step: 4 },
    { kind: "curve", points: band(210, 1.55, 4.4, 160), tone: "bad", step: 4 },
    { kind: "curve", points: band(330, 1.55, 4.4, 160), tone: "bad", step: 4 },
    { kind: "label", at: [2.3, 3.5], label: "Rain bands", labelAt: "ne", tone: "bad", step: 4 },
    wind(20, 3.2, 1.1),
    wind(140, 3.2, 1.1),
    wind(260, 3.2, 1.1),
    { kind: "label", at: [-0.6, -3.25], label: "Anticlockwise", labelAt: "s", tone: "accent", step: 5 },
  ],
};

// Coordinates (decimal degrees, looked up): Paradip 86.61E 20.27N and Puri 85.83E 19.81N (Odisha coast); Chennai
// 80.27E 13.08N; Diu 70.98E 20.71N (Saurashtra coast). Each arrow's tip stops in the sea short of that coast.
/** Typical tracks: Bay of Bengal storms move west or north-west onto the east coast; an Arabian Sea storm north-north-west. */
const indiaTracks: Figure = indiaFigure(
  "A map of India and the seas around it. In the Bay of Bengal two arrows show typical cyclone tracks moving west and north-west towards India's east coast, one towards the Odisha coast and one towards Chennai. In the Arabian Sea one arrow moves north-north-west, passing west of the Gujarat coast.",
  [
    note(88.0, 7.2, "Bay of Bengal", "n", 1),
    { kind: "vector", from: geo(91.8, 14.6), to: geo(87.0, 19.4), tone: "bad", step: 3 },
    { kind: "vector", from: geo(87.6, 10.4), to: geo(81.2, 12.9), tone: "bad", step: 3 },
    note(68.8, 8.6, "Arabian Sea", "n", 1),
    { kind: "vector", from: geo(70.2, 11.8), to: geo(68.4, 21.3), tone: "bad", step: 3 },
  ],
  { lon: [63, 97], lat: [6, 27] },
);

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`A ship is caught in a tropical cyclone, with screaming winds and lashing rain. Suddenly the wind drops, the rain stops and the sky above may even clear. Is the storm over?`,
    reveal: t`No. The ship has reached the **eye**, a calm patch of sinking air at the storm's centre. Beyond it lies the far side of the **eye wall**, and its fierce winds will return, now blowing from the opposite direction.`,
  },
  explanation: {
    intuition: [
      t`An **air mass** is a huge body of air with much the same temperature and moisture across it.`,
      t`Where two unlike air masses meet, the boundary is a **front**; its passage changes the weather abruptly.`,
      t`In the middle latitudes, **temperate cyclones** grow along fronts and travel east with the westerlies.`,
      t`Over warm tropical seas, **tropical cyclones** grow on the heat released as water vapour condenses.`,
      t`Tropical cyclones bring violent winds, very heavy rain and storm surges; each region has its own name for them.`,
      t`Thunderstorms and tornadoes are smaller storms, short-lived but violent.`,
    ],
    formal: [
      {
        title: "Air masses and source regions",
        points: [
          t`Air that stays long over a vast, uniform surface takes on that surface's temperature and moisture.`,
          t`Such air is an **air mass**: a large body of air with little horizontal change in temperature and moisture.`,
          t`The surface it forms over, such as a vast ocean or a wide plain, is its **source region**.`,
          t`The air must stay put for long, so air masses usually form under settled high pressure, not in cyclones.`,
          t`When an air mass moves away, it carries its warmth or cold, dryness or moisture to new places.`,
        ],
      },
      {
        title: "Five kinds of air mass",
        points: [
          t`The first word tells the surface: **maritime** air masses form over seas and are moist; **continental** ones over land and are dry.`,
          t`The second tells the latitude: **tropical** air masses are warm; **polar** and **arctic** ones are cold.`,
          t`Warm tropical and subtropical oceans give **maritime tropical (mT)** air.`,
          t`The subtropical hot deserts give **continental tropical (cT)** air.`,
          t`The relatively cold oceans of high latitudes give **maritime polar (mP)** air.`,
          t`Snow-covered high-latitude continents give **continental polar (cP)** air; the ice-covered Arctic and Antarctica give **continental arctic (cA)**.`,
        ],
      },
      {
        title: "Fronts",
        points: [
          t`Where two different air masses meet, the boundary zone between them is a **front**.`,
          t`The forming of fronts is called **frontogenesis**.`,
          t`Fronts occur in the middle latitudes, where warm tropical air meets cold polar air.`,
          t`Temperature and pressure change steeply across a front, so its passage brings abrupt changes in temperature.`,
          t`Along a front, the lighter warm air is made to rise, forming clouds and precipitation.`,
          t`There are four types: cold, warm, stationary and occluded. A front that does not move is a **stationary front**.`,
        ],
      },
      {
        title: "Cold and warm fronts",
        points: [
          t`At a **cold front**, cold air moves towards the warm air and pushes in under it like a wedge.`,
          t`The steep front lifts the warm air sharply, building tall cumulonimbus clouds.`,
          t`Heavy showers and often thunderstorms follow, and the temperature drops suddenly.`,
          t`At a **warm front**, warm air moves towards the cold air and glides up over its gentle slope.`,
          t`A long sheet of layer cloud spreads far ahead: cirrus high up, then lower clouds down to nimbostratus.`,
          t`Its rain or snow is steady and long-lasting, over a wide area.`,
        ],
        figure: frontsFigure,
      },
      {
        title: "Temperate cyclones",
        points: [
          t`Cyclones of the middle and high latitudes, beyond the tropics, are **extra-tropical** or temperate cyclones.`,
          t`They form along the **polar front**, which at first is stationary.`,
          t`In the northern hemisphere, warm air blows from the south of the front and cold air from the north.`,
          t`When pressure drops along the front, warm air moves north and cold air south: an anticlockwise circulation begins.`,
          t`A warm front and a cold front grow, with a **warm sector** of warm air between them and cold air around.`,
          t`Carried by the westerlies, temperate cyclones travel from west to east, over land and sea alike.`,
        ],
        figure: temperateFigure,
      },
      {
        title: "A temperate cyclone's life",
        points: [
          t`Ahead of the warm front, warm air glides over the cold air; a sequence of clouds brings precipitation.`,
          t`From behind, the cold front pushes the warm air up, and cumulus clouds develop along it.`,
          t`The cold front moves faster than the warm front and finally overtakes it.`,
          t`The warm air is then lifted right off the ground: the front is **occluded**, and the cyclone dies out.`,
          t`So its stages run: frontogenesis, the mature cyclone, the occlusion, and its end.`,
        ],
      },
      {
        title: "Where tropical cyclones form",
        points: [
          t`**Tropical cyclones** are violent storms that form over tropical seas and move to the coasts.`,
          t`They need a large sea surface warmer than about 27 °C, to supply heat and moisture.`,
          t`They need the Coriolis force to set the air spinning, so they almost never form within about 5° of the equator.`,
          t`They need small **vertical wind shear**, little change of wind speed with height, so the tall storm is not torn apart.`,
          t`They need a weak low or cyclonic circulation already there, with air spreading out, **upper divergence**, above it.`,
        ],
      },
      {
        title: "What drives a tropical cyclone",
        points: [
          t`Its energy comes from condensation in the towering cumulonimbus clouds around its centre.`,
          t`The warm sea keeps supplying moisture, so the storm grows stronger.`,
          t`On reaching land the moisture supply is cut off, and the storm weakens and dies out.`,
          t`The place where it crosses the coast is its **landfall**.`,
          t`Its winds pile sea water onto the coast: a **storm surge**, which floods the coastal lowlands.`,
          t`Tropical cyclones move from east to west in the trade-wind belt; many later curve away towards the pole.`,
        ],
      },
      {
        title: "Inside a tropical cyclone",
        points: [
          t`At the centre is the **eye**: a calm region of sinking air, with the lowest pressure.`,
          t`Around it is the **eye wall**, where air spirals strongly upward, as high as the tropopause.`,
          t`The eye wall has the fastest winds, in the strongest storms 250 km/h or more, and torrential rain.`,
          t`**Rain bands** of cumulus and cumulonimbus clouds may spiral out from the eye wall.`,
          t`In the northern hemisphere the winds circle the centre anticlockwise; in the southern, clockwise.`,
          t`Over the Bay of Bengal, the Arabian Sea and the Indian Ocean, the storm is about 600 to 1,200 km across.`,
        ],
        figure: tropicalFigure,
      },
      {
        title: "Names by region",
        points: [
          t`The same kind of storm has a different name in each region.`,
          t`In the Indian Ocean they are **cyclones**.`,
          t`In the Atlantic they are **hurricanes**.`,
          t`In the western Pacific and the South China Sea they are **typhoons**.`,
          t`Off north-western Australia they are **willy-willies**.`,
        ],
      },
      {
        title: "Cyclones of India",
        points: [
          t`The Bay of Bengal gets many more tropical cyclones than the Arabian Sea.`,
          t`They have two peak seasons: May, before the monsoon, and November, after it.`,
          t`Bay of Bengal cyclones usually move west or north-west onto India's east coast; Arabian Sea ones mostly head north or north-west.`,
          t`Some Bay of Bengal cyclones, especially in May, recurve north-east towards Bangladesh and Myanmar.`,
          t`Storm surges flood the low deltas and coasts of Odisha, Andhra Pradesh, Tamil Nadu and West Bengal.`,
          t`Warnings now save lives: the 1999 Odisha cyclone killed about 10,000 people; Cyclone Fani, in 2019, far fewer.`,
        ],
        figure: indiaTracks,
      },
      {
        title: "Tropical and temperate cyclones compared",
        points: [
          t`Temperate cyclones have a clear system of fronts; tropical cyclones have none.`,
          t`Temperate cyclones can form over land or sea; tropical ones form only over seas and die out on land.`,
          t`A temperate cyclone affects a much larger area than a tropical cyclone.`,
          t`A tropical cyclone's winds are much faster, and it is more destructive.`,
          t`Temperate cyclones move from west to east; tropical cyclones from east to west.`,
        ],
      },
      {
        title: "Thunderstorms and tornadoes",
        points: [
          t`Thunderstorms and tornadoes are severe local storms: short-lived and over a small area, but violent.`,
          t`A **thunderstorm** is a well-grown cumulonimbus cloud giving thunder and lightning, from intense convection on hot, moist days.`,
          t`Where the cloud reaches heights below freezing, hail forms; with too little moisture, a dust storm results.`,
          t`From a severe thunderstorm, a spiralling wind may come down like an elephant's trunk: a **tornado**, with very low pressure at its centre.`,
          t`Tornadoes occur mostly in the middle latitudes; a tornado over the sea is a **waterspout**.`,
          t`A tornado is far smaller and shorter-lived than a tropical cyclone, and is not a kind of one.`,
        ],
      },
    ],
    worked: {
      prompt: t`A tropical cyclone forms over the Bay of Bengal in November, near 12° N. (a) Which way do its winds circle the centre? (b) Which way does it usually move? (c) Why does it weaken after it crosses the coast?`,
      steps: [
        t`(a) It is in the northern hemisphere, where the Coriolis force turns winds to the right: they circle the low **anticlockwise**.`,
        t`(b) Tropical cyclones move from east to west: a Bay of Bengal cyclone usually heads **west or north-west**, onto India's east coast.`,
        t`(c) Its energy comes from condensation of moisture from the warm sea.`,
        t`Over land, that **moisture supply is cut off**, so the storm weakens and dies out.`,
      ],
      answer: t`(a) Anticlockwise; (b) west or north-west, towards India's east coast; (c) over land its supply of moisture from the sea is cut off.`,
    },
    visualSpec: t`Drag a cold or a warm air mass into another and watch the front form, steep with towering cloud or gentle with a long cloud sheet; then slide a low over warm sea or onto land and watch its eye, eye wall and rain bands grow or fade.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Thinks an air mass can form wherever air keeps moving, even in a cyclone where air flows in and rises, instead of where air stays long over a vast, uniform surface.",
      remediation: "An air mass forms where air stays long over a vast, uniform surface, such as an ocean or a wide plain, usually under settled high pressure. In a cyclone the air keeps flowing in and rising, so it cannot settle.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C07-M2",
      mistake: "Gets air masses' moisture backwards: thinks maritime air masses are dry and continental ones moist.",
      remediation: "An air mass takes its moisture from its source region. Maritime air masses form over the sea and are moist; continental ones form over land and are dry.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M3",
      mistake: "Pictures every front as gentle: thinks the weather changes only slowly as a front passes, with steady drizzle, even at a cold front.",
      remediation: "Across a front, temperature and pressure change steeply, so its passage brings abrupt change. A cold front lifts warm air sharply: cumulonimbus, heavy showers and often thunderstorms.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M4",
      mistake: "Swaps the cold and warm fronts: gives the warm front the cold front's speed and sharp lifting, so thinks the warm front overtakes the cold front.",
      remediation: "The cold front moves faster than the warm front and finally overtakes it, lifting the warm air off the ground: the occluded front. The warm front is the slow, gentle one.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M5",
      mistake: "Puts fronts in the tropics: thinks fronts are commonest there, and that tropical cyclones, like temperate ones, grow from warm and cold air masses meeting along fronts.",
      remediation: "Fronts belong to the middle latitudes, where warm tropical air meets cold polar air. Tropical cyclones have no fronts: they grow over warm seas.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Swaps the directions cyclones travel: thinks temperate cyclones move east to west and tropical cyclones west to east.",
      remediation: "Temperate cyclones travel from west to east, with the westerlies of the middle latitudes. Tropical cyclones move from east to west, in the belt of the trade winds.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C07-M7",
      mistake: "Thinks tropical cyclones form best on or near the equator, in the heart of the tropics, missing that they need the Coriolis force to spin.",
      remediation: "A tropical cyclone needs the Coriolis force to set its air spinning. The force is absent at the equator, so they almost never form within about 5° of it.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C07-M8",
      mistake: "Puts a tropical cyclone's fiercest winds and heaviest rain in its eye, the centre, rather than in the eye wall around it.",
      remediation: "The eye is calm, with sinking air. The fastest winds and torrential rain are in the eye wall around it, where air spirals strongly upward.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Thinks a tropical cyclone runs on strong winds rather than on a warm sea's moisture: expects strong winds changing with height to help it, and land to strengthen it.",
      remediation: "Its energy comes from condensation of moisture supplied by the warm sea. Strong vertical wind shear tears a growing storm apart, and over land the moisture is cut off, so it dies out.",
      fallback: { kind: "ext", topic: "latent heat of condensation (C05 Humidity, Condensation and Clouds)" },
    },
    {
      id: "C07-M10",
      mistake: "Mixes up the regional names: takes typhoons for the Atlantic's tropical cyclones and hurricanes for the western Pacific's.",
      remediation: "Hurricanes are the Atlantic's tropical cyclones; typhoons are those of the western Pacific and the South China Sea; cyclones, the Indian Ocean's; willy-willies, north-western Australia's.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2019 Apr ba8e88b0" },
      stem: t`Which one of the following statements about air masses is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "airmass" } },
      options: [
        { key: "A", text: t`An air mass forms best in a cyclone, where air keeps flowing in and rising`, correct: false, misconceptionId: "C07-M1", value: "forms_in_cyclone" },
        { key: "B", text: t`A maritime air mass is dry, and a continental one is moist`, correct: false, misconceptionId: "C07-M2", value: "maritime_dry" },
        { key: "C", text: t`An air mass forms where air stays long over a vast, uniform surface`, correct: true, value: "uniform_surface" },
        { key: "D", text: t`Where two air masses meet, the weather changes only slowly`, correct: false, misconceptionId: "C07-M3", value: "slow_change" },
      ],
      solution: {
        steps: [
          t`An air mass takes on the temperature and moisture of a vast, uniform surface by staying over it for long.`,
          t`In a cyclone the air keeps flowing in and rising, so no air mass can form there.`,
          t`Maritime air masses are moist and continental ones dry, and a front between two air masses brings abrupt change.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2024 Apr e6de738f" },
      stem: t`Which one of the following statements about fronts is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "fronts" } },
      options: [
        { key: "A", text: t`A cold front lifts warm air sharply, often bringing thunderstorms`, correct: true, value: "cold_lifts_sharply" },
        { key: "B", text: t`A warm front moves faster than a cold front and overtakes it`, correct: false, misconceptionId: "C07-M4", value: "warm_overtakes" },
        { key: "C", text: t`Fronts are commonest in the tropics, where the trade winds meet`, correct: false, misconceptionId: "C07-M5", value: "tropics_common" },
        { key: "D", text: t`A cold front brings slow change and days of steady drizzle`, correct: false, misconceptionId: "C07-M3", value: "cold_slow_drizzle" },
      ],
      solution: {
        steps: [
          t`At a cold front, cold air pushes in under the warm air along a steep front and lifts it sharply.`,
          t`Tall cumulonimbus clouds build, with heavy showers and often thunderstorms, and the temperature drops suddenly.`,
          t`The cold front, not the warm front, is the faster one; and fronts belong to the middle latitudes, not the tropics.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2026 Apr 6a7b496a" },
      stem: t`Which one of the following correctly compares temperate (extra-tropical) cyclones with tropical cyclones?`,
      verify: { kind: "value", inputs: {  }, params: { q: "compare" } },
      options: [
        { key: "A", text: t`Temperate cyclones move east to west; tropical ones, west to east`, correct: false, misconceptionId: "C07-M6", value: "directions_swapped" },
        { key: "B", text: t`Both kinds have a clear system of warm and cold fronts`, correct: false, misconceptionId: "C07-M5", value: "both_fronts" },
        { key: "C", text: t`Tropical cyclones gain strength once they cross onto land`, correct: false, misconceptionId: "C07-M9", value: "land_strengthens" },
        { key: "D", text: t`Temperate cyclones cover larger areas, and form over land or sea`, correct: true, value: "temperate_larger" },
      ],
      solution: {
        steps: [
          t`Temperate cyclones affect a much larger area, and can form over land or sea; tropical ones form only over seas.`,
          t`Only temperate cyclones have a clear system of fronts, and they travel west to east with the westerlies.`,
          t`Tropical cyclones move east to west, and over land their moisture is cut off, so they die out.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2025 Sep 1ffa45a9" },
      stem: t`Which one of the following favours the formation of a tropical cyclone?`,
      verify: { kind: "value", inputs: {  }, params: { q: "conditions" } },
      options: [
        { key: "A", text: t`A position right on the equator, in the heart of the tropics`, correct: false, misconceptionId: "C07-M7", value: "on_equator" },
        { key: "B", text: t`Ocean water warmer than about 27 °C over a large area`, correct: true, value: "warm_ocean" },
        { key: "C", text: t`Strong winds that change sharply in speed with height`, correct: false, misconceptionId: "C07-M9", value: "strong_shear" },
        { key: "D", text: t`A front where warm and cold air masses meet`, correct: false, misconceptionId: "C07-M5", value: "front_meeting" },
      ],
      solution: {
        steps: [
          t`A tropical cyclone runs on heat released as moisture from the sea condenses, so it needs a large sea surface warmer than about 27 °C.`,
          t`It needs the Coriolis force, absent at the equator, and little change of wind speed with height.`,
          t`It has no fronts: fronts and the cyclones along them belong to the middle latitudes.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about a mature tropical cyclone is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "structure" } },
      options: [
        { key: "A", text: t`Within the tropics, it drifts steadily from west to east`, correct: false, misconceptionId: "C07-M6", value: "west_to_east" },
        { key: "B", text: t`It grows stronger once it moves from the sea onto land`, correct: false, misconceptionId: "C07-M9", value: "stronger_on_land" },
        { key: "C", text: t`Air rises strongly in its eye wall, up to the tropopause`, correct: true, value: "eyewall_rises" },
        { key: "D", text: t`Its eye has the storm's fiercest winds and heaviest rain`, correct: false, misconceptionId: "C07-M8", value: "eye_fiercest" },
      ],
      solution: {
        steps: [
          t`Around the calm eye of sinking air is the eye wall, where air spirals strongly up to the tropopause.`,
          t`The eye wall, not the eye, has the fastest winds and torrential rain.`,
          t`A tropical cyclone moves from east to west, and weakens over land, where its moisture supply is cut off.`,
        ],
      },
    },
    {
      id: "C07-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2024 Sep 5e0f88c8" },
      stem: t`Which one of the following statements about tropical cyclones is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "names" } },
      options: [
        { key: "A", text: t`Willy-willies are the tropical cyclones of north-western Australia`, correct: true, value: "willy_willy_australia" },
        { key: "B", text: t`Typhoons are the tropical cyclones of the Atlantic and the Caribbean`, correct: false, misconceptionId: "C07-M10", value: "typhoon_atlantic" },
        { key: "C", text: t`Hurricanes form mostly within about 5° of the equator`, correct: false, misconceptionId: "C07-M7", value: "near_equator" },
        { key: "D", text: t`Hurricanes travel from west to east across the tropical Atlantic`, correct: false, misconceptionId: "C07-M6", value: "hurricane_west_east" },
      ],
      solution: {
        steps: [
          t`Tropical cyclones are called willy-willies off north-western Australia, hurricanes in the Atlantic and typhoons in the western Pacific.`,
          t`They need the Coriolis force, so they almost never form within about 5° of the equator.`,
          t`Like all tropical cyclones, hurricanes move from east to west.`,
        ],
      },
    },
  ],
};
