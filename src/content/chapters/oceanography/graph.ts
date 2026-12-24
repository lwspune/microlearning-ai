import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Oceanography prerequisite graph (NCERT Class 11 "Fundamentals of Physical Geography" (and Balbharati Std XI Geography), for NDA's General Ability Test):
 * the relief of the ocean floor, waves and tides, ocean currents, and the temperature and salinity of sea water, with coral reefs.
 * `sources`: PYQ Vault's NDA Geography subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/oceanography#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "ocean-floor-waves", title: "Ocean Floor Relief and Waves", group: "Ocean floor", tier: "core",
    oneLiner: t`From the coast, the ocean floor drops from the continental shelf down the continental slope to the abyssal plain, broken by mid-ocean ridges and deep trenches; waves are energy moving through the water`,
    prereqs: [], ext: [], sources: [G("Ocean Waves and Sea-Floor Topography")],
  },
  {
    id: "C02", slug: "tides", title: "Tides", group: "Ocean movements", tier: "core",
    oneLiner: t`Tides are the sea's daily rise and fall, raised mainly by the Moon's pull; spring tides, the highest, come at new and full moon, when Sun, Moon and Earth are in line, and neap tides at the quarter moons`,
    prereqs: [], ext: [], sources: [G("Tides and Ocean Movements")],
  },
  {
    id: "C03", slug: "ocean-currents", title: "Ocean Currents", group: "Ocean movements", tier: "core",
    oneLiner: t`Ocean currents are steady flows driven by the planetary winds and by differences in density; warm currents such as the Gulf Stream and the Kuroshio flow poleward, cold ones such as the Labrador and the Humboldt flow towards the equator`,
    prereqs: [], ext: [], sources: [G("Ocean Currents"), G("Tides and Ocean Movements")],
  },
  {
    id: "C04", slug: "salinity-coral-reefs", title: "Temperature, Salinity and Coral Reefs", group: "Ocean water", tier: "core",
    oneLiner: t`Sea water averages about 35 parts of salt per thousand, more in enclosed hot seas; coral reefs grow in warm, clear, shallow water, as fringing reefs, barrier reefs and atolls`,
    prereqs: [], ext: [], sources: [G("Marine Ecosystems — Coral Reefs")],
  },
];
