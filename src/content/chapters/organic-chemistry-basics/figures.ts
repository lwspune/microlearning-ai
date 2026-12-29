import type { FigureElement, Pt } from "../../types.ts";
import { arrow, bars, box, fig, flow, line, table, tag, text, type Look } from "../../../figures/draw.ts";
import { atom, bond, electron, lobe, lonePair, polarPt } from "../../../figures/molecule.ts";
import { mol, rxn, zigzag } from "../../../figures/organic.ts";

/** Basic Organic Chemistry's drawings (Balbharati Std XI Chemistry, Ch.14). */

const r3 = (v: number) => Math.round(v * 1000) / 1000;
/** Small words over or under the groups of a molecule. */
const under = (at: Pt[], words: string[], o: Look & { dy?: number } = {}): FigureElement[] => at.flatMap((p, i) => (words[i] ? [text([p[0], r3(p[1] + (o.dy ?? -0.5))], words[i], { step: o.step, tone: o.tone ?? "bad" })] : []));
/** A central carbon joined to `n` other carbons. */
const classed = (c: Pt, n: number, name: string, step: number): FigureElement[] => {
  const dirs = [180, 0, 90, 270];
  return [...dirs.map((d) => line(c, polarPt(c, 0.75, d), { step, tone: "muted" })), ...dirs.map((d, i) => atom(polarPt(c, 0.8, d), i < n ? "C" : "H", i < n ? 0.27 : 0.2, { step, tone: i < n ? "accent" : "muted" })), atom(c, "C", 0.3, { step, tone: "bad" }), text([c[0], r3(c[1] - 1.45)], name, { step, tone: "bad" })];
};
const ringOf = (c: Pt, r: number, o: Look = {}): FigureElement[] => Array.from({ length: 6 }, (_, i) => line(polarPt(c, r, 90 + i * 60), polarPt(c, r, 150 + i * 60), o));

export const formulasIdea = fig(
  "Butane written three ways. Complete: every C–H and C–C bond drawn. Condensed: CH₃–CH₂–CH₂–CH₃. Bond-line: a zigzag of three lines, one carbon at each end and corner. Its end carbons are primary, its middle ones secondary.",
  7.2,
  mol([4, 5.8], "H-C-C-C-C-H", { step: 1, up: { 1: "H", 2: "H", 3: "H", 4: "H" }, down: { 1: "H", 2: "H", 3: "H", 4: "H" }, tones: { 1: "accent" } }).els, text([6.6, 5.8], "complete", { left: true, step: 2, tone: "bad" }),
  text([3.6, 3.7], "CH₃CH₂CH₂CH₃", { step: 2 }), text([6.6, 3.7], "condensed", { left: true, step: 2, tone: "bad" }),
  (() => { const z = zigzag([2.2, 1.9], 4, { step: 3, dx: 0.9, dy: 0.5 }); return [...z.els, ...under(z.at, ["1°", "", "2°", ""], { step: 4 }), ...under(z.at, ["", "2°", "", "1°"], { step: 4, dy: 0.45 })]; })(), text([6.6, 2.1], "bond-line", { left: true, step: 3, tone: "bad" }), text([4, 0.5], "1°: joined to one C, 2°: to two", { step: 4 }),
);
export const formulaKinds = fig(
  "2-Methylpropane three ways: the complete formula, the condensed formula (CH₃)₃CH, and the bond-line formula, a middle corner with three lines.",
  6,
  mol([2.9, 4.1], "H-C-C-C-H", { step: 1, up: { 1: "H", 2: "H", 3: "H" }, down: { 1: "H", 2: "CH₃", 3: "H" } }).els, text([2.9, 5.6], "complete", { step: 1, tone: "bad" }), text([7.6, 4.8], "(CH₃)₃CH", { step: 2 }), text([7.6, 5.6], "condensed", { step: 2, tone: "bad" }),
  [90, 210, 330].map((d) => line([7.6, 2.2], polarPt([7.6, 2.2], 0.85, d), { step: 3 })), text([7.6, 3.6], "bond-line", { step: 3, tone: "bad" }), text([5, 0.6], "corners and ends are C; their H are not drawn", { step: 3 }),
);
export const carbonClasses = fig(
  "Four carbons, each in red with its neighbours. One carbon neighbour: primary. Two: secondary. Three: tertiary. Four: quaternary.",
  4,
  classed([1.25, 2.4], 1, "1° primary", 1), classed([3.75, 2.4], 2, "2°", 1), classed([6.25, 2.4], 3, "3° tertiary", 2), classed([8.75, 2.4], 4, "4°", 2),
);
export const propaneClasses = (() => {
  const m = mol([5, 1.9], "CH₃-CH₂-CH₃");
  return fig("Propane: its two end carbons are primary, its middle carbon secondary.", 3, m.els, under(m.at, ["1°", "", "1°"], { step: 1 }), under(m.at, ["", "2°", ""], { step: 2, tone: "good" }), text([5, 0.5], "end C: one neighbour; middle C: two", { step: 2 }));
})();

export const groupsIdea = fig(
  "Ethanol with its OH group in red, the part that reacts. Methanol and propanol have the same OH and react alike. Together they form a series, each one CH₂ longer than the last.",
  6.4,
  mol([3, 5.5], "CH₃-CH₂-OH", { step: 1, tones: { 2: "bad" } }).els, text([5.2, 5.5], "OH: functional group", { left: true, step: 1, tone: "bad" }),
  [["CH₃-OH", 4], ["CH₃-CH₂-OH", 3], ["CH₃-CH₂-CH₂-OH", 2]].map(([w, y], i) => mol([3, y as number], w as string, { step: 2, tones: { [i + 1]: "bad" } }).els).flat(), text([5.6, 4], "react alike", { left: true, step: 2 }), text([5.6, 3], "one series:", { left: true, step: 3 }), text([5.6, 2.4], "same group", { left: true, step: 3 }), text([4.6, 0.9], "each step down adds one CH₂", { step: 4, tone: "good" }),
);
export const seriesSteps = fig(
  "Bars for the boiling points of methane 112 K, ethane 185 K, propane 231 K and butane 273 K, rising gradually. Each formula has one CH₂, 14 u, more than the last. Alkanes are CₙH₂ₙ₊₂.",
  5.8,
  text([5, 5.4], "alkanes: C with n, H with 2n + 2", { step: 1 }), bars([["CH₄", 112, { step: 3 }, "112 K"], ["C₂H₆", 185, { step: 3 }, "185 K"], ["C₃H₈", 231, { step: 3 }, "231 K"], ["C₄H₁₀", 273, { step: 3 }, "273 K"]], { top: 4.4, row: 0.9, left: 1.8, length: 5.4 }), text([5, 0.9], "+ CH₂ each time: 16, 30, 44, 58 u", { step: 2, tone: "bad" }), text([5, 0.3], "boiling point climbs step by step", { step: 3 }),
);
const small = (y: number, m: string, k: number, name: string, step: number) => [...mol([2.2, y], m, { step, tones: { [k]: "bad" } }).els, text([4.4, y], name, { left: true, step })];
export const groupKinds = fig(
  "Five groups on a carbon chain R: OH alcohol, CHO aldehyde, CO between two carbons ketone, COOH acid, O between two carbons ether. Below, a ring of only carbons, carbocyclic, and a ring with an O in it, heterocyclic.",
  7,
  small(6.4, "R-OH", 1, "alcohol", 1), small(5.6, "R-CHO", 1, "aldehyde", 1), small(4.8, "R-CO-R", 1, "ketone", 1), small(4, "R-COOH", 1, "acid", 1), small(3.2, "R-O-R", 1, "ether", 1),
  ringOf([2.2, 1.5], 0.8, { step: 2 }), text([2.2, 0.35], "only C: carbocyclic", { step: 2 }), ringOf([7.2, 1.5], 0.8, { step: 2, tone: "accent" }), text([7.2, 2.3], "O", { step: 2, tone: "bad" }), text([7.2, 0.35], "O, N or S: heterocyclic", { step: 2, tone: "bad" }),
);
export const nextHomologue = fig("Ethanal, CH₃–CHO, and below it propanal, CH₃–CH₂–CHO, with the added CH₂ in green.", 3.4, mol([3, 2.7], "CH₃-CHO", { tones: { 1: "bad" } }).els, text([5.4, 2.7], "ethanal", { left: true }), mol([3, 1.5], "CH₃-CH₂-CHO", { step: 1, tones: { 1: "good", 2: "bad" } }).els, text([5.4, 1.5], "+ CH₂", { left: true, step: 1, tone: "good" }), text([5, 0.5], "propanal", { step: 2 }));

export const namesIdea = (() => {
  const m = mol([5, 4.6], "CH₃-CH-CH₂-CH-CH₃", { step: 1, up: { 1: "OH", 3: "CH₃" }, hang: "bad" });
  return fig(
    "4-Methylpentan-2-ol. The longest chain holding OH has 5 carbons. Numbered from the left, OH is on carbon 2. The other group, methyl, is on carbon 4. The name joins prefix, parent and suffix.",
    6.4,
    m.els, box([5, 4.6], 6.6, 0.75, undefined, { step: 1, tone: "good" }), text([5, 6], "chain with OH: 5 carbons", { step: 1, tone: "good" }), under(m.at, ["1", "2", "3", "4", "5"], { step: 2, dy: -0.65, tone: "accent" }), text([5, 3.2], "OH gets the lowest number: 2", { step: 2 }), text([5, 2.4], "methyl on C4: a prefix", { step: 3 }),
    flow(1.1, ["4-methyl", "pentan", "2-ol"], { step: 4, tones: [undefined, "good", "bad"] }),
  );
})();
export const namingSteps = (() => {
  const b = mol([5, 1.6], "Br-CH₂-CH₂-Cl", { step: 3, tones: { 0: "bad", 3: "good" } });
  return fig(
    "A ladder of priority: acid, aldehyde, ketone, alcohol, amine. Then the numbering order: principal group, multiple bond, substituents. Last, bromine and chlorine at equal places: b comes before c, so 1-bromo-2-chloroethane.",
    6.4,
    text([5, 6], "acid > aldehyde > ketone > alcohol > amine", { step: 1 }), text([5, 5.3], "the highest gives the ending", { step: 1, tone: "bad" }), text([5, 4.3], "lowest number goes first to:", { step: 2 }), flow(3.4, ["main group", "C=C, C≡C", "others"], { step: 2 }),
    b.els, under(b.at, ["", "1", "2", ""], { step: 3, tone: "accent" }), text([5, 0.4], "tie: b before c, so bromo gets 1", { step: 3 }),
  );
})();
export const namedExamples = (() => {
  const a = mol([3.6, 5.2], "CH₃-CH-CO-CH₂-CH₃", { step: 1, up: { 1: "OH" }, hang: "good", tones: { 2: "bad" } });
  const b = mol([3.6, 3.2], "CH₂=CH-CH=CH₂", { step: 2 });
  const c = mol([3.6, 1], "CH₃-CH-CH₂-OH", { step: 3, up: { 1: "OH" }, hang: "bad", tones: { 3: "bad" } });
  return fig(
    "Three molecules numbered. A ketone on carbon 3 with OH on 2: 2-hydroxypentan-3-one. Double bonds at 1 and 3: buta-1,3-diene. OH on 1 and 2: propane-1,2-diol.",
    6.6,
    a.els, under(a.at, ["1", "2", "3", "4", "5"], { step: 1, tone: "accent" }), text([8.3, 5.4], "ketone", { step: 1, tone: "bad" }), text([8.3, 4.8], "wins: -3-one", { step: 1, tone: "bad" }), b.els, under(b.at, ["1", "2", "3", "4"], { step: 2, tone: "accent" }), text([8.3, 3.2], "-1,3-diene", { step: 2, tone: "bad" }), c.els, under(c.at, ["3", "2", "1"], { step: 3, tone: "accent" }), text([8.3, 1], "-1,2-diol", { step: 3, tone: "bad" }),
  );
})();
export const methylbutane = (() => {
  const m = mol([5, 2], "CH₃-CH-CH₂-CH₃", { up: { 1: "CH₃" }, hang: "bad" });
  return fig("2-Methylbutane: a chain of four carbons numbered from the left, with a methyl on carbon 2.", 3.6, m.els, under(m.at, ["1", "2", "3", "4"], { step: 1, tone: "accent" }), text([5, 0.6], "2-methylbutane", { step: 2, tone: "bad" }));
})();

export const isomersIdea = fig(
  "Two compounds with the formula C₄H₁₀O. Butan-1-ol and diethyl ether have their atoms joined differently: structural isomers. Below, cis and trans but-2-ene: same bonds, methyl groups on the same or opposite sides.",
  7.4,
  text([5, 7], "same formula, different molecule", { step: 1 }), mol([4, 6.1], "CH₃-CH₂-CH₂-CH₂-OH", { step: 2, tones: { 4: "bad" } }).els, mol([4, 5.2], "CH₃-CH₂-O-CH₂-CH₃", { step: 2, tones: { 2: "bad" } }).els, text([7.4, 5.65], "both C₄H₁₀O", { left: true, step: 2 }),
  double([2.6, 2.9], ["CH₃", "H", "CH₃", "H"], 3), double([7.2, 2.9], ["CH₃", "H", "H", "CH₃"], 3), text([2.9, 1.3], "cis: same side", { step: 3 }), text([7.5, 1.3], "trans: across", { step: 3 }), text([5, 0.4], "different structure: different properties", { step: 4 }),
);
/** C=C seen flat with its four groups: left up, left down, right up, right down. */
function double(c: Pt, g: string[], step?: number, tones: (Look["tone"] | undefined)[] = []): FigureElement[] {
  const [a, b]: Pt[] = [c, [r3(c[0] + 0.85), c[1]]];
  const ends: [Pt, Pt][] = [[a, [a[0] - 0.55, a[1] + 0.65]], [a, [a[0] - 0.55, a[1] - 0.65]], [b, [b[0] + 0.55, b[1] + 0.65]], [b, [b[0] + 0.55, b[1] - 0.65]]];
  return [...bond([r3(a[0] + 0.12), a[1]], [r3(b[0] - 0.12), b[1]], { order: 2, step }), ...ends.flatMap(([p, q], i) => [line(polarPt(p, 0.2, (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI), [r3(p[0] + (q[0] - p[0]) * 0.75), r3(p[1] + (q[1] - p[1]) * 0.75)], { step }), text([r3(q[0] + (g[i].length > 1 ? (i < 2 ? -0.18 : 0.18) : 0)), r3(q[1])], g[i], { step, tone: tones[i] ?? (g[i] === "H" ? "muted" : "bad") })]), text(a, "C", { step }), text(b, "C", { step })];
}
const pairRow = (y: number, a: string, b: string, name: string, step: number, ta: Record<number, Look["tone"]> = {}, tb: Record<number, Look["tone"]> = {}, upB?: Record<number, string>) => [...mol([2.5, y], a, { step, tones: ta }).els, ...mol([7.1, y], b, { step, tones: tb, up: upB, hang: "bad" }).els, text([5, r3(y - 0.6)], name, { step, tone: "good" })];
export const structuralKinds = fig(
  "Four pairs of isomers. Chain: butane and 2-methylpropane. Position: butan-1-ol and butan-2-ol. Functional group: butan-2-ol and diethyl ether. Metamers: diethylamine and N-methylpropylamine.",
  8,
  pairRow(7, "CH₃-CH₂-CH₂-CH₃", "CH₃-CH-CH₃", "chain", 1, {}, {}, { 1: "CH₃" }), pairRow(5, "CH₃-CH₂-CH₂-CH₂-OH", "CH₃-CH-C₂H₅", "position", 2, { 4: "bad" }, {}, { 1: "OH" }), pairRow(3, "CH₃-CH-C₂H₅", "C₂H₅-O-C₂H₅", "functional group", 3, {}, { 1: "bad" }), mol([2.5, 3], "CH₃-CH-C₂H₅", { step: 3, up: { 1: "OH" }, hang: "bad" }).els, pairRow(1.2, "C₂H₅-NH-C₂H₅", "CH₃-NH-C₃H₇", "metamers", 4, { 1: "bad" }, { 1: "bad" }),
);
export const geometricalKinds = fig(
  "Cis-but-2-ene, both methyls on the same side, and trans, on opposite sides; the double bond cannot turn. Below, but-1-ene: one double-bond carbon holds two H, so swapping them changes nothing.",
  6.6,
  double([2, 5.1], ["CH₃", "H", "CH₃", "H"], 1), double([7, 5.1], ["CH₃", "H", "H", "CH₃"], 1), text([2.4, 3.7], "cis", { step: 1 }), text([7.4, 3.7], "trans", { step: 1 }), text([4.95, 5.1], "≠", { step: 1, tone: "bad" }), double([2, 1.8], ["H", "H", "C₂H₅", "H"], 2, ["bad", "bad", undefined, undefined]), text([4.6, 2], "two equal groups here:", { left: true, step: 2, tone: "bad" }), text([4.6, 1.3], "no cis or trans", { left: true, step: 2, tone: "bad" }),
);
export const propanols = fig("Propan-1-ol with OH on the end carbon and propan-2-ol with OH on the middle one: the same chain and group.", 3.4, mol([2.6, 2], "CH₃-CH₂-CH₂-OH", { step: 1, tones: { 3: "bad" } }).els, mol([7.6, 2], "CH₃-CH-CH₃", { step: 1, up: { 1: "OH" }, hang: "bad" }).els, text([5, 0.7], "only the place of OH differs", { step: 2, tone: "bad" }));

const shared = (x: number, y: number, o: Look): FigureElement[] => [atom([x, y], "A", 0.4, o), atom([r3(x + 1.2), y], "B", 0.4, { ...o, tone: "good" }), electron([r3(x + 0.6), y + 0.13], { step: o.step, tone: "bad" }), electron([r3(x + 0.6), y - 0.13], { step: o.step, tone: "bad" })];
export const fissionIdea = fig(
  "Two atoms A and B sharing a pair of electrons. Homolysis: each takes one electron, giving two free radicals. Heterolysis: B takes both, giving A⁺ and B⁻. All of these last only a moment.",
  6.8,
  shared(4.4, 6, { step: 1 }), text([2.4, 6], "break the bond", { step: 1 }),
  shared(0.8, 4, { step: 2 }), arrow([2.7, 4], [3.8, 4], { step: 2 }), atom([4.6, 4], "A", 0.4, { step: 2 }), electron([5.12, 4], { step: 2, tone: "bad" }), electron([5.78, 4], { step: 2, tone: "bad" }), atom([6.3, 4], "B", 0.4, { step: 2, tone: "good" }), text([3.25, 4.35], "one each", { step: 2, tone: "bad" }), text([7.2, 4], "free radicals", { left: true, step: 2, tone: "bad" }),
  shared(0.8, 2.2, { step: 3 }), arrow([2.7, 2.2], [3.8, 2.2], { step: 3 }), atom([4.6, 2.2], "A⁺", 0.4, { step: 3 }), lonePair([6.3, 2.2], 180, { step: 3, tone: "bad", dist: 0.53 }), atom([6.3, 2.2], "B⁻", 0.4, { step: 3, tone: "good" }), text([3.25, 2.55], "both to B", { step: 3, tone: "bad" }), text([7.2, 2.2], "ions", { left: true, step: 3, tone: "bad" }), text([5, 0.6], "short-lived: reactive intermediates", { step: 4 }),
);
const three = (c: Pt, o: Look, centre: string, tone: Look["tone"], drop = 0): FigureElement[] => { const d = [210, 330, 90].map((a) => (drop && a !== 90 ? a + (a === 210 ? 25 : -25) : a)); return [...d.map((a) => line(c, polarPt(c, 0.8, a), o)), ...d.map((a) => atom(polarPt(c, 0.85, a), "H", 0.24, { ...o, tone: "muted" })), atom(c, centre, 0.36, { ...o, tone })]; };
export const intermediates = fig(
  "Three carbon species. A free radical, neutral with one lone electron. A carbocation, flat, with an empty p orbital above and below. A carbanion with a lone pair. Stability of carbocations: tertiary, secondary, primary, methyl.",
  6.4,
  three([1.7, 4], { step: 1 }, "C", "accent"), electron([2.2, 4.25], { step: 1, tone: "bad" }), text([1.7, 2.6], "free radical", { step: 1 }), text([1.7, 5.7], "1 lone electron", { step: 1, tone: "bad" }),
  lobe([5, 4], 90, 1.2, 0.7, { step: 2, tone: "muted" }), lobe([5, 4], 270, 1.2, 0.7, { step: 2, tone: "muted" }), [[4, 4], [6, 4.15], [5.75, 3.6]].map(([x, y]) => [line([5, 4], [x, y], { step: 2 }), atom([x, y], "H", 0.24, { step: 2, tone: "muted" })]).flat(), atom([5, 4], "C⁺", 0.36, { step: 2, tone: "bad" }), text([5, 2.6], "carbocation", { step: 2 }), text([5, 5.7], "flat, empty p", { step: 2, tone: "bad" }), text([5, 1.6], "stable: 3° > 2° > 1° > methyl", { step: 2, tone: "good" }),
  [[7.55, 3.5], [9.05, 3.5], [8.3, 3.2]].map(([x, y]) => [line([8.3, 4.1], [x, y], { step: 3 }), atom([x, y], "H", 0.24, { step: 3, tone: "muted" })]).flat(), lonePair([8.3, 4.1], 90, { step: 3, tone: "bad" }), atom([8.3, 4.1], "C⁻", 0.36, { step: 3, tone: "good" }), text([8.3, 2.6], "carbanion", { step: 3 }), text([8.3, 5.7], "lone pair", { step: 3, tone: "bad" }),
);
export const reagentKinds = fig(
  "An electrophile, E⁺, takes a pair of electrons: CH₃⁺, H⁺. A nucleophile, Nu⁻, has a lone pair to give: NH₃, OH⁻.",
  5,
  arrow([1.4, 4.4], [2.7, 3.7], { step: 1, tone: "accent" }), electron([1.05, 4.6], { step: 1 }), electron([1.25, 4.75], { step: 1 }), atom([3.1, 3.5], "E⁺", 0.45, { step: 1, tone: "bad" }), text([4.2, 3.9], "electrophile: takes a pair", { left: true, step: 1, tone: "bad" }), text([4.2, 3.2], "CH₃⁺, H⁺", { left: true, step: 1 }),
  lonePair([1.4, 1.4], 30, { step: 2, dist: 0.65 }), atom([1.4, 1.4], "Nu⁻", 0.5, { step: 2, tone: "good" }), arrow([2.1, 1.75], [3.3, 2.3], { step: 2, tone: "accent" }), text([4.2, 1.6], "nucleophile: gives a pair", { left: true, step: 2, tone: "good" }), text([4.2, 0.9], "NH₃, OH⁻", { left: true, step: 2 }),
);
export const hydroxide = fig("The hydroxide ion, O with three lone pairs and a negative charge, giving one pair to a positive carbon.", 3.4, bond([1.9, 2], [2.7, 2]), atom([1.9, 2], "H", 0.28, { tone: "muted" }), atom([2.8, 2], "O⁻", 0.45, { tone: "bad" }), [90, 270, 0].map((d) => lonePair([2.8, 2], d, { step: 1, dist: 0.62 })).flat(), arrow([3.7, 2], [5.4, 2], { step: 2, tone: "accent" }), atom([6, 2], "C⁺", 0.45, { step: 2, tone: "good" }), text([5, 0.5], "gives a pair: nucleophile", { step: 2 }));

const pulled = (y: number, step: number): FigureElement[] => { const xs = [1, 2.7, 4.4, 6.1]; return [...xs.slice(1).map((x, i) => line([xs[i], y], [x, y], { step })), ...xs.map((x, i) => atom([x, y], i === 3 ? "Cl" : "C", i === 3 ? 0.5 : 0.36, { step, tone: i === 3 ? "good" : "accent" }))]; };
export const inductiveIdea = fig(
  "A chain of three carbons and a chlorine. The σ electrons shift towards chlorine; the carbon next to it is slightly positive, the next less so, the third hardly at all. Groups that pull are minus I, groups that push are plus I.",
  6,
  pulled(4.6, 1), arrow([4.9, 4.6], [5.5, 4.6], { step: 1, tone: "bad" }), text([6.1, 5.5], "δ⁻", { step: 1, tone: "bad" }), text([4.4, 5.3], "δ⁺", { step: 1 }), arrow([3.3, 4.6], [3.8, 4.6], { step: 2, tone: "bad" }), text([2.7, 5.3], "less", { step: 2 }), text([1, 5.3], "least", { step: 4 }), text([7, 4.6], "electrons shift", { left: true, step: 1, tone: "bad" }),
  tag([2.6, 2.6], "pulls: −I, like Cl", { step: 3, tone: "bad" }), tag([7.4, 2.6], "pushes: +I, like CH₃", { step: 3, tone: "good" }), bars([["1st C", 9, { step: 4 }, ""], ["2nd C", 3, { step: 4 }, ""], ["3rd C", 0.8, { step: 4 }, ""]], { top: 1.6, row: 0.58, left: 1.8, length: 5 }), text([8.4, 1], "fades fast", { step: 4 }),
);
export const inductiveGroups = fig(
  "Groups that pull, in order: NO₂, CN, COOH, F, Cl, Br, I. Methyl pushes. One, two and three chlorines on a carbon pull harder and harder.",
  5.6,
  text([5, 5.1], "pull (−I): NO₂, CN, COOH", { step: 1, tone: "bad" }), text([5, 4.4], "halogens: F > Cl > Br > I", { step: 1, tone: "bad" }), text([2.4, 3.2], "CH₃", { step: 2, tone: "good" }), arrow([2.9, 3.2], [4.1, 3.2], { step: 2, tone: "good" }), text([4.5, 3.2], "C", { step: 2 }), text([5.4, 3.2], "pushes (+I)", { left: true, step: 2, tone: "good" }),
  bars([["CH₂Cl", 1, { step: 3, tone: "bad" }, ""], ["CHCl₂", 2, { step: 3, tone: "bad" }, "stronger pull"]], { top: 1.9, row: 0.85, left: 2, length: 4.6 }),
);
export const inductiveFades = fig(
  "Bars for the pull felt by the first, second, third and fourth carbon from a chlorine: large, small, tiny, none. The effect is there all the time.",
  5,
  text([5, 4.6], "always present: part of the molecule", { step: 1 }), pulled(3.6, 1), bars([["1st C", 10, { step: 2 }, ""], ["2nd C", 3.5, { step: 2 }, ""], ["3rd C", 1.2, { step: 2 }, "almost nothing"]], { top: 2.3, row: 0.8, left: 1.8, length: 6 }),
);
export const haloAcids = fig("Fluoroethanoic and chloroethanoic acid. Fluorine pulls electrons harder from the acid group, so its anion is steadier and the acid stronger.", 4.2, mol([2.6, 3.2], "F-CH₂-COOH", { tones: { 0: "bad", 2: "accent" } }).els, mol([2.6, 1.6], "Cl-CH₂-COOH", { tones: { 0: "good", 2: "accent" } }).els, arrow([3.6, 3.75], [1.2, 3.75], { step: 1, tone: "bad" }), arrow([2.8, 2.15], [1.6, 2.15], { step: 1, tone: "good" }), text([5, 3.2], "stronger pull", { left: true, step: 1, tone: "bad" }), text([5, 1.6], "weaker pull", { left: true, step: 1, tone: "good" }), text([5, 0.5], "steadier anion: FCH₂COOH stronger", { step: 2 }));

/** Acetate: `up` says which oxygen has the double bond; "both" draws the hybrid. */
const acetate = (c: Pt, up: "up" | "down" | "both", step?: number): FigureElement[] => {
  const [u, d]: Pt[] = [polarPt(c, 1, 50), polarPt(c, 1, -50)];
  const arm = (e: Pt, on: boolean): FigureElement[] => (up === "both" ? [...bond(c, e, { step }), line([r3(c[0] + 0.2), c[1]], [r3(e[0] + 0.2), e[1]], { step, dashed: true })] : bond(c, e, { step, order: on ? 2 : 1 }));
  return [line([r3(c[0] - 0.75), c[1]], c, { step }), ...arm(u, up === "up"), ...arm(d, up === "down"), text([r3(c[0] - 1.1), c[1]], "CH₃", { step }), atom(c, "C", 0.28, { step }), atom(u, up === "down" ? "O⁻" : "O", 0.32, { step, tone: "bad" }), atom(d, up === "up" ? "O⁻" : "O", 0.32, { step, tone: "bad" })];
};
export const resonanceIdea = fig(
  "The acetate ion as two Lewis structures joined by a double-headed arrow: the double bond is to the upper or the lower oxygen. Below, the real ion, a hybrid with both bonds alike.",
  7,
  acetate([1.9, 5.4], "up", 1), line([3.6, 5.4], [4.6, 5.4], { step: 1 }), arrow([4.3, 5.4], [4.9, 5.4], { step: 1 }), arrow([4.1, 5.4], [3.5, 5.4], { step: 1 }), acetate([6.7, 5.4], "down", 1), text([8.7, 5.4], "only e⁻ move", { step: 2, tone: "bad" }), acetate([1.9, 2.4], "both", 3), text([3.6, 2.8], "real ion: one hybrid,", { left: true, step: 3, tone: "good" }), text([3.6, 2.1], "steadier than either", { left: true, step: 3, tone: "good" }), text([5, 0.6], "needs π electrons or a lone pair beside them", { step: 4 }),
);
export const resonanceRules = fig(
  "Acetate's two structures are equal, so both its C–O bonds are equal. Structures without separated charges count more, and a negative charge is better on oxygen than on carbon.",
  6.2,
  text([5, 5.8], "atoms stay put; π and lone pairs move", { step: 1 }), text([5, 4.8], "better: no split charges", { step: 2, tone: "good" }), text([5, 4.1], "better: minus on O, not on C", { step: 2, tone: "good" }), acetate([2, 2], "up", 3), acetate([5.3, 2], "down", 3), text([3.65, 2], "=", { step: 3 }), text([8.2, 2.3], "equal structures:", { step: 3 }), text([8.2, 1.6], "equal bonds", { step: 3, tone: "bad" }),
);
export const conjugation = fig(
  "Buta-1,3-diene: double, single, double, conjugated, its π electrons spread over all four carbons. Penta-1,4-diene: a CH₂ separates the double bonds, isolated.",
  4.8,
  (() => { const z = zigzag([1.2, 3.3], 4, { step: 1, dx: 1, dy: 0.5, double: [0, 2] }); return [...z.els, line([1.2, 4.3], [4.2, 4.3], { step: 1, tone: "good" })]; })(), text([5, 3.6], "conjugated: spread out", { left: true, step: 1, tone: "good" }),
  (() => { const z = zigzag([0.7, 1.2], 5, { step: 2, dx: 0.95, dy: 0.5, double: [0, 3] }); return [...z.els, { kind: "circle", centre: z.at[2], r: 0.25, tone: "bad", step: 2 } as FigureElement]; })(), text([5, 1.6], "CH₂ between: isolated", { left: true, step: 2, tone: "bad" }),
);
export const butadiene = fig("Buta-1,3-diene, its two double bonds joined by one single bond; the π electrons spread along the whole chain.", 3.4, mol([5, 2.2], "CH₂=CH-CH=CH₂").els, text([5, 1.4], "↑", { step: 1, tone: "bad" }), text([5, 0.9], "one single bond between", { step: 1, tone: "bad" }), line([2.4, 2.85], [7.6, 2.85], { step: 2, tone: "good" }), text([5, 0.3], "conjugated: resonance", { step: 2, tone: "good" }));

const ethylCation = (at: Pt, s: (n: number) => Look): FigureElement[] => {
  const [a, b]: Pt[] = [at, [r3(at[0] + 2), at[1]]];
  return [lobe(b, 90, 1.3, 0.8, { ...s(2), tone: "muted" }), lobe(b, 270, 1.3, 0.8, { ...s(2), tone: "muted" }), line(a, b, s(1)), line(a, [a[0] + 0.35, a[1] + 1.05], { ...s(1), tone: "bad" }), line(a, [a[0] - 0.9, a[1] + 0.35], s(1)), line(a, [a[0] - 0.6, a[1] - 0.8], s(1)), line(b, [b[0] + 0.85, b[1] + 0.35], s(1)), line(b, [b[0] + 0.85, b[1] - 0.35], s(1)), ...([[a[0] + 0.35, a[1] + 1.1], [a[0] - 0.95, a[1] + 0.37], [a[0] - 0.65, a[1] - 0.85]] as Pt[]).map((p, i) => atom(p, "H", 0.24, { ...s(1), tone: i ? "accent" : "bad" })), atom([b[0] + 0.9, b[1] + 0.37], "H", 0.24, { ...s(1), tone: "muted" }), atom([b[0] + 0.9, b[1] - 0.37], "H", 0.24, { ...s(1), tone: "muted" }), atom(a, "C", 0.34, s(1)), atom(b, "C⁺", 0.38, { ...s(1), tone: "good" })];
};
export const hyperIdea = fig(
  "The ethyl cation. A C–H bond on the carbon next to C⁺, in red, lies beside the empty p orbital of C⁺ and shares its electrons with it. The charge is spread and the ion is steadier.",
  6.6,
  ethylCation([2.2, 4.4], (step) => ({ step })), text([5.8, 5.6], "red: an α C–H bond", { left: true, step: 1, tone: "bad" }), arrow([2.75, 5.1], [3.95, 5.1], { step: 2, tone: "bad" }), text([5.8, 4.6], "leans on empty p", { left: true, step: 2 }), text([5.8, 3.6], "charge spreads", { left: true, step: 3, tone: "good" }), text([5, 1.6], "more α-hydrogens, steadier ion", { step: 4, tone: "good" }), text([5, 0.7], "σ electrons of C–H → empty p of C⁺", { step: 2 }),
);
export const hyperStructures = fig(
  "A C–H bond overlapping an empty p orbital. The same shown as two structures: H–CH₂–CH₂⁺ and H⁺ with CH₂=CH₂, no bond to H. The isopropyl cation has two CH₃ groups beside C⁺: 6 alpha hydrogens.",
  6.2,
  text([5, 5.7], "α C–H beside an empty p or a π bond", { step: 1 }), mol([2.4, 4.2], "H-CH₂-CH₂⁺", { step: 2, tones: { 0: "bad", 2: "good" } }).els, text([4.9, 4.2], "↔", { step: 2 }), text([6.1, 4.2], "H⁺", { step: 2, tone: "bad" }), mol([8, 4.2], "CH₂=CH₂", { step: 2 }).els, text([5, 3.4], "no bond to H: no-bond resonance", { step: 2, tone: "muted" }), mol([5, 1.8], "CH₃-CH⁺-CH₃", { step: 3, tones: { 0: "bad", 1: "good", 2: "bad" } }).els, text([5, 0.8], "3 + 3 = 6 α-hydrogens", { step: 3, tone: "bad" }),
);
export const hyperOrder = fig("Bars for alpha hydrogens: tert-butyl 9, isopropyl 6, ethyl 3, methyl 0. The more there are, the more stable the cation.", 4.6, bars([["tert-butyl", 9, { step: 1, tone: "good" }], ["isopropyl", 6, { step: 1 }], ["ethyl", 3, { step: 1 }], ["methyl", 0, { step: 1, tone: "bad" }]], { top: 4, left: 2.6, length: 5.6 }), text([5, 0.5], "α-hydrogens: more, steadier", { step: 1 }));
export const ethylAlpha = fig("The ethyl cation, CH₃–CH₂⁺. The CH₃ is next to C⁺ and has 3 hydrogens.", 3.4, mol([5, 2.4], "CH₃-CH₂⁺", { tones: { 0: "bad", 1: "good" } }).els, text([3.6, 1.7], "α-carbon", { step: 1, tone: "bad" }), text([5, 0.7], "3 H on it: 3 α-hydrogens", { step: 2 }));

const swatch = (x: number, y: number, label: string, tone: Look["tone"], step: number, w = 2.9) => box([x, y], w, 0.85, label, { step, tone });
export const lassaigneIdea = fig(
  "The route of Lassaigne's test: the compound gives no ions; fused with sodium it gives sodium salts; boiled with water it gives the fusion extract; each element then shows a colour or precipitate.",
  6.4,
  swatch(2.4, 5.7, "compound: no ions", "muted", 1, 4), arrow([2.4, 5.2], [2.4, 4.5], { step: 2 }), text([2.7, 4.85], "fuse with Na", { left: true, step: 2, tone: "bad" }), swatch(2.4, 4, "NaCN, Na₂S, NaX", "accent", 3, 4), arrow([2.4, 3.5], [2.4, 2.8], { step: 4 }), text([2.7, 3.15], "boil with water", { left: true, step: 4 }), swatch(2.4, 2.3, "fusion extract", "good", 4, 4), arrow([4.5, 2.3], [5.6, 2.3], { step: 5 }),
  text([5.8, 3.1], "N: Prussian blue", { left: true, step: 5 }), text([5.8, 2.3], "S: violet or black", { left: true, step: 5 }), text([5.8, 1.5], "X: AgX precipitate", { left: true, step: 5 }), text([5, 0.5], "covalent → ions: now it can be tested", { step: 5, tone: "good" }),
);
export const sodiumFusion = fig("Four fusions. Nitrogen gives NaCN, sulfur gives Na₂S, a halogen gives NaX. Nitrogen and sulfur together give NaSCN, blood red with iron(III).", 5, rxn(4.3, "Na + C + N", "heat", "NaCN", { step: 1 }), rxn(3.2, "2Na + S", "heat", "Na₂S", { step: 2 }), rxn(2.1, "Na + X", "heat", "NaX", { step: 3 }), rxn(0.9, "N and S", "Na", "NaSCN", { step: 4, tones: [undefined, "bad"] }), text([8.6, 0.9], "Fe³⁺: red", { step: 4, tone: "bad" }));
export const nitrogenSulfur = fig(
  "Nitrogen: boil the extract with FeSO₄, acidify, add FeCl₃; Prussian blue appears. Sulfur: sodium nitroprusside gives violet, or lead acetate gives black PbS.",
  5.2,
  flow(4.6, ["extract", "FeSO₄, acid", "FeCl₃"], { step: 1 }), swatch(5, 3.4, "Prussian blue: nitrogen", "accent", 2, 5.4), swatch(5, 2, "+ nitroprusside: violet", "bad", 3, 5.4), swatch(5, 0.8, "+ lead acetate: black PbS", "muted", 4, 5.6),
);
export const halogenTests = fig(
  "First boil with nitric acid to destroy NaCN and Na₂S. Then silver nitrate: AgCl white, dissolves in ammonia; AgBr pale yellow, dissolves partly; AgI yellow, does not dissolve.",
  6.4,
  flow(5.8, ["extract", "conc. HNO₃", "AgNO₃"], { step: 1 }), text([5, 4.9], "acid first: destroys NaCN and Na₂S", { step: 2, tone: "bad" }), table(["", "colour", "in ammonia"], [["AgCl", "white", "dissolves"], ["AgBr", "pale yellow", "partly"], ["AgI", "yellow", "does not"]], { top: 4, widths: [2, 3.4, 3.4], steps: [3, 4, 5] }),
);
export const bloodRed = fig("The extract with iron(III) chloride turns blood red. The red comes from SCN⁻, which needs both N and S.", 3.4, flow(2.5, ["extract + FeCl₃", "blood red"], { tones: [undefined, "bad"] }), text([5, 1.4], "red: from SCN⁻", { step: 1, tone: "bad" }), text([5, 0.6], "S, C and N in one ion: both present", { step: 2 }));

export const estimateIdea = fig(
  "The element in a compound is turned into a product that can be weighed: every carbon atom ends up in CO₂. 12 of every 44 grams of CO₂ is carbon. The percentage is the mass of element over the mass of compound.",
  6,
  flow(5.2, ["compound", "product", "weigh it"], { step: 1 }), [0, 1, 2].map((i) => [atom([1 + i * 0.7, 3.7], "C", 0.3, { step: 2 }), atom([5.6 + i * 1.4, 3.7], "CO₂", 0.46, { step: 2, tone: "good" })]).flat(), arrow([3, 3.7], [4.7, 3.7], { step: 2 }), text([5, 2.8], "3 C in, 3 CO₂ out: none lost", { step: 2 }), box([2.6, 1.8], 2.2, 0.75, "C: 12", { step: 3, tone: "accent" }), box([6.6, 1.8], 5.8, 0.75, "O: 32", { step: 3, tone: "muted" }), text([5, 0.7], "% = element ÷ compound × 100", { step: 4, tone: "bad" }),
);
export const liebig = fig("The compound burns in oxygen. Its hydrogen becomes water, 2 parts H in 18; its carbon becomes carbon dioxide, 12 parts C in 44. Both are caught and weighed.", 5.6, flow(4.8, ["burn in O₂", "catch H₂O", "catch CO₂"], { step: 1 }), box([2.03, 3.2], 2.45, 0.8, "C 12", { step: 2 }), box([6.53, 3.2], 6.55, 0.8, "O 32", { step: 2, tone: "muted" }), text([5, 2.5], "44 g of CO₂", { step: 2 }), box([1.3, 1.6], 1, 0.8, "H 2", { step: 3, tone: "bad" }), box([5.8, 1.6], 8, 0.8, "O 16", { step: 3, tone: "muted" }), text([5, 0.9], "18 g of H₂O", { step: 3 }), text([5, 0.3], "each ÷ mass of compound × 100", { step: 4 }));
export const nitrogenMethods = fig(
  "Kjeldahl: nitrogen becomes ammonium sulfate with sulfuric acid, alkali frees ammonia, a known acid catches it. Two NH₃ use one H₂SO₄. It fails for nitro, azo and ring nitrogen. Dumas measures nitrogen gas and works for all.",
  6.4,
  flow(5.7, ["N + H₂SO₄", "(NH₄)₂SO₄"], { step: 1 }), flow(4.5, ["+ alkali", "NH₃", "into acid"], { step: 2 }), text([5, 3.5], "2 NH₃ for each H₂SO₄", { step: 3, tone: "bad" }), text([5, 2.5], "fails: nitro, azo, ring N (pyridine)", { step: 4, tone: "bad" }), flow(1.3, ["Dumas", "N₂ gas", "volume"], { step: 5, tone: "good" }), text([5, 0.4], "works for all", { step: 5, tone: "good" }),
);
export const carius = fig("Carius' method: the compound is heated with fuming nitric acid and silver nitrate. Bromine is weighed as AgBr, 80 parts in 188. Sulfur is weighed as barium sulfate.", 5.4, flow(4.7, ["compound", "HNO₃ + AgNO₃", "AgX"], { step: 1 }), box([2.42, 3], 3.64, 0.8, "Br 80", { step: 2, tone: "bad" }), box([6.72, 3], 4.96, 0.8, "Ag 108", { step: 2, tone: "muted" }), text([5, 2.2], "188 g of AgBr", { step: 2 }), flow(0.9, ["S", "sulfate", "BaSO₄"], { step: 3, tone: "good" }));
export const chlorineShare = fig("Silver chloride, 143.5: 35.5 is chlorine and 108 silver. The sample gave 0.287 g from 0.20 g of compound: 35.5 percent chlorine.", 3.8, box([1.9, 2.9], 2.2, 0.8, "Cl 35.5", { step: 1, tone: "bad" }), box([6.35, 2.9], 6.7, 0.8, "Ag 108", { step: 1, tone: "muted" }), text([5, 1.9], "Cl in 0.287 g = 0.071 g", { step: 2 }), text([5, 0.9], "0.071 ÷ 0.20 × 100 = 35.5%", { step: 3, tone: "bad" }));
