import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-atmosphere-layers.ts";
import { c02 } from "./concepts/c02-insolation-temperature.ts";
import { c03 } from "./concepts/c03-pressure-belts.ts";
import { c04 } from "./concepts/c04-seasonal-local-winds.ts";
import { c05 } from "./concepts/c05-humidity-clouds.ts";
import { c06 } from "./concepts/c06-precipitation.ts";
import { c07 } from "./concepts/c07-cyclones-fronts.ts";
import { c08 } from "./concepts/c08-climate-classification.ts";
import { graph } from "./graph.ts";

export const climatology: Chapter = {
  slug: "climatology",
  title: "Climatology",
  group: "school",
  subject: "geography",
  // NCERT Class 11 "Fundamentals of Physical Geography" (and Balbharati Std XI Geography), for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06, c07, c08],
};
