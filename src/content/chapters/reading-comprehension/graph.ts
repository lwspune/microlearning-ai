import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Reading Comprehension prerequisite graph (Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test):
 * answering questions on a passage, from what it states, what it implies and what its words mean in context.
 * `sources`: PYQ Vault's NDA English subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/reading-comprehension#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "literal-questions", title: "Finding What the Passage States", group: "Reading", tier: "core",
    oneLiner: t`Read the questions first, then the passage; for a fact question find the line that answers it and match the meaning, not the words, rejecting options that are true but not in the passage`,
    prereqs: [], ext: [], sources: [G("Literal Comprehension")],
  },
  {
    id: "C02", slug: "inference-tone", title: "Inference, Main Idea and Tone", group: "Reading", tier: "core",
    oneLiner: t`An inference is what the passage implies without saying; the main idea covers the whole passage, not one paragraph, and the author's tone shows in word choice: critical, admiring, neutral or ironic`,
    prereqs: ["C01"], ext: [], sources: [G("Inferential Comprehension")],
  },
  {
    id: "C03", slug: "words-in-context", title: "Words in Context", group: "Reading", tier: "core",
    oneLiner: t`A word in a passage takes the sense its sentence gives it, which may not be its first dictionary meaning; replace it with each option and keep the one that leaves the sentence's meaning unchanged`,
    prereqs: [], ext: [], sources: [G("Vocabulary in Context")],
  },
];
