import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * World History prerequisite graph (NCERT Class 11 "Themes in World History", with Class 9 and 10 "India and the
 * Contemporary World", for NDA's General Ability Test): the Renaissance and the voyages, the American and French
 * revolutions, the Industrial Revolution, and the twentieth century's wars, revolutions and institutions.
 * `sources`: PYQ Vault's NDA World History subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const W = (sub: string) => `nda/world-history#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "renaissance-exploration", title: "Renaissance, Voyages and the New Science", group: "Early modern world", tier: "core",
    oneLiner: t`Humanism grew in Italian cities from the fourteenth century; Columbus (1492) and Vasco da Gama (1498) opened sea routes; Copernicus put the Sun at the centre of the planets`,
    prereqs: [], ext: [], sources: [W("Renaissance, Exploration and Scientific Revolution")],
  },
  {
    id: "C02", slug: "age-of-revolutions", title: "The American and French Revolutions", group: "Revolutions", tier: "core",
    oneLiner: t`The American colonies declared independence on 4 July 1776; the French Revolution began in 1789, brought the Jacobins' Reign of Terror and ended with Napoleon's rise`,
    prereqs: [], ext: [], sources: [W("Enlightenment and Political Revolutions")],
  },
  {
    id: "C03", slug: "industrial-revolution", title: "The Industrial Revolution", group: "Revolutions", tier: "core",
    oneLiner: t`Britain industrialised first, from about 1780: cotton machines such as Kay's flying shuttle, Watt's steam engine and the railways changed how goods were made and moved`,
    prereqs: [], ext: [], sources: [W("Industrial Revolution")],
  },
  {
    id: "C04", slug: "twentieth-century-world", title: "Wars and Revolutions of the Twentieth Century", group: "Twentieth century", tier: "core",
    oneLiner: t`The First World War (1914–18), the Russian Revolution (1917), the Second World War (1939–45), the United Nations (1945) and the Bretton Woods institutions shaped the century`,
    prereqs: [], ext: [], sources: [W("20th Century — World Wars, Modernity and Global Institutions")],
  },
];
