import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Geography: Nature and Scope: prerequisite graph (Balbharati Std XII Geography; PLAN.md "Std XII Geography").
 * `sources`: PYQ Vault's HSC Geography subtopics.
 */
const S = (sub: string) => `mh-hsc-12/geography-nature-and-scope#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "branches-of-geography", title: "Branches of Geography", group: "Geography", tier: "core", visual: true,
    oneLiner: t`Physical geography studies the lithosphere, atmosphere, hydrosphere and biosphere; human geography studies people and their environment`,
    prereqs: [], ext: [], sources: [S("Branches of Geography")],
  },
  {
    id: "C02", slug: "nature-of-geography", title: "The Nature of Geography", group: "Geography", tier: "core", visual: true,
    oneLiner: t`Geography studies space and time, looks for causes, is dynamic, and is dualistic: determinism holds that nature rules, possibilism that people choose`,
    prereqs: ["C01"], ext: [], sources: [S("Nature of Geography as a Discipline")],
  },
  {
    id: "C03", slug: "skills-of-a-geographer", title: "Skills of a Geographer", group: "Geography", tier: "core", visual: true,
    oneLiner: t`A geographer observes, collects, organises, maps and analyses data; Hecataeus, Strabo and Ptolemy began by describing the earth`,
    prereqs: [], ext: [], sources: [S("Nature of Geography as a Discipline")],
  },
  {
    id: "C04", slug: "links-with-other-subjects", title: "Geography and Other Subjects", group: "Geography", tier: "core", visual: true,
    oneLiner: t`Each branch of geography meets a science or social science: geomorphology with geology, population geography with demography`,
    prereqs: ["C01"], ext: [], sources: [S("Scope of Geography and Its Links with Other Subjects")],
  },
  {
    id: "C05", slug: "trends-and-careers", title: "New Trends and Careers", group: "Geography", tier: "core", visual: true,
    oneLiner: t`GPS, GIS, satellites and computer models now map and predict change, and open careers from cartographer to urban planner`,
    prereqs: ["C03"], ext: [], sources: [S("Latest Trends and Careers in Geography")],
  },
];
