import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-service-sector.ts";
import { c02 } from "./concepts/c02-transportation.ts";
import { c03 } from "./concepts/c03-trade.ts";
import { c04 } from "./concepts/c04-tourism-communication.ts";
import { c05 } from "./concepts/c05-quaternary-quinary.ts";
import { graph } from "./graph.ts";

export const tertiaryEconomicActivities: Chapter = {
  slug: "tertiary-economic-activities",
  title: "Tertiary Economic Activities",
  group: "school",
  subject: "geography",
  // Balbharati Std XII Geography (PLAN.md "Std XII Geography").
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05],
};
