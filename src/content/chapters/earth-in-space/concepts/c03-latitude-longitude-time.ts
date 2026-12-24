import { geo, indiaFigure } from "../../../../figures/maps/india.ts";
import type { Concept, Figure, FigureElement } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];

/** The globe side-on: a latitude of 40° as an angle at the centre, then the equator, the poles, the tropics and the polar circles, degrees on the left and names on the right. */
const parallelsFigure: Figure = {
  alt: "A globe seen side-on with its parallels drawn as level lines. A line from the centre to a place, and the angle it makes with the equator, show a latitude of 40°. The equator is marked 0°, the poles 90° N and 90° S, the Tropics of Cancer and Capricorn 23½° N and S, and the Arctic and Antarctic Circles 66½° N and S.",
  axes: "none",
  view: { x: [-5.5, 9.9], y: [-3.9, 3.9] },
  elements: [
    { kind: "circle", centre: [0, 0], r: 3 },
    { kind: "segment", from: [0, 0], to: [3, 0], tone: "muted", step: 1 },
    { kind: "segment", from: [0, 0], to: [2.298, 1.928], tone: "muted", step: 1 },
    { kind: "point", at: [2.298, 1.928], step: 1 },
    { kind: "angle", at: [0, 0], from: 0, to: 40, step: 1 },
    { kind: "label", at: [0.85, 0.08], label: "40°", labelAt: "ne", step: 1 },
    { kind: "segment", from: [-3, 0], to: [3, 0], step: 2 },
    { kind: "label", at: [3.4, 0], label: "Equator 0°", labelAt: "e", step: 2 },
    { kind: "point", at: [0, 3], label: "90° N", labelAt: "n", step: 3 },
    { kind: "point", at: [0, -3], label: "90° S", labelAt: "s", step: 3 },
    { kind: "segment", from: [-2.751, 1.196], to: [2.751, 1.196], tone: "bad", step: 4 },
    { kind: "segment", from: [2.751, 1.196], to: [3.3, 1.196], tone: "muted", step: 4, dashed: true },
    { kind: "segment", from: [-2.751, 1.196], to: [-3.3, 1.196], tone: "muted", step: 4, dashed: true },
    { kind: "label", at: [3.4, 1.196], label: "Tropic of Cancer", labelAt: "e", step: 4 },
    { kind: "label", at: [-3.4, 1.196], label: "23½° N", labelAt: "w", step: 4 },
    { kind: "segment", from: [-2.751, -1.196], to: [2.751, -1.196], tone: "bad", step: 4 },
    { kind: "segment", from: [2.751, -1.196], to: [3.3, -1.196], tone: "muted", step: 4, dashed: true },
    { kind: "segment", from: [-2.751, -1.196], to: [-3.3, -1.196], tone: "muted", step: 4, dashed: true },
    { kind: "label", at: [3.4, -1.196], label: "Tropic of Capricorn", labelAt: "e", step: 4 },
    { kind: "label", at: [-3.4, -1.196], label: "23½° S", labelAt: "w", step: 4 },
    { kind: "segment", from: [-1.196, 2.751], to: [1.196, 2.751], tone: "good", step: 5 },
    { kind: "segment", from: [1.196, 2.751], to: [3.3, 2.751], tone: "muted", step: 5, dashed: true },
    { kind: "segment", from: [-1.196, 2.751], to: [-3.3, 2.751], tone: "muted", step: 5, dashed: true },
    { kind: "label", at: [3.4, 2.751], label: "Arctic Circle", labelAt: "e", step: 5 },
    { kind: "label", at: [-3.4, 2.751], label: "66½° N", labelAt: "w", step: 5 },
    { kind: "segment", from: [-1.196, -2.751], to: [1.196, -2.751], tone: "good", step: 5 },
    { kind: "segment", from: [1.196, -2.751], to: [3.3, -2.751], tone: "muted", step: 5, dashed: true },
    { kind: "segment", from: [-1.196, -2.751], to: [-3.3, -2.751], tone: "muted", step: 5, dashed: true },
    { kind: "label", at: [3.4, -2.751], label: "Antarctic Circle", labelAt: "e", step: 5 },
    { kind: "label", at: [-3.4, -2.751], label: "66½° S", labelAt: "w", step: 5 },
  ],
};

/** The heat zones as shaded bands between the tropics, the polar circles and the poles. */
const zonesFigure: Figure = {
  alt: "A globe seen side-on, cut into heat zones by the tropics and the polar circles: the Torrid Zone between the tropics, the North and South Temperate Zones between each tropic and its polar circle, and the North and South Frigid Zones, the small caps beyond the polar circles round the poles.",
  axes: "none",
  view: { x: [-4.6, 4.6], y: [-3.9, 3.9] },
  elements: [
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 3 }, { kind: "halfPlane", through: [[0, -1.196], [1, -1.196]] }, { kind: "halfPlane", through: [[1, 1.196], [0, 1.196]] }], tone: "bad", step: 2 },
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 3 }, { kind: "halfPlane", through: [[0, 1.196], [1, 1.196]] }, { kind: "halfPlane", through: [[1, 2.751], [0, 2.751]] }], tone: "good", step: 3 },
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 3 }, { kind: "halfPlane", through: [[0, -2.751], [1, -2.751]] }, { kind: "halfPlane", through: [[1, -1.196], [0, -1.196]] }], tone: "good", step: 3 },
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 3 }, { kind: "halfPlane", through: [[0, 2.751], [1, 2.751]] }], tone: "accent", step: 4 },
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 3 }, { kind: "halfPlane", through: [[1, -2.751], [0, -2.751]] }], tone: "accent", step: 4 },
    { kind: "circle", centre: [0, 0], r: 3 },
    { kind: "segment", from: [-2.751, 1.196], to: [2.751, 1.196], tone: "muted", step: 1 },
    { kind: "segment", from: [-2.751, -1.196], to: [2.751, -1.196], tone: "muted", step: 1 },
    { kind: "segment", from: [-1.196, 2.751], to: [1.196, 2.751], tone: "muted", step: 1 },
    { kind: "segment", from: [-1.196, -2.751], to: [1.196, -2.751], tone: "muted", step: 1 },
    { kind: "label", at: [0, -0.25], label: "Torrid Zone", labelAt: "n", step: 2 },
    { kind: "label", at: [0, 1.7], label: "North Temperate Zone", labelAt: "n", step: 3 },
    { kind: "label", at: [0, -2.4], label: "South Temperate Zone", labelAt: "n", step: 3 },
    { kind: "label", at: [0, 3], label: "North Frigid Zone", labelAt: "n", step: 4 },
    { kind: "label", at: [0, -3], label: "South Frigid Zone", labelAt: "s", step: 4 },
  ],
};

/** The globe from above the North Pole: the prime meridian at the bottom, 90° E to the right (east is anticlockwise), 180° at the top, 90° W to the left; 0° and 180° together make a great circle. */
const meridiansFigure: Figure = {
  alt: "The globe seen from above the North Pole, with the equator as its rim. Meridians run out from the pole to the equator: the prime meridian, 0°, through Greenwich at the bottom, 90° E to the right, 180° at the top and 90° W to the left, with four more between them, drawn only near the rim. The prime meridian and the 180° meridian together form one straight line across the globe, a great circle.",
  axes: "none",
  view: { x: [-5, 5], y: [-4.1, 4.1] },
  elements: [
    { kind: "circle", centre: [0, 0], r: 3 },
    { kind: "label", at: [2.121, -2.121], label: "Equator", labelAt: "se" },
    { kind: "segment", from: [1.131, 1.131], to: [2.121, 2.121], tone: "muted", step: 1 },
    { kind: "segment", from: [-1.131, 1.131], to: [-2.121, 2.121], tone: "muted", step: 1 },
    { kind: "segment", from: [-1.131, -1.131], to: [-2.121, -2.121], tone: "muted", step: 1 },
    { kind: "segment", from: [1.131, -1.131], to: [2.121, -2.121], tone: "muted", step: 1 },
    { kind: "point", at: [0, 0], label: "North Pole", labelAt: "ne", step: 1 },
    { kind: "segment", from: [0, 0], to: [0, -3], tone: "accent", step: 2 },
    { kind: "label", at: [0, -3], label: "0° Greenwich", labelAt: "s", step: 2 },
    { kind: "segment", from: [0, 0], to: [3, 0], step: 3 },
    { kind: "label", at: [3, 0], label: "90° E", labelAt: "e", step: 3 },
    { kind: "segment", from: [0, 0], to: [-3, 0], step: 3 },
    { kind: "label", at: [-3, 0], label: "90° W", labelAt: "w", step: 3 },
    { kind: "segment", from: [0, 0], to: [0, 3], step: 3 },
    { kind: "label", at: [0, 3], label: "180°", labelAt: "n", step: 3 },
    { kind: "segment", from: [0, -3], to: [0, 3], tone: "good", step: 6 },
  ],
};

/** Five meridians 15° apart and their local times when it is noon at Greenwich, one step per point. */
const timeStripFigure: Figure = {
  alt: "A strip of five meridians, 15° apart, from 30° W to 30° E, each with its local time when it is noon at Greenwich, 0°: 15° E has 1 p.m. and 30° E 2 p.m.; 15° W has 11 a.m. and 30° W 10 a.m. An arrow to the east is marked ahead, and one to the west behind.",
  axes: "none",
  view: { x: [-5.1, 5.1], y: [-1.9, 1.75] },
  elements: [
    { kind: "box", at: [-4, 1.2], w: 1.8, h: 0.7, label: "30° W", tone: "muted", step: 1 },
    { kind: "box", at: [-4, 0], w: 1.8, h: 0.7, label: "10 a.m.", tone: "accent", step: 5 },
    { kind: "box", at: [-2, 1.2], w: 1.8, h: 0.7, label: "15° W", tone: "muted", step: 1 },
    { kind: "box", at: [-2, 0], w: 1.8, h: 0.7, label: "11 a.m.", tone: "accent", step: 5 },
    { kind: "box", at: [0, 1.2], w: 1.8, h: 0.7, label: "0°", tone: "muted", step: 1 },
    { kind: "box", at: [0, 0], w: 1.8, h: 0.7, label: "Noon", tone: "good", step: 3 },
    { kind: "box", at: [2, 1.2], w: 1.8, h: 0.7, label: "15° E", tone: "muted", step: 1 },
    { kind: "box", at: [2, 0], w: 1.8, h: 0.7, label: "1 p.m.", tone: "accent", step: 4 },
    { kind: "box", at: [4, 1.2], w: 1.8, h: 0.7, label: "30° E", tone: "muted", step: 1 },
    { kind: "box", at: [4, 0], w: 1.8, h: 0.7, label: "2 p.m.", tone: "accent", step: 4 },
    { kind: "vector", from: [0.9, -0.9], to: [4.9, -0.9], step: 4 },
    { kind: "label", at: [2.9, -0.9], label: "East: ahead", labelAt: "s", step: 4 },
    { kind: "vector", from: [-0.9, -0.9], to: [-4.9, -0.9], step: 5 },
    { kind: "label", at: [-2.9, -0.9], label: "West: behind", labelAt: "s", step: 5 },
  ],
};

/** India's east-west span of about 30° (about 2 hours of local time) and its standard meridian, 82°30′E, through Mirzapur. */
const meridian = (lon: number, step?: number, tone: Tone = "muted", dashed = true): FigureElement => ({
  kind: "line",
  through: [geo(lon, 0), geo(lon, 40)],
  dashed,
  tone,
  ...(step && { step }),
});
const note = (lon: number, lat: number, label: string, labelAt: FigureElement["labelAt"], step?: number, tone: Tone = "accent"): FigureElement => ({
  kind: "label",
  at: geo(lon, lat),
  label,
  labelAt,
  tone,
  ...(step && { step }),
});

// Coordinates: the mainland's extent, 68°7′E to 97°25′E (NCERT Class 9); Mirzapur 25.146°N 82.569°E.
const istMap: Figure = indiaFigure(
  "A map of India with dashed lines at its extreme longitudes, 68°7′E in the west and 97°25′E in the east, a double arrow between them below the map marked about 2 hours, and the standard meridian 82°30′E drawn solid through Mirzapur in Uttar Pradesh",
  [
    meridian(68.117, 3),
    meridian(97.417, 3),
    note(68.117, 6.2, "68°7′E", "e", 3, "muted"),
    note(97.417, 6.2, "97°25′E", "w", 3, "muted"),
    { kind: "vector", from: geo(82.75, 4.6), to: geo(68.2, 4.6), tone: "good", step: 3 },
    { kind: "vector", from: geo(82.75, 4.6), to: geo(97.33, 4.6), tone: "good", step: 3 },
    note(75.3, 4.6, "about 2 hours", "s", 3, "good"),
    meridian(82.5, 4, "accent", false),
    note(82.5, 12, "82°30′E", "e", 4),
    { kind: "point", at: geo(82.569, 25.146), label: "Mirzapur", labelAt: "e", step: 4 },
  ],
  { lon: [66.5, 99], lat: [2.5, 38] },
);

/** A schematic of the date line zigzagging about the 180° meridian: west of it a day ahead; the calendar moves forward sailing west, back sailing east. */
const dateLineFigure: Figure = {
  alt: "A schematic, not to scale, of the International Date Line zigzagging either side of a dashed 180° meridian. West of the line it is Tuesday; east of it, Monday. An arrow sailing west across the line is marked plus one day, and an arrow sailing east across it minus one day.",
  axes: "none",
  view: { x: [-5.6, 5.6], y: [-3.6, 3.7] },
  elements: [
    { kind: "segment", from: [0, 2.9], to: [0, -2.9], tone: "muted", dashed: true },
    { kind: "label", at: [0, -2.9], label: "180°", labelAt: "s" },
    { kind: "curve", points: [[0, 2.9], [0, 2.3], [0.8, 1.8], [0.8, 1.3], [-0.7, 0.9], [-0.7, 0.4], [0, 0.1], [0, -0.6], [0.9, -1], [0.9, -1.7], [0, -2.1], [0, -2.9]], tone: "bad", step: 1 },
    { kind: "label", at: [0, 2.9], label: "International Date Line", labelAt: "n", step: 1 },
    { kind: "label", at: [-2.9, 1.6], label: "West: Tuesday", labelAt: "n", step: 3 },
    { kind: "label", at: [3, 1.6], label: "East: Monday", labelAt: "n", step: 3 },
    { kind: "vector", from: [1.6, 0.5], to: [-4.4, 0.5], step: 4 },
    { kind: "label", at: [1.7, 0.5], label: "+1 day", labelAt: "e", step: 4 },
    { kind: "vector", from: [-1.6, -1.4], to: [4.4, -1.4], step: 5 },
    { kind: "label", at: [-1.7, -1.4], label: "−1 day", labelAt: "w", step: 5 },
  ],
};

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`In 1522 the survivors of Magellan's expedition, the first to sail right round the world, reached Europe after sailing westwards. Their careful day-by-day log was one day behind the date on shore. Where had the day gone?`,
    reveal: t`Sailing west, they kept pace a little with the Sun, so each of their days was slightly longer than 24 hours. Over a full circle of 360°, the extra time added up to one whole day: they saw one sunrise fewer than people at home. Today a ship that crosses the International Date Line sailing west moves its calendar forward one day to make up for it.`,
  },
  explanation: {
    intuition: [
      t`A globe carries a net of imaginary lines, the **grid**, that fixes the position of any place.`,
      t`Lines running east–west, parallel to the equator, are **parallels of latitude**: they tell how far north or south a place is.`,
      t`Lines running from pole to pole are **meridians of longitude**: they tell how far east or west it is.`,
      t`A place's latitude and longitude together pin it down; either alone gives only a line.`,
      t`The Earth turns through 360° in a day, so the Sun crosses each meridian at a different moment.`,
      t`Places to the east see the Sun first, so their clocks are ahead of places to the west.`,
    ],
    formal: [
      {
        title: "Latitude and the parallels",
        points: [
          t`**Latitude** is a place's angular distance north or south of the equator, measured at the Earth's centre.`,
          t`The **equator**, 0°, lies midway between the poles and divides the Earth into two equal halves, the **hemispheres**.`,
          t`A **parallel** joins places of the same latitude; parallels shrink towards the poles, and each pole, 90°, is a point.`,
          t`The **Tropic of Cancer**, about 23½° N, and the **Tropic of Capricorn**, about 23½° S, are the limits of the overhead noon Sun.`,
          t`The **Arctic Circle**, about 66½° N, and the **Antarctic Circle**, about 66½° S, are the two polar circles.`,
          t`One degree of latitude is about 111 km, wherever it is measured.`,
        ],
        figure: parallelsFigure,
      },
      {
        title: "Heat zones",
        points: [
          t`The tropics and the polar circles divide the Earth into **heat zones**.`,
          t`The **Torrid Zone** lies between the tropics: the noon Sun is overhead there on some days, so it is the hottest zone.`,
          t`The **Temperate Zones** lie between each tropic and its polar circle: the noon Sun is never overhead, so they are milder.`,
          t`The **Frigid Zones** lie between each polar circle and its pole: the Sun stays low in the sky, so they are very cold.`,
        ],
        figure: zonesFigure,
      },
      {
        title: "Longitude and the meridians",
        points: [
          t`A **meridian** is a half circle joining the North Pole to the South Pole; all meridians are the same length.`,
          t`**Longitude** is a place's angular distance east or west of the **prime meridian**, 0°, which passes through Greenwich, in London.`,
          t`Longitude runs from 0° to 180° east and 180° west; 180° E and 180° W are the same meridian.`,
          t`Meridians a degree apart are about 111 km apart at the equator, and they meet at the poles.`,
          t`Drawn at every degree, there are 360 meridians.`,
          t`A **great circle** cuts the globe into two equal halves, such as the equator, or any meridian with the one opposite it.`,
        ],
        figure: meridiansFigure,
      },
      {
        title: "Longitude and time",
        points: [
          t`The Earth turns through 360° in about 24 hours, so it turns 15° of longitude an hour.`,
          t`So 1° of longitude means 4 minutes of time: $60 \div 15 = 4$.`,
          t`**Local time** is the time by the Sun at a meridian: it is noon there when the Sun is highest in the sky.`,
          t`The Earth turns west to east, so places to the east see the Sun first: their local time is **ahead**.`,
          t`Places to the west are **behind**: every 15° to the west takes one hour off the clock.`,
          t`Find the longitude difference: subtract if both places are east or both west of Greenwich; add if Greenwich lies between.`,
        ],
        figure: timeStripFigure,
      },
      {
        title: "Standard time and IST",
        points: [
          t`If every town kept its own local time, clocks in towns east and west of each other would all differ.`,
          t`So a country picks a **standard meridian** and keeps its local time everywhere: this is **standard time**.`,
          t`India spans about 30° of longitude, 68°7′ E to 97°25′ E: local time in eastern Arunachal Pradesh runs about 2 hours ahead of western Gujarat.`,
          t`India's standard meridian is 82°30′ E, through Mirzapur in Uttar Pradesh; its local time is **Indian Standard Time** (IST).`,
          t`$82.5 \times 4 = 330$ minutes, so IST is 5 hours 30 minutes ahead of **Greenwich Mean Time** (GMT), the time at 0°.`,
          t`Standard meridians are generally chosen in steps of 7°30′, so most countries' clocks differ by whole or half hours.`,
        ],
        figure: istMap,
      },
      {
        title: "Time zones",
        points: [
          t`In theory the world has 24 **time zones**, each 15° of longitude wide and one hour apart.`,
          t`In practice the zones' edges bend to follow countries' borders, and a few zones, like India's, are a half hour off.`,
          t`A country with a wide east–west spread may keep several zones; India keeps one.`,
        ],
      },
      {
        title: "The International Date Line",
        points: [
          t`The **International Date Line** runs roughly along the 180° meridian, on the far side of the globe from Greenwich.`,
          t`It bends away from 180° round land and island groups, as at the Bering Strait, so they are not split between two dates.`,
          t`Just west of the line, on the Asian side, the date is one day **ahead** of the date just east of it.`,
          t`Sailing **west** across the line, a ship moves its calendar **forward** one day: one date is skipped.`,
          t`Sailing **east** across it, a ship moves its calendar **back** one day: one date is lived twice.`,
          t`Books differ on calling this 'gaining' or 'losing' a day, so follow the calendar: going west, forward; going east, back.`,
        ],
        figure: dateLineFigure,
      },
      {
        title: "Maps, scale and GPS",
        points: [
          t`A **map** draws the Earth's surface, or a part of it, flat and to scale.`,
          t`Its **scale** is the ratio of a distance on the map to the same distance on the ground.`,
          t`A scale is written as a **statement** (1 cm to 1 km), a **representative fraction** (1 : 100,000) or a **graphical** line scale.`,
          t`The shortest route between two places on the globe runs along a great circle, so long flights look curved on flat maps.`,
          t`**GPS**, the Global Positioning System, uses a network of satellites orbiting the Earth.`,
          t`A GPS receiver works out its latitude, longitude and altitude from the satellites' signals; it is open to everyone, not only the military.`,
        ],
      },
    ],
    worked: {
      prompt: t`When it is 10:00 p.m. local time at a place on 135° E, what is the local time at a place on 60° W?`,
      steps: [
        t`The two places lie on opposite sides of Greenwich, so add their longitudes: $135^\circ + 60^\circ = 195^\circ$.`,
        t`Each degree is 4 minutes: $195 \times 4 = 780$ minutes, which is 13 hours.`,
        t`The place on 60° W lies to the west, so its local time is behind: 10:00 p.m. less 13 hours.`,
        t`Counting back 13 hours from 10:00 p.m. gives 9:00 a.m. the same day.`,
      ],
      answer: t`9:00 a.m. the same day.`,
    },
    visualSpec: t`Spin a globe and watch the noon meridian sweep west at 15° an hour, while clocks on meridians 15° apart tick one hour apart and the date flips at the 180° line.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Swaps parallels and meridians: thinks the lines running from pole to pole are parallels of latitude, or that latitude gives a place's east–west position.",
      remediation: "Parallels run east–west, parallel to the equator, and give latitude, north or south. Meridians run from pole to pole and give longitude, east or west of Greenwich.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Swaps which lines shrink: thinks the meridians grow shorter towards the poles, so one meridian is the longest, and the parallels are all the same length.",
      remediation: "All meridians are half circles of the same length. It is the parallels that shrink towards the poles: the equator is the longest parallel.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks the tropics, like the equator, are great circles that cut the globe into two equal halves.",
      remediation: "The equator is the only parallel that is a great circle. The tropics and the polar circles are smaller circles. Each meridian with its opposite is also a great circle, and so is any circle centred on the Earth's centre.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Reverses east and west in time: thinks places to the east are behind and places to the west ahead, so it adds time going west or takes it off going east.",
      remediation: "The Earth turns west to east, so places to the east see the Sun first. Add 4 minutes for each degree going east; take 4 minutes off for each degree going west.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Counts from Greenwich when the time given is IST, as if Indian Standard Time were the time at 0°.",
      remediation: "IST is the local time of 82°30′ E, not of Greenwich. Count the longitude difference from 82°30′ E, or first turn IST into GMT by taking off 5 hours 30 minutes.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Takes India's standard meridian as 75° E, so that IST is a whole 5 hours ahead of Greenwich.",
      remediation: t`India's standard meridian is 82°30′ E: $82.5 \times 4 = 330$ minutes, so IST is 5 hours 30 minutes ahead of GMT.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Mixes up local time and standard time: thinks a town's clocks show the local time of its own meridian, as Delhi's at about 77°12′ E, rather than IST.",
      remediation: "Clocks all over India keep IST, the local time of 82°30′ E. A town's own sun time differs from IST by 4 minutes for each degree it lies east or west of that meridian.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Reverses the date line rule: thinks a ship sailing west across the line goes back a day and lives a date twice, and one sailing east goes forward.",
      remediation: "West of the line is a day ahead. Sailing west across it, the calendar moves forward a day; sailing east, it moves back a day and one date is lived twice.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Thinks crossing the date line moves the clocks by 12 hours, since 180° is 12 hours from Greenwich, instead of changing the date by a day.",
      remediation: "Crossing the line changes the date by one whole day. Places just either side of it keep much the same clock time, one day apart.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Confuses the International Date Line with the prime meridian, putting it at 0°, through Greenwich.",
      remediation: "The prime meridian, 0°, passes through Greenwich. The date line lies on the far side of the globe, roughly along 180°, in the Pacific Ocean.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-in-space-maps-and-coordinates/2021 Sep a79408a2" },
      stem: t`Which one of the following statements about parallels and meridians is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "grid" } },
      options: [
        { key: "A", text: t`Parallels run from pole to pole and give a place's longitude`, correct: false, misconceptionId: "C03-M1", value: "parallels_pole_to_pole" },
        { key: "B", text: t`Each tropic, like the equator, cuts the globe into two equal halves`, correct: false, misconceptionId: "C03-M3", value: "tropics_halve_globe" },
        { key: "C", text: t`Parallels grow shorter towards the poles, so the equator is the longest`, correct: true, value: "parallels_shrink" },
        { key: "D", text: t`All parallels are of equal length, since each circles the whole Earth`, correct: false, misconceptionId: "C03-M2", value: "parallels_all_equal" },
      ],
      solution: {
        steps: [
          t`Parallels run east–west and shrink towards the poles; the equator is the longest, and the only parallel that is a great circle.`,
          t`Meridians run from pole to pole, give longitude and are all half circles of the same length.`,
          t`So the correct statement is that parallels grow shorter towards the poles and the equator is the longest.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-in-space-maps-and-coordinates/2023 Apr 2fcd6efc" },
      stem: t`On a winter day, when London keeps Greenwich Mean Time (GMT), it is 12 noon in New Delhi. What time is it in London?`,
      verify: { kind: "value", inputs: { t: "720" }, params: { q: "london" } },
      options: [
        { key: "A", text: t`6:30 a.m.`, correct: true, value: "390" },
        { key: "B", text: t`5:30 p.m.`, correct: false, misconceptionId: "C03-M4", value: "1050" },
        { key: "C", text: t`7:00 a.m.`, correct: false, misconceptionId: "C03-M6", value: "420" },
        { key: "D", text: t`6:51 a.m.`, correct: false, misconceptionId: "C03-M7", value: "2056/5" },
      ],
      solution: {
        steps: [
          t`IST is the local time of 82°30′ E: $82.5 \times 4 = 330$ minutes, so it is 5 hours 30 minutes ahead of GMT.`,
          t`London, on GMT, is behind: 12 noon less 5 hours 30 minutes is 6:30 a.m.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`In a town on 72°30′ E, the Sun rises at 6:00 a.m. by local time one morning. At that moment, what does a clock there keeping Indian Standard Time (IST) show?`,
      verify: { kind: "value", inputs: { t: "360", lon: "145/2" }, params: { q: "sunrise" } },
      options: [
        { key: "A", text: t`5:20 a.m.`, correct: false, misconceptionId: "C03-M4", value: "320" },
        { key: "B", text: t`6:00 a.m.`, correct: false, misconceptionId: "C03-M7", value: "360" },
        { key: "C", text: t`6:10 a.m.`, correct: false, misconceptionId: "C03-M6", value: "370" },
        { key: "D", text: t`6:40 a.m.`, correct: true, value: "400" },
      ],
      solution: {
        steps: [
          t`The town lies $82.5^\circ - 72.5^\circ = 10^\circ$ west of India's standard meridian, 82°30′ E.`,
          t`$10 \times 4 = 40$ minutes: the town's local time is 40 minutes behind IST.`,
          t`So when its local time is 6:00 a.m., a clock keeping IST shows 6:40 a.m.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/earth-in-space-maps-and-coordinates/2021 Apr ad33b6da" },
      stem: t`When it is 12 noon by Indian Standard Time (IST), on which meridian is the local time 7:00 a.m. the same day?`,
      verify: { kind: "value", inputs: { ist: "165/2", dt: "5" }, params: { q: "meridian" } },
      options: [
        { key: "A", text: t`0°, the prime meridian`, correct: false, misconceptionId: "C03-M6", value: "0" },
        { key: "B", text: t`7½° E`, correct: true, value: "15/2" },
        { key: "C", text: t`157½° E`, correct: false, misconceptionId: "C03-M4", value: "315/2" },
        { key: "D", text: t`75° W`, correct: false, misconceptionId: "C03-M5", value: "-75" },
      ],
      solution: {
        steps: [
          t`IST is the local time of 82°30′ E, and 7:00 a.m. is 5 hours behind 12 noon.`,
          t`5 hours is $5 \times 15^\circ = 75^\circ$ of longitude, to the west, since the place is behind.`,
          t`$82.5^\circ - 75^\circ = 7.5^\circ$, still east of Greenwich: the meridian is 7½° E.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`When it is 2:00 p.m. by Indian Standard Time (IST), what is the local time at a place on 7°30′ W?`,
      verify: { kind: "value", inputs: { t: "840", lon: "-15/2" }, params: { q: "west" } },
      options: [
        { key: "A", text: t`1:30 p.m.`, correct: false, misconceptionId: "C03-M5", value: "810" },
        { key: "B", text: t`8:30 a.m.`, correct: false, misconceptionId: "C03-M6", value: "510" },
        { key: "C", text: t`8:00 a.m.`, correct: true, value: "480" },
        { key: "D", text: t`8:00 p.m.`, correct: false, misconceptionId: "C03-M4", value: "1200" },
      ],
      solution: {
        steps: [
          t`IST is the local time of 82°30′ E; the place on 7°30′ W lies on the other side of Greenwich, so add: $82.5^\circ + 7.5^\circ = 90^\circ$.`,
          t`$90 \times 4 = 360$ minutes, which is 6 hours; the place lies to the west, so it is behind.`,
          t`2:00 p.m. less 6 hours is 8:00 a.m.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/earth-in-space-maps-and-coordinates/2026 Sep e3cb7e65" },
      stem: t`Which one of the following statements about the International Date Line is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "dateline" } },
      options: [
        { key: "A", text: t`It is the same line as the prime meridian, through Greenwich`, correct: false, misconceptionId: "C03-M10", value: "through_greenwich" },
        { key: "B", text: t`It zigzags away from 180° to keep island groups on one date`, correct: true, value: "zigzags_round_islands" },
        { key: "C", text: t`Sailing west across it, a ship lives the same date twice`, correct: false, misconceptionId: "C03-M8", value: "west_repeats_date" },
        { key: "D", text: t`Crossing it either way, a ship moves its clocks by 12 hours`, correct: false, misconceptionId: "C03-M9", value: "clocks_twelve_hours" },
      ],
      solution: {
        steps: [
          t`The date line runs roughly along 180°, on the far side of the globe from Greenwich's 0°, and zigzags round island groups so each keeps one date.`,
          t`Sailing west across it, a ship moves its calendar forward a day; it lives a date twice only when sailing east.`,
          t`Crossing it changes the date by one day; it does not move the clocks by 12 hours.`,
        ],
      },
    },
  ],
};
