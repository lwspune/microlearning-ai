import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * The Earth in Space prerequisite graph (NCERT Class 6 "The Earth: Our Habitat" and Class 11 "Fundamentals of Physical Geography", for NDA's General Ability Test):
 * the solar system, the Earth's rotation, revolution and seasons, and latitude, longitude and time.
 * `sources`: PYQ Vault's NDA Geography subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/earth-in-space-maps-and-coordinates#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "solar-system", title: "The Solar System", group: "Earth in space", tier: "core",
    oneLiner: t`Eight planets circle the Sun: the rocky inner planets Mercury, Venus, Earth and Mars, and the giant outer planets Jupiter, Saturn, Uranus and Neptune`,
    prereqs: [], ext: [], sources: [G("Planets and Solar System")],
  },
  {
    id: "C02", slug: "earth-motions-seasons", title: "Rotation, Revolution and Seasons", group: "Earth in space", tier: "core",
    oneLiner: t`The Earth turns west to east once a day, giving day and night, and circles the Sun in about 365¼ days; its axis is tilted, so the seasons change, with solstices about 21 June and 22 December`,
    prereqs: ["C01"], ext: [], sources: [G("Earth's Shape, Rotation and Motion")],
  },
  {
    id: "C03", slug: "latitude-longitude-time", title: "Latitude, Longitude and Time", group: "Locating places", tier: "core",
    oneLiner: t`Latitude is measured from the equator and longitude from the prime meridian at Greenwich; the Earth turns 15° of longitude an hour, so local time changes by 4 minutes a degree, and the International Date Line sits near 180°`,
    prereqs: ["C02"], ext: [], sources: [G("Latitude, Longitude and Geographical Grid"), G("Time Zones and International Date Line"), G("Maps and GPS")],
  },
];
