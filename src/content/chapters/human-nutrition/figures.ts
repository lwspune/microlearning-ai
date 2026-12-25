import type { Figure, FigureElement, Pt } from "../../types.ts";
import { BALBHARATI_XI_BIO } from "../../../figures/book.ts";

/**
 * Own drawings for Human Nutrition (Balbharati Std XI Biology, chapter 14): flowcharts, tables and simple
 * schematics, with the book's terms. Steps match the points of the slide each figure sits on. Anatomy comes from
 * the book's own figures (bookFigure in each concept), and the labelled digestive system below.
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
const r2 = (v: number) => Math.round(v * 100) / 100;
/** Points on a circle from angle a0 to a1 (degrees). */
const arcPts = (c: Pt, r: number, a0: number, a1: number, n = 8): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [r2(c[0] + r * Math.cos(a)), r2(c[1] + r * Math.sin(a))] as Pt;
  });

// ---- C01 Teeth and dentition --------------------------------------------------------------------------------

const KINDS = ["I", "I", "C", "PM", "PM", "M", "M", "M"];

/** Formal "Human dentition": one half of a jaw, each tooth in its own socket, the four kinds, the formula. */
export const halfJaw: Figure = {
  alt: "One half of a jaw: eight teeth, each set in its own socket of the jaw bone (thecodont). They are of four kinds, two incisors, one canine, two premolars and three molars (heterodont), and come in two sets, milk and permanent (diphyodont). I 2 + C 1 + PM 2 + M 3 = 8 per half-jaw; 8 × 4 half-jaws = 32 teeth",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    rect(0.4, 2.5, 9.6, 3.05, "muted"),
    ...KINDS.map((_, i) => frame([r2(1.0 + i * 1.15), 3.35], 0.95, 0.9)),
    text([5, 2.4], "each tooth in its own socket: thecodont", "s", "accent", 1),
    ...KINDS.map((k, i) => text([r2(1.0 + i * 1.15), 3.85], k, "n", "accent", 2)),
    text([5, 1.75], "4 kinds: heterodont · 2 sets: diphyodont", "s", "muted", 2),
    text([5, 1.1], "I 2 + C 1 + PM 2 + M 3 = 8 per half-jaw", "s", "accent", 3),
    text([5, 0.5], "8 × 4 half-jaws = 32 teeth", "s", "good", 3),
  ],
};

/** Teeth of one half-jaw, molars at the outer end; `right` mirrors it. */
const HALF_X = [0.6, 1.15, 1.7, 2.25, 2.8, 3.35, 3.9, 4.45];
const halfRow = (y: number, right: boolean): FigureElement[] => {
  const xs = right ? HALF_X.map((x) => r2(10 - x)) : HALF_X;
  return [
    ...xs.map((x) => frame([x, y], 0.45, 0.6)),
    ...xs.slice(0, 3).map((x) => box([x, y], 0.45, "M", "accent", 1)),
  ];
};

/** Worked "molars": the four half-jaws, three molars at the back of each. */
export const molarsFourHalves: Figure = {
  alt: "Upper and lower jaw, each split into a left and a right half of eight teeth. The three teeth at the back of each half are molars: 3 molars in each half-jaw, and 4 half-jaws × 3 = 12 molars",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.3] },
  elements: [
    text([5, 3.8], "upper jaw", "n"),
    ...halfRow(3.4, false),
    ...halfRow(3.4, true),
    ...halfRow(2.4, false),
    ...halfRow(2.4, true),
    text([5, 1.95], "lower jaw", "s"),
    text([5, 1.2], "3 molars in each half-jaw", "s", "accent", 1),
    text([5, 0.6], "4 half-jaws × 3 = 12 molars", "s", "good", 2),
  ],
};

// ---- C02 Alimentary canal -----------------------------------------------------------------------------------

/** The book's "Label the diagram" picture (p. 161), 488 × 853 px, shown 4.5 wide with its arrows labelled. */
const DS_W = 4.5;
const DS_S = DS_W / 488;
const DS_H = r2(853 * DS_S);
const DS_X = 2.55;
const dsY = (py: number) => r2(DS_H - py * DS_S);
const dsX = (px: number) => r2(DS_X + px * DS_S);
const rightTag = (px: number, py: number, words: string[]): FigureElement[] => [
  line([dsX(px), dsY(py)], [7.3, dsY(py)], "muted"),
  ...words.map((w, i) => text([7.35, r2(dsY(py) + (words.length - 1) * 0.22 - i * 0.44)], w, "e", "accent")),
];
const leftTag = (py: number, words: string[]): FigureElement[] => [
  line([dsX(12), dsY(py)], [2.4, dsY(py)], "muted"),
  ...words.map((w, i) => text([2.35, r2(dsY(py) + (words.length - 1) * 0.22 - i * 0.44)], w, "w", "accent")),
];

/** Idea slide: the whole digestive system, the canal from mouth to rectum, with the liver beside it. */
export const digestiveSystem: Figure = {
  alt: "The textbook's human digestive system, labelled: the mouth, the oesophagus running down through the chest, the stomach, the duodenum curving below it, the coiled small intestine, the large intestine framing it, and the rectum at the end; the liver lies above the stomach",
  axes: "none",
  view: { x: [0, 10], y: [0, DS_H] },
  credit: { text: `${BALBHARATI_XI_BIO}, p. 161`, from: "textbook" },
  elements: [
    { kind: "image", src: "/figures/human-nutrition/digestive-system.webp", at: [DS_X, DS_H], w: DS_W, h: DS_H },
    ...rightTag(440, 166, ["Mouth"]),
    ...rightTag(474, 391, ["Oesophagus"]),
    ...rightTag(464, 531, ["Stomach"]),
    ...rightTag(464, 658, ["Small", "intestine"]),
    ...rightTag(464, 768, ["Rectum"]),
    ...leftTag(513, ["Liver"]),
    ...leftTag(564, ["Duodenum"]),
    ...leftTag(667, ["Large", "intestine"]),
  ],
};

/** Half-width of the oesophagus at height y: squeezed above the bolus, stretched around it. */
const OES: [number, number][] = [[5.6, 0.5], [4.8, 0.5], [4.45, 0.3], [4.05, 0.3], [3.7, 0.66], [3.2, 0.76], [2.7, 0.66], [2.2, 0.5], [1.6, 0.5]];

/** Formal "Oesophagus and intestine": peristalsis pushing a bolus down to the cardiac sphincter. */
export const peristalsis: Figure = {
  alt: "The oesophagus, a muscular tube about 25 cm long, with a bolus coated in mucus inside it. Above the bolus the circular muscles contract and squeeze the tube; this peristaltic wave pushes the bolus down. At the bottom the cardiac sphincter guards the opening into the stomach",
  axes: "none",
  view: { x: [0, 10], y: [0, 6] },
  elements: [
    { kind: "curve", points: OES.map(([y, w]) => [r2(3 - w), y] as Pt), tone: "muted" },
    { kind: "curve", points: OES.map(([y, w]) => [r2(3 + w), y] as Pt), tone: "muted" },
    text([3.7, 5.2], "oesophagus, about 25 cm", "e", "muted"),
    { kind: "ellipse", centre: [3, 3.2], rx: 0.6, ry: 0.45, tone: "good" },
    line([3.65, 3.2], [4.3, 3.2], "good", 2),
    text([4.35, 3.2], "bolus, coated in mucus", "e", "good", 2),
    arrow([2.0, 4.25], [2.6, 4.25], "accent", 2),
    arrow([4.0, 4.25], [3.4, 4.25], "accent", 2),
    text([4.1, 4.25], "circular muscles contract", "e", "accent", 2),
    arrow([3, 2.6], [3, 1.95], "accent", 2),
    text([3.7, 2.3], "peristaltic wave", "e", "accent", 2),
    frame([2.42, 1.55], 0.3, 0.3, "bad", 3),
    frame([3.58, 1.55], 0.3, 0.3, "bad", 3),
    line([3.75, 1.55], [4.3, 1.55], "bad", 3),
    text([4.35, 1.55], "cardiac sphincter", "e", "bad", 3),
    { kind: "ellipse", centre: [3.8, 0.75], rx: 1.5, ry: 0.55, tone: "muted", step: 3 },
    text([5.4, 0.75], "stomach", "e", "muted", 3),
  ],
};

// ---- C03 Digestive glands -----------------------------------------------------------------------------------

/** Idea slide: the glands outside the canal and where each pours its juice. */
export const glandsIntoCanal: Figure = {
  alt: "Two parts of the canal on the left, the buccal cavity and, further down, the duodenum. Salivary glands pour saliva into the buccal cavity. The liver pours bile and the pancreas pours pancreatic juice into the duodenum. The pancreas also releases hormones into the blood",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.2] },
  elements: [
    box([2.0, 3.7], 3.0, "Buccal cavity", "muted"),
    arrow([2.0, 3.4], [2.0, 1.95], "muted"),
    box([2.0, 1.6], 3.0, "Duodenum", "muted"),
    box([7.9, 3.7], 3.4, "Salivary glands", "accent", 1),
    arrow([6.2, 3.7], [3.55, 3.7], "accent", 1),
    text([4.85, 3.75], "saliva", "n", "accent", 1),
    box([7.9, 2.5], 3.4, "Liver", "accent", 2),
    arrow([6.2, 2.5], [3.55, 1.8], "accent", 2),
    text([4.85, 2.3], "bile", "n", "accent", 2),
    box([7.9, 1.3], 3.4, "Pancreas", "accent", 2),
    arrow([6.2, 1.3], [3.55, 1.5], "accent", 2),
    text([4.6, 1.2], "pancreatic juice", "s", "accent", 2),
    arrow([7.9, 1.0], [7.9, 0.5], "good", 3),
    text([7.9, 0.45], "hormones into blood", "s", "good", 3),
  ],
};

/** Formal "Salivary glands and liver": the three pairs of salivary glands, what amylase does, what bile does. */
export const salivaryAndLiver: Figure = {
  alt: "The three pairs of salivary glands: parotid in front of the ear, submandibular below the lower jaw, sublingual below the tongue. Salivary amylase turns starch into maltose at pH 6.8. The liver makes bile, which emulsifies fats; its Kupffer cells detoxify",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.65] },
  elements: [
    box([5, 4.3], 8.0, "Parotid: in front of the ear", "accent", 1, 0.55),
    box([5, 3.65], 8.0, "Submandibular: below the lower jaw", "accent", 1, 0.55),
    box([5, 3.0], 8.0, "Sublingual: below the tongue", "accent", 1, 0.55),
    box([1.3, 1.85], 1.9, "Starch", "muted", 2),
    arrow([2.35, 1.85], [7.65, 1.85], "accent", 2),
    text([5.0, 1.9], "salivary amylase, pH 6.8", "n", "accent", 2),
    box([8.7, 1.85], 1.9, "Maltose", "good", 2),
    box([1.3, 0.85], 1.9, "Liver", "muted", 3),
    arrow([2.35, 0.85], [3.75, 0.85], "accent", 3),
    box([6.3, 0.85], 4.8, "bile emulsifies fats", "good", 3),
    text([6.3, 0.45], "Kupffer cells detoxify", "s", "muted", 3),
  ],
};

// ---- C04 Physiology of digestion ----------------------------------------------------------------------------

const phX = (p: number) => r2(0.6 + ((p - 1) * 8.8) / 13);

/** A pH scale with pepsin at 1.8, salivary amylase at 6.8 and trypsin above 7; the steps say when each shows. */
export function phScale(steps: { pepsin?: number; amylase?: number; trypsin?: number }): Figure {
  return {
    alt: "A pH scale from 1 to 14, acidic below 7 and alkaline above. Pepsin acts at pH 1.8, salivary amylase at pH 6.8, and trypsin in an alkaline medium, above pH 7",
    axes: "none",
    view: { x: [0, 10], y: [0, 3.3] },
    elements: [
      rect(phX(1), 1.2, phX(7), 1.6, "bad"),
      rect(phX(7), 1.2, phX(14), 1.6, "accent"),
      text([phX(1), 1.15], "1", "s"),
      text([phX(7), 1.15], "7", "s"),
      text([phX(14), 1.15], "14", "s"),
      text([phX(4), 0.6], "acidic", "s", "bad"),
      text([phX(10.5), 0.6], "alkaline", "s", "accent"),
      line([phX(1.8), 1.6], [phX(1.8), 2.2], "accent", steps.pepsin),
      text([phX(1.8), 2.2], "pepsin 1.8", "n", "accent", steps.pepsin),
      line([phX(6.8), 1.6], [phX(6.8), 2.7], "accent", steps.amylase),
      text([phX(6.8), 2.7], "salivary amylase 6.8", "n", "accent", steps.amylase),
      line([phX(8.5), 1.6], [phX(8.5), 2.2], "accent", steps.trypsin),
      text([r2(phX(8.5) + 0.1), 2.2], "trypsin: above 7", "e", "accent", steps.trypsin),
    ],
  };
}

/** One reaction: substrate box, arrow with its enzyme and condition above, product box. */
const reaction = (y: number, from: [string, number, number], over: string, to: [string, number, number], step: number, toTone: Tone = "good"): FigureElement[] => {
  const [a, ax, aw] = from;
  const [b, bx, bw] = to;
  const x0 = r2(ax + aw / 2 + 0.1);
  const x1 = r2(bx - bw / 2 - 0.1);
  return [
    box([ax, y], aw, a, "muted", step),
    arrow([x0, y], [x1, y], "accent", step),
    text([r2((x0 + x1) / 2), r2(y + 0.05)], over, "n", "accent", step),
    box([bx, y], bw, b, toTone, step),
  ];
};

/** Formal "Enzymes and pH": what pepsin and amylase do, and how pepsinogen and trypsinogen are switched on. */
export const enzymeActions: Figure = {
  alt: "Four reactions. Pepsin, at pH 1.8, turns proteins into peptones and proteoses. Salivary amylase, at pH 6.8, turns starch into maltose. HCl turns inactive pepsinogen into pepsin. Enterokinase turns inactive trypsinogen into trypsin",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    ...reaction(4.0, ["Proteins", 1.1, 1.9], "pepsin, pH 1.8", ["Peptones + proteoses", 7.68, 4.5], 1),
    ...reaction(2.85, ["Starch", 1.1, 1.9], "salivary amylase, pH 6.8", ["Maltose", 8.9, 1.9], 2),
    ...reaction(1.7, ["Pepsinogen", 1.4, 2.5], "HCl", ["Pepsin", 8.6, 2.5], 3, "accent"),
    ...reaction(0.55, ["Trypsinogen", 1.5, 2.7], "enterokinase", ["Trypsin", 8.6, 2.5], 3, "accent"),
  ],
};

/** Formal "Neurohormonal control": what starts and what stops each juice. */
export const juiceControl: Figure = {
  alt: "A table of triggers and their effects. Sight, smell or thought of food: saliva. The tenth cranial nerve and gastrin: gastric juice. Secretin stops gastric juice and starts bile, pancreatic juice and intestinal juice. CCK acts like secretin and brings satiety. GIP stops gastric juice",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.65] },
  elements: [
    box([2.4, 5.3], 4.7, "Sight, smell, thought", "accent", 1),
    box([7.35, 5.3], 5.1, "saliva", "good", 1),
    box([2.4, 4.6], 4.7, "Tenth cranial nerve", "accent", 1),
    box([2.4, 3.9], 4.7, "Gastrin", "accent", 1),
    box([7.35, 4.25], 5.1, "gastric juice", "good", 1, 1.3),
    box([2.4, 2.5], 4.7, "Secretin", "accent", 2, 2.0),
    box([7.35, 3.2], 5.1, "stops gastric juice", "bad", 2),
    box([7.35, 2.5], 5.1, "bile, pancreatic juice", "good", 2),
    box([7.35, 1.8], 5.1, "intestinal juice", "good", 2),
    box([2.4, 1.1], 4.7, "CCK", "accent", 3),
    box([7.35, 1.1], 5.1, "like secretin; satiety", "good", 3),
    box([2.4, 0.4], 4.7, "GIP", "accent", 3),
    box([7.35, 0.4], 5.1, "stops gastric juice", "bad", 3),
  ],
};

// ---- C05 Absorption and assimilation ------------------------------------------------------------------------

/** Idea slide: large molecules are digested, the small ones absorbed in the small intestine, then used. */
export const digestAbsorbUse: Figure = {
  alt: "A flow down the page. Starch, proteins and fats are digested into small molecules such as glucose and amino acids. These are absorbed into blood and lymph in the small intestine. The tissues then use them: assimilation",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.7] },
  elements: [
    box([2.6, 4.3], 4.9, "Starch, proteins, fats", "muted", 1),
    arrow([2.6, 3.95], [2.6, 3.35], "accent", 1),
    text([2.85, 3.65], "digestion", "e", "accent", 1),
    box([2.6, 3.0], 4.9, "Small molecules", "accent", 1),
    text([5.15, 3.0], "glucose, amino acids", "e", "accent", 1),
    arrow([2.6, 2.65], [2.6, 2.05], "good", 2),
    text([2.85, 2.35], "absorption", "e", "good", 2),
    box([2.6, 1.7], 4.9, "Blood and lymph", "good", 2),
    text([5.15, 1.7], "in the small intestine", "e", "good", 2),
    arrow([2.6, 1.35], [2.6, 0.75], "good", 3),
    box([2.6, 0.4], 4.9, "Tissues use it", "good", 3),
    text([5.15, 0.4], "assimilation", "e", "good", 3),
  ],
};

/**
 * Glucose and fructose go straight into the villi's blood capillaries; sucrose is split by sucrase first.
 * `left`/`right` name the two columns; the steps say when each part shows.
 */
export function sugarAbsorption(o: { left: string; right: string; mono?: number; direct?: number; sucrose?: number; sucrase?: number }): Figure {
  return {
    alt: `Two columns. Left (${o.left}): glucose and fructose need no digestion and pass directly into the blood capillaries of the villi. Right (${o.right}): sucrose is first split by sucrase into glucose and fructose, which then pass into the same capillaries`,
    axes: "none",
    view: { x: [0, 10], y: [0, 4.6] },
    elements: [
      text([2.4, 4.05], o.left, "n", "good", o.mono),
      box([2.4, 3.7], 4.2, "Glucose, fructose", "good", o.mono),
      arrow([2.4, 3.35], [2.4, 0.75], "good", o.direct),
      text([2.6, 2.0], "directly", "e", "good", o.direct),
      box([5, 0.4], 6.4, "Blood capillaries of villi", "accent", o.direct),
      text([7.6, 4.05], o.right, "n", "muted", o.sucrose),
      box([7.6, 3.7], 2.4, "Sucrose", "muted", o.sucrose),
      arrow([7.6, 3.35], [7.6, 2.55], "accent", o.sucrase),
      text([7.8, 2.95], "sucrase", "e", "accent", o.sucrase),
      box([7.6, 2.2], 4.2, "glucose + fructose", "good", o.sucrase),
      arrow([7.6, 1.85], [7.6, 0.75], "good", o.sucrase),
    ],
  };
}

/** Formal "Stomach and after": what the stomach lets through, where most absorption happens, what follows. */
export const stomachAndAfter: Figure = {
  alt: "A table. Stomach: its mucosa is impermeable to most substances; it absorbs only some water and electrolytes, and alcohol and drugs like aspirin. Small intestine: about 90% of absorption. Assimilation: the tissues use the absorbed food. Egestion: undigested food is removed",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    box([1.8, 3.3], 3.4, "Stomach", "muted", 1, 2.0),
    box([6.7, 4.0], 6.3, "impermeable to most", "bad", 1),
    box([6.7, 3.3], 6.3, "some water, electrolytes", "good", 2),
    box([6.7, 2.6], 6.3, "alcohol, drugs like aspirin", "good", 2),
    box([1.8, 1.8], 3.4, "Small intestine", "muted"),
    box([6.7, 1.8], 6.3, "about 90% of absorption", "muted"),
    box([1.8, 1.0], 3.4, "Assimilation", "accent", 3),
    box([6.7, 1.0], 6.3, "tissues use absorbed food", "accent", 3),
    box([1.8, 0.3], 3.4, "Egestion", "accent", 3),
    box([6.7, 0.3], 6.3, "undigested food removed", "accent", 3),
  ],
};

// ---- C06 Nutritional disorders ------------------------------------------------------------------------------

/** Idea slide: disorders from a poor diet and from a damaged liver. */
export const disorderCauses: Figure = {
  alt: "A tree. Disorders come from a poor diet or a damaged liver. Under poor diet: kwashiorkor, from too little protein. Under damaged liver: jaundice and alcohol damage",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.3] },
  elements: [
    box([5, 3.9], 3.2, "Disorders", "accent"),
    arrow([4.2, 3.6], [2.8, 3.1], "muted", 1),
    arrow([5.8, 3.6], [7.2, 3.1], "muted", 1),
    box([2.5, 2.8], 4.4, "Poor diet", "muted", 1),
    box([7.5, 2.8], 4.4, "Damaged liver", "muted", 1),
    box([2.5, 1.7], 4.4, "Kwashiorkor", "bad", 2),
    text([2.5, 1.3], "too little protein", "s", "bad", 2),
    box([7.5, 1.7], 4.4, "Jaundice", "bad", 3),
    box([7.5, 0.6], 4.4, "Alcohol damage", "bad", 3),
  ],
};

/** Kwashiorkor: what it is, its signs, and (formal only) its cause and cure. `worked` shows the signs first. */
export function kwashiorkor(worked: boolean): Figure {
  const name = worked ? 2 : undefined;
  const sub = 1;
  const signs = worked ? undefined : 2;
  return {
    alt: worked
      ? "The signs: underweight, stunted growth, protruding belly, slender legs, oedema of legs and face. They point to protein deficiency in a child of one to three years: kwashiorkor, a Protein Energy Malnutrition"
      : "Kwashiorkor, a Protein Energy Malnutrition of children aged one to three. Its signs: underweight, stunted growth, protruding belly, slender legs, oedema of legs and face. It comes from a lack of nutritious food, and a proper diet reverses it",
    axes: "none",
    view: { x: [0, 10], y: [0, 4.4] },
    elements: [
      box([5, 4.05], 3.4, "Kwashiorkor", "accent", name),
      text([5, 3.65], worked ? "protein deficiency" : "Protein Energy Malnutrition, age 1 to 3", "s", "muted", sub),
      ...(worked ? [text([6.85, 4.05], "age 1 to 3", "e", "muted", 2)] : []),
      box([2.6, 2.55], 4.4, "underweight", "bad", signs),
      box([7.4, 2.55], 4.4, "stunted growth", "bad", signs),
      box([2.6, 1.85], 4.4, "protruding belly", "bad", signs),
      box([7.4, 1.85], 4.4, "slender legs", "bad", signs),
      box([5, 1.15], 5.2, "oedema of legs and face", "bad", signs),
      ...(worked
        ? []
        : [box([2.75, 0.35], 5.2, "lack of nutritious food", "muted", 3), box([7.65, 0.35], 4.2, "diet reverses it", "good", 3)]),
    ],
  };
}

/** Formal "Liver disorders": jaundice, its causes, where bilirubin comes from, and what alcohol does. */
export const liverDisorders: Figure = {
  alt: "Jaundice: yellow skin and a whitish stool. It comes from too much breakdown of red blood cells or from blocked bile flow. Haemoglobin is broken down to bilirubin; fat-soluble bilirubin is toxic to brain cells. Alcoholism causes steatosis, hepatitis, fibrosis and cirrhosis",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.1] },
  elements: [
    box([1.7, 4.7], 3.0, "Jaundice", "accent", 1),
    text([3.4, 4.7], "yellow skin, whitish stool", "e", "accent", 1),
    box([2.6, 3.8], 4.9, "too much RBC breakdown", "bad", 1),
    box([7.6, 3.8], 4.2, "blocked bile flow", "bad", 1),
    box([1.6, 2.85], 2.9, "Haemoglobin", "muted", 2),
    arrow([3.1, 2.85], [3.8, 2.85], "accent", 2),
    box([5.0, 2.85], 2.3, "Bilirubin", "accent", 2),
    text([5, 2.4], "fat-soluble bilirubin: toxic to brain cells", "s", "bad", 2),
    text([5, 1.05], "Alcoholism causes", "n", "muted", 3),
    box([1.25, 0.6], 2.3, "steatosis", "bad", 3),
    box([3.75, 0.6], 2.3, "hepatitis", "bad", 3),
    box([6.25, 0.6], 2.3, "fibrosis", "bad", 3),
    box([8.75, 0.6], 2.3, "cirrhosis", "bad", 3),
  ],
};

// ---- C07 Vitamins, minerals and diet ------------------------------------------------------------------------

const PLATE_C: Pt = [5, 2.75];
const PLATE_R = 2.1;
const PARTS = ["Carbohydrates", "Proteins", "Fats", "Vitamins", "Minerals", "Roughage", "Water"];
const SLICE = 360 / PARTS.length;
const wedge = (i: number, tone: Tone, step?: number): FigureElement => ({
  kind: "area",
  points: [PLATE_C, ...arcPts(PLATE_C, PLATE_R, 90 - i * SLICE, 90 - (i + 1) * SLICE)],
  tone,
  ...st(step),
});
const wedgeLabel = (i: number): FigureElement => {
  const m = ((90 - (i + 0.5) * SLICE) * Math.PI) / 180;
  const c = Math.cos(m);
  const s = Math.sin(m);
  const at: At = c > 0.35 ? (s > 0.5 ? "ne" : s < -0.5 ? "se" : "e") : c < -0.35 ? (s > 0.5 ? "nw" : s < -0.5 ? "sw" : "w") : s > 0 ? "n" : "s";
  return text([r2(PLATE_C[0] + (PLATE_R + 0.15) * c), r2(PLATE_C[1] + (PLATE_R + 0.15) * s)], PARTS[i], at, i === 3 || i === 4 ? "good" : "muted");
};

/** Idea slide: a plate split into the seven parts of a balanced diet; vitamins and minerals light up first. */
export const dietPlate: Figure = {
  alt: "A plate split into seven equal parts, the components of a balanced diet: carbohydrates, proteins, fats, vitamins, minerals, roughage and water. The vitamins and minerals parts are highlighted",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.5] },
  elements: [
    ...PARTS.map((_, i) => wedge(i, "muted")),
    wedge(3, "good", 1),
    wedge(4, "good", 1),
    ...PARTS.map((_, i) => wedgeLabel(i)),
  ],
};

const VITAMINS: [string, string, number][] = [
  ["A", "retinol", 1],
  ["B₁", "thiamine; lack: beriberi", 1],
  ["B₂", "riboflavin", 2],
  ["B₃", "niacin; lack: pellagra", 2],
  ["B₁₂", "cobalamin; lack: pernicious anaemia", 3],
  ["C", "ascorbic acid; lack: scurvy", 4],
  ["D", "calciferol; lack: rickets", 4],
  ["E", "tocopherol, an antioxidant", 5],
  ["K", "phylloquinone, for clotting", 6],
];

/** Formal "Chemical names of vitamins": each vitamin, its chemical name and the disease its lack causes. */
export const vitaminNames: Figure = {
  alt: "A table of vitamins. A: retinol. B₁: thiamine, lack causes beriberi. B₂: riboflavin. B₃: niacin, lack causes pellagra. B₁₂: cobalamin, lack causes pernicious anaemia. C: ascorbic acid, scurvy. D: calciferol, rickets. E: tocopherol, an antioxidant. K: phylloquinone, for blood clotting",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.0] },
  elements: VITAMINS.flatMap(([v, name, step], i): FigureElement[] => {
    const y = r2(5.65 - i * 0.66);
    return [box([1.0, y], 1.4, v, "accent", step, 0.55), box([5.9, y], 8.2, name, "muted", step, 0.55)];
  }),
};

/** Formal "Where vitamins come from": the source of each, and which ones the body cannot store. */
export const vitaminSources: Figure = {
  alt: "Where vitamins come from. Bacteria in the large intestine make vitamin K and B₁₂. Skin in sunlight makes vitamin D. Fresh citrus and amla give vitamin C. Carotene of carrot and pumpkin becomes vitamin A. B and C are water soluble: the extra leaves in urine",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.0] },
  elements: [
    box([2.9, 3.6], 5.6, "Large intestine bacteria", "muted", 1),
    arrow([5.75, 3.6], [6.6, 3.6], "accent", 1),
    box([8.3, 3.6], 3.2, "K and B₁₂", "good", 1),
    box([2.9, 2.8], 5.6, "Skin in sunlight", "muted", 2),
    arrow([5.75, 2.8], [6.6, 2.8], "accent", 2),
    box([8.3, 2.8], 3.2, "D", "good", 2),
    box([2.9, 2.0], 5.6, "Fresh citrus, amla", "muted", 3),
    arrow([5.75, 2.0], [6.6, 2.0], "accent", 3),
    box([8.3, 2.0], 3.2, "C", "good", 3),
    box([2.9, 1.2], 5.6, "Carotene: carrot, pumpkin", "muted", 4),
    arrow([5.75, 1.2], [6.6, 1.2], "accent", 4),
    box([8.3, 1.2], 3.2, "A", "good", 4),
    box([2.9, 0.4], 5.6, "B and C: water soluble", "muted", 5),
    arrow([5.75, 0.4], [6.6, 0.4], "accent", 5),
    box([8.3, 0.4], 3.2, "extra in urine", "muted", 5),
  ],
};

/** Formal "Minerals": what each mineral is needed for. */
export const mineralUses: Figure = {
  alt: "A table of minerals. Iron builds haemoglobin; its lack causes anaemia. Iodine makes thyroxine; its lack causes goitre. Calcium and phosphorus build bones and teeth. Sodium and potassium carry nerve impulses. Green leafy vegetables give iron and vitamins",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.3] },
  elements: [
    text([2.2, 3.8], "mineral", "n"),
    text([6.05, 3.8], "needed for", "n"),
    text([8.8, 3.8], "lack causes", "n"),
    box([2.2, 3.4], 4.3, "Iron", "accent", 1),
    box([6.05, 3.4], 3.25, "haemoglobin", "muted", 1),
    box([8.8, 3.4], 2.2, "anaemia", "bad", 1),
    box([2.2, 2.7], 4.3, "Iodine", "accent", 2),
    box([6.05, 2.7], 3.25, "thyroxine", "muted", 2),
    box([8.8, 2.7], 2.2, "goitre", "bad", 2),
    box([2.2, 2.0], 4.3, "Calcium, phosphorus", "accent", 3),
    box([6.05, 2.0], 3.25, "bones, teeth", "muted", 3),
    box([2.2, 1.3], 4.3, "Sodium, potassium", "accent", 4),
    box([6.05, 1.3], 3.25, "nerve impulses", "muted", 4),
    text([5, 0.75], "green leafy vegetables give iron, vitamins", "s", "good", 5),
  ],
};

/** Formal "A balanced diet": the job of each component, and the food gout patients cut. */
export const dietJobs: Figure = {
  alt: "A table. A balanced diet has seven components, each in the right amount. Carbohydrates and fats give energy. Proteins build and repair the body. Roughage gives no energy but helps food move on. Water carries nutrients and wastes. Purine-rich food raises uric acid, which causes gout",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    box([5, 4.2], 9.8, "Seven components, each in the right amount", "muted", 1),
    box([2.2, 3.4], 4.3, "Carbohydrates, fats", "accent", 2),
    box([7.17, 3.4], 5.55, "give energy", "good", 2),
    box([2.2, 2.7], 4.3, "Proteins", "accent", 2),
    box([7.17, 2.7], 5.55, "build and repair the body", "good", 2),
    box([2.2, 2.0], 4.3, "Roughage", "accent", 3),
    box([7.17, 2.0], 5.55, "no energy; food moves on", "good", 3),
    box([2.2, 1.3], 4.3, "Water", "accent", 4),
    box([7.17, 1.3], 5.55, "carries nutrients, wastes", "good", 4),
    box([2.2, 0.4], 4.3, "Purine-rich food", "bad", 5),
    box([7.17, 0.4], 5.55, "uric acid → gout", "bad", 5),
  ],
};

/** Worked "iron": from a diet poor in green leafy vegetables to anaemia. */
export const ironAnaemia: Figure = {
  alt: "A chain down the page: few green leafy vegetables, so little iron; little iron, so less haemoglobin and less oxygen carried; that is anaemia, with pale skin and tiredness",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.95] },
  elements: [
    box([5, 3.6], 6.6, "Few green leafy vegetables", "muted", 1),
    arrow([5, 3.25], [5, 2.85], "accent", 1),
    box([5, 2.5], 6.6, "Little iron", "bad", 1),
    arrow([5, 2.15], [5, 1.75], "accent", 2),
    box([5, 1.4], 6.6, "Less haemoglobin, less oxygen", "bad", 2),
    arrow([5, 1.05], [5, 0.65], "accent", 3),
    box([5, 0.3], 6.6, "Anaemia: pale, tires easily", "bad", 3),
  ],
};
