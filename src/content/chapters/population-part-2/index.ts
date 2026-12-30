import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-population-pyramids.ts";
import { c02 } from "./concepts/c02-sex-ratio-literacy.ts";
import { c03 } from "./concepts/c03-demographic-dividend.ts";
import { c04 } from "./concepts/c04-occupational-structure.ts";
import { c05 } from "./concepts/c05-migration.ts";
import { c06 } from "./concepts/c06-impact-of-migration.ts";
import { graph } from "./graph.ts";

export const populationPart2: Chapter = {
  slug: "population-part-2",
  title: "Population: Part 2",
  group: "school",
  subject: "geography",
  // Balbharati Std XII Geography (PLAN.md "Std XII Geography").
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06],
};
