import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * The Z-scheme of the light reaction, drawn after the textbook's figure on page 216 (its own picture is too
 * small to read on a screen). Higher on the figure = more energetic electron. Each part is a group that a
 * concept shows at a step of its own, or leaves out.
 */
export type ZGroup = "centres" | "excite" | "chain" | "water" | "products";

const box = (at: Pt, w: number, label: string, tone?: FigureElement["tone"]): FigureElement => ({ kind: "box", at, w, h: 0.55, label, ...(tone && { tone }) });
const arrow = (from: Pt, to: Pt, tone?: FigureElement["tone"]): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }) });
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"] = "n"): FigureElement => ({ kind: "label", at, label, labelAt, tone: "muted" });

const GROUPS: Record<ZGroup, FigureElement[]> = {
  centres: [box([2.2, 1.7], 1.3, "P680"), text([2.2, 1.42], "PS-II", "s"), box([6.9, 2.3], 1.3, "P700"), text([6.9, 2.02], "PS-I", "s")],
  excite: [
    arrow([2.2, 2.0], [2.2, 4.45], "good"),
    text([2.2, 3.2], "light", "w"),
    box([2.2, 4.75], 1.4, "P680*"),
    arrow([6.9, 2.6], [6.9, 5.65], "good"),
    text([6.9, 4.1], "light", "w"),
    box([6.9, 5.95], 1.4, "P700*"),
  ],
  chain: [
    arrow([2.95, 4.6], [3.35, 4.1]),
    box([3.8, 3.85], 1.2, "PQ"),
    arrow([4.2, 3.55], [4.55, 3.25]),
    box([5.2, 3.0], 1.8, "Cyt b₆f"),
    arrow([5.75, 2.7], [6.05, 2.55]),
    text([5.95, 2.45], "PC", "sw"),
  ],
  water: [box([0.75, 0.55], 1.05, "H₂O", "muted"), arrow([1.15, 0.85], [1.65, 1.4]), text([1.3, 0.45], "O₂ + H⁺ out", "e")],
  products: [
    arrow([7.65, 5.85], [8.1, 5.45]),
    box([8.5, 5.15], 0.9, "Fd"),
    arrow([8.6, 4.85], [8.75, 4.35]),
    box([8.9, 4.05], 1.7, "NADPH₂", "good"),
    text([5.2, 3.6], "ATP", "n"),
  ],
};

/** The Z-scheme, each group at its step (0 = shown from the start); groups not listed are left out. */
export function zScheme(alt: string, steps: Partial<Record<ZGroup, number>>): Figure {
  const elements = (Object.keys(steps) as ZGroup[]).flatMap((g) =>
    GROUPS[g].map((el) => (steps[g] ? { ...el, step: steps[g] } : el)),
  );
  return { alt, axes: "none", view: { x: [0, 10], y: [0, 6.6] }, elements };
}
