import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** The ocean floor in profile from the coast, not to scale (after NCERT Class 11 "Fundamentals of Physical Geography", Fig. 12.2 Relief features of ocean floors). */
const profileFigure: Figure = {
  alt: "The ocean floor in profile from the coast, not to scale. Under the sea, the continental shelf slopes gently from the coast to the shelf break; the continental slope drops steeply; the continental rise is a gentle apron at its foot; then comes the flat abyssal plain, with a pointed seamount and a mid-ocean ridge of two mountain chains with a rift between them. Last comes a deep-sea trench, the deepest part, beside an island arc whose peak rises above sea level.",
  axes: "none",
  view: { x: [0, 20], y: [0, 14] },
  elements: [
    { kind: "area", points: [[1.5, 10], [17.536, 10], [17, 5], [16.3, 1.3], [16, 1.3], [15.4, 4], [14.8, 4], [13.7, 7.4], [13.4, 6.6], [13, 6.6], [12.7, 7.4], [11.6, 4], [8.6, 4.1], [7.9, 7], [7.2, 4.2], [6, 4.4], [4.4, 5.6], [3.6, 9.4]], tone: "accent" },
    { kind: "area", points: [[18.6, 10], [20, 10], [20, 8.4]], tone: "accent" },
    { kind: "area", points: [[0, 10.8], [1.1, 10.8], [1.5, 10], [3.6, 9.4], [4.4, 5.6], [6, 4.4], [7.2, 4.2], [7.9, 7], [8.6, 4.1], [11.6, 4], [12.7, 7.4], [13, 6.6], [13.4, 6.6], [13.7, 7.4], [14.8, 4], [15.4, 4], [16, 1.3], [16.3, 1.3], [17, 5], [17.6, 10.6], [18, 10.6], [18.6, 10], [20, 8.4], [20, 0], [0, 0]], tone: "muted" },
    { kind: "segment", from: [1.5, 10], to: [17.536, 10], tone: "accent" },
    { kind: "segment", from: [18.6, 10], to: [20, 10], tone: "accent" },
    { kind: "label", at: [9.5, 10], label: "Sea level", labelAt: "n", tone: "accent" },
    { kind: "label", at: [19.8, 13.4], label: "Not to scale", labelAt: "w", tone: "muted" },
    { kind: "label", at: [0.2, 13.2], label: "Continental shelf", labelAt: "e", step: 1 },
    { kind: "segment", from: [2.5, 12.85], to: [2.5, 9.78], step: 1 },
    { kind: "label", at: [3.4, 12.1], label: "Continental slope", labelAt: "e", step: 2 },
    { kind: "segment", from: [3.95, 11.7], to: [3.95, 7.85], step: 2 },
    { kind: "label", at: [4.2, 2.6], label: "Continental rise", labelAt: "s", step: 3 },
    { kind: "segment", from: [5.2, 2.5], to: [5.2, 4.9], step: 3 },
    { kind: "label", at: [9.9, 3.6], label: "Abyssal plain", labelAt: "s", step: 4 },
    { kind: "label", at: [7.9, 7], label: "Seamount", labelAt: "n", step: 5 },
    { kind: "label", at: [13.2, 7.4], label: "Mid-ocean ridge", labelAt: "n", step: 5 },
    { kind: "label", at: [16.15, 1.3], label: "Deep-sea trench", labelAt: "s", step: 6 },
    { kind: "label", at: [17.8, 10.6], label: "Island arc", labelAt: "n", step: 6 },
  ],
};

/** A volcanic island, a seamount and a guyot: which reach the surface, and which has a flat top. */
const seamountsFigure: Figure = {
  alt: "Three undersea volcanic mountains on the ocean floor. A volcanic island rises above sea level; a seamount has a pointed summit below sea level; a guyot is a seamount with a flat top, also below sea level.",
  axes: "none",
  view: { x: [0, 20], y: [0, 9] },
  elements: [
    { kind: "area", points: [[0, 1.2], [20, 1.2], [20, 6.5], [0, 6.5]], tone: "accent" },
    { kind: "area", points: [[0, 0], [20, 0], [20, 1.2], [0, 1.2]], tone: "muted" },
    { kind: "segment", from: [0, 6.5], to: [20, 6.5], tone: "accent" },
    { kind: "label", at: [19.9, 6.5], label: "Sea level", labelAt: "nw", tone: "accent" },
    { kind: "area", points: [[0.8, 1.2], [3.5, 7.5], [6.2, 1.2]], tone: "muted", step: 2 },
    { kind: "label", at: [3.5, 7.5], label: "Volcanic island", labelAt: "n", step: 2 },
    { kind: "area", points: [[7.6, 1.2], [10, 4.6], [12.4, 1.2]], tone: "muted", step: 3 },
    { kind: "label", at: [10, 4.6], label: "Seamount", labelAt: "n", step: 3 },
    { kind: "area", points: [[13.6, 1.2], [15.4, 4.4], [16.8, 4.4], [18.6, 1.2]], tone: "muted", step: 5 },
    { kind: "label", at: [16.1, 4.4], label: "Guyot", labelAt: "n", step: 5 },
  ],
};

/** A floating ball goes round a circle as a wave passes; the circles shrink with depth (after NCERT Fig. 13.1 Motion of waves and water molecules). */
const orbitFigure: Figure = {
  alt: "A wave travelling to the right. A floating ball at a crest goes round a small circle as the wave passes: forward at the crest, down, back at the trough and up again. Beneath it the circles get smaller with depth, so the deep water hardly moves.",
  axes: "none",
  view: { x: [0, 20], y: [1.6, 9.6] },
  elements: [
    { kind: "curve", points: [[0, 5.71], [0.25, 5.62], [0.5, 5.554], [0.75, 5.514], [1, 5.5], [1.25, 5.514], [1.5, 5.554], [1.75, 5.62], [2, 5.71], [2.25, 5.822], [2.5, 5.953], [2.75, 6.101], [3, 6.26], [3.25, 6.428], [3.5, 6.6], [3.75, 6.772], [4, 6.94], [4.25, 7.099], [4.5, 7.247], [4.75, 7.378], [5, 7.49], [5.25, 7.58], [5.5, 7.646], [5.75, 7.686], [6, 7.7], [6.25, 7.686], [6.5, 7.646], [6.75, 7.58], [7, 7.49], [7.25, 7.378], [7.5, 7.247], [7.75, 7.099], [8, 6.94], [8.25, 6.772], [8.5, 6.6], [8.75, 6.428], [9, 6.26], [9.25, 6.101], [9.5, 5.953], [9.75, 5.822], [10, 5.71], [10.25, 5.62], [10.5, 5.554], [10.75, 5.514], [11, 5.5], [11.25, 5.514], [11.5, 5.554], [11.75, 5.62], [12, 5.71], [12.25, 5.822], [12.5, 5.953], [12.75, 6.101], [13, 6.26], [13.25, 6.428], [13.5, 6.6], [13.75, 6.772], [14, 6.94], [14.25, 7.099], [14.5, 7.247], [14.75, 7.378], [15, 7.49], [15.25, 7.58], [15.5, 7.646], [15.75, 7.686], [16, 7.7], [16.25, 7.686], [16.5, 7.646], [16.75, 7.58], [17, 7.49], [17.25, 7.378], [17.5, 7.247], [17.75, 7.099], [18, 6.94], [18.25, 6.772], [18.5, 6.6], [18.75, 6.428], [19, 6.26], [19.25, 6.101], [19.5, 5.953], [19.75, 5.822], [20, 5.71]], tone: "accent" },
    { kind: "vector", from: [12.8, 8.9], to: [17.8, 8.9], step: 1 },
    { kind: "label", at: [12.6, 8.9], label: "Wave moves", labelAt: "w", step: 1 },
    { kind: "circle", centre: [6, 6.6], r: 1.1, dashed: true, tone: "muted", step: 2 },
    { kind: "point", at: [6, 7.7], label: "Floating ball", labelAt: "nw", step: 2 },
    { kind: "label", at: [7, 4], label: "Water moves in circles", labelAt: "e", step: 2 },
    { kind: "vector", from: [7.35, 6.75], to: [7.35, 5.9], tone: "good", step: 3 },
    { kind: "vector", from: [6.6, 5.25], to: [5.4, 5.25], tone: "good", step: 3 },
    { kind: "circle", centre: [6, 4], r: 0.6, dashed: true, tone: "muted", step: 4 },
    { kind: "circle", centre: [6, 2.5], r: 0.25, dashed: true, tone: "muted", step: 4 },
    { kind: "label", at: [6.6, 2.5], label: "Smaller circles deeper down", labelAt: "e", step: 4 },
  ],
};

/** The parts of a wave: crest, trough, wave height, still-water level and wavelength. */
const waveFigure: Figure = {
  alt: "An ocean wave: its crests are the highest points and its troughs the lowest. The wave height runs up from the level of a trough to the top of a crest. A dashed line marks the still-water level, halfway between. The wavelength runs between two successive crests. An arrow shows the wave moving to the right.",
  axes: "none",
  view: { x: [0, 20], y: [1.4, 9.4] },
  elements: [
    { kind: "curve", points: [[0, 3.944], [0.25, 4.218], [0.5, 4.5], [0.75, 4.782], [1, 5.056], [1.25, 5.317], [1.5, 5.558], [1.75, 5.773], [2, 5.956], [2.25, 6.104], [2.5, 6.212], [2.75, 6.278], [3, 6.3], [3.25, 6.278], [3.5, 6.212], [3.75, 6.104], [4, 5.956], [4.25, 5.773], [4.5, 5.558], [4.75, 5.317], [5, 5.056], [5.25, 4.782], [5.5, 4.5], [5.75, 4.218], [6, 3.944], [6.25, 3.683], [6.5, 3.442], [6.75, 3.227], [7, 3.044], [7.25, 2.896], [7.5, 2.788], [7.75, 2.722], [8, 2.7], [8.25, 2.722], [8.5, 2.788], [8.75, 2.896], [9, 3.044], [9.25, 3.227], [9.5, 3.442], [9.75, 3.683], [10, 3.944], [10.25, 4.218], [10.5, 4.5], [10.75, 4.782], [11, 5.056], [11.25, 5.317], [11.5, 5.558], [11.75, 5.773], [12, 5.956], [12.25, 6.104], [12.5, 6.212], [12.75, 6.278], [13, 6.3], [13.25, 6.278], [13.5, 6.212], [13.75, 6.104], [14, 5.956], [14.25, 5.773], [14.5, 5.558], [14.75, 5.317], [15, 5.056], [15.25, 4.782], [15.5, 4.5], [15.75, 4.218], [16, 3.944], [16.25, 3.683], [16.5, 3.442], [16.75, 3.227], [17, 3.044], [17.25, 2.896], [17.5, 2.788], [17.75, 2.722], [18, 2.7], [18.25, 2.722], [18.5, 2.788], [18.75, 2.896], [19, 3.044], [19.25, 3.227], [19.5, 3.442], [19.75, 3.683], [20, 3.944]], tone: "accent" },
    { kind: "label", at: [3, 6.3], label: "Crest", labelAt: "nw", step: 1 },
    { kind: "label", at: [8, 2.7], label: "Trough", labelAt: "s", step: 1 },
    { kind: "segment", from: [13, 6.3], to: [13, 2.7], tone: "bad", step: 2 },
    { kind: "segment", from: [13, 2.7], to: [18, 2.7], tone: "muted", step: 2, dashed: true },
    { kind: "label", at: [13, 2.7], label: "Wave height", labelAt: "s", tone: "bad", step: 2 },
    { kind: "segment", from: [0, 4.5], to: [20, 4.5], tone: "muted", step: 3, dashed: true },
    { kind: "label", at: [8, 4.5], label: "Still water", labelAt: "n", tone: "muted", step: 3 },
    { kind: "segment", from: [3, 6.45], to: [3, 7.9], tone: "muted", step: 4, dashed: true },
    { kind: "segment", from: [13, 6.45], to: [13, 7.9], tone: "muted", step: 4, dashed: true },
    { kind: "vector", from: [8, 7.6], to: [3.05, 7.6], tone: "good", step: 4 },
    { kind: "vector", from: [8, 7.6], to: [12.95, 7.6], tone: "good", step: 4 },
    { kind: "label", at: [8, 7.6], label: "Wavelength", labelAt: "n", tone: "good", step: 4 },
    { kind: "vector", from: [15.8, 8.6], to: [19.6, 8.6], step: 5 },
    { kind: "label", at: [15.6, 8.6], label: "Wave moves", labelAt: "w", step: 5 },
  ],
};

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Mount Everest stands nearly 8.9 km above sea level. If it could be set down in the deepest part of the ocean, would its summit stick out of the water?`,
    reveal: t`No. The deepest known point, the Challenger Deep, is about 11 km down, so Everest's summit would still lie about 2 km under water. The ocean floor has mountains, plains and trenches, just as the land does.`,
  },
  explanation: {
    intuition: [
      t`Oceans cover about 71 per cent of the Earth's surface; the Pacific is the largest and deepest.`,
      t`The ocean floor has mountains, plains and deep trenches, just as the land does.`,
      t`From the coast, the floor runs out as a shallow shelf, then drops steeply to the deep-sea plain.`,
      t`Long undersea mountain chains, the **mid-ocean ridges**, rise from the deep floor.`,
      t`The deepest places are narrow **trenches** near the edges of the oceans, not in their middle.`,
      t`A **wave** is energy moving through the water; the water itself only goes round in small circles.`,
    ],
    formal: [
      {
        title: "The oceans",
        points: [
          t`About 71 per cent of the Earth's surface is covered by oceans, so the Earth is called the Blue Planet.`,
          t`Geographers divide this water into five oceans: the Pacific, Atlantic, Indian, Southern and Arctic.`,
          t`The Pacific is the largest and the deepest ocean; the Arctic is the smallest.`,
          t`Seas, bays and gulfs are parts of these oceans.`,
          t`Most of the ocean floor lies 3 to 6 km below sea level.`,
          t`Like the land's, its relief is shaped by tectonic, volcanic and depositional processes.`,
        ],
      },
      {
        title: "From the coast to the deep",
        points: [
          t`The **continental shelf** is the shallow, gently sloping edge of a continent, under the sea.`,
          t`At the **shelf break** the floor drops down the steep **continental slope**, where the continent ends.`,
          t`At the foot of the slope, sediment piles up in a gentle apron, the **continental rise**.`,
          t`Beyond lies the **deep-sea plain**, or **abyssal plain**, about 3 to 6 km down.`,
          t`Undersea mountains, **seamounts** and **mid-ocean ridges**, rise from the deep floor.`,
          t`**Trenches**, the deepest parts, lie along **island arcs** (curved chains of volcanic islands) and at the foot of slopes.`,
        ],
        figure: profileFigure,
      },
      {
        title: "The continental shelf",
        points: [
          t`The shelf is the shallowest part of the ocean, with an average slope of 1° or even less.`,
          t`Its width averages about 80 km, but it varies greatly from coast to coast.`,
          t`It is almost absent along the coasts of Chile and the west coast of Sumatra.`,
          t`The Siberian shelf in the Arctic Ocean, the widest in the world, stretches about 1,500 km.`,
          t`Its depth varies too, from about 30 m in some places to about 600 m in others.`,
          t`Rivers, glaciers and wind bring sediments from the land that cover it in thick layers.`,
        ],
      },
      {
        title: "Why the shelf matters",
        points: [
          t`Sunlight reaches the shelf's shallow floor, so **plankton**, tiny drifting living things, thrives there.`,
          t`Plankton feeds fish, so the shelves hold the world's richest fishing grounds.`,
          t`Examples are the **Grand Banks** off Newfoundland and the **Dogger Bank** in the North Sea; a **bank** is a shallow part of the shelf.`,
          t`Thick sediments laid down on the shelves over a long time have become oil and natural gas.`,
          t`**Mumbai High**, an oil field in the Arabian Sea off Mumbai, lies on the continental shelf.`,
          t`Shelves also give sand, gravel and other minerals, mined close to the shore.`,
        ],
      },
      {
        title: "Slope, rise and deep-sea plain",
        points: [
          t`The **continental slope** joins the shelf to the ocean basin, at a gradient of 2° to 5°.`,
          t`Its depth runs from about 200 m to 3,000 m or more.`,
          t`Submarine canyons cut into the slope, and in places trenches lie at its foot.`,
          t`The **continental rise** is a gentle apron of sediment at the foot of the slope.`,
          t`**Deep-sea plains** are the flattest and smoothest regions in the world, 3,000 to 6,000 m down.`,
          t`Fine clay and silt cover them, and they make up most of the ocean floor.`,
        ],
      },
      {
        title: "Trenches: the deepest parts",
        points: [
          t`**Oceanic deeps** or **trenches** are narrow, steep-sided basins, the deepest parts of the oceans.`,
          t`They are some 3 to 5 km deeper than the ocean floor around them.`,
          t`They lie at the foot of continental slopes and along island arcs, not along mid-ocean ridges.`,
          t`Active volcanoes and strong earthquakes go with them, so they matter in the study of plate movements.`,
          t`Most of the known deeps are in the Pacific Ocean.`,
          t`The **Mariana Trench**, in the western Pacific, holds the **Challenger Deep**, about 11 km down.`,
        ],
      },
      {
        title: "Ridges, seamounts and guyots",
        points: [
          t`A **mid-ocean ridge** is two chains of mountains with a large depression, a rift, between them.`,
          t`Its peaks rise up to about 2,500 m, and some reach above the sea, like Iceland on the Mid-Atlantic Ridge.`,
          t`A **seamount** is a volcanic mountain with a pointed summit that does not reach the surface.`,
          t`The Emperor seamounts in the Pacific are an extension of the Hawaiian Islands.`,
          t`A **guyot** is a flat-topped seamount that has slowly sunk.`,
          t`The Hawaiian Islands rose over a **hot spot**, a plume of hot rock under the Pacific plate, not on a ridge.`,
        ],
        figure: seamountsFigure,
      },
      {
        title: "Canyons and atolls",
        points: [
          t`**Submarine canyons** are deep valleys cut across the shelf and slope, some as big as the Grand Canyon.`,
          t`Many start off the mouths of large rivers; the **Hudson Canyon** is the best known.`,
          t`Canyons are carved by erosion, not built by volcanoes.`,
          t`So ridges, seamounts and guyots are volcanic, but submarine canyons are not.`,
          t`An **atoll** is a low coral island or reef in a tropical ocean, ringing a central lagoon.`,
        ],
      },
      {
        title: "Waves: energy, not water",
        points: [
          t`A **wave** is energy moving across the ocean surface, not the water itself.`,
          t`As a wave passes, each bit of water goes round a small circle.`,
          t`A floating ball goes up and forward as a crest comes, then down and back as it passes.`,
          t`The circles shrink with depth, so the deep water hardly moves under the waves.`,
          t`Ocean currents carry water from place to place; waves carry only energy.`,
          t`A wave gives up its energy when it breaks on the shore.`,
        ],
        figure: orbitFigure,
      },
      {
        title: "Parts of a wave",
        points: [
          t`The **crest** is a wave's highest point; the **trough** is its lowest.`,
          t`**Wave height** is the vertical distance from the bottom of a trough to the top of a crest.`,
          t`**Wave amplitude** is half the wave height: from the still-water level up to a crest.`,
          t`**Wavelength** is the horizontal distance between two successive crests.`,
          t`**Wave period** is the time between two successive crests passing a fixed point.`,
          t`**Wave frequency** is the number of waves passing a point in one second; wave speed is measured in knots.`,
        ],
        figure: waveFigure,
      },
      {
        title: "How waves form and break",
        points: [
          t`Most waves are raised by the wind; **tides**, the sea's daily rise and fall, come from the Moon's and Sun's pull.`,
          t`A light breeze makes ripples; as the wind gets stronger, they grow into waves with white caps.`,
          t`Wave height depends on the wind's strength, how long it blows, and the **fetch**, the stretch of sea it blows across.`,
          t`Waves can travel thousands of kilometres; steep waves are young, while slow, steady waves come from far away.`,
          t`Near the shore, friction with the sea floor slows a wave; it steepens and breaks as surf.`,
          t`A **tsunami** is set off by an undersea earthquake, volcano or landslide, not by wind; low at sea, it rises high at the coast.`,
        ],
      },
    ],
    worked: {
      prompt: t`A float rides the waves far out at sea. Its highest point is 1.2 m above its lowest point. The crests are 25 m apart, and one passes the float every 4 seconds. Find the wave height, amplitude, wavelength and period.`,
      steps: [
        t`The float rises from a trough to a crest, so the wave height is 1.2 m.`,
        t`The amplitude is half the wave height: $1.2 \div 2 = 0.6$ m.`,
        t`The wavelength is the horizontal distance between two successive crests: 25 m.`,
        t`The period is the time between two successive crests passing a fixed point: 4 seconds.`,
      ],
      answer: t`Wave height 1.2 m, amplitude 0.6 m, wavelength 25 m, period 4 seconds.`,
    },
    visualSpec: t`Drag a marker from the coast across the ocean and watch the depth read-out pass the shelf, slope, rise, abyssal plain, a ridge and a trench; then watch a floating ball ride a passing wave round its circle.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Thinks the ocean is deepest in its middle, far from land, and takes the mid-ocean ridge for a deep trough, so puts the trenches along the ridges.",
      remediation: "A mid-ocean ridge is a chain of undersea mountains. The deepest parts, the trenches, lie near the edges of the oceans: at the foot of continental slopes and along island arcs.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Thinks the abyssal (deep-sea) plain is the deepest part of the ocean floor, as its name suggests.",
      remediation: "Deep-sea plains lie about 3 to 6 km down and make up most of the floor, but trenches go some 3 to 5 km deeper still: trenches are the deepest parts.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Mixes up the continental shelf and the continental slope: takes the shelf for the steep part, or the slope for the shallow, gentle edge.",
      remediation: "The shelf is the shallow, gentle edge of a continent, with an average slope of 1° or less. At the shelf break the steeper continental slope, 2° to 5°, falls to the deep floor.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks the deep open ocean holds more fish than the continental shelf, since it holds far more water.",
      remediation: "Sunlight reaches the shallow floor of the shelf, so plankton thrives and feeds fish. The richest fishing grounds, such as the Grand Banks and the Dogger Bank, lie on shelves.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks the continental shelf is about the same width, some 80 km, along every coast.",
      remediation: "About 80 km is only the average. The shelf is almost absent off Chile and western Sumatra, while the Siberian shelf stretches about 1,500 km.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Confuses submarine canyons with trenches: takes a canyon for a deep trench of the ocean floor, or puts the deepest places in canyons.",
      remediation: "A submarine canyon is a valley cut by erosion across the shelf and slope, often off a big river's mouth, like the Hudson Canyon. Trenches are narrow basins along island arcs and at the foot of slopes, and far deeper.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks the water travels along with a wave across the ocean, so wave speed is how fast the water flows.",
      remediation: "A wave carries energy, not water. Each bit of water goes round a small circle and ends up nearly where it started; ocean currents, not waves, carry water from place to place.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Measures wave height from the still-water level up to the crest.",
      remediation: "That is the amplitude, half the wave height. Wave height runs from the bottom of a trough to the top of a crest.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Confuses waves with tides: thinks the Moon's pull raises ordinary waves, that a crest is the high water of high tide, or that a tsunami is a very high tide.",
      remediation: "Tides, the sea's slow daily rise and fall, come from the pull of the Moon and the Sun. Most waves are raised by the wind, and a tsunami by an undersea earthquake, volcano or landslide.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks every sea wave is raised by the wind, tsunamis included.",
      remediation: "Most waves are raised by the wind, but a tsunami is set off when an undersea earthquake suddenly shifts the sea floor, or by an undersea volcano or landslide.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/2017 Sep c18ce16c" },
      stem: t`The Challenger Deep, about 11 km below sea level, is the deepest known point of the oceans. Where does it lie?`,
      verify: { kind: "value", inputs: {  }, params: { q: "deep" } },
      options: [
        { key: "A", text: t`On the Mid-Atlantic Ridge, in the middle of the Atlantic Ocean`, correct: false, misconceptionId: "C01-M1", value: "mid_atlantic_ridge" },
        { key: "B", text: t`In the Mariana Trench, in the western Pacific Ocean`, correct: true, value: "mariana_west_pacific" },
        { key: "C", text: t`On the abyssal plain in the middle of the Indian Ocean`, correct: false, misconceptionId: "C01-M2", value: "indian_abyssal_plain" },
        { key: "D", text: t`In the Hudson Canyon, off the Atlantic coast of North America`, correct: false, misconceptionId: "C01-M6", value: "hudson_canyon" },
      ],
      solution: {
        steps: [
          t`The deepest parts of the oceans are trenches, not ridges, plains or canyons.`,
          t`Trenches lie at the foot of continental slopes and along island arcs, near the edges of the oceans.`,
          t`The Challenger Deep is in the Mariana Trench, along the Mariana Islands in the western Pacific Ocean.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice c8d0caa8" },
      stem: t`Which one of the following statements about the continental shelf is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "shelf" } },
      options: [
        { key: "A", text: t`It is the steepest part of the ocean floor`, correct: false, misconceptionId: "C01-M3", value: "steepest_part" },
        { key: "B", text: t`It is about 80 km wide along every coast`, correct: false, misconceptionId: "C01-M5", value: "eighty_km_everywhere" },
        { key: "C", text: t`It holds fewer fish than the deep-sea plain beyond it`, correct: false, misconceptionId: "C01-M4", value: "fewer_fish" },
        { key: "D", text: t`Its thick sediments are a source of oil and natural gas`, correct: true, value: "sediments_oil_gas" },
      ],
      solution: {
        steps: [
          t`The shelf is the shallow, gentle edge of a continent; the steeper slope begins at the shelf break.`,
          t`Its width varies: about 80 km on average, almost nothing off Chile, about 1,500 km off Siberia.`,
          t`Sunlit and shallow, it holds the richest fishing grounds; its thick sediments have become oil and natural gas, as at Mumbai High.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice e8af0375" },
      stem: t`Which one of the following pairs of an ocean-floor feature and its description is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "minor" } },
      options: [
        { key: "A", text: t`Guyot: a sunken seamount with a flat top`, correct: true, value: "guyot_flat_top" },
        { key: "B", text: t`Mid-ocean ridge: the deepest trough in an ocean`, correct: false, misconceptionId: "C01-M1", value: "ridge_deepest_trough" },
        { key: "C", text: t`Submarine canyon: a deep trench along an island arc`, correct: false, misconceptionId: "C01-M6", value: "canyon_trench_arc" },
        { key: "D", text: t`Continental slope: the shallow, gentle edge of a continent`, correct: false, misconceptionId: "C01-M3", value: "slope_shallow_edge" },
      ],
      solution: {
        steps: [
          t`A guyot is a seamount with a flat top, which has slowly sunk.`,
          t`A mid-ocean ridge is a chain of undersea mountains, and a submarine canyon is a valley cut across the shelf and slope.`,
          t`The shallow, gentle edge of a continent is the shelf; the continental slope is the steep part beyond it.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/2025 Sep 163f0e89" },
      stem: t`Which one of the following statements about ocean waves is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "waves" } },
      options: [
        { key: "A", text: t`A wave's water travels with it all the way to a distant shore`, correct: false, misconceptionId: "C01-M7", value: "water_travels_ashore" },
        { key: "B", text: t`Most waves in the open ocean are raised by the Moon's pull`, correct: false, misconceptionId: "C01-M9", value: "moon_raises_waves" },
        { key: "C", text: t`A wave's energy moves on, while its water goes round in small circles`, correct: true, value: "energy_moves_water_circles" },
        { key: "D", text: t`Every wave in the sea, tsunamis included, is raised by the wind`, correct: false, misconceptionId: "C01-M10", value: "every_wave_wind" },
      ],
      solution: {
        steps: [
          t`A wave carries energy, not water: each bit of water goes round a small circle and comes back.`,
          t`Most waves are raised by the wind; the Moon's pull raises the tides.`,
          t`Tsunamis are the exception to the wind: undersea earthquakes, volcanoes or landslides set them off.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs of a wave term and its meaning is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "terms" } },
      options: [
        { key: "A", text: t`Wave crest: the high water the Moon raises at high tide`, correct: false, misconceptionId: "C01-M9", value: "crest_high_tide" },
        { key: "B", text: t`Wavelength: the horizontal distance between two successive crests`, correct: true, value: "wavelength_crest_to_crest" },
        { key: "C", text: t`Wave height: the rise of a crest above the still-water level`, correct: false, misconceptionId: "C01-M8", value: "height_above_still_water" },
        { key: "D", text: t`Wave speed: how fast the water itself flows forward`, correct: false, misconceptionId: "C01-M7", value: "speed_water_flow" },
      ],
      solution: {
        steps: [
          t`Wavelength is the horizontal distance between two successive crests.`,
          t`The rise of a crest above the still-water level is the amplitude, half the wave height.`,
          t`Wave speed is how fast the wave moves through the water, and a crest is a wave's highest point, not a tide.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice a6bf54b9" },
      stem: t`Which one of the following statements about tsunamis is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "tsunami" } },
      options: [
        { key: "A", text: t`They are low in the open ocean but grow much higher near the coast`, correct: true, value: "low_at_sea_high_at_coast" },
        { key: "B", text: t`Their water flows all the way from where they start to a distant shore`, correct: false, misconceptionId: "C01-M7", value: "tsunami_water_crosses" },
        { key: "C", text: t`They are unusually high tides, raised by the pull of the Moon`, correct: false, misconceptionId: "C01-M9", value: "tsunami_high_tide" },
        { key: "D", text: t`They are raised by strong winds blowing over the sea for days`, correct: false, misconceptionId: "C01-M10", value: "tsunami_wind" },
      ],
      solution: {
        steps: [
          t`A tsunami is set off by an undersea earthquake, volcano or landslide, not by wind or tides.`,
          t`In the open ocean it is low, often less than a metre high, with a very long wavelength.`,
          t`Near the coast, in shallow water, it slows and grows much higher; its water does not travel across the ocean.`,
        ],
      },
    },
  ],
};
