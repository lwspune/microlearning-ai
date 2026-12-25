import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Biotechnology: DNA strands base by base, plasmid maps, flowcharts and tables. Each figure's
 * steps match the points of the slide it sits on. Terms and facts follow the Balbharati Std XII chapter.
 */

type Tone = FigureElement["tone"];
type Side = FigureElement["labelAt"];

const st = (step?: number) => (step ? { step } : {});
const tn = (tone?: Tone) => (tone ? { tone } : {});
/** A box wide enough for its one-line label (about 0.21 units a character). */
const fit = (label: string) => Math.round((label.length * 0.21 + 0.6) * 100) / 100;
const box = (at: Pt, label: string, step?: number, tone?: Tone, w = fit(label), h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...st(step), ...tn(tone) });
const frame = (at: Pt, w: number, h: number, step?: number, tone?: Tone): FigureElement => ({ kind: "box", at, w, h, ...st(step), ...tn(tone) });
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...st(step), ...tn(tone) });
const seg = (from: Pt, to: Pt, step?: number, tone?: Tone, dashed?: boolean): FigureElement => ({ kind: "segment", from, to, ...(dashed && { dashed }), ...st(step), ...tn(tone) });
const text = (at: Pt, label: string, step?: number, labelAt: Side = "n", tone?: Tone): FigureElement => ({ kind: "label", at, label, labelAt, ...st(step), ...tn(tone) });
const dot = (at: Pt, step?: number, tone?: Tone, hollow?: boolean, label?: string): FigureElement => ({
  kind: "point", at, ...(hollow && { hollow }), ...(label && { label, labelAt: "e" as const }), ...st(step), ...tn(tone),
});
const fig = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });

/** Boxes down the page at `x`, joined by arrows; each arrow shows with the box it points to. */
function vflow(x: number, top: number, gap: number, items: [label: string, step?: number, tone?: Tone][]): FigureElement[] {
  return items.flatMap(([label, step, tone], i) => {
    const y = top - i * gap;
    const b = box([x, y], label, step, tone);
    return i === 0 ? [b] : [arrow([x, y + gap - 0.33], [x, y + 0.33], step), b];
  });
}

/** One strand, one small box per base, from `x0` every `dx`. */
const bases = (x0: number, y: number, seq: string, dx: number, step?: number, tone?: Tone, w = 0.5): FigureElement[] =>
  [...seq].map((b, i) => box([x0 + i * dx, y], b, step, tone, w, 0.5));

const PAIR: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
const complement = (seq: string) => [...seq].map((b) => PAIR[b]).join("");

// ---- C01 Restriction enzymes ------------------------------------------------------------------------------

/** "Recognition sites": the EcoRI site on both strands, the three example sites, then the staggered cut. */
export const recognitionSite = fig(
  "The EcoRI site GAATTC on the top strand, 5′ to 3′, over its complement CTTAAG on the bottom strand. Step 1: arrows show each strand read 5′ to 3′ gives GAATTC. Step 2: the sites of EcoRI (GAATTC), Hind III (AAGCTT) and Alu I (AGCT). Step 3: a dashed zigzag cut between G and A on each strand, cutting both strands",
  [0, 4.9],
  [
    ...bases(1.2, 3.3, "GAATTC", 0.75, undefined, undefined, 0.62),
    ...bases(1.2, 2.1, "CTTAAG", 0.75, undefined, undefined, 0.62),
    text([0.85, 3.3], "5′", undefined, "w"),
    text([5.3, 3.3], "3′", undefined, "e"),
    text([0.85, 2.1], "3′", undefined, "w"),
    text([5.3, 2.1], "5′", undefined, "e"),
    arrow([1.2, 4.05], [4.95, 4.05], 1, "muted"),
    text([3.08, 4.05], "5′ → 3′", 1, "n", "muted"),
    arrow([4.95, 1.25], [1.2, 1.25], 1, "muted"),
    text([3.08, 1.25], "5′ → 3′", 1, "s", "muted"),
    text([7.75, 4.0], "palindromic sites", 1, "n", "muted"),
    text([7.75, 3.3], "EcoRI: GAATTC", 2),
    text([7.75, 2.6], "Hind III: AAGCTT", 2),
    text([7.75, 1.9], "Alu I: AGCT", 2),
    seg([1.575, 3.75], [1.575, 2.7], 3, "bad", true),
    seg([1.575, 2.7], [4.575, 2.7], 3, "bad", true),
    seg([4.575, 2.7], [4.575, 1.65], 3, "bad", true),
    text([7.75, 1.0], "cuts both strands", 3, "n", "bad"),
  ],
);

/** "Ends": EcoRI's staggered cut leaves sticky ends, Alu I's straight cut blunt ends. */
export const stickyBlunt = fig(
  "Step 1: EcoRI's cut pieces: on the left, G over CTTAA; on the right, AATTC over G, so each piece has four unpaired bases, sticky ends. Step 2: Alu I's cut pieces: AG over TC and CT over GA, paired to the end, blunt ends. Step 3: the unpaired AATT and TTAA are outlined: they match and can pair",
  [0.6, 5.1],
  [
    ...bases(0.9, 4.5, "G", 0.6, 1),
    ...bases(0.9, 3.9, "CTTAA", 0.6, 1),
    ...bases(4.1, 4.5, "AATTC", 0.6, 1),
    ...bases(6.5, 3.9, "G", 0.6, 1),
    text([8.5, 4.2], "sticky ends", 1),
    text([8.5, 3.6], "EcoRI", 1, "n", "muted"),
    ...bases(0.9, 1.9, "AG", 0.6, 2),
    ...bases(0.9, 1.3, "TC", 0.6, 2),
    ...bases(3.1, 1.9, "CT", 0.6, 2),
    ...bases(3.1, 1.3, "GA", 0.6, 2),
    text([8.5, 1.6], "blunt ends", 2),
    text([8.5, 1.0], "Alu I", 2, "n", "muted"),
    frame([5.0, 4.5], 2.3, 0.7, 3, "good"),
    frame([2.4, 3.9], 2.3, 0.7, 3, "good"),
    text([5, 2.75], "matching ends pair (AATT with TTAA)", 3, "n", "good"),
  ],
);

/** Worked: is GGATCC a palindrome? */
export const palindromeCheck = fig(
  "The strand GGATCC, read 5′ to 3′. Step 1: its complement CCTAGG below it, which read 5′ to 3′ from the right is also GGATCC. Step 2: both strands read the same: a palindrome",
  [-0.6, 4.4],
  [
    ...bases(3.1, 3.0, "GGATCC", 0.76, undefined, undefined, 0.62),
    ...bases(3.1, 1.9, complement("GGATCC"), 0.76, 1, undefined, 0.62),
    text([2.75, 3.0], "5′", undefined, "w"),
    text([7.25, 3.0], "3′", undefined, "e"),
    text([2.75, 1.9], "3′", 1, "w"),
    text([7.25, 1.9], "5′", 1, "e"),
    arrow([3.1, 3.75], [6.9, 3.75], undefined, "muted"),
    text([5, 3.75], "5′ → 3′: GGATCC", undefined, "n", "muted"),
    arrow([6.9, 1.15], [3.1, 1.15], 1, "muted"),
    text([5, 1.15], "5′ → 3′: GGATCC", 1, "s", "muted"),
    text([5, -0.3], "same on both strands: a palindrome", 2, "n", "good"),
  ],
);

// ---- C02 Vectors and cloning ------------------------------------------------------------------------------

/** Idea: a vector plus foreign DNA gives recombinant DNA. */
export const vectorIdea = fig(
  "Step 1: a ring of DNA, the vector (a plasmid), and a piece of foreign DNA. Step 2: vectors named under it: plasmid, Ti, YAC, MAC. Step 3: an arrow to the ring with the foreign piece set into it, recombinant DNA",
  [-0.7, 3.8],
  [
    { kind: "circle", centre: [1.9, 2.4], r: 1.0, step: 1 },
    text([1.9, 1.1], "vector (plasmid)", 1, "s"),
    box([4.55, 2.4], "foreign DNA", 1, "bad"),
    text([2.4, 0.2], "plasmid, Ti, YAC, MAC", 2, "s", "muted"),
    arrow([6.15, 2.4], [7.0, 2.4], 3),
    { kind: "circle", centre: [8.2, 2.4], r: 1.0, step: 3 },
    frame([8.2, 3.4], 0.8, 0.32, 3, "bad"),
    text([8.2, 1.1], "recombinant DNA", 3, "s"),
  ],
);

/** Worked: only cells with the plasmid grow on ampicillin. */
export const ampPlate = fig(
  "A dish of medium with ampicillin. Step 1: colonies grow from the cells that carry the plasmid with its ampicillin-resistance gene. Step 2: hollow marks show the cells without the plasmid, killed",
  [-0.2, 4.6],
  [
    { kind: "circle", centre: [2.8, 2.2], r: 1.9, tone: "muted" },
    text([2.8, 0.3], "ampicillin plate", undefined, "s", "muted"),
    ...([[2.0, 2.8], [3.3, 3.2], [2.6, 1.5], [3.7, 2.0], [1.7, 1.8]] as Pt[]).map((p) => dot(p, 1, "good")),
    ...([[2.8, 2.4], [3.9, 2.9], [2.2, 3.4], [3.2, 1.1]] as Pt[]).map((p) => dot(p, 2, "bad", true)),
    dot([5.6, 2.9], 1, "good", false, "ampʳ: grows"),
    dot([5.6, 1.9], 2, "bad", true, "no plasmid: dies"),
  ],
);

// ---- C03 PCR ----------------------------------------------------------------------------------------------

/** Idea: what goes into the tube, and the machine that cycles it. */
export const pcrIdea = fig(
  "Step 1: a box: DNA copied in vitro. Step 2: what the tube holds: the DNA template, two primers, the four dNTPs and a heat-stable polymerase. Step 3: arrows from all four into the thermal cycler, which repeats three steps",
  [0.3, 5.2],
  [
    box([5, 4.7], "DNA copied in vitro", 1),
    ...(["DNA template", "two primers", "four dNTPs", "heat-stable polymerase"] as const).map((l, i) => box([2.8, 3.5 - i * 0.8], l, 2, "muted", 5.0, 0.55)),
    ...[3.5, 2.7, 1.9, 1.1].map((y) => arrow([5.35, y], [6.25, 2.3 + (y - 2.3) * 0.3], 3)),
    box([8.0, 2.3], "thermal cycler", 3, "good", 3.4, 0.8),
    text([8.0, 1.6], "repeats 3 steps", 3, "s", "muted"),
  ],
);

/** "Doubling": one molecule becomes 2, 4, 8. */
export const pcrDoubling = (() => {
  const els: FigureElement[] = [];
  const ys = [4.9, 3.7, 2.5, 1.3];
  const ws = [1.2, 1.2, 1.0, 0.55];
  const steps = [undefined, 1, 1, 2];
  const xs = (k: number) => Array.from({ length: 2 ** k }, (_, j) => 3.4 + ((j + 0.5) * 6.2) / 2 ** k);
  ys.forEach((y, k) => {
    xs(k).forEach((x, j) => {
      els.push(frame([x, y], ws[k], 0.4, steps[k], k === 3 ? "good" : undefined));
      if (k > 0) {
        const px = xs(k - 1)[Math.floor(j / 2)];
        els.push(seg([px, ys[k - 1] - 0.2], [x, y + 0.2], steps[k], "muted"));
      }
    });
    els.push(text([0.1, y], k === 0 ? "start: 1" : `cycle ${k}: ${2 ** k}`, steps[k], "e"));
  });
  els.push(text([6.5, 0.4], "n cycles: 2ⁿ copies", 2, "n", "good"));
  els.push(text([6.5, -0.3], "30 cycles: about a billion", 3, "n", "muted"));
  return fig(
    "A tree of DNA molecules: 1 at the start; step 1: 2 after cycle 1 and 4 after cycle 2; step 2: 8 after cycle 3, and the rule: n cycles give 2ⁿ copies. Step 3: 30 cycles give about a billion",
    [-0.6, 5.4],
    els,
  );
})();

/** Worked: copies after cycles 1 to 5. */
export const pcrBars: Figure = {
  alt: "A bar chart of DNA copies after each cycle from one molecule. Step 1: 2, 4, 8 and 16 after cycles 1 to 4. Step 2: 32 after cycle 5",
  axes: "xy",
  chart: { x: 1, y: 8, xTitle: "cycle", yTitle: "copies" },
  view: { x: [0, 6], y: [0, 36] },
  elements: [1, 2, 3, 4, 5].flatMap((n): FigureElement[] => {
    const v = 2 ** n;
    const step = n === 5 ? 2 : 1;
    const bar: FigureElement = { kind: "area", points: [[n - 0.3, 0], [n + 0.3, 0], [n + 0.3, v], [n - 0.3, v]], step, ...tn(n === 5 ? "good" : undefined) };
    return [bar, text([n, v], String(v), step)];
  }),
};

// ---- C04 Recombinant proteins -----------------------------------------------------------------------------

export const proteinIdea = fig(
  "A flowchart down the page: a human gene, put into a plasmid, E. coli makes the protein (step 1); a pure human protein (step 2); it treats many disorders (step 3)",
  [0, 5.0],
  vflow(5, 4.6, 1.05, [["human gene", 1], ["put into a plasmid", 1], ["E. coli makes the protein", 1], ["pure human protein", 2, "good"], ["treats many disorders", 3]]),
);

export const insulinTracks = fig(
  "Step 1: insulin is made by β-cells of the pancreas. Step 2: two columns: the gene for chain A and the gene for chain B, each in its own pBR322 plasmid, each in E. coli. Step 3: E. coli gives chain A and chain B, joined into human insulin",
  [-0.2, 6.2],
  [
    text([5, 5.5], "β-cells of the pancreas make insulin", 1, "n", "muted"),
    ...(["A", "B"] as const).flatMap((c, i): FigureElement[] => {
      const x = i === 0 ? 2.6 : 7.4;
      return [
        box([x, 4.6], `gene for chain ${c}`, 2, undefined, 3.9),
        arrow([x, 4.27], [x, 3.83], 2),
        box([x, 3.5], "pBR322 plasmid", 2, undefined, 3.9),
        arrow([x, 3.17], [x, 2.73], 2),
        box([x, 2.4], "E. coli", 2, undefined, 3.9),
        arrow([x, 2.07], [x, 1.63], 3),
        box([x, 1.3], `chain ${c}`, 3, undefined, 3.9),
        arrow([x, 0.97], [i === 0 ? 4.0 : 6.0, 0.5], 3),
      ];
    }),
    box([5, 0.2], "human insulin", 3, "good"),
  ],
);

export const proteinTable = fig(
  "A table of recombinant proteins and what they treat. Step 1: TPA, blood clots; erythropoietin, anaemia. Step 2: relaxin, parturition; α₁-antitrypsin, emphysema. Step 3: PDGF, atherosclerosis; factor VIII, haemophilia A",
  [0, 5.5],
  [
    text([2.6, 4.75], "protein", undefined, "n", "muted"),
    text([7.4, 4.75], "used for", undefined, "n", "muted"),
    ...(
      [
        ["TPA", "blood clots", 1],
        ["Erythropoietin", "anaemia", 1],
        ["Relaxin", "parturition", 2],
        ["α₁-antitrypsin", "emphysema", 2],
        ["PDGF", "atherosclerosis", 3],
        ["Factor VIII", "haemophilia A", 3],
      ] as const
    ).flatMap(([p, u, s], i): FigureElement[] => {
      const y = 4.3 - i * 0.78;
      return [box([2.6, y], p, s, undefined, 4.4), box([7.4, y], u, s, "good", 4.4)];
    }),
  ],
);

export const factorEight = fig(
  "A flowchart: haemophilia A; step 1: it lacks a clotting factor; step 2: give recombinant factor VIII",
  [0, 3.5],
  vflow(5, 3.0, 1.2, [["haemophilia A"], ["lacks a clotting factor", 1], ["give factor VIII", 2, "good"]]),
);

// ---- C05 Transgenic plants --------------------------------------------------------------------------------

export const plantIdea = fig(
  "Step 1: a foreign gene and, at the bottom, a transgenic plant. Step 2: arrows through Agrobacterium and a plant cell join them. Step 3: the aims: pest resistance, nutrition, shelf life, oil quality",
  [0.3, 5.1],
  [
    box([2.4, 4.4], "foreign gene", 1, "bad", 3.8),
    arrow([2.4, 4.07], [2.4, 3.53], 2),
    box([2.4, 3.2], "Agrobacterium", 2, undefined, 3.8),
    arrow([2.4, 2.87], [2.4, 2.33], 2),
    box([2.4, 2.0], "plant cell", 2, undefined, 3.8),
    arrow([2.4, 1.67], [2.4, 1.13], 2),
    box([2.4, 0.8], "transgenic plant", 1, "good", 3.8),
    text([7.6, 4.4], "aims", 3, "n", "muted"),
    ...["pest resistance", "nutrition", "shelf life", "oil quality"].map((l, i) => box([7.6, 3.8 - i * 0.9], l, 3, "good", 3.6)),
  ],
);

/** A table: crop box, the gene or change under it, an arrow to the benefit. */
function cropTable(alt: string, rows: [crop: string, note: string, benefit: string, step: number][], top: number, gap: number): Figure {
  const els = rows.flatMap(([crop, note, benefit, step], i): FigureElement[] => {
    const y = top - i * gap;
    return [
      box([2.5, y], crop, step, undefined, 4.2),
      text([0.3, y - 0.62], note, step, "e", "muted"),
      arrow([4.65, y], [5.45, y], step),
      box([7.7, y], benefit, step, "good", 4.4),
    ];
  });
  return fig(alt, [top - (rows.length - 1) * gap - 0.9, top + 0.5], els);
}

export const plantExamples = cropTable(
  "A table of transgenic crops, each with its change and benefit. Step 1: Bt cotton, cry gene of Bt, insect resistance. Step 2: Flavr Savr tomato, polygalacturonase blocked, longer shelf life. Step 3: golden rice, makes β-carotene, vitamin A",
  [
    ["Bt cotton", "cry gene of Bt", "insect resistance", 1],
    ["Flavr Savr tomato", "polygalacturonase blocked", "longer shelf life", 2],
    ["Golden rice", "makes β-carotene", "vitamin A", 3],
  ],
  4.3,
  1.7,
);

export const plantMore = cropTable(
  "A table of more transgenic plants. Step 1: rice with the ferritin gene from soybean, iron-rich. Step 2: tomato with chalcone isomerase, more flavonoids. Step 3: oil crops with Arabidopsis genes, better oil; tobacco with the αAI-Pv gene, resists bean weevils",
  [
    ["Rice", "ferritin gene from soybean", "iron-rich", 1],
    ["Tomato", "chalcone isomerase", "more flavonoids", 2],
    ["Oil crops", "Arabidopsis genes", "better oil", 3],
    ["Tobacco", "αAI-Pv gene", "resists bean weevil", 3],
  ],
  5.0,
  1.55,
);

export const goldenRice = fig(
  "A flowchart: golden rice; step 1: makes β-carotene; step 2: β-carotene becomes vitamin A, which prevents blindness",
  [0.1, 4.4],
  vflow(5, 3.9, 1.1, [["golden rice"], ["makes β-carotene", 1], ["β-carotene → vitamin A", 2], ["prevents blindness", 2, "good"]]),
);

// ---- C06 Transgenic animals, gene therapy -----------------------------------------------------------------

export const animalIdea = fig(
  "Step 1: a foreign gene goes into an animal, giving a transgenic animal. Step 2: used in research, medicine and farming. Step 3: a healthy gene goes into the patient's own cells: gene therapy treats the disease",
  [0.8, 4.9],
  [
    box([2.2, 4.3], "foreign gene", 1, "bad", 3.1),
    arrow([3.85, 4.3], [5.3, 4.3], 1),
    box([7.5, 4.3], "transgenic animal", 1, "good", 4.2),
    text([5, 3.25], "used in research, medicine, farming", 2, "n", "muted"),
    box([2.2, 2.0], "healthy gene", 3, "good", 3.1),
    arrow([3.85, 2.0], [5.1, 2.0], 3),
    box([7.5, 2.0], "patient's own cells", 3, undefined, 4.6),
    text([5, 1.0], "gene therapy: the disease is treated", 3, "n", "good"),
  ],
);

export const geneTherapy = fig(
  "Step 1: gene therapy replaces, alters or adds a gene. Step 2: on the left, somatic cells such as bone marrow and lung: only the patient is affected. Step 3: on the right, germ line cells (sperm, eggs, embryo): the change passes to offspring; discouraged",
  [0.6, 5.0],
  [
    box([5, 4.6], "replace, alter or add a gene", 1),
    arrow([3.6, 4.27], [2.6, 3.73], 2),
    box([2.6, 3.4], "somatic cells", 2, undefined, 3.6),
    text([2.6, 3.1], "bone marrow, lung", 2, "s", "muted"),
    box([2.6, 1.8], "patient only", 2, "good", 3.6),
    arrow([6.4, 4.27], [7.4, 3.73], 3),
    box([7.4, 3.4], "germ line cells", 3, undefined, 4.2),
    text([7.4, 3.1], "sperm, eggs, embryo", 3, "s", "muted"),
    box([7.4, 1.8], "passed to offspring", 3, "bad", 4.6),
    text([7.4, 1.5], "discouraged", 3, "s", "bad"),
  ],
);

export const lungCells = fig(
  "A flowchart: a gene added to a patient's lung cells; step 1: lung cells are somatic; step 2: not passed to her children",
  [0, 3.5],
  vflow(5, 3.0, 1.2, [["gene added to lung cells"], ["lung cells are somatic", 1], ["not passed to her children", 2, "bad"]]),
);

// ---- C07 Biopatent, biopiracy -----------------------------------------------------------------------------

export const patentIdea = fig(
  "Step 1: a flowchart: an inventor; the government grants a patent; a sole right for a time. Step 2: for a biological invention it is a biopatent. Step 3: bioethics asks whether the use is right",
  [0.2, 5.3],
  [
    ...vflow(5, 4.8, 1.0, [["inventor", 1], ["government grants a patent", 1], ["sole right, for a time", 1, "good"]]),
    text([5, 1.6], "biological invention: a biopatent", 2, "n", "accent"),
    box([5, 0.75], "bioethics: is the use right?", 3, "muted"),
  ],
);

export const biopatentParts = fig(
  "Step 1: what a biopatent covers: GM strains, cell lines, DNA sequences, processes, products. Step 2: only the holder may make or sell it. Step 3: a patent's three parts: grant, specification, claims",
  [-0.3, 5.6],
  [
    text([2.2, 4.75], "covers", 1, "n", "muted"),
    ...["GM strains", "cell lines", "DNA sequences", "processes", "products"].map((l, i) => box([2.2, 4.3 - i * 0.7], l, 1, undefined, 3.4, 0.55)),
    text([5, 0.2], "only the holder may make or sell it", 2, "n", "good"),
    text([7.3, 4.85], "a patent has", 3, "n", "muted"),
    frame([7.3, 2.9], 4.0, 3.4, 3, "muted"),
    ...["grant", "specification", "claims"].map((l, i) => box([7.3, 3.8 - i * 0.9], l, 3, undefined, 3.2)),
  ],
);

export const biopiracyCases = fig(
  "Step 1: biological resources and traditional knowledge, used without permission, are patented abroad. Step 2: they come from developing, biodiversity-rich nations. Step 3: three cases: neem (its fungicidal use), basmati (the Rice Tec patent) and turmeric (patent cancelled after CSIR's challenge)",
  [0.6, 6.0],
  [
    text([5, 5.4], "from developing, biodiversity-rich nations", 2, "n", "muted"),
    box([5, 4.8], "resources + traditional knowledge", 1),
    arrow([5, 4.47], [5, 3.83], 1, "bad"),
    text([5.2, 4.15], "no permission", 1, "e", "bad"),
    box([5, 3.5], "patented abroad", 1, "bad"),
    ...(
      [
        [1.7, "neem", "fungicidal use"],
        [5.0, "basmati", "Rice Tec patent"],
        [8.3, "turmeric", "cancelled: CSIR"],
      ] as const
    ).flatMap(([x, c, n]): FigureElement[] => [
      arrow([5 + (x - 5) * 0.25, 3.17], [x, 2.23], 3, "muted"),
      box([x, 1.9], c, 3, undefined, 2.6),
      text([x, 1.6], n, 3, "s", x > 8 ? "good" : "muted"),
    ]),
  ],
);

export const turmericCase = fig(
  "A flowchart: a US patent on haldi's healing use; step 1: known in India for centuries; step 2: CSIR asks for re-examination, and the patent is cancelled as not new",
  [0.1, 4.4],
  vflow(5, 3.9, 1.1, [["US patent on haldi's healing use"], ["known in India for centuries", 1], ["CSIR asks for re-examination", 2], ["patent cancelled: not new", 2, "good"]]),
);

// ---- C08 Selecting recombinants, hosts --------------------------------------------------------------------

const polar = (c: Pt, r: number, deg: number): Pt => [
  Math.round((c[0] + r * Math.cos((deg * Math.PI) / 180)) * 100) / 100,
  Math.round((c[1] + r * Math.sin((deg * Math.PI) / 180)) * 100) / 100,
];

export const insertionIdea = fig(
  "Two rings of vector DNA. Step 1: the left one alone, non-recombinant; the right one with a foreign gene in it, recombinant. Step 2: each has a marker gene, shown along its top, working. Step 3: in the recombinant, the gene sits inside the marker and switches it off. Step 4: the host must first be made competent to take up DNA",
  [-0.2, 5.2],
  [
    { kind: "circle", centre: [2.5, 2.9], r: 1.2, step: 1 },
    { kind: "circle", centre: [7.5, 2.9], r: 1.2, step: 1 },
    text([2.5, 1.6], "non-recombinant", 1, "s"),
    text([7.5, 1.6], "recombinant", 1, "s"),
    { kind: "arc", centre: [2.5, 2.9], r: 1.2, from: 40, to: 140, tone: "good", step: 2 },
    { kind: "arc", centre: [7.5, 2.9], r: 1.2, from: 40, to: 140, tone: "good", step: 2 },
    text([2.5, 4.25], "marker works", 2, "n", "good"),
    frame([7.5, 4.1], 0.7, 0.45, 1, "bad"),
    text([7.95, 4.1], "gene", 1, "e", "bad"),
    { kind: "arc", centre: [7.5, 2.9], r: 1.2, from: 40, to: 140, tone: "bad", step: 3 },
    text([7.5, 4.45], "marker off", 3, "n", "bad"),
    box([5, 0.25], "host made competent to take DNA", 4, "muted"),
  ],
);

/** pBR322: ori, the ampicillin and tetracycline genes, the BamH I and Pvu I sites; optionally an insert. */
function pbr322(o: { insert?: "BamH I" | "Pvu I"; insertStep?: number; offStep?: number; sitesStep?: number; worksStep?: number }): FigureElement[] {
  const C: Pt = [2.9, 2.7];
  const R = 1.6;
  const tet = { from: 10, to: 100 };
  const amp = { from: 190, to: 290 };
  const els: FigureElement[] = [
    { kind: "circle", centre: C, r: R },
    text([C[0], C[1] - 0.1], "pBR322", undefined, "n", "muted"),
    { kind: "arc", centre: C, r: R, ...tet, tone: "good" },
    text(polar(C, 2.0, 80), "tetʳ", undefined, "n", "good"),
    { kind: "arc", centre: C, r: R, ...amp, tone: "good" },
    text(polar(C, 1.85, 210), "ampʳ", undefined, "w", "good"),
    dot(polar(C, R, 150), undefined, "muted"),
    text(polar(C, 1.85, 150), "ori", undefined, "w", "muted"),
    dot(polar(C, R, 40), o.sitesStep),
    text(polar(C, 1.75, 40), "BamH I", o.sitesStep, "e"),
    dot(polar(C, R, 260), o.sitesStep),
    text(polar(C, 1.75, 260), "Pvu I", o.sitesStep, "s"),
  ];
  if (o.insert) {
    const deg = o.insert === "BamH I" ? 40 : 260;
    const gene = o.insert === "BamH I" ? tet : amp;
    els.push(frame(polar(C, R, deg), 0.5, 0.5, o.insertStep, "bad"));
    els.push({ kind: "arc", centre: C, r: R, ...gene, tone: "bad", ...st(o.offStep) });
    els.push(
      o.insert === "BamH I"
        ? text([4.9, 5.0], "tetʳ off", o.offStep, "n", "bad")
        : text([0.9, 0.6], "ampʳ off", o.offStep, "n", "bad"),
    );
    if (o.worksStep) els.push(text([5.6, 5.0], "tetʳ still works", o.worksStep, "n", "good"));
  }
  return els;
}

export const antibioticMarkers = fig(
  "The plasmid pBR322: a ring with ori, the tetracycline-resistance gene along the top right and the ampicillin-resistance gene along the bottom left. Step 2: the BamH I site inside the tetracycline gene, the Pvu I site inside the ampicillin gene. Step 3: an insert at BamH I switches the tetracycline gene off. Step 4: two plates: colonies grow on ampicillin, none on tetracycline. Step 5: two plates are needed",
  [-0.4, 5.6],
  [
    ...pbr322({ insert: "BamH I", insertStep: 3, offStep: 3, sitesStep: 2 }),
    { kind: "circle", centre: [7.9, 4.0], r: 0.85, tone: "muted", step: 4 },
    text([7.9, 4.85], "ampicillin: grows", 4, "n", "good"),
    ...([[7.6, 4.2], [8.2, 3.8], [8.0, 4.4], [7.5, 3.7]] as Pt[]).map((p) => dot(p, 4, "good")),
    { kind: "circle", centre: [7.9, 1.6], r: 0.85, tone: "muted", step: 4 },
    text([7.9, 2.45], "tetracycline: none", 4, "n", "bad"),
    text([7.9, 0.75], "two plates needed", 5, "s", "muted"),
  ],
);

export const colourMarkers = fig(
  "The β-galactosidase gene as a bar. Step 1: an insert placed in it. Step 2: a plate with blue colonies, where the gene works. Step 3: colourless colonies, the recombinants. Step 4: one plate is enough",
  [0.3, 5.7],
  [
    box([4.6, 4.6], "β-galactosidase gene", undefined, undefined, 6.4),
    frame([7.4, 4.6], 0.8, 0.8, 1, "bad"),
    text([7.4, 5.0], "insert", 1, "n", "bad"),
    { kind: "circle", centre: [2.3, 2.0], r: 1.5, tone: "muted" },
    ...([[1.7, 2.6], [2.8, 2.5], [2.1, 1.3], [3.0, 1.5], [1.5, 1.9]] as Pt[]).map((p) => dot(p, 2)),
    ...([[2.3, 3.0], [2.4, 2.0], [1.6, 1.2], [3.2, 2.2]] as Pt[]).map((p) => dot(p, 3, "muted", true)),
    dot([4.6, 2.9], 2, undefined, false, "blue: gene works"),
    dot([4.6, 2.0], 3, "muted", true, "no colour: recombinant"),
    text([6.9, 0.9], "one plate is enough", 4, "n", "good"),
  ],
);

export const competentCells = fig(
  "Step 1: hydrophilic DNA cannot cross the membrane. Step 2: cells treated with Ca²⁺, a divalent cation. Step 3: on ice with the rDNA, a heat shock at 42 °C, back on ice: the DNA is taken in",
  [0.6, 6.3],
  [
    text([5, 5.6], "hydrophilic DNA can't cross the membrane", 1, "n", "bad"),
    ...vflow(5, 4.9, 0.95, [["cells + Ca²⁺ (divalent cation)", 2], ["on ice with the rDNA", 3], ["heat shock: 42 °C", 3, "bad"], ["back on ice", 3], ["DNA taken in", 3, "good"]]),
  ],
);

export const deliveryMethods = fig(
  "Three methods, each with its target. Step 1: microinjection into the animal cell nucleus: rDNA injected straight in. Step 2: biolistics, the gene gun, into plant cells: DNA-coated gold or tungsten. Step 3: disarmed pathogens into the host cell: Agrobacterium or retroviruses, causing no disease",
  [0.0, 4.8],
  (
    [
      ["microinjection", "animal nucleus", "rDNA injected straight in", 1],
      ["biolistics (gene gun)", "plant cells", "DNA-coated gold or tungsten", 2],
      ["disarmed pathogens", "host cell", "Agrobacterium, retroviruses: no disease", 3],
    ] as const
  ).flatMap(([m, t, n, s], i): FigureElement[] => {
    const y = 4.3 - i * 1.7;
    return [box([2.7, y], m, s, undefined, 4.8), arrow([5.2, y], [5.9, y], s), box([7.8, y], t, s, "good", 3.6), text([0.2, y - 0.62], n, s, "e", "muted")];
  }),
);

export const pvuInsert = fig(
  "pBR322 with an insert at the Pvu I site, inside the ampicillin-resistance gene. Step 1: the ampicillin gene is switched off. Step 2: the tetracycline gene is untouched and still works",
  [0, 5.6],
  pbr322({ insert: "Pvu I", offStep: 1, worksStep: 2 }),
);

// ---- C09 Isolating DNA, bioreactors -----------------------------------------------------------------------

export const processIdea = fig(
  "A flowchart: step 1: isolate pure DNA; step 2: cut it and sort the pieces by size; step 3: grow the host and purify the product",
  [0.5, 3.9],
  vflow(5, 3.4, 1.2, [["isolate pure DNA", 1], ["cut, then sort pieces by size", 2], ["grow the host, purify the product", 3, "good"]]),
);

export const isolateDna = fig(
  "Step 1: break the cell wall with an enzyme: lysozyme for bacteria, cellulase for plants, chitinase for fungi. Step 2: ribonuclease removes RNA, protease removes protein. Step 3: chilled ethanol; pure DNA comes out as threads",
  [1.2, 5.5],
  [
    text([2.3, 4.85], "break the cell wall", 1, "n", "muted"),
    ...["lysozyme: bacteria", "cellulase: plants", "chitinase: fungi"].map((l, i) => box([2.3, 4.4 - i * 0.9], l, 1, undefined, 4.2)),
    arrow([4.45, 3.5], [5.15, 4.3], 2),
    ...vflow(7.5, 4.4, 0.9, [["ribonuclease (RNA)", 2], ["protease (protein)", 2], ["chilled ethanol", 3], ["DNA threads", 3, "good"]]),
  ],
);

export const gelElectrophoresis = fig(
  "An agarose gel with wells at the top, the cathode (−), and the anode (+) at the bottom; three lanes of DNA bands. Step 1: an arrow: DNA, negative, moves to the anode. Step 2: agarose acts as a sieve. Step 3: the smallest pieces, lowest in each lane, have moved farthest. Step 4: the stain glows under UV. Step 5: one band is outlined: cut out, elution",
  [-0.2, 5.9],
  [
    frame([2.5, 2.9], 3.8, 4.4, undefined, "muted"),
    ...[1.4, 2.5, 3.6].map((x) => frame([x, 4.85], 0.75, 0.22, undefined, "muted")),
    text([2.5, 5.15], "cathode (−)"),
    text([2.5, 0.6], "anode (+)", undefined, "s"),
    ...(
      [
        [1.4, [4.2, 3.5, 2.7, 1.9, 1.2]],
        [2.5, [3.5, 1.5]],
        [3.6, [3.9, 2.3, 1.1]],
      ] as const
    ).flatMap(([x, ys]) => ys.map((y) => frame([x, y], 0.75, 0.16))),
    arrow([4.75, 4.6], [4.75, 1.0], 1, "muted"),
    text([4.95, 4.4], "DNA (−) moves to anode", 1, "e"),
    text([4.95, 3.6], "agarose: a sieve", 2, "e"),
    ...([[1.4, 1.2], [2.5, 1.5], [3.6, 1.1]] as Pt[]).map((p) => frame(p, 0.9, 0.3, 3, "good")),
    text([4.95, 1.2], "smaller pieces: farther", 3, "e", "good"),
    text([4.95, 2.8], "stain glows under UV", 4, "e"),
    frame([2.5, 3.5], 1.0, 0.45, 5, "bad"),
    text([4.95, 2.0], "band cut out: elution", 5, "e", "bad"),
  ],
);

export const bioreactor = (() => {
  const base: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const t = Math.PI + (i * Math.PI) / 12;
    return [Math.round((5 + 1.8 * Math.cos(t)) * 100) / 100, Math.round((2.2 + 0.9 * Math.sin(t)) * 100) / 100];
  });
  return fig(
    "A stirred-tank bioreactor. Step 1: a cylindrical vessel with a curved base, 100 to 1000 litres. Step 2: kept at the best temperature, pH, oxygen and nutrients. Step 3: labelled stirred-tank bioreactor. Step 4: a motor turns a stirrer shaft with two blades; sterile air is bubbled in at the bottom. Step 5: fresh medium flows in at the upper left side and used medium out at the right side",
    [0.1, 6.4],
    [
      { kind: "curve", points: [[3.2, 5.4], ...base, [6.8, 5.4]], step: 1 },
      seg([3.2, 5.4], [6.8, 5.4], 1),
      text([8.4, 5.5], "100–1000 L", 1),
      text([8.4, 4.75], "best temp, pH,", 2, "n", "muted"),
      text([8.4, 4.3], "O₂, nutrients", 2, "n", "muted"),
      text([5, 1.0], "stirred-tank bioreactor", 3, "s"),
      box([5, 6.05], "motor", 4, "muted", 1.5, 0.5),
      seg([5, 5.8], [5, 1.9], 4),
      frame([5, 2.4], 1.6, 0.16, 4),
      frame([5, 3.8], 1.6, 0.16, 4),
      seg([5.85, 3.8], [7.0, 3.8], 4, "muted"),
      text([7.05, 3.8], "stirrer", 4, "e"),
      arrow([0.6, 1.85], [4.3, 1.85], 4, "good"),
      text([1.7, 1.85], "sterile air", 4, "n", "good"),
      arrow([0.6, 4.5], [3.1, 4.5], 5),
      text([1.85, 4.5], "fresh medium", 5),
      arrow([6.9, 2.8], [9.4, 2.8], 5, "muted"),
      text([8.15, 2.8], "used medium", 5, "n", "muted"),
    ],
  );
})();

export const downstream = fig(
  "A flowchart: the product from the bioreactor; step 1: separated, then purified; step 2: formulated with preservatives; step 3: clinical trials and quality control",
  [0.2, 4.5],
  vflow(5, 4.0, 1.1, [["product from the bioreactor", undefined, "muted"], ["separate, then purify", 1], ["formulate with preservatives", 2], ["clinical trials, quality control", 3, "good"]]),
);

export const wallEnzymes = fig(
  "Two rows: a bacterium and a plant leaf. Step 1: the bacterium's wall is opened by lysozyme. Step 2: the leaf's cellulose walls by cellulase",
  [0.1, 3.2],
  [
    box([2.5, 2.6], "bacterium", undefined, undefined, 3.2),
    arrow([4.2, 2.6], [5.8, 2.6], 1),
    box([7.5, 2.6], "lysozyme", 1, "good", 3.2),
    box([2.5, 1.2], "plant leaf", undefined, undefined, 3.2),
    arrow([4.2, 1.2], [5.8, 1.2], 2),
    box([7.5, 1.2], "cellulase", 2, "good", 3.2),
    text([7.5, 0.9], "walls of cellulose", 2, "s", "muted"),
  ],
);

// ---- C10 RNA interference ---------------------------------------------------------------------------------

export const rnaiIdea = fig(
  "Step 1: a nematode attacks tobacco roots. Step 2: a dsRNA matches one mRNA, and the mRNA is silenced: no protein. Step 3: RNAi is a defence in all eukaryotes",
  [0.7, 5.0],
  [
    box([5, 4.5], "nematode attacks tobacco roots", 1, "bad"),
    ...vflow(5, 3.4, 1.1, [["dsRNA matches one mRNA", 2], ["mRNA silenced: no protein", 2, "bad"]]),
    box([5, 1.2], "a defence in all eukaryotes", 3, "good"),
  ],
);

export const rnaiMechanism = fig(
  "An mRNA as a long line. Step 1: a double-stranded RNA above it, matching the mRNA. Step 2: it binds the mRNA; a ribosome on the mRNA is blocked and no protein is made. Step 3: natural dsRNA comes from RNA viruses and transposons",
  [0.1, 5.3],
  [
    seg([1, 2.4], [9, 2.4]),
    text([8.4, 2.4], "mRNA", undefined, "n"),
    seg([3.0, 4.5], [6.0, 4.5], 1, "bad"),
    seg([3.0, 4.2], [6.0, 4.2], 1, "bad"),
    text([4.5, 4.5], "dsRNA", 1, "n", "bad"),
    text([6.2, 4.35], "matches the mRNA", 1, "e"),
    arrow([4.5, 4.05], [4.5, 2.85], 2, "bad"),
    seg([3.0, 2.62], [6.0, 2.62], 2, "bad"),
    { kind: "ellipse", centre: [1.9, 2.75], rx: 0.65, ry: 0.4, tone: "muted", step: 2 },
    text([1.9, 2.3], "ribosome", 2, "s", "muted"),
    text([6.0, 1.4], "silenced: no protein made", 2, "n", "bad"),
    text([5, 0.4], "dsRNA comes from RNA viruses, transposons", 3, "n", "muted"),
  ],
);

export const pestTobacco = fig(
  "A flowchart: step 1: nematode genes put into tobacco by Agrobacterium; step 2: tobacco makes sense and antisense RNA; step 3: they pair into dsRNA; step 4: the nematode's mRNA is silenced and the parasite cannot survive",
  [0.3, 5.5],
  vflow(5, 5.0, 1.05, [["nematode genes via Agrobacterium", 1], ["tobacco makes sense + antisense RNA", 2], ["they pair: dsRNA", 3], ["nematode mRNA silenced", 4, "bad"], ["parasite cannot survive", 4, "good"]]),
);

const RNA_PAIR: Record<string, string> = { A: "U", U: "A", G: "C", C: "G" };

export const senseAntisense = fig(
  "A sense RNA, 5′ AUGGCU 3′. Step 1: the antisense RNA under it, 3′ UACCGA 5′, each base complementary. Step 2: lines join the base pairs: they pair into double-stranded RNA",
  [-0.7, 4.0],
  [
    ...bases(3.1, 2.6, "AUGGCU", 0.76, undefined, undefined, 0.6),
    ...bases(3.1, 1.6, [..."AUGGCU"].map((b) => RNA_PAIR[b]).join(""), 0.76, 1, "good", 0.6),
    text([2.75, 2.6], "5′", undefined, "w"),
    text([7.25, 2.6], "3′", undefined, "e"),
    text([2.75, 1.6], "3′", 1, "w"),
    text([7.25, 1.6], "5′", 1, "e"),
    text([5, 3.2], "sense RNA", undefined, "n", "muted"),
    text([5, 1.0], "antisense RNA", 1, "s", "muted"),
    ...[0, 1, 2, 3, 4, 5].map((i) => seg([3.1 + i * 0.76, 2.33], [3.1 + i * 0.76, 1.87], 2, "muted")),
    text([5, -0.5], "complementary: they pair into dsRNA", 2, "n", "good"),
  ],
);
