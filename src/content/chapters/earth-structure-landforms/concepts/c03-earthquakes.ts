import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/**
 * A block of the crust in section: a fault, the focus on it deep below the surface, the epicentre directly above, and rings of seismic waves.
 * Step n appears with point n of "Focus and epicentre".
 */
const focusEpicentre: Figure = {
  alt: "A block of the crust in section. A fault cuts down through the rock; the focus is a point on the fault deep below the surface, and the epicentre is the point on the surface directly above it, joined to it by a dashed line. Rings of seismic waves spread out from the focus.",
  axes: "none",
  view: { x: [-1.6, 1.6], y: [-2.3, 0.45] },
  elements: [
    { kind: "region", within: [{ kind: "halfPlane", through: [[1, 0], [-1, 0]] }], tone: "muted", step: 1 },
    { kind: "segment", from: [-1.6, 0], to: [1.6, 0], tone: "muted", step: 1 },
    { kind: "label", at: [-1.55, 0.02], label: "Surface", labelAt: "ne", tone: "muted", step: 1 },
    { kind: "segment", from: [-0.51, -2.25], to: [0.7, 0], step: 1 },
    { kind: "label", at: [0.62, -0.22], label: "Fault", labelAt: "e", step: 1 },
    { kind: "point", at: [0, -1.3], label: "Focus", labelAt: "se", step: 2 },
    { kind: "segment", from: [0, -1.3], to: [0, 0], dashed: true, tone: "muted", step: 3 },
    { kind: "point", at: [0, 0], label: "Epicentre", labelAt: "n", step: 3 },
    { kind: "circle", centre: [0, -1.3], r: 0.6, dashed: true, step: 4 },
    { kind: "circle", centre: [0, -1.3], r: 1, dashed: true, step: 4 },
    { kind: "label", at: [-0.574, -0.481], label: "Waves", labelAt: "nw", step: 4 },
  ],
};

/**
 * How P and S waves move rock particles: to and fro along the direction of travel, or up and down at right angles to it.
 * Step n appears with point n of "Body waves: P and S".
 */
const particleMotion: Figure = {
  alt: "An arrow shows the direction a wave travels, to the right. In a P wave a particle moves to and fro along that direction; in an S wave it moves up and down, at right angles to it.",
  axes: "none",
  view: { x: [-1.7, 1.9], y: [-0.7, 1.75] },
  elements: [
    { kind: "vector", from: [-1, 1.4], to: [1.2, 1.4], tone: "muted", step: 3 },
    { kind: "label", at: [0.1, 1.42], label: "Wave travels", labelAt: "n", tone: "muted", step: 3 },
    { kind: "label", at: [-1.65, 0.8], label: "P wave", labelAt: "e", step: 3 },
    { kind: "point", at: [0.1, 0.8], step: 3 },
    { kind: "vector", from: [0.1, 0.8], to: [0.55, 0.8], step: 3 },
    { kind: "vector", from: [0.1, 0.8], to: [-0.35, 0.8], step: 3 },
    { kind: "label", at: [0.6, 0.8], label: "to and fro", labelAt: "e", step: 3 },
    { kind: "label", at: [-1.65, 0], label: "S wave", labelAt: "e", tone: "good", step: 6 },
    { kind: "point", at: [0.1, 0], tone: "good", step: 6 },
    { kind: "vector", from: [0.1, 0], to: [0.1, 0.45], tone: "good", step: 6 },
    { kind: "vector", from: [0.1, 0], to: [0.1, -0.45], tone: "good", step: 6 },
    { kind: "label", at: [0.2, 0], label: "up and down", labelAt: "e", tone: "good", step: 6 },
  ],
};

/**
 * A seismogram: small P wiggles first, larger S wiggles next, the largest surface waves last. Step n appears with point n
 * of "Surface waves and the seismograph".
 */
const seismogram: Figure = {
  alt: "A seismogram: a line drawn against time. It is flat until the P waves arrive as small wiggles, then the S waves as larger ones, and last the surface waves as the largest swings.",
  axes: "none",
  view: { x: [-1.75, 1.75], y: [-0.95, 0.95] },
  elements: [
    { kind: "curve", points: [[-1.6, 0], [-1.588, 0], [-1.575, 0], [-1.562, 0], [-1.55, 0], [-1.538, 0], [-1.525, 0], [-1.513, 0], [-1.5, 0], [-1.488, 0], [-1.475, 0], [-1.463, 0], [-1.45, 0], [-1.438, 0], [-1.425, 0], [-1.413, 0], [-1.4, 0], [-1.388, 0], [-1.375, 0], [-1.363, 0], [-1.35, 0], [-1.338, 0], [-1.325, 0], [-1.312, 0], [-1.3, 0], [-1.288, 0], [-1.275, 0], [-1.263, 0], [-1.25, 0], [-1.238, 0], [-1.225, 0], [-1.213, 0], [-1.2, 0], [-1.188, 0], [-1.175, 0], [-1.163, 0], [-1.15, 0], [-1.138, 0], [-1.125, 0], [-1.113, 0], [-1.1, 0], [-1.087, 0], [-1.075, 0], [-1.062, 0], [-1.05, 0], [-1.038, 0], [-1.025, 0], [-1.013, 0], [-1, 0], [-0.988, 0.017], [-0.975, 0.047], [-0.963, 0.048], [-0.95, 0], [-0.938, -0.073], [-0.925, -0.099], [-0.913, -0.068], [-0.9, 0], [-0.888, 0.064], [-0.875, 0.088], [-0.863, 0.06], [-0.85, 0], [-0.838, -0.057], [-0.825, -0.077], [-0.812, -0.053], [-0.8, 0], [-0.788, 0.05], [-0.775, 0.068], [-0.763, 0.047], [-0.75, 0], [-0.738, -0.044], [-0.725, -0.06], [-0.713, -0.041], [-0.7, 0], [-0.688, 0.039], [-0.675, 0.053], [-0.663, 0.036], [-0.65, 0], [-0.638, -0.034], [-0.625, -0.047], [-0.613, -0.032], [-0.6, 0], [-0.588, 0.03], [-0.575, 0.041], [-0.562, 0.028], [-0.55, 0], [-0.538, -0.027], [-0.525, -0.037], [-0.512, -0.025], [-0.5, 0], [-0.488, 0.024], [-0.475, 0.032], [-0.463, 0.022], [-0.45, 0], [-0.438, -0.021], [-0.425, -0.029], [-0.413, -0.02], [-0.4, 0], [-0.387, 0.018], [-0.375, 0.025], [-0.363, 0.017], [-0.35, 0], [-0.337, -0.016], [-0.325, -0.022], [-0.312, -0.015], [-0.3, 0], [-0.288, 0.052], [-0.275, 0.123], [-0.262, 0.12], [-0.25, 0], [-0.238, -0.175], [-0.225, -0.241], [-0.212, -0.166], [-0.2, 0], [-0.188, 0.158], [-0.175, 0.218], [-0.163, 0.15], [-0.15, 0], [-0.137, -0.143], [-0.125, -0.197], [-0.113, -0.136], [-0.1, 0], [-0.087, 0.129], [-0.075, 0.178], [-0.062, 0.122], [-0.05, 0], [-0.038, -0.116], [-0.025, -0.16], [-0.012, -0.111], [0, 0], [0.012, 0.105], [0.025, 0.145], [0.038, 0.1], [0.05, 0], [0.062, -0.095], [0.075, -0.131], [0.087, -0.09], [0.1, 0], [0.113, 0.086], [0.125, 0.118], [0.137, 0.082], [0.15, 0], [0.163, -0.078], [0.175, -0.107], [0.188, -0.074], [0.2, 0], [0.212, 0.07], [0.225, 0.097], [0.238, 0.067], [0.25, 0], [0.262, -0.063], [0.275, -0.087], [0.288, -0.06], [0.3, 0], [0.312, 0.057], [0.325, 0.079], [0.337, 0.054], [0.35, 0], [0.363, -0.052], [0.375, -0.071], [0.387, -0.049], [0.4, 0], [0.413, 0.047], [0.425, 0.064], [0.438, 0.044], [0.45, 0], [0.462, 0.001], [0.475, 0.099], [0.487, 0.263], [0.5, 0.432], [0.513, 0.51], [0.525, 0.408], [0.538, 0.226], [0.55, 0], [0.562, -0.218], [0.575, -0.382], [0.587, -0.464], [0.6, -0.459], [0.612, -0.387], [0.625, -0.272], [0.638, -0.138], [0.65, 0], [0.663, 0.135], [0.675, 0.258], [0.688, 0.355], [0.7, 0.407], [0.712, 0.396], [0.725, 0.315], [0.737, 0.173], [0.75, 0], [0.763, -0.168], [0.775, -0.295], [0.788, -0.361], [0.8, -0.361], [0.812, -0.308], [0.825, -0.219], [0.837, -0.112], [0.85, 0], [0.863, 0.11], [0.875, 0.208], [0.888, 0.283], [0.9, 0.321], [0.913, 0.309], [0.925, 0.243], [0.938, 0.133], [0.95, 0], [0.962, -0.129], [0.975, -0.228], [0.988, -0.281], [1, -0.284], [1.013, -0.245], [1.025, -0.176], [1.038, -0.091], [1.05, 0], [1.062, 0.088], [1.075, 0.166], [1.087, 0.225], [1.1, 0.252], [1.113, 0.241], [1.125, 0.189], [1.138, 0.103], [1.15, 0], [1.163, -0.1], [1.175, -0.177], [1.188, -0.219], [1.2, -0.224], [1.212, -0.194], [1.225, -0.141], [1.238, -0.073], [1.25, 0], [1.263, 0.071], [1.275, 0.133], [1.288, 0.178], [1.3, 0.198], [1.312, 0.188], [1.325, 0.147], [1.337, 0.08], [1.35, 0], [1.363, -0.077], [1.375, -0.138], [1.388, -0.171], [1.4, -0.176], [1.413, -0.154], [1.425, -0.112], [1.438, -0.058], [1.45, 0], [1.462, 0.057], [1.475, 0.106], [1.488, 0.141], [1.5, 0.156], [1.513, 0.147], [1.525, 0.114], [1.538, 0.062], [1.55, 0], [1.562, -0.06], [1.575, -0.107], [1.587, -0.134], [1.6, -0.138]], step: 4 },
    { kind: "vector", from: [-1.6, -0.8], to: [1.6, -0.8], tone: "muted", step: 4 },
    { kind: "label", at: [1.55, -0.8], label: "time", labelAt: "nw", tone: "muted", step: 4 },
    { kind: "label", at: [-0.88, 0.14], label: "P", labelAt: "n", step: 5 },
    { kind: "label", at: [-0.18, 0.27], label: "S", labelAt: "n", step: 5 },
    { kind: "label", at: [0.62, 0.62], label: "Surface waves", labelAt: "n", step: 5 },
  ],
};

/**
 * The Earth in section with the epicentre at the top, after NCERT Class 11 "Fundamentals of Physical Geography" and Balbharati Std XI
 * Geography Fig. 1.10. Core radius roughly to scale. Angles are measured at the centre from the epicentre: a point
 * theta degrees away sits at 90 - theta on the right and 90 + theta on the left. Step n appears with point n of "The shadow zones".
 */
const shadowZones: Figure = {
  alt: "The Earth in section with the epicentre at the top. Within about 105 degrees of the epicentre, on either side, both P and S waves arrive. Between about 105 and 145 degrees lies a band on each side where no direct waves arrive: the shadow zone. Beyond about 145 degrees, on the far side, P waves arrive after crossing the core, but no S waves. The core sits in the middle: a liquid outer core around a solid inner core.",
  axes: "none",
  view: { x: [-1.75, 1.75], y: [-1.35, 1.3] },
  elements: [
    { kind: "region", within: [{ kind: "sector", centre: [0, 0], from: -15, to: 90 }, { kind: "disc", centre: [0, 0], r: 1 }, { kind: "outsideDisc", centre: [0, 0], r: 0.58 }], tone: "good", step: 1 },
    { kind: "region", within: [{ kind: "sector", centre: [0, 0], from: 90, to: 195 }, { kind: "disc", centre: [0, 0], r: 1 }, { kind: "outsideDisc", centre: [0, 0], r: 0.58 }], tone: "good", step: 1 },
    { kind: "circle", centre: [0, 0], r: 1, step: 1 },
    { kind: "segment", from: [0, 1], to: [0.819, 0.574], tone: "muted", step: 1 },
    { kind: "segment", from: [0, 1], to: [-0.819, 0.574], tone: "muted", step: 1 },
    { kind: "segment", from: [0, 1], to: [0.966, -0.259], tone: "muted", step: 1 },
    { kind: "segment", from: [0, 1], to: [-0.966, -0.259], tone: "muted", step: 1 },
    { kind: "segment", from: [0.889, -0.238], to: [1.082, -0.29], step: 1 },
    { kind: "segment", from: [-0.889, -0.238], to: [-1.082, -0.29], step: 1 },
    { kind: "point", at: [0, 1], label: "Epicentre", labelAt: "n", step: 1 },
    { kind: "label", at: [0.935, 0.54], label: "P and S", labelAt: "ne", tone: "good", step: 1 },
    { kind: "label", at: [-1.082, -0.29], label: "105°", labelAt: "w", step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 0.58 }, { kind: "outsideDisc", centre: [0, 0], r: 0.2 }], tone: "muted", step: 2 },
    { kind: "circle", centre: [0, 0], r: 0.58, step: 2 },
    { kind: "circle", centre: [0, 0], r: 0.2, step: 2 },
    { kind: "label", at: [0, 0.2], label: "Outer core", labelAt: "n", step: 2 },
    { kind: "label", at: [0, 0.11], label: "Inner core", labelAt: "s", step: 2 },
    { kind: "region", within: [{ kind: "sector", centre: [0, 0], from: -55, to: -15 }, { kind: "disc", centre: [0, 0], r: 1 }, { kind: "outsideDisc", centre: [0, 0], r: 0.58 }], tone: "bad", step: 3 },
    { kind: "region", within: [{ kind: "sector", centre: [0, 0], from: 195, to: 235 }, { kind: "disc", centre: [0, 0], r: 1 }, { kind: "outsideDisc", centre: [0, 0], r: 0.58 }], tone: "bad", step: 3 },
    { kind: "segment", from: [0.528, -0.754], to: [0.642, -0.917], step: 3 },
    { kind: "segment", from: [-0.528, -0.754], to: [-0.642, -0.917], step: 3 },
    { kind: "label", at: [0.868, -0.608], label: "Shadow", labelAt: "e", tone: "bad", step: 3 },
    { kind: "label", at: [-0.868, -0.608], label: "Shadow", labelAt: "w", tone: "bad", step: 3 },
    { kind: "label", at: [-0.642, -0.917], label: "145°", labelAt: "sw", step: 3 },
    { kind: "region", within: [{ kind: "sector", centre: [0, 0], from: 235, to: 305 }, { kind: "disc", centre: [0, 0], r: 1 }, { kind: "outsideDisc", centre: [0, 0], r: 0.58 }], tone: "accent", step: 4 },
    { kind: "label", at: [0, -1.02], label: "P only", labelAt: "s", step: 4 },
  ],
};

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`When a strong earthquake strikes, seismographs all over the world record its waves. Yet in a band well round the far side of the Earth, between about 105° and 145° from the earthquake, stations pick up no direct waves at all. What makes this silent band?`,
    reveal: t`The Earth's core. Its liquid outer part stops S waves completely and bends P waves away, so that band gets neither. And S waves arrive nowhere beyond about 105°: that is how we know the outer core is liquid.`,
  },
  explanation: {
    intuition: [
      t`An **earthquake** is a sudden shaking of the ground.`,
      t`Rocks under stress bend slowly, then suddenly snap and slip, like a stick bent until it breaks.`,
      t`The energy released spreads out as waves, like ripples from a stone dropped in a pond.`,
      t`Some waves travel through the inside of the Earth; others run along its surface.`,
      t`Instruments called **seismographs** record these waves all over the world.`,
      t`Where the waves fail to arrive tells us that part of the Earth's core is liquid.`,
    ],
    formal: [
      {
        title: "Focus and epicentre",
        points: [
          t`An earthquake begins when rocks under stress suddenly slip along a **fault**, a break in the rocks of the crust.`,
          t`The point inside the Earth where the energy is released is the **focus**, also called the **hypocentre**.`,
          t`The **epicentre** is the point on the surface directly above the focus.`,
          t`The energy spreads from the focus in all directions as **seismic waves** (earthquake waves).`,
          t`The epicentre feels the waves first; the shaking is usually strongest there and weakens with distance.`,
          t`A shallow focus usually does more damage than a deep one, as its energy is released nearer the surface.`,
        ],
        figure: focusEpicentre,
      },
      {
        title: "Body waves: P and S",
        points: [
          t`**Body waves** start at the focus and travel through the inside of the Earth; they are of two kinds.`,
          t`**P waves** (primary waves) are the fastest, so they are the first to reach a seismograph.`,
          t`In P waves, rock particles move to and fro along the wave's path, as in a sound wave.`,
          t`P waves pass through solids, liquids and gases.`,
          t`**S waves** (secondary waves) are slower, so they arrive after the P waves.`,
          t`In S waves, particles move up and down, at right angles to the path; S waves pass only through solids.`,
        ],
        figure: particleMotion,
      },
      {
        title: "Surface waves and the seismograph",
        points: [
          t`When body waves reach the rocks at the surface, they set off **surface waves**, which travel along the surface.`,
          t`Surface waves are the slowest, so they arrive last, but they are the most destructive.`,
          t`They shake and shift the ground, so buildings crack and collapse.`,
          t`A **seismograph** records earthquake waves; its record is called a **seismogram**.`,
          t`A seismogram shows the P waves first, then the S waves, then the large surface waves.`,
          t`The gap between the P and S arrivals grows with distance, so records from three stations locate the epicentre.`,
        ],
        figure: seismogram,
      },
      {
        title: "The shadow zones",
        points: [
          t`Distance round the Earth is measured as an angle at its centre; within about 105° of the epicentre, both P and S waves arrive.`,
          t`S waves cannot cross the liquid outer core, so no S waves arrive anywhere beyond about 105°.`,
          t`P waves bend as they pass into and out of the core, so none reach a band from about 105° to 145°.`,
          t`Beyond about 145°, P waves arrive again after crossing the core; S waves still do not.`,
          t`So the band from about 105° to 145° is a **shadow zone** for both waves; the S-wave shadow zone is much larger.`,
          t`The S-wave shadow zone shows that the outer core is liquid. (Balbharati gives 140° for the band's outer edge; NCERT gives 145°.)`,
        ],
        figure: shadowZones,
      },
      {
        title: "Magnitude and intensity",
        points: [
          t`**Magnitude** is the energy an earthquake releases, measured on the **Richter scale** (Charles F. Richter, 1935).`,
          t`The Richter scale is **logarithmic**: each step of 1 means 10 times the wave's size on a seismograph.`,
          t`In energy, each step of 1 means about 32 times more, so two steps mean about 1,000 times more.`,
          t`**Intensity** is the shaking and damage at a place, judged from what people see and feel.`,
          t`Intensity is rated on the **Mercalli scale**, from I (not felt) to XII (total destruction).`,
          t`An earthquake has one magnitude, but its intensity varies from place to place; an **isoseismal line** joins places of equal intensity.`,
        ],
      },
      {
        title: "Kinds of earthquakes",
        points: [
          t`**Tectonic** earthquakes, caused by rocks sliding along a fault, are the most common kind.`,
          t`**Volcanic** earthquakes, a special class of tectonic ones, are confined to areas of active volcanoes.`,
          t`**Collapse** earthquakes are small tremors set off when the roofs of underground mines cave in.`,
          t`**Explosion** earthquakes are shaking caused by chemical or nuclear explosions.`,
          t`**Reservoir-induced** earthquakes occur near large reservoirs behind dams; Koyna in Maharashtra (1967) is a well-known case.`,
          t`By depth of focus: shallow (up to about 70 km), intermediate (about 70 to 300 km) and deep (about 300 to 700 km).`,
        ],
      },
      {
        title: "Where earthquakes happen",
        points: [
          t`Most earthquakes occur along **plate boundaries**, where the Earth's plates meet.`,
          t`The **circum-Pacific belt**, the 'Ring of Fire' round the Pacific Ocean, has the most earthquakes.`,
          t`The **Alpine–Himalayan belt** runs through the Alps, Turkey and Iran to the Himalayas and beyond.`,
          t`Along the **mid-ocean ridges**, such as the Mid-Atlantic Ridge, earthquakes are frequent and mostly shallow.`,
          t`In India, the Himalayas, the Northeast and Kutch are among the most earthquake-prone areas; the Peninsula has fewer, but Latur was struck in 1993.`,
          t`A **tsunami** is a train of sea waves set off when an undersea earthquake shifts the sea floor; it rises high near coasts.`,
        ],
      },
    ],
    worked: {
      prompt: t`An earthquake is recorded at three seismograph stations: A, 60° from the epicentre; B, 120° away; and C, 170° away. Which body waves, P or S, does each record directly?`,
      steps: [
        t`Within about 105° of the epicentre, both P and S waves arrive: A, at 60°, records P and S waves.`,
        t`S waves cannot cross the liquid outer core, so none reach stations beyond about 105°: B and C get no S waves.`,
        t`The core bends P waves away from the band between about 105° and 145°: B, at 120°, gets no direct P waves either.`,
        t`Beyond about 145°, P waves arrive again after crossing the core: C, at 170°, records P waves only.`,
      ],
      answer: t`A: P and S waves. B: neither, as it lies in the shadow zone. C: P waves only.`,
    },
    visualSpec: t`A cut-away Earth with a draggable epicentre: move it and watch the P and S rays bend at the core and the shadow zones move round the surface.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Swaps the focus and the epicentre: thinks the focus is the point on the surface, where the shaking is strongest, and the epicentre lies underground.",
      remediation: "The focus (hypocentre) is the point inside the Earth where the energy is released. The epicentre is the point on the surface directly above it.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks S waves, like P waves, pass through liquids, so they would cross the liquid outer core and leave no shadow zone of their own.",
      remediation: "S waves travel only through solids. They cannot cross the liquid outer core, so no S waves arrive anywhere beyond about 105° from the epicentre.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Swaps how P and S waves move rock: thinks P waves shake particles at right angles to their path and S waves push them to and fro.",
      remediation: "P waves move particles to and fro along their path, as sound waves do. S waves move them up and down, at right angles to their path.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks the surface waves, being the most destructive, are also the fastest, so they reach a seismograph or the epicentre first.",
      remediation: "P waves are the fastest and arrive first, then the S waves. Surface waves are the slowest and arrive last, though they do the most damage.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Swaps the two shadow zones: thinks the S-wave shadow zone is only the band from about 105° to 145°, and that P waves are missing everywhere beyond 105°.",
      remediation: "It is the other way round. P waves miss only the band from about 105° to 145° and arrive again beyond it. S waves miss everything beyond 105°, so their shadow zone is much larger.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Thinks the core stops P waves as well as S waves, so no direct wave arrives anywhere beyond about 105° and the two shadow zones are the same.",
      remediation: "P waves do cross the core: they bend as they pass through it and reach the surface again beyond about 145°. Only S waves are stopped, by the liquid outer core.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Treats magnitude and intensity as one thing: thinks the intensity is a single value for the whole earthquake, set by its magnitude, and that a seismograph measures it.",
      remediation: "Magnitude is the energy released: one value per earthquake, on the Richter scale. Intensity is the shaking and damage at a place, judged from what is seen, on the Mercalli scale; it changes from place to place.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Reads the Richter scale as an ordinary, even scale: thinks a magnitude 7 is only 7/5 as strong as a 5, and a 6 only slightly stronger than a 5.",
      remediation: "The Richter scale is logarithmic. Each step of 1 means about 32 times more energy, so two steps mean about 1,000 times more.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Thinks a deep focus makes an earthquake more destructive at the surface.",
      remediation: "A shallow focus usually does more damage, because its energy is released close to the surface. Waves from a deep focus weaken on their long way up.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Uses the amplitude rule for energy: thinks each step of 1 on the Richter scale means 10 times the energy, so two steps mean 100 times.",
      remediation: "Each step of 1 means 10 times the wave's size on the seismograph, but about 32 times the energy. Two steps mean about 32 × 32, or about 1,000 times, the energy.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2024 Apr b19034de" },
      stem: t`Which one of the following statements about an earthquake is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "focus" } },
      options: [
        { key: "A", text: t`A deep-focus earthquake usually shakes the surface harder than a shallow one.`, correct: false, misconceptionId: "C03-M9", value: "deep_more_damage" },
        { key: "B", text: t`The epicentre lies on the Earth's surface, directly above the focus.`, correct: true, value: "epicentre_above_focus" },
        { key: "C", text: t`Surface waves are the fastest waves from the focus, so they reach the epicentre first.`, correct: false, misconceptionId: "C03-M4", value: "surface_waves_first" },
        { key: "D", text: t`The intensity of the shaking is the same at the epicentre and far from it.`, correct: false, misconceptionId: "C03-M7", value: "intensity_same" },
      ],
      solution: {
        steps: [
          t`The focus is the point inside the Earth where the energy is released; the epicentre is the point on the surface directly above it.`,
          t`P waves arrive first and surface waves last; shaking is usually strongest near the epicentre, and a shallow focus usually does more damage.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2022 Sep 990d7cec" },
      stem: t`Which one of the following statements is NOT correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "not_correct" } },
      options: [
        { key: "A", text: t`Surface waves are the last earthquake waves to reach a seismograph.`, correct: false, misconceptionId: "C03-M4", value: "surface_last" },
        { key: "B", text: t`P waves move rock particles to and fro along their path, as sound waves do.`, correct: false, misconceptionId: "C03-M3", value: "p_like_sound" },
        { key: "C", text: t`The focus of an earthquake lies inside the Earth, below its epicentre.`, correct: false, misconceptionId: "C03-M1", value: "focus_below" },
        { key: "D", text: t`S waves can pass through the liquid outer core, as P waves do.`, correct: true, value: "s_cross_core" },
      ],
      solution: {
        steps: [
          t`S waves travel only through solids, so they cannot cross the liquid outer core: that statement is not correct.`,
          t`The others are correct: surface waves arrive last, P waves move particles to and fro like sound, and the focus lies below the epicentre.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 39f35852" },
      stem: t`Which one of the following statements about earthquakes is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "general" } },
      options: [
        { key: "A", text: t`Most earthquakes are tectonic: rocks slip suddenly along a fault.`, correct: true, value: "tectonic_most" },
        { key: "B", text: t`The focus is the point on the surface where the shaking is strongest.`, correct: false, misconceptionId: "C03-M1", value: "focus_on_surface" },
        { key: "C", text: t`A seismograph measures an earthquake's intensity on the Mercalli scale.`, correct: false, misconceptionId: "C03-M7", value: "seismograph_intensity" },
        { key: "D", text: t`A magnitude 6 earthquake is only slightly stronger than a magnitude 5.`, correct: false, misconceptionId: "C03-M8", value: "six_slightly_more" },
      ],
      solution: {
        steps: [
          t`Tectonic earthquakes, from rocks slipping along a fault, are the most common kind.`,
          t`The focus lies inside the Earth, below the epicentre; intensity is judged from the damage seen, not measured by a seismograph.`,
          t`The Richter scale is logarithmic: a magnitude 6 releases about 32 times the energy of a 5.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2025 Sep 62199b79" },
      stem: t`Consider the following statements about the shadow zones of an earthquake: (1) The zone between about 105° and 145° from the epicentre is a shadow zone for both P waves and S waves. (2) The shadow zone of P waves is much larger than that of S waves. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "shadow" } },
      options: [
        { key: "A", text: t`Both 1 and 2`, correct: false, misconceptionId: "C03-M5", value: "both_true" },
        { key: "B", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C03-M6", value: "neither_true" },
        { key: "C", text: t`1 only`, correct: true, value: "one_only" },
        { key: "D", text: t`2 only`, correct: false, misconceptionId: "C03-M2", value: "two_only" },
      ],
      solution: {
        steps: [
          t`No direct P or S waves reach the band from about 105° to 145°, so (1) is correct.`,
          t`S waves are missing everywhere beyond 105°, P waves only in that band, so the S-wave shadow zone is the larger: (2) is wrong.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 4b3c1366" },
      stem: t`On the Richter scale, compared with an earthquake of magnitude 5, an earthquake of magnitude 7`,
      verify: { kind: "value", inputs: {  }, params: { q: "richter" } },
      options: [
        { key: "A", text: t`always does more damage, wherever it strikes`, correct: false, misconceptionId: "C03-M7", value: "always_more_damage" },
        { key: "B", text: t`releases about 1,000 times as much energy`, correct: true, value: "about_1000" },
        { key: "C", text: t`releases about 100 times as much energy`, correct: false, misconceptionId: "C03-M10", value: "about_100" },
        { key: "D", text: t`releases about 1.4 times as much energy`, correct: false, misconceptionId: "C03-M8", value: "about_1_4" },
      ],
      solution: {
        steps: [
          t`Each step of 1 on the Richter scale means about 32 times more energy.`,
          t`From 5 to 7 is two steps: about 32 × 32, or about 1,000 times the energy.`,
          t`Damage depends on the intensity at each place, so a magnitude 7 does not always do more damage.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2026 Sep a1318507" },
      stem: t`Seismographs located more than about 145° from an earthquake's epicentre record`,
      verify: { kind: "value", inputs: {  }, params: { q: "beyond145" } },
      options: [
        { key: "A", text: t`P waves, but no S waves`, correct: true, value: "p_not_s" },
        { key: "B", text: t`S waves, but no P waves`, correct: false, misconceptionId: "C03-M5", value: "s_not_p" },
        { key: "C", text: t`neither P waves nor S waves`, correct: false, misconceptionId: "C03-M6", value: "no_p_no_s" },
        { key: "D", text: t`both P waves and S waves`, correct: false, misconceptionId: "C03-M2", value: "p_and_s" },
      ],
      solution: {
        steps: [
          t`S waves cannot cross the liquid outer core, so none arrive beyond about 105°.`,
          t`P waves cross the core, bending as they go, and reach the surface again beyond about 145°.`,
          t`So these seismographs record P waves, but no S waves.`,
        ],
      },
    },
  ],
};
