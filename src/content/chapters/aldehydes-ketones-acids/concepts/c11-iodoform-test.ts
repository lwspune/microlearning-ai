import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c11: Concept = {
  id: "C11",
  status: "approved",
  hook: {
    prompt: t`Ethanal and propanal both give a silver mirror with Tollens' reagent. Warm each with iodine and alkali, and only one gives a yellow solid. Which one?`,
    reveal: t`Ethanal. Its $\ce{CH3}$ sits right next to the $\ce{C=O}$, and it comes off as yellow **iodoform**, $\ce{CHI3}$.`,
  },
  explanation: {
    intuition: [
      t`A **methyl ketone** has a $\ce{CH3}$ joined straight to its $\ce{C=O}$: $\ce{CH3-CO-R}$.`,
      t`A halogen and alkali replace the three H of this $\ce{CH3}$ by halogen.`,
      t`The alkali then cuts that carbon off as a **haloform**: $\ce{CHCl3}$, $\ce{CHBr3}$ or $\ce{CHI3}$.`,
      t`$\ce{CHI3}$, **iodoform**, is a yellow solid that is easy to see. So iodine gives a test.`,
    ],
    figure: F.haloformIdea,
    formal: [
      {
        title: "The haloform reaction",
        figure: F.haloformReaction,
        points: [
          t`A halogen in $\ce{NaOH}$ makes sodium hypohalite, $\ce{NaOX}$, the reagent.`,
          t`$\ce{CH3COR + 3NaOX}$ $\ce{-> CHX3 + RCOONa + 2NaOH}$`,
          t`The salt has one carbon fewer than the ketone. Dilute acid turns it into $\ce{RCOOH}$.`,
          t`A $\ce{C=C}$ bond elsewhere in the molecule is not touched.`,
        ],
      },
      {
        title: "Which compounds give iodoform",
        figure: F.haloformWho,
        points: [
          t`All methyl ketones do, such as propanone, butanone and acetophenone.`,
          t`Ethanal is the only aldehyde that does.`,
          t`Alcohols with $\ce{CH3-CH(OH)-}$ do too: ethanol, propan-2-ol. The reagent first oxidises them to $\ce{CH3CO-}$.`,
          t`Methanol, propan-1-ol, propanal and pentan-3-one do not.`,
        ],
      },
      {
        title: "Telling pairs apart",
        figure: F.haloformPairs,
        points: [
          t`Ethanol gives the yellow solid; methanol does not.`,
          t`Pentan-2-one gives it; pentan-3-one does not.`,
          t`Acetophenone gives it; benzaldehyde does not.`,
        ],
      },
    ],
    worked: {
      figure: F.haloformWorked,
      prompt: t`A compound of molar mass 86 has 69.77% C, 11.63% H and the rest O. It gives the iodoform test but no silver mirror. Strong oxidation gives ethanoic and propanoic acids. What is it?`,
      steps: [
        t`Moles in 100 g: C $5.81$, H $11.63$, O $1.16$. The ratio is $5 : 10 : 1$, so it is $\ce{C5H10O}$.`,
        t`No silver mirror: it is a ketone, not an aldehyde.`,
        t`It gives iodoform, so it has $\ce{CH3CO-}$, which leaves three carbons for the other side.`,
        t`Cutting beside the $\ce{C=O}$ of $\ce{CH3CO-CH2CH2CH3}$ gives acids of 2 and 3 carbons, as found.`,
      ],
      answer: t`Pentan-2-one, $\ce{CH3COCH2CH2CH3}$`,
    },
    visualSpec: t`Pick a molecule, light up its $\ce{CH3CO-}$ or $\ce{CH3CH(OH)-}$ group if it has one, and watch the tube turn yellow or stay clear.`,
  },
  misconceptions: [
    {
      id: "C11-M1",
      mistake: "Thinks any alcohol gives the test.",
      remediation: t`Propan-1-ol is $\ce{CH3CH2CH2OH}$. It has no $\ce{CH3-CH(OH)-}$ group.`,
      fallback: { kind: "none" },
    },
    {
      id: "C11-M2",
      mistake: "Thinks any aldehyde gives the test.",
      remediation: t`Only ethanal among the aldehydes has $\ce{CH3}$ next to $\ce{C=O}$. Propanal has $\ce{C2H5}$ there.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C11-M3",
      mistake: "Thinks any ketone gives the test.",
      remediation: t`Pentan-3-one has $\ce{C2H5}$ on both sides of $\ce{C=O}$, so it is not a methyl ketone.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C11-M4",
      mistake: "Keeps all three carbons in the salt.",
      remediation: "One carbon leaves in the iodoform, so the salt has two carbons, not three.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M5",
      mistake: t`Thinks the methyl group leaves as $\ce{CH3I}$.`,
      remediation: t`All three H of the $\ce{CH3}$ are replaced by iodine before it is cut off.`,
      fallback: { kind: "none" },
    },
    {
      id: "C11-M6",
      mistake: "Thinks both methyl groups are cut off.",
      remediation: t`Only one $\ce{CH3}$ is cut off. The other stays joined to the $\ce{COONa}$ carbon.`,
      fallback: { kind: "none" },
    },
    {
      id: "C11-M7",
      mistake: "Oxidises a secondary alcohol to an aldehyde.",
      remediation: "The OH is on the middle carbon, so oxidation gives a ketone, propanone.",
      fallback: { kind: "ext", topic: "oxidation of alcohols (Alcohols, Phenols and Ethers)" },
    },
    {
      id: "C11-M8",
      mistake: "Takes the yellow solid for iodomethane.",
      remediation: t`Iodomethane is a colourless liquid. The yellow solid is iodoform, $\ce{CHI3}$.`,
      fallback: { kind: "none" },
    },
    {
      id: "C11-M9",
      mistake: "Oxidises a secondary alcohol all the way to an acid.",
      remediation: "A secondary alcohol stops at the ketone. An acid with the same carbons needs a primary alcohol.",
      fallback: { kind: "ext", topic: "oxidation of alcohols (Alcohols, Phenols and Ethers)" },
    },
    {
      id: "C11-M10",
      mistake: "Uses a reaction that every alcohol gives.",
      remediation: "Both alcohols give hydrogen with sodium, so this shows no difference.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M11",
      mistake: "Uses a test for aldehydes.",
      remediation: "Neither alcohol gives a silver mirror. That test finds aldehydes.",
      fallback: { kind: "concept", id: "C06" },
    },
    {
      id: "C11-M12",
      mistake: "Uses a test for acids.",
      remediation: t`$\ce{NaHCO3}$ gives $\ce{CO2}$ with carboxylic acids, not with alcohols.`,
      fallback: { kind: "none" },
    },
    {
      id: "C11-M13",
      mistake: "Forgets that a carbon leaves as iodoform.",
      remediation: "The acid has one carbon fewer than the ketone: three, not four.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M14",
      mistake: t`Cuts off the $\ce{C2H5}$ group instead of the $\ce{CH3}$.`,
      remediation: t`The $\ce{CH3}$ next to $\ce{C=O}$ is cut off. The $\ce{C2H5}$ stays with the acid.`,
      fallback: { kind: "none" },
    },
    {
      id: "C11-M15",
      mistake: "Thinks the group cut off becomes the acid.",
      remediation: t`The carbon cut off becomes $\ce{CHI3}$. The acid comes from the rest of the molecule.`,
      fallback: { kind: "none" },
    },
    {
      id: "C11-M16",
      mistake: "Leaves out ethanol.",
      remediation: t`Ethanol counts too: the reagent oxidises it to ethanal, which has $\ce{CH3CO-}$.`,
      fallback: { kind: "none" },
    },
    {
      id: "C11-M17",
      mistake: "Counts only the ketones.",
      remediation: t`Ethanal and ethanol also give it. Look for $\ce{CH3CO-}$ or $\ce{CH3CH(OH)-}$, not for the word ketone.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C11-M18",
      mistake: "Counts benzaldehyde as well.",
      remediation: t`Benzaldehyde has a ring and an H on its $\ce{C=O}$, no $\ce{CH3}$.`,
      fallback: { kind: "concept", id: "C01" },
    },
  ],
  items: [
    {
      id: "C11-Q1",
      source: { kind: "pyqvault-practice", ref: "up-board-12/aldehydes-ketones-and-carboxylic-acids/2026 4ffebe5e" },
      stem: t`Which of these gives a yellow precipitate with iodine and $\ce{NaOH}$?`,
      verify: { kind: "value", inputs: {  }, params: { q: "which" } },
      options: [
        { key: "A", text: t`Propan-2-ol`, correct: true, value: "propan_2_ol" },
        { key: "B", text: t`Propan-1-ol`, correct: false, misconceptionId: "C11-M1", value: "propan_1_ol" },
        { key: "C", text: t`Propanal`, correct: false, misconceptionId: "C11-M2", value: "propanal" },
        { key: "D", text: t`Pentan-3-one`, correct: false, misconceptionId: "C11-M3", value: "pentan_3_one" },
      ],
      solution: {
        steps: [
          t`Look for $\ce{CH3-CO-}$ or $\ce{CH3-CH(OH)-}$.`,
          t`Propan-2-ol is $\ce{CH3-CH(OH)-CH3}$. It is oxidised to propanone, which gives $\ce{CHI3}$.`,
        ],
      },
    },
    {
      id: "C11-Q2",
      source: { kind: "pyqvault-practice", ref: "up-board-12/aldehydes-ketones-and-carboxylic-acids/2025 aab45c64" },
      stem: t`Propanone is heated with iodine and $\ce{NaOH}$. What are the products?`,
      verify: { kind: "value", inputs: {  }, params: { q: "propanone" } },
      options: [
        { key: "A", text: t`$\ce{CH3I}$ and $\ce{CH3COONa}$`, correct: false, misconceptionId: "C11-M5", value: "iodomethane" },
        { key: "B", text: t`$\ce{CHI3}$ and $\ce{HCOONa}$`, correct: false, misconceptionId: "C11-M6", value: "formate" },
        { key: "C", text: t`$\ce{CHI3}$ and $\ce{CH3COONa}$`, correct: true, value: "ethanoate" },
        { key: "D", text: t`$\ce{CHI3}$ and $\ce{C2H5COONa}$`, correct: false, misconceptionId: "C11-M4", value: "propanoate" },
      ],
      solution: {
        steps: [
          t`One $\ce{CH3}$ of $\ce{CH3COCH3}$ becomes $\ce{CI3}$, then leaves as $\ce{CHI3}$.`,
          t`The rest, $\ce{CH3CO-}$, becomes the salt $\ce{CH3COONa}$.`,
        ],
      },
    },
    {
      id: "C11-Q3",
      source: { kind: "pyqvault-practice", ref: "up-board-12/aldehydes-ketones-and-carboxylic-acids/2025 bca0a945" },
      stem: t`Propan-2-ol is oxidised by acidified $\ce{K2Cr2O7}$ to C. C is heated with iodine and $\ce{NaOH}$ to give a yellow solid D. C and D are`,
      verify: { kind: "value", inputs: {  }, params: { q: "chain" } },
      options: [
        { key: "A", text: t`propanal and iodoform`, correct: false, misconceptionId: "C11-M7", value: "aldehyde_iodoform" },
        { key: "B", text: t`propanone and iodomethane`, correct: false, misconceptionId: "C11-M8", value: "ketone_iodomethane" },
        { key: "C", text: t`propanoic acid and iodoform`, correct: false, misconceptionId: "C11-M9", value: "acid_iodoform" },
        { key: "D", text: t`propanone and iodoform`, correct: true, value: "ketone_iodoform" },
      ],
      solution: {
        steps: [
          t`A secondary alcohol is oxidised to a ketone: C is propanone, $\ce{CH3COCH3}$.`,
          t`Propanone is a methyl ketone, so it gives yellow $\ce{CHI3}$: D is iodoform.`,
        ],
      },
    },
    {
      id: "C11-Q4",
      source: { kind: "authored" },
      stem: t`Which reagent tells ethanol from methanol?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ethanol_methanol" } },
      options: [
        { key: "A", text: t`Tollens' reagent`, correct: false, misconceptionId: "C11-M11", value: "tollens" },
        { key: "B", text: t`$\ce{NaHCO3}$ solution`, correct: false, misconceptionId: "C11-M12", value: "bicarbonate" },
        { key: "C", text: t`iodine and $\ce{NaOH}$`, correct: true, value: "iodine_alkali" },
        { key: "D", text: t`sodium metal`, correct: false, misconceptionId: "C11-M10", value: "sodium" },
      ],
      solution: {
        steps: [
          t`Ethanol has the $\ce{CH3-CH(OH)-}$ group; methanol, $\ce{CH3OH}$, does not.`,
          t`So only ethanol gives yellow iodoform with iodine and $\ce{NaOH}$.`,
        ],
      },
    },
    {
      id: "C11-Q5",
      source: { kind: "authored" },
      stem: t`Butanone, $\ce{CH3COCH2CH3}$, is warmed with iodine and $\ce{NaOH}$, and the solution is then acidified. Which acid forms?`,
      verify: { kind: "value", inputs: {  }, params: { q: "butanone" } },
      options: [
        { key: "A", text: t`butanoic acid`, correct: false, misconceptionId: "C11-M13", value: "butanoic" },
        { key: "B", text: t`ethanoic acid`, correct: false, misconceptionId: "C11-M14", value: "ethanoic" },
        { key: "C", text: t`methanoic acid`, correct: false, misconceptionId: "C11-M15", value: "methanoic" },
        { key: "D", text: t`propanoic acid`, correct: true, value: "propanoic" },
      ],
      solution: {
        steps: [
          t`The $\ce{CH3}$ next to $\ce{C=O}$ leaves as $\ce{CHI3}$.`,
          t`What is left is $\ce{CH3CH2COONa}$, and acid turns it into $\ce{CH3CH2COOH}$, propanoic acid.`,
        ],
      },
    },
    {
      id: "C11-Q6",
      source: { kind: "authored" },
      stem: t`How many of these give the iodoform test: ethanal, ethanol, propanone, methanol, benzaldehyde, acetophenone?`,
      verify: { kind: "value", inputs: {  }, params: { q: "count" } },
      options: [
        { key: "A", text: t`$5$`, correct: false, misconceptionId: "C11-M18", value: "5" },
        { key: "B", text: t`$4$`, correct: true, value: "4" },
        { key: "C", text: t`$3$`, correct: false, misconceptionId: "C11-M16", value: "3" },
        { key: "D", text: t`$2$`, correct: false, misconceptionId: "C11-M17", value: "2" },
      ],
      solution: {
        steps: [
          t`Ethanal, propanone and acetophenone have $\ce{CH3CO-}$, and ethanol has $\ce{CH3CH(OH)-}$.`,
          t`Methanol and benzaldehyde have neither. So the count is $4$.`,
        ],
      },
    },
  ],
};
