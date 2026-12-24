import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-cloze-method.ts";
import { c02 } from "./concepts/c02-grammar-meaning-blanks.ts";
import { graph } from "./graph.ts";

export const clozeTest: Chapter = {
  slug: "cloze-test",
  title: "Cloze Test",
  group: "school",
  subject: "english",
  // Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science"). Filed under Std XII, the level NDA tests.
  standard: 12,
  graph,
  concepts: [c01, c02],
};
