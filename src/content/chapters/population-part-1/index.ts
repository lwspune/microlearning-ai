import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-where-people-live.ts";
import { c02 } from "./concepts/c02-physical-factors.ts";
import { c03 } from "./concepts/c03-human-factors.ts";
import { c04 } from "./concepts/c04-birth-death-growth.ts";
import { c05 } from "./concepts/c05-demographic-transition.ts";
import { graph } from "./graph.ts";

export const populationPart1: Chapter = {
  slug: "population-part-1",
  title: "Population: Part 1",
  group: "school",
  subject: "geography",
  // Balbharati Std XII Geography (PLAN.md "Std XII Geography").
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05],
};
