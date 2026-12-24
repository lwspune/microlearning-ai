import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Climatology prerequisite graph (NCERT Class 11 "Fundamentals of Physical Geography" (and Balbharati Std XI Geography), for NDA's General Ability Test):
 * the atmosphere's layers, heat and temperature, pressure and winds, moisture and rainfall, cyclones and fronts, and the world's climates.
 * `sources`: PYQ Vault's NDA Geography subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/climatology-atmosphere-and-weather#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "atmosphere-layers", title: "Composition and Layers of the Atmosphere", group: "Atmosphere and heat", tier: "core",
    oneLiner: t`Dry air is about 78% nitrogen and 21% oxygen; the atmosphere's layers from the ground up are the troposphere, where weather happens, the stratosphere with its ozone layer, the mesosphere, the thermosphere and the exosphere`,
    prereqs: [], ext: [], sources: [G("Atmospheric Layers, Composition and Aurora")],
  },
  {
    id: "C02", slug: "insolation-temperature", title: "Insolation, Heat Budget and Temperature", group: "Atmosphere and heat", tier: "core",
    oneLiner: t`The Sun heats the ground and the ground heats the air above it, so temperature falls with height in the troposphere, by about 6.5 °C a kilometre; an inversion is a layer where it rises instead`,
    prereqs: ["C01"], ext: [], sources: [G("Insolation, Temperature and Solar Geometry")],
  },
  {
    id: "C03", slug: "pressure-belts", title: "Pressure Belts and Planetary Winds", group: "Pressure and winds", tier: "core",
    oneLiner: t`Wind blows from high to low pressure and the Coriolis force bends it, to the right in the northern hemisphere; the pressure belts give the trade winds, the westerlies and the polar easterlies`,
    prereqs: ["C02"], ext: [], sources: [G("Atmospheric Pressure and Winds")],
  },
  {
    id: "C04", slug: "seasonal-local-winds", title: "Seasonal and Local Winds and Jet Streams", group: "Pressure and winds", tier: "core",
    oneLiner: t`Land and sea breezes and the monsoons come from land and water heating differently; local winds such as the Chinook, the Foehn, the Loo and the Mistral are named for where they blow; jet streams are fast winds high in the troposphere`,
    prereqs: ["C03"], ext: [], sources: [G("Atmospheric Pressure and Winds"), G("Cyclones, Fronts and Local Winds")],
  },
  {
    id: "C05", slug: "humidity-clouds", title: "Humidity, Condensation and Clouds", group: "Moisture", tier: "core",
    oneLiner: t`Relative humidity is the air's water vapour as a share of what it could hold at that temperature; cooled to its dew point, air condenses into dew, frost, fog and clouds such as cirrus, cumulus, stratus and nimbus`,
    prereqs: ["C02"], ext: [], sources: [G("Humidity, Condensation, Clouds and Precipitation")],
  },
  {
    id: "C06", slug: "precipitation", title: "Precipitation and Types of Rainfall", group: "Moisture", tier: "core",
    oneLiner: t`Precipitation falls as rain, snow, sleet or hail; rain is convectional when heated air rises, orographic when a mountain lifts moist air (leaving a rain shadow beyond it), and cyclonic or frontal when air masses meet`,
    prereqs: ["C05"], ext: [], sources: [G("Humidity, Condensation, Clouds and Precipitation")],
  },
  {
    id: "C07", slug: "cyclones-fronts", title: "Air Masses, Fronts and Cyclones", group: "Pressure and winds", tier: "core",
    oneLiner: t`Where unlike air masses meet they form fronts; temperate cyclones grow along fronts, while tropical cyclones form over warm seas and are called hurricanes, typhoons or cyclones by region`,
    prereqs: ["C03"], ext: [], sources: [G("Cyclones, Fronts and Local Winds")],
  },
  {
    id: "C08", slug: "climate-classification", title: "Climate Classification and Climatic Regions", group: "Climate", tier: "core",
    oneLiner: t`Köppen sorted climates by temperature and rainfall into groups lettered A to E (tropical, dry, warm temperate, cold, polar); each region, such as the Mediterranean or the monsoon lands, has its own pattern of seasons`,
    prereqs: ["C06"], ext: [], sources: [G("Climate Classification and Zones")],
  },
];
