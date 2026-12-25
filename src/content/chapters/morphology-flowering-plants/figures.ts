import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Morphology of Flowering Plants: simple schematics the book has no figure for (a stem tendril,
 * the two kinds of inflorescence side by side, the parts of a dicot seed) and the floral-formula symbols. The
 * book's own pictures are cropped (public/figures/morphology-flowering-plants/). Steps match the points of the
 * slide each figure sits on.
 */

type Tone = FigureElement["tone"];
const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone): FigureElement => ({ kind: "box", at, w, h: 0.7, label, ...st(step), ...(tone && { tone }) });
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"] = "n", step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });
const line = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "segment", from, to, ...st(step), ...(tone && { tone }) });
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...st(step), ...(tone && { tone }) });
/** A spiral round `c`, starting at its left and shrinking from radius r over `turns` turns (a tendril's coil). */
const coil = (c: Pt, r: number, turns: number): Pt[] =>
  Array.from({ length: turns * 16 + 1 }, (_, i) => {
    const a = Math.PI - (i / 16) * 2 * Math.PI;
    const rr = r * (1 - (0.75 * i) / (turns * 16));
    return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)] as Pt;
  });
const flower = (centre: Pt, r: number, step?: number, tone?: Tone): FigureElement => ({ kind: "circle", centre, r, ...st(step), ...(tone && { tone }) });

/** A stem with a leaf at its node and a coiled tendril growing from the axil (the worked example's stem tendril). */
export function stemTendril(alt: string, steps: { axil?: number; tendril?: number } = {}): Figure {
  return {
    alt,
    axes: "none",
    view: { x: [0, 10], y: [0, 6] },
    elements: [
      line([3, 0.3], [3, 5.7], undefined, "good"),
      text([2.85, 1.3], "stem", "w"),
      { kind: "point", at: [3, 3], label: "node", labelAt: "w" },
      line([3, 3], [5, 3.2], undefined, "good"),
      { kind: "area", points: [[5, 3.2], [5.9, 3.9], [7.2, 4.2], [8.8, 4.1], [7.9, 3.4], [6.6, 2.9], [5.6, 2.9]], label: "leaf", tone: "good" },
      text([3.6, 3.55], "axil", "e", steps.axil, "accent"),
      { kind: "curve", points: [[3.08, 3.15], [3.3, 3.8], [3.5, 4.4], [3.8, 4.85], ...coil([4.45, 4.95], 0.55, 2)], ...st(steps.tendril) },
      text([5.1, 5.5], "stem tendril", "e", steps.tendril, "accent"),
    ],
  };
}

/** Racemose (axis still growing, buds at the top, oldest flowers at the base) beside cymose (axis ends in a flower). */
export function inflorescenceKinds(alt: string, labelStep?: number): Figure {
  // Two flowers on pedicels from the axis at height y - 0.3; each pedicel stops at its flower's rim.
  const pair = (x: number, y: number, dx: number, r: number): FigureElement[] =>
    [-1, 1].flatMap((side): FigureElement[] => {
      const c: Pt = [x + side * dx, y + 0.3];
      const len = Math.hypot(dx, 0.6);
      return [line([x, y - 0.3], [c[0] - (side * dx * r) / len, c[1] - (0.6 * r) / len]), flower(c, r)];
    });
  return {
    alt,
    axes: "none",
    view: { x: [0, 10], y: [0, 6.2] },
    elements: [
      // Racemose
      line([2.5, 0.3], [2.5, 5.05]),
      ...pair(2.5, 1.3, 1.0, 0.4),
      ...pair(2.5, 2.4, 0.85, 0.3),
      ...pair(2.5, 3.4, 0.7, 0.22),
      ...pair(2.5, 4.3, 0.55, 0.14),
      flower([2.5, 5.17], 0.12),
      text([2.5, 5.75], "Racemose", "n", undefined, "accent"),
      text([3.0, 5.1], "still growing", "e", labelStep),
      text([1.5, 0.95], "oldest", "s", labelStep),
      // Cymose
      line([7.5, 0.3], [7.5, 4.43]),
      flower([7.5, 4.85], 0.42),
      ...pair(7.5, 3.3, 0.8, 0.3),
      ...pair(7.5, 2.1, 0.75, 0.2),
      text([7.5, 5.75], "Cymose", "n", undefined, "accent"),
      text([8.1, 4.85], "oldest", "e", labelStep),
      text([6.4, 2.4], "youngest", "w", labelStep),
    ],
  };
}

/** The parts of a dicot seed as a tree: seed coat (testa, tegmen) and embryo (cotyledons, axis: plumule, radicle). */
export function seedParts(alt: string): Figure {
  return {
    alt,
    axes: "none",
    view: { x: [0, 10], y: [0, 6.2] },
    elements: [
      box([5, 5.55], 1.6, "Seed", undefined, "accent"),
      line([4.4, 5.2], [2.2, 4.45], 1),
      box([1.9, 4.1], 2.4, "seed coat", 1),
      line([1.4, 3.75], [0.9, 2.95], 1),
      line([2.4, 3.75], [2.9, 2.95], 1),
      box([0.9, 2.6], 1.4, "testa", 1),
      box([2.9, 2.6], 1.6, "tegmen", 1),
      text([0.9, 2.2], "outer", "s", 1),
      text([2.9, 2.2], "inner", "s", 1),
      line([5.6, 5.2], [6.6, 4.45], 2),
      box([6.8, 4.1], 2.0, "embryo", 2, "good"),
      line([6.3, 3.75], [5.4, 2.95], 2),
      line([7.3, 3.75], [8.1, 2.95], 3),
      box([5.2, 2.6], 2.4, "cotyledons", 2, "good"),
      text([5.2, 2.2], "two", "s", 2),
      box([8.35, 2.6], 3.2, "embryonal axis", 3, "good"),
      line([7.9, 2.25], [7.2, 1.55], 3),
      line([8.8, 2.25], [9.15, 1.55], 3),
      box([7.1, 1.2], 1.9, "plumule", 3),
      box([9.15, 1.2], 1.7, "radicle", 3),
      text([7.1, 0.8], "shoot", "s", 3),
      text([9.15, 0.8], "root", "s", 3),
    ],
  };
}

/** A whole bean seed from the side: the seed coat, the hilum scar on its notch and the micropyle beside it. */
export function seedOutside(alt: string, steps: { coat?: number; hilum?: number; micropyle?: number } = {}): Figure {
  return {
    alt,
    axes: "none",
    view: { x: [0, 10], y: [0, 6] },
    elements: [
      {
        kind: "area",
        points: [[1.6, 3.2], [1.9, 4.2], [2.9, 4.95], [4.3, 5.25], [5.7, 5.25], [7.1, 4.95], [8.1, 4.2], [8.4, 3.2], [8.0, 2.2], [7.0, 1.6], [5.9, 1.65], [5.0, 2.05], [4.1, 1.65], [3.0, 1.6], [2.0, 2.2]],
        tone: "muted",
      },
      text([5, 3.4], "seed coat (testa)", "n", steps.coat, "accent"),
      { kind: "ellipse", centre: [5, 2.25], rx: 0.6, ry: 0.16, tone: "bad", ...st(steps.hilum) },
      arrow([3.5, 0.95], [4.45, 2.2], steps.hilum),
      text([3.3, 0.55], "hilum", "n", steps.hilum, "bad"),
      { kind: "point", at: [5.8, 2.0], tone: "bad", ...st(steps.micropyle) },
      arrow([6.9, 0.95], [5.9, 1.9], steps.micropyle),
      text([7.2, 0.55], "micropyle", "n", steps.micropyle, "bad"),
    ],
  };
}

/** An opened dicot seed: two cotyledons with the embryonal axis between them, plumule up and radicle down. */
export function seedInside(alt: string, steps: { cotyledons?: number; plumule?: number; radicle?: number; axis?: number } = {}): Figure {
  return {
    alt,
    axes: "none",
    view: { x: [0, 10], y: [0, 6.6] },
    elements: [
      { kind: "ellipse", centre: [3.6, 3.6], rx: 1.4, ry: 2.2, tone: "good", ...st(steps.cotyledons) },
      { kind: "ellipse", centre: [6.4, 3.6], rx: 1.4, ry: 2.2, tone: "good", ...st(steps.cotyledons) },
      text([3.6, 3.16], "cotyledon", "n", steps.cotyledons, "good"),
      text([6.4, 3.16], "cotyledon", "n", steps.cotyledons, "good"),
      line([5, 1.9], [5, 5.1], steps.axis),
      { kind: "area", points: [[5, 5.05], [4.72, 5.45], [5, 5.8], [5.28, 5.45]], tone: "accent", ...st(steps.plumule) },
      arrow([7.5, 6.35], [5.3, 5.65], steps.plumule),
      text([7.6, 6.35], "plumule", "e", steps.plumule, "accent"),
      { kind: "area", points: [[4.85, 1.95], [5.15, 1.95], [5, 1.3]], tone: "accent", ...st(steps.radicle) },
      arrow([7.5, 1.0], [5.2, 1.45], steps.radicle),
      text([7.6, 1.0], "radicle", "e", steps.radicle, "accent"),
      ...(steps.axis ? [arrow([1.8, 0.9], [4.88, 1.6], steps.axis), text([1.5, 0.85], "embryonal axis", "s", steps.axis, "accent")] : []),
    ],
  };
}

/** Each whorl's letter in a floral formula and the whorl it stands for. */
export function formulaLetters(alt: string, step?: number): Figure {
  const rows: [string, string][] = [
    ["K", "calyx (sepals)"],
    ["C", "corolla (petals)"],
    ["A", "androecium (stamens)"],
    ["G", "gynoecium (carpels)"],
  ];
  return {
    alt,
    axes: "none",
    view: { x: [0, 10], y: [0, 5.6] },
    elements: [
      ...rows.flatMap(([k, v], i): FigureElement[] => {
        const y = 5.0 - i * 1.15;
        return [box([1.6, y], 1.0, k, undefined, "accent"), arrow([2.25, y], [3.35, y], step), box([6.0, y], 5.0, v, step)];
      }),
      text([5, 0.25], "K5 = five sepals; K(5) = five fused sepals", "n", step),
    ],
  };
}

/** The floral-formula symbols, one row per point of the slide: symbol on the left, meaning on the right. */
export function formulaSymbols(alt: string): Figure {
  const rows: [string, string][] = [
    ["⊕  /  %", "actinomorphic / zygomorphic"],
    ["⚥  /  Br", "bisexual / bracteate"],
    ["K  C  P  A  G", "the whorls, outside in"],
    ["G̲  /  G̅", "superior / inferior ovary"],
    ["K(5)", "five fused sepals"],
    ["C  A", "stamens joined to petals"],
  ];
  return {
    alt,
    axes: "none",
    view: { x: [0, 10], y: [0, 6.9] },
    elements: rows.flatMap(([k, v], i): FigureElement[] => {
      const y = 6.35 - i * 1.1;
      return [box([1.85, y], 3.1, k, i + 1, "accent"), box([6.55, y], 6.1, v, i + 1)];
    }).concat(
      // One line over both letters of the last row (stamens joined to petals), as the slide's point 6 says.
      line([1.45, 6.35 - 5 * 1.1 + 0.24], [2.25, 6.35 - 5 * 1.1 + 0.24], rows.length, "accent"),
    ),
  };
}
