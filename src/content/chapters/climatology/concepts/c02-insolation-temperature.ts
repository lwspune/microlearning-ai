import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** Vertical and slanting rays of the same width: the slanting beam (at 30 degrees) spreads over twice the area and crosses more air. */
const raysFigure: Figure = {
  alt: "Two beams of sunlight of the same width: a vertical beam falls on a small area of ground; a beam slanting at a low angle spreads over an area twice as wide and passes through a longer path in the atmosphere.",
  axes: "none",
  view: { x: [0, 13], y: [0.1, 4] },
  elements: [
    { kind: "box", at: [6.5, 1.7], w: 12.6, h: 1.4, tone: "muted", step: 5 },
    { kind: "label", at: [8.3, 1.35], label: "Atmosphere", labelAt: "n", tone: "muted", step: 5 },
    { kind: "segment", from: [0.2, 1], to: [12.8, 1], tone: "muted" },
    { kind: "vector", from: [10, 3], to: [10, 1], step: 2 },
    { kind: "vector", from: [11.5, 3], to: [11.5, 1], step: 2 },
    { kind: "segment", from: [10, 1], to: [11.5, 1], tone: "good", step: 2 },
    { kind: "label", at: [10.75, 3], label: "Vertical rays", labelAt: "n", step: 2 },
    { kind: "label", at: [10.75, 1], label: "Small area", labelAt: "s", step: 2 },
    { kind: "vector", from: [0.136, 3], to: [3.6, 1], step: 3 },
    { kind: "vector", from: [3.136, 3], to: [6.6, 1], step: 3 },
    { kind: "segment", from: [3.6, 1], to: [6.6, 1], tone: "bad", step: 3 },
    { kind: "label", at: [1.9, 3], label: "Slanting rays", labelAt: "n", step: 3 },
    { kind: "label", at: [5.1, 1], label: "Wide area", labelAt: "s", step: 3 },
  ],
};

/** The Earth's orbit, exaggerated and not to scale: perihelion nearest the Sun, aphelion farthest. */
const orbitFigure: Figure = {
  alt: "The Earth's orbit round the Sun drawn as an exaggerated ellipse, not to scale: the Earth is nearest the Sun at perihelion, on about 3 January, and farthest at aphelion, on about 4 July.",
  axes: "none",
  view: { x: [0, 10], y: [-0.9, 6.9] },
  elements: [
    { kind: "ellipse", centre: [5, 3], rx: 2.2, ry: 3.0, tone: "muted", step: 1 },
    { kind: "point", at: [5, 1.5], label: "Sun", labelAt: "w", tone: "accent", step: 1 },
    { kind: "segment", from: [5, 1.5], to: [5, 0], dashed: true, step: 2 },
    { kind: "point", at: [5, 0], label: "Perihelion, 3 January", labelAt: "s", step: 2 },
    { kind: "segment", from: [5, 1.5], to: [5, 6], dashed: true, step: 3 },
    { kind: "point", at: [5, 6], label: "Aphelion, 4 July", labelAt: "n", step: 3 },
  ],
};

/** How the air is heated: sunlight down, long waves up, then conduction, convection and advection. */
const heatingFigure: Figure = {
  alt: "Sunlight in short waves passes through the air and warms the ground; the ground gives off long waves that heat the air; air touching the ground is heated by conduction, warm air rises by convection, and winds carry heat sideways by advection.",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.8] },
  elements: [
    { kind: "box", at: [5, 0.5], w: 9.6, h: 1, label: "Ground", tone: "muted", step: 1 },
    { kind: "vector", from: [1.2, 5.4], to: [1.2, 1], tone: "accent", step: 1 },
    { kind: "label", at: [1.4, 4.9], label: "Short waves", labelAt: "e", step: 1 },
    { kind: "vector", from: [3.2, 1], to: [3.2, 3.6], label: "Long waves", labelAt: "n", tone: "bad", step: 2 },
    { kind: "box", at: [5.9, 1.4], w: 3, h: 0.6, label: "Conduction", step: 4 },
    { kind: "vector", from: [6.6, 1.8], to: [6.6, 4.6], label: "Convection", labelAt: "n", step: 5 },
    { kind: "vector", from: [7.8, 2.8], to: [9.8, 2.8], step: 6 },
    { kind: "label", at: [8.8, 2.9], label: "Advection", labelAt: "n", step: 6 },
  ],
};

/** NCERT's heat budget of 100 units: what comes in (top bar) and what goes back to space (bottom bar), one unit of width per unit of energy. */
const budgetFigure: Figure = {
  alt: "Two bars of 100 units each. In: 35 units reflected back to space, 14 absorbed by the air, 51 absorbed by the ground. Sent back to space: 35 reflected, 17 radiated by the ground, 48 radiated by the air.",
  axes: "none",
  view: { x: [-2, 102], y: [-1, 43] },
  elements: [
    { kind: "label", at: [50, 36], label: "Insolation in: 100 units", labelAt: "n", step: 1 },
    { kind: "box", at: [17.5, 26], w: 35, h: 8, tone: "muted", step: 2 },
    { kind: "label", at: [17.5, 30], label: "Reflected 35", labelAt: "n", step: 2 },
    { kind: "box", at: [42, 26], w: 14, h: 8, tone: "accent", step: 3 },
    { kind: "label", at: [42, 30], label: "Air 14", labelAt: "n", step: 3 },
    { kind: "box", at: [74.5, 26], w: 51, h: 8, tone: "good", step: 3 },
    { kind: "label", at: [74.5, 30], label: "Ground 51", labelAt: "n", step: 3 },
    { kind: "box", at: [43.5, 10], w: 17, h: 8, tone: "good", step: 4 },
    { kind: "label", at: [43.5, 6], label: "Ground 17", labelAt: "s", step: 4 },
    { kind: "box", at: [76, 10], w: 48, h: 8, tone: "accent", step: 5 },
    { kind: "label", at: [76, 6], label: "Air 48", labelAt: "s", step: 5 },
    { kind: "box", at: [17.5, 10], w: 35, h: 8, tone: "muted", step: 6 },
    { kind: "label", at: [17.5, 6], label: "Reflected 35", labelAt: "s", step: 6 },
    { kind: "label", at: [50, 15], label: "Sent back to space: 100 units", labelAt: "n", step: 6 },
  ],
};

/** The normal lapse rate: a schematic, with no scale on either axis. */
const lapseFigure: Figure = {
  alt: "A schematic of temperature against height in the troposphere: a straight line shows temperature falling steadily with height, by about 6.5 °C per km.",
  axes: "none",
  view: { x: [0, 10], y: [-0.6, 7] },
  elements: [
    { kind: "vector", from: [0.8, 0.4], to: [0.8, 6.7], label: "Height", labelAt: "e", tone: "muted" },
    { kind: "vector", from: [0.8, 0.4], to: [9.6, 0.4], label: "Warmer", labelAt: "sw", tone: "muted" },
    { kind: "segment", from: [8.4, 0.9], to: [2.4, 6.2], step: 1 },
    { kind: "label", at: [5.6, 3.8], label: "6.5 °C per km", labelAt: "e", step: 2 },
  ],
};

/** An inversion layer near the ground, then the normal lapse rate above it: a schematic, with no scale on either axis. */
const inversionFigure: Figure = {
  alt: "A schematic of temperature against height: near the ground, in the inversion layer, temperature rises with height; above it, temperature falls at the normal lapse rate. A dashed line shows where the normal lapse rate would have run.",
  axes: "none",
  view: { x: [0, 10], y: [-0.6, 7] },
  elements: [
    { kind: "vector", from: [0.8, 0.4], to: [0.8, 6.7], label: "Height", labelAt: "e", tone: "muted" },
    { kind: "vector", from: [0.8, 0.4], to: [9.6, 0.4], label: "Warmer", labelAt: "sw", tone: "muted" },
    { kind: "box", at: [5.2, 1.65], w: 8.8, h: 1.5, tone: "muted", step: 1 },
    { kind: "segment", from: [3, 0.9], to: [5.6, 2.4], tone: "accent", step: 1 },
    { kind: "segment", from: [5.6, 2.4], to: [6.95, 0.9], dashed: true, tone: "muted", step: 1 },
    { kind: "label", at: [9.6, 1.3], label: "Inversion", labelAt: "w", step: 1 },
    { kind: "segment", from: [5.6, 2.4], to: [2.4, 6.2] },
    { kind: "label", at: [9.5, 4.4], label: "Normal lapse rate", labelAt: "w" },
  ],
};

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`Shine a torch straight down at a table, then tilt it. The tilted beam makes a bigger, dimmer patch of light. What has this to do with why the poles are colder than the tropics?`,
    reveal: t`At high latitudes the Sun's rays arrive slanting, like the tilted beam. The same energy spreads over a larger area and passes through more air, so each square metre of ground gets less of it.`,
  },
  explanation: {
    intuition: [
      t`**Insolation** is the energy that reaches the Earth from the Sun, in short waves.`,
      t`The air lets most of it pass; the ground absorbs it and warms up.`,
      t`The warm ground then heats the air above it, so the air is heated from below.`,
      t`That is why temperature usually falls as you go up, by about 6.5 °C a kilometre.`,
      t`Sometimes a layer of air is warmer than the air below it: a **temperature inversion**.`,
      t`Over the whole Earth, the heat coming in balances the heat going out: the **heat budget**.`,
    ],
    formal: [
      {
        title: "Insolation and the Sun's angle",
        points: [
          t`**Insolation**, incoming solar radiation, reaches the Earth's surface as short waves of light and heat.`,
          t`Where the Sun stands high, its rays strike the ground nearly vertically and fall on a small area.`,
          t`Where the Sun is low, as at high latitudes, its rays slant and spread over a larger area.`,
          t`Spread over more ground, the same energy gives each square metre less.`,
          t`Slanting rays also pass through more air, which absorbs, scatters and diffuses more of them.`,
          t`So insolation generally falls from the tropics towards the poles.`,
        ],
        figure: raysFigure,
      },
      {
        title: "What controls insolation",
        points: [
          t`The Earth's **rotation** on its axis makes day and night; a place gets no insolation at night.`,
          t`The **angle of the Sun's rays**: the higher the Sun stands, the more insolation a place gets.`,
          t`The **length of the day**: the longer the Sun shines, the more insolation.`,
          t`The **transparency of the air**: clouds, dust and water vapour hold some sunlight back.`,
          t`The **aspect** of the land, the way a slope faces the Sun; NCERT says this and transparency matter less.`,
          t`With the fewest clouds, the subtropical deserts get the most insolation; the equator gets less than the tropics.`,
        ],
      },
      {
        title: "Distance from the Sun",
        points: [
          t`The Earth's path round the Sun is an ellipse, so its distance from the Sun changes through the year.`,
          t`On about 3 January it is nearest, about 147 million km away: this is **perihelion**.`,
          t`On about 4 July it is farthest, about 152 million km away: this is **aphelion**.`,
          t`So the Earth as a whole gets slightly more insolation on 3 January than on 4 July.`,
          t`Land and sea and the winds mask this small difference, so it hardly affects the weather.`,
          t`The northern summer falls around July, when the Earth is farthest away: the Sun's angle matters far more.`,
        ],
        figure: orbitFigure,
      },
      {
        title: "Albedo and scattering",
        points: [
          t`Part of the sunlight reaching the Earth goes straight back to space without heating anything.`,
          t`The **albedo** is this reflected share; a surface's albedo is the share of sunlight it reflects.`,
          t`Fresh snow reflects most of the sunlight falling on it; the tops of thick clouds reflect much of it.`,
          t`Forests and the sea reflect far less and absorb the rest, so they are warmed more.`,
          t`Gas molecules and tiny particles in the air **scatter** sunlight, sending it off in all directions.`,
          t`Blue light is scattered most, so the sky looks blue; the low Sun, seen through more air, looks red.`,
        ],
      },
      {
        title: "How the air is heated",
        points: [
          t`The air lets most short-wave sunlight pass; the ground absorbs it and warms up.`,
          t`**Terrestrial radiation**: the warm ground gives off long waves, which carbon dioxide and water vapour absorb.`,
          t`So the air is heated mainly from below, by the ground, not directly by the Sun.`,
          t`**Conduction**: air touching the warm ground is heated by contact; this warms the lowest layers.`,
          t`**Convection**: heated air rises in currents and carries heat upwards, within the troposphere.`,
          t`**Advection**: winds carry heat sideways; the hot summer wind of northern India, the **loo**, comes from it.`,
        ],
        figure: heatingFigure,
      },
      {
        title: "The heat budget: 100 units",
        points: [
          t`NCERT counts the insolation reaching the top of the atmosphere as 100 units.`,
          t`35 units go back to space unabsorbed, mostly from the tops of clouds: this is the Earth's albedo.`,
          t`The other 65 units are absorbed: 14 by the air and 51 by the ground.`,
          t`The ground passes its 51 units back out: 17 radiated straight to space, 34 into the air by long waves, convection and condensation.`,
          t`The air radiates 48 units, its 14 plus those 34, out to space.`,
          t`So 17 + 48 = 65 units go out, as many as were absorbed: the Earth's temperature stays nearly the same.`,
        ],
        figure: budgetFigure,
      },
      {
        title: "The normal lapse rate",
        points: [
          t`In the troposphere, temperature usually falls as you go up.`,
          t`The **normal lapse rate** is this fall: about 6.5 °C for every 1,000 m of height.`,
          t`The air is heated from below, so it is warmest near the ground, its source of heat.`,
          t`Higher up the air is thinner and holds less water vapour and dust, so it absorbs less heat.`,
          t`So air 1 km up is about 6.5 °C colder than air at the ground, and air 4 km up about 26 °C colder.`,
          t`That is why a hill station is cooler than the plain below it, on the same latitude.`,
        ],
        figure: lapseFigure,
      },
      {
        title: "Temperature inversion",
        points: [
          t`A **temperature inversion** is a layer where temperature rises with height: the normal lapse rate is inverted.`,
          t`A long winter night with clear skies and still air is ideal for one.`,
          t`Through the night the ground radiates its heat away and cools the air touching it.`,
          t`By early morning the air near the ground is colder than the air above it.`,
          t`Clouds send heat back down to the ground, so they work against an inversion.`,
          t`Over the polar areas, an inversion is normal throughout the year.`,
        ],
        figure: inversionFigure,
      },
      {
        title: "Inversions: fog, smoke and frost",
        points: [
          t`An inversion makes the lower air **stable**: cold, heavy air near the ground does not rise.`,
          t`Smoke and dust gather beneath the inversion layer and spread sideways near the ground.`,
          t`Dense fogs on winter mornings are common under an inversion.`,
          t`In hills, cold, heavy air made at night flows down the slopes, almost like water: this is **air drainage**.`,
          t`It piles up in valley bottoms, with warmer air above, so valley floors can get frost.`,
          t`Plants on the warmer slopes above the valley floor are often spared that frost.`,
        ],
      },
      {
        title: "What controls temperature",
        points: [
          t`**Latitude**: insolation generally falls from the tropics towards the poles, and so does temperature.`,
          t`**Altitude**: temperature falls with height, so a hill station is cooler than the plain below.`,
          t`**Distance from the sea**: land heats up and cools down quickly; the sea does both slowly.`,
          t`So places near the sea have milder summers and winters, helped by sea and land breezes.`,
          t`**Ocean currents**, steady flows of sea water: coasts washed by warm currents are warmer than those washed by cold ones.`,
          t`**Air masses**, huge bodies of air of nearly even temperature, warm or cool the places they reach.`,
        ],
      },
      {
        title: "Isotherms in January and July",
        points: [
          t`An **isotherm** is a line on a map joining places with the same temperature.`,
          t`Isotherms generally run parallel to the latitudes, as latitude controls insolation.`,
          t`They bend most in January in the northern hemisphere, which has far more land.`,
          t`In January they bend north over the North Atlantic, warmed by the Gulf Stream and North Atlantic Drift.`,
          t`Over Europe's land they bend south; in the mostly ocean southern hemisphere they stay nearly parallel.`,
          t`In July they run nearly parallel to the latitudes; over 30 °C is found in subtropical Asia near 30° N.`,
        ],
      },
      {
        title: "Daily and annual range",
        points: [
          t`The **daily range** of temperature is the difference between a day's highest and lowest temperatures.`,
          t`The **annual range** is the difference between the mean temperatures of the warmest and coldest months.`,
          t`Deserts, with clear skies and dry air, have a large daily range; over the sea it is small.`,
          t`The annual range is over 60 °C in the interior of north-eastern Eurasia: this is **continentality**.`,
          t`The least annual range, 3 °C or less, is found between 20° S and 15° N.`,
          t`Near the equator the Sun stands high all year, so the warmest and coldest months differ little.`,
        ],
      },
    ],
    worked: {
      prompt: t`At the foot of a mountain the afternoon air is at 24 °C. Using the normal lapse rate, estimate the temperature at a hut 3 km higher up the same mountain.`,
      steps: [
        t`In the troposphere, temperature falls by about 6.5 °C for each kilometre of height.`,
        t`The hut is 3 km higher, so its air is about $3 \times 6.5 = 19.5$ °C colder.`,
        t`So the temperature at the hut is about $24 - 19.5 = 4.5$ °C.`,
      ],
      answer: t`About 4.5 °C.`,
    },
    visualSpec: t`Tilt a beam of sunlight from overhead to low and watch its patch on the ground widen and dim, then drag a balloon up a hillside and watch its thermometer drop about 6.5 °C a kilometre.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Thinks the Sun heats the air directly, as sunlight passes through it on the way down, so the air takes most of the insolation.",
      remediation: "The air lets most short-wave sunlight pass: in NCERT's heat budget it absorbs only 14 of 100 units. The ground absorbs sunlight, warms up and heats the air from below with long waves.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Confuses reflection with re-radiation: thinks the sunlight that clouds, ice or the ground reflect is what heats the air and warms the Earth.",
      remediation: "Reflected sunlight, the albedo, goes back to space without heating anything. The air is heated by the long waves the ground gives off after absorbing sunlight.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks air is warmer the nearer it is to the Sun: so the upper air is warmest and heats the air below, warming with height is normal (an inversion is no reversal), and the Earth's nearness to the Sun in January warms places then.",
      remediation: "Nearness to the Sun matters little. The air is heated from the ground, so temperature normally falls with height, by about 6.5 °C a kilometre, and an inversion reverses that. The Earth is nearest the Sun in January, yet that is the northern winter.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks a cloudy winter night favours an inversion, as if the clouds hold a warm layer above the cold ground.",
      remediation: "Inversions form best on long winter nights with clear skies and still air: the ground radiates its heat away and chills the air touching it. Clouds send heat back down and work against this.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks an inversion is only ever a short night-time spell, set up when clouds keep the warmth in, so it can never be the normal state anywhere, even over the poles.",
      remediation: "Many inversions last only a night, but over the polar areas an inversion is normal throughout the year. Clear skies, not clouds, favour them.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Thinks temperature simply follows insolation: latitude alone sets a place's temperature (so places on one latitude match, whatever their height), the sunniest equatorial lands swing the most, and a warmer ocean must be getting more insolation than the land.",
      remediation: "Insolation is only the start. Altitude, distance from the sea, ocean currents and air masses all change the temperature of places on one latitude, mainly through how the surface stores and moves heat, not through insolation alone. Near the equator the annual range is small, as the Sun stands high all year.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Thinks the sea heats up and cools down faster than land, so coasts have a wider range of temperature than places far inland.",
      remediation: "Land heats up and cools down quickly; the sea does both slowly. So coasts have milder summers and winters, and the widest ranges are found far inland.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Confuses the daily range with the annual range: picks the hot desert, whose days and nights differ greatly, for the largest annual range.",
      remediation: "Deserts have a large daily range, but the largest annual range, over 60 °C, is in the interior of north-eastern Eurasia, with its warm summers and bitterly cold winters.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Takes the normal lapse rate of 6.5 °C as the whole drop from the plain to any height, not 6.5 °C for each kilometre.",
      remediation: "The normal lapse rate is about 6.5 °C for every 1,000 m. Multiply it by the height in kilometres: 2 km up is about 13 °C colder.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks the ground keeps the heat it absorbs and gives none back, so misses where the air's heat comes from.",
      remediation: "The ground passes the 51 units it absorbs back out, mostly as long waves: 17 straight to space and 34 into the air. That is how the air is heated, and why the budget balances.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2021 Sep 62e229f9" },
      stem: t`The Earth's atmosphere is mainly heated by which one of the following?`,
      verify: { kind: "value", inputs: {  }, params: { q: "heats" } },
      options: [
        { key: "A", text: t`Short-wave solar radiation`, correct: false, misconceptionId: "C02-M1", value: "shortwave_solar" },
        { key: "B", text: t`Long-wave terrestrial radiation`, correct: true, value: "terrestrial" },
        { key: "C", text: t`Reflected solar radiation`, correct: false, misconceptionId: "C02-M2", value: "reflected_solar" },
        { key: "D", text: t`Heat passed down from the upper air, nearer the Sun`, correct: false, misconceptionId: "C02-M3", value: "upper_air" },
      ],
      solution: {
        steps: [
          t`The air lets most short-wave sunlight pass, and reflected sunlight goes back to space unused.`,
          t`The ground absorbs the sunlight, warms up and gives off long waves.`,
          t`Carbon dioxide and water vapour absorb these long waves, so the air is heated from below by long-wave terrestrial radiation.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2026 Apr 524ed115" },
      stem: t`Consider the following statements about temperature inversion: (I) It happens when the normal lapse rate is inverted; (II) Winter nights with cloudy skies favour it; (III) Over the polar areas it is normal throughout the year. Which of the statements given above are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "inversion" } },
      options: [
        { key: "A", text: t`I and II only`, correct: false, misconceptionId: "C02-M5", value: "one_two" },
        { key: "B", text: t`II and III only`, correct: false, misconceptionId: "C02-M3", value: "two_three" },
        { key: "C", text: t`I and III only`, correct: true, value: "one_three" },
        { key: "D", text: t`I, II and III`, correct: false, misconceptionId: "C02-M4", value: "all_three" },
      ],
      solution: {
        steps: [
          t`(I) is correct: in an inversion, temperature rises with height, the normal lapse rate inverted.`,
          t`(II) is wrong: long winter nights with clear skies and still air favour it; clouds send heat back down.`,
          t`(III) is correct: over the polar areas an inversion is normal throughout the year.`,
          t`So I and III only are correct.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`On a clear afternoon the air on a plain is at 30 °C. A hill station on the same latitude stands 2 km above the plain. Using the normal lapse rate, what is the likely air temperature at the hill station?`,
      verify: { kind: "value", inputs: { t0: "30", h: "2" }, params: { q: "lapse" } },
      options: [
        { key: "A", text: t`43 °C`, correct: false, misconceptionId: "C02-M3", value: "43" },
        { key: "B", text: t`30 °C`, correct: false, misconceptionId: "C02-M6", value: "30" },
        { key: "C", text: t`23.5 °C`, correct: false, misconceptionId: "C02-M9", value: "47/2" },
        { key: "D", text: t`17 °C`, correct: true, value: "17" },
      ],
      solution: {
        steps: [
          t`The normal lapse rate is about 6.5 °C for each kilometre of height.`,
          t`The hill station is 2 km up, so it is about $2 \times 6.5 = 13$ °C colder.`,
          t`Its temperature is about $30 - 13 = 17$ °C.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice a0266a6e" },
      stem: t`In NCERT's heat budget, the insolation reaching the top of the atmosphere is counted as 100 units. Which one of the following statements about it is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "budget" } },
      options: [
        { key: "A", text: t`35 units go back to space unabsorbed: the Earth's albedo`, correct: true, value: "albedo_35" },
        { key: "B", text: t`Most of the 100 units are absorbed by the air on their way down`, correct: false, misconceptionId: "C02-M1", value: "air_most" },
        { key: "C", text: t`Sunlight reflected by clouds and ice is what warms the air most`, correct: false, misconceptionId: "C02-M2", value: "reflected_warms" },
        { key: "D", text: t`The ground keeps the 51 units it absorbs and sends none back out`, correct: false, misconceptionId: "C02-M10", value: "ground_keeps" },
      ],
      solution: {
        steps: [
          t`Of the 100 units, 35 go back to space unabsorbed: this is the Earth's albedo, and it warms nothing.`,
          t`The air absorbs only 14 units on the way down; the ground absorbs 51.`,
          t`The ground passes its 51 units back out, mostly as long waves: 17 to space and 34 into the air.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice a1fe3ea8" },
      stem: t`Which one of the following has the largest annual range of temperature?`,
      verify: { kind: "value", inputs: {  }, params: { q: "range" } },
      options: [
        { key: "A", text: t`The middle of the Sahara desert`, correct: false, misconceptionId: "C02-M8", value: "sahara" },
        { key: "B", text: t`The coastal lowlands of Norway`, correct: false, misconceptionId: "C02-M7", value: "nw_europe_coast" },
        { key: "C", text: t`The interior of north-eastern Eurasia`, correct: true, value: "ne_eurasia" },
        { key: "D", text: t`The equatorial lowlands of the Amazon`, correct: false, misconceptionId: "C02-M6", value: "equator_lowlands" },
      ],
      solution: {
        steps: [
          t`Annual range compares the warmest and the coldest month, not day and night.`,
          t`Land heats and cools quickly, so the range is widest far inland: over 60 °C in north-eastern Eurasia.`,
          t`The sea keeps Norway's coast mild, the Amazon's Sun stays high all year, and the Sahara's big swing is daily.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice ae956a59" },
      stem: t`In January, the isotherms over the North Atlantic Ocean bend sharply towards the north. Which one of the following best explains this?`,
      verify: { kind: "value", inputs: {  }, params: { q: "isotherm" } },
      options: [
        { key: "A", text: t`A warm ocean current flows across it`, correct: true, value: "warm_current" },
        { key: "B", text: t`The ocean receives more insolation than the land`, correct: false, misconceptionId: "C02-M6", value: "more_insolation" },
        { key: "C", text: t`The Earth is nearest the Sun in January`, correct: false, misconceptionId: "C02-M3", value: "perihelion" },
        { key: "D", text: t`Moist air over the ocean absorbs more sunlight`, correct: false, misconceptionId: "C02-M1", value: "moist_air" },
      ],
      solution: {
        steps: [
          t`In January the land of Europe is cold, and isotherms bend south over it.`,
          t`Over the North Atlantic the warm Gulf Stream and North Atlantic Drift keep the ocean warmer.`,
          t`So places far north on the ocean are as warm as places farther south on land, and the isotherms bend north.`,
        ],
      },
    },
  ],
};
