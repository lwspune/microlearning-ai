import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c12: Concept = {
  id: "C12",
  status: "approved",
  hook: {
    prompt: t`With strong alkali, benzaldehyde gives an alcohol and an acid salt. With alcoholic KCN, two of its molecules join into one. How can one compound do both?`,
    reveal: t`The reagent decides. Alkali gives the Cannizzaro reaction; the cyanide ion gives the **benzoin condensation**.`,
  },
  explanation: {
    intuition: [
      t`Learn a **named reaction** as three things: the start, the reagent and the product.`,
      t`Three of them join aldehydes: benzoin, Perkin and Tischenko.`,
      t`Three of them take $\ce{CO2}$ out of an acid: Kolbe electrolysis, Hunsdiecker and Schmidt.`,
      t`One joins two alkyl halides: Frankland.`,
    ],
    figure: F.namedIdea,
    formal: [
      {
        title: "Aldehydes that join",
        figure: F.namedAldehydes,
        points: [
          t`**Benzoin condensation**: $\ce{2C6H5CHO}$ with alcoholic $\ce{KCN}$ gives benzoin, $\ce{C6H5CH(OH)COC6H5}$.`,
          t`**Perkin reaction**: benzaldehyde, acetic anhydride and sodium acetate, heated, give cinnamic acid, $\ce{C6H5CH=CHCOOH}$.`,
          t`**Tischenko reaction**: $\ce{2CH3CHO}$ with aluminium ethoxide gives the ester $\ce{CH3COOC2H5}$.`,
        ],
      },
      {
        title: "Acids that lose carbon dioxide",
        figure: F.namedAcids,
        points: [
          t`**Kolbe electrolysis**: a current through $\ce{RCOONa}$ solution gives $\ce{R-R}$ and $\ce{CO2}$ at the anode.`,
          t`**Hunsdiecker reaction**: $\ce{RCOOAg + Br2}$ $\ce{-> RBr + CO2 + AgBr}$, in $\ce{CCl4}$.`,
          t`**Schmidt reaction**: $\ce{RCOOH + HN3}$ $\ce{-> RNH2 + CO2 + N2}$, with conc. $\ce{H2SO4}$.`,
          t`In each, the carbon of $\ce{COOH}$ leaves, so R has one carbon fewer than the acid.`,
        ],
      },
      {
        title: "Joining alkyl halides",
        figure: F.franklandJoin,
        points: [
          t`**Frankland reaction**: $\ce{2RX + Zn}$ $\ce{-> R-R + ZnX2}$, in dry ether.`,
          t`It is like the Wurtz reaction, with zinc in place of sodium.`,
          t`Two $\ce{C2H5I}$ give butane, $\ce{C4H10}$.`,
        ],
      },
    ],
    worked: {
      figure: F.kolbeWorked,
      prompt: t`A solution of sodium propanoate, $\ce{CH3CH2COONa}$, is electrolysed. Which hydrocarbon forms at the anode?`,
      steps: [
        t`The ion $\ce{CH3CH2COO-}$ loses an electron and then $\ce{CO2}$.`,
        t`This leaves $\ce{CH3CH2}$ groups, with two carbons each.`,
        t`Two of them join: $\ce{CH3CH2-CH2CH3}$.`,
      ],
      answer: t`Butane, $\ce{C4H10}$`,
    },
    visualSpec: t`Match each name card to its reagent bottle, then watch the molecules join or the $\ce{CO2}$ float away.`,
  },
  misconceptions: [
    {
      id: "C12-M1",
      mistake: "Keeps both carbons of the acid.",
      remediation: t`The $\ce{COOH}$ carbon leaves as $\ce{CO2}$, so the amine has one carbon.`,
      fallback: { kind: "none" },
    },
    {
      id: "C12-M2",
      mistake: "Expects an amide, as with ammonia.",
      remediation: "Ammonia and heat give the amide. Hydrazoic acid goes on to an amine.",
      fallback: { kind: "concept", id: "C10" },
    },
    {
      id: "C12-M3",
      mistake: "Expects a nitrile.",
      remediation: t`A nitrile keeps the $\ce{COOH}$ carbon. In the Schmidt reaction it leaves as $\ce{CO2}$.`,
      fallback: { kind: "concept", id: "C08" },
    },
    {
      id: "C12-M4",
      mistake: "Gives the Cannizzaro products.",
      remediation: t`Those need conc. alkali. Alcoholic $\ce{KCN}$ joins two molecules instead.`,
      fallback: { kind: "concept", id: "C07" },
    },
    {
      id: "C12-M5",
      mistake: "Mixes up the benzoin and Perkin reactions.",
      remediation: "Cinnamic acid comes from acetic anhydride and sodium acetate, the Perkin reaction.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M6",
      mistake: "Thinks the cyanide oxidises the aldehyde.",
      remediation: t`$\ce{KCN}$ is not an oxidising agent here. The cyanide ion helps two molecules join.`,
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C12-M7",
      mistake: "Gives the aldol product.",
      remediation: t`The aldol needs dilute $\ce{NaOH}$. Aluminium ethoxide gives an ester.`,
      fallback: { kind: "concept", id: "C07" },
    },
    {
      id: "C12-M8",
      mistake: "Expects simple oxidation.",
      remediation: "No oxidising agent is present. One ethanal is oxidised by another, and they end up as one ester.",
      fallback: { kind: "concept", id: "C07" },
    },
    {
      id: "C12-M9",
      mistake: "Thinks the ethoxide makes an ether.",
      remediation: "An ether needs an alkyl halide with an alkoxide. Here the start is an aldehyde.",
      fallback: { kind: "ext", topic: "Williamson synthesis (Alcohols, Phenols and Ethers)" },
    },
    {
      id: "C12-M10",
      mistake: "Mixes up the Perkin and benzoin reactions.",
      remediation: t`Alcoholic $\ce{KCN}$ gives benzoin.`,
      fallback: { kind: "none" },
    },
    {
      id: "C12-M11",
      mistake: "Mixes up the Perkin reaction with a crossed aldol.",
      remediation: t`With propanone the product keeps a $\ce{C=O}$ and is a ketone, not an acid.`,
      fallback: { kind: "concept", id: "C07" },
    },
    {
      id: "C12-M12",
      mistake: "Thinks of making an ester.",
      remediation: "Those reagents make esters from acids. Benzaldehyde has no acid group.",
      fallback: { kind: "concept", id: "C10" },
    },
    {
      id: "C12-M13",
      mistake: "Keeps all three carbons.",
      remediation: t`The $\ce{COO}$ carbon leaves as $\ce{CO2}$, so two carbons remain.`,
      fallback: { kind: "none" },
    },
    {
      id: "C12-M14",
      mistake: "Mixes up Hunsdiecker with Kolbe electrolysis.",
      remediation: "Two ethyl groups join in electrolysis. With bromine, each one takes a Br.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M15",
      mistake: "Puts bromine next to the acid group.",
      remediation: "That needs bromine and red phosphorus with the free acid. The silver salt loses its acid group.",
      fallback: { kind: "concept", id: "C10" },
    },
    {
      id: "C12-M16",
      mistake: t`Joins two acid ions without losing $\ce{CO2}$.`,
      remediation: t`Each ion first loses its $\ce{COO}$ carbon as $\ce{CO2}$, so three carbons remain in each.`,
      fallback: { kind: "none" },
    },
    {
      id: "C12-M17",
      mistake: "Forgets that two groups join.",
      remediation: t`The $\ce{C3H7}$ groups join in pairs. A single three-carbon chain is what soda lime gives.`,
      fallback: { kind: "none" },
    },
    {
      id: "C12-M18",
      mistake: "Thinks the carbon count stays the same.",
      remediation: t`$\ce{CO2}$ leaves and two groups join: $2 \times 3$ carbons.`,
      fallback: { kind: "none" },
    },
    {
      id: "C12-M19",
      mistake: "Replaces the iodine by hydrogen.",
      remediation: "There is no source of hydrogen in dry ether. Two ethyl groups join instead.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M20",
      mistake: "Expects elimination.",
      remediation: t`Losing HI needs alcoholic $\ce{KOH}$. Zinc takes the iodine, and the ethyl groups join.`,
      fallback: { kind: "ext", topic: "elimination (Halogen Derivatives)" },
    },
    {
      id: "C12-M21",
      mistake: "Adds only one carbon.",
      remediation: "Two equal groups of two carbons join, so the chain has four.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C12-Q1",
      source: { kind: "pyqvault-practice", ref: "up-board-12/amines/2025 4904f80d" },
      stem: t`Acetic acid reacts with hydrazoic acid, $\ce{HN3}$, in conc. $\ce{H2SO4}$. The organic product is`,
      verify: { kind: "value", inputs: {  }, params: { q: "schmidt" } },
      options: [
        { key: "A", text: t`$\ce{CH3CH2NH2}$`, correct: false, misconceptionId: "C12-M1", value: "ethylamine" },
        { key: "B", text: t`$\ce{CH3CONH2}$`, correct: false, misconceptionId: "C12-M2", value: "acetamide" },
        { key: "C", text: t`$\ce{CH3CN}$`, correct: false, misconceptionId: "C12-M3", value: "nitrile" },
        { key: "D", text: t`$\ce{CH3NH2}$`, correct: true, value: "methylamine" },
      ],
      solution: {
        steps: [
          t`This is the Schmidt reaction: $\ce{RCOOH + HN3}$ $\ce{-> RNH2 + CO2 + N2}$.`,
          t`With $\ce{R = CH3}$ the amine is methylamine, $\ce{CH3NH2}$.`,
        ],
      },
    },
    {
      id: "C12-Q2",
      source: { kind: "pyqvault-practice", ref: "up-board-12/aldehydes-ketones-and-carboxylic-acids/2024 033ff69f" },
      stem: t`Benzaldehyde is heated with alcoholic $\ce{KCN}$. The product is`,
      verify: { kind: "value", inputs: {  }, params: { q: "benzoin" } },
      options: [
        { key: "A", text: t`benzoic acid`, correct: false, misconceptionId: "C12-M6", value: "benzoic" },
        { key: "B", text: t`benzoin`, correct: true, value: "benzoin" },
        { key: "C", text: t`benzyl alcohol and potassium benzoate`, correct: false, misconceptionId: "C12-M4", value: "cannizzaro" },
        { key: "D", text: t`cinnamic acid`, correct: false, misconceptionId: "C12-M5", value: "cinnamic" },
      ],
      solution: {
        steps: [
          t`The cyanide ion makes two $\ce{C6H5CHO}$ molecules join by a C–C bond.`,
          t`The product is $\ce{C6H5CH(OH)COC6H5}$, benzoin.`,
        ],
      },
    },
    {
      id: "C12-Q3",
      source: { kind: "pyqvault-practice", ref: "up-board-12/aldehydes-ketones-and-carboxylic-acids/2025 64a71787" },
      stem: t`Ethanal is treated with aluminium ethoxide. The product is`,
      verify: { kind: "value", inputs: {  }, params: { q: "tischenko" } },
      options: [
        { key: "A", text: t`ethoxyethane`, correct: false, misconceptionId: "C12-M9", value: "ether" },
        { key: "B", text: t`ethyl ethanoate`, correct: true, value: "ethyl_ethanoate" },
        { key: "C", text: t`3-hydroxybutanal`, correct: false, misconceptionId: "C12-M7", value: "aldol" },
        { key: "D", text: t`ethanoic acid`, correct: false, misconceptionId: "C12-M8", value: "acid" },
      ],
      solution: {
        steps: [
          t`This is the Tischenko reaction: two aldehyde molecules give one ester.`,
          t`$\ce{2CH3CHO -> CH3COOC2H5}$: ethyl ethanoate.`,
        ],
      },
    },
    {
      id: "C12-Q4",
      source: { kind: "pyqvault-practice", ref: "up-board-12/aldehydes-ketones-and-carboxylic-acids/2024 0aba10cd" },
      stem: t`Which reagents turn benzaldehyde into cinnamic acid on heating?`,
      verify: { kind: "value", inputs: {  }, params: { q: "perkin" } },
      options: [
        { key: "A", text: t`ethanol and conc. $\ce{H2SO4}$`, correct: false, misconceptionId: "C12-M12", value: "ester" },
        { key: "B", text: t`acetic anhydride and sodium acetate`, correct: true, value: "anhydride" },
        { key: "C", text: t`alcohol and potassium cyanide`, correct: false, misconceptionId: "C12-M10", value: "cyanide" },
        { key: "D", text: t`propanone and dilute $\ce{NaOH}$`, correct: false, misconceptionId: "C12-M11", value: "propanone" },
      ],
      solution: {
        steps: [
          t`Cinnamic acid, $\ce{C6H5CH=CHCOOH}$, has two more carbons than benzaldehyde.`,
          t`They come from acetic anhydride, with sodium acetate as the base: the Perkin reaction.`,
        ],
      },
    },
    {
      id: "C12-Q5",
      source: { kind: "pyqvault-practice", ref: "up-board-12/haloalkanes-and-haloarenes/2025 95d4b8f5" },
      stem: t`Silver propanoate, $\ce{CH3CH2COOAg}$, is heated with bromine in $\ce{CCl4}$. The organic product is`,
      verify: { kind: "value", inputs: {  }, params: { q: "hunsdiecker" } },
      options: [
        { key: "A", text: t`butane`, correct: false, misconceptionId: "C12-M14", value: "butane" },
        { key: "B", text: t`2-bromopropanoic acid`, correct: false, misconceptionId: "C12-M15", value: "alpha_bromo" },
        { key: "C", text: t`bromoethane`, correct: true, value: "bromoethane" },
        { key: "D", text: t`1-bromopropane`, correct: false, misconceptionId: "C12-M13", value: "bromopropane" },
      ],
      solution: {
        steps: [
          t`This is the Hunsdiecker reaction: $\ce{RCOOAg + Br2}$ $\ce{-> RBr + CO2 + AgBr}$.`,
          t`With $\ce{R = CH3CH2}$ the product is $\ce{CH3CH2Br}$, bromoethane.`,
        ],
      },
    },
    {
      id: "C12-Q6",
      source: { kind: "pyqvault-practice", ref: "up-board-12/aldehydes-ketones-and-carboxylic-acids/2026 3c694298" },
      stem: t`Sodium butanoate, $\ce{C3H7COONa}$, is electrolysed in water. How many carbon atoms are in the hydrocarbon formed at the anode?`,
      verify: { kind: "value", inputs: { n: "4" }, params: { q: "kolbe" } },
      options: [
        { key: "A", text: t`$8$`, correct: false, misconceptionId: "C12-M16", value: "8" },
        { key: "B", text: t`$3$`, correct: false, misconceptionId: "C12-M17", value: "3" },
        { key: "C", text: t`$4$`, correct: false, misconceptionId: "C12-M18", value: "4" },
        { key: "D", text: t`$6$`, correct: true, value: "6" },
      ],
      solution: {
        steps: [
          t`Each butanoate ion loses $\ce{CO2}$ and leaves $\ce{C3H7}$.`,
          t`Two of them join: $\ce{C6H14}$, with $2 \times 3 = 6$ carbons.`,
        ],
      },
    },
    {
      id: "C12-Q7",
      source: { kind: "pyqvault-practice", ref: "up-board-12/haloalkanes-and-haloarenes/2025 0d5c55b5" },
      stem: t`Iodoethane is heated with zinc in dry ether. The hydrocarbon formed is`,
      verify: { kind: "value", inputs: {  }, params: { q: "frankland" } },
      options: [
        { key: "A", text: t`butane`, correct: true, value: "butane" },
        { key: "B", text: t`ethane`, correct: false, misconceptionId: "C12-M19", value: "ethane" },
        { key: "C", text: t`ethene`, correct: false, misconceptionId: "C12-M20", value: "ethene" },
        { key: "D", text: t`propane`, correct: false, misconceptionId: "C12-M21", value: "propane" },
      ],
      solution: {
        steps: [
          t`This is the Frankland reaction: $\ce{2RX + Zn}$ $\ce{-> R-R + ZnX2}$.`,
          t`Two $\ce{C2H5}$ groups join: $\ce{C4H10}$, butane.`,
        ],
      },
    },
  ],
};
