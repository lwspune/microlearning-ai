import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-intel-processors.ts";
import { graph } from "./graph.ts";

export const intelMicroprocessors: Chapter = {
  slug: "intel-microprocessors",
  title: "Intel Microprocessors",
  group: "school",
  subject: "computer-science",
  // MSBSHSE Std XII Computer Science syllabus, taught from Intel's 80286, 80486 and Pentium programmer's reference manuals (no MH textbook on disk; owner, 2026-12-24: "use the standard references"). PLAN.md "NDA General Ability and Computer Science", wave 5.
  standard: 12,
  graph,
  concepts: [c01],
};
