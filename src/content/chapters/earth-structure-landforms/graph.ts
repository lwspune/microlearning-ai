import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * The Earth's Structure and Landforms prerequisite graph (NCERT Class 11 "Fundamentals of Physical Geography" (and Balbharati Std XI Geography), for NDA's General Ability Test):
 * the Earth's interior, plate tectonics, earthquakes and volcanoes, rocks and geological time, weathering, the landforms made by rivers, groundwater, glaciers, wind and waves, and soils.
 * `sources`: PYQ Vault's NDA Geography subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/earth-s-structure-landforms-and-geological-time#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "earth-interior", title: "The Earth's Interior", group: "Inside the Earth", tier: "core",
    oneLiner: t`The Earth has three layers: a thin crust, the mantle and the core, which is mostly iron and nickel; the Mohorovičić discontinuity divides crust from mantle and the Gutenberg discontinuity mantle from core`,
    prereqs: [], ext: [], sources: [G("Earth's Interior, Crust and Plate Tectonics")],
  },
  {
    id: "C02", slug: "plate-tectonics", title: "Continental Drift and Plate Tectonics", group: "Inside the Earth", tier: "core",
    oneLiner: t`Wegener's continents drifted from one landmass, Pangaea; today's theory has rigid plates that move apart at divergent boundaries, collide at convergent ones and slide past each other at transform faults`,
    prereqs: ["C01"], ext: [], sources: [G("Earth's Interior, Crust and Plate Tectonics")],
  },
  {
    id: "C03", slug: "earthquakes", title: "Earthquakes and Seismic Waves", group: "Inside the Earth", tier: "core",
    oneLiner: t`An earthquake starts at the focus, below the epicentre; P waves travel through solids and liquids, S waves only through solids, which leaves a shadow zone between about 105° and 145° from the epicentre`,
    prereqs: ["C01"], ext: [], sources: [G("Earthquakes and Seismic Waves")],
  },
  {
    id: "C04", slug: "volcanoes", title: "Volcanoes and Igneous Landforms", group: "Inside the Earth", tier: "core",
    oneLiner: t`Shield volcanoes pour out runny basalt, composite cones build from layers of lava and ash; magma that cools underground makes batholiths, laccoliths, sills and dykes`,
    prereqs: ["C02"], ext: [], sources: [G("Volcanoes and Igneous Activity")],
  },
  {
    id: "C05", slug: "rocks-geological-time", title: "Rocks, Minerals and Geological Time", group: "Rocks and soils", tier: "core",
    oneLiner: t`Igneous rocks cool from magma, sedimentary rocks form in layers from deposits, and metamorphic rocks are changed by heat and pressure; the rock cycle turns each into the others over geological time`,
    prereqs: [], ext: [], sources: [G("Rocks, Minerals and Geological Time")],
  },
  {
    id: "C06", slug: "weathering-mass-movement", title: "Weathering and Mass Movements", group: "Landforms", tier: "core",
    oneLiner: t`Weathering breaks rock where it stands, by physical, chemical and biological processes; mass movements such as landslides and soil creep carry it downslope under gravity`,
    prereqs: ["C05"], ext: [], sources: [G("Weathering and Denudation"), G("Landforms and Mass Movements")],
  },
  {
    id: "C07", slug: "river-groundwater-landforms", title: "Landforms of Running Water and Groundwater", group: "Landforms", tier: "core",
    oneLiner: t`A young river cuts V-shaped valleys, gorges and waterfalls; a mature river meanders and leaves oxbow lakes; deposits build floodplains, alluvial fans and deltas; in limestone, groundwater makes sinkholes, caves, stalactites and stalagmites`,
    prereqs: ["C06"], ext: [], sources: [G("Landforms and Mass Movements")],
  },
  {
    id: "C08", slug: "glacier-wind-wave-landforms", title: "Landforms of Glaciers, Wind and Waves", group: "Landforms", tier: "core",
    oneLiner: t`Glaciers carve cirques and U-shaped valleys and leave moraines, drumlins and eskers; wind makes barchans, seif dunes, yardangs and playas; waves cut cliffs, arches and stacks and build beaches and spits`,
    prereqs: ["C06"], ext: [], sources: [G("Landforms and Mass Movements")],
  },
  {
    id: "C09", slug: "soils", title: "Soils", group: "Rocks and soils", tier: "core",
    oneLiner: t`Soil forms from weathered parent rock, shaped by climate, living things, relief and time; a soil profile has horizons, from humus-rich topsoil down to the parent rock`,
    prereqs: ["C06"], ext: [], sources: [G("Soils")],
  },
];
