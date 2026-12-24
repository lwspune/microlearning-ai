import type { Concept, Figure, FigureElement, Pt } from "../../../types.ts";
import { geo, indiaFigure } from "../../../../figures/maps/india.ts";

const t = String.raw;

const box = (at: Pt, w: number, label: string, step: number, tone?: FigureElement["tone"]): FigureElement => ({ kind: "box", at, w, h: 0.5, label, step, ...(tone && { tone }) });
const arrow = (from: Pt, to: Pt, step: number, tone?: FigureElement["tone"]): FigureElement => ({ kind: "vector", from, to, step, ...(tone && { tone }) });
const rect = (x0: number, x1: number, y0: number, y1: number, step: number, tone: FigureElement["tone"]): FigureElement => ({ kind: "area", points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], step, tone });

/** Pangaea's break-up as a flowchart (after NCERT Class 11 "Fundamentals of Physical Geography", ch. 4). Step n appears with point n of "Wegener's continental drift". */
const pangaea: Figure = {
  alt: "A flowchart: Pangaea, in the ocean Panthalassa, splits into Laurasia and Gondwanaland, with the Tethys Sea between them. Laurasia later gives North America, Europe and most of Asia; Gondwanaland gives South America, Africa, India, Australia and Antarctica.",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.6] },
  elements: [
    box([5, 5.6], 2.4, "Pangaea", 1),
    { kind: "label", at: [5, 5.9], label: "in Panthalassa", labelAt: "n", tone: "muted", step: 2 },
    arrow([4.2, 5.3], [2.8, 4.4], 4),
    arrow([5.8, 5.3], [7.2, 4.4], 4),
    box([2.2, 4.1], 2.4, "Laurasia", 4),
    box([7.6, 4.1], 3.6, "Gondwanaland", 4),
    { kind: "label", at: [4.6, 3.95], label: "Tethys Sea", labelAt: "n", tone: "muted", step: 5 },
    arrow([2.2, 3.8], [2.2, 3.15], 5),
    box([2.2, 2.85], 2.6, "N. America", 5, "muted"),
    box([2.2, 2.25], 2.6, "Europe", 5, "muted"),
    box([2.2, 1.65], 2.6, "Asia (most)", 5, "muted"),
    arrow([7.6, 3.8], [7.6, 3.15], 6),
    box([7.6, 2.85], 2.6, "S. America", 6, "muted"),
    box([7.6, 2.25], 2.6, "Africa", 6, "muted"),
    box([7.6, 1.65], 2.6, "India", 6, "good"),
    box([7.6, 1.05], 2.6, "Australia", 6, "muted"),
    box([7.6, 0.45], 2.6, "Antarctica", 6, "muted"),
  ],
};

/**
 * The ocean floor seen from above, with magnetic stripes mirrored about a mid-ocean ridge (normal: accent; reversed:
 * muted). Step n appears with point n of "Sea-floor spreading".
 */
const stripes: Figure = {
  alt: "The ocean floor from above: a mid-ocean ridge down the middle, with stripes of normal and reversed magnetism that match on both sides, and arrows showing the floor moving away from the ridge, older on each side.",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    rect(4.7, 5.3, 1.2, 3.6, 1, "accent"),
    { kind: "segment", from: [5, 1.2], to: [5, 3.6], dashed: true, tone: "bad", step: 1 },
    { kind: "label", at: [5, 1.2], label: "ridge", labelAt: "s", step: 1 },
    rect(5.3, 5.9, 1.2, 3.6, 3, "muted"),
    rect(4.1, 4.7, 1.2, 3.6, 3, "muted"),
    rect(5.9, 6.5, 1.2, 3.6, 3, "accent"),
    rect(3.5, 4.1, 1.2, 3.6, 3, "accent"),
    rect(6.5, 7.1, 1.2, 3.6, 3, "muted"),
    rect(2.9, 3.5, 1.2, 3.6, 3, "muted"),
    rect(7.1, 7.7, 1.2, 3.6, 3, "accent"),
    rect(2.3, 2.9, 1.2, 3.6, 3, "accent"),
    { kind: "label", at: [2.6, 1.2], label: "normal", labelAt: "s", tone: "accent", step: 3 },
    { kind: "label", at: [6.8, 1.2], label: "reversed", labelAt: "s", tone: "muted", step: 3 },
    arrow([5.5, 4.0], [7.7, 4.0], 5),
    arrow([4.5, 4.0], [2.3, 4.0], 5),
    { kind: "label", at: [7.7, 4.0], label: "older", labelAt: "e", tone: "muted", step: 5 },
    { kind: "label", at: [2.3, 4.0], label: "older", labelAt: "w", tone: "muted", step: 5 },
  ],
};

/** Two plates seen from above at each kind of boundary. Step n appears with point n of "Three kinds of boundary". */
const boundaries: Figure = {
  alt: "Three pairs of plates seen from above. Divergent: arrows point apart, and a ridge forms. Convergent: arrows point together, where one plate sinks under the other (subduction). Transform: one plate moves up and the other down, sliding past along a fault.",
  axes: "none",
  view: { x: [0, 9.6], y: [0, 3.4] },
  elements: [
    ...[1.6, 4.8, 8.0].flatMap((cx) => [rect(cx - 1.35, cx - 0.1, 1.2, 2.6, 1, "muted"), rect(cx + 0.1, cx + 1.35, 1.2, 2.6, 1, "muted")]),
    arrow([1.2, 1.9], [0.4, 1.9], 2),
    arrow([2.0, 1.9], [2.8, 1.9], 2),
    { kind: "label", at: [1.6, 1.15], label: "Divergent", labelAt: "s", step: 2 },
    { kind: "label", at: [1.6, 2.65], label: "ridge", labelAt: "n", tone: "muted", step: 2 },
    arrow([3.6, 1.9], [4.4, 1.9], 3),
    arrow([6.0, 1.9], [5.2, 1.9], 3),
    { kind: "label", at: [4.8, 1.15], label: "Convergent", labelAt: "s", step: 3 },
    { kind: "label", at: [4.8, 2.65], label: "subduction", labelAt: "n", tone: "muted", step: 3 },
    arrow([7.3, 1.35], [7.3, 2.45], 4),
    arrow([8.7, 2.45], [8.7, 1.35], 4),
    { kind: "label", at: [8.0, 1.15], label: "Transform", labelAt: "s", step: 4 },
    { kind: "label", at: [8.0, 2.65], label: "fault", labelAt: "n", tone: "muted", step: 4 },
  ],
};

/** India moving north into Asia. Hyderabad 78.47° E 17.39° N; Mount Everest 86.93° E 27.99° N; the Chang Tang, Tibet, about 85° E 33° N. Step n appears with point n of "The Indian plate's journey". */
const indiaNorth: Figure = indiaFigure(
  "A map of India: an arrow from the Deccan points north towards the Himalayas, where the Indian plate meets the Eurasian plate.",
  [
    { kind: "label", at: geo(78.47, 17.39), label: "Indian plate", labelAt: "s", step: 1 },
    arrow(geo(78.47, 18.4), geo(78.47, 26.0), 3, "good"),
    { kind: "point", at: geo(86.93, 27.99), label: "Himalayas", labelAt: "s", step: 5 },
    { kind: "label", at: geo(85, 33), label: "Eurasian plate", labelAt: "n", tone: "muted", step: 5 },
  ],
);

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`On a world map, the bulge of Brazil looks as if it would slot into the bend of Africa's west coast, like two pieces of a jigsaw. Is that only chance?`,
    reveal: t`No. South America and Africa were once joined, and the same old rocks and fossils turn up on both sides of the Atlantic. The continents ride on moving plates, and they have drifted apart.`,
  },
  explanation: {
    intuition: [
      t`The Earth's rigid outer shell, the lithosphere, is broken into huge pieces called **plates**.`,
      t`The plates move very slowly, only a few centimetres a year.`,
      t`Over millions of years, that slow movement has carried whole continents across the globe.`,
      t`Where two plates pull apart, hot rock rises and makes new crust.`,
      t`Where two plates push together, one sinks under the other or the crust crumples into mountains.`,
      t`Where two plates slide past each other, the rocks grind sideways and cause earthquakes.`,
    ],
    formal: [
      {
        title: "Wegener's continental drift",
        points: [
          t`In 1912 **Alfred Wegener**, a German meteorologist, said the continents were once joined and have since drifted apart.`,
          t`He called the single supercontinent **Pangaea** and the one mega-ocean around it **Panthalassa**.`,
          t`About 200 million years ago, Pangaea began to split.`,
          t`It first broke into two landmasses: **Laurasia** in the north and **Gondwanaland** in the south.`,
          t`The **Tethys Sea** lay between them; later, each broke up into smaller continents.`,
          t`Gondwanaland included South America, Africa, India, Australia and Antarctica.`,
        ],
        figure: pangaea,
      },
      {
        title: "Wegener's evidence",
        points: [
          t`**Jig-saw fit**: the facing coastlines of South America and Africa match closely.`,
          t`**Rocks of the same age**: belts of about 2,000-million-year-old rock in Brazil match those of western Africa.`,
          t`**Tillite**, rock left by ancient glaciers, of the same kind occurs in India and in other southern continents.`,
          t`**Placer gold**: Ghana's coast has gold but no source rock; the gold-bearing veins lie in Brazil.`,
          t`**Fossils** of *Mesosaurus*, a small reptile of shallow brackish water, occur in both South Africa and Brazil.`,
          t`Wegener said the **pole-fleeing force** and **tidal force** moved the continents; most scientists found these far too weak.`,
        ],
      },
      {
        title: "Clues from the ocean floor",
        points: [
          t`After the Second World War, detailed mapping showed long, connected underwater mountain chains, the **mid-ocean ridges**, and deep **trenches**.`,
          t`The sediments on the ocean floor are thin, much thinner than expected.`,
          t`Rocks are youngest at a ridge's crest and get older the farther they lie from it.`,
          t`The oldest ocean floor is about 200 million years old; some continental rocks are more than 3,000 million years old.`,
          t`Earthquakes are shallow under the ridges but can be very deep under the trenches.`,
        ],
      },
      {
        title: "Sea-floor spreading",
        points: [
          t`At a ridge, magma rises, cools into basalt and becomes new ocean floor.`,
          t`**Palaeomagnetism** is the record of the Earth's past magnetic field locked in rocks: cooling basalt keeps the field's direction.`,
          t`The field has reversed many times, so the floor shows stripes of normal and reversed magnetism.`,
          t`The stripes on the two sides of a ridge match, like mirror images.`,
          t`In 1961 **Harry Hess** proposed **sea-floor spreading**: new floor moves away from the ridge on both sides.`,
          t`Old ocean floor sinks back into the mantle at the trenches, so the Earth does not grow.`,
        ],
        figure: stripes,
      },
      {
        title: "The plates",
        points: [
          t`The theory of **plate tectonics** (1967) says the lithosphere is broken into huge, rigid slabs called **plates**.`,
          t`Most plates carry both continental and oceanic lithosphere, so most plate edges do not follow coastlines.`,
          t`Plates move as rigid units over the soft, plastic **asthenosphere** below them.`,
          t`Seven are **major plates**: Pacific, North American, South American, Eurasian, African, Antarctic and India–Australia–New Zealand.`,
          t`The Pacific plate is a major plate, though it is mostly ocean floor.`,
          t`Smaller **minor plates** include the Nazca, Cocos, Arabian, Philippine and Caroline plates.`,
        ],
      },
      {
        title: "What moves the plates",
        points: [
          t`In the 1930s **Arthur Holmes** suggested **convection currents** in the mantle.`,
          t`Heat from radioactive elements makes hot rock rise, spread and cool, then sink again.`,
          t`These slow currents in the mantle are thought to carry the plates along.`,
          t`Plates move only a few centimetres a year: under 2.5 cm at the Arctic Ridge, over 15 cm at the East Pacific Rise.`,
        ],
      },
      {
        title: "Three kinds of boundary",
        points: [
          t`A **plate boundary** is where two plates meet; most earthquakes and volcanoes occur along them.`,
          t`**Divergent** (constructive): plates move apart and new crust forms, as along the Mid-Atlantic Ridge.`,
          t`**Convergent** (destructive): plates move together, and crust is destroyed where one sinks under the other, at a **subduction zone**.`,
          t`**Transform**: plates slide past each other, and crust is neither made nor destroyed, as along the San Andreas fault.`,
          t`**Transform faults** often cut across mid-ocean ridges, roughly at right angles to them.`,
        ],
        figure: boundaries,
      },
      {
        title: "What forms at each boundary",
        points: [
          t`Divergent, under an ocean: a **mid-ocean ridge**, such as the Mid-Atlantic Ridge; Iceland is a part of it above the sea.`,
          t`Divergent, on land: a **rift valley**, where the crust is pulled apart, as in East Africa and the Red Sea.`,
          t`Ocean meets ocean: one plate sinks, making a deep trench and an arc of volcanic islands, as at the Mariana Trench.`,
          t`Ocean meets continent: the denser oceanic plate sinks, making a trench offshore and fold mountains on land, such as the Andes.`,
          t`Continent meets continent: neither sinks easily, so the crust crumples into high fold mountains, such as the Himalayas.`,
          t`Transform: a long fault where plates grind past each other, such as the San Andreas fault in California.`,
        ],
      },
      {
        title: "The Indian plate's journey",
        points: [
          t`The Indian plate carries peninsular India and the continental crust of Australia.`,
          t`India was part of Gondwanaland, and the Tethys Sea separated it from Asia.`,
          t`After Pangaea broke up, India drifted north for millions of years.`,
          t`On the way, about 60 million years ago, floods of lava built the Deccan Traps.`,
          t`India met Asia about 40 to 50 million years ago, and the crust between them crumpled up into the Himalayas.`,
          t`India still pushes north, so the Himalayas are still rising and the region has many earthquakes.`,
        ],
        figure: indiaNorth,
      },
    ],
    worked: {
      prompt: t`Put these events in order, earliest first: (a) India collides with Asia; (b) Pangaea, ringed by Panthalassa, holds all the continents; (c) lava floods build the Deccan Traps; (d) Pangaea splits into Laurasia and Gondwanaland.`,
      steps: [
        t`First, all the continents formed one supercontinent, Pangaea, in one ocean, Panthalassa: (b).`,
        t`Pangaea first split into two, Laurasia and Gondwanaland, and India began to drift north: (d).`,
        t`On its way north, India was flooded with lava that built the Deccan Traps: (c).`,
        t`Last, India met Asia, and the crumpled crust rose as the Himalayas: (a).`,
      ],
      answer: t`(b), (d), (c), (a).`,
    },
    visualSpec: t`A world map with the plates: drag two plates apart, together or past each other and watch a ridge, a trench, fold mountains or a transform fault form at the boundary.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Mixes up Pangaea and its northern half: thinks Laurasia was Wegener's single supercontinent, or the landmass India lay in.",
      remediation: "Pangaea was the single supercontinent. It first split into Laurasia in the north and Gondwanaland in the south, and India lay in Gondwanaland.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Mixes up the land and sea names of Wegener's theory: takes Pangaea for the ocean, or Panthalassa for a landmass.",
      remediation: "Pangaea was the supercontinent; Panthalassa was the one mega-ocean around it. Laurasia and Gondwanaland were land; the Tethys was the sea between them.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Credits Wegener with the later ideas that explain drift: convection currents in the mantle or sea-floor spreading.",
      remediation: "Wegener (1912) blamed the pole-fleeing force and tidal force. Convection currents came from Arthur Holmes in the 1930s, and sea-floor spreading from Harry Hess in 1961.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks the oldest ocean floor lies at the mid-ocean ridges.",
      remediation: "New ocean floor forms at a ridge, so the rocks there are the youngest. They get older the farther they lie from the ridge.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Swaps divergent and convergent boundaries: thinks ridges and new ocean floor form where plates collide, and trenches where they move apart.",
      remediation: "Where plates move apart (divergent), magma rises and builds a mid-ocean ridge and new floor. Where they move together (convergent), one sinks under the other at a trench.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Swaps the Himalayas and the Andes: thinks the Himalayas rise where an oceanic plate sinks under a continent.",
      remediation: "The Himalayas rise where two continental plates, the Indian and the Eurasian, collide. The Andes rise where the oceanic Nazca plate sinks under South America.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Lumps every subduction together: does not tell ocean-ocean convergence, with its trench and island arc, from ocean-continent convergence.",
      remediation: "Where two oceanic plates meet, one sinks and makes a trench and an arc of volcanic islands, as at the Mariana Trench. Where an oceanic plate sinks under a continent, fold mountains rise on land, as in the Andes.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Takes Lemuria, a land bridge once proposed to explain lemurs in India, Madagascar and Africa, for the landmass of drift theory.",
      remediation: "Lemuria was an old guess at a land bridge, not part of drift theory. In drift theory, India lay in Gondwanaland, the southern half of Pangaea.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks the plates move over the liquid outer core.",
      remediation: "The plates are slabs of the lithosphere, and they move over the soft asthenosphere in the upper mantle. The liquid outer core lies far deeper, below about 2,900 km.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks crust is made or destroyed at transform boundaries, as at the other two kinds.",
      remediation: "At a transform boundary, such as the San Andreas fault, plates slide past each other, and crust is neither made nor destroyed.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 40e31625" },
      stem: t`Which one of the following statements about Wegener's continental drift theory is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "wegener" } },
      options: [
        { key: "A", text: t`His supercontinent lay in a single mega-ocean, which he called Pangaea.`, correct: false, misconceptionId: "C02-M2", value: "pangaea_ocean" },
        { key: "B", text: t`He said convection currents in the mantle were the force that moved the continents.`, correct: false, misconceptionId: "C02-M3", value: "convection_force" },
        { key: "C", text: t`Fossils of one reptile in South Africa and Brazil were part of his evidence.`, correct: true, value: "mesosaurus_evidence" },
        { key: "D", text: t`All the continents had once formed one landmass, which he called Laurasia.`, correct: false, misconceptionId: "C02-M1", value: "laurasia_supercontinent" },
      ],
      solution: {
        steps: [
          t`Fossils of *Mesosaurus*, a small reptile, found in South Africa and Brazil were part of Wegener's evidence.`,
          t`His supercontinent was Pangaea, not Laurasia, and the mega-ocean around it was Panthalassa.`,
          t`He blamed the pole-fleeing force and tidal force; convection currents came later, from Arthur Holmes.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 9bd718f8" },
      stem: t`In the theory of continental drift, peninsular India was once part of which one of the following landmasses?`,
      verify: { kind: "value", inputs: {  }, params: { q: "india_home" } },
      options: [
        { key: "A", text: t`Gondwanaland`, correct: true, value: "gondwanaland" },
        { key: "B", text: t`Laurasia`, correct: false, misconceptionId: "C02-M1", value: "laurasia" },
        { key: "C", text: t`Panthalassa`, correct: false, misconceptionId: "C02-M2", value: "panthalassa" },
        { key: "D", text: t`Lemuria`, correct: false, misconceptionId: "C02-M8", value: "lemuria" },
      ],
      solution: {
        steps: [
          t`Pangaea first split into Laurasia in the north and Gondwanaland in the south.`,
          t`India lay in Gondwanaland, with South America, Africa, Australia and Antarctica.`,
          t`Panthalassa was an ocean, and Lemuria an old land-bridge guess, not part of drift theory.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 5d3cf6ff" },
      stem: t`Which one of the following statements about sea-floor spreading is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sea_floor" } },
      options: [
        { key: "A", text: t`The oldest parts of the ocean floor lie along the mid-ocean ridges.`, correct: false, misconceptionId: "C02-M4", value: "oldest_at_ridge" },
        { key: "B", text: t`New ocean floor forms where two plates move towards each other.`, correct: false, misconceptionId: "C02-M5", value: "floor_forms_where_converge" },
        { key: "C", text: t`Wegener put it forward to explain how the continents drift.`, correct: false, misconceptionId: "C02-M3", value: "wegener_spreading" },
        { key: "D", text: t`The ocean floor is far younger than the oldest continental rocks.`, correct: true, value: "floor_younger_than_continents" },
      ],
      solution: {
        steps: [
          t`New floor forms at the ridges, so it is youngest there; the oldest ocean floor is only about 200 million years old.`,
          t`Some continental rocks are more than 3,000 million years old, so the ocean floor is far younger.`,
          t`The floor forms where plates move apart, and sea-floor spreading was Harry Hess's idea (1961), not Wegener's.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice a203240a" },
      stem: t`Which one of the following formed where an oceanic plate sinks under a continental plate?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ocean_continent" } },
      options: [
        { key: "A", text: t`the Mariana Trench`, correct: false, misconceptionId: "C02-M7", value: "mariana_trench" },
        { key: "B", text: t`the Andes`, correct: true, value: "andes" },
        { key: "C", text: t`the Himalayas`, correct: false, misconceptionId: "C02-M6", value: "himalayas" },
        { key: "D", text: t`the Mid-Atlantic Ridge`, correct: false, misconceptionId: "C02-M5", value: "mid_atlantic_ridge" },
      ],
      solution: {
        steps: [
          t`The oceanic Nazca plate sinks under the continental South American plate, and the Andes rise on the land.`,
          t`The Himalayas rise where two continental plates collide; the Mariana Trench is where two oceanic plates meet.`,
          t`The Mid-Atlantic Ridge forms where two plates move apart.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 83e6c2bf" },
      stem: t`Which one of the following statements about the Indian plate is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "indian_plate" } },
      options: [
        { key: "A", text: t`The Himalayas rise where ocean floor is sinking under Asia, as at the Andes.`, correct: false, misconceptionId: "C02-M6", value: "himalaya_ocean_subduction" },
        { key: "B", text: t`When Pangaea split in two, it lay in the northern landmass, Laurasia.`, correct: false, misconceptionId: "C02-M1", value: "india_in_laurasia" },
        { key: "C", text: t`It drifts north over the liquid outer core of the Earth.`, correct: false, misconceptionId: "C02-M9", value: "drifts_over_outer_core" },
        { key: "D", text: t`Its northern edge is where two continental plates converge.`, correct: true, value: "north_edge_continent_collision" },
      ],
      solution: {
        steps: [
          t`The Indian plate's northern edge, along the Himalayas, is where it collides with the continental Eurasian plate.`,
          t`India lay in Gondwanaland, not Laurasia, and its plate moves over the asthenosphere, not the outer core.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2019 Sep aca17958" },
      stem: t`Which one of the following statements about the Earth's plates is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "plates" } },
      options: [
        { key: "A", text: t`Deep ocean trenches form where two plates move apart.`, correct: false, misconceptionId: "C02-M5", value: "trench_where_apart" },
        { key: "B", text: t`Crust is made or destroyed where two plates slide past each other.`, correct: false, misconceptionId: "C02-M10", value: "transform_makes_crust" },
        { key: "C", text: t`The Pacific plate, mostly ocean floor, is one of the major plates.`, correct: true, value: "pacific_major" },
        { key: "D", text: t`The plates slide over the liquid outer core of the Earth.`, correct: false, misconceptionId: "C02-M9", value: "slide_over_outer_core" },
      ],
      solution: {
        steps: [
          t`The Pacific plate is one of the seven major plates, though it is mostly ocean floor.`,
          t`Plates move over the asthenosphere; trenches form where plates move together.`,
          t`At a transform boundary, plates slide past each other and crust is neither made nor destroyed.`,
        ],
      },
    },
  ],
};
