import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-nouns-pronouns.ts";
import { c02 } from "./concepts/c02-verbs-tenses.ts";
import { c03 } from "./concepts/c03-conditionals-sequence-of-tenses.ts";
import { c04 } from "./concepts/c04-adjectives-adverbs.ts";
import { c05 } from "./concepts/c05-articles-determiners.ts";
import { c06 } from "./concepts/c06-prepositions.ts";
import { c07 } from "./concepts/c07-conjunctions-connectors.ts";
import { c08 } from "./concepts/c08-subject-verb-agreement.ts";
import { c09 } from "./concepts/c09-active-passive-voice.ts";
import { c10 } from "./concepts/c10-direct-indirect-speech.ts";
import { c11 } from "./concepts/c11-modals-non-finites.ts";
import { c12 } from "./concepts/c12-clauses-correct-sentences.ts";
import { graph } from "./graph.ts";

export const grammar: Chapter = {
  slug: "grammar",
  title: "Grammar",
  group: "school",
  subject: "english",
  // Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science"). Filed under Std XII, the level NDA tests.
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12],
};
