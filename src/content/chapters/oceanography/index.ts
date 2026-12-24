import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-ocean-floor-waves.ts";
import { c02 } from "./concepts/c02-tides.ts";
import { c03 } from "./concepts/c03-ocean-currents.ts";
import { c04 } from "./concepts/c04-salinity-coral-reefs.ts";
import { graph } from "./graph.ts";

export const oceanography: Chapter = {
  slug: "oceanography",
  title: "Oceanography",
  group: "school",
  subject: "geography",
  // NCERT Class 11 "Fundamentals of Physical Geography" (and Balbharati Std XI Geography), for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [c01, c02, c03, c04],
};
