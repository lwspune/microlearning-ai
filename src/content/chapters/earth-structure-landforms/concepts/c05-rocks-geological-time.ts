import type { Concept, Figure, Pt } from "../../../types.ts";
import { timeline } from "../../../../figures/timeline.ts";

const t = String.raw;

/** timeline() prints its ticks as years; these bars count millions of years ago (negative), so print 540, "now", and the unit on the first tick. */
const ago = (f: Figure): Figure => {
  const isTick = (e: Figure["elements"][number]) => e.kind === "label" && /^-?\d+$/.test(e.label ?? "");
  const first = Math.min(...f.elements.filter(isTick).map((e) => Number(e.label)));
  const text = (v: number) => (v === 0 ? "now" : (-v).toLocaleString("en-IN") + (v === first ? " million years ago" : ""));
  return { ...f, elements: f.elements.map((e) => (isTick(e) ? { ...e, label: text(Number(e.label)) } : e)) };
};

/** A dot at `x` on the named row: a bar too short to see, such as the first humans. */
const withPoint = (f: Figure, row: string, x: number, step: number): Figure => {
  const name = f.elements.find((e) => e.kind === "label" && e.label === row) as { at: Pt };
  return { ...f, elements: [...f.elements, { kind: "point", at: [x, name.at[1]], tone: "bad", step }] };
};

/**
 * Intrusive and extrusive igneous rock in one section: a deep body that cooled slowly (large grains) and a lava
 * sheet that cooled fast on the surface. Step n appears with point n of "Igneous rocks".
 */
const igneousDepth: Figure = {
  alt: "A section through the crust. Deep down, a body of magma has cooled slowly into intrusive rock with large grains, such as granite. On the surface, a thin sheet of lava has cooled fast into extrusive rock with fine grains, such as basalt.",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.4] },
  elements: [
    { kind: "area", points: [[0, 0], [10, 0], [10, 4.4], [0, 4.4]], tone: "muted" },
    { kind: "area", points: [[4.55, 1.85], [4.523, 1.998], [4.444, 2.141], [4.316, 2.275], [4.141, 2.396], [3.925, 2.501], [3.675, 2.586], [3.399, 2.649], [3.104, 2.687], [2.8, 2.7], [2.496, 2.687], [2.201, 2.649], [1.925, 2.586], [1.675, 2.501], [1.459, 2.396], [1.284, 2.275], [1.156, 2.141], [1.077, 1.998], [1.05, 1.85], [1.077, 1.702], [1.156, 1.559], [1.284, 1.425], [1.459, 1.304], [1.675, 1.199], [1.925, 1.114], [2.201, 1.051], [2.496, 1.013], [2.8, 1], [3.104, 1.013], [3.399, 1.051], [3.675, 1.114], [3.925, 1.199], [4.141, 1.304], [4.316, 1.425], [4.444, 1.559], [4.523, 1.702]], tone: "bad", step: 3 },
    { kind: "circle", centre: [1.9, 2.2], r: 0.16, tone: "accent", step: 3 },
    { kind: "circle", centre: [2.6, 1.5], r: 0.16, tone: "accent", step: 3 },
    { kind: "circle", centre: [3.3, 2.25], r: 0.16, tone: "accent", step: 3 },
    { kind: "circle", centre: [3.9, 1.6], r: 0.16, tone: "accent", step: 3 },
    { kind: "circle", centre: [2.2, 1.35], r: 0.16, tone: "accent", step: 3 },
    { kind: "circle", centre: [3, 1.85], r: 0.16, tone: "accent", step: 3 },
    { kind: "circle", centre: [1.6, 1.7], r: 0.16, tone: "accent", step: 3 },
    { kind: "circle", centre: [3.7, 2.15], r: 0.16, tone: "accent", step: 3 },
    { kind: "label", at: [4.75, 2.25], label: "Intrusive (plutonic)", labelAt: "e", step: 3 },
    { kind: "label", at: [4.75, 1.55], label: "granite: large grains", labelAt: "e", step: 3 },
    { kind: "area", points: [[5.4, 4.4], [9.8, 4.4], [9.8, 4.8], [5.4, 4.8]], tone: "bad", step: 4 },
    { kind: "label", at: [7.6, 5.35], label: "Extrusive (volcanic)", labelAt: "n", step: 4 },
    { kind: "label", at: [7.6, 4.85], label: "basalt: fine grains", labelAt: "n", step: 4 },
  ],
};

/**
 * Four sedimentary strata, oldest at the bottom, with a fossil in the lowest. Step n appears with point n of
 * "Sedimentary rocks".
 */
const strata: Figure = {
  alt: "Four layers of sedimentary rock stacked on one another: limestone at the bottom, then shale, sandstone and conglomerate on top. A fossil shell lies in the limestone. The bottom layer is the oldest and the top layer the youngest.",
  axes: "none",
  view: { x: [0, 10], y: [-0.7, 5.6] },
  elements: [
    { kind: "area", points: [[0.4, 0.3], [6.4, 0.3], [6.4, 1.4], [0.4, 1.4]], tone: "good", step: 1 },
    { kind: "area", points: [[0.4, 1.4], [6.4, 1.4], [6.4, 2.5], [0.4, 2.5]], tone: "muted", step: 1 },
    { kind: "area", points: [[0.4, 2.5], [6.4, 2.5], [6.4, 3.6], [0.4, 3.6]], tone: "accent", step: 1 },
    { kind: "area", points: [[0.4, 3.6], [6.4, 3.6], [6.4, 4.7], [0.4, 4.7]], tone: "muted", step: 1 },
    { kind: "label", at: [6.6, 0.85], label: "Limestone", labelAt: "e", step: 1 },
    { kind: "label", at: [6.6, 1.95], label: "Shale", labelAt: "e", step: 1 },
    { kind: "label", at: [6.6, 3.05], label: "Sandstone", labelAt: "e", step: 1 },
    { kind: "label", at: [6.6, 4.15], label: "Conglomerate", labelAt: "e", step: 1 },
    { kind: "label", at: [3.4, 4.75], label: "Youngest on top", labelAt: "n", step: 4 },
    { kind: "label", at: [3.4, 0.15], label: "Oldest at the bottom", labelAt: "s", step: 4 },
    { kind: "circle", centre: [1.6, 0.85], r: 0.3, tone: "bad", step: 5 },
    { kind: "label", at: [2, 0.85], label: "Fossil", labelAt: "e", step: 5 },
  ],
};

/**
 * The standard pairs of original rock and metamorphic rock, one row per point of "Metamorphic rocks and their parents".
 */
const metamorphicPairs: Figure = {
  alt: "Five arrows from an original rock to the metamorphic rock it becomes: limestone to marble, sandstone to quartzite, shale to slate, granite to gneiss and coal to graphite.",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.2] },
  elements: [
    { kind: "label", at: [2.2, 5.5], label: "Original rock", labelAt: "n", step: 1, tone: "muted" },
    { kind: "label", at: [7.8, 5.5], label: "Metamorphic rock", labelAt: "n", step: 1, tone: "muted" },
    { kind: "box", at: [2.2, 4.9], w: 3, h: 0.7, label: "Limestone", step: 1, tone: "muted" },
    { kind: "vector", from: [3.85, 4.9], to: [6.15, 4.9], step: 1 },
    { kind: "box", at: [7.8, 4.9], w: 3, h: 0.7, label: "Marble", step: 1, tone: "good" },
    { kind: "box", at: [2.2, 3.8500000000000005], w: 3, h: 0.7, label: "Sandstone", step: 2, tone: "muted" },
    { kind: "vector", from: [3.85, 3.8500000000000005], to: [6.15, 3.8500000000000005], step: 2 },
    { kind: "box", at: [7.8, 3.8500000000000005], w: 3, h: 0.7, label: "Quartzite", step: 2, tone: "good" },
    { kind: "box", at: [2.2, 2.8000000000000003], w: 3, h: 0.7, label: "Shale", step: 3, tone: "muted" },
    { kind: "vector", from: [3.85, 2.8000000000000003], to: [6.15, 2.8000000000000003], step: 3 },
    { kind: "box", at: [7.8, 2.8000000000000003], w: 3, h: 0.7, label: "Slate", step: 3, tone: "good" },
    { kind: "box", at: [2.2, 1.75], w: 3, h: 0.7, label: "Granite", step: 4, tone: "muted" },
    { kind: "vector", from: [3.85, 1.75], to: [6.15, 1.75], step: 4 },
    { kind: "box", at: [7.8, 1.75], w: 3, h: 0.7, label: "Gneiss", step: 4, tone: "good" },
    { kind: "box", at: [2.2, 0.7000000000000002], w: 3, h: 0.7, label: "Coal", step: 5, tone: "muted" },
    { kind: "vector", from: [3.85, 0.7000000000000002], to: [6.15, 0.7000000000000002], step: 5 },
    { kind: "box", at: [7.8, 0.7000000000000002], w: 3, h: 0.7, label: "Graphite", step: 5, tone: "good" },
  ],
};

/**
 * The rock cycle as a flowchart (after Balbharati Std XI Geography, Fig. 2.1, and NCERT Class 11 "Fundamentals of
 * Physical Geography", "Minerals and Rocks"). Step n appears with point n of "The rock cycle".
 */
const rockCycle: Figure = {
  alt: "The rock cycle. Magma cools into igneous rock. Weathering and erosion break rock into sediment. Compaction turns sediment into sedimentary rock. Heat and pressure turn it into metamorphic rock, which melts back into magma. A shortcut arrow shows heat and pressure turning igneous rock straight into metamorphic rock.",
  axes: "none",
  view: { x: [0, 10], y: [0, 8] },
  elements: [
    { kind: "box", at: [2.6, 1], w: 2, h: 0.7, label: "Magma", step: 1, tone: "bad" },
    { kind: "box", at: [1.7, 4.4], w: 2.3, h: 0.7, label: "Igneous", step: 1 },
    { kind: "vector", from: [2.45, 1.4], to: [1.85, 4], step: 1 },
    { kind: "label", at: [1.95, 2.7], label: "cooling", labelAt: "w", step: 1 },
    { kind: "box", at: [5, 7.2], w: 2.6, h: 0.7, label: "Sediment", step: 2, tone: "muted" },
    { kind: "vector", from: [2.6, 4.8], to: [3.75, 6.8], step: 2 },
    { kind: "label", at: [2.95, 6.25], label: "weathering", labelAt: "w", step: 2 },
    { kind: "label", at: [2.75, 5.8], label: "and erosion", labelAt: "w", step: 2 },
    { kind: "box", at: [8, 4.4], w: 2.9, h: 0.7, label: "Sedimentary", step: 3 },
    { kind: "vector", from: [6.25, 6.8], to: [7.45, 4.8], step: 3 },
    { kind: "label", at: [7.15, 6.2], label: "compaction", labelAt: "e", step: 3 },
    { kind: "box", at: [7, 1], w: 2.9, h: 0.7, label: "Metamorphic", step: 4 },
    { kind: "vector", from: [7.9, 4], to: [7.4, 1.4], step: 4 },
    { kind: "label", at: [7.95, 2.95], label: "heat and", labelAt: "e", step: 4 },
    { kind: "label", at: [7.85, 2.5], label: "pressure", labelAt: "e", step: 4 },
    { kind: "vector", from: [5.5, 1], to: [3.65, 1], step: 5 },
    { kind: "label", at: [4.58, 1.1], label: "melting", labelAt: "n", step: 5 },
    { kind: "vector", from: [2.9, 4.05], to: [5.95, 1.4], step: 6, tone: "muted" },
    { kind: "label", at: [4.95, 3.3], label: "heat and", labelAt: "e", step: 6, tone: "muted" },
    { kind: "label", at: [4.95, 2.85], label: "pressure", labelAt: "e", step: 6, tone: "muted" },
  ],
};

/**
 * The Earth's whole history to scale: the Precambrian against the three later eras. Step n appears with point n of
 * "Geological time".
 */
const wholeHistory: Figure = ago(timeline(
  "Two bars to scale, in millions of years ago. The Precambrian runs from 4,600 to 540, nearly nine-tenths of the Earth's history; the three later eras together run from 540 to now, a short bar at the right.",
  [
    { name: "Precambrian", from: -4600, to: -540, step: 2, tone: "muted" },
    { name: "Later eras", from: -540, to: 0, step: 4 },
  ],
  { ticks: [-4600, -540] },
));

/**
 * The three eras of the last 540 million years, with the dinosaurs and the first humans. Step n appears with point n
 * of "Life through the eras".
 */
const laterEras: Figure = withPoint(ago(timeline(
  "Bars in millions of years ago: the Palaeozoic from 540 to 250, the Mesozoic from 250 to 65 and the Cenozoic from 65 to now. A bar for the dinosaurs runs from about 230 to 65, inside the Mesozoic; a dot at the very end of the Cenozoic marks the first humans.",
  [
    { name: "Palaeozoic", from: -540, to: -250, step: 1 },
    { name: "Mesozoic", from: -250, to: -65, step: 2, tone: "good" },
    { name: "Dinosaurs", from: -230, to: -65, step: 3, tone: "bad" },
    { name: "Cenozoic", from: -65, to: 0, step: 4 },
    { name: "First humans", from: -3, to: 0, step: 5, tone: "bad" },
  ],
  { ticks: [-540, -250, -65, 0] },
)), "First humans", -1.5, 5);

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`The white marble of the Taj Mahal was quarried at Makrana in Rajasthan. Yet that rock did not start out as marble. What was it first, and what changed it?`,
    reveal: t`It began as limestone, a sedimentary rock laid down in layers. Buried deep, it was recrystallised by heat and pressure, without melting, into marble: a metamorphic rock.`,
  },
  explanation: {
    intuition: [
      t`A mineral is a natural substance with a fixed make-up; a rock is a mix of one or more minerals.`,
      t`Igneous rocks form when molten rock, magma or lava, cools and hardens.`,
      t`Sedimentary rocks form from bits of older rock and remains of life, laid down in layers.`,
      t`Metamorphic rocks are older rocks changed by heat and pressure, without melting.`,
      t`Over long ages, the rock cycle turns each kind of rock into the others.`,
      t`The Earth is about 4,600 million years old; geologists divide that time into eras.`,
    ],
    formal: [
      {
        title: "Minerals and rocks",
        points: [
          t`A **mineral** is a naturally occurring substance with an orderly atomic structure and a definite chemical make-up.`,
          t`Eight elements make up about 98% of the crust; oxygen and silicon are the most common.`,
          t`**Feldspar** makes up about half of the crust; it is light cream to salmon pink in colour.`,
          t`**Quartz**, found in sand and granite, is hard and nearly insoluble in water; **mica** is common in igneous and metamorphic rocks.`,
          t`**Pyroxene**, green or black, is commonly found in meteorites.`,
          t`A **rock** is a mix of one or more minerals, hard like granite or soft like soapstone; **petrology** studies rocks.`,
        ],
      },
      {
        title: "Igneous rocks",
        points: [
          t`**Igneous** rocks form when molten rock cools and hardens; the name comes from the Latin *ignis*, fire.`,
          t`As they form straight from magma and lava from the Earth's interior, they are called **primary rocks**.`,
          t`Magma that cools slowly, deep in the crust, forms **intrusive** (plutonic) rocks with large grains, such as granite and gabbro.`,
          t`Lava that cools fast at the surface forms **extrusive** (volcanic) rocks with fine grains, such as basalt.`,
          t`Rocks that cool at middle depths, in dykes and sills, are called **hypabyssal**; their grains are of middle size.`,
          t`**Acid** rocks, rich in silica, are light in colour, like granite; **basic** rocks, poorer in silica, are dark, like basalt and gabbro.`,
        ],
        figure: igneousDepth,
      },
      {
        title: "Sedimentary rocks",
        points: [
          t`**Sedimentary** comes from the Latin *sedimentum*, settling: these rocks form from material that settles in layers.`,
          t`Weathering and erosion break older rocks into bits, **sediment**, which water, wind or ice carry away and deposit.`,
          t`Buried under new layers, the sediment is pressed together and cemented into rock: this is **lithification**.`,
          t`The layers, called **strata**, pile up with the oldest at the bottom, unless the rocks are later folded or overturned.`,
          t`Remains of plants and animals buried in the sediment can be kept as **fossils**.`,
          t`Fossils are found mainly in sedimentary rocks; molten rock destroys any remains, so igneous rocks almost never hold them.`,
        ],
        figure: strata,
      },
      {
        title: "Three ways sedimentary rocks form",
        points: [
          t`**Mechanically formed** rocks are made of rock fragments: sandstone (sand), shale (clay and silt), conglomerate (rounded pebbles).`,
          t`**Organically formed** rocks come from the remains of living things: chalk from tiny sea shells, coal from buried plants.`,
          t`**Chemically formed** rocks settle out of water as minerals: halite (rock salt), chert and potash.`,
          t`Limestone can form in all three ways, so NCERT lists it in every group.`,
          t`Coal, petroleum and natural gas are found mainly in sedimentary rocks.`,
        ],
      },
      {
        title: "Metamorphic rocks",
        points: [
          t`**Metamorphic** means 'change of form': these are older rocks changed by heat, pressure and chemically active fluids.`,
          t`The rock stays solid while its minerals recrystallise and rearrange; if it melted, it would become magma instead.`,
          t`**Contact** metamorphism happens next to hot, rising magma; **regional** metamorphism, deep in mountain belts, changes huge areas.`,
          t`Any rock, igneous, sedimentary or metamorphic, can be metamorphosed.`,
          t`In many metamorphic rocks the minerals line up in layers or bands; this is **foliation**, as in slate, schist and gneiss.`,
          t`Rocks made mostly of one mineral, like marble and quartzite, are usually not foliated.`,
        ],
      },
      {
        title: "Metamorphic rocks and their parents",
        points: [
          t`Limestone becomes **marble**, a rock of tightly packed calcite crystals.`,
          t`Sandstone becomes **quartzite**, its quartz grains fused into a very hard rock.`,
          t`Shale becomes **slate**, which splits into thin, flat sheets; with more heat it becomes schist.`,
          t`Granite becomes **gneiss**, its minerals drawn out into light and dark bands.`,
          t`Coal, heated and pressed further, becomes anthracite and finally **graphite**.`,
          t`Marble and quartzite keep their parents' main mineral: calcite in limestone and marble, quartz in sandstone and quartzite.`,
        ],
        figure: metamorphicPairs,
      },
      {
        title: "The rock cycle",
        points: [
          t`Magma that cools and hardens becomes **igneous rock**.`,
          t`At the surface, **weathering and erosion** break any rock into sediment.`,
          t`Sediment is pressed (**compaction**) and cemented into **sedimentary rock**.`,
          t`Deep burial brings **heat and pressure**, which turn it into **metamorphic rock**.`,
          t`Pushed deeper still, rock **melts** back into magma, and the cycle starts again.`,
          t`There are shortcuts: igneous rock can be changed straight into metamorphic rock, and any rock can be weathered or melted.`,
        ],
        figure: rockCycle,
      },
      {
        title: "Geological time",
        points: [
          t`The Earth is about 4,600 million years old; geologists divide this time into **eons**, **eras**, **periods** and **epochs**.`,
          t`The **Precambrian**, from the Earth's start to about 540 million years ago (570 in NCERT's older table), is the oldest and longest division.`,
          t`It covers nearly nine-tenths of the Earth's history; its life was simple: bacteria, blue-green algae and, late on, soft-bodied sea animals.`,
          t`Three eras follow it: the **Palaeozoic**, the **Mesozoic** and the **Cenozoic**, together only about 540 million years.`,
          t`**Radioactive dating** reads a rock's age from the radioactive elements in it, which decay at a steady rate.`,
          t`Layers and fossils give the order of events: lower strata are older, and some fossils mark a particular age.`,
        ],
        figure: wholeHistory,
      },
      {
        title: "Life through the eras",
        points: [
          t`The **Palaeozoic** ('ancient life'), about 540 to 250 million years ago (NCERT: 570 to 245), saw the first fish, land plants and great coal forests.`,
          t`The **Mesozoic** ('middle life'), about 250 to 65 million years ago, is called the age of reptiles.`,
          t`**Dinosaurs** lived in the Mesozoic and died out at its end, about 65 million years ago.`,
          t`The **Cenozoic** ('recent life'), from about 65 million years ago to now, is the age of mammals.`,
          t`The first humans appeared only in the last few million years, long after the dinosaurs had gone.`,
          t`The latest period, the **Quaternary**, has two epochs: the Pleistocene, with its ice ages, and the Holocene, about the last 10,000 years.`,
        ],
        figure: laterEras,
      },
    ],
    worked: {
      prompt: t`A student collects three rocks. (a) A light-coloured rock with large, interlocking crystals of quartz and feldspar. (b) A layered rock of cemented sand grains, with a fossil shell in it. (c) A hard, white rock of tightly packed calcite crystals, with no layers. Name each rock's type and say how it formed.`,
      steps: [
        t`(a) Large crystals mean slow cooling deep in the crust: an intrusive igneous rock, such as granite.`,
        t`Its light colour means it is rich in silica, so it is an acid igneous rock.`,
        t`(b) Layers, cemented grains and a fossil mark a sedimentary rock: sandstone, formed mechanically from sand.`,
        t`(c) Calcite crystals with no layers mean marble, a metamorphic rock made when heat and pressure changed limestone.`,
      ],
      answer: t`(a) Granite, an intrusive igneous rock; (b) sandstone, a sedimentary rock; (c) marble, a metamorphic rock formed from limestone.`,
    },
    visualSpec: t`A rock-cycle board: drag a rock along the arrows (weathering, compaction, heat and pressure, melting, cooling) and watch it change type, with a time bar showing how long each step takes.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Swaps the parents of marble and quartzite: thinks limestone becomes quartzite and sandstone becomes marble.",
      remediation: "Both keep their parent's main mineral: limestone (calcite) becomes marble, and sandstone (quartz sand) becomes quartzite.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Swaps the parents of slate and quartzite: thinks shale becomes quartzite and sandstone becomes slate.",
      remediation: "Shale, a fine-grained rock of clay, becomes slate, which splits into thin sheets. Sandstone, made of quartz sand, becomes the hard rock quartzite.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Over-reads 'primary rocks': thinks every other rock comes straight from igneous rock, so takes granite as the parent of quartzite and other metamorphic rocks, or thinks every igneous rock is older than every sedimentary rock.",
      remediation: "Igneous rocks are called primary because they form straight from magma, not because every rock comes from them or is younger than them. Quartzite comes from sandstone, granite becomes gneiss, and a lava flow can be far younger than the layers it covers.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks igneous rocks cannot be changed into metamorphic rocks, as if only sedimentary rocks were metamorphosed.",
      remediation: "Heat and pressure can change any rock, igneous ones included: granite becomes gneiss. In the rock cycle, igneous rock can be weathered, metamorphosed or melted again.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Reverses cooling speed and grain size: thinks slow cooling deep in the crust gives small grains, and fast cooling at the surface gives large ones.",
      remediation: "Slow cooling at depth gives crystals time to grow, so intrusive rocks like granite have large grains. Lava that cools fast at the surface forms fine-grained rocks like basalt.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Thinks weathering, which breaks rock down at the surface, also builds rock: that it binds sediment into sedimentary rock, or that weathering and decay are agents of metamorphism.",
      remediation: "Weathering only breaks rock down. Sediment becomes rock by lithification, when buried layers are pressed and cemented; metamorphism needs heat, pressure and chemically active fluids, usually deep below the surface.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Mixes up the marks of the rock types: thinks igneous rocks hold fossils, or calls the layering of sedimentary rocks 'foliation'.",
      remediation: "Layers (strata) and fossils are marks of sedimentary rocks; igneous rocks, formed from molten rock, almost never hold fossils. Foliation is minerals lined up in bands by heat and pressure, in metamorphic rocks like slate and gneiss.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Mixes up how sedimentary rocks form: thinks chalk and coal, made from the remains of living things, are chemically formed.",
      remediation: "Chalk (tiny sea shells) and coal (buried plants) are organically formed. Chemically formed rocks, such as halite, chert and potash, settle out of water as minerals.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Reads 'Palaeozoic' (ancient life) as the oldest era, not knowing that the Precambrian came before it.",
      remediation: "The Precambrian is the oldest and longest division, from the Earth's start about 4,600 million years ago to about 540 million years ago. Only then came the Palaeozoic, followed by the Mesozoic and the Cenozoic.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Thinks dinosaurs lived in the Cenozoic, at the same time as the first humans.",
      remediation: "Dinosaurs lived in the Mesozoic and died out at its end, about 65 million years ago. The first humans appeared only in the last few million years, late in the Cenozoic.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2026 Apr 4c2555fa" },
      stem: t`Quartzite is formed by the metamorphism of which one of the following rocks?`,
      verify: { kind: "value", inputs: {  }, params: { q: "quartzite" } },
      options: [
        { key: "A", text: t`Shale`, correct: false, misconceptionId: "C05-M2", value: "shale" },
        { key: "B", text: t`Granite`, correct: false, misconceptionId: "C05-M3", value: "granite" },
        { key: "C", text: t`Sandstone`, correct: true, value: "sandstone" },
        { key: "D", text: t`Limestone`, correct: false, misconceptionId: "C05-M1", value: "limestone" },
      ],
      solution: {
        steps: [
          t`Quartzite is made of quartz, like the sand grains of sandstone: heat and pressure fuse the grains together.`,
          t`Limestone becomes marble, shale becomes slate, and granite becomes gneiss.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2026 Sep bfb8a33e" },
      stem: t`Which one of the following statements about igneous rocks is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "igneous" } },
      options: [
        { key: "A", text: t`They are called primary rocks, as they form straight from magma and lava.`, correct: true, value: "ig_primary" },
        { key: "B", text: t`Once formed, they cannot be changed into metamorphic rocks by heat and pressure.`, correct: false, misconceptionId: "C05-M4", value: "ig_no_metamorphism" },
        { key: "C", text: t`Magma that cools slowly at great depths forms rocks with very small grains.`, correct: false, misconceptionId: "C05-M5", value: "ig_deep_small_grains" },
        { key: "D", text: t`Fossils of plants and animals are commonly found in them.`, correct: false, misconceptionId: "C05-M7", value: "ig_layers_fossils" },
      ],
      solution: {
        steps: [
          t`Igneous rocks form straight from magma and lava from the Earth's interior, so they are called primary rocks.`,
          t`Heat and pressure can still change them (granite becomes gneiss); slow cooling at depth gives large grains; and they almost never hold fossils.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2026 Apr 794291a8" },
      stem: t`Which one of the following statements about sedimentary rocks is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sedimentary" } },
      options: [
        { key: "A", text: t`Weathering binds their loose grains into solid rock; this is called lithification.`, correct: false, misconceptionId: "C05-M6", value: "sed_weathering_binds" },
        { key: "B", text: t`Their layers are called foliation, the bands that heat and pressure produce.`, correct: false, misconceptionId: "C05-M7", value: "sed_layers_foliation" },
        { key: "C", text: t`Chalk and coal usually form chemically, from minerals that settle out of water.`, correct: false, misconceptionId: "C05-M8", value: "sed_chalk_coal_chemical" },
        { key: "D", text: t`They often hold fossils, as remains of living things get buried in the sediment.`, correct: true, value: "sed_fossils" },
      ],
      solution: {
        steps: [
          t`Remains of plants and animals buried in sediment are kept as fossils, so sedimentary rocks often hold them.`,
          t`Sediment becomes rock by lithification, not weathering; foliation belongs to metamorphic rocks; chalk and coal are organically formed.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2018 Sep 16a62e8d" },
      stem: t`Which one of the following statements about metamorphic rocks is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "metamorphic" } },
      options: [
        { key: "A", text: t`They form at the surface, as weathering and decay slowly change a rock.`, correct: false, misconceptionId: "C05-M6", value: "met_weathering" },
        { key: "B", text: t`They form when heat, pressure and hot fluids change a solid rock.`, correct: true, value: "met_heat_pressure_fluids" },
        { key: "C", text: t`Marble forms from sandstone, and quartzite forms from limestone.`, correct: false, misconceptionId: "C05-M1", value: "met_marble_from_sandstone" },
        { key: "D", text: t`They all form from igneous rocks, the primary rocks, such as granite.`, correct: false, misconceptionId: "C05-M3", value: "met_all_from_igneous" },
      ],
      solution: {
        steps: [
          t`Metamorphic rocks form when heat, pressure and chemically active fluids change a solid rock without melting it.`,
          t`Weathering is not an agent of metamorphism; any rock can be metamorphosed; marble comes from limestone and quartzite from sandstone.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2023 Sep 374808ba" },
      stem: t`Which one of the following statements about the Earth's history is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "time" } },
      options: [
        { key: "A", text: t`The Palaeozoic, whose name means 'ancient life', is the oldest era of all.`, correct: false, misconceptionId: "C05-M9", value: "time_palaeozoic_oldest" },
        { key: "B", text: t`Dinosaurs lived in the Cenozoic era, at the same time as the first humans.`, correct: false, misconceptionId: "C05-M10", value: "time_dinosaurs_cenozoic" },
        { key: "C", text: t`Igneous rocks, being the primary rocks, are always older than sedimentary rocks.`, correct: false, misconceptionId: "C05-M3", value: "time_igneous_older" },
        { key: "D", text: t`Rocks can be dated from the radioactive elements in them, which decay steadily.`, correct: true, value: "time_radioactive" },
      ],
      solution: {
        steps: [
          t`Radioactive elements in a rock decay at a steady rate, so the amount left gives the rock's age.`,
          t`The Precambrian is older than the Palaeozoic; dinosaurs lived in the Mesozoic, long before the first humans; and a lava flow can be younger than the layers it covers.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2022 Apr 60733a51" },
      stem: t`Which one of the following statements about the rock cycle is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cycle" } },
      options: [
        { key: "A", text: t`Lava that cools quickly at the surface forms rock with large mineral grains.`, correct: false, misconceptionId: "C05-M5", value: "cycle_fast_large" },
        { key: "B", text: t`Metamorphic rock, once raised and weathered, can end up in new sedimentary rock.`, correct: true, value: "cycle_meta_to_sed" },
        { key: "C", text: t`Igneous rock can melt back into magma, but it can never turn into metamorphic rock.`, correct: false, misconceptionId: "C05-M4", value: "cycle_igneous_never_meta" },
        { key: "D", text: t`Under heat and pressure, shale turns into quartzite and sandstone into slate.`, correct: false, misconceptionId: "C05-M2", value: "cycle_shale_quartzite" },
      ],
      solution: {
        steps: [
          t`Uplift brings metamorphic rock to the surface, where weathering breaks it into sediment that can become new sedimentary rock.`,
          t`Igneous rock can be metamorphosed too; shale becomes slate and sandstone quartzite; and lava that cools fast has fine grains.`,
        ],
      },
    },
  ],
};
