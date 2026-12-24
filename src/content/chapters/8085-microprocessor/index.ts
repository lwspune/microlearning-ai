import type { Chapter } from "../../types.ts";
import { graph } from "./graph.ts";

export const microprocessor8085: Chapter = {
  slug: "8085-microprocessor",
  title: "8085 Microprocessor",
  group: "school",
  subject: "computer-science",
  // MSBSHSE Std XII Computer Science syllabus, taught from Gaonkar's Microprocessor Architecture, Programming and Applications with the 8085 (no MH textbook on disk; owner, 2026-12-24: "use the standard references"). PLAN.md "NDA General Ability and Computer Science", wave 5.
  standard: 12,
  graph,
  concepts: [],
};
