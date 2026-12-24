import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-nouns-pronouns.ts";
import { c04 } from "./concepts/c04-adjectives-adverbs.ts";
import { c06 } from "./concepts/c06-prepositions.ts";
import { c07 } from "./concepts/c07-conjunctions-connectors.ts";
import { graph } from "./graph.ts";

export const grammar: Chapter = {
  slug: "grammar",
  title: "Grammar",
  group: "school",
  subject: "english",
  // Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science"). Filed under Std XII, the level NDA tests.
  standard: 12,
  graph,
  concepts: [c01, c04, c06, c07],
};
