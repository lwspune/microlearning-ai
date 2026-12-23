import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Planning and the Indian Economy prerequisite graph (NCERT Class 11 "Indian Economic Development", for NDA's General
 * Ability Test): the Planning Commission and NITI Aayog, the Five-Year Plans, and the world's economic institutions.
 * Edges are hard prerequisites, transitively reduced.
 * `sources`: PYQ Vault's NDA Economics subtopics (PLAN.md "NDA General Ability and Computer Science"). Its scheme,
 * investment-ranking and policy-year questions date and are left out.
 */
const E = (sub: string) => `nda/indian-economy#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "planning-in-india", title: "Planning Commission and NITI Aayog", group: "Planning", tier: "core",
    oneLiner: t`Inspired by Soviet planning and preceded by the Bombay Plan (1944), the Planning Commission was set up in 1950 with Nehru as chairman; NITI Aayog replaced it in 2015`,
    prereqs: [], ext: [], sources: [E("Five Year Plans and Indian Planning")],
  },
  {
    id: "C02", slug: "five-year-plans", title: "The Five-Year Plans", group: "Planning", tier: "core",
    oneLiner: t`The First Plan stressed agriculture, the Second (Mahalanobis) heavy industry, the Third sought a self-reliant economy; Annual Plans filled 1966–69; the Eleventh sought faster, more inclusive growth and the Twelfth (2012–17) faster, sustainable and more inclusive growth`,
    prereqs: ["C01"], ext: [], sources: [E("Five Year Plans and Indian Planning")],
  },
  {
    id: "C03", slug: "global-economic-institutions", title: "IMF, World Bank and WTO", group: "World economy", tier: "core",
    oneLiner: t`The IMF and the World Bank, the "Bretton Woods twins" (1944), sit in Washington; the WTO (1995, Geneva) runs world trade rules, including TRIPS on intellectual property`,
    prereqs: [], ext: [], sources: [E("International Trade and Finance")],
  },
];
