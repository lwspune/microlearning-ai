import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * World and Human Geography prerequisite graph (NCERT Class 12 "Fundamentals of Human Geography" and Class 11 "Fundamentals of Physical Geography", for NDA's General Ability Test):
 * the world's rivers, canals and straits, places on the world map, and population, cities and migration.
 * `sources`: PYQ Vault's NDA Geography subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/world-and-human-geography#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "world-water-bodies", title: "World Rivers, Canals and Straits", group: "World", tier: "core",
    oneLiner: t`The Nile is the world's longest river and the Amazon carries the most water; the Suez Canal joins the Mediterranean to the Red Sea and the Panama Canal the Atlantic to the Pacific; straits such as Malacca and Hormuz carry much of world trade`,
    prereqs: [], ext: [], sources: [G("World — Rivers, Canals and Water Bodies")],
  },
  {
    id: "C02", slug: "world-places", title: "Places on the World Map", group: "World", tier: "core",
    oneLiner: t`The equator, the tropics and the major meridians pass through particular countries; places are found by their latitude and longitude`,
    prereqs: [], ext: [], sources: [G("World — Coordinates, Time and Place")],
  },
  {
    id: "C03", slug: "population-settlement", title: "Population, Cities and Migration", group: "People", tier: "core",
    oneLiner: t`Population density, growth and migration vary across the world; more than half of the world's people now live in towns and cities, some in megacities of over ten million`,
    prereqs: [], ext: [], sources: [G("Human Geography — Megacities and Population")],
  },
];
