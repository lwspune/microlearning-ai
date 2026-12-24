import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-solar-system.ts";
import { c02 } from "./concepts/c02-earth-motions-seasons.ts";
import { c03 } from "./concepts/c03-latitude-longitude-time.ts";
import { graph } from "./graph.ts";

export const earthInSpace: Chapter = {
  slug: "earth-in-space",
  title: "The Earth in Space",
  group: "school",
  subject: "geography",
  // NCERT Class 6 "The Earth: Our Habitat" and Class 11 "Fundamentals of Physical Geography", for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [c01, c02, c03],
};
