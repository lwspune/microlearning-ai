import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-constituent-assembly.ts";
import { c02 } from "./concepts/c02-borrowed-features.ts";
import { c03 } from "./concepts/c03-preamble.ts";
import { c04 } from "./concepts/c04-parts-schedules.ts";
import { c05 } from "./concepts/c05-federal-structure.ts";
import { c06 } from "./concepts/c06-emergency-provisions.ts";
import { c07 } from "./concepts/c07-amendment-procedure.ts";
import { c08 } from "./concepts/c08-landmark-amendments.ts";
import { graph } from "./graph.ts";

export const indianConstitution: Chapter = {
  slug: "indian-constitution",
  title: "The Indian Constitution",
  group: "school",
  subject: "polity",
  // NCERT Class 11 Indian Constitution at Work, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06, c07, c08],
};
