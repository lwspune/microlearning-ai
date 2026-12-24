import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-idioms.ts";
import { graph } from "./graph.ts";

export const idiomsAndPhrases: Chapter = {
  slug: "idioms-and-phrases",
  title: "Idioms and Phrases",
  group: "school",
  subject: "english",
  // Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science"). Filed under Std XII, the level NDA tests.
  standard: 12,
  graph,
  concepts: [c01],
};
