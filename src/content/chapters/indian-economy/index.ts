import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-planning-in-india.ts";
import { c02 } from "./concepts/c02-five-year-plans.ts";
import { c03 } from "./concepts/c03-global-economic-institutions.ts";
import { graph } from "./graph.ts";

export const indianEconomy: Chapter = {
  slug: "indian-economy",
  title: "Planning and the Indian Economy",
  group: "school",
  subject: "economics",
  // NCERT Class 11 Indian Economic Development, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [c01, c02, c03],
};
