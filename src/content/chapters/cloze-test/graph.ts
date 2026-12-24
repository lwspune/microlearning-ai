import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Cloze Test prerequisite graph (Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test):
 * filling the blanks of a passage with words that fit both its grammar and its meaning.
 * `sources`: PYQ Vault's NDA English subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/cloze-test#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "cloze-method", title: "How to Solve a Cloze Passage", group: "Method", tier: "core",
    oneLiner: t`Read the whole passage first for its topic and tone, then fill each blank from the words around it, checking that the choice fits the sentence's grammar and the passage's line of thought`,
    prereqs: [], ext: [], sources: [G("Word Selection in Passage")],
  },
  {
    id: "C02", slug: "grammar-meaning-blanks", title: "Grammar Blanks and Meaning Blanks", group: "Method", tier: "core",
    oneLiner: t`Some blanks are decided by grammar (an article, a preposition, the right verb form or connector) and some by meaning (a word whose sense or tone fits); spot which kind each blank is`,
    prereqs: ["C01"], ext: [], sources: [G("Word Selection in Passage")],
  },
];
