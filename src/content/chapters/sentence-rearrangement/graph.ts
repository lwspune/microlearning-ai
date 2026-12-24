import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Sentence Rearrangement prerequisite graph (Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test):
 * putting the parts of a sentence, or the sentences of a paragraph, into their logical order.
 * `sources`: PYQ Vault's NDA English subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/sentence-rearrangement#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "cohesion-clues", title: "Clues That Link Sentences", group: "Method", tier: "core",
    oneLiner: t`Text holds together through clues: a pronoun or the points back to a noun already named, connectors such as however and therefore follow an idea they answer, and time words set the order of events`,
    prereqs: [], ext: [], sources: [G("Sentence Part Rearrangement (PQRS)"), G("Paragraph Sequencing (S1–S6)")],
  },
  {
    id: "C02", slug: "pqrs-parts", title: "Ordering the Parts of a Sentence", group: "Ordering", tier: "core",
    oneLiner: t`Rebuild the sentence from its grammar: find the subject's part, then the verb's, then its object and modifiers; a part that starts with a relative word such as who or which follows the noun it describes`,
    prereqs: ["C01"], ext: [], sources: [G("Sentence Part Rearrangement (PQRS)")],
  },
  {
    id: "C03", slug: "paragraph-sequencing", title: "Ordering the Sentences of a Paragraph", group: "Ordering", tier: "core",
    oneLiner: t`Between a fixed first and last sentence, find the sentence that opens the idea, then chain the rest by pronoun, connector and time clues; check the options to use the pairs that must sit together`,
    prereqs: ["C01"], ext: [], sources: [G("Paragraph Sequencing (S1–S6)")],
  },
];
