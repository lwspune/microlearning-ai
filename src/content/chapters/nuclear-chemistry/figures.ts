import type { FigureElement, Pt } from "../../types.ts";
import { arrow, bars, box, circle, fig, flow, line, plot, table, tag, text, type Look } from "../../../figures/draw.ts";
import { electron, nucleus } from "../../../figures/molecule.ts";

/** Nuclear Chemistry's drawings (Balbharati Std XI Chemistry, Ch.13). Protons red, neutrons grey, electrons blue. */

const r3 = (v: number) => Math.round(v * 1000) / 1000;
/** Two nuclei side by side with their names and what they share. */
const pair = (y: number, a: [number, number, string], b: [number, number, string], words: string, step: number, r = 0.13): FigureElement[] => [
  ...nucleus([1, y], a[0], a[1], { r, step }), text([2.35, y], a[2], { step }), ...nucleus([3.9, y], b[0], b[1], { r, step }), text([5.3, y], b[2], { step }), text([6.1, y], words, { left: true, step, tone: "bad" }),
];
/** A gamma ray or other wave from `a` to the right. */
const wiggle = (a: Pt, len: number, o: Look = {}): FigureElement => ({ kind: "curve", points: Array.from({ length: 81 }, (_, i): Pt => [r3(a[0] + (len * i) / 80), r3(a[1] + 0.18 * Math.sin((i / 80) * 10 * Math.PI))]), ...o });
/** `n` atoms of a sample in a square, the first `left` still undecayed. */
const sample = (x: number, y: number, left: number, o: Look = {}): FigureElement[] =>
  Array.from({ length: 16 }, (_, i): FigureElement => { const k = (i * 7) % 16; return { kind: "atom", at: [r3(x + (k % 4) * 0.42), r3(y + Math.floor(k / 4) * 0.42)], r: 0.17, tone: i < left ? "bad" : "muted", ...(o.step && { step: o.step }) }; });

export const nuclideIdea = fig(
  "Top: a carbon-12 nucleus, 6 protons and 6 neutrons, 12 in all. Then what pairs of nuclides can share: Z for isotopes, A for isobars, N for isotones. Bottom: hydrogen-3 with 1 proton and 2 neutrons, helium-3 with 2 protons and 1 neutron, mirror nuclei.",
  7,
  nucleus([1.4, 5.8], 6, 6, { step: 1 }), text([2.8, 6.2], "Z = 6 protons, N = 6 neutrons", { left: true, step: 1 }), text([2.8, 5.4], "A = 6 + 6 = 12: ¹²C", { left: true, step: 1 }),
  text([5, 4.2], "share one number, get a name", { step: 2 }), [["same Z", "isotopes"], ["same A", "isobars"], ["same N", "isotones"]].map(([a, b], i) => [text([r3(1.8 + i * 3.2), 3.5], a, { step: 3 }), box([r3(1.8 + i * 3.2), 2.8], 2.6, 0.85, b, { step: 3 })]).flat(),
  nucleus([1.6, 1], 1, 2, { step: 4 }), text([2.8, 1], "³H", { step: 4 }), line([4, 0.4], [4, 1.6], { step: 4, tone: "muted", dashed: true }), nucleus([5.2, 1], 2, 1, { step: 4 }), text([6.4, 1], "³He", { step: 4 }), text([7.1, 1], "mirror nuclei", { left: true, step: 4, tone: "bad" }),
);
export const nuclideClasses = fig(
  "Four pairs of nuclei. Carbon-12 and carbon-13: same protons. Carbon-14 and nitrogen-14: same mass number. Aluminium-27 and silicon-28: 14 neutrons each. Hydrogen-3 and helium-3: protons and neutrons swapped.",
  7,
  pair(6, [6, 6, "¹²C"], [6, 7, "¹³C"], "isotopes: Z = 6", 1), pair(4.4, [6, 8, "¹⁴C"], [7, 7, "¹⁴N"], "isobars: A = 14", 2), pair(2.6, [13, 14, "²⁷Al"], [14, 14, "²⁸Si"], "isotones: N = 14", 3), pair(0.9, [1, 2, "³H"], [2, 1, "³He"], "mirror: swapped", 4, 0.17),
);
export const potassiumCalcium = fig(
  "A table. Potassium-39: 19 protons, 20 neutrons. Calcium-40: 20 protons, 20 neutrons. The neutron numbers match, so they are isotones.",
  4,
  table(["", "protons", "neutrons"], [["³⁹K", "19", "39 − 19 = 20"], ["⁴⁰Ca", "20", "40 − 20 = 20"]], { top: 3.6, widths: [2, 2.6, 4], steps: [1, 1], tones: [undefined, undefined, "bad"] }), text([5, 0.7], "same N: isotones", { step: 2, tone: "bad" }),
);

/** N of the stable belt against Z, both from 0 to 1 on a graph of Z up to 100 and N up to 160. */
const belt = (u: number) => { const z = u * 100; return (z + 0.0065 * z * z) / 170; };
const beltPlot = (at: Pt, w: number, h: number, step?: number) => {
  const p = plot({ at, w, h, x: "protons Z", y: "neutrons N", step });
  const band = (s?: number): FigureElement => { const us = Array.from({ length: 25 }, (_, i) => i / 24); return { kind: "area", solid: true, tone: "good", points: [...us.map((u) => p.pt(u, belt(u) + 0.03)), ...[...us].reverse().map((u) => p.pt(u, Math.max(0, belt(u) - 0.03)))], ...(s && { step: s }) }; };
  return { ...p, band };
};
export const stabilityIdea = (() => {
  const p = beltPlot([5.4, 1.6], 3.8, 4);
  return fig(
    "Left: two protons push each other apart; neutrons between them hold the nucleus together. Right: neutrons against protons, with the stable belt curving up from the N equals Z line: ratio 1 for light nuclei, 1.5 for heavy. Arrows bring nuclides outside the belt back to it.",
    7,
    nucleus([2.1, 5], 4, 5, { step: 1 }), arrow([1.4, 5], [0.4, 5], { step: 1, tone: "bad" }), arrow([2.8, 5], [3.8, 5], { step: 1, tone: "bad" }), text([2.1, 6.2], "protons repel", { step: 1, tone: "bad" }), text([2.1, 3.9], "neutrons: the glue", { step: 1 }), text([2.1, 2.7], "right ratio:", { step: 2, tone: "good" }), text([2.1, 2.05], "stable", { step: 2, tone: "good" }),
    p.axes, p.band(2), line(p.pt(0, 0), p.pt(1, 100 / 170), { step: 3, tone: "muted", dashed: true }), text([9.3, 3.3], "N = Z", { step: 3, tone: "muted" }), text([7.4, 2], "ratio 1", { step: 3 }), text([8.2, 5.95], "ratio 1.5", { step: 3 }),
    arrow([6.3, 4.4], [7.1, 3.9], { step: 4, tone: "bad" }), arrow([8.8, 2.7], [8.05, 3.65], { step: 4, tone: "bad" }), text([2.1, 0.8], "others decay to it", { step: 4, tone: "bad" }),
  );
})();
export const stabilityBelt = (() => {
  const p = beltPlot([1, 1.2], 4.6, 4.4, 1);
  return fig(
    "Neutrons against protons with the stable belt. Above the belt, too many neutrons: beta minus decay turns a neutron into a proton, one step right and one down. Below it, too few: beta plus decay or electron capture turns a proton into a neutron, one step left and one up.",
    6.6,
    p.axes, p.band(1), text([5.9, 5.7], "stable belt", { left: true, step: 1, tone: "good" }),
    arrow([2.2, 4.6], [3, 3.8], { step: 2, tone: "bad" }), text([5.9, 4.6], "above: too many n", { left: true, step: 2, tone: "bad" }), text([5.9, 3.9], "β⁻: n → p", { left: true, step: 2, tone: "bad" }),
    arrow([4.8, 2.2], [4, 3], { step: 3, tone: "accent" }), text([5.9, 2.6], "below: too few n", { left: true, step: 3 }), text([5.9, 1.9], "β⁺: p → n", { left: true, step: 3 }),
  );
})();
const twos = (y: number, n: number, o: Look): FigureElement[] => Array.from({ length: Math.ceil(n / 2) }, (_, i) => box([r3(3 + i * 1), y], 0.95, 0.65, i * 2 + 2 <= n ? "↑↓" : "↑", { ...o, ...(i * 2 + 2 > n && { tone: "bad" }) }));
export const evenOdd = fig(
  "Boxes of paired nucleons. Even Z and even N: every proton and neutron paired, most stable. Odd Z and odd N: one proton and one neutron left alone, least stable.",
  5.4,
  text([1.3, 4.6], "protons", { step: 1 }), twos(4.6, 4, { step: 1, tone: "good" }), text([1.3, 3.8], "neutrons", { step: 1 }), twos(3.8, 4, { step: 1, tone: "good" }), text([5.8, 4.4], "even, even:", { left: true, step: 1, tone: "good" }), text([5.8, 3.8], "most stable", { left: true, step: 1, tone: "good" }),
  text([1.3, 2.1], "protons", { step: 2 }), twos(2.1, 3, { step: 2 }), text([1.3, 1.3], "neutrons", { step: 2 }), twos(1.3, 3, { step: 2 }), text([5.8, 1.9], "odd, odd:", { left: true, step: 2, tone: "bad" }), text([5.8, 1.3], "least stable", { left: true, step: 2, tone: "bad" }),
);
export const carbonBeta = fig(
  "A carbon-14 nucleus, 6 protons and 8 neutrons, gives out a beta particle and becomes nitrogen-14, 7 protons and 7 neutrons.",
  4,
  nucleus([1.8, 2.6], 6, 8), text([1.8, 1.2], "¹⁴C: 6 p, 8 n"), text([1.8, 0.5], "too many n", { step: 1, tone: "bad" }), arrow([3.2, 2.6], [5.2, 2.6], { step: 2 }), nucleus([6.4, 2.6], 7, 7, { step: 2 }), text([6.4, 1.2], "¹⁴N: 7 p, 7 n", { step: 2 }), electron([8.1, 3.2], { step: 2 }), arrow([8.2, 3.25], [9.3, 3.7], { step: 2, tone: "accent" }), text([8.8, 2.7], "β⁻", { step: 2 }),
);

export const decayIdea = fig(
  "Four rows. An unstable nucleus throws something out. Alpha: a helium nucleus of 2 protons and 2 neutrons leaves, so A falls by 4 and Z by 2. Beta minus: a neutron becomes a proton and an electron flies out, Z rises by 1. Gamma: a wave leaves, A and Z unchanged.",
  8,
  text([5, 7.6], "unstable nucleus → particle or ray", { step: 1 }), nucleus([1.4, 6], 9, 11, { step: 1, r: 0.14 }),
  arrow([2.4, 6], [3.4, 6], { step: 2 }), nucleus([4.1, 6], 2, 2, { step: 2, r: 0.16 }), text([5.1, 6], "α", { step: 2 }), text([5.7, 6], "A − 4, Z − 2", { left: true, step: 2, tone: "bad" }),
  nucleus([1.4, 3.8], 0, 1, { step: 3, r: 0.24 }), text([1.4, 3.2], "n", { step: 3 }), arrow([1.9, 3.8], [2.8, 3.8], { step: 3 }), nucleus([3.3, 3.8], 1, 0, { step: 3, r: 0.24 }), text([3.3, 3.2], "p", { step: 3 }), text([4, 3.8], "+", { step: 3 }), electron([4.5, 3.8], { step: 3 }), text([5, 3.8], "β⁻", { step: 3 }), text([5.7, 3.8], "Z + 1, A same", { left: true, step: 3, tone: "bad" }),
  nucleus([1.4, 1.3], 9, 11, { step: 4, r: 0.14 }), wiggle([2.4, 1.3], 2.2, { step: 4, tone: "good" }), text([5, 1.3], "γ", { step: 4 }), text([5.7, 1.3], "A and Z the same", { left: true, step: 4, tone: "bad" }),
);
export const decayEquations = fig(
  "A table. Alpha decay: mass number falls by 4, atomic number by 2. Beta minus decay: mass number unchanged, atomic number up by 1. Example: uranium-238, 92, gives thorium-234, 90, and helium 4, 2: 238 is 234 plus 4, and 92 is 90 plus 2.",
  5.4,
  table(["", "A", "Z"], [["α decay", "A − 4", "Z − 2"], ["β⁻ decay", "A", "Z + 1"]], { top: 5, widths: [2.6, 2.6, 2.6], steps: [1, 2] }), text([5, 2.2], "²³⁸U → ²³⁴Th + ⁴He", { step: 3 }), text([5, 1.4], "238 = 234 + 4", { step: 3, tone: "good" }), text([5, 0.7], "92 = 90 + 2", { step: 3, tone: "good" }),
);
export const chainCount = fig(
  "Counting a chain: the fall in mass number over 4 gives the alphas. Alphas alone would lower Z by twice their number; each beta minus brings Z back up by 1. An alpha particle is a helium nucleus, He²⁺, with no electrons.",
  6,
  flow(5.3, ["fall in A", "÷ 4", "number of α"], { step: 1 }), box([1.65, 3.4], 2.9, 0.9, "starting Z", { step: 2, tone: "muted" }), arrow([3.15, 3.4], [5.4, 3.4], { step: 2, tone: "bad" }), text([4.3, 3.8], "each α: −2", { step: 2, tone: "bad" }), arrow([7.1, 2.7], [5.6, 2.7], { step: 2, tone: "accent" }), text([7.3, 2.7], "each β⁻: +1", { left: true, step: 2 }), text([6.5, 3.4], "too low", { step: 2 }),
  nucleus([1.6, 1], 2, 2, { step: 3, r: 0.2 }), text([2.6, 1], "α = He²⁺: 2 p, 2 n, no electrons", { left: true, step: 3 }),
);
export const uraniumLead = (() => {
  const x = (z: number) => r3(0.8 + (92 - z) * 0.5);
  return fig(
    "A scale of atomic number from 92 down to 76. Eight alphas take it from 92 to 76. Six betas bring it back up to 82, lead.",
    4.6,
    text([5, 4.2], "A: 238 − 206 = 32 = 8 × 4, so 8 α", { step: 1 }), line([0.6, 1.8], [9.2, 1.8], { tone: "muted" }), [92, 82, 76].map((z) => [line([x(z), 1.65], [x(z), 1.95], { tone: "muted" }), text([x(z), 1.3], String(z))]).flat(), text([0.8, 0.7], "U"), text([5.8, 0.7], "Pb"), arrow([x(92), 2.9], [x(76), 2.9], { step: 1, tone: "bad" }), text([4.8, 3.25], "8 α: Z − 16", { step: 1, tone: "bad" }), arrow([x(76), 2.3], [x(82), 2.3], { step: 2, tone: "accent" }), text([4, 2.3], "6 β⁻: Z + 6", { step: 2 }),
  );
})();

export const halfLifeIdea = fig(
  "Four samples of 16 atoms. At the start all 16 are undecayed; after one half life 8, after two 4, after three 2. Below, a counter: activity is the number of decays each second, in becquerel or curie.",
  5.8,
  [16, 8, 4, 2].map((n, i) => [...sample(r3(0.75 + i * 2.45), 3.1, n, { step: i === 0 ? 1 : i === 1 ? 2 : 3 }), text([r3(1.38 + i * 2.45), 2.5], ["all", "1/2", "1/4", "1/8"][i], { step: i === 0 ? 1 : i === 1 ? 2 : 3 }), ...(i ? [arrow([r3(2.3 + (i - 1) * 2.45), 3.7], [r3(2.95 + (i - 1) * 2.45), 3.7], { step: i === 1 ? 2 : 3 })] : [])]).flat(),
  text([5, 5.2], "each step: one half life, half decays", { step: 2, tone: "bad" }), text([5, 1.7], "red: not yet decayed", { step: 1, tone: "muted" }), text([5, 0.7], "activity: decays per second", { step: 4 }),
);
export const decayCurve = (() => {
  const p = plot({ at: [1.4, 1.4], w: 5, h: 3.8, x: "time", y: "atoms left N", step: 1 });
  const at = (k: number): Pt => p.pt(k * 0.25, 0.5 ** k);
  return fig(
    "Atoms left against time: a curve that falls by half in every half life. From the start value to a half, a quarter and an eighth at equal steps of time.",
    6.2,
    p.axes, p.curve((u) => 0.5 ** (u / 0.25), { step: 1, tone: "bad" }), text([0.85, 5.2], "N₀", { step: 1 }), [1, 2, 3].map((k) => [line([1.4, at(k)[1]], at(k), { step: 2, tone: "muted", dashed: true }), line(at(k), [at(k)[0], 1.4], { step: 2, tone: "muted", dashed: true }), text([0.85, at(k)[1]], ["1/2", "1/4", "1/8"][k - 1], { step: 2 })]).flat(),
    text([2.02, 0.5], "one t½", { step: 2 }), text([5.4, 4.4], "same time, each half", { left: true, step: 2 }), text([5.4, 3.4], "know N₀ and N:", { left: true, step: 3, tone: "good" }), text([5.4, 2.8], "find t", { left: true, step: 3, tone: "good" }),
  );
})();
export const activityUnits = fig(
  "A nucleus decaying once in one second is 1 becquerel. One curie is 3.7 × 10¹⁰ becquerel.",
  3.8,
  nucleus([1.4, 2.8], 5, 6, { step: 1, r: 0.14 }), wiggle([2.1, 2.8], 1.6, { step: 1, tone: "good" }), text([4.2, 2.8], "1 decay in 1 s = 1 Bq", { left: true, step: 1 }), tag([1.7, 1.1], "1 Ci", { step: 2, tone: "bad" }), text([3, 1.1], "=", { step: 2 }), text([3.6, 1.1], "3.7 × 10¹⁰ Bq", { left: true, step: 2, tone: "bad" }),
);
export const threeHalfLives = fig(
  "A bar halved three times: full at 0 minutes, a half at 10, a quarter at 20, an eighth at 30.",
  4.8,
  bars([["0 min", 8, {}, "1"], ["10 min", 4, { step: 1 }, "1/2"], ["20 min", 2, { step: 1 }, "1/4"], ["30 min", 1, { step: 2, tone: "bad" }, "1/8 left"]], { top: 4.2, left: 2, length: 6.4 }), text([5, 0.5], "3 half lives", { step: 1 }),
);

export const reactionsIdea = fig(
  "Four rows. Two nuclei meet and different elements come out. A balance: mass numbers and atomic numbers equal on both sides. Fission: a large nucleus splits into two. Fusion: two small nuclei join. Both give out energy.",
  8,
  nucleus([1, 7], 5, 6, { step: 1, r: 0.12 }), text([1.9, 7], "+", { step: 1 }), nucleus([2.5, 7], 2, 2, { step: 1, r: 0.12 }), arrow([3.1, 7], [4.1, 7], { step: 1 }), nucleus([4.9, 7], 7, 7, { step: 1, r: 0.12 }), text([5.8, 7], "+", { step: 1 }), nucleus([6.3, 7], 0, 1, { step: 1, r: 0.12 }), text([6.9, 7], "new element", { left: true, step: 1 }),
  text([5, 5.7], "total A same, total Z same", { step: 2, tone: "good" }),
  nucleus([1.4, 3.9], 16, 22, { step: 3, r: 0.12 }), arrow([2.6, 3.9], [3.5, 3.9], { step: 3 }), nucleus([4.3, 4.4], 8, 10, { step: 3, r: 0.12 }), nucleus([4.5, 3.2], 7, 9, { step: 3, r: 0.12 }), text([6.2, 3.9], "fission: splits", { left: true, step: 3, tone: "bad" }),
  nucleus([1, 1.8], 1, 1, { step: 3, r: 0.16 }), nucleus([2, 1.8], 1, 2, { step: 3, r: 0.16 }), arrow([2.6, 1.8], [3.5, 1.8], { step: 3 }), nucleus([4.3, 1.8], 2, 2, { step: 3, r: 0.16 }), text([6.2, 1.8], "fusion: joins", { left: true, step: 3 }), text([5, 0.6], "both: some mass becomes energy, E = mc²", { step: 4 }),
);
export const reactionKinds = fig(
  "Three reactions drawn as nuclei. Aluminium-27 and helium-4 give phosphorus-30 and a neutron. Uranium-235 hit by a neutron splits into two middle-sized nuclei and neutrons. Hydrogen-2 and hydrogen-3 give helium-4 and a neutron.",
  8.2,
  nucleus([1.2, 6.9], 13, 14, { step: 1, r: 0.12 }), text([2.2, 6.9], "+", { step: 1 }), nucleus([2.8, 6.9], 2, 2, { step: 1, r: 0.12 }), arrow([3.4, 6.9], [4.4, 6.9], { step: 1 }), nucleus([5.4, 6.9], 15, 15, { step: 1, r: 0.12 }), text([6.5, 6.9], "+", { step: 1 }), nucleus([7, 6.9], 0, 1, { step: 1, r: 0.12 }), text([1.2, 5.8], "²⁷Al", { step: 1 }), text([2.8, 5.8], "⁴He", { step: 1 }), text([5.4, 5.8], "³⁰P", { step: 1 }), text([7, 5.8], "n", { step: 1 }),
  nucleus([0.7, 3.9], 0, 1, { step: 2, r: 0.12 }), arrow([0.9, 3.9], [1.5, 3.9], { step: 2 }), nucleus([2.6, 3.9], 26, 40, { step: 2, r: 0.12 }), text([2.6, 2.4], "²³⁵U", { step: 2 }), arrow([3.9, 3.9], [4.8, 3.9], { step: 2 }), nucleus([5.8, 4.5], 14, 20, { step: 2, r: 0.12 }), nucleus([6.2, 3], 12, 17, { step: 2, r: 0.12 }), [[7.3, 4.4], [7.5, 3.7], [7.4, 3.1]].map(([x, y]) => [...nucleus([x, y], 0, 1, { step: 2, r: 0.12 }), arrow([x + 0.15, y], [x + 0.75, y], { step: 2 })]).flat(), text([9, 3.7], "n", { step: 2 }),
  nucleus([1, 1.3], 1, 1, { step: 3, r: 0.16 }), text([1, 0.6], "²H", { step: 3 }), text([1.8, 1.3], "+", { step: 3 }), nucleus([2.6, 1.3], 1, 2, { step: 3, r: 0.16 }), text([2.6, 0.6], "³H", { step: 3 }), arrow([3.4, 1.3], [4.4, 1.3], { step: 3 }), nucleus([5.2, 1.3], 2, 2, { step: 3, r: 0.16 }), text([5.2, 0.6], "⁴He", { step: 3 }), text([6, 1.3], "+ n", { step: 3 }), text([6.8, 1.3], "powers the Sun", { left: true, step: 3, tone: "good" }),
);
export const massEnergy = fig(
  "Left: a tiny lost mass becomes a large energy, because it is multiplied by the speed of light squared. Right: two positive nuclei push each other apart; only at millions of kelvin do they move fast enough to touch.",
  4.8,
  { kind: "point", at: [0.8, 3.4], step: 1 }, text([1, 2.7], "mass m", { step: 1 }), arrow([1.2, 3.4], [2.3, 3.4], { step: 1 }), text([1.8, 3.9], "× c²", { step: 1, tone: "bad" }), circle([3.4, 3.4], 0.9, { step: 1, tone: "bad" }), text([3.4, 3.4], "energy", { step: 1, tone: "bad" }), text([2.3, 1.6], "c² = 9 × 10¹⁶", { step: 1 }),
  nucleus([6.6, 3.4], 1, 1, { step: 2, r: 0.2 }), nucleus([8.6, 3.4], 1, 2, { step: 2, r: 0.2 }), arrow([6.3, 2.9], [5.5, 2.9], { step: 2, tone: "bad" }), arrow([9, 2.9], [9.7, 2.9], { step: 2, tone: "bad" }), text([7.6, 4.3], "repel", { step: 2, tone: "bad" }), text([7.6, 1.6], "millions of kelvin:", { step: 2 }), text([7.6, 0.95], "fast enough to touch", { step: 2 }),
);
export const nitrogenAlpha = fig(
  "Nitrogen-14 and helium-4 give oxygen-17 and one more particle. The mass numbers need 1 and the atomic numbers need 1: a proton.",
  4.4,
  [["¹⁴N", 1.2], ["⁴He", 3.4], ["¹⁷O", 6.2], ["?", 8.6]].map(([w, x]) => box([x as number, 3.6], 1.3, 0.9, w as string, w === "?" ? { tone: "bad" } : {})), text([2.3, 3.6], "+"), arrow([4.2, 3.6], [5.4, 3.6]), text([7.4, 3.6], "+"),
  text([0.4, 2.3], "A", { step: 1 }), text([0.4, 1.5], "Z", { step: 1 }), [[1.2, "14", "7"], [3.4, "4", "2"], [6.2, "17", "8"]].map(([x, a, z]) => [text([x as number, 2.3], a as string, { step: 1 }), text([x as number, 1.5], z as string, { step: 1 })]).flat(), text([8.6, 2.3], "1", { step: 1, tone: "bad" }), text([8.6, 1.5], "1", { step: 1, tone: "bad" }), text([7.6, 0.6], "¹H: a proton", { step: 2, tone: "bad" }),
);

export const isotopeUses = fig(
  "Top: a radioactive atom among stable ones behaves the same but sends out a ray that a detector catches. Then three uses: dating old things, treating disease, tracing a process.",
  7.2,
  Array.from({ length: 6 }, (_, i) => ({ kind: "atom", at: [r3(0.9 + (i % 3) * 0.75), i < 3 ? 6.3 : 5.5], r: 0.3, tone: i === 2 ? "bad" : "muted", step: 1 }) as FigureElement), wiggle([2.75, 6.3], 2.2, { step: 1, tone: "bad" }), box([6, 6.3], 1.9, 0.9, "detector", { step: 1 }), text([5.6, 5.4], "same chemistry, but seen", { step: 1 }),
  [["dates", "old wood"], ["treats", "disease"], ["traces", "a process"]].map(([a, b], i) => [box([r3(1.8 + i * 3.2), 4], 2.8, 0.9, a, { step: 2 }), text([r3(1.8 + i * 3.2), 3.2], b, { step: 2 })]).flat(), text([5, 2], "dating: how much ¹⁴C activity is left", { step: 3, tone: "bad" }), text([5, 0.9], "medicine: ³²P, ⁶⁰Co, ¹³¹I", { step: 4 }),
);
export const carbonDating = (() => {
  const p = plot({ at: [3.6, 1.4], w: 5.6, h: 3, x: "years after death", y: "¹⁴C activity", step: 1 });
  return fig(
    "Carbon-14 activity against time. While the plant lives, the level stays flat; after death it falls, to a half after 5730 years and a quarter after 11 460. Measuring what is left gives the age.",
    5.8,
    p.axes, line([0.4, 4.1], [3.6, 4.1], { step: 1, tone: "good" }), text([2, 4.5], "alive: constant", { step: 1, tone: "good" }), p.curve((u) => 0.9 * 0.5 ** (u / 0.4), { step: 1, tone: "bad" }),
    [[0.4, 0.45, "5730 y: half"], [0.8, 0.225, "11 460 y: quarter"]].map(([u, v, w]) => [{ kind: "point", at: p.pt(u as number, v as number), step: 2, tone: "bad" } as FigureElement, line(p.pt(u as number, v as number), p.pt(u as number, 0), { step: 2, tone: "muted", dashed: true }), text([(p.pt(u as number, 0)[0]) + (u === 0.4 ? 0.9 : 0.1), p.pt(0, v as number)[1] + 0.88], w as string, { step: 2 })]).flat(), text([1.7, 2.6], "measure what", { step: 2 }), text([1.7, 2], "is left: age", { step: 2 }),
  );
})();
export const medicalUses = fig(
  "A table. Phosphorus-32 treats leukaemia, cobalt-60 treats cancer by radiotherapy, iodine-131 treats the thyroid. Below, phosphorus-32 fed to a plant's roots is followed up to its leaves.",
  6,
  table(["", "used for"], [["³²P", "leukaemia"], ["⁶⁰Co", "cancer radiotherapy"], ["¹³¹I", "thyroid"]], { top: 5.6, widths: [2, 5], steps: [1, 1, 1] }), flow(1.3, ["³²P in soil", "roots", "leaves"], { step: 2, tone: "good" }), text([5, 0.4], "a tracer: follow its rays", { step: 2 }),
);
export const oldWood = fig(
  "Two bars: fresh wood with full carbon-14 activity and old wood with half. Half means one half life, 5730 years.",
  3.8,
  bars([["fresh", 2, {}, "full"], ["old", 1, { tone: "bad" }, "half"]], { top: 3.2, left: 1.8, length: 5.6 }), text([5, 1.4], "half left: one half life", { step: 1 }), text([5, 0.6], "age 5730 years", { step: 2, tone: "bad" }),
);
