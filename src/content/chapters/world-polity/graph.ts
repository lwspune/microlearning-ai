import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Democracy, the UN and Foreign Policy prerequisite graph (NCERT Class 11 "Political Theory" and Class 12
 * "Contemporary World Politics", for NDA's General Ability Test): forms of government and democracy, the United
 * Nations, and India's foreign policy.
 * Edges are hard prerequisites, transitively reduced.
 * `sources`: PYQ Vault's NDA Polity subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const W = (sub: string) => `nda/world-polity-democracy-and-international-relations#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "democracy-forms", title: "Democracy and forms of government", group: "Democracy", tier: "core",
    oneLiner: t`Democracy is government of, by and for the people (Lincoln); a monarchy vests power in one hereditary ruler; Montesquieu's separation of powers splits law-making, executing and judging`,
    prereqs: [], ext: [], sources: [W("Democracy and Political Theory")],
  },
  {
    id: "C02", slug: "united-nations", title: "The United Nations", group: "World", tier: "core",
    oneLiner: t`The UN's Security Council has five permanent members with a veto and ten non-permanent members elected by the General Assembly for two years; its agencies include the IMO (London) and the IMF (Washington)`,
    prereqs: [], ext: [], sources: [W("United Nations and Global Institutions")],
  },
  {
    id: "C03", slug: "india-foreign-policy", title: "India's foreign policy", group: "World", tier: "core",
    oneLiner: t`Panchsheel, five principles of peaceful coexistence, was first set out in the 1954 India–China agreement; India led non-alignment, and its Act East Policy builds ties with South-East Asia`,
    prereqs: [], ext: [], sources: [W("India's Foreign Policy — Panchsheel"), W("Democracy and Political Theory")],
  },
];
