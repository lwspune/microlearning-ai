import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Ecosystems and Energy Flow (Balbharati Std XII Biology, Ch.14): flows, food chains,
 * pyramids and cycles, with the book's terms. Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const opt = (step?: number, tone?: Tone) => ({ ...(step && { step }), ...(tone && { tone }) });
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...opt(step, tone) });
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...opt(step, tone) });
const text = (at: Pt, label: string, labelAt: At = "n", step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "label", at, label, labelAt, ...opt(step, tone) });
/** A pyramid tier: a trapezoid centred on x = cx, from width wb at y0 to width wt at y1. */
const tier = (cx: number, y0: number, y1: number, wb: number, wt: number, label?: string, step?: number, tone?: Tone): FigureElement => ({
  kind: "area",
  points: [[cx - wb / 2, y0], [cx + wb / 2, y0], [cx + wt / 2, y1], [cx - wt / 2, y1]],
  ...(label && { label }),
  ...opt(step, tone),
});
const fig = (alt: string, h: number, elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y: [0, h] }, elements });

// ---- C01 Productivity --------------------------------------------------------------------------------------

export const ecosystemProductivity = fig(
  "Two boxes, living community plus non-living world, make an ecosystem; below, sunlight goes to plants, which make biomass; the rate of this is primary productivity",
  4.6,
  [
    box([2.3, 4.0], 3.9, "Living community", 1),
    text([5, 4.0], "+", "e", 1, "accent"),
    box([7.7, 4.0], 3.9, "Non-living world", 1),
    text([5, 3.05], "= ecosystem", "n", 1),
    box([1.15, 1.6], 1.9, "Sunlight", 2, "muted"),
    arrow([2.15, 1.6], [3.45, 1.6], 2),
    box([4.35, 1.6], 1.7, "Plants", 2),
    arrow([5.25, 1.6], [6.6, 1.6], 2),
    box([7.6, 1.6], 1.9, "Biomass", 2, "good"),
    text([5.9, 1.2], "rate = primary productivity", "s", 3, "accent"),
  ],
);

export const gppSplit = fig(
  "A long bar, GPP, the total made by photosynthesis, in g/m²/day; arrows split it into respiration and NPP, what is left for consumers: NPP = GPP − R",
  4.4,
  [
    text([5, 3.75], "mass per area per time: g/m²/day", "n", 1),
    box([5, 3.0], 8.4, "GPP: total made by photosynthesis", 2, "accent", 0.7),
    arrow([2.0, 2.6], [2.0, 1.95], 3),
    arrow([6.4, 2.6], [6.4, 1.95], 3),
    box([2.0, 1.6], 3.0, "Respiration", 3, "bad"),
    box([6.4, 1.6], 5.2, "NPP: left for consumers", 3, "good"),
    text([5, 0.85], "NPP = GPP − R", "s", 3, "accent"),
  ],
);

export const sunlightToConsumers = fig(
  "Sunlight goes to PAR, under 50% of it, 400–700 nm, then to plants; productivity depends on light, temperature, water and nutrients; plants pass food to consumers, whose rate is secondary productivity",
  3.9,
  [
    box([1.15, 3.3], 1.9, "Sunlight", 1, "muted"),
    arrow([2.15, 3.3], [2.9, 3.3], 1),
    box([4.6, 3.3], 3.3, "PAR: under 50%", 1, "accent"),
    text([4.6, 2.95], "400–700 nm", "s", 1),
    arrow([6.3, 3.3], [7.0, 3.3], 1),
    box([7.95, 3.3], 1.7, "Plants", 1, "good"),
    text([3.4, 1.55], "depends on light, temperature,", "n", 2),
    text([3.4, 1.0], "water, nutrients", "n", 2),
    arrow([7.95, 2.95], [7.95, 1.55], 3),
    box([7.95, 1.2], 2.4, "Consumers", 3),
    text([9.6, 0.45], "secondary productivity", "w", 3, "accent"),
  ],
);

export const nppWorked = fig(
  "A bar GPP 800 g/m²/yr drawn to scale, split into R 200 and NPP 600",
  3.6,
  [
    box([5, 2.8], 8, "GPP 800", 0, "accent", 0.7),
    text([9.0, 3.25], "g/m²/yr", "ne"),
    arrow([2.0, 2.4], [2.0, 1.75], 1),
    box([2.0, 1.4], 2, "R 200", 1, "bad"),
    arrow([6.0, 2.4], [6.0, 1.75], 2),
    box([6.0, 1.4], 6, "NPP 600", 2, "good"),
    text([5, 0.75], "800 − 200 = 600", "s", 2, "accent"),
  ],
);

// ---- C02 Decomposition -------------------------------------------------------------------------------------

export const decompositionSteps = fig(
  "A column of boxes: detritus (dead remains and faecal matter), then fragmentation (earthworms break it into pieces), leaching (nutrients sink into soil) and catabolism (bacterial and fungal enzymes)",
  5.2,
  [
    box([2.0, 4.6], 3.2, "Detritus", 0, "muted"),
    text([3.7, 4.6], "dead remains, faecal matter", "e"),
    arrow([2.0, 4.25], [2.0, 3.75], 1),
    box([2.0, 3.4], 3.2, "Fragmentation", 1),
    text([3.7, 3.4], "earthworms: small pieces", "e", 1),
    arrow([2.0, 3.05], [2.0, 2.55], 2),
    box([2.0, 2.2], 3.2, "Leaching", 2),
    text([3.7, 2.2], "nutrients sink into soil", "e", 2),
    arrow([2.0, 1.85], [2.0, 1.35], 3),
    box([2.0, 1.0], 3.2, "Catabolism", 3),
    text([3.7, 1.0], "bacterial and fungal enzymes", "e", 3),
  ],
);

export const humusSteps = fig(
  "A column of boxes: catabolism, then humification (dark, amorphous humus), then mineralization (humus slowly degraded), giving inorganic nutrients; warm, moist, oxygen-rich soil makes it faster",
  5.6,
  [
    box([2.2, 5.0], 3.4, "Catabolism", 0, "muted"),
    arrow([2.2, 4.65], [2.2, 4.15], 1),
    box([2.2, 3.8], 3.4, "Humification", 1),
    text([4.0, 3.8], "dark, amorphous humus", "e", 1),
    arrow([2.2, 3.45], [2.2, 2.95], 2),
    box([2.2, 2.6], 3.4, "Mineralization", 2),
    text([4.0, 2.6], "humus slowly degraded", "e", 2),
    arrow([2.2, 2.25], [2.2, 1.75], 2),
    box([2.4, 1.4], 4.4, "Inorganic nutrients", 2, "good"),
    text([5, 0.15], "warm, moist, oxygen-rich soil: faster", "n", 3, "good"),
  ],
);

export const slowDecomposition = fig(
  "Cold soil (microbes slow) and waterlogged soil (less oxygen) both point to slow decomposition",
  3.2,
  [
    box([2.3, 2.6], 2.6, "Cold soil", 1),
    text([2.3, 2.3], "microbes slow", "s", 1),
    box([7.3, 2.6], 3.8, "Waterlogged soil", 2),
    text([7.3, 2.3], "less oxygen", "s", 2),
    arrow([2.7, 1.5], [3.6, 0.85], 1),
    arrow([6.9, 1.5], [6.0, 0.85], 2),
    box([4.8, 0.5], 4.2, "Slow decomposition", 1, "bad"),
  ],
);

// ---- C03 Energy flow ---------------------------------------------------------------------------------------

export const trophicLadder = fig(
  "Sunlight at the bottom feeds producers (1st level, e.g. phytoplankton), then arrows up to herbivores (2nd, e.g. zooplankton, cow) and carnivores (3rd, e.g. fish, wolf); the flow is one-way, with no return",
  5.4,
  [
    box([3.9, 0.5], 1.9, "Sunlight", 1, "muted"),
    arrow([3.9, 0.85], [3.9, 1.4], 1),
    box([3.9, 1.75], 3.6, "Producers (1st)", 1, "good"),
    text([5.85, 1.75], "phytoplankton", "e", 1),
    arrow([3.9, 2.1], [3.9, 2.7], 2),
    box([3.9, 3.05], 3.6, "Herbivores (2nd)", 2),
    text([5.85, 3.05], "zooplankton, cow", "e", 2),
    arrow([3.9, 3.4], [3.9, 4.0], 2),
    box([3.9, 4.35], 3.6, "Carnivores (3rd)", 2),
    text([5.85, 4.35], "fish, wolf", "e", 2),
    text([1.05, 3.1], "one-way", "n", 3, "bad"),
    text([1.05, 2.55], "no return", "n", 3, "bad"),
  ],
);

export const tenPercentLaw = fig(
  "Producers, herbivores and carnivores in a column, each arrow passing on 10%: 5000 J, 500 J, 50 J; a top carnivore would get only 5 J",
  5.6,
  [
    box([2.8, 5.0], 3.2, "Producers"),
    arrow([2.8, 4.65], [2.8, 3.95], 1),
    text([3.0, 4.3], "10%", "e", 1, "accent"),
    box([2.8, 3.6], 3.2, "Herbivores"),
    arrow([2.8, 3.25], [2.8, 2.55], 1),
    text([3.0, 2.9], "10%", "e", 1, "accent"),
    box([2.8, 2.2], 3.2, "Carnivores"),
    text([4.6, 5.0], "5000 J", "e", 2, "accent"),
    text([4.6, 3.6], "500 J", "e", 2, "accent"),
    text([4.6, 2.2], "50 J", "e", 2, "accent"),
    arrow([2.8, 1.85], [2.8, 1.15], 3, "muted"),
    box([2.8, 0.8], 3.2, "Top carnivores", 3, "muted"),
    text([4.6, 0.8], "5 J: too little", "e", 3, "bad"),
  ],
);

export const tenPercentWorked = fig(
  "Producers 10,000 J; an arrow passes 10% down to herbivores, 1000 J; 9000 J is lost as heat",
  3.6,
  [
    box([3.0, 3.0], 4.4, "Producers: 10,000 J"),
    arrow([3.0, 2.65], [3.0, 1.25], 1),
    text([3.2, 1.95], "10%", "e", 1, "accent"),
    box([3.0, 0.9], 4.4, "Herbivores", 1, "good"),
    text([5.35, 0.9], "1000 J", "e", 2, "accent"),
    text([7.4, 1.95], "9000 J lost as heat", "n", 2, "bad"),
  ],
);

// ---- C04 Ecological pyramids -------------------------------------------------------------------------------

export const pyramidIdea = fig(
  "An upright pyramid of three tiers: producers at the base, herbivores, carnivores at the top; C. Elton, 1927; the producers tier marked base",
  4.8,
  [
    tier(5, 0.3, 1.5, 8, 6, "Producers", 1, "good"),
    tier(5, 1.5, 2.7, 6, 4, "Herbivores", 1),
    tier(5, 2.7, 3.9, 4, 2, "Carnivores", 1),
    text([5, 4.05], "C. Elton (1927)", "n", 2, "accent"),
    text([8.65, 0.9], "base", "e", 3, "good"),
  ],
);

export const invertedPyramids = fig(
  "Two inverted pyramids. Numbers on a single tree: one tree at the narrow base, then insects, birds and parasites, each wider. Biomass in the ocean: phytoplankton at the narrow base, zooplankton, then fish widest",
  4.3,
  [
    tier(2.4, 0.3, 1.1, 1.4, 2.2, "Tree", 1, "good"),
    tier(2.4, 1.1, 1.9, 2.2, 3.0, "Insects", 1),
    tier(2.4, 1.9, 2.7, 3.0, 3.8, "Birds", 1),
    tier(2.4, 2.7, 3.5, 3.8, 4.6, "Parasites", 1),
    text([2.4, 3.65], "Numbers (tree)", "n", 1, "accent"),
    tier(7.55, 0.3, 1.37, 3.0, 3.6, "Phytoplankton", 2, "good"),
    tier(7.55, 1.37, 2.43, 3.6, 4.2, "Zooplankton", 2),
    tier(7.55, 2.43, 3.5, 4.2, 4.8, "Fish", 2),
    text([7.55, 3.65], "Biomass (ocean)", "n", 2, "accent"),
  ],
);

/** The pyramid of energy (after the book's Fig. 14.9): tiers, each level's share beside it, never inverted. */
export const energyPyramid = fig(
  "An upright pyramid of four tiers, labelled beside each: producers 100%, primary consumers 10%, secondary consumers 1%, tertiary consumers 0.1%; never inverted",
  4.6,
  (() => {
    const right = (y: number) => 5.8 - (2.8 * (y - 0.2)) / 4.2; // the pyramid's right edge at height y
    const ys = [0.2, 1.25, 2.3, 3.35, 4.4];
    const w = (y: number) => 2 * (right(y) - 3.0);
    const names = ["Producers 100%", "Primary consumers 10%", "Secondary consumers 1%", "Tertiary consumers 0.1%"];
    const tiers = names.map((_, i) => tier(3.0, ys[i], ys[i + 1], w(ys[i]), w(ys[i + 1]), undefined, 1, i === 0 ? "good" : undefined));
    const labels = names.map((n, i) => {
      const y = (ys[i] + ys[i + 1]) / 2;
      return text([right(y) + 0.15, y], n, "e", 2, "accent");
    });
    return [...tiers, ...labels, text([3.0, 0.5], "never inverted", "n", 3, "good")];
  })(),
);

// ---- C05 Ecological succession -----------------------------------------------------------------------------

/** Xerarch succession (after the book's Fig. 14.12, whose picture is too small to read on a phone). */
export const xerarchFlow = fig(
  "Xerarch succession as a column: bare rock, lichens, small annual plants and lichens, perennial herbs and grasses (pioneer stages); grasses, shrubs and shade-intolerant trees (intermediate stages); shade-tolerant trees (climax community)",
  6.4,
  [
    text([0.05, 5.9], "Pioneer stages", "e", 2, "accent"),
    box([6.2, 5.9], 2.2, "Bare rock", 0, "muted", 0.55),
    arrow([6.2, 5.6], [6.2, 5.3], 1),
    box([6.2, 5.0], 1.9, "Lichens", 1, undefined, 0.55),
    arrow([6.2, 4.7], [6.2, 4.4], 1),
    box([6.2, 4.1], 6.2, "Small annual plants, lichens", 1, undefined, 0.55),
    arrow([6.2, 3.8], [6.2, 3.5], 1),
    box([6.2, 3.2], 5.3, "Perennial herbs, grasses", 1, undefined, 0.55),
    arrow([6.2, 2.9], [6.2, 1.7], 1),
    text([0.05, 2.3], "Intermediate stages", "e", 2, "accent"),
    box([5.35, 1.4], 8.6, "Grasses, shrubs, shade-intolerant trees", 1, undefined, 0.55),
    arrow([6.2, 1.1], [6.2, 0.8], 3),
    box([6.2, 0.5], 4.5, "Shade-tolerant trees", 3, "good", 0.55),
    text([0.05, 0.5], "Climax community", "e", 3, "good"),
  ],
);

export const primaryVsSecondary = fig(
  "Two columns. Primary: bare rock, lava; no soil; slow. Secondary: abandoned farm; soil remains; faster",
  3.6,
  [
    { kind: "segment", from: [5, 0.2], to: [5, 3.4], tone: "muted" },
    box([2.5, 3.05], 4.0, "Primary", 1),
    text([2.5, 1.95], "bare rock, lava", "n", 1),
    text([2.5, 1.15], "no soil", "n", 1),
    box([7.5, 3.05], 4.0, "Secondary", 2),
    text([7.5, 1.95], "abandoned farm", "n", 2),
    text([7.5, 1.15], "soil remains", "n", 2),
    text([2.5, 0.25], "slow", "n", 3, "bad"),
    text([7.5, 0.25], "faster", "n", 3, "good"),
  ],
);

export const fieldRegrowth = fig(
  "An abandoned field, soil present, goes to weeds and then shrubs: secondary succession",
  1.5,
  [
    box([2.1, 1.0], 3.6, "Abandoned field"),
    text([2.1, 0.7], "soil present", "s", 1, "good"),
    arrow([3.95, 1.0], [4.8, 1.0], 2),
    box([5.65, 1.0], 1.6, "Weeds", 2),
    arrow([6.5, 1.0], [7.2, 1.0], 2),
    box([8.1, 1.0], 1.7, "Shrubs", 2),
    text([6.9, 0.7], "secondary succession", "s", 2, "accent"),
  ],
);

// ---- C06 Nutrient cycles -----------------------------------------------------------------------------------

export const cycleTypes = fig(
  "Nutrients cycle between the living and the non-living world. Gaseous cycles: reservoir in air or water, e.g. carbon, nitrogen. Sedimentary cycles: reservoir in Earth's crust, e.g. phosphorus",
  4.6,
  [
    box([2.3, 3.7], 2.9, "Living world", 1),
    box([7.5, 3.7], 3.7, "Non-living world", 1),
    arrow([3.8, 3.85], [5.6, 3.85], 1),
    arrow([5.6, 3.55], [3.8, 3.55], 1),
    text([4.7, 4.0], "nutrients cycle", "n", 1),
    box([2.5, 1.7], 2.6, "Gaseous", 2),
    text([2.5, 1.4], "in air or water", "s", 2),
    text([2.5, 0.85], "carbon, nitrogen", "s", 2, "accent"),
    box([7.5, 1.7], 3.0, "Sedimentary", 3),
    text([7.5, 1.4], "in Earth's crust", "s", 3),
    text([7.5, 0.85], "phosphorus", "s", 3, "accent"),
  ],
);

/** The carbon cycle (after the book's Fig. 14.10, with its labels Sunlight, Organic carbon, Organism decay, Human uses). */
export const carbonCycle = fig(
  "The carbon cycle. Atmospheric CO₂ along the top exchanges both ways with the oceans (71% of carbon). Sunlight and CO₂ go to plants in photosynthesis; plants feed animals; plants and animals hold organic carbon; respiration from animals returns CO₂. Fossil fuels go to human uses, whose burning returns CO₂. Organism decay turns plants and animals into dead organisms and waste, which form fossil fuels, a long-term sink",
  8.0,
  [
    box([6.0, 7.4], 7.6, "Atmospheric CO₂", 1, "accent"),
    box([8.6, 4.6], 2.4, "Oceans 71%", 1),
    arrow([8.7, 7.05], [8.7, 4.95], 1),
    arrow([9.5, 4.95], [9.5, 7.05], 1),
    box([1.6, 4.6], 2.0, "Plants", 0, "good"),
    box([5.0, 4.6], 2.0, "Animals"),
    arrow([2.65, 4.6], [3.95, 4.6]),
    text([3.3, 3.95], "organic carbon", "s"),
    box([1.05, 7.4], 1.9, "Sunlight", 2, "muted"),
    arrow([1.0, 7.05], [1.0, 4.95], 2, "muted"),
    arrow([2.5, 7.05], [2.0, 4.95], 2, "good"),
    text([2.45, 6.15], "Photosynthesis", "e", 2, "good"),
    arrow([5.7, 4.95], [5.7, 7.05], 2),
    text([5.6, 5.35], "Respiration", "w", 2),
    box([8.4, 1.6], 2.8, "Fossil fuels", 2, "muted"),
    arrow([7.6, 1.95], [7.3, 3.05], 2, "bad"),
    box([6.8, 3.4], 2.4, "Human uses", 2, "bad"),
    arrow([6.8, 3.75], [6.8, 7.05], 2, "bad"),
    text([6.9, 6.0], "Burning", "e", 2, "bad"),
    arrow([1.1, 4.25], [1.3, 1.95], 3),
    arrow([5.5, 4.25], [4.9, 1.95], 3),
    text([3.1, 2.35], "Organism decay", "n", 3),
    box([3.0, 1.6], 4.8, "Dead organisms, waste", 3, "muted"),
    arrow([5.45, 1.6], [6.95, 1.6], 3),
    text([8.4, 1.25], "long-term sink", "s", 3, "accent"),
  ],
);

/** The phosphorus cycle (after the book's Fig. 14.11). */
export const phosphorusCycle = fig(
  "The phosphorus cycle. Rain falls on rocks; weathering of rocks gives phosphate in soil; plants take it up, animals eat plants, decomposers return it to the soil. Runoff and leaching carry phosphate in solution to water; detritus settling makes sedimentation = new rocks; geological uplifting raises them as rocks again",
  7.6,
  [
    box([6.2, 6.6], 1.2, "Rain", 1, "muted"),
    arrow([6.85, 6.6], [7.75, 6.6], 1, "muted"),
    box([8.6, 6.6], 1.6, "Rocks", 1, "muted"),
    arrow([8.4, 6.25], [7.6, 4.55], 1),
    text([7.85, 5.45], "Weathering", "w", 1),
    box([6.4, 4.2], 3.9, "Phosphate in soil", 1, "accent"),
    box([2.4, 6.6], 1.8, "Plants", 1, "good"),
    box([0.9, 4.2], 1.7, "Animals", 1),
    box([2.6, 2.0], 2.7, "Decomposers", 1),
    arrow([5.0, 4.55], [3.0, 6.25], 1),
    arrow([1.9, 6.25], [1.2, 4.55], 1),
    arrow([2.6, 6.25], [2.65, 2.35], 1),
    arrow([1.1, 3.85], [1.9, 2.35], 1),
    arrow([4.0, 2.3], [5.0, 3.85], 1),
    arrow([8.0, 3.85], [8.0, 2.55], 3),
    text([7.85, 3.2], "Leaching", "w", 3),
    text([8.15, 3.2], "Runoff", "e", 3),
    box([7.25, 2.2], 4.7, "Phosphate in solution", 3),
    arrow([7.3, 1.85], [7.3, 0.95], 3),
    text([7.15, 1.4], "Detritus settling", "w", 3),
    box([6.85, 0.6], 5.6, "Sedimentation = new rocks", 3, "muted"),
    { kind: "segment", from: [9.65, 0.6], to: [9.85, 0.6], step: 3 },
    { kind: "segment", from: [9.85, 0.6], to: [9.85, 6.6], step: 3 },
    arrow([9.85, 6.6], [9.45, 6.6], 3),
    text([9.8, 7.25], "Geological uplifting", "w", 3),
  ],
);

export const coalBurning = fig(
  "Coal, a fossil fuel and a long-term sink, is burnt and releases its carbon as atmospheric CO₂",
  2.2,
  [
    box([2.3, 1.6], 1.6, "Coal", 0, "muted"),
    text([2.3, 1.3], "a fossil fuel", "s", 1),
    text([2.3, 0.75], "= long-term sink", "s", 2, "good"),
    arrow([3.2, 1.6], [5.9, 1.6], 0, "bad"),
    text([4.55, 1.6], "burning", "n", 0, "bad"),
    box([7.9, 1.6], 3.6, "Atmospheric CO₂", 0, "accent"),
  ],
);

// ---- C07 Ecosystem services --------------------------------------------------------------------------------

export const servicesIdea = fig(
  "An ecosystem (forest) passes benefits to people; under it, its processes: purifies air and water, cycles nutrients and forms soil, houses pollinators; MEA (2005) sorts them into four categories",
  4.2,
  [
    box([2.4, 3.5], 4.1, "Ecosystem (forest)", 0, "good"),
    arrow([4.5, 3.5], [7.15, 3.5], 1),
    text([5.8, 3.5], "benefits", "n", 1, "accent"),
    box([8.2, 3.5], 1.9, "People", 1),
    text([0.2, 2.5], "purifies air and water", "e", 2),
    text([0.2, 1.9], "cycles nutrients, forms soil", "e", 2),
    text([0.2, 1.3], "houses pollinators", "e", 2),
    text([7.3, 0.3], "MEA (2005): 4 categories", "n", 3, "accent"),
  ],
);

export const fourServices = fig(
  "Four boxes: provisioning (food, water, timber), regulating (climate, floods), cultural (recreation, beauty), supporting (photosynthesis, soil)",
  4.6,
  [
    box([2.6, 3.9], 4.2, "Provisioning", 1),
    text([2.6, 3.6], "food, water, timber", "s", 1),
    box([7.4, 3.9], 4.2, "Regulating", 2),
    text([7.4, 3.6], "climate, floods", "s", 2),
    box([2.6, 1.5], 4.2, "Cultural", 3),
    text([2.6, 1.2], "recreation, beauty", "s", 3),
    box([7.4, 1.5], 4.2, "Supporting", 4, "good"),
    text([7.4, 1.2], "photosynthesis, soil", "s", 4),
  ],
);

export const cropServices = fig(
  "Photosynthesis (fixes CO₂, releases O₂) gives food and O₂; pollination by insects, birds and bats gives fruits and seeds; a degraded ecosystem means services lost",
  4.1,
  [
    box([2.6, 3.6], 3.4, "Photosynthesis", 1, "good"),
    text([2.6, 3.3], "fixes CO₂, releases O₂", "s", 1),
    arrow([4.35, 3.6], [5.85, 3.6], 1),
    box([7.4, 3.6], 3.0, "food and O₂", 1, "good"),
    box([2.6, 2.1], 3.0, "Pollination", 2),
    text([2.6, 1.8], "insects, birds, bats", "s", 2),
    arrow([4.15, 2.1], [5.45, 2.1], 2),
    box([7.4, 2.1], 3.8, "fruits and seeds", 2, "good"),
    box([2.6, 0.5], 4.2, "Degraded ecosystem", 3, "bad"),
    arrow([4.75, 0.5], [5.75, 0.5], 3, "bad"),
    box([7.4, 0.5], 3.2, "services lost", 3, "bad"),
  ],
);

export const wetlandWorked = fig(
  "A wetland filters water, which is purification of water, which is a regulating service",
  3.4,
  [
    box([5, 2.9], 4.8, "Wetland filters water"),
    arrow([5, 2.55], [5, 2.05], 1),
    box([5, 1.7], 4.8, "Purification of water", 1),
    arrow([5, 1.35], [5, 0.85], 2),
    box([5, 0.5], 4.8, "Regulating service", 2, "good"),
  ],
);
