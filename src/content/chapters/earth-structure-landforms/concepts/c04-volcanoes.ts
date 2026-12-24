import type { Concept, Figure } from "../../../types.ts";
import { geo, indiaFigure } from "../../../../figures/maps/india.ts";
import { BALBHARATI_XI_GEO, bookFigure } from "../../../../figures/book.ts";

const t = String.raw;

/**
 * A volcano in section: magma chamber, vent, crater, a lava flow and a cloud of ash and gases. Step n appears with
 * point n of "What a volcano is".
 */
const anatomy: Figure = {
  alt: "A volcano in section. Below the ground lies a magma chamber; a pipe, the vent, runs up from it through the cone to a funnel-shaped crater at the top. Lava flows down one side of the cone, and a cloud of ash and gases rises above the crater.",
  axes: "none",
  view: { x: [0, 10], y: [0, 7] },
  elements: [
    { kind: "area", points: [[0, 0], [10, 0], [10, 2], [0, 2]], tone: "muted", step: 1 },
    { kind: "area", points: [[1.4, 2], [4.4, 5], [4.75, 4.6], [5.25, 4.6], [5.6, 5], [8.6, 2]], tone: "muted", step: 1 },
    { kind: "area", points: [[6.5, 0.9], [6.477, 0.987], [6.41, 1.071], [6.299, 1.15], [6.149, 1.221], [5.964, 1.283], [5.75, 1.333], [5.513, 1.37], [5.26, 1.392], [5, 1.4], [4.74, 1.392], [4.487, 1.37], [4.25, 1.333], [4.036, 1.283], [3.851, 1.221], [3.701, 1.15], [3.59, 1.071], [3.523, 0.987], [3.5, 0.9], [3.523, 0.813], [3.59, 0.729], [3.701, 0.65], [3.851, 0.579], [4.036, 0.517], [4.25, 0.467], [4.487, 0.43], [4.74, 0.408], [5, 0.4], [5.26, 0.408], [5.513, 0.43], [5.75, 0.467], [5.964, 0.517], [6.149, 0.579], [6.299, 0.65], [6.41, 0.729], [6.477, 0.813]], tone: "bad", step: 2 },
    { kind: "label", at: [6.6, 0.9], label: "Magma chamber", labelAt: "e", step: 2 },
    { kind: "area", points: [[4.85, 1.3], [5.15, 1.3], [5.15, 4.6], [4.85, 4.6]], tone: "bad", step: 3 },
    { kind: "label", at: [5.2, 3.3], label: "Vent", labelAt: "e", step: 3 },
    { kind: "label", at: [4.35, 5], label: "Crater", labelAt: "w", step: 3 },
    { kind: "area", points: [[5.6, 5], [7.7, 2.9], [7.82, 3.02], [5.68, 5.12]], tone: "bad", step: 4 },
    { kind: "label", at: [7.85, 3.15], label: "Lava", labelAt: "e", step: 4 },
    { kind: "circle", centre: [4.6, 5.75], r: 0.35, tone: "muted", dashed: true, step: 5 },
    { kind: "circle", centre: [5.3, 6.15], r: 0.4, tone: "muted", dashed: true, step: 5 },
    { kind: "circle", centre: [4.75, 6.45], r: 0.3, tone: "muted", dashed: true, step: 5 },
    { kind: "label", at: [5.8, 6.2], label: "Ash and gases", labelAt: "e", step: 5 },
  ],
};

/**
 * Central and fissure eruptions side by side (after Balbharati Std XI Geography, Figs. 1.12 and 1.13). Step n appears
 * with point n of "Two ways to sort volcanoes".
 */
const centralFissure: Figure = {
  alt: "Two kinds of eruption. Left: a central volcano, a cone with one vent through its middle. Right: a fissure eruption, lava pouring from a long crack in flat ground and spreading out in a sheet on both sides.",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.2] },
  elements: [
    { kind: "area", points: [[0, 0], [10, 0], [10, 1], [0, 1]], tone: "muted", step: 2 },
    { kind: "area", points: [[0.6, 1], [2.4, 2.9], [2.9, 2.9], [4.7, 1]], tone: "muted", step: 2 },
    { kind: "area", points: [[2.52, 0], [2.78, 0], [2.78, 2.9], [2.52, 2.9]], tone: "bad", step: 2 },
    { kind: "label", at: [2.65, 3], label: "Central vent", labelAt: "n", step: 2 },
    { kind: "area", points: [[7.47, 0], [7.73, 0], [7.73, 1], [7.47, 1]], tone: "bad", step: 3 },
    { kind: "area", points: [[5.6, 1], [9.6, 1], [9.6, 1.22], [5.6, 1.22]], tone: "bad", step: 3 },
    { kind: "vector", from: [7.3, 1.55], to: [5.9, 1.55], tone: "bad", step: 3 },
    { kind: "vector", from: [7.9, 1.55], to: [9.3, 1.55], tone: "bad", step: 3 },
    { kind: "label", at: [7.6, 1.6], label: "Fissure", labelAt: "n", step: 3 },
  ],
};

/**
 * Shield and composite volcano profiles on one scale (after NCERT Class 11 "Fundamentals of Physical Geography", ch. 3).
 * Step n appears with point n of "Shield and composite volcanoes".
 */
const shieldComposite: Figure = {
  alt: "Two volcano profiles on the same scale. Top: a shield volcano, very broad with gentle slopes, built of runny basalt. Bottom: a composite volcano, a narrower, steep cone built of layers of lava and ash.",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.3] },
  elements: [
    { kind: "area", points: [[0.4, 3.6], [0.63, 3.624], [0.86, 3.67], [1.09, 3.729], [1.32, 3.795], [1.55, 3.866], [1.78, 3.94], [2.01, 4.015], [2.24, 4.09], [2.47, 4.162], [2.7, 4.231], [2.93, 4.296], [3.16, 4.357], [3.39, 4.411], [3.62, 4.46], [3.85, 4.502], [4.08, 4.537], [4.31, 4.564], [4.54, 4.584], [4.77, 4.596], [5, 4.6], [5.23, 4.596], [5.46, 4.584], [5.69, 4.564], [5.92, 4.537], [6.15, 4.502], [6.38, 4.46], [6.61, 4.411], [6.84, 4.357], [7.07, 4.296], [7.3, 4.231], [7.53, 4.162], [7.76, 4.09], [7.99, 4.015], [8.22, 3.94], [8.45, 3.866], [8.68, 3.795], [8.91, 3.729], [9.14, 3.67], [9.37, 3.624], [9.6, 3.6]], tone: "muted", step: 2 },
    { kind: "label", at: [5, 4.6], label: "Shield volcano", labelAt: "n", step: 2 },
    { kind: "label", at: [5, 3.66], label: "runny basalt", labelAt: "n", step: 2, tone: "muted" },
    { kind: "area", points: [[2.6, 0.4], [2.81, 0.435], [3.02, 0.521], [3.23, 0.652], [3.44, 0.823], [3.65, 1.032], [3.86, 1.277], [4.07, 1.558], [4.28, 1.872], [4.49, 2.22], [4.7, 2.6], [5.3, 2.6], [5.51, 2.22], [5.72, 1.872], [5.93, 1.558], [6.14, 1.277], [6.35, 1.032], [6.56, 0.823], [6.77, 0.652], [6.98, 0.521], [7.19, 0.435], [7.4, 0.4]], tone: "muted", step: 5 },
    { kind: "label", at: [5, 2.6], label: "Composite volcano", labelAt: "n", step: 5 },
    { kind: "curve", points: [[3.176, 0.4], [3.336, 0.427], [3.495, 0.492], [3.655, 0.592], [3.814, 0.721], [3.974, 0.88], [4.134, 1.067], [4.293, 1.28], [4.453, 1.519], [4.612, 1.783], [4.772, 2.072], [5.228, 2.072], [5.388, 1.783], [5.547, 1.519], [5.707, 1.28], [5.866, 1.067], [6.026, 0.88], [6.186, 0.721], [6.345, 0.592], [6.505, 0.492], [6.664, 0.427], [6.824, 0.4]], tone: "bad", step: 6 },
    { kind: "curve", points: [[3.752, 0.4], [3.861, 0.418], [3.97, 0.463], [4.08, 0.531], [4.189, 0.62], [4.298, 0.729], [4.407, 0.856], [4.516, 1.002], [4.626, 1.165], [4.735, 1.346], [4.844, 1.544], [5.156, 1.544], [5.265, 1.346], [5.374, 1.165], [5.484, 1.002], [5.593, 0.856], [5.702, 0.729], [5.811, 0.62], [5.92, 0.531], [6.03, 0.463], [6.139, 0.418], [6.248, 0.4]], tone: "bad", step: 6 },
    { kind: "label", at: [6.2, 1.95], label: "lava and ash", labelAt: "e", step: 6, tone: "muted" },
  ],
};

/**
 * A caldera with its lost summit dashed, and flood basalt sheets stepped at their edges, fed from a fissure. Step n
 * appears with point n of "Calderas, flood basalts and ridges".
 */
const calderaFlood: Figure = {
  alt: "Left: a caldera, a wide basin in the top of a volcano; dashed lines show the summit that collapsed, and a lake fills the basin. Right: flood basalt, flat sheets of lava stacked one on another, their edges worn back into steps, fed from a fissure below.",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    { kind: "area", points: [[0, 0], [10, 0], [10, 0.6], [0, 0.6]], tone: "muted", step: 1 },
    { kind: "area", points: [[0.2, 0.6], [1.6, 2.2], [1.85, 2.3], [2.2, 1.5], [3, 1.5], [3.35, 2.3], [3.6, 2.2], [5, 0.6]], tone: "muted", step: 1 },
    { kind: "segment", from: [1.85, 2.3], to: [2.6, 3.6], step: 1, tone: "muted", dashed: true },
    { kind: "segment", from: [3.35, 2.3], to: [2.6, 3.6], step: 1, tone: "muted", dashed: true },
    { kind: "label", at: [2.6, 3.6], label: "lost summit", labelAt: "n", step: 1, tone: "muted" },
    { kind: "area", points: [[2.25, 1.6], [2.95, 1.6], [3.13, 1.95], [2.07, 1.95]], tone: "accent", step: 2 },
    { kind: "label", at: [2.6, 1.45], label: "Caldera", labelAt: "s", step: 2 },
    { kind: "area", points: [[8.6, 0], [8.8, 0], [8.8, 0.6], [8.6, 0.6]], tone: "bad", step: 3 },
    { kind: "area", points: [[5.4, 0.6], [9.9, 0.6], [9.9, 1.1], [5.4, 1.1]], tone: "muted", step: 4 },
    { kind: "area", points: [[5.9, 1.1], [9.9, 1.1], [9.9, 1.6], [5.9, 1.6]], tone: "muted", step: 4 },
    { kind: "area", points: [[6.4, 1.6], [9.9, 1.6], [9.9, 2.1], [6.4, 2.1]], tone: "muted", step: 4 },
    { kind: "area", points: [[6.9, 2.1], [9.9, 2.1], [9.9, 2.6], [6.9, 2.6]], tone: "muted", step: 4 },
    { kind: "segment", from: [5.4, 1.1], to: [9.9, 1.1], step: 4, tone: "bad" },
    { kind: "segment", from: [5.9, 1.6], to: [9.9, 1.6], step: 4, tone: "bad" },
    { kind: "segment", from: [6.4, 2.1], to: [9.9, 2.1], step: 4, tone: "bad" },
    { kind: "label", at: [8.4, 2.6], label: "Basalt sheets", labelAt: "n", step: 4 },
    { kind: "label", at: [8.5, 0.3], label: "Fissure", labelAt: "w", step: 3 },
  ],
};

/**
 * India's volcanoes: Barren Island and Narcondam in the Andaman Sea, with Port Blair for reference, and a point on the
 * Deccan Traps (19.9 N 74.6 E, between Nashik and Aurangabad). Coordinates: Barren Island 12.28 N 93.86 E, Narcondam 13.43 N 94.27 E, Port Blair
 * 11.62 N 92.73 E. Step n appears with point n of "India's volcanoes".
 */
const indiaVolcanoes: Figure = indiaFigure(
  "A map of India. In the Andaman Sea, east of the Andaman Islands, Barren Island is marked north-east of Port Blair, with Narcondam to its north. On the mainland, a point on the Maharashtra plateau marks the Deccan Traps.",
  [
    { kind: "point", at: geo(93.86, 12.28), label: "Barren Island", labelAt: "se", tone: "bad", step: 1 },
    { kind: "point", at: geo(92.73, 11.62), label: "Port Blair", labelAt: "w", tone: "muted", step: 1 },
    { kind: "point", at: geo(94.27, 13.43), label: "Narcondam", labelAt: "ne", step: 2 },
    { kind: "point", at: geo(74.6, 19.9), label: "Deccan Traps", labelAt: "e", step: 3 },
  ],
  { lon: [67, 104], lat: [6, 38] },
);

/**
 * A sill and a dyke in layered rock above a magma body; the dyke feeds a lava flow at the surface. Step n appears with
 * point n of "Lopoliths, phacoliths, sills and dykes".
 */
const sillDyke: Figure = {
  alt: "Layered rock in section above a body of magma. On the left a dyke rises as a narrow upright wall cutting across the layers and feeds a lava flow on the surface. On the right a feeder pipe leads up to a sill, a flat sheet squeezed in between two layers.",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.6] },
  elements: [
    { kind: "area", points: [[0, 0.8], [10, 0.8], [10, 4.2], [0, 4.2]], tone: "muted", step: 1 },
    { kind: "segment", from: [0, 1.65], to: [10, 1.65], step: 1, tone: "muted" },
    { kind: "segment", from: [0, 2.5], to: [10, 2.5], step: 1, tone: "muted" },
    { kind: "segment", from: [0, 3.35], to: [10, 3.35], step: 1, tone: "muted" },
    { kind: "area", points: [[0, 0], [10, 0], [10, 0.8], [0, 0.8]], tone: "bad", step: 1 },
    { kind: "label", at: [5, 0.12], label: "Magma", labelAt: "n", step: 1 },
    { kind: "label", at: [9.9, 3.75], label: "Rock layers", labelAt: "w", step: 1 },
    { kind: "area", points: [[6.55, 0.8], [6.8, 0.8], [6.8, 2.5], [6.55, 2.5]], tone: "bad", step: 4 },
    { kind: "area", points: [[5.2, 2.42], [9.6, 2.42], [9.6, 2.72], [5.2, 2.72]], tone: "bad", step: 4 },
    { kind: "label", at: [7.4, 2.72], label: "Sill", labelAt: "n", step: 4 },
    { kind: "area", points: [[2.6, 0.8], [2.9, 0.8], [2.9, 4.2], [2.6, 4.2]], tone: "bad", step: 5 },
    { kind: "label", at: [2.95, 1.9], label: "Dyke", labelAt: "e", step: 5 },
    { kind: "area", points: [[0.6, 4.2], [5, 4.2], [5, 4.45], [0.6, 4.45]], tone: "bad", step: 6 },
    { kind: "label", at: [2.75, 4.45], label: "Lava flow", labelAt: "n", step: 6 },
  ],
};

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`Most of the Maharashtra plateau is volcanic rock, the Deccan Traps. Yet it has no tall volcanic cone like Mount Fuji. Why not?`,
    reveal: t`The lava did not come from one vent. Very fluid basalt poured out of long cracks and spread in flat sheets, layer on layer, over a huge area. That builds a plateau, not a cone.`,
  },
  explanation: {
    intuition: [
      t`A volcano is where molten rock from deep inside the Earth breaks out at the surface.`,
      t`How runny the lava is decides the shape: runny lava spreads far, thick lava piles up near the vent.`,
      t`Runny basalt builds broad, gentle shields; thick lava with ash builds steep, layered cones.`,
      t`Some lava pours from long cracks and floods whole regions, as in the Deccan Traps.`,
      t`Most volcanoes lie along plate boundaries; a few, like Hawaii's, rise over hot spots.`,
      t`Magma that never reaches the surface cools underground into batholiths, laccoliths, sills and dykes.`,
    ],
    formal: [
      {
        title: "What a volcano is",
        points: [
          t`A **volcano** is an opening in the crust through which gases, molten rock and solid fragments come out on to the surface.`,
          t`The molten rock comes from the **asthenosphere**, a weak zone in the upper mantle, and gathers in a **magma chamber**.`,
          t`It rises through a pipe, the **vent**, to a funnel-shaped mouth at the top, the **crater**.`,
          t`Molten rock below the surface is **magma**; once it reaches the surface it is **lava**.`,
          t`Solid fragments blown out are **pyroclasts**: dust, ash, angular pieces called **breccia**, and **volcanic bombs**, lava blobs that harden in the air.`,
          t`The gases include water vapour and compounds of sulphur and nitrogen; they rise in a dark, cauliflower-shaped cloud.`,
        ],
        figure: anatomy,
      },
      {
        title: "Two ways to sort volcanoes",
        points: [
          t`By where the lava comes out, Balbharati sorts volcanoes into two types: central and fissure.`,
          t`A **central** (conical) volcano erupts through one vent and builds a cone around it.`,
          t`A **fissure** volcano pours lava out of a long crack in the crust and spreads it in sheets, not a cone.`,
          t`By how often they erupt, volcanoes are active, dormant or extinct.`,
          t`An **active** volcano is erupting now, or has erupted in the recent past.`,
          t`A **dormant** volcano has been quiet for a long time but may erupt again; an **extinct** one is not expected to erupt again.`,
        ],
        figure: centralFissure,
      },
      {
        title: "Shield and composite volcanoes",
        points: [
          t`Lava rich in silica (**acidic**) is thick and moves slowly; lava poor in silica (**basic**), such as basalt, is runny and flows far.`,
          t`**Shield volcanoes** are built of very fluid basalt, so they spread wide with gentle slopes, like a shield laid on the ground.`,
          t`Barring the flood basalts, shield volcanoes are the largest volcanoes on Earth; the Hawaiian volcanoes are the best-known examples.`,
          t`Their eruptions are usually gentle; they turn explosive if water gets into the vent.`,
          t`**Composite volcanoes** erupt cooler, thicker lava than basalt, often explosively, with large amounts of ash and pyroclasts.`,
          t`Layers of lava, ash and cinders pile up near the vent into a steep cone, such as Mount Fuji or Mount St. Helens.`,
        ],
        figure: shieldComposite,
      },
      {
        title: "Calderas, flood basalts and ridges",
        points: [
          t`**Calderas** come from the most explosive volcanoes, which blow out so much that they collapse on themselves instead of building a tall cone.`,
          t`The collapse leaves a wide, deep basin, which can be about 10 km across and may later fill to form a lake.`,
          t`**Flood basalt provinces** form where very fluid lava pours out, often from long fissures, and flows for long distances.`,
          t`Flow piles on flow, some over 50 m thick, until thousands of square kilometres lie under basalt.`,
          t`The **Deccan Traps**, which cover most of the Maharashtra plateau, are a very large flood basalt province.`,
          t`**Mid-ocean ridge volcanoes** erupt along the centre of the ridges, a system over 70,000 km long running through every ocean basin.`,
        ],
        figure: calderaFlood,
      },
      {
        title: "Landforms built at the surface",
        points: [
          t`A **lava dome** forms where lava piles up round the vent: acidic lava makes high, steep domes; basic lava makes low, broad ones.`,
          t`A **lava plateau** forms where fissures pour out lava over a huge area; the Deccan Trap is one.`,
          t`A **crater lake** forms when rainwater fills the crater of a volcano, usually an extinct one.`,
          t`A **volcanic plug** is lava that hardened in the volcano's neck; it is left standing as a tower when the softer cone wears away.`,
          t`A **cinder cone** is a steep hill of ash, cinders (bubbly lava fragments) and breccia piled round the vent, such as Monte Nuovo in Italy.`,
          t`A crater is the funnel-shaped mouth of the vent; a caldera is the far wider basin left by a collapse.`,
        ],
        figure: bookFigure({ src: "/figures/earth-structure-landforms/lava-plateau.webp", ratio: 1.756, book: BALBHARATI_XI_GEO, fig: "Fig. 1.15", alt: "The textbook's photograph of a lava plateau: a steep hillside built of flat-lying layers of hardened lava, one above another" }),
      },
      {
        title: "Where volcanoes occur",
        points: [
          t`Most volcanoes lie where plates move apart or where one plate sinks under another; transform faults, where plates slide past, have few.`,
          t`Where plates move apart, magma wells up into the gap: the **Mid-Atlantic belt** follows the ridge, and Iceland is its most active part.`,
          t`Where one plate sinks under another, at a **subduction zone**, rock melts and feeds chains of explosive composite volcanoes.`,
          t`The **Circum-Pacific belt**, the 'Ring of Fire', runs round the edges of the Pacific Ocean, with such volcanoes: Fuji, Mount St. Helens, Pinatubo and Mayon.`,
          t`The **Mid-continental belt** runs through the Alpine mountain chains, the Mediterranean (Etna, Stromboli) and the rift valleys of East Africa.`,
          t`A **hot spot** is a plume of hot mantle under a plate; the Hawaiian volcanoes rose over one, far from any plate boundary.`,
        ],
      },
      {
        title: "India's volcanoes",
        points: [
          t`**Barren Island**, in the Andaman Sea north-east of Port Blair, is India's only active volcano; it has erupted many times since 1991.`,
          t`**Narcondam**, an island volcano to its north, has no confirmed eruption in recorded history and is usually called dormant.`,
          t`The **Deccan Traps** are sheets of basalt laid down by fissure eruptions at the end of the Cretaceous period.`,
          t`The lava spread in nearly horizontal sheets; worn back, their edges form steps, which gave the name 'trap', from the Swedish word for stairs.`,
          t`Barren Island and Narcondam stand on a volcanic arc, where the Indian plate sinks under the plate to its east.`,
          t`The Deccan basalt weathers into black **regur** soil, which holds moisture and suits cotton.`,
        ],
        figure: indiaVolcanoes,
      },
      {
        title: "Intrusive forms: deep bodies",
        points: [
          t`Magma that cools on reaching the surface forms **volcanic rocks**; magma that cools inside the crust forms **plutonic rocks**.`,
          t`The shapes that magma takes as it cools inside the crust are called **intrusive forms**.`,
          t`A **batholith** is a huge body of granite that cools deep in the crust; it is the cooled part of a magma chamber.`,
          t`Batholiths cover large areas, may reach several kilometres down, and appear at the surface only after erosion strips the rocks above.`,
          t`A **laccolith** is a dome of intrusive rock, smaller than a batholith, with a level base, fed from below by a pipe-like conduit (NCERT spells it 'lacolith').`,
          t`Many granite domes of the Karnataka plateau, now peeled by weathering (exfoliated), are laccoliths or batholiths.`,
        ],
      },
      {
        title: "Lopoliths, phacoliths, sills and dykes",
        points: [
          t`Rising magma may also spread sideways wherever it finds a weak plane between rock layers.`,
          t`A **lopolith** is a saucer-shaped body, concave to the sky (NCERT spells it 'lapolith').`,
          t`A **phacolith** is a wavy mass lying in the down-folds or up-folds (synclines, anticlines) of folded rocks, fed from below.`,
          t`A **sill** is a near-horizontal body lying along the layers; NCERT calls the thinner ones **sheets** and the thicker ones sills.`,
          t`A **dyke** forms when magma fills a crack and cools almost perpendicular to the ground, as a wall cutting across the layers.`,
          t`Dykes are the commonest intrusive forms in western Maharashtra, and are thought to have fed the lava of the Deccan Traps.`,
        ],
        figure: sillDyke,
      },
    ],
    worked: {
      prompt: t`A geologist describes three volcanic areas. (a) Very fluid basalt has built a broad mountain with gentle slopes, far from any plate boundary. (b) Explosive eruptions have piled lava and ash in layers into a steep cone above a subduction zone. (c) Fluid basalt has poured from long cracks in flat sheets over thousands of square kilometres, with no cone. Name the type of each, and say what feeds (a).`,
      steps: [
        t`(a) Runny basalt spreads far before it hardens, so it builds gentle slopes: a shield volcano.`,
        t`It lies far from any plate boundary, so its magma comes from a hot spot, a plume of hot mantle under the plate.`,
        t`(b) Thick lava and ash pile up near the vent in layers, so the cone is steep: a composite volcano, typical of subduction zones.`,
        t`(c) Lava from long fissures, spread in sheets with no cone, makes a flood basalt province, like the Deccan Traps.`,
      ],
      answer: t`(a) A shield volcano, fed by a hot spot; (b) a composite volcano; (c) a flood basalt province.`,
    },
    visualSpec: t`A volcano builder: slide the lava from runny basalt to thick, silica-rich lava and watch the cone grow from a broad shield to a steep composite cone, then cut it open to see sills and dykes.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Swaps shield and composite volcanoes: thinks shield volcanoes are steep, explosive cones of ash and cinders, and composite volcanoes broad, gentle cones of very fluid lava.",
      remediation: "Shield volcanoes are built of very fluid basalt, which spreads far, so their slopes are gentle; Hawaii's are the best known. Composite volcanoes erupt thicker lava, often explosively, and lava, ash and pyroclasts pile up in layers near the vent as a steep cone.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Mixes up shield volcanoes with flood basalt provinces: thinks the Hawaiian shields are flood basalts, or that the Deccan Traps grew from one broad shield volcano's central vent.",
      remediation: "Both erupt fluid basalt, but a shield volcano builds one broad mountain round a summit vent. A flood basalt province, such as the Deccan Traps, is lava poured from long fissures in flat sheets over thousands of square kilometres, with no cone.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks a caldera is a tall volcano built up by repeated explosive eruptions, not the wide basin left when a volcano collapses on itself.",
      remediation: "A caldera is a wide, deep basin, which can be about 10 km across, left when a very explosive volcano collapses on itself. It builds no tall cone, and it may later fill to form a lake.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Thinks volcanoes form along every kind of plate boundary, transform faults such as the San Andreas fault included.",
      remediation: "Volcanoes form where plates move apart, as at mid-ocean ridges, and where one plate sinks under another, at subduction zones. Along transform faults the plates only slide past each other, and there are few volcanoes.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C04-M5",
      mistake: "Thinks volcanoes form only at plate boundaries, so places the Hawaiian volcanoes on a mid-ocean ridge.",
      remediation: "Some volcanoes rise far from any boundary, over a hot spot: a plume of hot mantle under a moving plate. The Hawaiian volcanoes formed this way, in the middle of the Pacific plate.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C04-M6",
      mistake: "Mixes up forms that cool inside the crust with those built on the surface: takes intrusive bodies (batholiths, sills, granite domes) for lava domes and lava plateaus.",
      remediation: "Lava that comes out on the surface builds cones, lava domes and lava plateaus. Magma that cools inside the crust makes intrusive forms, such as batholiths, laccoliths, sills and dykes, seen at the surface only after erosion.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Confuses the batholith with the laccolith: thinks the laccolith is the huge, deep granite body, the cooled part of a magma chamber.",
      remediation: "A batholith is the huge, deep granite body, the cooled part of a magma chamber. A laccolith is a dome, smaller than a batholith, with a level base, fed from below by a pipe-like conduit.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Swaps sills and dykes: thinks a dyke is a flat, near-horizontal body and a sill an upright wall.",
      remediation: "A dyke cools in a crack almost perpendicular to the ground, as a wall cutting across the rock layers. A sill spreads along a weak plane between layers as a near-horizontal body.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Thinks Narcondam, not Barren Island, is India's active volcano, erupting often.",
      remediation: "Barren Island, in the Andaman Sea, is India's only active volcano, and has erupted many times since 1991. Narcondam, to its north, has no confirmed eruption in recorded history and is usually called dormant.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Mixes up the shapes of the intrusive bodies: does not know that a lopolith is a saucer, concave to the sky, and takes it for a dome or a flat, level sheet.",
      remediation: "A lopolith is a saucer-shaped body, concave to the sky. A dome-shaped body with a level base is a laccolith, a vast deep dome of granite is a batholith, and a flat, near-horizontal sheet is a sill.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2026 Sep 465fc3c3" },
      stem: t`The Hawaiian volcanoes are the most famous examples of`,
      verify: { kind: "value", inputs: {  }, params: { q: "hawaii" } },
      options: [
        { key: "A", text: t`composite volcanoes`, correct: false, misconceptionId: "C04-M1", value: "composite_volcanoes" },
        { key: "B", text: t`flood basalt provinces`, correct: false, misconceptionId: "C04-M2", value: "flood_basalt_provinces" },
        { key: "C", text: t`calderas`, correct: false, misconceptionId: "C04-M3", value: "calderas" },
        { key: "D", text: t`shield volcanoes`, correct: true, value: "shield_volcanoes" },
      ],
      solution: {
        steps: [
          t`Hawaiian lava is very fluid basalt, which flows far from the vent before it hardens.`,
          t`So it builds broad volcanoes with gentle slopes: shield volcanoes, of which the Hawaiian ones are the best-known examples.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2026 Apr 62cc35e6" },
      stem: t`Which one of the following statements about composite volcanoes is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "composite" } },
      options: [
        { key: "A", text: t`They are commonly found along transform faults, such as the San Andreas fault.`, correct: false, misconceptionId: "C04-M4", value: "composite_transform" },
        { key: "B", text: t`They often erupt explosively, and lava, ash and pyroclasts pile up in layers near the vent.`, correct: true, value: "composite_layers" },
        { key: "C", text: t`Their lava is more fluid than basalt, so it flows far from the vent and builds gentle slopes.`, correct: false, misconceptionId: "C04-M1", value: "composite_fluid" },
        { key: "D", text: t`Their tall cones are called calderas, built up by many explosive eruptions.`, correct: false, misconceptionId: "C04-M3", value: "composite_caldera" },
      ],
      solution: {
        steps: [
          t`Composite volcanoes erupt cooler, thicker lava than basalt, often explosively, with much ash and pyroclastic material.`,
          t`This material piles up in layers near the vent and builds a steep cone. A caldera is a collapse basin, and transform faults have few volcanoes.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2021 Apr d8f79158" },
      stem: t`A huge, dome-shaped body of granite that cooled deep in the crust, the solidified part of a magma chamber, is called a`,
      verify: { kind: "value", inputs: {  }, params: { q: "deep_dome" } },
      options: [
        { key: "A", text: t`batholith`, correct: true, value: "batholith" },
        { key: "B", text: t`laccolith`, correct: false, misconceptionId: "C04-M7", value: "laccolith" },
        { key: "C", text: t`lopolith`, correct: false, misconceptionId: "C04-M10", value: "lopolith" },
        { key: "D", text: t`lava dome`, correct: false, misconceptionId: "C04-M6", value: "lava_dome" },
      ],
      solution: {
        steps: [
          t`A huge granite body that cools deep in the crust, the cooled part of a magma chamber, is a batholith.`,
          t`A laccolith is a dome, smaller than a batholith, with a level base; a lopolith is saucer-shaped, and a lava dome forms on the surface.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`Magma that spreads along a weak plane between rock layers and cools there as a flat, near-horizontal body forms a`,
      verify: { kind: "value", inputs: {  }, params: { q: "flat_body" } },
      options: [
        { key: "A", text: t`lopolith`, correct: false, misconceptionId: "C04-M10", value: "lopolith" },
        { key: "B", text: t`lava plateau`, correct: false, misconceptionId: "C04-M6", value: "lava_plateau" },
        { key: "C", text: t`sill`, correct: true, value: "sill" },
        { key: "D", text: t`dyke`, correct: false, misconceptionId: "C04-M8", value: "dyke" },
      ],
      solution: {
        steps: [
          t`Magma that spreads along a weak plane between layers and cools as a near-horizontal body forms a sill.`,
          t`A dyke is an upright wall cutting across the layers, a lopolith is saucer-shaped, and a lava plateau forms on the surface.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/2025 Sep 029390b3" },
      stem: t`Which one of the following statements about where volcanoes occur is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "where" } },
      options: [
        { key: "A", text: t`Volcanoes are common along transform faults, where plates slide past each other.`, correct: false, misconceptionId: "C04-M4", value: "transform_common" },
        { key: "B", text: t`The Hawaiian volcanoes lie far from any plate boundary, over a hot spot in the mantle.`, correct: true, value: "hawaii_hot_spot" },
        { key: "C", text: t`The Hawaiian volcanoes rise along a mid-ocean ridge, where two plates move apart.`, correct: false, misconceptionId: "C04-M5", value: "hawaii_ridge" },
        { key: "D", text: t`The Hawaiian volcanoes are steep cones of ash and cinders, like those of the Ring of Fire.`, correct: false, misconceptionId: "C04-M1", value: "hawaii_steep" },
      ],
      solution: {
        steps: [
          t`The Hawaiian volcanoes rise in the middle of the Pacific plate, far from any boundary, over a hot spot in the mantle.`,
          t`They are broad shields of fluid basalt, not steep cones, and transform faults, where plates slide past each other, have few volcanoes.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 3d9d2079" },
      stem: t`Which one of the following statements about volcanic features in India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "india" } },
      options: [
        { key: "A", text: t`Narcondam Island erupts every few years and is the most active volcano in India.`, correct: false, misconceptionId: "C04-M9", value: "narcondam_active" },
        { key: "B", text: t`The Deccan Traps were built by one broad shield volcano, like those of the Hawaiian Islands.`, correct: false, misconceptionId: "C04-M2", value: "deccan_shield" },
        { key: "C", text: t`The granite domes of the Karnataka plateau are lava domes that cooled on the surface.`, correct: false, misconceptionId: "C04-M6", value: "karnataka_lava_domes" },
        { key: "D", text: t`Barren Island, in the Andaman Sea, is an active volcano that has erupted often since 1991.`, correct: true, value: "barren_active" },
      ],
      solution: {
        steps: [
          t`Barren Island, in the Andaman Sea, is India's only active volcano; Narcondam has no confirmed eruption in recorded history.`,
          t`The Deccan Traps came from fissure eruptions, not a shield volcano, and the Karnataka granite domes cooled inside the crust.`,
        ],
      },
    },
  ],
};
