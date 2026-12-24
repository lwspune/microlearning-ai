import type { Concept } from "../../../types.ts";
import { BALBHARATI_XII_BIO, bookFigure, mark } from "../../../../figures/book.ts";
import { unequalDivision } from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`A man's meiosis makes four sperms, but a woman's meiosis makes just one egg. Where do the other three cells go?`,
    reveal: t`They become tiny polar bodies that degenerate, so the egg keeps nearly all the cytoplasm.`,
  },
  explanation: {
    intuition: [
      t`**Oogenesis** makes eggs in the ovary.`,
      t`It begins before birth: primary oocytes form in the foetus.`,
      t`Each meiosis gives one large egg and small **polar bodies**.`,
    ],
    figure: unequalDivision,
    formal: [
      {
        title: "Stages",
        figure: bookFigure({ src: "/figures/reproduction-in-animals/oogenesis.webp", ratio: 1.097, book: BALBHARATI_XII_BIO, fig: "Fig. 2.11", alt: "The textbook's oogenesis: primordial germ cells (2n) divide by mitosis into oogonia (2n); one grows into a primary oocyte (2n); meiosis I gives a secondary oocyte (n) and the first polar body; meiosis II gives the ovum (n) and second polar bodies", marks: [mark([9.18, 6.04], 1.47, 0.91, 1), mark([8.23, 4.48], 3.35, 0.39, 1), mark([8.08, 3.74], 1.56, 0.39, 2), mark([3.61, 4.04], 1.77, 0.91, 3), mark([8.64, 2.97], 2.6, 0.39, 3), mark([8.65, 2.27], 1.69, 0.39, 4), mark([3.84, 0.27], 1.53, 0.39, 5)] }),
        points: [
          t`**Oogonia** (2n) form **primary oocytes** (2n) before birth.`,
          t`Primary oocytes stay arrested in **prophase I** until puberty.`,
          t`Meiosis I, just before ovulation: a **secondary oocyte** and the first polar body.`,
          t`The secondary oocyte is released; meiosis II finishes only if a sperm enters.`,
          t`So one primary oocyte gives one ovum.`,
        ],
      },
      {
        title: "Its coverings",
        figure: bookFigure({ src: "/figures/reproduction-in-animals/ovum.webp", ratio: 1.446, book: BALBHARATI_XII_BIO, fig: "Fig. 2.12", alt: "The textbook's unfertilized egg: the vitelline membrane, the perivitelline space with the first polar body, the zona pellucida, and the corona radiata cells outside; the germinal vesicle inside", marks: [mark([8.37, 3.43], 2.8, 0.46, 1), mark([8.28, 2.53], 2.94, 0.46, 2)] }),
        points: [
          t`The **zona pellucida**: a thick, non-cellular layer.`,
          t`The **corona radiata**: follicle cells around it.`,
        ],
      },
    ],
    worked: {
      prompt: t`How many polar bodies can one primary oocyte give in all?`,
      figure: bookFigure({ src: "/figures/reproduction-in-animals/oogenesis.webp", ratio: 1.097, book: BALBHARATI_XII_BIO, fig: "Fig. 2.11", alt: "The textbook's oogenesis: primordial germ cells (2n) divide by mitosis into oogonia (2n); one grows into a primary oocyte (2n); meiosis I gives a secondary oocyte (n) and the first polar body; meiosis II gives the ovum (n) and second polar bodies", marks: [mark([8.64, 2.97], 2.6, 0.39, 1), mark([7.04, 0.69], 2.97, 0.39, 2)] }),
      steps: [
        t`Meiosis I gives one; normally it does not divide again.`,
        t`Meiosis II gives one more.`,
      ],
      answer: t`Two normally (at most three, if the first one divides)`,
    },
    visualSpec: t`An oocyte dividing unequally, a big cell and tiny polar bodies at each step.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Gives four ova.",
      remediation: "Only one of the four meiotic products becomes an ovum.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Gives two.",
      remediation: "One ovum per primary oocyte.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Gives three.",
      remediation: "Three are polar bodies, not ova.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Picks metaphase II.",
      remediation: "The secondary oocyte waits in metaphase II; primary oocytes wait in prophase I.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Picks interphase.",
      remediation: "Meiosis has begun; it stops in prophase I.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Picks anaphase I.",
      remediation: "The arrest is in prophase I.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Picks a mature ovum.",
      remediation: "Meiosis II is not finished at ovulation.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Picks a primary oocyte.",
      remediation: "Meiosis I finishes just before ovulation.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Picks an oogonium.",
      remediation: "Oogonia stay in the ovary.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Picks the corona radiata.",
      remediation: "The corona radiata is cellular; the zona pellucida is not.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M11",
      mistake: "Picks the theca externa.",
      remediation: "The theca externa covers the follicle.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M12",
      mistake: "Picks the vitelline layer.",
      remediation: "The thick layer of the human egg is the zona pellucida.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M13",
      mistake: "Thinks the divisions are equal.",
      remediation: "They are unequal, so polar bodies form.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M14",
      mistake: "Thinks they are mitotic.",
      remediation: "Oogenesis is meiotic.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M15",
      mistake: "Thinks the cytoplasm doesn't divide.",
      remediation: "It divides, but unequally.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`How many ova do 50 primary oocytes produce?`,
      verify: { kind: "value", inputs: { p: "50" }, params: { q: "count" } },
      options: [
        { key: "A", text: t`$150$`, correct: false, misconceptionId: "C05-M3", value: "150" },
        { key: "B", text: t`$50$`, correct: true, value: "50" },
        { key: "C", text: t`$200$`, correct: false, misconceptionId: "C05-M1", value: "200" },
        { key: "D", text: t`$100$`, correct: false, misconceptionId: "C05-M2", value: "100" },
      ],
      solution: {
        steps: [
          t`Each primary oocyte gives one ovum.`,
          t`50 ova.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`Before puberty, primary oocytes stay arrested in`,
      verify: { kind: "value", inputs: {  }, params: { q: "arrest" } },
      options: [
        { key: "A", text: t`metaphase II`, correct: false, misconceptionId: "C05-M4", value: "metaphase_two" },
        { key: "B", text: t`interphase`, correct: false, misconceptionId: "C05-M5", value: "interphase" },
        { key: "C", text: t`anaphase I`, correct: false, misconceptionId: "C05-M6", value: "anaphase_one" },
        { key: "D", text: t`prophase I`, correct: true, value: "prophase_one" },
      ],
      solution: {
        steps: [
          t`Primary oocytes begin meiosis before birth.`,
          t`They stop in prophase I.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-sb-12/repro-animals-12-bio/Ex Q1(4)" },
      stem: t`At ovulation, the cell released from the ovary is a`,
      verify: { kind: "value", inputs: {  }, params: { q: "released" } },
      options: [
        { key: "A", text: t`secondary oocyte`, correct: true, value: "secondary_oocyte" },
        { key: "B", text: t`mature ovum`, correct: false, misconceptionId: "C05-M7", value: "mature_ovum" },
        { key: "C", text: t`primary oocyte`, correct: false, misconceptionId: "C05-M8", value: "primary_oocyte" },
        { key: "D", text: t`oogonium`, correct: false, misconceptionId: "C05-M9", value: "oogonium" },
      ],
      solution: {
        steps: [
          t`Meiosis I finishes before ovulation.`,
          t`A secondary oocyte is released.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/Reproduction in Lower and Higher Animals/2024 Q. 10" },
      stem: t`The thick, non-cellular layer around the ovum, which sperms must cross, is the`,
      verify: { kind: "value", inputs: {  }, params: { q: "zona" } },
      options: [
        { key: "A", text: t`theca externa`, correct: false, misconceptionId: "C05-M11", value: "theca_externa" },
        { key: "B", text: t`vitelline layer`, correct: false, misconceptionId: "C05-M12", value: "vitelline_layer" },
        { key: "C", text: t`zona pellucida`, correct: true, value: "zona_pellucida" },
        { key: "D", text: t`corona radiata`, correct: false, misconceptionId: "C05-M10", value: "corona_radiata" },
      ],
      solution: {
        steps: [
          t`The thick non-cellular layer is the zona pellucida.`,
          t`Sperms must cross it.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Polar bodies form during oogenesis because the meiotic divisions are`,
      verify: { kind: "value", inputs: {  }, params: { q: "polar" } },
      options: [
        { key: "A", text: t`unequal: one cell keeps nearly all the cytoplasm`, correct: true, value: "unequal_division" },
        { key: "B", text: t`equal`, correct: false, misconceptionId: "C05-M13", value: "equal_division" },
        { key: "C", text: t`mitotic`, correct: false, misconceptionId: "C05-M14", value: "mitosis" },
        { key: "D", text: t`without cytoplasmic division`, correct: false, misconceptionId: "C05-M15", value: "no_cytokinesis" },
      ],
      solution: {
        steps: [
          t`One cell keeps most of the cytoplasm.`,
          t`The small cells are polar bodies.`,
        ],
      },
    },
  ],
};
