import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-microcontroller-basics.ts";
import { c02 } from "./concepts/c02-features-architecture.ts";
import { graph } from "./graph.ts";

export const microcontroller8051: Chapter = {
  slug: "8051-microcontroller",
  title: "8051 Microcontroller",
  group: "school",
  subject: "computer-science",
  // MSBSHSE Std XII Computer Science syllabus, taught from Mazidi's The 8051 Microcontroller and Embedded Systems (no MH textbook on disk; owner, 2026-12-24: "use the standard references"). PLAN.md "NDA General Ability and Computer Science", wave 5.
  standard: 12,
  graph,
  concepts: [c01, c02],
};
