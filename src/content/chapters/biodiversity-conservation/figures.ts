import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Biodiversity, Conservation and Environmental Issues (Balbharati Std XII Biology, ch. 15):
 * flowcharts, comparison columns and simple schematics, drawn with the book's terms. Steps match the points of
 * the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.6): FigureElement => ({
  kind: "box",
  at,
  w,
  h,
  label,
  ...(tone && { tone }),
  ...(step && { step }),
});
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...(step && { step }) });
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"] = "s", step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label",
  at,
  label,
  labelAt,
  tone,
  ...(step && { step }),
});
const rect = (x0: number, y0: number, x1: number, y1: number, tone: Tone, label?: string, step?: number): FigureElement => ({
  kind: "area",
  points: [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
  ],
  tone,
  ...(label && { label }),
  ...(step && { step }),
});
const plain = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });

/** A vertical chain of boxes joined by arrows, top to bottom; each entry is [label, step?, tone?]. */
function chain(alt: string, w: number, rows: [string, number?, Tone?][], gap = 0.95, h = 0.55): Figure {
  const top = (rows.length - 1) * gap + 0.6;
  const els: FigureElement[] = [];
  rows.forEach(([label, step, tone], i) => {
    const y = top - i * gap;
    els.push(box([5, y], w, label, step, tone, h));
    if (i > 0) els.push(arrow([5, y + gap - h / 2], [5, y + h / 2 + 0.02], step));
  });
  return plain(alt, [0.15, top + 0.45], els);
}

// ---- C01 Biodiversity and its patterns ---------------------------------------------------------------------

export const levelsOfBiodiversity = plain(
  "Biodiversity at the top, with arrows down to its three levels: genetic diversity (within a species), species diversity (many species) and ecological diversity (habitats)",
  [-0.6, 3.1],
  [
    box([5, 2.5], 3, "Biodiversity"),
    arrow([4, 2.2], [1.9, 0.95], 1),
    arrow([5, 2.2], [5, 0.95], 1),
    arrow([6, 2.2], [8.1, 0.95], 1),
    box([1.7, 0.6], 2.6, "Genetic", 1, "good"),
    box([5, 0.6], 2.6, "Species", 1, "good"),
    box([8.3, 0.6], 2.6, "Ecological", 1, "good"),
    text([1.7, 0.2], "within a species", "s", 1),
    text([5, 0.2], "many species", "s", 1),
    text([8.3, 0.2], "habitats", "s", 1),
  ],
);

export const latitudinalGradient = plain(
  "The globe with the equator and two dashed latitudes. Step 2: the equator is marked richest, and arrows from it towards both poles show species richness falling, with the poles poorest",
  [-0.3, 6.3],
  [
    { kind: "circle", centre: [2.8, 3], r: 2.5 },
    text([2.8, 5.5], "N Pole", "n"),
    text([2.8, 0.5], "S Pole", "s"),
    { kind: "segment", from: [0.835, 4.25], to: [4.765, 4.25], dashed: true, tone: "muted" },
    { kind: "segment", from: [0.835, 1.75], to: [4.765, 1.75], dashed: true, tone: "muted" },
    { kind: "segment", from: [0.3, 3], to: [5.3, 3], tone: "good", step: 2 },
    text([5.5, 3], "Equator: richest", "e", 2, "good"),
    arrow([7.2, 3.4], [7.2, 5.2], 2, "bad"),
    arrow([7.2, 2.6], [7.2, 0.8], 2, "bad"),
    text([7.2, 5.35], "Poles: poorest", "n", 2, "bad"),
  ],
);

const speciesCurve: Pt[] = Array.from({ length: 51 }, (_, i) => [i * 10, Math.round(5 * Math.sqrt(i * 10) * 100) / 100]);

export const speciesAreaWorked: Figure = {
  alt: "The curve S = 5A^0.5 for areas from 0 to 500 km². Step 1: a dashed line up from A = 400. Step 2: it meets the curve at S = 100, marked (400, 100)",
  axes: "xy",
  chart: { x: 100, y: 20, xTitle: "A (km²)", yTitle: "S" },
  view: { x: [0, 500], y: [0, 120] },
  elements: [
    { kind: "curve", points: speciesCurve },
    { kind: "segment", from: [400, 0], to: [400, 100], dashed: true, tone: "muted", step: 1 },
    { kind: "segment", from: [0, 100], to: [400, 100], dashed: true, tone: "muted", step: 2 },
    { kind: "point", at: [400, 100], label: "(400, 100)", labelAt: "nw", tone: "good", step: 2 },
  ],
};

// ---- C02 Loss of biodiversity ------------------------------------------------------------------------------

export const evilQuartet = plain(
  "Loss of species in the middle. Step 2: four arrows point at it from habitat loss, over-exploitation, alien species and co-extinction, the evil quartet",
  [0.1, 4.4],
  [
    box([5, 2.25], 3.6, "Loss of species", 1, "bad", 0.7),
    box([1.8, 3.9], 3.0, "Habitat loss", 2),
    box([8, 3.9], 3.9, "Over-exploitation", 2),
    box([1.8, 0.6], 3.2, "Alien species", 2),
    box([8.2, 0.6], 3.2, "Co-extinction", 2),
    arrow([2.4, 3.55], [3.8, 2.65], 2),
    arrow([7.6, 3.55], [6.2, 2.65], 2),
    arrow([2.4, 0.95], [3.8, 1.85], 2),
    arrow([7.6, 0.95], [6.2, 1.85], 2),
  ],
);

export const iucnCategories = plain(
  "The IUCN categories stacked from top to bottom: EX Extinct, EW Extinct in the Wild, CR Critically Endangered, EN Endangered, VU Vulnerable, NT Near Threatened, LC Least Concern, with an arrow up the side marked more at risk",
  [0.5, 7.1],
  [
    box([3.8, 6.2], 6, "EX: Extinct", 1, "bad"),
    box([3.8, 5.35], 6, "EW: Extinct in the Wild", 1, "bad"),
    box([3.8, 4.5], 6, "CR: Critically Endangered", 3),
    box([3.8, 3.65], 6, "EN: Endangered", 2, "bad"),
    box([3.8, 2.8], 6, "VU: Vulnerable", 3),
    box([3.8, 1.95], 6, "NT: Near Threatened", 3, "muted"),
    box([3.8, 1.1], 6, "LC: Least Concern", 3, "good"),
    arrow([8.4, 1.1], [8.4, 6.2], undefined, "bad"),
    text([8.4, 6.35], "more at risk", "n", undefined, "bad"),
  ],
);

export const fragmentation = plain(
  "One whole forest on the left. Step 1: an arrow to the same forest cut by two roads into four small patches. Step 2: labelled fragmentation",
  [-0.35, 4.4],
  [
    rect(0.4, 0.6, 4.4, 3.6, "good", "Forest"),
    text([2.4, 3.75], "One forest", "n"),
    arrow([4.6, 2.1], [5.35, 2.1], 1),
    rect(5.6, 0.6, 7.5, 1.9, "good", undefined, 1),
    rect(7.9, 0.6, 9.8, 1.9, "good", undefined, 1),
    rect(5.6, 2.3, 7.5, 3.6, "good", undefined, 1),
    rect(7.9, 2.3, 9.8, 3.6, "good", undefined, 1),
    { kind: "segment", from: [7.7, 0.5], to: [7.7, 3.7], tone: "muted", step: 1 },
    { kind: "segment", from: [5.5, 2.1], to: [9.9, 2.1], tone: "muted", step: 1 },
    text([7.7, 3.8], "Cut by roads", "n", 1),
    text([7.7, 0.35], "Fragmentation", "s", 2, "bad"),
  ],
);

// ---- C03 Conservation --------------------------------------------------------------------------------------

export const conservationTypes = plain(
  "Conservation splits into two. Step 2: in situ, in the natural habitat. Step 3: ex situ, outside the habitat",
  [-0.4, 3.1],
  [
    box([5, 2.5], 3.2, "Conservation"),
    arrow([4.2, 2.2], [2.9, 1.22], 2),
    box([2.5, 0.9], 2.2, "In situ", 2, "good"),
    text([2.5, 0.45], "in the natural habitat", "s", 2),
    arrow([5.8, 2.2], [7.1, 1.22], 3),
    box([7.5, 0.9], 2.2, "Ex situ", 3),
    text([7.5, 0.45], "outside the habitat", "s", 3),
  ],
);

export const conservationMethods = plain(
  "Two columns. Step 1: in situ: national park (Kanha), wildlife sanctuary, biosphere reserve, sacred grove. Step 2: ex situ: zoo, botanical garden, seed bank, tissue culture. Step 3: cryopreservation of gametes at −196 °C",
  [0.4, 5.6],
  [
    box([2.45, 5.1], 4.7, "In situ", 1, "good"),
    box([2.45, 4.2], 4.7, "National park (Kanha)", 1, "muted", 0.55),
    box([2.45, 3.45], 4.7, "Wildlife sanctuary", 1, "muted", 0.55),
    box([2.45, 2.7], 4.7, "Biosphere reserve", 1, "muted", 0.55),
    box([2.45, 1.95], 4.7, "Sacred grove", 1, "muted", 0.55),
    box([7.55, 5.1], 4.7, "Ex situ", 2),
    box([7.55, 4.2], 4.7, "Zoo", 2, "muted", 0.55),
    box([7.55, 3.45], 4.7, "Botanical garden", 2, "muted", 0.55),
    box([7.55, 2.7], 4.7, "Seed bank", 2, "muted", 0.55),
    box([7.55, 1.95], 4.7, "Tissue culture", 2, "muted", 0.55),
    box([5, 0.9], 8.8, "Cryopreservation of gametes at −196 °C", 3, "bad", 0.55),
  ],
);

// ---- C04 Air and noise pollution ---------------------------------------------------------------------------

export const airPollutants = plain(
  "Air pollutants branch into particulate (solids: smoke, dust; droplets: aerosols) and gaseous (CO₂, CO, SO₂, NO, NO₂). Step 3: a third branch, noise",
  [0.1, 3.9],
  [
    box([5, 3.4], 3.6, "Air pollutants"),
    arrow([4, 3.1], [2.6, 2.22], 2),
    box([2.1, 1.9], 2.8, "Particulate", 2),
    text([2.1, 1.4], "solids: smoke, dust", "s", 2),
    text([2.1, 0.85], "droplets: aerosols", "s", 2),
    arrow([6, 3.1], [7.4, 2.22], 2),
    box([7.9, 1.9], 2.4, "Gaseous", 2),
    text([7.9, 1.4], "CO₂, CO, SO₂", "s", 2),
    text([7.9, 0.85], "NO, NO₂", "s", 2),
    arrow([5, 3.1], [5, 2.22], 3),
    box([5, 1.9], 1.8, "Noise", 3, "muted"),
  ],
);

export const particleSizes = plain(
  "Three particles drawn to scale. Step 1: 10 μm settles in soil; PM2.5 goes deep into the lungs; 1 μm or less stays in the air",
  [-0.2, 3.8],
  [
    { kind: "circle", centre: [1.7, 2.4], r: 1.2, tone: "muted", step: 1 },
    text([1.7, 1.0], "10 μm", "s", 1, "accent"),
    text([1.7, 0.45], "settles in soil", "s", 1),
    { kind: "circle", centre: [5, 2.4], r: 0.3, tone: "bad", step: 1 },
    text([5, 1.0], "PM2.5", "s", 1, "bad"),
    text([5, 0.45], "deep into lungs", "s", 1),
    { kind: "circle", centre: [8.3, 2.4], r: 0.12, tone: "muted", step: 1 },
    text([8.3, 1.0], "1 μm or less", "s", 1, "accent"),
    text([8.3, 0.45], "stays in air", "s", 1),
  ],
);

export const coPoisoning = chain(
  "A chain of four boxes: charcoal burns in little air; step 1: incomplete burning makes CO; step 2: CO binds haemoglobin, then giddiness, exhaustion",
  6.6,
  [["Charcoal burns in little air"], ["Incomplete burning: CO", 1], ["CO binds haemoglobin", 2], ["Giddiness, exhaustion", 2, "bad"]],
  1.15,
  0.6,
);

// ---- C05 Water pollution and wastes ------------------------------------------------------------------------

export const waterPollutionSources = plain(
  "Arrows from sewage, industrial waste and farm run-off into a river or lake. Step 2: BOD measures the organic pollution",
  [-0.1, 3.7],
  [
    box([1.4, 3.2], 2.2, "Sewage", 1, "bad"),
    box([4.9, 3.2], 3.8, "Industrial waste", 1, "bad"),
    box([8.4, 3.2], 2.8, "Farm run-off", 1, "bad"),
    arrow([1.4, 2.9], [3.4, 1.57], 1),
    arrow([4.9, 2.9], [4.95, 1.57], 1),
    arrow([8.4, 2.9], [6.6, 1.57], 1),
    box([5, 1.2], 4, "River or lake", undefined, undefined, 0.7),
    text([5, 0.7], "BOD measures organic pollution", "s", 2),
  ],
);

export const wasteTypes = plain(
  "Two columns. Step 1: biodegradable: bagasse and press mud, food waste. Step 2: Ecosan turns excreta into manure. Step 3: non-biodegradable: plastics, glass, metals",
  [0.65, 4.1],
  [
    box([2.45, 3.6], 4.7, "Biodegradable", 1, "good"),
    box([2.45, 2.7], 4.7, "Bagasse, press mud", 1, "muted", 0.55),
    box([2.45, 1.95], 4.7, "Food waste", 1, "muted", 0.55),
    box([2.45, 1.2], 4.7, "Ecosan → manure", 2, "good", 0.55),
    box([7.55, 3.6], 4.7, "Non-biodegradable", 3, "bad"),
    box([7.55, 2.7], 4.7, "Plastics", 3, "muted", 0.55),
    box([7.55, 1.95], 4.7, "Glass", 3, "muted", 0.55),
    box([7.55, 1.2], 4.7, "Metals", 3, "muted", 0.55),
  ],
);

export const bodCompare = plain(
  "Clean water beside sewage water. Step 1: little organic matter beside much organic matter. Step 2: little oxygen used and low BOD, beside much oxygen used and high BOD",
  [0, 3.95],
  [
    box([2.45, 3.4], 4.7, "Clean water", undefined, "good", 0.55),
    box([7.55, 3.4], 4.7, "Sewage water", undefined, "bad", 0.55),
    arrow([2.45, 3.12], [2.45, 2.7], 1),
    arrow([7.55, 3.12], [7.55, 2.7], 1),
    box([2.45, 2.4], 4.7, "Little organic matter", 1, "muted", 0.55),
    box([7.55, 2.4], 4.7, "Much organic matter", 1, "muted", 0.55),
    arrow([2.45, 2.12], [2.45, 1.7], 2),
    arrow([7.55, 2.12], [7.55, 1.7], 2),
    box([2.45, 1.4], 4.7, "Microbes: little O₂", 2, "muted", 0.55),
    box([7.55, 1.4], 4.7, "Microbes: much O₂", 2, "muted", 0.55),
    arrow([2.45, 1.12], [2.45, 0.7], 2),
    arrow([7.55, 1.12], [7.55, 0.7], 2),
    box([2.45, 0.4], 4.7, "Low BOD", 2, "good", 0.55),
    box([7.55, 0.4], 4.7, "High BOD", 2, "bad", 0.55),
  ],
);

// ---- C06 Ozone depletion and global warming ----------------------------------------------------------------

export const ozoneShield = plain(
  "The Earth at the bottom and the ozone layer in the stratosphere above it. Step 1: UV arrows from above stop at the ozone layer. Step 2: CFCs rise from the Earth to it, and their chlorine breaks ozone. Step 3: heat from the Earth goes up and is trapped back down by CO₂ and CH₄",
  [0, 5],
  [
    rect(0, 0, 10, 0.5, "good", "Earth"),
    rect(0, 3.2, 10, 3.8, "accent", "Ozone layer (stratosphere)"),
    arrow([7.6, 4.9], [7.6, 3.85], 1, "bad"),
    arrow([8.6, 4.9], [8.6, 3.85], 1, "bad"),
    text([9.0, 4.4], "UV", "e", 1, "bad"),
    arrow([5, 0.6], [5, 3.12], 2, "bad"),
    text([5.15, 1.3], "CFCs", "e", 2, "bad"),
    text([5.15, 2.5], "Cl breaks ozone", "e", 2, "bad"),
    arrow([1.8, 0.6], [2.3, 2.3], 3, "bad"),
    arrow([2.6, 2.3], [3.1, 0.6], 3, "bad"),
    text([2.45, 2.45], "trapped by CO₂, CH₄", "n", 3, "bad"),
  ],
);

export const ozoneDepletion = chain(
  "A chain of boxes, step 1: CFCs rise to the stratosphere; UV frees chlorine (Cl) atoms; Cl breaks O₃ into O₂; Cl is freed again, a catalyst. Step 2: ozone hole over the Antarctic. Step 3: more UV-B: skin cancer, cataract",
  7.6,
  [
    ["CFCs rise to the stratosphere", 1],
    ["UV frees chlorine (Cl) atoms", 1],
    ["Cl breaks O₃ into O₂", 1],
    ["Cl is freed again: a catalyst", 1],
    ["Ozone hole over the Antarctic", 2, "bad"],
    ["More UV-B: skin cancer, cataract", 3, "bad"],
  ],
);

export const greenhouseBoon = plain(
  "Three boxes: no greenhouse gases, −18 °C; step 1: natural greenhouse effect, 15 °C; step 2: extra gases from humans, global warming",
  [0.15, 3.1],
  [
    box([5, 2.6], 7.8, "No greenhouse gases: −18 °C", undefined, "muted"),
    box([5, 1.6], 7.8, "Natural greenhouse effect: 15 °C", 1, "good"),
    box([5, 0.6], 7.8, "Extra gases from humans: warming", 2, "bad"),
  ],
);
