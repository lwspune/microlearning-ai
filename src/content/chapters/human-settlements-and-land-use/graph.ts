import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Human Settlements and Land Use: prerequisite graph (Balbharati Std XII Geography; PLAN.md "Std XII Geography").
 * `sources`: PYQ Vault's HSC Geography subtopics.
 */
const S = (sub: string) => `mh-hsc-12/human-settlements-and-land-use#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "settlement-types", title: "Settlements and Their Types", group: "Settlements", tier: "core", visual: true,
    oneLiner: t`A settlement is a group of houses and the people using the land; by the spacing of houses it is compact, semi-clustered, dispersed or isolated`,
    prereqs: [], ext: [], sources: [S("Factors Affecting Human Settlements"), S("Types of Settlements")],
  },
  {
    id: "C02", slug: "settlement-patterns", title: "Patterns of Settlements", group: "Settlements", tier: "core", visual: true,
    oneLiner: t`A pattern is the shape houses make on the ground: linear, rectangular, radial, circular, triangular or patternless`,
    prereqs: ["C01"], ext: [], sources: [S("Patterns of Settlements")],
  },
  {
    id: "C03", slug: "urban-functions", title: "Urban Settlements and Their Functions", group: "Settlements", tier: "core", visual: true,
    oneLiner: t`Towns are named for their main function, such as administrative, industrial or religious, but every growing town takes on many functions`,
    prereqs: ["C01"], ext: [], sources: [S("Types of Urban Settlements and Their Functions")],
  },
  {
    id: "C04", slug: "rural-land-use", title: "Rural Land Use", group: "Settlements", tier: "core", visual: true,
    oneLiner: t`Rural land records sort land into nine classes, among them forests, net sown area and fallow, told apart by how long the land has lain uncultivated`,
    prereqs: [], ext: [], sources: [S("Rural Land Use")],
  },
  {
    id: "C05", slug: "urban-land-use", title: "Urban Land Use and Land Cover", group: "Settlements", tier: "core", visual: true,
    oneLiner: t`Land cover is what covers the ground; land use is what people do with it. Towns have residential, commercial, industrial and other uses`,
    prereqs: [], ext: [], sources: [S("Urban Land Use")],
  },
  {
    id: "C06", slug: "fringe-and-suburbs", title: "Rural-Urban Fringe and Suburbs", group: "Settlements", tier: "core", visual: true,
    oneLiner: t`Between city and village lies the rural-urban fringe, a mixture of both; suburbs are towns that grew because of the main city`,
    prereqs: ["C04", "C05"], ext: [], sources: [S("Rural-Urban Fringe and Suburbs")],
  },
];
