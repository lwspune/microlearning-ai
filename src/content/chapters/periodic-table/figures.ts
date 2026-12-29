import type { FigureElement, Pt } from "../../types.ts";
import { arrow, bars, box, fig, flow, line, plot, table, tag, text, type Look } from "../../../figures/draw.ts";
import { atom, bond, electron } from "../../../figures/molecule.ts";

/** Periodic Table's drawings (Balbharati Std XI Chemistry, Ch.7). Radii in one drawing share one scale. */

const r3 = (v: number) => Math.round(v * 1000) / 1000;
/** A blank periodic table with period 1 at `top`: `cells` boxes groups c1 to c2 of periods p1 to p2 (periods 8 and 9 are the f rows). */
const grid = (top: number, h = 0.42, w = 0.47) => {
  const cells = (c1: number, c2: number, p1: number, p2: number, label?: string, o: Look = {}): FigureElement =>
    box([r3(0.9 + ((c1 + c2) / 2 - 0.5) * w), r3(top - ((p1 + p2) / 2 - 1) * h - (p1 > 7 ? 0.2 : 0))], (c2 - c1 + 1) * w, r3((p2 - p1 + 1) * h), label, o);
  const blank: FigureElement[] = ([[1, 1, 1, 1], [18, 18, 1, 1], [1, 2, 2, 7], [13, 18, 2, 7], [3, 12, 4, 7], [4, 17, 8, 9]] as const).map(([a, b, c, d]) => cells(a, b, c, d, undefined, { tone: "muted" }));
  return { cells, blank };
};
const boxes = (x: number, y: number, fill: string[], o: Look = {}): FigureElement[] => fill.map((f, i) => box([r3(x + i * 0.7), y], 0.7, 0.65, f || undefined, o));
/** Atoms in a row, drawn to scale from their radii in pm. */
const sized = (y: number, x: number[], items: [string, number][], per100: number, o: Look = {}): FigureElement[] =>
  items.flatMap(([name, pm], i) => [{ kind: "atom", at: [x[i], y], r: r3((pm / 100) * per100), ...o } as FigureElement, text([x[i], y], name, { step: o.step })]);

export const tableIdea = (() => {
  const { cells, blank } = grid(5.2);
  return fig(
    "An outline of the periodic table. Atomic number increases left to right along each row. Seven rows are periods, eighteen columns are groups. Row 4 is marked: its valence shell is n equal to 4. The blocks: s on the left, d in the middle, p on the right, f in two rows at the bottom.",
    7,
    blank, arrow([2.6, 5.2], [8.2, 5.2], { step: 1, tone: "accent" }), text([4.5, 4.8], "atomic number Z", { step: 1 }),
    text([5.4, 6.6], "18 groups across, 7 periods down", { step: 2 }), text([1.14, 5.8], "1", { step: 2, tone: "muted" }), text([9.13, 5.8], "18", { step: 2, tone: "muted" }), [1, 2, 3, 4, 5, 6, 7].map((p) => text([0.5, r3(5.2 - (p - 1) * 0.42)], String(p), { step: 2, tone: "muted" })),
    cells(1, 18, 4, 4, undefined, { step: 3, tone: "bad" }), text([5.4, 0.4], "row 4: valence shell n = 4", { step: 3, tone: "bad" }),
    cells(1, 2, 5, 7, "s", { step: 4 }), cells(3, 12, 5, 7, "d", { step: 4 }), cells(13, 18, 5, 7, "p", { step: 4, tone: "good" }), cells(4, 17, 8, 9, "f", { step: 4 }),
  );
})();
export const periodLengths = fig(
  "Bars for the number of elements in periods 1 to 7: 2, 8, 8, 18, 18, 32 and 32. Beside them, period 6 filled from 6s with 2, 4f with 14, 5d with 10 and 6p with 6, making 32.",
  5.6,
  text([5, 5.2], "each new row, the properties repeat", { step: 1 }),
  bars([2, 8, 8, 18, 18, 32, 32].map((n, i): [string, number, Look] => [String(i + 1), n, { step: 2, tone: i === 5 ? "bad" : undefined }]), { top: 4.4, row: 0.62, left: 0.7, length: 4 }),
  [["6s", "2"], ["4f", "14"], ["5d", "10"], ["6p", "6"]].map(([a, b], i) => [box([7.2, r3(4.4 - i * 0.65)], 1, 0.6, a, { step: 3, tone: "bad" }), text([8.3, r3(4.4 - i * 0.65)], b, { step: 3 })]).flat(),
  text([7.7, 1.8], "period 6: 32", { step: 3, tone: "bad" }), text([7.6, 0.9], "4f, 5f: two rows", { step: 4 }), text([7.6, 0.4], "at the bottom", { step: 4 }),
);
export const periodFour = fig(
  "Period 4 as 18 boxes in a row: 2 for 4s, 10 for 3d and 6 for 4p.",
  3,
  Array.from({ length: 18 }, (_, i) => box([r3(0.75 + i * 0.5), 2], 0.5, 0.6, undefined, { step: 1, tone: i < 2 ? "accent" : i < 12 ? "bad" : "good" })),
  text([1, 1.3], "4s", { step: 1 }), text([4, 1.3], "3d", { step: 1, tone: "bad" }), text([8, 1.3], "4p", { step: 1, tone: "good" }), text([5, 0.5], "2 + 10 + 6 = 18", { step: 2 }),
);

export const placeIdea = (() => {
  const { cells, blank } = grid(4.6);
  return fig(
    "Placing sulfur, [Ne] 3s² 3p⁴, on an outline of the table. The valence shell 3 picks row 3; the last subshell, p, picks the p block; 6 valence electrons pick group 16.",
    6.6,
    text([5, 6.1], "[Ne] 3s² 3p⁴", { step: 1 }), blank,
    cells(1, 2, 3, 3, undefined, { step: 2 }), cells(13, 18, 3, 3, undefined, { step: 2 }), text([4.6, 4], "n = 3: period 3", { step: 2 }),
    cells(13, 18, 2, 7, undefined, { step: 3, tone: "good" }), text([7.4, 5.25], "p filled last: p block", { step: 3, tone: "good" }),
    cells(16, 16, 3, 3, "S", { step: 4, tone: "bad" }), text([3.8, 0.35], "2 + 4 = 6 valence electrons: group 16", { left: false, step: 4, tone: "bad" }),
  );
})();
export const placeRules = fig(
  "The period is the n of the valence shell. A table of group rules. s block: the valence electrons, sodium 1. p block: 10 plus the valence electrons, sulfur 16. d block: the electrons of (n minus 1)d and ns together, copper 11.",
  5.6,
  text([5, 5.2], "period = n of the valence shell", { step: 1 }),
  table(["", "group number", "example"], [["s block", "valence electrons", "Na, 3s¹: 1"], ["p block", "10 + valence", "S, 3s² 3p⁴: 16"], ["d block", "(n − 1)d + ns", "Cu: 10 + 1 = 11"]], { top: 4.4, widths: [2, 4, 3.7], steps: [2, 3, 4] }),
  text([5, 0.6], "same group, same outer shell: alike", { step: 5, tone: "good" }),
);
export const copperPlace = (() => {
  const { cells, blank } = grid(4.2);
  return fig(
    "Copper, [Ar] 3d¹⁰ 4s¹, on an outline of the table: row 4 of the d block, then group 11.",
    5,
    blank, cells(3, 12, 4, 7, undefined, { step: 1 }), cells(3, 12, 4, 4, undefined, { step: 1, tone: "good" }), text([4.6, 3.6], "period 4, d block", { step: 1, tone: "good" }), cells(11, 11, 4, 4, undefined, { step: 2, tone: "bad" }), text([5.84, 2.55], "Cu", { step: 2, tone: "bad" }), text([4.6, 4.5], "10 + 1: group 11", { step: 2, tone: "bad" }),
  );
})();

export const blocksIdea = (() => {
  const { cells, blank } = grid(6.4);
  return fig(
    "An outline of the periodic table with the blocks filled in one by one: s block, soft reactive metals; p block, metals through to noble gases; d and f blocks, metals with coloured ions.",
    7,
    blank, cells(1, 2, 2, 7, "s", { step: 2 }), cells(13, 18, 2, 7, "p", { step: 3, tone: "good" }), cells(3, 12, 4, 7, "d", { step: 4, tone: "bad" }), cells(4, 17, 8, 9, "f", { step: 4, tone: "bad" }),
    text([5, 1.75], "s: soft, reactive metals; colourless ions", { step: 2, tone: "accent" }), text([5, 1.1], "p: metals to nonmetals, noble gases", { step: 3, tone: "good" }), text([5, 0.45], "d, f: metals, often coloured ions", { step: 4, tone: "bad" }),
  );
})();
export const blocksTable = fig(
  "A table of the blocks. s: groups 1 and 2, reactive metals. p: groups 13 to 18, metals to nonmetals. d: groups 3 to 12, coloured ions. f: the bottom rows, lanthanoids and actinoids.",
  5.1,
  table(["", "where", "what they are"], [["s", "groups 1, 2", "reactive metals"], ["p", "groups 13–18", "Al, Si, P: all kinds"], ["d", "groups 3–12", "coloured ions"], ["f", "bottom rows", "4f and 5f metals"]], { top: 4.7, widths: [1, 3.6, 4.8], steps: true }),
);
export const scandiumIon = fig(
  "Two rows of five d orbital boxes. Above, an ion with one d electron, which can absorb light: coloured. Below, the scandium 3+ ion with all five boxes empty: colourless.",
  3.4,
  text([1.1, 2.6], "3d¹"), boxes(2.4, 2.6, ["↑", "", "", "", ""], { tone: "bad" }), text([6.1, 2.6], "1 e⁻: coloured", { left: true, step: 1, tone: "bad" }),
  text([1.1, 1.3], "Sc³⁺", { step: 2 }), boxes(2.4, 1.3, ["", "", "", "", ""], { step: 2 }), text([6.1, 1.3], "none: colourless", { left: true, step: 2 }),
);

export const radiiIdea = fig(
  "Atoms drawn to one scale. Top: lithium to fluorine, shrinking across the period. Middle: lithium, sodium, potassium, growing down the group. Then sodium shrinking to its cation and chlorine growing to its anion. Bottom: O²⁻, Na⁺, Mg²⁺, all with 10 electrons, getting smaller.",
  8,
  sized(7.1, [0.9, 2.1, 3.1, 4, 4.8, 5.55, 6.3], [["Li", 152], ["Be", 111], ["B", 88], ["C", 77], ["N", 74], ["O", 66], ["F", 64]], 0.42, { step: 1 }), text([8.3, 7.1], "across: smaller", { step: 1 }),
  sized(5.2, [0.9, 2.5, 4.5], [["Li", 152], ["Na", 186], ["K", 231]], 0.42, { step: 2, tone: "good" }), text([7.8, 5.2], "down: bigger", { step: 2, tone: "good" }),
  sized(3, [0.9, 2.9, 5.5, 7.5], [["Na", 186], ["Na⁺", 102], ["Cl", 99], ["Cl⁻", 181]], 0.42, { step: 3, tone: "bad" }), arrow([1.8, 3], [2.4, 3], { step: 3 }), arrow([6, 3], [6.65, 3], { step: 3 }), text([4.2, 1.95], "cation smaller, anion larger", { step: 3, tone: "bad" }),
  sized(0.8, [0.9, 2.4, 3.7], [["O²⁻", 140], ["Na⁺", 102], ["Mg²⁺", 72]], 0.42, { step: 4 }), text([7.2, 0.8], "10 e⁻: more protons, smaller", { step: 4 }),
);
export const radiiTrends = fig(
  "Atoms and ions to scale. Lithium with 3 protons against the smaller fluorine with 9. Chlorine 99, bromine 114 and iodine 133 picometres. Fe²⁺ larger than Fe³⁺. N³⁻, O²⁻, F⁻, Na⁺ and Mg²⁺ in falling size.",
  7.6,
  sized(6.7, [1.2, 3], [["Li", 152], ["F", 64]], 0.45, { step: 1 }), text([6.9, 6.7], "3 protons, then 9: tighter", { step: 1 }),
  sized(5.1, [1.2, 2.6, 4.2], [["Cl", 99], ["Br", 114], ["I", 133]], 0.45, { step: 2, tone: "good" }), text([7.6, 5.1], "99, 114, 133 pm", { step: 2, tone: "good" }),
  sized(3.6, [1.2, 2.9], [["Fe²⁺", 78], ["Fe³⁺", 65]], 0.6, { step: 3, tone: "bad" }), text([2.05, 3.6], ">", { step: 3 }), text([7, 3.6], "more charge, smaller", { step: 3, tone: "bad" }),
  sized(1.8, [1.2, 3.1, 4.9, 6.6, 8.1], [["N³⁻", 171], ["O²⁻", 140], ["F⁻", 133], ["Na⁺", 102], ["Mg²⁺", 72]], 0.5, { step: 4 }), text([5, 0.4], "all 10 electrons: 7, 8, 9, 11, 12 protons", { step: 4 }),
);
export const mgCa = fig(
  "The Mg²⁺ ion with 2 shells beside the larger Ca²⁺ ion with 3 shells, drawn to scale.",
  4,
  [["Mg²⁺", 2.8, 0.72, 2, "2 shells"], ["Ca²⁺", 7, 1, 3, "3 shells: larger"]].map(([n, x, r, k, w]) => [...Array.from({ length: k as number }, (_, i): FigureElement => ({ kind: "circle", centre: [x as number, 2.4], r: r3((1.35 * (r as number) * (i + 1)) / (k as number)), step: 1, ...(k === 3 && i === 2 && { tone: "bad" }) })), text([x as number, 0.75], n as string, { step: 1 }), text([x as number, 0.25], w as string, { step: k === 3 ? 2 : 1, tone: k === 3 ? "bad" : undefined })]).flat(),
);

export const ionisationIdea = (() => {
  const { blank } = grid(4.2, 0.34);
  return fig(
    "Top: a gaseous atom, energy goes in, and an electron leaves a positive ion. Middle: an outline of the table; ionisation enthalpy rises along a period and falls down a group. Bottom: boxes for a half-filled and a full p subshell, harder to break.",
    7.2,
    atom([1.4, 6.3], "M", 0.6, { step: 1 }), text([3.1, 6.8], "energy in", { step: 1, tone: "bad" }), arrow([2.2, 6.3], [4, 6.3], { step: 1 }), atom([5, 6.3], "M⁺", 0.55, { step: 1, tone: "bad" }), text([6.1, 6.3], "+", { step: 1 }), electron([6.8, 6.3], { step: 1 }), text([7.3, 6.3], "e⁻", { step: 1 }),
    blank, arrow([2.2, 4.5], [8.4, 4.5], { step: 2, tone: "good" }), text([5.2, 5], "rises across", { step: 2, tone: "good" }), arrow([0.6, 4.2], [0.6, 2], { step: 3, tone: "bad" }), text([4.6, 3.65], "falls down a group", { step: 3, tone: "bad" }),
    boxes(1.5, 0.5, ["↑", "↑", "↑"], { step: 4 }), boxes(4.4, 0.5, ["↑↓", "↑↓", "↑↓"], { step: 4 }), text([8.1, 0.5], "extra: harder", { step: 4 }),
  );
})();
const IE: [string, number][] = [["Li", 520], ["Be", 899], ["B", 801], ["C", 1086], ["N", 1402], ["O", 1314], ["F", 1681], ["Ne", 2081]];
export const ionisationGraph = (() => {
  const p = plot({ at: [1, 1.2], w: 8, h: 3.8, y: "first ionisation enthalpy" });
  const at = IE.map(([, v], i) => p.pt(0.06 + i * 0.125, v / 2200));
  return fig(
    "A graph of first ionisation enthalpy across period 2: Li 520, Be 899, B 801, C 1086, N 1402, O 1314, F 1681, Ne 2081 kilojoules per mole. It rises, with dips at boron and oxygen.",
    6.2,
    p.axes, IE.map(([n], i) => text([at[i][0], 0.8], n, { step: i === 7 ? 5 : 1 })), 
    { kind: "curve", points: at.slice(0, 7), step: 2 }, at.slice(0, 7).map((a): FigureElement => ({ kind: "point", at: a, step: 2 })), text([at[0][0] + 0.15, at[0][1] - 0.4], "520", { step: 2 }), text([at[6][0] - 0.1, at[6][1] + 0.4], "1681", { step: 2 }),
    text([7.2, 2.2], "2nd electron: harder", { step: 3 }), [2, 5].map((i): FigureElement => ({ kind: "circle", centre: at[i], r: 0.28, tone: "bad", step: 4 })), text([5, 0.3], "dips: Be full 2s, N half-filled 2p", { step: 4, tone: "bad" }),
    line(at[6], at[7], { step: 5, tone: "good" }), { kind: "point", at: at[7], step: 5, tone: "good" }, text([8.2, 5.3], "Ne: 2081", { step: 5, tone: "good" }),
  );
})();
export const beB = fig(
  "Orbital boxes. Beryllium: 2s full, 2p empty. Boron: 2s full and one electron alone in 2p, which is easier to remove.",
  3.4,
  text([1, 2.7], "Be"), boxes(2.2, 2.7, ["↑↓"], { step: 2, tone: "good" }), boxes(3.6, 2.7, ["", "", ""]), text([5.8, 2.7], "2s² full: stable", { left: true, step: 2, tone: "good" }),
  text([1, 1.6], "B"), boxes(2.2, 1.6, ["↑↓"]), boxes(3.6, 1.6, ["↑", "", ""], { step: 1, tone: "bad" }), text([5.8, 1.6], "2p¹: easier to remove", { left: true, step: 1, tone: "bad" }), text([2.2, 0.8], "2s", { tone: "muted" }), text([4.3, 0.8], "2p", { tone: "muted" }),
);

export const gainIdea = fig(
  "Top: a chlorine atom takes in an electron, gives out energy and becomes Cl⁻. Middle: in H–Cl the shared pair sits nearer chlorine. Bottom: the first is measured in kilojoules per mole; the second is only a scale. Both grow across a period and fall down a group.",
  7,
  electron([0.7, 6.1], { step: 1 }), arrow([1, 6.1], [1.8, 6.1], { step: 1 }), atom([2.6, 6.1], "Cl", 0.55, { step: 1 }), arrow([3.5, 6.1], [4.8, 6.1], { step: 1 }), atom([5.7, 6.1], "Cl⁻", 0.7, { step: 1 }), arrow([6.6, 6.3], [7.5, 6.6], { step: 1, tone: "bad" }), text([8.6, 6.4], "energy", { step: 1, tone: "bad" }),
  bond([1.6, 4.3], [4.4, 4.3], { step: 2 }), atom([1.6, 4.3], "H", 0.4, { step: 2, tone: "muted" }), atom([4.4, 4.3], "Cl", 0.65, { step: 2, tone: "good" }), electron([3.4, 4.5], { step: 2 }), electron([3.4, 4.1], { step: 2 }), text([7.5, 4.3], "Cl pulls the pair more", { step: 2, tone: "good" }),
  tag([2.7, 2.6], "gain: in kJ/mol", { step: 3 }), tag([7.3, 2.6], "pull: only a scale", { step: 3, tone: "good" }), text([5, 1.4], "both grow across a period →", { step: 4 }), text([5, 0.6], "both fall down a group ↓", { step: 4 }),
);
export const electronegativityBars = fig(
  "Bars for electronegativity: lithium 1.0, beryllium 1.5, boron 2.0, carbon 2.5, nitrogen 3.0 and fluorine 4.0, the highest. Beside them, small crowded fluorine and larger chlorine: electron gain enthalpies minus 328 and minus 349; oxygen minus 141.",
  5.6,
  bars([["Li", 1, { step: 1 }, "1.0"], ["Be", 1.5, { step: 1 }], ["B", 2, { step: 1 }, "2.0"], ["C", 2.5, { step: 1 }], ["N", 3, { step: 1 }, "3.0"], ["F", 4, { step: 2, tone: "bad" }, "4.0"]], { top: 5, row: 0.78, left: 0.8, length: 3.5 }),
  atom([6.6, 4.3], "F", 0.45, { step: 3, tone: "bad" }), text([6.6, 3.3], "−328", { step: 3 }), text([6.6, 5.2], "crowded", { step: 3, tone: "bad" }), atom([8.7, 4.3], "Cl", 0.7, { step: 3, tone: "good" }), text([8.7, 3.3], "−349", { step: 3 }), text([8.7, 5.25], "room", { step: 3, tone: "good" }), text([7.6, 2.6], "kJ/mol", { step: 3, tone: "muted" }), text([7.6, 1.5], "O −141, F −328", { step: 4 }), text([7.6, 0.6], "F gives out more", { step: 4 }),
);
export const clBr = fig(
  "A smaller chlorine atom and a larger bromine atom, each with an added electron. In bromine the electron is further from the nucleus.",
  4,
  [["Cl", 2.8, 0.99, "close: held tightly", "good"], ["Br", 7.2, 1.25, "further: held less", "bad"]].map(([n, x, r, w, t]) => [atom([x as number, 2.4], n as string, r as number, { step: 1, tone: t as Look["tone"] }), electron([(x as number) + (r as number) + 0.12, 2.4], { step: 2 }), text([x as number, 0.6], w as string, { step: 2, tone: t as Look["tone"] })]).flat(),
);

export const metallicIdea = (() => {
  const { blank } = grid(4.7, 0.34);
  return fig(
    "Top: a metal atom M loses an electron to give M⁺. Middle: an outline of the table; metallic character falls across and rises down. Bottom: sodium oxide is basic, sulfur trioxide acidic, and aluminium oxide between them is amphoteric.",
    7.4,
    atom([2.2, 6.6], "M", 0.55, { step: 1 }), arrow([3, 6.6], [4.3, 6.6], { step: 1 }), atom([5.2, 6.6], "M⁺", 0.5, { step: 1 }), text([6.1, 6.6], "+", { step: 1 }), electron([6.8, 6.6], { step: 1 }),
    blank, arrow([2.2, 5], [8.4, 5], { step: 2, tone: "bad" }), text([5.3, 5.5], "less metallic", { step: 2, tone: "bad" }), arrow([0.6, 4.7], [0.6, 2.5], { step: 2, tone: "good" }), text([4.6, 4.2], "down: more metallic", { step: 2, tone: "good" }),
    box([1.8, 0.95], 2.6, 0.9, "Na₂O: basic", { step: 3 }), box([8.2, 0.95], 2.6, 0.9, "SO₃: acidic", { step: 3, tone: "bad" }), box([5, 0.95], 3, 0.9, "Al₂O₃: both", { step: 4, tone: "good" }), text([5, 0.22], "amphoteric", { step: 4, tone: "good" }),
  );
})();
export const oxideTrends = fig(
  "Metallic character: potassium, magnesium, aluminium, boron, falling. Period 3 oxides in a row: Na₂O and MgO basic, Al₂O₃ amphoteric, P₄O₁₀, SO₃ and Cl₂O₇ acidic. Aluminium oxide reacts with both HCl and NaOH. Germanium with valence 4 joins two sulfurs of valence 2.",
  7,
  text([5, 6.5], "metallic: K > Mg > Al > B", { step: 1 }),
  [["Na₂O", "accent"], ["MgO", "accent"], ["Al₂O₃", "good"], ["P₄O₁₀", "bad"], ["SO₃", "bad"], ["Cl₂O₇", "bad"]].map(([n, t], i) => box([r3(1.05 + i * 1.58), 5.4], 1.5, 0.8, n, { step: 2, tone: t as Look["tone"] })), text([1.85, 4.65], "basic", { step: 2 }), text([4.2, 4.65], "both", { step: 2, tone: "good" }), text([7.4, 4.65], "acidic", { step: 2, tone: "bad" }),
  tag([1.4, 3.3], "HCl", { step: 3, tone: "bad" }), arrow([2, 3.3], [3.3, 3.3], { step: 3 }), tag([4.2, 3.3], "Al₂O₃", { step: 3, tone: "good" }), arrow([6.4, 3.3], [5.1, 3.3], { step: 3 }), tag([7.1, 3.3], "NaOH", { step: 3 }),
  bond([2.6, 1.2], [4.2, 1.2], { order: 2, step: 4 }), bond([4.2, 1.2], [5.8, 1.2], { order: 2, step: 4 }), atom([2.6, 1.2], "S", 0.42, { step: 4 }), atom([4.2, 1.2], "Ge", 0.52, { step: 4, tone: "good" }), atom([5.8, 1.2], "S", 0.42, { step: 4 }), text([8, 1.2], "4 = 2 + 2: GeS₂", { step: 4 }),
);
export const carbonDioxide = fig(
  "Carbon dioxide, an oxide of a nonmetal, joins water to give carbonic acid, H₂CO₃.",
  3,
  flow(1.9, ["CO₂ + H₂O", "H₂CO₃"], { steps: [1, 2], tones: [undefined, "bad"] }), text([5, 0.7], "nonmetal oxide: acidic", { step: 2, tone: "bad" }),
);
