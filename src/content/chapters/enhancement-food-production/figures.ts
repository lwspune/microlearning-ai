import { BALBHARATI_XII_BIO, bookFigure, mark } from "../../../figures/book.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/** Figures for Enhancement of Food Production (Balbharati Std XII Biology, chapter 11). */

type Tone = FigureElement["tone"];

const B = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.55): FigureElement => ({
  kind: "box", at, w, h, label, ...(tone && { tone }), ...(step && { step }),
});
const A = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({
  kind: "vector", from, to, ...(tone && { tone }), ...(step && { step }),
});
const L = (at: Pt, label: string, labelAt: FigureElement["labelAt"] = "n", step?: number): FigureElement => ({
  kind: "label", at, label, labelAt, tone: "muted", ...(step && { step }),
});
const fig = (alt: string, h: number, elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y: [0, h] }, elements });

/** A bar standing on y = base, from x0 to x1. */
const bar = (x0: number, x1: number, base: number, top: number, step: number, tone: Tone): FigureElement => ({
  kind: "area", points: [[x0, base], [x1, base], [x1, top], [x0, top]], tone, step,
});

/** Rows of "agent -> product": left box, arrow, right box. */
function rows(r: { y: number; left: string; right: string; step?: number }[], o: { lx: number; lw: number; rx: number; rw: number; lt?: Tone; rt?: Tone }): FigureElement[] {
  const a0 = o.lx + o.lw / 2 + 0.08;
  const a1 = o.rx - o.rw / 2 - 0.08;
  return r.flatMap(({ y, left, right, step }) => [B([o.lx, y], o.lw, left, step, o.lt), A([a0, y], [a1, y], step), B([o.rx, y], o.rw, right, step, o.rt)]);
}

// ---------- C01 Plant breeding ----------

export const breedingIdea = fig(
  "A flowchart: a female parent and a male parent are crossed; the F1 hybrid leads to selecting the best, which gives a new variety. A mutagen box on the left also feeds new variation into selection.",
  6.0,
  [
    B([2.4, 5.4], 3.2, "Female parent", 2),
    B([7.6, 5.4], 2.9, "Male parent", 2),
    L([5, 5.1], "×", "n", 2),
    A([2.8, 5.1], [4.3, 4.3], 2),
    A([7.2, 5.1], [5.7, 4.3], 2),
    B([5, 3.95], 2.6, "F₁ hybrid", 2),
    A([5, 3.65], [5, 3.0], 2),
    B([5, 2.65], 3.6, "Select the best", 2),
    B([1.5, 2.65], 2.2, "Mutagen", 3, "bad"),
    A([2.65, 2.65], [3.15, 2.65], 3),
    L([1.5, 2.3], "new variation", "s", 3),
    A([5, 2.35], [5, 1.7], 2),
    B([5, 1.35], 2.9, "New variety", 1, "good"),
  ],
);

export const hybridSteps = fig(
  "Six boxes in a column, joined by arrows: collect germplasm (variability); select parents and self them; cross by emasculating and dusting pollen; select superior F1 hybrids; field trials for yield; release the new variety.",
  6.4,
  (
    [
      ["Collect germplasm (variability)", 1],
      ["Select parents, self them", 2],
      ["Cross: emasculate, dust pollen", 2],
      ["Select superior F₁ hybrids", 2],
      ["Field trials for yield", 3],
      ["Release the new variety", 3],
    ] as const
  ).flatMap(([label, step], i, all) => {
    const y = 5.9 - i;
    const next = all[i + 1];
    return [B([5, y], 7.2, label, step, i === 5 ? "good" : undefined), ...(next ? [A([5, y - 0.3], [5, y - 0.68], next[1])] : [])];
  }),
);

export const breedingResults = fig(
  "Top: two boxes, semi-dwarf rice Jaya, Padma, Ratna, and hybrids Ganga-3 maize, CO-12 jowar, Niphad bajra. Middle: S. barberi (North India) crossed with S. officinarum (South India, high sugar) gives CO-419, 421, 453 at Coimbatore. Bottom: mutagens, physical (X-rays, UV) and chemical.",
  7.0,
  [
    B([5, 6.5], 8.0, "Semi-dwarf rice: Jaya, Padma, Ratna", 1),
    B([5, 5.7], 9.4, "Ganga-3 maize, CO-12 jowar, Niphad bajra", 1),
    B([2.2, 4.5], 2.6, "S. barberi", 2),
    B([7.5, 4.5], 3.4, "S. officinarum", 2),
    L([5, 4.2], "×", "n", 2),
    L([2.2, 4.15], "North India", "s", 2),
    L([7.5, 4.15], "South India, high sugar", "s", 2),
    A([2.6, 3.55], [4.0, 2.95], 2),
    A([7.2, 3.55], [6.0, 2.95], 2),
    B([5, 2.6], 6.6, "CO-419, 421, 453 (Coimbatore)", 2, "good"),
    B([2.0, 1.0], 2.2, "Mutagens", 3, "bad"),
    A([3.15, 1.15], [4.3, 1.4], 3),
    A([3.15, 0.85], [4.3, 0.6], 3),
    B([6.8, 1.45], 4.8, "Physical: X-rays, UV", 3),
    B([6.8, 0.55], 4.8, "Chemical", 3),
  ],
);

export const germplasmWorked = fig(
  "Wild relatives, arrow down to the germplasm collection, kept in seed banks and botanical gardens.",
  3.4,
  [
    B([5, 2.9], 3.6, "Wild relatives", 1),
    A([5, 2.6], [5, 2.05], 2),
    B([5, 1.75], 4.8, "Germplasm collection", 2, "good"),
    L([5, 1.4], "seed banks, botanical gardens", "s", 2),
  ],
);

// ---------- C02 Tissue culture and SCP ----------

export const tissueIdea = fig(
  "Top row: an explant on a sterile medium grows into a whole plant (totipotency). Bottom row: Spirulina and yeast give single cell protein.",
  4.0,
  [
    B([1.2, 3.4], 2.0, "Explant", 1),
    A([2.28, 3.4], [2.82, 3.4], 1),
    B([4.6, 3.4], 3.4, "Sterile medium", 1),
    A([6.38, 3.4], [6.92, 3.4], 2),
    B([8.45, 3.4], 2.9, "Whole plant", 2, "good"),
    L([8.45, 3.05], "totipotency", "s", 2),
    B([2.1, 1.2], 3.8, "Spirulina, yeast", 3),
    A([4.08, 1.2], [5.02, 1.2], 3),
    B([7.4, 1.2], 4.6, "Single cell protein", 3, "good"),
  ],
);

export const tissueCulture = bookFigure({
  src: "/figures/enhancement-food-production/tissue-culture.webp",
  ratio: 2.222,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 11.2",
  alt: "The textbook's steps in callus culture: an explant from the mother plant on the medium in a tube, a callus, organogenesis with shoot and root, then multiple plants hardened in pots",
  marks: [mark([1.68, 2.74], 0.78, 0.23, 1), mark([3.56, 4.31], 0.65, 0.23, 2), mark([8.3, 1.03], 0.84, 0.5, 3)],
});

export const scpSources = fig(
  "A table: algae, Spirulina and Chlorella; yeast, Candida utilis; fungi, A. niger and Trichoderma viride. An arrow leads to protein-rich food or feed.",
  4.6,
  [
    B([1.3, 4.1], 2.2, "Algae", 1, "muted"),
    B([6.3, 4.1], 6.8, "Spirulina, Chlorella", 1),
    B([1.3, 3.1], 2.2, "Yeast", 2, "muted"),
    B([6.3, 3.1], 6.8, "Candida utilis", 2),
    B([1.3, 2.1], 2.2, "Fungi", 2, "muted"),
    B([6.3, 2.1], 6.8, "A. niger, Trichoderma viride", 2),
    A([5, 1.75], [5, 1.2], 3),
    B([5, 0.85], 5.8, "Protein-rich food or feed", 3, "good"),
  ],
);

export const clonesWorked = fig(
  "One explant, with three arrows (mitosis) to three identical clones.",
  3.0,
  [
    B([5, 2.5], 2.8, "One explant", 1),
    A([4.3, 2.2], [2.3, 1.15], 1),
    A([5, 2.2], [5, 1.15], 1),
    A([5.7, 2.2], [7.7, 1.15], 1),
    L([4.85, 1.65], "mitosis", "w", 1),
    B([2.0, 0.85], 2.0, "Clone", 2, "good"),
    B([5, 0.85], 2.0, "Clone", 2, "good"),
    B([8.0, 0.85], 2.0, "Clone", 2, "good"),
  ],
);

// ---------- C03 Animal husbandry ----------

export const husbandryIdea = fig(
  "Animal husbandry rears cattle, buffalo, poultry, fish and bees. A breed is related by descent and alike in most characters. Breeding leads to higher yield of milk, eggs, meat and wool.",
  4.4,
  [
    B([5, 4.0], 4.0, "Animal husbandry", 1),
    L([5, 3.65], "cattle, buffalo, poultry, fish, bees", "s", 1),
    B([5, 2.5], 6.0, "Breed: related by descent", 2),
    L([5, 2.15], "alike in most characters", "s", 2),
    A([5, 1.45], [5, 1.05], 3),
    B([5, 0.75], 8.4, "Higher yield: milk, eggs, meat, wool", 3, "good"),
  ],
);

export const breedingTypes = fig(
  "Animal breeding splits into inbreeding (close relatives) and outbreeding (unrelated animals); horse crossed with donkey gives a mule, interspecific hybridization. Below, MOET: an FSH-like hormone causes superovulation; embryos go to surrogate mothers.",
  7.6,
  [
    B([5, 7.1], 3.8, "Animal breeding"),
    A([4.0, 6.8], [2.9, 6.2], 1),
    A([6.0, 6.8], [7.1, 6.2], 2),
    B([2.5, 5.9], 2.7, "Inbreeding", 1),
    L([2.5, 5.55], "close relatives", "s", 1),
    B([7.5, 5.9], 2.9, "Outbreeding", 2),
    L([7.5, 5.55], "unrelated animals", "s", 2),
    B([6.9, 4.4], 5.0, "Horse × Donkey = Mule", 2),
    L([6.9, 4.05], "interspecific hybridization", "s", 2),
    L([0.3, 3.0], "MOET", "e", 3),
    B([2.6, 2.3], 4.0, "FSH-like hormone", 3),
    A([4.68, 2.3], [5.62, 2.3], 3),
    B([7.5, 2.3], 3.6, "Superovulation", 3),
    A([7.5, 2.0], [7.5, 1.2], 3),
    B([7.5, 0.9], 2.2, "Embryos", 3),
    A([6.32, 0.9], [4.78, 0.9], 3),
    B([2.6, 0.9], 4.2, "Surrogate mothers", 3, "good"),
  ],
);

export const poultryDiseases = fig(
  "Three columns of poultry diseases: viral (Ranikhet, bronchitis, bird flu), bacterial (pullorum, cholera, typhoid), fungal (aspergillosis).",
  3.6,
  [
    B([1.7, 3.0], 3.0, "Viral", 1),
    L([1.7, 2.5], "Ranikhet", "s", 1),
    L([1.7, 1.8], "Bronchitis", "s", 1),
    L([1.7, 1.1], "Bird flu", "s", 1),
    B([5.0, 3.0], 3.0, "Bacterial", 2),
    L([5.0, 2.5], "Pullorum", "s", 2),
    L([5.0, 1.8], "Cholera", "s", 2),
    L([5.0, 1.1], "Typhoid", "s", 2),
    B([8.3, 3.0], 3.0, "Fungal", 3),
    L([8.3, 2.5], "Aspergillosis", "s", 3),
  ],
);

export const muleWorked = fig(
  "Horse (species 1) crossed with donkey (species 2); arrows lead to the mule, an interspecific hybrid.",
  2.8,
  [
    B([2.3, 2.2], 2.0, "Horse", 1),
    L([2.3, 1.85], "species 1", "s", 1),
    L([5, 1.95], "×", "n", 1),
    B([7.7, 2.2], 2.2, "Donkey", 1),
    L([7.7, 1.85], "species 2", "s", 1),
    A([3.5, 1.95], [4.3, 0.95], 2),
    A([6.5, 1.95], [5.7, 0.95], 2),
    B([5, 0.6], 6.0, "Mule: interspecific hybrid", 2, "good"),
  ],
);

// ---------- C04 Fishery, bees, lac ----------

export const husbandryBranches = fig(
  "Three boxes: fisheries gives fish and fish oil; bee keeping gives honey and wax; lac culture gives lac and shellac.",
  2.8,
  [
    ...([[1.7, "Fisheries", "fish, fish oil"], [5.0, "Bee keeping", "honey, wax"], [8.3, "Lac culture", "lac, shellac"]] as const).flatMap(([x, head, products]) => [
      B([x, 2.2], 3.0, head, 1),
      A([x, 1.9], [x, 1.35], 2),
      L([x, 1.25], products, "s", 2),
    ]),
  ],
);

export const fisheryZones = fig(
  "A river (inland, fresh water) runs right into the sea (marine); its mouth is ringed (estuarine, e.g. Sunderbans). Below: by-products fish oil, fish meal, guano, isinglass. Bottom: Apis dorsata (rock bee) and A. florea (little bee); A. mellifera and A. indica are domesticated.",
  6.6,
  [
    { kind: "area", points: [[7.1, 4.9], [10, 4.9], [10, 6.6], [7.6, 6.6], [7.3, 6.0], [7.0, 5.4]], tone: "accent", step: 1 },
    { kind: "curve", points: [[0.3, 6.2], [1.2, 5.8], [2.2, 6.1], [3.3, 5.7], [4.4, 5.5], [5.5, 5.75], [6.4, 5.45], [7.0, 5.4]], tone: "accent", step: 1 },
    { kind: "circle", centre: [7.0, 5.4], r: 0.32, tone: "good", step: 1 },
    L([2.6, 4.95], "Inland (fresh water)", "s", 1),
    L([7.0, 4.95], "Estuarine", "s", 1),
    L([9.0, 4.95], "Marine", "s", 1),
    L([7.0, 4.5], "Sunderbans", "s", 1),
    L([5, 3.6], "By-products: fish oil, fish meal,", "s", 2),
    L([5, 3.15], "guano, isinglass", "s", 2),
    B([2.55, 1.9], 4.7, "A. dorsata: rock bee", 3, "muted"),
    B([7.45, 1.9], 4.9, "A. florea: little bee", 3, "muted"),
    B([5, 0.9], 8.6, "A. mellifera, A. indica: domesticated", 3, "good"),
  ],
);

export const lacCycle = bookFigure({
  src: "/figures/enhancement-food-production/lac-cycle.webp",
  ratio: 1.633,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 11.9",
  alt: "The textbook's life cycle of the lac insect on a host twig: egg laying, hatching, larvae (crawlers) settling on the host, pupa, adult male and adult female, fertilization",
  marks: [mark([2.59, 2.99], 1.41, 0.25, 1)],
});

export const shellacWorked = fig(
  "Raw lac mixed with twigs and insects, arrow (wash, filter) down to shellac.",
  3.2,
  [
    B([5, 2.6], 6.8, "Raw lac: twigs, insects mixed", 1, "muted"),
    A([5, 2.3], [5, 1.05], 2),
    L([5.2, 1.7], "wash, filter", "e", 2),
    B([5, 0.75], 3.2, "Shellac", 2, "good"),
  ],
);

// ---------- C05 Microbes in household products ----------

export const homeFoods = fig(
  "Three rows: milk to curd by Lactobacillus; batter to idli and dosa by Leuconostoc and Streptococcus; dough to bread by Saccharomyces (yeast).",
  4.4,
  [
    ...([[3.7, "Milk", "Lactobacillus", "Curd"], [2.3, "Batter", "Leuconostoc, Streptococcus", "Idli, dosa"], [0.9, "Dough", "Saccharomyces (yeast)", "Bread"]] as const).flatMap(([y, from, microbe, to]) => [
      B([1.05, y], 1.7, from),
      A([2.0, y], [7.45, y]),
      L([4.7, y + 0.05], microbe, "n", 1),
      B([8.75, y], 2.4, to, undefined, "good"),
    ]),
  ],
);

const bowl: Pt[] = Array.from({ length: 19 }, (_, i) => {
  const a = Math.PI + (i * Math.PI) / 18;
  return [Math.round((2.2 + 1.7 * Math.cos(a)) * 100) / 100, Math.round((2.0 + 1.4 * Math.sin(a)) * 100) / 100];
});
const bubble = (x: number, y: number, r: number, step: number): FigureElement => ({ kind: "circle", centre: [x, y], r, tone: "good", step });

export const curdIdli = fig(
  "Top: lactose (milk) to lactic acid by Lactobacillus; lactic acid clots casein into curd, which checks harmful microbes. Bottom: a bowl of idli batter full of CO2 bubbles from Leuconostoc and Streptococcus.",
  5.4,
  [
    B([1.9, 4.7], 3.2, "Lactose (milk)", 1),
    A([3.58, 4.7], [6.12, 4.7], 1),
    L([4.85, 4.75], "Lactobacillus", "n", 1),
    B([7.6, 4.7], 2.8, "Lactic acid", 1),
    A([7.6, 4.4], [7.6, 3.78], 1),
    B([7.6, 3.45], 4.2, "Casein clots: curd", 1, "good"),
    A([5.42, 3.45], [4.08, 3.45], 2),
    L([4.75, 3.5], "checks", "n", 2),
    B([2.1, 3.45], 3.8, "Harmful microbes", 2, "bad"),
    { kind: "curve", points: bowl, tone: "muted", step: 3 },
    { kind: "segment", from: [0.5, 2.0], to: [3.9, 2.0], tone: "muted", step: 3 },
    bubble(1.4, 1.5, 0.16, 3), bubble(2.1, 1.1, 0.14, 3), bubble(2.8, 1.55, 0.18, 3), bubble(1.8, 1.75, 0.12, 3), bubble(2.5, 0.8, 0.12, 3), bubble(3.2, 1.15, 0.12, 3),
    L([2.2, 2.05], "Idli batter", "n", 3),
    L([4.3, 1.6], "CO₂ bubbles puff it up", "e", 3),
    L([4.3, 0.95], "Leuconostoc, Streptococcus", "e", 3),
  ],
);

export const breadRise = fig(
  "A small lump of dough; an arrow (yeast, Saccharomyces cerevisiae) to a bigger loaf of bread full of CO2 bubbles.",
  3.8,
  [
    L([5, 3.2], "Saccharomyces cerevisiae (baker's yeast)", "n", 1),
    { kind: "ellipse", centre: [2.0, 1.3], rx: 1.3, ry: 0.5, tone: "muted" },
    L([2.0, 0.75], "Dough", "s"),
    A([3.5, 1.4], [5.3, 1.4], 1),
    L([4.4, 1.45], "ferments", "n", 1),
    { kind: "ellipse", centre: [7.6, 1.6], rx: 1.9, ry: 1.0, tone: "accent", step: 2 },
    bubble(6.8, 1.7, 0.16, 2), bubble(7.5, 2.1, 0.14, 2), bubble(8.3, 1.8, 0.18, 2), bubble(7.2, 1.2, 0.12, 2), bubble(8.0, 1.15, 0.14, 2), bubble(8.8, 1.3, 0.1, 2),
    L([7.6, 0.55], "Bread: CO₂ bubbles", "s", 2),
  ],
);

// ---------- C06 Microbes in industry ----------

export const towerFermenter = bookFigure({
  src: "/figures/enhancement-food-production/tower-fermenter.webp",
  ratio: 1.05,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 11.10",
  alt: "The textbook's tubular tower fermenter: a tall tube in which yeast moves up and down, alcohol drawn off near the top, and a heat exchanger pump at the base",
  marks: [mark([8.34, 4.27], 2.75, 0.67, 1), mark([8.27, 7.37], 2.32, 0.67, 2)],
});

export const drinksAcids = fig(
  "Three rows, microbe to product: S. cerevisiae to beer, wine, ethanol; Acetobacter aceti to acetic acid (vinegar); Aspergillus niger to citric acid.",
  3.6,
  rows(
    [
      { y: 3.0, left: "S. cerevisiae", right: "Beer, wine, ethanol", step: 1 },
      { y: 1.8, left: "Acetobacter aceti", right: "Acetic acid (vinegar)", step: 2 },
      { y: 0.6, left: "Aspergillus niger", right: "Citric acid", step: 3 },
    ],
    { lx: 2.2, lw: 4.0, rx: 7.4, rw: 4.9, rt: "good" },
  ),
);

export const medicines = fig(
  "Six rows, microbe to product: P. chrysogenum to penicillin; S. griseus to streptomycin; S. venezuelae to chloromycetin; P. denitrificans to vitamin B12; Streptococcus to streptokinase; yeast to invertase.",
  6.8,
  rows(
    [
      { y: 6.2, left: "P. chrysogenum", right: "Penicillin", step: 1 },
      { y: 5.1, left: "S. griseus", right: "Streptomycin", step: 1 },
      { y: 4.0, left: "S. venezuelae", right: "Chloromycetin", step: 1 },
      { y: 2.9, left: "P. denitrificans", right: "Vitamin B₁₂", step: 2 },
      { y: 1.8, left: "Streptococcus", right: "Streptokinase", step: 3 },
      { y: 0.7, left: "Yeast", right: "Invertase", step: 3 },
    ],
    { lx: 2.1, lw: 3.8, rx: 7.7, rw: 3.8, rt: "good" },
  ),
);

export const clotWorked = fig(
  "Streptokinase (fibrinolytic) acts on a fibrin clot, which dissolves.",
  3.0,
  [
    B([2.4, 2.3], 3.6, "Streptokinase", 1, "good"),
    L([2.4, 1.95], "fibrinolytic", "s", 1),
    A([4.28, 2.3], [5.62, 2.3], 2),
    B([7.6, 2.3], 3.8, "Fibrin clot", 2, "bad"),
    A([7.6, 2.0], [7.6, 1.2], 2),
    B([7.6, 0.9], 3.6, "Clot dissolves", 2, "good"),
  ],
);

// ---------- C07 Sewage and biogas ----------

export const sewageIdea = fig(
  "Top row: sewage (99.5 to 99.9 percent water) is treated in steps, then goes to rivers. Bottom row: cattle dung is digested by methanogens without oxygen into biogas.",
  3.5,
  [
    B([1.15, 2.8], 1.9, "Sewage"),
    L([0.2, 2.5], "99.5–99.9% water", "se", 1),
    A([2.18, 2.8], [3.12, 2.8], 2),
    B([5.0, 2.8], 3.6, "Treated in steps", 2),
    A([6.88, 2.8], [7.52, 2.8], 2),
    B([8.75, 2.8], 2.3, "Rivers", 2, "good"),
    B([1.5, 1.0], 2.8, "Cattle dung", 3),
    A([2.98, 1.0], [3.62, 1.0], 3),
    B([5.1, 1.0], 2.8, "Methanogens", 3),
    L([5.1, 0.65], "no oxygen", "s", 3),
    A([6.58, 1.0], [7.42, 1.0], 3),
    B([8.65, 1.0], 2.3, "Biogas", 3, "good"),
  ],
);

export const sewageSteps = fig(
  "Sewage treatment in a column of boxes: screening and grit chamber; primary sedimentation tank (primary sludge); aeration tank with flocs (BOD falls); settling tank (activated sludge); anaerobic sludge digester (methane, hydrogen sulphide, carbon dioxide).",
  6.6,
  [
    ...([
      [6.0, "Screening, grit chamber", 1, ""],
      [4.8, "Primary sedimentation tank", 1, "primary sludge"],
      [3.6, "Aeration tank: flocs", 2, "BOD falls"],
      [2.4, "Settling tank", 2, "activated sludge"],
      [1.2, "Anaerobic sludge digester", 3, "CH₄, H₂S, CO₂"],
    ] as const).flatMap(([y, label, step, side], i, all) => [
      B([3.25, y], 6.0, label, step, i === 4 ? "good" : undefined),
      ...(side ? [L([6.35, y], side, "e", step)] : []),
      ...(all[i + 1] ? [A([3.25, y - 0.3], [3.25, y - 0.88], all[i + 1][2])] : []),
    ]),
  ],
);

export const biogasPlant = bookFigure({
  src: "/figures/enhancement-food-production/biogas-plant.webp",
  ratio: 1.142,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 11.13",
  alt: "The textbook's biogas plant: dung water poured into the charge pit, a digester partly buried in the soil, a gas-holder above it holding CH4 and CO2, a pipe carrying biogas out, and a sludge outlet",
  marks: [mark([2.05, 5.46], 2.23, 0.45, 1), mark([8.67, 0.93], 1.62, 0.45, 2), mark([5.13, 5.09], 2.57, 0.49, 3)],
});

// ---------- C08 Biofertilizers ----------

export const rootNodules = bookFigure({
  src: "/figures/enhancement-food-production/root-nodules.webp",
  ratio: 1.612,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 11.15",
  alt: "The textbook's root system of a leguminous plant, with many root nodules on the root branches",
  marks: [mark([8.37, 5.09], 2.61, 0.49, 2)],
});

export const azollaLeaf = bookFigure({
  src: "/figures/enhancement-food-production/azolla-leaf.webp",
  ratio: 1.742,
  book: BALBHARATI_XII_BIO,
  fig: "Fig. 11.18",
  alt: "The textbook's L.S. of an Azolla leaf: a photosynthetic zone above a cavity holding filaments of Anabaena, and the dorsal lobe",
  marks: [mark([8.75, 4.08], 2.11, 0.48, 3)],
});

export const mycorrhiza = fig(
  "Two root cross-sections. Left, ectomycorrhiza: a fungal mantle around the outside of the root. Right, endomycorrhiza (VAM): arbuscules and vesicles inside the root. Below: they absorb phosphorus and water.",
  5.2,
  [
    { kind: "circle", centre: [2.5, 3.0], r: 1.1, tone: "muted" },
    { kind: "circle", centre: [2.5, 3.0], r: 1.4, tone: "good", dashed: true, step: 2 },
    L([2.5, 2.85], "root", "n"),
    L([2.5, 4.45], "Ectomycorrhiza", "n", 2),
    L([2.5, 1.55], "mantle outside root", "s", 2),
    { kind: "circle", centre: [7.5, 3.0], r: 1.1, tone: "muted" },
    L([7.5, 2.85], "root", "n"),
    bubble(7.0, 2.45, 0.13, 2), bubble(8.0, 2.5, 0.13, 2), bubble(7.1, 3.6, 0.12, 2), bubble(7.9, 3.65, 0.12, 2),
    L([7.5, 4.45], "Endomycorrhiza (VAM)", "n", 2),
    L([7.5, 1.55], "arbuscules, vesicles", "s", 2),
    B([5, 0.5], 6.6, "Absorb phosphorus and water", 3, "good"),
  ],
);

export const nitrogenFixerWorked = fig(
  "Two boxes: a legume uses Rhizobium, which lives in root nodules; wheat uses Azotobacter, which is free-living in the soil.",
  2.2,
  [
    B([2.6, 1.6], 4.4, "Legume: Rhizobium", 1),
    L([2.6, 1.25], "lives in root nodules", "s", 1),
    B([7.4, 1.6], 4.4, "Wheat: Azotobacter", 2, "good"),
    L([7.4, 1.25], "free-living in soil", "s", 2),
  ],
);

// ---------- C09 Biocontrol ----------

export const biocontrolIdea = fig(
  "Biocontrol agents branch into bacteria, fungi, viruses and protozoans; below, they are safer than chemical pesticides.",
  4.0,
  [
    B([5, 3.4], 4.2, "Biocontrol agents", 1),
    ...([[1.25, "Bacteria", 2.2], [3.75, "Fungi", 2.2], [6.25, "Viruses", 2.2], [8.75, "Protozoans", 2.4]] as const).flatMap(([x, label, w]) => [
      A([5 + (x - 5) * 0.25, 3.1], [x, 2.25], 2),
      B([x, 1.95], w, label, 2),
    ]),
    B([5, 0.6], 7.0, "Safer than chemical pesticides", 3, "good"),
  ],
);

export const pestAgents = fig(
  "Four rows, agent to target: Bt to caterpillars (cry protein); Beauveria to aphids, mealy bugs, white flies; Nosema to grasshoppers and crickets; NPV to caterpillars.",
  4.8,
  rows(
    [
      { y: 4.2, left: "Bt", right: "Caterpillars: cry protein", step: 1 },
      { y: 3.1, left: "Beauveria", right: "Aphids, mealy bugs, white flies", step: 2 },
      { y: 2.0, left: "Nosema", right: "Grasshoppers, crickets", step: 2 },
      { y: 0.9, left: "NPV", right: "Caterpillars", step: 3 },
    ],
    { lx: 1.3, lw: 2.3, rx: 6.5, rw: 6.9, lt: "good", rt: "bad" },
  ),
);

export const weedAgents = fig(
  "Three rows, agent to target: Trichoderma to soil-borne fungal pathogens; A. crassa to water hyacinth; P. palmivora to milk weed in orchards.",
  3.6,
  rows(
    [
      { y: 3.0, left: "Trichoderma", right: "Soil-borne fungal pathogens", step: 1 },
      { y: 1.8, left: "A. crassa", right: "Water hyacinth", step: 2 },
      { y: 0.6, left: "P. palmivora", right: "Milk weed in orchards", step: 3 },
    ],
    { lx: 1.7, lw: 3.0, rx: 6.85, rw: 6.1, lt: "good", rt: "bad" },
  ),
);

// ---------- C10 Biofortification ----------

export const biofortIdea = fig(
  "Hidden hunger: enough calories, too few nutrients. Biofortification breeds richer crops: the nutrient is bred into the plant, not added after harvest.",
  4.4,
  [
    B([5, 3.9], 3.4, "Hidden hunger", 1, "bad"),
    L([5, 3.55], "enough calories, too few nutrients", "s", 1),
    B([5, 2.3], 8.2, "Biofortification: breed richer crops", 2),
    B([2.45, 0.8], 4.4, "Bred into the plant", 3, "good"),
    B([7.35, 0.8], 5.2, "Not added after harvest", 3, "muted"),
  ],
);

export const breedAims = fig(
  "Breeding objectives in four boxes: protein (content, quality), oil (content, quality), vitamins (content), micronutrients and minerals.",
  4.6,
  [
    B([5, 4.1], 4.6, "Breeding objectives"),
    B([2.55, 2.9], 4.2, "Protein", 1),
    L([2.55, 2.55], "content, quality", "s", 1),
    B([7.45, 2.9], 4.2, "Oil", 2),
    L([7.45, 2.55], "content, quality", "s", 2),
    B([2.55, 1.3], 4.2, "Vitamins", 3),
    L([2.55, 0.95], "content", "s", 3),
    B([7.45, 1.3], 4.2, "Micronutrients", 4),
    L([7.45, 0.95], "and minerals", "s", 4),
  ],
);

export const cerealsChart = fig(
  "Atlas 66 wheat: high protein. Bars: maize lysine and tryptophan, new hybrid twice the common level; rice iron, fortified rice five times the common level.",
  6.4,
  [
    B([3.5, 5.9], 6.6, "Atlas 66 wheat: high protein", 1),
    { kind: "segment", from: [0.3, 0.9], to: [9.7, 0.9], tone: "muted" },
    bar(1.4, 2.6, 0.9, 1.8, 2, "muted"),
    bar(3.2, 4.4, 0.9, 2.7, 2, "good"),
    L([2.0, 1.8], "1×", "n", 2),
    L([3.8, 2.7], "2×", "n", 2),
    L([2.9, 0.75], "Maize: lysine, tryptophan", "s", 2),
    L([0.3, 4.6], "1× = common variety", "e", 2),
    bar(6.4, 7.6, 0.9, 1.8, 3, "muted"),
    bar(8.2, 9.4, 0.9, 5.4, 3, "good"),
    L([7.0, 1.8], "1×", "n", 3),
    L([8.8, 5.4], "5×", "n", 3),
    L([7.9, 0.75], "Rice: iron", "s", 3),
  ],
);

export const iariVegetables = fig(
  "IARI, New Delhi, at the top. A table: vitamin A, carrots, spinach, pumpkin; vitamin C, bitter gourd, bathua, mustard, tomato; iron and calcium, spinach and bathua; protein, broad, lablab and French beans, and garden peas.",
  6.7,
  [
    B([5, 6.3], 4.2, "IARI, New Delhi", 1),
    B([1.75, 5.1], 3.2, "Vitamin A", 2, "muted"),
    B([6.65, 5.1], 6.5, "carrots, spinach, pumpkin", 2, "good"),
    B([1.75, 3.65], 3.2, "Vitamin C", 3, "muted", 1.25),
    B([6.65, 4.0], 6.5, "bitter gourd, bathua,", 3, "good"),
    B([6.65, 3.3], 6.5, "mustard, tomato", 3, "good"),
    B([1.75, 2.3], 3.2, "Iron, calcium", 4, "muted"),
    B([6.65, 2.3], 6.5, "spinach, bathua", 4, "good"),
    B([1.75, 0.95], 3.2, "Protein", 5, "muted", 1.25),
    B([6.65, 1.3], 6.5, "broad, lablab, French beans", 5, "good"),
    B([6.65, 0.6], 6.5, "garden peas", 5, "good"),
  ],
);
