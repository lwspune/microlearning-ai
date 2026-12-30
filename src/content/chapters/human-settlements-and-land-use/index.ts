import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-settlement-types.ts";
import { c02 } from "./concepts/c02-settlement-patterns.ts";
import { c03 } from "./concepts/c03-urban-functions.ts";
import { c04 } from "./concepts/c04-rural-land-use.ts";
import { c05 } from "./concepts/c05-urban-land-use.ts";
import { c06 } from "./concepts/c06-fringe-and-suburbs.ts";
import { graph } from "./graph.ts";

export const humanSettlementsAndLandUse: Chapter = {
  slug: "human-settlements-and-land-use",
  title: "Human Settlements and Land Use",
  group: "school",
  subject: "geography",
  // Balbharati Std XII Geography (PLAN.md "Std XII Geography").
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06],
};
