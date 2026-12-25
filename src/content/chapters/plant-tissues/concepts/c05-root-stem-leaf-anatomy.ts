import type { Concept } from "../../../types.ts";
import { BALBHARATI_XI_BIO, bookFigure, mark } from "../../../../figures/book.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`Slice a root, a stem and a leaf. Could you tell which is which, and monocot from dicot?`,
    reveal: t`Yes: each has its own layers and bundle pattern, which a stained section shows clearly.`,
  },
  explanation: {
    intuition: [
      t`Each organ has epidermis, ground tissue and vascular tissue.`,
      t`The **arrangement** of these differs.`,
      t`Bundle type and number are the best clues.`,
    ],
    figure: bookFigure({ src: "/figures/plant-tissues/dicot-stem.webp", ratio: 1.129, book: BALBHARATI_XI_BIO, fig: "Fig. 8.16", alt: "The textbook's dicot stem, part enlarged: epidermis with hairs and cuticle, hypodermis, general cortex, endodermis, hard bast, then a vascular bundle of phloem, cambium and xylem, with medullary rays", marks: [mark([1.25, 7.95], 1.89, 0.48, 1), mark([1.1, 5.92], 2.59, 1.52, 1), mark([8.84, 4.21], 1.43, 0.48, 1), mark([8.56, 2.17], 2.11, 0.48, 1)] }),
    formal: [
      {
        title: "Root and stem",
        figure: bookFigure({ src: "/figures/plant-tissues/dicot-root.webp", ratio: 0.826, book: BALBHARATI_XI_BIO, fig: "Fig. 8.14", alt: "The textbook's dicot root in section: root hairs on the epiblema, exodermis, a wide cortex, endodermis and pericycle, and inside them separate patches of phloem, metaxylem and protoxylem", marks: [mark([8.33, 3.09], 1.7, 0.57, 1), mark([8.55, 2.03], 2.5, 0.57, 1), mark([8.5, 1.05], 2.4, 0.57, 1), mark([8.61, 4.58], 2.62, 0.57, 3)] }),
        points: [
          t`Dicot root: 2 to 6 **radial** bundles, exarch xylem, narrow pith.`,
          t`Monocot root: more than six bundles (**polyarch**), large pith.`,
          t`Endodermis has **Casparian strips** of suberin; sunflower hypodermis is collenchyma.`,
        ],
      },
      {
        title: "Leaf",
        figure: bookFigure({ src: "/figures/plant-tissues/dicot-leaf.webp", ratio: 1.245, book: BALBHARATI_XI_BIO, fig: "Fig. 8.17", alt: "The textbook's dicot leaf in section: adaxial epidermis, palisade mesophyll, spongy mesophyll with air cavities, a vascular bundle of xylem and phloem in a bundle sheath, and the abaxial epidermis with a stoma over a sub-stomatal cavity", marks: [mark([8.3, 5.29], 1.93, 1.01, 1), mark([8.27, 2.935], 1.93, 0.8, 1), mark([5.63, 1.06], 1.14, 0.49, 2), mark([8.27, 0.66], 1.83, 1.01, 2)] }),
        points: [
          t`**Mesophyll**: the photosynthetic tissue of the leaf.`,
          t`Dicot leaf: **dorsiventral**; palisade and spongy mesophyll; stomata mostly below.`,
          t`Monocot leaf: **isobilateral**; mesophyll not divided; stomata on both surfaces.`,
        ],
      },
    ],
    worked: {
      figure: F.leafTypes,
      prompt: t`A leaf has palisade cells below the upper epidermis and stomata mostly on the lower side. What type is it?`,
      steps: [
        t`Palisade and spongy layers: dicot.`,
        t`Upper side faces the sun: dorsiventral.`,
      ],
      answer: t`Dicot, dorsiventral leaf`,
    },
    visualSpec: t`Four outline sections: dicot root, monocot root, dicot stem and dicot leaf.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Picks root.",
      remediation: "Root has cortex.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Picks stem.",
      remediation: "Stem has cortex and pith.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Picks flower.",
      remediation: "Mesophyll is in leaves.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Says dicot root.",
      remediation: "That has 2 to 6.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Says monocot stem.",
      remediation: "Stem bundles are scattered.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Says dicot stem.",
      remediation: "Stem bundles are collateral; xylem and phloem do not alternate.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Picks lignin.",
      remediation: "Strips are suberin.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Picks cellulose.",
      remediation: "Strips are suberin.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Picks cutin.",
      remediation: "Cutin is on exodermis.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Says upside down.",
      remediation: "Monocot leaves have both.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M11",
      mistake: "Says dicot.",
      remediation: "A dicot leaf has palisade and spongy mesophyll.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M12",
      mistake: "Says dorsiventral.",
      remediation: "Monocot leaves are isobilateral.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M13",
      mistake: "Picks parenchyma.",
      remediation: "That is general cortex.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M14",
      mistake: "Picks sclerenchyma.",
      remediation: "That is hard bast.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M15",
      mistake: "Picks endodermis.",
      remediation: "Endodermis is innermost cortex.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-sb-11/plant-tissues-11-bio/Ex Q1(E)" },
      stem: t`Mesophyll tissue is present in the`,
      verify: { kind: "value", inputs: {  }, params: { q: "mesophyll" } },
      options: [
        { key: "A", text: t`flower`, correct: false, misconceptionId: "C05-M3", value: "flower_o" },
        { key: "B", text: t`leaf`, correct: true, value: "leaf_o" },
        { key: "C", text: t`root`, correct: false, misconceptionId: "C05-M1", value: "root_o" },
        { key: "D", text: t`stem`, correct: false, misconceptionId: "C05-M2", value: "stem_o" },
      ],
      solution: {
        steps: [
          t`Palisade and spongy tissue.`,
          t`Leaf.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-sb-11/plant-tissues-11-bio/Ex Q5(B)" },
      stem: t`A section shows more than six xylem bundles alternating with phloem and a large pith. It is a`,
      verify: { kind: "value", inputs: {  }, params: { q: "polyarch" } },
      options: [
        { key: "A", text: t`dicot root`, correct: false, misconceptionId: "C05-M4", value: "dicot_root" },
        { key: "B", text: t`monocot stem`, correct: false, misconceptionId: "C05-M5", value: "monocot_stem" },
        { key: "C", text: t`dicot stem`, correct: false, misconceptionId: "C05-M6", value: "dicot_stem" },
        { key: "D", text: t`monocot root`, correct: true, value: "monocot_root" },
      ],
      solution: {
        steps: [
          t`Polyarch, large pith.`,
          t`Monocot root.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-sb-11/plant-tissues-11-bio/Ex Q7(a)" },
      stem: t`The Casparian strips on the radial walls of endodermis cells are made of`,
      verify: { kind: "value", inputs: {  }, params: { q: "casparian" } },
      options: [
        { key: "A", text: t`suberin`, correct: true, value: "suberin_s" },
        { key: "B", text: t`pectin`, correct: false, misconceptionId: "C05-M7", value: "pectin_s" },
        { key: "C", text: t`cellulose`, correct: false, misconceptionId: "C05-M8", value: "cellulose_s" },
        { key: "D", text: t`cutin`, correct: false, misconceptionId: "C05-M9", value: "cutin_s" },
      ],
      solution: {
        steps: [
          t`Radial walls of endodermis.`,
          t`Suberin.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "pyqvault-practice", ref: "mh-sb-11/plant-tissues-11-bio/Ex Q2(H)" },
      stem: t`A leaf section shows stomata on both surfaces and mesophyll not divided into palisade and spongy tissue. It is a`,
      verify: { kind: "value", inputs: {  }, params: { q: "upper_stomata" } },
      options: [
        { key: "A", text: t`dicot, dorsiventral leaf`, correct: false, misconceptionId: "C05-M11", value: "dicot_dorsiventral" },
        { key: "B", text: t`monocot, dorsiventral leaf`, correct: false, misconceptionId: "C05-M12", value: "monocot_dorsiventral" },
        { key: "C", text: t`monocot, isobilateral leaf`, correct: true, value: "monocot_isobilateral" },
        { key: "D", text: t`dicot leaf placed upside down`, correct: false, misconceptionId: "C05-M10", value: "dicot_upside_down" },
      ],
      solution: {
        steps: [
          t`Stomata both sides.`,
          t`Monocot, isobilateral.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "pyqvault-practice", ref: "mh-sb-11/plant-tissues-11-bio/Ex Q5(C)" },
      stem: t`In a sunflower (dicot) stem, the hypodermis is made of`,
      verify: { kind: "value", inputs: {  }, params: { q: "hypodermis" } },
      options: [
        { key: "A", text: t`collenchyma`, correct: true, value: "collenchyma_h" },
        { key: "B", text: t`parenchyma`, correct: false, misconceptionId: "C05-M13", value: "parenchyma_h" },
        { key: "C", text: t`sclerenchyma`, correct: false, misconceptionId: "C05-M14", value: "sclerenchyma_h" },
        { key: "D", text: t`endodermis cells`, correct: false, misconceptionId: "C05-M15", value: "endodermis_h" },
      ],
      solution: {
        steps: [
          t`Below the epidermis.`,
          t`Collenchyma.`,
        ],
      },
    },
  ],
};
