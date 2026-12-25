import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Systematics of Living Organisms (Balbharati Std XI Biology, chapter 2): flowcharts, a family
 * tree and comparison tables, with the book's terms. Steps match the points of the slide each figure sits on.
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

/** A table row: a name cell and one or two fact cells, all appearing with `step`. */
const row = (y: number, cells: [number, number, string, Tone?][], step?: number, h = 0.8): FigureElement[] =>
  cells.map(([x, w, label, tone]) => box([x, y], w, label, tone ?? "muted", step, h));

// ---- C01 Nomenclature -----------------------------------------------------------------------------------------

/** Idea slide: many common names, one scientific name, Linnaeus. */
export const manyNamesOneName: Figure = {
  alt: "Four boxes of common names for the mango (more than 50 Sanskrit names, a Marathi name, a Hindi name, the English name mango) with arrows meeting at one box, the scientific name Mangifera indica L.; below, Carl Linnaeus, Species Plantarum (1753)",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.2] },
  elements: [
    text([2.3, 4.7], "common names", "n", "muted", 1),
    box([2.3, 4.3], 4.2, "50+ Sanskrit names", "muted", 1),
    box([2.3, 3.4], 4.2, "Marathi name", "muted", 1),
    box([2.3, 2.5], 4.2, "Hindi name", "muted", 1),
    box([2.3, 1.6], 4.2, "English: mango", "muted", 1),
    ...[4.3, 3.4, 2.5, 1.6].map((y) => arrow([4.45, y], [5.4, 2.95], "accent", 2)),
    text([7.65, 3.35], "one scientific name", "n", "good", 2),
    box([7.65, 2.95], 4.4, "Mangifera indica L.", "good", 2),
    text([5, 0.4], "Carl Linnaeus, Species Plantarum (1753)", "n", "accent", 3),
  ],
};

/** Formal "The rules": Helianthus annuus L. split into its three parts. */
export const binomialParts: Figure = {
  alt: "The name Helianthus annuus L. in three boxes: Helianthus is the generic epithet, with a capital letter; annuus is the specific epithet, with a small letter; L. is the author, Linnaeus; below, the name is in italics in print and underlined by hand",
  axes: "none",
  view: { x: [0, 10], y: [-0.4, 4.6] },
  elements: [
    box([1.9, 2.5], 2.9, "Helianthus", "accent", undefined, 0.7),
    box([4.6, 2.5], 1.9, "annuus", "accent", undefined, 0.7),
    box([6.6, 2.5], 1.0, "L.", "accent", undefined, 0.7),
    text([1.9, 3.65], "generic epithet", "n", "accent", 1),
    text([1.9, 3.05], "capital letter", "n", "muted", 1),
    text([4.6, 1.95], "specific epithet", "s", "accent", 2),
    text([4.6, 1.45], "small letter", "s", "muted", 2),
    text([7.4, 3.05], "author (Linnaeus)", "n", "accent", 3),
    text([5, 0.3], "italics in print, underlined by hand", "s", "muted", 3),
  ],
};

/** Formal "Why it matters": the code that confirms scientific names, from ICBN to ICNAFP. */
export const nomenclatureCode: Figure = {
  alt: "Three boxes joined by arrows: ICBN, the botanical code before 2011; the Shenzhen code of 2017, from the XIX International Botanical Congress in China; ICNAFP of 2018, the code for algae, fungi and plants",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.9] },
  elements: [
    box([2.8, 3.3], 5.0, "ICBN (before 2011)", "muted", undefined, 0.7),
    text([5.6, 3.3], "botanical names", "e"),
    arrow([2.8, 2.9], [2.8, 2.4], "accent"),
    box([2.8, 2.0], 5.0, "Shenzhen code (2017)", "accent", undefined, 0.7),
    text([5.6, 2.0], "XIX IBC, China", "e"),
    arrow([2.8, 1.6], [2.8, 1.1], "accent"),
    box([2.8, 0.7], 5.0, "ICNAFP (2018)", "good", undefined, 0.7),
    text([5.6, 0.7], "algae, fungi, plants", "e", "good"),
  ],
};

/** Worked: mangifera Indica l. corrected to Mangifera indica L. */
export const correctName: Figure = {
  alt: "Top row, wrong: mangifera, Indica, l.; arrows down to the bottom row, correct: Mangifera with a capital, indica with a small letter, then a capital L.",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.4] },
  elements: [
    box([2.0, 2.7], 2.6, "mangifera", "bad"),
    box([4.9, 2.7], 1.9, "Indica", "bad"),
    box([6.7, 2.7], 1.0, "l.", "bad"),
    text([7.5, 2.7], "wrong", "e", "bad"),
    arrow([2.0, 2.35], [2.0, 1.4], "accent", 1),
    arrow([4.9, 2.35], [4.9, 1.4], "accent", 1),
    arrow([6.7, 2.35], [6.7, 1.4], "accent", 2),
    box([2.0, 1.0], 2.6, "Mangifera", "good", 1),
    box([4.9, 1.0], 1.9, "indica", "good", 1),
    box([6.7, 1.0], 1.0, "L.", "good", 2),
    text([7.5, 1.0], "correct", "e", "good", 1),
  ],
};

// ---- C02 Five kingdoms ----------------------------------------------------------------------------------------

/** Idea slide: Linnaeus's two kingdoms, the misfits, Whittaker's five. */
export const twoToFive: Figure = {
  alt: "Three columns: Linnaeus, two kingdoms, Plantae and Animalia; bacteria, fungi and Euglena, which fit neither; Whittaker 1969, five kingdoms: Monera, Protista, Fungi, Plantae, Animalia",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.4] },
  elements: [
    text([1.7, 4.8], "Linnaeus", "n", "accent", 1),
    box([1.7, 4.1], 2.8, "Plantae", "muted", 1),
    box([1.7, 3.3], 2.8, "Animalia", "muted", 1),
    text([5.0, 4.8], "fit neither", "n", "bad", 2),
    box([5.0, 4.1], 2.6, "Bacteria", "bad", 2),
    box([5.0, 3.3], 2.6, "Fungi", "bad", 2),
    box([5.0, 2.5], 2.6, "Euglena", "bad", 2),
    text([8.3, 4.8], "Whittaker 1969", "n", "good", 3),
    ...["Monera", "Protista", "Fungi", "Plantae", "Animalia"].map((k, i) => box([8.3, 4.1 - 0.8 * i], 2.6, k, "good", 3)),
  ],
};

/** Formal "The five kingdoms": Whittaker's tree, Monera at the base. */
export const whittakerTree: Figure = {
  alt: "A family tree: Monera, prokaryotic, at the base; above it Protista, unicellular eukaryotes; from Protista three branches lead to Plantae, Fungi with chitin walls, and Animalia",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.6] },
  elements: [
    box([5, 0.6], 2.4, "Monera", "accent", 1),
    text([6.4, 0.6], "prokaryotic", "e", "muted", 1),
    line([5, 0.9], [5, 1.9], "muted", 2),
    box([5, 2.2], 2.4, "Protista", "accent", 2),
    text([6.4, 2.2], "unicellular", "e", "muted", 2),
    line([4.2, 2.5], [1.8, 4.3], "muted", 3),
    line([5, 2.5], [5, 4.3], "muted", 3),
    line([5.8, 2.5], [8.2, 4.3], "muted", 3),
    box([1.8, 4.6], 2.4, "Plantae", "muted", 3),
    box([5, 4.6], 2.0, "Fungi", "accent", 3),
    box([8.2, 4.6], 2.4, "Animalia", "muted", 3),
    text([5, 5.0], "chitin wall", "n", "accent", 3),
  ],
};

/** Formal "Plants and animals": Plantae, Animalia, and the acellular groups left out. */
export const plantsAnimals: Figure = {
  alt: "A table: Plantae, chlorophyll and cellulose walls; Animalia, heterotrophs with no wall; viruses and viroids, acellular and not included",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.4] },
  elements: [
    ...row(2.8, [[2.0, 3.8, "Plantae", "good"], [6.95, 5.7, "chlorophyll + cellulose", "good"]], 1),
    ...row(1.75, [[2.0, 3.8, "Animalia", "accent"], [6.95, 5.7, "heterotroph, no wall", "accent"]], 2),
    ...row(0.7, [[2.0, 3.8, "Viruses, viroids", "bad"], [6.95, 5.7, "acellular: not included", "bad"]], 3),
  ],
};

/** Worked: yeast has no chlorophyll, so not Plantae; a heterotroph with a chitin wall, so Fungi. */
export const yeastKey: Figure = {
  alt: "Yeast, then an arrow to no chlorophyll, then not Plantae; below, heterotroph with a chitin wall, then an arrow to Fungi",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.4] },
  elements: [
    box([1.0, 2.7], 1.6, "Yeast", "accent"),
    arrow([1.85, 2.7], [2.5, 2.7], "accent", 1),
    box([4.25, 2.7], 3.4, "no chlorophyll", "muted", 1),
    arrow([6.0, 2.7], [6.75, 2.7], "accent", 1),
    box([8.2, 2.7], 2.8, "not Plantae", "bad", 1),
    arrow([1.0, 2.35], [1.0, 1.4], "accent", 2),
    box([3.5, 1.0], 5.6, "heterotroph, chitin wall", "muted", 2),
    arrow([6.35, 1.0], [7.05, 1.0], "accent", 2),
    box([8.2, 1.0], 2.2, "Fungi", "good", 2),
  ],
};

// ---- C03 Kingdom Monera ---------------------------------------------------------------------------------------

/** Idea slide: what Monera are, where they live, how they feed. */
export const moneraIdea: Figure = {
  alt: "Monera: unicellular prokaryotes; they live everywhere, even in hot springs, salty lakes and the gut of ruminants; most are heterotrophs, such as decomposers, and a few are autotrophs, such as cyanobacteria",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.5] },
  elements: [
    box([5, 4.0], 7.2, "Monera: unicellular prokaryotes", "accent", 1),
    text([5, 3.0], "lives everywhere, even in", "n", "muted", 2),
    box([1.65, 2.5], 2.9, "hot springs", "muted", 2),
    box([5.0, 2.5], 2.9, "salty lakes", "muted", 2),
    box([8.35, 2.5], 2.9, "ruminant gut", "muted", 2),
    box([2.6, 1.0], 4.4, "most: heterotrophs", "accent", 3),
    text([2.6, 0.6], "decomposers", "s", "muted", 3),
    box([7.4, 1.0], 4.0, "few: autotrophs", "good", 3),
    text([7.4, 0.6], "e.g. cyanobacteria", "s", "good", 3),
  ],
};

/** Worked: penicillin attacks the cell wall; Mycoplasma has none. */
export const penicillinWall: Figure = {
  alt: "Left, a bacterium with its cell wall around the cell; penicillin hits the wall. Right, Mycoplasma, a cell with no wall; penicillin has nothing to hit",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.2] },
  elements: [
    text([2.6, 3.6], "bacterium", "n", "accent"),
    { kind: "ellipse", centre: [2.6, 2.5], rx: 1.5, ry: 0.85, tone: "accent" },
    { kind: "ellipse", centre: [2.6, 2.5], rx: 1.25, ry: 0.6, tone: "muted" },
    text([2.6, 1.55], "cell wall", "s", "accent"),
    text([2.6, 0.6], "penicillin hits wall", "s", "bad", 1),
    text([7.4, 3.6], "Mycoplasma", "n", "accent", 2),
    { kind: "ellipse", centre: [7.4, 2.5], rx: 1.25, ry: 0.6, tone: "muted", step: 2 },
    text([7.4, 1.55], "no wall", "s", "bad", 2),
    text([7.4, 0.6], "nothing to hit", "s", "good", 2),
  ],
};

// ---- C04 Kingdom Protista -------------------------------------------------------------------------------------

/** Idea slide: Protista, linked to the other eukaryotic kingdoms, plant-like and animal-like. */
export const protistaLinks: Figure = {
  alt: "Protista: unicellular eukaryotes in the middle, joined above to Plantae, Fungi and Animalia, and splitting below into plant-like and animal-like protists",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    box([5, 2.2], 7.4, "Protista: unicellular eukaryotes", "accent", 1, 0.7),
    line([3.2, 2.55], [1.8, 3.5], "muted", 2),
    line([5, 2.55], [5, 3.5], "muted", 2),
    line([6.8, 2.55], [8.2, 3.5], "muted", 2),
    box([1.8, 3.8], 2.6, "Plantae", "muted", 2),
    box([5, 3.8], 2.2, "Fungi", "muted", 2),
    box([8.2, 3.8], 2.6, "Animalia", "muted", 2),
    arrow([3.6, 1.85], [2.8, 0.95], "good", 3),
    arrow([6.4, 1.85], [7.2, 0.95], "accent", 3),
    box([2.8, 0.6], 3.4, "plant-like", "good", 3),
    box([7.2, 0.6], 3.4, "animal-like", "accent", 3),
  ],
};

/** Formal "Animal-like (protozoans)": each group, how it moves, an example. */
export const protozoans: Figure = {
  alt: "A table of protozoans: amoeboid, by pseudopodia, Entamoeba; ciliate, by cilia, Paramoecium; flagellate, by flagella, Trypanosoma; sporozoan, no locomotory organ but spores, Plasmodium",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.8] },
  elements: [
    text([1.55, 4.3], "group", "n"),
    text([4.8, 4.3], "moves by", "n"),
    text([8.1, 4.3], "example", "n"),
    ...row(3.8, [[1.55, 2.9, "Amoeboid", "accent"], [4.8, 3.2, "pseudopodia"], [8.1, 3.0, "Entamoeba"]], 1),
    ...row(2.8, [[1.55, 2.9, "Ciliate", "accent"], [4.8, 3.2, "cilia"], [8.1, 3.0, "Paramoecium"]], 2),
    ...row(1.8, [[1.55, 2.9, "Flagellate", "accent"], [4.8, 3.2, "flagella"], [8.1, 3.0, "Trypanosoma"]], 3),
    ...row(0.8, [[1.55, 2.9, "Sporozoan", "accent"], [4.8, 3.2, "none: spores"], [8.1, 3.0, "Plasmodium"]], 3),
  ],
};

// ---- C05 Kingdom Fungi ----------------------------------------------------------------------------------------

/** Idea slide: a hypha on its food, enzymes out, digested food absorbed, a chitin wall. */
export const fungusFeeding: Figure = {
  alt: "A fungal hypha lying on food such as bread, with branches into it; enzymes pass out of the hypha into the food and the digested food is absorbed back; the hypha's wall is chitin",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.1] },
  elements: [
    text([5, 3.4], "fungus: eukaryotic heterotroph", "n", "accent", 1),
    rect(0.3, 0.2, 9.7, 1.3, "muted"),
    text([0.5, 0.45], "food, e.g. bread", "e", "muted"),
    { kind: "curve", points: [[1, 1.6], [2, 1.72], [3, 1.75], [4, 1.68], [5, 1.6], [6, 1.68], [7, 1.75], [8, 1.72], [9, 1.6]], tone: "accent", step: 1 },
    line([3, 1.75], [2.6, 1.0], "accent", 1),
    line([3, 1.75], [3.4, 1.0], "accent", 1),
    line([7, 1.75], [6.6, 1.0], "accent", 1),
    line([7, 1.75], [7.4, 1.0], "accent", 1),
    text([1.3, 1.95], "hypha", "n", "accent", 1),
    arrow([4.2, 1.5], [4.2, 0.6], "bad", 2),
    text([3.4, 2.2], "enzymes out", "n", "bad", 2),
    arrow([5.8, 0.6], [5.8, 1.5], "good", 2),
    text([6.2, 2.2], "food absorbed", "n", "good", 2),
    line([8.75, 2.75], [8.75, 1.8], "muted", 3),
    text([8.75, 2.8], "chitin wall", "n", "accent", 3),
  ],
};

/** Formal "Classes": the three classes, their common names and an example of each. */
export const fungiClasses: Figure = {
  alt: "A table of fungi: Phycomycetes, algal fungi, Rhizopus; Ascomycetes, sac fungi, yeast; Basidiomycetes, club fungi, Agaricus; Deuteromycetes, imperfect fungi, Alternaria",
  axes: "none",
  view: { x: [0, 10], y: [-1.05, 3.6] },
  elements: [
    ...row(3.0, [[1.8, 3.5, "Phycomycetes", "accent"], [5.25, 3.2, "algal fungi"], [8.4, 2.9, "Rhizopus"]], 1),
    ...row(1.85, [[1.8, 3.5, "Ascomycetes", "accent"], [5.25, 3.2, "sac fungi"], [8.4, 2.9, "yeast"]], 2),
    ...row(0.7, [[1.8, 3.5, "Basidiomycetes", "accent"], [5.25, 3.2, "club fungi"], [8.4, 2.9, "Agaricus"]], 3),
    ...row(-0.45, [[1.8, 3.5, "Deuteromycetes", "accent"], [5.35, 3.4, "imperfect fungi"], [8.5, 2.7, "Alternaria"]], 4),
  ],
};

/** Formal "Uses": food, medicine and the two symbioses. */
export const fungiUses: Figure = {
  alt: "A table of uses of fungi: food, mushrooms and yeast for bakeries; medicine, Penicillium for antibiotics; lichen, a fungus with an alga; mycorrhiza, a fungus with plant roots",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    ...row(3.8, [[1.6, 3.0, "Food", "good"], [6.6, 6.4, "mushrooms, yeast (bakery)"]], 1),
    ...row(2.8, [[1.6, 3.0, "Medicine", "good"], [6.6, 6.4, "Penicillium: antibiotics"]], 2),
    ...row(1.8, [[1.6, 3.0, "Lichen", "accent"], [6.6, 6.4, "fungus + alga"]], 3),
    ...row(0.8, [[1.6, 3.0, "Mycorrhiza", "accent"], [6.6, 6.4, "fungus + plant roots"]], 3),
  ],
};

/** Worked: fungal hyphae around a plant root bring it minerals: mycorrhiza. */
export const mycorrhiza: Figure = {
  alt: "A plant root, drawn upright, with fungal hyphae spreading out from it on both sides; an arrow between the hyphae on the right carries minerals into the root; mycorrhiza is the fungus with the root",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    rect(4.6, 0.2, 5.4, 3.6, "muted"),
    text([5.5, 3.25], "plant root", "e", "muted"),
    { kind: "curve", points: [[5.4, 2.5], [6.4, 2.75], [7.4, 2.8], [8.3, 2.6], [9.2, 2.3]], tone: "accent", step: 1 },
    { kind: "curve", points: [[4.6, 2.4], [3.7, 2.7], [2.8, 2.8], [1.9, 2.6], [1.0, 2.3]], tone: "accent", step: 1 },
    { kind: "curve", points: [[4.6, 1.2], [3.7, 0.9], [2.8, 0.8], [1.9, 0.95], [1.0, 1.2]], tone: "accent", step: 1 },
    { kind: "curve", points: [[5.4, 1.2], [6.4, 0.9], [7.4, 0.8], [8.3, 0.95], [9.2, 1.2]], tone: "accent", step: 1 },
    arrow([8.6, 1.4], [5.55, 1.4], "good", 1),
    text([7.15, 1.6], "minerals", "n", "good", 1),
    text([0.4, 3.35], "fungal hyphae", "e", "accent", 1),
    text([5, 3.9], "mycorrhiza: fungus + root", "n", "good", 2),
  ],
};

// ---- C06 Viruses and viroids ----------------------------------------------------------------------------------

/** Formal "Viroids": a virus beside a viroid. */
export const virusViroid: Figure = {
  alt: "Viroids, found by T. O. Diener in 1971; a table comparing a virus and a viroid: nucleic acid, DNA or RNA against single-stranded RNA; protein coat, a capsid against none; disease, mumps or mosaic against potato spindle tuber",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.2] },
  elements: [
    text([5, 3.7], "Viroids: T. O. Diener (1971)", "n", "accent", 1),
    text([5.0, 3.1], "virus", "n"),
    text([8.25, 3.1], "viroid", "n"),
    ...row(2.6, [[1.7, 3.2, "nucleic acid", "accent"], [5.0, 3.1, "DNA or RNA"], [8.25, 3.2, "ss RNA", "good"]], 2),
    ...row(1.6, [[1.7, 3.2, "protein coat", "accent"], [5.0, 3.1, "capsid"], [8.25, 3.2, "none", "bad"]], 2),
    ...row(0.6, [[1.7, 3.2, "disease", "accent"], [8.25, 3.2, "spindle tuber"]], 1),
    ...row(0.6, [[5.0, 3.1, "mumps, mosaic"]], 3),
  ],
};

/** Worked: the five kingdoms are all cells; viruses and viroids are not. */
export const outsideKingdoms: Figure = {
  alt: "A frame holding the five kingdoms, all cellular: Monera, Protista, Fungi, Plantae, Animalia; outside it, viruses and viroids, which are not cells and are active only inside a host",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.8] },
  elements: [
    frame([5, 2.55], 9.8, 2.2),
    text([5, 2.75], "five kingdoms: all cells", "n", "muted"),
    ...["Monera", "Protista", "Fungi", "Plantae", "Animalia"].map((k, i) => box([1.16 + 1.92 * i, 2.1], 1.9, k, "muted")),
    box([5, 0.9], 6.3, "viruses, viroids: not cells", "bad", 1),
    text([5, 0.45], "active only inside a host", "s", "bad", 2),
  ],
};
