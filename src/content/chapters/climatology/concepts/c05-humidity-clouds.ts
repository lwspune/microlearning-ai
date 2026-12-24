import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/**
 * Warmer air can hold more water vapour: the most a cubic metre of saturated air holds at 10, 20, 30 and 40 °C
 * (about 9.4, 17.3, 30.4 and 51.1 g), and the relative humidity of the same 9.4 g of vapour at each temperature.
 */
const capacityFigure: Figure = {
  alt: "A bar chart of the most water vapour a cubic metre of air can hold: about 9.4 g at 10 °C, 17.3 g at 20 °C, 30.4 g at 30 °C and 51.1 g at 40 °C. A dashed line at 9.4 g marks the same air warmed with no vapour added: its relative humidity is 100% at 10 °C, about 54% at 20 °C, 31% at 30 °C and 18% at 40 °C.",
  axes: "xy",
  view: { x: [0, 50], y: [0, 60] },
  chart: { x: 10, y: 10, xTitle: "°C", yTitle: "g/m³" },
  elements: [
    { kind: "area", points: [[7, 0], [13, 0], [13, 9.4], [7, 9.4]], tone: "muted", step: 1 },
    { kind: "area", points: [[17, 0], [23, 0], [23, 17.3], [17, 17.3]], tone: "muted", step: 1 },
    { kind: "area", points: [[27, 0], [33, 0], [33, 30.4], [27, 30.4]], tone: "muted", step: 1 },
    { kind: "area", points: [[37, 0], [43, 0], [43, 51.1], [37, 51.1]], tone: "muted", step: 1 },
    { kind: "segment", from: [4, 9.4], to: [46, 9.4], dashed: true, tone: "accent", step: 2 },
    { kind: "label", at: [0.5, 9.4], label: "9.4 g", labelAt: "ne", tone: "accent", step: 2 },
    { kind: "label", at: [10, 9.4], label: "100%", labelAt: "n", tone: "accent", step: 2 },
    { kind: "label", at: [20, 9.4], label: "54%", labelAt: "n", tone: "accent", step: 3 },
    { kind: "label", at: [30, 9.4], label: "31%", labelAt: "n", tone: "accent", step: 3 },
    { kind: "label", at: [40, 9.4], label: "18%", labelAt: "n", tone: "accent", step: 3 },
  ],
};

/** The cloud families by height; y is height in km. Heights are typical of the middle latitudes; not to scale across. */
const cloudFigure: Figure = {
  alt: "A height chart of clouds from the ground to 12 km. High clouds, above about 6 km, include feathery cirrus. Middle clouds, about 2 to 6 km up, include the grey sheet of altostratus. Low clouds, below about 2 km, include the thin layer of stratus; the thick, dark nimbostratus rises from a low base above 2 km. Cumulus has a flat base low down and grows upwards; cumulonimbus towers from near the ground to about 11 km, where its top spreads into an anvil.",
  axes: "none",
  view: { x: [0, 13], y: [-0.4, 12.9] },
  elements: [
    { kind: "segment", from: [2.1, 0], to: [2.1, 12.2], tone: "muted", step: 1 },
    { kind: "segment", from: [2.1, 0], to: [13, 0], tone: "muted", step: 1 },
    { kind: "segment", from: [1.9, 12], to: [2.1, 12], tone: "muted", step: 1 },
    { kind: "label", at: [1.9, 12], label: "12 km", labelAt: "w", step: 1 },
    { kind: "segment", from: [2.1, 6], to: [13, 6], dashed: true, tone: "muted", step: 1 },
    { kind: "label", at: [1.9, 6], label: "6 km", labelAt: "w", step: 1 },
    { kind: "label", at: [1.9, 9], label: "High", labelAt: "w", tone: "accent", step: 1 },
    { kind: "curve", points: [[6.4, 9.3], [7.3, 9.5], [8.0, 9.9], [8.2, 10.3]], tone: "accent", step: 1 },
    { kind: "curve", points: [[8.2, 8.5], [9.1, 8.7], [9.8, 9.2], [10.1, 9.7]], tone: "accent", step: 1 },
    { kind: "curve", points: [[10.4, 9.0], [11.3, 9.2], [12.0, 9.7], [12.3, 10.2]], tone: "accent", step: 1 },
    { kind: "label", at: [10.0, 10.4], label: "Cirrus", labelAt: "n", step: 1 },
    { kind: "segment", from: [2.1, 2], to: [13, 2], dashed: true, tone: "muted", step: 2 },
    { kind: "label", at: [1.9, 2], label: "2 km", labelAt: "w", step: 2 },
    { kind: "label", at: [1.9, 4], label: "Middle", labelAt: "w", tone: "accent", step: 2 },
    { kind: "area", points: [[6.6, 4.0], [10.4, 4.0], [10.6, 4.3], [10.2, 4.6], [6.8, 4.6], [6.4, 4.3]], tone: "muted", step: 2 },
    { kind: "label", at: [8.5, 4.6], label: "Altostratus", labelAt: "n", step: 2 },
    { kind: "label", at: [1.9, 1], label: "Low", labelAt: "w", tone: "accent", step: 3 },
    { kind: "area", points: [[7.3, 0.6], [9.3, 0.6], [9.4, 0.8], [9.3, 1.0], [7.3, 1.0], [7.2, 0.8]], tone: "muted", step: 3 },
    { kind: "label", at: [8.3, 1.0], label: "Stratus", labelAt: "n", step: 3 },
    { kind: "area", points: [[9.9, 0.4], [12.6, 0.4], [12.8, 1.5], [12.5, 2.8], [10.1, 2.8], [9.8, 1.5]], tone: "bad", step: 3 },
    { kind: "label", at: [11.3, 2.8], label: "Nimbostratus", labelAt: "n", step: 3 },
    { kind: "area", points: [[5.0, 1.0], [6.8, 1.0], [6.9, 1.6], [6.6, 2.2], [6.3, 2.9], [5.9, 3.1], [5.5, 2.8], [5.2, 2.2], [4.9, 1.6]], tone: "good", step: 4 },
    { kind: "label", at: [5.9, 3.1], label: "Cumulus", labelAt: "n", step: 4 },
    { kind: "area", points: [[2.8, 0.8], [4.4, 0.8], [4.5, 2], [4.7, 4], [4.6, 7], [4.5, 9.4], [5.6, 10.2], [5.8, 10.7], [2.4, 10.7], [2.6, 10.2], [2.7, 9.4], [2.6, 7], [2.5, 4], [2.7, 2]], tone: "bad", step: 4 },
    { kind: "label", at: [4.1, 10.7], label: "Cumulonimbus", labelAt: "n", step: 4 },
  ],
};

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`On a humid day, a glass of iced water soon gets wet on the outside, though no water leaks through the glass. Where does that water come from?`,
    reveal: t`From the air. The cold glass cools the air touching it below its dew point, and the water vapour in that air condenses on the glass, as dew forms on cold grass.`,
  },
  explanation: {
    intuition: [
      t`Air holds water as an invisible gas: **water vapour**.`,
      t`Warm air can hold more water vapour than cold air.`,
      t`**Relative humidity** says how full the air is: its vapour as a share of what it could hold.`,
      t`Cool the air and it fills up; at its **dew point** it is full, or **saturated**.`,
      t`Cool it further and the extra vapour turns into water or ice: **condensation**.`,
      t`That gives dew and frost on the ground, fog just above it, and clouds high up.`,
    ],
    formal: [
      {
        title: "Water vapour in the air",
        points: [
          t`**Humidity** is the water vapour present in the air: from 0 to about 4% of the air by volume.`,
          t`It enters the air by **evaporation** from water bodies and **transpiration** from plants.`,
          t`It leaves by **condensation** and **precipitation**, so water keeps cycling between the air, the oceans and the land.`,
          t`Water vapour absorbs heat from sunlight and from the warm ground, keeping the Earth warm like a blanket.`,
          t`Most of it stays in the lowest few kilometres: it comes from the surface, and colder air higher up holds less.`,
        ],
      },
      {
        title: "Evaporation and latent heat",
        points: [
          t`**Evaporation** turns liquid water into vapour; heat is its main cause.`,
          t`Turning water into vapour takes in heat that does not raise its temperature: the **latent heat of vaporisation**.`,
          t`When the vapour condenses again, that latent heat is given back to the air around it.`,
          t`This released heat warms rising, cloudy air, and drives thunderstorms and tropical cyclones.`,
          t`Evaporation is faster when the air is warm, when it holds little moisture, and when it moves.`,
          t`Moving air carries off the saturated layer next to the water and brings in drier air.`,
        ],
      },
      {
        title: "Measuring humidity",
        points: [
          t`**Absolute humidity** is the weight of water vapour in a unit volume of air, in grams per cubic metre.`,
          t`**Specific humidity** is the weight of water vapour in a kilogram of air, in grams per kilogram.`,
          t`How much vapour air can hold depends on its temperature.`,
          t`Air holding all the vapour it can at its temperature is **saturated**: it can take no more.`,
          t`**Relative humidity** is the vapour present as a percentage of what the air could hold at that temperature.`,
          t`Relative humidity is greatest over the oceans and least over the continents.`,
        ],
      },
      {
        title: "Warm air holds more vapour",
        points: [
          t`A cubic metre of air can hold about 9.4 g of vapour at 10 °C, but about 30.4 g at 30 °C.`,
          t`Take air holding 9.4 g in each cubic metre: at 10 °C it is full, so its relative humidity is 100%.`,
          t`Warm the same air, with no vapour added, and its relative humidity falls: to about 31% at 30 °C.`,
          t`Cool it again and its relative humidity rises, though its vapour has not changed.`,
          t`The **dew point** is the temperature at which air becomes saturated: about 10 °C for this air.`,
          t`Cooled below its dew point, air has more vapour than it can hold, and the extra condenses.`,
        ],
        figure: capacityFigure,
      },
      {
        title: "What makes vapour condense",
        points: [
          t`**Condensation** turns water vapour into liquid water, or straight into ice; it is caused by loss of heat.`,
          t`It depends on the air's temperature, volume, pressure and humidity.`,
          t`It happens when air is cooled to its dew point, or when evaporation adds vapour until the air is saturated.`,
          t`A fall in the air's temperature is the most favourable condition for condensation.`,
          t`In free air, vapour condenses around tiny **hygroscopic condensation nuclei**: specks of dust, smoke and sea salt.`,
        ],
      },
      {
        title: "Four ways air is cooled",
        points: [
          t`**Adiabatic cooling**: rising air expands and cools, though no heat is taken from it; most clouds form this way.`,
          t`**Contact cooling**: moist air touches a cold surface, such as cold ground or an iced glass.`,
          t`**Mixing**: warm, moist air mixes with colder air, as where warm and cold currents of air meet.`,
          t`**Radiation cooling**: on clear nights the ground loses heat fast and cools the air just above it.`,
        ],
      },
      {
        title: "Dew and frost",
        points: [
          t`Condensed vapour takes four forms: **dew**, **frost**, **fog** and **clouds**.`,
          t`**Dew** is water droplets deposited on cool surfaces such as grass blades, leaves and stones.`,
          t`Dew forms best with a clear sky, calm air, high relative humidity, and cold, long nights.`,
          t`Dew needs a dew point above the freezing point, 0 °C.`,
          t`**Frost** forms when the dew point is at or below freezing: the vapour is deposited as tiny ice crystals.`,
          t`Rain, snow, sleet and hail are not condensation: they fall from clouds, as **precipitation**.`,
        ],
      },
      {
        title: "Fog, mist and smog",
        points: [
          t`When moist air cools suddenly, its vapour condenses within it, on fine dust: this is **fog**.`,
          t`Fog is a cloud with its base at or very near the ground; visibility becomes poor, even zero.`,
          t`Smoke over cities and industrial areas gives plenty of nuclei; fog mixed with smoke is **smog**.`,
          t`**Mist** holds more moisture than fog, says NCERT: in mist each nucleus has a thicker layer of moisture.`,
          t`Mists are frequent over mountains, where warm air rising up the slopes meets a cold surface.`,
          t`Fogs are common where warm currents of air meet cold currents.`,
        ],
      },
      {
        title: "The four basic cloud forms",
        points: [
          t`A **cloud** is a mass of tiny water droplets or ice crystals, condensed in free air well above the ground.`,
          t`**Cirrus**: high, about 8,000 to 12,000 m up; thin, detached, feathery and white.`,
          t`**Cumulus**: like heaps of cotton wool, in patches scattered here and there, with a flat base.`,
          t`**Stratus**: layered clouds covering large parts of the sky, formed by loss of heat or by mixing air masses.`,
          t`**Nimbus**: black or dark grey, dense and shutting out the Sun; at middle levels or very near the ground.`,
          t`Nimbus clouds are the rain-bearing clouds; at times they hang so low they seem to touch the ground.`,
        ],
      },
      {
        title: "Cloud families by height",
        points: [
          t`**High clouds**, above about 6 km, are made of ice crystals: cirrus, cirrostratus and cirrocumulus.`,
          t`**Middle clouds**, about 2 to 6 km up, carry the prefix alto-: altostratus and altocumulus.`,
          t`**Low clouds**, below about 2 km: stratus and stratocumulus; thick nimbostratus has a low base but reaches the middle level.`,
          t`Cumulus and cumulonimbus are clouds of **vertical development**: they grow upwards through the levels.`,
          t`In a cloud's name, cirro- marks a high cloud, alto- a middle one, and nimbus or nimbo- rain.`,
        ],
        figure: cloudFigure,
      },
      {
        title: "Clouds and the weather",
        points: [
          t`**Cirrostratus** is a thin, milky veil of ice crystals that often makes a halo round the Sun or Moon.`,
          t`**Altostratus** is a grey sheet at middle levels, through which the Sun shows dimly, as through frosted glass.`,
          t`Cumulus clouds with flat bases and small tops are a sign of fair weather.`,
          t`**Cumulonimbus** can tower up to the top of the troposphere, where its top spreads out into an anvil.`,
          t`It brings thunder, lightning, heavy showers and at times hail, but its rain does not last long.`,
          t`**Nimbostratus** is a thick, dark layer that gives continuous, steady rain or snow over a wide area.`,
        ],
      },
    ],
    worked: {
      prompt: t`A cubic metre of air at 35 °C holds 10 g of water vapour; at 35 °C it could hold about 40 g. Find its relative humidity. Then find its dew point, if a cubic metre of air at 11 °C can hold about 10 g.`,
      steps: [
        t`Relative humidity is the vapour present as a percentage of the most the air could hold.`,
        t`At 35 °C: $10 \div 40 \times 100 = 25$, so the relative humidity is 25%.`,
        t`Cool the air, keeping its 10 g: the most it can hold falls, so its relative humidity rises.`,
        t`At about 11 °C it can hold only 10 g, so it is saturated, at 100%: that is its dew point.`,
      ],
      answer: t`Its relative humidity is 25%, and its dew point is about 11 °C; cooled further, the extra vapour condenses.`,
    },
    visualSpec: t`Drag a thermometer to warm or cool a parcel of air and watch its relative humidity change, until it reaches its dew point and dew, fog or a cloud appears.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Takes relative humidity for the amount of water vapour in the air (the absolute humidity), not a share of what the air could hold, so thinks it stays the same when air warms or cools with the same vapour.",
      remediation: "Relative humidity is the vapour present as a share of what the air could hold at its temperature. Warm the air and the share falls; cool it and the share rises.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Gets temperature and humidity backwards: thinks warming air with the same vapour raises its relative humidity, even to saturation, and that dew forms, or vapour condenses, when air is warmed.",
      remediation: "Warmer air can hold more vapour, so warming lowers the relative humidity. Air reaches its dew point, and its vapour condenses, by being cooled.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Takes relative humidity for the share of the air's capacity still unfilled, so gives 100% minus the true value and thinks warming, which makes more room, raises it.",
      remediation: "Relative humidity is the share filled: the vapour present divided by the most the air could hold, times 100. Saturated air is at 100%.",
      fallback: { kind: "ext", topic: "percentages" },
    },
    {
      id: "C05-M4",
      mistake: "Counts every form of water from the air as condensation: takes sleet, hail and snow for forms of condensation, like dew, frost and fog.",
      remediation: "Dew, frost, fog and clouds are forms of condensation. Rain, snow, sleet and hail fall from the clouds: they are precipitation.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Does not know that condensation in the air needs nuclei: thinks smoke, dust and salt in the air keep fog and clouds from forming.",
      remediation: "Vapour in free air condenses around tiny specks of dust, smoke and sea salt, the condensation nuclei. Smoky city air gives plenty of them, so fog forms readily; fog mixed with smoke is smog.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C05-M6",
      mistake: "Takes alto- (from the Latin for high) to mark the highest clouds, so puts altostratus and altocumulus above the cirrus family.",
      remediation: "In cloud names, cirro- marks the high clouds, above about 6 km. Alto- marks the middle clouds, about 2 to 6 km up.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Thinks the high, thin clouds of the cirrus family (cirrus, cirrocumulus) are thick clouds that bring rain or storms.",
      remediation: "Cirrus-family clouds are high, thin and made of ice crystals, and give no rain at the ground. Steady or heavy rain comes from the nimbus clouds: nimbostratus and cumulonimbus.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Swaps the two rain clouds: gives cumulonimbus the steady, long-lasting rain, and nimbostratus the tall tower, anvil top, thunder and hail.",
      remediation: "Cumulonimbus can tower up to an anvil top and brings thunder, lightning, hail and short, heavy showers. Nimbostratus is a thick, dark layer giving continuous, steady rain.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Thinks any low or heaped cloud brings heavy rain: takes the grey stratus sheet for a storm cloud, or fair-weather cumulus for a cloud of steady rain.",
      remediation: "The clouds of steady or heavy rain carry nimbus or nimbo- in their names. Stratus gives at most a drizzle and fair-weather cumulus little or none; storms come from cumulonimbus, steady rain from nimbostratus.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2024 Apr ae84719f" },
      stem: t`Consider the following statements about humidity: (1) Relative humidity is the water vapour in the air as a share of the most it could hold at that temperature; (2) If air warms with no water vapour added, its relative humidity rises. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "statements" } },
      options: [
        { key: "A", text: t`1 only`, correct: true, value: "one_only" },
        { key: "B", text: t`2 only`, correct: false, misconceptionId: "C05-M3", value: "two_only" },
        { key: "C", text: t`Both 1 and 2`, correct: false, misconceptionId: "C05-M2", value: "both" },
        { key: "D", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C05-M1", value: "neither" },
      ],
      solution: {
        steps: [
          t`Statement 1 is the definition of relative humidity: it is correct.`,
          t`Warmer air can hold more vapour, so the same vapour is a smaller share of it: relative humidity falls as air warms.`,
          t`So statement 2 is wrong, and only statement 1 is correct.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`At 14 °C a cubic metre of air can hold about 12 g of water vapour, and at 30 °C about 30 g. Air at 14 °C holds 6 g of water vapour in each cubic metre. It warms to 30 °C, with no water vapour added. What is its relative humidity now?`,
      verify: { kind: "value", inputs: { w: "6", c1: "12", c2: "30" }, params: { q: "warming" } },
      options: [
        { key: "A", text: t`100%`, correct: false, misconceptionId: "C05-M2", value: "100" },
        { key: "B", text: t`80%`, correct: false, misconceptionId: "C05-M3", value: "80" },
        { key: "C", text: t`50%`, correct: false, misconceptionId: "C05-M1", value: "50" },
        { key: "D", text: t`20%`, correct: true, value: "20" },
      ],
      solution: {
        steps: [
          t`Relative humidity is the vapour present as a percentage of the most the air could hold at its temperature.`,
          t`At 30 °C: $6 \div 30 \times 100 = 20$, so it is 20%.`,
          t`At 14 °C it was $6 \div 12 \times 100 = 50$, or 50%: warming the same air lowered its relative humidity.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2021 Apr 52f2a313" },
      stem: t`Which one of the following statements about the forms of condensation is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "forms" } },
      options: [
        { key: "A", text: t`Dew forms when warm ground heats the moist air just above it`, correct: false, misconceptionId: "C05-M2", value: "dew_by_warming" },
        { key: "B", text: t`Sleet and hail are forms of condensation, as dew and fog are`, correct: false, misconceptionId: "C05-M4", value: "sleet_condensation" },
        { key: "C", text: t`Frost forms when the dew point is at or below the freezing point`, correct: true, value: "frost_below_freezing" },
        { key: "D", text: t`Fog forms less in smoky city air, since smoke keeps vapour from condensing`, correct: false, misconceptionId: "C05-M5", value: "smoke_hinders_fog" },
      ],
      solution: {
        steps: [
          t`Frost forms when the dew point is at or below 0 °C: the vapour is deposited as tiny ice crystals.`,
          t`Dew forms when cool surfaces chill the air below its dew point; sleet and hail fall from clouds, as precipitation.`,
          t`Smoke gives plenty of condensation nuclei, so fog forms readily in city air; mixed with smoke, it is smog.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 5ed414ad" },
      stem: t`Which one of the following clouds brings thunder, lightning and hail?`,
      verify: { kind: "value", inputs: {  }, params: { q: "storm" } },
      options: [
        { key: "A", text: t`Nimbostratus`, correct: false, misconceptionId: "C05-M8", value: "nimbostratus" },
        { key: "B", text: t`Cumulonimbus`, correct: true, value: "cumulonimbus" },
        { key: "C", text: t`Cirrus`, correct: false, misconceptionId: "C05-M7", value: "cirrus" },
        { key: "D", text: t`Stratus`, correct: false, misconceptionId: "C05-M9", value: "stratus" },
      ],
      solution: {
        steps: [
          t`Cumulonimbus can tower up to the top of the troposphere, with strong rising and sinking air inside it.`,
          t`It brings thunder, lightning, heavy showers and hail.`,
          t`Nimbostratus gives steady rain, stratus at most a drizzle, and high, icy cirrus no rain at the ground.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2024 Apr a1f54026" },
      stem: t`Which one of the following statements about clouds is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "families" } },
      options: [
        { key: "A", text: t`Altostratus is a high cloud, formed above the cirrus`, correct: false, misconceptionId: "C05-M6", value: "altostratus_high" },
        { key: "B", text: t`Cirrus clouds are thick, dark clouds that bring heavy rain`, correct: false, misconceptionId: "C05-M7", value: "cirrus_rain" },
        { key: "C", text: t`Nimbostratus clouds tower up to anvil tops and bring hail`, correct: false, misconceptionId: "C05-M8", value: "nimbostratus_anvil" },
        { key: "D", text: t`Stratus clouds are low, layered sheets over much of the sky`, correct: true, value: "stratus_low_sheet" },
      ],
      solution: {
        steps: [
          t`Stratus is a low cloud, below about 2 km, in layers covering large parts of the sky.`,
          t`Altostratus is a middle cloud, about 2 to 6 km up; cirrus is a high, thin, feathery cloud of ice that gives no rain.`,
          t`The anvil top and hail belong to cumulonimbus; nimbostratus is a thick layer giving steady rain.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2018 Sep 5cad6c71" },
      stem: t`Which one of the following types of cloud is characterised by continuous precipitation?`,
      verify: { kind: "value", inputs: {  }, params: { q: "steady" } },
      options: [
        { key: "A", text: t`Cumulus`, correct: false, misconceptionId: "C05-M9", value: "cumulus" },
        { key: "B", text: t`Cumulonimbus`, correct: false, misconceptionId: "C05-M8", value: "cumulonimbus" },
        { key: "C", text: t`Nimbostratus`, correct: true, value: "nimbostratus" },
        { key: "D", text: t`Cirrocumulus`, correct: false, misconceptionId: "C05-M7", value: "cirrocumulus" },
      ],
      solution: {
        steps: [
          t`Nimbostratus is a thick, dark layer that gives continuous, steady rain or snow over a wide area.`,
          t`Cumulonimbus gives heavy showers with thunder, but they do not last long.`,
          t`Cumulus is a fair-weather cloud, and cirrocumulus a high, thin cloud of ice crystals.`,
        ],
      },
    },
  ],
};
