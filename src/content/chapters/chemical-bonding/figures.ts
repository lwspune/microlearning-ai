import type { Figure, FigureElement, Pt } from "../../types.ts";
import { atom, bond, dipole, electron, hash, lobe, lonePair, pOrbital, polarPt, sphere, text, wedge } from "../../../figures/molecule.ts";

/**
 * Chemical Bonding's drawings, checked against Balbharati Std XI Chemistry, Ch.5. Views are 10 wide.
 * Colours: the central atom accent, its partners green, lone pairs and what a slide points at red, hydrogen grey.
 */
const fig = (alt: string, height: number, ...elements: (FigureElement | FigureElement[])[]): Figure => ({
  alt,
  axes: "none",
  view: { x: [0, 10], y: [0, height] },
  elements: elements.flat(),
});
type Look = { step?: number; tone?: FigureElement["tone"] };
const at = (step?: number) => (step === undefined ? {} : { step });
const arrow = (from: Pt, to: Pt, o: Look = {}): FigureElement => ({ kind: "vector", from, to, tone: "muted", ...o });
const line = (from: Pt, to: Pt, o: Look & { dashed?: boolean } = {}): FigureElement => ({ kind: "segment", from, to, ...o });
const box = (p: Pt, w: number, h: number, label?: string, o: Look = {}): FigureElement => ({ kind: "box", at: p, w, h, ...(label && { label }), ...o });
const pairs = (p: Pt, degs: number[], o: Look & { dist?: number } = {}) => degs.flatMap((d) => lonePair(p, d, o));

// ---------------------------------------------------------------- C01 Octet rule and Lewis structures

export const octetIdea = fig(
  "Top: a neon atom with eight outer electrons, drawn as four pairs of dots. Second row: sodium's one outer electron moves to chlorine, which has seven; beside it, two chlorine atoms share a pair of electrons. Third row: ammonia's nitrogen gives both electrons of a pair to a hydrogen ion. Bottom: three molecules that break the rule, boron trifluoride with 6, sulphur hexafluoride with 12 and nitrogen monoxide with an odd number.",
  8,
  pairs([1.2, 7.1], [0, 90, 180, 270], { step: 1 }),
  atom([1.2, 7.1], "Ne", 0.42, { step: 1 }),
  text([2.2, 7.1], "8 outer electrons: an octet", { left: true, step: 1 }),
  // transfer
  electron([1.3, 5.1], { step: 2, tone: "bad" }),
  arrow([1.5, 5.1], [2.5, 5.1], { step: 2, tone: "bad" }),
  pairs([3.4, 5.1], [0, 90, 270], { step: 2 }),
  electron([2.82, 5.23], { step: 2 }),
  atom([0.7, 5.1], "Na", 0.42, { step: 2, tone: "bad" }),
  atom([3.4, 5.1], "Cl", 0.42, { step: 2, tone: "good" }),
  text([2.05, 4.05], "transfer: ionic", { step: 2 }),
  // sharing
  pairs([6.6, 5.1], [90, 180, 270], { step: 2 }),
  pairs([8.2, 5.1], [90, 0, 270], { step: 2 }),
  electron([7.4, 5.23], { step: 2, tone: "bad" }),
  electron([7.4, 4.97], { step: 2, tone: "bad" }),
  atom([6.6, 5.1], "Cl", 0.42, { step: 2, tone: "good" }),
  atom([8.2, 5.1], "Cl", 0.42, { step: 2, tone: "good" }),
  text([7.4, 4.05], "share: covalent", { step: 2 }),
  // coordinate
  electron([1.4, 2.93], { step: 3, tone: "bad" }),
  electron([1.4, 2.67], { step: 3, tone: "bad" }),
  arrow([1.6, 2.8], [2.6, 2.8], { step: 3, tone: "bad" }),
  atom([0.7, 2.8], "NH₃", 0.52, { step: 3 }),
  atom([3.1, 2.8], "H⁺", 0.42, { step: 3, tone: "muted" }),
  text([3.9, 2.8], "N gives both: coordinate", { left: true, step: 3 }),
  box([1.7, 1], 2.4, 0.9, "BF₃: 6", { step: 4, tone: "bad" }),
  box([5, 1], 2.6, 0.9, "SF₆: 12", { step: 4, tone: "bad" }),
  box([8.3, 1], 2.4, 0.9, "NO: odd", { step: 4, tone: "bad" }),
);

export const kindsOfBond = fig(
  "Four rows. Ionic: lithium's one outer electron moves to fluorine, which has seven. Covalent: two hydrogen atoms each supply one electron of the pair between them. Coordinate: the nitrogen of ammonia supplies both electrons of the pair it shares with a hydrogen ion. Lewis structure: chlorine, Cl–Cl, with the bonding pair as a line and three lone pairs of dots on each atom.",
  8.4,
  // ionic
  electron([1.2, 7.5], { step: 1, tone: "bad" }),
  arrow([1.4, 7.5], [2.4, 7.5], { step: 1, tone: "bad" }),
  pairs([3.3, 7.5], [0, 90, 270], { step: 1 }),
  electron([2.72, 7.63], { step: 1 }),
  atom([0.6, 7.5], "Li", 0.42, { step: 1, tone: "bad" }),
  atom([3.3, 7.5], "F", 0.42, { step: 1, tone: "good" }),
  text([4.3, 7.5], "ionic: Li⁺ and F⁻", { left: true, step: 1 }),
  // covalent
  electron([1.82, 5.55], { step: 2, tone: "bad" }),
  electron([2.08, 5.55], { step: 2, tone: "good" }),
  atom([1.2, 5.55], "H", 0.42, { step: 2, tone: "bad" }),
  atom([2.7, 5.55], "H", 0.42, { step: 2, tone: "good" }),
  text([4.3, 5.55], "covalent: one from each", { left: true, step: 2 }),
  // coordinate
  bond([1.7, 3.5], [0.8, 4.3], { step: 3, tone: "muted" }),
  bond([1.7, 3.5], [0.45, 3.5], { step: 3, tone: "muted" }),
  bond([1.7, 3.5], [0.8, 2.7], { step: 3, tone: "muted" }),
  electron([2.4, 3.63], { step: 3, tone: "accent" }),
  electron([2.4, 3.37], { step: 3, tone: "accent" }),
  atom([0.8, 4.3], "H", 0.33, { step: 3, tone: "muted" }),
  atom([0.45, 3.5], "H", 0.33, { step: 3, tone: "muted" }),
  atom([0.8, 2.7], "H", 0.33, { step: 3, tone: "muted" }),
  atom([1.7, 3.5], "N", 0.42, { step: 3 }),
  atom([3.1, 3.5], "H⁺", 0.42, { step: 3, tone: "muted" }),
  text([4.3, 3.5], "coordinate: both from N", { left: true, step: 3 }),
  // Lewis structure
  bond([1.2, 1.3], [2.7, 1.3], { step: 4 }),
  pairs([1.2, 1.3], [90, 180, 270], { step: 4 }),
  pairs([2.7, 1.3], [0, 90, 270], { step: 4 }),
  atom([1.2, 1.3], "Cl", 0.42, { step: 4, tone: "good" }),
  atom([2.7, 1.3], "Cl", 0.42, { step: 4, tone: "good" }),
  text([4.3, 1.3], "line: bond, dots: lone pair", { left: true, step: 4 }),
);

const sf6: Pt = [5.1, 3.3];
export const octetExceptions = fig(
  "Three molecules side by side. Boron trifluoride: boron with three single bonds, 6 electrons. Sulphur hexafluoride: sulphur with six single bonds, 12 electrons. Nitrogen monoxide: a double bond between nitrogen and oxygen, two lone pairs on oxygen, and on nitrogen one lone pair and one single electron.",
  5.4,
  [90, 210, 330].flatMap((d) => bond([1.5, 3.2], polarPt([1.5, 3.2], 1.1, d), { step: 1 })),
  [90, 210, 330].map((d) => atom(polarPt([1.5, 3.2], 1.1, d), "F", 0.36, { step: 1, tone: "good" })),
  atom([1.5, 3.2], "B", 0.4, { step: 1 }),
  text([1.5, 1.1], "BF₃", { step: 1 }),
  text([1.5, 0.5], "B has 6", { step: 1, tone: "bad" }),
  [90, 30, 330, 270, 210, 150].flatMap((d) => bond(sf6, polarPt(sf6, 1.25, d), { step: 2 })),
  [90, 30, 330, 270, 210, 150].map((d) => atom(polarPt(sf6, 1.25, d), "F", 0.36, { step: 2, tone: "good" })),
  atom(sf6, "S", 0.4, { step: 2 }),
  text([5.1, 1.1], "SF₆", { step: 2 }),
  text([5.1, 0.5], "S has 12", { step: 2, tone: "bad" }),
  bond([7.9, 3.3], [9.1, 3.3], { order: 2, step: 3 }),
  pairs([9.1, 3.3], [60, 300], { step: 3 }),
  pairs([7.9, 3.3], [110], { step: 3 }),
  electron([7.75, 2.72], { step: 3, tone: "bad" }),
  atom([7.9, 3.3], "N", 0.4, { step: 3 }),
  atom([9.1, 3.3], "O", 0.4, { step: 3, tone: "good" }),
  text([8.5, 1.1], "NO", { step: 3 }),
  text([8.5, 0.5], "N has 7", { step: 3, tone: "bad" }),
);

export const nitrogenLewis = fig(
  "Top: two separate nitrogen atoms with five outer electrons each. Bottom: the Lewis structure of nitrogen, a triple bond between the two atoms and one lone pair on the far side of each.",
  4.7,
  pairs([3, 3.95], [180], { step: 1 }),
  [90, 0, 270].map((d) => electron(polarPt([3, 3.95], 0.6, d), { step: 1, tone: "bad" })),
  pairs([6, 3.95], [0], { step: 1 }),
  [90, 180, 270].map((d) => electron(polarPt([6, 3.95], 0.6, d), { step: 1, tone: "bad" })),
  atom([3, 3.95], "N", 0.42, { step: 1 }),
  atom([6, 3.95], "N", 0.42, { step: 1 }),
  text([4.5, 2.95], "5 + 5 = 10 electrons", { step: 1 }),
  arrow([4.5, 2.6], [4.5, 2], { step: 2 }),
  bond([3.6, 1.35], [5.4, 1.35], { order: 3, step: 2, tone: "bad" }),
  pairs([3.6, 1.35], [180], { step: 2 }),
  pairs([5.4, 1.35], [0], { step: 2 }),
  atom([3.6, 1.35], "N", 0.42, { step: 2 }),
  atom([5.4, 1.35], "N", 0.42, { step: 2 }),
  text([4.5, 0.35], "3 bonding pairs (6) + 2 lone pairs (4)", { step: 2 }),
);

// ---------------------------------------------------------------- C02 Lattice energy

/** Two touching ions, sizes to scale, with the distance between their centres marked under them. */
const ionPair = (left: Pt, a: [string, number], b: [string, number], step?: number): FigureElement[] => {
  const gap = a[1] + b[1];
  const right: Pt = [left[0] + gap, left[1]];
  return [atom(left, a[0], a[1], { tone: "bad", ...at(step) }), atom(right, b[0], b[1], { tone: "good", ...at(step) })];
};

export const latticeIdea = fig(
  "Left: separate gaseous ions, sodium and chloride. An arrow marked energy released leads to the right: the same ions packed into a lattice where positive and negative ions alternate. Below: a sodium and a chloride ion, charges 1 and 1, beside a magnesium and an oxide ion, charges 2 and 2, which are smaller, so their centres are closer.",
  8,
  (
    [
      [0.7, 7.2, 0], [2.2, 6.6, 1], [0.8, 5.5, 1], [2.3, 5, 0],
    ] as const
  ).map(([x, y, neg]) => atom([x, y], neg ? "Cl⁻" : "Na⁺", neg ? 0.5 : 0.4, { tone: neg ? "good" : "bad", step: 2 })),
  text([1.5, 4.2], "gaseous ions", { step: 2 }),
  arrow([3.1, 6.1], [5.2, 6.1], { step: 2, tone: "accent" }),
  text([4.15, 6.6], "energy out", { step: 2 }),
  [0, 1, 2].flatMap((row) =>
    [0, 1, 2, 3].map((col) => atom([6 + col * 0.98, 7.2 - row * 0.98], (row + col) % 2 ? "Cl⁻" : "Na⁺", (row + col) % 2 ? 0.5 : 0.42, { tone: (row + col) % 2 ? "good" : "bad", step: 1 })),
  ),
  text([7.5, 4.2], "lattice", { step: 1 }),
  ionPair([1.2, 2.2], ["Na⁺", 0.54], ["Cl⁻", 0.94], 4),
  text([2.1, 0.7], "NaCl: 1+ and 1−", { step: 4 }),
  ionPair([6.8, 2.2], ["Mg²⁺", 0.5], ["O²⁻", 0.74], 4),
  text([7.6, 0.7], "MgO: 2+ and 2−, closer", { step: 4 }),
);

const LATTICE: [string, number, number][] = [["AlCl₃", 5492, 3], ["BeF₂", 3020, 0], ["CaCl₂", 2258, 3], ["LiCl", 853, 4], ["NaCl", 788, 3]];
const latticeBar = (kj: number) => (kj / 5492) * 6;
export const latticeChart = fig(
  "Bars to scale for five lattice energies in kJ/mol: AlCl₃ 5492, BeF₂ 3020, CaCl₂ 2258, LiCl 853, NaCl 788. The three chlorides NaCl, CaCl₂ and AlCl₃, with cation charges 1, 2 and 3, are picked out as growing with charge; then LiCl beside NaCl, larger because the lithium ion is smaller.",
  6.6,
  text([0.1, 6.15], "Lattice energy, kJ/mol", { left: true, tone: "muted" }),
  LATTICE.flatMap(([name, kj], i) => {
    const y = 5.3 - i * 1.1;
    const w = latticeBar(kj);
    return [text([0.75, y], name), box([1.7 + w / 2, y], w, 0.6, undefined, { tone: "muted" }), text([1.75 + w, y], String(kj), { left: true })];
  }),
  [0, 2, 4].map((i) => box([1.7 + latticeBar(LATTICE[i][1]) / 2, 5.3 - i * 1.1], latticeBar(LATTICE[i][1]), 0.6, undefined, { step: 3 })),
  text([3.9, 0.9], "chlorides: charge 1 < 2 < 3", { left: true, step: 3, tone: "accent" }),
  box([1.7 + latticeBar(853) / 2, 2], latticeBar(853), 0.6, undefined, { step: 4, tone: "bad" }),
  text([3.9, 2], "Li⁺ is smaller than Na⁺", { left: true, step: 4, tone: "bad" }),
);

export const kclVersusNacl = fig(
  "A potassium ion touching a chloride ion, above a sodium ion touching a chloride ion, sizes to scale. All charges are 1. A line joins the two centres of each pair: it is shorter for sodium chloride because the sodium ion is smaller.",
  5.4,
  ionPair([1.6, 4.3], ["K⁺", 0.76], ["Cl⁻", 1]),
  text([5.2, 4.7], "KCl", { left: true }),
  text([5.2, 4.1], "charges 1+ and 1−", { left: true, step: 1 }),
  ionPair([1.6, 1.75], ["Na⁺", 0.56], ["Cl⁻", 1]),
  text([5.2, 2.15], "NaCl", { left: true }),
  text([5.2, 1.55], "charges 1+ and 1−", { left: true, step: 1 }),
  line([1.6, 3.05], [3.36, 3.05], { step: 2, tone: "accent" }),
  text([3.5, 3.05], "centres farther apart", { left: true, step: 2 }),
  line([1.6, 0.45], [3.16, 0.45], { step: 2, tone: "bad" }),
  text([3.5, 0.45], "closer: stronger pull", { left: true, step: 2, tone: "bad" }),
);

// ---------------------------------------------------------------- C03 Formal charge

export const formalChargeIdea = fig(
  "A hydroxide ion, oxygen bonded to hydrogen, with three lone pairs on oxygen. The bonding pair is split between the two atoms: one electron each. A dashed ring holds what oxygen owns, its six lone-pair electrons and one from the bond, 7 in all. It brought 6, so its formal charge is minus 1. Hydrogen brought 1 and owns 1, so its formal charge is 0.",
  6.6,
  pairs([4, 4.3], [90, 180, 270], { dist: 0.8 }),
  electron([4.8, 4.3], { tone: "bad" }),
  electron([5.6, 4.3], { tone: "good" }),
  { kind: "circle", centre: [4, 4.3], r: 1.12, dashed: true, step: 3, tone: "bad" },
  { kind: "circle", centre: [6.3, 4.3], r: 0.98, dashed: true, step: 3, tone: "good" },
  atom([4, 4.3], "O", 0.5, { tone: "bad" }),
  atom([6.4, 4.3], "H", 0.5, { tone: "good" }),
  text([5, 6.1], "OH⁻"),
  text([2.6, 6.1], "O brought 6", { step: 1 }),
  text([7.6, 6.1], "H brought 1", { step: 1 }),
  text([5, 0.5], "formal charge = brought − owned", { step: 2, tone: "accent" }),
  text([2.6, 2.5], "owns 6 + 1 = 7", { step: 3 }),
  text([7.6, 2.5], "owns 1", { step: 3 }),
  text([2.6, 1.6], "6 − 7 = −1", { step: 3, tone: "bad" }),
  text([7.6, 1.6], "1 − 1 = 0", { step: 3, tone: "good" }),
);

export const formalChargeFormula = fig(
  "Ozone's Lewis structure: a left oxygen joined by a double bond, a central oxygen with one lone pair, and a right oxygen joined by a single bond. For the central atom V is 6, N is 2 and B is 6, so its formal charge is 6 minus 2 minus 3, plus 1. The three formal charges are 0, plus 1 and minus 1, which add up to 0.",
  7,
  bond([3, 4], [5, 5.2], { order: 2, tone: "accent" }),
  bond([5, 5.2], [7, 4]),
  pairs([5, 5.2], [90], { tone: "bad" }),
  pairs([3, 4], [135, 255], {}),
  pairs([7, 4], [45, 165 + 180 - 30, 225], {}),
  atom([3, 4], "O", 0.42, { tone: "good" }),
  atom([5, 5.2], "O", 0.42),
  atom([7, 4], "O", 0.42, { tone: "good" }),
  text([5, 6.5], "central O"),
  box([1.7, 2.1], 1.9, 0.8, "V = 6", { step: 2 }),
  box([4, 2.1], 1.9, 0.8, "N = 2", { step: 2, tone: "bad" }),
  box([6.3, 2.1], 1.9, 0.8, "B = 6", { step: 2 }),
  text([5, 1.3], "FC = 6 − 2 − 3 = +1", { step: 2 }),
  text([2, 4.1], "0", { step: 3, tone: "bad" }),
  text([5, 4.45], "+1", { step: 3, tone: "bad" }),
  text([8, 4.1], "−1", { step: 3, tone: "bad" }),
  text([5, 0.45], "0 + 1 − 1 = 0, the charge on O₃", { step: 3, tone: "bad" }),
);

const scnRow = (y: number, left: 1 | 2 | 3, right: 1 | 2 | 3, sPairs: number[], nPairs: number[], charges: [string, string]): FigureElement[] => [
  ...bond([1.6, y], [3.2, y], { order: left }),
  ...bond([3.2, y], [4.8, y], { order: right }),
  ...pairs([1.6, y], sPairs),
  ...pairs([4.8, y], nPairs),
  atom([1.6, y], "S", 0.4, { tone: "good" }),
  atom([3.2, y], "C", 0.4),
  atom([4.8, y], "N", 0.4, { tone: "good" }),
  text([0.6, y], charges[0], { tone: "bad" }),
  text([5.8, y], charges[1], { tone: "bad" }),
];
export const thiocyanateStructures = fig(
  "Three Lewis structures of the thiocyanate ion with formal charges on sulphur and nitrogen; carbon is 0 in each. With S triple-bonded to C and C single-bonded to N: plus 1 and minus 2, ruled out for its larger charges. With S single and N triple: minus 1 and 0. With two double bonds: 0 and minus 1, the best, because nitrogen is more electronegative than sulphur.",
  7,
  scnRow(5.9, 3, 1, [180], [90, 0, 270], ["+1", "−2"]),
  scnRow(3.6, 1, 3, [90, 180, 270], [0], ["−1", "0"]),
  scnRow(1.3, 2, 2, [120, 240], [60, 300], ["0", "−1"]),
  text([6.5, 5.9], "✗ larger charges", { left: true, step: 1, tone: "bad" }),
  text([6.5, 3.6], "✗ −1 on S", { left: true, step: 2, tone: "bad" }),
  box([3.2, 1.3], 6.2, 2, undefined, { step: 2, tone: "good" }),
  text([6.5, 1.3], "✓ −1 on N: best", { left: true, step: 2, tone: "good" }),
);

export const carbonDioxideCharge = fig(
  "Carbon dioxide's Lewis structure, O=C=O, with two lone pairs on each oxygen. Carbon has 4 valence electrons, no lone-pair electrons and 8 bonding electrons, so its formal charge is 0.",
  5,
  bond([2.8, 3.7], [5, 3.7], { order: 2, tone: "bad" }),
  bond([5, 3.7], [7.2, 3.7], { order: 2, tone: "bad" }),
  pairs([2.8, 3.7], [120, 240]),
  pairs([7.2, 3.7], [60, 300]),
  atom([2.8, 3.7], "O", 0.45, { tone: "good" }),
  atom([5, 3.7], "C", 0.45),
  atom([7.2, 3.7], "O", 0.45, { tone: "good" }),
  box([2.3, 1.9], 1.9, 0.8, "V = 4", { step: 1 }),
  box([5, 1.9], 1.9, 0.8, "N = 0", { step: 1 }),
  box([7.7, 1.9], 1.9, 0.8, "B = 8", { step: 1, tone: "bad" }),
  text([5, 0.6], "FC on C = 4 − 0 − 4 = 0", { step: 2 }),
);

// ---------------------------------------------------------------- C04 Bond parameters and polarity

export const bondParametersIdea = fig(
  "Four rows. A bond with its length marked between the two nuclei. A carbon–carbon single bond above a shorter triple bond. Hydrogen fluoride with a dipole arrow towards fluorine, partial charges plus on hydrogen and minus on fluorine. Carbon dioxide, whose two dipole arrows point opposite ways and cancel, beside bent water, whose arrows add up.",
  9.4,
  bond([1.2, 8.7], [3.4, 8.7], { step: 1 }),
  atom([1.2, 8.7], "A", 0.4, { step: 1 }),
  atom([3.4, 8.7], "B", 0.4, { step: 1, tone: "good" }),
  line([1.2, 8.05], [3.4, 8.05], { step: 1, tone: "bad" }),
  text([4.5, 8.4], "bond length", { left: true, step: 1 }),
  bond([1.2, 7.1], [2.74, 7.1], { step: 2 }),
  atom([1.2, 7.1], "C", 0.36, { step: 2 }),
  atom([2.74, 7.1], "C", 0.36, { step: 2 }),
  bond([1.2, 6.1], [2.4, 6.1], { order: 3, step: 2 }),
  atom([1.2, 6.1], "C", 0.36, { step: 2 }),
  atom([2.4, 6.1], "C", 0.36, { step: 2 }),
  text([4.5, 6.6], "more bonds: closer, tighter", { left: true, step: 2 }),
  bond([1.2, 4.6], [3, 4.6], { step: 3 }),
  atom([1.2, 4.6], "H", 0.4, { step: 3, tone: "muted" }),
  atom([3, 4.6], "F", 0.4, { step: 3, tone: "good" }),
  dipole([1.4, 5.25], [2.9, 5.25], { step: 3, tone: "bad" }),
  text([0.5, 4.6], "δ+", { step: 3 }),
  text([3.75, 4.6], "δ−", { step: 3 }),
  text([4.5, 4.6], "unequal sharing: polar", { left: true, step: 3 }),
  bond([0.7, 2.3], [2.2, 2.3], { order: 2, step: 4 }),
  bond([2.2, 2.3], [3.7, 2.3], { order: 2, step: 4 }),
  atom([0.7, 2.3], "O", 0.4, { step: 4, tone: "good" }),
  atom([2.2, 2.3], "C", 0.4, { step: 4 }),
  atom([3.7, 2.3], "O", 0.4, { step: 4, tone: "good" }),
  dipole([1.95, 2.95], [0.75, 2.95], { step: 4, tone: "bad" }),
  dipole([2.45, 2.95], [3.65, 2.95], { step: 4, tone: "bad" }),
  text([2.2, 0.6], "arrows cancel: 0", { step: 4 }),
  bond([7, 2.7], [6, 1.92], { step: 4 }),
  bond([7, 2.7], [8, 1.92], { step: 4 }),
  atom([7, 2.7], "O", 0.4, { step: 4, tone: "good" }),
  atom([6, 1.92], "H", 0.36, { step: 4, tone: "muted" }),
  atom([8, 1.92], "H", 0.36, { step: 4, tone: "muted" }),
  dipole([9.2, 1.7], [9.2, 3], { step: 4, tone: "bad" }),
  text([7.4, 0.6], "arrows add: polar", { step: 4 }),
);

const ccRow = (y: number, order: 1 | 2 | 3, pm: number, kj: number): FigureElement[] => {
  const d = pm / 100;
  return [
    ...bond([0.6, y], [0.6 + d, y], { order, step: 3 }),
    atom([0.6, y], "C", 0.33, { step: 3 }),
    atom([r2(0.6 + d), y], "C", 0.33, { step: 3 }),
    box([3.2 + kj / 360, y], kj / 180, 0.55, undefined, { step: 3, tone: "good" }),
    text([3.3 + kj / 180, y], String(kj), { left: true, step: 3 }),
  ];
};
function r2(v: number) {
  return Math.round(v * 100) / 100;
}
export const bondParameters = fig(
  "Top: two nuclei with the distance between them marked as the bond length. Middle: C–C, C=C and C≡C drawn to scale, each shorter than the last, with bars for their bond enthalpies, 348, 612 and 837 kJ/mol. Bottom: covalent bond stronger than hydrogen bond, stronger than van der Waals force.",
  7.6,
  bond([1, 6.9], [2.8, 6.9], { step: 1 }),
  electron([1, 6.9], { step: 1 }),
  electron([2.8, 6.9], { step: 1 }),
  { kind: "circle", centre: [1, 6.9], r: 0.45, step: 1 },
  { kind: "circle", centre: [2.8, 6.9], r: 0.45, step: 1 },
  text([3.7, 6.9], "nucleus to nucleus: length", { left: true, step: 1 }),
  text([3.1, 5.8], "energy to break it, kJ/mol", { left: true, step: 2 }),
  ccRow(5, 1, 154, 348),
  ccRow(4, 2, 134, 612),
  ccRow(3, 3, 120, 837),
  box([1.05, 1], 2, 0.9, "covalent", { step: 4, tone: "good" }),
  text([2.35, 1], ">", { step: 4 }),
  box([4.2, 1], 3.1, 0.9, "hydrogen bond", { step: 4 }),
  text([6.05, 1], ">", { step: 4 }),
  box([7.95, 1], 3.2, 0.9, "van der Waals", { step: 4, tone: "muted" }),
);

const bf3 = (c: Pt, d: number, step?: number, arrows = true): FigureElement[] => [
  ...[90, 210, 330].flatMap((a) => bond(c, polarPt(c, d, a), at(step))),
  ...[90, 210, 330].map((a) => atom(polarPt(c, d, a), "F", 0.34, { tone: "good", ...at(step) })),
  atom(c, "B", 0.38, at(step)),
  ...(arrows ? [90, 210, 330].flatMap((a) => dipole(polarPt(polarPt(c, 0.25, a), 0.3, a - 90), polarPt(polarPt(c, d - 0.32, a), 0.3, a - 90), { tone: "bad", ...at(step) })) : []),
];
/** Methane's four bonds as usually drawn: two in the page, one wedge towards you, one hashed behind. */
const tetra = (c: Pt, d: number, centre: string, ends: string, step?: number): FigureElement[] => {
  const s = at(step);
  const p = [90, 199, 284, 338].map((a, i) => polarPt(c, i === 0 ? d : d * 0.98, a)) as [Pt, Pt, Pt, Pt];
  return [
    ...bond(c, p[0], s), ...bond(c, p[1], s), ...wedge(c, p[2], s), ...hash(c, p[3], s),
    ...p.map((q) => atom(q, ends, 0.32, { tone: "muted", ...s })), atom(c, centre, 0.38, s),
  ];
};

export const polarityFigure = fig(
  "Top left: hydrogen chloride with a dipole arrow from hydrogen to chlorine. Top right: a plus charge and a minus charge a distance d apart, dipole moment equal to charge times distance. Bottom: carbon dioxide, boron trifluoride and methane, symmetric molecules with zero dipole moment; the dipole arrows of the first two are drawn and cancel.",
  7.4,
  bond([1.3, 5.9], [3.1, 5.9], { step: 1 }),
  atom([1.3, 5.9], "H", 0.4, { step: 1, tone: "muted" }),
  atom([3.1, 5.9], "Cl", 0.45, { step: 1, tone: "good" }),
  dipole([1.4, 6.7], [3, 6.7], { step: 1, tone: "bad" }),
  text([0.55, 5.9], "δ+", { step: 1 }),
  text([3.95, 5.9], "δ−", { step: 1 }),
  atom([6, 6.3], "+", 0.36, { step: 2, tone: "bad" }),
  atom([9, 6.3], "−", 0.36, { step: 2 }),
  line([6.45, 6.3], [8.55, 6.3], { step: 2, tone: "muted", dashed: true }),
  text([7.5, 6.65], "d", { step: 2 }),
  text([7.5, 5.4], "μ = charge × d", { step: 2 }),
  bond([0.5, 2.7], [1.7, 2.7], { order: 2, step: 3 }),
  bond([1.7, 2.7], [2.9, 2.7], { order: 2, step: 3 }),
  atom([0.5, 2.7], "O", 0.36, { step: 3, tone: "good" }),
  atom([1.7, 2.7], "C", 0.36, { step: 3 }),
  atom([2.9, 2.7], "O", 0.36, { step: 3, tone: "good" }),
  dipole([1.5, 3.35], [0.5, 3.35], { step: 3, tone: "bad" }),
  dipole([1.9, 3.35], [2.9, 3.35], { step: 3, tone: "bad" }),
  bf3([5.1, 2.6], 1.25, 3),
  tetra([8.3, 2.6], 1.2, "C", "H", 3),
  text([1.7, 0.9], "CO₂: μ = 0", { step: 3 }),
  text([5.1, 0.9], "BF₃: μ = 0", { step: 3 }),
  text([8.3, 0.9], "CH₄: μ = 0", { step: 3 }),
);

export const bf3Dipoles = fig(
  "Left: boron trifluoride, flat, with a dipole arrow along each bond towards fluorine. Right: the two lower arrows add up to one arrow pointing down, equal and opposite to the third, which points up, so the total is 0.",
  5.6,
  bf3([2.5, 3.1], 1.7, 1),
  text([2.5, 0.8], "3 polar bonds at 120°", { step: 1 }),
  arrow([7.2, 3.1], polarPt([7.2, 3.1], 1.5, 90), { step: 2, tone: "accent" }),
  arrow([7.2, 3.1], polarPt([7.2, 3.1], 1.5, 210), { step: 2, tone: "muted" }),
  arrow([7.2, 3.1], polarPt([7.2, 3.1], 1.5, 330), { step: 2, tone: "muted" }),
  arrow([7.2, 3.1], polarPt([7.2, 3.1], 1.5, 270), { step: 2, tone: "bad" }),
  text([7.4, 4.4], "third arrow", { left: true, step: 2, tone: "accent" }),
  text([7.4, 1.7], "sum of two", { left: true, step: 2, tone: "bad" }),
  text([7.2, 0.8], "equal and opposite: 0", { step: 2 }),
);

// ---------------------------------------------------------------- C05 VSEPR

const cloud = (c: Pt, deg: number, len = 1.15, step?: number, tone: FigureElement["tone"] = "accent") => lobe(c, deg, len, len * 0.72, { tone, ...at(step) });

/** NH₃ as usually drawn: one bond in the page, one towards you, one behind, the lone pair on top. */
const ammonia = (c: Pt, step?: number): FigureElement[] => {
  const s = at(step);
  const p = [207, 280, 333].map((a) => polarPt(c, 1.2, a)) as [Pt, Pt, Pt];
  return [
    lobe(c, 90, 1.35, 1, { tone: "bad", ...s }), ...pairs(c, [90], { dist: 0.95, tone: "bad", ...s }),
    ...bond(c, p[0], s), ...wedge(c, p[1], s), ...hash(c, p[2], s),
    ...p.map((q) => atom(q, "H", 0.32, { tone: "muted", ...s })), atom(c, "N", 0.38, s),
  ];
};
/** H₂O (or H₂S) drawn flat at its true angle, two lone pairs above. */
const bent = (c: Pt, centre: string, angle: number, step?: number, lobes = true): FigureElement[] => {
  const s = at(step);
  const p = [270 - angle / 2, 270 + angle / 2].map((a) => polarPt(c, 1.25, a)) as [Pt, Pt];
  return [
    ...(lobes ? [125, 55].flatMap((a) => [lobe(c, a, 1.35, 1, { tone: "bad", ...s }), ...pairs(c, [a], { dist: 0.95, tone: "bad", ...s })]) : []),
    ...bond(c, p[0], s), ...bond(c, p[1], s),
    ...p.map((q) => atom(q, "H", 0.32, { tone: "muted", ...s })), atom(c, centre, 0.38, s),
  ];
};

export const vseprIdea = fig(
  "Top: electron pairs drawn as balloons round a central atom. Two point opposite ways, 180 degrees; three spread flat, 120 degrees; four spread to the corners of a tetrahedron, 109.5 degrees. Bottom left: water's oxygen with two fat lone-pair clouds pushing its two bonds together. Bottom right: the same molecule with only its atoms, a bent shape.",
  8,
  [0, 180].map((d) => cloud([1.7, 6.3], d, 1.15)),
  atom([1.7, 6.3], "A", 0.32),
  [90, 210, 330].map((d) => cloud([5, 6.2], d, 1.2)),
  atom([5, 6.2], "A", 0.32),
  [90, 200, 340].map((d) => cloud([8.3, 6.2], d, 1.2)),
  cloud([8.3, 6.2], 285, 1.05),
  atom([8.3, 6.2], "A", 0.32),
  text([1.7, 4.55], "2 pairs: 180°", { step: 2 }),
  text([5, 4.55], "3 pairs: 120°", { step: 2 }),
  text([8.2, 4.55], "4 pairs: 109.5°", { step: 2 }),
  bent([2.6, 2.2], "O", 104.5, 3),
  text([2.6, 0.5], "lone pairs push harder", { step: 3, tone: "bad" }),
  arrow([4.4, 2.2], [5.9, 2.2], { step: 4 }),
  bent([7.6, 2.4], "O", 104.5, 4, false),
  text([7.6, 0.5], "shape: bent", { step: 4 }),
);

export const vseprShapes = fig(
  "Three molecules. Beryllium chloride: two chlorines on opposite sides of beryllium, 180 degrees. Boron trifluoride: three fluorines round boron in one plane, 120 degrees apart. Methane: four hydrogens round carbon at the corners of a tetrahedron, one bond drawn as a wedge towards you and one hashed behind the page, 109.5 degrees.",
  5.6,
  bond([0.5, 3.4], [2.7, 3.4], { step: 1 }),
  { kind: "arc", centre: [1.6, 3.4], r: 0.65, from: 0, to: 180, tone: "bad", step: 1 },
  atom([0.5, 3.4], "Cl", 0.38, { step: 1, tone: "good" }),
  atom([1.6, 3.4], "Be", 0.38, { step: 1 }),
  atom([2.7, 3.4], "Cl", 0.38, { step: 1, tone: "good" }),
  text([1.6, 4.4], "180°", { step: 1, tone: "bad" }),
  text([1.6, 1.3], "BeCl₂", { step: 1 }),
  text([1.6, 0.6], "linear", { step: 1 }),
  bf3([5, 3.2], 1.25, 2, false),
  { kind: "arc", centre: [5, 3.2], r: 0.65, from: 210, to: 330, tone: "bad", step: 2 },
  text([5, 2.2], "120°", { step: 2, tone: "bad" }),
  text([5, 1.3], "BF₃", { step: 2 }),
  text([5, 0.6], "trigonal planar", { step: 2 }),
  tetra([8.3, 3.2], 1.25, "C", "H", 3),
  { kind: "arc", centre: [8.3, 3.2], r: 0.65, from: 90, to: 199, tone: "bad", step: 3 },
  text([7.25, 4.1], "109.5°", { step: 3, tone: "bad" }),
  text([8.3, 1.3], "CH₄", { step: 3 }),
  text([8.3, 0.6], "tetrahedral", { step: 3 }),
);

export const lonePairSqueeze = fig(
  "Methane, ammonia and water side by side, each with four electron pairs. Methane has no lone pair, 109.5 degrees. Ammonia has one lone-pair cloud above nitrogen, pyramidal, 107 degrees. Water has two lone-pair clouds above oxygen, bent, 104.5 degrees.",
  5.8,
  tetra([1.6, 3.4], 1.2, "C", "H"),
  text([1.6, 1.5], "CH₄"),
  text([1.6, 0.9], "no lone pair"),
  text([1.6, 0.3], "109.5°"),
  ammonia([5, 3.4], 2),
  text([5, 1.5], "NH₃", { step: 2 }),
  text([5, 0.9], "1: pyramidal", { step: 2 }),
  text([5, 0.3], "107°", { step: 2, tone: "bad" }),
  bent([8.3, 3.4], "O", 104.5, 3),
  text([8.3, 1.5], "H₂O", { step: 3 }),
  text([8.3, 0.9], "2: bent", { step: 3 }),
  text([8.3, 0.3], "104.5°", { step: 3, tone: "bad" }),
);

export const hydrogenSulphide = fig(
  "Left: hydrogen sulphide's sulphur with two bonds to hydrogen and two lone-pair clouds, four pairs in all. Right: the same molecule with the lone pairs left out, a bent shape.",
  4.8,
  bent([2.5, 2.7], "S", 92, 1),
  text([2.5, 0.8], "2 bonds + 2 lone pairs", { step: 1 }),
  arrow([4.6, 2.7], [6, 2.7], { step: 2 }),
  bent([7.7, 2.9], "S", 92, 2, false),
  text([7.7, 0.8], "bent", { step: 2, tone: "bad" }),
);

// ---------------------------------------------------------------- C06 Orbital overlap

const nucleus = (p: Pt, step?: number): FigureElement => electron(p, { tone: "bad", ...at(step) });
/** Two parallel p orbitals overlapping sideways, axis between them. */
const piBond = (l: Pt, gap: number, len: number, width: number, step?: number): FigureElement[] => {
  const right: Pt = [l[0] + gap, l[1]];
  return [...pOrbital(l, 90, len, width, at(step)), ...pOrbital(right, 90, len, width, at(step)), line([l[0] - 0.5, l[1]], [right[0] + 0.5, l[1]], { tone: "muted", ...at(step) }), nucleus(l, step), nucleus(right, step)];
};

export const overlapIdea = fig(
  "Top left: two separate round orbitals, each with one electron. Top right: the two overlapping, with the shared pair in the overlap between the nuclei. Bottom left: two p orbitals meeting head-on along the axis, a sigma bond. Bottom right: two upright p orbitals overlapping sideways, above and below the axis, a pi bond.",
  7.8,
  sphere([1, 6.3], 0.8, { step: 1 }),
  sphere([3.2, 6.3], 0.8, { step: 1, tone: "good" }),
  nucleus([1, 6.3], 1),
  nucleus([3.2, 6.3], 1),
  text([1, 6.75], "↑", { step: 1 }),
  text([3.2, 6.75], "↓", { step: 1 }),
  text([2.1, 4.9], "half-filled orbitals", { step: 1 }),
  arrow([4.4, 6.3], [5.6, 6.3], { step: 2 }),
  sphere([7.1, 6.3], 0.8, { step: 2 }),
  sphere([8.2, 6.3], 0.8, { step: 2, tone: "good" }),
  nucleus([7.1, 6.3], 2),
  nucleus([8.2, 6.3], 2),
  text([7.65, 6.3], "↑↓", { step: 2 }),
  text([7.65, 4.9], "shared pair in the overlap", { step: 2 }),
  pOrbital([1.45, 2.6], 0, 1.05, 0.8, { step: 3 }),
  pOrbital([3.05, 2.6], 180, 1.05, 0.8, { step: 3 }),
  nucleus([1.45, 2.6], 3),
  nucleus([3.05, 2.6], 3),
  text([2.25, 0.6], "head-on: σ, strong", { step: 3 }),
  piBond([6.8, 2.6], 1, 1.3, 1.15, 4),
  text([7.4, 0.6], "sideways: π, weaker", { step: 4 }),
);

/** One, two or three lines for a multiple bond, σ in blue and π in red. */
const sigmaPi = (x: number, order: 1 | 2 | 3, name: string): FigureElement[] => [
  line([x - 0.75, 1.6], [x + 0.75, 1.6], { step: 3 }),
  ...(order > 1 ? [line([x - 0.75, 1.85], [x + 0.75, 1.85], { step: 3, tone: "bad" })] : []),
  ...(order > 2 ? [line([x - 0.75, 1.35], [x + 0.75, 1.35], { step: 3, tone: "bad" })] : []),
  atom([x - 0.85, 1.6], "C", 0.34, { step: 3, tone: "muted" }),
  atom([x + 0.85, 1.6], "C", 0.34, { step: 3, tone: "muted" }),
  text([x, 0.6], name, { step: 3 }),
];
export const sigmaAndPi = fig(
  "Top: three sigma bonds, all head-on along the axis: s with s, s with p, p with p. Middle: a pi bond, two upright p orbitals overlapping above and below the axis. Bottom: C–C is one sigma bond, C=C one sigma and one pi, C≡C one sigma and two pi.",
  8.4,
  sphere([1.05, 7.3], 0.6, { step: 1 }),
  sphere([1.95, 7.3], 0.6, { step: 1, tone: "good" }),
  nucleus([1.05, 7.3], 1),
  nucleus([1.95, 7.3], 1),
  sphere([4.2, 7.3], 0.6, { step: 1 }),
  pOrbital([5.4, 7.3], 180, 0.95, 0.75, { step: 1 }),
  nucleus([4.2, 7.3], 1),
  nucleus([5.4, 7.3], 1),
  pOrbital([7.9, 7.3], 0, 0.9, 0.7, { step: 1 }),
  pOrbital([9, 7.3], 180, 0.9, 0.7, { step: 1 }),
  nucleus([7.9, 7.3], 1),
  nucleus([9, 7.3], 1),
  text([1.5, 6.2], "s–s", { step: 1 }),
  text([5, 6.2], "s–p", { step: 1 }),
  text([8.45, 6.2], "p–p", { step: 1 }),
  piBond([2.2, 4.1], 1, 1.2, 1.1, 2),
  text([4.3, 4.6], "π: density above and", { left: true, step: 2 }),
  text([4.3, 4], "below the axis", { left: true, step: 2 }),
  sigmaPi(1.6, 1, "σ"),
  sigmaPi(5, 2, "σ + π"),
  sigmaPi(8.4, 3, "σ + 2π"),
);

export const overlapExamples = fig(
  "Left: orbitals coming together. Two hydrogen 1s orbitals make H₂; a hydrogen 1s and a fluorine 2p make HF; two fluorine 2p orbitals make F₂, all head-on. Right: a hydrogen 1s orbital meeting a 2p orbital along its axis forms a bond; from the side it does not, because it meets both lobes equally.",
  7.6,
  sphere([0.9, 6.7], 0.5, { step: 1 }),
  sphere([2.4, 6.7], 0.5, { step: 1, tone: "good" }),
  text([4.4, 6.7], "H₂: 1s–1s", { step: 1 }),
  sphere([0.9, 5.1], 0.5, { step: 1 }),
  pOrbital([2.6, 5.1], 180, 0.85, 0.65, { step: 1 }),
  text([4.6, 5.1], "HF: 1s–2p", { step: 1 }),
  pOrbital([0.95, 3.5], 0, 0.8, 0.6, { step: 1 }),
  pOrbital([2.7, 3.5], 180, 0.8, 0.6, { step: 1 }),
  text([4.6, 3.5], "F₂: 2p–2p", { step: 1 }),
  line([5.9, 2.4], [5.9, 7.3], { tone: "muted", step: 2 }),
  sphere([6.9, 5.9], 0.5, { step: 2 }),
  pOrbital([8.35, 5.9], 180, 1.1, 0.8, { step: 2 }),
  text([8, 4.9], "along the axis ✓", { step: 2, tone: "good" }),
  pOrbital([8.35, 3.1], 180, 1.1, 0.8, { step: 2 }),
  sphere([8.35, 3.7], 0.5, { step: 2 }),
  text([8, 2.1], "from the side ✗", { step: 2, tone: "bad" }),
  text([5, 0.7], "covalent bonds have directions", { step: 2 }),
);

const ETH: { c: [Pt, Pt]; h: Pt[] } = { c: [[3.9, 2.75], [6.1, 2.75]], h: [[2.5, 4.2], [2.5, 1.3], [7.5, 4.2], [7.5, 1.3]] };
export const etheneBonds = fig(
  "Ethene: two carbons joined by a double bond, each with two hydrogens. The four C–H bonds and one line of the double bond are sigma, 5 in all; the other line of the double bond is pi.",
  5,
  ETH.h.flatMap((h, i) => bond(ETH.c[i < 2 ? 0 : 1], h)),
  line([3.9, 2.65], [6.1, 2.65]),
  line([3.9, 2.9], [6.1, 2.9], { tone: "bad" }),
  ETH.h.map((h) => atom(h, "H", 0.36, { tone: "muted" })),
  ETH.c.map((c) => atom(c, "C", 0.42)),
  text([3.5, 3.8], "σ", { step: 1 }),
  text([3.5, 1.7], "σ", { step: 1 }),
  text([6.5, 3.8], "σ", { step: 1 }),
  text([6.5, 1.7], "σ", { step: 1 }),
  text([5, 2.3], "σ", { step: 1 }),
  text([5, 3.25], "π", { step: 1, tone: "bad" }),
  text([5, 0.4], "4 + 1 = 5 σ, and 1 π", { step: 2 }),
);

// ---------------------------------------------------------------- C07 Hybridisation

/** An sp-type hybrid: a big lobe, and a small one behind the nucleus. */
const hybrid = (c: Pt, deg: number, len = 1.3, o: Look = {}): FigureElement[] => [lobe(c, deg, len, len * 0.55, o), lobe(c, deg + 180, len * 0.28, len * 0.22, { ...o, tone: "good" })];
/** A row of orbital boxes, one entry a box: "↑↓", "↑" or "". */
const cells = (x: number, y: number, fill: string[], o: Look = {}): FigureElement[] => fill.map((f, i) => box([r2(x + i * 0.7), y], 0.7, 0.62, f || undefined, o));

export const hybridisationIdea = fig(
  "Top: a round s orbital plus a two-lobed p orbital mix into hybrid orbitals, each with one big lobe and one small one. Second row, orbital boxes: one s and three p orbitals make four equal sp³ hybrids. Third row: the four hybrids point apart to the corners of a tetrahedron, 109.5 degrees; beside them, the same four with one holding a lone pair.",
  9,
  sphere([1, 8], 0.55, { step: 1 }),
  text([1.9, 8], "+", { step: 1 }),
  pOrbital([3.1, 8], 0, 0.85, 0.65, { step: 1 }),
  arrow([4.2, 8], [5.2, 8], { step: 1 }),
  hybrid([6.1, 8], 0, 1.3, { step: 1 }),
  hybrid([9.3, 8], 180, 1.3, { step: 1 }),
  text([1, 7], "s", { step: 1 }),
  text([3.1, 7], "p", { step: 1 }),
  text([7.7, 7], "2 equal hybrids", { step: 1 }),
  cells(0.8, 5.7, ["↑"], { step: 2 }),
  cells(1.9, 5.7, ["↑", "↑", "↑"], { step: 2, tone: "good" }),
  arrow([4.2, 5.7], [5.2, 5.7], { step: 2 }),
  cells(6.1, 5.7, ["↑", "↑", "↑", "↑"], { step: 2, tone: "bad" }),
  text([2.2, 4.8], "1 s + 3 p = 4 orbitals", { step: 2 }),
  text([7.2, 4.8], "4 sp³ hybrids", { step: 2 }),
  [90, 199, 341].map((d) => lobe([2.6, 2.3], d, 1.35, 0.8, { step: 3 })),
  lobe([2.6, 2.3], 290, 1.2, 0.8, { step: 3 }),
  nucleus([2.6, 2.3], 3),
  text([2.6, 0.5], "as far apart as possible", { step: 3 }),
  lobe([7.6, 2.3], 90, 1.35, 0.95, { step: 4, tone: "bad" }),
  pairs([7.6, 2.3], [90], { dist: 0.9, tone: "bad", step: 4 }),
  [199, 341].map((d) => lobe([7.6, 2.3], d, 1.35, 0.8, { step: 4 })),
  lobe([7.6, 2.3], 290, 1.2, 0.8, { step: 4 }),
  nucleus([7.6, 2.3], 4),
  text([7.6, 0.5], "one holds a lone pair", { step: 4, tone: "bad" }),
);

export const hybridTypes = fig(
  "Three columns. sp: one s and one p give two hybrids pointing opposite ways, 180 degrees. sp²: one s and two p give three hybrids in a plane, 120 degrees apart. sp³: one s and three p give four hybrids towards the corners of a tetrahedron, 109.5 degrees.",
  6.4,
  [0, 180].map((d) => lobe([1.65, 4.4], d, 1.4, 0.8, { step: 1 })),
  nucleus([1.65, 4.4], 1),
  text([1.65, 2.5], "sp: linear", { step: 1 }),
  text([1.65, 1.8], "180°", { step: 1, tone: "bad" }),
  cells(1.3, 0.8, ["", ""], { step: 1 }),
  [90, 210, 330].map((d) => lobe([5, 4.3], d, 1.4, 0.85, { step: 2 })),
  nucleus([5, 4.3], 2),
  text([5, 2.5], "sp²: planar", { step: 2 }),
  text([5, 1.8], "120°", { step: 2, tone: "bad" }),
  cells(4.3, 0.8, ["", "", ""], { step: 2 }),
  [90, 199, 341].map((d) => lobe([8.35, 4.4], d, 1.35, 0.8, { step: 3 })),
  lobe([8.35, 4.4], 290, 1.2, 0.8, { step: 3 }),
  nucleus([8.35, 4.4], 3),
  text([8.25, 2.5], "sp³: tetrahedral", { step: 3 }),
  text([8.35, 1.8], "109.5°", { step: 3, tone: "bad" }),
  cells(7.3, 0.8, ["", "", "", ""], { step: 3 }),
);

export const hybridsWithLonePairs = fig(
  "Left: ammonia, nitrogen with three bonds and one lone-pair cloud, 107 degrees. Middle: water, oxygen with two bonds and two lone-pair clouds, 104.5 degrees. Right: ethene's two carbons joined along the axis, with an unhybridised p orbital standing on each; the two overlap sideways to make the pi bond.",
  5.6,
  ammonia([1.6, 3.2], 1),
  text([1.6, 1.2], "NH₃: 107°", { step: 1 }),
  text([1.6, 0.5], "1 lone pair", { step: 1, tone: "bad" }),
  bent([5, 3.2], "O", 104.5, 2),
  text([5, 1.2], "H₂O: 104.5°", { step: 2 }),
  text([5, 0.5], "2 lone pairs", { step: 2, tone: "bad" }),
  pOrbital([7.75, 3.4], 90, 1.4, 1.2, { step: 3 }),
  pOrbital([8.95, 3.4], 90, 1.4, 1.2, { step: 3 }),
  bond([7.75, 3.4], [8.95, 3.4], { step: 3 }),
  atom([7.75, 3.4], "C", 0.32, { step: 3 }),
  atom([8.95, 3.4], "C", 0.32, { step: 3 }),
  text([8.35, 1.2], "ethene", { step: 3 }),
  text([8.35, 0.5], "p + p: π bond", { step: 3, tone: "bad" }),
);

export const ethyneHybrids = fig(
  "Top: ethyne, H–C≡C–H, in a straight line. Bottom: the same molecule's orbitals. Each carbon has two sp hybrids along the axis, one towards hydrogen and one towards the other carbon, and two p orbitals across it, one upright and one drawn slanting for the one that comes out of the page.",
  5.1,
  bond([1.6, 4.6], [3.6, 4.6], { step: 1 }),
  bond([3.6, 4.6], [6.4, 4.6], { order: 3, step: 1 }),
  bond([6.4, 4.6], [8.4, 4.6], { step: 1 }),
  atom([1.6, 4.6], "H", 0.36, { step: 1, tone: "muted" }),
  atom([3.6, 4.6], "C", 0.42, { step: 1 }),
  atom([6.4, 4.6], "C", 0.42, { step: 1 }),
  atom([8.4, 4.6], "H", 0.36, { step: 1, tone: "muted" }),
  text([5, 3.85], "each C: 2 neighbours, no lone pair", { step: 1 }),
  [3.6, 6.4].flatMap((x) => [
    ...[0, 180].map((d) => lobe([x, 2], d, 1.5, 0.75, { step: 2 })),
    ...[90, 270].map((d) => lobe([x, 2], d, 1.25, 0.7, { step: 2, tone: "good" })),
    ...[40, 220].map((d) => lobe([x, 2], d, 1.05, 0.5, { step: 2, tone: "bad" })),
    nucleus([x, 2], 2),
  ]),
  atom([1.7, 2], "H", 0.36, { step: 2, tone: "muted" }),
  atom([8.3, 2], "H", 0.36, { step: 2, tone: "muted" }),
  text([5, 2.7], "sp", { step: 2 }),
  text([2.95, 3], "p", { step: 2 }),
  text([4.6, 3], "p", { step: 2, tone: "bad" }),
  text([5, 0.35], "2 sp along the axis, 2 p for the π bonds", { step: 2 }),
);

// ---------------------------------------------------------------- C08 Molecular orbital theory

/** One small correlation diagram for two 1s orbitals: H₂ (1 electron each) or He₂ (2 each). */
const ssDiagram = (x: number, name: [string, string], each: string, top: string, s: { atoms?: number; mos?: number; fill?: number }): FigureElement[] => {
  const [L, M, R] = [x - 1.6, x, x + 1.6];
  const w = 0.9;
  return [
    ...([[L, M], [R, M]] as const).flatMap(([a, m]) => {
      const sgn = Math.sign(m - a);
      return [4.9, 2.1].map((y) => line([a + (sgn * w) / 2, 3.5], [m - (sgn * w) / 2, y], { tone: "muted", dashed: true, ...at(s.mos) }));
    }),
    box([L, 3.5], w, 0.75, each, { tone: "muted", ...at(s.atoms) }),
    box([R, 3.5], w, 0.75, each, { tone: "muted", ...at(s.atoms) }),
    box([M, 4.9], w, 0.75, undefined, { tone: "bad", ...at(s.mos) }),
    box([M, 2.1], w, 0.75, undefined, at(s.mos)),
    text([L, 2.7], "1s", at(s.atoms)),
    text([R, 2.7], "1s", at(s.atoms)),
    text([L, 4.3], name[0], at(s.atoms)),
    text([R, 4.3], name[0], at(s.atoms)),
    text([M, 5.7], "σ*1s", { tone: "bad", ...at(s.mos) }),
    text([M, 1.3], "σ1s", { tone: "accent", ...at(s.mos) }),
    text([M, 2.1], "↑↓", at(s.fill)),
    ...(top ? [text([M, 4.9], top, at(s.fill))] : []),
    text([M, 6.4], name[1], at(s.mos)),
  ];
};

export const moIdea = fig(
  "The molecular orbital diagram of hydrogen. A 1s orbital with one electron on each side combine into two molecular orbitals: sigma 1s, lower in energy and bonding, and sigma star 1s, higher and antibonding. Both electrons go into sigma 1s, which leaves sigma star 1s empty. Bond order 1, no unpaired electrons.",
  6.9,
  arrow([0.7, 1.2], [0.7, 6.2]),
  text([0.75, 6.55], "energy", { tone: "muted" }),
  ssDiagram(4.2, ["H", "H₂"], "↑", "", { atoms: 1, mos: 2, fill: 3 }),
  text([6.7, 4.9], "antibonding: higher", { left: true, step: 2, tone: "bad" }),
  text([6.7, 2.1], "bonding: lower", { left: true, step: 2, tone: "accent" }),
  text([5, 0.4], "bond order 1, all electrons paired", { step: 4 }),
);

export const bondOrder = fig(
  "Two molecular orbital diagrams. Hydrogen: two electrons in the bonding orbital, none in the antibonding, bond order 1. Helium: two electrons in each, bond order 0, so the molecule does not exist. Below: bond orders H₂ 1, O₂ 2, N₂ 3.",
  8.2,
  ssDiagram(2.5, ["H", "H₂"], "↑", "", {}).map((e) => lift(e, 1.6)),
  text([2.5, 2.25], "½(2 − 0) = 1", { step: 1 }),
  ssDiagram(7.5, ["He", "He₂"], "↑↓", "↑↓", { atoms: 3, mos: 3, fill: 3 }).map((e) => lift(e, 1.6)),
  text([7.5, 2.25], "½(2 − 2) = 0 ✗", { step: 3, tone: "bad" }),
  box([1.9, 0.8], 2.2, 0.9, "H₂: 1", { step: 4 }),
  box([5, 0.8], 2.2, 0.9, "O₂: 2", { step: 4 }),
  box([8.1, 0.8], 2.2, 0.9, "N₂: 3", { step: 4 }),
);
/** Move a box, label or line up by `dy`. */
function lift(e: FigureElement, dy: number): FigureElement {
  if (e.kind === "segment") return { ...e, from: [e.from[0], e.from[1] + dy], to: [e.to[0], e.to[1] + dy] };
  if (e.kind === "box" || e.kind === "label") return { ...e, at: [e.at[0], r2(e.at[1] + dy)] };
  return e;
}

/** All of a molecule's orbitals as a ladder, lowest at the bottom: name, electrons per box, antibonding or not. */
type Level = { name: string; fill: string[]; anti?: boolean; tone?: FigureElement["tone"]; step?: number };
const ladder = (x: number, y0: number, levels: Level[]): FigureElement[] =>
  levels.flatMap((l, i) => {
    const y = r2(y0 + i * 0.7);
    const tone = l.tone ?? (l.anti ? "bad" : "accent");
    return [...cells(x - ((l.fill.length - 1) * 0.7) / 2, y, l.fill, { tone, ...at(l.step) }), text([x - 2.3, y], l.name, { tone, ...at(l.step) })];
  });
const PAIR = "↑↓";
const CORE: Level[] = [
  { name: "σ1s", fill: [PAIR] },
  { name: "σ*1s", fill: [PAIR], anti: true },
  { name: "σ2s", fill: [PAIR] },
  { name: "σ*2s", fill: [PAIR], anti: true },
];

export const oxygenMo = fig(
  "Oxygen's molecular orbitals as a ladder, lowest first: sigma 1s, sigma star 1s, sigma 2s, sigma star 2s, sigma 2p and the two pi 2p are full, two electrons in each orbital. Above them the two pi star 2p orbitals hold one electron each, both unpaired. Sigma star 2p at the top is empty.",
  6.2,
  arrow([0.5, 0.2], [0.5, 5.5]),
  text([0.8, 5.85], "energy", { tone: "muted" }),
  ladder(4.2, 0.45, [
    ...CORE,
    { name: "σ2p", fill: [PAIR] },
    { name: "π2p", fill: [PAIR, PAIR] },
    { name: "π*2p", fill: ["↑", "↑"], anti: true },
    { name: "σ*2p", fill: [""], anti: true },
  ]),
  text([5.6, 1.9], "all paired below", { left: true, step: 1 }),
  box([4.2, 4.65], 1.6, 0.78, undefined, { tone: "bad", step: 2 }),
  text([5.4, 4.95], "2 unpaired electrons:", { left: true, step: 2, tone: "bad" }),
  text([5.4, 4.35], "a magnet attracts O₂", { left: true, step: 2, tone: "bad" }),
);

export const nitrogenMo = fig(
  "Nitrogen's molecular orbitals as a ladder, lowest first: sigma 1s, sigma star 1s, sigma 2s, sigma star 2s, the two pi 2p and sigma 2p, each full; pi star 2p and sigma star 2p above are empty. Blue bonding orbitals hold 10 electrons and red antibonding orbitals 4, so the bond order is half of 10 minus 4, which is 3.",
  6.2,
  arrow([0.5, 0.2], [0.5, 5.5]),
  text([0.8, 5.85], "energy", { tone: "muted" }),
  ladder(4.2, 0.45, [
    ...CORE,
    { name: "π2p", fill: [PAIR, PAIR] },
    { name: "σ2p", fill: [PAIR] },
    { name: "π*2p", fill: ["", ""], anti: true },
    { name: "σ*2p", fill: [""], anti: true },
  ]),
  text([5.6, 3.6], "bonding: 10", { left: true, step: 1, tone: "accent" }),
  text([5.6, 2.6], "antibonding: 4", { left: true, step: 1, tone: "bad" }),
  text([5.6, 1.2], "½(10 − 4) = 3", { left: true, step: 2 }),
);
