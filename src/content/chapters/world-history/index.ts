import type { Chapter } from "../../types.ts";
import { graph } from "./graph.ts";

export const worldHistory: Chapter = {
  slug: "world-history",
  title: "World History",
  group: "school",
  subject: "history",
  // NCERT Class 11 Themes in World History, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [],
};
