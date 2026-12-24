import type { Chapter } from "../../types.ts";
import { graph } from "./graph.ts";

export const worldHumanGeography: Chapter = {
  slug: "world-human-geography",
  title: "World and Human Geography",
  group: "school",
  subject: "geography",
  // NCERT Class 12 "Fundamentals of Human Geography" and Class 11 "Fundamentals of Physical Geography", for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 12,
  graph,
  concepts: [],
};
