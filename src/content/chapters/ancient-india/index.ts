import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-harappan-civilisation.ts";
import { c02 } from "./concepts/c02-vedic-age.ts";
import { c03 } from "./concepts/c03-mahajanapadas-magadha.ts";
import { c04 } from "./concepts/c04-buddhism-jainism.ts";
import { c05 } from "./concepts/c05-mauryan-empire.ts";
import { c06 } from "./concepts/c06-post-mauryan-kingdoms.ts";
import { c07 } from "./concepts/c07-gupta-age.ts";
import { c08 } from "./concepts/c08-stupas-caves-temples.ts";
import { c09 } from "./concepts/c09-ancient-sources.ts";
import { graph } from "./graph.ts";

export const ancientIndia: Chapter = {
  slug: "ancient-india",
  title: "Ancient India",
  group: "school",
  subject: "history",
  // NCERT Class 12 Themes in Indian History, Part I, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06, c07, c08, c09],
};
