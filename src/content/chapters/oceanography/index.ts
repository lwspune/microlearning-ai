import type { Chapter } from "../../types.ts";
import { graph } from "./graph.ts";

export const oceanography: Chapter = {
  slug: "oceanography",
  title: "Oceanography",
  group: "school",
  subject: "geography",
  // NCERT Class 11 "Fundamentals of Physical Geography" (and Balbharati Std XI Geography), for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [],
};
