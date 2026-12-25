import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for the Cockroach chapter (Balbharati Std XI Biology, chapter 11): flowcharts, tables and simple
 * schematics the book has no figure for. Anatomy comes from the book's own figures (bookFigure in each concept).
 * Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
const box = (at: Pt, w: number, label: string, o: { h?: number; tone?: Tone; step?: number } = {}): FigureElement => ({
  kind: "box",
  at,
  w,
  h: o.h ?? 0.7,
  label,
  ...(o.tone && { tone: o.tone }),
  ...(o.step && { step: o.step }),
});
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...(step && { step }) });
const line = (from: Pt, to: Pt, step?: number): FigureElement => ({ kind: "segment", from, to, ...(step && { step }) });
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"], o: { tone?: Tone; step?: number } = {}): FigureElement => ({
  kind: "label",
  at,
  label,
  labelAt,
  tone: o.tone ?? "muted",
  ...(o.step && { step: o.step }),
});
const r2 = (v: number) => Math.round(v * 100) / 100;

// ---- C01 ----------------------------------------------------------------------------------------------------

/** The systematic position as a ladder of ranks, each with its character (book 11.2). */
export const classificationLadder: Figure = (() => {
  const ranks: [string, string, number][] = [
    ["Kingdom Animalia", "no cell wall; heterotroph", 1],
    ["Phylum Arthropoda", "jointed appendages, chitin", 2],
    ["Class Insecta", "2 wing pairs, 3 leg pairs", 3],
    ["Genus Periplaneta", "nocturnal, straight wings", 3],
    ["Species americana", "origin: America", 3],
  ];
  const els: FigureElement[] = [];
  ranks.forEach(([rank, character, step], i) => {
    const y = r2(5.0 - i * 1.1);
    els.push(box([2.15, y], 4.0, rank, { tone: i === 4 ? "good" : undefined, step }));
    els.push(text([4.3, y], character, "e", { step }));
    if (i > 0) els.push(arrow([2.15, r2(y + 0.75)], [2.15, r2(y + 0.35)], step));
  });
  return {
    alt: "A ladder of five boxes from top to bottom: Kingdom Animalia (no cell wall, heterotrophic), Phylum Arthropoda (jointed appendages, chitin), Class Insecta (2 pairs of wings, 3 pairs of legs), Genus Periplaneta (nocturnal, straight wings), Species americana (origin: America)",
    axes: "none",
    view: { x: [0, 10], y: [0, 5.6] },
    elements: els,
  };
})();

/** A band along an ellipse between angles a0 and a1 (degrees), t thick: one chitinous plate in a cross-section. */
function plate(c: Pt, rx: number, ry: number, a0: number, a1: number, t: number): Pt[] {
  const n = 10;
  const outer: Pt[] = [];
  const inner: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    outer.push([r2(c[0] + rx * Math.cos(a)), r2(c[1] + ry * Math.sin(a))]);
    inner.push([r2(c[0] + (rx - t) * Math.cos(a)), r2(c[1] + (ry - t) * Math.sin(a))]);
  }
  return [...outer, ...inner.reverse()];
}

/** One body segment cut across: dorsal tergum, ventral sternum, two lateral pleurons; then cerci and styles. */
export const segmentPlates: Figure = (() => {
  const c: Pt = [5, 4.9];
  return {
    alt: "One body segment cut across, its chitin plates: an arched tergum on top, a flatter sternum below and a pleuron on each side, with soft gaps between them, four sclerites in all; below, two boxes: anal cerci on the 10th tergum in both sexes, anal styles on the 9th sternum in the male only",
    axes: "none",
    view: { x: [0, 10], y: [0, 7.4] },
    elements: [
      { kind: "area", points: plate(c, 2.6, 1.7, 28, 152, 0.45) },
      { kind: "area", points: plate(c, 2.6, 1.7, 212, 328, 0.45) },
      { kind: "area", points: plate(c, 2.6, 1.7, 162, 202, 0.45) },
      { kind: "area", points: plate(c, 2.6, 1.7, -22, 18, 0.45) },
      text([5, 5.15], "chitin plates", "n", { step: 1 }),
      text([5, 4.45], "4 sclerites", "n", { step: 2 }),
      text([5, 6.75], "Tergum (dorsal)", "n", { tone: "accent", step: 2 }),
      text([5, 3.0], "Sternum (ventral)", "s", { tone: "accent", step: 2 }),
      text([2.2, 4.9], "Pleuron", "w", { tone: "accent", step: 2 }),
      text([7.8, 4.9], "Pleuron", "e", { tone: "accent", step: 2 }),
      box([5, 1.75], 8.2, "Anal cerci (10th tergum): both sexes", { h: 0.65, tone: "good", step: 3 }),
      box([5, 0.7], 8.2, "Anal styles (9th sternum): male only", { h: 0.65, step: 3 }),
    ],
  };
})();

/** Male and female told apart by anal cerci and anal styles. */
export const sexTable: Figure = {
  alt: "A table: anal cerci are present in the male and the female; anal styles are present in the male and absent in the female",
  axes: "none",
  view: { x: [0, 10], y: [0, 3.1] },
  elements: [
    box([2.2, 2.6], 4.0, "Structure", { tone: "muted" }),
    box([5.75, 2.6], 2.7, "Male", { tone: "muted" }),
    box([8.5, 2.6], 2.6, "Female", { tone: "muted" }),
    box([2.2, 1.7], 4.0, "Anal cerci", { step: 1 }),
    box([5.75, 1.7], 2.7, "present", { tone: "good", step: 1 }),
    box([8.5, 1.7], 2.6, "present", { tone: "good", step: 1 }),
    box([2.2, 0.8], 4.0, "Anal styles", { step: 2 }),
    box([5.75, 0.8], 2.7, "present", { tone: "good", step: 2 }),
    box([8.5, 0.8], 2.6, "absent", { tone: "bad", step: 2 }),
  ],
};

// ---- C03 ----------------------------------------------------------------------------------------------------

/** The alimentary canal in its three regions (book 11.5). */
export const gutRegions: Figure = {
  alt: "The alimentary canal, about 6 to 7 cm long, as three boxes in a row: foregut (stomodaeum: crop, gizzard), midgut (mesenteron: stomach, caeca) and hindgut (proctodaeum: ileum to rectum); under the midgut: digestion and absorption",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.35] },
  elements: [
    line([0.2, 3.5], [9.8, 3.5], 1),
    line([0.2, 3.3], [0.2, 3.7], 1),
    line([9.8, 3.3], [9.8, 3.7], 1),
    text([5, 3.55], "about 6 to 7 cm", "n", { tone: "accent", step: 1 }),
    box([1.75, 2.7], 3.1, "Foregut", { step: 2 }),
    box([5.0, 2.7], 3.1, "Midgut", { tone: "good", step: 2 }),
    box([8.25, 2.7], 3.1, "Hindgut", { step: 2 }),
    text([1.75, 2.15], "stomodaeum", "s", { step: 2 }),
    text([5.0, 2.15], "mesenteron", "s", { step: 2 }),
    text([8.25, 2.15], "proctodaeum", "s", { step: 2 }),
    text([1.75, 1.45], "crop, gizzard", "s", { step: 2 }),
    text([5.0, 1.45], "stomach, caeca", "s", { step: 2 }),
    text([8.25, 1.45], "ileum to rectum", "s", { step: 2 }),
    text([5.0, 0.75], "digestion + absorption", "s", { tone: "good", step: 3 }),
  ],
};

/** The hindgut in order, after the Malpighian tubules join. */
export const hindgutPath: Figure = {
  alt: "A row of boxes joined by arrows: midgut, then ileum, colon and rectum; the Malpighian tubules join between the midgut and the ileum",
  axes: "none",
  view: { x: [0, 10], y: [0, 2.4] },
  elements: [
    box([1.0, 0.7], 1.7, "Midgut", { tone: "muted" }),
    arrow([1.85, 0.7], [2.45, 0.7], 2),
    text([2.15, 1.75], "Malpighian tubules", "n", { tone: "accent", step: 1 }),
    arrow([2.15, 1.75], [2.15, 0.85], 1, "bad"),
    box([3.3, 0.7], 1.7, "Ileum", { step: 2 }),
    arrow([4.15, 0.7], [4.75, 0.7], 2),
    box([5.6, 0.7], 1.7, "Colon", { step: 2 }),
    arrow([6.45, 0.7], [7.05, 0.7], 2),
    box([7.95, 0.7], 1.8, "Rectum", { step: 2 }),
  ],
};

// ---- C04 ----------------------------------------------------------------------------------------------------

/** Gas exchange straight between tracheole air and tissue cells. */
export const gasExchange: Figure = {
  alt: "Two boxes, tracheole air and tissue cells: oxygen passes from the air to the cells and carbon dioxide back; below, the body fluid is only a medium for diffusion, and the thoracic and abdominal muscles renew the air",
  axes: "none",
  view: { x: [0, 10], y: [-0.15, 3.4] },
  elements: [
    box([1.9, 2.4], 3.4, "Tracheole air"),
    box([8.1, 2.4], 3.4, "Tissue cells"),
    arrow([3.7, 2.62], [6.3, 2.62], 1, "good"),
    text([5, 2.67], "O₂", "n", { tone: "good", step: 1 }),
    arrow([6.3, 2.18], [3.7, 2.18], 1, "bad"),
    text([5, 2.13], "CO₂", "s", { tone: "bad", step: 1 }),
    text([5, 1.2], "body fluid: diffusion medium only", "s", { step: 2 }),
    text([5, 0.5], "body muscles renew the air", "s", { tone: "accent", step: 3 }),
  ],
};

/** The ten spiracles of one side, one sealed. */
export const spiracleRow: Figure = (() => {
  const els: FigureElement[] = [];
  for (let i = 0; i < 10; i++) {
    const x = r2(0.8 + i * 0.93);
    els.push({ kind: "circle", centre: [x, 1.6], r: 0.28, ...(i === 4 ? { tone: "bad" } : {}) });
  }
  return {
    alt: "One side of the body: a row of ten spiracles, the first two thoracic and the next eight abdominal; the fifth is sealed, and the other spiracles still admit air",
    axes: "none",
    view: { x: [0, 10], y: [0, 2.9] },
    elements: [
      ...els,
      line([0.55, 2.1], [1.98, 2.1], 1),
      text([1.27, 2.15], "2 thoracic", "n", { tone: "accent", step: 1 }),
      line([2.4, 2.1], [9.45, 2.1], 1),
      text([5.9, 2.15], "8 abdominal", "n", { tone: "accent", step: 1 }),
      text([4.52, 1.2], "sealed", "s", { tone: "bad" }),
      text([5, 0.45], "the other spiracles admit air", "s", { tone: "good", step: 2 }),
    ],
  };
})();

// ---- C05 ----------------------------------------------------------------------------------------------------

const GUT: [string, string, number][] = [
  ["Pharynx", "frontal", 1.25],
  ["Oesophagus", "hypocerebral", 3.75],
  ["Crop", "ingluvial", 6.25],
  ["Gizzard", "ventricular", 8.75],
];

/** The four ANS ganglia, each on its part of the gut (book 11.9 C). Gut boxes at y, ganglia below. */
function ansRow(y: number, step: number | undefined, highlight?: string): FigureElement[] {
  const els: FigureElement[] = [];
  for (const [part, ganglion, x] of GUT) {
    els.push(box([x, y], 2.4, part, { tone: part === highlight ? "accent" : "muted" }));
    els.push({ kind: "point", at: [x, r2(y - 0.6)], label: ganglion, labelAt: "s", ...(step && { step }) });
  }
  return els;
}

/** ANS ganglia on the gut, then the compound eye as a cluster of hexagonal ommatidia. */
export const ansAndEye: Figure = (() => {
  const hex = (c: Pt, rr: number): Pt[] =>
    [30, 90, 150, 210, 270, 330].map((a) => [r2(c[0] + rr * Math.cos((a * Math.PI) / 180)), r2(c[1] + rr * Math.sin((a * Math.PI) / 180))] as Pt);
  const c: Pt = [2.4, 1.25];
  const d = 0.78;
  const centres: Pt[] = [c, ...[0, 60, 120, 180, 240, 300].map((a) => [r2(c[0] + d * Math.cos((a * Math.PI) / 180)), r2(c[1] + d * Math.sin((a * Math.PI) / 180))] as Pt)];
  return {
    alt: "Top: four gut parts in a row, pharynx, oesophagus, crop and gizzard, with the frontal, hypocerebral, ingluvial and ventricular ganglion under each; bottom: a cluster of seven hexagonal ommatidia, labelled about 2000 hexagonal ommatidia and a mosaic image, more sensitive, less sharp",
    axes: "none",
    view: { x: [0, 10], y: [0, 4.4] },
    elements: [
      ...ansRow(3.8, 1),
      ...centres.map((p): FigureElement => ({ kind: "area", points: hex(p, 0.42), step: 2 })),
      text([4.1, 1.75], "~2000 hexagonal ommatidia", "e", { tone: "accent", step: 2 }),
      text([4.1, 1.0], "mosaic image", "e", { tone: "accent", step: 3 }),
      text([4.1, 0.4], "more sensitive, less sharp", "e", { step: 3 }),
    ],
  };
})();

/** The ANS ganglia on the gut with the crop and its ingluvial ganglion picked out. */
export const ansCrop: Figure = {
  alt: "Four gut parts in a row, pharynx, oesophagus, crop and gizzard, with the frontal, hypocerebral, ingluvial and ventricular ganglion under each; the crop and the ingluvial ganglion are boxed",
  axes: "none",
  view: { x: [0, 10], y: [0, 2.4] },
  elements: [...ansRow(1.8, 1, "Crop"), { kind: "box", at: [6.25, 1.15], w: 2.5, h: 1.9, tone: "bad", step: 2 }],
};

// ---- C06 ----------------------------------------------------------------------------------------------------

/** A cross-section: the haemocoel divided by two diaphragms into three sinuses (book 11.6 B). */
export const sinusSection: Figure = {
  alt: "A body cut across: the dorsal and ventral diaphragms divide the haemocoel into the pericardial sinus on top with the heart, the perivisceral sinus in the middle with the gut, the largest, and the perineural sinus below with the ventral nerve cord",
  axes: "none",
  view: { x: [0, 10], y: [0, 6] },
  elements: [
    { kind: "ellipse", centre: [2.6, 3.0], rx: 2.3, ry: 2.8, tone: "muted" },
    { kind: "circle", centre: [2.6, 5.0], r: 0.25, tone: "bad" },
    { kind: "ellipse", centre: [2.6, 3.0], rx: 0.9, ry: 0.6, tone: "muted" },
    text([2.6, 2.8], "gut", "n"),
    line([0.55, 4.25], [5.1, 4.25], 2),
    line([0.55, 1.75], [5.1, 1.75], 2),
    line([3.0, 5.0], [5.1, 5.0], 2),
    text([5.15, 5.0], "Pericardial: heart", "e", { tone: "accent", step: 2 }),
    text([5.15, 4.25], "Dorsal diaphragm", "e", { step: 2 }),
    line([3.6, 3.0], [5.1, 3.0], 2),
    text([5.15, 3.0], "Perivisceral (largest)", "e", { tone: "accent", step: 2 }),
    text([5.15, 1.75], "Ventral diaphragm", "e", { step: 2 }),
    line([3.4, 1.15], [5.1, 1.15], 2),
    text([5.15, 1.15], "Perineural sinus", "e", { tone: "accent", step: 2 }),
    { kind: "circle", centre: [2.6, 0.95], r: 0.22, tone: "bad", step: 3 },
    line([2.8, 0.85], [5.1, 0.4], 3),
    text([5.15, 0.4], "ventral nerve cord", "e", { tone: "bad", step: 3 }),
  ],
};

/** Blood enters the heart through an ostium; its valves stop it going back. */
export const ostiumValve: Figure = {
  alt: "Two boxes, pericardial sinus and heart chamber: an arrow through the ostium carries blood from the sinus into the heart; the arrow back is blocked by the valves",
  axes: "none",
  view: { x: [0, 10], y: [0, 2.6] },
  elements: [
    box([2.1, 1.4], 3.85, "Pericardial sinus"),
    box([7.9, 1.4], 3.8, "Heart chamber"),
    arrow([4.1, 1.6], [5.9, 1.6], 1, "good"),
    text([5, 1.95], "ostium with valves", "n", { tone: "good", step: 1 }),
    arrow([5.9, 1.2], [4.1, 1.2], 2, "bad"),
    text([5, 1.1], "blocked", "s", { tone: "bad", step: 2 }),
  ],
};

// ---- C07 ----------------------------------------------------------------------------------------------------

/**
 * The egg's path from ovary to genital chamber; `full` adds the spermatheca (step 1) and the colleterial glands
 * with the ootheca (step 2). Without it, the ovary shows at step 1 and the path at step 2.
 */
export function eggPath(full: boolean): Figure {
  const s = (n: number) => (full ? undefined : n);
  const els: FigureElement[] = [
    box([3.0, 5.4], 5.3, "Ovary (ovarioles)", { step: s(1) }),
    arrow([3.0, 5.0], [3.0, 4.7], s(2)),
    box([3.0, 4.3], 5.3, "Lateral oviduct", { step: s(2) }),
    arrow([3.0, 3.9], [3.0, 3.6], s(2)),
    box([3.0, 3.2], 5.3, "Common oviduct (vagina)", { step: s(2) }),
    arrow([3.0, 2.8], [3.0, 2.5], s(2)),
    box([3.0, 2.1], 5.3, "Genital chamber", { tone: "good", step: s(2) }),
  ];
  if (full) {
    els.push(
      box([8.4, 2.1], 2.7, "Spermatheca", { step: 1 }),
      arrow([7.05, 2.1], [5.65, 2.1], 1),
      text([6.35, 2.2], "sperms", "n", { tone: "accent", step: 1 }),
      arrow([3.0, 1.7], [3.0, 1.2], 2),
      box([3.0, 0.8], 4.1, "Ootheca (egg case)", { tone: "accent", step: 2 }),
      box([7.9, 0.8], 4.1, "Colleterial glands", { step: 2 }),
      arrow([5.85, 0.8], [5.05, 0.8], 2),
    );
  }
  return {
    alt: full
      ? "A flowchart: ovary (ovarioles), lateral oviduct, common oviduct (vagina), genital chamber; the spermatheca sends sperms into the genital chamber; the fertilized eggs go into an ootheca secreted by the colleterial glands"
      : "A flowchart: ovary (ovarioles), lateral oviduct, common oviduct (vagina), genital chamber",
    axes: "none",
    view: { x: [0, 10], y: full ? [0.3, 5.9] : [1.6, 5.9] },
    elements: els,
  };
}
