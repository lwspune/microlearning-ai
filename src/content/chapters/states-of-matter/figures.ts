import type { FigureElement, Pt } from "../../types.ts";
import { area, arrow, box, circle, fig, flow, line, plot, table, tag, text, type Look } from "../../../figures/draw.ts";
import { atom, bond, dipole, lonePair, sphere } from "../../../figures/molecule.ts";

/** States of Matter's drawings (Balbharati Std XI Chemistry, Ch.10). */

const r3 = (v: number) => Math.round(v * 1000) / 1000;
/** `n` places spread unevenly through a box of w by h centred at `c`, the same every time. */
const spots = (c: Pt, w: number, h: number, n: number, seed = 0): Pt[] => Array.from({ length: n }, (_, i) => [r3(c[0] + w * ((((i + seed + 1) * 0.7549) % 1) - 0.5)), r3(c[1] + h * ((((i + seed + 1) * 0.5698) % 1) - 0.5))]);
const balls = (at: Pt[], r = 0.13, o: Look = {}): FigureElement[] => at.map((p) => ({ kind: "atom", at: p, r, ...o }));
/** A gas in a closed box. */
const gas = (c: Pt, w: number, h: number, n: number, o: Look & { seed?: number; wall?: number } = {}): FigureElement[] => [
  box(c, w, h, undefined, { tone: "muted", step: (o.wall ?? o.step) || undefined }),
  ...balls(spots(c, w - 0.4, h - 0.4, n, o.seed), 0.13, { step: o.step, tone: o.tone }),
];
/** A cylinder with a piston at height `top`. */
const piston = (x: number, y: number, w: number, full: number, top: number, n: number, o: Look = {}): FigureElement[] => {
  const s = { step: o.step, tone: "muted" as const };
  return [line([x - w / 2, y], [x + w / 2, y], s), line([x - w / 2, y], [x - w / 2, y + full], s), line([x + w / 2, y], [x + w / 2, y + full], s), box([x, r3(y + top)], w - 0.06, 0.24, undefined, s), line([x, r3(y + top + 0.12)], [x, r3(y + full + 0.3)], s), ...balls(spots([x, r3(y + top / 2 - 0.05)], w - 0.4, top - 0.5, n), 0.13, o)];
};
/** A vertical scale from `y` up `h`. */
const scale = (x: number, y: number, h: number, o: Look = {}): FigureElement => arrow([x, y], [x, r3(y + h)], o);

export const gasIdea = fig(
  "A closed box with gas molecules spread through all of it. Arrows show them moving fast in every direction, and some strike the wall: that is the pressure. Below, 0 °C is 273 K.",
  6.6,
  gas([3.2, 4], 5, 4, 12, { step: 1, wall: 0 }), text([5.9, 5.4], "fills the box", { left: true, step: 1 }),
  spots([3.2, 4], 4.6, 3.6, 12).slice(0, 7).map((p, i) => [p, Math.atan2(4 - p[1], 3.2 - p[0]) + (i % 2 ? 0.9 : -0.9)] as const).map(([p, a]) => arrow(p, [r3(p[0] + 0.62 * Math.cos(a)), r3(p[1] + 0.62 * Math.sin(a))], { step: 2, tone: "accent" })), text([5.9, 4.4], "far apart, fast", { left: true, step: 2 }),
  arrow([4.7, 3.6], [5.65, 3.2], { step: 3, tone: "bad" }), arrow([5.65, 3.2], [4.7, 2.7], { step: 3, tone: "bad" }), text([5.9, 3.2], "hits: pressure", { left: true, step: 3, tone: "bad" }),
  text([5, 1], "kelvin only: 0 °C = 273.15 K", { step: 4 }),
);
export const gasProperties = fig(
  "Top: the same 8 molecules fill a small box and a large box. Bottom: two gases side by side in one box, then mixed by diffusion; a piston pushed down squeezes a gas.",
  7,
  gas([1.6, 5.6], 1.6, 1.6, 8, { step: 1 }), arrow([2.7, 5.6], [3.7, 5.6], { step: 1 }), gas([5.6, 5.6], 3.2, 2, 8, { step: 1 }), text([8.7, 5.6], "fills any box", { step: 1 }),
  piston(1.2, 1.4, 1.5, 2, 1.8, 7, { step: 2 }), arrow([2.2, 2.3], [3, 2.3], { step: 2 }), piston(3.9, 1.4, 1.5, 2, 0.95, 7, { step: 2 }), text([2.5, 0.7], "compressible", { step: 2 }),
  balls(spots([5.9, 2.4], 0.9, 1.6, 6), 0.13, { step: 2 }), balls(spots([6.95, 2.4], 0.9, 1.6, 6, 3), 0.13, { step: 2, tone: "bad" }), line([6.42, 1.4], [6.42, 3.4], { step: 2, tone: "muted" }), box([6.42, 2.4], 2.2, 2, undefined, { step: 2, tone: "muted" }), arrow([7.6, 2.4], [7.95, 2.4], { step: 2 }),
  balls(spots([8.95, 2.4], 1.5, 1.6, 6), 0.13, { step: 2 }), balls(spots([8.95, 2.4], 1.5, 1.6, 6, 7), 0.13, { step: 2, tone: "bad" }), box([8.95, 2.4], 1.9, 2, undefined, { step: 2, tone: "muted" }), text([7.7, 0.7], "diffusion mixes", { step: 2 }),
);
export const pressureUnits = fig(
  "A mercury barometer: air pressure on the dish holds up a column of mercury 760 millimetres high. That is 1 atmosphere, 1.013 × 10⁵ pascals. Beside it two temperature scales: 0 °C is 273.15 K and 100 °C is 373.15 K.",
  6.6,
  box([1.6, 1], 2.6, 0.7, undefined, { tone: "muted" }), box([1.6, 3], 0.45, 3.4, undefined, { tone: "bad" }), box([1.6, 3.55], 0.55, 4.7, undefined, { tone: "muted" }), arrow([0.7, 2.4], [0.7, 1.45], { step: 1, tone: "accent" }), arrow([2.5, 2.4], [2.5, 1.45], { step: 1, tone: "accent" }), text([0.65, 2.8], "air", { step: 1 }), text([1.6, 0.3], "pressure on the dish", { step: 1 }),
  line([2.15, 1.35], [2.15, 4.7], { step: 2 }), text([2.4, 3.6], "760 mm Hg", { left: true, step: 2 }), text([2.4, 5.6], "= 1.013 × 10⁵ Pa", { left: true, step: 2, tone: "bad" }), text([2.4, 6.2], "1 atm", { left: true, step: 2, tone: "bad" }),
  scale(6.9, 0.8, 4.2, { step: 3 }), scale(8.6, 0.8, 4.2, { step: 3, tone: "bad" }), text([6.9, 5.4], "°C", { step: 3 }), text([8.6, 5.4], "K", { step: 3, tone: "bad" }), [[1.6, "0", "273.15"], [3.9, "100", "373.15"]].map(([y, a, b]) => [line([6.8, y as number], [8.7, y as number], { step: 3, tone: "muted", dashed: true }), text([6.4, y as number], a as string, { step: 3 }), text([9.3, y as number], b as string, { step: 3 })]).flat(),
);
export const atmToKpa = fig(
  "Two atmospheres is 2.026 × 10⁵ pascals, which is 202.6 kilopascals.",
  2.8,
  flow(1.7, ["2 atm", "2.026 × 10⁵ Pa", "202.6 kPa"], { steps: [1, 1, 2], tones: [undefined, undefined, "bad"] }), text([3.3, 0.7], "× 1.013 × 10⁵", { step: 1, tone: "muted" }), text([7.2, 0.7], "÷ 1000", { step: 2, tone: "muted" }),
);

const water = (c: Pt, turn: number, o: Look = {}): FigureElement[] => {
  const h = [turn, turn + 104.5].map((d): Pt => [r3(c[0] + 0.72 * Math.cos((d * Math.PI) / 180)), r3(c[1] + 0.72 * Math.sin((d * Math.PI) / 180))]);
  return [bond(c, h[0], o), bond(c, h[1], o), atom(c, "O", 0.36, { ...o, tone: "bad" }), ...h.map((p) => atom(p, "H", 0.25, { ...o, tone: "muted" }))].flat();
};
const dashed = (a: Pt, b: Pt, o: Look = {}) => line(a, b, { ...o, dashed: true });
export const forcesIdea = fig(
  "Four rows. Two molecules pull on each other across a gap. Two uneven electron clouds pull by dispersion. Two polar molecules line up, plus end to minus end. Two water molecules: hydrogen of one points at the oxygen of the next, a hydrogen bond.",
  8,
  { kind: "atom", at: [1.4, 7.2], r: 0.4, step: 1 }, { kind: "atom", at: [3.8, 7.2], r: 0.4, step: 1 }, arrow([1.85, 7.2], [2.5, 7.2], { step: 1 }), arrow([3.35, 7.2], [2.7, 7.2], { step: 1 }), text([5.6, 7.2], "molecules attract", { left: true, step: 1 }),
  [1.4, 3.8].map((x) => [sphere([x, 5.6], 0.7, { step: 2 }), text([x - 0.35, 5.6], "δ⁺", { step: 2 }), text([x + 0.35, 5.6], "δ⁻", { step: 2 })]).flat(), dashed([2.1, 5.6], [3.1, 5.6], { step: 2 }), text([5.6, 5.6], "dispersion: all", { left: true, step: 2 }),
  [0.9, 3.4].map((x) => [bond([x, 3.6], [x + 0.9, 3.6], { step: 3 }), atom([x, 3.6], "H", 0.3, { step: 3, tone: "muted" }), atom([x + 0.9, 3.6], "Cl", 0.42, { step: 3, tone: "good" }), text([x, 4.2], "δ⁺", { step: 3 }), text([x + 0.9, 4.3], "δ⁻", { step: 3 })]).flat(2), dashed([2.22, 3.6], [3.1, 3.6], { step: 3 }), text([5.6, 3.6], "dipole–dipole", { left: true, step: 3 }),
  water([1.3, 1.5], 0, { step: 4 }), water([3.7, 1.5], -52, { step: 4 }), dashed([2.27, 1.5], [3.34, 1.5], { step: 4 }), text([5.6, 1.5], "hydrogen bond", { left: true, step: 4, tone: "bad" }),
);
export const forceKinds = fig(
  "Three kinds of force. Dispersion: argon, chlorine and carbon tetrachloride, growing in size. Dipole–dipole: two trichloromethane molecules, dipoles in line. Hydrogen bond: the hydrogen on oxygen of one alcohol molecule meets a lone pair on the oxygen of the next.",
  6.6,
  [["Ar", 0.9, 0.38], ["Cl₂", 2.2, 0.52], ["CCl₄", 3.8, 0.7]].map(([n, x, r]) => atom([x as number, 5.6], n as string, r as number, { step: 1 })), text([5.2, 5.6], "dispersion: grows", { left: true, step: 1 }),
  [1.3, 3.5].map((x) => atom([x, 3.4], "CHCl₃", 0.68, { step: 2, tone: "good" })), dipole([0.7, 4.35], [1.9, 4.35], { step: 2 }), dipole([2.9, 4.35], [4.1, 4.35], { step: 2 }), dashed([1.98, 3.4], [2.82, 3.4], { step: 2 }), text([5.2, 3.4], "dipole–dipole", { left: true, step: 2 }),
  bond([0.7, 1.2], [1.6, 1.2], { step: 3 }), bond([1.6, 1.2], [2.35, 1.2], { step: 3 }), atom([0.7, 1.2], "CH₃", 0.45, { step: 3, tone: "muted" }), atom([1.6, 1.2], "O", 0.36, { step: 3, tone: "bad" }), atom([2.35, 1.2], "H", 0.25, { step: 3, tone: "muted" }),
  dashed([2.62, 1.2], [3.2, 1.2], { step: 3 }), lonePair([3.75, 1.2], 180, { step: 3 }), bond([3.75, 1.2], [4.35, 0.75], { step: 3 }), atom([3.75, 1.2], "O", 0.36, { step: 3, tone: "bad" }), atom([4.35, 0.75], "H", 0.25, { step: 3, tone: "muted" }), text([5.2, 1.2], "hydrogen bond", { left: true, step: 3, tone: "bad" }),
);
const grid = (c: Pt, n: number, m: number, gap: number, o: Look = {}, jog = 0): FigureElement[] => balls(Array.from({ length: n * m }, (_, i): Pt => [r3(c[0] + ((i % n) - (n - 1) / 2) * gap + jog * Math.sin(i * 2.7)), r3(c[1] + (Math.floor(i / n) - (m - 1) / 2) * gap + jog * Math.cos(i * 4.1))]), 0.2, o);
export const threeStates = fig(
  "Three boxes. Solid: molecules in neat close rows. Liquid: close but disordered. Gas: a few, far apart. The forces between them fall from solid to gas. Below, stronger forces give a higher boiling point.",
  5.4,
  [1.7, 5, 8.3].map((x) => box([x, 3.6], 2.6, 2.2, undefined, { tone: "muted", step: 1 })), grid([1.7, 3.6], 5, 4, 0.43, { step: 1 }), grid([5, 3.45], 5, 4, 0.45, { step: 1 }, 0.08), balls(spots([8.3, 3.6], 2, 1.6, 5), 0.2, { step: 1 }),
  text([1.7, 5], "solid", { step: 1 }), text([5, 5], "liquid", { step: 1 }), text([8.3, 5], "gas", { step: 1 }), text([3.35, 2], ">", { step: 1 }), text([1.7, 2], "strongest", { step: 1 }), text([5, 2], "weaker", { step: 1 }), text([6.65, 2], ">", { step: 1 }), text([8.3, 2], "almost none", { step: 1 }),
  text([5, 0.8], "stronger forces: higher melting, boiling", { step: 2, tone: "bad" }),
);
const ethene = (x: number, o: Look = {}): FigureElement[] => {
  const y = 2.5;
  return [bond([x, y], [x + 1.05, y], { order: 2, ...o }), ...[[-0.5, 0.65, 0], [-0.5, -0.65, 0], [0.5, 0.65, 1.05], [0.5, -0.65, 1.05]].map(([dx, dy, from]) => bond([x + from, y], [r3(x + from + dx), y + dy], o)), atom([x, y], "C", 0.34, o), atom([x + 1.05, y], "C", 0.34, o), ...[[-0.5, 0.65], [-0.5, -0.65], [1.55, 0.65], [1.55, -0.65]].map(([dx, dy]) => atom([r3(x + dx), y + dy], "H", 0.24, { ...o, tone: "muted" }))].flat();
};
export const etheneForces = fig(
  "Two ethene molecules, each two carbons joined by a double bond with four hydrogens. Only a weak dispersion force acts across the gap between them.",
  4.2,
  ethene(1.6), ethene(7.2), dashed([3.5, 2.5], [6.3, 2.5], { step: 2, tone: "bad" }), text([4.9, 3], "dispersion only", { step: 2, tone: "bad" }), text([4.9, 0.8], "nonpolar; every H is on C", { step: 1 }),
);

export const idealGasIdea = fig(
  "A cylinder of gas with a piston, labelled with its pressure, volume, amount and temperature: PV equals nRT. Beside it the same gas warmed: a new P, V and T, the same amount. Below, a heavier gas is denser.",
  7.4,
  piston(1.4, 3.2, 1.8, 2.6, 1.6, 8, { step: 1 }), text([1.4, 6.6], "P₁, V₁, T₁", { step: 1 }), text([5, 2.6], "PV = nRT", { step: 1, tone: "bad" }), text([5, 2], "same R for every gas", { step: 2 }),
  arrow([2.8, 4.4], [3.9, 4.4], { step: 3 }), text([3.35, 4.9], "warm", { step: 3, tone: "bad" }), piston(5.2, 3.2, 1.8, 2.6, 2.3, 8, { step: 3 }), text([5.2, 6.6], "P₂, V₂, T₂", { step: 3 }), text([8.2, 5.2], "P₁V₁ = P₂V₂", { step: 3 }), line([7, 4.85], [8.05, 4.85], { step: 3 }), line([8.35, 4.85], [9.4, 4.85], { step: 3 }), text([7.52, 4.5], "T₁", { step: 3 }), text([8.87, 4.5], "T₂", { step: 3 }),
  text([5, 0.9], "heavier molecules: denser gas", { step: 4 }),
);
export const gasConstant = fig(
  "The equation PV = nRT with the units that go with each R. With R 0.0821, P is in atmospheres and V in litres. With R 8.314, P is in pascals and V in cubic metres. T is in kelvin for both.",
  4.6,
  text([5, 4.2], "PV = nRT", { step: 1, tone: "bad" }),
  table(["", "P", "V", "T"], [["R = 0.0821", "atm", "L", "K"], ["R = 8.314", "Pa", "m³", "K"]], { top: 3.4, widths: [3, 2.2, 2.2, 2.2], steps: [1, 2] }), text([5, 0.6], "never °C", { step: 3, tone: "bad" }),
);
export const gasEquationUses = fig(
  "Left: a gas at P₁, V₁, T₁ becomes P₂, V₂, T₂ with the same amount: PV over T stays the same. Right: two equal boxes at the same T and P hold the same number of molecules; heavier molecules make the denser gas.",
  6,
  piston(1.1, 2.4, 1.4, 2.2, 1.9, 7, { step: 1 }), arrow([2.05, 3.4], [2.65, 3.4], { step: 1 }), piston(3.6, 2.4, 1.4, 2.2, 1.1, 7, { step: 1 }), text([1.1, 5.3], "1", { step: 1 }), text([3.6, 5.3], "2", { step: 1 }), text([2.35, 1.6], "PV/T the same", { step: 1 }),
  gas([6.4, 3.6], 1.9, 2.4, 7, { step: 2 }), box([8.8, 3.6], 1.9, 2.4, undefined, { step: 2, tone: "muted" }), balls(spots([8.8, 3.6], 1.3, 1.8, 7), 0.24, { step: 2, tone: "bad" }), text([6.4, 5.3], "small M", { step: 2 }), text([8.8, 5.3], "large M", { step: 2, tone: "bad" }), text([7.6, 1.6], "denser as M grows", { step: 2 }), text([7.6, 0.8], "M = dRT/P", { step: 2, tone: "bad" }),
);
export const molarVolume = fig(
  "A cube holding 1 mole of gas at 1 atmosphere and 273 kelvin: its volume is 22.4 litres, a cube of side about 28 centimetres.",
  4.8,
  box([2.7, 2.1], 2.6, 2.6), line([1.4, 3.4], [2.2, 4.2]), line([4, 3.4], [4.8, 4.2]), line([2.2, 4.2], [4.8, 4.2]), line([4, 0.8], [4.8, 1.6]), line([4.8, 1.6], [4.8, 4.2]), balls(spots([2.7, 2.1], 2.1, 2.1, 10)),
  text([5.2, 3.4], "1 mol, 1 atm, 273 K", { left: true, step: 1 }), text([5.2, 2.5], "V = nRT/P", { left: true, step: 1 }), text([5.2, 1.6], "= 22.4 L", { left: true, step: 2, tone: "bad" }),
);

export const daltonIdea = fig(
  "Three equal boxes. The first holds 2 blue molecules, pressure p₁. The second holds 4 red molecules, pressure p₂. The third holds all 6, and its pressure is p₁ plus p₂. Two of its six molecules are blue, so blue gives two sixths of the pressure.",
  5.8,
  gas([1.6, 4], 2.2, 2.2, 2, { step: 1, wall: 0 }), gas([4.7, 4], 2.2, 2.2, 4, { step: 1, wall: 0, seed: 3, tone: "bad" }), text([3.15, 4], "+", { step: 1 }), text([6.25, 4], "=", { step: 1 }), gas([8.2, 4], 2.2, 2.2, 2, { step: 1, wall: 0 }), balls(spots([8.2, 4], 1.8, 1.8, 4, 3), 0.13, { step: 1, tone: "bad" }),
  text([1.6, 2.4], "p₁", { step: 2 }), text([4.7, 2.4], "p₂", { step: 2, tone: "bad" }), text([8.2, 2.4], "p₁ + p₂", { step: 3 }), text([5, 1], "2 of 6 moles: 2/6 of the pressure", { step: 4 }),
);
export const partialSum = fig(
  "One bar, the total pressure, made of three parts: p₁, p₂ and p₃. Each part's length is its share of the moles. Mass is turned into moles before the share.",
  4.8,
  box([2.2, 3], 2.6, 0.9, "p₁", { step: 1 }), box([5.3, 3], 3.6, 0.9, "p₂", { step: 1, tone: "bad" }), box([8.2, 3], 2.2, 0.9, "p₃", { step: 1, tone: "good" }), line([0.9, 3.85], [9.3, 3.85], { step: 1, tone: "muted" }), text([5, 4.3], "total P", { step: 1 }),
  text([5, 1.9], "each part = its mole fraction × P", { step: 2 }), flow(0.7, ["mass", "moles", "fraction"], { step: 3 }),
);
export const gasOverWater = fig(
  "A jar upside down in a trough of water. The gas collected above the water is mixed with water vapour. The dry gas pressure is the total minus the aqueous tension.",
  6,
  box([3, 1.3], 5, 1.4, undefined, { tone: "muted" }), line([2.1, 1], [2.1, 5]), line([2.1, 5], [4.1, 5]), line([4.1, 5], [4.1, 1]), line([2.1, 2.4], [4.1, 2.4], { tone: "accent" }), balls(spots([3.1, 3.7], 1.5, 2, 7), 0.15, { tone: "good" }), balls(spots([3.1, 3.7], 1.5, 2, 4, 9), 0.11, { step: 1 }),
  text([4.6, 4.4], "gas (green)", { left: true, step: 1, tone: "good" }), text([4.6, 3.7], "+ water vapour", { left: true, step: 1 }), text([5.7, 2.6], "dry = total −", { left: true, step: 2, tone: "bad" }), text([5.7, 1.9], "aqueous tension", { left: true, step: 2, tone: "bad" }),
);
export const oxygenShare = fig(
  "A box with 1 oxygen and 3 nitrogen molecules, one mole each, at 2 atmospheres. A bar of 2 atmospheres is cut into four equal parts: oxygen's part is 0.5.",
  4.4,
  atom([1.2, 3.2], "O₂", 0.45, { tone: "bad" }), [2.6, 4, 5.4].map((x) => atom([x, 3.2], "N₂", 0.45)), text([7.9, 3.2], "share of O₂ = 1/4", { step: 1 }),
  box([1.55, 1.5], 2.1, 0.8, "0.5", { step: 2, tone: "bad" }), box([5.75, 1.5], 6.3, 0.8, "1.5 atm for N₂", { step: 2 }), text([5, 0.5], "2 atm in all", { step: 2, tone: "muted" }),
);

export const kineticIdea = fig(
  "Left: the ideal picture, tiny molecules moving at random, no size and no pull. Right: real molecules, which take up space and attract. Below: the same molecules pushed close together, where both matter most.",
  7,
  gas([2.5, 5], 3.8, 2.6, 9, { step: 1, wall: 0 }), spots([2.5, 5], 3.4, 2.2, 9).slice(0, 5).map((p, i) => arrow(p, [r3(p[0] + 0.5 * Math.cos(i * 2.4)), r3(p[1] + 0.5 * Math.sin(i * 2.4))], { step: 1, tone: "accent" })), text([2.5, 3.2], "ideal: no size, no pull", { step: 2 }),
  box([7.5, 5], 3.8, 2.6, undefined, { step: 3, tone: "muted" }), { kind: "atom", at: [6.4, 5.3], r: 0.5, step: 3, tone: "bad" }, { kind: "atom", at: [8.5, 4.7], r: 0.5, step: 3, tone: "bad" }, dashed([6.95, 5.15], [7.95, 4.85], { step: 3, tone: "bad" }), text([7.5, 3.2], "real: size and pull", { step: 3, tone: "bad" }),
  box([2.5, 1.5], 1.8, 1.5, undefined, { step: 4, tone: "muted" }), grid([2.5, 1.5], 4, 3, 0.42, { step: 4, tone: "bad" }, 0.03), text([3.8, 1.5], "crowded: biggest deviation", { left: true, step: 4 }),
);
export const postulates = fig(
  "Four small pictures of the kinetic theory: tiny dots in a large box; two molecules with no force between them; a ball bouncing off a wall at the same speed; and a cold box with short arrows beside a hot box with long arrows.",
  6.6,
  box([2.4, 5.2], 3.6, 1.6, undefined, { step: 1, tone: "muted" }), spots([2.4, 5.2], 3.2, 1.3, 9).map((p): FigureElement => ({ kind: "point", at: p, step: 1, small: true })), text([2.4, 3.95], "volume: negligible", { step: 1 }),
  balls([[6.6, 5.2], [8.8, 5.2]], 0.22, { step: 2 }), text([7.7, 5.2], "✗", { step: 2, tone: "bad" }), text([7.7, 3.95], "no attraction", { step: 2 }),
  line([3.8, 1.3], [3.8, 3], { step: 3 }), arrow([1.4, 2.9], [3.7, 2.15], { step: 3, tone: "accent" }), arrow([3.7, 2.15], [1.4, 1.4], { step: 3, tone: "accent" }), text([2.4, 0.6], "elastic: same speed", { step: 3 }),
  box([6.5, 2.2], 1.8, 1.5, undefined, { step: 4 }), box([8.8, 2.2], 1.8, 1.5, undefined, { step: 4, tone: "bad" }), [0, 1, 2].map((i) => [arrow([6, r3(1.8 + i * 0.4)], [6.4, r3(1.9 + i * 0.4)], { step: 4, tone: "accent" }), arrow([8.15, r3(1.75 + i * 0.4)], [9.45, r3(1.95 + i * 0.4)], { step: 4, tone: "bad" })]).flat(), text([7.6, 0.6], "hotter: more energy", { step: 4 }),
);
export const realGases = fig(
  "Left: a box of molecules squeezed and cooled, where a gas deviates most. Right: a temperature scale for water with the critical temperature 647.1 K marked: above it, no pressure makes a liquid; below it, enough pressure does.",
  6,
  box([2.2, 3.6], 2, 1.7, undefined, { step: 1, tone: "muted" }), grid([2.2, 3.6], 4, 3, 0.44, { step: 1, tone: "bad" }, 0.04), arrow([0.3, 3.6], [1.1, 3.6], { step: 1 }), arrow([4.1, 3.6], [3.3, 3.6], { step: 1 }), text([2.2, 5.1], "high pressure", { step: 1 }), text([2.2, 2.1], "low temperature", { step: 1 }), text([2.2, 1.3], "deviates most", { step: 1, tone: "bad" }),
  scale(5.1, 0.8, 4.6, { step: 2 }), line([4.9, 3.2], [9.6, 3.2], { step: 2, tone: "bad", dashed: true }), text([5.9, 3.6], "critical temperature", { left: true, step: 2, tone: "bad" }), text([5.9, 4.8], "above: always gas", { left: true, step: 2 }), text([5.9, 1.4], "below: can be liquid", { left: true, step: 2 }), text([5.9, 2.7], "water: 647.1 K", { left: true, step: 3, tone: "bad" }),
);
export const carbonDioxideTc = fig(
  "A temperature scale with carbon dioxide's critical temperature, 31 °C, marked, and 50 °C above it, where it stays a gas.",
  4.6,
  scale(2, 0.5, 3.8), line([1.8, 1.8], [2.2, 1.8], { tone: "bad" }), text([2.5, 1.8], "31 °C: critical temperature", { left: true, tone: "bad" }), line([1.8, 3.2], [2.2, 3.2], { step: 1 }), text([2.5, 3.2], "50 °C: above it", { left: true, step: 1 }), text([2.5, 2.5], "only gas up here", { left: true, step: 2 }), text([2.5, 0.9], "liquid possible here", { left: true, step: 2, tone: "muted" }),
);

const vapour = (o: { at: Pt; w: number; h: number; step?: number }) => {
  const p = plot({ ...o, x: "temperature", y: "vapour pressure" });
  return { ...p, f: (u: number) => 0.05 * Math.exp(3 * u) };
};
export const vapourIdea = (() => {
  const p = vapour({ at: [5.7, 3.5], w: 3.6, h: 2.6, step: 2 });
  const boil = Math.log(0.7 / 0.05) / 3;
  return fig(
    "Left: a closed flask of liquid with molecules escaping into the space above. Right: vapour pressure rising ever faster with temperature; the liquid boils where the curve meets the outside pressure. Below: a surface molecule pulled inward by its neighbours.",
    7.4,
    box([2.3, 5.2], 3, 3, undefined, { tone: "muted" }), area([[0.82, 3.72], [3.78, 3.72], [3.78, 4.9], [0.82, 4.9]]), balls(spots([2.3, 5.8], 2.4, 1.1, 6), 0.13, { step: 1 }), [1.4, 2.4, 3.2].map((x) => arrow([x, 4.7], [x, 5.3], { step: 1, tone: "bad" })), text([2.3, 7.05], "vapour pressure", { step: 1 }),
    p.axes, p.curve(p.f, { step: 2 }), line(p.pt(0, 0.7), p.pt(1, 0.7), { step: 3, tone: "bad", dashed: true }), { kind: "point", at: p.pt(boil, 0.7), step: 3, tone: "bad" }, text([6.8, 5.7], "outside", { step: 3, tone: "bad" }), text([8.8, 4.9], "boils", { step: 3, tone: "bad" }),
    balls([[1.1, 1.6], [1.8, 1.6], [2.5, 1.6], [1.45, 0.9], [2.15, 0.9]], 0.3, { step: 4 }), arrow([1.8, 1.55], [1.5, 1], { step: 4, tone: "bad" }), arrow([1.8, 1.55], [2.1, 1], { step: 4, tone: "bad" }), text([3.4, 1.25], "neighbours pull: surface tension", { left: true, step: 4 }),
  );
})();
export const boilingPressure = (() => {
  const p = vapour({ at: [1, 1.1], w: 5.4, h: 3.8 });
  const at = (v: number) => p.pt(Math.log(v / 0.05) / 3, v);
  return fig(
    "Water's vapour pressure curve crossed by three levels of outside pressure. On a mountain the level is low and water boils cooler; at 1 atmosphere it boils at 100 °C; in a pressure cooker the level is high and it boils hotter.",
    5.8,
    p.axes, p.curve(p.f), [[0.5, 1, "1 atm: 100 °C", "accent"], [0.3, 2, "mountain: cooler", "good"], [0.85, 2, "cooker: hotter", "bad"]].map(([v, s, w, t]) => { const q = at(v as number); const o = { step: s as number, tone: t as Look["tone"] }; return [line(p.pt(0, v as number), [6.2, q[1]], { ...o, dashed: true }), { kind: "point", at: q, ...o } as FigureElement, line(q, [q[0], 1.1], { ...o, dashed: true }), text([6.6, q[1]], w as string, { left: true, ...o })]; }).flat(),
  );
})();
export const tensionViscosity = fig(
  "Left: a molecule inside a liquid is pulled equally all ways; one at the surface is pulled inward only. Right: a ball sinks fast through water and slowly through honey, the more viscous. Warming lowers both.",
  6,
  area([[0.4, 1.6], [4.6, 1.6], [4.6, 4.7], [0.4, 4.7]], { step: 1 }), { kind: "atom", at: [1.4, 4.45], r: 0.22, step: 1, tone: "bad" }, [200, 235, 270, 305, 340].map((d) => arrow([1.4, 4.45], [r3(1.4 + 0.75 * Math.cos((d * Math.PI) / 180)), r3(4.45 + 0.75 * Math.sin((d * Math.PI) / 180))], { step: 1, tone: "bad" })), { kind: "atom", at: [3.3, 2.9], r: 0.22, step: 1 }, [0, 60, 120, 180, 240, 300].map((d) => arrow([3.3, 2.9], [r3(3.3 + 0.75 * Math.cos((d * Math.PI) / 180)), r3(2.9 + 0.75 * Math.sin((d * Math.PI) / 180))], { step: 1, tone: "accent" })), text([2.5, 5.2], "surface: pulled in", { step: 1, tone: "bad" }),
  [[6.4, "water", 1.7, 1.1, "accent"], [8.7, "honey", 3.1, 0.5, "bad"]].map(([x, n, y, l, t]) => [box([x as number, 3.2], 1.7, 3.2, undefined, { step: 2, tone: t as Look["tone"] }), circle([x as number, (y as number) + 0.35], 0.24, { step: 2 }), arrow([(x as number) + 0.5, (y as number) + 0.35 + (l as number)], [(x as number) + 0.5, (y as number) + 0.35], { step: 2 }), text([x as number, 5.2], n as string, { step: 2 })]).flat(), text([7.5, 1.15], "viscous: slower", { step: 2 }), text([5, 0.4], "both fall when warmed", { step: 3, tone: "good" }),
);
export const pressureCooker = fig(
  "A closed cooker with steam pressing at more than 1 atmosphere. Beside it: an open pan boils at 100 °C, the cooker hotter.",
  4.8,
  box([2.4, 2], 3, 2.2, undefined, { tone: "muted" }), area([[0.95, 0.95], [3.85, 0.95], [3.85, 1.9], [0.95, 1.9]]), box([2.4, 3.3], 3.3, 0.35, undefined, { tone: "muted" }), box([2.4, 3.7], 0.5, 0.4, undefined, { tone: "bad" }), balls(spots([2.4, 2.5], 2.4, 0.8, 9), 0.11, { step: 1, tone: "bad" }), text([4.6, 3.3], "above 1 atm", { left: true, step: 1, tone: "bad" }), text([4.6, 2.2], "open pan: 100 °C", { left: true, step: 2 }), text([4.6, 1.3], "cooker: hotter", { left: true, step: 2, tone: "bad" }),
);
