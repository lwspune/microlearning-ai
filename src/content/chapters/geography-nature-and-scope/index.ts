import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-branches-of-geography.ts";
import { c02 } from "./concepts/c02-nature-of-geography.ts";
import { c03 } from "./concepts/c03-skills-of-a-geographer.ts";
import { c04 } from "./concepts/c04-links-with-other-subjects.ts";
import { c05 } from "./concepts/c05-trends-and-careers.ts";
import { graph } from "./graph.ts";

export const geographyNatureAndScope: Chapter = {
  slug: "geography-nature-and-scope",
  title: "Geography: Nature and Scope",
  group: "school",
  subject: "geography",
  // Balbharati Std XII Geography (PLAN.md "Std XII Geography").
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05],
};
