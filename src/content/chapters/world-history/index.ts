import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-renaissance-exploration.ts";
import { c02 } from "./concepts/c02-age-of-revolutions.ts";
import { c03 } from "./concepts/c03-industrial-revolution.ts";
import { c04 } from "./concepts/c04-twentieth-century-world.ts";
import { graph } from "./graph.ts";

export const worldHistory: Chapter = {
  slug: "world-history",
  title: "World History",
  group: "school",
  subject: "history",
  // NCERT Class 11 Themes in World History, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [c01, c02, c03, c04],
};
