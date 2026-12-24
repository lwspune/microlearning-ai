import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Kingdom Plantae (Balbharati Std XI Biology, chapter 3): the classification chart (Chart 3.1),
 * comparison tables and the life-cycle loop, with the book's terms. Steps match the points of the slide each figure
 * sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, tone?: Tone, step?: number, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...(tone && { tone }), ...st(step) });
const frame = (at: Pt, w: number, h: number, tone: Tone = "muted", step?: number): FigureElement => ({ kind: "box", at, w, h, tone, ...st(step) });
const arrow = (from: Pt, to: Pt, tone?: Tone, step?: number): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...st(step) });
const line = (from: Pt, to: Pt, tone: Tone = "muted", step?: number): FigureElement => ({ kind: "segment", from, to, tone, ...st(step) });
const text = (at: Pt, label: string, labelAt: At = "n", tone: Tone = "muted", step?: number): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });

// ---- C01 Classification (Chart 3.1) -------------------------------------------------------------------------

/** Idea slide: Kingdom Plantae splits by seeds into Cryptogamae and Phanerogamae. */
export const plantaeDivision: Figure = {
  alt: "A chart: Kingdom Plantae at the top branches, by whether it bears seeds, into Cryptogamae, which reproduce by spores, and Phanerogamae, which bear seeds",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.1] },
  elements: [
    box([5, 2.6], 3.8, "Kingdom- Plantae", "accent"),
    text([5, 0.8], "seeds?", "n", "muted", 1),
    line([5, 2.3], [2.6, 1.5], "muted", 2),
    box([2.6, 1.2], 3.0, "Cryptogamae", "muted", 2),
    text([2.6, 0.2], "reproduce by spores", "n", "muted", 2),
    line([5, 2.3], [7.4, 1.5], "muted", 3),
    box([7.4, 1.2], 3.2, "Phanerogamae", "good", 3),
    text([7.4, 0.2], "bear seeds", "n", "good", 3),
  ],
};

/** Formal "Cryptogamae": the book's chart below Cryptogamae. */
export const cryptogamaeChart: Figure = {
  alt: "A chart: Cryptogamae branch into non-vascular plants, which are Thallophyta (algae) and Bryophyta, and vascular plants, which are Pteridophyta",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.3] },
  elements: [
    box([5, 3.8], 3.2, "Cryptogamae", "accent"),
    line([5, 3.5], [3.0, 3.0]),
    box([3.0, 2.7], 4.4, "Non-Vascular Plants", "muted"),
    line([3.0, 2.4], [1.6, 1.8], "muted", 1),
    box([1.6, 1.5], 2.8, "Thallophyta", "good", 1),
    line([1.6, 1.2], [1.6, 0.7], "muted", 1),
    box([1.6, 0.4], 2.0, "Algae", "good", 1),
    line([3.0, 2.4], [4.6, 1.8], "muted", 2),
    box([4.6, 1.5], 2.6, "Bryophyta", "good", 2),
    line([5, 3.5], [7.8, 3.0], "muted", 3),
    box([7.8, 2.7], 3.6, "Vascular Plants", "muted", 3),
    line([7.8, 2.4], [7.8, 1.8], "muted", 3),
    box([7.8, 1.5], 2.9, "Pteridophyta", "good", 3),
  ],
};

/** Formal "Phanerogamae": the book's chart below Phanerogamae. */
export const phanerogamaeChart: Figure = {
  alt: "A chart: Phanerogamae are vascular plants, divided into Gymnospermae and Angiospermae; Angiospermae divide into Dicotyledonae and Monocotyledonae",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.3] },
  elements: [
    box([5, 3.8], 3.2, "Phanerogamae", "accent"),
    line([5, 3.5], [5, 3.0]),
    box([5, 2.7], 3.6, "Vascular Plants", "muted"),
    line([5, 2.4], [2.0, 1.8], "muted", 1),
    box([2.0, 1.5], 3.0, "Gymnospermae", "good", 1),
    line([5, 2.4], [7.2, 1.8], "muted", 2),
    box([7.2, 1.5], 3.0, "Angiospermae", "good", 2),
    line([7.2, 1.2], [4.6, 0.7], "muted", 3),
    box([4.6, 0.4], 3.0, "Dicotyledonae", "good", 3),
    line([7.2, 1.2], [8.1, 0.7], "muted", 3),
    box([8.1, 0.4], 3.5, "Monocotyledonae", "good", 3),
  ],
};

/** Worked: pea, jowar and a fern placed in the chart. */
export const placePlants: Figure = {
  alt: "Three plants placed in the chart: pea goes to Angiospermae, dicot; jowar to Angiospermae, monocot; the fern to Pteridophyta",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.1] },
  elements: [
    box([1.4, 2.6], 2.2, "Pea", "muted"),
    arrow([2.6, 2.6], [4.1, 2.6], "muted", 1),
    box([6.9, 2.6], 5.4, "Angiospermae: dicot", "good", 1),
    box([1.4, 1.5], 2.2, "Jowar", "muted"),
    arrow([2.6, 1.5], [4.1, 1.5], "muted", 1),
    box([6.9, 1.5], 5.4, "Angiospermae: monocot", "good", 1),
    box([1.4, 0.4], 2.2, "Fern", "muted"),
    arrow([2.6, 0.4], [4.1, 0.4], "muted", 2),
    box([6.9, 0.4], 5.4, "Pteridophyta", "accent", 2),
  ],
};

// ---- C02 Algae ----------------------------------------------------------------------------------------------

/** Formal "Three classes": pigments, stored food and wall of each class of algae. */
export const algaeClasses: Figure = {
  alt: "A table of the three classes of algae: Chlorophyceae (green), cellulose wall, chlorophyll a and b, true starch; Phaeophyceae (brown), wall with algin, chlorophyll a and c with fucoxanthin, laminarin and mannitol; Rhodophyceae (red), wall of cellulose and pectin, chlorophyll a and d with phycoerythrin, floridean starch",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.5] },
  elements: [
    text([2.7, 5.05], "pigments", "n"),
    text([7.6, 5.05], "stored food", "n"),
    box([5, 4.7], 9.6, "Chlorophyceae (green): cellulose wall", "good", 1),
    box([2.7, 4.0], 5.2, "chl a, b", "muted", 1),
    box([7.6, 4.0], 4.3, "true starch", "muted", 1),
    box([5, 3.0], 9.6, "Phaeophyceae (brown): wall with algin", "muted", 2),
    box([2.7, 2.3], 5.2, "chl a, c, fucoxanthin", "muted", 2),
    box([7.6, 2.3], 4.3, "laminarin, mannitol", "muted", 2),
    box([5, 1.3], 9.6, "Rhodophyceae (red): cellulose, pectin wall", "bad", 3),
    box([2.7, 0.6], 5.2, "chl a, d, phycoerythrin", "muted", 3),
    box([7.6, 0.6], 4.3, "floridean starch", "muted", 3),
  ],
};

/** Worked: from floridean starch to the class, its pigment and its colour. */
export const florideanStarch: Figure = {
  alt: "A flowchart: floridean starch points to Rhodophyceae, whose pigment is phycoerythrin, so the alga is red",
  axes: "none",
  view: { x: [0, 10], y: [0, 2.5] },
  elements: [
    box([2.4, 1.9], 4.0, "floridean starch", "muted"),
    arrow([4.5, 1.9], [5.6, 1.9], "muted", 1),
    box([7.6, 1.9], 3.6, "Rhodophyceae", "bad", 1),
    arrow([7.6, 1.55], [7.6, 0.95], "muted", 2),
    box([7.6, 0.6], 3.6, "phycoerythrin", "bad", 2),
    arrow([5.7, 0.6], [4.5, 0.6], "muted", 2),
    box([2.4, 0.6], 4.0, "red alga", "bad", 2),
  ],
};

// ---- C04 Pteridophytes --------------------------------------------------------------------------------------

/** Formal "Features": the large, dominant sporophyte, the small gametophyte, and spores instead of seeds. */
export const fernFeatures: Figure = {
  alt: "A table: the sporophyte (2n), drawn as a tall box, is large and dominant; the gametophyte (n), a small box, is small and short-lived; reproduction is by spores, with no seeds and no flowers",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.0] },
  elements: [
    box([2.4, 3.1], 4.4, "Sporophyte (2n)", "good", 1, 1.2),
    box([7.3, 3.1], 5.0, "large, dominant", "muted", 1),
    box([2.4, 1.75], 4.4, "Gametophyte (n)", "accent", 2, 0.5),
    box([7.3, 1.75], 5.0, "small, short-lived", "muted", 2),
    box([2.4, 0.6], 4.4, "Spores", "accent", 3),
    box([7.3, 0.6], 5.0, "no seeds, no flowers", "muted", 3),
  ],
};

/** Worked: ferns have vascular tissue, but reproduce by spores and bear no seeds, so they are cryptogams. */
export const fernCryptogam: Figure = {
  alt: "A chart: Pteridophyta (ferns) have vascular tissue, and reproduce by spores; with no seeds they are Cryptogamae",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.4] },
  elements: [
    box([5, 2.9], 5.0, "Pteridophyta (ferns)", "accent"),
    line([5, 2.6], [2.4, 1.95]),
    box([2.4, 1.65], 4.0, "vascular tissue", "good"),
    line([5, 2.6], [7.3, 1.95], "muted", 1),
    box([7.3, 1.65], 4.4, "reproduce by spores", "muted", 1),
    arrow([7.3, 1.35], [7.3, 0.85], "muted", 2),
    box([7.3, 0.5], 4.8, "no seeds: Cryptogamae", "bad", 2),
  ],
};

// ---- C05 Gymnosperms ----------------------------------------------------------------------------------------

/** Formal "Record plants": the book's record gymnosperms. */
export const recordGymnosperms: Figure = {
  alt: "A table of record gymnosperms: Sequoia sempervirens, the tallest, about 366 ft; Taxodium mucronatum, for girth, about 125 ft; Zamia pygmaea, the smallest, about 25 cm; Ginkgo biloba, a living fossil",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.2] },
  elements: [
    box([2.45, 3.7], 4.7, "Sequoia sempervirens", "accent", 1),
    box([6.4, 3.7], 2.9, "tallest", "muted", 1),
    box([8.95, 3.7], 1.9, "366 ft", "good", 1),
    box([2.45, 2.6], 4.7, "Taxodium mucronatum", "accent", 2),
    box([6.4, 2.6], 2.9, "girth", "muted", 2),
    box([8.95, 2.6], 1.9, "125 ft", "good", 2),
    box([2.45, 1.5], 4.7, "Zamia pygmaea", "accent", 3),
    box([6.4, 1.5], 2.9, "smallest", "muted", 3),
    box([8.95, 1.5], 1.9, "25 cm", "good", 3),
    box([2.45, 0.4], 4.7, "Ginkgo biloba", "accent", 3),
    box([7.4, 0.4], 4.9, "living fossil", "muted", 3),
  ],
};

/** Worked: a mango seed lies inside the fruit; a Cycas seed lies naked on the megasporophyll. */
export const nakedSeed: Figure = {
  alt: "Two drawings: a mango (angiosperm) fruit with its seed enclosed inside it; a Cycas (gymnosperm) megasporophyll, a stalk with a feathery top, bearing four naked seeds along its sides",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    text([2.0, 4.05], "Mango (angiosperm)", "n", "accent"),
    { kind: "ellipse", centre: [2.0, 2.2], rx: 1.5, ry: 1.15, tone: "accent" },
    text([3.35, 3.0], "fruit", "ne", "accent"),
    { kind: "ellipse", centre: [2.0, 2.2], rx: 0.7, ry: 0.5, tone: "good" },
    text([2.0, 2.0], "seed", "n", "good"),
    text([2.0, 0.3], "seed inside fruit", "n", "accent", 1),
    text([6.6, 4.05], "Cycas (gymnosperm)", "n", "good"),
    line([6.0, 0.9], [6.0, 3.5], "muted"),
    line([6.0, 3.3], [5.4, 3.8], "muted"),
    line([6.0, 3.3], [6.6, 3.8], "muted"),
    line([6.0, 3.0], [5.3, 3.4], "muted"),
    line([6.0, 3.0], [6.7, 3.4], "muted"),
    text([6.15, 2.6], "megasporophyll", "e", "muted"),
    ...([[5.55, 1.3], [6.45, 1.3], [5.55, 2.0], [6.45, 2.0]] as Pt[]).map((c): FigureElement => ({ kind: "circle", centre: c, r: 0.3, tone: "good" })),
    text([6.95, 1.65], "naked seeds", "e", "good", 2),
  ],
};

// ---- C06 Angiosperms ----------------------------------------------------------------------------------------

/** Idea slide: what marks angiosperms, and their two classes. */
export const angiospermSplit: Figure = {
  alt: "A chart: Angiospermae, with seeds enclosed in fruits and double fertilization, branch into Dicotyledonae and Monocotyledonae",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.2] },
  elements: [
    box([5, 3.7], 3.6, "Angiospermae", "accent"),
    box([5, 2.8], 6.2, "seeds enclosed in fruits", "muted", 1),
    box([5, 2.0], 6.2, "double fertilization", "muted", 2),
    line([5, 1.7], [2.6, 0.8], "muted", 3),
    box([2.6, 0.5], 3.4, "Dicotyledonae", "good", 3),
    line([5, 1.7], [7.4, 0.8], "muted", 3),
    box([7.4, 0.5], 3.8, "Monocotyledonae", "good", 3),
  ],
};

/** Worked: a dicot leaf with a net of veins and a monocot leaf with parallel veins. */
export const leafVenation: Figure = {
  alt: "Two leaves: a dicot leaf with a midrib and side veins joined into a net (reticulate venation), and a long, narrow monocot leaf with veins running side by side (parallel venation); the monocot leaf is boxed",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.8] },
  elements: [
    text([2.5, 4.25], "Dicot leaf", "n", "accent"),
    { kind: "ellipse", centre: [2.5, 2.5], rx: 1.1, ry: 1.5, tone: "good" },
    line([2.5, 1.0], [2.5, 4.0], "good"),
    ...([1.6, 2.3, 3.0] as number[]).flatMap((y): FigureElement[] => [line([2.5, y], [1.75, y + 0.5], "good"), line([2.5, y], [3.25, y + 0.5], "good")]),
    line([2.05, 1.9], [2.05, 2.6], "good"),
    line([2.95, 1.9], [2.95, 2.6], "good"),
    line([2.05, 2.6], [2.05, 3.3], "good"),
    line([2.95, 2.6], [2.95, 3.3], "good"),
    text([2.5, 0.1], "reticulate venation", "n", "muted"),
    text([7.5, 4.25], "Monocot leaf", "n", "accent"),
    { kind: "ellipse", centre: [7.5, 2.5], rx: 0.6, ry: 1.5, tone: "good" },
    ...([7.25, 7.42, 7.58, 7.75] as number[]).map((x): FigureElement => line([x, 1.3], [x, 3.7], "good")),
    text([7.5, 0.1], "parallel venation", "n", "muted"),
    frame([7.5, 2.5], 2.4, 3.4, "good", 1),
  ],
};

// ---- C07 Life cycles ----------------------------------------------------------------------------------------

/** Formal "The cycle": the alternation loop, after the book's Fig. 3.11. */
export const lifeCycleLoop: Figure = {
  alt: "A loop: the sporophyte (2n) undergoes meiosis to form spores (n); spores grow into the gametophyte (n), which forms gametes (n); fertilization joins gametes into the zygote (2n), which grows into the sporophyte",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.0] },
  elements: [
    box([5, 4.5], 3.6, "Sporophyte (2n)", "good"),
    arrow([6.8, 4.35], [8.3, 3.35], "accent", 1),
    text([7.6, 3.9], "meiosis", "ne", "accent", 1),
    box([8.5, 3.0], 2.6, "Spores (n)", "accent", 1),
    arrow([8.4, 2.65], [7.6, 1.05], "muted", 2),
    box([7.0, 0.7], 3.6, "Gametophyte (n)", "accent", 2),
    arrow([5.2, 0.7], [4.35, 0.7], "muted", 2),
    box([2.9, 0.7], 2.8, "Gametes (n)", "accent", 2),
    arrow([2.6, 1.05], [1.7, 2.65], "good", 3),
    text([2.2, 1.85], "fertilization", "e", "good", 3),
    box([1.5, 3.0], 2.8, "Zygote (2n)", "good", 3),
    arrow([1.8, 3.35], [3.2, 4.35], "good", 3),
  ],
};

/**
 * "Types" slide (Fig. 3.12, the two types the lesson names): a haplontic cycle (point 1), a haplo-diplontic cycle
 * (point 2) and which phase dominates (point 3).
 */
export const lifeCycleTypes: Figure = {
  alt: "Two life cycles, each a haploid box above a diploid box. Haplontic, in fungi and some algae: an arrow labelled fertilization leads down from the haploid organism (n) to the zygote (2n), the only diploid cell, and an arrow labelled meiosis leads back up. Haplo-diplontic, in land plants and many algae: fertilization leads down from the haploid multicellular organism (n) to the diploid multicellular organism (2n), and meiosis leads back up. Below: in mosses the gametophyte (n) is dominant; in ferns and seed plants the sporophyte (2n)",
  axes: "none",
  view: { x: [0, 10], y: [0, 9.0] },
  elements: [
    text([5, 8.4], "Haplontic: fungi, some algae", "n", "accent", 1),
    box([5, 7.9], 7.6, "Haploid organism (n)", "accent", 1),
    arrow([8.4, 7.6], [8.4, 6.4], "good", 1),
    text([8.2, 7.0], "fertilization", "w", "good", 1),
    box([5, 6.1], 7.6, "Zygote (2n): the only diploid cell", "good", 1),
    arrow([1.6, 6.4], [1.6, 7.6], "accent", 1),
    text([1.8, 7.0], "meiosis", "e", "accent", 1),
    text([5, 4.7], "Haplo-diplontic: land plants, many algae", "n", "accent", 2),
    box([5, 4.2], 7.6, "Haploid multicellular organism (n)", "accent", 2),
    arrow([8.4, 3.9], [8.4, 2.7], "good", 2),
    text([8.2, 3.3], "fertilization", "w", "good", 2),
    box([5, 2.4], 7.6, "Diploid multicellular organism (2n)", "good", 2),
    arrow([1.6, 2.7], [1.6, 3.9], "accent", 2),
    text([1.8, 3.3], "meiosis", "e", "accent", 2),
    box([5, 1.3], 9.0, "Mosses: gametophyte (n) dominant", "muted", 3),
    box([5, 0.5], 9.0, "Ferns, seed plants: sporophyte (2n) dominant", "muted", 3),
  ],
};
