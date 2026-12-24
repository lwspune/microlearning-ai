import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * India's Physical Environment prerequisite graph (NCERT Class 11 "India: Physical Environment" (and Class 9 "Contemporary India I"), for NDA's General Ability Test):
 * India's location and frontiers, its mountains, plains, plateaus and coasts, its rivers and lakes, its climate and monsoon, soils, natural vegetation, and its states and islands.
 * `sources`: PYQ Vault's NDA Geography subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/indian-geography-physical-features#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "india-location", title: "India's Location, Extent and Neighbours", group: "Location", tier: "core",
    oneLiner: t`Mainland India lies between about 8°4′N and 37°6′N and 68°7′E and 97°25′E; the Tropic of Cancer crosses it, and its standard time is set at 82°30′E`,
    prereqs: [], ext: [], sources: [G("Location, Extent and Frontiers of India")],
  },
  {
    id: "C02", slug: "himalayas", title: "The Himalayas", group: "Relief", tier: "core",
    oneLiner: t`The Himalayas run in three parallel ranges: the Greater Himalaya (Himadri), the Lesser Himalaya (Himachal) and the Shiwaliks, with the Trans-Himalaya to the north and the Purvanchal hills in the east`,
    prereqs: ["C01"], ext: [], sources: [G("Mountains, Plateaus and Plains of India")],
  },
  {
    id: "C03", slug: "plains-plateaus-coasts", title: "Plains, Plateaus, Desert and Coasts", group: "Relief", tier: "core",
    oneLiner: t`South of the Himalayas lie the alluvial plains of the Indus, Ganga and Brahmaputra; south of them the old Peninsular Plateau, edged by the Western and Eastern Ghats and the coastal plains, with the Thar Desert to the west`,
    prereqs: ["C01"], ext: [], sources: [G("Mountains, Plateaus and Plains of India")],
  },
  {
    id: "C04", slug: "himalayan-rivers", title: "Himalayan Rivers", group: "Drainage", tier: "core",
    oneLiner: t`The Indus, Ganga and Brahmaputra rise in or beyond the Himalayas and flow all year, fed by snow and rain; the Ganga begins where the Bhagirathi and the Alaknanda meet at Devprayag`,
    prereqs: ["C02"], ext: [], sources: [G("Indian Rivers, Lakes and Water Bodies")],
  },
  {
    id: "C05", slug: "peninsular-rivers-lakes", title: "Peninsular Rivers and Lakes", group: "Drainage", tier: "core",
    oneLiner: t`Most Peninsular rivers, the Mahanadi, Godavari, Krishna and Kaveri, flow east to the Bay of Bengal and build deltas; the Narmada and the Tapi flow west through rift valleys and end in estuaries`,
    prereqs: ["C03"], ext: [], sources: [G("Indian Rivers, Lakes and Water Bodies")],
  },
  {
    id: "C06", slug: "india-climate-monsoon", title: "India's Climate and the Monsoon", group: "Climate, soils and vegetation", tier: "core",
    oneLiner: t`India has a monsoon climate: the south-west monsoon reaches Kerala in early June and brings most of the year's rain, then retreats from October, when the north-east monsoon rains on Tamil Nadu`,
    prereqs: [], ext: [], sources: [G("Indian Soils and Climate-Agriculture")],
  },
  {
    id: "C07", slug: "indian-soils", title: "Soils of India", group: "Climate, soils and vegetation", tier: "core",
    oneLiner: t`Alluvial soil covers the northern plains, black soil the Deccan lava plateau, red soil the old crystalline rocks of the south and east, and laterite the high-rainfall uplands`,
    prereqs: [], ext: [], sources: [G("Indian Soils and Climate-Agriculture")],
  },
  {
    id: "C08", slug: "natural-vegetation", title: "Natural Vegetation and Protected Areas", group: "Climate, soils and vegetation", tier: "core",
    oneLiner: t`India's forests follow its rainfall: tropical evergreen forests in the wettest areas, tropical deciduous (monsoon) forests over most of the country, thorn forests in the dry north-west, and mangroves on the deltas`,
    prereqs: ["C06"], ext: [], sources: [G("Forests and Natural Vegetation of India")],
  },
  {
    id: "C09", slug: "states-islands", title: "States, Union Territories and Islands", group: "Location", tier: "core",
    oneLiner: t`India is a union of states and union territories; its island groups are the Andaman and Nicobar Islands in the Bay of Bengal and the coral Lakshadweep Islands in the Arabian Sea`,
    prereqs: ["C01"], ext: [], sources: [G("Indian States and Islands")],
  },
];
