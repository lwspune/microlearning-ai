import * as D from "../../../figures/draw.ts";
import { BALBHARATI_XII_BIO, bookFigure, mark } from "../../../figures/book.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Molecular Basis of Inheritance. Complex pictures are the textbook's own (Balbharati Std XII
 * Biology, chapter 4); simple schematics, flows and charts are drawn here with the book's labels and terms.
 * Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];

const box = (at: Pt, w: number, h: number, label?: string, tone?: Tone, step?: number): FigureElement => ({
  kind: "box", at, w, h, ...(label && { label }), ...(tone && { tone }), ...(step && { step }),
});
const arrow = (from: Pt, to: Pt, tone?: Tone, step?: number): FigureElement => ({
  kind: "vector", from, to, ...(tone && { tone }), ...(step && { step }),
});
const seg = (from: Pt, to: Pt, tone?: Tone, step?: number): FigureElement => ({
  kind: "segment", from, to, ...(tone && { tone }), ...(step && { step }),
});
const text = (at: Pt, label: string, labelAt: At = "n", step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label", at, label, labelAt, tone, ...(step && { step }),
});
const at = (step: number, els: FigureElement[]): FigureElement[] => els.map((e) => ({ ...e, step }));
const fig = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({
  alt, axes: "none", view: { x: [0, 10], y }, elements,
});
const book = (src: string, ratio: number, n: string, alt: string, marks: FigureElement[] = []): Figure =>
  bookFigure({ src: `/figures/molecular-basis-of-inheritance/${src}.webp`, ratio, book: BALBHARATI_XII_BIO, fig: `Fig. ${n}`, alt, marks });

/* ---------- C01 DNA is the genetic material ---------- */

export const geneticMaterial = fig(
  "Three boxes: store, copy, pass on. Below, two candidates, DNA and protein. At the bottom, three experiments in order, Griffith 1928, Avery 1944 and Hershey–Chase 1952, with an arrow up to DNA; protein is crossed out",
  [0, 6],
  [
    ...at(1, [box([1.7, 5.3], 2.4, 0.7, "store"), box([5, 5.3], 2.4, 0.7, "copy"), box([8.3, 5.3], 2.4, 0.7, "pass on")]),
    ...at(2, [box([3, 3.5], 2.2, 0.7, "DNA?", "good"), box([7, 3.5], 2.6, 0.7, "Protein?", "muted")]),
    ...at(3, [
      box([1.4, 1.4], 2.2, 0.7, "Griffith"),
      box([4.3, 1.4], 2.0, 0.7, "Avery"),
      box([7.9, 1.4], 3.4, 0.7, "Hershey–Chase"),
      arrow([2.5, 1.4], [3.3, 1.4]),
      arrow([5.3, 1.4], [6.2, 1.4]),
      text([1.4, 0.9], "1928", "s"),
      text([4.3, 0.9], "1944", "s"),
      text([7.9, 0.9], "1952", "s"),
      arrow([3.9, 1.8], [3.15, 3.1], "good"),
      seg([5.6, 3.1], [8.4, 3.9], "bad"),
      seg([5.6, 3.9], [8.4, 3.1], "bad"),
    ]),
  ],
);

export const griffith = book("griffith", 1.208, "4.1",
  "The textbook's Griffith experiment: four mice injected with rough strain (alive), smooth strain (dead), heat-killed smooth strain (alive), and rough strain with heat-killed smooth strain (dead)",
  [mark([2.28, 7.22], 4.2, 0.91, 1), mark([8.65, 7.42], 2.54, 1.42, 2), mark([8.75, 0.29], 1.9, 0.39, 2)]);

export const avery = book("avery", 1.757, "4.2",
  "The textbook's Avery experiment: rough strain R mixed with heat-killed smooth strain S; with protease added the mouse is dead, with DNase added the mouse is alive",
  [mark([4.35, 4.25], 1.99, 0.44, 1), mark([7.62, 3.22], 2.28, 0.44, 2)]);

export const hersheyChase = book("hershey-chase", 0.84, "4.3",
  "The textbook's Hershey–Chase experiment: phages with sulfur-labelled protein capsules (left) and phosphorus-labelled DNA cores (right) go through infection, blending and centrifugation; phosphorus is found in the cells, sulfur only in the supernatant",
  [mark([4.94, 10.45], 2.5, 0.95, 1), mark([8.73, 10.91], 2.3, 1.45, 1), mark([7.46, 1.96], 4.6, 0.45, 2)]);

/* ---------- C02 DNA and RNA structure ---------- */

const helix = (): { strands: FigureElement[]; rungs: FigureElement[] } => {
  const k = (2 * Math.PI) / 3.1;
  const a: Pt[] = [];
  const b: Pt[] = [];
  for (let i = 0; i <= 62; i++) {
    const y = 0.4 + i * 0.1;
    const s = Math.sin(k * (y - 0.4));
    a.push([Math.round((7 + 1.7 * s) * 1000) / 1000, Math.round(y * 1000) / 1000]);
    b.push([Math.round((7 - 1.7 * s) * 1000) / 1000, Math.round(y * 1000) / 1000]);
  }
  const pairs = ["A = T", "G ≡ C", "T = A", "C ≡ G"];
  const rungs = pairs.flatMap((p, i): FigureElement[] => {
    const y = 0.4 + 0.775 + i * 1.55;
    return [seg([5.3, y], [8.7, y], "muted"), box([7, y], 1.6, 0.55, p)];
  });
  return { strands: [{ kind: "curve", points: a }, { kind: "curve", points: b }], rungs };
};

export const nucleotideHelix = (() => {
  const h = helix();
  return fig(
    "Left: a nucleotide, a phosphate joined to a sugar joined to a base. Right: a double helix of two twisting strands, with base pairs A = T, G ≡ C, T = A and C ≡ G as its rungs",
    [0, 7.2],
    [
      ...at(1, [
        box([1.6, 6.0], 2.4, 0.6, "Phosphate"),
        seg([1.6, 5.7], [1.6, 5.2]),
        box([1.6, 4.9], 1.8, 0.6, "Sugar"),
        seg([1.6, 4.6], [1.6, 4.1]),
        box([1.6, 3.8], 1.6, 0.6, "Base"),
        text([1.6, 3.3], "a nucleotide", "s"),
      ]),
      ...at(2, [...h.strands, text([7, 6.65], "double helix", "n")]),
      ...at(3, h.rungs),
    ],
  );
})();

export const antiparallel = fig(
  "Two DNA strands side by side: the left runs 5′ to 3′ downwards, the right 5′ to 3′ upwards. Rungs A = T, G ≡ C and T = A join them, marked 2, 3 and 2 hydrogen bonds. The sugar is deoxyribose",
  [-1.4, 6.3],
  [
    ...at(1, [
      arrow([3, 5.5], [3, 0.6]),
      arrow([7, 0.6], [7, 5.5]),
      text([3, 5.6], "5′", "n", undefined, "accent"),
      text([3, 0.5], "3′", "s", undefined, "accent"),
      text([7, 0.5], "5′", "s", undefined, "accent"),
      text([7, 5.6], "3′", "n", undefined, "accent"),
    ]),
    ...at(2, [
      seg([3, 4.5], [7, 4.5], "muted"), box([5, 4.5], 1.8, 0.6, "A = T"), text([7.3, 4.5], "2 H-bonds", "e"),
      seg([3, 3.0], [7, 3.0], "muted"), box([5, 3.0], 1.8, 0.6, "G ≡ C"), text([7.3, 3.0], "3 H-bonds", "e"),
      seg([3, 1.5], [7, 1.5], "muted"), box([5, 1.5], 1.8, 0.6, "T = A"), text([7.3, 1.5], "2 H-bonds", "e"),
    ]),
    text([5, -1.25], "amount: A = T and G = C", "n", 3, "accent"),
    text([2.7, 3.0], "deoxyribose", "w", 4),
  ],
);

export const rnaStrand = fig(
  "One RNA strand with ribose sugar, 5′ to 3′, carrying the bases A, U, G, C, U; the two U bases are picked out: uracil in place of thymine. Below, three kinds of RNA: mRNA, tRNA and rRNA",
  [0, 5],
  [
    ...at(1, [
      seg([1.0, 3.9], [9.0, 3.9]),
      text([0.9, 3.9], "5′", "w", undefined, "accent"),
      text([9.1, 3.9], "3′", "e", undefined, "accent"),
      text([5, 4.15], "single strand, ribose sugar", "n"),
      ...[1.8, 3.4, 5.0, 6.6, 8.2].map((x): FigureElement => seg([x, 3.9], [x, 3.5])),
      box([1.8, 3.2], 1.0, 0.6, "A"),
      box([3.4, 3.2], 1.0, 0.6, "U", "good"),
      box([5.0, 3.2], 1.0, 0.6, "G"),
      box([6.6, 3.2], 1.0, 0.6, "C"),
      box([8.2, 3.2], 1.0, 0.6, "U", "good"),
    ]),
    text([5, 2.25], "uracil (U) in place of thymine; U pairs with A", "n", 2, "good"),
    ...at(3, [box([1.8, 1.0], 2.2, 0.7, "mRNA"), box([5, 1.0], 2.2, 0.7, "tRNA"), box([8.2, 1.0], 2.2, 0.7, "rRNA")]),
  ],
);

export const chargaffBar = fig(
  "A bar for all the bases of the DNA, 100%: guanine 18% and cytosine 18% make 36%; adenine 32% and thymine 32% make the other 64%",
  [0, 3.2],
  [
    ...at(1, [
      box([1.31, 2.2], 1.62, 1.0, "G 18%", "muted"),
      box([2.93, 2.2], 1.62, 1.0, "C 18%", "muted"),
      text([2.12, 1.55], "G + C = 36%", "s", undefined, "accent"),
    ]),
    ...at(2, [
      box([5.18, 2.2], 2.88, 1.0, "A 32%", "good"),
      box([8.06, 2.2], 2.88, 1.0, "T 32%", "good"),
      text([6.62, 1.55], "A + T = 64%", "s", undefined, "good"),
    ]),
  ],
);

/* ---------- C03 DNA packaging ---------- */

export const beadsOnString = book("beads-on-string", 1.811, "4.7 A",
  "The textbook's beads-on-string, magnified: DNA wound around histone proteins forms nucleosomes, joined by linker DNA",
  [mark([3.58, 0.27], 6.62, 0.44, 1), mark([4.82, 5.16], 2.31, 0.44, 3)]);

export const nucleosome = book("nucleosome", 1.452, "4.5",
  "The textbook's nucleosome: an octamer of histones H2A, H2B, H3 and H4, with DNA wrapped around it and H1 histone holding the DNA where it enters and leaves",
  [mark([3.83, 0.37], 4.45, 0.52, 1), mark([9.22, 1.95], 1.12, 0.52, 2), mark([8.68, 4.23], 2.3, 0.52, 3)]);

const tangle = (cx: number, cy: number): FigureElement => {
  const pts: Pt[] = [];
  for (let i = 0; i <= 240; i++) {
    const t = (i / 240) * 2 * Math.PI;
    pts.push([Math.round((cx + 1.2 * Math.sin(5 * t)) * 1000) / 1000, Math.round((cy + 1.0 * Math.sin(6 * t + 0.7)) * 1000) / 1000]);
  }
  return { kind: "curve", points: pts };
};
const looseWave = (): FigureElement => {
  const pts: Pt[] = [];
  for (let i = 0; i <= 42; i++) {
    const x = 0.4 + i * 0.1;
    pts.push([Math.round(x * 1000) / 1000, Math.round((2.6 + 0.6 * Math.sin(2 * x)) * 1000) / 1000]);
  }
  return { kind: "curve", points: pts };
};

export const chromatin = fig(
  "Left: euchromatin, a loose open thread, lightly stained and active. Right: heterochromatin, the thread tightly tangled, darkly stained and inactive",
  [0.4, 4.8],
  [
    ...at(1, [looseWave(), text([2.5, 4.0], "Euchromatin", "n", undefined, "accent"), text([2.5, 1.3], "loose, light, active", "s")]),
    ...at(2, [tangle(7.5, 2.6), text([7.5, 4.0], "Heterochromatin", "n", undefined, "accent"), text([7.5, 1.3], "dense, dark, inactive", "s")]),
  ],
);

export const polymeraseBlocked = fig(
  "A tightly tangled thread of heterochromatin, densely packed; RNA polymerase on the left, its arrow stopped short of the tangle and crossed out",
  [0.4, 4.6],
  [
    tangle(7.3, 2.5),
    text([7.3, 3.9], "Heterochromatin", "n", undefined, "accent"),
    text([7.3, 1.2], "densely packed", "s", 1),
    ...at(2, [
      box([1.9, 2.5], 3.2, 0.7, "RNA polymerase", "muted"),
      arrow([3.6, 2.5], [5.2, 2.5], "bad"),
      seg([5.4, 2.2], [5.9, 2.8], "bad"),
      seg([5.4, 2.8], [5.9, 2.2], "bad"),
    ]),
  ],
);

/* ---------- C04 DNA replication ---------- */

const tube = (x: number, bands: [number, Tone][]): FigureElement[] => [
  box([x, 3.6], 1.0, 3.0, undefined, "muted"),
  ...bands.map(([y, tone]): FigureElement => box([x, y], 1.0, 0.22, undefined, tone)),
];

export const meselson = fig(
  "Drawn after the textbook's Fig. 4.9: three centrifuge tubes. ¹⁵N-DNA gives one heavy band (¹⁵N ¹⁵N). After 20 min in ¹⁴N, generation I gives one hybrid band (¹⁴N ¹⁵N). After 40 min, generation II gives a light band (¹⁴N ¹⁴N) and a hybrid band",
  [0.2, 6.3],
  [
    ...tube(1.3, [[2.7, "bad"]]),
    text([1.3, 5.6], "¹⁵N-DNA", "n"),
    text([1.3, 1.6], "¹⁵N ¹⁵N", "s", undefined, "accent"),
    text([1.3, 0.95], "Heavy", "s"),
    ...at(2, [
      ...tube(4.6, [[3.5, "accent"]]),
      arrow([1.95, 3.6], [3.95, 3.6], "muted"),
      text([2.95, 3.7], "20 min", "n"),
      text([4.6, 5.6], "Generation I", "n"),
      text([4.6, 1.6], "¹⁴N ¹⁵N", "s", undefined, "accent"),
      text([4.6, 0.95], "Hybrid", "s"),
    ]),
    ...at(3, [
      ...tube(7.9, [[3.5, "accent"], [4.3, "good"]]),
      arrow([5.25, 3.6], [7.25, 3.6], "muted"),
      text([6.25, 3.7], "40 min", "n"),
      text([7.9, 5.6], "Generation II", "n"),
      text([7.9, 1.6], "¹⁴N ¹⁴N, ¹⁴N ¹⁵N", "s", undefined, "accent"),
      text([7.9, 0.95], "Light, Hybrid", "s"),
    ]),
  ],
);

const up = (x: number) => 3.3 + (x - 4) * 0.351;
const down = (x: number) => 2.7 - (x - 4) * 0.351;
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const lagging = (x0: number, x1: number): FigureElement[] => [
  { ...seg([x0, r3(up(x0) - 0.35)], [x0 + 0.35, r3(up(x0 + 0.35) - 0.35)], "bad"), step: 3 },
  { ...arrow([x0 + 0.35, r3(up(x0 + 0.35) - 0.35)], [x1, r3(up(x1) - 0.35)], "good"), step: 4 },
];

export const forkEnzymes = fig(
  "A replication fork: the parent double helix on the left opens at the fork into two templates. Helicase sits at the fork; topoisomerase acts on the coiled DNA ahead of it; RNA primers start each new strand; DNA polymerase builds the new strands 5′ to 3′, the leading strand towards the fork and short fragments on the other template; ligase joins the fragments",
  [0, 6],
  [
    seg([0.3, 3.3], [4, 3.3]),
    seg([0.3, 2.7], [4, 2.7]),
    ...[0.8, 1.6, 2.4, 3.2].map((x): FigureElement => seg([x, 3.3], [x, 2.7], "muted")),
    seg([4, 3.3], [9.7, r3(up(9.7))]),
    seg([4, 2.7], [9.7, r3(down(9.7))]),
    box([4.4, 3.0], 1.9, 0.55, "Helicase", "accent", 1),
    ...at(2, [box([1.8, 4.4], 3.0, 0.6, "Topoisomerase", "muted"), arrow([1.8, 4.1], [1.8, 3.45], "muted")]),
    ...lagging(5.3, 6.2),
    ...lagging(6.5, 7.7),
    ...lagging(8.0, 9.2),
    { ...seg([9.4, r3(down(9.4) + 0.35)], [9.05, r3(down(9.05) + 0.35)], "bad"), step: 3 },
    { ...arrow([9.05, r3(down(9.05) + 0.35)], [5.4, r3(down(5.4) + 0.35)], "good"), step: 4 },
    ...at(3, [text([5.5, 4.75], "RNA primer", "n"), seg([5.5, 4.75], [5.45, r3(up(5.45) - 0.25)], "muted")]),
    box([7.4, 3.0], 3.3, 0.55, "DNA polymerase", "good", 4),
    ...at(5, [text([8.1, 5.55], "Ligase", "n"), seg([8.0, 5.55], [7.85, r3(up(7.85) - 0.3)], "muted")]),
  ],
);

export const replicationFork = book("replication-fork", 1.194, "4.8",
  "The textbook's replication fork: the leading strand is built continuously along the leading template; the lagging strand is built discontinuously as Okazaki fragments, each started by an RNA primer",
  [mark([7.68, 2.05], 2.5, 2.3, 1), mark([8.18, 4.72], 2.82, 2.3, 2), mark([8.97, 7.55], 1.92, 1.03, 2)]);

export const primer = fig(
  "A template strand, 3′ to 5′. DNA polymerase sits on it but cannot start a strand alone. An RNA primer pairs with the template and gives a free 3′ end; DNA polymerase extends new DNA from it",
  [0, 3.2],
  [
    seg([0.6, 1.0], [9.4, 1.0]),
    text([0.5, 1.0], "3′", "w", undefined, "accent"),
    text([9.5, 1.0], "5′", "e", undefined, "accent"),
    text([5, 0.75], "template strand", "s"),
    box([8.0, 1.6], 3.3, 0.55, "DNA polymerase", "muted", 1),
    ...at(2, [
      box([1.9, 1.6], 2.4, 0.55, "RNA primer", "bad"),
      arrow([3.1, 1.6], [6.3, 1.6], "good"),
      text([3.1, 1.95], "3′ end", "n", undefined, "bad"),
      text([5.3, 1.95], "new DNA", "n", undefined, "good"),
    ]),
  ],
);

/* ---------- C05 Transcription ---------- */

export const templateCoding = book("template-coding", 1.097, "4.11",
  "The textbook's template and coding strands: mRNA 5′ AGUCAGUACAUG 3′ is complementary to the template strand of DNA (antisense strand) and has the same sequence as the coding strand (sense strand), with U in place of T",
  [mark([4.48, 0.92], 3.35, 1.55, 2), mark([0.95, 1.31], 1.6, 0.5, 3)]);

export const transcriptionUnit = book("transcription-unit", 3.642, "4.10",
  "The textbook's transcription unit: a promoter, the structural gene and a terminator, along the template strand and the coding strand of DNA",
  [mark([5.04, 1.45], 2.99, 0.47, 1), mark([2.16, 0.36], 1.86, 0.47, 2), mark([5.11, 2.31], 3.17, 0.47, 3), mark([8.12, 0.33], 2.22, 0.47, 4)]);

export const hnrnaProcessing = book("hnrna-processing", 1.314, "4.12",
  "The textbook's processing of hnRNA: the transcript with exons and introns gets a cap at its 5′ end, a poly A tail at its 3′ end, and loses its introns by RNA splicing, leaving messenger RNA",
  [mark([4.06, 5.22], 1.16, 0.43, 1), mark([3.19, 4.38], 0.91, 0.43, 1), mark([0.94, 5.32], 1.6, 0.43, 2), mark([8.15, 2.74], 1.96, 0.43, 3), mark([5.6, 4.15], 2.47, 0.43, 4)]);

const exonX = [1.25, 3.75, 6.25, 8.75];
export const splicing = fig(
  "An hnRNA of four exons E1 to E4 with introns I1 to I3 between them. Splicing cuts out the introns and joins the four exons into mRNA",
  [0, 4.4],
  [
    text([5, 3.6], "hnRNA", "n"),
    ...exonX.map((x, i): FigureElement => box([x, 3.2], 1.4, 0.6, `E${i + 1}`)),
    ...[2.5, 5.0, 7.5].map((x, i): FigureElement => box([x, 3.2], 1.1, 0.6, `I${i + 1}`, "bad")),
    ...at(1, [arrow([5, 2.7], [5, 1.85]), text([5.15, 2.3], "splicing", "e")]),
    ...at(2, [...[2.9, 4.3, 5.7, 7.1].map((x, i): FigureElement => box([x, 1.3], 1.4, 0.6, `E${i + 1}`)), text([5, 0.85], "mRNA", "s")]),
  ],
);

/* ---------- C06 Genetic code ---------- */

const baseRow = (bases: string, y: number, x0: number, gap: number): FigureElement[] =>
  [...bases].map((b, i): FigureElement => box([r3(x0 + i * 0.9 + Math.floor(i / 3) * gap), y], 0.9, 0.6, b));

export const codons = fig(
  "An mRNA, 5′ AUG GCU UAA 3′, read in triplets: AUG codes for Met, GCU for Ala, and UAA is a stop codon. There are 4³ = 64 codons: 61 for amino acids and 3 stops",
  [0, 5],
  [
    ...baseRow("AUGGCUUAA", 3.4, 1.0, 0.4),
    text([0.5, 3.4], "5′", "w", undefined, "accent"),
    text([9.5, 3.4], "3′", "e", undefined, "accent"),
    ...at(1, [
      arrow([1.9, 3.05], [1.9, 2.25]), box([1.9, 1.9], 1.4, 0.6, "Met", "good"),
      arrow([5.0, 3.05], [5.0, 2.25]), box([5.0, 1.9], 1.4, 0.6, "Ala", "good"),
      arrow([8.1, 3.05], [8.1, 2.25]), box([8.1, 1.9], 1.4, 0.6, "Stop", "bad"),
    ]),
    ...at(2, [seg([0.6, 3.9], [3.2, 3.9], "accent"), text([1.9, 4.05], "codon = 3 bases", "n", undefined, "accent")]),
    text([5, 0.75], "4³ = 64 codons: 61 amino acids + 3 stops", "n", 3, "accent"),
  ],
);

export const codeFeatures = fig(
  "The bases GCUGCCGCA written with no gaps, read as three codons GCU, GCC and GCA; each base belongs to one codon only. All three codons code for alanine: the code is degenerate",
  [0.6, 6],
  [
    ...baseRow("GCUGCCGCA", 4.6, 1.4, 0),
    ...at(1, [
      seg([1.05, 4.05], [3.55, 4.05], "accent"), text([2.3, 3.95], "codon 1", "s"),
      seg([3.75, 4.05], [6.25, 4.05], "accent"), text([5.0, 3.95], "codon 2", "s"),
      seg([6.45, 4.05], [8.95, 4.05], "accent"), text([7.7, 3.95], "codon 3", "s"),
    ]),
    text([5, 5.05], "commaless: no gaps between codons", "n", 2),
    text([5, 3.05], "non-overlapping: each base in one codon", "s", 3),
    ...at(4, [
      arrow([2.3, 2.3], [4.3, 1.6], "good"),
      arrow([5.0, 2.3], [5.0, 1.6], "good"),
      arrow([7.7, 2.3], [5.7, 1.6], "good"),
      box([5.0, 1.25], 1.4, 0.55, "Ala", "good"),
      text([5.9, 1.25], "degenerate", "e", undefined, "good"),
    ]),
  ],
);

const codonBox = (x: number, y: number, label: string, tone?: Tone): FigureElement => box([x, y], 1.4, 0.6, label, tone);

export const geneticCode = fig(
  "Top: the start codon AUG, with an arrow to methionine (Met). Middle: the three stop codons UAA, UAG and UGA, which code for no amino acid, so the chain ends. Bottom: the DNA codogen TAC on the template strand, with an arrow to the mRNA codon AUG copied from it",
  [0.2, 5.8],
  [
    ...at(1, [
      text([0.3, 5.0], "start codon", "e", undefined, "accent"),
      codonBox(4.0, 5.0, "AUG", "good"),
      arrow([4.8, 5.0], [5.9, 5.0], "good"),
      codonBox(6.7, 5.0, "Met", "good"),
    ]),
    ...at(2, [
      text([0.3, 3.3], "stop codons", "e", undefined, "accent"),
      codonBox(4.0, 3.3, "UAA", "bad"),
      codonBox(5.6, 3.3, "UAG", "bad"),
      codonBox(7.2, 3.3, "UGA", "bad"),
      text([5.6, 2.85], "no amino acid: the chain ends", "s"),
    ]),
    ...at(3, [
      text([0.3, 1.2], "DNA codogen", "e", undefined, "accent"),
      codonBox(4.0, 1.2, "TAC"),
      arrow([4.8, 1.2], [5.9, 1.2]),
      codonBox(6.7, 1.2, "AUG"),
      text([4.0, 0.85], "template DNA", "s"),
      text([6.7, 0.85], "mRNA codon", "s"),
    ]),
  ],
);

export const hundredCodons = fig(
  "A row of codons, codon 1, codon 2, and so on up to codon 100, each of 3 bases and each for one amino acid; 100 × 3 = 300 bases",
  [0, 3.6],
  [
    ...at(1, [
      box([1.3, 2.6], 2.0, 0.7, "codon 1"),
      box([3.6, 2.6], 2.0, 0.7, "codon 2"),
      text([5.45, 2.6], "…", "n"),
      box([7.8, 2.6], 2.4, 0.7, "codon 100"),
      text([1.3, 2.15], "3 bases", "s"),
      text([3.6, 2.15], "3 bases", "s"),
      text([7.8, 2.15], "3 bases", "s"),
    ]),
    text([5, 0.5], "100 × 3 = 300 bases", "n", 2, "accent"),
  ],
);

/* ---------- C07 Translation ---------- */

export const trna = book("trna", 1.255, "4.14",
  "The textbook's tRNA, the adapter molecule: its cloverleaf carries an amino acid (glutamic acid) at the amino acid attachment site, and its anticodon loop pairs with the codon on mRNA",
  [mark([5.92, 7.56], 2.61, 0.43, 3), mark([4.02, 1.07], 1.84, 0.36, 3)]);

export const translation = book("translation", 0.717, "4.15",
  "The textbook's translation: a. initiation, the initiator tRNA on the smaller sub unit at the start codon, then the larger sub unit joins, with E, P and A sites; b. elongation, a peptide link forms; c. termination, the polypeptide chain and the mRNA are released",
  [mark([2.1, 12.63], 2.65, 0.43, 2), mark([1.82, 9.23], 2.95, 0.95, 2), mark([8.31, 13.335], 3.21, 0.94, 3), mark([6.94, 7.17], 1.39, 0.95, 4), mark([7.69, 0.29], 2.92, 0.43, 5)]);

export const anticodon = fig(
  "The tRNA anticodon 3′ UAC 5′. Its bases pair one to one, U with A, A with U and C with G, with the mRNA codon 5′ AUG 3′ above it",
  [0.6, 3.6],
  [
    text([2.3, 1.4], "anticodon", "w"),
    text([2.9, 1.4], "3′", "w", undefined, "accent"),
    box([3.6, 1.4], 1.2, 0.7, "U"),
    box([5.0, 1.4], 1.2, 0.7, "A"),
    box([6.4, 1.4], 1.2, 0.7, "C"),
    text([7.1, 1.4], "5′", "e", undefined, "accent"),
    ...at(1, [seg([3.6, 1.8], [3.6, 2.4], "good"), seg([5.0, 1.8], [5.0, 2.4], "good"), seg([6.4, 1.8], [6.4, 2.4], "good")]),
    ...at(2, [
      text([2.3, 2.8], "codon", "w"),
      text([2.9, 2.8], "5′", "w", undefined, "accent"),
      box([3.6, 2.8], 1.2, 0.7, "A", "good"),
      box([5.0, 2.8], 1.2, 0.7, "U", "good"),
      box([6.4, 2.8], 1.2, 0.7, "G", "good"),
      text([7.1, 2.8], "3′", "e", undefined, "accent"),
    ]),
  ],
);

/* ---------- C08 Lac operon ---------- */

export const operonMap = fig(
  "A stretch of E. coli DNA: the regulator gene i, then the promoter, the operator and the structural genes z, y and a; the promoter, operator and structural genes together form the lac operon",
  [0.7, 4.4],
  [
    seg([0.3, 3], [9.7, 3]),
    box([1.3, 3], 1.0, 0.7, "i", "muted"),
    box([3.15, 3], 2.3, 0.7, "Promoter"),
    box([5.45, 3], 2.3, 0.7, "Operator"),
    box([7.1, 3], 1.0, 0.7, "z", "good"),
    box([8.1, 3], 1.0, 0.7, "y", "good"),
    box([9.1, 3], 1.0, 0.7, "a", "good"),
    ...at(2, [seg([2.0, 2.3], [9.6, 2.3], "accent"), seg([2.0, 2.3], [2.0, 2.5], "accent"), seg([9.6, 2.3], [9.6, 2.5], "accent"), text([5.8, 2.1], "lac operon", "s", undefined, "accent")]),
    text([5, 3.75], "E. coli", "n", 3),
  ],
);

export const operonParts = fig(
  "The lac operon's parts: the regulator gene i makes the repressor protein; the promoter, where RNA polymerase binds; the operator, the switch the repressor binds; and the structural genes z, y and a",
  [0.9, 5.7],
  [
    seg([0.3, 3], [9.7, 3]),
    ...at(1, [box([1.3, 3], 1.0, 0.7, "i", "muted"), text([1.3, 2.5], "regulator", "s"), arrow([1.3, 3.4], [1.3, 4.05], "muted"), box([1.3, 4.4], 2.2, 0.6, "repressor", "bad")]),
    ...at(2, [box([3.15, 3], 2.3, 0.7, "Promoter"), box([3.4, 5.15], 3.3, 0.6, "RNA polymerase", "muted"), arrow([3.15, 4.85], [3.15, 3.45], "muted")]),
    box([5.45, 3], 2.3, 0.7, "Operator", "accent", 3),
    ...at(4, [box([7.1, 3], 1.0, 0.7, "z", "good"), box([8.1, 3], 1.0, 0.7, "y", "good"), box([9.1, 3], 1.0, 0.7, "a", "good"), text([8.1, 2.5], "structural genes", "s")]),
  ],
);

const shortRow = (y: number): FigureElement[] => [
  seg([0.6, y], [7.4, y]),
  box([2.5, y], 1.0, 0.7, "P"),
  box([3.5, y], 1.0, 0.7, "O"),
  box([4.5, y], 1.0, 0.7, "z", "good"),
  box([5.5, y], 1.0, 0.7, "y", "good"),
  box([6.5, y], 1.0, 0.7, "a", "good"),
];

export const operonSwitch = fig(
  "Drawn after the textbook's Fig. 4.16. Top, no lactose: the repressor sits on the operator O, so the genes z, y and a are off. Bottom, the inducer lactose present: it binds the repressor, which leaves the operator; RNA polymerase moves from the promoter P over the genes and makes mRNA. The lac operon is inducible, the trp operon repressible",
  [-0.1, 8.4],
  [
    ...at(1, [
      text([0.6, 7.9], "no lactose (inducer absent)", "e"),
      ...shortRow(6.2),
      box([3.5, 6.95], 2.2, 0.55, "repressor", "bad"),
      text([7.6, 6.2], "genes off", "e", undefined, "bad"),
    ]),
    ...at(2, [
      text([0.6, 4.65], "lactose (inducer) present", "e"),
      ...shortRow(2.2),
      box([2.5, 3.9], 4.8, 0.55, "Inactivated repressor", "muted"),
      box([5.0, 2.95], 3.3, 0.55, "RNA polymerase", "accent"),
      arrow([4.0, 1.45], [7.0, 1.45], "good"),
      text([7.1, 1.45], "mRNA", "e", undefined, "good"),
      text([7.6, 2.2], "genes on", "e", undefined, "good"),
    ]),
    text([5, 0.15], "lac: inducible; trp: repressible", "n", 3, "accent"),
  ],
);

export const operonMutant = fig(
  "A mutant repressor that cannot bind the operator stays off it, so the operator O is free; RNA polymerase moves from the promoter P over the genes z, y and a and makes mRNA all the time",
  [0.5, 4.6],
  [
    ...shortRow(2.2),
    box([2.0, 4.0], 3.7, 0.55, "mutant repressor", "bad"),
    ...at(1, [seg([3.0, 3.6], [4.0, 2.7], "bad"), seg([3.0, 2.7], [4.0, 3.6], "bad"), text([3.5, 1.7], "operator free", "s")]),
    ...at(2, [
      box([6.0, 2.95], 3.3, 0.55, "RNA polymerase", "accent"),
      arrow([4.6, 0.85], [7.0, 0.85], "good"),
      text([7.1, 0.85], "mRNA", "e", undefined, "good"),
      text([7.6, 2.2], "always on", "e", undefined, "good"),
    ]),
  ],
);

/* ---------- C09 Genome and HGP ---------- */

const genomeRow = (y: number, name: string, len: number, value: string, tone: Tone, step?: number): FigureElement[] => [
  text([0.3, y], name, "e", step, "accent"),
  box([r3(2.6 + Math.max(len, 0.06) / 2), y], r3(Math.max(len, 0.06)), 0.45, undefined, tone, step),
  text([r3(2.6 + Math.max(len, 0.06) + 0.15), y], value, "e", step),
];

export const genomeSizes = fig(
  "Drawn from the textbook's Table 4.17: genome size in base pairs as bars to scale. Human 3 billion, mouse 2.9 billion, fruit fly 165 million, yeast 12 million, E. coli 4.6 million",
  [0.6, 5.4],
  [
    text([5, 4.95], "genome size (base pairs)", "n"),
    ...genomeRow(4.3, "Human", 5.0, "3 billion", "good"),
    ...genomeRow(3.5, "Mouse", 4.83, "2.9 billion", "accent", 2),
    ...genomeRow(2.7, "Fruit fly", 0.275, "165 million", "accent", 2),
    ...genomeRow(1.9, "Yeast", 0.02, "12 million", "accent", 2),
    ...genomeRow(1.1, "E. coli", 0.008, "4.6 million", "accent", 2),
  ],
);

const snpRow = (y: number, bases: string, name: string): FigureElement[] => [
  text([3.0, y], name, "w"),
  ...[...bases].map((b, i): FigureElement => box([r3(3.5 + i * 0.6), y], 0.6, 0.55, b, i === 3 ? "bad" : "muted")),
];

export const hgp = fig(
  "Top: the Human Genome Project, begun in 1990 and completed in 2003. Middle: the genome as a bar of 3 × 10⁹ base pairs, with a thin sliver, less than 2%, that codes for proteins. Bottom: two people's DNA, ATGCAT and ATGTAT, differ at one base: an SNP",
  [-0.2, 5.8],
  [
    ...at(1, [box([2.2, 5.2], 2.8, 0.6, "1990: began"), arrow([3.7, 5.2], [5.5, 5.2]), box([7.4, 5.2], 3.6, 0.6, "2003: completed")]),
    box([5, 3.8], 9.0, 0.6, "3 × 10⁹ base pairs", "muted", 2),
    ...at(3, [box([0.59, 3.8], 0.18, 0.6, undefined, "good"), text([0.5, 3.35], "< 2% codes for proteins", "se", undefined, "good")]),
    ...at(4, [...snpRow(1.9, "ATGCAT", "person 1"), ...snpRow(1.1, "ATGTAT", "person 2"), text([5.3, 0.7], "SNP", "s", undefined, "bad")]),
  ],
);

export const codingShare = fig(
  "The genome as a bar of 3 × 10⁹ base pairs, with a sliver of 2% that codes for proteins: 0.02 × 3 × 10⁹ = 6 × 10⁷ base pairs",
  [0.3, 3.2],
  [
    box([5, 2.4], 9.0, 0.7, "3 × 10⁹ base pairs", "muted"),
    ...at(1, [box([0.68, 2.4], 0.36, 0.7, undefined, "good"), text([0.6, 1.9], "2%: 0.02 × 3 × 10⁹", "se", undefined, "good")]),
    text([0.6, 1.1], "= 6 × 10⁷ base pairs", "se", 2, "accent"),
  ],
);

/* ---------- C10 DNA fingerprinting ---------- */

const vntrRow = (y: number, name: string, n: number): FigureElement[] => [
  text([0.2, y], name, "e"),
  box([2.8, y], 0.8, 0.55, undefined, "muted"),
  ...Array.from({ length: n }, (_, i): FigureElement => box([r3(3.55 + i * 0.7), y], 0.7, 0.55, undefined, "accent", 2)),
  box([r3(3.2 + n * 0.7 + 0.4), y], 0.8, 0.55, undefined, "muted"),
  text([r3(3.2 + n * 0.7 + 1.0), y], `${n} repeats`, "e", 2),
];

export const vntr = fig(
  "The same stretch of DNA in two people: person A has the short sequence repeated 3 times, person B 5 times. These variable number tandem repeats (VNTRs) make the stretch a different length in each person. Developed by Alec Jeffreys, 1984",
  [0.2, 4.4],
  [
    ...vntrRow(3.5, "person A", 3),
    ...vntrRow(2.2, "person B", 5),
    text([5, 0.9], "Alec Jeffreys, 1984", "n", 3, "accent"),
  ],
);

const steps: [string, string][] = [
  ["DNA extraction", "sample"],
  ["Restriction digestion", "DNA fragments"],
  ["Electrophoresis", "bands by length"],
  ["Southern blotting", "onto a membrane"],
  ["Hybridization", "labelled probe"],
  ["X-ray", "band pattern"],
];

export const fingerprintSteps = fig(
  "Drawn after the textbook's Fig. 4.18: DNA fingerprinting as a flow. DNA extraction from the sample; restriction digestion into DNA fragments; electrophoresis sorts them into bands by length; Southern blotting moves them onto a membrane; hybridization with a labelled probe; an X-ray shows the band pattern",
  [0.2, 6.3],
  steps.flatMap(([b, side], i): FigureElement[] => {
    const y = r3(5.8 - i * 1.0);
    const step = Math.min(i + 1, 5);
    return [
      box([3.0, y], 4.8, 0.6, b, i === 5 ? "good" : "accent", step),
      text([5.7, y], side, "e", step),
      ...(i < 5 ? [arrow([3.0, r3(y - 0.3)], [3.0, r3(y - 0.7)], "muted", step + (i === 4 ? 0 : 1))] : []),
    ];
  }),
);

export const pcrUses = fig(
  "PCR doubles the DNA each cycle: 1 copy, 2 copies, 4 copies, 8 copies. Below, its uses: forensics, paternity disputes and identifying remains",
  [0.4, 4.2],
  [
    ...at(1, [
      text([5, 3.6], "PCR: copies double each cycle", "n"),
      box([1.1, 3.0], 1.9, 0.6, "1 copy"),
      box([3.6, 3.0], 1.9, 0.6, "2 copies"),
      box([6.1, 3.0], 1.9, 0.6, "4 copies"),
      box([8.6, 3.0], 1.9, 0.6, "8 copies"),
      arrow([2.05, 3.0], [2.65, 3.0]),
      arrow([4.55, 3.0], [5.15, 3.0]),
      arrow([7.05, 3.0], [7.65, 3.0]),
    ]),
    ...at(2, [box([1.6, 1.3], 2.6, 0.7, "Forensics", "good"), box([5.0, 1.3], 2.6, 0.7, "Paternity", "good"), box([8.4, 1.3], 2.6, 0.7, "Remains", "good")]),
  ],
);

const band = (x: number, y: number, tone: Tone, step?: number): FigureElement => box([x, y], 1.4, 0.2, undefined, tone, step);

export const paternityGel = fig(
  "Three gel lanes: mother, child and man. The child has four bands: two at the same places as the mother's bands, and two at the same places as the man's",
  [0.3, 5.5],
  [
    box([2, 2.6], 1.9, 4.2, undefined, "muted"),
    box([5, 2.6], 1.9, 4.2, undefined, "muted"),
    box([8, 2.6], 1.9, 4.2, undefined, "muted"),
    text([2, 4.85], "Mother", "n", undefined, "accent"),
    text([5, 4.85], "Child", "n", undefined, "accent"),
    text([8, 4.85], "Man", "n", undefined, "accent"),
    ...[4.1, 3.0, 2.2, 1.2].map((y) => band(2, y, "accent")),
    ...[3.6, 2.6, 1.7, 0.9].map((y) => band(8, y, "good")),
    band(5, 4.1, "accent", 1),
    band(5, 2.2, "accent", 1),
    band(5, 3.6, "good", 2),
    band(5, 1.7, "good", 2),
  ],
);

/* ---------- C09 and C10 additions: bioinformatics and DNA polymorphism (UP Board's papers, 2026-12-30) ---------- */
export const bioinformatics = D.fig("The genome project's data goes into computer databases, where programs search and compare it. This finds genes, compares species and helps design drugs", 6,
  D.tag([5, 5.3], "3 billion base pairs", { step: 1 }), D.arrow([5, 4.85], [5, 4.15], { step: 2 }), D.tag([5, 3.7], "computer database", { step: 2, tone: "accent" }),
  D.arrow([3.6, 3.25], [2, 2.45], { step: 3 }), D.arrow([5, 3.25], [5, 2.45], { step: 3 }), D.arrow([6.4, 3.25], [8, 2.45], { step: 3 }),
  D.tag([1.7, 2], "find genes", { step: 3, tone: "good" }), D.box([5, 2], 2.9, 0.86, "compare DNA", { step: 3, tone: "good" }), D.tag([8.3, 2], "design drugs", { step: 3, tone: "good" }));
export const dnaPolymorphism = D.fig("The same place in three people's DNA. One base differs in person 2: an SNP. Below, a short sequence is repeated three, five and four times", 7.4,
  ["ATGCA", "ATACA", "ATGCA"].map((w, i) => [D.text([1.7, 6.5 - i * 0.85], `person ${i + 1}`, { step: 1, tone: "muted" }), ...[...w].map((b, j) => D.box([4 + j * 0.8, 6.5 - i * 0.85], 0.72, 0.72, b, { step: 1, tone: i === 1 && j === 2 ? "bad" : undefined }))]).flat(),
  D.text([5, 3.9], "one base differs: an SNP", { step: 3, tone: "bad" }),
  [3, 5, 4].map((n, i) => [D.text([1.7, 2.9 - i * 0.75], `person ${i + 1}`, { step: 3, tone: "muted" }), ...Array.from({ length: n }, (_, j) => D.box([4 + j * 0.8, 2.9 - i * 0.75], 0.74, 0.5, undefined, { step: 3, tone: "accent" }))]).flat(),
  D.text([5, 0.5], "repeats differ: VNTRs", { step: 3, tone: "accent" }));
