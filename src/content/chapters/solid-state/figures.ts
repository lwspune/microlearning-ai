import type { FigureElement, Pt } from "../../types.ts";
import { arrow, box, circle, fig, flow, line, text, type Look } from "../../../figures/draw.ts";
import { atom, bond, electron } from "../../../figures/molecule.ts";

/** Solid State's drawings (Balbharati Std XII Chemistry, Ch.1) for the slides that had none. Cations red, anions blue. */

const r3 = (v: number) => Math.round(v * 1000) / 1000;
const ball = (at: Pt, r: number, o: Look = {}): FigureElement => ({ kind: "atom", at: [r3(at[0]), r3(at[1])], r, ...o });
/** Places on an n by m grid whose bottom left is `at`. */
const places = (at: Pt, n: number, m: number, gap: number): Pt[] => Array.from({ length: n * m }, (_, i) => [r3(at[0] + (i % n) * gap), r3(at[1] + Math.floor(i / n) * gap)]);
/** A sheet of an ionic crystal; places in `gone` are left empty and ringed. */
const ionic = (at: Pt, n: number, m: number, gap: number, o: Look & { gone?: number[]; missing?: number; swap?: Record<number, [string, Look["tone"]]>; two?: boolean } = {}): FigureElement[] =>
  places(at, n, m, gap).flatMap((p, i): FigureElement[] => {
    const plus = ((i % n) + Math.floor(i / n)) % 2 === 0;
    if (o.gone?.includes(i)) return [circle(p, plus ? 0.24 : 0.36, { dashed: true, tone: "bad", step: o.missing ?? o.step })];
    const s = o.swap?.[i];
    return [atom(p, s ? s[0] : (o.two ? "2" : "") + (plus ? "+" : "−"), plus ? 0.24 : 0.36, { step: o.step, tone: s ? s[1] : plus ? "bad" : "accent" })];
  });
/** The same places nudged off the grid, the same way every time. */
const jumbled = (at: Pt[], by: number): Pt[] => at.map(([x, y], i) => [r3(x + by * Math.sin(i * 2.7 + 1)), r3(y + by * Math.cos(i * 4.1))]);
const spins = (x: number, y: number, fill: string[], o: Look = {}): FigureElement[] => fill.map((f, i) => box([r3(x + i * 0.7), y], 0.7, 0.65, f || undefined, o));

export const solidsIdea = fig(
  "Top left: particles in a regular repeating grid, a crystalline solid. Top right: particles in no long pattern, an amorphous solid. Middle: melting shown as one sharp mark for the crystal and a wide band for glass. Bottom: the particles can be ions, atoms, molecules or metal ions; the forces between them decide the properties.",
  7.8,
  places([0.8, 5.1], 6, 4, 0.55).map((p) => ball(p, 0.2, { step: 1 })), text([2.2, 7.4], "crystalline: repeats", { step: 2 }),
  jumbled(places([6.1, 5.1], 6, 4, 0.55), 0.16).map((p) => ball(p, 0.2, { step: 3, tone: "bad" })), text([7.5, 7.4], "amorphous: no pattern", { step: 3, tone: "bad" }),
  arrow([0.6, 3.6], [4, 3.6], { step: 4 }), line([2.3, 3.3], [2.3, 3.9], { step: 4, tone: "accent" }), text([2.3, 4.3], "melts at one point", { step: 4 }), arrow([6, 3.6], [9.4, 3.6], { step: 4 }), box([7.6, 3.6], 1.6, 0.5, undefined, { step: 4, tone: "bad" }), text([7.6, 4.3], "softens slowly", { step: 4, tone: "bad" }), text([5, 3.1], "temperature", { step: 4, tone: "muted" }),
  ["ions", "atoms", "molecules", "metal ions"].map((w, i) => box([r3(1.4 + i * 2.4), 1.9], 2.36, 0.85, w, { step: 5 })), text([5, 0.7], "the force between them sets the properties", { step: 6, tone: "bad" }),
);
export const orderCompared = fig(
  "Left: a regular grid of particles, long-range order, melting sharply at 801 °C for sodium chloride. Right: an irregular packing, short-range order only, softening over a range. Ice, though soft, melts sharply at 0 °C: crystalline.",
  6.4,
  places([0.9, 3.4], 6, 4, 0.55).map((p) => ball(p, 0.2, { step: 1 })), text([2.3, 5.8], "long-range order", { step: 1 }), text([2.3, 2.6], "NaCl: 801 °C, sharp", { step: 1 }),
  jumbled(places([6.1, 3.4], 6, 4, 0.55), 0.16).map((p) => ball(p, 0.2, { step: 2, tone: "bad" })), text([7.5, 5.8], "short-range order", { step: 2, tone: "bad" }), text([7.5, 2.6], "softens over a range", { step: 3, tone: "bad" }),
  text([5, 1], "ice: soft, but melts sharply at 0 °C: crystalline", { step: 4 }),
);
const metalSheet = (step: number): FigureElement[] => [
  box([7.6, 3.9], 3.9, 2.7, undefined, { step, tone: "muted" }), ...places([6.2, 3.1], 4, 3, 0.9).map((p) => atom(p, "+", 0.26, { step, tone: "bad" })), ...jumbled(places([6.65, 3.55], 3, 2, 0.9), 0.12).map((p) => electron(p, { step })),
];
export const ionicMetallic = fig(
  "Left: an ionic solid, plus and minus ions alternating and held by strong attraction; its ions cannot move. Right: a metallic solid, positive metal ions in a sea of free electrons, which move and carry current.",
  6.8,
  ionic([0.9, 2.9], 5, 4, 0.7, { step: 1 }), text([2.3, 6.1], "ionic: NaCl, MgO", { step: 1 }), text([2.3, 1.9], "hard, brittle", { step: 2 }), text([2.3, 1.2], "ions fixed: solid ✗", { step: 3 }), text([2.3, 0.5], "melted: conducts ✓", { step: 3, tone: "good" }),
  metalSheet(4), text([7.6, 6.1], "metallic: Cu, Fe", { step: 4 }), text([7.6, 1.9], "sea of electrons", { step: 4 }), arrow([6.4, 4.45], [7.4, 4.45], { step: 5, tone: "accent" }), text([7.6, 1.2], "electrons move:", { step: 5, tone: "good" }), text([7.6, 0.5], "solid conducts ✓", { step: 5, tone: "good" }),
);
const net = (at: Pt, n: number, m: number, gap: number, o: Look): FigureElement[] => {
  const ps = places(at, n, m, gap);
  return [...ps.flatMap((p, i) => [...(i % n < n - 1 ? [line(p, ps[i + 1], { step: o.step })] : []), ...(i + n < ps.length ? [line(p, ps[i + n], { step: o.step })] : [])]), ...ps.map((p) => ball(p, 0.2, o))];
};
/** Points of a flat hexagon layer seen from a low angle. */
const layer = (y: number, step: number): FigureElement[] => {
  const zig = Array.from({ length: 7 }, (_, i): Pt => [r3(5.8 + i * 0.6), r3(y + (i % 2 ? 0.28 : 0))]);
  return [...zig.slice(1).map((p, i) => line(zig[i], p, { step })), ...zig.map((p) => ball(p, 0.17, { step, tone: "muted" }))];
};
export const networkSolids = fig(
  "Left: atoms all joined by covalent bonds into one giant network, as in diamond and quartz, very hard. Right: graphite, flat layers of joined carbon atoms lying loosely over each other; the layers slide, and an electron runs along a layer.",
  6.4,
  net([0.8, 2.4], 5, 4, 0.75, { step: 1 }), text([2.3, 5.8], "one giant network", { step: 1 }), text([2.3, 1.6], "diamond, quartz:", { step: 2 }), text([2.3, 0.95], "very hard", { step: 2 }),
  [4.6, 3.5, 2.4].flatMap((y) => layer(y, 3)), text([7.6, 5.95], "graphite: layers", { step: 3 }), arrow([5.8, 5.35], [7.2, 5.35], { step: 3, tone: "bad" }), text([8.4, 5.35], "slide", { step: 3, tone: "bad" }), electron([6.6, 4.05], { step: 4 }), arrow([6.7, 4.05], [8.6, 4.05], { step: 4, tone: "good" }), text([7.6, 1.6], "free electron along", { step: 4, tone: "good" }), text([7.6, 0.95], "a layer: conducts", { step: 4, tone: "good" }),
);
const pairMolecule = (at: Pt, o: Look = {}, r = 0.24): FigureElement[] => [bond([at[0] - r, at[1]], [at[0] + r, at[1]], o), ball([at[0] - r, at[1]], r, o), ball([at[0] + r, at[1]], r, o)].flat();
export const molecularSolid = fig(
  "Two-atom molecules in a regular pattern. Inside each molecule a strong covalent bond; between molecules only weak forces, drawn dashed. So the solid is soft, melts low and does not conduct, but it is still crystalline.",
  6,
  places([0.8, 2.3], 4, 4, 1.15).flatMap((p, i) => { const y = r3(2.3 + (p[1] - 2.3) * 0.8); return [...pairMolecule([p[0], y], { step: 1 }, 0.18), ...(i % 4 < 3 ? [line([r3(p[0] + 0.4), y], [r3(p[0] + 0.76), y], { step: 1, dashed: true, tone: "bad" })] : [])]; }),
  text([5.3, 5], "between: weak forces", { left: true, step: 1, tone: "bad" }), text([5.3, 4.1], "inside: strong bond", { left: true, step: 2 }), text([5.3, 3.2], "soft, melts low", { left: true, step: 3 }), text([5.3, 2.4], "no conduction", { left: true, step: 3 }), text([5, 1], "regular pattern: still crystalline", { step: 4, tone: "good" }),
);
const linear = (x: number, y: number, a: string, b: string, o: Look): FigureElement[] => [...bond([x, y], [x + 0.75, y], o), atom([x, y], a, 0.3, { ...o, tone: "muted" }), atom([x + 0.75, y], b, 0.42, { ...o, tone: "good" })];
export const molecularKinds = fig(
  "Four rows. Two iodine molecules held by London forces. Two HCl molecules, plus end to minus end. Two water molecules joined by a hydrogen bond, as in ice. Carbon dioxide, whose two bond dipoles point opposite ways and cancel.",
  7.4,
  pairMolecule([0.9, 6.6], { step: 1 }), pairMolecule([3.1, 6.6], { step: 1 }), line([1.45, 6.6], [2.55, 6.6], { step: 1, dashed: true }), text([4.6, 6.6], "I₂: London forces", { left: true, step: 1 }),
  linear(0.6, 4.9, "H", "Cl", { step: 2 }), linear(2.75, 4.9, "H", "Cl", { step: 2 }), line([1.8, 4.9], [2.42, 4.9], { step: 2, dashed: true }), text([0.6, 5.45], "δ⁺", { step: 2 }), text([1.35, 5.55], "δ⁻", { step: 2 }), text([2.75, 5.45], "δ⁺", { step: 2 }), text([3.5, 5.55], "δ⁻", { step: 2 }), text([4.6, 4.9], "HCl: dipole–dipole", { left: true, step: 2 }),
  [[0.9, 0], [2.95, 1]].map(([x]) => [bond([x, 3.1], [x + 0.75, 3.1], { step: 3 }), bond([x, 3.1], [r3(x - 0.2), 3.8], { step: 3 }), atom([x, 3.1], "O", 0.36, { step: 3, tone: "bad" }), atom([x + 0.75, 3.1], "H", 0.24, { step: 3, tone: "muted" }), atom([r3(x - 0.2), 3.8], "H", 0.24, { step: 3, tone: "muted" })]).flat(2), line([1.92, 3.1], [2.56, 3.1], { step: 3, dashed: true, tone: "bad" }), text([4.6, 3.1], "ice: hydrogen bonds", { left: true, step: 3 }),
  bond([1, 1.1], [2.1, 1.1], { order: 2, step: 4 }), bond([2.1, 1.1], [3.2, 1.1], { order: 2, step: 4 }), atom([1, 1.1], "O", 0.36, { step: 4, tone: "bad" }), atom([2.1, 1.1], "C", 0.36, { step: 4 }), atom([3.2, 1.1], "O", 0.36, { step: 4, tone: "bad" }), arrow([1.9, 1.75], [1.1, 1.75], { step: 4 }), arrow([2.3, 1.75], [3.1, 1.75], { step: 4 }), text([4.6, 1.1], "CO₂: dipoles cancel", { left: true, step: 4 }),
);
export const carborundum = fig(
  "Silicon and carbon atoms alternating and joined to their neighbours by covalent bonds through the whole solid. Beside it, the clues: very hard, so strong bonds throughout; no conduction, so no ions and no free electrons; not soft, so not molecular.",
  5.2,
  (() => { const ps = places([0.9, 1.1], 4, 4, 0.95); return [...ps.flatMap((p, i) => [...(i % 4 < 3 ? [line(p, ps[i + 1])] : []), ...(i + 4 < 16 ? [line(p, ps[i + 4])] : [])]), ...ps.map((p, i) => atom(p, ((i % 4) + Math.floor(i / 4)) % 2 ? "C" : "Si", 0.32, { tone: ((i % 4) + Math.floor(i / 4)) % 2 ? "muted" : "accent" }))]; })(),
  text([5, 4.2], "hard: strong everywhere", { left: true, step: 1 }), text([5, 3.3], "not ionic, not metal", { left: true, step: 2 }), text([5, 2.4], "not molecular", { left: true, step: 3 }), text([5, 1.4], "covalent network", { left: true, step: 4, tone: "good" }),
);

/** Two staggered rows of touching balls with the places of the gaps between them. */
const lattice = (o: Look = {}): FigureElement[] => [0, 1, 2, 3].flatMap((i) => [ball([1 + i * 1.1, 3], 0.55, o), ...(i < 3 ? [ball([1.55 + i * 1.1, 3.953], 0.55, o), ball([1.55 + i * 1.1, 2.047], 0.55, o)] : [])]);
export const voidsIdea = fig(
  "A close-packed layer of large anions with small cations sitting in the gaps between them. Beside it: N lattice ions leave 2N tetrahedral and N octahedral voids; the share filled gives the number of small ions, and the ratio gives the formula.",
  6,
  lattice({ step: 1 }), [[1.55, 3.32], [2.65, 3.32], [3.75, 3.32]].map(([x, y]) => ball([x, y], 0.12, { step: 2, tone: "bad" })), text([2.65, 5.1], "large ions: the lattice", { step: 1 }), text([2.65, 0.9], "small ions in the gaps", { step: 2, tone: "bad" }),
  text([5.5, 4.7], "N ions leave", { left: true, step: 3 }), text([5.5, 4], "2N tetrahedral voids", { left: true, step: 3 }), text([5.5, 3.3], "N octahedral voids", { left: true, step: 3 }), text([5.5, 2.3], "fraction filled", { left: true, step: 4, tone: "bad" }), text([5.5, 1.6], "→ ratio → formula", { left: true, step: 5, tone: "good" }),
);
export const voidCounts = fig(
  "For 4 lattice ions, drawn as circles: 8 tetrahedral voids and 4 octahedral voids. Filling a fraction f gives f times 2N tetrahedral ions and f times N octahedral ions.",
  5.4,
  [[4.6, 4, "N ions", 1, "accent"], [3.2, 8, "2N tetrahedral", 2, "bad"], [1.8, 4, "N octahedral", 3, "good"]].map(([y, n, w, s, t]) => [...Array.from({ length: n as number }, (_, i) => (s === 1 ? ball([0.7 + i * 0.6, y as number], 0.25, { step: 1 }) : circle([r3(0.7 + i * 0.6), y as number], 0.18, { step: s as number, tone: t as Look["tone"] }))), text([5.6, y as number], w as string, { left: true, step: s as number, tone: t as Look["tone"] })]).flat(),
  text([5.6, 2.55], "filled: f × 2N", { left: true, step: 2 }), text([5.6, 1.15], "filled: f × N", { left: true, step: 3 }), text([2.4, 0.5], "hcp or ccp: same", { step: 1, tone: "muted" }),
);
export const countsToFormula = fig(
  "The route from counts to formula. B forms the lattice, N ions. A fills every octahedral void, also N ions. The ratio N to N clears to 1 to 1, the formula AB; plus and minus charges must balance.",
  5,
  flow(4.2, ["counts", "ratio", "whole numbers"], { steps: [1, 1, 2] }), [1, 2, 3, 4].map((i) => [ball([i * 0.9, 2.5], 0.36, { step: 3 }), ball([i * 0.9 + 0.45, 1.75], 0.2, { step: 3, tone: "bad" })]).flat(), text([5.2, 2.5], "B: N in ccp", { left: true, step: 3 }), text([5.2, 1.75], "A: N, so AB", { left: true, step: 3, tone: "bad" }), text([5, 0.6], "check: charges add to zero", { step: 4, tone: "good" }),
);
export const spinel = fig(
  "Spinel's counts for 4 oxide ions: 1 magnesium in the 8 tetrahedral voids and 2 aluminium in the 4 octahedral voids. Filled voids are solid, empty ones dashed. The formula is MgAl₂O₄.",
  5,
  text([0.8, 4.2], "O²⁻"), [0, 1, 2, 3].map((i) => ball([2.2 + i * 0.65, 4.2], 0.28)), text([7.4, 4.2], "4", { step: 1 }),
  text([0.8, 3], "Mg²⁺", { step: 1 }), Array.from({ length: 8 }, (_, i) => circle([r3(2.2 + i * 0.6), 3], 0.18, { dashed: true, tone: "muted", step: 1 })), ball([2.2, 3], 0.18, { step: 2, tone: "bad" }), text([7.4, 3], "1/8 of 8 = 1", { left: true, step: 2, tone: "bad" }),
  text([0.8, 1.8], "Al³⁺", { step: 1 }), Array.from({ length: 4 }, (_, i) => circle([r3(2.2 + i * 0.6), 1.8], 0.18, { dashed: true, tone: "muted", step: 1 })), [0, 1].map((i) => ball([2.2 + i * 0.6, 1.8], 0.18, { step: 3, tone: "good" })), text([7.4, 1.8], "1/2 of 4 = 2", { left: true, step: 3, tone: "good" }),
  text([3, 0.6], "1 : 2 : 4 = MgAl₂O₄", { step: 4 }), text([7.6, 0.6], "2 + 6 − 8 = 0 ✓", { step: 5, tone: "good" }),
);

/** A cube seen from the front and above, front face w by w. */
const cube = (at: Pt, w: number, o: Look = {}): FigureElement[] => {
  const d = r3(w * 0.32), [x, y] = at, X = r3(x + w), Y = r3(y + w);
  const p = (a: number, b: number): Pt => [r3(a), r3(b)];
  const e = (a: Pt, b: Pt, dashed = false) => line(a, b, { ...o, dashed, tone: o.tone ?? "muted" });
  return [e(p(x, y), p(X, y)), e(p(X, y), p(X, Y)), e(p(X, Y), p(x, Y)), e(p(x, Y), p(x, y)), e(p(x, Y), p(x + d, Y + d)), e(p(X, Y), p(X + d, Y + d)), e(p(X, y), p(X + d, y + d)), e(p(x + d, Y + d), p(X + d, Y + d)), e(p(X + d, y + d), p(X + d, Y + d)), e(p(x, y), p(x + d, y + d), true), e(p(x + d, y + d), p(X + d, y + d), true), e(p(x + d, y + d), p(x + d, Y + d), true)];
};
const corners = (at: Pt, w: number, r: number, o: Look = {}): FigureElement[] => { const d = w * 0.32; return [0, d].flatMap((k) => [[0, 0], [w, 0], [0, w], [w, w]].map(([a, b]) => ball([at[0] + a + k, at[1] + b + k], r, o))); };
export const densityIdea = fig(
  "A crystal block made of many unit cells, and one cell drawn larger with edge a and n atoms. Its volume is a cubed, its mass n times M over Avogadro's number, and its density is the density of the whole crystal.",
  6.6,
  places([0.4, 3.9], 4, 4, 0.5).map((p) => box([p[0] + 0.25, p[1] + 0.25], 0.5, 0.5, undefined, { step: 1, tone: "muted" })), arrow([2.6, 4.9], [4, 4.6], { step: 1 }), text([1.5, 6.3], "crystal", { step: 1 }),
  cube([4.3, 3.5], 1.7, { step: 1 }), corners([4.3, 3.5], 1.7, 0.16, { step: 1 }), text([5.4, 6.3], "one cell", { step: 1 }), text([7, 5.5], "ρ = m ÷ V", { left: true, step: 2, tone: "bad" }), text([5.15, 3], "a", { step: 3 }), text([7, 4.6], "V = a³", { left: true, step: 3 }),
  ball([1, 1.8], 0.25, { step: 4 }), text([1.5, 1.8], "one atom's mass", { left: true, step: 4 }), text([5.4, 1.8], "cell: n times that", { left: true, step: 5 }), text([5, 0.7], "cell's density = crystal's density", { step: 1, tone: "good" }),
);
export const densityFormula = fig(
  "Three cubes: simple cubic with 1 atom a cell, body-centred with 2 and face-centred with 4. Density is the mass of the n atoms over the volume a cubed.",
  6,
  text([5, 5.5], "mass = n × mass of one atom", { step: 1 }), text([5, 4.8], "volume = a × a × a", { step: 2 }), text([5, 4.1], "density = mass ÷ volume", { step: 3, tone: "bad" }),
  [[0.7, "simple: 1", 0], [3.9, "bcc: 2", 1], [7.1, "fcc: 4", 2]].map(([x, w, k]) => { const at: Pt = [x as number, 1.4]; const d = 0.48; return [...cube(at, 1.5, { step: 4 }), ...corners(at, 1.5, 0.13, { step: 4 }), ...(k === 1 ? [ball([at[0] + 0.75 + d / 2, at[1] + 0.75 + d / 2], 0.15, { step: 4, tone: "bad" })] : []), ...(k === 2 ? [[0.75, 0.75], [0.75 + d, 0.75 + d], [0.75 + d / 2, d / 2], [0.75 + d / 2, 1.5 + d / 2], [d / 2, 0.75 + d / 2], [1.5 + d / 2, 0.75 + d / 2]].map(([a, b]) => ball([at[0] + a, at[1] + b], 0.12, { step: 4, tone: "bad" })) : []), text([(x as number) + 0.95, 0.95], w as string, { step: 4 })]; }).flat(),
  text([5, 0.3], "a in cm: 1 pm = 10⁻¹⁰ cm", { step: 5 }),
);
export const densityBackwards = fig(
  "Four quantities, density, molar mass, edge length and n, in one relation: any three give the fourth. n tells the cell type, a the edge and then the radius, M the substance.",
  5.6,
  ["ρ", "M", "a", "n"].map((w, i) => box([r3(2.3 + i * 1.8), 4.9], 1.2, 0.85, w, { step: 1 })), text([5, 4], "know any three, find the fourth", { step: 1 }),
  flow(2.9, ["n", "1, 2 or 4", "type of cell"], { step: 2, tone: "bad" }), flow(1.75, ["a", "edge", "radius"], { step: 3 }), flow(0.6, ["M", "molar mass"], { step: 4, tone: "good" }),
);
export const cellCount = fig(
  "A block of x grams, volume x over density, cut into unit cells each of volume a cubed. The number of cells is one volume over the other, and n times that is the number of atoms.",
  5,
  places([0.6, 1.4], 6, 5, 0.55).map((p) => box([p[0] + 0.275, r3(p[1] + 0.275)], 0.55, 0.55, undefined, { step: 1, tone: "muted" })), text([2.25, 4.6], "x grams", { step: 1 }), text([4.6, 3.9], "volume = x/ρ", { left: true, step: 1 }), box([0.875, 1.675], 0.55, 0.55, undefined, { step: 2, tone: "bad" }), text([2.25, 0.8], "one cell: a³", { step: 2, tone: "bad" }), text([4.6, 2.9], "cells = volume ÷ a³", { left: true, step: 2, tone: "bad" }), text([4.6, 1.9], "atoms = n × cells", { left: true, step: 3, tone: "good" }),
);
export const copperCell = fig(
  "Copper's unit cell, a cube of edge 361 picometres. The mass and volume give n = 3.98, about 4 atoms: corners and face centres, a face-centred cubic cell.",
  5,
  cube([0.9, 1], 2.4), corners([0.9, 1], 2.4, 0.17), text([2.1, 0.5], "a = 361 pm"),
  [[1.2, 1.2], [1.97, 1.97], [1.58, 0.38], [1.58, 2.78], [0.38, 1.58], [2.78, 1.58]].map(([a, b]) => ball([0.9 + a, 1 + b], 0.17, { step: 5, tone: "bad" })), text([5, 4.2], "find n", { left: true, step: 1 }), text([5, 3.4], "a = 3.61 × 10⁻⁸ cm", { left: true, step: 2 }), text([5, 2.6], "n = 3.98, about 4", { left: true, step: 4 }), text([5, 1.8], "corners + faces: fcc", { left: true, step: 5, tone: "bad" }),
);

export const defectsIdea = fig(
  "Left: a grid of particles with one place empty, a vacancy, and one extra particle squeezed between places, an interstitial. Right: an ionic sheet with one plus and one minus missing, so it stays neutral and is less dense.",
  6.6,
  places([0.7, 3], 5, 5, 0.75).map((p, i) => (i === 12 ? circle(p, 0.24, { dashed: true, tone: "bad", step: 1 }) : ball(p, 0.24, { step: 1 }))), text([2.2, 2.2], "fault at one point", { step: 2 }), text([2.2, 1.5], "empty: vacancy", { step: 3, tone: "bad" }), ball([3.325, 5.625], 0.15, { step: 3, tone: "good" }), text([2.2, 0.8], "in a gap: interstitial", { step: 3, tone: "good" }),
  ionic([5.9, 3], 5, 5, 0.78, { step: 4, gone: [6, 13] }), text([7.5, 2.2], "one + and one − gone", { step: 4 }), text([7.5, 1.5], "still neutral", { step: 4 }), text([7.5, 0.8], "lost: less dense", { step: 5, tone: "bad" }),
);
export const schottky = fig(
  "Two sheets of an ionic crystal. The perfect one, and one with a Schottky defect: one cation and one anion missing, their places dashed. Same volume, less mass.",
  6.2,
  ionic([0.8, 2.6], 5, 4, 0.82, { step: 1 }), text([2.4, 5.85], "perfect", { step: 1 }), ionic([5.8, 2.6], 5, 4, 0.82, { step: 1, gone: [6, 13] }), text([7.4, 5.85], "Schottky", { step: 1, tone: "bad" }), text([7.4, 1.9], "one + and one − gone", { step: 1 }), text([2.4, 1.9], "charge: still zero", { step: 2 }), text([5, 1.1], "same volume, less mass: density falls", { step: 3, tone: "bad" }), text([5, 0.4], "ions of similar size: NaCl, KCl, AgBr", { step: 4 }),
);
export const frenkel = fig(
  "A sheet of an ionic crystal in which one small cation has left its place, now empty, and sits in a gap between other ions. Nothing left the crystal: same density.",
  6,
  ionic([1, 1.6], 5, 5, 0.9, { step: 1, gone: [12] }), arrow([2.8, 3.4], [3.14, 3.74], { step: 1, tone: "bad" }), ball([3.25, 3.85], 0.15, { step: 1, tone: "bad" }), text([5.4, 5], "ion moves to a gap", { left: true, step: 1, tone: "bad" }), text([5.4, 4.1], "the small one fits", { left: true, step: 2 }), text([5.4, 3.2], "none lost:", { left: true, step: 3, tone: "good" }), text([5.4, 2.5], "density unchanged", { left: true, step: 3, tone: "good" }), text([5, 0.5], "very different sizes: ZnS, AgCl, AgBr", { step: 4 }),
);
export const impurity = fig(
  "Top: zinc atoms taking copper's places in brass; small carbon atoms in the gaps of iron in steel. Bottom: sodium chloride with one Sr²⁺ on a sodium site and another sodium site left empty, one vacancy for each strontium.",
  7.4,
  places([0.7, 5.2], 5, 3, 0.62).map((p, i) => ball(p, 0.28, { step: 1, tone: [1, 7, 13].includes(i) ? "good" : "muted" })), text([1.95, 4.5], "brass: Zn in place", { step: 2, tone: "good" }),
  places([5.9, 5.2], 5, 3, 0.7).map((p) => ball(p, 0.3, { step: 2, tone: "muted" })), [[6.25, 5.55], [7.65, 6.25], [8.35, 5.55]].map(([x, y]) => ball([x, y], 0.12, { step: 2, tone: "bad" })), text([7.3, 4.5], "steel: C in gaps", { step: 2, tone: "bad" }),
  ionic([0.8, 1.2], 5, 4, 0.75, { step: 3, gone: [12], missing: 4, swap: { 6: ["2+", "good"] } }), text([4.8, 3.2], "green: Sr²⁺ for Na⁺", { left: true, step: 3, tone: "good" }), text([4.8, 2.4], "2 Na⁺ out, 1 Sr²⁺ in", { left: true, step: 4 }), text([4.8, 1.6], "1 place left empty", { left: true, step: 4, tone: "bad" }), text([5, 0.4], "vacancies = Sr²⁺ ions added", { step: 5 }),
);
export const metalDeficient = fig(
  "A sheet of nickel oxide with one nickel site empty and two nearby nickel ions now 3 plus, which keeps the charge at zero. Fewer nickels than oxygens: about Ni₀.₉₈O.",
  5.8,
  ionic([0.9, 1.6], 5, 4, 0.95, { step: 1, two: true, gone: [12], missing: 2, swap: { 6: ["3+", "good"], 8: ["3+", "good"] } }), text([5.6, 4.6], "ratio off formula", { left: true, step: 1 }), text([5.6, 3.7], "one Ni²⁺ missing", { left: true, step: 2, tone: "bad" }), text([5.6, 2.8], "two Ni³⁺ balance it", { left: true, step: 2, tone: "good" }), text([5, 0.6], "about 0.98 Ni for each O", { step: 3 }),
);
export const cadmiumDoped = fig(
  "A sheet of silver chloride: one Cd²⁺ sits on a silver site and one other silver site is empty. One vacancy for each cadmium ion.",
  5,
  ionic([0.8, 1], 5, 4, 0.9, { gone: [12], missing: 2, swap: { 6: ["2+", "good"] } }), text([5.2, 4], "1 Cd²⁺ in, 2 Ag⁺ out", { left: true, step: 1, tone: "good" }), text([5.2, 3.1], "1 site stays empty", { left: true, step: 2, tone: "bad" }), text([5.2, 2.2], "10⁻³ mol Cd²⁺", { left: true, step: 3 }), text([5.2, 1.3], "= 6.02 × 10²⁰", { left: true, step: 4 }),
);

export const magnetIdea = fig(
  "A spinning electron drawn as a small arrow, a tiny magnet. Two in one box point opposite ways and cancel. One alone does not cancel. Below: a substance with unpaired electrons is drawn towards a magnet, one with all paired is not.",
  6.8,
  electron([1.2, 5.9], { step: 1 }), arrow([1.2, 5.4], [1.2, 6.5], { step: 1, tone: "accent" }), text([2, 5.9], "electron: a tiny magnet", { left: true, step: 1 }),
  spins(1.2, 4.5, ["↑↓"], { step: 2 }), text([2, 4.5], "paired: cancels", { left: true, step: 2 }), spins(1.2, 3.4, ["↑"], { step: 3, tone: "bad" }), text([2, 3.4], "unpaired: does not cancel", { left: true, step: 3, tone: "bad" }),
  box([1.2, 1.4], 1.4, 1.3, "N", { step: 4, tone: "bad" }), spins(4.3, 1.8, ["↑"], { step: 4, tone: "bad" }), arrow([3.7, 1.8], [2.2, 1.8], { step: 4, tone: "bad" }), text([5, 1.8], "drawn in", { left: true, step: 4, tone: "bad" }), spins(4.3, 0.8, ["↑↓"], { step: 4 }), text([5, 0.8], "not drawn in", { left: true, step: 4 }),
);
const arrows = (at: Pt, w: string, o: Look): FigureElement[] => places(at, 3, 3, 0.7).map((p, i) => { const d = w === "up" ? 0 : [40, 200, 110, 300, 170, 20, 250, 80, 330][i]; const dx = r3(0.26 * Math.sin((d * Math.PI) / 180)), dy = r3(0.26 * Math.cos((d * Math.PI) / 180)); return arrow([r3(p[0] - dx), r3(p[1] - dy)], [r3(p[0] + dx), r3(p[1] + dy)], { tone: "accent", ...o }); });
export const magneticKinds = fig(
  "Three boxes. Diamagnetic: every electron paired, weakly pushed away. Paramagnetic: single electrons pointing at random, weakly attracted. Ferromagnetic: the arrows all in line, strongly attracted, as in iron, cobalt and nickel. Below, domains before and after a field acts.",
  7.6,
  [1.7, 5, 8.3].map((x, i) => box([x, 5.4], 2.7, 2.3, undefined, { step: i + 1, tone: "muted" })), places([1, 4.7], 2, 3, 0.7).map((p) => spins(p[0] + (p[0] > 1.2 ? 0.7 : 0), p[1], ["↑↓"], { step: 1 })).flat(), arrows([4.3, 4.7], "mixed", { step: 2 }), arrows([7.6, 4.7], "up", { step: 3, tone: "bad" }),
  [["diamagnetic", "pushed, weakly"], ["paramagnetic", "pulled, weakly"], ["ferromagnetic", "pulled, strongly"]].map(([a, b], i) => [text([1.7 + i * 3.3, 7.1], a, { step: i + 1 }), text([1.7 + i * 3.3, 3.8], b, { step: i + 1 })]).flat(), text([5, 3], "Fe, Co, Ni, Gd, CrO₂: ferromagnetic", { step: 4 }),
  [["↑", "↓"], ["←", "→"]].flatMap((r, j) => r.map((a, i) => box([r3(1.6 + i * 1), r3(1.9 - j * 0.8)], 1, 0.8, a, { step: 5, tone: "muted" }))), arrow([3.3, 1.5], [4.5, 1.5], { step: 5 }), text([3.9, 1.95], "field", { step: 5 }), [0, 1].flatMap((j) => [0, 1].map((i) => box([r3(5.4 + i * 1), r3(1.9 - j * 0.8)], 1, 0.8, "↑", { step: 5, tone: "bad" }))), text([8.4, 1.5], "in line", { step: 5, tone: "bad" }),
);
export const cobaltIon = fig(
  "Orbital boxes for cobalt, 3d⁷ 4s², and for Co²⁺, 3d⁷ with 4s empty. Seven d electrons fill five boxes: two pairs and three single electrons.",
  4.8,
  text([3.8, 4.4], "3d", { tone: "muted" }), text([6.5, 4.4], "4s", { tone: "muted" }), text([1, 3.6], "Co", { step: 1 }), spins(2.4, 3.6, ["↑↓", "↑↓", "↑", "↑", "↑"], { step: 1 }), spins(6.5, 3.6, ["↑↓"], { step: 1 }), text([1, 2.4], "Co²⁺", { step: 2 }), spins(2.4, 2.4, ["↑↓", "↑↓", "↑", "↑", "↑"], { step: 2 }), spins(6.5, 2.4, [""], { step: 2, tone: "bad" }), text([8.3, 2.4], "4s goes first", { step: 2, tone: "bad" }), text([4, 1.4], "3 unpaired", { step: 3, tone: "bad" }), text([5, 0.5], "any unpaired: paramagnetic", { step: 4 }),
);
export const nickelIon = fig(
  "Orbital boxes for the nickel 2+ ion: eight electrons in five d boxes, three pairs and two single electrons. 4s is empty.",
  3.6,
  text([1, 2.6], "Ni²⁺, 3d⁸", { step: 1 }), spins(3, 2.6, ["", "", "", "", ""]), spins(6.9, 2.6, [""], { step: 1, tone: "muted" }), text([6.9, 1.8], "4s", { step: 1, tone: "muted" }), Array.from({ length: 5 }, (_, i) => text([r3(2.9 + i * 0.7), 2.6], "↑", { step: 2 })), [0, 1, 2].map((i) => text([r3(3.13 + i * 0.7), 2.6], "↓", { step: 3, tone: "bad" })), text([5.45, 1.7], "2 unpaired", { step: 3, tone: "bad" }), text([4.6, 0.6], "paramagnetic: weakly attracted", { step: 4 }),
);
