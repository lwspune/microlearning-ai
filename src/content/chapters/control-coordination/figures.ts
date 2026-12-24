import { BALBHARATI_XII_BIO, bookFigure, mark } from "../../../figures/book.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Control and Coordination: the textbook's pictures for anatomy (neuroglia, synapse, brain,
 * ear, glands), and our own drawings for flows, trees and comparison tables. Steps match the points of the
 * slide each figure sits on.
 */

type Tone = FigureElement["tone"];
const H = 0.6;
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone): FigureElement => ({
  kind: "box",
  at,
  w,
  h: H,
  label,
  ...(step && { step }),
  ...(tone && { tone }),
});
const arrow = (from: Pt, to: Pt, step?: number): FigureElement => ({ kind: "vector", from, to, ...(step && { step }) });
const line = (from: Pt, to: Pt, step?: number): FigureElement => ({ kind: "segment", from, to, ...(step && { step }) });
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"] = "n", step?: number): FigureElement => ({
  kind: "label",
  at,
  label,
  labelAt,
  tone: "muted",
  ...(step && { step }),
});
/** A red frame around a row of our own table, shown from `step`. */
const frame = (at: Pt, w: number, step: number): FigureElement => ({ kind: "box", at, w, h: H + 0.2, tone: "bad", step });
const own = (alt: string, height: number, elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y: [0, height] }, elements });
const fig = (src: string, ratio: number, n: string, alt: string, marks: FigureElement[] = []): Figure =>
  bookFigure({ src: `/figures/control-coordination/${src}.webp`, ratio, book: BALBHARATI_XII_BIO, fig: n, alt, marks });

// ---- C01 Neurons and glial cells -----------------------------------------------------------------------

/** A multipolar neuron (the book has no figure of one): dendrons, cyton, a myelinated axon, end bulbs. */
export const neuron = own(
  "A neuron drawn left to right: branched dendrons around a round cyton with a nucleus, a long axon wrapped in myelin sheath segments with gaps (nodes of Ranvier) between them, and end bulbs at its branched tip; an arrow below runs from the dendrons to the end bulbs",
  4.2,
  [
    { kind: "circle", centre: [2.0, 2.4], r: 0.6, step: 1 },
    { kind: "circle", centre: [2.0, 2.4], r: 0.2, tone: "muted", step: 1 },
    line([1.55, 2.8], [0.9, 3.4], 1),
    line([0.9, 3.4], [0.4, 3.5], 1),
    line([0.9, 3.4], [0.8, 3.9], 1),
    line([1.4, 2.4], [0.4, 2.45], 1),
    line([1.55, 2.0], [0.9, 1.45], 1),
    line([0.9, 1.45], [0.4, 1.5], 1),
    line([2.1, 3.0], [2.2, 3.7], 1),
    line([2.6, 2.4], [9.0, 2.4], 1),
    line([9.0, 2.4], [9.6, 2.9], 1),
    line([9.0, 2.4], [9.65, 2.4], 1),
    line([9.0, 2.4], [9.6, 1.9], 1),
    { kind: "circle", centre: [9.6, 2.9], r: 0.1, step: 1 },
    { kind: "circle", centre: [9.7, 2.4], r: 0.1, step: 1 },
    { kind: "circle", centre: [9.6, 1.9], r: 0.1, step: 1 },
    text([0.6, 3.95], "Dendrons", "e", 1),
    text([2.0, 1.75], "Cyton", "s", 1),
    text([3.0, 2.6], "Axon", "n", 1),
    text([9.4, 1.7], "End bulbs", "s", 1),
    ...[4.0, 5.2, 6.4, 7.6].map((x): FigureElement => ({ kind: "box", at: [x, 2.4], w: 1.0, h: 0.4, tone: "muted", step: 3 })),
    text([5.2, 2.65], "Myelin sheath", "n", 3),
    text([5.8, 2.15], "Node of Ranvier", "s", 3),
    arrow([0.6, 0.45], [9.4, 0.45], 2),
    text([5.0, 0.6], "Impulse: dendrons → cyton → axon", "n", 2),
  ],
);

export const glialCells = fig(
  "glial-cells",
  1.495,
  "Fig. 9.3",
  "The textbook's six neuroglial cells: ependymal cells, oligodendrocytes and satellite cells in the top row; astrocytes, microglia and a Schwann cell in the bottom row",
  [mark([8.40, 0.19], 1.35, 0.23, 1), mark([8.52, 3.46], 1.26, 0.23, 1), mark([4.82, 3.46], 1.65, 0.23, 2), mark([1.37, 0.19], 0.99, 0.23, 2), mark([4.77, 0.19], 0.93, 0.23, 2)],
);

export const spinalNerve = fig(
  "spinal-nerve",
  1.453,
  "Fig. 9.14",
  "The textbook's formation of a spinal nerve: the spinal cord with grey and white matter, the dorsal root with its dorsal root ganglion and the ventral root joining into the spinal nerve, which branches into rami dorsalis, ventralis and communicans to a sympathetic ganglion",
  [mark([8.02, 6.05], 3.72, 0.43, 1), mark([7.99, 5.25], 2.19, 0.43, 3)],
);

// ---- C02 Nerve impulse and synapse ---------------------------------------------------------------------

export const polarisation = fig(
  "polarisation",
  0.987,
  "Fig. 9.6",
  "The textbook's three views of an axon: a resting polarised axon with high Na+ outside and high K+ inside; then, after a stimulus, a depolarised patch; then a depolarised patch moving on with a re-polarised patch behind it",
  [mark([1.06, 6.735], 1.57, 0.74, 1), mark([6.93, 4.98], 1.78, 0.35, 2)],
);

/** The impulse as a cycle: resting, depolarization, repolarization (after the book's Chart 9.7). */
export const impulseCycle = own(
  "Three boxes, top to bottom: at rest Na+ is outside and K+ inside; after a stimulus Na+ rushes in, depolarization; K+ moves out, repolarization; an arrow loops from the last box back to the first",
  5,
  [
    box([4.6, 4.3], 7.4, "At rest: Na⁺ outside, K⁺ inside", 1),
    arrow([4.6, 3.95], [4.6, 3.25], 2),
    text([4.8, 3.6], "stimulus", "e", 2),
    box([4.6, 2.9], 7.4, "Na⁺ rushes in: depolarization", 2, "bad"),
    arrow([4.6, 2.55], [4.6, 1.85], 3),
    box([4.6, 1.5], 7.4, "K⁺ moves out: repolarization", 3, "good"),
    line([8.3, 1.5], [9.5, 1.5], 3),
    line([9.5, 1.5], [9.5, 4.3], 3),
    arrow([9.5, 4.3], [8.35, 4.3], 3),
  ],
);

export const synapse = fig(
  "synapse",
  1.528,
  "Fig. 9.5",
  "The textbook's synapse: a nerve impulse reaches the synaptic end bulb of the presynaptic neuron, Ca2+ enters through voltage-gated channels, synaptic vesicles release neurotransmitter into the synaptic cleft, and it opens ligand-gated channels on the postsynaptic neuron",
  [mark([7.92, 4.17], 1.94, 0.56, 1), mark([8.41, 3.105], 0.97, 0.56, 2), mark([5.50, 2.44], 1.81, 0.25, 2), mark([0.97, 1.555], 1.81, 0.56, 3)],
);

// ---- C03 Nervous systems in animals --------------------------------------------------------------------

export const nervousSystems = bookFigure({
  src: "/figures/control-coordination/nervous-systems.webp",
  ratio: 1.899,
  book: BALBHARATI_XII_BIO,
  fig: "Figs. 9.1, 9.2",
  alt: "The textbook's Hydra with a nerve net spread through its body and tentacles, beside the flatworm Planaria with an eyespot, a brain and two nerve cords joined by transverse nerves like a ladder",
  marks: [mark([3.256, 1.096], 1.214, 0.296, 2), mark([6.845, 4.303], 0.633, 0.249, 3), mark([7.094, 3.513], 1.283, 0.249, 3)],
});

export const simpleToComplex = own(
  "Three boxes, top to bottom, joined by arrows: Hydra, a nerve net with no centre; Planaria, a brain and a ladder of nerve cords; earthworm, a ganglionated ventral nerve chain",
  3.9,
  [
    box([5, 3.4], 7.4, "Hydra: nerve net, no centre", 1),
    arrow([5, 3.08], [5, 2.52], 2),
    box([5, 2.2], 7.4, "Planaria: brain, ladder of cords", 2),
    arrow([5, 1.88], [5, 1.32], 3),
    box([5, 1.0], 8.6, "Earthworm: ganglionated nerve chain", 3),
  ],
);

export const humanNervousSystem = own(
  "A tree: the nervous system splits into the CNS (brain and spinal cord) and the PNS (cranial nerves, spinal nerves and the autonomic system)",
  4.1,
  [
    box([5, 3.6], 3.8, "Nervous system"),
    line([4.0, 3.3], [2.2, 2.7], 1),
    box([2.2, 2.4], 1.8, "CNS", 1),
    line([2.0, 2.1], [0.9, 1.3], 1),
    line([2.4, 2.1], [3.1, 1.3], 1),
    box([0.9, 1.0], 1.5, "Brain", 1),
    box([3.1, 1.0], 2.7, "Spinal cord", 1),
    line([6.0, 3.3], [7.0, 2.7], 2),
    box([7.0, 2.4], 1.8, "PNS", 2),
    line([6.8, 2.1], [5.35, 1.3], 2),
    line([7.0, 2.1], [6.95, 1.3], 2),
    box([5.35, 1.0], 1.7, "Cranial", 2),
    box([6.95, 1.0], 1.5, "Spinal", 2),
    text([6.15, 0.65], "nerves", "s", 2),
    line([7.2, 2.1], [8.85, 1.3], 3),
    box([8.85, 1.0], 2.2, "Autonomic", 3, "good"),
  ],
);

// ---- C04 The human brain -------------------------------------------------------------------------------

/** The brain's coverings as bands, outside to inside (book: dura, subdural space, arachnoid, subarachnoid space with CSF, pia). */
export const brainCoverings = own(
  "Bands from outside to inside: cranium, dura mater, arachnoid, subarachnoid space with CSF, pia mater, and the brain split into forebrain, midbrain and hindbrain",
  4.4,
  [
    box([5, 4.0], 9.6, "Cranium (skull)", undefined, "muted"),
    box([5, 3.35], 9.6, "Dura mater (outer)", 1),
    box([5, 2.7], 9.6, "Arachnoid (middle)", 1),
    box([5, 2.05], 9.6, "Subarachnoid space: CSF", 2, "good"),
    box([5, 1.4], 9.6, "Pia mater (inner)", 1),
    box([1.8, 0.5], 3.2, "Forebrain", 3),
    box([5, 0.5], 3.0, "Midbrain", 3),
    box([8.2, 0.5], 3.2, "Hindbrain", 3),
  ],
);

export const ventricles = fig(
  "ventricles",
  1.931,
  "Fig. 9.10",
  "The textbook's ventricles of the brain in coronal and sagittal planes: two lateral ventricles join the third ventricle through the interventricular foramen; the cerebral aqueduct leads to the fourth ventricle and on to the central canal",
  [mark([4.67, 4.91], 2.31, 0.31, 2), mark([4.50, 2.52], 1.18, 0.69, 2), mark([4.54, 0.95], 2.10, 0.31, 2)],
);

export const brainSection = fig(
  "brain-section",
  2.564,
  "Fig. 9.9",
  "The textbook's sagittal section of the brain: cerebrum, corpus callosum, lateral ventricle, thalamus, hypothalamus and pituitary gland; the brain stem of midbrain, pons varolii and medulla oblongata above the spinal cord; and the cerebellum with its arbor vitae, choroid plexus and pineal gland",
  [mark([1.20, 2.59], 1.49, 0.22, 1), mark([7.41, 3.31], 0.97, 0.22, 1), mark([1.51, 1.65], 1.31, 0.22, 1), mark([2.37, 1.08], 0.96, 0.22, 2), mark([7.64, 0.93], 1.09, 0.22, 3), mark([2.21, 0.53], 1.76, 0.22, 3)],
);

// ---- C05 Cranial nerves and reflexes -------------------------------------------------------------------

export const pnsNerves = own(
  "A tree: the peripheral nervous system has 12 pairs of cranial nerves, which are sensory, motor or mixed, and 31 pairs of spinal nerves, which are all mixed",
  4.1,
  [
    box([5, 3.6], 6.2, "Peripheral nervous system"),
    line([4.0, 3.3], [2.6, 2.7], 1),
    line([6.0, 3.3], [7.4, 2.7], 1),
    box([2.6, 2.4], 3.9, "12 pairs cranial", 1),
    box([7.4, 2.4], 3.9, "31 pairs spinal", 1),
    line([2.2, 2.1], [1.1, 1.3], 2),
    line([2.6, 2.1], [2.85, 1.3], 2),
    line([3.0, 2.1], [4.4, 1.3], 2),
    box([1.1, 1.0], 1.8, "Sensory", 2),
    box([2.85, 1.0], 1.5, "Motor", 2),
    box([4.4, 1.0], 1.4, "Mixed", 2),
    line([7.4, 2.1], [7.4, 1.3], 2),
    box([7.4, 1.0], 2.4, "All mixed", 2),
  ],
);

export const cranialNerveTypes = own(
  "Three columns of cranial nerves: sensory I olfactory, II optic and VIII auditory; motor III, IV, VI, XI and XII; mixed V, VII, IX and X",
  3.9,
  [
    text([1.7, 3.3], "Sensory", "n", 1),
    box([1.7, 2.9], 3.1, "I Olfactory", 1),
    box([1.7, 2.1], 3.1, "II Optic", 1),
    box([1.7, 1.3], 3.1, "VIII Auditory", 1),
    text([5.0, 3.3], "Motor", "n", 2),
    box([5.0, 2.9], 3.1, "III, IV, VI", 2),
    box([5.0, 2.1], 3.1, "XI, XII", 2),
    text([8.3, 3.3], "Mixed", "n", 3),
    box([8.3, 2.9], 3.1, "V, VII", 3),
    box([8.3, 2.1], 3.1, "IX, X", 3),
  ],
);

export const reflexArc = own(
  "A reflex arc: receptor, arrow to sensory neuron, arrow to the spinal cord, arrow to motor neuron, arrow to effector; below, two boxes: unconditioned reflexes are inborn, conditioned reflexes are learnt",
  4.0,
  [
    box([1.4, 3.4], 2.4, "Receptor", 1),
    arrow([2.6, 3.4], [3.3, 3.4], 1),
    box([5.0, 3.4], 3.4, "Sensory neuron", 1),
    line([6.7, 3.4], [8.3, 3.4], 1),
    arrow([8.3, 3.4], [8.3, 2.85], 1),
    box([8.3, 2.5], 2.8, "Spinal cord", 1, "good"),
    line([8.3, 2.2], [8.3, 1.6], 1),
    arrow([8.3, 1.6], [6.75, 1.6], 1),
    box([5.0, 1.6], 3.4, "Motor neuron", 1),
    arrow([3.3, 1.6], [2.65, 1.6], 1),
    box([1.4, 1.6], 2.4, "Effector", 1),
    box([2.6, 0.5], 4.9, "Unconditioned: inborn", 2, "muted"),
    box([7.55, 0.5], 4.7, "Conditioned: learnt", 3, "muted"),
  ],
);

// ---- C06 The autonomic nervous system ------------------------------------------------------------------

/** After the book's Table 9.17. */
export const ansTable = own(
  "A table of organs against the two systems: heart beat, sympathetic increases, parasympathetic decreases; pupil of eye, dilates and constricts; urinary bladder, relaxes and contracts; peristalsis, retards and accelerates",
  4.4,
  [
    text([5.15, 3.75], "Sympathetic", "n", 2),
    text([8.35, 3.75], "Parasympathetic", "n", 2),
    ...(
      [
        ["Heart beat", "Increases", "Decreases"],
        ["Pupil of eye", "Dilates", "Constricts"],
        ["Urinary bladder", "Relaxes", "Contracts"],
        ["Peristalsis", "Retards", "Accelerates"],
      ] as const
    ).flatMap(([organ, sym, para], i): FigureElement[] => {
      const y = 3.2 - 0.8 * i;
      return [text([0.0, y], organ, "e", 1), box([5.15, y], 3.0, sym, 2, "bad"), box([8.35, y], 3.0, para, 2, "good")];
    }),
  ],
);

export const ansSympathetic = fig(
  "ans-sympathetic",
  1.033,
  "Fig. 9.16",
  "The textbook's sympathetic nervous system: the chain of sympathetic ganglia beside the spinal cord sends nerves that dilate the pupil, inhibit saliva, accelerate the heartbeat, dilate the bronchi, inhibit peristalsis, stimulate the adrenal glands and inhibit bladder contraction",
  [mark([5.37, 6.71], 3.23, 0.36, 1), mark([6.37, 1.09], 6.16, 0.8, 2)],
);

export const ansParasympathetic = fig(
  "ans-parasympathetic",
  0.986,
  "Fig. 9.16",
  "The textbook's parasympathetic nervous system: cranial nerves III, VII, IX and X from the brain and the sacral nerves constrict the pupil, stimulate saliva, slow the heartbeat, constrict the bronchi, stimulate peristalsis and digestive juices, and contract the bladder wall",
  [mark([3.46, 6.845], 1.52, 0.83, 1), mark([2.64, 1.15], 4.11, 1.28, 2)],
);

// ---- C07 Sense organs and nervous disorders ------------------------------------------------------------

/** After the book's Chart 9.18 (four of its receptors). */
export const receptorTable = own(
  "A table of receptors: phonoreceptors in the internal ear for sound; photoreceptors in the retina for light; gustatoreceptors in taste buds for taste; olfactory receptors in the nose for smell",
  4.4,
  [
    text([2.3, 3.75], "Receptor", "n", 1),
    text([6.1, 3.75], "Location", "n", 1),
    text([8.8, 3.75], "Stimulus", "n", 1),
    ...(
      [
        ["Phonoreceptors", "Internal ear", "Sound"],
        ["Photoreceptors", "Retina of eye", "Light"],
        ["Gustatoreceptors", "Taste buds", "Taste"],
        ["Olfactory receptors", "Nose", "Smell"],
      ] as const
    ).flatMap(([r, where, what], i): FigureElement[] => {
      const y = 3.2 - 0.8 * i;
      return [box([2.3, y], 4.3, r, 1), box([6.1, y], 3.1, where, 1, "muted"), box([8.8, y], 2.2, what, 1, "muted")];
    }),
    frame([5.0, 3.2], 9.9, 2),
    frame([5.0, 1.6], 9.9, 2),
  ],
);

export const humanEar = fig(
  "human-ear",
  1.782,
  "Fig. 9.21",
  "The textbook's human ear: auricle and auditory canal to the eardrum; the ossicles malleus, incus and stapes in the tympanic cavity; the semicircular ducts, cochlea and their nerves in the inner ear; and the auditory tube",
  [mark([4.33, 3.94], 0.92, 0.26, 1), mark([4.51, 4.46], 0.63, 0.26, 1), mark([4.58, 4.98], 0.76, 0.26, 1)],
);

export const disorders = own(
  "Two columns: Parkinson's disease, dopamine neurons die, tremors and stiffness; Alzheimer's disease, the commonest dementia, memory fades; a box across the bottom says both increase with age",
  3.4,
  [
    box([2.5, 2.9], 4.8, "Parkinson's", 1, "bad"),
    box([2.5, 2.1], 4.8, "Dopamine neurons die", 1, "muted"),
    box([2.5, 1.3], 4.8, "Tremors, stiffness", 1, "muted"),
    box([7.5, 2.9], 4.8, "Alzheimer's", 2, "bad"),
    box([7.5, 2.1], 4.8, "Commonest dementia", 2, "muted"),
    box([7.5, 1.3], 4.8, "Memory fades", 2, "muted"),
    box([5.0, 0.4], 9.8, "Both increase with age", 3),
  ],
);

// ---- C08 Hormones and how they act ---------------------------------------------------------------------

export const hormoneVsPheromone = own(
  "Two rows: a ductless gland sends a hormone through the blood to a target cell that has receptors; an animal releases a pheromone outside its body that changes the behaviour of others",
  3.6,
  [
    box([1.8, 2.7], 3.4, "Ductless gland", 1),
    arrow([3.5, 2.7], [6.15, 2.7], 1),
    text([4.85, 2.8], "hormone", "n", 1),
    text([4.85, 2.6], "in blood", "s", 1),
    box([7.95, 2.7], 3.5, "Target cell", 2, "good"),
    text([7.95, 2.3], "has receptors", "s", 2),
    box([1.5, 0.6], 2.2, "Animal", 3),
    arrow([2.6, 0.6], [5.8, 0.6], 3),
    text([4.2, 0.7], "pheromone", "n", 3),
    box([7.85, 0.6], 4.1, "Others' behaviour", 3, "bad"),
  ],
);

export const surfaceReceptor = fig(
  "hormone-surface-receptor",
  1.361,
  "Fig. 9.23",
  "The textbook's protein hormone action: a hormone such as FSH binds a receptor on the ovarian cell membrane; this generates a secondary messenger, cyclic AMP or Ca++, which leads to biochemical and then physiological responses such as ovarian growth",
  [mark([6.27, 6.53], 1.66, 0.43, 1), mark([5.25, 3.35], 3.87, 0.44, 1)],
);

export const intracellularReceptor = fig(
  "hormone-intracellular",
  1.423,
  "Fig. 9.24",
  "The textbook's steroid hormone action: a hormone such as oestrogen crosses the uterine cell membrane, forms a receptor-hormone complex that enters the nucleus and acts on the genome; mRNA makes proteins for tissue growth and differentiation",
  [mark([1.62, 5.555], 2.77, 0.9, 1), mark([3.72, 2.23], 1.67, 1.37, 1)],
);

export const glandTypes = own(
  "Three columns of glands: endocrine glands pituitary, thyroid, adrenal and thymus; mixed glands pancreas and gonads; the placenta, a temporary gland",
  4.4,
  [
    text([1.7, 3.75], "Endocrine", "n", 1),
    ...["Pituitary", "Thyroid", "Adrenal", "Thymus"].map((g, i) => box([1.7, 3.2 - 0.8 * i], 3.0, g, 1)),
    text([5.0, 3.75], "Mixed", "n", 2),
    ...["Pancreas", "Gonads"].map((g, i) => box([5.0, 3.2 - 0.8 * i], 3.0, g, 2, "good")),
    text([8.3, 3.75], "Temporary", "n", 3),
    box([8.3, 3.2], 3.0, "Placenta", 3, "muted"),
  ],
);

// ---- C09 Pituitary, thyroid, parathyroid and thymus ----------------------------------------------------

export const pituitaryControl = own(
  "The hypothalamus above the pituitary; arrows from the pituitary carry TSH to the thyroid, ACTH to the adrenal cortex, and FSH and LH to the gonads",
  4.1,
  [
    box([5, 3.6], 3.4, "Hypothalamus", 1),
    arrow([5, 3.3], [5, 2.75], 1),
    box([5, 2.45], 2.8, "Pituitary", 1),
    arrow([4.2, 2.15], [2.2, 1.32], 2),
    text([2.9, 1.85], "TSH", "nw", 2),
    box([1.6, 1.0], 2.6, "Thyroid", 2, "good"),
    arrow([5, 2.15], [5, 1.32], 1),
    text([5.1, 1.75], "ACTH", "e", 1),
    box([5, 1.0], 3.3, "Adrenal cortex", 1),
    arrow([5.8, 2.15], [7.8, 1.32], 1),
    text([7.1, 1.85], "FSH, LH", "ne", 1),
    box([8.4, 1.0], 2.4, "Gonads", 1),
  ],
);

export const pituitary = fig(
  "pituitary",
  0.908,
  "Fig. 9.25",
  "The textbook's pituitary gland hanging from the hypothalamus by the infundibulum: the supraoptic (ADH) and paraventricular (oxytocin) nuclei send fibres to the pars nervosa of the neurohypophysis; the hypophyseal portal vein feeds the pars distalis of the adenohypophysis; the pars intermedia lies between",
  [mark([1.475, 1.83], 2.63, 0.84, 1), mark([8.39, 2.50], 2.86, 0.88, 2), mark([2.09, 10.44], 3.21, 0.9, 2)],
);

export const parathyroid = fig(
  "parathyroid",
  1.422,
  "Fig. 9.31",
  "The textbook's back view of the thyroid gland below the hyoid bone, epiglottis and larynx, around the trachea, with a superior and an inferior parathyroid gland on each lobe",
  [mark([1.0, 2.66], 1.62, 1.03, 1), mark([8.5, 3.8], 2.32, 1.6, 2), mark([8.5, 1.79], 2.32, 1.6, 2)],
);

export const thyroid = fig(
  "thyroid",
  1.62,
  "Fig. 9.28",
  "The textbook's thyroid gland: right and left thyroid lobes joined by the isthmus, below the larynx and around the trachea",
  [mark([1.52, 2.03], 2.69, 1.06, 2), mark([8.67, 2.66], 2.42, 1.06, 2)],
);

// ---- C10 Adrenals, pancreas and gonads -----------------------------------------------------------------

export const glandHormones = own(
  "Four rows, each a gland with an arrow to its hormones: pancreas islets, insulin and glucagon; adrenal cortex, corticoids; adrenal medulla, adrenaline and noradrenaline; gonads, sex hormones",
  3.9,
  [
    ...(
      [
        ["Pancreas islets", "Insulin, glucagon", 1],
        ["Adrenal cortex", "Corticoids", 2],
        ["Adrenal medulla", "Adrenaline, noradrenaline", 2],
        ["Gonads", "Sex hormones", 3],
      ] as const
    ).flatMap(([gland, hormones, step], i): FigureElement[] => {
      const y = 3.4 - 0.9 * i;
      return [box([1.85, y], 3.5, gland, step), arrow([3.6, y], [4.25, y], step), box([7.1, y], 5.6, hormones, step, "good")];
    }),
  ],
);

export const adrenal = fig(
  "adrenal",
  2.278,
  "Fig. 9.32",
  "The textbook's adrenal gland in section: a capsule over the cortex and the medulla inside; enlarged, the adrenal cortex in three layers, zona glomerulosa, zona fasciculata and zona reticularis, above the adrenal medulla",
  [mark([5.03, 2.51], 1.37, 0.22, 3), mark([3.28, 3.82], 0.65, 0.22, 3)],
);

export const gonadHormones = own(
  "Graafian follicle, an arrow marked ovulation, corpus luteum; an arrow down to progesterone; an arrow back to the uterus kept quiet; below, Leydig cells to testosterone to male characters",
  3.8,
  [
    box([2.2, 3.2], 4.0, "Graafian follicle", 1, "muted"),
    arrow([4.2, 3.2], [5.75, 3.2], 1),
    text([4.97, 3.3], "ovulation", "n", 1),
    box([7.6, 3.2], 3.6, "Corpus luteum", 1),
    arrow([7.6, 2.9], [7.6, 2.35], 1),
    box([7.6, 2.05], 3.6, "Progesterone", 1, "good"),
    arrow([5.8, 2.05], [4.25, 2.05], 2),
    box([2.2, 2.05], 4.0, "Uterus kept quiet", 2),
    box([1.5, 0.6], 2.8, "Leydig cells", 3, "muted"),
    arrow([2.9, 0.6], [3.35, 0.6], 3),
    box([4.8, 0.6], 2.8, "Testosterone", 3, "good"),
    arrow([6.2, 0.6], [6.55, 0.6], 3),
    box([8.28, 0.6], 3.4, "Male characters", 3),
  ],
);

/** The islet cells (book: alpha 20% glucagon, beta 70% insulin, delta 5% somatostatin, which inhibits both). */
export const isletCells = own(
  "A table of islet cells: alpha cells, 20 percent, make glucagon, which raises blood glucose; beta cells, 70 percent, make insulin, which lowers it; delta cells, 5 percent, make somatostatin, which inhibits both",
  3.7,
  [
    text([1.6, 3.05], "Cells", "n"),
    text([4.6, 3.05], "Hormone", "n"),
    text([8.0, 3.05], "Effect", "n"),
    ...(
      [
        ["Alpha (20%)", "Glucagon", "Raises glucose"],
        ["Beta (70%)", "Insulin", "Lowers glucose"],
        ["Delta (5%)", "Somatostatin", "Inhibits both"],
      ] as const
    ).flatMap(([cell, hormone, effect], i): FigureElement[] => {
      const y = 2.5 - 0.8 * i;
      return [box([1.6, y], 2.9, cell), box([4.6, y], 2.9, hormone, undefined, "good"), box([7.95, y], 3.6, effect, undefined, "muted")];
    }),
    frame([5.0, 2.5], 9.9, 2),
  ],
);

// ---- C11 Hormones of the heart, kidney and gut ---------------------------------------------------------

export const otherOrgans = own(
  "Three rows, each an organ with an arrow to its hormone: heart atria, ANF; kidney JG cells, erythropoietin; gut lining, gastrin, secretin, CCK and GIP; a note says all are peptide hormones",
  3.5,
  [
    ...(
      [
        ["Heart atria", "ANF", 2],
        ["Kidney JG cells", "Erythropoietin", 3],
        ["Gut lining", "Gastrin, secretin, CCK, GIP", 4],
      ] as const
    ).flatMap(([organ, hormone, step], i): FigureElement[] => {
      const y = 3.0 - 0.9 * i;
      return [box([1.8, y], 3.45, organ, step), arrow([3.53, y], [3.84, y], step), box([6.9, y], 6.1, hormone, step, "good")];
    }),
    text([5, 0.35], "All are peptide hormones", "n", 5),
  ],
);

export const heartKidneyHormones = own(
  "Two columns of steps: blood pressure rises, the atria release ANF, blood vessels dilate, blood pressure falls; JG cells of the kidney release erythropoietin, which acts on bone marrow, giving more red blood cells",
  4.3,
  [
    box([2.45, 3.8], 4.7, "Blood pressure rises", 2, "bad"),
    arrow([2.45, 3.5], [2.45, 3.0], 2),
    box([2.45, 2.7], 4.7, "Atria release ANF", 1),
    arrow([2.45, 2.4], [2.45, 1.9], 3),
    box([2.45, 1.6], 4.7, "Blood vessels dilate", 3),
    arrow([2.45, 1.3], [2.45, 0.8], 3),
    box([2.45, 0.5], 4.7, "Blood pressure falls", 3, "good"),
    box([7.55, 3.8], 4.7, "JG cells of kidney", 4),
    arrow([7.55, 3.5], [7.55, 3.0], 4),
    box([7.55, 2.7], 4.7, "Erythropoietin", 4),
    arrow([7.55, 2.4], [7.55, 1.9], 5),
    box([7.55, 1.6], 4.7, "Bone marrow", 5),
    arrow([7.55, 1.3], [7.55, 0.8], 5),
    box([7.55, 0.5], 4.7, "More red blood cells", 5, "good"),
  ],
);

export const gutHormones = own(
  "Four rows, each a gut hormone and its effect: gastrin, gastric glands release HCl and pepsinogen; secretin, the pancreas releases water and bicarbonate; CCK, pancreatic enzymes and bile juice; GIP inhibits gastric juice and motility",
  3.9,
  [
    ...(
      [
        ["Gastrin", "Gastric glands: HCl, pepsinogen"],
        ["Secretin", "Pancreas: water, bicarbonate"],
        ["CCK", "Pancreatic enzymes, bile juice"],
        ["GIP", "Inhibits gastric juice, motility"],
      ] as const
    ).flatMap(([hormone, effect], i): FigureElement[] => {
      const y = 3.4 - 0.9 * i;
      return [box([1.3, y], 2.4, hormone, i + 2), box([6.3, y], 7.3, effect, i + 2, "muted")];
    }),
  ],
);
