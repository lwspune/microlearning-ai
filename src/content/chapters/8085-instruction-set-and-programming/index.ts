import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-addressing-modes.ts";
import { c02 } from "./concepts/c02-data-transfer-arithmetic.ts";
import { c03 } from "./concepts/c03-logic-branch.ts";
import { c04 } from "./concepts/c04-assembly-programs.ts";
import { graph } from "./graph.ts";

export const instructionSet8085: Chapter = {
  slug: "8085-instruction-set-and-programming",
  title: "8085 Instruction Set and Programming",
  group: "school",
  subject: "computer-science",
  // MSBSHSE Std XII Computer Science syllabus, taught from Gaonkar's Microprocessor Architecture, Programming and Applications with the 8085 (no MH textbook on disk; owner, 2026-12-24: "use the standard references"). PLAN.md "NDA General Ability and Computer Science", wave 5.
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04],
};
