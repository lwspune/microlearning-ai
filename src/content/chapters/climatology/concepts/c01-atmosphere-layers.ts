import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** Dry air by volume, as one bar split by share. */
const gasesFigure: Figure = {
  alt: "One bar split by volume: nitrogen about 78%, oxygen about 21%, and argon, carbon dioxide and other gases about 1%.",
  axes: "none",
  view: { x: [-2, 102], y: [4, 32] },
  elements: [
    { kind: "box", at: [39, 22], w: 78, h: 12, label: "N₂ 78%", step: 2 },
    { kind: "box", at: [88.5, 22], w: 21, h: 12, label: "O₂ 21%", step: 3 },
    { kind: "box", at: [99.5, 22], w: 1, h: 12, tone: "muted", step: 4 },
    { kind: "label", at: [100, 14], label: "Argon, CO₂, others: about 1%", labelAt: "sw", tone: "muted", step: 4 },
  ],
};

/** The atmosphere's layers from the ground up, not to scale (after NCERT Class 11 "Fundamentals of Physical Geography", "Composition and Structure of Atmosphere", the structure of the atmosphere figure). */
const layersFigure: Figure = {
  alt: "The atmosphere's layers from the ground up, not to scale: troposphere to about 13 km (tropopause), stratosphere with the ozone layer to about 50 km (stratopause), mesosphere to about 80 km (mesopause), thermosphere with the ionosphere from about 80 to 400 km, and the exosphere at the top.",
  axes: "none",
  view: { x: [0, 10], y: [0, 10.8] },
  elements: [
    { kind: "box", at: [2.6, 0.3], w: 4.8, h: 0.6, label: "Earth's surface", tone: "muted" },
    { kind: "box", at: [2.6, 1.5], w: 4.8, h: 1.8, label: "Troposphere", step: 1 },
    { kind: "label", at: [5.1, 2.4], label: "Tropopause 13 km", labelAt: "e", step: 2 },
    { kind: "box", at: [2.6, 3.7], w: 4.8, h: 2.6, step: 3 },
    { kind: "box", at: [2.6, 3.2], w: 3, h: 0.7, label: "Ozone layer", tone: "good", step: 3 },
    { kind: "label", at: [2.6, 4.15], label: "Stratosphere", labelAt: "n", step: 3 },
    { kind: "label", at: [5.1, 5], label: "Stratopause 50 km", labelAt: "e", step: 3 },
    { kind: "box", at: [2.6, 5.9], w: 4.8, h: 1.8, label: "Mesosphere", step: 4 },
    { kind: "label", at: [5.1, 6.8], label: "Mesopause 80 km", labelAt: "e", step: 4 },
    { kind: "box", at: [2.6, 7.9], w: 4.8, h: 2.2, label: "Thermosphere", step: 5 },
    { kind: "label", at: [5.1, 7.9], label: "Ionosphere 80–400 km", labelAt: "e", step: 5 },
    { kind: "box", at: [2.6, 9.8], w: 4.8, h: 1.6, label: "Exosphere", step: 6 },
  ],
};

/** The troposphere's thickness from pole to pole: 0.2 units a kilometre above the ground. */
const troposphereFigure: Figure = {
  alt: "A cross-section from the North Pole to the South Pole: the troposphere is about 8 km deep over each pole and about 18 km over the equator.",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.2] },
  elements: [
    { kind: "area", points: [[1.2, 0.6], [1.2, 2.2], [1.58, 2.51], [1.96, 2.82], [2.34, 3.11], [2.72, 3.38], [3.1, 3.61], [3.48, 3.82], [3.86, 3.98], [4.24, 4.1], [4.62, 4.18], [5, 4.2], [5.38, 4.18], [5.76, 4.1], [6.14, 3.98], [6.52, 3.82], [6.9, 3.61], [7.28, 3.38], [7.66, 3.11], [8.04, 2.82], [8.42, 2.51], [8.8, 2.2], [8.8, 0.6]], label: "Troposphere" },
    { kind: "label", at: [1.2, 0.6], label: "North Pole", labelAt: "s", tone: "muted" },
    { kind: "label", at: [5, 0.6], label: "Equator", labelAt: "s", tone: "muted" },
    { kind: "label", at: [8.8, 0.6], label: "South Pole", labelAt: "s", tone: "muted" },
    { kind: "label", at: [1.2, 2.2], label: "8 km", labelAt: "w", step: 1 },
    { kind: "label", at: [5, 4.2], label: "18 km", labelAt: "n", step: 1 },
    { kind: "label", at: [8.8, 2.2], label: "8 km", labelAt: "e", step: 1 },
  ],
};

/** How temperature changes with height: a schematic, with no scale on either axis. */
const temperatureFigure: Figure = {
  alt: "A schematic of temperature against height: it falls through the troposphere, stays nearly the same at the tropopause, rises through the stratosphere, falls through the mesosphere and rises again in the thermosphere.",
  axes: "none",
  view: { x: [0, 10], y: [0, 10] },
  elements: [
    { kind: "vector", from: [0.8, 0.4], to: [0.8, 9.7], label: "Height", labelAt: "e", tone: "muted" },
    { kind: "vector", from: [0.8, 0.4], to: [9.6, 0.4], label: "Warmer", labelAt: "nw", tone: "muted" },
    { kind: "segment", from: [0.8, 2.5], to: [9.6, 2.5], dashed: true, tone: "muted" },
    { kind: "segment", from: [0.8, 3.2], to: [9.6, 3.2], dashed: true, tone: "muted" },
    { kind: "segment", from: [0.8, 5.2], to: [9.6, 5.2], dashed: true, tone: "muted" },
    { kind: "segment", from: [0.8, 6.9], to: [9.6, 6.9], dashed: true, tone: "muted" },
    { kind: "segment", from: [6, 0.8], to: [3, 2.5], step: 1 },
    { kind: "label", at: [9.5, 1.5], label: "Troposphere", labelAt: "w", step: 1 },
    { kind: "segment", from: [3, 2.5], to: [3, 3.2], step: 2 },
    { kind: "label", at: [9.5, 2.85], label: "Tropopause", labelAt: "w", step: 2 },
    { kind: "segment", from: [3, 3.2], to: [5.6, 5.2], step: 3 },
    { kind: "label", at: [9.5, 4.2], label: "Stratosphere", labelAt: "w", step: 3 },
    { kind: "segment", from: [5.6, 5.2], to: [1.8, 6.9], step: 4 },
    { kind: "label", at: [9.5, 6.05], label: "Mesosphere", labelAt: "w", step: 4 },
    { kind: "segment", from: [1.8, 6.9], to: [8.6, 9.4], step: 5 },
    { kind: "label", at: [9.5, 8], label: "Thermosphere", labelAt: "w", step: 5 },
  ],
};

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Climb a high mountain and the air gets colder the higher you go. Yet in the stratosphere, above about 20 km, the air gets warmer as you rise. Why?`,
    reveal: t`The stratosphere holds the ozone layer, which absorbs the Sun's ultraviolet rays and heats the air around it. The atmosphere's layers are told apart by just this: how temperature changes with height in each.`,
  },
  explanation: {
    intuition: [
      t`The **atmosphere** is the blanket of air that gravity holds around the Earth.`,
      t`Air is a mixture of gases, with water vapour and dust particles in it.`,
      t`Air is densest near the ground and gets thinner as you go up.`,
      t`The atmosphere is divided into five layers by how temperature changes with height in each.`,
      t`Nearly all our weather happens in the lowest layer, the troposphere.`,
      t`Higher up, the ozone layer absorbs the Sun's harmful ultraviolet rays and shields life.`,
    ],
    formal: [
      {
        title: "The gases of the air",
        points: [
          t`**Dry air** is air without its water vapour; these shares are of dry air, by volume.`,
          t`**Nitrogen** is about 78% of dry air, the largest share.`,
          t`**Oxygen** is about 21%, the second largest; living things breathe it.`,
          t`**Argon**, an inert gas, is about 0.93%, the third largest.`,
          t`**Carbon dioxide** is only about 0.03 to 0.04%, far less than argon.`,
          t`Carbon dioxide lets sunlight in but absorbs heat given off by the ground: the **greenhouse effect**.`,
        ],
        figure: gasesFigure,
      },
      {
        title: "Water vapour, dust and ozone",
        points: [
          t`**Water vapour** is up to about 4% of the air over the warm, wet tropics, and under 1% over deserts and poles.`,
          t`It absorbs some sunlight and keeps in the Earth's heat, like a blanket.`,
          t`**Dust particles**, such as sea salt, fine soil, smoke and pollen, stay mostly in the lower layers.`,
          t`Water vapour condenses on specks of dust and salt, called **hygroscopic nuclei**, to form clouds.`,
          t`**Ozone** is a form of oxygen, found mostly between 10 and 50 km up; it absorbs ultraviolet rays.`,
          t`Even in the ozone layer, ozone is only a few parts in a million of the air.`,
        ],
      },
      {
        title: "Five layers, from the ground up",
        points: [
          t`**Troposphere**: from the ground to about 13 km on average; nearly all weather happens here.`,
          t`The **tropopause** is its upper boundary, where temperature stops falling with height.`,
          t`**Stratosphere**: from the tropopause up to about 50 km, the **stratopause**; it holds the **ozone layer**.`,
          t`**Mesosphere**: from about 50 km to 80 km; its top is the **mesopause**.`,
          t`**Thermosphere**: above 80 km; its **ionosphere**, about 80 to 400 km up, holds charged particles called **ions**.`,
          t`**Exosphere**: the outermost layer, of very thin air that merges into space.`,
        ],
        figure: layersFigure,
      },
      {
        title: "Troposphere and tropopause",
        points: [
          t`The troposphere is about 8 km thick over the poles but about 18 km over the equator.`,
          t`It is thickest at the equator, where strong **convection currents**, rising warm air, carry heat high up.`,
          t`It holds most of the air's mass, and nearly all its water vapour and dust.`,
          t`So clouds, rain and storms form in it, and temperature falls as you rise through it.`,
          t`At the tropopause the air is about −80 °C over the equator but about −45 °C over the poles.`,
          t`The tropopause is colder over the equator because it lies so much higher there.`,
        ],
        figure: troposphereFigure,
      },
      {
        title: "How temperature changes with height",
        points: [
          t`Troposphere: temperature falls with height, as the air is heated from the ground below.`,
          t`Tropopause: temperature stays nearly the same.`,
          t`Stratosphere: temperature rises with height, as its ozone absorbs ultraviolet rays.`,
          t`Mesosphere: temperature falls again, to about −100 °C near 80 km, the coldest air of the atmosphere.`,
          t`Thermosphere: temperature rises again with height, as its thin gas absorbs the Sun's X-rays and strongest ultraviolet.`,
          t`So being higher, nearer the Sun, does not by itself make the air warmer.`,
        ],
        figure: temperatureFigure,
      },
      {
        title: "The upper layers",
        points: [
          t`Most **meteors**, bits of rock from space, burn up in the mesosphere.`,
          t`The ionosphere's ions reflect radio waves sent from the Earth back to the Earth.`,
          t`This lets radio signals reach places far beyond the horizon.`,
          t`The mix of gases changes with height, and the lightest gases are found highest.`,
          t`Carbon dioxide and water vapour are found only up to about 90 km.`,
          t`The exosphere's very thin air is mostly the lightest gases, hydrogen and helium.`,
        ],
      },
      {
        title: "The aurora",
        points: [
          t`An **aurora** is a display of coloured light in the night sky, seen mostly near the poles.`,
          t`It is caused by the **solar wind**, a stream of charged particles from the Sun.`,
          t`The Earth's magnetic field steers these particles towards the two magnetic poles.`,
          t`They strike gases high in the thermosphere, above the mesosphere, and make them glow.`,
          t`Each gas glows its own colour: oxygen mostly green or red, nitrogen blue or purple.`,
          t`Near the North Pole it is the **aurora borealis** (northern lights); near the South Pole, the **aurora australis**.`,
        ],
      },
    ],
    worked: {
      prompt: t`A weather balloon rises from the ground to a height of about 40 km. Name the layers it passes through, and say how the temperature it records changes in each.`,
      steps: [
        t`From the ground to the tropopause, about 13 km up on average, it is in the troposphere: temperature falls as it rises.`,
        t`At the tropopause, temperature stops falling and stays nearly the same for a while.`,
        t`Above that, the balloon is in the stratosphere, which goes up to about 50 km; 40 km is inside it.`,
        t`In the stratosphere, temperature rises with height, because the ozone layer absorbs ultraviolet rays.`,
      ],
      answer: t`Troposphere (temperature falls), the tropopause (nearly constant), then the stratosphere with its ozone layer (temperature rises).`,
    },
    visualSpec: t`Drag a weather balloon up through the layers and watch its thermometer fall, hold, rise, fall and rise again as each layer's name lights up.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Swaps the mesosphere and the thermosphere: puts the thermosphere below the mesosphere and takes it for the cold layer, while giving the mesosphere the warming, the ions and the auroras of the layer above.",
      remediation: "From the ground up the order is troposphere, stratosphere, mesosphere, thermosphere. The mesosphere (about 50 to 80 km) cools with height to the coldest air; the thermosphere above it warms with height and holds the ionosphere, where auroras glow.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Reads the layers from the top down, so puts the thermosphere at the Earth's surface and the troposphere at the top.",
      remediation: "Count from the ground: the troposphere is the lowest layer, where we live and weather happens; the thermosphere and the exosphere are the highest.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Swaps the stratosphere and the mesosphere: takes the mesosphere to be the layer just above the troposphere, with the ozone layer and its warming, and puts the stratosphere above it at about 50 to 80 km, cooling with height.",
      remediation: "The stratosphere comes first, from the tropopause to about 50 km; it holds the ozone layer and warms with height. The mesosphere lies above it, to about 80 km, and cools with height.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks the troposphere is thickest over the poles, where cold, heavy air piles up.",
      remediation: "The troposphere is thickest over the equator, about 18 km, against about 8 km over the poles: strong convection over the hot equator carries heat high up.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks air gets warmer the higher it is, because it is nearer the Sun, so temperature rises with height in every layer.",
      remediation: "The Sun warms the air mainly through the ground, so temperature falls with height in the troposphere, and again in the mesosphere. It rises only where the air itself absorbs sunlight: ozone in the stratosphere, thin gas in the thermosphere.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks carbon dioxide, the best known of the minor gases, is the largest of them after nitrogen and oxygen.",
      remediation: "Argon is about 0.93% of dry air. Carbon dioxide is far less, only about 0.03 to 0.04%, though it matters for the greenhouse effect.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Counts water vapour, which can be about 4% of moist tropical air, as one of the gases of dry air.",
      remediation: "Dry air means air without its water vapour. Water vapour varies from place to place (up to about 4% over the wet tropics, under 1% over deserts and poles), so it is not part of dry air's fixed mix.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Thinks the ozone layer is a thick band made up mostly of ozone, so ozone is a large share of the air.",
      remediation: "Even in the ozone layer, ozone is only a few parts in a million of the air. It matters because it absorbs ultraviolet rays, not because there is much of it.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks the aurora is sunlight reflected off polar ice and snow, not a glow made by the solar wind high in the air.",
      remediation: "The aurora is a glow: charged particles of the solar wind, steered by the Earth's magnetic field towards the magnetic poles, strike gases high in the thermosphere and make them glow.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Confuses the aurora with meteors, which burn up in the mesosphere, and so does not link it with the solar wind.",
      remediation: "Meteors are bits of rock from space burning up, mostly in the mesosphere. The aurora is gas glowing higher up, in the thermosphere, where solar-wind particles strike it.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2021 Sep 04eb0a59" },
      stem: t`Which one of the following is the correct sequence of layers of the atmosphere as we move upwards from the Earth's surface?`,
      verify: { kind: "value", inputs: {  }, params: { q: "order" } },
      options: [
        { key: "A", text: t`Troposphere, stratosphere, thermosphere, mesosphere`, correct: false, misconceptionId: "C01-M1", value: "t_s_th_m" },
        { key: "B", text: t`Troposphere, mesosphere, stratosphere, thermosphere`, correct: false, misconceptionId: "C01-M3", value: "t_m_s_th" },
        { key: "C", text: t`Thermosphere, mesosphere, stratosphere, troposphere`, correct: false, misconceptionId: "C01-M2", value: "th_m_s_t" },
        { key: "D", text: t`Troposphere, stratosphere, mesosphere, thermosphere`, correct: true, value: "t_s_m_th" },
      ],
      solution: {
        steps: [
          t`Start at the ground: the lowest layer is the troposphere, where weather happens.`,
          t`Above it is the stratosphere, with the ozone layer, up to about 50 km.`,
          t`Then the mesosphere, up to about 80 km, and above it the thermosphere.`,
          t`So the order is troposphere, stratosphere, mesosphere, thermosphere.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 162b841c" },
      stem: t`Consider the following statements about temperature in the atmosphere: (1) In the stratosphere, temperature rises with height; (2) In the mesosphere, temperature rises with height; (3) In the thermosphere, temperature rises with height. Which of the statements given above are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "temp" } },
      options: [
        { key: "A", text: t`1 and 2 only`, correct: false, misconceptionId: "C01-M1", value: "one_two" },
        { key: "B", text: t`2 and 3 only`, correct: false, misconceptionId: "C01-M3", value: "two_three" },
        { key: "C", text: t`1 and 3 only`, correct: true, value: "one_three" },
        { key: "D", text: t`1, 2 and 3`, correct: false, misconceptionId: "C01-M5", value: "all_three" },
      ],
      solution: {
        steps: [
          t`(1) is correct: in the stratosphere temperature rises with height, as ozone absorbs ultraviolet rays.`,
          t`(2) is wrong: in the mesosphere temperature falls with height, to about −100 °C near 80 km.`,
          t`(3) is correct: in the thermosphere temperature rises again with height.`,
          t`So 1 and 3 only are correct.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice dea88c0b" },
      stem: t`By volume, dry air is about 78% nitrogen and about 21% oxygen. Which gas makes up most of the rest?`,
      verify: { kind: "value", inputs: {  }, params: { q: "gas" } },
      options: [
        { key: "A", text: t`Ozone`, correct: false, misconceptionId: "C01-M8", value: "ozone_gas" },
        { key: "B", text: t`Argon`, correct: true, value: "argon" },
        { key: "C", text: t`Carbon dioxide`, correct: false, misconceptionId: "C01-M6", value: "carbon_dioxide" },
        { key: "D", text: t`Water vapour`, correct: false, misconceptionId: "C01-M7", value: "water_vapour" },
      ],
      solution: {
        steps: [
          t`Nitrogen and oxygen make up about 99% of dry air.`,
          t`Of the rest, argon is about 0.93%; carbon dioxide is only about 0.03 to 0.04%.`,
          t`Water vapour is not part of dry air, and ozone is only a trace.`,
          t`So argon makes up most of the rest.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2026 Apr 7fa97737" },
      stem: t`Which one of the following pairs of a part of the atmosphere and its feature is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pair" } },
      options: [
        { key: "A", text: t`Ionosphere: reflects radio waves back to the Earth`, correct: true, value: "iono_radio" },
        { key: "B", text: t`Mesosphere: holds the ozone layer`, correct: false, misconceptionId: "C01-M3", value: "meso_ozone" },
        { key: "C", text: t`Thermosphere: the coldest layer of the atmosphere`, correct: false, misconceptionId: "C01-M1", value: "thermo_coldest" },
        { key: "D", text: t`Troposphere: thickest over the poles`, correct: false, misconceptionId: "C01-M4", value: "tropo_poles" },
      ],
      solution: {
        steps: [
          t`The ionosphere, in the thermosphere, holds ions that reflect radio waves back to the Earth: correctly matched.`,
          t`The ozone layer is in the stratosphere, not the mesosphere.`,
          t`The coldest air is at the top of the mesosphere, not in the thermosphere.`,
          t`The troposphere is thickest over the equator, not the poles.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2024 Apr a38cbe38" },
      stem: t`Consider the following statements about the aurora: (1) It is caused by charged particles of the solar wind, which the Earth's magnetic field steers towards the magnetic poles; (2) It glows mostly in the mesosphere. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "aurora" } },
      options: [
        { key: "A", text: t`1 only`, correct: true, value: "one_only" },
        { key: "B", text: t`2 only`, correct: false, misconceptionId: "C01-M10", value: "two_only" },
        { key: "C", text: t`Both 1 and 2`, correct: false, misconceptionId: "C01-M1", value: "both_true" },
        { key: "D", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C01-M9", value: "neither_true" },
      ],
      solution: {
        steps: [
          t`(1) is correct: the solar wind's charged particles are steered by the Earth's magnetic field towards the magnetic poles.`,
          t`(2) is wrong: they make gases glow high in the thermosphere, above the mesosphere.`,
          t`It is meteors, not auroras, that burn up mostly in the mesosphere. So 1 only is correct.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/practice 9081906b" },
      stem: t`Which one of the following statements about the stratosphere is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "strato" } },
      options: [
        { key: "A", text: t`Its ozone layer is a thick band made up mostly of ozone gas`, correct: false, misconceptionId: "C01-M8", value: "mostly_ozone" },
        { key: "B", text: t`Its air is warmer than the air at the ground, as it is nearer the Sun`, correct: false, misconceptionId: "C01-M5", value: "warmer_than_ground" },
        { key: "C", text: t`It lies above the mesosphere, at about 50 to 80 km`, correct: false, misconceptionId: "C01-M3", value: "above_meso" },
        { key: "D", text: t`Its temperature rises with height, as ozone absorbs ultraviolet rays`, correct: true, value: "warms_ozone" },
      ],
      solution: {
        steps: [
          t`The stratosphere lies just above the troposphere, up to about 50 km, below the mesosphere.`,
          t`Its ozone layer absorbs ultraviolet rays, so temperature rises with height in it.`,
          t`Even in that layer, ozone is only a few parts in a million of the air, and its air is still colder than the air at the ground.`,
        ],
      },
    },
  ],
};
