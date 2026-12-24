import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`After transformation, most cells hold a plasmid without your gene. How do you find the few that have it?`,
    reveal: t`Put the gene inside a marker gene: the marker stops working only in cells that took up the gene.`,
  },
  explanation: {
    intuition: [
      t`A **recombinant** carries the vector with the foreign gene in it.`,
      t`Markers tell recombinants from **non-recombinants** (vector, no insert).`,
      t`Inserting a gene into a marker switches the marker off: **insertional inactivation**.`,
      t`First, though, the host cell must be made able to take up DNA: **competent**.`,
    ],
    figure: F.insertionIdea,
    formal: [
      {
        title: "Antibiotic markers",
        points: [
          t`pBR322 carries genes for resistance to **ampicillin** and **tetracycline**.`,
          t`The *Bam*H I site lies inside the tetracycline gene; the *Pvu* I site inside the ampicillin gene.`,
          t`An insert at *Bam*H I switches off tetracycline resistance only.`,
          t`So recombinants grow on ampicillin but not on tetracycline.`,
          t`This needs plating on two plates, each with one antibiotic.`,
        ],
        figure: F.antibioticMarkers,
      },
      {
        title: "Colour markers",
        points: [
          t`The insert can go into the gene for the enzyme **β-galactosidase**.`,
          t`On a chromogenic substrate, a working gene gives **blue** colonies.`,
          t`Recombinants lose the enzyme and give **no colour**.`,
          t`One plate is enough to tell them apart.`,
        ],
        figure: F.colourMarkers,
      },
      {
        title: "Making bacteria competent",
        points: [
          t`DNA is hydrophilic, so it cannot pass the cell membrane on its own.`,
          t`Cells treated with a **divalent cation** such as $\ce{Ca^{2+}}$ take DNA in through pores.`,
          t`Cells and rDNA are kept on ice, given a brief **heat shock at 42 °C**, then put back on ice.`,
        ],
        figure: F.competentCells,
      },
      {
        title: "Plant and animal cells",
        points: [
          t`**Microinjection**: rDNA is injected straight into the nucleus of an animal cell.`,
          t`**Biolistics** (gene gun): plant cells are bombarded with **gold or tungsten** particles coated with DNA.`,
          t`**Disarmed pathogens**: *Agrobacterium* or retroviruses carry the gene in without causing disease.`,
        ],
        figure: F.deliveryMethods,
      },
    ],
    worked: {
      prompt: t`A gene is inserted at the *Pvu* I site, inside the ampicillin-resistance gene of pBR322. Which antibiotic do the recombinants still resist?`,
      steps: [
        t`The insert switches off the gene it sits in: ampicillin resistance.`,
        t`The tetracycline gene is untouched.`,
      ],
      answer: t`Tetracycline`,
      figure: F.pvuInsert,
    },
    visualSpec: t`Two plates side by side: blue and white colonies, the white ones circled as recombinants.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Thinks the marker gene still works after a gene is inserted into it.",
      remediation: "An insert splits the marker gene, so the resistance it coded is lost.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C08-M2",
      mistake: "Thinks the insert switches off the other marker.",
      remediation: "Only the gene the insert sits in is switched off; the other marker still works.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Thinks an insert destroys every resistance on the plasmid.",
      remediation: "Only the marker with the insert is lost; the other marker still lets cells grow.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Thinks recombinants turn blue.",
      remediation: "Blue needs a working β-galactosidase gene; in recombinants the insert has switched it off, so they stay colourless.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Confuses the gene gun with microinjection.",
      remediation: "Microinjection uses a needle into an animal cell's nucleus; a gene gun fires DNA-coated metal particles.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M6",
      mistake: "Confuses the gene gun with *Agrobacterium* vectors.",
      remediation: "*Agrobacterium* is a disarmed pathogen that carries genes in; a gene gun fires DNA-coated particles.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C08-M7",
      mistake: "Confuses the gene gun with making bacteria competent.",
      remediation: "Calcium ions and a heat shock make bacteria competent; a gene gun is for plant cells.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Takes the ice step for the heat shock.",
      remediation: "Cells sit on ice before and after; the shock itself is a brief 42 °C.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M9",
      mistake: "Takes a PCR temperature for the heat shock.",
      remediation: "72 °C is near where PCR extends DNA; the heat shock is a brief 42 °C.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Takes PCR's denaturing temperature for the heat shock.",
      remediation: "Over 90 °C separates DNA strands in PCR and would kill the cells; the heat shock is 42 °C.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M11",
      mistake: "Thinks a restriction enzyme makes cells competent.",
      remediation: "Restriction enzymes cut DNA; a divalent cation such as calcium makes cells competent.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C08-M12",
      mistake: "Thinks DNA ligase makes cells competent.",
      remediation: "Ligase joins DNA pieces; a divalent cation such as calcium makes cells competent.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C08-M13",
      mistake: "Thinks lysozyme makes cells competent.",
      remediation: "Lysozyme breaks bacterial walls to release DNA; competent cells must stay alive, and calcium ions do that job.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "authored" },
      stem: t`A gene is inserted at the *Bam*H I site of pBR322, which lies inside its tetracycline-resistance gene. Recombinant cells grow on`,
      verify: { kind: "value", inputs: {  }, params: { q: "pbr322" } },
      options: [
        { key: "A", text: t`ampicillin, but not tetracycline`, correct: true, value: "amp_not_tet" },
        { key: "B", text: t`both ampicillin and tetracycline`, correct: false, misconceptionId: "C08-M1", value: "amp_and_tet" },
        { key: "C", text: t`tetracycline, but not ampicillin`, correct: false, misconceptionId: "C08-M2", value: "tet_not_amp" },
        { key: "D", text: t`neither antibiotic`, correct: false, misconceptionId: "C08-M3", value: "neither_drug" },
      ],
      solution: {
        steps: [
          t`The insert sits in the tetracycline gene and switches it off.`,
          t`The ampicillin gene still works.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "authored" },
      stem: t`When the insert goes into a β-galactosidase gene, recombinant colonies are picked out by`,
      verify: { kind: "value", inputs: {  }, params: { q: "colour" } },
      options: [
        { key: "A", text: t`turning blue on a chromogenic substrate`, correct: false, misconceptionId: "C08-M4", value: "blue_colour" },
        { key: "B", text: t`growing on both ampicillin and tetracycline`, correct: false, misconceptionId: "C08-M1", value: "grow_on_both" },
        { key: "C", text: t`growing on no antibiotic at all`, correct: false, misconceptionId: "C08-M3", value: "grow_on_none" },
        { key: "D", text: t`giving no colour on a chromogenic substrate`, correct: true, value: "no_colour" },
      ],
      solution: {
        steps: [
          t`The insert switches off the β-galactosidase gene.`,
          t`Without the enzyme, recombinant colonies give no colour; others turn blue.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "authored" },
      stem: t`In biolistics (the gene gun), plant cells are bombarded with`,
      verify: { kind: "value", inputs: {  }, params: { q: "gene_gun" } },
      options: [
        { key: "A", text: t`a fine needle that injects DNA into the nucleus`, correct: false, misconceptionId: "C08-M5", value: "needle_into_nucleus" },
        { key: "B", text: t`*Agrobacterium* carrying a disarmed Ti plasmid`, correct: false, misconceptionId: "C08-M6", value: "disarmed_ti" },
        { key: "C", text: t`calcium ions, then a heat shock`, correct: false, misconceptionId: "C08-M7", value: "calcium_heat_shock" },
        { key: "D", text: t`gold or tungsten particles coated with DNA`, correct: true, value: "coated_particles" },
      ],
      solution: {
        steps: [
          t`Biolistics fires particles at high speed.`,
          t`They are gold or tungsten, coated with DNA.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "authored" },
      stem: t`To make bacteria take up rDNA, cells kept on ice are given a brief heat shock at`,
      verify: { kind: "value", inputs: {  }, params: { q: "heat_shock" } },
      options: [
        { key: "A", text: t`72 °C`, correct: false, misconceptionId: "C08-M9", value: "deg72" },
        { key: "B", text: t`94 °C`, correct: false, misconceptionId: "C08-M10", value: "deg94" },
        { key: "C", text: t`42 °C`, correct: true, value: "deg42" },
        { key: "D", text: t`0 °C`, correct: false, misconceptionId: "C08-M8", value: "deg0" },
      ],
      solution: {
        steps: [
          t`Cells and rDNA sit on ice.`,
          t`A brief heat shock at 42 °C, then back on ice.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "authored" },
      stem: t`Bacterial cells are made competent to take up DNA by treating them with`,
      verify: { kind: "value", inputs: {  }, params: { q: "competent" } },
      options: [
        { key: "A", text: t`lysozyme`, correct: false, misconceptionId: "C08-M13", value: "lysozyme" },
        { key: "B", text: t`a divalent cation such as calcium`, correct: true, value: "calcium_ions" },
        { key: "C", text: t`a restriction enzyme`, correct: false, misconceptionId: "C08-M11", value: "restriction_enzyme" },
        { key: "D", text: t`DNA ligase`, correct: false, misconceptionId: "C08-M12", value: "dna_ligase" },
      ],
      solution: {
        steps: [
          t`DNA is hydrophilic and can't cross the membrane alone.`,
          t`A divalent cation such as calcium lets it enter.`,
        ],
      },
    },
  ],
};
