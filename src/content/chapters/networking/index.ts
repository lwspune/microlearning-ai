import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-network-basics-topologies.ts";
import { c02 } from "./concepts/c02-transmission-media.ts";
import { c03 } from "./concepts/c03-devices-protocols.ts";
import { graph } from "./graph.ts";

export const networking: Chapter = {
  slug: "networking",
  title: "Networking",
  group: "school",
  subject: "computer-science",
  // MSBSHSE Std XII Computer Science syllabus, taught from Tanenbaum's Computer Networks (no MH textbook on disk; owner, 2026-12-24: "use the standard references"). PLAN.md "NDA General Ability and Computer Science", wave 5.
  standard: 12,
  graph,
  concepts: [c01, c02, c03],
};
