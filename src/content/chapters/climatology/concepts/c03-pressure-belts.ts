import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** The Coriolis force: in the north, winds are turned to the right of their path; in the south, to the left. Dashed: the path without the Earth's spin. North up, east right. */
const coriolisFigure: Figure = {
  alt: "The Coriolis force. A dashed line shows each wind's path without the Earth's spin. In the northern hemisphere, air moving south is turned to the west and air moving north is turned to the east: both are turned to the right of their path. In the southern hemisphere, air moving north is turned to the west and air moving south is turned to the east: both are turned to the left.",
  axes: "none",
  view: { x: [0, 10], y: [-0.6, 8.8] },
  elements: [
    { kind: "segment", from: [0.2, 4], to: [9.8, 4], tone: "muted", step: 1 },
    { kind: "label", at: [8.9, 4], label: "Equator", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [4.8, 8], label: "Northern hemisphere", labelAt: "n", step: 1 },
    { kind: "label", at: [4.8, 0], label: "Southern hemisphere", labelAt: "s", step: 1 },
    { kind: "segment", from: [2.6, 7.4], to: [2.6, 4.6000000000000005], dashed: true, tone: "muted", step: 2 },
    { kind: "curve", points: [[2.6, 7.4], [2.586, 7.12], [2.544, 6.84], [2.474, 6.56], [2.376, 6.28], [2.25, 6], [2.096, 5.72], [1.914, 5.44], [1.704, 5.16], [1.466, 4.88]], step: 2 },
    { kind: "vector", from: [1.466, 4.88], to: [1.2, 4.6], step: 2 },
    { kind: "segment", from: [7, 4.6], to: [7, 7.3999999999999995], dashed: true, tone: "muted", step: 2 },
    { kind: "curve", points: [[7, 4.6], [7.014, 4.88], [7.056, 5.16], [7.126, 5.44], [7.224, 5.72], [7.35, 6], [7.504, 6.28], [7.686, 6.56], [7.896, 6.84], [8.134, 7.12]], step: 2 },
    { kind: "vector", from: [8.134, 7.12], to: [8.4, 7.4], step: 2 },
    { kind: "label", at: [4.8, 5.8], label: "Turned right", labelAt: "n", step: 2 },
    { kind: "segment", from: [2.6, 0.6], to: [2.6, 3.4], dashed: true, tone: "muted", step: 3 },
    { kind: "curve", points: [[2.6, 0.6], [2.586, 0.88], [2.544, 1.16], [2.474, 1.44], [2.376, 1.72], [2.25, 2], [2.096, 2.28], [1.914, 2.56], [1.704, 2.84], [1.466, 3.12]], step: 3 },
    { kind: "vector", from: [1.466, 3.12], to: [1.2, 3.4], step: 3 },
    { kind: "segment", from: [7, 3.4], to: [7, 0.6000000000000001], dashed: true, tone: "muted", step: 3 },
    { kind: "curve", points: [[7, 3.4], [7.014, 3.12], [7.056, 2.84], [7.126, 2.56], [7.224, 2.28], [7.35, 2], [7.504, 1.72], [7.686, 1.44], [7.896, 1.16], [8.134, 0.88]], step: 3 },
    { kind: "vector", from: [8.134, 0.88], to: [8.4, 0.6], step: 3 },
    { kind: "label", at: [4.8, 1.8], label: "Turned left", labelAt: "n", step: 3 },
  ],
};

/** The geostrophic wind (northern hemisphere): the pressure gradient force and the Coriolis force balance, and the wind blows parallel to straight isobars (after NCERT Fig. 9.4). */
const geostrophicFigure: Figure = {
  alt: "The geostrophic wind in the northern hemisphere. Two straight isobars, 1004 mb on the low-pressure side and 1008 mb on the high-pressure side. The pressure gradient force points towards the low; the Coriolis force points the opposite way and balances it; the wind blows between them, parallel to the isobars.",
  axes: "none",
  view: { x: [0, 10], y: [0, 6] },
  elements: [
    { kind: "segment", from: [0.3, 5], to: [9.7, 5], tone: "muted", step: 1 },
    { kind: "segment", from: [0.3, 1], to: [9.7, 1], tone: "muted", step: 1 },
    { kind: "label", at: [1.6, 5], label: "1004 mb", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [1.6, 1], label: "1008 mb", labelAt: "s", tone: "muted", step: 1 },
    { kind: "label", at: [8.4, 5], label: "Low", labelAt: "n", step: 1 },
    { kind: "label", at: [8.4, 1], label: "High", labelAt: "s", step: 1 },
    { kind: "vector", from: [3.2, 3], to: [3.2, 4.5], tone: "bad", step: 2 },
    { kind: "label", at: [3.5, 4], label: "Pressure gradient force", labelAt: "e", step: 2 },
    { kind: "vector", from: [3.2, 3], to: [3.2, 1.5], tone: "good", step: 3 },
    { kind: "label", at: [3.5, 1.9], label: "Coriolis force", labelAt: "e", step: 3 },
    { kind: "vector", from: [3.2, 3], to: [8.6, 3], step: 4 },
    { kind: "label", at: [7.6, 3], label: "Geostrophic wind", labelAt: "s", step: 4 },
  ],
};

/** Air converges and rises over a low, and subsides and diverges over a high (after NCERT Fig. 9.5). */
const convergenceFigure: Figure = {
  alt: "Over a low, surface winds blow inwards from both sides and the air rises. Over a high, air sinks from above and spreads outwards at the surface.",
  axes: "none",
  view: { x: [0, 10], y: [-0.2, 5] },
  elements: [
    { kind: "segment", from: [0.2, 0.8], to: [9.8, 0.8], tone: "muted", step: 1 },
    { kind: "label", at: [2.5, 0.8], label: "Low", labelAt: "s", step: 1 },
    { kind: "label", at: [7.5, 0.8], label: "High", labelAt: "s", step: 1 },
    { kind: "vector", from: [0.4, 1.2], to: [2, 1.2], step: 2 },
    { kind: "vector", from: [4.6, 1.2], to: [3, 1.2], step: 2 },
    { kind: "vector", from: [2.5, 1.5], to: [2.5, 3.9], step: 2 },
    { kind: "label", at: [2.5, 3.9], label: "Converges, rises", labelAt: "n", step: 2 },
    { kind: "vector", from: [7.5, 3.9], to: [7.5, 1.5], tone: "good", step: 3 },
    { kind: "vector", from: [7, 1.2], to: [5.4, 1.2], tone: "good", step: 3 },
    { kind: "vector", from: [8, 1.2], to: [9.6, 1.2], tone: "good", step: 3 },
    { kind: "label", at: [7.5, 3.9], label: "Subsides, diverges", labelAt: "n", step: 3 },
  ],
};

/** The seven pressure belts from the North Pole (top) to the South Pole (bottom), not to scale. */
const beltsFigure: Figure = {
  alt: "The seven pressure belts from north to south: polar high at 90° N, subpolar low near 60° N, subtropical high near 30° N, equatorial low at the equator, subtropical high near 30° S, subpolar low near 60° S and polar high at 90° S.",
  axes: "none",
  view: { x: [0, 10], y: [-0.7, 9.7] },
  elements: [
    { kind: "box", at: [5, 4.5], w: 7.4, h: 0.9, label: "Equatorial low, 0°", tone: "accent", step: 1 },
    { kind: "box", at: [5, 6], w: 7.4, h: 0.9, label: "Subtropical high, 30° N", tone: "good", step: 2 },
    { kind: "box", at: [5, 3], w: 7.4, h: 0.9, label: "Subtropical high, 30° S", tone: "good", step: 2 },
    { kind: "box", at: [5, 7.5], w: 7.4, h: 0.9, label: "Subpolar low, 60° N", tone: "accent", step: 3 },
    { kind: "box", at: [5, 1.5], w: 7.4, h: 0.9, label: "Subpolar low, 60° S", tone: "accent", step: 3 },
    { kind: "box", at: [5, 9], w: 7.4, h: 0.9, label: "Polar high, 90° N", tone: "good", step: 4 },
    { kind: "box", at: [5, 0], w: 7.4, h: 0.9, label: "Polar high, 90° S", tone: "good", step: 4 },
  ],
};

/** The planetary winds between the latitude lines, north up and east right (checked against NCERT Fig. 9.6). */
const windsFigure: Figure = {
  alt: "The planetary winds between the latitude lines. Northern hemisphere: polar easterlies blow from the north-east between the pole and 60° N, westerlies from the south-west between 60° N and 30° N, and north-east trades between 30° N and the equator. Southern hemisphere: south-east trades between the equator and 30° S, westerlies from the north-west between 30° S and 60° S, and polar easterlies from the south-east beyond 60° S.",
  axes: "none",
  view: { x: [-1.8, 9.8], y: [-0.1, 9.1] },
  elements: [
    { kind: "segment", from: [0.4, 7.5], to: [9.6, 7.5], tone: "accent", step: 1 },
    { kind: "segment", from: [0.4, 6], to: [9.6, 6], tone: "good", step: 1 },
    { kind: "segment", from: [0.4, 4.5], to: [9.6, 4.5], tone: "accent", step: 1 },
    { kind: "segment", from: [0.4, 3], to: [9.6, 3], tone: "good", step: 1 },
    { kind: "segment", from: [0.4, 1.5], to: [9.6, 1.5], tone: "accent", step: 1 },
    { kind: "label", at: [0.2, 7.5], label: "60° N", labelAt: "w", step: 1 },
    { kind: "label", at: [0.2, 6], label: "30° N", labelAt: "w", step: 1 },
    { kind: "label", at: [0.2, 4.5], label: "Equator", labelAt: "w", step: 1 },
    { kind: "label", at: [0.2, 3], label: "30° S", labelAt: "w", step: 1 },
    { kind: "label", at: [0.2, 1.5], label: "60° S", labelAt: "w", step: 1 },
    { kind: "vector", from: [1.85, 5.65], to: [0.95, 4.85], step: 3 },
    { kind: "vector", from: [3.65, 5.65], to: [2.75, 4.85], step: 3 },
    { kind: "label", at: [4.3, 5.25], label: "North-east trades", labelAt: "e", step: 3 },
    { kind: "vector", from: [1.85, 3.35], to: [0.95, 4.15], step: 3 },
    { kind: "vector", from: [3.65, 3.35], to: [2.75, 4.15], step: 3 },
    { kind: "label", at: [4.3, 3.75], label: "South-east trades", labelAt: "e", step: 3 },
    { kind: "vector", from: [0.95, 6.35], to: [1.85, 7.15], step: 4 },
    { kind: "vector", from: [2.75, 6.35], to: [3.65, 7.15], step: 4 },
    { kind: "label", at: [4.3, 6.75], label: "Westerlies", labelAt: "e", step: 4 },
    { kind: "vector", from: [0.95, 2.65], to: [1.85, 1.85], step: 4 },
    { kind: "vector", from: [2.75, 2.65], to: [3.65, 1.85], step: 4 },
    { kind: "label", at: [4.3, 2.25], label: "Westerlies", labelAt: "e", step: 4 },
    { kind: "vector", from: [1.85, 8.65], to: [0.95, 7.85], step: 5 },
    { kind: "vector", from: [3.65, 8.65], to: [2.75, 7.85], step: 5 },
    { kind: "label", at: [4.3, 8.25], label: "Polar easterlies", labelAt: "e", step: 5 },
    { kind: "vector", from: [1.85, 0.35], to: [0.95, 1.15], step: 5 },
    { kind: "vector", from: [3.65, 0.35], to: [2.75, 1.15], step: 5 },
    { kind: "label", at: [4.3, 0.75], label: "Polar easterlies", labelAt: "e", step: 5 },
  ],
};

/** The northern hemisphere's Hadley, Ferrel and polar cells in cross-section, equator on the left, not to scale (after NCERT Fig. 9.6). */
const cellsFigure: Figure = {
  alt: "A cross-section of the northern hemisphere's three cells, not to scale. Hadley cell: air rises at the equator, flows poleward high up, sinks near 30° N and flows back to the equator at the surface. Ferrel cell: air sinks near 30° N, flows poleward at the surface and rises near 60° N. Polar cell: air sinks at the North Pole, flows towards 60° N at the surface and rises there.",
  axes: "none",
  view: { x: [-0.7, 9.9], y: [-0.8, 4] },
  elements: [
    { kind: "segment", from: [-0.2, 0.4], to: [9.4, 0.4], tone: "muted", step: 1 },
    { kind: "ellipse", centre: [1.6, 2.1], rx: 1.3, ry: 1.4, tone: "muted", step: 1 },
    { kind: "vector", from: [0.3, 1.7], to: [0.3, 2.6], step: 1 },
    { kind: "label", at: [0.3, 0.4], label: "0°", labelAt: "s", step: 1 },
    { kind: "vector", from: [1.2, 3.5], to: [2, 3.5], step: 2 },
    { kind: "vector", from: [2.9, 2.5], to: [2.9, 1.6], step: 2 },
    { kind: "label", at: [3.1, 0.4], label: "30° N", labelAt: "s", step: 2 },
    { kind: "vector", from: [2, 0.7], to: [1.2, 0.7], step: 3 },
    { kind: "label", at: [1.6, 1.75], label: "Hadley", labelAt: "n", step: 3 },
    { kind: "ellipse", centre: [4.6, 1.8], rx: 1.3, ry: 1.1, tone: "muted", step: 4 },
    { kind: "vector", from: [3.3, 2.2], to: [3.3, 1.4], step: 4 },
    { kind: "vector", from: [4.2, 0.7], to: [5, 0.7], step: 4 },
    { kind: "vector", from: [5.9, 1.4], to: [5.9, 2.2], step: 4 },
    { kind: "vector", from: [5, 2.9], to: [4.2, 2.9], step: 4 },
    { kind: "label", at: [4.6, 1.45], label: "Ferrel", labelAt: "n", step: 4 },
    { kind: "label", at: [6.1, 0.4], label: "60° N", labelAt: "s", step: 4 },
    { kind: "ellipse", centre: [7.6, 1.5], rx: 1.3, ry: 0.8, tone: "muted", step: 5 },
    { kind: "vector", from: [6.3, 1.2], to: [6.3, 1.8], step: 5 },
    { kind: "vector", from: [7.2, 2.3], to: [8, 2.3], step: 5 },
    { kind: "vector", from: [8.9, 1.8], to: [8.9, 1.2], step: 5 },
    { kind: "vector", from: [8, 0.7], to: [7.2, 0.7], step: 5 },
    { kind: "label", at: [7.6, 1.15], label: "Polar", labelAt: "n", step: 5 },
    { kind: "label", at: [8.9, 0.4], label: "90° N", labelAt: "s", step: 5 },
  ],
};

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`In 1492 Columbus sailed from Spain first south to the Canary Islands, and only then west across the Atlantic. He came home by a route much farther north. Why two different routes?`,
    reveal: t`Near the Canaries he picked up the north-east trade winds, which blow towards the south-west and carried his ships west. Farther north the westerlies blow from the south-west, and they carried him back east to Europe.`,
  },
  explanation: {
    intuition: [
      t`Air has weight: its push on the ground is **atmospheric pressure**.`,
      t`Where air is heated it rises and pressure falls; where air sinks, pressure rises.`,
      t`**Wind** is air moving from high pressure towards low pressure.`,
      t`The Earth's rotation turns moving winds aside: to the right in the north, to the left in the south.`,
      t`Belts of high and low pressure circle the Earth: the **pressure belts**.`,
      t`Between them blow the **planetary winds**: the trade winds, the westerlies and the polar easterlies.`,
    ],
    formal: [
      {
        title: "Atmospheric pressure",
        points: [
          t`**Atmospheric pressure** is the weight of a column of air over a unit area, from sea level to the top of the atmosphere.`,
          t`It is measured in **millibars** (mb), with a mercury barometer or an aneroid barometer.`,
          t`At sea level the average pressure is about 1,013 mb.`,
          t`Pressure falls with height, quickly near the ground: by about 1 mb for each 10 m.`,
          t`So a hill 300 m above the coast has about 30 mb less pressure than the shore below.`,
          t`The upward pressure force is far larger than the sideways one, but gravity nearly balances it: so no strong upward winds.`,
        ],
      },
      {
        title: "Isobars and the pressure gradient",
        points: [
          t`An **isobar** is a line on a map joining places of equal pressure.`,
          t`Each station's pressure is first reduced to sea level, so that height does not hide the differences.`,
          t`A low is ringed by isobars with the lowest pressure at its centre; a high has the highest at its centre.`,
          t`The **pressure gradient** is how fast pressure changes with distance.`,
          t`Close isobars mean a steep gradient and strong winds; widely spaced isobars mean gentle winds.`,
        ],
      },
      {
        title: "Three forces on the wind",
        points: [
          t`Near the ground, three forces act on the wind together.`,
          t`The **pressure gradient force** pushes air from high to low pressure, at right angles to the isobars.`,
          t`**Friction** with the ground slows the wind; it is greatest at the surface and acts up to about 1 to 3 km.`,
          t`Over the sea surface, friction is least.`,
          t`The **Coriolis force**, from the Earth's rotation, changes the wind's direction.`,
        ],
      },
      {
        title: "The Coriolis force",
        points: [
          t`The Earth's rotation turns moving air aside: the **Coriolis force**, named after a French scientist, Coriolis.`,
          t`In the northern hemisphere it turns winds to the right of their path.`,
          t`In the southern hemisphere it turns winds to the left of their path.`,
          t`It is absent at the equator and grows with latitude, to its greatest at the poles.`,
          t`It turns faster winds more, and it changes a wind's direction, not its speed.`,
          t`At the equator the wind blows straight across the isobars, so lows fill up: tropical cyclones do not form near it.`,
        ],
        figure: coriolisFigure,
      },
      {
        title: "Winds high above the ground",
        points: [
          t`About 2 to 3 km up, the winds are free of the ground's friction.`,
          t`There the pressure gradient force pushes the air towards low pressure.`,
          t`The Coriolis force turns the air until it pulls the opposite way, balancing that push.`,
          t`With straight isobars, the wind then blows parallel to them: the **geostrophic wind**.`,
          t`Near the ground, friction slows the wind and so weakens the Coriolis force: the wind crosses the isobars at an angle, towards low pressure.`,
        ],
        figure: geostrophicFigure,
      },
      {
        title: "Cyclones and anticyclones",
        points: [
          t`Winds circling a low are a **cyclonic** circulation; winds circling a high are **anticyclonic**.`,
          t`Over a low, surface air **converges**, flowing in, and rises; rising air cools and often brings clouds and rain.`,
          t`Over a high, air **subsides**, sinking from above, and **diverges**, spreading out at the surface: skies are mostly clear.`,
          t`In the northern hemisphere, winds circle a low anticlockwise and a high clockwise.`,
          t`In the southern hemisphere both are reversed: a low clockwise, a high anticlockwise.`,
        ],
        figure: convergenceFigure,
      },
      {
        title: "The world pressure belts",
        points: [
          t`Seven pressure belts circle the Earth; along the equator lies the **equatorial low**.`,
          t`The **subtropical highs** lie near 30° N and 30° S.`,
          t`The **subpolar lows** lie near 60° N and 60° S.`,
          t`The **polar highs** lie over the two poles.`,
          t`Highs and lows alternate; every belt but the equatorial low has a twin across the equator.`,
          t`Land and sea break the belts into cells, such as the Icelandic and Aleutian lows over the northern oceans.`,
        ],
        figure: beltsFigure,
      },
      {
        title: "Why each belt forms",
        points: [
          t`A belt is **thermal** if heating or cooling of the ground makes it, and **dynamic** if moving air makes it.`,
          t`Equatorial low, thermal: the high Sun heats the ground strongly, and the warm air rises.`,
          t`Polar highs, thermal: bitter cold makes the air dense and heavy, and it sinks.`,
          t`Subtropical highs, dynamic: air that rose at the equator flows poleward high up, cools, piles up near 30° and sinks.`,
          t`Subpolar lows, dynamic: the westerlies meet the cold polar easterlies there, and the air is forced up.`,
        ],
      },
      {
        title: "Doldrums and horse latitudes",
        points: [
          t`In the equatorial low the air mostly rises, so surface winds are light and variable: the **doldrums**.`,
          t`Its rising, moist air brings clouds, heavy rain and thunderstorms.`,
          t`In the subtropical highs the air mostly sinks, so they are calm belts too: the **horse latitudes**, near 30° to 35°.`,
          t`Sinking air warms and dries, so skies there are mostly clear.`,
          t`Many hot deserts, such as the Sahara and the Arabian, lie near these latitudes.`,
          t`Sailing ships could lie becalmed for days in either belt.`,
        ],
      },
      {
        title: "The planetary winds",
        points: [
          t`**Planetary winds** blow from the high-pressure belts to the low ones, in much the same direction all year.`,
          t`A wind is named from where it comes: a westerly blows from the west.`,
          t`**Trade winds** blow from the subtropical highs to the equatorial low: from the north-east in the north, the south-east in the south.`,
          t`**Westerlies** blow from the subtropical highs to the subpolar lows: from the south-west in the north, the north-west in the south.`,
          t`**Polar easterlies** blow from the polar highs to the subpolar lows: from the north-east in the north, the south-east in the south.`,
          t`Each is bent by the Coriolis force: to the right in the north, to the left in the south.`,
        ],
        figure: windsFigure,
      },
      {
        title: "The Roaring Forties",
        points: [
          t`Between about 40° S and 60° S the southern hemisphere is mostly open ocean.`,
          t`With little land to slow them, its westerlies blow strong and steady.`,
          t`Sailors named them by latitude: the **Roaring Forties**, near 40° to 50° S, and the **Furious Fifties**, near 50° to 60° S.`,
          t`In the northern hemisphere, the large continents make the westerlies less steady.`,
          t`The trade winds are among the steadiest winds on Earth; sailing ships used them to cross the oceans westwards.`,
        ],
      },
      {
        title: "The three-cell circulation",
        points: [
          t`At the equator, air heated under the high Sun rises by convection, up to about 14 km.`,
          t`High up it flows towards the poles, piles up and cools near 30°, and sinks: the subtropical highs.`,
          t`Near the ground it flows back to the equator as the trade winds: this loop is the **Hadley cell**.`,
          t`In the middle latitudes, air flows poleward at the surface as the westerlies and rises near 60°: the **Ferrel cell**.`,
          t`Near the poles, cold, dense air sinks and flows towards the middle latitudes as the polar easterlies: the **polar cell**.`,
          t`The three cells carry heat from low latitudes to high latitudes, which keeps the circulation going.`,
        ],
        figure: cellsFigure,
      },
      {
        title: "The ITCZ and shifting belts",
        points: [
          t`The **Inter Tropical Convergence Zone** (ITCZ) is where the trade winds of the two hemispheres meet.`,
          t`There the air converges and rises, so the ITCZ lies in the equatorial low.`,
          t`The pressure belts are not fixed: they shift with the apparent movement of the Sun.`,
          t`In the northern summer, as the overhead Sun moves north, the belts and the ITCZ shift north.`,
          t`In the northern winter they shift south.`,
          t`This shift of the belts helps bring the monsoons, which the next concept takes up.`,
        ],
      },
    ],
    worked: {
      prompt: t`From which direction do the polar easterlies of the northern hemisphere blow? Work it out from the pressure belts and the Coriolis force.`,
      steps: [
        t`Wind blows from high to low pressure: from the polar high towards the subpolar low near 60° N. So the air starts moving south.`,
        t`In the northern hemisphere the Coriolis force turns it to the right of its path.`,
        t`Facing south, your right hand points west: so the air ends up moving towards the south-west.`,
        t`A wind is named from where it comes: this one comes from the north-east.`,
      ],
      answer: t`From the north-east, so it is an easterly wind.`,
    },
    visualSpec: t`Drag a parcel of air from a high-pressure belt towards a low and watch the spinning Earth bend its path, to the right in the north and the left in the south, into the trade winds, the westerlies and the polar easterlies.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks the Coriolis force is greatest at the equator, where the Earth's surface spins fastest, and fades towards the poles.",
      remediation: "The Coriolis force is absent at the equator and grows with latitude, to its greatest at the poles. That is why the wind at the equator blows straight across the isobars.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks the Coriolis force turns winds to the right in both hemispheres.",
      remediation: "It turns winds to the right in the northern hemisphere but to the left in the southern. So the southern trades blow from the south-east and the southern westerlies from the north-west.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Names a wind by where it blows to, not where it comes from: takes the south-east trades for winds blowing towards the south-east.",
      remediation: "Winds are named from where they come. The south-east trades blow from the south-east towards the north-west, and a westerly blows from the west.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks winds blow from low pressure towards high pressure: the trades and westerlies blow out of the lows, so the trades meet and rise at the subtropical highs, and surface air streams in towards any high.",
      remediation: "Wind blows from high pressure to low. The trades and the westerlies both start at the subtropical highs; air converges and rises over a low, and sinks and spreads out of a high.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks heating or cooling of the ground makes every pressure belt, so explains the subpolar lows by strong heating and the subtropical highs by cold.",
      remediation: "Only the equatorial low and the polar highs are thermal. The subtropical highs form where air from the equator sinks, and the subpolar lows where the westerlies meet the polar easterlies: both are dynamic.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C03-M6",
      mistake: "Mixes up the doldrums and the horse latitudes: puts the doldrums, and the ITCZ with them, at the subtropical highs near 30°, with their sinking air.",
      remediation: "The doldrums are the equatorial low, where the air rises and the ITCZ lies. The horse latitudes are the subtropical highs near 30° to 35°, where the air sinks.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Learns the northern hemisphere's winds and assumes the southern hemisphere's are the same: north-east trades, and winds circling a high clockwise, in both.",
      remediation: "The southern hemisphere is a mirror image: its trades blow from the south-east, its westerlies from the north-west, and its winds circle a high anticlockwise.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Thinks the strongest westerlies blow over the big continents of the northern hemisphere, as if land drives the winds.",
      remediation: "Land slows the wind. The Roaring Forties blow over the open oceans of the southern hemisphere near 40° S, where little land breaks them.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Swaps highs and lows: gives a high the converging, rising air of a low and a low the sinking air of a high, with the spins swapped too.",
      remediation: "Air converges and rises over a low, and sinks and diverges over a high. In the southern hemisphere, winds circle a low clockwise and a high anticlockwise.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks the pressure belts stay fixed or move away from the overhead Sun, so it places them south of their usual positions in July.",
      remediation: "The belts follow the overhead Sun: in the northern summer they shift a few degrees north, and in the northern winter a few degrees south.",
      fallback: { kind: "concept", id: "C02" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2026 Sep 9b790fe0" },
      stem: t`In the southern hemisphere, the trade winds blow from:`,
      verify: { kind: "value", inputs: {  }, params: { q: "trades_south" } },
      options: [
        { key: "A", text: t`South-east to north-west`, correct: true, value: "se_to_nw" },
        { key: "B", text: t`South-west to north-east`, correct: false, misconceptionId: "C03-M2", value: "sw_to_ne" },
        { key: "C", text: t`North-east to south-west`, correct: false, misconceptionId: "C03-M7", value: "ne_to_sw" },
        { key: "D", text: t`North-west to south-east`, correct: false, misconceptionId: "C03-M3", value: "nw_to_se" },
      ],
      solution: {
        steps: [
          t`The trade winds blow from the subtropical high near 30° S towards the equatorial low, so the air starts moving north.`,
          t`In the southern hemisphere the Coriolis force turns it to the left of its path, towards the west.`,
          t`So it blows from the south-east towards the north-west: the south-east trades.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2018 Apr eb87d605" },
      stem: t`Where do the Roaring Forties blow, and from which direction?`,
      verify: { kind: "value", inputs: {  }, params: { q: "forties" } },
      options: [
        { key: "A", text: t`Over the southern oceans near 40° S, from the north-east`, correct: false, misconceptionId: "C03-M2", value: "south_from_ne" },
        { key: "B", text: t`Over the southern oceans near 40° S, from the south-east`, correct: false, misconceptionId: "C03-M4", value: "south_from_se" },
        { key: "C", text: t`Over the southern oceans near 40° S, from the north-west`, correct: true, value: "south_from_nw" },
        { key: "D", text: t`Over the northern continents near 40° N, from the south-west`, correct: false, misconceptionId: "C03-M8", value: "north_from_sw" },
      ],
      solution: {
        steps: [
          t`The Roaring Forties are the westerlies near 40° S, over the open southern oceans, where little land slows them.`,
          t`Westerlies blow from the subtropical high towards the subpolar low, so in the south the air starts moving south.`,
          t`The Coriolis force turns it to the left, towards the east: it blows from the north-west.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 78428b7f" },
      stem: t`The subpolar low-pressure belts, near 60° N and 60° S, form mainly because:`,
      verify: { kind: "value", inputs: {  }, params: { q: "subpolar" } },
      options: [
        { key: "A", text: t`Cold, dense air from high above sinks over them`, correct: false, misconceptionId: "C03-M9", value: "cold_air_sinks" },
        { key: "B", text: t`The westerlies meet the polar easterlies, forcing air upwards`, correct: true, value: "westerlies_meet_easterlies" },
        { key: "C", text: t`The winds blow out of them, towards the highs on either side`, correct: false, misconceptionId: "C03-M4", value: "winds_blow_out" },
        { key: "D", text: t`Strong sunshine heats the ground there and warms the air`, correct: false, misconceptionId: "C03-M5", value: "ground_heated" },
      ],
      solution: {
        steps: [
          t`The subpolar lows are dynamic belts, made by moving air, not by heat: the ground near 60° is cold.`,
          t`There the westerlies from the subtropical highs meet the cold polar easterlies from the poles.`,
          t`The air converging between them is forced upwards, so pressure is low.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2022 Sep 88cc031a" },
      stem: t`How does the air move in a high-pressure area (an anticyclone) in the southern hemisphere?`,
      verify: { kind: "value", inputs: {  }, params: { q: "anticyclone_south" } },
      options: [
        { key: "A", text: t`It converges, rises and circles clockwise`, correct: false, misconceptionId: "C03-M9", value: "conv_rise_clock" },
        { key: "B", text: t`It sinks, spreads outwards and circles clockwise`, correct: false, misconceptionId: "C03-M7", value: "sink_out_clock" },
        { key: "C", text: t`It converges, rises and circles anticlockwise`, correct: false, misconceptionId: "C03-M4", value: "conv_rise_anti" },
        { key: "D", text: t`It sinks, spreads outwards and circles anticlockwise`, correct: true, value: "sink_out_anti" },
      ],
      solution: {
        steps: [
          t`Over a high, air sinks from above and spreads outwards at the surface.`,
          t`In the southern hemisphere the Coriolis force turns this outflow to the left.`,
          t`So the winds circle the high anticlockwise, the reverse of the northern hemisphere.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice b3e108b7" },
      stem: t`Which one of the following statements is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "statement" } },
      options: [
        { key: "A", text: t`The Coriolis force is greatest at the equator, where the Earth's surface spins fastest`, correct: false, misconceptionId: "C03-M1", value: "coriolis_max_equator" },
        { key: "B", text: t`The westerlies blow from the subtropical highs towards the subpolar lows`, correct: true, value: "westerlies_sth_to_spl" },
        { key: "C", text: t`The doldrums are the calm belts of sinking air near 30° N and 30° S`, correct: false, misconceptionId: "C03-M6", value: "doldrums_at_30" },
        { key: "D", text: t`In July the pressure belts shift a few degrees south of their usual positions`, correct: false, misconceptionId: "C03-M10", value: "july_shift_south" },
      ],
      solution: {
        steps: [
          t`The westerlies blow from the subtropical highs towards the subpolar lows: this one is correct.`,
          t`The Coriolis force is absent at the equator and greatest at the poles.`,
          t`The doldrums are the equatorial low, with rising air; in July the belts shift north, with the overhead Sun.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice ccdc4eec" },
      stem: t`In which pressure belt does the Inter Tropical Convergence Zone (ITCZ) lie, and what does the air there mostly do?`,
      verify: { kind: "value", inputs: {  }, params: { q: "itcz" } },
      options: [
        { key: "A", text: t`Equatorial low; the air rises`, correct: true, value: "el_rises" },
        { key: "B", text: t`Subtropical high; the air sinks`, correct: false, misconceptionId: "C03-M6", value: "sth_sinks" },
        { key: "C", text: t`Subtropical high; the air rises`, correct: false, misconceptionId: "C03-M4", value: "sth_rises" },
        { key: "D", text: t`Equatorial low; the air sinks`, correct: false, misconceptionId: "C03-M9", value: "el_sinks" },
      ],
      solution: {
        steps: [
          t`The ITCZ is where the trade winds of the two hemispheres meet, near the equator.`,
          t`Converging air must rise, so pressure there is low: the ITCZ lies in the equatorial low.`,
          t`Its rising air brings the doldrums' clouds, heavy rain and thunderstorms.`,
        ],
      },
    },
  ],
};
