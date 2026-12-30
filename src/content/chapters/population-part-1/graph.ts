import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Population: Part 1: prerequisite graph (Balbharati Std XII Geography; PLAN.md "Std XII Geography").
 * `sources`: PYQ Vault's HSC Geography subtopics.
 */
const S = (sub: string) => `mh-hsc-12/population-part-1#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "where-people-live", title: "Where the World's People Live", group: "Population", tier: "core", visual: true,
    oneLiner: t`People are spread unevenly: Asia has about 60% of them on about 30% of the land; population density is total population divided by total area`,
    prereqs: [], ext: [], sources: [S("Distribution and Density of Population"), S("Patterns of Population Distribution")],
  },
  {
    id: "C02", slug: "physical-factors", title: "Physical Factors and Population", group: "Population", tier: "core", visual: true,
    oneLiner: t`Flat land, an equable climate, fresh water and fertile soil draw people; mountains, deserts, snow and dense equatorial forest keep them few`,
    prereqs: ["C01"], ext: [], sources: [S("Physical Factors Affecting Population Distribution")],
  },
  {
    id: "C03", slug: "human-factors", title: "Human Factors and Population", group: "Population", tier: "core", visual: true,
    oneLiner: t`Farming, mining, transport, cities and government policy raise or lower the population of a place, sometimes against its physical conditions`,
    prereqs: ["C01"], ext: [], sources: [S("Human Factors Affecting Population Distribution")],
  },
  {
    id: "C04", slug: "birth-death-growth", title: "Birth Rate, Death Rate and Growth", group: "Population", tier: "core", visual: true,
    oneLiner: t`Births, deaths and migration change a population; crude birth and death rates are counted per 1,000 people in a year`,
    prereqs: [], ext: [], sources: [S("Components of Population Change"), S("Birth Rate, Death Rate and Growth Rate")],
  },
  {
    id: "C05", slug: "demographic-transition", title: "Demographic Transition Theory", group: "Population", tier: "core", visual: true,
    oneLiner: t`As a country develops it passes through five stages, from high birth and death rates to low ones, with the fastest growth in stage 2`,
    prereqs: ["C04"], ext: [], sources: [S("Demographic Transition Theory")],
  },
];
