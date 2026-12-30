import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-what-is-a-region.ts";
import { c02 } from "./concepts/c02-formal-functional-regions.ts";
import { c03 } from "./concepts/c03-development-indicators.ts";
import { c04 } from "./concepts/c04-development-factors.ts";
import { c05 } from "./concepts/c05-regional-imbalance.ts";
import { graph } from "./graph.ts";

export const regionAndRegionalDevelopment: Chapter = {
  slug: "region-and-regional-development",
  title: "Region and Regional Development",
  group: "school",
  subject: "geography",
  // Balbharati Std XII Geography (PLAN.md "Std XII Geography").
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05],
};
