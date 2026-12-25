import type { Figure, FigureElement, Pt } from "../../types.ts";

/** Own drawings for Origin and Evolution of Life, drawn with the textbook's terms (Balbharati Std XII Biology, ch. 5). */

type Tone = FigureElement["tone"];
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.6): FigureElement => ({
  kind: "box",
  at,
  w,
  h,
  ...(label && { label }),
  ...(tone && { tone }),
  ...(step !== undefined && { step }),
});
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({
  kind: "vector",
  from,
  to,
  ...(tone && { tone }),
  ...(step !== undefined && { step }),
});
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"], step?: number): FigureElement => ({
  kind: "label",
  at,
  label,
  labelAt,
  tone: "muted",
  ...(step !== undefined && { step }),
});
const fig = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });

/** C01 idea: the early reducing atmosphere plus energy gives the hot dilute soup. */
export const earlyEarth = fig(
  "Four boxes, CH4, NH3, H2 and H2O, under the heading early atmosphere (reducing), with an arrow down to a box 'Hot dilute soup'; boxes 'Lightning' and 'UV light' send arrows into it too; under it, 'Oparin and Haldane'",
  [0, 6.3],
  [
    text([5, 5.45], "Early atmosphere (reducing)", "n"),
    box([1.6, 5.0], 1.5, "CH₄", 1),
    box([3.87, 5.0], 1.5, "NH₃", 1),
    box([6.13, 5.0], 1.5, "H₂", 1),
    box([8.4, 5.0], 1.5, "H₂O", 1),
    arrow([5, 4.6], [5, 1.4], 3),
    box([2.4, 3.0], 2.4, "Lightning", 2, "muted"),
    box([7.6, 3.0], 2.4, "UV light", 2, "muted"),
    arrow([3.0, 2.65], [3.9, 1.4], 3),
    arrow([7.0, 2.65], [6.1, 1.4], 3),
    box([5, 1.0], 4.0, "Hot dilute soup", 3, "good"),
    text([5, 0.6], "Oparin and Haldane", "s", 3),
  ],
);

/** C01 formal: inorganic molecules to the first cell. */
export const lifeSequence = fig(
  "A column of six boxes joined by downward arrows: inorganic molecules, simple organic molecules, complex organic molecules, coacervates, eobionts (protocells), first cell",
  [0.5, 6.5],
  [
    box([5, 6.0], 4.6, "Inorganic molecules", 1, "muted"),
    arrow([5, 5.7], [5, 5.3], 1),
    box([5, 5.0], 5.6, "Simple organic molecules", 1),
    arrow([5, 4.7], [5, 4.3], 1),
    box([5, 4.0], 5.8, "Complex organic molecules", 1),
    arrow([5, 3.7], [5, 3.3], 2),
    box([5, 3.0], 3.0, "Coacervates", 2),
    arrow([5, 2.7], [5, 2.3], 3),
    box([5, 2.0], 5.0, "Eobionts (protocells)", 3),
    arrow([5, 1.7], [5, 1.3], 3),
    box([5, 1.0], 2.6, "First cell", 3, "good"),
  ],
);

/** C02 formal: homologous, analogous and vestigial organs side by side. */
export const organTypes = fig(
  "A table with three columns. Homologous: plan same, use different, example forelimbs. Analogous: plan different, use same, example wings. Vestigial: plan reduced, use none, example appendix",
  [0.4, 4.1],
  [
    text([0.15, 2.7], "Plan", "e"),
    text([0.15, 1.8], "Use", "e"),
    text([0.15, 0.9], "e.g.", "e"),
    ...(
      [
        [3.0, "Homologous", "Same", "Different", "Forelimbs", 1],
        [5.75, "Analogous", "Different", "Same", "Wings", 2],
        [8.5, "Vestigial", "Reduced", "None", "Appendix", 3],
      ] as const
    ).flatMap(([x, head, plan, use, eg, step]) => [
      box([x, 3.6], 2.6, head, step, "accent", 0.65),
      box([x, 2.7], 2.6, plan, step, "muted", 0.65),
      box([x, 1.8], 2.6, use, step, "muted", 0.65),
      box([x, 0.9], 2.6, eg, step, "muted", 0.65),
    ]),
  ],
);

/** C03 idea: a rock column, youngest layer on top. */
export const rockLayers = fig(
  "A column of four rock layers with their fossils, from the top: mammals, reptiles, fishes and amphibians, invertebrates; an arrow down the side runs from 'Youngest' at the top to 'Oldest' at the bottom, with 'simpler life' under 'Oldest'",
  [0.2, 5.3],
  [
    text([3.2, 4.75], "Rock layers", "n"),
    box([3.2, 4.1], 5.0, "Mammals", 1, "muted", 0.9),
    box([3.2, 3.1], 5.0, "Reptiles", 1, "muted", 0.9),
    box([3.2, 2.1], 5.0, "Fishes, amphibians", 1, "muted", 0.9),
    box([3.2, 1.1], 5.0, "Invertebrates", 1, "muted", 0.9),
    arrow([6.3, 4.4], [6.3, 0.8], 2),
    text([6.6, 4.3], "Youngest", "e", 2),
    text([6.6, 1.15], "Oldest", "e", 2),
    text([6.6, 0.7], "simpler life", "e", 3),
  ],
);

/** C03 formal: the book's six eras (Table 5.15), oldest at the bottom, with their animal life. */
export const timeScale = fig(
  "The six eras stacked, oldest at the bottom, with million years ago and animal life: Azoic 3800 to 4600, no life; Archaeozoic 1600 to 3800, origin of life; Proterozoic 600 to 1600, invertebrates; Palaeozoic 225 to 590, fishes and amphibians; Mesozoic 65 to 225, reptiles (Jurassic); Cenozoic 0 to 65, mammals",
  [0.5, 6.6],
  [
    text([2.65, 5.95], "Era (million years ago)", "n"),
    text([7.55, 5.95], "Animal life", "n"),
    box([2.65, 5.5], 4.9, "Cenozoic 0–65", 1, "accent", 0.75),
    box([2.65, 4.6], 4.9, "Mesozoic 65–225", 1, "accent", 0.75),
    box([2.65, 3.7], 4.9, "Palaeozoic 225–590", 1, "accent", 0.75),
    box([2.65, 2.8], 4.9, "Proterozoic 600–1600", 1, "accent", 0.75),
    box([2.65, 1.9], 4.9, "Archaeozoic 1600–3800", 1, "accent", 0.75),
    box([2.65, 1.0], 4.9, "Azoic 3800–4600", 1, "accent", 0.75),
    box([7.55, 5.5], 4.6, "Mammals", 5, "good", 0.75),
    box([7.55, 4.6], 4.6, "Reptiles (Jurassic)", 4, "good", 0.75),
    box([7.55, 3.7], 4.6, "Fishes, amphibians", 3, "good", 0.75),
    box([7.55, 2.8], 4.6, "Invertebrates", 2, "good", 0.75),
    box([7.55, 1.9], 4.6, "Origin of life", 1, "muted", 0.75),
    box([7.55, 1.0], 4.6, "No life", 1, "muted", 0.75),
  ],
);

/** C04 idea: the three theories on a timeline (Lamarck 1809, Darwin 1859, de Vries 1901). */
export const theoryTimeline = fig(
  "A vertical timeline: 1809, Lamarck, acquired characters; 1859, Darwin, natural selection; 1901, Hugo de Vries, mutation",
  [0.6, 4.2],
  [
    { kind: "segment", from: [1.9, 4.1], to: [1.9, 0.7], tone: "muted" },
    ...(
      [
        [3.6, "1809", "Lamarck", "Acquired characters", 2],
        [2.4, "1859", "Darwin", "Natural selection", 3],
        [1.2, "1901", "Hugo de Vries", "Mutation", 4],
      ] as const
    ).flatMap(([y, year, who, idea, step]): FigureElement[] => [
      { kind: "point", at: [1.9, y] },
      text([1.6, y], year, "w"),
      box([3.95, y], 3.0, who, step),
      box([7.7, y], 4.3, idea, step, "good"),
    ]),
  ],
);

/** C04 formal: what each theory says about variation. */
export const theoryTable = fig(
  "Four rows. Lamarck: acquired changes are inherited. Weismann: cut tails, never inherited. Darwin: small, directional variations. De Vries: large, sudden mutations",
  [0.4, 4.4],
  (
    [
      [3.9, "Lamarck", "Acquired changes are inherited", 1, "accent"],
      [2.9, "Weismann", "Cut tails: never inherited", 2, "bad"],
      [1.9, "Darwin", "Small, directional variations", 3, "accent"],
      [0.9, "De Vries", "Large, sudden mutations", 4, "accent"],
    ] as const
  ).flatMap(([y, who, idea, step, tone]) => [box([1.4, y], 2.4, who, step, "muted", 0.7), box([6.25, y], 7.1, idea, step, tone, 0.7)]),
);

/** C04 worked: Weismann's rats. */
export const weismannRats = fig(
  "A box 'Rats: tails cut' with an arrow to 'Young: normal tails', and a line back from it labelled 21 generations; below, a box 'Acquired change not inherited'",
  [0.2, 3.2],
  [
    box([2.2, 2.6], 3.8, "Rats: tails cut", 1),
    arrow([4.15, 2.6], [5.35, 2.6], 2),
    box([7.6, 2.6], 4.4, "Young: normal tails", 2),
    { kind: "curve", points: [[7.6, 2.3], [7.6, 1.75], [2.2, 1.75]], tone: "muted", step: 2 },
    arrow([2.2, 1.75], [2.2, 2.28], 2, "muted"),
    text([5, 1.7], "21 generations", "s", 2),
    box([5, 0.6], 6.8, "Acquired change not inherited", 2, "good"),
  ],
);

/** C05 idea: the modern synthetic theory: variation feeds the gene pool, natural selection sorts it. */
export const syntheticTheory = fig(
  "A box 'Modern synthetic theory', Darwin plus genetics; below it a box 'Gene pool'; an arrow runs into it from 'Genetic variation', the raw material, and out of it to 'Natural selection', which sorts it",
  [0.1, 5.1],
  [
    box([5, 4.6], 5.4, "Modern synthetic theory", 1),
    text([5, 4.2], "Darwin + genetics", "s", 1),
    box([5, 2.9], 2.8, "Gene pool", 2, "good"),
    box([2.2, 1.0], 3.9, "Genetic variation", 3),
    box([7.8, 1.0], 3.9, "Natural selection", 3),
    arrow([2.6, 1.35], [3.9, 2.55], 3),
    arrow([6.1, 2.55], [7.4, 1.35], 3),
    text([2.2, 0.65], "raw material", "s", 3),
    text([7.8, 0.65], "sorts it", "s", 3),
  ],
);

/** C05 formal: four factors change the gene pool. */
export const genePoolFactors = fig(
  "A box 'Gene pool' in the middle with arrows into it from four boxes: mutation, recombination, gene flow and genetic drift",
  [0, 4.4],
  [
    box([5, 2.2], 2.8, "Gene pool", undefined, "good"),
    box([1.8, 3.9], 2.6, "Mutation", 1),
    arrow([2.6, 3.55], [3.9, 2.55], 1),
    box([8.2, 3.9], 3.2, "Recombination", 2),
    arrow([7.4, 3.55], [6.1, 2.55], 2),
    box([1.8, 0.5], 2.6, "Gene flow", 3),
    arrow([2.6, 0.85], [3.9, 1.85], 3),
    box([8.2, 0.5], 3.2, "Genetic drift", 4),
    arrow([7.4, 0.85], [6.1, 1.85], 4),
  ],
);

const bell = (x0: number, peaks: Peak[]): Pt[] =>
  Array.from({ length: 41 }, (_, i) => {
    const x = (3 * i) / 40;
    const y = peaks.reduce((s, [m, sd, a]) => s + a * Math.exp(-((x - m) ** 2) / (2 * sd * sd)), 0);
    return [Math.round((x0 + x) * 100) / 100, Math.round((1 + y) * 100) / 100];
  });

type Peak = [number, number, number];
const selectionRows: [number, string, Peak[], Peak[], number[]][] = [
  [0.25, "Stabilizing", [[1.5, 0.5, 1.5]], [[1.5, 0.28, 2.5]], [0.45, 2.55]],
  [3.5, "Directional", [[1.3, 0.45, 1.7]], [[1.9, 0.45, 2.1]], [0.45]],
  [6.75, "Disruptive", [[1.5, 0.5, 1.6]], [[0.75, 0.28, 1.9], [2.25, 0.28, 1.9]], [1.5]],
];

/** C05 formal: stabilizing, directional and disruptive selection (after the book's Figs. 5.7 to 5.9). */
export const selectionTypes = fig(
  "Three small graphs of number of individuals. In each, a dashed curve is the original population and a solid curve the population after selection; arrows mark the phenotypes selected against. Stabilizing: arrows at both ends, the solid curve taller and narrower in the middle. Directional: arrow at one end, the solid curve shifted the other way. Disruptive: arrow in the middle, the solid curve with two peaks",
  [0, 4.6],
  [
    text([0.25, 4.25], "dashed: original · solid: after selection", "e"),
    ...selectionRows.flatMap(([x0, name, before, after, against]): FigureElement[] => [
      { kind: "segment", from: [x0, 1], to: [x0 + 3, 1], tone: "muted" },
      { kind: "curve", points: bell(x0, before), dashed: true, tone: "muted" },
      { kind: "curve", points: bell(x0, after), step: 3 },
      ...against.map((x): FigureElement => arrow([x0 + x, 3.85], [x0 + x, 2.85], 3, "bad")),
      text([x0 + 1.5, 0.8], name, "s"),
    ]),
  ],
);

/** C06 idea: allele frequencies stay the same from one generation to the next. */
export const hwGenerations = fig(
  "Two bars, generation 1 and generation 2, each split into allele A, frequency p = 0.7, and allele a, q = 0.3; an arrow between them is labelled Hardy–Weinberg equilibrium",
  [0.4, 4.1],
  [
    text([0.1, 3.0], "Gen 1", "e"),
    box([4.45, 3.0], 5.5, "A", 1),
    box([8.4, 3.0], 2.4, "a", 1, "muted"),
    text([4.45, 3.4], "p = 0.7", "n", 3),
    text([8.4, 3.4], "q = 0.3", "n", 3),
    arrow([2.3, 2.6], [2.3, 1.4], 1),
    text([2.6, 2.0], "Hardy–Weinberg equilibrium", "e", 2),
    text([0.1, 1.0], "Gen 2", "e"),
    box([4.45, 1.0], 5.5, "A", 1),
    box([8.4, 1.0], 2.4, "a", 1, "muted"),
  ],
);

/** C06 formal: the book's Punnett square for the alleles A (p) and a (q). */
export const hwPunnett = fig(
  "A Punnett square for Aa × Aa: the alleles A (p) and a (q) along the top and the side; inside, AA (p²), Aa (pq), Aa (pq) and aa (q²); under it, p² + 2pq + q² = 1",
  [-0.15, 4.3],
  [
    text([2.0, 3.2], "Aa × Aa", "n"),
    box([4.8, 3.2], 2.6, "A (p)", 1, "muted", 0.85),
    box([7.6, 3.2], 2.6, "a (q)", 1, "muted", 0.85),
    box([2.0, 2.2], 2.6, "A (p)", 1, "muted", 0.85),
    box([2.0, 1.2], 2.6, "a (q)", 1, "muted", 0.85),
    box([4.8, 2.2], 2.6, "AA (p²)", 2, "good", 0.85),
    box([7.6, 2.2], 2.6, "Aa (pq)", 2, "accent", 0.85),
    box([4.8, 1.2], 2.6, "Aa (pq)", 2, "accent", 0.85),
    box([7.6, 1.2], 2.6, "aa (q²)", 2, "bad", 0.85),
    text([5, 0.6], "p² + 2pq + q² = 1", "s", 2),
  ],
);

/** C06 formal: the conditions; any disturbing factor means evolution. */
export const hwConditions = fig(
  "A box 'Large population, random mating'; below, 'none of these' over four boxes: mutation, migration, drift, selection; arrows from them lead to a box 'Allele frequencies change: evolution'",
  [0.2, 4.1],
  [
    box([5, 3.6], 7.2, "Large population, random mating", 1, "good"),
    text([5, 2.6], "none of these:", "n", 2),
    ...(
      [
        [1.45, 2.1, "Mutation"],
        [4.05, 2.2, "Migration"],
        [6.3, 1.4, "Drift"],
        [8.55, 2.2, "Selection"],
      ] as const
    ).flatMap(([x, w, label]) => [box([x, 2.2], w, label, 2, "bad"), arrow([x, 1.88], [5 + (x - 5) * 0.55, 0.93], 3)]),
    box([5, 0.6], 8.3, "Allele frequencies change: evolution", 3),
  ],
);

/** C06 worked: q = 0.2 gives p = 0.8 and AA = 0.64. */
export const hwWorked = fig(
  "Two bars to scale. Alleles: A, p = 0.8, and a, 0.2. Genotypes: AA, p² = 0.64; Aa, 0.32; aa, 0.04",
  [0.2, 3.5],
  [
    text([0.3, 3.0], "Alleles", "ne"),
    box([4.06, 2.6], 7.52, "A: p = 0.8", 1),
    box([8.76, 2.6], 1.88, "a: 0.2", 1, "muted"),
    text([0.3, 1.6], "Genotypes", "ne"),
    box([3.308, 1.2], 6.016, "AA: p² = 0.64", 2, "good"),
    box([7.82, 1.2], 3.008, "Aa: 0.32", 2, "muted"),
    box([9.512, 1.2], 0.376, "", 2, "bad"),
    text([9.7, 0.85], "aa: 0.04", "sw", 2),
  ],
);

/** C07 idea: a barrier splits one species into populations that become new species. */
export const speciation = fig(
  "A box 'One species' with arrows down to 'Population A' and 'Population B', separated by a barrier; each leads down to a new species",
  [0.1, 4.6],
  [
    box([5, 4.2], 3.0, "One species", 1),
    arrow([4.2, 3.88], [2.8, 2.75], 2),
    arrow([5.8, 3.88], [7.2, 2.75], 2),
    box([2.2, 2.4], 3.0, "Population A", 2),
    box([7.8, 2.4], 3.0, "Population B", 2),
    box([5, 2.4], 0.35, "", 2, "bad", 1.4),
    text([5, 1.6], "barrier", "s", 2),
    arrow([2.2, 2.08], [2.2, 0.83], 3),
    arrow([7.8, 2.08], [7.8, 0.83], 3),
    box([2.2, 0.5], 3.2, "New species 1", 3, "good"),
    box([7.8, 0.5], 3.2, "New species 2", 3, "good"),
  ],
);

/** C07 formal: the book's isolating mechanisms. */
export const isolatingMechanisms = fig(
  "A box 'Isolating mechanisms' branching to 'Pre-mating', over habitat, seasonal, ethological and mechanical, and 'Post-mating', over gamete mortality, zygote mortality and hybrid sterility",
  [0, 5.3],
  [
    box([5, 4.9], 4.6, "Isolating mechanisms"),
    arrow([4.0, 4.58], [2.9, 4.03], 1),
    arrow([6.0, 4.58], [7.1, 4.03], 2),
    box([2.5, 3.7], 2.8, "Pre-mating", 1, "good"),
    box([7.5, 3.7], 2.8, "Post-mating", 2, "bad"),
    ...["Habitat", "Seasonal", "Ethological", "Mechanical"].map((l, i) => box([2.5, 2.8 - 0.8 * i], 2.8, l, 1, "muted")),
    ...["Gamete mortality", "Zygote mortality", "Hybrid sterility"].map((l, i) => box([7.5, 2.8 - 0.8 * i], 3.8, l, 2, "muted")),
  ],
);

/** C07 worked: two frogs breed in different seasons. */
export const seasonalFrogs = fig(
  "Four season boxes in a row: spring, summer, autumn, winter. Frog species 1 points to spring and frog species 2 to autumn; above, a box 'Seasonal isolation'",
  [0.5, 4.1],
  [
    ...["Spring", "Summer", "Autumn", "Winter"].map((l, i) => box([1.4 + 2.4 * i, 1.0], 2.1, l, undefined, "muted")),
    box([1.4, 2.3], 2.4, "Species 1", 1),
    arrow([1.4, 2.0], [1.4, 1.33], 1),
    box([6.2, 2.3], 2.4, "Species 2", 1),
    arrow([6.2, 2.0], [6.2, 1.33], 1),
    box([5, 3.5], 4.6, "Seasonal isolation", 2, "good"),
  ],
);

/** C08 idea: where humans sit among the primates (after the book's Chart 5.17). */
export const primateTree = fig(
  "A tree: Order Primate splits into Prosimii and Anthropoidea; Anthropoidea into New World monkeys, Old World monkeys and Hominoidea, the tailless apes; Hominoidea into Hylobatidae (gibbons), Pongidae (gorilla, chimp) and Hominidae (humans)",
  [0.35, 5.6],
  [
    box([3.3, 5.2], 3.6, "Order: Primate"),
    arrow([2.5, 4.9], [1.6, 4.33]),
    arrow([4.1, 4.9], [4.6, 4.33]),
    box([1.3, 4.0], 2.2, "Prosimii", undefined, "muted"),
    box([4.8, 4.0], 3.0, "Anthropoidea"),
    arrow([4.0, 3.7], [1.8, 3.03]),
    arrow([4.7, 3.7], [4.1, 3.03]),
    arrow([5.6, 3.7], [6.4, 3.03]),
    box([1.3, 2.7], 2.3, "New World", undefined, "muted"),
    box([3.9, 2.7], 2.3, "Old World", undefined, "muted"),
    box([6.7, 2.7], 2.6, "Hominoidea"),
    text([8.1, 2.7], "tailless", "e", 2),
    arrow([6.1, 2.38], [3.6, 1.63]),
    arrow([6.5, 2.38], [6.1, 1.63]),
    arrow([7.1, 2.38], [8.3, 1.63]),
    box([3.3, 1.3], 2.7, "Hylobatidae", undefined, "muted"),
    box([6.0, 1.3], 2.2, "Pongidae", undefined, "muted"),
    box([8.5, 1.3], 2.5, "Hominidae", undefined, "good"),
    text([3.3, 0.95], "gibbons", "s"),
    text([6.0, 0.95], "gorilla, chimp", "s"),
    text([8.5, 0.95], "humans", "s"),
  ],
);

/** C08 formal: cranial capacity grows from Australopithecus to Homo sapiens (Table 5.18). */
export const cranialCapacity = fig(
  "Horizontal bars of cranial capacity in cc: Australopithecus 450 to 600, Homo habilis 650 to 800, Homo erectus 900, Neanderthal man 1400, Homo sapiens 1450",
  [0.5, 5.7],
  [
    text([3.7, 5.2], "Cranial capacity (cc)", "e"),
    ...(
      [
        [4.6, "Australopithecus", 525, "450–600"],
        [3.7, "Homo habilis", 725, "650–800"],
        [2.8, "Homo erectus", 900, "900"],
        [1.9, "Neanderthal", 1400, "1400"],
        [1.0, "Homo sapiens", 1450, "1450"],
      ] as const
    ).flatMap(([y, who, cc, label], i): FigureElement[] => {
      const w = Math.round((cc / 1450) * 610) / 100;
      return [text([0.1, y], who, "e", i + 1), box([Math.round((3.7 + w / 2) * 1000) / 1000, y], w, label, i + 1, i === 4 ? "good" : "accent", 0.6)];
    }),
  ],
);
