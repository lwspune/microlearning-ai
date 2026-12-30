import * as D from "../../../figures/draw.ts";
import { BALBHARATI_XII_BIO, bookFigure } from "../../../figures/book.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Reproduction in Lower and Higher Plants: the book's flower with its blank label boxes filled in, and
 * own drawings (flowcharts and tables) for the slides whose point is a sequence or a comparison. Steps match the
 * points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.6): FigureElement => ({
  kind: "box",
  at,
  w,
  h,
  label,
  ...(step && { step }),
  ...(tone && { tone }),
});
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...(step && { step }), ...(tone && { tone }) });
const line = (from: Pt, to: Pt, step?: number): FigureElement => ({ kind: "segment", from, to, tone: "muted", ...(step && { step }) });
const text = (at: Pt, label: string, labelAt: At = "n", step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label",
  at,
  label,
  labelAt,
  tone,
  ...(step && { step }),
});
const fig = (alt: string, h: number, elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y: [0, h] }, elements });

// ---- The book's flower (activity diagram, page 2), its eight blank boxes filled in ---------------------------

type FlowerPart = "anther" | "filament" | "petal" | "stigma" | "style" | "sepal" | "ovule" | "ovary";
const FLOWER_BOXES: Record<FlowerPart, { at: Pt; w: number; h: number; label: string }> = {
  anther: { at: [2.12, 6.73], w: 2.71, h: 0.69, label: "Anther" },
  filament: { at: [1.14, 5.72], w: 2.13, h: 0.69, label: "Filament" },
  petal: { at: [0.94, 4.68], w: 1.88, h: 0.69, label: "Petal" },
  stigma: { at: [7.41, 6.86], w: 3.32, h: 0.52, label: "Stigma" },
  style: { at: [8.57, 5.9], w: 2.74, h: 0.69, label: "Style" },
  sepal: { at: [2.27, 0.9], w: 2.62, h: 0.72, label: "Sepal" },
  ovule: { at: [8.38, 1.6], w: 2.59, h: 0.69, label: "Ovule" },
  ovary: { at: [6.81, 0.72], w: 2.59, h: 0.69, label: "Ovary" },
};

/** The book's flower with the named parts labelled in its own boxes, each at its step (0 = from the start). */
export function flowerFigure(alt: string, parts: Partial<Record<FlowerPart, number | [number, Tone]>>): Figure {
  const base = bookFigure({ src: "/figures/reproduction-in-plants/flower.webp", ratio: 1.405, book: BALBHARATI_XII_BIO, fig: "page 2", alt });
  const labels = (Object.keys(parts) as FlowerPart[]).map((p) => {
    const v = parts[p]!;
    const [step, tone] = Array.isArray(v) ? v : [v, undefined];
    const b = FLOWER_BOXES[p];
    return box(b.at, b.w, b.label, step, tone, b.h);
  });
  return { ...base, elements: [...base.elements, ...labels] };
}

// ---- C01 Asexual reproduction ------------------------------------------------------------------------------

export const asexualIdea = fig(
  "A parent plant with arrows, by mitosis, to three clones; below, the four parts plants propagate from: root, stem, leaf and bud",
  5.2,
  [
    box([5, 4.6], 3, "Parent plant", 1),
    arrow([4.2, 4.25], [2.6, 2.75], 2),
    arrow([5, 4.25], [5, 2.75], 2),
    arrow([5.8, 4.25], [7.4, 2.75], 2),
    text([6.65, 4.6], "by mitosis", "e", 2),
    box([2.2, 2.4], 2, "Clone", 3, "good"),
    box([5, 2.4], 2, "Clone", 3, "good"),
    box([7.8, 2.4], 2, "Clone", 3, "good"),
    text([5, 1.15], "Vegetative propagation from:", "n", 4),
    box([1.4, 0.55], 1.9, "Root", 4, "muted"),
    box([3.8, 0.55], 1.9, "Stem", 4, "muted"),
    box([6.2, 0.55], 1.9, "Leaf", 4, "muted"),
    box([8.6, 0.55], 1.9, "Bud", 4, "muted"),
  ],
);

export const naturalMethods = fig(
  "A table of natural vegetative organs and examples: runner, grass and strawberry; rhizome, ginger; stem tuber, potato; bulb, onion; leaf buds, Bryophyllum",
  4.8,
  [
    text([2.6, 4.25], "organ", "n"),
    text([7.2, 4.25], "example", "n"),
    box([2.6, 3.80], 4, "Runner", 1),
    box([7.2, 3.80], 4.4, "grass, strawberry", 1, "muted"),
    box([2.6, 3.00], 4, "Rhizome", 2),
    box([7.2, 3.00], 4.4, "ginger", 2, "muted"),
    box([2.6, 2.20], 4, "Stem tuber", 2),
    box([7.2, 2.20], 4.4, "potato", 2, "muted"),
    box([2.6, 1.40], 4, "Bulb", 2),
    box([7.2, 1.40], 4.4, "onion", 2, "muted"),
    box([2.6, 0.60], 4, "Leaf buds", 3),
    box([7.2, 0.60], 4.4, "Bryophyllum", 3, "muted"),
  ],
);

// ---- C02 Flower parts -------------------------------------------------------------------------------------

export const flowerWhorls = fig(
  "A flower branching into its four whorls: calyx (sepals), corolla (petals), androecium (stamens) and gynoecium (pistils)",
  3.3,
  [
    box([5, 2.7], 2.4, "Flower", 1),
    line([4.4, 2.4], [1.2, 1.3], 1),
    line([4.8, 2.4], [3.73, 1.3], 1),
    line([5.2, 2.4], [6.27, 1.3], 1),
    line([5.6, 2.4], [8.8, 1.3], 1),
    box([6.27, 1.0], 2.4, "Androecium", 2),
    text([6.27, 0.55], "stamens", "s", 2),
    box([8.8, 1.0], 2.3, "Gynoecium", 3),
    text([8.8, 0.55], "pistils", "s", 3),
    box([1.2, 1.0], 2.3, "Calyx", 4, "muted"),
    text([1.2, 0.55], "sepals", "s", 4),
    box([3.73, 1.0], 2.3, "Corolla", 4, "muted"),
    text([3.73, 0.55], "petals", "s", 4),
  ],
);

// ---- C03 Microsporogenesis --------------------------------------------------------------------------------

export const microsporogenesisIdea = fig(
  "An anther drawn as two lobes with two pollen sacs each; an arrow to a microspore mother cell (2n), then by meiosis to a tetrad of four microspores (n)",
  6.6,
  [
    text([5, 6.1], "anther", "n", 1),
    { kind: "ellipse", centre: [4.1, 5.4], rx: 0.9, ry: 0.65, step: 2 },
    { kind: "ellipse", centre: [5.9, 5.4], rx: 0.9, ry: 0.65, step: 2 },
    { kind: "circle", centre: [3.7, 5.4], r: 0.32, tone: "good", step: 2 },
    { kind: "circle", centre: [4.5, 5.4], r: 0.32, tone: "good", step: 2 },
    { kind: "circle", centre: [5.5, 5.4], r: 0.32, tone: "good", step: 2 },
    { kind: "circle", centre: [6.3, 5.4], r: 0.32, tone: "good", step: 2 },
    text([3.0, 5.4], "2 lobes", "w", 2),
    text([7.0, 5.4], "4 pollen sacs", "e", 2),
    arrow([5, 4.65], [5, 4.0], 3),
    box([5, 3.6], 6.2, "Microspore mother cell (2n)", 3),
    arrow([5, 3.25], [5, 2.55], 3),
    text([5.2, 2.9], "meiosis", "e", 3),
    { kind: "circle", centre: [4.62, 2.12], r: 0.34, tone: "good", step: 4 },
    { kind: "circle", centre: [5.38, 2.12], r: 0.34, tone: "good", step: 4 },
    { kind: "circle", centre: [4.62, 1.38], r: 0.34, tone: "good", step: 4 },
    { kind: "circle", centre: [5.38, 1.38], r: 0.34, tone: "good", step: 4 },
    text([5, 0.9], "tetrad of 4 microspores (n)", "s", 4),
  ],
);

// ---- C04 Male gametophyte ---------------------------------------------------------------------------------

export const maleGametophyteFlow = fig(
  "A microspore (n) dividing by mitosis 1 into a vegetative cell and a generative cell; the generative cell, by mitosis 2, gives 2 male gametes, often in the pollen tube; the vegetative cell grows the pollen tube",
  4.9,
  [
    box([5, 4.4], 3.2, "Microspore (n)"),
    arrow([4.4, 4.08], [3.0, 3.35], 1),
    arrow([5.6, 4.08], [7.0, 3.35], 1),
    text([6.75, 4.4], "mitosis 1", "e", 1),
    box([2.6, 3.0], 3.6, "Vegetative cell", 1),
    box([7.4, 3.0], 3.6, "Generative cell", 1),
    arrow([7.4, 2.68], [7.4, 1.85], 2),
    text([7.55, 2.27], "mitosis 2", "e", 2),
    box([7.4, 1.5], 3.4, "2 male gametes", 2, "good"),
    text([7.4, 1.08], "often in the pollen tube", "s", 3),
    arrow([2.6, 2.68], [2.6, 1.85], 4),
    box([2.6, 1.5], 3, "Pollen tube", 4, "muted"),
  ],
);

/** A vertical chain of boxes joined by labelled arrows, centred on x = 5. */
function chain(alt: string, items: { label: string; w: number; step?: number; tone?: Tone }[], links: { label: string; step?: number }[], foot?: { label: string; step?: number }): Figure {
  const gap = 1.4;
  const top = (items.length - 1) * gap + (foot ? 1.5 : 0.7);
  const els: FigureElement[] = [];
  items.forEach((it, i) => {
    const y = top - i * gap;
    els.push(box([5, y], it.w, it.label, it.step, it.tone));
    const l = links[i];
    if (l && i < items.length - 1) {
      els.push(arrow([5, y - 0.33], [5, y - gap + 0.33], l.step));
      els.push(text([5.2, y - gap / 2], l.label, "e", l.step));
    }
  });
  if (foot) els.push(text([5, top - (items.length - 1) * gap - 0.6], foot.label, "s", foot.step));
  return fig(alt, top + 0.6, els);
}

export const maleGameteCount = chain(
  "A chain: 1 meiosis of one microspore mother cell, times 4, gives 4 pollen grains, times 2, gives 8 male gametes; below, meioses = male gametes ÷ 8",
  [
    { label: "1 meiosis (1 MMC)", w: 4.2, step: 1 },
    { label: "4 pollen grains", w: 3.6, step: 1 },
    { label: "8 male gametes", w: 3.6, step: 2, tone: "good" },
  ],
  [{ label: "× 4", step: 1 }, { label: "× 2", step: 2 }],
  { label: "meioses = male gametes ÷ 8", step: 3 },
);

export const maleGameteWorked = chain(
  "A chain: 48 male gametes, divided by 2, are 24 pollen grains, divided by 4, are 6 meioses",
  [
    { label: "48 male gametes", w: 3.8 },
    { label: "24 pollen grains", w: 3.8, step: 1 },
    { label: "6 meioses", w: 2.8, step: 2, tone: "good" },
  ],
  [{ label: "÷ 2", step: 1 }, { label: "÷ 4", step: 2 }],
);

// ---- C05 Ovule and megasporogenesis -----------------------------------------------------------------------

/** One seed (or n, or 100) traced to its female and male meioses. */
function seedMeioses(alt: string, top: string, female: [string, string], male: [string, string], total: string): Figure {
  return fig(alt, 4.5, [
    box([5, 3.9], 3, top),
    line([4.3, 3.6], [2.6, 3.0], 1),
    line([5.7, 3.6], [7.4, 3.0], 2),
    box([2.6, 2.7], 4, female[0], 1),
    text([2.6, 2.25], female[1], "s", 1),
    box([7.4, 2.7], 4, male[0], 2),
    text([7.4, 2.25], male[1], "s", 2),
    box([5, 0.7], 5.8, total, 3, "good"),
  ]);
}

export const seedMeiosesFormal = seedMeioses(
  "One seed traced to one embryo sac, 1 meiosis on the female side, and one pollen grain, a quarter of a meiosis on the male side; so n seeds need n + n/4 meioses",
  "1 seed",
  ["1 embryo sac", "1 meiosis (female)"],
  ["1 pollen grain", "¼ meiosis (male)"],
  "n seeds: n + n/4 meioses",
);

export const seedMeiosesWorked = seedMeioses(
  "100 seeds traced to 100 embryo sacs, 100 meioses, and 100 pollen grains, 100 ÷ 4 = 25 meioses; in all 100 + 25 = 125",
  "100 seeds",
  ["100 embryo sacs", "100 meioses"],
  ["100 pollen grains", "100 ÷ 4 = 25 meioses"],
  "100 + 25 = 125",
);

// ---- C07 Pollination --------------------------------------------------------------------------------------

export const pollinationKinds = fig(
  "Plant A with two flowers and plant B with one: an arc over one flower of A is autogamy, an arrow between A's two flowers is geitonogamy, an arrow from A to B's flower is xenogamy",
  4.6,
  [
    line([2.75, 0.9], [0.9, 2.55]),
    line([2.75, 0.9], [4.6, 2.55]),
    line([8.0, 0.9], [8.0, 2.55]),
    { kind: "circle", centre: [0.9, 3.0], r: 0.45 },
    { kind: "circle", centre: [4.6, 3.0], r: 0.45 },
    { kind: "circle", centre: [8.0, 3.0], r: 0.45 },
    text([2.75, 0.8], "plant A", "s"),
    text([8.0, 0.8], "plant B", "s"),
    { kind: "arc", centre: [0.9, 3.0], r: 0.7, from: 20, to: 160, tone: "good", step: 2 },
    text([1.25, 3.75], "autogamy", "n", 2, "good"),
    arrow([1.4, 3.0], [4.1, 3.0], 3, "good"),
    text([2.75, 2.62], "geitonogamy", "s", 3, "good"),
    arrow([5.1, 3.0], [7.5, 3.0], 4, "good"),
    text([6.3, 3.15], "xenogamy", "n", 4, "good"),
  ],
);

export const pollinationTable = fig(
  "A table of the three kinds: autogamy, pollen from the same flower, like selfing; geitonogamy, from the same plant, like selfing; xenogamy, from another plant, new genes",
  3.9,
  [
    text([1.6, 3.15], "pollination", "n"),
    text([4.95, 3.15], "pollen from", "n"),
    text([8.35, 3.15], "genetically", "n"),
    box([1.6, 2.7], 3, "Autogamy"),
    box([4.95, 2.7], 3.3, "same flower", undefined, "muted"),
    box([8.35, 2.7], 3.1, "like selfing", undefined, "muted"),
    box([1.6, 1.9], 3, "Geitonogamy", 1),
    box([4.95, 1.9], 3.3, "same plant", 1, "muted"),
    box([8.35, 1.9], 3.1, "like selfing", 2, "bad"),
    box([1.6, 1.1], 3, "Xenogamy", 3),
    box([4.95, 1.1], 3.3, "another plant", 3, "muted"),
    box([8.35, 1.1], 3.1, "new genes", 3, "good"),
  ],
);

export const pollinationAgents = fig(
  "A table of agents: wind, light dry pollen and feathery stigma; water, Vallisneria and Zostera; insects, bright petals, scent and nectar; birds and bats also carry pollen",
  4.5,
  [
    text([1.375, 3.75], "agent", "n"),
    text([6.35, 3.75], "adaptations or examples", "n"),
    box([1.375, 3.3], 2.56, "Wind", 1),
    box([6.35, 3.3], 7.25, "light dry pollen, feathery stigma", 1, "muted"),
    box([1.375, 2.5], 2.56, "Water", 2),
    box([6.35, 2.5], 7.25, "Vallisneria, Zostera", 2, "muted"),
    box([1.375, 1.7], 2.56, "Insects", 3),
    box([6.35, 1.7], 7.25, "bright petals, scent, nectar", 3, "muted"),
    box([1.375, 0.9], 2.56, "Birds, bats", 4),
    box([6.35, 0.9], 7.25, "also carry pollen", 4, "muted"),
  ],
);

// ---- C08 Outbreeding devices ------------------------------------------------------------------------------

export const outbreedingIdea = fig(
  "Repeated self-pollination leads to inbreeding depression; outbreeding devices lead to cross-pollination",
  5.6,
  [
    box([5, 5.0], 5.8, "Repeated self-pollination", 1),
    arrow([5, 4.67], [5, 4.03], 1),
    box([5, 3.7], 5, "Inbreeding depression", 1, "bad"),
    box([5, 2.2], 4.6, "Outbreeding devices", 2),
    arrow([5, 1.87], [5, 1.23], 2),
    box([5, 0.9], 4.2, "Cross-pollination", 2, "good"),
  ],
);

export const outbreedingDevices = fig(
  "Four outbreeding devices: unisexuality, male and female plants; dichogamy, different times; herkogamy, a physical barrier; self-incompatibility, a genetic block",
  4.4,
  [
    box([2.5, 3.6], 4.5, "Unisexuality", 1),
    text([2.5, 3.2], "male, female plants", "s", 1),
    box([7.5, 3.6], 4.5, "Dichogamy", 2),
    text([7.5, 3.2], "different times", "s", 2),
    box([2.5, 1.5], 4.5, "Herkogamy", 3),
    text([2.5, 1.1], "physical barrier", "s", 3),
    box([7.5, 1.5], 4.5, "Self-incompatibility", 4),
    text([7.5, 1.1], "genetic block", "s", 4),
  ],
);

export const pollenPistil = fig(
  "Pollen lands on the stigma; proteins decide whether it is compatible: yes, a pollen tube grows; no, it is rejected",
  4.8,
  [
    box([5, 4.2], 5.1, "Pollen lands on stigma", 1),
    arrow([5, 3.87], [5, 3.13], 2),
    box([5, 2.8], 4.9, "Proteins: compatible?", 2),
    arrow([4.0, 2.47], [2.9, 1.63], 3, "good"),
    text([3.2, 2.1], "yes", "w", 3, "good"),
    arrow([6.0, 2.47], [7.1, 1.63], 3, "bad"),
    text([6.8, 2.1], "no", "e", 3, "bad"),
    box([2.6, 1.3], 4, "Pollen tube grows", 3, "good"),
    box([7.4, 1.3], 2.6, "Rejected", 3, "bad"),
  ],
);

export const herkogamyFlower = fig(
  "A flower drawn simply: an ovary, a long style with the stigma at its top, and two stamens whose anthers sit well below the stigma; a dashed line marks the gap between them: herkogamy",
  5.2,
  [
    { kind: "ellipse", centre: [5, 1.6], rx: 0.7, ry: 0.5, tone: "muted" },
    { kind: "segment", from: [5, 2.1], to: [5, 4.45] },
    { kind: "circle", centre: [5, 4.7], r: 0.25, label: "stigma", labelAt: "e" },
    { kind: "segment", from: [4.4, 1.5], to: [3.9, 2.6], tone: "muted" },
    { kind: "segment", from: [5.6, 1.5], to: [6.1, 2.6], tone: "muted" },
    { kind: "ellipse", centre: [3.9, 2.85], rx: 0.18, ry: 0.28 },
    { kind: "ellipse", centre: [6.1, 2.85], rx: 0.18, ry: 0.28, label: "anthers", labelAt: "e" },
    { kind: "segment", from: [3.0, 2.85], to: [3.0, 4.7], dashed: true, tone: "bad", step: 1 },
    text([2.85, 3.78], "kept apart", "w", 1, "bad"),
    text([5, 0.9], "Herkogamy", "s", 2, "good"),
  ],
);

// ---- C09 Double fertilization -----------------------------------------------------------------------------

export const twoFusions = fig(
  "Two fusions: male gamete 1 (n) plus egg (n), by syngamy, gives the zygote (2n); male gamete 2 (n) plus the secondary nucleus (2n), by triple fusion, gives the primary endosperm nucleus, PEN (3n)",
  4.8,
  [
    box([2.5, 4.1], 4, "Male gamete 1 (n)", 1),
    text([2.5, 3.2], "+", "n", 1),
    box([2.5, 2.8], 4, "Egg (n)", 1),
    arrow([2.5, 2.47], [2.5, 1.53], 2),
    text([2.3, 2.0], "syngamy", "w", 2),
    box([2.5, 1.2], 3, "Zygote (2n)", 2, "good"),
    box([7.3, 4.1], 4.4, "Male gamete 2 (n)", 3),
    text([7.3, 3.2], "+", "n", 3),
    box([7.3, 2.8], 5.0, "Secondary nucleus (2n)", 3),
    arrow([7.3, 2.47], [7.3, 1.53], 3),
    text([7.1, 2.0], "triple fusion", "w", 3),
    box([7.3, 1.2], 3, "PEN (3n)", 3, "good"),
    text([7.2, 0.75], "primary endosperm nucleus", "s", 3),
  ],
);

export const ploidyTable = fig(
  "A table of ploidy: zygote and embryo 2n, 16 when 2n = 16; endosperm 3n, 24; egg, synergids and antipodals n, 8",
  3.9,
  [
    text([7.1, 3.45], "ploidy", "n"),
    text([8.95, 3.45], "2n = 16", "n"),
    box([3.2, 3.0], 6, "Zygote, embryo", 1),
    box([7.1, 3.0], 1.4, "2n", 1, "muted"),
    box([8.95, 3.0], 1.9, "16", 1, "muted"),
    box([3.2, 2.2], 6, "Endosperm", 2),
    box([7.1, 2.2], 1.4, "3n", 2, "good"),
    box([8.95, 2.2], 1.9, "24", 2, "good"),
    box([3.2, 1.4], 6, "Egg, synergids, antipodals", 3),
    box([7.1, 1.4], 1.4, "n", 3, "muted"),
    box([8.95, 1.4], 1.9, "8", 3, "muted"),
  ],
);

// ---- C10 Endosperm and embryo -----------------------------------------------------------------------------

export const endospermEmbryoIdea = fig(
  "The primary endosperm nucleus, PEN (3n), divides first into the endosperm; the zygote (2n) then grows into the embryo, which the endosperm feeds",
  3.6,
  [
    text([2.9, 3.0], "primary endosperm nucleus", "n", 1),
    box([2.9, 2.6], 3, "PEN (3n)", 1),
    arrow([2.9, 2.27], [2.9, 0.93], 2),
    text([3.1, 1.6], "first", "e", 2),
    box([2.9, 0.6], 3, "Endosperm", 2, "good"),
    box([7.6, 2.6], 3, "Zygote (2n)", 3),
    arrow([7.6, 2.27], [7.6, 0.93], 3),
    text([7.8, 1.6], "then", "e", 3),
    box([7.6, 0.6], 2.6, "Embryo", 3, "good"),
    arrow([4.5, 0.6], [6.2, 0.6], 3),
    text([5.35, 0.75], "feeds", "n", 3),
  ],
);

// ---- C11 Seed and fruit -----------------------------------------------------------------------------------

export const seedFruitIdea = fig(
  "After fertilization: the ovule becomes the seed, the ovary becomes the fruit, and the ovary wall becomes the pericarp",
  3.8,
  [
    text([2.6, 3.25], "flower", "n", 1),
    text([7.4, 3.25], "after fertilization", "n", 1),
    box([2.6, 2.7], 3.2, "Ovule", 2),
    arrow([4.3, 2.7], [5.7, 2.7], 2),
    box([7.4, 2.7], 3.2, "Seed", 2, "good"),
    box([2.6, 1.7], 3.2, "Ovary", 3),
    arrow([4.3, 1.7], [5.7, 1.7], 3),
    box([7.4, 1.7], 3.2, "Fruit", 3, "good"),
    box([2.6, 0.7], 3.2, "Ovary wall", 3),
    arrow([4.3, 0.7], [5.7, 0.7], 3),
    box([7.4, 0.7], 3.2, "Pericarp", 3, "good"),
  ],
);

export const ovuleToSeed = fig(
  "Ovule parts and what they become in the seed: outer integument, testa; inner integument, tegmen; zygote, embryo; primary endosperm nucleus, endosperm; funicle, stalk and hilum; micropyle, micropyle",
  5.6,
  (
    [
      ["Outer integument", "Testa", 1],
      ["Inner integument", "Tegmen", 1],
      ["Zygote", "Embryo", 2],
      ["Primary endosperm nucleus", "Endosperm", 2],
      ["Funicle", "Stalk, hilum", 3],
      ["Micropyle", "Micropyle", 4],
    ] as const
  ).flatMap(([from, to, step], i): FigureElement[] => {
    const y = 5.0 - i * 0.85;
    return [box([3.0, y], 5.6, from, step), arrow([5.9, y], [6.8, y], step), box([8.4, y], 3, to, step, "good")];
  }),
);

// ---- C12 Apomixis and polyembryony ------------------------------------------------------------------------

export const apomixisIdea = fig(
  "Usually fertilization gives seed and fruit; apomixis gives a seed with no fertilization; polyembryony is many embryos in one seed; parthenocarpy gives a fruit with no fertilization",
  4.0,
  [
    box([5, 3.4], 8, "Usual: fertilization → seed + fruit", 1, "muted"),
    box([2.15, 2.3], 3.5, "Apomixis", 2),
    box([7.0, 2.3], 5.4, "seed, no fertilization", 2, "muted"),
    box([2.15, 1.4], 3.5, "Polyembryony", 3),
    box([7.0, 1.4], 5.4, "many embryos in one seed", 3, "muted"),
    box([2.15, 0.5], 3.5, "Parthenocarpy", 4),
    box([7.0, 0.5], 5.4, "fruit, no fertilization", 4, "muted"),
  ],
);

export const apomixisFormal = fig(
  "Apomixis: no meiosis and no syngamy gives a clone of the parent. Adventive polyembryony: a nucellus cell (2n) grows into an extra embryo (2n), true to type",
  4.8,
  [
    text([2.6, 4.1], "apomixis", "n", 1),
    box([2.6, 3.6], 5, "No meiosis, no syngamy", 1),
    arrow([2.6, 3.27], [2.6, 2.53], 2),
    box([2.6, 2.2], 4.4, "Clone of the parent", 2, "good"),
    text([7.5, 4.1], "adventive polyembryony", "n", 3),
    box([7.5, 3.6], 4.2, "Nucellus cell (2n)", 3),
    arrow([7.5, 3.27], [7.5, 2.53], 3),
    box([7.5, 2.2], 4.2, "Extra embryo (2n)", 3),
    arrow([7.5, 1.87], [7.5, 1.13], 4),
    box([7.5, 0.8], 3.2, "True to type", 4, "good"),
  ],
);

export const parthenocarpy = fig(
  "The ovary, unfertilized, grows into a seedless fruit, as in some bananas, pineapple and papaya; a hormone spray can induce it",
  3.7,
  [
    box([1.5, 2.0], 2.2, "Ovary", 1),
    arrow([2.8, 2.0], [5.9, 2.0], 1),
    text([4.35, 1.85], "unfertilized", "s", 1),
    box([7.8, 2.0], 3.4, "Seedless fruit", 1, "good"),
    text([5, 0.8], "banana, pineapple, papaya", "s", 2),
    box([4.35, 3.2], 3.2, "Hormone spray", 3, "muted"),
    arrow([4.35, 2.87], [4.35, 2.15], 3),
  ],
);

// ---- C13 Artificial hybridisation and false fruits ---------------------------------------------------------

type Flower = { step?: number; anthers?: boolean; cut?: boolean; pollen?: boolean; bag?: boolean };
/** A flower cut open: petals, the pistil and, unless cut away, two stamens. */
const cutFlower = (x: number, y: number, o: Flower): FigureElement[] => {
  const s = { step: o.step };
  return [
    { kind: "curve", points: [[x - 0.25, y - 0.9], [x - 0.75, y - 0.3], [x - 0.8, y + 0.5]], tone: "muted", ...s },
    { kind: "curve", points: [[x + 0.25, y - 0.9], [x + 0.75, y - 0.3], [x + 0.8, y + 0.5]], tone: "muted", ...s },
    { kind: "ellipse", centre: [x, y - 0.65], rx: 0.22, ry: 0.3, tone: "good", ...s },
    D.line([x, y - 0.35], [x, y + 0.45], { ...s, tone: "good" }),
    { kind: "point", at: [x, y + 0.5], tone: "good", ...s },
    ...(o.anthers ? [-1, 1].flatMap((d) => [D.line([x + d * 0.2, y - 0.7], [x + d * 0.42, y + 0.2], { ...s, tone: "bad" }), D.box([x + d * 0.42, y + 0.33], 0.2, 0.3, undefined, { ...s, tone: "bad" })]) : []),
    ...(o.cut ? [-1, 1].map((d) => D.line([x + d * 0.2, y - 0.7], [x + d * 0.42, y + 0.2], { ...s, tone: "bad", dashed: true })) : []),
    ...(o.pollen ? [[-0.18, 0.75], [0.05, 0.85], [0.22, 0.7]].map(([a, b]): FigureElement => ({ kind: "point", at: [x + a, y + b], small: true, tone: "bad", ...s })) : []),
    ...(o.bag ? [D.box([x, y], 1.95, 2.3, undefined, { ...s, tone: "accent" })] : []),
  ];
};
const strawberry = (x: number, y: number, k: number, step?: number): FigureElement[] => [
  D.area([[x, y - 1.1 * k], [x - 0.75 * k, y - 0.1 * k], [x - 0.8 * k, y + 0.5 * k], [x - 0.35 * k, y + 0.85 * k], [x + 0.35 * k, y + 0.85 * k], [x + 0.8 * k, y + 0.5 * k], [x + 0.75 * k, y - 0.1 * k]], { step, tone: "bad" }),
  ...[[-0.4, 0.45], [0.05, 0.5], [0.45, 0.4], [-0.3, 0], [0.2, 0], [-0.05, -0.5]].map(([a, b]): FigureElement => ({ kind: "point", at: [x + a * k, y + b * k], small: true, tone: "good", ...(step && { step }) })),
];

export const crossIdea = D.fig("A breeder carries pollen from the chosen male parent to the stigma of the female parent. After fertilization the ovary alone gives a true fruit; ovary and thalamus together give a false fruit", 6.6,
  D.tag([2, 5.6], "male parent", { step: 1, tone: "accent" }), D.tag([7.9, 5.6], "female parent", { step: 1, tone: "good" }),
  D.arrow([3.5, 5.6], [6.2, 5.6], { step: 2 }), D.text([4.85, 6.05], "breeder", { step: 2, tone: "muted" }), D.text([4.85, 5.1], "chosen pollen", { step: 3, tone: "bad" }),
  D.flow(3.2, ["ovary", "true fruit"], { step: 4 }), D.flow(1.5, ["ovary + thalamus", "false fruit"], { step: 5, tone: "bad" }));

export const emasculationSteps = D.fig("Four flowers in a row. First the anthers are cut out of the bud. Then a bag covers the flower. Then chosen pollen is dusted on the stigma. Then the bag goes back on. A female flower starts at the second step", 6,
  cutFlower(1.3, 3.8, { step: 1, cut: true }), D.text([1.3, 2.2], "cut anthers", { step: 1, tone: "bad" }),
  cutFlower(3.8, 3.8, { step: 2, bag: true }), D.text([3.8, 2.2], "bag", { step: 2, tone: "accent" }),
  cutFlower(6.2, 3.8, { step: 3, pollen: true }), D.text([6.2, 2.2], "dust pollen", { step: 3 }),
  cutFlower(8.7, 3.8, { step: 4, pollen: true, bag: true }), D.text([8.7, 2.2], "bag again", { step: 4, tone: "accent" }),
  D.text([5, 1], "female flowers: start at the bag", { step: 5, tone: "muted" }));

export const breedingWhy = D.fig("A high-yield plant crossed with a disease-resistant one gives a hybrid with both characters, often stronger than either parent", 6,
  D.tag([2.4, 5.2], "high yield", { step: 1, tone: "accent" }), D.text([4.65, 5.2], "×", { step: 1 }), D.tag([7.4, 5.2], "resists disease", { step: 1, tone: "good" }),
  D.text([5, 4.2], "both parents known", { step: 2, tone: "muted" }), D.arrow([5, 3.9], [5, 3], { step: 3 }),
  D.tag([5, 2.5], "hybrid: often stronger", { step: 3, tone: "bad" }), D.text([5, 1.3], "a new crop variety", { step: 4 }));

export const falseFruits = D.fig("A mango: all of it grows from the ovary, a true fruit. A strawberry: the red flesh is thalamus and the dots are tiny true fruits. An apple cut open: the flesh is thalamus, and the core around the seeds comes from the ovary", 6,
  { kind: "ellipse", centre: [1.6, 3.9], rx: 0.95, ry: 1.2, tone: "good", step: 1 }, { kind: "ellipse", centre: [1.6, 3.8], rx: 0.4, ry: 0.65, tone: "muted", step: 1 }, D.text([1.6, 2.1], "mango", { step: 1 }), D.text([1.6, 1.3], "all ovary", { step: 1, tone: "good" }),
  D.text([6.6, 5.6], "thalamus joins in", { step: 2, tone: "bad" }),
  strawberry(5, 3.9, 1.1, 3), D.text([5, 2.1], "strawberry", { step: 3 }), D.text([5, 1.3], "thalamus", { step: 3, tone: "bad" }),
  D.circle([8.4, 3.8], 1.2, { step: 4, tone: "bad" }), D.circle([8.4, 3.8], 0.55, { step: 4, tone: "good", dashed: true }), { kind: "ellipse", centre: [8.25, 3.8], rx: 0.1, ry: 0.2, tone: "muted", step: 4 }, { kind: "ellipse", centre: [8.55, 3.8], rx: 0.1, ry: 0.2, tone: "muted", step: 4 }, D.line([8.4, 5], [8.5, 5.3], { step: 4 }),
  D.text([8.4, 2.1], "apple", { step: 4 }), D.text([8.4, 1.3], "core: ovary", { step: 4, tone: "good" }));

export const strawberryWorked = D.fig("A strawberry: red flesh from the thalamus, with small dots that are achenes, each a tiny true fruit", 4.6,
  strawberry(2.8, 2.5, 1.7, 1), D.line([3.7, 2.7], [5.3, 3.5], { step: 1 }), D.text([7.2, 3.5], "flesh: thalamus", { step: 1, tone: "bad" }),
  D.line([3.14, 2.5], [5.3, 1.5], { step: 2 }), D.text([7.3, 1.5], "dot: a true fruit", { step: 2, tone: "good" }));
