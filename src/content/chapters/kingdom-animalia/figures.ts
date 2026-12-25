import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Kingdom Animalia (Balbharati Std XI Biology, chapter 4): flowcharts, comparison tables and
 * simple schematics, with the book's terms. Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, tone?: Tone, step?: number, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...(tone && { tone }), ...st(step) });
const arrow = (from: Pt, to: Pt, tone?: Tone, step?: number): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...st(step) });
const line = (from: Pt, to: Pt, tone: Tone = "muted", step?: number, dashed?: boolean): FigureElement => ({ kind: "segment", from, to, tone, ...st(step), ...(dashed && { dashed }) });
const text = (at: Pt, label: string, labelAt: At = "n", tone: Tone = "muted", step?: number): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });
const r2 = (v: number) => Math.round(v * 100) / 100;

// ---- C01 Body plan -------------------------------------------------------------------------------------------

const LADDER: [string, string][] = [
  ["Porifera", "asymmetry, cell aggregate"],
  ["Cnidaria", "radial, diploblastic"],
  ["Platyhelminthes", "triploblastic, acoelomate"],
  ["Aschelminthes", "pseudocoelomate"],
  ["Annelida onwards", "triploblastic, coelomate"],
];

/** Idea slide: the phyla from simple (bottom) to complex (top), each with its body plan. */
export const bodyPlanLadder: Figure = {
  alt: "Five phyla stacked from simple at the bottom to complex at the top, each with its body plan: Porifera, asymmetry and cell aggregate; Cnidaria, radial and diploblastic; Platyhelminthes, triploblastic and acoelomate; Aschelminthes, pseudocoelomate; Annelida onwards, triploblastic and coelomate; an arrow on the left points from simple to complex",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.5] },
  elements: [
    ...LADDER.flatMap(([phylum, plan], i): FigureElement[] => [
      box([2.375, 1.0 + 0.9 * i], 3.75, phylum, "accent"),
      box([7.1, 1.0 + 0.9 * i], 5.6, plan, "muted", 2),
    ]),
    arrow([0.25, 0.75], [0.25, 4.85], "good", 3),
    text([0.15, 5.2], "complex", "e", "good", 3),
    text([0.15, 0.3], "simple", "e", "good", 3),
  ],
};

const WORM_C: Pt = [3, 2.6];
const WORM_RX = 0.7, WORM_RY = 2.3;

/** Worked example: an earthworm with its one plane of symmetry. */
export const earthwormPlane: Figure = {
  alt: "An earthworm drawn as a long ringed body; one dashed plane runs down its middle from end to end and cuts it into a left half and a right half; the answer box reads bilateral symmetry",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.4] },
  elements: [
    { kind: "ellipse", centre: WORM_C, rx: WORM_RX, ry: WORM_RY, tone: "muted" },
    ...Array.from({ length: 11 }, (_, i): FigureElement => {
      const y = 0.6 + 0.4 * i;
      const half = r2(WORM_RX * Math.sqrt(1 - ((y - WORM_C[1]) / WORM_RY) ** 2));
      return line([r2(WORM_C[0] - half), r2(y)], [r2(WORM_C[0] + half), r2(y)], "muted");
    }),
    line([3, 0.1], [3, 5.1], "accent", 1, true),
    text([3.1, 5.05], "the only plane", "e", "accent", 1),
    text([2.15, 3.6], "left half", "w", "accent", 1),
    text([3.85, 3.6], "right half", "e", "accent", 1),
    box([7.4, 2.6], 4.4, "Bilateral symmetry", "good", 2),
  ],
};

// ---- C02 Lower invertebrates -----------------------------------------------------------------------------

/** Idea slide: the three simplest phyla, all aquatic, at the cell or tissue level. */
export const lowerInvertebrateGroups: Figure = {
  alt: "Three columns: Porifera (sponges), Cnidaria (jelly fish) and Ctenophora (comb jellies); a band of water under all three reads all aquatic; Porifera is at the cell level, Ctenophora at the tissue level",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.2] },
  elements: [
    {
      kind: "area",
      points: [[0.2, 0.2], [9.8, 0.2], [9.8, 1.0], [8.6, 1.2], [7.4, 1.0], [6.2, 1.2], [5.0, 1.0], [3.8, 1.2], [2.6, 1.0], [1.4, 1.2], [0.2, 1.0]],
      tone: "accent",
      step: 2,
    },
    text([5.0, 0.3], "all aquatic", "n", "accent", 2),
    // The book states the grade only for Porifera (cell aggregate, no tissues) and Ctenophora (tissue level).
    ...([[1.7, "Porifera", "sponges", "cell level"], [5.0, "Cnidaria", "jelly fish", ""], [8.3, "Ctenophora", "comb jellies", "tissue level"]] as const).flatMap(
      ([x, phylum, common, level]): FigureElement[] => [
        box([x, 3.7], 3.1, phylum, "accent"),
        text([x, 3.25], common, "s", "muted"),
        ...(level ? [box([x, 2.0], 3.1, level, "muted", 3)] : []),
      ],
    ),
  ],
};

const CJ: Pt = [2.6, 2.6];
/** A comb-plate row: a narrow band from radius 0.7 to 1.8 at angle a (degrees). */
const combRow = (a: number): FigureElement => {
  const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
  const px = -s * 0.1, py = c * 0.1;
  const p = (r: number, k: number): Pt => [r2(CJ[0] + r * c + k * px), r2(CJ[1] + r * s + k * py)];
  return { kind: "area", points: [p(0.7, 1), p(1.8, 1), p(1.8, -1), p(0.7, -1)], tone: "accent", step: 1 };
};

/** Formal "Ctenophora": a comb jelly seen from the top, its eight rows of comb plates and two planes. */
export const combJelly: Figure = {
  alt: "A comb jelly seen from the top: a round body with eight rows of comb plates radiating from the centre; two dashed planes through the centre each give matching halves (radial symmetry); notes read diploblastic, minor phylum and very few members",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.4] },
  elements: [
    { kind: "circle", centre: CJ, r: 2.0, tone: "muted" },
    text([0.2, 5.0], "top view", "e", "muted"),
    ...[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map(combRow),
    line([4.28, 3.3], [5.0, 3.9], "accent", 1),
    text([5.1, 3.9], "8 rows of comb plates", "e", "accent", 1),
    line([0.3, 2.6], [4.9, 2.6], "good", 2, true),
    line([2.6, 0.3], [2.6, 4.9], "good", 2, true),
    text([5.0, 2.6], "radial symmetry", "e", "good", 2),
    text([5.0, 2.0], "diploblastic", "e", "muted", 2),
    text([5.0, 1.1], "minor phylum:", "e", "muted", 3),
    text([5.0, 0.6], "very few members", "e", "muted", 3),
  ],
};

/** Worked example: sponge and sea star, each calcareous part leading to its own phylum. */
export const spongeVsSeaStar: Figure = {
  alt: "Two rows: sponge, its calcareous parts are spicules, so Porifera; sea star, its calcareous parts are ossicles, so Echinodermata",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.4] },
  elements: [
    text([5.0, 2.75], "calcareous part", "n", "muted"),
    box([1.4, 2.2], 2.4, "Sponge", "accent"),
    arrow([2.65, 2.2], [3.65, 2.2], "muted", 1),
    box([5.0, 2.2], 2.6, "spicules", "muted", 1),
    arrow([6.35, 2.2], [6.75, 2.2], "muted", 1),
    box([8.35, 2.2], 3.1, "Porifera", "good", 1),
    box([1.4, 1.0], 2.4, "Sea star", "accent"),
    arrow([2.65, 1.0], [3.65, 1.0], "muted", 2),
    box([5.0, 1.0], 2.6, "ossicles", "muted", 2),
    arrow([6.35, 1.0], [6.75, 1.0], "muted", 2),
    box([8.35, 1.0], 3.1, "Echinodermata", "good", 2),
  ],
};

// ---- C03 Higher invertebrates ----------------------------------------------------------------------------

/** Idea slide: the four higher invertebrate phyla, each with its hallmark; closed circulation in annelids. */
export const higherInvertebrateHallmarks: Figure = {
  alt: "A banner reads all: triploblastic, coelomate; below it four phyla with their hallmarks: Annelida, segmented with parapodia, and closed circulation; Arthropoda, jointed legs; Mollusca, radula and shell; Echinodermata, tube feet",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.4] },
  elements: [
    box([5.0, 4.8], 6.8, "all: triploblastic, coelomate", "good", 1),
    box([2.55, 3.9], 4.6, "Annelida", "accent"),
    box([2.55, 3.25], 4.6, "segmented, parapodia", "muted", 2, 0.55),
    box([2.55, 2.6], 4.6, "closed circulation", "good", 3, 0.55),
    box([7.45, 3.9], 4.6, "Arthropoda", "accent"),
    box([7.45, 3.25], 4.6, "jointed legs", "muted", 2, 0.55),
    box([2.55, 1.6], 4.6, "Mollusca", "accent"),
    box([2.55, 0.95], 4.6, "radula, shell", "muted", 2, 0.55),
    box([7.45, 1.6], 4.6, "Echinodermata", "accent"),
    box([7.45, 0.95], 4.6, "tube feet", "muted", 2, 0.55),
  ],
};

/** Formal "Mollusca and Echinodermata": the two phyla side by side. */
export const molluscEchinoderm: Figure = {
  alt: "A two-column table. Mollusca: soft body, radula, calcareous shell from the mantle, bilateral. Echinodermata: marine, tube feet, calcareous ossicles, radial as adults",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.8] },
  elements: [
    box([2.6, 4.3], 4.4, "Mollusca", "accent", 1),
    box([2.6, 3.55], 4.4, "soft body", "muted", 1, 0.55),
    box([2.6, 2.9], 4.4, "radula", "muted", 1, 0.55),
    box([2.6, 2.25], 4.4, "shell from mantle", "muted", 1, 0.55),
    box([7.4, 4.3], 4.4, "Echinodermata", "accent", 2),
    box([7.4, 3.55], 4.4, "marine", "muted", 2, 0.55),
    box([7.4, 2.9], 4.4, "tube feet", "muted", 2, 0.55),
    box([7.4, 2.25], 4.4, "calcareous ossicles", "muted", 2, 0.55),
    line([0.3, 1.6], [9.7, 1.6], "muted", 3),
    box([2.6, 0.9], 4.4, "bilateral", "muted", 3, 0.55),
    box([7.4, 0.9], 4.4, "radial as adults", "good", 3, 0.55),
  ],
};

/** Worked example: jointed legs and moulting point to Arthropoda. */
export const arthropodClues: Figure = {
  alt: "Two clues, jointed legs and moulting, both lead by arrows to Arthropoda, which has a chitinous exoskeleton",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.4] },
  elements: [
    box([2.3, 2.5], 3.4, "jointed legs", "accent"),
    box([2.3, 1.1], 3.4, "moulting", "accent"),
    arrow([4.05, 2.4], [5.6, 1.95], "muted", 2),
    arrow([4.05, 1.2], [5.6, 1.65], "muted", 2),
    box([7.6, 1.8], 3.6, "Arthropoda", "good", 2),
    text([7.6, 1.4], "chitinous exoskeleton", "s", "muted", 2),
  ],
};

// ---- C04 Protochordates ----------------------------------------------------------------------------------

/** Formal "Protochordates": where the notochord runs in a tunicate larva and in Amphioxus. */
export const protochordateNotochord: Figure = {
  alt: "Top: a Urochordata tadpole larva, its notochord only in the tail, lost in the adult. Bottom: Cephalochordata, Amphioxus, its notochord running from head to tail throughout life. A note reads both marine",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.6] },
  elements: [
    text([0.15, 5.15], "Urochordata: tadpole larva", "e", "muted"),
    box([8.5, 5.15], 2.6, "both marine", "good", 3, 0.55),
    { kind: "ellipse", centre: [1.6, 4.0], rx: 0.8, ry: 0.5, tone: "muted" },
    { kind: "area", points: [[2.3, 4.35], [6.0, 4.0], [2.3, 3.65]], tone: "muted" },
    line([2.45, 4.0], [5.4, 4.0], "accent", 1),
    text([6.2, 4.0], "notochord", "e", "accent", 1),
    text([6.2, 3.5], "in tail only;", "e", "accent", 1),
    text([6.2, 3.05], "lost in adult", "e", "accent", 1),
    text([0.15, 2.45], "Cephalochordata: Amphioxus", "e", "muted"),
    { kind: "area", points: [[0.4, 1.4], [1.2, 1.75], [6.0, 1.6], [7.4, 1.35], [6.0, 1.1], [1.2, 0.95]], tone: "muted" },
    line([0.6, 1.37], [7.1, 1.36], "accent", 2),
    text([0.3, 0.45], "notochord head to tail, throughout life", "e", "accent", 2),
  ],
};

// ---- C05 Fishes and amphibians ---------------------------------------------------------------------------

/** Idea slide: Vertebrata split into jawless and jawed, down to fishes and amphibians, with where they live. */
export const vertebrateTree: Figure = {
  alt: "A tree: Vertebrata (backbone) splits into Agnathostomata (no jaws), which holds Cyclostomata, and Gnathostomata (jaws present), which holds Pisces and Tetrapoda; Tetrapoda includes Amphibia. Cyclostomata and Pisces live in water; Amphibia in water and on land",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.5] },
  elements: [
    box([5.0, 4.95], 4.6, "Vertebrata: backbone", "accent"),
    arrow([4.2, 4.65], [2.9, 3.9], "muted", 2),
    arrow([5.8, 4.65], [7.1, 3.9], "muted", 2),
    text([3.0, 4.35], "no jaws", "w", "muted", 2),
    text([7.0, 4.35], "jaws present", "e", "muted", 2),
    box([2.5, 3.6], 3.4, "Agnathostomata", "muted", 2),
    box([7.5, 3.6], 3.4, "Gnathostomata", "muted", 2),
    arrow([2.5, 3.3], [2.5, 2.7], "muted", 2),
    arrow([7.2, 3.3], [6.3, 2.7], "muted", 2),
    arrow([7.8, 3.3], [8.6, 2.7], "muted", 2),
    box([2.5, 2.4], 3.0, "Cyclostomata", "accent", 2),
    box([6.1, 2.4], 2.2, "Pisces", "accent", 2),
    box([8.7, 2.4], 2.2, "Tetrapoda", "muted", 2),
    arrow([8.7, 2.1], [8.7, 1.5], "muted", 2),
    box([8.7, 1.2], 2.2, "Amphibia", "accent", 2),
    text([2.5, 2.0], "water", "s", "good", 3),
    text([6.1, 2.0], "water", "s", "good", 3),
    text([8.6, 0.8], "water + land", "s", "good", 3),
  ],
};

/** Formal "Amphibia": skin, the three ways of breathing, and metamorphosis from tadpole to frog. */
export const amphibianLife: Figure = {
  alt: "Two notes: moist, glandular skin; breathes by skin, lungs and buccopharynx. Below, a cycle: eggs, then a tadpole (larva), which turns by metamorphosis into an adult frog, which lays eggs again",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.0] },
  elements: [
    box([5.0, 3.55], 6.0, "moist, glandular skin", "accent", 1),
    box([5.0, 2.8], 8.4, "breathes by skin, lungs, buccopharynx", "accent", 2),
    box([1.2, 1.45], 1.8, "eggs", "muted", 3),
    arrow([2.15, 1.45], [2.85, 1.45], "muted", 3),
    box([4.6, 1.45], 3.4, "tadpole (larva)", "muted", 3),
    arrow([6.35, 1.45], [7.25, 1.45], "good", 3),
    text([6.8, 1.85], "metamorphosis", "n", "good", 3),
    box([8.55, 1.45], 2.5, "adult frog", "muted", 3),
    line([8.55, 1.15], [8.55, 0.4], "muted", 3),
    line([8.55, 0.4], [1.2, 0.4], "muted", 3),
    arrow([1.2, 0.4], [1.2, 1.1], "muted", 3),
    text([5.0, 0.45], "lays eggs", "n", "muted", 3),
  ],
};

// ---- C06 Reptiles, birds and mammals ---------------------------------------------------------------------

/** Idea slide: the three classes, each with its two hallmarks. */
export const amnioteClasses: Figure = {
  alt: "Three columns: Reptilia, dry skin and scales; Aves, feathers and hollow bones; Mammalia, mammary glands, hair and pinna",
  axes: "none",
  view: { x: [0, 10], y: [0, 2.6] },
  elements: [
    ...([[1.7, "Reptilia", "dry skin", "scales", 1], [5.0, "Aves", "feathers", "hollow bones", 2], [8.3, "Mammalia", "mammary glands", "hair, pinna", 3]] as const).flatMap(
      ([x, name, a, b, step]): FigureElement[] => [
        box([x, 2.1], 3.1, name, "accent", step),
        text([x, 1.65], a, "s", "muted", step),
        text([x, 1.05], b, "s", "muted", step),
      ],
    ),
  ],
};

/** Formal "Reptiles and birds": what marks each class. */
export const reptileBird: Figure = {
  alt: "Two columns. Reptilia: epidermal scales; 3-chambered heart; crocodile nearly 4; tympanum, no pinna. Aves: feathers; beak without teeth; pneumatic bones; air sacs; scales on legs; nucleated RBCs",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.0] },
  elements: [
    box([2.55, 4.6], 4.6, "Reptilia", "accent"),
    box([2.55, 3.85], 4.6, "epidermal scales", "muted", 1, 0.55),
    box([2.55, 3.15], 4.6, "3-chambered heart", "muted", 1, 0.55),
    box([2.55, 2.45], 4.6, "crocodile: nearly 4", "muted", 1, 0.55),
    box([2.55, 1.75], 4.6, "tympanum, no pinna", "muted", 2, 0.55),
    box([7.45, 4.6], 4.6, "Aves", "accent", 3),
    box([7.45, 3.85], 4.6, "feathers", "muted", 3, 0.55),
    box([7.45, 3.15], 4.6, "beak without teeth", "muted", 3, 0.55),
    box([7.45, 2.45], 4.6, "pneumatic bones", "muted", 3, 0.55),
    box([7.45, 1.75], 4.6, "air sacs", "muted", 3, 0.55),
    box([7.45, 1.05], 4.6, "scales on legs", "muted", 3, 0.55),
    box([7.45, 0.35], 4.6, "nucleated RBCs", "muted", 3, 0.55),
  ],
};

/** Formal "Mammals": mammary glands give milk; hair and pinna; aquatic mammals. */
export const mammalHallmarks: Figure = {
  alt: "Under the title Mammalia: mammary glands, noted as modified sweat glands, lead by an arrow to milk for the young; below, hair and pinna (external ear); at the bottom, aquatic: dolphin, whale",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    box([5.0, 4.15], 3.0, "Mammalia", "good"),
    box([2.6, 3.2], 4.4, "mammary glands", "accent", 1),
    arrow([4.85, 3.2], [5.35, 3.2], "muted", 1),
    box([7.4, 3.2], 4.0, "milk for young", "muted", 1),
    text([2.6, 2.85], "modified sweat glands", "s", "muted", 1),
    box([2.6, 1.7], 4.4, "hair", "muted", 2),
    box([7.4, 1.7], 4.4, "pinna: external ear", "muted", 2),
    box([5.0, 0.6], 6.0, "aquatic: dolphin, whale", "good", 3),
  ],
};

/** Worked example: why a dolphin is a mammal. */
export const dolphinMammal: Figure = {
  alt: "A dolphin leads to two clues, feeds young on milk and breathes air with lungs, and both lead to Mammalia",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.4] },
  elements: [
    box([1.2, 1.8], 2.0, "dolphin", "accent"),
    arrow([2.25, 1.95], [2.65, 2.45], "muted", 1),
    box([5.0, 2.6], 4.6, "feeds young on milk", "muted", 1),
    arrow([2.25, 1.65], [2.65, 1.15], "muted", 2),
    box([5.0, 1.0], 4.6, "breathes air: lungs", "muted", 2),
    arrow([7.35, 2.45], [7.75, 1.95], "muted", 2),
    arrow([7.35, 1.15], [7.75, 1.65], "muted", 2),
    box([8.85, 1.8], 2.1, "Mammalia", "good", 2),
  ],
};
