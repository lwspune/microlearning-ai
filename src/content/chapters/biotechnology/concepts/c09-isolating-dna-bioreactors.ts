import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c09: Concept = {
  id: "C09",
  status: "approved",
  hook: {
    prompt: t`DNA is invisible in a gel. How do scientists see where it went?`,
    reveal: t`They stain it with ethidium bromide; under UV light the DNA bands glow bright orange.`,
  },
  explanation: {
    intuition: [
      t`Before cutting DNA, you must get it pure, out of the cell.`,
      t`After cutting, you sort the pieces by size to find the one you want.`,
      t`To sell the product, you grow the host in huge vessels and purify what it makes.`,
    ],
    figure: F.processIdea,
    formal: [
      {
        title: "Isolating DNA",
        points: [
          t`Break the cell wall with an enzyme: **lysozyme** (bacteria), **cellulase** (plants), **chitinase** (fungi).`,
          t`Remove RNA with **ribonuclease** and proteins with **protease**.`,
          t`Add **chilled ethanol**: pure DNA comes out as fine threads.`,
        ],
        figure: F.isolateDna,
      },
      {
        title: "Gel electrophoresis",
        points: [
          t`DNA is negatively charged, so it moves towards the **anode** (positive end).`,
          t`The gel is **agarose**, a natural polymer from seaweeds, which acts as a sieve.`,
          t`**Smaller** fragments move **farther**.`,
          t`Stained with **ethidium bromide**, the bands glow orange under UV light.`,
          t`The wanted band is cut out and the DNA extracted: **elution**.`,
        ],
        figure: F.gelElectrophoresis,
      },
      {
        title: "Bioreactors",
        points: [
          t`Large vessels, 100 to 1000 litres, grow the host in large volumes.`,
          t`They keep the best temperature, pH, substrate, salts, vitamins and oxygen.`,
          t`The commonest is the **stirred-tank** bioreactor: cylindrical, with a curved base.`,
          t`A stirrer mixes it and spreads oxygen; sterile air can also be bubbled in (sparged).`,
          t`In **continuous culture**, used medium drains out as fresh medium goes in.`,
        ],
        figure: F.bioreactor,
      },
      {
        title: "Downstream processing",
        points: [
          t`The product is **separated** and **purified**.`,
          t`It is **formulated** with preservatives.`,
          t`Drugs go through clinical trials and strict quality control.`,
        ],
        figure: F.downstream,
      },
    ],
    worked: {
      prompt: t`DNA is to be isolated from a bacterium and from a plant leaf. Which enzyme opens each cell?`,
      steps: [
        t`Bacterial walls are broken by lysozyme.`,
        t`Plant cell walls are cellulose, broken by cellulase.`,
      ],
      answer: t`Lysozyme for the bacterium, cellulase for the leaf`,
      figure: F.wallEnzymes,
    },
    visualSpec: t`A gel with wells at the cathode end, fragments sliding towards the anode, the small ones farthest.`,
  },
  misconceptions: [
    {
      id: "C09-M1",
      mistake: "Thinks fungal cell walls are made of cellulose.",
      remediation: "Fungal walls are chitin, so chitinase opens them; cellulase is for plant cells.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M2",
      mistake: "Uses the bacterial enzyme for every cell.",
      remediation: "Lysozyme suits bacteria; fungi need chitinase and plants cellulase.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M3",
      mistake: "Confuses removing RNA with breaking the cell.",
      remediation: "Ribonuclease removes RNA after the cell is open; chitinase breaks a fungal wall.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M4",
      mistake: "Confuses the stain with the precipitant.",
      remediation: "Ethidium bromide stains DNA in a gel; chilled ethanol makes DNA come out of solution.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M5",
      mistake: "Confuses removing protein with precipitating DNA.",
      remediation: "Protease removes proteins; chilled ethanol then precipitates the DNA.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M6",
      mistake: "Confuses the gel with the precipitant.",
      remediation: "Agarose is the gel for electrophoresis; chilled ethanol precipitates DNA.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M7",
      mistake: "Thinks DNA is positively charged.",
      remediation: "DNA's phosphates make it negative, so it moves to the anode.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M8",
      mistake: "Thinks larger fragments move farther.",
      remediation: "The gel is a sieve: small fragments slip through fastest and go farthest.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M9",
      mistake: "Gets both the charge and the sieve backwards.",
      remediation: "DNA is negative, so it moves to the anode, and smaller fragments go farthest.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M10",
      mistake: "Thinks lab flasks make products at scale.",
      remediation: "Small flasks give too little product; large stirred-tank bioreactors are used.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M11",
      mistake: "Confuses a bioreactor with the electrophoresis apparatus.",
      remediation: "A gel tank separates DNA fragments; bioreactors grow cells.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M12",
      mistake: "Confuses a bioreactor with a PCR machine.",
      remediation: "A thermal cycler copies DNA in tubes; bioreactors grow living cells in large volumes.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M13",
      mistake: "Thinks downstream processing is growing the cells.",
      remediation: "Growing the host comes first; downstream processing separates, purifies and formulates the product after.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M14",
      mistake: "Thinks downstream processing is cutting DNA.",
      remediation: "Cutting DNA is an early step; downstream processing handles the finished product.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C09-M15",
      mistake: "Thinks downstream processing is inserting the gene.",
      remediation: "Inserting the gene is an early step; downstream processing handles the finished product.",
      fallback: { kind: "concept", id: "C02" },
    },
  ],
  items: [
    {
      id: "C09-Q1",
      source: { kind: "authored" },
      stem: t`To release DNA from fungal cells, the cell wall is broken with`,
      verify: { kind: "value", inputs: {  }, params: { q: "fungus" } },
      options: [
        { key: "A", text: t`lysozyme`, correct: false, misconceptionId: "C09-M2", value: "lysozyme" },
        { key: "B", text: t`ribonuclease`, correct: false, misconceptionId: "C09-M3", value: "ribonuclease" },
        { key: "C", text: t`chitinase`, correct: true, value: "chitinase" },
        { key: "D", text: t`cellulase`, correct: false, misconceptionId: "C09-M1", value: "cellulase" },
      ],
      solution: {
        steps: [
          t`Fungal cell walls contain chitin.`,
          t`Chitinase breaks them open.`,
        ],
      },
    },
    {
      id: "C09-Q2",
      source: { kind: "authored" },
      stem: t`After RNA and proteins are removed, the purified DNA comes out as fine threads when you add`,
      verify: { kind: "value", inputs: {  }, params: { q: "precipitate" } },
      options: [
        { key: "A", text: t`chilled ethanol`, correct: true, value: "chilled_ethanol" },
        { key: "B", text: t`ethidium bromide`, correct: false, misconceptionId: "C09-M4", value: "ethidium_bromide" },
        { key: "C", text: t`protease`, correct: false, misconceptionId: "C09-M5", value: "protease" },
        { key: "D", text: t`agarose`, correct: false, misconceptionId: "C09-M6", value: "agarose" },
      ],
      solution: {
        steps: [
          t`Chilled ethanol makes DNA insoluble.`,
          t`It comes out as fine threads that can be spooled.`,
        ],
      },
    },
    {
      id: "C09-Q3",
      source: { kind: "authored" },
      stem: t`In agarose gel electrophoresis, DNA fragments move`,
      verify: { kind: "value", inputs: {  }, params: { q: "gel" } },
      options: [
        { key: "A", text: t`towards the cathode, the smaller ones farthest`, correct: false, misconceptionId: "C09-M7", value: "cathode_farthest" },
        { key: "B", text: t`towards the anode, the larger ones farthest`, correct: false, misconceptionId: "C09-M8", value: "anode_least" },
        { key: "C", text: t`towards the cathode, the larger ones farthest`, correct: false, misconceptionId: "C09-M9", value: "cathode_least" },
        { key: "D", text: t`towards the anode, the smaller ones farthest`, correct: true, value: "anode_farthest" },
      ],
      solution: {
        steps: [
          t`DNA is negative, so it moves to the anode.`,
          t`Agarose sieves it: the smaller fragments go farthest.`,
        ],
      },
    },
    {
      id: "C09-Q4",
      source: { kind: "authored" },
      stem: t`Hosts are grown at scale in a vessel that is cylindrical with a curved base, where a stirrer mixes the contents and spreads oxygen. It is`,
      verify: { kind: "value", inputs: {  }, params: { q: "bioreactor" } },
      options: [
        { key: "A", text: t`a stirred-tank bioreactor`, correct: true, value: "stirred_tank" },
        { key: "B", text: t`a small culture flask`, correct: false, misconceptionId: "C09-M10", value: "culture_flask" },
        { key: "C", text: t`an electrophoresis gel tank`, correct: false, misconceptionId: "C09-M11", value: "gel_tank" },
        { key: "D", text: t`a thermal cycler (PCR machine)`, correct: false, misconceptionId: "C09-M12", value: "thermal_cycler" },
      ],
      solution: {
        steps: [
          t`The commonest bioreactor is cylindrical with a curved base.`,
          t`Its stirrer mixes and spreads oxygen: a stirred-tank bioreactor.`,
        ],
      },
    },
    {
      id: "C09-Q5",
      source: { kind: "authored" },
      stem: t`Downstream processing of a recombinant product means`,
      verify: { kind: "value", inputs: {  }, params: { q: "downstream" } },
      options: [
        { key: "A", text: t`cutting the DNA with restriction enzymes`, correct: false, misconceptionId: "C09-M14", value: "cut_dna" },
        { key: "B", text: t`inserting the gene into the vector`, correct: false, misconceptionId: "C09-M15", value: "insert_gene" },
        { key: "C", text: t`separating, purifying and formulating it`, correct: true, value: "separate_purify_formulate" },
        { key: "D", text: t`growing the host cells in the bioreactor`, correct: false, misconceptionId: "C09-M13", value: "grow_host" },
      ],
      solution: {
        steps: [
          t`Downstream comes after the product is made.`,
          t`It separates, purifies and formulates the product with preservatives.`,
        ],
      },
    },
  ],
};
