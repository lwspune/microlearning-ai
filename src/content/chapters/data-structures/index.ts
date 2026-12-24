import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-arrays-records.ts";
import { c02 } from "./concepts/c02-searching-sorting.ts";
import { c03 } from "./concepts/c03-linked-lists.ts";
import { c04 } from "./concepts/c04-binary-trees.ts";
import { graph } from "./graph.ts";

export const dataStructures: Chapter = {
  slug: "data-structures",
  title: "Data Structures",
  group: "school",
  subject: "computer-science",
  // MSBSHSE Std XII Computer Science syllabus, taught from Lipschutz's Data Structures (Schaum's Outline) (no MH textbook on disk; owner, 2026-12-24: "use the standard references"). PLAN.md "NDA General Ability and Computer Science", wave 5.
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04],
};
