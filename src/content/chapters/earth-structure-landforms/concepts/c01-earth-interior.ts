import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/**
 * Half of the Earth, cut through its centre, after the book's figure (NCERT Class 11 "Fundamentals of Physical
 * Geography", "Interior of the Earth"). Not to scale: the crust and the inner core are drawn thicker than they are,
 * so their labels fit. Step n appears with point n of "The layers".
 */
const layers: Figure = {
  alt: "Half of the Earth cut through its centre, not to scale: a thin crust, the mantle down to 2,900 km, the liquid outer core down to 5,150 km and the solid inner core. The Moho lies under the crust, the Gutenberg discontinuity at the top of the core and the Lehmann discontinuity at the top of the inner core.",
  axes: "none",
  view: { x: [-1.1, 1.1], y: [-0.3, 1.15] },
  elements: [
    { kind: "label", at: [-1.08, 1.06], label: "not to scale", labelAt: "e", tone: "muted", step: 1 },
    { kind: "region", within: [{ kind: "sector", centre: [0, 0], from: 0, to: 180 }, { kind: "disc", centre: [0, 0], r: 1 }, { kind: "outsideDisc", centre: [0, 0], r: 0.94 }], tone: "good", step: 1 },
    { kind: "arc", centre: [0, 0], r: 1, from: 0, to: 180, step: 1 },
    { kind: "arc", centre: [0, 0], r: 0.94, from: 0, to: 180, step: 1 },
    { kind: "segment", from: [-1, 0], to: [1, 0], step: 1 },
    { kind: "label", at: [0, 1], label: "Crust", labelAt: "n", step: 1 },
    { kind: "region", within: [{ kind: "sector", centre: [0, 0], from: 0, to: 180 }, { kind: "disc", centre: [0, 0], r: 0.94 }, { kind: "outsideDisc", centre: [0, 0], r: 0.545 }], tone: "accent", step: 2 },
    { kind: "arc", centre: [0, 0], r: 0.545, from: 0, to: 180, step: 2 },
    { kind: "label", at: [0, 0.66], label: "Mantle", labelAt: "n", step: 2 },
    { kind: "region", within: [{ kind: "sector", centre: [0, 0], from: 0, to: 180 }, { kind: "disc", centre: [0, 0], r: 0.545 }, { kind: "outsideDisc", centre: [0, 0], r: 0.3 }], tone: "bad", step: 3 },
    { kind: "label", at: [0, 0.32], label: "Outer core", labelAt: "n", step: 3 },
    { kind: "segment", from: [-0.545, 0], to: [-0.545, -0.115], dashed: true, tone: "muted", step: 3 },
    { kind: "label", at: [-0.545, -0.1], label: "2,900 km", labelAt: "s", tone: "muted", step: 3 },
    { kind: "region", within: [{ kind: "sector", centre: [0, 0], from: 0, to: 180 }, { kind: "disc", centre: [0, 0], r: 0.3 }], tone: "muted", step: 4 },
    { kind: "arc", centre: [0, 0], r: 0.3, from: 0, to: 180, step: 4 },
    { kind: "label", at: [0, 0], label: "Inner core", labelAt: "n", step: 4 },
    { kind: "label", at: [-0.3, 0], label: "5,150 km", labelAt: "s", tone: "muted", step: 4 },
    { kind: "label", at: [0.94, 0], label: "Moho", labelAt: "s", step: 5 },
    { kind: "label", at: [0.3, 0], label: "Lehmann", labelAt: "s", step: 6 },
    { kind: "segment", from: [0.545, 0], to: [0.545, -0.115], dashed: true, tone: "muted", step: 6 },
    { kind: "label", at: [0.545, -0.1], label: "Gutenberg", labelAt: "s", step: 6 },
  ],
};

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`The deepest hole ever drilled goes down only about 12 km, less than 0.2% of the way to the Earth's centre. Yet geographers say the outer core is liquid and the inner core solid. How can they know?`,
    reveal: t`Mostly from earthquake waves. They speed up, slow down or bend wherever the rock changes, and one kind cannot pass through liquid. Recording them all over the world maps each layer's depth and state.`,
  },
  explanation: {
    intuition: [
      t`The Earth is built in layers, a little like an egg: shell, white and yolk.`,
      t`The **crust** is the thin, hard outer shell we live on, like the egg's shell.`,
      t`The **mantle** below it is hot rock, and it makes up most of the Earth's volume.`,
      t`The **core** at the centre is made mostly of iron and nickel.`,
      t`Heavier material lies deeper, so the layers get denser towards the centre.`,
      t`No one can dig that deep, so we learn about the layers mainly from earthquake waves.`,
    ],
    formal: [
      {
        title: "How we know the interior",
        points: [
          t`A **direct source** gives us material from inside the Earth; an **indirect source** lets us work out what is there.`,
          t`Direct: rock from mines and drill holes; the deepest, at Kola in the Arctic, reached about 12 km.`,
          t`Direct: **magma**, molten rock from inside the Earth, that comes out in volcanic eruptions.`,
          t`Indirect: the way temperature, pressure and density rise with depth.`,
          t`Indirect: **meteorites**, pieces from space, are made of material like the Earth's, so they hint at its make-up.`,
          t`Indirect: gravity and magnetic surveys, and, most important, **seismic waves** (earthquake waves).`,
        ],
      },
      {
        title: "The layers",
        points: [
          t`The **crust** is the thin, brittle outer shell: about 5 km thick under the oceans, about 30 km under the continents.`,
          t`The **mantle** runs from the base of the crust down to about 2,900 km.`,
          t`The **core** begins at about 2,900 km; its upper part, the **outer core**, is liquid.`,
          t`The **inner core**, from about 5,150 km down to the centre (about 6,370 km), is solid.`,
          t`A **discontinuity** is a boundary where seismic waves suddenly change speed: the **Mohorovičić (Moho)** separates crust and mantle.`,
          t`The **Gutenberg** discontinuity separates the mantle and the core; the **Lehmann**, the outer and the inner core.`,
        ],
        figure: layers,
      },
      {
        title: "The crust: SIAL and SIMA",
        points: [
          t`The **continental crust**, under the land, is mostly granite-like rock, lighter than the rock under the oceans.`,
          t`Its upper layer is called **SIAL**, from silica and aluminium, its main materials.`,
          t`The **oceanic crust** is mostly **basalt**, a darker and denser rock.`,
          t`Basalt-like rock is called **SIMA**, from silica and magnesium; it also lies under the SIAL of the continents.`,
          t`Where it is found, the **Conrad discontinuity** separates the SIAL above from the SIMA below, inside the continental crust.`,
          t`The continental crust is thicker under fold mountains: about 70 km under the Himalayas.`,
        ],
      },
      {
        title: "Lithosphere and asthenosphere",
        points: [
          t`The **lithosphere** is the crust together with the uppermost part of the mantle: a rigid outer shell.`,
          t`It is about 10 to 200 km thick, thinner under the oceans than under the continents.`,
          t`The **asthenosphere** is the part of the mantle just below the lithosphere; 'astheno' means weak.`,
          t`It is soft and plastic, and reaches down to about 400 km.`,
          t`It is the main source of the magma that comes out in volcanic eruptions.`,
          t`Below it, the **lower mantle** is solid, though very hot.`,
        ],
      },
      {
        title: "The core",
        points: [
          t`The core lies below the Gutenberg discontinuity, from about 2,900 km down to the centre.`,
          t`It is made mostly of nickel (Ni) and iron (Fe), so it is also called the **NIFE** layer.`,
          t`It is the densest layer: about 10 g/cm³ at its top, about 13 g/cm³ at the centre.`,
          t`The outer core is liquid; the inner core, under enormous pressure, is solid.`,
          t`The **Lehmann discontinuity**, at about 5,150 km, separates the outer core from the inner core.`,
          t`Currents in the liquid, iron-rich outer core produce the Earth's magnetic field.`,
        ],
      },
      {
        title: "Boundaries from the top down",
        points: [
          t`**Conrad**: inside the continental crust, between SIAL and SIMA.`,
          t`**Mohorovičić (Moho)**: between the crust and the mantle, about 5 to 70 km down.`,
          t`**Gutenberg**: between the mantle and the outer core, at about 2,900 km.`,
          t`**Lehmann**: between the outer core and the inner core, at about 5,150 km.`,
        ],
      },
    ],
    worked: {
      prompt: t`Sort these into direct and indirect sources of information about the Earth's interior: (a) rock cores from a deep drill hole; (b) lava from a volcanic eruption; (c) an iron meteorite; (d) seismic waves recorded far from an earthquake.`,
      steps: [
        t`A direct source is material that comes from inside the Earth itself.`,
        t`Rock cores from a drill hole are such material: (a) is direct.`,
        t`Lava is magma from inside the Earth that reached the surface: (b) is direct.`,
        t`A meteorite comes from space; it only suggests what the core is made of: (c) is indirect.`,
        t`Seismic waves bring no material; we work out the layers from how they travel: (d) is indirect.`,
      ],
      answer: t`Direct: (a) and (b). Indirect: (c) and (d).`,
    },
    visualSpec: t`A cut-away Earth: drag a probe down from the surface to see each layer's name, depth and state, and the discontinuity it crosses.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Swaps the Moho and the Gutenberg discontinuity: thinks the Gutenberg lies under the crust, at the top of the mantle.",
      remediation: "The Mohorovičić (Moho) discontinuity separates the crust from the mantle. The Gutenberg discontinuity lies much deeper, at about 2,900 km, between the mantle and the core.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Places the Conrad discontinuity too deep: at the base of the crust, inside the mantle or near the core.",
      remediation: "The Conrad discontinuity lies inside the continental crust, between the SIAL above and the SIMA below. It is the shallowest of the named boundaries.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Gets the order of the layers backwards, counting from the centre out: puts the Lehmann at the top, the Moho deepest, and swaps the outer and inner core.",
      remediation: "From the surface down: Moho (crust to mantle), Gutenberg (mantle to core), Lehmann (outer core to inner core). The outer core is liquid; the inner core is solid.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks the core is one liquid layer, so the Gutenberg discontinuity at its top is the deepest boundary.",
      remediation: "The core has two layers: a liquid outer core and a solid inner core. The Lehmann discontinuity, at about 5,150 km, between them is the deepest boundary.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks the lithosphere is the crust alone.",
      remediation: "The lithosphere is the crust together with the uppermost part of the mantle, about 10 to 200 km thick in all.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Mixes up the lithosphere and the asthenosphere: thinks the asthenosphere is the rigid outer shell and the lithosphere the soft, plastic layer below the crust.",
      remediation: "The lithosphere (crust plus uppermost mantle) is the rigid outer shell. The asthenosphere below it is the soft, plastic layer, the main source of magma.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks the lithosphere is all the rock above the core: the crust and the whole mantle.",
      remediation: "The lithosphere takes in only the uppermost part of the mantle. Below it come the asthenosphere and the solid lower mantle, down to about 2,900 km.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Thinks the crust is thicker under the deep oceans than under the continents.",
      remediation: "The oceanic crust is thin, about 5 km on average. The continental crust is about 30 km thick, and about 70 km under the Himalayas.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks the enormous pressure keeps the whole core solid, the outer core included.",
      remediation: "Only the inner core is solid. The outer core is liquid: earthquake S waves, which cannot pass through liquid, do not cross it.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2022 Sep 72da53b2" },
      stem: t`Which one of the following discontinuities separates the Earth's crust from the mantle?`,
      verify: { kind: "value", inputs: {  }, params: { q: "moho" } },
      options: [
        { key: "A", text: t`Conrad`, correct: false, misconceptionId: "C01-M2", value: "conrad" },
        { key: "B", text: t`Mohorovičić`, correct: true, value: "moho" },
        { key: "C", text: t`Gutenberg`, correct: false, misconceptionId: "C01-M1", value: "gutenberg" },
        { key: "D", text: t`Lehmann`, correct: false, misconceptionId: "C01-M3", value: "lehmann" },
      ],
      solution: {
        steps: [
          t`The Mohorovičić (Moho) discontinuity separates the crust from the mantle.`,
          t`The Conrad lies inside the continental crust; the Gutenberg (mantle to core) and the Lehmann (inside the core) lie far deeper.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2023 Apr 2a081c65" },
      stem: t`Which one of the following discontinuities lies deepest inside the Earth?`,
      verify: { kind: "value", inputs: {  }, params: { q: "deepest" } },
      options: [
        { key: "A", text: t`Gutenberg`, correct: false, misconceptionId: "C01-M4", value: "gutenberg" },
        { key: "B", text: t`Conrad`, correct: false, misconceptionId: "C01-M2", value: "conrad" },
        { key: "C", text: t`Mohorovičić`, correct: false, misconceptionId: "C01-M3", value: "moho" },
        { key: "D", text: t`Lehmann`, correct: true, value: "lehmann" },
      ],
      solution: {
        steps: [
          t`From the top down: Conrad, Moho, Gutenberg at about 2,900 km, Lehmann at about 5,150 km.`,
          t`The Lehmann discontinuity, between the outer and inner core, is the deepest.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2019 Sep a032d287" },
      stem: t`The lithosphere consists of`,
      verify: { kind: "value", inputs: {  }, params: { q: "litho" } },
      options: [
        { key: "A", text: t`the crust alone, above the mantle`, correct: false, misconceptionId: "C01-M5", value: "crust_only" },
        { key: "B", text: t`the soft, plastic layer below the crust`, correct: false, misconceptionId: "C01-M6", value: "plastic_upper_mantle" },
        { key: "C", text: t`the crust and the top of the mantle`, correct: true, value: "crust_top_mantle" },
        { key: "D", text: t`the crust and the whole of the mantle`, correct: false, misconceptionId: "C01-M7", value: "crust_whole_mantle" },
      ],
      solution: {
        steps: [
          t`The lithosphere is the rigid outer shell: the crust and the uppermost part of the mantle.`,
          t`The soft, plastic layer below it is the asthenosphere, and the rest of the mantle lies deeper still.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2024 Apr 3984c52a" },
      stem: t`Which one of the following statements about the Earth's crust is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "crust" } },
      options: [
        { key: "A", text: t`The oceanic crust is made of denser rock than the continental crust.`, correct: true, value: "oceanic_denser" },
        { key: "B", text: t`The Conrad discontinuity separates the continental crust from the mantle.`, correct: false, misconceptionId: "C01-M2", value: "conrad_base_crust" },
        { key: "C", text: t`The crust is thicker under the oceans than under the continents.`, correct: false, misconceptionId: "C01-M8", value: "oceanic_thicker" },
        { key: "D", text: t`Under oceans and continents alike, the crust by itself forms the lithosphere.`, correct: false, misconceptionId: "C01-M5", value: "crust_is_litho" },
      ],
      solution: {
        steps: [
          t`The oceanic crust is mostly basalt (SIMA), denser than the granite-like SIAL of the continents.`,
          t`The oceanic crust is also thinner, and the Moho, not the Conrad, separates the crust from the mantle.`,
          t`The lithosphere is the crust plus the uppermost part of the mantle, not the crust alone.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice a863c200" },
      stem: t`Which one of the following statements about the mantle is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mantle" } },
      options: [
        { key: "A", text: t`The Gutenberg discontinuity marks the top of the mantle, below the crust.`, correct: false, misconceptionId: "C01-M1", value: "gutenberg_top_mantle" },
        { key: "B", text: t`The asthenosphere is the rigid outer shell that forms the plates.`, correct: false, misconceptionId: "C01-M6", value: "astheno_rigid" },
        { key: "C", text: t`The Conrad discontinuity divides the asthenosphere from the lower mantle.`, correct: false, misconceptionId: "C01-M2", value: "conrad_in_mantle" },
        { key: "D", text: t`The asthenosphere, in the upper mantle, is the main source of magma.`, correct: true, value: "astheno_magma" },
      ],
      solution: {
        steps: [
          t`The asthenosphere, the soft, plastic part of the upper mantle, is the main source of magma.`,
          t`The rigid shell above it is the lithosphere; the Moho marks the top of the mantle.`,
          t`The Conrad lies inside the continental crust, and the Gutenberg at the base of the mantle.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 361b2ca7" },
      stem: t`Which one of the following statements about the Earth's core is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "core" } },
      options: [
        { key: "A", text: t`The outer core and the inner core are both solid.`, correct: false, misconceptionId: "C01-M9", value: "both_solid" },
        { key: "B", text: t`The outer core is liquid, and the inner core is solid.`, correct: true, value: "outer_liquid_inner_solid" },
        { key: "C", text: t`The outer core is solid, and the inner core is liquid.`, correct: false, misconceptionId: "C01-M3", value: "outer_solid_inner_liquid" },
        { key: "D", text: t`The outer core and the inner core are both liquid.`, correct: false, misconceptionId: "C01-M4", value: "both_liquid" },
      ],
      solution: {
        steps: [
          t`The outer core, from about 2,900 km to 5,150 km, is liquid.`,
          t`The inner core, under enormous pressure, is solid.`,
        ],
      },
    },
  ],
};
