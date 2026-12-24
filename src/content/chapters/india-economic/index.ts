import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-agriculture-crops.ts";
import { c02 } from "./concepts/c02-minerals-mining.ts";
import { graph } from "./graph.ts";

export const indiaEconomic: Chapter = {
  slug: "india-economic",
  title: "India's Resources and Economy",
  group: "school",
  subject: "geography",
  // NCERT Class 12 "India: People and Economy" (and Class 10 "Contemporary India II"), for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 12,
  graph,
  concepts: [c01, c02],
};
