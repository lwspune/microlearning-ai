import type { FigureElement, Pt } from "../../types.ts";
import { arrow, bars, box, circle, fig, line, plot, table, tag, text, type Look } from "../../../figures/draw.ts";
import { atom, electron, pOrbital, polarPt, sphere } from "../../../figures/molecule.ts";

/** Structure of Atom's drawings (Balbharati Std XI Chemistry, Ch.4). Protons red, neutrons grey, electrons blue. */

/** Protons and neutrons packed round `c`. */
const nucleus = (c: Pt, p: number, n: number, o: Look = {}): FigureElement[] => {
  const total = p + n;
  return Array.from({ length: total }, (_, i): FigureElement => {
    const isP = Math.floor(((i + 1) * p) / total) > Math.floor((i * p) / total);
    const at = polarPt(c, 0.2 * Math.sqrt(i), i * 137.5);
    return { kind: "atom", at, r: 0.17, tone: isP ? "bad" : "muted", ...(o.step && { step: o.step }) };
  });
};
/** Electrons spaced round a ring. */
const ring = (c: Pt, r: number, n: number, o: Look & { start?: number } = {}): FigureElement[] => [
  circle(c, r, { dashed: true, tone: "muted", step: o.step }),
  ...Array.from({ length: n }, (_, i): FigureElement => ({ kind: "point", at: polarPt(c, r, (o.start ?? 90) + (i * 360) / n), ...(o.step && { step: o.step }), ...(o.tone && { tone: o.tone }) })),
];
/** A light wave from `a`, `len` long. */
const wave = (a: Pt, len: number, cycles: number, amp: number, o: Look = {}): FigureElement => ({
  kind: "curve",
  points: Array.from({ length: 121 }, (_, i): Pt => [Math.round((a[0] + (len * i) / 120) * 1000) / 1000, Math.round((a[1] + amp * Math.sin((i / 120) * cycles * 2 * Math.PI)) * 1000) / 1000]),
  ...o,
});
const cells = (x: number, y: number, fill: string[], o: Look = {}): FigureElement[] => fill.map((f, i) => box([Math.round((x + i * 0.7) * 100) / 100, y], 0.7, 0.65, f || undefined, o));

export const particlesIdea = fig(
  "Left: a lithium atom, a nucleus of 3 protons and 4 neutrons with 3 electrons around it. Protons 3 fix the element; protons plus neutrons give the mass number 7. Right: a lithium ion with the same nucleus and only 2 electrons.",
  6,
  nucleus([2.5, 3.8], 3, 4), ring([2.5, 3.8], 0.95, 2), ring([2.5, 3.8], 1.6, 1),
  text([2.5, 1.7], "Li atom"),
  text([2.5, 1.05], "Z = 3 protons: lithium", { step: 2, tone: "bad" }),
  text([2.5, 0.4], "A = 3 + 4 = 7", { step: 3 }),
  arrow([4.6, 3.8], [5.7, 3.8], { step: 4 }),
  nucleus([7.6, 3.8], 3, 4, { step: 4 }), ring([7.6, 3.8], 0.95, 2, { step: 4 }),
  text([7.6, 1.7], "Li⁺: 1 electron lost", { step: 4 }), text([7.6, 1.05], "same nucleus", { step: 4 }),
);
export const particlesTable = fig(
  "A table of the three particles. Proton: charge plus 1.6 × 10⁻¹⁹ C, mass about 1 u. Neutron: no charge, mass about 1 u. Electron: charge minus 1.6 × 10⁻¹⁹ C, mass 9.1 × 10⁻³¹ kg.",
  4.2,
  table(["", "charge", "mass"], [["proton", "+1.6 × 10⁻¹⁹ C", "about 1 u"], ["neutron", "0", "about 1 u"], ["electron", "−1.6 × 10⁻¹⁹ C", "9.1 × 10⁻³¹ kg"]], { top: 3.8, widths: [2, 3.8, 3.8], steps: true }),
);
export const nuclideSymbol = fig(
  "The symbol of chlorine-35: mass number 35 at the top left, atomic number 17 at the bottom left. Neutrons are 35 minus 17, 18. A neutral atom has 17 electrons and the chloride ion 18.",
  5,
  atom([3, 3.4], "Cl", 0.7), text([1.95, 4.05], "35"), text([1.95, 2.8], "17"),
  text([4.2, 4.05], "A: protons + neutrons", { left: true, step: 1 }), text([4.2, 2.8], "Z: protons", { left: true, step: 1 }),
  text([5, 1.7], "neutrons = 35 − 17 = 18", { step: 2 }),
  tag([2.7, 0.6], "Cl: 17 electrons", { step: 3 }), tag([7.2, 0.6], "Cl⁻: 18 electrons", { step: 3, tone: "bad" }),
);

const twoNuclei = (y: number, a: [number, number, string], b: [number, number, string], words: string, step: number): FigureElement[] => [
  ...nucleus([1.2, y], a[0], a[1], { step }), text([2.8, y], a[2], { step }),
  ...nucleus([4.4, y], b[0], b[1], { step }), text([6, y], b[2], { step }),
  text([6.9, y], words, { left: true, step, tone: "bad" }),
];
export const isotopesIdea = fig(
  "Three pairs of nuclei. Carbon-12 and carbon-14: the same 6 protons. Carbon-14 and nitrogen-14: the same mass number, 14. Carbon-14 and oxygen-16: the same 8 neutrons.",
  7.1,
  twoNuclei(5.5, [6, 6, "¹²C"], [6, 8, "¹⁴C"], "same Z: isotopes", 2),
  twoNuclei(3.4, [6, 8, "¹⁴C"], [7, 7, "¹⁴N"], "same A: isobars", 3),
  twoNuclei(1.3, [6, 8, "¹⁴C"], [8, 8, "¹⁶O"], "same N: isotones", 4),
  text([5, 6.75], "red: protons, grey: neutrons", { tone: "muted" }),
);
export const isotopesTable = fig(
  "A table of the lesson's pairs. Isotopes: carbon-12 and carbon-14, both Z 6. Isobars: argon-40 and potassium-40, both A 40. Isotones: carbon-14 and oxygen-16, both 8 neutrons. Isoelectronic: O²⁻, Na⁺ and Ne, 10 electrons each.",
  5.1,
  table(["", "examples", "what matches"], [["isotopes", "¹²C, ¹⁴C", "Z = 6"], ["isobars", "⁴⁰Ar, ⁴⁰K", "A = 40"], ["isotones", "¹⁴C, ¹⁶O", "8 neutrons"], ["isoelectronic", "O²⁻, Na⁺, Ne", "10 electrons"]], { top: 4.7, widths: [3.2, 3.2, 3.2], steps: true }),
);
export const chlorineAverage = fig(
  "Four chlorine atoms: three of mass 35 and one of mass 37. Their masses add up to 142; divided by 4 this is 35.5.",
  3.6,
  [1.4, 3.4, 5.4].map((x) => atom([x, 2.5], "35", 0.6, { tone: "good" })), atom([7.6, 2.5], "37", 0.68, { tone: "bad" }),
  text([4.5, 1.3], "3 × 35 + 37 = 142", { step: 2 }), text([4.5, 0.6], "142 ÷ 4 = 35.5 u", { step: 2, tone: "bad" }),
);

export const goldFoil = fig(
  "Alpha particles come from the left at a row of gold atoms, each a large empty circle with a tiny positive nucleus. Most go straight through. One passing close to a nucleus bends away; one aimed at a nucleus bounces back.",
  6.4,
  [[5.8, 0], [4, 0], [2.2, 0]].map(([y]) => [circle([5.4, y - 0.4], 0.88, { tone: "muted", dashed: true }), atom([5.4, y - 0.4], "+", 0.2, { tone: "bad", step: 2 })]).flat(),
  arrow([0.3, 4.85], [9.7, 4.85], { step: 1, tone: "accent" }), arrow([0.3, 2.35], [9.7, 2.35], { step: 1, tone: "accent" }), arrow([0.3, 1.15], [9.7, 1.15], { step: 1, tone: "accent" }),
  text([8, 4.45], "most: straight", { step: 1 }),
  line([0.3, 5.65], [5, 5.65], { step: 2, tone: "good" }), arrow([5, 5.65], [8, 6.25], { step: 2, tone: "good" }), text([9, 5.9], "bent", { step: 2 }),
  line([0.3, 3.68], [5.05, 3.62], { step: 2, tone: "bad" }), arrow([5.05, 3.62], [1.6, 3.2], { step: 2, tone: "bad" }), text([2.6, 3.95], "a few bounce back", { step: 2, tone: "bad" }),
  text([0.3, 1.55], "α", { left: true, step: 1 }),
);
export const rutherfordModel = fig(
  "The nuclear atom: a tiny positive nucleus in the middle holding almost all the mass, and electrons going round it. The nucleus is about 10⁻¹⁵ m across, the atom about 10⁻¹⁰ m, a hundred thousand times wider.",
  5.6,
  atom([3, 3], "+", 0.24, { tone: "bad" }), text([5.6, 4.6], "nucleus: + charge", { left: true, step: 1 }), line([5.5, 4.6], [3.25, 3.1], { step: 1, tone: "muted" }),
  line([0.7, 0.6], [5.3, 0.6], { step: 2 }), text([5.6, 0.6], "atom: 10⁻¹⁰ m", { left: true, step: 2 }), text([5.6, 1.7], "nucleus: 10⁻¹⁵ m", { left: true, step: 2, tone: "bad" }),
  ring([3, 3], 1.4, 2, { step: 3 }), ring([3, 3], 2.2, 3, { step: 3, start: 70 }), text([5.6, 3.2], "electrons revolve", { left: true, step: 3 }),
);
const spiral: Pt[] = Array.from({ length: 160 }, (_, i): Pt => { const t = i / 159; return polarPt([2.5, 3], 1.8 * (1 - t) + 0.25, 90 + 1260 * t); });
export const rutherfordDrawbacks = fig(
  "Left: an electron losing energy spirals into the nucleus, so the atom would collapse. Right: a smooth band of every colour, which the spiral would give, above the separate lines that atoms really give.",
  5.6,
  { kind: "curve", points: spiral, step: 1 }, atom([2.5, 3], "+", 0.24, { tone: "bad" }), { kind: "point", at: polarPt([2.5, 3], 2.05, 90) },
  text([2.5, 0.4], "atom should collapse", { step: 1, tone: "bad" }),
  box([7.4, 4], 4.4, 0.8, undefined, { step: 2, tone: "muted" }), text([7.4, 4.85], "model predicts: all colours", { step: 2 }),
  [5.6, 6.5, 7.9, 9.1].map((x) => line([x, 1.7], [x, 2.5], { step: 2, tone: "bad" })), text([7.4, 3], "atoms give: lines", { step: 2 }),
  text([7.4, 0.4], "no electron layout", { step: 3 }),
);
export const thomsonTest = fig(
  "Left: Thomson's atom, positive charge spread through a ball: an alpha particle goes straight through. Right: the same charge in one tiny nucleus: an alpha particle aimed at it is turned back.",
  4.8,
  sphere([2.4, 2.9], 1.3, { tone: "bad" }), arrow([0.2, 2.9], [4.7, 2.9], { step: 1, tone: "accent" }), text([2.4, 0.9], "spread out: too weak", { step: 1 }),
  circle([7.8, 2.9], 1.3, { dashed: true, tone: "muted" }), atom([7.8, 2.9], "+", 0.24, { tone: "bad" }),
  line([5.2, 3.05], [7.45, 2.95], { step: 2, tone: "accent" }), arrow([7.45, 2.95], [5.3, 2.2], { step: 2, tone: "accent" }), text([7.6, 0.9], "one nucleus: turned back", { step: 2, tone: "bad" }),
);

export const lightIdea = fig(
  "A long wave above a short wave: the shorter wavelength has more waves in the same length, a higher frequency. Below, energy arriving in separate packets of size hν. At the bottom, hydrogen's line spectrum: a few separate lines on a dark band.",
  7.6,
  wave([0.4, 6.7], 5.2, 2, 0.5, { step: 1 }), text([6, 6.7], "wave: c = νλ", { left: true, step: 1 }),
  wave([0.4, 5.1], 5.2, 6, 0.5, { step: 2, tone: "bad" }), text([6, 5.1], "short λ, high ν", { left: true, step: 2 }),
  [0.9, 2.3, 3.7, 5.1].map((x) => atom([x, 3.4], "hν", 0.45, { step: 3 })), text([6, 3.4], "packets of energy", { left: true, step: 3 }),
  box([3, 1.5], 5.2, 1, undefined, { step: 4, tone: "muted" }), [0.8, 1.15, 2.2, 4.9].map((x) => line([x, 1.05], [x, 1.95], { step: 4, tone: "bad" })), text([6, 1.5], "hydrogen: 4 lines", { left: true, step: 4 }),
);
export const waveQuantities = fig(
  "A wave with one wavelength, λ, marked from crest to crest. The number of waves in one metre is the wavenumber. A scale shows 750 nanometres equal to 7.5 × 10⁻⁷ metres.",
  4.8,
  wave([0.5, 3], 9, 3, 0.7), line([1.25, 4], [4.25, 4], { step: 1, tone: "bad" }), text([2.75, 4.45], "λ", { step: 1, tone: "bad" }), text([7, 4.45], "ν: waves passing in 1 s", { step: 1 }),
  text([5, 1.6], "wavenumber = 1/λ: waves in 1 m", { step: 2 }), text([5, 0.7], "750 nm = 750 × 10⁻⁹ m", { step: 3 }),
);
export const photonEnergies = fig(
  "Two bars to scale for the energy of one photon: blue light of 400 nm, 4.97 × 10⁻¹⁹ J, and red light of 750 nm, 2.65 × 10⁻¹⁹ J. Below, hydrogen's line spectrum.",
  4.8,
  text([5, 4.4], "E = hc/λ", { step: 1 }),
  bars([["400 nm", 4.97, { step: 2 }, "5.0 × 10⁻¹⁹ J"], ["750 nm", 2.65, { step: 2, tone: "bad" }, "2.7 × 10⁻¹⁹ J"]], { top: 3.5, left: 2, length: 4.4 }),
  box([4.6, 1.1], 5.2, 0.9, undefined, { step: 3, tone: "muted" }), [2.4, 2.75, 3.8, 6.5].map((x) => line([x, 0.7], [x, 1.5], { step: 3, tone: "bad" })), text([7.4, 1.1], "hydrogen", { left: true, step: 3 }),
);

export const bohrIdea = fig(
  "Left: a nucleus with three allowed circular orbits, n equal to 1, 2 and 3; an electron falling from orbit 3 to orbit 2 sends out one photon. Right: the energy levels, which crowd together towards the top.",
  6,
  atom([2.8, 3.1], "+", 0.24, { tone: "bad" }),
  [0.75, 1.5, 2.4].map((r, i) => circle([2.8, 3.1], r, { step: 1, tone: i === 1 ? "accent" : "muted" })), [["1", 0.75], ["2", 1.5], ["3", 2.4]].map(([n, r]) => text([2.8 + (r as number), 3.1], n as string, { step: 1 })),
  { kind: "point", at: polarPt([2.8, 3.1], 1.5, 120), step: 2 },
  arrow(polarPt([2.8, 3.1], 2.4, 60), polarPt([2.8, 3.1], 1.5, 60), { step: 3, tone: "bad" }), text([4.6, 5.5], "photon", { step: 3, tone: "bad" }),
  [[1, 0.8], [2, 3.8], [3, 4.36], [4, 4.55]].map(([n, y]) => [line([6.6, y], [8.6, y], { step: 4 }), ...(n < 4 ? [text([8.8, y - (n === 3 ? 0 : 0.05)], `n = ${n}`, { left: true, step: 4 })] : [])]).flat(), text([7.6, 5.1], "closer and closer", { step: 4 }),
);
export const bohrOrbits = fig(
  "Hydrogen's first three orbits to scale, radii 52.9, 212 and 476 pm, that is 1, 4 and 9 times the first. Beside them the energies: minus 2.18, minus 0.545 and minus 0.242, all times 10⁻¹⁸ J.",
  5.8,
  atom([2.7, 2.9], "+", 0.12, { tone: "bad" }), [1, 4, 9].map((k) => circle([2.7, 2.9], 0.29 * k, { step: 1 })),
  text([6, 4.7], "r₁ = 52.9 pm", { left: true, step: 1 }), text([6, 4.05], "r₂ = 4 × r₁", { left: true, step: 1 }), text([6, 3.4], "r₃ = 9 × r₁", { left: true, step: 1 }),
  text([6, 2.4], "E₁ = −2.18 × 10⁻¹⁸ J", { left: true, step: 2, tone: "bad" }), text([6, 1.75], "E₂ = E₁ ÷ 4", { left: true, step: 2, tone: "bad" }), text([6, 0.8], "negative: bound", { left: true, step: 3 }),
);
const levelY = (n: number) => Math.round((5.2 - 4.4 / n ** 2) * 1000) / 1000;
export const hydrogenSpectra = fig(
  "Hydrogen's energy levels n equal to 1 to 5. Arrows from levels 3, 4 and 5 down to level 2 are the visible Balmer lines.",
  5.8,
  [1, 2, 3, 4, 5].map((n) => line([1.6, levelY(n)], [7.2, levelY(n)], { tone: n === 2 ? "accent" : "muted" })), [1, 2, 3].map((n) => text([7.4, levelY(n)], `n = ${n}`, { left: true })),
  [3, 4, 5].map((n, i) => arrow([2.6 + i * 1.5, levelY(n)], [2.6 + i * 1.5, levelY(2)], { step: 2, tone: "bad" })), text([4.4, 3.4], "falls to n = 2: visible (Balmer)", { step: 2, tone: "bad" }), text([4.4, 2.2], "photon energy = gap between levels", { step: 1 }),
);
export const secondOrbit = fig(
  "Two energy levels drawn to scale below zero: E₁ at minus 21.8 × 10⁻¹⁹ J and E₂, a quarter as deep, at minus 5.45 × 10⁻¹⁹ J.",
  5,
  line([0.4, 4.5], [5.2, 4.5], { tone: "muted", dashed: true }), text([5.5, 4.5], "0: electron free", { left: true, tone: "muted" }), line([0.4, 0.6], [5.2, 0.6]), text([5.5, 0.6], "E₁ = −21.8 × 10⁻¹⁹ J", { left: true }),
  line([0.4, 3.52], [5.2, 3.52], { step: 1, tone: "bad" }), text([5.5, 3.52], "E₂ = E₁ ÷ 2²", { left: true, step: 1, tone: "bad" }), text([5.5, 2.8], "= −5.45 × 10⁻¹⁹ J", { left: true, step: 2, tone: "bad" }),
);

export const orbitalsIdea = fig(
  "Top left: a sharp circular orbit. Top right: an orbital, a cloud that is densest near the nucleus. Below: shell 2 holds subshells 2s and 2p; 2s has one orbital and 2p has three, each a box for two electrons of opposite spin.",
  7.4,
  circle([2, 5.8], 1.1, { step: 1 }), { kind: "point", at: [3.1, 5.8], step: 1 }, atom([2, 5.8], "+", 0.2, { tone: "bad", step: 1 }), text([2, 4.2], "orbit: exact path ✗", { step: 1 }),
  [1.2, 0.85, 0.5].map((r) => sphere([7.4, 5.8], r, { step: 1 })), text([7.4, 4.2], "orbital: likely region ✓", { step: 1, tone: "good" }),
  text([5, 3.35], "n, l and mₗ pick the orbital, mₛ the spin", { step: 2 }),
  tag([1.6, 1.9], "shell 2", { step: 3 }), arrow([2.65, 2.1], [3.7, 2.35], { step: 3 }), arrow([2.65, 1.7], [3.7, 1.15], { step: 3 }), text([4.2, 2.35], "2p", { step: 3 }), text([4.2, 1.1], "2s", { step: 3 }),
  cells(5.3, 2.35, ["↑↓", "↑↓", "↑↓"], { step: 4 }), cells(5.3, 1.1, ["↑↓"], { step: 4 }), text([7.6, 1.1], "2 electrons each", { left: true, step: 4 }),
);
export const quantumTable = fig(
  "A table of the four quantum numbers. n: size and energy, values 1, 2, 3 and up. l: shape, 0 to n minus 1. m with subscript l: orientation, minus l to plus l. m with subscript s: spin, plus or minus one half.",
  5.1,
  table(["", "tells you", "values"], [["n", "size, energy", "1, 2, 3, …"], ["l", "shape", "0 to n − 1"], ["mₗ", "orientation", "−l to +l"], ["mₛ", "spin", "+½ or −½"]], { top: 4.7, widths: [1.4, 3.6, 3.6], steps: true }),
);
export const orbitalShapes = fig(
  "Top: shell 1 has 1 orbital and 2 electrons, shell 2 has 4 and 8, shell 3 has 9 and 18. Bottom: an s orbital, round, and the three p orbitals, dumbbells along the x, y and z directions.",
  6.4,
  table(["", "n = 1", "n = 2", "n = 3"], [["orbitals n²", "1", "4", "9"], ["electrons 2n²", "2", "8", "18"]], { top: 6, widths: [3.2, 2, 2, 2], steps: [1, 1] }),
  sphere([1.4, 1.9], 0.8, { step: 2 }), pOrbital([4, 1.9], 0, 0.95, 0.75, { step: 2 }), pOrbital([6.4, 1.9], 90, 0.95, 0.75, { step: 2 }), pOrbital([8.6, 1.9], 40, 0.95, 0.75, { step: 2 }),
  [[1.4, "s"], [4, "pₓ"], [6.4, "p, up"], [8.6, "p, out of page"]].map(([x, l]) => text([x as number, 0.4], l as string, { step: 2 })),
);
export const mShell = fig(
  "The M shell's orbitals as boxes: one 3s, three 3p and five 3d, 9 in all. Each holds a pair of electrons, 18 in all.",
  4.4,
  [["3d", 3.6, 5], ["3p", 2.7, 3], ["3s", 1.8, 1]].map(([l, y, n]) => [text([1.4, y as number], l as string), ...cells(2.6, y as number, Array(n as number).fill(""), { step: 1 }), ...Array.from({ length: n as number }, (_, i) => text([2.6 + 0.7 * i, y as number], "↑↓", { step: 2 }))]).flat(),
  text([6.5, 2.7], "1 + 3 + 5 = 9 orbitals", { left: true, step: 1 }), text([5, 0.7], "2 × 9 = 18 electrons", { step: 2, tone: "bad" }),
);

export const configurationIdea = fig(
  "Orbital boxes for nitrogen, lowest energy at the bottom: 1s and 2s hold pairs with opposite spins, and the three 2p orbitals hold one electron each before any pairs. Beside them, a half-filled and a full p subshell marked extra stable.",
  5.4,
  arrow([0.6, 0.7], [0.6, 4.8]), text([0.7, 5.1], "energy", { tone: "muted" }),
  [["1s", 0.9, 1], ["2s", 2.2, 1], ["2p", 3.6, 3]].map(([l, y, n]) => [text([1.5, y as number], l as string, { step: 1 }), ...cells(2.5, y as number, Array(n as number).fill(""), { step: 1 })]).flat(),
  text([2.5, 0.9], "↑↓", { step: 2 }), text([2.5, 2.2], "↑↓", { step: 2 }), [0, 1, 2].map((i) => text([2.5 + 0.7 * i, 3.6], "↑", { step: 3 })), text([3.2, 0.9], "opposite spins", { left: true, step: 2 }), text([4.6, 3.6], "singly first", { left: true, step: 3 }),
  cells(7.4, 2.3, ["↑", "↑", "↑"], { step: 4, tone: "good" }), cells(7.4, 1.2, ["↑↓", "↑↓", "↑↓"], { step: 4, tone: "good" }), text([8.1, 0.4], "extra stable", { step: 4, tone: "good" }),
);
const madelung: [string, number, number][] = [["1s", 0, 0], ["2s", 0, 1], ["2p", 1, 1], ["3s", 0, 2], ["3p", 1, 2], ["3d", 2, 2], ["4s", 0, 3], ["4p", 1, 3]];
export const fillingRules = fig(
  "Left: the order of filling, 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, shown by diagonal arrows through a grid of subshells. Right: two electrons in one box must have opposite spins; three electrons in three equal orbitals sit one in each with parallel spins.",
  5.4,
  madelung.map(([l, c, r]) => text([1 + c * 1.35, 4.6 - r * 1.1], l, { step: 1 })),
  [[[4.15, 2.77], [1.9, 0.93]], [[1.45, 4.85], [0.5, 4.1]], [[1.45, 3.75], [0.5, 3]], [[2.8, 3.75], [0.5, 1.9]], [[2.8, 2.65], [0.5, 0.8]]].map(([a, b]) => arrow(a as Pt, b as Pt, { step: 1, tone: "accent" })), text([2.4, 0.4], "4s fills before 3d", { step: 1, tone: "bad" }),
  text([7.2, 4.8], "Pauli", { step: 2 }), cells(6.4, 4.1, ["↑↓"], { step: 2, tone: "good" }), text([6.9, 4.1], "✓", { left: true, step: 2, tone: "good" }), cells(8.4, 4.1, ["↑↑"], { step: 2, tone: "bad" }), text([8.9, 4.1], "✗", { left: true, step: 2, tone: "bad" }),
  text([7.2, 2.9], "Hund", { step: 3 }), cells(6.4, 2.2, ["↑", "↑", "↑"], { step: 3, tone: "good" }), text([8.3, 2.2], "✓", { left: true, step: 3, tone: "good" }), cells(6.4, 1.2, ["↑↓", "↑", ""], { step: 3, tone: "bad" }), text([8.3, 1.2], "✗", { left: true, step: 3, tone: "bad" }),
);
const d4s = (y: number, name: string, d: string[], s: string, step: number, words: string): FigureElement[] => [text([0.9, y], name, { step }), ...cells(2, y, d, { step }), ...cells(6.1, y, [s], { step, tone: "bad" }), text([6.6, y], words, { left: true, step })];
export const crCuFe = fig(
  "Orbital boxes, five for 3d and one for 4s. Chromium: five single 3d electrons and one 4s, half-filled. Copper: five 3d pairs and one 4s, full. The iron 2+ ion: six 3d electrons and an empty 4s.",
  4.4,
  text([3.4, 4], "3d", { tone: "muted" }), text([6.1, 4], "4s", { tone: "muted" }),
  d4s(3.2, "Cr", ["↑", "↑", "↑", "↑", "↑"], "↑", 1, "d⁵: half-filled"), d4s(2.2, "Cu", ["↑↓", "↑↓", "↑↓", "↑↓", "↑↓"], "↑", 1, "d¹⁰: full"), d4s(1.2, "Fe²⁺", ["↑↓", "↑", "↑", "↑", "↑"], "", 2, "4s lost first"),
);
export const siliconBoxes = fig(
  "Orbital boxes for silicon: 1s, 2s, 2p and 3s are full; two of the three 3p orbitals hold one electron each, so 2 electrons are unpaired.",
  3.2,
  [["1s", 0.8, ["↑↓"]], ["2s", 2, ["↑↓"]], ["2p", 3.2, ["↑↓", "↑↓", "↑↓"]], ["3s", 5.8, ["↑↓"]]].map(([l, x, f]) => [...cells(x as number, 2, f as string[], { step: 1 }), text([(x as number) + ((f as string[]).length - 1) * 0.35, 1.2], l as string, { step: 1 })]).flat(),
  cells(7, 2, ["↑", "↑", ""], { step: 2, tone: "bad" }), text([7.7, 1.2], "3p", { step: 2 }), text([7, 0.4], "2 unpaired", { step: 2, tone: "bad" }),
);

const metal = (step?: number): FigureElement => box([5, 0.8], 9, 1, "metal", { tone: "muted", step });
export const photoelectricIdea = fig(
  "Left: a red wave, below the threshold frequency, strikes a metal and nothing leaves. Right: a blue wave of higher frequency strikes it, and one photon frees one electron, which flies off with the energy left over.",
  6.6,
  metal(), text([5, 6.2], "photon energy E = hν", { step: 2 }),
  wave([0.6, 3.6], 3, 2, 0.35, { step: 4, tone: "bad" }), arrow([2.1, 3], [2.1, 1.4], { step: 4, tone: "bad" }), text([2.3, 4.6], "low ν: no electron", { step: 4, tone: "bad" }),
  wave([5.4, 3.6], 1.9, 4, 0.35, { step: 1 }), arrow([6.4, 3], [6.8, 1.45], { step: 1, tone: "accent" }), electron([7.1, 1.55], { step: 1, tone: "good" }), arrow([7.2, 1.7], [8.9, 3.9], { step: 1, tone: "good" }), text([9.1, 4.35], "e⁻", { step: 1, tone: "good" }),
  text([6.4, 5.4], "1 photon: 1 electron", { step: 3 }), text([8.9, 2.3], "faster", { step: 5, tone: "good" }),
);
export const einsteinEquation = (() => {
  const p = plot({ at: [6, 1.6], w: 3.2, h: 2.6, x: "frequency ν", y: "largest KE", step: 3 });
  return fig(
    "Left: a tall bar, the photon energy hν, equal to two stacked bars: the work function hν₀ at the bottom and the kinetic energy on top. Right: a graph of largest kinetic energy against frequency, a straight line that starts from the threshold frequency ν₀.",
    5.6,
    box([1.2, 2.8], 1.3, 3.6, "hν", { step: 2 }), text([2.35, 2.8], "=", { step: 2 }), box([3.5, 1.9], 1.3, 1.8, "W₀", { step: 1, tone: "bad" }), box([3.5, 3.7], 1.3, 1.8, "KE", { step: 2, tone: "good" }),
    text([2.4, 0.5], "W₀ = hν₀ is paid first", { step: 1 }), p.axes, p.curve((u) => 1.35 * (u - 0.3), { from: 0.3, step: 3, tone: "good" }), text([p.pt(0.3, 0)[0], 2.15], "ν₀", { step: 3, tone: "bad" }),
  );
})();
export const brightnessFrequency = fig(
  "A table comparing light above and below the threshold. Brighter light above it frees more electrons; higher frequency makes each electron faster; brighter light below the threshold frees none.",
  4.6,
  table(["", "electrons per s", "energy of each"], [["brighter", "more", "same"], ["higher ν", "same", "more"], ["below ν₀", "none", "none"]], { top: 4.2, widths: [2.4, 3.6, 3.6], steps: true }), text([5, 0.5], "light acts as wave and as particle", { step: 4 }),
);

export const matterWaves = fig(
  "Top: a light wave and a photon, light acting as both. Middle: an electron with a long wave and a ball with a wave too short to see, drawn as a flat line. Bottom: a sharp orbit crossed out and a fuzzy cloud where the electron is likely.",
  7.4,
  wave([0.6, 6.6], 2.4, 3, 0.35, { step: 1 }), text([3.8, 6.6], "and", { step: 1 }), atom([5, 6.6], "hν", 0.42, { step: 1 }), text([6, 6.6], "light: both", { left: true, step: 1 }),
  electron([0.6, 5], { step: 2 }), wave([0.9, 5], 4.2, 3, 0.4, { step: 2 }), text([6, 5], "electron: λ = h/mv", { left: true, step: 2 }),
  { kind: "atom", at: [0.75, 3.7], r: 0.35, step: 3, tone: "muted" }, line([1.2, 3.7], [5.1, 3.7], { step: 3, tone: "muted" }), text([6, 3.7], "ball: λ far too small", { left: true, step: 3 }),
  text([5, 2.75], "position and momentum: never both exact", { step: 4 }),
  circle([2, 1.2], 0.75, { step: 5, tone: "bad" }), text([3.2, 1.2], "✗ orbit", { left: true, step: 5, tone: "bad" }), [0.95, 0.65, 0.35].map((r) => sphere([5.9, 1.2], r, { step: 5 })), text([7.1, 1.2], "✓ likely", { left: true, step: 5, tone: "good" }),
);
export const deBroglieSizes = fig(
  "A scale of lengths in metres from 10⁻³⁴ to 10⁻¹⁰. A ball's wavelength sits at 10⁻³⁴ and a nucleus at 10⁻¹⁵; an atom's size and an electron's wavelength both sit at 10⁻¹⁰.",
  4.6,
  text([5, 4.2], "λ = h/mv: more momentum, shorter wave", { step: 1 }), arrow([0.4, 1.9], [9.8, 1.9]), text([9.2, 0.7], "metres", { tone: "muted" }),
  [[8.8, "10⁻¹⁰", "electron: λ = atom's size", 3, 7.2, "good"], [7.1, "10⁻¹⁵", "", 3, 0, "muted"], [0.8, "10⁻³⁴", "ball", 4, 0.9, "bad"]].map(([x, l, w, s, tx, tone]) => [line([x as number, 1.7], [x as number, 2.1], { step: s as number, tone: tone as Look["tone"] }), text([x as number, 1.35 - (x === 8.8 ? 0.0 : 0)], l as string, { step: s as number }), ...(w ? [text([tx as number, 2.6], w as string, { step: s as number, tone: tone as Look["tone"] })] : [])]).flat(), text([6.6, 0.5], "nucleus: 10⁻¹⁵", { step: 3, tone: "muted" }),
);
const packet = (c: Pt, half: number, step: number, tone: Look["tone"]): FigureElement => ({ kind: "curve", points: Array.from({ length: 161 }, (_, i): Pt => { const x = -1.9 + (3.8 * i) / 160; return [Math.round((c[0] + x) * 1000) / 1000, Math.round((c[1] + 0.7 * Math.exp(-((x / half) ** 2)) * Math.cos(x * 9)) * 1000) / 1000]; }), step, tone });
export const uncertainty = fig(
  "Left: a wave spread over a wide region, position uncertain but momentum well known. Right: a wave squeezed into a narrow region, position well known but momentum uncertain. Below: a sharp Bohr orbit crossed out.",
  5.6,
  text([5, 5.2], "Δx × Δp ≥ h/4π", { step: 1 }), packet([2.4, 3.6], 1.3, 3, "accent"), packet([7.6, 3.6], 0.3, 3, "bad"),
  text([2.4, 2.4], "Δx large, Δp small", { step: 3 }), text([7.6, 2.4], "Δx small, Δp large", { step: 3, tone: "bad" }), text([5, 1.4], "a limit of nature, not of instruments", { step: 4 }), text([5, 0.5], "so no exact orbits: orbitals", { step: 5, tone: "good" }),
);
