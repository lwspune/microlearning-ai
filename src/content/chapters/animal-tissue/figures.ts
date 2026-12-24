import { BALBHARATI_XI_BIO, bookFigure, mark } from "../../../figures/book.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Animal Tissue. Tissue sections are the textbook's own pictures (Balbharati Std XI Biology,
 * chapter 10); flowcharts, tables and simple schematics are drawn here. Steps match the points of the slide
 * each figure sits on.
 */

type Tone = FigureElement["tone"];
const opt = (step?: number, tone?: Tone) => ({ ...(step && { step }), ...(tone && { tone }) });
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...opt(step, tone) });
/** An unlabelled filled rectangle centred at `at` (a box must carry a label). */
const rect = (at: Pt, w: number, h: number, step?: number, tone?: Tone): FigureElement => {
  const [x, y] = at;
  return { kind: "area", points: [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], ...opt(step, tone) };
};
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...opt(step, tone) });
const line = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "segment", from, to, ...opt(step, tone) });
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"] = "n", step?: number): FigureElement => ({ kind: "label", at, label, labelAt, tone: "muted", ...opt(step) });
/** A label in the default (main) colour. */
const tag = (at: Pt, label: string, labelAt: FigureElement["labelAt"] = "n", step?: number): FigureElement => ({ kind: "label", at, label, labelAt, ...opt(step) });
const fig = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });

const book = (o: { src: string; ratio: number; fig: string; alt: string; marks?: FigureElement[] }) =>
  bookFigure({ ...o, src: `/figures/animal-tissue/${o.src}.webp`, book: BALBHARATI_XI_BIO });

// ---- C01 Histology ------------------------------------------------------------------------------------------

/** Cells, tissues, organs, organ systems and the body, top to bottom (the book's flow on page 116). */
export function levels(alt: string, last: string, histologyStep?: number): Figure {
  const names = ["Cells", "Tissues", "Organs", "Organ systems", last];
  const els: FigureElement[] = names.flatMap((n, i) => {
    const y = 5.0 - i * 1.2;
    const b = box([2.6, y], 3.4, n, undefined, n === "Tissues" ? "accent" : "muted");
    return i < names.length - 1 ? [b, arrow([2.6, y - 0.32], [2.6, y - 0.88])] : [b];
  });
  if (histologyStep) els.push(arrow([4.55, 3.8], [4.35, 3.8], histologyStep, "bad"), text([4.6, 3.8], "studied by histology", "e", histologyStep));
  return fig(alt, [-0.5, 5.5], els);
}

export const histologyLevels = levels(
  "Five boxes top to bottom joined by arrows: cells, tissues, organs, organ systems, body; an arrow marks tissues as the level histology studies",
  "Body",
  1,
);

/** A tissue and the four basic tissues, each with organs that show it. */
export const fourTissues = fig(
  "A box 'Tissue' with arrows to four boxes: epithelial (skin, intestine lining), connective (dermis, bone), muscular (heart wall) and nervous (nerve cord)",
  [0.6, 4.6],
  [
    box([5, 4.1], 3.0, "Tissue", 1, "muted"),
    ...([
      [1.25, "Epithelial", "skin,", "intestine"],
      [3.75, "Connective", "dermis,", "bone"],
      [6.25, "Muscular", "heart", "wall"],
      [8.75, "Nervous", "nerve", "cord"],
    ] as const).flatMap(([x, name, a, b]) => [
      arrow([5, 3.78], [x, 2.58], 3),
      box([x, 2.25], 2.4, name, 3),
      text([x, 1.85], a, "s", 3),
      text([x, 1.4], b, "s", 3),
    ]),
  ],
);

/** Organ on the left, its tissue on the right; rows at the points of "Tissues in organs". */
export const organTissues = fig(
  "Five rows, each an organ part with an arrow to its tissue: intestine lining and skin epidermis to epithelial; heart wall to cardiac muscle; dermis to dense irregular connective; nerve cord to nervous",
  [0.1, 6.1],
  ([
    ["Intestine lining", "Epithelial", 1],
    ["Skin epidermis", "Epithelial", 1],
    ["Heart wall", "Cardiac muscle", 2],
    ["Dermis", "Dense irregular connective", 2],
    ["Nerve cord", "Nervous", 3],
  ] as const).flatMap(([organ, tissue, step], i) => {
    const y = 5.5 - i * 1.2;
    return [box([1.85, y], 3.6, organ, step, "muted"), arrow([3.7, y], [4.1, y], step), box([7.05, y], 5.8, tissue, step)];
  }),
);

export const cardiacMuscle = book({
  src: "cardiac",
  ratio: 0.979,
  fig: "Fig. 10.18",
  alt: "The textbook's cardiac muscle: striated fibres that branch and join, with a nucleus in each cell and dark junctions between adjacent cells",
  marks: [mark([6.93, 9.37], 2.26, 0.61, 2), mark([7.9, 4.055], 3.67, 1.26, 2)],
});

// ---- C02 Epithelium -----------------------------------------------------------------------------------------

export const squamous = book({
  src: "squamous",
  ratio: 1.896,
  fig: "Fig. 10.1",
  alt: "The textbook's squamous epithelium: a sheet of flat cells fitted like tiles, each with a nucleus, its apical surface on top and its basolateral surface on a basement membrane",
  marks: [mark([1.67, 4.78], 2.83, 0.51, 1), mark([8.89, 1.32], 2.06, 1.06, 1)],
});

export const columnar = book({
  src: "columnar",
  ratio: 1.986,
  fig: "Fig. 10.3",
  alt: "The textbook's simple columnar epithelium: tall absorptive cells with microvilli on top and goblet cells full of mucus, on a basement membrane over connective tissue",
  marks: [mark([9.05, 4.63], 1.78, 0.49, 1), mark([9.05, 3.69], 1.84, 1.02, 1)],
});

/** Exocrine glands (duct), endocrine glands (no duct, into blood), and the pancreas, which is both. */
export const glands = fig(
  "Three rows. Exocrine gland, arrow to a duct, arrow to a surface or cavity: salivary, sebaceous, mammary. Endocrine gland, arrow with no duct to blood: thyroid, pituitary, adrenal. Pancreas, with arrows to 'Duct: pancreatic juice' and 'Blood: insulin, glucagon'",
  [0, 6.1],
  [
    box([1.8, 5.6], 3.2, "Exocrine gland", 1),
    arrow([3.45, 5.6], [4.25, 5.6], 1),
    box([4.9, 5.6], 1.2, "Duct", 1, "good"),
    arrow([5.55, 5.6], [6.05, 5.6], 1),
    box([8.05, 5.6], 3.85, "Surface or cavity", 1, "muted"),
    text([5, 5.15], "salivary, sebaceous, mammary", "s", 1),
    box([1.8, 3.6], 3.4, "Endocrine gland", 2),
    arrow([3.55, 3.6], [6.05, 3.6], 2),
    text([4.85, 3.65], "no duct", "n", 2),
    box([8.05, 3.6], 3.85, "Blood", 2, "bad"),
    text([5, 3.15], "thyroid, pituitary, adrenal", "s", 2),
    box([1.8, 1.25], 2.6, "Pancreas", 3),
    arrow([3.15, 1.4], [4.55, 1.9], 3),
    arrow([3.15, 1.1], [4.55, 0.6], 3),
    box([7.3, 1.9], 5.35, "Duct: pancreatic juice", 3, "good"),
    box([7.3, 0.6], 5.35, "Blood: insulin, glucagon", 3, "bad"),
  ],
);

// ---- C03 Cell junctions -------------------------------------------------------------------------------------

export type Junction = "tight" | "adherens" | "desmosome" | "gap" | "hemidesmosome";

/**
 * Two epithelial cells on a basement membrane with the five junctions (after the book's Chart 10.8, whose
 * pictures carry no labels). Junctions listed in `steps` are drawn in colour and labelled at their step
 * (0 = from the start); the rest are drawn grey, unlabelled.
 */
export function junctions(alt: string, steps: Partial<Record<Junction, number>>): Figure {
  const on = (j: Junction) => j in steps;
  const tone = (j: Junction): Tone => (on(j) ? "accent" : "muted");
  const lab = (j: Junction, at: Pt, label: string, labelAt: FigureElement["labelAt"]): FigureElement[] =>
    on(j) ? [tag(at, label, labelAt, steps[j])] : [];
  const els: FigureElement[] = [
    { kind: "area", points: [[0.2, 1.2], [9.8, 1.2], [9.8, 1.6], [0.2, 1.6]], tone: "muted" },
    rect([2.6, 4.2], 4.4, 4.8, undefined, "muted"),
    rect([7.4, 4.2], 4.4, 4.8, undefined, "muted"),
    ...[0.8, 1.6, 2.4, 3.2, 4.0, 6.0, 6.8, 7.6, 8.4, 9.2].map((x): FigureElement => line([x, 6.6], [x, 6.95], undefined, "muted")),
    { kind: "ellipse", centre: [2.6, 2.75], rx: 0.5, ry: 0.3, tone: "muted" },
    { kind: "ellipse", centre: [7.4, 2.75], rx: 0.5, ry: 0.3, tone: "muted" },
    // tight junction: the membranes sealed by strands
    ...[6.25, 6.1, 5.95].map((y): FigureElement => line([4.7, y], [5.3, y], undefined, tone("tight"))),
    ...lab("tight", [4.5, 6.1], "Tight junction", "w"),
    // adherens junction: a belt
    rect([5, 5.3], 0.6, 0.2, undefined, tone("adherens")),
    ...lab("adherens", [5.5, 5.3], "Adherens junction", "e"),
    // desmosome: a plaque on each membrane, joined across the gap
    rect([4.62, 4.4], 0.18, 0.55, undefined, tone("desmosome")),
    rect([5.38, 4.4], 0.18, 0.55, undefined, tone("desmosome")),
    ...[4.55, 4.4, 4.25].map((y): FigureElement => line([4.71, y], [5.29, y], undefined, tone("desmosome"))),
    ...lab("desmosome", [4.35, 4.4], "Desmosome", "w"),
    // gap junction: channels across the gap
    ...[3.65, 3.45, 3.25].map((y): FigureElement => rect([5, y], 0.6, 0.12, undefined, tone("gap"))),
    ...lab("gap", [5.5, 3.45], "Gap junction", "e"),
    // hemidesmosome: a half plaque fixed to the basement membrane
    rect([2.6, 1.95], 1.0, 0.14, undefined, tone("hemidesmosome")),
    ...[2.25, 2.6, 2.95].map((x): FigureElement => line([x, 1.88], [x, 1.45], undefined, tone("hemidesmosome"))),
    ...lab("hemidesmosome", [2.6, 1.05], "Hemidesmosome", "s"),
    text([7.4, 1.05], "Basement membrane", "s"),
  ];
  return fig(alt, [0.3, 7.1], els);
}

export const junctionsAll = junctions(
  "Two epithelial cells side by side on a basement membrane. Between them, top to bottom: a tight junction sealing the membranes, an adherens junction belt, a desmosome with a plaque on each membrane, and gap junction channels; at the base, a hemidesmosome fixes a cell to the basement membrane",
  { tight: 3, adherens: 3, desmosome: 3, gap: 3, hemidesmosome: 3 },
);
export const junctionsSeal = junctions(
  "Two epithelial cells on a basement membrane, with the tight junction at the top, the gap junction channels and the adherens junction belt picked out between them; the desmosome and hemidesmosome are grey",
  { tight: 1, gap: 2, adherens: 3 },
);
export const junctionsAnchor = junctions(
  "Two epithelial cells on a basement membrane, with the desmosome (a plaque on each membrane, joined across the gap) and the hemidesmosome (a half plaque fixed to the basement membrane) picked out; the other junctions are grey",
  { desmosome: 1, hemidesmosome: 2 },
);

// ---- C04 Connective tissue proper ---------------------------------------------------------------------------

const KEY = new Set(["Areolar", "Adipose", "Tendon"]);
export const connectiveTree = fig(
  "A tree. Connective tissue branches to loose (areolar, adipose), dense (tendon, ligament), supporting (cartilage, bone) and fluid (blood, lymph)",
  [0.5, 5.4],
  [
    box([5, 4.9], 4.2, "Connective tissue", 1),
    ...([
      [1.3, 2.2, "Loose", "Areolar", "Adipose", 2, 2, 3],
      [3.9, 2.2, "Dense", "Tendon", "Ligament", 3, 3, 3],
      [6.5, 2.4, "Supporting", "Cartilage", "Bone", 0, 0, 0],
      [8.9, 1.8, "Fluid", "Blood", "Lymph", 0, 0, 0],
    ] as const).flatMap(([x, w, kind, a, b, s0, s1, s2]) => {
      const key = s0 > 0;
      return [
        arrow([5, 4.58], [x, 3.72], s0 || undefined),
        box([x, 3.4], w, kind, s0 || undefined, key ? "accent" : "muted"),
        arrow([x, 3.08], [x, 2.32], s0 || undefined, "muted"),
        box([x, 2.0], w, a, s1 || undefined, KEY.has(a) ? "good" : "muted"),
        box([x, 1.1], w, b, s2 || undefined, KEY.has(b) ? "good" : "muted"),
      ];
    }),
  ],
);

export const areolar = book({
  src: "areolar",
  ratio: 1.589,
  fig: "Fig. 10.9",
  alt: "The textbook's areolar tissue: a matrix crossed by bundles of collagen (white) fibres and yellow fibres, with a fibroblast, a macrophage and mast cells",
  marks: [
    mark([6.83, 6.08], 1.39, 0.51, 1),
    mark([3.98, 0.7], 2.96, 1.01, 1),
    mark([6.74, 0.7], 1.42, 1.01, 1),
    mark([1.16, 4.08], 2.0, 0.51, 2),
    mark([8.76, 1.03], 1.72, 0.51, 2),
    mark([4.02, 6.04], 2.46, 0.51, 3),
  ],
});

export const areolarMacrophage = book({
  src: "areolar",
  ratio: 1.589,
  fig: "Fig. 10.9",
  alt: "The textbook's areolar tissue, with its macrophage marked among the fibres, fibroblast and mast cells",
  marks: [mark([4.02, 6.04], 2.46, 0.51, 2)],
});

export const adipose = book({
  src: "adipose",
  ratio: 1.423,
  fig: "Fig. 10.10",
  alt: "The textbook's adipose tissue: rounded adipose cells, each filled by a fat globule with the nucleus pushed to the edge, and little matrix with fine white fibres, yellow fibres and a blood vessel between them",
  marks: [mark([7.79, 1.02], 2.34, 0.49, 1), mark([8.32, 3.79], 2.15, 0.49, 1)],
});

// ---- C05 Cartilage and bone ---------------------------------------------------------------------------------

export const cartilageVsBone = fig(
  "A table with columns cartilage and bone. Nature: firm, flexible; hard, rigid. Matrix: chondrin; ossein. Cells: chondrocytes; osteocytes. Sheath: perichondrium; periosteum",
  [0.2, 6.1],
  [
    box([4.9, 5.6], 3.4, "Cartilage"),
    box([8.3, 5.6], 3.2, "Bone"),
    ...([
      ["Nature", "Firm, flexible", "Hard, rigid", 0],
      ["Matrix", "Chondrin", "Ossein", 0],
      ["Cells", "Chondrocytes", "Osteocytes", 0],
      ["Sheath", "Perichondrium", "Periosteum", 3],
    ] as const).flatMap(([row, c, b, s], i) => {
      const y = 4.4 - i * 1.15;
      return [box([1.6, y], 2.6, row, s || undefined, "muted"), box([4.9, y], 3.4, c, s || 1, "good"), box([8.3, y], 3.2, b, s || 2, "bad")];
    }),
  ],
);

export const elasticCartilage = book({
  src: "elastic",
  ratio: 1.388,
  fig: "Fig. 10.13",
  alt: "The textbook's elastic cartilage: chondrocytes in lacunae scattered in a matrix with elastic fibres, bounded above and below by the perichondrium",
  marks: [
    mark([7.95, 4.6], 1.5, 0.55, 1),
    mark([7.88, 3.1], 1.64, 0.55, 1),
    mark([8.35, 1.65], 2.69, 0.55, 1),
    mark([8.17, 0.55], 2.44, 0.55, 3),
    mark([8.37, 6.32], 3.07, 0.55, 3),
  ],
});

export const bone = book({
  src: "bone",
  ratio: 0.732,
  fig: "Fig. 10.15",
  alt: "The textbook's bone: a block of compact bone wrapped in periosteum, built of osteons with central canals and lamellae, spongy bone trabeculae at one corner, and enlarged views of an osteon and an osteocyte in its lacuna with canaliculi",
  marks: [mark([1.16, 5.91], 1.94, 0.48, 2), mark([8.585, 0.91], 2.53, 1.0, 3)],
});

export const hyalineCartilage = book({
  src: "hyaline",
  ratio: 1.581,
  fig: "Fig. 10.12",
  alt: "The textbook's hyaline cartilage: the perichondrium on top, chondroblasts beneath it, and chondrocytes in lacunae in the matrix below",
  marks: [mark([8.37, 5.52], 3.08, 0.55, 1)],
});

// ---- C06 Nervous tissue -------------------------------------------------------------------------------------

/** The route of an impulse: sense organ, afferent neuron, interneuron, efferent neuron, effector. */
export const neuronRoute = fig(
  "Five boxes top to bottom joined by arrows: sense organ, afferent neuron (carries to the CNS), interneuron in the CNS (processes), efferent neuron (carries to the effector), effector such as a muscle",
  [0, 6.6],
  [
    ...([
      ["Sense organ", "", "muted"],
      ["Afferent neuron", "carries to CNS", "accent"],
      ["Interneuron (CNS)", "processes", "good"],
      ["Efferent neuron", "carries to effector", "accent"],
      ["Effector (muscle)", "", "muted"],
    ] as const).flatMap(([name, role, tone], i) => {
      const y = 6.0 - i * 1.4;
      const els: FigureElement[] = [box([3.0, y], 3.9, name, undefined, tone)];
      if (role) els.push(text([5.2, y], role, "e"));
      if (i < 4) els.push(arrow([3.0, y - 0.32], [3.0, y - 1.08]));
      return els;
    }),
  ],
);

export const multipolarNeuron = book({
  src: "neuron",
  ratio: 0.609,
  fig: "Fig. 10.19",
  alt: "The textbook's multipolar neuron: a star-shaped cell body with neuroplasm and a nucleus, branched dendrons ending in dendrites, and one long axon wrapped by Schwann cells with nodes of Ranvier, ending in a telodendron",
  marks: [
    mark([2.61, 14.03], 2.23, 0.6, 1),
    mark([8.39, 12.48], 2.78, 0.6, 1),
    mark([8.77, 13.23], 2.01, 0.6, 2),
    mark([7.01, 15.44], 2.22, 0.6, 2),
    mark([7.06, 9.89], 1.32, 0.6, 2),
    mark([8.19, 4.05], 2.83, 0.6, 3),
  ],
});

/** A stretch of myelinated axon: myelin sheath segments inside the neurilemma, nodes of Ranvier between. */
export const myelinatedAxon = fig(
  "A long axon running across, wrapped in three segments of myelin sheath, each inside the neurilemma of a Schwann cell with its nucleus; bare gaps between the segments are nodes of Ranvier",
  [0.2, 3.7],
  [
    ...[1.6, 4.4, 7.2].flatMap((x): FigureElement[] => [
      rect([x, 2.0], 2.5, 1.05, 1, "muted"),
      rect([x, 2.0], 2.3, 0.75, 1, "good"),
    ]),
    { kind: "ellipse", centre: [7.2, 2.58], rx: 0.35, ry: 0.12, tone: "muted", step: 1 },
    line([0.2, 2.0], [9.8, 2.0], undefined, "accent"),
    text([9.3, 2.1], "Axon", "n"),
    line([4.0, 2.4], [4.0, 2.75], 1, "muted"),
    tag([4.0, 2.8], "Myelin sheath", "n", 1),
    line([7.2, 2.7], [7.2, 2.95], 1, "muted"),
    tag([7.2, 3.0], "Schwann cell", "n", 1),
    line([1.6, 1.47], [1.6, 1.15], 1, "muted"),
    tag([1.6, 1.1], "Neurilemma", "s", 1),
    line([5.8, 1.85], [5.8, 1.15], 2, "bad"),
    tag([5.8, 1.1], "Node of Ranvier", "s", 2),
  ],
);

// ---- C07 Muscular tissue ------------------------------------------------------------------------------------

export const muscleTable = fig(
  "A table with columns smooth, skeletal and cardiac. Shape: spindle; long; branched. Striated: no; yes; yes. Voluntary: no; yes; no. Found in: viscera; on bones; heart",
  [0.2, 6.1],
  [
    ...([
      [3.65, "Smooth"],
      [6.3, "Skeletal"],
      [8.95, "Cardiac"],
    ] as const).map(([x, n]) => box([x, 5.6], 2.4, n)),
    ...([
      ["Shape", "Spindle", "Long", "Branched"],
      ["Striated", "No", "Yes", "Yes"],
      ["Voluntary", "No", "Yes", "No"],
      ["Found in", "Viscera", "On bones", "Heart"],
    ] as const).flatMap(([row, a, b, c], i) => {
      const y = 4.4 - i * 1.15;
      return [box([1.2, y], 2.3, row, undefined, "muted"), box([3.65, y], 2.4, a, undefined, "good"), box([6.3, y], 2.4, b, undefined, "bad"), box([8.95, y], 2.4, c, undefined, "good")];
    }),
  ],
);

/** The book's smooth muscle (Fig. 10.17) beside its skeletal muscle (top of Fig. 10.16), each half the width. */
const SM = 5 / 0.86; // smooth: height when 5 wide
const SK = 5 / 0.868; // skeletal
export const smoothAndSkeletal: Figure = {
  alt: "The textbook's smooth muscle on the left: spindle-shaped cells, each with one central nucleus, myofibrils and sarcoplasm inside a plasma membrane. Its skeletal muscle on the right: long striated fibres with nuclei at the edge",
  axes: "none",
  view: { x: [0, 10], y: [0, Math.round(SM * 1000) / 1000] },
  credit: { text: `${BALBHARATI_XI_BIO}, Figs. 10.17 and 10.16`, from: "textbook" },
  elements: [
    { kind: "image", src: "/figures/animal-tissue/smooth.webp", at: [0, SM], w: 5, h: SM },
    { kind: "image", src: "/figures/animal-tissue/skeletal.webp", at: [5, SM], w: 5, h: SK },
    mark([3.5, 3.255], 1.06, 0.33, 1),
    mark([9.07, 4.86 + SM - SK], 1.6, 0.43, 3),
    mark([9.255, 2.025 + SM - SK], 1.36, 0.43, 3),
  ],
};

// ---- C08 The frog -------------------------------------------------------------------------------------------

export const frogLevels = levels("Five boxes top to bottom joined by arrows: cells, tissues, organs, organ systems, frog", "Frog");

export const frogBreathing = fig(
  "Four rows, each a situation with an arrow to what the frog breathes through: in water, skin only; on land, skin, buccal cavity and lungs; aestivation, skin; hibernation, skin",
  [0.4, 5.2],
  ([
    ["In water", "Skin only (cutaneous)", 3],
    ["On land", "Skin, buccal cavity, lungs", 4],
    ["Aestivation", "Skin", 5],
    ["Hibernation", "Skin", 5],
  ] as const).flatMap(([when, how, step], i) => {
    const y = 4.6 - i * 1.15;
    return [box([1.6, y], 3.0, when, step, "muted"), arrow([3.15, y], [3.75, y], step), box([6.85, y], 6.1, how, step, "good")];
  }),
);

export const frogHeart = fig(
  "Boxes joined by arrows: vena cava to sinus venosus to right atrium; left atrium, from the lungs; both atria to the single ventricle, which opens into the conus arteriosus",
  [0.4, 6.7],
  [
    box([2.2, 6.2], 3.0, "Vena cava", 3, "muted"),
    arrow([2.2, 5.88], [2.2, 5.22], 3),
    box([2.2, 4.9], 3.2, "Sinus venosus", 3, "good"),
    arrow([2.2, 4.58], [2.2, 3.92], 3),
    box([2.2, 3.6], 3.0, "Right atrium", 2),
    box([7.8, 3.6], 3.0, "Left atrium", 2),
    text([7.8, 3.95], "from lungs", "n", 2),
    arrow([3.2, 3.28], [4.2, 2.52], 2),
    arrow([6.8, 3.28], [5.8, 2.52], 2),
    box([5.0, 2.2], 2.8, "Ventricle", 2, "bad"),
    arrow([5.0, 1.88], [5.0, 1.22], 4),
    box([5.0, 0.9], 3.8, "Conus arteriosus", 4, "good"),
  ],
);

export const frogWastesBrain = fig(
  "Top: kidneys, arrow to ureters, arrow to cloaca, with the urinary bladder joined to the cloaca. Below: fore-brain, mid-brain (optic lobes) and hind-brain (cerebellum, medulla oblongata)",
  [0.1, 5.1],
  [
    box([1.2, 4.6], 2.0, "Kidneys", 1),
    arrow([2.25, 4.6], [2.95, 4.6], 1),
    box([4.0, 4.6], 2.0, "Ureters", 1),
    arrow([5.05, 4.6], [5.75, 4.6], 1),
    box([6.8, 4.6], 2.0, "Cloaca", 1, "good"),
    line([6.8, 4.28], [6.8, 3.82], 1),
    box([6.8, 3.5], 3.4, "Urinary bladder", 1, "muted"),
    box([2.0, 2.4], 2.8, "Fore-brain", 4),
    box([2.0, 1.45], 2.8, "Mid-brain", 4),
    text([3.55, 1.45], "optic lobes", "e", 4),
    box([2.0, 0.5], 2.8, "Hind-brain", 4),
    text([3.55, 0.5], "cerebellum, medulla oblongata", "e", 4),
  ],
);

export const frogLifeCycle = fig(
  "A cycle: adult frog, arrow (external fertilisation) to eggs, 2500 to 3000 at a time; eggs hatch into a tadpole; the tadpole changes into the adult by metamorphosis",
  [0.3, 4.5],
  [
    box([5.0, 4.0], 2.8, "Adult frog"),
    box([1.9, 1.4], 2.4, "Eggs", undefined, "good"),
    box([7.6, 1.4], 2.4, "Tadpole", undefined, "good"),
    arrow([3.8, 3.65], [2.3, 1.75], 1, "bad"),
    text([2.85, 3.0], "external", "w", 1),
    text([2.85, 2.5], "fertilisation", "w", 1),
    text([1.9, 1.0], "2500 to 3000 eggs", "s", 2),
    arrow([3.15, 1.4], [6.35, 1.4], 3),
    text([4.75, 1.45], "hatch", "n", 3),
    arrow([7.4, 1.75], [6.0, 3.65], 3),
    text([6.95, 2.7], "metamorphosis", "e", 3),
  ],
);
