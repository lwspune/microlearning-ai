import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Population: Part 2: prerequisite graph (Balbharati Std XII Geography; PLAN.md "Std XII Geography").
 * `sources`: PYQ Vault's HSC Geography subtopics.
 */
const S = (sub: string) => `mh-hsc-12/population-part-2#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "population-pyramids", title: "Age Structure and Population Pyramids", group: "Population", tier: "core", visual: true,
    oneLiner: t`A population pyramid shows males and females in each age group; its shape is expansive, constrictive or stationary`,
    prereqs: [], ext: [], sources: [S("Age Structure and Population Pyramids")],
  },
  {
    id: "C02", slug: "sex-ratio-literacy", title: "Sex Ratio and Literacy", group: "Population", tier: "core", visual: true,
    oneLiner: t`In India the sex ratio is females per 1,000 males, and the literacy rate counts people above seven who can read, write and calculate with understanding`,
    prereqs: [], ext: [], sources: [S("Sex Composition"), S("Literacy and Education")],
  },
  {
    id: "C03", slug: "demographic-dividend", title: "Dependency and Demographic Dividend", group: "Population", tier: "core", visual: true,
    oneLiner: t`When births fall, workers outnumber dependants for some decades; with the right policies this growth in the economy is the demographic dividend`,
    prereqs: ["C01"], ext: [], sources: [S("Demographic Dividend")],
  },
  {
    id: "C04", slug: "occupational-structure", title: "Occupations and Rural-Urban Composition", group: "Population", tier: "core", visual: true,
    oneLiner: t`As an economy develops, its workers move from primary to secondary and tertiary occupations; rural and urban areas differ in what people do`,
    prereqs: [], ext: [], sources: [S("Occupational Structure"), S("Rural-Urban Composition")],
  },
  {
    id: "C05", slug: "migration", title: "Migration: Types and Causes", group: "Population", tier: "core", visual: true,
    oneLiner: t`Migration is internal or external, short-term, long-term or permanent, voluntary or involuntary; push factors drive people out and pull factors draw them in`,
    prereqs: [], ext: [], sources: [S("Migration: Types and Causes")],
  },
  {
    id: "C06", slug: "impact-of-migration", title: "Impact of Migration", group: "Population", tier: "core", visual: true,
    oneLiner: t`Migration changes the number, sex ratio and age structure of both the donor region that people leave and the recipient region they reach`,
    prereqs: ["C02", "C05"], ext: [], sources: [S("Impact of Migration on Population Structure")],
  },
];
