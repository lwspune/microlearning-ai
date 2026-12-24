import type { Concept } from "../../../types.ts";
import { BALBHARATI_XI_BIO, bookFigure, mark } from "../../../../figures/book.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`How can a whole flower, its symmetry, whorls and ovary, fit on one line?`,
    reveal: t`A floral formula writes it in symbols, such as $\oplus$ for a radially symmetric flower.`,
  },
  explanation: {
    intuition: [
      t`Botanists describe a flower in short symbols: a **floral formula**.`,
      t`Each whorl gets a letter, and each letter gets the number of its parts.`,
      t`Families of flowering plants each have their own formula.`,
      t`Three families: **Fabaceae** (pea), **Solanaceae** (potato) and **Liliaceae** (lily).`,
    ],
    figure: F.formulaLetters("Floral formula letters: K for calyx (sepals), C for corolla (petals), A for androecium (stamens), G for gynoecium (carpels); K5 means five sepals, K(5) five fused sepals", 2),
    formal: [
      {
        title: "The symbols",
        figure: F.formulaSymbols("A table of floral formula symbols: radial and zygomorphic symmetry; bisexual and bracteate; the whorl letters K, C, P, A, G; G underlined for a superior and overlined for an inferior ovary; K(5) for five fused sepals; a line over C and A for stamens joined to petals"),
        points: [
          t`$\oplus$: **actinomorphic** (radially symmetric) flower; $\%$: **zygomorphic** flower.`,
          t`⚥: bisexual flower; Br: bracteate (a bract below the flower).`,
          t`K: calyx; C: corolla; P: perianth; A: androecium; G: gynoecium.`,
          t`$\underline{G}$: **superior** ovary; $\overline{G}$: **inferior** ovary.`,
          t`A bracket means fused parts: $K_{(5)}$ is five united sepals.`,
          t`A line over two whorls means they are joined, as stamens on petals.`,
        ],
      },
      {
        title: "Joined stamens",
        figure: bookFigure({ src: "/figures/morphology-flowering-plants/stamen-cohesion.webp", ratio: 1.509, book: BALBHARATI_XI_BIO, fig: "Fig. 9.44", alt: "The textbook's cohesion of stamens: monoadelphous, diadelphous, polyadelphous, syngenesious and syngeny", marks: [mark([4.85, 0.32], 2.4, 0.51, 3)] }),
        points: [
          t`**Epipetalous** stamens are joined to the petals, as in brinjal.`,
          t`**Epiphyllous** stamens are joined to the perianth, as in lily.`,
          t`**Diadelphous** stamens form two bundles: nine fused, one free, as in pea.`,
          t`A **perigynous** flower has its ovary half-inferior, as in peach.`,
        ],
      },
      {
        title: "Fabaceae",
        figure: bookFigure({ src: "/figures/morphology-flowering-plants/pea-plant.webp", ratio: 1.321, book: BALBHARATI_XI_BIO, fig: "Fig. 9.48", alt: "The textbook's pea plant: L.S. of the flower with petal, stigma, style, ovary and sepal; the corolla opened into standard, wings and keel; a habit sketch with leaflets, tendrils, foliaceous stipules and a flower", marks: [mark([0.97, 1.9], 1.59, 0.48, 2), mark([0.63, 3.43], 0.95, 0.48, 2), mark([0.67, 1.21], 0.82, 0.48, 2), mark([0.69, 6.08], 1.11, 0.48, 4)] }),
        points: [
          t`Pea, gram, soybean and groundnut; zygomorphic, bisexual flowers.`,
          t`Petals in **vexillary** aestivation: a large standard, two wings and two keel petals.`,
          t`Ten stamens, **diadelphous**: $A_{(9)+1}$.`,
          t`One carpel, superior ovary, marginal placentation; the fruit is a legume.`,
          t`Formula: $\%$ ⚥ $K_{(5)}$ $C_{1+2+(2)}$ $A_{(9)+1}$ $\underline{G}_1$.`,
        ],
      },
      {
        title: "Solanaceae",
        figure: bookFigure({ src: "/figures/morphology-flowering-plants/datura.webp", ratio: 0.852, book: BALBHARATI_XI_BIO, fig: "Fig. 9.49", alt: "The textbook's Datura, of the family Solanaceae: a floral diagram with five sepals, five petals, five stamens and the ovary at the centre; a twig with a funnel-shaped flower and a spiny capsule fruit", marks: [mark([9.18, 1.32], 1.18, 0.67, 4)] }),
        points: [
          t`Potato, brinjal, tomato and chilli; actinomorphic, bisexual flowers.`,
          t`Five united sepals (persistent), five united petals.`,
          t`Five **epipetalous** stamens.`,
          t`Two fused carpels, superior ovary, axile placentation; a berry or capsule.`,
          t`Formula: $\oplus$ ⚥ $K_{(5)}$ $\overline{C_{(5)}\,A_5}$ $\underline{G}_{(2)}$.`,
        ],
      },
      {
        title: "Liliaceae",
        points: [
          t`Lily, tulip, *Gloriosa*, *Aloe* and *Asparagus*: monocots with actinomorphic, bisexual flowers.`,
          t`A perianth of six tepals in two whorls, $P_{(3+3)}$, not a calyx and corolla.`,
          t`Six **epiphyllous** stamens, $A_{3+3}$.`,
          t`Three fused carpels, superior ovary, axile placentation; usually a capsule.`,
          t`Formula: Br $\oplus$ ⚥ $\overline{P_{(3+3)}\,A_{3+3}}$ $\underline{G}_{(3)}$.`,
        ],
      },
    ],
    worked: {
      prompt: t`A flower's formula is $\oplus$ ⚥ $K_5$ $C_5$ $A_{10}$ $\underline{G}_{(5)}$. Describe its symmetry and gynoecium.`,
      steps: [
        t`$\oplus$: radially symmetric (actinomorphic).`,
        t`$\underline{G}$ is superior; $(5)$ means five fused carpels.`,
      ],
      answer: t`Actinomorphic, with a superior ovary of five fused carpels`,
    },
    visualSpec: t`Three flowers side by side, each with its formula, tapping a symbol to light up its whorl.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Reads the circle-plus symbol as zygomorphic.",
      remediation: "The circle-plus symbol marks an actinomorphic (radially symmetric) flower; the per-cent sign marks a zygomorphic one.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M2",
      mistake: "Reads an underlined G as an inferior ovary.",
      remediation: "A line under G marks a superior ovary; a line over G marks an inferior one.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C08-M3",
      mistake: "Reads both symbols backwards.",
      remediation: "The circle-plus symbol is actinomorphic, and a G with a line under it is a superior ovary.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Confuses epiphyllous stamens with epipetalous ones.",
      remediation: "Epipetalous stamens sit on petals (brinjal); epiphyllous ones sit on the perianth (lily).",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Gives another family the epipetalous stamens of Solanaceae.",
      remediation: "Epipetalous stamens mark Solanaceae; pea's are diadelphous.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M6",
      mistake: "Gives another family the marks of Fabaceae.",
      remediation: "One carpel, diadelphous stamens and vexillary petals belong to Fabaceae (pea).",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Gives another family the marks of Liliaceae.",
      remediation: "A perianth, epiphyllous stamens and three fused carpels belong to Liliaceae (lily).",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Confuses epiphyllous stamens with a perigynous flower.",
      remediation: "Perigynous describes the ovary's position (peach); epiphyllous describes stamens on the perianth.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M9",
      mistake: "Thinks pea's ten stamens are fused in one bundle.",
      remediation: "In pea nine filaments fuse and one stays free: diadelphous, (9) + 1.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "authored" },
      stem: t`In a floral formula, $\oplus$ and $\underline{G}$ stand for`,
      verify: { kind: "value", inputs: {  }, params: { q: "symbols" } },
      options: [
        { key: "A", text: t`an actinomorphic flower and a superior ovary`, correct: true, value: "actino_superior" },
        { key: "B", text: t`a zygomorphic flower and a superior ovary`, correct: false, misconceptionId: "C08-M1", value: "zygo_superior" },
        { key: "C", text: t`an actinomorphic flower and an inferior ovary`, correct: false, misconceptionId: "C08-M2", value: "actino_inferior" },
        { key: "D", text: t`a zygomorphic flower and an inferior ovary`, correct: false, misconceptionId: "C08-M3", value: "zygo_inferior" },
      ],
      solution: {
        steps: [
          t`$\oplus$ marks an actinomorphic flower.`,
          t`A line under G marks a superior ovary.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "authored" },
      stem: t`Epiphyllous stamens, joined to the perianth, are found in`,
      verify: { kind: "value", inputs: {  }, params: { q: "epiphyllous" } },
      options: [
        { key: "A", text: t`brinjal`, correct: false, misconceptionId: "C08-M4", value: "brinjal" },
        { key: "B", text: t`peach`, correct: false, misconceptionId: "C08-M8", value: "peach" },
        { key: "C", text: t`pea`, correct: false, misconceptionId: "C08-M6", value: "pea" },
        { key: "D", text: t`lily`, correct: true, value: "lily" },
      ],
      solution: {
        steps: [
          t`Epiphyllous means joined to the perianth.`,
          t`Lily (Liliaceae) has a perianth with six stamens on it.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "authored" },
      stem: t`The floral formula of Solanaceae is`,
      verify: { kind: "value", inputs: {  }, params: { q: "solanaceae_formula" } },
      options: [
        { key: "A", text: t`$\%$ $K_{(5)}$ $C_{1+2+(2)}$ $A_{(9)+1}$ $\underline{G}_1$`, correct: false, misconceptionId: "C08-M6", value: "formula_fab" },
        { key: "B", text: t`$\oplus$ $\overline{P_{(3+3)}\,A_{3+3}}$ $\underline{G}_{(3)}$`, correct: false, misconceptionId: "C08-M7", value: "formula_lil" },
        { key: "C", text: t`$\oplus$ $K_{(5)}$ $\overline{C_{(5)}\,A_5}$ $\overline{G}_{(2)}$`, correct: false, misconceptionId: "C08-M2", value: "formula_sol_inferior" },
        { key: "D", text: t`$\oplus$ $K_{(5)}$ $\overline{C_{(5)}\,A_5}$ $\underline{G}_{(2)}$`, correct: true, value: "formula_sol" },
      ],
      solution: {
        steps: [
          t`Solanaceae: actinomorphic, $K_{(5)}$, $C_{(5)}$.`,
          t`Five epipetalous stamens: a line joins C and A.`,
          t`Two fused carpels in a superior ovary: $\underline{G}_{(2)}$.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "authored" },
      stem: t`In Solanaceae (potato, brinjal, tomato) the ovary is`,
      verify: { kind: "value", inputs: {  }, params: { q: "solanaceae_ovary" } },
      options: [
        { key: "A", text: t`superior, of a single carpel`, correct: false, misconceptionId: "C08-M6", value: "superior_monocarpellary" },
        { key: "B", text: t`superior, of three fused carpels`, correct: false, misconceptionId: "C08-M7", value: "superior_tricarpellary" },
        { key: "C", text: t`superior, of two fused carpels`, correct: true, value: "superior_bicarpellary" },
        { key: "D", text: t`inferior, of two fused carpels`, correct: false, misconceptionId: "C08-M2", value: "inferior_bicarpellary" },
      ],
      solution: {
        steps: [
          t`Solanaceae has two fused carpels: bicarpellary, syncarpous.`,
          t`The ovary is superior.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "authored" },
      stem: t`Fabaceae differs from Solanaceae and Liliaceae in having stamens that are`,
      verify: { kind: "value", inputs: {  }, params: { q: "fabaceae_stamens" } },
      options: [
        { key: "A", text: t`monadelphous: all ten in one bundle`, correct: false, misconceptionId: "C08-M9", value: "monadelphous" },
        { key: "B", text: t`diadelphous: nine fused and one free`, correct: true, value: "diadelphous" },
        { key: "C", text: t`epipetalous: joined to the petals`, correct: false, misconceptionId: "C08-M5", value: "epipetalous" },
        { key: "D", text: t`epiphyllous: joined to the perianth`, correct: false, misconceptionId: "C08-M7", value: "epiphyllous_st" },
      ],
      solution: {
        steps: [
          t`Solanaceae's stamens are epipetalous; Liliaceae's are epiphyllous.`,
          t`Pea's are diadelphous, $A_{(9)+1}$.`,
        ],
      },
    },
  ],
};
