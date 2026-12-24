import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Idioms and Phrases prerequisite graph (Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test):
 * reading an idiom as a whole, not word by word.
 * `sources`: PYQ Vault's NDA English subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/idioms-and-phrases#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "idioms", title: "Reading an Idiom", group: "Idioms", tier: "core",
    oneLiner: t`An idiom means something its words do not say: to bell the cat is to take on a risky task for everyone; read it as one unit, test each option in the sentence, and learn the common ones by theme`,
    prereqs: [], ext: [], sources: [G("Idiom Meaning")],
  },
];
