import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-hunting-gathering.ts";
import { c02 } from "./concepts/c02-lumbering.ts";
import { c03 } from "./concepts/c03-fishing.ts";
import { c04 } from "./concepts/c04-animal-husbandry-mining.ts";
import { c05 } from "./concepts/c05-subsistence-farming.ts";
import { c06 } from "./concepts/c06-commercial-farming.ts";
import { graph } from "./graph.ts";

export const primaryEconomicActivities: Chapter = {
  slug: "primary-economic-activities",
  title: "Primary Economic Activities",
  group: "school",
  subject: "geography",
  // Balbharati Std XII Geography (PLAN.md "Std XII Geography").
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06],
};
