import * as D from "../../../figures/draw.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Reproduction in Lower and Higher Animals (Balbharati Std XII Biology, chapter 2): flowcharts,
 * tables and timelines. Anatomy (testis, ovary, follicle, sperm, egg, embryo, placenta) is the book's own figure,
 * cropped (public/figures/reproduction-in-animals/).
 */

type Tone = FigureElement["tone"];
const H = 0.6;

const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = H): FigureElement => ({
  kind: "box", at, w, h, ...(label && { label }), ...(tone && { tone }), ...(step !== undefined && { step }),
});
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({
  kind: "vector", from, to, ...(tone && { tone }), ...(step !== undefined && { step }),
});
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"], step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label", at, label, labelAt, tone, ...(step !== undefined && { step }),
});
const fig = (alt: string, height: number, elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y: [0, height] }, elements });

/** C01 Methods: binary fission, budding, gemmules, fragmentation, one row each (steps 1 to 4). */
export const asexualMethods = fig(
  "Four rows. Binary fission in Amoeba: one cell becomes two. Budding in Hydra: a bud grows on the parent and separates. Gemmules in sponges: an internal bud of archaeocytes grows into a new sponge. Fragmentation in Planaria: two pieces become two worms",
  5.3,
  [
    box([2.75, 4.6], 5.2, "Binary fission: Amoeba", 1),
    { kind: "circle", centre: [6.0, 4.6], r: 0.42, step: 1 },
    arrow([6.6, 4.6], [7.4, 4.6], 1),
    { kind: "circle", centre: [8.1, 4.6], r: 0.36, step: 1 },
    { kind: "circle", centre: [9.2, 4.6], r: 0.36, step: 1 },

    box([2.75, 3.3], 5.2, "Budding: Hydra", 2),
    { kind: "ellipse", centre: [6.0, 3.3], rx: 0.22, ry: 0.55, step: 2 },
    { kind: "ellipse", centre: [6.38, 3.05], rx: 0.16, ry: 0.12, step: 2 },
    arrow([6.8, 3.3], [7.6, 3.3], 2),
    { kind: "ellipse", centre: [8.2, 3.3], rx: 0.22, ry: 0.55, step: 2 },
    { kind: "ellipse", centre: [9.2, 3.2], rx: 0.14, ry: 0.35, step: 2 },

    box([2.75, 2.0], 5.2, "Gemmules: sponges", 3),
    { kind: "circle", centre: [6.0, 2.0], r: 0.45, step: 3 },
    { kind: "point", at: [5.85, 2.12], step: 3 },
    { kind: "point", at: [6.15, 2.1], step: 3 },
    { kind: "point", at: [6.0, 1.85], step: 3 },
    arrow([6.6, 2.0], [7.4, 2.0], 3),
    text([7.55, 2.0], "new sponge", "e", 3),

    box([2.75, 0.7], 5.2, "Fragmentation: Planaria", 4),
    box([6.0, 0.7], 0.7, "", 4, "muted", 0.3),
    box([6.85, 0.7], 0.7, "", 4, "muted", 0.3),
    arrow([7.4, 0.7], [8.15, 0.7], 4),
    text([8.3, 0.7], "2 worms", "e", 4),
  ],
);

/** C01 Versus sexual reproduction: a three-row comparison table. */
export const asexualVsSexual = fig(
  "A table with two columns, asexual and sexual. Gametes: none, fuse. Division: mitosis, meiosis. Offspring: identical, vary",
  4.0,
  [
    box([5.2, 3.4], 3.2, "Asexual", undefined, "muted"),
    box([8.4, 3.4], 2.8, "Sexual", undefined, "muted"),
    box([1.8, 2.5], 3.2, "Gametes", 1, "muted"),
    box([5.2, 2.5], 3.2, "none", 1),
    box([8.4, 2.5], 2.8, "fuse", 1, "good"),
    box([1.8, 1.6], 3.2, "Division", 1, "muted"),
    box([5.2, 1.6], 3.2, "mitosis", 1),
    box([8.4, 1.6], 2.8, "meiosis", 1, "good"),
    box([1.8, 0.7], 3.2, "Offspring", 2, "muted"),
    box([5.2, 0.7], 3.2, "identical", 2),
    box([8.4, 0.7], 2.8, "vary", 2, "good"),
  ],
);

/** C02 Accessory glands: the share of semen each gland makes, Cowper's glands, testosterone. */
export const semenAndGlands = fig(
  "A bar of semen's volume: seminal vesicles about 60 percent (fructose for energy), prostate about 30 percent, the rest about 10 percent. Below: Cowper's glands give a lubricating secretion; testosterone brings out secondary sexual characters",
  5.4,
  [
    text([5, 5.15], "share of semen (approximate)", "s", 1),
    box([3.15, 4.2], 5.7, "Seminal vesicles 60%", 1),
    text([3.15, 3.75], "fructose: energy for sperms", "s", 1),
    box([7.425, 4.2], 2.85, "Prostate 30%", 2, "good"),
    box([9.325, 4.2], 0.95, "", 2, "muted"),
    text([9.325, 3.75], "rest", "s", 2),
    box([2.0, 2.2], 3.6, "Cowper's glands", 3),
    arrow([3.9, 2.2], [4.7, 2.2], 3),
    box([7.4, 2.2], 5, "lubricating secretion", 3, "muted"),
    box([1.6, 0.8], 2.8, "Testosterone", 4),
    arrow([3.1, 0.8], [3.8, 0.8], 4),
    box([6.9, 0.8], 6, "secondary sexual characters", 4, "muted"),
  ],
);

/** C03 idea: the egg's path from the ovary to the uterus. */
export const eggPath = fig(
  "A chain of five boxes, top to bottom: ovary (follicles with oocytes), oviduct infundibulum (catches the egg), oviduct ampulla (fertilization), oviduct isthmus (joins the uterus), uterus (holds the young)",
  6.4,
  [
    box([2.7, 5.8], 5, "Ovary", 1),
    text([5.4, 5.8], "follicles + oocytes", "e", 2),
    arrow([2.7, 5.45], [2.7, 4.95], 3),
    box([2.7, 4.6], 5, "Oviduct: infundibulum", 3, "muted"),
    text([5.4, 4.6], "catches the egg", "e", 3),
    arrow([2.7, 4.25], [2.7, 3.75], 3),
    box([2.7, 3.4], 5, "Oviduct: ampulla", 3, "good"),
    text([5.4, 3.4], "fertilization", "e", 3, "good"),
    arrow([2.7, 3.05], [2.7, 2.55], 3),
    box([2.7, 2.2], 5, "Oviduct: isthmus", 3, "muted"),
    text([5.4, 2.2], "joins the uterus", "e", 3),
    arrow([2.7, 1.85], [2.7, 1.35], 4),
    box([2.7, 1.0], 5, "Uterus", 4),
    text([5.4, 1.0], "holds the young", "e", 4),
  ],
);

const wallBands = (x: number, w: number, top: number, step?: number, muscle: Tone = "accent"): FigureElement[] => [
  box([x, top], w, "Perimetrium", step, "muted", 0.8),
  box([x, top - 0.8], w, "Myometrium (muscle)", step, muscle, 0.8),
  box([x, top - 1.6], w, "Endometrium (lining)", step, "good", 0.8),
];

/** C03 The organs: the oviduct's parts, the uterus's regions and its wall's three layers. */
export const femaleOrgans = fig(
  "Top: oviduct, infundibulum to ampulla to isthmus. Left, top to bottom: uterus fundus, uterus body, cervix, vagina. Right: the uterus wall's three layers, perimetrium outside, myometrium (muscle), endometrium (lining) inside; an embryo implants in the endometrium",
  6.0,
  [
    box([5, 5.5], 9.6, "Oviduct: infundibulum → ampulla → isthmus", 1, "muted"),
    box([2.2, 4.3], 3.6, "Uterus: fundus", 2),
    arrow([2.2, 3.95], [2.2, 3.55], 2),
    box([2.2, 3.2], 3.6, "Uterus: body", 2),
    arrow([2.2, 2.85], [2.2, 2.45], 4),
    box([2.2, 2.1], 3.6, "Cervix", 4),
    arrow([2.2, 1.75], [2.2, 1.35], 4),
    box([2.2, 1.0], 3.6, "Vagina", 4, "muted"),
    ...wallBands(7.3, 4.6, 4.3, 2),
    { kind: "circle", centre: [7.3, 1.25], r: 0.3, step: 3, tone: "good" },
    arrow([7.3, 1.6], [7.3, 2.25], 3, "good"),
    text([7.3, 0.85], "embryo implants", "s", 3, "good"),
  ],
);

/** C03 worked: the three layers of the uterus wall; the muscular myometrium contracts. */
export const uterusWall = fig(
  "The uterus wall's three layers as bands: perimetrium outside, myometrium (muscle) in the middle, endometrium (lining) inside; the myometrium is marked as the layer that contracts in childbirth",
  2.8,
  [
    ...wallBands(3.6, 6, 2.2, 1),
    arrow([8.2, 1.4], [6.75, 1.4], 2, "bad"),
    text([8.3, 1.4], "contracts", "e", 2, "bad"),
  ],
);

/** C04 worked: each secondary spermatocyte gives two spermatids. */
export const spermatidCount = fig(
  "30 secondary spermatocytes (n); meiosis II, each gives 2; 30 times 2 = 60 spermatids (n)",
  3.0,
  [
    box([5, 2.4], 7, "30 secondary spermatocytes (n)", 1),
    arrow([2.5, 2.05], [2.5, 1.25], 1),
    text([2.5, 1.65], "meiosis II: each gives 2", "e", 1),
    box([5, 0.9], 7, "30 × 2 = 60 spermatids (n)", 2, "good"),
  ],
);

/** C05 idea: unequal divisions, one large cell and a small polar body each time. */
export const unequalDivision = fig(
  "In the ovary, one oocyte gives one ovum. A large primary oocyte (2n) divides by meiosis I into a large secondary oocyte (n) and a small first polar body; meiosis II gives a large ovum (n) and a small second polar body",
  7.6,
  [
    text([5, 7.4], "in the ovary: one oocyte → one ovum", "s", 1),
    { kind: "circle", centre: [3.0, 6.0], r: 0.75, step: 2 },
    text([4.0, 6.0], "primary oocyte (2n)", "e", 2, "accent"),
    arrow([3.0, 5.15], [3.0, 4.55], 3),
    text([2.75, 4.85], "meiosis I", "w", 3),
    { kind: "circle", centre: [3.0, 3.7], r: 0.75, step: 3 },
    text([4.0, 3.95], "secondary oocyte (n)", "e", 3, "accent"),
    { kind: "circle", centre: [4.15, 3.2], r: 0.18, step: 3, tone: "muted" },
    text([4.55, 3.2], "1st polar body", "e", 3),
    arrow([3.0, 2.85], [3.0, 2.25], 3),
    text([2.75, 2.55], "meiosis II", "w", 3),
    { kind: "circle", centre: [3.0, 1.4], r: 0.75, step: 3, tone: "good" },
    text([4.0, 1.65], "ovum (n)", "e", 3, "good"),
    { kind: "circle", centre: [4.15, 0.9], r: 0.18, step: 3, tone: "muted" },
    text([4.55, 0.9], "2nd polar body", "e", 3),
  ],
);

/** C06 idea: the pituitary drives the ovary, the ovary drives the uterus lining. */
export const cycleControl = fig(
  "A 28-day cycle. The pituitary sends FSH and LH to the ovary; the ovary releases an egg and sends estrogen and progesterone to the uterus lining, which gets ready for an embryo",
  5.6,
  [
    text([5, 5.4], "one cycle: about 28 days", "s", 1),
    box([2.6, 4.3], 3.4, "Pituitary", 2),
    arrow([2.6, 3.95], [2.6, 3.25], 2),
    text([2.8, 3.6], "FSH, LH", "e", 2),
    box([2.6, 2.9], 3.4, "Ovary", 2),
    arrow([4.35, 2.9], [5.4, 2.9], 3, "good"),
    text([5.5, 2.9], "egg released", "e", 3, "good"),
    arrow([2.6, 2.55], [2.6, 1.85], 3),
    text([2.8, 2.2], "estrogen, progesterone", "e", 3),
    box([4.4, 1.5], 7.6, "Uterus lining: ready for an embryo", 3, "good"),
  ],
);

/** C07 idea: haploid sperm + haploid ovum give a diploid zygote, in the ampulla. */
export const fertilizationIdea = fig(
  "A sperm (n) and an ovum (n) join into a zygote (2n), in the ampulla of the oviduct; their pronuclei fuse, so the zygote has one nucleus",
  4.0,
  [
    text([5, 3.85], "in the ampulla of the oviduct", "s", 2),
    box([1.9, 2.5], 3, "Sperm (n)", 1),
    box([1.9, 1.1], 3, "Ovum (n)", 1),
    arrow([3.45, 2.4], [5.3, 1.95], 1),
    arrow([3.45, 1.2], [5.3, 1.65], 1),
    box([7.4, 1.8], 3.6, "Zygote (2n)", 1, "good"),
    text([7.4, 1.25], "pronuclei fuse: one nucleus", "s", 3),
  ],
);

/** C08 idea: cleavage to a blastocyst, then implantation. */
export const cleavageFlow = fig(
  "Cleavage by mitosis: zygote, 2 cells, 4 cells, 8 cells; then a solid morula, a hollow blastocyst, and implantation in the endometrium",
  4.2,
  [
    text([5, 4.05], "cleavage: mitotic divisions", "s", 1),
    box([1.1, 3.0], 1.9, "Zygote", 1),
    arrow([2.1, 3.0], [2.7, 3.0], 1),
    box([3.7, 3.0], 1.9, "2 cells", 1),
    arrow([4.7, 3.0], [5.3, 3.0], 1),
    box([6.3, 3.0], 1.9, "4 cells", 1),
    arrow([7.3, 3.0], [7.9, 3.0], 1),
    box([8.9, 3.0], 1.9, "8 cells", 1),
    arrow([8.9, 2.65], [8.9, 1.75], 2),
    box([8.4, 1.4], 2.6, "Morula", 2),
    arrow([7.05, 1.4], [6.35, 1.4], 2),
    box([5.0, 1.4], 2.6, "Blastocyst", 2),
    arrow([3.65, 1.4], [3.15, 1.4], 3),
    box([1.7, 1.4], 2.8, "Implantation", 3, "good"),
    text([1.7, 0.95], "in the endometrium", "s", 3),
  ],
);

/** C08 Implantation: the days after fertilization. */
export const implantationDays = fig(
  "Days after fertilization: day 0, the zygote in the ampulla; day 4, the morula enters the uterus; day 7, the blastocyst implants, usually in the fundus; day 10, it is buried in the endometrium",
  4.4,
  [
    box([5, 3.8], 9, "Day 0: zygote in the ampulla", undefined, "muted"),
    arrow([5, 3.45], [5, 3.05]),
    box([5, 2.7], 9, "Day 4: morula enters the uterus", undefined, "muted"),
    arrow([5, 2.35], [5, 1.95], 1),
    box([5, 1.6], 9, "Day 7: implants, usually in the fundus", 1),
    arrow([5, 1.25], [5, 0.85], 2),
    box([5, 0.5], 9, "Day 10: buried in the endometrium", 2, "good"),
  ],
);

/** C09 idea: the pregnancy, week by week. */
export const pregnancyTimeline = fig(
  "A bar of the 38 weeks after fertilization: gastrulation begins on about day 8; embryo for the first 8 weeks, then foetus; first trimester to week 12, second to week 26, third to birth; the placenta links mother and foetus throughout",
  4.4,
  [
    { kind: "point", at: [0.49, 3.75], step: 1 },
    text([0.49, 3.75], "gastrulation begins (day 8)", "e", 1, "accent"),
    box([1.211, 3.0], 2.021, "embryo", 2),
    box([6.011, 3.0], 7.579, "foetus", 2, "good"),
    box([1.716, 2.2], 3.031, "1st trimester", 2, "muted"),
    box([5.0, 2.2], 3.537, "2nd trimester", 2, "muted"),
    box([8.284, 2.2], 3.032, "3rd trimester", 2, "muted"),
    text([0.2, 1.85], "0", "s", 2),
    text([2.221, 1.85], "8", "s", 2),
    text([3.231, 1.85], "12", "s", 2),
    text([6.768, 1.85], "26", "s", 2),
    text([9.8, 1.85], "38 weeks", "sw", 2),
    box([5, 0.6], 9.6, "placenta: links mother and foetus", 3, "good"),
  ],
);

/** C10 Labour: the signals that lead to birth. */
export const labourFlow = fig(
  "Top to bottom: the mature foetus releases ACTH and corticosteroids; the estrogen-progesterone ratio rises; oxytocin drives strong uterine contractions; birth. Relaxin, softening the pubic ligaments, helps birth",
  5.8,
  [
    box([5, 5.2], 9, "Mature foetus: ACTH + corticosteroids", 1),
    arrow([5, 4.85], [5, 4.45], 2),
    box([5, 4.1], 9, "Estrogen–progesterone ratio rises", 2),
    arrow([5, 3.75], [5, 3.35], 3),
    box([5, 3.0], 9, "Oxytocin: strong uterine contractions", 3),
    arrow([5, 2.65], [5, 2.25], 3),
    box([5, 1.9], 2.6, "Birth", 3, "good"),
    arrow([5, 0.95], [5, 1.55], 4),
    box([5, 0.6], 9, "Relaxin softens the pubic ligaments", 4, "muted"),
  ],
);

/** C11 idea: reproductive health, the RCH programme, and the two kinds of contraceptive. */
export const contraceptiveTree = fig(
  "Reproductive health, served by the RCH programme of awareness and care. Contraceptives are temporary (rhythm method, barriers, IUDs, pills) or permanent (vasectomy, tubectomy)",
  5.6,
  [
    box([5, 5.0], 5, "Reproductive health", 1),
    arrow([5, 4.65], [5, 4.25], 2),
    box([5, 3.9], 7.6, "RCH programme: awareness + care", 2, "muted"),
    arrow([5, 3.55], [5, 3.15], 3),
    box([5, 2.8], 4, "Contraceptives", 3),
    arrow([4.0, 2.45], [2.9, 1.95], 3),
    arrow([6.0, 2.45], [7.1, 1.95], 3),
    box([2.6, 1.6], 3.6, "Temporary", 3, "good"),
    box([7.4, 1.6], 3.6, "Permanent", 3, "bad"),
    text([2.6, 1.15], "rhythm, barriers,", "s", 3),
    text([2.6, 0.7], "IUDs, pills", "s", 3),
    text([7.4, 1.15], "vasectomy,", "s", 3),
    text([7.4, 0.7], "tubectomy", "s", 3),
  ],
);

/** C12 idea: infertility, its help and one of its causes. */
export const infertilityIdea = fig(
  "Infertility: no conception after a year of trying. ART helps (IVF, ZIFT, GIFT, artificial insemination); STDs can cause it",
  4.2,
  [
    box([5, 3.6], 8.8, "Infertility: no conception after a year", 1),
    arrow([6.4, 3.25], [7.4, 2.0], 2, "good"),
    box([7.4, 1.65], 4.6, "ART helps", 2, "good"),
    text([7.4, 1.2], "IVF, ZIFT, GIFT, AI", "s", 2),
    arrow([2.6, 2.0], [3.6, 3.25], 3, "bad"),
    box([2.6, 1.65], 4.6, "STDs can cause it", 3, "bad"),
  ],
);

/** C12 ART: what each technique puts where. */
export const artTable = fig(
  "A table of four techniques. IVF: egg and sperm meet outside the body. ZIFT: the zygote is put into the fallopian tube. GIFT: gametes go into the tube and meet there. AI: sperms are placed in the female tract",
  4.2,
  [
    box([1.2, 3.6], 2.0, "IVF", 1),
    box([6.15, 3.6], 7.6, "egg + sperm meet outside the body", 1, "muted"),
    box([1.2, 2.6], 2.0, "ZIFT", 2),
    box([6.15, 2.6], 7.6, "zygote put into the fallopian tube", 2, "muted"),
    box([1.2, 1.6], 2.0, "GIFT", 3),
    box([6.15, 1.6], 7.6, "gametes into the tube; meet there", 3, "muted"),
    box([1.2, 0.6], 2.0, "AI", 4),
    box([6.15, 0.6], 7.6, "sperms placed in the female tract", 4, "muted"),
  ],
);

/** C12 STDs: each disease and its cause. */
export const stdTable = fig(
  "A table: gonorrhoea, the bacterium Neisseria gonorrhoeae; syphilis, the bacterium Treponema pallidum; genital herpes, warts and AIDS, viruses",
  3.2,
  [
    box([2.25, 2.6], 4.3, "Gonorrhoea", 1),
    box([7.2, 2.6], 5.4, "bacterium N. gonorrhoeae", 1, "muted"),
    box([2.25, 1.6], 4.3, "Syphilis", 2),
    box([7.2, 1.6], 5.4, "bacterium T. pallidum", 2, "muted"),
    box([2.25, 0.6], 4.3, "Herpes, warts, AIDS", 3, "bad"),
    box([7.2, 0.6], 5.4, "viruses", 3, "bad"),
  ],
);

/** C12 worked: IVF, step by step. */
export const ivfFlow = fig(
  "IVF: egg and sperm meet in a glass plate; a zygote or early embryo forms; it is transferred into the fallopian tube",
  3.4,
  [
    box([5, 2.8], 9, "IVF: egg + sperm meet in a glass plate", 1),
    arrow([5, 2.45], [5, 2.05], 2),
    box([5, 1.7], 6, "zygote / early embryo", 2, "muted"),
    arrow([5, 1.35], [5, 0.95], 2),
    box([5, 0.6], 9, "transferred into the fallopian tube", 2, "good"),
  ],
);

/** C11 addition: amniocentesis (UP Board's papers, 2026-12-30). */
export const amniocentesis = D.fig("A needle takes a little amniotic fluid, which has cells of the foetus in it. The cells are grown and their chromosomes checked for disorders such as Down's syndrome. Using it to find the sex is banned", 6.8,
  D.tag([5, 6.1], "needle takes amniotic fluid", { step: 1 }), D.arrow([5, 5.65], [5, 4.95], { step: 2 }), D.tag([5, 4.5], "cells of the foetus grown", { step: 2, tone: "accent" }),
  D.arrow([5, 4.05], [5, 3.35], { step: 3 }), D.tag([5, 2.9], "chromosomes checked", { step: 3, tone: "good" }), D.text([5, 2.1], "e.g. for Down's syndrome", { step: 3, tone: "muted" }),
  D.text([5, 1], "to find the sex: banned", { step: 4, tone: "bad" }));
