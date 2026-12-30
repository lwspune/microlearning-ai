import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Secondary Economic Activities: prerequisite graph (Balbharati Std XII Geography; PLAN.md "Std XII Geography").
 * `sources`: PYQ Vault's HSC Geography subtopics.
 */
const S = (sub: string) => `mh-hsc-12/secondary-economic-activities#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "raw-material-to-product", title: "From Raw Material to Product", group: "Industries", tier: "core", visual: true,
    oneLiner: t`Secondary activities add value to raw materials; weight-losing industries stay near the raw material and weight-gaining ones near the market`,
    prereqs: [], ext: [], sources: [S("Nature of Secondary Economic Activities")],
  },
  {
    id: "C02", slug: "physical-location-factors", title: "Physical Factors of Location", group: "Industries", tier: "core", visual: true,
    oneLiner: t`Climate, raw material, water and power, labour, transport and land decide where a factory can work cheaply`,
    prereqs: ["C01"], ext: [], sources: [S("Physical Factors Affecting Location of Industries")],
  },
  {
    id: "C03", slug: "economic-location-factors", title: "Market, Capital, Policy and Footloose Industries", group: "Industries", tier: "core", visual: true,
    oneLiner: t`Markets, capital, government policy and other industries pull factories to a place; footloose industries can settle almost anywhere`,
    prereqs: ["C02"], ext: [], sources: [S("Economic and Other Factors Affecting Location of Industries")],
  },
  {
    id: "C04", slug: "industrial-regions", title: "Industrial Regions of the World", group: "Industries", tier: "core", visual: true,
    oneLiner: t`Industries crowd into industrial regions, most of them in the Northern Hemisphere near coal, ports, markets and labour`,
    prereqs: ["C03"], ext: [], sources: [S("Major Industrial Regions of the World")],
  },
  {
    id: "C05", slug: "industries-by-material-output", title: "Industries by Raw Material and Output", group: "Industries", tier: "core", visual: true,
    oneLiner: t`By raw material industries are agro, marine, forest, mineral or pastoral based; by output they are basic, consumer goods or ancillary`,
    prereqs: ["C01"], ext: [], sources: [S("Classification of Industries")],
  },
  {
    id: "C06", slug: "industries-by-capital-ownership", title: "Industries by Capital and Ownership", group: "Industries", tier: "core", visual: true,
    oneLiner: t`By capital industries run from cottage to large scale; by ownership they are public, private, joint, cooperative or multinational`,
    prereqs: ["C01"], ext: [], sources: [S("Classification of Industries")],
  },
];
