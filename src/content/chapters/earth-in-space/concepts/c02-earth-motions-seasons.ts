import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** Rotation seen from above the North Pole: the Sun's rays from the left, the night half shaded, the Earth turning anticlockwise (west to east), sunrise at the top and sunset at the bottom. */
const spinFigure: Figure = {
  alt: "The Earth seen from above the North Pole, with the Sun's rays coming from the left. The half facing the Sun has day and the other half, shaded, has night. An arrow shows the Earth turning anticlockwise, west to east. A place crosses from night into day at sunrise, at the top, and from day into night at sunset, at the bottom; the line between the halves, drawn as at an equinox, is the circle of illumination.",
  axes: "none",
  view: { x: [-7.6, 5.6], y: [-4.6, 4.4] },
  elements: [
    { kind: "circle", centre: [0, 0], r: 3 },
    { kind: "vector", from: [-7.2, 1.8], to: [-2.4, 1.8], tone: "accent", step: 1 },
    { kind: "vector", from: [-7.2, 0], to: [-3, 0], tone: "accent", step: 1 },
    { kind: "vector", from: [-7.2, -1.8], to: [-2.4, -1.8], tone: "accent", step: 1 },
    { kind: "label", at: [-5.6, 1.8], label: "Sun's rays", labelAt: "n", step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 3 }, { kind: "halfPlane", through: [[0, 0], [0, -1]] }], tone: "muted", step: 1 },
    { kind: "label", at: [-1.6, 0.9], label: "Day", labelAt: "n", step: 1 },
    { kind: "label", at: [1.6, 0.9], label: "Night", labelAt: "n", step: 1 },
    { kind: "arc", centre: [0, 0], r: 3.65, from: 320, to: 40, step: 2 },
    { kind: "vector", from: [3.095, 1.934], to: [2.712, 2.442], step: 2 },
    { kind: "point", at: [0, 0], label: "North Pole", labelAt: "se", step: 2 },
    { kind: "label", at: [0, 3], label: "Sunrise", labelAt: "n", step: 3 },
    { kind: "label", at: [0, -3], label: "Sunset", labelAt: "s", step: 3 },
    { kind: "segment", from: [0, -3], to: [0, 3], tone: "good", step: 4 },
  ],
};

/** The orbit, at a slant and not to scale: the Earth at the two solstices and two equinoxes, its axis tilted the same way at each, night halves shaded, perihelion and aphelion marked. */
const orbitFigure: Figure = {
  alt: "The Earth's orbit round the Sun, seen at a slant and not to scale, with the Earth in four places. Its axis is tilted the same way in each, and the half away from the Sun is shaded. At 21 June, on the right, the North Pole leans towards the Sun; at 22 December, on the left, it leans away; at 21 March and 23 September, in front and behind, it leans neither way. Perihelion is marked on the orbit just after 22 December and aphelion just after 21 June, and an arrow shows the direction of travel.",
  axes: "none",
  view: { x: [-11.4, 11.4], y: [-5.2, 5] },
  elements: [
    { kind: "ellipse", centre: [0, 0], rx: 6.5, ry: 3.2, tone: "muted" },
    { kind: "circle", centre: [-0.906, -0.208], r: 0.85, tone: "bad" },
    { kind: "label", at: [-0.906, 0.642], label: "Sun", labelAt: "n" },
    { kind: "label", at: [-11.2, -4.7], label: "Not to scale", labelAt: "e", tone: "muted" },
    { kind: "region", within: [{ kind: "disc", centre: [6.5, 0], r: 0.75 }, { kind: "halfPlane", through: [[6.5, 0], [6.5, -1]] }], tone: "muted" },
    { kind: "circle", centre: [6.5, 0], r: 0.75 },
    { kind: "segment", from: [6.934, -0.997], to: [6.066, 0.997] },
    { kind: "label", at: [7.4, 0], label: "21 June", labelAt: "e", step: 4 },
    { kind: "region", within: [{ kind: "disc", centre: [-6.5, 0], r: 0.75 }, { kind: "halfPlane", through: [[-6.5, 0], [-6.5, 1]] }], tone: "muted" },
    { kind: "circle", centre: [-6.5, 0], r: 0.75 },
    { kind: "segment", from: [-6.066, -0.997], to: [-6.934, 0.997] },
    { kind: "label", at: [-7.4, 0], label: "22 Dec", labelAt: "w", step: 4 },
    { kind: "region", within: [{ kind: "disc", centre: [0, -3.2], r: 0.75 }, { kind: "halfPlane", through: [[0, -3.2], [-0.954, -3.498]] }], tone: "muted" },
    { kind: "circle", centre: [0, -3.2], r: 0.75 },
    { kind: "segment", from: [0.434, -4.197], to: [-0.434, -2.203] },
    { kind: "label", at: [-0.5, -4.05], label: "21 March", labelAt: "s", step: 5 },
    { kind: "region", within: [{ kind: "disc", centre: [0, 3.2], r: 0.75 }, { kind: "halfPlane", through: [[0, 3.2], [0.954, 2.902]] }], tone: "muted" },
    { kind: "circle", centre: [0, 3.2], r: 0.75 },
    { kind: "segment", from: [0.434, 2.203], to: [-0.434, 4.197] },
    { kind: "label", at: [0.7, 3.7], label: "23 Sept", labelAt: "ne", step: 5 },
    { kind: "vector", from: [3.444, -2.714], to: [4.515, -2.302] },
    { kind: "point", at: [-5.891, -1.352], step: 6 },
    { kind: "label", at: [-5.891, -1.352], label: "Perihelion", labelAt: "sw", step: 6 },
    { kind: "point", at: [5.891, 1.352], step: 6 },
    { kind: "label", at: [5.891, 1.352], label: "Aphelion", labelAt: "ne", step: 6 },
  ],
};

/** The June solstice side-on: the North Pole tips towards the Sun, the Sun is overhead at the Tropic of Cancer, the Arctic Circle is all in daylight and the Antarctic Circle all in the night half. */
const juneFigure: Figure = {
  alt: "The Earth at the June solstice, seen side-on with the Sun's rays coming from the left. The axis leans so that the North Pole tips towards the Sun. The ray that strikes the Earth head-on meets the Tropic of Cancer. The circle of illumination is upright, with the night half shaded on the right: the whole Arctic Circle lies in the day half and the whole Antarctic Circle in the night half.",
  axes: "none",
  view: { x: [-7.4, 7.6], y: [-4.3, 4.4] },
  elements: [
    { kind: "circle", centre: [0, 0], r: 3 },
    { kind: "vector", from: [-7, 1.6], to: [-2.538, 1.6], tone: "accent", step: 1 },
    { kind: "vector", from: [-7, 0], to: [-3, 0], tone: "accent", step: 1 },
    { kind: "vector", from: [-7, -1.6], to: [-2.538, -1.6], tone: "accent", step: 1 },
    { kind: "label", at: [-5.4, 1.6], label: "Sun's rays", labelAt: "n", step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 3 }, { kind: "halfPlane", through: [[0, 0], [0, -1]] }], tone: "muted", step: 3 },
    { kind: "segment", from: [0, -3], to: [0, 3], tone: "good", step: 3 },
    { kind: "label", at: [0, -3], label: "Circle of illumination", labelAt: "s", step: 3 },
    { kind: "segment", from: [1.196, -2.751], to: [-1.412, 3.246], dashed: true },
    { kind: "label", at: [-1.412, 3.246], label: "N", labelAt: "n" },
    { kind: "segment", from: [-2.751, -1.196], to: [2.751, 1.196] },
    { kind: "label", at: [2.751, 1.196], label: "Equator", labelAt: "e" },
    { kind: "label", at: [-1.5, -1.9], label: "Day", labelAt: "n", step: 3 },
    { kind: "label", at: [1.75, -1.1], label: "Night", labelAt: "n", step: 3 },
    { kind: "segment", from: [-3, 0], to: [2.046, 2.194], tone: "bad", step: 2 },
    { kind: "label", at: [2.046, 2.194], label: "Tropic of Cancer", labelAt: "e", step: 2 },
    { kind: "segment", from: [-2.194, 2.046], to: [0, 3], tone: "good", step: 4 },
    { kind: "label", at: [0, 3], label: "Arctic Circle", labelAt: "ne", step: 4 },
    { kind: "segment", from: [0, -3], to: [2.194, -2.046], tone: "bad", step: 5 },
    { kind: "label", at: [2.194, -2.046], label: "Antarctic Circle", labelAt: "e", step: 5 },
  ],
};

/** An equinox side-on: neither pole leans towards the Sun, the Sun is overhead at the equator, and the circle of illumination runs through both poles. */
const equinoxFigure: Figure = {
  alt: "The Earth at an equinox, seen side-on with the Sun's rays coming from the left; neither pole leans towards the Sun. The ray that strikes the Earth head-on meets the equator. The circle of illumination runs from the North Pole to the South Pole, so the equator, the Arctic Circle and the Antarctic Circle are each half in the day half and half in the shaded night half.",
  axes: "none",
  view: { x: [-7.4, 7.6], y: [-4.3, 4.4] },
  elements: [
    { kind: "circle", centre: [0, 0], r: 3 },
    { kind: "vector", from: [-7, 1.6], to: [-2.538, 1.6], tone: "accent", step: 2 },
    { kind: "vector", from: [-7, 0], to: [-3, 0], tone: "accent", step: 2 },
    { kind: "vector", from: [-7, -1.6], to: [-2.538, -1.6], tone: "accent", step: 2 },
    { kind: "label", at: [-5.4, 1.6], label: "Sun's rays", labelAt: "n", step: 2 },
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 3 }, { kind: "halfPlane", through: [[0, 0], [0, -1]] }], tone: "muted", step: 3 },
    { kind: "segment", from: [0, -3], to: [0, 3], tone: "good", step: 3 },
    { kind: "label", at: [0, 3], label: "North Pole", labelAt: "nw" },
    { kind: "segment", from: [-3, 0], to: [3, 0], step: 2 },
    { kind: "label", at: [3, 0], label: "Equator", labelAt: "e", step: 2 },
    { kind: "segment", from: [-1.196, 2.751], to: [1.196, 2.751], step: 3 },
    { kind: "label", at: [1.196, 2.751], label: "Arctic Circle", labelAt: "ne", step: 3 },
    { kind: "segment", from: [-1.196, -2.751], to: [1.196, -2.751], step: 3 },
    { kind: "label", at: [1.196, -2.751], label: "Antarctic Circle", labelAt: "se", step: 3 },
    { kind: "label", at: [-1.5, -1.3], label: "Day", labelAt: "n", step: 3 },
    { kind: "label", at: [1.5, -1.3], label: "Night", labelAt: "n", step: 3 },
  ],
};

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`The Earth is nearest the Sun in early January, yet January is the middle of winter in Delhi. If being nearer the Sun does not bring summer, what does?`,
    reveal: t`The tilt of the Earth's axis. In January the northern hemisphere leans away from the Sun, so its noon Sun is low and its days are short. The southern hemisphere leans towards the Sun and has its summer then: January is midsummer in Australia.`,
  },
  explanation: {
    intuition: [
      t`The Earth has two motions: it spins on its own axis, and it travels round the Sun.`,
      t`Its **axis** is the imaginary line through the North and South Poles that it spins about.`,
      t`**Rotation** is the spin on the axis: one turn in about a day gives day and night.`,
      t`**Revolution** is the journey round the Sun along a fixed path, its **orbit**: one trip takes a year.`,
      t`The axis is tilted, so through the year each hemisphere leans towards the Sun, then away from it.`,
      t`That changing lean, not the changing distance from the Sun, brings the **seasons**.`,
    ],
    formal: [
      {
        title: "The Earth's shape",
        points: [
          t`The Earth is not a perfect sphere: it is slightly flattened at the poles and bulges at the equator.`,
          t`This shape is called a **geoid**, meaning 'earth-shaped'; it is also described as an **oblate spheroid**.`,
          t`The **equatorial diameter**, measured across the equator, is about 12,756 km.`,
          t`The **polar diameter**, from pole to pole, is about 42 km shorter, at about 12,714 km.`,
          t`The bulge comes from rotation: the spin flings the fast-moving equator outward, while the poles, on the axis, do not go round.`,
        ],
      },
      {
        title: "Rotation: day and night",
        points: [
          t`At any moment the half of the Earth facing the Sun is lit: that half has day, and the other half has night.`,
          t`The Earth **rotates** from west to east: seen from above the North Pole, it turns anticlockwise.`,
          t`So the Sun seems to rise in the east and set in the west, crossing the sky from east to west.`,
          t`The **circle of illumination** is the circle that divides the day half of the Earth from the night half.`,
          t`One turn takes about 24 hours; measured against the distant stars, it takes about 23 hours 56 minutes.`,
          t`Rotation gives the daily rhythm of light and warmth and, with the Moon's pull, two high tides a day on most coasts.`,
        ],
        figure: spinFigure,
      },
      {
        title: "The speed of rotation",
        points: [
          t`Every place turns once a day, but places far from the axis travel round a much bigger circle.`,
          t`So the speed is greatest at the equator, about 1,670 km/h, as it goes round about 40,000 km a day.`,
          t`The speed falls towards the poles: at 60° N or S it is about half the equator's speed.`,
          t`At the poles, which lie on the axis, the speed is nil: they only turn on the spot.`,
          t`We do not feel the motion, as it is steady and the air turns along with us.`,
          t`Rotation turns winds and ocean currents aside, to the right in the northern hemisphere and the left in the southern: the **Coriolis effect**.`,
        ],
      },
      {
        title: "Revolution and the leap year",
        points: [
          t`The Earth goes round the Sun along its orbit; the flat surface the orbit lies in is the **orbital plane**.`,
          t`One revolution takes about 365¼ days: a **year**.`,
          t`A calendar year has 365 days, so each year leaves about 6 hours over.`,
          t`So nearly every fourth year February gets a 29th day; such a **leap year** has 366 days.`,
          t`The orbit is an **ellipse**, a slightly stretched circle, so the Earth's distance from the Sun changes through the year.`,
          t`It is nearest, about 147 million km, on about 3 January (**perihelion**), and farthest, about 152 million km, on about 4 July (**aphelion**).`,
        ],
      },
      {
        title: "The tilted axis",
        points: [
          t`The axis is tilted 23½° from the **perpendicular**, the line at right angles to the orbital plane.`,
          t`So it makes an angle of 66½° with the orbital plane itself: 23½° and 66½° make 90°.`,
          t`The axis always points the same way in space, its north end towards the **Pole Star**.`,
          t`So around 21 June the North Pole leans towards the Sun, and around 22 December away from it.`,
          t`Around 21 March and 23 September neither pole leans towards the Sun.`,
          t`Perihelion comes just after the December solstice and aphelion just after the June one; the distance changes only about 3%.`,
        ],
        figure: orbitFigure,
      },
      {
        title: "Seasons come from the tilt",
        points: [
          t`The hemisphere leaning towards the Sun has its **summer**: its noon Sun is high and its days are long.`,
          t`The hemisphere leaning away has its **winter**: its noon Sun is low and its days are short.`,
          t`A high Sun heats the ground more than a low one, as its rays fall on a smaller area.`,
          t`Distance is not the cause: the northern summer comes around July, when the Earth is farthest from the Sun.`,
          t`So the seasons are reversed in the two hemispheres: June is winter in Australia, and Christmas falls in its summer.`,
          t`Spring and autumn come between, around the two equinoxes.`,
        ],
      },
      {
        title: "The June solstice",
        points: [
          t`On about 21 June the North Pole leans towards the Sun: the **summer solstice** of the north.`,
          t`The noon Sun is overhead at the **Tropic of Cancer**, 23½° N, its farthest north; a **solstice** is this turning point.`,
          t`The circle of illumination leaves most of the northern half in daylight, so the north has its longest day.`,
          t`Every place north of the **Arctic Circle**, 66½° N, has daylight all 24 hours: the **midnight Sun**.`,
          t`Every place south of the **Antarctic Circle**, 66½° S, has night all 24 hours.`,
          t`The southern hemisphere has its winter and its shortest day.`,
        ],
        figure: juneFigure,
      },
      {
        title: "The December solstice",
        points: [
          t`On about 22 December the South Pole leans towards the Sun: the **winter solstice** of the north.`,
          t`The noon Sun is overhead at the **Tropic of Capricorn**, 23½° S, its farthest south.`,
          t`The north has its shortest day and longest night; the south has its longest day and its summer.`,
          t`Every place south of the Antarctic Circle now has daylight all 24 hours.`,
          t`Every place north of the Arctic Circle has night all 24 hours: the **polar night**.`,
          t`The solstice dates can shift by a day from year to year, as the calendar does not fit the year exactly.`,
        ],
      },
      {
        title: "The equinoxes",
        points: [
          t`On about 21 March and 23 September neither pole leans towards the Sun.`,
          t`The noon Sun is overhead at the **equator**.`,
          t`The circle of illumination passes through both poles and cuts every circle of latitude in half.`,
          t`So day and night are equal, about 12 hours each, all over the Earth except right at the poles: an **equinox** means 'equal night'.`,
          t`21 March is the spring equinox in the north and the autumn equinox in the south; 23 September is the reverse.`,
          t`The noon Sun is overhead at the equator on just these two days a year.`,
        ],
        figure: equinoxFigure,
      },
      {
        title: "Tropics, polar circles and poles",
        points: [
          t`The **Tropics** of Cancer and Capricorn, 23½° N and S, mark the limits of the overhead noon Sun.`,
          t`Between them the noon Sun is overhead on two days a year; on each tropic, on one day only.`,
          t`North of the Tropic of Cancer, as at Delhi, the noon Sun is never overhead.`,
          t`The Arctic and Antarctic Circles, 66½° N and S, mark the limits of the midnight Sun and the polar night.`,
          t`On a polar circle the Sun stays up for about one whole day a year, and down for about one.`,
          t`At each pole the Sun stays up for about six months, then stays down for about six months.`,
        ],
      },
    ],
    worked: {
      prompt: t`It is about 23 September. Compare Delhi, Melbourne (in Australia, in the southern hemisphere) and the North Pole: where is the noon Sun overhead, how long are the day and night, and what is happening to each place's season or daylight?`,
      steps: [
        t`On about 23 September neither pole leans towards the Sun, so the noon Sun is overhead at the equator.`,
        t`The circle of illumination passes through both poles, so Delhi and Melbourne each have about 12 hours of day and 12 of night.`,
        t`The north is moving from summer towards winter, so Delhi has autumn; Melbourne, in the south, has spring.`,
        t`At the North Pole the Sun is on the horizon: its six months of day are ending, and six months of night begin.`,
      ],
      answer: t`The noon Sun is overhead at the equator; Delhi and Melbourne have equal day and night; Delhi has autumn and Melbourne spring; at the North Pole the long day ends and the long night begins.`,
    },
    visualSpec: t`Drag the Earth round its orbit and watch its fixed, tilted axis lean towards the Sun and away, while the overhead Sun slides between the tropics and the day lengths change.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Thinks the seasons come from the changing distance to the Sun, summer when the Earth is nearest and winter when farthest: so the north's winter would fall in July, and with an upright axis the seasons would go on.",
      remediation: "The seasons come from the tilt of the axis. The Earth is nearest the Sun in early January, in the northern winter, and farthest in early July, in the northern summer; the distance changes only about 3%.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Swaps rotation and revolution: thinks the Earth's revolution round the Sun gives day and night, and its rotation the year and the seasons.",
      remediation: "Rotation is the spin on the axis, once a day: it gives day and night. Revolution is the trip round the Sun, once a year: with the tilted axis, it gives the seasons.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks the Earth spins from east to west, the way the Sun moves across the sky.",
      remediation: "The Earth spins from west to east. That is why the Sun seems to rise in the east and cross the sky to the west.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks every place on the Earth is carried round at the same speed, since each turns once a day.",
      remediation: "Each place turns once a day, but places far from the axis go round a bigger circle. The speed is greatest at the equator, about 1,670 km/h, and nil at the poles.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Mixes up the polar circles and the tropics: takes the Arctic Circle for the limit of the overhead Sun, or thinks the noon Sun is overhead there on 21 June.",
      remediation: "The tropics, 23½° N and S, mark the limits of the overhead Sun; on 21 June it is overhead at the Tropic of Cancer. The polar circles, 66½° N and S, mark the limits of the midnight Sun.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Mixes up the solstices and the equinoxes: thinks day equals night everywhere at a solstice, puts the shortest day at an equinox, or thinks an upright axis would hold the Sun over a tropic, as at a solstice.",
      remediation: "At an equinox, about 21 March and 23 September, the noon Sun is overhead at the equator and day equals night everywhere. At a solstice it is overhead at a tropic and day lengths are most unequal. An upright axis would keep the Sun over the equator.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Thinks the Earth is longest from pole to pole, so its polar diameter is the longer one.",
      remediation: "The Earth is slightly flattened at the poles and bulges at the equator: its equatorial diameter, about 12,756 km, is about 42 km longer than its polar diameter.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Mixes up the axis's two angles: thinks it makes 23½° with the plane of the orbit.",
      remediation: "The axis is tilted 23½° from the perpendicular to the orbital plane, so it makes 66½° with the plane itself.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks the tilt of the axis is what gives day and night, so an upright axis would end them.",
      remediation: "Day and night come from rotation: whatever the tilt, the spinning Earth carries each place into sunlight and out of it. The tilt changes how long the day and the night last, and how high the noon Sun climbs; it does not make day and night.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Forgets that the seasons are reversed in the two hemispheres: gives the north the south's season or solstice (its shortest day on 21 June), or thinks June is summer everywhere.",
      remediation: "When one hemisphere leans towards the Sun, the other leans away. On about 21 June the north has its summer and longest day, the south its winter and shortest day; on about 22 December it is the other way round.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-in-space-maps-and-coordinates/2022 Sep d84f98b2" },
      stem: t`Which one of the following statements about the Earth's rotation is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rotation" } },
      options: [
        { key: "A", text: t`It turns the Earth from east to west, the way the Sun crosses our sky`, correct: false, misconceptionId: "C02-M3", value: "spins_east_to_west" },
        { key: "B", text: t`It moves every place at the same speed, as each spins once a day`, correct: false, misconceptionId: "C02-M4", value: "same_speed_everywhere" },
        { key: "C", text: t`It carries places on the equator round fastest, at about 1,670 km/h`, correct: true, value: "equator_fastest" },
        { key: "D", text: t`It takes about 365¼ days and brings the change of seasons`, correct: false, misconceptionId: "C02-M2", value: "rotation_year_seasons" },
      ],
      solution: {
        steps: [
          t`Rotation turns the Earth from west to east, so the Sun seems to cross our sky from east to west.`,
          t`Every place turns once a day, but the equator goes round the biggest circle, so it moves fastest, about 1,670 km/h; the poles do not go round at all.`,
          t`A year of about 365¼ days and the seasons come from revolution, not rotation.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-in-space-maps-and-coordinates/2022 Apr 91561faa" },
      stem: t`Which one of the following statements is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "shape" } },
      options: [
        { key: "A", text: t`The Earth's rotation makes it bulge slightly at the equator`, correct: true, value: "spin_bulge" },
        { key: "B", text: t`The Earth's revolution round the Sun gives us day and night`, correct: false, misconceptionId: "C02-M2", value: "revolution_day_night" },
        { key: "C", text: t`The Earth's polar diameter is a little longer than its equatorial one`, correct: false, misconceptionId: "C02-M7", value: "polar_longer" },
        { key: "D", text: t`The Arctic Circle marks how far north the Sun can be overhead`, correct: false, misconceptionId: "C02-M5", value: "arctic_overhead_limit" },
      ],
      solution: {
        steps: [
          t`Rotation flings the fast-moving equator outward, so the Earth bulges slightly there: correct.`,
          t`The equatorial diameter is the longer, by about 42 km. Day and night come from rotation, not revolution.`,
          t`The Tropic of Cancer, not the Arctic Circle, marks how far north the Sun can be overhead.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/earth-in-space-maps-and-coordinates/practice 968a125d" },
      stem: t`If the Earth's axis were upright, at right angles to the plane of its orbit, which one of the following would happen?`,
      verify: { kind: "value", inputs: {  }, params: { q: "upright" } },
      options: [
        { key: "A", text: t`The seasons would still change as now, with the changing distance from the Sun`, correct: false, misconceptionId: "C02-M1", value: "seasons_from_distance" },
        { key: "B", text: t`Every place would stay in daylight, or in darkness, for good`, correct: false, misconceptionId: "C02-M9", value: "no_day_night" },
        { key: "C", text: t`The noon Sun would stay overhead at the Tropic of Cancer`, correct: false, misconceptionId: "C02-M6", value: "sun_over_cancer" },
        { key: "D", text: t`Day and night would be equal everywhere, all year`, correct: true, value: "equal_day_night" },
      ],
      solution: {
        steps: [
          t`With an upright axis, the circle of illumination would always pass through both poles and cut every circle of latitude in half.`,
          t`So day and night would be equal everywhere, all year, and the noon Sun would stay over the equator, not a tropic.`,
          t`The seasons come from the tilt, so they would end; rotation would still carry each place into daylight and out of it.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/earth-in-space-maps-and-coordinates/2017 Sep de87c9ad" },
      stem: t`In the northern hemisphere, the shortest day of the year falls on about`,
      verify: { kind: "value", inputs: {  }, params: { q: "shortest" } },
      options: [
        { key: "A", text: t`21 March`, correct: false, misconceptionId: "C02-M6", value: "mar_21" },
        { key: "B", text: t`22 December`, correct: true, value: "dec_22" },
        { key: "C", text: t`21 June`, correct: false, misconceptionId: "C02-M10", value: "jun_21" },
        { key: "D", text: t`4 July`, correct: false, misconceptionId: "C02-M1", value: "jul_4" },
      ],
      solution: {
        steps: [
          t`The north has its shortest day when it leans farthest away from the Sun.`,
          t`That is the winter solstice, about 22 December, when the noon Sun is overhead at the Tropic of Capricorn.`,
          t`21 June is the north's longest day, 21 March an equinox with equal day and night, and 4 July, aphelion, falls in the northern summer.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/earth-in-space-maps-and-coordinates/practice b927ed20" },
      stem: t`On about 21 June, which one of the following is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "june" } },
      options: [
        { key: "A", text: t`Day and night are of equal length all over the Earth`, correct: false, misconceptionId: "C02-M6", value: "equal_everywhere" },
        { key: "B", text: t`The southern hemisphere has its longest day of the year`, correct: false, misconceptionId: "C02-M10", value: "south_longest_day" },
        { key: "C", text: t`Places beyond 66½° N have daylight all 24 hours`, correct: true, value: "arctic_24h_day" },
        { key: "D", text: t`The noon Sun is overhead at the Arctic Circle`, correct: false, misconceptionId: "C02-M5", value: "overhead_arctic" },
      ],
      solution: {
        steps: [
          t`On about 21 June the North Pole leans towards the Sun, and the noon Sun is overhead at the Tropic of Cancer, not the Arctic Circle.`,
          t`The circle of illumination leaves every place beyond the Arctic Circle, 66½° N, in daylight all 24 hours: correct.`,
          t`Day and night are unequal, the days longest in the north; the south has its shortest day.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Earth as it goes round the Sun is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "revolution" } },
      options: [
        { key: "A", text: t`Its axis points towards the Pole Star all year round`, correct: true, value: "axis_pole_star" },
        { key: "B", text: t`The angle between its axis and its orbit's plane is 23½°`, correct: false, misconceptionId: "C02-M8", value: "angle_23_with_plane" },
        { key: "C", text: t`It comes nearest the Sun in July, in the northern summer`, correct: false, misconceptionId: "C02-M1", value: "nearest_in_july" },
        { key: "D", text: t`Its tilted axis brings summer to both hemispheres in June`, correct: false, misconceptionId: "C02-M10", value: "summer_both_june" },
      ],
      solution: {
        steps: [
          t`The axis always points the same way in space, its north end towards the Pole Star: correct.`,
          t`It is tilted 23½° from the perpendicular, so it makes 66½° with the orbit's plane.`,
          t`The Earth is nearest the Sun in early January, and the hemispheres have opposite seasons: June is summer in the north and winter in the south.`,
        ],
      },
    },
  ],
};
