import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c12: Concept = {
  id: "C12",
  status: "approved",
  hook: {
    prompt: t`Change one letter out of more than 400 in the gene for a haemoglobin chain, and red blood cells can bend into sickles. What is such a change called?`,
    reveal: t`A **point mutation**: one base pair is replaced by another. Bigger changes can alter a whole chromosome.`,
  },
  explanation: {
    intuition: [
      t`A **mutation** is a change in the genetic material, DNA.`,
      t`A **gene mutation** is small: one or a few base pairs change.`,
      t`A **chromosomal aberration** is large: a chromosome's structure or number changes.`,
      t`**Mutagens** cause mutations: UV rays, X-rays and some chemicals.`,
      t`Only a mutation in the germ cells can pass to the children.`,
    ],
    figure: F.mutationLevels,
    formal: [
      {
        title: "Gene mutations",
        figure: F.geneMutations,
        points: [
          t`**Point mutation**: a single base pair is replaced by another.`,
          t`**Sickle-cell anaemia**: the codon GAG becomes GUG, so valine replaces glutamic acid at position 6 of the β chain.`,
          t`**Frameshift mutation**: a base pair is added or lost.`,
          t`The code is read in threes, so every codon after that point changes.`,
        ],
      },
      {
        title: "Changes in structure",
        figure: F.structureChanges,
        points: [
          t`**Deletion**: a piece of the chromosome is lost.`,
          t`**Duplication**: a piece is repeated.`,
          t`**Inversion**: a piece breaks out, turns round and rejoins.`,
          t`**Translocation**: a piece moves to a chromosome of another pair.`,
        ],
      },
      {
        title: "Changes in number",
        figure: F.numberChanges,
        points: [
          t`**Aneuploidy**: one chromosome or so is extra or missing. The cause is **non-disjunction**, a failure to separate.`,
          t`**Trisomy** is $2n + 1$; **monosomy** is $2n - 1$.`,
          t`**Polyploidy**: whole extra sets, such as $3n$ or $4n$. The chromosomes double but the cell does not divide.`,
          t`Polyploidy is common in plants.`,
        ],
      },
      {
        title: "Three human syndromes",
        figure: F.syndromes,
        points: [
          t`**Down's**: an extra chromosome 21. Short stature, furrowed tongue, slow physical and mental development.`,
          t`**Klinefelter's**: a male with an extra X. Sterile, with some breast growth.`,
          t`**Turner's**: a female with one X missing. Sterile, with undeveloped ovaries.`,
        ],
      },
    ],
    worked: {
      figure: F.inversionWorked,
      prompt: t`A chromosome carries the genes A B C D E F G in that order. After a mutation it reads A B E D C F G. Which aberration is this?`,
      steps: [
        t`Count the genes: all seven are still there, once each.`,
        t`So nothing was deleted or duplicated.`,
        t`C D E now reads E D C: that piece has turned round.`,
      ],
      answer: t`An inversion of C D E`,
    },
    visualSpec: t`Drag a piece of a lettered chromosome out, flip it, copy it or drop it on another chromosome, and name the aberration.`,
  },
  misconceptions: [
    {
      id: "C12-M1",
      mistake: "Takes sickle-cell anaemia for a frameshift.",
      remediation: "No base is lost: GAG becomes GUG, so only one amino acid changes.",
      fallback: { kind: "ext", topic: "the genetic code (Molecular Basis of Inheritance)" },
    },
    {
      id: "C12-M2",
      mistake: "Takes it for a chromosomal deletion.",
      remediation: "The chromosome keeps its length. A single base pair in one gene differs.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M3",
      mistake: "Takes every genetic disorder for an aneuploidy.",
      remediation: "An extra chromosome gives Down's or Klinefelter's syndrome. Sickle-cell anaemia is a gene mutation.",
      fallback: { kind: "concept", id: "C11" },
    },
    {
      id: "C12-M4",
      mistake: "Calls any changed gene order an inversion.",
      remediation: "An inversion turns a piece round and repeats nothing. Here R S appears twice.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M5",
      mistake: "Thinks a repeated piece came from another chromosome.",
      remediation: "R S is this chromosome's own piece, repeated. A translocation brings genes from another pair.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M6",
      mistake: "Mixes up gaining and losing a piece.",
      remediation: "A deletion makes the chromosome shorter. This one is longer.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M7",
      mistake: "Treats a lost base like a replaced one.",
      remediation: "A replaced base touches one codon. A lost base moves the reading frame for all that follow.",
      fallback: { kind: "ext", topic: "the genetic code (Molecular Basis of Inheritance)" },
    },
    {
      id: "C12-M8",
      mistake: "Thinks codons are fixed blocks that a lost base leaves alone.",
      remediation: "Codons are counted off in threes from the start, so losing a base shifts each later group.",
      fallback: { kind: "ext", topic: "the genetic code (Molecular Basis of Inheritance)" },
    },
    {
      id: "C12-M9",
      mistake: "Thinks losing one base removes the rest of the gene.",
      remediation: "The other bases are still there. They are only grouped into different threes.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M10",
      mistake: "Adds four chromosomes to the normal cell.",
      remediation: t`Tetraploid means four whole sets, $4n$, not four extra chromosomes.`,
      fallback: { kind: "none" },
    },
    {
      id: "C12-M11",
      mistake: "Counts three sets.",
      remediation: t`Three sets, $3n$, is triploid. Tetraploid is $4n$.`,
      fallback: { kind: "none" },
    },
    {
      id: "C12-M12",
      mistake: "Mixes up polyploidy with trisomy.",
      remediation: t`Trisomy, $2n + 1$, adds one chromosome. Polyploidy adds whole sets.`,
      fallback: { kind: "concept", id: "C11" },
    },
    {
      id: "C12-M13",
      mistake: "Mixes up one missing and one extra.",
      remediation: t`Trisomy is $2n + 1$, which is 47. With 45, one chromosome is missing.`,
      fallback: { kind: "concept", id: "C11" },
    },
    {
      id: "C12-M14",
      mistake: "Takes any change in number for a change of whole sets.",
      remediation: t`Triploid would be $3n = 69$ chromosomes. Here just one is missing.`,
      fallback: { kind: "none" },
    },
    {
      id: "C12-M15",
      mistake: "Calls a missing chromosome a deletion.",
      remediation: "A deletion loses a piece of a chromosome. Here a whole X is missing.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M16",
      mistake: "Takes any exchange between chromosomes for crossing over.",
      remediation: "Crossing over is a normal swap between the two chromosomes of one pair. Chromosomes 9 and 22 are not a pair.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M17",
      mistake: "Thinks a moved piece is an inverted one.",
      remediation: "In an inversion the piece rejoins its own chromosome, turned round.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M18",
      mistake: "Mixes up a change in structure with a failure to separate.",
      remediation: "In non-disjunction whole chromosomes fail to separate. Here a piece has moved.",
      fallback: { kind: "concept", id: "C11" },
    },
  ],
  items: [
    {
      id: "C12-Q1",
      source: { kind: "pyqvault-practice", ref: "up-board-12/principles-of-inheritance-and-variation/2026 2756d318" },
      stem: t`Which change in DNA causes sickle-cell anaemia?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sickle" } },
      options: [
        { key: "A", text: t`one base pair is lost`, correct: false, misconceptionId: "C12-M1", value: "base_lost" },
        { key: "B", text: t`a piece of a chromosome is lost`, correct: false, misconceptionId: "C12-M2", value: "piece_lost" },
        { key: "C", text: t`one chromosome is extra`, correct: false, misconceptionId: "C12-M3", value: "extra_chromosome" },
        { key: "D", text: t`one base pair is replaced`, correct: true, value: "base_replaced" },
      ],
      solution: {
        steps: [
          t`The codon GAG becomes GUG in the gene for the β chain.`,
          t`One base pair is replaced: a point mutation.`,
        ],
      },
    },
    {
      id: "C12-Q2",
      source: { kind: "pyqvault-practice", ref: "up-board-12/principles-of-inheritance-and-variation/2026 1bb7a165" },
      stem: t`A chromosome with genes P Q R S T U changes to P Q R S R S T U. This aberration is`,
      verify: { kind: "value", inputs: {  }, params: { q: "repeat" } },
      options: [
        { key: "A", text: t`a deletion`, correct: false, misconceptionId: "C12-M6", value: "deletion" },
        { key: "B", text: t`a duplication`, correct: true, value: "duplication" },
        { key: "C", text: t`an inversion`, correct: false, misconceptionId: "C12-M4", value: "inversion" },
        { key: "D", text: t`a translocation`, correct: false, misconceptionId: "C12-M5", value: "translocation" },
      ],
      solution: {
        steps: [
          t`Every old gene is still present, so nothing is lost.`,
          t`The piece R S appears twice: a duplication.`,
        ],
      },
    },
    {
      id: "C12-Q3",
      source: { kind: "authored" },
      stem: t`One base pair is lost near the start of a gene. What happens to the codons after it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "frameshift" } },
      options: [
        { key: "A", text: t`All of them are lost`, correct: false, misconceptionId: "C12-M9", value: "all_vanish" },
        { key: "B", text: t`All of them can change`, correct: true, value: "all_change" },
        { key: "C", text: t`Only the next one changes`, correct: false, misconceptionId: "C12-M7", value: "one_changes" },
        { key: "D", text: t`None of them change`, correct: false, misconceptionId: "C12-M8", value: "none_change" },
      ],
      solution: {
        steps: [
          t`The ribosome reads the bases three at a time from a fixed start.`,
          t`With one base gone, each later group of three starts one base further on: a frameshift.`,
        ],
      },
    },
    {
      id: "C12-Q4",
      source: { kind: "pyqvault-practice", ref: "up-board-12/principles-of-inheritance-and-variation/2026 a9b02a1f" },
      stem: t`In a plant the haploid number is $n = 7$. How many chromosomes does a tetraploid cell of this plant have?`,
      verify: { kind: "value", inputs: { n: "7" }, params: { q: "tetraploid" } },
      options: [
        { key: "A", text: t`$15$`, correct: false, misconceptionId: "C12-M12", value: "15" },
        { key: "B", text: t`$28$`, correct: true, value: "28" },
        { key: "C", text: t`$18$`, correct: false, misconceptionId: "C12-M10", value: "18" },
        { key: "D", text: t`$21$`, correct: false, misconceptionId: "C12-M11", value: "21" },
      ],
      solution: {
        steps: [
          t`A tetraploid cell has four sets: $4n$.`,
          t`$4 \times 7 = 28$`,
        ],
      },
    },
    {
      id: "C12-Q5",
      source: { kind: "pyqvault-practice", ref: "up-board-12/principles-of-inheritance-and-variation/2024 dd5c8032" },
      stem: t`A sterile woman has 45 chromosomes in each body cell, with a single X. Her aberration is a`,
      verify: { kind: "value", inputs: {  }, params: { q: "monosomy" } },
      options: [
        { key: "A", text: t`triploidy`, correct: false, misconceptionId: "C12-M14", value: "triploidy" },
        { key: "B", text: t`deletion`, correct: false, misconceptionId: "C12-M15", value: "deletion" },
        { key: "C", text: t`monosomy`, correct: true, value: "monosomy" },
        { key: "D", text: t`trisomy`, correct: false, misconceptionId: "C12-M13", value: "trisomy" },
      ],
      solution: {
        steps: [
          t`The normal number is 46, and $45 = 2n - 1$.`,
          t`One chromosome is missing: monosomy. This is Turner's syndrome.`,
        ],
      },
    },
    {
      id: "C12-Q6",
      source: { kind: "authored" },
      stem: t`A piece of chromosome 9 breaks off and joins chromosome 22. This is`,
      verify: { kind: "value", inputs: {  }, params: { q: "translocation" } },
      options: [
        { key: "A", text: t`crossing over`, correct: false, misconceptionId: "C12-M16", value: "crossing_over" },
        { key: "B", text: t`inversion`, correct: false, misconceptionId: "C12-M17", value: "inversion" },
        { key: "C", text: t`non-disjunction`, correct: false, misconceptionId: "C12-M18", value: "non_disjunction" },
        { key: "D", text: t`translocation`, correct: true, value: "translocation" },
      ],
      solution: {
        steps: [
          t`Chromosomes 9 and 22 belong to different pairs.`,
          t`A piece moving between different pairs is a translocation.`,
        ],
      },
    },
  ],
};
