import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-india-location.ts";
import { c02 } from "./concepts/c02-himalayas.ts";
import { c03 } from "./concepts/c03-plains-plateaus-coasts.ts";
import { c04 } from "./concepts/c04-himalayan-rivers.ts";
import { c05 } from "./concepts/c05-peninsular-rivers-lakes.ts";
import { c06 } from "./concepts/c06-india-climate-monsoon.ts";
import { c07 } from "./concepts/c07-indian-soils.ts";
import { c08 } from "./concepts/c08-natural-vegetation.ts";
import { c09 } from "./concepts/c09-states-islands.ts";
import { graph } from "./graph.ts";

export const indiaPhysical: Chapter = {
  slug: "india-physical",
  title: "India's Physical Environment",
  group: "school",
  subject: "geography",
  // NCERT Class 11 "India: Physical Environment" (and Class 9 "Contemporary India I"), for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06, c07, c08, c09],
};
