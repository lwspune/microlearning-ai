import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-earth-interior.ts";
import { c02 } from "./concepts/c02-plate-tectonics.ts";
import { c03 } from "./concepts/c03-earthquakes.ts";
import { c04 } from "./concepts/c04-volcanoes.ts";
import { c05 } from "./concepts/c05-rocks-geological-time.ts";
import { c06 } from "./concepts/c06-weathering-mass-movement.ts";
import { c07 } from "./concepts/c07-river-groundwater-landforms.ts";
import { c08 } from "./concepts/c08-glacier-wind-wave-landforms.ts";
import { c09 } from "./concepts/c09-soils.ts";
import { graph } from "./graph.ts";

export const earthStructureLandforms: Chapter = {
  slug: "earth-structure-landforms",
  title: "The Earth's Structure and Landforms",
  group: "school",
  subject: "geography",
  // NCERT Class 11 "Fundamentals of Physical Geography" (and Balbharati Std XI Geography), for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06, c07, c08, c09],
};
