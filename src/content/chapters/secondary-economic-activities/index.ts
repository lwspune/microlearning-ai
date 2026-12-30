import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-raw-material-to-product.ts";
import { c02 } from "./concepts/c02-physical-location-factors.ts";
import { c03 } from "./concepts/c03-economic-location-factors.ts";
import { c04 } from "./concepts/c04-industrial-regions.ts";
import { c05 } from "./concepts/c05-industries-by-material-output.ts";
import { c06 } from "./concepts/c06-industries-by-capital-ownership.ts";
import { graph } from "./graph.ts";

export const secondaryEconomicActivities: Chapter = {
  slug: "secondary-economic-activities",
  title: "Secondary Economic Activities",
  group: "school",
  subject: "geography",
  // Balbharati Std XII Geography (PLAN.md "Std XII Geography").
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06],
};
