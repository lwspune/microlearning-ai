import type { Concept } from "../../../types.ts";
import { BALBHARATI_XII_BIO, bookFigure, mark } from "../../../../figures/book.ts";
import { spermatidCount } from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`A man makes millions of sperms a day, each with half his chromosomes. How does one cell give four sperms?`,
    reveal: t`A primary spermatocyte goes through meiosis into four spermatids, and each spermatid becomes a sperm.`,
  },
  explanation: {
    intuition: [
      t`**Spermatogenesis** makes sperms in the seminiferous tubules.`,
      t`It starts at puberty and goes on through life.`,
      t`Meiosis halves the chromosomes: a human sperm has 23.`,
    ],
    figure: bookFigure({ src: "/figures/reproduction-in-animals/testis-ts.webp", ratio: 1.405, book: BALBHARATI_XII_BIO, fig: "Fig. 2.4", alt: "The textbook's T.S. of testis: seminiferous tubules lined by germinal epithelium with Sertoli cells and sperm bundles, interstitial (Leydig) cells between them, the tunica albuginea outside", marks: [mark([4.76, 6.48], 2.44, 0.98, 1), mark([8.94, 3.15], 1.98, 0.98, 1), mark([1.0, 2.2], 1.3, 0.98, 3)] }),
    formal: [
      {
        title: "Stages",
        figure: bookFigure({ src: "/figures/reproduction-in-animals/spermatogenesis.webp", ratio: 0.809, book: BALBHARATI_XII_BIO, fig: "Fig. 2.9", alt: "The textbook's spermatogenesis: a primordial cell (2n) multiplies by mitosis into spermatogonia (2n); one grows into a primary spermatocyte (2n); meiosis I gives two secondary spermatocytes (n); meiosis II gives four spermatids (n); spermiogenesis turns them into four spermatozoa (n)", marks: [mark([8.53, 8.71], 2.79, 0.95, 1), mark([7.83, 7.23], 4.15, 0.95, 2), mark([7.6, 5.9], 4.58, 0.95, 3), mark([7.28, 4.55], 2.09, 0.95, 4), mark([7.53, 2.96], 2.42, 0.95, 5), mark([1.37, 3.03], 0.39, 2.47, 5)] }),
        points: [
          t`**Spermatogonia** (2n) multiply by mitosis.`,
          t`Some grow into **primary spermatocytes** (2n).`,
          t`Meiosis I gives two **secondary spermatocytes** (n).`,
          t`Meiosis II gives four **spermatids** (n).`,
          t`**Spermiogenesis** turns each spermatid into a sperm.`,
        ],
      },
      {
        title: "The sperm",
        figure: bookFigure({ src: "/figures/reproduction-in-animals/sperm.webp", ratio: 1.199, book: BALBHARATI_XII_BIO, fig: "Fig. 2.10", alt: "The textbook's sperm: a head with the acrosome over the nucleus, a neck with the proximal and distal centrioles, a middle piece of mitochondria, and a tail of principal piece and end piece", marks: [mark([1.33, 7.26], 1.08, 0.45, 1), mark([7.43, 7.25], 1.57, 0.45, 1), mark([7.3, 7.99], 1.94, 0.45, 2), mark([1.17, 5.44], 1.4, 1.09, 3), mark([7.78, 5.48], 2.56, 0.45, 3), mark([1.2, 2.34], 0.71, 0.45, 4)] }),
        points: [
          t`Head: the haploid nucleus under a cap, the **acrosome**, made by the Golgi body.`,
          t`The acrosome holds lytic enzymes.`,
          t`Middle piece: the **nebenkern**, a spiral of mitochondria for energy.`,
          t`Tail: for swimming.`,
        ],
      },
    ],
    worked: {
      prompt: t`How many spermatids do 30 secondary spermatocytes give?`,
      figure: spermatidCount,
      steps: [
        t`Each secondary spermatocyte divides once (meiosis II).`,
        t`$30 \times 2 = 60$`,
      ],
      answer: t`60`,
    },
    visualSpec: t`One primary spermatocyte splitting into two, then four, then four sperms.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Gives one sperm per spermatocyte.",
      remediation: "Meiosis gives four sperms per primary spermatocyte.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Gives two per spermatocyte.",
      remediation: "Meiosis II doubles them again: four.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Counts eight.",
      remediation: "Each primary spermatocyte gives four sperms.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Picks spermatogenesis.",
      remediation: "Spermatogenesis is the whole process; the last step is spermiogenesis.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Picks spermiation.",
      remediation: "Spermiation is the release of sperms.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Picks oogenesis.",
      remediation: "Oogenesis makes eggs.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Thinks it holds mitochondria.",
      remediation: "Mitochondria are in the middle piece.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Thinks it holds the genes.",
      remediation: "The genes are in the nucleus.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Thinks it forms the tail.",
      remediation: "The acrosome is a cap on the head.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Puts it in the head.",
      remediation: "The nebenkern is in the middle piece.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M11",
      mistake: "Calls it the centriole.",
      remediation: "Centrioles are in the neck; the nebenkern is mitochondria.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M12",
      mistake: "Calls it the nucleus.",
      remediation: "The nucleus is in the head.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M13",
      mistake: "Counts 46.",
      remediation: "46 is diploid; sperms are haploid: 23.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M14",
      mistake: "Counts 92.",
      remediation: "92 is a doubled diploid set.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M15",
      mistake: "Counts 22.",
      remediation: "22 autosomes plus one sex chromosome: 23.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`How many sperms do 50 primary spermatocytes produce?`,
      verify: { kind: "value", inputs: { p: "50" }, params: { q: "count" } },
      options: [
        { key: "A", text: t`$100$`, correct: false, misconceptionId: "C04-M2", value: "100" },
        { key: "B", text: t`$400$`, correct: false, misconceptionId: "C04-M3", value: "400" },
        { key: "C", text: t`$200$`, correct: true, value: "200" },
        { key: "D", text: t`$50$`, correct: false, misconceptionId: "C04-M1", value: "50" },
      ],
      solution: {
        steps: [
          t`Each primary spermatocyte gives four sperms.`,
          t`$50 \times 4 = 200$`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/Reproduction in Lower and Higher Animals/2024 Q. 1(iv)" },
      stem: t`Spermatids are transformed into functional spermatozoa by`,
      verify: { kind: "value", inputs: {  }, params: { q: "spermiogenesis" } },
      options: [
        { key: "A", text: t`spermatogenesis`, correct: false, misconceptionId: "C04-M4", value: "spermatogenesis" },
        { key: "B", text: t`spermiation`, correct: false, misconceptionId: "C04-M5", value: "spermiation" },
        { key: "C", text: t`oogenesis`, correct: false, misconceptionId: "C04-M6", value: "oogenesis" },
        { key: "D", text: t`spermiogenesis`, correct: true, value: "spermiogenesis" },
      ],
      solution: {
        steps: [
          t`Spermatids are non-motile.`,
          t`Spermiogenesis turns them into spermatozoa.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/Reproduction in Lower and Higher Animals/2026 Q. 7" },
      stem: t`The acrosome of a sperm`,
      verify: { kind: "value", inputs: {  }, params: { q: "acrosome" } },
      options: [
        { key: "A", text: t`holds the genes`, correct: false, misconceptionId: "C04-M8", value: "nucleus_genes" },
        { key: "B", text: t`forms the tail`, correct: false, misconceptionId: "C04-M9", value: "centriole_tail" },
        { key: "C", text: t`is formed from the Golgi body and holds enzymes that dissolve the egg's coverings`, correct: true, value: "golgi_enzymes" },
        { key: "D", text: t`holds mitochondria that power the tail`, correct: false, misconceptionId: "C04-M7", value: "mitochondria_energy" },
      ],
      solution: {
        steps: [
          t`The acrosome comes from the Golgi body.`,
          t`Its enzymes dissolve the egg's coverings.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/Reproduction in Lower and Higher Animals/2024 Q. 10" },
      stem: t`The nebenkern of a sperm is`,
      verify: { kind: "value", inputs: {  }, params: { q: "nebenkern" } },
      options: [
        { key: "A", text: t`the Golgi cap of the head`, correct: false, misconceptionId: "C04-M10", value: "golgi_head" },
        { key: "B", text: t`the centriole of the neck`, correct: false, misconceptionId: "C04-M11", value: "centriole_neck" },
        { key: "C", text: t`the nucleus`, correct: false, misconceptionId: "C04-M12", value: "nucleus_head" },
        { key: "D", text: t`the mitochondrial spiral of the middle piece, which provides energy`, correct: true, value: "mitochondria_middle" },
      ],
      solution: {
        steps: [
          t`The middle piece holds a mitochondrial spiral.`,
          t`This nebenkern provides energy.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/Reproduction in Lower and Higher Animals/2024 Q. 5" },
      stem: t`How many chromosomes does a human sperm carry?`,
      verify: { kind: "value", inputs: {  }, params: { q: "chromosomes" } },
      options: [
        { key: "A", text: t`22`, correct: false, misconceptionId: "C04-M15", value: "22" },
        { key: "B", text: t`23`, correct: true, value: "23" },
        { key: "C", text: t`46`, correct: false, misconceptionId: "C04-M13", value: "46" },
        { key: "D", text: t`92`, correct: false, misconceptionId: "C04-M14", value: "92" },
      ],
      solution: {
        steps: [
          t`Sperms are haploid.`,
          t`A human sperm has 23 chromosomes.`,
        ],
      },
    },
  ],
};
