import type { Concept } from "../../../types.ts";
import { BALBHARATI_XI_BIO, bookFigure, mark } from "../../../../figures/book.ts";
import { centrioleVsAxoneme, cytoskeletonParts } from "../figures.ts";

const t = String.raw;

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`A 60S part and a 40S part join into one ribosome. Why is it 80S and not 100S?`,
    reveal: t`S measures how fast a particle settles in a centrifuge, which depends on its size and density, so S values don't add.`,
  },
  explanation: {
    intuition: [
      t`Some cell parts have no membrane: ribosomes, the cytoskeleton and centrioles.`,
      t`Ribosomes make proteins; the cytoskeleton holds the cell in shape.`,
      t`Cilia and flagella move cells or fluids; centrioles organise them.`,
      t`Microbodies are tiny membrane-bound vesicles of enzymes, in plant and animal cells.`,
    ],
    figure: bookFigure({ src: "/figures/cell-structure/animal-cell.webp", ratio: 1.288, book: BALBHARATI_XI_BIO, fig: "Fig. 5.5", alt: "The textbook's animal cell, its ribosomes, microtubules and centrioles labelled", marks: [mark([8.66, 0.68], 1.56, 0.43, 2), mark([8.82, 1.96], 2.15, 0.43, 2), mark([9.01, 3.22], 1.68, 0.43, 3)] }),
    formal: [
      {
        title: "Ribosomes",
        points: [
          t`Granules of **RNA and proteins**, with **no membrane**; seen by George Palade in 1953.`,
          t`Each has a larger and a smaller subunit.`,
          t`Eukaryotic: **80S**, of **60S** and **40S** subunits.`,
          t`Prokaryotic: **70S**, of **50S** and **30S** subunits; mitochondria and plastids also have 70S ribosomes.`,
          t`S is the **Svedberg unit**, a sedimentation coefficient: a measure of density and size.`,
        ],
        figure: bookFigure({ src: "/figures/cell-structure/ribosome.webp", ratio: 1.254, book: BALBHARATI_XI_BIO, fig: "Fig. 5.14", alt: "The textbook's ribosome: a small and a large subunit that join into a complete ribosome; prokaryotes, 30S and 50S subunits making 70S; eukaryotes, 40S and 60S subunits making 80S, each subunit listed with its rRNA and proteins", marks: [mark([4.91, 7.17], 0.97, 0.68, 2), mark([4.95, 5.325], 1.25, 0.91, 2), mark([8.47, 1.26], 0.54, 0.39, 3), mark([9.34, 3.585], 1.11, 0.82, 3), mark([9.34, 6.00], 1.11, 0.83, 3), mark([1.07, 1.26], 0.63, 0.39, 4), mark([0.70, 3.735], 1.11, 0.82, 4), mark([0.72, 6.17], 1.20, 0.83, 4)] }),
      },
      {
        title: "The cytoskeleton",
        points: [
          t`A network of protein filaments in the cytoplasm.`,
          t`Its parts: **microtubules**, **microfilaments** and **intermediate filaments**.`,
          t`Its jobs: mechanical support, motility and keeping the cell's shape.`,
        ],
        figure: cytoskeletonParts,
      },
      {
        title: "Cilia and flagella",
        points: [
          t`Hair-like outgrowths of the membrane: cilia are short and beat like oars; flagella are longer.`,
          t`Their core, the **axoneme**, has nine **doublets** of microtubules around two central **singlets**: **9 + 2**.`,
          t`Radial spokes join each doublet to the sheath round the centre; linkers join the doublets.`,
          t`They grow from a centriole-like **basal body**.`,
          t`Prokaryotic flagella are built differently.`,
        ],
        figure: bookFigure({ src: "/figures/cell-structure/cilia.webp", ratio: 1.342, book: BALBHARATI_XI_BIO, fig: "Fig. 5.17", alt: "The textbook's cilium in cross-section: inside the plasma membrane, nine doublet microtubules (A and B tubules) with dynein arms, joined by nexin, around two central microtubules in an inner sheath, with radial spokes between", marks: [mark([1.19, 5.95], 2.05, 1.00, 1), mark([8.10, 0.27], 3.87, 0.50, 2), mark([2.92, 7.10], 3.95, 0.50, 2), mark([6.61, 7.19], 2.69, 0.50, 3), mark([7.54, 6.58], 2.36, 0.50, 3), mark([8.23, 5.53], 1.22, 0.50, 3)] }),
      },
      {
        title: "Centrosome and centrioles",
        points: [
          t`A centrosome holds two **centrioles** at right angles, in pericentriolar material.`,
          t`Each centriole is a **cartwheel** of nine peripheral **triplets** of tubulin.`,
          t`A central protein **hub** joins the triplets by radial spokes; no central tubules.`,
          t`Centrioles form the basal bodies of cilia and the spindle fibres of animal cells.`,
        ],
        figure: bookFigure({ src: "/figures/cell-structure/centriole.webp", ratio: 0.898, book: BALBHARATI_XI_BIO, fig: "Fig. 5.18", alt: "The textbook's centriole: a cylinder of microtubule triplets held by connecting fibres, and in cross-section a cartwheel of nine triplets joined by A-C linkers, each with a foot and a radial fibre (spoke) to the centre", marks: [mark([2.68, 10.81], 3.38, 0.48, 2), mark([8.63, 5.36], 2.62, 1.06, 2), mark([4.88, 1.01], 1.64, 1.68, 3)] }),
      },
    ],
    worked: {
      prompt: t`A cross-section shows nine groups of three tubules joined to a central hub, with no tubules in the middle. What is it?`,
      steps: [
        t`Nine triplets in a cartwheel make a centriole.`,
        t`An axoneme would show doublets and two central singlets.`,
      ],
      answer: t`A centriole (or a basal body)`,
      figure: centrioleVsAxoneme,
    },
    visualSpec: t`Cross-sections of an axoneme (9 + 2) and a centriole (nine triplets), tapping a ring to count its tubules.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Adds S values as if they were masses.",
      remediation: "S measures settling speed, so subunit values don't add: 80S is 60S + 40S, and 70S is 50S + 30S.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M2",
      mistake: "Swaps the ribosomes of prokaryotes and eukaryotes.",
      remediation: "Eukaryotes have 80S ribosomes; prokaryotes, such as bacteria, have 70S.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C07-M3",
      mistake: "Gives one ribosome the other's subunits.",
      remediation: "80S splits into 60S and 40S; 70S splits into 50S and 30S.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M4",
      mistake: "Gives the cilium the centriole's pattern.",
      remediation: "A centriole is nine triplets with no central tubules; a cilium's axoneme is 9 + 2, of doublets.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M5",
      mistake: "Thinks the axoneme's outer units are triplets.",
      remediation: "The axoneme's outer units are doublets; triplets belong to centrioles and basal bodies.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Thinks ribosomes have a membrane.",
      remediation: "Ribosomes have no membrane; membrane-bound sacs of enzymes are lysosomes or microbodies.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C07-M7",
      mistake: "Confuses the cytoskeleton with the Golgi apparatus.",
      remediation: "The Golgi apparatus packages and secretes; the cytoskeleton gives support, motility and shape.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C07-M8",
      mistake: "Confuses the cytoskeleton with ribosomes.",
      remediation: "Ribosomes make proteins; the cytoskeleton is built of protein filaments but does not make them.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Splits the S value into two equal halves.",
      remediation: "The subunits are unequal: a larger 60S and a smaller 40S.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Swaps which tubules are single and which are double.",
      remediation: "The nine outer units are doublets; the two central tubules are singlets.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M11",
      mistake: "Thinks ribosomes are made of DNA.",
      remediation: "Ribosomes are made of RNA (ribosomal RNA) and proteins; DNA with proteins is chromatin.",
      fallback: { kind: "concept", id: "C06" },
    },
    {
      id: "C07-M12",
      mistake: "Thinks ribosomes are proteins alone.",
      remediation: "Ribosomes hold ribosomal RNA as well as proteins.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M13",
      mistake: "Confuses the cytoskeleton with mitochondria.",
      remediation: "Mitochondria make ATP; the cytoskeleton gives support, motility and shape.",
      fallback: { kind: "concept", id: "C05" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "authored" },
      stem: t`The two subunits of an 80S ribosome are`,
      verify: { kind: "value", inputs: {  }, params: { q: "sub80" } },
      options: [
        { key: "A", text: t`50S and 30S`, correct: false, misconceptionId: "C07-M3", value: "s50_s30" },
        { key: "B", text: t`40S and 40S`, correct: false, misconceptionId: "C07-M9", value: "s40_s40" },
        { key: "C", text: t`60S and 40S`, correct: true, value: "s60_s40" },
        { key: "D", text: t`60S and 20S`, correct: false, misconceptionId: "C07-M1", value: "s60_s20" },
      ],
      solution: {
        steps: [
          t`An 80S ribosome is eukaryotic.`,
          t`Its subunits are 60S and 40S; S values don't add.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "authored" },
      stem: t`The ribosomes of a bacterium are`,
      verify: { kind: "value", inputs: {  }, params: { q: "prok" } },
      options: [
        { key: "A", text: t`80S, with 60S and 40S subunits`, correct: false, misconceptionId: "C07-M2", value: "r80_s60_s40" },
        { key: "B", text: t`70S, with 50S and 20S subunits`, correct: false, misconceptionId: "C07-M1", value: "r70_s50_s20" },
        { key: "C", text: t`70S, with 60S and 40S subunits`, correct: false, misconceptionId: "C07-M3", value: "r70_s60_s40" },
        { key: "D", text: t`70S, with 50S and 30S subunits`, correct: true, value: "r70_s50_s30" },
      ],
      solution: {
        steps: [
          t`A bacterium is a prokaryote: 70S ribosomes.`,
          t`Its subunits are 50S and 30S.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "authored" },
      stem: t`The axoneme at the core of a cilium has`,
      verify: { kind: "value", inputs: {  }, params: { q: "axoneme" } },
      options: [
        { key: "A", text: t`nine singlets of microtubules around two central doublets`, correct: false, misconceptionId: "C07-M10", value: "singlets_doublets" },
        { key: "B", text: t`nine doublets of microtubules around two central singlets`, correct: true, value: "doublets_9_2" },
        { key: "C", text: t`nine triplets of microtubules and no central ones`, correct: false, misconceptionId: "C07-M4", value: "triplets_9_0" },
        { key: "D", text: t`nine triplets of microtubules around two central singlets`, correct: false, misconceptionId: "C07-M5", value: "triplets_9_2" },
      ],
      solution: {
        steps: [
          t`An axoneme is the 9 + 2 array.`,
          t`Nine outer doublets surround two central singlets.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "authored" },
      stem: t`Ribosomes are`,
      verify: { kind: "value", inputs: {  }, params: { q: "ribosome" } },
      options: [
        { key: "A", text: t`made of RNA and proteins, with no membrane`, correct: true, value: "rna_protein_no_membrane" },
        { key: "B", text: t`membrane-bound sacs of enzymes`, correct: false, misconceptionId: "C07-M6", value: "membrane_sac_enzymes" },
        { key: "C", text: t`made of DNA and proteins, with no membrane`, correct: false, misconceptionId: "C07-M11", value: "dna_protein_no_membrane" },
        { key: "D", text: t`made of proteins alone, with no membrane`, correct: false, misconceptionId: "C07-M12", value: "protein_only" },
      ],
      solution: {
        steps: [
          t`Ribosomes are granules of RNA and proteins.`,
          t`No membrane surrounds them.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "authored" },
      stem: t`The cytoskeleton of a cell is involved in`,
      verify: { kind: "value", inputs: {  }, params: { q: "cytoskeleton" } },
      options: [
        { key: "A", text: t`packaging and secreting proteins`, correct: false, misconceptionId: "C07-M7", value: "package_secrete" },
        { key: "B", text: t`making proteins`, correct: false, misconceptionId: "C07-M8", value: "make_proteins" },
        { key: "C", text: t`making ATP`, correct: false, misconceptionId: "C07-M13", value: "make_atp" },
        { key: "D", text: t`mechanical support, motility and keeping the cell's shape`, correct: true, value: "support_motility_shape" },
      ],
      solution: {
        steps: [
          t`The cytoskeleton is a network of protein filaments.`,
          t`It gives support, motility and the cell's shape.`,
        ],
      },
    },
  ],
};
