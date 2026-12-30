import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Primary Economic Activities: prerequisite graph (Balbharati Std XII Geography; PLAN.md "Std XII Geography").
 * `sources`: PYQ Vault's HSC Geography subtopics.
 */
const S = (sub: string) => `mh-hsc-12/primary-economic-activities#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "hunting-gathering", title: "Primary Activities, Hunting and Gathering", group: "Primary activities", tier: "core", visual: true,
    oneLiner: t`Primary activities take their product directly from nature; hunting and gathering are the oldest of them`,
    prereqs: [], ext: [], sources: [S("Nature of Primary Economic Activities"), S("Hunting and Gathering")],
  },
  {
    id: "C02", slug: "lumbering", title: "Lumbering", group: "Primary activities", tier: "core", visual: true,
    oneLiner: t`Commercial lumbering belongs to the temperate coniferous forests, where tall softwood trees of one kind grow together`,
    prereqs: ["C01"], ext: [], sources: [S("Lumbering")],
  },
  {
    id: "C03", slug: "fishing", title: "Fishing", group: "Primary activities", tier: "core", visual: true,
    oneLiner: t`The best fishing grounds have a wide, shallow continental shelf, a meeting of warm and cold currents, plankton and a cool climate`,
    prereqs: ["C01"], ext: [], sources: [S("Fishing")],
  },
  {
    id: "C04", slug: "animal-husbandry-mining", title: "Animal Husbandry and Mining", group: "Primary activities", tier: "core", visual: true,
    oneLiner: t`Animal husbandry follows the grasslands between set latitudes; mining follows minerals, wherever the rocks hold them`,
    prereqs: ["C01"], ext: [], sources: [S("Animal Husbandry"), S("Mining")],
  },
  {
    id: "C05", slug: "subsistence-farming", title: "Shifting and Intensive Subsistence Farming", group: "Primary activities", tier: "core", visual: true,
    oneLiner: t`Shifting cultivators burn forest and move on after two or three years; intensive subsistence farmers take the most food from small permanent plots`,
    prereqs: ["C01"], ext: [], sources: [S("Agriculture and Its Types")],
  },
  {
    id: "C06", slug: "commercial-farming", title: "Commercial Farming", group: "Primary activities", tier: "core", visual: true,
    oneLiner: t`Extensive grain farms, plantations, market gardens and horticulture all grow for sale, but differ in farm size, labour, crop and place`,
    prereqs: ["C05"], ext: [], sources: [S("Agriculture and Its Types")],
  },
];
