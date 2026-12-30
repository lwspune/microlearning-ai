import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Tertiary Economic Activities: prerequisite graph (Balbharati Std XII Geography; PLAN.md "Std XII Geography").
 * `sources`: PYQ Vault's HSC Geography subtopics.
 */
const S = (sub: string) => `mh-hsc-12/tertiary-economic-activities#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "service-sector", title: "The Service Sector", group: "Services", tier: "core", visual: true,
    oneLiner: t`Tertiary activities are services that link producers and consumers: trade, transport, communication and other services`,
    prereqs: [], ext: [], sources: [S("Nature of Tertiary Economic Activities")],
  },
  {
    id: "C02", slug: "transportation", title: "Transportation", group: "Services", tier: "core", visual: true,
    oneLiner: t`People and goods move by land, water and air; relief, location and climate decide where routes run, and two canals cut the longest sea routes`,
    prereqs: ["C01"], ext: [], sources: [S("Transportation and Communication")],
  },
  {
    id: "C03", slug: "trade", title: "Trade and Its Factors", group: "Services", tier: "core", visual: true,
    oneLiner: t`Countries trade because their resources, climate, people, culture, costs and skills differ`,
    prereqs: ["C01"], ext: [], sources: [S("Trade and Its Geographical Factors")],
  },
  {
    id: "C04", slug: "tourism-communication", title: "Tourism and Communication", group: "Services", tier: "core", visual: true,
    oneLiner: t`Tourism earns most where nature and access favour it; communication has moved from smoke signals to satellites`,
    prereqs: ["C01"], ext: [], sources: [S("Tourism"), S("Transportation and Communication")],
  },
  {
    id: "C05", slug: "quaternary-quinary", title: "Quaternary and Quinary Activities", group: "Services", tier: "core", visual: true,
    oneLiner: t`Quaternary work handles knowledge and research; quinary work takes the highest decisions. Developed economies earn most from services`,
    prereqs: ["C01"], ext: [], sources: [S("Quaternary and Quinary Activities")],
  },
];
