import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c09: Concept = {
  id: "C09",
  status: "approved",
  hook: {
    prompt: t`Yeast turns grape sugar into alcohol, yet left alone it never makes a wine that is half alcohol. What stops it?`,
    reveal: t`The alcohol itself. Above about 14% it stops **zymase**, the yeast enzyme that makes it.`,
  },
  explanation: {
    intuition: [
      t`Two alcohols are made in very large amounts: methanol and ethanol.`,
      t`**Methanol** is made from carbon monoxide and hydrogen.`,
      t`**Ethanol** is made from sugar by yeast, which is **fermentation**, or from ethene and water.`,
      t`The **Lucas test** shows whether an alcohol is primary, secondary or tertiary.`,
    ],
    figure: F.bulkIdea,
    formal: [
      {
        title: "Methanol from water gas",
        figure: F.methanolMade,
        points: [
          t`Methanol was once made by heating wood without air, so it is called **wood spirit**.`,
          t`**Water gas** is a mixture of $\ce{CO}$ and $\ce{H2}$. More $\ce{H2}$ is added to it.`,
          t`$\ce{CO + 2H2 -> CH3OH}$ over a $\ce{ZnO-Cr2O3}$ catalyst, at 200–300 atm and 573–673 K.`,
          t`Methanol is poisonous: a little can blind, more can kill.`,
          t`It is a solvent for paints and is used to make formaldehyde.`,
        ],
      },
      {
        title: "Ethanol by fermentation",
        figure: F.fermentation,
        points: [
          t`**Invertase** in yeast splits sucrose: $\ce{C12H22O11 + H2O}$ $\ce{-> 2C6H12O6}$, glucose and fructose.`,
          t`**Zymase** in yeast turns these into ethanol: $\ce{C6H12O6}$ $\ce{-> 2C2H5OH + 2CO2}$.`,
          t`Air is kept out, or oxygen turns the ethanol into ethanoic acid.`,
          t`Zymase stops working above about 14% alcohol.`,
          t`**Denatured** alcohol has copper sulphate and pyridine added, so that nobody drinks it.`,
        ],
      },
      {
        title: "The Lucas test",
        figure: F.lucasTubes,
        points: [
          t`**Lucas reagent** is conc. $\ce{HCl}$ with anhydrous $\ce{ZnCl2}$.`,
          t`It turns $\ce{ROH}$ into $\ce{RCl}$, which does not dissolve, so the liquid turns cloudy.`,
          t`Tertiary alcohols turn cloudy at once.`,
          t`Secondary ones take about five minutes.`,
          t`Primary ones stay clear at room temperature.`,
        ],
      },
    ],
    worked: {
      figure: F.fermentWorked,
      prompt: t`What mass of ethanol does 90 g of glucose give when all of it ferments? (C = 12, H = 1, O = 16)`,
      steps: [
        t`$\ce{C6H12O6}$ has molar mass 180, so 90 g is $0.5$ mol.`,
        t`$\ce{C6H12O6 -> 2C2H5OH + 2CO2}$: each mole gives 2 mol of ethanol.`,
        t`So $1$ mol of ethanol forms, of molar mass 46.`,
      ],
      answer: t`46 g`,
    },
    visualSpec: t`Add Lucas reagent to three tubes and time how long each takes to turn cloudy.`,
  },
  misconceptions: [
    {
      id: "C09-M1",
      mistake: "Mixes it up with the Clemmensen reagent.",
      remediation: t`Zinc amalgam with $\ce{HCl}$ reduces $\ce{C=O}$. Lucas reagent has zinc chloride.`,
      fallback: { kind: "none" },
    },
    {
      id: "C09-M2",
      mistake: "Mixes it up with Tollens' reagent.",
      remediation: "Tollens' reagent finds aldehydes. Lucas reagent sorts alcohols.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M3",
      mistake: "Takes a Friedel–Crafts catalyst for the Lucas one.",
      remediation: t`$\ce{AlCl3}$ is the Friedel–Crafts catalyst. Lucas used $\ce{ZnCl2}$.`,
      fallback: { kind: "none" },
    },
    {
      id: "C09-M4",
      mistake: "Reverses the order of the three classes.",
      remediation: "Butan-1-ol is primary, the slowest. It stays clear at room temperature.",
      fallback: { kind: "concept", id: "C06" },
    },
    {
      id: "C09-M5",
      mistake: "Takes the secondary alcohol for the fastest.",
      remediation: "Butan-2-ol is secondary and takes about five minutes.",
      fallback: { kind: "concept", id: "C06" },
    },
    {
      id: "C09-M6",
      mistake: "Takes a branched chain for a tertiary alcohol.",
      remediation: t`Look at the carbon that holds OH. Here it is $\ce{-CH2OH}$, so the alcohol is primary.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C09-M7",
      mistake: "Mixes up water gas with producer gas.",
      remediation: t`$\ce{CO}$ with $\ce{N2}$ is producer gas. It has no hydrogen to make $\ce{CH3OH}$.`,
      fallback: { kind: "none" },
    },
    {
      id: "C09-M8",
      mistake: "Goes by the word water.",
      remediation: "The name comes from how it is made: steam passed over hot coke.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M9",
      mistake: "Takes a burnt gas for a fuel gas.",
      remediation: t`Neither of these can supply the hydrogen in $\ce{CH3OH}$.`,
      fallback: { kind: "none" },
    },
    {
      id: "C09-M10",
      mistake: "Mixes up the two enzymes of yeast.",
      remediation: "Invertase works first: it splits sucrose into glucose and fructose.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M11",
      mistake: "Takes a starch enzyme for a sugar one.",
      remediation: "Diastase, from malt, breaks starch into maltose.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M12",
      mistake: "Takes the maker of glucose for its user.",
      remediation: "Maltase splits maltose into glucose. Zymase then acts on the glucose.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M13",
      mistake: "Takes one ethanol from each glucose.",
      remediation: t`Each glucose gives two: $\ce{C6H12O6 -> 2C2H5OH + 2CO2}$.`,
      fallback: { kind: "none" },
    },
    {
      id: "C09-M14",
      mistake: "Thinks all the glucose becomes ethanol.",
      remediation: t`Part of the mass leaves as $\ce{CO2}$ gas.`,
      fallback: { kind: "none" },
    },
    {
      id: "C09-M15",
      mistake: "Takes three ethanol molecules from each glucose.",
      remediation: t`Two of the six carbons leave as $\ce{CO2}$. Only four are left, enough for two ethanols.`,
      fallback: { kind: "none" },
    },
    {
      id: "C09-M16",
      mistake: "Blames air for the poison in bad liquor.",
      remediation: "Oxygen does not remove a carbon. Methanol gets in when it is mixed with the ethanol.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M17",
      mistake: "Mixes up oxidation with dehydration.",
      remediation: t`Ethene forms when conc. $\ce{H2SO4}$ takes water out. Oxygen oxidises the alcohol.`,
      fallback: { kind: "concept", id: "C06" },
    },
    {
      id: "C09-M18",
      mistake: "Thinks air reverses fermentation.",
      remediation: "Fermentation is not reversed by oxygen. The alcohol is oxidised further.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C09-Q1",
      source: { kind: "pyqvault-practice", ref: "up-board-12/alcohols-phenols-and-ethers/2024 b1dada8c" },
      stem: t`Lucas reagent is`,
      verify: { kind: "value", inputs: {  }, params: { q: "lucas" } },
      options: [
        { key: "A", text: t`$\ce{AgNO3}$ and aqueous $\ce{NH3}$`, correct: false, misconceptionId: "C09-M2", value: "tollens" },
        { key: "B", text: t`dry $\ce{HCl}$ and anhydrous $\ce{AlCl3}$`, correct: false, misconceptionId: "C09-M3", value: "friedel" },
        { key: "C", text: t`conc. $\ce{HCl}$ and anhydrous $\ce{ZnCl2}$`, correct: true, value: "hcl_zncl2" },
        { key: "D", text: t`conc. $\ce{HCl}$ and zinc amalgam`, correct: false, misconceptionId: "C09-M1", value: "clemmensen" },
      ],
      solution: {
        steps: [
          t`The reagent must swap OH for Cl, so it supplies $\ce{HCl}$.`,
          t`Anhydrous $\ce{ZnCl2}$ is the catalyst that helps the OH leave.`,
        ],
      },
    },
    {
      id: "C09-Q2",
      source: { kind: "authored" },
      stem: t`Which alcohol turns cloudy at once with Lucas reagent?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cloudy" } },
      options: [
        { key: "A", text: t`2-Methylpropan-2-ol`, correct: true, value: "tertiary" },
        { key: "B", text: t`Butan-1-ol`, correct: false, misconceptionId: "C09-M4", value: "primary" },
        { key: "C", text: t`Butan-2-ol`, correct: false, misconceptionId: "C09-M5", value: "secondary" },
        { key: "D", text: t`2-Methylpropan-1-ol`, correct: false, misconceptionId: "C09-M6", value: "branched_primary" },
      ],
      solution: {
        steps: [
          t`Tertiary alcohols react at once.`,
          t`In 2-methylpropan-2-ol the carbon with OH holds three $\ce{CH3}$ groups, so it is tertiary.`,
        ],
      },
    },
    {
      id: "C09-Q3",
      source: { kind: "pyqvault-practice", ref: "up-board-12/alcohols-phenols-and-ethers/2024 5f673dc2" },
      stem: t`Methanol is made in industry from water gas. Water gas is a mixture of`,
      verify: { kind: "value", inputs: {  }, params: { q: "water_gas" } },
      options: [
        { key: "A", text: t`$\ce{CO}$ and $\ce{N2}$`, correct: false, misconceptionId: "C09-M7", value: "co_n2" },
        { key: "B", text: t`$\ce{H2O}$ and $\ce{CO2}$`, correct: false, misconceptionId: "C09-M8", value: "steam_co2" },
        { key: "C", text: t`$\ce{CO2}$ and $\ce{N2}$`, correct: false, misconceptionId: "C09-M9", value: "co2_n2" },
        { key: "D", text: t`$\ce{CO}$ and $\ce{H2}$`, correct: true, value: "co_h2" },
      ],
      solution: {
        steps: [
          t`Steam over hot coke gives $\ce{C + H2O -> CO + H2}$.`,
          t`With more $\ce{H2}$ added, $\ce{CO + 2H2 -> CH3OH}$.`,
        ],
      },
    },
    {
      id: "C09-Q4",
      source: { kind: "pyqvault-practice", ref: "up-board-12/alcohols-phenols-and-ethers/2024 76068dc7" },
      stem: t`In fermentation, which enzyme turns glucose into ethanol?`,
      verify: { kind: "value", inputs: {  }, params: { q: "zymase" } },
      options: [
        { key: "A", text: t`Zymase`, correct: true, value: "zymase" },
        { key: "B", text: t`Invertase`, correct: false, misconceptionId: "C09-M10", value: "invertase" },
        { key: "C", text: t`Diastase`, correct: false, misconceptionId: "C09-M11", value: "diastase" },
        { key: "D", text: t`Maltase`, correct: false, misconceptionId: "C09-M12", value: "maltase" },
      ],
      solution: {
        steps: [
          t`Invertase splits sucrose into glucose and fructose.`,
          t`Zymase turns those into ethanol and $\ce{CO2}$.`,
        ],
      },
    },
    {
      id: "C09-Q5",
      source: { kind: "authored" },
      stem: t`All of 45 g of glucose, $\ce{C6H12O6}$, ferments. What mass of ethanol forms? (C = 12, H = 1, O = 16)`,
      verify: { kind: "value", inputs: { m: "45" }, params: { q: "mass" } },
      options: [
        { key: "A", text: t`$45\ \mathrm{g}$`, correct: false, misconceptionId: "C09-M14", value: "45" },
        { key: "B", text: t`$34.5\ \mathrm{g}$`, correct: false, misconceptionId: "C09-M15", value: "34.5000000000000" },
        { key: "C", text: t`$23\ \mathrm{g}$`, correct: true, value: "23" },
        { key: "D", text: t`$11.5\ \mathrm{g}$`, correct: false, misconceptionId: "C09-M13", value: "11.5000000000000" },
      ],
      solution: {
        steps: [
          t`$45 \div 180 = 0.25$ mol of glucose.`,
          t`It gives $2 \times 0.25 = 0.5$ mol of ethanol.`,
          t`$0.5 \times 46 = 23$ g.`,
        ],
      },
    },
    {
      id: "C09-Q6",
      source: { kind: "pyqvault-practice", ref: "up-board-12/alcohols-phenols-and-ethers/2023 55ab2e3d" },
      stem: t`Air leaks into a fermentation tank. What does its oxygen turn the ethanol into?`,
      verify: { kind: "value", inputs: {  }, params: { q: "air" } },
      options: [
        { key: "A", text: t`Glucose`, correct: false, misconceptionId: "C09-M18", value: "glucose" },
        { key: "B", text: t`Ethanoic acid`, correct: true, value: "ethanoic_acid" },
        { key: "C", text: t`Methanol`, correct: false, misconceptionId: "C09-M16", value: "methanol" },
        { key: "D", text: t`Ethene`, correct: false, misconceptionId: "C09-M17", value: "ethene" },
      ],
      solution: {
        steps: [
          t`Ethanol is a primary alcohol, so it can be oxidised to an acid.`,
          t`Oxygen turns it into ethanoic acid, which spoils the taste.`,
        ],
      },
    },
  ],
};
