import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Region and Regional Development: prerequisite graph (Balbharati Std XII Geography; PLAN.md "Std XII Geography").
 * `sources`: PYQ Vault's HSC Geography subtopics.
 */
const S = (sub: string) => `mh-hsc-12/region-and-regional-development#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "what-is-a-region", title: "What Is a Region?", group: "Regions", tier: "core", visual: true,
    oneLiner: t`A region is an area that stands apart because it shares some feature; it has a location, an extent, a boundary and a place in a hierarchy`,
    prereqs: [], ext: [], sources: [S("Concept of a Region")],
  },
  {
    id: "C02", slug: "formal-functional-regions", title: "Formal and Functional Regions", group: "Regions", tier: "core", visual: true,
    oneLiner: t`A formal region shares a characteristic; a functional region is tied to a centre by a service or activity`,
    prereqs: ["C01"], ext: [], sources: [S("Types of Regions")],
  },
  {
    id: "C03", slug: "development-indicators", title: "Indicators of Regional Development", group: "Regions", tier: "core", visual: true,
    oneLiner: t`Income, literacy, life expectancy, urbanisation and more measure development; no single indicator is enough`,
    prereqs: ["C01"], ext: [], sources: [S("Indicators of Regional Development")],
  },
  {
    id: "C04", slug: "development-factors", title: "Factors of Regional Development", group: "Regions", tier: "core", visual: true,
    oneLiner: t`Physical setting, population, land use and the mix of economic activities decide how far a region develops`,
    prereqs: ["C03"], ext: [], sources: [S("Factors Affecting Regional Development")],
  },
  {
    id: "C05", slug: "regional-imbalance", title: "Regional Imbalance and Its Remedies", group: "Regions", tier: "core", visual: true,
    oneLiner: t`India's regions have developed unequally; planners find the backward areas and fund services, infrastructure, skills and new industries there`,
    prereqs: ["C04"], ext: [], sources: [S("Regional Imbalance and Its Causes"), S("Strategies to Reduce Regional Imbalance")],
  },
];
