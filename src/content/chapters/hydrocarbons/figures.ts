import type { FigureElement, Pt } from "../../types.ts";
import { arrow, bars, circle, fig, flow, line, table, text, type Look } from "../../../figures/draw.ts";
import { atom, bond, electron, lobe, polarPt } from "../../../figures/molecule.ts";
import { benzene, mol, rxn, zigzag } from "../../../figures/organic.ts";

/** Hydrocarbons' drawings (Balbharati Std XI Chemistry, Ch.15). */

const r3 = (v: number) => Math.round(v * 1000) / 1000;
/** Flat C=C (or two C=O halves when `split`) with four groups: left up, left down, right up, right down. */
const alkene = (c: Pt, g: string[], o: Look & { tones?: Look["tone"][] } = {}): FigureElement[] => {
  const [a, b]: Pt[] = [[r3(c[0] - 0.42), c[1]], [r3(c[0] + 0.42), c[1]]];
  return [
    ...bond([r3(a[0] + 0.13), a[1]], [r3(b[0] - 0.13), b[1]], { order: 2, step: o.step }),
    ...g.flatMap((t, i) => {
      const [p, sx, sy] = [i < 2 ? a : b, i < 2 ? -1 : 1, i % 2 ? -1 : 1];
      return [line([r3(p[0] + sx * 0.13), r3(p[1] + sy * 0.17)], [r3(p[0] + sx * 0.4), r3(p[1] + sy * 0.5)], { step: o.step }), text([r3(p[0] + sx * (0.45 + 0.09 * (t.length - 1))), r3(p[1] + sy * 0.7)], t, { step: o.step, tone: o.tones?.[i] })];
    }),
    text(a, "C", { step: o.step }), text(b, "C", { step: o.step }),
  ];
};

export const alkanesIdea = fig(
  "Alkanes come from petroleum and natural gas, or are made in the lab from alkyl halides and sodium carboxylates. Some routes keep the number of carbons, one doubles it, one loses a carbon. A straight alkane packs well and boils higher than a branched one.",
  7.2,
  flow(6.5, ["petroleum, natural gas", "alkanes"], { step: 1, tones: [undefined, "good"] }), flow(5.2, ["R–X or RCOONa", "alkane in the lab"], { step: 2, tones: [undefined, "good"] }),
  [["reduction", 2, 2], ["Wurtz", 2, 4], ["soda lime", 2, 1]].map(([n, a, b], i) => { const y = r3(3.95 - i * 0.7); return [text([1.4, y], n as string, { step: 3 }), ...Array.from({ length: a as number }, (_, k) => atom([r3(3 + k * 0.5), y], "C", 0.23, { step: 3 })), arrow([4.3, y], [5.2, y], { step: 3 }), ...Array.from({ length: b as number }, (_, k) => atom([r3(5.7 + k * 0.5), y], "C", 0.23, { step: 3, tone: "good" })), text([7.8, y], ["same", "doubled", "one lost"][i], { left: true, step: 3 })]; }).flat(),
  zigzag([1.2, 1.2], 5, { step: 4 }).els, text([2.4, 0.5], "straight: 309 K", { step: 4 }), [0, 90, 180, 270].map((d) => { const e = polarPt([7, 1.35], 0.55, d); return [line([7, 1.35], e, { step: 4, tone: "bad" }), atom(e, "C", 0.2, { step: 4, tone: "bad" })]; }).flat(), atom([7, 1.35], "C", 0.22, { step: 4, tone: "bad" }), text([7, 0.25], "branched: 283 K", { step: 4, tone: "bad" }),
);
export const fromHalides = fig("Two reactions. Bromoethane with zinc and acid gives ethane: Br is replaced by H. Two bromomethanes with sodium in dry ether join to give ethane.", 4.4, rxn(3.4, "CH₃-CH₂-Br", "Zn, HCl", "CH₃-CH₃", { step: 1, tones: [undefined, "good"] }), text([5, 2.5], "Br replaced by H: same carbons", { step: 1 }), rxn(1.4, "CH₃-Br + Br-CH₃", "2Na", "CH₃-CH₃", { step: 2, under: "dry ether", tones: [undefined, "good"] }), text([5, 0.4], "Wurtz: two halves join", { step: 2, tone: "bad" }));
export const fromCarboxylates = fig("Soda lime takes the COONa end off sodium ethanoate, leaving methane, one carbon fewer. In Kolbe's electrolysis two CH₃ groups from sodium ethanoate join at the anode as ethane.", 4.6, rxn(3.6, "CH₃-COONa", "soda lime", "CH₄", { step: 1, tones: [undefined, "good"] }), text([5, 2.7], "one carbon lost as carbonate", { step: 1, tone: "bad" }), rxn(1.5, "2CH₃-COONa", "electrolysis", "CH₃-CH₃", { step: 2, under: "at the anode", tones: [undefined, "good"] }), text([5, 0.4], "CO₂ leaves, the two CH₃ join", { step: 2, tone: "bad" }));
export const wurtzEthyl = fig("Two ethyl groups, freed of bromine by sodium, join into butane, a chain of four carbons.", 3.2, mol([2.4, 2.3], "C₂H₅-Br", { tones: { 0: "accent" } }).els, mol([5, 2.3], "Br-C₂H₅").els, text([7.4, 2.3], "+ 2Na", { left: true }), mol([5, 1.2], "CH₃-CH₂-CH₂-CH₃", { step: 1, tone: "good" }).els, text([5, 0.4], "2 + 2 = 4 carbons: butane", { step: 2 }));

export const alkaneReactionsIdea = fig(
  "Alkanes burn and swap H for halogen. Light splits Cl₂ into two radicals, each with a lone electron. Propane has two kinds of H, so it gives two products. Strong heat without air breaks a long chain into shorter ones.",
  7.4,
  text([5, 7], "unreactive, but burn and swap H for X", { step: 1 }), atom([1.3, 5.7], "Cl", 0.42, { step: 2, tone: "good" }), atom([2.1, 5.7], "Cl", 0.42, { step: 2, tone: "good" }), arrow([2.9, 5.7], [4.1, 5.7], { step: 2 }), text([3.5, 6.1], "light", { step: 2, tone: "bad" }), atom([4.9, 5.7], "Cl", 0.42, { step: 2, tone: "good" }), electron([5.45, 5.7], { step: 2, tone: "bad" }), atom([6.4, 5.7], "Cl", 0.42, { step: 2, tone: "good" }), electron([6.95, 5.7], { step: 2, tone: "bad" }), text([7.3, 5.7], "free radicals", { left: true, step: 2, tone: "bad" }),
  (() => { const m = mol([3, 3.9], "CH₃-CH₂-CH₃", { step: 3, tones: { 0: "accent", 1: "bad", 2: "accent" } }); return m.els; })(), text([5.4, 3.9], "2 kinds of H: 2 products", { left: true, step: 3 }),
  zigzag([0.8, 1.7], 7, { step: 4, dx: 0.5, dy: 0.3 }).els, arrow([4.2, 1.8], [5.7, 1.8], { step: 4 }), text([4.95, 2.2], "heat", { step: 4, tone: "bad" }), zigzag([6.1, 1.7], 4, { step: 4, dx: 0.5, dy: 0.3, tone: "good" }).els, zigzag([8.2, 1.7], 3, { step: 4, dx: 0.5, dy: 0.3, double: [0], tone: "good" }).els, text([5, 0.7], "cracking: long chain → shorter ones", { step: 4 }),
);
export const alkaneReactions = fig(
  "Four reactions. Methane and chlorine in light give chloromethane and HCl. The number of monohalogen products equals the kinds of H. Propane burns in 5 O₂ to 3 CO₂ and 4 H₂O. Heating without air gives smaller alkanes and alkenes.",
  5.8,
  rxn(5, "CH₄ + Cl₂", "light", "CH₃Cl + HCl", { step: 1 }), text([5, 4], "kinds of H = number of products", { step: 2, tone: "bad" }), rxn(2.8, "C₃H₈ + 5O₂", "burn", "3CO₂ + 4H₂O", { step: 3 }), rxn(1.3, "C₃H₈", "heat, no air", "C₂H₄ + CH₄", { step: 4, tones: [undefined, "good"] }), text([5, 0.4], "pyrolysis: smaller pieces", { step: 4 }),
);
export const propaneChloro = fig("Propane's end hydrogens, in blue, give 1-chloropropane; its middle hydrogens, in red, give 2-chloropropane.", 4.2, mol([5, 3.4], "CH₃-CH₂-CH₃", { tones: { 0: "accent", 1: "bad", 2: "accent" } }).els, text([2.4, 2.5], "end H", { step: 1, tone: "accent" }), text([7.6, 2.5], "middle H", { step: 1, tone: "bad" }), mol([2.4, 1.6], "CH₃-CH₂-CH₂-Cl", { step: 2 }).els, mol([7.6, 1.2], "CH₃-CH-CH₃", { step: 2, up: { 1: "Cl" }, hang: "bad" }).els, text([5, 0.4], "2 products", { step: 2 }));

export const alkenesIdea = fig(
  "A single bond between two carbons carrying H and X loses both and becomes a double bond. Alcoholic KOH takes HX, hot acid takes water, zinc takes two halogens.",
  6.6,
  mol([2.4, 5.2], "CH₂-CH₂", { step: 1, up: { 0: "H", 1: "X" }, hang: "bad" }).els, arrow([3.6, 5.2], [5.6, 5.2], { step: 1 }), text([4.6, 5.6], "− HX", { step: 1, tone: "bad" }), mol([7.2, 5.2], "CH₂=CH₂", { step: 1, tone: "good" }).els, text([5, 4.2], "two groups leave, a π bond forms", { step: 1 }),
  table(["", "takes away", "from"], [["alc. KOH", "HX", "alkyl halide"], ["hot acid", "H₂O", "alcohol"], ["Zn", "X₂", "dihalide"]], { top: 3.4, widths: [2.4, 3, 3.8], steps: [2, 3, 4] }),
);
export const eliminations = fig(
  "Bromoethane and alcoholic KOH give ethene. Ethanol and hot concentrated sulfuric acid give ethene. 2-Bromobutane gives mainly but-2-ene, the more substituted alkene. 1,2-Dibromoethane and zinc give ethene.",
  6.8,
  rxn(6, "C₂H₅-Br", "alc. KOH", "CH₂=CH₂", { step: 1 }), rxn(4.8, "C₂H₅-OH", "conc. H₂SO₄", "CH₂=CH₂", { step: 2, under: "hot" }), mol([2, 3.1], "CH₃-CH-CH₂-CH₃", { step: 3, down: { 1: "Br" }, hang: "bad" }).els, arrow([3.9, 3.1], [4.7, 3.1], { step: 3 }), mol([6.6, 3.4], "CH₃-CH=CH-CH₃", { step: 3, tone: "good" }).els, text([9.2, 3.4], "major", { step: 3, tone: "good" }), mol([6.6, 2.7], "CH₂=CH-CH₂-CH₃", { step: 3, tone: "muted" }).els, text([9.2, 2.7], "minor", { step: 3, tone: "muted" }), rxn(1, "Br-CH₂-CH₂-Br", "Zn", "CH₂=CH₂", { step: 4 }),
);
export const alkeneIsomers = fig("But-2-ene drawn flat as cis and trans, each double-bond carbon with two different groups. An alkene with two H on one carbon, or two CH₃ on one carbon, has no such isomers.", 6, alkene([2.4, 4.6], ["CH₃", "H", "CH₃", "H"], { step: 1, tones: ["bad", undefined, "bad", undefined] }), alkene([7.2, 4.6], ["CH₃", "H", "H", "CH₃"], { step: 1, tones: ["bad", undefined, undefined, "bad"] }), text([2.4, 3.3], "cis", { step: 1 }), text([7.2, 3.3], "trans", { step: 1 }), alkene([2.4, 1.7], ["H", "H", "R", "H"], { step: 2, tones: ["bad", "bad", undefined, undefined] }), alkene([7.2, 1.7], ["CH₃", "CH₃", "R", "H"], { step: 2, tones: ["bad", "bad", undefined, undefined] }), text([4.8, 0.4], "two equal groups on one C: no isomers", { step: 2, tone: "bad" }));
export const ethanolDehydration = fig("Ethanol with its H and OH in red. Hot sulfuric acid removes them as water, leaving ethene.", 3.4, mol([2, 1.8], "CH₂-CH₂", { up: { 0: "H", 1: "OH" }, hang: "bad" }).els, arrow([3.2, 1.8], [5.4, 1.8], { step: 1 }), text([4.3, 2.2], "− H₂O", { step: 1, tone: "bad" }), text([4.3, 1.35], "443 K", { step: 1, tone: "muted" }), mol([7.2, 1.8], "CH₂=CH₂", { step: 2, tone: "good" }).els, text([7.2, 0.9], "ethene", { step: 2 }));

export const additionIdea = fig(
  "The π bond of an alkene, a cloud above and below the σ bond, opens and each carbon takes one new group. Alkenes add H₂, halogens, HX and water. H of HX goes to the carbon with more H; with peroxide HBr adds the other way.",
  7.6,
  (() => { const [a, b]: Pt[] = [[1.5, 6.2], [2.9, 6.2]]; return [lobe(a, 90, 0.9, 0.5, { step: 1 }), lobe(a, 270, 0.9, 0.5, { step: 1 }), lobe(b, 90, 0.9, 0.5, { step: 1 }), lobe(b, 270, 0.9, 0.5, { step: 1 }), line(a, b, { step: 1 }), atom(a, "C", 0.3, { step: 1 }), atom(b, "C", 0.3, { step: 1 })]; })(), arrow([3.7, 6.2], [5.2, 6.2], { step: 1 }), text([4.45, 6.6], "+ A–B", { step: 1, tone: "bad" }), mol([6.9, 5.8], "C-C", { step: 1, up: { 0: "A", 1: "B" }, hang: "bad" }).els, text([8.7, 6.2], "π opens", { step: 1 }),
  flow(4.3, ["H₂", "Br₂", "HX", "H₂O"], { step: 2 }).filter((e) => e.kind !== "vector"), text([5, 3.5], "all four add across C=C", { step: 2 }),
  mol([2.4, 2.1], "CH₃-CH=CH₂", { step: 3 }).els, text([5, 2.4], "HBr: Br in the middle", { left: true, step: 3 }), text([5, 1.6], "peroxide: Br at the end", { left: true, step: 4, tone: "bad" }), text([5, 0.6], "Markovnikov, or the other way", { step: 4 }),
);
export const additions = fig(
  "Ethene and hydrogen over nickel give ethane. Ethene and bromine water give the dibromide and the colour goes. Propene and HBr give 2-bromopropane: H joins the carbon with more H. Propene with cold sulfuric acid then water gives propan-2-ol.",
  7,
  rxn(6.3, "CH₂=CH₂ + H₂", "Ni", "CH₃-CH₃", { step: 1 }), rxn(5.2, "CH₂=CH₂ + Br₂", "", "Br-CH₂-CH₂-Br", { step: 1, tones: [undefined, "bad"] }), text([5, 4.6], "brown colour vanishes", { step: 1, tone: "bad" }), rxn(2.9, "CH₃-CH=CH₂ + HBr", "", "CH₃-CH-CH₃", { step: 2, up: [undefined, { 1: "Br" }] }), rxn(1, "CH₃-CH=CH₂", "H₂SO₄, H₂O", "CH₃-CH-CH₃", { step: 3, up: [undefined, { 1: "OH" }] }), text([3, 2.3], "H to the C with more H", { step: 2, tone: "good" }),
);
export const peroxideEffect = fig("Propene with HBr and peroxide gives 1-bromopropane, bromine on the end carbon. 2-Methylpropene gives 1-bromo-2-methylpropane. HCl and HI show no peroxide effect.", 5.4, rxn(4.5, "CH₃-CH=CH₂ + HBr", "peroxide", "CH₃-CH₂-CH₂-Br", { step: 1, tones: [undefined, "good"] }), text([5, 3.7], "Br goes to the end carbon", { step: 1, tone: "bad" }), rxn(2.1, "CH₃-C=CH₂", "HBr, peroxide", "CH₃-CH-CH₂-Br", { step: 2, up: [{ 1: "CH₃" }, { 1: "CH₃" }] }), text([5, 0.6], "only HBr: not HCl, not HI", { step: 3, tone: "bad" }));
export const methylpropeneHCl = fig("2-Methylpropene and HCl: H joins the CH₂ end, chlorine the carbon with two methyls, giving 2-chloro-2-methylpropane.", 4, mol([2, 2], "CH₃-C=CH₂", { up: { 1: "CH₃" } }).els, text([2.75, 1.4], "H here", { step: 1, tone: "good" }), arrow([3.5, 2], [5, 2], { step: 2 }), text([4.25, 2.4], "HCl", { step: 1 }), mol([7, 2], "CH₃-C-Cl", { step: 2, up: { 1: "CH₃" }, down: { 1: "CH₃" }, tones: { 2: "bad" } }).els, text([5, 0.4], "Cl on the C with fewer H", { step: 2, tone: "bad" }));

export const oxidationIdea = fig(
  "A C=C bond. Mild oxidants leave the carbons joined and add OH to each. Strong oxidants and ozone cut the double bond. After ozone each half is a C=O compound; join the halves at their C=O carbons to find the alkene.",
  7.2,
  mol([5, 6.6], "R-CH=CH-R", { step: 1 }).els, arrow([4.2, 6.2], [2.6, 5.4], { step: 1 }), mol([2.2, 4.3], "R-CH-CH-R", { step: 1, up: { 1: "OH", 2: "OH" }, hang: "good" }).els, text([2.2, 3.6], "mild: OH added", { step: 1, tone: "good" }), arrow([5.8, 6.2], [7.2, 5.4], { step: 2 }), mol([6.4, 4.7], "R-CH=", { step: 2 }).els, mol([8.7, 4.7], "=CH-R", { step: 2 }).els, line([7.5, 5.2], [7.5, 4.2], { step: 2, tone: "bad", dashed: true }), text([7.5, 3.6], "strong, or O₃: cut", { step: 2, tone: "bad" }),
  mol([3, 2.3], "R-CH=O", { step: 3, tones: { 2: "bad" } }).els, mol([7, 2.3], "O=CH-R", { step: 3, tones: { 0: "bad" } }).els, text([5, 1.6], "ozone: two carbonyl halves", { step: 3 }), text([5, 0.6], "remove both O, join the C: the alkene", { step: 4, tone: "good" }),
);
export const oxidations = fig("Cold alkaline KMnO₄ turns ethene into ethane-1,2-diol and the pink colour goes. Hot acidic KMnO₄ splits but-2-ene into two ethanoic acids, and 2-methylpropene into acetone and CO₂.", 5.8, rxn(5, "CH₂=CH₂", "cold KMnO₄", "HO-CH₂-CH₂-OH", { step: 1, tones: [undefined, "good"] }), text([5, 4.2], "pink vanishes: Baeyer's test", { step: 1, tone: "bad" }), text([5, 3.3], "hot, acidic KMnO₄ cuts C=C", { step: 2, tone: "bad" }), rxn(2.3, "CH₃-CH=CH-CH₃", "KMnO₄", "2CH₃-COOH", { step: 3 }), rxn(1, "(CH₃)₂C=CH₂", "KMnO₄", "(CH₃)₂C=O + CO₂", { step: 3 }));
export const ozonolysis = fig("But-2-ene with ozone, then zinc and water, gives two ethanal. Working back, acetone and ethanal joined at their C=O carbons give 2-methylbut-2-ene.", 4.8, rxn(4, "CH₃-CH=CH-CH₃", "O₃, Zn/H₂O", "2CH₃-CH=O", { step: 1 }), text([5, 3.2], "each C of C=C becomes C=O", { step: 1, tone: "bad" }), text([5, 2.3], "backwards:", { step: 2 }), rxn(1.4, "(CH₃)₂C=O + O=CH-CH₃", "− O", "(CH₃)₂C=CH-CH₃", { step: 2, tones: [undefined, "good"] }), text([5, 0.5], "2-methylbut-2-ene", { step: 2 }));
export const acetoneOnly = fig("Two acetone molecules with their C=O carbons facing. Joining them by C=C gives (CH₃)₂C=C(CH₃)₂.", 3.4, mol([2.6, 2.6], "(CH₃)₂C=O", { tones: { 1: "bad" } }).els, mol([7.4, 2.6], "O=C(CH₃)₂", { tones: { 0: "bad" } }).els, text([5, 2.6], "join", { step: 1, tone: "good" }), mol([5, 1.4], "(CH₃)₂C=C(CH₃)₂", { step: 2, tone: "good" }).els, text([5, 0.5], "2,3-dimethylbut-2-ene", { step: 2 }));

export const alkynesIdea = fig(
  "Ethyne, H–C≡C–H, straight. Its end hydrogen can leave as H⁺. With Lindlar's catalyst hydrogen stops at the alkene; water gives a carbonyl compound.",
  6.4,
  mol([5, 5.6], "H-C≡C-H", { step: 1 }).els, text([5, 4.9], "triple bond: straight", { step: 1 }), text([1.6, 5.6], "acidic H", { step: 2, tone: "bad" }), arrow([2.6, 5.6], [3.3, 5.6], { step: 2, tone: "bad" }), rxn(3.4, "R-C≡C-R", "H₂, Lindlar", "R-CH=CH-R", { step: 3, tones: [undefined, "good"] }), text([5, 2.6], "stops at the alkene", { step: 3 }), rxn(1.3, "H-C≡C-H + H₂O", "HgSO₄", "CH₃-CH=O", { step: 4, tones: [undefined, "bad"] }), text([5, 0.4], "water gives a carbonyl", { step: 4 }),
);
export const alkyneAcidity = fig(
  "Bars for s character: sp carbon 50 percent, sp² 33, sp³ 25. More s holds the electrons closer, so H leaves more easily. LiNH₂ takes the H of ethyne; the acetylide then joins C₂H₅Cl, a longer chain.",
  5.8,
  bars([["C≡C, sp", 50, { step: 1, tone: "bad" }, "50% s"], ["C=C, sp²", 33, { step: 1 }, "33%"], ["C–C, sp³", 25, { step: 1 }, "25%"]], { top: 5.2, row: 0.8, left: 2.4, length: 5 }), rxn(2.4, "HC≡CH", "LiNH₂", "HC≡CLi + NH₃", { step: 2 }), rxn(1.1, "HC≡CLi + C₂H₅Cl", "", "HC≡C-C₂H₅", { step: 3, tones: [undefined, "good"] }), text([5, 0.35], "two carbons longer", { step: 3 }),
);
export const alkyneAdditions = fig("But-2-yne and hydrogen with Lindlar's catalyst give cis-but-2-ene, both new H on the same side. Ethyne and water with mercury sulfate give an enol, CH₂=CH–OH, which turns into ethanal.", 5.8, mol([2, 4.5], "CH₃-C≡C-CH₃", { step: 1 }).els, arrow([3.9, 4.5], [5.6, 4.5], { step: 1 }), text([4.75, 4.9], "H₂, Lindlar", { step: 1, tone: "muted" }), alkene([7.4, 4.5], ["CH₃", "H", "CH₃", "H"], { step: 1, tones: ["accent", "bad", "accent", "bad"] }), text([7.4, 3.2], "cis: H on the same side", { step: 1, tone: "bad" }), rxn(1.7, "HC≡CH", "H₂O, HgSO₄", "CH₂=CH-OH", { step: 2 }), text([7.3, 1.15], "enol", { step: 2, tone: "muted" }), text([5, 0.4], "enol turns into ethanal, CH₃–CHO", { step: 2, tone: "good" }));
export const propyneWater = fig("Propyne and water: OH joins the middle carbon, giving an enol, which turns into acetone.", 4, rxn(3.1, "CH₃-C≡CH", "H₂O, HgSO₄", "CH₃-C=CH₂", { step: 1, down: [undefined, { 1: "OH" }] }), text([5, 1.6], "enol → acetone", { step: 2 }), mol([5, 0.7], "CH₃-CO-CH₃", { step: 2, tone: "good" }).els);

const piRing = (c: Pt, r: number, o: Look = {}): FigureElement[] => [...Array.from({ length: 6 }, (_, i) => line(polarPt(c, r, 90 + i * 60), polarPt(c, r, 150 + i * 60), { step: o.step })), circle(c, r3(r * 0.62), { ...o, tone: o.tone ?? "bad" })];
export const benzeneIdea = fig(
  "Benzene as two Kekulé structures and as one ring with a circle for its six shared π electrons. All six C–C bonds are alike. Rings with 4n + 2 π electrons are aromatic. Sodium benzoate, phenol or ethyne give benzene.",
  7,
  benzene([1.6, 5.3], {}, { step: 1 }), text([2.9, 5.3], "↔", { step: 1 }), [0, 60, 120, 180, 240, 300].map((d, i) => { const c: Pt = [4.2, 5.3]; const p = polarPt(c, 0.75, 90 + d), q = polarPt(c, 0.75, 150 + d); return [line(p, q, { step: 1 }), ...(i % 2 ? [] : [line(polarPt(c, 0.55, 96 + d), polarPt(c, 0.55, 144 + d), { step: 1 })])]; }).flat(), text([5.5, 5.3], "=", { step: 1 }), piRing([6.8, 5.3], 0.75, { step: 1 }), text([8.7, 5.3], "6 shared π", { step: 1, tone: "bad" }),
  text([5, 3.8], "every C–C bond the same: 139 pm", { step: 2 }), text([5, 2.9], "aromatic ring: 4n + 2 π electrons", { step: 3, tone: "good" }), flow(1.7, ["benzoate", "phenol", "ethyne"], { step: 4 }).filter((e) => e.kind !== "vector"), text([5, 0.8], "each can give benzene", { step: 4 }),
);
const square = (c: Pt, o: Look): FigureElement[] => { const p = [45, 135, 225, 315].map((d) => polarPt(c, 0.65, d)); return [...p.map((q, i) => line(q, p[(i + 1) % 4], o)), line([c[0] - 0.33, r3(c[1] + 0.32)], [c[0] + 0.33, r3(c[1] + 0.32)], o), line([c[0] - 0.33, r3(c[1] - 0.32)], [c[0] + 0.33, r3(c[1] - 0.32)], o)]; };
export const aromaticity = fig(
  "Four conditions: planar, cyclic, fully conjugated, 4n + 2 π electrons. Benzene has 6: aromatic. Cyclobutadiene has 4: not. Cyclooctatetraene, tub-shaped with 8, is not.",
  6.4,
  text([5, 6], "flat ring, fully conjugated, 4n + 2 π", { step: 1, tone: "good" }), text([5, 5.3], "4n + 2: 2, 6, 10, 14 …", { step: 1 }), piRing([1.8, 3.4], 0.85, { step: 2, tone: "good" }), text([1.8, 1.9], "6 π: aromatic ✓", { step: 2, tone: "good" }), text([1.8, 1.2], "all 139 pm", { step: 2 }), square([5, 3.4], { step: 3 }), text([5, 1.9], "4 π ✗", { step: 3, tone: "bad" }),
  (() => { const p: Pt[] = [[7.3, 3.9], [7.7, 3], [8.3, 2.7], [9, 3], [9.4, 3.9], [9, 4.1], [8.3, 3.6], [7.7, 4.1]]; return p.map((q, i) => line(q, p[(i + 1) % 8], { step: 3 })); })(), text([8.3, 1.9], "8 π, not flat ✗", { step: 3, tone: "bad" }),
);
const toBenzene = (y: number, sub: string, over: string, step: number): FigureElement[] => [...benzene([2, y], { 0: sub }, { step, r: 0.55, groupTone: "bad" }), arrow([3.6, y], [6.4, y], { step }), text([5, y + 0.36], over, { step, tone: "muted" }), ...benzene([7.7, y], {}, { step, r: 0.55 })];
export const makingBenzene = fig("Three routes to benzene: sodium benzoate heated with soda lime loses COONa; phenol over hot zinc dust loses its O; three ethynes through a red-hot iron tube join into one ring.", 7, toBenzene(5.4, "COONa", "soda lime, heat", 1), toBenzene(3.2, "OH", "zinc dust, heat", 2), text([2, 1], "3 HC≡CH", { step: 3 }), arrow([3.6, 1], [6.4, 1], { step: 3 }), text([5, 1.36], "red-hot iron tube", { step: 3, tone: "muted" }), benzene([7.7, 1], {}, { step: 3, r: 0.55 }));
export const cyclopentadienyl = fig("A flat ring of five carbons with a negative charge and 6 shared π electrons, 4 times 1 plus 2: aromatic.", 3.6, Array.from({ length: 5 }, (_, i) => line(polarPt([2.4, 2], 0.95, 90 + i * 72), polarPt([2.4, 2], 0.95, 162 + i * 72))), circle([2.4, 2], 0.55, { tone: "bad" }), text([2.4, 2], "−", { tone: "bad" }), text([4.6, 2.6], "6 = 4 × 1 + 2", { left: true, step: 1 }), text([4.6, 1.8], "flat, a ring, conjugated", { left: true, step: 2 }), text([4.6, 1], "aromatic", { left: true, step: 2, tone: "good" }));

export const easIdea = fig(
  "An electrophile E⁺ is drawn to the ring's π electrons, takes the place of an H, and the ring keeps its six π electrons. A catalyst makes E⁺. A group already on the ring sends the newcomer to ortho and para, or to meta.",
  7.4,
  benzene([1.6, 5.6], { 1: "H" }, { step: 1, groupTone: "accent" }), atom([4, 6.6], "E⁺", 0.42, { step: 1, tone: "bad" }), arrow([3.5, 6.3], [2.7, 5.7], { step: 1, tone: "bad" }), arrow([4.4, 5.4], [5.9, 5.4], { step: 2 }), text([5.15, 5], "− H⁺", { step: 2 }), benzene([7.4, 5.6], { 1: "E" }, { step: 2, groupTone: "bad" }), text([7.4, 4.2], "ring survives", { step: 2, tone: "good" }), text([2.4, 4.2], "catalyst makes E⁺", { step: 3 }),
  benzene([2.4, 2.15], { 0: "G", 1: "o", 3: "p", 5: "o" }, { step: 4, tones: { 0: "accent" }, groupTone: "good" }), benzene([7.2, 2.15], { 0: "G", 2: "m", 4: "m" }, { step: 4, tones: { 0: "accent" }, groupTone: "bad" }), text([4.8, 0.25], "G decides: ortho–para, or meta", { step: 4 }),
);
export const easReactions = fig(
  "A table. Nitration: concentrated nitric and sulfuric acids put on NO₂. Chlorination: Cl₂ with FeCl₃ puts on Cl. Sulfonation: fuming sulfuric acid puts on SO₃H. Friedel–Crafts with AlCl₃: CH₃Cl puts on CH₃, CH₃COCl puts on COCH₃.",
  6.4,
  table(["reaction", "with", "puts on"], [["nitration", "HNO₃ + H₂SO₄", "NO₂"], ["chlorination", "Cl₂ + FeCl₃", "Cl"], ["sulfonation", "fuming H₂SO₄", "SO₃H"], ["alkylation", "CH₃Cl + AlCl₃", "CH₃"], ["acylation", "CH₃COCl + AlCl₃", "COCH₃"]], { top: 6, widths: [3.1, 4.2, 2.2], steps: [1, 2, 2, 3, 3], tones: [undefined, undefined, "bad"] }),
);
export const directing = fig("Left: a ring with CH₃, OH or Cl; the ortho and para places are marked, para the main one. Right: a ring with NO₂, CHO or COOH; the meta places are marked.", 5.2, benzene([2.4, 3], { 0: "CH₃", 1: "o", 3: "para", 5: "o" }, { step: 1, tones: { 0: "accent" }, groupTone: "good" }), text([2.4, 1], "also OH, Cl, C₂H₅", { step: 1 }), text([2.4, 0.4], "para usually wins", { step: 1, tone: "good" }), benzene([7.4, 3], { 0: "NO₂", 2: "meta", 4: "meta" }, { step: 2, tones: { 0: "accent" }, groupTone: "bad" }), text([7.4, 1], "also CHO, COOH", { step: 2 }));
export const tolueneNitration = fig("Toluene and p-nitrotoluene: the NO₂ sits opposite the CH₃, away from its crowding.", 4.4, benzene([2, 2.4], { 0: "CH₃" }), arrow([3.5, 2.4], [5.6, 2.4], { step: 1 }), text([4.55, 2.8], "HNO₃, H₂SO₄", { step: 1, tone: "muted" }), benzene([7.2, 2.4], { 0: "CH₃", 3: "NO₂" }, { step: 2, tones: { 3: "bad" } }), text([4.4, 0.8], "para: less crowded", { step: 2, tone: "good" }));

/** A Newman projection: front bonds from the centre, back bonds from the rim, turned by `turn` degrees. */
const newman = (c: Pt, turn: number, o: Look = {}): FigureElement[] => [
  circle(c, 0.75, o), ...[90, 210, 330].flatMap((d) => [line(polarPt(c, 0.75, d + turn), polarPt(c, 1.15, d + turn), { step: o.step, tone: "bad" }), text(polarPt(c, 1.4, d + turn), "H", { step: o.step, tone: "bad" })]), ...[90, 210, 330].flatMap((d) => [line(c, polarPt(c, 1.1, d), { step: o.step }), text(polarPt(c, 1.36, d), "H", { step: o.step })]), { kind: "point", at: c, ...(o.step && { step: o.step }) } as FigureElement,
];
export const conformationIdea = fig(
  "Ethane, two CH₃ ends joined by one bond that can turn. Seen end on: staggered, the back hydrogens in red lie between the front ones; eclipsed, they lie almost behind them.",
  7,
  mol([5, 6.3], "CH₃-CH₃", { step: 1 }).els, arrow([6.3, 6.3], [7.1, 6.3], { step: 1, tone: "bad" }), text([7.3, 6.3], "turns", { left: true, step: 1, tone: "bad" }), text([5, 5.6], "each turn: a conformation", { step: 2 }), newman([2.5, 3.4], 60, { step: 3 }), text([2.5, 1.5], "staggered: far apart", { step: 3, tone: "good" }), newman([7.5, 3.4], 20, { step: 4 }), text([7.5, 1.5], "eclipsed: lined up", { step: 4, tone: "bad" }), text([5, 0.5], "keeps changing from one to the other", { step: 5 }),
);
const sawhorse = (c: Pt, turn: number, step: number): FigureElement[] => { const b: Pt = [r3(c[0] + 1.3), r3(c[1] + 0.8)]; return [line(c, b, { step }), ...[90, 210, 330].flatMap((d) => [line(c, polarPt(c, 0.7, d), { step }), text(polarPt(c, 0.92, d), "H", { step }), line(b, polarPt(b, 0.7, d + turn), { step, tone: "bad" }), text(polarPt(b, 0.92, d + turn), "H", { step, tone: "bad" })])]; };
export const showingConformations = fig(
  "Left: a Newman projection of staggered ethane, front carbon a dot, back carbon a circle. Right: the same as a sawhorse, the C–C bond slanting away. The angle between a front and a back hydrogen is 60° when staggered, 0° when eclipsed.",
  6.2,
  newman([2.3, 3.8], 60, { step: 1 }), text([2.3, 5.8], "Newman: end on", { step: 1 }), sawhorse([6.5, 3.3], 60, 2), text([7.2, 5.8], "sawhorse: from the side", { step: 2 }), { kind: "arc", centre: [2.3, 3.8], r: 0.45, from: 30, to: 90, step: 3, tone: "good" } as FigureElement, text([2.3, 1.8], "green: 60°", { step: 3, tone: "good" }), text([5, 0.6], "60° staggered, 0° eclipsed, between: skew", { step: 4 }),
);
export const torsion = (() => {
  const x = (d: number) => r3(1.2 + (d / 360) * 7.2), y = (e: number) => r3(1.6 + e * 2.2);
  return fig(
    "Energy against angle of turning for ethane: high at 0, 120, 240 and 360 degrees, eclipsed, low at 60, 180 and 300, staggered. The hill is only about 12.5 kilojoules per mole.",
    6,
    arrow([1.2, 1.4], [8.9, 1.4], {}), arrow([1.2, 1.4], [1.2, 4.7], {}), text([2.2, 5], "energy", { tone: "muted" }), text([5, 0.4], "angle turned", { tone: "muted" }), { kind: "curve", points: Array.from({ length: 121 }, (_, i): Pt => [x(i * 3), y((1 + Math.cos((i * 9 * Math.PI) / 180)) / 2)]), step: 1 }, text([4.8, 5.5], "C–H pairs repel: torsional strain", { step: 1, tone: "bad" }), text([x(120), 4.3], "eclipsed", { step: 2, tone: "bad" }), text([x(180), 1], "60°, 180°, 300°: staggered", { step: 3, tone: "good" }), arrow([x(300), y(0)], [x(300), y(1)], { step: 4, tone: "accent" }), text([x(300), 4.2], "12.5 kJ/mol", { step: 4 }), text([8, 5], "small: keeps turning", { step: 5 }),
  );
})();
export const turnedSixty = fig("Two Newman projections. Turning the back carbon of staggered ethane by 60 degrees brings each back hydrogen right behind a front one: eclipsed.", 4.6, newman([2.2, 2.6], 60), text([2.2, 0.6], "staggered", { step: 1 }), arrow([4.1, 2.6], [5.6, 2.6], { step: 2 }), text([4.85, 3], "turn 60°", { step: 2, tone: "bad" }), newman([7.4, 2.6], 20, { step: 2 }), text([7.4, 0.6], "eclipsed: less stable", { step: 3, tone: "bad" }));
