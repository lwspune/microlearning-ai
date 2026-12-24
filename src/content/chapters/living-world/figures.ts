import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Living World (Balbharati Std XI Biology, chapter 1; the ranks from chapter 2): tables,
 * flowcharts and simple schematics, with the book's terms. Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, tone?: Tone, step?: number, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...(tone && { tone }), ...st(step) });
const frame = (at: Pt, w: number, h: number, tone: Tone = "muted", step?: number): FigureElement => ({ kind: "box", at, w, h, tone, ...st(step) });
const arrow = (from: Pt, to: Pt, tone?: Tone, step?: number): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...st(step) });
const line = (from: Pt, to: Pt, tone: Tone = "muted", step?: number): FigureElement => ({ kind: "segment", from, to, tone, ...st(step) });
const text = (at: Pt, label: string, labelAt: At = "n", tone: Tone = "muted", step?: number): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });
const rect = (x0: number, y0: number, x1: number, y1: number, tone?: Tone, step?: number): FigureElement => ({
  kind: "area",
  points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]],
  ...(tone && { tone }),
  ...st(step),
});

// ---- C01 Basic properties of life --------------------------------------------------------------------------

const LIFE_ROWS: [string, string, string][] = [
  ["Growth", "from within", "on outside"],
  ["Metabolism", "yes", "no"],
  ["Reproduction", "yes", "no"],
  ["Irritability", "yes", "no"],
];

/** Idea slide: the properties of life, ticked for a living being and checked against a growing sand mound. */
export const lifeTable: Figure = {
  alt: "A table of the properties of life: made of cells and organised, growth, metabolism, reproduction and irritability. A living being shows all of them, growing from within; a sand mound grows only on its outside and shows none of the others",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.0] },
  elements: [
    text([2.25, 4.4], "Property", "n", "muted"),
    text([5.75, 4.4], "Living", "n", "good"),
    text([8.55, 4.4], "Sand mound", "n", "bad", 3),
    box([2.25, 4.0], 3.9, "Cells, organised", "muted", 2),
    box([5.75, 4.0], 2.7, "yes", "good", 2),
    box([8.55, 4.0], 2.7, "no", "bad", 3),
    ...LIFE_ROWS.flatMap(([p, live, mound], i): FigureElement[] => {
      const y = 3.2 - i * 0.8;
      return [box([2.25, y], 3.9, p, "muted"), box([5.75, y], 2.7, live, "good"), box([8.55, y], 2.7, mound, "bad", 3)];
    }),
  ],
};

/** Formal "Properties of life": growth, metabolism (catabolism and anabolism) and reproduction. */
export const lifeProps: Figure = {
  alt: "Three properties of life: growth comes from cell division and enlargement; metabolism is catabolism, which breaks molecules down, and anabolism, which builds them up; reproduction ensures continuity of the race",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.5] },
  elements: [
    box([1.7, 3.9], 2.8, "Growth", "accent", 1),
    arrow([3.15, 3.9], [4.6, 3.9], "muted", 1),
    box([7.25, 3.9], 5.2, "division + enlargement", "muted", 1),
    box([1.7, 2.3], 2.8, "Metabolism", "accent", 2),
    arrow([3.15, 2.45], [4.6, 2.75], "muted", 2),
    arrow([3.15, 2.15], [4.6, 1.85], "muted", 2),
    box([7.25, 2.75], 5.2, "catabolism: breaks down", "bad", 2),
    box([7.25, 1.85], 5.2, "anabolism: builds up", "good", 2),
    box([1.7, 0.6], 2.8, "Reproduction", "accent", 3),
    arrow([3.15, 0.6], [4.6, 0.6], "muted", 3),
    box([7.25, 0.6], 5.2, "continuity of the race", "muted", 3),
  ],
};

/** Formal "Responsiveness": a touch is a stimulus, the cockroach responds; decay comes after death. */
export const irritability: Figure = {
  alt: "A touch is a stimulus; an arrow leads to a cockroach, and from it to its response: it reacts. A note says irritability is found only in living beings. Below, decay after death is marked as not a property of life",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    box([2.0, 3.7], 3.6, "Stimulus: touch", "accent", 1),
    arrow([3.85, 3.7], [5.6, 3.7], "muted", 1),
    box([7.4, 3.7], 3.4, "Cockroach", "muted", 1),
    arrow([7.4, 3.35], [7.4, 2.65], "muted", 1),
    box([7.4, 2.3], 3.8, "Response: reacts", "good", 1),
    text([4.6, 1.15], "Irritability: only in living beings", "n", "good", 2),
    box([2.2, 0.5], 4.0, "Decay after death", "bad", 3),
    text([4.4, 0.5], "not a property of life", "e", "bad", 3),
  ],
};

/** Worked example: a seed at rest germinates when given water and warmth. */
export const seedTest: Figure = {
  alt: "A seed at rest; an arrow labelled water and warmth leads to the seed germinating",
  axes: "none",
  view: { x: [0, 10], y: [0, 2.0] },
  elements: [
    box([1.7, 0.9], 3.0, "Seed at rest", "muted"),
    arrow([3.3, 0.9], [6.4, 0.9], "accent", 1),
    text([4.85, 1.05], "water + warmth", "n", "accent", 1),
    box([8.15, 0.9], 3.3, "It germinates", "good", 2),
  ],
};

// ---- C02 Herbaria, keys and museums ------------------------------------------------------------------------

/** Idea slide: taxonomic aids, those that keep specimens and those that help identify. */
export const aidsTree: Figure = {
  alt: "Taxonomic aids collect, preserve and identify organisms. They branch into aids that keep specimens, the herbarium and the museum, and aids that help identify, the key, the manual and the flora. Specimens can be studied all year",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.8] },
  elements: [
    box([5, 4.2], 3.6, "Taxonomic aids", "accent"),
    text([5, 3.3], "collect, preserve and identify organisms", "n", "muted"),
    line([3.6, 3.1], [2.5, 2.65], "muted", 2),
    line([6.4, 3.1], [7.5, 2.65], "muted", 2),
    box([2.5, 2.35], 3.6, "Keep specimens", "good", 2),
    box([7.5, 2.35], 3.6, "Help identify", "accent", 2),
    box([2.5, 1.45], 4.4, "herbarium, museum", "muted", 2),
    box([7.5, 1.45], 4.4, "key, manual, flora", "muted", 2),
    text([5, 0.3], "specimens can be studied all year", "n", "good", 3),
  ],
};

/** Formal "Keys, floras and museums": one pair of contrasting leads (book 1.7: one accepted, the other rejected), then the manual, flora and museum. */
export const keyFloraMuseum: Figure = {
  alt: "A dichotomous key: one pair of contrasting characters, lead 1a and lead 1b; one is accepted and the other rejected. Below: a manual gives keys for the species of an area; a flora is the plant life of an area; a museum keeps preserved specimens and herbaria",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.1] },
  elements: [
    text([5, 4.45], "a pair of contrasting characters", "n", "muted", 1),
    box([2.9, 4.0], 4.8, "1a Lead: one character", "accent", 1),
    arrow([5.4, 4.0], [6.4, 4.0], "muted", 1),
    box([8.0, 4.0], 3.0, "accepted", "good", 1),
    box([2.9, 3.2], 4.8, "1b Lead: its contrast", "accent", 1),
    arrow([5.4, 3.2], [6.4, 3.2], "muted", 1),
    box([8.0, 3.2], 3.0, "rejected", "bad", 1),
    box([5, 2.1], 8.2, "Manual: keys for species of an area", "muted", 2),
    box([5, 1.3], 8.2, "Flora: plant life of an area", "muted", 2),
    box([5, 0.5], 8.6, "Museum: preserved specimens, herbaria", "muted", 3),
  ],
};

const month = (m: number) => 0.6 + 0.75 * m;

/** Worked example: a monsoon plant lives a few months; its herbarium specimen lasts the whole year. */
export const yearBars: Figure = {
  alt: "A year from January to December. A short bar shows the plant alive only in the monsoon; a bar the whole year long shows its herbarium specimen available all year",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.4] },
  elements: [
    line([month(0), 0.75], [month(12), 0.75], "muted"),
    ...([["Jan", 0], ["Dec", 11]] as const).map(([m, i]) => text([month(i) + 0.375, 0.7], m, "s", "muted")),
    rect(month(5), 2.3, month(9), 2.7, "good", 1),
    text([(month(5) + month(9)) / 2, 2.75], "plant alive (monsoon)", "n", "good", 1),
    rect(month(0), 1.0, month(12), 1.4, "accent", 2),
    text([5.1, 1.45], "herbarium specimen: all year", "n", "accent", 2),
  ],
};

// ---- C03 Botanical gardens, zoos and biodiversity parks ----------------------------------------------------

/** Idea slide: the three living aids, what each keeps, why, and how. */
export const livingAids: Figure = {
  alt: "Organisms kept alive: a botanical garden keeps living plants, a zoological park keeps wild animals, a biodiversity park keeps plants and animals together. They are used for study, teaching and conservation, in conditions close to the natural habitat",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.7] },
  elements: [
    text([5, 4.15], "Organisms kept alive", "n", "accent"),
    box([2.4, 3.6], 4.2, "Botanical garden", "muted"),
    box([7.2, 3.6], 4.6, "living plants", "good"),
    box([2.4, 2.8], 4.2, "Zoological park", "muted"),
    box([7.2, 2.8], 4.6, "wild animals", "good"),
    box([2.4, 2.0], 4.2, "Biodiversity park", "muted"),
    box([7.2, 2.0], 4.6, "plants + animals", "good"),
    text([5, 0.85], "for study, teaching and conservation", "n", "accent", 2),
    text([5, 0.05], "conditions close to natural habitat", "n", "good", 3),
  ],
};

/** Formal "Biodiversity parks": plants and animals in a self-sustaining community on degraded land. */
export const biodiversityPark: Figure = {
  alt: "A biodiversity park: plants and animals linked both ways in one ecological assemblage, forming a self-sustaining community on degraded, barren land; example, Gureghar, Mahabaleshwar",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.9] },
  elements: [
    frame([5, 3.25], 8.4, 2.7, "good", 1),
    text([5, 3.95], "Biodiversity park", "n", "good", 1),
    box([3.0, 3.4], 2.2, "Plants", "good", 1),
    box([7.0, 3.4], 2.4, "Animals", "good", 1),
    arrow([4.2, 3.52], [5.7, 3.52], "muted", 1),
    arrow([5.7, 3.28], [4.2, 3.28], "muted", 1),
    text([5, 2.2], "self-sustaining community", "n", "accent", 2),
    arrow([5, 1.35], [5, 1.85], "muted", 2),
    box([5, 1.05], 5.0, "degraded, barren land", "muted", 2),
    text([5, 0.05], "e.g. Gureghar, Mahabaleshwar", "n", "muted", 3),
  ],
};

/** Worked example: a botanical garden's label board with the plant's scientific and common names. */
export const labelBoard: Figure = {
  alt: "A tree beside its label board; the board gives the scientific name, Ficus benghalensis, and the common name, banyan, which help visitors identify the plant",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    line([0, 0.8], [10, 0.8], "muted"),
    rect(1.05, 0.8, 1.35, 1.9, "muted"),
    { kind: "circle", centre: [1.2, 2.7], r: 0.9, tone: "good" },
    line([3.0, 0.8], [3.0, 1.6], "muted"),
    line([9.0, 0.8], [9.0, 1.6], "muted"),
    frame([6.0, 2.7], 7.4, 2.2, "muted"),
    box([6.0, 3.25], 7.0, "Ficus benghalensis (scientific)", "accent", 1),
    box([6.0, 2.15], 7.0, "Banyan (common name)", "good", 1),
    text([5, 0.05], "helps visitors identify the plant", "n", "good", 2),
  ],
};

// ---- C04 Conserving biodiversity ---------------------------------------------------------------------------

/** Idea slide: what causes the loss of biodiversity, and the two ways to conserve it. */
export const biodiversityLoss: Figure = {
  alt: "Population explosion and over-exploitation lead to the loss of biodiversity at an alarming rate. Humans can stop it by conservation, in situ or ex situ",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.5] },
  elements: [
    box([2.6, 3.9], 4.6, "Population explosion", "muted", 2),
    box([7.4, 3.9], 4.4, "Over-exploitation", "muted", 2),
    arrow([2.6, 3.55], [3.4, 2.95], "bad", 2),
    arrow([7.4, 3.55], [6.6, 2.95], "bad", 2),
    box([5, 2.6], 7.8, "Loss of biodiversity: alarming rate", "bad"),
    text([5, 1.5], "humans can stop it: conservation", "n", "good", 2),
    box([2.8, 0.6], 3.4, "In situ", "good", 3),
    box([7.2, 0.6], 3.4, "Ex situ", "good", 3),
  ],
};

/** Formal "Two ways": in situ and ex situ conservation side by side. */
export const inExSitu: Figure = {
  alt: "A table: in situ conservation is in the natural habitat, for example sacred groves; ex situ conservation is away from it, for example zoos and botanical gardens. In situ protects whole communities",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.8] },
  elements: [
    box([2.55, 3.2], 4.7, "In situ", "good", 1),
    box([2.55, 2.4], 4.7, "in natural habitat", "muted", 1),
    box([2.55, 1.6], 4.7, "e.g. sacred groves", "muted", 1),
    box([7.45, 3.2], 4.7, "Ex situ", "accent", 2),
    box([7.45, 2.4], 4.7, "away from habitat", "muted", 2),
    box([7.45, 1.6], 4.7, "zoos, botanical gardens", "muted", 2),
    box([5, 0.6], 8.0, "In situ protects whole communities", "good", 3),
  ],
};

/** Formal "Human role": the two main causes, then what one person can do. */
export const humanRole: Figure = {
  alt: "The main causes of biodiversity loss: population explosion and over-exploitation. What one person can do: avoid collecting from the wild; save water, energy and paper; plant native trees",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    box([2.6, 3.7], 4.6, "Population explosion", "bad", 1),
    box([7.4, 3.7], 4.4, "Over-exploitation", "bad", 1),
    text([5, 2.65], "What one person can do", "n", "muted", 2),
    box([5, 2.2], 7.2, "Avoid collecting from the wild", "good", 2),
    box([5, 1.4], 7.2, "Save water, energy and paper", "good", 3),
    box([5, 0.6], 7.2, "Plant native trees", "good", 3),
  ],
};

/** Worked example: a sacred grove stays where it is, in its natural habitat: in situ. */
export const sacredGrove: Figure = {
  alt: "A sacred grove (devrai): a patch of trees protected by a village. The forest stays where it is, in its natural habitat, so the conservation is in situ",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.5] },
  elements: [
    line([0.2, 0.8], [5.0, 0.8], "muted"),
    ...[0.8, 1.9, 3.0, 4.1].flatMap((x): FigureElement[] => [
      line([x, 0.8], [x, 1.5], "muted"),
      { kind: "circle", centre: [x, 2.0], r: 0.5, tone: "good" },
    ]),
    text([2.45, 2.75], "sacred grove (devrai)", "n", "good"),
    text([5.6, 2.2], "stays where it is", "e", "muted", 1),
    text([5.6, 1.5], "natural habitat", "e", "muted", 2),
    box([7.4, 0.6], 2.6, "In situ", "good", 2),
  ],
};

// ---- C05 Taxonomic categories ------------------------------------------------------------------------------

const RANKS = ["Kingdom", "Phylum", "Class", "Order", "Family", "Genus", "Species"];
const MAN = ["Animalia", "Chordata", "Mammalia", "Primata", "Hominidae", "Homo", "Homo sapiens"];

/** Idea slide: the ladder of ranks with man's taxon on each rung. */
export const rankLadder: Figure = {
  alt: "A ladder of seven taxonomic categories (ranks) from kingdom at the top to species at the bottom. Beside each rank, man's taxon: Animalia, Chordata, Mammalia, Primata, Hominidae, Homo, Homo sapiens; Mammalia is one taxon. An arrow up the ladder: low ranks hold close relatives, high ranks very different organisms",
  axes: "none",
  view: { x: [0, 10], y: [0, 8.6] },
  elements: [
    ...RANKS.flatMap((r, i): FigureElement[] => {
      const y = 6.5 - i * 0.85;
      return [box([3.6, y], 3.0, r, "muted"), box([7.9, y], 3.2, MAN[i], r === "Class" ? "accent" : "muted", 3)];
    }),
    text([3.6, 8.0], "taxonomic category (rank)", "n", "muted", 2),
    text([7.9, 8.0], "taxon (man)", "n", "accent", 3),
    arrow([1.2, 1.4], [1.2, 6.5], "accent", 4),
    text([0.2, 7.3], "high ranks: very different", "e", "accent", 4),
    text([0.2, 0.65], "low ranks: close relatives", "e", "accent", 4),
  ],
};

/** Formal "The seven ranks": lowest to highest, division in plants, interbreeding species, all obligate. */
export const sevenRanks: Figure = {
  alt: "The seven ranks from species at the bottom to kingdom at the top. Plants use division in place of phylum; the members of a species interbreed; all seven are obligate categories: every organism has one of each",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.6] },
  elements: [
    ...RANKS.map((r, i) => box([2.6, 6.0 - i * 0.9], 3.0, r, "muted")),
    arrow([0.5, 0.4], [0.5, 6.2], "accent"),
    text([4.4, 5.1], "Division in plants", "e", "accent", 2),
    text([4.4, 0.6], "members interbreed", "e", "accent", 3),
    frame([2.6, 3.3], 3.6, 6.2, "good", 4),
    text([4.7, 3.55], "obligate categories:", "e", "good", 4),
    text([4.7, 3.05], "every organism has one", "e", "good", 4),
  ],
};

/** Formal "Each rank groups the one below": species into genus, up to class, built from the bottom. */
export const rankTree: Figure = {
  alt: "A tree built from the bottom: lion, tiger and leopard form the genus Panthera; Panthera and Felis form the family Felidae; Felidae and Canidae form the order Carnivora; Carnivora and Primata form the class Mammalia. A phylum groups classes, and a kingdom groups phyla",
  axes: "none",
  view: { x: [0, 10], y: [0, 7.6] },
  elements: [
    text([0.1, 6.5], "class", "e", "muted", 4),
    text([0.1, 5.0], "order", "e", "muted", 3),
    text([0.1, 3.5], "family", "e", "muted", 2),
    text([0.1, 2.0], "genus", "e", "muted", 1),
    text([0.1, 0.5], "species", "e", "muted", 1),
    box([2.7, 0.5], 1.3, "lion", "muted", 1),
    box([4.15, 0.5], 1.4, "tiger", "muted", 1),
    box([5.95, 0.5], 1.9, "leopard", "muted", 1),
    box([4.15, 2.0], 2.2, "Panthera", "accent", 1),
    ...[2.7, 4.15, 5.95].map((x) => line([4.15, 1.7], [x, 0.8], "muted", 1)),
    box([7.2, 2.0], 1.6, "Felis", "accent", 2),
    box([5.6, 3.5], 2.0, "Felidae", "accent", 2),
    line([5.6, 3.2], [4.15, 2.3], "muted", 2),
    line([5.6, 3.2], [7.2, 2.3], "muted", 2),
    box([8.6, 3.5], 2.0, "Canidae", "accent", 3),
    box([6.7, 5.0], 2.3, "Carnivora", "accent", 3),
    line([6.7, 4.7], [5.6, 3.8], "muted", 3),
    line([6.7, 4.7], [8.6, 3.8], "muted", 3),
    box([9.0, 5.0], 1.8, "Primata", "accent", 4),
    box([7.85, 6.5], 2.2, "Mammalia", "accent", 4),
    line([7.85, 6.2], [6.7, 5.3], "muted", 4),
    line([7.85, 6.2], [9.0, 5.3], "muted", 4),
    text([5, 7.05], "phylum groups classes, kingdom groups phyla", "n", "good", 5),
  ],
};

/** Formal "Characters shared": up the ranks, variety grows and shared characters shrink. */
export const charactersShared: Figure = {
  alt: "The seven ranks from species at the bottom to kingdom at the top. One wedge widens upward: the variety of members grows with rank. Another wedge narrows upward: the characters the members share grow fewer. The genus and class rows are marked for comparison",
  axes: "none",
  view: { x: [0, 10], y: [0, 7.3] },
  elements: [
    ...RANKS.map((r, i) => box([1.4, 6.0 - i * 0.9], 2.4, r, "muted")),
    { kind: "area", points: [[3.4, 6.3], [6.0, 6.3], [4.7, 0.3]], tone: "accent", step: 1 },
    text([4.7, 6.75], "variety", "n", "accent", 1),
    { kind: "area", points: [[7.9, 6.3], [9.2, 0.3], [6.6, 0.3]], tone: "good", step: 2 },
    text([7.9, 6.75], "shared characters", "n", "good", 2),
    frame([5.0, 1.5], 9.8, 0.8, "bad", 3),
    frame([5.0, 4.2], 9.8, 0.8, "bad", 3),
  ],
};

/** Formal "Animals" and "Plants": the ranks of two organisms side by side; plants can mark -ales and -aceae. */
function taxaTable(alt: string, phylum: string, a: string[], b: string[], marks = false): Figure {
  const ranks = ["Kingdom", phylum, "Class", "Order", "Family", "Genus", "Species"];
  return {
    alt,
    axes: "none",
    view: { x: [0, 10], y: [0, 6.4] },
    elements: [
      box([1.4, 6.0], 2.6, "Rank", "muted"),
      box([4.55, 6.0], 3.5, a[0], "accent", 1),
      box([8.1, 6.0], 3.5, b[0], "accent", 2),
      ...ranks.flatMap((r, i): FigureElement[] => {
        const y = 5.2 - i * 0.8;
        return [box([1.4, y], 2.6, r, "muted"), box([4.55, y], 3.5, a[i + 1], "muted", 1), box([8.1, y], 3.5, b[i + 1], "muted", 2)];
      }),
      ...(marks ? [frame([5.0, 2.8], 9.9, 0.75, "bad", 3), frame([5.0, 2.0], 9.9, 0.75, "bad", 3)] : []),
    ],
  };
}

export const animalTaxa = taxaTable(
  "A table of ranks: man is Animalia, Chordata, Mammalia, Primata, Hominidae, Homo, Homo sapiens; the housefly is Animalia, Arthropoda, Insecta, Diptera, Muscidae, Musca, Musca domestica",
  "Phylum",
  ["Man", ...MAN.slice(0, 6), "H. sapiens"],
  ["Housefly", "Animalia", "Arthropoda", "Insecta", "Diptera", "Muscidae", "Musca", "M. domestica"],
);

export const plantTaxa = taxaTable(
  "A table of ranks: mango is Plantae, Angiospermae, Dicotyledonae, Sapindales, Anacardiaceae, Mangifera, Mangifera indica; wheat is Plantae, Angiospermae, Monocotyledonae, Poales, Poaceae, Triticum, Triticum aestivum. The order row (names ending -ales) and family row (names ending -aceae) are marked",
  "Division",
  ["Mango", "Plantae", "Angiospermae", "Dicotyledonae", "Sapindales", "Anacardiaceae", "Mangifera", "M. indica"],
  ["Wheat", "Plantae", "Angiospermae", "Monocotyledonae", "Poales", "Poaceae", "Triticum", "T. aestivum"],
  true,
);

/** Worked example: lion and cat differ in genus and meet at the family Felidae. */
export const lionCat: Figure = {
  alt: "Panthera leo, the lion, sits in the genus Panthera; Felis catus, the cat, in the genus Felis: different genera. Both genera join in the family Felidae, the lowest rank they share",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.5] },
  elements: [
    box([2.0, 0.6], 3.2, "Panthera leo", "muted"),
    box([8.2, 0.6], 3.0, "Felis catus", "muted"),
    line([2.0, 0.9], [2.0, 1.5], "muted", 1),
    line([8.2, 0.9], [8.2, 1.5], "muted", 1),
    box([2.0, 1.8], 2.4, "Panthera", "bad", 1),
    box([8.2, 1.8], 2.2, "Felis", "bad", 1),
    text([3.4, 1.8], "different genera", "e", "bad", 1),
    line([2.0, 2.1], [4.2, 2.7], "muted", 2),
    line([8.2, 2.1], [5.8, 2.7], "muted", 2),
    box([5, 3.0], 2.6, "Felidae", "good", 2),
    text([6.5, 3.0], "shared family", "e", "good", 2),
  ],
};
