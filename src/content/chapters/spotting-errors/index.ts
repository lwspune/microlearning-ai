import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-error-spotting-method.ts";
import { c02 } from "./concepts/c02-agreement-errors.ts";
import { c03 } from "./concepts/c03-tense-verb-errors.ts";
import { c04 } from "./concepts/c04-article-pronoun-errors.ts";
import { c05 } from "./concepts/c05-word-choice-punctuation.ts";
import { c06 } from "./concepts/c06-sentence-improvement.ts";
import { graph } from "./graph.ts";

export const spottingErrors: Chapter = {
  slug: "spotting-errors",
  title: "Spotting Errors",
  group: "school",
  subject: "english",
  // Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science"). Filed under Std XII, the level NDA tests.
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06],
};
