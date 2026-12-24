import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Fill in the Blanks prerequisite graph (Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test):
 * choosing the word for a single blank from the clues in its sentence, its collocations and phrasal verbs.
 * `sources`: PYQ Vault's NDA English subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/fill-in-the-blanks#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "context-clues", title: "Context Clues", group: "Clues", tier: "core",
    oneLiner: t`The rest of the sentence points to the missing word: a definition, an example, a contrast (but, although) or a cause (because, so); predict the word, then choose the option closest to it`,
    prereqs: [], ext: [], sources: [G("Contextual Fill-in-Blank")],
  },
  {
    id: "C02", slug: "collocations", title: "Collocations", group: "Usage", tier: "core",
    oneLiner: t`Some words go together by custom and not by rule: we make a mistake but do our homework, pay attention, commit a crime and take a decision; the right option is the usual partner`,
    prereqs: [], ext: [], sources: [G("Contextual Fill-in-Blank"), G("Contextual Word Selection (Phrasal Verbs and Collocations)")],
  },
  {
    id: "C03", slug: "phrasal-verbs", title: "Phrasal Verbs", group: "Usage", tier: "core",
    oneLiner: t`A verb with a particle can mean something new: put off is postpone, give in is surrender, look into is investigate, call off is cancel; the particle decides the meaning`,
    prereqs: [], ext: [], sources: [G("Contextual Word Selection (Phrasal Verbs and Collocations)")],
  },
];
