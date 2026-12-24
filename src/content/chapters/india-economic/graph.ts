import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * India's Resources and Economy prerequisite graph (NCERT Class 12 "India: People and Economy" (and Class 10 "Contemporary India II"), for NDA's General Ability Test):
 * agriculture and crops, minerals and mining, energy and industries, economic sectors, roads and railways, and ports.
 * `sources`: PYQ Vault's NDA Geography subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/indian-geography-economy-resources-and-transport#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "agriculture-crops", title: "Agriculture and Crops", group: "Agriculture", tier: "core",
    oneLiner: t`India's crop seasons are kharif, sown with the monsoon (rice, cotton), and rabi, sown in winter (wheat, mustard); each crop grows best in its own soil and climate`,
    prereqs: [], ext: [], sources: [G("Agriculture, Crops, Soils and Land Use")],
  },
  {
    id: "C02", slug: "minerals-mining", title: "Minerals and Mining", group: "Resources and industry", tier: "core",
    oneLiner: t`Most of India's minerals lie in the old rocks of the Peninsula: iron ore, coal, bauxite and manganese in the Chota Nagpur and nearby plateaus; petroleum comes from Mumbai High, Assam and Gujarat`,
    prereqs: [], ext: [], sources: [G("Minerals and Mining")],
  },
  {
    id: "C03", slug: "energy-industries", title: "Energy and Industries", group: "Resources and industry", tier: "core",
    oneLiner: t`India's power comes from thermal, hydel, nuclear and renewable sources; heavy industries such as iron and steel grew near coal and iron ore, at Jamshedpur, Bhilai, Rourkela, Bokaro and Durgapur`,
    prereqs: ["C02"], ext: [], sources: [G("Energy and Industries — Power, Petroleum, Iron and Steel")],
  },
  {
    id: "C04", slug: "economic-sectors", title: "Economic Activities", group: "Resources and industry", tier: "core",
    oneLiner: t`Economic activities are primary (taking from nature: farming, mining), secondary (making goods), tertiary (services) and quaternary (knowledge work)`,
    prereqs: [], ext: [], sources: [G("Economic Sectors and Government Schemes")],
  },
  {
    id: "C05", slug: "roads-railways", title: "Roads, Railways and Pipelines", group: "Transport", tier: "core",
    oneLiner: t`National highways link the country, the Golden Quadrilateral joins Delhi, Mumbai, Chennai and Kolkata, and dedicated freight corridors carry goods by rail`,
    prereqs: [], ext: [], sources: [G("Highways, Railways and Transport Corridors")],
  },
  {
    id: "C06", slug: "ports-waterways", title: "Ports and Waterways", group: "Transport", tier: "core",
    oneLiner: t`India's major ports line both coasts, from Kandla (Deendayal) and Mumbai in the west to Kolkata and Paradip in the east; national waterways carry goods on rivers and canals`,
    prereqs: [], ext: [], sources: [G("Ports and Maritime Infrastructure")],
  },
];
