import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-os-functions-types.ts";
import { c02 } from "./concepts/c02-memory-management.ts";
import { c03 } from "./concepts/c03-files-and-disks.ts";
import { c04 } from "./concepts/c04-windows-linux.ts";
import { c05 } from "./concepts/c05-security-viruses.ts";
import { graph } from "./graph.ts";

export const operatingSystem: Chapter = {
  slug: "operating-system",
  title: "Operating System",
  group: "school",
  subject: "computer-science",
  // MSBSHSE Std XII Computer Science syllabus, taught from Galvin, Gagne and Silberschatz's Operating System Concepts (no MH textbook on disk; owner, 2026-12-24: "use the standard references"). PLAN.md "NDA General Ability and Computer Science", wave 5.
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05],
};
