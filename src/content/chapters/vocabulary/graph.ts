import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Vocabulary prerequisite graph (Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test):
 * working out a word's meaning from its root, prefix and suffix, and telling apart word pairs that look or sound alike.
 * `sources`: PYQ Vault's NDA English subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/vocabulary#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "roots-affixes", title: "Roots, Prefixes and Suffixes", group: "Word meaning", tier: "core",
    oneLiner: t`Most hard English words are built from a Latin or Greek root with a prefix and a suffix: bene- means good, mal- bad, -cide killing, -phobia fear; knowing the parts gives the meaning, its synonym and its opposite`,
    prereqs: [], ext: [], sources: [G("Synonyms"), G("Antonyms"), G("Word Definition")],
  },
  {
    id: "C02", slug: "confusable-words", title: "Confusable Word Pairs", group: "Word meaning", tier: "core",
    oneLiner: t`Some pairs look or sound alike but mean different things: affect is usually a verb and effect a noun, principal is the chief and principle a rule, stationary means still and stationery is paper`,
    prereqs: [], ext: [], sources: [G("Confusable Word Pairs")],
  },
];
